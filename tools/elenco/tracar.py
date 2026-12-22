"""Passa as ilustrações do elenco para SVG: uma peça por cor, no contorno do original, pronta para o esqueleto dobrar.

    python tools/elenco/tracar.py            grava src/motion/elenco/desenhos/*.json e public/img/tito.svg
    python tools/elenco/tracar.py tito lua   só estes
    python tools/elenco/tracar.py --mapa     grava mapa-*.jpg (nesta pasta) com o número de cada região, para editar pecas.py

Precisa de numpy, scipy, opencv-python e scikit-image. Como funciona: separa as cores chapadas, numera as regiões, junta as
regiões de cada peça (pecas.py), continua a peça por baixo das vizinhas, lê a borda no próprio degradê do original e ajusta
poucas curvas de Bézier, guardando os cantos.
"""
import json
import sys
from pathlib import Path
import cv2
import numpy as np
from scipy import ndimage as ndi
from scipy.ndimage import gaussian_filter1d
from skimage.measure import find_contours
from pecas import P

AQUI = Path(__file__).parent
RAIZ = AQUI.parent.parent
def ler(n): return cv2.cvtColor(cv2.imread(str(AQUI / 'originais' / f'{n}.webp')), cv2.COLOR_BGR2RGB)
PAL={
'tito':{'fundo':'#6ABEFC','verm':'#FD5B3E','azul':'#5180DF','branco':'#FDF3EB','amar':'#FECB45','marinho':'#282A60'},
'zuzu':{'fundo':'#FD628E','amar':'#FDC708','lima':'#DCE115','azul':'#3C3998','roxo':'#65144A','laranja':'#FC5C0D','branco':'#FDF0D8'},
'bambo':{'fundo':'#CFB3FC','azul':'#6DA3E9','branco':'#FCEFE2','amar':'#FEB42F','verm':'#E12269','marinho':'#33307B','preto':'#19153D'},
'faisca':{'fundo':'#FED35B','branco':'#FBEBD1','verm':'#FD4218','rosa':'#EA1E69','azul':'#4683F6','laranja':'#FD9528','marinho':'#232860'},
'pires':{'fundo':'#8BF3AC','rosa':'#F43A6F','bege':'#F3E5C7','marinho':'#382688','amar':'#FEC821','azul':'#6583EB','branco':'#FDF3DB','verm':'#E82C39'},
'lua':{'fundo':'#0027D5','amar':'#FCD446','branco':'#FCECCE','verm':'#FB5032','rosa':'#FBA2C6','lilas':'#D090EA','tinta':'#273D5C','sangue':'#C43E2C'},
}
hexa=lambda h:tuple(int(h[i:i+2],16) for i in (1,3,5))

# ——— cores e regiões ———
def rotulos(n):
    im=ler(n); nomes=list(PAL[n]); P=np.array([hexa(PAL[n][k]) for k in nomes],np.uint8)
    lab=cv2.cvtColor(im,cv2.COLOR_RGB2LAB).astype(np.float32); pl=cv2.cvtColor(P[None],cv2.COLOR_RGB2LAB)[0].astype(np.float32)
    d=np.stack([((lab-p)**2).sum(2) for p in pl],2)**.5
    l=d.argmin(2); m=d.min(2)
    ruim=m>16
    # borda suavizada: usa o rotulo limpo mais perto
    idx=ndi.distance_transform_edt(ruim,return_distances=False,return_indices=True)
    l=l[tuple(idx)]
    # remove ilhas minusculas
    for _ in range(2):
        for k in range(len(nomes)):
            c,q=ndi.label(l==k)
            if q==0: continue
            t=ndi.sum(np.ones_like(l),c,range(1,q+1))
            for i,s in enumerate(t):
                if s<22: 
                    mm=c==i+1; l[mm]=-1
        if (l<0).any():
            idx=ndi.distance_transform_edt(l<0,return_distances=False,return_indices=True); l=l[tuple(idx)]
    return im,nomes,P,l
