# GastroCare MVP (React Native + Expo)

A mobile MVP health-education app for **Children Gastrostomy (G-tube) Care & Feeding**, designed to help parents/caregivers learn through short modules and a simple quiz.

> **Scope:** University MVP / prototype — focused on clean navigation, content delivery (list → detail), and basic interaction.

---

## ✨ Features (MVP)

### 🧭 Navigation
Bottom tab navigation with 4 tabs:
- **Home**
- **Modules**
- **Quiz**
- **About**

### 🏠 Home
- Featured educational cards (title + short summary + optional image)
- Tap a card → opens **Module Detail**

### 📚 Modules (List + Search + Filter)
- List of modules (mock data from local JSON)
- **Search** by title
- **Filter** by category (e.g., Feeding, Care, Complications, FAQ)
- Includes **Loading / Empty / Error** states

### 📄 Module Detail
- Title, cover image, and full content text
- Local actions:
  - **Mark as Read**
  - **Add to Favorites**

### 🧩 Quiz
- Simple **5-question** multiple-choice quiz related to gastrostomy care
- Displays score and correct answers after finishing

### 📨 Feedback Form
- “Ask a Question / Feedback” form
  - Name (optional)
  - Email (optional)
  - Message (required)
- Saves submissions locally (no backend required)

### ℹ️ About
- App purpose + credits + version info (static)

---

## 🧱 Tech Stack
- **React Native**
- **Expo**
- **React Navigation** (Bottom Tabs + Stack for details)
- Local persistence (one of the following):
  - **AsyncStorage** (recommended for MVP)
  - or Expo alternatives (depending on implementation)

---

## 📦 Project Structure (Suggested)

