# 2 gennaio sera: da Most SNP a casa passando dai mercatini. 3 gennaio sera: dai mercatini alla Modrá Hviezda
from routes import *
F='../dati/routes.json';R=json.load(open(F))
def put(k,x):
    c,L=x;s=LineString(c).simplify(1e-5);R[k]={'L':round(L),'c':[[round(a,5),round(b,5)] for a,b in s.coords]};print(k,round(L),'m',round(L/75),'min')
G=build(['BA_seg'],'walk');w=lambda k,*p:put(k,route(G,p,4))
SNP=(17.10461,48.14053);HV=(17.10806,48.14164);HL=(17.10822,48.14345);FP=(17.10544,48.14431);HOME=(17.1070,48.1468);MO=(17.10320,48.14160)
w('w_snp_mk',SNP,HV,HL);w('w_mk_fp',HL,FP);w('w_fp_home',FP,HOME);w('w_mk_mo',HV,MO);w('tmp',HL,HOME)
R['w_snp_mk']['c']=R['w_snp_home']['c'][:3]+R['w_snp_mk']['c'][1:];R['w_snp_mk']['L']+=45   # dalla banchina, come nella strada diretta
R.pop('tmp');json.dump(R,open(F,'w'),separators=(',',':'))
