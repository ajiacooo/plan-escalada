#!/usr/bin/env bash
# Pruebas de la lógica de la app (solo necesitan node).
cd "$(dirname "$0")" || exit 1
fail=0
for f in test*.js; do
  if out=$(node "$f" 2>&1); then echo "OK    $f"; else echo "FALLA $f"; echo "$out" | tail -30; fail=1; fi
done
exit $fail
