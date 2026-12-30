# RoboSyn-RUA documentation

<img src="_images/RoboSyn-RUA.svg" alt="RoboSyn-RUA architecture showing how the robot harness connects simulation, real-world deployment, and the RoboRSI self-improvement loop" width="100%">

[![License: Apache 2.0](https://img.shields.io/badge/License-Apache%202.0-green?style=for-the-badge)](LICENSE)
[![GitHub Pages: Docs](https://img.shields.io/badge/GitHub%20Pages-docs-blue?style=for-the-badge&logo=github&logoColor=white)](https://edem-ai.github.io/robosyn-rua-docs/)
[![Python Host 3.12](https://img.shields.io/badge/Host-3.12-blue?style=for-the-badge&logo=python&logoColor=white)](https://edem-ai.github.io/robosyn-rua-docs/SETUP.html)
[![Python Simulator 3.11](https://img.shields.io/badge/Simulator-3.11-blue?style=for-the-badge&logo=python&logoColor=white)](https://edem-ai.github.io/robosyn-rua-docs/SETUP.html)

---

The ten research-agent controllers succeeded in **91 of 100** held-out
RoboSynChallenge episodes. Browse the [episode records](results/robosyn-644-episodes.csv)
and [verify the packages](https://edem-ai.github.io/robosyn-rua-docs/controllers.html#download).
Simulation and agent research require the private source repository.

[Watch all ten tasks](https://edem-ai.github.io/robosyn-rua-docs/benchmark.html) ·
[Download frozen controllers](https://edem-ai.github.io/robosyn-rua-docs/downloads/robosyn-644.zip)

The [Developer Guide](https://edem-ai.github.io/robosyn-rua-docs/#developer-guide)
covers agent skills, launch scripts and local tests.

This repository hosts the rendered site and public downloads. The private
framework repository syncs changes here automatically. Make documentation
edits in the framework repository so the next deployment preserves them.

To preview locally,
run `python3 -m http.server 8000 --bind 127.0.0.1` from the repository root.

RoboSyn-RUA is built on [RAX](https://github.com/robot-agent-exploration/rax).
See the [upstream notice](NOTICE).
