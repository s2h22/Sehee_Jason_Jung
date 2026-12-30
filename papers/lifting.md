# Video-Based Lifting Action Recognition Using Rank-Altered Kinematic Feature Pairs

*Human Factors 67(7), 2025*. First author. Topic: [Vision-Based Ergonomics](README.md#vision-ergonomics)

Where this fits: [Biomechanics and Ergonomics, 2021 to 2025](../research.html#part-ergo){:target="_blank" rel="noopener"}. The camera skills from my vision work, pointed at workers. The body models built here are what I now bring to robots at KAIST.

> Recognize and count lifts from video with a classifier small enough for embedded boards.

![Heat map of the top ten feature pairs, TSP 1 to TSP 10, over a trial.](../assets/fig/ktsp-heat.jpg)

<sub>The top ten feature pairs over time. Each pair keeps one order while the person walks and flips it during a lift.</sub>

<video src="../assets/media/lifting-detect.mp4?v=2" poster="../assets/media/lifting-detect.jpg?v=2" autoplay muted loop playsinline width="100%" aria-label="Lab trial: the skeleton is tracked while a worker moves a box on a shelf; the corner label switches between lifting and non-lifting and the lift count goes up."></video>

<sub>One lab trial with the skeleton tracked frame by frame. The label marks when the hands hold the box, and the count goes up when a lift ends.</sub>

- 0.89 or higher accuracy, precision, recall, and F1
- Lift counting accuracy 0.90
- 0.06 ms per decision, at least 12.5 times faster than baselines

[Paper](https://drive.google.com/file/d/1jMb7zRPoh8x1IeBIatgJrJIEa2bxyOcf/view?usp=sharing)&nbsp;&nbsp;&nbsp; [HFES 2024 Version](https://drive.google.com/file/d/1unzMpjbMcv3nQ1GDA9eVApPlIeHc6McH/view?usp=sharing)&nbsp;&nbsp;&nbsp; [HFES 2022 version](https://drive.google.com/file/d/1ul32kqFfKnL24pgysYantbwJ2ue6Kivh/view?usp=sharing)&nbsp;&nbsp;&nbsp; [Plain-Language Summary](../research.html#lifting){:target="_blank" rel="noopener"}

Back to [All Papers](README.md) or the [Homepage](https://s2h22.github.io/Sehee_Jason_Jung/).
