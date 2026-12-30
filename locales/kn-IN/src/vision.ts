import {removeUndefinedLocaleResources} from 'sanity'

export default removeUndefinedLocaleResources({
  /** Label for action "Copy to clipboard", tied to the "Query URL" field. Also used for accessibility purposes on button */
  'action.copy-url-to-clipboard': 'ಕ್ಲಿಪ್‌ಬೋರ್ಡ್‌ಗೆ ನಕಲಿಸಿ',
  /**
   * Label for deleting a query
   * @deprecated no longer in use
   */
  'action.delete': 'ಅಳಿಸು',
  /**
   * Label for editing a query's title
   * @deprecated no longer in use
   */
  'action.edit-title': 'ಶೀರ್ಷಿಕೆ ಸಂಪಾದಿಸಿ',
  /**
   * Label for stopping an ongoing listen operation
   * @deprecated no longer in use
   */
  'action.listen-cancel': 'ನಿಲ್ಲಿಸು',
  /**
   * Label for setting up a listener
   * @deprecated no longer in use
   */
  'action.listen-execute': 'ಆಲಿಸು',
  /**
   * Label for query loading table
   * @deprecated no longer in use
   */
  'action.load-queries': 'ಪ್ರಶ್ನೆಗಳನ್ನು ಲೋಡ್ ಮಾಡಿ',
  /**
   * Label for loading a query
   * @deprecated no longer in use
   */
  'action.load-query': 'ಪ್ರಶ್ನೆ ಲೋಡ್ ಮಾಡಿ',
  /** Label for cancelling an ongoing query */
  'action.query-cancel': 'ರದ್ದುಮಾಡು',
  /** Label for executing the query, eg doing a fetch */
  'action.query-execute': 'ಫೆಚ್ ಮಾಡು',
  /**
   * Label for saving a query
   * @deprecated no longer in use
   */
  'action.save-personal-copy': 'ವೈಯಕ್ತಿಕ ಪ್ರತಿಯನ್ನು ಉಳಿಸಿ',
  /**
   * Label for saving a personal query
   * @deprecated no longer in use
   */
  'action.save-personal-query': 'ವೈಯಕ್ತಿಕವಾಗಿ ಉಳಿಸಿ',
  /**
   * Label for saving a query
   * @deprecated no longer in use
   */
  'action.save-query': 'ಪ್ರಶ್ನೆ ಉಳಿಸಿ',
  /**
   * Label for saving a shared query
   * @deprecated no longer in use
   */
  'action.save-shared-query': 'ಹಂಚಿಕೆಯಾಗಿ ಉಳಿಸಿ',
  /**
   * Label for unsharing a query
   * @deprecated no longer in use
   */
  'action.unshare': 'ಹಂಚಿಕೆ ರದ್ದುಮಾಡಿ',
  /**
   * Label for updating a query
   * @deprecated no longer in use
   */
  'action.update': 'ನವೀಕರಿಸಿ',

  /**
   * Label for actions user can take
   * @deprecated no longer in use
   */
  'label.actions': 'ಕ್ರಿಯೆಗಳು',
  /**
   * Label for all saved queries
   * @deprecated no longer in use
   */
  'label.all': 'ಎಲ್ಲಾ',
  /**
   * Label for saved queries that have been edited
   * @deprecated no longer in use
   */
  'label.edited': 'ಸಂಪಾದಿತ',
  /**
   * Some features has a "New" label indicating that the feature was recently introduced.
   * This defines what the text of that label is. Keep it short and sweet.
   * @deprecated no longer in use
   */
  'label.new': 'ಹೊಸ',
  /**
   * Label for query type "personal"
   * @deprecated no longer in use
   */
  'label.personal': 'ವೈಯಕ್ತಿಕ',
  /**
   * Label for savedAt date
   * @deprecated no longer in use
   */
  'label.saved-at': 'ಉಳಿಸಲಾಗಿದೆ',
  /**
   * Saved queries
   * @deprecated no longer in use
   */
  'label.saved-queries': 'ಉಳಿಸಿದ ಪ್ರಶ್ನೆಗಳು',
  /** Search queries */
  'label.search-queries': 'ಪ್ರಶ್ನೆಗಳನ್ನು ಹುಡುಕಿ',
  /** Share query */
  'label.share': 'ಹಂಚಿಕೊಳ್ಳಿ',
  /**
   * Label for query type "shared"
   * @deprecated no longer in use
   */
  'label.shared': 'ಹಂಚಿಕೆಯಾದ',
  /**
   * Label for saved query type "team"
   * @deprecated no longer in use
   */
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
  'query.error.unsupported-release-perspective':
    'ಈ API ಆವೃತ್ತಿಯು ಸಂಕೀರ್ಣ perspective ಗಳನ್ನು ಬೆಂಬಲಿಸುವುದಿಲ್ಲ. {{apiVersion}} ಅಥವಾ ನಂತರದ ಆವೃತ್ತಿಯನ್ನು ಬಳಸಿ.',
  /** Extra explanation when a 400 is returned for a variant on an incompatible API version */
  'query.error.unsupported-variant':
    'ಈ API ಆವೃತ್ತಿಯು ವಿಷಯ ವೇರಿಯಂಟ್‌ಗಳನ್ನು ಬೆಂಬಲಿಸುವುದಿಲ್ಲ. {{apiVersion}} ಅಥವಾ ನಂತರದ ಆವೃತ್ತಿಯನ್ನು ಬಳಸಿ.',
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
  /**
   * Label for "Save result as" result action
   * @deprecated no longer in use
   */
  'result.save-result-as-format': 'ಫಲಿತಾಂಶವನ್ನು ಹೀಗೆ ಉಳಿಸಿ <SaveResultButtons/>',
  /**
   * "Not applicable" message for when there is no Execution time or End to End time information
   * available for the query (eg when the query has not been executed, or errored)
   */
  'result.timing-not-applicable': 'ಲಭ್ಯವಿಲ್ಲ',

  /**
   * Query already saved error label
   * @deprecated no longer in use
   */
  'save-query.already-saved': 'ಪ್ರಶ್ನೆ ಈಗಾಗಲೇ ಉಳಿಸಲಾಗಿದೆ',
  /** Save error label */
  'save-query.error': 'ಪ್ರಶ್ನೆ ಉಳಿಸುವಲ್ಲಿ ದೋಷ',
  /**
   * Save personal copy success label
   * @deprecated no longer in use
   */
  'save-query.personal-copy-success': 'ವೈಯಕ್ತಿಕ ಪ್ರತಿಯನ್ನು ಉಳಿಸಲಾಗಿದೆ',
  /** Warning displayed before sharing a query */
  'save-query.share-warning':
    'ಹಂಚಿಕೆಯಾದ ಪ್ರಶ್ನೆಗಳನ್ನು ನಿಮ್ಮ dataset ನಲ್ಲಿ ದಾಖಲೆಗಳಾಗಿ ಸಂಗ್ರಹಿಸಲಾಗುತ್ತದೆ ಮತ್ತು ಅವು ನಿಮ್ಮ ದಾಖಲೆ ಕೋಟಾದ ಕಡೆಗೆ ಎಣಿಸಲ್ಪಡುತ್ತವೆ.',
  /**
   * Save shared query success label
   * @deprecated no longer in use
   */
  'save-query.shared-success': 'ಹಂಚಿಕೆಯಾದ ಪ್ರಶ್ನೆಯನ್ನು ಉಳಿಸಲಾಗಿದೆ',
  /**
   * Save success label
   * @deprecated no longer in use
   */
  'save-query.success': 'ಪ್ರಶ್ನೆ ಉಳಿಸಲಾಗಿದೆ',
  /**
   * Save unshared query success label
   * @deprecated no longer in use
   */
  'save-query.unshared-success': 'ಪ್ರಶ್ನೆಯನ್ನು ವೈಯಕ್ತಿಕಕ್ಕೆ ಸರಿಸಲಾಗಿದೆ',

  /** Label for the "API version" dropdown in settings */
  'settings.api-version-label': 'API ಆವೃತ್ತಿ',
  /** Tooltip shown when the API version selector is locked because a variant is selected */
  'settings.api-version-locked-for-variant': 'ವೇರಿಯಂಟ್ ಒಂದನ್ನು ಆಯ್ಕೆ ಮಾಡಿದಾಗ, API ಆವೃತ್ತಿಯು vX ಆಗಿರಬೇಕಾಗುತ್ತದೆ.',
  /**
   * Label for the "Custom API version" input in settings, shown when "other" is chosen as API version
   * @deprecated no longer in use
   */
  'settings.custom-api-version-label': 'ಕಸ್ಟಮ್ API ಆವೃತ್ತಿ',
  /** Label for the "Dataset" dropdown in vision settings */
  'settings.dataset-label': 'ಡೇಟಾಸೆಟ್',
  /** Error label for when the API version in 'Custom API version' input is invalid */
  'settings.error.invalid-api-version': 'ಅಮಾನ್ಯ API ಆವೃತ್ತಿ',
  /**
   * Label for the "other" versions within the "API version" dropdown
   * @deprecated no longer in use
   */
  'settings.other-api-version-label': 'ಇತರೆ',
  /**
   * Label for the "Perspective" dropdown in vision settings
   * @see {@link https://www.sanity.io/docs/perspectives}
   */
  'settings.perspective-label': 'ಪರ್ಸ್ಪೆಕ್ಟಿವ್',
  /**
   * Notification about previewDrafts to drafts rename
   * @deprecated no longer in use
   */
  'settings.perspective.preview-drafts-renamed-to-drafts.description':
    'ಪರ್ಸ್ಪೆಕ್ಟಿವ್ "<code>previewDrafts</code>" ಅನ್ನು "<code>drafts</code>" ಗೆ ಮರುಹೆಸರಿಸಲಾಗಿದೆ ಮತ್ತು ಈಗ ಅಪ್ರಚಲಿತವಾಗಿದೆ. ಈ ಬದಲಾವಣೆ ಪರ್ಸ್ಪೆಕ್ಟಿವ್ ಬೆಂಬಲಿಸುವ ಎಲ್ಲಾ ಆವೃತ್ತಿಗಳಿಗೆ ಅನ್ವಯಿಸುತ್ತದೆ (>= v2021-03-25).',
  /**
   * Call to action to read the docs related to "Perspectives"
   * @deprecated no longer in use
   */
  'settings.perspectives.action.docs-link': 'ದಾಖಲೆಗಳನ್ನು ಓದಿ',
  /** Option for selecting default perspective */
  'settings.perspectives.default': 'ಯಾವುದೇ ಪರ್ಸ್ಪೆಕ್ಟಿವ್ ಇಲ್ಲ (API ಡೀಫಾಲ್ಟ್)',
  /**
   * Description for popover that explains what "Perspectives" are
   * @deprecated no longer in use
   */
  'settings.perspectives.description':
    'ಪರ್ಸ್ಪೆಕ್ಟಿವ್‌ಗಳು ನಿಮ್ಮ ಡೇಟಾಸೆಟ್‌ನಲ್ಲಿನ ವಿಷಯದ ವಿವಿಧ "ನೋಟ"ಗಳ ವಿರುದ್ಧ ನಿಮ್ಮ ಪ್ರಶ್ನೆಯನ್ನು ಚಲಾಯಿಸಲು ಅನುಮತಿಸುತ್ತವೆ',
  /**
   * Description for upcoming default perspective change
   * @deprecated no longer in use
   */
  'settings.perspectives.new-default.description':
    'ಮುಂದಿನ API ಆವೃತ್ತಿಯಲ್ಲಿ ಡೀಫಾಲ್ಟ್ ಪರ್ಸ್ಪೆಕ್ಟಿವ್ "<code>raw</code>" ನಿಂದ "<code>published</code>" ಗೆ ಬದಲಾಗಲಿದೆ. ಹೆಚ್ಚಿನ ವಿವರಗಳಿಗಾಗಿ ದಾಖಲೆಗಳನ್ನು ಸಲಹೆ ಮಾಡಿ.',
  /**
   * Label for the pinned release perspective
   * @deprecated no longer in use
   */
  'settings.perspectives.pinned-release-label': 'ಪಿನ್ ಮಾಡಲಾದ ಬಿಡುಗಡೆ',
  /** Label for the scheduled drafts perspective */
  'settings.perspectives.scheduled-drafts': 'ನಿಗದಿತ ಕರಡುಗಳು',
  /**
   * Title for popover that explains what "Perspectives" are
   * @deprecated no longer in use
   */
  'settings.perspectives.title': 'ಪರ್ಸ್ಪೆಕ್ಟಿವ್‌ಗಳು',

  /** Tooltip and accessible label of the `…` buttons that open a menu of more actions */
  'vision.actions.more': 'ಇನ್ನಷ್ಟು ಕ್ರಿಯೆಗಳು',
  /** Tooltip line of every control that calls Sanity Agent Actions, which bills AI credits */
  'vision.agent-actions.credits': 'ಪ್ರತಿ ವಿನಂತಿಗೆ ಒಂದು AI ಕ್ರೆಡಿಟ್ ಬಳಸುತ್ತದೆ',
  /** Under an Agent Actions control: the organization's AI credits balance this month */
  'vision.ai-credits.balance': 'ಈ ತಿಂಗಳು {{quota}} AI ಕ್ರೆಡಿಟ್‌ಗಳಲ್ಲಿ {{balance}} ಉಳಿದಿವೆ.',
  /** Under an Agent Actions control: the credits used beyond the plan's monthly quota */
  'vision.ai-credits.deficit':
    'ಈ ತಿಂಗಳು {{used}} AI ಕ್ರೆಡಿಟ್‌ಗಳನ್ನು ಬಳಸಲಾಗಿದೆ, ಇದು ಸೇರಿಸಲಾದ {{quota}} ಕ್ಕಿಂತ {{deficit}} ಹೆಚ್ಚು.',
  /** Body of the out-of-credits card, with the credits used and the plan's monthly quota */
  'vision.ai-credits.limit.description':
    'ನಿಮ್ಮ ಸಂಸ್ಥೆಯು ಈ ತಿಂಗಳ {{quota}} AI ಕ್ರೆಡಿಟ್‌ಗಳಲ್ಲಿ {{used}} ಬಳಸಿದೆ, ಆದ್ದರಿಂದ ಮುಂದಿನ ತಿಂಗಳವರೆಗೆ ಅಥವಾ ಖರ್ಚು ಮಿತಿಯನ್ನು ಹೆಚ್ಚಿಸುವವರೆಗೆ Sanity Agent Actions ವಿರಾಮಗೊಂಡಿವೆ.',
  /** Body of the out-of-credits card when the usage and the quota are unknown */
  'vision.ai-credits.limit.description-unknown':
    'ನಿಮ್ಮ ಸಂಸ್ಥೆಯು AI ಕ್ರೆಡಿಟ್‌ಗಳ ಖರ್ಚು ಮಿತಿಯನ್ನು ತಲುಪಿದೆ, ಆದ್ದರಿಂದ ಮುಂದಿನ ತಿಂಗಳವರೆಗೆ ಅಥವಾ ಮಿತಿಯನ್ನು ಹೆಚ್ಚಿಸುವವರೆಗೆ Sanity Agent Actions ವಿರಾಮಗೊಂಡಿವೆ.',
  /** Body of the out-of-credits card where a bigger plan comes with more credits */
  'vision.ai-credits.limit.description-upgrade':
    'ನಿಮ್ಮ ಸಂಸ್ಥೆಯು ಈ ತಿಂಗಳು ತನ್ನ ಪ್ಲಾನ್‌ನಲ್ಲಿರುವ {{quota}} AI ಕ್ರೆಡಿಟ್‌ಗಳಲ್ಲಿ {{used}} ಬಳಸಿದೆ, ಆದ್ದರಿಂದ ಮುಂದಿನ ತಿಂಗಳವರೆಗೆ ಅಥವಾ ಪ್ಲಾನ್ ಅಪ್‌ಗ್ರೇಡ್ ಮಾಡುವವರೆಗೆ Sanity Agent Actions ವಿರಾಮಗೊಂಡಿವೆ.',
  /** Body of the out-of-credits card where a bigger plan comes with more credits, when the usage and the quota are unknown */
  'vision.ai-credits.limit.description-upgrade-unknown':
    'ನಿಮ್ಮ ಸಂಸ್ಥೆಯು ಈ ತಿಂಗಳು ತನ್ನ ಪ್ಲಾನ್‌ನಲ್ಲಿರುವ ಎಲ್ಲಾ AI ಕ್ರೆಡಿಟ್‌ಗಳನ್ನು ಬಳಸಿದೆ, ಆದ್ದರಿಂದ ಮುಂದಿನ ತಿಂಗಳವರೆಗೆ ಅಥವಾ ಪ್ಲಾನ್ ಅಪ್‌ಗ್ರೇಡ್ ಮಾಡುವವರೆಗೆ Sanity Agent Actions ವಿರಾಮಗೊಂಡಿವೆ.',
  /** Link in the out-of-credits card to the documentation of AI credits */
  'vision.ai-credits.limit.learn-more': 'AI ಕ್ರೆಡಿಟ್‌ಗಳು ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತವೆ',
  /** Button in the out-of-credits card leading to the organization's spending limits in Manage */
  'vision.ai-credits.limit.manage': 'AI ಕ್ರೆಡಿಟ್‌ಗಳನ್ನು ನಿರ್ವಹಿಸಿ',
  /** Title of the card shown where the organization is out of AI credits */
  'vision.ai-credits.limit.title': 'AI ಕ್ರೆಡಿಟ್‌ಗಳು ಮುಗಿದಿವೆ',
  /** Button in the out-of-credits card opening the upsell dialog for a plan with more AI credits */
  'vision.ai-credits.limit.upgrade': 'ಪ್ಲಾನ್ ಅಪ್‌ಗ್ರೇಡ್ ಮಾಡಿ',
  /** Link after the AI credits note, to the organization's AI usage in Manage */
  'vision.ai-credits.usage': 'AI ಬಳಕೆ',
  /** Under an Agent Actions control: the credits used, on a plan without a quota */
  'vision.ai-credits.used': 'ಈ ತಿಂಗಳು {{used}} AI ಕ್ರೆಡಿಟ್‌ಗಳನ್ನು ಬಳಸಲಾಗಿದೆ.',
  /** Button in the request column's action bar naming the API version requests go out with */
  'vision.api-version.button': 'API {{version}}',
  /** The API version button while queries go through the API CDN */
  'vision.api-version.button-cdn': 'API CDN {{version}}',
  /** The API version button while the "Other" API version input holds an unfinished version */
  'vision.api-version.button-invalid': 'ಅಪೂರ್ಣ API ಆವೃತ್ತಿ',
  /** Tooltip of the API version button */
  'vision.api-version.tooltip':
    'ಕ್ವೆರಿಗಳು API ಆವೃತ್ತಿ {{version}} ವಿರುದ್ಧ ಚಲಿಸುತ್ತವೆ. ಬದಲಾಯಿಸಲು ಆಯ್ಕೆಗಳಲ್ಲಿ (Options) ಆಯ್ಕೆಮಾಡಿ.',
  /** Tooltip of the API version button while queries go through the API CDN */
  'vision.api-version.tooltip-cdn':
    'ಕ್ವೆರಿಗಳು API ಆವೃತ್ತಿ {{version}} ಯೊಂದಿಗೆ API CDN ವಿರುದ್ಧ ಚಲಿಸುತ್ತವೆ. ಬದಲಾಯಿಸಲು ಆಯ್ಕೆಗಳಲ್ಲಿ (Options) ಆಯ್ಕೆಮಾಡಿ.',
  /**
   * Tooltip of the API version button while the API CDN is asked for but the perspective, as the
   * perspective select names it, keeps queries on the API
   */
  'vision.api-version.tooltip-cdn-blocked':
    'ಕ್ವೆರಿಗಳು API CDN ಅಲ್ಲ, API ಆವೃತ್ತಿ {{version}} ಯೊಂದಿಗೆ API ವಿರುದ್ಧ ಚಲಿಸುತ್ತವೆ: ಅದು {{perspective}} perspective ಅನ್ನು ಬೆಂಬಲಿಸುವುದಿಲ್ಲ. ಬದಲಾಯಿಸಲು ಆಯ್ಕೆಗಳಲ್ಲಿ (Options) ಆಯ್ಕೆಮಾಡಿ.',
  /** Tooltip of the API version button while the "Other" input holds an unfinished version */
  'vision.api-version.tooltip-invalid':
    'ಆಯ್ಕೆಗಳಲ್ಲಿನ (Options) API ಆವೃತ್ತಿ ಅಪೂರ್ಣವಾಗಿದೆ, ಆದ್ದರಿಂದ ಅದು ಪೂರ್ಣಗೊಳ್ಳುವವರೆಗೆ ಏನನ್ನೂ ಪಡೆಯಲು ಸಾಧ್ಯವಿಲ್ಲ.',
  /** Tooltip of the API version button while a selected variant forces the variants API version */
  'vision.api-version.tooltip-locked':
    'ಕ್ವೆರಿಗಳು API ಆವೃತ್ತಿ {{version}} ವಿರುದ್ಧ ಚಲಿಸುತ್ತವೆ, ಇದು ಆಯ್ಕೆಮಾಡಿದ ವೇರಿಯಂಟ್‌ಗೆ ಅಗತ್ಯವಿದೆ.',
  /**
   * Tooltip of the API version button while the API version is too old for the tab's perspective,
   * which is left off the queries; the perspective is named as the perspective select names it
   */
  'vision.api-version.tooltip-perspective-not-sent':
    'ಕ್ವೆರಿಗಳು {{perspective}} perspective ಇಲ್ಲದೆ API ಆವೃತ್ತಿ {{version}} ವಿರುದ್ಧ ಚಲಿಸುತ್ತವೆ, ಏಕೆಂದರೆ ಈ ಆವೃತ್ತಿ ಅದನ್ನು ಬೆಂಬಲಿಸುವುದಿಲ್ಲ. ಕಾರಣ ನೋಡಲು ಆಯ್ಕೆಗಳಲ್ಲಿ (Options) ಆಯ್ಕೆಮಾಡಿ.',
  /** When a tab in the Restore tabs drawer was closed; `date` is the date and time */
  'vision.closed-tabs.closed-at': 'ಮುಚ್ಚಲಾಗಿದೆ {{date}}',
  /** Menu item deleting a tab from the Restore tabs drawer for good */
  'vision.closed-tabs.delete': 'ಶಾಶ್ವತವಾಗಿ ಅಳಿಸಿ',
  /** Empty state of the Restore tabs drawer */
  'vision.closed-tabs.empty':
    'ಯಾವುದೇ ಮುಚ್ಚಿದ ಟ್ಯಾಬ್‌ಗಳಿಲ್ಲ. ನೀವು ಮುಚ್ಚುವ ಟ್ಯಾಬ್‌ಗಳನ್ನು ಇಲ್ಲಿ 30 ದಿನಗಳವರೆಗೆ ಇಡಲಾಗುತ್ತದೆ.',
  /** Menu item reopening a tab from the Restore tabs drawer */
  'vision.closed-tabs.restore': 'ಟ್ಯಾಬ್ ಮರುಸ್ಥಾಪಿಸಿ',
  /** Copy button of a pane header, for a moment after it copied */
  'vision.copied': 'ನಕಲಿಸಲಾಗಿದೆ',
  /** Label of the document after the change in the Delta panel */
  'vision.delta.after': 'ನಂತರ',
  /** Label of the document before the change in the Delta panel */
  'vision.delta.before': 'ಮೊದಲು',
  /** What the Delta panel does */
  'vision.delta.description':
    'ಕ್ವೆರಿಯನ್ನು ಡೆಲ್ಟಾ ಮೋಡ್‌ನಲ್ಲಿ ಚಾಲನೆ ಮಾಡುತ್ತದೆ, GROQ-ಆಧಾರಿತ webhook‌ಗಳು, ಲಿಸನರ್‌ಗಳು ಮತ್ತು Sanity Functions ಮಾಡುವಂತೆ: before() ಮತ್ತು after() ಬದಲಾವಣೆಯ ಮೊದಲಿನ ಮತ್ತು ನಂತರದ ಡಾಕ್ಯುಮೆಂಟ್, @ ಅದರ ನಂತರದ ಡಾಕ್ಯುಮೆಂಟ್, ಮತ್ತು delta::changedAny() ಅವನ್ನು ಹೋಲಿಸುತ್ತದೆ. ಇದು groq-js ಮೂಲಕ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಚಲಿಸುತ್ತದೆ. ಖಾಲಿ ಬದಿ ಎಂದರೆ ಡಾಕ್ಯುಮೆಂಟ್ ಇಲ್ಲ: ಬದಲಾವಣೆಯು ಅದನ್ನು ರಚಿಸುತ್ತದೆ ಅಥವಾ ಅಳಿಸುತ್ತದೆ.',
  /** Label of the document ID field in the Delta panel */
  'vision.delta.document-id': 'ಡಾಕ್ಯುಮೆಂಟ್ ID',
  /** Shown when there is a query but no documents to compare */
  'vision.delta.empty':
    'ಡಾಕ್ಯುಮೆಂಟ್‌ನ ಇತಿಹಾಸವನ್ನು ಲೋಡ್ ಮಾಡಿ, ಅಥವಾ ಮೊದಲು ಮತ್ತು ನಂತರ ವಿಭಾಗಗಳಲ್ಲಿ ಡಾಕ್ಯುಮೆಂಟ್‌ಗಳನ್ನು ಬರೆಯಿರಿ.',
  /** Shown when the query fails in delta mode */
  'vision.delta.failed': 'ಕ್ವೆರಿಯನ್ನು ಡೆಲ್ಟಾ ಮೋಡ್‌ನಲ್ಲಿ ಚಾಲನೆ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ: {{message}}',
  /** Shown when the After document is not valid JSON */
  'vision.delta.invalid-after': 'ನಂತರ ಮಾನ್ಯ JSON ಅಲ್ಲ: {{message}}',
  /** Shown when the Before document is not valid JSON */
  'vision.delta.invalid-before': 'ಮೊದಲು ಮಾನ್ಯ JSON ಅಲ್ಲ: {{message}}',
  /** Button loading the document's revisions from the History API */
  'vision.delta.load': 'ಇತಿಹಾಸ ಲೋಡ್ ಮಾಡಿ',
  /** Shown when the history could not be loaded */
  'vision.delta.load-failed': 'ಇತಿಹಾಸವನ್ನು ಲೋಡ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ: {{message}}',
  /** A delta filter that is true for the change */
  'vision.delta.matches': 'ಹೊಂದುತ್ತದೆ: ಈ ಫಿಲ್ಟರ್ ಇರುವ webhook ಅಥವಾ ಫಂಕ್ಷನ್ ಈ ಬದಲಾವಣೆಗೆ ಚಲಿಸುತ್ತದೆ.',
  /** A delta filter that is false for the change */
  'vision.delta.no-match': 'ಹೊಂದುವುದಿಲ್ಲ: ಈ ಫಿಲ್ಟರ್ ಇರುವ webhook ಅಥವಾ ಫಂಕ್ಷನ್ ಈ ಬದಲಾವಣೆಗೆ ಚಲಿಸುವುದಿಲ್ಲ.',
  /** Shown while the query or its params cannot be sent */
  'vision.delta.no-request': 'ಡೆಲ್ಟಾ ಮೋಡ್‌ನಲ್ಲಿ ಚಲಾಯಿಸಲು ಕ್ವೆರಿ ಮತ್ತು ಅದರ ಪ್ಯಾರಾಮ್‌ಗಳನ್ನು ಸರಿಪಡಿಸಿ.',
  /** Heading of the delta result */
  'vision.delta.result': 'ಫಲಿತಾಂಶ',
  /** The After choice for a change that deletes the document */
  'vision.delta.revision.none-after': 'ಏನೂ ಇಲ್ಲ: ಬದಲಾವಣೆಯು ಡಾಕ್ಯುಮೆಂಟ್ ಅನ್ನು ಅಳಿಸುತ್ತದೆ',
  /** The Before choice for a change that creates the document */
  'vision.delta.revision.none-before': 'ಏನೂ ಇಲ್ಲ: ಬದಲಾವಣೆಯು ಡಾಕ್ಯುಮೆಂಟ್ ಅನ್ನು ರಚಿಸುತ್ತದೆ',
  /** A revision in the Before and After lists */
  'vision.delta.revision.option': '{{time}} · {{revision}}',
  /** Accessible label for the button that closes the sidebar drawer */
  'vision.drawer.close': 'ಪ್ಯಾನೆಲ್ ಮುಚ್ಚಿ',
  /** Button under the query editor that opens the bar changing the query as described */
  'vision.edit.button': 'ಸಂಪಾದಿಸಿ',
  /** Explanation under the edit query field */
  'vision.edit.description':
    'Sanity Agent Actions ನೀವು ವಿವರಿಸಿದಂತೆ ಡಾಕ್ಯುಮೆಂಟ್ ಪ್ರಕಾರಗಳೊಂದಿಗೆ GROQ ಅನ್ನು ಬದಲಾಯಿಸುತ್ತವೆ, ಮತ್ತು Content Lake ಪ್ರತಿ ಪ್ರಯತ್ನವನ್ನು ಪರಿಶೀಲಿಸುತ್ತದೆ; ಪ್ರತಿ ಪ್ರಯತ್ನವೂ ಒಂದು AI ಕ್ರೆಡಿಟ್ ಬಳಸುತ್ತದೆ. ಇದು ಈ ಟ್ಯಾಬ್‌ನ ಕ್ವೆರಿಯನ್ನು ಬದಲಾಯಿಸಿ ಚಲಾಯಿಸುತ್ತದೆ; ಎಡಿಟರ್‌ನಲ್ಲಿ ರದ್ದುಗೊಳಿಸಿದರೆ ಹಿಂದಿನ ಕ್ವೆರಿ ಮರಳುತ್ತದೆ.',
  /** Shown when the query could not be changed, above the reason */
  'vision.edit.failed': 'ಕ್ವೆರಿಯನ್ನು ಬದಲಾಯಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ',
  /** Accessible label of the description field in the edit query bar */
  'vision.edit.label': 'ಕ್ವೆರಿ ಹೇಗೆ ಬದಲಾಗಬೇಕು?',
  /** Placeholder of the description field in the edit query bar */
  'vision.edit.placeholder': 'ಲೇಖಕರ ಹೆಸರನ್ನೂ ಪಡೆಯಿರಿ, ಮತ್ತು ಪ್ರಕಟಿತ ಪೋಸ್ಟ್‌ಗಳನ್ನು ಮಾತ್ರ ತೋರಿಸಿ',
  /** Shown while the first attempt at the changed query is written */
  'vision.edit.progress': 'ಕ್ವೆರಿಯನ್ನು ಬದಲಾಯಿಸಲಾಗುತ್ತಿದೆ…',
  /** Button changing the query */
  'vision.edit.submit': 'ಸಂಪಾದಿಸಿ',
  /** The Copy button in the corner of the query and params editors, for a few seconds after a copy */
  'vision.editor.copied': 'ನಕಲಿಸಲಾಗಿದೆ',
  /** Button in the corner of the query and params editors that reformats their text */
  'vision.editor.format': 'ಫಾರ್ಮ್ಯಾಟ್',
  /** Explanation at the top of the Explain panel */
  'vision.explain.description':
    'ಕ್ವೆರಿ ಪ್ಲಾನ್ ಎಂದರೆ Content Lake ಕ್ವೆರಿಯನ್ನು ಹೇಗೆ ಚಾಲನೆ ಮಾಡುತ್ತದೆ ಎಂಬುದು: ಅದು ಏನನ್ನು ಓದುತ್ತದೆ, ಓದುವಾಗ ಏನನ್ನು ಫಿಲ್ಟರ್ ಮಾಡಿ ವಿಂಗಡಿಸುತ್ತದೆ, ಮತ್ತು ನಂತರದ ಹಂತಗಳಿಗೆ ಏನು ಉಳಿಯುತ್ತದೆ. "ಇದನ್ನು ನನಗೆ ವಿವರಿಸಿ" ಎಂದರೆ Sanity Agent Actions ಕ್ವೆರಿಯನ್ನು ಸರಳ ಮಾತುಗಳಲ್ಲಿ ವಿವರಿಸುತ್ತದೆ, ಅದು ಚೆನ್ನಾಗಿ ಚಲಿಸುತ್ತದೆಯೇ ಎಂದು ಹೇಳುತ್ತದೆ ಮತ್ತು ಸುಧಾರಿಸುವ ಸಲಹೆ ನೀಡುತ್ತದೆ; ಇದಕ್ಕೆ ಒಂದು AI ಕ್ರೆಡಿಟ್ ಬಳಕೆಯಾಗುತ್ತದೆ.',
  /** Explanation at the top of the Explain panel when the AI explanation is switched off */
  'vision.explain.description-plan':
    'ಕ್ವೆರಿ ಪ್ಲಾನ್ ಎಂದರೆ Content Lake ಕ್ವೆರಿಯನ್ನು ಹೇಗೆ ಚಾಲನೆ ಮಾಡುತ್ತದೆ ಎಂಬುದು: ಅದು ಏನನ್ನು ಓದುತ್ತದೆ, ಓದುವಾಗ ಏನನ್ನು ಫಿಲ್ಟರ್ ಮಾಡಿ ವಿಂಗಡಿಸುತ್ತದೆ, ಮತ್ತು ನಂತರದ ಹಂತಗಳಿಗೆ ಏನು ಉಳಿಯುತ್ತದೆ.',
  /** Toggle under the explanation showing how the query plan runs the query, step by step */
  'vision.explain.details': 'ಇದು ಹೇಗೆ ಚಲಿಸುತ್ತದೆ, ವಿವರವಾಗಿ',
  /** Shown in the Explain panel while the query is empty */
  'vision.explain.empty': 'ವಿವರಿಸಲು ಕ್ವೆರಿಯನ್ನು ಬರೆಯಿರಿ.',
  /** Button in the Explain panel asking Agent Actions to explain the query and its plan */
  'vision.explain.explain': 'ಇದನ್ನು ನನಗೆ ವಿವರಿಸಿ',
  /** Shown when the explanation could not be written */
  'vision.explain.failed': 'ಕ್ವೆರಿಯನ್ನು ವಿವರಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ: {{message}}',
  /** Button under the explanation's suggestions that has Agent Actions make them to the query */
  'vision.explain.improve': 'ಕ್ವೆರಿಯನ್ನು ಸುಧಾರಿಸಿ',
  /** Explanation under the Improve query button */
  'vision.explain.improve.description':
    'Sanity Agent Actions ಡಾಕ್ಯುಮೆಂಟ್ ಪ್ರಕಾರಗಳ ಜೊತೆಗೆ GROQ ಗೆ ಈ ಬದಲಾವಣೆಗಳನ್ನು ಮಾಡುತ್ತದೆ, ಮತ್ತು Content Lake ಪ್ರತಿ ಪ್ರಯತ್ನವನ್ನು ಪರಿಶೀಲಿಸುತ್ತದೆ; ಪ್ರತಿ ಪ್ರಯತ್ನಕ್ಕೂ ಒಂದು AI ಕ್ರೆಡಿಟ್ ಬಳಕೆಯಾಗುತ್ತದೆ. ಇದು ಈ ಟ್ಯಾಬ್‌ನ ಕ್ವೆರಿಯನ್ನು ಬದಲಾಯಿಸಿ ಚಾಲನೆ ಮಾಡುತ್ತದೆ; ಎಡಿಟರ್‌ನಲ್ಲಿ ರದ್ದುಮಾಡಿದರೆ ಹಿಂದಿನ ಕ್ವೆರಿ ಮರಳುತ್ತದೆ.',
  /** Shown when the query could not be improved, above the reason */
  'vision.explain.improve.failed': 'ಕ್ವೆರಿಯನ್ನು ಸುಧಾರಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ',
  /** Shown while the first attempt at the improved query is written */
  'vision.explain.improve.progress': 'ಕ್ವೆರಿಯನ್ನು ಸುಧಾರಿಸಲಾಗುತ್ತಿದೆ…',
  /** A count the index computes without reading the documents */
  'vision.explain.insight.aggregate': 'ಡಾಕ್ಯುಮೆಂಟ್‌ಗಳನ್ನು ಓದದೆ, ಇಂಡೆಕ್ಸ್‌ನಲ್ಲೇ ಎಣಿಸಲಾಗಿದೆ.',
  /** A subquery the plan runs once for all documents */
  'vision.explain.insight.batched-subquery':
    'ಸಬ್‌ಕ್ವೆರಿ ಪ್ರತಿ ಡಾಕ್ಯುಮೆಂಟ್‌ಗೆ ಒಮ್ಮೆಯಲ್ಲ, ಎಲ್ಲಾ ಡಾಕ್ಯುಮೆಂಟ್‌ಗಳಿಗೆ ಒಂದೇ ಬ್ಯಾಚ್ ಫೆಚ್‌ನಲ್ಲಿ ಒಮ್ಮೆ ಮಾತ್ರ ಚಲಿಸುತ್ತದೆ.',
  /** Part of the filter runs in memory; the expression follows */
  'vision.explain.insight.filter-in-memory':
    'ಫಿಲ್ಟರ್‌ನ ಒಂದು ಭಾಗ ಓದಿದ ನಂತರ ಮೆಮೊರಿಯಲ್ಲಿ ಚಲಿಸುತ್ತದೆ: ಇಂಡೆಕ್ಸ್ ಬಿಡುವ ಪ್ರತಿ ಡಾಕ್ಯುಮೆಂಟ್ ಮೊದಲು ಓದಲಾಗುತ್ತದೆ, ಇದು ದೊಡ್ಡ dataset ಗಳಲ್ಲಿ ನಿಧಾನವಾಗುತ್ತದೆ. ಫಿಲ್ಟರ್‌ನಲ್ಲಿರುವ ಜೋಡಣೆಗಳು (->) ಮತ್ತು ಫಂಕ್ಷನ್‌ಗಳು ಇಂಡೆಕ್ಸ್ ಬಳಸಲಾರವು.',
  /** The in-memory filter when the verdict is that the query cannot be faster */
  'vision.explain.insight.filter-in-memory.cannot-improve':
    'ಫಿಲ್ಟರ್‌ನ ಒಂದು ಭಾಗ ಡಾಕ್ಯುಮೆಂಟ್‌ಗಳನ್ನು ಓದಿದ ನಂತರ ಮೆಮೊರಿಯಲ್ಲಿ ಚಲಿಸುತ್ತದೆ. ಈ ಡೇಟಾಗೆ ಬೇಕಾದ ಕೆಲಸ ಅದೇ, ಇದಕ್ಕಿಂತ ವೇಗದ ಮಾರ್ಗವಿಲ್ಲ.',
  /** The index sorts and limits while reading */
  'vision.explain.insight.index-sort-limit': 'ಇಂಡೆಕ್ಸ್ ಡಾಕ್ಯುಮೆಂಟ್‌ಗಳನ್ನು ಓದುವಾಗಲೇ ವಿಂಗಡಿಸಿ ಮಿತಿಗೊಳಿಸುತ್ತದೆ.',
  /** The plan slices in memory */
  'vision.explain.insight.slice-in-memory':
    'ಸ್ಲೈಸ್ ಅನ್ನು ಓದುವಾಗ ಮಿತಿಯಾಗಿ ಅಲ್ಲ, ಓದಿದ ನಂತರ ಮೆಮೊರಿಯಲ್ಲಿ ತೆಗೆದುಕೊಳ್ಳಲಾಗುತ್ತದೆ.',
  /** The in-memory slice when the verdict is that the query cannot be faster */
  'vision.explain.insight.slice-in-memory.cannot-improve':
    'ಸ್ಲೈಸ್ ಅನ್ನು ಓದಿದ ನಂತರ ಮೆಮೊರಿಯಲ್ಲಿ ತೆಗೆದುಕೊಳ್ಳಲಾಗುತ್ತದೆ. ಈ ಡೇಟಾಗೆ ಬೇಕಾದ ಕೆಲಸ ಅದೇ, ಇದಕ್ಕಿಂತ ವೇಗದ ಮಾರ್ಗವಿಲ್ಲ.',
  /** The plan sorts in memory */
  'vision.explain.insight.sort-in-memory':
    'ಪ್ರತಿ ಹೊಂದಾಣಿಕೆಯನ್ನು ಓದಿದ ನಂತರ ವಿಂಗಡಣೆ ಮೆಮೊರಿಯಲ್ಲಿ ನಡೆಯುತ್ತದೆ. ಇಂಡೆಕ್ಸ್ ವಿಂಗಡಿಸಬಲ್ಲ ಗುಣಲಕ್ಷಣಗಳ ಮೂಲಕ ವಿಂಗಡಿಸಿ.',
  /** The in-memory sort when the verdict is that the query cannot be faster */
  'vision.explain.insight.sort-in-memory.cannot-improve':
    'ಪ್ರತಿ ಹೊಂದಾಣಿಕೆಯನ್ನು ಓದಿದ ನಂತರ ವಿಂಗಡಣೆ ಮೆಮೊರಿಯಲ್ಲಿ ನಡೆಯುತ್ತದೆ. ಈ ಡೇಟಾಗೆ ಬೇಕಾದ ಕೆಲಸ ಅದೇ, ಇದಕ್ಕಿಂತ ವೇಗದ ಮಾರ್ಗವಿಲ್ಲ.',
  /** Link under the plan insights to the guide on fast queries */
  'vision.explain.insights.guide': 'ಹೆಚ್ಚಿನ ಕಾರ್ಯಕ್ಷಮತೆಯ GROQ',
  /** Heading of the plan insights in the Explain panel */
  'vision.explain.insights.title': 'ಗಮನಾರ್ಹ ಅಂಶಗಳು',
  /** Shown in the Explain panel while there is a query but an option, the API version, is unfinished */
  'vision.explain.invalid-options': 'ಕ್ವೆರಿಯನ್ನು ವಿವರಿಸಲು Options ನಲ್ಲಿ API ಆವೃತ್ತಿಯನ್ನು ಸರಿಪಡಿಸಿ.',
  /** Shown in the Explain panel while there is a query but the params are not valid */
  'vision.explain.invalid-params': 'ಕ್ವೆರಿಯನ್ನು ವಿವರಿಸಲು Params ನಲ್ಲಿರುವ ದೋಷಗಳನ್ನು ಸರಿಪಡಿಸಿ.',
  /** Button in the Explain panel fetching the query plan */
  'vision.explain.plan': 'ಕ್ವೆರಿ ಪ್ಲಾನ್ ತೋರಿಸಿ',
  /** Shown when the query plan could not be fetched */
  'vision.explain.plan-failed': 'ಕ್ವೆರಿ ಪ್ಲಾನ್ ಪಡೆಯಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ: {{message}}',
  /** Heading of the query plan in the Explain panel */
  'vision.explain.plan-title': 'ಕ್ವೆರಿ ಪ್ಲಾನ್',
  /** Heading of the explanation's list of changes that would make the query faster */
  'vision.explain.suggestions.title': 'ನಿಮ್ಮ ಕ್ವೆರಿಯನ್ನು ಸುಧಾರಿಸಲು ಕೆಲವು ಮಾರ್ಗಗಳು ಇಲ್ಲಿವೆ',
  /** Verdict of an explanation: the query does slow work, but there is no faster way to get its data */
  'vision.explain.verdict.cannot-improve':
    'ಈ ಕ್ವೆರಿಗೆ ಸ್ವಲ್ಪ ಕೆಲಸ ಬೇಕಾಗುತ್ತದೆ, ಆದರೆ ಈ ಡೇಟಾವನ್ನು ಪಡೆಯಲು ಇದಕ್ಕಿಂತ ವೇಗವಾದ ಮಾರ್ಗ ನಿಜವಾಗಿಯೂ ಇಲ್ಲ',
  /** Verdict of an explanation: a change to the query would make it faster */
  'vision.explain.verdict.improvable': 'ಈ ಕ್ವೆರಿಯನ್ನು ಇನ್ನಷ್ಟು ವೇಗವಾಗಿಸಬಹುದು',
  /** Verdict of an explanation: the query runs well as it is */
  'vision.explain.verdict.performant': 'ಇದು ಉತ್ತಮ, ವೇಗದ ಕ್ವೆರಿ',
  /** Toast shown after a code snippet was copied */
  'vision.export-query.copied': 'ಸ್ನಿಪ್ಪೆಟ್ ಅನ್ನು ಕ್ಲಿಪ್‌ಬೋರ್ಡ್‌ಗೆ ನಕಲಿಸಲಾಗಿದೆ',
  /** Label for the button that copies a code snippet */
  'vision.export-query.copy': 'ಸ್ನಿಪ್ಪೆಟ್ ನಕಲಿಸಿ',
  /** Label for the button that copies every file of a code snippet, each under a comment with its path */
  'vision.export-query.copy-all': 'ಎಲ್ಲಾ ಫೈಲ್‌ಗಳನ್ನು ನಕಲಿಸಿ',
  /** Accessible label and tooltip of the icon button in a file's header that copies that file */
  'vision.export-query.copy-file': 'ಫೈಲ್ ನಕಲಿಸಿ',
  /** Explanation at the top of the export query dialog */
  'vision.export-query.description': 'ಈ ಸ್ನಿಪ್ಪೆಟ್‌ಗಳಲ್ಲಿ ಒಂದನ್ನು ಬಳಸಿ ಈ ಕ್ವೆರಿಯನ್ನು ಸ್ಟುಡಿಯೋ ಹೊರಗೆ ಚಲಾಯಿಸಿ.',
  /** Note under the curl snippet when the query is sent as a request body rather than in the URL */
  'vision.export-query.post-body-note':
    'ಕ್ವೆರಿ ಮತ್ತು ಪ್ಯಾರಾಮ್‌ಗಳು ಸರ್ಚ್ ಪ್ಯಾರಾಮ್‌ಗಳಾಗಿ {{size}} ಅಕ್ಷರಗಳಾಗುತ್ತವೆ; {{limit}} ರಿಂದ ಮೇಲ್ಪಟ್ಟರೆ, @sanity/client ಅವುಗಳನ್ನು URL ನಲ್ಲಿ ಕಳುಹಿಸುವ ಬದಲು JSON ಬಾಡಿಯಾಗಿ ಕಳುಹಿಸುತ್ತದೆ, ಆದ್ದರಿಂದ ಸ್ನಿಪ್ಪೆಟ್ ಕೂಡ ಹಾಗೆಯೇ ಮಾಡುತ್ತದೆ.',
  /** Title of the dialog that exports the query as code snippets */
  'vision.export-query.title': 'ಕ್ವೆರಿ ರಫ್ತು ಮಾಡಿ',
  /** Note under a snippet that reads an API token, because its perspective includes drafts or releases */
  'vision.export-query.token-env-note':
    '{{perspective}} perspective ಡ್ರಾಫ್ಟ್‌ಗಳು ಅಥವಾ ರಿಲೀಸ್ ಆವೃತ್ತಿಗಳನ್ನು ಹಿಂತಿರುಗಿಸುತ್ತದೆ, ಇವುಗಳನ್ನು ಪ್ರಮಾಣೀಕೃತ ವಿನಂತಿ ಮಾತ್ರ ಓದಬಲ್ಲದು. SANITY_API_TOKEN ಅನ್ನು ಓದುವ ಪ್ರವೇಶವಿರುವ ಟೋಕನ್‌ಗೆ ಹೊಂದಿಸಿ, ಸರ್ವರ್‌ನಲ್ಲಿ ಮಾತ್ರ.',
  /** Toast shown after the generated code was copied */
  'vision.export-types.copied': 'ಕೋಡ್ ಅನ್ನು ಕ್ಲಿಪ್‌ಬೋರ್ಡ್‌ಗೆ ನಕಲಿಸಲಾಗಿದೆ',
  /** Label for the button that copies the generated code */
  'vision.export-types.copy': 'ಕೋಡ್ ನಕಲಿಸಿ',
  /** Shown in the types dialog when there is neither a schema evaluation nor a result */
  'vision.export-types.empty': 'ಟೈಪ್‌ಗಳನ್ನು ಪಡೆಯಲು ಫಲಿತಾಂಶ ಇರುವಂತೆ ಮೊದಲು ಕ್ವೆರಿಯನ್ನು ಪಡೆಯಿರಿ.',
  /** Why the workspace schema could not be used for the types; shown under the result fallback note */
  'vision.export-types.schema-unavailable': 'ಈ ಕ್ವೆರಿಗೆ ವರ್ಕ್‌ಸ್ಪೇಸ್ ಸ್ಕೀಮಾವನ್ನು ಬಳಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ: {{message}}',
  /** Note shown when the types were derived from the fetched result instead of the schema */
  'vision.export-types.source.result':
    'ಕ್ವೆರಿಯನ್ನು ವರ್ಕ್‌ಸ್ಪೇಸ್ ಸ್ಕೀಮಾ ವಿರುದ್ಧ ಮೌಲ್ಯಮಾಪನ ಮಾಡಲು ಸಾಧ್ಯವಾಗದ ಕಾರಣ, ಪಡೆದ ಫಲಿತಾಂಶದಿಂದ ಊಹಿಸಲಾಗಿದೆ.',
  /** Note shown when the types were derived from the workspace schema */
  'vision.export-types.source.schema': 'sanity typegen ಮಾಡುವ ರೀತಿಯಲ್ಲೇ ವರ್ಕ್‌ಸ್ಪೇಸ್ ಸ್ಕೀಮಾದಿಂದ ಊಹಿಸಲಾಗಿದೆ.',
  /** Shown when the schema cannot be evaluated and the shown result belongs to an older query */
  'vision.export-types.stale-result':
    'ತೋರಿಸಿರುವ ಫಲಿತಾಂಶವನ್ನು ಬೇರೆ ಕ್ವೆರಿ ಅಥವಾ ಪ್ಯಾರಾಮ್‌ಗಳಿಗೆ ಪಡೆಯಲಾಗಿತ್ತು. ಟೈಪ್‌ಗಳನ್ನು ಪಡೆಯಲು ಫಲಿತಾಂಶ ಇರುವಂತೆ ಮೊದಲು ಪ್ರಸ್ತುತ ಕ್ವೆರಿಯನ್ನು ಪಡೆಯಿರಿ.',
  /** Title of the dialog exporting TypeScript types for the result */
  'vision.export-types.title-typescript': 'TypeScript ರಫ್ತು ಮಾಡಿ',
  /** Title of the dialog exporting a Zod schema for the result */
  'vision.export-types.title-zod': 'Zod ರಫ್ತು ಮಾಡಿ',
  /** Button of a library function the query does not declare, which declares it at the top */
  'vision.functions.add': 'ಕ್ವೆರಿಗೆ ಸೇರಿಸಿ',
  /** Shown on a library function the query declares the same way */
  'vision.functions.declared': 'ಈ ಕ್ವೆರಿಯಲ್ಲಿ',
  /** Lint action on a call of a library function the query does not declare */
  'vision.functions.editor.add-from-library': 'ಅದನ್ನು ಘೋಷಿಸಿ',
  /** Note in a function's hover documentation: the API version it needs */
  'vision.functions.editor.api-version': 'API ಆವೃತ್ತಿ {{version}} ಅಥವಾ ನಂತರದ್ದು ಅಗತ್ಯ',
  /** Detail of a completion for a custom function the query declares */
  'vision.functions.editor.completion-declared': 'ಈ ಕ್ವೆರಿಯಲ್ಲಿ',
  /** Detail of a completion for a library function, which declares it too */
  'vision.functions.editor.completion-library': 'ನಿಮ್ಮ ಲೈಬ್ರರಿಯಿಂದ',
  /** Note in the hover documentation of a custom function the query declares */
  'vision.functions.editor.declared-on': 'ಕಸ್ಟಮ್ ಫಂಕ್ಷನ್, ಸಾಲು {{line}} ರಲ್ಲಿ ಘೋಷಿಸಲಾಗಿದೆ',
  /** Note in the hover documentation of the functions that only work in delta mode */
  'vision.functions.editor.delta-only':
    'ಡೆಲ್ಟಾ ಮೋಡ್‌ನಲ್ಲಿ ಮಾತ್ರ ಕೆಲಸ ಮಾಡುತ್ತದೆ, ಅಲ್ಲಿ webhook ಗಳು ಮತ್ತು Sanity Functions ತಮ್ಮ ಫಿಲ್ಟರ್‌ಗಳನ್ನು ಚಲಾಯಿಸುತ್ತವೆ',
  /** Button over a selected projection in the query editor, turning it into a custom function */
  'vision.functions.editor.extract': 'ಫಂಕ್ಷನ್‌ಗೆ ಹೊರತೆಗೆಯಿರಿ',
  /** Note in the hover documentation of a library function the query does not declare */
  'vision.functions.editor.in-library': 'ನಿಮ್ಮ ಫಂಕ್ಷನ್‌ಗಳ ಲೈಬ್ರರಿಯಲ್ಲಿದೆ, ಈ ಕ್ವೆರಿಯಲ್ಲಿ ಘೋಷಿಸಿಲ್ಲ',
  /** Link at the end of a built-in function's hover documentation */
  'vision.functions.editor.reference': 'GROQ ಫಂಕ್ಷನ್‌ಗಳ ಉಲ್ಲೇಖ',
  /** Explanation under the library heading in the Functions panel */
  'vision.functions.library.description':
    'ಯೋಜನೆಯ ಪ್ರತಿಯೊಂದು dataset ಗಾಗಿ ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಉಳಿಸಲಾಗಿದೆ. ಪೂರ್ಣಗೊಳಿಸುವಿಕೆಗಳು ಈ ಫಂಕ್ಷನ್‌ಗಳನ್ನು ಸೂಚಿಸುತ್ತವೆ, ಮತ್ತು ಕ್ವೆರಿ ಕರೆಯುವ ಫಂಕ್ಷನ್ ಅನ್ನು ಘೋಷಿಸಲು ಲಿಂಟ್ ಸೂಚಿಸುತ್ತದೆ.',
  /** Shown in the Functions panel while the library is empty */
  'vision.functions.library.empty': 'ಇತರ ಕ್ವೆರಿಗಳಲ್ಲಿ ಬಳಸಲು, ಕ್ವೆರಿ ಘೋಷಿಸಿದ ಫಂಕ್ಷನ್ ಅನ್ನು ಉಳಿಸಿ.',
  /** Heading of the functions library in the Functions panel */
  'vision.functions.library.title': 'ಲೈಬ್ರರಿ',
  /** Shown in the Functions panel while the query declares no custom functions */
  'vision.functions.query.empty':
    'ಕ್ವೆರಿಯ ಮೇಲ್ಭಾಗದಲ್ಲಿ ಕಸ್ಟಮ್ ಫಂಕ್ಷನ್‌ಗಳನ್ನು ಘೋಷಿಸಿ, ಅಥವಾ author->{name} ನಂತಹ ಪ್ರಕ್ಷೇಪಣದಲ್ಲಿ ಕರ್ಸರ್ ಇಟ್ಟು ಎಡಿಟರ್ ಮೇಲಿನ ಹೊರತೆಗೆಯುವ ಬಟನ್ ಒತ್ತಿ ({{shortcut}}).',
  /** Heading of the functions the query declares in the Functions panel */
  'vision.functions.query.title': 'ಈ ಕ್ವೆರಿಯಲ್ಲಿ',
  /** Removes a function from the library */
  'vision.functions.remove': 'ಲೈಬ್ರರಿಯಿಂದ ತೆಗೆದುಹಾಕಿ',
  /** Button of a library function the query declares differently, which puts the library's version in */
  'vision.functions.replace': 'ಕ್ವೆರಿಯಲ್ಲಿ ಬದಲಾಯಿಸಿ',
  /** Accessible name of a declared function in the Functions panel, which selects it in the editor */
  'vision.functions.reveal': 'ಎಡಿಟರ್‌ನಲ್ಲಿ {{name}} ತೋರಿಸಿ',
  /** Button of a function the query declares that is not in the library yet */
  'vision.functions.save': 'ಲೈಬ್ರರಿಗೆ ಉಳಿಸಿ',
  /** Shown on a function the query declares the way the library has it */
  'vision.functions.saved': 'ಉಳಿಸಲಾಗಿದೆ',
  /** Button of a function the query declares differently from the library's version */
  'vision.functions.update': 'ಲೈಬ್ರರಿ ನವೀಕರಿಸಿ',
  /** Button over the query editor that opens the bar writing a query from a description */
  'vision.generate.button': 'ರಚಿಸಿ',
  /** Closes the generate query bar */
  'vision.generate.close': 'ಮುಚ್ಚಿ',
  /** Explanation under the generate query field */
  'vision.generate.description':
    'Sanity Agent Actions ನಿಮ್ಮ ವಿವರಣೆ ಮತ್ತು ಡಾಕ್ಯುಮೆಂಟ್ ಪ್ರಕಾರಗಳಿಂದ GROQ ಬರೆಯುತ್ತದೆ, ಮತ್ತು Content Lake ಪ್ರತಿ ಪ್ರಯತ್ನವನ್ನು ಪರಿಶೀಲಿಸುತ್ತದೆ; ಪ್ರತಿ ಪ್ರಯತ್ನಕ್ಕೂ ಒಂದು AI ಕ್ರೆಡಿಟ್ ಬಳಕೆಯಾಗುತ್ತದೆ. ಇದು ಈ ಟ್ಯಾಬ್‌ನ ಕ್ವೆರಿಯನ್ನು ಬದಲಾಯಿಸಿ ಚಲಾಯಿಸುತ್ತದೆ; ಎಡಿಟರ್‌ನಲ್ಲಿ ಅನ್‌ಡು ಮಾಡಿದರೆ ಹಿಂದಿನ ಕ್ವೆರಿ ಮರಳುತ್ತದೆ.',
  /** Shown when no query could be generated, above the reason */
  'vision.generate.failed': 'ಕ್ವೆರಿಯನ್ನು ರಚಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ',
  /** Accessible label of the description field in the generate query bar */
  'vision.generate.label': 'ಕ್ವೆರಿ ಏನನ್ನು ಪಡೆಯಬೇಕು?',
  /** Opens the last rejected attempt, without running it, to fix it by hand */
  'vision.generate.open-anyway': 'ಕೊನೆಯ ಪ್ರಯತ್ನವನ್ನು ತೆರೆಯಿರಿ',
  /** Placeholder of the description field in the generate query bar */
  'vision.generate.placeholder': 'ಇತ್ತೀಚಿನ 10 ಲೇಖಕರು, ಉಪನಾಮ ಮತ್ತು ನಂತರ ಮೊದಲ ಹೆಸರಿನ ಪ್ರಕಾರ ಕ್ರಮಬದ್ಧವಾಗಿ',
  /** Shown while the first attempt at a query is written */
  'vision.generate.progress': 'ಕ್ವೆರಿ ಬರೆಯಲಾಗುತ್ತಿದೆ…',
  /** Shown while a rejected attempt is retried */
  'vision.generate.progress-retry': 'ಕ್ವೆರಿಯನ್ನು ಸರಿಪಡಿಸಲಾಗುತ್ತಿದೆ (ಪ್ರಯತ್ನ {{attempt}} / {{max}})…',
  /** Button generating the query */
  'vision.generate.submit': 'ರಚಿಸಿ',
  /** Link at the bottom of a help popover, to the docs page about what it explains */
  'vision.help.read-docs': 'ಡಾಕ್ಸ್ ಓದಿ',
  /** Heading of the explanation summary an AI improvement of the query followed, in the history */
  'vision.history.ai.explanation': 'ವಿವರಣೆ',
  /** In a history entry, what the AI was asked when it fitted the query to the document list */
  'vision.history.ai.fit-document-list':
    'ಡಾಕ್ಯುಮೆಂಟ್ಸ್ ವೀಕ್ಷಣೆಯು ಫಲಿತಾಂಶವನ್ನು ಪಟ್ಟಿ ಮಾಡುವಂತೆ ಕ್ವೆರಿಯನ್ನು ಬದಲಾಯಿಸಲು ಕೇಳಲಾಯಿತು',
  /** Heading of the lint findings Fix with AI was asked to fix, in the history */
  'vision.history.ai.lint-findings': 'Lint ಫಲಿತಾಂಶಗಳು',
  /** Where a lint finding Fix with AI was asked to fix is, in the history */
  'vision.history.ai.lint-location': 'ಸಾಲು {{line}}, ಕಾಲಮ್ {{column}}',
  /** Heading of the description the user wrote for Generate query or Edit with AI, in the history */
  'vision.history.ai.prompt': 'ಪ್ರಾಂಪ್ಟ್',
  /** Heading of the explanation's suggestions an AI improvement made, in the history */
  'vision.history.ai.suggestions': 'ಸಲಹೆಗಳು',
  /** Badge on a history entry the API CDN answered */
  'vision.history.cdn': 'API CDN',
  /** Badge on a history entry the API CDN answered from its cache */
  'vision.history.cdn-cache-hit': 'CDN ಕ್ಯಾಶ್ ಹಿಟ್',
  /** A history entry whose result differs from the previous result, which is no longer kept */
  'vision.history.changed': 'ಬದಲಾಗಿದೆ',
  /**
   * Toggle on a history entry that shows how its request and result differ from the previous
   * successful fetch
   */
  'vision.history.changes': 'ಬದಲಾವಣೆಗಳು',
  /** Shown instead of the changes when they could not be loaded or rendered */
  'vision.history.changes-failed': 'ಬದಲಾವಣೆಗಳನ್ನು ತೋರಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.',
  /** Button retrying to show the changes of a history entry */
  'vision.history.changes-retry': 'ಮರುಪ್ರಯತ್ನಿಸಿ',
  /** Above the changes of a history entry: the fetch they are compared with */
  'vision.history.compared-with': '{{time}} ಸಮಯದ ಫೆಚ್‌ನೊಂದಿಗೆ ಹೋಲಿಸಲಾಗಿದೆ',
  /**
   * Label of the diff of the GROQ query in the changes of a history entry an AI action wrote: the
   * query the action started from, and the one it wrote
   */
  'vision.history.diff.ai-query': 'AI ಮೊದಲು ಮತ್ತು ನಂತರದ ಕ್ವೆರಿ',
  /** Label of the diff of the GROQ params in a history entry's changes */
  'vision.history.diff.params': 'ಪ್ಯಾರಾಮ್ಸ್',
  /** Label of the diff of the GROQ query in a history entry's changes */
  'vision.history.diff.query': 'ಪ್ರಶ್ನೆ',
  /** Instead of the query diff, when the two queries only differ in whitespace and line breaks */
  'vision.history.diff.query-formatting-only': 'ಫಾರ್ಮ್ಯಾಟಿಂಗ್ ಮಾತ್ರ ಬದಲಾಗಿದೆ',
  /** Label of the diff of the query result in a history entry's changes */
  'vision.history.diff.result': 'ಫಲಿತಾಂಶ',
  /**
   * Label of the diff of the request URL in a history entry's changes: the API host, version and
   * dataset, and options such as the perspective
   */
  'vision.history.diff.url': 'ವಿನಂತಿ URL',
  /** Empty state of the history panel */
  'vision.history.empty': 'ಇನ್ನೂ ಏನನ್ನೂ ಪಡೆದಿಲ್ಲ',
  /** Status label for a failed fetch in the history */
  'vision.history.failed': 'ವಿಫಲವಾಗಿದೆ',
  /** Button putting the hidden fields back into the diff out of a history entry's changes */
  'vision.history.hide-hidden': 'ಅವುಗಳನ್ನು ಮರೆಮಾಡಿ',
  /** Next to a history entry's changes: the fields the diff leaves out */
  'vision.history.hiding': '{{fields}} ಮರೆಮಾಡಲಾಗಿದೆ',
  /** A history entry whose result only differs from the previous one in hidden fields */
  'vision.history.only-hidden-changed': 'ಮರೆಮಾಡಿದ ಫೀಲ್ಡ್‌ಗಳು ಮಾತ್ರ ಬದಲಾಗಿವೆ',
  /** History reason: Edit with AI changed the tab's query as the user described, and ran it */
  'vision.history.reason.ai.edit': 'AI ಮೂಲಕ ಸಂಪಾದಿಸಲಾಗಿದೆ',
  /** History reason: AI rewrote the query so its result lists documents, and ran it */
  'vision.history.reason.ai.fit-document-list': 'AI ಮೂಲಕ ಡಾಕ್ಯುಮೆಂಟ್ ಪಟ್ಟಿಗಾಗಿ ನವೀಕರಿಸಲಾಗಿದೆ',
  /** History reason: Fix with AI in the Lint panel fixed the query's lint findings, and ran it */
  'vision.history.reason.ai.fix-lint': 'AI ಮೂಲಕ Lint ಸಮಸ್ಯೆಗಳನ್ನು ಸರಿಪಡಿಸಲಾಗಿದೆ',
  /** History reason: Generate query wrote a query from the user's description, and ran it */
  'vision.history.reason.ai.generate': 'AI ಮೂಲಕ ರಚಿಸಲಾಗಿದೆ',
  /** History reason: Improve query made the explanation's suggestions to the query, and ran it */
  'vision.history.reason.ai.improve': 'ವಿವರಣೆಯ ಆಧಾರದ ಮೇಲೆ AI ಮೂಲಕ ಸುಧಾರಿಸಲಾಗಿದೆ',
  /** History reason: a tab opened with a generated query fetched it */
  'vision.history.reason.generated': 'ರಚಿಸಿದ ಪ್ರಶ್ನೆ',
  /** History reason: a link to the tool named a query URL, which opened in a tab and ran */
  'vision.history.reason.link': 'ಲಿಂಕ್ ತೆರೆಯಲಾಗಿದೆ',
  /** History reason: a live event matched the query's sync tags */
  'vision.history.reason.live': 'ಲೈವ್ ನವೀಕರಣ',
  /** History reason: the live connection asked every client to refetch */
  'vision.history.reason.live-restart': 'ಲೈವ್ ಸಂಪರ್ಕ ಮರುಪ್ರಾರಂಭವಾಗಿದೆ',
  /** History reason: a saved query was loaded into a tab that refetches automatically */
  'vision.history.reason.load': 'ಪ್ರಶ್ನೆ ಲೋಡ್ ಆಗಿದೆ',
  /** History reason: the fetch button was pressed */
  'vision.history.reason.manual': 'ಫೆಚ್ ಬಟನ್',
  /** History reason: dataset, API version or perspective changed while refetching automatically */
  'vision.history.reason.options': 'ಆಯ್ಕೆಗಳು ಬದಲಾಗಿವೆ',
  /** History reason: a query URL was pasted into the tab, which runs it */
  'vision.history.reason.paste': 'URL ಅಂಟಿಸಲಾಗಿದೆ',
  /** History reason: a tab that refetches automatically was opened again, or the studio reloaded */
  'vision.history.reason.resume': 'ಸ್ವಯಂಚಾಲಿತ ಮರುಪಡೆಯುವಿಕೆ ಪುನರಾರಂಭವಾಗಿದೆ',
  /** History reason: the keyboard shortcut was used */
  'vision.history.reason.shortcut': 'ಕೀಬೋರ್ಡ್ ಶಾರ್ಟ್‌ಕಟ್',
  /** A history entry whose result is the same as the previous result, for a changed request */
  'vision.history.same-result': 'ಅದೇ ಫಲಿತಾಂಶ',
  /** Button showing the hidden fields in a history entry's changes */
  'vision.history.show-hidden': 'ಅವುಗಳನ್ನು ತೋರಿಸಿ',
  /** Next to a history entry's changes while the hidden fields are shown */
  'vision.history.showing-hidden': '{{fields}} ತೋರಿಸಲಾಗುತ್ತಿದೆ, ಡೀಫಾಲ್ಟ್‌ ಆಗಿ ಮರೆಮಾಡಲಾಗಿದೆ',
  /** A history entry whose result, or the previous one, is too large to compare */
  'vision.history.too-large': 'ಹೋಲಿಸಲು ತುಂಬಾ ದೊಡ್ಡದಾಗಿದೆ',
  /** A history entry whose result is the same as the previous result */
  'vision.history.unchanged': 'ಬದಲಾವಣೆಗಳಿಲ್ಲ',
  /** Shown in the Lint panel while the query has no lint findings */
  'vision.lint.empty':
    'ಲಿಂಟ್ ಫಲಿತಾಂಶಗಳಿಲ್ಲ. ನೀವು ಟೈಪ್ ಮಾಡುತ್ತಿದ್ದಂತೆ ಕ್ವೆರಿಯಲ್ಲಿ GROQ ಲಿಂಟರ್ ಪತ್ತೆಹಚ್ಚುವ ಸಮಸ್ಯೆಗಳು ಇಲ್ಲಿ ಪಟ್ಟಿಯಾಗುತ್ತವೆ; ಎಡಿಟರ್‌ನಲ್ಲಿ ಆಯ್ಕೆ ಮಾಡಲು ಒಂದನ್ನು ಆರಿಸಿ.',
  /** Button in the Lint panel that fixes the listed problems with Agent Actions */
  'vision.lint.fix': 'AI ಮೂಲಕ ಸರಿಪಡಿಸಿ',
  /** Shown when the lint problems could not be fixed, above the reason */
  'vision.lint.fix.failed': 'ಸಮಸ್ಯೆಗಳನ್ನು ಸರಿಪಡಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ',
  /** Opens the last rejected fix, without running it, to finish by hand */
  'vision.lint.fix.open-anyway': 'ಕೊನೆಯ ಪ್ರಯತ್ನವನ್ನು ತೆರೆಯಿರಿ',
  /** Shown while the fixed query is written */
  'vision.lint.fix.progress': 'ಕ್ವೆರಿಯನ್ನು ಸರಿಪಡಿಸಲಾಗುತ್ತಿದೆ…',
  /** Button in the Lint panel when every listed problem has a suggestion, which it writes in place without Agent Actions */
  'vision.lint.fix.suggestions': 'ಸಲಹೆಗಳನ್ನು ಅನ್ವಯಿಸಿ',
  /** Where a lint finding sits in the query, shown under its message */
  'vision.lint.position': 'ಸಾಲು {{line}}, ಕಾಲಮ್ {{column}}',
  /** Where a lint finding caused by a param's value is: the param, and the item in it (`type`, `types[1]`) */
  'vision.lint.position-param': 'Params · {{param}}',
  /** Severity badge of a lint finding */
  'vision.lint.severity.error': 'ದೋಷ',
  /** Severity badge of a lint finding */
  'vision.lint.severity.hint': 'ಸುಳಿವು',
  /** Severity badge of a lint finding */
  'vision.lint.severity.info': 'ಮಾಹಿತಿ',
  /** Severity badge of a lint finding */
  'vision.lint.severity.warning': 'ಎಚ್ಚರಿಕೆ',
  /** Lint action writing the type, field or operator a schema finding suggests */
  'vision.lint.use-suggestion': '{{suggestion}} ಬಳಸಿ',
  /** Button in the request column's action bar that refetches automatically */
  'vision.live.button': 'ಲೈವ್ ಫೆಚ್',
  /** Tooltip of the Live button while automatic refetching is off */
  'vision.live.button.start': 'ಫಲಿತಾಂಶದಲ್ಲಿನ ಡಾಕ್ಯುಮೆಂಟ್‌ಗಳು ಬದಲಾದಾಗಲೆಲ್ಲ ಮತ್ತೆ ಫೆಚ್ ಮಾಡಿ',
  /** Tooltip of the Stop live button, while the tab refetches automatically */
  'vision.live.button.stop':
    'ಫಲಿತಾಂಶದಲ್ಲಿನ ಡಾಕ್ಯುಮೆಂಟ್‌ಗಳು ಬದಲಾದಾಗ ಫೆಚ್ ಮಾಡುವುದನ್ನು ನಿಲ್ಲಿಸಿ. now() ನಂತಹ, ಯಾವುದೇ ಡಾಕ್ಯುಮೆಂಟ್ ಬದಲಾವಣೆ ಪರಿಣಾಮ ಬೀರದ ಫಲಿತಾಂಶಗಳಿಗಾಗಿ ಫೆಚ್ ಇನ್ನೂ ಬೇಡಿಕೆಯ ಮೇರೆಗೆ ಫೆಚ್ ಮಾಡುತ್ತದೆ',
  /** Error shown when the live connection breaks */
  'vision.live.error': 'ಲೈವ್ ಅಪ್‌ಡೇಟ್‌ಗಳ ಸಂಪರ್ಕ ಕಡಿತಗೊಂಡಿದೆ: {{message}}',
  /** The Live fetch button while the tab refetches automatically, stopping it */
  'vision.live.stop': 'ಲೈವ್ ನಿಲ್ಲಿಸಿ',
  /** Button in the Mutate panel adding a mutation to the list */
  'vision.mutate.add': 'ಮ್ಯುಟೇಶನ್ ಸೇರಿಸಿ',
  /** Adds a mutation creating a document, with the type of the result's first document */
  'vision.mutate.add.create': 'ಡಾಕ್ಯುಮೆಂಟ್ ರಚಿಸಿ',
  /** Adds a mutation deleting a document, its ID to fill in */
  'vision.mutate.add.delete': 'ಡಾಕ್ಯುಮೆಂಟ್ ಅಳಿಸಿ',
  /** Adds a mutation deleting the documents of the shown result */
  'vision.mutate.add.delete-result': 'ಫಲಿತಾಂಶದಲ್ಲಿರುವ ಡಾಕ್ಯುಮೆಂಟ್‌ಗಳನ್ನು ಅಳಿಸಿ',
  /** Adds a mutation patching a document, its ID to fill in */
  'vision.mutate.add.patch': 'ಡಾಕ್ಯುಮೆಂಟ್ ಅನ್ನು ಪ್ಯಾಚ್ ಮಾಡಿ',
  /** Adds a mutation patching the documents of the shown result */
  'vision.mutate.add.patch-result': 'ಫಲಿತಾಂಶದಲ್ಲಿರುವ ಡಾಕ್ಯುಮೆಂಟ್‌ಗಳನ್ನು ಪ್ಯಾಚ್ ಮಾಡಿ',
  /** Shown once the mutations were applied */
  'vision.mutate.applied':
    '{{transactionId}} ಟ್ರಾನ್ಸಾಕ್ಷನ್‌ನಲ್ಲಿ {{dataset}} ಗೆ ಅನ್ವಯಿಸಲಾಗಿದೆ. ಬದಲಾದ ಡಾಕ್ಯುಮೆಂಟ್‌ಗಳು: {{count}}.',
  /** Button applying the mutations a dry run showed */
  'vision.mutate.apply': '{{dataset}} ಗೆ ಅನ್ವಯಿಸಿ',
  /** Heading of the error shown when applying the mutations failed */
  'vision.mutate.apply-failed': 'ಮ್ಯುಟೇಶನ್‌ಗಳನ್ನು ಅನ್ವಯಿಸಲಾಗಿಲ್ಲ',
  /** Next to Apply while the mutations as they are have had no dry run */
  'vision.mutate.apply-needs-preview': 'ಡ್ರೈ ರನ್ ತೋರಿಸಿದ್ದನ್ನು ಮಾತ್ರ ಅನ್ವಯಿಸುತ್ತದೆ: ಮೊದಲು ಒಂದನ್ನು ಚಲಾಯಿಸಿ.',
  /** Option giving array items without a _key one */
  'vision.mutate.auto-keys': '_key ಇಲ್ಲದ ಅರೇ ಐಟಂಗಳಿಗೆ _key ಸೇರಿಸಿ',
  /** Under the option giving array items a _key */
  'vision.mutate.auto-keys.description': 'ಸ್ಟುಡಿಯೋದಲ್ಲಿ ಸಂಪಾದಿಸಲು ಪ್ರತಿ ಅರೇ ಐಟಂಗೆ ಒಂದು ಬೇಕು.',
  /** Button showing a document's changes in the dry run */
  'vision.mutate.changes': 'ಬದಲಾವಣೆಗಳು',
  /** Shown instead of a document's changes when they could not be loaded or rendered */
  'vision.mutate.changes-failed': 'ಬದಲಾವಣೆಗಳನ್ನು ತೋರಿಸಲಾಗಲಿಲ್ಲ.',
  /** Button retrying to show a document's changes */
  'vision.mutate.changes-retry': 'ಮರುಪ್ರಯತ್ನಿಸಿ',
  /** What the Mutate panel does */
  'vision.mutate.description':
    'Mutations API ಸ್ವೀಕರಿಸುವ ರೀತಿಯಲ್ಲಿ ಮ್ಯುಟೇಶನ್‌ಗಳನ್ನು ಪಟ್ಟಿಯಲ್ಲಿ ಬರೆಯಿರಿ: create, createOrReplace, createIfNotExists, delete ಮತ್ತು patch, ID ಮೂಲಕ ಅಥವಾ GROQ ಕ್ವೆರಿ ಮೂಲಕ. ಡ್ರೈ ರನ್ ಏನನ್ನೂ ಬದಲಾಯಿಸದೆ ಪ್ರತಿ ಡಾಕ್ಯುಮೆಂಟ್‌ಗೆ ಅವು ಏನು ಮಾಡುತ್ತವೆ ಎಂಬುದನ್ನು ತೋರಿಸುತ್ತದೆ; ನಂತರ ಅನ್ವಯಿಸಿದರೆ ಅವುಗಳನ್ನು ನಿಮ್ಮ ಖಾತೆಯೊಂದಿಗೆ ಒಂದೇ ಟ್ರಾನ್ಸಾಕ್ಷನ್‌ನಲ್ಲಿ dataset ಗೆ ಬರೆಯಲಾಗುತ್ತದೆ.',
  /** What the API says went wrong with one of the mutations */
  'vision.mutate.failure-item': 'ಮ್ಯುಟೇಶನ್ {{index}}: {{message}}',
  /** Tooltip and accessible label of the button opening the generate mutations field */
  'vision.mutate.generate.button': 'ಮ್ಯುಟೇಶನ್‌ಗಳನ್ನು ರಚಿಸಿ',
  /** Explanation under the generate mutations field */
  'vision.mutate.generate.description':
    'Sanity Agent Actions ನಿಮ್ಮ ವಿವರಣೆ, ಫಲಿತಾಂಶದಲ್ಲಿರುವ ಡಾಕ್ಯುಮೆಂಟ್‌ಗಳು ಮತ್ತು ಅವುಗಳ ಪ್ರಕಾರಗಳಿಂದ ಮ್ಯುಟೇಶನ್‌ಗಳನ್ನು ಬರೆಯುತ್ತವೆ, ಮತ್ತು ಡ್ರೈ ರನ್ ಪ್ರತಿ ಪ್ರಯತ್ನವನ್ನು ಪರಿಶೀಲಿಸುತ್ತದೆ; ಪ್ರತಿ ಪ್ರಯತ್ನಕ್ಕೆ ಒಂದು AI ಕ್ರೆಡಿಟ್ ಬಳಕೆಯಾಗುತ್ತದೆ. ಅವು ಇಲ್ಲಿರುವ ಮ್ಯುಟೇಶನ್‌ಗಳನ್ನು ಬದಲಾಯಿಸುತ್ತವೆ, ಅನ್ಡು ಮಾಡಿದರೆ ಇವು ಮರಳುತ್ತವೆ; ನೀವು ಅನ್ವಯಿಸುವವರೆಗೆ ಏನನ್ನೂ ಬರೆಯಲಾಗುವುದಿಲ್ಲ.',
  /** Shown when no mutations could be generated, above the reason */
  'vision.mutate.generate.failed': 'ಮ್ಯುಟೇಶನ್‌ಗಳನ್ನು ರಚಿಸಲಾಗಲಿಲ್ಲ',
  /** Accessible label of the description field in the generate mutations bar */
  'vision.mutate.generate.label': 'ಮ್ಯುಟೇಶನ್‌ಗಳು ಏನು ಮಾಡಬೇಕು?',
  /** Placeholder of the description field in the generate mutations bar */
  'vision.mutate.generate.placeholder': 'ಫಲಿತಾಂಶದಲ್ಲಿರುವ ಡಾಕ್ಯುಮೆಂಟ್‌ಗಳ ಶೀರ್ಷಿಕೆಯನ್ನು foobar ಗೆ ಬದಲಾಯಿಸಿ',
  /** Shown while the first attempt at the mutations is written */
  'vision.mutate.generate.progress': 'ಮ್ಯುಟೇಶನ್‌ಗಳನ್ನು ಬರೆಯಲಾಗುತ್ತಿದೆ…',
  /** Shown while an attempt the dry run turned down is retried */
  'vision.mutate.generate.progress-retry':
    'ಮ್ಯುಟೇಶನ್‌ಗಳನ್ನು ಸರಿಪಡಿಸಲಾಗುತ್ತಿದೆ ({{max}} ರಲ್ಲಿ {{attempt}}ನೇ ಪ್ರಯತ್ನ)…',
  /** Under the dry run: the fields the diffs leave out */
  'vision.mutate.hiding': 'ಹಿಸ್ಟರಿಯಂತೆಯೇ, ಬದಲಾವಣೆಗಳು {{fields}} ಅನ್ನು ಬಿಟ್ಟುಬಿಡುತ್ತವೆ.',
  /** Shown when the mutations are not valid JSON */
  'vision.mutate.invalid-json': 'ಮ್ಯುಟೇಶನ್‌ಗಳು ಮಾನ್ಯ JSON ಅಲ್ಲ: {{message}}',
  /** Shown when a mutation does not name exactly one thing to do */
  'vision.mutate.invalid-mutation':
    'ಮ್ಯುಟೇಶನ್ {{index}} ಗೆ create, createOrReplace, createIfNotExists, delete ಅಥವಾ patch ಪೈಕಿ ನಿಖರವಾಗಿ ಒಂದು ಬೇಕು.',
  /** Label of the mutations editor */
  'vision.mutate.mutations': 'ಮ್ಯುಟೇಶನ್‌ಗಳು',
  /** The dry run touched no documents */
  'vision.mutate.no-documents': 'ಮ್ಯುಟೇಶನ್‌ಗಳು ಯಾವುದೇ ಡಾಕ್ಯುಮೆಂಟ್ ಅನ್ನು ಮುಟ್ಟುವುದಿಲ್ಲ.',
  /** Shown when the JSON is not a list of mutations */
  'vision.mutate.not-a-list':
    'ಮ್ಯುಟೇಶನ್‌ಗಳ ಪಟ್ಟಿಯನ್ನು, ಒಂದೇ ಮ್ಯುಟೇಶನ್ ಅನ್ನು ಅಥವಾ ಮ್ಯುಟೇಶನ್‌ಗಳ ಪಟ್ಟಿ ಇರುವ ರಿಕ್ವೆಸ್ಟ್ ಬಾಡಿಯನ್ನು ಬರೆಯಿರಿ.',
  /** Under the dry run when it touched more documents than it compares */
  'vision.mutate.not-shown': 'ಪರಿಣಾಮ ಬೀರಿದ, ಆದರೆ ಇಲ್ಲಿ ಹೋಲಿಸದ ಇತರ ಡಾಕ್ಯುಮೆಂಟ್‌ಗಳು: {{count}}',
  /** A document the mutations create */
  'vision.mutate.operation.create': 'ರಚಿಸಿ',
  /** A document the mutations delete */
  'vision.mutate.operation.delete': 'ಅಳಿಸಿ',
  /** A document the mutations touch without changing its content */
  'vision.mutate.operation.none': 'ಬದಲಾವಣೆ ಇಲ್ಲ',
  /** A document the mutations change */
  'vision.mutate.operation.update': 'ನವೀಕರಿಸಿ',
  /** Button running the mutations as a dry run */
  'vision.mutate.preview': 'ಡ್ರೈ ರನ್',
  /** Heading of the error shown when the dry run failed */
  'vision.mutate.preview-failed': 'ಡ್ರೈ ರನ್ ವಿಫಲವಾಗಿದೆ',
  /** Heading of the dry run's outcome */
  'vision.mutate.preview-heading': 'ಡ್ರೈ ರನ್',
  /** Shown over a dry run made for other mutations, another dataset or other options */
  'vision.mutate.stale':
    'ಈ ಡ್ರೈ ರನ್ ನಂತರ ಮ್ಯುಟೇಶನ್‌ಗಳು, dataset ಅಥವಾ ಆಯ್ಕೆಗಳು ಬದಲಾಗಿವೆ. ಅವುಗಳನ್ನು ಅನ್ವಯಿಸಲು ಮತ್ತೆ ರನ್ ಮಾಡಿ.',
  /** How many documents the dry run changes and leaves as they are */
  'vision.mutate.summary': 'ಬದಲಾದವು: {{changed}} · ಬದಲಾಗದವು: {{unchanged}}',
  /** In the Response panel: whether a cache answered the query */
  'vision.network.cache': 'ಕ್ಯಾಶ್',
  /** The API CDN answered from its cache */
  'vision.network.cache.hit': 'ಹಿಟ್',
  /** Under the details of a CDN cache hit */
  'vision.network.cache.hit-explained':
    'CDN ತನ್ನಲ್ಲಿ ಕ್ಯಾಶ್ ಮಾಡಿದ್ದ ಪ್ರತಿಕ್ರಿಯೆಯೊಂದಿಗೆ, ನಿಮ್ಮ ಸಮೀಪದ ಸ್ಥಳದಿಂದ ಉತ್ತರಿಸಿತು; ಕ್ವೆರಿ API ಅನ್ನು ತಲುಪಲಿಲ್ಲ.',
  /** The API CDN answered with a response this session had not seen */
  'vision.network.cache.miss': 'ಮಿಸ್, ಈ ಸೆಷನ್ ಗುರುತಿಸಬಹುದಾದ ಮಟ್ಟಿಗೆ',
  /** The API answered, which caches nothing */
  'vision.network.cache.none': 'ಇಲ್ಲ, API ಪ್ರತಿ ವಿನಂತಿಗೂ ಹೊಸ ವಿಷಯದೊಂದಿಗೆ ಉತ್ತರಿಸುತ್ತದೆ',
  /** In the Response panel: the round trip, from sending the query to the end of the response */
  'vision.network.end-to-end-time': 'ಆರಂಭದಿಂದ ಅಂತ್ಯದವರೆಗಿನ ಸಮಯ',
  /** In the Response panel: the endpoint that answered */
  'vision.network.endpoint': 'ಉತ್ತರಿಸಿದ್ದು',
  /** The live API answered */
  'vision.network.endpoint.api': 'API',
  /** The API CDN answered */
  'vision.network.endpoint.cdn': 'API CDN',
  /** In the Response panel: the time the query took on the server */
  'vision.network.execution-time': 'ಕಾರ್ಯಗತಗೊಳಿಸುವ ಸಮಯ',
  /** In the Response panel: the HTTP method the query was sent with */
  'vision.network.method': 'ವಿಧಾನ',
  /** The query and its params went in the URL */
  'vision.network.method.get': 'GET, ಕ್ವೆರಿ ಮತ್ತು ಪ್ಯಾರಾಮ್‌ಗಳು URL ನಲ್ಲಿ',
  /** The query and its params went in the request body */
  'vision.network.method.post': 'POST, ಕ್ವೆರಿ ಮತ್ತು ಪ್ಯಾರಾಮ್‌ಗಳು JSON ಬಾಡಿಯಾಗಿ',
  /** Under the method of a POST request: why the query was not sent in the URL */
  'vision.network.method.post-explained':
    'ಕ್ವೆರಿ ಮತ್ತು ಪ್ಯಾರಾಮ್‌ಗಳು ಸರ್ಚ್ ಪ್ಯಾರಾಮ್‌ಗಳಾಗಿ {{size}} ಅಕ್ಷರಗಳಾಗುತ್ತವೆ; {{limit}} ರಿಂದ ಮೇಲ್ಪಟ್ಟರೆ, API URL ಉದ್ದವನ್ನು ಮಿತಿಗೊಳಿಸುವುದರಿಂದ @sanity/client ಅವನ್ನು JSON ಬಾಡಿಯಾಗಿ ಕಳುಹಿಸುತ್ತದೆ. ಆಯ್ಕೆಗಳು URL ನಲ್ಲೇ ಇರುತ್ತವೆ.',
  /** In the Response panel: the region the query ran in */
  'vision.network.region': 'ಕ್ವೆರಿ ಚಲಿಸಿದ ಪ್ರದೇಶ',
  /** The response did not say where the query ran */
  'vision.network.region.unknown': 'ವರದಿಯಾಗಿಲ್ಲ',
  /**
   * In the Response panel: the round trip and the time on the server
   * @deprecated no longer in use
   */
  'vision.network.timing': 'ಸಮಯ',
  /** In the Response panel: the trace of the request, for Sanity support */
  'vision.network.trace': 'ಟ್ರೇಸ್ ID',
  /** Tooltip next to the endpoint in the Response panel while queries go to the API */
  'vision.network.use-cdn-hint': 'CDN ಮೂಲಕ ಪ್ರಶ್ನೆಗಳನ್ನು ಕಳುಹಿಸಲು ಆಯ್ಕೆಗಳಲ್ಲಿ API CDN ಬಳಸಿ ಅನ್ನು ಆನ್ ಮಾಡಿ.',
  /** Names the info button that shows how to send queries through the API CDN */
  'vision.network.use-cdn-hint.label': 'API CDN ಬಗ್ಗೆ',
  /** Label of the browser's marker on the Response panel's globe, placed from its time zone */
  'vision.network.you': 'ನೀವು',
  /** Heading of the API version list's dated versions, below its Today option */
  'vision.options.api-version.dated': 'ದಿನಾಂಕದ ಆವೃತ್ತಿಗಳು',
  /** Under vX in the API version list */
  'vision.options.api-version.experimental': 'ಪ್ರಾಯೋಗಿಕ',
  /** Under v1 in the API version list */
  'vision.options.api-version.legacy': 'ಹಳೆಯದು, ಶಿಫಾರಸು ಮಾಡಲಾಗಿಲ್ಲ',
  /** Under the first option of the API version list, which is today's date */
  'vision.options.api-version.today': 'ಇಂದು',
  /** Under the API version content variants need, in the API version list */
  'vision.options.api-version.variants': 'ವೇರಿಯಂಟ್‌ಗಳಿಗೆ ಅಗತ್ಯವಿದೆ',
  /** The first and default option of the dataset, perspective and variant menus, which follows the workspace and navbar */
  'vision.options.auto': 'ಸ್ವಯಂ',
  /** What a picker's button shows while Auto is selected; the name is what Auto resolves to */
  'vision.options.auto.button': 'ಸ್ವಯಂ ({{name}})',
  /** Label of the Options field that holds the API CDN switch */
  'vision.options.caching-label': 'ಕ್ಯಾಶಿಂಗ್',
  /** Under the dataset menu's Auto option: the workspace's dataset, which it follows */
  'vision.options.dataset.auto.subtitle': 'ವರ್ಕ್‌ಸ್ಪೇಸ್ dataset: {{dataset}}',
  /** Shown in the dataset menu when the search matches no dataset */
  'vision.options.dataset.no-matches': 'ಯಾವುದೇ dataset ಹೊಂದಿಕೆಯಾಗುತ್ತಿಲ್ಲ',
  /** Heading of the dataset menu's datasets no workspace of this project uses */
  'vision.options.dataset.other-datasets': 'ಇತರ dataset ಗಳು',
  /** Placeholder of the search field at the top of the dataset menu */
  'vision.options.dataset.search-placeholder': 'dataset ಗಳನ್ನು ಹುಡುಕಿ',
  /** Heading of the dataset menu's datasets the other workspaces of this project use */
  'vision.options.dataset.workspace-datasets': 'ವರ್ಕ್‌ಸ್ಪೇಸ್ dataset ಗಳು',
  /** Label for the "Include content source map" switch */
  'vision.options.include-source-map': 'ಕಂಟೆಂಟ್ ಸೋರ್ಸ್ ಮ್ಯಾಪ್ ಸೇರಿಸಿ',
  /** Description for the "Include content source map" switch, in its info tooltip */
  'vision.options.include-source-map.description':
    'ಪ್ರತಿಕ್ರಿಯೆಗೆ resultSourceMap ಅನ್ನು ಸೇರಿಸುತ್ತದೆ, ಇದು ಕಂಟೆಂಟ್ ಸೋರ್ಸ್ ಮ್ಯಾಪ್ ಟ್ಯಾಬ್‌ನಲ್ಲಿ ತೋರಿಸಲಾಗುತ್ತದೆ.',
  /** Under the perspective menu's Auto option; the name is the navbar's perspective */
  'vision.options.perspective.auto.subtitle': 'ಸ್ಟುಡಿಯೋವನ್ನು ಅನುಸರಿಸುತ್ತದೆ: {{name}}',
  /** Under the perspective menu's API default option while the API version does not parse */
  'vision.options.perspective.default.subtitle': 'API ಆವೃತ್ತಿ ಡೀಫಾಲ್ಟ್ ಆಗಿ ಯಾವುದನ್ನು ಬಳಸುತ್ತದೆಯೋ ಅದು',
  /**
   * Under the perspective menu's API default option: the perspective the API applies to a query
   * without one, for the selected API version
   */
  'vision.options.perspective.default.subtitle-for-version':
    'API ಆವೃತ್ತಿ {{apiVersion}} ನಲ್ಲಿ ಡೀಫಾಲ್ಟ್ {{perspective}}',
  /** Names the help button beside the perspective menu, which explains perspectives */
  'vision.options.perspective.help': 'perspective ಗಳ ಬಗ್ಗೆ',
  /** Heading of the perspective menu's group of perspectives only Vision offers */
  'vision.options.perspective.more': 'ಇನ್ನಷ್ಟು perspectives',
  /** Shown in the perspective menu when the search matches no perspective */
  'vision.options.perspective.no-matches': 'ಯಾವುದೇ perspective ಹೊಂದಿಕೆಯಾಗಿಲ್ಲ',
  /**
   * Notice in Options while the API version is too old for any perspective, so queries go out
   * without one. The perspective is named as the perspective select names it; the required
   * version is the first one that takes perspectives.
   */
  'vision.options.perspective.not-sent':
    '{{perspective}} perspective ಅನ್ನು ಕಳುಹಿಸಲಾಗಿಲ್ಲ: API ಆವೃತ್ತಿ {{apiVersion}} perspectives ಅನ್ನು ಬೆಂಬಲಿಸುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ ಪ್ರಶ್ನೆಗಳು ಅದಿಲ್ಲದೆ ಚಲಿಸುತ್ತವೆ. ಅದನ್ನು ಅನ್ವಯಿಸಲು {{requiredApiVersion}} ಅಥವಾ ನಂತರದ ಆವೃತ್ತಿಯನ್ನು ಬಳಸಿ.',
  /**
   * Notice in Options while the API version is too old for release perspectives (a pinned
   * release, scheduled drafts), so queries go out without a perspective. The required version is
   * the first one that takes releases in a perspective.
   */
  'vision.options.perspective.not-sent-release':
    '{{perspective}} perspective ಅನ್ನು ಕಳುಹಿಸಲಾಗಿಲ್ಲ: API ಆವೃತ್ತಿ {{apiVersion}} release perspectives ಅನ್ನು ಬೆಂಬಲಿಸುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ ಪ್ರಶ್ನೆಗಳು ಅದಿಲ್ಲದೆ ಚಲಿಸುತ್ತವೆ. ಅದನ್ನು ಅನ್ವಯಿಸಲು {{requiredApiVersion}} ಅಥವಾ ನಂತರದ ಆವೃತ್ತಿಯನ್ನು ಬಳಸಿ.',
  /** Under the perspective menu's raw option */
  'vision.options.perspective.raw.subtitle': 'ಸಂಗ್ರಹಿಸಿದಂತೆ ಪ್ರತಿ ಡಾಕ್ಯುಮೆಂಟ್, ಡ್ರಾಫ್ಟ್‌ಗಳು ಮತ್ತು ಆವೃತ್ತಿಗಳು ಸೇರಿ',
  /** Placeholder of the search field at the top of the perspective menu */
  'vision.options.perspective.search-placeholder': 'perspectives ಹುಡುಕಿ',
  /** Label of the switch that sends queries to the API CDN */
  'vision.options.use-cdn': 'API CDN ಬಳಸಿ',
  /** Note in the API CDN switch's info tooltip while the studio signs in with a cookie */
  'vision.options.use-cdn.anonymous':
    'ಈ studio ನಿಮ್ಮನ್ನು ಕುಕಿ ಮೂಲಕ ಸೈನ್ ಇನ್ ಮಾಡುತ್ತದೆ, ಅದನ್ನು API CDN ಎಂದಿಗೂ ಸ್ವೀಕರಿಸುವುದಿಲ್ಲ: ಅದು ಅನಾಮಧೇಯ ಭೇಟಿಗಾರರಿಗೆ ಉತ್ತರಿಸುವಂತೆ, ಸಾರ್ವಜನಿಕ dataset ತೋರಿಸುವುದನ್ನು ಮಾತ್ರ ಉತ್ತರಿಸುತ್ತದೆ.',
  /**
   * Why the API CDN is asked for but not used: the perspective is the one the perspective
   * select shows, such as "Global (drafts)"
   */
  'vision.options.use-cdn.blocked':
    'API CDN ಡ್ರಾಫ್ಟ್‌ಗಳನ್ನು ಅಥವಾ releases ಅನ್ನು ಒದಗಿಸುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ {{perspective}} perspective ಇರುವ ಪ್ರಶ್ನೆಗಳು API ಗೆ ಹೋಗುತ್ತವೆ. published ಅಥವಾ raw ಜೊತೆಗೆ ಅವು CDN ಬಳಸುತ್ತವೆ.',
  /** Heading of the notice shown while the perspective keeps queries off the API CDN */
  'vision.options.use-cdn.blocked.title': 'ಪ್ರಶ್ನೆಗಳು CDN ಗೆ ಅಲ್ಲ, API ಗೆ ಹೋಗುತ್ತವೆ',
  /** Description of the API CDN switch, in its info tooltip */
  'vision.options.use-cdn.description':
    '@sanity/client ನ useCdn: true ನಂತೆ, published ಮತ್ತು raw perspectives ಜೊತೆಗೆ ಪ್ರಶ್ನೆಯನ್ನು API CDN ಗೆ ಕಳುಹಿಸುತ್ತದೆ: ಡ್ರಾಫ್ಟ್‌ಗಳು ಮತ್ತು releases ಯಾವಾಗಲೂ API ಗೆ ಹೋಗುತ್ತವೆ. ಇದರ ಉತ್ತರಗಳು ಒಂದು ನಿಮಿಷದವರೆಗೆ ಕ್ಯಾಶ್ ಆಗುತ್ತವೆ; ಉತ್ತರ ಕ್ಯಾಶ್‌ನಿಂದ ಬಂದಾಗ Response ಪ್ಯಾನೆಲ್ ತೋರಿಸುತ್ತದೆ.',
  /** The short line under the API CDN switch; the rest is in its tooltip */
  'vision.options.use-cdn.summary': 'published ಮತ್ತು raw ಗಾಗಿ ಕ್ಯಾಶ್ ಮಾಡಿದ ಉತ್ತರಗಳು',
  /** Button in the API CDN notice switching the tab to the published perspective */
  'vision.options.use-cdn.use-published': 'published perspective ಬಳಸಿ',
  /** Label of the variant field */
  'vision.options.variant-label': 'ವೇರಿಯಂಟ್',
  /** Under the variant menu's Auto option; the name is the navbar's variant */
  'vision.options.variant.auto.subtitle': 'studio ಅನ್ನು ಅನುಸರಿಸುತ್ತದೆ: {{name}}',
  /** Under the variant menu's Auto option while the navbar has no variant selected */
  'vision.options.variant.auto.subtitle-none': 'studio ಅನ್ನು ಅನುಸರಿಸುತ್ತದೆ, ಅದರಲ್ಲಿ ಯಾವುದೂ ಆಯ್ಕೆಯಾಗಿಲ್ಲ',
  /** Variant option sending no variant */
  'vision.options.variant.none': 'ಯಾವುದೂ ಇಲ್ಲ',
  /** Under the variant menu's None option */
  'vision.options.variant.none.subtitle': 'ವೇರಿಯಂಟ್ ಇಲ್ಲದ ಪ್ರಶ್ನೆಗಳು',
  /**
   * Accessible name of the chip in the request column's action bar while the tab queries another
   * dataset than the workspace; the chip shows a database icon and the dataset name
   */
  'vision.overrides.dataset.button': 'Dataset {{dataset}}',
  /** Tooltip of the dataset override chip */
  'vision.overrides.dataset.tooltip':
    'Dataset {{dataset}} ವರ್ಕ್‌ಸ್ಪೇಸ್ dataset {{workspaceDataset}} ಗಿಂತ ಭಿನ್ನವಾಗಿದೆ. Options ನಲ್ಲಿ ಬದಲಾಯಿಸಲು ಆಯ್ಕೆಮಾಡಿ.',
  /**
   * Accessible name of the chip in the request column's action bar while the tab's perspective
   * differs from the navbar's; the chip shows the perspective menu's icon and the perspective name
   */
  'vision.overrides.perspective.button': 'Perspective {{perspective}}',
  /** Tooltip of the perspective override chip; both names as the perspective select shows them */
  'vision.overrides.perspective.tooltip':
    'Perspective {{perspective}} ಜಾಗತಿಕ perspective {{globalPerspective}} ಗಿಂತ ಭಿನ್ನವಾಗಿದೆ. Options ನಲ್ಲಿ ಬದಲಾಯಿಸಲು ಆಯ್ಕೆಮಾಡಿ.',
  /** Chip in the request column's action bar while the tab sends no variant but the navbar has one */
  'vision.overrides.variant.button': 'ವೇರಿಯಂಟ್ ಇಲ್ಲ',
  /** Tooltip of the variant override chip */
  'vision.overrides.variant.tooltip':
    'ಪ್ರಶ್ನೆಗಳು ಯಾವುದೇ ವೇರಿಯಂಟ್ ಅನ್ನು ಕಳುಹಿಸುವುದಿಲ್ಲ, ಇದು ಜಾಗತಿಕ ವೇರಿಯಂಟ್ {{variant}} ಗಿಂತ ಭಿನ್ನವಾಗಿದೆ. Options ನಲ್ಲಿ ಬದಲಾಯಿಸಲು ಆಯ್ಕೆಮಾಡಿ.',
  /** Accessible label for collapsing a bottom panel */
  'vision.panel.collapse': 'ಪ್ಯಾನೆಲ್ ಕುಗ್ಗಿಸಿ',
  /** Label of the Delta tab in the response panel, which tests the query in delta mode */
  'vision.panel.delta': 'ಡೆಲ್ಟಾ',
  /** Accessible label for expanding a bottom panel */
  'vision.panel.expand': 'ಪ್ಯಾನೆಲ್ ವಿಸ್ತರಿಸಿ',
  /** Label of the "Explain" tab in the response panel: the query plan and an explanation */
  'vision.panel.explain': 'ವಿವರಿಸಿ',
  /** Label of the Functions tab in the request panel */
  'vision.panel.functions': 'ಫಂಕ್ಷನ್‌ಗಳು',
  /** Label of the "History" tab in the response panel */
  'vision.panel.history': 'ಇತಿಹಾಸ',
  /** Label of the "Lint" tab in the request panel, listing the query's lint findings */
  'vision.panel.lint': 'ಲಿಂಟ್',
  /** Label of the Lint tab when the query has findings. `count` is how many */
  'vision.panel.lint-count': 'Lint ({{count}})',
  /** Label of the Mutate tab in the response panel, which runs and applies mutations */
  'vision.panel.mutate': 'ಮ್ಯುಟೇಟ್',
  /** Label of the "Options" panel in the request column */
  'vision.panel.options': 'ಆಯ್ಕೆಗಳು',
  /** Label of the "Response" tab in the response panel */
  'vision.panel.response': 'ಪ್ರತಿಕ್ರಿಯೆ',
  /** Label of the "Content Source Map" tab in the response panel */
  'vision.panel.source-map': 'Content Source Map',
  /** Button adding an item to a list param in the params form */
  'vision.params-form.add-item': 'ಐಟಂ ಸೇರಿಸಿ',
  /** Placeholder of a params form field that takes any JSON value */
  'vision.params-form.any-placeholder': 'ಯಾವುದೇ JSON ಮೌಲ್ಯ; ಇತರ ಪಠ್ಯವನ್ನು ಸ್ಟ್ರಿಂಗ್ ಆಗಿ ಕಳುಹಿಸಲಾಗುತ್ತದೆ',
  /** Accessible label of the button setting a param the query treats as optional to null */
  'vision.params-form.clear': '${{name}} ಅನ್ನು null ಗೆ ಹೊಂದಿಸಿ',
  /** Accessible label of the info icon showing a params form field's type and usages */
  'vision.params-form.details': '${{name}} ಬಗ್ಗೆ',
  /** Shown in the params form when the query uses no params */
  'vision.params-form.empty':
    'ಕ್ವೆರಿ ಯಾವುದೇ ಪ್ಯಾರಾಮ್‌ಗಳನ್ನು ಬಳಸುವುದಿಲ್ಲ. ಅದರಲ್ಲಿರುವ ಪ್ರತಿ $name ಗೆ ಇಲ್ಲಿ ಒಂದು ಕ್ಷೇತ್ರ ಸಿಗುತ್ತದೆ.',
  /** Shown in the params form while the params JSON cannot be parsed */
  'vision.params-form.invalid-json':
    'ಪ್ಯಾರಾಮ್‌ಗಳು ಮಾನ್ಯ JSON ಅಲ್ಲ. ಇಲ್ಲಿ ಸಂಪಾದಿಸಲು JSON ವೀಕ್ಷಣೆಯಲ್ಲಿ ಅವುಗಳನ್ನು ಸರಿಪಡಿಸಿ.',
  /** A boolean param's value is not true or false; it is sent anyway */
  'vision.params-form.invalid.boolean': 'true ಅಥವಾ false ಅಲ್ಲ; {{value}} ಆಗಿ ಕಳುಹಿಸಲಾಗಿದೆ',
  /** A document type param's value is not a document type of the workspace; it is sent anyway */
  'vision.params-form.invalid.document-type': 'ಈ ವರ್ಕ್‌ಸ್ಪೇಸ್‌ನ ಡಾಕ್ಯುಮೆಂಟ್ ಪ್ರಕಾರವಲ್ಲ; ಹೇಗಿದ್ದರೂ ಕಳುಹಿಸಲಾಗಿದೆ',
  /** A whole number param (a slice bound, a count, a field of whole numbers) holds a fraction */
  'vision.params-form.invalid.integer': 'ಪೂರ್ಣಾಂಕವಲ್ಲ; ಹೇಗಿದ್ದರೂ ಕಳುಹಿಸಲಾಗಿದೆ',
  /** A list param's value is not a list; it is sent anyway */
  'vision.params-form.invalid.list': 'ಪಟ್ಟಿಯಲ್ಲ; {{value}} ಆಗಿ ಕಳುಹಿಸಲಾಗಿದೆ',
  /** A number param's value is above the largest value the query or the schema takes */
  'vision.params-form.invalid.max': '{{max}} ಕ್ಕಿಂತ ಹೆಚ್ಚು; ಹೇಗಿದ್ದರೂ ಕಳುಹಿಸಲಾಗಿದೆ',
  /** A number param's value is below the smallest value the query or the schema takes */
  'vision.params-form.invalid.min': '{{min}} ಕ್ಕಿಂತ ಕಡಿಮೆ; ಹೇಗಿದ್ದರೂ ಕಳುಹಿಸಲಾಗಿದೆ',
  /** A number param's value is not a number; it is sent anyway */
  'vision.params-form.invalid.number': 'ಸಂಖ್ಯೆಯಲ್ಲ; ಪಠ್ಯವಾಗಿ ಕಳುಹಿಸಲಾಗಿದೆ',
  /** A param's value is not one of the values the schema allows; it is sent anyway */
  'vision.params-form.invalid.option': 'ತಿಳಿದಿರುವ ಮೌಲ್ಯಗಳಲ್ಲಿ ಒಂದಲ್ಲ; ಹೇಗಿದ್ದರೂ ಕಳುಹಿಸಲಾಗಿದೆ',
  /** A text param's value is not text; it is sent anyway */
  'vision.params-form.invalid.string': 'ಪಠ್ಯವಲ್ಲ; {{value}} ಆಗಿ ಕಳುಹಿಸಲಾಗಿದೆ',
  /** Accessible label of an item input of a list param in the params form */
  'vision.params-form.item-label': '${{name}}, ಐಟಂ {{index}}',
  /** Placeholder of an item input of a list param in the params form */
  'vision.params-form.item-placeholder': 'ಐಟಂ',
  /**
   * Shown under a list param in the Form view when it has more items than the form renders.
   * Switch to the JSON view to edit the rest.
   */
  'vision.params-form.list-truncated':
    'ಒಟ್ಟು ಐಟಂಗಳು: {{count}}, ಅವುಗಳಲ್ಲಿ ಮೊದಲ {{shown}} ಅನ್ನು ತೋರಿಸಲಾಗುತ್ತಿದೆ. ಉಳಿದವುಗಳನ್ನು ಎಡಿಟ್ ಮಾಡಲು JSON ಗೆ ಬದಲಿಸಿ.',
  /** Shown in the params form when the workspace schema could not be read */
  'vision.params-form.no-schema': 'ಪ್ರಕಾರಗಳು ಕ್ವೆರಿಯಿಂದ ಮಾತ್ರ ಬರುತ್ತವೆ: ವರ್ಕ್‌ಸ್ಪೇಸ್ ಸ್ಕೀಮಾವನ್ನು ಓದಲಾಗಲಿಲ್ಲ.',
  /** Shown in the params form while the params JSON is valid but not an object, such as a list; fields would replace it */
  'vision.params-form.not-an-object':
    'ಪ್ಯಾರಾಮ್‌ಗಳು JSON ಆಬ್ಜೆಕ್ಟ್ ಅಲ್ಲ, ಆದ್ದರಿಂದ ಅವುಗಳನ್ನು {} ಆಗಿ ಕಳುಹಿಸಲಾಗುತ್ತದೆ. ಇಲ್ಲಿ ಸಂಪಾದಿಸಲು JSON ವೀಕ್ಷಣೆಯಲ್ಲಿ ಅವುಗಳನ್ನು ಆಬ್ಜೆಕ್ಟ್ ಆಗಿ ಬದಲಾಯಿಸಿ.',
  /** Placeholder of a params form field without a value, and the state of an unset boolean */
  'vision.params-form.not-set': 'ಹೊಂದಿಸಿಲ್ಲ',
  /** Placeholder of a params form field whose param is null; typing sends text instead */
  'vision.params-form.null': 'null',
  /** Accessible label of the preview of an object param, which opens a dialog to edit its keys */
  'vision.params-form.object.edit': '{{name}} ಸಂಪಾದಿಸಿ',
  /** In the dialog of an object param whose keys are neither read by the query nor set */
  'vision.params-form.object.empty':
    'ಕ್ವೆರಿ ಈ ಪ್ಯಾರಾಮ್‌ನ ಯಾವುದೇ ಕೀಗಳನ್ನು ಓದುವುದಿಲ್ಲ. ಕೆಲವನ್ನು ಸೇರಿಸಲು ಪ್ಯಾರಾಮ್ಸ್ JSON ಬಳಸಿ.',
  /** Button removing a param the query does not use from the params */
  'vision.params-form.remove': 'ತೆಗೆದುಹಾಕಿ',
  /** Button removing every param the query does not use from the params */
  'vision.params-form.remove-all': 'ಎಲ್ಲವನ್ನೂ ತೆಗೆದುಹಾಕಿ',
  /** Accessible label of the button removing an item from a list param */
  'vision.params-form.remove-item': 'ಐಟಂ ತೆಗೆದುಹಾಕಿ',
  /** Tooltip of the alert icon of a params form field whose param has no value */
  'vision.params-form.required': 'ಈ ಪ್ಯಾರಾಮ್‌ಗೆ ಮೌಲ್ಯ ಸಿಗುವವರೆಗೆ ಕ್ವೆರಿ ವಿಫಲವಾಗುತ್ತದೆ',
  /** Shown in the params form when the query does not parse */
  'vision.params-form.syntax-error':
    'ಕ್ವೆರಿಯನ್ನು ಪಾರ್ಸ್ ಮಾಡಲಾಗುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ ಅದರ ಪ್ಯಾರಾಮ್‌ಗಳನ್ನು ಪ್ರಕಾರಗಳಿಲ್ಲದೆ ಪಟ್ಟಿ ಮಾಡಲಾಗಿದೆ.',
  /** In the details tooltip of a params form field: the type of value the query expects */
  'vision.params-form.type-detail': 'ಪ್ರಕಾರ: {{type}}',
  /** Type hint of a params form field: any JSON value */
  'vision.params-form.type.any': 'ಯಾವುದೇ JSON ಮೌಲ್ಯ',
  /** Type hint of a params form field: true or false */
  'vision.params-form.type.boolean': 'true ಅಥವಾ false',
  /** Type hint of a params form field: an ISO 8601 date and time */
  'vision.params-form.type.datetime': 'ದಿನಾಂಕ ಮತ್ತು ಸಮಯ (ISO 8601)',
  /** Type hint of a params form field: a document ID */
  'vision.params-form.type.document-id': 'ಡಾಕ್ಯುಮೆಂಟ್ ID',
  /** Type hint of a params form field: one of the workspace's document types */
  'vision.params-form.type.document-type': 'ಡಾಕ್ಯುಮೆಂಟ್ ಪ್ರಕಾರ',
  /** Type hint of a params form field: a whole number */
  'vision.params-form.type.integer': 'ಪೂರ್ಣಾಂಕ',
  /** Type hint of a params form field: a list of values */
  'vision.params-form.type.list': 'ಪಟ್ಟಿ, ಪ್ರತಿಯೊಂದೂ {{type}}',
  /** Type hint of a params form field: a number with a largest value */
  'vision.params-form.type.max': '{{type}}, ಗರಿಷ್ಠ {{max}}',
  /** Type hint of a params form field: a number with a smallest value */
  'vision.params-form.type.min': '{{type}}, ಕನಿಷ್ಠ {{min}}',
  /** Type hint of a params form field: a number */
  'vision.params-form.type.number': 'ಸಂಖ್ಯೆ',
  /** Type hint of a params form field: an object whose keys the query reads */
  'vision.params-form.type.object': 'ಆಬ್ಜೆಕ್ಟ್',
  /** Type hint of a params form field: one of the values the schema allows */
  'vision.params-form.type.options': '{{type}}, ಅನುಮತಿಸಲಾದ ಮೌಲ್ಯಗಳಲ್ಲಿ ಒಂದು (ಒಟ್ಟು: {{count}})',
  /** Type hint of a params form field: a number between a smallest and a largest value */
  'vision.params-form.type.range': '{{type}}, {{min}} ರಿಂದ {{max}} ವರೆಗೆ',
  /** Type hint of a params form field: text */
  'vision.params-form.type.string': 'ಪಠ್ಯ',
  /** Accessible label of the info icon by the unused params heading, about where types come from */
  'vision.params-form.types-details': 'ಪ್ಯಾರಾಮ್ ಪ್ರಕಾರಗಳ ಬಗ್ಗೆ',
  /** Heading of the params the query does not use, listed in the params form */
  'vision.params-form.unused': 'ಕ್ವೆರಿಯಿಂದ ಬಳಸಲಾಗಿಲ್ಲ',
  /** Before the expressions that use a param, in the params form */
  'vision.params-form.used-in': 'ಇಲ್ಲಿ ಬಳಸಲಾಗಿದೆ',
  /** Accessible label of the `…` menu next to the params view tabs */
  'vision.params.actions': 'ಪ್ಯಾರಾಮ್ಸ್ ಕ್ರಿಯೆಗಳು',
  /** Accessible label of the button next to the params view tabs that copies the params */
  'vision.params.copy': 'ಪ್ಯಾರಾಮ್ಸ್ ನಕಲಿಸಿ',
  /** Accessible name of the params JSON editor */
  'vision.params.editor': 'ಕ್ವೆರಿ ಪ್ಯಾರಾಮ್ಸ್, JSON',
  /** Menu item in the params `…` menu exporting TypeScript types for the params */
  'vision.params.export-typescript': 'TypeScript ರಫ್ತು ಮಾಡಿ…',
  /** Tooltip of the params export menu items when the query uses no params */
  'vision.params.export-unavailable':
    'ಕ್ವೆರಿ ಯಾವುದೇ ಪ್ಯಾರಾಮ್ಸ್ ಬಳಸುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ ಪ್ರಕಾರಗಳನ್ನು ರಫ್ತು ಮಾಡಲು ಏನೂ ಇಲ್ಲ',
  /** Menu item in the params `…` menu exporting a Zod schema for the params */
  'vision.params.export-zod': 'Zod ರಫ್ತು ಮಾಡಿ…',
  /** Note at the top of the dialog exporting types for the params */
  'vision.params.export.source':
    'ಕ್ವೆರಿ ಪ್ರತಿ ಪ್ಯಾರಾಮ್ ಅನ್ನು ಹೇಗೆ ಬಳಸುತ್ತದೆ ಎಂಬುದರಿಂದ, ವರ್ಕ್‌ಸ್ಪೇಸ್ ಸ್ಕೀಮಾ ವಿರುದ್ಧ, ಪ್ಯಾರಾಮ್ಸ್ ಫಾರ್ಮ್ ಅವುಗಳನ್ನು ಟೈಪ್ ಮಾಡುವ ರೀತಿಯಲ್ಲೇ ಊಹಿಸಲಾಗಿದೆ.',
  /** Shown in the params export dialog when the workspace schema could not be read */
  'vision.params.export.source-no-schema':
    'ಕ್ವೆರಿ ಪ್ರತಿ ಪ್ಯಾರಾಮ್ ಅನ್ನು ಹೇಗೆ ಬಳಸುತ್ತದೆ ಎಂಬುದರಿಂದ ಊಹಿಸಲಾಗಿದೆ. ವರ್ಕ್‌ಸ್ಪೇಸ್ ಸ್ಕೀಮಾವನ್ನು ಓದಲಾಗಲಿಲ್ಲ, ಆದ್ದರಿಂದ ಫೀಲ್ಡ್‌ಗಳೊಂದಿಗೆ ಹೋಲಿಸಿದ ಪ್ಯಾರಾಮ್ಸ್ ಅನ್ನು ಕ್ವೆರಿ ತಿಳಿಸುವಷ್ಟರ ಮಟ್ಟಿಗೆ ಮಾತ್ರ ಟೈಪ್ ಮಾಡಲಾಗಿದೆ.',
  /** Caution in the params export dialog when the query does not parse */
  'vision.params.export.syntax-error':
    'ಕ್ವೆರಿ ಪಾರ್ಸ್ ಆಗುತ್ತಿಲ್ಲ, ಆದ್ದರಿಂದ ಅದು ಆಗುವವರೆಗೆ ಅದರ ಪ್ಯಾರಾಮ್ಸ್ ಅನ್ನು unknown ಎಂದು ಟೈಪ್ ಮಾಡಲಾಗಿದೆ.',
  /** Title of the dialog exporting TypeScript types for the params */
  'vision.params.export.title-typescript': 'ಪ್ಯಾರಾಮ್ಸ್ ಅನ್ನು TypeScript ಆಗಿ ರಫ್ತು ಮಾಡಿ',
  /** Title of the dialog exporting a Zod schema for the params */
  'vision.params.export.title-zod': 'ಪ್ಯಾರಾಮ್ಸ್ ಅನ್ನು Zod ಆಗಿ ರಫ್ತು ಮಾಡಿ',
  /** Accessible label of the button next to the params view menu that reformats the params JSON */
  'vision.params.format': 'ಪ್ಯಾರಾಮ್ಸ್ ಫಾರ್ಮ್ಯಾಟ್ ಮಾಡಿ',
  /** Accessible label of the params view dropdown, with the view it shows such as JSON */
  'vision.params.view.button': 'ಪ್ಯಾರಾಮ್ಸ್ ಅನ್ನು ಹೀಗೆ ಸಂಪಾದಿಸಿ: {{view}}',
  /** Menu item editing the params as a form inferred from the query */
  'vision.params.view.form': 'ಫಾರ್ಮ್',
  /** Menu item editing the params as JSON */
  'vision.params.view.json': 'JSON',
  /** Accessible label of the menu switching how the params are edited */
  'vision.params.view.label': 'ಪ್ಯಾರಾಮ್ಸ್ ಅನ್ನು ಹೀಗೆ ಸಂಪಾದಿಸಿ',
  /** Toast shown after a query URL was pasted and loaded into the tab */
  'vision.paste.parsed': 'ಅಂಟಿಸಿದ URL ನಿಂದ ಕ್ವೆರಿಯನ್ನು ಲೋಡ್ ಮಾಡಲಾಗಿದೆ',
  /** Toast shown after a curl command for a query was pasted and loaded into the tab */
  'vision.paste.parsed-curl': 'ಅಂಟಿಸಿದ cURL ಕಮಾಂಡ್‌ನಿಂದ ಕ್ವೆರಿಯನ್ನು ಲೋಡ್ ಮಾಡಲಾಗಿದೆ',
  /** Toast shown when a pasted URL used a content variant the tab does not send */
  'vision.paste.unavailable-variant':
    'ಅಂಟಿಸಿದ URL "{{variant}}" ವೇರಿಯಂಟ್ ಅನ್ನು ಬಳಸಿದೆ; ಅದರೊಂದಿಗೆ ಕ್ವೆರಿಯನ್ನು ಚಲಾಯಿಸಲು ನ್ಯಾವ್‌ಬಾರ್‌ನಲ್ಲಿ ಅದನ್ನು ಆಯ್ಕೆಮಾಡಿ.',
  /** Toast shown when the dataset of a pasted URL is not available here */
  'vision.paste.unknown-dataset':
    'ಅಂಟಿಸಿದ URL ನಲ್ಲಿರುವ dataset "{{dataset}}" ಇಲ್ಲಿ ಲಭ್ಯವಿಲ್ಲ, ಪ್ರಸ್ತುತದ್ದನ್ನೇ ಇರಿಸಲಾಗಿದೆ.',
  /** Toast shown when the perspective of a pasted URL cannot be used */
  'vision.paste.unsupported-perspective':
    'ಅಂಟಿಸಿದ URL ನಲ್ಲಿರುವ perspective ಅನ್ನು ಇಲ್ಲಿ ಬೆಂಬಲಿಸಲಾಗುವುದಿಲ್ಲ, ಪ್ರಸ್ತುತದ್ದನ್ನೇ ಉಳಿಸಿಕೊಳ್ಳಲಾಗುತ್ತಿದೆ.',
  /** Toast shown when a pasted URL used a content variant, but this workspace has variants switched off */
  'vision.paste.variants-disabled':
    'ಅಂಟಿಸಿದ URL "{{variant}}" ವೇರಿಯಂಟ್ ಅನ್ನು ಬಳಸಿದೆ; ಈ ವರ್ಕ್‌ಸ್ಪೇಸ್‌ನಲ್ಲಿ ವೇರಿಯಂಟ್‌ಗಳನ್ನು ಆಫ್ ಮಾಡಲಾಗಿದೆ, ಆದ್ದರಿಂದ ಕ್ವೆರಿ ಅದಿಲ್ಲದೆ ಚಲಿಸುತ್ತದೆ.',
  /** Accessible label for the query actions menu */
  'vision.query.actions': 'ಕ್ವೆರಿ ಕ್ರಿಯೆಗಳು',
  /** Tooltip when automatic refetching is not available for the API version */
  'vision.query.auto-refetch.unsupported':
    'ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಮರುಪಡೆಯಲು API ಆವೃತ್ತಿ v2021-03-25 ಅಥವಾ ನಂತರದ್ದು ಬೇಕು.',
  /** Accessible label of the button in the query editor's corner that copies the query */
  'vision.query.copy': 'ಕ್ವೆರಿ ನಕಲಿಸಿ',
  /** Accessible name of the query editor */
  'vision.query.editor': 'GROQ ಕ್ವೆರಿ',
  /** Menu item opening the export query dialog */
  'vision.query.export': 'ಕ್ವೆರಿ ರಫ್ತು ಮಾಡಿ…',
  /** Accessible label of the button in the query editor's corner that reformats the query */
  'vision.query.format': 'ಕ್ವೆರಿ ಫಾರ್ಮ್ಯಾಟ್ ಮಾಡಿ',
  /** Toast shown when the query could not be reformatted */
  'vision.query.prettify.failed': 'ಕ್ವೆರಿಯನ್ನು ಫಾರ್ಮ್ಯಾಟ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ',
  /** The Fetch button while a fetch is running, stopping it; paired with Stop live */
  'vision.query.stop': 'ನಿಲ್ಲಿಸಿ',
  /** Tooltip and accessible label of the Stop button, which stops the running fetch only */
  'vision.query.stop.description': 'ಪಡೆಯುವುದನ್ನು ನಿಲ್ಲಿಸಿ',
  /**
   * Button next to Fetch in the classic tool that switches to the redesigned one
   * @deprecated no longer in use
   */
  'vision.redesign.try': 'ಹೊಸ ವಿನ್ಯಾಸವನ್ನು ಪ್ರಯತ್ನಿಸಿ',
  /**
   * Tooltip of the button next to Fetch in the classic tool that switches to the redesign
   * @deprecated no longer in use
   */
  'vision.redesign.try.description':
    'ಮರುವಿನ್ಯಾಸಗೊಂಡ Vision (ಬೀಟಾ) ಗೆ ಬದಲಿಸಿ. ಅದರ ಸೈಡ್‌ಬಾರ್‌ನಿಂದ ಯಾವಾಗ ಬೇಕಾದರೂ ಹಿಂತಿರುಗಬಹುದು.',
  /** Empty state of the response panel before anything was fetched */
  'vision.response.empty': 'ಇನ್ನೂ ಏನನ್ನೂ ಪಡೆದಿಲ್ಲ',
  /** Label for the payload size in the response tab */
  'vision.response.payload-size': 'ಪೇಲೋಡ್ ಗಾತ್ರ',
  /** Label for the sync tags in the response tab */
  'vision.response.sync-tags': 'ಸಿಂಕ್ ಟ್ಯಾಗ್‌ಗಳು',
  /** Shown when the response carried no sync tags */
  'vision.response.sync-tags.none': 'ಪ್ರತಿಕ್ರಿಯೆಯಲ್ಲಿ ಸಿಂಕ್ ಟ್ಯಾಗ್‌ಗಳಿಲ್ಲ',
  /** Tooltip of a sync tag that stands for the whole of another dataset, read through a cross-dataset reference */
  'vision.response.sync-tags.other-dataset':
    'ಈ ಟ್ಯಾಗ್ ಕ್ರಾಸ್-dataset ರೆಫರೆನ್ಸ್ ಮೂಲಕ ಓದಿದ “{{dataset}}” dataset ಸಂಪೂರ್ಣವನ್ನು ಒಳಗೊಂಡಿದೆ. Sanity Live ಅಥವಾ ಲೈವ್ ಫೆಚ್ ಬಳಸಿದರೆ, ಆ dataset ನಲ್ಲಿನ ಯಾವುದೇ ಬದಲಾವಣೆ ಮರುಪಡೆಯುವಿಕೆಯನ್ನು ಪ್ರಚೋದಿಸುತ್ತದೆ.',
  /** Under the sync tags when some of them stand for nothing the lookup could find */
  'vision.response.sync-tags.partly-resolved':
    'ಒಟ್ಟು {{total}} ಸಿಂಕ್ ಟ್ಯಾಗ್‌ಗಳಲ್ಲಿ {{count}} ಅನ್ನು ಪರಿಹರಿಸಲಾಗಲಿಲ್ಲ, ಅವುಗಳನ್ನು ಬಂದ ರೂಪದಲ್ಲಿಯೇ ತೋರಿಸಲಾಗಿದೆ.',
  /** Under the sync tags when looking up what they stand for failed */
  'vision.response.sync-tags.resolve-failed': 'ಸಿಂಕ್ ಟ್ಯಾಗ್‌ಗಳನ್ನು ಪರಿಹರಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ: {{message}}',
  /** Under the sync tags while the lookup of what they stand for is running */
  'vision.response.sync-tags.resolving': 'ಸಿಂಕ್ ಟ್ಯಾಗ್‌ಗಳನ್ನು ಪರಿಹರಿಸಲಾಗುತ್ತಿದೆ…',
  /** Tooltip of the Sync tags label while it shows what the tags stand for */
  'vision.response.sync-tags.show-raw': 'ಸಿಂಕ್ ಟ್ಯಾಗ್‌ಗಳನ್ನು ಬಂದಂತೆಯೇ ತೋರಿಸಿ',
  /** Tooltip of the Sync tags label while it shows the tags as they came */
  'vision.response.sync-tags.show-resolved': 'ಸಿಂಕ್ ಟ್ಯಾಗ್‌ಗಳು ಏನನ್ನು ಸೂಚಿಸುತ್ತವೆ ಎಂದು ತೋರಿಸಿ',
  /** Tooltip of a sync tag the lookup could not resolve */
  'vision.response.sync-tags.unresolved':
    'ಪರಿಹರಿಸಲಾಗಿಲ್ಲ: ಕ್ವೆರಿ ಹೋಲಿಸುವ ಅಥವಾ ಓದುವ ಯಾವುದೇ ಪ್ರಕಾರ, ಸ್ಲಗ್, ಡಾಕ್ಯುಮೆಂಟ್ ಅಥವಾ dataset ಈ ಟ್ಯಾಗ್‌ನೊಂದಿಗೆ ಲುಕಪ್‌ನ {{budget}} ಪ್ರೋಬ್‌ಗಳೊಳಗೆ ಉತ್ತರಿಸಲಿಲ್ಲ.',
  /** Tooltip of the sync tag that stands for the whole dataset, the `*` or `ALL` tag */
  'vision.response.sync-tags.wildcard':
    'ಈ ಟ್ಯಾಗ್ ಸಂಪೂರ್ಣ dataset ಅನ್ನು ಒಳಗೊಂಡಿದೆ. Sanity Live ಅಥವಾ ಲೈವ್ ಫೆಚ್ ಬಳಸಿದರೆ, dataset ನಲ್ಲಿನ ಯಾವುದೇ ಬದಲಾವಣೆ ಮರುಪಡೆಯುವಿಕೆಯನ್ನು ಪ್ರಚೋದಿಸುತ್ತದೆ.',
  /** Under the query URL when the request went out as a POST body rather than that URL */
  'vision.response.url.sent-as-post':
    'POST ಬಾಡಿಯಾಗಿ ಕಳುಹಿಸಲಾಗಿದೆ: ಕ್ವೆರಿ ಮತ್ತು ಪ್ಯಾರಾಮ್‌ಗಳು URL ಗೆ ತುಂಬಾ ಉದ್ದವಾಗಿವೆ, ಆದ್ದರಿಂದ @sanity/client ಅವುಗಳನ್ನು JSON ಆಗಿ ಕಳುಹಿಸಿದೆ. ಈ URL ಅನ್ನು Vision ಗೆ ಅಂಟಿಸಿದರೂ ಕ್ವೆರಿ ಲೋಡ್ ಆಗುತ್ತದೆ.',
  /** Toast shown after the whole result was copied from the result tree or graph */
  'vision.result.copied': 'ಫಲಿತಾಂಶವನ್ನು ಕ್ಲಿಪ್‌ಬೋರ್ಡ್‌ಗೆ ನಕಲಿಸಲಾಗಿದೆ',
  /** Toast shown after a value in the result was copied, with its path such as [0].author.name */
  'vision.result.copied-value': '{{path}} ನಕಲಿಸಲಾಗಿದೆ',
  /**
   * Button in the result's action bar copying the result as JSON
   * @deprecated no longer in use
   */
  'vision.result.copy': 'ಫಲಿತಾಂಶವನ್ನು ನಕಲಿಸಿ',
  /** Button next to each property in the result tree, copying its value */
  'vision.result.copy-value': 'ಮೌಲ್ಯವನ್ನು ನಕಲಿಸಿ',
  /** Toast confirming the document list copied a document's ID */
  'vision.result.documents.copied-id': '{{id}} ನಕಲಿಸಲಾಗಿದೆ',
  /** Button on a row of the document list copying the document's ID */
  'vision.result.documents.copy-id': 'ID ನಕಲಿಸಿ',
  /** Empty state of a document list whose result lists no documents */
  'vision.result.documents.empty': 'ಫಲಿತಾಂಶದಲ್ಲಿ ಯಾವುದೇ ಡಾಕ್ಯುಮೆಂಟ್‌ಗಳಿಲ್ಲ',
  /** Button in the document list that has Agent Actions change the query for the list to show it */
  'vision.result.documents.fit': 'AI ಮೂಲಕ ಕ್ವೆರಿಯನ್ನು ಅಪ್‌ಡೇಟ್ ಮಾಡಿ',
  /** Shown beside the button over a list whose rows lack attributes the list shows, which it names */
  'vision.result.documents.fit.description':
    'ಈ ಸಾಲುಗಳಲ್ಲಿ {{fields}} ಇಲ್ಲ. Agent Actions ಅವುಗಳನ್ನು ಕ್ವೆರಿಗೆ ಸೇರಿಸಬಹುದು, ಅದರ ಫಿಲ್ಟರ್ ಮತ್ತು ಕಾಮೆಂಟ್‌ಗಳನ್ನು ಉಳಿಸಿಕೊಂಡು; ಪ್ರತಿ ಪ್ರಯತ್ನವು ಒಂದು AI ಕ್ರೆಡಿಟ್ ಬಳಸುತ್ತದೆ.',
  /** Shown under the expected shape when the result is not a document list */
  'vision.result.documents.fit.description-invalid':
    'Agent Actions ಕ್ವೆರಿಯನ್ನು ಡಾಕ್ಯುಮೆಂಟ್‌ಗಳನ್ನು ಪಟ್ಟಿ ಮಾಡುವಂತೆ ಬದಲಾಯಿಸಬಹುದು, ಅದರ ಫಿಲ್ಟರ್ ಮತ್ತು ಕಾಮೆಂಟ್‌ಗಳನ್ನು ಉಳಿಸಿಕೊಂಡು; ಪ್ರತಿ ಪ್ರಯತ್ನವು ಒಂದು AI ಕ್ರೆಡಿಟ್ ಬಳಸುತ್ತದೆ.',
  /** Shown when the query could not be changed for the document list, above the reason */
  'vision.result.documents.fit.failed': 'ಕ್ವೆರಿಯನ್ನು ಅಪ್‌ಡೇಟ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ',
  /** Shown while the first attempt at the query for the document list is written */
  'vision.result.documents.fit.progress': 'ಪಟ್ಟಿಗಾಗಿ ಕ್ವೆರಿಯನ್ನು ಅಪ್‌ಡೇಟ್ ಮಾಡಲಾಗುತ್ತಿದೆ…',
  /** Shown when some items of the result have no _id, with how many and how many items there are */
  'vision.result.documents.invalid.missing-id':
    'ಒಟ್ಟು {{total}} ಐಟಂಗಳಲ್ಲಿ {{count}} ಐಟಂಗಳಿಗೆ _id ಇಲ್ಲ, ಆದ್ದರಿಂದ ಡಾಕ್ಯುಮೆಂಟ್‌ಗಳಲ್ಲಿ ಅವುಗಳನ್ನು ಪಟ್ಟಿ ಮಾಡಲು ಸಾಧ್ಯವಿಲ್ಲ. _id ಅಗತ್ಯವಿದೆ. _type, title, subtitle ಮತ್ತು media ಐಚ್ಛಿಕ. ನಿರೀಕ್ಷಿತ ಆಕಾರ:',
  /** Shown when the result is not an array, so Documents cannot list it */
  'vision.result.documents.invalid.not-array':
    'ಈ ಫಲಿತಾಂಶ ಅರೇ ಅಲ್ಲ, ಆದ್ದರಿಂದ Documents ಇದನ್ನು ಪಟ್ಟಿ ಮಾಡಲು ಸಾಧ್ಯವಿಲ್ಲ. _id ಅಗತ್ಯವಿದೆ. _type, title, subtitle ಮತ್ತು media ಐಚ್ಛಿಕ. ನಿರೀಕ್ಷಿತ ರೂಪ:',
  /** Button on a row of the document list opening the document in a new browser tab */
  'vision.result.documents.open-new-tab': 'ಹೊಸ ಟ್ಯಾಬ್‌ನಲ್ಲಿ ತೆರೆಯಿರಿ',
  /** Tooltip and accessible label of the button after an `_id` or `_ref` in the result tree, opening that document */
  'vision.result.edit-document': 'ಡಾಕ್ಯುಮೆಂಟ್ ಸಂಪಾದಿಸಿ',
  /** Accessible name of the read-only editor showing the result as JSON */
  'vision.result.editor': 'ಫಲಿತಾಂಶ, JSON',
  /** Empty state of the result view */
  'vision.result.empty': 'ಫಲಿತಾಂಶವನ್ನು ಇಲ್ಲಿ ನೋಡಲು ಕ್ವೆರಿಯನ್ನು ರನ್ ಮಾಡಿ',
  /** Menu item saving the result as a CSV file */
  'vision.result.export-csv': 'CSV ಆಗಿ ಉಳಿಸಿ…',
  /** Menu item saving the result as a JSON file */
  'vision.result.export-json': 'JSON ಆಗಿ ಉಳಿಸಿ…',
  /** Menu item opening the TypeScript export dialog */
  'vision.result.export-typescript': 'TypeScript ರಫ್ತು ಮಾಡಿ…',
  /** Menu item opening the Zod export dialog */
  'vision.result.export-zod': 'Zod ರಫ್ತು ಮಾಡಿ…',
  /** Button on a graph node hiding the objects and arrays it holds */
  'vision.result.graph.collapse': 'ಅದರಲ್ಲಿರುವುದನ್ನು ಮರೆಮಾಡಿ',
  /** Button on a collapsed graph node showing the objects and arrays it holds again */
  'vision.result.graph.expand': 'ಇದರಲ್ಲಿರುವ ಆಬ್ಜೆಕ್ಟ್‌ಗಳು ಮತ್ತು ಅರೇಗಳನ್ನು ತೋರಿಸಿ ({{count}})',
  /** Button fitting the whole graph in view */
  'vision.result.graph.fit': 'ವೀಕ್ಷಣೆಗೆ ಹೊಂದಿಸಿ',
  /** Accessible label of the graph, saying how to move around in it */
  'vision.result.graph.label':
    'ಫಲಿತಾಂಶ ಗ್ರಾಫ್: ಚಲಿಸಲು ಡ್ರ್ಯಾಗ್ ಮಾಡಿ, ಜೂಮ್ ಮಾಡಲು ಸ್ಕ್ರಾಲ್ ಮಾಡಿ; ಫೋಕಸ್ ಇದ್ದಾಗ, ಬಾಣದ ಕೀಗಳು ಚಲಿಸುತ್ತವೆ, + ಮತ್ತು - ಜೂಮ್ ಮಾಡುತ್ತವೆ, 0 ಹೊಂದಿಸುತ್ತದೆ',
  /** Ends the note on a graph that leaves part of this result out */
  'vision.result.graph.left-out-hint': 'ಟ್ರೀ ಮತ್ತು JSON ವೀಕ್ಷಣೆಗಳು ಎಲ್ಲವನ್ನೂ ತೋರಿಸುತ್ತವೆ.',
  /** The last row of a graph node with more entries than it lists */
  'vision.result.graph.more': '… ಇನ್ನೂ {{count}}',
  /** Note on a graph of a result with more objects and arrays than it draws */
  'vision.result.graph.node-limit': 'ಮೊದಲ {{nodes}} ಆಬ್ಜೆಕ್ಟ್‌ಗಳು ಮತ್ತು ಅರೇಗಳನ್ನು ಮಾತ್ರ ಚಿತ್ರಿಸಲಾಗಿದೆ.',
  /**
   * Note on a graph whose objects or arrays have more entries than it lists; the nodes are the
   * ones in this result, each with its number of entries
   */
  'vision.result.graph.partial': '{{nodes}} ಗಾಗಿ ಮೊದಲ {{rows}} ಎಂಟ್ರಿಗಳನ್ನು ಮಾತ್ರ ಪಟ್ಟಿ ಮಾಡಲಾಗಿದೆ.',
  /** After the objects and arrays the note names, how many more list only their first entries */
  'vision.result.graph.partial.more': 'ಮತ್ತು ಇನ್ನೂ {{count}}',
  /** An object or array in the note, with how many entries it has (always more than listed) */
  'vision.result.graph.partial.node': '{{name}} ({{entries}} ಎಂಟ್ರಿಗಳು)',
  /** Title of the graph node of the result itself */
  'vision.result.graph.root': 'ಫಲಿತಾಂಶ',
  /** Button zooming into the graph */
  'vision.result.graph.zoom-in': 'ಜೂಮ್ ಇನ್',
  /** Button zooming out of the graph */
  'vision.result.graph.zoom-out': 'ಜೂಮ್ ಔಟ್',
  /** Tooltip and accessible label of the result header's menu of export and save options */
  'vision.result.more-actions': 'ಇನ್ನಷ್ಟು ಕ್ರಿಯೆಗಳು',
  /** Accessible label of the result view dropdown, with the view it shows such as JSON */
  'vision.result.view.button': 'ಫಲಿತಾಂಶ ವೀಕ್ಷಣೆ: {{view}}',
  /** View listing a result shaped `*[]{_id, _type, title?, subtitle?, media?}` as document previews */
  'vision.result.view.documents': 'ಡಾಕ್ಯುಮೆಂಟ್‌ಗಳು',
  /** View showing the result as a graph of its objects and arrays */
  'vision.result.view.graph': 'ಗ್ರಾಫ್',
  /** View showing the result as indented JSON text, to select and copy from */
  'vision.result.view.json': 'JSON',
  /** Accessible label of the menu that switches how the result shows */
  'vision.result.view.label': 'ಫಲಿತಾಂಶ ವೀಕ್ಷಣೆ',
  /** View showing the result as a tree to browse */
  'vision.result.view.tree': 'ಟ್ರೀ',
  /** Empty state of the Shared tabs and Restore tabs drawers when the search matches nothing */
  'vision.saved.empty-search': 'ನಿಮ್ಮ ಹುಡುಕಾಟಕ್ಕೆ ಹೊಂದುವ ಟ್ಯಾಬ್‌ಗಳಿಲ್ಲ',
  /** Toast shown when a shared link names an API version that does not exist */
  'vision.saved.link-invalid-api-version':
    'ಈ ಹಂಚಿದ ಲಿಂಕ್ ತೆರೆಯಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ: "{{apiVersion}}" ಮಾನ್ಯವಾದ API ಆವೃತ್ತಿ ಅಲ್ಲ.',
  /** Toast shown when a shared link has a parameter whose value is not valid JSON */
  'vision.saved.link-invalid-params':
    'ಈ ಹಂಚಿದ ಲಿಂಕ್ ತೆರೆಯಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ: "{{param}}" ಪ್ಯಾರಾಮೀಟರ್‌ನ ಮೌಲ್ಯ ಮಾನ್ಯವಾದ JSON ಅಲ್ಲ.',
  /** Toast shown when a shared link carries no query */
  'vision.saved.link-missing-query': 'ಈ ಹಂಚಿದ ಲಿಂಕ್ ತೆರೆಯಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ: ಇದರಲ್ಲಿ ಕ್ವೆರಿ ಇಲ್ಲ.',
  /** Toast shown when a shared link is not the URL of a Content Lake query */
  'vision.saved.link-not-a-query-url': 'ಈ ಹಂಚಿದ ಲಿಂಕ್ ತೆರೆಯಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ: ಇದು ಕ್ವೆರಿಯ URL ಅಲ್ಲ.',
  /** Menu item loading a shared tab into the active tab */
  'vision.saved.load-in-current-tab': 'ಪ್ರಸ್ತುತ ಟ್ಯಾಬ್‌ಗೆ ಲೋಡ್ ಮಾಡಿ',
  /** Menu item opening a shared tab in a new tab */
  'vision.saved.open-in-new-tab': 'ಹೊಸ ಟ್ಯಾಬ್‌ನಲ್ಲಿ ತೆರೆಯಿರಿ',
  /** Toast shown when saved queries were opened as tabs, which happens once in each browser */
  'vision.saved.opened-as-tabs': 'ಉಳಿಸಿದ ಕ್ವೆರಿಗಳನ್ನು ಟ್ಯಾಬ್‌ಗಳಾಗಿ ತೆರೆಯಲಾಗಿದೆ: {{count}}',
  /** Menu item renaming a shared tab */
  'vision.saved.rename': 'ಮರುಹೆಸರಿಸಿ',
  /** Toast shown when an opened shared tab used a content variant the tab does not send */
  'vision.saved.unavailable-variant':
    'ಈ ಹಂಚಿದ ಟ್ಯಾಬ್ "{{variant}}" ವೇರಿಯಂಟ್ ಬಳಸಿತ್ತು; ಅದರೊಂದಿಗೆ ಕ್ವೆರಿ ಚಲಾಯಿಸಲು ನ್ಯಾವ್‌ಬಾರ್‌ನಲ್ಲಿ ಅದನ್ನು ಆಯ್ಕೆಮಾಡಿ.',
  /** Toast shown when an opened shared tab names a dataset that is not available here */
  'vision.saved.unknown-dataset':
    'ಈ ಹಂಚಿದ ಟ್ಯಾಬ್‌ನ "{{dataset}}" dataset ಇಲ್ಲಿ ಲಭ್ಯವಿಲ್ಲ, ಪ್ರಸ್ತುತದ್ದನ್ನೇ ಉಳಿಸಿಕೊಳ್ಳಲಾಗುತ್ತಿದೆ.',
  /** Toast shown when an opened shared tab used a content variant, but this workspace has variants switched off */
  'vision.saved.variants-disabled':
    'ಈ ಹಂಚಿದ ಟ್ಯಾಬ್ "{{variant}}" ವೇರಿಯಂಟ್ ಬಳಸಿತ್ತು; ಈ ವರ್ಕ್‌ಸ್ಪೇಸ್‌ನಲ್ಲಿ ವೇರಿಯಂಟ್‌ಗಳನ್ನು ಆಫ್ ಮಾಡಲಾಗಿದೆ, ಆದ್ದರಿಂದ ಕ್ವೆರಿ ಅದಿಲ್ಲದೆ ಚಲಿಸುತ್ತದೆ.',
  /** Completion detail of a document type name without a title, in `_type == "…"` */
  'vision.schema.editor.document-type': 'ಡಾಕ್ಯುಮೆಂಟ್ ಪ್ರಕಾರ',
  /** Under a field's type in its completion info and hover: the schema types that declare it */
  'vision.schema.editor.field-of': '{{types}} ನ ಕ್ಷೇತ್ರ',
  /** Link at the end of an operator's hover documentation in the query editor */
  'vision.schema.editor.operator-reference': 'GROQ ಆಪರೇಟರ್‌ಗಳ ಉಲ್ಲೇಖ',
  /** Under a param's type in its hover, when the params give it no value yet */
  'vision.schema.editor.param-not-set':
    'ಪ್ಯಾರಾಮ್‌ಗಳಲ್ಲಿ ಇನ್ನೂ ಮೌಲ್ಯವಿಲ್ಲ; ಕ್ವೆರಿ ಅದನ್ನು ಹೇಗೆ ಬಳಸುತ್ತದೆ ಎಂಬುದರಿಂದ ನಿರೀಕ್ಷಿಸಲಾಗಿದೆ',
  /** Under a param's type in its hover: the type is its value in the params */
  'vision.schema.editor.param-value': 'ಪ್ಯಾರಾಮ್‌ಗಳಲ್ಲಿ ಇದರ ಮೌಲ್ಯ',
  /** Completion detail of the fields every document or reference has (`_id`, `_ref`) */
  'vision.schema.editor.system-field': 'ಸಿಸ್ಟಮ್ ಕ್ಷೇತ್ರ',
  /** Explains the settings that switch Vision's AI features off */
  'vision.settings.ai.description':
    'ಈ ವೈಶಿಷ್ಟ್ಯಗಳು Sanity Agent Actions ಬಳಸಿ ಬರೆಯುತ್ತವೆ ಮತ್ತು ನಿಮ್ಮ ಸಂಸ್ಥೆಯ AI ಕ್ರೆಡಿಟ್‌ಗಳನ್ನು ಬಳಸುತ್ತವೆ. ನಿಮಗೆ ಬೇಡವಾದವುಗಳನ್ನು ಆಫ್ ಮಾಡಿ; ಆಯ್ಕೆಯನ್ನು ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಉಳಿಸಲಾಗುತ್ತದೆ.',
  /** Switch in the settings for editing queries with Agent Actions */
  'vision.settings.ai.edit-query': 'ಕ್ವೆರಿಗಳನ್ನು ಎಡಿಟ್ ಮಾಡಿ',
  /** Description of the switch for editing queries with Agent Actions */
  'vision.settings.ai.edit-query.description': 'ನೀವು ವಿವರಿಸಿದಂತೆ ಎಡಿಟ್ ಕ್ವೆರಿಯನ್ನು ಬದಲಾಯಿಸುತ್ತದೆ.',
  /** Switch in the settings that turns every AI feature on or off */
  'vision.settings.ai.enabled': 'AI ವೈಶಿಷ್ಟ್ಯಗಳನ್ನು ಬಳಸಿ',
  /** Switch in the settings for explaining queries with Agent Actions */
  'vision.settings.ai.explain-query': 'ಕ್ವೆರಿಗಳನ್ನು ವಿವರಿಸಿ',
  /** Description of the switch for explaining queries with Agent Actions */
  'vision.settings.ai.explain-query.description':
    'Explain ಪ್ಯಾನೆಲ್‌ನಲ್ಲಿ ಇದನ್ನು ನನಗೆ ವಿವರಿಸಿ. ಕ್ವೆರಿ ಪ್ಲಾನ್ ಲಭ್ಯವಾಗಿಯೇ ಇರುತ್ತದೆ.',
  /** Switch in the settings for fixing lint problems with Agent Actions */
  'vision.settings.ai.fix-lint': 'ಲಿಂಟ್ ಸಮಸ್ಯೆಗಳನ್ನು ಸರಿಪಡಿಸಿ',
  /** Description of the switch for fixing lint problems with Agent Actions */
  'vision.settings.ai.fix-lint.description':
    'Lint ಪ್ಯಾನೆಲ್‌ನಲ್ಲಿ AI ಮೂಲಕ ಸರಿಪಡಿಸಿ ಲಿಂಟರ್ ಕಂಡುಹಿಡಿದ ಸಮಸ್ಯೆಗಳನ್ನು ಸರಿಪಡಿಸುತ್ತದೆ.',
  /** Switch in the settings for generating mutations with Agent Actions */
  'vision.settings.ai.generate-mutations': 'ಮ್ಯುಟೇಶನ್‌ಗಳನ್ನು ರಚಿಸಿ',
  /** Description of the switch for generating mutations with Agent Actions */
  'vision.settings.ai.generate-mutations.description':
    'Mutate ಪ್ಯಾನೆಲ್‌ನಲ್ಲಿ ರಚಿಸಿ ಎಂಬುದು ವಿವರಣೆಯಿಂದ ಮ್ಯುಟೇಶನ್‌ಗಳನ್ನು ಬರೆಯುತ್ತದೆ.',
  /** Switch in the settings for generating queries with Agent Actions */
  'vision.settings.ai.generate-query': 'ಕ್ವೆರಿಗಳನ್ನು ರಚಿಸಿ',
  /** Description of the switch for generating queries with Agent Actions */
  'vision.settings.ai.generate-query.description': 'ರಚಿಸಿ ಎಂಬುದು ವಿವರಣೆಯಿಂದ ಕ್ವೆರಿಯನ್ನು ಬರೆಯುತ್ತದೆ.',
  /** Title of the settings that switch Vision's AI features off */
  'vision.settings.ai.title': 'AI ವೈಶಿಷ್ಟ್ಯಗಳು',
  /** Button in the settings dialog that clears the stored state */
  'vision.settings.clear-storage': 'ಸಂಗ್ರಹಣೆಯನ್ನು ತೆರವುಗೊಳಿಸಿ',
  /** Confirmation button for clearing the storage */
  'vision.settings.clear-storage.confirm': 'ಹೌದು, ಸಂಗ್ರಹಣೆಯನ್ನು ತೆರವುಗೊಳಿಸಿ',
  /** Explanation of what clearing the storage does */
  'vision.settings.clear-storage.description':
    'ಫಂಕ್ಷನ್‌ಗಳ ಲೈಬ್ರರಿ ಮತ್ತು ಮುಚ್ಚಿದ ಟ್ಯಾಬ್‌ಗಳನ್ನು ಅಳಿಸುತ್ತದೆ, ಮತ್ತು ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ತೆರೆದ ಟ್ಯಾಬ್‌ಗಳು ಹಾಗೂ ಈ ಡೀಫಾಲ್ಟ್‌ಗಳನ್ನು ಮರುಹೊಂದಿಸುತ್ತದೆ. ಹಂಚಿದ ಟ್ಯಾಬ್‌ಗಳನ್ನು ಉಳಿಸಿಕೊಳ್ಳಲಾಗುತ್ತದೆ.',
  /** Toast shown after the storage was cleared */
  'vision.settings.clear-storage.success': 'ಸಂಗ್ರಹಣೆಯನ್ನು ತೆರವುಗೊಳಿಸಲಾಗಿದೆ',
  /** Explanation at the top of the settings dialog */
  'vision.settings.description': 'ಹೊಸ ಟ್ಯಾಬ್‌ಗಳಿಗೆ ಡೀಫಾಲ್ಟ್‌ಗಳು. ತೆರೆದ ಟ್ಯಾಬ್‌ಗಳು ತಮ್ಮದೇ ಆಯ್ಕೆಗಳನ್ನು ಉಳಿಸಿಕೊಳ್ಳುತ್ತವೆ.',
  /** Switch in the settings that reformats a prettified query when the query editor is resized */
  'vision.settings.editor.auto-format-on-resize': 'ಗಾತ್ರ ಬದಲಾದಾಗ GROQ ಸ್ವಯಂ-ಫಾರ್ಮ್ಯಾಟ್ ಮಾಡಿ',
  /** Description of the switch that reformats a prettified query when the query editor is resized */
  'vision.settings.editor.auto-format-on-resize.description':
    'ಕ್ವೆರಿ ಎಡಿಟರ್ ಅಗಲ ಅಥವಾ ಕಿರಿದಾದಾಗ, Prettify ಮೂಲಕ ಜೋಡಿಸಲಾದ ಕ್ವೆರಿಯನ್ನು ಹೊಸ ಅಗಲಕ್ಕೆ ಮತ್ತೆ ಜೋಡಿಸಲಾಗುತ್ತದೆ. ನೀವೇ ಫಾರ್ಮ್ಯಾಟ್ ಮಾಡಿದ ಕ್ವೆರಿಗಳನ್ನು ಹಾಗೆಯೇ ಬಿಡಲಾಗುತ್ತದೆ.',
  /** Title of the settings section about the query editor */
  'vision.settings.editor.title': 'ಪ್ರಶ್ನೆ ಸಂಪಾದಕ',
  /** Explains the settings that pick the snippets of the Export query dialog and their order */
  'vision.settings.export-snippets.description':
    'ಎಕ್ಸ್‌ಪೋರ್ಟ್ ಪ್ರಶ್ನೆ ಡೈಲಾಗ್ ನೀಡುವ ಸ್ನಿಪ್ಪೆಟ್‌ಗಳು, ಈ ಕ್ರಮದಲ್ಲಿ ಅದರ ಟ್ಯಾಬ್‌ಗಳಾಗಿ. ನೀವು ಬಳಸದಿರುವವನ್ನು ಆಫ್ ಮಾಡಿ; ಆಯ್ಕೆಯನ್ನು ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಉಳಿಸಲಾಗುತ್ತದೆ.',
  /** Accessible label of the button that moves an export snippet one tab later */
  'vision.settings.export-snippets.move-down': '{{snippet}} ಅನ್ನು ಕೆಳಕ್ಕೆ ಸರಿಸಿ',
  /** Accessible label of the button that moves an export snippet one tab earlier */
  'vision.settings.export-snippets.move-up': '{{snippet}} ಅನ್ನು ಮೇಲಕ್ಕೆ ಸರಿಸಿ',
  /** Button that shows every export snippet again, in the default order */
  'vision.settings.export-snippets.reset': 'ಡೀಫಾಲ್ಟ್‌ಗಳಿಗೆ ಮರುಹೊಂದಿಸಿ',
  /** Title of the settings that pick the snippets of the Export query dialog */
  'vision.settings.export-snippets.title': 'ಸ್ನಿಪ್ಪೆಟ್‌ಗಳನ್ನು ಎಕ್ಸ್‌ಪೋರ್ಟ್ ಮಾಡಿ',
  /** Explains the setting listing the fields left out of History diffs */
  'vision.settings.history-diff.description':
    'ಪ್ರತಿ ಸಾಲಿಗೆ ಒಂದು ಫೀಲ್ಡ್ ಪಾತ್. ಪಾತ್ ಫಲಿತಾಂಶದ ಯಾವುದೇ ಆಳದಲ್ಲಿ ಹೊಂದುತ್ತದೆ, ಆದ್ದರಿಂದ _rev ಅದರಲ್ಲಿರುವ ಪ್ರತಿ ಡಾಕ್ಯುಮೆಂಟ್‌ನ ರಿವಿಷನ್ ಅನ್ನು ಮರೆಮಾಡುತ್ತದೆ. ಪ್ರತಿ ಡಿಫ್ ಇನ್ನೂ ಅವುಗಳನ್ನು ತೋರಿಸಬಹುದು.',
  /** Button restoring the default fields left out of History diffs */
  'vision.settings.history-diff.reset': 'ಡೀಫಾಲ್ಟ್‌ಗಳಿಗೆ ಮರುಹೊಂದಿಸಿ',
  /** Label of the setting listing the fields left out of History diffs */
  'vision.settings.history-diff.title': 'ಹಿಸ್ಟರಿ ಡಿಫ್‌ಗಳಿಂದ ಮರೆಮಾಡಿದ ಫೀಲ್ಡ್‌ಗಳು',
  /** Switch in the settings that lets the Sync tags row show what each tag stands for */
  'vision.settings.response.resolve-sync-tags': 'ಸಿಂಕ್ ಟ್ಯಾಗ್‌ಗಳನ್ನು ಪರಿಹರಿಸಿ',
  /** Description of the switch that lets the Sync tags row show what each tag stands for */
  'vision.settings.response.resolve-sync-tags.description':
    'ರೆಸ್ಪಾನ್ಸ್ ಪ್ಯಾನೆಲ್‌ನಲ್ಲಿರುವ ಪ್ರತಿ ಸಿಂಕ್ ಟ್ಯಾಗ್ ಯಾವುದನ್ನು ಸೂಚಿಸುತ್ತದೆ ಎಂಬ ಡಾಕ್ಯುಮೆಂಟ್‌ಗಳನ್ನು ತೋರಿಸಿ: ಎಲ್ಲಾ ಡಾಕ್ಯುಮೆಂಟ್‌ಗಳು, ಒಂದು ಟೈಪ್, ಒಂದು ಐಡಿ ಅಥವಾ ಒಂದು ಸ್ಲಗ್. ಟ್ಯಾಗ್‌ಗಳನ್ನು ಬಂದಂತೆಯೇ ನೋಡಲು ಸಿಂಕ್ ಟ್ಯಾಗ್‌ಗಳನ್ನು ಕ್ಲಿಕ್ ಮಾಡಿ. ಡಾಕ್ಯುಮೆಂಟ್‌ಗಳನ್ನು ಹುಡುಕಲು ರೆಸ್ಪಾನ್ಸ್ ಬಂದ dataset ಗೆ ಕೆಲವು ಹೆಚ್ಚುವರಿ ಪ್ರಶ್ನೆಗಳನ್ನು ಕಳುಹಿಸಲಾಗುತ್ತದೆ.',
  /** Title of the settings section about the Response panel */
  'vision.settings.response.title': 'ರೆಸ್ಪಾನ್ಸ್ ಪ್ಯಾನೆಲ್',
  /** Switch in the settings that turns the Content Source Map features on */
  'vision.settings.source-map.enabled': 'Content Source Map ವೈಶಿಷ್ಟ್ಯಗಳು',
  /** Description of the switch in the settings that turns the Content Source Map features on */
  'vision.settings.source-map.enabled.description':
    '"Include content source map" ಆಯ್ಕೆಯನ್ನು ಮತ್ತು Content Source Map ಟ್ಯಾಬ್ ಅನ್ನು ತೋರಿಸುತ್ತದೆ. ಆಫ್ ಇದ್ದಾಗ, ಪ್ರಶ್ನೆಗಳು ಮತ್ತು ಎಕ್ಸ್‌ಪೋರ್ಟ್ ಪ್ರಶ್ನೆ ಸ್ನಿಪ್ಪೆಟ್‌ಗಳು ಎಂದಿಗೂ ಸೋರ್ಸ್ ಮ್ಯಾಪ್ ಕೇಳುವುದಿಲ್ಲ.',
  /** Label of the setting picking the `resultSourceMap` value queries send */
  'vision.settings.source-map.format': 'ಸೋರ್ಸ್ ಮ್ಯಾಪ್ ಫಾರ್ಮ್ಯಾಟ್',
  /** Option of the content source map format setting: `resultSourceMap: true` */
  'vision.settings.source-map.format.default': 'ಸ್ಟ್ಯಾಂಡರ್ಡ್ (true)',
  /** Description of the setting picking the `resultSourceMap` value queries send */
  'vision.settings.source-map.format.description':
    'ಪ್ರಶ್ನೆಯು ಸೋರ್ಸ್ ಮ್ಯಾಪ್ ಕೇಳಿದಾಗಲೆಲ್ಲಾ ಕಳುಹಿಸುವ resultSourceMap ಮೌಲ್ಯ: "Include content source map" ಆನ್ ಇದ್ದಾಗ, Fetch source map ನಿಂದ, ಮತ್ತು ಎಕ್ಸ್‌ಪೋರ್ಟ್ ಪ್ರಶ್ನೆ ಸ್ನಿಪ್ಪೆಟ್‌ಗಳಲ್ಲಿ.',
  /** Option of the content source map format setting: `resultSourceMap: 'withKeyArraySelector'` */
  'vision.settings.source-map.format.with-key-array-selector':
    '_key ಮೂಲಕ ಅರೇ ಐಟಂಗಳು (withKeyArraySelector)',
  /** Title of the settings section about Content Source Maps */
  'vision.settings.source-map.title': 'Content Source Map',
  /** Title of the settings dialog */
  'vision.settings.title': 'ಸೆಟ್ಟಿಂಗ್‌ಗಳು',
  /** Empty state of the shared tabs panel */
  'vision.shared.empty':
    'ಇನ್ನೂ ಹಂಚಿದ ಟ್ಯಾಬ್‌ಗಳಿಲ್ಲ. ಈ dataset ಬಳಸುವ ಎಲ್ಲರೊಂದಿಗೆ ಒಂದನ್ನು ಹಂಚಿಕೊಳ್ಳಲು, ಅದರ ಪ್ರಶ್ನೆಯ ಮೇಲಿರುವ ಇನ್ನಷ್ಟು ಕ್ರಿಯೆಗಳ ಮೆನುವಿನಲ್ಲಿ ಟ್ಯಾಬ್ ಹಂಚಿಕೊಳ್ಳಿ ಬಳಸಿ.',
  /** Shortcut description: close dialogs and menus */
  'vision.shortcuts.close': 'ಡೈಲಾಗ್‌ಗಳು ಮತ್ತು ಮೆನುಗಳನ್ನು ಮುಚ್ಚಿ',
  /** Shortcut description: close the query tab that is showing */
  'vision.shortcuts.close-tab': 'ಪ್ರಸ್ತುತ ಟ್ಯಾಬ್ ಅನ್ನು ಮುಚ್ಚಿ',
  /** Shortcut that lists the functions matching the name being typed in the query editor */
  'vision.shortcuts.complete': 'ಫಂಕ್ಷನ್ ಹೆಸರನ್ನು ಪೂರ್ಣಗೊಳಿಸಿ',
  /** Shortcut description: copy the query, or the params while they have focus */
  'vision.shortcuts.copy-query': 'ಪ್ರಶ್ನೆಯನ್ನು ನಕಲಿಸಿ, ಅಥವಾ ಫೋಕಸ್ ಇದ್ದಾಗ ಪ್ಯಾರಾಮ್‌ಗಳನ್ನು ನಕಲಿಸಿ',
  /** Shortcut that turns the selected projection, or the one around the cursor, into a custom function */
  'vision.shortcuts.extract-function': 'ಕರ್ಸರ್‌ನಲ್ಲಿರುವ ಪ್ರೊಜೆಕ್ಷನ್ ಅನ್ನು ಫಂಕ್ಷನ್‌ಗೆ ಹೊರತೆಗೆಯಿರಿ',
  /** Shortcut description: run the query */
  'vision.shortcuts.fetch': 'ಕ್ವೆರಿಯನ್ನು ಪಡೆಯಿರಿ',
  /**
   * Note under the editor shortcuts in the keyboard shortcuts dialog. Tab indents inside the code
   * editors, so the keyboard needs another way out of them
   */
  'vision.shortcuts.leave-editor':
    'ಎಡಿಟರ್‌ನಲ್ಲಿ Tab ಇಂಡೆಂಟ್ ಮಾಡುತ್ತದೆ. ಕೀಬೋರ್ಡ್‌ನಿಂದ ಹೊರಬರಲು Esc ಒತ್ತಿ, ನಂತರ ಎರಡು ಸೆಕೆಂಡುಗಳೊಳಗೆ Tab ಅಥವಾ Shift+Tab ಒತ್ತಿ.',
  /** Shortcut description: open a new query tab */
  'vision.shortcuts.new-tab': 'ಹೊಸ ಟ್ಯಾಬ್ ತೆರೆಯಿರಿ',
  /** Shortcut description: move the cursor to the next lint finding in the query editor */
  'vision.shortcuts.next-finding': 'ಮುಂದಿನ ಲಿಂಟ್ ಫಲಿತಾಂಶಕ್ಕೆ ಜಿಗಿಯಿರಿ',
  /** Shortcut description: show the query tab after the current one, the first after the last */
  'vision.shortcuts.next-tab': 'ಮುಂದಿನ ಟ್ಯಾಬ್‌ಗೆ ಹೋಗಿ',
  /** Shortcut description: reformat the query, or the params JSON while it has focus */
  'vision.shortcuts.prettify': 'ಕ್ವೆರಿಯನ್ನು ಅಥವಾ ಫೋಕಸ್ ಇದ್ದಾಗ params JSON ಅನ್ನು ಫಾರ್ಮ್ಯಾಟ್ ಮಾಡಿ',
  /** Shortcut description: show the query tab before the current one, the last before the first */
  'vision.shortcuts.previous-tab': 'ಹಿಂದಿನ ಟ್ಯಾಬ್‌ಗೆ ಹೋಗಿ',
  /**
   * Note under the tab shortcuts in the keyboard shortcuts dialog. Browsers keep VS Code's keys
   * for their own tabs, except in an app window, which has none; `keys` lists them, eg "⌘+N, ⌘+W"
   */
  'vision.shortcuts.tabs-app-window':
    'ಟ್ಯಾಬ್‌ಗಳಿಗಾಗಿ VS Code ನ ಸ್ವಂತ ಕೀಗಳು ಸ್ಥಾಪಿತ ಆ್ಯಪ್ ವಿಂಡೋದಲ್ಲಿಯೂ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತವೆ: {{keys}}',
  /** Title of the keyboard shortcuts dialog */
  'vision.shortcuts.title': 'ಕೀಬೋರ್ಡ್ ಶಾರ್ಟ್‌ಕಟ್‌ಗಳು',
  /** Sidebar item and drawer title for the tabs closed in the last 30 days, which can be reopened */
  'vision.sidebar.closed-tabs': 'ಟ್ಯಾಬ್‌ಗಳನ್ನು ಮರುಸ್ಥಾಪಿಸಿ',
  /** Sidebar toggle: show icons only */
  'vision.sidebar.collapse': 'ಸೈಡ್‌ಬಾರ್ ಕುಗ್ಗಿಸಿ',
  /** Sidebar toggle: show labels next to the icons */
  'vision.sidebar.expand': 'ಸೈಡ್‌ಬಾರ್ ವಿಸ್ತರಿಸಿ',
  /** Accessible label for the sidebar navigation */
  'vision.sidebar.label': 'Vision ಸೈಡ್‌ಬಾರ್',
  /** Sidebar item opening the settings dialog */
  'vision.sidebar.settings': 'ಸೆಟ್ಟಿಂಗ್‌ಗಳು',
  /** Sidebar item and drawer title for shared tabs, the tabs stored as shared queries */
  'vision.sidebar.shared-queries': 'ಹಂಚಿದ ಟ್ಯಾಬ್‌ಗಳು',
  /** Sidebar item opening the keyboard shortcuts dialog */
  'vision.sidebar.shortcuts': 'ಕೀಬೋರ್ಡ್ ಶಾರ್ಟ್‌ಕಟ್‌ಗಳು',
  /** Accessible name of the read-only editor showing the content source map as JSON */
  'vision.source-map.editor': 'ಕಂಟೆಂಟ್ ಸೋರ್ಸ್ ಮ್ಯಾಪ್, JSON',
  /** Empty state of the content source map panel */
  'vision.source-map.empty': 'ಈ ಪ್ರತಿಕ್ರಿಯೆಯಲ್ಲಿ ಕಂಟೆಂಟ್ ಸೋರ್ಸ್ ಮ್ಯಾಪ್ ಇಲ್ಲ.',
  /** Empty state of the content source map panel after "Fetch source map" came back without one */
  'vision.source-map.empty-after-fetch': 'ಕ್ವೆರಿ ಕಂಟೆಂಟ್ ಸೋರ್ಸ್ ಮ್ಯಾಪ್ ಇಲ್ಲದೆ ಹಿಂತಿರುಗಿತು.',
  /** Button in the content source map panel that runs the query once with a source map */
  'vision.source-map.fetch': 'ಸೋರ್ಸ್ ಮ್ಯಾಪ್ ಪಡೆಯಿರಿ',
  /** Explains the "Fetch source map" button */
  'vision.source-map.fetch.description':
    'ಈ ಟ್ಯಾಬ್‌ಗಾಗಿ ಮಾತ್ರ ಕ್ವೆರಿಯನ್ನು ಸೋರ್ಸ್ ಮ್ಯಾಪ್‌ನೊಂದಿಗೆ ಒಮ್ಮೆ ಚಲಾಯಿಸುತ್ತದೆ. ಫಲಿತಾಂಶ ಮತ್ತು ನಿಮ್ಮ ಆಯ್ಕೆಗಳು ಹಾಗೆಯೇ ಇರುತ್ತವೆ.',
  /** Shown when "Fetch source map" failed; `message` is the error */
  'vision.source-map.fetch.error': 'ಸೋರ್ಸ್ ಮ್ಯಾಪ್ ಪಡೆಯಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ: {{message}}',
  /** Explains the "Include content source map" option, next to the button that shows it */
  'vision.source-map.include-hint':
    'ಪ್ರತಿ ಫೆಚ್‌ನೊಂದಿಗೆ ಸೋರ್ಸ್ ಮ್ಯಾಪ್ ಪಡೆಯಲು, ಆಯ್ಕೆಗಳಲ್ಲಿ "Include content source map" ಅನ್ನು ಆನ್ ಮಾಡಿ. ಆಗ Export query ಸ್ನಿಪ್ಪೆಟ್‌ಗಳೂ ಅದನ್ನು ಕೇಳುತ್ತವೆ.',
  /** Beside the content source map's view menu, when the map came from "Fetch source map" */
  'vision.source-map.one-off': 'ಒಮ್ಮೆ ಪಡೆಯಲಾಗಿದೆ, ಮುಂದಿನ ಫೆಚ್‌ವರೆಗೆ',
  /** Button in the content source map panel that opens Options on "Include content source map" */
  'vision.source-map.show-option': 'ಆಯ್ಕೆಯನ್ನು ತೋರಿಸಿ',
  /** Accessible label of the divider between the result and the response details panel */
  'vision.split.bottom-panel':
    'ಪ್ರತಿಕ್ರಿಯೆ ವಿವರಗಳ ಪ್ಯಾನೆಲ್‌ನ ಗಾತ್ರ ಬದಲಿಸಿ: ಎಳೆಯಿರಿ ಅಥವಾ ಬಾಣದ ಕೀಗಳನ್ನು ಬಳಸಿ; Home ಮತ್ತು End ಮಿತಿಗಳಿಗೆ ಹೋಗುತ್ತವೆ, Enter ಮರುಹೊಂದಿಸುತ್ತದೆ',
  /** Accessible label of the divider between the query editor and the params */
  'vision.split.query-params':
    'ಕ್ವೆರಿ ಮತ್ತು ಪ್ಯಾರಾಮ್‌ಗಳ ಗಾತ್ರ ಬದಲಿಸಿ: ಎಳೆಯಿರಿ ಅಥವಾ ಬಾಣದ ಕೀಗಳನ್ನು ಬಳಸಿ; Home ಮತ್ತು End ಮಿತಿಗಳಿಗೆ ಹೋಗುತ್ತವೆ, Enter ಮರುಹೊಂದಿಸುತ್ತದೆ',
  /** Accessible label of the divider between the query editor and the request details panel */
  'vision.split.request-bottom-panel':
    'ವಿನಂತಿ ವಿವರಗಳ ಪ್ಯಾನೆಲ್‌ನ ಗಾತ್ರ ಬದಲಿಸಿ: ಎಳೆಯಿರಿ ಅಥವಾ ಬಾಣದ ಕೀಗಳನ್ನು ಬಳಸಿ; Home ಮತ್ತು End ಮಿತಿಗಳಿಗೆ ಹೋಗುತ್ತವೆ, Enter ಮರುಹೊಂದಿಸುತ್ತದೆ',
  /** Accessible label of the divider between the request and response panes */
  'vision.split.request-response':
    'ವಿನಂತಿ ಮತ್ತು ಪ್ರತಿಕ್ರಿಯೆ ಪೇನ್‌ಗಳ ಗಾತ್ರ ಬದಲಿಸಿ: ಎಳೆಯಿರಿ ಅಥವಾ ಬಾಣದ ಕೀಗಳನ್ನು ಬಳಸಿ; Home ಮತ್ತು End ಮಿತಿಗಳಿಗೆ ಹೋಗುತ್ತವೆ, Enter ಮರುಹೊಂದಿಸುತ್ತದೆ',
  /** Toast shown when the tab being shared is the same query as one already shared */
  'vision.tabs.already-shared': 'ಈ ಟ್ಯಾಬ್ ಈಗಾಗಲೇ ಹಂಚಲಾಗಿದೆ',
  /** Accessible label for the button closing a query tab */
  'vision.tabs.close-tab': 'ಟ್ಯಾಬ್ ಮುಚ್ಚಿ',
  /** Accessible label for the list of query tabs */
  'vision.tabs.label': 'ಕ್ವೆರಿ ಟ್ಯಾಬ್‌ಗಳು',
  /** Accessible label for the button opening a new query tab */
  'vision.tabs.new-tab': 'ಹೊಸ ಟ್ಯಾಬ್',
  /**
   * Menu item sharing a tab with everyone using the dataset, or sharing a shared tab again after
   * it changed, and the title of the dialog confirming a first share
   */
  'vision.tabs.share': 'ಟ್ಯಾಬ್ ಹಂಚಿಕೊಳ್ಳಿ',
  /** Toast shown when sharing a tab failed */
  'vision.tabs.share-failed': 'ಟ್ಯಾಬ್ ಹಂಚಿಕೊಳ್ಳಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ',
  /** Toast shown when a tab was shared */
  'vision.tabs.share-success': 'ಟ್ಯಾಬ್ ಹಂಚಲಾಗಿದೆ',
  /** Toast shown when a shared tab was shared again, replacing what was shared */
  'vision.tabs.share-update-success': 'ಹಂಚಿದ ಟ್ಯಾಬ್ ನವೀಕರಿಸಲಾಗಿದೆ',
  /** Accessible label of the icon marking a tab the user shared */
  'vision.tabs.shared': 'ಹಂಚಿದ ಟ್ಯಾಬ್',
  /** Toast shown when edits to a shared tab could not be saved, so they are undone */
  'vision.tabs.sync-failed': 'ಹಂಚಿದ ಟ್ಯಾಬ್‌ಗೆ ನಿಮ್ಮ ಬದಲಾವಣೆಗಳನ್ನು ಉಳಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ',
  /** Placeholder of the input renaming a tab */
  'vision.tabs.title-placeholder': 'ಟ್ಯಾಬ್ ಶೀರ್ಷಿಕೆ',
  /** Menu item that stops sharing a tab: the tab stays open, only for the user who shared it */
  'vision.tabs.unshare': 'ಟ್ಯಾಬ್ ಹಂಚಿಕೆ ನಿಲ್ಲಿಸಿ',
  /** Toast shown when unsharing a tab failed */
  'vision.tabs.unshare-failed': 'ಟ್ಯಾಬ್ ಹಂಚಿಕೆ ನಿಲ್ಲಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ',
  /** Toast shown when a tab was unshared */
  'vision.tabs.unshare-success': 'ಟ್ಯಾಬ್ ಹಂಚಿಕೆ ನಿಲ್ಲಿಸಲಾಗಿದೆ',
  /** Title of a tab whose query is still empty */
  'vision.tabs.untitled': 'ಶೀರ್ಷಿಕೆಯಿಲ್ಲದ ಕ್ವೆರಿ',
  /** Title the browser shows for the WebMCP tool that lints a query */
  'vision.webmcp.check-query': 'Vision ನಲ್ಲಿ GROQ ಕ್ವೆರಿಯನ್ನು ಪರಿಶೀಲಿಸಿ',
  /** Title the browser shows for the WebMCP tool that describes the workspace schema */
  'vision.webmcp.describe-schema': 'Vision ನಲ್ಲಿ ಸ್ಕೀಮಾವನ್ನು ವಿವರಿಸಿ',
  /** Title the browser shows for the WebMCP tool that returns a query plan */
  'vision.webmcp.explain-query': 'Vision ನಲ್ಲಿ GROQ ಕ್ವೆರಿಯನ್ನು ವಿವರಿಸಿ',
  /** Title the browser shows for the WebMCP tool that reads the active Vision tab */
  'vision.webmcp.get-state': 'ತೆರೆದಿರುವ Vision ಟ್ಯಾಬ್ ಓದಿ',
  /** Title the browser shows for the WebMCP tool that opens a query in a new tab */
  'vision.webmcp.open-query': 'Vision ನಲ್ಲಿ GROQ ಕ್ವೆರಿಯನ್ನು ತೆರೆಯಿರಿ',
  /** Title the browser shows for the WebMCP tool that runs mutations as a dry run */
  'vision.webmcp.preview-mutations': 'Vision ನಲ್ಲಿ mutations ಪೂರ್ವವೀಕ್ಷಣೆ ಮಾಡಿ',
  /** Title the browser shows for the WebMCP tool that runs a query */
  'vision.webmcp.run-query': 'Vision ನಲ್ಲಿ GROQ ಕ್ವೆರಿಯನ್ನು ಚಲಾಯಿಸಿ',
})
