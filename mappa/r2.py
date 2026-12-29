from routes import *
import sys
R={}
def put(k,c,L): R[k]={'L':round(L),'c':[[round(x,5),round(y,5)] for x,y in LineString(c).simplify(1e-5).coords]};print(k,round(L))
if sys.argv[1]=='a':
    B=build(['BA_seg'],'tram');D=build(['BA_seg'],'walk')
    K=(17.12385,48.15488);BL=(17.1189,48.15371)
    a,_=route(B,[(17.1274,48.15772),K]);c,_=route(B,[BL,(17.1161,48.15127),(17.11297,48.14872),(17.1097,48.14714),(17.10556,48.14513)])
    b,_=route(D,[a[-1],c[0]]);i=a+b+c
    put('tram9_in',i,ln(i));d,_=route(B,[(17.10497,48.14494),(17.10556,48.14513)]);put('tram9_out',d+i[::-1],ln(i)+ln(d))
else:
    W=build(['W_seg'],'subway')
    KA=(16.36822,48.2003);PS2=(16.39308,48.21977);SW=(16.37867,48.21171)
    put('u2_mq_kr',*route(W,[(16.3600,48.2027),(16.35541,48.21021),(16.36303,48.21511),(16.37246,48.21742),(16.38095,48.2189),PS2,(16.40493,48.21778),(16.41374,48.21469)],4))
    put('u1_sw_ps',*route(W,[SW,(16.38546,48.21525),(16.39386,48.21853)],4))
    G=build(['W_seg'],'walk'); put('w_khm_mq',*route(G,[(16.36178,48.20381),(16.3600,48.2027)]))
json.dump(R,open('rt_x'+sys.argv[1]+'.json','w'))
