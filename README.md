<div align="center">
  <h1>🔥 2D Endless Runner — Web Arcade Game</h1>
  <p><b>A browser-based 2D endless runner built from scratch using HTML5, CSS3, and Vanilla JavaScript—featuring custom frame-by-frame sprite animations, obstacle collision physics, and synced sound effects.</b></p>

  <a href="https://nethumyajayaweera.github.io/2D-Game/">
    <img src="https://img.shields.io/badge/▶_Play_Live_Game-060D1F?style=for-the-badge&logo=googlechrome&logoColor=38BDF8" alt="Play Live Game" />
  </a>
  &nbsp;
  <a href="https://github.com/NethumyaJayaweera/2D-Game">
    <img src="https://img.shields.io/badge/Source_Code-0B1933?style=for-the-badge&logo=github&logoColor=38BDF8" alt="Source Code" />
  </a>
</div>

<br/>

### 🎥 2D Game Demo

https://github.com/NethumyaJayaweera/2D-Game/blob/main/2D%20Game%20demo.mp4?raw=true

*(If your video file uses `.mov` or `.mkv` instead of `.mp4`, update the extension in the link above—or drag and drop the video file directly into GitHub's web README editor to auto-embed the player.)*

---

### 🎮 Controls & Gameplay Rules

| Control / Event | Action |
| :--- | :--- |
| **`Enter`** | Starts the run loop, background scrolling, obstacle spawning, score counter, and running audio |
| **`Spacebar`** | Triggers a 12-frame parabolic jump arc to clear incoming flames |
| **Collision (`x = 180px`)** | Hitting a flame while grounded triggers a 10-frame defeat animation and Game Over prompt |
| **Win Condition (`1,000` pts)** | Surviving the obstacle course to reach **1,000 points** triggers the victory state |

---

### ⚙️ How It Works Under the Hood

* **Multi-State Sprite Animation Engine:** Swaps `30` sequential PNG frames in real time across three character states—an **8-frame** running cycle (`150ms` interval), a **12-frame** jump arc (`100ms` interval), and a **10-frame** game-over sequence (`100ms` interval).
* **Kinematic Jump Arc & Collision Detection:** Dynamically updates vertical character positioning (`marginTop` from `420px` upward in `15px` steps during ascent and downward on descent) while tracking horizontal flame coordinates (`500px`, `1000px`, `2000px`) against the player's ground hitbox.
* **Parallax Stage & Audio Sync:** Scrolls `background.png` continuously at `50ms` intervals while synchronizing looping footstep audio (`run.mp3`) and event-driven sound cues (`jump.mp3`, `dead.mp3`).

---

### 📂 Project Structure

```text
2D-Game/
├── index.html          # Game stage, HUD score counter, and keyboard listener
├── style.css           # Viewport overflow control, HUD styling, and sprite positioning
├── script.js           # Game loop workers, sprite state machine, physics, and collision logic
├── 2D Game demo.mp4    # Gameplay showcase recording
├── background.png      # Scrolling stage backdrop
├── flame.gif           # Animated fire obstacle sprite
├── run1.png - run8.png # Character running sprite sequence (8 frames)
├── jump1.png - jump12.png # Character jumping sprite sequence (12 frames)
├── dead1.png - dead10.png # Character defeat sprite sequence (10 frames)
└── run.mp3 / jump.mp3 / dead.mp3 # Game audio effects