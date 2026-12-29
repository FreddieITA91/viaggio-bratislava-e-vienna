import sys,time,os
import pyarrow.fs as fs
import pyarrow.dataset as ds,pyarrow.compute as pc,pyarrow.parquet as pq
s3=fs.S3FileSystem(anonymous=True,region='us-west-2',proxy_options=os.environ.get('HTTPS_PROXY'),tls_ca_file_path=os.environ.get('SSL_CERT_FILE'))
R="overturemaps-us-west-2/release/2026-12-16.0"
BA=(17.05,48.125,17.24,48.185); W=(16.27,48.165,16.45,48.245); ALL=(16.25,47.93,17.3,48.27); BAc=(17.092,48.136,17.128,48.155); DEV=(16.965,48.143,17.05,48.19); Wc=(16.348,48.183,16.418,48.222)
name,theme,typ,b,cols,cls=sys.argv[1:7]
b={'BA':BA,'W':W,'ALL':ALL,'BAc':BAc,'Wc':Wc,'DEV':DEV}[b]
t=time.time()
d=ds.dataset(f"{R}/theme={theme}/type={typ}/",filesystem=s3,format='parquet')
f=(pc.field('bbox','xmin')<b[2])&(pc.field('bbox','xmax')>b[0])&(pc.field('bbox','ymin')<b[3])&(pc.field('bbox','ymax')>b[1])
if cls!='-':
    k,v=cls.split('='); f=f&pc.field(k).isin(v.split(','))
cols=[c for c in cols.split(',') if c in d.schema.names]
T=d.to_table(columns=cols,filter=f)
pq.write_table(T,name+'.parquet'); print(name,T.num_rows,round(time.time()-t),flush=True)
