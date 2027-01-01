"""Percorso da casa (Bratislava) o dall'hotel (Vienna) a ogni posto di src/data.js.
Si lancia nella cartella con i file .parquet scaricati da run.sh:  python3 .../mappa/vie.py BA | W | unisci
Per ricalcolare solo alcuni posti di Vienna e aggiornarli nei file:  python3 .../mappa/vie.py W sopherl,lock
Scrive dati/vie.json (tempi e fermate) e dati/vie_geo.json (linee da disegnare)."""
import sys,os,json,subprocess,math
D=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,D);REPO=os.path.join(D,'..')
from routes import *
P=json.loads(subprocess.run(['node','-e','const s=require("fs").readFileSync(process.argv[1],"utf8");console.log(JSON.stringify(new Function(s+";return POI")().map(p=>({id:p.id,ci:p.ci,x:p.x||0,p:p.p}))))',REPO+'/src/data.js'],capture_output=True,text=True,check=True).stdout)
SOLO=sys.argv[2].split(',') if len(sys.argv)>2 else None
if SOLO: P=[p for p in P if p['id'] in SOLO]
HOME=(17.1070,48.1468);HOTEL=(16.4132,48.21327)
R=json.load(open(REPO+'/dati/routes.json'))
mins=lambda L:max(1,math.ceil(L/76))           # passo tranquillo
tot=lambda t:math.ceil(t) if t<13 else 5*math.ceil((t-1.5)/5)   # con i mezzi si arrotonda a 5 minuti
FISSA={'nye':'Schwedenplatz','nye2':'Rathaus'}   # come nella scheda Spostamenti: la sera del 31 Stephansplatz è chiusa
SU={'slavin':8,'castle':5}                      # minuti in più per la salita
def geo(c,end=None):
    if end and m(c[-1],end)>8: c=c+[tuple(end)]
    s=LineString(c).simplify(1e-5) if len(c)>1 else None
    return [[round(a,5),round(b,5)] for a,b in s.coords] if s else [[round(c[0][0],5),round(c[0][1],5)]]*2
def walk(G,a,p):
    c,L=route(G,[a,p],6)
    if not c: c=[a]
    return geo(c,p),L+m(c[-1],p)
U={ # stazioni nell'ordine della linea: nome, punto; capolinea nei due versi
'u1':[['Südtiroler Platz-Hauptbahnhof',16.37344,48.1871],['Taubstummengasse',16.37044,48.19365],['Karlsplatz',16.3696,48.20039],['Stephansplatz',16.37152,48.20808],['Schwedenplatz',16.37867,48.21171],['Nestroyplatz',16.38546,48.21525],['Praterstern',16.39386,48.21853]],
'u2':[['Karlsplatz',16.36911,48.20155],['Museumsquartier',16.36122,48.20271],['Volkstheater',16.35785,48.20522],['Rathaus',16.35541,48.21021],['Schottentor',16.36303,48.21511],['Schottenring',16.37246,48.21742],['Taborstraße',16.38132,48.21922],['Praterstern',16.39308,48.21977],['Messe-Prater',16.40493,48.21778],['Krieau',16.41374,48.21469]],
'u3':[['Neubaugasse',16.35267,48.19932],['Volkstheater',16.3591,48.20558],['Herrengasse',16.3651,48.20932],['Stephansplatz',16.37204,48.20846],['Stubentor',16.37928,48.20695],['Landstraße',16.38485,48.20692]],
'u4':[['Schönbrunn',16.31894,48.18605],['Meidling Hauptstraße',16.32792,48.18364],['Längenfeldgasse',16.33501,48.18486],['Margaretengürtel',16.34303,48.18849],['Pilgramgasse',16.35428,48.19213],['Kettenbrückengasse',16.35806,48.19663],['Karlsplatz',16.36914,48.201],['Stadtpark',16.37972,48.20289],['Landstraße',16.38567,48.20576],['Schwedenplatz',16.37761,48.21179],['Schottenring',16.37195,48.21656]]}
VERSO={'u1':('Oberlaa o Alaudagasse','Leopoldau'),'u2':('Karlsplatz','Seestadt'),'u3':('Ottakring','Simmering'),'u4':('Hütteldorf','Heiligenstadt')}
def BA():
    G=build(['BA_seg'],'walk');V={};K={}
    for p in P:
        i=p['id']
        if p['ci']!='BA' or p['x'] or i=='home': continue
        if i in('devin','bts','trn','tipos'): continue
        c,L=(R['w_home_snp']['c'],R['w_home_snp']['L']) if i=='mostsnp' else walk(G,HOME,p['p'])
        V[i]={'w':[round(L),mins(L)+SU.get(i,0)]};K[i]={'w':c}
    a=R['w_home_kap'];q={x['id']:x['p'] for x in P};TRN=(17.1274,48.15772)
    def mez(i,s,c0,c1,L1,t): V[i]={'t':{'s':s,'a':[a['L'] if c0=='w_home_kap' else R[c0]['L'],0],'z':[round(L1),mins(L1)] if L1 else None,'m':t}};V[i]['t']['a'][1]=mins(V[i]['t']['a'][0]);K[i]={'a':R[c0]['c'],'z':c1}
    c,L=walk(G,TRN,q['tipos'])
    mez('tipos',[['t9','Kapucínska','Trnavské mýto','Ružinov',11]],'w_home_kap',c,L,tot(5+4+11+mins(L)))
    mez('trn',[['t9','Kapucínska','Trnavské mýto','Ružinov',11]],'w_home_kap',None,0,20)
    mez('bts',[['t9','Kapucínska','Trnavské mýto','Ružinov',11],['t61','Trnavské mýto','Letisko','Letisko',19]],'w_home_kap',None,0,45)
    mez('devin',[['b29','Most SNP','Hrad Devín','Devín',20]],'w_home_snp',R['w_devin']['c'],R['w_devin']['L'],45)
    return V,K,{}
