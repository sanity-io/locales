import {removeUndefinedLocaleResources} from 'sanity'

export default removeUndefinedLocaleResources({
  /** Label for action "Copy to clipboard", tied to the "Query URL" field. Also used for accessibility purposes on button */
  'action.copy-url-to-clipboard': 'Kopier til udklipsholder',
  /**
   * Label for deleting a query
   * @deprecated no longer in use
   */
  'action.delete': 'Slet',
  /**
   * Label for editing a query's title
   * @deprecated no longer in use
   */
  'action.edit-title': 'Rediger titel',
  /**
   * Label for stopping an ongoing listen operation
   * @deprecated no longer in use
   */
  'action.listen-cancel': 'Stop',
  /**
   * Label for setting up a listener
   * @deprecated no longer in use
   */
  'action.listen-execute': 'Lyt',
  /**
   * Label for query loading table
   * @deprecated no longer in use
   */
  'action.load-queries': 'Indlæs forespørgsler',
  /**
   * Label for loading a query
   * @deprecated no longer in use
   */
  'action.load-query': 'Indlæs forespørgsel',
  /** Label for cancelling an ongoing query */
  'action.query-cancel': 'Annuller',
  /** Label for executing the query, eg doing a fetch */
  'action.query-execute': 'Hent',
  /**
   * Label for saving a query
   * @deprecated no longer in use
   */
  'action.save-personal-copy': 'Gem personlig kopi',
  /**
   * Label for saving a personal query
   * @deprecated no longer in use
   */
  'action.save-personal-query': 'Gem som personlig',
  /**
   * Label for saving a query
   * @deprecated no longer in use
   */
  'action.save-query': 'Gem forespørgsel',
  /**
   * Label for saving a shared query
   * @deprecated no longer in use
   */
  'action.save-shared-query': 'Gem som delt',
  /**
   * Label for unsharing a query
   * @deprecated no longer in use
   */
  'action.unshare': 'Annuller deling',
  /**
   * Label for updating a query
   * @deprecated no longer in use
   */
  'action.update': 'Opdater',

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
  'label.edited': 'Redigeret',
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
  'label.personal': 'Personlig',
  /**
   * Label for savedAt date
   * @deprecated no longer in use
   */
  'label.saved-at': 'Gemt den',
  /**
   * Saved queries
   * @deprecated no longer in use
   */
  'label.saved-queries': 'Gemte forespørgsler',
  /** Search queries */
  'label.search-queries': 'Søg i forespørgsler',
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
  'label.untitled-query': 'Uden titel',

  /** Error message for when the "Params" input are not a valid json */
  'params.error.params-invalid-json': 'Parametre er ikke gyldig JSON',
  /** Label for "Params" (parameters) editor/input */
  'params.label': 'Parametre',

  /** Label for 'Column' indicator when there is an error within the query */
  'query.error.column': 'Kolonne',
  /** Label for 'Line' indicator when there is an error within the query */
  'query.error.line': 'Linje',
  /** Extra explanation when a 400 is returned for a release perspective on an old API version */
  'query.error.unsupported-release-perspective':
    'Denne API-version understøtter ikke komplekse perspektiver. Brug {{apiVersion}} eller nyere.',
  /** Extra explanation when a 400 is returned for a variant on an incompatible API version */
  'query.error.unsupported-variant':
    'Denne API-version understøtter ikke indholdsvarianter. Brug {{apiVersion}} eller nyere.',
  /** Label for "Query" editor/input */
  'query.label': 'Forespørgsel',
  /** Label for the "Query URL" field, shown after executing a query, and allows for copying */
  'query.url': 'Forespørgsels URL',

  /** Label for "End to End time" information of the fetched query */
  'result.end-to-end-time-label': 'Ende-til-ende',
  /** Label for "Execution time" information of the fetched query */
  'result.execution-time-label': 'Udførelse',
  /** Label for "Result" explorer/view */
  'result.label': 'Resultat',
  /** Tooltip text shown when the query result is not encodable as CSV */
  'result.save-result-as-csv.not-csv-encodable': 'Resultatet kan ikke kodes som CSV',
  /**
   * Label for "Save result as" result action
   * @deprecated no longer in use
   */
  'result.save-result-as-format': 'Gem resultat som <SaveResultButtons/>',
  /**
   * "Not applicable" message for when there is no Execution time or End to End time information
   * available for the query (eg when the query has not been executed, or errored)
   */
  'result.timing-not-applicable': 'i/t',

  /**
   * Query already saved error label
   * @deprecated no longer in use
   */
  'save-query.already-saved': 'Forespørgsel allerede gemt',
  /** Save error label */
  'save-query.error': 'Fejl ved gemning af forespørgsel',
  /**
   * Save personal copy success label
   * @deprecated no longer in use
   */
  'save-query.personal-copy-success': 'Personlig kopi gemt',
  /** Warning displayed before sharing a query */
  'save-query.share-warning':
    'Delte forespørgsler gemmes som dokumenter i dit dataset og tæller med i din dokumentkvote.',
  /**
   * Save shared query success label
   * @deprecated no longer in use
   */
  'save-query.shared-success': 'Delt forespørgsel gemt',
  /**
   * Save success label
   * @deprecated no longer in use
   */
  'save-query.success': 'Forespørgsel gemt',
  /**
   * Save unshared query success label
   * @deprecated no longer in use
   */
  'save-query.unshared-success': 'Forespørgsel flyttet til personlig',

  /** Label for the "API version" dropdown in settings */
  'settings.api-version-label': 'API version',
  /** Tooltip shown when the API version selector is locked because a variant is selected */
  'settings.api-version-locked-for-variant':
    'Når en variant er valgt, skal API-versionen være {{apiVersion}}.',
  /**
   * Label for the "Custom API version" input in settings, shown when "other" is chosen as API version
   * @deprecated no longer in use
   */
  'settings.custom-api-version-label': 'Brugerdefineret API version',
  /** Label for the "Dataset" dropdown in vision settings */
  'settings.dataset-label': 'Dataset',
  /** Error label for when the API version in 'Custom API version' input is invalid */
  'settings.error.invalid-api-version': 'Ugyldig API version',
  /**
   * Label for the "other" versions within the "API version" dropdown
   * @deprecated no longer in use
   */
  'settings.other-api-version-label': 'Anden',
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
    'Perspektivet "<code>previewDrafts</code>" er blevet omdøbt til "<code>drafts</code>" og er nu forældet. Denne ændring er gældende for alle versioner med perspektivstøtte (>= v2021-03-25).',
  /**
   * Call to action to read the docs related to "Perspectives"
   * @deprecated no longer in use
   */
  'settings.perspectives.action.docs-link': 'Læs dokumentation',
  /** Option for selecting default perspective */
  'settings.perspectives.default': 'Intet perspektiv (API standard)',
  /**
   * Description for popover that explains what "Perspectives" are
   * @deprecated no longer in use
   */
  'settings.perspectives.description':
    'Perspektiver tillader din forespørgsel at køre mod forskellige "visninger" af indholdet i dit dataset',
  /**
   * Description for upcoming default perspective change
   * @deprecated no longer in use
   */
  'settings.perspectives.new-default.description':
    'Standardperspektivet vil ændre sig fra "<code>raw</code>" til "<code>published</code>" i en kommende API-version. Konsulter venligst dokumentationen for flere detaljer.',
  /**
   * Label for the pinned release perspective
   * @deprecated no longer in use
   */
  'settings.perspectives.pinned-release-label': 'Fastgjort udgivelse',
  /** Label for the scheduled drafts perspective */
  'settings.perspectives.scheduled-drafts': 'Planlagte udkast',
  /**
   * Title for popover that explains what "Perspectives" are
   * @deprecated no longer in use
   */
  'settings.perspectives.title': 'Perspektiver',

  /** Tooltip and accessible label of the `…` buttons that open a menu of more actions */
  'vision.actions.more': 'Flere handlinger',
  /** Tooltip line of every control that calls Sanity Agent Actions, which bills AI credits */
  'vision.agent-actions.credits': 'Bruger én AI-kredit pr. forespørgsel',
  /** Under an Agent Actions control: the organization's AI credits balance this month */
  'vision.ai-credits.balance': '{{balance}} af {{quota}} AI-kreditter tilbage denne måned.',
  /** Under an Agent Actions control: the credits used beyond the plan's monthly quota */
  'vision.ai-credits.deficit':
    '{{used}} AI-kreditter brugt denne måned, {{deficit}} mere end de {{quota}}, der er inkluderet.',
  /** Body of the out-of-credits card, with the credits used and the plan's monthly quota */
  'vision.ai-credits.limit.description':
    'Din organisation har brugt {{used}} af sine {{quota}} AI-kreditter denne måned, så Sanity Agent Actions er sat på pause indtil næste måned, eller indtil dens forbrugsgrænse hæves.',
  /** Body of the out-of-credits card when the usage and the quota are unknown */
  'vision.ai-credits.limit.description-unknown':
    'Din organisation har nået sin forbrugsgrænse for AI-kreditter, så Sanity Agent Actions er sat på pause indtil næste måned, eller indtil grænsen hæves.',
  /** Body of the out-of-credits card where a bigger plan comes with more credits */
  'vision.ai-credits.limit.description-upgrade':
    'Din organisation har brugt {{used}} af de {{quota}} AI-kreditter, som dens abonnement inkluderer denne måned, så Sanity Agent Actions er sat på pause indtil næste måned, eller indtil abonnementet opgraderes.',
  /** Body of the out-of-credits card where a bigger plan comes with more credits, when the usage and the quota are unknown */
  'vision.ai-credits.limit.description-upgrade-unknown':
    'Din organisation har brugt alle de AI-kreditter, som dens abonnement inkluderer denne måned, så Sanity Agent Actions er sat på pause indtil næste måned, eller indtil abonnementet opgraderes.',
  /** Link in the out-of-credits card to the documentation of AI credits */
  'vision.ai-credits.limit.learn-more': 'Sådan fungerer AI-kreditter',
  /** Button in the out-of-credits card leading to the organization's spending limits in Manage */
  'vision.ai-credits.limit.manage': 'Administrer AI-kreditter',
  /** Title of the card shown where the organization is out of AI credits */
  'vision.ai-credits.limit.title': 'Ikke flere AI-kreditter',
  /** Button in the out-of-credits card opening the upsell dialog for a plan with more AI credits */
  'vision.ai-credits.limit.upgrade': 'Opgrader abonnement',
  /** Link after the AI credits note, to the organization's AI usage in Manage */
  'vision.ai-credits.usage': 'AI-forbrug',
  /** Under an Agent Actions control: the credits used, on a plan without a quota */
  'vision.ai-credits.used': '{{used}} AI-kreditter brugt denne måned.',
  /** Button in the request column's action bar naming the API version requests go out with */
  'vision.api-version.button': 'API {{version}}',
  /** The API version button while queries go through the API CDN */
  'vision.api-version.button-cdn': 'API CDN {{version}}',
  /** The API version button while the "Other" API version input holds an unfinished version */
  'vision.api-version.button-invalid': 'Ufærdig API-version',
  /** Tooltip of the API version button */
  'vision.api-version.tooltip':
    'Forespørgsler køres mod API-version {{version}}. Vælg for at ændre den i Indstillinger.',
  /** Tooltip of the API version button while queries go through the API CDN */
  'vision.api-version.tooltip-cdn':
    'Forespørgsler køres mod API CDN med API-version {{version}}. Vælg for at ændre den i Indstillinger.',
  /**
   * Tooltip of the API version button while the API CDN is asked for but the perspective, as the
   * perspective select names it, keeps queries on the API
   */
  'vision.api-version.tooltip-cdn-blocked':
    "Forespørgsler køres mod API'et med API-version {{version}}, ikke API CDN: det understøtter ikke perspektivet {{perspective}}. Vælg for at ændre det i Indstillinger.",
  /** Tooltip of the API version button while the "Other" input holds an unfinished version */
  'vision.api-version.tooltip-invalid':
    'API-versionen i Indstillinger er ufærdig, så intet kan hentes, før den er komplet.',
  /** Tooltip of the API version button while a selected variant forces the variants API version */
  'vision.api-version.tooltip-locked':
    'Forespørgsler køres mod API-version {{version}}, som den valgte variant kræver.',
  /**
   * Tooltip of the API version button while the API version is too old for the tab's perspective,
   * which is left off the queries; the perspective is named as the perspective select names it
   */
  'vision.api-version.tooltip-perspective-not-sent':
    'Forespørgsler køres mod API-version {{version}} uden perspektivet {{perspective}}, som denne version ikke understøtter. Vælg for at se hvorfor i Indstillinger.',
  /** When a tab in the Restore tabs drawer was closed; `date` is the date and time */
  'vision.closed-tabs.closed-at': 'Lukket {{date}}',
  /** Menu item deleting a tab from the Restore tabs drawer for good */
  'vision.closed-tabs.delete': 'Slet permanent',
  /** Empty state of the Restore tabs drawer */
  'vision.closed-tabs.empty': 'Ingen lukkede faner. Faner, du lukker, gemmes her i 30 dage.',
  /** Menu item reopening a tab from the Restore tabs drawer */
  'vision.closed-tabs.restore': 'Gendan fane',
  /** Copy button of a pane header, for a moment after it copied */
  'vision.copied': 'Kopieret',
  /** Label of the document after the change in the Delta panel */
  'vision.delta.after': 'Efter',
  /** Label of the document before the change in the Delta panel */
  'vision.delta.before': 'Før',
  /** What the Delta panel does */
  'vision.delta.description':
    'Kører forespørgslen i delta-tilstand, som GROQ-drevne webhooks, listeners og Sanity Functions gør: before() og after() er et dokument før og efter en ændring, @ er dokumentet efter ændringen, og delta::changedAny() sammenligner dem. Den kører i browseren med groq-js. En tom side betyder intet dokument: ændringen opretter eller sletter det.',
  /** Label of the document ID field in the Delta panel */
  'vision.delta.document-id': 'Dokument-ID',
  /** Shown when there is a query but no documents to compare */
  'vision.delta.empty':
    'Indlæs et dokuments historik, eller skriv dokumenterne ind under Før og Efter.',
  /** Shown when the query fails in delta mode */
  'vision.delta.failed': 'Forespørgslen kunne ikke køres i delta-tilstand: {{message}}',
  /** Shown when the After document is not valid JSON */
  'vision.delta.invalid-after': 'Efter er ikke gyldig JSON: {{message}}',
  /** Shown when the Before document is not valid JSON */
  'vision.delta.invalid-before': 'Før er ikke gyldig JSON: {{message}}',
  /** Button loading the document's revisions from the History API */
  'vision.delta.load': 'Indlæs historik',
  /** Shown when the history could not be loaded */
  'vision.delta.load-failed': 'Historikken kunne ikke indlæses: {{message}}',
  /** A delta filter that is true for the change */
  'vision.delta.matches':
    'Matcher: en webhook eller funktion med dette filter kører for denne ændring.',
  /** A delta filter that is false for the change */
  'vision.delta.no-match':
    'Matcher ikke: en webhook eller funktion med dette filter kører ikke for denne ændring.',
  /** Shown while the query or its params cannot be sent */
  'vision.delta.no-request':
    'Ret forespørgslen og dens parametre for at køre den i delta-tilstand.',
  /** Heading of the delta result */
  'vision.delta.result': 'Resultat',
  /** The After choice for a change that deletes the document */
  'vision.delta.revision.none-after': 'Intet: ændringen sletter dokumentet',
  /** The Before choice for a change that creates the document */
  'vision.delta.revision.none-before': 'Intet: ændringen opretter dokumentet',
  /** A revision in the Before and After lists */
  'vision.delta.revision.option': '{{time}} · {{revision}}',
  /** Accessible label for the button that closes the sidebar drawer */
  'vision.drawer.close': 'Luk panel',
  /** Button under the query editor that opens the bar changing the query as described */
  'vision.edit.button': 'Rediger',
  /** Explanation under the edit query field */
  'vision.edit.description':
    'Sanity Agent Actions ændrer GROQ som beskrevet af dig, ud fra dokumenttyperne, og Content Lake kontrollerer hvert forsøg; hvert forsøg bruger én AI-kredit. Det erstatter denne fanes forespørgsel og kører den; fortryd i editoren henter den tidligere forespørgsel tilbage.',
  /** Shown when the query could not be changed, above the reason */
  'vision.edit.failed': 'Forespørgslen kunne ikke ændres',
  /** Accessible label of the description field in the edit query bar */
  'vision.edit.label': 'Hvordan skal forespørgslen ændres?',
  /** Placeholder of the description field in the edit query bar */
  'vision.edit.placeholder': 'Hent også forfatterens navn, og vis kun udgivne indlæg',
  /** Shown while the first attempt at the changed query is written */
  'vision.edit.progress': 'Ændrer forespørgslen…',
  /** Button changing the query */
  'vision.edit.submit': 'Rediger',
  /** The Copy button in the corner of the query and params editors, for a few seconds after a copy */
  'vision.editor.copied': 'Kopieret',
  /** Button in the corner of the query and params editors that reformats their text */
  'vision.editor.format': 'Formatér',
  /** Explanation at the top of the Explain panel */
  'vision.explain.description':
    'Forespørgselsplanen er den måde, Content Lake kører forespørgslen på: hvad den læser, filtrerer og sorterer under læsningen, og hvad der er tilbage til senere trin. Forklar det her for mig lader Sanity Agent Actions beskrive forespørgslen i almindelige ord, sige om den kører godt og foreslå, hvordan den kan forbedres, hvilket bruger én AI-kredit.',
  /** Explanation at the top of the Explain panel when the AI explanation is switched off */
  'vision.explain.description-plan':
    'Forespørgselsplanen er den måde, Content Lake kører forespørgslen på: hvad den læser, filtrerer og sorterer under læsningen, og hvad der er tilbage til senere trin.',
  /** Toggle under the explanation showing how the query plan runs the query, step by step */
  'vision.explain.details': 'Hvordan den kører, i detaljer',
  /** Shown in the Explain panel while the query is empty */
  'vision.explain.empty': 'Skriv en forespørgsel for at få den forklaret.',
  /** Button in the Explain panel asking Agent Actions to explain the query and its plan */
  'vision.explain.explain': 'Forklar det her for mig',
  /** Shown when the explanation could not be written */
  'vision.explain.failed': 'Forespørgslen kunne ikke forklares: {{message}}',
  /** Button under the explanation's suggestions that has Agent Actions make them to the query */
  'vision.explain.improve': 'Forbedr forespørgsel',
  /** Explanation under the Improve query button */
  'vision.explain.improve.description':
    'Sanity Agent Actions foretager disse ændringer i GROQ-forespørgslen sammen med dokumenttyperne, og Content Lake kontrollerer hvert forsøg; hvert forsøg bruger én AI-kredit. Det erstatter denne fanes forespørgsel og kører den; fortryd i editoren henter den forrige forespørgsel tilbage.',
  /** Shown when the query could not be improved, above the reason */
  'vision.explain.improve.failed': 'Forespørgslen kunne ikke forbedres',
  /** Shown while the first attempt at the improved query is written */
  'vision.explain.improve.progress': 'Forbedrer forespørgslen…',
  /** A count the index computes without reading the documents */
  'vision.explain.insight.aggregate': 'Talt i indekset uden at læse dokumenterne.',
  /** A subquery the plan runs once for all documents */
  'vision.explain.insight.batched-subquery':
    'Underforespørgslen kører én gang for alle dokumenterne i et enkelt samlet opslag, ikke én gang pr. dokument.',
  /** Part of the filter runs in memory; the expression follows */
  'vision.explain.insight.filter-in-memory':
    'En del af filteret kører i hukommelsen efter læsning: hvert dokument, som indekset lader passere, læses først, hvilket bliver langsomt på store datasets. Joins (->) og funktioner i et filter kan ikke bruge indekset.',
  /** The in-memory filter when the verdict is that the query cannot be faster */
  'vision.explain.insight.filter-in-memory.cannot-improve':
    'En del af filteret kører i hukommelsen, efter at dokumenterne er læst. Det er det arbejde, disse data kræver, og der findes ikke en hurtigere måde.',
  /** The index sorts and limits while reading */
  'vision.explain.insight.index-sort-limit':
    'Indekset sorterer og begrænser dokumenterne, mens de læses.',
  /** The plan slices in memory */
  'vision.explain.insight.slice-in-memory':
    'Udsnittet tages i hukommelsen efter læsning, ikke som en grænse under læsning.',
  /** The in-memory slice when the verdict is that the query cannot be faster */
  'vision.explain.insight.slice-in-memory.cannot-improve':
    'Udsnittet tages i hukommelsen efter læsning. Det er det arbejde, disse data kræver, og der findes ikke en hurtigere måde.',
  /** The plan sorts in memory */
  'vision.explain.insight.sort-in-memory':
    'Sorteringen sker i hukommelsen efter læsning af alle match. Sortér efter attributter, som indekset kan sortere efter.',
  /** The in-memory sort when the verdict is that the query cannot be faster */
  'vision.explain.insight.sort-in-memory.cannot-improve':
    'Sorteringen sker i hukommelsen efter læsning af alle match. Det er det arbejde, disse data kræver, og der findes ikke en hurtigere måde.',
  /** Link under the plan insights to the guide on fast queries */
  'vision.explain.insights.guide': 'GROQ med høj ydeevne',
  /** Heading of the plan insights in the Explain panel */
  'vision.explain.insights.title': 'Hvad der skiller sig ud',
  /** Shown in the Explain panel while there is a query but an option, the API version, is unfinished */
  'vision.explain.invalid-options':
    'Ret API-versionen i Indstillinger for at forklare forespørgslen.',
  /** Shown in the Explain panel while there is a query but the params are not valid */
  'vision.explain.invalid-params': 'Ret fejlene i Params for at forklare forespørgslen.',
  /** Button in the Explain panel fetching the query plan */
  'vision.explain.plan': 'Vis forespørgselsplanen',
  /** Shown when the query plan could not be fetched */
  'vision.explain.plan-failed': 'Forespørgselsplanen kunne ikke hentes: {{message}}',
  /** Heading of the query plan in the Explain panel */
  'vision.explain.plan-title': 'Forespørgselsplan',
  /** Heading of the explanation's list of changes that would make the query faster */
  'vision.explain.suggestions.title': 'Her er måder, du kan forbedre din forespørgsel på',
  /** Verdict of an explanation: the query does slow work, but there is no faster way to get its data */
  'vision.explain.verdict.cannot-improve':
    'Denne forespørgsel kræver noget arbejde, men der findes ikke rigtig en hurtigere måde at hente disse data på',
  /** Verdict of an explanation: a change to the query would make it faster */
  'vision.explain.verdict.improvable': 'Denne forespørgsel kan blive hurtigere',
  /** Verdict of an explanation: the query runs well as it is */
  'vision.explain.verdict.performant': 'Dette er en god, hurtig forespørgsel',
  /** Toast shown after a code snippet was copied */
  'vision.export-query.copied': 'Kodestump kopieret til udklipsholderen',
  /** Label for the button that copies a code snippet */
  'vision.export-query.copy': 'Kopiér kodestump',
  /** Label for the button that copies every file of a code snippet, each under a comment with its path */
  'vision.export-query.copy-all': 'Kopiér alle filer',
  /** Accessible label and tooltip of the icon button in a file's header that copies that file */
  'vision.export-query.copy-file': 'Kopiér fil',
  /** Explanation at the top of the export query dialog */
  'vision.export-query.description':
    'Kør denne forespørgsel uden for studiet med en af disse kodestumper.',
  /** Note under the curl snippet when the query is sent as a request body rather than in the URL */
  'vision.export-query.post-body-note':
    "Forespørgslen og params udgør {{size}} tegn som søgeparametre; fra {{limit}} og opefter sender @sanity/client dem som en JSON-body i stedet for i URL'en, så kodestumpen gør det samme.",
  /** Title of the dialog that exports the query as code snippets */
  'vision.export-query.title': 'Eksportér forespørgsel',
  /** Note under a snippet that reads an API token, because its perspective includes drafts or releases */
  'vision.export-query.token-env-note':
    'Perspektivet {{perspective}} returnerer kladder eller udgivelsesversioner, som kun en autentificeret forespørgsel kan læse. Sæt SANITY_API_TOKEN til et token med læseadgang, og kun på serveren.',
  /** Toast shown after the generated code was copied */
  'vision.export-types.copied': 'Kode kopieret til udklipsholderen',
  /** Label for the button that copies the generated code */
  'vision.export-types.copy': 'Kopiér kode',
  /** Shown in the types dialog when there is neither a schema evaluation nor a result */
  'vision.export-types.empty':
    'Hent forespørgslen først, så der er et resultat at udlede typer fra.',
  /** Why the workspace schema could not be used for the types; shown under the result fallback note */
  'vision.export-types.schema-unavailable':
    'Workspace-skemaet kunne ikke bruges til denne forespørgsel: {{message}}',
  /** Note shown when the types were derived from the fetched result instead of the schema */
  'vision.export-types.source.result':
    'Udledt fra det hentede resultat, da forespørgslen ikke kunne evalueres mod workspace-skemaet.',
  /** Note shown when the types were derived from the workspace schema */
  'vision.export-types.source.schema':
    'Udledt fra workspace-skemaet, på samme måde som sanity typegen gør det.',
  /** Shown when the schema cannot be evaluated and the shown result belongs to an older query */
  'vision.export-types.stale-result':
    'Det viste resultat blev hentet for en anden forespørgsel eller andre params. Hent den aktuelle forespørgsel først, så der er et resultat at udlede typer fra.',
  /** Title of the dialog exporting TypeScript types for the result */
  'vision.export-types.title-typescript': 'Eksportér TypeScript',
  /** Title of the dialog exporting a Zod schema for the result */
  'vision.export-types.title-zod': 'Eksportér Zod',
  /** Button of a library function the query does not declare, which declares it at the top */
  'vision.functions.add': 'Føj til forespørgsel',
  /** Shown on a library function the query declares the same way */
  'vision.functions.declared': 'I denne forespørgsel',
  /** Lint action on a call of a library function the query does not declare */
  'vision.functions.editor.add-from-library': 'Deklarér den',
  /** Note in a function's hover documentation: the API version it needs */
  'vision.functions.editor.api-version': 'Kræver API-version {{version}} eller nyere',
  /** Detail of a completion for a custom function the query declares */
  'vision.functions.editor.completion-declared': 'i denne forespørgsel',
  /** Detail of a completion for a library function, which declares it too */
  'vision.functions.editor.completion-library': 'fra dit bibliotek',
  /** Note in the hover documentation of a custom function the query declares */
  'vision.functions.editor.declared-on': 'Brugerdefineret funktion, deklareret på linje {{line}}',
  /** Note in the hover documentation of the functions that only work in delta mode */
  'vision.functions.editor.delta-only':
    'Virker kun i delta-tilstand, hvor webhooks og Sanity Functions kører deres filtre',
  /** Button over a selected projection in the query editor, turning it into a custom function */
  'vision.functions.editor.extract': 'Udtræk til funktion',
  /** Note in the hover documentation of a library function the query does not declare */
  'vision.functions.editor.in-library':
    'I dit funktionsbibliotek, ikke deklareret i denne forespørgsel',
  /** Link at the end of a built-in function's hover documentation */
  'vision.functions.editor.reference': 'Reference for GROQ-funktioner',
  /** Explanation under the library heading in the Functions panel */
  'vision.functions.library.description':
    'Gemmes i denne browser for alle datasets i projektet. Autofuldførelse foreslår disse funktioner, og lint tilbyder at deklarere en, som en forespørgsel kalder.',
  /** Shown in the Functions panel while the library is empty */
  'vision.functions.library.empty':
    'Gem en funktion, som forespørgslen deklarerer, for at bruge den i andre forespørgsler.',
  /** Heading of the functions library in the Functions panel */
  'vision.functions.library.title': 'Bibliotek',
  /** Shown in the Functions panel while the query declares no custom functions */
  'vision.functions.query.empty':
    'Deklarér brugerdefinerede funktioner øverst i forespørgslen, eller placér markøren i en projektion, som author->{name}, og tryk på udtræksknappen over editoren ({{shortcut}}).',
  /** Heading of the functions the query declares in the Functions panel */
  'vision.functions.query.title': 'I denne forespørgsel',
  /** Removes a function from the library */
  'vision.functions.remove': 'Fjern fra biblioteket',
  /** Button of a library function the query declares differently, which puts the library's version in */
  'vision.functions.replace': 'Erstat i forespørgsel',
  /** Accessible name of a declared function in the Functions panel, which selects it in the editor */
  'vision.functions.reveal': 'Vis {{name}} i editoren',
  /** Button of a function the query declares that is not in the library yet */
  'vision.functions.save': 'Gem i bibliotek',
  /** Shown on a function the query declares the way the library has it */
  'vision.functions.saved': 'Gemt',
  /** Button of a function the query declares differently from the library's version */
  'vision.functions.update': 'Opdatér bibliotek',
  /** Button over the query editor that opens the bar writing a query from a description */
  'vision.generate.button': 'Generér',
  /** Closes the generate query bar */
  'vision.generate.close': 'Luk',
  /** Explanation under the generate query field */
  'vision.generate.description':
    'Sanity Agent Actions skriver GROQ ud fra din beskrivelse og dokumenttyperne, og Content Lake kontrollerer hvert forsøg; hvert forsøg bruger én AI-kredit. Det erstatter denne fanes forespørgsel og kører den; fortryd i editoren henter den forrige forespørgsel tilbage.',
  /** Shown when no query could be generated, above the reason */
  'vision.generate.failed': 'Forespørgslen kunne ikke genereres',
  /** Accessible label of the description field in the generate query bar */
  'vision.generate.label': 'Hvad skal forespørgslen hente?',
  /** Opens the last rejected attempt, without running it, to fix it by hand */
  'vision.generate.open-anyway': 'Åbn det seneste forsøg',
  /** Placeholder of the description field in the generate query bar */
  'vision.generate.placeholder':
    'De 10 nyeste forfattere, sorteret efter efternavn og derefter fornavn',
  /** Shown while the first attempt at a query is written */
  'vision.generate.progress': 'Skriver forespørgslen…',
  /** Shown while a rejected attempt is retried */
  'vision.generate.progress-retry': 'Retter forespørgslen (forsøg {{attempt}} af {{max}})…',
  /** Button generating the query */
  'vision.generate.submit': 'Generér',
  /** Link at the bottom of a help popover, to the docs page about what it explains */
  'vision.help.read-docs': 'Læs dokumentationen',
  /** Heading of the explanation summary an AI improvement of the query followed, in the history */
  'vision.history.ai.explanation': 'Forklaring',
  /** In a history entry, what the AI was asked when it fitted the query to the document list */
  'vision.history.ai.fit-document-list':
    'Bedt om at ændre forespørgslen, så Documents-visningen kan vise resultatet',
  /** Heading of the lint findings Fix with AI was asked to fix, in the history */
  'vision.history.ai.lint-findings': 'Lint-fund',
  /** Where a lint finding Fix with AI was asked to fix is, in the history */
  'vision.history.ai.lint-location': 'Linje {{line}}, kolonne {{column}}',
  /** Heading of the description the user wrote for Generate query or Edit with AI, in the history */
  'vision.history.ai.prompt': 'Prompt',
  /** Heading of the explanation's suggestions an AI improvement made, in the history */
  'vision.history.ai.suggestions': 'Forslag',
  /** Badge on a history entry the API CDN answered */
  'vision.history.cdn': 'API CDN',
  /** Badge on a history entry the API CDN answered from its cache */
  'vision.history.cdn-cache-hit': 'CDN-cache-hit',
  /** A history entry whose result differs from the previous result, which is no longer kept */
  'vision.history.changed': 'Ændret',
  /**
   * Toggle on a history entry that shows how its request and result differ from the previous
   * successful fetch
   */
  'vision.history.changes': 'Ændringer',
  /** Shown instead of the changes when they could not be loaded or rendered */
  'vision.history.changes-failed': 'Ændringerne kunne ikke vises.',
  /** Button retrying to show the changes of a history entry */
  'vision.history.changes-retry': 'Prøv igen',
  /** Above the changes of a history entry: the fetch they are compared with */
  'vision.history.compared-with': 'Sammenlignet med hentningen kl. {{time}}',
  /**
   * Label of the diff of the GROQ query in the changes of a history entry an AI action wrote: the
   * query the action started from, and the one it wrote
   */
  'vision.history.diff.ai-query': 'Forespørgsel før og efter AI',
  /** Label of the diff of the GROQ params in a history entry's changes */
  'vision.history.diff.params': 'Parametre',
  /** Label of the diff of the GROQ query in a history entry's changes */
  'vision.history.diff.query': 'Forespørgsel',
  /** Instead of the query diff, when the two queries only differ in whitespace and line breaks */
  'vision.history.diff.query-formatting-only': 'Kun formateringen ændrede sig',
  /** Label of the diff of the query result in a history entry's changes */
  'vision.history.diff.result': 'Resultat',
  /**
   * Label of the diff of the request URL in a history entry's changes: the API host, version and
   * dataset, and options such as the perspective
   */
  'vision.history.diff.url': 'Anmodnings-URL',
  /** Empty state of the history panel */
  'vision.history.empty': 'Intet hentet endnu',
  /** Status label for a failed fetch in the history */
  'vision.history.failed': 'Mislykkedes',
  /** Button putting the hidden fields back into the diff out of a history entry's changes */
  'vision.history.hide-hidden': 'Skjul dem',
  /** Next to a history entry's changes: the fields the diff leaves out */
  'vision.history.hiding': 'Skjuler {{fields}}',
  /** A history entry whose result only differs from the previous one in hidden fields */
  'vision.history.only-hidden-changed': 'Kun skjulte felter ændrede sig',
  /** History reason: Edit with AI changed the tab's query as the user described, and ran it */
  'vision.history.reason.ai.edit': 'Redigeret med AI',
  /** History reason: AI rewrote the query so its result lists documents, and ran it */
  'vision.history.reason.ai.fit-document-list': 'Opdateret til dokumentlisten med AI',
  /** History reason: Fix with AI in the Lint panel fixed the query's lint findings, and ran it */
  'vision.history.reason.ai.fix-lint': 'Lint-problemer rettet med AI',
  /** History reason: Generate query wrote a query from the user's description, and ran it */
  'vision.history.reason.ai.generate': 'Genereret med AI',
  /** History reason: Improve query made the explanation's suggestions to the query, and ran it */
  'vision.history.reason.ai.improve': 'Forbedret med AI ud fra forklaringen',
  /** History reason: a tab opened with a generated query fetched it */
  'vision.history.reason.generated': 'Genereret forespørgsel',
  /** History reason: a link to the tool named a query URL, which opened in a tab and ran */
  'vision.history.reason.link': 'Åbnet link',
  /** History reason: a live event matched the query's sync tags */
  'vision.history.reason.live': 'Live-opdatering',
  /** History reason: the live connection asked every client to refetch */
  'vision.history.reason.live-restart': 'Live-forbindelse genstartet',
  /** History reason: a saved query was loaded into a tab that refetches automatically */
  'vision.history.reason.load': 'Forespørgsel indlæst',
  /** History reason: the fetch button was pressed */
  'vision.history.reason.manual': 'Hent-knap',
  /** History reason: dataset, API version or perspective changed while refetching automatically */
  'vision.history.reason.options': 'Indstillinger ændret',
  /** History reason: a query URL was pasted into the tab, which runs it */
  'vision.history.reason.paste': 'Indsat URL',
  /** History reason: a tab that refetches automatically was opened again, or the studio reloaded */
  'vision.history.reason.resume': 'Automatisk genhentning genoptaget',
  /** History reason: the keyboard shortcut was used */
  'vision.history.reason.shortcut': 'Tastaturgenvej',
  /** A history entry whose result is the same as the previous result, for a changed request */
  'vision.history.same-result': 'Samme resultat',
  /** Button showing the hidden fields in a history entry's changes */
  'vision.history.show-hidden': 'Vis dem',
  /** Next to a history entry's changes while the hidden fields are shown */
  'vision.history.showing-hidden': 'Viser {{fields}}, skjult som standard',
  /** A history entry whose result, or the previous one, is too large to compare */
  'vision.history.too-large': 'For stor til sammenligning',
  /** A history entry whose result is the same as the previous result */
  'vision.history.unchanged': 'Ingen ændringer',
  /** Shown in the Lint panel while the query has no lint findings */
  'vision.lint.empty':
    'Ingen lint-fund. Problemer, som GROQ-linteren finder i forespørgslen, vises her, mens du skriver. Vælg et for at markere det i editoren.',
  /** Button in the Lint panel that fixes the listed problems with Agent Actions */
  'vision.lint.fix': 'Ret med AI',
  /** Shown when the lint problems could not be fixed, above the reason */
  'vision.lint.fix.failed': 'Problemerne kunne ikke rettes',
  /** Opens the last rejected fix, without running it, to finish by hand */
  'vision.lint.fix.open-anyway': 'Åbn det seneste forsøg',
  /** Shown while the fixed query is written */
  'vision.lint.fix.progress': 'Retter forespørgslen…',
  /** Button in the Lint panel when every listed problem has a suggestion, which it writes in place without Agent Actions */
  'vision.lint.fix.suggestions': 'Anvend forslag',
  /** Where a lint finding sits in the query, shown under its message */
  'vision.lint.position': 'Linje {{line}}, kolonne {{column}}',
  /** Where a lint finding caused by a param's value is: the param, and the item in it (`type`, `types[1]`) */
  'vision.lint.position-param': 'Params · {{param}}',
  /** Severity badge of a lint finding */
  'vision.lint.severity.error': 'Fejl',
  /** Severity badge of a lint finding */
  'vision.lint.severity.hint': 'Tip',
  /** Severity badge of a lint finding */
  'vision.lint.severity.info': 'Info',
  /** Severity badge of a lint finding */
  'vision.lint.severity.warning': 'Advarsel',
  /** Lint action writing the type, field or operator a schema finding suggests */
  'vision.lint.use-suggestion': 'Brug {{suggestion}}',
  /** Button in the request column's action bar that refetches automatically */
  'vision.live.button': 'Live-hentning',
  /** Tooltip of the Live button while automatic refetching is off */
  'vision.live.button.start': 'Hent igen, hver gang dokumenterne i resultatet ændres',
  /** Tooltip of the Stop live button, while the tab refetches automatically */
  'vision.live.button.stop':
    'Stop hentning, når dokumenterne i resultatet ændres. Hent henter stadig efter behov, til resultater som ingen dokumentændring påvirker, f.eks. now()',
  /** Error shown when the live connection breaks */
  'vision.live.error': 'Live-opdateringer afbrudt: {{message}}',
  /** The Live fetch button while the tab refetches automatically, stopping it */
  'vision.live.stop': 'Stop live',
  /** Button in the Mutate panel adding a mutation to the list */
  'vision.mutate.add': 'Tilføj mutation',
  /** Adds a mutation creating a document, with the type of the result's first document */
  'vision.mutate.add.create': 'Opret et dokument',
  /** Adds a mutation deleting a document, its ID to fill in */
  'vision.mutate.add.delete': 'Slet et dokument',
  /** Adds a mutation deleting the documents of the shown result */
  'vision.mutate.add.delete-result': 'Slet dokumenterne i resultatet',
  /** Adds a mutation patching a document, its ID to fill in */
  'vision.mutate.add.patch': 'Patch et dokument',
  /** Adds a mutation patching the documents of the shown result */
  'vision.mutate.add.patch-result': 'Patch dokumenterne i resultatet',
  /** Shown once the mutations were applied */
  'vision.mutate.applied': undefined, // 'Applied to {{dataset}} in transaction {{transactionId}}. Documents changed: {{count}}.'
  /** Button applying the mutations a dry run showed */
  'vision.mutate.apply': 'Anvend på {{dataset}}',
  /** Heading of the error shown when applying the mutations failed */
  'vision.mutate.apply-failed': 'Mutationerne blev ikke anvendt',
  /** Next to Apply while the mutations as they are have had no dry run */
  'vision.mutate.apply-needs-preview': 'Anvend sender det, en testkørsel viste: kør en først.',
  /** Option giving array items without a _key one */
  'vision.mutate.auto-keys': 'Tilføj en _key til array-elementer, der ikke har nogen',
  /** Under the option giving array items a _key */
  'vision.mutate.auto-keys.description':
    'Studiet har brug for en på hvert array-element for at kunne redigere det.',
  /** Button showing a document's changes in the dry run */
  'vision.mutate.changes': 'Ændringer',
  /** Shown instead of a document's changes when they could not be loaded or rendered */
  'vision.mutate.changes-failed': 'Ændringerne kunne ikke vises.',
  /** Button retrying to show a document's changes */
  'vision.mutate.changes-retry': 'Prøv igen',
  /** What the Mutate panel does */
  'vision.mutate.description':
    "Skriv mutationer, som Mutations API'et tager imod dem, i en liste: create, createOrReplace, createIfNotExists, delete og patch, via ID eller via en GROQ-forespørgsel. En testkørsel viser, hvad de ville gøre ved hvert dokument, uden at ændre noget. Anvend skriver dem derefter til dataset i én transaktion med din konto.",
  /** What the API says went wrong with one of the mutations */
  'vision.mutate.failure-item': 'Mutation {{index}}: {{message}}',
  /** Tooltip and accessible label of the button opening the generate mutations field */
  'vision.mutate.generate.button': 'Generér mutationer',
  /** Explanation under the generate mutations field */
  'vision.mutate.generate.description':
    'Sanity Agent Actions skriver mutationerne ud fra din beskrivelse, dokumenterne i resultatet og deres typer, og en testkørsel kontrollerer hvert forsøg. Hvert forsøg bruger én AI-kredit. De erstatter mutationerne her, hvor fortryd bringer dem tilbage. Intet bliver skrevet, før du anvender dem.',
  /** Shown when no mutations could be generated, above the reason */
  'vision.mutate.generate.failed': 'Mutationerne kunne ikke genereres',
  /** Accessible label of the description field in the generate mutations bar */
  'vision.mutate.generate.label': 'Hvad skal mutationerne gøre?',
  /** Placeholder of the description field in the generate mutations bar */
  'vision.mutate.generate.placeholder': 'Ændr titlen på dokumenterne i resultatet til foobar',
  /** Shown while the first attempt at the mutations is written */
  'vision.mutate.generate.progress': 'Skriver mutationerne…',
  /** Shown while an attempt the dry run turned down is retried */
  'vision.mutate.generate.progress-retry': 'Retter mutationerne (forsøg {{attempt}} af {{max}})…',
  /** Under the dry run: the fields the diffs leave out */
  'vision.mutate.hiding': 'Ændringerne udelader {{fields}}, ligesom Historik gør.',
  /** Shown when the mutations are not valid JSON */
  'vision.mutate.invalid-json': 'Mutationerne er ikke gyldig JSON: {{message}}',
  /** Shown when a mutation does not name exactly one thing to do */
  'vision.mutate.invalid-mutation':
    'Mutation {{index}} skal have præcis én af create, createOrReplace, createIfNotExists, delete eller patch.',
  /** Label of the mutations editor */
  'vision.mutate.mutations': 'Mutationer',
  /** The dry run touched no documents */
  'vision.mutate.no-documents': 'Mutationerne berører ingen dokumenter.',
  /** Shown when the JSON is not a list of mutations */
  'vision.mutate.not-a-list':
    'Skriv en liste over mutationer, en enkelt mutation eller en forespørgselstekst med en liste over mutationer.',
  /** Under the dry run when it touched more documents than it compares */
  'vision.mutate.not-shown': undefined, // 'Documents also touched, not compared here: {{count}}'
  /** A document the mutations create */
  'vision.mutate.operation.create': 'Opret',
  /** A document the mutations delete */
  'vision.mutate.operation.delete': 'Slet',
  /** A document the mutations touch without changing its content */
  'vision.mutate.operation.none': 'Ingen ændring',
  /** A document the mutations change */
  'vision.mutate.operation.update': 'Opdater',
  /** Button running the mutations as a dry run */
  'vision.mutate.preview': 'Prøvekørsel',
  /** Heading of the error shown when the dry run failed */
  'vision.mutate.preview-failed': 'Prøvekørslen mislykkedes',
  /** Heading of the dry run's outcome */
  'vision.mutate.preview-heading': 'Prøvekørsel',
  /** Shown over a dry run made for other mutations, another dataset or other options */
  'vision.mutate.stale':
    'Mutationerne, dataset eller indstillingerne er ændret efter denne prøvekørsel. Kør den igen for at anvende dem.',
  /** How many documents the dry run changes and leaves as they are */
  'vision.mutate.summary': 'Ændret: {{changed}} · Uændret: {{unchanged}}',
  /** In the Response panel: whether a cache answered the query */
  'vision.network.cache': 'Cache',
  /** The API CDN answered from its cache */
  'vision.network.cache.hit': 'Hit',
  /** Under the details of a CDN cache hit */
  'vision.network.cache.hit-explained':
    "CDN'et svarede med et cachelagret svar fra en placering tæt på dig; forespørgslen nåede ikke API'et.",
  /** The API CDN answered with a response this session had not seen */
  'vision.network.cache.miss': 'Miss, så vidt denne session kan se',
  /** The API answered, which caches nothing */
  'vision.network.cache.none': "Ingen, API'et svarer på hver forespørgsel med friskt indhold",
  /** In the Response panel: the round trip, from sending the query to the end of the response */
  'vision.network.end-to-end-time': 'Samlet tid',
  /** In the Response panel: the endpoint that answered */
  'vision.network.endpoint': 'Besvaret af',
  /** The live API answered */
  'vision.network.endpoint.api': 'API',
  /** The API CDN answered */
  'vision.network.endpoint.cdn': 'API CDN',
  /** In the Response panel: the time the query took on the server */
  'vision.network.execution-time': 'Udførelsestid',
  /** In the Response panel: the HTTP method the query was sent with */
  'vision.network.method': 'Metode',
  /** The query and its params went in the URL */
  'vision.network.method.get': "GET, med forespørgslen og parametrene i URL'en",
  /** The query and its params went in the request body */
  'vision.network.method.post': 'POST, med forespørgslen og parametrene som JSON-body',
  /** Under the method of a POST request: why the query was not sent in the URL */
  'vision.network.method.post-explained':
    "Forespørgslen og parametrene udgør {{size}} tegn som søgeparametre; fra {{limit}} og opefter sender @sanity/client dem som en JSON-body, da API'et begrænser længden på en URL. Indstillingerne forbliver i URL'en.",
  /** In the Response panel: the region the query ran in */
  'vision.network.region': 'Forespørgslen kørte i',
  /** The response did not say where the query ran */
  'vision.network.region.unknown': 'Ikke oplyst',
  /**
   * In the Response panel: the round trip and the time on the server
   * @deprecated no longer in use
   */
  'vision.network.timing': 'Tid',
  /** In the Response panel: the trace of the request, for Sanity support */
  'vision.network.trace': 'Trace-ID',
  /** Tooltip next to the endpoint in the Response panel while queries go to the API */
  'vision.network.use-cdn-hint':
    "Slå Brug API-CDN'et til i Indstillinger for at sende forespørgsler via CDN'et.",
  /** Names the info button that shows how to send queries through the API CDN */
  'vision.network.use-cdn-hint.label': "Om API-CDN'et",
  /** Label of the browser's marker on the Response panel's globe, placed from its time zone */
  'vision.network.you': 'Dig',
  /** Heading of the API version list's dated versions, below its Today option */
  'vision.options.api-version.dated': 'Daterede versioner',
  /** Under vX in the API version list */
  'vision.options.api-version.experimental': 'Eksperimentel',
  /** Under v1 in the API version list */
  'vision.options.api-version.legacy': 'Forældet, anbefales ikke',
  /** Under the first option of the API version list, which is today's date */
  'vision.options.api-version.today': 'I dag',
  /** Under the API version content variants need, in the API version list */
  'vision.options.api-version.variants': 'Påkrævet for varianter',
  /** The first and default option of the dataset, perspective and variant menus, which follows the workspace and navbar */
  'vision.options.auto': 'Auto',
  /** What a picker's button shows while Auto is selected; the name is what Auto resolves to */
  'vision.options.auto.button': 'Auto ({{name}})',
  /** Label of the Options field that holds the API CDN switch */
  'vision.options.caching-label': 'Caching',
  /** Under the dataset menu's Auto option: the workspace's dataset, which it follows */
  'vision.options.dataset.auto.subtitle': 'Workspace-dataset: {{dataset}}',
  /** Shown in the dataset menu when the search matches no dataset */
  'vision.options.dataset.no-matches': 'Ingen datasets matcher',
  /** Heading of the dataset menu's datasets no workspace of this project uses */
  'vision.options.dataset.other-datasets': 'Andre datasets',
  /** Placeholder of the search field at the top of the dataset menu */
  'vision.options.dataset.search-placeholder': 'Søg i datasets',
  /** Heading of the dataset menu's datasets the other workspaces of this project use */
  'vision.options.dataset.workspace-datasets': 'Workspace-datasets',
  /** Label for the "Include content source map" switch */
  'vision.options.include-source-map': 'Inkluder content source map',
  /** Description for the "Include content source map" switch, in its info tooltip */
  'vision.options.include-source-map.description':
    'Tilføjer resultSourceMap til svaret, vist i fanen Content Source Map.',
  /** Under the perspective menu's Auto option; the name is the navbar's perspective */
  'vision.options.perspective.auto.subtitle': 'Følger studiet: {{name}}',
  /** Under the perspective menu's API default option while the API version does not parse */
  'vision.options.perspective.default.subtitle': 'Hvad end API-versionen har som standard',
  /**
   * Under the perspective menu's API default option: the perspective the API applies to a query
   * without one, for the selected API version
   */
  'vision.options.perspective.default.subtitle-for-version':
    'Standard er {{perspective}} på API-version {{apiVersion}}',
  /** Names the help button beside the perspective menu, which explains perspectives */
  'vision.options.perspective.help': 'Om perspectives',
  /** Heading of the perspective menu's group of perspectives only Vision offers */
  'vision.options.perspective.more': 'Flere perspectives',
  /** Shown in the perspective menu when the search matches no perspective */
  'vision.options.perspective.no-matches': 'Ingen perspectives matcher',
  /**
   * Notice in Options while the API version is too old for any perspective, so queries go out
   * without one. The perspective is named as the perspective select names it; the required
   * version is the first one that takes perspectives.
   */
  'vision.options.perspective.not-sent':
    'Perspectivet {{perspective}} sendes ikke: API-version {{apiVersion}} understøtter ikke perspectives, så forespørgsler køres uden et. Brug {{requiredApiVersion}} eller nyere for at anvende det.',
  /**
   * Notice in Options while the API version is too old for release perspectives (a pinned
   * release, scheduled drafts), so queries go out without a perspective. The required version is
   * the first one that takes releases in a perspective.
   */
  'vision.options.perspective.not-sent-release':
    'Perspectivet {{perspective}} sendes ikke: API-version {{apiVersion}} understøtter ikke release-perspectives, så forespørgsler køres uden et. Brug {{requiredApiVersion}} eller nyere for at anvende det.',
  /** Under the perspective menu's raw option */
  'vision.options.perspective.raw.subtitle':
    'Hvert dokument som gemt, inklusive kladder og versioner',
  /** Placeholder of the search field at the top of the perspective menu */
  'vision.options.perspective.search-placeholder': 'Søg i perspectives',
  /** Label of the switch that sends queries to the API CDN */
  'vision.options.use-cdn': "Brug API CDN'et",
  /** Note in the API CDN switch's info tooltip while the studio signs in with a cookie */
  'vision.options.use-cdn.anonymous':
    "Denne studio logger dig ind med en cookie, som API CDN'et aldrig modtager: det svarer, som det ville til en anonym besøgende, med det et offentligt dataset viser.",
  /**
   * Why the API CDN is asked for but not used: the perspective is the one the perspective
   * select shows, such as "Global (drafts)"
   */
  'vision.options.use-cdn.blocked':
    "API CDN'et leverer ikke kladder eller releases, så forespørgsler med perspectivet {{perspective}} går til API'et. Med published eller raw bruger de CDN'et.",
  /** Heading of the notice shown while the perspective keeps queries off the API CDN */
  'vision.options.use-cdn.blocked.title': "Forespørgsler går til API'et, ikke CDN'et",
  /** Description of the API CDN switch, in its info tooltip */
  'vision.options.use-cdn.description':
    "Sender forespørgslen til API CDN'et, ligesom useCdn: true i @sanity/client, med perspectives published og raw: kladder og releases går altid til API'et. Svarene caches i op til et minut; Response-panelet viser, når et svar kom fra cachen.",
  /** The short line under the API CDN switch; the rest is in its tooltip */
  'vision.options.use-cdn.summary': 'Cachede svar, for published og raw',
  /** Button in the API CDN notice switching the tab to the published perspective */
  'vision.options.use-cdn.use-published': 'Brug perspectivet published',
  /** Label of the variant field */
  'vision.options.variant-label': 'Variant',
  /** Under the variant menu's Auto option; the name is the navbar's variant */
  'vision.options.variant.auto.subtitle': 'Følger studioet: {{name}}',
  /** Under the variant menu's Auto option while the navbar has no variant selected */
  'vision.options.variant.auto.subtitle-none': 'Følger studioet, som ikke har valgt nogen',
  /** Variant option sending no variant */
  'vision.options.variant.none': 'Ingen',
  /** Under the variant menu's None option */
  'vision.options.variant.none.subtitle': 'Forespørgsler uden en variant',
  /**
   * Accessible name of the chip in the request column's action bar while the tab queries another
   * dataset than the workspace; the chip shows a database icon and the dataset name
   */
  'vision.overrides.dataset.button': 'Dataset {{dataset}}',
  /** Tooltip of the dataset override chip */
  'vision.overrides.dataset.tooltip':
    'Dataset {{dataset}} afviger fra workspacets dataset {{workspaceDataset}}. Vælg for at ændre det i Indstillinger.',
  /**
   * Accessible name of the chip in the request column's action bar while the tab's perspective
   * differs from the navbar's; the chip shows the perspective menu's icon and the perspective name
   */
  'vision.overrides.perspective.button': 'Perspective {{perspective}}',
  /** Tooltip of the perspective override chip; both names as the perspective select shows them */
  'vision.overrides.perspective.tooltip':
    'Perspective {{perspective}} afviger fra det globale perspective {{globalPerspective}}. Vælg for at ændre det i Indstillinger.',
  /** Chip in the request column's action bar while the tab sends no variant but the navbar has one */
  'vision.overrides.variant.button': 'Ingen variant',
  /** Tooltip of the variant override chip */
  'vision.overrides.variant.tooltip':
    'Forespørgsler sender ingen variant, hvilket afviger fra den globale variant {{variant}}. Vælg for at ændre det i Indstillinger.',
  /** Accessible label for collapsing a bottom panel */
  'vision.panel.collapse': 'Skjul panel',
  /** Label of the Delta tab in the response panel, which tests the query in delta mode */
  'vision.panel.delta': 'Delta',
  /** Accessible label for expanding a bottom panel */
  'vision.panel.expand': 'Udvid panel',
  /** Label of the "Explain" tab in the response panel: the query plan and an explanation */
  'vision.panel.explain': 'Forklar',
  /** Label of the Functions tab in the request panel */
  'vision.panel.functions': 'Funktioner',
  /** Label of the "History" tab in the response panel */
  'vision.panel.history': 'Historik',
  /** Label of the "Lint" tab in the request panel, listing the query's lint findings */
  'vision.panel.lint': 'Lint',
  /** Label of the Lint tab when the query has findings. `count` is how many */
  'vision.panel.lint-count': undefined, // 'Lint ({{count}})'
  /** Label of the Mutate tab in the response panel, which runs and applies mutations */
  'vision.panel.mutate': 'Mutér',
  /** Label of the "Options" panel in the request column */
  'vision.panel.options': 'Indstillinger',
  /** Label of the "Response" tab in the response panel */
  'vision.panel.response': 'Svar',
  /** Label of the "Content Source Map" tab in the response panel */
  'vision.panel.source-map': 'Content Source Map',
  /** Button adding an item to a list param in the params form */
  'vision.params-form.add-item': 'Tilføj element',
  /** Placeholder of a params form field that takes any JSON value */
  'vision.params-form.any-placeholder': 'Enhver JSON-værdi; anden tekst sendes som en streng',
  /** Accessible label of the button setting a param the query treats as optional to null */
  'vision.params-form.clear': 'Sæt ${{name}} til null',
  /** Accessible label of the info icon showing a params form field's type and usages */
  'vision.params-form.details': 'Om ${{name}}',
  /** Shown in the params form when the query uses no params */
  'vision.params-form.empty':
    'Forespørgslen bruger ingen parametre. Hvert $navn i den får et felt her.',
  /** Shown in the params form while the params JSON cannot be parsed */
  'vision.params-form.invalid-json':
    'Parametrene er ikke gyldig JSON. Ret dem i JSON-visningen for at redigere dem her.',
  /** A boolean param's value is not true or false; it is sent anyway */
  'vision.params-form.invalid.boolean': 'Hverken true eller false; sendt som {{value}}',
  /** A document type param's value is not a document type of the workspace; it is sent anyway */
  'vision.params-form.invalid.document-type':
    'Ikke en dokumenttype i dette workspace; sendt alligevel',
  /** A whole number param (a slice bound, a count, a field of whole numbers) holds a fraction */
  'vision.params-form.invalid.integer': 'Ikke et heltal; sendt alligevel',
  /** A list param's value is not a list; it is sent anyway */
  'vision.params-form.invalid.list': 'Ikke en liste; sendt som {{value}}',
  /** A number param's value is above the largest value the query or the schema takes */
  'vision.params-form.invalid.max': 'Mere end {{max}}; sendt alligevel',
  /** A number param's value is below the smallest value the query or the schema takes */
  'vision.params-form.invalid.min': 'Mindre end {{min}}; sendt alligevel',
  /** A number param's value is not a number; it is sent anyway */
  'vision.params-form.invalid.number': 'Ikke et tal; sendt som tekst',
  /** A param's value is not one of the values the schema allows; it is sent anyway */
  'vision.params-form.invalid.option': 'Ikke en af de kendte værdier; sendt alligevel',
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
    'Typer kommer kun fra forespørgslen: workspace-skemaet kunne ikke læses.',
  /** Shown in the params form while the params JSON is valid but not an object, such as a list; fields would replace it */
  'vision.params-form.not-an-object':
    'Parametrene er ikke et JSON-objekt, så de sendes som {}. Ændr dem til et objekt i JSON-visningen for at redigere dem her.',
  /** Placeholder of a params form field without a value, and the state of an unset boolean */
  'vision.params-form.not-set': 'Ikke angivet',
  /** Placeholder of a params form field whose param is null; typing sends text instead */
  'vision.params-form.null': 'null',
  /** Accessible label of the preview of an object param, which opens a dialog to edit its keys */
  'vision.params-form.object.edit': 'Rediger {{name}}',
  /** In the dialog of an object param whose keys are neither read by the query nor set */
  'vision.params-form.object.empty':
    'Forespørgslen læser ingen nøgler i denne parameter. Brug parametrenes JSON til at tilføje nogle.',
  /** Button removing a param the query does not use from the params */
  'vision.params-form.remove': 'Fjern',
  /** Button removing every param the query does not use from the params */
  'vision.params-form.remove-all': 'Fjern alle',
  /** Accessible label of the button removing an item from a list param */
  'vision.params-form.remove-item': 'Fjern element',
  /** Tooltip of the alert icon of a params form field whose param has no value */
  'vision.params-form.required': 'Forespørgslen fejler, indtil denne parameter har en værdi',
  /** Shown in the params form when the query does not parse */
  'vision.params-form.syntax-error':
    'Forespørgslen kan ikke fortolkes, så dens parametre vises uden typer.',
  /** In the details tooltip of a params form field: the type of value the query expects */
  'vision.params-form.type-detail': 'type: {{type}}',
  /** Type hint of a params form field: any JSON value */
  'vision.params-form.type.any': 'enhver JSON-værdi',
  /** Type hint of a params form field: true or false */
  'vision.params-form.type.boolean': 'sand eller falsk',
  /** Type hint of a params form field: an ISO 8601 date and time */
  'vision.params-form.type.datetime': 'dato og tidspunkt (ISO 8601)',
  /** Type hint of a params form field: a document ID */
  'vision.params-form.type.document-id': 'dokument-ID',
  /** Type hint of a params form field: one of the workspace's document types */
  'vision.params-form.type.document-type': 'dokumenttype',
  /** Type hint of a params form field: a whole number */
  'vision.params-form.type.integer': 'heltal',
  /** Type hint of a params form field: a list of values */
  'vision.params-form.type.list': 'liste, hver {{type}}',
  /** Type hint of a params form field: a number with a largest value */
  'vision.params-form.type.max': '{{type}}, højst {{max}}',
  /** Type hint of a params form field: a number with a smallest value */
  'vision.params-form.type.min': '{{type}}, mindst {{min}}',
  /** Type hint of a params form field: a number */
  'vision.params-form.type.number': 'tal',
  /** Type hint of a params form field: an object whose keys the query reads */
  'vision.params-form.type.object': 'objekt',
  /** Type hint of a params form field: one of the values the schema allows */
  'vision.params-form.type.options': undefined, // '{{type}}, one of {{count}} values'
  /** Type hint of a params form field: a number between a smallest and a largest value */
  'vision.params-form.type.range': '{{type}}, fra {{min}} til {{max}}',
  /** Type hint of a params form field: text */
  'vision.params-form.type.string': 'tekst',
  /** Accessible label of the info icon by the unused params heading, about where types come from */
  'vision.params-form.types-details': 'Om parametertyperne',
  /** Heading of the params the query does not use, listed in the params form */
  'vision.params-form.unused': 'Bruges ikke af forespørgslen',
  /** Before the expressions that use a param, in the params form */
  'vision.params-form.used-in': 'Bruges i',
  /** Accessible label of the `…` menu next to the params view tabs */
  'vision.params.actions': 'Parameterhandlinger',
  /** Accessible label of the button next to the params view tabs that copies the params */
  'vision.params.copy': 'Kopiér parametre',
  /** Accessible name of the params JSON editor */
  'vision.params.editor': 'Forespørgselsparametre, JSON',
  /** Menu item in the params `…` menu exporting TypeScript types for the params */
  'vision.params.export-typescript': 'Eksportér TypeScript…',
  /** Tooltip of the params export menu items when the query uses no params */
  'vision.params.export-unavailable':
    'Forespørgslen bruger ingen parametre, der kan eksporteres typer for',
  /** Menu item in the params `…` menu exporting a Zod schema for the params */
  'vision.params.export-zod': 'Eksportér Zod…',
  /** Note at the top of the dialog exporting types for the params */
  'vision.params.export.source':
    'Udledt af, hvordan forespørgslen bruger hver parameter, i forhold til workspace-skemaet, på samme måde som parameterformularen typer dem.',
  /** Shown in the params export dialog when the workspace schema could not be read */
  'vision.params.export.source-no-schema':
    'Udledt af, hvordan forespørgslen bruger hver parameter. Workspace-skemaet kunne ikke læses, så parametre, der sammenlignes med felter, er kun typet så vidt forespørgslen angiver.',
  /** Caution in the params export dialog when the query does not parse */
  'vision.params.export.syntax-error':
    'Forespørgslen kan ikke fortolkes, så dens parametre types som ukendte, indtil den kan.',
  /** Title of the dialog exporting TypeScript types for the params */
  'vision.params.export.title-typescript': 'Eksportér parametre som TypeScript',
  /** Title of the dialog exporting a Zod schema for the params */
  'vision.params.export.title-zod': 'Eksportér parametre som Zod',
  /** Accessible label of the button next to the params view menu that reformats the params JSON */
  'vision.params.format': 'Formatér parametre',
  /** Accessible label of the params view dropdown, with the view it shows such as JSON */
  'vision.params.view.button': 'Rediger parametre som: {{view}}',
  /** Menu item editing the params as a form inferred from the query */
  'vision.params.view.form': 'Formular',
  /** Menu item editing the params as JSON */
  'vision.params.view.json': 'JSON',
  /** Accessible label of the menu switching how the params are edited */
  'vision.params.view.label': 'Rediger parametre som',
  /** Toast shown after a query URL was pasted and loaded into the tab */
  'vision.paste.parsed': 'Forespørgsel indlæst fra indsat URL',
  /** Toast shown after a curl command for a query was pasted and loaded into the tab */
  'vision.paste.parsed-curl': 'Forespørgsel indlæst fra indsat cURL-kommando',
  /** Toast shown when a pasted URL used a content variant the tab does not send */
  'vision.paste.unavailable-variant':
    'Den indsatte URL brugte varianten "{{variant}}"; vælg den i navigationslinjen for at køre forespørgslen med den.',
  /** Toast shown when the dataset of a pasted URL is not available here */
  'vision.paste.unknown-dataset':
    'Datasettet "{{dataset}}" i den indsatte URL er ikke tilgængeligt her, så det nuværende beholdes.',
  /** Toast shown when the perspective of a pasted URL cannot be used */
  'vision.paste.unsupported-perspective':
    'Det perspektiv, der er i den indsatte URL, understøttes ikke her, så det nuværende beholdes.',
  /** Toast shown when a pasted URL used a content variant, but this workspace has variants switched off */
  'vision.paste.variants-disabled':
    'Den indsatte URL brugte varianten "{{variant}}"; dette workspace har variants slået fra, så forespørgslen køres uden den.',
  /** Accessible label for the query actions menu */
  'vision.query.actions': 'Forespørgselshandlinger',
  /** Tooltip when automatic refetching is not available for the API version */
  'vision.query.auto-refetch.unsupported':
    'Automatisk genhentning kræver API-version v2021-03-25 eller nyere.',
  /** Accessible label of the button in the query editor's corner that copies the query */
  'vision.query.copy': 'Kopiér forespørgsel',
  /** Accessible name of the query editor */
  'vision.query.editor': 'GROQ-forespørgsel',
  /** Menu item opening the export query dialog */
  'vision.query.export': 'Eksportér forespørgsel…',
  /** Accessible label of the button in the query editor's corner that reformats the query */
  'vision.query.format': 'Formatér forespørgsel',
  /** Toast shown when the query could not be reformatted */
  'vision.query.prettify.failed': 'Forespørgslen kunne ikke formateres',
  /** The Fetch button while a fetch is running, stopping it; paired with Stop live */
  'vision.query.stop': 'Stop',
  /** Tooltip and accessible label of the Stop button, which stops the running fetch only */
  'vision.query.stop.description': 'Stop hentning',
  /**
   * Button next to Fetch in the classic tool that switches to the redesigned one
   * @deprecated no longer in use
   */
  'vision.redesign.try': 'Prøv det nye design',
  /**
   * Tooltip of the button next to Fetch in the classic tool that switches to the redesign
   * @deprecated no longer in use
   */
  'vision.redesign.try.description':
    'Skift til det redesignede Vision i beta. Du kan til enhver tid skifte tilbage fra dets sidepanel.',
  /** Empty state of the response panel before anything was fetched */
  'vision.response.empty': 'Intet hentet endnu',
  /** Label for the payload size in the response tab */
  'vision.response.payload-size': 'Størrelse på payload',
  /** Label for the sync tags in the response tab */
  'vision.response.sync-tags': 'Sync-tags',
  /** Shown when the response carried no sync tags */
  'vision.response.sync-tags.none': 'Ingen sync-tags i svaret',
  /** Tooltip of a sync tag that stands for the whole of another dataset, read through a cross-dataset reference */
  'vision.response.sync-tags.other-dataset':
    'Dette tag dækker hele datasettet “{{dataset}}”, læst via en cross-dataset-reference. Med Sanity Live eller live fetch udløser enhver ændring i det dataset en ny hentning.',
  /** Under the sync tags when some of them stand for nothing the lookup could find */
  'vision.response.sync-tags.partly-resolved': undefined, // '{{count}} of {{total}} sync tags could not be resolved and are shown as they came.'
  /** Under the sync tags when looking up what they stand for failed */
  'vision.response.sync-tags.resolve-failed': 'Sync-tags kunne ikke opløses: {{message}}',
  /** Under the sync tags while the lookup of what they stand for is running */
  'vision.response.sync-tags.resolving': 'Opløser sync-tags…',
  /** Tooltip of the Sync tags label while it shows what the tags stand for */
  'vision.response.sync-tags.show-raw': 'Vis sync-tags, som de blev modtaget',
  /** Tooltip of the Sync tags label while it shows the tags as they came */
  'vision.response.sync-tags.show-resolved': 'Vis, hvad sync-tags står for',
  /** Tooltip of a sync tag the lookup could not resolve */
  'vision.response.sync-tags.unresolved':
    'Ikke opløst: ingen type, slug, dokument eller dataset, som forespørgslen sammenligner eller læser, svarede med dette tag inden for opslagets {{budget}} forsøg.',
  /** Tooltip of the sync tag that stands for the whole dataset, the `*` or `ALL` tag */
  'vision.response.sync-tags.wildcard':
    'Dette tag dækker hele datasettet. Med Sanity Live eller live fetch udløser enhver ændring i datasettet en ny hentning.',
  /** Under the query URL when the request went out as a POST body rather than that URL */
  'vision.response.url.sent-as-post':
    'Sendt som en POST-body: forespørgslen og parametrene er for lange til en URL, så @sanity/client sendte dem som JSON. Hvis du indsætter denne URL i Vision, indlæses forespørgslen stadig.',
  /** Toast shown after the whole result was copied from the result tree or graph */
  'vision.result.copied': 'Resultatet er kopieret til udklipsholderen',
  /** Toast shown after a value in the result was copied, with its path such as [0].author.name */
  'vision.result.copied-value': 'Kopierede {{path}}',
  /**
   * Button in the result's action bar copying the result as JSON
   * @deprecated no longer in use
   */
  'vision.result.copy': 'Kopiér resultat',
  /** Button next to each property in the result tree, copying its value */
  'vision.result.copy-value': 'Kopiér værdi',
  /** Toast confirming the document list copied a document's ID */
  'vision.result.documents.copied-id': 'Kopierede {{id}}',
  /** Button on a row of the document list copying the document's ID */
  'vision.result.documents.copy-id': 'Kopiér ID',
  /** Empty state of a document list whose result lists no documents */
  'vision.result.documents.empty': 'Resultatet indeholder ingen dokumenter',
  /** Button in the document list that has Agent Actions change the query for the list to show it */
  'vision.result.documents.fit': 'Opdatér forespørgsel med AI',
  /** Shown beside the button over a list whose rows lack attributes the list shows, which it names */
  'vision.result.documents.fit.description':
    'Disse rækker har ikke {{fields}}. Agent Actions kan tilføje dem til forespørgslen og bevare dens filter og kommentarer; hvert forsøg bruger én AI-kredit.',
  /** Shown under the expected shape when the result is not a document list */
  'vision.result.documents.fit.description-invalid':
    'Agent Actions kan ændre forespørgslen, så den viser dokumenter, og bevare dens filter og kommentarer; hvert forsøg bruger én AI-kredit.',
  /** Shown when the query could not be changed for the document list, above the reason */
  'vision.result.documents.fit.failed': 'Forespørgslen kunne ikke opdateres',
  /** Shown while the first attempt at the query for the document list is written */
  'vision.result.documents.fit.progress': 'Opdaterer forespørgslen til listen…',
  /** Shown when some items of the result have no _id, with how many and how many items there are */
  'vision.result.documents.invalid.missing-id': undefined, // '{{count}} of {{total}} items have no _id, so Documents cannot list them. _id is required. _type, title, subtitle and media are optional. Expected shape:'
  /** Shown when the result is not an array, so Documents cannot list it */
  'vision.result.documents.invalid.not-array':
    'Dette resultat er ikke et array, så Documents kan ikke vise det som liste. _id er påkrævet. _type, title, subtitle og media er valgfrie. Forventet form:',
  /** Button on a row of the document list opening the document in a new browser tab */
  'vision.result.documents.open-new-tab': 'Åbn i ny fane',
  /** Tooltip and accessible label of the button after an `_id` or `_ref` in the result tree, opening that document */
  'vision.result.edit-document': 'Rediger dokument',
  /** Accessible name of the read-only editor showing the result as JSON */
  'vision.result.editor': 'Resultat, JSON',
  /** Empty state of the result view */
  'vision.result.empty': 'Kør forespørgslen for at se resultatet her',
  /** Menu item saving the result as a CSV file */
  'vision.result.export-csv': 'Gem som CSV…',
  /** Menu item saving the result as a JSON file */
  'vision.result.export-json': 'Gem som JSON…',
  /** Menu item opening the TypeScript export dialog */
  'vision.result.export-typescript': 'Eksportér TypeScript…',
  /** Menu item opening the Zod export dialog */
  'vision.result.export-zod': 'Eksportér Zod…',
  /** Button on a graph node hiding the objects and arrays it holds */
  'vision.result.graph.collapse': 'Skjul indholdet',
  /** Button on a collapsed graph node showing the objects and arrays it holds again */
  'vision.result.graph.expand': undefined, // 'Show the {{count}} objects and arrays it holds'
  /** Button fitting the whole graph in view */
  'vision.result.graph.fit': 'Tilpas til visning',
  /** Accessible label of the graph, saying how to move around in it */
  'vision.result.graph.label':
    'Resultatgraf: træk for at flytte, scroll for at zoome; når den har fokus, flytter piletasterne, + og - zoomer, og 0 tilpasser',
  /** Ends the note on a graph that leaves part of this result out */
  'vision.result.graph.left-out-hint': 'Træ- og JSON-visningerne viser det hele.',
  /** The last row of a graph node with more entries than it lists */
  'vision.result.graph.more': undefined, // '… {{count}} more'
  /** Note on a graph of a result with more objects and arrays than it draws */
  'vision.result.graph.node-limit': 'Kun de første {{nodes}} objekter og arrays tegnes.',
  /**
   * Note on a graph whose objects or arrays have more entries than it lists; the nodes are the
   * ones in this result, each with its number of entries
   */
  'vision.result.graph.partial': 'Kun de første {{rows}} poster vises for {{nodes}}.',
  /** After the objects and arrays the note names, how many more list only their first entries */
  'vision.result.graph.partial.more': undefined, // 'and {{count}} more'
  /** An object or array in the note, with how many entries it has (always more than listed) */
  'vision.result.graph.partial.node': '{{name}} ({{entries}} poster)',
  /** Title of the graph node of the result itself */
  'vision.result.graph.root': 'resultat',
  /** Button zooming into the graph */
  'vision.result.graph.zoom-in': 'Zoom ind',
  /** Button zooming out of the graph */
  'vision.result.graph.zoom-out': 'Zoom ud',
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
  'vision.result.view.tree': 'Træ',
  /** Empty state of the Shared tabs and Restore tabs drawers when the search matches nothing */
  'vision.saved.empty-search': 'Ingen faner matcher din søgning',
  /** Toast shown when a shared link names an API version that does not exist */
  'vision.saved.link-invalid-api-version':
    'Dette delte link kunne ikke åbnes: "{{apiVersion}}" er ikke en gyldig API-version.',
  /** Toast shown when a shared link has a parameter whose value is not valid JSON */
  'vision.saved.link-invalid-params':
    'Dette delte link kunne ikke åbnes: værdien af parameteren "{{param}}" er ikke gyldig JSON.',
  /** Toast shown when a shared link carries no query */
  'vision.saved.link-missing-query':
    'Dette delte link kunne ikke åbnes: det indeholder ingen forespørgsel.',
  /** Toast shown when a shared link is not the URL of a Content Lake query */
  'vision.saved.link-not-a-query-url':
    "Dette delte link kunne ikke åbnes: det er ikke URL'en på en forespørgsel.",
  /** Menu item loading a shared tab into the active tab */
  'vision.saved.load-in-current-tab': 'Indlæs i den aktuelle fane',
  /** Menu item opening a shared tab in a new tab */
  'vision.saved.open-in-new-tab': 'Åbn i ny fane',
  /** Toast shown when saved queries were opened as tabs, which happens once in each browser */
  'vision.saved.opened-as-tabs': undefined, // 'Saved queries opened as tabs: {{count}}'
  /** Menu item renaming a shared tab */
  'vision.saved.rename': 'Omdøb',
  /** Toast shown when an opened shared tab used a content variant the tab does not send */
  'vision.saved.unavailable-variant':
    'Denne delte fane brugte varianten "{{variant}}"; vælg den i navigationslinjen for at køre forespørgslen med den.',
  /** Toast shown when an opened shared tab names a dataset that is not available here */
  'vision.saved.unknown-dataset':
    'Datasættet "{{dataset}}" fra denne delte fane er ikke tilgængeligt her, så det nuværende beholdes.',
  /** Toast shown when an opened shared tab used a content variant, but this workspace has variants switched off */
  'vision.saved.variants-disabled':
    'Denne delte fane brugte varianten "{{variant}}"; varianter er slået fra i dette workspace, så forespørgslen køres uden den.',
  /** Completion detail of a document type name without a title, in `_type == "…"` */
  'vision.schema.editor.document-type': 'Dokumenttype',
  /** Under a field's type in its completion info and hover: the schema types that declare it */
  'vision.schema.editor.field-of': 'Felt i {{types}}',
  /** Link at the end of an operator's hover documentation in the query editor */
  'vision.schema.editor.operator-reference': 'GROQ-operatorreference',
  /** Under a param's type in its hover, when the params give it no value yet */
  'vision.schema.editor.param-not-set':
    'Ingen værdi i parametrene endnu; forventet ud fra, hvordan forespørgslen bruger den',
  /** Under a param's type in its hover: the type is its value in the params */
  'vision.schema.editor.param-value': 'Dens værdi i parametrene',
  /** Completion detail of the fields every document or reference has (`_id`, `_ref`) */
  'vision.schema.editor.system-field': 'Systemfelt',
  /** Explains the settings that switch Vision's AI features off */
  'vision.settings.ai.description':
    'Disse funktioner skriver med Sanity Agent Actions og bruger din organisations AI-kreditter. Slå de funktioner fra, du ikke ønsker; valget gemmes i denne browser.',
  /** Switch in the settings for editing queries with Agent Actions */
  'vision.settings.ai.edit-query': 'Rediger forespørgsler',
  /** Description of the switch for editing queries with Agent Actions */
  'vision.settings.ai.edit-query.description':
    'Rediger ændrer forespørgslen, som du beskriver det.',
  /** Switch in the settings that turns every AI feature on or off */
  'vision.settings.ai.enabled': 'Brug AI-funktioner',
  /** Switch in the settings for explaining queries with Agent Actions */
  'vision.settings.ai.explain-query': 'Forklar forespørgsler',
  /** Description of the switch for explaining queries with Agent Actions */
  'vision.settings.ai.explain-query.description':
    'Forklar mig dette i panelet Forklar. Forespørgselsplanen er stadig tilgængelig.',
  /** Switch in the settings for fixing lint problems with Agent Actions */
  'vision.settings.ai.fix-lint': 'Ret lint-problemer',
  /** Description of the switch for fixing lint problems with Agent Actions */
  'vision.settings.ai.fix-lint.description':
    'Ret med AI i Lint-panelet retter de problemer, linteren fandt.',
  /** Switch in the settings for generating mutations with Agent Actions */
  'vision.settings.ai.generate-mutations': 'Generer mutationer',
  /** Description of the switch for generating mutations with Agent Actions */
  'vision.settings.ai.generate-mutations.description':
    'Generer i Mutate-panelet skriver mutationer ud fra en beskrivelse.',
  /** Switch in the settings for generating queries with Agent Actions */
  'vision.settings.ai.generate-query': 'Generer forespørgsler',
  /** Description of the switch for generating queries with Agent Actions */
  'vision.settings.ai.generate-query.description':
    'Generer skriver forespørgslen ud fra en beskrivelse.',
  /** Title of the settings that switch Vision's AI features off */
  'vision.settings.ai.title': 'AI-funktioner',
  /** Button in the settings dialog that clears the stored state */
  'vision.settings.clear-storage': 'Ryd lager',
  /** Confirmation button for clearing the storage */
  'vision.settings.clear-storage.confirm': 'Ja, ryd lager',
  /** Explanation of what clearing the storage does */
  'vision.settings.clear-storage.description':
    'Sletter funktionsbiblioteket og de lukkede faner og nulstiller de åbne faner og disse standardindstillinger i denne browser. Delte faner bevares.',
  /** Toast shown after the storage was cleared */
  'vision.settings.clear-storage.success': 'Lager ryddet',
  /** Explanation at the top of the settings dialog */
  'vision.settings.description':
    'Standarder for nye faner. Åbne faner beholder deres egne indstillinger.',
  /** Switch in the settings that reformats a prettified query when the query editor is resized */
  'vision.settings.editor.auto-format-on-resize': 'Autoformater GROQ ved ændring af størrelse',
  /** Description of the switch that reformats a prettified query when the query editor is resized */
  'vision.settings.editor.auto-format-on-resize.description':
    'Når forespørgselseditoren bliver bredere eller smallere, bliver en forespørgsel opsat med Prettify opsat igen til den nye bredde. Forespørgsler, du selv har formateret, bliver ikke ændret.',
  /** Title of the settings section about the query editor */
  'vision.settings.editor.title': 'Queryeditor',
  /** Explains the settings that pick the snippets of the Export query dialog and their order */
  'vision.settings.export-snippets.description':
    'De snippets, som dialogen Export query tilbyder, som faner i denne rækkefølge. Slå dem fra, du ikke bruger. Valget gemmes i denne browser.',
  /** Accessible label of the button that moves an export snippet one tab later */
  'vision.settings.export-snippets.move-down': 'Flyt {{snippet}} ned',
  /** Accessible label of the button that moves an export snippet one tab earlier */
  'vision.settings.export-snippets.move-up': 'Flyt {{snippet}} op',
  /** Button that shows every export snippet again, in the default order */
  'vision.settings.export-snippets.reset': 'Nulstil til standard',
  /** Title of the settings that pick the snippets of the Export query dialog */
  'vision.settings.export-snippets.title': 'Eksportér snippets',
  /** Explains the setting listing the fields left out of History diffs */
  'vision.settings.history-diff.description':
    'Én feltsti pr. linje. En sti matcher på alle niveauer i et resultat, så _rev skjuler revisionen af alle dokumenter i det. Hver diff kan stadig vise dem.',
  /** Button restoring the default fields left out of History diffs */
  'vision.settings.history-diff.reset': 'Nulstil til standardværdier',
  /** Label of the setting listing the fields left out of History diffs */
  'vision.settings.history-diff.title': 'Felter skjult fra History-diffs',
  /** Switch in the settings that lets the Sync tags row show what each tag stands for */
  'vision.settings.response.resolve-sync-tags': 'Slå sync-tags op',
  /** Description of the switch that lets the Sync tags row show what each tag stands for */
  'vision.settings.response.resolve-sync-tags.description':
    'Vis de dokumenter, som hvert sync-tag i Response-panelet står for: alle dokumenter, en type, et id eller en slug. Klik på Sync tags for at skifte til tags, som de kom. Når dokumenterne findes, sendes der nogle ekstra forespørgsler til det dataset, svaret kom fra.',
  /** Title of the settings section about the Response panel */
  'vision.settings.response.title': 'Response-panel',
  /** Switch in the settings that turns the Content Source Map features on */
  'vision.settings.source-map.enabled': 'Content Source Map-funktioner',
  /** Description of the switch in the settings that turns the Content Source Map features on */
  'vision.settings.source-map.enabled.description':
    'Viser indstillingen "Include content source map" og fanen Content Source Map. Når den er slået fra, beder forespørgsler og Export query-snippets aldrig om et source map.',
  /** Label of the setting picking the `resultSourceMap` value queries send */
  'vision.settings.source-map.format': 'Source map-format',
  /** Option of the content source map format setting: `resultSourceMap: true` */
  'vision.settings.source-map.format.default': 'Standard (true)',
  /** Description of the setting picking the `resultSourceMap` value queries send */
  'vision.settings.source-map.format.description':
    'Værdien af resultSourceMap, der sendes, når en forespørgsel beder om et source map: med "Include content source map" slået til, fra Fetch source map og i Export query-snippets.',
  /** Option of the content source map format setting: `resultSourceMap: 'withKeyArraySelector'` */
  'vision.settings.source-map.format.with-key-array-selector':
    'Array-elementer efter _key (withKeyArraySelector)',
  /** Title of the settings section about Content Source Maps */
  'vision.settings.source-map.title': 'Content Source Map',
  /** Title of the settings dialog */
  'vision.settings.title': 'Indstillinger',
  /** Empty state of the shared tabs panel */
  'vision.shared.empty':
    'Ingen delte faner endnu. Hvis du vil dele en med alle, der bruger dette dataset, så brug Share tab i menuen More actions over dens query.',
  /** Shortcut description: close dialogs and menus */
  'vision.shortcuts.close': 'Luk dialoger og menuer',
  /** Shortcut description: close the query tab that is showing */
  'vision.shortcuts.close-tab': 'Luk den aktuelle fane',
  /** Shortcut that lists the functions matching the name being typed in the query editor */
  'vision.shortcuts.complete': 'Fuldfør et funktionsnavn',
  /** Shortcut description: copy the query, or the params while they have focus */
  'vision.shortcuts.copy-query': 'Kopiér queryen, eller params, mens den har fokus',
  /** Shortcut that turns the selected projection, or the one around the cursor, into a custom function */
  'vision.shortcuts.extract-function': 'Udtræk projektionen ved markøren til en funktion',
  /** Shortcut description: run the query */
  'vision.shortcuts.fetch': 'Hent forespørgslen',
  /**
   * Note under the editor shortcuts in the keyboard shortcuts dialog. Tab indents inside the code
   * editors, so the keyboard needs another way out of them
   */
  'vision.shortcuts.leave-editor':
    'Tab indrykker i en editor. For at forlade en med tastaturet skal du trykke på Esc og derefter Tab eller Shift+Tab inden for to sekunder.',
  /** Shortcut description: open a new query tab */
  'vision.shortcuts.new-tab': 'Åbn en ny fane',
  /** Shortcut description: move the cursor to the next lint finding in the query editor */
  'vision.shortcuts.next-finding': 'Hop til næste lint-fund',
  /** Shortcut description: show the query tab after the current one, the first after the last */
  'vision.shortcuts.next-tab': 'Gå til næste fane',
  /** Shortcut description: reformat the query, or the params JSON while it has focus */
  'vision.shortcuts.prettify': 'Formatér forespørgslen, eller params-JSON, mens den har fokus',
  /** Shortcut description: show the query tab before the current one, the last before the first */
  'vision.shortcuts.previous-tab': 'Gå til forrige fane',
  /**
   * Note under the tab shortcuts in the keyboard shortcuts dialog. Browsers keep VS Code's keys
   * for their own tabs, except in an app window, which has none; `keys` lists them, eg "⌘+N, ⌘+W"
   */
  'vision.shortcuts.tabs-app-window':
    'VS Codes egne taster til faner virker også i et installeret appvindue: {{keys}}',
  /** Title of the keyboard shortcuts dialog */
  'vision.shortcuts.title': 'Tastaturgenveje',
  /** Sidebar item and drawer title for the tabs closed in the last 30 days, which can be reopened */
  'vision.sidebar.closed-tabs': 'Gendan faner',
  /** Sidebar toggle: show icons only */
  'vision.sidebar.collapse': 'Skjul sidepanel',
  /** Sidebar toggle: show labels next to the icons */
  'vision.sidebar.expand': 'Udvid sidepanel',
  /** Accessible label for the sidebar navigation */
  'vision.sidebar.label': 'Vision-sidepanel',
  /** Sidebar item opening the settings dialog */
  'vision.sidebar.settings': 'Indstillinger',
  /** Sidebar item and drawer title for shared tabs, the tabs stored as shared queries */
  'vision.sidebar.shared-queries': 'Delte faner',
  /** Sidebar item opening the keyboard shortcuts dialog */
  'vision.sidebar.shortcuts': 'Tastaturgenveje',
  /** Accessible name of the read-only editor showing the content source map as JSON */
  'vision.source-map.editor': 'Content source map, JSON',
  /** Empty state of the content source map panel */
  'vision.source-map.empty': 'Dette svar har intet content source map.',
  /** Empty state of the content source map panel after "Fetch source map" came back without one */
  'vision.source-map.empty-after-fetch': 'Forespørgslen returnerede uden et content source map.',
  /** Button in the content source map panel that runs the query once with a source map */
  'vision.source-map.fetch': 'Hent source map',
  /** Explains the "Fetch source map" button */
  'vision.source-map.fetch.description':
    'Kører forespørgslen én gang med et source map, kun for denne fane. Resultatet og dine indstillinger forbliver uændrede.',
  /** Shown when "Fetch source map" failed; `message` is the error */
  'vision.source-map.fetch.error': 'Kunne ikke hente source map: {{message}}',
  /** Explains the "Include content source map" option, next to the button that shows it */
  'vision.source-map.include-hint':
    'For at få et source map ved hver hentning skal du slå "Include content source map" til i Options. Export query-kodestykkerne beder så også om et.',
  /** Beside the content source map's view menu, when the map came from "Fetch source map" */
  'vision.source-map.one-off': 'Hentet én gang, indtil næste hentning',
  /** Button in the content source map panel that opens Options on "Include content source map" */
  'vision.source-map.show-option': 'Vis indstilling',
  /** Accessible label of the divider between the result and the response details panel */
  'vision.split.bottom-panel':
    'Tilpas størrelsen på panelet med svardetaljer: træk eller brug piletasterne; Home og End går til grænserne, Enter nulstiller',
  /** Accessible label of the divider between the query editor and the params */
  'vision.split.query-params':
    'Tilpas størrelsen på forespørgslen og parametrene: træk eller brug piletasterne; Home og End går til grænserne, Enter nulstiller',
  /** Accessible label of the divider between the query editor and the request details panel */
  'vision.split.request-bottom-panel':
    'Tilpas størrelsen på panelet med anmodningsdetaljer: træk eller brug piletasterne; Home og End går til grænserne, Enter nulstiller',
  /** Accessible label of the divider between the request and response panes */
  'vision.split.request-response':
    'Tilpas størrelsen på anmodnings- og svarruderne: træk eller brug piletasterne; Home og End går til grænserne, Enter nulstiller',
  /** Toast shown when the tab being shared is the same query as one already shared */
  'vision.tabs.already-shared': 'Denne fane er allerede delt',
  /** Accessible label for the button closing a query tab */
  'vision.tabs.close-tab': 'Luk fane',
  /** Accessible label for the list of query tabs */
  'vision.tabs.label': 'Forespørgselsfaner',
  /** Accessible label for the button opening a new query tab */
  'vision.tabs.new-tab': 'Ny fane',
  /**
   * Menu item sharing a tab with everyone using the dataset, or sharing a shared tab again after
   * it changed, and the title of the dialog confirming a first share
   */
  'vision.tabs.share': 'Del fane',
  /** Toast shown when sharing a tab failed */
  'vision.tabs.share-failed': 'Fanen kunne ikke deles',
  /** Toast shown when a tab was shared */
  'vision.tabs.share-success': 'Fane delt',
  /** Toast shown when a shared tab was shared again, replacing what was shared */
  'vision.tabs.share-update-success': 'Delt fane opdateret',
  /** Accessible label of the icon marking a tab the user shared */
  'vision.tabs.shared': 'Delt fane',
  /** Toast shown when edits to a shared tab could not be saved, so they are undone */
  'vision.tabs.sync-failed': 'Dine ændringer af den delte fane kunne ikke gemmes',
  /** Placeholder of the input renaming a tab */
  'vision.tabs.title-placeholder': 'Fanetitel',
  /** Menu item that stops sharing a tab: the tab stays open, only for the user who shared it */
  'vision.tabs.unshare': 'Stop deling af fane',
  /** Toast shown when unsharing a tab failed */
  'vision.tabs.unshare-failed': 'Delingen af fanen kunne ikke stoppes',
  /** Toast shown when a tab was unshared */
  'vision.tabs.unshare-success': 'Deling af fane stoppet',
  /** Title of a tab whose query is still empty */
  'vision.tabs.untitled': 'Unavngiven forespørgsel',
  /** Title the browser shows for the WebMCP tool that lints a query */
  'vision.webmcp.check-query': 'Tjek en GROQ-forespørgsel i Vision',
  /** Title the browser shows for the WebMCP tool that describes the workspace schema */
  'vision.webmcp.describe-schema': 'Beskriv skemaet i Vision',
  /** Title the browser shows for the WebMCP tool that returns a query plan */
  'vision.webmcp.explain-query': 'Forklar en GROQ-forespørgsel i Vision',
  /** Title the browser shows for the WebMCP tool that reads the active Vision tab */
  'vision.webmcp.get-state': 'Læs den åbne Vision-fane',
  /** Title the browser shows for the WebMCP tool that opens a query in a new tab */
  'vision.webmcp.open-query': 'Åbn en GROQ-forespørgsel i Vision',
  /** Title the browser shows for the WebMCP tool that runs mutations as a dry run */
  'vision.webmcp.preview-mutations': 'Forhåndsvis mutationer i Vision',
  /** Title the browser shows for the WebMCP tool that runs a query */
  'vision.webmcp.run-query': 'Kør en GROQ-forespørgsel i Vision',
})
