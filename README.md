# 🎓 SCALive Student Management System

A sleek, fully client-side **Student Management System** built for **SCALive Institute** to track and manage student enrollments across various courses — with zero backend or database required.

![SCALive SMS](https://img.shields.io/badge/SCALive-SMS-6366f1?style=for-the-badge&logo=graduation-cap)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![LocalStorage](https://img.shields.io/badge/LocalStorage-Persistent-10b981?style=for-the-badge)

---

## ✨ Features

### 📊 Dashboard
- **4 KPI Cards** — Total, Active, Completed & Dropped student counts
- **Course Enrollment Chart** — Animated horizontal CSS bar chart per course
- **Status Donut Chart** — Conic-gradient visual breakdown with legend
- **Live Clock** — Real-time date & time display in the header

### 👥 Student Directory
- ➕ **Add Student** — Full modal form with field validation
- ✏️ **Edit Student** — Pre-filled modal, updates instantly
- 🗑️ **Delete Student** — Confirmation dialog before permanent removal
- 🔍 **Search** — Real-time search by name, email, phone, ID, or course
- 🎛️ **Filter by Course** — Dynamic dropdown from course list
- 🎛️ **Filter by Status** — Active / Completed / Dropped
- 🔄 **Reset Filters** — One-click filter clear

### 📚 Course Manager
- ➕ **Add Custom Courses** — With duplicate name detection
- ✏️ **Rename Courses** — Auto-updates all enrolled students
- 🗑️ **Delete Courses** — Warns if students are enrolled; auto-reassigns them
- 📈 **Enrollment Count** — Live count shown per course

### 🎨 Design
- 🌗 **Light & Dark Mode** — Toggle with one click, persisted across sessions
- 💎 **Glassmorphism UI** — Translucent cards with `backdrop-filter` blur
- 🎨 **Neon Accent Palette** — Indigo → Cyan gradient theme
- 📱 **Fully Responsive** — Works on mobile, tablet & desktop
- ✨ **Micro-animations** — Modal scale-in, bar chart fills, toast slides

---

## 🗂️ Project Structure

```
SMS/
├── index.html      # Main SPA layout — sidebar, panels, modals
├── styles.css      # Complete design system (light/dark themes, components)
├── app.js          # All logic — CRUD, routing, validation, charts, LocalStorage
└── README.md       # This file
```

---

## 🚀 Getting Started

### Option 1 — Open Directly
Simply open `index.html` in any modern web browser. No build step needed.

### Option 2 — Local Server (Recommended)
Run a local server to avoid any browser file-protocol restrictions:

**Using Python:**
```bash
python -m http.server 8000
```
Then open → [http://localhost:8000](http://localhost:8000)

**Using Node.js (npx):**
```bash
npx serve .
```

---

## 📋 Student Data Fields

| Field | Type | Validation |
|-------|------|-----------|
| Full Name | Text | Min. 3 characters |
| Email Address | Email | Valid email format |
| Phone Number | Tel | Exactly 10 digits |
| Enrolled Course | Select | From course list |
| Enrollment Date | Date | Required |
| Status | Select | Active / Completed / Dropped |

---

## 💾 Data Persistence

All data is stored in the browser's **LocalStorage** under these keys:

| Key | Contents |
|-----|---------|
| `scalive_sms_students` | Array of all student records |
| `scalive_sms_courses` | Array of course names |
| `scalive_sms_theme` | User's preferred theme (`light` / `dark`) |

On first launch, the app auto-populates **6 default students** and **5 default courses** as seed data.

---

## 🎓 Default Seed Data

### Courses
- Web Development
- Data Science
- Python Programming
- UX/UI Design
- Cyber Security

### Students (6 pre-loaded)
| ID | Name | Course | Status |
|----|------|--------|--------|
| SCA-1001 | Aarav Sharma | Web Development | Active |
| SCA-1002 | Neha Patel | Data Science | Active |
| SCA-1003 | Rohan Verma | Python Programming | Completed |
| SCA-1004 | Anjali Gupta | UX/UI Design | Completed |
| SCA-1005 | Vikram Singh | Cyber Security | Dropped |
| SCA-1006 | Pooja Reddy | Web Development | Active |

---

## 🛠️ Tech Stack

| Technology | Usage |
|-----------|-------|
| **HTML5** | Semantic SPA structure |
| **CSS3** | Custom design system, animations, responsive layout |
| **Vanilla JavaScript (ES6+)** | State management, DOM manipulation, routing |
| **LocalStorage API** | Client-side data persistence |
| **Font Awesome 6** | Icons throughout the UI |
| **Google Fonts** | Inter & Outfit typography |

> ⚠️ **No backend, no database, no npm packages required.**

---

## 📸 Screenshots

| Dashboard (Dark Mode) | Student Directory | Course Manager |
|---|---|---|
| KPI cards + animated charts | Search, filter & CRUD table | Add/rename/delete courses |

---

## 👨‍💻 Developer

**Sachin Kapoor**
- Built for: **SCALive Institute**
- Stack: Pure HTML + CSS + JavaScript
- Data: Browser LocalStorage

---

## 📄 License

This project is for **SCALive Institute** internal use.

---

> _"Track students, not spreadsheets."_ 🎓
