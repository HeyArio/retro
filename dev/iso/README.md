# Workbench for the isometric town

`js/isocity.js` and `js/iso/*.js` are generated. Edit `parts/*.js` (the engine
and 1958) or `ages/*.js` (one file per other age), then run
`node dev/iso/build.mjs`. The site itself never needs this folder.

An age file starts with a comment and ends by returning its kit: palette,
buildings, people, traffic, street furniture. Every name in the list in
`build.mjs` can be used directly; anything that changes while the town runs is
read from `st` (`st.N` night, `st.HOUR`, `st.CHILL` ...). The build adds only
what a file uses. Fields a kit leaves out are borrowed from 1958; a missing
plot is an error, and the site then shows that age side-on.

Tests drive a headless Chrome. From the project root:

    python3 -m http.server 8458 --bind 127.0.0.1
    cd dev/iso/test
    export CHROME=/path/to/chrome

- `ERA=cassette [N=1] [ONLY=arcade,mall] node rig.mjs sheet.mjs` — contact
  sheets of every drawing in an age, by day or night
- `JOBS="name~seed=3&style=cassette~return 1~2" node rig.mjs q.mjs` — one picture
- `ERA=cassette SEEDS=3 MIN=8 node rig.mjs audit.mjs` — collisions and jams
- `ERA=cassette node rig.mjs drill.mjs` — weather, landmarks, fire, blackout,
  parade and the rest, with a picture of each
- `node rig.mjs switch.mjs` — every age in turn on one page
- `ERAS=atompunk node rig.mjs eras.mjs` — compares port 8458 with a second copy
  of the site on 8459. A clean 1958 reference is commit `eadf41a`

Pictures land in `out/`.
