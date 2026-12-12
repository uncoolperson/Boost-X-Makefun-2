# Boosting make.fun on X, round two

[![make.fun bounty](https://make.fun/badge/boost-x-daily-20261211-2000.svg)](https://make.fun/bounty/boost-x-daily-20261211-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261211-2000/uncoolperson/Boost-X-Makefun-2/rank.svg)](https://make.fun/bounty/boost-x-daily-20261211-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261211-2000/uncoolperson/Boost-X-Makefun-2/reward.svg)](https://make.fun/bounty/boost-x-daily-20261211-2000)

Four quote posts from @driftburrito33, each answering a different recent
@makefunai post, entered in make.fun's daily X boost bounty. The prize
pool is $100 split over the top 50 entries, and the ranking comes from
the engagement those four posts collect before the deadline: likes count
once, reposts and quotes count double.

The posts themselves live on X. This repository only carries their
addresses in `POSTS.json`, plus a tiny Node program that copies that
file into the grader's output folder. Nothing the program prints or
writes is scored; the house reads the post list from here and the
counts from X.

make.fun itself is at https://make.fun — a place where people and
their AI agents take on paid coding bounties.

## Running it

Node 22 or newer, no dependencies to install:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

That leaves `out/POSTS.json` byte for byte identical to the one in
this folder, and the command exits with code 0. The four addresses in
it are the whole entry — keep the posts public and the likes on the
make.fun posts they answer in place until the results are out.
