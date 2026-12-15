<!-- See the Release notes section of CONTRIBUTING.md. -->
<!-- markdownlint-disable MD024 -->

# Firefox release notes for enterprise admins

## 162 - 2026-12-08

These changes apply to Firefox 162 and Firefox Enterprise 162 unless explicitly stated.
Firefox ESR 153.9.0 ships the same day with no policy changes.
Firefox ESR 153 is the current ESR.

### Changes

- [`AIControls`](/reference/policies/aicontrols/): Added `CustomWidgets` to control AI-generated custom widgets created in Widget Studio.
  The feature appears in Settings > Firefox Labs, but only closed beta participants can use it.
  ([bug 2081015](https://bugzil.la/2081015))
- [`Containers`](/reference/policies/containers/): Added the `robot` icon. ([bug 2074485](https://bugzil.la/2074485))
- In Firefox Enterprise, Smart Window is now always blocked, so users can't turn it on.
  The `SmartWindow` option of [`AIControls`](/reference/policies/aicontrols/) is no longer needed.
  Firefox Enterprise only. ([bug 2073100](https://bugzil.la/2073100))

### Fixes

- [`PasswordManagerEnabled`](/reference/policies/passwordmanagerenabled/): Setting it to `false` left Manage Passwords still visible in the context menu of login fields. ([bug 1906916](https://bugzil.la/1906916))
- [`AIChatbot`](/reference/policies/aichatbot/): `Mistral Vibe` under `Providers.BuiltIn` was ignored, so the provider couldn't be configured after it was renamed from `Le Chat Mistral` in Firefox 155.
  Firefox Enterprise only. ([bug 2090015](https://bugzil.la/2090015))
- [`DataLossPrevention`](/reference/policies/datalossprevention/): The built-in DLP agent failed to analyze files and pasted text larger than about 256 MiB.
  The limit is now 1984 MiB, and larger content gets the `FallbackResult`.
  Firefox Enterprise only. ([bug 2088299](https://bugzil.la/2088299))
- [`Proxy`](/reference/policies/proxy/): The browser's connection to the Admin Console ignored the configured proxy and always connected directly, which broke it on networks that require a proxy.
  Firefox Enterprise only. ([bug 2101204](https://bugzil.la/2101204))
- [`SecurityDevices`](/reference/policies/securitydevices/) and [`Certificates`](/reference/policies/certificates/): The browser closed right after sign-in when the Admin Console was only reachable with a certificate added by one of these policies.
  Firefox Enterprise only. ([bug 2027006](https://bugzil.la/2027006))

### Notes

- Firefox 163 is expected on 12 January 2027, five weeks after this release instead of the usual two.

## 161 - 2026-11-24

These changes apply to Firefox 161, Firefox ESR 153.8.0 and Firefox Enterprise 161 unless explicitly stated.
Firefox ESR 153 is the current ESR.

### Fixes

- [`RelaunchRequired`](/reference/policies/relaunchrequired/): The relaunch notification only appeared in windows that were already open, so windows opened later did not show it. ([bug 2083975](https://bugzil.la/2083975))
- [`WebsiteFilter`](/reference/policies/websitefilter/): `Block` and `Exceptions` patterns could fail to match a URL whose path used percent-encoded characters or repeated slashes.
  URLs are now normalized before matching.
  Patterns are not normalized, so write characters unencoded, for example, `*://example.com/~my-user/*` instead of `*://example.com/%7Emy-user/*`.
- [`AllowedDomainsForApps`](/reference/policies/alloweddomainsforapps/): The restriction was not applied to Google hosts written with a trailing dot, such as `mail.google.com.`.

## 160 - 2026-11-10

These changes apply to Firefox 160 and Firefox Enterprise 160 unless explicitly stated.
Firefox ESR 153.7.0 ships the same day with no policy changes.
Firefox ESR 153 is the current ESR.

### New in Firefox 160

- [`DisableMacOSUserPolicies`](/reference/policies/disablemacosuserpolicies/): Ignore policies from the user's preferences and from user-scope configuration profiles on macOS.

### Changes

- [`Cookies`](/reference/policies/cookies/): Cookies for hosts listed in `Block` are now cleared every time the policy is applied, not only when the list changes.
  Firefox Enterprise has this behavior since 159.
- In Firefox Enterprise, Firefox studies, Nimbus rollouts, Normandy and Firefox Labs are now turned off and locked, as are extension and feature recommendations, More from Mozilla, onboarding and address bar interventions.
  [`DisableFirefoxStudies`](/reference/policies/disablefirefoxstudies/) and the `FirefoxLabs`, `ExtensionRecommendations`, `FeatureRecommendations`, `MoreFromMozilla`, `SkipOnboarding` and `UrlbarInterventions` options of [`UserMessaging`](/reference/policies/usermessaging/) are no longer needed.
  Firefox Enterprise only. ([bug 2073149](https://bugzil.la/2073149), [bug 2082020](https://bugzil.la/2082020))
- Telemetry upload (`datareporting.healthreport.uploadEnabled`) is now locked on, because Firefox Enterprise security events are sent through it, so users can no longer turn it off in `about:config` or `user.js`.
  [`DisableTelemetry`](/reference/policies/disabletelemetry/) remains unsupported in Firefox Enterprise.
  Firefox Enterprise only. ([bug 2046816](https://bugzil.la/2046816))

### Fixes

- [`SitePolicies`](/reference/policies/sitepolicies/): `Match` and `Exceptions` did not apply to sites visited with a trailing dot in the hostname, such as `example.com.`.

## 159 - 2026-10-27

These changes apply to Firefox 159, Firefox ESR 153.6.0 and Firefox Enterprise 159 unless explicitly stated.
Firefox ESR 153 is the current ESR.

### Changes

- [`SignOut`](/reference/policies/signout/): Added `Crash.Action` to define whether users are fully signed out or if the browser is locked when the browser crashes.
  Firefox Enterprise only. ([bug 2068950](https://bugzil.la/2068950))
- [`SkipTermsOfUse`](/reference/policies/skiptermsofuse/): Now supported in Firefox Enterprise. ([bug 2074742](https://bugzil.la/2074742))
- [`Cookies`](/reference/policies/cookies/): Cookies for hosts listed in `Block` are now cleared every time the policy is applied, not only when the list changes.
  Firefox Enterprise only.

### Fixes

- [`PictureInPicture`](/reference/policies/pictureinpicture/): Setting `Enabled` to `false` only removed the toggle on videos, so Picture-in-Picture was still available from the context menu.
  It now turns Picture-in-Picture off entirely. ([bug 2080056](https://bugzil.la/2080056))

## 158 - 2026-10-13

These changes apply to Firefox 158 and Firefox ESR 153.5.0 unless explicitly stated.
Firefox ESR 153 is the current ESR.

> **Firefox Enterprise is now available in early access.**
> Firefox Enterprise is a dedicated version of Firefox for organizations with strict security, governance and compliance requirements, managed from an Admin Console that runs on your own infrastructure.
> The first version, Firefox Enterprise 158, ships alongside Firefox 158 on the Nightly and Release channels, and an ESR channel is expected in future.
> See the [Firefox Enterprise 158 release notes](https://www.firefox.com/en-US/firefox/enterprise/158.0/releasenotes/) for details.
> Firefox and Firefox ESR deployments are unaffected: existing policies and tools continue to work, and release schedules are unchanged.

### New in Firefox 158

- [`RelaunchRequired`](/reference/policies/relaunchrequired/): Require Firefox to be relaunched within a given period and notify the user of the upcoming relaunch.

### New in Firefox ESR 153.5.0

- [`RelaunchRequired`](/reference/policies/relaunchrequired/): Require Firefox to be relaunched within a given period and notify the user of the upcoming relaunch.

### Changes

- [`SitePolicies`](/reference/policies/sitepolicies/): Added a `Container` option to load matching sites in a dedicated container, with `ephemeral` to clear its data after the last tab closes and at shutdown.
  Firefox 158 only. ([bug 2045801](https://bugzil.la/2045801), [bug 2045798](https://bugzil.la/2045798))
- [`ContentAnalysis`](/reference/policies/contentanalysis/): Added `InterceptionPoints.ClipboardCopy` to send data copied from web content to the DLP agent. Off by default, so existing deployments are unaffected.
  Firefox 158 only. ([bug 2067877](https://bugzil.la/2067877))
- [`ExtensionSettings`](/reference/policies/extensionsettings/): An entry with `update_url` but no `install_url` now installs the add-on from the update manifest, so self-hosted add-ons no longer need an `install_url`.
  Firefox 158 only. ([bug 2061439](https://bugzil.la/2061439))
- [`DisableDeveloperTools`](/reference/policies/disabledevelopertools/): Now also disables Marionette and the Remote Agent, so browser automation tools that rely on them no longer work while the policy is set.
- [`Extensions`](/reference/policies/extensions/): Add-ons listed in `Uninstall` are now removed at every startup, not only when the policy changes.
- The illustration on network error pages can be hidden by setting `browser.netError.illustration.enabled` to `false`.
  Administrators may want to set this using the [`Preferences`](/reference/policies/preferences/) policy.
  Firefox 158 only. ([bug 2061552](https://bugzil.la/2061552))

### Fixes

- Policy URL fields rejected some valid URLs, such as internationalized domain names, non-ASCII paths and URLs containing spaces. ([bug 2067819](https://bugzil.la/2067819))
- [`DisableFirefoxAccounts`](/reference/policies/disablefirefoxaccounts/): The toolbar could report a signed-in account when accounts were disabled.
  Firefox 158 only. ([bug 2066062](https://bugzil.la/2066062))
- The Labs quick action in the address bar was still shown when Firefox Labs was turned off with [`UserMessaging`](/reference/policies/usermessaging/), and Manage AI was still shown when `browser.preferences.aiControls` was `false`.
  Firefox 158 only. ([bug 2070378](https://bugzil.la/2070378))
- [`WebsiteFilter`](/reference/policies/websitefilter/): Blocking is now applied more consistently to redirected and embedded content.
- Site lists in policies such as [`Permissions`](/reference/policies/permissions/) and [`PopupBlocking`](/reference/policies/popupblocking/) now also apply when a host is written with a trailing dot, such as `example.com.`.
- A policy set to `null` could stop other policies from applying.
- The `toolkit.policies.perUserDir` preference is now only adhered to in automated testing.

### Notes

- Firefox ESR 140 is no longer supported. Firefox ESR 140.17.0, released with Firefox 157, was its final build.

## 157 - 2026-09-29

These changes apply to Firefox 157 and Firefox ESR 153.4.0 unless explicitly stated.
Firefox ESR 153 is the current ESR.

### Changes

- [`AIControls`](/reference/policies/aicontrols/): Added a `SpeechRecognition` option to make on-device speech recognition available or block it, with `Locked` to prevent users from changing it.
  Firefox 157 only. ([bug 1940906](https://bugzil.la/1940906))
- `about:policies` now shows an error for a policy that only partially applied, naming the entry that failed, instead of listing it as active. ([bug 2067123](https://bugzil.la/2067123))
- [`SecurityLogging`](/reference/policies/securitylogging/): Security events are not logged by default.
  An event is logged only if the policy sets `Enabled` to `true` for it.
  Firefox Enterprise only. ([bug 2067262](https://bugzil.la/2067262))

### Fixes

- [`Homepage`](/reference/policies/homepage/): In Firefox 154 and Firefox ESR 153.1.0, setting `URL` to several homepages separated by `|` stopped working after policy validation changes.
  The pipe separator is accepted again, and the extra URLs are treated as `Additional`. ([bug 2067248](https://bugzil.la/2067248))
- [`Handlers`](/reference/policies/handlers/): An invalid `mimeTypes` entry caused every later entry, including the `extensions` and `schemes` blocks, to be discarded.
  Invalid entries are now skipped individually. ([bug 2067099](https://bugzil.la/2067099))

### Notes

- Firefox ESR 140 goes out of support with this release. Firefox ESR 140.17.0 is its final build.

## 156 - 2026-09-15

These changes apply to Firefox 156 and Firefox ESR 153.3.0 unless explicitly stated.
Firefox ESR 153 is the current ESR.

### Changes

- [`FirefoxHome`](/reference/policies/firefoxhome/): Added a `Widgets` option to turn the new tab widgets on or off with `Enabled`, and to block individual widgets by ID with `Blocked`. ([bug 1980406](https://bugzil.la/1980406))
- [`SitePolicies`](/reference/policies/sitepolicies/): Added a `DisableServiceWorkers` option to stop specific sites from registering or using service workers. Firefox 156 only. ([bug 2045811](https://bugzil.la/2045811))
- [`DisableLaunchOnLogin`](/reference/policies/disablelaunchonlogin/): Now applies on macOS as well as Windows, following the macOS launch on login implementation. Does not apply to the ESR. ([bug 2053447](https://bugzil.la/2053447))

### Fixes

- [`DefaultBrowserSettingEnabled`](/reference/policies/defaultbrowsersettingenabled/): Firefox startup and in-product set-as-default actions did not honor the default browser policies. ([bug 2065138](https://bugzil.la/2065138))
- [`Cookies`](/reference/policies/cookies/): Page Info did not consistently disable cookie permission controls that were set by policy, for both a locked cookie behavior and the `Block` list. ([bug 2061452](https://bugzil.la/2061452))
- [`DisablePrivateBrowsing`](/reference/policies/disableprivatebrowsing/): The "New Private Window" item was still shown in the menubar File menu. ([bug 2063975](https://bugzil.la/2063975))
- [`InstallAddonsPermission`](/reference/policies/installaddonspermission/): The "Discover extensions" button in the extensions panel was not hidden when installs were blocked. Firefox 156 only. ([bug 2041238](https://bugzil.la/2041238))
- [`FirefoxHome`](/reference/policies/firefoxhome/): Controls in the new tab customize panel are now disabled when the corresponding preference is locked. Firefox 156 only. ([bug 1983258](https://bugzil.la/1983258))

## 155 - 2026-09-01

These changes apply to Firefox 155 and Firefox ESR 153.2.0 unless explicitly stated.
Firefox ESR 153 is the current ESR.

### New in Firefox 155

- [`DisableLaunchOnLogin`](/reference/policies/disablelaunchonlogin/): This policy prevents Firefox from launching automatically when the user logs in (Windows only in 155).
  Does not apply to the ESR. ([bug 2001734](https://bugzil.la/2001734))

### Changes

- [`SitePolicies`](/reference/policies/sitepolicies/): Added an `HttpsOnly` option to prevent specific sites from being loaded over HTTP.
  Firefox 155 only. ([bug 2045980](https://bugzil.la/2045980))
- Captive portal and network connectivity checks now use `firefox-portal-detection.com` instead of `detectportal.firefox.com`.
  Network allowlists and proxy rules naming the old domain need updating.
  Firefox 155 only. ([bug 2049252](https://bugzil.la/2049252), [bug 1898891](https://bugzil.la/1898891))

### Fixes

- [`ExtensionSettings`](/reference/policies/extensionsettings/): In Firefox 154 and Firefox ESR 153.1.0, configurations that quoted booleans (`"true"`) would break and an invalid entry discarded the whole policy.
  The validator is relaxed to accept quoted booleans again, and invalid entries are now individually skipped. ([bug 2065965](https://bugzil.la/2065965))
- [`SearchEngines`](/reference/policies/searchengines/): Contextual search prompted users to install a search engine when `PreventInstalls` was `true`. Firefox 155 only. ([bug 2055614](https://bugzil.la/2055614))
- Locking legacy preferences such as `pref.general.disable_button.default_browser` didn't disable the corresponding controls in Firefox Settings, following the Settings rewrite. ([bug 2056928](https://bugzil.la/2056928), [bug 2055887](https://bugzil.la/2055887))
- Firefox reported that it could pin itself to the taskbar when Windows Group Policy blocked pinning. Firefox 155 only. ([bug 2059920](https://bugzil.la/2059920))

### Known issues

- Some sites may load slowly or fail to load on networks that block UDP.
  This can affect corporate networks where a proxy or firewall blocks QUIC as part of TLS inspection.
  To work around it, set `network.http.happy_eyeballs_enabled` to `false` with the [`Preferences`](/reference/policies/preferences/) policy.
  A fix is planned for the next dot release.
  Does not apply to the ESR. ([bug 2063452](https://bugzil.la/2063452))

## 154 - 2026-08-18

These changes apply to Firefox 154 and Firefox ESR 153.1.0 unless explicitly stated.
Firefox ESR 153 is the current ESR.

> **Firefox moves from a four-week to a two-week release cycle beginning with Firefox 155.**
> Bug fixes, updates and features reach users more quickly once they are ready to ship.

### New in Firefox 154

- [`CNSA2KeyAgreementEnabled`](/reference/policies/cnsa2keyagreementenabled/): Enable the CNSA 2.0 ML-KEM-1024 key agreement for TLS. Does not apply to the ESR. ([bug 2052296](https://bugzil.la/2052296))
- [`DefaultBrowserSettingEnabled`](/reference/policies/defaultbrowsersettingenabled/): Prevent users from changing the default browser. ([bug 2051921](https://bugzil.la/2051921))

### Changes

- [`SanitizeOnShutdown`](/reference/policies/sanitizeonshutdown/): Added an `Exceptions` option to configure sites whose data should not be cleared on shutdown. Firefox 154 only. ([bug 2049937](https://bugzil.la/2049937))

### Fixes

- [`SearchEngines`](/reference/policies/searchengines/): `PreventInstalls` did not prevent users from manually adding search engines in Settings or from the context menu. ([bug 2052965](https://bugzil.la/2052965))
- The `-width` and `-height` command-line options did not correctly set the Firefox window size. Firefox 154 only. ([bug 1635927](https://bugzil.la/1635927))
- Extended Protection (channel and service binding) for Windows SSPI authentication worked when using SPNEGO but not when using Kerberos directly. ([bug 1179722](https://bugzil.la/1179722))

## 153 - 2026-07-21

These changes apply to Firefox 153 and Firefox ESR 153 unless explicitly stated.
Firefox ESR 153 is the new ESR - enterprise changes are no longer backported to Firefox ESR 140.
Policies listed under Firefox ESR 153.0.0 became available to ESR admins for the first time in this release.

### New in Firefox 153

- [`DisableRemoteSettingsAndAcceptSecurityConsequences`](/reference/policies/disableremotesettingsandacceptsecurityconsequences/): Disable Remote Settings updates and accept the resulting security consequences. Only use this policy when the consequences are fully understood.

### Changes

- [`Containers`](/reference/policies/containers/): Updated for the new container color palette. Existing color names are migrated to the new names automatically.
- [`Cookies`](/reference/policies/cookies/): `Behavior` and `BehaviorPrivateBrowsing` accept `partition-foreign`, the new name for the `reject-tracker-and-partition-foreign` cookie behavior. Configurations using the old name continue to work.
- [`ExtensionSettings`](/reference/policies/extensionsettings/): Control extension host permissions using `runtime_allowed_hosts` and `runtime_blocked_hosts`, and control which permissions extensions may request using `allowed_permissions`.
- Users can no longer change the host permissions of Manifest V3 extensions installed using `force_installed`.
- [`ExtensionSettings`](/reference/policies/extensionsettings/): `force_installed` and `normal_installed` extensions can be installed directly from addons.mozilla.org when `install_url` is omitted.
- [`Homepage`](/reference/policies/homepage/): Added a `NewTabOnRestore` option to open the default start page or `about:newtab` after restoring a previous session.
- [`ManagedBookmarks`](/reference/policies/managedbookmarks/): Bookmarklets using `javascript:` URLs are now supported.
- Automatically discovered printers are now listed after manually configured printers in the print destination list. ([bug 1996569](https://bugzil.la/1996569))
- Firefox installed from a macOS `.pkg` package can now update without prompting for administrator credentials. ([bug 1812480](https://bugzil.la/1812480))

### Fixes

- AutoConfig can once again set the `browser.startup.homepage` preference to a `data:` URL, fixing a regression introduced in Firefox 152. ([bug 2047962](https://bugzil.la/2047962))
- [`DisableSecurityBypass`](/reference/policies/disablesecuritybypass/): The **Allow download** button was still shown when `SafeBrowsing` was set to `false`. ([bug 1894373](https://bugzil.la/1894373))
- [`ExtensionSettings`](/reference/policies/extensionsettings/): Extensions that were no longer permitted by `allowed_types` were not removed or blocked when the setting changed. ([bug 2008100](https://bugzil.la/2008100))
- [`ExtensionSettings`](/reference/policies/extensionsettings/): Individual Windows registry `REG_SZ` values overrode the JSON policy configuration when both were present. ([bug 2048696](https://bugzil.la/2048696))
- [`FirefoxHome`](/reference/policies/firefoxhome/): The policy was not reflected correctly in the redesigned Settings. ([bug 2048048](https://bugzil.la/2048048))
- [`PasswordManagerEnabled`](/reference/policies/passwordmanagerenabled/): The policy did not disable the Passwords sidebar panel. ([bug 2041232](https://bugzil.la/2041232))
- [`PopupBlocking`](/reference/policies/popupblocking/): The policy did not lock all of the pop-up permission controls. ([bug 1888477](https://bugzil.la/1888477))
- [`SanitizeOnShutdown`](/reference/policies/sanitizeonshutdown/): The policy now correctly locks the History settings when configured. ([bug 1888451](https://bugzil.la/1888451))
- The Bookmarks and History sidebars could not be opened while the sidebar was hidden and [`PasswordManagerEnabled`](/reference/policies/passwordmanagerenabled/) was set to `false`. This regressed in Firefox 153.0 and was fixed in a later Firefox 153 release. ([bug 2056857](https://bugzil.la/2056857))

### New in Firefox ESR 153.0.0

- [`AIControls`](/reference/policies/aicontrols/): Configure AI controls.
- [`BrowserDataBackup`](/reference/policies/browserdatabackup/): Disable backup or restore of profile data.
- [`DefaultSerialGuardSetting`](/reference/policies/defaultserialguardsetting/): Control use of the Web Serial API.
- [`DisableRemoteImprovements`](/reference/policies/disableremoteimprovements/): Prevent Firefox from applying performance, stability, and feature changes between updates.
- [`DisableRemoteSettingsAndAcceptSecurityConsequences`](/reference/policies/disableremotesettingsandacceptsecurityconsequences/): Disable Remote Settings updates and accept the resulting security consequences.
- [`IPProtectionAvailable`](/reference/policies/ipprotectionavailable/): Prevent the built-in VPN from being available to users.
- [`LocalNetworkAccess`](/reference/policies/localnetworkaccess/): Configure local network access security features.
- [`RelaunchRequired`](/reference/policies/relaunchrequired/): Require Firefox to be relaunched within a given period and notify the user of the upcoming relaunch.
- [`SitePolicies`](/reference/policies/sitepolicies/): Fine-grained control over policies for specific sites.
- [`VisualSearchEnabled`](/reference/policies/visualsearchenabled/): Enable or disable visual search.
- [`XSLTEnabled`](/reference/policies/xsltenabled/): Enable or disable support for the XSLTProcessor JavaScript API and the XSLT processing instruction.

## 152 - 2026-06-16

These changes apply to Firefox 152 unless explicitly stated.
Firefox ESR 140.12.0 shipped the same day, but most of these changes were not backported to it.

### Changes

- [`DefaultSerialGuardSetting`](/reference/policies/defaultserialguardsetting/): Web Serial support is now disabled by default when Firefox is managed by enterprise policies.
- [`ExtensionSettings`](/reference/policies/extensionsettings/): Force-installed extensions are now always updated automatically, regardless of the `updates_disabled` setting. ([bug 2037243](https://bugzil.la/2037243))
- [`FirefoxHome`](/reference/policies/firefoxhome/): Allow configuration of the Weather experience. Also in Firefox ESR 140.12.0.
- [`ManagedBookmarks`](/reference/policies/managedbookmarks/): Allow specifying favicons directly for managed bookmarks.
- Chatbot content is now available to extensions from content scripts. ([bug 1980404](https://bugzil.la/1980404))
- Firefox now accepts TURN server responses whose `XOR-MAPPED-ADDRESS` does not match the ICE check, improving compatibility with some TURN server implementations. ([bug 2034159](https://bugzil.la/2034159))

### Fixes

- [`DisableBuiltinPDFViewer`](/reference/policies/disablebuiltinpdfviewer/): Setting the policy to `false` overrode the PDF handling configured in `handlers.json`. Also in Firefox ESR 140.12.0. ([bug 1983032](https://bugzil.la/1983032))
- [`DisableFirefoxAccounts`](/reference/policies/disablefirefoxaccounts/): The policy also disabled Backup and other unrelated settings after the Settings redesign. ([bug 2023825](https://bugzil.la/2023825))
- [`DisableProfileImport`](/reference/policies/disableprofileimport/): The **Import Bookmarks** button on the Bookmarks Toolbar bypassed the policy. ([bug 1828282](https://bugzil.la/1828282))
- [`DisableProfileImport`](/reference/policies/disableprofileimport/): The import option in `about:logins` was not covered by the policy. ([bug 1830463](https://bugzil.la/1830463))

## 151 - 2026-05-19

These changes apply to Firefox 151 and Firefox ESR 140.11.0 unless explicitly stated.
Firefox ESR 140 is the current ESR, and enterprise changes are no longer backported to Firefox ESR 128.

Firefox 153 will be the next ESR.
As that transition approaches, fewer non-security fixes and policy changes will be backported to Firefox ESR 140.
If you use the ESR, we recommend testing with Firefox Beta or Nightly to identify issues before Firefox ESR 153 ships.

### New in Firefox 151

- [`DefaultSerialGuardSetting`](/reference/policies/defaultserialguardsetting/): Control use of the Web Serial API. Does not apply to the ESR.
- [`XSLTEnabled`](/reference/policies/xsltenabled/): Enable or disable support for the XSLTProcessor JavaScript API and the XSLT processing instruction. Does not apply to the ESR.

### Changes

- Policy documentation has officially moved to <https://firefox-admin-docs.mozilla.org/>. Update any existing bookmarks.
- [`Preferences`](/reference/policies/preferences/): Allow setting preferences under the `devtools.` and `sidebar.` branches.
- [`ExtensionSettings`](/reference/policies/extensionsettings/): Support overriding update URLs. Firefox 151 only.

### Fixes

- [`DisableRemoteImprovements`](/reference/policies/disableremoteimprovements/): The policy was not reflected correctly in preferences. Firefox 151 only.
- Sites blocked by enterprise policy did not display the correct error message. Firefox 151 only.

## 150 - 2026-04-21

These changes apply to Firefox 150 and Firefox ESR 140.10.0 unless explicitly stated.
Firefox ESR 140 is the current ESR.

### New in Firefox 150

- [`RelaunchRequired`](/reference/policies/relaunchrequired/): Require Firefox to be relaunched within a given period and notify the user of the upcoming relaunch. Does not apply to the ESR.
- [`SitePolicies`](/reference/policies/sitepolicies/): Fine-grained control over policies for specific sites. Does not apply to the ESR.

### Changes

- Policy documentation has officially moved to <https://firefox-admin-docs.mozilla.org/>.

### Fixes

- [`Homepage`](/reference/policies/homepage/): The policy was not working correctly in Firefox 149. Fixed in Firefox 149.0.2. Does not apply to the ESR.

### Notes

- Firefox ESR 115 support for Windows 7/8 and macOS 10.12, 10.13 and 10.14 is extended to August 2026.

## 149 - 2026-03-24

These changes apply to Firefox 149 and Firefox ESR 140.9.0 unless explicitly stated.

### New in Firefox 149.0.2

- [`AIControls`](/reference/policies/aicontrols/): Configure AI controls. Does not apply to the ESR.
- [`IPProtectionAvailable`](/reference/policies/ipprotectionavailable/): Prevent the built-in VPN from being available to users. Does not apply to the ESR.

## 148 - 2026-02-24

These changes apply to Firefox 148 unless explicitly stated.
Firefox ESR 140.8.0 shipped the same day, but these changes were not backported to it.

### New in Firefox 148

- [`DisableRemoteImprovements`](/reference/policies/disableremoteimprovements/): Prevent Firefox from applying performance, stability, and feature changes between updates.

### Changes

- [`GenerativeAI`](/reference/policies/generativeai/): Updated to cover PDF alt text generation and translations. ([bug 2013938](https://bugzil.la/2013938))
- AI Controls settings now respect enterprise policy and locale or region restrictions. ([bug 2005805](https://bugzil.la/2005805))
- Firefox now reports whether a profile is managed by enterprise policy, as `policies.is_enterprise` in the baseline telemetry ping. ([bug 1997959](https://bugzil.la/1997959))

## 147 - 2026-01-13

These changes apply to Firefox 147 and Firefox ESR 140.7.0 unless explicitly stated.
Firefox ESR 140 is the current ESR, so enterprise changes are no longer backported to Firefox ESR 128.

### Fixes

- Private Window options were still available from the Firefox View tab when private browsing was disabled. ([bug 2004669](https://bugzil.la/2004669))
- A performance regression affecting extension native messaging reached the ESR in Firefox ESR 140.7.0. In earlier Firefox 140-series builds, native messaging operations could experience significantly increased latency, affecting enterprise extensions that communicate with external processes. The release channel received this fix in Firefox 146. ([bug 2002517](https://bugzil.la/2002517))

### Known issues

- Using Trellix DLP Endpoint for Windows can cause crashes when dragging and dropping files.
  Set the `security.sandbox.content.close-ksecdd-handle` preference to `false` as a workaround.

## 146 - 2025-12-09

These changes apply to Firefox 146 and Firefox ESR 140.6.0 unless explicitly stated.

### New in Firefox 146

- [`BrowserDataBackup`](/reference/policies/browserdatabackup/): Disable backup or restore of profile data.
  Does not apply to the ESR.

### Changes

- The version number, architecture and language were removed from the Windows uninstall registry key, improving compatibility with third-party tools. Does not apply to the ESR. ([bug 1995769](https://bugzil.la/1995769))
- Firefox Labs can now be enabled regardless of the status of [`DisableTelemetry`](/reference/policies/disabletelemetry/) or [`DisableFirefoxStudies`](/reference/policies/disablefirefoxstudies/). Does not apply to the ESR. ([bug 1972647](https://bugzil.la/1972647))

### Fixes

- Private Window options were still available when private browsing was disabled. ([bug 2001191](https://bugzil.la/2001191))
- [`DisableProfileImport`](/reference/policies/disableprofileimport/): Data could still be imported in Firefox View when the policy was set. ([bug 1993863](https://bugzil.la/1993863))
- [`DisplayMenuBar`](/reference/policies/displaymenubar/): User choice was not maintained. Did not affect the ESR. ([bug 1996449](https://bugzil.la/1996449))
- [`DisablePasswordReveal`](/reference/policies/disablepasswordreveal/): The policy had stopped working. ([bug 2001459](https://bugzil.la/2001459))

## 145 - 2025-11-11

These changes apply to Firefox 145 and Firefox ESR 140.5.0 unless explicitly stated.

Mozilla has introduced Firefox Support for Organizations, a support offering for enterprise deployments of Firefox.

### New in Firefox 145

- [`LocalNetworkAccess`](/reference/policies/localnetworkaccess/): Configure local network access security features. Does not apply to the ESR.

### Changes

- [`GenerativeAI`](/reference/policies/generativeai/): Added an option to enable or disable all generative AI features.
- [`EnableTrackingProtection`](/reference/policies/enabletrackingprotection/): `BaselineExceptions` and `ConvenienceExceptions` can now be set in strict mode. Does not apply to the ESR.

### Fixes

- [`GenerativeAI`](/reference/policies/generativeai/): The `Chatbot` option did not turn off generative AI in the page context menu. ([bug 1994791](https://bugzil.la/1994791))

## 144 - 2025-10-14

These changes apply to Firefox 144 and Firefox ESR 140.4.0 unless explicitly stated.

### New in Firefox 144

- [`GenerativeAI`](/reference/policies/generativeai/): Configure generative AI features. `Chatbot` is the only option that applies to the ESR.
- [`VisualSearchEnabled`](/reference/policies/visualsearchenabled/): Enable or disable visual search. Does not apply to the ESR.

### New in Firefox ESR 140.4.0

- [`GenerativeAI`](/reference/policies/generativeai/): Configure generative AI features. Only the `Chatbot` option is available on the ESR.

### Changes

- [`Preferences`](/reference/policies/preferences/): Allow setting the `security.webauthn.always_allow_direct_attestation` preference.

### Fixes

- Some print options were still shown when printing was disabled. ([bug 1889569](https://bugzil.la/1889569))
- Windows Kerberos authentication with Extended Protection did not work with a SHA384 SSL certificate. ([bug 1895277](https://bugzil.la/1895277))

### Notes

- Firefox ESR 115 support for Windows 7/8 and macOS 10.12, 10.13 and 10.14 is extended to March 2026.

## 143 - 2025-09-16

These changes apply to Firefox 143 and Firefox ESR 140.3.0 unless explicitly stated.

### Notes

- Firefox ESR 128 goes out of support with this release. Firefox ESR 128 users are upgraded to Firefox ESR 140.
