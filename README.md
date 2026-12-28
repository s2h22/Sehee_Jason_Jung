<p align="center"><img src="assets/banner.svg" alt="Sehee Jung: from reading the human body with cameras to robots that work with people" width="100%"></p>

<p align="center">
  <a href="https://s2h22.github.io/Sehee_Jason_Jung/"><b>Homepage</b></a> &nbsp;|&nbsp;
  <a href="papers/README.md"><b>All papers by topic</b></a> &nbsp;|&nbsp;
  <a href="https://s2h22.github.io/Sehee_Jason_Jung/research.html">Research explained simply</a> &nbsp;|&nbsp;
  <a href="https://scholar.google.com/citations?hl=en&user=9hO_t08AAAAJ">Google Scholar</a> &nbsp;|&nbsp;
  <a href="https://drive.google.com/file/d/1fOHtPWZqeZDx5vsJSBaQCEipXexUdGVX/view?usp=sharing">CV</a> &nbsp;|&nbsp;
  <a href="mailto:apps.ehee@gmail.com">Email</a>
</p>

<img src="assets/profile.jpg" alt="Sehee Jung" width="120" align="right">

I'm a postdoctoral researcher in the 5D AI Robotics Initiative at KAIST. My work follows one thread: a robot that shares space with people has to understand the human body first. I got there in four steps.

## 1. Vision: reading the body from ordinary video

At DeepVisions I shipped computer vision models in mobile apps and embedded systems: fine dust estimated from camera images, which became five Korean patents and a **CES 2024 Innovation Award** (Vision Plus), and tooth boundaries in dental photos. That taught me what it takes to make a model run on a phone, not just on a benchmark.

<table><tr>
<td width="50%"><img src="assets/fig/pm-haze.jpg" alt="Light scattered by airborne particles makes camera frames hazier"></td>
<td width="50%"><img src="assets/fig/teeth-weightmap.jpg" alt="Weight map that separates neighbouring teeth"></td>
</tr></table>

## 2. Biomechanics: is this lift safe?

At NC State (Ph.D., advisor Dr. Xu Xu) I pointed those skills at the human body. A single camera finds the joints, and my methods turn them into the numbers ergonomists need: when a lift starts and ends, how often it happens, and the NIOSH recommended weight limit, within 1.58 kg of hand measurement.

<img src="assets/fig/niosh-workflow.jpg" alt="Video frames to pose estimation to lift timing to NIOSH multipliers" width="100%">

[Fully automated NIOSH equation](papers/niosh.md) (*Human Factors* 2026) | [Lift recognition and counting](papers/lifting.md) (*Human Factors* 2025) | [Spinal creep prediction](papers/creep.md) (HFES 2026) | [Single-camera gait](papers/gait.md)

## 3. Human-robot collaboration: how robots change the person next to them

Our lab put people beside collaborative robots and measured stress through muscle activity, skin conductance, and self-report. A fast arm or a side approach during a handover raises stress. A robot you can talk to through an LLM lowers it and earns more trust. A robot-like face with a human voice is liked best. We also generated full-body postures with diffusion models and VAEs to place the work where the body is safest, and trained on this sensitive data with federated learning and synthetic signals.

<table><tr>
<td width="50%"><img src="assets/fig/hrc-llm.jpg" alt="Speech to LLM assistant to robot motion plan"></td>
<td width="50%"><img src="assets/fig/pose-diffusion.jpg" alt="Generated lifting postures compared with measured ones"></td>
</tr></table>

[LLM-enabled robot](papers/llm-robot.md) | [Robot face and voice](papers/robot-face-voice.md) | [Handover stress](papers/handover.md) | [Interaction modality](papers/interaction-modality.md) | [Posture diffusion](papers/posture-diffusion.md) | [Federated learning](papers/federated.md)

## 4. Physical AI and embodied intelligence, now at KAIST

The same question now runs the other way. Instead of measuring how a robot affects a person, I build robots that perceive and plan around people: computer vision and planning for **robotic manipulation** and **humanoid navigation**.

<img src="https://raw.githubusercontent.com/rirolab/PhyRC_2027_Challenge/main/docs/videos/Back_Front_32x.gif" alt="Two Stretch robots dress a person in a T-shirt in simulation, 32x speed" width="100%">

- Co-organizer of **[PhyRC 2027](https://emprise.cs.cornell.edu/phyrc/challenge-2027/)**, the Physical Robotic Caregiving Challenge, accepted as an official ICRA 2027 competition in Seoul. Two mobile robots dress a person in a T-shirt, first in simulation, then on real robots. Run with the KAIST RIRO Lab and the Cornell EmPRISE Lab ([starter code](https://github.com/rirolab/PhyRC_2027_Challenge))
- *Learning Human-Like Navigation in Semi-Static Environments via Preference-Conditioned Regional Relaxation*, invited talk at NTU (ASPIRE League Workshop with KAIST and Science Tokyo), Nov 2026

## Teaching with your own body

Two phone apps turn a student's movement into course data: [MY-DATA](papers/mydata.md) for data science and a [kinematics app](papers/kinematics-app.md) for biomechanics.

<table><tr><td width="62%"><img src="assets/fig/mydata-app.jpg" alt="MY-DATA app screens with a pose skeleton over a person"></td><td width="38%"><img src="assets/media/mydata-pca.gif" alt="MY-DATA app PCA lesson, screen recording"></td></tr></table>

## Numbers

5 journal papers as first or corresponding author, 12 as co-author, 12 conference papers, 5 Korean patents. CES 2024 Innovation Award, K-HFES Honorable Mention 2025, KDAS Student Encouragement Award 2025.
