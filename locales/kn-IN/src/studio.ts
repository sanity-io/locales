import {removeUndefinedLocaleResources} from 'sanity'

export default removeUndefinedLocaleResources({
  /** "Configuration issue" header */
  'about-dialog.configuration-issue.header': 'ಸಂರಚನಾ ಸಮಸ್ಯೆ ಪತ್ತೆಯಾಗಿದೆ',
  /** Message shown if sanity.cli.ts is missing deployment.appId */
  'about-dialog.configuration-issue.missing-appid':
    'ಸ್ವಯಂ ನವೀಕರಣಗಳು ಸಕ್ರಿಯವಾಗಿವೆ, ಆದರೆ <code>sanity.cli.ts</code> ನಲ್ಲಿ <code>deployment.appId</code> ಸಂರಚಿಸಿಲ್ಲ. ಈ ಸ್ಟುಡಿಯೋ <strong>ಅತ್ಯಂತ ಹೊಸ</strong>-ಚಾನೆಲ್ ವಿರುದ್ಧ ನವೀಕರಣಗೊಳ್ಳುತ್ತಿದೆ.',
  /** "View documentation" link for auto-updating studios */
  'about-dialog.configuration-issue.missing-appid.view-documentation': 'ದಾಖಲೆಗಳನ್ನು ನೋಡಿ',
  /** "Disabled" status for auto-updates in About-dialog */
  'about-dialog.version-info.auto-updates.disabled': 'ನಿಷ್ಕ್ರಿಯ',
  /** "Enabled" status for auto-updates in About-dialog */
  'about-dialog.version-info.auto-updates.enabled': 'ಸಕ್ರಿಯ',
  /** @deprecated "Auto Updates" status header in About-dialog */
  'about-dialog.version-info.auto-updates.header': 'ಸ್ವಯಂ ನವೀಕರಣಗಳು',
  /** "How to enable" next to Disabled state for Auto updates in version info dialog */
  'about-dialog.version-info.auto-updates.how-to-enable': 'ಹೇಗೆ ಸಕ್ರಿಯಗೊಳಿಸುವುದು',
  /** "Manage version" link text */
  'about-dialog.version-info.auto-updates.manage-version': 'ಆವೃತ್ತಿಯನ್ನು ನಿರ್ವಹಿಸಿ',
  /** Text displayed on the "Copy to clipboard"-button after clicked */
  'about-dialog.version-info.copy-to-clipboard-button.copied-text':
    'ಕ್ಲಿಪ್‌ಬೋರ್ಡ್‌ಗೆ ನಕಲಿಸಲಾಗಿದೆ. ಸಂತೋಷದಿಂದ ಅಂಟಿಸಿ!',
  /** "Copy to Clipboard" button text for copying version details from About-dialog */
  'about-dialog.version-info.copy-to-clipboard-button.text': 'ಕ್ಲಿಪ್‌ಬೋರ್ಡ್‌ಗೆ ನಕಲಿಸಿ',
  /** "Current version" header in version info dialog  */
  'about-dialog.version-info.current-version.header': 'ಪ್ರಸ್ತುತ ಆವೃತ್ತಿ',
  /** Deprecation warning in About-dialog: the running (or pinned) version is deprecated */
  'about-dialog.version-info.deprecated.current':
    'v{{version}} ಅನ್ನು ಅಸಮ್ಮತಿಸಲಾಗಿದೆ (deprecated) ಮತ್ತು ಇನ್ನು ಮುಂದೆ ಬಳಸಬಾರದು.',
  /** Deprecation warning in About-dialog: header */
  'about-dialog.version-info.deprecated.header': 'ಅಸಮ್ಮತಿಸಿದ ಆವೃತ್ತಿ',
  /** Deprecation warning in About-dialog: what to do when the studio is auto-updating but pinned to the deprecated version */
  'about-dialog.version-info.deprecated.next-step.pinned':
    'ಈ Studio ಅನ್ನು ಅಸಮ್ಮತಿಸಿದ ಆವೃತ್ತಿಗೆ ಪಿನ್ ಮಾಡಲಾಗಿದೆ. Manage ನಲ್ಲಿ ಬೇರೆ ಆವೃತ್ತಿಯನ್ನು ಆಯ್ಕೆಮಾಡಿ.',
  /** Deprecation warning in About-dialog: what to do when the studio is not auto-updating */
  'about-dialog.version-info.deprecated.next-step.upgrade':
    'sanity ಪ್ಯಾಕೇಜ್ ಅನ್ನು ಹೊಸ ಆವೃತ್ತಿಗೆ ಅಪ್‌ಡೇಟ್ ಮಾಡಿ ಮತ್ತು Studio ಅನ್ನು ಮರುನಿಯೋಜಿಸಿ.',
  /** Deprecation warning in About-dialog: link to the upgrade guide for studios that are not auto-updating */
  'about-dialog.version-info.deprecated.next-step.upgrade.learn-how': 'ಅಪ್‌ಡೇಟ್ ಮಾಡುವುದು ಹೇಗೆ ಎಂದು ತಿಳಿಯಿರಿ',
  /** Deprecation warning in About-dialog: the reason given when the version was deprecated */
  'about-dialog.version-info.deprecated.reason': 'ಕಾರಣ: {{reason}}',
  /** @deprecated "How to upgrade" link text */
  'about-dialog.version-info.how-to-upgrade': 'ಹೇಗೆ ನವೀಕರಿಸುವುದು',
  /** "Latest version" header in version info dialog */
  'about-dialog.version-info.latest-version.header': 'ಇತ್ತೀಚಿನ ಆವೃತ್ತಿ',
  /** Info text when auto updates is enabled and a new version is available */
  'about-dialog.version-info.new-auto-update-version-available': 'ಹೊಸ ಆವೃತ್ತಿ ಲಭ್ಯವಿದೆ',
  /** "New version" header in version info dialog - Note that this is not necessary a *higher* version compared to current:
   *  It's a new version configured for auto updates which in some cases could even be a version below current  */
  'about-dialog.version-info.new-version.text': 'ಹೊಸ ಆವೃತ್ತಿ',
  /** "Reload"-button when auto updates is enabled and a new version is available */
  'about-dialog.version-info.reload': 'ಮರುಲೋಡ್ ಮಾಡಿ',
  /** "Reload to update"-tooltip when auto updates is enabled and a new version is available */
  'about-dialog.version-info.reload-to-update': 'ನವೀಕರಣಕ್ಕಾಗಿ ಸ್ಟುಡಿಯೋವನ್ನು ಮರುಲೋಡ್ ಮಾಡಿ',
  /** "Deprecated" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.deprecated': 'ಅಸಮ್ಮತಿಸಲಾಗಿದೆ',
  /** "Development" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.development': 'ಅಭಿವೃದ್ಧಿ',
  /** "New version available" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.new-version-available': 'ಹೊಸ ಆವೃತ್ತಿ ಲಭ್ಯವಿದೆ',
  /** "Prerelease" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.prerelease': 'ಪ್ರಿರಿಲೀಸ್',
  /** "Up to date" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.up-to-date': 'ನವೀಕರಣಗೊಂಡಿದೆ',
  /** @deprecated "Up to date" status in About-dialog */
  'about-dialog.version-info.up-to-date': 'ನವೀಕರಣಗೊಂಡಿದೆ',
  /** "Upgrade"-button text */
  'about-dialog.version-info.update-button.text': 'ನವೀಕರಿಸಿ',
  /** "Upgrade"-button tooltip text */
  'about-dialog.version-info.update-button.tooltip': 'Sanity Studio ಅನ್ನು ಹೇಗೆ ನವೀಕರಿಸುವುದು ತಿಳಿಯಿರಿ',
  /** "User agent" header in About-dialog */
  'about-dialog.version-info.user-agent.header': 'ಬಳಕೆದಾರ ಏಜೆಂಟ್',
  /** "View on GitHub" link from version info dialog */
  'about-dialog.version-info.view-on-github': 'GitHub ನಲ್ಲಿ ನೋಡಿ',

  /** The text used in the tooltip shown in the dialog close button */
  'announcement.dialog.close': 'ಮುಚ್ಚಿ',
  /** Aria label to be used in the dialog close button */
  'announcement.dialog.close-label': 'ಸಂವಾದ ಮುಚ್ಚಿ',
  /**Text to be used in the tooltip in the button in the studio announcement card */
  'announcement.floating-button.dismiss': 'ಮುಚ್ಚಿ',
  /**Aria label to be used in the floating button in the studio announcement card, to dismiss the card */
  'announcement.floating-button.dismiss-label': 'ಪ್ರಕಟಣೆಗಳನ್ನು ತಿರಸ್ಕರಿಸಿ',
  /**Aria label to be used in the floating button in the studio announcement card */
  'announcement.floating-button.open-label': 'ಪ್ರಕಟಣೆಗಳನ್ನು ತೆರೆಯಿರಿ',

  /** Menu item for deleting the asset */
  'asset-source.asset-list.menu.delete': 'ಅಳಿಸು',
  /** Menu item for showing where a particular asset is used */
  'asset-source.asset-list.menu.show-usage': 'ಬಳಕೆಯನ್ನು ತೋರಿಸು',
  /** Header in usage dialog for file assets */
  'asset-source.asset-usage-dialog.header_file': 'ಫೈಲ್ ಬಳಸುವ ದಾಖಲೆಗಳು',
  /** Header in usage dialog for image assets */
  'asset-source.asset-usage-dialog.header_image': 'ಚಿತ್ರ ಬಳಸುವ ದಾಖಲೆಗಳು',
  /** Text shown in usage dialog when loading documents using the selected asset */
  'asset-source.asset-usage-dialog.loading': 'ಲೋಡ್ ಆಗುತ್ತಿದೆ…',
  /** Browse button text */
  'asset-source.browse-button.text': 'ಆಯ್ಕೆ ಮಾಡಿ',
  /** Text for cancel action in delete-asset dialog */
  'asset-source.delete-dialog.action.cancel': 'ರದ್ದುಮಾಡು',
  /** Text for "confirm delete" action in delete-asset dialog */
  'asset-source.delete-dialog.action.delete': 'ಅಳಿಸು',
  /** Dialog header for delete-asset dialog when deleting a file */
  'asset-source.delete-dialog.header_file': 'ಫೈಲ್ ಅಳಿಸು',
  /** Dialog header for delete-asset dialog when deleting an image */
  'asset-source.delete-dialog.header_image': 'ಚಿತ್ರ ಅಳಿಸು',
  /** Text shown in delete dialog when loading documents using the selected asset */
  'asset-source.delete-dialog.loading': 'ಲೋಡ್ ಆಗುತ್ತಿದೆ…',
  /** Message confirming to delete *named* file */
  'asset-source.delete-dialog.usage-list.confirm-delete-file_named':
    'ನೀವು ಫೈಲ್ <strong>{{filename}}}</strong> ಮತ್ತು ಅದರ ಮೆಟಾಡೇಟಾ ಅಳಿಸಲು ಹೊರಟಿದ್ದೀರಿ. ನೀವು ಖಚಿತರೇ?',
  /** Message confirming to delete *unnamed* file */
  'asset-source.delete-dialog.usage-list.confirm-delete-file_unnamed':
    'ನೀವು ಫೈಲ್ ಮತ್ತು ಅದರ ಮೆಟಾಡೇಟಾ ಅಳಿಸಲು ಹೊರಟಿದ್ದೀರಿ. ನೀವು ಖಚಿತರೇ?',
  /** Message confirming to delete *named* image */
  'asset-source.delete-dialog.usage-list.confirm-delete-image_named':
    'ನೀವು ಚಿತ್ರ <strong>{{filename}}</strong> ಮತ್ತು ಅದರ ಮೆಟಾಡೇಟಾ ಅಳಿಸಲು ಹೊರಟಿದ್ದೀರಿ. ನೀವು ಖಚಿತರೇ?',
  /** Message confirming to delete *unnamed* image */
  'asset-source.delete-dialog.usage-list.confirm-delete-image_unnamed':
    'ನೀವು ಚಿತ್ರ ಮತ್ತು ಅದರ ಮೆಟಾಡೇಟಾ ಅಳಿಸಲು ಹೊರಟಿದ್ದೀರಿ. ನೀವು ಖಚಿತರೇ?',
  /** Alt text showing on image preview in delete asset dialog  */
  'asset-source.delete-dialog.usage-list.image-preview-alt': 'ಚಿತ್ರದ ಮುನ್ನೋಟ',
  /** Warning message showing when *named* file can't be deleted because it is in use */
  'asset-source.delete-dialog.usage-list.warning-file-is-in-use_named':
    '{{filename}} ಅನ್ನು ಅಳಿಸಲಾಗದು ಏಕೆಂದರೆ ಅದು ಬಳಕೆಯಲ್ಲಿದೆ. ಈ ಫೈಲ್ ಅನ್ನು ಅಳಿಸಲು, ಮೊದಲು ಅದರ ಎಲ್ಲಾ ಬಳಕೆಗಳನ್ನು ತೆಗೆದುಹಾಕಬೇಕು.',
  /** Warning message showing when *unnamed* file can't be deleted because it is in use */
  'asset-source.delete-dialog.usage-list.warning-file-is-in-use_unnamed':
    'ಈ ಫೈಲ್ ಅನ್ನು ಅಳಿಸಲಾಗದು ಏಕೆಂದರೆ ಅದು ಬಳಕೆಯಲ್ಲಿದೆ. ಅದನ್ನು ಅಳಿಸಲು, ಮೊದಲು ಅದರ ಎಲ್ಲಾ ಬಳಕೆಗಳನ್ನು ತೆಗೆದುಹಾಕಬೇಕು.',
  /** Warning message showing when *named* image can't be deleted because it is in use */
  'asset-source.delete-dialog.usage-list.warning-image-is-in-use_named':
    '{{filename}} ಅನ್ನು ಅಳಿಸಲಾಗದು ಏಕೆಂದರೆ ಅದು ಬಳಕೆಯಲ್ಲಿದೆ. ಈ ಚಿತ್ರವನ್ನು ಅಳಿಸಲು, ಮೊದಲು ಅದರ ಎಲ್ಲಾ ಬಳಕೆಗಳನ್ನು ತೆಗೆದುಹಾಕಬೇಕು.',
  /** Warning message showing when *unnamed* image can't be deleted because it is in use */
  'asset-source.delete-dialog.usage-list.warning-image-is-in-use_unnamed':
    'ಈ ಚಿತ್ರವನ್ನು ಅಳಿಸಲಾಗದು ಏಕೆಂದರೆ ಅದು ಬಳಕೆಯಲ್ಲಿದೆ. ಅದನ್ನು ಅಳಿಸಲು, ಮೊದಲು ಅದರ ಎಲ್ಲಾ ಬಳಕೆಗಳನ್ನು ತೆಗೆದುಹಾಕಬೇಕು.',
  /** Text shown when the list of assets only include a specific set of types */
  'asset-source.dialog.accept-message':
    'ಅಂಗೀಕೃತ ಪ್ರಕಾರಗಳ ಆಸ್ತಿಗಳನ್ನು ಮಾತ್ರ ತೋರಿಸುತ್ತಿದೆ: <strong>{{acceptTypes}}</strong>',
  /** Select asset dialog cancel-button */
  'asset-source.dialog.button.cancel': 'ರದ್ದುಮಾಡಿ',
  /** Select asset dialog select-button */
  'asset-source.dialog.button.select': 'ಆರಿಸಿ',
  /** Fallback title of the select asset dialog for files, when the input provides none */
  'asset-source.dialog.default-title_file': 'ಫೈಲ್ ಆಯ್ಕೆಮಾಡಿ',
  /** Fallback title of the select asset dialog for images, when the input provides none */
  'asset-source.dialog.default-title_image': 'ಚಿತ್ರ ಆಯ್ಕೆಮಾಡಿ',
  /** Fallback title of the select asset dialog for videos, when the input provides none */
  'asset-source.dialog.default-title_video': 'ವೀಡಿಯೊ ಆಯ್ಕೆಮಾಡಿ',
  /** Keys shared between both image asset source and file asset source */
  /** Insert asset error */
  'asset-source.dialog.insert-asset-error': 'ಆಸ್ತಿ ಸೇರಿಸುವಲ್ಲಿ ದೋಷ. ಹೆಚ್ಚಿನ ಮಾಹಿತಿಗಾಗಿ ಕನ್ಸೋಲ್ ನೋಡಿ.',
  /** Toast title shown when the list of assets failed to load */
  'asset-source.dialog.load-error': 'ಆಸ್ತಿಗಳನ್ನು ಲೋಡ್ ಮಾಡಲು ವಿಫಲವಾಗಿದೆ',
  /** Select asset dialog load more items */
  'asset-source.dialog.load-more': 'ಹೆಚ್ಚು ಲೋಡ್ ಮಾಡಿ',
  /** Text shown when selecting a file but there's no files to select from
   * @deprecated no longer in use
   */
  'asset-source.dialog.no-assets_file': 'ಯಾವುದೇ ಫೈಲ್‌ಗಳಿಲ್ಲ',
  /** Text shown when selecting an image but there's no images to select from
   * @deprecated no longer in use
   */
  'asset-source.dialog.no-assets_image': 'ಯಾವುದೇ ಚಿತ್ರಗಳಿಲ್ಲ',
  'asset-source.file.asset-list.action.delete.disabled-cannot-delete-current-file':
    'ಪ್ರಸ್ತುತ ಆಯ್ಕೆ ಮಾಡಿದ ಫೈಲ್ ಅನ್ನು ಅಳಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ',
  'asset-source.file.asset-list.action.delete.text': 'ಅಳಿಸು',
  'asset-source.file.asset-list.action.delete.title': 'ಫೈಲ್ ಅಳಿಸು',
  'asset-source.file.asset-list.action.select-file.title': 'ಫೈಲ್ {{filename}} ಆಯ್ಕೆಮಾಡಿ',
  'asset-source.file.asset-list.action.show-usage.title': 'ಬಳಕೆ ತೋರಿಸು',
  'asset-source.file.asset-list.delete-failed': 'ಫೈಲ್ ಅನ್ನು ಅಳಿಸಲು ಸಾಧ್ಯವಾಗಿಲ್ಲ',
  'asset-source.file.asset-list.delete-successful': 'ಫೈಲ್ ಅನ್ನು ಅಳಿಸಲಾಗಿದೆ',
  'asset-source.file.asset-list.header.date-added': 'ಸೇರಿಸಿದ ದಿನಾಂಕ',
  /** File asset source */
  'asset-source.file.asset-list.header.filename': 'ಫೈಲ್ ಹೆಸರು',
  'asset-source.file.asset-list.header.size': 'ಗಾತ್ರ',
  'asset-source.file.asset-list.header.type': 'ಪ್ರಕಾರ',
  /** Text displayed on button or menu invoking the file asset source */
  'asset-source.file.title': 'ಅಪ್‌ಲೋಡ್ ಮಾಡಿದ ಫೈಲ್‌ಗಳು',
  'asset-source.image.asset-list.delete-failed': 'ಚಿತ್ರವನ್ನು ಅಳಿಸಲು ಸಾಧ್ಯವಾಗಿಲ್ಲ',
  /** Image asset source */
  'asset-source.image.asset-list.delete-successful': 'ಚಿತ್ರವನ್ನು ಅಳಿಸಲಾಗಿದೆ',
  /** Text displayed on button or menu invoking the image asset source */
  'asset-source.image.title': 'ಅಪ್‌ಲೋಡ್ ಮಾಡಿದ ಚಿತ್ರಗಳು',
  /** Built in asset source usage texts */
  'asset-source.usage-list.documents-using-file_named_one':
    'ಒಂದು ದಾಖಲೆಯು ಫೈಲ್ <code>{{filename}}</code> ಬಳಸುತ್ತಿದೆ',
  'asset-source.usage-list.documents-using-file_named_other':
    '{{count}} ದಾಖಲೆಗಳು ಫೈಲ್ <code>{{filename}}</code> ಬಳಸುತ್ತಿವೆ',
  /** Text shown in usage dialog for a file asset when there are zero, one or more documents using the *named* file **/
  'asset-source.usage-list.documents-using-file_named_zero':
    'ಯಾವುದೇ ದಾಖಲೆಗಳು ಫೈಲ್ <code>{{filename}}</code> ಬಳಸುತ್ತಿಲ್ಲ',
  'asset-source.usage-list.documents-using-file_unnamed_one': 'ಒಂದು ದಾಖಲೆಯು ಈ ಫೈಲ್ ಬಳಸುತ್ತಿದೆ',
  'asset-source.usage-list.documents-using-file_unnamed_other': '{{count}} ದಾಖಲೆಗಳು ಈ ಫೈಲ್ ಬಳಸುತ್ತಿವೆ',
  /** Text shown in usage dialog for a file asset when there are zero, one or more documents using the *unnamed* file **/
  'asset-source.usage-list.documents-using-file_unnamed_zero': 'ಯಾವುದೇ ದಾಖಲೆಗಳು ಈ ಫೈಲ್ ಬಳಸುತ್ತಿಲ್ಲ',
  'asset-source.usage-list.documents-using-image_named_one':
    'ಒಂದು ದಾಖಲೆಯು ಚಿತ್ರ <code>{{filename}}</code> ಬಳಸುತ್ತಿದೆ',
  'asset-source.usage-list.documents-using-image_named_other':
    '{{count}} ದಾಖಲೆಗಳು ಚಿತ್ರ <code>{{filename}}</code> ಬಳಸುತ್ತಿವೆ',
  /** Text shown in usage dialog for an image asset when there are zero, one or more documents using the *named* image **/
  'asset-source.usage-list.documents-using-image_named_zero':
    'ಯಾವುದೇ ದಾಖಲೆಗಳು ಚಿತ್ರ <code>{{filename}}</code> ಬಳಸುತ್ತಿಲ್ಲ',
  'asset-source.usage-list.documents-using-image_unnamed_one': 'ಒಂದು ದಾಖಲೆಯು ಈ ಚಿತ್ರವನ್ನು ಬಳಸುತ್ತಿದೆ',
  'asset-source.usage-list.documents-using-image_unnamed_other':
    '{{count}} ದಾಖಲೆಗಳು ಈ ಚಿತ್ರವನ್ನು ಬಳಸುತ್ತಿವೆ',
  /** Text shown in usage dialog for an image asset when there are zero, one or more documents using the *unnamed* image **/
  'asset-source.usage-list.documents-using-image_unnamed_zero': 'ಯಾವುದೇ ದಾಖಲೆಗಳು ಈ ಚಿತ್ರವನ್ನು ಬಳಸುತ್ತಿಲ್ಲ',

  /** Common (all) Asset Source texts. Note that all translation keys starting with 'asset-source.' is for the built in asset source. */
  'asset-sources.common.uploader.upload-failed.description': 'ಹೆಚ್ಚಿನ ಮಾಹಿತಿಗಾಗಿ ಕನ್ಸೋಲ್ ನೋಡಿ.',
  'asset-sources.common.uploader.upload-failed.title': 'ಅಪ್‌ಲೋಡ್ ವಿಫಲವಾಗಿದೆ',
  /** Warning shown when an uploaded file already exists in the selected asset source */
  'asset-sources.common.warning.file-already-exist.description':
    'ಈ ಮೂಲದಲ್ಲಿ ಕಂಡುಬಂದ ಅಸ್ತಿತ್ವದಲ್ಲಿರುವ ಫೈಲ್ ಅನ್ನು ಬಳಸಲಾಗುತ್ತಿದೆ.',
  'asset-sources.common.warning.file-already-exist.title': "ಫೈಲ್: '{{filename}}' ಈಗಾಗಲೇ ಅಸ್ತಿತ್ವದಲ್ಲಿದೆ",
  /** Menu Items for Dataset Asset Source (will be replaced with workspace name by default) */
  'asset-sources.dataset.file.title': 'ವರ್ಕ್‌ಸ್ಪೇಸ್ ಫೈಲ್‌ಗಳು',
  'asset-sources.dataset.image.title': 'ವರ್ಕ್‌ಸ್ಪೇಸ್ ಚಿತ್ರಗಳು',
  /** Accessible label for the button that closes a federated (workbench-brokered) asset source dialog */
  'asset-sources.federated.dialog.close-label': 'ಸಂವಾದವನ್ನು ಮುಚ್ಚಿ',
  /** Error message shown when a federated (workbench-brokered) asset source view fails to load */
  'asset-sources.federated.error.unavailable':
    'ಈ ಆಸ್ತಿ ಮೂಲವನ್ನು ಲೋಡ್ ಮಾಡಲು ವಿಫಲವಾಗಿದೆ. ಸಂವಾದವನ್ನು ಮುಚ್ಚಿ ಮತ್ತು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
  /** Error messages for the Media Library Asset Source  */
  'asset-sources.media-library.error.library-could-not-be-resolved':
    'ಈ ಯೋಜನೆಗಾಗಿ ಮೀಡಿಯಾ ಲೈಬ್ರರಿಯನ್ನು ಪರಿಹರಿಸಲು ಯತ್ನಿಸುವಾಗ ಏನೋ ತಪ್ಪಾಗಿದೆ.',
  /** Error message shown when no media library has been provisioned for the current organization */
  'asset-sources.media-library.error.no-media-library-provisioned':
    'ಈ ಸಂಸ್ಥೆಗೆ ಯಾವುದೇ ಮೀಡಿಯಾ ಗ್ರಂಥಾಲಯವನ್ನು ಒದಗಿಸಲಾಗಿಲ್ಲ.',
  /** Menu Items for Media Library Asset Source */
  'asset-sources.media-library.file.title': 'ಮೀಡಿಯಾ ಲೈಬ್ರರಿ',
  'asset-sources.media-library.image.title': 'ಮೀಡಿಯಾ ಲೈಬ್ರರಿ',
  /** Done button text */
  'asset-sources.media-library.open-in-source-dialog.button.done': 'ಮುಗಿದ',
  /** Select new asset button text with target title */
  'asset-sources.media-library.open-in-source-dialog.button.select-new-asset':
    '“{{targetTitle}}” ಗಾಗಿ ಹೊಸ ಆಸ್ತಿ ಆಯ್ಕೆಮಾಡಿ',
  'asset-sources.media-library.open-in-source-dialog.button.select-new-asset-fallback':
    'ಹೊಸ ಆಸ್ತಿ ಆಯ್ಕೆಮಾಡಿ',
  /** Title for the open in source dialog */
  'asset-sources.media-library.open-in-source-dialog.title': 'ಆಸ್ತಿ ಸಂಪಾದಿಸಿ',
  /** Fallback title of the Media Library select dialog for files, when the input provides none */
  'asset-sources.media-library.select-dialog.title_file': '{{targetTitle}} ಗಾಗಿ ಫೈಲ್ ಆಯ್ಕೆಮಾಡಲಾಗುತ್ತಿದೆ',
  /** Fallback title of the Media Library select dialog for images, when the input provides none */
  'asset-sources.media-library.select-dialog.title_image': '{{targetTitle}} ಗಾಗಿ ಚಿತ್ರ ಆಯ್ಕೆಮಾಡಲಾಗುತ್ತಿದೆ',
  /** Fallback title of the Media Library select dialog for videos, when the input provides none */
  'asset-sources.media-library.select-dialog.title_video': '{{targetTitle}} ಗಾಗಿ ವೀಡಿಯೊ ಆಯ್ಕೆಮಾಡಲಾಗುತ್ತಿದೆ',
  /** Title for the upload dialog (component mode) */
  'asset-sources.media-library.upload-dialog.title': 'Media Library ಗೆ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ',

  /** Banner shown on a document when the selected release has been archived */
  'banners.archived-release-banner.text': "'<strong>{{title}}</strong>' ರಿಲೀಸ್ ಅನ್ನು ಆರ್ಕೈವ್ ಮಾಡಲಾಗಿದೆ.",
  /** Label when a release has been deleted by a different user */
  'banners.deleted-bundle-banner.text': "'<strong>{{title}}</strong>' ಬಿಡುಗಡೆಯನ್ನು ಅಳಿಸಲಾಗಿದೆ.",

  /** Action message for navigating to next month */
  'calendar.action.go-to-next-month': 'ಮುಂದಿನ ತಿಂಗಳಿಗೆ ಹೋಗಿ',
  /** Action message for navigating to next year */
  'calendar.action.go-to-next-year': 'ಮುಂದಿನ ವರ್ಷಕ್ಕೆ ಹೋಗಿ',
  /** Action message for navigating to previous month */
  'calendar.action.go-to-previous-month': 'ಹಿಂದಿನ ತಿಂಗಳಿಗೆ ಹೋಗಿ',
  /** Action message for navigating to previous year */
  'calendar.action.go-to-previous-year': 'ಹಿಂದಿನ ವರ್ಷಕ್ಕೆ ಹೋಗಿ',
  'calendar.action.go-to-today': 'ಇಂದು',
  'calendar.action.go-to-today-aria-label': 'ಇಂದಿನ ದಿನಕ್ಕೆ ಹೋಗಿ',
  'calendar.action.go-to-tomorrow': 'ನಾಳೆ',
  'calendar.action.go-to-yesterday': 'ನಿನ್ನೆ',
  /** Label for switch that controls whether or not to include time in given timestamp */
  'calendar.action.include-time-label': 'ಸಮಯವನ್ನು ಸೇರಿಸಿ',
  /** Action message for selecting the time */
  'calendar.action.select-time': 'ಸಮಯ ಆರಿಸಿ',
  /** Action message for setting to the current time */
  'calendar.action.set-to-current-time': 'ಪ್ರಸ್ತುತ ಸಮಯಕ್ಕೆ ಹೊಂದಿಸಿ',
  /** Label for selecting an hour preset. Receives a `time` param as a string on hh:mm format and a `date` param as a Date instance denoting the preset date */
  'calendar.action.set-to-time-preset': '{{time}} ರಂದು {{date, datetime}}',
  /** Aria label for button to open date picker */
  'calendar.button.aria-label': 'ಕ್ಯಾಲೆಂಡರ್ ತೆರೆಯಿರಿ',
  /** Tooltip content for button to open datetime input */
  'calendar.button.tooltip-text': 'ದಿನಾಂಕ ಆಯ್ಕೆಮಾಡಿ',
  /** Error message displayed in calendar when entered date is not the correct format */
  'calendar.error.must-be-in-format': 'ಈ ರೂಪದಲ್ಲಿರಬೇಕು: {{exampleDate}}',
  /** Month name for April */
  'calendar.month-names.april': 'ಏಪ್ರಿಲ್',
  /** Month name for August */
  'calendar.month-names.august': 'ಆಗಸ್ಟ್',
  /** Month name for December */
  'calendar.month-names.december': 'ಡಿಸೆಂಬರ್',
  /** Month name for February */
  'calendar.month-names.february': 'ಫೆಬ್ರವರಿ',
  /** Month name for January */
  'calendar.month-names.january': 'ಜನವರಿ',
  /** Month name for July */
  'calendar.month-names.july': 'ಜುಲೈ',
  /** Month name for June */
  'calendar.month-names.june': 'ಜೂನ್',
  /** Month name for March */
  'calendar.month-names.march': 'ಮಾರ್ಚ್',
  /** Month name for May */
  'calendar.month-names.may': 'ಮೇ',
  /** Month name for November */
  'calendar.month-names.november': 'ನವೆಂಬರ್',
  /** Month name for October */
  'calendar.month-names.october': 'ಅಕ್ಟೋಬರ್',
  /** Month name for September */
  'calendar.month-names.september': 'ಸೆಪ್ಟೆಂಬರ್',
  /** Short weekday name for Friday */
  'calendar.weekday-names.short.friday': 'ಶುಕ್ರ',
  /** Short weekday name for Monday */
  'calendar.weekday-names.short.monday': 'ಸೋಮ',
  /** Short weekday name for Saturdayday */
  'calendar.weekday-names.short.saturday': 'ಶನಿ',
  /** Short weekday name for Sunday */
  'calendar.weekday-names.short.sunday': 'ಭಾನು',
  /** Short weekday name for Thursday */
  'calendar.weekday-names.short.thursday': 'ಗುರು',
  /** Short weekday name for Tuesday */
  'calendar.weekday-names.short.tuesday': 'ಮಂಗಳ',
  /** Short weekday name for Wednesday */
  'calendar.weekday-names.short.wednesday': 'ಬುಧ',

  /** Label for the close button label in Review Changes pane */
  'changes.action.close-label': 'ಪರಿಷ್ಕರಣೆಗಳ ವಿಮರ್ಶೆಯನ್ನು ಮುಚ್ಚಿ',
  /** Cancel label for revert button prompt action */
  'changes.action.revert-all-cancel': 'ರದ್ದುಗೊಳಿಸಿ',
  /** Revert all confirm label for revert button action - used on prompt button + review changes pane */
  'changes.action.revert-all-confirm': 'ಎಲ್ಲವನ್ನು ಹಿಂದಿರುಗಿಸಿ',
  /** Prompt for reverting all changes in document in Review Changes pane. Includes a count of changes. */
  'changes.action.revert-all-description': undefined, // 'Are you sure you want to revert all {{count}} changes?'
  /** Prompt for confirming revert change (singular) label for field change action */
  'changes.action.revert-changes-confirm-change_one': 'ಬದಲಾವಣೆಯನ್ನು ಹಿಂದಿರುಗಿಸಿ',
  /** Revert for confirming revert (plural) label for field change action */
  'changes.action.revert-changes-confirm-change_other': 'ಬದಲಾವಣೆಗಳನ್ನು ಹಿಂದಿರುಗಿಸಿ',
  /** Prompt for reverting changes for a field change */
  'changes.action.revert-changes-description': 'ನೀವು ಬದಲಾವಣೆಗಳನ್ನು ಹಿಂದಿರುಗಿಸಲು ಖಚಿತವಾಗಿದ್ದೀರಾ?',
  /** Prompt for reverting changes for a group change, eg multiple changes */
  'changes.action.revert-changes-description_one': 'ನೀವು ಬದಲಾವಣೆಯನ್ನು ಹಿಂದಿರುಗಿಸಲು ಖಚಿತವಾಗಿದ್ದೀರಾ?',
  /** Label for when the action of the change was to set something that was previously empty, eg a field was given a value, an array item was added, an asset was selected or similar */
  'changes.added-label': 'ಸೇರಿಸಲಾಗಿದೆ',
  /** Array diff: An item was added in a given position (`{{position}}`) */
  'changes.array.item-added-in-position': 'ಸ್ಥಾನ {{position}}ನಲ್ಲಿ ಸೇರಿಸಲಾಗಿದೆ',
  'changes.array.item-moved_down_one': '{{count}} ಸ್ಥಾನವನ್ನು ಕೆಳಗೆ ಸರಿಸಲಾಗಿದೆ',
  'changes.array.item-moved_down_other': '{{count}} ಸ್ಥಾನಗಳನ್ನು ಕೆಳಗೆ ಸರಿಸಲಾಗಿದೆ',
  /**
   * Array diff: An item was moved within the array.
   * Receives `{{count}}` representing number of positions it moved.
   * Context is the direction of the move, either `up` or `down`.
   */
  'changes.array.item-moved_up_one': '{{count}} ಸ್ಥಾನವನ್ನು ಮೇಲೆ ಸರಿಸಲಾಗಿದೆ',
  'changes.array.item-moved_up_other': '{{count}} ಸ್ಥಾನಗಳನ್ನು ಮೇಲೆ ಸರಿಸಲಾಗಿದೆ',
  /** Array diff: An item was removed from a given position (`{{position}}`) */
  'changes.array.item-removed-from-position': 'ಸ್ಥಾನ {{position}}ನಿಂದ ತೆಗೆದುಹಾಕಲಾಗಿದೆ',
  /** Accessibility label for the "change bar" shown when there are edits on a field-level */
  'changes.change-bar.aria-label': 'ಪರಿಷ್ಕರಣೆಗಳನ್ನು ಪರಿಶೀಲಿಸಿ',
  /** Label for when the action of the change was _not_ an add/remove, eg a text field changed value, an image was changed from one asset to another or similar */
  'changes.changed-label': 'ಬದಲಾಗಿದೆ',
  /** Label and text for tooltip that indicates the authors of the changes */
  'changes.changes-by-author': 'ಬದಲಾವಣೆಗಳು ಬರೆದವರಿಂದ',
  /** Additional text shown in development mode when a diff component crashes during rendering */
  'changes.error-boundary.developer-info': 'ಹೆಚ್ಚು ಮಾಹಿತಿಗಾಗಿ ಡೆವಲಪರ್ ಕನ್ಸೋಲ್ ಪರಿಶೀಲಿಸಿ',
  /** Text shown when a diff component crashes during rendering, triggering the error boundary */
  'changes.error-boundary.title': 'ಈ ಕ್ಷೇತ್ರದ ಬದಲಾವಣೆಗಳನ್ನು ರೆಂಡರ್ ಮಾಡುವಾಗ ದೋಷವೊಂದು ಉಂಟಾಗಿದೆ',
  'changes.error-description': 'ಈ ದಾಖಲೆಯ ಬದಲಾವಣೆಗಳನ್ನು ಲೋಡ್ ಮಾಡಲು ನಾವು ಅಸಮರ್ಥರಾಗಿದ್ದೇವೆ.',
  /** Error title when changes could not be loaded */
  'changes.error-title': 'ಏನೋ ತಪ್ಪಾಗಿದೆ',
  /** Error message shown when the value of a field is not the expected one */
  'changes.error.incorrect-type-message':
    'ಮೌಲ್ಯ ದೋಷ: ಮೌಲ್ಯವು "<code>{{actualType}}</code>" ಪ್ರಕಾರದಲ್ಲಿದೆ, "<code>{{expectedType}}</code>" ಪ್ರಕಾರದಲ್ಲಿರಬೇಕಿತ್ತು',
  /** File diff: Fallback title for the meta info section when there is no original filename to use  */
  'changes.file.meta-info-fallback-title': 'ಶೀರ್ಷಿಕೆ ಇಲ್ಲದ',
  /** The base-variant mark's tooltip, before the chips naming the base variant and the compared version: "Differs from [Default] [Draft]" */
  'changes.from-base-variant.differs-from': 'ಇದರಿಂದ ಭಿನ್ನವಾಗಿದೆ',
  /** The label displayed to indicate a document's value is different to its base variant. */
  'changes.from-base-variant.label': 'ಮೂಲ ವೇರಿಯಂಟ್‌ನಿಂದ ಬದಲಾಗಿದೆ',
  /** In the comparison view, the field mark's tooltip chip naming the version the field is compared with: "Differs from [Reference]" */
  'changes.from-reference.reference': 'ಉಲ್ಲೇಖ',
  /** Image diff: Text shown in tooltip when hovering hotspot that has changed in diff view */
  'changes.image.crop-changed': 'ಕ್ರಾಪ್ ಬದಲಾಗಿದೆ',
  /** Image diff: Text shown if the previous image asset was deleted (shouldn't theoretically happen) */
  'changes.image.deleted': 'ಚಿತ್ರ ಅಳಿಸಲಾಗಿದೆ',
  /** Image diff: Text shown if the image failed to be loaded when previewing it */
  'changes.image.error-loading-image': 'ಚಿತ್ರ ಲೋಡ್ ಮಾಡುವಲ್ಲಿ ದೋಷ',
  /** Image diff: Text shown in tooltip when hovering hotspot that has changed in diff view */
  'changes.image.hotspot-changed': 'ಹಾಟ್‌ಸ್ಪಾಟ್ ಬದಲಾಗಿದೆ',
  /** Image diff: Fallback title for the meta info section when there is no original filename to use  */
  'changes.image.meta-info-fallback-title': 'ಶೀರ್ಷಿಕೆ ಇಲ್ಲದ',
  /** Image diff: Text shown if no asset has been set for the field (but has metadata changes) */
  'changes.image.no-asset-set': 'ಚಿತ್ರ ಹೊಂದಿಸಲಾಗಿಲ್ಲ',
  /** Image diff: Text shown when the from/to state has/had no image */
  'changes.image.no-image-placeholder': '(ಚಿತ್ರವಿಲ್ಲ)',
  /** Label for the "from" value in the change inspector */
  'changes.inspector.from-label': 'ಇಂದ',
  /** Label for the "meta" (field path, action etc) information in the change inspector */
  'changes.inspector.meta-label': 'ಮೆಟಾ',
  /** Label for the "to" value in the change inspector */
  'changes.inspector.to-label': 'ಗೆ',
  /** Loading author of change in the differences tooltip in the review changes pane */
  'changes.loading-author': 'ಲೋಡ್ ಆಗುತ್ತಿದೆ…',
  /** Loading changes in Review Changes Pane */
  'changes.loading-changes': 'ಬದಲಾವಣೆಗಳನ್ನು ಲೋಡ್ ಮಾಡುತ್ತಿದೆ…',
  /** Error message shown when the document revision could not be found */
  'changes.missing-since-document-error':
    'ನೀವು ಹೋಲಿಸಲು ಯತ್ನಿಸುತ್ತಿರುವ ದಾಖಲೆಯ ಪರಿಷ್ಕರಣೆಯನ್ನು ನಾವು ಹುಡುಕಲು ಆಗಲಿಲ್ಲ ಗುರುತು: <code>{{revisionId}}</code>. <Break/> ಇದು ನಿಮ್ಮ ಯೋಜನೆಯ ಇತಿಹಾಸ ಉಳಿತಾಯ ನೀತಿಯಿಂದಾಗಿರಬಹುದು. <Break/> ದಯವಿಟ್ಟು ಬೇರೆ <strong>ಫ್ರಮ್</strong> ಎಂಟ್ರಿಯನ್ನು ಆಯ್ಕೆಮಾಡಿ.',
  /** No Changes description in the Review Changes pane */
  'changes.no-changes-description':
    'ದಾಖಲೆಯನ್ನು ಸಂಪಾದಿಸಿ ಅಥವಾ ಟೈಮ್‌ಲೈನ್‌ನಲ್ಲಿ ಹಳೆಯ ಆವೃತ್ತಿಯನ್ನು ಆರಿಸಿ ಈ ಪ್ಯಾನೆಲ್‌ನಲ್ಲಿ ಬದಲಾವಣೆಗಳ ಪಟ್ಟಿ ಕಾಣಿಸಲು.',
  /** No Changes title in the Review Changes pane */
  'changes.no-changes-title': 'ಯಾವುದೇ ಬದಲಾವಣೆಗಳಿಲ್ಲ',
  'changes.not-selectable': 'ಈ ಘಟನೆಯನ್ನು ಆರಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ',
  /** Portable Text diff: An annotation was added */
  'changes.portable-text.annotation_added': 'ಅನ್ನೋಟೇಶನ್ ಸೇರಿಸಲಾಗಿದೆ',
  /** Portable Text diff: An annotation was changed */
  'changes.portable-text.annotation_changed': 'ಅನ್ನೋಟೇಶನ್ ಬದಲಾಗಿದೆ',
  /** Portable Text diff: An annotation was removed */
  'changes.portable-text.annotation_removed': 'ಅನ್ನೋಟೇಶನ್ ತೆಗೆದುಹಾಕಲಾಗಿದೆ',
  /** Portable Text diff: An annotation was left unchanged */
  'changes.portable-text.annotation_unchanged': 'ಅನ್ನೋಟೇಶನ್ ಬದಲಾಗಿಲ್ಲ',
  /** Portable Text diff: A block changed from one style to another (eg `normal` to `h1` or similar) */
  'changes.portable-text.block-style-changed':
    'ಬ್ಲಾಕ್ ಶೈಲಿಯನ್ನು "{{fromStyle}}" ಇಂದ "{{toStyle}}" ಗೆ ಬದಲಾಗಿದೆ',
  /** Portable Text diff: Change formatting of text (setting/unsetting marks, eg bold/italic etc) */
  'changes.portable-text.changed-formatting': 'ಬದಲಾವಣೆಯಾದ ಸ್ವರೂಪಣೆ',
  /** Portable Text diff: An empty inline object is part of a change */
  'changes.portable-text.empty-inline-object': 'ಖಾಲಿ {{inlineObjectType}}',
  /** Portable Text diff: An empty object is the result of adding/removing an annotation */
  'changes.portable-text.empty-object-annotation': 'ಖಾಲಿ {{annotationType}}',
  /** Portable Text diff: Added a block containing no text (eg empty block) */
  'changes.portable-text.empty-text_added': 'ಖಾಲಿ ಪಠ್ಯ ಸೇರಿಸಲಾಗಿದೆ',
  /** Portable Text diff: Changed a block that contained no text (eg empty block) */
  'changes.portable-text.empty-text_changed': 'ಖಾಲಿ ಪಠ್ಯ ಬದಲಾಗಿದೆ',
  /** Portable Text diff: Removed a block containing no text (eg empty block) */
  'changes.portable-text.empty-text_removed': 'ಖಾಲಿ ಪಠ್ಯ ತೆಗೆದುಹಾಕಲಾಗಿದೆ',
  /** Portable Text diff: An inline object was added */
  'changes.portable-text.inline-object_added': 'ಇನ್‌ಲೈನ್ ವಸ್ತು ಸೇರಿಸಲಾಗಿದೆ',
  /** Portable Text diff: An inline object was changed */
  'changes.portable-text.inline-object_changed': 'ಇನ್‌ಲೈನ್ ವಸ್ತು ಬದಲಾಗಿದೆ',
  /** Portable Text diff: An inline object was removed */
  'changes.portable-text.inline-object_removed': 'ಇನ್‌ಲೈನ್ ವಸ್ತು ತೆಗೆದುಹಾಕಲಾಗಿದೆ',
  /** Portable Text diff: An inline object was left unchanged */
  'changes.portable-text.inline-object_unchanged': 'ಬದಲಾವಣೆಯಾಗದ ಇನ್‌ಲೈನ್ ವಸ್ತು',
  /** Portable Text diff: Added a chunk of text */
  'changes.portable-text.text_added': 'ಪಠ್ಯ ಸೇರಿಸಲಾಗಿದೆ',
  /** Portable Text diff: Removed a chunk of text */
  'changes.portable-text.text_removed': 'ಪಠ್ಯ ತೆಗೆದುಹಾಕಲಾಗಿದೆ',
  /** Portable Text diff: Annotation has an unknown schema type */
  'changes.portable-text.unknown-annotation-schema-type': 'ಅಜ್ಞಾತ ಸ್ಕೀಮಾ ಪ್ರಕಾರ',
  /** Portable Text diff: Inline object has an unknown schema type */
  'changes.portable-text.unknown-inline-object-schema-type': 'ಅಜ್ಞಾತ ಸ್ಕೀಮಾ ಪ್ರಕಾರ',
  /** Label for when the action of the change was a removal, eg a field was cleared, an array item was removed, an asset was deselected or similar */
  'changes.removed-label': 'ತೆಗೆದುಹಾಕಲಾಗಿದೆ',
  /** Same Revision Selected description in the Review Changes pane */
  'changes.same-revision-selected-description':
    'ನೀವು ಅದೇ <strong>ಫ್ರಮ್</strong> ಮತ್ತು <strong>ಟು</strong> ಪರಿಷ್ಕರಣೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿದ್ದೀರಿ, ದಯವಿಟ್ಟು ವಿವಿಧ ಪರಿಷ್ಕರಣೆಗಳನ್ನು ಆಯ್ಕೆಮಾಡಿ ಅವುಗಳ ನಡುವಿನ ಬದಲಾವಣೆಗಳನ್ನು ಹೋಲಿಸಿ.',
  /** Same Revision Selected title in the Review Changes pane */
  'changes.same-revision-selected-title': 'ಅದೇ ಪರಿಷ್ಕರಣೆ ಆಯ್ಕೆಮಾಡಲಾಗಿದೆ',
  /** Title for the Review Changes pane */
  'changes.title': 'ಪರಿಷ್ಕರಣೆಗಳನ್ನು ಪರಿಶೀಲಿಸಿ',
  /** Shown above raw JSON diff for document fields that are not defined in the schema */
  'changes.unknown-schema-field.description':
    'ಈ ಕ್ಷೇತ್ರವು schema ನಲ್ಲಿ ವ್ಯಾಖ್ಯಾನಿಸಲಾಗಿಲ್ಲ. ಮೌಲ್ಯಗಳನ್ನು JSON ಆಗಿ ತೋರಿಸಲಾಗುತ್ತದೆ.',
  /**The title that will be shown in the badge inside the events when the item is a draft */
  'changes.versions.draft': 'ಮುಸದ್ದಿ',

  /** --- Common components --- */
  /** Tooltip text for context menu buttons */
  'common.context-menu-button.tooltip': 'ಹೆಚ್ಚು ತೋರಿಸಿ',
  /** Default text for dialog cancel button */
  'common.dialog.cancel-button.text': 'ರದ್ದುಮಾಡಿ',
  /** Default text for dialog confirm button */
  'common.dialog.confirm-button.text': 'ದೃಢೀಕರಿಸಿ',
  /** Default text in shared error text */
  'common.error': 'ದೋಷ',
  /** Default text in shared loader text / spinner lockup */
  'common.loading': 'ಲೋಡಿಂಗ್',
  /** The description of the reconnecting toast, explaining why documents can't be edited */
  'common.reconnecting.toast.description': 'ಸಂಪರ್ಕ ಮರುಸ್ಥಾಪನೆಯಾಗುವವರೆಗೆ ಡಾಕ್ಯುಮೆಂಟ್‌ಗಳು ಓದಲು-ಮಾತ್ರ.',
  /** The title of the reconnecting toast */
  'common.reconnecting.toast.title': 'ಸಂಪರ್ಕಿಸಲು ಯತ್ನಿಸುತ್ತಿದ್ದೇನೆ…',

  /** Tooltip when a variant has more than one condition that is not in the configured list. */
  'conditions.mismatch.multiple':
    'ಈ ವೇರಿಯಂಟ್ ಇನ್ನು ಮುಂದೆ ಕಾನ್ಫಿಗರ್ ಆಗಿಲ್ಲದ ಷರತ್ತುಗಳನ್ನು ಬಳಸುತ್ತದೆ. ಸರಿಪಡಿಸಲು ವೇರಿಯಂಟ್ ಅನ್ನು ಸಂಪಾದಿಸಿ.',
  /** Tooltip when a stored condition key is not in the configured list. */
  'conditions.mismatch.unknown-key':
    '"{{key}}" ಷರತ್ತು ಕಾನ್ಫಿಗರ್ ಮಾಡಿದ ಪಟ್ಟಿಯಲ್ಲಿ ಇಲ್ಲ. ಸರಿಪಡಿಸಲು ವೇರಿಯಂಟ್ ಅನ್ನು ಸಂಪಾದಿಸಿ.',
  /** Tooltip when a stored condition value is not in the configured list for that key. */
  'conditions.mismatch.unknown-value':
    '"{{value}}" ಮೌಲ್ಯವು "{{key}}" ಗೆ ಮಾನ್ಯವಾಗಿಲ್ಲ. ಸರಿಪಡಿಸಲು ವೇರಿಯಂಟ್ ಅನ್ನು ಸಂಪಾದಿಸಿ.',

  /** --- Configuration issues --- */
  /** Default label text on configuration issues button */
  'configuration-issues.button.label': 'ಸಂರಚನಾ ಸಮಸ್ಯೆಗಳು',
  /** Tooltip displayed on configuration issues button */
  'configuration-issues.button.tooltip': 'ಸಂರಚನಾ ಸಮಸ್ಯೆಗಳು ಕಂಡುಬಂದಿವೆ',

  /** The name of Content Agent, the product. */
  'content-agent': 'Content Agent',

  /** --- Content Variants open beta feedback --- */
  /** The label and tooltip for the icons that open the Content Variants feedback dialog */
  'content-variants.feedback.action': 'Sanity ಗೆ ಪ್ರತಿಕ್ರಿಯೆ ಕಳುಹಿಸಿ',
  /** The question in the Content Variants feedback dialog that asks how easy the feature is to use */
  'content-variants.feedback.sentiment-label':
    'ಡಾಕ್ಯುಮೆಂಟ್ ಆವೃತ್ತಿಗಳು ಮತ್ತು ವೇರಿಯಂಟ್‌ಗಳನ್ನು ರಚಿಸಲು ಮತ್ತು ನಿರ್ವಹಿಸಲು ಎಷ್ಟು ಸುಲಭ ಅಥವಾ ಕಷ್ಟ?',
  /** The title of the Content Variants feedback dialog */
  'content-variants.feedback.title': 'ಆವೃತ್ತಿಗಳು ಮತ್ತು ವೇರಿಯಂಟ್‌ಗಳ ಬಗ್ಗೆ Sanity ಜೊತೆಗೆ ಪ್ರತಿಕ್ರಿಯೆ ಹಂಚಿಕೊಳ್ಳಿ',

  /** The fallback title for an ordering menu item if no localized titles are provided. */
  'default-menu-item.fallback-title': '{{title}} ಪ್ರಕಾರ ವಿಂಗಡಿಸಿ',

  /** Title for the default ordering/SortOrder if no orderings are provided and the caption field is found */
  'default-orderings.caption': 'ಶೀರ್ಷಿಕೆ ಪ್ರಕಾರ ವಿಂಗಡಿಸಿ',
  /** Title for the default ordering/SortOrder if no orderings are provided and the description field is found */
  'default-orderings.description': 'ವಿವರಣೆ ಪ್ರಕಾರ ವಿಂಗಡಿಸಿ',
  /** Title for the default ordering/SortOrder if no orderings are provided and the header field is found */
  'default-orderings.header': 'ಹೆಡರ್ ಪ್ರಕಾರ ವಿಂಗಡಿಸಿ',
  /** Title for the default ordering/SortOrder if no orderings are provided and the heading field is found */
  'default-orderings.heading': 'ಶೀರ್ಷಿಕೆಯ ಪ್ರಕಾರ ವಿಂಗಡಿಸಿ',
  /** Title for the default ordering/SortOrder if no orderings are provided and the label field is found */
  'default-orderings.label': 'ಲೇಬಲ್ ಪ್ರಕಾರ ವಿಂಗಡಿಸಿ',
  /** Title for the default ordering/SortOrder if no orderings are provided and the name field is found */
  'default-orderings.name': 'ಹೆಸರು ಪ್ರಕಾರ ವಿಂಗಡಿಸಿ',
  /** Title for the default ordering/SortOrder if no orderings are provided and the title field is found */
  'default-orderings.title': 'ಶೀರ್ಷಿಕೆ ಪ್ರಕಾರ ವಿಂಗಡಿಸಿ',

  /** Toast shown when the command that registers a self-hosted studio is copied */
  'deploy-studio-command.copied': 'ಕಮಾಂಡ್ ನಕಲಿಸಲಾಗಿದೆ',
  /** Button that copies the command that registers a self-hosted studio */
  'deploy-studio-command.copy': 'ಕಮಾಂಡ್ ನಕಲಿಸಿ',
  /** Toast shown when the command that registers a self-hosted studio fails to copy */
  'deploy-studio-command.copy-failed': 'ಕಮಾಂಡ್ ನಕಲಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ',
  /** Description of the toast shown when the command that registers a self-hosted studio fails to copy */
  'deploy-studio-command.copy-failed.description': 'ಕಮಾಂಡ್ ಅನ್ನು ಆಯ್ಕೆಮಾಡಿ ಮತ್ತು ನೀವೇ ನಕಲಿಸಿ.',

  /** Menu item that opens Studio diagnostics */
  'diagnostics.menu-item': 'ಡಯಾಗ್ನೋಸ್ಟಿಕ್ಸ್',

  /** Label for action that closes divergence inspector */
  'divergence.action.close.label': 'ಮುಚ್ಚಿರಿ',
  /** Label for action that marks divergence as resolved */
  'divergence.action.markResolved.label': 'ನಿರ್ಲಕ್ಷಿಸಿ',
  /** Label for action that moves inspector to the next divergence in the document */
  'divergence.action.next.label': 'ಮುಂದೆ',
  /** Label for action that moves inspector to the previous divergence in the document */
  'divergence.action.previous.label': 'ಹಿಂದೆ',
  /** Label for action that replaces the node's value in the current version with its latest value in the upstream version */
  'divergence.action.takeFromUpstream.label': 'ಬೇಸ್‌ನಿಂದ ನಕಲಿಸಿ',
  /** Verb to describe the node's value changed */
  'divergence.effect.changed': 'ಬದಲಾಯಿಸಲಾಗಿದೆ',
  /** Summary of the change that occurred */
  'divergence.effect.summary': '{{versionName}} ಆವೃತ್ತಿಯಲ್ಲಿ {{title}} {{effect}}',
  /** Description of the position of the current divergence being inspected, compared to the total count of divergences */
  'divergence.pagination': undefined, // '{{position}} of {{count}}'
  /** Label for divergence in a single node */
  'divergence.unresolved-divergence_one': '{{versionName}} ಆವೃತ್ತಿಯಲ್ಲಿ ಪರಿಹರಿಸದ ಬದಲಾವಣೆ',
  /** Label for divergences in multiple nodes */
  'divergence.unresolved-divergence_other': '{{versionName}} ಆವೃತ್ತಿಯಲ್ಲಿ {{count}} ಪರಿಹರಿಸದ ಬದಲಾವಣೆಗಳು',

  /** --- Document inventory --- */
  /** The label for the button that opens the document group inventory */
  'document-group-inventory.action.manage-versions': 'ಆವೃತ್ತಿಗಳನ್ನು ನಿರ್ವಹಿಸಿ',
  /**
   * The label used in the feedback dialog asking how easy the document group inventory is to use
   * @deprecated no longer in use
   */
  'document-group-inventory.feedback.sentiment-label':
    'ಹೊಸ ಆವೃತ್ತಿ inventory ಬಳಸಲು ಎಷ್ಟು ಸುಲಭ ಅಥವಾ ಕಷ್ಟ?',
  /** The question in the version inventory's feedback dialog in a studio without Content Variants */
  'document-group-inventory.feedback.versions-sentiment-label':
    'ಡಾಕ್ಯುಮೆಂಟ್ ಆವೃತ್ತಿಗಳನ್ನು ರಚಿಸಲು ಮತ್ತು ನಿರ್ವಹಿಸಲು ಎಷ್ಟು ಸುಲಭ ಅಥವಾ ಕಷ್ಟ?',
  /** The title of the version inventory's feedback dialog in a studio without Content Variants */
  'document-group-inventory.feedback.versions-title': 'ಆವೃತ್ತಿಗಳ ಬಗ್ಗೆ Sanity ಜೊತೆಗೆ ಪ್ರತಿಕ್ರಿಯೆ ಹಂಚಿಕೊಳ್ಳಿ',
  /** The label for the input that filters the variants in the document group inventory */
  'document-group-inventory.filter-string.label': '{{subject}} ಫಿಲ್ಟರ್ ಮಾಡಿ',
  /** The title of the document group inventory panel, in its header */
  'document-group-inventory.panel-title': 'ಡಾಕ್ಯುಮೆಂಟ್ ಪಟ್ಟಿ',
  /** The document inventory title (singular) */
  'document-group-inventory.title': undefined, // '{{count}} {{subject}}'
  /** The document inventory title (plural) */
  'document-group-inventory.title_one': '{{count}} {{subject}}',
  /** The document inventory title (plural) */
  'document-group-inventory.title_other': '{{count}} {{subject}}',
  /** The label text that indicates an item in the document group inventory is currently being viewed */
  'document-group-inventory.viewing-item-label': 'ವೀಕ್ಷಿಸಲಾಗುತ್ತಿದೆ',

  /** --- Document group --- */
  /** The label given to a document group's base variant */
  'document-group.base-variant': 'ಎಲ್ಲಾ ಬಳಕೆದಾರರು (ಡೀಫಾಲ್ಟ್)',
  /** The button in the inventory's action bar that clears the selection */
  'document-group.clear-selection': 'ತೆರವುಗೊಳಿಸಿ',
  /** The text of the actions that open the variant creation form and confirm the creation */
  'document-group.create-variant': 'ರೂಪಾಂತರ ರಚಿಸಿ',
  /**
   * Describes the variant creation form's picker for the version the new variant starts from
   * @deprecated no longer in use
   */
  'document-group.create-variant.base-description': 'ಇದು ಯಾವುದರಿಂದ ಪ್ರಾರಂಭವಾಗುತ್ತದೆ',
  /**
   * The label of the variant creation form's picker for the version the new variant starts from
   * @deprecated no longer in use
   */
  'document-group.create-variant.base-label': 'ಡಾಕ್ಯುಮೆಂಟ್',
  /** An option of the variant creation form's picker for the version to start from, while Content Variants is switched on: the version's variant and the draft, release or published bundle it is in */
  'document-group.create-variant.base-option': '{{variantName}} · {{bundleName}}',
  /**
   * The default option of the variant creation form's picker for the version to start from, listed first: the version nearest to the picked variant and target, resolved when the version is created
   * @deprecated no longer in use
   */
  'document-group.create-variant.base-option-nearest': 'ಹತ್ತಿರದ ಆವೃತ್ತಿ',
  /** The text of the button that closes the variant creation form without creating anything */
  'document-group.create-variant.cancel-button.text': 'ರದ್ದುಮಾಡಿ',
  /**
   * The text of the button that creates the variant picked in the variant creation form
   * @deprecated no longer in use: the form's confirm button reads `document-group.create-variant`
   */
  'document-group.create-variant.confirm': 'ವೇರಿಯಂಟ್ ರಚಿಸಿ',
  /** The header of the variant creation form. `<DocumentTitle/>` is the title of the document the variant is created for */
  'document-group.create-variant.description': '<DocumentTitle/> ನ ಹೊಸ ವೇರಿಯಂಟ್',
  /** Placeholder of the filter input in the variant creation form's pickers */
  'document-group.create-variant.filter-placeholder': 'ಹುಡುಕಿ…',
  /** The tooltip of the info button after the "Start from" title in the variant creation form: what the new version copies */
  'document-group.create-variant.form.base-info':
    'ನಕಲಿಸಲು ಒಂದು ಆವೃತ್ತಿಯನ್ನು ಆಯ್ಕೆಮಾಡಿ, ನಂತರ ಭಿನ್ನವಾಗಿರಬೇಕಾದದ್ದನ್ನು ಮಾತ್ರ ಬದಲಾಯಿಸಿ',
  /** The accessible name of the info button after the "Start from" title in the variant creation form */
  'document-group.create-variant.form.base-info-label': '“ಇಲ್ಲಿಂದ ಪ್ರಾರಂಭಿಸಿ” ಬಗ್ಗೆ',
  /** The title of the variant creation form's picker for the version the new variant starts from */
  'document-group.create-variant.form.base-label': 'ಇಲ್ಲಿಂದ ಪ್ರಾರಂಭಿಸಿ',
  /** The second line of the Drafts row in the variant creation form's "Add to" picker when the picked variant already has a draft, so Drafts cannot be picked */
  'document-group.create-variant.form.drafts-taken': 'ಈಗಾಗಲೇ ಡ್ರಾಫ್ಟ್ ಇದೆ',
  /** The second line of the Published row in the variant creation form's "Add to" picker (a workspace with drafts off) when the picked variant is already published, so Published cannot be picked */
  'document-group.create-variant.form.published-taken': 'ಈಗಾಗಲೇ ಪ್ರಕಟಿಸಲಾಗಿದೆ',
  /** The hint of the variant creation form's picker for the draft or release, shown while nothing is picked */
  'document-group.create-variant.form.target-hint': 'ಇದು ಎಲ್ಲಿಗೆ ಹೋಗಬೇಕು ಎಂಬುದನ್ನು ಆಯ್ಕೆಮಾಡಿ',
  /** The tooltip of the info button after the "Add to" title in the variant creation form: where the new version goes and when it is published */
  'document-group.create-variant.form.target-info': 'ಈ ಆವೃತ್ತಿ ಸೇರುವ ಡ್ರಾಫ್ಟ್ ಅಥವಾ ರಿಲೀಸ್',
  /** The accessible name of the info button after the "Add to" title in the variant creation form */
  'document-group.create-variant.form.target-info-label': '“ಇದಕ್ಕೆ ಸೇರಿಸಿ” ಬಗ್ಗೆ',
  /** The tooltip of the info button after the "Add to" title in a studio with content releases off */
  'document-group.create-variant.form.target-info-no-releases': 'ಈ ಆವೃತ್ತಿ ಸೇರುವ ಡ್ರಾಫ್ಟ್',
  /** The tooltip of the info button after the "Add to" title in a studio with drafts off, where the new version is published */
  'document-group.create-variant.form.target-info-published': 'ಪ್ರಕಟಿತ, ಅಥವಾ ಈ ಆವೃತ್ತಿ ಸೇರುವ ರಿಲೀಸ್',
  /** The tooltip of the info button after the "Add to" title in a studio with drafts and content releases off */
  'document-group.create-variant.form.target-info-published-no-releases': 'ಈ ಆವೃತ್ತಿಯನ್ನು ಪ್ರಕಟಿಸಲಾಗಿದೆ',
  /** The title of the variant creation form's picker for the draft or release to create the variant in */
  'document-group.create-variant.form.target-label': 'ಇದಕ್ಕೆ ಸೇರಿಸಿ',
  /** The hint of the variant creation form's picker for the variant definition, shown while nothing is picked */
  'document-group.create-variant.form.variant-hint': 'ಯಾರು ನೋಡಬೇಕು ಎಂದು ಆಯ್ಕೆಮಾಡಿ',
  /** The tooltip of the info button after the "Variant" title in the variant creation form: who sees the new version */
  'document-group.create-variant.form.variant-info': 'ಈ ಆವೃತ್ತಿ ಯಾವ ಪ್ರೇಕ್ಷಕರಿಗಾಗಿ ಎಂಬುದು',
  /** The accessible name of the info button after the "Variant" title in the variant creation form */
  'document-group.create-variant.form.variant-info-label': 'Variant ಕುರಿತು',
  /**
   * Describes the variant creation form's picker for the draft or release to create the variant in
   * @deprecated no longer in use
   */
  'document-group.create-variant.target-description': 'ಇದು ಎಲ್ಲಿರುತ್ತದೆ',
  /**
   * The label of the variant creation form's picker for the draft or release to create the variant in
   * @deprecated no longer in use
   */
  'document-group.create-variant.target-label': 'ಗುರಿ',
  /**
   * Describes the variant creation form's picker for the variant definition to create
   * @deprecated no longer in use
   */
  'document-group.create-variant.variant-description': 'ಈ ವೇರಿಯಂಟ್ ಅನ್ನು ಯಾರು ನೋಡುತ್ತಾರೆ',
  /** The label of the variant creation form's picker for the variant definition to create */
  'document-group.create-variant.variant-label': 'ವೇರಿಯಂಟ್',
  /** The text in the "Cancel" button in the confirm delete dialog that cancels the action */
  'document-group.delete.cancel-button.text': 'ರದ್ದುಮಾಡಿ',
  /** Used in `document-group.delete.cdr-summary.title` */
  'document-group.delete.cdr-summary.document-count_one': '1 ದಾಖಲೆ',
  /** Used in `document-group.delete.cdr-summary.title` */
  'document-group.delete.cdr-summary.document-count_other': '{{count}} ದಾಖಲೆಗಳು',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'document-group.delete.cdr-summary.subtitle_one': 'Dataset: {{datasets}}',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'document-group.delete.cdr-summary.subtitle_other': 'Datasets: {{datasets}}',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'document-group.delete.cdr-summary.subtitle_unavailable_one': 'ಲಭ್ಯವಿಲ್ಲದ dataset',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'document-group.delete.cdr-summary.subtitle_unavailable_other': 'ಲಭ್ಯವಿಲ್ಲದ datasets',
  /** The text that appears in the title `<summary>` that includes the list of CDRs (singular) */
  'document-group.delete.cdr-summary.title_one': 'ಮತ್ತೊಂದು dataset ನಲ್ಲಿ {{documentCount}}',
  /** The text that appears in the title `<summary>` that includes the list of CDRs (plural) */
  'document-group.delete.cdr-summary.title_other': '{{count}} datasets ನಲ್ಲಿ {{documentCount}}',
  /** Appears when hovering over the copy button to copy */
  'document-group.delete.cdr-table.copy-id-button.tooltip': 'ID ಅನ್ನು clipboard ಗೆ ನಕಲಿಸಿ',
  /** The header for the dataset column in the list of cross-dataset references found */
  'document-group.delete.cdr-table.dataset.label': 'Dataset',
  /** The header for the document ID column in the list of cross-dataset references found */
  'document-group.delete.cdr-table.document-id.label': 'ದಾಖಲೆ ID',
  /** The toast title when the copy button has been clicked but copying failed */
  'document-group.delete.cdr-table.id-copied-toast.title-failed': 'ದಾಖಲೆ ID ನಕಲಿಸಲು ವಿಫಲವಾಯಿತು',
  /** The header for the project ID column in the list of cross-dataset references found */
  'document-group.delete.cdr-table.project-id.label': 'ಯೋಜನೆ ID',
  /** The label given to the delete action */
  'document-group.delete.confirm-button.text': 'ಅಳಿಸಿ',
  /** The message shown after deletion fails */
  'document-group.delete.error.message':
    'ಈ ದಾಖಲೆಯನ್ನು ಅಳಿಸಲು ಪ್ರಯತ್ನಿಸುವಾಗ ದೋಷ ಸಂಭವಿಸಿದೆ. ಇದು ಸಾಮಾನ್ಯವಾಗಿ ಇತರ ದಾಖಲೆಗಳು ಇದನ್ನು ಉಲ್ಲೇಖಿಸುತ್ತಿವೆ ಎಂದು ಅರ್ಥ.',
  /** Shown if there are references to other documents but the user does not have the permission to see the relevant document IDs */
  'document-group.delete.other-reference-count.title_one': '1 ಇತರ ಉಲ್ಲೇಖ ತೋರಿಸಲಾಗಿಲ್ಲ',
  /** Shown if there are references to other documents but the user does not have the permission to see the relevant document IDs */
  'document-group.delete.other-reference-count.title_other': '{{count}} ಇತರ ಉಲ್ಲೇಖಗಳು ತೋರಿಸಲಾಗಿಲ್ಲ',
  /** Text in the tooltip of this component if hovering over the info icon */
  'document-group.delete.other-reference-count.tooltip':
    'ಸಂಬಂಧಿತ datasets ಗಾಗಿ ಪ್ರವೇಶ ಟೋಕನ್ ಕಾಣೆಯಾಗಿರುವ ಕಾರಣ ಈ ಉಲ್ಲೇಖಗಳ ಮೆಟಾಡೇಟಾವನ್ನು ನಾವು ಪ್ರದರ್ಶಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ.',
  /** Appears when unable to render a document preview in the referring document list */
  'document-group.delete.preview-item.preview-unavailable.subtitle': 'ID: {{documentId}}',
  /** Appears when unable to render a document preview in the referring document list */
  'document-group.delete.preview-item.preview-unavailable.title': 'ಪೂರ್ವವೀಕ್ಷಣೆ ಲಭ್ಯವಿಲ್ಲ',
  /** Tells the user the count of how many other referring documents there are before listing them. (singular) */
  'document-group.delete.referring-document-count.text_one':
    '1 ದಾಖಲೆಯು "<DocumentTitle/>" ಅನ್ನು ಉಲ್ಲೇಖಿಸುತ್ತದೆ',
  /** Tells the user the count of how many other referring documents there are before listing them. (plural) */
  'document-group.delete.referring-document-count.text_other':
    '{{count}} ದಾಖಲೆಗಳು "<DocumentTitle/>" ಅನ್ನು ಉಲ್ಲೇಖಿಸುತ್ತವೆ',
  /** Describes the list of documents that refer to the one trying to be deleted (delete) */
  'document-group.delete.referring-documents-descriptor.text':
    'ಕೆಳಗಿನ ದಾಖಲೆಗಳು ಅದನ್ನು ಉಲ್ಲೇಖಿಸುವ ಕಾರಣ ನೀವು "<DocumentTitle/>" ಅನ್ನು ಅಳಿಸಲು ಸಾಧ್ಯವಾಗದಿರಬಹುದು:',
  /** Header of the delete dialog. `count` controls pluralization; `subject` is a translated noun (see `document-group.subject.*`) (singular) */
  'document-group.delete.title_one': '{{count}} {{subject}} ಅಳಿಸಿ',
  /** Header of the delete dialog. `count` controls pluralization; `subject` is a translated noun (see `document-group.subject.*`) (plural) */
  'document-group.delete.title_other': '{{count}} {{subject}} ಅಳಿಸಿ',
  /** The label for the action that clears every selected variant in the document group inventory */
  'document-group.deselect-all': 'ಎಲ್ಲಾ ಆಯ್ಕೆಯನ್ನು ರದ್ದುಮಾಡಿ',
  /** An audience row in the versions flyout, detail: when the audience was last edited, for one that was never published ("edited 2 hr ago") */
  'document-group.flyout.audience.detail.edited': 'ಸಂಪಾದಿಸಲಾಗಿದೆ {{date}}',
  /** An audience row in the versions flyout, detail: the unscheduled release the audience is waiting in, for one that was never published */
  'document-group.flyout.audience.detail.in-release': '{{releaseTitle}} ನಲ್ಲಿ',
  /** An audience row in the versions flyout, detail: how many other releases the audience is in (singular) */
  'document-group.flyout.audience.detail.more-releases_one': '+{{count}} ರಿಲೀಸ್',
  /** An audience row in the versions flyout, detail: how many other releases the audience is in (plural) */
  'document-group.flyout.audience.detail.more-releases_other': '+{{count}} ರಿಲೀಸ್‌ಗಳು',
  /** An audience row in the versions flyout, detail: the release the audience is waiting in has no publish time */
  'document-group.flyout.audience.detail.no-date-set': 'ದಿನಾಂಕ ಹೊಂದಿಸಿಲ್ಲ',
  /** An audience row in the versions flyout, detail: the audience also has a draft, which does not go out with the scheduled release */
  'document-group.flyout.audience.detail.unpublished-edits': 'ಪ್ರಕಟಿಸದ ಸಂಪಾದನೆಗಳು',
  /** An audience row in the versions flyout, lead: the audience was never published and goes live for the first time when a scheduled release publishes. `date` is the release's publish time */
  'document-group.flyout.audience.lead.first-publish-scheduled': 'ಮೊದಲ ಪ್ರಕಟಣೆ ನಿಗದಿಯಾಗಿದೆ {{date}}',
  /** An audience row in the versions flyout, lead: nothing is live for this audience yet */
  'document-group.flyout.audience.lead.not-published-yet': 'ಇನ್ನೂ ಪ್ರಕಟಿಸಿಲ್ಲ',
  /** An audience row in the versions flyout, lead: published, nothing pending. `date` is a relative time ("3 wk ago") */
  'document-group.flyout.audience.lead.published': 'ಪ್ರಕಟಿಸಲಾಗಿದೆ {{date}}',
  /** An audience row in the versions flyout, lead: a draft that is not published yet */
  'document-group.flyout.audience.lead.unpublished-edits': 'ಪ್ರಕಟಿಸದ ಸಂಪಾದನೆಗಳು',
  /** An audience row in the versions flyout, lead: what is published changes when a scheduled release publishes. `date` is the release's publish time */
  'document-group.flyout.audience.lead.update-scheduled': 'ಅಪ್‌ಡೇಟ್ ನಿಗದಿಯಾಗಿದೆ {{date}}',
  /** An audience row in the versions flyout, lead: a published audience has an update in a release with no publish time */
  'document-group.flyout.audience.lead.update-waiting': '{{releaseTitle}} ನಲ್ಲಿ ಅಪ್‌ಡೇಟ್ ಕಾಯುತ್ತಿದೆ',
  /** An audience row in the versions flyout, lead: a scheduled release with this audience in it has gone out. `date` is a relative time ("2 hr ago") */
  'document-group.flyout.audience.lead.updated': '{{date}} ನವೀಕರಿಸಲಾಗಿದೆ',
  /** Tooltip and accessible name of the avatars on a row of the versions flyout: one person is editing that audience */
  'document-group.flyout.avatars.one': '{{displayName}} ಸಂಪಾದಿಸುತ್ತಿದ್ದಾರೆ',
  /** Tooltip and accessible name of the avatars on a row of the versions flyout: more than one person is editing that audience. `count` is the number of other people (singular) */
  'document-group.flyout.avatars.other_one': '{{displayName}} ಮತ್ತು ಇತರ {{count}} ಜನ ಸಂಪಾದಿಸುತ್ತಿದ್ದಾರೆ',
  /** Tooltip and accessible name of the avatars on a row of the versions flyout: more than one person is editing that audience. `count` is the number of other people (plural) */
  'document-group.flyout.avatars.other_other':
    '{{displayName}} ಮತ್ತು ಇತರ {{count}} ಜನರು ಸಂಪಾದಿಸುತ್ತಿದ್ದಾರೆ',
  /** The count at the end of the versions flyout's last row, when the flyout lists only its first audiences: how many it does not show */
  'document-group.flyout.footer.hidden-count': undefined, // '+{{count}}'
  /** The accessible name of that count (singular) */
  'document-group.flyout.footer.hidden-count.aria-label_one': 'ಇನ್ನೂ {{count}}',
  /** The accessible name of that count (plural) */
  'document-group.flyout.footer.hidden-count.aria-label_other': 'ಇನ್ನೂ {{count}}',
  /** The last row of the versions flyout on a document list row, when the inventory has more than the flyout shows: opens the document group inventory */
  'document-group.flyout.manage-all-versions': 'ಎಲ್ಲಾ ಆವೃತ್ತಿಗಳನ್ನು ನಿರ್ವಹಿಸಿ',
  /** Accessible name of the versions flyout on a document list row */
  'document-group.flyout.title': 'ಆವೃತ್ತಿಗಳು',
  /** Accessible summary of a search result's or reference preview's status marks, while the document group inventory is enabled (one version) */
  'document-group.marks.label_one': '{{count}} ಆವೃತ್ತಿ',
  /** Accessible summary of a search result's or reference preview's status marks, while the document group inventory is enabled (several versions) */
  'document-group.marks.label_other': '{{count}} ಆವೃತ್ತಿಗಳು',
  /** The action in the header of a scheduled release's set in the inventory: opens a dialog that unschedules the release */
  'document-group.release.unschedule.action': 'ವೇಳಾಪಟ್ಟಿ ರದ್ದುಮಾಡಿ',
  /** The confirm button of that dialog */
  'document-group.release.unschedule.confirm': 'ರಿಲೀಸ್ ವೇಳಾಪಟ್ಟಿ ರದ್ದುಮಾಡಿ',
  /** The text of that dialog: unscheduling acts on every document in the release */
  'document-group.release.unschedule.description':
    'ಈ ರಿಲೀಸ್‌ನಲ್ಲಿರುವ ಪ್ರತಿಯೊಂದು ಡಾಕ್ಯುಮೆಂಟ್‌ನ ವೇಳಾಪಟ್ಟಿಯೂ ರದ್ದಾಗುತ್ತದೆ, ಇದೊಂದೇ ಅಲ್ಲ. ನೀವು ರಿಲೀಸ್‌ಗಳಿಂದ ರಿಲೀಸ್ ಅನ್ನು ಮತ್ತೆ ವೇಳಾಪಟ್ಟಿಗೆ ಹಾಕಬಹುದು.',
  /** The toast when unscheduling a release from the inventory fails. `title` is the release's title */
  'document-group.release.unschedule.error': '{{title}} ವೇಳಾಪಟ್ಟಿ ರದ್ದುಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ',
  /** The title of the dialog that unschedules a release from the inventory. `title` is the release's title */
  'document-group.release.unschedule.title': '{{title}} ವೇಳಾಪಟ್ಟಿ ರದ್ದುಮಾಡಬೇಕೇ?',
  /** The tooltip of that action */
  'document-group.release.unschedule.tooltip': 'ರಿಲೀಸ್‌ನ ಆವೃತ್ತಿಗಳನ್ನು ಬದಲಾಯಿಸಲು ವೇಳಾಪಟ್ಟಿ ರದ್ದುಮಾಡಿ',
  /** The action in the header of a scheduled draft's set in the inventory: opens a dialog that pauses its schedule, as Studio calls unscheduling a scheduled draft */
  'document-group.scheduled-draft.pause.action': 'ವಿರಾಮಗೊಳಿಸಿ',
  /** The confirm button of that dialog */
  'document-group.scheduled-draft.pause.confirm': 'ವೇಳಾಪಟ್ಟಿ ವಿರಾಮಗೊಳಿಸಿ',
  /** The text of that dialog: only this document is affected, and the publish date is kept */
  'document-group.scheduled-draft.pause.description':
    'ಈ ಡಾಕ್ಯುಮೆಂಟ್‌ನ ವೇಳಾಪಟ್ಟಿ ನಿಲ್ಲುತ್ತದೆ. ಇದರ ಪ್ರಕಟಣೆ ದಿನಾಂಕ ಉಳಿಯುತ್ತದೆ, ಆದ್ದರಿಂದ ನೀವು ನಿಗದಿತ ಡ್ರಾಫ್ಟ್‌ಗಳಿಂದ ಮತ್ತೆ ವೇಳಾಪಟ್ಟಿಗೆ ಹಾಕಬಹುದು.',
  /** The toast when pausing a scheduled draft from the inventory fails */
  'document-group.scheduled-draft.pause.error': 'ನಿಗದಿತ ಪ್ರಕಟಣೆಯನ್ನು ವಿರಾಮಗೊಳಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ',
  /** The title of the dialog that pauses a scheduled draft from the inventory */
  'document-group.scheduled-draft.pause.title': 'ನಿಗದಿತ ಪ್ರಕಟಣೆಯನ್ನು ವಿರಾಮಗೊಳಿಸಬೇಕೇ?',
  /** The tooltip of that action */
  'document-group.scheduled-draft.pause.tooltip': 'ಈ ಡಾಕ್ಯುಮೆಂಟ್ ಬದಲಾಯಿಸಲು ವೇಳಾಪಟ್ಟಿಯನ್ನು ವಿರಾಮಗೊಳಿಸಿ',
  /** The action in the header of a paused scheduled draft's set in the inventory: opens the schedule dialog to schedule it again */
  'document-group.scheduled-draft.schedule.action': 'ವೇಳಾಪಟ್ಟಿ ಮಾಡಿ',
  /** The toast when scheduling a paused scheduled draft from the inventory fails */
  'document-group.scheduled-draft.schedule.error': 'ಪ್ರಕಟಣೆಯನ್ನು ವೇಳಾಪಟ್ಟಿಗೆ ಹಾಕಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ',
  /** The tooltip of that action */
  'document-group.scheduled-draft.schedule.tooltip': 'ಈ ಡಾಕ್ಯುಮೆಂಟ್ ಮತ್ತೆ ಪ್ರಕಟವಾಗುವಂತೆ ವೇಳಾಪಟ್ಟಿ ಮಾಡಿ',
  /** The tooltip of that action while the version has validation errors, which keep it from being scheduled */
  'document-group.scheduled-draft.schedule.validation-errors':
    'ವೇಳಾಪಟ್ಟಿ ಮಾಡುವ ಮೊದಲು ಈ ಆವೃತ್ತಿಯಲ್ಲಿನ ಮಾನ್ಯತೆ ದೋಷಗಳನ್ನು ಸರಿಪಡಿಸಿ',
  /** The number of variants currently selected in the document group inventory */
  /** Accessible name of a group checkbox in the document group inventory, which selects every version in the group */
  'document-group.select-group': '{{name}} ಯಲ್ಲಿ ಎಲ್ಲವನ್ನೂ ಆಯ್ಕೆಮಾಡಿ',
  /** Accessible name of a version's checkbox in the document group inventory */
  'document-group.select-version': '{{name}} ಆಯ್ಕೆಮಾಡಿ',
  /** Why a version in a scheduled draft (a release of one document) cannot be selected for deletion in the document group inventory */
  'document-group.select.blocked.scheduled-draft':
    'ಪ್ರಕಟಣೆಗೆ ನಿಗದಿಯಾಗಿದೆ · ಈ ಆವೃತ್ತಿಯನ್ನು ಬದಲಾಯಿಸಲು ವೇಳಾಪಟ್ಟಿಯನ್ನು ವಿರಾಮಗೊಳಿಸಿ',
  /** The tooltip on the lock of a set header whose scheduled draft is scheduled, so none of its versions can be selected */
  'document-group.select.blocked.scheduled-draft-group':
    'ಪ್ರಕಟಣೆಗೆ ನಿಗದಿಯಾಗಿದೆ · ಈ ಆವೃತ್ತಿಗಳನ್ನು ಬದಲಾಯಿಸಲು ವೇಳಾಪಟ್ಟಿಯನ್ನು ವಿರಾಮಗೊಳಿಸಿ',
  /** Why a version in a scheduled release cannot be selected for deletion in the document group inventory */
  'document-group.select.blocked.scheduled-release':
    'ವೇಳಾಪಟ್ಟಿಯಲ್ಲಿದೆ · ಈ ಆವೃತ್ತಿಯನ್ನು ಬದಲಾಯಿಸಲು ರಿಲೀಸ್ ವೇಳಾಪಟ್ಟಿ ರದ್ದುಮಾಡಿ',
  /** The tooltip on the lock of a set header whose release is scheduled, so none of its versions can be selected */
  'document-group.select.blocked.scheduled-release-group':
    'ವೇಳಾಪಟ್ಟಿಯಲ್ಲಿದೆ · ಈ ಆವೃತ್ತಿಗಳನ್ನು ಬದಲಾಯಿಸಲು ರಿಲೀಸ್ ವೇಳಾಪಟ್ಟಿ ರದ್ದುಮಾಡಿ',
  /**
   * The second line of a set header in the document group inventory when none of its versions can be selected because its release is scheduled. Short, so it fits the narrow panel; the checkbox's tooltip has the full reason
   * @deprecated no longer in use
   */
  'document-group.select.blocked.scheduled-release-note': 'ನಿಗದಿಪಡಿಸಲಾಗಿದೆ, ಆದ್ದರಿಂದ ಬದಲಾಯಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ',
  /** The number of variants currently selected in the document group inventory */
  'document-group.selected-count': undefined, // '{{count}} selected'
  /** Last line of the document versions popover, counting the versions it does not list (singular) */
  'document-group.status.more_one': 'ಮತ್ತು ಇನ್ನೂ {{count}} ಆವೃತ್ತಿ',
  /** Last line of the document versions popover, counting the versions it does not list (plural) */
  'document-group.status.more_other': 'ಮತ್ತು ಇನ್ನೂ {{count}} ಆವೃತ್ತಿಗಳು',
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (singular) */
  'document-group.subject.variant_one': 'ರೂಪಾಂತರ',
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (plural) */
  'document-group.subject.variant_other': 'ರೂಪಾಂತರಗಳು',
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (singular) */
  'document-group.subject.version_one': 'ಆವೃತ್ತಿ',
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (plural) */
  'document-group.subject.version_other': 'ಆವೃತ್ತಿಗಳು',
  /** A version that was never published: its status line, with `status` the usual edited text, followed by a note */
  'document-group.version.not-published-yet': '{{status}} · ಇನ್ನೂ ಪ್ರಕಟಿಸಿಲ್ಲ',
  /**
   * The second line of the inventory's ghost row: in Drafts, the open audience has no draft yet, and
   * the first edit in the form creates it
   */
  'document-group.version.pending-draft': 'ಇನ್ನೂ ರಚಿಸಿಲ್ಲ',
  /** The tooltip on the inventory's ghost row, which says how its draft gets created */
  'document-group.version.pending-draft.tooltip': 'ಈ ಡ್ರಾಫ್ಟ್ ರಚಿಸಲು ಫಾರ್ಮ್ ಅನ್ನು ಸಂಪಾದಿಸಿ',
  /** Accessible name of the avatars on a version row in the document group inventory, naming the people who have that version open (singular) */
  'document-group.version.presence_one': '{{names}} ಅವರು ಈ ಆವೃತ್ತಿಯನ್ನು ತೆರೆದಿದ್ದಾರೆ',
  /** Accessible name of the avatars on a version row in the document group inventory, naming the people who have that version open (plural) */
  'document-group.version.presence_other': '{{names}} ಅವರು ಈ ಆವೃತ್ತಿಯನ್ನು ತೆರೆದಿದ್ದಾರೆ',
  /** The label text that indicates a version in the document group is served for the selected perspective and variant */
  'document-group.version.served': 'ಒದಗಿಸಲಾಗಿದೆ',
  /** The label text that indicates a base version in the document group is served because the selected variant has no version */
  'document-group.version.served-instead': 'ಬದಲಿಗೆ ಒದಗಿಸಲಾಗಿದೆ',
  /** The tooltip for the badges that indicate which version in the document group is served for the selected perspective and variant */
  'document-group.version.served.tooltip':
    'ಆಯ್ಕೆ ಮಾಡಿದ perspective ಗೆ ಹೊಂದುವ ಸಂದರ್ಶಕರಿಗೆ ಈ ಆವೃತ್ತಿ ಕಾಣಿಸುತ್ತದೆ.',

  /** Label to show in the document footer indicating the creation date of the document */
  'document-status.created': '{{date}} ರಂದು ರಚಿಸಲಾಗಿದೆ',
  /** Label to show in the document status indicating the date of the status */
  'document-status.date': '{{date}}',
  /** Label to show in the document footer indicating the last edited date of the document */
  'document-status.edited': 'ಸಂಪಾದಿತ {{date}}',
  /** Label to show in the document footer status line when a document was last published */
  'document-status.last-published': 'ಕೊನೆಯದಾಗಿ ಪ್ರಕಟಿಸಲಾಗಿದೆ',
  /** Label to show in the document footer indicating the document is not published*/
  'document-status.not-published': 'ಪ್ರಕಟಿಸಲಾಗಿಲ್ಲ',
  /** Label to show in the document footer indicating the published date of the document */
  'document-status.published': 'ಪ್ರಕಟಿತ {{date}}',
  /** Label to show in document versions status for a published (non-live-edit) document */
  'document-status.published-at': '{{date}} ರಂದು ಪ್ರಕಟಿಸಲಾಗಿದೆ',
  /** Label to show in the document footer indicating the revision from date of the document */
  'document-status.revision-from': 'ಪರಿಷ್ಕರಣೆ <em>{{date}}</em> ರಿಂದ',
  /** Label to show in the document footer indicating that the revision was not found */
  'document-status.revision-not-found': 'ಪರಿಷ್ಕರಣೆ ಕಾಣಿಸಲಿಲ್ಲ',
  /** Accessible label of the outline diamond on a document list row: the document has no version for the selected variant, so its status marks describe the Default version. `variant` is the variant's title */
  'document-status.variant-mark.no-version': '{{variant}} ಆವೃತ್ತಿ ಇಲ್ಲ, ಡೀಫಾಲ್ಟ್ ತೋರಿಸಲಾಗುತ್ತಿದೆ',
  /** Accessible label of the filled diamond on a document list row: the status marks describe the document's version for the selected variant. `variant` is the variant's title */
  'document-status.variant-mark.version': '{{variant}} ಆವೃತ್ತಿ',

  /** Toast description shown when saving changes is taking longer than expected */
  'document-store.slow-commit.description': 'ನಿಮ್ಮ ಬದಲಾವಣೆಗಳನ್ನು ಇನ್ನೂ ಉಳಿಸಲಾಗುತ್ತಿದೆ.',
  /** Toast title shown when saving changes is taking longer than expected */
  'document-store.slow-commit.title': 'ಉಳಿಸಲು ನಿರೀಕ್ಷಿತಕ್ಕಿಂತ ಹೆಚ್ಚು ಸಮಯ ತಗಲುತ್ತಿದೆ',

  /**
   * Toast description shown when a document's initial value could not be
   * resolved. Includes the underlying error message.
   */
  'document.initial-value.error.description': 'ದಾಖಲೆಯು ಖಾಲಿ ಮೌಲ್ಯದೊಂದಿಗೆ ತೆರೆಯಲ್ಪಟ್ಟಿದೆ. {{errorMessage}}',
  /** Toast title shown when a document's initial value could not be resolved */
  'document.initial-value.error.title': 'ಆರಂಭಿಕ ಮೌಲ್ಯವನ್ನು ಪರಿಹರಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ',
  /** Label to indicate that a document type was not found */
  'document.type.not-found': 'ದಾಖಲೆ ಪ್ರಕಾರ "{{type}}" ಕಾಣಿಸಿಲ್ಲ',

  /** Error message shown when an action cannot be performed */
  'errors.unable-to-perform-action': 'ಈ ಕ್ರಿಯೆಯನ್ನು ನಡೆಸಲು ಅಸಾಧ್ಯ',

  /** The value of the <code>_key</code> property must be a unique string. */
  'form.error.duplicate-keys-alert.details.additional-description':
    '<code>_key</code> ಗುಣದ ಮೌಲ್ಯವು ಅನನ್ಯ ಸ್ಟ್ರಿಂಗ್ ಆಗಿರಬೇಕು.',
  /** This usually happens when items are created using an API client, and the <code>_key</code> property of each elements has been generated non-uniquely. */
  'form.error.duplicate-keys-alert.details.description':
    'ಇದು ಸಾಮಾನ್ಯವಾಗಿ ಐಟಂಗಳು API ಕ್ಲೈಂಟ್ ಬಳಸಿ ರಚಿಸಲಾಗಿದ್ದಾಗ ಮತ್ತು ಪ್ರತಿ ಅಂಶಗಳ <code>_key</code> ಗುಣವು ಅನನ್ಯವಾಗಿ ರಚಿಸಲಾಗಿಲ್ಲದಾಗ ನಡೆಯುತ್ತದೆ.',
  /** Developer info */
  'form.error.duplicate-keys-alert.details.title': 'ಡೆವಲಪರ್ ಮಾಹಿತಿ',
  /** Generate unique keys */
  'form.error.duplicate-keys-alert.generate-button.text': 'ಅನನ್ಯ ಕೀಗಳನ್ನು ರಚಿಸಿ',
  /** Several items in this list share the same identifier (key). Every item must have an unique identifier. */
  'form.error.duplicate-keys-alert.summary':
    'ಈ ಪಟ್ಟಿಯಲ್ಲಿನ ಹಲವಾರು ಐಟಂಗಳು ಒಂದೇ ಗುರುತು (ಕೀ) ಹಂಚಿಕೊಂಡಿವೆ. ಪ್ರತಿ ಐಟಂಗಳು ಅನನ್ಯ ಗುರುತು ಹೊಂದಿರಬೇಕು.',
  /** Non-unique keys */
  'form.error.duplicate-keys-alert.title': 'ಅನನ್ಯವಲ್ಲದ ಕೀಗಳು',
  /** Error text shown when a field with a given name cannot be found in the schema or is conditionally hidden but explicitly told to render  */
  'form.error.field-not-found':
    'ಕ್ಷೇತ್ರ "{{fieldName}}" ಸದಸ್ಯರಲ್ಲಿ ಕಾಣಿಸಿಲ್ಲ – ಅದು ಸ್ಕೀಮಾದಲ್ಲಿ ನಿರ್ಧಾರಿಸಲಾಗಿದೆ ಮತ್ತು ಅದು ಷರತ್ತುಬದ್ಧವಾಗಿ ಮರೆಮಾಡಲಾಗಿಲ್ಲ ಎಂದು ಖಚಿತಪಡಿಸಿ.',
  /** Add missing keys */
  'form.error.missing-keys-alert.add-button.text': 'ಕಾಣೆಯಾದ ಕೀಗಳನ್ನು ಸೇರಿಸಿ',
  /** The value of the <code>_key</code> property must be a unique string. */
  'form.error.missing-keys-alert.details.additional-description':
    '<code>_key</code> ಗುಣದ ಮೌಲ್ಯವು ಅನನ್ಯ ಸ್ಟ್ರಿಂಗ್ ಆಗಿರಬೇಕು.',
  /** This usually happens when items are created using an API client, and the <code>_key</code> property has not been included. */
  'form.error.missing-keys-alert.details.description':
    'ಇದು ಸಾಮಾನ್ಯವಾಗಿ ಐಟಂಗಳು API ಕ್ಲೈಂಟ್ ಬಳಸಿ ರಚಿಸಲಾಗಿದ್ದಾಗ ಮತ್ತು <code>_key</code> ಗುಣವನ್ನು ಸೇರಿಸಲಾಗಿಲ್ಲದಾಗ ನಡೆಯುತ್ತದೆ.',
  /** Developer info */
  'form.error.missing-keys-alert.details.title': 'ಡೆವಲಪರ್ ಮಾಹಿತಿ',
  /** Some items in the list are missing their keys. This must be fixed in order to edit the list. */
  'form.error.missing-keys-alert.summary':
    'ಪಟ್ಟಿಯಲ್ಲಿನ ಕೆಲವು ಐಟಂಗಳು ತಮ್ಮ ಕೀಗಳನ್ನು ಕಳೆದುಕೊಂಡಿವೆ. ಪಟ್ಟಿಯನ್ನು ಸಂಪಾದಿಸಲು ಇದನ್ನು ಸರಿಪಡಿಸಬೇಕು.',
  /** Missing keys */
  'form.error.missing-keys-alert.title': 'ಕಾಣೆಯಾದ ಕೀಗಳು',
  /** This usually happens when items are created using an API client, or when a custom input component has added invalid data to the list. */
  'form.error.mixed-array-alert.details.description':
    'ಇದು ಸಾಮಾನ್ಯವಾಗಿ ಐಟಂಗಳು API ಕ್ಲೈಂಟ್ ಬಳಸಿ ರಚಿಸಲಾಗಿದ್ದಾಗ ಅಥವಾ ಕಸ್ಟಮ್ ಇನ್‌ಪುಟ್ ಕಾಂಪೋನೆಂಟ್ ಪಟ್ಟಿಗೆ ಅಮಾನ್ಯ ಡೇಟಾ ಸೇರಿಸಿದಾಗ ನಡೆಯುತ್ತದೆ.',
  /** Developer info */
  'form.error.mixed-array-alert.details.title': 'ಡೆವಲಪರ್ ಮಾಹಿತಿ',
  /**  Remove non-object values */
  'form.error.mixed-array-alert.remove-button.text': 'ಅಲ್ಲದ ವಸ್ತು ಮೌಲ್ಯಗಳನ್ನು ತೆಗೆದುಹಾಕಿ',
  /** Some items in this list are not objects. This must be fixed in order to edit the list. */
  'form.error.mixed-array-alert.summary':
    'ಈ ಪಟ್ಟಿಯಲ್ಲಿನ ಕೆಲವು ಐಟಂಗಳು ವಸ್ತುಗಳಲ್ಲ. ಪಟ್ಟಿಯನ್ನು ಸಂಪಾದಿಸಲು ಇದನ್ನು ಸರಿಪಡಿಸಬೇಕು.',
  /** Invalid list values */
  'form.error.mixed-array-alert.title': 'ಅಮಾನ್ಯ ಪಟ್ಟಿ ಮೌಲ್ಯಗಳು',
  /** Error text shown when form is unable to find an array item at a given indexed path */
  'form.error.no-array-item-at-index':
    'ಸೂಚ್ಯಂಕ <code>{{index}}</code>ನಲ್ಲಿ ಯಾವುದೇ ಅನುಕ್ರಮಣಿಕಾ ಅಂಶವನ್ನು ಪಥ <code>{{path}}</code>ನಲ್ಲಿ ಕಂಡುಹಿಡಿಯಲಾಗಿಲ್ಲ',
  /** Error text shown when form is unable to find an array item at a given keyed path */
  'form.error.no-array-item-at-key':
    'ಕೀಲಿ <code>"{{key}}"</code>ಯೊಂದಿಗೆ ಯಾವುದೇ ಅನುಕ್ರಮಣಿಕಾ ಅಂಶವನ್ನು ಪಥ <code>{{path}}</code>ನಲ್ಲಿ ಕಂಡುಹಿಡಿಯಲಾಗಿಲ್ಲ',
  /** The title above the error call stack output related to the crash */
  'form.error.unhandled-runtime-error.call-stack.title': 'ಕರೆ ಸ್ಟ್ಯಾಕ್:',
  /** The title above the error component stack provided by React's underlying ErrorBoundary component */
  'form.error.unhandled-runtime-error.component-stack.title': 'ಘಟಕ ಸ್ಟ್ಯಾಕ್:',
  /** The error message for the unhandled error that crashed the Input component during render */
  'form.error.unhandled-runtime-error.error-message': 'ದೋಷ: {{message}}',
  /** The title for the error card rendered inside a field in place of a crashing input */
  'form.error.unhandled-runtime-error.title': 'ನಿರ್ವಹಿಸದ ರನ್‌ಟೈಮ್ ದೋಷ',
  /** Tooltip / accessible label for the field actions overflow menu button */
  'form.field.actions-menu.title': 'ಫೀಲ್ಡ್ ಕ್ರಿಯೆಗಳು',
  /** Form field deprecated label */
  'form.field.deprecated-label': 'ಅಪ್ರಚಲಿತ',
  /** Fallback title shown above field if it has no defined title */
  'form.field.untitled-field-label': 'ಶೀರ್ಷಿಕೆ ಇಲ್ಲದ',
  /** Accessibility label for the icon that indicates the field has a validation error */
  'form.validation.has-error-aria-label': 'ದೋಷವಿದೆ',
  /** Accessibility label for the icon that indicates the field has validation information */
  'form.validation.has-info-aria-label': 'ಮಾಹಿತಿ ಇದೆ',
  /** Accessibility label for the icon that indicates the field has a validation warning */
  'form.validation.has-warning-aria-label': 'ಎಚ್ಚರಿಕೆ ಇದೆ',
  /** Text shown when summarizing validation information, when the field has one or more errors */
  'form.validation.summary.errors-count_one': '{{count}} ದೋಷ',
  'form.validation.summary.errors-count_other': '{{count}} ದೋಷಗಳು',
  /** Text shown when summarizing validation information, when the field has one or more warnings */
  'form.validation.summary.warnings-count_one': '{{count}} ಎಚ್ಚರಿಕೆ',
  'form.validation.summary.warnings-count_other': '{{count}} ಎಚ್ಚರಿಕೆಗಳು',

  /** Tooltip for free trial navbar button indicating remaining days */
  'free-trial.tooltip.days-count_one': 'ಉಚಿತ ಪರೀಕ್ಷಾ ಅವಧಿಯಲ್ಲಿ {{count}} ದಿನ ಉಳಿದಿದೆ',
  'free-trial.tooltip.days-count_other': 'ಉಚಿತ ಪರೀಕ್ಷಾ ಅವಧಿಯಲ್ಲಿ {{count}} ದಿನಗಳು ಉಳಿದಿವೆ',
  /** Tooltip for free trial navbar button, once trial has ended */
  'free-trial.tooltip.trial-finished': 'ನಿಮ್ಮ ಯೋಜನೆಯನ್ನು ನವೀಕರಿಸಿ',

  /**
   * Label for "contact sales" call to action
   * These are titles for fallback links in the event the help & resources endpoint isn't able to be fetched
   */
  'help-resources.action.contact-sales': 'ಮಾರಾಟ ತಂಡದೊಂದಿಗೆ ಸಂಪರ್ಕಿಸಿ',
  /**
   * Label for "help and support" call to action
   * These are titles for fallback links in the event the help & resources endpoint isn't able to be fetched
   */
  'help-resources.action.help-and-support': 'ಸಹಾಯ ಮತ್ತು ಬೆಂಬಲ',
  /**
   * Label for "join our community" call to action
   * These are titles for fallback links in the event the help & resources endpoint isn't able to be fetched
   */
  'help-resources.action.join-our-community': 'ನಮ್ಮ ಸಮುದಾಯದಲ್ಲಿ ಸೇರಿ',
  /** Information for what the latest sanity version is */
  'help-resources.latest-sanity-version': 'ಇತ್ತೀಚಿನ ಆವೃತ್ತಿ {{latestVersion}} ಆಗಿದೆ',
  /** Text for link to register a studio */
  'help-resources.register-studio': 'ಸ್ಟುಡಿಯೋ ನೋಂದಾಯಿಸಿ',
  /** Explains the command in the dialog that "Register studio" opens */
  'help-resources.register-studio-dialog.description':
    'ಈ ಕಮಾಂಡ್ ಅನ್ನು ಸ್ಟುಡಿಯೋದ ಪ್ರಾಜೆಕ್ಟ್ ಫೋಲ್ಡರ್‌ನಿಂದ ಚಲಾಯಿಸಿ. ಇದು ಸ್ಟುಡಿಯೋವನ್ನು ನಿಮ್ಮ ಪ್ರಾಜೆಕ್ಟ್‌ನೊಂದಿಗೆ ನೋಂದಾಯಿಸುತ್ತದೆ, Dashboard ಗೆ ಸೇರಿಸುತ್ತದೆ ಮತ್ತು ಅದರ ಸ್ಕೀಮಾವನ್ನು ನಿಯೋಜಿಸುತ್ತದೆ.',
  /** Link to the docs from the dialog that "Register studio" opens */
  'help-resources.register-studio-dialog.learn-more': 'ಸ್ಟುಡಿಯೋಗಳನ್ನು ನೋಂದಾಯಿಸುವ ಬಗ್ಗೆ ತಿಳಿಯಿರಿ',
  /** Title of the dialog that "Register studio" opens */
  'help-resources.register-studio-dialog.title': 'ಈ ಸ್ಟುಡಿಯೋವನ್ನು ನೋಂದಾಯಿಸಿ',
  /** Name of the sanity studio */
  'help-resources.studio': 'Sanity Studio',
  /** Menu item for registered studios (i.e. copies app id) */
  'help-resources.studio-app-id': 'ಅಪ್ಲಿಕೇಶನ್ ಐಡಿ',
  /** Menu item for reloading Studio to update */
  'help-resources.studio-auto-update-now': 'v{{newVersion}} ಗೆ ನವೀಕರಿಸಲು ಮರುಲೋಡ್ ಮಾಡಿ',
  /** Information for what studio version the current studio is running */
  'help-resources.studio-version': 'Sanity Studio ಆವೃತ್ತಿ {{studioVersion}}',
  /** Subtitle for the studio version menu item when the running or pinned version is deprecated */
  'help-resources.studio-version-deprecated': 'v{{version}} ಬಳಕೆಯಲ್ಲಿಲ್ಲ',
  /** Title for help and resources menus */
  'help-resources.title': 'ಸಹಾಯ ಮತ್ತು ಸಂಪನ್ಮೂಲಗಳು',
  /** Label for studio's which are up to date */
  'help-resources.up-to-date': 'ನವೀಕರಿಸಲಾಗಿದೆ',
  /** Version text */
  'help-resources.version': 'v{{version}}',

  /** Accessibility label for the close button of the incoming references inspector */
  'incoming-references.close-button-aria-label': 'ಒಳಬರುವ ಉಲ್ಲೇಖಗಳನ್ನು ಮುಚ್ಚಿ',
  /**Incoming references inspector title */
  'incoming-references.title': 'ಒಳಬರುವ ಉಲ್ಲೇಖಗಳು',

  /** Text for button to cancel an ongoing upload */
  'input.files.common.cancel-upload': 'ಅಪ್‌ಲೋಡ್ ರದ್ದುಮಾಡಿ',
  /** Text for menuitem upload button default asset source */
  'input.files.common.upload-placeholder.file-input-button.default-source.badge': 'ಡೀಫಾಲ್ಟ್',
  /** Text for file input button in upload placeholder */
  'input.files.common.upload-placeholder.file-input-button.text': 'ಅಪ್‌ಲೋಡ್ ಮಾಡಿ',
  /** Uploading <FileName/> */
  'input.files.common.upload-progress': 'ಅಪ್‌ಲೋಡ್ ಮಾಡುತ್ತಿದೆ <FileName/>',
  /** The referenced document cannot be opened, because the URL failed to be resolved */
  'input.reference.document-cannot-be-opened.failed-to-resolve-url':
    'ಈ ದಾಖಲೆಯನ್ನು ತೆರೆಯಲಾಗುವುದಿಲ್ಲ (Studioಗೆ URL ಅನ್ನು ಪರಿಹರಿಸಲು ಅಸಮರ್ಥ)',

  /** Label for adding item after a specific array item */
  'inputs.array.action.add-after': 'ನಂತರ ಐಟಂ ಸೇರಿಸಿ',
  /** Label for adding item before a specific array item */
  'inputs.array.action.add-before': 'ಮೊದಲು ಐಟಂ ಸೇರಿಸಿ',
  /** Label for adding array item action when the schema allows for only one schema type */
  'inputs.array.action.add-item': 'ಐಟಂ ಸೇರಿಸಿ',
  /**
   * Label for adding one array item action when the schema allows for multiple schema types,
   * eg. will prompt the user to select a type once triggered
   */
  'inputs.array.action.add-item-select-type': 'ಐಟಂ ಸೇರಿಸಿ...',
  /** Label for copying an array item  */
  'inputs.array.action.copy': 'ನಕಲಿಸಿ',
  /** Array drag handle button tooltip */
  'inputs.array.action.drag.tooltip': 'ಪುನರ್ವ್ಯವಸ್ಥಿತಿಗಾಗಿ ಎಳೆಯಿರಿ',
  /** Label for duplicating an array item  */
  'inputs.array.action.duplicate': 'ನಕಲಿಸಿ',
  /** Label for editing the item of a specific type, eg "Edit Person" */
  'inputs.array.action.edit': '{{itemTypeTitle}} ಸಂಪಾದಿಸಿ',
  /** Tooltip text explaining why adding items is disabled when array max is reached */
  'inputs.array.action.max-reached': 'ಗರಿಷ್ಠ ಐಟಂಗಳು ತಲುಪಿದೆ',
  /** Label for removing an array item action  */
  'inputs.array.action.remove': 'ತೆಗೆದುಹಾಕಿ',
  /** Label for removing action when an array item has an error  */
  'inputs.array.action.remove-invalid-item': 'ತೆಗೆದುಹಾಕಿ',
  /** Label for expanding a collapsed array to show every item */
  'inputs.array.action.show-all-items_one': '1 ಐಟಂ ತೋರಿಸಿ',
  /** Label for expanding a collapsed array to show every item */
  'inputs.array.action.show-all-items_other': 'ಎಲ್ಲಾ {{count}} ಐಟಂಗಳನ್ನು ತೋರಿಸಿ',
  /** Label for collapsing an expanded array back to a limited number of items */
  'inputs.array.action.show-fewer-items': 'ಕಡಿಮೆ ಐಟಂಗಳನ್ನು ತೋರಿಸಿ',
  /** Label for viewing the item of a specific type, eg "View Person" */
  'inputs.array.action.view': '{{itemTypeTitle}} ವೀಕ್ಷಿಸಿ',
  /** Error description for the array item tooltip that explains that the current item can still be moved or deleted but not edited since the schema definition is not found */
  'inputs.array.error.can-delete-but-no-edit-description':
    'ನೀವು ಈ ಐಟಂ ಅನ್ನು ಇನ್ನೂ ಸರಿಸಬಹುದು ಅಥವಾ ತೆಗೆದುಹಾಕಬಹುದು, ಆದರೆ ಅದರ ಪ್ರಕಾರದ ಯೋಜನೆ ವಿವರಣೆ ಎಲ್ಲೂ ಸಿಗುತ್ತಿಲ್ಲ ಎಂದು ಅದನ್ನು ಸಂಪಾದಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ.',
  /** Error description for toast when array could not resolve the initial value */
  'inputs.array.error.cannot-resolve-initial-value-description':
    'ಪ್ರಕಾರಕ್ಕೆ ಆರಂಭಿಕ ಮೌಲ್ಯವನ್ನು ಪರಿಹರಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ: {{schemaTypeTitle}}: {{errorMessage}}.',
  /** Error label for toast when array could not resolve the initial value */
  'inputs.array.error.cannot-resolve-initial-value-title':
    'ಪ್ರಕಾರ: {{schemaTypeTitle}} ಗಾಗಿ ಪ್ರಾರಂಭಿಕ ಮೌಲ್ಯವನ್ನು ಬಗೆಹರಿಸಲು ಅಸಾಧ್ಯ: {{errorMessage}}.',
  /** Error label for toast when trying to upload one array item of a type that cannot be converted to array */
  'inputs.array.error.cannot-upload-unable-to-convert_one':
    'ಕೆಳಗಿನ ಐಟಂ ಅನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಲು ಸಾಧ್ಯವಿಲ್ಲ ಏಕೆಂದರೆ ವಿಷಯ ಪ್ರಕಾರದಿಂದ ಐಟಂ ಪ್ರಕಾರಕ್ಕೆ ಪರಿವರ್ತನೆಯ ಗೊತ್ತಿಲ್ಲ:',
  /** Error label for toast when trying to upload multiple array items of a type that cannot be converted to array */
  'inputs.array.error.cannot-upload-unable-to-convert_other':
    'ಕೆಳಗಿನ ಐಟಂಗಳನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಲು ಸಾಧ್ಯವಿಲ್ಲ ಏಕೆಂದರೆ ವಿಷಯ ಪ್ರಕಾರಗಳಿಂದ ಐಟಂ ಪ್ರಕಾರಕ್ಕೆ ಪರಿವರ್ತನೆಯ ಗೊತ್ತಿಲ್ಲ:',
  /** Error description for the array item tooltip that explains that the current type item is not valid for the list  */
  'inputs.array.error.current-schema-not-declare-description':
    'ಪ್ರಸ್ತುತ ಯೋಜನೆಯು ಈ ಪಟ್ಟಿಗೆ <code>{{typeName}}</code> ಪ್ರಕಾರದ ಐಟಂಗಳನ್ನು ಮಾನ್ಯವಾಗಿ ಘೋಷಿಸಿಲ್ಲ. ಇದು ಪ್ರಕಾರವನ್ನು ಮಾನ್ಯ ಐಟಂ ಪ್ರಕಾರವಾಗಿ ತೆಗೆದುಹಾಕಲಾಗಿದೆ ಅಥವಾ ಯಾರಾದರೂ ಇನ್ನೊಬ್ಬರು ಅವರ ಸ್ಥಳೀಯ ಯೋಜನೆಗೆ ಸೇರಿಸಿದ್ದಾರೆ ಮತ್ತು ಅದು ಇನ್ನೂ ಹರಿಯಲ್ಪಟ್ಟಿಲ್ಲ ಎಂದು ಅರ್ಥ.',
  /** Error description to show how the item is being represented in the json format */
  'inputs.array.error.json-representation-description': 'ಈ ಐಟಂನ ಜೇಸನ್ ಪ್ರಾತಿನಿಧ್ಯ:',
  /** Error description for the array item tooltip that explains what the error means with more context */
  'inputs.array.error.type-is-incompatible-prompt':
    'ಈ ಪಟ್ಟಿಗೆ <code>{{typeName}}</code> ಪ್ರಕಾರದ ಐಟಂ ಮಾನ್ಯವಲ್ಲ',
  /** Error title for when an item type within an array input is incompatible, used in the tooltip */
  'inputs.array.error.type-is-incompatible-title': 'ಇದು ಯಾಕೆ ನಡೆಯುತ್ತಿದೆ?',
  /** Error label for unexpected errors in the Array Input */
  'inputs.array.error.unexpected-error': 'ಅನಿರೀಕ್ಷಿತ ದೋಷ: {{error}}',
  /** Label for the array insert menu all items filter  */
  'inputs.array.insert-menu.filter.all-items': 'ಎಲ್ಲಾ',
  /** Label for when the array insert menu search shows no items */
  'inputs.array.insert-menu.search.no-results': 'ಯಾವುದೇ ಐಟಂಗಳು ಕಂಡುಬಂದಿಲ್ಲ',
  /** Placeholder for the array insert menu search field */
  'inputs.array.insert-menu.search.placeholder': 'ಹುಡುಕು',
  /** Tooltip for the array insert menu grid view toggle */
  'inputs.array.insert-menu.toggle-grid-view.tooltip': 'ಗ್ರಿಡ್ ವೀಕ್ಷಣೆಯನ್ನು ಬದಲಿಸಿ',
  /** Tooltip for the array insert menu list view toggle */
  'inputs.array.insert-menu.toggle-list-view.tooltip': 'ಪಟ್ಟಿ ವೀಕ್ಷಣೆಯನ್ನು ಬದಲಿಸಿ',
  /** Label for when the array input doesn't have any items */
  'inputs.array.no-items-label': 'ಯಾವುದೇ ಐಟಂಗಳಿಲ್ಲ',
  /** Label for read only array fields */
  'inputs.array.read-only-label': 'ಈ ಕ್ಷೇತ್ರ ಕೇವಲ ಓದಲು ಮಾತ್ರ',
  /** Label for when the array input is resolving the initial value for the item */
  'inputs.array.resolving-initial-value': 'ಪ್ರಾರಂಭಿಕ ಮೌಲ್ಯ ಪರಿಹರಿಸುತ್ತಿದೆ…',
  /** Tooltip content when boolean input is disabled */
  'inputs.boolean.disabled': 'ನಿಷ್ಕ್ರಿಯ',
  /** Warning label when selected datetime is in the past */
  'inputs.dateTime.past-date-warning': 'ಭವಿಷ್ಯದಲ್ಲಿ ಒಂದು ದಿನಾಂಕ ಆಯ್ಕೆಮಾಡಿ.',
  /** Placeholder value for datetime input */
  'inputs.datetime.placeholder': 'ಉದಾ. {{example}}',
  /** Acessibility label for button to open file options menu */
  'inputs.file.actions-menu.file-options.aria-label': 'ಫೈಲ್ ಆಯ್ಕೆಗಳ ಮೆನು ತೆರೆಯಿರಿ',
  /** Unknown member kind: `{{kind}}` */
  'inputs.file.error.unknown-member-kind': 'ಅಜ್ಞಾತ ಸದಸ್ಯ ಪ್ರಕಾರ: {{kind}}',
  /** The value of this field is not a valid file. Resetting this field will let you choose a new file. */
  'inputs.file.invalid-file-warning.description':
    'ಈ ಕ್ಷೇತ್ರದ ಮೌಲ್ಯವು ಮಾನ್ಯವಾದ ಫೈಲ್ ಅಲ್ಲ. ಈ ಕ್ಷೇತ್ರವನ್ನು ಮರುಹೊಂದಿಸಿದರೆ ನೀವು ಹೊಸ ಫೈಲ್ ಆಯ್ಕೆಮಾಡಬಹುದು.',
  /** Reset value */
  'inputs.file.invalid-file-warning.reset-button.text': 'ಮೌಲ್ಯ ಮರುಹೊಂದಿಸಿ',
  /** Invalid file value */
  'inputs.file.invalid-file-warning.title': 'ಅಮಾನ್ಯ ಫೈಲ್ ಮೌಲ್ಯ',
  /** The upload could not be completed at this time. */
  'inputs.file.upload-failed.description': 'ಅಪ್‌ಲೋಡ್ ಈ ಸಮಯದಲ್ಲಿ ಪೂರ್ಣಗೊಳಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ.',
  /** Upload failed */
  'inputs.file.upload-failed.title': 'ಅಪ್‌ಲೋಡ್ ವಿಫಲವಾಗಿದೆ',
  /** Private access policy badge label */
  'inputs.files.common.access-policy.private.label': 'ಖಾಸಗಿ ಆಸ್ತಿ',
  /** Private access policy badge tooltip */
  'inputs.files.common.access-policy.private.tooltip': 'CDN ಪ್ರವೇಶವು ಸೈನ್ ಮಾಡಲಾದ URLಗಳಿಗೆ ಸೀಮಿತವಾಗಿದೆ',
  /** Clear field */
  'inputs.files.common.actions-menu.clear-field.label': 'ಕ್ಷೇತ್ರ ಖಾಲಿಮಾಡಿ',
  /** Copy URL */
  'inputs.files.common.actions-menu.copy-url.label': 'URL ನಕಲಿಸಿ',
  /** Download */
  'inputs.files.common.actions-menu.download.label': 'ಡೌನ್‌ಲೋಡ್',
  /** The URL is copied to the clipboard */
  'inputs.files.common.actions-menu.notification.url-copied': 'URL ನನ್ನು ಕ್ಲಿಪ್‌ಬೋರ್ಡ್‌ಗೆ ನಕಲಿಸಲಾಗಿದೆ',
  /** Open in source */
  'inputs.files.common.actions-menu.open-in-source.label': '{{sourceName}} ನಲ್ಲಿ ತೆರೆಯಿರಿ',
  /** Replace */
  'inputs.files.common.actions-menu.replace.label': 'ಬದಲಾಯಿಸಿ',
  /** Upload */
  'inputs.files.common.actions-menu.upload.label': 'ಅಪ್‌ಲೋಡ್',
  /** Drop to upload */
  'inputs.files.common.drop-message.drop-to-upload': 'ಅಪ್‌ಲೋಡ್ ಮಾಡಲು ಬಿಡಿ',
  /** Drop to upload `{{count}}` file */
  'inputs.files.common.drop-message.drop-to-upload-multi_one': '{{count}} ಫೈಲ್ ಅಪ್‌ಲೋಡ್ ಮಾಡಲು ಬಿಡಿ',
  /** Drop to upload `{{count}}` files */
  'inputs.files.common.drop-message.drop-to-upload-multi_other': '{{count}} ಫೈಲ್‌ಗಳನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಲು ಬಿಡಿ',
  /** Can't upload this file here */
  'inputs.files.common.drop-message.drop-to-upload.no-accepted-file-message_one':
    'ಈ ಫೈಲ್ ಇಲ್ಲಿ ಅಪ್‌ಲೋಡ್ ಮಾಡಲು ಸಾಧ್ಯವಿಲ್ಲ',
  /** Can't upload any of these files here */
  'inputs.files.common.drop-message.drop-to-upload.no-accepted-file-message_other':
    'ಈ ಫೈಲ್‌ಗಳನ್ನು ಯಾವುದನ್ನೂ ಇಲ್ಲಿ ಅಪ್‌ಲೋಡ್ ಮಾಡಲು ಸಾಧ್ಯವಿಲ್ಲ',
  /** `{{count}}` file can't be uploaded here */
  'inputs.files.common.drop-message.drop-to-upload.rejected-file-message_one':
    '{{count}} ಫೈಲ್ ಇಲ್ಲಿ ಅಪ್‌ಲೋಡ್ ಮಾಡಲು ಸಾಧ್ಯವಿಲ್ಲ',
  /** `{{count}}` files can't be uploaded here */
  'inputs.files.common.drop-message.drop-to-upload.rejected-file-message_other':
    '{{count}} ಫೈಲ್‌ಗಳನ್ನು ಇಲ್ಲಿ ಅಪ್‌ಲೋಡ್ ಮಾಡಲು ಸಾಧ್ಯವಿಲ್ಲ',
  /** Cannot upload `{{count}}` files */
  'inputs.files.common.placeholder.cannot-upload-some-files_one': 'ಫೈಲ್ ಅಪ್‌ಲೋಡ್ ಮಾಡಲು ಸಾಧ್ಯವಿಲ್ಲ',
  'inputs.files.common.placeholder.cannot-upload-some-files_other':
    '{{count}} ಫೈಲ್‌ಗಳನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಲು ಸಾಧ್ಯವಿಲ್ಲ',
  /** Drag or paste type here */
  'inputs.files.common.placeholder.drag-or-paste-to-upload_file': 'ಫೈಲ್ ಇಲ್ಲಿ ಎಳೆದು ಅಥವಾ ಅಂಟಿಸಿ',
  /** Drag or paste image here */
  'inputs.files.common.placeholder.drag-or-paste-to-upload_image': 'ಚಿತ್ರ ಇಲ್ಲಿ ಎಳೆದು ಅಥವಾ ಅಂಟಿಸಿ',
  /** Drop to upload file */
  'inputs.files.common.placeholder.drop-to-upload_file': 'ಫೈಲ್ ಅಪ್‌ಲೋಡ್ ಮಾಡಲು ಬಿಡಿ',
  /** Drop to upload image */
  'inputs.files.common.placeholder.drop-to-upload_image': 'ಚಿತ್ರ ಅಪ್‌ಲೋಡ್ ಮಾಡಲು ಬಿಡಿ',
  /** Read only */
  'inputs.files.common.placeholder.read-only': 'ಕೇವಲ ಓದಲು',
  /** Select asset source destination for files to upload */
  'inputs.files.common.placeholder.select-asset-source-upload-destination':
    'ಫೈಲ್‌ಗಳನ್ನು ಇಲ್ಲಿಗೆ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ:',
  /** Can't upload files here */
  'inputs.files.common.placeholder.upload-not-supported': 'ಇಲ್ಲಿ ಫೈಲ್‌ಗಳನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಲು ಸಾಧ್ಯವಿಲ್ಲ',
  /** Clear upload */
  'inputs.files.common.stale-upload-warning.clear': 'ಅಪ್‌ಲೋಡ್ ಅಳಿಸಿ',
  /** An upload has made no progress for at least `{{staleThresholdMinutes}}` minutes and likely got interrupted. You can safely clear the incomplete upload and try uploading again. */
  'inputs.files.common.stale-upload-warning.description':
    '{{staleThresholdMinutes}} ನಿಮಿಷಗಳಿಗಿಂತ ಕನಿಷ್ಠ ಅವಧಿಯಲ್ಲಿ ಯಾವುದೇ ಪ್ರಗತಿ ಇಲ್ಲದೆ ಅಪ್‌ಲೋಡ್ ಅಂತರಾಯಗೊಂಡಿರಬಹುದು. ಅಪೂರ್ಣ ಅಪ್‌ಲೋಡ್ ಅನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ಅಳಿಸಿ ಮತ್ತೆ ಅಪ್‌ಲೋಡ್ ಮಾಡಲು ಯತ್ನಿಸಬಹುದು.',
  /** Incomplete upload */
  'inputs.files.common.stale-upload-warning.title': 'ಅಪೂರ್ಣ ಅಪ್‌ಲೋಡ್',
  /** Select file */
  'inputs.files.select-dialog.title': '"{{targetTitle}}" ಗಾಗಿ ಫೈಲ್ ಆಯ್ಕೆ ಮಾಡಿ',
  /** Tooltip text for action to crop image */
  'inputs.image.actions-menu.crop-image-tooltip': 'ಚಿತ್ರ ಕ್ರಾಪ್ ಮಾಡಿ',
  /** Accessibility label for button to open image edit dialog */
  'inputs.image.actions-menu.edit-details.aria-label': 'ಚಿತ್ರ ಸಂಪಾದನಾ ಡೈಲಾಗ್ ತೆರೆಯಿರಿ',
  /** Accessibility label for button to open image options menu */
  'inputs.image.actions-menu.options.aria-label': 'ಚಿತ್ರ ಆಯ್ಕೆಗಳ ಮೆನು ತೆರೆಯಿರಿ',
  /** Cannot upload this file here */
  'inputs.image.drag-overlay.cannot-upload-here': 'ಇಲ್ಲಿ ಈ ಫೈಲ್ ಅಪ್‌ಲೋಡ್ ಮಾಡಲು ಸಾಧ್ಯವಿಲ್ಲ',
  /** Drop image to upload */
  'inputs.image.drag-overlay.drop-to-upload-image': 'ಚಿತ್ರ ಅಪ್‌ಲೋಡ್ ಮಾಡಲು ಬಿಡಿ',
  /** This field is read only */
  'inputs.image.drag-overlay.this-field-is-read-only': 'ಈ ಕ್ಷೇತ್ರ ಕೇವಲ ಓದಲು ಮಾತ್ರ',
  /** Image could not be loaded due to possible access restrictions */
  'inputs.image.error.possible-access-restriction':
    'ಚಿತ್ರವನ್ನು ಲೋಡ್ ಮಾಡಲು ಆಗಲಿಲ್ಲ. ಇದು ಪ್ರವೇಶ ನಿರ್ಬಂಧಗಳಿಂದಾಗಿರಬಹುದು.',
  /** Unknown member kind: `{{kind}}` */
  'inputs.image.error.unknown-member-kind': 'ಅಜ್ಞಾತ ಸದಸ್ಯ ಪ್ರಕಾರ: {{kind}}',
  /** Edit hotspot and crop */
  'inputs.image.hotspot-dialog.title': 'ಹಾಟ್‌ಸ್ಪಾಟ್ ಮತ್ತು ಕ್ರಾಪ್ ಸಂಪಾದಿಸಿ',
  /** The value of this field is not a valid image. Resetting this field will let you choose a new image. */
  'inputs.image.invalid-image-warning.description':
    'ಈ ಕ್ಷೇತ್ರದ ಮೌಲ್ಯವು ಮಾನ್ಯವಾದ ಚಿತ್ರವಲ್ಲ. ಈ ಕ್ಷೇತ್ರವನ್ನು ಮರುಹೊಂದಿಸಿದರೆ ನೀವು ಹೊಸ ಚಿತ್ರವನ್ನು ಆಯ್ಕೆ ಮಾಡಬಹುದು.',
  /** Reset value */
  'inputs.image.invalid-image-warning.reset-button.text': 'ಮೌಲ್ಯ ಮರುಹೊಂದಿಸಿ',
  /** Invalid image value */
  'inputs.image.invalid-image-warning.title': 'ಅಮಾನ್ಯ ಚಿತ್ರ ಮೌಲ್ಯ',
  /** Preview of uploaded image */
  'inputs.image.preview-uploaded-image': 'ಅಪ್‌ಲೋಡ್ ಮಾಡಿದ ಚಿತ್ರದ ಮುನ್ನೋಟ',
  /** Select image */
  'inputs.image.select-dialog.title': '"{{targetTitle}}" ಗಾಗಿ ಚಿತ್ರ ಆಯ್ಕೆ ಮಾಡಿ',
  /** The upload could not be completed at this time. */
  'inputs.image.upload-error.description': 'ಈ ಸಮಯದಲ್ಲಿ ಅಪ್‌ಲೋಡ್ ಪೂರ್ಣಗೊಳಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ.',
  /** Upload failed */
  'inputs.image.upload-error.title': 'ಅಪ್‌ಲೋಡ್ ವಿಫಲವಾಗಿದೆ',
  /** Adjust the rectangle to crop image. Adjust the circle to specify the area that should always be visible. */
  'inputs.imagetool.description':
    'ಚಿತ್ರವನ್ನು ಕ್ರಾಪ್ ಮಾಡಲು ಆಯತಾಕಾರವನ್ನು ಹೊಂದಿಸಿ. ಯಾವಾಗಲೂ ಕಾಣಬೇಕಾದ ಪ್ರದೇಶವನ್ನು ನಿರ್ದಿಷ್ಟಪಡಿಸಲು ವೃತ್ತವನ್ನು ಹೊಂದಿಸಿ.',
  /** Error: `{{errorMessage}}` */
  'inputs.imagetool.load-error': 'ದೋಷ: {{errorMessage}}',
  /** Hotspot & Crop */
  'inputs.imagetool.title': 'ಹಾಟ್‌ಸ್ಪಾಟ್ & ಕ್ರಾಪ್',
  /** Warnings displayed to developers when using the crop/hotspot tool on vector images, notifying them that crops/hotspot are not respected when serving the image in vector format. For the crop/hotspot to apply, images must be served in a raster format such as JPG or PNG, by appending eg `fm=jpg` to the image url, or calling `format('jpg')` if using `@sanity/image-url` */
  'inputs.imagetool.vector-warning.developer-info':
    "ಆಸ್ತಿ ಪೈಪ್‌ಲೈನ್ ವೆಕ್ಟರ್ ಫಾರ್ಮ್ಯಾಟ್‌ಗಳಿಗೆ ಹಾಟ್‌ಸ್ಪಾಟ್ ಮತ್ತು ಕ್ರಾಪ್ ಅನ್ನು ಬೆಂಬಲಿಸುವುದಿಲ್ಲ. ಹಾಟ್‌ಸ್ಪಾಟ್ & ಕ್ರಾಪ್ ಸಕ್ರಿಯಗೊಳಿಸಲು, ಈ ಚಿತ್ರವನ್ನು ಬೆಂಬಲಿಸಲಾದ ಯಾವುದೇ ರಾಸ್ಟರ್ ಫಾರ್ಮ್ಯಾಟ್‌ಗಳಿಗೆ ಔಟ್‌ಪುಟ್ ಮಾಡಿ. ಉದಾಹರಣೆಗೆ: <code>fm=jpg</code> ಅನ್ನು <ImageUrlDocumentationLink>ಚಿತ್ರ URL</ImageUrlDocumentationLink>ಗೆ ಸೇರಿಸಿ ಅಥವಾ <ImageUrlPackageDocumentationLink>@sanity/image-url</ImageUrlPackageDocumentationLink> ಬಳಸಿಕೊಂಡು <code>.format('png')</code> ಕರೆ ಮಾಡಿ.",
  /** See developer info */
  'inputs.imagetool.vector-warning.expand-developer-info': 'ಡೆವಲಪರ್ ಮಾಹಿತಿ ನೋಡಿ',
  /** Gotcha: Serving vector images with hotspot and crop from the Sanity Image API */
  'inputs.imagetool.vector-warning.title':
    'ಎಚ್ಚರಿಕೆ: ಹಾಟ್‌ಸ್ಪಾಟ್ ಮತ್ತು ಕ್ರಾಪ್ ಈ ಚಿತ್ರಕ್ಕೆ ಅನ್ವಯಿಸಲ್ಪಡಬಹುದು ಎಂದು ಎಲ್ಲಿ ಪ್ರದರ್ಶಿಸಲಾಗಿದೆಯೋ ಅಲ್ಲಿ ಅನ್ವಯಿಸಲ್ಪಡದಿರಬಹುದು.',
  /** Convert to `{{targetType}}` */
  'inputs.invalid-value.convert-button.text': 'ಪರಿವರ್ತಿಸಿ {{targetType}} ಗೆ',
  /** The current value (<code>`{{actualType}}`</code>) */
  'inputs.invalid-value.current-type': 'ಪ್ರಸ್ತುತ ಮೌಲ್ಯ (<code>{{actualType}}</code>)',
  /** The property value is stored as a value type that does not match the expected type. */
  'inputs.invalid-value.description':
    'ಆಸ್ತಿಯ ಮೌಲ್ಯವು ನಿರೀಕ್ಷಿತ ಮೌಲ್ಯ ಪ್ರಕಾರಕ್ಕೆ ಹೊಂದಿಕೊಳ್ಳದ ಮೌಲ್ಯ ಪ್ರಕಾರದಲ್ಲಿ ಸಂಗ್ರಹಿಸಲಾಗಿದೆ.',
  /** The value of this property must be of type <code>`{{validType}}`</code> according to the schema. */
  'inputs.invalid-value.details.description':
    'ಈ ಆಸ್ತಿಯ ಮೌಲ್ಯವು ಸ್ಕೀಮಾ ಪ್ರಕಾರ <code>{{validType}}</code> ಮೌಲ್ಯ ಪ್ರಕಾರದಲ್ಲಿರಬೇಕು.',
  /** Only the following types are valid here according to schema: */
  'inputs.invalid-value.details.multi-type-description':
    'ಸ್ಕೀಮಾ ಪ್ರಕಾರ ಇಲ್ಲಿ ಕೇವಲ ಈ ಕೆಳಗಿನ ಮೌಲ್ಯ ಪ್ರಕಾರಗಳು ಮಾನ್ಯವಾಗಿವೆ:',
  /** Mismatching value types typically occur when the schema has recently been changed. */
  'inputs.invalid-value.details.possible-reason':
    'ಸ್ಕೀಮಾ ಇತ್ತೀಚೆಗೆ ಬದಲಾಗಿದ್ದರಿಂದ ಮೌಲ್ಯ ಪ್ರಕಾರಗಳ ಹೊಂದಾಣಿಕೆ ಇಲ್ಲದಿರುವುದು ಸಾಮಾನ್ಯವಾಗಿ ಸಂಭವಿಸುತ್ತದೆ.',
  /** Developer info */
  'inputs.invalid-value.details.title': 'ಡೆವಲಪರ್ ಮಾಹಿತಿ',
  /** -- Invalid Value Input -- */
  /** Reset value */
  'inputs.invalid-value.reset-button.text': 'ಮೌಲ್ಯವನ್ನು ಮರುಹೊಂದಿಸಿ',
  /** Invalid property value */
  'inputs.invalid-value.title': 'ಅಮಾನ್ಯ ಆಸ್ತಿ ಮೌಲ್ಯ',
  /** Title for the "All fields" field group */
  'inputs.object.field-group-tabs.all-fields-title': 'ಎಲ್ಲಾ ಕ್ಷೇತ್ರಗಳು',
  /** Aria label for the "Field groups" select control on smaller screens */
  'inputs.object.field-group-tabs.aria-label': 'ಕ್ಷೇತ್ರ ಗುಂಪುಗಳು',
  /** Text shown in field group select for a group with error validation */
  'inputs.object.field-group-tabs.validation-error': 'ದೋಷ',
  /** Text shown in field group select for a group with info validation */
  'inputs.object.field-group-tabs.validation-info': 'ಮಾಹಿತಿ',
  /** Text shown in field group select for a group with warning validation */
  'inputs.object.field-group-tabs.validation-warning': 'ಎಚ್ಚರಿಕೆ',
  /** Read-only field description */
  'inputs.object.unknown-fields.read-only.description':
    'ಈ ಕ್ಷೇತ್ರವು ದಾಖಲೆಯ ಸ್ಕೀಮಾ ಪ್ರಕಾರ <strong>ಓದಲು ಮಾತ್ರ</strong> ಮತ್ತು ಅನ್ಸೆಟ್ ಮಾಡಲಾಗದು. ನೀವು ಸ್ಟುಡಿಯೋದಲ್ಲಿ ಇದನ್ನು ಅನ್ಸೆಟ್ ಮಾಡಲು ಬಯಸಿದರೆ, ಸ್ಕೀಮಾದಲ್ಲಿನ ಸುತ್ತುವರಿದ ಪ್ರಕಾರದಲ್ಲಿ <code>readOnly</code> ಕ್ಷೇತ್ರವನ್ನು ತೆಗೆದುಹಾಕಿ.',
  /** Fallback description shown when the unknown reference preview cannot be loaded */
  'inputs.object.unknown-fields.reference.preview.unavailable':
    'ಉಲ್ಲೇಖ "{{documentId}}" ಗಾಗಿ ಮುನ್ನೋಟವನ್ನು ಲೋಡ್ ಮಾಡಲು ಅಸಾಧ್ಯ.',
  /** Remove field */
  'inputs.object.unknown-fields.remove-field-button.text': 'ಕ್ಷೇತ್ರವನ್ನು ತೆಗೆದುಹಾಕಿ',
  /** Encountered `{{count}}` fields that are not defined in the schema. */
  'inputs.object.unknown-fields.warning.description_one': 'ಸ್ಕೀಮಾದಲ್ಲಿ ನಿರ್ವಚಿಸದ ಕ್ಷೇತ್ರವೊಂದನ್ನು ಕಂಡುಕೊಂಡಿದೆ.',
  'inputs.object.unknown-fields.warning.description_other':
    'ಸ್ಕೀಮಾದಲ್ಲಿ ನಿರ್ವಚಿಸದ {{count}} ಕ್ಷೇತ್ರಗಳನ್ನು ಕಂಡುಕೊಂಡಿದೆ.',
  /** Detailed description of unknown field warning */
  'inputs.object.unknown-fields.warning.details.description_one':
    'ಈ ಕ್ಷೇತ್ರವು ಸ್ಕೀಮಾದಲ್ಲಿ ನಿರ್ವಚಿಸದೆ ಇದೆ, ಇದು ಕ್ಷೇತ್ರ ವಿವರಣೆಯನ್ನು ತೆಗೆದುಹಾಕಲಾಗಿದೆ ಅಥವಾ ಯಾರಾದರೂ ತಮ್ಮ ಸ್ಥಳೀಯ ಯೋಜನೆಗೆ ಇದನ್ನು ಸೇರಿಸಿದ್ದಾರೆ ಮತ್ತು ಇನ್ನೂ ತಮ್ಮ ಬದಲಾವಣೆಗಳನ್ನು ಹರಿಬಿಟ್ಟಿಲ್ಲ ಎಂದು ಅರ್ಥ.',
  'inputs.object.unknown-fields.warning.details.description_other':
    'ಈ ಕ್ಷೇತ್ರಗಳು ದಾಖಲೆಯ ಸ್ಕೀಮಾದಲ್ಲಿ ನಿರ್ವಚಿಸದೆ ಇವೆ, ಇದು ಕ್ಷೇತ್ರ ವಿವರಣೆಗಳನ್ನು ತೆಗೆದುಹಾಕಲಾಗಿದೆ ಅಥವಾ ಯಾರಾದರೂ ತಮ್ಮ ಸ್ಥಳೀಯ ಯೋಜನೆಗೆ ಇದನ್ನು ಸೇರಿಸಿದ್ದಾರೆ ಮತ್ತು ಇನ್ನೂ ತಮ್ಮ ಬದಲಾವಣೆಗಳನ್ನು ಹರಿಬಿಟ್ಟಿಲ್ಲ ಎಂದು ಅರ್ಥ.',
  /** Developer info */
  'inputs.object.unknown-fields.warning.details.title': 'ಡೆವಲಪರ್ ಮಾಹಿತಿ',
  /** Unknown field found */
  'inputs.object.unknown-fields.warning.title_one': 'ಅಜ್ಞಾತ ಕ್ಷೇತ್ರ ಕಂಡುಬಂದಿದೆ',
  'inputs.object.unknown-fields.warning.title_other': 'ಅಜ್ಞಾತ ಕ್ಷೇತ್ರಗಳು ಕಂಡುಬಂದಿವೆ',
  /** Collapse the editor to save screen space  */
  'inputs.portable-text.action.collapse-editor': 'ಸಂಪಾದಕವನ್ನು ಕುಸಿತಗೊಳಿಸಿ',
  /** Aria label for action to edit an existing annotation */
  'inputs.portable-text.action.edit-annotation-aria-label': 'ಟಿಪ್ಪಣಿಯನ್ನು ಸಂಪಾದಿಸಿ',
  /** Expand the editor to give more editing space */
  'inputs.portable-text.action.expand-editor': 'ಹೆಚ್ಚು ಸಂಪಾದನಾ ಜಾಗವನ್ನು ನೀಡಲು ಸಂಪಾದಕವನ್ನು ವಿಸ್ತರಿಸಿ',
  /** Label label for action to insert a block of a given type (`{{typeName}}`) */
  'inputs.portable-text.action.insert-block': 'ಸೇರಿಸಿ {{typeName}}',
  /** Accessibility label for action to insert a block of a given type (`{{typeName}}`) */
  'inputs.portable-text.action.insert-block-aria-label': 'ಸೇರಿಸಿ {{typeName}} (ಬ್ಲಾಕ್)',
  /** Label for action to insert an inline object of a given type (`{{typeName}}`) */
  'inputs.portable-text.action.insert-inline-object': 'ಸೇರಿಸಿ {{typeName}}',
  /** Accessibility label for action to insert an inline object of a given type (`{{typeName}}`) */
  'inputs.portable-text.action.insert-inline-object-aria-label': 'ಸೇರಿಸಿ {{typeName}} (ಇನ್‌ಲೈನ್)',
  /** Aria label for action to remove an annotation */
  'inputs.portable-text.action.remove-annotation-aria-label': 'ಅನ್ನೋಟೇಶನ್ ತೆಗೆದುಹಾಕಿ',
  /** Label for activate on focus with context of click and not focused */
  'inputs.portable-text.activate-on-focus-message_click': 'ಸಕ್ರಿಯಗೊಳಿಸಲು ಕ್ಲಿಕ್ ಮಾಡಿ',
  /** Label for activate on focus with context of click and focused */
  'inputs.portable-text.activate-on-focus-message_click-focused': 'ಸಕ್ರಿಯಗೊಳಿಸಲು ಕ್ಲಿಕ್ ಮಾಡಿ ಅಥವಾ ಸ್ಪೇಸ್ ಒತ್ತಿ',
  /** Label for activate on focus with context of tap and not focused */
  'inputs.portable-text.activate-on-focus-message_tap': 'ಸಕ್ರಿಯಗೊಳಿಸಲು ಟ್ಯಾಪ್ ಮಾಡಿ',
  /** Aria label for the annotation object */
  'inputs.portable-text.annotation-aria-label': 'ಅನ್ನೋಟೇಶನ್ ವಸ್ತು',
  /** Title for dialog that allows editing an annotation */
  'inputs.portable-text.annotation-editor.title': '{{schemaType}} ಸಂಪಾದಿಸಿ',
  /** Title of the default "link" annotation */
  'inputs.portable-text.annotation.link': 'ಲಿಂಕ್',
  /** Aria label for the block object */
  'inputs.portable-text.block.aria-label': 'ಬ್ಲಾಕ್ ವಸ್ತು',
  /** Label for action to edit a block item, in the case where it is editable */
  'inputs.portable-text.block.edit': 'ಸಂಪಾದಿಸಿ',
  /** Accessibility label for the button that opens the actions menu on blocks */
  'inputs.portable-text.block.open-menu-aria-label': 'ಮೆನು ತೆರೆಯಿರಿ',
  /** Label for action to open a reference, in the case of block-level reference types */
  'inputs.portable-text.block.open-reference': 'ಉಲ್ಲೇಖನ ತೆರೆಯಿರಿ',
  /** Label for action to remove a block item */
  'inputs.portable-text.block.remove': 'ತೆಗೆದುಹಾಕಿ',
  /** Label for action to view a block item, in the case where it is read-only and thus cannot be edited */
  'inputs.portable-text.block.view': 'ವೀಕ್ಷಿಸಿ',
  /** Title of the "code" decorator */
  'inputs.portable-text.decorator.code': 'ಕೋಡ್',
  /** Title of the "em" (emphasis) decorator */
  'inputs.portable-text.decorator.emphasis': 'ಇಟಾಲಿಕ್',
  /** Title of the "strike-through" decorator */
  'inputs.portable-text.decorator.strike-through': 'ಸ್ಟ್ರೈಕ್',
  /** Title of the "strong" decorator */
  'inputs.portable-text.decorator.strong': 'ಬಲವಾದ',
  /** Title of the "underline" decorator */
  'inputs.portable-text.decorator.underline': 'ಅಡಿಗೆರೆ',
  /** Placeholder text for when the editor is empty */
  'inputs.portable-text.empty-placeholder': 'ಖಾಲಿ',
  /** Aria label for the block object */
  'inputs.portable-text.inline-block.aria-label': 'ಇನ್‌ಲೈನ್ ವಸ್ತು',
  /** Label for action to edit an inline object item */
  'inputs.portable-text.inline-object.edit': 'ವಸ್ತು ಸಂಪಾದಿಸಿ',
  /** Aria label for icon for action to edit an inline object item */
  'inputs.portable-text.inline-object.edit-aria-label': 'ವಸ್ತು ಸಂಪಾದಿಸಿ',
  /** Label for action to remove an inline object item */
  'inputs.portable-text.inline-object.remove': 'ವಸ್ತು ತೆಗೆದುಹಾಕಿ',
  /** Aria label for icon for action to remove an inline object item */
  'inputs.portable-text.inline-object.remove-aria-label': 'ವಸ್ತು ತೆಗೆದುಹಾಕಿ',
  /** Disclaimer text shown on invalid Portable Text value, when an action is available to unblock the user, but it is not guaranteed to be safe */
  'inputs.portable-text.invalid-value.action-disclaimer':
    'ಗಮನಿಸಿ: ಮೇಲಿನ ಕ್ರಿಯೆಯನ್ನು ನಡೆಸುವುದು ಸಾಮಾನ್ಯವಾಗಿ ಸುರಕ್ಷಿತ, ಆದರೆ ನೀವು ಸಂಶಯದಲ್ಲಿದ್ದರೆ, ನಿಮ್ಮ ಸ್ಟುಡಿಯೋ ಕಾನ್ಫಿಗರ್ ಮಾಡಿದವರ ಜೊತೆ ಸಂಪರ್ಕಿಸಿ.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` has a child with key `{{childKey}}` of type `{{childType}}` which is not allowed by the schema definition */
  'inputs.portable-text.invalid-value.disallowed-child-type.action': 'ವಸ್ತುವನ್ನು ತೆಗೆದುಹಾಕಿ',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` has a child with key `{{childKey}}` of type `{{childType}}` which is not allowed by the schema definition */
  'inputs.portable-text.invalid-value.disallowed-child-type.description':
    'ಕೀ {{childKey}} ಹೊಂದಿರುವ ಬ್ಲಾಕ್ ಕೀ <code>{{key}}</code> ಯ ಮಗುವು <code>{{childType}}</code> ಪ್ರಕಾರದಲ್ಲಿದೆ, ಇದು ಸ್ಕೀಮಾ ವಿವರಣೆಯಿಂದ ಅನುಮತಿಸಲಾಗಿಲ್ಲ.',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` has a type (`{{typeName}}`) that is not an allowed block type for this field */
  'inputs.portable-text.invalid-value.disallowed-type.action': 'ಬ್ಲಾಕ್ ಅನ್ನು ತೆಗೆದುಹಾಕಿ',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` has a type (`{{typeName}}`) that is not an allowed block type for this field */
  'inputs.portable-text.invalid-value.disallowed-type.description':
    'ಕೀ <code>{{key}}</code> ಹೊಂದಿರುವ ಬ್ಲಾಕ್ <code>{{typeName}}</code> ಪ್ರಕಾರದಲ್ಲಿದೆ, ಇದು ಸ್ಕೀಮಾದಿಂದ ಅನುಮತಿಸಲಾಗಿಲ್ಲ.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` contains no children */
  'inputs.portable-text.invalid-value.empty-children.action': 'ಖಾಲಿ ಪಠ್ಯ ಸ್ಪ್ಯಾನ್ ಅನ್ನು ಸೇರಿಸಿ',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` contains no children */
  'inputs.portable-text.invalid-value.empty-children.description':
    'ಕೀ <code>{{key}}</code> ಹೊಂದಿರುವ ಪಠ್ಯ ಬ್ಲಾಕ್ ಯಾವುದೇ ಪಠ್ಯ ಸ್ಪ್ಯಾನ್‌ಗಳನ್ನು ಹೊಂದಿಲ್ಲ.',
  /** Label for the button to ignore invalid values in the Portable Text editor */
  'inputs.portable-text.invalid-value.ignore-button.text': 'ಅಗ್ರಾಹ್ಯಗೊಳಿಸಿ',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` has a `_type` property that is set to `block`, but the block type defined in schema has a different name (`{{expectedTypeName}}`) */
  'inputs.portable-text.invalid-value.incorrect-block-type.action':
    'ಪ್ರಕಾರ <code>{{expectedTypeName}}</code> ಬಳಸಿ',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` has a `_type` property that is set to `block`, but the block type defined in schema has a different name (`{{expectedTypeName}}`) */
  'inputs.portable-text.invalid-value.incorrect-block-type.description':
    'ಕೀ <code>{{key}}</code> ಹೊಂದಿರುವ ಬ್ಲಾಕ್ ಅಸಮರ್ಪಕ ಪ್ರಕಾರದ ಹೆಸರನ್ನು ಹೊಂದಿದೆ. ಸ್ಕೀಮಾ ಪ್ರಕಾರ, ಇದು <code>{{expectedTypeName}}</code> ಆಗಿರಬೇಕು.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` has a span with key `{{childKey}}` that has a missing or invalid `text` property */
  'inputs.portable-text.invalid-value.invalid-span-text.action': 'ಖಾಲಿ ಪಠ್ಯ ಮೌಲ್ಯವನ್ನು ಹೊಂದಿಸಿ',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` has a span with key `{{childKey}}` that has a missing or invalid `text` property */
  'inputs.portable-text.invalid-value.invalid-span-text.description':
    'ಕೀ <code>{{key}}</code> ಹೊಂದಿರುವ ಬ್ಲಾಕ್ ನ ಸ್ಪ್ಯಾನ್ ಕೀ {{childKey}} ಅಸಮರ್ಪಕ ಅಥವಾ ಕಾಣೆಯಾದ <code>text</code> ಗುಣಧರ್ಮವನ್ನು ಹೊಂದಿದೆ.',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` is missing a `_type` property, but seems to be a block of type `{{expectedTypeName}}` */
  'inputs.portable-text.invalid-value.missing-block-type.action':
    'ಪ್ರಕಾರ <code>{{expectedTypeName}}</code> ಬಳಸಿ',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` is missing a `_type` property, but seems to be a block of type `{{expectedTypeName}}` */
  'inputs.portable-text.invalid-value.missing-block-type.description':
    'ಕೀ <code>{{key}}</code> ಹೊಂದಿರುವ ಬ್ಲಾಕ್ ಪ್ರಕಾರದ ಹೆಸರನ್ನು ಕಾಣಿಸಿಲ್ಲ. ಸ್ಕೀಮಾ ಪ್ರಕಾರ, ಇದು <code>{{expectedTypeName}}</code> ಆಗಿರಬೇಕು.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` has a child at `{{index}}` which is missing `_key` property */
  'inputs.portable-text.invalid-value.missing-child-key.action': 'ಯಾದೃಚ್ಛಿಕ ಕೀ ನೀಡಿ',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` has a child at `{{index}}` which is missing `_key` property */
  'inputs.portable-text.invalid-value.missing-child-key.description':
    'ಕೀ <code>{{key}}</code> ಹೊಂದಿರುವ ಬ್ಲಾಕ್ ನ ಸೂಚ್ಯಂಕ <code>{{index}}</code> ನಲ್ಲಿರುವ ಮಗುವು <code>_key</code> ಗುಣಧರ್ಮವನ್ನು ಕಾಣಿಸಿಲ್ಲ.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` has a child with key `{{childKey}}` which is missing a `_type` property */
  'inputs.portable-text.invalid-value.missing-child-type.action': 'ವಸ್ತುವನ್ನು ತೆಗೆದುಹಾಕಿ',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` has a child with key `{{childKey}}` which is missing a `_type` property */
  'inputs.portable-text.invalid-value.missing-child-type.description':
    'ಕೀ {{childKey}} ಹೊಂದಿರುವ ಬ್ಲಾಕ್ ಕೀ <code>{{key}}</code> ಯ ಮಗುವು <code>_type</code> ಗುಣಧರ್ಮವನ್ನು ಕಾಣಿಸಿಲ್ಲ.',
  /** Action presented when the Portable Text field value is invalid, when child at `{{index}}` is missing the required `_key` property */
  'inputs.portable-text.invalid-value.missing-key.action': 'ಯಾದೃಚ್ಛಿಕ ಕೀ ನೀಡಿ',
  /** Text explaining that the Portable Text field value is invalid, when child at `{{index}}` is missing the required `_key` property */
  'inputs.portable-text.invalid-value.missing-key.description':
    'ಸೂಚ್ಯಂಕ <code>{{index}}</code> ನಲ್ಲಿರುವ ಬ್ಲಾಕ್ ಅಗತ್ಯವಾದ <code>_key</code> ಗುಣಧರ್ಮವನ್ನು ಕಾಣಿಸಿಲ್ಲ.',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` has a missing or invalid `children` property */
  'inputs.portable-text.invalid-value.missing-or-invalid-children.action': 'ಬ್ಲಾಕ್ ಅನ್ನು ತೆಗೆದುಹಾಕಿ',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` has a missing or invalid `children` property */
  'inputs.portable-text.invalid-value.missing-or-invalid-children.description':
    'ಕೀ <code>{{key}}</code> ಹೊಂದಿರುವ ಪಠ್ಯ ಬ್ಲಾಕ್ ಅಸಮರ್ಪಕ ಅಥವಾ ಕಾಣೆಯಾದ `children` ಗುಣಧರ್ಮವನ್ನು ಹೊಂದಿದೆ.',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` has a missing or invalid `markDefs` property */
  'inputs.portable-text.invalid-value.missing-or-invalid-markdefs.action': 'ಗುಣಧರ್ಮ ಸೇರಿಸಿ',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` has a missing or invalid `markDefs` property */
  'inputs.portable-text.invalid-value.missing-or-invalid-markdefs.description':
    'ಕೀ <code>{{key}}</code> ಹೊಂದಿರುವ ಪಠ್ಯ ಬ್ಲಾಕ್ ಅಸಮರ್ಪಕ ಅಥವಾ ಕಾಣೆಯಾದ `markDefs` ಗುಣಧರ್ಮವನ್ನು ಹೊಂದಿದೆ.',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` is missing a `_type` property  */
  'inputs.portable-text.invalid-value.missing-type.action': 'ಬ್ಲಾಕ್ ಅನ್ನು ತೆಗೆದುಹಾಕಿ',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` is missing a `_type` property  */
  'inputs.portable-text.invalid-value.missing-type.description':
    'ಕೀ <code>{{key}}</code> ಹೊಂದಿರುವ ಬ್ಲಾಕ್ ಗೆ ಒಂದು ಟೈಪ್ ಹೆಸರು ಇಲ್ಲ.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` contains a non-object child at index `{{index}}` */
  'inputs.portable-text.invalid-value.non-object-child.action': 'ಐಟಂ ತೆಗೆದುಹಾಕಿ',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` contains a non-object child at index `{{index}}` */
  'inputs.portable-text.invalid-value.non-object-child.description':
    'ಕೀ <code>{{key}}</code> ಹೊಂದಿರುವ ಬ್ಲಾಕ್ ನ ಸೂಚಿಸುವ <code>{{index}}</code> ನಲ್ಲಿರುವ ಮಗುವು ಒಂದು ವಸ್ತುವಲ್ಲ.',
  /** Action presented when the Portable Text field value is invalid, when the Portable Text field is not an array, or the array is empty */
  'inputs.portable-text.invalid-value.not-an-array.action': 'ಮೌಲ್ಯವನ್ನು ಅನ್ಸೆಟ್ ಮಾಡಿ',
  /** Text explaining that the Portable Text field value is invalid, when the Portable Text field is not an array, or the array is empty */
  'inputs.portable-text.invalid-value.not-an-array.description':
    'ಮೌಲ್ಯವು ಪೋರ್ಟಬಲ್ ಟೆಕ್ಸ್ಟ್ ಬ್ಲಾಕ್ಸ್ ಗಳ ಒಂದು ಸರಣಿ ಅಥವಾ ಅನಿರ್ಧಿಷ್ಟವಾಗಿರಬೇಕು.',
  /** Action presented when the Portable Text field value is invalid, when child at `{{index}}` is not an object */
  'inputs.portable-text.invalid-value.not-an-object.action': 'ಐಟಂ ತೆಗೆದುಹಾಕಿ',
  /** Text explaining that the Portable Text field value is invalid, when child at `{{index}}` is not an object */
  'inputs.portable-text.invalid-value.not-an-object.description':
    'ಸೂಚಿಸುವ <code>{{index}}</code> ನಲ್ಲಿರುವ ಐಟಂ ಒಂದು ವಸ್ತುವಲ್ಲ,.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` contains marks (`{{orphanedMarks}}`) that are not supported by the current schema */
  'inputs.portable-text.invalid-value.orphaned-marks.action': 'ಅನುಮತಿಯಿಲ್ಲದ ಗುರುತುಗಳನ್ನು ತೆಗೆದುಹಾಕಿ',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` contains marks (`{{orphanedMarks}}`) that are not supported by the current schema */
  'inputs.portable-text.invalid-value.orphaned-marks.description':
    'ಕೀ <code>{{key}}</code> ಹೊಂದಿರುವ ಟೆಕ್ಸ್ಟ್ ಬ್ಲಾಕ್ ಗುರುತುಗಳನ್ನು <code>({{orphanedMarks, list}})</code> ಯೋಜನೆಯಿಂದ ಅನುಮತಿಯಿಲ್ಲದವುಗಳನ್ನು ಹೊಂದಿದೆ.',
  /** Title for the alert indicating that the Portable Text field has an invalid value */
  'inputs.portable-text.invalid-value.title': 'ಅಮಾನ್ಯ ಪೋರ್ಟಬಲ್ ಟೆಕ್ಸ್ಟ್ ಮೌಲ್ಯ',
  /** Title of "bulleted" list type */
  'inputs.portable-text.list-type.bullet': 'ಬುಲೆಟ್ ಪಟ್ಟಿ',
  /** Title of numbered list type */
  'inputs.portable-text.list-type.number': 'ಸಂಖ್ಯಾ ಪಟ್ಟಿ',
  /** Title of the "h1" block style */
  'inputs.portable-text.style.h1': 'ಶೀರ್ಷಿಕೆ 1',
  /** Title of the "h2" block style */
  'inputs.portable-text.style.h2': 'ಶೀರ್ಷಿಕೆ 2',
  /** Title of the "h3" block style */
  'inputs.portable-text.style.h3': 'ಶೀರ್ಷಿಕೆ 3',
  /** Title of the "h4" block style */
  'inputs.portable-text.style.h4': 'ಶೀರ್ಷಿಕೆ 4',
  /** Title of the "h5" block style */
  'inputs.portable-text.style.h5': 'ಶೀರ್ಷಿಕೆ 5',
  /** Title of the "h6" block style */
  'inputs.portable-text.style.h6': 'ಶೀರ್ಷಿಕೆ 6',
  /** Title shown when multiple blocks of varying styles is selected */
  'inputs.portable-text.style.multiple': 'ಬಹುವಿಧ',
  /** Title of fallback when no style is given for a block */
  'inputs.portable-text.style.none': 'ಶೈಲಿ ಇಲ್ಲ',
  /** Title of the "normal" block style */
  'inputs.portable-text.style.normal': 'ಸಾಮಾನ್ಯ',
  /** Title of the "quote" block style */
  'inputs.portable-text.style.quote': 'ಉಲ್ಲೇಖ',
  /** Label for the table lane that appends a column */
  'inputs.portable-text.table.add-column': 'ಕೊನೆಯಲ್ಲಿ ಕಾಲಮ್ ಸೇರಿಸಿ',
  /** Label for the table lane that appends a row */
  'inputs.portable-text.table.add-row': 'ಕೊನೆಯಲ್ಲಿ ಸಾಲು ಸೇರಿಸಿ',
  /** Aria label for a table column's drag/select handle */
  'inputs.portable-text.table.column-handle': 'ಕಾಲಮ್ ಹ್ಯಾಂಡಲ್',
  /** Label for the trash chip that deletes the selected column */
  'inputs.portable-text.table.delete-column': 'ಕಾಲಮ್ ಅಳಿಸಿ',
  /** Label for the trash chip that deletes the selected row */
  'inputs.portable-text.table.delete-row': 'ಸಾಲು ಅಳಿಸಿ',
  /** Label for the table menu item that deletes the table */
  'inputs.portable-text.table.delete-table': 'ಟೇಬಲ್ ಅಳಿಸಿ',
  /** Label for the table menu's header row toggle */
  'inputs.portable-text.table.header-row': 'ಹೆಡರ್ ಸಾಲು',
  /** Aria label for the dots that insert a row or column at a boundary */
  'inputs.portable-text.table.insert-here': 'ಇಲ್ಲಿ ಸೇರಿಸಿ',
  /** Aria label for the table menu button */
  'inputs.portable-text.table.menu-aria-label': 'ಟೇಬಲ್ ಆಯ್ಕೆಗಳು',
  /** Aria label for a table row's drag/select handle */
  'inputs.portable-text.table.row-handle': 'ಸಾಲು ಹ್ಯಾಂಡಲ್',
  /** Label for the table menu item that selects the whole table */
  'inputs.portable-text.table.select-table': 'ಟೇಬಲ್ ಆಯ್ಕೆಮಾಡಿ',
  /** Tooltip on text whose annotation type is not defined in the schema */
  'inputs.portable-text.unknown-value.annotation': 'ಸ್ಕೀಮಾದಲ್ಲಿ ಟಿಪ್ಪಣಿ ವ್ಯಾಖ್ಯಾನಿಸಲಾಗಿಲ್ಲ: {{name}}',
  /** Tooltip on a block whose list type is not defined in the schema */
  'inputs.portable-text.unknown-value.list-item': 'ಸ್ಕೀಮಾದಲ್ಲಿ ಪಟ್ಟಿ ಪ್ರಕಾರ ವ್ಯಾಖ್ಯಾನಿಸಲಾಗಿಲ್ಲ: {{name}}',
  /** Tooltip on text carrying a mark that is not defined in the schema */
  'inputs.portable-text.unknown-value.mark': 'ಸ್ಕೀಮಾದಲ್ಲಿ ಮಾರ್ಕ್ ಅನ್ನು ವ್ಯಾಖ್ಯಾನಿಸಲಾಗಿಲ್ಲ: {{name}}',
  /** Tooltip on a block whose style is not defined in the schema */
  'inputs.portable-text.unknown-value.style': 'ಸ್ಕೀಮಾದಲ್ಲಿ ಶೈಲಿಯನ್ನು ವ್ಯಾಖ್ಯಾನಿಸಲಾಗಿಲ್ಲ: {{name}}',
  /** Label for action to clear the current value of the reference field */
  'inputs.reference.action.clear': 'ಸ್ಪಷ್ಟ',
  /** Label for action to copy the current item (used within arrays) */
  'inputs.reference.action.copy': 'ನಕಲಿಸಿ',
  /** Label for action to create a new document from the reference input */
  'inputs.reference.action.create-new-document': 'ರಚಿಸಿ',
  /** Label for action to create a new document from the reference input, when there are multiple templates or document types to choose from */
  'inputs.reference.action.create-new-document-select': 'ರಚಿಸಿ…',
  /** Label for action to duplicate the current item to a new item (used within arrays) */
  'inputs.reference.action.duplicate': 'ನಕಲಿಸಿ',
  /** Label for action that opens the referenced document in a new tab */
  'inputs.reference.action.open-in-new-tab': 'ಹೊಸ ಟ್ಯಾಬ್‌ನಲ್ಲಿ ತೆರೆ',
  /** Label for action to remove the reference from an array */
  'inputs.reference.action.remove': 'ತೆಗೆದುಹಾಕಿ',
  /** Label for action to replace the current value of the field */
  'inputs.reference.action.replace': 'ಬದಲಾಯಿಸಿ',
  /** Label for action to cancel a previously initiated replace action  */
  'inputs.reference.action.replace-cancel': 'ಬದಲಾವಣೆ ರದ್ದುಮಾಡಿ',
  /** The cross-dataset reference field currently has a reference, but the feature has been disabled since it was created. This explains what can/cannot be done in its current state. */
  'inputs.reference.cross-dataset.feature-disabled-actions':
    'ಈ ಕ್ಷೇತ್ರದ ಮೌಲ್ಯವನ್ನು ನೀವು ಇನ್ನೂ ಅಳಿಸಬಹುದು, ಆದರೆ ಫೀಚರ್ ನಿಷ್ಕ್ರಿಯಗೊಂಡಿರುವವರೆಗೆ ಇದನ್ನು ಬೇರೆ ದಾಖಲೆಗೆ ಬದಲಾಯಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ.',
  /** A cross-dataset reference field exists but the feature has been disabled. A <DocumentationLink> component is available. */
  'inputs.reference.cross-dataset.feature-disabled-description':
    'ಈ ಫೀಚರ್ ನಿಷ್ಕ್ರಿಯಗೊಂಡಿದೆ. ಹೇಗೆ ಸಕ್ರಿಯಗೊಳಿಸುವುದು ಎಂದು <DocumentationLink>ದಾಖಲೆಗಳಲ್ಲಿ</DocumentationLink> ಓದಿ.',
  /** Title for a warning telling the user that the current project does not have the "cross dataset references" feature */
  'inputs.reference.cross-dataset.feature-unavailable-title': 'ಲಭ್ಯವಿಲ್ಲದ ಫೀಚರ್: ಅಡ್ಡ ಡೇಟಾಸೆಟ್ ಉಲ್ಲೇಖ',
  /** The cross-dataset reference points to a document with an invalid type  */
  'inputs.reference.cross-dataset.invalid-type':
    'ಉಲ್ಲೇಖಿತ ದಾಖಲೆ ಅಮಾನ್ಯ ಪ್ರಕಾರದದ್ದು ({{typeName}}) <JsonValue/>',
  /** The referenced document will open in a new tab (due to external studio) */
  'inputs.reference.document-opens-in-new-tab': 'ಈ ದಾಖಲೆ ಹೊಸ ಟ್ಯಾಬ್‌ನಲ್ಲಿ ತೆರೆಯುತ್ತದೆ',
  /** Error title for when the document is unavailable (for any possible reason) */
  'inputs.reference.error.document-unavailable-title': 'ದಾಖಲೆ ಲಭ್ಯವಿಲ್ಲ',
  /** Error title for when the referenced document failed to be loaded */
  'inputs.reference.error.failed-to-load-document-title': 'ಉಲ್ಲೇಖಿತ ದಾಖಲೆಯನ್ನು ಲೋಡ್ ಮಾಡಲು ವಿಫಲವಾಗಿದೆ',
  /** Error title for when the reference search returned a document that is not an allowed type for the field */
  'inputs.reference.error.invalid-search-result-type-title':
    'ಹುಡುಕಾಟ ಒಂದು ಅಮಾನ್ಯ ಪ್ರಕಾರವನ್ನು ಹಿಂತಿರುಗಿಸಿದೆ ಈ ಉಲ್ಲೇಖಕ್ಕೆ: "{{returnedType}}"',
  /** Error description for when the document referenced is not one of the types declared as allowed target types in schema */
  'inputs.reference.error.invalid-type-description':
    'ಉಲ್ಲೇಖಿತ ದಾಖಲೆ (<code>{{documentId}}</code>) ಪ್ರಕಾರ <code>{{actualType}}</code>. ಸ್ಕೀಮಾ ಪ್ರಕಾರ, ಉಲ್ಲೇಖಿತ ದಾಖಲೆಗಳು ಕೇವಲ ಪ್ರಕಾರ <AllowedTypes /> ಇರಬೇಕು.',
  /** Error title for when the document referenced is not one of the types declared as allowed target types in schema */
  'inputs.reference.error.invalid-type-title': 'ಅಮಾನ್ಯ ಪ್ರಕಾರದ ದಾಖಲೆ',
  /** Error description for when the user does not have permissions to read the referenced document */
  'inputs.reference.error.missing-read-permissions-description':
    'ಅಪರ್ಯಾಪ್ತ ಅನುಮತಿಗಳಿಂದಾಗಿ ಉಲ್ಲೇಖಿತ ದಾಖಲೆಯನ್ನು ಪ್ರವೇಶಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ',
  /** Error title for when the user does not have permissions to read the referenced document */
  'inputs.reference.error.missing-read-permissions-title': 'ಅಪರ್ಯಾಪ್ತ ಅನುಮತಿಗಳು',
  /** Error description for when the current reference value points to a document that does not exist (on weak references) */
  'inputs.reference.error.nonexistent-document-description':
    'ಉಲ್ಲೇಖಿತ ದಾಖಲೆ ಇಲ್ಲ (ID: <code>{{documentId}}</code>). ನೀವು ಉಲ್ಲೇಖವನ್ನು ಅಳಿಸಬಹುದು ಅಥವಾ ಇನ್ನೊಂದು ದಾಖಲೆಯೊಂದಿಗೆ ಬದಲಾಯಿಸಬಹುದು.',
  /** Error title for when the current reference value points to a document that does not exist (on weak references) */
  'inputs.reference.error.nonexistent-document-title': 'ಕಂಡುಬಂದಿಲ್ಲ',
  /** Label for button that clears the reference when it points to a document that does not exist (on weak references) */
  'inputs.reference.error.nonexistent-document.clear-button-label': 'ಸ್ಪಷ್ಟ',
  /** Error title for when the search for a reference failed. Note that the message sent by the backend may not be localized. */
  'inputs.reference.error.search-failed-title': 'ಉಲ್ಲೇಖ ಹುಡುಕಾಟ ವಿಫಲವಾಗಿದೆ',
  /** Label for when the GDR points to an invalid type  */
  'inputs.reference.global.invalid-type': 'ಉಲ್ಲೇಖಿಸಿದ ದಾಖಲೆ ಅಮಾನ್ಯ ಪ್ರಕಾರದ್ದು ({{typeName}})',
  /** Alternative text for the image shown in cross-dataset reference input */
  'inputs.reference.image-preview-alt-text': 'ಉಲ್ಲೇಖಿತ ದಾಖಲೆಯ ಚಿತ್ರ ಪೂರ್ವನೋಟ',
  /** Description for alert shown when a reference in a live-edit document is marked as being weak, the referenced document exists, AND the reference is supposed to be have been strengthened on publish */
  'inputs.reference.incomplete-reference.finalize-action-description':
    '<strong>{{referencedDocument}}</strong> ಪ್ರಕಟಿಸಲಾಗಿದೆ ಮತ್ತು ಈ ಉಲ್ಲೇಖವನ್ನು ಈಗ ಅಂತಿಮಗೊಳಿಸಬೇಕು.',
  /** Title for alert shown when a reference in a live-edit document is marked as being weak, the referenced document exists, AND the reference is supposed to be have been strengthened on publish */
  'inputs.reference.incomplete-reference.finalize-action-title': 'ಉಲ್ಲೇಖವನ್ನು ಅಂತಿಮಗೊಳಿಸಿ',
  /** Description for alert shown when a reference in a live-edit document points to a document that exists and has been published, but the reference is still marked as weak */
  'inputs.reference.incomplete-reference.strengthen-action-description':
    '<strong>{{referencedDocument}}</strong> ಪ್ರಕಟಿಸಲಾಗಿದೆ ಮತ್ತು ಈ ಉಲ್ಲೇಖವನ್ನು ಈಗ ಬಲವಾದ ಉಲ್ಲೇಖವಾಗಿ ಪರಿವರ್ತಿಸಬೇಕು.',
  /** Title for alert shown when a reference in a live-edit document points to a document that exists and has been published, but the reference is still marked as weak */
  'inputs.reference.incomplete-reference.strengthen-action-title': 'ಬಲವಾದ ಉಲ್ಲೇಖಕ್ಕೆ ಪರಿವರ್ತಿಸಿ',
  /** Label for button that triggers the action that strengthen a reference */
  'inputs.reference.incomplete-reference.strengthen-button-label': 'ಬಲವಾದ ಉಲ್ಲೇಖಕ್ಕೆ ಪರಿವರ್ತಿಸಿ',
  /** Label for button that triggers a retry attempt for reference metadata  */
  'inputs.reference.metadata-error.retry-button-label': 'ಮರುಪ್ರಯತ್ನಿಸಿ',
  /** Title for alert shown when reference metadata fails to be loaded */
  'inputs.reference.metadata-error.title': 'ಉಲ್ಲೇಖ ಮೆಟಾಡೇಟಾ ಲೋಡ್ ಮಾಡಲು ಅಸಾಧ್ಯ',
  /** Message shown when no documents were found that matched the given search string */
  'inputs.reference.no-results-for-query':
    '<strong>“{{searchTerm}}”</strong> ಗೆ ಯಾವುದೇ ಫಲಿತಾಂಶಗಳು ಇಲ್ಲ',
  /** Text for tooltip showing when a document was edited, using relative time (eg "how long ago was it edited?") */
  'inputs.reference.preview.edited-at-time': '<RelativeTime/> ಸಂಪಾದಿಸಲಾಗಿದೆ',
  /** Accessibility label for icon indicating that document does _not_ have any unpublished changes */
  'inputs.reference.preview.has-no-unpublished-changes-aria-label': 'ಅಪ್ರಕಟಿತ ಸಂಪಾದನೆಗಳು ಇಲ್ಲ',
  /** Accessibility label for icon indicating that document has unpublished changes */
  'inputs.reference.preview.has-unpublished-changes-aria-label': 'ಸಂಪಾದಿಸಲಾಗಿದೆ',
  /** Accessibility label for icon indicating that document does _not_ have a published version */
  'inputs.reference.preview.is-not-published-aria-label': 'ಪ್ರಕಟಿಸಲಾಗಿಲ್ಲ',
  /** Accessibility label for icon indicating that document has a published version */
  'inputs.reference.preview.is-published-aria-label': 'ಪ್ರಕಟಿಸಲಾಗಿದೆ',
  /** Text for tooltip indicating that a document has no unpublished edits */
  'inputs.reference.preview.no-unpublished-edits': 'ಅಪ್ರಕಟಿತ ಸಂಪಾದನೆಗಳು ಇಲ್ಲ',
  /** Text for tooltip indicating that a document has not yet been published */
  'inputs.reference.preview.not-published': 'ಪ್ರಕಟಿಸಲಾಗಿಲ್ಲ',
  /** Text for tooltip showing when a document was published, using relative time (eg "how long ago was it published?") */
  'inputs.reference.preview.published-at-time': '<RelativeTime/> ಪ್ರಕಟಿಸಲಾಗಿದೆ',
  /** The referenced document no longer exist and might have been deleted (for weak references) */
  'inputs.reference.referenced-document-does-not-exist':
    'ಉಲ್ಲೇಖಿತ ದಾಖಲೆ ಇನ್ನು ಇಲ್ಲ ಮತ್ತು ಅದು ಅಳಿಸಲಾಗಿರಬಹುದು (ದಾಖಲೆ ID: <code>{{documentId}}</code>).',
  /** The referenced document could not be displayed to the user because of insufficient permissions */
  'inputs.reference.referenced-document-insufficient-permissions':
    'ಅಪರ್ಯಾಪ್ತ ಅನುಮತಿಗಳಿಂದಾಗಿ ಉಲ್ಲೇಖಿತ ದಾಖಲೆಯನ್ನು ಪ್ರವೇಶಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ',
  /** Label for when the reference input is resolving the initial value for an item */
  'inputs.reference.resolving-initial-value': 'ಪ್ರಾರಂಭಿಕ ಮೌಲ್ಯ ಪರಿಹರಿಸುತ್ತಿದೆ…',
  /** Placeholder shown in a reference input with no current value */
  'inputs.reference.search-placeholder': 'ಹುಡುಕಲು ಟೈಪ್ ಮಾಡಿ',
  /** Explanation of the consequences of leaving the reference as strong instead of weak */
  'inputs.reference.strength-mismatch.is-strong-consquences':
    'ಈ ಉಲ್ಲೇಖವನ್ನು ತೆಗೆದುಹಾಕದೆ ಅಥವಾ ಅದನ್ನು ದುರ್ಬಲವಾಗಿಸದೆ ಉಲ್ಲೇಖಿತ ದಾಖಲೆಯನ್ನು ಅಳಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ.',
  /** Description for alert shown when a reference is supposed to be weak, but the actual value is strong */
  'inputs.reference.strength-mismatch.is-strong-description':
    'ಈ ಉಲ್ಲೇಖ <em>ಬಲವಾದ</em>ದು, ಆದರೆ ಪ್ರಸ್ತುತ ಸ್ಕೀಮಾ ಪ್ರಕಾರ ಅದು <em>ದುರ್ಬಲ</em>ವಾಗಿರಬೇಕು.',
  /** Explanation of the consequences of leaving the reference as weak instead of strong */
  'inputs.reference.strength-mismatch.is-weak-consquences':
    'ಇದು ಈ ಉಲ್ಲೇಖವನ್ನು ಮೊದಲು ತೆಗೆದುಹಾಕದೆ ಉಲ್ಲೇಖಿತ ದಾಖಲೆಯನ್ನು ಅಳಿಸಲು ಸಾಧ್ಯವಾಗಿಸುತ್ತದೆ, ಇದು ಈ ಕ್ಷೇತ್ರವನ್ನು ಅಸ್ತಿತ್ವವಿಲ್ಲದ ದಾಖಲೆಗೆ ಉಲ್ಲೇಖಿಸುತ್ತದೆ.',
  /** Description for alert shown when a reference is supposed to be strong, but the actual value is weak */
  'inputs.reference.strength-mismatch.is-weak-description':
    'ಈ ಉಲ್ಲೇಖ <em>ದುರ್ಬಲ</em>ವಾದುದು, ಆದರೆ ಪ್ರಸ್ತುತ ಸ್ಕೀಮಾ ಪ್ರಕಾರ ಅದು <em>ಬಲವಾದ</em>ವಾಗಿರಬೇಕು.',
  /** Label for button that triggers the action that strengthens a reference on strength mismatch */
  'inputs.reference.strength-mismatch.strengthen-button-label': 'ಬಲವಾದ ಉಲ್ಲೇಖಕ್ಕೆ ಪರಿವರ್ತಿಸಿ',
  /** Title for alert shown when a reference is supposed to be weak/strong, but the actual value is the opposite of what it is supposed to be */
  'inputs.reference.strength-mismatch.title': 'ಉಲ್ಲೇಖದ ಬಲದ ಅಸಮತೋಲನ',
  /** Label for button that triggers the action that weakens a reference on strength mismatch */
  'inputs.reference.strength-mismatch.weaken-button-label': 'ದುರ್ಬಲ ಉಲ್ಲೇಖಕ್ಕೆ ಪರಿವರ್ತಿಸಿ',
  /** Label for action to clear the current value of the select field */
  'inputs.select.action.clear': 'ಅಳಿಸಿ',
  /** Action message for generating the slug */
  'inputs.slug.action.generate': 'ಉತ್ಪನ್ನಮಾಡಿ',
  /** Loading message for when the input is actively generating a slug */
  'inputs.slug.action.generating': 'ರೂಪಿಸುತ್ತಿದೆ…',
  /** Error message for when the source to generate a slug from is missing */
  'inputs.slug.error.missing-source': 'ಮೂಲ ಕಾಣೆಯಾಗಿದೆ. ಸ್ಕೀಮಾದಲ್ಲಿ {{schemaType}} ಮೇಲೆ ಮೂಲವನ್ನು ಪರಿಶೀಲಿಸಿ',
  /** Placeholder for an empty tag input */
  'inputs.tags.placeholder': 'ಟ್ಯಾಗ್ ನಮೂದಿಸಿ ಮತ್ತು ENTER ಒತ್ತಿ…',
  /** Placeholder for an empty tag input on touch devices */
  'inputs.tags.placeholder_touch': 'ಟ್ಯಾಗ್ ನಮೂದಿಸಿ…',
  /** Convert to `{{targetType}}` */
  'inputs.untyped-value.convert-button.text': '{{targetType}} ಗೆ ಪರಿವರ್ತಿಸಿ',
  /** Encountered an object value without a <code>_type</code> property. */
  'inputs.untyped-value.description': '<code>_type</code> ಗುಣಲಕ್ಷಣವಿಲ್ಲದ ವಸ್ತು ಮೌಲ್ಯವನ್ನು ಎದುರಿಸಲಾಗಿದೆ.',
  /** Either remove the <code>name</code> property of the object declaration, or set <code>_type</code> property on items. */
  'inputs.untyped-value.details.description':
    'ವಸ್ತು ಘೋಷಣೆಯ <code>name</code> ಗುಣಲಕ್ಷಣವನ್ನು ತೆಗೆದುಹಾಕಿ, ಅಥವಾ ವಸ್ತುಗಳ ಮೇಲೆ <code>_type</code> ಗುಣಲಕ್ಷಣವನ್ನು ಹೊಂದಿಸಿ.',
  /** Current value (<code>object</code>): */
  'inputs.untyped-value.details.json-dump-prefix': 'ಪ್ರಸ್ತುತ ಮೌಲ್ಯ (<code>ವಸ್ತು</code>):',
  /** The following types are valid here according to schema: */
  'inputs.untyped-value.details.multi-type-description': 'ಸ್ಕೀಮಾದ ಪ್ರಕಾರ ಇಲ್ಲಿ ಈ ಕೆಳಗಿನ ವಿಧಗಳು ಸರಿಯಾಗಿವೆ:',
  /** Developer info */
  'inputs.untyped-value.details.title': 'ಡೆವಲಪರ್ ಮಾಹಿತಿ',
  /** Property value missing <code>_type</code> */
  'inputs.untyped-value.title': 'ಗುಣಲಕ್ಷಣ ಮೌಲ್ಯದಲ್ಲಿ <code>_type</code> ಕಾಣೆಯಾಗಿದೆ',
  /** Unset value */
  'inputs.untyped-value.unset-item-button.text': 'ಮೌಲ್ಯವನ್ನು ಅನ್ಸೆಟ್ ಮಾಡಿ',
  /** Select video */
  'inputs.video.select-dialog.title': '"{{targetTitle}}" ಗಾಗಿ ವೀಡಿಯೊ ಆಯ್ಕೆ ಮಾಡಿ',

  /** The fallback explanation if no context is provided */
  'insufficient-permissions-message.not-authorized-explanation': 'ಈ ಸೌಲಭ್ಯಕ್ಕೆ ಪ್ರವೇಶಿಸಲು ನಿಮಗೆ ಅನುಮತಿ ಇಲ್ಲ.',
  /** The explanation when unable to create any document at all */
  'insufficient-permissions-message.not-authorized-explanation_create-any-document':
    'ದಾಖಲೆಯನ್ನು ರಚಿಸಲು ನಿಮಗೆ ಅನುಮತಿ ಇಲ್ಲ.',
  /** The explanation when unable to create a particular document */
  'insufficient-permissions-message.not-authorized-explanation_create-document':
    'ಈ ದಾಖಲೆಯನ್ನು ರಚಿಸಲು ನಿಮಗೆ ಅನುಮತಿ ಇಲ್ಲ.',
  /** The explanation when unable to create a particular type of document */
  'insufficient-permissions-message.not-authorized-explanation_create-document-type':
    'ಈ ರೀತಿಯ ದಾಖಲೆಯನ್ನು ರಚಿಸಲು ನಿಮಗೆ ಅನುಮತಿ ಇಲ್ಲ.',
  /** The explanation when unable to create a new reference in a document */
  'insufficient-permissions-message.not-authorized-explanation_create-new-reference':
    'ಹೊಸ ಉಲ್ಲೇಖವನ್ನು ರಚಿಸಲು ನಿಮಗೆ ಅನುಮತಿ ಇಲ್ಲ.',
  /** The explanation when unable to delete a particular document */
  'insufficient-permissions-message.not-authorized-explanation_delete-document':
    'ಈ ದಾಖಲೆಯನ್ನು ಅಳಿಸಲು ನಿಮಗೆ ಅನುಮತಿ ಇಲ್ಲ.',
  /** The explanation when unable to delete a schedule on scheduled publishing */
  'insufficient-permissions-message.not-authorized-explanation_delete-schedules':
    'ವೇಳಾಪಟ್ಟಿಗಳನ್ನು ಅಳಿಸಲು ನಿಮಗೆ ಅನುಮತಿ ಇಲ್ಲ.',
  /** The explanation when unable to discard changes in a particular document */
  'insufficient-permissions-message.not-authorized-explanation_discard-changes':
    'ಈ ದಾಖಲೆಯಲ್ಲಿನ ಬದಲಾವಣೆಗಳನ್ನು ತ್ಯಜಿಸಲು ನಿಮಗೆ ಅನುಮತಿ ಇಲ್ಲ.',
  /** The explanation when unable to duplicate a particular document */
  'insufficient-permissions-message.not-authorized-explanation_duplicate-document':
    'ಈ ದಾಖಲೆಯನ್ನು ನಕಲಿಸಲು ನಿಮಗೆ ಅನುಮತಿ ಇಲ್ಲ.',
  /** The explanation when unable to edit a schedule on scheduled publishing */
  'insufficient-permissions-message.not-authorized-explanation_edit-schedules':
    'ವೇಳಾಪಟ್ಟಿಗಳನ್ನು ಸಂಪಾದಿಸಲು ನಿಮಗೆ ಅನುಮತಿ ಇಲ್ಲ.',
  /** The explanation when unable to execute a schedule on scheduled publishing */
  'insufficient-permissions-message.not-authorized-explanation_execute-schedules':
    'ವೇಳಾಪಟ್ಟಿಗಳನ್ನು ಜಾರಿಗೊಳಿಸಲು ನಿಮಗೆ ಅನುಮತಿ ಇಲ್ಲ.',
  /** The explanation when unable to publish a particular document */
  'insufficient-permissions-message.not-authorized-explanation_publish-document':
    'ಈ ದಾಖಲೆಯನ್ನು ಪ್ರಕಟಿಸಲು ನಿಮಗೆ ಅನುಮತಿ ಇಲ್ಲ.',
  /** The explanation when unable to unpublish a particular document */
  'insufficient-permissions-message.not-authorized-explanation_unpublish-document':
    'ಈ ದಾಖಲೆಯನ್ನು ಅಪ್ರಕಟಿಸಲು ನಿಮಗೆ ಅನುಮತಿ ಇಲ್ಲ.',
  /** Appears after the not-authorized message. Lists the current roles. */
  'insufficient-permissions-message.roles': 'ನಿಮ್ಮ ಪಾತ್ರಗಳು: <Roles/>',
  /** The title for the insufficient permissions message component */
  'insufficient-permissions-message.title': 'ಅಪರ್ಯಾಪ್ತ ಅನುಮತಿಗಳು',

  /** Body of the logged-out banner shown above the login form for an unknown reason */
  'login.logged-out.generic': 'ನಿಮ್ಮ ಸೆಷನ್ ಇನ್ನು ಮಾನ್ಯವಾಗಿಲ್ಲ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಸೈನ್ ಇನ್ ಮಾಡಿ.',
  /** Body of the logged-out banner shown above the login form when the session expired */
  'login.logged-out.session-expired': 'ನಿಮ್ಮ ಸೆಷನ್ ಅವಧಿ ಮೀರಿದೆ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಸೈನ್ ಇನ್ ಮಾಡಿ.',
  /** Title of the banner shown above the login form after the studio logs the user out */
  'login.logged-out.title': 'ನೀವು ಲಾಗ್ ಔಟ್ ಆಗಿದ್ದೀರಿ',
  /** Shown above the authorization server's reason when it refused the sign-in */
  'login.oauth.authorization-failed': 'ಸೈನ್ ಇನ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ',
  /** Reference below the reason the sign-in was refused, with the OAuth error code the authorization server returned (eg `invalid_target`) */
  'login.oauth.error-code': 'ದೋಷ ಕೋಡ್: {{code}}',
  /** Shown in place of the authorization server's reason when it refused to sign in to the workspace's project (`invalid_target`) */
  'login.oauth.invalid-target-hint':
    'ಈ ಖಾತೆಗೆ ಈ ಪ್ರಾಜೆಕ್ಟ್‌ಗೆ ಪ್ರವೇಶವಿಲ್ಲ, ಅಥವಾ ಈ Studio ಮೂಲಕ ಸೈನ್ ಇನ್ ಮಾಡಲು ಪ್ರಾಜೆಕ್ಟ್ ಅನುಮತಿಸುವುದಿಲ್ಲ. ಬೇರೆ ಖಾತೆಯಿಂದ ಸೈನ್ ಇನ್ ಮಾಡಿ, ಅಥವಾ ನಿಮ್ಮ ಪ್ರಾಜೆಕ್ಟ್ ನಿರ್ವಾಹಕರನ್ನು ಸಂಪರ್ಕಿಸಿ.',
  /** Button on the login screen of a Studio that signs in with OAuth */
  'login.oauth.sign-in': 'Sanity ಮೂಲಕ ಸೈನ್ ಇನ್ ಮಾಡಿ',
  /** Shown above the reason when the Studio could not start signing in with OAuth */
  'login.oauth.sign-in-failed': 'ಸೈನ್ ಇನ್ ಪ್ರಾರಂಭಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ',
  /** Heading on the login screen of a Studio that signs in with OAuth */
  'login.oauth.title': 'ಮುಂದುವರಿಯಲು ಸೈನ್ ಇನ್ ಮಾಡಿ',

  /** Unexpected error: `{{error}}` */
  'member-field-error.unexpected-error': 'ಅನಿರೀಕ್ಷಿತ ದೋಷ: {{error}}',

  /** Message shown in the releases and variants menus when the filter matches nothing. `{{filter}}` is the query. */
  'navbar.filter.no-matches': '"{{filter}}" ಗೆ ಯಾವುದೂ ಹೊಂದಿಕೆಯಾಗುತ್ತಿಲ್ಲ',
  /** Default option label when no variant is selected. */
  'navbar.variant.default': 'ಡೀಫಾಲ್ಟ್',
  /** Placeholder for the variant filter input in the dropdown. */
  'navbar.variant.filter-placeholder': 'ಪ್ರೇಕ್ಷಕರನ್ನು ಹುಡುಕಿ',
  /** New audience option label for the menu item dropdown in the variants selection menu. */
  'navbar.variant.menu.new-audience': 'ಹೊಸ ಪ್ರೇಕ್ಷಕರು',
  /** View all option label for the menu item dropdown in the variants selection menu. */
  'navbar.variant.menu.view-all': 'ಎಲ್ಲವನ್ನೂ ವೀಕ್ಷಿಸಿ',
  /** Tooltip for the link that opens an audience's page from the variants selection menu. */
  'navbar.variant.menu.view-variant': 'ಪ್ರೇಕ್ಷಕರನ್ನು ವೀಕ್ಷಿಸಿ',
  /** Accessible label for the link that opens an audience's page from the variants selection menu. */
  'navbar.variant.menu.view-variant-aria-label': 'ಪ್ರೇಕ್ಷಕರನ್ನು ವೀಕ್ಷಿಸಿ {{title}}',

  /** Text shown in warning when browser is using HTTP1 to communicate with the Sanity API */
  'network-check.slow-protocol-warning.description':
    'ನಿಮ್ಮ ಬ್ರೌಸರ್ ಸ್ಯಾನಿಟಿ ಜೊತೆ ಸಂವಹನ ಮಾಡಲು ಹಳೆಯ HTTP ಪ್ರೋಟೋಕಾಲ್ ಬಳಸುತ್ತಿದೆ. ಇದು ಗಣನೀಯವಾಗಿ ಕಾರ್ಯನಿರ್ವಹಣೆಯನ್ನು ಕುಂಠಿತಗೊಳಿಸಬಹುದು.',
  /** Text for link that takes the user to the Sanity documentation to learn more about the HTTP1 issue */
  'network-check.slow-protocol-warning.learn-more-button.text': 'ಇನ್ನಷ್ಟು ತಿಳಿಯಿರಿ',
  /** Tooltip for the link that takes the user to the Sanity documentation about the HTTP1 issue */
  'network-check.slow-protocol-warning.learn-more-button.tooltip':
    'Sanity ದಾಖಲೆಯನ್ನು ಹೊಸ ಟ್ಯಾಬ್‌ನಲ್ಲಿ ತೆರೆಯುತ್ತದೆ',
  /** Text for link that takes the user to the Sanity documentation to learn more about the HTTP1 issue */
  'network-check.slow-protocol-warning.snooze-button.text': 'ಈ ಸೆಷನ್‌ಗೆ ಮತ್ತೆ ತೋರಿಸಬೇಡ',
  /** Title text for the warning dialog when browser is using HTTP1 to communicate with the Sanity API */
  'network-check.slow-protocol-warning.title': 'ನೀವು ನಿಮ್ಮ ಬ್ರೇಕ್‌ಗಳನ್ನು ಹಾಕಿದ್ದೀರಿ',

  /** Button label for "Create new document" button */
  'new-document.button': 'ಸೃಷ್ಟಿಸಿ',
  /**
   * Tooltip message displayed when hovering/activating the "Create new document" action,
   * when there are templates/types available for creation
   */
  'new-document.create-new-document-label': 'ಹೊಸ ದಾಖಲೆ...',
  /** Placeholder for the "filter" input within the new document menu */
  'new-document.filter-placeholder': 'ಫಿಲ್ಟರ್',
  /** Loading indicator text within the new document menu */
  'new-document.loading': 'ಲೋಡಿಂಗ್...',
  /** Accessibility label for the list displaying options in the new document menu */
  'new-document.new-document-aria-label': 'ಹೊಸ ದಾಖಲೆ',
  /** Message for when there are no document type options in the new document menu */
  'new-document.no-document-types-found': 'ಯಾವುದೇ ದಾಖಲೆ ಪ್ರಕಾರಗಳು ಕಂಡುಬಂದಿಲ್ಲ',
  /**
   * Tooltip message displayed when hovering/activating the "Create new document" action,
   * when there are no templates/types to create from
   */
  'new-document.no-document-types-label': 'ದಾಖಲೆ ಪ್ರಕಾರಗಳು ಇಲ್ಲ',
  /** Message for when no results are found for a specific search query in the new document menu */
  'new-document.no-results': '<strong>{{searchQuery}}</strong> ಗಾಗಿ ಯಾವುದೇ ಫಲಿತಾಂಶಗಳು ಇಲ್ಲ',
  /** Aria label for the button that opens the "Create new document" popover/dialog */
  'new-document.open-dialog-aria-label': 'ಹೊಸ ದಾಖಲೆ ಸೃಷ್ಟಿಸಿ',
  /** Title for "Create new document" dialog */
  'new-document.title': 'ಹೊಸ ದಾಖಲೆ ಸೃಷ್ಟಿಸಿ',

  /** @deprecated Label for button that will make the browser reload when users' studio version is out-of-date */
  'package-version.new-package-available.reload-button': 'ಮರುಲೋಡ್ ಮಾಡಿ',
  /** @deprecated Title of the alert for studio users when packages in their studio are out-of-date */
  'package-version.new-package-available.title': 'Sanity Studio ನವೀಕರಿಸಲು ಸಿದ್ಧವಾಗಿದೆ!',

  /** Accessible name and tooltip for the button that clears the selected global perspective */
  'perspective.action.clear': 'ಆಯ್ಕೆಯನ್ನು ತೆರವುಗೊಳಿಸಿ',

  /** Label for action to invite members to the current studio project */
  'presence.action.manage-members': 'ಸದಸ್ಯರನ್ನು ನಿರ್ವಹಿಸಿ',
  /** Accessibility label for presence menu button */
  'presence.aria-label': 'ಜಾಗತಿಕ ಸಾನಿಧ್ಯ',
  /** Message description for when no one else is currently present */
  'presence.no-one-else-description': 'ಅವರ ಆನ್‌ಲೈನ್ ಸ್ಥಿತಿಯನ್ನು ನೋಡಲು ಜನರನ್ನು ಯೋಜನೆಗೆ ಆಹ್ವಾನಿಸಿ.',
  /** Message title for when no one else is currently present */
  'presence.no-one-else-title': 'ಇಲ್ಲಿ ಬೇರೆ ಯಾರೂ ಇಲ್ಲ',
  /** Message for when a user is not in a document (displayed in the global presence menu) */
  'presence.not-in-a-document': 'ದಾಖಲೆಯಲ್ಲಿ ಇಲ್ಲ',
  /** Tooltip content text for presence menu button */
  'presence.tooltip-content': 'ಇಲ್ಲಿ ಯಾರು ಇದ್ದಾರೆ',
  /** Tooltip text for document previews when one user is editing the document in a release */
  'presence.tooltip.one':
    '{{displayName}} ಅವರು ಇದೀಗ ಈ ಡಾಕ್ಯುಮೆಂಟ್ ಅನ್ನು "{{releaseTitle}}" ರಿಲೀಸ್‌ನಲ್ಲಿ ಸಂಪಾದಿಸುತ್ತಿದ್ದಾರೆ',
  /** Tooltip text for document previews when one user is editing a published or draft document */
  'presence.tooltip.one-without-release': '{{displayName}} ಅವರು ಇದೀಗ ಈ ಡಾಕ್ಯುಮೆಂಟ್ ಅನ್ನು ಸಂಪಾದಿಸುತ್ತಿದ್ದಾರೆ',
  /** Tooltip text for document previews when multiple users are editing the document */
  'presence.tooltip.other': undefined, // '{{count}} people are editing this document right now'
  /** Release title used in the document preview presence tooltip when the release has no title */
  'presence.tooltip.untitled-release': 'ಶೀರ್ಷಿಕೆರಹಿತ',

  /** Fallback title shown when a preview does not provide a title */
  'preview.default.title-fallback': 'ಶೀರ್ಷಿಕೆ ಇಲ್ಲ',
  /** Fallback preview value for types that have "no value" (eg null, undefined) */
  'preview.fallback.no-value': '(ಮೌಲ್ಯ ಇಲ್ಲ)',
  /** Alternative text for image being shown while image is being uploaded, in previews */
  'preview.image.file-is-being-uploaded.alt-text': 'ಪ್ರಸ್ತುತ ಅಪ್‌ಲೋಡ್ ಆಗುತ್ತಿರುವ ಚಿತ್ರ',

  /** Compact relative time in the past, in days, eg "3 days ago" (singular) */
  'relative-time.compact.days-ago_one': '{{count}} ದಿನದ ಹಿಂದೆ',
  /** Compact relative time in the past, in days, eg "3 days ago" (plural) */
  'relative-time.compact.days-ago_other': '{{count}} ದಿನಗಳ ಹಿಂದೆ',
  /** Compact relative time in the past, in hours, eg "3 hr ago" */
  'relative-time.compact.hours-ago': undefined, // '{{count}} hr ago'
  /** Compact relative time in the past, in minutes, eg "5 min ago" */
  'relative-time.compact.minutes-ago': undefined, // '{{count}} min ago'
  /** Compact relative time in the past, in months, eg "2 mo ago" */
  'relative-time.compact.months-ago': undefined, // '{{count}} mo ago'
  /** Compact relative time in the past, in weeks, eg "2 wk ago" */
  'relative-time.compact.weeks-ago': undefined, // '{{count}} wk ago'
  /** Compact relative time in the past, in years, eg "1 yr ago" */
  'relative-time.compact.years-ago': undefined, // '{{count}} yr ago'
  'relative-time.just-now': 'ಈಗ ಮಾತ್ರ',

  /** Action message to add document to new release */
  'release.action.add-to-new-release': 'ಬಿಡುಗಡೆಗೆ ಸೇರಿಸಿ',
  /** Action message to add document to release */
  'release.action.add-to-release': '{{title}} ಗೆ ಸೇರಿಸಿ',
  /** Tooltip message for document that is already added to release */
  'release.action.already-exists-in-release': 'ದಾಖಲೆ ಈಗಾಗಲೇ ಬಿಡುಗಡೆಯಲ್ಲಿದೆ',
  /** Action message for when document is already in release  */
  'release.action.already-in-release': 'ಈಗಾಗಲೇ ಬಿಡುಗಡೆ {{title}} ನಲ್ಲಿದೆ',
  /** Action message for when you click to view all versions you can copy the current document to */
  'release.action.copy-to': 'ಪ್ರತಿ ಆವೃತ್ತಿಯನ್ನು ನಕಲಿಸಿ',
  /** Action message for creating new releases */
  'release.action.create-new': 'ಹೊಸ ಬಿಡುಗಡೆ',
  /** Description for toast when version creation failed */
  'release.action.create-version.failure': 'ಆವೃತ್ತಿ ರಚಿಸುವುದು ವಿಫಲವಾಗಿದೆ',
  /** Action message for deleting a scheduled publish */
  'release.action.delete-schedule': 'ವೇಳಾಪಟ್ಟಿ ಅಳಿಸು',
  /** Action message for when document is already in release  */
  'release.action.discard-version': 'ಆವೃತ್ತಿಯನ್ನು ತ್ಯಜಿಸಿ',
  /** Description for toast when version discarding failed */
  'release.action.discard-version.failure': 'ಆವೃತ್ತಿಯನ್ನು ತ್ಯಜಿಸಲು ವಿಫಲವಾಗಿದೆ',
  /** Tooltip/label for the action that opens the release edit dialog on the detail page */
  'release.action.edit-details': 'ವಿವರಗಳನ್ನು ಸಂಪಾದಿಸಿ',
  /** Action message for editing the schedule of a scheduled publish */
  'release.action.edit-schedule': 'ವೇಳಾಪಟ್ಟಿ ಸಂಪಾದಿಸು',
  /** Action message for when a new release is created off an existing version, draft or published document */
  'release.action.new-release': 'ಹೊಸ ಬಿಡುಗಡೆ',
  /** Explanation provided when releases can't be created because the workspace release limit has been reached */
  'release.action.new-release.limit-reached': undefined, // 'This workspace is limited to {{count}} release'
  'release.action.new-release.limit-reached_other': 'ಈ ಕಾರ್ಯಾಲಯವು {{count}} ಬಿಡುಗಡೆಗಳಿಗೆ ಸೀಮಿತವಾಗಿದೆ',
  /** Action message for pausing a scheduled draft so it can be edited */
  'release.action.pause-to-edit': 'ಸಂಪಾದಿಸಲು ವಿರಾಮಗೊಳಿಸಿ',
  /** Tooltip message for not having permissions for creating new releases */
  'release.action.permission.error': 'ಈ ಕ್ರಿಯೆಯನ್ನು ನಡೆಸಲು ನಿಮಗೆ ಅನುಮತಿ ಇಲ್ಲ',
  /** Action message for running a scheduled draft immediately */
  'release.action.publish-now': 'ಈಗ ಪ್ರಕಟಿಸು',
  /** Error message description for when a version is reverted from being unpublished */
  'release.action.revert-unpublish-version.failure.description':
    'ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ ಅಥವಾ ನಿಮ್ಮ ಸಂಪರ್ಕವನ್ನು ಪರಿಶೀಲಿಸಿ. ಬಿಡುಗಡೆಯಾದ ಮೇಲೆ ದಾಖಲೆಯು ಇನ್ನೂ ಅಪ್ರಕಟಿತವಾಗಿರಲಿದೆ.',
  /** Error message title for when a version is reverted from being unpublished */
  'release.action.revert-unpublish-version.failure.title':
    'ಬಿಡುಗಡೆಯಾದ ಮೇಲೆ ಅಪ್ರಕಟಿಸಲು ಹೊಂದಿಸುವಿಕೆಯಿಂದ ಹಿಂತಿರುಗುವಿಕೆ ವಿಫಲವಾಗಿದೆ.',
  /** Action message description for when a version is reverted from being unpublished */
  'release.action.revert-unpublish-version.success.description': 'ನೀವೀಗ ಈ ಆವೃತ್ತಿಯನ್ನು ಸಂಪಾದಿಸಬಹುದು.',
  /** Action message title for when a version is reverted from being unpublished */
  'release.action.revert-unpublish-version.success.title':
    'ಬಿಡುಗಡೆಯಾದ ಮೇಲೆ ಅಪ್ರಕಟಿಸಲು ಹೊಂದಿಸುವಿಕೆಯಿಂದ ಯಶಸ್ವಿಯಾಗಿ ಹಿಂತಿರುಗಲಾಗಿದೆ.',
  /** Action message for scheduling a paused draft */
  'release.action.schedule-publish': 'ಪ್ರಕಟಣೆ ವೇಳಾಪಟ್ಟಿ ಮಾಡಿ',
  /** Error message for when a version is set to be unpublished */
  'release.action.unpublish-version.failure': 'ಬಿಡುಗಡೆಯಲ್ಲಿ ಅಪ್ರಕಟಿತವಾಗಿರುವ ಆವೃತ್ತಿಯನ್ನು ಹೊಂದಿಸಲು ವಿಫಲವಾಗಿದೆ',
  /** Action message for when a version is set to be unpublished successfully */
  'release.action.unpublish-version.success':
    'ಯಶಸ್ವಿಯಾಗಿ <strong>{{title}}</strong> ಅನ್ನು ಬಿಡುಗಡೆಯಲ್ಲಿ ಅಪ್ರಕಟಿತವಾಗಿರುವಂತೆ ಹೊಂದಿಸಲಾಗಿದೆ',
  /** Action message for when the view release is pressed */
  'release.action.view-release': 'ಬಿಡುಗಡೆಯನ್ನು ವೀಕ್ಷಿಸಿ',
  /** Action message for when the view scheduled drafts is pressed */
  'release.action.view-scheduled-drafts': 'ನಿಗದಿತ ಮುಸದ್ದುಗಳನ್ನು ವೀಕ್ಷಿಸು',
  /** Label for banner when release is scheduled */
  'release.banner.scheduled-for-publishing-on': '{{date}} ರಂದು ಪ್ರಕಟಣೆಗೆ ನಿಗದಿಯಾಗಿದೆ',
  /** Label for button to show other variants in the document perspective list */
  'release.chip.button.other-variants_one': '+{{count}} ರೂಪಾಂತರ',
  /** Label for button to show other variants in the document perspective list */
  'release.chip.button.other-variants_other': '+{{count}} ರೂಪಾಂತರಗಳು',
  /** Label for button to show other versions in the document perspective list*/
  'release.chip.button.other-versions_one': '+{{count}} ಆವೃತ್ತಿ',
  /** Label for button to show other versions in the document perspective list */
  'release.chip.button.other-versions_other': '+{{count}} ಆವೃತ್ತಿಗಳು',
  /** Label for Draft chip in document header */
  'release.chip.draft': 'ಮುಸದ್ದಿ',
  /** Label for Draft chip in global header */
  'release.chip.global.drafts': 'ಮುಸದ್ದಿಗಳು',
  /** Label for Published chip in document header */
  'release.chip.published': 'ಪ್ರಕಟಿತ',
  /** Label for tooltip in chip when document is in an archived release */
  'release.chip.tooltip.archived': 'ಈ ಬಿಡುಗಡೆ ಆರ್ಕೈವ್ ಮಾಡಲಾಗಿದೆ ಮತ್ತು ಸಂಪಾದಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ.',
  /** Label for tooltip in chip with the created date */
  'release.chip.tooltip.created-date': 'ಸೃಷ್ಟಿಸಲಾಗಿದೆ {{date}}',
  /** Label for tooltip in draft chip when it's a live edit document */
  'release.chip.tooltip.draft-disabled.live-edit': 'ಈ ದಾಖಲೆಯು ಲೈವ್ ಎಡಿಟ್ ಮೋಡ್‌ನಲ್ಲಿದೆ, ಡ್ರಾಫ್ಟ್‌ಗಳು ಅಸಕ್ತಗೊಳಿಸಲಾಗಿದೆ',
  /** Label for tooltip in chip with the lasted edited date */
  'release.chip.tooltip.edited-date': 'ಸಂಪಾದಿಸಲಾಗಿದೆ {{date}}',
  /** Label for tooltip in chip when document is intended for a future release that hasn't been scheduled */
  'release.chip.tooltip.intended-for-date': 'ಇದನ್ನು {{date}} ಗಾಗಿ ಉದ್ದೇಶಿಸಲಾಗಿದೆ',
  /** Label for tooltip in chip when there is no recent draft edits */
  'release.chip.tooltip.no-edits': 'ಸಂಪಾದನೆಗಳು ಇಲ್ಲ',
  /** Label for tooltip in chip when document isn't published */
  'release.chip.tooltip.not-published': 'ಪ್ರಕಟಿಸಲಾಗಿಲ್ಲ',
  'release.chip.tooltip.other-variants_one': 'ಒಂದು ರೂಪಾಂತರ',
  'release.chip.tooltip.other-variants_other': '{{count}} ರೂಪಾಂತರಗಳು',
  'release.chip.tooltip.other-versions_one': 'ಬಿಡುಗಡೆಗಳ ಹೊರಗೆ ಒಂದು ಹೆಚ್ಚುವರಿ ಆವೃತ್ತಿ',
  'release.chip.tooltip.other-versions_other': 'ಬಿಡುಗಡೆಗಳ ಹೊರಗೆ {{count}} ಹೆಚ್ಚುವರಿ ಆವೃತ್ತಿಗಳು',
  /** Label for tooltip in chip with the published date */
  'release.chip.tooltip.published-date': 'ಪ್ರಕಟಿಸಲಾಗಿದೆ {{date}}',
  /** Label for tooltip in chip when document is in a release that has been scheduled */
  'release.chip.tooltip.scheduled-for-date': 'ನಿಗದಿತ {{date}} ಗಾಗಿ ಅನುಸೂಚಿತ',
  /** Label for tooltip in scheduled chip without a known date */
  'release.chip.tooltip.unknown-date': 'ಅಜ್ಞಾತ ದಿನಾಂಕ',
  /** Label for tooltip on deleted release */
  'release.deleted-tooltip': 'ಈ ಬಿಡುಗಡೆಯನ್ನು ಅಳಿಸಲಾಗಿದೆ',
  /** Title for copying version to a new release dialog */
  'release.dialog.copy-to-release.title': 'ಹೊಸ ಬಿಡುಗಡೆಗೆ ಆವೃತ್ತಿಯನ್ನು ನಕಲಿಸಿ',
  /** Title for action create a release */
  'release.dialog.create.confirm': 'ಬಿಡುಗಡೆ ರಚಿಸಿ',
  /** Title for creating releases dialog */
  'release.dialog.create.title': 'ಬಿಡುಗಡೆ ರಚಿಸಿ',
  /** Body text when deleting scheduled draft and draft is already up to date */
  'release.dialog.delete-schedule-draft.body-already-current':
    'ಈ ನಿಗದಿತ ಡ್ರಾಫ್ಟ್ ಅಳಿಸಬೇಕೆ? ನಿಮ್ಮ ಡ್ರಾಫ್ಟ್ ಈಗಾಗಲೇ ನವೀಕರಿಸಲಾಗಿದೆ.',
  /** Body text when deleting scheduled draft and changes will be saved to draft */
  'release.dialog.delete-schedule-draft.body-will-save-to-draft':
    'ಈ ನಿಗದಿತ ಡ್ರಾಫ್ಟ್ ಅಳಿಸಬೇಕೆ? ನಿಮ್ಮ ಬದಲಾವಣೆಗಳು ಡ್ರಾಫ್ಟ್‌ಗೆ ಉಳಿಸಲ್ಪಡುತ್ತವೆ.',
  /** Body text when deleting scheduled draft with checkbox shown for user choice */
  'release.dialog.delete-schedule-draft.body-with-choice': 'ಈ ನಿಗದಿತ ಡ್ರಾಫ್ಟ್ ಅಳಿಸಬೇಕೆ?',
  /** Confirm button text for deleting a scheduled draft */
  'release.dialog.delete-schedule-draft.confirm': 'ಹೌದು, ವೇಳಾಪಟ್ಟಿ ಅಳಿಸು',
  /** Checkbox label for copying scheduled draft to draft before deletion */
  'release.dialog.delete-schedule-draft.copy-checkbox':
    'ನನ್ನ ನಿಗದಿತ ಬದಲಾವಣೆಗಳನ್ನು ಡ್ರಾಫ್ಟ್‌ಗೆ ನಕಲಿಸಿ ಉಳಿಸಿಕೊಳ್ಳಿ (ಶಿಫಾರಸು ಮಾಡಲಾಗಿದೆ)',
  /** Explanation text shown when scheduled draft has different changes than current draft */
  'release.dialog.delete-schedule-draft.different-changes-explanation':
    'ನಿಮ್ಮ ನಿಗದಿತ ಡ್ರಾಫ್ಟ್‌ನಲ್ಲಿ ನಿಮ್ಮ ಪ್ರಸ್ತುತ ಡ್ರಾಫ್ಟ್‌ಗಿಂತ ಭಿನ್ನ ಬದಲಾವಣೆಗಳಿವೆ.',
  /** Header for the dialog confirming deletion of a scheduled draft */
  'release.dialog.delete-schedule-draft.header': 'ನಿಗದಿತ ಮುಸದ್ದು ಅಳಿಸು',
  /** Explanation text shown when the current draft could not be read */
  'release.dialog.delete-schedule-draft.unresolved-draft-explanation':
    'ನಿಮ್ಮ ಪ್ರಸ್ತುತ ಡ್ರಾಫ್ಟ್ ಅನ್ನು ಲೋಡ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ನಿಮ್ಮ ನಿಗದಿತ ಬದಲಾವಣೆಗಳನ್ನು ನಕಲಿಸಿದರೆ ಅದು ಅದನ್ನು ಮೇಲ್ಬರಹ ಮಾಡುತ್ತದೆ.',
  /** Explanation text shown when the scheduled draft could not be read */
  'release.dialog.delete-schedule-draft.unresolved-scheduled-draft-explanation':
    'ನಿಮ್ಮ ನಿಗದಿತ ಡ್ರಾಫ್ಟ್ ಅನ್ನು ಲೋಡ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಅದನ್ನು ನಕಲಿಸಿದರೆ ನಿಮ್ಮ ಡ್ರಾಫ್ಟ್ ತಪ್ಪು ವಿಷಯದಿಂದ ಮೇಲ್ಬರಹವಾಗಬಹುದು.',
  /** Body text for change schedule dialog */
  'release.dialog.edit-schedule.body': 'ನಿಗದಿತ ಪ್ರಕಟಣೆಗಾಗಿ ಹೊಸ ದಿನಾಂಕ ಮತ್ತು ಸಮಯವನ್ನು ಆರಿಸಿ.',
  /** Confirm button text for change schedule dialog */
  'release.dialog.edit-schedule.confirm': 'ವೇಳಾಪಟ್ಟಿ ನವೀಕರಿಸು',
  /** Header for change schedule dialog */
  'release.dialog.edit-schedule.header': 'ವೇಳಾಪಟ್ಟಿ ಬದಲಾಯಿಸು',
  /** Label for the save action in the edit release dialog */
  'release.dialog.edit.confirm': 'ಉಳಿಸಿ',
  /** Field label for the release description in the edit release dialog */
  'release.dialog.edit.description-label': 'ವಿವರಣೆ',
  /** Title for the edit release dialog */
  'release.dialog.edit.title': 'ರಿಲೀಸ್ ಸಂಪಾದಿಸಿ',
  /** Field label for the release title in the edit release dialog */
  'release.dialog.edit.title-label': 'ಶೀರ್ಷಿಕೆ',
  /** Body text for the dialog confirming running a scheduled draft immediately */
  'release.dialog.publish-scheduled-draft.body': 'ನೀವು ಈ ನಿಗದಿತ ಮುಸದ್ದುವನ್ನು ತಕ್ಷಣವೇ ಪ್ರಕಟಿಸಲು ಖಚಿತರಾಗಿದ್ದೀರಾ?',
  /** Confirm button text for running a scheduled draft immediately */
  'release.dialog.publish-scheduled-draft.confirm': 'ಹೌದು, ಈಗ ಚಲಾಯಿಸು',
  /** Header for the dialog confirming running a scheduled draft immediately */
  'release.dialog.publish-scheduled-draft.header': 'ಮುಸದ್ದುವನ್ನು ಈಗ ಪ್ರಕಟಿಸು',
  /** Label for description in tooltip to explain release types */
  'release.dialog.tooltip.description':
    'ಇದು ಹಲವು ಆವೃತ್ತಿಗಳಲ್ಲಿ ದಾಖಲೆಗಳು ಸಂಘರ್ಷದಲ್ಲಿವೆ ಎಂಬುದನ್ನು ತೋರಿಸಲು ಸಾಧ್ಯವಾಗುತ್ತದೆ.',
  /** Label for noting that a release time is not final */
  'release.dialog.tooltip.note':
    'ಗಮನಿಸಿ: ನೀವು ಬಿಡುಗಡೆಯ ಸಮಯವನ್ನು ಬದಲಿಸಬಹುದು ಮತ್ತು ನಿಗದಿತ ಪ್ರಕಟಣೆಗಾಗಿ ನಿಖರವಾದ ಸಮಯವನ್ನು ನಂತರ ಹೊಂದಿಸಬಹುದು.',
  /** Title for tooltip to explain release time */
  'release.dialog.tooltip.title': 'ಬಿಡುಗಡೆಯ ಸುಮಾರು ಸಮಯ',
  /** The placeholder text when the release doesn't have a description */
  'release.form.placeholder-describe-release': 'ರಿಲೀಸ್‌ನ ವಿವರಣೆ ಮಾಡಿ…',
  /** Tooltip for button to hide release visibility */
  'release.layer.hide': 'ಬಿಡುಗಡೆಯನ್ನು ಮರೆಮಾಡಿ',
  /** Label for the release menu */
  'release.menu.label': 'ಬಿಡುಗಡೆ ಮೆನು',
  /** Menu item label for scheduled drafts */
  'release.menu.scheduled-drafts': 'ನಿಗದಿತ ಡ್ರಾಫ್ಟ್‌ಗಳನ್ನು ನೋಡಿ',
  /** Menu item label for scheduled drafts, in the releases menu of a studio with the variants beta */
  'release.menu.scheduled-drafts-variants': 'ನಿಗದಿತ ಡ್ರಾಫ್ಟ್‌ಗಳನ್ನು ವೀಕ್ಷಿಸಿ',
  /** Tooltip for the release menu */
  'release.menu.tooltip': 'ಕ್ರಿಯೆಗಳು',
  /** Menu item label for viewing content releases */
  'release.menu.view-releases': 'ವಿಷಯ ಬಿಡುಗಡೆಗಳನ್ನು ನೋಡಿ',
  /** Menu item label for viewing content releases, in the releases menu of a studio with the variants beta */
  'release.menu.view-releases-variants': 'ಕಂಟೆಂಟ್ ರಿಲೀಸ್‌ಗಳನ್ನು ವೀಕ್ಷಿಸಿ',
  /** Label above a release's title in the navbar perspective chip's tooltip */
  'release.navbar.chip-label.release': 'ರಿಲೀಸ್',
  /** Label above "Drafts" or "Published" in the navbar perspective chip's tooltip */
  'release.navbar.chip-label.version': 'ಆವೃತ್ತಿ',
  /** Label for draft perspective in navbar */
  'release.navbar.drafts': 'ಡ್ರಾಫ್ಟ್‌ಗಳು',
  /** Placeholder for the releases perspective filter. */
  'release.navbar.filter-placeholder': 'ಆವೃತ್ತಿ ಅಥವಾ ರಿಲೀಸ್ ಹುಡುಕಿ',
  /** Placeholder for the perspective filter in a studio with content releases off, where the menu lists no releases. */
  'release.navbar.filter-placeholder-no-releases': 'ಆವೃತ್ತಿಗಳನ್ನು ಹುಡುಕಿ…',
  /** Placeholder for the releases perspective filter in a studio with the variants beta. */
  'release.navbar.filter-placeholder-variants': 'ಆವೃತ್ತಿಗಳು ಮತ್ತು ರಿಲೀಸ್‌ಗಳನ್ನು ಹುಡುಕಿ…',
  /** Accessible name for the chevron that opens the releases menu */
  'release.navbar.open-releases': 'ರಿಲೀಸ್‌ಗಳನ್ನು ತೆರೆಯಿರಿ',
  /** Label for published releases in navbar */
  'release.navbar.published': 'ಪ್ರಕಟಿಸಲಾಗಿದೆ',
  /** Tooltip for releases navigation in navbar */
  'release.navbar.tooltip': 'ಬಿಡುಗಡೆಗಳು',
  /** Accessible label for the link that opens a release's page from the global perspective menu */
  'release.navbar.view-release-aria-label': 'ರಿಲೀಸ್ {{title}} ವೀಕ್ಷಿಸಿ',
  /** The placeholder text when the release doesn't have a title */
  'release.placeholder-untitled-release': 'ಶೀರ್ಷಿಕೆಯಿಲ್ಲದ ಬಿಡುಗಡೆ',
  /** Description for warning that the published schedule time is in the past */
  'release.schedule-dialog.publish-date-in-past-warning': 'ಭವಿಷ್ಯದ ಸಮಯ ಮತ್ತು ದಿನಾಂಕಕ್ಕೆ ವೇಳಾಪಟ್ಟಿ ಮಾಡಿ.',
  /** Label for date picker when scheduling a release */
  'release.schedule-dialog.select-publish-date-label': 'ಮೇಲೆ ಪ್ರಕಟಿಸು',
  /** The toast description that will be shown when the user has a release perspective which is now archived */
  'release.toast.archived-release.description': 'ಈ ಬಿಡುಗಡೆಯನ್ನು ಅನ್‌ಪಿನ್ ಮಾಡಲಾಗಿದೆ',
  /** The toast title that will be shown when the user has a release perspective which is now archived */
  'release.toast.archived-release.title': "'{{title}}' ಬಿಡುಗಡೆಯನ್ನು ಆರ್ಕೈವ್ ಮಾಡಲಾಗಿದೆ",
  /** The toast title that will be shown the creating a release fails */
  'release.toast.create-release-error.title': 'ಬಿಡುಗಡೆಯನ್ನು ರಚಿಸಲು ವಿಫಲವಾಗಿದೆ',
  /** Error toast for deleting a scheduled draft */
  'release.toast.delete-schedule-draft.error':
    'ನಿಗದಿತ ಮುಸದ್ದು ದಾಖಲೆ <strong>{{title}}</strong> ಅಳಿಸಲು ವಿಫಲವಾಗಿದೆ: {{error}}',
  /** Success toast for deleting a scheduled draft */
  'release.toast.delete-schedule-draft.success':
    'ನಿಗದಿತ ಮುಸದ್ದು ದಾಖಲೆ <strong>{{title}}</strong> ಅಳಿಸಲಾಗಿದೆ.',
  /** The toast title shown when saving edits to a release's details fails */
  'release.toast.edit-release-error.title': 'ರಿಲೀಸ್ ವಿವರಗಳನ್ನು ಉಳಿಸಲು ವಿಫಲವಾಯಿತು',
  /** The toast title that will be shown when the user has a release perspective which is now deleted
   * @deprecated – no longer needed
   * */
  'release.toast.not-found-release.title': "'{{title}}' ಬಿಡುಗಡೆಯನ್ನು ಹುಡುಕಲಾಗಲಿಲ್ಲ",
  /** Error toast for pausing a scheduled draft */
  'release.toast.pause-scheduled-draft.error':
    'ನಿಗದಿತ ಮಸೂದೆ ದಾಖಲೆಯನ್ನು ವಿರಾಮಿಸಲು ವಿಫಲವಾಗಿದೆ <strong>{{title}}</strong>: {{error}}',
  /** Error toast for running a scheduled publish immediately */
  'release.toast.publish-scheduled-draft.error':
    'ನಿಗದಿತ ಮುಸದ್ದು ದಾಖಲೆ <strong>{{title}}</strong> ತಕ್ಷಣವೇ ಪ್ರಕಟಿಸಲು ವಿಫಲವಾಗಿದೆ: {{error}}',
  /** Success toast for running a scheduled publish immediately */
  'release.toast.publish-scheduled-draft.success':
    'ನಿಗದಿತ ಮುಸದ್ದು ದಾಖಲೆ <strong>{{title}}</strong> ಪ್ರಕಟಿಸಲಾಗಿದೆ.',
  /** The toast description that will be shown when the user has a release perspective which is now published */
  'release.toast.published-release.description': 'ಈ ಬಿಡುಗಡೆಯನ್ನು ಅನ್‌ಪಿನ್ ಮಾಡಲಾಗಿದೆ',
  /** The toast title that will be shown when the user has a release perspective which is now published */
  'release.toast.published-release.title': "'{{title}}' ಬಿಡುಗಡೆ ಪ್ರಕಟಿಸಲಾಗಿದೆ",
  /** The toast title shown when a link selects a release in a studio with content releases off. `{{name}}` is the release id from the link */
  'release.toast.releases-off-perspective.title':
    'ಈ ಸ್ಟುಡಿಯೋದಲ್ಲಿ ರಿಲೀಸ್‌ಗಳು ಆಫ್ ಆಗಿವೆ, ಆದ್ದರಿಂದ ಈ ಲಿಂಕ್ ಅದರ ರಿಲೀಸ್ ಇಲ್ಲದೆ ತೆರೆಯುತ್ತದೆ',
  /** Error toast for rescheduling a draft */
  'release.toast.reschedule-scheduled-draft.error':
    'ನಿಗದಿತ ಮುಸದ್ದು ದಾಖಲೆ <strong>{{title}}</strong> ಮರುನಿಗದಿಪಡಿಸಲು ವಿಫಲವಾಗಿದೆ: {{error}}',
  /** Success toast for rescheduling a draft */
  'release.toast.reschedule-scheduled-draft.success':
    'ನಿಗದಿತ ಮುಸದ್ದು ದಾಖಲೆ <strong>{{title}}</strong> ಮರುನಿಗದಿಪಡಿಸಲಾಗಿದೆ.',
  /** Error toast for scheduling a paused draft */
  'release.toast.schedule-publish.error': 'ಮಸೂದೆಯನ್ನು ನಿಗದಿಪಡಿಸಲು ವಿಫಲವಾಗಿದೆ: {{error}}',
  /** Success toast for scheduling a paused draft */
  'release.toast.schedule-publish.success': 'ಮಸೂದೆಯನ್ನು ಯಶಸ್ವಿಯಾಗಿ ನಿಗದಿಪಡಿಸಲಾಗಿದೆ',
  /** The toast title that will be shown when the user has a scheduled draft perspective which is now published */
  'release.toast.scheduled-draft-published.title': 'ನಿಗದಿತ ಡ್ರಾಫ್ಟ್ ಪ್ರಕಟಿಸಲಾಗಿದೆ',
  /** Label for when a version of a document has already been added to the release */
  'release.tooltip.already-added': 'ಈ ದಾಖಲೆಯ ಒಂದು ಆವೃತ್ತಿಯನ್ನು ಈಗಾಗಲೇ ಸೇರಿಸಲಾಗಿದೆ',
  /** Label for when a release is scheduled / scheduling and a user can't add a document version to it */
  'release.tooltip.locked': 'ಈ ಬಿಡುಗಡೆಯನ್ನು ನಿಗದಿಪಡಿಸಲಾಗಿದೆ. ಹೆಚ್ಚು ದಾಖಲೆಗಳನ್ನು ಸೇರಿಸಲು ಅನಿಗದಿಪಡಿಸಿ.',
  /** Label for the release type 'as soon as possible' */
  'release.type.asap': 'ಶೀಘ್ರದಲ್ಲೇ',
  /** Label for the release type 'at time', meaning it's a release with a scheduled date */
  'release.type.scheduled': 'ನಿಗದಿತ ಸಮಯದಲ್ಲಿ',
  /** Label for the release type 'undecided' */
  'release.type.undecided': 'ನಿರ್ಧಾರಿಸದ',
  /** Tooltip for the dropdown to show all versions of document */
  'release.version-list.tooltip': 'ಎಲ್ಲಾ ದಾಖಲೆ ಆವೃತ್ತಿಗಳನ್ನು ನೋಡಿ',

  /** Button text for contacting support in the releases misconfiguration dialog */
  'releases.upsell.misconfiguration.contact-support': 'ಸಹಾಯವಾಣಿ ಸಂಪರ್ಕಿಸಿ',
  /** Header for the releases misconfiguration dialog */
  'releases.upsell.misconfiguration.header': 'ಕಂಟೆಂಟ್ ಬಿಡುಗಡೆಗಳ ಸಂರಚನಾ ಸಮಸ್ಯೆ',
  /** Message shown in the releases misconfiguration dialog */
  'releases.upsell.misconfiguration.message':
    'ನಿಮ್ಮ ಯೋಜನೆಗೆ ಕಂಟೆಂಟ್ ಬಿಡುಗಡೆಗಳು ಸಕ್ರಿಯಗೊಂಡಿವೆ, ಆದರೆ ನಿಮ್ಮ ಬಿಡುಗಡೆ ಮಿತಿಗಳ ಸಂರಚನೆಯಲ್ಲಿ ಸಮಸ್ಯೆ ಇರುವಂತೆ ಕಾಣುತ್ತದೆ. ನಿಮ್ಮ ಕಂಟೆಂಟ್ ಬಿಡುಗಡೆಗಳನ್ನು ಸರಿಯಾಗಿ ಸಂರಚಿಸಲು ದಯವಿಟ್ಟು ಸಹಾಯವಾಣಿಯನ್ನು ಸಂಪರ್ಕಿಸಿ.',

  /** Confirm button text for the schedule publish dialog */
  'schedule-publish-dialog.confirm': 'ವೇಳಾಪಟ್ಟಿ ಮಾಡು',
  /** Description for the schedule publish dialog */
  'schedule-publish-dialog.description': 'ಈ ದಾಖಲೆಯನ್ನು ಯಾವಾಗ ಪ್ರಕಟಿಸಬೇಕೆಂದು ಆರಿಸಿ.',
  /** Header for the schedule publish dialog */
  'schedule-publish-dialog.header': 'ಪ್ರಕಟಣೆಗಾಗಿ ಕರಡು ವೇಳಾಪಟ್ಟಿ ಮಾಡಿ',

  /** Title for a scheduled draft release */
  'scheduled-drafts.release.title': 'ನಿಗದಿತ ಪ್ರಕಟಣೆ',

  /** Label for the dataset of the workspace whose schema failed to compile */
  'schema-errors.location.dataset': 'Dataset',
  /** Label for the project ID of the workspace whose schema failed to compile */
  'schema-errors.location.project-id': 'ಪ್ರಾಜೆಕ್ಟ್ ID',
  /** Label for the source within the workspace whose schema failed to compile
   * @deprecated no longer in use
   */
  'schema-errors.location.source': 'ಮೂಲ',
  /** Title for the section naming the workspace whose schema failed to compile */
  'schema-errors.location.title': 'ದೋಷದ ಸ್ಥಳ',
  /** Label for the workspace whose schema failed to compile */
  'schema-errors.location.workspace': 'ವರ್ಕ್‌ಸ್ಪೇಸ್',
  /** Title for the schema errors screen */
  'schema-errors.title': 'ಸ್ಕೀಮಾ ದೋಷಗಳು',

  /** Accessibility label to open search action when the search would go fullscreen (eg on narrower screens) */
  'search.action-open-aria-label': 'ಹುಡುಕಾಟ ತೆರೆಯಿರಿ',
  /** Action label for adding a search filter */
  'search.action.add-filter': 'ಫಿಲ್ಟರ್ ಸೇರಿಸಿ',
  /** Action label for clearing search filters */
  'search.action.clear-filters': 'ಫಿಲ್ಟರ್‌ಗಳನ್ನು ಅಳಿಸಿ',
  /** Label for action to clear recent searches */
  'search.action.clear-recent-searches': 'ಇತ್ತೀಚಿನ ಹುಡುಕಾಟಗಳನ್ನು ಅಳಿಸಿ',
  /** Accessibility label for action to clear all currently applied document type filters */
  'search.action.clear-type-filters-aria-label': 'ಪರಿಶೀಲಿಸಿದ ಫಿಲ್ಟರ್‌ಗಳನ್ನು ಅಳಿಸಿ',
  /** Label for action to clear all currently applied document type filters */
  'search.action.clear-type-filters-label': 'ಸ್ಪಷ್ಟಪಡಿಸಿ',
  /** Accessibility label for when the search is full screen (on narrow screens) and you want to close the search */
  'search.action.close-search-aria-label': 'ಹುಡುಕಾಟ ಮುಚ್ಚಿ',
  /** Accessibility label for filtering by document type */
  'search.action.filter-by-document-type-aria-label': 'ದಾಖಲೆ ಪ್ರಕಾರದಿಂದ ಶೋಧಿಸಿ',
  /** Accessibility action label for removing an already applied search filter */
  'search.action.remove-filter-aria-label': 'ಫಿಲ್ಟರ್ ತೆಗೆದುಹಾಕಿ',
  /**
   * Text displayed when either no document type(s) have been selected, or we need a fallback,
   * eg "Search for all types".
   */
  'search.action.search-all-types': 'ಎಲ್ಲಾ ದಾಖಲೆಗಳನ್ನು ಹುಡುಕಿ',
  /**
   * Text displayed when we are able to determine one or more document types that will be used for
   * searching, and can fit within the space assigned by the design.
   */
  'search.action.search-specific-types': '{{types, list}} ಗಾಗಿ ಹುಡುಕಿ',
  /**
   * Text displayed when we are able to determine one or more document types that will be used for
   * searching, but cannot list them all within the space assigned by the design, so we need an
   * additional "and X more" suffix. Allows using pluralization suffixes, eg `_one`, `_other` etc.
   */
  'search.action.search-specific-types-truncated': undefined, // 'Search for {{types, list}} +{{count}} more'
  /** Dialog title for action to select an asset of unknown type */
  'search.action.select-asset': 'ಆಸ್ತಿ ಆಯ್ಕೆಮಾಡಿ',
  /** Dialog title for action to select a file asset */
  'search.action.select-asset_file': 'ಫೈಲ್ ಆಯ್ಕೆಮಾಡಿ',
  /** Dialog title for action to select an image asset */
  'search.action.select-asset_image': 'ಚಿತ್ರ ಆಯ್ಕೆಮಾಡಿ',
  /** Accessibility label for when the search is full screen (on narrow screens) and you want to hide filters */
  'search.action.toggle-filters-aria-label_hide': 'ಫಿಲ್ಟರ್‌ಗಳನ್ನು ಮರೆಮಾಡಿ',
  /** Accessibility label for when the search is full screen (on narrow screens) and you want to show filters */
  'search.action.toggle-filters-aria-label_show': 'ಫಿಲ್ಟರ್‌ಗಳನ್ನು ತೋರಿಸಿ',
  /** Label for when the search is full screen (on narrow screens) and you want to hide filters */
  'search.action.toggle-filters-label_hide': 'ಫಿಲ್ಟರ್‌ಗಳನ್ನು ಮರೆಮಾಡಿ',
  /** Label for when the search is full screen (on narrow screens) and you want to show filters */
  'search.action.toggle-filters-label_show': 'ಫಿಲ್ಟರ್‌ಗಳನ್ನು ತೋರಿಸಿ',
  /** Tooltip text for the global search button */
  'search.button.tooltip': 'ಹುಡುಕಾಟ',
  /**
   * A list of provided types (use `list` formatter preferably).
   */
  'search.document-type-list': '{{types, list}}',
  /**
   * In the context of a list of document types - no filtering selection has been done,
   * thus the default is "all types".
   */
  'search.document-type-list-all-types': 'ಎಲ್ಲಾ ಪ್ರಕಾರಗಳು',
  /**
   * A list of provided types that has been truncated - more types are included but not displayed,
   * thus we need to indicate that there are more. Allows using pluralization suffixes,
   * eg `_one`, `_other` etc.
   */
  'search.document-type-list-truncated': undefined, // '{{types, list}} +{{count}} more'
  /** Accessibility label for list displaying the available document types */
  'search.document-types-aria-label': 'ದಾಖಲೆ ಪ್ರಕಾರಗಳು',
  /** Label for when no document types matching the filter are found */
  'search.document-types-no-matches-found': '{{filter}} ಗೆ ಹೊಂದಾಣಿಕೆಗಳು ಇಲ್ಲ',
  /** Description for error when a filter cannot be displayed, describes that you should check the schema */
  'search.error.display-filter-description':
    'ಇದು ನಿಮ್ಮ ಸ್ಕೀಮಾದಲ್ಲಿ ಅಮಾನ್ಯ ಆಯ್ಕೆಗಳು ನಿರ್ಧಾರಿಸಲಾಗಿದೆ ಎಂದು ಸೂಚಿಸಬಹುದು.',
  /** Title for error when a filter cannot be displayed (mainly a developer-oriented error) */
  'search.error.display-filter-title': 'ಈ ಫಿಲ್ಟರ್ ಪ್ರದರ್ಶಿಸುವಾಗ ದೋಷ ಸಂಭವಿಸಿದೆ.',
  /** Description for error when no valid asset source is found, describes that you should check the the current studio config */
  'search.error.no-valid-asset-source-check-config-description':
    'ದಯವಿಟ್ಟು ಅದು ನಿಮ್ಮ ಸ್ಟುಡಿಯೋ ಸಂರಚನಾ ಫೈಲ್‌ನಲ್ಲಿ ಸಕ್ರಿಯವಾಗಿದೆ ಎಂದು ಖಚಿತಪಡಿಸಿ.',
  /** Description for error when no valid asset source is found, describes that only the default asset is supported */
  'search.error.no-valid-asset-source-only-default-description':
    'ಪ್ರಸ್ತುತ, ಕೇವಲ ಡೀಫಾಲ್ಟ್ ಆಸ್ತಿ ಮೂಲ ಬೆಂಬಲಿಸಲಾಗಿದೆ.',
  /** Title for error when no valid asset sources found */
  'search.error.no-valid-asset-source-title': 'ಯಾವುದೇ ಮಾನ್ಯ ಆಸ್ತಿ ಮೂಲಗಳು ಕಂಡುಬಂದಿಲ್ಲ.',
  /** Helpful description for when search returned an error that we are not able to describe in detail */
  'search.error.unspecified-error-help-description': 'ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ ಅಥವಾ ನಿಮ್ಮ ಸಂಪರ್ಕವನ್ನು ಪರಿಶೀಲಿಸಿ',
  /** Title label for when search returned an error that we are not able to describe in detail */
  'search.error.unspecified-error-title': 'ಹುಡುಕಾಟದ ವೇಳೆ ಏನೋ ತಪ್ಪಾಗಿದೆ',
  /**
   * Label for "All fields", a label that appears above the list of available fields when filtering.
   * If one or more document type has been chosen as filter, this label is replaced with a group of
   * fields per selected document type
   */
  'search.filter-all-fields-header': 'ಎಲ್ಲಾ ಕ್ಷೇತ್ರಗಳು',
  /** Label for the action of changing from one file to a different file in asset search filter */
  'search.filter-asset-change_file': 'ಫೈಲ್ ಬದಲಿಸಿ',
  /** Label for the action of changing from one image to a different image in asset search filter */
  'search.filter-asset-change_image': 'ಚಿತ್ರ ಬದಲಿಸಿ',
  /** Label for the action of clearing the currently selected asset in an image/file filter */
  'search.filter-asset-clear': 'ಅಳಿಸಿ',
  /** Label for the action of selecting a file in asset search filter */
  'search.filter-asset-select_file': 'ಫೈಲ್ ಆರಿಸಿ',
  /** Label for the action of selecting an image in asset search filter */
  'search.filter-asset-select_image': 'ಚಿತ್ರ ಆರಿಸಿ',
  /** Label for boolean filter - false */
  'search.filter-boolean-false': 'ಸುಳ್ಳು',
  /** Label for boolean filter - true */
  'search.filter-boolean-true': 'ನಿಜ',
  /** Accessibility label for list that lets you filter fields by title, when adding a new filter in search */
  'search.filter-by-title-aria-label': 'ಶೀರ್ಷಿಕೆಯಿಂದ ಫಿಲ್ಟರ್ ಮಾಡಿ',
  /** Accessibility label for date filter input */
  'search.filter-date-aria-label': 'ದಿನಾಂಕ',
  /** Accessibility label for selecting end date on the date range search filter */
  'search.filter-date-range-end-date-aria-label': 'ಅಂತ್ಯ ದಿನಾಂಕ',
  /** Accessibility label for selecting start date on the date range search filter */
  'search.filter-date-range-start-date-aria-label': 'ಆರಂಭ ದಿನಾಂಕ',
  /**
   * Label for "Days"/"Months"/"Years" when selecting it as unit in "X days ago" search filter.
   * Capitalized, as it would be listed in a dropdown.
   */
  'search.filter-date-unit_days': 'ದಿನಗಳು',
  'search.filter-date-unit_months': 'ತಿಂಗಳುಗಳು',
  'search.filter-date-unit_years': 'ವರ್ಷಗಳು',
  /** Accessibility label for selecting the unit (day/month/year) when adding "X days ago" search filter */
  'search.filter-date-unit-aria-label': 'ಘಟಕ ಆರಿಸಿ',
  /** Accessibility label for the input value (days/months/years) when adding "X days ago" search filter */
  'search.filter-date-value-aria-label': 'ಘಟಕ ಮೌಲ್ಯ',
  /** Label for "field description" shown in tooltip when navigating list of possible fields to filter */
  'search.filter-field-tooltip-description': 'ಕ್ಷೇತ್ರ ವಿವರಣೆ',
  /** Label for "field name" shown in tooltip when navigating list of possible fields to filter */
  'search.filter-field-tooltip-name': 'ಕ್ಷೇತ್ರ ಹೆಸರು',
  /** Label for "Used in document types", a list of the document types a field appears in. Shown in tooltip when navigating list of possible fields to filter */
  'search.filter-field-tooltip-used-in-document-types': 'ದಾಖಲೆ ಪ್ರಕಾರಗಳಲ್ಲಿ ಬಳಸಲಾಗಿದೆ',
  /** Label for when no fields/filters are found for the given term */
  'search.filter-no-matches-found': 'ಯಾವುದೇ ಹೊಂದಾಣಿಕೆಗಳು {{filter}} ಗಾಗಿ ಕಂಡುಬಂದಿಲ್ಲ',
  /** Placeholder value for maximum numeric value filter */
  'search.filter-number-max-value-placeholder': 'ಗರಿಷ್ಠ ಮೌಲ್ಯ',
  /** Placeholder value for minimum numeric value filter */
  'search.filter-number-min-value-placeholder': 'ಕನಿಷ್ಠ ಮೌಲ್ಯ',
  /** Placeholder value for the number filter */
  'search.filter-number-value-placeholder': 'ಮೌಲ್ಯ',
  /** Placeholder for the "Filter" input, when narrowing possible fields/filters */
  'search.filter-placeholder': 'ಫಿಲ್ಟರ್',
  /** Label for the action of clearing the currently selected document in a reference filter */
  'search.filter-reference-clear': 'ಸ್ಪಷ್ಟ',
  /**
   * Label for "shared fields", a label that appears above a list of fields that all filtered types
   * have in common, when adding a new filter. For instance, if "book" and "employee" both have a
   * "title" field, this field would be listed under "shared fields".
   * */
  'search.filter-shared-fields-header': 'ಹಂಚಿಕೊಂಡ ಕ್ಷೇತ್ರಗಳು',
  /** Placeholder value for the string filter */
  'search.filter-string-value-placeholder': 'ಮೌಲ್ಯ',
  /** Label/placeholder prompting user to select one of the predefined, allowed values for a string field */
  'search.filter-string-value-select-predefined-value': 'ಆಯ್ಕೆಮಾಡಿ...',
  /** Accessibility label for the "Filters" list, that is shown when using "Add filter" in search (singular) */
  'search.filters-aria-label_one': 'ಫಿಲ್ಟರ್',
  /** Accessibility label for the "Filters" list, that is shown when using "Add filter" in search (plural) */
  'search.filters-aria-label_other': 'ಫಿಲ್ಟರ್‌ಗಳು',
  /** Label for instructions on how to use the search - displayed when no recent searches are available */
  'search.instructions': 'ನಿಮ್ಮ ಹುಡುಕಾಟವನ್ನು ಸೂಕ್ಷ್ಮಗೊಳಿಸಲು <ControlsIcon/> ಬಳಸಿ',
  /** Helpful description for when no search results are found */
  'search.no-results-help-description': 'ಬೇರೆ ಕೀವರ್ಡ್ ಪ್ರಯತ್ನಿಸಿ ಅಥವಾ ನಿಮ್ಮ ಫಿಲ್ಟರ್‌ಗಳನ್ನು ಸರಿಹೊಂದಿಸಿ',
  /** Title label for when no search results are found */
  'search.no-results-title': 'ಯಾವುದೇ ಫಲಿತಾಂಶಗಳು ಸಿಗಲಿಲ್ಲ',
  /**
   * Individual search operators.
   *
   * The `name` variant is the form we use when the user is building a query, and selecting from a
   * list of available operators for a field. Keep in mind that since the user knows what the field
   * represents, we do not need to contextualize too much, and that the user may not be a developer
   * eg prefer "quantity is" over "array has length". Additionally, (if applicable in language) use
   * lowercased names.
   *
   * The `description` variant is the form shown once the filter has enough information to apply,
   * and is shown in the list of applied filters. It is passed components that _should_ be used to
   * compose the filter string, and to format them correctly:
   *
   * `<Field/>` - eg "Bird species", "Category", "Date of birth"
   * `<Operator>operator text</Operator>` - eg "has ≤", "includes", "is"
   * `<Value>{{value}}</Value>` - eg "Hawk", "Sparrow", "Eagle"
   *
   * Where applicable, a `count` is passed, allowing you to pluralize where needed, by using
   * suffixes such as `_zero`, `_one`, `_other` etc.
   *
   * Prefer (reasonable) brevity since many filters may be applied. For instance:
   * `<Field/> has ≤ <Value/>` may be better than
   * `<Field/> has less than or equal to <Value/>`
   **/
  'search.operator.array-count-equal.description_one':
    '<Field/> <Operator>ಹೊಂದಿದೆ</Operator> <Value>{{count}} ವಸ್ತು</Value>',
  'search.operator.array-count-equal.description_other':
    '<Field/> <Operator>ಹೊಂದಿದೆ</Operator> <Value>{{count}} ವಸ್ತುಗಳು</Value>',
  'search.operator.array-count-equal.name': 'ಪ್ರಮಾಣ ಇದೆ',
  'search.operator.array-count-gt.description_one':
    '<Field/> <Operator>ಹೆಚ್ಚು ></Operator> <Value>{{count}} ವಸ್ತು</Value>',
  'search.operator.array-count-gt.description_other':
    '<Field/> <Operator>ಹೆಚ್ಚು ></Operator> <Value>{{count}} ವಸ್ತುಗಳು</Value>',
  'search.operator.array-count-gt.name': 'ಪ್ರಮಾಣ ಹೆಚ್ಚು ಇದೆ',
  'search.operator.array-count-gte.description_one':
    '<Field/> <Operator>ಹೆಚ್ಚು ಅಥವಾ ಸಮಾನ ≥</Operator> <Value>{{count}} ವಸ್ತು</Value>',
  'search.operator.array-count-gte.description_other':
    '<Field/> <Operator>ಹೆಚ್ಚು ಅಥವಾ ಸಮಾನ ≥</Operator> <Value>{{count}} ವಸ್ತುಗಳು</Value>',
  'search.operator.array-count-gte.name': 'ಪ್ರಮಾಣ ಹೆಚ್ಚು ಅಥವಾ ಸಮಾನ ಇದೆ',
  'search.operator.array-count-lt.description_one':
    '<Field/> <Operator>ಕಡಿಮೆ <</Operator> <Value>{{count}} ವಸ್ತು</Value>',
  'search.operator.array-count-lt.description_other':
    '<Field/> <Operator>ಕಡಿಮೆ <</Operator> <Value>{{count}} ವಸ್ತುಗಳು</Value>',
  'search.operator.array-count-lt.name': 'ಪ್ರಮಾಣ ಕಡಿಮೆ ಇದೆ',
  'search.operator.array-count-lte.description_one':
    '<Field/> <Operator>ಕಡಿಮೆ ಅಥವಾ ಸಮಾನ ≤</Operator> <Value>{{count}} ವಸ್ತು</Value>',
  'search.operator.array-count-lte.description_other':
    '<Field/> <Operator>ಕಡಿಮೆ ಅಥವಾ ಸಮಾನ ≤</Operator> <Value>{{count}} ವಸ್ತುಗಳು</Value>',
  'search.operator.array-count-lte.name': 'ಪ್ರಮಾಣ ಕಡಿಮೆ ಅಥವಾ ಸಮಾನ ಇದೆ',
  'search.operator.array-count-not-equal.description_one':
    '<Field/> <Operator>ಹೊಂದಿಲ್ಲ</Operator> <Value>{{count}} ವಸ್ತು</Value>',
  'search.operator.array-count-not-equal.description_other':
    '<Field/> <Operator>ಹೊಂದಿಲ್ಲ</Operator> <Value>{{count}} ವಸ್ತುಗಳು</Value>',
  'search.operator.array-count-not-equal.name': 'ಪ್ರಮಾಣವು ಅಲ್ಲ',
  /**
   * Array should have a count within the range of given filter values.
   * Gets passed `{{from}}` and `{{to}}` values.
   **/
  'search.operator.array-count-range.description':
    '<Field/> <Operator>ನಡುವೆ ಹೊಂದಿದೆ</Operator> <Value>{{from}} → {{to}} ವಸ್ತುಗಳು</Value>',
  'search.operator.array-count-range.name': 'ಪ್ರಮಾಣವು ನಡುವೆ ಇದೆ',
  'search.operator.array-list-includes.description':
    '<Field/> <Operator>ಒಳಗೊಂಡಿದೆ</Operator> <Value>{{value}}</Value>',
  'search.operator.array-list-includes.name': 'ಒಳಗೊಂಡಿದೆ',
  'search.operator.array-list-not-includes.description':
    '<Field/> <Operator>ಒಳಗೊಂಡಿಲ್ಲ</Operator> <Value>{{value}}</Value>',
  'search.operator.array-list-not-includes.name': 'ಒಳಗೊಂಡಿಲ್ಲ',
  'search.operator.array-reference-includes.description':
    '<Field/> <Operator>ಒಳಗೊಂಡಿದೆ</Operator> <Value>{{value}}</Value>',
  'search.operator.array-reference-includes.name': 'ಒಳಗೊಂಡಿದೆ',
  'search.operator.array-reference-not-includes.description':
    '<Field/> <Operator>ಒಳಗೊಂಡಿಲ್ಲ</Operator> <Value>{{value}}</Value>',
  'search.operator.array-reference-not-includes.name': 'ಒಳಗೊಂಡಿಲ್ಲ',
  'search.operator.asset-file-equal.description':
    '<Field/> <Operator>ಇದೆ</Operator> <Value>{{value}}</Value>',
  'search.operator.asset-file-equal.name': 'ಇದೆ',
  'search.operator.asset-file-not-equal.description':
    '<Field/> <Operator>ಅಲ್ಲ</Operator> <Value>{{value}}</Value>',
  'search.operator.asset-file-not-equal.name': 'ಅಲ್ಲ',
  'search.operator.asset-image-equal.description':
    '<Field/> <Operator>ಇದೆ</Operator> <Value>{{value}}</Value>',
  'search.operator.asset-image-equal.name': 'ಇದೆ',
  'search.operator.asset-image-not-equal.description':
    '<Field/> <Operator>ಅಲ್ಲ</Operator> <Value>{{value}}</Value>',
  'search.operator.asset-image-not-equal.name': 'ಅಲ್ಲ',
  /**
   * Boolean value should be the given filter value (true/false).
   * Context passed is `true` and `false`, allowing for more specific translations:
   * - `search.operator.boolean-equal.description_true`
   * - `search.operator.boolean-equal.description_false`
   */
  'search.operator.boolean-equal.description':
    '<Field/> <Operator>ಇದೆ</Operator> <Value>{{value}}</Value>',
  'search.operator.boolean-equal.name': 'ಇದೆ',
  'search.operator.date-after.description':
    '<Field/> <Operator>ನಂತರ ಇದೆ</Operator> <Value>{{value}}</Value>',
  'search.operator.date-after.name': 'ನಂತರ',
  'search.operator.date-before.description':
    '<Field/> <Operator>ಮೊದಲು ಇದೆ</Operator> <Value>{{value}}</Value>',
  'search.operator.date-before.name': 'ಮೊದಲು',
  'search.operator.date-equal.description':
    '<Field/> <Operator>ಅದು</Operator> <Value>{{value}}</Value>',
  'search.operator.date-equal.name': 'ಅದು',
  'search.operator.date-last.description':
    '<Field/> <Operator>ಕೊನೆಯ</Operator> <Value>{{value}}</Value>ರಲ್ಲಿ ಇದೆ',
  'search.operator.date-last.name': 'ಕೊನೆಯ',
  'search.operator.date-not-equal.description':
    '<Field/> <Operator>ಅದು ಅಲ್ಲ</Operator> <Value>{{value}}</Value>',
  'search.operator.date-not-equal.name': 'ಅದು ಅಲ್ಲ',
  'search.operator.date-range.description': '<Field/> <Operator>ನಡುವೆ ಇದೆ</Operator> <Value/>',
  'search.operator.date-range.name': 'ನಡುವೆ ಇದೆ',
  'search.operator.date-time-after.description':
    '<Field/> <Operator>ನಂತರ</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-after.name': 'ನಂತರ',
  'search.operator.date-time-before.description':
    '<Field/> <Operator>ಮೊದಲು</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-before.name': 'ಮೊದಲು',
  'search.operator.date-time-equal.description':
    '<Field/> <Operator>ಅದು</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-equal.name': 'ಅದು',
  'search.operator.date-time-last.description':
    '<Field/> <Operator>ಕೊನೆಯ</Operator> <Value>{{value}}</Value>ರಲ್ಲಿ ಇದೆ',
  'search.operator.date-time-last.name': 'ಕೊನೆಯ',
  'search.operator.date-time-not-equal.description':
    '<Field/> <Operator>ಅದು ಅಲ್ಲ</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-not-equal.name': 'ಅದು ಅಲ್ಲ',
  'search.operator.date-time-range.description': '<Field/> <Operator>ನಡುವೆ ಇದೆ</Operator> <Value/>',
  'search.operator.date-time-range.name': 'ನಡುವೆ ಇದೆ',
  'search.operator.defined.description': '<Field/> <Operator>ಅದು</Operator> <Value>ಖಾಲಿ ಅಲ್ಲ</Value>',
  'search.operator.defined.name': 'ಖಾಲಿ ಅಲ್ಲ',
  'search.operator.not-defined.description': '<Field/> <Operator>ಅದು</Operator> <Value>ಖಾಲಿ</Value>',
  'search.operator.not-defined.name': 'ಖಾಲಿ',
  'search.operator.number-equal.description':
    '<Field/> <Operator>ಇದೆ</Operator> <Value>{{value}}</Value>',
  'search.operator.number-equal.name': 'ಇದೆ',
  'search.operator.number-gt.description':
    '<Field/> <Operator>></Operator> <Value>{{value}}</Value>',
  'search.operator.number-gt.name': 'ಗಿಂತ ಹೆಚ್ಚು',
  'search.operator.number-gte.description':
    '<Field/> <Operator>≥</Operator> <Value>{{value}}</Value>',
  'search.operator.number-gte.name': 'ಗಿಂತ ಹೆಚ್ಚು ಅಥವಾ ಸಮ',
  'search.operator.number-lt.description':
    '<Field/> <Operator><</Operator> <Value>{{value}}</Value>',
  'search.operator.number-lt.name': 'ಗಿಂತ ಕಡಿಮೆ',
  'search.operator.number-lte.description':
    '<Field/> <Operator>≤</Operator> <Value>{{value}}</Value>',
  'search.operator.number-lte.name': 'ಗಿಂತ ಕಡಿಮೆ ಅಥವಾ ಸಮ',
  'search.operator.number-not-equal.description':
    '<Field/> <Operator>ಅಲ್ಲ</Operator> <Value>{{value}}</Value>',
  'search.operator.number-not-equal.name': 'ಅಲ್ಲ',
  'search.operator.number-range.description':
    '<Field/> <Operator>ನಡುವೆ ಇದೆ</Operator> <Value>{{from}} → {{to}}</Value>',
  'search.operator.number-range.name': 'ನಡುವೆ ಇದೆ',
  'search.operator.portable-text-contains.description':
    '<Field/> <Operator>ಒಳಗೊಂಡಿದೆ</Operator> <Value>{{value}}</Value>',
  'search.operator.portable-text-contains.name': 'ಒಳಗೊಂಡಿದೆ',
  'search.operator.portable-text-equal.description':
    '<Field/> <Operator>ಇದೆ</Operator> <Value>{{value}}</Value>',
  'search.operator.portable-text-equal.name': 'ಇದೆ',
  'search.operator.portable-text-not-contains.description':
    '<Field/> <Operator>ಒಳಗೊಂಡಿಲ್ಲ</Operator> <Value>{{value}}</Value>',
  'search.operator.portable-text-not-contains.name': 'ಒಳಗೊಂಡಿಲ್ಲ',
  'search.operator.portable-text-not-equal.description':
    '<Field/> <Operator>ಅಲ್ಲ</Operator> <Value>{{value}}</Value>',
  'search.operator.portable-text-not-equal.name': 'ಅಲ್ಲ',
  'search.operator.reference-asset-file.description':
    '<Field/> <Operator>→</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-asset-file.name': 'ಫೈಲ್',
  'search.operator.reference-asset-image.description':
    '<Field/> <Operator>→</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-asset-image.name': 'ಚಿತ್ರ',
  'search.operator.reference-document.description':
    '<Field/> <Operator>→</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-document.name': 'ದಾಖಲೆ',
  'search.operator.reference-equal.description':
    '<Field/> <Operator>ಇದೆ</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-equal.name': 'ಇದೆ',
  'search.operator.reference-not-equal.description':
    '<Field/> <Operator>ಇಲ್ಲ</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-not-equal.name': 'ಇಲ್ಲ',
  'search.operator.slug-contains.description':
    '<Field/> <Operator>ಒಳಗೊಂಡಿದೆ</Operator> <Value>{{value}}</Value>',
  'search.operator.slug-contains.name': 'ಒಳಗೊಂಡಿದೆ',
  'search.operator.slug-equal.description':
    '<Field/> <Operator>ಇದೆ</Operator> <Value>{{value}}</Value>',
  'search.operator.slug-equal.name': 'ಇದೆ',
  'search.operator.slug-not-contains.description':
    '<Field/> <Operator>ಒಳಗೊಂಡಿಲ್ಲ</Operator> <Value>{{value}}</Value>',
  'search.operator.slug-not-contains.name': 'ಒಳಗೊಂಡಿಲ್ಲ',
  'search.operator.slug-not-equal.description':
    '<Field/> <Operator>ಇಲ್ಲ</Operator> <Value>{{value}}</Value>',
  'search.operator.slug-not-equal.name': 'ಇಲ್ಲ',
  'search.operator.string-contains.description':
    '<Field/> <Operator>ಒಳಗೊಂಡಿದೆ</Operator> <Value>{{value}}</Value>',
  'search.operator.string-contains.name': 'ಒಳಗೊಂಡಿದೆ',
  'search.operator.string-equal.description':
    '<Field/> <Operator>ಇದೆ</Operator> <Value>{{value}}</Value>',
  'search.operator.string-equal.name': 'ಇದೆ',
  'search.operator.string-list-equal.description':
    '<Field/> <Operator>ಇದೆ</Operator> <Value>{{value}}</Value>',
  'search.operator.string-list-equal.name': 'ಇದೆ',
  'search.operator.string-list-not-equal.description':
    '<Field/> <Operator>ಇಲ್ಲ</Operator> <Value>{{value}}</Value>',
  'search.operator.string-list-not-equal.name': 'ಇಲ್ಲ',
  'search.operator.string-not-contains.description':
    '<Field/> <Operator>ಒಳಗೊಂಡಿಲ್ಲ</Operator> <Value>{{value}}</Value>',
  'search.operator.string-not-contains.name': 'ಒಳಗೊಂಡಿಲ್ಲ',
  'search.operator.string-not-equal.description':
    '<Field/> <Operator>ಅಲ್ಲ</Operator> <Value>{{value}}</Value>',
  'search.operator.string-not-equal.name': 'ಅಲ್ಲ',
  /** Label for the "Best match" search ordering type */
  'search.ordering.best-match-label': 'ಅತ್ಯುತ್ತಮ ಹೊಂದಾಣಿಕೆ',
  /** Label for the "Created: Oldest first" search ordering type */
  'search.ordering.created-ascending-label': 'ರಚಿಸಲಾಗಿದೆ: ಹಳೆಯದು ಮೊದಲು',
  /** Label for the "Created: Newest first" search ordering type */
  'search.ordering.created-descending-label': 'ರಚಿಸಲಾಗಿದೆ: ಹೊಸದು ಮೊದಲು',
  /** Label for the "Updated: Oldest first" search ordering type */
  'search.ordering.updated-ascending-label': 'ನವೀಕರಿಸಲಾಗಿದೆ: ಹಳೆಯದು ಮೊದಲು',
  /** Label for the "Updated: Newest first" search ordering type */
  'search.ordering.updated-descending-label': 'ನವೀಕರಿಸಲಾಗಿದೆ: ಹೊಸದು ಮೊದಲು',
  /** Placeholder text for the global search input field */
  'search.placeholder': 'ಹುಡುಕಾಟ',
  /** Accessibility label for the recent searches section, shown when no valid search terms has been given */
  'search.recent-searches-aria-label': 'ಇತ್ತೀಚಿನ ಹುಡುಕಾಟಗಳು',
  /** Label/heading shown for the recent searches section */
  'search.recent-searches-label': 'ಇತ್ತೀಚಿನ ಹುಡುಕಾಟಗಳು',
  /** Accessibility label for the search results section, shown when the user has typed valid terms */
  'search.search-results-aria-label': 'ಹುಡುಕಾಟದ ಫಲಿತಾಂಶಗಳು',

  /** Accessibility label for the navbar status button */
  'status-button.aria-label': 'ಸಂರಚನಾ ಸ್ಥಿತಿ',

  'time-zone.action.search-for-timezone-placeholder': 'ನಗರ ಅಥವಾ ಸಮಯ ವಲಯವನ್ನು ಹುಡುಕಿ',
  'time-zone.action.select-local-time-zone': 'ಸ್ಥಳೀಯ ಸಮಯ ವಲಯವನ್ನು ಆರಿಸಿ',
  'time-zone.dialog-info.content-releases':
    'ಆಯ್ದ ಸಮಯ ವಲಯವು ವಿಷಯ ಬಿಡುಗಡೆಗಳಲ್ಲಿ ದಿನಾಂಕಗಳನ್ನು ಹೇಗೆ ಪ್ರತಿನಿಧಿಸುತ್ತದೆ ಎಂಬುದನ್ನು ಬದಲಾಯಿಸುತ್ತದೆ.',
  'time-zone.dialog-info.input':
    'ಆಯ್ದ ಸಮಯ ವಲಯವು ಈ ದಾಖಲೆಯಲ್ಲಿ ಈ ಇನ್‌ಪುಟ್‌ಗೆ ಮಾತ್ರ ದಿನಾಂಕಗಳನ್ನು ಹೇಗೆ ಪ್ರತಿನಿಧಿಸುತ್ತದೆ ಎಂಬುದನ್ನು ಬದಲಾಯಿಸುತ್ತದೆ.',
  'time-zone.dialog-info.scheduled-publishing':
    'ಆಯ್ದ ಸಮಯ ವಲಯವು ವೇಳಾಪಟ್ಟಿಗಳಲ್ಲಿ ದಿನಾಂಕಗಳನ್ನು ಹೇಗೆ ಪ್ರತಿನಿಧಿಸುತ್ತದೆ ಎಂಬುದನ್ನು ಬದಲಾಯಿಸುತ್ತದೆ.',
  'time-zone.local-time': 'ಸ್ಥಳೀಯ ಸಮಯ',
  'time-zone.time-zone': 'ಸಮಯ ವಲಯ',
  /**
   * Tooltip content for the time zone dialog
   * @deprecated no longer in use
   */
  'time-zone.time-zone-tooltip-content-releases':
    '{{alternativeName}} GMT{{offset}} ನಲ್ಲಿ ಬಿಡುಗಡೆಗಳನ್ನು ಪ್ರದರ್ಶಿಸುತ್ತಿದೆ',
  'time-zone.time-zone-tooltip-input':
    '{{alternativeName}} GMT{{offset}} ನಲ್ಲಿ <em>{{title}}</em> ಅನ್ನು ಪ್ರದರ್ಶಿಸುತ್ತಿದೆ',
  /**
   * Tooltip content for the time zone dialog
   * @deprecated no longer in use
   */
  'time-zone.time-zone-tooltip-scheduled-publishing':
    '{{alternativeName}} GMT{{offset}} ನಲ್ಲಿ ವೇಳಾಪಟ್ಟಿಗಳನ್ನು ಪ್ರದರ್ಶಿಸುತ್ತಿದೆ',

  /** Title for the changes tooltip in the history inspector*/
  'timeline.changes.title': 'ಬದಲಾವಣೆಗಳು ಮಾಡಿದವರು',
  /** Description for error when the timeline for the given document can't be loaded */
  'timeline.error.load-document-changes-description': 'ದಾಖಲೆಯ ಇತಿಹಾಸ ವಹಿವಾಟುಗಳು ಪ್ರಭಾವಿತವಾಗಿಲ್ಲ.',
  /** Title for error when the timeline for the given document can't be loaded */
  'timeline.error.load-document-changes-title': 'ದಾಖಲೆಯ ಬದಲಾವಣೆಗಳನ್ನು ಪಡೆಯುವಾಗ ದೋಷ ಸಂಭವಿಸಿದೆ.',
  /** Description for error when the timeline for the given document can't be loaded */
  'timeline.error.load-document-changes-version-description':
    'ದಾಖಲೆ ಇತಿಹಾಸವನ್ನು ನೋಡಲು ಸ್ಟುಡಿಯೋ ಕಾನ್ಫಿಗ್ ಮೂಲಕ ಈವೆಂಟ್ಸ್ API ಅನ್ನು ಸಕ್ರಿಯಗೊಳಿಸಿ.',
  /** Title for error when the timeline for the given version document can't be loaded */
  'timeline.error.load-document-changes-version-title':
    'ಆವೃತ್ತಿ ದಾಖಲೆಗಳ ಇತಿಹಾಸ ಕೇವಲ ಈವೆಂಟ್ಸ್ API ಮೂಲಕ ಲಭ್ಯವಿದೆ.',
  /** Error description for when the document doesn't have history */
  'timeline.error.no-document-history-description':
    'ದಾಖಲೆಯ ವಿಷಯವನ್ನು ಬದಲಿಸುವಾಗ, ದಾಖಲೆಯ ಆವೃತ್ತಿಗಳು ಈ ಮೆನುವಿನಲ್ಲಿ ಕಾಣಿಸಲಿವೆ.',
  /** Error title for when the document doesn't have history */
  'timeline.error.no-document-history-title': 'ದಾಖಲೆಯ ಇತಿಹಾಸವಿಲ್ಲ',
  /** Error prompt when revision cannot be loaded */
  'timeline.error.unable-to-load-revision': 'ಪರಿಷ್ಕರಣೆ ಲೋಡ್ ಮಾಡಲು ಅಸಾಧ್ಯ',
  /** Label for when the timeline item is the latest in the history */
  'timeline.latest': 'ಇತ್ತೀಚಿನ',
  /** Label for latest revision for timeline menu dropdown */
  'timeline.latest-revision': 'ಇತ್ತೀಚಿನ ಪರಿಷ್ಕರಣೆ',
  /**
   * Label for latest revision for timeline menu dropdown
   * @deprecated as of `v3.47.0` `timeline.latest-revision` should be used instead. Note: _usage_ of this key is deprecated, but Studios on `< v3.47.0` still require this key to be _defined_
   * */
  'timeline.latest-version': 'ಇತ್ತೀಚಿನ ಆವೃತ್ತಿ',
  /** The aria-label for the list of revisions in the timeline */
  'timeline.list.aria-label': 'ದಾಖಲೆಯ ಪರಿಷ್ಕರಣೆಗಳು',
  /** Label for loading history */
  'timeline.loading-history': 'ಇತಿಹಾಸ ಲೋಡ್ ಮಾಡುತ್ತಿದೆ…',
  'timeline.no-previous-events': 'ಹಿಂದಿನ ಘಟನೆಗಳು ಇಲ್ಲ',
  /** Label shown in review changes timeline when a document has been created */
  'timeline.operation.created': 'ರಚಿಸಲಾಗಿದೆ',
  /** Label shown in review changes timeline when a document has been created, with a timestamp */
  'timeline.operation.created_timestamp': 'ರಚಿಸಲಾಗಿದೆ: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document was initially created */
  'timeline.operation.created-initial': 'ರಚಿಸಲಾಗಿದೆ',
  /** Label shown in review changes timeline when a document was initially created, with a timestamp */
  'timeline.operation.created-initial_timestamp': 'ರಚಿಸಲಾಗಿದೆ: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document has been deleted */
  'timeline.operation.deleted': 'ಅಳಿಸಲಾಗಿದೆ',
  /** Label shown in review changes timeline when a document has been deleted, with a timestamp */
  'timeline.operation.deleted_timestamp': 'ಅಳಿಸಲಾಗಿದೆ: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a draft document has been created*/
  'timeline.operation.draft-created': 'ಮುಸದ್ದೆ ರಚಿಸಲಾಗಿದೆ',
  /** Label shown in review changes timeline when a draft document has been created, with a timestamp */
  'timeline.operation.draft-created_timestamp': 'ಮುಸದ್ದೆ ರಚಿಸಲಾಗಿದೆ: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a draft has been discarded */
  'timeline.operation.draft-discarded': 'ಕರಡು ತ್ಯಜಿಸಲಾಗಿದೆ',
  /** Label shown in review changes timeline when a draft has been discarded, with a timestamp */
  'timeline.operation.draft-discarded_timestamp': 'ಕರಡು ತ್ಯಜಿಸಲಾಗಿದೆ: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a draft has been edited */
  'timeline.operation.edited-draft': 'ಸಂಪಾದಿಸಲಾಗಿದೆ',
  /** Label shown in review changes timeline when a draft has been edited, with a timestamp */
  'timeline.operation.edited-draft_timestamp': 'ಸಂಪಾದಿಸಲಾಗಿದೆ: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document has been edited live */
  'timeline.operation.edited-live': 'ನೇರ ಸಂಪಾದನೆ ಮಾಡಲಾಗಿದೆ',
  /** Label shown in review changes timeline when a document has been edited live, with a timestamp */
  'timeline.operation.edited-live_timestamp': 'ನೇರ ಸಂಪಾದನೆ ಮಾಡಲಾಗಿದೆ: {{timestamp, datetime}}',
  /** Label shown in review changes timeline event when transactions have been deleted by retention policy */
  'timeline.operation.history-cleared': 'ಉಳಿತಾಯ ನೀತಿಯಿಂದ ಅಳಿಸಲಾಗಿದೆ',
  /** Label shown in review changes timeline when a document was published */
  'timeline.operation.published': 'ಪ್ರಕಟಿಸಲಾಗಿದೆ',
  /** Label shown in review changes timeline when a document was published, with a timestamp */
  'timeline.operation.published_timestamp': 'ಪ್ರಕಟಿಸಲಾಗಿದೆ: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document was unpublished */
  'timeline.operation.unpublished': 'ಪ್ರಕಟಣೆ ರದ್ದುಗೊಳಿಸಲಾಗಿದೆ',
  /** Label shown in review changes timeline when a document was unpublished, with a timestamp */
  'timeline.operation.unpublished_timestamp': 'ಪ್ರಕಟಣೆ ರದ್ದುಗೊಳಿಸಲಾಗಿದೆ: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document version has been created */
  'timeline.operation.version-created': 'ಆವೃತ್ತಿ ರಚಿಸಲಾಗಿದೆ',
  /** Label shown in review changes timeline when a document version has been created, with a timestamp */
  'timeline.operation.version-created_timestamp': 'ಆವೃತ್ತಿ ರಚಿಸಲಾಗಿದೆ: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document version has been discarded */
  'timeline.operation.version-discarded': 'ಆವೃತ್ತಿ ತ್ಯಜಿಸಲಾಗಿದೆ',
  /** Label shown in review changes timeline when a document version has been discarded, with a timestamp */
  'timeline.operation.version-discarded_timestamp': 'ಆವೃತ್ತಿ ತ್ಯಜಿಸಲಾಗಿದೆ: {{timestamp, datetime}}',
  /**
   * Label for determining since which version the changes for timeline menu dropdown are showing.
   * Receives the time label as a parameter (`timestamp`).
   */
  'timeline.since': 'ಈ ಕಾಲದಿಂದ: {{timestamp, datetime}}',
  /** Label for missing change version for timeline menu dropdown are showing */
  'timeline.since-version-missing': 'ಈ ಕಾಲದಿಂದ: ಅಜ್ಞಾತ ಆವೃತ್ತಿ',

  /** Aria label for the action buttons in the PTE toolbar */
  'toolbar.portable-text.action-button-aria-label': '{{action}}',

  /** Accessibility label for the breadcrumb menu */
  'tree-editing-dialog.breadcrumbs.menu': 'ಬ್ರೆಡ್‌ಕ್ರಂಬ್ ಮೆನು',
  /** Title placeholder for search input in array of objects */
  'tree-editing-dialog.search-placeholder': 'ಹುಡುಕು',
  /** Menu aria label for the search menu */
  'tree-editing-dialog.search.menu-label': 'ಹುಡುಕಾಟ ಮೆನು',
  /** Title label for when no search results are found on the tree of objects */
  'tree-editing-dialog.search.no-results-title': 'ಯಾವುದೇ ಫಲಿತಾಂಶಗಳು ಕಂಡುಬಂದಿಲ್ಲ',
  /** Label to close the sidebar */
  'tree-editing-dialog.sidebar.action.close': 'ಸೈಡ್‌ಬಾರ್ ಮುಚ್ಚಿ',
  /** Collapse label the menu item in the sidebar  */
  'tree-editing-dialog.sidebar.action.collapse': 'ಸಂಕೋಚಿಸಿ',
  /** Label to close the dialog */
  'tree-editing-dialog.sidebar.action.done': 'ಮುಗಿದಿದೆ',
  /** Exapnd label the menu item in the sidebar  */
  'tree-editing-dialog.sidebar.action.expand': 'ವಿಸ್ತರಿಸಿ',
  /** Label to open the sidebar */
  'tree-editing-dialog.sidebar.action.open': 'ಸೈಡ್‌ಬಾರ್ ತೆರೆಯಿರಿ',

  /** Label for action to claim a project created through unauthenticated provisioning */
  'user-menu.action.claim-project': 'ಈ ಪ್ರಾಜೆಕ್ಟ್ ಅನ್ನು ಕ್ಲೈಮ್ ಮಾಡಿ',
  /** Label for button showing the free trial days left */
  'user-menu.action.free-trial_one': 'ಉಚಿತ ಪರೀಕ್ಷಾ ಅವಧಿಯಲ್ಲಿ {{count}} ದಿನ ಉಳಿದಿದೆ',
  'user-menu.action.free-trial_other': 'ಉಚಿತ ಪರೀಕ್ಷಾ ಅವಧಿಯಲ್ಲಿ {{count}} ದಿನಗಳು ಉಳಿದಿವೆ',
  /** Label for the button showed after trial ended */
  'user-menu.action.free-trial-finished': 'ಉಚಿತದಿಂದ ಅಪ್‌ಗ್ರೇಡ್ ಮಾಡಿ',
  /** Label for action to invite members to the current sanity project */
  'user-menu.action.invite-members': 'ಸದಸ್ಯರನ್ನು ಆಹ್ವಾನಿಸಿ',
  /** Accessibility label for action to invite members to the current sanity project */
  'user-menu.action.invite-members-aria-label': 'ಸದಸ್ಯರನ್ನು ಆಹ್ವಾನಿಸಿ',
  /** Label for action to manage the current sanity project */
  'user-menu.action.manage-project': 'ಯೋಜನೆಯನ್ನು ನಿರ್ವಹಿಸಿ',
  /** Accessibility label for the action to manage the current project */
  'user-menu.action.manage-project-aria-label': 'ಯೋಜನೆಯನ್ನು ನಿರ್ವಹಿಸಿ',
  /** Tooltip helper text when portable text annotation is disabled for empty block*/
  'user-menu.action.portable-text.annotation-disabled_empty-block':
    'ಖಾಲಿ ಬ್ಲಾಕ್‌ಗೆ {{name}} ಅನ್ವಯಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ',
  /** Tooltip helper text when portable text annotation is disabled for multiple blocks */
  'user-menu.action.portable-text.annotation-disabled_multiple-blocks':
    'ಬಹುಬ್ಲಾಕ್‌ಗಳಿಗೆ {{name}} ಅನ್ವಯಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ',
  /** Label for action to sign out of the current sanity project */
  'user-menu.action.sign-out': 'ಸೈನ್ ಔಟ್',
  /** Title for appearance section for the current studio (dark / light / system scheme) */
  'user-menu.appearance-title': 'ರೂಪರೇಷೆ',
  /** Label for close menu button for user menu */
  'user-menu.close-menu': 'ಮೆನು ಮುಚ್ಚು',
  /** Description for using the "dark theme" in the appearance user menu */
  'user-menu.color-scheme.dark-description': 'ಡಾರ್ಕ್ ರೂಪರೇಷೆ ಬಳಸಿ',
  /** Title for using the "dark theme" in the appearance user menu */
  'user-menu.color-scheme.dark-title': 'ಡಾರ್ಕ್',
  /** Description for using the "light theme" in the appearance user menu */
  'user-menu.color-scheme.light-description': 'ಲೈಟ್ ರೂಪರೇಷೆ ಬಳಸಿ',
  /** Title for using the "light theme" in the appearance user menu */
  'user-menu.color-scheme.light-title': 'ಲೈಟ್',
  /** Description for using "system apparence" in the appearance user menu */
  'user-menu.color-scheme.system-description': 'ಸಿಸ್ಟಮ್ ರೂಪರೇಷೆ ಬಳಸಿ',
  /** Title for using system apparence in the appearance user menu */
  'user-menu.color-scheme.system-title': 'ಸಿಸ್ಟಮ್',
  /** Title for locale section for the current studio */
  'user-menu.locale-title': 'ಭಾಷೆ',
  /** Label for tooltip to show which provider the currently logged in user is using */
  'user-menu.login-provider': '{{providerTitle}} ಮೂಲಕ ಸೈನ್ ಇನ್ ಆಗಿದ್ದೀರಿ',
  /** Label for open menu button for user menu */
  'user-menu.open-menu': 'ಮೆನು ತೆರೆ',

  /** Placeholder of every search field that filters variant definitions: the Variants overview and the variant creation form's picker */
  'variants.definitions.search.placeholder': 'ವೇರಿಯಂಟ್ ವ್ಯಾಖ್ಯಾನಗಳನ್ನು ಹುಡುಕಿ…',
  /** In a list of variant definitions, the heading above the ones the document has a version in, with how many */
  'variants.definitions.section.of-document': undefined, // 'Variants of this document ({{count}})'
  /** In a list of variant definitions, the heading above the ones the document has no version in yet */
  'variants.definitions.section.other': 'ಇತರ ವೇರಿಯಂಟ್‌ಗಳು',

  /** Label for other users' agent bundle versions */
  'version.agent-bundle.agent-changes': 'Agent ಬದಲಾವಣೆಗಳು',
  /** Label for the current user's agent bundle versions */
  'version.agent-bundle.proposed-changes': 'ಪ್ರಸ್ತಾವಿತ ಬದಲಾವಣೆಗಳು',

  /**
   * Label for action to add a workspace (currently a developer-oriented action, as this will
   * lead to the documentation on workspace configuration)
   */
  'workspaces.action.add-workspace': 'ವರ್ಕ್‌ಸ್ಪೇಸ್ ಸೇರಿಸಿ',
  /**
   * Label for action to choose a different workspace, in the case where you are not logged in,
   * have selected a workspace, and are faced with the authentication options for the selected
   * workspace. In other words, label for the action shown when you have reconsidered which
   * workspace to authenticate in.
   */
  'workspaces.action.choose-another-workspace': 'ಬೇರೆ ವರ್ಕ್‌ಸ್ಪೇಸ್ ಆಯ್ಕೆಮಾಡಿ',
  /** Label for title to switch workspace before workspaces are listed */
  'workspaces.action.switch-workspace': 'ಕಾರ್ಯಸ್ಥಳ ಬದಲಾಯಿಸಿ',
  /** Label for heading that indicates that you can choose your workspace */
  'workspaces.choose-your-workspace-label': 'ನಿಮ್ಮ ವರ್ಕ್‌ಸ್ಪೇಸ್ ಆಯ್ಕೆಮಾಡಿ',
  /** Label for the workspace menu */
  'workspaces.select-workspace-aria-label': 'ವರ್ಕ್‌ಸ್ಪೇಸ್ ಆಯ್ಕೆಮಾಡಿ',
  /** Button label for opening the workspace switcher */
  'workspaces.select-workspace-label': 'ವರ್ಕ್‌ಸ್ಪೇಸ್ ಆಯ್ಕೆಮಾಡಿ',
  /** Tooltip for the workspace menu */
  'workspaces.select-workspace-tooltip': 'ವರ್ಕ್‌ಸ್ಪೇಸ್ ಆಯ್ಕೆಮಾಡಿ',
  /** Title for Workplaces dropdown menu */
  'workspaces.title': 'ವರ್ಕ್‌ಸ್ಪೇಸ್‌ಗಳು',
})
