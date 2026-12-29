# Toward a Fully Automated NIOSH Lifting Equation Using Computer Vision

*Human Factors 68(5), 2026*. First author. Topic: [Vision-based ergonomics](README.md#vision-ergonomics)

Where this fits: [Ergonomics, 2021 to 2025](../research.html#part-ergo). The camera skills from my vision work, pointed at workers. The body models built here are what I now bring to robots at KAIST.

> Point a camera at a worker and get the recommended weight limit for each lift, with no tape measure.

![Planes through the body, the load projected to the floor, and the twist angle.](../assets/fig/niosh-planes.jpg)

<sub>Planes through the body, the load projected to the floor, and the twist angle. From the original figure slides of the paper.</sub>

![A lab frame with 3D joint coordinates and the six multipliers and weight limit printed beside the skeleton.](../assets/fig/niosh-rwl.jpg)

<sub>One frame of the method: 3D joints, the six multipliers, and the weight limit.</sub>

![The load and the ankles projected onto the floor give the H and V distances.](../assets/fig/niosh-geometry.jpg)

<sub>The load and the ankles are projected onto the floor to get the horizontal and vertical distances. Figure from the paper.</sub>

<img src="../assets/fig/niosh-scatter.jpg" width="55%" alt="Estimated against hand-measured weight limit">

<sub>Weight limit from video against the hand-measured value. Figure from the paper.</sub>

- Lift start and end found within 0.25 s on average
- Recommended weight limit within 1.58 kg of hand measurement (r = 0.91)
- HFES 2025 version won the K-HFES Honorable Mention and the KDAS Student Award

[Paper](https://drive.google.com/file/d/1O0UQ1hokthTXSt4iNqSzS6XWXrRoo1uo/view?usp=sharing)&nbsp;&nbsp;&nbsp; [HFES 2025 version](https://drive.google.com/file/d/10r8QbZyCuT-c5N3W4NWmSGe4cG5WkAIW/view?usp=sharing)&nbsp;&nbsp;&nbsp; [Plain-language summary](../research.html#niosh)

Back to [all papers](README.md) or the [homepage](https://s2h22.github.io/Sehee_Jason_Jung/).
