import pyarrow.parquet as pq,shapely,sys,re,unicodedata
def n(s): return unicodedata.normalize('NFKD',s or '').encode('ascii','ignore').decode().lower()
for r in pq.read_table(sys.argv[1]+'_inf.parquet').to_pylist():
    nm=(r['names'] or {}).get('primary')
    if nm and re.search(sys.argv[2],n(nm)) and r['subtype'] in('transit','transportation','airport'):
        p=shapely.from_wkb(r['geometry']).centroid; print(nm,r['subtype'],r['class'],round(p.x,5),round(p.y,5))