def regioes(n):
    im,nomes,P,l=rotulos(n)
    ids=np.zeros(l.shape,int); info={}; k=1
    for c,nm in enumerate(nomes):
        lb,q=ndi.label(l==c,structure=np.ones((3,3)) if nm!='fundo' else None)
        for i,sl in enumerate(ndi.find_objects(lb),1):
            m=lb[sl]==i
            ids[sl][m]=k; y,x=np.nonzero(m); info[k]=dict(cor=nm,area=int(m.sum()),cx=int(x.mean()+sl[1].start),cy=int(y.mean()+sl[0].start),bb=[sl[1].start,sl[0].start,sl[1].stop,sl[0].stop]); k+=1
    return im,nomes,P,l,ids,info

# ——— contorno → curvas ———
def bez(c,t): t=t[:,None]; return (1-t)**3*c[0]+3*(1-t)**2*t*c[1]+3*(1-t)*t*t*c[2]+t**3*c[3]
def gera(p,u,t1,t2):
    b0,b1,b2,b3=(1-u)**3,3*u*(1-u)**2,3*u*u*(1-u),u**3
    A1,A2=b1[:,None]*t1,b2[:,None]*t2
    c11,c12,c22=(A1*A1).sum(),(A1*A2).sum(),(A2*A2).sum()
    r=p-((b0+b1)[:,None]*p[0]+(b2+b3)[:,None]*p[-1]); x1,x2=(A1*r).sum(),(A2*r).sum()
    det=c11*c22-c12*c12; L=np.linalg.norm(p[-1]-p[0]); a=b=0
    if abs(det)>1e-9: a,b=(x1*c22-x2*c12)/det,(c11*x2-c12*x1)/det
    m=1e-3*L
    if a<m or b<m or a>3*L+20 or b>3*L+20: a=b=L/3
    return np.array([p[0],p[0]+t1*a,p[-1]+t2*b,p[-1]])
def rep(c,p,u):
    d=bez(c,u)-p; c1=3*np.diff(c,axis=0); c2=2*np.diff(c1,axis=0); U=u[:,None]
    q1=(1-U)**2*c1[0]+2*(1-U)*U*c1[1]+U*U*c1[2]; q2=(1-U)*c2[0]+U*c2[1]
    n=(d*q1).sum(1); de=(q1*q1).sum(1)+(d*q2).sum(1)
    return np.clip(np.where(abs(de)>1e-9,u-n/np.where(abs(de)>1e-9,de,1),u),0,1)
def nrm(v): n=np.linalg.norm(v); return v/n if n>1e-9 else np.array([1.,0.])
def fit(p,t1,t2,tol,out):
    if len(p)<3:
        L=np.linalg.norm(p[-1]-p[0])/3; out.append(np.array([p[0],p[0]+t1*L,p[-1]+t2*L,p[-1]])); return
    s=np.r_[0,np.cumsum(np.linalg.norm(np.diff(p,axis=0),axis=1))]; u=s/s[-1]
    for k in range(8):
        c=gera(p,u,t1,t2); e=((bez(c,u)-p)**2).sum(1); i=int(e.argmax()); em=e[i]
        if em<tol*tol: out.append(c); return
        if em>(tol*6)**2 and k>1: break
        u=rep(c,p,u)
    i=min(max(i,2),len(p)-3) if len(p)>5 else len(p)//2
    w=min(4,i,len(p)-1-i); tc=nrm(p[i-w]-p[i+w])
    fit(p[:i+1],t1,tc,tol,out); fit(p[i:],-tc,t2,tol,out)
