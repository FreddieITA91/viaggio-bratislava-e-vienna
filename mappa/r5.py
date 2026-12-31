# 1 gennaio: pista, concerto, Belvedere. 2 gennaio: tour di Sissi, Naschmarkt, Schönbrunn
from routes import *
F='../dati/routes.json';R=json.load(open(F))
def put(k,x):
    c,L=x;s=LineString(c).simplify(1e-5);R[k]={'L':round(L),'c':[[round(a,5),round(b,5)] for a,b in s.coords]};print(k,round(L),'m',round(L/75),'min')
G=build(['W_seg'],'walk');w=lambda k,*p:put(k,route(G,p,1))
RHU=(16.35541,48.21021);LAN=(16.36144,48.21159);RAT=(16.35901,48.21062);GRA=(16.36979,48.20871);DOM=(16.37190,48.20865);TRZ=(16.37037,48.20806);ST=(16.37180,48.20805)
STU=(16.37345,48.18705);PEU=(16.3807,48.1893);BEL=(16.38090,48.19155);MIC=(16.36650,48.20820);NAS=(16.3618,48.1978);KB=(16.35806,48.19663)
w('d01',RHU,LAN,RAT,GRA,DOM,TRZ,ST);w('w_tr_st',TRZ,ST)
w('w_u1_be',STU,PEU,BEL);w('d01c',STU,PEU,BEL);w('w_be_u1',BEL,PEU,STU)
w('w_st_mi',ST,GRA,MIC);w('w_mi_na',MIC,NAS,KB);w('d02b',ST,GRA,MIC,NAS,KB)
U=build(['W_seg'],'subway');SB=(16.31894,48.18605);K4=(16.36914,48.201);KA=(16.3696,48.20039);SP=(16.37152,48.20808);TA=(16.37044,48.19365);S1=(16.37344,48.1871)
put('u4_kb_sb',route(U,[KB,SB],4));put('u4_sb_ka',route(U,[SB,KB,K4],4));put('u1_st_hbf',route(U,[SP,KA,TA,S1],4))
def rev(a,b):R[a]={'L':R[b]['L'],'c':R[b]['c'][::-1]}
rev('u1_hbf_st','u1_st_hbf');rev('u1_ka_hbf','u1_hbf_ka')
for k in('w_si_kh','w_si_st','w_sa_hb','w_si_br','w_br_st','w_lk_be','w_be_na','w_st_sa','u4_sb_sp','u1_st_ps','w_tr_si','d02c'):R.pop(k,None)
json.dump(R,open(F,'w'),separators=(',',':'))
