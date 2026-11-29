---
paper: Raft
authors: [Diego Ongaro, John Ousterhout]
read_on: 2026-11-29
tags: [consensus, replication]
---

# The replicated log

The leader chooses the position of each new command. Replicas can be at different points in the log while they exchange messages.

## Reading the replicas

![[replicated-log-en.svg|760]]

The cluster has three servers. The leader is in term 4. Entry z at index 3 is from this term and has reached a majority.

## Log entries

| Index | Term | Command | Copies |
| --- | --- | --- | --- |
| 1 | 2 | `x` | All three |
| 2 | 3 | `y` | All three |
| **3** | **4** | `z` | ==S1 and S2== |
| 4 | 4 | `w` | S1 only |

> [!tip] Commit by counting
> In its own term, the leader can commit an entry once a majority stores it. Earlier entries become committed along with it.

## Reading checklist

- [x] Locate the current term.
- [/] Trace the message to S2.
- [ ] Apply entry z to the state machine.
- [?] What if the leader fails before S3 catches up?
- [>] Revisit membership changes.
- [-] Count acknowledgments from a fixed pair.

## Following the paper

A follower checks the previous index and term before accepting new entries. A conflict can send the leader back to an earlier position in the log.

A later question is how to bound the on-disk history. Keep a note on [[Log compaction]].

Related reading: [[Logical Clocks]]. #consensus #replication

[Read the USENIX paper](https://www.usenix.org/conference/atc14/technical-sessions/presentation/ongaro)
