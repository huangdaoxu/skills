# New App Store and Google Play accounts

> last_verified: 2026-12-19 · review_by: 2027-03-19 · scope: outside mainland China
> A checklist, not professional advice. Rules and numbers change: verify at the linked official pages before quoting anything here.

## Apple Developer Program enrolment

- Applies when: opening an account for an individual or an organisation.
- Check: confirm the Apple Account has two-factor authentication and the applicant meets local age requirements. Check the public seller name. For an organisation, verify legal entity status, signing authority, D-U-N-S requirements, work email and website.
- Verify at: [Apple program enrolment](https://developer.apple.com/help/account/membership/program-enrollment/)
- Ask a professional: who may bind the entity if the person preparing the submission lacks that authority?

## Apple review access and privacy disclosures

- Applies when: preparing the first build or changing features, permissions or third-party code.
- Check: compare metadata and screenshots with the tested build. Confirm backend availability, working links and reviewer access. If legal or security obligations prevent a demo account, verify Apple's prior approval before substituting a fully featured built-in demo mode. Include third-party partners in privacy answers and confirm the policy link.
- Verify at: [Apple App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/) · [App Store Connect privacy information](https://developer.apple.com/help/app-store-connect/manage-app-information/manage-app-privacy/)

## Account deletion on Apple and Google Play

- Applies when: the app supports account creation or directs users to a sign-up flow.
- Check: find the in-app route for starting account deletion. For Google Play, also check the public web route, the link in Play Console and the Data safety answers. Verify that the path requests deletion of the account and associated data. Temporary deactivation alone cannot demonstrate deletion.
- Verify at: [Apple account deletion](https://developer.apple.com/help/app-review/guideline-reference/5-1-1-account-deletion) · [Google Play account deletion](https://support.google.com/googleplay/android-developer/answer/13327111?hl=en)
- Ask a professional: which records must be retained, how should that be disclosed and do any exceptions apply?

## Digital purchases and restoration

- Applies when: the app sells or unlocks digital content, features or subscriptions.
- Check: compare the proposed checkout and any external purchase links against the rules for the storefront, product and programme. Verify any exception before relying on it. On Apple, check the restore mechanism for restorable purchases. On Google Play, verify that eligible purchases are recognised again after reopening the app or changing devices.
- Verify at: [Apple in-app purchase rules](https://developer.apple.com/app-store/review/guidelines/) · [Google Play payments policy](https://support.google.com/googleplay/android-developer/answer/9858738?hl=en) · [Google Play purchase handling](https://developer.android.com/google/play/billing/integrate)

## Google Play account and device verification

- Applies when: registering a personal or organisation developer account.
- Check: verify account type, identity and contact details in Play Console. Check organisation verification and any D-U-N-S exception. For a new personal account, check the owner's Android device verification task in the Play Console mobile app.
- Verify at: [Google Play developer registration](https://support.google.com/googleplay/android-developer/answer/6112435?hl=en) · [Account information requirements](https://support.google.com/googleplay/android-developer/answer/13628312?hl=en)

## Google Play closed testing and production access

- Applies when: preparing the first production release under a personal account.
- Check: verify the account creation date and the app's closed test in Play Console. Check continuous opt-in for each qualifying tester. Record actual feedback, changes and readiness evidence for the production access application. Verify the decision separately.
- Verify at: [Google Play testing requirements for new personal accounts](https://support.google.com/googleplay/android-developer/answer/14151465?hl=en)
- As of 2026-12-19: personal accounts created after 2023-11-13 need at least 12 testers continuously opted in for at least 14 days in a closed test before applying for production access.

## Google Play listing and declarations

- Applies when: preparing the build, store listing and App content answers.
- Check: match the app bundle and release track to the intended audience. Check content rating, reviewer access instructions, privacy policy and Data safety answers. Include collection and sharing by bundled libraries and SDKs.
- Verify at: [Play release preparation](https://support.google.com/googleplay/android-developer/answer/9859348?hl=en) · [App content and reviewer access](https://support.google.com/googleplay/android-developer/answer/9859455?hl=en) · [Data safety disclosures](https://support.google.com/googleplay/android-developer/answer/10787469?hl=en)
- Ask a professional: which data uses or audience choices need clarification before the founder approves the declarations?
