import pyarrow.parquet as pq,shapely,json,networkx as nx,math,sys
from shapely.geometry import LineString,Point
from shapely.ops import substring
from scipy.spatial import cKDTree
def m(a,b):
    return math.hypot((a[0]-b[0])*111320*math.cos(math.radians(48.18)),(a[1]-b[1])*110574)
def ln(c): return sum(m(c[i],c[i+1]) for i in range(len(c)-1))
WALKW={'steps':1.15,'footway':1,'pedestrian':.95,'path':1.05,'living_street':1,'residential':1.05,'service':1.15,'tertiary':1.1,'secondary':1.2,'primary':1.3,'unclassified':1.1,'cycleway':1.1,'track':1.2,'unknown':1.3}
SPD={'motorway':110,'trunk':80,'primary':45,'secondary':42,'tertiary':38,'residential':25,'unclassified':30,'living_street':12,'service':10,'pedestrian':3}
def build(files,mode):
    G=nx.DiGraph() 
    for f in files:
        for r in pq.read_table(f+'.parquet').to_pylist():
            c=r['class']
            if mode in('tram','subway'):
                if r['subtype']!='rail' or c not in((mode,'unknown') if mode=='tram' else (mode,)): continue
                w=1;ow=False
            else:
                if r['subtype']!='road': continue
                if mode=='walk':
                    if c not in WALKW: continue
                    w=WALKW[c]
                    if c=='service':
                        den=[a for a in (r['access_restrictions'] or []) if a['access_type']=='denied' and not (a.get('when') or {}).get('heading') and not (a.get('when') or {}).get('mode')]
                        if den: w*=3
                    ow=False
                else:
                    if c not in SPD: continue
                    w=36/SPD[c]
                    ow=False;ob=False
                    for a in (r['access_restrictions'] or []):
                        wh=a.get('when') or {}
                        if a['access_type']=='denied' and wh.get('heading')=='backward' and not wh.get('mode'): ow=True
                        if a['access_type']=='denied' and not any(wh.get(k) for k in('heading','mode','during','using','recognized','vehicle')) and c not in('motorway','trunk','primary'): w*=6
            g=shapely.from_wkb(r['geometry'])
            if g.geom_type!='LineString': continue
            cs=[(round(x,7),round(y,7)) for x,y in g.coords]
            for i,j in zip(cs,cs[1:]):
                if i==j: continue
                L=m(i,j)
                for u,v in((i,j),(j,i)):
                    if u==j and ow: continue
                    if not G.has_edge(u,v) or G[u][v]['w']>L*w: G.add_edge(u,v,w=L*w,L=L,c=[u,v])
                G.nodes[i]['p']=i; G.nodes[j]['p']=j
    if mode in('tram','subway'):
        ids=list(G.nodes);K=math.cos(math.radians(48.18))
        t=cKDTree([(n[0]*K,n[1]) for n in ids])
        for a,b in t.query_pairs((18 if mode=='subway' else 70)/111000):
            u,v=ids[a],ids[b]
            if not G.has_edge(u,v):
                L=m(u,v)
                for x,y in((u,v),(v,u)): G.add_edge(x,y,w=L*3+25,L=L,c=[x,y])
    # keep largest comps
    big=set()
    for c in nx.weakly_connected_components(G):
        if len(c)>300: big|=c
    G=G.subgraph(big).copy()
    ids=list(G.nodes); K=math.cos(math.radians(48.18))
    t=cKDTree([(G.nodes[n]['p'][0]*K,G.nodes[n]['p'][1]) for n in ids])
    def near(p,k=1):
        d,i=t.query((p[0]*K,p[1]),k=k); 
        return [ids[i]] if k==1 else [ids[x] for x in i]
    return G,near
def route(GN,pts,k=1):
    G,near=GN; tot=[];L=0;cur=near(pts[0],1)[0]
    for q in pts[1:]:
        best=None
        for t in near(q,k):
            try: w,p=nx.bidirectional_dijkstra(G,cur,t,weight='w')
            except nx.NetworkXNoPath: continue
            w+=m(G.nodes[t]['p'],q)*3
            if best is None or w<best[0]: best=(w,p,t)
        if best is None: print('NO PATH',q); continue
        for u,v in zip(best[1],best[1][1:]):
            e=G[u][v]; L+=e['L']; tot+=e['c'] if not tot else e['c'][1:]
        cur=best[2]
    return tot,L
