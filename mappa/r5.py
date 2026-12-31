# 1 gennaio con il tour di Sissi, 2 gennaio con il Belvedere al mattino e Schönbrunn al pomeriggio
from routes import *
F='../dati/routes.json';R=json.load(open(F))
def put(k,x):
    c,L=x;s=LineString(c).simplify(1e-5);R[k]={'L':round(L),'c':[[round(a,5),round(b,5)] for a,b in s.coords]};print(k,round(L),'m',round(L/75),'min',R[k]['c'][0],R[k]['c'][-1])
G=build(['W_seg'],'walk');w=lambda k,*p:put(k,route(G,p,1))
RHU=(16.35541,48.21021);LAN=(16.36144,48.21159);RAT=(16.35901,48.21062);GRA=(16.36979,48.20871);DOM=(16.37190,48.20865);TRZ=(16.37037,48.20806);SIS=(16.36589,48.20771);ST=(16.37180,48.20805)
HBF=(16.37381,48.18528);STU=(16.37345,48.18705);PEU=(16.3807,48.1893);BEL=(16.38090,48.19155);NAS=(16.3618,48.1978);KB=(16.35806,48.19663);SAL=(16.38105,48.19655);SP=(16.37905,48.20285)
BRA=(16.36858,48.20720)
w('d01',RHU,LAN,RAT,GRA,DOM,TRZ,SIS,BRA,ST);w('w_si_br',SIS,BRA);w('w_br_st',BRA,ST)
w('w_lk_be',HBF,STU,PEU,BEL);w('w_be_na',BEL,NAS,KB);w('d02b',HBF,STU,PEU,BEL,NAS,KB)
w('w_st_sa',SP,SAL)
U=build(['W_seg'],'subway');SB=(16.31894,48.18605);K4=(16.36914,48.201)
put('u4_kb_sb',route(U,[KB,SB],4));put('u4_sb_sp',route(U,[SB,KB,K4,SP],4))
R['u1_st_ps']={'L':R['u1_ps_st']['L'],'c':R['u1_ps_st']['c'][::-1]}
for k in('w_si_kh','w_si_st','w_sa_hb'):R.pop(k,None)
json.dump(R,open(F,'w'),separators=(',',':'))
