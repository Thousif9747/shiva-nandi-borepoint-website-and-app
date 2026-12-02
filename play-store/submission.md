# Shivanandi Borewell Point on Google Play

## Main store listing

**App name**

Shivanandi Borewell Point

**Short description**

Find borewell services and request a site visit around Bengaluru.

**Full description**

Explore Shivanandi Borewell Point’s services in Bengaluru and nearby areas. Find information on borewell point identification, drilling, camera scanning, recharge and repair. See photos from past jobs and check the listed drilling rates before asking for a site visit.

Choose a service, enter your site details, and prepare a WhatsApp enquiry. You can optionally include a site location link or call the team directly. Browse in English or Kannada.

Water availability and drilling results vary with site conditions. Confirm pricing and availability with the team before scheduling work.

**Suggested category** Business. **Website** https://shivanandiborewell.com/. **Public support phone** +91 63637 35171. Enter the owner's monitored support email in Play Console.

**Privacy policy** https://shivanandiborewell.com/privacy/

**Android package** `com.shivanandiborewell.app` · **First release** `1.0.0` (version code `1`) · **Target API** `36`

## App content and Data safety review

- The public app can be used without logging in. The GitHub login is only for the site's separate content administration page.
- Review answers for ads, target audience, and the content-rating questionnaire in Play Console. The project has no ad SDK. Some screens load Instagram and Google Maps content.
- Disclose actual collection and sharing for the deployed build. Review the name, phone, site area and PIN, optional visit and borewell details, free-text message, and optional precise location. The form prepares a WhatsApp message locally and then passes the selected information to WhatsApp when the user opens it. Netlify processes web requests. Review any information processed by embedded maps or videos. Do not declare that no data is collected solely because the site has no database.
- The privacy policy provides the business phone and WhatsApp as contact and deletion-request channels. Confirm the published policy reflects how customer correspondence is actually handled.

## Upload and testing

1. Create a free Android app in your Google Play Console account. Complete any requested identity and device verification. Use the app name above and enter a monitored contact email.
2. Enroll in Play App Signing when prompted. Upload the signed `.aab` to an internal test first. Keep the upload keystore and its password backed up privately for updates.
3. For the Trusted Web Activity, obtain the **App signing key certificate SHA-256** from Play Console's **App integrity** page. Deploy Digital Asset Links at `https://shivanandiborewell.com/.well-known/assetlinks.json` using the Android package name and that fingerprint. The Play app-signing fingerprint is distinct from the upload key fingerprint. Test an installation from Google Play to confirm the app opens full-screen.
4. Upload the app icon, feature graphic, and real Android screenshots. Capture the home screen, services, enquiry form, and work gallery on a test device. Test language switching, the gallery, WhatsApp handoff, the optional location prompt, back navigation, and the privacy link. Complete the App content forms before submitting.
5. If your personal developer account was created after November 13, 2023, run closed testing with at least 12 testers continuously opted in for at least 14 days and apply for production access. Then submit the production release for Google's review.

## Official references

- [Preview asset requirements](https://support.google.com/googleplay/android-developer/answer/9866151)
- [Data safety](https://support.google.com/googleplay/android-developer/answer/10787469)
- [App content and review](https://support.google.com/googleplay/android-developer/answer/9859455)
- [New personal account testing](https://support.google.com/googleplay/android-developer/answer/14151465)
- [Android target API](https://support.google.com/googleplay/android-developer/answer/11926878)
- [Trusted Web Activity and signing](https://developer.chrome.com/docs/android/trusted-web-activity/quick-start)
