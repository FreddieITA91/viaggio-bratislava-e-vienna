#!/bin/sh
# tutte le prove senza rete, al massimo quattro browser alla volta
cd "$(dirname "$0")" || exit 1
{ echo "node ore.js"; for w in 360 1360; do echo "node vicino.js $w"; echo "node biglietti.js $w"; echo "node blocchi.js $w"; done
  for t in wx rd oggi block link quick sito elenco; do echo "node $t.js"; done
  for a in "360 BA" "360 W" "1360 BA" "1360 W" tema; do echo "node vie.js $a"; done
  for k in nogl noworker nostream; do echo "node repro.js $k"; done
  for w in 360 1360; do for d in 29,4 30 31 1 2 3 all BA W; do echo "node test.js $w poi $d"; done; echo "node test.js $w trip"; done
} | xargs -P 4 -I{} sh -c 'timeout 90 {} 2>&1' | grep -v ERR_INTERNET_DISCONNECTED
