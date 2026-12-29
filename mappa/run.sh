for c in BA W; do
(python3 dl.py ${c}_seg transportation segment $c id,subtype,class,names,connectors,road_flags,access_restrictions,geometry -; python3 dl.py ${c}_pl places place $c id,names,categories,addresses,websites,confidence,geometry - ) &
(for t in land_use water land; do python3 dl.py ${c}_$t base $t $c subtype,class,names,geometry -;done) &
done
(python3 dl.py all_road transportation segment ALL id,subtype,class,names,connectors,road_flags,access_restrictions,geometry class=motorway,trunk,primary; python3 dl.py all_wa base water ALL subtype,class,names,geometry subtype=river,lake,reservoir,canal) &
wait; echo DONE
