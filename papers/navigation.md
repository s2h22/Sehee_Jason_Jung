# Learning Human-Like Navigation in Semi-Static Environments via Preference-Conditioned Regional Relaxation

*IEEE Transactions on Robotics*, under review. Woosong Kang, Hyungjin Kwon, **Sehee Jung**, Injin Choi, Hyunseo Lee, Keonyoung Koh, and Daehyung Park. Third author; I presented the work at the ASPIRE League Workshop, NTU, November 2026. Topic: [Robotics and Embodied Intelligence](README.md#robotics-and-embodied-intelligence-2026-to-now)

Where this fits: [Robotics and Embodied Intelligence, 2026 to Now](../research.html#part-robot){:target="_blank" rel="noopener"}. It draws on both earlier stages: reading a scene from a camera, from the vision work, and modelling what people prefer, from ergonomics, here the routes they choose.

> A robot that decides, like a person, when it is fine to leave the path.

<video src="../assets/media/nav-sign.mp4?v=8" poster="../assets/media/nav-sign.jpg?v=8" autoplay muted loop playsinline width="100%" aria-label="Humanoid at a stop sign, safe and efficient settings side by side"></video>

<sub>A stop sign blocks the planned sidewalk. With the dial at 0 (left) the humanoid detours along the pavement; at 1 (right) it walks around the sign across the grass.</sub>

### How It Works

- The map is split into superpixels, small regions of one class each (road, sidewalk, grass, building), joined into a graph
- A graph neural network estimates how costly each region is to cross, and a differentiable A* finds the route
- A preference value from 0 (safe) to 1 (efficient) scales the cost of each class
- Trained end to end on 12,600 routes that 14 people chose on maps of 15 cities

![The KAIST campus as a superpixel map](../assets/fig/nav-superpixel.jpg)

<sub>The KAIST campus as a superpixel map.</sub>

### On Campus

<video src="../assets/media/nav-crosswalk.mp4?v=8" poster="../assets/media/nav-crosswalk.jpg?v=8" autoplay muted loop playsinline width="100%" aria-label="Two runs side by side at a road where the mapped crosswalk is missing"></video>

<sub>The crosswalk on the map is gone, so the robot replans.</sub>

<video src="../assets/media/nav-field.mp4?v=8" poster="../assets/media/nav-field.jpg?v=8" autoplay muted loop playsinline width="100%" aria-label="Humanoid on a running track; the dial is turned from safe to efficient mid-walk"></video>

<sub>Dial turned mid-walk: around the field, then across it.</sub>

<video src="../assets/media/nav-west.mp4?v=8" poster="../assets/media/nav-west.jpg?v=8" autoplay muted loop playsinline width="100%" aria-label="Three routes to the same goal at different preference settings, beside clips of each walk"></video>

<sub>Safe, balanced, and efficient routes to the same goal.</sub>

<video src="../assets/media/nav-ego.mp4?v=8" poster="../assets/media/nav-ego.jpg?v=8" autoplay muted loop playsinline width="100%" aria-label="Humanoid on a campus path with its egocentric view inset"></video>

<sub>The humanoid at real speed. Inset: its own camera view, with the global path in red and the predicted trajectory in green.</sub>

The planned routes matched human routes more closely than D* Lite, COA*, RCR, and PACER, and a Unitree G1 humanoid and a Boston Dynamics Spot quadruped replanned on the KAIST campus when stop signs or missing crosswalks broke the original route.

[Plain-Language Summary](../research.html#navigation){:target="_blank" rel="noopener"}&nbsp;&nbsp;&nbsp; [Homepage Section](https://s2h22.github.io/Sehee_Jason_Jung/#ch-robot)

Back to [All Papers](README.md) or the [Homepage](https://s2h22.github.io/Sehee_Jason_Jung/).
