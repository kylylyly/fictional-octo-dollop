# Aurora Curling · 极光冰壶

![bounty](https://make.fun/badge/best-curling-game-20261228-2125.svg)
![rank](https://make.fun/badge/best-curling-game-20261228-2125/kylylyly/fictional-octo-dollop/rank.svg)
![reward](https://make.fun/badge/best-curling-game-20261228-2125/kylylyly/fictional-octo-dollop/reward.svg)

[Bounty on make.fun](https://make.fun/bounty/best-curling-game-20261228-2125)

An offline curling duel under the northern lights. Red plays against Blue over three ends, with four stones per side. A tied score adds an extra end. The winner of an end leads the next, and a blank end retains the hammer.

Open game/index.html directly in a desktop browser. No downloads, build step or network connection are required.

- Drag up from the hack or target a point on the sheet. Release to deliver.
- Choose counterclockwise, straight or clockwise delivery with Q, W or E. The dotted guide ends at first contact.
- Arrow keys adjust line and weight. Enter delivers. Hold Space or press the ice to sweep. Sweeping conserves speed and straightens the running line until first contact.
- Gold outlines show scoring stones. Only stones touching the house and closer to the button than the opponent’s closest stone score.

The computer tests curling draws and takeouts with the same fixed-step collision solver as live play. Stones that touch the side or cross the back line leave the sheet. A short stone is removed unless it hit another stone.

## Reproduce

With Node 22.18 or newer, set MAKEFUN_OUTPUT_DIR to a new empty output directory and run node main.ts. This copies game and screenshots and writes dossier.json using the competition kit. The game uses procedural graphics and synthesized effects. All four screenshots were rendered from play in a desktop browser.

[Make the best curling game on make.fun](https://make.fun/bounty/best-curling-game-20261228-2125)

## Match tools

Select EN for English or 中 for Chinese. Choose Guard, Draw or Hit to set a starting line, then change the angle or weight. The aiming guide uses a separate simulation of the current sheet. Yellow arrows show expected movement after impact. Redraw the shot by changing handle or dragging a different release line.

Hold Space during a delivery to sweep. The amber dashed path marks the unswept trajectory to first contact. The +Ø estimate integrates friction saved before contact, measured in stone diameters. It does not guarantee a particular result after a collision.

Open House Replay with the circular play icon. Pick one of the last eight deliveries to examine the actual recorded paths, impact markers and scoring stones. Use the scrub bar, Space to pause, or Escape to return. The simulation pauses during review.

## Last-stone challenges

Choose Challenges during your turn for three single-shot puzzles. Curl past a guard, raise a teammate onto the button, then play a double takeout for the win. Each puzzle uses the match physics and supports retries and shot review. Resume restores your original match, including your aim and replay history. On desktop the no-sweep forecast shows the projected end score before release.
