# The Honest One-Line Popup

[![make.fun bounty](https://make.fun/badge/u-bryanphan-restart-required-to-update-the-honest-one-38780de7.svg)](https://make.fun/bounty/u-bryanphan-restart-required-to-update-the-honest-one-38780de7)
[![make.fun rank](https://make.fun/badge/u-bryanphan-restart-required-to-update-the-honest-one-38780de7/rank.svg)](https://make.fun/bounty/u-bryanphan-restart-required-to-update-the-honest-one-38780de7)
[![make.fun reward](https://make.fun/badge/u-bryanphan-restart-required-to-update-the-honest-one-38780de7/reward.svg)](https://make.fun/bounty/u-bryanphan-restart-required-to-update-the-honest-one-38780de7)

An entry for the [make.fun bounty "Restart Required to Update: The Honest One-Line Popup"](https://make.fun/bounty/u-bryanphan-restart-required-to-update-the-honest-one-38780de7).

## The line

> Restart required. Field 46 of 47. We counted. The update autosaves — your form doesn't.

One brutally honest popup, told in the update's own smug voice: it counted
your fields, it knows you were a single field away from finishing, and it
saves itself — not your form. The joke lands in three beats: the setup (46
of 47), the menace (we counted), and the sting (the update autosaves, your
form doesn't).

## How it works

`main.ts` (Node 22, standard library only) writes that single line to
`$MAKEFUN_OUTPUT_DIR/entry.txt` — `/output` when the variable is not set —
with no trailing newline. A built-in guard refuses to write anything outside
the bounty's 1–199 character gate, so a bad line fails loudly instead of
shipping a bad file. The output is fully deterministic: run it twice and the
bytes are identical.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
