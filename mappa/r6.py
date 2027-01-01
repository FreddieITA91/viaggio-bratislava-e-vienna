# 1 gennaio: Landtmann, concerto, pista, tram D, Belvedere, Genesis, cena
from routes import *
F='../dati/routes.json';R=json.load(open(F))
def put(k,x):
    c,L=x;s=LineString(c).simplify(1e-5);R[k]={'L':round(L),'c':[[round(a,5),round(b,5)] for a,b in s.coords]};print(k,round(L),'m',round(L/75),'min')
G=build(['W_seg'],'walk');w=lambda k,*p:put(k,route(G,p,1))
LAN=(16.36144,48.21159);GRA=(16.36979,48.20871);ST=(16.37180,48.20805);DOM=(16.37190,48.20865);TRZ=(16.37037,48.20806);RAT=(16.35901,48.21062);TD=(16.36105,48.21090)
BS=(16.37885,48.19130);BEL=(16.38090,48.19155);ELI=(16.37560,48.19042);STU=(16.37345,48.18705);PS=(16.39383,48.21845);REI=(16.39795,48.21900)
w('w_la_st',LAN,GRA,DOM);w('w_tr_ra',TRZ,GRA,RAT);w('d01',LAN,GRA,DOM,TRZ,GRA,RAT,TD)
w('w_bs_be',BS,BEL);w('w_be_el',BEL,ELI);w('w_el_u1',ELI,STU);w('d01c',BS,BEL,ELI,STU);w('w_ps_re',PS,REI);w('w_ra_td',RAT,TD)
T=build(['W_seg'],'tram');put('td_ra_be',route(T,[TD,(16.3660,48.2029),(16.3752,48.2012),BS],4))
json.dump(R,open(F,'w'),separators=(',',':'))
