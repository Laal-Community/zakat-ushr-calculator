# Android app (APK)

The APK is the same web app as the site, bundled inside so it works with no internet. It has no permissions.

- `build.sh` builds an unsigned, aligned APK with the plain SDK tools (no Gradle).
- `.github/workflows/android.yml` runs it on every push to `main` that touches the app, and on demand, and
  uploads `zakat-unsigned.apk` to the `android-build` branch.
- The release APK is signed with the Laal Community release key (kept outside the repo) and attached to a
  GitHub Release named after the version.

Version: `android:versionName` in `AndroidManifest.xml`; `versionCode = major*10000 + minor*100 + patch`.
Bump both, and `VERSION` in `../sw.js`, on every release.
