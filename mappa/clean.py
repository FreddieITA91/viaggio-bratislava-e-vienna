import json,sys
from routes import m
from shapely.geometry import LineString,MultiLineString
from shapely.ops import linemerge
R=json.load(open('../dati/routes.json'))
for k,v in R.items():
    if 'c' not in v: continue
    c=[tuple(p) for p in v['c']]
    if k[:3] in('t61','u1_','u2_','tra'):
        i=0
        while i<len(c):
            for j in range(len(c)-1,i,-1):
                if m(c[i],c[j])<14 and j-i>1:
                    L=sum(m(c[q],c[q+1]) for q in range(i,j))
                    if 40<L<900: print(k,'taglio',round(L)); c=c[:i+1]+c[j+1:]; break
            i+=1
        v['c']=c
    if k[0]=='d':
        E={}
        for a,b in zip(c,c[1:]): E[tuple(sorted((a,b)))]=1
        g=linemerge(MultiLineString([list(e) for e in E])); v['m']=[[list(p) for p in l.coords] for l in getattr(g,'geoms',[g])]; del v['c']; print(k,len(v['m']))
json.dump(R,open('../dati/routes.json','w'),separators=(',',':'))
