# tappe a piedi del 1 gennaio con il Museo di Sissi
from routes import *
F='../dati/routes.json';R=json.load(open(F))
RHU=(16.35541,48.21021);LAN=(16.36144,48.21159);RAT=(16.35901,48.21062);GRA=(16.36979,48.20871);DOM=(16.37190,48.20865);TRZ=(16.37037,48.20806);SIS=(16.36589,48.20771);KHM=(16.36178,48.20381)
G=build(['W_seg'],'walk')
def w(k,*p):
    c,L=route(G,p,1);s=LineString(c).simplify(1e-5);R[k]={'L':round(L),'c':[[round(a,5),round(b,5)] for a,b in s.coords]};print(k,round(L),'m',round(L/75),'min',R[k]['c'][-1])
w('d01',RHU,LAN,RAT,GRA,DOM,TRZ,SIS,KHM)
w('w_ra_st',RAT,GRA,DOM);w('w_st_tr',DOM,TRZ);w('w_tr_si',TRZ,SIS);w('w_si_kh',SIS,KHM)
json.dump(R,open(F,'w'),separators=(',',':'))
