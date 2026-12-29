from PIL import Image;import glob,os
P=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','')
F=sorted(glob.glob(P+'out/foto/*.png'))
for f in F: Image.open(f).convert('RGB').save(P+'foto/'+os.path.basename(f)[:-3]+'webp',quality=72,method=6)
print(sum(os.path.getsize(P+'foto/'+os.path.basename(f)[:-3]+'webp') for f in F)//1024,'KB')
w=Image.new('RGB',(2400,800),'red')
for i,f in enumerate(F): w.paste(Image.open(f).convert('RGB').resize((396,396)),((i%6)*400,(i//6)*400))
w.save(P+'out/foto.png')
