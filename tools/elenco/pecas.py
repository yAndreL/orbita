"""Peças de cada personagem, de trás para a frente: nome, cor e as regiões da imagem que a formam.

Os números das regiões são os do mapa (python tools/elenco/tracar.py --mapa). Os polígonos estão na escala do mapa (lado 1932).
  mais     regiões por cima que a peça também ocupa por baixo      cheio    tapa os buracos que têm algo por cima
  sob      quantos pixels a peça continua por baixo das vizinhas   poli(s)  área extra por baixo
  prolonga linha grossa por baixo (raiz de braço e perna)          nao      onde o preenchimento de baixo não pode ir
  corta / fora  recorta a região por um polígono                   linhas   risco desenhado à mão ([pontos], espessura)
"""
import math

def p(nome,cor,ids,**k): return dict(nome=nome,cor=cor,ids=ids if isinstance(ids,(list,tuple)) else [ids],**k)
R=lambda a,b:list(range(a,b+1))
P={}
circ=lambda x,y,r:[(x+r*math.cos(a/36*math.tau),y+r*math.sin(a/36*math.tau)) for a in range(36)]
P['tito']=[
 p('estrelas','branco',[34]),p('estrela2','branco',[68]),p('pontos','branco',[36,37,59,61]),
 p('planeta','amar',[76,77],sob=0,poli=circ(1407,1489,101)),p('anelzinho','verm',[27]),
 p('ar','marinho',[78,79,80]),p('oi','amar',[69,70,71]),
 p('maoD','branco',[32]),
 p('tronco','amar',[72,74],mais=[29,43]+R(15,25)+[83],sob=26,poli=[(372,950),(390,1000),(440,1050),(520,1090),(605,1118),(640,1000),(500,900)],cheio=True),
 p('ondaD','azul',[29],sob=14),
 p('punhoD','verm',[6]),
 p('gola','verm',[14],sob=26),p('tracos','verm',R(15,25)),p('flor','branco',[43]),p('rabisco','marinho',[83],fino=True),
 p('calca','verm',[13],mais=R(40,42)+[44,47,49,51,54,55,57,58],sob=8,poli=[(690,1196),(738,1256),(830,1293),(850,1200),(760,1150)]),p('calcaT','branco',[40,41,42,44,47,49,51,54,55,57,58]),
 p('sapatoD','marinho',[84],mais=[50,75]),p('solaD','branco',[50]),p('botaoD','amar',[75]),
 p('pernaE','azul',[31],mais=[60,62,63,64,66,67],sob=16),p('pernaET','branco',[60,62,63,64,66,67]),
 p('sapatoE','marinho',[87],mais=[65,28]),p('solaE','branco',[65]),p('botaoE','verm',[28]),
 p('bracoE','azul',[30],mais=[45,46,48,52,56],sob=14),p('bracoET','branco',[45,46,48,52,56]),
 p('maoE','branco',[53],mais=[85,86],sob=10),p('dedosE','marinho',[85,86],fino=True),p('punhoE','verm',[26]),
 p('capacete','branco',[33],mais=[5,81,73],cheio=True),p('faixa','verm',[5]),
 p('viseira','marinho',[81],mais=[35,38,39,9,82,7,8,11,12],cheio=True),p('reflexo','branco',[35]),
 p('olhoE','branco',[39]),p('olhoD','branco',[38]),p('boca','verm',[9],mais=[82],cheio=True),p('lingua','marinho',[82],fino=True),p('bochechas','verm',[7,8,11,12]),
 p('fone','amar',[73],mais=[10],cheio=True),p('foneT','verm',[10]),
]
P['zuzu']=[
 p('eba','branco',[33,34,35]),p('ideia','branco',[36,37,38]),
 p('cabelo','roxo',[10,15],sob=40,nao=[[(585,0),(1932,0),(1932,900),(585,900)],[(0,540),(1932,540),(1932,900),(0,900)]]),
 p('bracoD','azul',[8],mais=[41],sob=4,prolonga=[([(900,920),(800,950)],58)]),p('bracoDT','branco',[41]),
 p('sapatoE','amar',[6],mais=[56,54,55,57],sob=30,cheio=True),p('sapatoET','branco',[56]),p('cadarcoE','branco',[54,55,57]),
 p('pernaE','roxo',[27],sob=4,prolonga=[([(670,1300),(720,1180)],110)]),
 p('vestido','laranja',[29],mais=[45,47,48,49,50,51,52,53,22,23,25,26],sob=6,cheio=True,polis=[[(1028,1130),(990,1210),(945,1290),(920,1330),(870,1290),(870,1210),(960,1190)],[(718,930),(702,980),(706,1035),(745,1030),(745,930)],[(720,843),(780,812),(795,850),(760,885),(722,885)]]),
 p('vestidoT','branco',[45,47,48,49,50,51,52,53]),p('vestidoP','roxo',[22,23,25,26]),
 p('pernaD','azul',[9],sob=16),
 p('sapatoD','amar',[4],mais=[46,30,31,32],cheio=True),p('solaD','branco',[46]),p('cadarcoD','laranja',[30,31,32]),
 p('bracoE','amar',[5],mais=[24],cheio=True),p('palma','roxo',[24]),
 p('antena','amar',[2],sob=18),
 p('cabeca','lima',[7],mais=[40,14,39,13,42,16,28,17,18,3,11,12,19,20,21,43,44],cheio=True),
 p('olho1','branco',[40,14],cheio=True),p('pupila1','roxo',[14]),
 p('olho2','branco',[39,13],cheio=True),p('pupila2','roxo',[13]),
 p('olho3','branco',[42,16],cheio=True),p('pupila3','roxo',[16]),
 p('boca','laranja',[28,3],sob=8),p('cantos','roxo',[17],linhas=[([(581,385.5),(590,389),(596,395.5)],6),([(589,394),(583,423)],6.5)],fino=True),p('testa','roxo',[11,12],fino=True),p('sardas','roxo',[19,20,21]),p('bochecha','branco',[43,44]),
]
linha_anel=lambda x:790+(x-100)*(1250-790)/(1712-100)
tras=[(0,0),(1932,0),(1932,linha_anel(1932)),(0,linha_anel(0))]; frente=[(0,1932),(1932,1932),(1932,linha_anel(1932)),(0,linha_anel(0))]
perna4=[(1000,1345),(1160,1349),(1196,1357),(1300,1380),(1300,1720),(990,1720)]
ondas=[(626,600),(840,600),(840,770),(634,770),(634,700)]
P['bambo']=[
 p('oi','branco',[5,7,8]),
 p('bracoD','verm',[40],sob=4,prolonga=[([(1440,745),(1340,800)],110)]),p('maoD','branco',[16]),
 p('sapatoE','marinho',[53],mais=[27,28],sob=26),p('solaE','branco',[27]),p('sapatoET','branco',[28]),
 p('pernaE','verm',[48],sob=4,prolonga=[([(640,1410),(700,1320)],66)]),
 p('sapatoD','marinho',[54],mais=[32,29,30,31],sob=26),p('solaD','branco',[32]),p('sapatoDT','branco',[29,30,31]),
 p('pernaD','azul',[4],corta=perna4,sob=4,prolonga=[([(1170,1385),(1120,1300)],96)]),
 p('anelT','azul',[4],corta=tras,sob=5,poli=[(470,679),(700,700),(950,768),(1180,850),(1400,956),(1400,985),(1180,889),(950,808),(700,734),(470,712)]),p('anelTV','verm',[45,47],corta=tras,sob=4,poli=[(470,704),(700,728),(950,802),(1180,883),(1400,980),(1400,1088),(1180,992),(950,912),(700,842),(465,812)]),
 p('corpo','amar',[33,34,35,36],mais=[9,15,26,10,13,50,55,56,46]+[37,38,39,41,42,43,44]+[11,12,14,21,22,23,24,25,51,52],cheio=True,
   poli=[(432,930),(415,1000),(409,1080),(500,1250),(1000,1349),(1158,1349),(1262,1270),(1330,1175),(1387,900),(900,700),(540,700)]),
 p('listras','branco',[9,15,26],sob=4,prolonga=[([(745,1030),(560,1130)],84),([(1000,1322),(1120,1255)],34)]),p('pintas','verm',[37,38,39,41,42,43,44]),p('pintasB','branco',[21,22,23,24,25]),
 p('ondas','marinho',[51,52],fino=True),p('ondas2','marinho',[49],corta=ondas,fino=True,sob=10),
 p('bochecha','branco',[11,12,14]),
 p('olhoE','branco',[13,55],cheio=True),p('pupilaE','preto',[55]),p('olhoD','branco',[10,50],cheio=True),p('pupilaD','marinho',[50]),
 p('nariz','preto',[56],fino=True),p('boca','verm',[46]),
 p('anelF','azul',[4],corta=frente,fora=perna4,mais=[47,45,17,18,19,20],sob=4),p('anelFV','verm',[45,47],corta=frente),p('anelR','branco',[17,18,19,20]),
 p('bracoE','marinho',[49],fora=ondas,sob=14),p('maoE','branco',[6]),
]
ilha3=[(700,1200),(1000,1200),(960,1364),(890,1354),(810,1323)]
P['faisca']=[
 p('gotas1','rosa',[39]),p('gotas2','rosa',[44]),p('gotas3','rosa',[47]),p('zum','branco',[3,4,5]),
 p('fogo','rosa',[43],mais=[63],sob=22,cheio=True),p('fogoM','laranja',[63],sob=22),
 p('bracoE','branco',[8],sob=4,prolonga=[([(845,580),(920,730)],58)]),p('luvaE','azul',[53],mais=[68,69,70],cheio=True),p('luvaET','marinho',[68,69,70],fino=True),
 p('bracoD','branco',[12],sob=4,prolonga=[([(1380,742),(1260,700)],60)]),p('luvaD','azul',[52,50,51],mais=[64],cheio=True),p('luvaDT','marinho',[64],fino=True),
 p('asaD','azul',[58],mais=[19,20,22],sob=4,cheio=True,poli=[(1326,902),(1235,945),(1080,1110),(1112,1172),(1250,1100)]),p('asaDT','branco',[19,20,22]),
 p('pernaE','branco',[24,29,30],mais=[61,62],fora=ilha3,sob=4,prolonga=[([(890,1350),(893,1262)],54)]),p('meiaE','azul',[61,62]),
 p('sapatoE','rosa',[48],mais=[31,32,33,73],cheio=True),p('solaE','marinho',[73]),p('sapatoET','branco',[31,32,33]),
 p('pernaD','branco',[25,26,28],mais=[59,60],sob=4,prolonga=[([(1015,1283),(900,1295)],62)]),p('meiaD','azul',[59,60]),
 p('sapatoD','rosa',[45,46],mais=[27,72],cheio=True),p('solaD','marinho',[72]),p('sapatoDT','branco',[27]),
 p('corpo','verm',[34,35],mais=[2,49,17,6,7,9,65,66,67,10,11,13,14,16,18,54,55,57]+[36,37,38,40,41,42],sob=30,cheio=True,poli=[(850,640),(790,880),(690,975),(745,985),(800,880),(870,640)]),
 p('manchaB','branco',[17],mais=[36,37,38,40,41,42],sob=22,cheio=True),p('pintas','rosa',[36,37,38,40,41,42]),
 p('ponta','azul',[49]),p('neve','branco',[2],sob=3),
 p('linhas','branco',[16,18,6]),p('marcas','azul',[54,55,57],linhas=[([(576,394),(567,421)],10)]),
 p('olhoE','branco',[9,66],cheio=True),p('pupilaE','marinho',[66]),p('olhoD','branco',[7,65],cheio=True),p('pupilaD','marinho',[65]),
 p('bochechas','branco',[10,11,13,14]),p('boca','marinho',[67],fino=True),
 p('cinto','marinho',[71],mais=[21,23],sob=0,poli=[(600,1143),(700,1100),(930,1230),(915,1360),(810,1322),(700,1245)]),
 p('janelas','branco',[21,23]),p('janela3','branco',[24],corta=[(x,y+(5 if y>1300 else 0)) for x,y in ilha3]),
 p('asaE','azul',[56],mais=[15],cheio=True),p('asaET','branco',[15]),
]
P['pires']=[
 p('sinal','branco',[52,53]),p('zum','verm',[83,84,85]),p('jato','amar',[38,39,40]),
 p('antena','amar',[32],sob=24),p('bola','rosa',[2]),
 p('no','marinho',[18],sob=20),
 p('casco','rosa',[3,4],mais=[43,7,28,27,64,65,34,35,36,67,68,72,37,29]+R(8,13)+[74]+R(42,50)+[66,69,70,73,71],sob=40,cheio=True,nao=[[(1508,674),(1640,728),(1700,560),(1450,560)],[(338,1322),(446,1357),(460,1500),(250,1500)]]),
 p('faixa','azul',[43]),p('tracos','bege',[8,9,10,11,12,13,74]),
 p('barriga','marinho',[28,71],mais=[37,29],sob=30,nao=[[(338,1322),(446,1357),(460,1500),(250,1500)]]),p('painel','bege',[7,66,69,70,73],mais=[42,44,45,46,47,48,49,50],cheio=True),p('bolinhas','azul',[42,44,45,46,47,48,49,50]),
 p('linhas','branco',[64,65]),p('luzes','amar',[34,35,36],mais=[67,68,72],cheio=True),p('luzesM','branco',[67,68,72]),
 p('encaixeD','marinho',[27],sob=26,cheio=True),
 p('bracoD','branco',[54,55,59,60,61],mais=[17,19,21,22,24,26],cheio=True,sob=3),p('aneis','marinho',[17,19,21,22,24,26],fino=True),p('maoD','amar',[31],sob=3),
 p('encaixeE','amar',[37],mais=[29],sob=4,cheio=True,poli=circ(452,1249,88)),p('furo','marinho',[29],sob=12),
 p('garra','rosa',[5],sob=16),
 p('bracoE','azul',[51],mais=R(75,82)+[14,15,16],cheio=True,sob=16),p('bracoET','branco',R(75,82)+[14,15,16]),
 p('pino','amar',[41],mais=[30],cheio=True),p('pinoM','marinho',[30]),
 p('vidroB','branco',[56],mais=[6,33,57,63],cheio=True),p('vidro','bege',[6],mais=[57,62,63,58,20,23,25,86,87,88,89],sob=22,cheio=True),
 p('brilho','branco',[57,63]),p('suco','amar',[33]),
 p('olhoE','marinho',[23],borra=1.3),p('olhoD','marinho',[20],borra=1.3),p('boca','marinho',[25],borra=1.3),p('bochechas','verm',[86,87,89]),p('nariz','verm',[88]),
]
corteR=[(1057,1000),(1057,1115),(1049,1205),(1100,1400),(1932,1400),(1932,900),(1120,900)]
P['lua']=[
 p('estrela1','branco',[8]),p('estrela2','branco',[14]),p('estrela3','branco',[19]),p('orbita1','branco',[12],fino=True),p('orbita2','branco',[24],fino=True),p('pontos1','branco',[9,10,11]),p('pontos2','branco',[27,28,30]),
 p('corpo','amar',[4,5,6],mais=[7,22,57,13,56,62,40,42]+R(15,18)+[20,21,23]+R(32,37)+[59,60,61,39,41,63]+R(64,69),sob=60,cheio=True,
   nao=[[(905,889),(1000,902),(1150,877),(1290,822),(1393,768),(1480,690),(1400,560),(900,700)],[(1345,1042),(1230,1130),(1100,1192),(1050,1205),(955,1221),(880,1227),(770,1217),(700,1400),(1500,1400)]],
   poli=[(292,700),(300,780),(330,860),(385,930),(440,1000),(495,1052),(560,900),(480,700)]),
 p('nuvens','branco',[7,22]),p('sardas','verm',R(32,37)),p('tracos','branco',[15,16,17,18,20,21,23]),p('onda','lilas',[57]),
 p('olho','lilas',[13,56,62],cheio=True),p('branco','branco',[13],mais=[62],sob=12),p('pupila','tinta',[62]),p('cilios','tinta',[59,60,61],fino=True),
 p('bochecha','verm',[40]),p('boca','verm',[42]),p('nariz','verm',[38]),
 p('bracoD','rosa',[54],mais=[69],cheio=True),p('dedosD','sangue',[69],fino=True),
 p('pernaD','lilas',[58],corta=corteR,sob=4,prolonga=[([(1085,1145),(1000,1190)],70)]),
 p('botaD','verm',[43,47],mais=[25],cheio=True),p('botaDT','branco',[25]),p('canoD','branco',[26],mais=[44,45,46],cheio=True,sob=0),p('canoDT','verm',[44,45,46]),
 p('pernaE','lilas',[58],fora=corteR,sob=20),
 p('botaE','verm',[50,52,53],mais=[31],cheio=True),p('botaET','branco',[31]),p('canoE','branco',[29],mais=[48,49,51],cheio=True,sob=0),p('canoET','verm',[48,49,51]),
 p('bracoE','rosa',[55],mais=[64,65,66,67,68,39,41]),p('dedosE','sangue',[39,41,64,65,66,67],fino=True),p('dobra','tinta',[],linhas=[([(310.5,503),(307,524),(297.5,546),(315,562),(328,580),(333,598),(331,612),(327,632)],3.8)],fino=True),
]
