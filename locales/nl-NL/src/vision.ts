import {removeUndefinedLocaleResources} from 'sanity'

export default removeUndefinedLocaleResources({
  /** Label for action "Copy to clipboard", tied to the "Query URL" field. Also used for accessibility purposes on button */
  'action.copy-url-to-clipboard': 'Kopiëren naar klembord',
  /**
   * Label for deleting a query
   * @deprecated no longer in use
   */
  'action.delete': 'Verwijderen',
  /**
   * Label for editing a query's title
   * @deprecated no longer in use
   */
  'action.edit-title': 'Titel bewerken',
  /**
   * Label for stopping an ongoing listen operation
   * @deprecated no longer in use
   */
  'action.listen-cancel': 'Stoppen',
  /**
   * Label for setting up a listener
   * @deprecated no longer in use
   */
  'action.listen-execute': 'Luisteren',
  /**
   * Label for query loading table
   * @deprecated no longer in use
   */
  'action.load-queries': 'Queries laden',
  /**
   * Label for loading a query
   * @deprecated no longer in use
   */
  'action.load-query': 'Query laden',
  /** Label for cancelling an ongoing query */
  'action.query-cancel': 'Annuleren',
  /** Label for executing the query, eg doing a fetch */
  'action.query-execute': 'Ophalen',
  /**
   * Label for saving a query
   * @deprecated no longer in use
   */
  'action.save-personal-copy': 'Persoonlijke kopie opslaan',
  /**
   * Label for saving a personal query
   * @deprecated no longer in use
   */
  'action.save-personal-query': 'Opslaan als persoonlijk',
  /**
   * Label for saving a query
   * @deprecated no longer in use
   */
  'action.save-query': 'Query opslaan',
  /**
   * Label for saving a shared query
   * @deprecated no longer in use
   */
  'action.save-shared-query': 'Opslaan als gedeeld',
  /**
   * Label for unsharing a query
   * @deprecated no longer in use
   */
  'action.unshare': 'Delen ongedaan maken',
  /**
   * Label for updating a query
   * @deprecated no longer in use
   */
  'action.update': 'Bijwerken',

  /**
   * Label for actions user can take
   * @deprecated no longer in use
   */
  'label.actions': 'Acties',
  /**
   * Label for all saved queries
   * @deprecated no longer in use
   */
  'label.all': 'Alle',
  /**
   * Label for saved queries that have been edited
   * @deprecated no longer in use
   */
  'label.edited': 'Bewerkt',
  /**
   * Some features has a "New" label indicating that the feature was recently introduced.
   * This defines what the text of that label is. Keep it short and sweet.
   * @deprecated no longer in use
   */
  'label.new': 'Nieuw',
  /**
   * Label for query type "personal"
   * @deprecated no longer in use
   */
  'label.personal': 'Persoonlijk',
  /**
   * Label for savedAt date
   * @deprecated no longer in use
   */
  'label.saved-at': 'Opgeslagen op',
  /**
   * Saved queries
   * @deprecated no longer in use
   */
  'label.saved-queries': 'Opgeslagen queries',
  /** Search queries */
  'label.search-queries': 'Zoek queries',
  /** Share query */
  'label.share': 'Delen',
  /**
   * Label for query type "shared"
   * @deprecated no longer in use
   */
  'label.shared': 'Gedeeld',
  /**
   * Label for saved query type "team"
   * @deprecated no longer in use
   */
  'label.team': 'Team',
  /** Label for untitled query fallback */
  'label.untitled-query': 'Naamloos',

  /** Error message for when the "Params" input are not a valid json */
  'params.error.params-invalid-json': 'Parameters zijn geen geldige JSON',
  /** Label for "Params" (parameters) editor/input */
  'params.label': 'Parameters',

  /** Label for 'Column' indicator when there is an error within the query */
  'query.error.column': 'Kolom',
  /** Label for 'Line' indicator when there is an error within the query */
  'query.error.line': 'Regel',
  /** Extra explanation when a 400 is returned for a release perspective on an old API version */
  'query.error.unsupported-release-perspective':
    'Deze API-versie ondersteunt geen complexe perspectieven. Gebruik {{apiVersion}} of hoger.',
  /** Extra explanation when a 400 is returned for a variant on an incompatible API version */
  'query.error.unsupported-variant':
    'Deze API-versie ondersteunt geen content-varianten. Gebruik de experimentele API-versie ({{apiVersion}}).',
  /** Label for "Query" editor/input */
  'query.label': 'Query',
  /** Label for the "Query URL" field, shown after executing a query, and allows for copying */
  'query.url': 'Query URL',

  /** Label for "End to End time" information of the fetched query */
  'result.end-to-end-time-label': 'End-to-end',
  /** Label for "Execution time" information of the fetched query */
  'result.execution-time-label': 'Uitvoering',
  /** Label for "Result" explorer/view */
  'result.label': 'Resultaat',
  /** Tooltip text shown when the query result is not encodable as CSV */
  'result.save-result-as-csv.not-csv-encodable': 'Resultaat kan niet als CSV gecodeerd worden',
  /**
   * Label for "Save result as" result action
   * @deprecated no longer in use
   */
  'result.save-result-as-format': 'Resultaat opslaan als <SaveResultButtons/>',
  /**
   * "Not applicable" message for when there is no Execution time or End to End time information
   * available for the query (eg when the query has not been executed, or errored)
   */
  'result.timing-not-applicable': 'n.v.t.',

  /**
   * Query already saved error label
   * @deprecated no longer in use
   */
  'save-query.already-saved': 'Query al opgeslagen',
  /** Save error label */
  'save-query.error': 'Fout bij het opslaan van de query',
  /**
   * Save personal copy success label
   * @deprecated no longer in use
   */
  'save-query.personal-copy-success': 'Persoonlijke kopie opgeslagen',
  /** Warning displayed before sharing a query */
  'save-query.share-warning':
    "Gedeelde query's worden opgeslagen als documenten in uw dataset en tellen mee voor uw documentquotum.",
  /**
   * Save shared query success label
   * @deprecated no longer in use
   */
  'save-query.shared-success': 'Gedeelde query opgeslagen',
  /**
   * Save success label
   * @deprecated no longer in use
   */
  'save-query.success': 'Query opgeslagen',
  /**
   * Save unshared query success label
   * @deprecated no longer in use
   */
  'save-query.unshared-success': 'Query verplaatst naar persoonlijk',

  /** Label for the "API version" dropdown in settings */
  'settings.api-version-label': 'API-versie',
  /** Tooltip shown when the API version selector is locked because a variant is selected */
  'settings.api-version-locked-for-variant':
    'Wanneer een variant is geselecteerd, moet de API-versie vX zijn.',
  /**
   * Label for the "Custom API version" input in settings, shown when "other" is chosen as API version
   * @deprecated no longer in use
   */
  'settings.custom-api-version-label': 'Aangepaste API-versie',
  /** Label for the "Dataset" dropdown in vision settings */
  'settings.dataset-label': 'Dataset',
  /** Error label for when the API version in 'Custom API version' input is invalid */
  'settings.error.invalid-api-version': 'Ongeldige API-versie',
  /**
   * Label for the "other" versions within the "API version" dropdown
   * @deprecated no longer in use
   */
  'settings.other-api-version-label': 'Andere',
  /**
   * Label for the "Perspective" dropdown in vision settings
   * @see {@link https://www.sanity.io/docs/perspectives}
   */
  'settings.perspective-label': 'Perspectief',
  /**
   * Notification about previewDrafts to drafts rename
   * @deprecated no longer in use
   */
  'settings.perspective.preview-drafts-renamed-to-drafts.description':
    'De "<code>previewDrafts</code>" perspective is hernoemd naar "<code>drafts</code>" en is nu afgekeurd. Deze verandering is effectief voor alle versies met ondersteuning voor perspective (>= v2021-03-25).',
  /**
   * Call to action to read the docs related to "Perspectives"
   * @deprecated no longer in use
   */
  'settings.perspectives.action.docs-link': 'Lees de documentatie',
  /** Option for selecting default perspective */
  'settings.perspectives.default': 'Geen perspective (API standaard)',
  /**
   * Description for popover that explains what "Perspectives" are
   * @deprecated no longer in use
   */
  'settings.perspectives.description':
    'Perspectieven stellen je in staat om je query uit te voeren tegen verschillende "weergaven" van de inhoud in je dataset',
  /**
   * Description for upcoming default perspective change
   * @deprecated no longer in use
   */
  'settings.perspectives.new-default.description':
    'De standaard perspective zal veranderen van "<code>raw</code>" naar "<code>published</code>" in een aankomende API versie. Raadpleeg de documentatie voor meer details.',
  /**
   * Label for the pinned release perspective
   * @deprecated no longer in use
   */
  'settings.perspectives.pinned-release-label': 'Vastgezette release',
  /** Label for the scheduled drafts perspective */
  'settings.perspectives.scheduled-drafts': 'Geplande concepten',
  /**
   * Title for popover that explains what "Perspectives" are
   * @deprecated no longer in use
   */
  'settings.perspectives.title': 'Perspectieven',

  /** Tooltip and accessible label of the `…` buttons that open a menu of more actions */
  'vision.actions.more': 'Meer acties',
  /** Tooltip line of every control that calls Sanity Agent Actions, which bills AI credits */
  'vision.agent-actions.credits': 'Gebruikt één AI-credit per verzoek',
  /** Under an Agent Actions control: the organization's AI credits balance this month */
  'vision.ai-credits.balance': 'Nog {{balance}} van {{quota}} AI-credits over deze maand.',
  /** Under an Agent Actions control: the credits used beyond the plan's monthly quota */
  'vision.ai-credits.deficit':
    '{{used}} AI-credits gebruikt deze maand, {{deficit}} meer dan de {{quota}} die zijn inbegrepen.',
  /** Body of the out-of-credits card, with the credits used and the plan's monthly quota */
  'vision.ai-credits.limit.description':
    'Je organisatie heeft deze maand {{used}} van de {{quota}} AI-credits gebruikt, dus Sanity Agent Actions zijn gepauzeerd tot volgende maand of totdat de bestedingslimiet is verhoogd.',
  /** Body of the out-of-credits card when the usage and the quota are unknown */
  'vision.ai-credits.limit.description-unknown':
    'Je organisatie heeft de bestedingslimiet voor AI-credits bereikt, dus Sanity Agent Actions zijn gepauzeerd tot volgende maand of totdat de limiet is verhoogd.',
  /** Body of the out-of-credits card where a bigger plan comes with more credits */
  'vision.ai-credits.limit.description-upgrade':
    'Je organisatie heeft deze maand {{used}} van de {{quota}} AI-credits gebruikt die in het abonnement zijn inbegrepen, dus Sanity Agent Actions zijn gepauzeerd tot volgende maand of totdat het abonnement is geüpgraded.',
  /** Body of the out-of-credits card where a bigger plan comes with more credits, when the usage and the quota are unknown */
  'vision.ai-credits.limit.description-upgrade-unknown':
    'Je organisatie heeft deze maand alle AI-credits gebruikt die in het abonnement zijn inbegrepen, dus Sanity Agent Actions zijn gepauzeerd tot volgende maand of totdat het abonnement is geüpgraded.',
  /** Link in the out-of-credits card to the documentation of AI credits */
  'vision.ai-credits.limit.learn-more': 'Hoe AI-credits werken',
  /** Button in the out-of-credits card leading to the organization's spending limits in Manage */
  'vision.ai-credits.limit.manage': 'AI-credits beheren',
  /** Title of the card shown where the organization is out of AI credits */
  'vision.ai-credits.limit.title': 'Geen AI-credits meer',
  /** Button in the out-of-credits card opening the upsell dialog for a plan with more AI credits */
  'vision.ai-credits.limit.upgrade': 'Abonnement upgraden',
  /** Link after the AI credits note, to the organization's AI usage in Manage */
  'vision.ai-credits.usage': 'AI-gebruik',
  /** Under an Agent Actions control: the credits used, on a plan without a quota */
  'vision.ai-credits.used': '{{used}} AI-credits gebruikt deze maand.',
  /** Button in the request column's action bar naming the API version requests go out with */
  'vision.api-version.button': 'API {{version}}',
  /** The API version button while queries go through the API CDN */
  'vision.api-version.button-cdn': 'API CDN {{version}}',
  /** The API version button while the "Other" API version input holds an unfinished version */
  'vision.api-version.button-invalid': 'Onvolledige API-versie',
  /** Tooltip of the API version button */
  'vision.api-version.tooltip':
    "Query's draaien op API-versie {{version}}. Selecteer om dit te wijzigen in Opties.",
  /** Tooltip of the API version button while queries go through the API CDN */
  'vision.api-version.tooltip-cdn':
    "Query's draaien op de API CDN met API-versie {{version}}. Selecteer om dit te wijzigen in Opties.",
  /**
   * Tooltip of the API version button while the API CDN is asked for but the perspective, as the
   * perspective select names it, keeps queries on the API
   */
  'vision.api-version.tooltip-cdn-blocked':
    "Query's draaien op de API met API-versie {{version}}, niet op de API CDN: deze ondersteunt de perspective {{perspective}} niet. Selecteer om dit te wijzigen in Opties.",
  /** Tooltip of the API version button while the "Other" input holds an unfinished version */
  'vision.api-version.tooltip-invalid':
    'De API-versie in Opties is onvolledig, dus er kan niets worden opgehaald totdat deze compleet is.',
  /** Tooltip of the API version button while a selected variant forces the variants API version */
  'vision.api-version.tooltip-locked':
    "Query's draaien op API-versie {{version}}, die de geselecteerde variant nodig heeft.",
  /**
   * Tooltip of the API version button while the API version is too old for the tab's perspective,
   * which is left off the queries; the perspective is named as the perspective select names it
   */
  'vision.api-version.tooltip-perspective-not-sent':
    "Query's draaien op API-versie {{version}} zonder de perspective {{perspective}}, die deze versie niet ondersteunt. Selecteer om in Opties te zien waarom.",
  /** When a tab in the Restore tabs drawer was closed; `date` is the date and time */
  'vision.closed-tabs.closed-at': 'Gesloten {{date}}',
  /** Menu item deleting a tab from the Restore tabs drawer for good */
  'vision.closed-tabs.delete': 'Definitief verwijderen',
  /** Empty state of the Restore tabs drawer */
  'vision.closed-tabs.empty':
    'Geen gesloten tabbladen. Tabbladen die je sluit, worden hier 30 dagen bewaard.',
  /** Menu item reopening a tab from the Restore tabs drawer */
  'vision.closed-tabs.restore': 'Tabblad herstellen',
  /** Copy button of a pane header, for a moment after it copied */
  'vision.copied': 'Gekopieerd',
  /** Label of the document after the change in the Delta panel */
  'vision.delta.after': 'Na',
  /** Label of the document before the change in the Delta panel */
  'vision.delta.before': 'Voor',
  /** What the Delta panel does */
  'vision.delta.description':
    'Voert de query uit in deltamodus, zoals GROQ-webhooks, listeners en Sanity Functions dat doen: before() en after() zijn een document voor en na een wijziging, @ is het document erna, en delta::changedAny() vergelijkt ze. Het draait in de browser met groq-js. Een lege zijde betekent geen document: de wijziging maakt het aan of verwijdert het.',
  /** Label of the document ID field in the Delta panel */
  'vision.delta.document-id': 'Document-ID',
  /** Shown when there is a query but no documents to compare */
  'vision.delta.empty':
    'Laad de geschiedenis van een document, of schrijf de documenten in Voor en Na.',
  /** Shown when the query fails in delta mode */
  'vision.delta.failed': 'De query kon niet in deltamodus worden uitgevoerd: {{message}}',
  /** Shown when the After document is not valid JSON */
  'vision.delta.invalid-after': 'Na is geen geldige JSON: {{message}}',
  /** Shown when the Before document is not valid JSON */
  'vision.delta.invalid-before': 'Voor is geen geldige JSON: {{message}}',
  /** Button loading the document's revisions from the History API */
  'vision.delta.load': 'Geschiedenis laden',
  /** Shown when the history could not be loaded */
  'vision.delta.load-failed': 'De geschiedenis kon niet worden geladen: {{message}}',
  /** A delta filter that is true for the change */
  'vision.delta.matches':
    'Komt overeen: een webhook of function met dit filter wordt uitgevoerd voor deze wijziging.',
  /** A delta filter that is false for the change */
  'vision.delta.no-match':
    'Komt niet overeen: een webhook of function met dit filter wordt niet uitgevoerd voor deze wijziging.',
  /** Shown while the query or its params cannot be sent */
  'vision.delta.no-request': 'Herstel de query en de params om deze in deltamodus uit te voeren.',
  /** Heading of the delta result */
  'vision.delta.result': 'Resultaat',
  /** The After choice for a change that deletes the document */
  'vision.delta.revision.none-after': 'Niets: de wijziging verwijdert het document',
  /** The Before choice for a change that creates the document */
  'vision.delta.revision.none-before': 'Niets: de wijziging maakt het document aan',
  /** A revision in the Before and After lists */
  'vision.delta.revision.option': '{{time}} · {{revision}}',
  /** Accessible label for the button that closes the sidebar drawer */
  'vision.drawer.close': 'Paneel sluiten',
  /** Button under the query editor that opens the bar changing the query as described */
  'vision.edit.button': 'Bewerken',
  /** Explanation under the edit query field */
  'vision.edit.description':
    'Sanity Agent Actions wijzigen de GROQ zoals je beschrijft, met de documenttypen, en de Content Lake controleert elke poging; elke poging kost één AI-credit. Het vervangt de query van dit tabblad en voert deze uit; ongedaan maken in de editor brengt de vorige query terug.',
  /** Shown when the query could not be changed, above the reason */
  'vision.edit.failed': 'De query kon niet worden gewijzigd',
  /** Accessible label of the description field in the edit query bar */
  'vision.edit.label': 'Hoe moet de query veranderen?',
  /** Placeholder of the description field in the edit query bar */
  'vision.edit.placeholder':
    'Haal ook de naam van de auteur op en toon alleen gepubliceerde berichten',
  /** Shown while the first attempt at the changed query is written */
  'vision.edit.progress': 'De query wordt gewijzigd…',
  /** Button changing the query */
  'vision.edit.submit': 'Bewerken',
  /** The Copy button in the corner of the query and params editors, for a few seconds after a copy */
  'vision.editor.copied': 'Gekopieerd',
  /** Button in the corner of the query and params editors that reformats their text */
  'vision.editor.format': 'Formatteren',
  /** Explanation at the top of the Explain panel */
  'vision.explain.description':
    'Het queryplan beschrijft hoe de Content Lake de query uitvoert: wat er wordt gelezen, gefilterd en gesorteerd tijdens het lezen, en wat er overblijft voor latere stappen. Met Leg dit uit beschrijft Sanity Agent Actions de query in gewone taal, geeft aan of hij goed presteert en stelt verbeteringen voor. Dit kost één AI-credit.',
  /** Explanation at the top of the Explain panel when the AI explanation is switched off */
  'vision.explain.description-plan':
    'Het queryplan beschrijft hoe de Content Lake de query uitvoert: wat er wordt gelezen, gefilterd en gesorteerd tijdens het lezen, en wat er overblijft voor latere stappen.',
  /** Toggle under the explanation showing how the query plan runs the query, step by step */
  'vision.explain.details': 'Hoe het wordt uitgevoerd, in detail',
  /** Shown in the Explain panel while the query is empty */
  'vision.explain.empty': 'Schrijf een query om die uit te leggen.',
  /** Button in the Explain panel asking Agent Actions to explain the query and its plan */
  'vision.explain.explain': 'Leg dit uit',
  /** Shown when the explanation could not be written */
  'vision.explain.failed': 'De query kon niet worden uitgelegd: {{message}}',
  /** Button under the explanation's suggestions that has Agent Actions make them to the query */
  'vision.explain.improve': 'Query verbeteren',
  /** Explanation under the Improve query button */
  'vision.explain.improve.description':
    'Sanity Agent Actions voeren deze wijzigingen door in de GROQ, met de documenttypen, en de Content Lake controleert elke poging; elke poging kost één AI-credit. Hierdoor wordt de query van dit tabblad vervangen en uitgevoerd; met ongedaan maken in de editor haal je de vorige query terug.',
  /** Shown when the query could not be improved, above the reason */
  'vision.explain.improve.failed': 'De query kon niet worden verbeterd',
  /** Shown while the first attempt at the improved query is written */
  'vision.explain.improve.progress': 'De query wordt verbeterd…',
  /** A count the index computes without reading the documents */
  'vision.explain.insight.aggregate': 'Geteld in de index, zonder de documenten te lezen.',
  /** A subquery the plan runs once for all documents */
  'vision.explain.insight.batched-subquery':
    'De subquery wordt één keer uitgevoerd voor alle documenten, in één gebundelde fetch, en niet één keer per document.',
  /** Part of the filter runs in memory; the expression follows */
  'vision.explain.insight.filter-in-memory':
    'Een deel van het filter wordt na het lezen in het geheugen uitgevoerd: elk document dat de index doorlaat wordt eerst gelezen, wat traag wordt bij grote datasets. Joins (->) en functies in een filter kunnen de index niet gebruiken.',
  /** The in-memory filter when the verdict is that the query cannot be faster */
  'vision.explain.insight.filter-in-memory.cannot-improve':
    'Een deel van het filter wordt in het geheugen uitgevoerd, nadat de documenten zijn gelezen. Dat is het werk dat deze data kost, en er is geen snellere manier.',
  /** The index sorts and limits while reading */
  'vision.explain.insight.index-sort-limit':
    'De index sorteert en beperkt de documenten tijdens het lezen.',
  /** The plan slices in memory */
  'vision.explain.insight.slice-in-memory':
    'De slice wordt na het lezen in het geheugen genomen, niet als limiet tijdens het lezen.',
  /** The in-memory slice when the verdict is that the query cannot be faster */
  'vision.explain.insight.slice-in-memory.cannot-improve':
    'De slice wordt in het geheugen genomen, na het lezen. Dat is het werk dat deze data kost, en er is geen snellere manier.',
  /** The plan sorts in memory */
  'vision.explain.insight.sort-in-memory':
    'Het sorteren gebeurt in het geheugen, nadat elke match is gelezen. Sorteer op attributen waarop de index kan sorteren.',
  /** The in-memory sort when the verdict is that the query cannot be faster */
  'vision.explain.insight.sort-in-memory.cannot-improve':
    'Het sorteren gebeurt in het geheugen, nadat elke match is gelezen. Dat is het werk dat deze data kost, en er is geen snellere manier.',
  /** Link under the plan insights to the guide on fast queries */
  'vision.explain.insights.guide': 'High performance GROQ',
  /** Heading of the plan insights in the Explain panel */
  'vision.explain.insights.title': 'Wat opvalt',
  /** Shown in the Explain panel while there is a query but an option, the API version, is unfinished */
  'vision.explain.invalid-options': 'Corrigeer de API-versie in Opties om de query toe te lichten.',
  /** Shown in the Explain panel while there is a query but the params are not valid */
  'vision.explain.invalid-params': 'Corrigeer de fouten in Params om de query toe te lichten.',
  /** Button in the Explain panel fetching the query plan */
  'vision.explain.plan': 'Queryplan tonen',
  /** Shown when the query plan could not be fetched */
  'vision.explain.plan-failed': 'Het queryplan kon niet worden opgehaald: {{message}}',
  /** Heading of the query plan in the Explain panel */
  'vision.explain.plan-title': 'Queryplan',
  /** Heading of the explanation's list of changes that would make the query faster */
  'vision.explain.suggestions.title': 'Zo kun je je query verbeteren',
  /** Verdict of an explanation: the query does slow work, but there is no faster way to get its data */
  'vision.explain.verdict.cannot-improve':
    'Deze query vraagt wat werk, maar er is eigenlijk geen snellere manier om deze data op te halen',
  /** Verdict of an explanation: a change to the query would make it faster */
  'vision.explain.verdict.improvable': 'Deze query kan sneller',
  /** Verdict of an explanation: the query runs well as it is */
  'vision.explain.verdict.performant': 'Dit is een goede, snelle query',
  /** Toast shown after a code snippet was copied */
  'vision.export-query.copied': 'Snippet gekopieerd naar klembord',
  /** Label for the button that copies a code snippet */
  'vision.export-query.copy': 'Snippet kopiëren',
  /** Label for the button that copies every file of a code snippet, each under a comment with its path */
  'vision.export-query.copy-all': 'Alle bestanden kopiëren',
  /** Accessible label and tooltip of the icon button in a file's header that copies that file */
  'vision.export-query.copy-file': 'Bestand kopiëren',
  /** Explanation at the top of the export query dialog */
  'vision.export-query.description':
    'Voer deze query buiten de studio uit met een van deze snippets.',
  /** Note under the curl snippet when the query is sent as a request body rather than in the URL */
  'vision.export-query.post-body-note':
    'De query en params komen als zoekparameters uit op {{size}} tekens; vanaf {{limit}} verstuurt @sanity/client ze als JSON-body in plaats van in de URL, en de snippet doet hetzelfde.',
  /** Title of the dialog that exports the query as code snippets */
  'vision.export-query.title': 'Query exporteren',
  /** Note under a snippet that reads an API token, because its perspective includes drafts or releases */
  'vision.export-query.token-env-note':
    'De perspective {{perspective}} geeft drafts of release-versies terug, die alleen met een geauthenticeerd verzoek gelezen kunnen worden. Stel SANITY_API_TOKEN in op een token met leestoegang, alleen op de server.',
  /** Toast shown after the generated code was copied */
  'vision.export-types.copied': 'Code gekopieerd naar klembord',
  /** Label for the button that copies the generated code */
  'vision.export-types.copy': 'Code kopiëren',
  /** Shown in the types dialog when there is neither a schema evaluation nor a result */
  'vision.export-types.empty':
    'Haal eerst de query op, zodat er een resultaat is om types uit af te leiden.',
  /** Why the workspace schema could not be used for the types; shown under the result fallback note */
  'vision.export-types.schema-unavailable':
    'Het workspace-schema kon niet worden gebruikt voor deze query: {{message}}',
  /** Note shown when the types were derived from the fetched result instead of the schema */
  'vision.export-types.source.result':
    'Afgeleid uit het opgehaalde resultaat, omdat de query niet kon worden geëvalueerd tegen het workspace-schema.',
  /** Note shown when the types were derived from the workspace schema */
  'vision.export-types.source.schema':
    'Afgeleid uit het workspace-schema, op dezelfde manier als sanity typegen dat doet.',
  /** Shown when the schema cannot be evaluated and the shown result belongs to an older query */
  'vision.export-types.stale-result':
    'Het getoonde resultaat is opgehaald voor een andere query of andere params. Haal eerst de huidige query op, zodat er een resultaat is om types uit af te leiden.',
  /** Title of the dialog exporting TypeScript types for the result */
  'vision.export-types.title-typescript': 'TypeScript exporteren',
  /** Title of the dialog exporting a Zod schema for the result */
  'vision.export-types.title-zod': 'Zod exporteren',
  /** Button of a library function the query does not declare, which declares it at the top */
  'vision.functions.add': 'Toevoegen aan query',
  /** Shown on a library function the query declares the same way */
  'vision.functions.declared': 'In deze query',
  /** Lint action on a call of a library function the query does not declare */
  'vision.functions.editor.add-from-library': 'Declareren',
  /** Note in a function's hover documentation: the API version it needs */
  'vision.functions.editor.api-version': 'Vereist API-versie {{version}} of nieuwer',
  /** Detail of a completion for a custom function the query declares */
  'vision.functions.editor.completion-declared': 'in deze query',
  /** Detail of a completion for a library function, which declares it too */
  'vision.functions.editor.completion-library': 'uit je bibliotheek',
  /** Note in the hover documentation of a custom function the query declares */
  'vision.functions.editor.declared-on': 'Aangepaste functie, gedeclareerd op regel {{line}}',
  /** Note in the hover documentation of the functions that only work in delta mode */
  'vision.functions.editor.delta-only':
    'Werkt alleen in deltamodus, waarin webhooks en Sanity Functions hun filters uitvoeren',
  /** Button over a selected projection in the query editor, turning it into a custom function */
  'vision.functions.editor.extract': 'Naar functie extraheren',
  /** Note in the hover documentation of a library function the query does not declare */
  'vision.functions.editor.in-library': 'In je functiebibliotheek, niet gedeclareerd in deze query',
  /** Link at the end of a built-in function's hover documentation */
  'vision.functions.editor.reference': 'Naslag voor GROQ-functies',
  /** Explanation under the library heading in the Functions panel */
  'vision.functions.library.description':
    'Bewaard in deze browser voor elke dataset van het project. Aanvullingen bieden deze functies aan en lint stelt voor er een te declareren die een query aanroept.',
  /** Shown in the Functions panel while the library is empty */
  'vision.functions.library.empty':
    'Sla een functie op die de query declareert om hem in andere queries te gebruiken.',
  /** Heading of the functions library in the Functions panel */
  'vision.functions.library.title': 'Bibliotheek',
  /** Shown in the Functions panel while the query declares no custom functions */
  'vision.functions.query.empty':
    'Declareer aangepaste functies bovenaan de query, of zet de cursor in een projectie, zoals author->{name}, en druk op de extraheerknop boven de editor ({{shortcut}}).',
  /** Heading of the functions the query declares in the Functions panel */
  'vision.functions.query.title': 'In deze query',
  /** Removes a function from the library */
  'vision.functions.remove': 'Verwijderen uit de bibliotheek',
  /** Button of a library function the query declares differently, which puts the library's version in */
  'vision.functions.replace': 'Vervangen in query',
  /** Accessible name of a declared function in the Functions panel, which selects it in the editor */
  'vision.functions.reveal': '{{name}} tonen in de editor',
  /** Button of a function the query declares that is not in the library yet */
  'vision.functions.save': 'Opslaan in bibliotheek',
  /** Shown on a function the query declares the way the library has it */
  'vision.functions.saved': 'Opgeslagen',
  /** Button of a function the query declares differently from the library's version */
  'vision.functions.update': 'Bibliotheek bijwerken',
  /** Button over the query editor that opens the bar writing a query from a description */
  'vision.generate.button': 'Genereren',
  /** Closes the generate query bar */
  'vision.generate.close': 'Sluiten',
  /** Explanation under the generate query field */
  'vision.generate.description':
    'Sanity Agent Actions schrijven de GROQ op basis van je beschrijving en de documenttypen, en de Content Lake controleert elke poging; elke poging kost één AI-credit. Het vervangt de query van dit tabblad en voert die uit; met ongedaan maken in de editor krijg je de vorige query terug.',
  /** Shown when no query could be generated, above the reason */
  'vision.generate.failed': 'De query kon niet worden gegenereerd',
  /** Accessible label of the description field in the generate query bar */
  'vision.generate.label': 'Wat moet de query ophalen?',
  /** Opens the last rejected attempt, without running it, to fix it by hand */
  'vision.generate.open-anyway': 'Open de laatste poging',
  /** Placeholder of the description field in the generate query bar */
  'vision.generate.placeholder':
    'De 10 meest recente auteurs, gesorteerd op achternaam en daarna voornaam',
  /** Shown while the first attempt at a query is written */
  'vision.generate.progress': 'De query wordt geschreven…',
  /** Shown while a rejected attempt is retried */
  'vision.generate.progress-retry': 'De query wordt gerepareerd (poging {{attempt}} van {{max}})…',
  /** Button generating the query */
  'vision.generate.submit': 'Genereren',
  /** Link at the bottom of a help popover, to the docs page about what it explains */
  'vision.help.read-docs': 'Lees de documentatie',
  /** Heading of the explanation summary an AI improvement of the query followed, in the history */
  'vision.history.ai.explanation': 'Uitleg',
  /** In a history entry, what the AI was asked when it fitted the query to the document list */
  'vision.history.ai.fit-document-list':
    'Gevraagd de query aan te passen zodat de Documenten-weergave het resultaat kan tonen',
  /** Heading of the lint findings Fix with AI was asked to fix, in the history */
  'vision.history.ai.lint-findings': 'Lint-bevindingen',
  /** Where a lint finding Fix with AI was asked to fix is, in the history */
  'vision.history.ai.lint-location': 'Regel {{line}}, kolom {{column}}',
  /** Heading of the description the user wrote for Generate query or Edit with AI, in the history */
  'vision.history.ai.prompt': 'Prompt',
  /** Heading of the explanation's suggestions an AI improvement made, in the history */
  'vision.history.ai.suggestions': 'Suggesties',
  /** Badge on a history entry the API CDN answered */
  'vision.history.cdn': 'API CDN',
  /** Badge on a history entry the API CDN answered from its cache */
  'vision.history.cdn-cache-hit': 'CDN-cachetreffer',
  /** A history entry whose result differs from the previous result, which is no longer kept */
  'vision.history.changed': 'Gewijzigd',
  /**
   * Toggle on a history entry that shows how its request and result differ from the previous
   * successful fetch
   */
  'vision.history.changes': 'Wijzigingen',
  /** Shown instead of the changes when they could not be loaded or rendered */
  'vision.history.changes-failed': 'De wijzigingen konden niet worden getoond.',
  /** Button retrying to show the changes of a history entry */
  'vision.history.changes-retry': 'Opnieuw proberen',
  /** Above the changes of a history entry: the fetch they are compared with */
  'vision.history.compared-with': 'Vergeleken met de fetch van {{time}}',
  /**
   * Label of the diff of the GROQ query in the changes of a history entry an AI action wrote: the
   * query the action started from, and the one it wrote
   */
  'vision.history.diff.ai-query': 'Query voor en na AI',
  /** Label of the diff of the GROQ params in a history entry's changes */
  'vision.history.diff.params': 'Parameters',
  /** Label of the diff of the GROQ query in a history entry's changes */
  'vision.history.diff.query': 'Query',
  /** Instead of the query diff, when the two queries only differ in whitespace and line breaks */
  'vision.history.diff.query-formatting-only': 'Alleen de opmaak is gewijzigd',
  /** Label of the diff of the query result in a history entry's changes */
  'vision.history.diff.result': 'Resultaat',
  /**
   * Label of the diff of the request URL in a history entry's changes: the API host, version and
   * dataset, and options such as the perspective
   */
  'vision.history.diff.url': 'Request-URL',
  /** Empty state of the history panel */
  'vision.history.empty': 'Nog niets opgehaald',
  /** Status label for a failed fetch in the history */
  'vision.history.failed': 'Mislukt',
  /** Button putting the hidden fields back into the diff out of a history entry's changes */
  'vision.history.hide-hidden': 'Verberg ze',
  /** Next to a history entry's changes: the fields the diff leaves out */
  'vision.history.hiding': '{{fields}} verborgen',
  /** A history entry whose result only differs from the previous one in hidden fields */
  'vision.history.only-hidden-changed': 'Alleen verborgen velden zijn gewijzigd',
  /** History reason: Edit with AI changed the tab's query as the user described, and ran it */
  'vision.history.reason.ai.edit': 'Bewerkt met AI',
  /** History reason: AI rewrote the query so its result lists documents, and ran it */
  'vision.history.reason.ai.fit-document-list': 'Met AI aangepast voor de documentenlijst',
  /** History reason: Fix with AI in the Lint panel fixed the query's lint findings, and ran it */
  'vision.history.reason.ai.fix-lint': 'Lintproblemen opgelost met AI',
  /** History reason: Generate query wrote a query from the user's description, and ran it */
  'vision.history.reason.ai.generate': 'Gegenereerd met AI',
  /** History reason: Improve query made the explanation's suggestions to the query, and ran it */
  'vision.history.reason.ai.improve': 'Met AI verbeterd op basis van de uitleg',
  /** History reason: a tab opened with a generated query fetched it */
  'vision.history.reason.generated': 'Gegenereerde query',
  /** History reason: a link to the tool named a query URL, which opened in a tab and ran */
  'vision.history.reason.link': 'Link geopend',
  /** History reason: a live event matched the query's sync tags */
  'vision.history.reason.live': 'Liveupdate',
  /** History reason: the live connection asked every client to refetch */
  'vision.history.reason.live-restart': 'Liveverbinding opnieuw gestart',
  /** History reason: a saved query was loaded into a tab that refetches automatically */
  'vision.history.reason.load': 'Query geladen',
  /** History reason: the fetch button was pressed */
  'vision.history.reason.manual': 'Ophaalknop',
  /** History reason: dataset, API version or perspective changed while refetching automatically */
  'vision.history.reason.options': 'Opties gewijzigd',
  /** History reason: a query URL was pasted into the tab, which runs it */
  'vision.history.reason.paste': 'URL geplakt',
  /** History reason: a tab that refetches automatically was opened again, or the studio reloaded */
  'vision.history.reason.resume': 'Automatisch opnieuw ophalen hervat',
  /** History reason: the keyboard shortcut was used */
  'vision.history.reason.shortcut': 'Sneltoets',
  /** A history entry whose result is the same as the previous result, for a changed request */
  'vision.history.same-result': 'Zelfde resultaat',
  /** Button showing the hidden fields in a history entry's changes */
  'vision.history.show-hidden': 'Toon ze',
  /** Next to a history entry's changes while the hidden fields are shown */
  'vision.history.showing-hidden': '{{fields}} worden getoond, standaard verborgen',
  /** A history entry whose result, or the previous one, is too large to compare */
  'vision.history.too-large': 'Te groot om te vergelijken',
  /** A history entry whose result is the same as the previous result */
  'vision.history.unchanged': 'Geen wijzigingen',
  /** Shown in the Lint panel while the query has no lint findings */
  'vision.lint.empty':
    'Geen lintbevindingen. Problemen die de GROQ-linter tijdens het typen in de query vindt, worden hier getoond; kies er een om deze in de editor te selecteren.',
  /** Button in the Lint panel that fixes the listed problems with Agent Actions */
  'vision.lint.fix': 'Herstel met AI',
  /** Shown when the lint problems could not be fixed, above the reason */
  'vision.lint.fix.failed': 'De problemen konden niet worden opgelost',
  /** Opens the last rejected fix, without running it, to finish by hand */
  'vision.lint.fix.open-anyway': 'Open de laatste poging',
  /** Shown while the fixed query is written */
  'vision.lint.fix.progress': 'De query wordt hersteld…',
  /** Button in the Lint panel when every listed problem has a suggestion, which it writes in place without Agent Actions */
  'vision.lint.fix.suggestions': 'Suggesties toepassen',
  /** Where a lint finding sits in the query, shown under its message */
  'vision.lint.position': 'Regel {{line}}, kolom {{column}}',
  /** Where a lint finding caused by a param's value is: the param, and the item in it (`type`, `types[1]`) */
  'vision.lint.position-param': 'Params · {{param}}',
  /** Severity badge of a lint finding */
  'vision.lint.severity.error': 'Fout',
  /** Severity badge of a lint finding */
  'vision.lint.severity.hint': 'Hint',
  /** Severity badge of a lint finding */
  'vision.lint.severity.info': 'Info',
  /** Severity badge of a lint finding */
  'vision.lint.severity.warning': 'Waarschuwing',
  /** Lint action writing the type, field or operator a schema finding suggests */
  'vision.lint.use-suggestion': 'Gebruik {{suggestion}}',
  /** Button in the request column's action bar that refetches automatically */
  'vision.live.button': 'Live ophalen',
  /** Tooltip of the Live button while automatic refetching is off */
  'vision.live.button.start': 'Haal opnieuw op wanneer de documenten in het resultaat veranderen',
  /** Tooltip of the Stop live button, while the tab refetches automatically */
  'vision.live.button.stop':
    'Stop met ophalen wanneer de documenten in het resultaat veranderen. Ophalen werkt nog steeds op verzoek, voor resultaten die door geen enkele documentwijziging worden geraakt, zoals now()',
  /** Error shown when the live connection breaks */
  'vision.live.error': 'Live-updates zijn verbroken: {{message}}',
  /** The Live fetch button while the tab refetches automatically, stopping it */
  'vision.live.stop': 'Live stoppen',
  /** Button in the Mutate panel adding a mutation to the list */
  'vision.mutate.add': 'Mutatie toevoegen',
  /** Adds a mutation creating a document, with the type of the result's first document */
  'vision.mutate.add.create': 'Een document maken',
  /** Adds a mutation deleting a document, its ID to fill in */
  'vision.mutate.add.delete': 'Een document verwijderen',
  /** Adds a mutation deleting the documents of the shown result */
  'vision.mutate.add.delete-result': 'De documenten in het resultaat verwijderen',
  /** Adds a mutation patching a document, its ID to fill in */
  'vision.mutate.add.patch': 'Een document patchen',
  /** Adds a mutation patching the documents of the shown result */
  'vision.mutate.add.patch-result': 'De documenten in het resultaat patchen',
  /** Shown once the mutations were applied */
  'vision.mutate.applied': undefined, // 'Applied to {{dataset}} in transaction {{transactionId}}. Documents changed: {{count}}.'
  /** Button applying the mutations a dry run showed */
  'vision.mutate.apply': 'Toepassen op {{dataset}}',
  /** Heading of the error shown when applying the mutations failed */
  'vision.mutate.apply-failed': 'De mutaties zijn niet toegepast',
  /** Next to Apply while the mutations as they are have had no dry run */
  'vision.mutate.apply-needs-preview':
    'Toepassen verstuurt wat een proefrun liet zien: voer er eerst een uit.',
  /** Option giving array items without a _key one */
  'vision.mutate.auto-keys': 'Voeg een _key toe aan array-items die er geen hebben',
  /** Under the option giving array items a _key */
  'vision.mutate.auto-keys.description':
    'De studio heeft er een nodig op elk array-item om het te bewerken.',
  /** Button showing a document's changes in the dry run */
  'vision.mutate.changes': 'Wijzigingen',
  /** Shown instead of a document's changes when they could not be loaded or rendered */
  'vision.mutate.changes-failed': 'De wijzigingen konden niet worden getoond.',
  /** Button retrying to show a document's changes */
  'vision.mutate.changes-retry': 'Opnieuw proberen',
  /** What the Mutate panel does */
  'vision.mutate.description':
    'Schrijf mutaties zoals de Mutations API ze accepteert, in een lijst: create, createOrReplace, createIfNotExists, delete en patch, op ID of via een GROQ-query. Een proefrun laat zien wat ze met elk document zouden doen zonder iets te wijzigen; Toepassen schrijft ze daarna in één transactie naar de dataset, met jouw account.',
  /** What the API says went wrong with one of the mutations */
  'vision.mutate.failure-item': 'Mutatie {{index}}: {{message}}',
  /** Tooltip and accessible label of the button opening the generate mutations field */
  'vision.mutate.generate.button': 'Mutaties genereren',
  /** Explanation under the generate mutations field */
  'vision.mutate.generate.description':
    'Sanity Agent Actions schrijven de mutaties op basis van je beschrijving, de documenten in het resultaat en hun typen, en een proefrun controleert elke poging; elke poging kost één AI-credit. Ze vervangen de mutaties hier, waarbij ongedaan maken ze terugbrengt; er wordt niets geschreven totdat je ze toepast.',
  /** Shown when no mutations could be generated, above the reason */
  'vision.mutate.generate.failed': 'De mutaties konden niet worden gegenereerd',
  /** Accessible label of the description field in the generate mutations bar */
  'vision.mutate.generate.label': 'Wat moeten de mutaties doen?',
  /** Placeholder of the description field in the generate mutations bar */
  'vision.mutate.generate.placeholder':
    'Wijzig de titel van de documenten in het resultaat naar foobar',
  /** Shown while the first attempt at the mutations is written */
  'vision.mutate.generate.progress': 'De mutaties worden geschreven…',
  /** Shown while an attempt the dry run turned down is retried */
  'vision.mutate.generate.progress-retry':
    'De mutaties worden hersteld (poging {{attempt}} van {{max}})…',
  /** Under the dry run: the fields the diffs leave out */
  'vision.mutate.hiding': 'De wijzigingen laten {{fields}} weg, net als Geschiedenis.',
  /** Shown when the mutations are not valid JSON */
  'vision.mutate.invalid-json': 'De mutaties zijn geen geldige JSON: {{message}}',
  /** Shown when a mutation does not name exactly one thing to do */
  'vision.mutate.invalid-mutation':
    'Mutatie {{index}} vereist precies één van create, createOrReplace, createIfNotExists, delete of patch.',
  /** Label of the mutations editor */
  'vision.mutate.mutations': 'Mutaties',
  /** The dry run touched no documents */
  'vision.mutate.no-documents': 'De mutaties raken geen documenten.',
  /** Shown when the JSON is not a list of mutations */
  'vision.mutate.not-a-list':
    'Schrijf een lijst met mutaties, een enkele mutatie of een request body met een lijst met mutaties.',
  /** Under the dry run when it touched more documents than it compares */
  'vision.mutate.not-shown': undefined, // 'Documents also touched, not compared here: {{count}}'
  /** A document the mutations create */
  'vision.mutate.operation.create': 'Aanmaken',
  /** A document the mutations delete */
  'vision.mutate.operation.delete': 'Verwijderen',
  /** A document the mutations touch without changing its content */
  'vision.mutate.operation.none': 'Geen wijziging',
  /** A document the mutations change */
  'vision.mutate.operation.update': 'Bijwerken',
  /** Button running the mutations as a dry run */
  'vision.mutate.preview': 'Proefrun',
  /** Heading of the error shown when the dry run failed */
  'vision.mutate.preview-failed': 'De proefrun is mislukt',
  /** Heading of the dry run's outcome */
  'vision.mutate.preview-heading': 'Proefrun',
  /** Shown over a dry run made for other mutations, another dataset or other options */
  'vision.mutate.stale':
    'De mutaties, de dataset of de opties zijn gewijzigd na deze proefrun. Voer de proefrun opnieuw uit om ze toe te passen.',
  /** How many documents the dry run changes and leaves as they are */
  'vision.mutate.summary': 'Gewijzigd: {{changed}} · Ongewijzigd: {{unchanged}}',
  /** In the Response panel: whether a cache answered the query */
  'vision.network.cache': 'Cache',
  /** The API CDN answered from its cache */
  'vision.network.cache.hit': 'Hit',
  /** Under the details of a CDN cache hit */
  'vision.network.cache.hit-explained':
    'De CDN antwoordde met een gecachete respons, vanaf een locatie bij u in de buurt; de query heeft de API niet bereikt.',
  /** The API CDN answered with a response this session had not seen */
  'vision.network.cache.miss': 'Miss, voor zover deze sessie kan zien',
  /** The API answered, which caches nothing */
  'vision.network.cache.none': 'Geen, de API beantwoordt elk verzoek met verse content',
  /** In the Response panel: the round trip, from sending the query to the end of the response */
  'vision.network.end-to-end-time': 'End-to-end-tijd',
  /** In the Response panel: the endpoint that answered */
  'vision.network.endpoint': 'Beantwoord door',
  /** The live API answered */
  'vision.network.endpoint.api': 'API',
  /** The API CDN answered */
  'vision.network.endpoint.cdn': 'API CDN',
  /** In the Response panel: the time the query took on the server */
  'vision.network.execution-time': 'Uitvoeringstijd',
  /** In the Response panel: the HTTP method the query was sent with */
  'vision.network.method': 'Methode',
  /** The query and its params went in the URL */
  'vision.network.method.get': 'GET, met de query en params in de URL',
  /** The query and its params went in the request body */
  'vision.network.method.post': 'POST, met de query en params als JSON-body',
  /** Under the method of a POST request: why the query was not sent in the URL */
  'vision.network.method.post-explained':
    'De query en params komen als zoekparameters uit op {{size}} tekens; vanaf {{limit}} verstuurt @sanity/client ze als JSON-body, omdat de API de lengte van een URL beperkt. De opties blijven in de URL.',
  /** In the Response panel: the region the query ran in */
  'vision.network.region': 'Query uitgevoerd in',
  /** The response did not say where the query ran */
  'vision.network.region.unknown': 'Niet gemeld',
  /**
   * In the Response panel: the round trip and the time on the server
   * @deprecated no longer in use
   */
  'vision.network.timing': 'Tijd',
  /** In the Response panel: the trace of the request, for Sanity support */
  'vision.network.trace': 'Trace-ID',
  /** Tooltip next to the endpoint in the Response panel while queries go to the API */
  'vision.network.use-cdn-hint':
    'Schakel Use the API CDN in bij Opties in om queries via de CDN te versturen.',
  /** Names the info button that shows how to send queries through the API CDN */
  'vision.network.use-cdn-hint.label': 'Over de API CDN',
  /** Label of the browser's marker on the Response panel's globe, placed from its time zone */
  'vision.network.you': 'Jij',
  /** Heading of the API version list's dated versions, below its Today option */
  'vision.options.api-version.dated': 'Versies met datum',
  /** Under vX in the API version list */
  'vision.options.api-version.experimental': 'Experimenteel',
  /** Under v1 in the API version list */
  'vision.options.api-version.legacy': 'Verouderd, niet aanbevolen',
  /** Under the first option of the API version list, which is today's date */
  'vision.options.api-version.today': 'Vandaag',
  /** Under the API version content variants need, in the API version list */
  'vision.options.api-version.variants': 'Vereist voor varianten',
  /** The first and default option of the dataset, perspective and variant menus, which follows the workspace and navbar */
  'vision.options.auto': 'Auto',
  /** What a picker's button shows while Auto is selected; the name is what Auto resolves to */
  'vision.options.auto.button': 'Auto ({{name}})',
  /** Label of the Options field that holds the API CDN switch */
  'vision.options.caching-label': 'Caching',
  /** Under the dataset menu's Auto option: the workspace's dataset, which it follows */
  'vision.options.dataset.auto.subtitle': 'Workspace-dataset: {{dataset}}',
  /** Shown in the dataset menu when the search matches no dataset */
  'vision.options.dataset.no-matches': 'Geen datasets gevonden',
  /** Heading of the dataset menu's datasets no workspace of this project uses */
  'vision.options.dataset.other-datasets': 'Overige datasets',
  /** Placeholder of the search field at the top of the dataset menu */
  'vision.options.dataset.search-placeholder': 'Datasets zoeken',
  /** Heading of the dataset menu's datasets the other workspaces of this project use */
  'vision.options.dataset.workspace-datasets': 'Workspace-datasets',
  /** Label for the "Include content source map" switch */
  'vision.options.include-source-map': 'Content source map opnemen',
  /** Description for the "Include content source map" switch, in its info tooltip */
  'vision.options.include-source-map.description':
    'Voegt resultSourceMap toe aan het antwoord, weergegeven op het tabblad Content Source Map.',
  /** Under the perspective menu's Auto option; the name is the navbar's perspective */
  'vision.options.perspective.auto.subtitle': 'Volgt de studio: {{name}}',
  /** Under the perspective menu's API default option while the API version does not parse */
  'vision.options.perspective.default.subtitle': 'Wat de API-versie als standaard hanteert',
  /**
   * Under the perspective menu's API default option: the perspective the API applies to a query
   * without one, for the selected API version
   */
  'vision.options.perspective.default.subtitle-for-version':
    'Standaard {{perspective}} bij API-versie {{apiVersion}}',
  /** Names the help button beside the perspective menu, which explains perspectives */
  'vision.options.perspective.help': 'Over perspectives',
  /** Heading of the perspective menu's group of perspectives only Vision offers */
  'vision.options.perspective.more': 'Meer perspectives',
  /** Shown in the perspective menu when the search matches no perspective */
  'vision.options.perspective.no-matches': 'Geen perspectives gevonden',
  /**
   * Notice in Options while the API version is too old for any perspective, so queries go out
   * without one. The perspective is named as the perspective select names it; the required
   * version is the first one that takes perspectives.
   */
  'vision.options.perspective.not-sent':
    'De perspective {{perspective}} wordt niet verzonden: API-versie {{apiVersion}} ondersteunt geen perspectives, dus queries worden zonder perspective uitgevoerd. Gebruik {{requiredApiVersion}} of nieuwer om deze toe te passen.',
  /**
   * Notice in Options while the API version is too old for release perspectives (a pinned
   * release, scheduled drafts), so queries go out without a perspective. The required version is
   * the first one that takes releases in a perspective.
   */
  'vision.options.perspective.not-sent-release':
    'De perspective {{perspective}} wordt niet verzonden: API-versie {{apiVersion}} ondersteunt geen release-perspectives, dus queries worden zonder perspective uitgevoerd. Gebruik {{requiredApiVersion}} of nieuwer om deze toe te passen.',
  /** Under the perspective menu's raw option */
  'vision.options.perspective.raw.subtitle':
    'Elk document zoals opgeslagen, inclusief drafts en versies',
  /** Placeholder of the search field at the top of the perspective menu */
  'vision.options.perspective.search-placeholder': 'Perspectives zoeken',
  /** Label of the switch that sends queries to the API CDN */
  'vision.options.use-cdn': 'De API CDN gebruiken',
  /** Note in the API CDN switch's info tooltip while the studio signs in with a cookie */
  'vision.options.use-cdn.anonymous':
    'Deze studio meldt je aan met een cookie, die de API CDN nooit ontvangt: de CDN antwoordt zoals bij een anonieme bezoeker, met wat een openbare dataset toont.',
  /**
   * Why the API CDN is asked for but not used: the perspective is the one the perspective
   * select shows, such as "Global (drafts)"
   */
  'vision.options.use-cdn.blocked':
    'De API CDN levert geen drafts of releases, dus queries met de perspective {{perspective}} gaan naar de API. Met published of raw gebruiken ze de CDN.',
  /** Heading of the notice shown while the perspective keeps queries off the API CDN */
  'vision.options.use-cdn.blocked.title': 'Queries gaan naar de API, niet naar de CDN',
  /** Description of the API CDN switch, in its info tooltip */
  'vision.options.use-cdn.description':
    'Stuurt de query naar de API CDN, zoals useCdn: true in @sanity/client, met de perspectives published en raw: drafts en releases gaan altijd naar de API. De antwoorden worden maximaal een minuut gecachet; het paneel Response toont wanneer een antwoord uit de cache kwam.',
  /** The short line under the API CDN switch; the rest is in its tooltip */
  'vision.options.use-cdn.summary': 'Gecachete responses, voor published en raw',
  /** Button in the API CDN notice switching the tab to the published perspective */
  'vision.options.use-cdn.use-published': 'De perspective published gebruiken',
  /** Label of the variant field */
  'vision.options.variant-label': 'Variant',
  /** Under the variant menu's Auto option; the name is the navbar's variant */
  'vision.options.variant.auto.subtitle': 'Volgt de studio: {{name}}',
  /** Under the variant menu's Auto option while the navbar has no variant selected */
  'vision.options.variant.auto.subtitle-none': 'Volgt de studio, waarin er geen is geselecteerd',
  /** Variant option sending no variant */
  'vision.options.variant.none': 'Geen',
  /** Under the variant menu's None option */
  'vision.options.variant.none.subtitle': 'Queries zonder variant',
  /**
   * Accessible name of the chip in the request column's action bar while the tab queries another
   * dataset than the workspace; the chip shows a database icon and the dataset name
   */
  'vision.overrides.dataset.button': 'Dataset {{dataset}}',
  /** Tooltip of the dataset override chip */
  'vision.overrides.dataset.tooltip':
    'Dataset {{dataset}} wijkt af van de workspace-dataset {{workspaceDataset}}. Selecteer om dit te wijzigen in Opties.',
  /**
   * Accessible name of the chip in the request column's action bar while the tab's perspective
   * differs from the navbar's; the chip shows the perspective menu's icon and the perspective name
   */
  'vision.overrides.perspective.button': 'Perspective {{perspective}}',
  /** Tooltip of the perspective override chip; both names as the perspective select shows them */
  'vision.overrides.perspective.tooltip':
    'Perspective {{perspective}} wijkt af van de globale perspective {{globalPerspective}}. Selecteer om dit te wijzigen in Opties.',
  /** Chip in the request column's action bar while the tab sends no variant but the navbar has one */
  'vision.overrides.variant.button': 'Geen variant',
  /** Tooltip of the variant override chip */
  'vision.overrides.variant.tooltip':
    'Queries sturen geen variant mee, wat afwijkt van de globale variant {{variant}}. Selecteer om dit te wijzigen in Opties.',
  /** Accessible label for collapsing a bottom panel */
  'vision.panel.collapse': 'Paneel samenvouwen',
  /** Label of the Delta tab in the response panel, which tests the query in delta mode */
  'vision.panel.delta': 'Delta',
  /** Accessible label for expanding a bottom panel */
  'vision.panel.expand': 'Paneel uitvouwen',
  /** Label of the "Explain" tab in the response panel: the query plan and an explanation */
  'vision.panel.explain': 'Explain',
  /** Label of the Functions tab in the request panel */
  'vision.panel.functions': 'Functies',
  /** Label of the "History" tab in the response panel */
  'vision.panel.history': 'Geschiedenis',
  /** Label of the "Lint" tab in the request panel, listing the query's lint findings */
  'vision.panel.lint': 'Lint',
  /** Label of the Lint tab when the query has findings. `count` is how many */
  'vision.panel.lint-count': undefined, // 'Lint ({{count}})'
  /** Label of the Mutate tab in the response panel, which runs and applies mutations */
  'vision.panel.mutate': 'Mutate',
  /** Label of the "Options" panel in the request column */
  'vision.panel.options': 'Opties',
  /** Label of the "Response" tab in the response panel */
  'vision.panel.response': 'Antwoord',
  /** Label of the "Content Source Map" tab in the response panel */
  'vision.panel.source-map': 'Content Source Map',
  /** Button adding an item to a list param in the params form */
  'vision.params-form.add-item': 'Item toevoegen',
  /** Placeholder of a params form field that takes any JSON value */
  'vision.params-form.any-placeholder': 'Elke JSON-waarde; andere tekst wordt als string verzonden',
  /** Accessible label of the button setting a param the query treats as optional to null */
  'vision.params-form.clear': 'Zet ${{name}} op null',
  /** Accessible label of the info icon showing a params form field's type and usages */
  'vision.params-form.details': 'Over ${{name}}',
  /** Shown in the params form when the query uses no params */
  'vision.params-form.empty':
    'De query gebruikt geen params. Elke $name erin krijgt hier een veld.',
  /** Shown in the params form while the params JSON cannot be parsed */
  'vision.params-form.invalid-json':
    'De params zijn geen geldige JSON. Herstel ze in de JSON-weergave om ze hier te bewerken.',
  /** A boolean param's value is not true or false; it is sent anyway */
  'vision.params-form.invalid.boolean': 'Niet true of false; verzonden als {{value}}',
  /** A document type param's value is not a document type of the workspace; it is sent anyway */
  'vision.params-form.invalid.document-type': 'Geen documenttype in deze workspace; toch verzonden',
  /** A whole number param (a slice bound, a count, a field of whole numbers) holds a fraction */
  'vision.params-form.invalid.integer': 'Geen geheel getal; toch verzonden',
  /** A list param's value is not a list; it is sent anyway */
  'vision.params-form.invalid.list': 'Geen lijst; verzonden als {{value}}',
  /** A number param's value is above the largest value the query or the schema takes */
  'vision.params-form.invalid.max': 'Meer dan {{max}}; toch verzonden',
  /** A number param's value is below the smallest value the query or the schema takes */
  'vision.params-form.invalid.min': 'Minder dan {{min}}; toch verzonden',
  /** A number param's value is not a number; it is sent anyway */
  'vision.params-form.invalid.number': 'Geen getal; verzonden als tekst',
  /** A param's value is not one of the values the schema allows; it is sent anyway */
  'vision.params-form.invalid.option': 'Niet een van de bekende waarden; toch verzonden',
  /** A text param's value is not text; it is sent anyway */
  'vision.params-form.invalid.string': 'Geen tekst; verzonden als {{value}}',
  /** Accessible label of an item input of a list param in the params form */
  'vision.params-form.item-label': '${{name}}, item {{index}}',
  /** Placeholder of an item input of a list param in the params form */
  'vision.params-form.item-placeholder': 'Item',
  /**
   * Shown under a list param in the Form view when it has more items than the form renders.
   * Switch to the JSON view to edit the rest.
   */
  'vision.params-form.list-truncated': undefined, // 'Showing the first {{shown}} of {{count}} items. Switch to JSON to edit the rest.'
  /** Shown in the params form when the workspace schema could not be read */
  'vision.params-form.no-schema':
    'Typen komen alleen uit de query: het schema van de workspace kon niet worden gelezen.',
  /** Shown in the params form while the params JSON is valid but not an object, such as a list; fields would replace it */
  'vision.params-form.not-an-object':
    'De params zijn geen JSON-object, dus ze worden verzonden als {}. Wijzig ze in de JSON-weergave naar een object om ze hier te bewerken.',
  /** Placeholder of a params form field without a value, and the state of an unset boolean */
  'vision.params-form.not-set': 'Niet ingesteld',
  /** Placeholder of a params form field whose param is null; typing sends text instead */
  'vision.params-form.null': 'null',
  /** Accessible label of the preview of an object param, which opens a dialog to edit its keys */
  'vision.params-form.object.edit': '{{name}} bewerken',
  /** In the dialog of an object param whose keys are neither read by the query nor set */
  'vision.params-form.object.empty':
    'De query leest geen sleutels van deze param. Gebruik de params-JSON om er toe te voegen.',
  /** Button removing a param the query does not use from the params */
  'vision.params-form.remove': 'Verwijderen',
  /** Button removing every param the query does not use from the params */
  'vision.params-form.remove-all': 'Alles verwijderen',
  /** Accessible label of the button removing an item from a list param */
  'vision.params-form.remove-item': 'Item verwijderen',
  /** Tooltip of the alert icon of a params form field whose param has no value */
  'vision.params-form.required': 'De query mislukt totdat deze param een waarde heeft',
  /** Shown in the params form when the query does not parse */
  'vision.params-form.syntax-error':
    'De query kan niet worden geparseerd, dus de params worden zonder typen weergegeven.',
  /** In the details tooltip of a params form field: the type of value the query expects */
  'vision.params-form.type-detail': 'type: {{type}}',
  /** Type hint of a params form field: any JSON value */
  'vision.params-form.type.any': 'elke JSON-waarde',
  /** Type hint of a params form field: true or false */
  'vision.params-form.type.boolean': 'waar of onwaar',
  /** Type hint of a params form field: an ISO 8601 date and time */
  'vision.params-form.type.datetime': 'datum en tijd (ISO 8601)',
  /** Type hint of a params form field: a document ID */
  'vision.params-form.type.document-id': 'document-ID',
  /** Type hint of a params form field: one of the workspace's document types */
  'vision.params-form.type.document-type': 'documenttype',
  /** Type hint of a params form field: a whole number */
  'vision.params-form.type.integer': 'geheel getal',
  /** Type hint of a params form field: a list of values */
  'vision.params-form.type.list': 'lijst, elk {{type}}',
  /** Type hint of a params form field: a number with a largest value */
  'vision.params-form.type.max': '{{type}}, maximaal {{max}}',
  /** Type hint of a params form field: a number with a smallest value */
  'vision.params-form.type.min': '{{type}}, minimaal {{min}}',
  /** Type hint of a params form field: a number */
  'vision.params-form.type.number': 'getal',
  /** Type hint of a params form field: an object whose keys the query reads */
  'vision.params-form.type.object': 'object',
  /** Type hint of a params form field: one of the values the schema allows */
  'vision.params-form.type.options': undefined, // '{{type}}, one of {{count}} values'
  /** Type hint of a params form field: a number between a smallest and a largest value */
  'vision.params-form.type.range': '{{type}}, van {{min}} tot {{max}}',
  /** Type hint of a params form field: text */
  'vision.params-form.type.string': 'tekst',
  /** Accessible label of the info icon by the unused params heading, about where types come from */
  'vision.params-form.types-details': 'Over de parametertypen',
  /** Heading of the params the query does not use, listed in the params form */
  'vision.params-form.unused': 'Niet gebruikt door de query',
  /** Before the expressions that use a param, in the params form */
  'vision.params-form.used-in': 'Gebruikt in',
  /** Accessible label of the `…` menu next to the params view tabs */
  'vision.params.actions': 'Parameteracties',
  /** Accessible label of the button next to the params view tabs that copies the params */
  'vision.params.copy': 'Parameters kopiëren',
  /** Accessible name of the params JSON editor */
  'vision.params.editor': 'Queryparameters, JSON',
  /** Menu item in the params `…` menu exporting TypeScript types for the params */
  'vision.params.export-typescript': 'TypeScript exporteren…',
  /** Tooltip of the params export menu items when the query uses no params */
  'vision.params.export-unavailable':
    'De query gebruikt geen parameters waarvoor types kunnen worden geëxporteerd',
  /** Menu item in the params `…` menu exporting a Zod schema for the params */
  'vision.params.export-zod': 'Zod exporteren…',
  /** Note at the top of the dialog exporting types for the params */
  'vision.params.export.source':
    'Afgeleid uit hoe de query elke parameter gebruikt, op basis van het workspaceschema, op dezelfde manier als het parameterformulier ze typeert.',
  /** Shown in the params export dialog when the workspace schema could not be read */
  'vision.params.export.source-no-schema':
    'Afgeleid uit hoe de query elke parameter gebruikt. Het workspaceschema kon niet worden gelezen, dus parameters die met velden worden vergeleken, zijn alleen getypeerd voor zover de query dat aangeeft.',
  /** Caution in the params export dialog when the query does not parse */
  'vision.params.export.syntax-error':
    'De query kan niet worden geparsed, dus de parameters worden als unknown getypeerd totdat dat wel lukt.',
  /** Title of the dialog exporting TypeScript types for the params */
  'vision.params.export.title-typescript': 'Parameters exporteren als TypeScript',
  /** Title of the dialog exporting a Zod schema for the params */
  'vision.params.export.title-zod': 'Parameters exporteren als Zod',
  /** Accessible label of the button next to the params view menu that reformats the params JSON */
  'vision.params.format': 'Parameters formatteren',
  /** Accessible label of the params view dropdown, with the view it shows such as JSON */
  'vision.params.view.button': 'Parameters bewerken als: {{view}}',
  /** Menu item editing the params as a form inferred from the query */
  'vision.params.view.form': 'Formulier',
  /** Menu item editing the params as JSON */
  'vision.params.view.json': 'JSON',
  /** Accessible label of the menu switching how the params are edited */
  'vision.params.view.label': 'Parameters bewerken als',
  /** Toast shown after a query URL was pasted and loaded into the tab */
  'vision.paste.parsed': 'Query geladen vanuit geplakte URL',
  /** Toast shown after a curl command for a query was pasted and loaded into the tab */
  'vision.paste.parsed-curl': 'Query geladen vanuit geplakt cURL-commando',
  /** Toast shown when a pasted URL used a content variant the tab does not send */
  'vision.paste.unavailable-variant':
    'De geplakte URL gebruikte de variant "{{variant}}"; selecteer deze in de navigatiebalk om de query ermee uit te voeren.',
  /** Toast shown when the dataset of a pasted URL is not available here */
  'vision.paste.unknown-dataset':
    'De dataset "{{dataset}}" in de geplakte URL is hier niet beschikbaar; de huidige blijft behouden.',
  /** Toast shown when the perspective of a pasted URL cannot be used */
  'vision.paste.unsupported-perspective':
    'De perspective in de geplakte URL wordt hier niet ondersteund, de huidige blijft behouden.',
  /** Toast shown when a pasted URL used a content variant, but this workspace has variants switched off */
  'vision.paste.variants-disabled':
    'De geplakte URL gebruikte de variant "{{variant}}"; in deze workspace zijn varianten uitgeschakeld, dus de query wordt zonder variant uitgevoerd.',
  /** Accessible label for the query actions menu */
  'vision.query.actions': 'Query-acties',
  /** Tooltip when automatic refetching is not available for the API version */
  'vision.query.auto-refetch.unsupported':
    'Automatisch opnieuw ophalen vereist API-versie v2021-03-25 of hoger.',
  /** Accessible label of the button in the query editor's corner that copies the query */
  'vision.query.copy': 'Query kopiëren',
  /** Accessible name of the query editor */
  'vision.query.editor': 'GROQ-query',
  /** Menu item opening the export query dialog */
  'vision.query.export': 'Query exporteren…',
  /** Accessible label of the button in the query editor's corner that reformats the query */
  'vision.query.format': 'Query formatteren',
  /** Toast shown when the query could not be reformatted */
  'vision.query.prettify.failed': 'Kan de query niet formatteren',
  /** The Fetch button while a fetch is running, stopping it; paired with Stop live */
  'vision.query.stop': 'Stoppen',
  /** Tooltip and accessible label of the Stop button, which stops the running fetch only */
  'vision.query.stop.description': 'Ophalen stoppen',
  /**
   * Button next to Fetch in the classic tool that switches to the redesigned one
   * @deprecated no longer in use
   */
  'vision.redesign.try': 'Probeer het nieuwe ontwerp',
  /**
   * Tooltip of the button next to Fetch in the classic tool that switches to the redesign
   * @deprecated no longer in use
   */
  'vision.redesign.try.description':
    'Schakel over naar de opnieuw ontworpen Vision, in bèta. Je kunt op elk moment terugschakelen via de zijbalk.',
  /** Empty state of the response panel before anything was fetched */
  'vision.response.empty': 'Nog niets opgehaald',
  /** Label for the payload size in the response tab */
  'vision.response.payload-size': 'Grootte van de payload',
  /** Label for the sync tags in the response tab */
  'vision.response.sync-tags': 'Sync-tags',
  /** Shown when the response carried no sync tags */
  'vision.response.sync-tags.none': 'Geen sync-tags in het antwoord',
  /** Tooltip of a sync tag that stands for the whole of another dataset, read through a cross-dataset reference */
  'vision.response.sync-tags.other-dataset':
    'Deze tag dekt de hele dataset “{{dataset}}”, gelezen via een cross-dataset reference. Met Sanity Live of live fetch leidt elke wijziging in die dataset tot een nieuwe fetch.',
  /** Under the sync tags when some of them stand for nothing the lookup could find */
  'vision.response.sync-tags.partly-resolved': undefined, // '{{count}} of {{total}} sync tags could not be resolved and are shown as they came.'
  /** Under the sync tags when looking up what they stand for failed */
  'vision.response.sync-tags.resolve-failed': 'Kan de sync-tags niet herleiden: {{message}}',
  /** Under the sync tags while the lookup of what they stand for is running */
  'vision.response.sync-tags.resolving': 'Sync-tags herleiden…',
  /** Tooltip of the Sync tags label while it shows what the tags stand for */
  'vision.response.sync-tags.show-raw': 'Toon de sync-tags zoals ontvangen',
  /** Tooltip of the Sync tags label while it shows the tags as they came */
  'vision.response.sync-tags.show-resolved': 'Toon waar de sync-tags voor staan',
  /** Tooltip of a sync tag the lookup could not resolve */
  'vision.response.sync-tags.unresolved':
    'Niet herleid: geen type, slug, document of dataset die de query vergelijkt of leest, antwoordde met deze tag binnen de {{budget}} pogingen van de opzoeking.',
  /** Tooltip of the sync tag that stands for the whole dataset, the `*` or `ALL` tag */
  'vision.response.sync-tags.wildcard':
    'Deze tag dekt de hele dataset. Met Sanity Live of live fetch leidt elke wijziging in de dataset tot een nieuwe fetch.',
  /** Under the query URL when the request went out as a POST body rather than that URL */
  'vision.response.url.sent-as-post':
    'Verzonden als POST-body: de query en params zijn te lang voor een URL, dus @sanity/client heeft ze als JSON verzonden. Als je deze URL in Vision plakt, wordt de query nog steeds geladen.',
  /** Toast shown after the whole result was copied from the result tree or graph */
  'vision.result.copied': 'Resultaat gekopieerd naar klembord',
  /** Toast shown after a value in the result was copied, with its path such as [0].author.name */
  'vision.result.copied-value': '{{path}} gekopieerd',
  /**
   * Button in the result's action bar copying the result as JSON
   * @deprecated no longer in use
   */
  'vision.result.copy': 'Resultaat kopiëren',
  /** Button next to each property in the result tree, copying its value */
  'vision.result.copy-value': 'Waarde kopiëren',
  /** Toast confirming the document list copied a document's ID */
  'vision.result.documents.copied-id': '{{id}} gekopieerd',
  /** Button on a row of the document list copying the document's ID */
  'vision.result.documents.copy-id': 'ID kopiëren',
  /** Empty state of a document list whose result lists no documents */
  'vision.result.documents.empty': 'Het resultaat bevat geen documenten',
  /** Button in the document list that has Agent Actions change the query for the list to show it */
  'vision.result.documents.fit': 'Query bijwerken met AI',
  /** Shown beside the button over a list whose rows lack attributes the list shows, which it names */
  'vision.result.documents.fit.description':
    'Deze rijen hebben geen {{fields}}. Agent Actions kan ze aan de query toevoegen, waarbij het filter en de opmerkingen behouden blijven; elke poging kost één AI-credit.',
  /** Shown under the expected shape when the result is not a document list */
  'vision.result.documents.fit.description-invalid':
    'Agent Actions kan de query aanpassen om documenten weer te geven, waarbij het filter en de opmerkingen behouden blijven; elke poging kost één AI-credit.',
  /** Shown when the query could not be changed for the document list, above the reason */
  'vision.result.documents.fit.failed': 'De query kon niet worden bijgewerkt',
  /** Shown while the first attempt at the query for the document list is written */
  'vision.result.documents.fit.progress': 'De query voor de lijst wordt bijgewerkt…',
  /** Shown when some items of the result have no _id, with how many and how many items there are */
  'vision.result.documents.invalid.missing-id': undefined, // '{{count}} of {{total}} items have no _id, so Documents cannot list them. _id is required. _type, title, subtitle and media are optional. Expected shape:'
  /** Shown when the result is not an array, so Documents cannot list it */
  'vision.result.documents.invalid.not-array':
    'Dit resultaat is geen array, dus Documents kan het niet weergeven. _id is vereist. _type, title, subtitle en media zijn optioneel. Verwachte structuur:',
  /** Button on a row of the document list opening the document in a new browser tab */
  'vision.result.documents.open-new-tab': 'Openen in nieuw tabblad',
  /** Tooltip and accessible label of the button after an `_id` or `_ref` in the result tree, opening that document */
  'vision.result.edit-document': 'Document bewerken',
  /** Accessible name of the read-only editor showing the result as JSON */
  'vision.result.editor': 'Resultaat, JSON',
  /** Empty state of the result view */
  'vision.result.empty': 'Voer de query uit om het resultaat hier te zien',
  /** Menu item saving the result as a CSV file */
  'vision.result.export-csv': 'Opslaan als CSV…',
  /** Menu item saving the result as a JSON file */
  'vision.result.export-json': 'Opslaan als JSON…',
  /** Menu item opening the TypeScript export dialog */
  'vision.result.export-typescript': 'TypeScript exporteren…',
  /** Menu item opening the Zod export dialog */
  'vision.result.export-zod': 'Zod exporteren…',
  /** Button on a graph node hiding the objects and arrays it holds */
  'vision.result.graph.collapse': 'Verberg wat het bevat',
  /** Button on a collapsed graph node showing the objects and arrays it holds again */
  'vision.result.graph.expand': undefined, // 'Show the {{count}} objects and arrays it holds'
  /** Button fitting the whole graph in view */
  'vision.result.graph.fit': 'Passend maken',
  /** Accessible label of the graph, saying how to move around in it */
  'vision.result.graph.label':
    'Resultaatgrafiek: sleep om te verplaatsen, scroll om te zoomen; met focus verplaatsen de pijltoetsen, zoomen + en - en past 0 de weergave aan',
  /** Ends the note on a graph that leaves part of this result out */
  'vision.result.graph.left-out-hint': 'De boom- en JSON-weergave tonen alles.',
  /** The last row of a graph node with more entries than it lists */
  'vision.result.graph.more': undefined, // '… {{count}} more'
  /** Note on a graph of a result with more objects and arrays than it draws */
  'vision.result.graph.node-limit':
    'Alleen de eerste {{nodes}} objecten en arrays worden getekend.',
  /**
   * Note on a graph whose objects or arrays have more entries than it lists; the nodes are the
   * ones in this result, each with its number of entries
   */
  'vision.result.graph.partial':
    'Alleen de eerste {{rows}} items worden weergegeven voor {{nodes}}.',
  /** After the objects and arrays the note names, how many more list only their first entries */
  'vision.result.graph.partial.more': undefined, // 'and {{count}} more'
  /** An object or array in the note, with how many entries it has (always more than listed) */
  'vision.result.graph.partial.node': '{{name}} ({{entries}} items)',
  /** Title of the graph node of the result itself */
  'vision.result.graph.root': 'resultaat',
  /** Button zooming into the graph */
  'vision.result.graph.zoom-in': 'Inzoomen',
  /** Button zooming out of the graph */
  'vision.result.graph.zoom-out': 'Uitzoomen',
  /** Tooltip and accessible label of the result header's menu of export and save options */
  'vision.result.more-actions': 'Meer acties',
  /** Accessible label of the result view dropdown, with the view it shows such as JSON */
  'vision.result.view.button': 'Resultaatweergave: {{view}}',
  /** View listing a result shaped `*[]{_id, _type, title?, subtitle?, media?}` as document previews */
  'vision.result.view.documents': 'Documenten',
  /** View showing the result as a graph of its objects and arrays */
  'vision.result.view.graph': 'Grafiek',
  /** View showing the result as indented JSON text, to select and copy from */
  'vision.result.view.json': 'JSON',
  /** Accessible label of the menu that switches how the result shows */
  'vision.result.view.label': 'Resultaatweergave',
  /** View showing the result as a tree to browse */
  'vision.result.view.tree': 'Boom',
  /** Empty state of the Shared tabs and Restore tabs drawers when the search matches nothing */
  'vision.saved.empty-search': 'Geen tabbladen komen overeen met je zoekopdracht',
  /** Toast shown when a shared link names an API version that does not exist */
  'vision.saved.link-invalid-api-version':
    'Deze gedeelde link kon niet worden geopend: "{{apiVersion}}" is geen geldige API-versie.',
  /** Toast shown when a shared link has a parameter whose value is not valid JSON */
  'vision.saved.link-invalid-params':
    'Deze gedeelde link kon niet worden geopend: de waarde van de parameter "{{param}}" is geen geldige JSON.',
  /** Toast shown when a shared link carries no query */
  'vision.saved.link-missing-query':
    'Deze gedeelde link kon niet worden geopend: er is geen query.',
  /** Toast shown when a shared link is not the URL of a Content Lake query */
  'vision.saved.link-not-a-query-url':
    'Deze gedeelde link kon niet worden geopend: het is niet de URL van een query.',
  /** Menu item loading a shared tab into the active tab */
  'vision.saved.load-in-current-tab': 'Laden in huidig tabblad',
  /** Menu item opening a shared tab in a new tab */
  'vision.saved.open-in-new-tab': 'Openen in nieuw tabblad',
  /** Toast shown when saved queries were opened as tabs, which happens once in each browser */
  'vision.saved.opened-as-tabs': undefined, // 'Saved queries opened as tabs: {{count}}'
  /** Menu item renaming a shared tab */
  'vision.saved.rename': 'Hernoemen',
  /** Toast shown when an opened shared tab used a content variant the tab does not send */
  'vision.saved.unavailable-variant':
    'Dit gedeelde tabblad gebruikte de variant "{{variant}}"; selecteer deze in de navigatiebalk om de query ermee uit te voeren.',
  /** Toast shown when an opened shared tab names a dataset that is not available here */
  'vision.saved.unknown-dataset':
    'De dataset "{{dataset}}" van dit gedeelde tabblad is hier niet beschikbaar; de huidige blijft behouden.',
  /** Toast shown when an opened shared tab used a content variant, but this workspace has variants switched off */
  'vision.saved.variants-disabled':
    'Dit gedeelde tabblad gebruikte de variant "{{variant}}"; in deze workspace zijn varianten uitgeschakeld, dus de query wordt zonder uitgevoerd.',
  /** Completion detail of a document type name without a title, in `_type == "…"` */
  'vision.schema.editor.document-type': 'Documenttype',
  /** Under a field's type in its completion info and hover: the schema types that declare it */
  'vision.schema.editor.field-of': 'Veld van {{types}}',
  /** Link at the end of an operator's hover documentation in the query editor */
  'vision.schema.editor.operator-reference': 'Naslag voor GROQ-operators',
  /** Under a param's type in its hover, when the params give it no value yet */
  'vision.schema.editor.param-not-set':
    'Nog geen waarde in de params; verwacht op basis van hoe de query het gebruikt',
  /** Under a param's type in its hover: the type is its value in the params */
  'vision.schema.editor.param-value': 'De waarde in de params',
  /** Completion detail of the fields every document or reference has (`_id`, `_ref`) */
  'vision.schema.editor.system-field': 'Systeemveld',
  /** Explains the settings that switch Vision's AI features off */
  'vision.settings.ai.description':
    'Deze functies schrijven met Sanity Agent Actions en gebruiken de AI-tegoeden van je organisatie. Schakel de functies uit die je niet wilt; de keuze wordt in deze browser opgeslagen.',
  /** Switch in the settings for editing queries with Agent Actions */
  'vision.settings.ai.edit-query': 'Queries bewerken',
  /** Description of the switch for editing queries with Agent Actions */
  'vision.settings.ai.edit-query.description':
    'Met Bewerken wordt de query aangepast zoals je beschrijft.',
  /** Switch in the settings that turns every AI feature on or off */
  'vision.settings.ai.enabled': 'AI-functies gebruiken',
  /** Switch in the settings for explaining queries with Agent Actions */
  'vision.settings.ai.explain-query': 'Queries uitleggen',
  /** Description of the switch for explaining queries with Agent Actions */
  'vision.settings.ai.explain-query.description':
    'Leg dit uit in het paneel Uitleggen. Het queryplan blijft beschikbaar.',
  /** Switch in the settings for fixing lint problems with Agent Actions */
  'vision.settings.ai.fix-lint': 'Lintproblemen oplossen',
  /** Description of the switch for fixing lint problems with Agent Actions */
  'vision.settings.ai.fix-lint.description':
    'Met Oplossen met AI in het Lint-paneel worden de problemen opgelost die de linter heeft gevonden.',
  /** Switch in the settings for generating mutations with Agent Actions */
  'vision.settings.ai.generate-mutations': 'Mutaties genereren',
  /** Description of the switch for generating mutations with Agent Actions */
  'vision.settings.ai.generate-mutations.description':
    'Met Genereren in het paneel Muteren worden mutaties geschreven op basis van een beschrijving.',
  /** Switch in the settings for generating queries with Agent Actions */
  'vision.settings.ai.generate-query': 'Queries genereren',
  /** Description of the switch for generating queries with Agent Actions */
  'vision.settings.ai.generate-query.description':
    'Met Genereren wordt de query geschreven op basis van een beschrijving.',
  /** Title of the settings that switch Vision's AI features off */
  'vision.settings.ai.title': 'AI-functies',
  /** Button in the settings dialog that clears the stored state */
  'vision.settings.clear-storage': 'Opslag wissen',
  /** Confirmation button for clearing the storage */
  'vision.settings.clear-storage.confirm': 'Ja, opslag wissen',
  /** Explanation of what clearing the storage does */
  'vision.settings.clear-storage.description':
    'Verwijdert de functiebibliotheek en de gesloten tabbladen, en zet de open tabbladen en deze standaardwaarden in deze browser terug. Gedeelde tabbladen blijven behouden.',
  /** Toast shown after the storage was cleared */
  'vision.settings.clear-storage.success': 'Opslag gewist',
  /** Explanation at the top of the settings dialog */
  'vision.settings.description':
    'Standaardwaarden voor nieuwe tabbladen. Open tabbladen behouden hun eigen opties.',
  /** Switch in the settings that reformats a prettified query when the query editor is resized */
  'vision.settings.editor.auto-format-on-resize': 'GROQ automatisch opmaken bij formaatwijziging',
  /** Description of the switch that reformats a prettified query when the query editor is resized */
  'vision.settings.editor.auto-format-on-resize.description':
    'Als de query-editor breder of smaller wordt, wordt een query die met Prettify is opgemaakt opnieuw opgemaakt voor de nieuwe breedte. Queries die je zelf hebt opgemaakt blijven ongewijzigd.',
  /** Title of the settings section about the query editor */
  'vision.settings.editor.title': 'Query-editor',
  /** Explains the settings that pick the snippets of the Export query dialog and their order */
  'vision.settings.export-snippets.description':
    'De snippets die het dialoogvenster Query exporteren aanbiedt, als tabbladen in deze volgorde. Schakel de snippets uit die u niet gebruikt; de keuze wordt in deze browser opgeslagen.',
  /** Accessible label of the button that moves an export snippet one tab later */
  'vision.settings.export-snippets.move-down': '{{snippet}} omlaag verplaatsen',
  /** Accessible label of the button that moves an export snippet one tab earlier */
  'vision.settings.export-snippets.move-up': '{{snippet}} omhoog verplaatsen',
  /** Button that shows every export snippet again, in the default order */
  'vision.settings.export-snippets.reset': 'Standaardwaarden herstellen',
  /** Title of the settings that pick the snippets of the Export query dialog */
  'vision.settings.export-snippets.title': 'Snippets exporteren',
  /** Explains the setting listing the fields left out of History diffs */
  'vision.settings.history-diff.description':
    'Eén veldpad per regel. Een pad komt op elke diepte van een resultaat overeen, dus _rev verbergt de revisie van elk document daarin. Elke diff kan ze nog steeds tonen.',
  /** Button restoring the default fields left out of History diffs */
  'vision.settings.history-diff.reset': 'Standaardwaarden herstellen',
  /** Label of the setting listing the fields left out of History diffs */
  'vision.settings.history-diff.title': 'Velden verborgen in History-diffs',
  /** Switch in the settings that lets the Sync tags row show what each tag stands for */
  'vision.settings.response.resolve-sync-tags': 'Sync-tags omzetten',
  /** Description of the switch that lets the Sync tags row show what each tag stands for */
  'vision.settings.response.resolve-sync-tags.description':
    'Toon de documenten waar elke sync-tag in het Response-paneel voor staat: elk document, een type, een id of een slug. Klik op Sync-tags om naar de tags te schakelen zoals ze binnenkwamen. Voor het vinden van de documenten worden enkele extra queries verstuurd naar de dataset waar de respons vandaan kwam.',
  /** Title of the settings section about the Response panel */
  'vision.settings.response.title': 'Response-paneel',
  /** Switch in the settings that turns the Content Source Map features on */
  'vision.settings.source-map.enabled': 'Content Source Map-functies',
  /** Description of the switch in the settings that turns the Content Source Map features on */
  'vision.settings.source-map.enabled.description':
    'Toont de optie "Include content source map" en het tabblad Content Source Map. Als dit uit staat, vragen queries en Export query-snippets nooit om een source map.',
  /** Label of the setting picking the `resultSourceMap` value queries send */
  'vision.settings.source-map.format': 'Source map-indeling',
  /** Option of the content source map format setting: `resultSourceMap: true` */
  'vision.settings.source-map.format.default': 'Standaard (true)',
  /** Description of the setting picking the `resultSourceMap` value queries send */
  'vision.settings.source-map.format.description':
    'De resultSourceMap-waarde die wordt verstuurd wanneer een query om een source map vraagt: met "Include content source map" aan, vanuit Fetch source map en in de Export query-snippets.',
  /** Option of the content source map format setting: `resultSourceMap: 'withKeyArraySelector'` */
  'vision.settings.source-map.format.with-key-array-selector':
    'Array-items op _key (withKeyArraySelector)',
  /** Title of the settings section about Content Source Maps */
  'vision.settings.source-map.title': 'Content Source Map',
  /** Title of the settings dialog */
  'vision.settings.title': 'Instellingen',
  /** Empty state of the shared tabs panel */
  'vision.shared.empty':
    'Nog geen gedeelde tabbladen. Om er een te delen met iedereen die deze dataset gebruikt, gebruikt u Tabblad delen in het menu Meer acties boven de query.',
  /** Shortcut description: close dialogs and menus */
  'vision.shortcuts.close': "Dialoogvensters en menu's sluiten",
  /** Shortcut description: close the query tab that is showing */
  'vision.shortcuts.close-tab': 'Huidig tabblad sluiten',
  /** Shortcut that lists the functions matching the name being typed in the query editor */
  'vision.shortcuts.complete': 'Een functienaam aanvullen',
  /** Shortcut description: copy the query, or the params while they have focus */
  'vision.shortcuts.copy-query': 'De query kopiëren, of de params als die focus hebben',
  /** Shortcut that turns the selected projection, or the one around the cursor, into a custom function */
  'vision.shortcuts.extract-function': 'Pak de projectie bij de cursor uit naar een functie',
  /** Shortcut description: run the query */
  'vision.shortcuts.fetch': 'De query ophalen',
  /**
   * Note under the editor shortcuts in the keyboard shortcuts dialog. Tab indents inside the code
   * editors, so the keyboard needs another way out of them
   */
  'vision.shortcuts.leave-editor':
    'Tab springt in binnen een editor. Om er met het toetsenbord uit te gaan, druk je op Esc en daarna binnen twee seconden op Tab of Shift+Tab.',
  /** Shortcut description: open a new query tab */
  'vision.shortcuts.new-tab': 'Een nieuw tabblad openen',
  /** Shortcut description: move the cursor to the next lint finding in the query editor */
  'vision.shortcuts.next-finding': 'Naar de volgende lintmelding springen',
  /** Shortcut description: show the query tab after the current one, the first after the last */
  'vision.shortcuts.next-tab': 'Naar het volgende tabblad gaan',
  /** Shortcut description: reformat the query, or the params JSON while it has focus */
  'vision.shortcuts.prettify': 'De query formatteren, of de params-JSON zolang die focus heeft',
  /** Shortcut description: show the query tab before the current one, the last before the first */
  'vision.shortcuts.previous-tab': 'Naar het vorige tabblad gaan',
  /**
   * Note under the tab shortcuts in the keyboard shortcuts dialog. Browsers keep VS Code's keys
   * for their own tabs, except in an app window, which has none; `keys` lists them, eg "⌘+N, ⌘+W"
   */
  'vision.shortcuts.tabs-app-window':
    'De eigen toetsen van VS Code voor tabbladen werken ook in een geïnstalleerd app-venster: {{keys}}',
  /** Title of the keyboard shortcuts dialog */
  'vision.shortcuts.title': 'Sneltoetsen',
  /** Sidebar item and drawer title for the tabs closed in the last 30 days, which can be reopened */
  'vision.sidebar.closed-tabs': 'Tabbladen herstellen',
  /** Sidebar toggle: show icons only */
  'vision.sidebar.collapse': 'Zijbalk inklappen',
  /** Sidebar toggle: show labels next to the icons */
  'vision.sidebar.expand': 'Zijbalk uitklappen',
  /** Accessible label for the sidebar navigation */
  'vision.sidebar.label': 'Vision-zijbalk',
  /** Sidebar item opening the settings dialog */
  'vision.sidebar.settings': 'Instellingen',
  /** Sidebar item and drawer title for shared tabs, the tabs stored as shared queries */
  'vision.sidebar.shared-queries': 'Gedeelde tabbladen',
  /** Sidebar item opening the keyboard shortcuts dialog */
  'vision.sidebar.shortcuts': 'Sneltoetsen',
  /** Accessible name of the read-only editor showing the content source map as JSON */
  'vision.source-map.editor': 'Content source map, JSON',
  /** Empty state of the content source map panel */
  'vision.source-map.empty': 'Dit antwoord heeft geen content source map.',
  /** Empty state of the content source map panel after "Fetch source map" came back without one */
  'vision.source-map.empty-after-fetch': 'De query kwam terug zonder content source map.',
  /** Button in the content source map panel that runs the query once with a source map */
  'vision.source-map.fetch': 'Source map ophalen',
  /** Explains the "Fetch source map" button */
  'vision.source-map.fetch.description':
    'Voert de query eenmalig uit met een source map, alleen voor dit tabblad. Het resultaat en je opties blijven ongewijzigd.',
  /** Shown when "Fetch source map" failed; `message` is the error */
  'vision.source-map.fetch.error': 'Kon de source map niet ophalen: {{message}}',
  /** Explains the "Include content source map" option, next to the button that shows it */
  'vision.source-map.include-hint':
    'Wil je bij elke fetch een source map ontvangen, schakel dan "Include content source map" in bij Opties. De Export query-snippets vragen er dan ook om.',
  /** Beside the content source map's view menu, when the map came from "Fetch source map" */
  'vision.source-map.one-off': 'Eenmalig opgehaald, tot de volgende fetch',
  /** Button in the content source map panel that opens Options on "Include content source map" */
  'vision.source-map.show-option': 'Optie tonen',
  /** Accessible label of the divider between the result and the response details panel */
  'vision.split.bottom-panel':
    'Formaat van het paneel met responsdetails wijzigen: sleep of gebruik de pijltjestoetsen; Home en End gaan naar de grenzen, Enter zet terug',
  /** Accessible label of the divider between the query editor and the params */
  'vision.split.query-params':
    'Formaat van de query en params wijzigen: sleep of gebruik de pijltjestoetsen; Home en End gaan naar de grenzen, Enter zet terug',
  /** Accessible label of the divider between the query editor and the request details panel */
  'vision.split.request-bottom-panel':
    'Formaat van het paneel met verzoekdetails wijzigen: sleep of gebruik de pijltjestoetsen; Home en End gaan naar de grenzen, Enter zet terug',
  /** Accessible label of the divider between the request and response panes */
  'vision.split.request-response':
    'Formaat van de verzoek- en responspanelen wijzigen: sleep of gebruik de pijltjestoetsen; Home en End gaan naar de grenzen, Enter zet terug',
  /** Toast shown when the tab being shared is the same query as one already shared */
  'vision.tabs.already-shared': 'Dit tabblad is al gedeeld',
  /** Accessible label for the button closing a query tab */
  'vision.tabs.close-tab': 'Tabblad sluiten',
  /** Accessible label for the list of query tabs */
  'vision.tabs.label': 'Querytabbladen',
  /** Accessible label for the button opening a new query tab */
  'vision.tabs.new-tab': 'Nieuw tabblad',
  /**
   * Menu item sharing a tab with everyone using the dataset, or sharing a shared tab again after
   * it changed, and the title of the dialog confirming a first share
   */
  'vision.tabs.share': 'Tabblad delen',
  /** Toast shown when sharing a tab failed */
  'vision.tabs.share-failed': 'Kon het tabblad niet delen',
  /** Toast shown when a tab was shared */
  'vision.tabs.share-success': 'Tabblad gedeeld',
  /** Toast shown when a shared tab was shared again, replacing what was shared */
  'vision.tabs.share-update-success': 'Gedeeld tabblad bijgewerkt',
  /** Accessible label of the icon marking a tab the user shared */
  'vision.tabs.shared': 'Gedeeld tabblad',
  /** Toast shown when edits to a shared tab could not be saved, so they are undone */
  'vision.tabs.sync-failed': 'Kon je wijzigingen in het gedeelde tabblad niet opslaan',
  /** Placeholder of the input renaming a tab */
  'vision.tabs.title-placeholder': 'Titel van tabblad',
  /** Menu item that stops sharing a tab: the tab stays open, only for the user who shared it */
  'vision.tabs.unshare': 'Delen van tabblad stoppen',
  /** Toast shown when unsharing a tab failed */
  'vision.tabs.unshare-failed': 'Kon het delen van het tabblad niet stoppen',
  /** Toast shown when a tab was unshared */
  'vision.tabs.unshare-success': 'Tabblad niet meer gedeeld',
  /** Title of a tab whose query is still empty */
  'vision.tabs.untitled': 'Naamloze query',
  /** Title the browser shows for the WebMCP tool that lints a query */
  'vision.webmcp.check-query': 'Een GROQ-query controleren in Vision',
  /** Title the browser shows for the WebMCP tool that describes the workspace schema */
  'vision.webmcp.describe-schema': 'Het schema beschrijven in Vision',
  /** Title the browser shows for the WebMCP tool that returns a query plan */
  'vision.webmcp.explain-query': 'Een GROQ-query uitleggen in Vision',
  /** Title the browser shows for the WebMCP tool that reads the active Vision tab */
  'vision.webmcp.get-state': 'Het geopende Vision-tabblad lezen',
  /** Title the browser shows for the WebMCP tool that opens a query in a new tab */
  'vision.webmcp.open-query': 'Een GROQ-query openen in Vision',
  /** Title the browser shows for the WebMCP tool that runs mutations as a dry run */
  'vision.webmcp.preview-mutations': 'Voorvertoning van mutaties in Vision',
  /** Title the browser shows for the WebMCP tool that runs a query */
  'vision.webmcp.run-query': 'Een GROQ-query uitvoeren in Vision',
})