def W():
    T=build(['W_seg'],'subway');geoU={}
    for l,s in U.items():
        # linea intera, passando per una stazione solo se altrimenti resta lontana dal binario; poi si taglia fermata per fermata
        pt=[tuple(x[1:]) for x in s];via=[0,len(s)-1];K8=math.cos(math.radians(48.2));sc=lambda q:(q[0]*K8,q[1])
        while 1:
            c,L=route(T,[pt[i] for i in via],4);ls=LineString([sc(q) for q in c])
            far=[(ls.distance(Point(sc(q)))*111000,i) for i,q in enumerate(pt) if i not in via]
            if not far or max(far)[0]<130: break
            via=sorted(via+[max(far)[1]])
        d=[ls.project(Point(sc(q))) for q in pt];g=[]
        for i,(u,v) in enumerate(zip(d,d[1:])):
            e=m(pt[i],pt[i+1]);x=(v-u)*111000
            if not .8<x/e<1.45: print('CONTROLLA',l,s[i][0],s[i+1][0],round(x),round(e))
            g.append(geo([(q[0]/K8,q[1]) for q in substring(ls,u,v).coords]))
        print(l,'passa per',[s[i][0] for i in via],'scarto massimo',round(max(ls.distance(Point(sc(q)))*111000 for q in pt)))
        geoU[l]=g
    # rete: nodi (linea, indice), 1,7 minuti a fermata, 4 per cambiare
    N=nx.DiGraph()
    for l,s in U.items():
        for i in range(len(s)-1): N.add_edge((l,i),(l,i+1),w=1.7);N.add_edge((l,i+1),(l,i),w=1.7)
    ns=[(l,i,x[0]) for l,s in U.items() for i,x in enumerate(s)]
    for a in ns:
        for b in ns:
            if a[0]!=b[0] and a[2]==b[2]: N.add_edge(a[:2],b[:2],w=4+2.5)
    met,pat=nx.single_source_dijkstra(N,('u2',9),weight='w')
    G=build(['W_seg'],'walk');GG,near=G
    # distanza a piedi da ogni stazione, con un limite
    st={}
    for l,i,n in ns: st[(l,i)]=nx.single_source_dijkstra_path_length(GG,near(U[l][i][1:],1)[0],cutoff=2600,weight='w')
    A=R['w_hot_kr'];V={};K={}
    for p in P:
        i=p['id']
        if p['ci']!='W' or p['x'] or i=='hotel': continue
        c,L=(A['c'],A['L']) if i=='krieau' else walk(G,HOTEL,p['p']);V[i]={'w':[round(L),mins(L)]};K[i]={'w':c}
        if L<900: continue
        best=None
        for k,ds in st.items():
            if k==('u2',9): continue
            if i in FISSA and U[k[0]][k[1]][0]!=FISSA[i]: continue
            for t in near(p['p'],6):
                if t in ds:
                    x=met[k]+(ds[t]+3*m(t,p['p']))/76
                    if best is None or x<best[0]: best=(x,k)
        k=best[1];seg=[]
        for a in pat[k]:
            if seg and seg[-1][0]==a[0]: seg[-1][2]=a[1]
            else: seg.append([a[0],a[1],a[1]])
        seg=[s for s in seg if s[1]!=s[2]]
        c1,L1=walk(G,tuple(U[k[0]][k[1]][1:]),p['p'])
        if L1<60: c1,L1=None,0
        ride=sum(abs(s[1]-s[2])*1.7 for s in seg)+6.5*(len(seg)-1)
        t=tot(mins(A['L'])+3+ride+(mins(L1) if L1 else 0))
        if t<V[i]['w'][1]:
            V[i]['t']={'s':[[l,U[l][a][0],U[l][b][0],VERSO[l][b>a],round(abs(a-b)*1.7),abs(a-b)] for l,a,b in seg],'a':[A['L'],mins(A['L'])],'z':[round(L1),mins(L1)] if L1 else None,'m':t}
            K[i].update(a=A['c'],z=c1,s=seg)
        if V[i]['w'][1]>35: V[i].pop('w');K[i].pop('w')
        print(i,V[i].get('w'),V[i].get('t'))
    return V,K,{l:{'n':[[x[1],x[2]] for x in U[l]],'c':g} for l,g in geoU.items()}
if SOLO:
    v,k,_=W();V=json.load(open(REPO+'/dati/vie.json'));g=json.load(open(REPO+'/dati/vie_geo.json'));V.update(v);g['p'].update(k)
    json.dump(V,open(REPO+'/dati/vie.json','w'),separators=(',',':'),ensure_ascii=False);json.dump(g,open(REPO+'/dati/vie_geo.json','w'),separators=(',',':'))
elif sys.argv[1]!='unisci':
    json.dump({'BA':BA,'W':W}[sys.argv[1]](),open('vie_'+sys.argv[1]+'.json','w'))
else:
    V={};K={};L={}
    for c in('BA','W'):
        v,k,l=json.load(open(f'vie_{c}.json'));V.update(v);K.update(k);L.update(l)
    json.dump(V,open(REPO+'/dati/vie.json','w'),separators=(',',':'),ensure_ascii=False)
    json.dump({'p':K,'l':L},open(REPO+'/dati/vie_geo.json','w'),separators=(',',':'))
    print(len(V),'posti;',os.path.getsize(REPO+'/dati/vie_geo.json')//1024,'KB')
