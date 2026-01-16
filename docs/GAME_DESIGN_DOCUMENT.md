# Dream Glider - Prototype Design Document

**Project Name:** Dream Glider  
**Engine:** Phaser (TypeScript)  
**Genre:** 2D Platformer / Glide Adventure  
**Target:** Small 3–4 level playable proof-of-concept

---

## 1. Game Overview

Dream Glider is a 2D platformer about a young boy dreaming of flying. The player runs, jumps, and deploys a parachute to glide through floating islands, giant trees, and sky landscapes. Precision movement, energy management, and air control are the core of the experience.

The fantasy is not "childish" — it is dreamlike, atmospheric, and adventurous, similar in tone to games like Celeste, Ori, or GRIS, but mechanically simpler.

---

## 2. Core Player Fantasy

> *"I want to fly — not perfectly, not forever — but just long enough to cross the impossible."*

The player feels:
- **Lightness** while gliding
- **Tension** as energy drains
- **Satisfaction** when threading rings and landing cleanly

---

## 3. Core Gameplay Loop

```
Run & Jump → Deploy Parachute → Glide → Collect Rings → Land → Repeat → Reach Goal
```

Every level revolves around deciding:
- When to deploy
- How long to glide
- Where to land

---

## 4. Player Controls

| Action | Input |
|--------|-------|
| Move Left | A / Left Arrow |
| Move Right | D / Right Arrow |
| Jump | W or Up Arrow |
| Deploy / Hold Parachute | Space |
| Release Parachute | Release Space |

---

## 5. Movement Rules

### Ground Movement
- Standard platformer movement
- Acceleration + deceleration (not instant stop)
- One jump when grounded

### Air Movement
- Normal falling when parachute is not deployed
- Limited horizontal control

### Parachute Glide
When Space is held:
- Vertical fall speed is greatly reduced
- Horizontal control is increased
- Energy drains over time
- Releasing Space closes the parachute

---

## 6. Energy System

The parachute consumes Energy.

**Rules:**
- Energy drains while parachute is open
- Energy regenerates when standing on the ground
- If energy reaches zero mid-air → parachute collapses

**This creates:**
- Risk vs safety
- Path planning
- "One more ring or should I land?"

---

## 7. Rings (Score System)

Rings float in the air. They serve three purposes:
1. Encourage risky glide paths
2. Create skill expression
3. Give replay value

**Rules:**
- Passing through a ring gives points
- Rings are placed in optional risky paths
- Some rings may be chained for bonus multipliers later
- Rings are never required to finish a level — they are a temptation

---

## 8. Win & Fail Conditions

### Win
- Reach the Goal Flag at the end of the level

### Fail
- Fall into pits
- Hit lethal obstacles
- Run out of energy mid-air and fall into hazards

---

## 9. Level Design Philosophy

Levels are built around:
- Gaps
- Vertical drops
- Ring paths
- Safe landing platforms

Each level teaches one new idea:

| Level | Focus |
|-------|-------|
| 1 | Basic jump + glide |
| 2 | Ring paths & long glides |
| 3 | Energy management |
| 4 | Combination of everything |

---

## 10. Visual Style

**Pixel art** — Atmospheric, not childish

**Visual themes:**
- Floating islands
- Giant dream-trees
- Clouds and sky layers
- Soft lighting and depth

**Character:**
- Teen / young adventurer
- Not a cartoon baby
- Slightly realistic proportions

**Colors:**
- Blues, greens, gold
- Warm light on platforms
- Darker pits for danger

---

## 11. Game States

```
Boot → Main Menu → Level Select → Playing → Pause → Win Screen → Next Level → Game Complete
```

---

## 12. Core Game Entities

| Entity | Description |
|--------|-------------|
| Player | Runs, jumps, glides |
| Platforms | Static collision |
| Rings | Collectible triggers |
| Goal Flag | End-of-level trigger |
| Hazards | Spikes, pits |
| Energy Bar | UI |

---

## 13. Minimum Viable Prototype (MVP)

To consider the prototype a success, it must include:

- [x] Player movement (run, jump)
- [ ] Parachute glide with energy
- [ ] Rings
- [ ] 1 fully playable level
- [ ] Goal flag
- [ ] UI energy bar

**Everything else is polish.**
