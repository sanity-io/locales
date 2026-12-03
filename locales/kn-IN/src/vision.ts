import {removeUndefinedLocaleResources} from 'sanity/i18n'

export default removeUndefinedLocaleResources({
  /** Label for action "Copy to clipboard", tied to the "Query URL" field. Also used for accessibility purposes on button */
  'action.copy-url-to-clipboard': 'ಕ್ಲಿಪ್‌ಬೋರ್ಡ್‌ಗೆ ನಕಲಿಸಿ',
  /** Label for deleting a query */
  'action.delete': 'ಅಳಿಸು',
  /** Label for editing a query's title */
  'action.edit-title': 'ಶೀರ್ಷಿಕೆ ಸಂಪಾದಿಸಿ',
  /** Label for stopping an ongoing listen operation */
  'action.listen-cancel': 'ನಿಲ್ಲಿಸು',
  /** Label for setting up a listener */
  'action.listen-execute': 'ಆಲಿಸು',
  /** Label for query loading table */
  'action.load-queries': 'ಪ್ರಶ್ನೆಗಳನ್ನು ಲೋಡ್ ಮಾಡಿ',
  /** Label for loading a query */
  'action.load-query': 'ಪ್ರಶ್ನೆ ಲೋಡ್ ಮಾಡಿ',
  /** Label for cancelling an ongoing query */
  'action.query-cancel': 'ರದ್ದುಮಾಡು',
  /** Label for executing the query, eg doing a fetch */
  'action.query-execute': 'ಫೆಚ್ ಮಾಡು',
  /** Label for saving a query */
  'action.save-personal-copy': 'ವೈಯಕ್ತಿಕ ಪ್ರತಿಯನ್ನು ಉಳಿಸಿ',
  /** Label for saving a personal query */
  'action.save-personal-query': 'ವೈಯಕ್ತಿಕವಾಗಿ ಉಳಿಸಿ',
  /** Label for saving a query */
  'action.save-query': 'ಪ್ರಶ್ನೆ ಉಳಿಸಿ',
  /** Label for saving a shared query */
  'action.save-shared-query': 'ಹಂಚಿಕೆಯಾಗಿ ಉಳಿಸಿ',
  /** Label for unsharing a query */
  'action.unshare': 'ಹಂಚಿಕೆ ರದ್ದುಮಾಡಿ',
  /** Label for updating a query */
  'action.update': 'ನವೀಕರಿಸಿ',

  /** Label for actions user can take */
  'label.actions': 'ಕ್ರಿಯೆಗಳು',
  /** Label for all saved queries */
  'label.all': 'ಎಲ್ಲಾ',
  /** Label for saved queries that have been edited */
  'label.edited': 'ಸಂಪಾದಿತ',
  /**
   * Some features has a "New" label indicating that the feature was recently introduced.
   * This defines what the text of that label is. Keep it short and sweet.
   */
  'label.new': 'ಹೊಸ',
  /** Label for query type "personal" */
  'label.personal': 'ವೈಯಕ್ತಿಕ',
  /** Label for savedAt date */
  'label.saved-at': 'ಉಳಿಸಲಾಗಿದೆ',
  /** Saved queries */
  'label.saved-queries': 'ಉಳಿಸಿದ ಪ್ರಶ್ನೆಗಳು',
  /** Search queries */
  'label.search-queries': 'ಪ್ರಶ್ನೆಗಳನ್ನು ಹುಡುಕಿ',
  /** Share query */
  'label.share': 'ಹಂಚಿಕೊಳ್ಳಿ',
  /** Label for query type "shared" */
  'label.shared': 'ಹಂಚಿಕೆಯಾದ',
  /** Label for saved query type "team" */
  'label.team': 'ತಂಡ',
  /** Label for untitled query fallback */
  'label.untitled-query': 'ಶೀರ್ಷಿಕೆಯಿಲ್ಲದ',

  /** Error message for when the "Params" input are not a valid json */
  'params.error.params-invalid-json': 'ಪ್ಯಾರಾಮೀಟರ್‌ಗಳು ಮಾನ್ಯ JSON ಅಲ್ಲ',
  /** Label for "Params" (parameters) editor/input */
  'params.label': 'ಪ್ಯಾರಾಮೀಟರ್‌ಗಳು',

  /** Label for 'Column' indicator when there is an error within the query */
  'query.error.column': 'ಕಾಲಮ್',
  /** Label for 'Line' indicator when there is an error within the query */
  'query.error.line': 'ಸಾಲು',
  /** Extra explanation when a 400 is returned for a release perspective on an old API version */
  'query.error.unsupported-release-perspective': undefined, // 'This API version does not support complex perspectives. Use {{apiVersion}} or later.'
  /** Extra explanation when a 400 is returned for a variant on an incompatible API version */
  'query.error.unsupported-variant': undefined, // 'This API version does not support content variants. Use the experimental API version ({{apiVersion}}).'
  /** Label for "Query" editor/input */
  'query.label': 'ಪ್ರಶ್ನೆ',
  /** Label for the "Query URL" field, shown after executing a query, and allows for copying */
  'query.url': 'ಪ್ರಶ್ನೆ URL',

  /** Label for "End to End time" information of the fetched query */
  'result.end-to-end-time-label': 'ಅಂತ್ಯದಿಂದ ಅಂತ್ಯದವರೆಗೆ',
  /** Label for "Execution time" information of the fetched query */
  'result.execution-time-label': 'ನಿರ್ವಹಣೆ',
  /** Label for "Result" explorer/view */
  'result.label': 'ಫಲಿತಾಂಶ',
  /** Tooltip text shown when the query result is not encodable as CSV */
  'result.save-result-as-csv.not-csv-encodable': 'ಫಲಿತಾಂಶವನ್ನು CSV ರೂಪದಲ್ಲಿ ಎನ್ಕೋಡ್ ಮಾಡಲು ಸಾಧ್ಯವಿಲ್ಲ',
  /** Label for "Save result as" result action */
  'result.save-result-as-format': 'ಫಲಿತಾಂಶವನ್ನು ಹೀಗೆ ಉಳಿಸಿ <SaveResultButtons/>',
  /**
   * "Not applicable" message for when there is no Execution time or End to End time information
   * available for the query (eg when the query has not been executed, or errored)
   */
  'result.timing-not-applicable': 'ಲಭ್ಯವಿಲ್ಲ',

  /** Query already saved error label */
  'save-query.already-saved': 'ಪ್ರಶ್ನೆ ಈಗಾಗಲೇ ಉಳಿಸಲಾಗಿದೆ',
  /** Save error label */
  'save-query.error': 'ಪ್ರಶ್ನೆ ಉಳಿಸುವಲ್ಲಿ ದೋಷ',
  /** Save personal copy success label */
  'save-query.personal-copy-success': 'ವೈಯಕ್ತಿಕ ಪ್ರತಿಯನ್ನು ಉಳಿಸಲಾಗಿದೆ',
  /** Warning displayed before sharing a query */
  'save-query.share-warning':
    'ಹಂಚಿಕೆಯಾದ ಪ್ರಶ್ನೆಗಳನ್ನು ನಿಮ್ಮ dataset ನಲ್ಲಿ ದಾಖಲೆಗಳಾಗಿ ಸಂಗ್ರಹಿಸಲಾಗುತ್ತದೆ ಮತ್ತು ಅವು ನಿಮ್ಮ ದಾಖಲೆ ಕೋಟಾದ ಕಡೆಗೆ ಎಣಿಸಲ್ಪಡುತ್ತವೆ.',
  /** Save shared query success label */
  'save-query.shared-success': 'ಹಂಚಿಕೆಯಾದ ಪ್ರಶ್ನೆಯನ್ನು ಉಳಿಸಲಾಗಿದೆ',
  /** Save success label */
  'save-query.success': 'ಪ್ರಶ್ನೆ ಉಳಿಸಲಾಗಿದೆ',
  /** Save unshared query success label */
  'save-query.unshared-success': 'ಪ್ರಶ್ನೆಯನ್ನು ವೈಯಕ್ತಿಕಕ್ಕೆ ಸರಿಸಲಾಗಿದೆ',

  /** Label for the "API version" dropdown in settings */
  'settings.api-version-label': 'API ಆವೃತ್ತಿ',
  /** Tooltip shown when the API version selector is locked to vX because a variant is selected */
  'settings.api-version-locked-for-variant': 'ವೇರಿಯಂಟ್ ಒಂದನ್ನು ಆಯ್ಕೆ ಮಾಡಿದಾಗ, API ಆವೃತ್ತಿಯು vX ಆಗಿರಬೇಕಾಗುತ್ತದೆ.',
  /** Label for the "Custom API version" input in settings, shown when "other" is chosen as API version */
  'settings.custom-api-version-label': 'ಕಸ್ಟಮ್ API ಆವೃತ್ತಿ',
  /** Label for the "Dataset" dropdown in vision settings */
  'settings.dataset-label': 'ಡೇಟಾಸೆಟ್',
  /** Error label for when the API version in 'Custom API version' input is invalid */
  'settings.error.invalid-api-version': 'ಅಮಾನ್ಯ API ಆವೃತ್ತಿ',
  /** Label for the "other" versions within the "API version" dropdown */
  'settings.other-api-version-label': 'ಇತರೆ',
  /**
   * Label for the "Perspective" dropdown in vision settings
   * @see {@link https://www.sanity.io/docs/perspectives}
   */
  'settings.perspective-label': 'ಪರ್ಸ್ಪೆಕ್ಟಿವ್',
  /** Notification about previewDrafts to drafts rename */
  'settings.perspective.preview-drafts-renamed-to-drafts.description':
    'ಪರ್ಸ್ಪೆಕ್ಟಿವ್ "<code>previewDrafts</code>" ಅನ್ನು "<code>drafts</code>" ಗೆ ಮರುಹೆಸರಿಸಲಾಗಿದೆ ಮತ್ತು ಈಗ ಅಪ್ರಚಲಿತವಾಗಿದೆ. ಈ ಬದಲಾವಣೆ ಪರ್ಸ್ಪೆಕ್ಟಿವ್ ಬೆಂಬಲಿಸುವ ಎಲ್ಲಾ ಆವೃತ್ತಿಗಳಿಗೆ ಅನ್ವಯಿಸುತ್ತದೆ (>= v2021-03-25).',
  /** Call to action to read the docs related to "Perspectives" */
  'settings.perspectives.action.docs-link': 'ದಾಖಲೆಗಳನ್ನು ಓದಿ',
  /** Option for selecting default perspective */
  'settings.perspectives.default': 'ಯಾವುದೇ ಪರ್ಸ್ಪೆಕ್ಟಿವ್ ಇಲ್ಲ (API ಡೀಫಾಲ್ಟ್)',
  /** Description for popover that explains what "Perspectives" are */
  'settings.perspectives.description':
    'ಪರ್ಸ್ಪೆಕ್ಟಿವ್‌ಗಳು ನಿಮ್ಮ ಡೇಟಾಸೆಟ್‌ನಲ್ಲಿನ ವಿಷಯದ ವಿವಿಧ "ನೋಟ"ಗಳ ವಿರುದ್ಧ ನಿಮ್ಮ ಪ್ರಶ್ನೆಯನ್ನು ಚಲಾಯಿಸಲು ಅನುಮತಿಸುತ್ತವೆ',
  /** Description for upcoming default perspective change */
  'settings.perspectives.new-default.description':
    'ಮುಂದಿನ API ಆವೃತ್ತಿಯಲ್ಲಿ ಡೀಫಾಲ್ಟ್ ಪರ್ಸ್ಪೆಕ್ಟಿವ್ "<code>raw</code>" ನಿಂದ "<code>published</code>" ಗೆ ಬದಲಾಗಲಿದೆ. ಹೆಚ್ಚಿನ ವಿವರಗಳಿಗಾಗಿ ದಾಖಲೆಗಳನ್ನು ಸಲಹೆ ಮಾಡಿ.',
  /** Label for the pinned release perspective */
  'settings.perspectives.pinned-release-label': 'ಪಿನ್ ಮಾಡಲಾದ ಬಿಡುಗಡೆ',
  /** Label for the scheduled drafts perspective */
  'settings.perspectives.scheduled-drafts': 'ನಿಗದಿತ ಕರಡುಗಳು',
  /** Title for popover that explains what "Perspectives" are */
  'settings.perspectives.title': 'ಪರ್ಸ್ಪೆಕ್ಟಿವ್‌ಗಳು',
})
