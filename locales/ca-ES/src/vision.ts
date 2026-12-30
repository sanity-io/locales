import {removeUndefinedLocaleResources} from 'sanity'

export default removeUndefinedLocaleResources({
  /** Label for action "Copy to clipboard", tied to the "Query URL" field. Also used for accessibility purposes on button */
  'action.copy-url-to-clipboard': 'Copia al porta-retalls',
  /**
   * Label for deleting a query
   * @deprecated no longer in use
   */
  'action.delete': 'Esborra',
  /**
   * Label for editing a query's title
   * @deprecated no longer in use
   */
  'action.edit-title': 'Edita el títol',
  /**
   * Label for stopping an ongoing listen operation
   * @deprecated no longer in use
   */
  'action.listen-cancel': 'Atura',
  /**
   * Label for setting up a listener
   * @deprecated no longer in use
   */
  'action.listen-execute': 'Escolta',
  /**
   * Label for query loading table
   * @deprecated no longer in use
   */
  'action.load-queries': 'Carrega consultes',
  /**
   * Label for loading a query
   * @deprecated no longer in use
   */
  'action.load-query': 'Carrega consulta',
  /** Label for cancelling an ongoing query */
  'action.query-cancel': 'Cancel·la',
  /** Label for executing the query, eg doing a fetch */
  'action.query-execute': 'Obté',
  /**
   * Label for saving a query
   * @deprecated no longer in use
   */
  'action.save-personal-copy': 'Desa una còpia personal',
  /**
   * Label for saving a personal query
   * @deprecated no longer in use
   */
  'action.save-personal-query': 'Desa com a personal',
  /**
   * Label for saving a query
   * @deprecated no longer in use
   */
  'action.save-query': 'Desa consulta',
  /**
   * Label for saving a shared query
   * @deprecated no longer in use
   */
  'action.save-shared-query': 'Desa com a compartida',
  /**
   * Label for unsharing a query
   * @deprecated no longer in use
   */
  'action.unshare': 'Deixa de compartir',
  /**
   * Label for updating a query
   * @deprecated no longer in use
   */
  'action.update': 'Actualitza',

  /**
   * Label for actions user can take
   * @deprecated no longer in use
   */
  'label.actions': 'Accions',
  /**
   * Label for all saved queries
   * @deprecated no longer in use
   */
  'label.all': 'Totes',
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
  'label.saved-at': 'Desat el',
  /**
   * Saved queries
   * @deprecated no longer in use
   */
  'label.saved-queries': 'Consultes desades',
  /** Search queries */
  'label.search-queries': 'Cerca consultes',
  /** Share query */
  'label.share': 'Comparteix',
  /**
   * Label for query type "shared"
   * @deprecated no longer in use
   */
  'label.shared': 'Compartida',
  /**
   * Label for saved query type "team"
   * @deprecated no longer in use
   */
  'label.team': 'Equip',
  /** Label for untitled query fallback */
  'label.untitled-query': 'Sense títol',

  /** Error message for when the "Params" input are not a valid json */
  'params.error.params-invalid-json': 'Els paràmetres no són JSON vàlid',
  /** Label for "Params" (parameters) editor/input */
  'params.label': 'Paràmetres',

  /** Label for 'Column' indicator when there is an error within the query */
  'query.error.column': 'Columna',
  /** Label for 'Line' indicator when there is an error within the query */
  'query.error.line': 'Línia',
  /** Extra explanation when a 400 is returned for a release perspective on an old API version */
  'query.error.unsupported-release-perspective':
    "Aquesta versió de l'API no admet perspectives complexes. Utilitzeu {{apiVersion}} o una versió posterior.",
  /** Extra explanation when a 400 is returned for a variant on an incompatible API version */
  'query.error.unsupported-variant':
    "Aquesta versió de l'API no admet variants de contingut. Utilitzeu {{apiVersion}} o una versió posterior.",
  /** Label for "Query" editor/input */
  'query.label': 'Consulta',
  /** Label for the "Query URL" field, shown after executing a query, and allows for copying */
  'query.url': 'URL de la consulta',

  /** Label for "End to End time" information of the fetched query */
  'result.end-to-end-time-label': 'Temps complet',
  /** Label for "Execution time" information of the fetched query */
  'result.execution-time-label': 'Execució',
  /** Label for "Result" explorer/view */
  'result.label': 'Resultat',
  /** Tooltip text shown when the query result is not encodable as CSV */
  'result.save-result-as-csv.not-csv-encodable': 'El resultat no es pot codificar com a CSV',
  /**
   * Label for "Save result as" result action
   * @deprecated no longer in use
   */
  'result.save-result-as-format': 'Desa el resultat com a <SaveResultButtons/>',
  /**
   * "Not applicable" message for when there is no Execution time or End to End time information
   * available for the query (eg when the query has not been executed, or errored)
   */
  'result.timing-not-applicable': 'n/d',

  /**
   * Query already saved error label
   * @deprecated no longer in use
   */
  'save-query.already-saved': 'Consulta ja desada',
  /** Save error label */
  'save-query.error': 'Error en desar la consulta',
  /**
   * Save personal copy success label
   * @deprecated no longer in use
   */
  'save-query.personal-copy-success': 'Còpia personal desada',
  /** Warning displayed before sharing a query */
  'save-query.share-warning':
    "Les consultes compartides s'emmagatzemen com a documents al vostre dataset i compten per al vostre contingent de documents.",
  /**
   * Save shared query success label
   * @deprecated no longer in use
   */
  'save-query.shared-success': 'Consulta compartida desada',
  /**
   * Save success label
   * @deprecated no longer in use
   */
  'save-query.success': 'Consulta desada',
  /**
   * Save unshared query success label
   * @deprecated no longer in use
   */
  'save-query.unshared-success': 'Consulta moguda a personal',

  /** Label for the "API version" dropdown in settings */
  'settings.api-version-label': "Versió de l'API",
  /** Tooltip shown when the API version selector is locked because a variant is selected */
  'settings.api-version-locked-for-variant':
    "Quan se selecciona una variant, la versió de l'API ha de ser vX.",
  /**
   * Label for the "Custom API version" input in settings, shown when "other" is chosen as API version
   * @deprecated no longer in use
   */
  'settings.custom-api-version-label': "Versió personalitzada de l'API",
  /** Label for the "Dataset" dropdown in vision settings */
  'settings.dataset-label': 'Dataset',
  /** Error label for when the API version in 'Custom API version' input is invalid */
  'settings.error.invalid-api-version': "Versió de l'API no vàlida",
  /**
   * Label for the "other" versions within the "API version" dropdown
   * @deprecated no longer in use
   */
  'settings.other-api-version-label': 'Altra',
  /**
   * Label for the "Perspective" dropdown in vision settings
   * @see {@link https://www.sanity.io/docs/perspectives}
   */
  'settings.perspective-label': 'Perspectiva',
  /**
   * Notification about previewDrafts to drafts rename
   * @deprecated no longer in use
   */
  'settings.perspective.preview-drafts-renamed-to-drafts.description':
    'La perspectiva "<code>previewDrafts</code>" ha estat renombrada a "<code>drafts</code>" i ara està obsoleta. Aquest canvi és efectiu per a totes les versions amb suport de perspectiva (>= v2021-03-25).',
  /**
   * Call to action to read the docs related to "Perspectives"
   * @deprecated no longer in use
   */
  'settings.perspectives.action.docs-link': 'Llegeix la documentació',
  /** Option for selecting default perspective */
  'settings.perspectives.default': "Cap perspectiva (predeterminada de l'API)",
  /**
   * Description for popover that explains what "Perspectives" are
   * @deprecated no longer in use
   */
  'settings.perspectives.description':
    'Les Perspectives permeten que la teva consulta s\'executi contra diferents "vistes" del contingut del teu dataset',
  /**
   * Description for upcoming default perspective change
   * @deprecated no longer in use
   */
  'settings.perspectives.new-default.description':
    'La perspectiva predeterminada canviarà de "<code>raw</code>" a "<code>published</code>" en una propera versió de l\'API. Si us plau, consulta la documentació per a més detalls.',
  /**
   * Label for the pinned release perspective
   * @deprecated no longer in use
   */
  'settings.perspectives.pinned-release-label': 'Versió fixada',
  /** Label for the scheduled drafts perspective */
  'settings.perspectives.scheduled-drafts': 'Esborranys programats',
  /**
   * Title for popover that explains what "Perspectives" are
   * @deprecated no longer in use
   */
  'settings.perspectives.title': 'Perspectives',

  /** Tooltip and accessible label of the `…` buttons that open a menu of more actions */
  'vision.actions.more': 'Més accions',
  /** Tooltip line of every control that calls Sanity Agent Actions, which bills AI credits */
  'vision.agent-actions.credits': "Utilitza un crèdit d'IA per sol·licitud",
  /** Under an Agent Actions control: the organization's AI credits balance this month */
  'vision.ai-credits.balance': "Aquest mes et queden {{balance}} de {{quota}} crèdits d'IA.",
  /** Under an Agent Actions control: the credits used beyond the plan's monthly quota */
  'vision.ai-credits.deficit':
    "Aquest mes s'han utilitzat {{used}} crèdits d'IA, {{deficit}} més dels {{quota}} inclosos.",
  /** Body of the out-of-credits card, with the credits used and the plan's monthly quota */
  'vision.ai-credits.limit.description':
    "La vostra organització ha utilitzat {{used}} dels seus {{quota}} crèdits d'IA aquest mes, per la qual cosa les Sanity Agent Actions estan en pausa fins al mes vinent o fins que s'augmenti el seu límit de despesa.",
  /** Body of the out-of-credits card when the usage and the quota are unknown */
  'vision.ai-credits.limit.description-unknown':
    "La vostra organització ha assolit el límit de despesa de crèdits d'IA, per la qual cosa les Sanity Agent Actions estan en pausa fins al mes vinent o fins que s'augmenti el límit.",
  /** Body of the out-of-credits card where a bigger plan comes with more credits */
  'vision.ai-credits.limit.description-upgrade':
    "La vostra organització ha utilitzat {{used}} dels {{quota}} crèdits d'IA que inclou el seu pla aquest mes, per la qual cosa les Sanity Agent Actions estan en pausa fins al mes vinent o fins que s'actualitzi el pla.",
  /** Body of the out-of-credits card where a bigger plan comes with more credits, when the usage and the quota are unknown */
  'vision.ai-credits.limit.description-upgrade-unknown':
    "La vostra organització ha utilitzat tots els crèdits d'IA que inclou el seu pla aquest mes, per la qual cosa les Sanity Agent Actions estan en pausa fins al mes vinent o fins que s'actualitzi el pla.",
  /** Link in the out-of-credits card to the documentation of AI credits */
  'vision.ai-credits.limit.learn-more': "Com funcionen els crèdits d'IA",
  /** Button in the out-of-credits card leading to the organization's spending limits in Manage */
  'vision.ai-credits.limit.manage': "Gestiona els crèdits d'IA",
  /** Title of the card shown where the organization is out of AI credits */
  'vision.ai-credits.limit.title': "Sense crèdits d'IA",
  /** Button in the out-of-credits card opening the upsell dialog for a plan with more AI credits */
  'vision.ai-credits.limit.upgrade': 'Actualitza el pla',
  /** Link after the AI credits note, to the organization's AI usage in Manage */
  'vision.ai-credits.usage': "Ús d'IA",
  /** Under an Agent Actions control: the credits used, on a plan without a quota */
  'vision.ai-credits.used': "Aquest mes s'han utilitzat {{used}} crèdits d'IA.",
  /** Button in the request column's action bar naming the API version requests go out with */
  'vision.api-version.button': 'API {{version}}',
  /** The API version button while queries go through the API CDN */
  'vision.api-version.button-cdn': 'API CDN {{version}}',
  /** The API version button while the "Other" API version input holds an unfinished version */
  'vision.api-version.button-invalid': "Versió d'API incompleta",
  /** Tooltip of the API version button */
  'vision.api-version.tooltip':
    "Les consultes s'executen amb la versió d'API {{version}}. Selecciona per canviar-la a Opcions.",
  /** Tooltip of the API version button while queries go through the API CDN */
  'vision.api-version.tooltip-cdn':
    "Les consultes s'executen a l'API CDN amb la versió d'API {{version}}. Selecciona per canviar-la a Opcions.",
  /**
   * Tooltip of the API version button while the API CDN is asked for but the perspective, as the
   * perspective select names it, keeps queries on the API
   */
  'vision.api-version.tooltip-cdn-blocked':
    "Les consultes s'executen a l'API amb la versió d'API {{version}}, no a l'API CDN: aquesta no serveix la perspective {{perspective}}. Selecciona per canviar-la a Opcions.",
  /** Tooltip of the API version button while the "Other" input holds an unfinished version */
  'vision.api-version.tooltip-invalid':
    "La versió d'API a Opcions està incompleta, així que no es pot obtenir res fins que no es completi.",
  /** Tooltip of the API version button while a selected variant forces the variants API version */
  'vision.api-version.tooltip-locked':
    "Les consultes s'executen amb la versió d'API {{version}}, que necessita la variant seleccionada.",
  /**
   * Tooltip of the API version button while the API version is too old for the tab's perspective,
   * which is left off the queries; the perspective is named as the perspective select names it
   */
  'vision.api-version.tooltip-perspective-not-sent':
    "Les consultes s'executen amb la versió d'API {{version}} sense la perspective {{perspective}}, que aquesta versió no admet. Selecciona per veure'n el motiu a Opcions.",
  /** When a tab in the Restore tabs drawer was closed; `date` is the date and time */
  'vision.closed-tabs.closed-at': 'Tancada {{date}}',
  /** Menu item deleting a tab from the Restore tabs drawer for good */
  'vision.closed-tabs.delete': 'Suprimeix permanentment',
  /** Empty state of the Restore tabs drawer */
  'vision.closed-tabs.empty':
    'No hi ha pestanyes tancades. Les pestanyes que tanqueu es conserven aquí durant 30 dies.',
  /** Menu item reopening a tab from the Restore tabs drawer */
  'vision.closed-tabs.restore': 'Restaura la pestanya',
  /** Copy button of a pane header, for a moment after it copied */
  'vision.copied': 'Copiat',
  /** Label of the document after the change in the Delta panel */
  'vision.delta.after': 'Després',
  /** Label of the document before the change in the Delta panel */
  'vision.delta.before': 'Abans',
  /** What the Delta panel does */
  'vision.delta.description':
    "Executa la consulta en mode delta, com ho fan els webhooks, els listeners i les Sanity Functions basats en GROQ: before() i after() són un document abans i després d'un canvi, @ és el document després del canvi, i delta::changedAny() els compara. S'executa al navegador amb groq-js. Un costat buit significa que no hi ha document: el canvi el crea o l'elimina.",
  /** Label of the document ID field in the Delta panel */
  'vision.delta.document-id': 'ID del document',
  /** Shown when there is a query but no documents to compare */
  'vision.delta.empty':
    "Carregueu l'historial d'un document o escriviu els documents a Abans i Després.",
  /** Shown when the query fails in delta mode */
  'vision.delta.failed': "No s'ha pogut executar la consulta en mode delta: {{message}}",
  /** Shown when the After document is not valid JSON */
  'vision.delta.invalid-after': 'Després no és un JSON vàlid: {{message}}',
  /** Shown when the Before document is not valid JSON */
  'vision.delta.invalid-before': 'Abans no és un JSON vàlid: {{message}}',
  /** Button loading the document's revisions from the History API */
  'vision.delta.load': "Carrega l'historial",
  /** Shown when the history could not be loaded */
  'vision.delta.load-failed': "No s'ha pogut carregar l'historial: {{message}}",
  /** A delta filter that is true for the change */
  'vision.delta.matches':
    "Coincideix: un webhook o una funció amb aquest filtre s'executa per a aquest canvi.",
  /** A delta filter that is false for the change */
  'vision.delta.no-match':
    "No coincideix: un webhook o una funció amb aquest filtre no s'executa per a aquest canvi.",
  /** Shown while the query or its params cannot be sent */
  'vision.delta.no-request':
    'Corregiu la consulta i els seus paràmetres per executar-la en mode delta.',
  /** Heading of the delta result */
  'vision.delta.result': 'Resultat',
  /** The After choice for a change that deletes the document */
  'vision.delta.revision.none-after': 'Res: el canvi elimina el document',
  /** The Before choice for a change that creates the document */
  'vision.delta.revision.none-before': 'Res: el canvi crea el document',
  /** A revision in the Before and After lists */
  'vision.delta.revision.option': '{{time}} · {{revision}}',
  /** Accessible label for the button that closes the sidebar drawer */
  'vision.drawer.close': 'Tanca el panell',
  /** Button under the query editor that opens the bar changing the query as described */
  'vision.edit.button': 'Edita',
  /** Explanation under the edit query field */
  'vision.edit.description':
    "Les Sanity Agent Actions canvien el GROQ segons la vostra descripció, amb els tipus de document, i el Content Lake comprova cada intent; cada intent consumeix un crèdit d'IA. Substitueix la consulta d'aquesta pestanya i l'executa; desfer a l'editor recupera la consulta anterior.",
  /** Shown when the query could not be changed, above the reason */
  'vision.edit.failed': "No s'ha pogut canviar la consulta",
  /** Accessible label of the description field in the edit query bar */
  'vision.edit.label': "Com s'hauria de canviar la consulta?",
  /** Placeholder of the description field in the edit query bar */
  'vision.edit.placeholder':
    'Obtén també el nom de l’autor i mostra només les publicacions publicades',
  /** Shown while the first attempt at the changed query is written */
  'vision.edit.progress': 'S’està canviant la consulta…',
  /** Button changing the query */
  'vision.edit.submit': 'Edita',
  /** The Copy button in the corner of the query and params editors, for a few seconds after a copy */
  'vision.editor.copied': 'Copiat',
  /** Button in the corner of the query and params editors that reformats their text */
  'vision.editor.format': 'Formata',
  /** Explanation at the top of the Explain panel */
  'vision.explain.description':
    'El pla de consulta és la manera com el Content Lake executa la consulta: què llegeix, què filtra i ordena mentre llegeix, i què es deixa per a passos posteriors. Explica-m’ho fa que Sanity Agent Actions descrigui la consulta amb paraules senzilles, indiqui si s’executa bé i suggereixi com millorar-la, cosa que utilitza un crèdit d’IA.',
  /** Explanation at the top of the Explain panel when the AI explanation is switched off */
  'vision.explain.description-plan':
    'El pla de consulta és la manera com el Content Lake executa la consulta: què llegeix, què filtra i ordena mentre llegeix, i què es deixa per a passos posteriors.',
  /** Toggle under the explanation showing how the query plan runs the query, step by step */
  'vision.explain.details': 'Com s’executa, en detall',
  /** Shown in the Explain panel while the query is empty */
  'vision.explain.empty': 'Escriu una consulta per explicar-la.',
  /** Button in the Explain panel asking Agent Actions to explain the query and its plan */
  'vision.explain.explain': 'Explica-m’ho',
  /** Shown when the explanation could not be written */
  'vision.explain.failed': 'No s’ha pogut explicar la consulta: {{message}}',
  /** Button under the explanation's suggestions that has Agent Actions make them to the query */
  'vision.explain.improve': 'Millora la consulta',
  /** Explanation under the Improve query button */
  'vision.explain.improve.description':
    'Sanity Agent Actions fa aquests canvis al GROQ, amb els tipus de document, i el Content Lake comprova cada intent; cada intent utilitza un crèdit d’IA. Substitueix la consulta d’aquesta pestanya i l’executa; desfer a l’editor recupera la consulta anterior.',
  /** Shown when the query could not be improved, above the reason */
  'vision.explain.improve.failed': 'No s’ha pogut millorar la consulta',
  /** Shown while the first attempt at the improved query is written */
  'vision.explain.improve.progress': 'S’està millorant la consulta…',
  /** A count the index computes without reading the documents */
  'vision.explain.insight.aggregate': 'Comptat a l’índex, sense llegir els documents.',
  /** A subquery the plan runs once for all documents */
  'vision.explain.insight.batched-subquery':
    'La subconsulta s’executa una sola vegada per a tots els documents, en una única obtenció per lots, no una vegada per document.',
  /** Part of the filter runs in memory; the expression follows */
  'vision.explain.insight.filter-in-memory':
    'Part del filtre s’executa en memòria, després de llegir: primer es llegeix cada document que l’índex deixa passar, cosa que es fa lenta en datasets grans. Les unions (->) i les funcions en un filtre no poden utilitzar l’índex.',
  /** The in-memory filter when the verdict is that the query cannot be faster */
  'vision.explain.insight.filter-in-memory.cannot-improve':
    'Part del filtre s’executa en memòria, després de llegir els documents. Aquest és el treball que requereixen aquestes dades i no hi ha una manera més ràpida.',
  /** The index sorts and limits while reading */
  'vision.explain.insight.index-sort-limit':
    'L’índex ordena i limita els documents mentre els llegeix.',
  /** The plan slices in memory */
  'vision.explain.insight.slice-in-memory':
    'El tall es fa en memòria després de llegir, no com a límit durant la lectura.',
  /** The in-memory slice when the verdict is that the query cannot be faster */
  'vision.explain.insight.slice-in-memory.cannot-improve':
    'El tall es fa en memòria, després de llegir. Aquest és el treball que requereixen aquestes dades i no hi ha una manera més ràpida.',
  /** The plan sorts in memory */
  'vision.explain.insight.sort-in-memory':
    'L’ordenació es fa en memòria, després de llegir totes les coincidències. Ordena per atributs pels quals l’índex pugui ordenar.',
  /** The in-memory sort when the verdict is that the query cannot be faster */
  'vision.explain.insight.sort-in-memory.cannot-improve':
    'L’ordenació es fa en memòria, després de llegir totes les coincidències. Aquest és el treball que requereixen aquestes dades i no hi ha una manera més ràpida.',
  /** Link under the plan insights to the guide on fast queries */
  'vision.explain.insights.guide': 'GROQ d’alt rendiment',
  /** Heading of the plan insights in the Explain panel */
  'vision.explain.insights.title': 'Què destaca',
  /** Shown in the Explain panel while there is a query but an option, the API version, is unfinished */
  'vision.explain.invalid-options':
    "Corregeix la versió de l'API a Opcions per explicar la consulta.",
  /** Shown in the Explain panel while there is a query but the params are not valid */
  'vision.explain.invalid-params': 'Corregeix els errors a Paràmetres per explicar la consulta.',
  /** Button in the Explain panel fetching the query plan */
  'vision.explain.plan': 'Mostra el pla de la consulta',
  /** Shown when the query plan could not be fetched */
  'vision.explain.plan-failed': "No s'ha pogut obtenir el pla de la consulta: {{message}}",
  /** Heading of the query plan in the Explain panel */
  'vision.explain.plan-title': 'Pla de la consulta',
  /** Heading of the explanation's list of changes that would make the query faster */
  'vision.explain.suggestions.title': 'Aquestes són algunes maneres de millorar la consulta',
  /** Verdict of an explanation: the query does slow work, but there is no faster way to get its data */
  'vision.explain.verdict.cannot-improve':
    "Aquesta consulta requereix una mica de feina, però en realitat no hi ha una manera més ràpida d'obtenir aquestes dades",
  /** Verdict of an explanation: a change to the query would make it faster */
  'vision.explain.verdict.improvable': 'Aquesta consulta pot ser més ràpida',
  /** Verdict of an explanation: the query runs well as it is */
  'vision.explain.verdict.performant': 'Aquesta és una bona consulta, ràpida',
  /** Toast shown after a code snippet was copied */
  'vision.export-query.copied': 'Fragment copiat al porta-retalls',
  /** Label for the button that copies a code snippet */
  'vision.export-query.copy': 'Copia el fragment',
  /** Label for the button that copies every file of a code snippet, each under a comment with its path */
  'vision.export-query.copy-all': 'Copia tots els fitxers',
  /** Accessible label and tooltip of the icon button in a file's header that copies that file */
  'vision.export-query.copy-file': 'Copia el fitxer',
  /** Explanation at the top of the export query dialog */
  'vision.export-query.description':
    "Executa aquesta consulta fora de l'studio amb un d'aquests fragments.",
  /** Note under the curl snippet when the query is sent as a request body rather than in the URL */
  'vision.export-query.post-body-note':
    "La consulta i els paràmetres sumen {{size}} caràcters com a paràmetres de cerca; a partir de {{limit}}, @sanity/client els envia com a cos JSON en lloc de a l'URL, i el fragment fa el mateix.",
  /** Title of the dialog that exports the query as code snippets */
  'vision.export-query.title': 'Exporta la consulta',
  /** Note under a snippet that reads an API token, because its perspective includes drafts or releases */
  'vision.export-query.token-env-note':
    'La perspective {{perspective}} retorna esborranys o versions de release, que només es poden llegir amb una sol·licitud autenticada. Defineix SANITY_API_TOKEN amb un token amb accés de lectura, només al servidor.',
  /** Toast shown after the generated code was copied */
  'vision.export-types.copied': 'Codi copiat al porta-retalls',
  /** Label for the button that copies the generated code */
  'vision.export-types.copy': 'Copia el codi',
  /** Shown in the types dialog when there is neither a schema evaluation nor a result */
  'vision.export-types.empty':
    'Obtén primer la consulta perquè hi hagi un resultat del qual derivar els tipus.',
  /** Why the workspace schema could not be used for the types; shown under the result fallback note */
  'vision.export-types.schema-unavailable':
    "No s'ha pogut utilitzar l'esquema de l'espai de treball per a aquesta consulta: {{message}}",
  /** Note shown when the types were derived from the fetched result instead of the schema */
  'vision.export-types.source.result':
    "Inferit a partir del resultat obtingut, ja que la consulta no s'ha pogut avaluar amb l'esquema de l'espai de treball.",
  /** Note shown when the types were derived from the workspace schema */
  'vision.export-types.source.schema':
    "Inferit a partir de l'esquema de l'espai de treball, de la mateixa manera que ho fa sanity typegen.",
  /** Shown when the schema cannot be evaluated and the shown result belongs to an older query */
  'vision.export-types.stale-result':
    'El resultat mostrat es va obtenir per a una altra consulta o uns altres paràmetres. Obtén primer la consulta actual perquè hi hagi un resultat del qual derivar els tipus.',
  /** Title of the dialog exporting TypeScript types for the result */
  'vision.export-types.title-typescript': 'Exporta TypeScript',
  /** Title of the dialog exporting a Zod schema for the result */
  'vision.export-types.title-zod': 'Exporta Zod',
  /** Button of a library function the query does not declare, which declares it at the top */
  'vision.functions.add': 'Afegeix a la consulta',
  /** Shown on a library function the query declares the same way */
  'vision.functions.declared': 'En aquesta consulta',
  /** Lint action on a call of a library function the query does not declare */
  'vision.functions.editor.add-from-library': 'Declara-la',
  /** Note in a function's hover documentation: the API version it needs */
  'vision.functions.editor.api-version': "Requereix la versió d'API {{version}} o posterior",
  /** Detail of a completion for a custom function the query declares */
  'vision.functions.editor.completion-declared': 'en aquesta consulta',
  /** Detail of a completion for a library function, which declares it too */
  'vision.functions.editor.completion-library': 'de la teva biblioteca',
  /** Note in the hover documentation of a custom function the query declares */
  'vision.functions.editor.declared-on': 'Funció personalitzada, declarada a la línia {{line}}',
  /** Note in the hover documentation of the functions that only work in delta mode */
  'vision.functions.editor.delta-only':
    'Només funciona en mode delta, on els webhooks i les Sanity Functions executen els seus filtres',
  /** Button over a selected projection in the query editor, turning it into a custom function */
  'vision.functions.editor.extract': 'Extreu a una funció',
  /** Note in the hover documentation of a library function the query does not declare */
  'vision.functions.editor.in-library':
    'A la teva biblioteca de funcions, no declarada en aquesta consulta',
  /** Link at the end of a built-in function's hover documentation */
  'vision.functions.editor.reference': 'Referència de funcions de GROQ',
  /** Explanation under the library heading in the Functions panel */
  'vision.functions.library.description':
    'Es conserva en aquest navegador per a tots els dataset del projecte. Les completacions ofereixen aquestes funcions, i el lint ofereix declarar-ne una que la consulta crida.',
  /** Shown in the Functions panel while the library is empty */
  'vision.functions.library.empty':
    'Desa una funció que la consulta declara per utilitzar-la en altres consultes.',
  /** Heading of the functions library in the Functions panel */
  'vision.functions.library.title': 'Biblioteca',
  /** Shown in the Functions panel while the query declares no custom functions */
  'vision.functions.query.empty':
    "Declara funcions personalitzades al principi de la consulta, o posa el cursor en una projecció, com author->{name}, i prem el botó d'extreure sobre l'editor ({{shortcut}}).",
  /** Heading of the functions the query declares in the Functions panel */
  'vision.functions.query.title': 'En aquesta consulta',
  /** Removes a function from the library */
  'vision.functions.remove': 'Elimina de la biblioteca',
  /** Button of a library function the query declares differently, which puts the library's version in */
  'vision.functions.replace': 'Substitueix a la consulta',
  /** Accessible name of a declared function in the Functions panel, which selects it in the editor */
  'vision.functions.reveal': "Mostra {{name}} a l'editor",
  /** Button of a function the query declares that is not in the library yet */
  'vision.functions.save': 'Desa a la biblioteca',
  /** Shown on a function the query declares the way the library has it */
  'vision.functions.saved': 'Desada',
  /** Button of a function the query declares differently from the library's version */
  'vision.functions.update': 'Actualitza la biblioteca',
  /** Button over the query editor that opens the bar writing a query from a description */
  'vision.generate.button': 'Genera',
  /** Closes the generate query bar */
  'vision.generate.close': 'Tanca',
  /** Explanation under the generate query field */
  'vision.generate.description':
    'Sanity Agent Actions escriu el GROQ a partir de la teva descripció i dels tipus de document, i el Content Lake comprova cada intent; cada intent consumeix un crèdit d’IA. Substitueix la consulta d’aquesta pestanya i l’executa; si desfàs a l’editor, es recupera la consulta anterior.',
  /** Shown when no query could be generated, above the reason */
  'vision.generate.failed': 'No s’ha pogut generar la consulta',
  /** Accessible label of the description field in the generate query bar */
  'vision.generate.label': 'Què ha de recuperar la consulta?',
  /** Opens the last rejected attempt, without running it, to fix it by hand */
  'vision.generate.open-anyway': 'Obre l’últim intent',
  /** Placeholder of the description field in the generate query bar */
  'vision.generate.placeholder': 'Els 10 autors més recents, ordenats per cognom i després per nom',
  /** Shown while the first attempt at a query is written */
  'vision.generate.progress': 'S’està escrivint la consulta…',
  /** Shown while a rejected attempt is retried */
  'vision.generate.progress-retry': 'S’està corregint la consulta (intent {{attempt}} de {{max}})…',
  /** Button generating the query */
  'vision.generate.submit': 'Genera',
  /** Link at the bottom of a help popover, to the docs page about what it explains */
  'vision.help.read-docs': 'Llegeix la documentació',
  /** Heading of the explanation summary an AI improvement of the query followed, in the history */
  'vision.history.ai.explanation': 'Explicació',
  /** In a history entry, what the AI was asked when it fitted the query to the document list */
  'vision.history.ai.fit-document-list':
    'S’ha demanat canviar la consulta perquè la vista Documents pugui mostrar-ne el resultat',
  /** Heading of the lint findings Fix with AI was asked to fix, in the history */
  'vision.history.ai.lint-findings': 'Troballes del lint',
  /** Where a lint finding Fix with AI was asked to fix is, in the history */
  'vision.history.ai.lint-location': 'Línia {{line}}, columna {{column}}',
  /** Heading of the description the user wrote for Generate query or Edit with AI, in the history */
  'vision.history.ai.prompt': 'Indicació',
  /** Heading of the explanation's suggestions an AI improvement made, in the history */
  'vision.history.ai.suggestions': 'Suggeriments',
  /** Badge on a history entry the API CDN answered */
  'vision.history.cdn': 'API CDN',
  /** Badge on a history entry the API CDN answered from its cache */
  'vision.history.cdn-cache-hit': 'Encert a la memòria cau del CDN',
  /** A history entry whose result differs from the previous result, which is no longer kept */
  'vision.history.changed': 'Canviat',
  /**
   * Toggle on a history entry that shows how its request and result differ from the previous
   * successful fetch
   */
  'vision.history.changes': 'Canvis',
  /** Shown instead of the changes when they could not be loaded or rendered */
  'vision.history.changes-failed': 'No s’han pogut mostrar els canvis.',
  /** Button retrying to show the changes of a history entry */
  'vision.history.changes-retry': 'Torna-ho a provar',
  /** Above the changes of a history entry: the fetch they are compared with */
  'vision.history.compared-with': 'Comparat amb la consulta de les {{time}}',
  /**
   * Label of the diff of the GROQ query in the changes of a history entry an AI action wrote: the
   * query the action started from, and the one it wrote
   */
  'vision.history.diff.ai-query': 'Consulta abans i després de l’IA',
  /** Label of the diff of the GROQ params in a history entry's changes */
  'vision.history.diff.params': 'Paràmetres',
  /** Label of the diff of the GROQ query in a history entry's changes */
  'vision.history.diff.query': 'Consulta',
  /** Instead of the query diff, when the two queries only differ in whitespace and line breaks */
  'vision.history.diff.query-formatting-only': 'Només ha canviat el format',
  /** Label of the diff of the query result in a history entry's changes */
  'vision.history.diff.result': 'Resultat',
  /**
   * Label of the diff of the request URL in a history entry's changes: the API host, version and
   * dataset, and options such as the perspective
   */
  'vision.history.diff.url': 'URL de la sol·licitud',
  /** Empty state of the history panel */
  'vision.history.empty': "Encara no s'ha obtingut res",
  /** Status label for a failed fetch in the history */
  'vision.history.failed': 'Ha fallat',
  /** Button putting the hidden fields back into the diff out of a history entry's changes */
  'vision.history.hide-hidden': "Amaga'ls",
  /** Next to a history entry's changes: the fields the diff leaves out */
  'vision.history.hiding': "S'està amagant {{fields}}",
  /** A history entry whose result only differs from the previous one in hidden fields */
  'vision.history.only-hidden-changed': 'Només han canviat camps amagats',
  /** History reason: Edit with AI changed the tab's query as the user described, and ran it */
  'vision.history.reason.ai.edit': 'Editat amb IA',
  /** History reason: AI rewrote the query so its result lists documents, and ran it */
  'vision.history.reason.ai.fit-document-list': 'Actualitzat per a la llista de documents amb IA',
  /** History reason: Fix with AI in the Lint panel fixed the query's lint findings, and ran it */
  'vision.history.reason.ai.fix-lint': 'Problemes de lint corregits amb IA',
  /** History reason: Generate query wrote a query from the user's description, and ran it */
  'vision.history.reason.ai.generate': 'Generat amb IA',
  /** History reason: Improve query made the explanation's suggestions to the query, and ran it */
  'vision.history.reason.ai.improve': "Millorat amb IA a partir de l'explicació",
  /** History reason: a tab opened with a generated query fetched it */
  'vision.history.reason.generated': 'Consulta generada',
  /** History reason: a link to the tool named a query URL, which opened in a tab and ran */
  'vision.history.reason.link': 'Enllaç obert',
  /** History reason: a live event matched the query's sync tags */
  'vision.history.reason.live': 'Actualització en directe',
  /** History reason: the live connection asked every client to refetch */
  'vision.history.reason.live-restart': 'Connexió en directe reiniciada',
  /** History reason: a saved query was loaded into a tab that refetches automatically */
  'vision.history.reason.load': 'Consulta carregada',
  /** History reason: the fetch button was pressed */
  'vision.history.reason.manual': "Botó d'obtenció",
  /** History reason: dataset, API version or perspective changed while refetching automatically */
  'vision.history.reason.options': 'Opcions canviades',
  /** History reason: a query URL was pasted into the tab, which runs it */
  'vision.history.reason.paste': 'URL enganxada',
  /** History reason: a tab that refetches automatically was opened again, or the studio reloaded */
  'vision.history.reason.resume': "S'ha represa l'obtenció automàtica",
  /** History reason: the keyboard shortcut was used */
  'vision.history.reason.shortcut': 'Drecera de teclat',
  /** A history entry whose result is the same as the previous result, for a changed request */
  'vision.history.same-result': 'Mateix resultat',
  /** Button showing the hidden fields in a history entry's changes */
  'vision.history.show-hidden': 'Mostra-los',
  /** Next to a history entry's changes while the hidden fields are shown */
  'vision.history.showing-hidden': 'Es mostra {{fields}}, ocult per defecte',
  /** A history entry whose result, or the previous one, is too large to compare */
  'vision.history.too-large': 'Massa gran per comparar',
  /** A history entry whose result is the same as the previous result */
  'vision.history.unchanged': 'Sense canvis',
  /** Shown in the Lint panel while the query has no lint findings */
  'vision.lint.empty':
    "No hi ha cap troballa del lint. Els problemes que el linter de GROQ detecta a la consulta es mostren aquí mentre escriviu; trieu-ne un per seleccionar-lo a l'editor.",
  /** Button in the Lint panel that fixes the listed problems with Agent Actions */
  'vision.lint.fix': 'Corregeix amb IA',
  /** Shown when the lint problems could not be fixed, above the reason */
  'vision.lint.fix.failed': "No s'han pogut corregir els problemes",
  /** Opens the last rejected fix, without running it, to finish by hand */
  'vision.lint.fix.open-anyway': "Obre l'últim intent",
  /** Shown while the fixed query is written */
  'vision.lint.fix.progress': "S'està corregint la consulta…",
  /** Button in the Lint panel when every listed problem has a suggestion, which it writes in place without Agent Actions */
  'vision.lint.fix.suggestions': 'Aplica els suggeriments',
  /** Where a lint finding sits in the query, shown under its message */
  'vision.lint.position': 'Línia {{line}}, columna {{column}}',
  /** Where a lint finding caused by a param's value is: the param, and the item in it (`type`, `types[1]`) */
  'vision.lint.position-param': 'Paràmetres · {{param}}',
  /** Severity badge of a lint finding */
  'vision.lint.severity.error': 'Error',
  /** Severity badge of a lint finding */
  'vision.lint.severity.hint': 'Pista',
  /** Severity badge of a lint finding */
  'vision.lint.severity.info': 'Informació',
  /** Severity badge of a lint finding */
  'vision.lint.severity.warning': 'Advertència',
  /** Lint action writing the type, field or operator a schema finding suggests */
  'vision.lint.use-suggestion': 'Usa {{suggestion}}',
  /** Button in the request column's action bar that refetches automatically */
  'vision.live.button': 'Obtenció en directe',
  /** Tooltip of the Live button while automatic refetching is off */
  'vision.live.button.start':
    'Torna a obtenir les dades cada vegada que canviïn els documents del resultat',
  /** Tooltip of the Stop live button, while the tab refetches automatically */
  'vision.live.button.stop':
    "Deixa d'obtenir les dades quan canviïn els documents del resultat. Obtén continua obtenint a petició, per als resultats que cap canvi de document afecta, com now()",
  /** Error shown when the live connection breaks */
  'vision.live.error': "Les actualitzacions en directe s'han desconnectat: {{message}}",
  /** The Live fetch button while the tab refetches automatically, stopping it */
  'vision.live.stop': 'Atura el directe',
  /** Button in the Mutate panel adding a mutation to the list */
  'vision.mutate.add': 'Afegeix una mutació',
  /** Adds a mutation creating a document, with the type of the result's first document */
  'vision.mutate.add.create': 'Crea un document',
  /** Adds a mutation deleting a document, its ID to fill in */
  'vision.mutate.add.delete': 'Elimina un document',
  /** Adds a mutation deleting the documents of the shown result */
  'vision.mutate.add.delete-result': 'Elimina els documents del resultat',
  /** Adds a mutation patching a document, its ID to fill in */
  'vision.mutate.add.patch': 'Aplica un patch a un document',
  /** Adds a mutation patching the documents of the shown result */
  'vision.mutate.add.patch-result': 'Aplica un patch als documents del resultat',
  /** Shown once the mutations were applied */
  'vision.mutate.applied': undefined, // 'Applied to {{dataset}} in transaction {{transactionId}}. Documents changed: {{count}}.'
  /** Button applying the mutations a dry run showed */
  'vision.mutate.apply': 'Aplica a {{dataset}}',
  /** Heading of the error shown when applying the mutations failed */
  'vision.mutate.apply-failed': "Les mutacions no s'han aplicat",
  /** Next to Apply while the mutations as they are have had no dry run */
  'vision.mutate.apply-needs-preview':
    "Aplica envia el que ha mostrat una simulació: executa'n una primer.",
  /** Option giving array items without a _key one */
  'vision.mutate.auto-keys': 'Afegeix una _key als elements de matriu que no en tinguin',
  /** Under the option giving array items a _key */
  'vision.mutate.auto-keys.description':
    "L'estudi en necessita una a cada element de matriu per poder-lo editar.",
  /** Button showing a document's changes in the dry run */
  'vision.mutate.changes': 'Canvis',
  /** Shown instead of a document's changes when they could not be loaded or rendered */
  'vision.mutate.changes-failed': "No s'han pogut mostrar els canvis.",
  /** Button retrying to show a document's changes */
  'vision.mutate.changes-retry': 'Torna-ho a provar',
  /** What the Mutate panel does */
  'vision.mutate.description':
    "Escriu mutacions tal com les accepta l'API de mutacions, en una llista: create, createOrReplace, createIfNotExists, delete i patch, per ID o mitjançant una consulta GROQ. Una simulació mostra què farien a cada document sense canviar res; Aplica les escriu després al dataset en una sola transacció, amb el teu compte.",
  /** What the API says went wrong with one of the mutations */
  'vision.mutate.failure-item': 'Mutació {{index}}: {{message}}',
  /** Tooltip and accessible label of the button opening the generate mutations field */
  'vision.mutate.generate.button': 'Genera mutacions',
  /** Explanation under the generate mutations field */
  'vision.mutate.generate.description':
    "Les Sanity Agent Actions escriuen les mutacions a partir de la teva descripció, els documents del resultat i els seus tipus, i una simulació comprova cada intent; cada intent utilitza un crèdit d'IA. Substitueixen les mutacions d'aquí, i desfer les recupera; no s'escriu res fins que les apliquis.",
  /** Shown when no mutations could be generated, above the reason */
  'vision.mutate.generate.failed': "No s'han pogut generar les mutacions",
  /** Accessible label of the description field in the generate mutations bar */
  'vision.mutate.generate.label': 'Què han de fer les mutacions?',
  /** Placeholder of the description field in the generate mutations bar */
  'vision.mutate.generate.placeholder': 'Canvia el títol dels documents del resultat a foobar',
  /** Shown while the first attempt at the mutations is written */
  'vision.mutate.generate.progress': 'Escrivint les mutacions…',
  /** Shown while an attempt the dry run turned down is retried */
  'vision.mutate.generate.progress-retry':
    'Corregint les mutacions (intent {{attempt}} de {{max}})…',
  /** Under the dry run: the fields the diffs leave out */
  'vision.mutate.hiding': "Els canvis ometen {{fields}}, com fa l'Historial.",
  /** Shown when the mutations are not valid JSON */
  'vision.mutate.invalid-json': 'Les mutacions no són un JSON vàlid: {{message}}',
  /** Shown when a mutation does not name exactly one thing to do */
  'vision.mutate.invalid-mutation':
    "La mutació {{index}} necessita exactament una d'aquestes: create, createOrReplace, createIfNotExists, delete o patch.",
  /** Label of the mutations editor */
  'vision.mutate.mutations': 'Mutacions',
  /** The dry run touched no documents */
  'vision.mutate.no-documents': 'Les mutacions no afecten cap document.',
  /** Shown when the JSON is not a list of mutations */
  'vision.mutate.not-a-list':
    'Escriviu una llista de mutacions, una sola mutació o un cos de sol·licitud amb una llista de mutacions.',
  /** Under the dry run when it touched more documents than it compares */
  'vision.mutate.not-shown': undefined, // 'Documents also touched, not compared here: {{count}}'
  /** A document the mutations create */
  'vision.mutate.operation.create': 'Crea',
  /** A document the mutations delete */
  'vision.mutate.operation.delete': 'Elimina',
  /** A document the mutations touch without changing its content */
  'vision.mutate.operation.none': 'Sense canvis',
  /** A document the mutations change */
  'vision.mutate.operation.update': 'Actualitza',
  /** Button running the mutations as a dry run */
  'vision.mutate.preview': 'Prova simulada',
  /** Heading of the error shown when the dry run failed */
  'vision.mutate.preview-failed': 'La prova simulada ha fallat',
  /** Heading of the dry run's outcome */
  'vision.mutate.preview-heading': 'Prova simulada',
  /** Shown over a dry run made for other mutations, another dataset or other options */
  'vision.mutate.stale':
    "Les mutacions, el dataset o les opcions han canviat després d'aquesta prova simulada. Torneu-la a executar per aplicar-los.",
  /** How many documents the dry run changes and leaves as they are */
  'vision.mutate.summary': 'Modificats: {{changed}} · Sense canvis: {{unchanged}}',
  /** In the Response panel: whether a cache answered the query */
  'vision.network.cache': 'Memòria cau',
  /** The API CDN answered from its cache */
  'vision.network.cache.hit': 'Encert',
  /** Under the details of a CDN cache hit */
  'vision.network.cache.hit-explained':
    "El CDN ha respost amb una resposta que tenia emmagatzemada a la memòria cau, des d'una ubicació propera a vosaltres; la consulta no ha arribat a l'API.",
  /** The API CDN answered with a response this session had not seen */
  'vision.network.cache.miss': 'Fallada, pel que aquesta sessió pot determinar',
  /** The API answered, which caches nothing */
  'vision.network.cache.none': "Cap, l'API respon cada sol·licitud amb contingut nou",
  /** In the Response panel: the round trip, from sending the query to the end of the response */
  'vision.network.end-to-end-time': 'Temps total',
  /** In the Response panel: the endpoint that answered */
  'vision.network.endpoint': 'Resposta de',
  /** The live API answered */
  'vision.network.endpoint.api': 'API',
  /** The API CDN answered */
  'vision.network.endpoint.cdn': 'API CDN',
  /** In the Response panel: the time the query took on the server */
  'vision.network.execution-time': "Temps d'execució",
  /** In the Response panel: the HTTP method the query was sent with */
  'vision.network.method': 'Mètode',
  /** The query and its params went in the URL */
  'vision.network.method.get': "GET, amb la consulta i els paràmetres a l'URL",
  /** The query and its params went in the request body */
  'vision.network.method.post': 'POST, amb la consulta i els paràmetres com a cos JSON',
  /** Under the method of a POST request: why the query was not sent in the URL */
  'vision.network.method.post-explained':
    "La consulta i els paràmetres sumen {{size}} caràcters com a paràmetres de cerca; a partir de {{limit}}, @sanity/client els envia com a cos JSON, ja que l'API limita la longitud d'un URL. Les opcions es queden a l'URL.",
  /** In the Response panel: the region the query ran in */
  'vision.network.region': 'Consulta executada a',
  /** The response did not say where the query ran */
  'vision.network.region.unknown': 'No informada',
  /**
   * In the Response panel: the round trip and the time on the server
   * @deprecated no longer in use
   */
  'vision.network.timing': 'Temps',
  /** In the Response panel: the trace of the request, for Sanity support */
  'vision.network.trace': 'ID de traça',
  /** Tooltip next to the endpoint in the Response panel while queries go to the API */
  'vision.network.use-cdn-hint':
    'Activeu Use the API CDN a Opcions per enviar les consultes a través del CDN.',
  /** Names the info button that shows how to send queries through the API CDN */
  'vision.network.use-cdn-hint.label': "Sobre l'API CDN",
  /** Label of the browser's marker on the Response panel's globe, placed from its time zone */
  'vision.network.you': 'Vós',
  /** Heading of the API version list's dated versions, below its Today option */
  'vision.options.api-version.dated': 'Versions amb data',
  /** Under vX in the API version list */
  'vision.options.api-version.experimental': 'Experimental',
  /** Under v1 in the API version list */
  'vision.options.api-version.legacy': 'Antiga, no recomanada',
  /** Under the first option of the API version list, which is today's date */
  'vision.options.api-version.today': 'Avui',
  /** Under the API version content variants need, in the API version list */
  'vision.options.api-version.variants': 'Necessària per a variants',
  /** The first and default option of the dataset, perspective and variant menus, which follows the workspace and navbar */
  'vision.options.auto': 'Automàtic',
  /** What a picker's button shows while Auto is selected; the name is what Auto resolves to */
  'vision.options.auto.button': 'Automàtic ({{name}})',
  /** Label of the Options field that holds the API CDN switch */
  'vision.options.caching-label': 'Memòria cau',
  /** Under the dataset menu's Auto option: the workspace's dataset, which it follows */
  'vision.options.dataset.auto.subtitle': "Dataset de l'espai de treball: {{dataset}}",
  /** Shown in the dataset menu when the search matches no dataset */
  'vision.options.dataset.no-matches': 'Cap dataset coincideix',
  /** Heading of the dataset menu's datasets no workspace of this project uses */
  'vision.options.dataset.other-datasets': 'Altres datasets',
  /** Placeholder of the search field at the top of the dataset menu */
  'vision.options.dataset.search-placeholder': 'Cerca datasets',
  /** Heading of the dataset menu's datasets the other workspaces of this project use */
  'vision.options.dataset.workspace-datasets': "Datasets de l'espai de treball",
  /** Label for the "Include content source map" switch */
  'vision.options.include-source-map': "Inclou el mapa d'origen del contingut",
  /** Description for the "Include content source map" switch, in its info tooltip */
  'vision.options.include-source-map.description':
    'Afegeix resultSourceMap a la resposta, que es mostra a la pestanya Content Source Map.',
  /** Under the perspective menu's Auto option; the name is the navbar's perspective */
  'vision.options.perspective.auto.subtitle': "Segueix l'estudi: {{name}}",
  /** Under the perspective menu's API default option while the API version does not parse */
  'vision.options.perspective.default.subtitle': "El valor per defecte de la versió de l'API",
  /**
   * Under the perspective menu's API default option: the perspective the API applies to a query
   * without one, for the selected API version
   */
  'vision.options.perspective.default.subtitle-for-version':
    "Per defecte és {{perspective}} a la versió d'API {{apiVersion}}",
  /** Names the help button beside the perspective menu, which explains perspectives */
  'vision.options.perspective.help': 'Sobre els perspectives',
  /** Heading of the perspective menu's group of perspectives only Vision offers */
  'vision.options.perspective.more': 'Més perspectives',
  /** Shown in the perspective menu when the search matches no perspective */
  'vision.options.perspective.no-matches': 'Cap perspectiva coincideix',
  /**
   * Notice in Options while the API version is too old for any perspective, so queries go out
   * without one. The perspective is named as the perspective select names it; the required
   * version is the first one that takes perspectives.
   */
  'vision.options.perspective.not-sent':
    "La perspectiva {{perspective}} no s'envia: la versió d'API {{apiVersion}} no admet perspectives, de manera que les consultes s'executen sense. Utilitzeu {{requiredApiVersion}} o posterior per aplicar-la.",
  /**
   * Notice in Options while the API version is too old for release perspectives (a pinned
   * release, scheduled drafts), so queries go out without a perspective. The required version is
   * the first one that takes releases in a perspective.
   */
  'vision.options.perspective.not-sent-release':
    "La perspectiva {{perspective}} no s'envia: la versió d'API {{apiVersion}} no admet perspectives de release, de manera que les consultes s'executen sense. Utilitzeu {{requiredApiVersion}} o posterior per aplicar-la.",
  /** Under the perspective menu's raw option */
  'vision.options.perspective.raw.subtitle':
    "Tots els documents tal com s'emmagatzemen, inclosos esborranys i versions",
  /** Placeholder of the search field at the top of the perspective menu */
  'vision.options.perspective.search-placeholder': 'Cerca perspectives',
  /** Label of the switch that sends queries to the API CDN */
  'vision.options.use-cdn': "Utilitza l'API CDN",
  /** Note in the API CDN switch's info tooltip while the studio signs in with a cookie */
  'vision.options.use-cdn.anonymous':
    "Aquest studio us fa iniciar sessió amb una cookie, que l'API CDN mai no rep: respon com ho faria a un visitant anònim, amb el que mostra un dataset públic.",
  /**
   * Why the API CDN is asked for but not used: the perspective is the one the perspective
   * select shows, such as "Global (drafts)"
   */
  'vision.options.use-cdn.blocked':
    "L'API CDN no serveix esborranys ni releases, per això les consultes amb la perspectiva {{perspective}} van a l'API. Amb published o raw utilitzen el CDN.",
  /** Heading of the notice shown while the perspective keeps queries off the API CDN */
  'vision.options.use-cdn.blocked.title': "Les consultes van a l'API, no al CDN",
  /** Description of the API CDN switch, in its info tooltip */
  'vision.options.use-cdn.description':
    "Envia la consulta a l'API CDN, com useCdn: true a @sanity/client, amb les perspectives published i raw: els esborranys i les releases sempre van a l'API. Les respostes es guarden a la memòria cau fins a un minut; el panell Resposta indica quan una prové de la memòria cau.",
  /** The short line under the API CDN switch; the rest is in its tooltip */
  'vision.options.use-cdn.summary': 'Respostes en memòria cau, per a published i raw',
  /** Button in the API CDN notice switching the tab to the published perspective */
  'vision.options.use-cdn.use-published': 'Utilitza la perspectiva published',
  /** Label of the variant field */
  'vision.options.variant-label': 'Variant',
  /** Under the variant menu's Auto option; the name is the navbar's variant */
  'vision.options.variant.auto.subtitle': 'Segueix el studio: {{name}}',
  /** Under the variant menu's Auto option while the navbar has no variant selected */
  'vision.options.variant.auto.subtitle-none':
    'Segueix el studio, que no en té cap de seleccionada',
  /** Variant option sending no variant */
  'vision.options.variant.none': 'Cap',
  /** Under the variant menu's None option */
  'vision.options.variant.none.subtitle': 'Consultes sense variant',
  /**
   * Accessible name of the chip in the request column's action bar while the tab queries another
   * dataset than the workspace; the chip shows a database icon and the dataset name
   */
  'vision.overrides.dataset.button': 'Dataset {{dataset}}',
  /** Tooltip of the dataset override chip */
  'vision.overrides.dataset.tooltip':
    "El dataset {{dataset}} difereix del dataset de l'espai de treball {{workspaceDataset}}. Seleccioneu per canviar-lo a Opcions.",
  /**
   * Accessible name of the chip in the request column's action bar while the tab's perspective
   * differs from the navbar's; the chip shows the perspective menu's icon and the perspective name
   */
  'vision.overrides.perspective.button': 'Perspectiva {{perspective}}',
  /** Tooltip of the perspective override chip; both names as the perspective select shows them */
  'vision.overrides.perspective.tooltip':
    'La perspectiva {{perspective}} difereix de la perspectiva global {{globalPerspective}}. Seleccioneu per canviar-la a Opcions.',
  /** Chip in the request column's action bar while the tab sends no variant but the navbar has one */
  'vision.overrides.variant.button': 'Sense variant',
  /** Tooltip of the variant override chip */
  'vision.overrides.variant.tooltip':
    'Les consultes no envien cap variant, cosa que difereix de la variant global {{variant}}. Seleccioneu per canviar-ho a Opcions.',
  /** Accessible label for collapsing a bottom panel */
  'vision.panel.collapse': 'Replega el panell',
  /** Label of the Delta tab in the response panel, which tests the query in delta mode */
  'vision.panel.delta': 'Delta',
  /** Accessible label for expanding a bottom panel */
  'vision.panel.expand': 'Expandeix el panell',
  /** Label of the "Explain" tab in the response panel: the query plan and an explanation */
  'vision.panel.explain': 'Explica',
  /** Label of the Functions tab in the request panel */
  'vision.panel.functions': 'Funcions',
  /** Label of the "History" tab in the response panel */
  'vision.panel.history': 'Historial',
  /** Label of the "Lint" tab in the request panel, listing the query's lint findings */
  'vision.panel.lint': 'Lint',
  /** Label of the Lint tab when the query has findings. `count` is how many */
  'vision.panel.lint-count': undefined, // 'Lint ({{count}})'
  /** Label of the Mutate tab in the response panel, which runs and applies mutations */
  'vision.panel.mutate': 'Mutate',
  /** Label of the "Options" panel in the request column */
  'vision.panel.options': 'Opcions',
  /** Label of the "Response" tab in the response panel */
  'vision.panel.response': 'Resposta',
  /** Label of the "Content Source Map" tab in the response panel */
  'vision.panel.source-map': 'Content Source Map',
  /** Button adding an item to a list param in the params form */
  'vision.params-form.add-item': 'Afegeix un element',
  /** Placeholder of a params form field that takes any JSON value */
  'vision.params-form.any-placeholder':
    "Qualsevol valor JSON; la resta de text s'envia com a cadena",
  /** Accessible label of the button setting a param the query treats as optional to null */
  'vision.params-form.clear': 'Estableix ${{name}} a null',
  /** Accessible label of the info icon showing a params form field's type and usages */
  'vision.params-form.details': 'Sobre ${{name}}',
  /** Shown in the params form when the query uses no params */
  'vision.params-form.empty':
    'La consulta no usa cap paràmetre. Cada $name que hi aparegui tindrà aquí un camp.',
  /** Shown in the params form while the params JSON cannot be parsed */
  'vision.params-form.invalid-json':
    'Els paràmetres no són un JSON vàlid. Corregiu-los a la vista JSON per editar-los aquí.',
  /** A boolean param's value is not true or false; it is sent anyway */
  'vision.params-form.invalid.boolean': "No és true ni false; s'envia com a {{value}}",
  /** A document type param's value is not a document type of the workspace; it is sent anyway */
  'vision.params-form.invalid.document-type':
    "No és un tipus de document d'aquest espai de treball; s'envia igualment",
  /** A whole number param (a slice bound, a count, a field of whole numbers) holds a fraction */
  'vision.params-form.invalid.integer': "No és un nombre enter; s'envia igualment",
  /** A list param's value is not a list; it is sent anyway */
  'vision.params-form.invalid.list': "No és una llista; s'envia com a {{value}}",
  /** A number param's value is above the largest value the query or the schema takes */
  'vision.params-form.invalid.max': "Més de {{max}}; s'envia igualment",
  /** A number param's value is below the smallest value the query or the schema takes */
  'vision.params-form.invalid.min': "Menys de {{min}}; s'envia igualment",
  /** A number param's value is not a number; it is sent anyway */
  'vision.params-form.invalid.number': "No és un nombre; s'envia com a text",
  /** A param's value is not one of the values the schema allows; it is sent anyway */
  'vision.params-form.invalid.option': "No és un dels valors coneguts; s'envia igualment",
  /** A text param's value is not text; it is sent anyway */
  'vision.params-form.invalid.string': "No és text; s'envia com a {{value}}",
  /** Accessible label of an item input of a list param in the params form */
  'vision.params-form.item-label': '${{name}}, element {{index}}',
  /** Placeholder of an item input of a list param in the params form */
  'vision.params-form.item-placeholder': 'Element',
  /**
   * Shown under a list param in the Form view when it has more items than the form renders.
   * Switch to the JSON view to edit the rest.
   */
  'vision.params-form.list-truncated': undefined, // 'Showing the first {{shown}} of {{count}} items. Switch to JSON to edit the rest.'
  /** Shown in the params form when the workspace schema could not be read */
  'vision.params-form.no-schema':
    "Els tipus provenen només de la consulta: no s'ha pogut llegir l'esquema de l'espai de treball.",
  /** Shown in the params form while the params JSON is valid but not an object, such as a list; fields would replace it */
  'vision.params-form.not-an-object':
    "Els paràmetres no són un objecte JSON, així que s'envien com a {}. Canvieu-los a un objecte a la vista JSON per editar-los aquí.",
  /** Placeholder of a params form field without a value, and the state of an unset boolean */
  'vision.params-form.not-set': 'Sense definir',
  /** Placeholder of a params form field whose param is null; typing sends text instead */
  'vision.params-form.null': 'null',
  /** Accessible label of the preview of an object param, which opens a dialog to edit its keys */
  'vision.params-form.object.edit': 'Edita {{name}}',
  /** In the dialog of an object param whose keys are neither read by the query nor set */
  'vision.params-form.object.empty':
    "La consulta no llegeix cap clau d'aquest paràmetre. Useu el JSON de paràmetres per afegir-ne.",
  /** Button removing a param the query does not use from the params */
  'vision.params-form.remove': 'Elimina',
  /** Button removing every param the query does not use from the params */
  'vision.params-form.remove-all': 'Elimina-ho tot',
  /** Accessible label of the button removing an item from a list param */
  'vision.params-form.remove-item': "Elimina l'element",
  /** Tooltip of the alert icon of a params form field whose param has no value */
  'vision.params-form.required': 'La consulta falla fins que aquest paràmetre tingui un valor',
  /** Shown in the params form when the query does not parse */
  'vision.params-form.syntax-error':
    'La consulta no es pot analitzar, així que els seus paràmetres es mostren sense tipus.',
  /** In the details tooltip of a params form field: the type of value the query expects */
  'vision.params-form.type-detail': 'tipus: {{type}}',
  /** Type hint of a params form field: any JSON value */
  'vision.params-form.type.any': 'qualsevol valor JSON',
  /** Type hint of a params form field: true or false */
  'vision.params-form.type.boolean': 'cert o fals',
  /** Type hint of a params form field: an ISO 8601 date and time */
  'vision.params-form.type.datetime': 'data i hora (ISO 8601)',
  /** Type hint of a params form field: a document ID */
  'vision.params-form.type.document-id': 'ID de document',
  /** Type hint of a params form field: one of the workspace's document types */
  'vision.params-form.type.document-type': 'tipus de document',
  /** Type hint of a params form field: a whole number */
  'vision.params-form.type.integer': 'nombre enter',
  /** Type hint of a params form field: a list of values */
  'vision.params-form.type.list': 'llista, cada element {{type}}',
  /** Type hint of a params form field: a number with a largest value */
  'vision.params-form.type.max': '{{type}}, com a màxim {{max}}',
  /** Type hint of a params form field: a number with a smallest value */
  'vision.params-form.type.min': '{{type}}, com a mínim {{min}}',
  /** Type hint of a params form field: a number */
  'vision.params-form.type.number': 'nombre',
  /** Type hint of a params form field: an object whose keys the query reads */
  'vision.params-form.type.object': 'objecte',
  /** Type hint of a params form field: one of the values the schema allows */
  'vision.params-form.type.options': undefined, // '{{type}}, one of {{count}} values'
  /** Type hint of a params form field: a number between a smallest and a largest value */
  'vision.params-form.type.range': '{{type}}, de {{min}} a {{max}}',
  /** Type hint of a params form field: text */
  'vision.params-form.type.string': 'text',
  /** Accessible label of the info icon by the unused params heading, about where types come from */
  'vision.params-form.types-details': 'Sobre els tipus de paràmetres',
  /** Heading of the params the query does not use, listed in the params form */
  'vision.params-form.unused': 'No utilitzats per la consulta',
  /** Before the expressions that use a param, in the params form */
  'vision.params-form.used-in': 'Utilitzat a',
  /** Accessible label of the `…` menu next to the params view tabs */
  'vision.params.actions': 'Accions dels paràmetres',
  /** Accessible label of the button next to the params view tabs that copies the params */
  'vision.params.copy': 'Copia els paràmetres',
  /** Accessible name of the params JSON editor */
  'vision.params.editor': 'Paràmetres de la consulta, JSON',
  /** Menu item in the params `…` menu exporting TypeScript types for the params */
  'vision.params.export-typescript': 'Exporta TypeScript…',
  /** Tooltip of the params export menu items when the query uses no params */
  'vision.params.export-unavailable':
    'La consulta no utilitza cap paràmetre per al qual exportar tipus',
  /** Menu item in the params `…` menu exporting a Zod schema for the params */
  'vision.params.export-zod': 'Exporta Zod…',
  /** Note at the top of the dialog exporting types for the params */
  'vision.params.export.source':
    "Inferit a partir de com la consulta utilitza cada paràmetre, d'acord amb l'esquema de l'espai de treball, de la mateixa manera que el formulari de paràmetres els tipa.",
  /** Shown in the params export dialog when the workspace schema could not be read */
  'vision.params.export.source-no-schema':
    "Inferit a partir de com la consulta utilitza cada paràmetre. No s'ha pogut llegir l'esquema de l'espai de treball, de manera que els paràmetres comparats amb camps només es tipen fins on la consulta ho indica.",
  /** Caution in the params export dialog when the query does not parse */
  'vision.params.export.syntax-error':
    'La consulta no es pot analitzar, de manera que els seus paràmetres es tipen com a unknown fins que sí que es pugui.',
  /** Title of the dialog exporting TypeScript types for the params */
  'vision.params.export.title-typescript': 'Exporta els paràmetres com a TypeScript',
  /** Title of the dialog exporting a Zod schema for the params */
  'vision.params.export.title-zod': 'Exporta els paràmetres com a Zod',
  /** Accessible label of the button next to the params view menu that reformats the params JSON */
  'vision.params.format': 'Formata els paràmetres',
  /** Accessible label of the params view dropdown, with the view it shows such as JSON */
  'vision.params.view.button': 'Edita els paràmetres com a: {{view}}',
  /** Menu item editing the params as a form inferred from the query */
  'vision.params.view.form': 'Formulari',
  /** Menu item editing the params as JSON */
  'vision.params.view.json': 'JSON',
  /** Accessible label of the menu switching how the params are edited */
  'vision.params.view.label': 'Edita els paràmetres com a',
  /** Toast shown after a query URL was pasted and loaded into the tab */
  'vision.paste.parsed': "S'ha carregat la consulta a partir de l'URL enganxat",
  /** Toast shown after a curl command for a query was pasted and loaded into the tab */
  'vision.paste.parsed-curl': "S'ha carregat la consulta a partir de l'ordre cURL enganxada",
  /** Toast shown when a pasted URL used a content variant the tab does not send */
  'vision.paste.unavailable-variant':
    'L\'URL enganxat utilitzava la variant "{{variant}}"; seleccioneu-la a la barra de navegació per executar la consulta amb aquesta variant.',
  /** Toast shown when the dataset of a pasted URL is not available here */
  'vision.paste.unknown-dataset':
    'El dataset "{{dataset}}" de l\'URL enganxat no està disponible aquí; es manté l\'actual.',
  /** Toast shown when the perspective of a pasted URL cannot be used */
  'vision.paste.unsupported-perspective':
    "La perspective de l'URL enganxada no és compatible aquí; es manté l'actual.",
  /** Toast shown when a pasted URL used a content variant, but this workspace has variants switched off */
  'vision.paste.variants-disabled':
    'L\'URL enganxada feia servir la variant "{{variant}}"; aquest espai de treball té les variants desactivades, de manera que la consulta s\'executa sense aquesta.',
  /** Accessible label for the query actions menu */
  'vision.query.actions': 'Accions de la consulta',
  /** Tooltip when automatic refetching is not available for the API version */
  'vision.query.auto-refetch.unsupported':
    "La represa automàtica de dades requereix la versió d'API v2021-03-25 o posterior.",
  /** Accessible label of the button in the query editor's corner that copies the query */
  'vision.query.copy': 'Copia la consulta',
  /** Accessible name of the query editor */
  'vision.query.editor': 'Consulta GROQ',
  /** Menu item opening the export query dialog */
  'vision.query.export': 'Exporta la consulta…',
  /** Accessible label of the button in the query editor's corner that reformats the query */
  'vision.query.format': 'Formata la consulta',
  /** Toast shown when the query could not be reformatted */
  'vision.query.prettify.failed': "No s'ha pogut formatar la consulta",
  /** The Fetch button while a fetch is running, stopping it; paired with Stop live */
  'vision.query.stop': 'Atura',
  /** Tooltip and accessible label of the Stop button, which stops the running fetch only */
  'vision.query.stop.description': 'Atura la recuperació',
  /**
   * Button next to Fetch in the classic tool that switches to the redesigned one
   * @deprecated no longer in use
   */
  'vision.redesign.try': 'Prova el nou disseny',
  /**
   * Tooltip of the button next to Fetch in the classic tool that switches to the redesign
   * @deprecated no longer in use
   */
  'vision.redesign.try.description':
    'Canvia al Vision redissenyat, en beta. Pots tornar enrere en qualsevol moment des de la seva barra lateral.',
  /** Empty state of the response panel before anything was fetched */
  'vision.response.empty': "Encara no s'ha recuperat res",
  /** Label for the payload size in the response tab */
  'vision.response.payload-size': 'Mida de la càrrega',
  /** Label for the sync tags in the response tab */
  'vision.response.sync-tags': 'Etiquetes de sincronització',
  /** Shown when the response carried no sync tags */
  'vision.response.sync-tags.none': 'No hi ha etiquetes de sincronització a la resposta',
  /** Tooltip of a sync tag that stands for the whole of another dataset, read through a cross-dataset reference */
  'vision.response.sync-tags.other-dataset':
    'Aquesta etiqueta cobreix tot el dataset «{{dataset}}», llegit mitjançant una referència entre datasets. Amb Sanity Live o live fetch, qualsevol canvi en aquest dataset provoca una nova recuperació.',
  /** Under the sync tags when some of them stand for nothing the lookup could find */
  'vision.response.sync-tags.partly-resolved': undefined, // '{{count}} of {{total}} sync tags could not be resolved and are shown as they came.'
  /** Under the sync tags when looking up what they stand for failed */
  'vision.response.sync-tags.resolve-failed':
    "No s'han pogut resoldre les etiquetes de sincronització: {{message}}",
  /** Under the sync tags while the lookup of what they stand for is running */
  'vision.response.sync-tags.resolving': 'Resolent les etiquetes de sincronització…',
  /** Tooltip of the Sync tags label while it shows what the tags stand for */
  'vision.response.sync-tags.show-raw':
    'Mostra les etiquetes de sincronització tal com han arribat',
  /** Tooltip of the Sync tags label while it shows the tags as they came */
  'vision.response.sync-tags.show-resolved':
    'Mostra què representen les etiquetes de sincronització',
  /** Tooltip of a sync tag the lookup could not resolve */
  'vision.response.sync-tags.unresolved':
    'No resolta: cap tipus, slug, document o dataset que la consulta compara o llegeix ha respost amb aquesta etiqueta dins dels {{budget}} intents de la cerca.',
  /** Tooltip of the sync tag that stands for the whole dataset, the `*` or `ALL` tag */
  'vision.response.sync-tags.wildcard':
    'Aquesta etiqueta cobreix tot el dataset. Amb Sanity Live o live fetch, qualsevol canvi al dataset provoca una nova recuperació.',
  /** Under the query URL when the request went out as a POST body rather than that URL */
  'vision.response.url.sent-as-post':
    "Enviada com a cos d'un POST: la consulta i els paràmetres són massa llargs per a una URL, així que @sanity/client els ha enviat com a JSON. Si enganxes aquesta URL a Vision, la consulta es carrega igualment.",
  /** Toast shown after the whole result was copied from the result tree or graph */
  'vision.result.copied': 'Resultat copiat al porta-retalls',
  /** Toast shown after a value in the result was copied, with its path such as [0].author.name */
  'vision.result.copied-value': "S'ha copiat {{path}}",
  /**
   * Button in the result's action bar copying the result as JSON
   * @deprecated no longer in use
   */
  'vision.result.copy': 'Copia el resultat',
  /** Button next to each property in the result tree, copying its value */
  'vision.result.copy-value': 'Copia el valor',
  /** Toast confirming the document list copied a document's ID */
  'vision.result.documents.copied-id': "S'ha copiat {{id}}",
  /** Button on a row of the document list copying the document's ID */
  'vision.result.documents.copy-id': "Copia l'ID",
  /** Empty state of a document list whose result lists no documents */
  'vision.result.documents.empty': 'El resultat no llista cap document',
  /** Button in the document list that has Agent Actions change the query for the list to show it */
  'vision.result.documents.fit': 'Actualitza la consulta amb IA',
  /** Shown beside the button over a list whose rows lack attributes the list shows, which it names */
  'vision.result.documents.fit.description':
    "Aquestes files no tenen {{fields}}. Agent Actions pot afegir-los a la consulta, mantenint-ne el filtre i els comentaris; cada intent utilitza un crèdit d'IA.",
  /** Shown under the expected shape when the result is not a document list */
  'vision.result.documents.fit.description-invalid':
    "Agent Actions pot canviar la consulta perquè llisti documents, mantenint-ne el filtre i els comentaris; cada intent utilitza un crèdit d'IA.",
  /** Shown when the query could not be changed for the document list, above the reason */
  'vision.result.documents.fit.failed': "No s'ha pogut actualitzar la consulta",
  /** Shown while the first attempt at the query for the document list is written */
  'vision.result.documents.fit.progress': "S'està actualitzant la consulta de la llista…",
  /** Shown when some items of the result have no _id, with how many and how many items there are */
  'vision.result.documents.invalid.missing-id': undefined, // '{{count}} of {{total}} items have no _id, so Documents cannot list them. _id is required. _type, title, subtitle and media are optional. Expected shape:'
  /** Shown when the result is not an array, so Documents cannot list it */
  'vision.result.documents.invalid.not-array':
    'Aquest resultat no és una matriu, de manera que Documents no el pot llistar. _id és obligatori. _type, title, subtitle i media són opcionals. Estructura esperada:',
  /** Button on a row of the document list opening the document in a new browser tab */
  'vision.result.documents.open-new-tab': 'Obre en una pestanya nova',
  /** Tooltip and accessible label of the button after an `_id` or `_ref` in the result tree, opening that document */
  'vision.result.edit-document': 'Edita el document',
  /** Accessible name of the read-only editor showing the result as JSON */
  'vision.result.editor': 'Resultat, JSON',
  /** Empty state of the result view */
  'vision.result.empty': "Executa la consulta per veure'n el resultat aquí",
  /** Menu item saving the result as a CSV file */
  'vision.result.export-csv': 'Desa com a CSV…',
  /** Menu item saving the result as a JSON file */
  'vision.result.export-json': 'Desa com a JSON…',
  /** Menu item opening the TypeScript export dialog */
  'vision.result.export-typescript': 'Exporta TypeScript…',
  /** Menu item opening the Zod export dialog */
  'vision.result.export-zod': 'Exporta Zod…',
  /** Button on a graph node hiding the objects and arrays it holds */
  'vision.result.graph.collapse': 'Amaga el que conté',
  /** Button on a collapsed graph node showing the objects and arrays it holds again */
  'vision.result.graph.expand': undefined, // 'Show the {{count}} objects and arrays it holds'
  /** Button fitting the whole graph in view */
  'vision.result.graph.fit': 'Ajusta a la vista',
  /** Accessible label of the graph, saying how to move around in it */
  'vision.result.graph.label':
    "Graf del resultat: arrossega per moure'l, fes scroll per ampliar; amb el focus, les tecles de fletxa mouen, + i - amplien o redueixen, 0 ajusta",
  /** Ends the note on a graph that leaves part of this result out */
  'vision.result.graph.left-out-hint': "Les vistes d'arbre i JSON el mostren tot.",
  /** The last row of a graph node with more entries than it lists */
  'vision.result.graph.more': undefined, // '… {{count}} more'
  /** Note on a graph of a result with more objects and arrays than it draws */
  'vision.result.graph.node-limit': 'Només es dibuixen els primers {{nodes}} objectes i matrius.',
  /**
   * Note on a graph whose objects or arrays have more entries than it lists; the nodes are the
   * ones in this result, each with its number of entries
   */
  'vision.result.graph.partial': 'Només es llisten les primeres {{rows}} entrades de {{nodes}}.',
  /** After the objects and arrays the note names, how many more list only their first entries */
  'vision.result.graph.partial.more': undefined, // 'and {{count}} more'
  /** An object or array in the note, with how many entries it has (always more than listed) */
  'vision.result.graph.partial.node': '{{name}} ({{entries}} entrades)',
  /** Title of the graph node of the result itself */
  'vision.result.graph.root': 'resultat',
  /** Button zooming into the graph */
  'vision.result.graph.zoom-in': 'Amplia',
  /** Button zooming out of the graph */
  'vision.result.graph.zoom-out': 'Redueix',
  /** Tooltip and accessible label of the result header's menu of export and save options */
  'vision.result.more-actions': 'Més accions',
  /** Accessible label of the result view dropdown, with the view it shows such as JSON */
  'vision.result.view.button': 'Vista del resultat: {{view}}',
  /** View listing a result shaped `*[]{_id, _type, title?, subtitle?, media?}` as document previews */
  'vision.result.view.documents': 'Documents',
  /** View showing the result as a graph of its objects and arrays */
  'vision.result.view.graph': 'Graf',
  /** View showing the result as indented JSON text, to select and copy from */
  'vision.result.view.json': 'JSON',
  /** Accessible label of the menu that switches how the result shows */
  'vision.result.view.label': 'Vista del resultat',
  /** View showing the result as a tree to browse */
  'vision.result.view.tree': 'Arbre',
  /** Empty state of the Shared tabs and Restore tabs drawers when the search matches nothing */
  'vision.saved.empty-search': 'Cap pestanya coincideix amb la vostra cerca',
  /** Toast shown when a shared link names an API version that does not exist */
  'vision.saved.link-invalid-api-version':
    'No s\'ha pogut obrir aquest enllaç compartit: "{{apiVersion}}" no és una versió d\'API vàlida.',
  /** Toast shown when a shared link has a parameter whose value is not valid JSON */
  'vision.saved.link-invalid-params':
    'No s\'ha pogut obrir aquest enllaç compartit: el valor del paràmetre "{{param}}" no és JSON vàlid.',
  /** Toast shown when a shared link carries no query */
  'vision.saved.link-missing-query':
    "No s'ha pogut obrir aquest enllaç compartit: no té cap consulta.",
  /** Toast shown when a shared link is not the URL of a Content Lake query */
  'vision.saved.link-not-a-query-url':
    "No s'ha pogut obrir aquest enllaç compartit: no és l'URL d'una consulta.",
  /** Menu item loading a shared tab into the active tab */
  'vision.saved.load-in-current-tab': 'Carrega a la pestanya actual',
  /** Menu item opening a shared tab in a new tab */
  'vision.saved.open-in-new-tab': 'Obre en una pestanya nova',
  /** Toast shown when saved queries were opened as tabs, which happens once in each browser */
  'vision.saved.opened-as-tabs': undefined, // 'Saved queries opened as tabs: {{count}}'
  /** Menu item renaming a shared tab */
  'vision.saved.rename': 'Canvia el nom',
  /** Toast shown when an opened shared tab used a content variant the tab does not send */
  'vision.saved.unavailable-variant':
    'Aquesta pestanya compartida feia servir la variant "{{variant}}"; seleccioneu-la a la barra de navegació per executar-hi la consulta.',
  /** Toast shown when an opened shared tab names a dataset that is not available here */
  'vision.saved.unknown-dataset':
    'El dataset "{{dataset}}" d\'aquesta pestanya compartida no està disponible aquí; es manté l\'actual.',
  /** Toast shown when an opened shared tab used a content variant, but this workspace has variants switched off */
  'vision.saved.variants-disabled':
    'Aquesta pestanya compartida feia servir la variant "{{variant}}"; aquest espai de treball té les variants desactivades, de manera que la consulta s\'executa sense aquesta.',
  /** Completion detail of a document type name without a title, in `_type == "…"` */
  'vision.schema.editor.document-type': 'Tipus de document',
  /** Under a field's type in its completion info and hover: the schema types that declare it */
  'vision.schema.editor.field-of': 'Camp de {{types}}',
  /** Link at the end of an operator's hover documentation in the query editor */
  'vision.schema.editor.operator-reference': 'Referència dels operadors de GROQ',
  /** Under a param's type in its hover, when the params give it no value yet */
  'vision.schema.editor.param-not-set':
    "Encara no hi ha cap valor als paràmetres; s'espera segons com l'utilitza la consulta",
  /** Under a param's type in its hover: the type is its value in the params */
  'vision.schema.editor.param-value': 'El seu valor als paràmetres',
  /** Completion detail of the fields every document or reference has (`_id`, `_ref`) */
  'vision.schema.editor.system-field': 'Camp del sistema',
  /** Explains the settings that switch Vision's AI features off */
  'vision.settings.ai.description':
    "Aquestes funcions escriuen amb Sanity Agent Actions i utilitzen els crèdits d'IA de la vostra organització. Desactiveu les que no vulgueu; l'elecció es desa en aquest navegador.",
  /** Switch in the settings for editing queries with Agent Actions */
  'vision.settings.ai.edit-query': 'Edita consultes',
  /** Description of the switch for editing queries with Agent Actions */
  'vision.settings.ai.edit-query.description': 'Edita canvia la consulta tal com la descriviu.',
  /** Switch in the settings that turns every AI feature on or off */
  'vision.settings.ai.enabled': "Utilitza les funcions d'IA",
  /** Switch in the settings for explaining queries with Agent Actions */
  'vision.settings.ai.explain-query': 'Explica consultes',
  /** Description of the switch for explaining queries with Agent Actions */
  'vision.settings.ai.explain-query.description':
    "Explica-m'ho al tauler Explica. El pla de consulta continua disponible.",
  /** Switch in the settings for fixing lint problems with Agent Actions */
  'vision.settings.ai.fix-lint': 'Corregeix problemes de lint',
  /** Description of the switch for fixing lint problems with Agent Actions */
  'vision.settings.ai.fix-lint.description':
    'Corregeix amb IA al tauler Lint soluciona els problemes que ha trobat el linter.',
  /** Switch in the settings for generating mutations with Agent Actions */
  'vision.settings.ai.generate-mutations': 'Genera mutacions',
  /** Description of the switch for generating mutations with Agent Actions */
  'vision.settings.ai.generate-mutations.description':
    "Genera al tauler Mutació escriu mutacions a partir d'una descripció.",
  /** Switch in the settings for generating queries with Agent Actions */
  'vision.settings.ai.generate-query': 'Genera consultes',
  /** Description of the switch for generating queries with Agent Actions */
  'vision.settings.ai.generate-query.description':
    "Genera escriu la consulta a partir d'una descripció.",
  /** Title of the settings that switch Vision's AI features off */
  'vision.settings.ai.title': "Funcions d'IA",
  /** Button in the settings dialog that clears the stored state */
  'vision.settings.clear-storage': "Esborra l'emmagatzematge",
  /** Confirmation button for clearing the storage */
  'vision.settings.clear-storage.confirm': "Sí, esborra l'emmagatzematge",
  /** Explanation of what clearing the storage does */
  'vision.settings.clear-storage.description':
    'Elimina la biblioteca de funcions i les pestanyes tancades, i restableix les pestanyes obertes i aquests valors per defecte en aquest navegador. Les pestanyes compartides es conserven.',
  /** Toast shown after the storage was cleared */
  'vision.settings.clear-storage.success': 'Emmagatzematge esborrat',
  /** Explanation at the top of the settings dialog */
  'vision.settings.description':
    'Valors per defecte per a les pestanyes noves. Les pestanyes obertes conserven les seves pròpies opcions.',
  /** Switch in the settings that reformats a prettified query when the query editor is resized */
  'vision.settings.editor.auto-format-on-resize': 'Formata GROQ automàticament en redimensionar',
  /** Description of the switch that reformats a prettified query when the query editor is resized */
  'vision.settings.editor.auto-format-on-resize.description':
    "Quan l'editor de consultes es fa més ample o més estret, una consulta disposada amb Prettify es torna a disposar per a la nova amplada. Les consultes que heu formatat vosaltres es deixen tal com estan.",
  /** Title of the settings section about the query editor */
  'vision.settings.editor.title': 'Editor de consultes',
  /** Explains the settings that pick the snippets of the Export query dialog and their order */
  'vision.settings.export-snippets.description':
    "Els fragments que ofereix el diàleg Exporta la consulta, com a pestanyes en aquest ordre. Desactiveu els que no feu servir; l'elecció es desa en aquest navegador.",
  /** Accessible label of the button that moves an export snippet one tab later */
  'vision.settings.export-snippets.move-down': 'Mou {{snippet}} cap avall',
  /** Accessible label of the button that moves an export snippet one tab earlier */
  'vision.settings.export-snippets.move-up': 'Mou {{snippet}} cap amunt',
  /** Button that shows every export snippet again, in the default order */
  'vision.settings.export-snippets.reset': 'Restableix els valors per defecte',
  /** Title of the settings that pick the snippets of the Export query dialog */
  'vision.settings.export-snippets.title': "Fragments d'exportació",
  /** Explains the setting listing the fields left out of History diffs */
  'vision.settings.history-diff.description':
    "Un camí de camp per línia. Un camí coincideix a qualsevol profunditat d'un resultat, de manera que _rev amaga la revisió de tots els documents que hi hagi. Cada diferència encara pot mostrar-los.",
  /** Button restoring the default fields left out of History diffs */
  'vision.settings.history-diff.reset': 'Restableix els valors per defecte',
  /** Label of the setting listing the fields left out of History diffs */
  'vision.settings.history-diff.title': "Camps amagats de les diferències de l'historial",
  /** Switch in the settings that lets the Sync tags row show what each tag stands for */
  'vision.settings.response.resolve-sync-tags': 'Resol les etiquetes de sincronització',
  /** Description of the switch that lets the Sync tags row show what each tag stands for */
  'vision.settings.response.resolve-sync-tags.description':
    "Mostra els documents que representa cada etiqueta de sincronització al panell de resposta: tots els documents, un tipus, un id o un slug. Feu clic a Etiquetes de sincronització per veure les etiquetes tal com han arribat. Trobar els documents envia unes quantes consultes addicionals al dataset d'on prové la resposta.",
  /** Title of the settings section about the Response panel */
  'vision.settings.response.title': 'Panell de resposta',
  /** Switch in the settings that turns the Content Source Map features on */
  'vision.settings.source-map.enabled': 'Funcions de Content Source Map',
  /** Description of the switch in the settings that turns the Content Source Map features on */
  'vision.settings.source-map.enabled.description':
    'Mostra l\'opció "Inclou el content source map" i la pestanya Content Source Map. Mentre estigui desactivat, les consultes i els fragments d\'Exporta la consulta mai no demanen un source map.',
  /** Label of the setting picking the `resultSourceMap` value queries send */
  'vision.settings.source-map.format': 'Format del source map',
  /** Option of the content source map format setting: `resultSourceMap: true` */
  'vision.settings.source-map.format.default': 'Estàndard (true)',
  /** Description of the setting picking the `resultSourceMap` value queries send */
  'vision.settings.source-map.format.description':
    "El valor de resultSourceMap que s'envia sempre que una consulta demana un source map: amb \"Inclou el content source map\" activat, des d'Obtén el source map i als fragments d'Exporta la consulta.",
  /** Option of the content source map format setting: `resultSourceMap: 'withKeyArraySelector'` */
  'vision.settings.source-map.format.with-key-array-selector':
    'Elements de matriu per _key (withKeyArraySelector)',
  /** Title of the settings section about Content Source Maps */
  'vision.settings.source-map.title': 'Content Source Map',
  /** Title of the settings dialog */
  'vision.settings.title': 'Configuració',
  /** Empty state of the shared tabs panel */
  'vision.shared.empty':
    'Encara no hi ha pestanyes compartides. Per compartir-ne una amb tothom qui faci servir aquest dataset, useu Comparteix la pestanya al menú Més accions, damunt de la consulta.',
  /** Shortcut description: close dialogs and menus */
  'vision.shortcuts.close': 'Tanca diàlegs i menús',
  /** Shortcut description: close the query tab that is showing */
  'vision.shortcuts.close-tab': 'Tanca la pestanya actual',
  /** Shortcut that lists the functions matching the name being typed in the query editor */
  'vision.shortcuts.complete': "Completa el nom d'una funció",
  /** Shortcut description: copy the query, or the params while they have focus */
  'vision.shortcuts.copy-query': 'Copia la consulta, o els paràmetres quan tenen el focus',
  /** Shortcut that turns the selected projection, or the one around the cursor, into a custom function */
  'vision.shortcuts.extract-function': 'Extreu la projecció del cursor a una funció',
  /** Shortcut description: run the query */
  'vision.shortcuts.fetch': 'Executa la consulta',
  /**
   * Note under the editor shortcuts in the keyboard shortcuts dialog. Tab indents inside the code
   * editors, so the keyboard needs another way out of them
   */
  'vision.shortcuts.leave-editor':
    "El tabulador sagna dins d'un editor. Per sortir-ne amb el teclat, premeu Esc i, en menys de dos segons, Tab o Maj+Tab.",
  /** Shortcut description: open a new query tab */
  'vision.shortcuts.new-tab': 'Obre una pestanya nova',
  /** Shortcut description: move the cursor to the next lint finding in the query editor */
  'vision.shortcuts.next-finding': 'Salta a la següent troballa del lint',
  /** Shortcut description: show the query tab after the current one, the first after the last */
  'vision.shortcuts.next-tab': 'Ves a la pestanya següent',
  /** Shortcut description: reformat the query, or the params JSON while it has focus */
  'vision.shortcuts.prettify': 'Formata la consulta, o el JSON dels paràmetres si té el focus',
  /** Shortcut description: show the query tab before the current one, the last before the first */
  'vision.shortcuts.previous-tab': 'Ves a la pestanya anterior',
  /**
   * Note under the tab shortcuts in the keyboard shortcuts dialog. Browsers keep VS Code's keys
   * for their own tabs, except in an app window, which has none; `keys` lists them, eg "⌘+N, ⌘+W"
   */
  'vision.shortcuts.tabs-app-window':
    "Les tecles pròpies de VS Code per a les pestanyes també funcionen en una finestra d'aplicació instal·lada: {{keys}}",
  /** Title of the keyboard shortcuts dialog */
  'vision.shortcuts.title': 'Dreceres de teclat',
  /** Sidebar item and drawer title for the tabs closed in the last 30 days, which can be reopened */
  'vision.sidebar.closed-tabs': 'Restaura pestanyes',
  /** Sidebar toggle: show icons only */
  'vision.sidebar.collapse': 'Replega la barra lateral',
  /** Sidebar toggle: show labels next to the icons */
  'vision.sidebar.expand': 'Desplega la barra lateral',
  /** Accessible label for the sidebar navigation */
  'vision.sidebar.label': 'Barra lateral de Vision',
  /** Sidebar item opening the settings dialog */
  'vision.sidebar.settings': 'Configuració',
  /** Sidebar item and drawer title for shared tabs, the tabs stored as shared queries */
  'vision.sidebar.shared-queries': 'Pestanyes compartides',
  /** Sidebar item opening the keyboard shortcuts dialog */
  'vision.sidebar.shortcuts': 'Dreceres de teclat',
  /** Accessible name of the read-only editor showing the content source map as JSON */
  'vision.source-map.editor': "Mapa d'origen del contingut, JSON",
  /** Empty state of the content source map panel */
  'vision.source-map.empty': "Aquesta resposta no té mapa d'origen del contingut.",
  /** Empty state of the content source map panel after "Fetch source map" came back without one */
  'vision.source-map.empty-after-fetch': "La consulta ha tornat sense mapa d'origen del contingut.",
  /** Button in the content source map panel that runs the query once with a source map */
  'vision.source-map.fetch': "Obtén el mapa d'origen",
  /** Explains the "Fetch source map" button */
  'vision.source-map.fetch.description':
    "Executa la consulta una vegada amb un mapa d'origen, només per a aquesta pestanya. El resultat i les opcions es mantenen igual.",
  /** Shown when "Fetch source map" failed; `message` is the error */
  'vision.source-map.fetch.error': "No s'ha pogut obtenir el mapa d'origen: {{message}}",
  /** Explains the "Include content source map" option, next to the button that shows it */
  'vision.source-map.include-hint':
    'Per obtenir un mapa d\'origen a cada execució, activeu "Include content source map" a Opcions. Els fragments d\'Exporta la consulta també en demanaran un.',
  /** Beside the content source map's view menu, when the map came from "Fetch source map" */
  'vision.source-map.one-off': 'Obtingut una vegada, fins a la propera execució',
  /** Button in the content source map panel that opens Options on "Include content source map" */
  'vision.source-map.show-option': "Mostra l'opció",
  /** Accessible label of the divider between the result and the response details panel */
  'vision.split.bottom-panel':
    'Canvia la mida del tauler de detalls de la resposta: arrossegueu o useu les tecles de fletxa; Inici i Fi porten als límits, Retorn restableix',
  /** Accessible label of the divider between the query editor and the params */
  'vision.split.query-params':
    'Canvia la mida de la consulta i dels paràmetres: arrossegueu o useu les tecles de fletxa; Inici i Fi porten als límits, Retorn restableix',
  /** Accessible label of the divider between the query editor and the request details panel */
  'vision.split.request-bottom-panel':
    'Canvia la mida del tauler de detalls de la sol·licitud: arrossegueu o useu les tecles de fletxa; Inici i Fi porten als límits, Retorn restableix',
  /** Accessible label of the divider between the request and response panes */
  'vision.split.request-response':
    'Canvia la mida dels panells de sol·licitud i resposta: arrossegueu o useu les tecles de fletxa; Inici i Fi porten als límits, Retorn restableix',
  /** Toast shown when the tab being shared is the same query as one already shared */
  'vision.tabs.already-shared': 'Aquesta pestanya ja està compartida',
  /** Accessible label for the button closing a query tab */
  'vision.tabs.close-tab': 'Tanca la pestanya',
  /** Accessible label for the list of query tabs */
  'vision.tabs.label': 'Pestanyes de consulta',
  /** Accessible label for the button opening a new query tab */
  'vision.tabs.new-tab': 'Pestanya nova',
  /**
   * Menu item sharing a tab with everyone using the dataset, or sharing a shared tab again after
   * it changed, and the title of the dialog confirming a first share
   */
  'vision.tabs.share': 'Comparteix la pestanya',
  /** Toast shown when sharing a tab failed */
  'vision.tabs.share-failed': "No s'ha pogut compartir la pestanya",
  /** Toast shown when a tab was shared */
  'vision.tabs.share-success': 'Pestanya compartida',
  /** Toast shown when a shared tab was shared again, replacing what was shared */
  'vision.tabs.share-update-success': 'Pestanya compartida actualitzada',
  /** Accessible label of the icon marking a tab the user shared */
  'vision.tabs.shared': 'Pestanya compartida',
  /** Toast shown when edits to a shared tab could not be saved, so they are undone */
  'vision.tabs.sync-failed': "No s'han pogut desar els vostres canvis a la pestanya compartida",
  /** Placeholder of the input renaming a tab */
  'vision.tabs.title-placeholder': 'Títol de la pestanya',
  /** Menu item that stops sharing a tab: the tab stays open, only for the user who shared it */
  'vision.tabs.unshare': 'Deixa de compartir la pestanya',
  /** Toast shown when unsharing a tab failed */
  'vision.tabs.unshare-failed': "No s'ha pogut deixar de compartir la pestanya",
  /** Toast shown when a tab was unshared */
  'vision.tabs.unshare-success': 'Pestanya no compartida',
  /** Title of a tab whose query is still empty */
  'vision.tabs.untitled': 'Consulta sense títol',
  /** Title the browser shows for the WebMCP tool that lints a query */
  'vision.webmcp.check-query': 'Comprova una consulta GROQ a Vision',
  /** Title the browser shows for the WebMCP tool that describes the workspace schema */
  'vision.webmcp.describe-schema': "Descriu l'esquema a Vision",
  /** Title the browser shows for the WebMCP tool that returns a query plan */
  'vision.webmcp.explain-query': 'Explica una consulta GROQ a Vision',
  /** Title the browser shows for the WebMCP tool that reads the active Vision tab */
  'vision.webmcp.get-state': 'Llegeix la pestanya oberta de Vision',
  /** Title the browser shows for the WebMCP tool that opens a query in a new tab */
  'vision.webmcp.open-query': 'Obre una consulta GROQ a Vision',
  /** Title the browser shows for the WebMCP tool that runs mutations as a dry run */
  'vision.webmcp.preview-mutations': 'Previsualitza les mutacions a Vision',
  /** Title the browser shows for the WebMCP tool that runs a query */
  'vision.webmcp.run-query': 'Executa una consulta GROQ a Vision',
})
