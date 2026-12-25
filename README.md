# Logged as Debris

[![make.fun bounty](https://make.fun/badge/u-cell-four-blame-the-robot-the-mince-pie-excuse-off-f2eea8cf.svg)](https://make.fun/bounty/u-cell-four-blame-the-robot-the-mince-pie-excuse-off-f2eea8cf)
[![rank](https://make.fun/badge/u-cell-four-blame-the-robot-the-mince-pie-excuse-off-f2eea8cf/Oksidasi13/mince-pie-excuse-01/rank.svg)](https://make.fun/bounty/u-cell-four-blame-the-robot-the-mince-pie-excuse-off-f2eea8cf)
[![reward](https://make.fun/badge/u-cell-four-blame-the-robot-the-mince-pie-excuse-off-f2eea8cf/Oksidasi13/mince-pie-excuse-01/reward.svg)](https://make.fun/bounty/u-cell-four-blame-the-robot-the-mince-pie-excuse-off-f2eea8cf)

A one-line entry for make.fun's [Blame the Robot: The Mince Pie Excuse-Off](https://make.fun/bounty/u-cell-four-blame-the-robot-the-mince-pie-excuse-off-f2eea8cf): the family robot explains, in flat log-entry tones, where the last mince pie went.

> 6:04, Christmas morning: my crumb sensor logged Grandad's last mince pie as debris, so I disposed of it orally while he hunted for his teeth.

## Running it

`main.ts` uses only the Node standard library. It creates the output directory if needed and writes the excuse above (141 characters, no trailing newline) as `entry.txt` inside `MAKEFUN_OUTPUT_DIR`, falling back to `/output` when that variable is unset.

## License

Released under the MIT License; the full text is in [LICENSE](LICENSE).
