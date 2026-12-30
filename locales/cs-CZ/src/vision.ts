import {removeUndefinedLocaleResources} from 'sanity'

export default removeUndefinedLocaleResources({
  /** Label for action "Copy to clipboard", tied to the "Query URL" field. Also used for accessibility purposes on button */
  'action.copy-url-to-clipboard': 'Kopírovat do schránky',
  /**
   * Label for deleting a query
   * @deprecated no longer in use
   */
  'action.delete': 'Smazat',
  /**
   * Label for editing a query's title
   * @deprecated no longer in use
   */
  'action.edit-title': 'Upravit název',
  /**
   * Label for stopping an ongoing listen operation
   * @deprecated no longer in use
   */
  'action.listen-cancel': 'Zastavit',
  /**
   * Label for setting up a listener
   * @deprecated no longer in use
   */
  'action.listen-execute': 'Poslouchat',
  /**
   * Label for query loading table
   * @deprecated no longer in use
   */
  'action.load-queries': 'Načíst dotazy',
  /**
   * Label for loading a query
   * @deprecated no longer in use
   */
  'action.load-query': 'Načíst dotaz',
  /** Label for cancelling an ongoing query */
  'action.query-cancel': 'Zrušit',
  /** Label for executing the query, eg doing a fetch */
  'action.query-execute': 'Načíst',
  /**
   * Label for saving a query
   * @deprecated no longer in use
   */
  'action.save-personal-copy': 'Uložit osobní kopii',
  /**
   * Label for saving a personal query
   * @deprecated no longer in use
   */
  'action.save-personal-query': 'Uložit jako osobní',
  /**
   * Label for saving a query
   * @deprecated no longer in use
   */
  'action.save-query': 'Uložit dotaz',
  /**
   * Label for saving a shared query
   * @deprecated no longer in use
   */
  'action.save-shared-query': 'Uložit jako sdílený',
  /**
   * Label for unsharing a query
   * @deprecated no longer in use
   */
  'action.unshare': 'Zrušit sdílení',
  /**
   * Label for updating a query
   * @deprecated no longer in use
   */
  'action.update': 'Aktualizovat',

  /**
   * Label for actions user can take
   * @deprecated no longer in use
   */
  'label.actions': 'Akce',
  /**
   * Label for all saved queries
   * @deprecated no longer in use
   */
  'label.all': 'Vše',
  /**
   * Label for saved queries that have been edited
   * @deprecated no longer in use
   */
  'label.edited': 'Upraveno',
  /**
   * Some features has a "New" label indicating that the feature was recently introduced.
   * This defines what the text of that label is. Keep it short and sweet.
   * @deprecated no longer in use
   */
  'label.new': 'Nové',
  /**
   * Label for query type "personal"
   * @deprecated no longer in use
   */
  'label.personal': 'Osobní',
  /**
   * Label for savedAt date
   * @deprecated no longer in use
   */
  'label.saved-at': 'Uloženo v',
  /**
   * Saved queries
   * @deprecated no longer in use
   */
  'label.saved-queries': 'Uložené dotazy',
  /** Search queries */
  'label.search-queries': 'Hledat dotazy',
  /** Share query */
  'label.share': 'Sdílet',
  /**
   * Label for query type "shared"
   * @deprecated no longer in use
   */
  'label.shared': 'Sdílené',
  /**
   * Label for saved query type "team"
   * @deprecated no longer in use
   */
  'label.team': 'Tým',
  /** Label for untitled query fallback */
  'label.untitled-query': 'Bez názvu',

  /** Error message for when the "Params" input are not a valid json */
  'params.error.params-invalid-json': 'Parametry nejsou platný JSON',
  /** Label for "Params" (parameters) editor/input */
  'params.label': 'Parametry',

  /** Label for 'Column' indicator when there is an error within the query */
  'query.error.column': 'Sloupec',
  /** Label for 'Line' indicator when there is an error within the query */
  'query.error.line': 'Řádek',
  /** Extra explanation when a 400 is returned for a release perspective on an old API version */
  'query.error.unsupported-release-perspective':
    'Tato verze API nepodporuje komplexní perspektivy. Použijte verzi {{apiVersion}} nebo novější.',
  /** Extra explanation when a 400 is returned for a variant on an incompatible API version */
  'query.error.unsupported-variant':
    'Tato verze API nepodporuje varianty obsahu. Použijte verzi {{apiVersion}} nebo novější.',
  /** Label for "Query" editor/input */
  'query.label': 'Dotaz',
  /** Label for the "Query URL" field, shown after executing a query, and allows for copying */
  'query.url': 'URL dotazu',

  /** Label for "End to End time" information of the fetched query */
  'result.end-to-end-time-label': 'Celkový čas',
  /** Label for "Execution time" information of the fetched query */
  'result.execution-time-label': 'Doba vykonání',
  /** Label for "Result" explorer/view */
  'result.label': 'Výsledek',
  /** Tooltip text shown when the query result is not encodable as CSV */
  'result.save-result-as-csv.not-csv-encodable': 'Výsledek nelze zakódovat jako CSV',
  /**
   * Label for "Save result as" result action
   * @deprecated no longer in use
   */
  'result.save-result-as-format': 'Uložit výsledek jako <SaveResultButtons/>',
  /**
   * "Not applicable" message for when there is no Execution time or End to End time information
   * available for the query (eg when the query has not been executed, or errored)
   */
  'result.timing-not-applicable': 'nepoužitelné',

  /**
   * Query already saved error label
   * @deprecated no longer in use
   */
  'save-query.already-saved': 'Dotaz již byl uložen',
  /** Save error label */
  'save-query.error': 'Chyba při ukládání dotazu',
  /**
   * Save personal copy success label
   * @deprecated no longer in use
   */
  'save-query.personal-copy-success': 'Osobní kopie uložena',
  /** Warning displayed before sharing a query */
  'save-query.share-warning':
    'Sdílené dotazy jsou uloženy jako dokumenty ve vašem dataset a započítávají se do vašeho kvóty dokumentů.',
  /**
   * Save shared query success label
   * @deprecated no longer in use
   */
  'save-query.shared-success': 'Sdílený dotaz uložen',
  /**
   * Save success label
   * @deprecated no longer in use
   */
  'save-query.success': 'Dotaz uložen',
  /**
   * Save unshared query success label
   * @deprecated no longer in use
   */
  'save-query.unshared-success': 'Dotaz přesunut do osobních',

  /** Label for the "API version" dropdown in settings */
  'settings.api-version-label': 'Verze API',
  /** Tooltip shown when the API version selector is locked because a variant is selected */
  'settings.api-version-locked-for-variant': 'Když je vybrána varianta, verze API musí být vX.',
  /**
   * Label for the "Custom API version" input in settings, shown when "other" is chosen as API version
   * @deprecated no longer in use
   */
  'settings.custom-api-version-label': 'Vlastní verze API',
  /** Label for the "Dataset" dropdown in vision settings */
  'settings.dataset-label': 'Dataset',
  /** Error label for when the API version in 'Custom API version' input is invalid */
  'settings.error.invalid-api-version': 'Neplatná verze API',
  /**
   * Label for the "other" versions within the "API version" dropdown
   * @deprecated no longer in use
   */
  'settings.other-api-version-label': 'Jiné',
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
    'Perspektiva "<code>previewDrafts</code>" byla přejmenována na "<code>drafts</code>" a nyní je zastaralá. Tato změna je účinná pro všechny verze s podporou perspektivy (>= v2021-03-25).',
  /**
   * Call to action to read the docs related to "Perspectives"
   * @deprecated no longer in use
   */
  'settings.perspectives.action.docs-link': 'Číst dokumentaci',
  /** Option for selecting default perspective */
  'settings.perspectives.default': 'Žádná perspektiva (výchozí API)',
  /**
   * Description for popover that explains what "Perspectives" are
   * @deprecated no longer in use
   */
  'settings.perspectives.description':
    'Perspektivy umožňují spouštět váš dotaz proti různým "pohledům" na obsah ve vašem datasetu',
  /**
   * Description for upcoming default perspective change
   * @deprecated no longer in use
   */
  'settings.perspectives.new-default.description':
    'Výchozí perspektiva se změní z "<code>raw</code>" na "<code>published</code>" v nadcházející verzi API. Pro více informací se prosím poraďte s dokumentací.',
  /**
   * Label for the pinned release perspective
   * @deprecated no longer in use
   */
  'settings.perspectives.pinned-release-label': 'Připnuté vydání',
  /** Label for the scheduled drafts perspective */
  'settings.perspectives.scheduled-drafts': 'Naplánované koncepty',
  /**
   * Title for popover that explains what "Perspectives" are
   * @deprecated no longer in use
   */
  'settings.perspectives.title': 'Perspektivy',

  /** Tooltip and accessible label of the `…` buttons that open a menu of more actions */
  'vision.actions.more': 'Další akce',
  /** Tooltip line of every control that calls Sanity Agent Actions, which bills AI credits */
  'vision.agent-actions.credits': 'Spotřebuje jeden kredit AI na každý požadavek',
  /** Under an Agent Actions control: the organization's AI credits balance this month */
  'vision.ai-credits.balance': 'Tento měsíc zbývá {{balance}} z {{quota}} kreditů AI.',
  /** Under an Agent Actions control: the credits used beyond the plan's monthly quota */
  'vision.ai-credits.deficit':
    'Tento měsíc bylo použito {{used}} kreditů AI, tedy o {{deficit}} více než {{quota}} v ceně.',
  /** Body of the out-of-credits card, with the credits used and the plan's monthly quota */
  'vision.ai-credits.limit.description':
    'Vaše organizace tento měsíc použila {{used}} z {{quota}} kreditů AI, proto jsou Sanity Agent Actions pozastaveny do příštího měsíce nebo do zvýšení limitu útraty.',
  /** Body of the out-of-credits card when the usage and the quota are unknown */
  'vision.ai-credits.limit.description-unknown':
    'Vaše organizace dosáhla limitu útraty za kredity AI, proto jsou Sanity Agent Actions pozastaveny do příštího měsíce nebo do zvýšení limitu.',
  /** Body of the out-of-credits card where a bigger plan comes with more credits */
  'vision.ai-credits.limit.description-upgrade':
    'Vaše organizace tento měsíc použila {{used}} z {{quota}} kreditů AI, které zahrnuje její tarif, proto jsou Sanity Agent Actions pozastaveny do příštího měsíce nebo do upgradu tarifu.',
  /** Body of the out-of-credits card where a bigger plan comes with more credits, when the usage and the quota are unknown */
  'vision.ai-credits.limit.description-upgrade-unknown':
    'Vaše organizace tento měsíc použila všechny kredity AI, které zahrnuje její tarif, proto jsou Sanity Agent Actions pozastaveny do příštího měsíce nebo do upgradu tarifu.',
  /** Link in the out-of-credits card to the documentation of AI credits */
  'vision.ai-credits.limit.learn-more': 'Jak fungují kredity AI',
  /** Button in the out-of-credits card leading to the organization's spending limits in Manage */
  'vision.ai-credits.limit.manage': 'Spravovat kredity AI',
  /** Title of the card shown where the organization is out of AI credits */
  'vision.ai-credits.limit.title': 'Došly kredity AI',
  /** Button in the out-of-credits card opening the upsell dialog for a plan with more AI credits */
  'vision.ai-credits.limit.upgrade': 'Upgradovat tarif',
  /** Link after the AI credits note, to the organization's AI usage in Manage */
  'vision.ai-credits.usage': 'Využití AI',
  /** Under an Agent Actions control: the credits used, on a plan without a quota */
  'vision.ai-credits.used': 'Tento měsíc bylo použito {{used}} kreditů AI.',
  /** Button in the request column's action bar naming the API version requests go out with */
  'vision.api-version.button': 'API {{version}}',
  /** The API version button while queries go through the API CDN */
  'vision.api-version.button-cdn': 'API CDN {{version}}',
  /** The API version button while the "Other" API version input holds an unfinished version */
  'vision.api-version.button-invalid': 'Nedokončená verze API',
  /** Tooltip of the API version button */
  'vision.api-version.tooltip':
    'Dotazy běží proti verzi API {{version}}. Změnit ji můžete výběrem v Možnostech.',
  /** Tooltip of the API version button while queries go through the API CDN */
  'vision.api-version.tooltip-cdn':
    'Dotazy běží proti API CDN s verzí API {{version}}. Změnit ji můžete výběrem v Možnostech.',
  /**
   * Tooltip of the API version button while the API CDN is asked for but the perspective, as the
   * perspective select names it, keeps queries on the API
   */
  'vision.api-version.tooltip-cdn-blocked':
    'Dotazy běží proti API s verzí API {{version}}, nikoli proti API CDN: ta neobsluhuje perspektivu {{perspective}}. Změnit to můžete výběrem v Možnostech.',
  /** Tooltip of the API version button while the "Other" input holds an unfinished version */
  'vision.api-version.tooltip-invalid':
    'Verze API v Možnostech není dokončena, proto nelze nic načíst, dokud nebude úplná.',
  /** Tooltip of the API version button while a selected variant forces the variants API version */
  'vision.api-version.tooltip-locked':
    'Dotazy běží proti verzi API {{version}}, kterou vybraná varianta vyžaduje.',
  /**
   * Tooltip of the API version button while the API version is too old for the tab's perspective,
   * which is left off the queries; the perspective is named as the perspective select names it
   */
  'vision.api-version.tooltip-perspective-not-sent':
    'Dotazy běží proti verzi API {{version}} bez perspektivy {{perspective}}, kterou tato verze nepodporuje. Důvod zjistíte výběrem v Možnostech.',
  /** When a tab in the Restore tabs drawer was closed; `date` is the date and time */
  'vision.closed-tabs.closed-at': 'Zavřeno {{date}}',
  /** Menu item deleting a tab from the Restore tabs drawer for good */
  'vision.closed-tabs.delete': 'Smazat trvale',
  /** Empty state of the Restore tabs drawer */
  'vision.closed-tabs.empty': 'Žádné zavřené karty. Karty, které zavřete, se tu uchovávají 30 dní.',
  /** Menu item reopening a tab from the Restore tabs drawer */
  'vision.closed-tabs.restore': 'Obnovit kartu',
  /** Copy button of a pane header, for a moment after it copied */
  'vision.copied': 'Zkopírováno',
  /** Label of the document after the change in the Delta panel */
  'vision.delta.after': 'Po',
  /** Label of the document before the change in the Delta panel */
  'vision.delta.before': 'Před',
  /** What the Delta panel does */
  'vision.delta.description':
    'Spustí dotaz v režimu delta, stejně jako webhooky, listenery a Sanity Functions založené na GROQ: before() a after() jsou dokument před změnou a po ní, @ je dokument po ní a delta::changedAny() je porovnává. Běží v prohlížeči pomocí groq-js. Prázdná strana znamená žádný dokument: změna jej vytvoří nebo smaže.',
  /** Label of the document ID field in the Delta panel */
  'vision.delta.document-id': 'ID dokumentu',
  /** Shown when there is a query but no documents to compare */
  'vision.delta.empty': 'Načtěte historii dokumentu nebo zapište dokumenty do polí Před a Po.',
  /** Shown when the query fails in delta mode */
  'vision.delta.failed': 'Dotaz se nepodařilo spustit v režimu delta: {{message}}',
  /** Shown when the After document is not valid JSON */
  'vision.delta.invalid-after': 'Pole Po neobsahuje platný JSON: {{message}}',
  /** Shown when the Before document is not valid JSON */
  'vision.delta.invalid-before': 'Pole Před neobsahuje platný JSON: {{message}}',
  /** Button loading the document's revisions from the History API */
  'vision.delta.load': 'Načíst historii',
  /** Shown when the history could not be loaded */
  'vision.delta.load-failed': 'Historii se nepodařilo načíst: {{message}}',
  /** A delta filter that is true for the change */
  'vision.delta.matches': 'Odpovídá: webhook nebo funkce s tímto filtrem se pro tuto změnu spustí.',
  /** A delta filter that is false for the change */
  'vision.delta.no-match':
    'Neodpovídá: webhook nebo funkce s tímto filtrem se pro tuto změnu nespustí.',
  /** Shown while the query or its params cannot be sent */
  'vision.delta.no-request': 'Opravte dotaz a jeho parametry, aby šel spustit v režimu delta.',
  /** Heading of the delta result */
  'vision.delta.result': 'Výsledek',
  /** The After choice for a change that deletes the document */
  'vision.delta.revision.none-after': 'Nic: změna dokument smaže',
  /** The Before choice for a change that creates the document */
  'vision.delta.revision.none-before': 'Nic: změna dokument vytvoří',
  /** A revision in the Before and After lists */
  'vision.delta.revision.option': '{{time}} · {{revision}}',
  /** Accessible label for the button that closes the sidebar drawer */
  'vision.drawer.close': 'Zavřít panel',
  /** Button under the query editor that opens the bar changing the query as described */
  'vision.edit.button': 'Upravit',
  /** Explanation under the edit query field */
  'vision.edit.description':
    'Sanity Agent Actions upraví GROQ podle vašeho popisu a s ohledem na typy dokumentů a Content Lake každý pokus zkontroluje; každý pokus spotřebuje jeden AI kredit. Nahradí dotaz na této kartě a spustí ho; vrácením zpět v editoru se předchozí dotaz obnoví.',
  /** Shown when the query could not be changed, above the reason */
  'vision.edit.failed': 'Dotaz se nepodařilo upravit',
  /** Accessible label of the description field in the edit query bar */
  'vision.edit.label': 'Jak se má dotaz změnit?',
  /** Placeholder of the description field in the edit query bar */
  'vision.edit.placeholder': 'Načíst také jméno autora a zobrazit pouze publikované příspěvky',
  /** Shown while the first attempt at the changed query is written */
  'vision.edit.progress': 'Upravuji dotaz…',
  /** Button changing the query */
  'vision.edit.submit': 'Upravit',
  /** The Copy button in the corner of the query and params editors, for a few seconds after a copy */
  'vision.editor.copied': 'Zkopírováno',
  /** Button in the corner of the query and params editors that reformats their text */
  'vision.editor.format': 'Formátovat',
  /** Explanation at the top of the Explain panel */
  'vision.explain.description':
    'Plán dotazu popisuje, jak Content Lake dotaz provádí: co čte, co filtruje a řadí během čtení a co zbývá na další kroky. Tlačítko Vysvětlit mi to nechá Sanity Agent Actions popsat dotaz srozumitelně, říct, zda běží dobře, a navrhnout, jak ho zlepšit, což spotřebuje jeden AI kredit.',
  /** Explanation at the top of the Explain panel when the AI explanation is switched off */
  'vision.explain.description-plan':
    'Plán dotazu popisuje, jak Content Lake dotaz provádí: co čte, co filtruje a řadí během čtení a co zbývá na další kroky.',
  /** Toggle under the explanation showing how the query plan runs the query, step by step */
  'vision.explain.details': 'Jak běží, podrobně',
  /** Shown in the Explain panel while the query is empty */
  'vision.explain.empty': 'Napište dotaz, který chcete vysvětlit.',
  /** Button in the Explain panel asking Agent Actions to explain the query and its plan */
  'vision.explain.explain': 'Vysvětlit mi to',
  /** Shown when the explanation could not be written */
  'vision.explain.failed': 'Dotaz se nepodařilo vysvětlit: {{message}}',
  /** Button under the explanation's suggestions that has Agent Actions make them to the query */
  'vision.explain.improve': 'Vylepšit dotaz',
  /** Explanation under the Improve query button */
  'vision.explain.improve.description':
    'Sanity Agent Actions provedou tyto změny v GROQ spolu s typy dokumentů a Content Lake každý pokus zkontroluje; každý pokus spotřebuje jeden AI kredit. Nahradí dotaz na této kartě a spustí ho; vrácením zpět v editoru se předchozí dotaz obnoví.',
  /** Shown when the query could not be improved, above the reason */
  'vision.explain.improve.failed': 'Dotaz se nepodařilo vylepšit',
  /** Shown while the first attempt at the improved query is written */
  'vision.explain.improve.progress': 'Vylepšuji dotaz…',
  /** A count the index computes without reading the documents */
  'vision.explain.insight.aggregate': 'Spočteno v indexu bez čtení dokumentů.',
  /** A subquery the plan runs once for all documents */
  'vision.explain.insight.batched-subquery':
    'Poddotaz se spustí jednou pro všechny dokumenty v jediném dávkovém načtení, ne jednou pro každý dokument.',
  /** Part of the filter runs in memory; the expression follows */
  'vision.explain.insight.filter-in-memory':
    'Část filtru běží v paměti po načtení: nejprve se přečte každý dokument, který index propustí, což je u velkých datasetů pomalé. Spojení (->) a funkce ve filtru nemohou používat index.',
  /** The in-memory filter when the verdict is that the query cannot be faster */
  'vision.explain.insight.filter-in-memory.cannot-improve':
    'Část filtru běží v paměti po načtení dokumentů. Tolik práce tato data vyžadují a rychleji to nejde.',
  /** The index sorts and limits while reading */
  'vision.explain.insight.index-sort-limit': 'Index dokumenty řadí a omezuje během jejich čtení.',
  /** The plan slices in memory */
  'vision.explain.insight.slice-in-memory':
    'Výřez se provádí v paměti po načtení, ne jako limit během čtení.',
  /** The in-memory slice when the verdict is that the query cannot be faster */
  'vision.explain.insight.slice-in-memory.cannot-improve':
    'Výřez se provádí v paměti po načtení. Tolik práce tato data vyžadují a rychleji to nejde.',
  /** The plan sorts in memory */
  'vision.explain.insight.sort-in-memory':
    'Řazení probíhá v paměti po načtení všech shod. Řaďte podle atributů, podle kterých umí řadit index.',
  /** The in-memory sort when the verdict is that the query cannot be faster */
  'vision.explain.insight.sort-in-memory.cannot-improve':
    'Řazení probíhá v paměti po načtení všech shod. Tolik práce tato data vyžadují a rychleji to nejde.',
  /** Link under the plan insights to the guide on fast queries */
  'vision.explain.insights.guide': 'Vysoce výkonný GROQ',
  /** Heading of the plan insights in the Explain panel */
  'vision.explain.insights.title': 'Co vyniká',
  /** Shown in the Explain panel while there is a query but an option, the API version, is unfinished */
  'vision.explain.invalid-options': 'Opravte verzi API v Options, aby bylo možné dotaz vysvětlit.',
  /** Shown in the Explain panel while there is a query but the params are not valid */
  'vision.explain.invalid-params': 'Opravte chyby v Params, aby bylo možné dotaz vysvětlit.',
  /** Button in the Explain panel fetching the query plan */
  'vision.explain.plan': 'Zobrazit plán dotazu',
  /** Shown when the query plan could not be fetched */
  'vision.explain.plan-failed': 'Plán dotazu se nepodařilo načíst: {{message}}',
  /** Heading of the query plan in the Explain panel */
  'vision.explain.plan-title': 'Plán dotazu',
  /** Heading of the explanation's list of changes that would make the query faster */
  'vision.explain.suggestions.title': 'Takto můžete svůj dotaz vylepšit',
  /** Verdict of an explanation: the query does slow work, but there is no faster way to get its data */
  'vision.explain.verdict.cannot-improve':
    'Tento dotaz vyžaduje určitou práci, ale rychlejší způsob, jak tato data získat, ve skutečnosti neexistuje',
  /** Verdict of an explanation: a change to the query would make it faster */
  'vision.explain.verdict.improvable': 'Tento dotaz může být rychlejší',
  /** Verdict of an explanation: the query runs well as it is */
  'vision.explain.verdict.performant': 'Toto je dobrý a rychlý dotaz',
  /** Toast shown after a code snippet was copied */
  'vision.export-query.copied': 'Úryvek byl zkopírován do schránky',
  /** Label for the button that copies a code snippet */
  'vision.export-query.copy': 'Kopírovat úryvek',
  /** Label for the button that copies every file of a code snippet, each under a comment with its path */
  'vision.export-query.copy-all': 'Kopírovat všechny soubory',
  /** Accessible label and tooltip of the icon button in a file's header that copies that file */
  'vision.export-query.copy-file': 'Kopírovat soubor',
  /** Explanation at the top of the export query dialog */
  'vision.export-query.description':
    'Spusťte tento dotaz mimo studio pomocí jednoho z těchto úryvků.',
  /** Note under the curl snippet when the query is sent as a request body rather than in the URL */
  'vision.export-query.post-body-note':
    'Dotaz a parametry mají jako parametry vyhledávání {{size}} znaků; od {{limit}} je @sanity/client odesílá jako tělo JSON místo v adrese URL, a úryvek proto dělá totéž.',
  /** Title of the dialog that exports the query as code snippets */
  'vision.export-query.title': 'Exportovat dotaz',
  /** Note under a snippet that reads an API token, because its perspective includes drafts or releases */
  'vision.export-query.token-env-note':
    'Perspektiva {{perspective}} vrací koncepty nebo verze vydání, které může přečíst pouze ověřený požadavek. Nastavte SANITY_API_TOKEN na token s právem čtení, a to pouze na serveru.',
  /** Toast shown after the generated code was copied */
  'vision.export-types.copied': 'Kód byl zkopírován do schránky',
  /** Label for the button that copies the generated code */
  'vision.export-types.copy': 'Kopírovat kód',
  /** Shown in the types dialog when there is neither a schema evaluation nor a result */
  'vision.export-types.empty':
    'Nejprve dotaz spusťte, aby existoval výsledek, ze kterého lze odvodit typy.',
  /** Why the workspace schema could not be used for the types; shown under the result fallback note */
  'vision.export-types.schema-unavailable':
    'Schéma workspace nebylo možné pro tento dotaz použít: {{message}}',
  /** Note shown when the types were derived from the fetched result instead of the schema */
  'vision.export-types.source.result':
    'Odvozeno z načteného výsledku, protože dotaz nebylo možné vyhodnotit podle schématu workspace.',
  /** Note shown when the types were derived from the workspace schema */
  'vision.export-types.source.schema':
    'Odvozeno ze schématu workspace stejným způsobem jako v sanity typegen.',
  /** Shown when the schema cannot be evaluated and the shown result belongs to an older query */
  'vision.export-types.stale-result':
    'Zobrazený výsledek byl načten pro jiný dotaz nebo jiné parametry. Nejprve spusťte aktuální dotaz, aby existoval výsledek, ze kterého lze odvodit typy.',
  /** Title of the dialog exporting TypeScript types for the result */
  'vision.export-types.title-typescript': 'Exportovat TypeScript',
  /** Title of the dialog exporting a Zod schema for the result */
  'vision.export-types.title-zod': 'Exportovat Zod',
  /** Button of a library function the query does not declare, which declares it at the top */
  'vision.functions.add': 'Přidat do dotazu',
  /** Shown on a library function the query declares the same way */
  'vision.functions.declared': 'V tomto dotazu',
  /** Lint action on a call of a library function the query does not declare */
  'vision.functions.editor.add-from-library': 'Deklarovat',
  /** Note in a function's hover documentation: the API version it needs */
  'vision.functions.editor.api-version': 'Vyžaduje verzi API {{version}} nebo novější',
  /** Detail of a completion for a custom function the query declares */
  'vision.functions.editor.completion-declared': 'v tomto dotazu',
  /** Detail of a completion for a library function, which declares it too */
  'vision.functions.editor.completion-library': 'z vaší knihovny',
  /** Note in the hover documentation of a custom function the query declares */
  'vision.functions.editor.declared-on': 'Vlastní funkce, deklarovaná na řádku {{line}}',
  /** Note in the hover documentation of the functions that only work in delta mode */
  'vision.functions.editor.delta-only':
    'Funguje pouze v režimu delta, ve kterém webhooky a Sanity Functions spouštějí své filtry',
  /** Button over a selected projection in the query editor, turning it into a custom function */
  'vision.functions.editor.extract': 'Extrahovat do funkce',
  /** Note in the hover documentation of a library function the query does not declare */
  'vision.functions.editor.in-library': 'Ve vaší knihovně funkcí, není deklarována v tomto dotazu',
  /** Link at the end of a built-in function's hover documentation */
  'vision.functions.editor.reference': 'Reference funkcí GROQ',
  /** Explanation under the library heading in the Functions panel */
  'vision.functions.library.description':
    'Uloženo v tomto prohlížeči pro každý dataset projektu. Doplňování nabízí tyto funkce a lint nabídne deklaraci funkce, kterou dotaz volá.',
  /** Shown in the Functions panel while the library is empty */
  'vision.functions.library.empty':
    'Uložte funkci deklarovanou v dotazu, abyste ji mohli použít v jiných dotazech.',
  /** Heading of the functions library in the Functions panel */
  'vision.functions.library.title': 'Knihovna',
  /** Shown in the Functions panel while the query declares no custom functions */
  'vision.functions.query.empty':
    'Deklarujte vlastní funkce na začátku dotazu nebo umístěte kurzor do projekce, například author->{name}, a stiskněte tlačítko extrahovat nad editorem ({{shortcut}}).',
  /** Heading of the functions the query declares in the Functions panel */
  'vision.functions.query.title': 'V tomto dotazu',
  /** Removes a function from the library */
  'vision.functions.remove': 'Odebrat z knihovny',
  /** Button of a library function the query declares differently, which puts the library's version in */
  'vision.functions.replace': 'Nahradit v dotazu',
  /** Accessible name of a declared function in the Functions panel, which selects it in the editor */
  'vision.functions.reveal': 'Zobrazit {{name}} v editoru',
  /** Button of a function the query declares that is not in the library yet */
  'vision.functions.save': 'Uložit do knihovny',
  /** Shown on a function the query declares the way the library has it */
  'vision.functions.saved': 'Uloženo',
  /** Button of a function the query declares differently from the library's version */
  'vision.functions.update': 'Aktualizovat knihovnu',
  /** Button over the query editor that opens the bar writing a query from a description */
  'vision.generate.button': 'Generovat',
  /** Closes the generate query bar */
  'vision.generate.close': 'Zavřít',
  /** Explanation under the generate query field */
  'vision.generate.description':
    'Sanity Agent Actions napíšou GROQ podle vašeho popisu a typů dokumentů a Content Lake každý pokus zkontroluje; každý pokus spotřebuje jeden kredit AI. Nahradí dotaz na této kartě a spustí ho; zpět v editoru vrátí předchozí dotaz.',
  /** Shown when no query could be generated, above the reason */
  'vision.generate.failed': 'Dotaz se nepodařilo vygenerovat',
  /** Accessible label of the description field in the generate query bar */
  'vision.generate.label': 'Co má dotaz načíst?',
  /** Opens the last rejected attempt, without running it, to fix it by hand */
  'vision.generate.open-anyway': 'Otevřít poslední pokus',
  /** Placeholder of the description field in the generate query bar */
  'vision.generate.placeholder':
    '10 nejnovějších autorů seřazených podle příjmení a poté podle křestního jména',
  /** Shown while the first attempt at a query is written */
  'vision.generate.progress': 'Píšu dotaz…',
  /** Shown while a rejected attempt is retried */
  'vision.generate.progress-retry': 'Opravuji dotaz (pokus {{attempt}} z {{max}})…',
  /** Button generating the query */
  'vision.generate.submit': 'Vygenerovat',
  /** Link at the bottom of a help popover, to the docs page about what it explains */
  'vision.help.read-docs': 'Číst dokumentaci',
  /** Heading of the explanation summary an AI improvement of the query followed, in the history */
  'vision.history.ai.explanation': 'Vysvětlení',
  /** In a history entry, what the AI was asked when it fitted the query to the document list */
  'vision.history.ai.fit-document-list':
    'Požadavek na změnu dotazu, aby jeho výsledek mohl zobrazit pohled Dokumenty',
  /** Heading of the lint findings Fix with AI was asked to fix, in the history */
  'vision.history.ai.lint-findings': 'Nálezy lintu',
  /** Where a lint finding Fix with AI was asked to fix is, in the history */
  'vision.history.ai.lint-location': 'Řádek {{line}}, sloupec {{column}}',
  /** Heading of the description the user wrote for Generate query or Edit with AI, in the history */
  'vision.history.ai.prompt': 'Zadání',
  /** Heading of the explanation's suggestions an AI improvement made, in the history */
  'vision.history.ai.suggestions': 'Návrhy',
  /** Badge on a history entry the API CDN answered */
  'vision.history.cdn': 'API CDN',
  /** Badge on a history entry the API CDN answered from its cache */
  'vision.history.cdn-cache-hit': 'Zásah v mezipaměti CDN',
  /** A history entry whose result differs from the previous result, which is no longer kept */
  'vision.history.changed': 'Změněno',
  /**
   * Toggle on a history entry that shows how its request and result differ from the previous
   * successful fetch
   */
  'vision.history.changes': 'Změny',
  /** Shown instead of the changes when they could not be loaded or rendered */
  'vision.history.changes-failed': 'Změny se nepodařilo zobrazit.',
  /** Button retrying to show the changes of a history entry */
  'vision.history.changes-retry': 'Zkusit znovu',
  /** Above the changes of a history entry: the fetch they are compared with */
  'vision.history.compared-with': 'Porovnáno s načtením v {{time}}',
  /**
   * Label of the diff of the GROQ query in the changes of a history entry an AI action wrote: the
   * query the action started from, and the one it wrote
   */
  'vision.history.diff.ai-query': 'Dotaz před AI a po ní',
  /** Label of the diff of the GROQ params in a history entry's changes */
  'vision.history.diff.params': 'Parametry',
  /** Label of the diff of the GROQ query in a history entry's changes */
  'vision.history.diff.query': 'Dotaz',
  /** Instead of the query diff, when the two queries only differ in whitespace and line breaks */
  'vision.history.diff.query-formatting-only': 'Změnilo se pouze formátování',
  /** Label of the diff of the query result in a history entry's changes */
  'vision.history.diff.result': 'Výsledek',
  /**
   * Label of the diff of the request URL in a history entry's changes: the API host, version and
   * dataset, and options such as the perspective
   */
  'vision.history.diff.url': 'URL požadavku',
  /** Empty state of the history panel */
  'vision.history.empty': 'Zatím nic nebylo načteno',
  /** Status label for a failed fetch in the history */
  'vision.history.failed': 'Selhalo',
  /** Button putting the hidden fields back into the diff out of a history entry's changes */
  'vision.history.hide-hidden': 'Skrýt je',
  /** Next to a history entry's changes: the fields the diff leaves out */
  'vision.history.hiding': 'Skrývání: {{fields}}',
  /** A history entry whose result only differs from the previous one in hidden fields */
  'vision.history.only-hidden-changed': 'Změnila se pouze skrytá pole',
  /** History reason: Edit with AI changed the tab's query as the user described, and ran it */
  'vision.history.reason.ai.edit': 'Upraveno pomocí AI',
  /** History reason: AI rewrote the query so its result lists documents, and ran it */
  'vision.history.reason.ai.fit-document-list': 'Upraveno pro seznam dokumentů pomocí AI',
  /** History reason: Fix with AI in the Lint panel fixed the query's lint findings, and ran it */
  'vision.history.reason.ai.fix-lint': 'Problémy lintu opraveny pomocí AI',
  /** History reason: Generate query wrote a query from the user's description, and ran it */
  'vision.history.reason.ai.generate': 'Vygenerováno pomocí AI',
  /** History reason: Improve query made the explanation's suggestions to the query, and ran it */
  'vision.history.reason.ai.improve': 'Vylepšeno pomocí AI podle vysvětlení',
  /** History reason: a tab opened with a generated query fetched it */
  'vision.history.reason.generated': 'Vygenerovaný dotaz',
  /** History reason: a link to the tool named a query URL, which opened in a tab and ran */
  'vision.history.reason.link': 'Otevřený odkaz',
  /** History reason: a live event matched the query's sync tags */
  'vision.history.reason.live': 'Živá aktualizace',
  /** History reason: the live connection asked every client to refetch */
  'vision.history.reason.live-restart': 'Živé připojení bylo restartováno',
  /** History reason: a saved query was loaded into a tab that refetches automatically */
  'vision.history.reason.load': 'Dotaz načten',
  /** History reason: the fetch button was pressed */
  'vision.history.reason.manual': 'Tlačítko načtení',
  /** History reason: dataset, API version or perspective changed while refetching automatically */
  'vision.history.reason.options': 'Možnosti se změnily',
  /** History reason: a query URL was pasted into the tab, which runs it */
  'vision.history.reason.paste': 'Vložená URL',
  /** History reason: a tab that refetches automatically was opened again, or the studio reloaded */
  'vision.history.reason.resume': 'Automatické načítání obnoveno',
  /** History reason: the keyboard shortcut was used */
  'vision.history.reason.shortcut': 'Klávesová zkratka',
  /** A history entry whose result is the same as the previous result, for a changed request */
  'vision.history.same-result': 'Stejný výsledek',
  /** Button showing the hidden fields in a history entry's changes */
  'vision.history.show-hidden': 'Zobrazit je',
  /** Next to a history entry's changes while the hidden fields are shown */
  'vision.history.showing-hidden': 'Zobrazeno: {{fields}}, ve výchozím nastavení skryto',
  /** A history entry whose result, or the previous one, is too large to compare */
  'vision.history.too-large': 'Příliš velké k porovnání',
  /** A history entry whose result is the same as the previous result */
  'vision.history.unchanged': 'Žádné změny',
  /** Shown in the Lint panel while the query has no lint findings */
  'vision.lint.empty':
    'Žádné nálezy lintu. Problémy, které GROQ linter v dotazu odhalí, se zde zobrazují během psaní; kliknutím na některý jej vyberete v editoru.',
  /** Button in the Lint panel that fixes the listed problems with Agent Actions */
  'vision.lint.fix': 'Opravit pomocí AI',
  /** Shown when the lint problems could not be fixed, above the reason */
  'vision.lint.fix.failed': 'Problémy se nepodařilo opravit',
  /** Opens the last rejected fix, without running it, to finish by hand */
  'vision.lint.fix.open-anyway': 'Otevřít poslední pokus',
  /** Shown while the fixed query is written */
  'vision.lint.fix.progress': 'Opravuji dotaz…',
  /** Button in the Lint panel when every listed problem has a suggestion, which it writes in place without Agent Actions */
  'vision.lint.fix.suggestions': 'Použít návrhy',
  /** Where a lint finding sits in the query, shown under its message */
  'vision.lint.position': 'Řádek {{line}}, sloupec {{column}}',
  /** Where a lint finding caused by a param's value is: the param, and the item in it (`type`, `types[1]`) */
  'vision.lint.position-param': 'Parametry · {{param}}',
  /** Severity badge of a lint finding */
  'vision.lint.severity.error': 'Chyba',
  /** Severity badge of a lint finding */
  'vision.lint.severity.hint': 'Nápověda',
  /** Severity badge of a lint finding */
  'vision.lint.severity.info': 'Informace',
  /** Severity badge of a lint finding */
  'vision.lint.severity.warning': 'Varování',
  /** Lint action writing the type, field or operator a schema finding suggests */
  'vision.lint.use-suggestion': 'Použít {{suggestion}}',
  /** Button in the request column's action bar that refetches automatically */
  'vision.live.button': 'Živé načítání',
  /** Tooltip of the Live button while automatic refetching is off */
  'vision.live.button.start': 'Načíst znovu při každé změně dokumentů ve výsledku',
  /** Tooltip of the Stop live button, while the tab refetches automatically */
  'vision.live.button.stop':
    'Přestat načítat při změně dokumentů ve výsledku. Tlačítko Načíst stále načítá na požádání, u výsledků, kterých se změna dokumentů netýká, například now()',
  /** Error shown when the live connection breaks */
  'vision.live.error': 'Živé aktualizace se odpojily: {{message}}',
  /** The Live fetch button while the tab refetches automatically, stopping it */
  'vision.live.stop': 'Zastavit živé načítání',
  /** Button in the Mutate panel adding a mutation to the list */
  'vision.mutate.add': 'Přidat mutaci',
  /** Adds a mutation creating a document, with the type of the result's first document */
  'vision.mutate.add.create': 'Vytvořit dokument',
  /** Adds a mutation deleting a document, its ID to fill in */
  'vision.mutate.add.delete': 'Smazat dokument',
  /** Adds a mutation deleting the documents of the shown result */
  'vision.mutate.add.delete-result': 'Smazat dokumenty ve výsledku',
  /** Adds a mutation patching a document, its ID to fill in */
  'vision.mutate.add.patch': 'Upravit dokument pomocí patche',
  /** Adds a mutation patching the documents of the shown result */
  'vision.mutate.add.patch-result': 'Upravit dokumenty ve výsledku pomocí patche',
  /** Shown once the mutations were applied */
  'vision.mutate.applied':
    'Použito na dataset {{dataset}} v transakci {{transactionId}}. Počet změněných dokumentů: {{count}}.',
  /** Button applying the mutations a dry run showed */
  'vision.mutate.apply': 'Použít na {{dataset}}',
  /** Heading of the error shown when applying the mutations failed */
  'vision.mutate.apply-failed': 'Mutace nebyly použity',
  /** Next to Apply while the mutations as they are have had no dry run */
  'vision.mutate.apply-needs-preview':
    'Použití odešle to, co ukázal zkušební běh: nejprve ho spusťte.',
  /** Option giving array items without a _key one */
  'vision.mutate.auto-keys': 'Přidat _key položkám pole, které ho nemají',
  /** Under the option giving array items a _key */
  'vision.mutate.auto-keys.description':
    'Studio ho potřebuje u každé položky pole, aby ji mohlo upravit.',
  /** Button showing a document's changes in the dry run */
  'vision.mutate.changes': 'Změny',
  /** Shown instead of a document's changes when they could not be loaded or rendered */
  'vision.mutate.changes-failed': 'Změny se nepodařilo zobrazit.',
  /** Button retrying to show a document's changes */
  'vision.mutate.changes-retry': 'Zkusit znovu',
  /** What the Mutate panel does */
  'vision.mutate.description':
    'Pište mutace tak, jak je přijímá Mutations API, v seznamu: create, createOrReplace, createIfNotExists, delete a patch, podle ID nebo pomocí dotazu GROQ. Zkušební běh ukáže, co by udělaly s každým dokumentem, aniž by cokoli změnil; Použít je poté zapíše do datasetu v jedné transakci pod vaším účtem.',
  /** What the API says went wrong with one of the mutations */
  'vision.mutate.failure-item': 'Mutace {{index}}: {{message}}',
  /** Tooltip and accessible label of the button opening the generate mutations field */
  'vision.mutate.generate.button': 'Vygenerovat mutace',
  /** Explanation under the generate mutations field */
  'vision.mutate.generate.description':
    'Sanity Agent Actions napíšou mutace podle vašeho popisu, dokumentů ve výsledku a jejich typů a zkušební běh každý pokus zkontroluje; každý pokus spotřebuje jeden AI kredit. Nahradí zde stávající mutace, přičemž je lze vrátit zpět; nic se nezapíše, dokud je nepoužijete.',
  /** Shown when no mutations could be generated, above the reason */
  'vision.mutate.generate.failed': 'Mutace se nepodařilo vygenerovat',
  /** Accessible label of the description field in the generate mutations bar */
  'vision.mutate.generate.label': 'Co mají mutace dělat?',
  /** Placeholder of the description field in the generate mutations bar */
  'vision.mutate.generate.placeholder': 'Změnit název dokumentů ve výsledku na foobar',
  /** Shown while the first attempt at the mutations is written */
  'vision.mutate.generate.progress': 'Píšu mutace…',
  /** Shown while an attempt the dry run turned down is retried */
  'vision.mutate.generate.progress-retry': 'Opravuji mutace (pokus {{attempt}} z {{max}})…',
  /** Under the dry run: the fields the diffs leave out */
  'vision.mutate.hiding': 'Změny vynechávají {{fields}}, stejně jako Historie.',
  /** Shown when the mutations are not valid JSON */
  'vision.mutate.invalid-json': 'Mutace nejsou platný JSON: {{message}}',
  /** Shown when a mutation does not name exactly one thing to do */
  'vision.mutate.invalid-mutation':
    'Mutace {{index}} vyžaduje právě jedno z: create, createOrReplace, createIfNotExists, delete nebo patch.',
  /** Label of the mutations editor */
  'vision.mutate.mutations': 'Mutace',
  /** The dry run touched no documents */
  'vision.mutate.no-documents': 'Mutace se nedotýkají žádných dokumentů.',
  /** Shown when the JSON is not a list of mutations */
  'vision.mutate.not-a-list':
    'Zapište seznam mutací, jednu mutaci nebo tělo požadavku se seznamem mutací.',
  /** Under the dry run when it touched more documents than it compares */
  'vision.mutate.not-shown':
    'Počet dalších dotčených dokumentů, které zde nejsou porovnány: {{count}}',
  /** A document the mutations create */
  'vision.mutate.operation.create': 'Vytvořit',
  /** A document the mutations delete */
  'vision.mutate.operation.delete': 'Smazat',
  /** A document the mutations touch without changing its content */
  'vision.mutate.operation.none': 'Beze změny',
  /** A document the mutations change */
  'vision.mutate.operation.update': 'Aktualizovat',
  /** Button running the mutations as a dry run */
  'vision.mutate.preview': 'Zkušební běh',
  /** Heading of the error shown when the dry run failed */
  'vision.mutate.preview-failed': 'Zkušební běh selhal',
  /** Heading of the dry run's outcome */
  'vision.mutate.preview-heading': 'Zkušební běh',
  /** Shown over a dry run made for other mutations, another dataset or other options */
  'vision.mutate.stale':
    'Mutace, dataset nebo možnosti se po tomto zkušebním běhu změnily. Spusťte jej znovu, aby se projevily.',
  /** How many documents the dry run changes and leaves as they are */
  'vision.mutate.summary': 'Změněno: {{changed}} · Beze změny: {{unchanged}}',
  /** In the Response panel: whether a cache answered the query */
  'vision.network.cache': 'Mezipaměť',
  /** The API CDN answered from its cache */
  'vision.network.cache.hit': 'Zásah',
  /** Under the details of a CDN cache hit */
  'vision.network.cache.hit-explained':
    'CDN odpovědělo odpovědí uloženou v mezipaměti z místa blízko vás; dotaz se k API nedostal.',
  /** The API CDN answered with a response this session had not seen */
  'vision.network.cache.miss': 'Minutí, pokud lze z této relace poznat',
  /** The API answered, which caches nothing */
  'vision.network.cache.none': 'Žádná, API odpovídá na každý požadavek čerstvým obsahem',
  /** In the Response panel: the round trip, from sending the query to the end of the response */
  'vision.network.end-to-end-time': 'Celková doba',
  /** In the Response panel: the endpoint that answered */
  'vision.network.endpoint': 'Odpověděl',
  /** The live API answered */
  'vision.network.endpoint.api': 'API',
  /** The API CDN answered */
  'vision.network.endpoint.cdn': 'API CDN',
  /** In the Response panel: the time the query took on the server */
  'vision.network.execution-time': 'Doba provedení',
  /** In the Response panel: the HTTP method the query was sent with */
  'vision.network.method': 'Metoda',
  /** The query and its params went in the URL */
  'vision.network.method.get': 'GET, s dotazem a parametry v URL',
  /** The query and its params went in the request body */
  'vision.network.method.post': 'POST, s dotazem a parametry jako tělo JSON',
  /** Under the method of a POST request: why the query was not sent in the URL */
  'vision.network.method.post-explained':
    'Dotaz a parametry mají jako parametry vyhledávání {{size}} znaků; od {{limit}} je @sanity/client odesílá jako tělo JSON, protože API omezuje délku URL. Možnosti zůstávají v URL.',
  /** In the Response panel: the region the query ran in */
  'vision.network.region': 'Dotaz běžel v',
  /** The response did not say where the query ran */
  'vision.network.region.unknown': 'Neuvedeno',
  /**
   * In the Response panel: the round trip and the time on the server
   * @deprecated no longer in use
   */
  'vision.network.timing': 'Čas',
  /** In the Response panel: the trace of the request, for Sanity support */
  'vision.network.trace': 'ID trasování',
  /** Tooltip next to the endpoint in the Response panel while queries go to the API */
  'vision.network.use-cdn-hint':
    'Zapněte v Možnostech Use the API CDN, aby se dotazy odesílaly přes CDN.',
  /** Names the info button that shows how to send queries through the API CDN */
  'vision.network.use-cdn-hint.label': 'O API CDN',
  /** Label of the browser's marker on the Response panel's globe, placed from its time zone */
  'vision.network.you': 'Vy',
  /** Heading of the API version list's dated versions, below its Today option */
  'vision.options.api-version.dated': 'Verze s datem',
  /** Under vX in the API version list */
  'vision.options.api-version.experimental': 'Experimentální',
  /** Under v1 in the API version list */
  'vision.options.api-version.legacy': 'Zastaralá, nedoporučuje se',
  /** Under the first option of the API version list, which is today's date */
  'vision.options.api-version.today': 'Dnes',
  /** Under the API version content variants need, in the API version list */
  'vision.options.api-version.variants': 'Vyžadováno pro varianty',
  /** The first and default option of the dataset, perspective and variant menus, which follows the workspace and navbar */
  'vision.options.auto': 'Auto',
  /** What a picker's button shows while Auto is selected; the name is what Auto resolves to */
  'vision.options.auto.button': 'Auto ({{name}})',
  /** Label of the Options field that holds the API CDN switch */
  'vision.options.caching-label': 'Ukládání do mezipaměti',
  /** Under the dataset menu's Auto option: the workspace's dataset, which it follows */
  'vision.options.dataset.auto.subtitle': 'Dataset pracovního prostoru: {{dataset}}',
  /** Shown in the dataset menu when the search matches no dataset */
  'vision.options.dataset.no-matches': 'Žádné datasety neodpovídají',
  /** Heading of the dataset menu's datasets no workspace of this project uses */
  'vision.options.dataset.other-datasets': 'Další datasety',
  /** Placeholder of the search field at the top of the dataset menu */
  'vision.options.dataset.search-placeholder': 'Hledat datasety',
  /** Heading of the dataset menu's datasets the other workspaces of this project use */
  'vision.options.dataset.workspace-datasets': 'Datasety pracovního prostoru',
  /** Label for the "Include content source map" switch */
  'vision.options.include-source-map': 'Zahrnout mapu zdroje obsahu',
  /** Description for the "Include content source map" switch, in its info tooltip */
  'vision.options.include-source-map.description':
    'Přidá do odpovědi resultSourceMap, zobrazený na kartě Content Source Map.',
  /** Under the perspective menu's Auto option; the name is the navbar's perspective */
  'vision.options.perspective.auto.subtitle': 'Řídí se studiem: {{name}}',
  /** Under the perspective menu's API default option while the API version does not parse */
  'vision.options.perspective.default.subtitle': 'Výchozí hodnota podle verze API',
  /**
   * Under the perspective menu's API default option: the perspective the API applies to a query
   * without one, for the selected API version
   */
  'vision.options.perspective.default.subtitle-for-version':
    'Ve verzi API {{apiVersion}} je výchozí {{perspective}}',
  /** Names the help button beside the perspective menu, which explains perspectives */
  'vision.options.perspective.help': 'O perspectives',
  /** Heading of the perspective menu's group of perspectives only Vision offers */
  'vision.options.perspective.more': 'Další perspectives',
  /** Shown in the perspective menu when the search matches no perspective */
  'vision.options.perspective.no-matches': 'Žádné perspectives neodpovídají',
  /**
   * Notice in Options while the API version is too old for any perspective, so queries go out
   * without one. The perspective is named as the perspective select names it; the required
   * version is the first one that takes perspectives.
   */
  'vision.options.perspective.not-sent':
    'Perspective {{perspective}} se neodesílá: verze API {{apiVersion}} nepodporuje perspectives, a dotazy proto běží bez ní. Pro její použití zvolte {{requiredApiVersion}} nebo novější.',
  /**
   * Notice in Options while the API version is too old for release perspectives (a pinned
   * release, scheduled drafts), so queries go out without a perspective. The required version is
   * the first one that takes releases in a perspective.
   */
  'vision.options.perspective.not-sent-release':
    'Perspective {{perspective}} se neodesílá: verze API {{apiVersion}} nepodporuje release perspectives, a dotazy proto běží bez ní. Pro její použití zvolte {{requiredApiVersion}} nebo novější.',
  /** Under the perspective menu's raw option */
  'vision.options.perspective.raw.subtitle':
    'Každý dokument tak, jak je uložen, včetně konceptů a verzí',
  /** Placeholder of the search field at the top of the perspective menu */
  'vision.options.perspective.search-placeholder': 'Hledat perspectives',
  /** Label of the switch that sends queries to the API CDN */
  'vision.options.use-cdn': 'Použít API CDN',
  /** Note in the API CDN switch's info tooltip while the studio signs in with a cookie */
  'vision.options.use-cdn.anonymous':
    'Tento studio vás přihlašuje pomocí cookie, které API CDN nikdy nedostane: odpovídá jako anonymnímu návštěvníkovi, tedy tím, co zobrazuje veřejný dataset.',
  /**
   * Why the API CDN is asked for but not used: the perspective is the one the perspective
   * select shows, such as "Global (drafts)"
   */
  'vision.options.use-cdn.blocked':
    'API CDN neposkytuje koncepty ani releases, proto dotazy s perspective {{perspective}} jdou na API. S published nebo raw používají CDN.',
  /** Heading of the notice shown while the perspective keeps queries off the API CDN */
  'vision.options.use-cdn.blocked.title': 'Dotazy jdou na API, ne na CDN',
  /** Description of the API CDN switch, in its info tooltip */
  'vision.options.use-cdn.description':
    'Odesílá dotaz na API CDN, stejně jako useCdn: true v @sanity/client, s perspectives published a raw: koncepty a releases vždy jdou na API. Jeho odpovědi se ukládají do cache až na minutu; panel Response ukazuje, kdy odpověď pochází z cache.',
  /** The short line under the API CDN switch; the rest is in its tooltip */
  'vision.options.use-cdn.summary': 'Odpovědi z cache, pro published a raw',
  /** Button in the API CDN notice switching the tab to the published perspective */
  'vision.options.use-cdn.use-published': 'Použít perspective published',
  /** Label of the variant field */
  'vision.options.variant-label': 'Varianta',
  /** Under the variant menu's Auto option; the name is the navbar's variant */
  'vision.options.variant.auto.subtitle': 'Podle studia: {{name}}',
  /** Under the variant menu's Auto option while the navbar has no variant selected */
  'vision.options.variant.auto.subtitle-none': 'Podle studia, které nemá žádnou vybranou',
  /** Variant option sending no variant */
  'vision.options.variant.none': 'Žádná',
  /** Under the variant menu's None option */
  'vision.options.variant.none.subtitle': 'Dotazy bez varianty',
  /**
   * Accessible name of the chip in the request column's action bar while the tab queries another
   * dataset than the workspace; the chip shows a database icon and the dataset name
   */
  'vision.overrides.dataset.button': 'Dataset {{dataset}}',
  /** Tooltip of the dataset override chip */
  'vision.overrides.dataset.tooltip':
    'Dataset {{dataset}} se liší od datasetu workspace {{workspaceDataset}}. Výběrem jej změníte v Options.',
  /**
   * Accessible name of the chip in the request column's action bar while the tab's perspective
   * differs from the navbar's; the chip shows the perspective menu's icon and the perspective name
   */
  'vision.overrides.perspective.button': 'Perspective {{perspective}}',
  /** Tooltip of the perspective override chip; both names as the perspective select shows them */
  'vision.overrides.perspective.tooltip':
    'Perspective {{perspective}} se liší od globální perspective {{globalPerspective}}. Výběrem ji změníte v Options.',
  /** Chip in the request column's action bar while the tab sends no variant but the navbar has one */
  'vision.overrides.variant.button': 'Bez varianty',
  /** Tooltip of the variant override chip */
  'vision.overrides.variant.tooltip':
    'Dotazy neodesílají žádnou variantu, což se liší od globální varianty {{variant}}. Výběrem ji změníte v Options.',
  /** Accessible label for collapsing a bottom panel */
  'vision.panel.collapse': 'Sbalit panel',
  /** Label of the Delta tab in the response panel, which tests the query in delta mode */
  'vision.panel.delta': 'Delta',
  /** Accessible label for expanding a bottom panel */
  'vision.panel.expand': 'Rozbalit panel',
  /** Label of the "Explain" tab in the response panel: the query plan and an explanation */
  'vision.panel.explain': 'Vysvětlit',
  /** Label of the Functions tab in the request panel */
  'vision.panel.functions': 'Funkce',
  /** Label of the "History" tab in the response panel */
  'vision.panel.history': 'Historie',
  /** Label of the "Lint" tab in the request panel, listing the query's lint findings */
  'vision.panel.lint': 'Lint',
  /** Label of the Lint tab when the query has findings. `count` is how many */
  'vision.panel.lint-count': 'Lint ({{count}})',
  /** Label of the Mutate tab in the response panel, which runs and applies mutations */
  'vision.panel.mutate': 'Mutace',
  /** Label of the "Options" panel in the request column */
  'vision.panel.options': 'Možnosti',
  /** Label of the "Response" tab in the response panel */
  'vision.panel.response': 'Odpověď',
  /** Label of the "Content Source Map" tab in the response panel */
  'vision.panel.source-map': 'Content Source Map',
  /** Button adding an item to a list param in the params form */
  'vision.params-form.add-item': 'Přidat položku',
  /** Placeholder of a params form field that takes any JSON value */
  'vision.params-form.any-placeholder': 'Libovolná hodnota JSON; jiný text se odešle jako řetězec',
  /** Accessible label of the button setting a param the query treats as optional to null */
  'vision.params-form.clear': 'Nastavit ${{name}} na null',
  /** Accessible label of the info icon showing a params form field's type and usages */
  'vision.params-form.details': 'O parametru ${{name}}',
  /** Shown in the params form when the query uses no params */
  'vision.params-form.empty': 'Dotaz nepoužívá žádné parametry. Každý $name v něm zde získá pole.',
  /** Shown in the params form while the params JSON cannot be parsed */
  'vision.params-form.invalid-json':
    'Parametry nejsou platný JSON. Opravte je v zobrazení JSON, abyste je mohli upravit zde.',
  /** A boolean param's value is not true or false; it is sent anyway */
  'vision.params-form.invalid.boolean': 'Není true ani false; odesláno jako {{value}}',
  /** A document type param's value is not a document type of the workspace; it is sent anyway */
  'vision.params-form.invalid.document-type':
    'Není typem dokumentu v tomto pracovním prostoru; přesto odesláno',
  /** A whole number param (a slice bound, a count, a field of whole numbers) holds a fraction */
  'vision.params-form.invalid.integer': 'Není celé číslo; přesto odesláno',
  /** A list param's value is not a list; it is sent anyway */
  'vision.params-form.invalid.list': 'Není seznam; odesláno jako {{value}}',
  /** A number param's value is above the largest value the query or the schema takes */
  'vision.params-form.invalid.max': 'Více než {{max}}; přesto odesláno',
  /** A number param's value is below the smallest value the query or the schema takes */
  'vision.params-form.invalid.min': 'Méně než {{min}}; přesto odesláno',
  /** A number param's value is not a number; it is sent anyway */
  'vision.params-form.invalid.number': 'Není číslo; odesláno jako text',
  /** A param's value is not one of the values the schema allows; it is sent anyway */
  'vision.params-form.invalid.option': 'Není jednou ze známých hodnot; přesto odesláno',
  /** A text param's value is not text; it is sent anyway */
  'vision.params-form.invalid.string': 'Není text; odesláno jako {{value}}',
  /** Accessible label of an item input of a list param in the params form */
  'vision.params-form.item-label': '${{name}}, položka {{index}}',
  /** Placeholder of an item input of a list param in the params form */
  'vision.params-form.item-placeholder': 'Položka',
  /**
   * Shown under a list param in the Form view when it has more items than the form renders.
   * Switch to the JSON view to edit the rest.
   */
  'vision.params-form.list-truncated':
    'Zobrazené položky: prvních {{shown}} z {{count}}. Chcete-li upravit zbytek, přepněte na JSON.',
  /** Shown in the params form when the workspace schema could not be read */
  'vision.params-form.no-schema':
    'Typy vycházejí pouze z dotazu: schéma workspace se nepodařilo načíst.',
  /** Shown in the params form while the params JSON is valid but not an object, such as a list; fields would replace it */
  'vision.params-form.not-an-object':
    'Parametry nejsou objekt JSON, proto se odesílají jako {}. Chcete-li je upravovat zde, změňte je v zobrazení JSON na objekt.',
  /** Placeholder of a params form field without a value, and the state of an unset boolean */
  'vision.params-form.not-set': 'Nenastaveno',
  /** Placeholder of a params form field whose param is null; typing sends text instead */
  'vision.params-form.null': 'null',
  /** Accessible label of the preview of an object param, which opens a dialog to edit its keys */
  'vision.params-form.object.edit': 'Upravit {{name}}',
  /** In the dialog of an object param whose keys are neither read by the query nor set */
  'vision.params-form.object.empty':
    'Dotaz nečte žádné klíče tohoto parametru. Přidejte je pomocí JSON parametrů.',
  /** Button removing a param the query does not use from the params */
  'vision.params-form.remove': 'Odebrat',
  /** Button removing every param the query does not use from the params */
  'vision.params-form.remove-all': 'Odebrat vše',
  /** Accessible label of the button removing an item from a list param */
  'vision.params-form.remove-item': 'Odebrat položku',
  /** Tooltip of the alert icon of a params form field whose param has no value */
  'vision.params-form.required': 'Dotaz selže, dokud tento parametr nebude mít hodnotu',
  /** Shown in the params form when the query does not parse */
  'vision.params-form.syntax-error':
    'Dotaz nelze zpracovat, proto jsou jeho parametry uvedeny bez typů.',
  /** In the details tooltip of a params form field: the type of value the query expects */
  'vision.params-form.type-detail': 'typ: {{type}}',
  /** Type hint of a params form field: any JSON value */
  'vision.params-form.type.any': 'libovolná hodnota JSON',
  /** Type hint of a params form field: true or false */
  'vision.params-form.type.boolean': 'true nebo false',
  /** Type hint of a params form field: an ISO 8601 date and time */
  'vision.params-form.type.datetime': 'datum a čas (ISO 8601)',
  /** Type hint of a params form field: a document ID */
  'vision.params-form.type.document-id': 'ID dokumentu',
  /** Type hint of a params form field: one of the workspace's document types */
  'vision.params-form.type.document-type': 'typ dokumentu',
  /** Type hint of a params form field: a whole number */
  'vision.params-form.type.integer': 'celé číslo',
  /** Type hint of a params form field: a list of values */
  'vision.params-form.type.list': 'seznam, každá hodnota: {{type}}',
  /** Type hint of a params form field: a number with a largest value */
  'vision.params-form.type.max': '{{type}}, nejvýše {{max}}',
  /** Type hint of a params form field: a number with a smallest value */
  'vision.params-form.type.min': '{{type}}, alespoň {{min}}',
  /** Type hint of a params form field: a number */
  'vision.params-form.type.number': 'číslo',
  /** Type hint of a params form field: an object whose keys the query reads */
  'vision.params-form.type.object': 'objekt',
  /** Type hint of a params form field: one of the values the schema allows */
  'vision.params-form.type.options': '{{type}}, jedna z povolených hodnot (počet: {{count}})',
  /** Type hint of a params form field: a number between a smallest and a largest value */
  'vision.params-form.type.range': '{{type}}, od {{min}} do {{max}}',
  /** Type hint of a params form field: text */
  'vision.params-form.type.string': 'text',
  /** Accessible label of the info icon by the unused params heading, about where types come from */
  'vision.params-form.types-details': 'O typech parametrů',
  /** Heading of the params the query does not use, listed in the params form */
  'vision.params-form.unused': 'Dotaz nepoužívá',
  /** Before the expressions that use a param, in the params form */
  'vision.params-form.used-in': 'Použito v',
  /** Accessible label of the `…` menu next to the params view tabs */
  'vision.params.actions': 'Akce parametrů',
  /** Accessible label of the button next to the params view tabs that copies the params */
  'vision.params.copy': 'Kopírovat parametry',
  /** Accessible name of the params JSON editor */
  'vision.params.editor': 'Parametry dotazu, JSON',
  /** Menu item in the params `…` menu exporting TypeScript types for the params */
  'vision.params.export-typescript': 'Exportovat TypeScript…',
  /** Tooltip of the params export menu items when the query uses no params */
  'vision.params.export-unavailable':
    'Dotaz nepoužívá žádné parametry, pro které by šlo exportovat typy',
  /** Menu item in the params `…` menu exporting a Zod schema for the params */
  'vision.params.export-zod': 'Exportovat Zod…',
  /** Note at the top of the dialog exporting types for the params */
  'vision.params.export.source':
    'Odvozeno z toho, jak dotaz používá jednotlivé parametry, vůči schématu pracovního prostoru, stejným způsobem, jakým je typuje formulář parametrů.',
  /** Shown in the params export dialog when the workspace schema could not be read */
  'vision.params.export.source-no-schema':
    'Odvozeno z toho, jak dotaz používá jednotlivé parametry. Schéma pracovního prostoru se nepodařilo načíst, takže parametry porovnávané s poli jsou typovány jen natolik, nakolik to vyplývá z dotazu.',
  /** Caution in the params export dialog when the query does not parse */
  'vision.params.export.syntax-error':
    'Dotaz nelze zpracovat, proto jsou jeho parametry typovány jako unknown, dokud se to nespraví.',
  /** Title of the dialog exporting TypeScript types for the params */
  'vision.params.export.title-typescript': 'Exportovat parametry jako TypeScript',
  /** Title of the dialog exporting a Zod schema for the params */
  'vision.params.export.title-zod': 'Exportovat parametry jako Zod',
  /** Accessible label of the button next to the params view menu that reformats the params JSON */
  'vision.params.format': 'Formátovat parametry',
  /** Accessible label of the params view dropdown, with the view it shows such as JSON */
  'vision.params.view.button': 'Upravit parametry jako: {{view}}',
  /** Menu item editing the params as a form inferred from the query */
  'vision.params.view.form': 'Formulář',
  /** Menu item editing the params as JSON */
  'vision.params.view.json': 'JSON',
  /** Accessible label of the menu switching how the params are edited */
  'vision.params.view.label': 'Upravit parametry jako',
  /** Toast shown after a query URL was pasted and loaded into the tab */
  'vision.paste.parsed': 'Dotaz byl načten ze vloženého URL',
  /** Toast shown after a curl command for a query was pasted and loaded into the tab */
  'vision.paste.parsed-curl': 'Dotaz byl načten z vloženého příkazu cURL',
  /** Toast shown when a pasted URL used a content variant the tab does not send */
  'vision.paste.unavailable-variant':
    'Vložené URL používalo variantu „{{variant}}“; vyberte ji v navigační liště, abyste dotaz spustili s ní.',
  /** Toast shown when the dataset of a pasted URL is not available here */
  'vision.paste.unknown-dataset':
    'Dataset „{{dataset}}“ ve vloženém URL zde není dostupný, ponechává se aktuální.',
  /** Toast shown when the perspective of a pasted URL cannot be used */
  'vision.paste.unsupported-perspective':
    'Perspektiva ve vložené URL zde není podporována, ponechává se aktuální.',
  /** Toast shown when a pasted URL used a content variant, but this workspace has variants switched off */
  'vision.paste.variants-disabled':
    'Vložená URL používala variantu „{{variant}}“; v tomto workspace jsou varianty vypnuté, takže se dotaz spustí bez ní.',
  /** Accessible label for the query actions menu */
  'vision.query.actions': 'Akce dotazu',
  /** Tooltip when automatic refetching is not available for the API version */
  'vision.query.auto-refetch.unsupported':
    'Automatické opakované načítání vyžaduje verzi API v2021-03-25 nebo novější.',
  /** Accessible label of the button in the query editor's corner that copies the query */
  'vision.query.copy': 'Kopírovat dotaz',
  /** Accessible name of the query editor */
  'vision.query.editor': 'Dotaz GROQ',
  /** Menu item opening the export query dialog */
  'vision.query.export': 'Exportovat dotaz…',
  /** Accessible label of the button in the query editor's corner that reformats the query */
  'vision.query.format': 'Formátovat dotaz',
  /** Toast shown when the query could not be reformatted */
  'vision.query.prettify.failed': 'Dotaz se nepodařilo naformátovat',
  /** The Fetch button while a fetch is running, stopping it; paired with Stop live */
  'vision.query.stop': 'Zastavit',
  /** Tooltip and accessible label of the Stop button, which stops the running fetch only */
  'vision.query.stop.description': 'Zastavit načítání',
  /**
   * Button next to Fetch in the classic tool that switches to the redesigned one
   * @deprecated no longer in use
   */
  'vision.redesign.try': 'Vyzkoušet nový design',
  /**
   * Tooltip of the button next to Fetch in the classic tool that switches to the redesign
   * @deprecated no longer in use
   */
  'vision.redesign.try.description':
    'Přepnout na přepracovaný Vision v betě. Kdykoli se můžete vrátit zpět z jeho postranního panelu.',
  /** Empty state of the response panel before anything was fetched */
  'vision.response.empty': 'Zatím nic nenačteno',
  /** Label for the payload size in the response tab */
  'vision.response.payload-size': 'Velikost dat',
  /** Label for the sync tags in the response tab */
  'vision.response.sync-tags': 'Sync tagy',
  /** Shown when the response carried no sync tags */
  'vision.response.sync-tags.none': 'Odpověď neobsahuje žádné sync tagy',
  /** Tooltip of a sync tag that stands for the whole of another dataset, read through a cross-dataset reference */
  'vision.response.sync-tags.other-dataset':
    'Tento tag pokrývá celý dataset „{{dataset}}“, čtený přes odkaz mezi datasety. U Sanity Live nebo živého načítání vyvolá jakákoli změna v tomto datasetu opětovné načtení.',
  /** Under the sync tags when some of them stand for nothing the lookup could find */
  'vision.response.sync-tags.partly-resolved':
    'Počet sync tagů, u kterých se nepodařilo zjistit, co označují, a jsou zobrazeny tak, jak přišly: {{count}} z {{total}}.',
  /** Under the sync tags when looking up what they stand for failed */
  'vision.response.sync-tags.resolve-failed': 'Sync tagy se nepodařilo vyřešit: {{message}}',
  /** Under the sync tags while the lookup of what they stand for is running */
  'vision.response.sync-tags.resolving': 'Řeší se sync tagy…',
  /** Tooltip of the Sync tags label while it shows what the tags stand for */
  'vision.response.sync-tags.show-raw': 'Zobrazit sync tagy v původní podobě',
  /** Tooltip of the Sync tags label while it shows the tags as they came */
  'vision.response.sync-tags.show-resolved': 'Zobrazit, co sync tagy představují',
  /** Tooltip of a sync tag the lookup could not resolve */
  'vision.response.sync-tags.unresolved':
    'Nevyřešeno: žádný typ, slug, dokument ani dataset, který dotaz porovnává nebo čte, neodpověděl s tímto tagem v rámci {{budget}} pokusů vyhledávání.',
  /** Tooltip of the sync tag that stands for the whole dataset, the `*` or `ALL` tag */
  'vision.response.sync-tags.wildcard':
    'Tento tag pokrývá celý dataset. U Sanity Live nebo živého načítání vyvolá jakákoli změna v datasetu opětovné načtení.',
  /** Under the query URL when the request went out as a POST body rather than that URL */
  'vision.response.url.sent-as-post':
    'Odesláno jako tělo POST: dotaz a parametry jsou pro URL příliš dlouhé, proto je @sanity/client odeslal jako JSON. Vložení této URL do Vision dotaz stále načte.',
  /** Toast shown after the whole result was copied from the result tree or graph */
  'vision.result.copied': 'Výsledek zkopírován do schránky',
  /** Toast shown after a value in the result was copied, with its path such as [0].author.name */
  'vision.result.copied-value': 'Zkopírováno: {{path}}',
  /**
   * Button in the result's action bar copying the result as JSON
   * @deprecated no longer in use
   */
  'vision.result.copy': 'Kopírovat výsledek',
  /** Button next to each property in the result tree, copying its value */
  'vision.result.copy-value': 'Kopírovat hodnotu',
  /** Toast confirming the document list copied a document's ID */
  'vision.result.documents.copied-id': 'Zkopírováno: {{id}}',
  /** Button on a row of the document list copying the document's ID */
  'vision.result.documents.copy-id': 'Kopírovat ID',
  /** Empty state of a document list whose result lists no documents */
  'vision.result.documents.empty': 'Výsledek neobsahuje žádné dokumenty',
  /** Button in the document list that has Agent Actions change the query for the list to show it */
  'vision.result.documents.fit': 'Upravit dotaz pomocí AI',
  /** Shown beside the button over a list whose rows lack attributes the list shows, which it names */
  'vision.result.documents.fit.description':
    'Těmto řádkům chybí {{fields}}. Agent Actions je mohou přidat do dotazu při zachování jeho filtru a komentářů; každý pokus spotřebuje jeden kredit AI.',
  /** Shown under the expected shape when the result is not a document list */
  'vision.result.documents.fit.description-invalid':
    'Agent Actions mohou upravit dotaz tak, aby vypsal dokumenty, při zachování jeho filtru a komentářů; každý pokus spotřebuje jeden kredit AI.',
  /** Shown when the query could not be changed for the document list, above the reason */
  'vision.result.documents.fit.failed': 'Dotaz se nepodařilo upravit',
  /** Shown while the first attempt at the query for the document list is written */
  'vision.result.documents.fit.progress': 'Upravuje se dotaz pro seznam…',
  /** Shown when some items of the result have no _id, with how many and how many items there are */
  'vision.result.documents.invalid.missing-id':
    'Počet položek bez _id: {{count}} z {{total}}, proto je zobrazení Documents nemůže vypsat. Pole _id je povinné. Pole _type, title, subtitle a media jsou nepovinná. Očekávaný tvar:',
  /** Shown when the result is not an array, so Documents cannot list it */
  'vision.result.documents.invalid.not-array':
    'Tento výsledek není pole, takže jej Documents nemohou vypsat. Pole _id je povinné. Pole _type, title, subtitle a media jsou volitelná. Očekávaný tvar:',
  /** Button on a row of the document list opening the document in a new browser tab */
  'vision.result.documents.open-new-tab': 'Otevřít na nové kartě',
  /** Tooltip and accessible label of the button after an `_id` or `_ref` in the result tree, opening that document */
  'vision.result.edit-document': 'Upravit dokument',
  /** Accessible name of the read-only editor showing the result as JSON */
  'vision.result.editor': 'Výsledek, JSON',
  /** Empty state of the result view */
  'vision.result.empty': 'Spusťte dotaz a zobrazte zde jeho výsledek',
  /** Menu item saving the result as a CSV file */
  'vision.result.export-csv': 'Uložit jako CSV…',
  /** Menu item saving the result as a JSON file */
  'vision.result.export-json': 'Uložit jako JSON…',
  /** Menu item opening the TypeScript export dialog */
  'vision.result.export-typescript': 'Exportovat TypeScript…',
  /** Menu item opening the Zod export dialog */
  'vision.result.export-zod': 'Exportovat Zod…',
  /** Button on a graph node hiding the objects and arrays it holds */
  'vision.result.graph.collapse': 'Skrýt obsah',
  /** Button on a collapsed graph node showing the objects and arrays it holds again */
  'vision.result.graph.expand': 'Zobrazit obsažené objekty a pole (počet: {{count}})',
  /** Button fitting the whole graph in view */
  'vision.result.graph.fit': 'Přizpůsobit zobrazení',
  /** Accessible label of the graph, saying how to move around in it */
  'vision.result.graph.label':
    'Graf výsledku: přetažením se posunete, kolečkem přiblížíte; při zaměření šipky posouvají, + a - mění přiblížení, 0 přizpůsobí zobrazení',
  /** Ends the note on a graph that leaves part of this result out */
  'vision.result.graph.left-out-hint': 'Stromové zobrazení a JSON zobrazují vše.',
  /** The last row of a graph node with more entries than it lists */
  'vision.result.graph.more': '… a další ({{count}})',
  /** Note on a graph of a result with more objects and arrays than it draws */
  'vision.result.graph.node-limit': 'Vykresleno je pouze prvních {{nodes}} objektů a polí.',
  /**
   * Note on a graph whose objects or arrays have more entries than it lists; the nodes are the
   * ones in this result, each with its number of entries
   */
  'vision.result.graph.partial': 'Pro {{nodes}} je uvedeno pouze prvních {{rows}} položek.',
  /** After the objects and arrays the note names, how many more list only their first entries */
  'vision.result.graph.partial.more': 'a další (počet: {{count}})',
  /** An object or array in the note, with how many entries it has (always more than listed) */
  'vision.result.graph.partial.node': '{{name}} (položek: {{entries}})',
  /** Title of the graph node of the result itself */
  'vision.result.graph.root': 'výsledek',
  /** Button zooming into the graph */
  'vision.result.graph.zoom-in': 'Přiblížit',
  /** Button zooming out of the graph */
  'vision.result.graph.zoom-out': 'Oddálit',
  /** Tooltip and accessible label of the result header's menu of export and save options */
  'vision.result.more-actions': 'Další akce',
  /** Accessible label of the result view dropdown, with the view it shows such as JSON */
  'vision.result.view.button': 'Zobrazení výsledku: {{view}}',
  /** View listing a result shaped `*[]{_id, _type, title?, subtitle?, media?}` as document previews */
  'vision.result.view.documents': 'Dokumenty',
  /** View showing the result as a graph of its objects and arrays */
  'vision.result.view.graph': 'Graf',
  /** View showing the result as indented JSON text, to select and copy from */
  'vision.result.view.json': 'JSON',
  /** Accessible label of the menu that switches how the result shows */
  'vision.result.view.label': 'Zobrazení výsledku',
  /** View showing the result as a tree to browse */
  'vision.result.view.tree': 'Strom',
  /** Empty state of the Shared tabs and Restore tabs drawers when the search matches nothing */
  'vision.saved.empty-search': 'Vašemu hledání neodpovídají žádné karty',
  /** Toast shown when a shared link names an API version that does not exist */
  'vision.saved.link-invalid-api-version':
    'Tento sdílený odkaz se nepodařilo otevřít: „{{apiVersion}}“ není platná verze API.',
  /** Toast shown when a shared link has a parameter whose value is not valid JSON */
  'vision.saved.link-invalid-params':
    'Tento sdílený odkaz se nepodařilo otevřít: hodnota parametru „{{param}}“ není platný JSON.',
  /** Toast shown when a shared link carries no query */
  'vision.saved.link-missing-query':
    'Tento sdílený odkaz se nepodařilo otevřít: neobsahuje žádný dotaz.',
  /** Toast shown when a shared link is not the URL of a Content Lake query */
  'vision.saved.link-not-a-query-url':
    'Tento sdílený odkaz se nepodařilo otevřít: nejde o URL dotazu.',
  /** Menu item loading a shared tab into the active tab */
  'vision.saved.load-in-current-tab': 'Načíst do aktuální karty',
  /** Menu item opening a shared tab in a new tab */
  'vision.saved.open-in-new-tab': 'Otevřít na nové kartě',
  /** Toast shown when saved queries were opened as tabs, which happens once in each browser */
  'vision.saved.opened-as-tabs': 'Počet uložených dotazů otevřených jako karty: {{count}}',
  /** Menu item renaming a shared tab */
  'vision.saved.rename': 'Přejmenovat',
  /** Toast shown when an opened shared tab used a content variant the tab does not send */
  'vision.saved.unavailable-variant':
    'Tato sdílená karta používala variantu „{{variant}}“; vyberte ji v navigační liště, aby se dotaz spustil s ní.',
  /** Toast shown when an opened shared tab names a dataset that is not available here */
  'vision.saved.unknown-dataset':
    'Dataset „{{dataset}}“ této sdílené karty zde není dostupný, ponechává se aktuální.',
  /** Toast shown when an opened shared tab used a content variant, but this workspace has variants switched off */
  'vision.saved.variants-disabled':
    'Tato sdílená karta používala variantu „{{variant}}“; v tomto workspace jsou varianty vypnuté, takže se dotaz spustí bez ní.',
  /** Completion detail of a document type name without a title, in `_type == "…"` */
  'vision.schema.editor.document-type': 'Typ dokumentu',
  /** Under a field's type in its completion info and hover: the schema types that declare it */
  'vision.schema.editor.field-of': 'Pole typu {{types}}',
  /** Link at the end of an operator's hover documentation in the query editor */
  'vision.schema.editor.operator-reference': 'Reference operátorů GROQ',
  /** Under a param's type in its hover, when the params give it no value yet */
  'vision.schema.editor.param-not-set':
    'V parametrech zatím není žádná hodnota; očekává se podle toho, jak ji dotaz používá',
  /** Under a param's type in its hover: the type is its value in the params */
  'vision.schema.editor.param-value': 'Jeho hodnota v parametrech',
  /** Completion detail of the fields every document or reference has (`_id`, `_ref`) */
  'vision.schema.editor.system-field': 'Systémové pole',
  /** Explains the settings that switch Vision's AI features off */
  'vision.settings.ai.description':
    'Tyto funkce zapisují pomocí Sanity Agent Actions a spotřebovávají kredity AI vaší organizace. Vypněte ty, které nechcete; volba se uloží v tomto prohlížeči.',
  /** Switch in the settings for editing queries with Agent Actions */
  'vision.settings.ai.edit-query': 'Upravovat dotazy',
  /** Description of the switch for editing queries with Agent Actions */
  'vision.settings.ai.edit-query.description': 'Funkce Upravit změní dotaz podle vašeho popisu.',
  /** Switch in the settings that turns every AI feature on or off */
  'vision.settings.ai.enabled': 'Používat funkce AI',
  /** Switch in the settings for explaining queries with Agent Actions */
  'vision.settings.ai.explain-query': 'Vysvětlovat dotazy',
  /** Description of the switch for explaining queries with Agent Actions */
  'vision.settings.ai.explain-query.description':
    'Funkce Vysvětlit mi to v panelu Vysvětlit. Plán dotazu zůstává dostupný.',
  /** Switch in the settings for fixing lint problems with Agent Actions */
  'vision.settings.ai.fix-lint': 'Opravovat problémy lintu',
  /** Description of the switch for fixing lint problems with Agent Actions */
  'vision.settings.ai.fix-lint.description':
    'Funkce Opravit pomocí AI v panelu Lint opraví problémy, které linter našel.',
  /** Switch in the settings for generating mutations with Agent Actions */
  'vision.settings.ai.generate-mutations': 'Generovat mutace',
  /** Description of the switch for generating mutations with Agent Actions */
  'vision.settings.ai.generate-mutations.description':
    'Funkce Generovat v panelu Mutate vytvoří mutace podle popisu.',
  /** Switch in the settings for generating queries with Agent Actions */
  'vision.settings.ai.generate-query': 'Generovat dotazy',
  /** Description of the switch for generating queries with Agent Actions */
  'vision.settings.ai.generate-query.description': 'Funkce Generovat vytvoří dotaz podle popisu.',
  /** Title of the settings that switch Vision's AI features off */
  'vision.settings.ai.title': 'Funkce AI',
  /** Button in the settings dialog that clears the stored state */
  'vision.settings.clear-storage': 'Vymazat úložiště',
  /** Confirmation button for clearing the storage */
  'vision.settings.clear-storage.confirm': 'Ano, vymazat úložiště',
  /** Explanation of what clearing the storage does */
  'vision.settings.clear-storage.description':
    'Smaže knihovnu funkcí a zavřené karty a v tomto prohlížeči obnoví otevřené karty a tyto výchozí hodnoty. Sdílené karty zůstanou zachovány.',
  /** Toast shown after the storage was cleared */
  'vision.settings.clear-storage.success': 'Úložiště bylo vymazáno',
  /** Explanation at the top of the settings dialog */
  'vision.settings.description':
    'Výchozí hodnoty pro nové karty. Otevřené karty si ponechají vlastní možnosti.',
  /** Switch in the settings that reformats a prettified query when the query editor is resized */
  'vision.settings.editor.auto-format-on-resize': 'Automaticky formátovat GROQ při změně velikosti',
  /** Description of the switch that reformats a prettified query when the query editor is resized */
  'vision.settings.editor.auto-format-on-resize.description':
    'Když se editor dotazů zúží nebo rozšíří, dotaz uspořádaný funkcí Prettify se uspořádá znovu pro novou šířku. Dotazy, které jste naformátovali sami, zůstanou beze změny.',
  /** Title of the settings section about the query editor */
  'vision.settings.editor.title': 'Editor dotazů',
  /** Explains the settings that pick the snippets of the Export query dialog and their order */
  'vision.settings.export-snippets.description':
    'Úryvky, které dialog Export query nabízí, jako své karty v tomto pořadí. Ty, které nepoužíváte, vypněte; volba se uloží v tomto prohlížeči.',
  /** Accessible label of the button that moves an export snippet one tab later */
  'vision.settings.export-snippets.move-down': 'Posunout {{snippet}} dolů',
  /** Accessible label of the button that moves an export snippet one tab earlier */
  'vision.settings.export-snippets.move-up': 'Posunout {{snippet}} nahoru',
  /** Button that shows every export snippet again, in the default order */
  'vision.settings.export-snippets.reset': 'Obnovit výchozí nastavení',
  /** Title of the settings that pick the snippets of the Export query dialog */
  'vision.settings.export-snippets.title': 'Úryvky pro export',
  /** Explains the setting listing the fields left out of History diffs */
  'vision.settings.history-diff.description':
    'Jedna cesta k poli na řádek. Cesta se shoduje v libovolné hloubce výsledku, takže _rev skryje revizi každého dokumentu v něm. Každý diff je může stále zobrazit.',
  /** Button restoring the default fields left out of History diffs */
  'vision.settings.history-diff.reset': 'Obnovit výchozí hodnoty',
  /** Label of the setting listing the fields left out of History diffs */
  'vision.settings.history-diff.title': 'Pole skrytá v rozdílech historie',
  /** Switch in the settings that lets the Sync tags row show what each tag stands for */
  'vision.settings.response.resolve-sync-tags': 'Přeložit sync tagy',
  /** Description of the switch that lets the Sync tags row show what each tag stands for */
  'vision.settings.response.resolve-sync-tags.description':
    'Zobrazí dokumenty, které každý sync tag v panelu Response zastupuje: každý dokument, typ, id nebo slug. Kliknutím na Sync tags přepnete na tagy v původní podobě. Nalezení dokumentů odešle několik dalších dotazů do datasetu, ze kterého odpověď pochází.',
  /** Title of the settings section about the Response panel */
  'vision.settings.response.title': 'Panel odpovědi',
  /** Switch in the settings that turns the Content Source Map features on */
  'vision.settings.source-map.enabled': 'Funkce Content Source Map',
  /** Description of the switch in the settings that turns the Content Source Map features on */
  'vision.settings.source-map.enabled.description':
    'Zobrazí možnost „Include content source map“ a kartu Content Source Map. Když je vypnuto, dotazy ani úryvky Export query si source map nikdy nevyžádají.',
  /** Label of the setting picking the `resultSourceMap` value queries send */
  'vision.settings.source-map.format': 'Formát source map',
  /** Option of the content source map format setting: `resultSourceMap: true` */
  'vision.settings.source-map.format.default': 'Standardní (true)',
  /** Description of the setting picking the `resultSourceMap` value queries send */
  'vision.settings.source-map.format.description':
    'Hodnota resultSourceMap odeslaná vždy, když dotaz žádá o source map: se zapnutou volbou „Include content source map“, při Fetch source map a v úryvcích Export query.',
  /** Option of the content source map format setting: `resultSourceMap: 'withKeyArraySelector'` */
  'vision.settings.source-map.format.with-key-array-selector':
    'Položky pole podle _key (withKeyArraySelector)',
  /** Title of the settings section about Content Source Maps */
  'vision.settings.source-map.title': 'Content Source Map',
  /** Title of the settings dialog */
  'vision.settings.title': 'Nastavení',
  /** Empty state of the shared tabs panel */
  'vision.shared.empty':
    'Zatím žádné sdílené karty. Chcete-li nějakou sdílet se všemi, kdo používají tento dataset, použijte Share tab v nabídce More actions nad jejím dotazem.',
  /** Shortcut description: close dialogs and menus */
  'vision.shortcuts.close': 'Zavřít dialogy a nabídky',
  /** Shortcut description: close the query tab that is showing */
  'vision.shortcuts.close-tab': 'Zavřít aktuální kartu',
  /** Shortcut that lists the functions matching the name being typed in the query editor */
  'vision.shortcuts.complete': 'Dokončit název funkce',
  /** Shortcut description: copy the query, or the params while they have focus */
  'vision.shortcuts.copy-query': 'Zkopírovat dotaz, nebo parametry, když mají fokus',
  /** Shortcut that turns the selected projection, or the one around the cursor, into a custom function */
  'vision.shortcuts.extract-function': 'Extrahovat projekci na kurzoru do funkce',
  /** Shortcut description: run the query */
  'vision.shortcuts.fetch': 'Spustit dotaz',
  /**
   * Note under the editor shortcuts in the keyboard shortcuts dialog. Tab indents inside the code
   * editors, so the keyboard needs another way out of them
   */
  'vision.shortcuts.leave-editor':
    'Tab v editoru odsazuje. Chcete-li editor opustit pomocí klávesnice, stiskněte Esc a během dvou sekund Tab nebo Shift+Tab.',
  /** Shortcut description: open a new query tab */
  'vision.shortcuts.new-tab': 'Otevřít novou kartu',
  /** Shortcut description: move the cursor to the next lint finding in the query editor */
  'vision.shortcuts.next-finding': 'Přejít na další nález lintu',
  /** Shortcut description: show the query tab after the current one, the first after the last */
  'vision.shortcuts.next-tab': 'Přejít na další kartu',
  /** Shortcut description: reformat the query, or the params JSON while it has focus */
  'vision.shortcuts.prettify': 'Formátovat dotaz nebo JSON parametrů, pokud je aktivní',
  /** Shortcut description: show the query tab before the current one, the last before the first */
  'vision.shortcuts.previous-tab': 'Přejít na předchozí kartu',
  /**
   * Note under the tab shortcuts in the keyboard shortcuts dialog. Browsers keep VS Code's keys
   * for their own tabs, except in an app window, which has none; `keys` lists them, eg "⌘+N, ⌘+W"
   */
  'vision.shortcuts.tabs-app-window':
    'Klávesové zkratky VS Code pro karty fungují i v okně nainstalované aplikace: {{keys}}',
  /** Title of the keyboard shortcuts dialog */
  'vision.shortcuts.title': 'Klávesové zkratky',
  /** Sidebar item and drawer title for the tabs closed in the last 30 days, which can be reopened */
  'vision.sidebar.closed-tabs': 'Obnovit karty',
  /** Sidebar toggle: show icons only */
  'vision.sidebar.collapse': 'Sbalit postranní panel',
  /** Sidebar toggle: show labels next to the icons */
  'vision.sidebar.expand': 'Rozbalit postranní panel',
  /** Accessible label for the sidebar navigation */
  'vision.sidebar.label': 'Postranní panel Vision',
  /** Sidebar item opening the settings dialog */
  'vision.sidebar.settings': 'Nastavení',
  /** Sidebar item and drawer title for shared tabs, the tabs stored as shared queries */
  'vision.sidebar.shared-queries': 'Sdílené karty',
  /** Sidebar item opening the keyboard shortcuts dialog */
  'vision.sidebar.shortcuts': 'Klávesové zkratky',
  /** Accessible name of the read-only editor showing the content source map as JSON */
  'vision.source-map.editor': 'Content source map, JSON',
  /** Empty state of the content source map panel */
  'vision.source-map.empty': 'Tato odpověď neobsahuje content source map.',
  /** Empty state of the content source map panel after "Fetch source map" came back without one */
  'vision.source-map.empty-after-fetch': 'Dotaz vrátil odpověď bez content source map.',
  /** Button in the content source map panel that runs the query once with a source map */
  'vision.source-map.fetch': 'Načíst source map',
  /** Explains the "Fetch source map" button */
  'vision.source-map.fetch.description':
    'Jednou spustí dotaz se source map, pouze pro tuto kartu. Výsledek a vaše možnosti zůstanou beze změny.',
  /** Shown when "Fetch source map" failed; `message` is the error */
  'vision.source-map.fetch.error': 'Source map se nepodařilo načíst: {{message}}',
  /** Explains the "Include content source map" option, next to the button that shows it */
  'vision.source-map.include-hint':
    'Chcete-li získat source map při každém načtení, zapněte v Možnostech „Include content source map“. Fragmenty z Export query ji pak budou také vyžadovat.',
  /** Beside the content source map's view menu, when the map came from "Fetch source map" */
  'vision.source-map.one-off': 'Načteno jednorázově, do dalšího načtení',
  /** Button in the content source map panel that opens Options on "Include content source map" */
  'vision.source-map.show-option': 'Zobrazit možnost',
  /** Accessible label of the divider between the result and the response details panel */
  'vision.split.bottom-panel':
    'Změna velikosti panelu s podrobnostmi odpovědi: přetáhněte nebo použijte šipky; Home a End přejdou na meze, Enter obnoví výchozí hodnotu',
  /** Accessible label of the divider between the query editor and the params */
  'vision.split.query-params':
    'Změna velikosti dotazu a parametrů: přetáhněte nebo použijte šipky; Home a End přejdou na meze, Enter obnoví výchozí hodnotu',
  /** Accessible label of the divider between the query editor and the request details panel */
  'vision.split.request-bottom-panel':
    'Změna velikosti panelu s podrobnostmi požadavku: přetáhněte nebo použijte šipky; Home a End přejdou na meze, Enter obnoví výchozí hodnotu',
  /** Accessible label of the divider between the request and response panes */
  'vision.split.request-response':
    'Změna velikosti panelů požadavku a odpovědi: přetáhněte nebo použijte šipky; Home a End přejdou na meze, Enter obnoví výchozí hodnotu',
  /** Toast shown when the tab being shared is the same query as one already shared */
  'vision.tabs.already-shared': 'Tato karta je již sdílena',
  /** Accessible label for the button closing a query tab */
  'vision.tabs.close-tab': 'Zavřít kartu',
  /** Accessible label for the list of query tabs */
  'vision.tabs.label': 'Karty dotazů',
  /** Accessible label for the button opening a new query tab */
  'vision.tabs.new-tab': 'Nová karta',
  /**
   * Menu item sharing a tab with everyone using the dataset, or sharing a shared tab again after
   * it changed, and the title of the dialog confirming a first share
   */
  'vision.tabs.share': 'Sdílet kartu',
  /** Toast shown when sharing a tab failed */
  'vision.tabs.share-failed': 'Kartu se nepodařilo sdílet',
  /** Toast shown when a tab was shared */
  'vision.tabs.share-success': 'Karta byla sdílena',
  /** Toast shown when a shared tab was shared again, replacing what was shared */
  'vision.tabs.share-update-success': 'Sdílená karta byla aktualizována',
  /** Accessible label of the icon marking a tab the user shared */
  'vision.tabs.shared': 'Sdílená karta',
  /** Toast shown when edits to a shared tab could not be saved, so they are undone */
  'vision.tabs.sync-failed': 'Vaše úpravy sdílené karty se nepodařilo uložit',
  /** Placeholder of the input renaming a tab */
  'vision.tabs.title-placeholder': 'Název karty',
  /** Menu item that stops sharing a tab: the tab stays open, only for the user who shared it */
  'vision.tabs.unshare': 'Přestat sdílet kartu',
  /** Toast shown when unsharing a tab failed */
  'vision.tabs.unshare-failed': 'Sdílení karty se nepodařilo zrušit',
  /** Toast shown when a tab was unshared */
  'vision.tabs.unshare-success': 'Sdílení karty bylo zrušeno',
  /** Title of a tab whose query is still empty */
  'vision.tabs.untitled': 'Nepojmenovaný dotaz',
  /** Title the browser shows for the WebMCP tool that lints a query */
  'vision.webmcp.check-query': 'Zkontrolovat dotaz GROQ ve Vision',
  /** Title the browser shows for the WebMCP tool that describes the workspace schema */
  'vision.webmcp.describe-schema': 'Popsat schéma ve Vision',
  /** Title the browser shows for the WebMCP tool that returns a query plan */
  'vision.webmcp.explain-query': 'Vysvětlit dotaz GROQ ve Vision',
  /** Title the browser shows for the WebMCP tool that reads the active Vision tab */
  'vision.webmcp.get-state': 'Přečíst otevřenou kartu Vision',
  /** Title the browser shows for the WebMCP tool that opens a query in a new tab */
  'vision.webmcp.open-query': 'Otevřít dotaz GROQ ve Vision',
  /** Title the browser shows for the WebMCP tool that runs mutations as a dry run */
  'vision.webmcp.preview-mutations': 'Náhled mutací ve Vision',
  /** Title the browser shows for the WebMCP tool that runs a query */
  'vision.webmcp.run-query': 'Spustit dotaz GROQ ve Vision',
})
