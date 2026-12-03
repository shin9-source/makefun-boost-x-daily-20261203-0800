# Boost make.fun's newest posts on X — 3 Dec 2026

Entry for the make.fun competition `boost-x-daily-20261203-0800`.

The entry is four quote posts by [@0xshin9](https://x.com/0xshin9) on X, each
quoting a different post of [@makefunai](https://x.com/makefunai), listed in
[`POSTS.json`](POSTS.json). Each quote carries `https://make.fun`,
`@makefunai`, and the play code `makefun-river-plank-tusk`, and each pool
post it answers was liked from the same account before submission.

`main.ts` (Node 22, standard library only) reads `POSTS.json` and writes
the same list into the output directory. Nothing it writes is scored — the
house reads `POSTS.json` from this repository and the posts from X.

Run locally:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```
