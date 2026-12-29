import pyarrow.parquet as pq,shapely,json,gzip,base64,collections
from shapely.geometry import box
from shapely.ops import linemerge
Q=1e5
BB={'DEV':box(16.965,48.143,17.05,48.19),'BA':box(17.05,48.125,17.24,48.185),'W':box(16.27,48.165,16.45,48.245)}
CORE={'DEV':box(16.972,48.168,16.990,48.178),'BA':box(17.088,48.130,17.130,48.162),'W':box(16.345,48.180,16.422,48.224)}
def enc(c):
    out=[];px=py=None
    for x,y in c:
        X,Y=round(x*Q),round(y*Q)
        if px is None: out+=[X,Y]
        elif (X,Y)==(px,py): continue
        else: out+=[X-px,Y-py]
        px,py=X,Y
    return out
def lines(g):
    if g.is_empty: return []
    if g.geom_type=='LineString': return [g]
    if hasattr(g,'geoms'): return [l for p in g.geoms for l in lines(p)]
    return []
def polys(g):
    if g.is_empty: return []
    if g.geom_type=='Polygon': return [g]
    if hasattr(g,'geoms'): return [l for p in g.geoms for l in polys(p)]
    return []
def pe(p): return [enc(r.coords) for r in [p.exterior,*p.interiors] if len(r.coords)>3]
RANK={'motorway':0,'trunk':0,'primary':1,'secondary':2,'tertiary':3,'residential':4,'unclassified':4,'living_street':4,'pedestrian':5,'service':6,'footway':7,'path':7,'steps':7,'cycleway':7}
out={}
def load(f): return pq.read_table(f+'.parquet').to_pylist()
nm=lambda r:((r['names'] or {}).get('primary') or '')
# strade
names=['']; ni={'':0}
def nid(n):
    if n not in ni: ni[n]=len(names); names.append(n)
    return ni[n]
roads=[];rail=[];
for c in BB:
    g=collections.defaultdict(list)
    for r in load(c+'_seg'):
        s=shapely.from_wkb(r['geometry'])
        if r['subtype']=='rail':
            if r['class'] in('tram','standard_gauge','subway'):
                k={'tram':0,'standard_gauge':1,'subway':2}[r['class']]
                if k==2: continue
                for l in lines(shapely.intersection(s,BB[c])): rail.append([k,enc(l.simplify(1.5e-5).coords)])
            continue
        if r['subtype']!='road': continue
        k=RANK.get(r['class'])
        if k is None: continue
        n=nm(r)
        fl=[f for x in (r['road_flags'] or []) for f in x['values']]
        tun='is_tunnel' in fl
        if k>=6:
            if not s.intersects(CORE[c]): continue
            if k==6 and not n and s.length<4e-4: continue
            if k==7 and r['class'] in('footway','path','cycleway') and not n and tun: continue
        g[(k,n if k<6 else '',tun and k<4)].append(shapely.intersection(s,BB[c]))
    for (k,n,t),v in g.items():
        ls=[l for x in v for l in lines(x)]
        if not ls: continue
        m=linemerge(ls) if len(ls)>1 else ls[0]
        for l in lines(m):
            e=enc(l.simplify(1.2e-5 if k<6 else 2e-5).coords)
            if len(e)>=4: roads.append([k,nid(n),int(t),e])
W=[BB['BA'],BB['W'],BB['DEV']]
for r in load('all_road'):
    if r['class'] not in('motorway','trunk','primary'): continue
    s=shapely.from_wkb(r['geometry'])
    s=s.difference(W[0]).difference(W[1]).difference(W[2])
    for l in lines(s):
        e=enc(l.simplify(1.2e-4).coords)
        if len(e)>=4: roads.append([0 if r['class']!='primary' else 8,0,0,e])

import os
if os.path.exists('all_rd2.parquet'):
    for r in load('all_rd2'):
        if r['class'] not in('secondary','tertiary'): continue
        s=shapely.from_wkb(r['geometry'])
        for w in W: s=s.difference(w)
        for l in lines(s):
            e=enc(l.simplify(1.5e-4).coords)
            if len(e)>=4: roads.append([9,0,0,e])
out['names']=names; out['roads']=roads; out['rail']=rail
# acqua
water=[]
big=shapely.unary_union([box(16.25,47.93,17.3,48.27)])
for r in load('all_wa'):
    if r['subtype'] in('river','lake','reservoir','canal'):
        for p in polys(shapely.intersection(shapely.from_wkb(r['geometry']).buffer(0) if 'Poly' in shapely.from_wkb(r['geometry']).geom_type else shapely.from_wkb(r['geometry']),big)):
            if p.area>2e-7: water.append(pe(p.simplify(3e-5)))
for c in BB:
    for r in load(c+'_water'):
        if r['class'] in('swimming_pool','wastewater','drain','basin') or r['subtype'] in('river','canal'): continue
        for p in polys(shapely.from_wkb(r['geometry'])):
            if p.area>8e-9: water.append(pe(p.simplify(1.5e-5)))
out['water']=water
green=[]; plaza=[]; airport=[]
for c in BB:
    for t in('_land_use','_land'):
        for r in load(c+t):
            gm=shapely.from_wkb(r['geometry']); gm=gm.buffer(0) if 'Poly' in gm.geom_type else gm
            a=gm.area
            if t=='_land_use' and r['subtype'] in('park',) or r['class'] in('garden','cemetery','forest','wood','grass','vineyard','allotments','golf_course','meadow','grassland','recreation_ground','scrub'):
                lim=4e-7 if r['class'] in('grass','scrub','meadow','grassland','allotments') else 6e-8
                if a>lim:
                    for p in polys(shapely.intersection(gm,BB[c])): 
                        if p.area>lim/2: green.append([1 if r['class'] in('forest','wood') else 0,pe(p.simplify(2e-5))])
            elif r['class'] in('pedestrian','plaza') and t=='_land_use':
                for p in polys(gm): plaza.append(pe(p.simplify(1e-5)))

if os.path.exists('all_gr.parquet'):
    from shapely.ops import unary_union
    for r in load('all_gr'):
        gm=shapely.from_wkb(r['geometry'])
        if 'Poly' not in gm.geom_type or gm.area<3e-6: continue
        gm=shapely.intersection(gm.buffer(0),big)
        for w in W: gm=gm.difference(w)
        for p in polys(gm.simplify(2e-4)):
            if p.area>2e-6: green.append([1,pe(p)])
for r in load('BA_inf'):
    if r['class'] in('runway','apron','taxiway','taxilane','terminal'):
        gm=shapely.from_wkb(r['geometry'])
        if gm.geom_type=='LineString': gm=gm.buffer({'runway':3e-4}.get(r['class'],8e-5),cap_style='flat')
        for p in polys(gm): airport.append(pe(p.simplify(2e-5)))
out['green']=green; out['plaza']=plaza; out['airport']=airport
bld=[]
for c in('BA','W'):
    for r in load(c+'_bld'):
        for p in polys(shapely.from_wkb(r['geometry'])):
            if p.area>5e-9: bld.append(pe(p.simplify(1.3e-5)))
out['bld']=bld
def sz(o): return len(gzip.compress(json.dumps(o,separators=(',',':'),ensure_ascii=False).encode(),9))
for k,v in out.items(): print(k,len(v),sz(v)//1024,'KB')
json.dump(out,open('../dati/map.json','w'),separators=(',',':'),ensure_ascii=False)
print('tot',sz(out)//1024)
