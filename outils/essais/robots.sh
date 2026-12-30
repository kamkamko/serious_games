mkdir -p /tmp/essai; cd "$(dirname "$0")"; rm -f /tmp/essai/r-*.txt
for i in ${1:-26 27 28 29 30 31}; do for m in juste faux; do echo "$m $i"; done; done | xargs -P ${2:-4} -L1 sh -c 'timeout 400 node robot.js $0 1 $1 $(($1+1)) > /tmp/essai/r-$0-$1.txt 2>&1'
for f in /tmp/essai/r-*.txt; do echo "== $f"; cut -c1-420 $f | tail -4; done
