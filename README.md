# Myra AI — Android starter prototype

This is an Expo / React Native starter project for the Myra AI social app.

## Included in this prototype
- Purple/pink branded mobile interface
- English / Urdu language toggle
- Home dashboard
- 16-seat voice-room visual layout
- Room creation draft UI
- Chat contact list
- Wallet and proposed VIP price display
- Phone number entry screen
- Basic navigation

## Important: not production-ready
The following are NOT connected or implemented:
- Real phone OTP authentication
- Live audio/video calling
- Real-time messaging
- Server-side coin ledger and gift transfers
- JazzCash / Easypaisa / bank payment processing
- Host cash-out and withdrawal approvals
- Admin authentication and admin backend
- Moderation, reporting, privacy and safety systems

Do not collect real payments or launch publicly until these systems are implemented,
security-reviewed, tested, and approved by the relevant payment providers.

## Run locally
1. Install Node.js (LTS) and Expo tooling.
2. Extract this folder.
3. Run `npm install`
4. Run `npx expo start`
5. Use Expo Go on an Android phone to preview.

## Build an Android APK
For a development/release build, configure an Expo EAS account and Android signing
credentials, then follow the current Expo EAS Build documentation:
https://docs.expo.dev/build/introduction/

The app identifier is `com.myraai.social`.
