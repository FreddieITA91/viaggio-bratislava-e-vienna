# 2 gennaio senza giro alla stazione: dall'hotel al tour, Sopherl, Kettenbrückengasse
from routes import *
F='../dati/routes.json';R=json.load(open(F))
def put(k,x):
    c,L=x;s=LineString(c).simplify(1e-5);R[k]={'L':round(L),'c':[[round(a,5),round(b,5)] for a,b in s.coords]};print(k,round(L),'m',round(L/75),'min')
G=build(['W_seg'],'walk');w=lambda k,*p:put(k,route(G,p,1))
ST=(16.37180,48.20805);GRA=(16.36979,48.20871);MIC=(16.36650,48.20820);SOP=(16.36097,48.19778);KB=(16.35806,48.19663)
w('w_mi_so',MIC,SOP);w('w_so_kb',SOP,KB);w('d02b',ST,GRA,MIC,SOP,KB)
for k in('w_mi_na','w_hbf_u1'):R.pop(k,None)
json.dump(R,open(F,'w'),separators=(',',':'))
