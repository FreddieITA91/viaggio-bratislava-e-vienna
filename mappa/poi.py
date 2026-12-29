import pyarrow.parquet as pq,shapely,sys,re,unicodedata
def n(s): return unicodedata.normalize('NFKD',s or '').encode('ascii','ignore').decode().lower()
Q=sys.argv[2:]
rows=pq.read_table(sys.argv[1]+'_pl.parquet').to_pylist()
for q in Q:
    print('##',q); c=0
    h=[r for r in rows if re.search(q,n((r['names'] or {}).get('primary')))]
    h.sort(key=lambda r:-(r['confidence'] or 0))
    for r in h[:6]:
        p=shapely.from_wkb(r['geometry']); a=(r['addresses'] or [{}])[0]
        print('  ',r['names']['primary'],'|',a.get('freeform'),'|',round(p.x,5),round(p.y,5),round(r['confidence'],2),(r['websites'] or [''])[0])
