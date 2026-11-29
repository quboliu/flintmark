# Logical clocks

Leslie Lamport · Communications of the ACM · 1978

A message carries a piece of the sender’s past. Sending comes before receiving, even when the two wall clocks disagree.

![Two processes exchanging a timestamped message](figures/message-path-en.svg)

> [!note] Reading the trace
> Follow p₂ to q₂. The receiver advances from 1 to 3.

## What counts as evidence?

**One direction is guaranteed.** If event a can influence event b, a’s clock reading is smaller. The reverse inference needs more evidence.

A timestamp records ==an order compatible with causality==. A [[Raft Log|replicated log]] solves a different problem. #ordering #causality

The tie between two readings of 3 is a useful test case.[^tie] %% Keep the tie case when redrawing the example. %%

[^tie]: An agreed process order can break a tie between clock values.

## Three ways to order events

> [!note] Same process
> A process observes its own events in sequence.

> [!tip] Across a message
> Sending precedes receiving. A later local event inherits that dependency.

> [!question] Independent work
> Can either event reach the other along a chain of local steps and messages?

## Computing a timestamp

For a send, increment the local clock before attaching it to the message. For a receive, start one tick past both values.

~~~python
def receive(local, message):
    return max(local, message) + 1

local = 1
arrival = receive(local, message=2)
~~~

Here the receiver moves from 1 to 3. Another process can independently record 3 for its next event.

## The clock condition

The short formula $a \to b$ says that a can influence b through a chain of events.

$$
a \to b \quad\Longrightarrow\quad C(a) < C(b)
$$

For the example message, the receive rule gives

$$
C(q_2) = \max(1, 2) + 1 = 3.
$$

Sorting equal readings by process identifier extends the order consistently.

## A message in flight

P stamps its message before sending. Q receives it after doing one local step.

~~~mermaid
---
config:
  theme: base
  themeVariables:
    fontFamily: HYKongShanKai, Georgia, serif
    actorBkg: '#dce9df'
    actorBorder: '#789a88'
    actorTextColor: '#284c42'
    actorLineColor: '#7f9c8d'
    signalColor: '#a45639'
    signalTextColor: '#344d45'
    noteBkgColor: '#eee2cc'
    noteBorderColor: '#c9b594'
    noteTextColor: '#463f34'
  sequence:
    mirrorActors: false
    actorFontFamily: HYKongShanKai, Georgia, serif
    messageFontFamily: HYKongShanKai, Georgia, serif
    noteFontFamily: HYKongShanKai, Georgia, serif
---
sequenceDiagram
    participant P as Process P
    participant Q as Process Q
    rect rgb(248, 244, 235)
        Note over P: p₂ · clock 2
        P->>Q: message m · timestamp 2
        Note over Q: q₂ · clock 3
    end
~~~

The receive depends on the send even if the wall clocks disagree.

## Breaking a tie

Order pairs by timestamp first and process name second. This example uses P before Q.

<div>
<svg xmlns="http://www.w3.org/2000/svg" width="760" height="120" viewBox="0 0 760 120" role="img"><title>Break a clock tie with the process identifier</title>
<rect x="1" y="1" width="758" height="118" rx="10" fill="#f8f4eb" stroke="#d5cebf"/>
<text x="24" y="34" font-family="HYKongShanKai, Georgia, serif" font-size="22" fill="#243d3a" text-anchor="start" font-weight="normal" font-style="normal">Break a clock tie with the process identifier</text>
<line x1="24" y1="46" x2="733" y2="46" stroke="#d5cebf" stroke-width="1"/>
<rect x="38" y="62" width="190" height="39" rx="5" fill="#dce8de" stroke="none"/>
<text x="133" y="88" font-family="HYKongShanKai, Georgia, serif" font-size="22" fill="#243d3a" text-anchor="middle" font-weight="normal" font-style="normal">(3, P)</text>
<text x="323" y="90" font-family="HYKongShanKai, Georgia, serif" font-size="27" fill="#a65438" text-anchor="middle" font-weight="normal" font-style="normal">&lt;</text>
<rect x="421" y="62" width="190" height="39" rx="5" fill="#e9dfcf" stroke="none"/>
<text x="516" y="88" font-family="HYKongShanKai, Georgia, serif" font-size="22" fill="#243d3a" text-anchor="middle" font-weight="normal" font-style="normal">(3, Q)</text>
</svg>
</div>

The pair order makes concurrent events sortable. Their causal relationship stays the same.

## Reading trail

Lamport’s paper discusses both logical order and physical clock synchronization. These notes follow the logical-clock argument.

[Read the original paper](https://lamport.azurewebsites.net/pubs/time-clocks.pdf)

Reading a trace
---------------

> P sends a message when its counter reads 2. Q has seen one local event. On receiving the message, Q records 3.

1. Start with the **send** event on P.
2. Follow the arrow to the *receive* event on Q.
3. Apply `max(local, sent) + 1` at the receiver.

---

- A smaller number is consistent with a causal path.
- Cross out the stronger claim: ~~every smaller timestamp caused every larger one~~.

## A second paper

Raft gives replicas a shared sequence of commands. Compare it with Lamport’s ordering rule in ![[Raft Log|the Raft reading note]].

The [paper](https://lamport.azurewebsites.net/pubs/time-clocks.pdf) appeared in 1978. Its DOI is <https://doi.org/10.1145/359545.359563>.
