# Campus Sports Meet 2026 — Web Portal

A multi-page static web application for **Campus Sports Meet 2026**, providing event listings, interactive participant/team registration with client-side validation, and event feedback tracking.

---

## Features

- **Home Page (`Sports_meet_2026/index.html`):** Event overview, announcements, live date/time display, and event summary cards (Total / Open / Closed events).
- **Events & Registration (`Sports_meet_2026/sports.html`):**
  - Event schedule table covering Football, Basketball, Athletics, Badminton, and Cricket.
  - Interactive registration form (`script.js`) validating student name, email format, 10-digit mobile number, institutional register number format, sport-specific team sizes, and duplicate registrations.
- **Feedback Page (`Sports_meet_2026/feedback.html`):** Event rating and comment form with minimum comment-length validation and dynamic average rating calculation.

---

## Technologies Used

- **HTML5**
- **CSS3** (`style.css`)
- **Vanilla JavaScript** (`script.js`)

---

## Project Structure

```text
Sports-meet_2026-/
├── Sports_meet_2026/
│   ├── index.html
│   ├── sports.html
│   ├── feedback.html
│   ├── style.css
│   ├── script.js
│   └── images/
│       ├── athletics_banner.JPG
│       ├── Badminton_banner.JPG
│       ├── basketball_banner.JPG
│       ├── cricket_banner.JPG
│       ├── football_banner.JPG
│       └── sports_banner.JPG
└── README.md
```

---

## How to Run Locally

```bash
git clone https://github.com/chandsrithe/Sports-meet_2026-.git
cd Sports-meet_2026-/Sports_meet_2026
python -m http.server 8000
```

Then open `http://localhost:8000/index.html` in your browser.

> **Note:** `index.html` and `sports.html` currently reference image banner paths using an original local directory path (`C:\Users\year2\Desktop\Sports_meet_2026\images\...`); updating them to relative `./images/...` paths allows all banners in `Sports_meet_2026/images/` to render cross-platform.
