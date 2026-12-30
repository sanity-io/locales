import {removeUndefinedLocaleResources} from 'sanity'

export default removeUndefinedLocaleResources({
  /** Label for action "Copy to clipboard", tied to the "Query URL" field. Also used for accessibility purposes on button */
  'action.copy-url-to-clipboard': 'Copiați în clipboard',
  /**
   * Label for deleting a query
   * @deprecated no longer in use
   */
  'action.delete': 'Șterge',
  /**
   * Label for editing a query's title
   * @deprecated no longer in use
   */
  'action.edit-title': 'Editează titlul',
  /**
   * Label for stopping an ongoing listen operation
   * @deprecated no longer in use
   */
  'action.listen-cancel': 'Oprire',
  /**
   * Label for setting up a listener
   * @deprecated no longer in use
   */
  'action.listen-execute': 'Ascultă',
  /**
   * Label for query loading table
   * @deprecated no longer in use
   */
  'action.load-queries': 'Încarcă interogările',
  /**
   * Label for loading a query
   * @deprecated no longer in use
   */
  'action.load-query': 'Încarcă interogarea',
  /** Label for cancelling an ongoing query */
  'action.query-cancel': 'Anulează',
  /** Label for executing the query, eg doing a fetch */
  'action.query-execute': 'Interoghează',
  /**
   * Label for saving a query
   * @deprecated no longer in use
   */
  'action.save-personal-copy': 'Salvează copie personală',
  /**
   * Label for saving a personal query
   * @deprecated no longer in use
   */
  'action.save-personal-query': 'Salvează ca personal',
  /**
   * Label for saving a query
   * @deprecated no longer in use
   */
  'action.save-query': 'Salvează interogarea',
  /**
   * Label for saving a shared query
   * @deprecated no longer in use
   */
  'action.save-shared-query': 'Salvează ca partajat',
  /**
   * Label for unsharing a query
   * @deprecated no longer in use
   */
  'action.unshare': 'Anulează partajarea',
  /**
   * Label for updating a query
   * @deprecated no longer in use
   */
  'action.update': 'Actualizează',

  /**
   * Label for actions user can take
   * @deprecated no longer in use
   */
  'label.actions': 'Acțiuni',
  /**
   * Label for all saved queries
   * @deprecated no longer in use
   */
  'label.all': 'Toate',
  /**
   * Label for saved queries that have been edited
   * @deprecated no longer in use
   */
  'label.edited': 'Editat',
  /**
   * Some features has a "New" label indicating that the feature was recently introduced.
   * This defines what the text of that label is. Keep it short and sweet.
   * @deprecated no longer in use
   */
  'label.new': 'Nou',
  /**
   * Label for query type "personal"
   * @deprecated no longer in use
   */
  'label.personal': 'Personal',
  /**
   * Label for savedAt date
   * @deprecated no longer in use
   */
  'label.saved-at': 'Salvat la',
  /**
   * Saved queries
   * @deprecated no longer in use
   */
  'label.saved-queries': 'Interogări salvate',
  /** Search queries */
  'label.search-queries': 'Caută interogări',
  /** Share query */
  'label.share': 'Partajează',
  /**
   * Label for query type "shared"
   * @deprecated no longer in use
   */
  'label.shared': 'Partajat',
  /**
   * Label for saved query type "team"
   * @deprecated no longer in use
   */
  'label.team': 'Echipă',
  /** Label for untitled query fallback */
  'label.untitled-query': 'Fără titlu',

  /** Error message for when the "Params" input are not a valid json */
  'params.error.params-invalid-json': 'Parametrii nu sunt JSON valid',
  /** Label for "Params" (parameters) editor/input */
  'params.label': 'Parametri',

  /** Label for 'Column' indicator when there is an error within the query */
  'query.error.column': 'Coloană',
  /** Label for 'Line' indicator when there is an error within the query */
  'query.error.line': 'Linie',
  /** Extra explanation when a 400 is returned for a release perspective on an old API version */
  'query.error.unsupported-release-perspective':
    'Această versiune de API nu acceptă perspective complexe. Utilizați {{apiVersion}} sau o versiune ulterioară.',
  /** Extra explanation when a 400 is returned for a variant on an incompatible API version */
  'query.error.unsupported-variant':
    'Această versiune de API nu acceptă variante de conținut. Utilizați {{apiVersion}} sau o versiune ulterioară.',
  /** Label for "Query" editor/input */
  'query.label': 'Interogare',
  /** Label for the "Query URL" field, shown after executing a query, and allows for copying */
  'query.url': 'URL interogare',

  /** Label for "End to End time" information of the fetched query */
  'result.end-to-end-time-label': 'End-to-end',
  /** Label for "Execution time" information of the fetched query */
  'result.execution-time-label': 'Execuție',
  /** Label for "Result" explorer/view */
  'result.label': 'Rezultat',
  /** Tooltip text shown when the query result is not encodable as CSV */
  'result.save-result-as-csv.not-csv-encodable': 'Rezultatul nu poate fi codificat ca CSV',
  /**
   * Label for "Save result as" result action
   * @deprecated no longer in use
   */
  'result.save-result-as-format': 'Salvează rezultatul ca <SaveResultButtons/>',
  /**
   * "Not applicable" message for when there is no Execution time or End to End time information
   * available for the query (eg when the query has not been executed, or errored)
   */
  'result.timing-not-applicable': 'n/a',

  /**
   * Query already saved error label
   * @deprecated no longer in use
   */
  'save-query.already-saved': 'Interogarea a fost deja salvată',
  /** Save error label */
  'save-query.error': 'Eroare la salvarea interogării',
  /**
   * Save personal copy success label
   * @deprecated no longer in use
   */
  'save-query.personal-copy-success': 'Copie personală salvată',
  /** Warning displayed before sharing a query */
  'save-query.share-warning':
    'Interogările partajate sunt stocate ca documente în dataset-ul dvs. și sunt contorizate în cota dvs. de documente.',
  /**
   * Save shared query success label
   * @deprecated no longer in use
   */
  'save-query.shared-success': 'Interogare partajată salvată',
  /**
   * Save success label
   * @deprecated no longer in use
   */
  'save-query.success': 'Interogarea a fost salvată',
  /**
   * Save unshared query success label
   * @deprecated no longer in use
   */
  'save-query.unshared-success': 'Interogare mutată la personal',

  /** Label for the "API version" dropdown in settings */
  'settings.api-version-label': 'Versiunea API',
  /** Tooltip shown when the API version selector is locked because a variant is selected */
  'settings.api-version-locked-for-variant':
    'Când este selectată o variantă, versiunea API trebuie să fie {{apiVersion}}.',
  /**
   * Label for the "Custom API version" input in settings, shown when "other" is chosen as API version
   * @deprecated no longer in use
   */
  'settings.custom-api-version-label': 'Versiunea API personalizată',
  /** Label for the "Dataset" dropdown in vision settings */
  'settings.dataset-label': 'Dataset',
  /** Error label for when the API version in 'Custom API version' input is invalid */
  'settings.error.invalid-api-version': 'Versiunea API invalidă',
  /**
   * Label for the "other" versions within the "API version" dropdown
   * @deprecated no longer in use
   */
  'settings.other-api-version-label': 'Altă',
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
    'Perspectiva "<code>previewDrafts</code>" a fost redenumită în "<code>drafts</code>" și este acum învechită. Această schimbare este efectivă pentru toate versiunile cu suport de perspective (>= v2021-03-25).',
  /**
   * Call to action to read the docs related to "Perspectives"
   * @deprecated no longer in use
   */
  'settings.perspectives.action.docs-link': 'Citiți documentația',
  /** Option for selecting default perspective */
  'settings.perspectives.default': 'Fără perspectivă (implicit API)',
  /**
   * Description for popover that explains what "Perspectives" are
   * @deprecated no longer in use
   */
  'settings.perspectives.description':
    'Perspectivele permit interogarea diferitelor "vederi" ale conținutului din dataset-ul dvs.',
  /**
   * Description for upcoming default perspective change
   * @deprecated no longer in use
   */
  'settings.perspectives.new-default.description':
    'Perspectiva implicită se va schimba de la "<code>raw</code>" la "<code>published</code>" într-o versiune viitoare a API-ului. Vă rugăm să consultați documentația pentru mai multe detalii.',
  /**
   * Label for the pinned release perspective
   * @deprecated no longer in use
   */
  'settings.perspectives.pinned-release-label': 'Lansare fixată',
  /** Label for the scheduled drafts perspective */
  'settings.perspectives.scheduled-drafts': 'Schițe programate',
  /**
   * Title for popover that explains what "Perspectives" are
   * @deprecated no longer in use
   */
  'settings.perspectives.title': 'Perspective',

  /** Tooltip and accessible label of the `…` buttons that open a menu of more actions */
  'vision.actions.more': 'Mai multe acțiuni',
  /** Tooltip line of every control that calls Sanity Agent Actions, which bills AI credits */
  'vision.agent-actions.credits': 'Folosește un credit AI per solicitare',
  /** Under an Agent Actions control: the organization's AI credits balance this month */
  'vision.ai-credits.balance': '{{balance}} din {{quota}} credite AI rămase luna aceasta.',
  /** Under an Agent Actions control: the credits used beyond the plan's monthly quota */
  'vision.ai-credits.deficit':
    '{{used}} credite AI folosite luna aceasta, cu {{deficit}} mai multe decât cele {{quota}} incluse.',
  /** Body of the out-of-credits card, with the credits used and the plan's monthly quota */
  'vision.ai-credits.limit.description':
    'Organizația ta a folosit {{used}} din cele {{quota}} credite AI luna aceasta, așa că Sanity Agent Actions sunt suspendate până luna viitoare sau până când limita de cheltuieli este mărită.',
  /** Body of the out-of-credits card when the usage and the quota are unknown */
  'vision.ai-credits.limit.description-unknown':
    'Organizația ta a atins limita de cheltuieli pentru creditele AI, așa că Sanity Agent Actions sunt suspendate până luna viitoare sau până când limita este mărită.',
  /** Body of the out-of-credits card where a bigger plan comes with more credits */
  'vision.ai-credits.limit.description-upgrade':
    'Organizația ta a folosit {{used}} din cele {{quota}} credite AI incluse în plan luna aceasta, așa că Sanity Agent Actions sunt suspendate până luna viitoare sau până când planul este îmbunătățit.',
  /** Body of the out-of-credits card where a bigger plan comes with more credits, when the usage and the quota are unknown */
  'vision.ai-credits.limit.description-upgrade-unknown':
    'Organizația ta a folosit toate creditele AI incluse în plan luna aceasta, așa că Sanity Agent Actions sunt suspendate până luna viitoare sau până când planul este îmbunătățit.',
  /** Link in the out-of-credits card to the documentation of AI credits */
  'vision.ai-credits.limit.learn-more': 'Cum funcționează creditele AI',
  /** Button in the out-of-credits card leading to the organization's spending limits in Manage */
  'vision.ai-credits.limit.manage': 'Gestionează creditele AI',
  /** Title of the card shown where the organization is out of AI credits */
  'vision.ai-credits.limit.title': 'Credite AI epuizate',
  /** Button in the out-of-credits card opening the upsell dialog for a plan with more AI credits */
  'vision.ai-credits.limit.upgrade': 'Îmbunătățește planul',
  /** Link after the AI credits note, to the organization's AI usage in Manage */
  'vision.ai-credits.usage': 'Utilizare AI',
  /** Under an Agent Actions control: the credits used, on a plan without a quota */
  'vision.ai-credits.used': '{{used}} credite AI folosite luna aceasta.',
  /** Button in the request column's action bar naming the API version requests go out with */
  'vision.api-version.button': 'API {{version}}',
  /** The API version button while queries go through the API CDN */
  'vision.api-version.button-cdn': 'API CDN {{version}}',
  /** The API version button while the "Other" API version input holds an unfinished version */
  'vision.api-version.button-invalid': 'Versiune API incompletă',
  /** Tooltip of the API version button */
  'vision.api-version.tooltip':
    'Interogările rulează pe versiunea API {{version}}. Selectează pentru a o schimba în Opțiuni.',
  /** Tooltip of the API version button while queries go through the API CDN */
  'vision.api-version.tooltip-cdn':
    'Interogările rulează pe API CDN cu versiunea API {{version}}. Selectează pentru a o schimba în Opțiuni.',
  /**
   * Tooltip of the API version button while the API CDN is asked for but the perspective, as the
   * perspective select names it, keeps queries on the API
   */
  'vision.api-version.tooltip-cdn-blocked':
    'Interogările rulează pe API cu versiunea API {{version}}, nu pe API CDN: acesta nu servește perspectiva {{perspective}}. Selectează pentru a o schimba în Opțiuni.',
  /** Tooltip of the API version button while the "Other" input holds an unfinished version */
  'vision.api-version.tooltip-invalid':
    'Versiunea API din Opțiuni este incompletă, deci nu se poate obține nimic până când este completată.',
  /** Tooltip of the API version button while a selected variant forces the variants API version */
  'vision.api-version.tooltip-locked':
    'Interogările rulează pe versiunea API {{version}}, de care are nevoie varianta selectată.',
  /**
   * Tooltip of the API version button while the API version is too old for the tab's perspective,
   * which is left off the queries; the perspective is named as the perspective select names it
   */
  'vision.api-version.tooltip-perspective-not-sent':
    'Interogările rulează pe versiunea API {{version}} fără perspectiva {{perspective}}, pe care această versiune nu o suportă. Selectează pentru a vedea motivul în Opțiuni.',
  /** When a tab in the Restore tabs drawer was closed; `date` is the date and time */
  'vision.closed-tabs.closed-at': 'Închis {{date}}',
  /** Menu item deleting a tab from the Restore tabs drawer for good */
  'vision.closed-tabs.delete': 'Șterge definitiv',
  /** Empty state of the Restore tabs drawer */
  'vision.closed-tabs.empty':
    'Nu există file închise. Filele pe care le închideți sunt păstrate aici timp de 30 de zile.',
  /** Menu item reopening a tab from the Restore tabs drawer */
  'vision.closed-tabs.restore': 'Restaurează fila',
  /** Copy button of a pane header, for a moment after it copied */
  'vision.copied': 'Copiat',
  /** Label of the document after the change in the Delta panel */
  'vision.delta.after': 'După',
  /** Label of the document before the change in the Delta panel */
  'vision.delta.before': 'Înainte',
  /** What the Delta panel does */
  'vision.delta.description':
    'Rulează interogarea în modul delta, așa cum fac webhook-urile, listenerii și Sanity Functions bazate pe GROQ: before() și after() sunt un document înainte și după o modificare, @ este documentul de după, iar delta::changedAny() le compară. Rulează în browser cu groq-js. O parte goală înseamnă că nu există document: modificarea îl creează sau îl șterge.',
  /** Label of the document ID field in the Delta panel */
  'vision.delta.document-id': 'ID document',
  /** Shown when there is a query but no documents to compare */
  'vision.delta.empty':
    'Încărcați istoricul unui document sau scrieți documentele în Înainte și După.',
  /** Shown when the query fails in delta mode */
  'vision.delta.failed': 'Interogarea nu a putut fi rulată în modul delta: {{message}}',
  /** Shown when the After document is not valid JSON */
  'vision.delta.invalid-after': 'După nu este JSON valid: {{message}}',
  /** Shown when the Before document is not valid JSON */
  'vision.delta.invalid-before': 'Înainte nu este JSON valid: {{message}}',
  /** Button loading the document's revisions from the History API */
  'vision.delta.load': 'Încarcă istoricul',
  /** Shown when the history could not be loaded */
  'vision.delta.load-failed': 'Istoricul nu a putut fi încărcat: {{message}}',
  /** A delta filter that is true for the change */
  'vision.delta.matches':
    'Se potrivește: un webhook sau o funcție cu acest filtru rulează pentru această modificare.',
  /** A delta filter that is false for the change */
  'vision.delta.no-match':
    'Nu se potrivește: un webhook sau o funcție cu acest filtru nu rulează pentru această modificare.',
  /** Shown while the query or its params cannot be sent */
  'vision.delta.no-request':
    'Corectați interogarea și parametrii ei pentru a o rula în modul delta.',
  /** Heading of the delta result */
  'vision.delta.result': 'Rezultat',
  /** The After choice for a change that deletes the document */
  'vision.delta.revision.none-after': 'Nimic: modificarea șterge documentul',
  /** The Before choice for a change that creates the document */
  'vision.delta.revision.none-before': 'Nimic: modificarea creează documentul',
  /** A revision in the Before and After lists */
  'vision.delta.revision.option': '{{time}} · {{revision}}',
  /** Accessible label for the button that closes the sidebar drawer */
  'vision.drawer.close': 'Închide panoul',
  /** Button under the query editor that opens the bar changing the query as described */
  'vision.edit.button': 'Editează',
  /** Explanation under the edit query field */
  'vision.edit.description':
    'Sanity Agent Actions modifică GROQ-ul conform descrierii dvs., folosind tipurile de documente, iar Content Lake verifică fiecare încercare; fiecare încercare folosește un credit AI. Înlocuiește interogarea acestei file și o rulează; anularea în editor readuce interogarea anterioară.',
  /** Shown when the query could not be changed, above the reason */
  'vision.edit.failed': 'Interogarea nu a putut fi modificată',
  /** Accessible label of the description field in the edit query bar */
  'vision.edit.label': 'Cum ar trebui să se schimbe interogarea?',
  /** Placeholder of the description field in the edit query bar */
  'vision.edit.placeholder': 'Preia și numele autorului și arată doar postările publicate',
  /** Shown while the first attempt at the changed query is written */
  'vision.edit.progress': 'Se modifică interogarea…',
  /** Button changing the query */
  'vision.edit.submit': 'Editează',
  /** The Copy button in the corner of the query and params editors, for a few seconds after a copy */
  'vision.editor.copied': 'Copiat',
  /** Button in the corner of the query and params editors that reformats their text */
  'vision.editor.format': 'Formatează',
  /** Explanation at the top of the Explain panel */
  'vision.explain.description':
    'Planul interogării arată cum rulează Content Lake interogarea: ce citește, ce filtrează și sortează în timpul citirii și ce rămâne pentru pașii următori. Explain this to me folosește Sanity Agent Actions pentru a descrie interogarea în cuvinte simple, a spune dacă rulează bine și a sugera cum poate fi îmbunătățită, ceea ce consumă un credit AI.',
  /** Explanation at the top of the Explain panel when the AI explanation is switched off */
  'vision.explain.description-plan':
    'Planul interogării arată cum rulează Content Lake interogarea: ce citește, ce filtrează și sortează în timpul citirii și ce rămâne pentru pașii următori.',
  /** Toggle under the explanation showing how the query plan runs the query, step by step */
  'vision.explain.details': 'Cum rulează, în detaliu',
  /** Shown in the Explain panel while the query is empty */
  'vision.explain.empty': 'Scrie o interogare pentru a o explica.',
  /** Button in the Explain panel asking Agent Actions to explain the query and its plan */
  'vision.explain.explain': 'Explică-mi asta',
  /** Shown when the explanation could not be written */
  'vision.explain.failed': 'Interogarea nu a putut fi explicată: {{message}}',
  /** Button under the explanation's suggestions that has Agent Actions make them to the query */
  'vision.explain.improve': 'Îmbunătățește interogarea',
  /** Explanation under the Improve query button */
  'vision.explain.improve.description':
    'Sanity Agent Actions fac aceste modificări în GROQ, folosind tipurile de documente, iar Content Lake verifică fiecare încercare; fiecare încercare consumă un credit AI. Înlocuiește interogarea din această filă și o rulează; anularea în editor readuce interogarea anterioară.',
  /** Shown when the query could not be improved, above the reason */
  'vision.explain.improve.failed': 'Interogarea nu a putut fi îmbunătățită',
  /** Shown while the first attempt at the improved query is written */
  'vision.explain.improve.progress': 'Se îmbunătățește interogarea…',
  /** A count the index computes without reading the documents */
  'vision.explain.insight.aggregate': 'Numărat în index, fără a citi documentele.',
  /** A subquery the plan runs once for all documents */
  'vision.explain.insight.batched-subquery':
    'Subinterogarea rulează o singură dată pentru toate documentele, într-o singură preluare în lot, nu o dată per document.',
  /** Part of the filter runs in memory; the expression follows */
  'vision.explain.insight.filter-in-memory':
    'O parte din filtru rulează în memorie, după citire: fiecare document pe care îl lasă să treacă indexul este citit mai întâi, ceea ce devine lent pe dataset-uri mari. Joncțiunile (->) și funcțiile dintr-un filtru nu pot folosi indexul.',
  /** The in-memory filter when the verdict is that the query cannot be faster */
  'vision.explain.insight.filter-in-memory.cannot-improve':
    'O parte din filtru rulează în memorie, după citirea documentelor. Aceasta este munca necesară pentru aceste date și nu există o cale mai rapidă.',
  /** The index sorts and limits while reading */
  'vision.explain.insight.index-sort-limit':
    'Indexul sortează și limitează documentele în timpul citirii.',
  /** The plan slices in memory */
  'vision.explain.insight.slice-in-memory':
    'Felierea se face în memorie, după citire, nu ca limită în timpul citirii.',
  /** The in-memory slice when the verdict is that the query cannot be faster */
  'vision.explain.insight.slice-in-memory.cannot-improve':
    'Felierea se face în memorie, după citire. Aceasta este munca necesară pentru aceste date și nu există o cale mai rapidă.',
  /** The plan sorts in memory */
  'vision.explain.insight.sort-in-memory':
    'Sortarea se face în memorie, după citirea tuturor potrivirilor. Sortează după atribute după care poate sorta indexul.',
  /** The in-memory sort when the verdict is that the query cannot be faster */
  'vision.explain.insight.sort-in-memory.cannot-improve':
    'Sortarea se face în memorie, după citirea tuturor potrivirilor. Aceasta este munca necesară pentru aceste date și nu există o cale mai rapidă.',
  /** Link under the plan insights to the guide on fast queries */
  'vision.explain.insights.guide': 'GROQ de înaltă performanță',
  /** Heading of the plan insights in the Explain panel */
  'vision.explain.insights.title': 'Ce iese în evidență',
  /** Shown in the Explain panel while there is a query but an option, the API version, is unfinished */
  'vision.explain.invalid-options':
    'Remediază versiunea API în Opțiuni pentru a explica interogarea.',
  /** Shown in the Explain panel while there is a query but the params are not valid */
  'vision.explain.invalid-params': 'Remediază erorile din Parametri pentru a explica interogarea.',
  /** Button in the Explain panel fetching the query plan */
  'vision.explain.plan': 'Afișează planul interogării',
  /** Shown when the query plan could not be fetched */
  'vision.explain.plan-failed': 'Planul interogării nu a putut fi obținut: {{message}}',
  /** Heading of the query plan in the Explain panel */
  'vision.explain.plan-title': 'Planul interogării',
  /** Heading of the explanation's list of changes that would make the query faster */
  'vision.explain.suggestions.title': 'Iată cum îți poți îmbunătăți interogarea',
  /** Verdict of an explanation: the query does slow work, but there is no faster way to get its data */
  'vision.explain.verdict.cannot-improve':
    'Această interogare necesită ceva efort, dar nu există de fapt o modalitate mai rapidă de a obține aceste date',
  /** Verdict of an explanation: a change to the query would make it faster */
  'vision.explain.verdict.improvable': 'Această interogare poate fi mai rapidă',
  /** Verdict of an explanation: the query runs well as it is */
  'vision.explain.verdict.performant': 'Aceasta este o interogare bună și rapidă',
  /** Toast shown after a code snippet was copied */
  'vision.export-query.copied': 'Fragmentul a fost copiat în clipboard',
  /** Label for the button that copies a code snippet */
  'vision.export-query.copy': 'Copiază fragmentul',
  /** Label for the button that copies every file of a code snippet, each under a comment with its path */
  'vision.export-query.copy-all': 'Copiază toate fișierele',
  /** Accessible label and tooltip of the icon button in a file's header that copies that file */
  'vision.export-query.copy-file': 'Copiază fișierul',
  /** Explanation at the top of the export query dialog */
  'vision.export-query.description':
    'Rulează această interogare în afara studioului cu unul dintre aceste fragmente.',
  /** Note under the curl snippet when the query is sent as a request body rather than in the URL */
  'vision.export-query.post-body-note':
    'Interogarea și parametrii însumează {{size}} de caractere ca parametri de căutare; de la {{limit}}, @sanity/client le trimite ca JSON în corpul cererii, nu în URL, iar fragmentul face la fel.',
  /** Title of the dialog that exports the query as code snippets */
  'vision.export-query.title': 'Exportă interogarea',
  /** Note under a snippet that reads an API token, because its perspective includes drafts or releases */
  'vision.export-query.token-env-note':
    'Perspectiva {{perspective}} returnează ciorne sau versiuni de release, care pot fi citite doar de o cerere autentificată. Setează SANITY_API_TOKEN la un token cu acces de citire, doar pe server.',
  /** Toast shown after the generated code was copied */
  'vision.export-types.copied': 'Codul a fost copiat în clipboard',
  /** Label for the button that copies the generated code */
  'vision.export-types.copy': 'Copiază codul',
  /** Shown in the types dialog when there is neither a schema evaluation nor a result */
  'vision.export-types.empty':
    'Rulează mai întâi interogarea, pentru a exista un rezultat din care să se deducă tipurile.',
  /** Why the workspace schema could not be used for the types; shown under the result fallback note */
  'vision.export-types.schema-unavailable':
    'Schema workspace-ului nu a putut fi folosită pentru această interogare: {{message}}',
  /** Note shown when the types were derived from the fetched result instead of the schema */
  'vision.export-types.source.result':
    'Dedus din rezultatul obținut, deoarece interogarea nu a putut fi evaluată în raport cu schema workspace-ului.',
  /** Note shown when the types were derived from the workspace schema */
  'vision.export-types.source.schema':
    'Dedus din schema workspace-ului, în același mod ca sanity typegen.',
  /** Shown when the schema cannot be evaluated and the shown result belongs to an older query */
  'vision.export-types.stale-result':
    'Rezultatul afișat a fost obținut pentru o altă interogare sau alți parametri. Rulează mai întâi interogarea curentă, pentru a exista un rezultat din care să se deducă tipurile.',
  /** Title of the dialog exporting TypeScript types for the result */
  'vision.export-types.title-typescript': 'Exportă TypeScript',
  /** Title of the dialog exporting a Zod schema for the result */
  'vision.export-types.title-zod': 'Exportă Zod',
  /** Button of a library function the query does not declare, which declares it at the top */
  'vision.functions.add': 'Adaugă în interogare',
  /** Shown on a library function the query declares the same way */
  'vision.functions.declared': 'În această interogare',
  /** Lint action on a call of a library function the query does not declare */
  'vision.functions.editor.add-from-library': 'Declar-o',
  /** Note in a function's hover documentation: the API version it needs */
  'vision.functions.editor.api-version': 'Necesită versiunea API {{version}} sau una ulterioară',
  /** Detail of a completion for a custom function the query declares */
  'vision.functions.editor.completion-declared': 'în această interogare',
  /** Detail of a completion for a library function, which declares it too */
  'vision.functions.editor.completion-library': 'din biblioteca ta',
  /** Note in the hover documentation of a custom function the query declares */
  'vision.functions.editor.declared-on': 'Funcție personalizată, declarată la linia {{line}}',
  /** Note in the hover documentation of the functions that only work in delta mode */
  'vision.functions.editor.delta-only':
    'Funcționează doar în modul delta, în care webhooks și Sanity Functions își rulează filtrele',
  /** Button over a selected projection in the query editor, turning it into a custom function */
  'vision.functions.editor.extract': 'Extrage în funcție',
  /** Note in the hover documentation of a library function the query does not declare */
  'vision.functions.editor.in-library':
    'În biblioteca ta de funcții, nedeclarată în această interogare',
  /** Link at the end of a built-in function's hover documentation */
  'vision.functions.editor.reference': 'Referința funcțiilor GROQ',
  /** Explanation under the library heading in the Functions panel */
  'vision.functions.library.description':
    'Păstrată în acest browser pentru fiecare dataset al proiectului. Completările oferă aceste funcții, iar lint-ul propune declararea celei apelate de o interogare.',
  /** Shown in the Functions panel while the library is empty */
  'vision.functions.library.empty':
    'Salvează o funcție declarată de interogare pentru a o folosi în alte interogări.',
  /** Heading of the functions library in the Functions panel */
  'vision.functions.library.title': 'Bibliotecă',
  /** Shown in the Functions panel while the query declares no custom functions */
  'vision.functions.query.empty':
    'Declară funcții personalizate la începutul interogării sau pune cursorul într-o proiecție, precum author->{name}, și apasă butonul de extragere de deasupra editorului ({{shortcut}}).',
  /** Heading of the functions the query declares in the Functions panel */
  'vision.functions.query.title': 'În această interogare',
  /** Removes a function from the library */
  'vision.functions.remove': 'Elimină din bibliotecă',
  /** Button of a library function the query declares differently, which puts the library's version in */
  'vision.functions.replace': 'Înlocuiește în interogare',
  /** Accessible name of a declared function in the Functions panel, which selects it in the editor */
  'vision.functions.reveal': 'Arată {{name}} în editor',
  /** Button of a function the query declares that is not in the library yet */
  'vision.functions.save': 'Salvează în bibliotecă',
  /** Shown on a function the query declares the way the library has it */
  'vision.functions.saved': 'Salvată',
  /** Button of a function the query declares differently from the library's version */
  'vision.functions.update': 'Actualizează biblioteca',
  /** Button over the query editor that opens the bar writing a query from a description */
  'vision.generate.button': 'Generează',
  /** Closes the generate query bar */
  'vision.generate.close': 'Închide',
  /** Explanation under the generate query field */
  'vision.generate.description':
    'Sanity Agent Actions scrie interogarea GROQ pe baza descrierii tale și a tipurilor de documente, iar Content Lake verifică fiecare încercare; fiecare încercare consumă un credit AI. Aceasta înlocuiește interogarea din această filă și o rulează; anularea din editor readuce interogarea anterioară.',
  /** Shown when no query could be generated, above the reason */
  'vision.generate.failed': 'Interogarea nu a putut fi generată',
  /** Accessible label of the description field in the generate query bar */
  'vision.generate.label': 'Ce ar trebui să returneze interogarea?',
  /** Opens the last rejected attempt, without running it, to fix it by hand */
  'vision.generate.open-anyway': 'Deschide ultima încercare',
  /** Placeholder of the description field in the generate query bar */
  'vision.generate.placeholder':
    'Cei mai recenți 10 autori, ordonați după nume de familie și apoi după prenume',
  /** Shown while the first attempt at a query is written */
  'vision.generate.progress': 'Se scrie interogarea…',
  /** Shown while a rejected attempt is retried */
  'vision.generate.progress-retry':
    'Se corectează interogarea (încercarea {{attempt}} din {{max}})…',
  /** Button generating the query */
  'vision.generate.submit': 'Generează',
  /** Link at the bottom of a help popover, to the docs page about what it explains */
  'vision.help.read-docs': 'Citește documentația',
  /** Heading of the explanation summary an AI improvement of the query followed, in the history */
  'vision.history.ai.explanation': 'Explicație',
  /** In a history entry, what the AI was asked when it fitted the query to the document list */
  'vision.history.ai.fit-document-list':
    'Am cerut modificarea interogării astfel încât vizualizarea Documente să poată afișa rezultatul',
  /** Heading of the lint findings Fix with AI was asked to fix, in the history */
  'vision.history.ai.lint-findings': 'Probleme de lint',
  /** Where a lint finding Fix with AI was asked to fix is, in the history */
  'vision.history.ai.lint-location': 'Linia {{line}}, coloana {{column}}',
  /** Heading of the description the user wrote for Generate query or Edit with AI, in the history */
  'vision.history.ai.prompt': 'Prompt',
  /** Heading of the explanation's suggestions an AI improvement made, in the history */
  'vision.history.ai.suggestions': 'Sugestii',
  /** Badge on a history entry the API CDN answered */
  'vision.history.cdn': 'API CDN',
  /** Badge on a history entry the API CDN answered from its cache */
  'vision.history.cdn-cache-hit': 'Răspuns din cache-ul CDN',
  /** A history entry whose result differs from the previous result, which is no longer kept */
  'vision.history.changed': 'Modificat',
  /**
   * Toggle on a history entry that shows how its request and result differ from the previous
   * successful fetch
   */
  'vision.history.changes': 'Modificări',
  /** Shown instead of the changes when they could not be loaded or rendered */
  'vision.history.changes-failed': 'Modificările nu au putut fi afișate.',
  /** Button retrying to show the changes of a history entry */
  'vision.history.changes-retry': 'Reîncearcă',
  /** Above the changes of a history entry: the fetch they are compared with */
  'vision.history.compared-with': 'Comparat cu interogarea de la {{time}}',
  /**
   * Label of the diff of the GROQ query in the changes of a history entry an AI action wrote: the
   * query the action started from, and the one it wrote
   */
  'vision.history.diff.ai-query': 'Interogarea înainte și după AI',
  /** Label of the diff of the GROQ params in a history entry's changes */
  'vision.history.diff.params': 'Parametri',
  /** Label of the diff of the GROQ query in a history entry's changes */
  'vision.history.diff.query': 'Interogare',
  /** Instead of the query diff, when the two queries only differ in whitespace and line breaks */
  'vision.history.diff.query-formatting-only': 'Doar formatarea s-a schimbat',
  /** Label of the diff of the query result in a history entry's changes */
  'vision.history.diff.result': 'Rezultat',
  /**
   * Label of the diff of the request URL in a history entry's changes: the API host, version and
   * dataset, and options such as the perspective
   */
  'vision.history.diff.url': 'URL-ul cererii',
  /** Empty state of the history panel */
  'vision.history.empty': 'Nu s-a preluat nimic încă',
  /** Status label for a failed fetch in the history */
  'vision.history.failed': 'Eșuat',
  /** Button putting the hidden fields back into the diff out of a history entry's changes */
  'vision.history.hide-hidden': 'Ascunde-le',
  /** Next to a history entry's changes: the fields the diff leaves out */
  'vision.history.hiding': 'Se ascund {{fields}}',
  /** A history entry whose result only differs from the previous one in hidden fields */
  'vision.history.only-hidden-changed': 'Doar câmpurile ascunse s-au schimbat',
  /** History reason: Edit with AI changed the tab's query as the user described, and ran it */
  'vision.history.reason.ai.edit': 'Editat cu AI',
  /** History reason: AI rewrote the query so its result lists documents, and ran it */
  'vision.history.reason.ai.fit-document-list': 'Actualizat cu AI pentru lista de documente',
  /** History reason: Fix with AI in the Lint panel fixed the query's lint findings, and ran it */
  'vision.history.reason.ai.fix-lint': 'Probleme de lint remediate cu AI',
  /** History reason: Generate query wrote a query from the user's description, and ran it */
  'vision.history.reason.ai.generate': 'Generat cu AI',
  /** History reason: Improve query made the explanation's suggestions to the query, and ran it */
  'vision.history.reason.ai.improve': 'Îmbunătățit cu AI pe baza explicației',
  /** History reason: a tab opened with a generated query fetched it */
  'vision.history.reason.generated': 'Interogare generată',
  /** History reason: a link to the tool named a query URL, which opened in a tab and ran */
  'vision.history.reason.link': 'Link deschis',
  /** History reason: a live event matched the query's sync tags */
  'vision.history.reason.live': 'Actualizare live',
  /** History reason: the live connection asked every client to refetch */
  'vision.history.reason.live-restart': 'Conexiunea live a fost repornită',
  /** History reason: a saved query was loaded into a tab that refetches automatically */
  'vision.history.reason.load': 'Interogare încărcată',
  /** History reason: the fetch button was pressed */
  'vision.history.reason.manual': 'Butonul de preluare',
  /** History reason: dataset, API version or perspective changed while refetching automatically */
  'vision.history.reason.options': 'Opțiuni modificate',
  /** History reason: a query URL was pasted into the tab, which runs it */
  'vision.history.reason.paste': 'URL lipit',
  /** History reason: a tab that refetches automatically was opened again, or the studio reloaded */
  'vision.history.reason.resume': 'Preluarea automată a fost reluată',
  /** History reason: the keyboard shortcut was used */
  'vision.history.reason.shortcut': 'Comandă rapidă de la tastatură',
  /** A history entry whose result is the same as the previous result, for a changed request */
  'vision.history.same-result': 'Același rezultat',
  /** Button showing the hidden fields in a history entry's changes */
  'vision.history.show-hidden': 'Afișează-le',
  /** Next to a history entry's changes while the hidden fields are shown */
  'vision.history.showing-hidden': 'Se afișează {{fields}}, ascunse implicit',
  /** A history entry whose result, or the previous one, is too large to compare */
  'vision.history.too-large': 'Prea mare pentru comparare',
  /** A history entry whose result is the same as the previous result */
  'vision.history.unchanged': 'Fără modificări',
  /** Shown in the Lint panel while the query has no lint findings */
  'vision.lint.empty':
    'Nicio problemă de lint. Problemele pe care linterul GROQ le detectează în interogare sunt listate aici pe măsură ce scrii; alege una pentru a o selecta în editor.',
  /** Button in the Lint panel that fixes the listed problems with Agent Actions */
  'vision.lint.fix': 'Remediază cu AI',
  /** Shown when the lint problems could not be fixed, above the reason */
  'vision.lint.fix.failed': 'Problemele nu au putut fi remediate',
  /** Opens the last rejected fix, without running it, to finish by hand */
  'vision.lint.fix.open-anyway': 'Deschide ultima încercare',
  /** Shown while the fixed query is written */
  'vision.lint.fix.progress': 'Se remediază interogarea…',
  /** Button in the Lint panel when every listed problem has a suggestion, which it writes in place without Agent Actions */
  'vision.lint.fix.suggestions': 'Aplică sugestiile',
  /** Where a lint finding sits in the query, shown under its message */
  'vision.lint.position': 'Linia {{line}}, coloana {{column}}',
  /** Where a lint finding caused by a param's value is: the param, and the item in it (`type`, `types[1]`) */
  'vision.lint.position-param': 'Parametri · {{param}}',
  /** Severity badge of a lint finding */
  'vision.lint.severity.error': 'Eroare',
  /** Severity badge of a lint finding */
  'vision.lint.severity.hint': 'Indiciu',
  /** Severity badge of a lint finding */
  'vision.lint.severity.info': 'Informație',
  /** Severity badge of a lint finding */
  'vision.lint.severity.warning': 'Avertisment',
  /** Lint action writing the type, field or operator a schema finding suggests */
  'vision.lint.use-suggestion': 'Folosește {{suggestion}}',
  /** Button in the request column's action bar that refetches automatically */
  'vision.live.button': 'Preluare live',
  /** Tooltip of the Live button while automatic refetching is off */
  'vision.live.button.start': 'Preia din nou ori de câte ori se modifică documentele din rezultat',
  /** Tooltip of the Stop live button, while the tab refetches automatically */
  'vision.live.button.stop':
    'Nu mai prelua când se modifică documentele din rezultat. Preluarea la cerere rămâne disponibilă, pentru rezultate pe care nicio modificare de document nu le afectează, precum now()',
  /** Error shown when the live connection breaks */
  'vision.live.error': 'Actualizările live s-au deconectat: {{message}}',
  /** The Live fetch button while the tab refetches automatically, stopping it */
  'vision.live.stop': 'Oprește live',
  /** Button in the Mutate panel adding a mutation to the list */
  'vision.mutate.add': 'Adaugă mutație',
  /** Adds a mutation creating a document, with the type of the result's first document */
  'vision.mutate.add.create': 'Creează un document',
  /** Adds a mutation deleting a document, its ID to fill in */
  'vision.mutate.add.delete': 'Șterge un document',
  /** Adds a mutation deleting the documents of the shown result */
  'vision.mutate.add.delete-result': 'Șterge documentele din rezultat',
  /** Adds a mutation patching a document, its ID to fill in */
  'vision.mutate.add.patch': 'Modifică un document (patch)',
  /** Adds a mutation patching the documents of the shown result */
  'vision.mutate.add.patch-result': 'Modifică documentele din rezultat (patch)',
  /** Shown once the mutations were applied */
  'vision.mutate.applied':
    'Aplicat în {{dataset}} în tranzacția {{transactionId}}. Documente modificate: {{count}}.',
  /** Button applying the mutations a dry run showed */
  'vision.mutate.apply': 'Aplică pe {{dataset}}',
  /** Heading of the error shown when applying the mutations failed */
  'vision.mutate.apply-failed': 'Mutațiile nu au fost aplicate',
  /** Next to Apply while the mutations as they are have had no dry run */
  'vision.mutate.apply-needs-preview':
    'Aplicarea trimite ceea ce a arătat o simulare: rulați mai întâi una.',
  /** Option giving array items without a _key one */
  'vision.mutate.auto-keys': 'Adaugă un _key elementelor de array care nu au unul',
  /** Under the option giving array items a _key */
  'vision.mutate.auto-keys.description':
    'Studioul are nevoie de unul pe fiecare element de array pentru a-l edita.',
  /** Button showing a document's changes in the dry run */
  'vision.mutate.changes': 'Modificări',
  /** Shown instead of a document's changes when they could not be loaded or rendered */
  'vision.mutate.changes-failed': 'Modificările nu au putut fi afișate.',
  /** Button retrying to show a document's changes */
  'vision.mutate.changes-retry': 'Reîncearcă',
  /** What the Mutate panel does */
  'vision.mutate.description':
    'Scrieți mutații așa cum le primește Mutations API, într-o listă: create, createOrReplace, createIfNotExists, delete și patch, după ID sau printr-o interogare GROQ. O simulare (dry run) arată ce ar face fiecare mutație fiecărui document, fără a modifica nimic; Aplică le scrie apoi în dataset într-o singură tranzacție, cu contul dumneavoastră.',
  /** What the API says went wrong with one of the mutations */
  'vision.mutate.failure-item': 'Mutația {{index}}: {{message}}',
  /** Tooltip and accessible label of the button opening the generate mutations field */
  'vision.mutate.generate.button': 'Generează mutații',
  /** Explanation under the generate mutations field */
  'vision.mutate.generate.description':
    'Sanity Agent Actions scriu mutațiile pe baza descrierii dumneavoastră, a documentelor din rezultat și a tipurilor lor, iar o simulare (dry run) verifică fiecare încercare; fiecare încercare consumă un credit AI. Ele înlocuiesc mutațiile de aici, iar anularea (undo) le readuce; nu se scrie nimic până nu le aplicați.',
  /** Shown when no mutations could be generated, above the reason */
  'vision.mutate.generate.failed': 'Mutațiile nu au putut fi generate',
  /** Accessible label of the description field in the generate mutations bar */
  'vision.mutate.generate.label': 'Ce ar trebui să facă mutațiile?',
  /** Placeholder of the description field in the generate mutations bar */
  'vision.mutate.generate.placeholder': 'Schimbă titlul documentelor din rezultat în foobar',
  /** Shown while the first attempt at the mutations is written */
  'vision.mutate.generate.progress': 'Se scriu mutațiile…',
  /** Shown while an attempt the dry run turned down is retried */
  'vision.mutate.generate.progress-retry':
    'Se corectează mutațiile (încercarea {{attempt}} din {{max}})…',
  /** Under the dry run: the fields the diffs leave out */
  'vision.mutate.hiding': 'Modificările omit {{fields}}, la fel ca Istoricul.',
  /** Shown when the mutations are not valid JSON */
  'vision.mutate.invalid-json': 'Mutațiile nu sunt JSON valid: {{message}}',
  /** Shown when a mutation does not name exactly one thing to do */
  'vision.mutate.invalid-mutation':
    'Mutația {{index}} necesită exact una dintre create, createOrReplace, createIfNotExists, delete sau patch.',
  /** Label of the mutations editor */
  'vision.mutate.mutations': 'Mutații',
  /** The dry run touched no documents */
  'vision.mutate.no-documents': 'Mutațiile nu afectează niciun document.',
  /** Shown when the JSON is not a list of mutations */
  'vision.mutate.not-a-list':
    'Scrieți o listă de mutații, o singură mutație sau un corp de cerere cu o listă de mutații.',
  /** Under the dry run when it touched more documents than it compares */
  'vision.mutate.not-shown': 'Documente afectate de asemenea, necomparate aici: {{count}}',
  /** A document the mutations create */
  'vision.mutate.operation.create': 'Creare',
  /** A document the mutations delete */
  'vision.mutate.operation.delete': 'Ștergere',
  /** A document the mutations touch without changing its content */
  'vision.mutate.operation.none': 'Fără modificări',
  /** A document the mutations change */
  'vision.mutate.operation.update': 'Actualizare',
  /** Button running the mutations as a dry run */
  'vision.mutate.preview': 'Rulare de probă',
  /** Heading of the error shown when the dry run failed */
  'vision.mutate.preview-failed': 'Rularea de probă a eșuat',
  /** Heading of the dry run's outcome */
  'vision.mutate.preview-heading': 'Rulare de probă',
  /** Shown over a dry run made for other mutations, another dataset or other options */
  'vision.mutate.stale':
    'Mutațiile, dataset-ul sau opțiunile s-au schimbat după această rulare de probă. Rulați-o din nou pentru a le aplica.',
  /** How many documents the dry run changes and leaves as they are */
  'vision.mutate.summary': 'Modificate: {{changed}} · Nemodificate: {{unchanged}}',
  /** In the Response panel: whether a cache answered the query */
  'vision.network.cache': 'Cache',
  /** The API CDN answered from its cache */
  'vision.network.cache.hit': 'Hit',
  /** Under the details of a CDN cache hit */
  'vision.network.cache.hit-explained':
    'CDN-ul a răspuns cu un răspuns pe care îl avea în cache, dintr-o locație apropiată de dvs.; interogarea nu a ajuns la API.',
  /** The API CDN answered with a response this session had not seen */
  'vision.network.cache.miss': 'Miss, din câte poate determina această sesiune',
  /** The API answered, which caches nothing */
  'vision.network.cache.none': 'Niciunul, API-ul răspunde la fiecare cerere cu conținut proaspăt',
  /** In the Response panel: the round trip, from sending the query to the end of the response */
  'vision.network.end-to-end-time': 'Timp total (cap la cap)',
  /** In the Response panel: the endpoint that answered */
  'vision.network.endpoint': 'Răspuns de la',
  /** The live API answered */
  'vision.network.endpoint.api': 'API',
  /** The API CDN answered */
  'vision.network.endpoint.cdn': 'API CDN',
  /** In the Response panel: the time the query took on the server */
  'vision.network.execution-time': 'Timp de execuție',
  /** In the Response panel: the HTTP method the query was sent with */
  'vision.network.method': 'Metodă',
  /** The query and its params went in the URL */
  'vision.network.method.get': 'GET, cu interogarea și parametrii în URL',
  /** The query and its params went in the request body */
  'vision.network.method.post': 'POST, cu interogarea și parametrii ca corp JSON',
  /** Under the method of a POST request: why the query was not sent in the URL */
  'vision.network.method.post-explained':
    'Interogarea și parametrii însumează {{size}} de caractere ca parametri de căutare; de la {{limit}} în sus, @sanity/client le trimite ca corp JSON, deoarece API-ul limitează lungimea unui URL. Opțiunile rămân în URL.',
  /** In the Response panel: the region the query ran in */
  'vision.network.region': 'Interogare rulată în',
  /** The response did not say where the query ran */
  'vision.network.region.unknown': 'Nespecificat',
  /**
   * In the Response panel: the round trip and the time on the server
   * @deprecated no longer in use
   */
  'vision.network.timing': 'Timp',
  /** In the Response panel: the trace of the request, for Sanity support */
  'vision.network.trace': 'ID de trasabilitate',
  /** Tooltip next to the endpoint in the Response panel while queries go to the API */
  'vision.network.use-cdn-hint':
    'Activează Use the API CDN în Opțiuni pentru a trimite interogările prin CDN.',
  /** Names the info button that shows how to send queries through the API CDN */
  'vision.network.use-cdn-hint.label': 'Despre API CDN',
  /** Label of the browser's marker on the Response panel's globe, placed from its time zone */
  'vision.network.you': 'Tu',
  /** Heading of the API version list's dated versions, below its Today option */
  'vision.options.api-version.dated': 'Versiuni datate',
  /** Under vX in the API version list */
  'vision.options.api-version.experimental': 'Experimental',
  /** Under v1 in the API version list */
  'vision.options.api-version.legacy': 'Vechi, nerecomandat',
  /** Under the first option of the API version list, which is today's date */
  'vision.options.api-version.today': 'Astăzi',
  /** Under the API version content variants need, in the API version list */
  'vision.options.api-version.variants': 'Necesar pentru variante',
  /** The first and default option of the dataset, perspective and variant menus, which follows the workspace and navbar */
  'vision.options.auto': 'Automat',
  /** What a picker's button shows while Auto is selected; the name is what Auto resolves to */
  'vision.options.auto.button': 'Automat ({{name}})',
  /** Label of the Options field that holds the API CDN switch */
  'vision.options.caching-label': 'Stocare în cache',
  /** Under the dataset menu's Auto option: the workspace's dataset, which it follows */
  'vision.options.dataset.auto.subtitle': 'Dataset-ul spațiului de lucru: {{dataset}}',
  /** Shown in the dataset menu when the search matches no dataset */
  'vision.options.dataset.no-matches': 'Niciun dataset nu corespunde',
  /** Heading of the dataset menu's datasets no workspace of this project uses */
  'vision.options.dataset.other-datasets': 'Alte dataset-uri',
  /** Placeholder of the search field at the top of the dataset menu */
  'vision.options.dataset.search-placeholder': 'Caută dataset-uri',
  /** Heading of the dataset menu's datasets the other workspaces of this project use */
  'vision.options.dataset.workspace-datasets': 'Dataset-urile spațiului de lucru',
  /** Label for the "Include content source map" switch */
  'vision.options.include-source-map': 'Include harta sursă a conținutului',
  /** Description for the "Include content source map" switch, in its info tooltip */
  'vision.options.include-source-map.description':
    'Adaugă resultSourceMap la răspuns, afișat în fila Content Source Map.',
  /** Under the perspective menu's Auto option; the name is the navbar's perspective */
  'vision.options.perspective.auto.subtitle': 'Urmează studioul: {{name}}',
  /** Under the perspective menu's API default option while the API version does not parse */
  'vision.options.perspective.default.subtitle': 'Valoarea implicită a versiunii API',
  /**
   * Under the perspective menu's API default option: the perspective the API applies to a query
   * without one, for the selected API version
   */
  'vision.options.perspective.default.subtitle-for-version':
    'Implicit {{perspective}} pe versiunea API {{apiVersion}}',
  /** Names the help button beside the perspective menu, which explains perspectives */
  'vision.options.perspective.help': 'Despre perspective',
  /** Heading of the perspective menu's group of perspectives only Vision offers */
  'vision.options.perspective.more': 'Mai multe perspective',
  /** Shown in the perspective menu when the search matches no perspective */
  'vision.options.perspective.no-matches': 'Nicio perspectivă nu se potrivește',
  /**
   * Notice in Options while the API version is too old for any perspective, so queries go out
   * without one. The perspective is named as the perspective select names it; the required
   * version is the first one that takes perspectives.
   */
  'vision.options.perspective.not-sent':
    'Perspectiva {{perspective}} nu este trimisă: versiunea de API {{apiVersion}} nu acceptă perspective, deci interogările rulează fără una. Folosiți {{requiredApiVersion}} sau o versiune ulterioară pentru a o aplica.',
  /**
   * Notice in Options while the API version is too old for release perspectives (a pinned
   * release, scheduled drafts), so queries go out without a perspective. The required version is
   * the first one that takes releases in a perspective.
   */
  'vision.options.perspective.not-sent-release':
    'Perspectiva {{perspective}} nu este trimisă: versiunea de API {{apiVersion}} nu acceptă perspective de release, deci interogările rulează fără una. Folosiți {{requiredApiVersion}} sau o versiune ulterioară pentru a o aplica.',
  /** Under the perspective menu's raw option */
  'vision.options.perspective.raw.subtitle':
    'Fiecare document așa cum este stocat, inclusiv ciornele și versiunile',
  /** Placeholder of the search field at the top of the perspective menu */
  'vision.options.perspective.search-placeholder': 'Căutați perspective',
  /** Label of the switch that sends queries to the API CDN */
  'vision.options.use-cdn': 'Folosiți API CDN',
  /** Note in the API CDN switch's info tooltip while the studio signs in with a cookie */
  'vision.options.use-cdn.anonymous':
    'Acest studio vă autentifică printr-un cookie, pe care API CDN nu îl primește niciodată: răspunde ca unui vizitator anonim, cu ceea ce arată un dataset public.',
  /**
   * Why the API CDN is asked for but not used: the perspective is the one the perspective
   * select shows, such as "Global (drafts)"
   */
  'vision.options.use-cdn.blocked':
    'API CDN nu servește ciorne sau release-uri, așa că interogările cu perspectiva {{perspective}} merg către API. Cu published sau raw folosesc CDN-ul.',
  /** Heading of the notice shown while the perspective keeps queries off the API CDN */
  'vision.options.use-cdn.blocked.title': 'Interogările merg către API, nu către CDN',
  /** Description of the API CDN switch, in its info tooltip */
  'vision.options.use-cdn.description':
    'Trimite interogarea către API CDN, ca useCdn: true în @sanity/client, cu perspectivele published și raw: ciornele și release-urile merg întotdeauna către API. Răspunsurile sunt păstrate în cache până la un minut; panoul Response arată când un răspuns provine din cache.',
  /** The short line under the API CDN switch; the rest is in its tooltip */
  'vision.options.use-cdn.summary': 'Răspunsuri din cache, pentru published și raw',
  /** Button in the API CDN notice switching the tab to the published perspective */
  'vision.options.use-cdn.use-published': 'Folosiți perspectiva published',
  /** Label of the variant field */
  'vision.options.variant-label': 'Variantă',
  /** Under the variant menu's Auto option; the name is the navbar's variant */
  'vision.options.variant.auto.subtitle': 'Urmează studioul: {{name}}',
  /** Under the variant menu's Auto option while the navbar has no variant selected */
  'vision.options.variant.auto.subtitle-none':
    'Urmează studioul, care nu are nicio variantă selectată',
  /** Variant option sending no variant */
  'vision.options.variant.none': 'Niciuna',
  /** Under the variant menu's None option */
  'vision.options.variant.none.subtitle': 'Interogări fără variantă',
  /**
   * Accessible name of the chip in the request column's action bar while the tab queries another
   * dataset than the workspace; the chip shows a database icon and the dataset name
   */
  'vision.overrides.dataset.button': 'Dataset {{dataset}}',
  /** Tooltip of the dataset override chip */
  'vision.overrides.dataset.tooltip':
    'Datasetul {{dataset}} diferă de datasetul workspace-ului {{workspaceDataset}}. Selectați pentru a-l schimba în Opțiuni.',
  /**
   * Accessible name of the chip in the request column's action bar while the tab's perspective
   * differs from the navbar's; the chip shows the perspective menu's icon and the perspective name
   */
  'vision.overrides.perspective.button': 'Perspectiva {{perspective}}',
  /** Tooltip of the perspective override chip; both names as the perspective select shows them */
  'vision.overrides.perspective.tooltip':
    'Perspectiva {{perspective}} diferă de perspectiva globală {{globalPerspective}}. Selectați pentru a o schimba în Opțiuni.',
  /** Chip in the request column's action bar while the tab sends no variant but the navbar has one */
  'vision.overrides.variant.button': 'Fără variantă',
  /** Tooltip of the variant override chip */
  'vision.overrides.variant.tooltip':
    'Interogările nu trimit nicio variantă, ceea ce diferă de varianta globală {{variant}}. Selectați pentru a o schimba în Opțiuni.',
  /** Accessible label for collapsing a bottom panel */
  'vision.panel.collapse': 'Restrângeți panoul',
  /** Label of the Delta tab in the response panel, which tests the query in delta mode */
  'vision.panel.delta': 'Delta',
  /** Accessible label for expanding a bottom panel */
  'vision.panel.expand': 'Extinde panoul',
  /** Label of the "Explain" tab in the response panel: the query plan and an explanation */
  'vision.panel.explain': 'Explică',
  /** Label of the Functions tab in the request panel */
  'vision.panel.functions': 'Funcții',
  /** Label of the "History" tab in the response panel */
  'vision.panel.history': 'Istoric',
  /** Label of the "Lint" tab in the request panel, listing the query's lint findings */
  'vision.panel.lint': 'Lint',
  /** Label of the Lint tab when the query has findings. `count` is how many */
  'vision.panel.lint-count': 'Lint ({{count}})',
  /** Label of the Mutate tab in the response panel, which runs and applies mutations */
  'vision.panel.mutate': 'Mutate',
  /** Label of the "Options" panel in the request column */
  'vision.panel.options': 'Opțiuni',
  /** Label of the "Response" tab in the response panel */
  'vision.panel.response': 'Răspuns',
  /** Label of the "Content Source Map" tab in the response panel */
  'vision.panel.source-map': 'Content Source Map',
  /** Button adding an item to a list param in the params form */
  'vision.params-form.add-item': 'Adaugă element',
  /** Placeholder of a params form field that takes any JSON value */
  'vision.params-form.any-placeholder': 'Orice valoare JSON; alt text este trimis ca șir',
  /** Accessible label of the button setting a param the query treats as optional to null */
  'vision.params-form.clear': 'Setează ${{name}} la null',
  /** Accessible label of the info icon showing a params form field's type and usages */
  'vision.params-form.details': 'Despre ${{name}}',
  /** Shown in the params form when the query uses no params */
  'vision.params-form.empty':
    'Interogarea nu folosește parametri. Fiecare $name din ea primește aici un câmp.',
  /** Shown in the params form while the params JSON cannot be parsed */
  'vision.params-form.invalid-json':
    'Parametrii nu sunt JSON valid. Corectați-i în vizualizarea JSON pentru a-i edita aici.',
  /** A boolean param's value is not true or false; it is sent anyway */
  'vision.params-form.invalid.boolean': 'Nu este true sau false; trimis ca {{value}}',
  /** A document type param's value is not a document type of the workspace; it is sent anyway */
  'vision.params-form.invalid.document-type':
    'Nu este un tip de document din acest workspace; trimis oricum',
  /** A whole number param (a slice bound, a count, a field of whole numbers) holds a fraction */
  'vision.params-form.invalid.integer': 'Nu este un număr întreg; trimis oricum',
  /** A list param's value is not a list; it is sent anyway */
  'vision.params-form.invalid.list': 'Nu este o listă; trimis ca {{value}}',
  /** A number param's value is above the largest value the query or the schema takes */
  'vision.params-form.invalid.max': 'Mai mult de {{max}}; trimis oricum',
  /** A number param's value is below the smallest value the query or the schema takes */
  'vision.params-form.invalid.min': 'Mai puțin de {{min}}; trimis oricum',
  /** A number param's value is not a number; it is sent anyway */
  'vision.params-form.invalid.number': 'Nu este un număr; trimis ca text',
  /** A param's value is not one of the values the schema allows; it is sent anyway */
  'vision.params-form.invalid.option': 'Nu este una dintre valorile cunoscute; trimis oricum',
  /** A text param's value is not text; it is sent anyway */
  'vision.params-form.invalid.string': 'Nu este text; trimis ca {{value}}',
  /** Accessible label of an item input of a list param in the params form */
  'vision.params-form.item-label': '${{name}}, element {{index}}',
  /** Placeholder of an item input of a list param in the params form */
  'vision.params-form.item-placeholder': 'Element',
  /**
   * Shown under a list param in the Form view when it has more items than the form renders.
   * Switch to the JSON view to edit the rest.
   */
  'vision.params-form.list-truncated':
    'Elemente afișate de la început: {{shown}} din {{count}}. Treceți la JSON pentru a edita restul.',
  /** Shown in the params form when the workspace schema could not be read */
  'vision.params-form.no-schema':
    'Tipurile provin doar din interogare: schema workspace-ului nu a putut fi citită.',
  /** Shown in the params form while the params JSON is valid but not an object, such as a list; fields would replace it */
  'vision.params-form.not-an-object':
    'Parametrii nu sunt un obiect JSON, deci sunt trimiși ca {}. Schimbați-i într-un obiect în vizualizarea JSON pentru a-i edita aici.',
  /** Placeholder of a params form field without a value, and the state of an unset boolean */
  'vision.params-form.not-set': 'Nesetat',
  /** Placeholder of a params form field whose param is null; typing sends text instead */
  'vision.params-form.null': 'null',
  /** Accessible label of the preview of an object param, which opens a dialog to edit its keys */
  'vision.params-form.object.edit': 'Editează {{name}}',
  /** In the dialog of an object param whose keys are neither read by the query nor set */
  'vision.params-form.object.empty':
    'Interogarea nu citește nicio cheie a acestui parametru. Folosiți JSON-ul parametrilor pentru a adăuga câteva.',
  /** Button removing a param the query does not use from the params */
  'vision.params-form.remove': 'Elimină',
  /** Button removing every param the query does not use from the params */
  'vision.params-form.remove-all': 'Elimină tot',
  /** Accessible label of the button removing an item from a list param */
  'vision.params-form.remove-item': 'Elimină elementul',
  /** Tooltip of the alert icon of a params form field whose param has no value */
  'vision.params-form.required': 'Interogarea eșuează până când acest parametru are o valoare',
  /** Shown in the params form when the query does not parse */
  'vision.params-form.syntax-error':
    'Interogarea nu poate fi analizată, deci parametrii ei sunt listați fără tipuri.',
  /** In the details tooltip of a params form field: the type of value the query expects */
  'vision.params-form.type-detail': 'tip: {{type}}',
  /** Type hint of a params form field: any JSON value */
  'vision.params-form.type.any': 'orice valoare JSON',
  /** Type hint of a params form field: true or false */
  'vision.params-form.type.boolean': 'adevărat sau fals',
  /** Type hint of a params form field: an ISO 8601 date and time */
  'vision.params-form.type.datetime': 'dată și oră (ISO 8601)',
  /** Type hint of a params form field: a document ID */
  'vision.params-form.type.document-id': 'ID document',
  /** Type hint of a params form field: one of the workspace's document types */
  'vision.params-form.type.document-type': 'tip de document',
  /** Type hint of a params form field: a whole number */
  'vision.params-form.type.integer': 'număr întreg',
  /** Type hint of a params form field: a list of values */
  'vision.params-form.type.list': 'listă, fiecare {{type}}',
  /** Type hint of a params form field: a number with a largest value */
  'vision.params-form.type.max': '{{type}}, cel mult {{max}}',
  /** Type hint of a params form field: a number with a smallest value */
  'vision.params-form.type.min': '{{type}}, cel puțin {{min}}',
  /** Type hint of a params form field: a number */
  'vision.params-form.type.number': 'număr',
  /** Type hint of a params form field: an object whose keys the query reads */
  'vision.params-form.type.object': 'obiect',
  /** Type hint of a params form field: one of the values the schema allows */
  'vision.params-form.type.options': '{{type}}, una dintre valorile permise (total: {{count}})',
  /** Type hint of a params form field: a number between a smallest and a largest value */
  'vision.params-form.type.range': '{{type}}, de la {{min}} la {{max}}',
  /** Type hint of a params form field: text */
  'vision.params-form.type.string': 'text',
  /** Accessible label of the info icon by the unused params heading, about where types come from */
  'vision.params-form.types-details': 'Despre tipurile parametrilor',
  /** Heading of the params the query does not use, listed in the params form */
  'vision.params-form.unused': 'Neutilizați de interogare',
  /** Before the expressions that use a param, in the params form */
  'vision.params-form.used-in': 'Utilizat în',
  /** Accessible label of the `…` menu next to the params view tabs */
  'vision.params.actions': 'Acțiuni pentru parametri',
  /** Accessible label of the button next to the params view tabs that copies the params */
  'vision.params.copy': 'Copiază parametrii',
  /** Accessible name of the params JSON editor */
  'vision.params.editor': 'Parametrii interogării, JSON',
  /** Menu item in the params `…` menu exporting TypeScript types for the params */
  'vision.params.export-typescript': 'Exportă TypeScript…',
  /** Tooltip of the params export menu items when the query uses no params */
  'vision.params.export-unavailable':
    'Interogarea nu folosește parametri pentru care să se exporte tipuri',
  /** Menu item in the params `…` menu exporting a Zod schema for the params */
  'vision.params.export-zod': 'Exportă Zod…',
  /** Note at the top of the dialog exporting types for the params */
  'vision.params.export.source':
    'Dedus din modul în care interogarea folosește fiecare parametru, în raport cu schema workspace-ului, în același mod în care formularul de parametri îi tipizează.',
  /** Shown in the params export dialog when the workspace schema could not be read */
  'vision.params.export.source-no-schema':
    'Dedus din modul în care interogarea folosește fiecare parametru. Schema workspace-ului nu a putut fi citită, astfel că parametrii comparați cu câmpuri sunt tipizați doar în măsura în care o indică interogarea.',
  /** Caution in the params export dialog when the query does not parse */
  'vision.params.export.syntax-error':
    'Interogarea nu poate fi analizată, deci parametrii ei sunt tipizați ca unknown până când va putea fi.',
  /** Title of the dialog exporting TypeScript types for the params */
  'vision.params.export.title-typescript': 'Exportă parametrii ca TypeScript',
  /** Title of the dialog exporting a Zod schema for the params */
  'vision.params.export.title-zod': 'Exportă parametrii ca Zod',
  /** Accessible label of the button next to the params view menu that reformats the params JSON */
  'vision.params.format': 'Formatează parametrii',
  /** Accessible label of the params view dropdown, with the view it shows such as JSON */
  'vision.params.view.button': 'Editează parametrii ca: {{view}}',
  /** Menu item editing the params as a form inferred from the query */
  'vision.params.view.form': 'Formular',
  /** Menu item editing the params as JSON */
  'vision.params.view.json': 'JSON',
  /** Accessible label of the menu switching how the params are edited */
  'vision.params.view.label': 'Editează parametrii ca',
  /** Toast shown after a query URL was pasted and loaded into the tab */
  'vision.paste.parsed': 'Interogare încărcată din URL-ul lipit',
  /** Toast shown after a curl command for a query was pasted and loaded into the tab */
  'vision.paste.parsed-curl': 'Interogare încărcată din comanda cURL lipită',
  /** Toast shown when a pasted URL used a content variant the tab does not send */
  'vision.paste.unavailable-variant':
    'URL-ul lipit a folosit varianta „{{variant}}”; selectați-o în bara de navigare pentru a rula interogarea cu ea.',
  /** Toast shown when the dataset of a pasted URL is not available here */
  'vision.paste.unknown-dataset':
    'Dataset-ul „{{dataset}}” din URL-ul lipit nu este disponibil aici; se păstrează cel curent.',
  /** Toast shown when the perspective of a pasted URL cannot be used */
  'vision.paste.unsupported-perspective':
    'Perspectiva din URL-ul lipit nu este acceptată aici, se păstrează cea curentă.',
  /** Toast shown when a pasted URL used a content variant, but this workspace has variants switched off */
  'vision.paste.variants-disabled':
    'URL-ul lipit a folosit varianta „{{variant}}”; în acest workspace variantele sunt dezactivate, așa că interogarea rulează fără ea.',
  /** Accessible label for the query actions menu */
  'vision.query.actions': 'Acțiuni pentru interogare',
  /** Tooltip when automatic refetching is not available for the API version */
  'vision.query.auto-refetch.unsupported':
    'Reîncărcarea automată necesită versiunea de API v2021-03-25 sau o versiune ulterioară.',
  /** Accessible label of the button in the query editor's corner that copies the query */
  'vision.query.copy': 'Copiază interogarea',
  /** Accessible name of the query editor */
  'vision.query.editor': 'Interogare GROQ',
  /** Menu item opening the export query dialog */
  'vision.query.export': 'Exportă interogarea…',
  /** Accessible label of the button in the query editor's corner that reformats the query */
  'vision.query.format': 'Formatează interogarea',
  /** Toast shown when the query could not be reformatted */
  'vision.query.prettify.failed': 'Interogarea nu a putut fi formatată',
  /** The Fetch button while a fetch is running, stopping it; paired with Stop live */
  'vision.query.stop': 'Oprește',
  /** Tooltip and accessible label of the Stop button, which stops the running fetch only */
  'vision.query.stop.description': 'Oprește încărcarea',
  /**
   * Button next to Fetch in the classic tool that switches to the redesigned one
   * @deprecated no longer in use
   */
  'vision.redesign.try': 'Încearcă noul design',
  /**
   * Tooltip of the button next to Fetch in the classic tool that switches to the redesign
   * @deprecated no longer in use
   */
  'vision.redesign.try.description':
    'Treci la Vision redesenat, în versiune beta. Poți reveni oricând din bara sa laterală.',
  /** Empty state of the response panel before anything was fetched */
  'vision.response.empty': 'Nu s-a încărcat nimic încă',
  /** Label for the payload size in the response tab */
  'vision.response.payload-size': 'Dimensiunea payload-ului',
  /** Label for the sync tags in the response tab */
  'vision.response.sync-tags': 'Sync tags',
  /** Shown when the response carried no sync tags */
  'vision.response.sync-tags.none': 'Niciun sync tag în răspuns',
  /** Tooltip of a sync tag that stands for the whole of another dataset, read through a cross-dataset reference */
  'vision.response.sync-tags.other-dataset':
    'Acest tag acoperă întregul dataset „{{dataset}}”, citit printr-o referință între dataset-uri. Cu Sanity Live sau live fetch, orice modificare din acel dataset declanșează o reîncărcare.',
  /** Under the sync tags when some of them stand for nothing the lookup could find */
  'vision.response.sync-tags.partly-resolved':
    'Etichete de sincronizare care nu au putut fi rezolvate și sunt afișate așa cum au fost primite: {{count}} din {{total}}.',
  /** Under the sync tags when looking up what they stand for failed */
  'vision.response.sync-tags.resolve-failed': 'Nu s-au putut rezolva sync tags: {{message}}',
  /** Under the sync tags while the lookup of what they stand for is running */
  'vision.response.sync-tags.resolving': 'Se rezolvă sync tags…',
  /** Tooltip of the Sync tags label while it shows what the tags stand for */
  'vision.response.sync-tags.show-raw': 'Afișează sync tags în forma primită',
  /** Tooltip of the Sync tags label while it shows the tags as they came */
  'vision.response.sync-tags.show-resolved': 'Afișează ce reprezintă sync tags',
  /** Tooltip of a sync tag the lookup could not resolve */
  'vision.response.sync-tags.unresolved':
    'Nerezolvat: niciun tip, slug, document sau dataset comparat ori citit de interogare nu a răspuns cu acest tag în cele {{budget}} sondări ale căutării.',
  /** Tooltip of the sync tag that stands for the whole dataset, the `*` or `ALL` tag */
  'vision.response.sync-tags.wildcard':
    'Acest tag acoperă întregul dataset. Cu Sanity Live sau live fetch, orice modificare din dataset declanșează o reîncărcare.',
  /** Under the query URL when the request went out as a POST body rather than that URL */
  'vision.response.url.sent-as-post':
    'Trimis ca payload POST: interogarea și parametrii sunt prea lungi pentru un URL, așa că @sanity/client le-a trimis ca JSON. Lipirea acestui URL în Vision încarcă în continuare interogarea.',
  /** Toast shown after the whole result was copied from the result tree or graph */
  'vision.result.copied': 'Rezultat copiat în clipboard',
  /** Toast shown after a value in the result was copied, with its path such as [0].author.name */
  'vision.result.copied-value': 'S-a copiat {{path}}',
  /**
   * Button in the result's action bar copying the result as JSON
   * @deprecated no longer in use
   */
  'vision.result.copy': 'Copiază rezultatul',
  /** Button next to each property in the result tree, copying its value */
  'vision.result.copy-value': 'Copiază valoarea',
  /** Toast confirming the document list copied a document's ID */
  'vision.result.documents.copied-id': 'S-a copiat {{id}}',
  /** Button on a row of the document list copying the document's ID */
  'vision.result.documents.copy-id': 'Copiază ID-ul',
  /** Empty state of a document list whose result lists no documents */
  'vision.result.documents.empty': 'Rezultatul nu conține documente',
  /** Button in the document list that has Agent Actions change the query for the list to show it */
  'vision.result.documents.fit': 'Actualizează interogarea cu AI',
  /** Shown beside the button over a list whose rows lack attributes the list shows, which it names */
  'vision.result.documents.fit.description':
    'Aceste rânduri nu au {{fields}}. Agent Actions le poate adăuga în interogare, păstrându-i filtrul și comentariile; fiecare încercare consumă un credit AI.',
  /** Shown under the expected shape when the result is not a document list */
  'vision.result.documents.fit.description-invalid':
    'Agent Actions poate modifica interogarea pentru a lista documente, păstrându-i filtrul și comentariile; fiecare încercare consumă un credit AI.',
  /** Shown when the query could not be changed for the document list, above the reason */
  'vision.result.documents.fit.failed': 'Interogarea nu a putut fi actualizată',
  /** Shown while the first attempt at the query for the document list is written */
  'vision.result.documents.fit.progress': 'Se actualizează interogarea pentru listă…',
  /** Shown when some items of the result have no _id, with how many and how many items there are */
  'vision.result.documents.invalid.missing-id':
    'Elemente fără _id: {{count}} din {{total}}, așa că vizualizarea Documente nu le poate lista. _id este obligatoriu. _type, title, subtitle și media sunt opționale. Structura așteptată:',
  /** Shown when the result is not an array, so Documents cannot list it */
  'vision.result.documents.invalid.not-array':
    'Acest rezultat nu este un array, deci Documents nu îl poate lista. _id este obligatoriu. _type, title, subtitle și media sunt opționale. Structura așteptată:',
  /** Button on a row of the document list opening the document in a new browser tab */
  'vision.result.documents.open-new-tab': 'Deschide într-o filă nouă',
  /** Tooltip and accessible label of the button after an `_id` or `_ref` in the result tree, opening that document */
  'vision.result.edit-document': 'Editează documentul',
  /** Accessible name of the read-only editor showing the result as JSON */
  'vision.result.editor': 'Rezultat, JSON',
  /** Empty state of the result view */
  'vision.result.empty': 'Rulați interogarea pentru a vedea rezultatul aici',
  /** Menu item saving the result as a CSV file */
  'vision.result.export-csv': 'Salvează ca CSV…',
  /** Menu item saving the result as a JSON file */
  'vision.result.export-json': 'Salvează ca JSON…',
  /** Menu item opening the TypeScript export dialog */
  'vision.result.export-typescript': 'Exportă TypeScript…',
  /** Menu item opening the Zod export dialog */
  'vision.result.export-zod': 'Exportă Zod…',
  /** Button on a graph node hiding the objects and arrays it holds */
  'vision.result.graph.collapse': 'Ascunde conținutul',
  /** Button on a collapsed graph node showing the objects and arrays it holds again */
  'vision.result.graph.expand': 'Afișează obiectele și tablourile conținute ({{count}})',
  /** Button fitting the whole graph in view */
  'vision.result.graph.fit': 'Potrivește în vizualizare',
  /** Accessible label of the graph, saying how to move around in it */
  'vision.result.graph.label':
    'Graficul rezultatului: trageți pentru a vă deplasa, derulați pentru a mări; cu focus, săgețile deplasează, + și - măresc sau micșorează, 0 potrivește',
  /** Ends the note on a graph that leaves part of this result out */
  'vision.result.graph.left-out-hint': 'Vizualizările arbore și JSON afișează tot conținutul.',
  /** The last row of a graph node with more entries than it lists */
  'vision.result.graph.more': '… în plus: {{count}}',
  /** Note on a graph of a result with more objects and arrays than it draws */
  'vision.result.graph.node-limit': 'Sunt desenate doar primele {{nodes}} obiecte și matrice.',
  /**
   * Note on a graph whose objects or arrays have more entries than it lists; the nodes are the
   * ones in this result, each with its number of entries
   */
  'vision.result.graph.partial': 'Sunt listate doar primele {{rows}} intrări pentru {{nodes}}.',
  /** After the objects and arrays the note names, how many more list only their first entries */
  'vision.result.graph.partial.more': 'și altele ({{count}})',
  /** An object or array in the note, with how many entries it has (always more than listed) */
  'vision.result.graph.partial.node': '{{name}} ({{entries}} intrări)',
  /** Title of the graph node of the result itself */
  'vision.result.graph.root': 'rezultat',
  /** Button zooming into the graph */
  'vision.result.graph.zoom-in': 'Mărește',
  /** Button zooming out of the graph */
  'vision.result.graph.zoom-out': 'Micșorează',
  /** Tooltip and accessible label of the result header's menu of export and save options */
  'vision.result.more-actions': 'Mai multe acțiuni',
  /** Accessible label of the result view dropdown, with the view it shows such as JSON */
  'vision.result.view.button': 'Vizualizare rezultat: {{view}}',
  /** View listing a result shaped `*[]{_id, _type, title?, subtitle?, media?}` as document previews */
  'vision.result.view.documents': 'Documente',
  /** View showing the result as a graph of its objects and arrays */
  'vision.result.view.graph': 'Grafic',
  /** View showing the result as indented JSON text, to select and copy from */
  'vision.result.view.json': 'JSON',
  /** Accessible label of the menu that switches how the result shows */
  'vision.result.view.label': 'Vizualizare rezultat',
  /** View showing the result as a tree to browse */
  'vision.result.view.tree': 'Arbore',
  /** Empty state of the Shared tabs and Restore tabs drawers when the search matches nothing */
  'vision.saved.empty-search': 'Niciun tab nu corespunde căutării',
  /** Toast shown when a shared link names an API version that does not exist */
  'vision.saved.link-invalid-api-version':
    'Acest link partajat nu a putut fi deschis: „{{apiVersion}}” nu este o versiune API validă.',
  /** Toast shown when a shared link has a parameter whose value is not valid JSON */
  'vision.saved.link-invalid-params':
    'Acest link partajat nu a putut fi deschis: valoarea parametrului „{{param}}” nu este JSON valid.',
  /** Toast shown when a shared link carries no query */
  'vision.saved.link-missing-query':
    'Acest link partajat nu a putut fi deschis: nu conține nicio interogare.',
  /** Toast shown when a shared link is not the URL of a Content Lake query */
  'vision.saved.link-not-a-query-url':
    'Acest link partajat nu a putut fi deschis: nu este URL-ul unei interogări.',
  /** Menu item loading a shared tab into the active tab */
  'vision.saved.load-in-current-tab': 'Încarcă în tabul curent',
  /** Menu item opening a shared tab in a new tab */
  'vision.saved.open-in-new-tab': 'Deschide într-un tab nou',
  /** Toast shown when saved queries were opened as tabs, which happens once in each browser */
  'vision.saved.opened-as-tabs': 'Interogări salvate deschise ca file: {{count}}',
  /** Menu item renaming a shared tab */
  'vision.saved.rename': 'Redenumește',
  /** Toast shown when an opened shared tab used a content variant the tab does not send */
  'vision.saved.unavailable-variant':
    'Acest tab partajat a folosit varianta „{{variant}}”; selectați-o în bara de navigare pentru a rula interogarea cu ea.',
  /** Toast shown when an opened shared tab names a dataset that is not available here */
  'vision.saved.unknown-dataset':
    'Datasetul „{{dataset}}” al acestui tab partajat nu este disponibil aici, se păstrează cel curent.',
  /** Toast shown when an opened shared tab used a content variant, but this workspace has variants switched off */
  'vision.saved.variants-disabled':
    'Acest tab partajat a folosit varianta „{{variant}}”; acest workspace are variantele dezactivate, deci interogarea rulează fără ea.',
  /** Completion detail of a document type name without a title, in `_type == "…"` */
  'vision.schema.editor.document-type': 'Tip de document',
  /** Under a field's type in its completion info and hover: the schema types that declare it */
  'vision.schema.editor.field-of': 'Câmp al {{types}}',
  /** Link at the end of an operator's hover documentation in the query editor */
  'vision.schema.editor.operator-reference': 'Referința operatorilor GROQ',
  /** Under a param's type in its hover, when the params give it no value yet */
  'vision.schema.editor.param-not-set':
    'Încă nu există nicio valoare în parametri; se așteaptă în funcție de modul în care interogarea o folosește',
  /** Under a param's type in its hover: the type is its value in the params */
  'vision.schema.editor.param-value': 'Valoarea sa în parametri',
  /** Completion detail of the fields every document or reference has (`_id`, `_ref`) */
  'vision.schema.editor.system-field': 'Câmp de sistem',
  /** Explains the settings that switch Vision's AI features off */
  'vision.settings.ai.description':
    'Aceste funcții scriu cu Sanity Agent Actions și folosesc creditele AI ale organizației dvs. Dezactivați-le pe cele pe care nu le doriți; alegerea este salvată în acest browser.',
  /** Switch in the settings for editing queries with Agent Actions */
  'vision.settings.ai.edit-query': 'Editează interogările',
  /** Description of the switch for editing queries with Agent Actions */
  'vision.settings.ai.edit-query.description':
    'Editarea modifică interogarea conform descrierii dvs.',
  /** Switch in the settings that turns every AI feature on or off */
  'vision.settings.ai.enabled': 'Folosește funcțiile AI',
  /** Switch in the settings for explaining queries with Agent Actions */
  'vision.settings.ai.explain-query': 'Explică interogările',
  /** Description of the switch for explaining queries with Agent Actions */
  'vision.settings.ai.explain-query.description':
    'Explică-mi acest lucru în panoul Explain. Planul interogării rămâne disponibil.',
  /** Switch in the settings for fixing lint problems with Agent Actions */
  'vision.settings.ai.fix-lint': 'Remediază problemele de lint',
  /** Description of the switch for fixing lint problems with Agent Actions */
  'vision.settings.ai.fix-lint.description':
    'Fix with AI în panoul Lint remediază problemele găsite de linter.',
  /** Switch in the settings for generating mutations with Agent Actions */
  'vision.settings.ai.generate-mutations': 'Generează mutații',
  /** Description of the switch for generating mutations with Agent Actions */
  'vision.settings.ai.generate-mutations.description':
    'Generate în panoul Mutate scrie mutații pornind de la o descriere.',
  /** Switch in the settings for generating queries with Agent Actions */
  'vision.settings.ai.generate-query': 'Generează interogări',
  /** Description of the switch for generating queries with Agent Actions */
  'vision.settings.ai.generate-query.description':
    'Generate scrie interogarea pornind de la o descriere.',
  /** Title of the settings that switch Vision's AI features off */
  'vision.settings.ai.title': 'Funcții AI',
  /** Button in the settings dialog that clears the stored state */
  'vision.settings.clear-storage': 'Șterge stocarea',
  /** Confirmation button for clearing the storage */
  'vision.settings.clear-storage.confirm': 'Da, șterge stocarea',
  /** Explanation of what clearing the storage does */
  'vision.settings.clear-storage.description':
    'Șterge biblioteca de funcții și filele închise și resetează filele deschise și aceste valori implicite în acest browser. Filele partajate sunt păstrate.',
  /** Toast shown after the storage was cleared */
  'vision.settings.clear-storage.success': 'Stocarea a fost ștearsă',
  /** Explanation at the top of the settings dialog */
  'vision.settings.description':
    'Valori implicite pentru filele noi. Filele deschise își păstrează propriile opțiuni.',
  /** Switch in the settings that reformats a prettified query when the query editor is resized */
  'vision.settings.editor.auto-format-on-resize': 'Formatează automat GROQ la redimensionare',
  /** Description of the switch that reformats a prettified query when the query editor is resized */
  'vision.settings.editor.auto-format-on-resize.description':
    'Când editorul de interogări devine mai lat sau mai îngust, o interogare aranjată cu Prettify este aranjată din nou pentru noua lățime. Interogările formatate de dvs. rămân neschimbate.',
  /** Title of the settings section about the query editor */
  'vision.settings.editor.title': 'Editor de interogări',
  /** Explains the settings that pick the snippets of the Export query dialog and their order */
  'vision.settings.export-snippets.description':
    'Fragmentele pe care le oferă dialogul Export query, ca file, în această ordine. Dezactivați-le pe cele pe care nu le folosiți; alegerea este salvată în acest browser.',
  /** Accessible label of the button that moves an export snippet one tab later */
  'vision.settings.export-snippets.move-down': 'Mută {{snippet}} în jos',
  /** Accessible label of the button that moves an export snippet one tab earlier */
  'vision.settings.export-snippets.move-up': 'Mută {{snippet}} în sus',
  /** Button that shows every export snippet again, in the default order */
  'vision.settings.export-snippets.reset': 'Revino la valorile implicite',
  /** Title of the settings that pick the snippets of the Export query dialog */
  'vision.settings.export-snippets.title': 'Fragmente de export',
  /** Explains the setting listing the fields left out of History diffs */
  'vision.settings.history-diff.description':
    'O cale de câmp pe linie. O cale se potrivește la orice adâncime a unui rezultat, deci _rev ascunde revizia fiecărui document din el. Fiecare diferență le poate afișa în continuare.',
  /** Button restoring the default fields left out of History diffs */
  'vision.settings.history-diff.reset': 'Revino la valorile implicite',
  /** Label of the setting listing the fields left out of History diffs */
  'vision.settings.history-diff.title': 'Câmpuri ascunse din diferențele History',
  /** Switch in the settings that lets the Sync tags row show what each tag stands for */
  'vision.settings.response.resolve-sync-tags': 'Rezolvă sync tags',
  /** Description of the switch that lets the Sync tags row show what each tag stands for */
  'vision.settings.response.resolve-sync-tags.description':
    'Afișează documentele pe care le reprezintă fiecare sync tag din panoul Response: fiecare document, un tip, un id sau un slug. Faceți clic pe Sync tags pentru a trece la tag-urile așa cum au sosit. Găsirea documentelor trimite câteva interogări suplimentare către dataset-ul din care provine răspunsul.',
  /** Title of the settings section about the Response panel */
  'vision.settings.response.title': 'Panoul Response',
  /** Switch in the settings that turns the Content Source Map features on */
  'vision.settings.source-map.enabled': 'Funcții Content Source Map',
  /** Description of the switch in the settings that turns the Content Source Map features on */
  'vision.settings.source-map.enabled.description':
    'Afișează opțiunea „Include content source map” și fila Content Source Map. Cât timp este dezactivat, interogările și fragmentele Export query nu solicită niciodată un source map.',
  /** Label of the setting picking the `resultSourceMap` value queries send */
  'vision.settings.source-map.format': 'Formatul source map',
  /** Option of the content source map format setting: `resultSourceMap: true` */
  'vision.settings.source-map.format.default': 'Standard (true)',
  /** Description of the setting picking the `resultSourceMap` value queries send */
  'vision.settings.source-map.format.description':
    'Valoarea resultSourceMap trimisă ori de câte ori o interogare cere un source map: cu „Include content source map” activat, din Fetch source map și în fragmentele Export query.',
  /** Option of the content source map format setting: `resultSourceMap: 'withKeyArraySelector'` */
  'vision.settings.source-map.format.with-key-array-selector':
    'Elemente de array după _key (withKeyArraySelector)',
  /** Title of the settings section about Content Source Maps */
  'vision.settings.source-map.title': 'Content Source Map',
  /** Title of the settings dialog */
  'vision.settings.title': 'Setări',
  /** Empty state of the shared tabs panel */
  'vision.shared.empty':
    'Încă nu există file partajate. Pentru a partaja una cu toți cei care folosesc acest dataset, folosiți Share tab din meniul More actions de deasupra interogării sale.',
  /** Shortcut description: close dialogs and menus */
  'vision.shortcuts.close': 'Închide dialogurile și meniurile',
  /** Shortcut description: close the query tab that is showing */
  'vision.shortcuts.close-tab': 'Închide fila curentă',
  /** Shortcut that lists the functions matching the name being typed in the query editor */
  'vision.shortcuts.complete': 'Completează numele unei funcții',
  /** Shortcut description: copy the query, or the params while they have focus */
  'vision.shortcuts.copy-query': 'Copiază interogarea sau parametrii cât timp au focus',
  /** Shortcut that turns the selected projection, or the one around the cursor, into a custom function */
  'vision.shortcuts.extract-function': 'Extrage proiecția de la cursor într-o funcție',
  /** Shortcut description: run the query */
  'vision.shortcuts.fetch': 'Execută interogarea',
  /**
   * Note under the editor shortcuts in the keyboard shortcuts dialog. Tab indents inside the code
   * editors, so the keyboard needs another way out of them
   */
  'vision.shortcuts.leave-editor':
    'Tab creează indentare în editor. Pentru a ieși dintr-un editor cu tastatura, apăsați Esc, apoi Tab sau Shift+Tab în decurs de două secunde.',
  /** Shortcut description: open a new query tab */
  'vision.shortcuts.new-tab': 'Deschide o filă nouă',
  /** Shortcut description: move the cursor to the next lint finding in the query editor */
  'vision.shortcuts.next-finding': 'Salt la următoarea problemă de lint',
  /** Shortcut description: show the query tab after the current one, the first after the last */
  'vision.shortcuts.next-tab': 'Mergi la fila următoare',
  /** Shortcut description: reformat the query, or the params JSON while it has focus */
  'vision.shortcuts.prettify':
    'Formatează interogarea sau JSON-ul parametrilor cât timp are focusul',
  /** Shortcut description: show the query tab before the current one, the last before the first */
  'vision.shortcuts.previous-tab': 'Mergi la fila anterioară',
  /**
   * Note under the tab shortcuts in the keyboard shortcuts dialog. Browsers keep VS Code's keys
   * for their own tabs, except in an app window, which has none; `keys` lists them, eg "⌘+N, ⌘+W"
   */
  'vision.shortcuts.tabs-app-window':
    'Tastele proprii VS Code pentru file funcționează și într-o fereastră de aplicație instalată: {{keys}}',
  /** Title of the keyboard shortcuts dialog */
  'vision.shortcuts.title': 'Comenzi rapide de la tastatură',
  /** Sidebar item and drawer title for the tabs closed in the last 30 days, which can be reopened */
  'vision.sidebar.closed-tabs': 'Restaurează file',
  /** Sidebar toggle: show icons only */
  'vision.sidebar.collapse': 'Restrânge bara laterală',
  /** Sidebar toggle: show labels next to the icons */
  'vision.sidebar.expand': 'Extinde bara laterală',
  /** Accessible label for the sidebar navigation */
  'vision.sidebar.label': 'Bara laterală Vision',
  /** Sidebar item opening the settings dialog */
  'vision.sidebar.settings': 'Setări',
  /** Sidebar item and drawer title for shared tabs, the tabs stored as shared queries */
  'vision.sidebar.shared-queries': 'File partajate',
  /** Sidebar item opening the keyboard shortcuts dialog */
  'vision.sidebar.shortcuts': 'Comenzi rapide de la tastatură',
  /** Accessible name of the read-only editor showing the content source map as JSON */
  'vision.source-map.editor': 'Content source map, JSON',
  /** Empty state of the content source map panel */
  'vision.source-map.empty': 'Acest răspuns nu are content source map.',
  /** Empty state of the content source map panel after "Fetch source map" came back without one */
  'vision.source-map.empty-after-fetch': 'Interogarea a revenit fără content source map.',
  /** Button in the content source map panel that runs the query once with a source map */
  'vision.source-map.fetch': 'Obține source map',
  /** Explains the "Fetch source map" button */
  'vision.source-map.fetch.description':
    'Rulează interogarea o dată cu un source map, doar pentru această filă. Rezultatul și opțiunile rămân neschimbate.',
  /** Shown when "Fetch source map" failed; `message` is the error */
  'vision.source-map.fetch.error': 'Nu s-a putut obține source map: {{message}}',
  /** Explains the "Include content source map" option, next to the button that shows it */
  'vision.source-map.include-hint':
    'Pentru a obține un source map la fiecare execuție, activați „Include content source map” în Opțiuni. Fragmentele de cod din Export query îl vor solicita și ele.',
  /** Beside the content source map's view menu, when the map came from "Fetch source map" */
  'vision.source-map.one-off': 'Obținut o singură dată, până la următoarea execuție',
  /** Button in the content source map panel that opens Options on "Include content source map" */
  'vision.source-map.show-option': 'Afișează opțiunea',
  /** Accessible label of the divider between the result and the response details panel */
  'vision.split.bottom-panel':
    'Redimensionează panoul cu detaliile răspunsului: trage sau folosește tastele săgeți; Home și End merg la limite, Enter resetează',
  /** Accessible label of the divider between the query editor and the params */
  'vision.split.query-params':
    'Redimensionează interogarea și parametrii: trage sau folosește tastele săgeți; Home și End merg la limite, Enter resetează',
  /** Accessible label of the divider between the query editor and the request details panel */
  'vision.split.request-bottom-panel':
    'Redimensionează panoul cu detaliile cererii: trage sau folosește tastele săgeți; Home și End merg la limite, Enter resetează',
  /** Accessible label of the divider between the request and response panes */
  'vision.split.request-response':
    'Redimensionează panourile cererii și răspunsului: trage sau folosește tastele săgeți; Home și End merg la limite, Enter resetează',
  /** Toast shown when the tab being shared is the same query as one already shared */
  'vision.tabs.already-shared': 'Această filă este deja partajată',
  /** Accessible label for the button closing a query tab */
  'vision.tabs.close-tab': 'Închide fila',
  /** Accessible label for the list of query tabs */
  'vision.tabs.label': 'Filele interogărilor',
  /** Accessible label for the button opening a new query tab */
  'vision.tabs.new-tab': 'Filă nouă',
  /**
   * Menu item sharing a tab with everyone using the dataset, or sharing a shared tab again after
   * it changed, and the title of the dialog confirming a first share
   */
  'vision.tabs.share': 'Partajează fila',
  /** Toast shown when sharing a tab failed */
  'vision.tabs.share-failed': 'Nu s-a putut partaja fila',
  /** Toast shown when a tab was shared */
  'vision.tabs.share-success': 'Fila a fost partajată',
  /** Toast shown when a shared tab was shared again, replacing what was shared */
  'vision.tabs.share-update-success': 'Fila partajată a fost actualizată',
  /** Accessible label of the icon marking a tab the user shared */
  'vision.tabs.shared': 'Filă partajată',
  /** Toast shown when edits to a shared tab could not be saved, so they are undone */
  'vision.tabs.sync-failed': 'Nu s-au putut salva modificările tale în fila partajată',
  /** Placeholder of the input renaming a tab */
  'vision.tabs.title-placeholder': 'Titlul filei',
  /** Menu item that stops sharing a tab: the tab stays open, only for the user who shared it */
  'vision.tabs.unshare': 'Anulează partajarea filei',
  /** Toast shown when unsharing a tab failed */
  'vision.tabs.unshare-failed': 'Nu s-a putut anula partajarea filei',
  /** Toast shown when a tab was unshared */
  'vision.tabs.unshare-success': 'Partajarea filei a fost anulată',
  /** Title of a tab whose query is still empty */
  'vision.tabs.untitled': 'Interogare fără titlu',
  /** Title the browser shows for the WebMCP tool that lints a query */
  'vision.webmcp.check-query': 'Verifică o interogare GROQ în Vision',
  /** Title the browser shows for the WebMCP tool that describes the workspace schema */
  'vision.webmcp.describe-schema': 'Descrie schema în Vision',
  /** Title the browser shows for the WebMCP tool that returns a query plan */
  'vision.webmcp.explain-query': 'Explică o interogare GROQ în Vision',
  /** Title the browser shows for the WebMCP tool that reads the active Vision tab */
  'vision.webmcp.get-state': 'Citește fila Vision deschisă',
  /** Title the browser shows for the WebMCP tool that opens a query in a new tab */
  'vision.webmcp.open-query': 'Deschide o interogare GROQ în Vision',
  /** Title the browser shows for the WebMCP tool that runs mutations as a dry run */
  'vision.webmcp.preview-mutations': 'Previzualizează mutațiile în Vision',
  /** Title the browser shows for the WebMCP tool that runs a query */
  'vision.webmcp.run-query': 'Rulează o interogare GROQ în Vision',
})
