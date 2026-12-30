# RoboSyn-RUA documentation

**Online documentation** · [edem-ai.github.io/robosyn-rua-docs/](https://edem-ai.github.io/robosyn-rua-docs/)

[Watch all ten tasks](https://edem-ai.github.io/robosyn-rua-docs/benchmark.html) ·
[Download frozen controllers](https://edem-ai.github.io/robosyn-rua-docs/downloads/robosyn-644.zip)

The ten research-agent controllers succeeded in **91 of 100** held-out
RoboSynChallenge episodes. Browse the [episode records](results/robosyn-644-episodes.csv)
and [verify the packages](https://edem-ai.github.io/robosyn-rua-docs/controllers.html#download).
Simulation and agent research require the private source repository.

This repository hosts the rendered site and public downloads. The private
framework repository syncs changes here automatically. Make documentation
edits in the framework repository so the next deployment preserves them.

To preview locally,
run `python3 -m http.server 8000 --bind 127.0.0.1` from the repository root.
