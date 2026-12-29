from routes import *
R=json.load(open('routes_pre2.json'))
def put(k,x):
    c,L=x; s=LineString(c).simplify(1e-5); R[k]={'L':round(L),'c':[[round(a,5),round(b,5)] for a,b in s.coords]}; print(k,round(L),len(s.coords),R[k]['c'][0],R[k]['c'][-1])
W=build(['W_seg'],'subway')
ST=(16.37344,48.1871);TA=(16.37044,48.19365);KA=(16.3696,48.20039);K4=(16.36914,48.201);KB=(16.35806,48.19663);SB=(16.31894,48.18605)
V=[(16.3525,48.1922),(16.3437,48.1883),(16.3356,48.1845),(16.3277,48.1838)]
put('u1_hbf_ka',route(W,[ST,TA,KA],4)); put('u4_ka_sb',route(W,[K4,KB,SB],4)); put('u4_sb_kb',route(W,[SB,KB],4))
G=build(['W_seg'],'walk'); w=lambda k,*p: put(k,route(G,p,1))
PAL=(16.3122,48.1853);SMK=(16.3121,48.1866);GLO=(16.3087,48.1786);NAS=(16.3618,48.1978);UB=(16.38095,48.1917);SAL=(16.38105,48.19655);HBF=(16.37381,48.18528);STU=(16.37345,48.18705)
w('w_sb_pal',SB,SMK,PAL); w('d02a',SB,SMK,PAL,GLO,SMK,SB); w('d02b',(16.35806,48.19663),NAS,UB,SAL); w('d02c',SAL,UB,HBF); w('w_hbf_u1',HBF,STU)
KHM=(16.36178,48.20381);PS=(16.39386,48.21853);RIE=(16.39601,48.21732);HOT=(16.4132,48.21327);RH=(16.4010,48.2205)
import re
p=re.search(r'id:"reinthaler".*?p:\[([\d.]+),([\d.]+)\]',open('../src/data.js').read()); w('d01b',PS,RIE,(float(p[1]),float(p[2])),HOT)
w('d02',HB:=(16.37381,48.18528),STU) if 0 else None
B=build(['BA_seg'],'walk'); b=lambda k,*p: put(k,route(B,p,1))
HOME=(17.1070,48.1468);MES=(17.10999,48.14625);SNP=(17.1042,48.1404);SLO=(17.11263,48.14839);NED=(17.1111,48.14426);MIG=(17.10677,48.14517);HLN=(17.10828,48.14348);HVI=(17.10806,48.14164);KAM=(17.10676,48.14484)
b('d03',HOME,MES,SNP,SLO,NED,MIG,HLN,HVI,KAM,HOME)
for k in('d02',): R.pop(k)
PE=[(16.3807,48.1893),(16.3793,48.1918),(16.3784,48.1928),(16.377,48.1945),(16.3755,48.197)]
w('d02b',(16.35806,48.19663),NAS,(16.37985,48.1910),PE[1],PE[2],PE[3],PE[4],SAL); w('d02c',SAL,PE[4],PE[3],PE[2],PE[1],PE[0],HBF); w('w_ps_rie',PS,RIE); w('x_rei_hot',(float(p[1]),float(p[2])),HOT); R.pop('x_rei_hot')
put('u2_mq_ps',route(W,[(16.3600,48.2027),(16.35541,48.21021),(16.36303,48.21511),(16.37246,48.21742),(16.38095,48.2189),(16.39308,48.21977)],4))
w('x_bel',NAS,(16.3793,48.1911)); R.pop('x_bel');R.pop('u2_mq_kr',None)
json.dump(R,open('../dati/routes.json','w'),separators=(',',':'))
