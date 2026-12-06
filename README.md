# Lost2Found — PUCIT Verified Lost & Found Mobile Application

**Lost2Found** is a centralized, campus-exclusive mobile application built with React Native and Expo for students and faculty of **Punjab University College of Information Technology (PUCIT)** to report, search, claim, and recover lost and found belongings across Old and New Campuses.

---

## Project Information

- **Course:** Mobile Application Development (Semester Project)
- **Student Name:** Ghulam Zahra
- **Roll Number:** BSEF24M001
- **Section:** Regular (BSSE 2024)
- **Institution:** Punjab University College of Information Technology (PUCIT)

---

## Key Features

### 1. PUCIT Domain Authentication & Privacy

- **Official Email Validation:** Only valid `@pucit.edu.pk` student emails (e.g., `bcsf24m001@pucit.edu.pk` across BCS, BSE, BDS, BIT, BAI, BSC) and faculty emails (`firstname.lastname@pucit.edu.pk`) are permitted to register.
- **Automatic Campus Detection:** Automatically identifies whether a student belongs to **Old Campus** (`001–070`) or **New Campus** (`501–570`) without exposing their roll number publicly.
- **OTP Verification & Unique Usernames:** Users verify their email via a 6-digit code and choose a permanent, unique public username to protect their identity.
- **Terms & Conditions Enforcement:** Includes an expandable Terms & Conditions agreement during signup warning against spam, misleading reports, or inappropriate uploads.

### 2. Campus Feed & Multi-Parameter Filtering

- **Real-Time Feed:** Displays all Lost and Found reports with item photos, timestamps, campus tags, and poster usernames.
- **Smart Search & Filters:** Filter items by **Campus** (`Old Campus`, `New Campus`), **Post Type** (`Lost`, `Found`), **Accessory Category** (`Watch`, `Wallet`, `Keys`, `Electronics`, `ID Card`, `Books`, `Other`), or search by **keywords, classroom/location, and date/time**.

### 3. Lost & Found Reporting Rules

- **I Found Something:** Requires mandatory image upload, item category, campus, exact location, and date/time so rightful owners can verify their belongings.
- **I Lost Something:** Supports optional photo upload along with location, timestamp, and item description.

### 4. In-App Claim Chat & Resolution Workflow

- **Direct Item Chat:** Students can message the finder directly on an item's detail screen to verify ownership.
- **Mark as Resolved (Green Tick):** Once an item is returned, the post owner can mark the report as resolved, displaying a green **Resolved** badge and locking further messages.

### 5. User Profiles & Role-Based Admin Moderation

- **Public / Private Profile Toggle:** Students can switch their profile visibility between Public and Private.
- **Hidden Admin Dashboard:** A pre-seeded, hidden administrator account (configured via environment variables) manages platform safety by removing inappropriate posts and permanently suspending violating accounts.

---

## Tech Stack

- **Framework:** React Native with Expo & Expo Router (File-based Navigation)
- **State Management:** React Context API (`AppContext`) & React Hooks (`useState`, `useMemo`)
- **Media Handling:** `expo-image-picker`
- **Icons:** `@expo/vector-icons` (Ionicons)
- **Backend (Planned Integration):** Supabase (Authentication, PostgreSQL Database, Storage Buckets)

---

## Project Structure

```text
Lost2Found/
├── .env                          # Environment variables (Admin credentials - ignored by Git)
├── package.json
└── src/
    ├── app/
    │   ├── _layout.js            # Root Stack Navigator & AppProvider wrapper
    │   ├── index.js              # Entry route redirect (Auth vs Tabs)
    │   ├── (auth)/
    │   │   ├── _layout.js        # Authentication Stack
    │   │   ├── login.js          # Login screen (Student, Faculty & Seeded Admin)
    │   │   ├── register.js       # PUCIT email registration & expandable Terms
    │   │   └── verify.js         # 6-digit OTP verification & unique username setup
    │   ├── (tabs)/
    │   │   ├── _layout.js        # Bottom Tab Navigator (Home, Upload, Profile)
    │   │   ├── index.js          # Home feed with search & multi-filter chips
    │   │   ├── upload.js         # Lost / Found item reporting form
    │   │   └── profile.js        # User profile (Privacy toggle) & Admin moderation panel
    │   ├── item/
    │   │   └── [id].js           # Item details, claim chat, and Mark as Resolved
    │   └── user/
    │       └── [username].js     # Public/Private user profile viewer
    └── context/
        └── AppContext.js         # Global state, email parser, posts, chats, and admin actions
```

---

## Getting Started

### Prerequisites

- Node.js (LTS recommended)
- Expo Go app on Android/iOS or an Android Emulator

### Installation & Setup

1. **Clone the repository:**

   ```bash
   git clone [https://github.com/your-username/Lost2Found.git](https://github.com/your-username/Lost2Found.git)
   cd Lost2Found
   ```

2. **Install dependencies:**

   ```bash
   npm install
   npx expo install expo-image-picker
   ```

3. **Configure Environment Variables:**
   Create a `.env` file in the root directory and add your administrator credentials:

   ```env
   EXPO_PUBLIC_ADMIN_EMAIL=your-admin-email@gmail.com
   EXPO_PUBLIC_ADMIN_PASSWORD=your-admin-password
   ```

4. **Start the development server:**
   ```bash
   npx expo start -c
   ```
   Scan the QR code using **Expo Go** or press `a` to launch on an Android emulator.

---

## Disclaimer

This application is developed solely as an academic semester project at PUCIT and is not an officially affiliated university portal.
