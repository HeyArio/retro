# Workbench for the isometric town

`js/isocity.js` is generated. Edit `parts/*.js`, then run `node dev/iso/build.mjs`.
The site itself never needs this folder: `index.html` loads the finished file.

Tests drive a headless Chrome. From the project root:

    python3 -m http.server 8458 --bind 127.0.0.1
    cd dev/iso/test
    CHROME=/path/to/chrome JOBS="name~seed=3~return 1~2" node rig.mjs q.mjs

Pictures land in `dev/iso/test/out/`. `eras.mjs` compares port 8458 with a
second copy of the site on 8459. A clean 1958 reference is the first commit
on the `iso-all-eras` branch.
