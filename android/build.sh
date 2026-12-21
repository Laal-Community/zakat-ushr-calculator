#!/usr/bin/env bash
# Builds an unsigned, aligned APK from the web app with the plain Android SDK tools (no Gradle).
# Needs ANDROID_HOME with platforms;android-35 and build-tools;35.0.0, and a JDK 17.
# Output: android/out/zakat-unsigned.apk. Sign it with apksigner and the release key (see android/README.md).
set -euo pipefail
cd "$(dirname "$0")"
BT="$ANDROID_HOME/build-tools/35.0.0"
JAR="$ANDROID_HOME/platforms/android-35/android.jar"
VERSION=$(sed -n 's/.*android:versionName="\([^"]*\)".*/\1/p' AndroidManifest.xml)
rm -rf out && mkdir -p out/assets/www out/classes out/res

# Web app files the APK serves (the same ones the site deploys).
cp ../index.html ../style.css ../script.js ../manifest.webmanifest ../favicon.ico out/assets/www/
cp -r ../icons ../fonts out/assets/www/

"$BT/aapt2" compile --dir res -o out/res.zip
"$BT/aapt2" link -o out/base.apk -I "$JAR" --manifest AndroidManifest.xml -A out/assets \
  --min-sdk-version 24 --target-sdk-version 35 --java out/gen out/res.zip --no-compress woff2 --no-compress png

mkdir -p out/gen/com/laalcommunity/zakat
printf 'package com.laalcommunity.zakat;\nfinal class BuildInfo { static final String VERSION = "%s"; }\n' "$VERSION" > out/gen/com/laalcommunity/zakat/BuildInfo.java
javac --release 11 -classpath "$JAR" -d out/classes $(find src out/gen -name '*.java')
"$BT/d8" --release --min-api 24 --lib "$JAR" --output out $(find out/classes -name '*.class')
(cd out && zip -q -j base.apk classes.dex)
"$BT/zipalign" -f -p 4 out/base.apk out/zakat-unsigned.apk
echo "Built android/out/zakat-unsigned.apk ($VERSION)"
