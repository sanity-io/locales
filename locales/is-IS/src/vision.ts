import {removeUndefinedLocaleResources} from 'sanity/i18n'

export default removeUndefinedLocaleResources({
  /** Label for action "Copy to clipboard", tied to the "Query URL" field. Also used for accessibility purposes on button */
  'action.copy-url-to-clipboard': 'Afrita á klippiborð',
  /** Label for deleting a query */
  'action.delete': 'Eyða',
  /** Label for editing a query's title */
  'action.edit-title': 'Breyta titli',
  /** Label for stopping an ongoing listen operation */
  'action.listen-cancel': 'Stoppa',
  /** Label for setting up a listener */
  'action.listen-execute': 'Hlusta',
  /** Label for query loading table */
  'action.load-queries': 'Hlaða fyrirspurnum',
  /** Label for loading a query */
  'action.load-query': 'Hlaða fyrirspurn',
  /** Label for cancelling an ongoing query */
  'action.query-cancel': 'Hætta við',
  /** Label for executing the query, eg doing a fetch */
  'action.query-execute': 'Sækja',
  /** Label for saving a query */
  'action.save-personal-copy': 'Vista persónulegt eintak',
  /** Label for saving a personal query */
  'action.save-personal-query': 'Vista sem persónulegt',
  /** Label for saving a query */
  'action.save-query': 'Vista fyrirspurn',
  /** Label for saving a shared query */
  'action.save-shared-query': 'Vista sem samnýtt',
  /** Label for unsharing a query */
  'action.unshare': 'Hætta samnýtingu',
  /** Label for updating a query */
  'action.update': 'Uppfæra',

  /** Label for actions user can take */
  'label.actions': 'Aðgerðir',
  /** Label for all saved queries */
  'label.all': 'Allt',
  /** Label for saved queries that have been edited */
  'label.edited': 'Breytt',
  /**
   * Some features has a "New" label indicating that the feature was recently introduced.
   * This defines what the text of that label is. Keep it short and sweet.
   */
  'label.new': 'Nýtt',
  /** Label for query type "personal" */
  'label.personal': 'Persónulegt',
  /** Label for savedAt date */
  'label.saved-at': 'Vistað þann',
  /** Saved queries */
  'label.saved-queries': 'Vistaðar fyrirspurnir',
  /** Search queries */
  'label.search-queries': 'Leita í fyrirspurnum',
  /** Share query */
  'label.share': 'Deila',
  /** Label for query type "shared" */
  'label.shared': 'Samnýtt',
  /** Label for saved query type "team" */
  'label.team': 'Hópur',
  /** Label for untitled query fallback */
  'label.untitled-query': 'Án titils',

  /** Error message for when the "Params" input are not a valid json */
  'params.error.params-invalid-json': 'Parametrar eru ekki gilt JSON',
  /** Label for "Params" (parameters) editor/input */
  'params.label': 'Parametrar',

  /** Label for 'Column' indicator when there is an error within the query */
  'query.error.column': 'Dálkur',
  /** Label for 'Line' indicator when there is an error within the query */
  'query.error.line': 'Lína',
  /** Extra explanation when a 400 is returned for a release perspective on an old API version */
  'query.error.unsupported-release-perspective':
    'Þessi API útgáfa styður ekki flókin sjónarhorn (perspectives). Notaðu {{apiVersion}} eða nýrri.',
  /** Extra explanation when a 400 is returned for a variant on an incompatible API version */
  'query.error.unsupported-variant':
    'Þessi API útgáfa styður ekki efnisbreytur (content variants). Notaðu tilraunaútgáfu API ({{apiVersion}}).',
  /** Label for "Query" editor/input */
  'query.label': 'Fyrirspurn',
  /** Label for the "Query URL" field, shown after executing a query, and allows for copying */
  'query.url': 'Fyrirspurnarvefslóð',

  /** Label for "End to End time" information of the fetched query */
  'result.end-to-end-time-label': 'Enda-til-enda',
  /** Label for "Execution time" information of the fetched query */
  'result.execution-time-label': 'Framkvæmdartími',
  /** Label for "Result" explorer/view */
  'result.label': 'Niðurstaða',
  /** Tooltip text shown when the query result is not encodable as CSV */
  'result.save-result-as-csv.not-csv-encodable': 'Niðurstöðuna er ekki hægt að umrita sem CSV',
  /** Label for "Save result as" result action */
  'result.save-result-as-format': 'Vista niðurstöðu sem <SaveResultButtons/>',
  /**
   * "Not applicable" message for when there is no Execution time or End to End time information
   * available for the query (eg when the query has not been executed, or errored)
   */
  'result.timing-not-applicable': 'ekki viðeigandi',

  /** Query already saved error label */
  'save-query.already-saved': 'Fyrirspurn þegar vistuð',
  /** Save error label */
  'save-query.error': 'Villa við að vista fyrirspurn',
  /** Save personal copy success label */
  'save-query.personal-copy-success': 'Persónulegt eintak vistað',
  /** Warning displayed before sharing a query */
  'save-query.share-warning':
    'Samnýttar fyrirspurnir eru geymdar sem skjöl í dataset þínum og teljast með í skjalakvóta þínum.',
  /** Save shared query success label */
  'save-query.shared-success': 'Samnýtt fyrirspurn vistuð',
  /** Save success label */
  'save-query.success': 'Fyrirspurn vistuð',
  /** Save unshared query success label */
  'save-query.unshared-success': 'Fyrirspurn færð í persónulegt',

  /** Label for the "API version" dropdown in settings */
  'settings.api-version-label': 'API útgáfa',
  /** Tooltip shown when the API version selector is locked to vX because a variant is selected */
  'settings.api-version-locked-for-variant': 'Þegar afbrigði er valið þarf API útgáfan að vera vX.',
  /** Label for the "Custom API version" input in settings, shown when "other" is chosen as API version */
  'settings.custom-api-version-label': 'Sérsniðin API útgáfa',
  /** Label for the "Dataset" dropdown in vision settings */
  'settings.dataset-label': 'Gagnasafn',
  /** Error label for when the API version in 'Custom API version' input is invalid */
  'settings.error.invalid-api-version': 'Ógild API útgáfa',
  /** Label for the "other" versions within the "API version" dropdown */
  'settings.other-api-version-label': 'Annað',
  /**
   * Label for the "Perspective" dropdown in vision settings
   * @see {@link https://www.sanity.io/docs/perspectives}
   */
  'settings.perspective-label': 'Perspective',
  /** Notification about previewDrafts to drafts rename */
  'settings.perspective.preview-drafts-renamed-to-drafts.description':
    'Perspective "<code>previewDrafts</code>" hefur verið endurnefnt í "<code>drafts</code>" og er nú úrelt. Þessi breyting er virk fyrir allar útgáfur með stuðning við perspective (>= v2021-03-25).',
  /** Call to action to read the docs related to "Perspectives" */
  'settings.perspectives.action.docs-link': 'Lestu skjölin',
  /** Option for selecting default perspective */
  'settings.perspectives.default': 'Engin perspective (API sjálfgefið)',
  /** Description for popover that explains what "Perspectives" are */
  'settings.perspectives.description':
    'Perspectives leyfa fyrirspurn þinni að keyra gegn mismunandi "sýnum" af efni í dataset þínu',
  /** Description for upcoming default perspective change */
  'settings.perspectives.new-default.description':
    'Sjálfgefið perspective mun breytast úr "<code>raw</code>" í "<code>published</code>" í væntanlegri API útgáfu. Vinsamlegast kynntu þér nánar í skjölun.',
  /** Label for the pinned release perspective */
  'settings.perspectives.pinned-release-label': 'Fest útgáfa',
  /** Label for the scheduled drafts perspective */
  'settings.perspectives.scheduled-drafts': 'Áætlaðar drög',
  /** Title for popover that explains what "Perspectives" are */
  'settings.perspectives.title': 'Perspectives',
})
