from routes import *
B=build(['BA_seg'],'tram'); D=build(['BA_seg'],'drive')
K=(17.12385,48.15488);BL=(17.1189,48.15371)
a,_=route(B,[(17.1274,48.15772),K]); b,_=route(D,[a[-1],BL],4); c,_=route(B,[BL,(17.1161,48.15127),(17.11297,48.14872),(17.1097,48.14714),(17.10556,48.14513)])
R=json.load(open('rt_tr.json'))
i=list(a)+list(b)+list(c); print(ln(i),ln(b))
s=[[round(x,5),round(y,5)] for x,y in LineString(i).simplify(1e-5).coords]
R['tram9_in']={'L':round(ln(i)),'c':s}
d,_=route(B,[(17.10497,48.14494),(17.10556,48.14513)])
R['tram9_out']={'L':round(ln(i)+ln(d)),'c':[[round(x,5),round(y,5)] for x,y in d]+s[::-1]}
json.dump(R,open('rt_tr.json','w'))
