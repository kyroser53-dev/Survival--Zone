SURVIVAL ZONE - PC + ANDROID

QUICK PLAY (PC, no install): double-click www/index.html (works offline, Chrome/Edge).

PC APP (.exe): install Node.js, then in this folder:  npm install  &&  npm run win   -> dist/*.exe

APK: push this folder to a new GitHub repo. The "Build APK and PC" action runs
automatically (Actions tab) and gives you SurvivalZone-APK (app-debug.apk) and
SurvivalZone-PC (.exe) as downloads. Install the APK on your phone (allow unknown apps).
Local APK build: install Android Studio, then  npm install && npx cap add android && npx cap sync && npx cap open android.

Note: online multiplayer only works in the published Claude version; the APK/PC builds run solo with bots.
