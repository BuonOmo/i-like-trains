# Design

## UX/UI

The game should work both on laptop and mobile, from 1 to 5 players. It should
has i18n integrated, to be played in english by default, with a french version.

The idea is:
- On laptop for the Hydra's body to be centered, and heads spreading from it, with
zones per player.
- On mobile to have a body zone and a head zone, with parts of next and previous players'
  heads visible, to which we could swipe to.

<details>
<summary>Example layouts</summary>

_1 player mobile (similar to N players)_

```
┌──────────────────┐
│                  │
│ ┌──────────────┐ │
│ │              │ │
│ │     BODY     │ │
│ │              │ │
│ │              │ │
│ └──────────────┘ │
│                  │
│ ┌──────────────┐ │
│ │              │ │
│ │              │ │
│ │     HEADS    │ │
│ │              │ │
│ │              │ │
│ └──────────────┘ │
│                  │
└──────────────────┘
```

_2 players laptop_

```
┌──────────┐               ┌───────────┐
│          │               │           │
│          │┌─────────────┐│           │
│          ││             ││           │
│    P1    ││   BODY      ││     P2    │
│          │└─────────────┘│           │
│          │               │           │
└──────────┘               └───────────┘
```

_3 players laptop_

```
           ┌──────────────┐
┌───────┐  │              │  ┌───────┐
│       │  │    BODY      │  │       │
│       │  └──────────────┘  │       │
│  P1   │   ┌────────────┐   │  P3   │
│       │   │            │   │       │
└───────┘   │    P2      │   └───────┘
            └────────────┘
```

_5 players laptop_

```
    ┌──────────┐
    └──────────┘
┌───┐ ┌──────┐ ┌──┐
│   │ │ BODY │ │  │
└───┘ └──────┘ └──┘
   ┌────┐ ┌─────┐
   └────┘ └─────┘
```

</details>

NOTE: the example layouts are merely indicative and we should
rather consider a more mathematical approach: 3 players: each one gets a third
of the screen, with a circle in the center for the hydra's body.

Players are expected to have the game themselves and this website would just
correspond to the _print and play_ hydra game helper. Hence it would merely
be a nice counter with some interaction.

UI should thus show:

- Hydra's health (and maybe players');
- Who is the current player;
- Every hydra's head:
  - combat (e.g. the amout of cards they are composed of),
  - health (4 + imperial cards)
  - guard status (any imperial card)
  - death status (hence if next hydra turn should pop two heads for it)
  - relative player (which should be considered by zone, but maybe with a player color helper as well)

UX should thus be:

- On a player's turn, we have the ability to destroy a head, or discard a card from it.
- If we indicate players' health, we should have the ability to heal players.
- On hydra's turn, we can indicate which faction (imperial, wild, guild, necros) we are
  adding, and the game will itself show the combat that must be inflicted by the villainous attack
  and heads new counters.

NOTE: player's turn abilities should take into account guard status.


## Graphics

### Assets

| Path | Description |
| ---- | ----------- |
| `assets/coin-<kind>.webp` | `combat` or `health` to use with a value inside.
| `assets/faction-<faction>.webp` | `guild`, `imperial`, `necros` and `wild` logos.
| `assets/head-<color>.png` | Hydra heads per player color (`blue`, `yellow`, `red`).
| `assets/icon-<kind>.webp` | `defense` or `guard` for hydra heads.

## Resources

### Arts

- [Animated canvas dragon](https://codepen.io/grantjenkins/pen/poeqNve)
- [Tokens PDF](https://herorealms.com/files/rules/HR_Hydra_Tokens_PrintPlay.pdf)
- [Some assets](https://herorealms.com/card-gallery)
- https://js1k.com/2014-dragons/demos
- [nice dragon body movement](https://codepen.io/lewster32/pen/wKNyQq)
- [nice heads](https://www.clubpenguinwiki.info/wiki/Hydra_Heads) / https://static.wikia.nocookie.net/supercppsgame/images/6/65/Hidra.png/revision/latest?cb=20200812195045&path-prefix=es
