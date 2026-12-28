import {removeUndefinedLocaleResources} from 'sanity'

export default removeUndefinedLocaleResources({
  /** Label for action "Copy to clipboard", tied to the "Query URL" field. Also used for accessibility purposes on button */
  'action.copy-url-to-clipboard': 'Kopier til utklippstavle',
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
  'action.load-queries': 'Last spørringer',
  /**
   * Label for loading a query
   * @deprecated no longer in use
   */
  'action.load-query': 'Last spørring',
  /** Label for cancelling an ongoing query */
  'action.query-cancel': 'Avbryt',
  /** Label for executing the query, eg doing a fetch */
  'action.query-execute': 'Utfør',
  /**
   * Label for saving a query
   * @deprecated no longer in use
   */
  'action.save-personal-copy': 'Lagre personlig kopi',
  /**
   * Label for saving a personal query
   * @deprecated no longer in use
   */
  'action.save-personal-query': 'Lagre som personlig',
  /**
   * Label for saving a query
   * @deprecated no longer in use
   */
  'action.save-query': 'Lagre spørring',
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
  'label.actions': 'Handlinger',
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
  'label.new': 'Nyhet',
  /**
   * Label for query type "personal"
   * @deprecated no longer in use
   */
  'label.personal': 'Personlig',
  /**
   * Label for savedAt date
   * @deprecated no longer in use
   */
  'label.saved-at': 'Lagret',
  /**
   * Saved queries
   * @deprecated no longer in use
   */
  'label.saved-queries': 'Lagrede spørringer',
  /** Search queries */
  'label.search-queries': 'Søk i spørringer',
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
  'label.team': 'Team',
  /** Label for untitled query fallback */
  'label.untitled-query': 'Uten tittel',

  /** Error message for when the "Params" input are not a valid json */
  'params.error.params-invalid-json': 'Parametere er ikke gyldig JSON',
  /** Label for "Params" (parameters) editor/input */
  'params.label': 'Parametere',

  /** Label for 'Column' indicator when there is an error within the query */
  'query.error.column': 'Kolonne',
  /** Label for 'Line' indicator when there is an error within the query */
  'query.error.line': 'Linje',
  /** Extra explanation when a 400 is returned for a release perspective on an old API version */
  'query.error.unsupported-release-perspective':
    'Denne API-versjonen støtter ikke komplekse perspektiver. Bruk {{apiVersion}} eller nyere.',
  /** Extra explanation when a 400 is returned for a variant on an incompatible API version */
  'query.error.unsupported-variant':
    'Denne API-versjonen støtter ikke innholdsvarianter. Bruk den eksperimentelle API-versjonen ({{apiVersion}}).',
  /** Label for "Query" editor/input */
  'query.label': 'Spørring',
  /** Label for the "Query URL" field, shown after executing a query, and allows for copying */
  'query.url': 'URL',

  /** Label for "End to End time" information of the fetched query */
  'result.end-to-end-time-label': 'Ende-til-ende',
  /** Label for "Execution time" information of the fetched query */
  'result.execution-time-label': 'Utførelsestid',
  /** Label for "Result" explorer/view */
  'result.label': 'Resultat',
  /** Tooltip text shown when the query result is not encodable as CSV */
  'result.save-result-as-csv.not-csv-encodable': 'Resultatet kan ikke kodes som CSV',
  /**
   * Label for "Save result as" result action
   * @deprecated no longer in use
   */
  'result.save-result-as-format': 'Lagre resultat som <SaveResultButtons/>',
  /**
   * "Not applicable" message for when there is no Execution time or End to End time information
   * available for the query (eg when the query has not been executed, or errored)
   */
  'result.timing-not-applicable': '-',

  /**
   * Query already saved error label
   * @deprecated no longer in use
   */
  'save-query.already-saved': 'Spørringen er allerede lagret',
  /** Save error label */
  'save-query.error': 'Feil ved lagring av spørring',
  /**
   * Save personal copy success label
   * @deprecated no longer in use
   */
  'save-query.personal-copy-success': 'Personlig kopi lagret',
  /** Warning displayed before sharing a query */
  'save-query.share-warning':
    'Delte spørringer lagres som dokumenter i dataset og teller mot dokumentkvoten din.',
  /**
   * Save shared query success label
   * @deprecated no longer in use
   */
  'save-query.shared-success': 'Delt spørring lagret',
  /**
   * Save success label
   * @deprecated no longer in use
   */
  'save-query.success': 'Spørringen er lagret',
  /**
   * Save unshared query success label
   * @deprecated no longer in use
   */
  'save-query.unshared-success': 'Spørring flyttet til personlig',

  /** Label for the "API version" dropdown in settings */
  'settings.api-version-label': 'API-versjon',
  /** Tooltip shown when the API version selector is locked because a variant is selected */
  'settings.api-version-locked-for-variant': 'Når en variant er valgt, må API-versjonen være vX.',
  /**
   * Label for the "Custom API version" input in settings, shown when "other" is chosen as API version
   * @deprecated no longer in use
   */
  'settings.custom-api-version-label': 'Egendefinert API-versjon',
  /** Label for the "Dataset" dropdown in vision settings */
  'settings.dataset-label': 'Datasett',
  /** Error label for when the API version in 'Custom API version' input is invalid */
  'settings.error.invalid-api-version': 'Ugyldig API-versjon',
  /**
   * Label for the "other" versions within the "API version" dropdown
   * @deprecated no longer in use
   */
  'settings.other-api-version-label': 'Annen',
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
    'Perspektivet "<code>previewDrafts</code>" har blitt omdøpt til "<code>drafts</code>" og er nå foreldet. Denne endringen gjelder for alle versjoner som støtter perspektiver (>= v2021-03-25).',
  /**
   * Call to action to read the docs related to "Perspectives"
   * @deprecated no longer in use
   */
  'settings.perspectives.action.docs-link': 'Les dokumentasjon',
  /** Option for selecting default perspective */
  'settings.perspectives.default': 'Inget perspektiv (API-standard)',
  /**
   * Description for popover that explains what "Perspectives" are
   * @deprecated no longer in use
   */
  'settings.perspectives.description':
    'Perspektiver lar deg kjøre spørringen din mot forskjellige "visninger" av innholdet i datasettet ditt',
  /**
   * Description for upcoming default perspective change
   * @deprecated no longer in use
   */
  'settings.perspectives.new-default.description':
    'Standardperspektivet vil endre seg fra "<code>raw</code>" til "<code>published</code>" i en kommende API-versjon. Vennligst se dokumentasjonen for flere detaljer.',
  /**
   * Label for the pinned release perspective
   * @deprecated no longer in use
   */
  'settings.perspectives.pinned-release-label': 'Festet utgivelse',
  /** Label for the scheduled drafts perspective */
  'settings.perspectives.scheduled-drafts': 'Planlagte utkast',
  /**
   * Title for popover that explains what "Perspectives" are
   * @deprecated no longer in use
   */
  'settings.perspectives.title': 'Perspektiver',

  /** Tooltip and accessible label of the `…` buttons that open a menu of more actions */
  'vision.actions.more': 'Flere handlinger',
  /** Tooltip line of every control that calls Sanity Agent Actions, which bills AI credits */
  'vision.agent-actions.credits': 'Bruker én AI-kreditt per forespørsel',
  /** Under an Agent Actions control: the organization's AI credits balance this month */
  'vision.ai-credits.balance': '{{balance}} av {{quota}} AI-kreditter igjen denne måneden.',
  /** Under an Agent Actions control: the credits used beyond the plan's monthly quota */
  'vision.ai-credits.deficit':
    '{{used}} AI-kreditter brukt denne måneden, {{deficit}} mer enn de {{quota}} som er inkludert.',
  /** Body of the out-of-credits card, with the credits used and the plan's monthly quota */
  'vision.ai-credits.limit.description':
    'Organisasjonen din har brukt {{used}} av sine {{quota}} AI-kreditter denne måneden, så Sanity Agent Actions er satt på pause til neste måned eller til utgiftsgrensen heves.',
  /** Body of the out-of-credits card when the usage and the quota are unknown */
  'vision.ai-credits.limit.description-unknown':
    'Organisasjonen din har nådd utgiftsgrensen for AI-kreditter, så Sanity Agent Actions er satt på pause til neste måned eller til grensen heves.',
  /** Body of the out-of-credits card where a bigger plan comes with more credits */
  'vision.ai-credits.limit.description-upgrade':
    'Organisasjonen din har brukt {{used}} av de {{quota}} AI-kredittene som er inkludert i planen denne måneden, så Sanity Agent Actions er satt på pause til neste måned eller til planen oppgraderes.',
  /** Body of the out-of-credits card where a bigger plan comes with more credits, when the usage and the quota are unknown */
  'vision.ai-credits.limit.description-upgrade-unknown':
    'Organisasjonen din har brukt alle AI-kredittene som er inkludert i planen denne måneden, så Sanity Agent Actions er satt på pause til neste måned eller til planen oppgraderes.',
  /** Link in the out-of-credits card to the documentation of AI credits */
  'vision.ai-credits.limit.learn-more': 'Slik fungerer AI-kreditter',
  /** Button in the out-of-credits card leading to the organization's spending limits in Manage */
  'vision.ai-credits.limit.manage': 'Administrer AI-kreditter',
  /** Title of the card shown where the organization is out of AI credits */
  'vision.ai-credits.limit.title': 'tom for AI-kreditter',
  /** Button in the out-of-credits card opening the upsell dialog for a plan with more AI credits */
  'vision.ai-credits.limit.upgrade': 'Oppgrader plan',
  /** Link after the AI credits note, to the organization's AI usage in Manage */
  'vision.ai-credits.usage': 'AI-bruk',
  /** Under an Agent Actions control: the credits used, on a plan without a quota */
  'vision.ai-credits.used': '{{used}} AI-kreditter brukt denne måneden.',
  /** Button in the request column's action bar naming the API version requests go out with */
  'vision.api-version.button': 'API {{version}}',
  /** The API version button while queries go through the API CDN */
  'vision.api-version.button-cdn': 'API CDN {{version}}',
  /** The API version button while the "Other" API version input holds an unfinished version */
  'vision.api-version.button-invalid': 'Uferdig API-versjon',
  /** Tooltip of the API version button */
  'vision.api-version.tooltip':
    'Spørringer kjøres mot API-versjon {{version}}. Velg for å endre den i Alternativer.',
  /** Tooltip of the API version button while queries go through the API CDN */
  'vision.api-version.tooltip-cdn':
    'Spørringer kjøres mot API CDN med API-versjon {{version}}. Velg for å endre den i Alternativer.',
  /**
   * Tooltip of the API version button while the API CDN is asked for but the perspective, as the
   * perspective select names it, keeps queries on the API
   */
  'vision.api-version.tooltip-cdn-blocked':
    'Spørringer kjøres mot API-et med API-versjon {{version}}, ikke API CDN: det støtter ikke {{perspective}}-perspektivet. Velg for å endre det i Alternativer.',
  /** Tooltip of the API version button while the "Other" input holds an unfinished version */
  'vision.api-version.tooltip-invalid':
    'API-versjonen i Alternativer er uferdig, så ingenting kan hentes før den er fullført.',
  /** Tooltip of the API version button while a selected variant forces the variants API version */
  'vision.api-version.tooltip-locked':
    'Spørringer kjøres mot API-versjon {{version}}, som den valgte varianten krever.',
  /**
   * Tooltip of the API version button while the API version is too old for the tab's perspective,
   * which is left off the queries; the perspective is named as the perspective select names it
   */
  'vision.api-version.tooltip-perspective-not-sent':
    'Spørringer kjøres mot API-versjon {{version}} uten {{perspective}}-perspektivet, som denne versjonen ikke støtter. Velg for å se hvorfor i Alternativer.',
  /** When a tab in the Restore tabs drawer was closed; `date` is the date and time */
  'vision.closed-tabs.closed-at': 'Lukket {{date}}',
  /** Menu item deleting a tab from the Restore tabs drawer for good */
  'vision.closed-tabs.delete': 'Slett permanent',
  /** Empty state of the Restore tabs drawer */
  'vision.closed-tabs.empty': 'Ingen lukkede faner. Faner du lukker, beholdes her i 30 dager.',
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
    'Kjører spørringen i delta-modus, slik GROQ-baserte webhooks, listeners og Sanity Functions gjør: before() og after() er et dokument før og etter en endring, @ er dokumentet etter endringen, og delta::changedAny() sammenligner dem. Den kjører i nettleseren med groq-js. En tom side betyr at det ikke finnes noe dokument: endringen oppretter eller sletter det.',
  /** Label of the document ID field in the Delta panel */
  'vision.delta.document-id': 'Dokument-ID',
  /** Shown when there is a query but no documents to compare */
  'vision.delta.empty':
    'Last inn et dokuments historikk, eller skriv dokumentene inn i Før og Etter.',
  /** Shown when the query fails in delta mode */
  'vision.delta.failed': 'Spørringen kunne ikke kjøres i delta-modus: {{message}}',
  /** Shown when the After document is not valid JSON */
  'vision.delta.invalid-after': 'Etter er ikke gyldig JSON: {{message}}',
  /** Shown when the Before document is not valid JSON */
  'vision.delta.invalid-before': 'Før er ikke gyldig JSON: {{message}}',
  /** Button loading the document's revisions from the History API */
  'vision.delta.load': 'Last inn historikk',
  /** Shown when the history could not be loaded */
  'vision.delta.load-failed': 'Historikken kunne ikke lastes inn: {{message}}',
  /** A delta filter that is true for the change */
  'vision.delta.matches':
    'Treff: en webhook eller funksjon med dette filteret kjører for denne endringen.',
  /** A delta filter that is false for the change */
  'vision.delta.no-match':
    'Ingen treff: en webhook eller funksjon med dette filteret kjører ikke for denne endringen.',
  /** Shown while the query or its params cannot be sent */
  'vision.delta.no-request': 'Rett opp spørringen og parameterne for å kjøre den i delta-modus.',
  /** Heading of the delta result */
  'vision.delta.result': 'Resultat',
  /** The After choice for a change that deletes the document */
  'vision.delta.revision.none-after': 'Ingenting: endringen sletter dokumentet',
  /** The Before choice for a change that creates the document */
  'vision.delta.revision.none-before': 'Ingenting: endringen oppretter dokumentet',
  /** A revision in the Before and After lists */
  'vision.delta.revision.option': '{{time}} · {{revision}}',
  /** Accessible label for the button that closes the sidebar drawer */
  'vision.drawer.close': 'Lukk panel',
  /** Button under the query editor that opens the bar changing the query as described */
  'vision.edit.button': 'Rediger',
  /** Explanation under the edit query field */
  'vision.edit.description':
    'Sanity Agent Actions endrer GROQ-spørringen slik du beskriver, ved hjelp av dokumenttypene, og Content Lake kontrollerer hvert forsøk. Hvert forsøk bruker én AI-kreditt. Den erstatter denne fanens spørring og kjører den. Angre i editoren henter tilbake den forrige spørringen.',
  /** Shown when the query could not be changed, above the reason */
  'vision.edit.failed': 'Spørringen kunne ikke endres',
  /** Accessible label of the description field in the edit query bar */
  'vision.edit.label': 'Hvordan skal spørringen endres?',
  /** Placeholder of the description field in the edit query bar */
  'vision.edit.placeholder': 'Hent også forfatterens navn, og vis bare publiserte innlegg',
  /** Shown while the first attempt at the changed query is written */
  'vision.edit.progress': 'Endrer spørringen …',
  /** Button changing the query */
  'vision.edit.submit': 'Rediger',
  /** The Copy button in the corner of the query and params editors, for a few seconds after a copy */
  'vision.editor.copied': 'Kopiert',
  /** Button in the corner of the query and params editors that reformats their text */
  'vision.editor.format': 'Formater',
  /** Explanation at the top of the Explain panel */
  'vision.explain.description':
    'Spørreplanen viser hvordan Content Lake kjører spørringen: hva den leser, filtrerer og sorterer under lesing, og hva som er igjen til senere steg. «Forklar dette for meg» lar Sanity Agent Actions beskrive spørringen med enkle ord, si om den kjører bra og foreslå hvordan den kan forbedres. Dette bruker én AI-kreditt.',
  /** Explanation at the top of the Explain panel when the AI explanation is switched off */
  'vision.explain.description-plan':
    'Spørreplanen viser hvordan Content Lake kjører spørringen: hva den leser, filtrerer og sorterer under lesing, og hva som er igjen til senere steg.',
  /** Toggle under the explanation showing how the query plan runs the query, step by step */
  'vision.explain.details': 'Hvordan den kjører, i detalj',
  /** Shown in the Explain panel while the query is empty */
  'vision.explain.empty': 'Skriv en spørring for å få den forklart.',
  /** Button in the Explain panel asking Agent Actions to explain the query and its plan */
  'vision.explain.explain': 'Forklar dette for meg',
  /** Shown when the explanation could not be written */
  'vision.explain.failed': 'Spørringen kunne ikke forklares: {{message}}',
  /** Button under the explanation's suggestions that has Agent Actions make them to the query */
  'vision.explain.improve': 'Forbedre spørringen',
  /** Explanation under the Improve query button */
  'vision.explain.improve.description':
    'Sanity Agent Actions gjør disse endringene i GROQ-spørringen, sammen med dokumenttypene, og Content Lake sjekker hvert forsøk. Hvert forsøk bruker én AI-kreditt. Den erstatter spørringen i denne fanen og kjører den. Angre i editoren henter tilbake forrige spørring.',
  /** Shown when the query could not be improved, above the reason */
  'vision.explain.improve.failed': 'Spørringen kunne ikke forbedres',
  /** Shown while the first attempt at the improved query is written */
  'vision.explain.improve.progress': 'Forbedrer spørringen …',
  /** A count the index computes without reading the documents */
  'vision.explain.insight.aggregate': 'Telt i indeksen, uten å lese dokumentene.',
  /** A subquery the plan runs once for all documents */
  'vision.explain.insight.batched-subquery':
    'Delspørringen kjører én gang for alle dokumentene, i én samlet henting, ikke én gang per dokument.',
  /** Part of the filter runs in memory; the expression follows */
  'vision.explain.insight.filter-in-memory':
    'En del av filteret kjører i minnet, etter lesing: alle dokumenter indeksen slipper gjennom leses først, noe som blir tregt på store datasets. Joins (->) og funksjoner i et filter kan ikke bruke indeksen.',
  /** The in-memory filter when the verdict is that the query cannot be faster */
  'vision.explain.insight.filter-in-memory.cannot-improve':
    'En del av filteret kjører i minnet, etter at dokumentene er lest. Det er arbeidet disse dataene krever, og det finnes ingen raskere måte.',
  /** The index sorts and limits while reading */
  'vision.explain.insight.index-sort-limit':
    'Indeksen sorterer og begrenser dokumentene mens de leses.',
  /** The plan slices in memory */
  'vision.explain.insight.slice-in-memory':
    'Utsnittet tas i minnet etter lesing, ikke som en begrensning under lesing.',
  /** The in-memory slice when the verdict is that the query cannot be faster */
  'vision.explain.insight.slice-in-memory.cannot-improve':
    'Utsnittet tas i minnet, etter lesing. Det er arbeidet disse dataene krever, og det finnes ingen raskere måte.',
  /** The plan sorts in memory */
  'vision.explain.insight.sort-in-memory':
    'Sortering skjer i minnet, etter at alle treff er lest. Sorter etter attributter indeksen kan sortere på.',
  /** The in-memory sort when the verdict is that the query cannot be faster */
  'vision.explain.insight.sort-in-memory.cannot-improve':
    'Sortering skjer i minnet, etter at alle treff er lest. Det er arbeidet disse dataene krever, og det finnes ingen raskere måte.',
  /** Link under the plan insights to the guide on fast queries */
  'vision.explain.insights.guide': 'Høyytelses GROQ',
  /** Heading of the plan insights in the Explain panel */
  'vision.explain.insights.title': 'Hva som utmerker seg',
  /** Shown in the Explain panel while there is a query but an option, the API version, is unfinished */
  'vision.explain.invalid-options': 'Rett opp API-versjonen i Options for å forklare spørringen.',
  /** Shown in the Explain panel while there is a query but the params are not valid */
  'vision.explain.invalid-params': 'Rett opp feilene i Params for å forklare spørringen.',
  /** Button in the Explain panel fetching the query plan */
  'vision.explain.plan': 'Vis spørreplanen',
  /** Shown when the query plan could not be fetched */
  'vision.explain.plan-failed': 'Spørreplanen kunne ikke hentes: {{message}}',
  /** Heading of the query plan in the Explain panel */
  'vision.explain.plan-title': 'Spørreplan',
  /** Heading of the explanation's list of changes that would make the query faster */
  'vision.explain.suggestions.title': 'Slik kan du forbedre spørringen din',
  /** Verdict of an explanation: the query does slow work, but there is no faster way to get its data */
  'vision.explain.verdict.cannot-improve':
    'Denne spørringen krever en del arbeid, men det finnes egentlig ingen raskere måte å hente disse dataene på',
  /** Verdict of an explanation: a change to the query would make it faster */
  'vision.explain.verdict.improvable': 'Denne spørringen kan gjøres raskere',
  /** Verdict of an explanation: the query runs well as it is */
  'vision.explain.verdict.performant': 'Dette er en god og rask spørring',
  /** Toast shown after a code snippet was copied */
  'vision.export-query.copied': 'Kodebiten er kopiert til utklippstavlen',
  /** Label for the button that copies a code snippet */
  'vision.export-query.copy': 'Kopier kodebit',
  /** Label for the button that copies every file of a code snippet, each under a comment with its path */
  'vision.export-query.copy-all': 'Kopier alle filer',
  /** Accessible label and tooltip of the icon button in a file's header that copies that file */
  'vision.export-query.copy-file': 'Kopier fil',
  /** Explanation at the top of the export query dialog */
  'vision.export-query.description':
    'Kjør denne spørringen utenfor studioet med en av disse kodebitene.',
  /** Note under the curl snippet when the query is sent as a request body rather than in the URL */
  'vision.export-query.post-body-note':
    'Spørringen og parameterne utgjør {{size}} tegn som søkeparametere. Fra {{limit}} sender @sanity/client dem som en JSON-body i stedet for i URL-en, så kodebiten gjør det samme.',
  /** Title of the dialog that exports the query as code snippets */
  'vision.export-query.title': 'Eksporter spørring',
  /** Note under a snippet that reads an API token, because its perspective includes drafts or releases */
  'vision.export-query.token-env-note':
    'Perspektivet {{perspective}} returnerer utkast eller utgivelsesversjoner, som bare en autentisert forespørsel kan lese. Sett SANITY_API_TOKEN til et token med lesetilgang, kun på serveren.',
  /** Toast shown after the generated code was copied */
  'vision.export-types.copied': 'Koden er kopiert til utklippstavlen',
  /** Label for the button that copies the generated code */
  'vision.export-types.copy': 'Kopier kode',
  /** Shown in the types dialog when there is neither a schema evaluation nor a result */
  'vision.export-types.empty':
    'Hent spørringen først, slik at det finnes et resultat å utlede typer fra.',
  /** Why the workspace schema could not be used for the types; shown under the result fallback note */
  'vision.export-types.schema-unavailable':
    'Skjemaet i arbeidsområdet kunne ikke brukes for denne spørringen: {{message}}',
  /** Note shown when the types were derived from the fetched result instead of the schema */
  'vision.export-types.source.result':
    'Utledet fra det hentede resultatet, siden spørringen ikke kunne evalueres mot skjemaet i arbeidsområdet.',
  /** Note shown when the types were derived from the workspace schema */
  'vision.export-types.source.schema':
    'Utledet fra skjemaet i arbeidsområdet, på samme måte som sanity typegen gjør det.',
  /** Shown when the schema cannot be evaluated and the shown result belongs to an older query */
  'vision.export-types.stale-result':
    'Resultatet som vises ble hentet for en annen spørring eller andre parametere. Hent den gjeldende spørringen først, slik at det finnes et resultat å utlede typer fra.',
  /** Title of the dialog exporting TypeScript types for the result */
  'vision.export-types.title-typescript': 'Eksporter TypeScript',
  /** Title of the dialog exporting a Zod schema for the result */
  'vision.export-types.title-zod': 'Eksporter Zod',
  /** Button of a library function the query does not declare, which declares it at the top */
  'vision.functions.add': 'Legg til i spørringen',
  /** Shown on a library function the query declares the same way */
  'vision.functions.declared': 'I denne spørringen',
  /** Lint action on a call of a library function the query does not declare */
  'vision.functions.editor.add-from-library': 'Deklarer den',
  /** Note in a function's hover documentation: the API version it needs */
  'vision.functions.editor.api-version': 'Krever API-versjon {{version}} eller nyere',
  /** Detail of a completion for a custom function the query declares */
  'vision.functions.editor.completion-declared': 'i denne spørringen',
  /** Detail of a completion for a library function, which declares it too */
  'vision.functions.editor.completion-library': 'fra biblioteket ditt',
  /** Note in the hover documentation of a custom function the query declares */
  'vision.functions.editor.declared-on': 'Egendefinert funksjon, deklarert på linje {{line}}',
  /** Note in the hover documentation of the functions that only work in delta mode */
  'vision.functions.editor.delta-only':
    'Fungerer bare i delta-modus, der webhooks og Sanity Functions kjører filtrene sine',
  /** Button over a selected projection in the query editor, turning it into a custom function */
  'vision.functions.editor.extract': 'Trekk ut til funksjon',
  /** Note in the hover documentation of a library function the query does not declare */
  'vision.functions.editor.in-library':
    'I funksjonsbiblioteket ditt, ikke deklarert i denne spørringen',
  /** Link at the end of a built-in function's hover documentation */
  'vision.functions.editor.reference': 'Referanse for GROQ-funksjoner',
  /** Explanation under the library heading in the Functions panel */
  'vision.functions.library.description':
    'Lagres i denne nettleseren for alle dataset i prosjektet. Autofullføring foreslår disse funksjonene, og lint tilbyr å deklarere en funksjon som en spørring kaller.',
  /** Shown in the Functions panel while the library is empty */
  'vision.functions.library.empty':
    'Lagre en funksjon som spørringen deklarerer, for å bruke den i andre spørringer.',
  /** Heading of the functions library in the Functions panel */
  'vision.functions.library.title': 'Bibliotek',
  /** Shown in the Functions panel while the query declares no custom functions */
  'vision.functions.query.empty':
    'Deklarer egendefinerte funksjoner øverst i spørringen, eller plasser markøren i en projeksjon, som author->{name}, og trykk på utvinn-knappen over editoren ({{shortcut}}).',
  /** Heading of the functions the query declares in the Functions panel */
  'vision.functions.query.title': 'I denne spørringen',
  /** Removes a function from the library */
  'vision.functions.remove': 'Fjern fra biblioteket',
  /** Button of a library function the query declares differently, which puts the library's version in */
  'vision.functions.replace': 'Erstatt i spørringen',
  /** Accessible name of a declared function in the Functions panel, which selects it in the editor */
  'vision.functions.reveal': 'Vis {{name}} i editoren',
  /** Button of a function the query declares that is not in the library yet */
  'vision.functions.save': 'Lagre i biblioteket',
  /** Shown on a function the query declares the way the library has it */
  'vision.functions.saved': 'Lagret',
  /** Button of a function the query declares differently from the library's version */
  'vision.functions.update': 'Oppdater biblioteket',
  /** Button over the query editor that opens the bar writing a query from a description */
  'vision.generate.button': 'Generer',
  /** Closes the generate query bar */
  'vision.generate.close': 'Lukk',
  /** Explanation under the generate query field */
  'vision.generate.description':
    'Sanity Agent Actions skriver GROQ ut fra beskrivelsen din og dokumenttypene, og Content Lake sjekker hvert forsøk. Hvert forsøk bruker én AI-kreditt. Den erstatter spørringen i denne fanen og kjører den. Angre i editoren henter tilbake den forrige spørringen.',
  /** Shown when no query could be generated, above the reason */
  'vision.generate.failed': 'Spørringen kunne ikke genereres',
  /** Accessible label of the description field in the generate query bar */
  'vision.generate.label': 'Hva skal spørringen hente?',
  /** Opens the last rejected attempt, without running it, to fix it by hand */
  'vision.generate.open-anyway': 'Åpne det siste forsøket',
  /** Placeholder of the description field in the generate query bar */
  'vision.generate.placeholder':
    'De 10 nyeste forfatterne, sortert etter etternavn og deretter fornavn',
  /** Shown while the first attempt at a query is written */
  'vision.generate.progress': 'Skriver spørringen…',
  /** Shown while a rejected attempt is retried */
  'vision.generate.progress-retry': 'Retter spørringen (forsøk {{attempt}} av {{max}})…',
  /** Button generating the query */
  'vision.generate.submit': 'Generer',
  /** Link at the bottom of a help popover, to the docs page about what it explains */
  'vision.help.read-docs': 'Les dokumentasjonen',
  /** Heading of the explanation summary an AI improvement of the query followed, in the history */
  'vision.history.ai.explanation': 'Forklaring',
  /** In a history entry, what the AI was asked when it fitted the query to the document list */
  'vision.history.ai.fit-document-list':
    'Ble bedt om å endre spørringen slik at Dokumenter-visningen kan liste resultatet',
  /** Heading of the lint findings Fix with AI was asked to fix, in the history */
  'vision.history.ai.lint-findings': 'Lint-funn',
  /** Where a lint finding Fix with AI was asked to fix is, in the history */
  'vision.history.ai.lint-location': 'Linje {{line}}, kolonne {{column}}',
  /** Heading of the description the user wrote for Generate query or Edit with AI, in the history */
  'vision.history.ai.prompt': 'Ledetekst',
  /** Heading of the explanation's suggestions an AI improvement made, in the history */
  'vision.history.ai.suggestions': 'Forslag',
  /** Badge on a history entry the API CDN answered */
  'vision.history.cdn': 'API CDN',
  /** Badge on a history entry the API CDN answered from its cache */
  'vision.history.cdn-cache-hit': 'CDN-cachetreff',
  /** A history entry whose result differs from the previous result, which is no longer kept */
  'vision.history.changed': 'Endret',
  /**
   * Toggle on a history entry that shows how its request and result differ from the previous
   * successful fetch
   */
  'vision.history.changes': 'Endringer',
  /** Shown instead of the changes when they could not be loaded or rendered */
  'vision.history.changes-failed': 'Endringene kunne ikke vises.',
  /** Button retrying to show the changes of a history entry */
  'vision.history.changes-retry': 'Prøv igjen',
  /** Above the changes of a history entry: the fetch they are compared with */
  'vision.history.compared-with': 'Sammenlignet med hentingen kl. {{time}}',
  /**
   * Label of the diff of the GROQ query in the changes of a history entry an AI action wrote: the
   * query the action started from, and the one it wrote
   */
  'vision.history.diff.ai-query': 'Spørring før og etter AI',
  /** Label of the diff of the GROQ params in a history entry's changes */
  'vision.history.diff.params': 'Parametere',
  /** Label of the diff of the GROQ query in a history entry's changes */
  'vision.history.diff.query': 'Spørring',
  /** Instead of the query diff, when the two queries only differ in whitespace and line breaks */
  'vision.history.diff.query-formatting-only': 'Bare formateringen ble endret',
  /** Label of the diff of the query result in a history entry's changes */
  'vision.history.diff.result': 'Resultat',
  /**
   * Label of the diff of the request URL in a history entry's changes: the API host, version and
   * dataset, and options such as the perspective
   */
  'vision.history.diff.url': 'Forespørsels-URL',
  /** Empty state of the history panel */
  'vision.history.empty': 'Ingenting hentet ennå',
  /** Status label for a failed fetch in the history */
  'vision.history.failed': 'Mislyktes',
  /** Button putting the hidden fields back into the diff out of a history entry's changes */
  'vision.history.hide-hidden': 'Skjul dem',
  /** Next to a history entry's changes: the fields the diff leaves out */
  'vision.history.hiding': 'Skjuler {{fields}}',
  /** A history entry whose result only differs from the previous one in hidden fields */
  'vision.history.only-hidden-changed': 'Bare skjulte felt ble endret',
  /** History reason: Edit with AI changed the tab's query as the user described, and ran it */
  'vision.history.reason.ai.edit': 'Redigert med AI',
  /** History reason: AI rewrote the query so its result lists documents, and ran it */
  'vision.history.reason.ai.fit-document-list': 'Oppdatert for dokumentlisten med AI',
  /** History reason: Fix with AI in the Lint panel fixed the query's lint findings, and ran it */
  'vision.history.reason.ai.fix-lint': 'Lint-problemer rettet med AI',
  /** History reason: Generate query wrote a query from the user's description, and ran it */
  'vision.history.reason.ai.generate': 'Generert med AI',
  /** History reason: Improve query made the explanation's suggestions to the query, and ran it */
  'vision.history.reason.ai.improve': 'Forbedret med AI ut fra forklaringen',
  /** History reason: a tab opened with a generated query fetched it */
  'vision.history.reason.generated': 'Generert spørring',
  /** History reason: a link to the tool named a query URL, which opened in a tab and ran */
  'vision.history.reason.link': 'Åpnet lenke',
  /** History reason: a live event matched the query's sync tags */
  'vision.history.reason.live': 'Direkteoppdatering',
  /** History reason: the live connection asked every client to refetch */
  'vision.history.reason.live-restart': 'Direktetilkoblingen ble startet på nytt',
  /** History reason: a saved query was loaded into a tab that refetches automatically */
  'vision.history.reason.load': 'Spørring lastet inn',
  /** History reason: the fetch button was pressed */
  'vision.history.reason.manual': 'Hent-knappen',
  /** History reason: dataset, API version or perspective changed while refetching automatically */
  'vision.history.reason.options': 'Alternativer endret',
  /** History reason: a query URL was pasted into the tab, which runs it */
  'vision.history.reason.paste': 'Limt inn URL',
  /** History reason: a tab that refetches automatically was opened again, or the studio reloaded */
  'vision.history.reason.resume': 'Automatisk henting gjenopptatt',
  /** History reason: the keyboard shortcut was used */
  'vision.history.reason.shortcut': 'Hurtigtast',
  /** A history entry whose result is the same as the previous result, for a changed request */
  'vision.history.same-result': 'Samme resultat',
  /** Button showing the hidden fields in a history entry's changes */
  'vision.history.show-hidden': 'Vis dem',
  /** Next to a history entry's changes while the hidden fields are shown */
  'vision.history.showing-hidden': 'Viser {{fields}}, skjult som standard',
  /** A history entry whose result, or the previous one, is too large to compare */
  'vision.history.too-large': 'For stort til å sammenligne',
  /** A history entry whose result is the same as the previous result */
  'vision.history.unchanged': 'Ingen endringer',
  /** Shown in the Lint panel while the query has no lint findings */
  'vision.lint.empty':
    'Ingen lint-funn. Problemer GROQ-linteren finner i spørringen, listes opp her mens du skriver. Velg ett for å markere det i editoren.',
  /** Button in the Lint panel that fixes the listed problems with Agent Actions */
  'vision.lint.fix': 'Fiks med AI',
  /** Shown when the lint problems could not be fixed, above the reason */
  'vision.lint.fix.failed': 'Problemene kunne ikke fikses',
  /** Opens the last rejected fix, without running it, to finish by hand */
  'vision.lint.fix.open-anyway': 'Åpne siste forsøk',
  /** Shown while the fixed query is written */
  'vision.lint.fix.progress': 'Fikser spørringen …',
  /** Button in the Lint panel when every listed problem has a suggestion, which it writes in place without Agent Actions */
  'vision.lint.fix.suggestions': 'Bruk forslag',
  /** Where a lint finding sits in the query, shown under its message */
  'vision.lint.position': 'Linje {{line}}, kolonne {{column}}',
  /** Where a lint finding caused by a param's value is: the param, and the item in it (`type`, `types[1]`) */
  'vision.lint.position-param': 'Parametere · {{param}}',
  /** Severity badge of a lint finding */
  'vision.lint.severity.error': 'Feil',
  /** Severity badge of a lint finding */
  'vision.lint.severity.hint': 'Hint',
  /** Severity badge of a lint finding */
  'vision.lint.severity.info': 'Info',
  /** Severity badge of a lint finding */
  'vision.lint.severity.warning': 'Advarsel',
  /** Lint action writing the type, field or operator a schema finding suggests */
  'vision.lint.use-suggestion': 'Bruk {{suggestion}}',
  /** Button in the request column's action bar that refetches automatically */
  'vision.live.button': 'Live-henting',
  /** Tooltip of the Live button while automatic refetching is off */
  'vision.live.button.start': 'Hent på nytt hver gang dokumentene i resultatet endres',
  /** Tooltip of the Stop live button, while the tab refetches automatically */
  'vision.live.button.stop':
    'Slutt å hente når dokumentene i resultatet endres. Hent fungerer fortsatt ved behov, for resultater som ingen dokumentendring påvirker, som now()',
  /** Error shown when the live connection breaks */
  'vision.live.error': 'Live-oppdateringer koblet fra: {{message}}',
  /** The Live fetch button while the tab refetches automatically, stopping it */
  'vision.live.stop': 'Stopp live',
  /** Button in the Mutate panel adding a mutation to the list */
  'vision.mutate.add': 'Legg til mutasjon',
  /** Adds a mutation creating a document, with the type of the result's first document */
  'vision.mutate.add.create': 'Opprett et dokument',
  /** Adds a mutation deleting a document, its ID to fill in */
  'vision.mutate.add.delete': 'Slett et dokument',
  /** Adds a mutation deleting the documents of the shown result */
  'vision.mutate.add.delete-result': 'Slett dokumentene i resultatet',
  /** Adds a mutation patching a document, its ID to fill in */
  'vision.mutate.add.patch': 'Patch et dokument',
  /** Adds a mutation patching the documents of the shown result */
  'vision.mutate.add.patch-result': 'Patch dokumentene i resultatet',
  /** Shown once the mutations were applied */
  'vision.mutate.applied': undefined, // 'Applied to {{dataset}} in transaction {{transactionId}}. Documents changed: {{count}}.'
  /** Button applying the mutations a dry run showed */
  'vision.mutate.apply': 'Bruk på {{dataset}}',
  /** Heading of the error shown when applying the mutations failed */
  'vision.mutate.apply-failed': 'Mutasjonene ble ikke brukt',
  /** Next to Apply while the mutations as they are have had no dry run */
  'vision.mutate.apply-needs-preview': 'Bruk sender det en prøvekjøring viste: kjør en først.',
  /** Option giving array items without a _key one */
  'vision.mutate.auto-keys': 'Legg til en _key på array-elementer som mangler det',
  /** Under the option giving array items a _key */
  'vision.mutate.auto-keys.description':
    'Studioet trenger en på hvert array-element for å kunne redigere det.',
  /** Button showing a document's changes in the dry run */
  'vision.mutate.changes': 'Endringer',
  /** Shown instead of a document's changes when they could not be loaded or rendered */
  'vision.mutate.changes-failed': 'Endringene kunne ikke vises.',
  /** Button retrying to show a document's changes */
  'vision.mutate.changes-retry': 'Prøv igjen',
  /** What the Mutate panel does */
  'vision.mutate.description':
    'Skriv mutasjoner slik Mutations API-et tar imot dem, i en liste: create, createOrReplace, createIfNotExists, delete og patch, etter ID eller med en GROQ-spørring. En prøvekjøring viser hva de ville gjort med hvert dokument uten å endre noe. Bruk skriver dem deretter til datasettet i én transaksjon, med kontoen din.',
  /** What the API says went wrong with one of the mutations */
  'vision.mutate.failure-item': 'Mutasjon {{index}}: {{message}}',
  /** Tooltip and accessible label of the button opening the generate mutations field */
  'vision.mutate.generate.button': 'Generer mutasjoner',
  /** Explanation under the generate mutations field */
  'vision.mutate.generate.description':
    'Sanity Agent Actions skriver mutasjonene ut fra beskrivelsen din, dokumentene i resultatet og typene deres, og en prøvekjøring sjekker hvert forsøk. Hvert forsøk bruker én AI-kreditt. De erstatter mutasjonene her, der angre henter dem tilbake. Ingenting skrives før du bruker dem.',
  /** Shown when no mutations could be generated, above the reason */
  'vision.mutate.generate.failed': 'Mutasjonene kunne ikke genereres',
  /** Accessible label of the description field in the generate mutations bar */
  'vision.mutate.generate.label': 'Hva skal mutasjonene gjøre?',
  /** Placeholder of the description field in the generate mutations bar */
  'vision.mutate.generate.placeholder': 'Endre tittelen på dokumentene i resultatet til foobar',
  /** Shown while the first attempt at the mutations is written */
  'vision.mutate.generate.progress': 'Skriver mutasjonene …',
  /** Shown while an attempt the dry run turned down is retried */
  'vision.mutate.generate.progress-retry': 'Retter mutasjonene (forsøk {{attempt}} av {{max}}) …',
  /** Under the dry run: the fields the diffs leave out */
  'vision.mutate.hiding': 'Endringene utelater {{fields}}, slik Historikk gjør.',
  /** Shown when the mutations are not valid JSON */
  'vision.mutate.invalid-json': 'Mutasjonene er ikke gyldig JSON: {{message}}',
  /** Shown when a mutation does not name exactly one thing to do */
  'vision.mutate.invalid-mutation':
    'Mutasjon {{index}} må ha nøyaktig én av create, createOrReplace, createIfNotExists, delete eller patch.',
  /** Label of the mutations editor */
  'vision.mutate.mutations': 'Mutasjoner',
  /** The dry run touched no documents */
  'vision.mutate.no-documents': 'Mutasjonene berører ingen dokumenter.',
  /** Shown when the JSON is not a list of mutations */
  'vision.mutate.not-a-list':
    'Skriv en liste med mutasjoner, én enkelt mutasjon eller en forespørselskropp med en liste med mutasjoner.',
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
  'vision.mutate.preview': 'Prøvekjøring',
  /** Heading of the error shown when the dry run failed */
  'vision.mutate.preview-failed': 'Prøvekjøringen mislyktes',
  /** Heading of the dry run's outcome */
  'vision.mutate.preview-heading': 'Prøvekjøring',
  /** Shown over a dry run made for other mutations, another dataset or other options */
  'vision.mutate.stale':
    'Mutasjonene, datasettet eller alternativene ble endret etter denne prøvekjøringen. Kjør den på nytt for å ta dem i bruk.',
  /** How many documents the dry run changes and leaves as they are */
  'vision.mutate.summary': 'Endret: {{changed}} · Uendret: {{unchanged}}',
  /** In the Response panel: whether a cache answered the query */
  'vision.network.cache': 'Hurtigbuffer',
  /** The API CDN answered from its cache */
  'vision.network.cache.hit': 'Treff',
  /** Under the details of a CDN cache hit */
  'vision.network.cache.hit-explained':
    'CDN-et svarte med et svar det hadde i hurtigbufferen, fra et sted nær deg. Spørringen nådde ikke API-et.',
  /** The API CDN answered with a response this session had not seen */
  'vision.network.cache.miss': 'Bom, så langt denne økten kan se',
  /** The API answered, which caches nothing */
  'vision.network.cache.none': 'Ingen, API-et svarer på hver forespørsel med ferskt innhold',
  /** In the Response panel: the round trip, from sending the query to the end of the response */
  'vision.network.end-to-end-time': 'Ende-til-ende-tid',
  /** In the Response panel: the endpoint that answered */
  'vision.network.endpoint': 'Besvart av',
  /** The live API answered */
  'vision.network.endpoint.api': 'API',
  /** The API CDN answered */
  'vision.network.endpoint.cdn': 'API CDN',
  /** In the Response panel: the time the query took on the server */
  'vision.network.execution-time': 'Utførelsestid',
  /** In the Response panel: the HTTP method the query was sent with */
  'vision.network.method': 'Metode',
  /** The query and its params went in the URL */
  'vision.network.method.get': 'GET, med spørringen og parameterne i URL-en',
  /** The query and its params went in the request body */
  'vision.network.method.post': 'POST, med spørringen og parameterne som JSON-kropp',
  /** Under the method of a POST request: why the query was not sent in the URL */
  'vision.network.method.post-explained':
    'Spørringen og parameterne utgjør {{size}} tegn som søkeparametere. Fra {{limit}} sender @sanity/client dem som en JSON-kropp, siden API-et begrenser lengden på en URL. Alternativene blir værende i URL-en.',
  /** In the Response panel: the region the query ran in */
  'vision.network.region': 'Spørringen kjørte i',
  /** The response did not say where the query ran */
  'vision.network.region.unknown': 'Ikke rapportert',
  /**
   * In the Response panel: the round trip and the time on the server
   * @deprecated no longer in use
   */
  'vision.network.timing': 'Tid',
  /** In the Response panel: the trace of the request, for Sanity support */
  'vision.network.trace': 'Sporings-ID',
  /** Tooltip next to the endpoint in the Response panel while queries go to the API */
  'vision.network.use-cdn-hint':
    'Slå på Bruk API-CDN i Alternativer for å sende spørringer via CDN-et.',
  /** Names the info button that shows how to send queries through the API CDN */
  'vision.network.use-cdn-hint.label': 'Om API-CDN-et',
  /** Label of the browser's marker on the Response panel's globe, placed from its time zone */
  'vision.network.you': 'Du',
  /** Heading of the API version list's dated versions, below its Today option */
  'vision.options.api-version.dated': 'Daterte versjoner',
  /** Under vX in the API version list */
  'vision.options.api-version.experimental': 'Eksperimentell',
  /** Under v1 in the API version list */
  'vision.options.api-version.legacy': 'Eldre, ikke anbefalt',
  /** Under the first option of the API version list, which is today's date */
  'vision.options.api-version.today': 'I dag',
  /** Under the API version content variants need, in the API version list */
  'vision.options.api-version.variants': 'Kreves for varianter',
  /** The first and default option of the dataset, perspective and variant menus, which follows the workspace and navbar */
  'vision.options.auto': 'Auto',
  /** What a picker's button shows while Auto is selected; the name is what Auto resolves to */
  'vision.options.auto.button': 'Auto ({{name}})',
  /** Label of the Options field that holds the API CDN switch */
  'vision.options.caching-label': 'Hurtigbufring',
  /** Under the dataset menu's Auto option: the workspace's dataset, which it follows */
  'vision.options.dataset.auto.subtitle': 'Arbeidsområdets dataset: {{dataset}}',
  /** Shown in the dataset menu when the search matches no dataset */
  'vision.options.dataset.no-matches': 'Ingen datasets samsvarer',
  /** Heading of the dataset menu's datasets no workspace of this project uses */
  'vision.options.dataset.other-datasets': 'Andre datasets',
  /** Placeholder of the search field at the top of the dataset menu */
  'vision.options.dataset.search-placeholder': 'Søk i datasets',
  /** Heading of the dataset menu's datasets the other workspaces of this project use */
  'vision.options.dataset.workspace-datasets': 'Arbeidsområdets datasets',
  /** Label for the "Include content source map" switch */
  'vision.options.include-source-map': 'Inkluder innholdskildekart',
  /** Description for the "Include content source map" switch, in its info tooltip */
  'vision.options.include-source-map.description':
    'Legger til resultSourceMap i svaret, vist i fanen Content Source Map.',
  /** Under the perspective menu's Auto option; the name is the navbar's perspective */
  'vision.options.perspective.auto.subtitle': 'Følger studioet: {{name}}',
  /** Under the perspective menu's API default option while the API version does not parse */
  'vision.options.perspective.default.subtitle': 'Det API-versjonen bruker som standard',
  /**
   * Under the perspective menu's API default option: the perspective the API applies to a query
   * without one, for the selected API version
   */
  'vision.options.perspective.default.subtitle-for-version':
    'Standard er {{perspective}} i API-versjon {{apiVersion}}',
  /** Names the help button beside the perspective menu, which explains perspectives */
  'vision.options.perspective.help': 'Om perspectives',
  /** Heading of the perspective menu's group of perspectives only Vision offers */
  'vision.options.perspective.more': 'Flere perspectives',
  /** Shown in the perspective menu when the search matches no perspective */
  'vision.options.perspective.no-matches': 'Ingen perspectives samsvarer',
  /**
   * Notice in Options while the API version is too old for any perspective, so queries go out
   * without one. The perspective is named as the perspective select names it; the required
   * version is the first one that takes perspectives.
   */
  'vision.options.perspective.not-sent':
    'Perspektivet {{perspective}} sendes ikke: API-versjon {{apiVersion}} støtter ikke perspectives, så spørringer kjøres uten. Bruk {{requiredApiVersion}} eller nyere for å bruke det.',
  /**
   * Notice in Options while the API version is too old for release perspectives (a pinned
   * release, scheduled drafts), so queries go out without a perspective. The required version is
   * the first one that takes releases in a perspective.
   */
  'vision.options.perspective.not-sent-release':
    'Perspektivet {{perspective}} sendes ikke: API-versjon {{apiVersion}} støtter ikke release-perspectives, så spørringer kjøres uten. Bruk {{requiredApiVersion}} eller nyere for å bruke det.',
  /** Under the perspective menu's raw option */
  'vision.options.perspective.raw.subtitle':
    'Alle dokumenter slik de er lagret, inkludert utkast og versjoner',
  /** Placeholder of the search field at the top of the perspective menu */
  'vision.options.perspective.search-placeholder': 'Søk i perspectives',
  /** Label of the switch that sends queries to the API CDN */
  'vision.options.use-cdn': 'Bruk API-CDN',
  /** Note in the API CDN switch's info tooltip while the studio signs in with a cookie */
  'vision.options.use-cdn.anonymous':
    'Denne studioen logger deg inn med en informasjonskapsel, som API-CDN-et aldri mottar: det svarer som til en anonym besøkende, med det et offentlig dataset viser.',
  /**
   * Why the API CDN is asked for but not used: the perspective is the one the perspective
   * select shows, such as "Global (drafts)"
   */
  'vision.options.use-cdn.blocked':
    'API-CDN-et serverer ikke utkast eller releases, så spørringer med perspektivet {{perspective}} går til API-et. Med published eller raw bruker de CDN-et.',
  /** Heading of the notice shown while the perspective keeps queries off the API CDN */
  'vision.options.use-cdn.blocked.title': 'Spørringer går til API-et, ikke CDN-et',
  /** Description of the API CDN switch, in its info tooltip */
  'vision.options.use-cdn.description':
    'Sender spørringen til API-CDN-et, som useCdn: true i @sanity/client, med perspectives published og raw: utkast og releases går alltid til API-et. Svarene bufres i opptil ett minutt; Response-panelet viser når et svar kom fra bufferen.',
  /** The short line under the API CDN switch; the rest is in its tooltip */
  'vision.options.use-cdn.summary': 'Bufrede svar, for published og raw',
  /** Button in the API CDN notice switching the tab to the published perspective */
  'vision.options.use-cdn.use-published': 'Bruk perspektivet published',
  /** Label of the variant field */
  'vision.options.variant-label': 'Variant',
  /** Under the variant menu's Auto option; the name is the navbar's variant */
  'vision.options.variant.auto.subtitle': 'Følger studioen: {{name}}',
  /** Under the variant menu's Auto option while the navbar has no variant selected */
  'vision.options.variant.auto.subtitle-none': 'Følger studioen, som ikke har valgt noen',
  /** Variant option sending no variant */
  'vision.options.variant.none': 'Ingen',
  /** Under the variant menu's None option */
  'vision.options.variant.none.subtitle': 'Spørringer uten variant',
  /**
   * Accessible name of the chip in the request column's action bar while the tab queries another
   * dataset than the workspace; the chip shows a database icon and the dataset name
   */
  'vision.overrides.dataset.button': 'Dataset {{dataset}}',
  /** Tooltip of the dataset override chip */
  'vision.overrides.dataset.tooltip':
    'Datasetet {{dataset}} er forskjellig fra arbeidsområdets dataset {{workspaceDataset}}. Velg for å endre det i Options.',
  /**
   * Accessible name of the chip in the request column's action bar while the tab's perspective
   * differs from the navbar's; the chip shows the perspective menu's icon and the perspective name
   */
  'vision.overrides.perspective.button': 'Perspektiv {{perspective}}',
  /** Tooltip of the perspective override chip; both names as the perspective select shows them */
  'vision.overrides.perspective.tooltip':
    'Perspektivet {{perspective}} er forskjellig fra det globale perspektivet {{globalPerspective}}. Velg for å endre det i Options.',
  /** Chip in the request column's action bar while the tab sends no variant but the navbar has one */
  'vision.overrides.variant.button': 'Ingen variant',
  /** Tooltip of the variant override chip */
  'vision.overrides.variant.tooltip':
    'Spørringer sender ingen variant, som er forskjellig fra den globale varianten {{variant}}. Velg for å endre det i Options.',
  /** Accessible label for collapsing a bottom panel */
  'vision.panel.collapse': 'Skjul panel',
  /** Label of the Delta tab in the response panel, which tests the query in delta mode */
  'vision.panel.delta': 'Delta',
  /** Accessible label for expanding a bottom panel */
  'vision.panel.expand': 'Utvid panel',
  /** Label of the "Explain" tab in the response panel: the query plan and an explanation */
  'vision.panel.explain': 'Forklar',
  /** Label of the Functions tab in the request panel */
  'vision.panel.functions': 'Funksjoner',
  /** Label of the "History" tab in the response panel */
  'vision.panel.history': 'Historikk',
  /** Label of the "Lint" tab in the request panel, listing the query's lint findings */
  'vision.panel.lint': 'Lint',
  /** Label of the Lint tab when the query has findings. `count` is how many */
  'vision.panel.lint-count': undefined, // 'Lint ({{count}})'
  /** Label of the Mutate tab in the response panel, which runs and applies mutations */
  'vision.panel.mutate': 'Muter',
  /** Label of the "Options" panel in the request column */
  'vision.panel.options': 'Alternativer',
  /** Label of the "Response" tab in the response panel */
  'vision.panel.response': 'Respons',
  /** Label of the "Content Source Map" tab in the response panel */
  'vision.panel.source-map': 'Content Source Map',
  /** Button adding an item to a list param in the params form */
  'vision.params-form.add-item': 'Legg til element',
  /** Placeholder of a params form field that takes any JSON value */
  'vision.params-form.any-placeholder':
    'En hvilken som helst JSON-verdi; annen tekst sendes som en streng',
  /** Accessible label of the button setting a param the query treats as optional to null */
  'vision.params-form.clear': 'Sett ${{name}} til null',
  /** Accessible label of the info icon showing a params form field's type and usages */
  'vision.params-form.details': 'Om ${{name}}',
  /** Shown in the params form when the query uses no params */
  'vision.params-form.empty':
    'Spørringen bruker ingen parametere. Hvert $navn i den får et felt her.',
  /** Shown in the params form while the params JSON cannot be parsed */
  'vision.params-form.invalid-json':
    'Parameterne er ikke gyldig JSON. Rett dem i JSON-visningen for å redigere dem her.',
  /** A boolean param's value is not true or false; it is sent anyway */
  'vision.params-form.invalid.boolean': 'Ikke true eller false; sendt som {{value}}',
  /** A document type param's value is not a document type of the workspace; it is sent anyway */
  'vision.params-form.invalid.document-type':
    'Ikke en dokumenttype i dette arbeidsområdet; sendt likevel',
  /** A whole number param (a slice bound, a count, a field of whole numbers) holds a fraction */
  'vision.params-form.invalid.integer': 'Ikke et heltall; sendt likevel',
  /** A list param's value is not a list; it is sent anyway */
  'vision.params-form.invalid.list': 'Ikke en liste; sendt som {{value}}',
  /** A number param's value is above the largest value the query or the schema takes */
  'vision.params-form.invalid.max': 'Mer enn {{max}}; sendt likevel',
  /** A number param's value is below the smallest value the query or the schema takes */
  'vision.params-form.invalid.min': 'Mindre enn {{min}}; sendt likevel',
  /** A number param's value is not a number; it is sent anyway */
  'vision.params-form.invalid.number': 'Ikke et tall; sendt som tekst',
  /** A param's value is not one of the values the schema allows; it is sent anyway */
  'vision.params-form.invalid.option': 'Ikke en av de kjente verdiene; sendt likevel',
  /** A text param's value is not text; it is sent anyway */
  'vision.params-form.invalid.string': 'Ikke tekst; sendt som {{value}}',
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
    'Typene kommer kun fra spørringen: Arbeidsområdets skjema kunne ikke leses.',
  /** Shown in the params form while the params JSON is valid but not an object, such as a list; fields would replace it */
  'vision.params-form.not-an-object':
    'Parameterne er ikke et JSON-objekt, så de sendes som {}. Endre dem til et objekt i JSON-visningen for å redigere dem her.',
  /** Placeholder of a params form field without a value, and the state of an unset boolean */
  'vision.params-form.not-set': 'Ikke angitt',
  /** Placeholder of a params form field whose param is null; typing sends text instead */
  'vision.params-form.null': 'null',
  /** Accessible label of the preview of an object param, which opens a dialog to edit its keys */
  'vision.params-form.object.edit': 'Rediger {{name}}',
  /** In the dialog of an object param whose keys are neither read by the query nor set */
  'vision.params-form.object.empty':
    'Spørringen leser ingen nøkler i denne parameteren. Bruk parameter-JSON for å legge til noen.',
  /** Button removing a param the query does not use from the params */
  'vision.params-form.remove': 'Fjern',
  /** Button removing every param the query does not use from the params */
  'vision.params-form.remove-all': 'Fjern alle',
  /** Accessible label of the button removing an item from a list param */
  'vision.params-form.remove-item': 'Fjern element',
  /** Tooltip of the alert icon of a params form field whose param has no value */
  'vision.params-form.required': 'Spørringen feiler til denne parameteren har en verdi',
  /** Shown in the params form when the query does not parse */
  'vision.params-form.syntax-error': 'Spørringen kan ikke tolkes, så parameterne vises uten typer.',
  /** In the details tooltip of a params form field: the type of value the query expects */
  'vision.params-form.type-detail': 'type: {{type}}',
  /** Type hint of a params form field: any JSON value */
  'vision.params-form.type.any': 'hvilken som helst JSON-verdi',
  /** Type hint of a params form field: true or false */
  'vision.params-form.type.boolean': 'sann eller usann',
  /** Type hint of a params form field: an ISO 8601 date and time */
  'vision.params-form.type.datetime': 'dato og klokkeslett (ISO 8601)',
  /** Type hint of a params form field: a document ID */
  'vision.params-form.type.document-id': 'dokument-ID',
  /** Type hint of a params form field: one of the workspace's document types */
  'vision.params-form.type.document-type': 'dokumenttype',
  /** Type hint of a params form field: a whole number */
  'vision.params-form.type.integer': 'heltall',
  /** Type hint of a params form field: a list of values */
  'vision.params-form.type.list': 'liste, hver {{type}}',
  /** Type hint of a params form field: a number with a largest value */
  'vision.params-form.type.max': '{{type}}, høyst {{max}}',
  /** Type hint of a params form field: a number with a smallest value */
  'vision.params-form.type.min': '{{type}}, minst {{min}}',
  /** Type hint of a params form field: a number */
  'vision.params-form.type.number': 'tall',
  /** Type hint of a params form field: an object whose keys the query reads */
  'vision.params-form.type.object': 'objekt',
  /** Type hint of a params form field: one of the values the schema allows */
  'vision.params-form.type.options': undefined, // '{{type}}, one of {{count}} values'
  /** Type hint of a params form field: a number between a smallest and a largest value */
  'vision.params-form.type.range': '{{type}}, fra {{min}} til {{max}}',
  /** Type hint of a params form field: text */
  'vision.params-form.type.string': 'tekst',
  /** Accessible label of the info icon by the unused params heading, about where types come from */
  'vision.params-form.types-details': 'Om parametertypene',
  /** Heading of the params the query does not use, listed in the params form */
  'vision.params-form.unused': 'Ikke brukt av spørringen',
  /** Before the expressions that use a param, in the params form */
  'vision.params-form.used-in': 'Brukt i',
  /** Accessible label of the `…` menu next to the params view tabs */
  'vision.params.actions': 'Parameterhandlinger',
  /** Accessible label of the button next to the params view tabs that copies the params */
  'vision.params.copy': 'Kopier parametere',
  /** Accessible name of the params JSON editor */
  'vision.params.editor': 'Spørringsparametere, JSON',
  /** Menu item in the params `…` menu exporting TypeScript types for the params */
  'vision.params.export-typescript': 'Eksporter TypeScript …',
  /** Tooltip of the params export menu items when the query uses no params */
  'vision.params.export-unavailable':
    'Spørringen bruker ingen parametere det kan eksporteres typer for',
  /** Menu item in the params `…` menu exporting a Zod schema for the params */
  'vision.params.export-zod': 'Eksporter Zod …',
  /** Note at the top of the dialog exporting types for the params */
  'vision.params.export.source':
    'Utledet fra hvordan spørringen bruker hver parameter, mot arbeidsområdets skjema, på samme måte som parameterskjemaet typer dem.',
  /** Shown in the params export dialog when the workspace schema could not be read */
  'vision.params.export.source-no-schema':
    'Utledet fra hvordan spørringen bruker hver parameter. Arbeidsområdets skjema kunne ikke leses, så parametere som sammenlignes med felter, types bare så langt spørringen tilsier.',
  /** Caution in the params export dialog when the query does not parse */
  'vision.params.export.syntax-error':
    'Spørringen kan ikke tolkes, så parameterne types som unknown inntil den kan det.',
  /** Title of the dialog exporting TypeScript types for the params */
  'vision.params.export.title-typescript': 'Eksporter parametere som TypeScript',
  /** Title of the dialog exporting a Zod schema for the params */
  'vision.params.export.title-zod': 'Eksporter parametere som Zod',
  /** Accessible label of the button next to the params view menu that reformats the params JSON */
  'vision.params.format': 'Formater parametere',
  /** Accessible label of the params view dropdown, with the view it shows such as JSON */
  'vision.params.view.button': 'Rediger parametere som: {{view}}',
  /** Menu item editing the params as a form inferred from the query */
  'vision.params.view.form': 'Skjema',
  /** Menu item editing the params as JSON */
  'vision.params.view.json': 'JSON',
  /** Accessible label of the menu switching how the params are edited */
  'vision.params.view.label': 'Rediger parametere som',
  /** Toast shown after a query URL was pasted and loaded into the tab */
  'vision.paste.parsed': 'Lastet inn spørring fra limt inn URL',
  /** Toast shown after a curl command for a query was pasted and loaded into the tab */
  'vision.paste.parsed-curl': 'Lastet inn spørring fra limt inn cURL-kommando',
  /** Toast shown when a pasted URL used a content variant the tab does not send */
  'vision.paste.unavailable-variant':
    'Den limte inn URL-en brukte varianten «{{variant}}». Velg den i navigasjonslinjen for å kjøre spørringen med den.',
  /** Toast shown when the dataset of a pasted URL is not available here */
  'vision.paste.unknown-dataset':
    'Datasettet «{{dataset}}» i den limte inn URL-en er ikke tilgjengelig her, beholder det gjeldende.',
  /** Toast shown when the perspective of a pasted URL cannot be used */
  'vision.paste.unsupported-perspective':
    'Perspektivet i den limte nettadressen støttes ikke her, så det nåværende beholdes.',
  /** Toast shown when a pasted URL used a content variant, but this workspace has variants switched off */
  'vision.paste.variants-disabled':
    'Den limte nettadressen brukte varianten «{{variant}}». Varianter er slått av i dette arbeidsområdet, så spørringen kjøres uten den.',
  /** Accessible label for the query actions menu */
  'vision.query.actions': 'Spørringshandlinger',
  /** Tooltip when automatic refetching is not available for the API version */
  'vision.query.auto-refetch.unsupported':
    'Automatisk henting på nytt krever API-versjon v2021-03-25 eller nyere.',
  /** Accessible label of the button in the query editor's corner that copies the query */
  'vision.query.copy': 'Kopier spørring',
  /** Accessible name of the query editor */
  'vision.query.editor': 'GROQ-spørring',
  /** Menu item opening the export query dialog */
  'vision.query.export': 'Eksporter spørring…',
  /** Accessible label of the button in the query editor's corner that reformats the query */
  'vision.query.format': 'Formater spørring',
  /** Toast shown when the query could not be reformatted */
  'vision.query.prettify.failed': 'Kunne ikke formatere spørringen',
  /** The Fetch button while a fetch is running, stopping it; paired with Stop live */
  'vision.query.stop': 'Stopp',
  /** Tooltip and accessible label of the Stop button, which stops the running fetch only */
  'vision.query.stop.description': 'Stopp henting',
  /**
   * Button next to Fetch in the classic tool that switches to the redesigned one
   * @deprecated no longer in use
   */
  'vision.redesign.try': 'Prøv den nye designen',
  /**
   * Tooltip of the button next to Fetch in the classic tool that switches to the redesign
   * @deprecated no longer in use
   */
  'vision.redesign.try.description':
    'Bytt til den redesignede Vision-versjonen, i beta. Du kan bytte tilbake når som helst fra sidepanelet.',
  /** Empty state of the response panel before anything was fetched */
  'vision.response.empty': 'Ingenting hentet ennå',
  /** Label for the payload size in the response tab */
  'vision.response.payload-size': 'Størrelse på nyttelast',
  /** Label for the sync tags in the response tab */
  'vision.response.sync-tags': 'Synkroniseringstagger',
  /** Shown when the response carried no sync tags */
  'vision.response.sync-tags.none': 'Ingen synkroniseringstagger i svaret',
  /** Tooltip of a sync tag that stands for the whole of another dataset, read through a cross-dataset reference */
  'vision.response.sync-tags.other-dataset':
    'Denne taggen dekker hele datasettet «{{dataset}}», lest gjennom en referanse på tvers av datasett. Med Sanity Live eller live fetch utløser enhver endring i det datasettet en ny henting.',
  /** Under the sync tags when some of them stand for nothing the lookup could find */
  'vision.response.sync-tags.partly-resolved': undefined, // '{{count}} of {{total}} sync tags could not be resolved and are shown as they came.'
  /** Under the sync tags when looking up what they stand for failed */
  'vision.response.sync-tags.resolve-failed':
    'Kunne ikke løse opp synkroniseringstaggene: {{message}}',
  /** Under the sync tags while the lookup of what they stand for is running */
  'vision.response.sync-tags.resolving': 'Løser opp synkroniseringstagger…',
  /** Tooltip of the Sync tags label while it shows what the tags stand for */
  'vision.response.sync-tags.show-raw': 'Vis synkroniseringstaggene slik de kom',
  /** Tooltip of the Sync tags label while it shows the tags as they came */
  'vision.response.sync-tags.show-resolved': 'Vis hva synkroniseringstaggene står for',
  /** Tooltip of a sync tag the lookup could not resolve */
  'vision.response.sync-tags.unresolved':
    'Ikke løst opp: ingen type, slug, dokument eller datasett som spørringen sammenligner eller leser, svarte med denne taggen innenfor oppslagets {{budget}} forsøk.',
  /** Tooltip of the sync tag that stands for the whole dataset, the `*` or `ALL` tag */
  'vision.response.sync-tags.wildcard':
    'Denne taggen dekker hele datasettet. Med Sanity Live eller live fetch utløser enhver endring i datasettet en ny henting.',
  /** Under the query URL when the request went out as a POST body rather than that URL */
  'vision.response.url.sent-as-post':
    'Sendt som en POST-body: spørringen og parameterne er for lange for en nettadresse, så @sanity/client sendte dem som JSON. Hvis du limer inn denne nettadressen i Vision, lastes spørringen fortsatt.',
  /** Toast shown after the whole result was copied from the result tree or graph */
  'vision.result.copied': 'Resultatet er kopiert til utklippstavlen',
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
  'vision.result.documents.empty': 'Resultatet inneholder ingen dokumenter',
  /** Button in the document list that has Agent Actions change the query for the list to show it */
  'vision.result.documents.fit': 'Oppdater spørringen med AI',
  /** Shown beside the button over a list whose rows lack attributes the list shows, which it names */
  'vision.result.documents.fit.description':
    'Disse radene har ikke {{fields}}. Agent Actions kan legge dem til i spørringen og beholde filteret og kommentarene. Hvert forsøk bruker én AI-kreditt.',
  /** Shown under the expected shape when the result is not a document list */
  'vision.result.documents.fit.description-invalid':
    'Agent Actions kan endre spørringen slik at den lister dokumenter, og beholde filteret og kommentarene. Hvert forsøk bruker én AI-kreditt.',
  /** Shown when the query could not be changed for the document list, above the reason */
  'vision.result.documents.fit.failed': 'Spørringen kunne ikke oppdateres',
  /** Shown while the first attempt at the query for the document list is written */
  'vision.result.documents.fit.progress': 'Oppdaterer spørringen for listen …',
  /** Shown when some items of the result have no _id, with how many and how many items there are */
  'vision.result.documents.invalid.missing-id': undefined, // '{{count}} of {{total}} items have no _id, so Documents cannot list them. _id is required. _type, title, subtitle and media are optional. Expected shape:'
  /** Shown when the result is not an array, so Documents cannot list it */
  'vision.result.documents.invalid.not-array':
    'Dette resultatet er ikke en matrise, så Documents kan ikke liste det. _id er påkrevd. _type, title, subtitle og media er valgfrie. Forventet struktur:',
  /** Button on a row of the document list opening the document in a new browser tab */
  'vision.result.documents.open-new-tab': 'Åpne i ny fane',
  /** Tooltip and accessible label of the button after an `_id` or `_ref` in the result tree, opening that document */
  'vision.result.edit-document': 'Rediger dokument',
  /** Accessible name of the read-only editor showing the result as JSON */
  'vision.result.editor': 'Resultat, JSON',
  /** Empty state of the result view */
  'vision.result.empty': 'Kjør spørringen for å se resultatet her',
  /** Menu item saving the result as a CSV file */
  'vision.result.export-csv': 'Lagre som CSV …',
  /** Menu item saving the result as a JSON file */
  'vision.result.export-json': 'Lagre som JSON …',
  /** Menu item opening the TypeScript export dialog */
  'vision.result.export-typescript': 'Eksporter TypeScript …',
  /** Menu item opening the Zod export dialog */
  'vision.result.export-zod': 'Eksporter Zod …',
  /** Button on a graph node hiding the objects and arrays it holds */
  'vision.result.graph.collapse': 'Skjul innholdet',
  /** Button on a collapsed graph node showing the objects and arrays it holds again */
  'vision.result.graph.expand': undefined, // 'Show the {{count}} objects and arrays it holds'
  /** Button fitting the whole graph in view */
  'vision.result.graph.fit': 'Tilpass til visning',
  /** Accessible label of the graph, saying how to move around in it */
  'vision.result.graph.label':
    'Resultatgraf: dra for å flytte, rull for å zoome. Når grafen har fokus, flytter piltastene, + og - zoomer, og 0 tilpasser',
  /** Ends the note on a graph that leaves part of this result out */
  'vision.result.graph.left-out-hint': 'Trevisningen og JSON-visningen viser alt.',
  /** The last row of a graph node with more entries than it lists */
  'vision.result.graph.more': undefined, // '… {{count}} more'
  /** Note on a graph of a result with more objects and arrays than it draws */
  'vision.result.graph.node-limit': 'Bare de første {{nodes}} objektene og arrayene tegnes.',
  /**
   * Note on a graph whose objects or arrays have more entries than it lists; the nodes are the
   * ones in this result, each with its number of entries
   */
  'vision.result.graph.partial': 'Bare de første {{rows}} oppføringene vises for {{nodes}}.',
  /** After the objects and arrays the note names, how many more list only their first entries */
  'vision.result.graph.partial.more': undefined, // 'and {{count}} more'
  /** An object or array in the note, with how many entries it has (always more than listed) */
  'vision.result.graph.partial.node': '{{name}} ({{entries}} oppføringer)',
  /** Title of the graph node of the result itself */
  'vision.result.graph.root': 'resultat',
  /** Button zooming into the graph */
  'vision.result.graph.zoom-in': 'Zoom inn',
  /** Button zooming out of the graph */
  'vision.result.graph.zoom-out': 'Zoom ut',
  /** Tooltip and accessible label of the result header's menu of export and save options */
  'vision.result.more-actions': 'Flere handlinger',
  /** Accessible label of the result view dropdown, with the view it shows such as JSON */
  'vision.result.view.button': 'Resultatvisning: {{view}}',
  /** View listing a result shaped `*[]{_id, _type, title?, subtitle?, media?}` as document previews */
  'vision.result.view.documents': 'Dokumenter',
  /** View showing the result as a graph of its objects and arrays */
  'vision.result.view.graph': 'Graf',
  /** View showing the result as indented JSON text, to select and copy from */
  'vision.result.view.json': 'JSON',
  /** Accessible label of the menu that switches how the result shows */
  'vision.result.view.label': 'Resultatvisning',
  /** View showing the result as a tree to browse */
  'vision.result.view.tree': 'Tre',
  /** Empty state of the Shared tabs and Restore tabs drawers when the search matches nothing */
  'vision.saved.empty-search': 'Ingen faner samsvarer med søket ditt',
  /** Toast shown when a shared link names an API version that does not exist */
  'vision.saved.link-invalid-api-version':
    'Denne delte lenken kunne ikke åpnes: «{{apiVersion}}» er ikke en gyldig API-versjon.',
  /** Toast shown when a shared link has a parameter whose value is not valid JSON */
  'vision.saved.link-invalid-params':
    'Denne delte lenken kunne ikke åpnes: verdien til parameteren «{{param}}» er ikke gyldig JSON.',
  /** Toast shown when a shared link carries no query */
  'vision.saved.link-missing-query': 'Denne delte lenken kunne ikke åpnes: den har ingen spørring.',
  /** Toast shown when a shared link is not the URL of a Content Lake query */
  'vision.saved.link-not-a-query-url':
    'Denne delte lenken kunne ikke åpnes: den er ikke URL-en til en spørring.',
  /** Menu item loading a shared tab into the active tab */
  'vision.saved.load-in-current-tab': 'Last inn i gjeldende fane',
  /** Menu item opening a shared tab in a new tab */
  'vision.saved.open-in-new-tab': 'Åpne i ny fane',
  /** Toast shown when saved queries were opened as tabs, which happens once in each browser */
  'vision.saved.opened-as-tabs': undefined, // 'Saved queries opened as tabs: {{count}}'
  /** Menu item renaming a shared tab */
  'vision.saved.rename': 'Gi nytt navn',
  /** Toast shown when an opened shared tab used a content variant the tab does not send */
  'vision.saved.unavailable-variant':
    'Denne delte fanen brukte varianten «{{variant}}». Velg den i navigasjonslinjen for å kjøre spørringen med den.',
  /** Toast shown when an opened shared tab names a dataset that is not available here */
  'vision.saved.unknown-dataset':
    'Datasettet «{{dataset}}» i denne delte fanen er ikke tilgjengelig her, så det nåværende beholdes.',
  /** Toast shown when an opened shared tab used a content variant, but this workspace has variants switched off */
  'vision.saved.variants-disabled':
    'Denne delte fanen brukte varianten «{{variant}}». Dette arbeidsområdet har variantene slått av, så spørringen kjøres uten den.',
  /** Completion detail of a document type name without a title, in `_type == "…"` */
  'vision.schema.editor.document-type': 'Dokumenttype',
  /** Under a field's type in its completion info and hover: the schema types that declare it */
  'vision.schema.editor.field-of': 'Felt i {{types}}',
  /** Link at the end of an operator's hover documentation in the query editor */
  'vision.schema.editor.operator-reference': 'Referanse for GROQ-operatorer',
  /** Under a param's type in its hover, when the params give it no value yet */
  'vision.schema.editor.param-not-set':
    'Ingen verdi i parameterne ennå; forventet ut fra hvordan spørringen bruker den',
  /** Under a param's type in its hover: the type is its value in the params */
  'vision.schema.editor.param-value': 'Verdien i parameterne',
  /** Completion detail of the fields every document or reference has (`_id`, `_ref`) */
  'vision.schema.editor.system-field': 'Systemfelt',
  /** Explains the settings that switch Vision's AI features off */
  'vision.settings.ai.description':
    'Disse funksjonene skriver med Sanity Agent Actions og bruker organisasjonens AI-kreditter. Slå av de du ikke vil ha; valget lagres i denne nettleseren.',
  /** Switch in the settings for editing queries with Agent Actions */
  'vision.settings.ai.edit-query': 'Rediger spørringer',
  /** Description of the switch for editing queries with Agent Actions */
  'vision.settings.ai.edit-query.description': 'Rediger endrer spørringen slik du beskriver.',
  /** Switch in the settings that turns every AI feature on or off */
  'vision.settings.ai.enabled': 'Bruk AI-funksjoner',
  /** Switch in the settings for explaining queries with Agent Actions */
  'vision.settings.ai.explain-query': 'Forklar spørringer',
  /** Description of the switch for explaining queries with Agent Actions */
  'vision.settings.ai.explain-query.description':
    'Forklar dette for meg i Forklar-panelet. Spørringsplanen er fortsatt tilgjengelig.',
  /** Switch in the settings for fixing lint problems with Agent Actions */
  'vision.settings.ai.fix-lint': 'Fiks lint-problemer',
  /** Description of the switch for fixing lint problems with Agent Actions */
  'vision.settings.ai.fix-lint.description':
    'Fiks med AI i Lint-panelet fikser problemene linteren fant.',
  /** Switch in the settings for generating mutations with Agent Actions */
  'vision.settings.ai.generate-mutations': 'Generer mutasjoner',
  /** Description of the switch for generating mutations with Agent Actions */
  'vision.settings.ai.generate-mutations.description':
    'Generer i Mutate-panelet skriver mutasjoner fra en beskrivelse.',
  /** Switch in the settings for generating queries with Agent Actions */
  'vision.settings.ai.generate-query': 'Generer spørringer',
  /** Description of the switch for generating queries with Agent Actions */
  'vision.settings.ai.generate-query.description': 'Generer skriver spørringen fra en beskrivelse.',
  /** Title of the settings that switch Vision's AI features off */
  'vision.settings.ai.title': 'AI-funksjoner',
  /** Button in the settings dialog that clears the stored state */
  'vision.settings.clear-storage': 'Tøm lagring',
  /** Confirmation button for clearing the storage */
  'vision.settings.clear-storage.confirm': 'Ja, tøm lagring',
  /** Explanation of what clearing the storage does */
  'vision.settings.clear-storage.description':
    'Sletter funksjonsbiblioteket og de lukkede fanene, og tilbakestiller de åpne fanene og disse standardinnstillingene i denne nettleseren. Delte faner beholdes.',
  /** Toast shown after the storage was cleared */
  'vision.settings.clear-storage.success': 'Lagring tømt',
  /** Explanation at the top of the settings dialog */
  'vision.settings.description':
    'Standardinnstillinger for nye faner. Åpne faner beholder sine egne valg.',
  /** Switch in the settings that reformats a prettified query when the query editor is resized */
  'vision.settings.editor.auto-format-on-resize': 'Autoformater GROQ ved endring av størrelse',
  /** Description of the switch that reformats a prettified query when the query editor is resized */
  'vision.settings.editor.auto-format-on-resize.description':
    'Når spørringseditoren blir bredere eller smalere, legges en spørring som er formatert med Prettify ut på nytt for den nye bredden. Spørringer du har formatert selv, beholdes som de er.',
  /** Title of the settings section about the query editor */
  'vision.settings.editor.title': 'Spørringsredigerer',
  /** Explains the settings that pick the snippets of the Export query dialog and their order */
  'vision.settings.export-snippets.description':
    'Kodeeksemplene dialogen Eksporter spørring tilbyr, som faner i denne rekkefølgen. Slå av de du ikke bruker. Valget lagres i denne nettleseren.',
  /** Accessible label of the button that moves an export snippet one tab later */
  'vision.settings.export-snippets.move-down': 'Flytt {{snippet}} ned',
  /** Accessible label of the button that moves an export snippet one tab earlier */
  'vision.settings.export-snippets.move-up': 'Flytt {{snippet}} opp',
  /** Button that shows every export snippet again, in the default order */
  'vision.settings.export-snippets.reset': 'Tilbakestill til standard',
  /** Title of the settings that pick the snippets of the Export query dialog */
  'vision.settings.export-snippets.title': 'Eksporter kodeeksempler',
  /** Explains the setting listing the fields left out of History diffs */
  'vision.settings.history-diff.description':
    'Én feltsti per linje. En sti treffer på alle nivåer i et resultat, så _rev skjuler revisjonen til alle dokumenter i det. Hver diff kan fortsatt vise dem.',
  /** Button restoring the default fields left out of History diffs */
  'vision.settings.history-diff.reset': 'Tilbakestill til standard',
  /** Label of the setting listing the fields left out of History diffs */
  'vision.settings.history-diff.title': 'Felt skjult fra History-differ',
  /** Switch in the settings that lets the Sync tags row show what each tag stands for */
  'vision.settings.response.resolve-sync-tags': 'Løs opp synkroniseringstagger',
  /** Description of the switch that lets the Sync tags row show what each tag stands for */
  'vision.settings.response.resolve-sync-tags.description':
    'Vis dokumentene hver synkroniseringstagg i Response-panelet står for: alle dokumenter, en type, en id eller en slug. Klikk på Synkroniseringstagger for å bytte til taggene slik de kom. Å finne dokumentene sender noen ekstra spørringer til datasettet svaret kom fra.',
  /** Title of the settings section about the Response panel */
  'vision.settings.response.title': 'Response-panel',
  /** Switch in the settings that turns the Content Source Map features on */
  'vision.settings.source-map.enabled': 'Funksjoner for Content Source Map',
  /** Description of the switch in the settings that turns the Content Source Map features on */
  'vision.settings.source-map.enabled.description':
    'Viser alternativet «Include content source map» og fanen Content Source Map. Når det er av, ber verken spørringer eller kodeeksempler for Eksporter spørring om et source map.',
  /** Label of the setting picking the `resultSourceMap` value queries send */
  'vision.settings.source-map.format': 'Source map-format',
  /** Option of the content source map format setting: `resultSourceMap: true` */
  'vision.settings.source-map.format.default': 'Standard (true)',
  /** Description of the setting picking the `resultSourceMap` value queries send */
  'vision.settings.source-map.format.description':
    'resultSourceMap-verdien som sendes når en spørring ber om et source map: med «Include content source map» på, fra Fetch source map og i kodeeksemplene for Eksporter spørring.',
  /** Option of the content source map format setting: `resultSourceMap: 'withKeyArraySelector'` */
  'vision.settings.source-map.format.with-key-array-selector':
    'Array-elementer etter _key (withKeyArraySelector)',
  /** Title of the settings section about Content Source Maps */
  'vision.settings.source-map.title': 'Content Source Map',
  /** Title of the settings dialog */
  'vision.settings.title': 'Innstillinger',
  /** Empty state of the shared tabs panel */
  'vision.shared.empty':
    'Ingen delte faner ennå. For å dele en med alle som bruker dette datasettet, bruk Del fane i Flere handlinger-menyen over spørringen.',
  /** Shortcut description: close dialogs and menus */
  'vision.shortcuts.close': 'Lukk dialoger og menyer',
  /** Shortcut description: close the query tab that is showing */
  'vision.shortcuts.close-tab': 'Lukk gjeldende fane',
  /** Shortcut that lists the functions matching the name being typed in the query editor */
  'vision.shortcuts.complete': 'Fullfør et funksjonsnavn',
  /** Shortcut description: copy the query, or the params while they have focus */
  'vision.shortcuts.copy-query': 'Kopier spørringen, eller parametrene mens de har fokus',
  /** Shortcut that turns the selected projection, or the one around the cursor, into a custom function */
  'vision.shortcuts.extract-function': 'Trekk ut projeksjonen ved markøren til en funksjon',
  /** Shortcut description: run the query */
  'vision.shortcuts.fetch': 'Hent spørringen',
  /**
   * Note under the editor shortcuts in the keyboard shortcuts dialog. Tab indents inside the code
   * editors, so the keyboard needs another way out of them
   */
  'vision.shortcuts.leave-editor':
    'Tab rykker inn i en editor. For å forlate en med tastaturet, trykk Esc, og deretter Tab eller Shift+Tab innen to sekunder.',
  /** Shortcut description: open a new query tab */
  'vision.shortcuts.new-tab': 'Åpne en ny fane',
  /** Shortcut description: move the cursor to the next lint finding in the query editor */
  'vision.shortcuts.next-finding': 'Hopp til neste lint-funn',
  /** Shortcut description: show the query tab after the current one, the first after the last */
  'vision.shortcuts.next-tab': 'Gå til neste fane',
  /** Shortcut description: reformat the query, or the params JSON while it has focus */
  'vision.shortcuts.prettify': 'Formater spørringen, eller params-JSON mens den har fokus',
  /** Shortcut description: show the query tab before the current one, the last before the first */
  'vision.shortcuts.previous-tab': 'Gå til forrige fane',
  /**
   * Note under the tab shortcuts in the keyboard shortcuts dialog. Browsers keep VS Code's keys
   * for their own tabs, except in an app window, which has none; `keys` lists them, eg "⌘+N, ⌘+W"
   */
  'vision.shortcuts.tabs-app-window':
    'VS Codes egne hurtigtaster for faner fungerer også i et installert appvindu: {{keys}}',
  /** Title of the keyboard shortcuts dialog */
  'vision.shortcuts.title': 'Hurtigtaster',
  /** Sidebar item and drawer title for the tabs closed in the last 30 days, which can be reopened */
  'vision.sidebar.closed-tabs': 'Gjenopprett faner',
  /** Sidebar toggle: show icons only */
  'vision.sidebar.collapse': 'Skjul sidepanel',
  /** Sidebar toggle: show labels next to the icons */
  'vision.sidebar.expand': 'Utvid sidepanel',
  /** Accessible label for the sidebar navigation */
  'vision.sidebar.label': 'Vision-sidepanel',
  /** Sidebar item opening the settings dialog */
  'vision.sidebar.settings': 'Innstillinger',
  /** Sidebar item and drawer title for shared tabs, the tabs stored as shared queries */
  'vision.sidebar.shared-queries': 'Delte faner',
  /** Sidebar item opening the keyboard shortcuts dialog */
  'vision.sidebar.shortcuts': 'Hurtigtaster',
  /** Accessible name of the read-only editor showing the content source map as JSON */
  'vision.source-map.editor': 'Content source map, JSON',
  /** Empty state of the content source map panel */
  'vision.source-map.empty': 'Dette svaret har ingen content source map.',
  /** Empty state of the content source map panel after "Fetch source map" came back without one */
  'vision.source-map.empty-after-fetch': 'Spørringen returnerte uten en content source map.',
  /** Button in the content source map panel that runs the query once with a source map */
  'vision.source-map.fetch': 'Hent source map',
  /** Explains the "Fetch source map" button */
  'vision.source-map.fetch.description':
    'Kjører spørringen én gang med et source map, bare for denne fanen. Resultatet og alternativene dine forblir uendret.',
  /** Shown when "Fetch source map" failed; `message` is the error */
  'vision.source-map.fetch.error': 'Kunne ikke hente source map: {{message}}',
  /** Explains the "Include content source map" option, next to the button that shows it */
  'vision.source-map.include-hint':
    'For å få et source map ved hver henting, slå på «Include content source map» under Alternativer. Eksporterte spørringsutdrag ber da om et også.',
  /** Beside the content source map's view menu, when the map came from "Fetch source map" */
  'vision.source-map.one-off': 'Hentet én gang, frem til neste henting',
  /** Button in the content source map panel that opens Options on "Include content source map" */
  'vision.source-map.show-option': 'Vis alternativ',
  /** Accessible label of the divider between the result and the response details panel */
  'vision.split.bottom-panel':
    'Endre størrelsen på panelet med svardetaljer: dra eller bruk piltastene; Home og End går til ytterpunktene, Enter tilbakestiller',
  /** Accessible label of the divider between the query editor and the params */
  'vision.split.query-params':
    'Endre størrelsen på spørringen og parameterne: dra eller bruk piltastene; Home og End går til ytterpunktene, Enter tilbakestiller',
  /** Accessible label of the divider between the query editor and the request details panel */
  'vision.split.request-bottom-panel':
    'Endre størrelsen på panelet med forespørselsdetaljer: dra eller bruk piltastene; Home og End går til ytterpunktene, Enter tilbakestiller',
  /** Accessible label of the divider between the request and response panes */
  'vision.split.request-response':
    'Endre størrelsen på forespørsels- og svarpanelene: dra eller bruk piltastene; Home og End går til ytterpunktene, Enter tilbakestiller',
  /** Toast shown when the tab being shared is the same query as one already shared */
  'vision.tabs.already-shared': 'Denne fanen er allerede delt',
  /** Accessible label for the button closing a query tab */
  'vision.tabs.close-tab': 'Lukk fane',
  /** Accessible label for the list of query tabs */
  'vision.tabs.label': 'Spørringsfaner',
  /** Accessible label for the button opening a new query tab */
  'vision.tabs.new-tab': 'Ny fane',
  /**
   * Menu item sharing a tab with everyone using the dataset, or sharing a shared tab again after
   * it changed, and the title of the dialog confirming a first share
   */
  'vision.tabs.share': 'Del fane',
  /** Toast shown when sharing a tab failed */
  'vision.tabs.share-failed': 'Kunne ikke dele fanen',
  /** Toast shown when a tab was shared */
  'vision.tabs.share-success': 'Fane delt',
  /** Toast shown when a shared tab was shared again, replacing what was shared */
  'vision.tabs.share-update-success': 'Delt fane oppdatert',
  /** Accessible label of the icon marking a tab the user shared */
  'vision.tabs.shared': 'Delt fane',
  /** Toast shown when edits to a shared tab could not be saved, so they are undone */
  'vision.tabs.sync-failed': 'Kunne ikke lagre endringene dine i den delte fanen',
  /** Placeholder of the input renaming a tab */
  'vision.tabs.title-placeholder': 'Fanetittel',
  /** Menu item that stops sharing a tab: the tab stays open, only for the user who shared it */
  'vision.tabs.unshare': 'Slutt å dele fane',
  /** Toast shown when unsharing a tab failed */
  'vision.tabs.unshare-failed': 'Kunne ikke slutte å dele fanen',
  /** Toast shown when a tab was unshared */
  'vision.tabs.unshare-success': 'Deling av fane avsluttet',
  /** Title of a tab whose query is still empty */
  'vision.tabs.untitled': 'Spørring uten tittel',
  /** Title the browser shows for the WebMCP tool that lints a query */
  'vision.webmcp.check-query': 'Sjekk en GROQ-spørring i Vision',
  /** Title the browser shows for the WebMCP tool that describes the workspace schema */
  'vision.webmcp.describe-schema': 'Beskriv skjemaet i Vision',
  /** Title the browser shows for the WebMCP tool that returns a query plan */
  'vision.webmcp.explain-query': 'Forklar en GROQ-spørring i Vision',
  /** Title the browser shows for the WebMCP tool that reads the active Vision tab */
  'vision.webmcp.get-state': 'Les den åpne Vision-fanen',
  /** Title the browser shows for the WebMCP tool that opens a query in a new tab */
  'vision.webmcp.open-query': 'Åpne en GROQ-spørring i Vision',
  /** Title the browser shows for the WebMCP tool that runs mutations as a dry run */
  'vision.webmcp.preview-mutations': 'Forhåndsvis mutasjoner i Vision',
  /** Title the browser shows for the WebMCP tool that runs a query */
  'vision.webmcp.run-query': 'Kjør en GROQ-spørring i Vision',
})
