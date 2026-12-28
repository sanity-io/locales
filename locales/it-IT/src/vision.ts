import {removeUndefinedLocaleResources} from 'sanity'

export default removeUndefinedLocaleResources({
  /** Label for action "Copy to clipboard", tied to the "Query URL" field. Also used for accessibility purposes on button */
  'action.copy-url-to-clipboard': 'Copia negli appunti',
  /**
   * Label for deleting a query
   * @deprecated no longer in use
   */
  'action.delete': 'Elimina',
  /**
   * Label for editing a query's title
   * @deprecated no longer in use
   */
  'action.edit-title': 'Modifica titolo',
  /**
   * Label for stopping an ongoing listen operation
   * @deprecated no longer in use
   */
  'action.listen-cancel': 'Ferma',
  /**
   * Label for setting up a listener
   * @deprecated no longer in use
   */
  'action.listen-execute': 'Ascolta',
  /**
   * Label for query loading table
   * @deprecated no longer in use
   */
  'action.load-queries': 'Carica query',
  /**
   * Label for loading a query
   * @deprecated no longer in use
   */
  'action.load-query': 'Carica query',
  /** Label for cancelling an ongoing query */
  'action.query-cancel': 'Annulla',
  /** Label for executing the query, eg doing a fetch */
  'action.query-execute': 'Esegui',
  /**
   * Label for saving a query
   * @deprecated no longer in use
   */
  'action.save-personal-copy': 'Salva copia personale',
  /**
   * Label for saving a personal query
   * @deprecated no longer in use
   */
  'action.save-personal-query': 'Salva come personale',
  /**
   * Label for saving a query
   * @deprecated no longer in use
   */
  'action.save-query': 'Salva query',
  /**
   * Label for saving a shared query
   * @deprecated no longer in use
   */
  'action.save-shared-query': 'Salva come condivisa',
  /**
   * Label for unsharing a query
   * @deprecated no longer in use
   */
  'action.unshare': 'Annulla condivisione',
  /**
   * Label for updating a query
   * @deprecated no longer in use
   */
  'action.update': 'Aggiorna',

  /**
   * Label for actions user can take
   * @deprecated no longer in use
   */
  'label.actions': 'Azioni',
  /**
   * Label for all saved queries
   * @deprecated no longer in use
   */
  'label.all': 'Tutte',
  /**
   * Label for saved queries that have been edited
   * @deprecated no longer in use
   */
  'label.edited': 'Modificato',
  /**
   * Some features has a "New" label indicating that the feature was recently introduced.
   * This defines what the text of that label is. Keep it short and sweet.
   * @deprecated no longer in use
   */
  'label.new': 'Nuovo',
  /**
   * Label for query type "personal"
   * @deprecated no longer in use
   */
  'label.personal': 'Personale',
  /**
   * Label for savedAt date
   * @deprecated no longer in use
   */
  'label.saved-at': 'Salvato il',
  /**
   * Saved queries
   * @deprecated no longer in use
   */
  'label.saved-queries': 'Query salvate',
  /** Search queries */
  'label.search-queries': 'Cerca query',
  /** Share query */
  'label.share': 'Condividi',
  /**
   * Label for query type "shared"
   * @deprecated no longer in use
   */
  'label.shared': 'Condivisa',
  /**
   * Label for saved query type "team"
   * @deprecated no longer in use
   */
  'label.team': 'Squadra',
  /** Label for untitled query fallback */
  'label.untitled-query': 'Senza titolo',

  /** Error message for when the "Params" input are not a valid json */
  'params.error.params-invalid-json': 'I parametri non sono un JSON valido',
  /** Label for "Params" (parameters) editor/input */
  'params.label': 'Parametri',

  /** Label for 'Column' indicator when there is an error within the query */
  'query.error.column': 'Colonna',
  /** Label for 'Line' indicator when there is an error within the query */
  'query.error.line': 'Linea',
  /** Extra explanation when a 400 is returned for a release perspective on an old API version */
  'query.error.unsupported-release-perspective':
    "Questa versione dell'API non supporta prospettive complesse. Usa {{apiVersion}} o versioni successive.",
  /** Extra explanation when a 400 is returned for a variant on an incompatible API version */
  'query.error.unsupported-variant':
    "Questa versione dell'API non supporta le varianti di contenuto. Usa {{apiVersion}} o versioni successive.",
  /** Label for "Query" editor/input */
  'query.label': 'Query',
  /** Label for the "Query URL" field, shown after executing a query, and allows for copying */
  'query.url': 'URL della Query',

  /** Label for "End to End time" information of the fetched query */
  'result.end-to-end-time-label': 'Tempo inizio-fine',
  /** Label for "Execution time" information of the fetched query */
  'result.execution-time-label': 'Esecuzione',
  /** Label for "Result" explorer/view */
  'result.label': 'Risultato',
  /** Tooltip text shown when the query result is not encodable as CSV */
  'result.save-result-as-csv.not-csv-encodable': 'Il risultato non può essere codificato come CSV',
  /**
   * Label for "Save result as" result action
   * @deprecated no longer in use
   */
  'result.save-result-as-format': 'Salva il risultato come <SaveResultButtons/>',
  /**
   * "Not applicable" message for when there is no Execution time or End to End time information
   * available for the query (eg when the query has not been executed, or errored)
   */
  'result.timing-not-applicable': 'n/d',

  /**
   * Query already saved error label
   * @deprecated no longer in use
   */
  'save-query.already-saved': 'Query già salvata',
  /** Save error label */
  'save-query.error': 'Errore nel salvataggio della query',
  /**
   * Save personal copy success label
   * @deprecated no longer in use
   */
  'save-query.personal-copy-success': 'Copia personale salvata',
  /** Warning displayed before sharing a query */
  'save-query.share-warning':
    'Le query condivise vengono archiviate come documenti nel tuo dataset e vengono conteggiate nella quota documenti.',
  /**
   * Save shared query success label
   * @deprecated no longer in use
   */
  'save-query.shared-success': 'Query condivisa salvata',
  /**
   * Save success label
   * @deprecated no longer in use
   */
  'save-query.success': 'Query salvata',
  /**
   * Save unshared query success label
   * @deprecated no longer in use
   */
  'save-query.unshared-success': 'Query spostata in personale',

  /** Label for the "API version" dropdown in settings */
  'settings.api-version-label': 'Versione API',
  /** Tooltip shown when the API version selector is locked because a variant is selected */
  'settings.api-version-locked-for-variant':
    'Quando è selezionata una variante, la versione API deve essere vX.',
  /**
   * Label for the "Custom API version" input in settings, shown when "other" is chosen as API version
   * @deprecated no longer in use
   */
  'settings.custom-api-version-label': 'Versione API personalizzata',
  /** Label for the "Dataset" dropdown in vision settings */
  'settings.dataset-label': 'Dataset',
  /** Error label for when the API version in 'Custom API version' input is invalid */
  'settings.error.invalid-api-version': 'Versione API non valida',
  /**
   * Label for the "other" versions within the "API version" dropdown
   * @deprecated no longer in use
   */
  'settings.other-api-version-label': 'Altro',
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
    'La prospettiva "<code>previewDrafts</code>" è stata rinominata in "<code>drafts</code>" ed è ora deprecata. Questo cambiamento è effettivo per tutte le versioni con supporto alla prospettiva (>= v2021-03-25).',
  /**
   * Call to action to read the docs related to "Perspectives"
   * @deprecated no longer in use
   */
  'settings.perspectives.action.docs-link': 'Leggi la documentazione',
  /** Option for selecting default perspective */
  'settings.perspectives.default': 'Nessuna prospettiva (default API)',
  /**
   * Description for popover that explains what "Perspectives" are
   * @deprecated no longer in use
   */
  'settings.perspectives.description':
    'Le Perspectives consentono alla tua query di essere eseguita contro diverse "visualizzazioni" dei contenuti nel tuo dataset',
  /**
   * Description for upcoming default perspective change
   * @deprecated no longer in use
   */
  'settings.perspectives.new-default.description':
    'La prospettiva predefinita cambierà da "<code>raw</code>" a "<code>published</code>" in una futura versione dell\'API. Si prega di consultare la documentazione per maggiori dettagli.',
  /**
   * Label for the pinned release perspective
   * @deprecated no longer in use
   */
  'settings.perspectives.pinned-release-label': 'Release fissata',
  /** Label for the scheduled drafts perspective */
  'settings.perspectives.scheduled-drafts': 'Bozze pianificate',
  /**
   * Title for popover that explains what "Perspectives" are
   * @deprecated no longer in use
   */
  'settings.perspectives.title': 'Perspectives',

  /** Tooltip and accessible label of the `…` buttons that open a menu of more actions */
  'vision.actions.more': 'Altre azioni',
  /** Tooltip line of every control that calls Sanity Agent Actions, which bills AI credits */
  'vision.agent-actions.credits': 'Usa un credito AI per richiesta',
  /** Under an Agent Actions control: the organization's AI credits balance this month */
  'vision.ai-credits.balance': '{{balance}} crediti AI su {{quota}} rimasti questo mese.',
  /** Under an Agent Actions control: the credits used beyond the plan's monthly quota */
  'vision.ai-credits.deficit':
    '{{used}} crediti AI usati questo mese, {{deficit}} in più dei {{quota}} inclusi.',
  /** Body of the out-of-credits card, with the credits used and the plan's monthly quota */
  'vision.ai-credits.limit.description':
    'La tua organizzazione ha usato {{used}} dei suoi {{quota}} crediti AI questo mese, quindi le Sanity Agent Actions sono sospese fino al mese prossimo o finché il limite di spesa non viene aumentato.',
  /** Body of the out-of-credits card when the usage and the quota are unknown */
  'vision.ai-credits.limit.description-unknown':
    'La tua organizzazione ha raggiunto il limite di spesa dei crediti AI, quindi le Sanity Agent Actions sono sospese fino al mese prossimo o finché il limite non viene aumentato.',
  /** Body of the out-of-credits card where a bigger plan comes with more credits */
  'vision.ai-credits.limit.description-upgrade':
    'La tua organizzazione ha usato {{used}} dei {{quota}} crediti AI inclusi nel suo piano questo mese, quindi le Sanity Agent Actions sono sospese fino al mese prossimo o finché il piano non viene aggiornato.',
  /** Body of the out-of-credits card where a bigger plan comes with more credits, when the usage and the quota are unknown */
  'vision.ai-credits.limit.description-upgrade-unknown':
    'La tua organizzazione ha usato tutti i crediti AI inclusi nel suo piano questo mese, quindi le Sanity Agent Actions sono sospese fino al mese prossimo o finché il piano non viene aggiornato.',
  /** Link in the out-of-credits card to the documentation of AI credits */
  'vision.ai-credits.limit.learn-more': 'Come funzionano i crediti AI',
  /** Button in the out-of-credits card leading to the organization's spending limits in Manage */
  'vision.ai-credits.limit.manage': 'Gestisci i crediti AI',
  /** Title of the card shown where the organization is out of AI credits */
  'vision.ai-credits.limit.title': 'Crediti AI esauriti',
  /** Button in the out-of-credits card opening the upsell dialog for a plan with more AI credits */
  'vision.ai-credits.limit.upgrade': 'Aggiorna il piano',
  /** Link after the AI credits note, to the organization's AI usage in Manage */
  'vision.ai-credits.usage': 'Utilizzo AI',
  /** Under an Agent Actions control: the credits used, on a plan without a quota */
  'vision.ai-credits.used': '{{used}} crediti AI usati questo mese.',
  /** Button in the request column's action bar naming the API version requests go out with */
  'vision.api-version.button': 'API {{version}}',
  /** The API version button while queries go through the API CDN */
  'vision.api-version.button-cdn': 'API CDN {{version}}',
  /** The API version button while the "Other" API version input holds an unfinished version */
  'vision.api-version.button-invalid': 'Versione API incompleta',
  /** Tooltip of the API version button */
  'vision.api-version.tooltip':
    'Le query vengono eseguite con la versione API {{version}}. Seleziona per modificarla in Opzioni.',
  /** Tooltip of the API version button while queries go through the API CDN */
  'vision.api-version.tooltip-cdn':
    'Le query vengono eseguite sulla API CDN con la versione API {{version}}. Seleziona per modificarla in Opzioni.',
  /**
   * Tooltip of the API version button while the API CDN is asked for but the perspective, as the
   * perspective select names it, keeps queries on the API
   */
  'vision.api-version.tooltip-cdn-blocked':
    'Le query vengono eseguite sulla API con la versione API {{version}}, non sulla API CDN: questa non supporta la perspective {{perspective}}. Seleziona per modificarla in Opzioni.',
  /** Tooltip of the API version button while the "Other" input holds an unfinished version */
  'vision.api-version.tooltip-invalid':
    'La versione API in Opzioni è incompleta, quindi non è possibile recuperare nulla finché non è completa.',
  /** Tooltip of the API version button while a selected variant forces the variants API version */
  'vision.api-version.tooltip-locked':
    'Le query vengono eseguite con la versione API {{version}}, richiesta dalla variante selezionata.',
  /**
   * Tooltip of the API version button while the API version is too old for the tab's perspective,
   * which is left off the queries; the perspective is named as the perspective select names it
   */
  'vision.api-version.tooltip-perspective-not-sent':
    'Le query vengono eseguite con la versione API {{version}} senza la perspective {{perspective}}, che questa versione non supporta. Seleziona per scoprire il motivo in Opzioni.',
  /** When a tab in the Restore tabs drawer was closed; `date` is the date and time */
  'vision.closed-tabs.closed-at': 'Chiusa {{date}}',
  /** Menu item deleting a tab from the Restore tabs drawer for good */
  'vision.closed-tabs.delete': 'Elimina definitivamente',
  /** Empty state of the Restore tabs drawer */
  'vision.closed-tabs.empty':
    'Nessuna scheda chiusa. Le schede che chiudi vengono conservate qui per 30 giorni.',
  /** Menu item reopening a tab from the Restore tabs drawer */
  'vision.closed-tabs.restore': 'Ripristina scheda',
  /** Copy button of a pane header, for a moment after it copied */
  'vision.copied': 'Copiato',
  /** Label of the document after the change in the Delta panel */
  'vision.delta.after': 'Dopo',
  /** Label of the document before the change in the Delta panel */
  'vision.delta.before': 'Prima',
  /** What the Delta panel does */
  'vision.delta.description':
    'Esegue la query in modalità delta, come fanno i webhook, i listener e le Sanity Functions basati su GROQ: before() e after() sono un documento prima e dopo una modifica, @ è il documento dopo la modifica e delta::changedAny() li confronta. Viene eseguita nel browser con groq-js. Un lato vuoto significa nessun documento: la modifica lo crea o lo elimina.',
  /** Label of the document ID field in the Delta panel */
  'vision.delta.document-id': 'ID del documento',
  /** Shown when there is a query but no documents to compare */
  'vision.delta.empty':
    'Carica la cronologia di un documento, oppure scrivi i documenti in Prima e Dopo.',
  /** Shown when the query fails in delta mode */
  'vision.delta.failed': 'Impossibile eseguire la query in modalità delta: {{message}}',
  /** Shown when the After document is not valid JSON */
  'vision.delta.invalid-after': 'Dopo non è un JSON valido: {{message}}',
  /** Shown when the Before document is not valid JSON */
  'vision.delta.invalid-before': 'Prima non è un JSON valido: {{message}}',
  /** Button loading the document's revisions from the History API */
  'vision.delta.load': 'Carica cronologia',
  /** Shown when the history could not be loaded */
  'vision.delta.load-failed': 'Impossibile caricare la cronologia: {{message}}',
  /** A delta filter that is true for the change */
  'vision.delta.matches':
    'Corrisponde: un webhook o una funzione con questo filtro viene eseguito per questa modifica.',
  /** A delta filter that is false for the change */
  'vision.delta.no-match':
    'Non corrisponde: un webhook o una funzione con questo filtro non viene eseguito per questa modifica.',
  /** Shown while the query or its params cannot be sent */
  'vision.delta.no-request':
    'Correggi la query e i suoi parametri per eseguirla in modalità delta.',
  /** Heading of the delta result */
  'vision.delta.result': 'Risultato',
  /** The After choice for a change that deletes the document */
  'vision.delta.revision.none-after': 'Nessuno: la modifica elimina il documento',
  /** The Before choice for a change that creates the document */
  'vision.delta.revision.none-before': 'Nessuno: la modifica crea il documento',
  /** A revision in the Before and After lists */
  'vision.delta.revision.option': '{{time}} · {{revision}}',
  /** Accessible label for the button that closes the sidebar drawer */
  'vision.drawer.close': 'Chiudi pannello',
  /** Button under the query editor that opens the bar changing the query as described */
  'vision.edit.button': 'Modifica',
  /** Explanation under the edit query field */
  'vision.edit.description':
    "Le Sanity Agent Actions modificano la GROQ come descrivi, usando i tipi di documento, e il Content Lake verifica ogni tentativo; ogni tentativo usa un credito AI. Sostituisce la query di questa scheda e la esegue; l'annullamento nell'editor ripristina la query precedente.",
  /** Shown when the query could not be changed, above the reason */
  'vision.edit.failed': 'Impossibile modificare la query',
  /** Accessible label of the description field in the edit query bar */
  'vision.edit.label': 'Come dovrebbe cambiare la query?',
  /** Placeholder of the description field in the edit query bar */
  'vision.edit.placeholder': 'Recupera anche il nome dell’autore e mostra solo i post pubblicati',
  /** Shown while the first attempt at the changed query is written */
  'vision.edit.progress': 'Modifica della query in corso…',
  /** Button changing the query */
  'vision.edit.submit': 'Modifica',
  /** The Copy button in the corner of the query and params editors, for a few seconds after a copy */
  'vision.editor.copied': 'Copiato',
  /** Button in the corner of the query and params editors that reformats their text */
  'vision.editor.format': 'Formatta',
  /** Explanation at the top of the Explain panel */
  'vision.explain.description':
    'Il piano della query è il modo in cui il Content Lake esegue la query: cosa legge, filtra e ordina durante la lettura e cosa resta per i passaggi successivi. Spiegamelo chiede a Sanity Agent Actions di descrivere la query in parole semplici, indicare se funziona bene e suggerire come migliorarla; l’operazione utilizza un credito AI.',
  /** Explanation at the top of the Explain panel when the AI explanation is switched off */
  'vision.explain.description-plan':
    'Il piano della query è il modo in cui il Content Lake esegue la query: cosa legge, filtra e ordina durante la lettura e cosa resta per i passaggi successivi.',
  /** Toggle under the explanation showing how the query plan runs the query, step by step */
  'vision.explain.details': 'Come viene eseguita, in dettaglio',
  /** Shown in the Explain panel while the query is empty */
  'vision.explain.empty': 'Scrivi una query per spiegarla.',
  /** Button in the Explain panel asking Agent Actions to explain the query and its plan */
  'vision.explain.explain': 'Spiegamelo',
  /** Shown when the explanation could not be written */
  'vision.explain.failed': 'Non è stato possibile spiegare la query: {{message}}',
  /** Button under the explanation's suggestions that has Agent Actions make them to the query */
  'vision.explain.improve': 'Migliora query',
  /** Explanation under the Improve query button */
  'vision.explain.improve.description':
    'Sanity Agent Actions applica queste modifiche alla GROQ, insieme ai tipi di documento, e il Content Lake verifica ogni tentativo; ogni tentativo utilizza un credito AI. Sostituisce la query di questa scheda e la esegue; con l’annullamento nell’editor torna la query precedente.',
  /** Shown when the query could not be improved, above the reason */
  'vision.explain.improve.failed': 'Non è stato possibile migliorare la query',
  /** Shown while the first attempt at the improved query is written */
  'vision.explain.improve.progress': 'Miglioramento della query in corso…',
  /** A count the index computes without reading the documents */
  'vision.explain.insight.aggregate':
    'Conteggio effettuato nell’indice, senza leggere i documenti.',
  /** A subquery the plan runs once for all documents */
  'vision.explain.insight.batched-subquery':
    'La sottoquery viene eseguita una sola volta per tutti i documenti, in un unico recupero in batch, non una volta per documento.',
  /** Part of the filter runs in memory; the expression follows */
  'vision.explain.insight.filter-in-memory':
    'Parte del filtro viene eseguita in memoria, dopo la lettura: ogni documento lasciato passare dall’indice viene prima letto, il che rallenta sui dataset di grandi dimensioni. I join (->) e le funzioni in un filtro non possono usare l’indice.',
  /** The in-memory filter when the verdict is that the query cannot be faster */
  'vision.explain.insight.filter-in-memory.cannot-improve':
    'Parte del filtro viene eseguita in memoria, dopo la lettura dei documenti. È il lavoro richiesto da questi dati e non esiste un modo più veloce.',
  /** The index sorts and limits while reading */
  'vision.explain.insight.index-sort-limit':
    'L’indice ordina e limita i documenti durante la lettura.',
  /** The plan slices in memory */
  'vision.explain.insight.slice-in-memory':
    'Lo slice viene eseguito in memoria dopo la lettura, non come limite durante la lettura.',
  /** The in-memory slice when the verdict is that the query cannot be faster */
  'vision.explain.insight.slice-in-memory.cannot-improve':
    'Lo slice viene eseguito in memoria, dopo la lettura. È il lavoro richiesto da questi dati e non esiste un modo più veloce.',
  /** The plan sorts in memory */
  'vision.explain.insight.sort-in-memory':
    'L’ordinamento avviene in memoria, dopo aver letto ogni corrispondenza. Ordina per attributi che l’indice è in grado di ordinare.',
  /** The in-memory sort when the verdict is that the query cannot be faster */
  'vision.explain.insight.sort-in-memory.cannot-improve':
    'L’ordinamento avviene in memoria, dopo aver letto ogni corrispondenza. È il lavoro richiesto da questi dati e non esiste un modo più veloce.',
  /** Link under the plan insights to the guide on fast queries */
  'vision.explain.insights.guide': 'GROQ ad alte prestazioni',
  /** Heading of the plan insights in the Explain panel */
  'vision.explain.insights.title': 'Cosa spicca',
  /** Shown in the Explain panel while there is a query but an option, the API version, is unfinished */
  'vision.explain.invalid-options':
    "Correggi la versione dell'API in Opzioni per spiegare la query.",
  /** Shown in the Explain panel while there is a query but the params are not valid */
  'vision.explain.invalid-params': 'Correggi gli errori in Parametri per spiegare la query.',
  /** Button in the Explain panel fetching the query plan */
  'vision.explain.plan': 'Mostra il piano della query',
  /** Shown when the query plan could not be fetched */
  'vision.explain.plan-failed': 'Impossibile recuperare il piano della query: {{message}}',
  /** Heading of the query plan in the Explain panel */
  'vision.explain.plan-title': 'Piano della query',
  /** Heading of the explanation's list of changes that would make the query faster */
  'vision.explain.suggestions.title': 'Ecco come puoi migliorare la tua query',
  /** Verdict of an explanation: the query does slow work, but there is no faster way to get its data */
  'vision.explain.verdict.cannot-improve':
    'Questa query richiede un certo lavoro, ma non esiste davvero un modo più veloce per ottenere questi dati',
  /** Verdict of an explanation: a change to the query would make it faster */
  'vision.explain.verdict.improvable': 'Questa query può essere più veloce',
  /** Verdict of an explanation: the query runs well as it is */
  'vision.explain.verdict.performant': 'Questa è una query buona e veloce',
  /** Toast shown after a code snippet was copied */
  'vision.export-query.copied': 'Snippet copiato negli appunti',
  /** Label for the button that copies a code snippet */
  'vision.export-query.copy': 'Copia snippet',
  /** Label for the button that copies every file of a code snippet, each under a comment with its path */
  'vision.export-query.copy-all': 'Copia tutti i file',
  /** Accessible label and tooltip of the icon button in a file's header that copies that file */
  'vision.export-query.copy-file': 'Copia file',
  /** Explanation at the top of the export query dialog */
  'vision.export-query.description':
    'Esegui questa query al di fuori dello studio con uno di questi snippet.',
  /** Note under the curl snippet when the query is sent as a request body rather than in the URL */
  'vision.export-query.post-body-note':
    "La query e i parametri raggiungono {{size}} caratteri come parametri di ricerca; da {{limit}} in poi, @sanity/client li invia come corpo JSON anziché nell'URL, quindi lo snippet fa lo stesso.",
  /** Title of the dialog that exports the query as code snippets */
  'vision.export-query.title': 'Esporta query',
  /** Note under a snippet that reads an API token, because its perspective includes drafts or releases */
  'vision.export-query.token-env-note':
    'La perspective {{perspective}} restituisce bozze o versioni di release, che solo una richiesta autenticata può leggere. Imposta SANITY_API_TOKEN con un token con accesso in lettura, solo sul server.',
  /** Toast shown after the generated code was copied */
  'vision.export-types.copied': 'Codice copiato negli appunti',
  /** Label for the button that copies the generated code */
  'vision.export-types.copy': 'Copia codice',
  /** Shown in the types dialog when there is neither a schema evaluation nor a result */
  'vision.export-types.empty':
    'Esegui prima la query, così da avere un risultato da cui ricavare i tipi.',
  /** Why the workspace schema could not be used for the types; shown under the result fallback note */
  'vision.export-types.schema-unavailable':
    'Non è stato possibile usare lo schema del workspace per questa query: {{message}}',
  /** Note shown when the types were derived from the fetched result instead of the schema */
  'vision.export-types.source.result':
    'Dedotto dal risultato recuperato, poiché non è stato possibile valutare la query rispetto allo schema del workspace.',
  /** Note shown when the types were derived from the workspace schema */
  'vision.export-types.source.schema':
    'Dedotto dallo schema del workspace, allo stesso modo di sanity typegen.',
  /** Shown when the schema cannot be evaluated and the shown result belongs to an older query */
  'vision.export-types.stale-result':
    'Il risultato mostrato è stato recuperato per una query o parametri diversi. Esegui prima la query corrente, così da avere un risultato da cui ricavare i tipi.',
  /** Title of the dialog exporting TypeScript types for the result */
  'vision.export-types.title-typescript': 'Esporta TypeScript',
  /** Title of the dialog exporting a Zod schema for the result */
  'vision.export-types.title-zod': 'Esporta Zod',
  /** Button of a library function the query does not declare, which declares it at the top */
  'vision.functions.add': 'Aggiungi alla query',
  /** Shown on a library function the query declares the same way */
  'vision.functions.declared': 'In questa query',
  /** Lint action on a call of a library function the query does not declare */
  'vision.functions.editor.add-from-library': 'Dichiarala',
  /** Note in a function's hover documentation: the API version it needs */
  'vision.functions.editor.api-version': 'Richiede la versione API {{version}} o successiva',
  /** Detail of a completion for a custom function the query declares */
  'vision.functions.editor.completion-declared': 'in questa query',
  /** Detail of a completion for a library function, which declares it too */
  'vision.functions.editor.completion-library': 'dalla tua libreria',
  /** Note in the hover documentation of a custom function the query declares */
  'vision.functions.editor.declared-on': 'Funzione personalizzata, dichiarata alla riga {{line}}',
  /** Note in the hover documentation of the functions that only work in delta mode */
  'vision.functions.editor.delta-only':
    'Funziona solo in modalità delta, in cui i webhook e le Sanity Functions eseguono i loro filtri',
  /** Button over a selected projection in the query editor, turning it into a custom function */
  'vision.functions.editor.extract': 'Estrai in funzione',
  /** Note in the hover documentation of a library function the query does not declare */
  'vision.functions.editor.in-library':
    'Nella tua libreria di funzioni, non dichiarata in questa query',
  /** Link at the end of a built-in function's hover documentation */
  'vision.functions.editor.reference': 'Riferimento delle funzioni GROQ',
  /** Explanation under the library heading in the Functions panel */
  'vision.functions.library.description':
    'Conservate in questo browser per ogni dataset del progetto. Il completamento automatico suggerisce queste funzioni e il lint propone di dichiarare quelle chiamate da una query.',
  /** Shown in the Functions panel while the library is empty */
  'vision.functions.library.empty':
    'Salva una funzione dichiarata nella query per usarla in altre query.',
  /** Heading of the functions library in the Functions panel */
  'vision.functions.library.title': 'Libreria',
  /** Shown in the Functions panel while the query declares no custom functions */
  'vision.functions.query.empty':
    "Dichiara funzioni personalizzate all'inizio della query, oppure posiziona il cursore in una proiezione, come author->{name}, e premi il pulsante di estrazione sopra l'editor ({{shortcut}}).",
  /** Heading of the functions the query declares in the Functions panel */
  'vision.functions.query.title': 'In questa query',
  /** Removes a function from the library */
  'vision.functions.remove': 'Rimuovi dalla libreria',
  /** Button of a library function the query declares differently, which puts the library's version in */
  'vision.functions.replace': 'Sostituisci nella query',
  /** Accessible name of a declared function in the Functions panel, which selects it in the editor */
  'vision.functions.reveal': "Mostra {{name}} nell'editor",
  /** Button of a function the query declares that is not in the library yet */
  'vision.functions.save': 'Salva nella libreria',
  /** Shown on a function the query declares the way the library has it */
  'vision.functions.saved': 'Salvata',
  /** Button of a function the query declares differently from the library's version */
  'vision.functions.update': 'Aggiorna libreria',
  /** Button over the query editor that opens the bar writing a query from a description */
  'vision.generate.button': 'Genera',
  /** Closes the generate query bar */
  'vision.generate.close': 'Chiudi',
  /** Explanation under the generate query field */
  'vision.generate.description':
    "Le Sanity Agent Actions scrivono la query GROQ a partire dalla tua descrizione e dai tipi di documento, e il Content Lake verifica ogni tentativo; ogni tentativo utilizza un credito AI. Sostituisce la query di questa scheda e la esegue; annullando nell'editor torna la query precedente.",
  /** Shown when no query could be generated, above the reason */
  'vision.generate.failed': 'Non è stato possibile generare la query',
  /** Accessible label of the description field in the generate query bar */
  'vision.generate.label': 'Cosa deve recuperare la query?',
  /** Opens the last rejected attempt, without running it, to fix it by hand */
  'vision.generate.open-anyway': "Apri l'ultimo tentativo",
  /** Placeholder of the description field in the generate query bar */
  'vision.generate.placeholder': 'I 10 autori più recenti, ordinati per cognome e poi per nome',
  /** Shown while the first attempt at a query is written */
  'vision.generate.progress': 'Scrittura della query in corso…',
  /** Shown while a rejected attempt is retried */
  'vision.generate.progress-retry': 'Correzione della query (tentativo {{attempt}} di {{max}})…',
  /** Button generating the query */
  'vision.generate.submit': 'Genera',
  /** Link at the bottom of a help popover, to the docs page about what it explains */
  'vision.help.read-docs': 'Leggi la documentazione',
  /** Heading of the explanation summary an AI improvement of the query followed, in the history */
  'vision.history.ai.explanation': 'Spiegazione',
  /** In a history entry, what the AI was asked when it fitted the query to the document list */
  'vision.history.ai.fit-document-list':
    'Richiesto di modificare la query in modo che la vista Documenti possa elencarne il risultato',
  /** Heading of the lint findings Fix with AI was asked to fix, in the history */
  'vision.history.ai.lint-findings': 'Segnalazioni del lint',
  /** Where a lint finding Fix with AI was asked to fix is, in the history */
  'vision.history.ai.lint-location': 'Riga {{line}}, colonna {{column}}',
  /** Heading of the description the user wrote for Generate query or Edit with AI, in the history */
  'vision.history.ai.prompt': 'Prompt',
  /** Heading of the explanation's suggestions an AI improvement made, in the history */
  'vision.history.ai.suggestions': 'Suggerimenti',
  /** Badge on a history entry the API CDN answered */
  'vision.history.cdn': 'API CDN',
  /** Badge on a history entry the API CDN answered from its cache */
  'vision.history.cdn-cache-hit': 'CDN cache hit',
  /** A history entry whose result differs from the previous result, which is no longer kept */
  'vision.history.changed': 'Modificato',
  /**
   * Toggle on a history entry that shows how its request and result differ from the previous
   * successful fetch
   */
  'vision.history.changes': 'Modifiche',
  /** Shown instead of the changes when they could not be loaded or rendered */
  'vision.history.changes-failed': 'Non è stato possibile mostrare le modifiche.',
  /** Button retrying to show the changes of a history entry */
  'vision.history.changes-retry': 'Riprova',
  /** Above the changes of a history entry: the fetch they are compared with */
  'vision.history.compared-with': 'Confrontato con il fetch delle {{time}}',
  /**
   * Label of the diff of the GROQ query in the changes of a history entry an AI action wrote: the
   * query the action started from, and the one it wrote
   */
  'vision.history.diff.ai-query': "Query prima e dopo l'AI",
  /** Label of the diff of the GROQ params in a history entry's changes */
  'vision.history.diff.params': 'Parametri',
  /** Label of the diff of the GROQ query in a history entry's changes */
  'vision.history.diff.query': 'Query',
  /** Instead of the query diff, when the two queries only differ in whitespace and line breaks */
  'vision.history.diff.query-formatting-only': 'È cambiata solo la formattazione',
  /** Label of the diff of the query result in a history entry's changes */
  'vision.history.diff.result': 'Risultato',
  /**
   * Label of the diff of the request URL in a history entry's changes: the API host, version and
   * dataset, and options such as the perspective
   */
  'vision.history.diff.url': 'URL della richiesta',
  /** Empty state of the history panel */
  'vision.history.empty': 'Ancora nulla recuperato',
  /** Status label for a failed fetch in the history */
  'vision.history.failed': 'Non riuscito',
  /** Button putting the hidden fields back into the diff out of a history entry's changes */
  'vision.history.hide-hidden': 'Nascondili',
  /** Next to a history entry's changes: the fields the diff leaves out */
  'vision.history.hiding': 'Nascosti: {{fields}}',
  /** A history entry whose result only differs from the previous one in hidden fields */
  'vision.history.only-hidden-changed': 'Sono cambiati solo i campi nascosti',
  /** History reason: Edit with AI changed the tab's query as the user described, and ran it */
  'vision.history.reason.ai.edit': "Modificata con l'AI",
  /** History reason: AI rewrote the query so its result lists documents, and ran it */
  'vision.history.reason.ai.fit-document-list': "Aggiornata per l'elenco dei documenti con l'AI",
  /** History reason: Fix with AI in the Lint panel fixed the query's lint findings, and ran it */
  'vision.history.reason.ai.fix-lint': "Problemi di lint risolti con l'AI",
  /** History reason: Generate query wrote a query from the user's description, and ran it */
  'vision.history.reason.ai.generate': "Generata con l'AI",
  /** History reason: Improve query made the explanation's suggestions to the query, and ran it */
  'vision.history.reason.ai.improve': "Migliorata con l'AI in base alla spiegazione",
  /** History reason: a tab opened with a generated query fetched it */
  'vision.history.reason.generated': 'Query generata',
  /** History reason: a link to the tool named a query URL, which opened in a tab and ran */
  'vision.history.reason.link': 'Link aperto',
  /** History reason: a live event matched the query's sync tags */
  'vision.history.reason.live': 'Aggiornamento live',
  /** History reason: the live connection asked every client to refetch */
  'vision.history.reason.live-restart': 'Connessione live riavviata',
  /** History reason: a saved query was loaded into a tab that refetches automatically */
  'vision.history.reason.load': 'Query caricata',
  /** History reason: the fetch button was pressed */
  'vision.history.reason.manual': 'Pulsante di recupero',
  /** History reason: dataset, API version or perspective changed while refetching automatically */
  'vision.history.reason.options': 'Opzioni modificate',
  /** History reason: a query URL was pasted into the tab, which runs it */
  'vision.history.reason.paste': 'URL incollato',
  /** History reason: a tab that refetches automatically was opened again, or the studio reloaded */
  'vision.history.reason.resume': 'Recupero automatico ripreso',
  /** History reason: the keyboard shortcut was used */
  'vision.history.reason.shortcut': 'Scorciatoia da tastiera',
  /** A history entry whose result is the same as the previous result, for a changed request */
  'vision.history.same-result': 'Stesso risultato',
  /** Button showing the hidden fields in a history entry's changes */
  'vision.history.show-hidden': 'Mostrali',
  /** Next to a history entry's changes while the hidden fields are shown */
  'vision.history.showing-hidden':
    'Visualizzazione di {{fields}}, nascosti per impostazione predefinita',
  /** A history entry whose result, or the previous one, is too large to compare */
  'vision.history.too-large': 'Troppo grande per il confronto',
  /** A history entry whose result is the same as the previous result */
  'vision.history.unchanged': 'Nessuna modifica',
  /** Shown in the Lint panel while the query has no lint findings */
  'vision.lint.empty':
    "Nessun problema di lint. I problemi che il linter GROQ rileva nella query vengono elencati qui mentre digiti; selezionane uno per evidenziarlo nell'editor.",
  /** Button in the Lint panel that fixes the listed problems with Agent Actions */
  'vision.lint.fix': "Correggi con l'IA",
  /** Shown when the lint problems could not be fixed, above the reason */
  'vision.lint.fix.failed': 'Non è stato possibile correggere i problemi',
  /** Opens the last rejected fix, without running it, to finish by hand */
  'vision.lint.fix.open-anyway': "Apri l'ultimo tentativo",
  /** Shown while the fixed query is written */
  'vision.lint.fix.progress': 'Correzione della query in corso…',
  /** Button in the Lint panel when every listed problem has a suggestion, which it writes in place without Agent Actions */
  'vision.lint.fix.suggestions': 'Applica i suggerimenti',
  /** Where a lint finding sits in the query, shown under its message */
  'vision.lint.position': 'Riga {{line}}, colonna {{column}}',
  /** Where a lint finding caused by a param's value is: the param, and the item in it (`type`, `types[1]`) */
  'vision.lint.position-param': 'Parametri · {{param}}',
  /** Severity badge of a lint finding */
  'vision.lint.severity.error': 'Errore',
  /** Severity badge of a lint finding */
  'vision.lint.severity.hint': 'Suggerimento',
  /** Severity badge of a lint finding */
  'vision.lint.severity.info': 'Info',
  /** Severity badge of a lint finding */
  'vision.lint.severity.warning': 'Avviso',
  /** Lint action writing the type, field or operator a schema finding suggests */
  'vision.lint.use-suggestion': 'Usa {{suggestion}}',
  /** Button in the request column's action bar that refetches automatically */
  'vision.live.button': 'Recupero live',
  /** Tooltip of the Live button while automatic refetching is off */
  'vision.live.button.start': 'Recupera di nuovo ogni volta che i documenti nel risultato cambiano',
  /** Tooltip of the Stop live button, while the tab refetches automatically */
  'vision.live.button.stop':
    'Smetti di recuperare quando i documenti nel risultato cambiano. Il recupero manuale resta disponibile su richiesta, per i risultati che nessuna modifica ai documenti influenza, come now()',
  /** Error shown when the live connection breaks */
  'vision.live.error': 'Aggiornamenti live disconnessi: {{message}}',
  /** The Live fetch button while the tab refetches automatically, stopping it */
  'vision.live.stop': 'Interrompi live',
  /** Button in the Mutate panel adding a mutation to the list */
  'vision.mutate.add': 'Aggiungi mutazione',
  /** Adds a mutation creating a document, with the type of the result's first document */
  'vision.mutate.add.create': 'Crea un documento',
  /** Adds a mutation deleting a document, its ID to fill in */
  'vision.mutate.add.delete': 'Elimina un documento',
  /** Adds a mutation deleting the documents of the shown result */
  'vision.mutate.add.delete-result': 'Elimina i documenti nel risultato',
  /** Adds a mutation patching a document, its ID to fill in */
  'vision.mutate.add.patch': 'Applica una patch a un documento',
  /** Adds a mutation patching the documents of the shown result */
  'vision.mutate.add.patch-result': 'Applica una patch ai documenti nel risultato',
  /** Shown once the mutations were applied */
  'vision.mutate.applied':
    'Applicate a {{dataset}} nella transazione {{transactionId}}. Documenti modificati: {{count}}.',
  /** Button applying the mutations a dry run showed */
  'vision.mutate.apply': 'Applica a {{dataset}}',
  /** Heading of the error shown when applying the mutations failed */
  'vision.mutate.apply-failed': 'Le mutazioni non sono state applicate',
  /** Next to Apply while the mutations as they are have had no dry run */
  'vision.mutate.apply-needs-preview':
    'Applica invia ciò che una prova ha mostrato: eseguine prima una.',
  /** Option giving array items without a _key one */
  'vision.mutate.auto-keys': 'Aggiungi una _key agli elementi di array che ne sono privi',
  /** Under the option giving array items a _key */
  'vision.mutate.auto-keys.description':
    'Lo studio ne richiede una per ogni elemento di array per poterlo modificare.',
  /** Button showing a document's changes in the dry run */
  'vision.mutate.changes': 'Modifiche',
  /** Shown instead of a document's changes when they could not be loaded or rendered */
  'vision.mutate.changes-failed': 'Non è stato possibile mostrare le modifiche.',
  /** Button retrying to show a document's changes */
  'vision.mutate.changes-retry': 'Riprova',
  /** What the Mutate panel does */
  'vision.mutate.description':
    "Scrivi le mutazioni come le accetta la Mutations API, in un elenco: create, createOrReplace, createIfNotExists, delete e patch, per ID o tramite una query GROQ. Una prova (dry run) mostra cosa farebbero a ciascun documento senza modificare nulla; Applica poi le scrive nel dataset in un'unica transazione, con il tuo account.",
  /** What the API says went wrong with one of the mutations */
  'vision.mutate.failure-item': 'Mutazione {{index}}: {{message}}',
  /** Tooltip and accessible label of the button opening the generate mutations field */
  'vision.mutate.generate.button': 'Genera mutazioni',
  /** Explanation under the generate mutations field */
  'vision.mutate.generate.description':
    "Le Sanity Agent Actions scrivono le mutazioni a partire dalla tua descrizione, dai documenti nel risultato e dai loro tipi, e un dry run verifica ogni tentativo; ogni tentativo usa un credito AI. Sostituiscono le mutazioni qui presenti, che puoi recuperare con l'annullamento; nulla viene scritto finché non le applichi.",
  /** Shown when no mutations could be generated, above the reason */
  'vision.mutate.generate.failed': 'Non è stato possibile generare le mutazioni',
  /** Accessible label of the description field in the generate mutations bar */
  'vision.mutate.generate.label': 'Cosa devono fare le mutazioni?',
  /** Placeholder of the description field in the generate mutations bar */
  'vision.mutate.generate.placeholder': 'Cambia il titolo dei documenti nel risultato in foobar',
  /** Shown while the first attempt at the mutations is written */
  'vision.mutate.generate.progress': 'Scrittura delle mutazioni in corso…',
  /** Shown while an attempt the dry run turned down is retried */
  'vision.mutate.generate.progress-retry':
    'Correzione delle mutazioni (tentativo {{attempt}} di {{max}})…',
  /** Under the dry run: the fields the diffs leave out */
  'vision.mutate.hiding': 'Le modifiche omettono {{fields}}, come fa la cronologia.',
  /** Shown when the mutations are not valid JSON */
  'vision.mutate.invalid-json': 'Le mutazioni non sono JSON valido: {{message}}',
  /** Shown when a mutation does not name exactly one thing to do */
  'vision.mutate.invalid-mutation':
    'La mutazione {{index}} richiede esattamente una tra create, createOrReplace, createIfNotExists, delete o patch.',
  /** Label of the mutations editor */
  'vision.mutate.mutations': 'Mutazioni',
  /** The dry run touched no documents */
  'vision.mutate.no-documents': 'Le mutazioni non interessano alcun documento.',
  /** Shown when the JSON is not a list of mutations */
  'vision.mutate.not-a-list':
    'Scrivi un elenco di mutazioni, una singola mutazione o un corpo della richiesta con un elenco di mutazioni.',
  /** Under the dry run when it touched more documents than it compares */
  'vision.mutate.not-shown': 'Altri documenti interessati, non confrontati qui: {{count}}',
  /** A document the mutations create */
  'vision.mutate.operation.create': 'Crea',
  /** A document the mutations delete */
  'vision.mutate.operation.delete': 'Elimina',
  /** A document the mutations touch without changing its content */
  'vision.mutate.operation.none': 'Nessuna modifica',
  /** A document the mutations change */
  'vision.mutate.operation.update': 'Aggiorna',
  /** Button running the mutations as a dry run */
  'vision.mutate.preview': 'Dry run',
  /** Heading of the error shown when the dry run failed */
  'vision.mutate.preview-failed': 'Il dry run non è riuscito',
  /** Heading of the dry run's outcome */
  'vision.mutate.preview-heading': 'Dry run',
  /** Shown over a dry run made for other mutations, another dataset or other options */
  'vision.mutate.stale':
    'Le mutazioni, il dataset o le opzioni sono cambiati dopo questo dry run. Eseguilo di nuovo per applicarli.',
  /** How many documents the dry run changes and leaves as they are */
  'vision.mutate.summary': 'Modificati: {{changed}} · Non modificati: {{unchanged}}',
  /** In the Response panel: whether a cache answered the query */
  'vision.network.cache': 'Cache',
  /** The API CDN answered from its cache */
  'vision.network.cache.hit': 'Hit',
  /** Under the details of a CDN cache hit */
  'vision.network.cache.hit-explained':
    "La CDN ha risposto con una risposta già in cache, da una posizione vicina a te; la query non ha raggiunto l'API.",
  /** The API CDN answered with a response this session had not seen */
  'vision.network.cache.miss': 'Miss, per quanto questa sessione possa stabilire',
  /** The API answered, which caches nothing */
  'vision.network.cache.none': "Nessuna, l'API risponde a ogni richiesta con contenuti aggiornati",
  /** In the Response panel: the round trip, from sending the query to the end of the response */
  'vision.network.end-to-end-time': 'Tempo end-to-end',
  /** In the Response panel: the endpoint that answered */
  'vision.network.endpoint': 'Risposta fornita da',
  /** The live API answered */
  'vision.network.endpoint.api': 'API',
  /** The API CDN answered */
  'vision.network.endpoint.cdn': 'API CDN',
  /** In the Response panel: the time the query took on the server */
  'vision.network.execution-time': 'Tempo di esecuzione',
  /** In the Response panel: the HTTP method the query was sent with */
  'vision.network.method': 'Metodo',
  /** The query and its params went in the URL */
  'vision.network.method.get': "GET, con la query e i parametri nell'URL",
  /** The query and its params went in the request body */
  'vision.network.method.post': 'POST, con la query e i parametri come corpo JSON',
  /** Under the method of a POST request: why the query was not sent in the URL */
  'vision.network.method.post-explained':
    "La query e i parametri raggiungono {{size}} caratteri come parametri di ricerca; da {{limit}} in poi, @sanity/client li invia come corpo JSON, poiché l'API limita la lunghezza di un URL. Le opzioni restano nell'URL.",
  /** In the Response panel: the region the query ran in */
  'vision.network.region': 'Query eseguita in',
  /** The response did not say where the query ran */
  'vision.network.region.unknown': 'Non indicata',
  /**
   * In the Response panel: the round trip and the time on the server
   * @deprecated no longer in use
   */
  'vision.network.timing': 'Tempo',
  /** In the Response panel: the trace of the request, for Sanity support */
  'vision.network.trace': 'ID di traccia',
  /** Tooltip next to the endpoint in the Response panel while queries go to the API */
  'vision.network.use-cdn-hint':
    "Attiva Usa la CDN dell'API in Opzioni per inviare le query tramite la CDN.",
  /** Names the info button that shows how to send queries through the API CDN */
  'vision.network.use-cdn-hint.label': "Informazioni sulla CDN dell'API",
  /** Label of the browser's marker on the Response panel's globe, placed from its time zone */
  'vision.network.you': 'Tu',
  /** Heading of the API version list's dated versions, below its Today option */
  'vision.options.api-version.dated': 'Versioni con data',
  /** Under vX in the API version list */
  'vision.options.api-version.experimental': 'Sperimentale',
  /** Under v1 in the API version list */
  'vision.options.api-version.legacy': 'Obsoleta, non consigliata',
  /** Under the first option of the API version list, which is today's date */
  'vision.options.api-version.today': 'Oggi',
  /** Under the API version content variants need, in the API version list */
  'vision.options.api-version.variants': 'Necessaria per le varianti',
  /** The first and default option of the dataset, perspective and variant menus, which follows the workspace and navbar */
  'vision.options.auto': 'Automatico',
  /** What a picker's button shows while Auto is selected; the name is what Auto resolves to */
  'vision.options.auto.button': 'Automatico ({{name}})',
  /** Label of the Options field that holds the API CDN switch */
  'vision.options.caching-label': 'Cache',
  /** Under the dataset menu's Auto option: the workspace's dataset, which it follows */
  'vision.options.dataset.auto.subtitle': 'Dataset del workspace: {{dataset}}',
  /** Shown in the dataset menu when the search matches no dataset */
  'vision.options.dataset.no-matches': 'Nessun dataset corrispondente',
  /** Heading of the dataset menu's datasets no workspace of this project uses */
  'vision.options.dataset.other-datasets': 'Altri dataset',
  /** Placeholder of the search field at the top of the dataset menu */
  'vision.options.dataset.search-placeholder': 'Cerca dataset',
  /** Heading of the dataset menu's datasets the other workspaces of this project use */
  'vision.options.dataset.workspace-datasets': 'Dataset del workspace',
  /** Label for the "Include content source map" switch */
  'vision.options.include-source-map': 'Includi content source map',
  /** Description for the "Include content source map" switch, in its info tooltip */
  'vision.options.include-source-map.description':
    'Aggiunge resultSourceMap alla risposta, mostrato nella scheda Content Source Map.',
  /** Under the perspective menu's Auto option; the name is the navbar's perspective */
  'vision.options.perspective.auto.subtitle': 'Segue lo studio: {{name}}',
  /** Under the perspective menu's API default option while the API version does not parse */
  'vision.options.perspective.default.subtitle': "Quello predefinito della versione dell'API",
  /**
   * Under the perspective menu's API default option: the perspective the API applies to a query
   * without one, for the selected API version
   */
  'vision.options.perspective.default.subtitle-for-version':
    'Predefinito: {{perspective}} nella versione API {{apiVersion}}',
  /** Names the help button beside the perspective menu, which explains perspectives */
  'vision.options.perspective.help': 'Informazioni sulle perspective',
  /** Heading of the perspective menu's group of perspectives only Vision offers */
  'vision.options.perspective.more': 'Altre perspective',
  /** Shown in the perspective menu when the search matches no perspective */
  'vision.options.perspective.no-matches': 'Nessuna perspective corrispondente',
  /**
   * Notice in Options while the API version is too old for any perspective, so queries go out
   * without one. The perspective is named as the perspective select names it; the required
   * version is the first one that takes perspectives.
   */
  'vision.options.perspective.not-sent':
    'La perspective {{perspective}} non viene inviata: la versione API {{apiVersion}} non supporta le perspective, quindi le query vengono eseguite senza. Usa {{requiredApiVersion}} o successiva per applicarla.',
  /**
   * Notice in Options while the API version is too old for release perspectives (a pinned
   * release, scheduled drafts), so queries go out without a perspective. The required version is
   * the first one that takes releases in a perspective.
   */
  'vision.options.perspective.not-sent-release':
    'La perspective {{perspective}} non viene inviata: la versione API {{apiVersion}} non supporta le perspective delle release, quindi le query vengono eseguite senza. Usa {{requiredApiVersion}} o successiva per applicarla.',
  /** Under the perspective menu's raw option */
  'vision.options.perspective.raw.subtitle':
    'Ogni documento così come è archiviato, incluse bozze e versioni',
  /** Placeholder of the search field at the top of the perspective menu */
  'vision.options.perspective.search-placeholder': 'Cerca perspective',
  /** Label of the switch that sends queries to the API CDN */
  'vision.options.use-cdn': "Usa la CDN dell'API",
  /** Note in the API CDN switch's info tooltip while the studio signs in with a cookie */
  'vision.options.use-cdn.anonymous':
    "Questo studio ti autentica con un cookie, che la CDN dell'API non riceve mai: risponde come farebbe a un visitatore anonimo, con ciò che mostra un dataset pubblico.",
  /**
   * Why the API CDN is asked for but not used: the perspective is the one the perspective
   * select shows, such as "Global (drafts)"
   */
  'vision.options.use-cdn.blocked':
    "La CDN dell'API non serve bozze o release, quindi le query con la perspective {{perspective}} vanno all'API. Con published o raw usano la CDN.",
  /** Heading of the notice shown while the perspective keeps queries off the API CDN */
  'vision.options.use-cdn.blocked.title': "Le query vanno all'API, non alla CDN",
  /** Description of the API CDN switch, in its info tooltip */
  'vision.options.use-cdn.description':
    "Invia la query alla CDN dell'API, come useCdn: true in @sanity/client, con le perspective published e raw: bozze e release vanno sempre all'API. Le risposte vengono memorizzate nella cache per un massimo di un minuto; il pannello Risposta indica quando una proviene dalla cache.",
  /** The short line under the API CDN switch; the rest is in its tooltip */
  'vision.options.use-cdn.summary': 'Risposte in cache, per published e raw',
  /** Button in the API CDN notice switching the tab to the published perspective */
  'vision.options.use-cdn.use-published': 'Usa la perspective published',
  /** Label of the variant field */
  'vision.options.variant-label': 'Variante',
  /** Under the variant menu's Auto option; the name is the navbar's variant */
  'vision.options.variant.auto.subtitle': 'Segue lo studio: {{name}}',
  /** Under the variant menu's Auto option while the navbar has no variant selected */
  'vision.options.variant.auto.subtitle-none': 'Segue lo studio, che non ne ha selezionata nessuna',
  /** Variant option sending no variant */
  'vision.options.variant.none': 'Nessuna',
  /** Under the variant menu's None option */
  'vision.options.variant.none.subtitle': 'Query senza variante',
  /**
   * Accessible name of the chip in the request column's action bar while the tab queries another
   * dataset than the workspace; the chip shows a database icon and the dataset name
   */
  'vision.overrides.dataset.button': 'Dataset {{dataset}}',
  /** Tooltip of the dataset override chip */
  'vision.overrides.dataset.tooltip':
    'Il dataset {{dataset}} è diverso dal dataset del workspace {{workspaceDataset}}. Seleziona per modificarlo in Opzioni.',
  /**
   * Accessible name of the chip in the request column's action bar while the tab's perspective
   * differs from the navbar's; the chip shows the perspective menu's icon and the perspective name
   */
  'vision.overrides.perspective.button': 'Perspective {{perspective}}',
  /** Tooltip of the perspective override chip; both names as the perspective select shows them */
  'vision.overrides.perspective.tooltip':
    'La perspective {{perspective}} è diversa dalla perspective globale {{globalPerspective}}. Seleziona per modificarla in Opzioni.',
  /** Chip in the request column's action bar while the tab sends no variant but the navbar has one */
  'vision.overrides.variant.button': 'Nessuna variante',
  /** Tooltip of the variant override chip */
  'vision.overrides.variant.tooltip':
    'Le query non inviano alcuna variante, diversamente dalla variante globale {{variant}}. Seleziona per modificarla in Opzioni.',
  /** Accessible label for collapsing a bottom panel */
  'vision.panel.collapse': 'Comprimi pannello',
  /** Label of the Delta tab in the response panel, which tests the query in delta mode */
  'vision.panel.delta': 'Delta',
  /** Accessible label for expanding a bottom panel */
  'vision.panel.expand': 'Espandi pannello',
  /** Label of the "Explain" tab in the response panel: the query plan and an explanation */
  'vision.panel.explain': 'Explain',
  /** Label of the Functions tab in the request panel */
  'vision.panel.functions': 'Funzioni',
  /** Label of the "History" tab in the response panel */
  'vision.panel.history': 'Cronologia',
  /** Label of the "Lint" tab in the request panel, listing the query's lint findings */
  'vision.panel.lint': 'Lint',
  /** Label of the Lint tab when the query has findings. `count` is how many */
  'vision.panel.lint-count': 'Lint ({{count}})',
  /** Label of the Mutate tab in the response panel, which runs and applies mutations */
  'vision.panel.mutate': 'Mutate',
  /** Label of the "Options" panel in the request column */
  'vision.panel.options': 'Opzioni',
  /** Label of the "Response" tab in the response panel */
  'vision.panel.response': 'Risposta',
  /** Label of the "Content Source Map" tab in the response panel */
  'vision.panel.source-map': 'Content Source Map',
  /** Button adding an item to a list param in the params form */
  'vision.params-form.add-item': 'Aggiungi elemento',
  /** Placeholder of a params form field that takes any JSON value */
  'vision.params-form.any-placeholder':
    'Qualsiasi valore JSON; altro testo viene inviato come stringa',
  /** Accessible label of the button setting a param the query treats as optional to null */
  'vision.params-form.clear': 'Imposta ${{name}} su null',
  /** Accessible label of the info icon showing a params form field's type and usages */
  'vision.params-form.details': 'Informazioni su ${{name}}',
  /** Shown in the params form when the query uses no params */
  'vision.params-form.empty':
    'La query non usa parametri. Ogni $name al suo interno ottiene un campo qui.',
  /** Shown in the params form while the params JSON cannot be parsed */
  'vision.params-form.invalid-json':
    'I parametri non sono JSON valido. Correggili nella vista JSON per modificarli qui.',
  /** A boolean param's value is not true or false; it is sent anyway */
  'vision.params-form.invalid.boolean': 'Non è true o false; inviato come {{value}}',
  /** A document type param's value is not a document type of the workspace; it is sent anyway */
  'vision.params-form.invalid.document-type':
    'Non è un tipo di documento in questo workspace; inviato comunque',
  /** A whole number param (a slice bound, a count, a field of whole numbers) holds a fraction */
  'vision.params-form.invalid.integer': 'Non è un numero intero; inviato comunque',
  /** A list param's value is not a list; it is sent anyway */
  'vision.params-form.invalid.list': 'Non è una lista; inviato come {{value}}',
  /** A number param's value is above the largest value the query or the schema takes */
  'vision.params-form.invalid.max': 'Maggiore di {{max}}; inviato comunque',
  /** A number param's value is below the smallest value the query or the schema takes */
  'vision.params-form.invalid.min': 'Minore di {{min}}; inviato comunque',
  /** A number param's value is not a number; it is sent anyway */
  'vision.params-form.invalid.number': 'Non è un numero; inviato come testo',
  /** A param's value is not one of the values the schema allows; it is sent anyway */
  'vision.params-form.invalid.option': 'Non è uno dei valori noti; inviato comunque',
  /** A text param's value is not text; it is sent anyway */
  'vision.params-form.invalid.string': 'Non è testo; inviato come {{value}}',
  /** Accessible label of an item input of a list param in the params form */
  'vision.params-form.item-label': '${{name}}, elemento {{index}}',
  /** Placeholder of an item input of a list param in the params form */
  'vision.params-form.item-placeholder': 'Elemento',
  /**
   * Shown under a list param in the Form view when it has more items than the form renders.
   * Switch to the JSON view to edit the rest.
   */
  'vision.params-form.list-truncated':
    'Vengono mostrati i primi {{shown}} di {{count}} elementi. Passa a JSON per modificare gli altri.',
  /** Shown in the params form when the workspace schema could not be read */
  'vision.params-form.no-schema':
    'I tipi derivano solo dalla query: non è stato possibile leggere lo schema del workspace.',
  /** Shown in the params form while the params JSON is valid but not an object, such as a list; fields would replace it */
  'vision.params-form.not-an-object':
    'I parametri non sono un oggetto JSON, quindi vengono inviati come {}. Modificali in un oggetto nella vista JSON per modificarli qui.',
  /** Placeholder of a params form field without a value, and the state of an unset boolean */
  'vision.params-form.not-set': 'Non impostato',
  /** Placeholder of a params form field whose param is null; typing sends text instead */
  'vision.params-form.null': 'null',
  /** Accessible label of the preview of an object param, which opens a dialog to edit its keys */
  'vision.params-form.object.edit': 'Modifica {{name}}',
  /** In the dialog of an object param whose keys are neither read by the query nor set */
  'vision.params-form.object.empty':
    'La query non legge nessuna chiave di questo parametro. Usa il JSON dei parametri per aggiungerne.',
  /** Button removing a param the query does not use from the params */
  'vision.params-form.remove': 'Rimuovi',
  /** Button removing every param the query does not use from the params */
  'vision.params-form.remove-all': 'Rimuovi tutti',
  /** Accessible label of the button removing an item from a list param */
  'vision.params-form.remove-item': 'Rimuovi elemento',
  /** Tooltip of the alert icon of a params form field whose param has no value */
  'vision.params-form.required': 'La query non riesce finché questo parametro non ha un valore',
  /** Shown in the params form when the query does not parse */
  'vision.params-form.syntax-error':
    'La query non può essere analizzata, quindi i suoi parametri sono elencati senza tipi.',
  /** In the details tooltip of a params form field: the type of value the query expects */
  'vision.params-form.type-detail': 'tipo: {{type}}',
  /** Type hint of a params form field: any JSON value */
  'vision.params-form.type.any': 'qualsiasi valore JSON',
  /** Type hint of a params form field: true or false */
  'vision.params-form.type.boolean': 'vero o falso',
  /** Type hint of a params form field: an ISO 8601 date and time */
  'vision.params-form.type.datetime': 'data e ora (ISO 8601)',
  /** Type hint of a params form field: a document ID */
  'vision.params-form.type.document-id': 'ID documento',
  /** Type hint of a params form field: one of the workspace's document types */
  'vision.params-form.type.document-type': 'tipo di documento',
  /** Type hint of a params form field: a whole number */
  'vision.params-form.type.integer': 'numero intero',
  /** Type hint of a params form field: a list of values */
  'vision.params-form.type.list': 'elenco, ognuno {{type}}',
  /** Type hint of a params form field: a number with a largest value */
  'vision.params-form.type.max': '{{type}}, al massimo {{max}}',
  /** Type hint of a params form field: a number with a smallest value */
  'vision.params-form.type.min': '{{type}}, almeno {{min}}',
  /** Type hint of a params form field: a number */
  'vision.params-form.type.number': 'numero',
  /** Type hint of a params form field: an object whose keys the query reads */
  'vision.params-form.type.object': 'oggetto',
  /** Type hint of a params form field: one of the values the schema allows */
  'vision.params-form.type.options': '{{type}}, uno di {{count}} valori',
  /** Type hint of a params form field: a number between a smallest and a largest value */
  'vision.params-form.type.range': '{{type}}, da {{min}} a {{max}}',
  /** Type hint of a params form field: text */
  'vision.params-form.type.string': 'testo',
  /** Accessible label of the info icon by the unused params heading, about where types come from */
  'vision.params-form.types-details': 'Informazioni sui tipi di parametro',
  /** Heading of the params the query does not use, listed in the params form */
  'vision.params-form.unused': 'Non usati dalla query',
  /** Before the expressions that use a param, in the params form */
  'vision.params-form.used-in': 'Usato in',
  /** Accessible label of the `…` menu next to the params view tabs */
  'vision.params.actions': 'Azioni sui parametri',
  /** Accessible label of the button next to the params view tabs that copies the params */
  'vision.params.copy': 'Copia parametri',
  /** Accessible name of the params JSON editor */
  'vision.params.editor': 'Parametri della query, JSON',
  /** Menu item in the params `…` menu exporting TypeScript types for the params */
  'vision.params.export-typescript': 'Esporta TypeScript…',
  /** Tooltip of the params export menu items when the query uses no params */
  'vision.params.export-unavailable': 'La query non usa parametri per cui esportare i tipi',
  /** Menu item in the params `…` menu exporting a Zod schema for the params */
  'vision.params.export-zod': 'Esporta Zod…',
  /** Note at the top of the dialog exporting types for the params */
  'vision.params.export.source':
    'Dedotto da come la query usa ogni parametro, rispetto allo schema del workspace, nello stesso modo in cui il modulo dei parametri li tipizza.',
  /** Shown in the params export dialog when the workspace schema could not be read */
  'vision.params.export.source-no-schema':
    'Dedotto da come la query usa ogni parametro. Non è stato possibile leggere lo schema del workspace, quindi i parametri confrontati con i campi sono tipizzati solo in base a quanto indica la query.',
  /** Caution in the params export dialog when the query does not parse */
  'vision.params.export.syntax-error':
    'La query non è analizzabile, quindi i suoi parametri sono tipizzati come unknown finché non lo diventa.',
  /** Title of the dialog exporting TypeScript types for the params */
  'vision.params.export.title-typescript': 'Esporta i parametri come TypeScript',
  /** Title of the dialog exporting a Zod schema for the params */
  'vision.params.export.title-zod': 'Esporta i parametri come Zod',
  /** Accessible label of the button next to the params view menu that reformats the params JSON */
  'vision.params.format': 'Formatta parametri',
  /** Accessible label of the params view dropdown, with the view it shows such as JSON */
  'vision.params.view.button': 'Modifica i parametri come: {{view}}',
  /** Menu item editing the params as a form inferred from the query */
  'vision.params.view.form': 'Modulo',
  /** Menu item editing the params as JSON */
  'vision.params.view.json': 'JSON',
  /** Accessible label of the menu switching how the params are edited */
  'vision.params.view.label': 'Modifica i parametri come',
  /** Toast shown after a query URL was pasted and loaded into the tab */
  'vision.paste.parsed': "Query caricata dall'URL incollato",
  /** Toast shown after a curl command for a query was pasted and loaded into the tab */
  'vision.paste.parsed-curl': 'Query caricata dal comando cURL incollato',
  /** Toast shown when a pasted URL used a content variant the tab does not send */
  'vision.paste.unavailable-variant':
    'L\'URL incollato usava la variante "{{variant}}"; selezionala nella barra di navigazione per eseguire la query con essa.',
  /** Toast shown when the dataset of a pasted URL is not available here */
  'vision.paste.unknown-dataset':
    'Il dataset "{{dataset}}" nell\'URL incollato non è disponibile qui, viene mantenuto quello attuale.',
  /** Toast shown when the perspective of a pasted URL cannot be used */
  'vision.paste.unsupported-perspective':
    "Il perspective nell'URL incollato non è supportato qui, quindi viene mantenuto quello attuale.",
  /** Toast shown when a pasted URL used a content variant, but this workspace has variants switched off */
  'vision.paste.variants-disabled':
    'L\'URL incollato usava la variante "{{variant}}"; in questo workspace le varianti sono disattivate, quindi la query viene eseguita senza di essa.',
  /** Accessible label for the query actions menu */
  'vision.query.actions': 'Azioni della query',
  /** Tooltip when automatic refetching is not available for the API version */
  'vision.query.auto-refetch.unsupported':
    'Il recupero automatico richiede la versione API v2021-03-25 o successiva.',
  /** Accessible label of the button in the query editor's corner that copies the query */
  'vision.query.copy': 'Copia query',
  /** Accessible name of the query editor */
  'vision.query.editor': 'Query GROQ',
  /** Menu item opening the export query dialog */
  'vision.query.export': 'Esporta query…',
  /** Accessible label of the button in the query editor's corner that reformats the query */
  'vision.query.format': 'Formatta query',
  /** Toast shown when the query could not be reformatted */
  'vision.query.prettify.failed': 'Impossibile formattare la query',
  /** The Fetch button while a fetch is running, stopping it; paired with Stop live */
  'vision.query.stop': 'Interrompi',
  /** Tooltip and accessible label of the Stop button, which stops the running fetch only */
  'vision.query.stop.description': 'Interrompi il recupero',
  /**
   * Button next to Fetch in the classic tool that switches to the redesigned one
   * @deprecated no longer in use
   */
  'vision.redesign.try': 'Prova il nuovo design',
  /**
   * Tooltip of the button next to Fetch in the classic tool that switches to the redesign
   * @deprecated no longer in use
   */
  'vision.redesign.try.description':
    'Passa al Vision riprogettato, in beta. Puoi tornare indietro in qualsiasi momento dalla sua barra laterale.',
  /** Empty state of the response panel before anything was fetched */
  'vision.response.empty': 'Ancora nulla recuperato',
  /** Label for the payload size in the response tab */
  'vision.response.payload-size': 'Dimensione del payload',
  /** Label for the sync tags in the response tab */
  'vision.response.sync-tags': 'Sync tag',
  /** Shown when the response carried no sync tags */
  'vision.response.sync-tags.none': 'Nessun sync tag nella risposta',
  /** Tooltip of a sync tag that stands for the whole of another dataset, read through a cross-dataset reference */
  'vision.response.sync-tags.other-dataset':
    "Questo tag copre l'intero dataset “{{dataset}}”, letto tramite un riferimento tra dataset. Con Sanity Live o il live fetch, qualsiasi modifica in quel dataset attiva un nuovo recupero.",
  /** Under the sync tags when some of them stand for nothing the lookup could find */
  'vision.response.sync-tags.partly-resolved':
    'Impossibile risolvere {{count}} sync tag su {{total}}: vengono mostrati così come sono arrivati.',
  /** Under the sync tags when looking up what they stand for failed */
  'vision.response.sync-tags.resolve-failed': 'Impossibile risolvere i sync tag: {{message}}',
  /** Under the sync tags while the lookup of what they stand for is running */
  'vision.response.sync-tags.resolving': 'Risoluzione dei sync tag in corso…',
  /** Tooltip of the Sync tags label while it shows what the tags stand for */
  'vision.response.sync-tags.show-raw': 'Mostra i sync tag così come sono arrivati',
  /** Tooltip of the Sync tags label while it shows the tags as they came */
  'vision.response.sync-tags.show-resolved': 'Mostra cosa rappresentano i sync tag',
  /** Tooltip of a sync tag the lookup could not resolve */
  'vision.response.sync-tags.unresolved':
    'Non risolto: nessun tipo, slug, documento o dataset confrontato o letto dalla query ha risposto con questo tag entro i {{budget}} tentativi della ricerca.',
  /** Tooltip of the sync tag that stands for the whole dataset, the `*` or `ALL` tag */
  'vision.response.sync-tags.wildcard':
    "Questo tag copre l'intero dataset. Con Sanity Live o il live fetch, qualsiasi modifica nel dataset attiva un nuovo recupero.",
  /** Under the query URL when the request went out as a POST body rather than that URL */
  'vision.response.url.sent-as-post':
    'Inviata come corpo POST: la query e i parametri sono troppo lunghi per un URL, quindi @sanity/client li ha inviati come JSON. Incollando questo URL in Vision la query viene comunque caricata.',
  /** Toast shown after the whole result was copied from the result tree or graph */
  'vision.result.copied': 'Risultato copiato negli appunti',
  /** Toast shown after a value in the result was copied, with its path such as [0].author.name */
  'vision.result.copied-value': 'Copiato {{path}}',
  /**
   * Button in the result's action bar copying the result as JSON
   * @deprecated no longer in use
   */
  'vision.result.copy': 'Copia risultato',
  /** Button next to each property in the result tree, copying its value */
  'vision.result.copy-value': 'Copia valore',
  /** Toast confirming the document list copied a document's ID */
  'vision.result.documents.copied-id': 'Copiato {{id}}',
  /** Button on a row of the document list copying the document's ID */
  'vision.result.documents.copy-id': 'Copia ID',
  /** Empty state of a document list whose result lists no documents */
  'vision.result.documents.empty': 'Il risultato non contiene documenti',
  /** Button in the document list that has Agent Actions change the query for the list to show it */
  'vision.result.documents.fit': "Aggiorna la query con l'IA",
  /** Shown beside the button over a list whose rows lack attributes the list shows, which it names */
  'vision.result.documents.fit.description':
    'Queste righe non hanno {{fields}}. Agent Actions può aggiungerli alla query, mantenendone il filtro e i commenti; ogni tentativo usa un credito IA.',
  /** Shown under the expected shape when the result is not a document list */
  'vision.result.documents.fit.description-invalid':
    'Agent Actions può modificare la query per elencare i documenti, mantenendone il filtro e i commenti; ogni tentativo usa un credito IA.',
  /** Shown when the query could not be changed for the document list, above the reason */
  'vision.result.documents.fit.failed': 'Non è stato possibile aggiornare la query',
  /** Shown while the first attempt at the query for the document list is written */
  'vision.result.documents.fit.progress': "Aggiornamento della query per l'elenco in corso…",
  /** Shown when some items of the result have no _id, with how many and how many items there are */
  'vision.result.documents.invalid.missing-id':
    'Elementi senza _id: {{count}} su {{total}}, quindi Documents non può elencarli. _id è obbligatorio. _type, title, subtitle e media sono facoltativi. Struttura prevista:',
  /** Shown when the result is not an array, so Documents cannot list it */
  'vision.result.documents.invalid.not-array':
    'Questo risultato non è un array, quindi Documents non può elencarlo. _id è obbligatorio. _type, title, subtitle e media sono facoltativi. Struttura prevista:',
  /** Button on a row of the document list opening the document in a new browser tab */
  'vision.result.documents.open-new-tab': 'Apri in una nuova scheda',
  /** Tooltip and accessible label of the button after an `_id` or `_ref` in the result tree, opening that document */
  'vision.result.edit-document': 'Modifica documento',
  /** Accessible name of the read-only editor showing the result as JSON */
  'vision.result.editor': 'Risultato, JSON',
  /** Empty state of the result view */
  'vision.result.empty': 'Esegui la query per vederne qui il risultato',
  /** Menu item saving the result as a CSV file */
  'vision.result.export-csv': 'Salva come CSV…',
  /** Menu item saving the result as a JSON file */
  'vision.result.export-json': 'Salva come JSON…',
  /** Menu item opening the TypeScript export dialog */
  'vision.result.export-typescript': 'Esporta TypeScript…',
  /** Menu item opening the Zod export dialog */
  'vision.result.export-zod': 'Esporta Zod…',
  /** Button on a graph node hiding the objects and arrays it holds */
  'vision.result.graph.collapse': 'Nascondi il contenuto',
  /** Button on a collapsed graph node showing the objects and arrays it holds again */
  'vision.result.graph.expand': 'Mostra il contenuto: {{count}} tra oggetti e array',
  /** Button fitting the whole graph in view */
  'vision.result.graph.fit': 'Adatta alla vista',
  /** Accessible label of the graph, saying how to move around in it */
  'vision.result.graph.label':
    'Grafo del risultato: trascina per spostarti, scorri per ingrandire; con il focus, le frecce spostano, + e - ingrandiscono o riducono, 0 adatta alla vista',
  /** Ends the note on a graph that leaves part of this result out */
  'vision.result.graph.left-out-hint': 'Le viste ad albero e JSON mostrano tutto.',
  /** The last row of a graph node with more entries than it lists */
  'vision.result.graph.more': '… altre {{count}}',
  /** Note on a graph of a result with more objects and arrays than it draws */
  'vision.result.graph.node-limit': 'Vengono disegnati solo i primi {{nodes}} oggetti e array.',
  /**
   * Note on a graph whose objects or arrays have more entries than it lists; the nodes are the
   * ones in this result, each with its number of entries
   */
  'vision.result.graph.partial': 'Vengono elencate solo le prime {{rows}} voci per {{nodes}}.',
  /** After the objects and arrays the note names, how many more list only their first entries */
  'vision.result.graph.partial.more': 'e altri {{count}}',
  /** An object or array in the note, with how many entries it has (always more than listed) */
  'vision.result.graph.partial.node': '{{name}} ({{entries}} voci)',
  /** Title of the graph node of the result itself */
  'vision.result.graph.root': 'risultato',
  /** Button zooming into the graph */
  'vision.result.graph.zoom-in': 'Ingrandisci',
  /** Button zooming out of the graph */
  'vision.result.graph.zoom-out': 'Riduci',
  /** Tooltip and accessible label of the result header's menu of export and save options */
  'vision.result.more-actions': 'Altre azioni',
  /** Accessible label of the result view dropdown, with the view it shows such as JSON */
  'vision.result.view.button': 'Vista del risultato: {{view}}',
  /** View listing a result shaped `*[]{_id, _type, title?, subtitle?, media?}` as document previews */
  'vision.result.view.documents': 'Documenti',
  /** View showing the result as a graph of its objects and arrays */
  'vision.result.view.graph': 'Grafo',
  /** View showing the result as indented JSON text, to select and copy from */
  'vision.result.view.json': 'JSON',
  /** Accessible label of the menu that switches how the result shows */
  'vision.result.view.label': 'Vista del risultato',
  /** View showing the result as a tree to browse */
  'vision.result.view.tree': 'Albero',
  /** Empty state of the Shared tabs and Restore tabs drawers when the search matches nothing */
  'vision.saved.empty-search': 'Nessuna scheda corrisponde alla tua ricerca',
  /** Toast shown when a shared link names an API version that does not exist */
  'vision.saved.link-invalid-api-version':
    'Impossibile aprire questo link condiviso: "{{apiVersion}}" non è una versione API valida.',
  /** Toast shown when a shared link has a parameter whose value is not valid JSON */
  'vision.saved.link-invalid-params':
    'Impossibile aprire questo link condiviso: il valore del parametro "{{param}}" non è un JSON valido.',
  /** Toast shown when a shared link carries no query */
  'vision.saved.link-missing-query':
    'Impossibile aprire questo link condiviso: non contiene alcuna query.',
  /** Toast shown when a shared link is not the URL of a Content Lake query */
  'vision.saved.link-not-a-query-url':
    "Impossibile aprire questo link condiviso: non è l'URL di una query.",
  /** Menu item loading a shared tab into the active tab */
  'vision.saved.load-in-current-tab': 'Carica nella scheda corrente',
  /** Menu item opening a shared tab in a new tab */
  'vision.saved.open-in-new-tab': 'Apri in una nuova scheda',
  /** Toast shown when saved queries were opened as tabs, which happens once in each browser */
  'vision.saved.opened-as-tabs': 'Query salvate aperte come schede: {{count}}',
  /** Menu item renaming a shared tab */
  'vision.saved.rename': 'Rinomina',
  /** Toast shown when an opened shared tab used a content variant the tab does not send */
  'vision.saved.unavailable-variant':
    'Questa scheda condivisa usava la variante "{{variant}}"; selezionala nella barra di navigazione per eseguire la query con essa.',
  /** Toast shown when an opened shared tab names a dataset that is not available here */
  'vision.saved.unknown-dataset':
    'Il dataset "{{dataset}}" di questa scheda condivisa non è disponibile qui; viene mantenuto quello corrente.',
  /** Toast shown when an opened shared tab used a content variant, but this workspace has variants switched off */
  'vision.saved.variants-disabled':
    'Questa scheda condivisa usava la variante "{{variant}}"; in questo workspace le varianti sono disattivate, quindi la query viene eseguita senza di essa.',
  /** Completion detail of a document type name without a title, in `_type == "…"` */
  'vision.schema.editor.document-type': 'Tipo di documento',
  /** Under a field's type in its completion info and hover: the schema types that declare it */
  'vision.schema.editor.field-of': 'Campo di {{types}}',
  /** Link at the end of an operator's hover documentation in the query editor */
  'vision.schema.editor.operator-reference': 'Riferimento degli operatori GROQ',
  /** Under a param's type in its hover, when the params give it no value yet */
  'vision.schema.editor.param-not-set':
    'Ancora nessun valore nei parametri; atteso in base a come lo usa la query',
  /** Under a param's type in its hover: the type is its value in the params */
  'vision.schema.editor.param-value': 'Il suo valore nei parametri',
  /** Completion detail of the fields every document or reference has (`_id`, `_ref`) */
  'vision.schema.editor.system-field': 'Campo di sistema',
  /** Explains the settings that switch Vision's AI features off */
  'vision.settings.ai.description':
    'Queste funzionalità scrivono con Sanity Agent Actions e usano i crediti AI della tua organizzazione. Disattiva quelle che non vuoi; la scelta viene salvata in questo browser.',
  /** Switch in the settings for editing queries with Agent Actions */
  'vision.settings.ai.edit-query': 'Modifica query',
  /** Description of the switch for editing queries with Agent Actions */
  'vision.settings.ai.edit-query.description': 'Edit modifica la query come la descrivi.',
  /** Switch in the settings that turns every AI feature on or off */
  'vision.settings.ai.enabled': 'Usa le funzionalità AI',
  /** Switch in the settings for explaining queries with Agent Actions */
  'vision.settings.ai.explain-query': 'Spiega query',
  /** Description of the switch for explaining queries with Agent Actions */
  'vision.settings.ai.explain-query.description':
    'Explain this to me nel pannello Explain. Il piano della query resta disponibile.',
  /** Switch in the settings for fixing lint problems with Agent Actions */
  'vision.settings.ai.fix-lint': 'Correggi i problemi di lint',
  /** Description of the switch for fixing lint problems with Agent Actions */
  'vision.settings.ai.fix-lint.description':
    'Fix with AI nel pannello Lint corregge i problemi trovati dal linter.',
  /** Switch in the settings for generating mutations with Agent Actions */
  'vision.settings.ai.generate-mutations': 'Genera mutazioni',
  /** Description of the switch for generating mutations with Agent Actions */
  'vision.settings.ai.generate-mutations.description':
    'Generate nel pannello Mutate scrive mutazioni a partire da una descrizione.',
  /** Switch in the settings for generating queries with Agent Actions */
  'vision.settings.ai.generate-query': 'Genera query',
  /** Description of the switch for generating queries with Agent Actions */
  'vision.settings.ai.generate-query.description':
    'Generate scrive la query a partire da una descrizione.',
  /** Title of the settings that switch Vision's AI features off */
  'vision.settings.ai.title': 'Funzionalità AI',
  /** Button in the settings dialog that clears the stored state */
  'vision.settings.clear-storage': "Svuota l'archiviazione",
  /** Confirmation button for clearing the storage */
  'vision.settings.clear-storage.confirm': "Sì, svuota l'archiviazione",
  /** Explanation of what clearing the storage does */
  'vision.settings.clear-storage.description':
    'Elimina la libreria di funzioni e le schede chiuse, e reimposta le schede aperte e questi valori predefiniti in questo browser. Le schede condivise vengono mantenute.',
  /** Toast shown after the storage was cleared */
  'vision.settings.clear-storage.success': 'Archiviazione svuotata',
  /** Explanation at the top of the settings dialog */
  'vision.settings.description':
    'Valori predefiniti per le nuove schede. Le schede aperte mantengono le proprie opzioni.',
  /** Switch in the settings that reformats a prettified query when the query editor is resized */
  'vision.settings.editor.auto-format-on-resize':
    'Formatta automaticamente GROQ al ridimensionamento',
  /** Description of the switch that reformats a prettified query when the query editor is resized */
  'vision.settings.editor.auto-format-on-resize.description':
    "Quando l'editor di query diventa più largo o più stretto, una query impaginata con Prettify viene impaginata di nuovo per la nuova larghezza. Le query formattate da te restano invariate.",
  /** Title of the settings section about the query editor */
  'vision.settings.editor.title': 'Editor di query',
  /** Explains the settings that pick the snippets of the Export query dialog and their order */
  'vision.settings.export-snippets.description':
    'Gli snippet offerti dalla finestra Esporta query, come schede in questo ordine. Disattiva quelli che non usi; la scelta viene salvata in questo browser.',
  /** Accessible label of the button that moves an export snippet one tab later */
  'vision.settings.export-snippets.move-down': 'Sposta {{snippet}} in basso',
  /** Accessible label of the button that moves an export snippet one tab earlier */
  'vision.settings.export-snippets.move-up': 'Sposta {{snippet}} in alto',
  /** Button that shows every export snippet again, in the default order */
  'vision.settings.export-snippets.reset': 'Ripristina i valori predefiniti',
  /** Title of the settings that pick the snippets of the Export query dialog */
  'vision.settings.export-snippets.title': 'Esporta snippet',
  /** Explains the setting listing the fields left out of History diffs */
  'vision.settings.history-diff.description':
    'Un percorso di campo per riga. Un percorso corrisponde a qualsiasi profondità di un risultato, quindi _rev nasconde la revisione di ogni documento al suo interno. Ogni diff può comunque mostrarli.',
  /** Button restoring the default fields left out of History diffs */
  'vision.settings.history-diff.reset': 'Ripristina i valori predefiniti',
  /** Label of the setting listing the fields left out of History diffs */
  'vision.settings.history-diff.title': 'Campi nascosti nei diff della cronologia',
  /** Switch in the settings that lets the Sync tags row show what each tag stands for */
  'vision.settings.response.resolve-sync-tags': 'Risolvi i sync tag',
  /** Description of the switch that lets the Sync tags row show what each tag stands for */
  'vision.settings.response.resolve-sync-tags.description':
    'Mostra i documenti a cui corrisponde ogni sync tag nel pannello Risposta: ogni documento, un tipo, un id o uno slug. Fai clic su Sync tag per passare ai tag originali. Trovare i documenti invia alcune query aggiuntive al dataset da cui proviene la risposta.',
  /** Title of the settings section about the Response panel */
  'vision.settings.response.title': 'Pannello Risposta',
  /** Switch in the settings that turns the Content Source Map features on */
  'vision.settings.source-map.enabled': 'Funzionalità Content Source Map',
  /** Description of the switch in the settings that turns the Content Source Map features on */
  'vision.settings.source-map.enabled.description':
    'Mostra l\'opzione "Includi content source map" e la scheda Content Source Map. Quando è disattivato, le query e gli snippet di Esporta query non richiedono mai una source map.',
  /** Label of the setting picking the `resultSourceMap` value queries send */
  'vision.settings.source-map.format': 'Formato della source map',
  /** Option of the content source map format setting: `resultSourceMap: true` */
  'vision.settings.source-map.format.default': 'Standard (true)',
  /** Description of the setting picking the `resultSourceMap` value queries send */
  'vision.settings.source-map.format.description':
    'Il valore resultSourceMap inviato ogni volta che una query richiede una source map: con "Includi content source map" attivo, da Recupera source map e negli snippet di Esporta query.',
  /** Option of the content source map format setting: `resultSourceMap: 'withKeyArraySelector'` */
  'vision.settings.source-map.format.with-key-array-selector':
    "Elementi dell'array per _key (withKeyArraySelector)",
  /** Title of the settings section about Content Source Maps */
  'vision.settings.source-map.title': 'Content Source Map',
  /** Title of the settings dialog */
  'vision.settings.title': 'Impostazioni',
  /** Empty state of the shared tabs panel */
  'vision.shared.empty':
    'Nessuna scheda condivisa per ora. Per condividerne una con tutti gli utenti di questo dataset, usa Condividi scheda nel menu Altre azioni sopra la sua query.',
  /** Shortcut description: close dialogs and menus */
  'vision.shortcuts.close': 'Chiudi finestre e menu',
  /** Shortcut description: close the query tab that is showing */
  'vision.shortcuts.close-tab': 'Chiudi la scheda corrente',
  /** Shortcut that lists the functions matching the name being typed in the query editor */
  'vision.shortcuts.complete': 'Completa il nome di una funzione',
  /** Shortcut description: copy the query, or the params while they have focus */
  'vision.shortcuts.copy-query': 'Copia la query, o i parametri quando hanno il focus',
  /** Shortcut that turns the selected projection, or the one around the cursor, into a custom function */
  'vision.shortcuts.extract-function': 'Estrai la proiezione al cursore in una funzione',
  /** Shortcut description: run the query */
  'vision.shortcuts.fetch': 'Esegui la query',
  /**
   * Note under the editor shortcuts in the keyboard shortcuts dialog. Tab indents inside the code
   * editors, so the keyboard needs another way out of them
   */
  'vision.shortcuts.leave-editor':
    "Tab inserisce un rientro all'interno di un editor. Per uscirne con la tastiera, premi Esc, poi Tab o Maiusc+Tab entro due secondi.",
  /** Shortcut description: open a new query tab */
  'vision.shortcuts.new-tab': 'Apri una nuova scheda',
  /** Shortcut description: move the cursor to the next lint finding in the query editor */
  'vision.shortcuts.next-finding': 'Vai al prossimo problema di lint',
  /** Shortcut description: show the query tab after the current one, the first after the last */
  'vision.shortcuts.next-tab': 'Vai alla scheda successiva',
  /** Shortcut description: reformat the query, or the params JSON while it has focus */
  'vision.shortcuts.prettify': 'Formatta la query, o il JSON dei parametri quando ha il focus',
  /** Shortcut description: show the query tab before the current one, the last before the first */
  'vision.shortcuts.previous-tab': 'Vai alla scheda precedente',
  /**
   * Note under the tab shortcuts in the keyboard shortcuts dialog. Browsers keep VS Code's keys
   * for their own tabs, except in an app window, which has none; `keys` lists them, eg "⌘+N, ⌘+W"
   */
  'vision.shortcuts.tabs-app-window':
    'I tasti di VS Code per le schede funzionano anche in una finestra di app installata: {{keys}}',
  /** Title of the keyboard shortcuts dialog */
  'vision.shortcuts.title': 'Scorciatoie da tastiera',
  /** Sidebar item and drawer title for the tabs closed in the last 30 days, which can be reopened */
  'vision.sidebar.closed-tabs': 'Ripristina schede',
  /** Sidebar toggle: show icons only */
  'vision.sidebar.collapse': 'Comprimi barra laterale',
  /** Sidebar toggle: show labels next to the icons */
  'vision.sidebar.expand': 'Espandi barra laterale',
  /** Accessible label for the sidebar navigation */
  'vision.sidebar.label': 'Barra laterale di Vision',
  /** Sidebar item opening the settings dialog */
  'vision.sidebar.settings': 'Impostazioni',
  /** Sidebar item and drawer title for shared tabs, the tabs stored as shared queries */
  'vision.sidebar.shared-queries': 'Schede condivise',
  /** Sidebar item opening the keyboard shortcuts dialog */
  'vision.sidebar.shortcuts': 'Scorciatoie da tastiera',
  /** Accessible name of the read-only editor showing the content source map as JSON */
  'vision.source-map.editor': 'Content source map, JSON',
  /** Empty state of the content source map panel */
  'vision.source-map.empty': 'Questa risposta non contiene una content source map.',
  /** Empty state of the content source map panel after "Fetch source map" came back without one */
  'vision.source-map.empty-after-fetch': 'La query è tornata senza una content source map.',
  /** Button in the content source map panel that runs the query once with a source map */
  'vision.source-map.fetch': 'Recupera source map',
  /** Explains the "Fetch source map" button */
  'vision.source-map.fetch.description':
    'Esegue la query una volta con una source map, solo per questa scheda. Il risultato e le tue opzioni restano invariati.',
  /** Shown when "Fetch source map" failed; `message` is the error */
  'vision.source-map.fetch.error': 'Impossibile recuperare la source map: {{message}}',
  /** Explains the "Include content source map" option, next to the button that shows it */
  'vision.source-map.include-hint':
    'Per ottenere una source map a ogni esecuzione, attiva "Include content source map" in Opzioni. Anche gli snippet di Esporta query ne richiederanno una.',
  /** Beside the content source map's view menu, when the map came from "Fetch source map" */
  'vision.source-map.one-off': 'Recuperata una volta, fino alla prossima esecuzione',
  /** Button in the content source map panel that opens Options on "Include content source map" */
  'vision.source-map.show-option': 'Mostra opzione',
  /** Accessible label of the divider between the result and the response details panel */
  'vision.split.bottom-panel':
    'Ridimensiona il pannello dei dettagli della risposta: trascina o usa i tasti freccia; Home e Fine raggiungono i limiti, Invio reimposta',
  /** Accessible label of the divider between the query editor and the params */
  'vision.split.query-params':
    'Ridimensiona la query e i parametri: trascina o usa i tasti freccia; Home e Fine raggiungono i limiti, Invio reimposta',
  /** Accessible label of the divider between the query editor and the request details panel */
  'vision.split.request-bottom-panel':
    'Ridimensiona il pannello dei dettagli della richiesta: trascina o usa i tasti freccia; Home e Fine raggiungono i limiti, Invio reimposta',
  /** Accessible label of the divider between the request and response panes */
  'vision.split.request-response':
    'Ridimensiona i riquadri della richiesta e della risposta: trascina o usa i tasti freccia; Home e Fine raggiungono i limiti, Invio reimposta',
  /** Toast shown when the tab being shared is the same query as one already shared */
  'vision.tabs.already-shared': 'Questa scheda è già condivisa',
  /** Accessible label for the button closing a query tab */
  'vision.tabs.close-tab': 'Chiudi scheda',
  /** Accessible label for the list of query tabs */
  'vision.tabs.label': 'Schede delle query',
  /** Accessible label for the button opening a new query tab */
  'vision.tabs.new-tab': 'Nuova scheda',
  /**
   * Menu item sharing a tab with everyone using the dataset, or sharing a shared tab again after
   * it changed, and the title of the dialog confirming a first share
   */
  'vision.tabs.share': 'Condividi scheda',
  /** Toast shown when sharing a tab failed */
  'vision.tabs.share-failed': 'Impossibile condividere la scheda',
  /** Toast shown when a tab was shared */
  'vision.tabs.share-success': 'Scheda condivisa',
  /** Toast shown when a shared tab was shared again, replacing what was shared */
  'vision.tabs.share-update-success': 'Scheda condivisa aggiornata',
  /** Accessible label of the icon marking a tab the user shared */
  'vision.tabs.shared': 'Scheda condivisa',
  /** Toast shown when edits to a shared tab could not be saved, so they are undone */
  'vision.tabs.sync-failed': 'Impossibile salvare le tue modifiche alla scheda condivisa',
  /** Placeholder of the input renaming a tab */
  'vision.tabs.title-placeholder': 'Titolo della scheda',
  /** Menu item that stops sharing a tab: the tab stays open, only for the user who shared it */
  'vision.tabs.unshare': 'Interrompi condivisione scheda',
  /** Toast shown when unsharing a tab failed */
  'vision.tabs.unshare-failed': 'Impossibile interrompere la condivisione della scheda',
  /** Toast shown when a tab was unshared */
  'vision.tabs.unshare-success': 'Condivisione della scheda interrotta',
  /** Title of a tab whose query is still empty */
  'vision.tabs.untitled': 'Query senza titolo',
  /** Title the browser shows for the WebMCP tool that lints a query */
  'vision.webmcp.check-query': 'Controlla una query GROQ in Vision',
  /** Title the browser shows for the WebMCP tool that describes the workspace schema */
  'vision.webmcp.describe-schema': 'Descrivi lo schema in Vision',
  /** Title the browser shows for the WebMCP tool that returns a query plan */
  'vision.webmcp.explain-query': 'Spiega una query GROQ in Vision',
  /** Title the browser shows for the WebMCP tool that reads the active Vision tab */
  'vision.webmcp.get-state': 'Leggi la scheda Vision aperta',
  /** Title the browser shows for the WebMCP tool that opens a query in a new tab */
  'vision.webmcp.open-query': 'Apri una query GROQ in Vision',
  /** Title the browser shows for the WebMCP tool that runs mutations as a dry run */
  'vision.webmcp.preview-mutations': 'Anteprima delle mutazioni in Vision',
  /** Title the browser shows for the WebMCP tool that runs a query */
  'vision.webmcp.run-query': 'Esegui una query GROQ in Vision',
})
