import {removeUndefinedLocaleResources} from 'sanity'

export default removeUndefinedLocaleResources({
  /** Label for action "Copy to clipboard", tied to the "Query URL" field. Also used for accessibility purposes on button */
  'action.copy-url-to-clipboard': 'Kopier til utklippstavla',
  /**
   * Label for deleting a query
   * @deprecated no longer in use
   */
  'action.delete': 'Slett',
  /**
   * Label for editing a query's title
   * @deprecated no longer in use
   */
  'action.edit-title': 'Rediger tittel',
  /**
   * Label for stopping an ongoing listen operation
   * @deprecated no longer in use
   */
  'action.listen-cancel': 'Stopp',
  /**
   * Label for setting up a listener
   * @deprecated no longer in use
   */
  'action.listen-execute': 'Lytt',
  /**
   * Label for query loading table
   * @deprecated no longer in use
   */
  'action.load-queries': 'Last inn førespurnader',
  /**
   * Label for loading a query
   * @deprecated no longer in use
   */
  'action.load-query': 'Last inn førespurnad',
  /** Label for cancelling an ongoing query */
  'action.query-cancel': 'Avbryt',
  /** Label for executing the query, eg doing a fetch */
  'action.query-execute': 'Hent',
  /**
   * Label for saving a query
   * @deprecated no longer in use
   */
  'action.save-personal-copy': 'Lagre personleg kopi',
  /**
   * Label for saving a personal query
   * @deprecated no longer in use
   */
  'action.save-personal-query': 'Lagre som personleg',
  /**
   * Label for saving a query
   * @deprecated no longer in use
   */
  'action.save-query': 'Lagre førespurnad',
  /**
   * Label for saving a shared query
   * @deprecated no longer in use
   */
  'action.save-shared-query': 'Lagre som delt',
  /**
   * Label for unsharing a query
   * @deprecated no longer in use
   */
  'action.unshare': 'Avslutt deling',
  /**
   * Label for updating a query
   * @deprecated no longer in use
   */
  'action.update': 'Oppdater',

  /**
   * Label for actions user can take
   * @deprecated no longer in use
   */
  'label.actions': 'Handlingar',
  /**
   * Label for all saved queries
   * @deprecated no longer in use
   */
  'label.all': 'Alle',
  /**
   * Label for saved queries that have been edited
   * @deprecated no longer in use
   */
  'label.edited': 'Redigert',
  /**
   * Some features has a "New" label indicating that the feature was recently introduced.
   * This defines what the text of that label is. Keep it short and sweet.
   * @deprecated no longer in use
   */
  'label.new': 'Ny',
  /**
   * Label for query type "personal"
   * @deprecated no longer in use
   */
  'label.personal': 'Personleg',
  /**
   * Label for savedAt date
   * @deprecated no longer in use
   */
  'label.saved-at': 'Lagra den',
  /**
   * Saved queries
   * @deprecated no longer in use
   */
  'label.saved-queries': 'Lagra førespurnader',
  /** Search queries */
  'label.search-queries': 'Søk i førespurnader',
  /** Share query */
  'label.share': 'Del',
  /**
   * Label for query type "shared"
   * @deprecated no longer in use
   */
  'label.shared': 'Delt',
  /**
   * Label for saved query type "team"
   * @deprecated no longer in use
   */
  'label.team': 'Lag',
  /** Label for untitled query fallback */
  'label.untitled-query': 'Utan tittel',

  /** Error message for when the "Params" input are not a valid json */
  'params.error.params-invalid-json': 'Parameterane er ikkje gyldig JSON',
  /** Label for "Params" (parameters) editor/input */
  'params.label': 'Parametrar',

  /** Label for 'Column' indicator when there is an error within the query */
  'query.error.column': 'Kolonne',
  /** Label for 'Line' indicator when there is an error within the query */
  'query.error.line': 'Linje',
  /** Extra explanation when a 400 is returned for a release perspective on an old API version */
  'query.error.unsupported-release-perspective':
    'Denne API-versjonen støttar ikkje komplekse perspektiv. Bruk {{apiVersion}} eller nyare.',
  /** Extra explanation when a 400 is returned for a variant on an incompatible API version */
  'query.error.unsupported-variant':
    'Denne API-versjonen støttar ikkje innhaldsvariantar. Bruk {{apiVersion}} eller nyare.',
  /** Label for "Query" editor/input */
  'query.label': 'Forespørsel',
  /** Label for the "Query URL" field, shown after executing a query, and allows for copying */
  'query.url': 'Forespørsel URL',

  /** Label for "End to End time" information of the fetched query */
  'result.end-to-end-time-label': 'Ende-til-ende',
  /** Label for "Execution time" information of the fetched query */
  'result.execution-time-label': 'Utføringstid',
  /** Label for "Result" explorer/view */
  'result.label': 'Resultat',
  /** Tooltip text shown when the query result is not encodable as CSV */
  'result.save-result-as-csv.not-csv-encodable': 'Resultatet kan ikkje kodast som CSV',
  /**
   * Label for "Save result as" result action
   * @deprecated no longer in use
   */
  'result.save-result-as-format': 'Lagre resultat som <SaveResultButtons/>',
  /**
   * "Not applicable" message for when there is no Execution time or End to End time information
   * available for the query (eg when the query has not been executed, or errored)
   */
  'result.timing-not-applicable': 'Ikkje tilgjengeleg',

  /**
   * Query already saved error label
   * @deprecated no longer in use
   */
  'save-query.already-saved': 'Førespurnaden er allereie lagra',
  /** Save error label */
  'save-query.error': 'Feil ved lagring av førespurnad',
  /**
   * Save personal copy success label
   * @deprecated no longer in use
   */
  'save-query.personal-copy-success': 'Personleg kopi lagra',
  /** Warning displayed before sharing a query */
  'save-query.share-warning':
    'Delte spørjingar vert lagra som dokument i dataset-et ditt og tel mot dokumentkvoten din.',
  /**
   * Save shared query success label
   * @deprecated no longer in use
   */
  'save-query.shared-success': 'Delt spørjing lagra',
  /**
   * Save success label
   * @deprecated no longer in use
   */
  'save-query.success': 'Førespurnaden er lagra',
  /**
   * Save unshared query success label
   * @deprecated no longer in use
   */
  'save-query.unshared-success': 'Spørjing flytta til personleg',

  /** Label for the "API version" dropdown in settings */
  'settings.api-version-label': 'API-versjon',
  /** Tooltip shown when the API version selector is locked because a variant is selected */
  'settings.api-version-locked-for-variant':
    'Når ein variant er vald, må API-versjonen vere {{apiVersion}}.',
  /**
   * Label for the "Custom API version" input in settings, shown when "other" is chosen as API version
   * @deprecated no longer in use
   */
  'settings.custom-api-version-label': 'Tilpassa API-versjon',
  /** Label for the "Dataset" dropdown in vision settings */
  'settings.dataset-label': 'Dataset',
  /** Error label for when the API version in 'Custom API version' input is invalid */
  'settings.error.invalid-api-version': 'Ugyldig API-versjon',
  /**
   * Label for the "other" versions within the "API version" dropdown
   * @deprecated no longer in use
   */
  'settings.other-api-version-label': 'Anna',
  /**
   * Label for the "Perspective" dropdown in vision settings
   * @see {@link https://www.sanity.io/docs/perspectives}
   */
  'settings.perspective-label': 'Perspektiv',
  /**
   * Notification about previewDrafts to drafts rename
   * @deprecated no longer in use
   */
  'settings.perspective.preview-drafts-renamed-to-drafts.description':
    'Perspektivet "<code>previewDrafts</code>" har blitt omdøypt til "<code>drafts</code>" og er no avskrive. Denne endringa er gjeldande for alle versjonar med støtte for perspektiv (>= v2021-03-25).',
  /**
   * Call to action to read the docs related to "Perspectives"
   * @deprecated no longer in use
   */
  'settings.perspectives.action.docs-link': 'Les dokumentasjon',
  /** Option for selecting default perspective */
  'settings.perspectives.default': 'Ingen perspektiv (API-standard)',
  /**
   * Description for popover that explains what "Perspectives" are
   * @deprecated no longer in use
   */
  'settings.perspectives.description':
    'Perspektiv lar forespørselen din køyre mot ulike "utsyn" av innhaldet i datasettet ditt',
  /**
   * Description for upcoming default perspective change
   * @deprecated no longer in use
   */
  'settings.perspectives.new-default.description':
    'Standardperspektivet vil endre seg frå "<code>raw</code>" til "<code>published</code>" i ein kommande API-versjon. Vennligst sjå i dokumentasjonen for meir detaljar.',
  /**
   * Label for the pinned release perspective
   * @deprecated no longer in use
   */
  'settings.perspectives.pinned-release-label': 'Festa utgjeving',
  /** Label for the scheduled drafts perspective */
  'settings.perspectives.scheduled-drafts': 'Planlagde utkast',
  /**
   * Title for popover that explains what "Perspectives" are
   * @deprecated no longer in use
   */
  'settings.perspectives.title': 'Perspektiv',

  /** Tooltip and accessible label of the `…` buttons that open a menu of more actions */
  'vision.actions.more': 'Fleire handlingar',
  /** Tooltip line of every control that calls Sanity Agent Actions, which bills AI credits */
  'vision.agent-actions.credits': 'Brukar éin AI-kreditt per førespurnad',
  /** Under an Agent Actions control: the organization's AI credits balance this month */
  'vision.ai-credits.balance': '{{balance}} av {{quota}} AI-kreditt att denne månaden.',
  /** Under an Agent Actions control: the credits used beyond the plan's monthly quota */
  'vision.ai-credits.deficit':
    '{{used}} AI-kreditt brukt denne månaden, {{deficit}} meir enn dei {{quota}} som er inkluderte.',
  /** Body of the out-of-credits card, with the credits used and the plan's monthly quota */
  'vision.ai-credits.limit.description':
    'Organisasjonen din har brukt {{used}} av {{quota}} AI-kreditt denne månaden, så Sanity Agent Actions er sette på pause til neste månad eller til forbruksgrensa blir auka.',
  /** Body of the out-of-credits card when the usage and the quota are unknown */
  'vision.ai-credits.limit.description-unknown':
    'Organisasjonen din har nådd forbruksgrensa for AI-kreditt, så Sanity Agent Actions er sette på pause til neste månad eller til grensa blir auka.',
  /** Body of the out-of-credits card where a bigger plan comes with more credits */
  'vision.ai-credits.limit.description-upgrade':
    'Organisasjonen din har brukt {{used}} av dei {{quota}} AI-kreditta som planen inkluderer denne månaden, så Sanity Agent Actions er sette på pause til neste månad eller til planen blir oppgradert.',
  /** Body of the out-of-credits card where a bigger plan comes with more credits, when the usage and the quota are unknown */
  'vision.ai-credits.limit.description-upgrade-unknown':
    'Organisasjonen din har brukt all AI-kreditt som planen inkluderer denne månaden, så Sanity Agent Actions er sette på pause til neste månad eller til planen blir oppgradert.',
  /** Link in the out-of-credits card to the documentation of AI credits */
  'vision.ai-credits.limit.learn-more': 'Slik fungerer AI-kreditt',
  /** Button in the out-of-credits card leading to the organization's spending limits in Manage */
  'vision.ai-credits.limit.manage': 'Administrer AI-kreditt',
  /** Title of the card shown where the organization is out of AI credits */
  'vision.ai-credits.limit.title': 'Tomt for AI-kreditt',
  /** Button in the out-of-credits card opening the upsell dialog for a plan with more AI credits */
  'vision.ai-credits.limit.upgrade': 'Oppgrader plan',
  /** Link after the AI credits note, to the organization's AI usage in Manage */
  'vision.ai-credits.usage': 'AI-bruk',
  /** Under an Agent Actions control: the credits used, on a plan without a quota */
  'vision.ai-credits.used': '{{used}} AI-kreditt brukt denne månaden.',
  /** Button in the request column's action bar naming the API version requests go out with */
  'vision.api-version.button': 'API {{version}}',
  /** The API version button while queries go through the API CDN */
  'vision.api-version.button-cdn': 'API CDN {{version}}',
  /** The API version button while the "Other" API version input holds an unfinished version */
  'vision.api-version.button-invalid': 'Uferdig API-versjon',
  /** Tooltip of the API version button */
  'vision.api-version.tooltip':
    'Spørringar køyrer mot API-versjon {{version}}. Vel for å endre i Alternativ.',
  /** Tooltip of the API version button while queries go through the API CDN */
  'vision.api-version.tooltip-cdn':
    'Spørringar køyrer mot API CDN med API-versjon {{version}}. Vel for å endre i Alternativ.',
  /**
   * Tooltip of the API version button while the API CDN is asked for but the perspective, as the
   * perspective select names it, keeps queries on the API
   */
  'vision.api-version.tooltip-cdn-blocked':
    'Spørringar køyrer mot API-et med API-versjon {{version}}, ikkje API CDN: det støttar ikkje {{perspective}}-perspektivet. Vel for å endre i Alternativ.',
  /** Tooltip of the API version button while the "Other" input holds an unfinished version */
  'vision.api-version.tooltip-invalid':
    'API-versjonen i Alternativ er uferdig, så ingenting kan hentast før han er komplett.',
  /** Tooltip of the API version button while a selected variant forces the variants API version */
  'vision.api-version.tooltip-locked':
    'Spørringar køyrer mot API-versjon {{version}}, som den valde varianten krev.',
  /**
   * Tooltip of the API version button while the API version is too old for the tab's perspective,
   * which is left off the queries; the perspective is named as the perspective select names it
   */
  'vision.api-version.tooltip-perspective-not-sent':
    'Spørringar køyrer mot API-versjon {{version}} utan {{perspective}}-perspektivet, som denne versjonen ikkje støttar. Vel for å sjå kvifor i Alternativ.',
  /** When a tab in the Restore tabs drawer was closed; `date` is the date and time */
  'vision.closed-tabs.closed-at': 'Lukka {{date}}',
  /** Menu item deleting a tab from the Restore tabs drawer for good */
  'vision.closed-tabs.delete': 'Slett permanent',
  /** Empty state of the Restore tabs drawer */
  'vision.closed-tabs.empty': 'Ingen lukka faner. Faner du lukkar, blir lagra her i 30 dagar.',
  /** Menu item reopening a tab from the Restore tabs drawer */
  'vision.closed-tabs.restore': 'Gjenopprett fane',
  /** Copy button of a pane header, for a moment after it copied */
  'vision.copied': 'Kopiert',
  /** Label of the document after the change in the Delta panel */
  'vision.delta.after': 'Etter',
  /** Label of the document before the change in the Delta panel */
  'vision.delta.before': 'Før',
  /** What the Delta panel does */
  'vision.delta.description':
    'Køyrer spørjinga i delta-modus, slik GROQ-drivne webhooks, lyttarar og Sanity Functions gjer: before() og after() er eit dokument før og etter ei endring, @ er dokumentet etter endringa, og delta::changedAny() samanliknar dei. Det køyrer i nettlesaren med groq-js. Ei tom side betyr at dokumentet ikkje finst: endringa opprettar eller slettar det.',
  /** Label of the document ID field in the Delta panel */
  'vision.delta.document-id': 'Dokument-ID',
  /** Shown when there is a query but no documents to compare */
  'vision.delta.empty':
    'Last inn historikken til eit dokument, eller skriv dokumenta inn i Før og Etter.',
  /** Shown when the query fails in delta mode */
  'vision.delta.failed': 'Spørjinga kunne ikkje køyrast i delta-modus: {{message}}',
  /** Shown when the After document is not valid JSON */
  'vision.delta.invalid-after': 'Etter er ikkje gyldig JSON: {{message}}',
  /** Shown when the Before document is not valid JSON */
  'vision.delta.invalid-before': 'Før er ikkje gyldig JSON: {{message}}',
  /** Button loading the document's revisions from the History API */
  'vision.delta.load': 'Last inn historikk',
  /** Shown when the history could not be loaded */
  'vision.delta.load-failed': 'Historikken kunne ikkje lastast inn: {{message}}',
  /** A delta filter that is true for the change */
  'vision.delta.matches':
    'Samsvarar: ein webhook eller funksjon med dette filteret køyrer for denne endringa.',
  /** A delta filter that is false for the change */
  'vision.delta.no-match':
    'Samsvarar ikkje: ein webhook eller funksjon med dette filteret køyrer ikkje for denne endringa.',
  /** Shown while the query or its params cannot be sent */
  'vision.delta.no-request': 'Rett opp spørjinga og parametrane for å køyre ho i delta-modus.',
  /** Heading of the delta result */
  'vision.delta.result': 'Resultat',
  /** The After choice for a change that deletes the document */
  'vision.delta.revision.none-after': 'Ingenting: endringa slettar dokumentet',
  /** The Before choice for a change that creates the document */
  'vision.delta.revision.none-before': 'Ingenting: endringa opprettar dokumentet',
  /** A revision in the Before and After lists */
  'vision.delta.revision.option': '{{time}} · {{revision}}',
  /** Accessible label for the button that closes the sidebar drawer */
  'vision.drawer.close': 'Lukk panel',
  /** Button under the query editor that opens the bar changing the query as described */
  'vision.edit.button': 'Rediger',
  /** Explanation under the edit query field */
  'vision.edit.description':
    'Sanity Agent Actions endrar GROQ slik du skildrar, med dokumenttypane, og Content Lake kontrollerer kvart forsøk; kvart forsøk brukar éin AI-kreditt. Det erstattar spørjinga i denne fana og køyrer ho; angre i redigeringsprogrammet hentar tilbake den førre spørjinga.',
  /** Shown when the query could not be changed, above the reason */
  'vision.edit.failed': 'Spørjinga kunne ikkje endrast',
  /** Accessible label of the description field in the edit query bar */
  'vision.edit.label': 'Korleis skal spørjinga endrast?',
  /** Placeholder of the description field in the edit query bar */
  'vision.edit.placeholder': 'Hent også namnet til forfattaren, og vis berre publiserte innlegg',
  /** Shown while the first attempt at the changed query is written */
  'vision.edit.progress': 'Endrar spørjinga…',
  /** Button changing the query */
  'vision.edit.submit': 'Rediger',
  /** The Copy button in the corner of the query and params editors, for a few seconds after a copy */
  'vision.editor.copied': 'Kopiert',
  /** Button in the corner of the query and params editors that reformats their text */
  'vision.editor.format': 'Formater',
  /** Explanation at the top of the Explain panel */
  'vision.explain.description':
    'Spørjeplanen viser korleis Content Lake køyrer spørjinga: kva han les, filtrerer og sorterer medan han les, og kva som er att til seinare steg. Forklar dette for meg får Sanity Agent Actions til å skildre spørjinga med enkle ord, seie om ho køyrer bra og foreslå korleis ho kan forbetrast, noko som brukar éin AI-kreditt.',
  /** Explanation at the top of the Explain panel when the AI explanation is switched off */
  'vision.explain.description-plan':
    'Spørjeplanen viser korleis Content Lake køyrer spørjinga: kva han les, filtrerer og sorterer medan han les, og kva som er att til seinare steg.',
  /** Toggle under the explanation showing how the query plan runs the query, step by step */
  'vision.explain.details': 'Korleis ho køyrer, i detalj',
  /** Shown in the Explain panel while the query is empty */
  'vision.explain.empty': 'Skriv ei spørjing for å få ho forklart.',
  /** Button in the Explain panel asking Agent Actions to explain the query and its plan */
  'vision.explain.explain': 'Forklar dette for meg',
  /** Shown when the explanation could not be written */
  'vision.explain.failed': 'Spørjinga kunne ikkje forklarast: {{message}}',
  /** Button under the explanation's suggestions that has Agent Actions make them to the query */
  'vision.explain.improve': 'Forbetra spørjing',
  /** Explanation under the Improve query button */
  'vision.explain.improve.description':
    'Sanity Agent Actions gjer desse endringane i GROQ-spørjinga, saman med dokumenttypane, og Content Lake sjekkar kvart forsøk; kvart forsøk brukar éin AI-kreditt. Han erstattar spørjinga i denne fana og køyrer ho; angre i redigeringsvindauget hentar tilbake den førre spørjinga.',
  /** Shown when the query could not be improved, above the reason */
  'vision.explain.improve.failed': 'Spørjinga kunne ikkje forbetrast',
  /** Shown while the first attempt at the improved query is written */
  'vision.explain.improve.progress': 'Forbetrar spørjinga…',
  /** A count the index computes without reading the documents */
  'vision.explain.insight.aggregate': 'Talt i indeksen, utan å lese dokumenta.',
  /** A subquery the plan runs once for all documents */
  'vision.explain.insight.batched-subquery':
    'Underspørjinga køyrer éin gong for alle dokumenta, i éin samla henting, ikkje éin gong per dokument.',
  /** Part of the filter runs in memory; the expression follows */
  'vision.explain.insight.filter-in-memory':
    'Ein del av filteret køyrer i minnet, etter lesing: alle dokument som indeksen slepp gjennom, blir lesne først, noko som blir tregt på store datasett. Joins (->) og funksjonar i eit filter kan ikkje bruke indeksen.',
  /** The in-memory filter when the verdict is that the query cannot be faster */
  'vision.explain.insight.filter-in-memory.cannot-improve':
    'Ein del av filteret køyrer i minnet, etter at dokumenta er lesne. Det er arbeidet desse dataa krev, og det finst ingen raskare måte.',
  /** The index sorts and limits while reading */
  'vision.explain.insight.index-sort-limit':
    'Indeksen sorterer og avgrensar dokumenta medan han les dei.',
  /** The plan slices in memory */
  'vision.explain.insight.slice-in-memory':
    'Utsnittet blir teke i minnet etter lesing, ikkje som ei avgrensing under lesing.',
  /** The in-memory slice when the verdict is that the query cannot be faster */
  'vision.explain.insight.slice-in-memory.cannot-improve':
    'Utsnittet blir teke i minnet, etter lesing. Det er arbeidet desse dataa krev, og det finst ingen raskare måte.',
  /** The plan sorts in memory */
  'vision.explain.insight.sort-in-memory':
    'Sortering skjer i minnet, etter at alle treff er lesne. Sorter etter attributt som indeksen kan sortere på.',
  /** The in-memory sort when the verdict is that the query cannot be faster */
  'vision.explain.insight.sort-in-memory.cannot-improve':
    'Sortering skjer i minnet, etter at alle treff er lesne. Det er arbeidet desse dataa krev, og det finst ingen raskare måte.',
  /** Link under the plan insights to the guide on fast queries */
  'vision.explain.insights.guide': 'Høgytande GROQ',
  /** Heading of the plan insights in the Explain panel */
  'vision.explain.insights.title': 'Dette skil seg ut',
  /** Shown in the Explain panel while there is a query but an option, the API version, is unfinished */
  'vision.explain.invalid-options': 'Rett opp API-versjonen i Options for å forklare spørjinga.',
  /** Shown in the Explain panel while there is a query but the params are not valid */
  'vision.explain.invalid-params': 'Rett opp feila i Params for å forklare spørjinga.',
  /** Button in the Explain panel fetching the query plan */
  'vision.explain.plan': 'Vis spørjeplanen',
  /** Shown when the query plan could not be fetched */
  'vision.explain.plan-failed': 'Spørjeplanen kunne ikkje hentast: {{message}}',
  /** Heading of the query plan in the Explain panel */
  'vision.explain.plan-title': 'Spørjeplan',
  /** Heading of the explanation's list of changes that would make the query faster */
  'vision.explain.suggestions.title': 'Slik kan du forbetre spørjinga di',
  /** Verdict of an explanation: the query does slow work, but there is no faster way to get its data */
  'vision.explain.verdict.cannot-improve':
    'Denne spørjinga krev litt arbeid, men det finst eigentleg ingen raskare måte å hente desse dataa på',
  /** Verdict of an explanation: a change to the query would make it faster */
  'vision.explain.verdict.improvable': 'Denne spørjinga kan bli raskare',
  /** Verdict of an explanation: the query runs well as it is */
  'vision.explain.verdict.performant': 'Dette er ei god og rask spørjing',
  /** Toast shown after a code snippet was copied */
  'vision.export-query.copied': 'Kodebit kopiert til utklippstavla',
  /** Label for the button that copies a code snippet */
  'vision.export-query.copy': 'Kopier kodebit',
  /** Label for the button that copies every file of a code snippet, each under a comment with its path */
  'vision.export-query.copy-all': 'Kopier alle filer',
  /** Accessible label and tooltip of the icon button in a file's header that copies that file */
  'vision.export-query.copy-file': 'Kopier fil',
  /** Explanation at the top of the export query dialog */
  'vision.export-query.description':
    'Køyr denne spørjinga utanfor studioet med éin av desse kodebitane.',
  /** Note under the curl snippet when the query is sent as a request body rather than in the URL */
  'vision.export-query.post-body-note':
    'Spørjinga og parametrane blir til saman {{size}} teikn som søkjeparametrar; frå {{limit}} og oppover sender @sanity/client dei som ein JSON-body i staden for i URL-en, så kodebiten gjer det same.',
  /** Title of the dialog that exports the query as code snippets */
  'vision.export-query.title': 'Eksporter spørjing',
  /** Note under a snippet that reads an API token, because its perspective includes drafts or releases */
  'vision.export-query.token-env-note':
    'Perspektivet {{perspective}} returnerer utkast eller utgåver av slepp, som berre ei autentisert førespurnad kan lese. Set SANITY_API_TOKEN til eit token med lesetilgang, berre på tenaren.',
  /** Toast shown after the generated code was copied */
  'vision.export-types.copied': 'Kode kopiert til utklippstavla',
  /** Label for the button that copies the generated code */
  'vision.export-types.copy': 'Kopier kode',
  /** Shown in the types dialog when there is neither a schema evaluation nor a result */
  'vision.export-types.empty':
    'Hent spørjinga først, slik at det finst eit resultat å utleie typar frå.',
  /** Why the workspace schema could not be used for the types; shown under the result fallback note */
  'vision.export-types.schema-unavailable':
    'Arbeidsområdeskjemaet kunne ikkje brukast for denne spørjinga: {{message}}',
  /** Note shown when the types were derived from the fetched result instead of the schema */
  'vision.export-types.source.result':
    'Utleidd frå det henta resultatet, sidan spørjinga ikkje kunne evaluerast mot skjemaet i arbeidsområdet.',
  /** Note shown when the types were derived from the workspace schema */
  'vision.export-types.source.schema':
    'Utleidd frå skjemaet i arbeidsområdet, på same måte som sanity typegen gjer det.',
  /** Shown when the schema cannot be evaluated and the shown result belongs to an older query */
  'vision.export-types.stale-result':
    'Resultatet som blir vist, vart henta for ei anna spørjing eller andre parametrar. Hent den noverande spørjinga først, slik at det finst eit resultat å utleie typar frå.',
  /** Title of the dialog exporting TypeScript types for the result */
  'vision.export-types.title-typescript': 'Eksporter TypeScript',
  /** Title of the dialog exporting a Zod schema for the result */
  'vision.export-types.title-zod': 'Eksporter Zod',
  /** Button of a library function the query does not declare, which declares it at the top */
  'vision.functions.add': 'Legg til i spørjinga',
  /** Shown on a library function the query declares the same way */
  'vision.functions.declared': 'I denne spørjinga',
  /** Lint action on a call of a library function the query does not declare */
  'vision.functions.editor.add-from-library': 'Deklarer han',
  /** Note in a function's hover documentation: the API version it needs */
  'vision.functions.editor.api-version': 'Krev API-versjon {{version}} eller nyare',
  /** Detail of a completion for a custom function the query declares */
  'vision.functions.editor.completion-declared': 'i denne spørjinga',
  /** Detail of a completion for a library function, which declares it too */
  'vision.functions.editor.completion-library': 'frå biblioteket ditt',
  /** Note in the hover documentation of a custom function the query declares */
  'vision.functions.editor.declared-on': 'Eigendefinert funksjon, deklarert på line {{line}}',
  /** Note in the hover documentation of the functions that only work in delta mode */
  'vision.functions.editor.delta-only':
    'Fungerer berre i delta-modus, der webhooks og Sanity Functions køyrer filtera sine',
  /** Button over a selected projection in the query editor, turning it into a custom function */
  'vision.functions.editor.extract': 'Trekk ut til funksjon',
  /** Note in the hover documentation of a library function the query does not declare */
  'vision.functions.editor.in-library':
    'I funksjonsbiblioteket ditt, ikkje deklarert i denne spørjinga',
  /** Link at the end of a built-in function's hover documentation */
  'vision.functions.editor.reference': 'Referanse for GROQ-funksjonar',
  /** Explanation under the library heading in the Functions panel */
  'vision.functions.library.description':
    'Lagra i denne nettlesaren for alle dataset i prosjektet. Kodefullføring føreslår desse funksjonane, og lint tilbyr å deklarere ein som ei spørjing kallar på.',
  /** Shown in the Functions panel while the library is empty */
  'vision.functions.library.empty':
    'Lagre ein funksjon som spørjinga deklarerer, for å bruke han i andre spørjingar.',
  /** Heading of the functions library in the Functions panel */
  'vision.functions.library.title': 'Bibliotek',
  /** Shown in the Functions panel while the query declares no custom functions */
  'vision.functions.query.empty':
    'Deklarer eigendefinerte funksjonar øvst i spørjinga, eller set peikaren i ein projeksjon, som author->{name}, og trykk på utdragsknappen over redigeringsfeltet ({{shortcut}}).',
  /** Heading of the functions the query declares in the Functions panel */
  'vision.functions.query.title': 'I denne spørjinga',
  /** Removes a function from the library */
  'vision.functions.remove': 'Fjern frå biblioteket',
  /** Button of a library function the query declares differently, which puts the library's version in */
  'vision.functions.replace': 'Erstatt i spørjinga',
  /** Accessible name of a declared function in the Functions panel, which selects it in the editor */
  'vision.functions.reveal': 'Vis {{name}} i redigeringsfeltet',
  /** Button of a function the query declares that is not in the library yet */
  'vision.functions.save': 'Lagre i biblioteket',
  /** Shown on a function the query declares the way the library has it */
  'vision.functions.saved': 'Lagra',
  /** Button of a function the query declares differently from the library's version */
  'vision.functions.update': 'Oppdater biblioteket',
  /** Button over the query editor that opens the bar writing a query from a description */
  'vision.generate.button': 'Generer',
  /** Closes the generate query bar */
  'vision.generate.close': 'Lukk',
  /** Explanation under the generate query field */
  'vision.generate.description':
    'Sanity Agent Actions skriv GROQ ut frå skildringa di og dokumenttypane, og Content Lake kontrollerer kvart forsøk; kvart forsøk brukar éin AI-kreditt. Det erstattar spørjinga i denne fana og køyrer ho; angre i redigeringsprogrammet hentar tilbake den førre spørjinga.',
  /** Shown when no query could be generated, above the reason */
  'vision.generate.failed': 'Spørjinga kunne ikkje genererast',
  /** Accessible label of the description field in the generate query bar */
  'vision.generate.label': 'Kva skal spørjinga hente?',
  /** Opens the last rejected attempt, without running it, to fix it by hand */
  'vision.generate.open-anyway': 'Opne det siste forsøket',
  /** Placeholder of the description field in the generate query bar */
  'vision.generate.placeholder':
    'Dei 10 nyaste forfattarane, sorterte etter etternamn og deretter førenamn',
  /** Shown while the first attempt at a query is written */
  'vision.generate.progress': 'Skriv spørjinga …',
  /** Shown while a rejected attempt is retried */
  'vision.generate.progress-retry': 'Rettar spørjinga (forsøk {{attempt}} av {{max}}) …',
  /** Button generating the query */
  'vision.generate.submit': 'Generer',
  /** Link at the bottom of a help popover, to the docs page about what it explains */
  'vision.help.read-docs': 'Les dokumentasjonen',
  /** Heading of the explanation summary an AI improvement of the query followed, in the history */
  'vision.history.ai.explanation': 'Forklaring',
  /** In a history entry, what the AI was asked when it fitted the query to the document list */
  'vision.history.ai.fit-document-list':
    'Blei bedd om å endre spørjinga slik at Documents-visninga kan vise resultatet',
  /** Heading of the lint findings Fix with AI was asked to fix, in the history */
  'vision.history.ai.lint-findings': 'Lint-funn',
  /** Where a lint finding Fix with AI was asked to fix is, in the history */
  'vision.history.ai.lint-location': 'Line {{line}}, kolonne {{column}}',
  /** Heading of the description the user wrote for Generate query or Edit with AI, in the history */
  'vision.history.ai.prompt': 'Instruksjon',
  /** Heading of the explanation's suggestions an AI improvement made, in the history */
  'vision.history.ai.suggestions': 'Forslag',
  /** Badge on a history entry the API CDN answered */
  'vision.history.cdn': 'API CDN',
  /** Badge on a history entry the API CDN answered from its cache */
  'vision.history.cdn-cache-hit': 'CDN-cachetreff',
  /** A history entry whose result differs from the previous result, which is no longer kept */
  'vision.history.changed': 'Endra',
  /**
   * Toggle on a history entry that shows how its request and result differ from the previous
   * successful fetch
   */
  'vision.history.changes': 'Endringar',
  /** Shown instead of the changes when they could not be loaded or rendered */
  'vision.history.changes-failed': 'Endringane kunne ikkje visast.',
  /** Button retrying to show the changes of a history entry */
  'vision.history.changes-retry': 'Prøv igjen',
  /** Above the changes of a history entry: the fetch they are compared with */
  'vision.history.compared-with': 'Samanlikna med henting kl. {{time}}',
  /**
   * Label of the diff of the GROQ query in the changes of a history entry an AI action wrote: the
   * query the action started from, and the one it wrote
   */
  'vision.history.diff.ai-query': 'Spørjing før og etter AI',
  /** Label of the diff of the GROQ params in a history entry's changes */
  'vision.history.diff.params': 'Parametrar',
  /** Label of the diff of the GROQ query in a history entry's changes */
  'vision.history.diff.query': 'Spørjing',
  /** Instead of the query diff, when the two queries only differ in whitespace and line breaks */
  'vision.history.diff.query-formatting-only': 'Berre formateringa vart endra',
  /** Label of the diff of the query result in a history entry's changes */
  'vision.history.diff.result': 'Resultat',
  /**
   * Label of the diff of the request URL in a history entry's changes: the API host, version and
   * dataset, and options such as the perspective
   */
  'vision.history.diff.url': 'Førespurnads-URL',
  /** Empty state of the history panel */
  'vision.history.empty': 'Ingenting henta enno',
  /** Status label for a failed fetch in the history */
  'vision.history.failed': 'Mislukkast',
  /** Button putting the hidden fields back into the diff out of a history entry's changes */
  'vision.history.hide-hidden': 'Skjul dei',
  /** Next to a history entry's changes: the fields the diff leaves out */
  'vision.history.hiding': 'Skjuler {{fields}}',
  /** A history entry whose result only differs from the previous one in hidden fields */
  'vision.history.only-hidden-changed': 'Berre skjulte felt vart endra',
  /** History reason: Edit with AI changed the tab's query as the user described, and ran it */
  'vision.history.reason.ai.edit': 'Redigert med AI',
  /** History reason: AI rewrote the query so its result lists documents, and ran it */
  'vision.history.reason.ai.fit-document-list': 'Oppdatert for dokumentlista med AI',
  /** History reason: Fix with AI in the Lint panel fixed the query's lint findings, and ran it */
  'vision.history.reason.ai.fix-lint': 'Lint-problem retta med AI',
  /** History reason: Generate query wrote a query from the user's description, and ran it */
  'vision.history.reason.ai.generate': 'Generert med AI',
  /** History reason: Improve query made the explanation's suggestions to the query, and ran it */
  'vision.history.reason.ai.improve': 'Forbetra med AI ut frå forklaringa',
  /** History reason: a tab opened with a generated query fetched it */
  'vision.history.reason.generated': 'Generert spørjing',
  /** History reason: a link to the tool named a query URL, which opened in a tab and ran */
  'vision.history.reason.link': 'Opna lenkje',
  /** History reason: a live event matched the query's sync tags */
  'vision.history.reason.live': 'Live-oppdatering',
  /** History reason: the live connection asked every client to refetch */
  'vision.history.reason.live-restart': 'Live-tilkoplinga vart starta på nytt',
  /** History reason: a saved query was loaded into a tab that refetches automatically */
  'vision.history.reason.load': 'Spørjing lasta',
  /** History reason: the fetch button was pressed */
  'vision.history.reason.manual': 'Hent-knapp',
  /** History reason: dataset, API version or perspective changed while refetching automatically */
  'vision.history.reason.options': 'Val endra',
  /** History reason: a query URL was pasted into the tab, which runs it */
  'vision.history.reason.paste': 'Limt inn URL',
  /** History reason: a tab that refetches automatically was opened again, or the studio reloaded */
  'vision.history.reason.resume': 'Automatisk henting gjenopptatt',
  /** History reason: the keyboard shortcut was used */
  'vision.history.reason.shortcut': 'Tastatursnarveg',
  /** A history entry whose result is the same as the previous result, for a changed request */
  'vision.history.same-result': 'Same resultat',
  /** Button showing the hidden fields in a history entry's changes */
  'vision.history.show-hidden': 'Vis dei',
  /** Next to a history entry's changes while the hidden fields are shown */
  'vision.history.showing-hidden': 'Viser {{fields}}, skjult som standard',
  /** A history entry whose result, or the previous one, is too large to compare */
  'vision.history.too-large': 'For stort til å samanlikne',
  /** A history entry whose result is the same as the previous result */
  'vision.history.unchanged': 'Ingen endringar',
  /** Shown in the Lint panel while the query has no lint findings */
  'vision.lint.empty':
    'Ingen lint-funn. Problem som GROQ-linteren finn i spørjinga, blir viste her medan du skriv; vel eitt for å markere det i redigeringsvindauget.',
  /** Button in the Lint panel that fixes the listed problems with Agent Actions */
  'vision.lint.fix': 'Rett med AI',
  /** Shown when the lint problems could not be fixed, above the reason */
  'vision.lint.fix.failed': 'Problema kunne ikkje rettast',
  /** Opens the last rejected fix, without running it, to finish by hand */
  'vision.lint.fix.open-anyway': 'Opne det siste forsøket',
  /** Shown while the fixed query is written */
  'vision.lint.fix.progress': 'Rettar spørjinga…',
  /** Button in the Lint panel when every listed problem has a suggestion, which it writes in place without Agent Actions */
  'vision.lint.fix.suggestions': 'Bruk framlegg',
  /** Where a lint finding sits in the query, shown under its message */
  'vision.lint.position': 'Linje {{line}}, kolonne {{column}}',
  /** Where a lint finding caused by a param's value is: the param, and the item in it (`type`, `types[1]`) */
  'vision.lint.position-param': 'Parameterar · {{param}}',
  /** Severity badge of a lint finding */
  'vision.lint.severity.error': 'Feil',
  /** Severity badge of a lint finding */
  'vision.lint.severity.hint': 'Tips',
  /** Severity badge of a lint finding */
  'vision.lint.severity.info': 'Info',
  /** Severity badge of a lint finding */
  'vision.lint.severity.warning': 'Åtvaring',
  /** Lint action writing the type, field or operator a schema finding suggests */
  'vision.lint.use-suggestion': 'Bruk {{suggestion}}',
  /** Button in the request column's action bar that refetches automatically */
  'vision.live.button': 'Live-henting',
  /** Tooltip of the Live button while automatic refetching is off */
  'vision.live.button.start': 'Hent på nytt kvar gong dokumenta i resultatet endrar seg',
  /** Tooltip of the Stop live button, while the tab refetches automatically */
  'vision.live.button.stop':
    'Stopp henting når dokumenta i resultatet endrar seg. Hent fungerer framleis ved behov, for resultat som ingen dokumentendring påverkar, som now()',
  /** Error shown when the live connection breaks */
  'vision.live.error': 'Live-oppdateringar er kopla frå: {{message}}',
  /** The Live fetch button while the tab refetches automatically, stopping it */
  'vision.live.stop': 'Stopp live',
  /** Button in the Mutate panel adding a mutation to the list */
  'vision.mutate.add': 'Legg til mutasjon',
  /** Adds a mutation creating a document, with the type of the result's first document */
  'vision.mutate.add.create': 'Opprett eit dokument',
  /** Adds a mutation deleting a document, its ID to fill in */
  'vision.mutate.add.delete': 'Slett eit dokument',
  /** Adds a mutation deleting the documents of the shown result */
  'vision.mutate.add.delete-result': 'Slett dokumenta i resultatet',
  /** Adds a mutation patching a document, its ID to fill in */
  'vision.mutate.add.patch': 'Patch eit dokument',
  /** Adds a mutation patching the documents of the shown result */
  'vision.mutate.add.patch-result': 'Patch dokumenta i resultatet',
  /** Shown once the mutations were applied */
  'vision.mutate.applied': undefined, // 'Applied to {{dataset}} in transaction {{transactionId}}. Documents changed: {{count}}.'
  /** Button applying the mutations a dry run showed */
  'vision.mutate.apply': 'Bruk på {{dataset}}',
  /** Heading of the error shown when applying the mutations failed */
  'vision.mutate.apply-failed': 'Mutasjonane vart ikkje utførte',
  /** Next to Apply while the mutations as they are have had no dry run */
  'vision.mutate.apply-needs-preview': 'Bruk sender det ein prøvekøyring viste: køyr ein først.',
  /** Option giving array items without a _key one */
  'vision.mutate.auto-keys': 'Legg til ein _key på array-element som ikkje har ein',
  /** Under the option giving array items a _key */
  'vision.mutate.auto-keys.description':
    'Studioet treng ein på kvart array-element for å kunne redigere det.',
  /** Button showing a document's changes in the dry run */
  'vision.mutate.changes': 'Endringar',
  /** Shown instead of a document's changes when they could not be loaded or rendered */
  'vision.mutate.changes-failed': 'Endringane kunne ikkje visast.',
  /** Button retrying to show a document's changes */
  'vision.mutate.changes-retry': 'Prøv igjen',
  /** What the Mutate panel does */
  'vision.mutate.description':
    'Skriv mutasjonar slik Mutations API-et tek imot dei, i ei liste: create, createOrReplace, createIfNotExists, delete og patch, etter ID eller med ein GROQ-spørjing. Ei prøvekøyring viser kva dei ville gjort med kvart dokument utan å endre noko; Bruk skriv dei deretter til datasettet i éi transaksjon, med din konto.',
  /** What the API says went wrong with one of the mutations */
  'vision.mutate.failure-item': 'Mutasjon {{index}}: {{message}}',
  /** Tooltip and accessible label of the button opening the generate mutations field */
  'vision.mutate.generate.button': 'Generer mutasjonar',
  /** Explanation under the generate mutations field */
  'vision.mutate.generate.description':
    'Sanity Agent Actions skriv mutasjonane ut frå skildringa di, dokumenta i resultatet og typane deira, og ei prøvekøyring sjekkar kvart forsøk; kvart forsøk brukar éin AI-kreditt. Dei erstattar mutasjonane her, og angre får desse tilbake; ingenting blir skrive før du brukar dei.',
  /** Shown when no mutations could be generated, above the reason */
  'vision.mutate.generate.failed': 'Mutasjonane kunne ikkje genererast',
  /** Accessible label of the description field in the generate mutations bar */
  'vision.mutate.generate.label': 'Kva skal mutasjonane gjere?',
  /** Placeholder of the description field in the generate mutations bar */
  'vision.mutate.generate.placeholder': 'Endre tittelen på dokumenta i resultatet til foobar',
  /** Shown while the first attempt at the mutations is written */
  'vision.mutate.generate.progress': 'Skriv mutasjonane …',
  /** Shown while an attempt the dry run turned down is retried */
  'vision.mutate.generate.progress-retry': 'Rettar mutasjonane (forsøk {{attempt}} av {{max}}) …',
  /** Under the dry run: the fields the diffs leave out */
  'vision.mutate.hiding': 'Endringane utelèt {{fields}}, slik Historikk gjer.',
  /** Shown when the mutations are not valid JSON */
  'vision.mutate.invalid-json': 'Mutasjonane er ikkje gyldig JSON: {{message}}',
  /** Shown when a mutation does not name exactly one thing to do */
  'vision.mutate.invalid-mutation':
    'Mutasjon {{index}} må ha nøyaktig éin av create, createOrReplace, createIfNotExists, delete eller patch.',
  /** Label of the mutations editor */
  'vision.mutate.mutations': 'Mutasjonar',
  /** The dry run touched no documents */
  'vision.mutate.no-documents': 'Mutasjonane rører ingen dokument.',
  /** Shown when the JSON is not a list of mutations */
  'vision.mutate.not-a-list':
    'Skriv ei liste med mutasjonar, éin enkelt mutasjon eller ein førespurnadskropp med ei liste med mutasjonar.',
  /** Under the dry run when it touched more documents than it compares */
  'vision.mutate.not-shown': undefined, // 'Documents also touched, not compared here: {{count}}'
  /** A document the mutations create */
  'vision.mutate.operation.create': 'Opprett',
  /** A document the mutations delete */
  'vision.mutate.operation.delete': 'Slett',
  /** A document the mutations touch without changing its content */
  'vision.mutate.operation.none': 'Ingen endring',
  /** A document the mutations change */
  'vision.mutate.operation.update': 'Oppdater',
  /** Button running the mutations as a dry run */
  'vision.mutate.preview': 'Prøvekøyring',
  /** Heading of the error shown when the dry run failed */
  'vision.mutate.preview-failed': 'Prøvekøyringa mislukkast',
  /** Heading of the dry run's outcome */
  'vision.mutate.preview-heading': 'Prøvekøyring',
  /** Shown over a dry run made for other mutations, another dataset or other options */
  'vision.mutate.stale':
    'Mutasjonane, dataset-et eller innstillingane vart endra etter denne prøvekøyringa. Køyr ho på nytt for å bruke dei.',
  /** How many documents the dry run changes and leaves as they are */
  'vision.mutate.summary': 'Endra: {{changed}} · Uendra: {{unchanged}}',
  /** In the Response panel: whether a cache answered the query */
  'vision.network.cache': 'Hurtigbuffer',
  /** The API CDN answered from its cache */
  'vision.network.cache.hit': 'Treff',
  /** Under the details of a CDN cache hit */
  'vision.network.cache.hit-explained':
    'CDN-et svara med eit svar det hadde i hurtigbuffer, frå ein stad nær deg; spørjinga nådde ikkje API-et.',
  /** The API CDN answered with a response this session had not seen */
  'vision.network.cache.miss': 'Bom, så langt denne økta kan sjå',
  /** The API answered, which caches nothing */
  'vision.network.cache.none': 'Ingen, API-et svarar på kvar førespurnad med ferskt innhald',
  /** In the Response panel: the round trip, from sending the query to the end of the response */
  'vision.network.end-to-end-time': 'Tid frå ende til ende',
  /** In the Response panel: the endpoint that answered */
  'vision.network.endpoint': 'Svara av',
  /** The live API answered */
  'vision.network.endpoint.api': 'API',
  /** The API CDN answered */
  'vision.network.endpoint.cdn': 'API CDN',
  /** In the Response panel: the time the query took on the server */
  'vision.network.execution-time': 'Køyretid',
  /** In the Response panel: the HTTP method the query was sent with */
  'vision.network.method': 'Metode',
  /** The query and its params went in the URL */
  'vision.network.method.get': 'GET, med spørjinga og parametrane i URL-en',
  /** The query and its params went in the request body */
  'vision.network.method.post': 'POST, med spørjinga og parametrane som JSON-kropp',
  /** Under the method of a POST request: why the query was not sent in the URL */
  'vision.network.method.post-explained':
    'Spørjinga og parametrane utgjer {{size}} teikn som søkjeparametrar; frå {{limit}} og oppover sender @sanity/client dei som JSON-kropp, sidan API-et avgrensar lengda på ein URL. Innstillingane blir verande i URL-en.',
  /** In the Response panel: the region the query ran in */
  'vision.network.region': 'Spørjinga køyrde i',
  /** The response did not say where the query ran */
  'vision.network.region.unknown': 'Ikkje rapportert',
  /**
   * In the Response panel: the round trip and the time on the server
   * @deprecated no longer in use
   */
  'vision.network.timing': 'Tid',
  /** In the Response panel: the trace of the request, for Sanity support */
  'vision.network.trace': 'Spor-ID',
  /** Tooltip next to the endpoint in the Response panel while queries go to the API */
  'vision.network.use-cdn-hint':
    'Slå på Bruk API-CDN i Alternativ for å sende spørringar gjennom CDN-et.',
  /** Names the info button that shows how to send queries through the API CDN */
  'vision.network.use-cdn-hint.label': 'Om API-CDN-et',
  /** Label of the browser's marker on the Response panel's globe, placed from its time zone */
  'vision.network.you': 'Du',
  /** Heading of the API version list's dated versions, below its Today option */
  'vision.options.api-version.dated': 'Daterte versjonar',
  /** Under vX in the API version list */
  'vision.options.api-version.experimental': 'Eksperimentell',
  /** Under v1 in the API version list */
  'vision.options.api-version.legacy': 'Utdatert, ikkje tilrådd',
  /** Under the first option of the API version list, which is today's date */
  'vision.options.api-version.today': 'I dag',
  /** Under the API version content variants need, in the API version list */
  'vision.options.api-version.variants': 'Påkravd for variantar',
  /** The first and default option of the dataset, perspective and variant menus, which follows the workspace and navbar */
  'vision.options.auto': 'Auto',
  /** What a picker's button shows while Auto is selected; the name is what Auto resolves to */
  'vision.options.auto.button': 'Auto ({{name}})',
  /** Label of the Options field that holds the API CDN switch */
  'vision.options.caching-label': 'Mellomlagring',
  /** Under the dataset menu's Auto option: the workspace's dataset, which it follows */
  'vision.options.dataset.auto.subtitle': 'Arbeidsområde-dataset: {{dataset}}',
  /** Shown in the dataset menu when the search matches no dataset */
  'vision.options.dataset.no-matches': 'Ingen dataset samsvarer',
  /** Heading of the dataset menu's datasets no workspace of this project uses */
  'vision.options.dataset.other-datasets': 'Andre dataset',
  /** Placeholder of the search field at the top of the dataset menu */
  'vision.options.dataset.search-placeholder': 'Søk i dataset',
  /** Heading of the dataset menu's datasets the other workspaces of this project use */
  'vision.options.dataset.workspace-datasets': 'Arbeidsområde-dataset',
  /** Label for the "Include content source map" switch */
  'vision.options.include-source-map': 'Ta med innhaldskjeldekart',
  /** Description for the "Include content source map" switch, in its info tooltip */
  'vision.options.include-source-map.description':
    'Legg til resultSourceMap i svaret, vist i fana Content Source Map.',
  /** Under the perspective menu's Auto option; the name is the navbar's perspective */
  'vision.options.perspective.auto.subtitle': 'Følgjer studioet: {{name}}',
  /** Under the perspective menu's API default option while the API version does not parse */
  'vision.options.perspective.default.subtitle': 'Det API-versjonen har som standard',
  /**
   * Under the perspective menu's API default option: the perspective the API applies to a query
   * without one, for the selected API version
   */
  'vision.options.perspective.default.subtitle-for-version':
    'Standard er {{perspective}} i API-versjon {{apiVersion}}',
  /** Names the help button beside the perspective menu, which explains perspectives */
  'vision.options.perspective.help': 'Om perspective',
  /** Heading of the perspective menu's group of perspectives only Vision offers */
  'vision.options.perspective.more': 'Fleire perspektiv',
  /** Shown in the perspective menu when the search matches no perspective */
  'vision.options.perspective.no-matches': 'Ingen perspektiv samsvarer',
  /**
   * Notice in Options while the API version is too old for any perspective, so queries go out
   * without one. The perspective is named as the perspective select names it; the required
   * version is the first one that takes perspectives.
   */
  'vision.options.perspective.not-sent':
    'Perspektivet {{perspective}} blir ikkje sendt: API-versjon {{apiVersion}} støttar ikkje perspektiv, så spørjingar køyrer utan. Bruk {{requiredApiVersion}} eller nyare for å bruke det.',
  /**
   * Notice in Options while the API version is too old for release perspectives (a pinned
   * release, scheduled drafts), so queries go out without a perspective. The required version is
   * the first one that takes releases in a perspective.
   */
  'vision.options.perspective.not-sent-release':
    'Perspektivet {{perspective}} blir ikkje sendt: API-versjon {{apiVersion}} støttar ikkje utgivingsperspektiv, så spørjingar køyrer utan. Bruk {{requiredApiVersion}} eller nyare for å bruke det.',
  /** Under the perspective menu's raw option */
  'vision.options.perspective.raw.subtitle':
    'Alle dokument slik dei er lagra, medrekna utkast og versjonar',
  /** Placeholder of the search field at the top of the perspective menu */
  'vision.options.perspective.search-placeholder': 'Søk i perspektiv',
  /** Label of the switch that sends queries to the API CDN */
  'vision.options.use-cdn': 'Bruk API CDN',
  /** Note in the API CDN switch's info tooltip while the studio signs in with a cookie */
  'vision.options.use-cdn.anonymous':
    'Studioet loggar deg inn med ein informasjonskapsel, som API CDN aldri får: det svarar som til ein anonym besøkjande, med det eit offentleg dataset viser.',
  /**
   * Why the API CDN is asked for but not used: the perspective is the one the perspective
   * select shows, such as "Global (drafts)"
   */
  'vision.options.use-cdn.blocked':
    'API CDN serverer ikkje utkast eller utgivingar, så spørjingar med perspektivet {{perspective}} går til API-et. Med published eller raw brukar dei CDN.',
  /** Heading of the notice shown while the perspective keeps queries off the API CDN */
  'vision.options.use-cdn.blocked.title': 'Spørjingar går til API-et, ikkje CDN',
  /** Description of the API CDN switch, in its info tooltip */
  'vision.options.use-cdn.description':
    'Sender spørjinga til API CDN, som useCdn: true i @sanity/client, med perspektiva published og raw: utkast og utgivingar går alltid til API-et. Svara blir bufra i opptil eitt minutt; Response-panelet viser når eit svar kom frå bufferet.',
  /** The short line under the API CDN switch; the rest is in its tooltip */
  'vision.options.use-cdn.summary': 'Bufra svar, for published og raw',
  /** Button in the API CDN notice switching the tab to the published perspective */
  'vision.options.use-cdn.use-published': 'Bruk publisert perspektiv',
  /** Label of the variant field */
  'vision.options.variant-label': 'Variant',
  /** Under the variant menu's Auto option; the name is the navbar's variant */
  'vision.options.variant.auto.subtitle': 'Følgjer studioet: {{name}}',
  /** Under the variant menu's Auto option while the navbar has no variant selected */
  'vision.options.variant.auto.subtitle-none': 'Følgjer studioet, som ikkje har valt nokon',
  /** Variant option sending no variant */
  'vision.options.variant.none': 'Ingen',
  /** Under the variant menu's None option */
  'vision.options.variant.none.subtitle': 'Spørjingar utan variant',
  /**
   * Accessible name of the chip in the request column's action bar while the tab queries another
   * dataset than the workspace; the chip shows a database icon and the dataset name
   */
  'vision.overrides.dataset.button': 'Dataset {{dataset}}',
  /** Tooltip of the dataset override chip */
  'vision.overrides.dataset.tooltip':
    'Datasettet {{dataset}} skil seg frå arbeidsområdets dataset {{workspaceDataset}}. Vel for å endre det i Options.',
  /**
   * Accessible name of the chip in the request column's action bar while the tab's perspective
   * differs from the navbar's; the chip shows the perspective menu's icon and the perspective name
   */
  'vision.overrides.perspective.button': 'Perspektiv {{perspective}}',
  /** Tooltip of the perspective override chip; both names as the perspective select shows them */
  'vision.overrides.perspective.tooltip':
    'Perspektivet {{perspective}} skil seg frå det globale perspektivet {{globalPerspective}}. Vel for å endre det i Options.',
  /** Chip in the request column's action bar while the tab sends no variant but the navbar has one */
  'vision.overrides.variant.button': 'Ingen variant',
  /** Tooltip of the variant override chip */
  'vision.overrides.variant.tooltip':
    'Spørjingar sender ingen variant, noko som skil seg frå den globale varianten {{variant}}. Vel for å endre det i Options.',
  /** Accessible label for collapsing a bottom panel */
  'vision.panel.collapse': 'Skjul panel',
  /** Label of the Delta tab in the response panel, which tests the query in delta mode */
  'vision.panel.delta': 'Delta',
  /** Accessible label for expanding a bottom panel */
  'vision.panel.expand': 'Utvid panel',
  /** Label of the "Explain" tab in the response panel: the query plan and an explanation */
  'vision.panel.explain': 'Forklar',
  /** Label of the Functions tab in the request panel */
  'vision.panel.functions': 'Funksjonar',
  /** Label of the "History" tab in the response panel */
  'vision.panel.history': 'Historikk',
  /** Label of the "Lint" tab in the request panel, listing the query's lint findings */
  'vision.panel.lint': 'Lint',
  /** Label of the Lint tab when the query has findings. `count` is how many */
  'vision.panel.lint-count': undefined, // 'Lint ({{count}})'
  /** Label of the Mutate tab in the response panel, which runs and applies mutations */
  'vision.panel.mutate': 'Muter',
  /** Label of the "Options" panel in the request column */
  'vision.panel.options': 'Val',
  /** Label of the "Response" tab in the response panel */
  'vision.panel.response': 'Svar',
  /** Label of the "Content Source Map" tab in the response panel */
  'vision.panel.source-map': 'Content Source Map',
  /** Button adding an item to a list param in the params form */
  'vision.params-form.add-item': 'Legg til element',
  /** Placeholder of a params form field that takes any JSON value */
  'vision.params-form.any-placeholder':
    'Kva som helst JSON-verdi; annan tekst blir send som ein streng',
  /** Accessible label of the button setting a param the query treats as optional to null */
  'vision.params-form.clear': 'Sett ${{name}} til null',
  /** Accessible label of the info icon showing a params form field's type and usages */
  'vision.params-form.details': 'Om ${{name}}',
  /** Shown in the params form when the query uses no params */
  'vision.params-form.empty':
    'Spørjinga bruker ingen parametrar. Kvar $name i ho får eit felt her.',
  /** Shown in the params form while the params JSON cannot be parsed */
  'vision.params-form.invalid-json':
    'Parametrane er ikkje gyldig JSON. Rett dei i JSON-visninga for å redigere dei her.',
  /** A boolean param's value is not true or false; it is sent anyway */
  'vision.params-form.invalid.boolean': 'Ikkje true eller false; sendt som {{value}}',
  /** A document type param's value is not a document type of the workspace; it is sent anyway */
  'vision.params-form.invalid.document-type':
    'Ikkje ein dokumenttype i dette arbeidsområdet; sendt likevel',
  /** A whole number param (a slice bound, a count, a field of whole numbers) holds a fraction */
  'vision.params-form.invalid.integer': 'Ikkje eit heiltal; sendt likevel',
  /** A list param's value is not a list; it is sent anyway */
  'vision.params-form.invalid.list': 'Ikkje ei liste; sendt som {{value}}',
  /** A number param's value is above the largest value the query or the schema takes */
  'vision.params-form.invalid.max': 'Meir enn {{max}}; sendt likevel',
  /** A number param's value is below the smallest value the query or the schema takes */
  'vision.params-form.invalid.min': 'Mindre enn {{min}}; sendt likevel',
  /** A number param's value is not a number; it is sent anyway */
  'vision.params-form.invalid.number': 'Ikkje eit tal; sendt som tekst',
  /** A param's value is not one of the values the schema allows; it is sent anyway */
  'vision.params-form.invalid.option': 'Ikkje ein av dei kjende verdiane; sendt likevel',
  /** A text param's value is not text; it is sent anyway */
  'vision.params-form.invalid.string': 'Ikkje tekst; sendt som {{value}}',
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
    'Typane kjem berre frå spørjinga: Skjemaet til arbeidsområdet kunne ikkje lesast.',
  /** Shown in the params form while the params JSON is valid but not an object, such as a list; fields would replace it */
  'vision.params-form.not-an-object':
    'Parameterane er ikkje eit JSON-objekt, så dei blir sende som {}. Endre dei til eit objekt i JSON-visinga for å redigere dei her.',
  /** Placeholder of a params form field without a value, and the state of an unset boolean */
  'vision.params-form.not-set': 'Ikkje sett',
  /** Placeholder of a params form field whose param is null; typing sends text instead */
  'vision.params-form.null': 'null',
  /** Accessible label of the preview of an object param, which opens a dialog to edit its keys */
  'vision.params-form.object.edit': 'Rediger {{name}}',
  /** In the dialog of an object param whose keys are neither read by the query nor set */
  'vision.params-form.object.empty':
    'Spørjinga les ingen nøklar i denne parameteren. Bruk parameter-JSON for å leggje til nokre.',
  /** Button removing a param the query does not use from the params */
  'vision.params-form.remove': 'Fjern',
  /** Button removing every param the query does not use from the params */
  'vision.params-form.remove-all': 'Fjern alle',
  /** Accessible label of the button removing an item from a list param */
  'vision.params-form.remove-item': 'Fjern element',
  /** Tooltip of the alert icon of a params form field whose param has no value */
  'vision.params-form.required': 'Spørjinga feilar til denne parameteren har ein verdi',
  /** Shown in the params form when the query does not parse */
  'vision.params-form.syntax-error':
    'Spørjinga let seg ikkje tolke, så parameterane blir viste utan typar.',
  /** In the details tooltip of a params form field: the type of value the query expects */
  'vision.params-form.type-detail': 'type: {{type}}',
  /** Type hint of a params form field: any JSON value */
  'vision.params-form.type.any': 'kva som helst JSON-verdi',
  /** Type hint of a params form field: true or false */
  'vision.params-form.type.boolean': 'sant eller usant',
  /** Type hint of a params form field: an ISO 8601 date and time */
  'vision.params-form.type.datetime': 'dato og tid (ISO 8601)',
  /** Type hint of a params form field: a document ID */
  'vision.params-form.type.document-id': 'dokument-ID',
  /** Type hint of a params form field: one of the workspace's document types */
  'vision.params-form.type.document-type': 'dokumenttype',
  /** Type hint of a params form field: a whole number */
  'vision.params-form.type.integer': 'heiltal',
  /** Type hint of a params form field: a list of values */
  'vision.params-form.type.list': 'liste, kvar {{type}}',
  /** Type hint of a params form field: a number with a largest value */
  'vision.params-form.type.max': '{{type}}, høgst {{max}}',
  /** Type hint of a params form field: a number with a smallest value */
  'vision.params-form.type.min': '{{type}}, minst {{min}}',
  /** Type hint of a params form field: a number */
  'vision.params-form.type.number': 'tal',
  /** Type hint of a params form field: an object whose keys the query reads */
  'vision.params-form.type.object': 'objekt',
  /** Type hint of a params form field: one of the values the schema allows */
  'vision.params-form.type.options': undefined, // '{{type}}, one of {{count}} values'
  /** Type hint of a params form field: a number between a smallest and a largest value */
  'vision.params-form.type.range': '{{type}}, frå {{min}} til {{max}}',
  /** Type hint of a params form field: text */
  'vision.params-form.type.string': 'tekst',
  /** Accessible label of the info icon by the unused params heading, about where types come from */
  'vision.params-form.types-details': 'Om parametertypane',
  /** Heading of the params the query does not use, listed in the params form */
  'vision.params-form.unused': 'Ikkje brukt av spørjinga',
  /** Before the expressions that use a param, in the params form */
  'vision.params-form.used-in': 'Brukt i',
  /** Accessible label of the `…` menu next to the params view tabs */
  'vision.params.actions': 'Parameterhandlingar',
  /** Accessible label of the button next to the params view tabs that copies the params */
  'vision.params.copy': 'Kopier parameterar',
  /** Accessible name of the params JSON editor */
  'vision.params.editor': 'Spørjeparameterar, JSON',
  /** Menu item in the params `…` menu exporting TypeScript types for the params */
  'vision.params.export-typescript': 'Eksporter TypeScript…',
  /** Tooltip of the params export menu items when the query uses no params */
  'vision.params.export-unavailable': 'Spørjinga bruker ingen parameterar å eksportere typar for',
  /** Menu item in the params `…` menu exporting a Zod schema for the params */
  'vision.params.export-zod': 'Eksporter Zod…',
  /** Note at the top of the dialog exporting types for the params */
  'vision.params.export.source':
    'Utleidd frå korleis spørjinga bruker kvar parameter, mot skjemaet i arbeidsområdet, på same måte som parameterskjemaet typar dei.',
  /** Shown in the params export dialog when the workspace schema could not be read */
  'vision.params.export.source-no-schema':
    'Utleidd frå korleis spørjinga bruker kvar parameter. Skjemaet i arbeidsområdet kunne ikkje lesast, så parameterar som er samanlikna med felt, er berre typa så langt spørjinga viser.',
  /** Caution in the params export dialog when the query does not parse */
  'vision.params.export.syntax-error':
    'Spørjinga kan ikkje tolkast, så parameterane er typa som unknown til ho kan det.',
  /** Title of the dialog exporting TypeScript types for the params */
  'vision.params.export.title-typescript': 'Eksporter parameterar som TypeScript',
  /** Title of the dialog exporting a Zod schema for the params */
  'vision.params.export.title-zod': 'Eksporter parameterar som Zod',
  /** Accessible label of the button next to the params view menu that reformats the params JSON */
  'vision.params.format': 'Formater parameterar',
  /** Accessible label of the params view dropdown, with the view it shows such as JSON */
  'vision.params.view.button': 'Rediger parameterar som: {{view}}',
  /** Menu item editing the params as a form inferred from the query */
  'vision.params.view.form': 'Skjema',
  /** Menu item editing the params as JSON */
  'vision.params.view.json': 'JSON',
  /** Accessible label of the menu switching how the params are edited */
  'vision.params.view.label': 'Rediger parameterar som',
  /** Toast shown after a query URL was pasted and loaded into the tab */
  'vision.paste.parsed': 'Lasta spørjing frå innlimt URL',
  /** Toast shown after a curl command for a query was pasted and loaded into the tab */
  'vision.paste.parsed-curl': 'Lasta spørjing frå innlimt cURL-kommando',
  /** Toast shown when a pasted URL used a content variant the tab does not send */
  'vision.paste.unavailable-variant':
    'Den innlimte URL-en brukte varianten «{{variant}}». Vel han i navigasjonsfeltet for å køyre spørjinga med han.',
  /** Toast shown when the dataset of a pasted URL is not available here */
  'vision.paste.unknown-dataset':
    'Datasettet «{{dataset}}» i den innlimte URL-en er ikkje tilgjengeleg her, så det gjeldande blir behalde.',
  /** Toast shown when the perspective of a pasted URL cannot be used */
  'vision.paste.unsupported-perspective':
    'Perspektivet i den innlimte URL-en er ikkje støtta her, så det noverande blir behalde.',
  /** Toast shown when a pasted URL used a content variant, but this workspace has variants switched off */
  'vision.paste.variants-disabled':
    'Den innlimte URL-en brukte variantEn «{{variant}}»; denne arbeidsflata har variantar slått av, så spørjinga køyrer utan.',
  /** Accessible label for the query actions menu */
  'vision.query.actions': 'Spørjehandlingar',
  /** Tooltip when automatic refetching is not available for the API version */
  'vision.query.auto-refetch.unsupported':
    'Automatisk henting på nytt krev API-versjon v2021-03-25 eller nyare.',
  /** Accessible label of the button in the query editor's corner that copies the query */
  'vision.query.copy': 'Kopier spørjing',
  /** Accessible name of the query editor */
  'vision.query.editor': 'GROQ query',
  /** Menu item opening the export query dialog */
  'vision.query.export': 'Eksporter spørjing…',
  /** Accessible label of the button in the query editor's corner that reformats the query */
  'vision.query.format': 'Formater spørjing',
  /** Toast shown when the query could not be reformatted */
  'vision.query.prettify.failed': 'Kunne ikkje formatere spørjinga',
  /** The Fetch button while a fetch is running, stopping it; paired with Stop live */
  'vision.query.stop': 'Stopp',
  /** Tooltip and accessible label of the Stop button, which stops the running fetch only */
  'vision.query.stop.description': 'Stopp henting',
  /**
   * Button next to Fetch in the classic tool that switches to the redesigned one
   * @deprecated no longer in use
   */
  'vision.redesign.try': 'Prøv den nye utforminga',
  /**
   * Tooltip of the button next to Fetch in the classic tool that switches to the redesign
   * @deprecated no longer in use
   */
  'vision.redesign.try.description':
    'Byt til den omdesigna Vision, i beta. Du kan byte tilbake når som helst frå sidestolpen.',
  /** Empty state of the response panel before anything was fetched */
  'vision.response.empty': 'Ingenting henta enno',
  /** Label for the payload size in the response tab */
  'vision.response.payload-size': 'Storleik på nyttelast',
  /** Label for the sync tags in the response tab */
  'vision.response.sync-tags': 'Synkroniseringstaggar',
  /** Shown when the response carried no sync tags */
  'vision.response.sync-tags.none': 'Ingen synkroniseringstaggar i svaret',
  /** Tooltip of a sync tag that stands for the whole of another dataset, read through a cross-dataset reference */
  'vision.response.sync-tags.other-dataset':
    'Denne taggen dekkjer heile dataset «{{dataset}}», lese gjennom ein kryss-dataset-referanse. Med Sanity Live eller live fetch utløyser kvar endring i det datasettet ei ny henting.',
  /** Under the sync tags when some of them stand for nothing the lookup could find */
  'vision.response.sync-tags.partly-resolved': undefined, // '{{count}} of {{total}} sync tags could not be resolved and are shown as they came.'
  /** Under the sync tags when looking up what they stand for failed */
  'vision.response.sync-tags.resolve-failed':
    'Kunne ikkje løyse opp synkroniseringstaggane: {{message}}',
  /** Under the sync tags while the lookup of what they stand for is running */
  'vision.response.sync-tags.resolving': 'Løyser opp synkroniseringstaggar…',
  /** Tooltip of the Sync tags label while it shows what the tags stand for */
  'vision.response.sync-tags.show-raw': 'Vis synkroniseringstaggane slik dei kom',
  /** Tooltip of the Sync tags label while it shows the tags as they came */
  'vision.response.sync-tags.show-resolved': 'Vis kva synkroniseringstaggane står for',
  /** Tooltip of a sync tag the lookup could not resolve */
  'vision.response.sync-tags.unresolved':
    'Ikkje løyst: ingen type, slug, dokument eller dataset som spørjinga samanliknar eller les svarte med denne taggen innanfor dei {{budget}} prøvane til oppslaget.',
  /** Tooltip of the sync tag that stands for the whole dataset, the `*` or `ALL` tag */
  'vision.response.sync-tags.wildcard':
    'Denne taggen dekkjer heile datasettet. Med Sanity Live eller live fetch utløyser kvar endring i datasettet ei ny henting.',
  /** Under the query URL when the request went out as a POST body rather than that URL */
  'vision.response.url.sent-as-post':
    'Sendt som POST-innhald: spørjinga og parametrane er for lange for ein URL, så @sanity/client sende dei som JSON. Viss du limer inn denne URL-en i Vision, lastar spørjinga framleis.',
  /** Toast shown after the whole result was copied from the result tree or graph */
  'vision.result.copied': 'Resultatet er kopiert til utklippstavla',
  /** Toast shown after a value in the result was copied, with its path such as [0].author.name */
  'vision.result.copied-value': 'Kopierte {{path}}',
  /**
   * Button in the result's action bar copying the result as JSON
   * @deprecated no longer in use
   */
  'vision.result.copy': 'Kopier resultat',
  /** Button next to each property in the result tree, copying its value */
  'vision.result.copy-value': 'Kopier verdi',
  /** Toast confirming the document list copied a document's ID */
  'vision.result.documents.copied-id': 'Kopierte {{id}}',
  /** Button on a row of the document list copying the document's ID */
  'vision.result.documents.copy-id': 'Kopier ID',
  /** Empty state of a document list whose result lists no documents */
  'vision.result.documents.empty': 'Resultatet inneheld ingen dokument',
  /** Button in the document list that has Agent Actions change the query for the list to show it */
  'vision.result.documents.fit': 'Oppdater spørjinga med KI',
  /** Shown beside the button over a list whose rows lack attributes the list shows, which it names */
  'vision.result.documents.fit.description':
    'Desse radene har ikkje {{fields}}. Agent Actions kan leggje dei til i spørjinga og behalde filteret og kommentarane; kvart forsøk brukar éin KI-kreditt.',
  /** Shown under the expected shape when the result is not a document list */
  'vision.result.documents.fit.description-invalid':
    'Agent Actions kan endre spørjinga slik at ho listar dokument og behald filteret og kommentarane; kvart forsøk brukar éin KI-kreditt.',
  /** Shown when the query could not be changed for the document list, above the reason */
  'vision.result.documents.fit.failed': 'Spørjinga kunne ikkje oppdaterast',
  /** Shown while the first attempt at the query for the document list is written */
  'vision.result.documents.fit.progress': 'Oppdaterer spørjinga for lista…',
  /** Shown when some items of the result have no _id, with how many and how many items there are */
  'vision.result.documents.invalid.missing-id': undefined, // '{{count}} of {{total}} items have no _id, so Documents cannot list them. _id is required. _type, title, subtitle and media are optional. Expected shape:'
  /** Shown when the result is not an array, so Documents cannot list it */
  'vision.result.documents.invalid.not-array':
    'Dette resultatet er ikkje ein array, så Documents kan ikkje vise det som liste. _id er påkravd. _type, title, subtitle og media er valfrie. Forventa form:',
  /** Button on a row of the document list opening the document in a new browser tab */
  'vision.result.documents.open-new-tab': 'Opne i ny fane',
  /** Tooltip and accessible label of the button after an `_id` or `_ref` in the result tree, opening that document */
  'vision.result.edit-document': 'Rediger dokument',
  /** Accessible name of the read-only editor showing the result as JSON */
  'vision.result.editor': 'Resultat, JSON',
  /** Empty state of the result view */
  'vision.result.empty': 'Køyr spørjinga for å sjå resultatet her',
  /** Menu item saving the result as a CSV file */
  'vision.result.export-csv': 'Lagre som CSV…',
  /** Menu item saving the result as a JSON file */
  'vision.result.export-json': 'Lagre som JSON…',
  /** Menu item opening the TypeScript export dialog */
  'vision.result.export-typescript': 'Eksporter TypeScript…',
  /** Menu item opening the Zod export dialog */
  'vision.result.export-zod': 'Eksporter Zod…',
  /** Button on a graph node hiding the objects and arrays it holds */
  'vision.result.graph.collapse': 'Skjul innhaldet',
  /** Button on a collapsed graph node showing the objects and arrays it holds again */
  'vision.result.graph.expand': undefined, // 'Show the {{count}} objects and arrays it holds'
  /** Button fitting the whole graph in view */
  'vision.result.graph.fit': 'Tilpass til vising',
  /** Accessible label of the graph, saying how to move around in it */
  'vision.result.graph.label':
    'Resultatgraf: dra for å flytte, rull for å zoome; når grafen har fokus, flyttar piltastane, + og - zoomar, og 0 tilpassar',
  /** Ends the note on a graph that leaves part of this result out */
  'vision.result.graph.left-out-hint': 'Tre- og JSON-visingane viser alt.',
  /** The last row of a graph node with more entries than it lists */
  'vision.result.graph.more': undefined, // '… {{count}} more'
  /** Note on a graph of a result with more objects and arrays than it draws */
  'vision.result.graph.node-limit': 'Berre dei første {{nodes}} objekta og listene er teikna.',
  /**
   * Note on a graph whose objects or arrays have more entries than it lists; the nodes are the
   * ones in this result, each with its number of entries
   */
  'vision.result.graph.partial': 'Berre dei første {{rows}} oppføringane er viste for {{nodes}}.',
  /** After the objects and arrays the note names, how many more list only their first entries */
  'vision.result.graph.partial.more': undefined, // 'and {{count}} more'
  /** An object or array in the note, with how many entries it has (always more than listed) */
  'vision.result.graph.partial.node': '{{name}} ({{entries}} oppføringar)',
  /** Title of the graph node of the result itself */
  'vision.result.graph.root': 'resultat',
  /** Button zooming into the graph */
  'vision.result.graph.zoom-in': 'Zoom inn',
  /** Button zooming out of the graph */
  'vision.result.graph.zoom-out': 'Zoom ut',
  /** Tooltip and accessible label of the result header's menu of export and save options */
  'vision.result.more-actions': 'Fleire handlingar',
  /** Accessible label of the result view dropdown, with the view it shows such as JSON */
  'vision.result.view.button': 'Resultatvising: {{view}}',
  /** View listing a result shaped `*[]{_id, _type, title?, subtitle?, media?}` as document previews */
  'vision.result.view.documents': 'Dokument',
  /** View showing the result as a graph of its objects and arrays */
  'vision.result.view.graph': 'Graf',
  /** View showing the result as indented JSON text, to select and copy from */
  'vision.result.view.json': 'JSON',
  /** Accessible label of the menu that switches how the result shows */
  'vision.result.view.label': 'Resultatvising',
  /** View showing the result as a tree to browse */
  'vision.result.view.tree': 'Tre',
  /** Empty state of the Shared tabs and Restore tabs drawers when the search matches nothing */
  'vision.saved.empty-search': 'Ingen faner samsvarer med søket ditt',
  /** Toast shown when a shared link names an API version that does not exist */
  'vision.saved.link-invalid-api-version':
    'Denne delte lenkja kunne ikkje opnast: «{{apiVersion}}» er ikkje ein gyldig API-versjon.',
  /** Toast shown when a shared link has a parameter whose value is not valid JSON */
  'vision.saved.link-invalid-params':
    'Denne delte lenkja kunne ikkje opnast: verdien til parameteren «{{param}}» er ikkje gyldig JSON.',
  /** Toast shown when a shared link carries no query */
  'vision.saved.link-missing-query':
    'Denne delte lenkja kunne ikkje opnast: ho har ingen spørring.',
  /** Toast shown when a shared link is not the URL of a Content Lake query */
  'vision.saved.link-not-a-query-url':
    'Denne delte lenkja kunne ikkje opnast: ho er ikkje URL-en til ein spørring.',
  /** Menu item loading a shared tab into the active tab */
  'vision.saved.load-in-current-tab': 'Last inn i gjeldande fane',
  /** Menu item opening a shared tab in a new tab */
  'vision.saved.open-in-new-tab': 'Opne i ny fane',
  /** Toast shown when saved queries were opened as tabs, which happens once in each browser */
  'vision.saved.opened-as-tabs': undefined, // 'Saved queries opened as tabs: {{count}}'
  /** Menu item renaming a shared tab */
  'vision.saved.rename': 'Gi nytt namn',
  /** Toast shown when an opened shared tab used a content variant the tab does not send */
  'vision.saved.unavailable-variant':
    'Denne delte fana brukte varianten «{{variant}}». Vel han i navigasjonslinja for å køyre spørringa med han.',
  /** Toast shown when an opened shared tab names a dataset that is not available here */
  'vision.saved.unknown-dataset':
    'Datasettet «{{dataset}}» frå denne delte fana er ikkje tilgjengeleg her, så det gjeldande blir behalde.',
  /** Toast shown when an opened shared tab used a content variant, but this workspace has variants switched off */
  'vision.saved.variants-disabled':
    'Denne delte fana brukte varianten «{{variant}}». Denne arbeidsflata har variantar slått av, så spørringa køyrer utan han.',
  /** Completion detail of a document type name without a title, in `_type == "…"` */
  'vision.schema.editor.document-type': 'Dokumenttype',
  /** Under a field's type in its completion info and hover: the schema types that declare it */
  'vision.schema.editor.field-of': 'Felt i {{types}}',
  /** Link at the end of an operator's hover documentation in the query editor */
  'vision.schema.editor.operator-reference': 'Referanse for GROQ-operatorar',
  /** Under a param's type in its hover, when the params give it no value yet */
  'vision.schema.editor.param-not-set':
    'Ingen verdi i parametrane enno; forventa ut frå korleis spørjinga brukar han',
  /** Under a param's type in its hover: the type is its value in the params */
  'vision.schema.editor.param-value': 'Verdien i parametrane',
  /** Completion detail of the fields every document or reference has (`_id`, `_ref`) */
  'vision.schema.editor.system-field': 'Systemfelt',
  /** Explains the settings that switch Vision's AI features off */
  'vision.settings.ai.description':
    'Desse funksjonane skriv med Sanity Agent Actions og brukar KI-kreditta til organisasjonen din. Slå av dei du ikkje vil ha; valet blir lagra i denne nettlesaren.',
  /** Switch in the settings for editing queries with Agent Actions */
  'vision.settings.ai.edit-query': 'Rediger spørjingar',
  /** Description of the switch for editing queries with Agent Actions */
  'vision.settings.ai.edit-query.description': 'Rediger endrar spørjinga slik du beskriv.',
  /** Switch in the settings that turns every AI feature on or off */
  'vision.settings.ai.enabled': 'Bruk KI-funksjonar',
  /** Switch in the settings for explaining queries with Agent Actions */
  'vision.settings.ai.explain-query': 'Forklar spørjingar',
  /** Description of the switch for explaining queries with Agent Actions */
  'vision.settings.ai.explain-query.description':
    'Forklar dette for meg i Explain-panelet. Spørjeplanen er framleis tilgjengeleg.',
  /** Switch in the settings for fixing lint problems with Agent Actions */
  'vision.settings.ai.fix-lint': 'Rett lint-problem',
  /** Description of the switch for fixing lint problems with Agent Actions */
  'vision.settings.ai.fix-lint.description':
    'Fix with AI i Lint-panelet rettar problema som linteren fann.',
  /** Switch in the settings for generating mutations with Agent Actions */
  'vision.settings.ai.generate-mutations': 'Generer mutasjonar',
  /** Description of the switch for generating mutations with Agent Actions */
  'vision.settings.ai.generate-mutations.description':
    'Generate i Mutate-panelet skriv mutasjonar ut frå ei skildring.',
  /** Switch in the settings for generating queries with Agent Actions */
  'vision.settings.ai.generate-query': 'Generer spørjingar',
  /** Description of the switch for generating queries with Agent Actions */
  'vision.settings.ai.generate-query.description': 'Generate skriv spørjinga ut frå ei skildring.',
  /** Title of the settings that switch Vision's AI features off */
  'vision.settings.ai.title': 'KI-funksjonar',
  /** Button in the settings dialog that clears the stored state */
  'vision.settings.clear-storage': 'Tøm lagring',
  /** Confirmation button for clearing the storage */
  'vision.settings.clear-storage.confirm': 'Ja, tøm lagring',
  /** Explanation of what clearing the storage does */
  'vision.settings.clear-storage.description':
    'Slettar funksjonsbiblioteket og dei lukka fanene, og nullstiller dei opne fanene og desse standardverdiane i denne nettlesaren. Delte faner blir behaldne.',
  /** Toast shown after the storage was cleared */
  'vision.settings.clear-storage.success': 'Lagringa er tømd',
  /** Explanation at the top of the settings dialog */
  'vision.settings.description': 'Standardverdiar for nye faner. Opne faner behald sine eigne val.',
  /** Switch in the settings that reformats a prettified query when the query editor is resized */
  'vision.settings.editor.auto-format-on-resize': 'Autoformater GROQ ved endra storleik',
  /** Description of the switch that reformats a prettified query when the query editor is resized */
  'vision.settings.editor.auto-format-on-resize.description':
    'Når spørjeredigeringsvindauget blir breiare eller smalare, blir ei spørjing som er sett opp med Prettify, sett opp på nytt for den nye breidda. Spørjingar du har formatert sjølv, blir ikkje endra.',
  /** Title of the settings section about the query editor */
  'vision.settings.editor.title': 'Spørjeredigering',
  /** Explains the settings that pick the snippets of the Export query dialog and their order */
  'vision.settings.export-snippets.description':
    'Utdraga som Eksporter spørjing-dialogen tilbyr, som faner i denne rekkjefølgja. Slå av dei du ikkje bruker; valet vert lagra i denne nettlesaren.',
  /** Accessible label of the button that moves an export snippet one tab later */
  'vision.settings.export-snippets.move-down': 'Flytt {{snippet}} ned',
  /** Accessible label of the button that moves an export snippet one tab earlier */
  'vision.settings.export-snippets.move-up': 'Flytt {{snippet}} opp',
  /** Button that shows every export snippet again, in the default order */
  'vision.settings.export-snippets.reset': 'Tilbakestill til standard',
  /** Title of the settings that pick the snippets of the Export query dialog */
  'vision.settings.export-snippets.title': 'Eksporter utdrag',
  /** Explains the setting listing the fields left out of History diffs */
  'vision.settings.history-diff.description':
    'Ein feltsti per linje. Ein sti passar på kva som helst djup i eit resultat, så _rev skjuler revisjonen til kvart dokument i det. Kvar diff kan framleis vise dei.',
  /** Button restoring the default fields left out of History diffs */
  'vision.settings.history-diff.reset': 'Tilbakestill til standard',
  /** Label of the setting listing the fields left out of History diffs */
  'vision.settings.history-diff.title': 'Felt skjulte frå historikk-diffar',
  /** Switch in the settings that lets the Sync tags row show what each tag stands for */
  'vision.settings.response.resolve-sync-tags': 'Løys opp synkroniseringsmerke',
  /** Description of the switch that lets the Sync tags row show what each tag stands for */
  'vision.settings.response.resolve-sync-tags.description':
    'Vis dokumenta kvart synkroniseringsmerke i svarpanelet står for: alle dokument, ein type, ein id eller ein slug. Klikk på Synkroniseringsmerke for å byte til merka slik dei kom. Å finne dokumenta sender nokre ekstra spørjingar til dataset-et svaret kom frå.',
  /** Title of the settings section about the Response panel */
  'vision.settings.response.title': 'Svarpanel',
  /** Switch in the settings that turns the Content Source Map features on */
  'vision.settings.source-map.enabled': 'Content Source Map-funksjonar',
  /** Description of the switch in the settings that turns the Content Source Map features on */
  'vision.settings.source-map.enabled.description':
    'Viser alternativet «Include content source map» og fana Content Source Map. Når det er av, ber spørjingar og Eksporter spørjing-utdrag aldri om eit source map.',
  /** Label of the setting picking the `resultSourceMap` value queries send */
  'vision.settings.source-map.format': 'Source map-format',
  /** Option of the content source map format setting: `resultSourceMap: true` */
  'vision.settings.source-map.format.default': 'Standard (true)',
  /** Description of the setting picking the `resultSourceMap` value queries send */
  'vision.settings.source-map.format.description':
    'Verdien av resultSourceMap som vert sendt når ei spørjing ber om eit source map: med «Include content source map» på, frå Fetch source map, og i Eksporter spørjing-utdraga.',
  /** Option of the content source map format setting: `resultSourceMap: 'withKeyArraySelector'` */
  'vision.settings.source-map.format.with-key-array-selector':
    'Matriseelement etter _key (withKeyArraySelector)',
  /** Title of the settings section about Content Source Maps */
  'vision.settings.source-map.title': 'Content Source Map',
  /** Title of the settings dialog */
  'vision.settings.title': 'Innstillingar',
  /** Empty state of the shared tabs panel */
  'vision.shared.empty':
    'Ingen delte faner enno. For å dele ei med alle som bruker dette dataset-et, bruk Del fane i Fleire handlingar-menyen over spørjinga.',
  /** Shortcut description: close dialogs and menus */
  'vision.shortcuts.close': 'Lat att dialogar og menyar',
  /** Shortcut description: close the query tab that is showing */
  'vision.shortcuts.close-tab': 'Lat att den gjeldande fana',
  /** Shortcut that lists the functions matching the name being typed in the query editor */
  'vision.shortcuts.complete': 'Fullfør eit funksjonsnamn',
  /** Shortcut description: copy the query, or the params while they have focus */
  'vision.shortcuts.copy-query': 'Kopier spørjinga, eller parameterne når dei har fokus',
  /** Shortcut that turns the selected projection, or the one around the cursor, into a custom function */
  'vision.shortcuts.extract-function': 'Trekk ut projeksjonen ved markøren til ein funksjon',
  /** Shortcut description: run the query */
  'vision.shortcuts.fetch': 'Hent spørjinga',
  /**
   * Note under the editor shortcuts in the keyboard shortcuts dialog. Tab indents inside the code
   * editors, so the keyboard needs another way out of them
   */
  'vision.shortcuts.leave-editor':
    'Tab rykkjer inn i ein redigerar. For å forlate ein med tastaturet, trykk Esc, deretter Tab eller Shift+Tab innan to sekund.',
  /** Shortcut description: open a new query tab */
  'vision.shortcuts.new-tab': 'Opne ei ny fane',
  /** Shortcut description: move the cursor to the next lint finding in the query editor */
  'vision.shortcuts.next-finding': 'Hopp til neste lint-funn',
  /** Shortcut description: show the query tab after the current one, the first after the last */
  'vision.shortcuts.next-tab': 'Gå til neste fane',
  /** Shortcut description: reformat the query, or the params JSON while it has focus */
  'vision.shortcuts.prettify': 'Formater spørjinga, eller parameter-JSON-en når han har fokus',
  /** Shortcut description: show the query tab before the current one, the last before the first */
  'vision.shortcuts.previous-tab': 'Gå til førre fane',
  /**
   * Note under the tab shortcuts in the keyboard shortcuts dialog. Browsers keep VS Code's keys
   * for their own tabs, except in an app window, which has none; `keys` lists them, eg "⌘+N, ⌘+W"
   */
  'vision.shortcuts.tabs-app-window':
    'Tastane til VS Code for faner fungerer òg i eit installert appvindauge: {{keys}}',
  /** Title of the keyboard shortcuts dialog */
  'vision.shortcuts.title': 'Tastatursnarvegar',
  /** Sidebar item and drawer title for the tabs closed in the last 30 days, which can be reopened */
  'vision.sidebar.closed-tabs': 'Gjenopprett faner',
  /** Sidebar toggle: show icons only */
  'vision.sidebar.collapse': 'Skjul sidepanel',
  /** Sidebar toggle: show labels next to the icons */
  'vision.sidebar.expand': 'Utvid sidepanel',
  /** Accessible label for the sidebar navigation */
  'vision.sidebar.label': 'Vision-sidepanel',
  /** Sidebar item opening the settings dialog */
  'vision.sidebar.settings': 'Innstillingar',
  /** Sidebar item and drawer title for shared tabs, the tabs stored as shared queries */
  'vision.sidebar.shared-queries': 'Delte faner',
  /** Sidebar item opening the keyboard shortcuts dialog */
  'vision.sidebar.shortcuts': 'Tastatursnarvegar',
  /** Accessible name of the read-only editor showing the content source map as JSON */
  'vision.source-map.editor': 'Content source map, JSON',
  /** Empty state of the content source map panel */
  'vision.source-map.empty': 'Dette svaret har ingen content source map.',
  /** Empty state of the content source map panel after "Fetch source map" came back without one */
  'vision.source-map.empty-after-fetch': 'Spørjinga kom attende utan content source map.',
  /** Button in the content source map panel that runs the query once with a source map */
  'vision.source-map.fetch': 'Hent source map',
  /** Explains the "Fetch source map" button */
  'vision.source-map.fetch.description':
    'Køyrer spørjinga éin gong med source map, berre for denne fana. Resultatet og vala dine blir som dei er.',
  /** Shown when "Fetch source map" failed; `message` is the error */
  'vision.source-map.fetch.error': 'Kunne ikkje hente source map: {{message}}',
  /** Explains the "Include content source map" option, next to the button that shows it */
  'vision.source-map.include-hint':
    'For å få source map med kvar henting, slå på "Include content source map" i Options. Export query-snuttane ber då om eitt òg.',
  /** Beside the content source map's view menu, when the map came from "Fetch source map" */
  'vision.source-map.one-off': 'Henta éin gong, fram til neste henting',
  /** Button in the content source map panel that opens Options on "Include content source map" */
  'vision.source-map.show-option': 'Vis val',
  /** Accessible label of the divider between the result and the response details panel */
  'vision.split.bottom-panel':
    'Endre storleiken på panelet med svardetaljar: dra eller bruk piltastane; Home og End går til grensene, Enter nullstiller',
  /** Accessible label of the divider between the query editor and the params */
  'vision.split.query-params':
    'Endre storleiken på spørjinga og parametrane: dra eller bruk piltastane; Home og End går til grensene, Enter nullstiller',
  /** Accessible label of the divider between the query editor and the request details panel */
  'vision.split.request-bottom-panel':
    'Endre storleiken på panelet med førespurnadsdetaljar: dra eller bruk piltastane; Home og End går til grensene, Enter nullstiller',
  /** Accessible label of the divider between the request and response panes */
  'vision.split.request-response':
    'Endre storleiken på førespurnads- og svarpanela: dra eller bruk piltastane; Home og End går til grensene, Enter nullstiller',
  /** Toast shown when the tab being shared is the same query as one already shared */
  'vision.tabs.already-shared': 'Denne fana er allereie delt',
  /** Accessible label for the button closing a query tab */
  'vision.tabs.close-tab': 'Lukk fane',
  /** Accessible label for the list of query tabs */
  'vision.tabs.label': 'Spørjefaner',
  /** Accessible label for the button opening a new query tab */
  'vision.tabs.new-tab': 'Ny fane',
  /**
   * Menu item sharing a tab with everyone using the dataset, or sharing a shared tab again after
   * it changed, and the title of the dialog confirming a first share
   */
  'vision.tabs.share': 'Del fane',
  /** Toast shown when sharing a tab failed */
  'vision.tabs.share-failed': 'Kunne ikkje dele fana',
  /** Toast shown when a tab was shared */
  'vision.tabs.share-success': 'Fana er delt',
  /** Toast shown when a shared tab was shared again, replacing what was shared */
  'vision.tabs.share-update-success': 'Den delte fana er oppdatert',
  /** Accessible label of the icon marking a tab the user shared */
  'vision.tabs.shared': 'Delt fane',
  /** Toast shown when edits to a shared tab could not be saved, so they are undone */
  'vision.tabs.sync-failed': 'Kunne ikkje lagre endringane dine i den delte fana',
  /** Placeholder of the input renaming a tab */
  'vision.tabs.title-placeholder': 'Fanetittel',
  /** Menu item that stops sharing a tab: the tab stays open, only for the user who shared it */
  'vision.tabs.unshare': 'Slutt å dele fane',
  /** Toast shown when unsharing a tab failed */
  'vision.tabs.unshare-failed': 'Kunne ikkje slutte å dele fana',
  /** Toast shown when a tab was unshared */
  'vision.tabs.unshare-success': 'Fana er ikkje lenger delt',
  /** Title of a tab whose query is still empty */
  'vision.tabs.untitled': 'Spørjing utan namn',
  /** Title the browser shows for the WebMCP tool that lints a query */
  'vision.webmcp.check-query': 'Sjekk ei GROQ-spørjing i Vision',
  /** Title the browser shows for the WebMCP tool that describes the workspace schema */
  'vision.webmcp.describe-schema': 'Beskriv skjemaet i Vision',
  /** Title the browser shows for the WebMCP tool that returns a query plan */
  'vision.webmcp.explain-query': 'Forklar ei GROQ-spørjing i Vision',
  /** Title the browser shows for the WebMCP tool that reads the active Vision tab */
  'vision.webmcp.get-state': 'Les den opne Vision-fana',
  /** Title the browser shows for the WebMCP tool that opens a query in a new tab */
  'vision.webmcp.open-query': 'Opne ei GROQ-spørjing i Vision',
  /** Title the browser shows for the WebMCP tool that runs mutations as a dry run */
  'vision.webmcp.preview-mutations': 'Førehandsvis mutasjonar i Vision',
  /** Title the browser shows for the WebMCP tool that runs a query */
  'vision.webmcp.run-query': 'Køyr ein GROQ-spørjing i Vision',
})
