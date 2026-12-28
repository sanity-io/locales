import {removeUndefinedLocaleResources} from 'sanity'

export default removeUndefinedLocaleResources({
  /** Label for action "Copy to clipboard", tied to the "Query URL" field. Also used for accessibility purposes on button */
  'action.copy-url-to-clipboard': 'Kopiraj u međuspremnik',
  /**
   * Label for deleting a query
   * @deprecated no longer in use
   */
  'action.delete': 'Izbriši',
  /**
   * Label for editing a query's title
   * @deprecated no longer in use
   */
  'action.edit-title': 'Uredi naslov',
  /**
   * Label for stopping an ongoing listen operation
   * @deprecated no longer in use
   */
  'action.listen-cancel': 'Zaustavi',
  /**
   * Label for setting up a listener
   * @deprecated no longer in use
   */
  'action.listen-execute': 'Slušaj',
  /**
   * Label for query loading table
   * @deprecated no longer in use
   */
  'action.load-queries': 'Učitaj upite',
  /**
   * Label for loading a query
   * @deprecated no longer in use
   */
  'action.load-query': 'Učitaj upit',
  /** Label for cancelling an ongoing query */
  'action.query-cancel': 'Otkaži',
  /** Label for executing the query, eg doing a fetch */
  'action.query-execute': 'Dohvati',
  /**
   * Label for saving a query
   * @deprecated no longer in use
   */
  'action.save-personal-copy': 'Spremi osobnu kopiju',
  /**
   * Label for saving a personal query
   * @deprecated no longer in use
   */
  'action.save-personal-query': 'Spremi kao osobni',
  /**
   * Label for saving a query
   * @deprecated no longer in use
   */
  'action.save-query': 'Spremi upit',
  /**
   * Label for saving a shared query
   * @deprecated no longer in use
   */
  'action.save-shared-query': 'Spremi kao dijeljeni',
  /**
   * Label for unsharing a query
   * @deprecated no longer in use
   */
  'action.unshare': 'Prekini dijeljenje',
  /**
   * Label for updating a query
   * @deprecated no longer in use
   */
  'action.update': 'Ažuriraj',

  /**
   * Label for actions user can take
   * @deprecated no longer in use
   */
  'label.actions': 'Akcije',
  /**
   * Label for all saved queries
   * @deprecated no longer in use
   */
  'label.all': 'Sve',
  /**
   * Label for saved queries that have been edited
   * @deprecated no longer in use
   */
  'label.edited': 'Uređeno',
  /**
   * Some features has a "New" label indicating that the feature was recently introduced.
   * This defines what the text of that label is. Keep it short and sweet.
   * @deprecated no longer in use
   */
  'label.new': 'Novo',
  /**
   * Label for query type "personal"
   * @deprecated no longer in use
   */
  'label.personal': 'Osobno',
  /**
   * Label for savedAt date
   * @deprecated no longer in use
   */
  'label.saved-at': 'Spremljeno u',
  /**
   * Saved queries
   * @deprecated no longer in use
   */
  'label.saved-queries': 'Spremljeni upiti',
  /** Search queries */
  'label.search-queries': 'Pretraži upite',
  /** Share query */
  'label.share': 'Podijeli',
  /**
   * Label for query type "shared"
   * @deprecated no longer in use
   */
  'label.shared': 'Dijeljeno',
  /**
   * Label for saved query type "team"
   * @deprecated no longer in use
   */
  'label.team': 'Tim',
  /** Label for untitled query fallback */
  'label.untitled-query': 'Bez naslova',

  /** Error message for when the "Params" input are not a valid json */
  'params.error.params-invalid-json': 'Parametri nisu valjani JSON',
  /** Label for "Params" (parameters) editor/input */
  'params.label': 'Parametri',

  /** Label for 'Column' indicator when there is an error within the query */
  'query.error.column': 'Stupac',
  /** Label for 'Line' indicator when there is an error within the query */
  'query.error.line': 'Linija',
  /** Extra explanation when a 400 is returned for a release perspective on an old API version */
  'query.error.unsupported-release-perspective':
    'Ova verzija API-ja ne podržava složene perspektive. Koristite {{apiVersion}} ili noviju verziju.',
  /** Extra explanation when a 400 is returned for a variant on an incompatible API version */
  'query.error.unsupported-variant':
    'Ova verzija API-ja ne podržava varijante sadržaja. Koristite eksperimentalnu verziju API-ja ({{apiVersion}}).',
  /** Label for "Query" editor/input */
  'query.label': 'Upit',
  /** Label for the "Query URL" field, shown after executing a query, and allows for copying */
  'query.url': 'URL upita',

  /** Label for "End to End time" information of the fetched query */
  'result.end-to-end-time-label': '"End to End" vrijeme',
  /** Label for "Execution time" information of the fetched query */
  'result.execution-time-label': 'Vrijeme izvršenja',
  /** Label for "Result" explorer/view */
  'result.label': 'Rezultat',
  /** Tooltip text shown when the query result is not encodable as CSV */
  'result.save-result-as-csv.not-csv-encodable': 'Rezultat se ne može kodirati kao CSV',
  /**
   * Label for "Save result as" result action
   * @deprecated no longer in use
   */
  'result.save-result-as-format': 'Spremi rezultat kao <SaveResultButtons/>',
  /**
   * "Not applicable" message for when there is no Execution time or End to End time information
   * available for the query (eg when the query has not been executed, or errored)
   */
  'result.timing-not-applicable': 'n/a',

  /**
   * Query already saved error label
   * @deprecated no longer in use
   */
  'save-query.already-saved': 'Upit je već spremljen',
  /** Save error label */
  'save-query.error': 'Greška pri spremanju upita',
  /**
   * Save personal copy success label
   * @deprecated no longer in use
   */
  'save-query.personal-copy-success': 'Osobna kopija spremljena',
  /** Warning displayed before sharing a query */
  'save-query.share-warning':
    'Dijeljeni upiti pohranjuju se kao dokumenti u vašem dataset-u i računaju se u kvotu dokumenata.',
  /**
   * Save shared query success label
   * @deprecated no longer in use
   */
  'save-query.shared-success': 'Dijeljeni upit spremljen',
  /**
   * Save success label
   * @deprecated no longer in use
   */
  'save-query.success': 'Upit spremljen',
  /**
   * Save unshared query success label
   * @deprecated no longer in use
   */
  'save-query.unshared-success': 'Upit premješten u osobne',

  /** Label for the "API version" dropdown in settings */
  'settings.api-version-label': 'Verzija API-ja',
  /** Tooltip shown when the API version selector is locked because a variant is selected */
  'settings.api-version-locked-for-variant':
    'Kada je odabrana varijanta, verzija API-ja mora biti {{apiVersion}}.',
  /**
   * Label for the "Custom API version" input in settings, shown when "other" is chosen as API version
   * @deprecated no longer in use
   */
  'settings.custom-api-version-label': 'Prilagođena verzija API-ja',
  /** Label for the "Dataset" dropdown in vision settings */
  'settings.dataset-label': 'Dataset',
  /** Error label for when the API version in 'Custom API version' input is invalid */
  'settings.error.invalid-api-version': 'Neispravna verzija API-ja',
  /**
   * Label for the "other" versions within the "API version" dropdown
   * @deprecated no longer in use
   */
  'settings.other-api-version-label': 'Ostalo',
  /**
   * Label for the "Perspective" dropdown in vision settings
   * @see {@link https://www.sanity.io/docs/perspectives}
   */
  'settings.perspective-label': 'Perspektiva',
  /**
   * Notification about previewDrafts to drafts rename
   * @deprecated no longer in use
   */
  'settings.perspective.preview-drafts-renamed-to-drafts.description':
    'Perspektiva "<code>previewDrafts</code>" je preimenovana u "<code>drafts</code>" i sada je zastarjela. Ova promjena je učinkovita za sve verzije s podrškom za perspektivu (>= v2021-03-25).',
  /**
   * Call to action to read the docs related to "Perspectives"
   * @deprecated no longer in use
   */
  'settings.perspectives.action.docs-link': 'Pročitaj dokumentaciju',
  /** Option for selecting default perspective */
  'settings.perspectives.default': 'Nema perspektive (zadano za API)',
  /**
   * Description for popover that explains what "Perspectives" are
   * @deprecated no longer in use
   */
  'settings.perspectives.description':
    'Perspektive omogućuju vašem upitu da se izvodi protiv različitih "pogleda" na sadržaj u vašem datasetu',
  /**
   * Description for upcoming default perspective change
   * @deprecated no longer in use
   */
  'settings.perspectives.new-default.description':
    'Zadana perspektiva će se promijeniti sa "<code>raw</code>" na "<code>published</code>" u nadolazećoj verziji API-ja. Molimo konzultirajte dokumentaciju za više detalja.',
  /**
   * Label for the pinned release perspective
   * @deprecated no longer in use
   */
  'settings.perspectives.pinned-release-label': 'pinned release',
  /** Label for the scheduled drafts perspective */
  'settings.perspectives.scheduled-drafts': 'Planirane skice',
  /**
   * Title for popover that explains what "Perspectives" are
   * @deprecated no longer in use
   */
  'settings.perspectives.title': 'Perspektive',

  /** Tooltip and accessible label of the `…` buttons that open a menu of more actions */
  'vision.actions.more': 'Više radnji',
  /** Tooltip line of every control that calls Sanity Agent Actions, which bills AI credits */
  'vision.agent-actions.credits': 'Troši jedan AI kredit po zahtjevu',
  /** Under an Agent Actions control: the organization's AI credits balance this month */
  'vision.ai-credits.balance': 'Preostalo je {{balance}} od {{quota}} AI kredita ovog mjeseca.',
  /** Under an Agent Actions control: the credits used beyond the plan's monthly quota */
  'vision.ai-credits.deficit':
    'Ovog mjeseca iskorišteno je {{used}} AI kredita, odnosno {{deficit}} više od uključenih {{quota}}.',
  /** Body of the out-of-credits card, with the credits used and the plan's monthly quota */
  'vision.ai-credits.limit.description':
    'Vaša organizacija iskoristila je {{used}} od {{quota}} AI kredita ovog mjeseca, pa su Sanity Agent Actions pauzirane do sljedećeg mjeseca ili dok se ne podigne njezino ograničenje potrošnje.',
  /** Body of the out-of-credits card when the usage and the quota are unknown */
  'vision.ai-credits.limit.description-unknown':
    'Vaša organizacija dosegla je ograničenje potrošnje AI kredita, pa su Sanity Agent Actions pauzirane do sljedećeg mjeseca ili dok se ograničenje ne podigne.',
  /** Body of the out-of-credits card where a bigger plan comes with more credits */
  'vision.ai-credits.limit.description-upgrade':
    'Vaša organizacija iskoristila je {{used}} od {{quota}} AI kredita uključenih u plan ovog mjeseca, pa su Sanity Agent Actions pauzirane do sljedećeg mjeseca ili dok se plan ne nadogradi.',
  /** Body of the out-of-credits card where a bigger plan comes with more credits, when the usage and the quota are unknown */
  'vision.ai-credits.limit.description-upgrade-unknown':
    'Vaša organizacija iskoristila je sve AI kredite uključene u plan ovog mjeseca, pa su Sanity Agent Actions pauzirane do sljedećeg mjeseca ili dok se plan ne nadogradi.',
  /** Link in the out-of-credits card to the documentation of AI credits */
  'vision.ai-credits.limit.learn-more': 'Kako funkcioniraju AI krediti',
  /** Button in the out-of-credits card leading to the organization's spending limits in Manage */
  'vision.ai-credits.limit.manage': 'Upravljaj AI kreditima',
  /** Title of the card shown where the organization is out of AI credits */
  'vision.ai-credits.limit.title': 'AI krediti su potrošeni',
  /** Button in the out-of-credits card opening the upsell dialog for a plan with more AI credits */
  'vision.ai-credits.limit.upgrade': 'Nadogradi plan',
  /** Link after the AI credits note, to the organization's AI usage in Manage */
  'vision.ai-credits.usage': 'Korištenje AI-ja',
  /** Under an Agent Actions control: the credits used, on a plan without a quota */
  'vision.ai-credits.used': 'Ovog mjeseca iskorišteno je {{used}} AI kredita.',
  /** Button in the request column's action bar naming the API version requests go out with */
  'vision.api-version.button': 'API {{version}}',
  /** The API version button while queries go through the API CDN */
  'vision.api-version.button-cdn': 'API CDN {{version}}',
  /** The API version button while the "Other" API version input holds an unfinished version */
  'vision.api-version.button-invalid': 'Nedovršena verzija API-ja',
  /** Tooltip of the API version button */
  'vision.api-version.tooltip':
    'Upiti se izvršavaju na verziji API-ja {{version}}. Odaberite za promjenu u Opcijama.',
  /** Tooltip of the API version button while queries go through the API CDN */
  'vision.api-version.tooltip-cdn':
    'Upiti se izvršavaju na API CDN-u s verzijom API-ja {{version}}. Odaberite za promjenu u Opcijama.',
  /**
   * Tooltip of the API version button while the API CDN is asked for but the perspective, as the
   * perspective select names it, keeps queries on the API
   */
  'vision.api-version.tooltip-cdn-blocked':
    'Upiti se izvršavaju na API-ju s verzijom API-ja {{version}}, a ne na API CDN-u: on ne podržava perspective {{perspective}}. Odaberite za promjenu u Opcijama.',
  /** Tooltip of the API version button while the "Other" input holds an unfinished version */
  'vision.api-version.tooltip-invalid':
    'Verzija API-ja u Opcijama nije dovršena, pa se ništa ne može dohvatiti dok se ne dovrši.',
  /** Tooltip of the API version button while a selected variant forces the variants API version */
  'vision.api-version.tooltip-locked':
    'Upiti se izvršavaju na verziji API-ja {{version}}, koju zahtijeva odabrana varijanta.',
  /**
   * Tooltip of the API version button while the API version is too old for the tab's perspective,
   * which is left off the queries; the perspective is named as the perspective select names it
   */
  'vision.api-version.tooltip-perspective-not-sent':
    'Upiti se izvršavaju na verziji API-ja {{version}} bez perspective {{perspective}}, koju ova verzija ne podržava. Odaberite da vidite zašto u Opcijama.',
  /** When a tab in the Restore tabs drawer was closed; `date` is the date and time */
  'vision.closed-tabs.closed-at': 'Zatvoreno {{date}}',
  /** Menu item deleting a tab from the Restore tabs drawer for good */
  'vision.closed-tabs.delete': 'Izbriši trajno',
  /** Empty state of the Restore tabs drawer */
  'vision.closed-tabs.empty':
    'Nema zatvorenih kartica. Kartice koje zatvorite ovdje se čuvaju 30 dana.',
  /** Menu item reopening a tab from the Restore tabs drawer */
  'vision.closed-tabs.restore': 'Vrati karticu',
  /** Copy button of a pane header, for a moment after it copied */
  'vision.copied': 'Kopirano',
  /** Label of the document after the change in the Delta panel */
  'vision.delta.after': 'Poslije',
  /** Label of the document before the change in the Delta panel */
  'vision.delta.before': 'Prije',
  /** What the Delta panel does */
  'vision.delta.description':
    'Izvršava upit u delta načinu, kao što to rade webhookovi, listeneri i Sanity Functions temeljeni na GROQ-u: before() i after() su dokument prije i poslije promjene, @ je dokument nakon nje, a delta::changedAny() ih uspoređuje. Izvršava se u pregledniku pomoću groq-js. Prazna strana znači da dokument ne postoji: promjena ga stvara ili briše.',
  /** Label of the document ID field in the Delta panel */
  'vision.delta.document-id': 'ID dokumenta',
  /** Shown when there is a query but no documents to compare */
  'vision.delta.empty':
    'Učitajte povijest dokumenta ili upišite dokumente u polja Prije i Poslije.',
  /** Shown when the query fails in delta mode */
  'vision.delta.failed': 'Upit nije bilo moguće izvršiti u delta načinu: {{message}}',
  /** Shown when the After document is not valid JSON */
  'vision.delta.invalid-after': 'Poslije nije valjan JSON: {{message}}',
  /** Shown when the Before document is not valid JSON */
  'vision.delta.invalid-before': 'Prije nije valjan JSON: {{message}}',
  /** Button loading the document's revisions from the History API */
  'vision.delta.load': 'Učitaj povijest',
  /** Shown when the history could not be loaded */
  'vision.delta.load-failed': 'Povijest nije bilo moguće učitati: {{message}}',
  /** A delta filter that is true for the change */
  'vision.delta.matches':
    'Podudara se: webhook ili funkcija s ovim filtrom izvršava se za ovu promjenu.',
  /** A delta filter that is false for the change */
  'vision.delta.no-match':
    'Ne podudara se: webhook ili funkcija s ovim filtrom ne izvršava se za ovu promjenu.',
  /** Shown while the query or its params cannot be sent */
  'vision.delta.no-request':
    'Ispravite upit i njegove parametre kako biste ga izvršili u delta načinu.',
  /** Heading of the delta result */
  'vision.delta.result': 'Rezultat',
  /** The After choice for a change that deletes the document */
  'vision.delta.revision.none-after': 'Ništa: promjena briše dokument',
  /** The Before choice for a change that creates the document */
  'vision.delta.revision.none-before': 'Ništa: promjena stvara dokument',
  /** A revision in the Before and After lists */
  'vision.delta.revision.option': '{{time}} · {{revision}}',
  /** Accessible label for the button that closes the sidebar drawer */
  'vision.drawer.close': 'Zatvori ploču',
  /** Button under the query editor that opens the bar changing the query as described */
  'vision.edit.button': 'Uredi',
  /** Explanation under the edit query field */
  'vision.edit.description':
    'Sanity Agent Actions mijenjaju GROQ prema vašem opisu, uz tipove dokumenata, a Content Lake provjerava svaki pokušaj; svaki pokušaj troši jedan AI kredit. Zamjenjuje upit ove kartice i izvršava ga; poništavanje u uređivaču vraća prethodni upit.',
  /** Shown when the query could not be changed, above the reason */
  'vision.edit.failed': 'Upit nije bilo moguće promijeniti',
  /** Accessible label of the description field in the edit query bar */
  'vision.edit.label': 'Kako bi se upit trebao promijeniti?',
  /** Placeholder of the description field in the edit query bar */
  'vision.edit.placeholder': 'Dohvati i ime autora te prikaži samo objavljene objave',
  /** Shown while the first attempt at the changed query is written */
  'vision.edit.progress': 'Mijenjanje upita…',
  /** Button changing the query */
  'vision.edit.submit': 'Uredi',
  /** The Copy button in the corner of the query and params editors, for a few seconds after a copy */
  'vision.editor.copied': 'Kopirano',
  /** Button in the corner of the query and params editors that reformats their text */
  'vision.editor.format': 'Formatiraj',
  /** Explanation at the top of the Explain panel */
  'vision.explain.description':
    'Plan upita je način na koji Content Lake izvršava upit: što čita, filtrira i sortira tijekom čitanja te što ostaje za kasnije korake. Gumb Objasni mi ovo traži od Sanity Agent Actions da jednostavnim riječima opišu upit, kažu izvršava li se dobro i predlože kako ga poboljšati, što troši jedan AI kredit.',
  /** Explanation at the top of the Explain panel when the AI explanation is switched off */
  'vision.explain.description-plan':
    'Plan upita je način na koji Content Lake izvršava upit: što čita, filtrira i sortira tijekom čitanja te što ostaje za kasnije korake.',
  /** Toggle under the explanation showing how the query plan runs the query, step by step */
  'vision.explain.details': 'Kako se izvršava, detaljno',
  /** Shown in the Explain panel while the query is empty */
  'vision.explain.empty': 'Napišite upit kako biste ga objasnili.',
  /** Button in the Explain panel asking Agent Actions to explain the query and its plan */
  'vision.explain.explain': 'Objasni mi ovo',
  /** Shown when the explanation could not be written */
  'vision.explain.failed': 'Upit nije bilo moguće objasniti: {{message}}',
  /** Button under the explanation's suggestions that has Agent Actions make them to the query */
  'vision.explain.improve': 'Poboljšaj upit',
  /** Explanation under the Improve query button */
  'vision.explain.improve.description':
    'Sanity Agent Actions unose ove promjene u GROQ, zajedno s tipovima dokumenata, a Content Lake provjerava svaki pokušaj; svaki pokušaj troši jedan AI kredit. Zamjenjuje upit ove kartice i pokreće ga; poništavanje u uredniku vraća prethodni upit.',
  /** Shown when the query could not be improved, above the reason */
  'vision.explain.improve.failed': 'Upit nije bilo moguće poboljšati',
  /** Shown while the first attempt at the improved query is written */
  'vision.explain.improve.progress': 'Poboljšavanje upita…',
  /** A count the index computes without reading the documents */
  'vision.explain.insight.aggregate': 'Izbrojano u indeksu, bez čitanja dokumenata.',
  /** A subquery the plan runs once for all documents */
  'vision.explain.insight.batched-subquery':
    'Podupit se izvršava jednom za sve dokumente, u jednom grupnom dohvatu, a ne jednom po dokumentu.',
  /** Part of the filter runs in memory; the expression follows */
  'vision.explain.insight.filter-in-memory':
    'Dio filtra izvršava se u memoriji, nakon čitanja: prvo se pročita svaki dokument koji indeks propusti, što je sporo na velikim datasetovima. Spojevi (->) i funkcije u filtru ne mogu koristiti indeks.',
  /** The in-memory filter when the verdict is that the query cannot be faster */
  'vision.explain.insight.filter-in-memory.cannot-improve':
    'Dio filtra izvršava se u memoriji, nakon čitanja dokumenata. To je posao koji ovi podaci zahtijevaju i ne postoji brži način.',
  /** The index sorts and limits while reading */
  'vision.explain.insight.index-sort-limit':
    'Indeks sortira i ograničava dokumente tijekom njihova čitanja.',
  /** The plan slices in memory */
  'vision.explain.insight.slice-in-memory':
    'Isječak se uzima u memoriji nakon čitanja, a ne kao ograničenje tijekom čitanja.',
  /** The in-memory slice when the verdict is that the query cannot be faster */
  'vision.explain.insight.slice-in-memory.cannot-improve':
    'Isječak se uzima u memoriji, nakon čitanja. To je posao koji ovi podaci zahtijevaju i ne postoji brži način.',
  /** The plan sorts in memory */
  'vision.explain.insight.sort-in-memory':
    'Sortiranje se odvija u memoriji, nakon čitanja svih podudaranja. Sortirajte po atributima po kojima indeks može sortirati.',
  /** The in-memory sort when the verdict is that the query cannot be faster */
  'vision.explain.insight.sort-in-memory.cannot-improve':
    'Sortiranje se odvija u memoriji, nakon čitanja svih podudaranja. To je posao koji ovi podaci zahtijevaju i ne postoji brži način.',
  /** Link under the plan insights to the guide on fast queries */
  'vision.explain.insights.guide': 'GROQ visokih performansi',
  /** Heading of the plan insights in the Explain panel */
  'vision.explain.insights.title': 'Što se ističe',
  /** Shown in the Explain panel while there is a query but an option, the API version, is unfinished */
  'vision.explain.invalid-options': 'Ispravite verziju API-ja u Options kako biste objasnili upit.',
  /** Shown in the Explain panel while there is a query but the params are not valid */
  'vision.explain.invalid-params': 'Ispravite pogreške u Params kako biste objasnili upit.',
  /** Button in the Explain panel fetching the query plan */
  'vision.explain.plan': 'Prikaži plan upita',
  /** Shown when the query plan could not be fetched */
  'vision.explain.plan-failed': 'Plan upita nije moguće dohvatiti: {{message}}',
  /** Heading of the query plan in the Explain panel */
  'vision.explain.plan-title': 'Plan upita',
  /** Heading of the explanation's list of changes that would make the query faster */
  'vision.explain.suggestions.title': 'Evo kako možete poboljšati svoj upit',
  /** Verdict of an explanation: the query does slow work, but there is no faster way to get its data */
  'vision.explain.verdict.cannot-improve':
    'Ovaj upit zahtijeva nešto posla, ali zapravo ne postoji brži način za dohvaćanje ovih podataka',
  /** Verdict of an explanation: a change to the query would make it faster */
  'vision.explain.verdict.improvable': 'Ovaj upit može biti brži',
  /** Verdict of an explanation: the query runs well as it is */
  'vision.explain.verdict.performant': 'Ovo je dobar, brz upit',
  /** Toast shown after a code snippet was copied */
  'vision.export-query.copied': 'Isječak je kopiran u međuspremnik',
  /** Label for the button that copies a code snippet */
  'vision.export-query.copy': 'Kopiraj isječak',
  /** Label for the button that copies every file of a code snippet, each under a comment with its path */
  'vision.export-query.copy-all': 'Kopiraj sve datoteke',
  /** Accessible label and tooltip of the icon button in a file's header that copies that file */
  'vision.export-query.copy-file': 'Kopiraj datoteku',
  /** Explanation at the top of the export query dialog */
  'vision.export-query.description':
    'Pokrenite ovaj upit izvan studija pomoću jednog od ovih isječaka.',
  /** Note under the curl snippet when the query is sent as a request body rather than in the URL */
  'vision.export-query.post-body-note':
    'Upit i parametri iznose {{size}} znakova kao parametri pretraživanja; od {{limit}} nadalje, @sanity/client šalje ih kao JSON tijelo umjesto u URL-u, pa isječak radi isto.',
  /** Title of the dialog that exports the query as code snippets */
  'vision.export-query.title': 'Izvezi upit',
  /** Note under a snippet that reads an API token, because its perspective includes drafts or releases */
  'vision.export-query.token-env-note':
    'Perspektiva {{perspective}} vraća skice ili verzije izdanja, koje može pročitati samo autentificirani zahtjev. Postavite SANITY_API_TOKEN na token s pristupom za čitanje, isključivo na poslužitelju.',
  /** Toast shown after the generated code was copied */
  'vision.export-types.copied': 'Kod je kopiran u međuspremnik',
  /** Label for the button that copies the generated code */
  'vision.export-types.copy': 'Kopiraj kod',
  /** Shown in the types dialog when there is neither a schema evaluation nor a result */
  'vision.export-types.empty':
    'Prvo dohvatite upit kako bi postojao rezultat iz kojeg se mogu izvesti tipovi.',
  /** Why the workspace schema could not be used for the types; shown under the result fallback note */
  'vision.export-types.schema-unavailable':
    'Shema radnog prostora nije se mogla upotrijebiti za ovaj upit: {{message}}',
  /** Note shown when the types were derived from the fetched result instead of the schema */
  'vision.export-types.source.result':
    'Zaključeno iz dohvaćenog rezultata jer upit nije bilo moguće procijeniti prema shemi radnog prostora.',
  /** Note shown when the types were derived from the workspace schema */
  'vision.export-types.source.schema':
    'Zaključeno iz sheme radnog prostora, na isti način kao što to radi sanity typegen.',
  /** Shown when the schema cannot be evaluated and the shown result belongs to an older query */
  'vision.export-types.stale-result':
    'Prikazani rezultat dohvaćen je za drugi upit ili parametre. Prvo dohvatite trenutni upit kako bi postojao rezultat iz kojeg se mogu izvesti tipovi.',
  /** Title of the dialog exporting TypeScript types for the result */
  'vision.export-types.title-typescript': 'Izvezi TypeScript',
  /** Title of the dialog exporting a Zod schema for the result */
  'vision.export-types.title-zod': 'Izvezi Zod',
  /** Button of a library function the query does not declare, which declares it at the top */
  'vision.functions.add': 'Dodaj u upit',
  /** Shown on a library function the query declares the same way */
  'vision.functions.declared': 'U ovom upitu',
  /** Lint action on a call of a library function the query does not declare */
  'vision.functions.editor.add-from-library': 'Deklariraj',
  /** Note in a function's hover documentation: the API version it needs */
  'vision.functions.editor.api-version': 'Zahtijeva API verziju {{version}} ili noviju',
  /** Detail of a completion for a custom function the query declares */
  'vision.functions.editor.completion-declared': 'u ovom upitu',
  /** Detail of a completion for a library function, which declares it too */
  'vision.functions.editor.completion-library': 'iz vaše biblioteke',
  /** Note in the hover documentation of a custom function the query declares */
  'vision.functions.editor.declared-on': 'Prilagođena funkcija, deklarirana u retku {{line}}',
  /** Note in the hover documentation of the functions that only work in delta mode */
  'vision.functions.editor.delta-only':
    'Radi samo u delta načinu rada, u kojem webhooks i Sanity Functions izvršavaju svoje filtre',
  /** Button over a selected projection in the query editor, turning it into a custom function */
  'vision.functions.editor.extract': 'Izdvoji u funkciju',
  /** Note in the hover documentation of a library function the query does not declare */
  'vision.functions.editor.in-library':
    'U vašoj biblioteci funkcija, nije deklarirana u ovom upitu',
  /** Link at the end of a built-in function's hover documentation */
  'vision.functions.editor.reference': 'Referenca GROQ funkcija',
  /** Explanation under the library heading in the Functions panel */
  'vision.functions.library.description':
    'Pohranjeno u ovom pregledniku za svaki dataset projekta. Dovršavanje koda nudi ove funkcije, a lint nudi deklariranje funkcije koju upit poziva.',
  /** Shown in the Functions panel while the library is empty */
  'vision.functions.library.empty':
    'Spremite funkciju koju upit deklarira kako biste je koristili u drugim upitima.',
  /** Heading of the functions library in the Functions panel */
  'vision.functions.library.title': 'Biblioteka',
  /** Shown in the Functions panel while the query declares no custom functions */
  'vision.functions.query.empty':
    'Deklarirajte prilagođene funkcije na vrhu upita ili postavite kursor u projekciju, poput author->{name}, i pritisnite gumb za izdvajanje iznad uređivača ({{shortcut}}).',
  /** Heading of the functions the query declares in the Functions panel */
  'vision.functions.query.title': 'U ovom upitu',
  /** Removes a function from the library */
  'vision.functions.remove': 'Ukloni iz biblioteke',
  /** Button of a library function the query declares differently, which puts the library's version in */
  'vision.functions.replace': 'Zamijeni u upitu',
  /** Accessible name of a declared function in the Functions panel, which selects it in the editor */
  'vision.functions.reveal': 'Prikaži {{name}} u uređivaču',
  /** Button of a function the query declares that is not in the library yet */
  'vision.functions.save': 'Spremi u biblioteku',
  /** Shown on a function the query declares the way the library has it */
  'vision.functions.saved': 'Spremljeno',
  /** Button of a function the query declares differently from the library's version */
  'vision.functions.update': 'Ažuriraj biblioteku',
  /** Button over the query editor that opens the bar writing a query from a description */
  'vision.generate.button': 'Generiraj',
  /** Closes the generate query bar */
  'vision.generate.close': 'Zatvori',
  /** Explanation under the generate query field */
  'vision.generate.description':
    'Sanity Agent Actions napišu GROQ na temelju vašeg opisa i vrsta dokumenata, a Content Lake provjerava svaki pokušaj; svaki pokušaj troši jedan AI kredit. Zamjenjuje upit na ovoj kartici i izvršava ga; poništavanje u uređivaču vraća prethodni upit.',
  /** Shown when no query could be generated, above the reason */
  'vision.generate.failed': 'Upit nije moguće generirati',
  /** Accessible label of the description field in the generate query bar */
  'vision.generate.label': 'Što upit treba dohvatiti?',
  /** Opens the last rejected attempt, without running it, to fix it by hand */
  'vision.generate.open-anyway': 'Otvori zadnji pokušaj',
  /** Placeholder of the description field in the generate query bar */
  'vision.generate.placeholder': '10 najnovijih autora, poredanih po prezimenu, a zatim po imenu',
  /** Shown while the first attempt at a query is written */
  'vision.generate.progress': 'Pisanje upita…',
  /** Shown while a rejected attempt is retried */
  'vision.generate.progress-retry': 'Ispravljanje upita (pokušaj {{attempt}} od {{max}})…',
  /** Button generating the query */
  'vision.generate.submit': 'Generiraj',
  /** Link at the bottom of a help popover, to the docs page about what it explains */
  'vision.help.read-docs': 'Pročitaj dokumentaciju',
  /** Heading of the explanation summary an AI improvement of the query followed, in the history */
  'vision.history.ai.explanation': 'Objašnjenje',
  /** In a history entry, what the AI was asked when it fitted the query to the document list */
  'vision.history.ai.fit-document-list':
    'Zatraženo je da se upit promijeni kako bi prikaz Documents mogao navesti njegov rezultat',
  /** Heading of the lint findings Fix with AI was asked to fix, in the history */
  'vision.history.ai.lint-findings': 'Nalazi lintera',
  /** Where a lint finding Fix with AI was asked to fix is, in the history */
  'vision.history.ai.lint-location': 'Redak {{line}}, stupac {{column}}',
  /** Heading of the description the user wrote for Generate query or Edit with AI, in the history */
  'vision.history.ai.prompt': 'Upit korisnika',
  /** Heading of the explanation's suggestions an AI improvement made, in the history */
  'vision.history.ai.suggestions': 'Prijedlozi',
  /** Badge on a history entry the API CDN answered */
  'vision.history.cdn': 'API CDN',
  /** Badge on a history entry the API CDN answered from its cache */
  'vision.history.cdn-cache-hit': 'Pogodak u CDN predmemoriji',
  /** A history entry whose result differs from the previous result, which is no longer kept */
  'vision.history.changed': 'Promijenjeno',
  /**
   * Toggle on a history entry that shows how its request and result differ from the previous
   * successful fetch
   */
  'vision.history.changes': 'Promjene',
  /** Shown instead of the changes when they could not be loaded or rendered */
  'vision.history.changes-failed': 'Promjene nije moguće prikazati.',
  /** Button retrying to show the changes of a history entry */
  'vision.history.changes-retry': 'Pokušaj ponovno',
  /** Above the changes of a history entry: the fetch they are compared with */
  'vision.history.compared-with': 'Usporedba s dohvatom u {{time}}',
  /**
   * Label of the diff of the GROQ query in the changes of a history entry an AI action wrote: the
   * query the action started from, and the one it wrote
   */
  'vision.history.diff.ai-query': 'Upit prije i poslije AI-ja',
  /** Label of the diff of the GROQ params in a history entry's changes */
  'vision.history.diff.params': 'Parametri',
  /** Label of the diff of the GROQ query in a history entry's changes */
  'vision.history.diff.query': 'Upit',
  /** Instead of the query diff, when the two queries only differ in whitespace and line breaks */
  'vision.history.diff.query-formatting-only': 'Promijenjeno je samo oblikovanje',
  /** Label of the diff of the query result in a history entry's changes */
  'vision.history.diff.result': 'Rezultat',
  /**
   * Label of the diff of the request URL in a history entry's changes: the API host, version and
   * dataset, and options such as the perspective
   */
  'vision.history.diff.url': 'URL zahtjeva',
  /** Empty state of the history panel */
  'vision.history.empty': 'Još ništa nije dohvaćeno',
  /** Status label for a failed fetch in the history */
  'vision.history.failed': 'Neuspjelo',
  /** Button putting the hidden fields back into the diff out of a history entry's changes */
  'vision.history.hide-hidden': 'Sakrij ih',
  /** Next to a history entry's changes: the fields the diff leaves out */
  'vision.history.hiding': 'Skrivanje: {{fields}}',
  /** A history entry whose result only differs from the previous one in hidden fields */
  'vision.history.only-hidden-changed': 'Promijenjena su samo skrivena polja',
  /** History reason: Edit with AI changed the tab's query as the user described, and ran it */
  'vision.history.reason.ai.edit': 'Uređeno pomoću AI-ja',
  /** History reason: AI rewrote the query so its result lists documents, and ran it */
  'vision.history.reason.ai.fit-document-list': 'Prilagođeno popisu dokumenata pomoću AI-ja',
  /** History reason: Fix with AI in the Lint panel fixed the query's lint findings, and ran it */
  'vision.history.reason.ai.fix-lint': 'Lint problemi popravljeni pomoću AI-ja',
  /** History reason: Generate query wrote a query from the user's description, and ran it */
  'vision.history.reason.ai.generate': 'Generirano pomoću AI-ja',
  /** History reason: Improve query made the explanation's suggestions to the query, and ran it */
  'vision.history.reason.ai.improve': 'Poboljšano pomoću AI-ja prema objašnjenju',
  /** History reason: a tab opened with a generated query fetched it */
  'vision.history.reason.generated': 'Generirani upit',
  /** History reason: a link to the tool named a query URL, which opened in a tab and ran */
  'vision.history.reason.link': 'Otvorena poveznica',
  /** History reason: a live event matched the query's sync tags */
  'vision.history.reason.live': 'Ažuriranje uživo',
  /** History reason: the live connection asked every client to refetch */
  'vision.history.reason.live-restart': 'Veza uživo ponovno pokrenuta',
  /** History reason: a saved query was loaded into a tab that refetches automatically */
  'vision.history.reason.load': 'Upit učitan',
  /** History reason: the fetch button was pressed */
  'vision.history.reason.manual': 'Gumb za dohvaćanje',
  /** History reason: dataset, API version or perspective changed while refetching automatically */
  'vision.history.reason.options': 'Opcije promijenjene',
  /** History reason: a query URL was pasted into the tab, which runs it */
  'vision.history.reason.paste': 'Zalijepljeni URL',
  /** History reason: a tab that refetches automatically was opened again, or the studio reloaded */
  'vision.history.reason.resume': 'Automatsko ponovno dohvaćanje nastavljeno',
  /** History reason: the keyboard shortcut was used */
  'vision.history.reason.shortcut': 'Tipkovnički prečac',
  /** A history entry whose result is the same as the previous result, for a changed request */
  'vision.history.same-result': 'Isti rezultat',
  /** Button showing the hidden fields in a history entry's changes */
  'vision.history.show-hidden': 'Prikaži ih',
  /** Next to a history entry's changes while the hidden fields are shown */
  'vision.history.showing-hidden': 'Prikazuje se {{fields}}, prema zadanim postavkama skriveno',
  /** A history entry whose result, or the previous one, is too large to compare */
  'vision.history.too-large': 'Prevelik za usporedbu',
  /** A history entry whose result is the same as the previous result */
  'vision.history.unchanged': 'Nema promjena',
  /** Shown in the Lint panel while the query has no lint findings */
  'vision.lint.empty':
    'Nema nalaza lintera. Problemi koje GROQ linter uoči u upitu navode se ovdje dok tipkate; odaberite jedan da ga označite u uređivaču.',
  /** Button in the Lint panel that fixes the listed problems with Agent Actions */
  'vision.lint.fix': 'Popravi pomoću AI-ja',
  /** Shown when the lint problems could not be fixed, above the reason */
  'vision.lint.fix.failed': 'Problemi nisu mogli biti popravljeni',
  /** Opens the last rejected fix, without running it, to finish by hand */
  'vision.lint.fix.open-anyway': 'Otvori zadnji pokušaj',
  /** Shown while the fixed query is written */
  'vision.lint.fix.progress': 'Popravljanje upita…',
  /** Button in the Lint panel when every listed problem has a suggestion, which it writes in place without Agent Actions */
  'vision.lint.fix.suggestions': 'Primijeni prijedloge',
  /** Where a lint finding sits in the query, shown under its message */
  'vision.lint.position': 'Redak {{line}}, stupac {{column}}',
  /** Where a lint finding caused by a param's value is: the param, and the item in it (`type`, `types[1]`) */
  'vision.lint.position-param': 'Parametri · {{param}}',
  /** Severity badge of a lint finding */
  'vision.lint.severity.error': 'Pogreška',
  /** Severity badge of a lint finding */
  'vision.lint.severity.hint': 'Savjet',
  /** Severity badge of a lint finding */
  'vision.lint.severity.info': 'Informacija',
  /** Severity badge of a lint finding */
  'vision.lint.severity.warning': 'Upozorenje',
  /** Lint action writing the type, field or operator a schema finding suggests */
  'vision.lint.use-suggestion': 'Koristi {{suggestion}}',
  /** Button in the request column's action bar that refetches automatically */
  'vision.live.button': 'Dohvaćanje uživo',
  /** Tooltip of the Live button while automatic refetching is off */
  'vision.live.button.start': 'Ponovno dohvati kad god se dokumenti u rezultatu promijene',
  /** Tooltip of the Stop live button, while the tab refetches automatically */
  'vision.live.button.stop':
    'Prestani dohvaćati kad se dokumenti u rezultatu promijene. Dohvaćanje i dalje radi na zahtjev, za rezultate koje promjena dokumenta ne zahvaća, poput now()',
  /** Error shown when the live connection breaks */
  'vision.live.error': 'Ažuriranja uživo su prekinuta: {{message}}',
  /** The Live fetch button while the tab refetches automatically, stopping it */
  'vision.live.stop': 'Zaustavi uživo',
  /** Button in the Mutate panel adding a mutation to the list */
  'vision.mutate.add': 'Dodaj mutaciju',
  /** Adds a mutation creating a document, with the type of the result's first document */
  'vision.mutate.add.create': 'Izradi dokument',
  /** Adds a mutation deleting a document, its ID to fill in */
  'vision.mutate.add.delete': 'Izbriši dokument',
  /** Adds a mutation deleting the documents of the shown result */
  'vision.mutate.add.delete-result': 'Izbriši dokumente u rezultatu',
  /** Adds a mutation patching a document, its ID to fill in */
  'vision.mutate.add.patch': 'Izmijeni dokument pomoću patcha',
  /** Adds a mutation patching the documents of the shown result */
  'vision.mutate.add.patch-result': 'Izmijeni dokumente u rezultatu pomoću patcha',
  /** Shown once the mutations were applied */
  'vision.mutate.applied':
    'Primijenjeno na {{dataset}} u transakciji {{transactionId}}. Broj promijenjenih dokumenata: {{count}}.',
  /** Button applying the mutations a dry run showed */
  'vision.mutate.apply': 'Primijeni na {{dataset}}',
  /** Heading of the error shown when applying the mutations failed */
  'vision.mutate.apply-failed': 'Mutacije nisu primijenjene',
  /** Next to Apply while the mutations as they are have had no dry run */
  'vision.mutate.apply-needs-preview':
    'Primjena šalje ono što je pokazalo probno izvršavanje: prvo ga pokrenite.',
  /** Option giving array items without a _key one */
  'vision.mutate.auto-keys': 'Dodaj _key stavkama niza koje ga nemaju',
  /** Under the option giving array items a _key */
  'vision.mutate.auto-keys.description':
    'Studio ga treba na svakoj stavci niza kako bi je mogao uređivati.',
  /** Button showing a document's changes in the dry run */
  'vision.mutate.changes': 'Promjene',
  /** Shown instead of a document's changes when they could not be loaded or rendered */
  'vision.mutate.changes-failed': 'Promjene nije bilo moguće prikazati.',
  /** Button retrying to show a document's changes */
  'vision.mutate.changes-retry': 'Pokušaj ponovno',
  /** What the Mutate panel does */
  'vision.mutate.description':
    'Napišite mutacije onako kako ih prihvaća Mutations API, u popisu: create, createOrReplace, createIfNotExists, delete i patch, prema ID-u ili GROQ upitom. Probno izvršavanje pokazuje što bi mutacije učinile svakom dokumentu, bez ikakvih promjena; Primjena ih zatim upisuje u dataset u jednoj transakciji, s vašim računom.',
  /** What the API says went wrong with one of the mutations */
  'vision.mutate.failure-item': 'Mutacija {{index}}: {{message}}',
  /** Tooltip and accessible label of the button opening the generate mutations field */
  'vision.mutate.generate.button': 'Generiraj mutacije',
  /** Explanation under the generate mutations field */
  'vision.mutate.generate.description':
    'Sanity Agent Actions pišu mutacije prema vašem opisu, dokumentima u rezultatu i njihovim tipovima, a probno izvršavanje provjerava svaki pokušaj; svaki pokušaj troši jedan AI kredit. Zamjenjuju ovdašnje mutacije, a poništavanje ih vraća; ništa se ne upisuje dok ih ne primijenite.',
  /** Shown when no mutations could be generated, above the reason */
  'vision.mutate.generate.failed': 'Mutacije nije bilo moguće generirati',
  /** Accessible label of the description field in the generate mutations bar */
  'vision.mutate.generate.label': 'Što bi mutacije trebale učiniti?',
  /** Placeholder of the description field in the generate mutations bar */
  'vision.mutate.generate.placeholder': 'Promijeni naslov dokumenata u rezultatu u foobar',
  /** Shown while the first attempt at the mutations is written */
  'vision.mutate.generate.progress': 'Pišem mutacije…',
  /** Shown while an attempt the dry run turned down is retried */
  'vision.mutate.generate.progress-retry': 'Ispravljam mutacije (pokušaj {{attempt}} od {{max}})…',
  /** Under the dry run: the fields the diffs leave out */
  'vision.mutate.hiding': 'Promjene izostavljaju {{fields}}, kao i History.',
  /** Shown when the mutations are not valid JSON */
  'vision.mutate.invalid-json': 'Mutacije nisu valjani JSON: {{message}}',
  /** Shown when a mutation does not name exactly one thing to do */
  'vision.mutate.invalid-mutation':
    'Mutacija {{index}} treba točno jedno od: create, createOrReplace, createIfNotExists, delete ili patch.',
  /** Label of the mutations editor */
  'vision.mutate.mutations': 'Mutacije',
  /** The dry run touched no documents */
  'vision.mutate.no-documents': 'Mutacije ne diraju nijedan dokument.',
  /** Shown when the JSON is not a list of mutations */
  'vision.mutate.not-a-list':
    'Napišite popis mutacija, jednu mutaciju ili tijelo zahtjeva s popisom mutacija.',
  /** Under the dry run when it touched more documents than it compares */
  'vision.mutate.not-shown':
    'Broj ostalih zahvaćenih dokumenata koji se ovdje ne uspoređuju: {{count}}',
  /** A document the mutations create */
  'vision.mutate.operation.create': 'Stvori',
  /** A document the mutations delete */
  'vision.mutate.operation.delete': 'Izbriši',
  /** A document the mutations touch without changing its content */
  'vision.mutate.operation.none': 'Bez promjene',
  /** A document the mutations change */
  'vision.mutate.operation.update': 'Ažuriraj',
  /** Button running the mutations as a dry run */
  'vision.mutate.preview': 'Probno izvođenje',
  /** Heading of the error shown when the dry run failed */
  'vision.mutate.preview-failed': 'Probno izvođenje nije uspjelo',
  /** Heading of the dry run's outcome */
  'vision.mutate.preview-heading': 'Probno izvođenje',
  /** Shown over a dry run made for other mutations, another dataset or other options */
  'vision.mutate.stale':
    'Mutacije, dataset ili opcije promijenjeni su nakon ovog probnog izvođenja. Pokrenite ga ponovno da ih primijenite.',
  /** How many documents the dry run changes and leaves as they are */
  'vision.mutate.summary': 'Promijenjeno: {{changed}} · Nepromijenjeno: {{unchanged}}',
  /** In the Response panel: whether a cache answered the query */
  'vision.network.cache': 'Predmemorija',
  /** The API CDN answered from its cache */
  'vision.network.cache.hit': 'Pogodak',
  /** Under the details of a CDN cache hit */
  'vision.network.cache.hit-explained':
    'CDN je odgovorio odgovorom koji je imao u predmemoriji, s lokacije blizu vas; upit nije stigao do API-ja.',
  /** The API CDN answered with a response this session had not seen */
  'vision.network.cache.miss': 'Promašaj, koliko ova sesija može znati',
  /** The API answered, which caches nothing */
  'vision.network.cache.none': 'Nema, API na svaki zahtjev odgovara svježim sadržajem',
  /** In the Response panel: the round trip, from sending the query to the end of the response */
  'vision.network.end-to-end-time': 'Ukupno vrijeme',
  /** In the Response panel: the endpoint that answered */
  'vision.network.endpoint': 'Odgovorio',
  /** The live API answered */
  'vision.network.endpoint.api': 'API',
  /** The API CDN answered */
  'vision.network.endpoint.cdn': 'API CDN',
  /** In the Response panel: the time the query took on the server */
  'vision.network.execution-time': 'Vrijeme izvršavanja',
  /** In the Response panel: the HTTP method the query was sent with */
  'vision.network.method': 'Metoda',
  /** The query and its params went in the URL */
  'vision.network.method.get': 'GET, s upitom i parametrima u URL-u',
  /** The query and its params went in the request body */
  'vision.network.method.post': 'POST, s upitom i parametrima kao JSON tijelom',
  /** Under the method of a POST request: why the query was not sent in the URL */
  'vision.network.method.post-explained':
    'Upit i parametri kao parametri pretraživanja iznose {{size}} znakova; od {{limit}} nadalje @sanity/client ih šalje kao JSON tijelo, jer API ograničava duljinu URL-a. Opcije ostaju u URL-u.',
  /** In the Response panel: the region the query ran in */
  'vision.network.region': 'Upit je izvršen u',
  /** The response did not say where the query ran */
  'vision.network.region.unknown': 'Nije prijavljeno',
  /**
   * In the Response panel: the round trip and the time on the server
   * @deprecated no longer in use
   */
  'vision.network.timing': 'Vrijeme',
  /** In the Response panel: the trace of the request, for Sanity support */
  'vision.network.trace': 'ID traga',
  /** Tooltip next to the endpoint in the Response panel while queries go to the API */
  'vision.network.use-cdn-hint':
    'Uključite Use the API CDN u Opcijama kako biste slali upite preko CDN-a.',
  /** Names the info button that shows how to send queries through the API CDN */
  'vision.network.use-cdn-hint.label': 'O API CDN-u',
  /** Label of the browser's marker on the Response panel's globe, placed from its time zone */
  'vision.network.you': 'Vi',
  /** Heading of the API version list's dated versions, below its Today option */
  'vision.options.api-version.dated': 'Verzije s datumom',
  /** Under vX in the API version list */
  'vision.options.api-version.experimental': 'Eksperimentalno',
  /** Under v1 in the API version list */
  'vision.options.api-version.legacy': 'Zastarjelo, ne preporučuje se',
  /** Under the first option of the API version list, which is today's date */
  'vision.options.api-version.today': 'Danas',
  /** Under the API version content variants need, in the API version list */
  'vision.options.api-version.variants': 'Potrebno za varijante',
  /** The first and default option of the dataset, perspective and variant menus, which follows the workspace and navbar */
  'vision.options.auto': 'Automatski',
  /** What a picker's button shows while Auto is selected; the name is what Auto resolves to */
  'vision.options.auto.button': 'Automatski ({{name}})',
  /** Label of the Options field that holds the API CDN switch */
  'vision.options.caching-label': 'Predmemoriranje',
  /** Under the dataset menu's Auto option: the workspace's dataset, which it follows */
  'vision.options.dataset.auto.subtitle': 'Dataset radnog prostora: {{dataset}}',
  /** Shown in the dataset menu when the search matches no dataset */
  'vision.options.dataset.no-matches': 'Nema podudarnih datasetova',
  /** Heading of the dataset menu's datasets no workspace of this project uses */
  'vision.options.dataset.other-datasets': 'Ostali datasetovi',
  /** Placeholder of the search field at the top of the dataset menu */
  'vision.options.dataset.search-placeholder': 'Pretraži datasetove',
  /** Heading of the dataset menu's datasets the other workspaces of this project use */
  'vision.options.dataset.workspace-datasets': 'Datasetovi radnog prostora',
  /** Label for the "Include content source map" switch */
  'vision.options.include-source-map': 'Uključi mapu izvora sadržaja',
  /** Description for the "Include content source map" switch, in its info tooltip */
  'vision.options.include-source-map.description':
    'Dodaje resultSourceMap u odgovor, prikazan na kartici Content Source Map.',
  /** Under the perspective menu's Auto option; the name is the navbar's perspective */
  'vision.options.perspective.auto.subtitle': 'Prati studio: {{name}}',
  /** Under the perspective menu's API default option while the API version does not parse */
  'vision.options.perspective.default.subtitle': 'Što god je zadano za verziju API-ja',
  /**
   * Under the perspective menu's API default option: the perspective the API applies to a query
   * without one, for the selected API version
   */
  'vision.options.perspective.default.subtitle-for-version':
    'Zadano je {{perspective}} na verziji API-ja {{apiVersion}}',
  /** Names the help button beside the perspective menu, which explains perspectives */
  'vision.options.perspective.help': 'O perspectiveima',
  /** Heading of the perspective menu's group of perspectives only Vision offers */
  'vision.options.perspective.more': 'Više perspective',
  /** Shown in the perspective menu when the search matches no perspective */
  'vision.options.perspective.no-matches': 'Nema podudarnih perspective',
  /**
   * Notice in Options while the API version is too old for any perspective, so queries go out
   * without one. The perspective is named as the perspective select names it; the required
   * version is the first one that takes perspectives.
   */
  'vision.options.perspective.not-sent':
    'Perspektiva {{perspective}} se ne šalje: verzija API-ja {{apiVersion}} ne podržava perspektive, pa se upiti izvršavaju bez nje. Koristite {{requiredApiVersion}} ili noviju da biste je primijenili.',
  /**
   * Notice in Options while the API version is too old for release perspectives (a pinned
   * release, scheduled drafts), so queries go out without a perspective. The required version is
   * the first one that takes releases in a perspective.
   */
  'vision.options.perspective.not-sent-release':
    'Perspektiva {{perspective}} se ne šalje: verzija API-ja {{apiVersion}} ne podržava perspektive izdanja, pa se upiti izvršavaju bez nje. Koristite {{requiredApiVersion}} ili noviju da biste je primijenili.',
  /** Under the perspective menu's raw option */
  'vision.options.perspective.raw.subtitle':
    'Svaki dokument onako kako je pohranjen, uključujući skice i verzije',
  /** Placeholder of the search field at the top of the perspective menu */
  'vision.options.perspective.search-placeholder': 'Pretraži perspektive',
  /** Label of the switch that sends queries to the API CDN */
  'vision.options.use-cdn': 'Koristi API CDN',
  /** Note in the API CDN switch's info tooltip while the studio signs in with a cookie */
  'vision.options.use-cdn.anonymous':
    'Ovaj studio vas prijavljuje kolačićem, a API CDN ga nikada ne prima: odgovara kao anonimnom posjetitelju, onime što prikazuje javni dataset.',
  /**
   * Why the API CDN is asked for but not used: the perspective is the one the perspective
   * select shows, such as "Global (drafts)"
   */
  'vision.options.use-cdn.blocked':
    'API CDN ne poslužuje skice ni izdanja, pa upiti s perspektivom {{perspective}} idu na API. S perspektivama published ili raw koriste CDN.',
  /** Heading of the notice shown while the perspective keeps queries off the API CDN */
  'vision.options.use-cdn.blocked.title': 'Upiti idu na API, a ne na CDN',
  /** Description of the API CDN switch, in its info tooltip */
  'vision.options.use-cdn.description':
    'Šalje upit na API CDN, kao useCdn: true u @sanity/client, s perspektivama published i raw: skice i izdanja uvijek idu na API. Odgovori se predmemoriraju do jedne minute; ploča Response pokazuje kada odgovor dolazi iz predmemorije.',
  /** The short line under the API CDN switch; the rest is in its tooltip */
  'vision.options.use-cdn.summary': 'Predmemorirani odgovori, za published i raw',
  /** Button in the API CDN notice switching the tab to the published perspective */
  'vision.options.use-cdn.use-published': 'Koristi perspektivu published',
  /** Label of the variant field */
  'vision.options.variant-label': 'Varijanta',
  /** Under the variant menu's Auto option; the name is the navbar's variant */
  'vision.options.variant.auto.subtitle': 'Prati studio: {{name}}',
  /** Under the variant menu's Auto option while the navbar has no variant selected */
  'vision.options.variant.auto.subtitle-none': 'Prati studio, u kojem nije odabrana nijedna',
  /** Variant option sending no variant */
  'vision.options.variant.none': 'Nema',
  /** Under the variant menu's None option */
  'vision.options.variant.none.subtitle': 'Upiti bez varijante',
  /**
   * Accessible name of the chip in the request column's action bar while the tab queries another
   * dataset than the workspace; the chip shows a database icon and the dataset name
   */
  'vision.overrides.dataset.button': 'Dataset {{dataset}}',
  /** Tooltip of the dataset override chip */
  'vision.overrides.dataset.tooltip':
    'Dataset {{dataset}} razlikuje se od dataseta radnog prostora {{workspaceDataset}}. Odaberite za promjenu u Opcijama.',
  /**
   * Accessible name of the chip in the request column's action bar while the tab's perspective
   * differs from the navbar's; the chip shows the perspective menu's icon and the perspective name
   */
  'vision.overrides.perspective.button': 'Perspektiva {{perspective}}',
  /** Tooltip of the perspective override chip; both names as the perspective select shows them */
  'vision.overrides.perspective.tooltip':
    'Perspektiva {{perspective}} razlikuje se od globalne perspektive {{globalPerspective}}. Odaberite za promjenu u Opcijama.',
  /** Chip in the request column's action bar while the tab sends no variant but the navbar has one */
  'vision.overrides.variant.button': 'Bez varijante',
  /** Tooltip of the variant override chip */
  'vision.overrides.variant.tooltip':
    'Upiti ne šalju varijantu, što se razlikuje od globalne varijante {{variant}}. Odaberite za promjenu u Opcijama.',
  /** Accessible label for collapsing a bottom panel */
  'vision.panel.collapse': 'Sažmi ploču',
  /** Label of the Delta tab in the response panel, which tests the query in delta mode */
  'vision.panel.delta': 'Delta',
  /** Accessible label for expanding a bottom panel */
  'vision.panel.expand': 'Proširi ploču',
  /** Label of the "Explain" tab in the response panel: the query plan and an explanation */
  'vision.panel.explain': 'Objasni',
  /** Label of the Functions tab in the request panel */
  'vision.panel.functions': 'Funkcije',
  /** Label of the "History" tab in the response panel */
  'vision.panel.history': 'Povijest',
  /** Label of the "Lint" tab in the request panel, listing the query's lint findings */
  'vision.panel.lint': 'Lint',
  /** Label of the Lint tab when the query has findings. `count` is how many */
  'vision.panel.lint-count': 'Lint ({{count}})',
  /** Label of the Mutate tab in the response panel, which runs and applies mutations */
  'vision.panel.mutate': 'Mutiraj',
  /** Label of the "Options" panel in the request column */
  'vision.panel.options': 'Opcije',
  /** Label of the "Response" tab in the response panel */
  'vision.panel.response': 'Odgovor',
  /** Label of the "Content Source Map" tab in the response panel */
  'vision.panel.source-map': 'Content Source Map',
  /** Button adding an item to a list param in the params form */
  'vision.params-form.add-item': 'Dodaj stavku',
  /** Placeholder of a params form field that takes any JSON value */
  'vision.params-form.any-placeholder':
    'Bilo koja JSON vrijednost; ostali tekst šalje se kao string',
  /** Accessible label of the button setting a param the query treats as optional to null */
  'vision.params-form.clear': 'Postavi ${{name}} na null',
  /** Accessible label of the info icon showing a params form field's type and usages */
  'vision.params-form.details': 'O ${{name}}',
  /** Shown in the params form when the query uses no params */
  'vision.params-form.empty': 'Upit ne koristi parametre. Svaki $name u njemu dobiva polje ovdje.',
  /** Shown in the params form while the params JSON cannot be parsed */
  'vision.params-form.invalid-json':
    'Parametri nisu valjani JSON. Ispravite ih u JSON prikazu da biste ih ovdje uređivali.',
  /** A boolean param's value is not true or false; it is sent anyway */
  'vision.params-form.invalid.boolean': 'Nije true ili false; poslano kao {{value}}',
  /** A document type param's value is not a document type of the workspace; it is sent anyway */
  'vision.params-form.invalid.document-type':
    'Nije tip dokumenta u ovom radnom prostoru; svejedno poslano',
  /** A whole number param (a slice bound, a count, a field of whole numbers) holds a fraction */
  'vision.params-form.invalid.integer': 'Nije cijeli broj; svejedno poslano',
  /** A list param's value is not a list; it is sent anyway */
  'vision.params-form.invalid.list': 'Nije popis; poslano kao {{value}}',
  /** A number param's value is above the largest value the query or the schema takes */
  'vision.params-form.invalid.max': 'Više od {{max}}; svejedno poslano',
  /** A number param's value is below the smallest value the query or the schema takes */
  'vision.params-form.invalid.min': 'Manje od {{min}}; svejedno poslano',
  /** A number param's value is not a number; it is sent anyway */
  'vision.params-form.invalid.number': 'Nije broj; poslano kao tekst',
  /** A param's value is not one of the values the schema allows; it is sent anyway */
  'vision.params-form.invalid.option': 'Nije jedna od poznatih vrijednosti; svejedno poslano',
  /** A text param's value is not text; it is sent anyway */
  'vision.params-form.invalid.string': 'Nije tekst; poslano kao {{value}}',
  /** Accessible label of an item input of a list param in the params form */
  'vision.params-form.item-label': '${{name}}, stavka {{index}}',
  /** Placeholder of an item input of a list param in the params form */
  'vision.params-form.item-placeholder': 'Stavka',
  /**
   * Shown under a list param in the Form view when it has more items than the form renders.
   * Switch to the JSON view to edit the rest.
   */
  'vision.params-form.list-truncated':
    'Broj prikazanih stavki: {{shown}} (ukupno: {{count}}). Za uređivanje ostalih prijeđite na JSON.',
  /** Shown in the params form when the workspace schema could not be read */
  'vision.params-form.no-schema':
    'Tipovi dolaze samo iz upita: shema radnog prostora nije se mogla pročitati.',
  /** Shown in the params form while the params JSON is valid but not an object, such as a list; fields would replace it */
  'vision.params-form.not-an-object':
    'Parametri nisu JSON objekt, pa se šalju kao {}. Promijenite ih u objekt u JSON prikazu kako biste ih uređivali ovdje.',
  /** Placeholder of a params form field without a value, and the state of an unset boolean */
  'vision.params-form.not-set': 'Nije postavljeno',
  /** Placeholder of a params form field whose param is null; typing sends text instead */
  'vision.params-form.null': 'null',
  /** Accessible label of the preview of an object param, which opens a dialog to edit its keys */
  'vision.params-form.object.edit': 'Uredi {{name}}',
  /** In the dialog of an object param whose keys are neither read by the query nor set */
  'vision.params-form.object.empty':
    'Upit ne čita nijedan ključ ovog parametra. Upotrijebite JSON parametara za dodavanje ključeva.',
  /** Button removing a param the query does not use from the params */
  'vision.params-form.remove': 'Ukloni',
  /** Button removing every param the query does not use from the params */
  'vision.params-form.remove-all': 'Ukloni sve',
  /** Accessible label of the button removing an item from a list param */
  'vision.params-form.remove-item': 'Ukloni stavku',
  /** Tooltip of the alert icon of a params form field whose param has no value */
  'vision.params-form.required': 'Upit ne uspijeva dok ovaj parametar nema vrijednost',
  /** Shown in the params form when the query does not parse */
  'vision.params-form.syntax-error':
    'Upit se ne može parsirati, pa su njegovi parametri navedeni bez tipova.',
  /** In the details tooltip of a params form field: the type of value the query expects */
  'vision.params-form.type-detail': 'tip: {{type}}',
  /** Type hint of a params form field: any JSON value */
  'vision.params-form.type.any': 'bilo koja JSON vrijednost',
  /** Type hint of a params form field: true or false */
  'vision.params-form.type.boolean': 'true ili false',
  /** Type hint of a params form field: an ISO 8601 date and time */
  'vision.params-form.type.datetime': 'datum i vrijeme (ISO 8601)',
  /** Type hint of a params form field: a document ID */
  'vision.params-form.type.document-id': 'ID dokumenta',
  /** Type hint of a params form field: one of the workspace's document types */
  'vision.params-form.type.document-type': 'tip dokumenta',
  /** Type hint of a params form field: a whole number */
  'vision.params-form.type.integer': 'cijeli broj',
  /** Type hint of a params form field: a list of values */
  'vision.params-form.type.list': 'popis, svaki {{type}}',
  /** Type hint of a params form field: a number with a largest value */
  'vision.params-form.type.max': '{{type}}, najviše {{max}}',
  /** Type hint of a params form field: a number with a smallest value */
  'vision.params-form.type.min': '{{type}}, najmanje {{min}}',
  /** Type hint of a params form field: a number */
  'vision.params-form.type.number': 'broj',
  /** Type hint of a params form field: an object whose keys the query reads */
  'vision.params-form.type.object': 'objekt',
  /** Type hint of a params form field: one of the values the schema allows */
  'vision.params-form.type.options': '{{type}}, jedna od mogućih vrijednosti (ukupno: {{count}})',
  /** Type hint of a params form field: a number between a smallest and a largest value */
  'vision.params-form.type.range': '{{type}}, od {{min}} do {{max}}',
  /** Type hint of a params form field: text */
  'vision.params-form.type.string': 'tekst',
  /** Accessible label of the info icon by the unused params heading, about where types come from */
  'vision.params-form.types-details': 'O tipovima parametara',
  /** Heading of the params the query does not use, listed in the params form */
  'vision.params-form.unused': 'Upit ih ne koristi',
  /** Before the expressions that use a param, in the params form */
  'vision.params-form.used-in': 'Koristi se u',
  /** Accessible label of the `…` menu next to the params view tabs */
  'vision.params.actions': 'Radnje s parametrima',
  /** Accessible label of the button next to the params view tabs that copies the params */
  'vision.params.copy': 'Kopiraj parametre',
  /** Accessible name of the params JSON editor */
  'vision.params.editor': 'Parametri upita, JSON',
  /** Menu item in the params `…` menu exporting TypeScript types for the params */
  'vision.params.export-typescript': 'Izvezi TypeScript…',
  /** Tooltip of the params export menu items when the query uses no params */
  'vision.params.export-unavailable':
    'Upit ne koristi parametre za koje bi se mogli izvesti tipovi',
  /** Menu item in the params `…` menu exporting a Zod schema for the params */
  'vision.params.export-zod': 'Izvezi Zod…',
  /** Note at the top of the dialog exporting types for the params */
  'vision.params.export.source':
    'Zaključeno iz načina na koji upit koristi svaki parametar, prema shemi radnog prostora, na isti način na koji ih tipizira obrazac parametara.',
  /** Shown in the params export dialog when the workspace schema could not be read */
  'vision.params.export.source-no-schema':
    'Zaključeno iz načina na koji upit koristi svaki parametar. Shema radnog prostora nije se mogla pročitati, pa su parametri uspoređeni s poljima tipizirani samo onoliko koliko upit to određuje.',
  /** Caution in the params export dialog when the query does not parse */
  'vision.params.export.syntax-error':
    'Upit se ne može parsirati, pa su njegovi parametri tipizirani kao unknown dok se ne popravi.',
  /** Title of the dialog exporting TypeScript types for the params */
  'vision.params.export.title-typescript': 'Izvezi parametre kao TypeScript',
  /** Title of the dialog exporting a Zod schema for the params */
  'vision.params.export.title-zod': 'Izvezi parametre kao Zod',
  /** Accessible label of the button next to the params view menu that reformats the params JSON */
  'vision.params.format': 'Formatiraj parametre',
  /** Accessible label of the params view dropdown, with the view it shows such as JSON */
  'vision.params.view.button': 'Uredi parametre kao: {{view}}',
  /** Menu item editing the params as a form inferred from the query */
  'vision.params.view.form': 'Obrazac',
  /** Menu item editing the params as JSON */
  'vision.params.view.json': 'JSON',
  /** Accessible label of the menu switching how the params are edited */
  'vision.params.view.label': 'Uredi parametre kao',
  /** Toast shown after a query URL was pasted and loaded into the tab */
  'vision.paste.parsed': 'Upit je učitan iz zalijepljenog URL-a',
  /** Toast shown after a curl command for a query was pasted and loaded into the tab */
  'vision.paste.parsed-curl': 'Upit je učitan iz zalijepljene cURL naredbe',
  /** Toast shown when a pasted URL used a content variant the tab does not send */
  'vision.paste.unavailable-variant':
    'Zalijepljeni URL koristio je varijantu "{{variant}}"; odaberite je u navigacijskoj traci da biste pokrenuli upit s njom.',
  /** Toast shown when the dataset of a pasted URL is not available here */
  'vision.paste.unknown-dataset':
    'Dataset "{{dataset}}" iz zalijepljenog URL-a ovdje nije dostupan, zadržava se trenutni.',
  /** Toast shown when the perspective of a pasted URL cannot be used */
  'vision.paste.unsupported-perspective':
    'Perspektiva u zalijepljenom URL-u ovdje nije podržana, zadržava se trenutačna.',
  /** Toast shown when a pasted URL used a content variant, but this workspace has variants switched off */
  'vision.paste.variants-disabled':
    'Zalijepljeni URL koristio je varijantu „{{variant}}“; u ovom je radnom prostoru isključeno korištenje varijanti, pa se upit izvršava bez nje.',
  /** Accessible label for the query actions menu */
  'vision.query.actions': 'Radnje upita',
  /** Tooltip when automatic refetching is not available for the API version */
  'vision.query.auto-refetch.unsupported':
    'Automatsko ponovno dohvaćanje zahtijeva API verziju v2021-03-25 ili noviju.',
  /** Accessible label of the button in the query editor's corner that copies the query */
  'vision.query.copy': 'Kopiraj upit',
  /** Accessible name of the query editor */
  'vision.query.editor': 'GROQ upit',
  /** Menu item opening the export query dialog */
  'vision.query.export': 'Izvezi upit…',
  /** Accessible label of the button in the query editor's corner that reformats the query */
  'vision.query.format': 'Formatiraj upit',
  /** Toast shown when the query could not be reformatted */
  'vision.query.prettify.failed': 'Upit nije moguće formatirati',
  /** The Fetch button while a fetch is running, stopping it; paired with Stop live */
  'vision.query.stop': 'Zaustavi',
  /** Tooltip and accessible label of the Stop button, which stops the running fetch only */
  'vision.query.stop.description': 'Zaustavi dohvaćanje',
  /**
   * Button next to Fetch in the classic tool that switches to the redesigned one
   * @deprecated no longer in use
   */
  'vision.redesign.try': 'Isprobajte novi dizajn',
  /**
   * Tooltip of the button next to Fetch in the classic tool that switches to the redesign
   * @deprecated no longer in use
   */
  'vision.redesign.try.description':
    'Prijeđite na redizajnirani Vision, u beta verziji. U bilo kojem trenutku možete se vratiti iz njegove bočne trake.',
  /** Empty state of the response panel before anything was fetched */
  'vision.response.empty': 'Još ništa nije dohvaćeno',
  /** Label for the payload size in the response tab */
  'vision.response.payload-size': 'Veličina podataka',
  /** Label for the sync tags in the response tab */
  'vision.response.sync-tags': 'Sync tagovi',
  /** Shown when the response carried no sync tags */
  'vision.response.sync-tags.none': 'Nema sync tagova u odgovoru',
  /** Tooltip of a sync tag that stands for the whole of another dataset, read through a cross-dataset reference */
  'vision.response.sync-tags.other-dataset':
    'Ovaj tag obuhvaća cijeli dataset „{{dataset}}“, čitan putem reference između dataseta. Uz Sanity Live ili live fetch, svaka promjena u tom datasetu pokreće ponovno dohvaćanje.',
  /** Under the sync tags when some of them stand for nothing the lookup could find */
  'vision.response.sync-tags.partly-resolved':
    'Broj oznaka sinkronizacije koje nije bilo moguće razriješiti: {{count}} od {{total}}. Prikazane su u izvornom obliku.',
  /** Under the sync tags when looking up what they stand for failed */
  'vision.response.sync-tags.resolve-failed': 'Nije moguće razriješiti sync tagove: {{message}}',
  /** Under the sync tags while the lookup of what they stand for is running */
  'vision.response.sync-tags.resolving': 'Razrješavanje sync tagova…',
  /** Tooltip of the Sync tags label while it shows what the tags stand for */
  'vision.response.sync-tags.show-raw': 'Prikaži sync tagove onakvima kakvi su stigli',
  /** Tooltip of the Sync tags label while it shows the tags as they came */
  'vision.response.sync-tags.show-resolved': 'Prikaži što sync tagovi predstavljaju',
  /** Tooltip of a sync tag the lookup could not resolve */
  'vision.response.sync-tags.unresolved':
    'Nije razriješeno: nijedan tip, slug, dokument ili dataset koje upit uspoređuje ili čita nije odgovorio ovim tagom unutar {{budget}} pokušaja pretraživanja.',
  /** Tooltip of the sync tag that stands for the whole dataset, the `*` or `ALL` tag */
  'vision.response.sync-tags.wildcard':
    'Ovaj tag obuhvaća cijeli dataset. Uz Sanity Live ili live fetch, svaka promjena u datasetu pokreće ponovno dohvaćanje.',
  /** Under the query URL when the request went out as a POST body rather than that URL */
  'vision.response.url.sent-as-post':
    'Poslano kao POST tijelo: upit i parametri su predugi za URL, pa ih je @sanity/client poslao kao JSON. Lijepljenjem ovog URL-a u Vision upit se i dalje učitava.',
  /** Toast shown after the whole result was copied from the result tree or graph */
  'vision.result.copied': 'Rezultat je kopiran u međuspremnik',
  /** Toast shown after a value in the result was copied, with its path such as [0].author.name */
  'vision.result.copied-value': 'Kopirano: {{path}}',
  /**
   * Button in the result's action bar copying the result as JSON
   * @deprecated no longer in use
   */
  'vision.result.copy': 'Kopiraj rezultat',
  /** Button next to each property in the result tree, copying its value */
  'vision.result.copy-value': 'Kopiraj vrijednost',
  /** Toast confirming the document list copied a document's ID */
  'vision.result.documents.copied-id': 'Kopirano: {{id}}',
  /** Button on a row of the document list copying the document's ID */
  'vision.result.documents.copy-id': 'Kopiraj ID',
  /** Empty state of a document list whose result lists no documents */
  'vision.result.documents.empty': 'Rezultat ne sadrži nijedan dokument',
  /** Button in the document list that has Agent Actions change the query for the list to show it */
  'vision.result.documents.fit': 'Ažuriraj upit pomoću umjetne inteligencije',
  /** Shown beside the button over a list whose rows lack attributes the list shows, which it names */
  'vision.result.documents.fit.description':
    'Ovi retci nemaju: {{fields}}. Agent Actions može ih dodati u upit, uz zadržavanje filtra i komentara; svaki pokušaj troši jedan AI kredit.',
  /** Shown under the expected shape when the result is not a document list */
  'vision.result.documents.fit.description-invalid':
    'Agent Actions može promijeniti upit tako da navodi dokumente, uz zadržavanje filtra i komentara; svaki pokušaj troši jedan AI kredit.',
  /** Shown when the query could not be changed for the document list, above the reason */
  'vision.result.documents.fit.failed': 'Upit nije bilo moguće ažurirati',
  /** Shown while the first attempt at the query for the document list is written */
  'vision.result.documents.fit.progress': 'Ažuriranje upita za popis…',
  /** Shown when some items of the result have no _id, with how many and how many items there are */
  'vision.result.documents.invalid.missing-id':
    'Broj stavki bez polja _id: {{count}} od {{total}}, pa ih prikaz Dokumenti ne može navesti. Polje _id je obavezno. _type, title, subtitle i media nisu obavezni. Očekivani oblik:',
  /** Shown when the result is not an array, so Documents cannot list it */
  'vision.result.documents.invalid.not-array':
    'Ovaj rezultat nije niz pa ga Documents ne može prikazati. Polje _id je obavezno. Polja _type, title, subtitle i media nisu obavezna. Očekivani oblik:',
  /** Button on a row of the document list opening the document in a new browser tab */
  'vision.result.documents.open-new-tab': 'Otvori u novoj kartici',
  /** Tooltip and accessible label of the button after an `_id` or `_ref` in the result tree, opening that document */
  'vision.result.edit-document': 'Uredi dokument',
  /** Accessible name of the read-only editor showing the result as JSON */
  'vision.result.editor': 'Rezultat, JSON',
  /** Empty state of the result view */
  'vision.result.empty': 'Pokrenite upit da biste ovdje vidjeli njegov rezultat',
  /** Menu item saving the result as a CSV file */
  'vision.result.export-csv': 'Spremi kao CSV…',
  /** Menu item saving the result as a JSON file */
  'vision.result.export-json': 'Spremi kao JSON…',
  /** Menu item opening the TypeScript export dialog */
  'vision.result.export-typescript': 'Izvezi TypeScript…',
  /** Menu item opening the Zod export dialog */
  'vision.result.export-zod': 'Izvezi Zod…',
  /** Button on a graph node hiding the objects and arrays it holds */
  'vision.result.graph.collapse': 'Sakrij sadržano',
  /** Button on a collapsed graph node showing the objects and arrays it holds again */
  'vision.result.graph.expand': 'Prikaži sadržane objekte i nizove ({{count}})',
  /** Button fitting the whole graph in view */
  'vision.result.graph.fit': 'Prilagodi prikazu',
  /** Accessible label of the graph, saying how to move around in it */
  'vision.result.graph.label':
    'Graf rezultata: povucite za pomicanje, kotačićem za zumiranje; kada je u fokusu, tipke sa strelicama pomiču, + i - zumiraju, 0 prilagođava prikazu',
  /** Ends the note on a graph that leaves part of this result out */
  'vision.result.graph.left-out-hint': 'Prikazi stabla i JSON-a prikazuju sve.',
  /** The last row of a graph node with more entries than it lists */
  'vision.result.graph.more': '… još {{count}}',
  /** Note on a graph of a result with more objects and arrays than it draws */
  'vision.result.graph.node-limit': 'Prikazano je samo prvih {{nodes}} objekata i nizova.',
  /**
   * Note on a graph whose objects or arrays have more entries than it lists; the nodes are the
   * ones in this result, each with its number of entries
   */
  'vision.result.graph.partial': 'Navedeno je samo prvih {{rows}} unosa za {{nodes}}.',
  /** After the objects and arrays the note names, how many more list only their first entries */
  'vision.result.graph.partial.more': 'i još {{count}}',
  /** An object or array in the note, with how many entries it has (always more than listed) */
  'vision.result.graph.partial.node': '{{name}} ({{entries}} unosa)',
  /** Title of the graph node of the result itself */
  'vision.result.graph.root': 'rezultat',
  /** Button zooming into the graph */
  'vision.result.graph.zoom-in': 'Povećaj',
  /** Button zooming out of the graph */
  'vision.result.graph.zoom-out': 'Smanji',
  /** Tooltip and accessible label of the result header's menu of export and save options */
  'vision.result.more-actions': 'Više radnji',
  /** Accessible label of the result view dropdown, with the view it shows such as JSON */
  'vision.result.view.button': 'Prikaz rezultata: {{view}}',
  /** View listing a result shaped `*[]{_id, _type, title?, subtitle?, media?}` as document previews */
  'vision.result.view.documents': 'Dokumenti',
  /** View showing the result as a graph of its objects and arrays */
  'vision.result.view.graph': 'Graf',
  /** View showing the result as indented JSON text, to select and copy from */
  'vision.result.view.json': 'JSON',
  /** Accessible label of the menu that switches how the result shows */
  'vision.result.view.label': 'Prikaz rezultata',
  /** View showing the result as a tree to browse */
  'vision.result.view.tree': 'Stablo',
  /** Empty state of the Shared tabs and Restore tabs drawers when the search matches nothing */
  'vision.saved.empty-search': 'Nijedna kartica ne odgovara vašem pretraživanju',
  /** Toast shown when a shared link names an API version that does not exist */
  'vision.saved.link-invalid-api-version':
    'Ovu zajedničku poveznicu nije moguće otvoriti: "{{apiVersion}}" nije valjana verzija API-ja.',
  /** Toast shown when a shared link has a parameter whose value is not valid JSON */
  'vision.saved.link-invalid-params':
    'Ovu zajedničku poveznicu nije moguće otvoriti: vrijednost parametra "{{param}}" nije valjan JSON.',
  /** Toast shown when a shared link carries no query */
  'vision.saved.link-missing-query': 'Ovu zajedničku poveznicu nije moguće otvoriti: nema upit.',
  /** Toast shown when a shared link is not the URL of a Content Lake query */
  'vision.saved.link-not-a-query-url':
    'Ovu zajedničku poveznicu nije moguće otvoriti: nije URL upita.',
  /** Menu item loading a shared tab into the active tab */
  'vision.saved.load-in-current-tab': 'Učitaj u trenutačnu karticu',
  /** Menu item opening a shared tab in a new tab */
  'vision.saved.open-in-new-tab': 'Otvori u novoj kartici',
  /** Toast shown when saved queries were opened as tabs, which happens once in each browser */
  'vision.saved.opened-as-tabs': 'Broj spremljenih upita otvorenih u karticama: {{count}}',
  /** Menu item renaming a shared tab */
  'vision.saved.rename': 'Preimenuj',
  /** Toast shown when an opened shared tab used a content variant the tab does not send */
  'vision.saved.unavailable-variant':
    'Ova zajednička kartica koristila je varijantu "{{variant}}"; odaberite je na navigacijskoj traci da biste pokrenuli upit s njom.',
  /** Toast shown when an opened shared tab names a dataset that is not available here */
  'vision.saved.unknown-dataset':
    'Dataset "{{dataset}}" ove zajedničke kartice ovdje nije dostupan, zadržava se trenutačni.',
  /** Toast shown when an opened shared tab used a content variant, but this workspace has variants switched off */
  'vision.saved.variants-disabled':
    'Ova zajednička kartica koristila je varijantu "{{variant}}"; u ovom je radnom prostoru isključen rad s varijantama pa se upit izvodi bez nje.',
  /** Completion detail of a document type name without a title, in `_type == "…"` */
  'vision.schema.editor.document-type': 'Vrsta dokumenta',
  /** Under a field's type in its completion info and hover: the schema types that declare it */
  'vision.schema.editor.field-of': 'Polje tipa {{types}}',
  /** Link at the end of an operator's hover documentation in the query editor */
  'vision.schema.editor.operator-reference': 'Referenca GROQ operatora',
  /** Under a param's type in its hover, when the params give it no value yet */
  'vision.schema.editor.param-not-set':
    'U parametrima još nema vrijednosti; očekuje se prema načinu na koji ga upit koristi',
  /** Under a param's type in its hover: the type is its value in the params */
  'vision.schema.editor.param-value': 'Njegova vrijednost u parametrima',
  /** Completion detail of the fields every document or reference has (`_id`, `_ref`) */
  'vision.schema.editor.system-field': 'Sistemsko polje',
  /** Explains the settings that switch Vision's AI features off */
  'vision.settings.ai.description':
    'Ove značajke pišu pomoću Sanity Agent Actions i troše AI kredite vaše organizacije. Isključite one koje ne želite; odabir se sprema u ovom pregledniku.',
  /** Switch in the settings for editing queries with Agent Actions */
  'vision.settings.ai.edit-query': 'Uređivanje upita',
  /** Description of the switch for editing queries with Agent Actions */
  'vision.settings.ai.edit-query.description': 'Uredi mijenja upit prema vašem opisu.',
  /** Switch in the settings that turns every AI feature on or off */
  'vision.settings.ai.enabled': 'Koristi AI značajke',
  /** Switch in the settings for explaining queries with Agent Actions */
  'vision.settings.ai.explain-query': 'Objašnjavanje upita',
  /** Description of the switch for explaining queries with Agent Actions */
  'vision.settings.ai.explain-query.description':
    'Objasni mi ovo u ploči Objasni. Plan upita ostaje dostupan.',
  /** Switch in the settings for fixing lint problems with Agent Actions */
  'vision.settings.ai.fix-lint': 'Ispravljanje lint problema',
  /** Description of the switch for fixing lint problems with Agent Actions */
  'vision.settings.ai.fix-lint.description':
    'Ispravi pomoću AI-ja u ploči Lint ispravlja probleme koje je linter pronašao.',
  /** Switch in the settings for generating mutations with Agent Actions */
  'vision.settings.ai.generate-mutations': 'Generiranje mutacija',
  /** Description of the switch for generating mutations with Agent Actions */
  'vision.settings.ai.generate-mutations.description':
    'Generiraj u ploči Mutate piše mutacije prema opisu.',
  /** Switch in the settings for generating queries with Agent Actions */
  'vision.settings.ai.generate-query': 'Generiranje upita',
  /** Description of the switch for generating queries with Agent Actions */
  'vision.settings.ai.generate-query.description': 'Generiraj piše upit prema opisu.',
  /** Title of the settings that switch Vision's AI features off */
  'vision.settings.ai.title': 'AI značajke',
  /** Button in the settings dialog that clears the stored state */
  'vision.settings.clear-storage': 'Očisti pohranu',
  /** Confirmation button for clearing the storage */
  'vision.settings.clear-storage.confirm': 'Da, očisti pohranu',
  /** Explanation of what clearing the storage does */
  'vision.settings.clear-storage.description':
    'Briše biblioteku funkcija i zatvorene kartice te vraća otvorene kartice i ove zadane postavke na početno u ovom pregledniku. Dijeljene kartice se zadržavaju.',
  /** Toast shown after the storage was cleared */
  'vision.settings.clear-storage.success': 'Pohrana očišćena',
  /** Explanation at the top of the settings dialog */
  'vision.settings.description':
    'Zadane postavke za nove kartice. Otvorene kartice zadržavaju vlastite opcije.',
  /** Switch in the settings that reformats a prettified query when the query editor is resized */
  'vision.settings.editor.auto-format-on-resize':
    'Automatski formatiraj GROQ pri promjeni veličine',
  /** Description of the switch that reformats a prettified query when the query editor is resized */
  'vision.settings.editor.auto-format-on-resize.description':
    'Kad uređivač upita postane širi ili uži, upit raspoređen pomoću Prettify ponovno se raspoređuje prema novoj širini. Upiti koje ste sami formatirali ostaju kakvi jesu.',
  /** Title of the settings section about the query editor */
  'vision.settings.editor.title': 'Uređivač upita',
  /** Explains the settings that pick the snippets of the Export query dialog and their order */
  'vision.settings.export-snippets.description':
    'Isječci koje dijalog Izvezi upit nudi, kao kartice ovim redoslijedom. Isključite one koje ne koristite; odabir se sprema u ovom pregledniku.',
  /** Accessible label of the button that moves an export snippet one tab later */
  'vision.settings.export-snippets.move-down': 'Premjesti {{snippet}} prema dolje',
  /** Accessible label of the button that moves an export snippet one tab earlier */
  'vision.settings.export-snippets.move-up': 'Premjesti {{snippet}} prema gore',
  /** Button that shows every export snippet again, in the default order */
  'vision.settings.export-snippets.reset': 'Vrati na zadano',
  /** Title of the settings that pick the snippets of the Export query dialog */
  'vision.settings.export-snippets.title': 'Isječci za izvoz',
  /** Explains the setting listing the fields left out of History diffs */
  'vision.settings.history-diff.description':
    'Jedna putanja polja po retku. Putanja se podudara na bilo kojoj dubini rezultata, pa _rev skriva reviziju svakog dokumenta u njemu. Svaka razlika ih i dalje može prikazati.',
  /** Button restoring the default fields left out of History diffs */
  'vision.settings.history-diff.reset': 'Vrati na zadane vrijednosti',
  /** Label of the setting listing the fields left out of History diffs */
  'vision.settings.history-diff.title': 'Polja skrivena iz razlika u povijesti',
  /** Switch in the settings that lets the Sync tags row show what each tag stands for */
  'vision.settings.response.resolve-sync-tags': 'Razriješi sync tagove',
  /** Description of the switch that lets the Sync tags row show what each tag stands for */
  'vision.settings.response.resolve-sync-tags.description':
    'Prikaži dokumente koje svaki sync tag u panelu Odgovor predstavlja: svaki dokument, tip, id ili slug. Kliknite Sync tagovi za prelazak na tagove u izvornom obliku. Pronalaženje dokumenata šalje nekoliko dodatnih upita na dataset iz kojeg je odgovor stigao.',
  /** Title of the settings section about the Response panel */
  'vision.settings.response.title': 'Panel odgovora',
  /** Switch in the settings that turns the Content Source Map features on */
  'vision.settings.source-map.enabled': 'Značajke Content Source Map',
  /** Description of the switch in the settings that turns the Content Source Map features on */
  'vision.settings.source-map.enabled.description':
    'Prikazuje opciju "Uključi content source map" i karticu Content Source Map. Dok je isključeno, upiti i isječci Izvezi upit nikada ne traže source map.',
  /** Label of the setting picking the `resultSourceMap` value queries send */
  'vision.settings.source-map.format': 'Format source mapa',
  /** Option of the content source map format setting: `resultSourceMap: true` */
  'vision.settings.source-map.format.default': 'Standardno (true)',
  /** Description of the setting picking the `resultSourceMap` value queries send */
  'vision.settings.source-map.format.description':
    'Vrijednost resultSourceMap koja se šalje kad god upit traži source map: s uključenom opcijom "Uključi content source map", u Dohvati source map i u isječcima Izvezi upit.',
  /** Option of the content source map format setting: `resultSourceMap: 'withKeyArraySelector'` */
  'vision.settings.source-map.format.with-key-array-selector':
    'Stavke polja po _key (withKeyArraySelector)',
  /** Title of the settings section about Content Source Maps */
  'vision.settings.source-map.title': 'Content Source Map',
  /** Title of the settings dialog */
  'vision.settings.title': 'Postavke',
  /** Empty state of the shared tabs panel */
  'vision.shared.empty':
    'Još nema dijeljenih kartica. Da biste neku podijelili sa svima koji koriste ovaj dataset, upotrijebite Podijeli karticu u izborniku Više radnji iznad njezina upita.',
  /** Shortcut description: close dialogs and menus */
  'vision.shortcuts.close': 'Zatvori dijaloge i izbornike',
  /** Shortcut description: close the query tab that is showing */
  'vision.shortcuts.close-tab': 'Zatvori trenutačnu karticu',
  /** Shortcut that lists the functions matching the name being typed in the query editor */
  'vision.shortcuts.complete': 'Dovrši naziv funkcije',
  /** Shortcut description: copy the query, or the params while they have focus */
  'vision.shortcuts.copy-query': 'Kopiraj upit ili parametre dok su u fokusu',
  /** Shortcut that turns the selected projection, or the one around the cursor, into a custom function */
  'vision.shortcuts.extract-function': 'Izdvoji projekciju na kursoru u funkciju',
  /** Shortcut description: run the query */
  'vision.shortcuts.fetch': 'Dohvati upit',
  /**
   * Note under the editor shortcuts in the keyboard shortcuts dialog. Tab indents inside the code
   * editors, so the keyboard needs another way out of them
   */
  'vision.shortcuts.leave-editor':
    'Tab uvlači redak unutar uređivača. Da biste tipkovnicom napustili uređivač, pritisnite Esc, a zatim unutar dvije sekunde Tab ili Shift+Tab.',
  /** Shortcut description: open a new query tab */
  'vision.shortcuts.new-tab': 'Otvori novu karticu',
  /** Shortcut description: move the cursor to the next lint finding in the query editor */
  'vision.shortcuts.next-finding': 'Skoči na sljedeći lint nalaz',
  /** Shortcut description: show the query tab after the current one, the first after the last */
  'vision.shortcuts.next-tab': 'Idi na sljedeću karticu',
  /** Shortcut description: reformat the query, or the params JSON while it has focus */
  'vision.shortcuts.prettify': 'Formatiraj upit ili JSON parametara dok je u fokusu',
  /** Shortcut description: show the query tab before the current one, the last before the first */
  'vision.shortcuts.previous-tab': 'Idi na prethodnu karticu',
  /**
   * Note under the tab shortcuts in the keyboard shortcuts dialog. Browsers keep VS Code's keys
   * for their own tabs, except in an app window, which has none; `keys` lists them, eg "⌘+N, ⌘+W"
   */
  'vision.shortcuts.tabs-app-window':
    'VS Codeove vlastite tipke za kartice rade i u prozoru instalirane aplikacije: {{keys}}',
  /** Title of the keyboard shortcuts dialog */
  'vision.shortcuts.title': 'Tipkovni prečaci',
  /** Sidebar item and drawer title for the tabs closed in the last 30 days, which can be reopened */
  'vision.sidebar.closed-tabs': 'Vrati kartice',
  /** Sidebar toggle: show icons only */
  'vision.sidebar.collapse': 'Sažmi bočnu traku',
  /** Sidebar toggle: show labels next to the icons */
  'vision.sidebar.expand': 'Proširi bočnu traku',
  /** Accessible label for the sidebar navigation */
  'vision.sidebar.label': 'Vision bočna traka',
  /** Sidebar item opening the settings dialog */
  'vision.sidebar.settings': 'Postavke',
  /** Sidebar item and drawer title for shared tabs, the tabs stored as shared queries */
  'vision.sidebar.shared-queries': 'Dijeljene kartice',
  /** Sidebar item opening the keyboard shortcuts dialog */
  'vision.sidebar.shortcuts': 'Tipkovni prečaci',
  /** Accessible name of the read-only editor showing the content source map as JSON */
  'vision.source-map.editor': 'Content source map, JSON',
  /** Empty state of the content source map panel */
  'vision.source-map.empty': 'Ovaj odgovor nema content source map.',
  /** Empty state of the content source map panel after "Fetch source map" came back without one */
  'vision.source-map.empty-after-fetch': 'Upit je vraćen bez content source map.',
  /** Button in the content source map panel that runs the query once with a source map */
  'vision.source-map.fetch': 'Dohvati source map',
  /** Explains the "Fetch source map" button */
  'vision.source-map.fetch.description':
    'Jednom izvršava upit sa source map, samo za ovu karticu. Rezultat i vaše opcije ostaju nepromijenjeni.',
  /** Shown when "Fetch source map" failed; `message` is the error */
  'vision.source-map.fetch.error': 'Dohvaćanje source map nije uspjelo: {{message}}',
  /** Explains the "Include content source map" option, next to the button that shows it */
  'vision.source-map.include-hint':
    'Da biste source map dobili pri svakom dohvaćanju, uključite "Include content source map" u Opcijama. Tada će ga zatražiti i isječci za izvoz upita.',
  /** Beside the content source map's view menu, when the map came from "Fetch source map" */
  'vision.source-map.one-off': 'Dohvaćeno jednom, do sljedećeg dohvaćanja',
  /** Button in the content source map panel that opens Options on "Include content source map" */
  'vision.source-map.show-option': 'Prikaži opciju',
  /** Accessible label of the divider between the result and the response details panel */
  'vision.split.bottom-panel':
    'Promijenite veličinu panela s detaljima odgovora: povucite ili koristite tipke sa strelicama; Home i End idu do granica, Enter resetira',
  /** Accessible label of the divider between the query editor and the params */
  'vision.split.query-params':
    'Promijenite veličinu upita i parametara: povucite ili koristite tipke sa strelicama; Home i End idu do granica, Enter resetira',
  /** Accessible label of the divider between the query editor and the request details panel */
  'vision.split.request-bottom-panel':
    'Promijenite veličinu panela s detaljima zahtjeva: povucite ili koristite tipke sa strelicama; Home i End idu do granica, Enter resetira',
  /** Accessible label of the divider between the request and response panes */
  'vision.split.request-response':
    'Promijenite veličinu panela zahtjeva i odgovora: povucite ili koristite tipke sa strelicama; Home i End idu do granica, Enter resetira',
  /** Toast shown when the tab being shared is the same query as one already shared */
  'vision.tabs.already-shared': 'Ova je kartica već podijeljena',
  /** Accessible label for the button closing a query tab */
  'vision.tabs.close-tab': 'Zatvori karticu',
  /** Accessible label for the list of query tabs */
  'vision.tabs.label': 'Kartice upita',
  /** Accessible label for the button opening a new query tab */
  'vision.tabs.new-tab': 'Nova kartica',
  /**
   * Menu item sharing a tab with everyone using the dataset, or sharing a shared tab again after
   * it changed, and the title of the dialog confirming a first share
   */
  'vision.tabs.share': 'Podijeli karticu',
  /** Toast shown when sharing a tab failed */
  'vision.tabs.share-failed': 'Kartica se nije mogla podijeliti',
  /** Toast shown when a tab was shared */
  'vision.tabs.share-success': 'Kartica je podijeljena',
  /** Toast shown when a shared tab was shared again, replacing what was shared */
  'vision.tabs.share-update-success': 'Podijeljena kartica je ažurirana',
  /** Accessible label of the icon marking a tab the user shared */
  'vision.tabs.shared': 'Podijeljena kartica',
  /** Toast shown when edits to a shared tab could not be saved, so they are undone */
  'vision.tabs.sync-failed': 'Vaše izmjene podijeljene kartice nije bilo moguće spremiti',
  /** Placeholder of the input renaming a tab */
  'vision.tabs.title-placeholder': 'Naslov kartice',
  /** Menu item that stops sharing a tab: the tab stays open, only for the user who shared it */
  'vision.tabs.unshare': 'Prekini dijeljenje kartice',
  /** Toast shown when unsharing a tab failed */
  'vision.tabs.unshare-failed': 'Nije moguće prekinuti dijeljenje kartice',
  /** Toast shown when a tab was unshared */
  'vision.tabs.unshare-success': 'Dijeljenje kartice je prekinuto',
  /** Title of a tab whose query is still empty */
  'vision.tabs.untitled': 'Upit bez naslova',
  /** Title the browser shows for the WebMCP tool that lints a query */
  'vision.webmcp.check-query': 'Provjeri GROQ upit u Visionu',
  /** Title the browser shows for the WebMCP tool that describes the workspace schema */
  'vision.webmcp.describe-schema': 'Opiši shemu u Visionu',
  /** Title the browser shows for the WebMCP tool that returns a query plan */
  'vision.webmcp.explain-query': 'Objasni GROQ upit u Visionu',
  /** Title the browser shows for the WebMCP tool that reads the active Vision tab */
  'vision.webmcp.get-state': 'Pročitaj otvorenu Vision karticu',
  /** Title the browser shows for the WebMCP tool that opens a query in a new tab */
  'vision.webmcp.open-query': 'Otvori GROQ upit u Visionu',
  /** Title the browser shows for the WebMCP tool that runs mutations as a dry run */
  'vision.webmcp.preview-mutations': 'Pregled mutacija u alatu Vision',
  /** Title the browser shows for the WebMCP tool that runs a query */
  'vision.webmcp.run-query': 'Pokreni GROQ upit u alatu Vision',
})
