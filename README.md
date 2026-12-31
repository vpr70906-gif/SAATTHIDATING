# SAATTHIDATING

Starter repository for the **SAATTHIDATING** dating app project.

## Planned Features
- User authentication (mobile OTP / email sign-up)
- Profile creation, photos, bio, and preferences
- Discovery feed & matching
- Real-time chat & notifications
- Safety, verification, reporting, and blocking

## Folder Structure
```text
SAATTHIDATING/
├── .env.example          # Environment variable template
├── .gitignore            # Git ignore rules
├── FOLDER_STRUCTURE.md   # Detailed architecture guide
├── README.md             # Project overview and setup
├── package.json          # Project metadata and scripts
├── client/               # Frontend (React / React Native / Web)
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── screens/
│   │   ├── services/
│   │   └── utils/
├── server/               # Backend API (Node.js / Express)
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   └── utils/
└── docs/                 # Planning, wireframes, and API docs
```

## Quick Start
1. Clone your `SAATTHIDATING` repository and open the folder.
2. Copy the environment template:
   ```bash
   cp .env.example .env
   ```
3. Install dependencies and start development (once app packages are added):
   ```bash
   npm install
   npm run dev
   ```

## Uploading to GitHub
These starter files are ready to upload directly to your `SAATTHIDATING` repository using **Add file → Upload files** on the `main` branch.
