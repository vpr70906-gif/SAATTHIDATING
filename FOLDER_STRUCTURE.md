# SAATTHIDATING — Folder Structure Guide

This document describes the recommended starter layout for the dating app:

- **`client/`**: Frontend application (React, Next.js, or React Native/Expo).
  - `src/assets/`: Images, icons, fonts.
  - `src/components/`: Reusable UI components (ProfileCard, MatchModal, ChatBubble).
  - `src/screens/`: Main views (Onboarding, Discover, Matches, Chat, Profile, Settings).
  - `src/services/`: API client wrappers (auth, profiles, matching, messaging).
  - `src/utils/`: Helpers, validators, formatting.
- **`server/`**: Backend REST/WebSocket API.
  - `src/config/`: Database, environment, and storage configuration.
  - `src/controllers/`: Request handlers.
  - `src/middleware/`: Auth checks, rate limiting, error handling.
  - `src/models/`: Data schemas (User, Profile, Swipe/Match, Message, Report).
  - `src/routes/`: API route definitions.
  - `src/utils/`: Shared backend utilities.
- **`docs/`**: Product requirements, UI wireframes, and API specifications.
