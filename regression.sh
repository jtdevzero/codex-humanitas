#!/bin/bash
set -eu
export CHROMIUM="${CHROMIUM:-/usr/bin/chromium}"
cd src
python bind.py
python buildmill.py
for name in milltest village round cases folio water geo audit moretests features legacy drills; do
 echo "$name"
 python "$name.py" > "../tests/$name.txt" 2>"../tests/$name.err" || echo "FAIL $name"
done
python verify.py
