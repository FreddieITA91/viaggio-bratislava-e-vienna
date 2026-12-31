import json,gzip,base64,re
import os
P=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','')
rd=lambda f:open(P+f,encoding='utf8').read()
m=json.loads(rd('dati/map.json')); m['routes']=json.loads(rd('dati/routes.json')); m['vie']=json.loads(rd('dati/vie_geo.json'))
b=base64.b64encode(gzip.compress(json.dumps(m,separators=(',',':'),ensure_ascii=False).encode(),9,mtime=0)).decode()
css=rd('node_modules/@fontsource-variable/hanken-grotesk/index.css'); font=''
for sub in('latin-ext','latin'):
    u=re.search(r'hanken-grotesk-%s-wght-normal\.woff2.*?unicode-range:([^;]+);'%sub,css,re.S)[1]
    d=base64.b64encode(open(P+f'node_modules/@fontsource-variable/hanken-grotesk/files/hanken-grotesk-{sub}-wght-normal.woff2','rb').read()).decode()
    font+=f'@font-face{{font-family:"Hanken Grotesk Variable";font-weight:100 900;font-display:swap;src:url(data:font/woff2;base64,{d}) format("woff2");unicode-range:{u}}}\n'
ml=(rd('node_modules/leaflet/dist/leaflet.js')+'\n'+rd('node_modules/fflate/umd/index.js')).replace('</script','<\\/script'); ml=re.sub(r'\n//# sourceMappingURL.*','',ml)
import subprocess
leggi=subprocess.run(['node',P+'strumenti/leggi.js'],capture_output=True,text=True,check=True).stdout
import os,sys
OUT=sys.argv[1] if len(sys.argv)>1 else P+'index.html'
def im(m):
    f=P+'foto/'+m[1]+'.webp'
    return 'data:image/webp;base64,'+base64.b64encode(open(f,'rb').read()).decode() if os.path.exists(f) else ''
leggi=re.sub(r'/\*IMG:([\w-]+)\*/',im,leggi)
h=rd('src/index.html')
for k,v in{'/*LEGGI*/':leggi,'/*FONT*/':font,'/*MLCSS*/':re.sub(r'url\([^)]*\)','none',rd('node_modules/leaflet/dist/leaflet.css')),'/*CSS*/':rd('src/app.css'),'/*MAP*/':b,'/*ML*/':ml,'/*METEO*/':(rd('src/meteo0.json') if os.path.exists(P+'src/meteo0.json') else ''),'/*DATA*/':rd('src/data.js'),'/*VIEJS*/':rd('src/vie.js').replace('/*VIE*/',rd('dati/vie.json')),'/*ORE*/':rd('src/ore.js'),'/*WX*/':rd('src/meteo.js'),'/*APP*/':rd('src/app.js').replace('/*BIGL*/',rd('src/biglietti.js')).replace('/*BLOCCHI*/',rd('src/blocchi.js')).replace('/*SITO*/',rd('src/sito.js'))}.items(): 
    a,c=h.split(k,1) if h.count(k)==1 else (_ for _ in ()).throw(Exception(k)); h=a+v+c
open(OUT,'w',encoding='utf8').write(h)
if len(sys.argv)<2: # versione del sito: impronta della pagina e degli altri file salvati
    import hashlib
    H=hashlib.sha256(h.encode())
    for f in('src/sw.js','manifest.webmanifest','icone/180.png','icone/192.png','icone/512.png'): H.update(open(P+f,'rb').read())
    open(P+'sw.js','w',encoding='utf8').write(rd('src/sw.js').replace('/*VER*/',H.hexdigest()[:12]))
print(len(h)//1024,'KB')
