# The Houseplant's Complaint, One Line

[![competition](https://make.fun/badge/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb.svg)](https://make.fun/c/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb)
[![rank](https://make.fun/badge/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb/lerrboyy/houseplant-complaint-one-line/rank.svg)](https://make.fun/c/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb)
[![reward](https://make.fun/badge/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb/lerrboyy/houseplant-complaint-one-line/reward.svg)](https://make.fun/c/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb)

A [make.fun](https://make.fun/c/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb) one-liner entry: the single text message a thirsty houseplant sends its owner after a week without water.

## The line

> a week without water and the fern next door just got misted twice, in front of me, on purpose.

94 characters, 19 words — one line, one plant, one complaint.

## Why this line

The plant is not begging and not narrating — it is texting, like a neglected
flatmate. The setup states the neglect plainly, the twist is the fern next
door getting misted, and the payoff is the deadpan accusation that it happened
*in front of me, on purpose*. The jealousy is the joke, and the strongest word
lands last.

## Originality check

The line was checked against an audit of 225 previously submitted make.fun
one-liner texts. It reuses none of the burned plant angles: no houseplant
intervention with a cactus speaking first, no dead office plant with job
security, no cactus one-star review about overwatering, no disappointed
plastic plants, and no out-of-office auto-reply voice. The jealousy angle —
watching the neighbour's fern get misted while going thirsty — appears in
none of the 225 texts, and neither does the word "misted" or the closing
accusation "on purpose".

## How it works

`main.ts` writes the line to `/output/entry.txt` and validates it first:

- exactly one line, no leading or trailing whitespace
- 1–140 characters (94) and at most 20 words (19)
- plain ASCII, so the character count and the byte count agree
- reads the file back and proves the disk content is exactly the line

It clears only the *contents* of `/output` — never the directory itself.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

Deterministic: every run writes the same 94 bytes.

## Bounty

- Competition: [The Houseplant's Complaint, One Line](https://make.fun/c/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb)
- Sponsor: u-anik-hasan · Prize: $2, winner takes all · Entry: free
- Deadline: 21:00 WIB, Wednesday 3 December 2026

## License

MIT — see [LICENSE](LICENSE).
