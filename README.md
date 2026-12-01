# Complaint Management System

A browser-based complaint management application built with HTML, CSS, JavaScript, and Firebase Authentication. Users can register, log in, submit complaints, view stored complaints, and edit or delete their own complaints.

[**Live Demo**](https://compliant-management.netlify.app/) | [**Source Code**](https://github.com/bheesham057/complaint-management-system)

> **Project status:** Assignment / learning project. Account authentication is handled by Firebase, but complaint and profile data are stored in the browser's `localStorage`, not in a shared database. See [Current Limitations](#current-limitations) before using it for anything beyond learning or demonstration.

---

## Table of Contents

1. [Project Overview](#project-overview)
2. [Key Features](#key-features)
3. [Current Limitations](#current-limitations)
4. [Technologies Used](#technologies-used)
5. [Project Structure](#project-structure)
6. [Requirements](#requirements)
7. [Installation and Setup](#installation-and-setup)
8. [Firebase Setup](#firebase-setup)
9. [Running the Project Locally](#running-the-project-locally)
10. [Application Workflow](#application-workflow)
11. [Screenshots](#screenshots)
12. [Troubleshooting](#troubleshooting)
13. [Future Improvements](#future-improvements)
14. [Contributing](#contributing)
15. [License](#license)
16. [Author](#author)

---

## Project Overview

The **Complaint Management System** provides a simple way to record and organize complaints. Each complaint contains:

- A title
- An image URL
- A description
- A date
- The name of the user who submitted it

### Purpose

This project demonstrates front-end development, Firebase Authentication, and basic CRUD (create, read, update, delete) operations in plain JavaScript.

### Intended Users

- Students learning web development
- Developers demonstrating authentication and CRUD concepts
- Small groups who need a simple, local complaint-recording interface

---

## Key Features

- **User registration** with name, email, and password (Firebase Authentication)
- **Email and password login** (Firebase Authentication)
- **Password reset email requests** from the Forgot Password page (Firebase Authentication)
- **Authentication check** on the home page
- **Logout** from the home page
- **Complaint submission** with title, image URL, description, and date
- **Complaint listing** on the home page
- **Complaint editing** through a modal dialog
- **Complaint deletion** with a browser confirmation prompt
- **Basic profile page** and a **local profile editor** (name, caste, location)
- **Form and email validation** on the registration and login pages
- **Responsive layout and navigation**

---

## Current Limitations

This project is intentionally simple. Please be aware of the following:

- **Complaints and profile data are stored in `localStorage`.** They exist only in the current browser. They are not shared between users, browsers, or devices, and clearing site data deletes them.
- **Firebase login does not populate the app's local `currentUser` entry.** The profile and complaint ownership checks rely on that entry, so after a successful login the app may show a guest profile or block complaint actions.
- **The edit-profile page** may not populate or update a profile when no matching entry exists in the local `users` data.
- **`pages/reset.html` has no JavaScript.** The working password-reset flow is the email request on `pages/forgot.html`; the reset page itself is a visual placeholder.
- **"Remember Me" has no effect.** No separate Firebase persistence mode is configured.
- **There is no file upload.** The complaint form asks for an image URL.
- **Firestore and Realtime Database are not used.** Their SDK and URL appear in the configuration, but no application code reads or writes either database.
- **About, Projects, and Contact** navigation items are placeholders.
- **The profile page displays a password value from `localStorage`.** Real passwords should never be stored in `localStorage`. Do not enter a password you use elsewhere.
- **The profile and edit-profile logout controls** are not wired to the logout function. Only the home page logout works.

---

## Technologies Used

| Technology | Purpose in this project |
| --- | --- |
| HTML5 | Page structure (login, signup, complaint, home, profile) |
| CSS3 | Custom styling and responsive layouts |
| Bootstrap | Prebuilt interface components and responsive layout classes |
| Vanilla JavaScript | Validation, DOM updates, Firebase calls, and local storage handling |
| Firebase Authentication | Account creation, sign-in/sign-out, and password-reset emails |
| Firebase Web SDK 8.10.1 | Legacy namespaced JavaScript API, loaded from a CDN |
| Browser `localStorage` | Complaint records and local profile data |
| Netlify | Hosting for the live demo |

There is no `package.json`, build step, or npm dependency. Firebase and Bootstrap are loaded from CDNs.

---

## Project Structure

```text
complaint-management-system/
├── .vscode/
├── css/
│   ├── home.css
│   ├── my-login.css
│   └── profile.css
├── img/
│   ├── edit-document.png
│   ├── log-out.png
│   ├── logo.png
│   ├── upload.svg
│   └── user_icon.png
├── js/
│   ├── complaint.js
│   ├── edit.js
│   ├── forgot.js
│   ├── home.js
│   ├── login.js
│   ├── main.js
│   ├── profile.js
│   └── signup.js
├── pages/
│   ├── comlaint.html
│   ├── edit_profile.html
│   ├── forgot.html
│   ├── home.html
│   ├── profile.html
│   ├── reset.html
│   └── signup.html
├── index.html
├── init-firebase.js
├── README.md
├── structure.md
└── tree.js
```

### What each part does

| Path | Description |
| --- | --- |
| `index.html` | Entry point and login page |
| `init-firebase.js` | Firebase web configuration and initialization |
| `pages/` | Signup, forgot/reset password, home, complaint, and profile pages |
| `js/` | Page behavior: validation, Firebase Authentication calls, complaint CRUD, profile handling |
| `css/` | Custom styles for authentication, home/navigation, and profile views |
| `img/` | Logos and icons |
| `.vscode/` | Editor settings for Visual Studio Code |
| `tree.js` | Node.js utility that generates `structure.md` |
| `structure.md` | Generated text listing of the project structure |

> **Note:** The complaint page is named `comlaint.html` (misspelled). Links across the project use this exact name, so do not rename it without updating every reference.

---

## Requirements

- A modern web browser (Chrome, Edge, or Firefox)
- [Git](https://git-scm.com/downloads)
- [Visual Studio Code](https://code.visualstudio.com/)
- The [Live Server extension](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) for VS Code (recommended)
- A free [Firebase](https://firebase.google.com/) account (Google account required)
- An internet connection (Firebase and Bootstrap load from CDNs)

Node.js is **not** required to run the app.

---

## Installation and Setup

### 1. Install Git

Download Git from [git-scm.com](https://git-scm.com/downloads), then confirm it is installed:

```bash
git --version
```

### 2. Clone the repository

```bash
git clone https://github.com/bheesham057/complaint-management-system.git
cd complaint-management-system
```

### 3. Open the project in VS Code

```bash
code .
```

If the `code` command is not available, open VS Code and choose **File > Open Folder**, then select the `complaint-management-system` folder.

### 4. Install Live Server

1. In VS Code, open the **Extensions** panel (`Ctrl+Shift+X`, or `Cmd+Shift+X` on macOS).
2. Search for **Live Server** (publisher: Ritwick Dey).
3. Click **Install**.

---

## Firebase Setup

The repository's `init-firebase.js` contains the Firebase configuration of the original project. **Create your own Firebase project and replace those values**, so that you control the users and settings your copy uses.

Official reference: [Add Firebase to your JavaScript project](https://firebase.google.com/docs/web/setup)

### 1. Create a Firebase project

1. Open the [Firebase Console](https://console.firebase.google.com/) and sign in.
2. Select **Create a project** (or **Add project**).
3. Enter a project name and follow the prompts.

### 2. Register a web app

1. In your project, open **Project settings** (gear icon).
2. Under **Your apps**, select the web icon (`</>`).
3. Enter an app nickname and register the app.
4. Copy the `firebaseConfig` object that Firebase displays.

### 3. Update `init-firebase.js`

Open `init-firebase.js` and replace the existing `firebaseConfig` values with your own:

```javascript
var firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};

firebase.initializeApp(firebaseConfig);
```

Keep the same structure and any extra fields already present in the file (for example `databaseURL` or `measurementId`), replacing their values with those from your own project. Use exactly the values Firebase gives you; the object above is an example of the format only.

> Firebase web configuration values identify your project and are expected to be visible in front-end code. They are **not** secrets, but you should still protect your project with Authentication settings and security rules. Never commit service-account JSON files or private keys.

### 4. Enable Email/Password authentication

This is the only Firebase product the application currently uses.

1. In the Firebase Console, open **Authentication** and select **Get started**.
2. Open the **Sign-in method** tab.
3. Select **Email/Password**, switch on **Enable**, and click **Save**.

Official reference: [Password-based authentication with Firebase](https://firebase.google.com/docs/auth/web/password-auth)

### 5. Check authorized domains

In **Authentication > Settings > Authorized domains**, make sure the domains you use are listed:

- `localhost` is normally included by default and covers local testing.
- If you deploy your own copy (for example to Netlify), add that domain here.

### Services you do not need

The HTML pages load the Firestore SDK and the configuration includes a Realtime Database URL, but **no application code uses Firestore, Realtime Database, or Firebase Storage**. You do not need to enable them.

---

## Running the Project Locally

### Option 1: VS Code Live Server (recommended)

1. Open the project folder in VS Code.
2. Open `index.html`.
3. Right-click in the editor and choose **Open with Live Server** (or click **Go Live** in the bottom-right status bar).
4. Your browser opens at an address such as `http://127.0.0.1:5500/`.

### Option 2: Open the file directly

You can open `index.html` in a browser, but relative paths and browser security behavior may vary. Live Server is more reliable.

### Entry point

Start at `index.html` (the login page). After a successful login, the app redirects to `pages/home.html`.

### Live version

A hosted version is available at [compliant-management.netlify.app](https://compliant-management.netlify.app/).

---

## Application Workflow

### 1. Register

1. On the login page, select **Create One**.
2. Enter your name, a valid email address, and a password.
3. Accept the Terms and Conditions checkbox and select **Register**.
4. Firebase creates the account and the app redirects you to the home page.

Firebase enforces its own password rules (for example, a minimum length).

### 2. Log in

1. Enter your registered email and password on the login page.
2. Select **Login**. Firebase signs you in and the app opens the home page.
3. Authentication errors are displayed in the login form.

### 3. Reset a forgotten password

1. Select **Forgot Password?** on the login page.
2. Enter your account email and select **Reset Password**.
3. Firebase sends a password-reset link to that address if the account exists.

### 4. Submit a complaint

1. Choose **Add Complaint** from the home page.
2. Enter a title, an image URL, a description, and a date. All fields are required.
3. Submit the form. The complaint is saved to `localStorage` under the `complaints` key and you return to the home page.

### 5. Edit or delete a complaint

The home page lists the complaints stored in your browser. Edit and delete controls appear on complaints whose `user` value matches the local `currentUser.name`.

- **Edit** opens a modal with the complaint's fields. **Save changes** updates the record.
- **Delete** removes the complaint after a browser confirmation prompt.

### 6. View or edit your profile

The profile page reads from `localStorage`. The edit page lets you change your name, caste, and location. Email and password are read-only.

### 7. Log out

Use the logout button on the home page. It calls Firebase `signOut()` and returns you to the login page.

---

## Screenshots

Add your screenshots to a folder such as `docs/screenshots/` and replace each placeholder below.

### Login Page

<!-- ![Login Page](docs/screenshots/login.png) -->
*Screenshot coming soon.*

### Signup Page

<!-- ![Signup Page](docs/screenshots/signup.png) -->
*Screenshot coming soon.*

### Forgot Password Page

<!-- ![Forgot Password Page](docs/screenshots/forgot-password.png) -->
*Screenshot coming soon.*

### Home Page

<!-- ![Home Page](docs/screenshots/home.png) -->
*Screenshot coming soon.*

### Add Complaint Page

<!-- ![Add Complaint Page](docs/screenshots/add-complaint.png) -->
*Screenshot coming soon.*

### Profile Page

<!-- ![Profile Page](docs/screenshots/profile.png) -->
*Screenshot coming soon.*

---

## Troubleshooting

### Firebase is not defined, or initialization fails

- Confirm that `init-firebase.js` contains the configuration for your own Firebase project.
- Make sure the Firebase `<script>` tags and `init-firebase.js` load **before** the page's own JavaScript.
- Open the browser console (`F12`) and look for network or initialization errors.

### Login or registration errors

- Confirm that **Email/Password** is enabled under **Authentication > Sign-in method**.
- Check the email format and use a password that meets Firebase's requirements.
- Look in the browser console for Firebase error codes such as `auth/email-already-in-use`, `auth/wrong-password`, or `auth/invalid-api-key`.
- If a script or ad blocker is active, try disabling it for the site.

### Password-reset email does not arrive

- Confirm the email belongs to an existing Firebase account in **your** project.
- Check the spam or junk folder.
- Review the email settings and authorized domains in Firebase Authentication.

### Pages, styles, or images are missing

- Run the project with Live Server from the repository root instead of opening individual files.
- Check that paths such as `../css/`, `../js/`, and `../img/` match the folder structure.
- Open the **Network** tab in developer tools to find failed CDN or image requests.
- Do not rename `pages/comlaint.html` unless you update every link to it.

### Complaints or profile data disappeared

- Open developer tools and inspect **Application > Local Storage** for the `users`, `currentUser`, and `complaints` keys.
- Clearing site data removes this information.
- Data is stored per browser, so it will not appear on another browser or device.

### Logged in, but the profile shows a guest or I cannot add or edit complaints

This is a known limitation. See [Current Limitations](#current-limitations): the Firebase login does not set the local `currentUser` entry that these features depend on.

### Permission or security-rule errors

The app does not use Firestore or Realtime Database, so these errors should not occur in the current version. If you add either service, configure authenticated read/write security rules and test them.

---

## Future Improvements

The following are suggestions and are **not** implemented:

- Set the local `currentUser` state immediately after Firebase signup and login
- Store profiles and complaints in Firestore or Realtime Database
- Use Firebase Storage for complaint image uploads
- Add complaint status, categories, priority, and administrator roles
- Add search and filtering for complaints
- Replace the password display with a proper Firebase password-update flow
- Implement the password reset page
- Restrict editing and deleting to the owner using server-side rules
- Add Firebase security rules and deployment configuration
- Implement "Remember Me" persistence
- Replace the placeholder navigation items with real pages
- Add automated tests and accessible success/error feedback

---

## Contributing

Contributions are welcome.

1. **Fork** the repository on GitHub.
2. **Clone** your fork:

   ```bash
   git clone https://github.com/YOUR_USERNAME/complaint-management-system.git
   cd complaint-management-system
   ```

3. **Create a branch** for your change:

   ```bash
   git checkout -b feature/your-feature-name
   ```

4. **Make focused changes** and test them in your browser with Live Server.
5. Check the browser console for JavaScript errors and confirm no relative links are broken.
6. **Do not commit** private keys, service-account files, or other secrets.
7. **Commit and push**:

   ```bash
   git add .
   git commit -m "Describe your change"
   git push origin feature/your-feature-name
   ```

8. Open a **pull request** that explains the problem, your solution, and how you tested it.

---

## License

No license file currently exists in this repository, so no open-source license has been granted. By default, all rights are reserved by the author.

If you want others to be able to use, modify, or distribute this project, add a `LICENSE` file. [Choose a License](https://choosealicense.com/) can help you pick one.

---

## Author

**Bheesham Mahesh Maharaj**

- GitHub: [@bheesham057](https://github.com/bheesham057)

This repository was created as an assignment project and is suitable for learning and demonstration purposes.