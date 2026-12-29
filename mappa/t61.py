from routes import *
B=build(['BA_seg'],'drive')
c,L=route(B,[(17.20032,48.17089),(17.18983,48.17139),(17.1819,48.16945),(17.17888,48.16636),(17.17494,48.17026),(17.17149,48.17335),(17.16838,48.17211),(17.16533,48.17012),(17.15782,48.16951),(17.14504,48.16328),(17.1358,48.15879),(17.12694,48.15758)],1)
R=json.load(open('../dati/routes.json'));R['t61_in']={'L':round(L),'c':[[round(x,5),round(y,5)] for x,y in LineString(c).simplify(1e-5).coords]};print(L)
json.dump(R,open('../dati/routes.json','w'),separators=(',',':'))
