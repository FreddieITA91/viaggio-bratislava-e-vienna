from routes import *
A=build(['BA_seg','DEV_seg'],'drive')
c,L=route(A,[(17.1042,48.1404),(17.0925,48.1410),(17.0705,48.1480),(16.97986,48.18013)],4); print(L,c[-1])
G=build(['DEV_seg'],'walk'); w,M=route(G,[(16.9799,48.1802),(16.9800,48.1745)]); print(M,w[-1])
f=lambda c:[[round(x,5),round(y,5)] for x,y in LineString(c).simplify(1.5e-5).coords]
json.dump({'b29':{'L':round(L),'c':f(c)},'w_devin':{'L':round(M),'c':f(w)}},open('rt_b29.json','w'))
R=json.load(open('../dati/routes.json'));R.update(json.load(open('rt_b29.json')));json.dump(R,open('../dati/routes.json','w'),separators=(',',':'))
