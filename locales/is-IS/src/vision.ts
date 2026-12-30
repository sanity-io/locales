import {removeUndefinedLocaleResources} from 'sanity'

export default removeUndefinedLocaleResources({
  /** Label for action "Copy to clipboard", tied to the "Query URL" field. Also used for accessibility purposes on button */
  'action.copy-url-to-clipboard': 'Afrita á klippiborð',
  /**
   * Label for deleting a query
   * @deprecated no longer in use
   */
  'action.delete': 'Eyða',
  /**
   * Label for editing a query's title
   * @deprecated no longer in use
   */
  'action.edit-title': 'Breyta titli',
  /**
   * Label for stopping an ongoing listen operation
   * @deprecated no longer in use
   */
  'action.listen-cancel': 'Stoppa',
  /**
   * Label for setting up a listener
   * @deprecated no longer in use
   */
  'action.listen-execute': 'Hlusta',
  /**
   * Label for query loading table
   * @deprecated no longer in use
   */
  'action.load-queries': 'Hlaða fyrirspurnum',
  /**
   * Label for loading a query
   * @deprecated no longer in use
   */
  'action.load-query': 'Hlaða fyrirspurn',
  /** Label for cancelling an ongoing query */
  'action.query-cancel': 'Hætta við',
  /** Label for executing the query, eg doing a fetch */
  'action.query-execute': 'Sækja',
  /**
   * Label for saving a query
   * @deprecated no longer in use
   */
  'action.save-personal-copy': 'Vista persónulegt eintak',
  /**
   * Label for saving a personal query
   * @deprecated no longer in use
   */
  'action.save-personal-query': 'Vista sem persónulegt',
  /**
   * Label for saving a query
   * @deprecated no longer in use
   */
  'action.save-query': 'Vista fyrirspurn',
  /**
   * Label for saving a shared query
   * @deprecated no longer in use
   */
  'action.save-shared-query': 'Vista sem samnýtt',
  /**
   * Label for unsharing a query
   * @deprecated no longer in use
   */
  'action.unshare': 'Hætta samnýtingu',
  /**
   * Label for updating a query
   * @deprecated no longer in use
   */
  'action.update': 'Uppfæra',

  /**
   * Label for actions user can take
   * @deprecated no longer in use
   */
  'label.actions': 'Aðgerðir',
  /**
   * Label for all saved queries
   * @deprecated no longer in use
   */
  'label.all': 'Allt',
  /**
   * Label for saved queries that have been edited
   * @deprecated no longer in use
   */
  'label.edited': 'Breytt',
  /**
   * Some features has a "New" label indicating that the feature was recently introduced.
   * This defines what the text of that label is. Keep it short and sweet.
   * @deprecated no longer in use
   */
  'label.new': 'Nýtt',
  /**
   * Label for query type "personal"
   * @deprecated no longer in use
   */
  'label.personal': 'Persónulegt',
  /**
   * Label for savedAt date
   * @deprecated no longer in use
   */
  'label.saved-at': 'Vistað þann',
  /**
   * Saved queries
   * @deprecated no longer in use
   */
  'label.saved-queries': 'Vistaðar fyrirspurnir',
  /** Search queries */
  'label.search-queries': 'Leita í fyrirspurnum',
  /** Share query */
  'label.share': 'Deila',
  /**
   * Label for query type "shared"
   * @deprecated no longer in use
   */
  'label.shared': 'Samnýtt',
  /**
   * Label for saved query type "team"
   * @deprecated no longer in use
   */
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
  /**
   * Label for "Save result as" result action
   * @deprecated no longer in use
   */
  'result.save-result-as-format': 'Vista niðurstöðu sem <SaveResultButtons/>',
  /**
   * "Not applicable" message for when there is no Execution time or End to End time information
   * available for the query (eg when the query has not been executed, or errored)
   */
  'result.timing-not-applicable': 'ekki viðeigandi',

  /**
   * Query already saved error label
   * @deprecated no longer in use
   */
  'save-query.already-saved': 'Fyrirspurn þegar vistuð',
  /** Save error label */
  'save-query.error': 'Villa við að vista fyrirspurn',
  /**
   * Save personal copy success label
   * @deprecated no longer in use
   */
  'save-query.personal-copy-success': 'Persónulegt eintak vistað',
  /** Warning displayed before sharing a query */
  'save-query.share-warning':
    'Samnýttar fyrirspurnir eru geymdar sem skjöl í dataset þínum og teljast með í skjalakvóta þínum.',
  /**
   * Save shared query success label
   * @deprecated no longer in use
   */
  'save-query.shared-success': 'Samnýtt fyrirspurn vistuð',
  /**
   * Save success label
   * @deprecated no longer in use
   */
  'save-query.success': 'Fyrirspurn vistuð',
  /**
   * Save unshared query success label
   * @deprecated no longer in use
   */
  'save-query.unshared-success': 'Fyrirspurn færð í persónulegt',

  /** Label for the "API version" dropdown in settings */
  'settings.api-version-label': 'API útgáfa',
  /** Tooltip shown when the API version selector is locked because a variant is selected */
  'settings.api-version-locked-for-variant': 'Þegar afbrigði er valið þarf API útgáfan að vera vX.',
  /**
   * Label for the "Custom API version" input in settings, shown when "other" is chosen as API version
   * @deprecated no longer in use
   */
  'settings.custom-api-version-label': 'Sérsniðin API útgáfa',
  /** Label for the "Dataset" dropdown in vision settings */
  'settings.dataset-label': 'Gagnasafn',
  /** Error label for when the API version in 'Custom API version' input is invalid */
  'settings.error.invalid-api-version': 'Ógild API útgáfa',
  /**
   * Label for the "other" versions within the "API version" dropdown
   * @deprecated no longer in use
   */
  'settings.other-api-version-label': 'Annað',
  /**
   * Label for the "Perspective" dropdown in vision settings
   * @see {@link https://www.sanity.io/docs/perspectives}
   */
  'settings.perspective-label': 'Perspective',
  /**
   * Notification about previewDrafts to drafts rename
   * @deprecated no longer in use
   */
  'settings.perspective.preview-drafts-renamed-to-drafts.description':
    'Perspective "<code>previewDrafts</code>" hefur verið endurnefnt í "<code>drafts</code>" og er nú úrelt. Þessi breyting er virk fyrir allar útgáfur með stuðning við perspective (>= v2021-03-25).',
  /**
   * Call to action to read the docs related to "Perspectives"
   * @deprecated no longer in use
   */
  'settings.perspectives.action.docs-link': 'Lestu skjölin',
  /** Option for selecting default perspective */
  'settings.perspectives.default': 'Engin perspective (API sjálfgefið)',
  /**
   * Description for popover that explains what "Perspectives" are
   * @deprecated no longer in use
   */
  'settings.perspectives.description':
    'Perspectives leyfa fyrirspurn þinni að keyra gegn mismunandi "sýnum" af efni í dataset þínu',
  /**
   * Description for upcoming default perspective change
   * @deprecated no longer in use
   */
  'settings.perspectives.new-default.description':
    'Sjálfgefið perspective mun breytast úr "<code>raw</code>" í "<code>published</code>" í væntanlegri API útgáfu. Vinsamlegast kynntu þér nánar í skjölun.',
  /**
   * Label for the pinned release perspective
   * @deprecated no longer in use
   */
  'settings.perspectives.pinned-release-label': 'Fest útgáfa',
  /** Label for the scheduled drafts perspective */
  'settings.perspectives.scheduled-drafts': 'Tímasett drög',
  /**
   * Title for popover that explains what "Perspectives" are
   * @deprecated no longer in use
   */
  'settings.perspectives.title': 'Perspectives',

  /** Tooltip and accessible label of the `…` buttons that open a menu of more actions */
  'vision.actions.more': 'Fleiri aðgerðir',
  /** Tooltip line of every control that calls Sanity Agent Actions, which bills AI credits */
  'vision.agent-actions.credits': 'Notar eina gervigreindareiningu (AI credit) fyrir hverja beiðni',
  /** Under an Agent Actions control: the organization's AI credits balance this month */
  'vision.ai-credits.balance': '{{balance}} af {{quota}} gervigreindareiningum eftir þennan mánuð.',
  /** Under an Agent Actions control: the credits used beyond the plan's monthly quota */
  'vision.ai-credits.deficit':
    '{{used}} gervigreindareiningar notaðar þennan mánuð, {{deficit}} umfram þær {{quota}} sem eru innifaldar.',
  /** Body of the out-of-credits card, with the credits used and the plan's monthly quota */
  'vision.ai-credits.limit.description':
    'Fyrirtækið þitt hefur notað {{used}} af {{quota}} gervigreindareiningum sínum þennan mánuð, því eru Sanity Agent Actions í bið þar til næsta mánuð eða þar til útgjaldamörkin eru hækkuð.',
  /** Body of the out-of-credits card when the usage and the quota are unknown */
  'vision.ai-credits.limit.description-unknown':
    'Fyrirtækið þitt hefur náð útgjaldamörkum gervigreindareininga, því eru Sanity Agent Actions í bið þar til næsta mánuð eða þar til mörkin eru hækkuð.',
  /** Body of the out-of-credits card where a bigger plan comes with more credits */
  'vision.ai-credits.limit.description-upgrade':
    'Fyrirtækið þitt hefur notað {{used}} af þeim {{quota}} gervigreindareiningum sem áskriftin innifelur þennan mánuð, því eru Sanity Agent Actions í bið þar til næsta mánuð eða þar til áskriftin er uppfærð.',
  /** Body of the out-of-credits card where a bigger plan comes with more credits, when the usage and the quota are unknown */
  'vision.ai-credits.limit.description-upgrade-unknown':
    'Fyrirtækið þitt hefur notað allar gervigreindareiningar sem áskriftin innifelur þennan mánuð, því eru Sanity Agent Actions í bið þar til næsta mánuð eða þar til áskriftin er uppfærð.',
  /** Link in the out-of-credits card to the documentation of AI credits */
  'vision.ai-credits.limit.learn-more': 'Hvernig gervigreindareiningar virka',
  /** Button in the out-of-credits card leading to the organization's spending limits in Manage */
  'vision.ai-credits.limit.manage': 'Stjórna gervigreindareiningum',
  /** Title of the card shown where the organization is out of AI credits */
  'vision.ai-credits.limit.title': 'Gervigreindareiningar uppurnar',
  /** Button in the out-of-credits card opening the upsell dialog for a plan with more AI credits */
  'vision.ai-credits.limit.upgrade': 'Uppfæra áskrift',
  /** Link after the AI credits note, to the organization's AI usage in Manage */
  'vision.ai-credits.usage': 'Notkun gervigreindar',
  /** Under an Agent Actions control: the credits used, on a plan without a quota */
  'vision.ai-credits.used': '{{used}} gervigreindareiningar notaðar þennan mánuð.',
  /** Button in the request column's action bar naming the API version requests go out with */
  'vision.api-version.button': 'API {{version}}',
  /** The API version button while queries go through the API CDN */
  'vision.api-version.button-cdn': 'API CDN {{version}}',
  /** The API version button while the "Other" API version input holds an unfinished version */
  'vision.api-version.button-invalid': 'Ófullgerð API-útgáfa',
  /** Tooltip of the API version button */
  'vision.api-version.tooltip':
    'Fyrirspurnir keyra á API-útgáfu {{version}}. Veldu til að breyta í Valkostum.',
  /** Tooltip of the API version button while queries go through the API CDN */
  'vision.api-version.tooltip-cdn':
    'Fyrirspurnir keyra á API CDN með API-útgáfu {{version}}. Veldu til að breyta í Valkostum.',
  /**
   * Tooltip of the API version button while the API CDN is asked for but the perspective, as the
   * perspective select names it, keeps queries on the API
   */
  'vision.api-version.tooltip-cdn-blocked':
    'Fyrirspurnir keyra á API með API-útgáfu {{version}}, ekki API CDN: það þjónar ekki {{perspective}} perspective. Veldu til að breyta í Valkostum.',
  /** Tooltip of the API version button while the "Other" input holds an unfinished version */
  'vision.api-version.tooltip-invalid':
    'API-útgáfan í Valkostum er ófullgerð, því er ekki hægt að sækja neitt fyrr en hún er fullgerð.',
  /** Tooltip of the API version button while a selected variant forces the variants API version */
  'vision.api-version.tooltip-locked':
    'Fyrirspurnir keyra á API-útgáfu {{version}}, sem valda afbrigðið þarfnast.',
  /**
   * Tooltip of the API version button while the API version is too old for the tab's perspective,
   * which is left off the queries; the perspective is named as the perspective select names it
   */
  'vision.api-version.tooltip-perspective-not-sent':
    'Fyrirspurnir keyra á API-útgáfu {{version}} án {{perspective}} perspective, sem þessi útgáfa styður ekki. Veldu til að sjá hvers vegna í Valkostum.',
  /** When a tab in the Restore tabs drawer was closed; `date` is the date and time */
  'vision.closed-tabs.closed-at': 'Lokað {{date}}',
  /** Menu item deleting a tab from the Restore tabs drawer for good */
  'vision.closed-tabs.delete': 'Eyða varanlega',
  /** Empty state of the Restore tabs drawer */
  'vision.closed-tabs.empty':
    'Engir lokaðir flipar. Flipar sem þú lokar eru geymdir hér í 30 daga.',
  /** Menu item reopening a tab from the Restore tabs drawer */
  'vision.closed-tabs.restore': 'Endurheimta flipa',
  /** Copy button of a pane header, for a moment after it copied */
  'vision.copied': 'Afritað',
  /** Label of the document after the change in the Delta panel */
  'vision.delta.after': 'Eftir',
  /** Label of the document before the change in the Delta panel */
  'vision.delta.before': 'Fyrir',
  /** What the Delta panel does */
  'vision.delta.description':
    'Keyrir fyrirspurnina í delta-ham, eins og webhooks, listeners og Sanity Functions sem byggja á GROQ gera: before() og after() eru skjal fyrir og eftir breytingu, @ er skjalið eftir hana og delta::changedAny() ber þau saman. Hún keyrir í vafranum með groq-js. Tómur reitur þýðir að ekkert skjal er til staðar: breytingin býr það til eða eyðir því.',
  /** Label of the document ID field in the Delta panel */
  'vision.delta.document-id': 'Auðkenni skjals',
  /** Shown when there is a query but no documents to compare */
  'vision.delta.empty': 'Hladdu inn breytingarsögu skjals eða skrifaðu skjölin í Fyrir og Eftir.',
  /** Shown when the query fails in delta mode */
  'vision.delta.failed': 'Ekki var hægt að keyra fyrirspurnina í delta-ham: {{message}}',
  /** Shown when the After document is not valid JSON */
  'vision.delta.invalid-after': 'Eftir er ekki gilt JSON: {{message}}',
  /** Shown when the Before document is not valid JSON */
  'vision.delta.invalid-before': 'Fyrir er ekki gilt JSON: {{message}}',
  /** Button loading the document's revisions from the History API */
  'vision.delta.load': 'Hlaða inn sögu',
  /** Shown when the history could not be loaded */
  'vision.delta.load-failed': 'Ekki tókst að hlaða inn sögunni: {{message}}',
  /** A delta filter that is true for the change */
  'vision.delta.matches':
    'Samsvarar: webhook eða function með þessari síu keyrir fyrir þessa breytingu.',
  /** A delta filter that is false for the change */
  'vision.delta.no-match':
    'Samsvarar ekki: webhook eða function með þessari síu keyrir ekki fyrir þessa breytingu.',
  /** Shown while the query or its params cannot be sent */
  'vision.delta.no-request':
    'Lagaðu fyrirspurnina og færibreytur hennar til að keyra hana í delta-ham.',
  /** Heading of the delta result */
  'vision.delta.result': 'Niðurstaða',
  /** The After choice for a change that deletes the document */
  'vision.delta.revision.none-after': 'Ekkert: breytingin eyðir skjalinu',
  /** The Before choice for a change that creates the document */
  'vision.delta.revision.none-before': 'Ekkert: breytingin býr til skjalið',
  /** A revision in the Before and After lists */
  'vision.delta.revision.option': '{{time}} · {{revision}}',
  /** Accessible label for the button that closes the sidebar drawer */
  'vision.drawer.close': 'Loka spjaldi',
  /** Button under the query editor that opens the bar changing the query as described */
  'vision.edit.button': 'Breyta',
  /** Explanation under the edit query field */
  'vision.edit.description':
    'Sanity Agent Actions breyta GROQ eins og þú lýsir, með skjalagerðunum, og Content Lake athugar hverja tilraun; hver tilraun notar eina gervigreindareiningu. Þetta kemur í stað fyrirspurnar þessa flipa og keyrir hana; afturkalla í ritlinum færir fyrri fyrirspurn aftur.',
  /** Shown when the query could not be changed, above the reason */
  'vision.edit.failed': 'Ekki var hægt að breyta fyrirspurninni',
  /** Accessible label of the description field in the edit query bar */
  'vision.edit.label': 'Hvernig ætti fyrirspurnin að breytast?',
  /** Placeholder of the description field in the edit query bar */
  'vision.edit.placeholder': 'Sæktu einnig nafn höfundar og sýndu aðeins útgefnar færslur',
  /** Shown while the first attempt at the changed query is written */
  'vision.edit.progress': 'Breyti fyrirspurninni…',
  /** Button changing the query */
  'vision.edit.submit': 'Breyta',
  /** The Copy button in the corner of the query and params editors, for a few seconds after a copy */
  'vision.editor.copied': 'Afritað',
  /** Button in the corner of the query and params editors that reformats their text */
  'vision.editor.format': 'Forsníða',
  /** Explanation at the top of the Explain panel */
  'vision.explain.description':
    'Fyrirspurnaráætlunin lýsir því hvernig Content Lake keyrir fyrirspurnina: hvað hún les, síar og raðar við lesturinn og hvað er skilið eftir fyrir síðari skref. „Útskýra þetta fyrir mér“ lætur Sanity Agent Actions lýsa fyrirspurninni á einföldu máli, segja hvort hún keyrir vel og leggja til úrbætur, en það notar eina gervigreindareiningu.',
  /** Explanation at the top of the Explain panel when the AI explanation is switched off */
  'vision.explain.description-plan':
    'Fyrirspurnaráætlunin lýsir því hvernig Content Lake keyrir fyrirspurnina: hvað hún les, síar og raðar við lesturinn og hvað er skilið eftir fyrir síðari skref.',
  /** Toggle under the explanation showing how the query plan runs the query, step by step */
  'vision.explain.details': 'Hvernig hún keyrir, nánar',
  /** Shown in the Explain panel while the query is empty */
  'vision.explain.empty': 'Skrifaðu fyrirspurn til að útskýra hana.',
  /** Button in the Explain panel asking Agent Actions to explain the query and its plan */
  'vision.explain.explain': 'Útskýra þetta fyrir mér',
  /** Shown when the explanation could not be written */
  'vision.explain.failed': 'Ekki tókst að útskýra fyrirspurnina: {{message}}',
  /** Button under the explanation's suggestions that has Agent Actions make them to the query */
  'vision.explain.improve': 'Bæta fyrirspurn',
  /** Explanation under the Improve query button */
  'vision.explain.improve.description':
    'Sanity Agent Actions gera þessar breytingar á GROQ með hliðsjón af skjalagerðunum og Content Lake athugar hverja tilraun; hver tilraun notar eina gervigreindareiningu. Þetta kemur í stað fyrirspurnar þessa flipa og keyrir hana; afturkalla í ritlinum færir fyrri fyrirspurn til baka.',
  /** Shown when the query could not be improved, above the reason */
  'vision.explain.improve.failed': 'Ekki tókst að bæta fyrirspurnina',
  /** Shown while the first attempt at the improved query is written */
  'vision.explain.improve.progress': 'Bæti fyrirspurnina…',
  /** A count the index computes without reading the documents */
  'vision.explain.insight.aggregate': 'Talið í vísinum, án þess að skjölin séu lesin.',
  /** A subquery the plan runs once for all documents */
  'vision.explain.insight.batched-subquery':
    'Undirfyrirspurnin keyrir einu sinni fyrir öll skjölin, í einni samsettri sókn, en ekki einu sinni fyrir hvert skjal.',
  /** Part of the filter runs in memory; the expression follows */
  'vision.explain.insight.filter-in-memory':
    'Hluti síunnar keyrir í minni, eftir lestur: öll skjöl sem vísirinn hleypir í gegn eru lesin fyrst, sem verður hægt í stórum dataset. Tengingar (->) og föll í síu geta ekki nýtt vísinn.',
  /** The in-memory filter when the verdict is that the query cannot be faster */
  'vision.explain.insight.filter-in-memory.cannot-improve':
    'Hluti síunnar keyrir í minni, eftir að skjölin eru lesin. Það er vinnan sem þessi gögn útheimta og engin hraðari leið er til.',
  /** The index sorts and limits while reading */
  'vision.explain.insight.index-sort-limit':
    'Vísirinn raðar skjölunum og takmarkar fjölda þeirra við lesturinn.',
  /** The plan slices in memory */
  'vision.explain.insight.slice-in-memory':
    'Sneiðin er tekin í minni eftir lestur, ekki sem takmörkun við lestur.',
  /** The in-memory slice when the verdict is that the query cannot be faster */
  'vision.explain.insight.slice-in-memory.cannot-improve':
    'Sneiðin er tekin í minni, eftir lestur. Það er vinnan sem þessi gögn útheimta og engin hraðari leið er til.',
  /** The plan sorts in memory */
  'vision.explain.insight.sort-in-memory':
    'Röðun á sér stað í minni, eftir að allar niðurstöður eru lesnar. Raðaðu eftir eigindum sem vísirinn getur raðað eftir.',
  /** The in-memory sort when the verdict is that the query cannot be faster */
  'vision.explain.insight.sort-in-memory.cannot-improve':
    'Röðun á sér stað í minni, eftir að allar niðurstöður eru lesnar. Það er vinnan sem þessi gögn útheimta og engin hraðari leið er til.',
  /** Link under the plan insights to the guide on fast queries */
  'vision.explain.insights.guide': 'Afkastamikið GROQ',
  /** Heading of the plan insights in the Explain panel */
  'vision.explain.insights.title': 'Það sem sker sig úr',
  /** Shown in the Explain panel while there is a query but an option, the API version, is unfinished */
  'vision.explain.invalid-options': 'Lagaðu API-útgáfuna í Options til að útskýra fyrirspurnina.',
  /** Shown in the Explain panel while there is a query but the params are not valid */
  'vision.explain.invalid-params': 'Lagaðu villurnar í Params til að útskýra fyrirspurnina.',
  /** Button in the Explain panel fetching the query plan */
  'vision.explain.plan': 'Sýna fyrirspurnaráætlun',
  /** Shown when the query plan could not be fetched */
  'vision.explain.plan-failed': 'Ekki tókst að sækja fyrirspurnaráætlunina: {{message}}',
  /** Heading of the query plan in the Explain panel */
  'vision.explain.plan-title': 'Fyrirspurnaráætlun',
  /** Heading of the explanation's list of changes that would make the query faster */
  'vision.explain.suggestions.title': 'Hér eru leiðir til að bæta fyrirspurnina þína',
  /** Verdict of an explanation: the query does slow work, but there is no faster way to get its data */
  'vision.explain.verdict.cannot-improve':
    'Þessi fyrirspurn útheimtir nokkra vinnu, en það er í raun engin hraðari leið til að sækja þessi gögn',
  /** Verdict of an explanation: a change to the query would make it faster */
  'vision.explain.verdict.improvable': 'Þessi fyrirspurn getur verið hraðari',
  /** Verdict of an explanation: the query runs well as it is */
  'vision.explain.verdict.performant': 'Þetta er góð og hröð fyrirspurn',
  /** Toast shown after a code snippet was copied */
  'vision.export-query.copied': 'Kóðabút afritaður á klippiborð',
  /** Label for the button that copies a code snippet */
  'vision.export-query.copy': 'Afrita kóðabút',
  /** Label for the button that copies every file of a code snippet, each under a comment with its path */
  'vision.export-query.copy-all': 'Afrita allar skrár',
  /** Accessible label and tooltip of the icon button in a file's header that copies that file */
  'vision.export-query.copy-file': 'Afrita skrá',
  /** Explanation at the top of the export query dialog */
  'vision.export-query.description':
    'Keyrðu þessa fyrirspurn utan studio með einum af þessum kóðabútum.',
  /** Note under the curl snippet when the query is sent as a request body rather than in the URL */
  'vision.export-query.post-body-note':
    'Fyrirspurnin og færibreyturnar eru samtals {{size}} stafir sem leitarbreytur; frá {{limit}} sendir @sanity/client þær sem JSON-meginmál í stað þess að setja þær í slóðina, og kóðabúturinn gerir það líka.',
  /** Title of the dialog that exports the query as code snippets */
  'vision.export-query.title': 'Flytja út fyrirspurn',
  /** Note under a snippet that reads an API token, because its perspective includes drafts or releases */
  'vision.export-query.token-env-note':
    '{{perspective}} perspective skilar drögum eða útgáfum í release, sem aðeins auðkennd beiðni getur lesið. Stilltu SANITY_API_TOKEN á tóken með lestraraðgangi, eingöngu á þjóninum.',
  /** Toast shown after the generated code was copied */
  'vision.export-types.copied': 'Kóði afritaður á klippiborð',
  /** Label for the button that copies the generated code */
  'vision.export-types.copy': 'Afrita kóða',
  /** Shown in the types dialog when there is neither a schema evaluation nor a result */
  'vision.export-types.empty':
    'Sæktu fyrirspurnina fyrst svo að niðurstaða sé til að leiða tegundir af.',
  /** Why the workspace schema could not be used for the types; shown under the result fallback note */
  'vision.export-types.schema-unavailable':
    'Ekki var hægt að nota schema vinnusvæðisins fyrir þessa fyrirspurn: {{message}}',
  /** Note shown when the types were derived from the fetched result instead of the schema */
  'vision.export-types.source.result':
    'Ályktað út frá sóttu niðurstöðunni, þar sem ekki var hægt að meta fyrirspurnina gegn schema vinnusvæðisins.',
  /** Note shown when the types were derived from the workspace schema */
  'vision.export-types.source.schema':
    'Ályktað út frá schema vinnusvæðisins, á sama hátt og sanity typegen gerir.',
  /** Shown when the schema cannot be evaluated and the shown result belongs to an older query */
  'vision.export-types.stale-result':
    'Niðurstaðan sem sést var sótt fyrir aðra fyrirspurn eða aðrar færibreytur. Sæktu núverandi fyrirspurn fyrst svo að niðurstaða sé til að leiða tegundir af.',
  /** Title of the dialog exporting TypeScript types for the result */
  'vision.export-types.title-typescript': 'Flytja út TypeScript',
  /** Title of the dialog exporting a Zod schema for the result */
  'vision.export-types.title-zod': 'Flytja út Zod',
  /** Button of a library function the query does not declare, which declares it at the top */
  'vision.functions.add': 'Bæta við fyrirspurn',
  /** Shown on a library function the query declares the same way */
  'vision.functions.declared': 'Í þessari fyrirspurn',
  /** Lint action on a call of a library function the query does not declare */
  'vision.functions.editor.add-from-library': 'Lýsa yfir',
  /** Note in a function's hover documentation: the API version it needs */
  'vision.functions.editor.api-version': 'Krefst API-útgáfu {{version}} eða nýrri',
  /** Detail of a completion for a custom function the query declares */
  'vision.functions.editor.completion-declared': 'í þessari fyrirspurn',
  /** Detail of a completion for a library function, which declares it too */
  'vision.functions.editor.completion-library': 'úr safninu þínu',
  /** Note in the hover documentation of a custom function the query declares */
  'vision.functions.editor.declared-on': 'Sérsniðið fall, lýst yfir í línu {{line}}',
  /** Note in the hover documentation of the functions that only work in delta mode */
  'vision.functions.editor.delta-only':
    'Virkar aðeins í delta-ham, þar sem webhooks og Sanity Functions keyra síur sínar',
  /** Button over a selected projection in the query editor, turning it into a custom function */
  'vision.functions.editor.extract': 'Draga út í fall',
  /** Note in the hover documentation of a library function the query does not declare */
  'vision.functions.editor.in-library': 'Í fallasafninu þínu, ekki lýst yfir í þessari fyrirspurn',
  /** Link at the end of a built-in function's hover documentation */
  'vision.functions.editor.reference': 'Handbók um GROQ-föll',
  /** Explanation under the library heading in the Functions panel */
  'vision.functions.library.description':
    'Vistað í þessum vafra fyrir öll dataset verkefnisins. Sjálfvirk útfylling býður þessi föll og lint býður upp á að lýsa yfir falli sem fyrirspurn kallar á.',
  /** Shown in the Functions panel while the library is empty */
  'vision.functions.library.empty':
    'Vistaðu fall sem fyrirspurnin lýsir yfir til að nota það í öðrum fyrirspurnum.',
  /** Heading of the functions library in the Functions panel */
  'vision.functions.library.title': 'Safn',
  /** Shown in the Functions panel while the query declares no custom functions */
  'vision.functions.query.empty':
    'Lýstu yfir sérsniðnum föllum efst í fyrirspurninni, eða settu bendilinn í projection, eins og author->{name}, og ýttu á útdráttarhnappinn yfir ritlinum ({{shortcut}}).',
  /** Heading of the functions the query declares in the Functions panel */
  'vision.functions.query.title': 'Í þessari fyrirspurn',
  /** Removes a function from the library */
  'vision.functions.remove': 'Fjarlægja úr safninu',
  /** Button of a library function the query declares differently, which puts the library's version in */
  'vision.functions.replace': 'Skipta út í fyrirspurn',
  /** Accessible name of a declared function in the Functions panel, which selects it in the editor */
  'vision.functions.reveal': 'Sýna {{name}} í ritlinum',
  /** Button of a function the query declares that is not in the library yet */
  'vision.functions.save': 'Vista í safn',
  /** Shown on a function the query declares the way the library has it */
  'vision.functions.saved': 'Vistað',
  /** Button of a function the query declares differently from the library's version */
  'vision.functions.update': 'Uppfæra safn',
  /** Button over the query editor that opens the bar writing a query from a description */
  'vision.generate.button': 'Búa til',
  /** Closes the generate query bar */
  'vision.generate.close': 'Loka',
  /** Explanation under the generate query field */
  'vision.generate.description':
    'Sanity Agent Actions skrifa GROQ út frá lýsingunni þinni og skjalagerðunum, og Content Lake athugar hverja tilraun; hver tilraun notar eina gervigreindareiningu. Fyrirspurn þessa flipa er leyst af hólmi og keyrð; afturkalla í ritlinum færir fyrri fyrirspurn aftur.',
  /** Shown when no query could be generated, above the reason */
  'vision.generate.failed': 'Ekki tókst að útbúa fyrirspurnina',
  /** Accessible label of the description field in the generate query bar */
  'vision.generate.label': 'Hvað á fyrirspurnin að sækja?',
  /** Opens the last rejected attempt, without running it, to fix it by hand */
  'vision.generate.open-anyway': 'Opna síðustu tilraun',
  /** Placeholder of the description field in the generate query bar */
  'vision.generate.placeholder':
    '10 nýjustu höfundarnir, raðað eftir eftirnafni og síðan eiginnafni',
  /** Shown while the first attempt at a query is written */
  'vision.generate.progress': 'Skrifa fyrirspurnina…',
  /** Shown while a rejected attempt is retried */
  'vision.generate.progress-retry': 'Laga fyrirspurnina (tilraun {{attempt}} af {{max}})…',
  /** Button generating the query */
  'vision.generate.submit': 'Útbúa',
  /** Link at the bottom of a help popover, to the docs page about what it explains */
  'vision.help.read-docs': 'Lesa skjölun',
  /** Heading of the explanation summary an AI improvement of the query followed, in the history */
  'vision.history.ai.explanation': 'Skýring',
  /** In a history entry, what the AI was asked when it fitted the query to the document list */
  'vision.history.ai.fit-document-list':
    'Beðið um að breyta fyrirspurninni svo skjalasýnin geti birt niðurstöðuna',
  /** Heading of the lint findings Fix with AI was asked to fix, in the history */
  'vision.history.ai.lint-findings': 'Lint-niðurstöður',
  /** Where a lint finding Fix with AI was asked to fix is, in the history */
  'vision.history.ai.lint-location': 'Lína {{line}}, dálkur {{column}}',
  /** Heading of the description the user wrote for Generate query or Edit with AI, in the history */
  'vision.history.ai.prompt': 'Fyrirmæli',
  /** Heading of the explanation's suggestions an AI improvement made, in the history */
  'vision.history.ai.suggestions': 'Tillögur',
  /** Badge on a history entry the API CDN answered */
  'vision.history.cdn': 'API CDN',
  /** Badge on a history entry the API CDN answered from its cache */
  'vision.history.cdn-cache-hit': 'CDN skyndiminnistreff',
  /** A history entry whose result differs from the previous result, which is no longer kept */
  'vision.history.changed': 'Breytt',
  /**
   * Toggle on a history entry that shows how its request and result differ from the previous
   * successful fetch
   */
  'vision.history.changes': 'Breytingar',
  /** Shown instead of the changes when they could not be loaded or rendered */
  'vision.history.changes-failed': 'Ekki tókst að sýna breytingarnar.',
  /** Button retrying to show the changes of a history entry */
  'vision.history.changes-retry': 'Reyna aftur',
  /** Above the changes of a history entry: the fetch they are compared with */
  'vision.history.compared-with': 'Borið saman við sóknina kl. {{time}}',
  /**
   * Label of the diff of the GROQ query in the changes of a history entry an AI action wrote: the
   * query the action started from, and the one it wrote
   */
  'vision.history.diff.ai-query': 'Fyrirspurn fyrir og eftir gervigreind',
  /** Label of the diff of the GROQ params in a history entry's changes */
  'vision.history.diff.params': 'Færibreytur',
  /** Label of the diff of the GROQ query in a history entry's changes */
  'vision.history.diff.query': 'Fyrirspurn',
  /** Instead of the query diff, when the two queries only differ in whitespace and line breaks */
  'vision.history.diff.query-formatting-only': 'Aðeins sniðið breyttist',
  /** Label of the diff of the query result in a history entry's changes */
  'vision.history.diff.result': 'Niðurstaða',
  /**
   * Label of the diff of the request URL in a history entry's changes: the API host, version and
   * dataset, and options such as the perspective
   */
  'vision.history.diff.url': 'Slóð beiðni',
  /** Empty state of the history panel */
  'vision.history.empty': 'Engu hefur verið sótt enn',
  /** Status label for a failed fetch in the history */
  'vision.history.failed': 'Mistókst',
  /** Button putting the hidden fields back into the diff out of a history entry's changes */
  'vision.history.hide-hidden': 'Fela þá',
  /** Next to a history entry's changes: the fields the diff leaves out */
  'vision.history.hiding': 'Felur {{fields}}',
  /** A history entry whose result only differs from the previous one in hidden fields */
  'vision.history.only-hidden-changed': 'Aðeins falin reitir breyttust',
  /** History reason: Edit with AI changed the tab's query as the user described, and ran it */
  'vision.history.reason.ai.edit': 'Breytt með gervigreind',
  /** History reason: AI rewrote the query so its result lists documents, and ran it */
  'vision.history.reason.ai.fit-document-list': 'Uppfært fyrir skjalalistann með gervigreind',
  /** History reason: Fix with AI in the Lint panel fixed the query's lint findings, and ran it */
  'vision.history.reason.ai.fix-lint': 'Lint-vandamál lagfærð með gervigreind',
  /** History reason: Generate query wrote a query from the user's description, and ran it */
  'vision.history.reason.ai.generate': 'Búið til með gervigreind',
  /** History reason: Improve query made the explanation's suggestions to the query, and ran it */
  'vision.history.reason.ai.improve': 'Bætt með gervigreind út frá skýringunni',
  /** History reason: a tab opened with a generated query fetched it */
  'vision.history.reason.generated': 'Mynduð fyrirspurn',
  /** History reason: a link to the tool named a query URL, which opened in a tab and ran */
  'vision.history.reason.link': 'Opnaður tengill',
  /** History reason: a live event matched the query's sync tags */
  'vision.history.reason.live': 'Bein uppfærsla',
  /** History reason: the live connection asked every client to refetch */
  'vision.history.reason.live-restart': 'Bein tenging endurræst',
  /** History reason: a saved query was loaded into a tab that refetches automatically */
  'vision.history.reason.load': 'Fyrirspurn hlaðin',
  /** History reason: the fetch button was pressed */
  'vision.history.reason.manual': 'Sækja-hnappur',
  /** History reason: dataset, API version or perspective changed while refetching automatically */
  'vision.history.reason.options': 'Valkostum breytt',
  /** History reason: a query URL was pasted into the tab, which runs it */
  'vision.history.reason.paste': 'Límd slóð',
  /** History reason: a tab that refetches automatically was opened again, or the studio reloaded */
  'vision.history.reason.resume': 'Sjálfvirk endursókn hófst aftur',
  /** History reason: the keyboard shortcut was used */
  'vision.history.reason.shortcut': 'Flýtilykill',
  /** A history entry whose result is the same as the previous result, for a changed request */
  'vision.history.same-result': 'Sama niðurstaða',
  /** Button showing the hidden fields in a history entry's changes */
  'vision.history.show-hidden': 'Sýna þá',
  /** Next to a history entry's changes while the hidden fields are shown */
  'vision.history.showing-hidden': 'Sýni {{fields}}, falið sjálfgefið',
  /** A history entry whose result, or the previous one, is too large to compare */
  'vision.history.too-large': 'Of stórt til að bera saman',
  /** A history entry whose result is the same as the previous result */
  'vision.history.unchanged': 'Engar breytingar',
  /** Shown in the Lint panel while the query has no lint findings */
  'vision.lint.empty':
    'Engar lint-niðurstöður. Vandamál sem GROQ lint-forritið finnur í fyrirspurninni birtast hér á meðan þú skrifar; veldu eitt til að velja það í ritlinum.',
  /** Button in the Lint panel that fixes the listed problems with Agent Actions */
  'vision.lint.fix': 'Laga með gervigreind',
  /** Shown when the lint problems could not be fixed, above the reason */
  'vision.lint.fix.failed': 'Ekki tókst að laga vandamálin',
  /** Opens the last rejected fix, without running it, to finish by hand */
  'vision.lint.fix.open-anyway': 'Opna síðustu tilraun',
  /** Shown while the fixed query is written */
  'vision.lint.fix.progress': 'Laga fyrirspurnina…',
  /** Button in the Lint panel when every listed problem has a suggestion, which it writes in place without Agent Actions */
  'vision.lint.fix.suggestions': 'Beita tillögum',
  /** Where a lint finding sits in the query, shown under its message */
  'vision.lint.position': 'Lína {{line}}, dálkur {{column}}',
  /** Where a lint finding caused by a param's value is: the param, and the item in it (`type`, `types[1]`) */
  'vision.lint.position-param': 'Params · {{param}}',
  /** Severity badge of a lint finding */
  'vision.lint.severity.error': 'Villa',
  /** Severity badge of a lint finding */
  'vision.lint.severity.hint': 'Ábending',
  /** Severity badge of a lint finding */
  'vision.lint.severity.info': 'Upplýsingar',
  /** Severity badge of a lint finding */
  'vision.lint.severity.warning': 'Viðvörun',
  /** Lint action writing the type, field or operator a schema finding suggests */
  'vision.lint.use-suggestion': 'Nota {{suggestion}}',
  /** Button in the request column's action bar that refetches automatically */
  'vision.live.button': 'Lifandi sókn',
  /** Tooltip of the Live button while automatic refetching is off */
  'vision.live.button.start': 'Sækja aftur í hvert sinn sem skjölin í niðurstöðunni breytast',
  /** Tooltip of the Stop live button, while the tab refetches automatically */
  'vision.live.button.stop':
    'Hætta að sækja þegar skjölin í niðurstöðunni breytast. Sækja sækir áfram þegar beðið er um, fyrir niðurstöður sem skjalabreytingar hafa ekki áhrif á, eins og now()',
  /** Error shown when the live connection breaks */
  'vision.live.error': 'Lifandi uppfærslur aftengdust: {{message}}',
  /** The Live fetch button while the tab refetches automatically, stopping it */
  'vision.live.stop': 'Stöðva lifandi sókn',
  /** Button in the Mutate panel adding a mutation to the list */
  'vision.mutate.add': 'Bæta við breytingu',
  /** Adds a mutation creating a document, with the type of the result's first document */
  'vision.mutate.add.create': 'Búa til skjal',
  /** Adds a mutation deleting a document, its ID to fill in */
  'vision.mutate.add.delete': 'Eyða skjali',
  /** Adds a mutation deleting the documents of the shown result */
  'vision.mutate.add.delete-result': 'Eyða skjölunum í niðurstöðunni',
  /** Adds a mutation patching a document, its ID to fill in */
  'vision.mutate.add.patch': 'Uppfæra skjal (patch)',
  /** Adds a mutation patching the documents of the shown result */
  'vision.mutate.add.patch-result': 'Uppfæra skjölin í niðurstöðunni (patch)',
  /** Shown once the mutations were applied */
  'vision.mutate.applied':
    'Framkvæmt á {{dataset}} í færslunni {{transactionId}}. Fjöldi breyttra skjala: {{count}}.',
  /** Button applying the mutations a dry run showed */
  'vision.mutate.apply': 'Beita á {{dataset}}',
  /** Heading of the error shown when applying the mutations failed */
  'vision.mutate.apply-failed': 'Breytingunum var ekki beitt',
  /** Next to Apply while the mutations as they are have had no dry run */
  'vision.mutate.apply-needs-preview':
    'Beiting sendir það sem prufukeyrsla sýndi: keyrðu eina fyrst.',
  /** Option giving array items without a _key one */
  'vision.mutate.auto-keys': 'Bæta _key við færslur í fylkjum sem hafa engan',
  /** Under the option giving array items a _key */
  'vision.mutate.auto-keys.description':
    'Stúdíóið þarf lykil á hverri færslu í fylki til að geta breytt henni.',
  /** Button showing a document's changes in the dry run */
  'vision.mutate.changes': 'Breytingar',
  /** Shown instead of a document's changes when they could not be loaded or rendered */
  'vision.mutate.changes-failed': 'Ekki tókst að sýna breytingarnar.',
  /** Button retrying to show a document's changes */
  'vision.mutate.changes-retry': 'Reyna aftur',
  /** What the Mutate panel does */
  'vision.mutate.description':
    'Skrifaðu mutations eins og Mutations API tekur við þeim, í lista: create, createOrReplace, createIfNotExists, delete og patch, eftir auðkenni eða með GROQ fyrirspurn. Prufukeyrsla sýnir hvað þær myndu gera við hvert skjal án þess að breyta neinu; Beita skrifar þær síðan í dataset í einni færslu með þínum aðgangi.',
  /** What the API says went wrong with one of the mutations */
  'vision.mutate.failure-item': 'Mutation {{index}}: {{message}}',
  /** Tooltip and accessible label of the button opening the generate mutations field */
  'vision.mutate.generate.button': 'Útbúa mutations',
  /** Explanation under the generate mutations field */
  'vision.mutate.generate.description':
    'Sanity Agent Actions skrifa mutations út frá lýsingu þinni, skjölunum í niðurstöðunni og gerðum þeirra, og prufukeyrsla athugar hverja tilraun; hver tilraun notar eina gervigreindareiningu. Þær koma í stað mutations hér, og afturkalla færir þær til baka; ekkert er skrifað fyrr en þú beitir þeim.',
  /** Shown when no mutations could be generated, above the reason */
  'vision.mutate.generate.failed': 'Ekki tókst að útbúa mutations',
  /** Accessible label of the description field in the generate mutations bar */
  'vision.mutate.generate.label': 'Hvað eiga mutations að gera?',
  /** Placeholder of the description field in the generate mutations bar */
  'vision.mutate.generate.placeholder': 'Breyta titli skjalanna í niðurstöðunni í foobar',
  /** Shown while the first attempt at the mutations is written */
  'vision.mutate.generate.progress': 'Skrifa mutations…',
  /** Shown while an attempt the dry run turned down is retried */
  'vision.mutate.generate.progress-retry': 'Laga mutations (tilraun {{attempt}} af {{max}})…',
  /** Under the dry run: the fields the diffs leave out */
  'vision.mutate.hiding': 'Breytingarnar sleppa {{fields}}, eins og History gerir.',
  /** Shown when the mutations are not valid JSON */
  'vision.mutate.invalid-json': 'Mutations eru ekki gilt JSON: {{message}}',
  /** Shown when a mutation does not name exactly one thing to do */
  'vision.mutate.invalid-mutation':
    'Mutation {{index}} þarf nákvæmlega eitt af create, createOrReplace, createIfNotExists, delete eða patch.',
  /** Label of the mutations editor */
  'vision.mutate.mutations': 'Mutations',
  /** The dry run touched no documents */
  'vision.mutate.no-documents': 'Mutations snerta engin skjöl.',
  /** Shown when the JSON is not a list of mutations */
  'vision.mutate.not-a-list':
    'Skrifaðu lista af mutations, stakt mutation eða beiðnibol með lista af mutations.',
  /** Under the dry run when it touched more documents than it compares */
  'vision.mutate.not-shown':
    'Fjöldi annarra skjala sem einnig var hreyft við en eru ekki borin saman hér: {{count}}',
  /** A document the mutations create */
  'vision.mutate.operation.create': 'Búa til',
  /** A document the mutations delete */
  'vision.mutate.operation.delete': 'Eyða',
  /** A document the mutations touch without changing its content */
  'vision.mutate.operation.none': 'Engin breyting',
  /** A document the mutations change */
  'vision.mutate.operation.update': 'Uppfæra',
  /** Button running the mutations as a dry run */
  'vision.mutate.preview': 'Prufukeyrsla',
  /** Heading of the error shown when the dry run failed */
  'vision.mutate.preview-failed': 'Prufukeyrslan mistókst',
  /** Heading of the dry run's outcome */
  'vision.mutate.preview-heading': 'Prufukeyrsla',
  /** Shown over a dry run made for other mutations, another dataset or other options */
  'vision.mutate.stale':
    'Mutations, dataset eða valkostir breyttust eftir þessa prufukeyrslu. Keyrðu hana aftur til að beita þeim.',
  /** How many documents the dry run changes and leaves as they are */
  'vision.mutate.summary': 'Breytt: {{changed}} · Óbreytt: {{unchanged}}',
  /** In the Response panel: whether a cache answered the query */
  'vision.network.cache': 'Skyndiminni',
  /** The API CDN answered from its cache */
  'vision.network.cache.hit': 'Fannst',
  /** Under the details of a CDN cache hit */
  'vision.network.cache.hit-explained':
    'CDN svaraði með svari sem það hafði í skyndiminni, frá stað nálægt þér; fyrirspurnin náði ekki til API.',
  /** The API CDN answered with a response this session had not seen */
  'vision.network.cache.miss': 'Fannst ekki, eftir því sem þessi seta getur séð',
  /** The API answered, which caches nothing */
  'vision.network.cache.none': 'Ekkert, API svarar hverri beiðni með fersku efni',
  /** In the Response panel: the round trip, from sending the query to the end of the response */
  'vision.network.end-to-end-time': 'Heildartími',
  /** In the Response panel: the endpoint that answered */
  'vision.network.endpoint': 'Svarað af',
  /** The live API answered */
  'vision.network.endpoint.api': 'API',
  /** The API CDN answered */
  'vision.network.endpoint.cdn': 'API CDN',
  /** In the Response panel: the time the query took on the server */
  'vision.network.execution-time': 'Keyrslutími',
  /** In the Response panel: the HTTP method the query was sent with */
  'vision.network.method': 'Aðferð',
  /** The query and its params went in the URL */
  'vision.network.method.get': 'GET, með fyrirspurn og færibreytum í slóðinni',
  /** The query and its params went in the request body */
  'vision.network.method.post': 'POST, með fyrirspurn og færibreytum sem JSON-bol',
  /** Under the method of a POST request: why the query was not sent in the URL */
  'vision.network.method.post-explained':
    'Fyrirspurnin og færibreyturnar eru samtals {{size}} stafir sem leitarfæribreytur; frá {{limit}} sendir @sanity/client þær sem JSON-bol, þar sem API takmarkar lengd slóðar. Valkostirnir verða áfram í slóðinni.',
  /** In the Response panel: the region the query ran in */
  'vision.network.region': 'Fyrirspurn keyrð í',
  /** The response did not say where the query ran */
  'vision.network.region.unknown': 'Ekki gefið upp',
  /**
   * In the Response panel: the round trip and the time on the server
   * @deprecated no longer in use
   */
  'vision.network.timing': 'Tími',
  /** In the Response panel: the trace of the request, for Sanity support */
  'vision.network.trace': 'Rakningarauðkenni',
  /** Tooltip next to the endpoint in the Response panel while queries go to the API */
  'vision.network.use-cdn-hint':
    'Kveiktu á „Use the API CDN“ í Options til að senda fyrirspurnir í gegnum CDN.',
  /** Names the info button that shows how to send queries through the API CDN */
  'vision.network.use-cdn-hint.label': 'Um API CDN',
  /** Label of the browser's marker on the Response panel's globe, placed from its time zone */
  'vision.network.you': 'Þú',
  /** Heading of the API version list's dated versions, below its Today option */
  'vision.options.api-version.dated': 'Dagsettar útgáfur',
  /** Under vX in the API version list */
  'vision.options.api-version.experimental': 'Tilraunakennt',
  /** Under v1 in the API version list */
  'vision.options.api-version.legacy': 'Eldra, ekki mælt með',
  /** Under the first option of the API version list, which is today's date */
  'vision.options.api-version.today': 'Í dag',
  /** Under the API version content variants need, in the API version list */
  'vision.options.api-version.variants': 'Nauðsynlegt fyrir afbrigði',
  /** The first and default option of the dataset, perspective and variant menus, which follows the workspace and navbar */
  'vision.options.auto': 'Sjálfvirkt',
  /** What a picker's button shows while Auto is selected; the name is what Auto resolves to */
  'vision.options.auto.button': 'Sjálfvirkt ({{name}})',
  /** Label of the Options field that holds the API CDN switch */
  'vision.options.caching-label': 'Skyndiminni',
  /** Under the dataset menu's Auto option: the workspace's dataset, which it follows */
  'vision.options.dataset.auto.subtitle': 'Dataset vinnusvæðis: {{dataset}}',
  /** Shown in the dataset menu when the search matches no dataset */
  'vision.options.dataset.no-matches': 'Engin dataset passa',
  /** Heading of the dataset menu's datasets no workspace of this project uses */
  'vision.options.dataset.other-datasets': 'Önnur dataset',
  /** Placeholder of the search field at the top of the dataset menu */
  'vision.options.dataset.search-placeholder': 'Leita í datasets',
  /** Heading of the dataset menu's datasets the other workspaces of this project use */
  'vision.options.dataset.workspace-datasets': 'Dataset vinnusvæðis',
  /** Label for the "Include content source map" switch */
  'vision.options.include-source-map': 'Hafa með content source map',
  /** Description for the "Include content source map" switch, in its info tooltip */
  'vision.options.include-source-map.description':
    'Bætir resultSourceMap við svarið, sýnt í flipanum Content Source Map.',
  /** Under the perspective menu's Auto option; the name is the navbar's perspective */
  'vision.options.perspective.auto.subtitle': 'Fylgir studio: {{name}}',
  /** Under the perspective menu's API default option while the API version does not parse */
  'vision.options.perspective.default.subtitle': 'Það sem API útgáfan notar sjálfgefið',
  /**
   * Under the perspective menu's API default option: the perspective the API applies to a query
   * without one, for the selected API version
   */
  'vision.options.perspective.default.subtitle-for-version':
    'Sjálfgefið {{perspective}} í API útgáfu {{apiVersion}}',
  /** Names the help button beside the perspective menu, which explains perspectives */
  'vision.options.perspective.help': 'Um perspectives',
  /** Heading of the perspective menu's group of perspectives only Vision offers */
  'vision.options.perspective.more': 'Fleiri perspectives',
  /** Shown in the perspective menu when the search matches no perspective */
  'vision.options.perspective.no-matches': 'Engin perspective samsvara',
  /**
   * Notice in Options while the API version is too old for any perspective, so queries go out
   * without one. The perspective is named as the perspective select names it; the required
   * version is the first one that takes perspectives.
   */
  'vision.options.perspective.not-sent':
    'Perspective {{perspective}} er ekki sent: API-útgáfa {{apiVersion}} styður ekki perspectives, þannig að fyrirspurnir keyra án þess. Notaðu {{requiredApiVersion}} eða nýrri útgáfu til að beita því.',
  /**
   * Notice in Options while the API version is too old for release perspectives (a pinned
   * release, scheduled drafts), so queries go out without a perspective. The required version is
   * the first one that takes releases in a perspective.
   */
  'vision.options.perspective.not-sent-release':
    'Perspective {{perspective}} er ekki sent: API-útgáfa {{apiVersion}} styður ekki release perspectives, þannig að fyrirspurnir keyra án þess. Notaðu {{requiredApiVersion}} eða nýrri útgáfu til að beita því.',
  /** Under the perspective menu's raw option */
  'vision.options.perspective.raw.subtitle':
    'Öll skjöl eins og þau eru vistuð, að meðtöldum uppkastum og útgáfum',
  /** Placeholder of the search field at the top of the perspective menu */
  'vision.options.perspective.search-placeholder': 'Leita að perspectives',
  /** Label of the switch that sends queries to the API CDN */
  'vision.options.use-cdn': 'Nota API CDN',
  /** Note in the API CDN switch's info tooltip while the studio signs in with a cookie */
  'vision.options.use-cdn.anonymous':
    'Þetta studio skráir þig inn með vafraköku, sem API CDN fær aldrei: það svarar eins og það myndi svara nafnlausum gesti, með því sem opinbert dataset sýnir.',
  /**
   * Why the API CDN is asked for but not used: the perspective is the one the perspective
   * select shows, such as "Global (drafts)"
   */
  'vision.options.use-cdn.blocked':
    'API CDN þjónar hvorki uppköstum né releases, þannig að fyrirspurnir með perspective {{perspective}} fara á API. Með published eða raw nota þær CDN.',
  /** Heading of the notice shown while the perspective keeps queries off the API CDN */
  'vision.options.use-cdn.blocked.title': 'Fyrirspurnir fara á API, ekki CDN',
  /** Description of the API CDN switch, in its info tooltip */
  'vision.options.use-cdn.description':
    'Sendir fyrirspurnina á API CDN, eins og useCdn: true í @sanity/client, með perspectives published og raw: uppköst og releases fara alltaf á API. Svör eru geymd í skyndiminni í allt að eina mínútu; Response-spjaldið sýnir hvenær svar kom úr skyndiminni.',
  /** The short line under the API CDN switch; the rest is in its tooltip */
  'vision.options.use-cdn.summary': 'Svör úr skyndiminni, fyrir published og raw',
  /** Button in the API CDN notice switching the tab to the published perspective */
  'vision.options.use-cdn.use-published': 'Nota published perspective',
  /** Label of the variant field */
  'vision.options.variant-label': 'Afbrigði',
  /** Under the variant menu's Auto option; the name is the navbar's variant */
  'vision.options.variant.auto.subtitle': 'Fylgir studio: {{name}}',
  /** Under the variant menu's Auto option while the navbar has no variant selected */
  'vision.options.variant.auto.subtitle-none': 'Fylgir studio, sem hefur ekkert valið',
  /** Variant option sending no variant */
  'vision.options.variant.none': 'Ekkert',
  /** Under the variant menu's None option */
  'vision.options.variant.none.subtitle': 'Fyrirspurnir án afbrigðis',
  /**
   * Accessible name of the chip in the request column's action bar while the tab queries another
   * dataset than the workspace; the chip shows a database icon and the dataset name
   */
  'vision.overrides.dataset.button': 'Dataset {{dataset}}',
  /** Tooltip of the dataset override chip */
  'vision.overrides.dataset.tooltip':
    'Dataset {{dataset}} er frábrugðið dataset vinnusvæðisins {{workspaceDataset}}. Veldu til að breyta því í Options.',
  /**
   * Accessible name of the chip in the request column's action bar while the tab's perspective
   * differs from the navbar's; the chip shows the perspective menu's icon and the perspective name
   */
  'vision.overrides.perspective.button': 'Perspective {{perspective}}',
  /** Tooltip of the perspective override chip; both names as the perspective select shows them */
  'vision.overrides.perspective.tooltip':
    'Perspective {{perspective}} er frábrugðið almenna perspective {{globalPerspective}}. Veldu til að breyta því í Options.',
  /** Chip in the request column's action bar while the tab sends no variant but the navbar has one */
  'vision.overrides.variant.button': 'Ekkert afbrigði',
  /** Tooltip of the variant override chip */
  'vision.overrides.variant.tooltip':
    'Fyrirspurnir senda ekkert afbrigði, sem er frábrugðið almenna afbrigðinu {{variant}}. Veldu til að breyta því í Options.',
  /** Accessible label for collapsing a bottom panel */
  'vision.panel.collapse': 'Fella saman spjald',
  /** Label of the Delta tab in the response panel, which tests the query in delta mode */
  'vision.panel.delta': 'Delta',
  /** Accessible label for expanding a bottom panel */
  'vision.panel.expand': 'Stækka spjald',
  /** Label of the "Explain" tab in the response panel: the query plan and an explanation */
  'vision.panel.explain': 'Útskýra',
  /** Label of the Functions tab in the request panel */
  'vision.panel.functions': 'Föll',
  /** Label of the "History" tab in the response panel */
  'vision.panel.history': 'Saga',
  /** Label of the "Lint" tab in the request panel, listing the query's lint findings */
  'vision.panel.lint': 'Lint',
  /** Label of the Lint tab when the query has findings. `count` is how many */
  'vision.panel.lint-count': 'Lint ({{count}})',
  /** Label of the Mutate tab in the response panel, which runs and applies mutations */
  'vision.panel.mutate': 'Breyta',
  /** Label of the "Options" panel in the request column */
  'vision.panel.options': 'Valkostir',
  /** Label of the "Response" tab in the response panel */
  'vision.panel.response': 'Svar',
  /** Label of the "Content Source Map" tab in the response panel */
  'vision.panel.source-map': 'Content Source Map',
  /** Button adding an item to a list param in the params form */
  'vision.params-form.add-item': 'Bæta við atriði',
  /** Placeholder of a params form field that takes any JSON value */
  'vision.params-form.any-placeholder':
    'Hvaða JSON-gildi sem er; annar texti er sendur sem strengur',
  /** Accessible label of the button setting a param the query treats as optional to null */
  'vision.params-form.clear': 'Setja ${{name}} á null',
  /** Accessible label of the info icon showing a params form field's type and usages */
  'vision.params-form.details': 'Um ${{name}}',
  /** Shown in the params form when the query uses no params */
  'vision.params-form.empty': 'Fyrirspurnin notar engar breytur. Hvert $name í henni fær reit hér.',
  /** Shown in the params form while the params JSON cannot be parsed */
  'vision.params-form.invalid-json':
    'Breyturnar eru ekki gilt JSON. Lagaðu þær í JSON-sýninni til að breyta þeim hér.',
  /** A boolean param's value is not true or false; it is sent anyway */
  'vision.params-form.invalid.boolean': 'Hvorki true né false; sent sem {{value}}',
  /** A document type param's value is not a document type of the workspace; it is sent anyway */
  'vision.params-form.invalid.document-type': 'Ekki skjalagerð í þessu vinnusvæði; sent samt',
  /** A whole number param (a slice bound, a count, a field of whole numbers) holds a fraction */
  'vision.params-form.invalid.integer': 'Ekki heiltala; sent samt',
  /** A list param's value is not a list; it is sent anyway */
  'vision.params-form.invalid.list': 'Ekki listi; sent sem {{value}}',
  /** A number param's value is above the largest value the query or the schema takes */
  'vision.params-form.invalid.max': 'Meira en {{max}}; sent samt',
  /** A number param's value is below the smallest value the query or the schema takes */
  'vision.params-form.invalid.min': 'Minna en {{min}}; sent samt',
  /** A number param's value is not a number; it is sent anyway */
  'vision.params-form.invalid.number': 'Ekki tala; sent sem texti',
  /** A param's value is not one of the values the schema allows; it is sent anyway */
  'vision.params-form.invalid.option': 'Ekki eitt af þekktu gildunum; sent samt',
  /** A text param's value is not text; it is sent anyway */
  'vision.params-form.invalid.string': 'Ekki texti; sent sem {{value}}',
  /** Accessible label of an item input of a list param in the params form */
  'vision.params-form.item-label': '${{name}}, atriði {{index}}',
  /** Placeholder of an item input of a list param in the params form */
  'vision.params-form.item-placeholder': 'Atriði',
  /**
   * Shown under a list param in the Form view when it has more items than the form renders.
   * Switch to the JSON view to edit the rest.
   */
  'vision.params-form.list-truncated':
    'Fjöldi atriða sýndur: {{shown}} af {{count}}. Skiptu yfir í JSON til að breyta hinum.',
  /** Shown in the params form when the workspace schema could not be read */
  'vision.params-form.no-schema':
    'Tegundir koma eingöngu úr fyrirspurninni: ekki var hægt að lesa skema vinnusvæðisins.',
  /** Shown in the params form while the params JSON is valid but not an object, such as a list; fields would replace it */
  'vision.params-form.not-an-object':
    'Færibreyturnar eru ekki JSON-hlutur, þess vegna eru þær sendar sem {}. Breyttu þeim í hlut í JSON-sýninni til að breyta þeim hér.',
  /** Placeholder of a params form field without a value, and the state of an unset boolean */
  'vision.params-form.not-set': 'Ekki stillt',
  /** Placeholder of a params form field whose param is null; typing sends text instead */
  'vision.params-form.null': 'null',
  /** Accessible label of the preview of an object param, which opens a dialog to edit its keys */
  'vision.params-form.object.edit': 'Breyta {{name}}',
  /** In the dialog of an object param whose keys are neither read by the query nor set */
  'vision.params-form.object.empty':
    'Fyrirspurnin les enga lykla þessarar færibreytu. Notaðu JSON færibreytanna til að bæta einhverjum við.',
  /** Button removing a param the query does not use from the params */
  'vision.params-form.remove': 'Fjarlægja',
  /** Button removing every param the query does not use from the params */
  'vision.params-form.remove-all': 'Fjarlægja allt',
  /** Accessible label of the button removing an item from a list param */
  'vision.params-form.remove-item': 'Fjarlægja atriði',
  /** Tooltip of the alert icon of a params form field whose param has no value */
  'vision.params-form.required': 'Fyrirspurnin mistekst þar til þessi færibreyta hefur gildi',
  /** Shown in the params form when the query does not parse */
  'vision.params-form.syntax-error':
    'Fyrirspurnin þáttast ekki, þess vegna eru færibreytur hennar listaðar án tegunda.',
  /** In the details tooltip of a params form field: the type of value the query expects */
  'vision.params-form.type-detail': 'tegund: {{type}}',
  /** Type hint of a params form field: any JSON value */
  'vision.params-form.type.any': 'hvaða JSON-gildi sem er',
  /** Type hint of a params form field: true or false */
  'vision.params-form.type.boolean': 'true eða false',
  /** Type hint of a params form field: an ISO 8601 date and time */
  'vision.params-form.type.datetime': 'dagsetning og tími (ISO 8601)',
  /** Type hint of a params form field: a document ID */
  'vision.params-form.type.document-id': 'skjalaauðkenni',
  /** Type hint of a params form field: one of the workspace's document types */
  'vision.params-form.type.document-type': 'skjalagerð',
  /** Type hint of a params form field: a whole number */
  'vision.params-form.type.integer': 'heiltala',
  /** Type hint of a params form field: a list of values */
  'vision.params-form.type.list': 'listi, hvert {{type}}',
  /** Type hint of a params form field: a number with a largest value */
  'vision.params-form.type.max': '{{type}}, að hámarki {{max}}',
  /** Type hint of a params form field: a number with a smallest value */
  'vision.params-form.type.min': '{{type}}, að minnsta kosti {{min}}',
  /** Type hint of a params form field: a number */
  'vision.params-form.type.number': 'tala',
  /** Type hint of a params form field: an object whose keys the query reads */
  'vision.params-form.type.object': 'hlutur',
  /** Type hint of a params form field: one of the values the schema allows */
  'vision.params-form.type.options': '{{type}}, eitt af leyfðum gildum (fjöldi: {{count}})',
  /** Type hint of a params form field: a number between a smallest and a largest value */
  'vision.params-form.type.range': '{{type}}, frá {{min}} til {{max}}',
  /** Type hint of a params form field: text */
  'vision.params-form.type.string': 'texti',
  /** Accessible label of the info icon by the unused params heading, about where types come from */
  'vision.params-form.types-details': 'Um tegundir færibreyta',
  /** Heading of the params the query does not use, listed in the params form */
  'vision.params-form.unused': 'Ekki notað af fyrirspurninni',
  /** Before the expressions that use a param, in the params form */
  'vision.params-form.used-in': 'Notað í',
  /** Accessible label of the `…` menu next to the params view tabs */
  'vision.params.actions': 'Aðgerðir færibreyta',
  /** Accessible label of the button next to the params view tabs that copies the params */
  'vision.params.copy': 'Afrita færibreytur',
  /** Accessible name of the params JSON editor */
  'vision.params.editor': 'Færibreytur fyrirspurnar, JSON',
  /** Menu item in the params `…` menu exporting TypeScript types for the params */
  'vision.params.export-typescript': 'Flytja út TypeScript…',
  /** Tooltip of the params export menu items when the query uses no params */
  'vision.params.export-unavailable':
    'Fyrirspurnin notar engar færibreytur til að flytja út tegundir fyrir',
  /** Menu item in the params `…` menu exporting a Zod schema for the params */
  'vision.params.export-zod': 'Flytja út Zod…',
  /** Note at the top of the dialog exporting types for the params */
  'vision.params.export.source':
    'Ályktað út frá því hvernig fyrirspurnin notar hverja færibreytu, miðað við skema vinnusvæðisins, á sama hátt og færibreytuformið gerir tegundir þeirra.',
  /** Shown in the params export dialog when the workspace schema could not be read */
  'vision.params.export.source-no-schema':
    'Ályktað út frá því hvernig fyrirspurnin notar hverja færibreytu. Ekki tókst að lesa skema vinnusvæðisins, þannig að færibreytur sem eru bornar saman við reiti fá aðeins þá tegund sem fyrirspurnin gefur til kynna.',
  /** Caution in the params export dialog when the query does not parse */
  'vision.params.export.syntax-error':
    'Fyrirspurnin þáttast ekki, þannig að færibreytur hennar eru af tegundinni unknown þar til hún gerir það.',
  /** Title of the dialog exporting TypeScript types for the params */
  'vision.params.export.title-typescript': 'Flytja færibreytur út sem TypeScript',
  /** Title of the dialog exporting a Zod schema for the params */
  'vision.params.export.title-zod': 'Flytja færibreytur út sem Zod',
  /** Accessible label of the button next to the params view menu that reformats the params JSON */
  'vision.params.format': 'Forsníða færibreytur',
  /** Accessible label of the params view dropdown, with the view it shows such as JSON */
  'vision.params.view.button': 'Breyta færibreytum sem: {{view}}',
  /** Menu item editing the params as a form inferred from the query */
  'vision.params.view.form': 'Eyðublað',
  /** Menu item editing the params as JSON */
  'vision.params.view.json': 'JSON',
  /** Accessible label of the menu switching how the params are edited */
  'vision.params.view.label': 'Breyta færibreytum sem',
  /** Toast shown after a query URL was pasted and loaded into the tab */
  'vision.paste.parsed': 'Fyrirspurn hlaðin úr límdri vefslóð',
  /** Toast shown after a curl command for a query was pasted and loaded into the tab */
  'vision.paste.parsed-curl': 'Fyrirspurn hlaðin úr límdri cURL skipun',
  /** Toast shown when a pasted URL used a content variant the tab does not send */
  'vision.paste.unavailable-variant':
    'Límda vefslóðin notaði afbrigðið „{{variant}}“. Veldu það á yfirlitsstikunni til að keyra fyrirspurnina með því.',
  /** Toast shown when the dataset of a pasted URL is not available here */
  'vision.paste.unknown-dataset':
    'Gagnasafnið (dataset) „{{dataset}}“ í límdu vefslóðinni er ekki tiltækt hér, núverandi er haldið.',
  /** Toast shown when the perspective of a pasted URL cannot be used */
  'vision.paste.unsupported-perspective':
    'Perspective í límdu slóðinni er ekki studd hér, núverandi er haldið.',
  /** Toast shown when a pasted URL used a content variant, but this workspace has variants switched off */
  'vision.paste.variants-disabled':
    'Límda slóðin notaði afbrigðið „{{variant}}“; afbrigði eru slökkt í þessu vinnusvæði, þannig að fyrirspurnin keyrir án þess.',
  /** Accessible label for the query actions menu */
  'vision.query.actions': 'Aðgerðir fyrirspurnar',
  /** Tooltip when automatic refetching is not available for the API version */
  'vision.query.auto-refetch.unsupported':
    'Sjálfvirk endursókn krefst API-útgáfu v2021-03-25 eða nýrri.',
  /** Accessible label of the button in the query editor's corner that copies the query */
  'vision.query.copy': 'Afrita fyrirspurn',
  /** Accessible name of the query editor */
  'vision.query.editor': 'GROQ query',
  /** Menu item opening the export query dialog */
  'vision.query.export': 'Flytja út fyrirspurn…',
  /** Accessible label of the button in the query editor's corner that reformats the query */
  'vision.query.format': 'Sníða fyrirspurn',
  /** Toast shown when the query could not be reformatted */
  'vision.query.prettify.failed': 'Ekki tókst að sníða fyrirspurnina',
  /** The Fetch button while a fetch is running, stopping it; paired with Stop live */
  'vision.query.stop': 'Stöðva',
  /** Tooltip and accessible label of the Stop button, which stops the running fetch only */
  'vision.query.stop.description': 'Stöðva sókn gagna',
  /**
   * Button next to Fetch in the classic tool that switches to the redesigned one
   * @deprecated no longer in use
   */
  'vision.redesign.try': 'Prófa nýju hönnunina',
  /**
   * Tooltip of the button next to Fetch in the classic tool that switches to the redesign
   * @deprecated no longer in use
   */
  'vision.redesign.try.description':
    'Skipta yfir í endurhannaða Vision, í beta. Þú getur skipt til baka hvenær sem er í hliðarstikunni.',
  /** Empty state of the response panel before anything was fetched */
  'vision.response.empty': 'Engu hefur verið sótt enn',
  /** Label for the payload size in the response tab */
  'vision.response.payload-size': 'Stærð gagna',
  /** Label for the sync tags in the response tab */
  'vision.response.sync-tags': 'Sync tags',
  /** Shown when the response carried no sync tags */
  'vision.response.sync-tags.none': 'Engin sync tags í svarinu',
  /** Tooltip of a sync tag that stands for the whole of another dataset, read through a cross-dataset reference */
  'vision.response.sync-tags.other-dataset':
    'Þetta tag nær yfir allt dataset „{{dataset}}“, lesið í gegnum tilvísun milli datasets. Með Sanity Live eða live fetch veldur hver breyting í því dataset nýrri sókn.',
  /** Under the sync tags when some of them stand for nothing the lookup could find */
  'vision.response.sync-tags.partly-resolved':
    'Ekki tókst að ráða úr öllum sync tags. Fjöldi óleystra: {{count}} af {{total}}. Þau eru sýnd eins og þau bárust.',
  /** Under the sync tags when looking up what they stand for failed */
  'vision.response.sync-tags.resolve-failed': 'Ekki tókst að leysa sync tags: {{message}}',
  /** Under the sync tags while the lookup of what they stand for is running */
  'vision.response.sync-tags.resolving': 'Leysi sync tags…',
  /** Tooltip of the Sync tags label while it shows what the tags stand for */
  'vision.response.sync-tags.show-raw': 'Sýna sync tags eins og þau komu',
  /** Tooltip of the Sync tags label while it shows the tags as they came */
  'vision.response.sync-tags.show-resolved': 'Sýna hvað sync tags standa fyrir',
  /** Tooltip of a sync tag the lookup could not resolve */
  'vision.response.sync-tags.unresolved':
    'Ekki leyst: engin tegund, slug, skjal eða dataset sem fyrirspurnin ber saman eða les svaraði með þessu tagi innan {{budget}} prófana uppflettingarinnar.',
  /** Tooltip of the sync tag that stands for the whole dataset, the `*` or `ALL` tag */
  'vision.response.sync-tags.wildcard':
    'Þetta tag nær yfir allt dataset. Með Sanity Live eða live fetch veldur hver breyting í dataset nýrri sókn.',
  /** Under the query URL when the request went out as a POST body rather than that URL */
  'vision.response.url.sent-as-post':
    'Sent sem POST-meginmál: fyrirspurnin og færibreyturnar eru of langar fyrir slóð, því @sanity/client sendi þær sem JSON. Ef þessari slóð er límt inn í Vision hleðst fyrirspurnin samt.',
  /** Toast shown after the whole result was copied from the result tree or graph */
  'vision.result.copied': 'Niðurstaða afrituð á klippiborð',
  /** Toast shown after a value in the result was copied, with its path such as [0].author.name */
  'vision.result.copied-value': 'Afritaði {{path}}',
  /**
   * Button in the result's action bar copying the result as JSON
   * @deprecated no longer in use
   */
  'vision.result.copy': 'Afrita niðurstöðu',
  /** Button next to each property in the result tree, copying its value */
  'vision.result.copy-value': 'Afrita gildi',
  /** Toast confirming the document list copied a document's ID */
  'vision.result.documents.copied-id': 'Afritaði {{id}}',
  /** Button on a row of the document list copying the document's ID */
  'vision.result.documents.copy-id': 'Afrita auðkenni',
  /** Empty state of a document list whose result lists no documents */
  'vision.result.documents.empty': 'Niðurstaðan inniheldur engin skjöl',
  /** Button in the document list that has Agent Actions change the query for the list to show it */
  'vision.result.documents.fit': 'Uppfæra fyrirspurn með gervigreind',
  /** Shown beside the button over a list whose rows lack attributes the list shows, which it names */
  'vision.result.documents.fit.description':
    'Þessar raðir hafa ekki {{fields}}. Agent Actions getur bætt þeim við fyrirspurnina og haldið síu hennar og athugasemdum; hver tilraun notar eina gervigreindareiningu (AI credit).',
  /** Shown under the expected shape when the result is not a document list */
  'vision.result.documents.fit.description-invalid':
    'Agent Actions getur breytt fyrirspurninni þannig að hún birti skjöl og haldið síu hennar og athugasemdum; hver tilraun notar eina gervigreindareiningu (AI credit).',
  /** Shown when the query could not be changed for the document list, above the reason */
  'vision.result.documents.fit.failed': 'Ekki tókst að uppfæra fyrirspurnina',
  /** Shown while the first attempt at the query for the document list is written */
  'vision.result.documents.fit.progress': 'Uppfæri fyrirspurnina fyrir listann…',
  /** Shown when some items of the result have no _id, with how many and how many items there are */
  'vision.result.documents.invalid.missing-id':
    'Fjöldi atriða án _id: {{count}} af {{total}}, því getur Documents ekki birt þau á lista. _id er áskilið. _type, title, subtitle og media eru valfrjáls. Væntanleg uppbygging:',
  /** Shown when the result is not an array, so Documents cannot list it */
  'vision.result.documents.invalid.not-array':
    'Þessi niðurstaða er ekki fylki, því getur Documents ekki birt hana. _id er áskilið. _type, title, subtitle og media eru valfrjáls. Væntanlegt snið:',
  /** Button on a row of the document list opening the document in a new browser tab */
  'vision.result.documents.open-new-tab': 'Opna í nýjum flipa',
  /** Tooltip and accessible label of the button after an `_id` or `_ref` in the result tree, opening that document */
  'vision.result.edit-document': 'Breyta skjali',
  /** Accessible name of the read-only editor showing the result as JSON */
  'vision.result.editor': 'Niðurstaða, JSON',
  /** Empty state of the result view */
  'vision.result.empty': 'Keyrðu fyrirspurnina til að sjá niðurstöðuna hér',
  /** Menu item saving the result as a CSV file */
  'vision.result.export-csv': 'Vista sem CSV…',
  /** Menu item saving the result as a JSON file */
  'vision.result.export-json': 'Vista sem JSON…',
  /** Menu item opening the TypeScript export dialog */
  'vision.result.export-typescript': 'Flytja út TypeScript…',
  /** Menu item opening the Zod export dialog */
  'vision.result.export-zod': 'Flytja út Zod…',
  /** Button on a graph node hiding the objects and arrays it holds */
  'vision.result.graph.collapse': 'Fela það sem hann geymir',
  /** Button on a collapsed graph node showing the objects and arrays it holds again */
  'vision.result.graph.expand': 'Sýna hluti og fylki sem þetta inniheldur ({{count}})',
  /** Button fitting the whole graph in view */
  'vision.result.graph.fit': 'Laga að sýn',
  /** Accessible label of the graph, saying how to move around in it */
  'vision.result.graph.label':
    'Niðurstöðurit: dragðu til að færa, skrunaðu til að þysja; í fókus færa örvalyklar, + og - þysja, 0 aðlagar',
  /** Ends the note on a graph that leaves part of this result out */
  'vision.result.graph.left-out-hint': 'Trjá- og JSON-sýnin sýna allt saman.',
  /** The last row of a graph node with more entries than it lists */
  'vision.result.graph.more': '… {{count}} í viðbót',
  /** Note on a graph of a result with more objects and arrays than it draws */
  'vision.result.graph.node-limit': 'Aðeins fyrstu {{nodes}} hlutirnir og fylkin eru teiknuð.',
  /**
   * Note on a graph whose objects or arrays have more entries than it lists; the nodes are the
   * ones in this result, each with its number of entries
   */
  'vision.result.graph.partial': 'Aðeins fyrstu {{rows}} færslurnar eru sýndar fyrir {{nodes}}.',
  /** After the objects and arrays the note names, how many more list only their first entries */
  'vision.result.graph.partial.more': 'og {{count}} í viðbót',
  /** An object or array in the note, with how many entries it has (always more than listed) */
  'vision.result.graph.partial.node': '{{name}} ({{entries}} færslur)',
  /** Title of the graph node of the result itself */
  'vision.result.graph.root': 'niðurstaða',
  /** Button zooming into the graph */
  'vision.result.graph.zoom-in': 'Auka aðdrátt',
  /** Button zooming out of the graph */
  'vision.result.graph.zoom-out': 'Minnka aðdrátt',
  /** Tooltip and accessible label of the result header's menu of export and save options */
  'vision.result.more-actions': 'Fleiri aðgerðir',
  /** Accessible label of the result view dropdown, with the view it shows such as JSON */
  'vision.result.view.button': 'Niðurstöðusýn: {{view}}',
  /** View listing a result shaped `*[]{_id, _type, title?, subtitle?, media?}` as document previews */
  'vision.result.view.documents': 'Skjöl',
  /** View showing the result as a graph of its objects and arrays */
  'vision.result.view.graph': 'Graf',
  /** View showing the result as indented JSON text, to select and copy from */
  'vision.result.view.json': 'JSON',
  /** Accessible label of the menu that switches how the result shows */
  'vision.result.view.label': 'Niðurstöðusýn',
  /** View showing the result as a tree to browse */
  'vision.result.view.tree': 'Tré',
  /** Empty state of the Shared tabs and Restore tabs drawers when the search matches nothing */
  'vision.saved.empty-search': 'Engir flipar passa við leitina þína',
  /** Toast shown when a shared link names an API version that does not exist */
  'vision.saved.link-invalid-api-version':
    'Ekki var hægt að opna þennan deilda tengil: „{{apiVersion}}“ er ekki gild API-útgáfa.',
  /** Toast shown when a shared link has a parameter whose value is not valid JSON */
  'vision.saved.link-invalid-params':
    'Ekki var hægt að opna þennan deilda tengil: gildi færibreytunnar „{{param}}“ er ekki gilt JSON.',
  /** Toast shown when a shared link carries no query */
  'vision.saved.link-missing-query':
    'Ekki var hægt að opna þennan deilda tengil: hann inniheldur enga fyrirspurn.',
  /** Toast shown when a shared link is not the URL of a Content Lake query */
  'vision.saved.link-not-a-query-url':
    'Ekki var hægt að opna þennan deilda tengil: hann er ekki vefslóð fyrirspurnar.',
  /** Menu item loading a shared tab into the active tab */
  'vision.saved.load-in-current-tab': 'Hlaða í núverandi flipa',
  /** Menu item opening a shared tab in a new tab */
  'vision.saved.open-in-new-tab': 'Opna í nýjum flipa',
  /** Toast shown when saved queries were opened as tabs, which happens once in each browser */
  'vision.saved.opened-as-tabs': 'Fjöldi vistaðra fyrirspurna sem voru opnaðar í flipum: {{count}}',
  /** Menu item renaming a shared tab */
  'vision.saved.rename': 'Endurnefna',
  /** Toast shown when an opened shared tab used a content variant the tab does not send */
  'vision.saved.unavailable-variant':
    'Þessi deildi flipi notaði afbrigðið „{{variant}}“; veldu það í yfirlitsstikunni til að keyra fyrirspurnina með því.',
  /** Toast shown when an opened shared tab names a dataset that is not available here */
  'vision.saved.unknown-dataset':
    'Gagnasafnið „{{dataset}}“ úr þessum deilda flipa er ekki tiltækt hér, núverandi er haldið.',
  /** Toast shown when an opened shared tab used a content variant, but this workspace has variants switched off */
  'vision.saved.variants-disabled':
    'Þessi deildi flipi notaði afbrigðið „{{variant}}“; afbrigði eru óvirk í þessu vinnusvæði, því keyrir fyrirspurnin án þess.',
  /** Completion detail of a document type name without a title, in `_type == "…"` */
  'vision.schema.editor.document-type': 'Skjalagerð',
  /** Under a field's type in its completion info and hover: the schema types that declare it */
  'vision.schema.editor.field-of': 'Reitur í {{types}}',
  /** Link at the end of an operator's hover documentation in the query editor */
  'vision.schema.editor.operator-reference': 'Handbók um GROQ-virkja',
  /** Under a param's type in its hover, when the params give it no value yet */
  'vision.schema.editor.param-not-set':
    'Ekkert gildi í breytunum enn; væntanlegt út frá því hvernig fyrirspurnin notar það',
  /** Under a param's type in its hover: the type is its value in the params */
  'vision.schema.editor.param-value': 'Gildi þess í breytunum',
  /** Completion detail of the fields every document or reference has (`_id`, `_ref`) */
  'vision.schema.editor.system-field': 'Kerfisreitur',
  /** Explains the settings that switch Vision's AI features off */
  'vision.settings.ai.description':
    'Þessir eiginleikar skrifa með Sanity Agent Actions og nota gervigreindareiningar stofnunarinnar þinnar. Slökktu á þeim sem þú vilt ekki; valið er vistað í þessum vafra.',
  /** Switch in the settings for editing queries with Agent Actions */
  'vision.settings.ai.edit-query': 'Breyta fyrirspurnum',
  /** Description of the switch for editing queries with Agent Actions */
  'vision.settings.ai.edit-query.description': 'Breyta aðlagar fyrirspurnina eins og þú lýsir.',
  /** Switch in the settings that turns every AI feature on or off */
  'vision.settings.ai.enabled': 'Nota gervigreindareiginleika',
  /** Switch in the settings for explaining queries with Agent Actions */
  'vision.settings.ai.explain-query': 'Útskýra fyrirspurnir',
  /** Description of the switch for explaining queries with Agent Actions */
  'vision.settings.ai.explain-query.description':
    'Útskýra þetta fyrir mér á Explain-spjaldinu. Fyrirspurnaráætlunin er áfram aðgengileg.',
  /** Switch in the settings for fixing lint problems with Agent Actions */
  'vision.settings.ai.fix-lint': 'Laga lint-vandamál',
  /** Description of the switch for fixing lint problems with Agent Actions */
  'vision.settings.ai.fix-lint.description':
    'Laga með gervigreind á Lint-spjaldinu lagar vandamálin sem lint-tólið fann.',
  /** Switch in the settings for generating mutations with Agent Actions */
  'vision.settings.ai.generate-mutations': 'Búa til breytingar (mutations)',
  /** Description of the switch for generating mutations with Agent Actions */
  'vision.settings.ai.generate-mutations.description':
    'Búa til á Mutate-spjaldinu skrifar breytingar út frá lýsingu.',
  /** Switch in the settings for generating queries with Agent Actions */
  'vision.settings.ai.generate-query': 'Búa til fyrirspurnir',
  /** Description of the switch for generating queries with Agent Actions */
  'vision.settings.ai.generate-query.description': 'Búa til skrifar fyrirspurnina út frá lýsingu.',
  /** Title of the settings that switch Vision's AI features off */
  'vision.settings.ai.title': 'Gervigreindareiginleikar',
  /** Button in the settings dialog that clears the stored state */
  'vision.settings.clear-storage': 'Hreinsa geymslu',
  /** Confirmation button for clearing the storage */
  'vision.settings.clear-storage.confirm': 'Já, hreinsa geymslu',
  /** Explanation of what clearing the storage does */
  'vision.settings.clear-storage.description':
    'Eyðir föllasafninu og lokuðum flipum og endurstillir opna flipa og þessi sjálfgildi í þessum vafra. Sameiginlegir flipar haldast.',
  /** Toast shown after the storage was cleared */
  'vision.settings.clear-storage.success': 'Geymsla hreinsuð',
  /** Explanation at the top of the settings dialog */
  'vision.settings.description':
    'Sjálfgildi fyrir nýja flipa. Opnir flipar halda eigin stillingum.',
  /** Switch in the settings that reformats a prettified query when the query editor is resized */
  'vision.settings.editor.auto-format-on-resize': 'Sjálfvirk sniðun GROQ við stærðarbreytingu',
  /** Description of the switch that reformats a prettified query when the query editor is resized */
  'vision.settings.editor.auto-format-on-resize.description':
    'Þegar fyrirspurnarritillinn breikkar eða mjókkar er fyrirspurn sem Prettify setti upp sett upp aftur fyrir nýju breiddina. Fyrirspurnir sem þú sniðaðir sjálf/ur haldast óbreyttar.',
  /** Title of the settings section about the query editor */
  'vision.settings.editor.title': 'Fyrirspurnaritill',
  /** Explains the settings that pick the snippets of the Export query dialog and their order */
  'vision.settings.export-snippets.description':
    'Kóðabútarnir sem Export query glugginn býður upp á, sem flipar í þessari röð. Slökktu á þeim sem þú notar ekki; valið er vistað í þessum vafra.',
  /** Accessible label of the button that moves an export snippet one tab later */
  'vision.settings.export-snippets.move-down': 'Færa {{snippet}} niður',
  /** Accessible label of the button that moves an export snippet one tab earlier */
  'vision.settings.export-snippets.move-up': 'Færa {{snippet}} upp',
  /** Button that shows every export snippet again, in the default order */
  'vision.settings.export-snippets.reset': 'Endurstilla á sjálfgefið',
  /** Title of the settings that pick the snippets of the Export query dialog */
  'vision.settings.export-snippets.title': 'Export snippets',
  /** Explains the setting listing the fields left out of History diffs */
  'vision.settings.history-diff.description':
    'Ein reitaslóð í hverri línu. Slóð passar á hvaða dýpt sem er í niðurstöðu, þannig að _rev felur útgáfu (revision) hvers skjals í henni. Hver munur getur samt sýnt þá.',
  /** Button restoring the default fields left out of History diffs */
  'vision.settings.history-diff.reset': 'Endurstilla á sjálfgefið',
  /** Label of the setting listing the fields left out of History diffs */
  'vision.settings.history-diff.title': 'Reitir faldir í History diffs',
  /** Switch in the settings that lets the Sync tags row show what each tag stands for */
  'vision.settings.response.resolve-sync-tags': 'Leysa úr sync tags',
  /** Description of the switch that lets the Sync tags row show what each tag stands for */
  'vision.settings.response.resolve-sync-tags.description':
    'Sýna skjölin sem hvert sync tag í Response spjaldinu stendur fyrir: öll skjöl, tegund, auðkenni eða slögg (slug). Smelltu á Sync tags til að skipta yfir í merkin eins og þau komu. Leitin að skjölunum sendir nokkrar aukafyrirspurnir á dataset sem svarið kom úr.',
  /** Title of the settings section about the Response panel */
  'vision.settings.response.title': 'Response spjald',
  /** Switch in the settings that turns the Content Source Map features on */
  'vision.settings.source-map.enabled': 'Content Source Map eiginleikar',
  /** Description of the switch in the settings that turns the Content Source Map features on */
  'vision.settings.source-map.enabled.description':
    'Sýnir valkostinn "Include content source map" og flipann Content Source Map. Þegar slökkt er á þessu biðja fyrirspurnir og Export query snippets aldrei um source map.',
  /** Label of the setting picking the `resultSourceMap` value queries send */
  'vision.settings.source-map.format': 'Snið source map',
  /** Option of the content source map format setting: `resultSourceMap: true` */
  'vision.settings.source-map.format.default': 'Staðlað (true)',
  /** Description of the setting picking the `resultSourceMap` value queries send */
  'vision.settings.source-map.format.description':
    'Gildið resultSourceMap sem er sent þegar fyrirspurn biður um source map: með kveikt á "Include content source map", frá Fetch source map og í Export query snippets.',
  /** Option of the content source map format setting: `resultSourceMap: 'withKeyArraySelector'` */
  'vision.settings.source-map.format.with-key-array-selector':
    'Fylkisatriði eftir _key (withKeyArraySelector)',
  /** Title of the settings section about Content Source Maps */
  'vision.settings.source-map.title': 'Content Source Map',
  /** Title of the settings dialog */
  'vision.settings.title': 'Stillingar',
  /** Empty state of the shared tabs panel */
  'vision.shared.empty':
    'Engir sameiginlegir flipar enn. Til að deila flipa með öllum sem nota þetta dataset skaltu nota Share tab í More actions valmyndinni fyrir ofan fyrirspurnina.',
  /** Shortcut description: close dialogs and menus */
  'vision.shortcuts.close': 'Loka gluggum og valmyndum',
  /** Shortcut description: close the query tab that is showing */
  'vision.shortcuts.close-tab': 'Loka núverandi flipa',
  /** Shortcut that lists the functions matching the name being typed in the query editor */
  'vision.shortcuts.complete': 'Klára heiti falls',
  /** Shortcut description: copy the query, or the params while they have focus */
  'vision.shortcuts.copy-query': 'Afrita fyrirspurnina, eða params meðan það er í fókus',
  /** Shortcut that turns the selected projection, or the one around the cursor, into a custom function */
  'vision.shortcuts.extract-function': 'Draga vörpunina við bendilinn út í fall',
  /** Shortcut description: run the query */
  'vision.shortcuts.fetch': 'Sækja fyrirspurnina',
  /**
   * Note under the editor shortcuts in the keyboard shortcuts dialog. Tab indents inside the code
   * editors, so the keyboard needs another way out of them
   */
  'vision.shortcuts.leave-editor':
    'Tab inndregur í ritli. Til að yfirgefa ritil með lyklaborðinu skaltu ýta á Esc og síðan á Tab eða Shift+Tab innan tveggja sekúndna.',
  /** Shortcut description: open a new query tab */
  'vision.shortcuts.new-tab': 'Opna nýjan flipa',
  /** Shortcut description: move the cursor to the next lint finding in the query editor */
  'vision.shortcuts.next-finding': 'Fara í næstu lint-athugasemd',
  /** Shortcut description: show the query tab after the current one, the first after the last */
  'vision.shortcuts.next-tab': 'Fara á næsta flipa',
  /** Shortcut description: reformat the query, or the params JSON while it has focus */
  'vision.shortcuts.prettify': 'Sníða fyrirspurnina, eða params JSON þegar það er í fókus',
  /** Shortcut description: show the query tab before the current one, the last before the first */
  'vision.shortcuts.previous-tab': 'Fara á fyrri flipa',
  /**
   * Note under the tab shortcuts in the keyboard shortcuts dialog. Browsers keep VS Code's keys
   * for their own tabs, except in an app window, which has none; `keys` lists them, eg "⌘+N, ⌘+W"
   */
  'vision.shortcuts.tabs-app-window':
    'Eigin flýtilyklar VS Code fyrir flipa virka líka í uppsettum forritsglugga: {{keys}}',
  /** Title of the keyboard shortcuts dialog */
  'vision.shortcuts.title': 'Flýtilyklar',
  /** Sidebar item and drawer title for the tabs closed in the last 30 days, which can be reopened */
  'vision.sidebar.closed-tabs': 'Endurheimta flipa',
  /** Sidebar toggle: show icons only */
  'vision.sidebar.collapse': 'Fella saman hliðarstiku',
  /** Sidebar toggle: show labels next to the icons */
  'vision.sidebar.expand': 'Víkka hliðarstiku',
  /** Accessible label for the sidebar navigation */
  'vision.sidebar.label': 'Vision hliðarstika',
  /** Sidebar item opening the settings dialog */
  'vision.sidebar.settings': 'Stillingar',
  /** Sidebar item and drawer title for shared tabs, the tabs stored as shared queries */
  'vision.sidebar.shared-queries': 'Sameiginlegir flipar',
  /** Sidebar item opening the keyboard shortcuts dialog */
  'vision.sidebar.shortcuts': 'Flýtilyklar',
  /** Accessible name of the read-only editor showing the content source map as JSON */
  'vision.source-map.editor': 'Content source map, JSON',
  /** Empty state of the content source map panel */
  'vision.source-map.empty': 'Þetta svar er ekki með content source map.',
  /** Empty state of the content source map panel after "Fetch source map" came back without one */
  'vision.source-map.empty-after-fetch': 'Fyrirspurnin skilaði engu content source map.',
  /** Button in the content source map panel that runs the query once with a source map */
  'vision.source-map.fetch': 'Sækja source map',
  /** Explains the "Fetch source map" button */
  'vision.source-map.fetch.description':
    'Keyrir fyrirspurnina einu sinni með source map, aðeins fyrir þennan flipa. Niðurstaðan og valkostirnir haldast óbreyttir.',
  /** Shown when "Fetch source map" failed; `message` is the error */
  'vision.source-map.fetch.error': 'Ekki tókst að sækja source map: {{message}}',
  /** Explains the "Include content source map" option, next to the button that shows it */
  'vision.source-map.include-hint':
    'Til að fá source map með hverri sókn skaltu kveikja á „Include content source map“ í Options. Export query snippets biðja þá líka um það.',
  /** Beside the content source map's view menu, when the map came from "Fetch source map" */
  'vision.source-map.one-off': 'Sótt einu sinni, fram að næstu sókn',
  /** Button in the content source map panel that opens Options on "Include content source map" */
  'vision.source-map.show-option': 'Sýna valkost',
  /** Accessible label of the divider between the result and the response details panel */
  'vision.split.bottom-panel':
    'Breyta stærð svarupplýsingaspjaldsins: dragðu eða notaðu örvatakkana; Home og End fara á mörkin, Enter endurstillir',
  /** Accessible label of the divider between the query editor and the params */
  'vision.split.query-params':
    'Breyta stærð fyrirspurnar og færibreyta: dragðu eða notaðu örvatakkana; Home og End fara á mörkin, Enter endurstillir',
  /** Accessible label of the divider between the query editor and the request details panel */
  'vision.split.request-bottom-panel':
    'Breyta stærð beiðniupplýsingaspjaldsins: dragðu eða notaðu örvatakkana; Home og End fara á mörkin, Enter endurstillir',
  /** Accessible label of the divider between the request and response panes */
  'vision.split.request-response':
    'Breyta stærð beiðni- og svarglugganna: dragðu eða notaðu örvatakkana; Home og End fara á mörkin, Enter endurstillir',
  /** Toast shown when the tab being shared is the same query as one already shared */
  'vision.tabs.already-shared': 'Þessum flipa hefur þegar verið deilt',
  /** Accessible label for the button closing a query tab */
  'vision.tabs.close-tab': 'Loka flipa',
  /** Accessible label for the list of query tabs */
  'vision.tabs.label': 'Fyrirspurnaflipar',
  /** Accessible label for the button opening a new query tab */
  'vision.tabs.new-tab': 'Nýr flipi',
  /**
   * Menu item sharing a tab with everyone using the dataset, or sharing a shared tab again after
   * it changed, and the title of the dialog confirming a first share
   */
  'vision.tabs.share': 'Deila flipa',
  /** Toast shown when sharing a tab failed */
  'vision.tabs.share-failed': 'Ekki tókst að deila flipanum',
  /** Toast shown when a tab was shared */
  'vision.tabs.share-success': 'Flipa deilt',
  /** Toast shown when a shared tab was shared again, replacing what was shared */
  'vision.tabs.share-update-success': 'Sameiginlegur flipi uppfærður',
  /** Accessible label of the icon marking a tab the user shared */
  'vision.tabs.shared': 'Sameiginlegur flipi',
  /** Toast shown when edits to a shared tab could not be saved, so they are undone */
  'vision.tabs.sync-failed': 'Ekki tókst að vista breytingarnar þínar á sameiginlega flipanum',
  /** Placeholder of the input renaming a tab */
  'vision.tabs.title-placeholder': 'Titill flipa',
  /** Menu item that stops sharing a tab: the tab stays open, only for the user who shared it */
  'vision.tabs.unshare': 'Hætta að deila flipa',
  /** Toast shown when unsharing a tab failed */
  'vision.tabs.unshare-failed': 'Ekki tókst að hætta að deila flipanum',
  /** Toast shown when a tab was unshared */
  'vision.tabs.unshare-success': 'Hætt að deila flipa',
  /** Title of a tab whose query is still empty */
  'vision.tabs.untitled': 'Fyrirspurn án titils',
  /** Title the browser shows for the WebMCP tool that lints a query */
  'vision.webmcp.check-query': 'Athuga GROQ-fyrirspurn í Vision',
  /** Title the browser shows for the WebMCP tool that describes the workspace schema */
  'vision.webmcp.describe-schema': 'Lýsa skemanu í Vision',
  /** Title the browser shows for the WebMCP tool that returns a query plan */
  'vision.webmcp.explain-query': 'Útskýra GROQ-fyrirspurn í Vision',
  /** Title the browser shows for the WebMCP tool that reads the active Vision tab */
  'vision.webmcp.get-state': 'Lesa opna Vision-flipann',
  /** Title the browser shows for the WebMCP tool that opens a query in a new tab */
  'vision.webmcp.open-query': 'Opna GROQ-fyrirspurn í Vision',
  /** Title the browser shows for the WebMCP tool that runs mutations as a dry run */
  'vision.webmcp.preview-mutations': 'Forskoða breytingar (mutations) í Vision',
  /** Title the browser shows for the WebMCP tool that runs a query */
  'vision.webmcp.run-query': 'Keyra GROQ-fyrirspurn í Vision',
})
