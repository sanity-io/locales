import {removeUndefinedLocaleResources} from 'sanity'

export default removeUndefinedLocaleResources({
  /** Label for action "Copy to clipboard", tied to the "Query URL" field. Also used for accessibility purposes on button */
  'action.copy-url-to-clipboard': 'Kopiera till urklipp',
  /**
   * Label for deleting a query
   * @deprecated no longer in use
   */
  'action.delete': 'Radera',
  /**
   * Label for editing a query's title
   * @deprecated no longer in use
   */
  'action.edit-title': 'Redigera titel',
  /**
   * Label for stopping an ongoing listen operation
   * @deprecated no longer in use
   */
  'action.listen-cancel': 'Stoppa',
  /**
   * Label for setting up a listener
   * @deprecated no longer in use
   */
  'action.listen-execute': 'Lyssna',
  /**
   * Label for query loading table
   * @deprecated no longer in use
   */
  'action.load-queries': 'Ladda frågor',
  /**
   * Label for loading a query
   * @deprecated no longer in use
   */
  'action.load-query': 'Ladda fråga',
  /** Label for cancelling an ongoing query */
  'action.query-cancel': 'Avbryt',
  /** Label for executing the query, eg doing a fetch */
  'action.query-execute': 'Hämta',
  /**
   * Label for saving a query
   * @deprecated no longer in use
   */
  'action.save-personal-copy': 'Spara personlig kopia',
  /**
   * Label for saving a personal query
   * @deprecated no longer in use
   */
  'action.save-personal-query': 'Spara som personlig',
  /**
   * Label for saving a query
   * @deprecated no longer in use
   */
  'action.save-query': 'Spara fråga',
  /**
   * Label for saving a shared query
   * @deprecated no longer in use
   */
  'action.save-shared-query': 'Spara som delad',
  /**
   * Label for unsharing a query
   * @deprecated no longer in use
   */
  'action.unshare': 'Sluta dela',
  /**
   * Label for updating a query
   * @deprecated no longer in use
   */
  'action.update': 'Uppdatera',

  /**
   * Label for actions user can take
   * @deprecated no longer in use
   */
  'label.actions': 'Åtgärder',
  /**
   * Label for all saved queries
   * @deprecated no longer in use
   */
  'label.all': 'Alla',
  /**
   * Label for saved queries that have been edited
   * @deprecated no longer in use
   */
  'label.edited': 'Redigerad',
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
  'label.saved-at': 'Sparad den',
  /**
   * Saved queries
   * @deprecated no longer in use
   */
  'label.saved-queries': 'Sparade frågor',
  /** Search queries */
  'label.search-queries': 'Sök frågor',
  /** Share query */
  'label.share': 'Dela',
  /**
   * Label for query type "shared"
   * @deprecated no longer in use
   */
  'label.shared': 'Delad',
  /**
   * Label for saved query type "team"
   * @deprecated no longer in use
   */
  'label.team': 'Team',
  /** Label for untitled query fallback */
  'label.untitled-query': 'Namnlös',

  /** Error message for when the "Params" input are not a valid json */
  'params.error.params-invalid-json': 'Parametrarna är inte giltig JSON',
  /** Label for "Params" (parameters) editor/input */
  'params.label': 'Parametrar',

  /** Label for 'Column' indicator when there is an error within the query */
  'query.error.column': 'Kolumn',
  /** Label for 'Line' indicator when there is an error within the query */
  'query.error.line': 'Rad',
  /** Extra explanation when a 400 is returned for a release perspective on an old API version */
  'query.error.unsupported-release-perspective':
    'Den här API-versionen stöder inte komplexa perspektiv. Använd {{apiVersion}} eller senare.',
  /** Extra explanation when a 400 is returned for a variant on an incompatible API version */
  'query.error.unsupported-variant':
    'Den här API-versionen stöder inte innehållsvarianter. Använd {{apiVersion}} eller senare.',
  /** Label for "Query" editor/input */
  'query.label': 'Förfrågan',
  /** Label for the "Query URL" field, shown after executing a query, and allows for copying */
  'query.url': 'Förfrågnings-URL',

  /** Label for "End to End time" information of the fetched query */
  'result.end-to-end-time-label': 'End-to-end',
  /** Label for "Execution time" information of the fetched query */
  'result.execution-time-label': 'Exekvering',
  /** Label for "Result" explorer/view */
  'result.label': 'Resultat',
  /** Tooltip text shown when the query result is not encodable as CSV */
  'result.save-result-as-csv.not-csv-encodable': 'Resultatet kan inte kodas som CSV',
  /**
   * Label for "Save result as" result action
   * @deprecated no longer in use
   */
  'result.save-result-as-format': 'Spara resultat som <SaveResultButtons/>',
  /**
   * "Not applicable" message for when there is no Execution time or End to End time information
   * available for the query (eg when the query has not been executed, or errored)
   */
  'result.timing-not-applicable': 'ej tillämplig',

  /**
   * Query already saved error label
   * @deprecated no longer in use
   */
  'save-query.already-saved': 'Frågan är redan sparad',
  /** Save error label */
  'save-query.error': 'Fel vid sparning av fråga',
  /**
   * Save personal copy success label
   * @deprecated no longer in use
   */
  'save-query.personal-copy-success': 'Personlig kopia sparad',
  /** Warning displayed before sharing a query */
  'save-query.share-warning':
    'Delade frågor lagras som dokument i ditt dataset och räknas mot din dokumentkvot.',
  /**
   * Save shared query success label
   * @deprecated no longer in use
   */
  'save-query.shared-success': 'Delad fråga sparad',
  /**
   * Save success label
   * @deprecated no longer in use
   */
  'save-query.success': 'Frågan sparad',
  /**
   * Save unshared query success label
   * @deprecated no longer in use
   */
  'save-query.unshared-success': 'Fråga flyttad till personlig',

  /** Label for the "API version" dropdown in settings */
  'settings.api-version-label': 'API-version',
  /** Tooltip shown when the API version selector is locked because a variant is selected */
  'settings.api-version-locked-for-variant':
    'När en variant är vald måste API-versionen vara {{apiVersion}}.',
  /**
   * Label for the "Custom API version" input in settings, shown when "other" is chosen as API version
   * @deprecated no longer in use
   */
  'settings.custom-api-version-label': 'Anpassad API-version',
  /** Label for the "Dataset" dropdown in vision settings */
  'settings.dataset-label': 'Dataset',
  /** Error label for when the API version in 'Custom API version' input is invalid */
  'settings.error.invalid-api-version': 'Ogiltig API-version',
  /**
   * Label for the "other" versions within the "API version" dropdown
   * @deprecated no longer in use
   */
  'settings.other-api-version-label': 'Annat',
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
    'Perspektivet "<code>previewDrafts</code>" har bytt namn till "<code>drafts</code>" och är nu inaktuellt. Denna ändring gäller för alla versioner med stöd för perspektiv (>= v2021-03-25).',
  /**
   * Call to action to read the docs related to "Perspectives"
   * @deprecated no longer in use
   */
  'settings.perspectives.action.docs-link': 'Läs dokumentationen',
  /** Option for selecting default perspective */
  'settings.perspectives.default': 'Inget perspektiv (API-standard)',
  /**
   * Description for popover that explains what "Perspectives" are
   * @deprecated no longer in use
   */
  'settings.perspectives.description':
    'Perspektiv låter din förfrågan köras mot olika "vyer" av innehållet i ditt dataset',
  /**
   * Description for upcoming default perspective change
   * @deprecated no longer in use
   */
  'settings.perspectives.new-default.description':
    'Standardperspektivet kommer att ändras från "<code>raw</code>" till "<code>published</code>" i en kommande API-version. Vänligen se dokumentationen för mer detaljer.',
  /**
   * Label for the pinned release perspective
   * @deprecated no longer in use
   */
  'settings.perspectives.pinned-release-label': 'pinnad release',
  /** Label for the scheduled drafts perspective */
  'settings.perspectives.scheduled-drafts': 'Schemalagda utkast',
  /**
   * Title for popover that explains what "Perspectives" are
   * @deprecated no longer in use
   */
  'settings.perspectives.title': 'Perspektiv',

  /** Tooltip and accessible label of the `…` buttons that open a menu of more actions */
  'vision.actions.more': 'Fler åtgärder',
  /** Tooltip line of every control that calls Sanity Agent Actions, which bills AI credits */
  'vision.agent-actions.credits': 'Använder en AI-kredit per begäran',
  /** Under an Agent Actions control: the organization's AI credits balance this month */
  'vision.ai-credits.balance': '{{balance}} av {{quota}} AI-krediter kvar den här månaden.',
  /** Under an Agent Actions control: the credits used beyond the plan's monthly quota */
  'vision.ai-credits.deficit':
    '{{used}} AI-krediter har använts den här månaden, {{deficit}} fler än de {{quota}} som ingår.',
  /** Body of the out-of-credits card, with the credits used and the plan's monthly quota */
  'vision.ai-credits.limit.description':
    'Din organisation har använt {{used}} av sina {{quota}} AI-krediter den här månaden, så Sanity Agent Actions är pausade till nästa månad eller tills dess utgiftsgräns höjs.',
  /** Body of the out-of-credits card when the usage and the quota are unknown */
  'vision.ai-credits.limit.description-unknown':
    'Din organisation har nått sin utgiftsgräns för AI-krediter, så Sanity Agent Actions är pausade till nästa månad eller tills gränsen höjs.',
  /** Body of the out-of-credits card where a bigger plan comes with more credits */
  'vision.ai-credits.limit.description-upgrade':
    'Din organisation har använt {{used}} av de {{quota}} AI-krediter som ingår i dess plan den här månaden, så Sanity Agent Actions är pausade till nästa månad eller tills planen uppgraderas.',
  /** Body of the out-of-credits card where a bigger plan comes with more credits, when the usage and the quota are unknown */
  'vision.ai-credits.limit.description-upgrade-unknown':
    'Din organisation har använt alla AI-krediter som ingår i dess plan den här månaden, så Sanity Agent Actions är pausade till nästa månad eller tills planen uppgraderas.',
  /** Link in the out-of-credits card to the documentation of AI credits */
  'vision.ai-credits.limit.learn-more': 'Så fungerar AI-krediter',
  /** Button in the out-of-credits card leading to the organization's spending limits in Manage */
  'vision.ai-credits.limit.manage': 'Hantera AI-krediter',
  /** Title of the card shown where the organization is out of AI credits */
  'vision.ai-credits.limit.title': 'AI-krediterna är slut',
  /** Button in the out-of-credits card opening the upsell dialog for a plan with more AI credits */
  'vision.ai-credits.limit.upgrade': 'Uppgradera plan',
  /** Link after the AI credits note, to the organization's AI usage in Manage */
  'vision.ai-credits.usage': 'AI-användning',
  /** Under an Agent Actions control: the credits used, on a plan without a quota */
  'vision.ai-credits.used': '{{used}} AI-krediter har använts den här månaden.',
  /** Button in the request column's action bar naming the API version requests go out with */
  'vision.api-version.button': 'API {{version}}',
  /** The API version button while queries go through the API CDN */
  'vision.api-version.button-cdn': 'API CDN {{version}}',
  /** The API version button while the "Other" API version input holds an unfinished version */
  'vision.api-version.button-invalid': 'Ofullständig API-version',
  /** Tooltip of the API version button */
  'vision.api-version.tooltip':
    'Frågor körs mot API-version {{version}}. Välj för att ändra i Alternativ.',
  /** Tooltip of the API version button while queries go through the API CDN */
  'vision.api-version.tooltip-cdn':
    'Frågor körs mot API CDN med API-version {{version}}. Välj för att ändra i Alternativ.',
  /**
   * Tooltip of the API version button while the API CDN is asked for but the perspective, as the
   * perspective select names it, keeps queries on the API
   */
  'vision.api-version.tooltip-cdn-blocked':
    'Frågor körs mot API:et med API-version {{version}}, inte API CDN: det stöder inte perspektivet {{perspective}}. Välj för att ändra i Alternativ.',
  /** Tooltip of the API version button while the "Other" input holds an unfinished version */
  'vision.api-version.tooltip-invalid':
    'API-versionen i Alternativ är ofullständig, så inget kan hämtas förrän den är komplett.',
  /** Tooltip of the API version button while a selected variant forces the variants API version */
  'vision.api-version.tooltip-locked':
    'Frågor körs mot API-version {{version}}, vilket den valda varianten kräver.',
  /**
   * Tooltip of the API version button while the API version is too old for the tab's perspective,
   * which is left off the queries; the perspective is named as the perspective select names it
   */
  'vision.api-version.tooltip-perspective-not-sent':
    'Frågor körs mot API-version {{version}} utan perspektivet {{perspective}}, som den här versionen inte stöder. Välj för att se varför i Alternativ.',
  /** When a tab in the Restore tabs drawer was closed; `date` is the date and time */
  'vision.closed-tabs.closed-at': 'Stängd {{date}}',
  /** Menu item deleting a tab from the Restore tabs drawer for good */
  'vision.closed-tabs.delete': 'Ta bort permanent',
  /** Empty state of the Restore tabs drawer */
  'vision.closed-tabs.empty': 'Inga stängda flikar. Flikar du stänger sparas här i 30 dagar.',
  /** Menu item reopening a tab from the Restore tabs drawer */
  'vision.closed-tabs.restore': 'Återställ flik',
  /** Copy button of a pane header, for a moment after it copied */
  'vision.copied': 'Kopierat',
  /** Label of the document after the change in the Delta panel */
  'vision.delta.after': 'Efter',
  /** Label of the document before the change in the Delta panel */
  'vision.delta.before': 'Före',
  /** What the Delta panel does */
  'vision.delta.description':
    'Kör frågan i deltaläge, som GROQ-drivna webhooks, listeners och Sanity Functions gör: before() och after() är ett dokument före och efter en ändring, @ är dokumentet efter ändringen och delta::changedAny() jämför dem. Den körs i webbläsaren med groq-js. En tom sida betyder inget dokument: ändringen skapar eller raderar det.',
  /** Label of the document ID field in the Delta panel */
  'vision.delta.document-id': 'Dokument-ID',
  /** Shown when there is a query but no documents to compare */
  'vision.delta.empty':
    'Läs in ett dokuments historik, eller skriv in dokumenten under Före och Efter.',
  /** Shown when the query fails in delta mode */
  'vision.delta.failed': 'Frågan kunde inte köras i deltaläge: {{message}}',
  /** Shown when the After document is not valid JSON */
  'vision.delta.invalid-after': 'Efter är inte giltig JSON: {{message}}',
  /** Shown when the Before document is not valid JSON */
  'vision.delta.invalid-before': 'Före är inte giltig JSON: {{message}}',
  /** Button loading the document's revisions from the History API */
  'vision.delta.load': 'Läs in historik',
  /** Shown when the history could not be loaded */
  'vision.delta.load-failed': 'Historiken kunde inte läsas in: {{message}}',
  /** A delta filter that is true for the change */
  'vision.delta.matches':
    'Matchar: en webhook eller funktion med det här filtret körs för den här ändringen.',
  /** A delta filter that is false for the change */
  'vision.delta.no-match':
    'Matchar inte: en webhook eller funktion med det här filtret körs inte för den här ändringen.',
  /** Shown while the query or its params cannot be sent */
  'vision.delta.no-request': 'Åtgärda frågan och dess parametrar för att köra den i deltaläge.',
  /** Heading of the delta result */
  'vision.delta.result': 'Resultat',
  /** The After choice for a change that deletes the document */
  'vision.delta.revision.none-after': 'Inget: ändringen raderar dokumentet',
  /** The Before choice for a change that creates the document */
  'vision.delta.revision.none-before': 'Inget: ändringen skapar dokumentet',
  /** A revision in the Before and After lists */
  'vision.delta.revision.option': '{{time}} · {{revision}}',
  /** Accessible label for the button that closes the sidebar drawer */
  'vision.drawer.close': 'Stäng panelen',
  /** Button under the query editor that opens the bar changing the query as described */
  'vision.edit.button': 'Redigera',
  /** Explanation under the edit query field */
  'vision.edit.description':
    'Sanity Agent Actions ändrar GROQ som du beskriver, med dokumenttyperna, och Content Lake kontrollerar varje försök; varje försök använder en AI-kredit. Den ersätter den här flikens fråga och kör den; ångra i redigeraren tar tillbaka den tidigare frågan.',
  /** Shown when the query could not be changed, above the reason */
  'vision.edit.failed': 'Frågan kunde inte ändras',
  /** Accessible label of the description field in the edit query bar */
  'vision.edit.label': 'Hur ska frågan ändras?',
  /** Placeholder of the description field in the edit query bar */
  'vision.edit.placeholder': 'Hämta även författarens namn och visa bara publicerade inlägg',
  /** Shown while the first attempt at the changed query is written */
  'vision.edit.progress': 'Ändrar frågan…',
  /** Button changing the query */
  'vision.edit.submit': 'Redigera',
  /** The Copy button in the corner of the query and params editors, for a few seconds after a copy */
  'vision.editor.copied': 'Kopierat',
  /** Button in the corner of the query and params editors that reformats their text */
  'vision.editor.format': 'Formatera',
  /** Explanation at the top of the Explain panel */
  'vision.explain.description':
    'Frågeplanen visar hur Content Lake kör frågan: vad den läser, filtrerar och sorterar under läsningen, och vad som lämnas till senare steg. Explain this to me låter Sanity Agent Actions beskriva frågan med enkla ord, säga om den fungerar bra och föreslå hur den kan förbättras, vilket använder en AI-kredit.',
  /** Explanation at the top of the Explain panel when the AI explanation is switched off */
  'vision.explain.description-plan':
    'Frågeplanen visar hur Content Lake kör frågan: vad den läser, filtrerar och sorterar under läsningen, och vad som lämnas till senare steg.',
  /** Toggle under the explanation showing how the query plan runs the query, step by step */
  'vision.explain.details': 'Hur den körs, i detalj',
  /** Shown in the Explain panel while the query is empty */
  'vision.explain.empty': 'Skriv en fråga för att få den förklarad.',
  /** Button in the Explain panel asking Agent Actions to explain the query and its plan */
  'vision.explain.explain': 'Förklara detta för mig',
  /** Shown when the explanation could not be written */
  'vision.explain.failed': 'Frågan kunde inte förklaras: {{message}}',
  /** Button under the explanation's suggestions that has Agent Actions make them to the query */
  'vision.explain.improve': 'Förbättra frågan',
  /** Explanation under the Improve query button */
  'vision.explain.improve.description':
    'Sanity Agent Actions gör dessa ändringar i GROQ-frågan, tillsammans med dokumenttyperna, och Content Lake kontrollerar varje försök; varje försök använder en AI-kredit. Den ersätter den här flikens fråga och körs; ångra i editorn tar tillbaka den tidigare frågan.',
  /** Shown when the query could not be improved, above the reason */
  'vision.explain.improve.failed': 'Frågan kunde inte förbättras',
  /** Shown while the first attempt at the improved query is written */
  'vision.explain.improve.progress': 'Förbättrar frågan…',
  /** A count the index computes without reading the documents */
  'vision.explain.insight.aggregate': 'Räknas i indexet, utan att dokumenten läses.',
  /** A subquery the plan runs once for all documents */
  'vision.explain.insight.batched-subquery':
    'Underfrågan körs en gång för alla dokument, i en enda grupperad hämtning, inte en gång per dokument.',
  /** Part of the filter runs in memory; the expression follows */
  'vision.explain.insight.filter-in-memory':
    'En del av filtret körs i minnet, efter läsning: varje dokument som indexet släpper igenom läses först, vilket blir långsamt på stora dataset. Joins (->) och funktioner i ett filter kan inte använda indexet.',
  /** The in-memory filter when the verdict is that the query cannot be faster */
  'vision.explain.insight.filter-in-memory.cannot-improve':
    'En del av filtret körs i minnet, efter att dokumenten har lästs. Det är det arbete den här datan kräver, och det finns inget snabbare sätt.',
  /** The index sorts and limits while reading */
  'vision.explain.insight.index-sort-limit':
    'Indexet sorterar och begränsar dokumenten medan de läses.',
  /** The plan slices in memory */
  'vision.explain.insight.slice-in-memory':
    'Urvalet (slice) görs i minnet efter läsning, inte som en gräns under läsning.',
  /** The in-memory slice when the verdict is that the query cannot be faster */
  'vision.explain.insight.slice-in-memory.cannot-improve':
    'Urvalet (slice) görs i minnet, efter läsning. Det är det arbete den här datan kräver, och det finns inget snabbare sätt.',
  /** The plan sorts in memory */
  'vision.explain.insight.sort-in-memory':
    'Sorteringen sker i minnet, efter att varje träff har lästs. Sortera efter attribut som indexet kan sortera på.',
  /** The in-memory sort when the verdict is that the query cannot be faster */
  'vision.explain.insight.sort-in-memory.cannot-improve':
    'Sorteringen sker i minnet, efter att varje träff har lästs. Det är det arbete den här datan kräver, och det finns inget snabbare sätt.',
  /** Link under the plan insights to the guide on fast queries */
  'vision.explain.insights.guide': 'Högpresterande GROQ',
  /** Heading of the plan insights in the Explain panel */
  'vision.explain.insights.title': 'Vad som sticker ut',
  /** Shown in the Explain panel while there is a query but an option, the API version, is unfinished */
  'vision.explain.invalid-options': 'Åtgärda API-versionen i Options för att förklara frågan.',
  /** Shown in the Explain panel while there is a query but the params are not valid */
  'vision.explain.invalid-params': 'Åtgärda felen i Params för att förklara frågan.',
  /** Button in the Explain panel fetching the query plan */
  'vision.explain.plan': 'Visa frågeplanen',
  /** Shown when the query plan could not be fetched */
  'vision.explain.plan-failed': 'Det gick inte att hämta frågeplanen: {{message}}',
  /** Heading of the query plan in the Explain panel */
  'vision.explain.plan-title': 'Frågeplan',
  /** Heading of the explanation's list of changes that would make the query faster */
  'vision.explain.suggestions.title': 'Så kan du förbättra din fråga',
  /** Verdict of an explanation: the query does slow work, but there is no faster way to get its data */
  'vision.explain.verdict.cannot-improve':
    'Den här frågan kräver en del arbete, men det finns egentligen inget snabbare sätt att hämta denna data',
  /** Verdict of an explanation: a change to the query would make it faster */
  'vision.explain.verdict.improvable': 'Den här frågan kan bli snabbare',
  /** Verdict of an explanation: the query runs well as it is */
  'vision.explain.verdict.performant': 'Det här är en bra och snabb fråga',
  /** Toast shown after a code snippet was copied */
  'vision.export-query.copied': 'Kodavsnittet kopierades till urklipp',
  /** Label for the button that copies a code snippet */
  'vision.export-query.copy': 'Kopiera kodavsnitt',
  /** Label for the button that copies every file of a code snippet, each under a comment with its path */
  'vision.export-query.copy-all': 'Kopiera alla filer',
  /** Accessible label and tooltip of the icon button in a file's header that copies that file */
  'vision.export-query.copy-file': 'Kopiera fil',
  /** Explanation at the top of the export query dialog */
  'vision.export-query.description':
    'Kör den här frågan utanför studion med ett av dessa kodavsnitt.',
  /** Note under the curl snippet when the query is sent as a request body rather than in the URL */
  'vision.export-query.post-body-note':
    'Frågan och parametrarna blir {{size}} tecken som sökparametrar. Från {{limit}} skickar @sanity/client dem som en JSON-body i stället för i URL:en, så kodavsnittet gör likadant.',
  /** Title of the dialog that exports the query as code snippets */
  'vision.export-query.title': 'Exportera fråga',
  /** Note under a snippet that reads an API token, because its perspective includes drafts or releases */
  'vision.export-query.token-env-note':
    'Perspektivet {{perspective}} returnerar utkast eller releaseversioner, som bara en autentiserad förfrågan kan läsa. Ange SANITY_API_TOKEN som en token med läsbehörighet, endast på servern.',
  /** Toast shown after the generated code was copied */
  'vision.export-types.copied': 'Koden kopierades till urklipp',
  /** Label for the button that copies the generated code */
  'vision.export-types.copy': 'Kopiera kod',
  /** Shown in the types dialog when there is neither a schema evaluation nor a result */
  'vision.export-types.empty':
    'Hämta frågan först så att det finns ett resultat att härleda typer från.',
  /** Why the workspace schema could not be used for the types; shown under the result fallback note */
  'vision.export-types.schema-unavailable':
    'Det gick inte att använda arbetsytans schema för den här frågan: {{message}}',
  /** Note shown when the types were derived from the fetched result instead of the schema */
  'vision.export-types.source.result':
    'Härledda från det hämtade resultatet, eftersom frågan inte kunde utvärderas mot arbetsytans schema.',
  /** Note shown when the types were derived from the workspace schema */
  'vision.export-types.source.schema':
    'Härledda från arbetsytans schema, på samma sätt som sanity typegen gör.',
  /** Shown when the schema cannot be evaluated and the shown result belongs to an older query */
  'vision.export-types.stale-result':
    'Resultatet som visas hämtades för en annan fråga eller andra parametrar. Hämta den aktuella frågan först så att det finns ett resultat att härleda typer från.',
  /** Title of the dialog exporting TypeScript types for the result */
  'vision.export-types.title-typescript': 'Exportera TypeScript',
  /** Title of the dialog exporting a Zod schema for the result */
  'vision.export-types.title-zod': 'Exportera Zod',
  /** Button of a library function the query does not declare, which declares it at the top */
  'vision.functions.add': 'Lägg till i frågan',
  /** Shown on a library function the query declares the same way */
  'vision.functions.declared': 'I den här frågan',
  /** Lint action on a call of a library function the query does not declare */
  'vision.functions.editor.add-from-library': 'Deklarera den',
  /** Note in a function's hover documentation: the API version it needs */
  'vision.functions.editor.api-version': 'Kräver API-version {{version}} eller senare',
  /** Detail of a completion for a custom function the query declares */
  'vision.functions.editor.completion-declared': 'i den här frågan',
  /** Detail of a completion for a library function, which declares it too */
  'vision.functions.editor.completion-library': 'från ditt bibliotek',
  /** Note in the hover documentation of a custom function the query declares */
  'vision.functions.editor.declared-on': 'Anpassad funktion, deklarerad på rad {{line}}',
  /** Note in the hover documentation of the functions that only work in delta mode */
  'vision.functions.editor.delta-only':
    'Fungerar endast i delta-läge, där webhooks och Sanity Functions kör sina filter',
  /** Button over a selected projection in the query editor, turning it into a custom function */
  'vision.functions.editor.extract': 'Extrahera till funktion',
  /** Note in the hover documentation of a library function the query does not declare */
  'vision.functions.editor.in-library':
    'I ditt funktionsbibliotek, inte deklarerad i den här frågan',
  /** Link at the end of a built-in function's hover documentation */
  'vision.functions.editor.reference': 'Referens för GROQ-funktioner',
  /** Explanation under the library heading in the Functions panel */
  'vision.functions.library.description':
    'Sparas i den här webbläsaren för alla dataset i projektet. Kodkomplettering föreslår de här funktionerna, och lint erbjuder att deklarera en som en fråga anropar.',
  /** Shown in the Functions panel while the library is empty */
  'vision.functions.library.empty':
    'Spara en funktion som frågan deklarerar för att använda den i andra frågor.',
  /** Heading of the functions library in the Functions panel */
  'vision.functions.library.title': 'Bibliotek',
  /** Shown in the Functions panel while the query declares no custom functions */
  'vision.functions.query.empty':
    'Deklarera anpassade funktioner överst i frågan, eller placera markören i en projektion, som author->{name}, och tryck på extrahera-knappen ovanför editorn ({{shortcut}}).',
  /** Heading of the functions the query declares in the Functions panel */
  'vision.functions.query.title': 'I den här frågan',
  /** Removes a function from the library */
  'vision.functions.remove': 'Ta bort från biblioteket',
  /** Button of a library function the query declares differently, which puts the library's version in */
  'vision.functions.replace': 'Ersätt i frågan',
  /** Accessible name of a declared function in the Functions panel, which selects it in the editor */
  'vision.functions.reveal': 'Visa {{name}} i editorn',
  /** Button of a function the query declares that is not in the library yet */
  'vision.functions.save': 'Spara i biblioteket',
  /** Shown on a function the query declares the way the library has it */
  'vision.functions.saved': 'Sparad',
  /** Button of a function the query declares differently from the library's version */
  'vision.functions.update': 'Uppdatera biblioteket',
  /** Button over the query editor that opens the bar writing a query from a description */
  'vision.generate.button': 'Generera',
  /** Closes the generate query bar */
  'vision.generate.close': 'Stäng',
  /** Explanation under the generate query field */
  'vision.generate.description':
    'Sanity Agent Actions skriver GROQ utifrån din beskrivning och dokumenttyperna, och Content Lake kontrollerar varje försök; varje försök använder en AI-kredit. Den ersätter flikens fråga och kör den; ångra i redigeraren tar tillbaka den tidigare frågan.',
  /** Shown when no query could be generated, above the reason */
  'vision.generate.failed': 'Frågan kunde inte genereras',
  /** Accessible label of the description field in the generate query bar */
  'vision.generate.label': 'Vad ska frågan hämta?',
  /** Opens the last rejected attempt, without running it, to fix it by hand */
  'vision.generate.open-anyway': 'Öppna det senaste försöket',
  /** Placeholder of the description field in the generate query bar */
  'vision.generate.placeholder':
    'De 10 senaste författarna, sorterade efter efternamn och sedan förnamn',
  /** Shown while the first attempt at a query is written */
  'vision.generate.progress': 'Skriver frågan…',
  /** Shown while a rejected attempt is retried */
  'vision.generate.progress-retry': 'Åtgärdar frågan (försök {{attempt}} av {{max}})…',
  /** Button generating the query */
  'vision.generate.submit': 'Generera',
  /** Link at the bottom of a help popover, to the docs page about what it explains */
  'vision.help.read-docs': 'Läs dokumentationen',
  /** Heading of the explanation summary an AI improvement of the query followed, in the history */
  'vision.history.ai.explanation': 'Förklaring',
  /** In a history entry, what the AI was asked when it fitted the query to the document list */
  'vision.history.ai.fit-document-list':
    'Ombads ändra frågan så att dokumentvyn kan lista resultatet',
  /** Heading of the lint findings Fix with AI was asked to fix, in the history */
  'vision.history.ai.lint-findings': 'Lint-resultat',
  /** Where a lint finding Fix with AI was asked to fix is, in the history */
  'vision.history.ai.lint-location': 'Rad {{line}}, kolumn {{column}}',
  /** Heading of the description the user wrote for Generate query or Edit with AI, in the history */
  'vision.history.ai.prompt': 'Prompt',
  /** Heading of the explanation's suggestions an AI improvement made, in the history */
  'vision.history.ai.suggestions': 'Förslag',
  /** Badge on a history entry the API CDN answered */
  'vision.history.cdn': 'API CDN',
  /** Badge on a history entry the API CDN answered from its cache */
  'vision.history.cdn-cache-hit': 'CDN-cacheträff',
  /** A history entry whose result differs from the previous result, which is no longer kept */
  'vision.history.changed': 'Ändrad',
  /**
   * Toggle on a history entry that shows how its request and result differ from the previous
   * successful fetch
   */
  'vision.history.changes': 'Ändringar',
  /** Shown instead of the changes when they could not be loaded or rendered */
  'vision.history.changes-failed': 'Ändringarna kunde inte visas.',
  /** Button retrying to show the changes of a history entry */
  'vision.history.changes-retry': 'Försök igen',
  /** Above the changes of a history entry: the fetch they are compared with */
  'vision.history.compared-with': 'Jämfört med hämtningen kl. {{time}}',
  /**
   * Label of the diff of the GROQ query in the changes of a history entry an AI action wrote: the
   * query the action started from, and the one it wrote
   */
  'vision.history.diff.ai-query': 'Fråga före och efter AI',
  /** Label of the diff of the GROQ params in a history entry's changes */
  'vision.history.diff.params': 'Parametrar',
  /** Label of the diff of the GROQ query in a history entry's changes */
  'vision.history.diff.query': 'Fråga',
  /** Instead of the query diff, when the two queries only differ in whitespace and line breaks */
  'vision.history.diff.query-formatting-only': 'Endast formateringen ändrades',
  /** Label of the diff of the query result in a history entry's changes */
  'vision.history.diff.result': 'Resultat',
  /**
   * Label of the diff of the request URL in a history entry's changes: the API host, version and
   * dataset, and options such as the perspective
   */
  'vision.history.diff.url': 'Request-URL',
  /** Empty state of the history panel */
  'vision.history.empty': 'Inget har hämtats än',
  /** Status label for a failed fetch in the history */
  'vision.history.failed': 'Misslyckades',
  /** Button putting the hidden fields back into the diff out of a history entry's changes */
  'vision.history.hide-hidden': 'Dölj dem',
  /** Next to a history entry's changes: the fields the diff leaves out */
  'vision.history.hiding': 'Döljer {{fields}}',
  /** A history entry whose result only differs from the previous one in hidden fields */
  'vision.history.only-hidden-changed': 'Endast dolda fält ändrades',
  /** History reason: Edit with AI changed the tab's query as the user described, and ran it */
  'vision.history.reason.ai.edit': 'Redigerad med AI',
  /** History reason: AI rewrote the query so its result lists documents, and ran it */
  'vision.history.reason.ai.fit-document-list': 'Uppdaterad för dokumentlistan med AI',
  /** History reason: Fix with AI in the Lint panel fixed the query's lint findings, and ran it */
  'vision.history.reason.ai.fix-lint': 'Lint-problem åtgärdade med AI',
  /** History reason: Generate query wrote a query from the user's description, and ran it */
  'vision.history.reason.ai.generate': 'Genererad med AI',
  /** History reason: Improve query made the explanation's suggestions to the query, and ran it */
  'vision.history.reason.ai.improve': 'Förbättrad med AI utifrån förklaringen',
  /** History reason: a tab opened with a generated query fetched it */
  'vision.history.reason.generated': 'Genererad fråga',
  /** History reason: a link to the tool named a query URL, which opened in a tab and ran */
  'vision.history.reason.link': 'Öppnad länk',
  /** History reason: a live event matched the query's sync tags */
  'vision.history.reason.live': 'Liveuppdatering',
  /** History reason: the live connection asked every client to refetch */
  'vision.history.reason.live-restart': 'Liveanslutningen startades om',
  /** History reason: a saved query was loaded into a tab that refetches automatically */
  'vision.history.reason.load': 'Fråga inläst',
  /** History reason: the fetch button was pressed */
  'vision.history.reason.manual': 'Hämta-knappen',
  /** History reason: dataset, API version or perspective changed while refetching automatically */
  'vision.history.reason.options': 'Alternativ ändrades',
  /** History reason: a query URL was pasted into the tab, which runs it */
  'vision.history.reason.paste': 'Inklistrad URL',
  /** History reason: a tab that refetches automatically was opened again, or the studio reloaded */
  'vision.history.reason.resume': 'Automatisk återhämtning återupptogs',
  /** History reason: the keyboard shortcut was used */
  'vision.history.reason.shortcut': 'Kortkommando',
  /** A history entry whose result is the same as the previous result, for a changed request */
  'vision.history.same-result': 'Samma resultat',
  /** Button showing the hidden fields in a history entry's changes */
  'vision.history.show-hidden': 'Visa dem',
  /** Next to a history entry's changes while the hidden fields are shown */
  'vision.history.showing-hidden': 'Visar {{fields}}, dolda som standard',
  /** A history entry whose result, or the previous one, is too large to compare */
  'vision.history.too-large': 'För stor för att jämföras',
  /** A history entry whose result is the same as the previous result */
  'vision.history.unchanged': 'Inga ändringar',
  /** Shown in the Lint panel while the query has no lint findings */
  'vision.lint.empty':
    'Inga lint-resultat. Problem som GROQ-lintern hittar i frågan listas här medan du skriver. Välj ett för att markera det i redigeraren.',
  /** Button in the Lint panel that fixes the listed problems with Agent Actions */
  'vision.lint.fix': 'Åtgärda med AI',
  /** Shown when the lint problems could not be fixed, above the reason */
  'vision.lint.fix.failed': 'Problemen kunde inte åtgärdas',
  /** Opens the last rejected fix, without running it, to finish by hand */
  'vision.lint.fix.open-anyway': 'Öppna senaste försöket',
  /** Shown while the fixed query is written */
  'vision.lint.fix.progress': 'Åtgärdar frågan…',
  /** Button in the Lint panel when every listed problem has a suggestion, which it writes in place without Agent Actions */
  'vision.lint.fix.suggestions': 'Tillämpa förslag',
  /** Where a lint finding sits in the query, shown under its message */
  'vision.lint.position': 'Rad {{line}}, kolumn {{column}}',
  /** Where a lint finding caused by a param's value is: the param, and the item in it (`type`, `types[1]`) */
  'vision.lint.position-param': 'Parametrar · {{param}}',
  /** Severity badge of a lint finding */
  'vision.lint.severity.error': 'Fel',
  /** Severity badge of a lint finding */
  'vision.lint.severity.hint': 'Tips',
  /** Severity badge of a lint finding */
  'vision.lint.severity.info': 'Info',
  /** Severity badge of a lint finding */
  'vision.lint.severity.warning': 'Varning',
  /** Lint action writing the type, field or operator a schema finding suggests */
  'vision.lint.use-suggestion': 'Använd {{suggestion}}',
  /** Button in the request column's action bar that refetches automatically */
  'vision.live.button': 'Live-hämtning',
  /** Tooltip of the Live button while automatic refetching is off */
  'vision.live.button.start': 'Hämta igen när dokumenten i resultatet ändras',
  /** Tooltip of the Stop live button, while the tab refetches automatically */
  'vision.live.button.stop':
    'Sluta hämta när dokumenten i resultatet ändras. Hämta hämtar fortfarande vid behov, för resultat som inte påverkas av dokumentändringar, som now()',
  /** Error shown when the live connection breaks */
  'vision.live.error': 'Live-uppdateringar kopplades från: {{message}}',
  /** The Live fetch button while the tab refetches automatically, stopping it */
  'vision.live.stop': 'Stoppa live',
  /** Button in the Mutate panel adding a mutation to the list */
  'vision.mutate.add': 'Lägg till mutation',
  /** Adds a mutation creating a document, with the type of the result's first document */
  'vision.mutate.add.create': 'Skapa ett dokument',
  /** Adds a mutation deleting a document, its ID to fill in */
  'vision.mutate.add.delete': 'Ta bort ett dokument',
  /** Adds a mutation deleting the documents of the shown result */
  'vision.mutate.add.delete-result': 'Radera dokumenten i resultatet',
  /** Adds a mutation patching a document, its ID to fill in */
  'vision.mutate.add.patch': 'Patcha ett dokument',
  /** Adds a mutation patching the documents of the shown result */
  'vision.mutate.add.patch-result': 'Patcha dokumenten i resultatet',
  /** Shown once the mutations were applied */
  'vision.mutate.applied': undefined, // 'Applied to {{dataset}} in transaction {{transactionId}}. Documents changed: {{count}}.'
  /** Button applying the mutations a dry run showed */
  'vision.mutate.apply': 'Tillämpa på {{dataset}}',
  /** Heading of the error shown when applying the mutations failed */
  'vision.mutate.apply-failed': 'Mutationerna tillämpades inte',
  /** Next to Apply while the mutations as they are have had no dry run */
  'vision.mutate.apply-needs-preview':
    'Tillämpa skickar det som en torrkörning visade: kör en först.',
  /** Option giving array items without a _key one */
  'vision.mutate.auto-keys': 'Lägg till en _key på arrayobjekt som saknar en',
  /** Under the option giving array items a _key */
  'vision.mutate.auto-keys.description':
    'Studion behöver en på varje arrayobjekt för att kunna redigera det.',
  /** Button showing a document's changes in the dry run */
  'vision.mutate.changes': 'Ändringar',
  /** Shown instead of a document's changes when they could not be loaded or rendered */
  'vision.mutate.changes-failed': 'Ändringarna kunde inte visas.',
  /** Button retrying to show a document's changes */
  'vision.mutate.changes-retry': 'Försök igen',
  /** What the Mutate panel does */
  'vision.mutate.description':
    'Skriv mutationer så som Mutations API:et tar emot dem, i en lista: create, createOrReplace, createIfNotExists, delete och patch, via ID eller med en GROQ-fråga. En torrkörning visar vad de skulle göra med varje dokument utan att ändra något. Tillämpa skriver sedan dem till dataset i en enda transaktion, med ditt konto.',
  /** What the API says went wrong with one of the mutations */
  'vision.mutate.failure-item': 'Mutation {{index}}: {{message}}',
  /** Tooltip and accessible label of the button opening the generate mutations field */
  'vision.mutate.generate.button': 'Generera mutationer',
  /** Explanation under the generate mutations field */
  'vision.mutate.generate.description':
    'Sanity Agent Actions skriver mutationerna utifrån din beskrivning, dokumenten i resultatet och deras typer, och en torrkörning kontrollerar varje försök. Varje försök använder en AI-kredit. De ersätter mutationerna här, och med ångra får du tillbaka dem. Inget skrivs förrän du tillämpar dem.',
  /** Shown when no mutations could be generated, above the reason */
  'vision.mutate.generate.failed': 'Mutationerna kunde inte genereras',
  /** Accessible label of the description field in the generate mutations bar */
  'vision.mutate.generate.label': 'Vad ska mutationerna göra?',
  /** Placeholder of the description field in the generate mutations bar */
  'vision.mutate.generate.placeholder': 'Ändra titeln på dokumenten i resultatet till foobar',
  /** Shown while the first attempt at the mutations is written */
  'vision.mutate.generate.progress': 'Skriver mutationerna…',
  /** Shown while an attempt the dry run turned down is retried */
  'vision.mutate.generate.progress-retry': 'Rättar mutationerna (försök {{attempt}} av {{max}})…',
  /** Under the dry run: the fields the diffs leave out */
  'vision.mutate.hiding': 'Ändringarna utelämnar {{fields}}, precis som History.',
  /** Shown when the mutations are not valid JSON */
  'vision.mutate.invalid-json': 'Mutationerna är inte giltig JSON: {{message}}',
  /** Shown when a mutation does not name exactly one thing to do */
  'vision.mutate.invalid-mutation':
    'Mutation {{index}} måste ha exakt en av create, createOrReplace, createIfNotExists, delete eller patch.',
  /** Label of the mutations editor */
  'vision.mutate.mutations': 'Mutationer',
  /** The dry run touched no documents */
  'vision.mutate.no-documents': 'Mutationerna berör inga dokument.',
  /** Shown when the JSON is not a list of mutations */
  'vision.mutate.not-a-list':
    'Skriv en lista med mutationer, en enskild mutation eller en förfrågningskropp med en lista med mutationer.',
  /** Under the dry run when it touched more documents than it compares */
  'vision.mutate.not-shown': undefined, // 'Documents also touched, not compared here: {{count}}'
  /** A document the mutations create */
  'vision.mutate.operation.create': 'Skapa',
  /** A document the mutations delete */
  'vision.mutate.operation.delete': 'Ta bort',
  /** A document the mutations touch without changing its content */
  'vision.mutate.operation.none': 'Ingen ändring',
  /** A document the mutations change */
  'vision.mutate.operation.update': 'Uppdatera',
  /** Button running the mutations as a dry run */
  'vision.mutate.preview': 'Testkörning',
  /** Heading of the error shown when the dry run failed */
  'vision.mutate.preview-failed': 'Testkörningen misslyckades',
  /** Heading of the dry run's outcome */
  'vision.mutate.preview-heading': 'Testkörning',
  /** Shown over a dry run made for other mutations, another dataset or other options */
  'vision.mutate.stale':
    'Mutationerna, dataset eller alternativen ändrades efter denna testkörning. Kör den igen för att tillämpa dem.',
  /** How many documents the dry run changes and leaves as they are */
  'vision.mutate.summary': 'Ändrade: {{changed}} · Oförändrade: {{unchanged}}',
  /** In the Response panel: whether a cache answered the query */
  'vision.network.cache': 'Cache',
  /** The API CDN answered from its cache */
  'vision.network.cache.hit': 'Träff',
  /** Under the details of a CDN cache hit */
  'vision.network.cache.hit-explained':
    'CDN:et svarade med ett cachat svar från en plats nära dig; frågan nådde inte API:et.',
  /** The API CDN answered with a response this session had not seen */
  'vision.network.cache.miss': 'Miss, så vitt den här sessionen kan avgöra',
  /** The API answered, which caches nothing */
  'vision.network.cache.none': 'Ingen, API:et svarar på varje förfrågan med färskt innehåll',
  /** In the Response panel: the round trip, from sending the query to the end of the response */
  'vision.network.end-to-end-time': 'Total tid',
  /** In the Response panel: the endpoint that answered */
  'vision.network.endpoint': 'Besvarades av',
  /** The live API answered */
  'vision.network.endpoint.api': 'API',
  /** The API CDN answered */
  'vision.network.endpoint.cdn': 'API CDN',
  /** In the Response panel: the time the query took on the server */
  'vision.network.execution-time': 'Körtid',
  /** In the Response panel: the HTTP method the query was sent with */
  'vision.network.method': 'Metod',
  /** The query and its params went in the URL */
  'vision.network.method.get': 'GET, med frågan och parametrarna i URL:en',
  /** The query and its params went in the request body */
  'vision.network.method.post': 'POST, med frågan och parametrarna som JSON-kropp',
  /** Under the method of a POST request: why the query was not sent in the URL */
  'vision.network.method.post-explained':
    'Frågan och parametrarna blir {{size}} tecken som sökparametrar; från {{limit}} skickar @sanity/client dem som en JSON-kropp, eftersom API:et begränsar längden på en URL. Alternativen stannar kvar i URL:en.',
  /** In the Response panel: the region the query ran in */
  'vision.network.region': 'Frågan kördes i',
  /** The response did not say where the query ran */
  'vision.network.region.unknown': 'Ej rapporterad',
  /**
   * In the Response panel: the round trip and the time on the server
   * @deprecated no longer in use
   */
  'vision.network.timing': 'Tid',
  /** In the Response panel: the trace of the request, for Sanity support */
  'vision.network.trace': 'Spårnings-ID',
  /** Tooltip next to the endpoint in the Response panel while queries go to the API */
  'vision.network.use-cdn-hint':
    'Aktivera Använd API-CDN i Alternativ för att skicka frågor via CDN.',
  /** Names the info button that shows how to send queries through the API CDN */
  'vision.network.use-cdn-hint.label': 'Om API-CDN',
  /** Label of the browser's marker on the Response panel's globe, placed from its time zone */
  'vision.network.you': 'Du',
  /** Heading of the API version list's dated versions, below its Today option */
  'vision.options.api-version.dated': 'Daterade versioner',
  /** Under vX in the API version list */
  'vision.options.api-version.experimental': 'Experimentell',
  /** Under v1 in the API version list */
  'vision.options.api-version.legacy': 'Äldre, rekommenderas inte',
  /** Under the first option of the API version list, which is today's date */
  'vision.options.api-version.today': 'Idag',
  /** Under the API version content variants need, in the API version list */
  'vision.options.api-version.variants': 'Krävs för varianter',
  /** The first and default option of the dataset, perspective and variant menus, which follows the workspace and navbar */
  'vision.options.auto': 'Auto',
  /** What a picker's button shows while Auto is selected; the name is what Auto resolves to */
  'vision.options.auto.button': 'Auto ({{name}})',
  /** Label of the Options field that holds the API CDN switch */
  'vision.options.caching-label': 'Cachelagring',
  /** Under the dataset menu's Auto option: the workspace's dataset, which it follows */
  'vision.options.dataset.auto.subtitle': 'Arbetsytans dataset: {{dataset}}',
  /** Shown in the dataset menu when the search matches no dataset */
  'vision.options.dataset.no-matches': 'Inga dataset matchar',
  /** Heading of the dataset menu's datasets no workspace of this project uses */
  'vision.options.dataset.other-datasets': 'Andra dataset',
  /** Placeholder of the search field at the top of the dataset menu */
  'vision.options.dataset.search-placeholder': 'Sök dataset',
  /** Heading of the dataset menu's datasets the other workspaces of this project use */
  'vision.options.dataset.workspace-datasets': 'Arbetsytans dataset',
  /** Label for the "Include content source map" switch */
  'vision.options.include-source-map': 'Inkludera innehållets källkarta',
  /** Description for the "Include content source map" switch, in its info tooltip */
  'vision.options.include-source-map.description':
    'Lägger till resultSourceMap i svaret, visas på fliken Content Source Map.',
  /** Under the perspective menu's Auto option; the name is the navbar's perspective */
  'vision.options.perspective.auto.subtitle': 'Följer studion: {{name}}',
  /** Under the perspective menu's API default option while the API version does not parse */
  'vision.options.perspective.default.subtitle': 'Vad API-versionen än har som standard',
  /**
   * Under the perspective menu's API default option: the perspective the API applies to a query
   * without one, for the selected API version
   */
  'vision.options.perspective.default.subtitle-for-version':
    'Standard är {{perspective}} i API-version {{apiVersion}}',
  /** Names the help button beside the perspective menu, which explains perspectives */
  'vision.options.perspective.help': 'Om perspectives',
  /** Heading of the perspective menu's group of perspectives only Vision offers */
  'vision.options.perspective.more': 'Fler perspective',
  /** Shown in the perspective menu when the search matches no perspective */
  'vision.options.perspective.no-matches': 'Inga perspective matchar',
  /**
   * Notice in Options while the API version is too old for any perspective, so queries go out
   * without one. The perspective is named as the perspective select names it; the required
   * version is the first one that takes perspectives.
   */
  'vision.options.perspective.not-sent':
    'Perspektivet {{perspective}} skickas inte: API-version {{apiVersion}} stöder inte perspective, så frågor körs utan ett. Använd {{requiredApiVersion}} eller senare för att tillämpa det.',
  /**
   * Notice in Options while the API version is too old for release perspectives (a pinned
   * release, scheduled drafts), so queries go out without a perspective. The required version is
   * the first one that takes releases in a perspective.
   */
  'vision.options.perspective.not-sent-release':
    'Perspektivet {{perspective}} skickas inte: API-version {{apiVersion}} stöder inte release-perspective, så frågor körs utan ett. Använd {{requiredApiVersion}} eller senare för att tillämpa det.',
  /** Under the perspective menu's raw option */
  'vision.options.perspective.raw.subtitle':
    'Varje dokument som det är lagrat, inklusive utkast och versioner',
  /** Placeholder of the search field at the top of the perspective menu */
  'vision.options.perspective.search-placeholder': 'Sök perspective',
  /** Label of the switch that sends queries to the API CDN */
  'vision.options.use-cdn': 'Använd API CDN',
  /** Note in the API CDN switch's info tooltip while the studio signs in with a cookie */
  'vision.options.use-cdn.anonymous':
    'Den här studion loggar in dig med en cookie, som API CDN aldrig tar emot: den svarar som den skulle svara en anonym besökare, med det som ett publikt dataset visar.',
  /**
   * Why the API CDN is asked for but not used: the perspective is the one the perspective
   * select shows, such as "Global (drafts)"
   */
  'vision.options.use-cdn.blocked':
    'API CDN levererar inte utkast eller releaser, så frågor med perspektivet {{perspective}} går till API:et. Med published eller raw använder de CDN.',
  /** Heading of the notice shown while the perspective keeps queries off the API CDN */
  'vision.options.use-cdn.blocked.title': 'Frågor går till API:et, inte CDN',
  /** Description of the API CDN switch, in its info tooltip */
  'vision.options.use-cdn.description':
    'Skickar frågan till API CDN, som useCdn: true i @sanity/client, med perspektiven published och raw: utkast och releaser går alltid till API:et. Svaren cachas i upp till en minut; svarspanelen visar när ett svar kom från cachen.',
  /** The short line under the API CDN switch; the rest is in its tooltip */
  'vision.options.use-cdn.summary': 'Cachade svar, för published och raw',
  /** Button in the API CDN notice switching the tab to the published perspective */
  'vision.options.use-cdn.use-published': 'Använd perspektivet published',
  /** Label of the variant field */
  'vision.options.variant-label': 'Variant',
  /** Under the variant menu's Auto option; the name is the navbar's variant */
  'vision.options.variant.auto.subtitle': 'Följer studion: {{name}}',
  /** Under the variant menu's Auto option while the navbar has no variant selected */
  'vision.options.variant.auto.subtitle-none': 'Följer studion, som inte har någon vald',
  /** Variant option sending no variant */
  'vision.options.variant.none': 'Ingen',
  /** Under the variant menu's None option */
  'vision.options.variant.none.subtitle': 'Frågor utan variant',
  /**
   * Accessible name of the chip in the request column's action bar while the tab queries another
   * dataset than the workspace; the chip shows a database icon and the dataset name
   */
  'vision.overrides.dataset.button': 'Dataset {{dataset}}',
  /** Tooltip of the dataset override chip */
  'vision.overrides.dataset.tooltip':
    'Dataset {{dataset}} skiljer sig från workspacets dataset {{workspaceDataset}}. Välj för att ändra det i Alternativ.',
  /**
   * Accessible name of the chip in the request column's action bar while the tab's perspective
   * differs from the navbar's; the chip shows the perspective menu's icon and the perspective name
   */
  'vision.overrides.perspective.button': 'Perspektiv {{perspective}}',
  /** Tooltip of the perspective override chip; both names as the perspective select shows them */
  'vision.overrides.perspective.tooltip':
    'Perspektiv {{perspective}} skiljer sig från det globala perspektivet {{globalPerspective}}. Välj för att ändra det i Alternativ.',
  /** Chip in the request column's action bar while the tab sends no variant but the navbar has one */
  'vision.overrides.variant.button': 'Ingen variant',
  /** Tooltip of the variant override chip */
  'vision.overrides.variant.tooltip':
    'Frågor skickar ingen variant, vilket skiljer sig från den globala varianten {{variant}}. Välj för att ändra det i Alternativ.',
  /** Accessible label for collapsing a bottom panel */
  'vision.panel.collapse': 'Dölj panel',
  /** Label of the Delta tab in the response panel, which tests the query in delta mode */
  'vision.panel.delta': 'Delta',
  /** Accessible label for expanding a bottom panel */
  'vision.panel.expand': 'Expandera panel',
  /** Label of the "Explain" tab in the response panel: the query plan and an explanation */
  'vision.panel.explain': 'Explain',
  /** Label of the Functions tab in the request panel */
  'vision.panel.functions': 'Funktioner',
  /** Label of the "History" tab in the response panel */
  'vision.panel.history': 'Historik',
  /** Label of the "Lint" tab in the request panel, listing the query's lint findings */
  'vision.panel.lint': 'Lint',
  /** Label of the Lint tab when the query has findings. `count` is how many */
  'vision.panel.lint-count': undefined, // 'Lint ({{count}})'
  /** Label of the Mutate tab in the response panel, which runs and applies mutations */
  'vision.panel.mutate': 'Mutate',
  /** Label of the "Options" panel in the request column */
  'vision.panel.options': 'Alternativ',
  /** Label of the "Response" tab in the response panel */
  'vision.panel.response': 'Svar',
  /** Label of the "Content Source Map" tab in the response panel */
  'vision.panel.source-map': 'Content Source Map',
  /** Button adding an item to a list param in the params form */
  'vision.params-form.add-item': 'Lägg till objekt',
  /** Placeholder of a params form field that takes any JSON value */
  'vision.params-form.any-placeholder': 'Valfritt JSON-värde; annan text skickas som en sträng',
  /** Accessible label of the button setting a param the query treats as optional to null */
  'vision.params-form.clear': 'Sätt ${{name}} till null',
  /** Accessible label of the info icon showing a params form field's type and usages */
  'vision.params-form.details': 'Om ${{name}}',
  /** Shown in the params form when the query uses no params */
  'vision.params-form.empty':
    'Frågan använder inga parametrar. Varje $name i den får ett fält här.',
  /** Shown in the params form while the params JSON cannot be parsed */
  'vision.params-form.invalid-json':
    'Parametrarna är inte giltig JSON. Åtgärda dem i JSON-vyn för att redigera dem här.',
  /** A boolean param's value is not true or false; it is sent anyway */
  'vision.params-form.invalid.boolean': 'Inte true eller false; skickas som {{value}}',
  /** A document type param's value is not a document type of the workspace; it is sent anyway */
  'vision.params-form.invalid.document-type':
    'Inte en dokumenttyp i den här arbetsytan; skickas ändå',
  /** A whole number param (a slice bound, a count, a field of whole numbers) holds a fraction */
  'vision.params-form.invalid.integer': 'Inte ett heltal; skickas ändå',
  /** A list param's value is not a list; it is sent anyway */
  'vision.params-form.invalid.list': 'Inte en lista; skickas som {{value}}',
  /** A number param's value is above the largest value the query or the schema takes */
  'vision.params-form.invalid.max': 'Mer än {{max}}; skickas ändå',
  /** A number param's value is below the smallest value the query or the schema takes */
  'vision.params-form.invalid.min': 'Mindre än {{min}}; skickas ändå',
  /** A number param's value is not a number; it is sent anyway */
  'vision.params-form.invalid.number': 'Inte ett tal; skickas som text',
  /** A param's value is not one of the values the schema allows; it is sent anyway */
  'vision.params-form.invalid.option': 'Inte ett av de kända värdena; skickas ändå',
  /** A text param's value is not text; it is sent anyway */
  'vision.params-form.invalid.string': 'Inte text; skickas som {{value}}',
  /** Accessible label of an item input of a list param in the params form */
  'vision.params-form.item-label': '${{name}}, objekt {{index}}',
  /** Placeholder of an item input of a list param in the params form */
  'vision.params-form.item-placeholder': 'Objekt',
  /**
   * Shown under a list param in the Form view when it has more items than the form renders.
   * Switch to the JSON view to edit the rest.
   */
  'vision.params-form.list-truncated': undefined, // 'Showing the first {{shown}} of {{count}} items. Switch to JSON to edit the rest.'
  /** Shown in the params form when the workspace schema could not be read */
  'vision.params-form.no-schema':
    'Typerna kommer enbart från frågan: arbetsytans schema kunde inte läsas.',
  /** Shown in the params form while the params JSON is valid but not an object, such as a list; fields would replace it */
  'vision.params-form.not-an-object':
    'Parametrarna är inte ett JSON-objekt, så de skickas som {}. Ändra dem till ett objekt i JSON-vyn för att redigera dem här.',
  /** Placeholder of a params form field without a value, and the state of an unset boolean */
  'vision.params-form.not-set': 'Inte angiven',
  /** Placeholder of a params form field whose param is null; typing sends text instead */
  'vision.params-form.null': 'null',
  /** Accessible label of the preview of an object param, which opens a dialog to edit its keys */
  'vision.params-form.object.edit': 'Redigera {{name}}',
  /** In the dialog of an object param whose keys are neither read by the query nor set */
  'vision.params-form.object.empty':
    'Frågan läser inga nycklar i den här parametern. Använd parametrarnas JSON för att lägga till några.',
  /** Button removing a param the query does not use from the params */
  'vision.params-form.remove': 'Ta bort',
  /** Button removing every param the query does not use from the params */
  'vision.params-form.remove-all': 'Ta bort alla',
  /** Accessible label of the button removing an item from a list param */
  'vision.params-form.remove-item': 'Ta bort objekt',
  /** Tooltip of the alert icon of a params form field whose param has no value */
  'vision.params-form.required': 'Frågan misslyckas tills den här parametern har ett värde',
  /** Shown in the params form when the query does not parse */
  'vision.params-form.syntax-error': 'Frågan kan inte tolkas, så dess parametrar visas utan typer.',
  /** In the details tooltip of a params form field: the type of value the query expects */
  'vision.params-form.type-detail': 'typ: {{type}}',
  /** Type hint of a params form field: any JSON value */
  'vision.params-form.type.any': 'valfritt JSON-värde',
  /** Type hint of a params form field: true or false */
  'vision.params-form.type.boolean': 'sant eller falskt',
  /** Type hint of a params form field: an ISO 8601 date and time */
  'vision.params-form.type.datetime': 'datum och tid (ISO 8601)',
  /** Type hint of a params form field: a document ID */
  'vision.params-form.type.document-id': 'dokument-ID',
  /** Type hint of a params form field: one of the workspace's document types */
  'vision.params-form.type.document-type': 'dokumenttyp',
  /** Type hint of a params form field: a whole number */
  'vision.params-form.type.integer': 'heltal',
  /** Type hint of a params form field: a list of values */
  'vision.params-form.type.list': 'lista, varje {{type}}',
  /** Type hint of a params form field: a number with a largest value */
  'vision.params-form.type.max': '{{type}}, högst {{max}}',
  /** Type hint of a params form field: a number with a smallest value */
  'vision.params-form.type.min': '{{type}}, minst {{min}}',
  /** Type hint of a params form field: a number */
  'vision.params-form.type.number': 'tal',
  /** Type hint of a params form field: an object whose keys the query reads */
  'vision.params-form.type.object': 'objekt',
  /** Type hint of a params form field: one of the values the schema allows */
  'vision.params-form.type.options': undefined, // '{{type}}, one of {{count}} values'
  /** Type hint of a params form field: a number between a smallest and a largest value */
  'vision.params-form.type.range': '{{type}}, från {{min}} till {{max}}',
  /** Type hint of a params form field: text */
  'vision.params-form.type.string': 'text',
  /** Accessible label of the info icon by the unused params heading, about where types come from */
  'vision.params-form.types-details': 'Om parametertyperna',
  /** Heading of the params the query does not use, listed in the params form */
  'vision.params-form.unused': 'Används inte av frågan',
  /** Before the expressions that use a param, in the params form */
  'vision.params-form.used-in': 'Används i',
  /** Accessible label of the `…` menu next to the params view tabs */
  'vision.params.actions': 'Parameteråtgärder',
  /** Accessible label of the button next to the params view tabs that copies the params */
  'vision.params.copy': 'Kopiera parametrar',
  /** Accessible name of the params JSON editor */
  'vision.params.editor': 'Frågeparametrar, JSON',
  /** Menu item in the params `…` menu exporting TypeScript types for the params */
  'vision.params.export-typescript': 'Exportera TypeScript…',
  /** Tooltip of the params export menu items when the query uses no params */
  'vision.params.export-unavailable': 'Frågan använder inga parametrar att exportera typer för',
  /** Menu item in the params `…` menu exporting a Zod schema for the params */
  'vision.params.export-zod': 'Exportera Zod…',
  /** Note at the top of the dialog exporting types for the params */
  'vision.params.export.source':
    'Härledd från hur frågan använder varje parameter, mot arbetsytans schema, på samma sätt som parameterformuläret typar dem.',
  /** Shown in the params export dialog when the workspace schema could not be read */
  'vision.params.export.source-no-schema':
    'Härledd från hur frågan använder varje parameter. Arbetsytans schema kunde inte läsas, så parametrar som jämförs med fält typas bara så långt frågan anger.',
  /** Caution in the params export dialog when the query does not parse */
  'vision.params.export.syntax-error':
    'Frågan kan inte tolkas, så dess parametrar typas som unknown tills den kan det.',
  /** Title of the dialog exporting TypeScript types for the params */
  'vision.params.export.title-typescript': 'Exportera parametrar som TypeScript',
  /** Title of the dialog exporting a Zod schema for the params */
  'vision.params.export.title-zod': 'Exportera parametrar som Zod',
  /** Accessible label of the button next to the params view menu that reformats the params JSON */
  'vision.params.format': 'Formatera parametrar',
  /** Accessible label of the params view dropdown, with the view it shows such as JSON */
  'vision.params.view.button': 'Redigera parametrar som: {{view}}',
  /** Menu item editing the params as a form inferred from the query */
  'vision.params.view.form': 'Formulär',
  /** Menu item editing the params as JSON */
  'vision.params.view.json': 'JSON',
  /** Accessible label of the menu switching how the params are edited */
  'vision.params.view.label': 'Redigera parametrar som',
  /** Toast shown after a query URL was pasted and loaded into the tab */
  'vision.paste.parsed': 'Läste in fråga från inklistrad URL',
  /** Toast shown after a curl command for a query was pasted and loaded into the tab */
  'vision.paste.parsed-curl': 'Läste in fråga från inklistrat cURL-kommando',
  /** Toast shown when a pasted URL used a content variant the tab does not send */
  'vision.paste.unavailable-variant':
    'Den inklistrade URL:en använde varianten "{{variant}}". Välj den i navigeringsfältet för att köra frågan med den.',
  /** Toast shown when the dataset of a pasted URL is not available here */
  'vision.paste.unknown-dataset':
    'Datasetet "{{dataset}}" i den inklistrade URL:en är inte tillgängligt här, så det nuvarande behålls.',
  /** Toast shown when the perspective of a pasted URL cannot be used */
  'vision.paste.unsupported-perspective':
    'Perspektivet i den inklistrade URL:en stöds inte här, så det nuvarande behålls.',
  /** Toast shown when a pasted URL used a content variant, but this workspace has variants switched off */
  'vision.paste.variants-disabled':
    'Den inklistrade URL:en använde varianten "{{variant}}"; varianter är avstängda i den här arbetsytan, så frågan körs utan den.',
  /** Accessible label for the query actions menu */
  'vision.query.actions': 'Frågeåtgärder',
  /** Tooltip when automatic refetching is not available for the API version */
  'vision.query.auto-refetch.unsupported':
    'Automatisk återhämtning kräver API-version v2021-03-25 eller senare.',
  /** Accessible label of the button in the query editor's corner that copies the query */
  'vision.query.copy': 'Kopiera fråga',
  /** Accessible name of the query editor */
  'vision.query.editor': 'GROQ-fråga',
  /** Menu item opening the export query dialog */
  'vision.query.export': 'Exportera fråga…',
  /** Accessible label of the button in the query editor's corner that reformats the query */
  'vision.query.format': 'Formatera fråga',
  /** Toast shown when the query could not be reformatted */
  'vision.query.prettify.failed': 'Det gick inte att formatera frågan',
  /** The Fetch button while a fetch is running, stopping it; paired with Stop live */
  'vision.query.stop': 'Stoppa',
  /** Tooltip and accessible label of the Stop button, which stops the running fetch only */
  'vision.query.stop.description': 'Sluta hämta',
  /**
   * Button next to Fetch in the classic tool that switches to the redesigned one
   * @deprecated no longer in use
   */
  'vision.redesign.try': 'Prova den nya designen',
  /**
   * Tooltip of the button next to Fetch in the classic tool that switches to the redesign
   * @deprecated no longer in use
   */
  'vision.redesign.try.description':
    'Byt till den omdesignade versionen av Vision, i beta. Du kan byta tillbaka när som helst från dess sidofält.',
  /** Empty state of the response panel before anything was fetched */
  'vision.response.empty': 'Inget hämtat ännu',
  /** Label for the payload size in the response tab */
  'vision.response.payload-size': 'Nyttolastens storlek',
  /** Label for the sync tags in the response tab */
  'vision.response.sync-tags': 'Synkroniseringstaggar',
  /** Shown when the response carried no sync tags */
  'vision.response.sync-tags.none': 'Inga synkroniseringstaggar i svaret',
  /** Tooltip of a sync tag that stands for the whole of another dataset, read through a cross-dataset reference */
  'vision.response.sync-tags.other-dataset':
    'Den här taggen täcker hela datasetet “{{dataset}}”, som läses via en referens mellan dataset. Med Sanity Live eller live fetch utlöser varje ändring i det datasetet en ny hämtning.',
  /** Under the sync tags when some of them stand for nothing the lookup could find */
  'vision.response.sync-tags.partly-resolved': undefined, // '{{count}} of {{total}} sync tags could not be resolved and are shown as they came.'
  /** Under the sync tags when looking up what they stand for failed */
  'vision.response.sync-tags.resolve-failed':
    'Det gick inte att lösa upp synkroniseringstaggarna: {{message}}',
  /** Under the sync tags while the lookup of what they stand for is running */
  'vision.response.sync-tags.resolving': 'Löser upp synkroniseringstaggar…',
  /** Tooltip of the Sync tags label while it shows what the tags stand for */
  'vision.response.sync-tags.show-raw': 'Visa synkroniseringstaggarna som de kom',
  /** Tooltip of the Sync tags label while it shows the tags as they came */
  'vision.response.sync-tags.show-resolved': 'Visa vad synkroniseringstaggarna står för',
  /** Tooltip of a sync tag the lookup could not resolve */
  'vision.response.sync-tags.unresolved':
    'Inte upplöst: ingen typ, slug, dokument eller dataset som frågan jämför eller läser gav svar med den här taggen inom uppslagets {{budget}} försök.',
  /** Tooltip of the sync tag that stands for the whole dataset, the `*` or `ALL` tag */
  'vision.response.sync-tags.wildcard':
    'Den här taggen täcker hela datasetet. Med Sanity Live eller live fetch utlöser varje ändring i datasetet en ny hämtning.',
  /** Under the query URL when the request went out as a POST body rather than that URL */
  'vision.response.url.sent-as-post':
    'Skickades som en POST-body: frågan och parametrarna är för långa för en URL, så @sanity/client skickade dem som JSON. Om du klistrar in den här URL:en i Vision laddas frågan ändå.',
  /** Toast shown after the whole result was copied from the result tree or graph */
  'vision.result.copied': 'Resultatet kopierades till urklipp',
  /** Toast shown after a value in the result was copied, with its path such as [0].author.name */
  'vision.result.copied-value': 'Kopierade {{path}}',
  /**
   * Button in the result's action bar copying the result as JSON
   * @deprecated no longer in use
   */
  'vision.result.copy': 'Kopiera resultat',
  /** Button next to each property in the result tree, copying its value */
  'vision.result.copy-value': 'Kopiera värde',
  /** Toast confirming the document list copied a document's ID */
  'vision.result.documents.copied-id': 'Kopierade {{id}}',
  /** Button on a row of the document list copying the document's ID */
  'vision.result.documents.copy-id': 'Kopiera ID',
  /** Empty state of a document list whose result lists no documents */
  'vision.result.documents.empty': 'Resultatet innehåller inga dokument',
  /** Button in the document list that has Agent Actions change the query for the list to show it */
  'vision.result.documents.fit': 'Uppdatera frågan med AI',
  /** Shown beside the button over a list whose rows lack attributes the list shows, which it names */
  'vision.result.documents.fit.description':
    'Dessa rader saknar {{fields}}. Agent Actions kan lägga till dem i frågan och behålla dess filter och kommentarer. Varje försök använder en AI-kredit.',
  /** Shown under the expected shape when the result is not a document list */
  'vision.result.documents.fit.description-invalid':
    'Agent Actions kan ändra frågan så att den listar dokument och behålla dess filter och kommentarer. Varje försök använder en AI-kredit.',
  /** Shown when the query could not be changed for the document list, above the reason */
  'vision.result.documents.fit.failed': 'Frågan kunde inte uppdateras',
  /** Shown while the first attempt at the query for the document list is written */
  'vision.result.documents.fit.progress': 'Uppdaterar frågan för listan…',
  /** Shown when some items of the result have no _id, with how many and how many items there are */
  'vision.result.documents.invalid.missing-id': undefined, // '{{count}} of {{total}} items have no _id, so Documents cannot list them. _id is required. _type, title, subtitle and media are optional. Expected shape:'
  /** Shown when the result is not an array, so Documents cannot list it */
  'vision.result.documents.invalid.not-array':
    'Resultatet är inte en array, så Documents kan inte lista det. _id krävs. _type, title, subtitle och media är valfria. Förväntad struktur:',
  /** Button on a row of the document list opening the document in a new browser tab */
  'vision.result.documents.open-new-tab': 'Öppna i ny flik',
  /** Tooltip and accessible label of the button after an `_id` or `_ref` in the result tree, opening that document */
  'vision.result.edit-document': 'Redigera dokument',
  /** Accessible name of the read-only editor showing the result as JSON */
  'vision.result.editor': 'Resultat, JSON',
  /** Empty state of the result view */
  'vision.result.empty': 'Kör frågan för att se resultatet här',
  /** Menu item saving the result as a CSV file */
  'vision.result.export-csv': 'Spara som CSV…',
  /** Menu item saving the result as a JSON file */
  'vision.result.export-json': 'Spara som JSON…',
  /** Menu item opening the TypeScript export dialog */
  'vision.result.export-typescript': 'Exportera TypeScript…',
  /** Menu item opening the Zod export dialog */
  'vision.result.export-zod': 'Exportera Zod…',
  /** Button on a graph node hiding the objects and arrays it holds */
  'vision.result.graph.collapse': 'Dölj innehållet',
  /** Button on a collapsed graph node showing the objects and arrays it holds again */
  'vision.result.graph.expand': undefined, // 'Show the {{count}} objects and arrays it holds'
  /** Button fitting the whole graph in view */
  'vision.result.graph.fit': 'Anpassa till vyn',
  /** Accessible label of the graph, saying how to move around in it */
  'vision.result.graph.label':
    'Resultatgraf: dra för att flytta, scrolla för att zooma; när den har fokus flyttar piltangenterna, + och - zoomar, 0 anpassar',
  /** Ends the note on a graph that leaves part of this result out */
  'vision.result.graph.left-out-hint': 'Trädvyn och JSON-vyn visar allt.',
  /** The last row of a graph node with more entries than it lists */
  'vision.result.graph.more': undefined, // '… {{count}} more'
  /** Note on a graph of a result with more objects and arrays than it draws */
  'vision.result.graph.node-limit': 'Endast de första {{nodes}} objekten och arrayerna ritas.',
  /**
   * Note on a graph whose objects or arrays have more entries than it lists; the nodes are the
   * ones in this result, each with its number of entries
   */
  'vision.result.graph.partial': 'Endast de första {{rows}} posterna listas för {{nodes}}.',
  /** After the objects and arrays the note names, how many more list only their first entries */
  'vision.result.graph.partial.more': undefined, // 'and {{count}} more'
  /** An object or array in the note, with how many entries it has (always more than listed) */
  'vision.result.graph.partial.node': '{{name}} ({{entries}} poster)',
  /** Title of the graph node of the result itself */
  'vision.result.graph.root': 'resultat',
  /** Button zooming into the graph */
  'vision.result.graph.zoom-in': 'Zooma in',
  /** Button zooming out of the graph */
  'vision.result.graph.zoom-out': 'Zooma ut',
  /** Tooltip and accessible label of the result header's menu of export and save options */
  'vision.result.more-actions': 'Fler åtgärder',
  /** Accessible label of the result view dropdown, with the view it shows such as JSON */
  'vision.result.view.button': 'Resultatvy: {{view}}',
  /** View listing a result shaped `*[]{_id, _type, title?, subtitle?, media?}` as document previews */
  'vision.result.view.documents': 'Dokument',
  /** View showing the result as a graph of its objects and arrays */
  'vision.result.view.graph': 'Graf',
  /** View showing the result as indented JSON text, to select and copy from */
  'vision.result.view.json': 'JSON',
  /** Accessible label of the menu that switches how the result shows */
  'vision.result.view.label': 'Resultatvy',
  /** View showing the result as a tree to browse */
  'vision.result.view.tree': 'Träd',
  /** Empty state of the Shared tabs and Restore tabs drawers when the search matches nothing */
  'vision.saved.empty-search': 'Inga flikar matchar din sökning',
  /** Toast shown when a shared link names an API version that does not exist */
  'vision.saved.link-invalid-api-version':
    'Den här delade länken kunde inte öppnas: "{{apiVersion}}" är inte en giltig API-version.',
  /** Toast shown when a shared link has a parameter whose value is not valid JSON */
  'vision.saved.link-invalid-params':
    'Den här delade länken kunde inte öppnas: värdet för parametern "{{param}}" är inte giltig JSON.',
  /** Toast shown when a shared link carries no query */
  'vision.saved.link-missing-query': 'Den här delade länken kunde inte öppnas: den saknar fråga.',
  /** Toast shown when a shared link is not the URL of a Content Lake query */
  'vision.saved.link-not-a-query-url':
    'Den här delade länken kunde inte öppnas: den är inte URL:en till en fråga.',
  /** Menu item loading a shared tab into the active tab */
  'vision.saved.load-in-current-tab': 'Läs in i aktuell flik',
  /** Menu item opening a shared tab in a new tab */
  'vision.saved.open-in-new-tab': 'Öppna i ny flik',
  /** Toast shown when saved queries were opened as tabs, which happens once in each browser */
  'vision.saved.opened-as-tabs': undefined, // 'Saved queries opened as tabs: {{count}}'
  /** Menu item renaming a shared tab */
  'vision.saved.rename': 'Byt namn',
  /** Toast shown when an opened shared tab used a content variant the tab does not send */
  'vision.saved.unavailable-variant':
    'Den här delade fliken använde varianten "{{variant}}"; välj den i navigeringsfältet för att köra frågan med den.',
  /** Toast shown when an opened shared tab names a dataset that is not available here */
  'vision.saved.unknown-dataset':
    'Datasetet "{{dataset}}" i den här delade fliken är inte tillgängligt här, behåller det nuvarande.',
  /** Toast shown when an opened shared tab used a content variant, but this workspace has variants switched off */
  'vision.saved.variants-disabled':
    'Den här delade fliken använde varianten "{{variant}}"; varianter är avstängda i den här arbetsytan, så frågan körs utan den.',
  /** Completion detail of a document type name without a title, in `_type == "…"` */
  'vision.schema.editor.document-type': 'Dokumenttyp',
  /** Under a field's type in its completion info and hover: the schema types that declare it */
  'vision.schema.editor.field-of': 'Fält i {{types}}',
  /** Link at the end of an operator's hover documentation in the query editor */
  'vision.schema.editor.operator-reference': 'Referens för GROQ-operatorer',
  /** Under a param's type in its hover, when the params give it no value yet */
  'vision.schema.editor.param-not-set':
    'Inget värde i parametrarna ännu; förväntas utifrån hur frågan använder den',
  /** Under a param's type in its hover: the type is its value in the params */
  'vision.schema.editor.param-value': 'Dess värde i parametrarna',
  /** Completion detail of the fields every document or reference has (`_id`, `_ref`) */
  'vision.schema.editor.system-field': 'Systemfält',
  /** Explains the settings that switch Vision's AI features off */
  'vision.settings.ai.description':
    'Dessa funktioner skriver med Sanity Agent Actions och använder din organisations AI-krediter. Stäng av dem du inte vill ha; valet sparas i den här webbläsaren.',
  /** Switch in the settings for editing queries with Agent Actions */
  'vision.settings.ai.edit-query': 'Redigera frågor',
  /** Description of the switch for editing queries with Agent Actions */
  'vision.settings.ai.edit-query.description': 'Redigera ändrar frågan enligt din beskrivning.',
  /** Switch in the settings that turns every AI feature on or off */
  'vision.settings.ai.enabled': 'Använd AI-funktioner',
  /** Switch in the settings for explaining queries with Agent Actions */
  'vision.settings.ai.explain-query': 'Förklara frågor',
  /** Description of the switch for explaining queries with Agent Actions */
  'vision.settings.ai.explain-query.description':
    'Förklara detta för mig i panelen Förklara. Frågeplanen finns kvar.',
  /** Switch in the settings for fixing lint problems with Agent Actions */
  'vision.settings.ai.fix-lint': 'Åtgärda lint-problem',
  /** Description of the switch for fixing lint problems with Agent Actions */
  'vision.settings.ai.fix-lint.description':
    'Åtgärda med AI i Lint-panelen åtgärdar de problem som lintern hittade.',
  /** Switch in the settings for generating mutations with Agent Actions */
  'vision.settings.ai.generate-mutations': 'Generera mutationer',
  /** Description of the switch for generating mutations with Agent Actions */
  'vision.settings.ai.generate-mutations.description':
    'Generera i panelen Mutera skriver mutationer utifrån en beskrivning.',
  /** Switch in the settings for generating queries with Agent Actions */
  'vision.settings.ai.generate-query': 'Generera frågor',
  /** Description of the switch for generating queries with Agent Actions */
  'vision.settings.ai.generate-query.description':
    'Generera skriver frågan utifrån en beskrivning.',
  /** Title of the settings that switch Vision's AI features off */
  'vision.settings.ai.title': 'AI-funktioner',
  /** Button in the settings dialog that clears the stored state */
  'vision.settings.clear-storage': 'Rensa lagring',
  /** Confirmation button for clearing the storage */
  'vision.settings.clear-storage.confirm': 'Ja, rensa lagring',
  /** Explanation of what clearing the storage does */
  'vision.settings.clear-storage.description':
    'Tar bort funktionsbiblioteket och de stängda flikarna samt återställer de öppna flikarna och dessa standardvärden i den här webbläsaren. Delade flikar behålls.',
  /** Toast shown after the storage was cleared */
  'vision.settings.clear-storage.success': 'Lagringen har rensats',
  /** Explanation at the top of the settings dialog */
  'vision.settings.description':
    'Standardvärden för nya flikar. Öppna flikar behåller sina egna alternativ.',
  /** Switch in the settings that reformats a prettified query when the query editor is resized */
  'vision.settings.editor.auto-format-on-resize': 'Autoformatera GROQ vid storleksändring',
  /** Description of the switch that reformats a prettified query when the query editor is resized */
  'vision.settings.editor.auto-format-on-resize.description':
    'När frågeredigeraren blir bredare eller smalare formateras en fråga som layoutats med Prettify om för den nya bredden. Frågor som du har formaterat själv lämnas som de är.',
  /** Title of the settings section about the query editor */
  'vision.settings.editor.title': 'Frågeredigerare',
  /** Explains the settings that pick the snippets of the Export query dialog and their order */
  'vision.settings.export-snippets.description':
    'De kodavsnitt som dialogrutan Exportera fråga erbjuder, som flikar i den här ordningen. Stäng av de du inte använder. Valet sparas i den här webbläsaren.',
  /** Accessible label of the button that moves an export snippet one tab later */
  'vision.settings.export-snippets.move-down': 'Flytta ned {{snippet}}',
  /** Accessible label of the button that moves an export snippet one tab earlier */
  'vision.settings.export-snippets.move-up': 'Flytta upp {{snippet}}',
  /** Button that shows every export snippet again, in the default order */
  'vision.settings.export-snippets.reset': 'Återställ till standard',
  /** Title of the settings that pick the snippets of the Export query dialog */
  'vision.settings.export-snippets.title': 'Exportera kodavsnitt',
  /** Explains the setting listing the fields left out of History diffs */
  'vision.settings.history-diff.description':
    'En fältsökväg per rad. En sökväg matchar på alla djup i ett resultat, så _rev döljer revisionen för varje dokument i det. Varje diff kan ändå visa dem.',
  /** Button restoring the default fields left out of History diffs */
  'vision.settings.history-diff.reset': 'Återställ till standard',
  /** Label of the setting listing the fields left out of History diffs */
  'vision.settings.history-diff.title': 'Fält som döljs från historikdiffar',
  /** Switch in the settings that lets the Sync tags row show what each tag stands for */
  'vision.settings.response.resolve-sync-tags': 'Lös upp synkroniseringstaggar',
  /** Description of the switch that lets the Sync tags row show what each tag stands for */
  'vision.settings.response.resolve-sync-tags.description':
    'Visa de dokument som varje synkroniseringstagg i svarspanelen står för: alla dokument, en typ, ett id eller en slug. Klicka på Synkroniseringstaggar för att växla till taggarna som de kom. Att hitta dokumenten skickar några extra frågor till det dataset som svaret kom från.',
  /** Title of the settings section about the Response panel */
  'vision.settings.response.title': 'Svarspanel',
  /** Switch in the settings that turns the Content Source Map features on */
  'vision.settings.source-map.enabled': 'Funktioner för Content Source Map',
  /** Description of the switch in the settings that turns the Content Source Map features on */
  'vision.settings.source-map.enabled.description':
    'Visar alternativet "Inkludera content source map" och fliken Content Source Map. När det är av ber frågor och kodavsnitt för Exportera fråga aldrig om en source map.',
  /** Label of the setting picking the `resultSourceMap` value queries send */
  'vision.settings.source-map.format': 'Format för source map',
  /** Option of the content source map format setting: `resultSourceMap: true` */
  'vision.settings.source-map.format.default': 'Standard (true)',
  /** Description of the setting picking the `resultSourceMap` value queries send */
  'vision.settings.source-map.format.description':
    'Värdet för resultSourceMap som skickas när en fråga ber om en source map: med "Inkludera content source map" aktiverat, från Hämta source map och i kodavsnitten för Exportera fråga.',
  /** Option of the content source map format setting: `resultSourceMap: 'withKeyArraySelector'` */
  'vision.settings.source-map.format.with-key-array-selector':
    'Arrayobjekt via _key (withKeyArraySelector)',
  /** Title of the settings section about Content Source Maps */
  'vision.settings.source-map.title': 'Content Source Map',
  /** Title of the settings dialog */
  'vision.settings.title': 'Inställningar',
  /** Empty state of the shared tabs panel */
  'vision.shared.empty':
    'Inga delade flikar ännu. Om du vill dela en med alla som använder det här datasetet, använd Dela flik i menyn Fler åtgärder ovanför frågan.',
  /** Shortcut description: close dialogs and menus */
  'vision.shortcuts.close': 'Stäng dialogrutor och menyer',
  /** Shortcut description: close the query tab that is showing */
  'vision.shortcuts.close-tab': 'Stäng den aktuella fliken',
  /** Shortcut that lists the functions matching the name being typed in the query editor */
  'vision.shortcuts.complete': 'Komplettera ett funktionsnamn',
  /** Shortcut description: copy the query, or the params while they have focus */
  'vision.shortcuts.copy-query': 'Kopiera frågan, eller parametrarna när de har fokus',
  /** Shortcut that turns the selected projection, or the one around the cursor, into a custom function */
  'vision.shortcuts.extract-function': 'Extrahera projektionen vid markören till en funktion',
  /** Shortcut description: run the query */
  'vision.shortcuts.fetch': 'Hämta frågan',
  /**
   * Note under the editor shortcuts in the keyboard shortcuts dialog. Tab indents inside the code
   * editors, so the keyboard needs another way out of them
   */
  'vision.shortcuts.leave-editor':
    'Tab indenterar i en editor. Om du vill lämna en med tangentbordet trycker du på Esc och sedan på Tab eller Skift+Tab inom två sekunder.',
  /** Shortcut description: open a new query tab */
  'vision.shortcuts.new-tab': 'Öppna en ny flik',
  /** Shortcut description: move the cursor to the next lint finding in the query editor */
  'vision.shortcuts.next-finding': 'Hoppa till nästa lint-resultat',
  /** Shortcut description: show the query tab after the current one, the first after the last */
  'vision.shortcuts.next-tab': 'Gå till nästa flik',
  /** Shortcut description: reformat the query, or the params JSON while it has focus */
  'vision.shortcuts.prettify': 'Formatera frågan, eller parametrarnas JSON när den har fokus',
  /** Shortcut description: show the query tab before the current one, the last before the first */
  'vision.shortcuts.previous-tab': 'Gå till föregående flik',
  /**
   * Note under the tab shortcuts in the keyboard shortcuts dialog. Browsers keep VS Code's keys
   * for their own tabs, except in an app window, which has none; `keys` lists them, eg "⌘+N, ⌘+W"
   */
  'vision.shortcuts.tabs-app-window':
    'VS Codes egna kortkommandon för flikar fungerar även i ett installerat appfönster: {{keys}}',
  /** Title of the keyboard shortcuts dialog */
  'vision.shortcuts.title': 'Kortkommandon',
  /** Sidebar item and drawer title for the tabs closed in the last 30 days, which can be reopened */
  'vision.sidebar.closed-tabs': 'Återställ flikar',
  /** Sidebar toggle: show icons only */
  'vision.sidebar.collapse': 'Fäll ihop sidofältet',
  /** Sidebar toggle: show labels next to the icons */
  'vision.sidebar.expand': 'Fäll ut sidofältet',
  /** Accessible label for the sidebar navigation */
  'vision.sidebar.label': 'Vision-sidofält',
  /** Sidebar item opening the settings dialog */
  'vision.sidebar.settings': 'Inställningar',
  /** Sidebar item and drawer title for shared tabs, the tabs stored as shared queries */
  'vision.sidebar.shared-queries': 'Delade flikar',
  /** Sidebar item opening the keyboard shortcuts dialog */
  'vision.sidebar.shortcuts': 'Kortkommandon',
  /** Accessible name of the read-only editor showing the content source map as JSON */
  'vision.source-map.editor': 'Content source map, JSON',
  /** Empty state of the content source map panel */
  'vision.source-map.empty': 'Det här svaret har ingen content source map.',
  /** Empty state of the content source map panel after "Fetch source map" came back without one */
  'vision.source-map.empty-after-fetch': 'Frågan returnerades utan content source map.',
  /** Button in the content source map panel that runs the query once with a source map */
  'vision.source-map.fetch': 'Hämta source map',
  /** Explains the "Fetch source map" button */
  'vision.source-map.fetch.description':
    'Kör frågan en gång med en source map, bara för den här fliken. Resultatet och dina alternativ förblir oförändrade.',
  /** Shown when "Fetch source map" failed; `message` is the error */
  'vision.source-map.fetch.error': 'Kunde inte hämta source map: {{message}}',
  /** Explains the "Include content source map" option, next to the button that shows it */
  'vision.source-map.include-hint':
    'Om du vill få en source map vid varje hämtning aktiverar du "Include content source map" under Alternativ. Exportera frågesnuttar begär då också en.',
  /** Beside the content source map's view menu, when the map came from "Fetch source map" */
  'vision.source-map.one-off': 'Hämtad en gång, tills nästa hämtning',
  /** Button in the content source map panel that opens Options on "Include content source map" */
  'vision.source-map.show-option': 'Visa alternativ',
  /** Accessible label of the divider between the result and the response details panel */
  'vision.split.bottom-panel':
    'Ändra storlek på panelen med svarsdetaljer: dra eller använd piltangenterna; Home och End går till gränserna, Enter återställer',
  /** Accessible label of the divider between the query editor and the params */
  'vision.split.query-params':
    'Ändra storlek på frågan och parametrarna: dra eller använd piltangenterna; Home och End går till gränserna, Enter återställer',
  /** Accessible label of the divider between the query editor and the request details panel */
  'vision.split.request-bottom-panel':
    'Ändra storlek på panelen med begäransdetaljer: dra eller använd piltangenterna; Home och End går till gränserna, Enter återställer',
  /** Accessible label of the divider between the request and response panes */
  'vision.split.request-response':
    'Ändra storlek på begäran- och svarsrutorna: dra eller använd piltangenterna; Home och End går till gränserna, Enter återställer',
  /** Toast shown when the tab being shared is the same query as one already shared */
  'vision.tabs.already-shared': 'Den här fliken är redan delad',
  /** Accessible label for the button closing a query tab */
  'vision.tabs.close-tab': 'Stäng flik',
  /** Accessible label for the list of query tabs */
  'vision.tabs.label': 'Frågefliksar',
  /** Accessible label for the button opening a new query tab */
  'vision.tabs.new-tab': 'Ny flik',
  /**
   * Menu item sharing a tab with everyone using the dataset, or sharing a shared tab again after
   * it changed, and the title of the dialog confirming a first share
   */
  'vision.tabs.share': 'Dela flik',
  /** Toast shown when sharing a tab failed */
  'vision.tabs.share-failed': 'Det gick inte att dela fliken',
  /** Toast shown when a tab was shared */
  'vision.tabs.share-success': 'Fliken har delats',
  /** Toast shown when a shared tab was shared again, replacing what was shared */
  'vision.tabs.share-update-success': 'Den delade fliken har uppdaterats',
  /** Accessible label of the icon marking a tab the user shared */
  'vision.tabs.shared': 'Delad flik',
  /** Toast shown when edits to a shared tab could not be saved, so they are undone */
  'vision.tabs.sync-failed': 'Det gick inte att spara dina ändringar i den delade fliken',
  /** Placeholder of the input renaming a tab */
  'vision.tabs.title-placeholder': 'Fliktitel',
  /** Menu item that stops sharing a tab: the tab stays open, only for the user who shared it */
  'vision.tabs.unshare': 'Sluta dela flik',
  /** Toast shown when unsharing a tab failed */
  'vision.tabs.unshare-failed': 'Det gick inte att sluta dela fliken',
  /** Toast shown when a tab was unshared */
  'vision.tabs.unshare-success': 'Fliken delas inte längre',
  /** Title of a tab whose query is still empty */
  'vision.tabs.untitled': 'Namnlös fråga',
  /** Title the browser shows for the WebMCP tool that lints a query */
  'vision.webmcp.check-query': 'Kontrollera en GROQ-fråga i Vision',
  /** Title the browser shows for the WebMCP tool that describes the workspace schema */
  'vision.webmcp.describe-schema': 'Beskriv schemat i Vision',
  /** Title the browser shows for the WebMCP tool that returns a query plan */
  'vision.webmcp.explain-query': 'Förklara en GROQ-fråga i Vision',
  /** Title the browser shows for the WebMCP tool that reads the active Vision tab */
  'vision.webmcp.get-state': 'Läs den öppna Vision-fliken',
  /** Title the browser shows for the WebMCP tool that opens a query in a new tab */
  'vision.webmcp.open-query': 'Öppna en GROQ-fråga i Vision',
  /** Title the browser shows for the WebMCP tool that runs mutations as a dry run */
  'vision.webmcp.preview-mutations': 'Förhandsgranska mutationer i Vision',
  /** Title the browser shows for the WebMCP tool that runs a query */
  'vision.webmcp.run-query': 'Kör en GROQ-fråga i Vision',
})