def contornos(a,esc=2,borra=.8,area=14):
    """alfa → polilinhas fechadas (coordenadas da imagem)."""
    ys,xs=np.nonzero(a>.02)
    if len(ys)==0: return []
    y0,y1,x0,x1=max(0,ys.min()-4),min(a.shape[0],ys.max()+5),max(0,xs.min()-4),min(a.shape[1],xs.max()+5)
    s=np.pad(a[y0:y1,x0:x1],4); g=cv2.resize(s,None,fx=esc,fy=esc,interpolation=cv2.INTER_CUBIC); g=cv2.GaussianBlur(g,(0,0),borra*esc)
    r=[]
    for c in find_contours(g,.5):
        q=(c[:,::-1]+.5)/esc-.5+[x0-4,y0-4]
        ar=.5*abs(np.dot(q[:-1,0],q[1:,1])-np.dot(q[1:,0],q[:-1,1]))
        if ar>=area: r.append(q)
    return r
def suaviza(q,tol=.6,jan=7,ang=48,sig=1.6):
    """polilinha fechada → lista de Béziers."""
    q=q[:-1] if np.allclose(q[0],q[-1]) else q
    f=np.r_[q,q[:1]]; s=np.r_[0,np.cumsum(np.linalg.norm(np.diff(f,axis=0),axis=1))]; n=max(16,int(round(s[-1]/1.)))
    t=np.linspace(0,s[-1],n,endpoint=False); p=np.c_[np.interp(t,s,f[:,0]),np.interp(t,s,f[:,1])]
    w=min(jan,n//6); a=p-np.roll(p,w,0); b=np.roll(p,-w,0)-p
    th=np.degrees(np.abs(np.arctan2(a[:,0]*b[:,1]-a[:,1]*b[:,0],(a*b).sum(1))))
    cant=[]
    for i in np.argsort(-th):
        if th[i]<ang: break
        if all(min((i-j)%n,(j-i)%n)>w for j in cant): cant.append(int(i))
    cant=[c for c in cant if th[c]>=ang]
    # um canto de verdade é concentrado: num raio pequeno o giro continua grande
    w2=max(2,w//2); a2=p-np.roll(p,w2,0); b2=np.roll(p,-w2,0)-p
    th2=np.degrees(np.abs(np.arctan2(a2[:,0]*b2[:,1]-a2[:,1]*b2[:,0],(a2*b2).sum(1))))
    cant=sorted(c for c in cant if max(th2[(c+k)%n] for k in (-1,0,1))>ang*.72)
    sm=lambda v:gaussian_filter1d(v,sig,axis=0,mode='nearest')
    out=[]
    if not cant:
        p=gaussian_filter1d(p,sig,axis=0,mode='wrap'); k=int(np.argmin(th)); p=np.roll(p,-k,0); c=np.r_[p,p[:1]]
        tg=nrm(p[3%n]-p[-3]); fit(c,tg,-tg,tol,out); return out
    for i,c0 in enumerate(cant):
        c1=cant[(i+1)%len(cant)]; m=(c1-c0)%n or n
        g=p[[(c0+k)%n for k in range(m+1)]]
        if len(g)>8:
            h=sm(g); k=np.clip(np.minimum(np.arange(len(g)),np.arange(len(g))[::-1])/5,0,1)[:,None]; g=g*(1-k)+h*k
        e=min(5,len(g)-1); fit(g,nrm(g[e]-g[0]),nrm(g[-1-e]-g[-1]),tol,out)
    return out
num=lambda c:('%.1f'%c).rstrip('0').rstrip('.').replace('-0.','-.') if abs(c)>=.05 else '0'
def caminho(a,tol=.6,borra=.8,ang=48,area=14,sig=1.6):
    d=[];n=0
    for q in contornos(a,borra=borra,area=area):
        B=suaviza(q,tol,ang=ang,sig=sig)
        d.append('M'+' '.join(num(v) for v in B[0][0]))
        for c in B: d.append('C'+' '.join(num(v) for v in c[1:].ravel())); n+=1
        d.append('Z')
    return ''.join(d),n

# ——— peças ———
K=1932/1254
LISO=set('tracos calcaT pernaET bracoET bochechas bochecha vestidoT vestidoP cadarcoE cadarcoD pintas pintasB marcas sapatoET sapatoDT anelR oi ar zum eba ideia sinal pontos pontos1 pontos2 sardas linhas onda ondas ondas2 rabisco luvaET luvaDT dedosE cilios canoDT canoET bolinhas reflexo olhoE olhoD boca testa nariz foneT bracoDT asaET jato brilho palma dedosD orbita1 orbita2'.split())
def poli(pts,forma):
    m=np.zeros(forma,np.uint8); cv2.fillPoly(m,[np.round(np.array(pts,float)/K*16).astype(np.int32)],1,shift=4); return m.astype(bool)
def disco(r): return cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(2*r+1,2*r+1))
dil=lambda m,r: cv2.dilate(m.astype(np.uint8),disco(r)).astype(bool) if r>0 else m
ero=lambda m,r: cv2.erode(m.astype(np.uint8),disco(r),borderValue=1).astype(bool) if r>0 else m
def alfa(im,S,puro):
    """Cobertura da peça em cada pixel, lida do próprio degradê da borda."""
    a=S.astype(np.float32)
    banda=dil(S,3)&~ero(S,3)
    ci,co=S&puro,~S&puro
    if not ci.any() or not co.any(): return a
    di,ii=ndi.distance_transform_edt(~ci,return_indices=True); do,io=ndi.distance_transform_edt(~co,return_indices=True)
    ok=banda&(di<4.5)&(do<4.5)
    A=im[tuple(ii[:,ok])].astype(np.float32); B=im[tuple(io[:,ok])].astype(np.float32); C=im[ok].astype(np.float32)
    d=A-B; n=(d*d).sum(1); t=((C-B)*d).sum(1)/np.maximum(n,1)
    t=np.where(n>900,np.clip(t,0,1),a[ok]); a[ok]=t
    return a
def personagem(n):
    im,_,_,_,ids,info=regioes(n); im=im.astype(np.float32)
    lab=cv2.cvtColor(im.astype(np.uint8),cv2.COLOR_RGB2LAB).astype(np.float32)
    pl=cv2.cvtColor(np.array([[hexa(c) for c in PAL[n].values()]],np.uint8),cv2.COLOR_RGB2LAB)[0].astype(np.float32)
    puro=np.stack([((lab-q)**2).sum(2) for q in pl],2).min(2)<14**2
    imS=cv2.bilateralFilter(im.astype(np.uint8),5,12,3).astype(np.float32)
    S=[]
    for q in P[n]:
        m=np.isin(ids,q['ids'])
        if 'corta' in q: m&=poli(q['corta'],m.shape)
        if 'fora' in q: m&=~poli(q['fora'],m.shape)
        for pts,larg in q.get('linhas',[]):
            z=np.zeros((1254*4,1254*4),np.uint8); cv2.polylines(z,[np.round((np.array(pts)+.5)*4).astype(np.int32)],False,255,int(larg*4),cv2.LINE_AA)
            q.setdefault('extra',np.zeros(m.shape,np.float32)); q['extra']=np.maximum(q['extra'],cv2.resize(z,(1254,1254),interpolation=cv2.INTER_AREA)/255.)
        S.append(m)
    usados=np.zeros(ids.shape,bool)
    for m in S: usados|=m
    sobra=[k for k,i in info.items() if i['cor']!='fundo' and not usados[ids==k].any()]
    if sobra: print(n,'regioes sem peca:',[(k,info[k]['cor'],info[k]['area']) for k in sobra])
    acima=[None]*len(S); u=np.zeros(ids.shape,bool)
    for i in range(len(S)-1,-1,-1): acima[i]=u.copy(); u|=S[i]
    saida=[];tot=0
    for q,m,ac in zip(P[n],S,acima):
        cob=alfa(imS,m,puro)
        if 'extra' in q: cob=np.maximum(cob,q['extra'])
        mais=np.isin(ids,q.get('mais',[]))
        if 'corta' in q: mais&=poli(q['corta'],m.shape)
        if 'fora' in q: mais&=~poli(q['fora'],m.shape)
        ac=ac|mais; perm=ero(ac|m,2)
        U=np.zeros_like(m)
        if q.get('mais'): U|=(mais|m)&perm
        sob=q.get('sob',4 if not q.get('fino') else 0)
        if sob: U|=dil(m,sob)&(perm if sob>4 else ero(ac|m,1))
        for g in ([q['poli']] if 'poli' in q else [])+q.get('polis',[]): U|=poli(g,m.shape)&ero(ac|m,1)
        for g,larg in q.get('prolonga',[]):
            z=np.zeros(m.shape,np.uint8); cv2.polylines(z,[np.round(np.array(g)/K).astype(np.int32)],False,1,int(larg/K)); U|=z.astype(bool)&ero(ac|m,1)
        for g in q.get('nao',[]): U&=~poli(g,m.shape)
        if q.get('cheio'):
            t=m|U; b=ndi.binary_fill_holes(t)&~t; lb,k=ndi.label(b)
            for i in range(1,k+1):
                if ac[lb==i].mean()>.6 or (lb==i).sum()<60: U|=lb==i
        U&=~m
        if U.any(): cob=np.maximum(cob,cv2.GaussianBlur(dil(U,1).astype(np.float32),(0,0),.6)*(dil(U,1)&(ac|m)))
        r=caminho(cob,tol=q.get('tol',.45 if q.get('fino') else .7),borra=q.get('borra',.5 if q.get('fino') else .8),area=8 if q.get('fino') else 20,sig=1.2 if q.get('fino') else 2,ang=100 if q['nome'] in LISO else 48)
        if not r[0]: print('vazia',n,q['nome']); continue
        d,k=r; tot+=k; saida.append([q['nome'],q['cor'],d])
    print(n,len(saida),'pecas',tot,'curvas',sum(len(s[2]) for s in saida)//1024,'KB')
    usadas={c for _,c,_ in saida}
    json.dump(dict(cores={k:v for k,v in PAL[n].items() if k in usadas},pecas=saida),open(RAIZ/f'src/motion/elenco/desenhos/{n}.json','w'),separators=(',',':'))
    return saida
def figura(n,saida):
    """O personagem parado num SVG só (tela Missão)."""
    corpo=''.join(f'<path fill="{PAL[n][c]}" d="{d}"/>' for _,c,d in saida)
    (RAIZ/f'public/img/{n}.svg').write_text(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="30 30 1194 1210">{corpo}</svg>')
def mapa(n):
    _,_,P_,l,ids,info=regioes(n); r=cv2.resize(P_[l],None,fx=1.5407,fy=1.5407,interpolation=cv2.INTER_NEAREST); r=(r*.6+100).clip(0,255).astype(np.uint8)
    for k,i in info.items():
        x0,y0,x1,y1=i['bb']; sub=np.pad(ids[y0:y1,x0:x1]==k,1).astype(np.uint8); dt=cv2.distanceTransform(sub,cv2.DIST_L2,5); y,x=np.unravel_index(dt.argmax(),dt.shape); q=(int((x-1+x0)*1.5407)-8,int((y-1+y0)*1.5407)+5)
        for cor,e in (((255,)*3,3),((0,)*3,1)): cv2.putText(r,str(k),q,cv2.FONT_HERSHEY_SIMPLEX,.55,cor,e,cv2.LINE_AA)
    cv2.imwrite(str(AQUI/f'mapa-{n}.jpg'),cv2.cvtColor(r,cv2.COLOR_RGB2BGR))
if __name__=='__main__':
    nomes=[a for a in sys.argv[1:] if not a.startswith('-')] or list(PAL)
    for n in nomes:
        if '--mapa' in sys.argv: mapa(n); continue
        s=personagem(n)
        if n=='tito': figura(n,s)
