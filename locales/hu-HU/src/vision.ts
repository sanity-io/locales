import {removeUndefinedLocaleResources} from 'sanity'

export default removeUndefinedLocaleResources({
  /** Label for action "Copy to clipboard", tied to the "Query URL" field. Also used for accessibility purposes on button */
  'action.copy-url-to-clipboard': 'Másolás vágólapra',
  /**
   * Label for deleting a query
   * @deprecated no longer in use
   */
  'action.delete': 'Törlés',
  /**
   * Label for editing a query's title
   * @deprecated no longer in use
   */
  'action.edit-title': 'Cím szerkesztése',
  /**
   * Label for stopping an ongoing listen operation
   * @deprecated no longer in use
   */
  'action.listen-cancel': 'Leállítás',
  /**
   * Label for setting up a listener
   * @deprecated no longer in use
   */
  'action.listen-execute': 'Figyel',
  /**
   * Label for query loading table
   * @deprecated no longer in use
   */
  'action.load-queries': 'Lekérdezések betöltése',
  /**
   * Label for loading a query
   * @deprecated no longer in use
   */
  'action.load-query': 'Lekérdezés betöltése',
  /** Label for cancelling an ongoing query */
  'action.query-cancel': 'Mégse',
  /** Label for executing the query, eg doing a fetch */
  'action.query-execute': 'Lekérdezés',
  /**
   * Label for saving a query
   * @deprecated no longer in use
   */
  'action.save-personal-copy': 'Személyes másolat mentése',
  /**
   * Label for saving a personal query
   * @deprecated no longer in use
   */
  'action.save-personal-query': 'Mentés személyesként',
  /**
   * Label for saving a query
   * @deprecated no longer in use
   */
  'action.save-query': 'Lekérdezés mentése',
  /**
   * Label for saving a shared query
   * @deprecated no longer in use
   */
  'action.save-shared-query': 'Mentés megosztottként',
  /**
   * Label for unsharing a query
   * @deprecated no longer in use
   */
  'action.unshare': 'Megosztás megszüntetése',
  /**
   * Label for updating a query
   * @deprecated no longer in use
   */
  'action.update': 'Frissítés',

  /**
   * Label for actions user can take
   * @deprecated no longer in use
   */
  'label.actions': 'Műveletek',
  /**
   * Label for all saved queries
   * @deprecated no longer in use
   */
  'label.all': 'Összes',
  /**
   * Label for saved queries that have been edited
   * @deprecated no longer in use
   */
  'label.edited': 'Szerkesztett',
  /**
   * Some features has a "New" label indicating that the feature was recently introduced.
   * This defines what the text of that label is. Keep it short and sweet.
   * @deprecated no longer in use
   */
  'label.new': 'Új',
  /**
   * Label for query type "personal"
   * @deprecated no longer in use
   */
  'label.personal': 'Személyes',
  /**
   * Label for savedAt date
   * @deprecated no longer in use
   */
  'label.saved-at': 'Mentve',
  /**
   * Saved queries
   * @deprecated no longer in use
   */
  'label.saved-queries': 'Mentett lekérdezések',
  /** Search queries */
  'label.search-queries': 'Lekérdezések keresése',
  /** Share query */
  'label.share': 'Megosztás',
  /**
   * Label for query type "shared"
   * @deprecated no longer in use
   */
  'label.shared': 'Megosztott',
  /**
   * Label for saved query type "team"
   * @deprecated no longer in use
   */
  'label.team': 'Csapat',
  /** Label for untitled query fallback */
  'label.untitled-query': 'Névtelen',

  /** Error message for when the "Params" input are not a valid json */
  'params.error.params-invalid-json': 'A paraméterek nem érvényes JSON formátumúak',
  /** Label for "Params" (parameters) editor/input */
  'params.label': 'Paraméterek',

  /** Label for 'Column' indicator when there is an error within the query */
  'query.error.column': 'Oszlop',
  /** Label for 'Line' indicator when there is an error within the query */
  'query.error.line': 'Sor',
  /** Extra explanation when a 400 is returned for a release perspective on an old API version */
  'query.error.unsupported-release-perspective':
    'Ez az API-verzió nem támogatja az összetett perspektívákat. Használja a(z) {{apiVersion}} vagy újabb verziót.',
  /** Extra explanation when a 400 is returned for a variant on an incompatible API version */
  'query.error.unsupported-variant':
    'Ez az API-verzió nem támogatja a tartalomváltozatokat. Használja a(z) {{apiVersion}} vagy újabb verziót.',
  /** Label for "Query" editor/input */
  'query.label': 'Lekérdezés',
  /** Label for the "Query URL" field, shown after executing a query, and allows for copying */
  'query.url': 'Lekérdezés URL',

  /** Label for "End to End time" information of the fetched query */
  'result.end-to-end-time-label': 'Végponttól végpontig',
  /** Label for "Execution time" information of the fetched query */
  'result.execution-time-label': 'Végrehajtás',
  /** Label for "Result" explorer/view */
  'result.label': 'Eredmény',
  /** Tooltip text shown when the query result is not encodable as CSV */
  'result.save-result-as-csv.not-csv-encodable': 'Az eredmény nem kódolható CSV formátumba',
  /**
   * Label for "Save result as" result action
   * @deprecated no longer in use
   */
  'result.save-result-as-format': 'Eredmény mentése mint <SaveResultButtons/>',
  /**
   * "Not applicable" message for when there is no Execution time or End to End time information
   * available for the query (eg when the query has not been executed, or errored)
   */
  'result.timing-not-applicable': 'n/a',

  /**
   * Query already saved error label
   * @deprecated no longer in use
   */
  'save-query.already-saved': 'A lekérdezés már mentve van',
  /** Save error label */
  'save-query.error': 'Hiba a lekérdezés mentésekor',
  /**
   * Save personal copy success label
   * @deprecated no longer in use
   */
  'save-query.personal-copy-success': 'Személyes másolat mentve',
  /** Warning displayed before sharing a query */
  'save-query.share-warning':
    'A megosztott lekérdezések dokumentumként tárolódnak a dataset-ben, és beleszámítanak a dokumentumkvótába.',
  /**
   * Save shared query success label
   * @deprecated no longer in use
   */
  'save-query.shared-success': 'Megosztott lekérdezés mentve',
  /**
   * Save success label
   * @deprecated no longer in use
   */
  'save-query.success': 'Lekérdezés mentve',
  /**
   * Save unshared query success label
   * @deprecated no longer in use
   */
  'save-query.unshared-success': 'A lekérdezés áthelyezve a személyes lekérdezések közé',

  /** Label for the "API version" dropdown in settings */
  'settings.api-version-label': 'API verzió',
  /** Tooltip shown when the API version selector is locked because a variant is selected */
  'settings.api-version-locked-for-variant':
    'Ha egy változat van kiválasztva, az API-verziónak a következőnek kell lennie: {{apiVersion}}.',
  /**
   * Label for the "Custom API version" input in settings, shown when "other" is chosen as API version
   * @deprecated no longer in use
   */
  'settings.custom-api-version-label': 'Egyéni API verzió',
  /** Label for the "Dataset" dropdown in vision settings */
  'settings.dataset-label': 'Dataset',
  /** Error label for when the API version in 'Custom API version' input is invalid */
  'settings.error.invalid-api-version': 'Érvénytelen API verzió',
  /**
   * Label for the "other" versions within the "API version" dropdown
   * @deprecated no longer in use
   */
  'settings.other-api-version-label': 'Egyéb',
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
    'A "<code>previewDrafts</code>" nézet átnevezésre került "<code>drafts</code>" névre és most már elavult. Ez a változás minden olyan verzióra érvényes, amely támogatja a nézeteket (>= v2021-03-25).',
  /**
   * Call to action to read the docs related to "Perspectives"
   * @deprecated no longer in use
   */
  'settings.perspectives.action.docs-link': 'Dokumentáció olvasása',
  /** Option for selecting default perspective */
  'settings.perspectives.default': 'Nincs nézet (API alapértelmezés)',
  /**
   * Description for popover that explains what "Perspectives" are
   * @deprecated no longer in use
   */
  'settings.perspectives.description':
    'A Perspectives lehetővé teszi a lekérdezés futtatását a dataset különböző "nézetei" ellen',
  /**
   * Description for upcoming default perspective change
   * @deprecated no longer in use
   */
  'settings.perspectives.new-default.description':
    'Az alapértelmezett nézet a "<code>raw</code>"-ról "<code>published</code>"-re fog változni egy közelgő API verzióban. Kérjük, keresse fel a dokumentációt további részletekért.',
  /**
   * Label for the pinned release perspective
   * @deprecated no longer in use
   */
  'settings.perspectives.pinned-release-label': 'Rögzített kiadás',
  /** Label for the scheduled drafts perspective */
  'settings.perspectives.scheduled-drafts': 'Ütemezett vázlatok',
  /**
   * Title for popover that explains what "Perspectives" are
   * @deprecated no longer in use
   */
  'settings.perspectives.title': 'Perspectives',

  /** Tooltip and accessible label of the `…` buttons that open a menu of more actions */
  'vision.actions.more': 'További műveletek',
  /** Tooltip line of every control that calls Sanity Agent Actions, which bills AI credits */
  'vision.agent-actions.credits': 'Kérésenként egy AI-kreditet használ fel',
  /** Under an Agent Actions control: the organization's AI credits balance this month */
  'vision.ai-credits.balance': 'Ebben a hónapban {{balance}} / {{quota}} AI-kredit maradt.',
  /** Under an Agent Actions control: the credits used beyond the plan's monthly quota */
  'vision.ai-credits.deficit':
    'Ebben a hónapban {{used}} AI-kreditet használtak fel, ami {{deficit}}-vel több a benne foglalt {{quota}} kreditnél.',
  /** Body of the out-of-credits card, with the credits used and the plan's monthly quota */
  'vision.ai-credits.limit.description':
    'A szervezete ebben a hónapban felhasználta a(z) {{quota}} AI-kreditjéből {{used}} darabot, ezért a Sanity Agent Actions a következő hónapig vagy a költési limit emeléséig szünetel.',
  /** Body of the out-of-credits card when the usage and the quota are unknown */
  'vision.ai-credits.limit.description-unknown':
    'A szervezete elérte az AI-kreditek költési limitjét, ezért a Sanity Agent Actions a következő hónapig vagy a limit emeléséig szünetel.',
  /** Body of the out-of-credits card where a bigger plan comes with more credits */
  'vision.ai-credits.limit.description-upgrade':
    'A szervezete ebben a hónapban felhasznált {{used}} AI-kreditet a csomagjában foglalt {{quota}} kreditből, ezért a Sanity Agent Actions a következő hónapig vagy a csomag frissítéséig szünetel.',
  /** Body of the out-of-credits card where a bigger plan comes with more credits, when the usage and the quota are unknown */
  'vision.ai-credits.limit.description-upgrade-unknown':
    'A szervezete ebben a hónapban felhasználta a csomagjában foglalt összes AI-kreditet, ezért a Sanity Agent Actions a következő hónapig vagy a csomag frissítéséig szünetel.',
  /** Link in the out-of-credits card to the documentation of AI credits */
  'vision.ai-credits.limit.learn-more': 'Hogyan működnek az AI-kreditek',
  /** Button in the out-of-credits card leading to the organization's spending limits in Manage */
  'vision.ai-credits.limit.manage': 'AI-kreditek kezelése',
  /** Title of the card shown where the organization is out of AI credits */
  'vision.ai-credits.limit.title': 'Elfogytak az AI-kreditek',
  /** Button in the out-of-credits card opening the upsell dialog for a plan with more AI credits */
  'vision.ai-credits.limit.upgrade': 'Csomag frissítése',
  /** Link after the AI credits note, to the organization's AI usage in Manage */
  'vision.ai-credits.usage': 'AI-használat',
  /** Under an Agent Actions control: the credits used, on a plan without a quota */
  'vision.ai-credits.used': 'Ebben a hónapban {{used}} AI-kreditet használtak fel.',
  /** Button in the request column's action bar naming the API version requests go out with */
  'vision.api-version.button': 'API {{version}}',
  /** The API version button while queries go through the API CDN */
  'vision.api-version.button-cdn': 'API CDN {{version}}',
  /** The API version button while the "Other" API version input holds an unfinished version */
  'vision.api-version.button-invalid': 'Befejezetlen API-verzió',
  /** Tooltip of the API version button */
  'vision.api-version.tooltip':
    'A lekérdezések a(z) {{version}} API-verzióval futnak. Az Options részben módosíthatja.',
  /** Tooltip of the API version button while queries go through the API CDN */
  'vision.api-version.tooltip-cdn':
    'A lekérdezések az API CDN-en futnak a(z) {{version}} API-verzióval. Az Options részben módosíthatja.',
  /**
   * Tooltip of the API version button while the API CDN is asked for but the perspective, as the
   * perspective select names it, keeps queries on the API
   */
  'vision.api-version.tooltip-cdn-blocked':
    'A lekérdezések a(z) {{version}} API-verzióval az API-n futnak, nem az API CDN-en, mert az nem szolgálja ki a(z) {{perspective}} perspective-et. Az Options részben módosíthatja.',
  /** Tooltip of the API version button while the "Other" input holds an unfinished version */
  'vision.api-version.tooltip-invalid':
    'Az Options részben megadott API-verzió befejezetlen, ezért semmi sem kérhető le, amíg nem teljes.',
  /** Tooltip of the API version button while a selected variant forces the variants API version */
  'vision.api-version.tooltip-locked':
    'A lekérdezések a(z) {{version}} API-verzióval futnak, amelyre a kiválasztott variánsnak szüksége van.',
  /**
   * Tooltip of the API version button while the API version is too old for the tab's perspective,
   * which is left off the queries; the perspective is named as the perspective select names it
   */
  'vision.api-version.tooltip-perspective-not-sent':
    'A lekérdezések a(z) {{version}} API-verzióval futnak a(z) {{perspective}} perspective nélkül, mert ez a verzió nem támogatja. Az Options részben megtudhatja, miért.',
  /** When a tab in the Restore tabs drawer was closed; `date` is the date and time */
  'vision.closed-tabs.closed-at': 'Bezárva: {{date}}',
  /** Menu item deleting a tab from the Restore tabs drawer for good */
  'vision.closed-tabs.delete': 'Végleges törlés',
  /** Empty state of the Restore tabs drawer */
  'vision.closed-tabs.empty': 'Nincsenek bezárt lapok. A bezárt lapokat 30 napig itt őrizzük.',
  /** Menu item reopening a tab from the Restore tabs drawer */
  'vision.closed-tabs.restore': 'Lap visszaállítása',
  /** Copy button of a pane header, for a moment after it copied */
  'vision.copied': 'Másolva',
  /** Label of the document after the change in the Delta panel */
  'vision.delta.after': 'Után',
  /** Label of the document before the change in the Delta panel */
  'vision.delta.before': 'Előtt',
  /** What the Delta panel does */
  'vision.delta.description':
    'A lekérdezést delta módban futtatja, ahogyan a GROQ-alapú webhookok, listenerek és Sanity Functions teszik: a before() és az after() a dokumentum a változás előtt és után, a @ a változás utáni dokumentum, a delta::changedAny() pedig összehasonlítja őket. A böngészőben fut a groq-js segítségével. Az üres oldal azt jelenti, hogy nincs dokumentum: a változás létrehozza vagy törli azt.',
  /** Label of the document ID field in the Delta panel */
  'vision.delta.document-id': 'Dokumentumazonosító',
  /** Shown when there is a query but no documents to compare */
  'vision.delta.empty':
    'Töltsd be egy dokumentum előzményeit, vagy írd be a dokumentumokat az Előtt és az Után mezőbe.',
  /** Shown when the query fails in delta mode */
  'vision.delta.failed': 'A lekérdezést nem lehetett delta módban futtatni: {{message}}',
  /** Shown when the After document is not valid JSON */
  'vision.delta.invalid-after': 'Az Után nem érvényes JSON: {{message}}',
  /** Shown when the Before document is not valid JSON */
  'vision.delta.invalid-before': 'Az Előtt nem érvényes JSON: {{message}}',
  /** Button loading the document's revisions from the History API */
  'vision.delta.load': 'Előzmények betöltése',
  /** Shown when the history could not be loaded */
  'vision.delta.load-failed': 'Az előzményeket nem sikerült betölteni: {{message}}',
  /** A delta filter that is true for the change */
  'vision.delta.matches':
    'Egyezik: az ezzel a szűrővel rendelkező webhook vagy függvény lefut erre a változásra.',
  /** A delta filter that is false for the change */
  'vision.delta.no-match':
    'Nem egyezik: az ezzel a szűrővel rendelkező webhook vagy függvény nem fut le erre a változásra.',
  /** Shown while the query or its params cannot be sent */
  'vision.delta.no-request':
    'Javítsd a lekérdezést és a paramétereit, hogy delta módban futtathasd.',
  /** Heading of the delta result */
  'vision.delta.result': 'Eredmény',
  /** The After choice for a change that deletes the document */
  'vision.delta.revision.none-after': 'Semmi: a változás törli a dokumentumot',
  /** The Before choice for a change that creates the document */
  'vision.delta.revision.none-before': 'Semmi: a változás létrehozza a dokumentumot',
  /** A revision in the Before and After lists */
  'vision.delta.revision.option': '{{time}} · {{revision}}',
  /** Accessible label for the button that closes the sidebar drawer */
  'vision.drawer.close': 'Panel bezárása',
  /** Button under the query editor that opens the bar changing the query as described */
  'vision.edit.button': 'Szerkesztés',
  /** Explanation under the edit query field */
  'vision.edit.description':
    'A Sanity Agent Actions a leírásod és a dokumentumtípusok alapján módosítja a GROQ-t, a Content Lake pedig minden próbálkozást ellenőriz; minden próbálkozás egy AI-kreditet használ. Lecseréli a lap lekérdezését és lefuttatja; a szerkesztőben a visszavonás visszahozza az előző lekérdezést.',
  /** Shown when the query could not be changed, above the reason */
  'vision.edit.failed': 'A lekérdezést nem sikerült módosítani',
  /** Accessible label of the description field in the edit query bar */
  'vision.edit.label': 'Hogyan változzon a lekérdezés?',
  /** Placeholder of the description field in the edit query bar */
  'vision.edit.placeholder':
    'Kérje le a szerző nevét is, és csak a közzétett bejegyzéseket jelenítse meg',
  /** Shown while the first attempt at the changed query is written */
  'vision.edit.progress': 'A lekérdezés módosítása…',
  /** Button changing the query */
  'vision.edit.submit': 'Szerkesztés',
  /** The Copy button in the corner of the query and params editors, for a few seconds after a copy */
  'vision.editor.copied': 'Másolva',
  /** Button in the corner of the query and params editors that reformats their text */
  'vision.editor.format': 'Formázás',
  /** Explanation at the top of the Explain panel */
  'vision.explain.description':
    'A lekérdezési terv azt mutatja meg, hogyan futtatja a Content Lake a lekérdezést: mit olvas be, mit szűr és rendez olvasás közben, és mi marad a későbbi lépésekre. Az Explain this to me funkció a Sanity Agent Actions segítségével egyszerű szavakkal leírja a lekérdezést, megmondja, hogy jól fut-e, és javaslatot tesz a javítására; ez egy AI-kreditet használ fel.',
  /** Explanation at the top of the Explain panel when the AI explanation is switched off */
  'vision.explain.description-plan':
    'A lekérdezési terv azt mutatja meg, hogyan futtatja a Content Lake a lekérdezést: mit olvas be, mit szűr és rendez olvasás közben, és mi marad a későbbi lépésekre.',
  /** Toggle under the explanation showing how the query plan runs the query, step by step */
  'vision.explain.details': 'Hogyan fut, részletesen',
  /** Shown in the Explain panel while the query is empty */
  'vision.explain.empty': 'Írjon egy lekérdezést, hogy elmagyarázhassuk.',
  /** Button in the Explain panel asking Agent Actions to explain the query and its plan */
  'vision.explain.explain': 'Magyarázd el nekem',
  /** Shown when the explanation could not be written */
  'vision.explain.failed': 'A lekérdezést nem sikerült elmagyarázni: {{message}}',
  /** Button under the explanation's suggestions that has Agent Actions make them to the query */
  'vision.explain.improve': 'Lekérdezés javítása',
  /** Explanation under the Improve query button */
  'vision.explain.improve.description':
    'A Sanity Agent Actions elvégzi ezeket a módosításokat a GROQ-on a dokumentumtípusok figyelembevételével, a Content Lake pedig minden kísérletet ellenőriz; minden kísérlet egy AI-kreditet használ fel. Lecseréli a lap lekérdezését, és lefuttatja; a szerkesztőben a visszavonás visszahozza az előző lekérdezést.',
  /** Shown when the query could not be improved, above the reason */
  'vision.explain.improve.failed': 'A lekérdezést nem sikerült javítani',
  /** Shown while the first attempt at the improved query is written */
  'vision.explain.improve.progress': 'A lekérdezés javítása…',
  /** A count the index computes without reading the documents */
  'vision.explain.insight.aggregate': 'Az indexben számolva, a dokumentumok beolvasása nélkül.',
  /** A subquery the plan runs once for all documents */
  'vision.explain.insight.batched-subquery':
    'Az allekérdezés egyszer fut le az összes dokumentumra, egyetlen kötegelt lekéréssel, nem dokumentumonként.',
  /** Part of the filter runs in memory; the expression follows */
  'vision.explain.insight.filter-in-memory':
    'A szűrő egy része a memóriában fut, olvasás után: az indexből átengedett minden dokumentumot előbb beolvassa, ami nagy datasetek esetén lassú. A csatolások (->) és a szűrőben lévő függvények nem használhatják az indexet.',
  /** The in-memory filter when the verdict is that the query cannot be faster */
  'vision.explain.insight.filter-in-memory.cannot-improve':
    'A szűrő egy része a memóriában fut, a dokumentumok beolvasása után. Ennyi munkát igényel ez az adat, gyorsabb mód nincs.',
  /** The index sorts and limits while reading */
  'vision.explain.insight.index-sort-limit':
    'Az index olvasás közben rendezi és korlátozza a dokumentumokat.',
  /** The plan slices in memory */
  'vision.explain.insight.slice-in-memory':
    'A szeletelés a memóriában történik olvasás után, nem olvasás közbeni korlátként.',
  /** The in-memory slice when the verdict is that the query cannot be faster */
  'vision.explain.insight.slice-in-memory.cannot-improve':
    'A szeletelés a memóriában történik, olvasás után. Ennyi munkát igényel ez az adat, gyorsabb mód nincs.',
  /** The plan sorts in memory */
  'vision.explain.insight.sort-in-memory':
    'A rendezés a memóriában történik, minden találat beolvasása után. Olyan attribútumok szerint rendezzen, amelyek szerint az index rendezni tud.',
  /** The in-memory sort when the verdict is that the query cannot be faster */
  'vision.explain.insight.sort-in-memory.cannot-improve':
    'A rendezés a memóriában történik, minden találat beolvasása után. Ennyi munkát igényel ez az adat, gyorsabb mód nincs.',
  /** Link under the plan insights to the guide on fast queries */
  'vision.explain.insights.guide': 'Nagy teljesítményű GROQ',
  /** Heading of the plan insights in the Explain panel */
  'vision.explain.insights.title': 'Mi tűnik ki',
  /** Shown in the Explain panel while there is a query but an option, the API version, is unfinished */
  'vision.explain.invalid-options':
    'Javítsa ki az API-verziót az Opciókban a lekérdezés magyarázatához.',
  /** Shown in the Explain panel while there is a query but the params are not valid */
  'vision.explain.invalid-params': 'Javítsa ki a Paraméterek hibáit a lekérdezés magyarázatához.',
  /** Button in the Explain panel fetching the query plan */
  'vision.explain.plan': 'Lekérdezési terv megjelenítése',
  /** Shown when the query plan could not be fetched */
  'vision.explain.plan-failed': 'A lekérdezési tervet nem sikerült lekérni: {{message}}',
  /** Heading of the query plan in the Explain panel */
  'vision.explain.plan-title': 'Lekérdezési terv',
  /** Heading of the explanation's list of changes that would make the query faster */
  'vision.explain.suggestions.title': 'Így javíthatja a lekérdezését',
  /** Verdict of an explanation: the query does slow work, but there is no faster way to get its data */
  'vision.explain.verdict.cannot-improve':
    'Ez a lekérdezés némi munkát igényel, de valójában nincs gyorsabb módja ezen adatok lekérésének',
  /** Verdict of an explanation: a change to the query would make it faster */
  'vision.explain.verdict.improvable': 'Ez a lekérdezés lehetne gyorsabb',
  /** Verdict of an explanation: the query runs well as it is */
  'vision.explain.verdict.performant': 'Ez egy jó, gyors lekérdezés',
  /** Toast shown after a code snippet was copied */
  'vision.export-query.copied': 'A kódrészlet a vágólapra másolva',
  /** Label for the button that copies a code snippet */
  'vision.export-query.copy': 'Kódrészlet másolása',
  /** Label for the button that copies every file of a code snippet, each under a comment with its path */
  'vision.export-query.copy-all': 'Összes fájl másolása',
  /** Accessible label and tooltip of the icon button in a file's header that copies that file */
  'vision.export-query.copy-file': 'Fájl másolása',
  /** Explanation at the top of the export query dialog */
  'vision.export-query.description':
    'Futtassa ezt a lekérdezést a studión kívül az alábbi kódrészletek egyikével.',
  /** Note under the curl snippet when the query is sent as a request body rather than in the URL */
  'vision.export-query.post-body-note':
    'A lekérdezés és a paraméterek keresési paraméterként {{size}} karaktert tesznek ki; {{limit}} karaktertől az @sanity/client JSON törzsben küldi őket, nem az URL-ben, ezért a kódrészlet is így tesz.',
  /** Title of the dialog that exports the query as code snippets */
  'vision.export-query.title': 'Lekérdezés exportálása',
  /** Note under a snippet that reads an API token, because its perspective includes drafts or releases */
  'vision.export-query.token-env-note':
    'A(z) {{perspective}} perspective piszkozatokat vagy kiadási verziókat ad vissza, amelyeket csak hitelesített kérés tud olvasni. Állítsa be a SANITY_API_TOKEN változót olvasási jogú tokenre, kizárólag a szerveren.',
  /** Toast shown after the generated code was copied */
  'vision.export-types.copied': 'A kód a vágólapra másolva',
  /** Label for the button that copies the generated code */
  'vision.export-types.copy': 'Kód másolása',
  /** Shown in the types dialog when there is neither a schema evaluation nor a result */
  'vision.export-types.empty':
    'Először futtassa le a lekérdezést, hogy legyen eredmény, amelyből a típusok származtathatók.',
  /** Why the workspace schema could not be used for the types; shown under the result fallback note */
  'vision.export-types.schema-unavailable':
    'A munkaterület sémája nem használható ehhez a lekérdezéshez: {{message}}',
  /** Note shown when the types were derived from the fetched result instead of the schema */
  'vision.export-types.source.result':
    'A lekért eredményből következtetve, mert a lekérdezést nem lehetett kiértékelni a munkaterület sémája alapján.',
  /** Note shown when the types were derived from the workspace schema */
  'vision.export-types.source.schema':
    'A munkaterület sémájából következtetve, ugyanúgy, ahogy a sanity typegen teszi.',
  /** Shown when the schema cannot be evaluated and the shown result belongs to an older query */
  'vision.export-types.stale-result':
    'A megjelenített eredményt másik lekérdezéssel vagy paraméterekkel kérte le. Először futtassa le az aktuális lekérdezést, hogy legyen eredmény, amelyből a típusok származtathatók.',
  /** Title of the dialog exporting TypeScript types for the result */
  'vision.export-types.title-typescript': 'TypeScript exportálása',
  /** Title of the dialog exporting a Zod schema for the result */
  'vision.export-types.title-zod': 'Zod exportálása',
  /** Button of a library function the query does not declare, which declares it at the top */
  'vision.functions.add': 'Hozzáadás a lekérdezéshez',
  /** Shown on a library function the query declares the same way */
  'vision.functions.declared': 'Ebben a lekérdezésben',
  /** Lint action on a call of a library function the query does not declare */
  'vision.functions.editor.add-from-library': 'Deklarálás',
  /** Note in a function's hover documentation: the API version it needs */
  'vision.functions.editor.api-version': '{{version}} vagy újabb API-verzió szükséges',
  /** Detail of a completion for a custom function the query declares */
  'vision.functions.editor.completion-declared': 'ebben a lekérdezésben',
  /** Detail of a completion for a library function, which declares it too */
  'vision.functions.editor.completion-library': 'a könyvtárából',
  /** Note in the hover documentation of a custom function the query declares */
  'vision.functions.editor.declared-on': 'Egyéni függvény, deklarálva a(z) {{line}}. sorban',
  /** Note in the hover documentation of the functions that only work in delta mode */
  'vision.functions.editor.delta-only':
    'Csak delta módban működik, ahol a webhookok és a Sanity Functions futtatják a szűrőiket',
  /** Button over a selected projection in the query editor, turning it into a custom function */
  'vision.functions.editor.extract': 'Kinyerés függvénybe',
  /** Note in the hover documentation of a library function the query does not declare */
  'vision.functions.editor.in-library':
    'A függvénykönyvtárában van, ebben a lekérdezésben nincs deklarálva',
  /** Link at the end of a built-in function's hover documentation */
  'vision.functions.editor.reference': 'GROQ-függvények referenciája',
  /** Explanation under the library heading in the Functions panel */
  'vision.functions.library.description':
    'Ebben a böngészőben tárolva, a projekt minden datasetjéhez. Az automatikus kiegészítés felkínálja ezeket a függvényeket, a lint pedig felajánlja a lekérdezés által hívott függvény deklarálását.',
  /** Shown in the Functions panel while the library is empty */
  'vision.functions.library.empty':
    'Mentsen el egy, a lekérdezésben deklarált függvényt, hogy más lekérdezésekben is használhassa.',
  /** Heading of the functions library in the Functions panel */
  'vision.functions.library.title': 'Könyvtár',
  /** Shown in the Functions panel while the query declares no custom functions */
  'vision.functions.query.empty':
    'Deklaráljon egyéni függvényeket a lekérdezés elején, vagy helyezze a kurzort egy projekcióba, például author->{name}, és nyomja meg a szerkesztő feletti kinyerés gombot ({{shortcut}}).',
  /** Heading of the functions the query declares in the Functions panel */
  'vision.functions.query.title': 'Ebben a lekérdezésben',
  /** Removes a function from the library */
  'vision.functions.remove': 'Eltávolítás a könyvtárból',
  /** Button of a library function the query declares differently, which puts the library's version in */
  'vision.functions.replace': 'Csere a lekérdezésben',
  /** Accessible name of a declared function in the Functions panel, which selects it in the editor */
  'vision.functions.reveal': '{{name}} megjelenítése a szerkesztőben',
  /** Button of a function the query declares that is not in the library yet */
  'vision.functions.save': 'Mentés a könyvtárba',
  /** Shown on a function the query declares the way the library has it */
  'vision.functions.saved': 'Mentve',
  /** Button of a function the query declares differently from the library's version */
  'vision.functions.update': 'Könyvtár frissítése',
  /** Button over the query editor that opens the bar writing a query from a description */
  'vision.generate.button': 'Generálás',
  /** Closes the generate query bar */
  'vision.generate.close': 'Bezárás',
  /** Explanation under the generate query field */
  'vision.generate.description':
    'A Sanity Agent Actions megírja a GROQ-lekérdezést a leírásod és a dokumentumtípusok alapján, a Content Lake pedig minden próbálkozást ellenőriz; minden próbálkozás egy AI-kreditet használ fel. Lecseréli és futtatja az ehhez a laphoz tartozó lekérdezést; a szerkesztőben a visszavonással visszakapod az előző lekérdezést.',
  /** Shown when no query could be generated, above the reason */
  'vision.generate.failed': 'A lekérdezést nem sikerült létrehozni',
  /** Accessible label of the description field in the generate query bar */
  'vision.generate.label': 'Mit kérdezzen le a lekérdezés?',
  /** Opens the last rejected attempt, without running it, to fix it by hand */
  'vision.generate.open-anyway': 'Az utolsó próbálkozás megnyitása',
  /** Placeholder of the description field in the generate query bar */
  'vision.generate.placeholder':
    'A 10 legutóbbi szerző, vezetéknév, majd keresztnév szerint rendezve',
  /** Shown while the first attempt at a query is written */
  'vision.generate.progress': 'A lekérdezés írása…',
  /** Shown while a rejected attempt is retried */
  'vision.generate.progress-retry':
    'A lekérdezés javítása ({{attempt}}. próbálkozás, összesen {{max}})…',
  /** Button generating the query */
  'vision.generate.submit': 'Generálás',
  /** Link at the bottom of a help popover, to the docs page about what it explains */
  'vision.help.read-docs': 'Dokumentáció megnyitása',
  /** Heading of the explanation summary an AI improvement of the query followed, in the history */
  'vision.history.ai.explanation': 'Magyarázat',
  /** In a history entry, what the AI was asked when it fitted the query to the document list */
  'vision.history.ai.fit-document-list':
    'Kérés a lekérdezés módosítására, hogy a Dokumentumok nézet ki tudja listázni az eredményét',
  /** Heading of the lint findings Fix with AI was asked to fix, in the history */
  'vision.history.ai.lint-findings': 'Lint-megállapítások',
  /** Where a lint finding Fix with AI was asked to fix is, in the history */
  'vision.history.ai.lint-location': '{{line}}. sor, {{column}}. oszlop',
  /** Heading of the description the user wrote for Generate query or Edit with AI, in the history */
  'vision.history.ai.prompt': 'Prompt',
  /** Heading of the explanation's suggestions an AI improvement made, in the history */
  'vision.history.ai.suggestions': 'Javaslatok',
  /** Badge on a history entry the API CDN answered */
  'vision.history.cdn': 'API CDN',
  /** Badge on a history entry the API CDN answered from its cache */
  'vision.history.cdn-cache-hit': 'CDN gyorsítótár-találat',
  /** A history entry whose result differs from the previous result, which is no longer kept */
  'vision.history.changed': 'Módosult',
  /**
   * Toggle on a history entry that shows how its request and result differ from the previous
   * successful fetch
   */
  'vision.history.changes': 'Változások',
  /** Shown instead of the changes when they could not be loaded or rendered */
  'vision.history.changes-failed': 'A változásokat nem sikerült megjeleníteni.',
  /** Button retrying to show the changes of a history entry */
  'vision.history.changes-retry': 'Újra',
  /** Above the changes of a history entry: the fetch they are compared with */
  'vision.history.compared-with': 'Összehasonlítva a(z) {{time}} időpontú lekéréssel',
  /**
   * Label of the diff of the GROQ query in the changes of a history entry an AI action wrote: the
   * query the action started from, and the one it wrote
   */
  'vision.history.diff.ai-query': 'Lekérdezés az AI előtt és után',
  /** Label of the diff of the GROQ params in a history entry's changes */
  'vision.history.diff.params': 'Paraméterek',
  /** Label of the diff of the GROQ query in a history entry's changes */
  'vision.history.diff.query': 'Lekérdezés',
  /** Instead of the query diff, when the two queries only differ in whitespace and line breaks */
  'vision.history.diff.query-formatting-only': 'Csak a formázás változott',
  /** Label of the diff of the query result in a history entry's changes */
  'vision.history.diff.result': 'Eredmény',
  /**
   * Label of the diff of the request URL in a history entry's changes: the API host, version and
   * dataset, and options such as the perspective
   */
  'vision.history.diff.url': 'Kérés URL-je',
  /** Empty state of the history panel */
  'vision.history.empty': 'Még nincs lekérés',
  /** Status label for a failed fetch in the history */
  'vision.history.failed': 'Sikertelen',
  /** Button putting the hidden fields back into the diff out of a history entry's changes */
  'vision.history.hide-hidden': 'Elrejtésük',
  /** Next to a history entry's changes: the fields the diff leaves out */
  'vision.history.hiding': 'Elrejtve: {{fields}}',
  /** A history entry whose result only differs from the previous one in hidden fields */
  'vision.history.only-hidden-changed': 'Csak rejtett mezők változtak',
  /** History reason: Edit with AI changed the tab's query as the user described, and ran it */
  'vision.history.reason.ai.edit': 'Szerkesztve AI-jal',
  /** History reason: AI rewrote the query so its result lists documents, and ran it */
  'vision.history.reason.ai.fit-document-list': 'Dokumentumlistához frissítve AI-jal',
  /** History reason: Fix with AI in the Lint panel fixed the query's lint findings, and ran it */
  'vision.history.reason.ai.fix-lint': 'Lint-problémák javítva AI-jal',
  /** History reason: Generate query wrote a query from the user's description, and ran it */
  'vision.history.reason.ai.generate': 'Generálva AI-jal',
  /** History reason: Improve query made the explanation's suggestions to the query, and ran it */
  'vision.history.reason.ai.improve': 'Javítva AI-jal a magyarázat alapján',
  /** History reason: a tab opened with a generated query fetched it */
  'vision.history.reason.generated': 'Generált lekérdezés',
  /** History reason: a link to the tool named a query URL, which opened in a tab and ran */
  'vision.history.reason.link': 'Megnyitott hivatkozás',
  /** History reason: a live event matched the query's sync tags */
  'vision.history.reason.live': 'Élő frissítés',
  /** History reason: the live connection asked every client to refetch */
  'vision.history.reason.live-restart': 'Élő kapcsolat újraindítva',
  /** History reason: a saved query was loaded into a tab that refetches automatically */
  'vision.history.reason.load': 'Lekérdezés betöltve',
  /** History reason: the fetch button was pressed */
  'vision.history.reason.manual': 'Lekérés gomb',
  /** History reason: dataset, API version or perspective changed while refetching automatically */
  'vision.history.reason.options': 'Beállítások megváltoztak',
  /** History reason: a query URL was pasted into the tab, which runs it */
  'vision.history.reason.paste': 'Beillesztett URL',
  /** History reason: a tab that refetches automatically was opened again, or the studio reloaded */
  'vision.history.reason.resume': 'Automatikus újralekérés folytatva',
  /** History reason: the keyboard shortcut was used */
  'vision.history.reason.shortcut': 'Billentyűparancs',
  /** A history entry whose result is the same as the previous result, for a changed request */
  'vision.history.same-result': 'Azonos eredmény',
  /** Button showing the hidden fields in a history entry's changes */
  'vision.history.show-hidden': 'Megjelenítés',
  /** Next to a history entry's changes while the hidden fields are shown */
  'vision.history.showing-hidden': 'Megjelenített mezők: {{fields}}, alapértelmezetten rejtve',
  /** A history entry whose result, or the previous one, is too large to compare */
  'vision.history.too-large': 'Túl nagy az összehasonlításhoz',
  /** A history entry whose result is the same as the previous result */
  'vision.history.unchanged': 'Nincs változás',
  /** Shown in the Lint panel while the query has no lint findings */
  'vision.lint.empty':
    'Nincs lint-találat. A GROQ linter által a lekérdezésben talált problémák gépelés közben itt jelennek meg; válasszon egyet, hogy kijelölje a szerkesztőben.',
  /** Button in the Lint panel that fixes the listed problems with Agent Actions */
  'vision.lint.fix': 'Javítás MI-vel',
  /** Shown when the lint problems could not be fixed, above the reason */
  'vision.lint.fix.failed': 'A problémákat nem sikerült kijavítani',
  /** Opens the last rejected fix, without running it, to finish by hand */
  'vision.lint.fix.open-anyway': 'Az utolsó kísérlet megnyitása',
  /** Shown while the fixed query is written */
  'vision.lint.fix.progress': 'A lekérdezés javítása…',
  /** Button in the Lint panel when every listed problem has a suggestion, which it writes in place without Agent Actions */
  'vision.lint.fix.suggestions': 'Javaslatok alkalmazása',
  /** Where a lint finding sits in the query, shown under its message */
  'vision.lint.position': '{{line}}. sor, {{column}}. oszlop',
  /** Where a lint finding caused by a param's value is: the param, and the item in it (`type`, `types[1]`) */
  'vision.lint.position-param': 'Paraméterek · {{param}}',
  /** Severity badge of a lint finding */
  'vision.lint.severity.error': 'Hiba',
  /** Severity badge of a lint finding */
  'vision.lint.severity.hint': 'Tipp',
  /** Severity badge of a lint finding */
  'vision.lint.severity.info': 'Információ',
  /** Severity badge of a lint finding */
  'vision.lint.severity.warning': 'Figyelmeztetés',
  /** Lint action writing the type, field or operator a schema finding suggests */
  'vision.lint.use-suggestion': '{{suggestion}} használata',
  /** Button in the request column's action bar that refetches automatically */
  'vision.live.button': 'Élő lekérés',
  /** Tooltip of the Live button while automatic refetching is off */
  'vision.live.button.start': 'Lekérés újra, amikor az eredményben lévő dokumentumok változnak',
  /** Tooltip of the Stop live button, while the tab refetches automatically */
  'vision.live.button.stop':
    'A lekérés leállítása, amikor az eredményben lévő dokumentumok változnak. A lekérés továbbra is kérésre működik azokhoz az eredményekhez, amelyeket nem érint dokumentumváltozás, például now()',
  /** Error shown when the live connection breaks */
  'vision.live.error': 'Az élő frissítések kapcsolata megszakadt: {{message}}',
  /** The Live fetch button while the tab refetches automatically, stopping it */
  'vision.live.stop': 'Élő leállítása',
  /** Button in the Mutate panel adding a mutation to the list */
  'vision.mutate.add': 'Mutáció hozzáadása',
  /** Adds a mutation creating a document, with the type of the result's first document */
  'vision.mutate.add.create': 'Dokumentum létrehozása',
  /** Adds a mutation deleting a document, its ID to fill in */
  'vision.mutate.add.delete': 'Dokumentum törlése',
  /** Adds a mutation deleting the documents of the shown result */
  'vision.mutate.add.delete-result': 'Az eredményben szereplő dokumentumok törlése',
  /** Adds a mutation patching a document, its ID to fill in */
  'vision.mutate.add.patch': 'Dokumentum módosítása (patch)',
  /** Adds a mutation patching the documents of the shown result */
  'vision.mutate.add.patch-result': 'Az eredményben szereplő dokumentumok módosítása (patch)',
  /** Shown once the mutations were applied */
  'vision.mutate.applied':
    'Alkalmazva a következő datasetre: {{dataset}}, tranzakció: {{transactionId}}. Módosított dokumentumok: {{count}}.',
  /** Button applying the mutations a dry run showed */
  'vision.mutate.apply': 'Alkalmazás ide: {{dataset}}',
  /** Heading of the error shown when applying the mutations failed */
  'vision.mutate.apply-failed': 'A mutációk alkalmazása nem sikerült',
  /** Next to Apply while the mutations as they are have had no dry run */
  'vision.mutate.apply-needs-preview':
    'Az alkalmazás azt küldi el, amit a próbafuttatás mutatott: előbb futtass egyet.',
  /** Option giving array items without a _key one */
  'vision.mutate.auto-keys': '_key hozzáadása a _key nélküli tömbelemekhez',
  /** Under the option giving array items a _key */
  'vision.mutate.auto-keys.description':
    'A studiónak minden tömbelemhez szüksége van rá a szerkesztéshez.',
  /** Button showing a document's changes in the dry run */
  'vision.mutate.changes': 'Módosítások',
  /** Shown instead of a document's changes when they could not be loaded or rendered */
  'vision.mutate.changes-failed': 'A módosításokat nem sikerült megjeleníteni.',
  /** Button retrying to show a document's changes */
  'vision.mutate.changes-retry': 'Újra',
  /** What the Mutate panel does */
  'vision.mutate.description':
    'Írd meg a mutációkat úgy, ahogy a Mutations API fogadja őket, listában: create, createOrReplace, createIfNotExists, delete és patch, azonosító vagy GROQ-lekérdezés alapján. A próbafuttatás megmutatja, mit tennének az egyes dokumentumokkal, anélkül, hogy bármit módosítana; az Alkalmazás ezután egyetlen tranzakcióban írja őket a datasetbe, a te fiókoddal.',
  /** What the API says went wrong with one of the mutations */
  'vision.mutate.failure-item': '{{index}}. mutáció: {{message}}',
  /** Tooltip and accessible label of the button opening the generate mutations field */
  'vision.mutate.generate.button': 'Mutációk generálása',
  /** Explanation under the generate mutations field */
  'vision.mutate.generate.description':
    'A Sanity Agent Actions a leírásod, az eredményben szereplő dokumentumok és azok típusai alapján írja meg a mutációkat, és egy próbafuttatás ellenőrzi az egyes kísérleteket; minden kísérlet egy AI-kreditet használ. Lecserélik az itteni mutációkat, a visszavonás pedig visszahozza ezeket; semmi sem íródik ki, amíg nem alkalmazod őket.',
  /** Shown when no mutations could be generated, above the reason */
  'vision.mutate.generate.failed': 'A mutációkat nem sikerült előállítani',
  /** Accessible label of the description field in the generate mutations bar */
  'vision.mutate.generate.label': 'Mit tegyenek a mutációk?',
  /** Placeholder of the description field in the generate mutations bar */
  'vision.mutate.generate.placeholder':
    'Az eredményben szereplő dokumentumok címének módosítása foobar-ra',
  /** Shown while the first attempt at the mutations is written */
  'vision.mutate.generate.progress': 'A mutációk írása…',
  /** Shown while an attempt the dry run turned down is retried */
  'vision.mutate.generate.progress-retry':
    'A mutációk javítása ({{attempt}}. kísérlet, összesen {{max}})…',
  /** Under the dry run: the fields the diffs leave out */
  'vision.mutate.hiding': 'A módosítások nem tartalmazzák ezeket: {{fields}}, ahogy a History sem.',
  /** Shown when the mutations are not valid JSON */
  'vision.mutate.invalid-json': 'A mutációk nem érvényes JSON-t alkotnak: {{message}}',
  /** Shown when a mutation does not name exactly one thing to do */
  'vision.mutate.invalid-mutation':
    'A(z) {{index}}. mutációban pontosan egynek kell szerepelnie a következők közül: create, createOrReplace, createIfNotExists, delete vagy patch.',
  /** Label of the mutations editor */
  'vision.mutate.mutations': 'Mutációk',
  /** The dry run touched no documents */
  'vision.mutate.no-documents': 'A mutációk egy dokumentumot sem érintenek.',
  /** Shown when the JSON is not a list of mutations */
  'vision.mutate.not-a-list':
    'Írjon egy mutációlistát, egyetlen mutációt, vagy egy mutációlistát tartalmazó kérés törzset.',
  /** Under the dry run when it touched more documents than it compares */
  'vision.mutate.not-shown':
    'További érintett dokumentumok, amelyek itt nincsenek összehasonlítva: {{count}}',
  /** A document the mutations create */
  'vision.mutate.operation.create': 'Létrehozás',
  /** A document the mutations delete */
  'vision.mutate.operation.delete': 'Törlés',
  /** A document the mutations touch without changing its content */
  'vision.mutate.operation.none': 'Nincs változás',
  /** A document the mutations change */
  'vision.mutate.operation.update': 'Frissítés',
  /** Button running the mutations as a dry run */
  'vision.mutate.preview': 'Próbafuttatás',
  /** Heading of the error shown when the dry run failed */
  'vision.mutate.preview-failed': 'A próbafuttatás sikertelen volt',
  /** Heading of the dry run's outcome */
  'vision.mutate.preview-heading': 'Próbafuttatás',
  /** Shown over a dry run made for other mutations, another dataset or other options */
  'vision.mutate.stale':
    'A mutációk, a dataset vagy a beállítások megváltoztak a próbafuttatás után. Futtassa újra az alkalmazásukhoz.',
  /** How many documents the dry run changes and leaves as they are */
  'vision.mutate.summary': 'Módosult: {{changed}} · Változatlan: {{unchanged}}',
  /** In the Response panel: whether a cache answered the query */
  'vision.network.cache': 'Gyorsítótár',
  /** The API CDN answered from its cache */
  'vision.network.cache.hit': 'Találat',
  /** Under the details of a CDN cache hit */
  'vision.network.cache.hit-explained':
    'A CDN egy általa gyorsítótárazott válasszal felelt, az Önhöz közeli helyről; a lekérdezés nem jutott el az API-ig.',
  /** The API CDN answered with a response this session had not seen */
  'vision.network.cache.miss': 'Nem találat, amennyire ez a munkamenet meg tudja állapítani',
  /** The API answered, which caches nothing */
  'vision.network.cache.none': 'Nincs, az API minden kérésre friss tartalommal válaszol',
  /** In the Response panel: the round trip, from sending the query to the end of the response */
  'vision.network.end-to-end-time': 'Teljes átfutási idő',
  /** In the Response panel: the endpoint that answered */
  'vision.network.endpoint': 'Válaszolt',
  /** The live API answered */
  'vision.network.endpoint.api': 'API',
  /** The API CDN answered */
  'vision.network.endpoint.cdn': 'API CDN',
  /** In the Response panel: the time the query took on the server */
  'vision.network.execution-time': 'Végrehajtási idő',
  /** In the Response panel: the HTTP method the query was sent with */
  'vision.network.method': 'Metódus',
  /** The query and its params went in the URL */
  'vision.network.method.get': 'GET, a lekérdezéssel és a paraméterekkel az URL-ben',
  /** The query and its params went in the request body */
  'vision.network.method.post': 'POST, a lekérdezéssel és a paraméterekkel JSON törzsben',
  /** Under the method of a POST request: why the query was not sent in the URL */
  'vision.network.method.post-explained':
    'A lekérdezés és a paraméterek keresési paraméterként {{size}} karaktert tesznek ki; {{limit}} karaktertől a @sanity/client JSON törzsben küldi őket, mivel az API korlátozza az URL hosszát. A beállítások az URL-ben maradnak.',
  /** In the Response panel: the region the query ran in */
  'vision.network.region': 'A lekérdezés futásának helye',
  /** The response did not say where the query ran */
  'vision.network.region.unknown': 'Nincs megadva',
  /**
   * In the Response panel: the round trip and the time on the server
   * @deprecated no longer in use
   */
  'vision.network.timing': 'Idő',
  /** In the Response panel: the trace of the request, for Sanity support */
  'vision.network.trace': 'Trace ID',
  /** Tooltip next to the endpoint in the Response panel while queries go to the API */
  'vision.network.use-cdn-hint':
    'Kapcsolja be az „Use the API CDN” opciót az Opciókban, hogy a lekérdezések a CDN-en keresztül menjenek.',
  /** Names the info button that shows how to send queries through the API CDN */
  'vision.network.use-cdn-hint.label': 'Az API CDN-ről',
  /** Label of the browser's marker on the Response panel's globe, placed from its time zone */
  'vision.network.you': 'Ön',
  /** Heading of the API version list's dated versions, below its Today option */
  'vision.options.api-version.dated': 'Dátumozott verziók',
  /** Under vX in the API version list */
  'vision.options.api-version.experimental': 'Kísérleti',
  /** Under v1 in the API version list */
  'vision.options.api-version.legacy': 'Régi, nem ajánlott',
  /** Under the first option of the API version list, which is today's date */
  'vision.options.api-version.today': 'Ma',
  /** Under the API version content variants need, in the API version list */
  'vision.options.api-version.variants': 'A variánsokhoz szükséges',
  /** The first and default option of the dataset, perspective and variant menus, which follows the workspace and navbar */
  'vision.options.auto': 'Automatikus',
  /** What a picker's button shows while Auto is selected; the name is what Auto resolves to */
  'vision.options.auto.button': 'Automatikus ({{name}})',
  /** Label of the Options field that holds the API CDN switch */
  'vision.options.caching-label': 'Gyorsítótárazás',
  /** Under the dataset menu's Auto option: the workspace's dataset, which it follows */
  'vision.options.dataset.auto.subtitle': 'Workspace dataset: {{dataset}}',
  /** Shown in the dataset menu when the search matches no dataset */
  'vision.options.dataset.no-matches': 'Nincs egyező dataset',
  /** Heading of the dataset menu's datasets no workspace of this project uses */
  'vision.options.dataset.other-datasets': 'Egyéb datasetek',
  /** Placeholder of the search field at the top of the dataset menu */
  'vision.options.dataset.search-placeholder': 'Datasetek keresése',
  /** Heading of the dataset menu's datasets the other workspaces of this project use */
  'vision.options.dataset.workspace-datasets': 'Workspace datasetek',
  /** Label for the "Include content source map" switch */
  'vision.options.include-source-map': 'Content source map belefoglalása',
  /** Description for the "Include content source map" switch, in its info tooltip */
  'vision.options.include-source-map.description':
    'Hozzáadja a resultSourceMap mezőt a válaszhoz, amely a Content Source Map lapon jelenik meg.',
  /** Under the perspective menu's Auto option; the name is the navbar's perspective */
  'vision.options.perspective.auto.subtitle': 'A studiót követi: {{name}}',
  /** Under the perspective menu's API default option while the API version does not parse */
  'vision.options.perspective.default.subtitle': 'Az API-verzió alapértelmezése szerint',
  /**
   * Under the perspective menu's API default option: the perspective the API applies to a query
   * without one, for the selected API version
   */
  'vision.options.perspective.default.subtitle-for-version':
    'Alapértelmezés: {{perspective}} a(z) {{apiVersion}} API-verzióban',
  /** Names the help button beside the perspective menu, which explains perspectives */
  'vision.options.perspective.help': 'A perspective-ekről',
  /** Heading of the perspective menu's group of perspectives only Vision offers */
  'vision.options.perspective.more': 'További perspective-ek',
  /** Shown in the perspective menu when the search matches no perspective */
  'vision.options.perspective.no-matches': 'Nincs egyező perspective',
  /**
   * Notice in Options while the API version is too old for any perspective, so queries go out
   * without one. The perspective is named as the perspective select names it; the required
   * version is the first one that takes perspectives.
   */
  'vision.options.perspective.not-sent':
    'A(z) {{perspective}} perspective nem kerül elküldésre: a(z) {{apiVersion}} API-verzió nem támogatja a perspective-eket, ezért a lekérdezések anélkül futnak. Az alkalmazásához használja a(z) {{requiredApiVersion}} vagy újabb verziót.',
  /**
   * Notice in Options while the API version is too old for release perspectives (a pinned
   * release, scheduled drafts), so queries go out without a perspective. The required version is
   * the first one that takes releases in a perspective.
   */
  'vision.options.perspective.not-sent-release':
    'A(z) {{perspective}} perspective nem kerül elküldésre: a(z) {{apiVersion}} API-verzió nem támogatja a release perspective-eket, ezért a lekérdezések anélkül futnak. Az alkalmazásához használja a(z) {{requiredApiVersion}} vagy újabb verziót.',
  /** Under the perspective menu's raw option */
  'vision.options.perspective.raw.subtitle':
    'Minden dokumentum tárolt állapotában, a piszkozatokkal és verziókkal együtt',
  /** Placeholder of the search field at the top of the perspective menu */
  'vision.options.perspective.search-placeholder': 'Perspective-ek keresése',
  /** Label of the switch that sends queries to the API CDN */
  'vision.options.use-cdn': 'API CDN használata',
  /** Note in the API CDN switch's info tooltip while the studio signs in with a cookie */
  'vision.options.use-cdn.anonymous':
    'Ez a studio sütivel jelentkeztet be, amelyet az API CDN soha nem kap meg: úgy válaszol, mint egy névtelen látogatónak, vagyis azzal, amit egy nyilvános dataset megjelenít.',
  /**
   * Why the API CDN is asked for but not used: the perspective is the one the perspective
   * select shows, such as "Global (drafts)"
   */
  'vision.options.use-cdn.blocked':
    'Az API CDN nem szolgál ki piszkozatokat vagy release-eket, ezért a(z) {{perspective}} perspective-vel a lekérdezések az API-hoz mennek. Published vagy raw esetén a CDN-t használják.',
  /** Heading of the notice shown while the perspective keeps queries off the API CDN */
  'vision.options.use-cdn.blocked.title': 'A lekérdezések az API-hoz mennek, nem a CDN-hez',
  /** Description of the API CDN switch, in its info tooltip */
  'vision.options.use-cdn.description':
    'A lekérdezést az API CDN-nek küldi, mint a useCdn: true a @sanity/client-ben, a published és raw perspective-ekkel: a piszkozatok és release-ek mindig az API-hoz mennek. A válaszok akár egy percig gyorsítótárazva maradnak; a Response panel jelzi, ha a válasz a gyorsítótárból érkezett.',
  /** The short line under the API CDN switch; the rest is in its tooltip */
  'vision.options.use-cdn.summary': 'Gyorsítótárazott válaszok published és raw esetén',
  /** Button in the API CDN notice switching the tab to the published perspective */
  'vision.options.use-cdn.use-published': 'A published perspective használata',
  /** Label of the variant field */
  'vision.options.variant-label': 'Variáns',
  /** Under the variant menu's Auto option; the name is the navbar's variant */
  'vision.options.variant.auto.subtitle': 'A studiót követi: {{name}}',
  /** Under the variant menu's Auto option while the navbar has no variant selected */
  'vision.options.variant.auto.subtitle-none':
    'A studiót követi, amelyben nincs kiválasztva variáns',
  /** Variant option sending no variant */
  'vision.options.variant.none': 'Nincs',
  /** Under the variant menu's None option */
  'vision.options.variant.none.subtitle': 'Lekérdezések variáns nélkül',
  /**
   * Accessible name of the chip in the request column's action bar while the tab queries another
   * dataset than the workspace; the chip shows a database icon and the dataset name
   */
  'vision.overrides.dataset.button': 'Dataset: {{dataset}}',
  /** Tooltip of the dataset override chip */
  'vision.overrides.dataset.tooltip':
    'A(z) {{dataset}} dataset eltér a workspace {{workspaceDataset}} datasetjétől. Válassza ki a módosításhoz az Options részben.',
  /**
   * Accessible name of the chip in the request column's action bar while the tab's perspective
   * differs from the navbar's; the chip shows the perspective menu's icon and the perspective name
   */
  'vision.overrides.perspective.button': 'Perspective: {{perspective}}',
  /** Tooltip of the perspective override chip; both names as the perspective select shows them */
  'vision.overrides.perspective.tooltip':
    'A(z) {{perspective}} perspective eltér a globális {{globalPerspective}} perspective-től. Válassza ki a módosításhoz az Options részben.',
  /** Chip in the request column's action bar while the tab sends no variant but the navbar has one */
  'vision.overrides.variant.button': 'Nincs variáns',
  /** Tooltip of the variant override chip */
  'vision.overrides.variant.tooltip':
    'A lekérdezések nem küldenek variánst, ami eltér a globális {{variant}} variánstól. Válassza ki a módosításhoz az Options részben.',
  /** Accessible label for collapsing a bottom panel */
  'vision.panel.collapse': 'Panel összecsukása',
  /** Label of the Delta tab in the response panel, which tests the query in delta mode */
  'vision.panel.delta': 'Delta',
  /** Accessible label for expanding a bottom panel */
  'vision.panel.expand': 'Panel kibontása',
  /** Label of the "Explain" tab in the response panel: the query plan and an explanation */
  'vision.panel.explain': 'Magyarázat',
  /** Label of the Functions tab in the request panel */
  'vision.panel.functions': 'Függvények',
  /** Label of the "History" tab in the response panel */
  'vision.panel.history': 'Előzmények',
  /** Label of the "Lint" tab in the request panel, listing the query's lint findings */
  'vision.panel.lint': 'Lint',
  /** Label of the Lint tab when the query has findings. `count` is how many */
  'vision.panel.lint-count': 'Lint ({{count}})',
  /** Label of the Mutate tab in the response panel, which runs and applies mutations */
  'vision.panel.mutate': 'Mutate',
  /** Label of the "Options" panel in the request column */
  'vision.panel.options': 'Beállítások',
  /** Label of the "Response" tab in the response panel */
  'vision.panel.response': 'Válasz',
  /** Label of the "Content Source Map" tab in the response panel */
  'vision.panel.source-map': 'Content Source Map',
  /** Button adding an item to a list param in the params form */
  'vision.params-form.add-item': 'Elem hozzáadása',
  /** Placeholder of a params form field that takes any JSON value */
  'vision.params-form.any-placeholder':
    'Bármilyen JSON-érték; más szöveg karakterláncként lesz elküldve',
  /** Accessible label of the button setting a param the query treats as optional to null */
  'vision.params-form.clear': '${{name}} beállítása null értékre',
  /** Accessible label of the info icon showing a params form field's type and usages */
  'vision.params-form.details': 'Névjegy: ${{name}}',
  /** Shown in the params form when the query uses no params */
  'vision.params-form.empty':
    'A lekérdezés nem használ paramétereket. Minden benne szereplő $név kap itt egy mezőt.',
  /** Shown in the params form while the params JSON cannot be parsed */
  'vision.params-form.invalid-json':
    'A paraméterek nem érvényes JSON-t alkotnak. Javítsa őket a JSON nézetben, hogy itt szerkeszthesse őket.',
  /** A boolean param's value is not true or false; it is sent anyway */
  'vision.params-form.invalid.boolean': 'Nem true vagy false; elküldve mint {{value}}',
  /** A document type param's value is not a document type of the workspace; it is sent anyway */
  'vision.params-form.invalid.document-type':
    'Nem dokumentumtípus ebben a munkaterületben; mindenképp elküldve',
  /** A whole number param (a slice bound, a count, a field of whole numbers) holds a fraction */
  'vision.params-form.invalid.integer': 'Nem egész szám; mindenképp elküldve',
  /** A list param's value is not a list; it is sent anyway */
  'vision.params-form.invalid.list': 'Nem lista; elküldve mint {{value}}',
  /** A number param's value is above the largest value the query or the schema takes */
  'vision.params-form.invalid.max': 'Nagyobb, mint {{max}}; mindenképp elküldve',
  /** A number param's value is below the smallest value the query or the schema takes */
  'vision.params-form.invalid.min': 'Kisebb, mint {{min}}; mindenképp elküldve',
  /** A number param's value is not a number; it is sent anyway */
  'vision.params-form.invalid.number': 'Nem szám; szövegként elküldve',
  /** A param's value is not one of the values the schema allows; it is sent anyway */
  'vision.params-form.invalid.option': 'Nem egyike az ismert értékeknek; mindenképp elküldve',
  /** A text param's value is not text; it is sent anyway */
  'vision.params-form.invalid.string': 'Nem szöveg; elküldve mint {{value}}',
  /** Accessible label of an item input of a list param in the params form */
  'vision.params-form.item-label': '${{name}}, {{index}}. elem',
  /** Placeholder of an item input of a list param in the params form */
  'vision.params-form.item-placeholder': 'Elem',
  /**
   * Shown under a list param in the Form view when it has more items than the form renders.
   * Switch to the JSON view to edit the rest.
   */
  'vision.params-form.list-truncated':
    'Az első {{shown}} elem látható (összesen: {{count}}). A többi szerkesztéséhez váltson JSON nézetre.',
  /** Shown in the params form when the workspace schema could not be read */
  'vision.params-form.no-schema':
    'A típusok kizárólag a lekérdezésből származnak: a munkaterület sémáját nem sikerült beolvasni.',
  /** Shown in the params form while the params JSON is valid but not an object, such as a list; fields would replace it */
  'vision.params-form.not-an-object':
    'A paraméterek nem JSON-objektumot alkotnak, ezért {} formában kerülnek elküldésre. Módosítsa őket objektummá a JSON nézetben, hogy itt szerkeszthesse őket.',
  /** Placeholder of a params form field without a value, and the state of an unset boolean */
  'vision.params-form.not-set': 'Nincs beállítva',
  /** Placeholder of a params form field whose param is null; typing sends text instead */
  'vision.params-form.null': 'null',
  /** Accessible label of the preview of an object param, which opens a dialog to edit its keys */
  'vision.params-form.object.edit': '{{name}} szerkesztése',
  /** In the dialog of an object param whose keys are neither read by the query nor set */
  'vision.params-form.object.empty':
    'A lekérdezés nem olvas be kulcsot ebből a paraméterből. A kulcsok hozzáadásához használja a paraméterek JSON-ját.',
  /** Button removing a param the query does not use from the params */
  'vision.params-form.remove': 'Eltávolítás',
  /** Button removing every param the query does not use from the params */
  'vision.params-form.remove-all': 'Összes eltávolítása',
  /** Accessible label of the button removing an item from a list param */
  'vision.params-form.remove-item': 'Elem eltávolítása',
  /** Tooltip of the alert icon of a params form field whose param has no value */
  'vision.params-form.required': 'A lekérdezés addig hibás, amíg ennek a paraméternek nincs értéke',
  /** Shown in the params form when the query does not parse */
  'vision.params-form.syntax-error':
    'A lekérdezés nem értelmezhető, ezért a paraméterei típusok nélkül jelennek meg.',
  /** In the details tooltip of a params form field: the type of value the query expects */
  'vision.params-form.type-detail': 'típus: {{type}}',
  /** Type hint of a params form field: any JSON value */
  'vision.params-form.type.any': 'bármely JSON-érték',
  /** Type hint of a params form field: true or false */
  'vision.params-form.type.boolean': 'igaz vagy hamis',
  /** Type hint of a params form field: an ISO 8601 date and time */
  'vision.params-form.type.datetime': 'dátum és idő (ISO 8601)',
  /** Type hint of a params form field: a document ID */
  'vision.params-form.type.document-id': 'dokumentumazonosító',
  /** Type hint of a params form field: one of the workspace's document types */
  'vision.params-form.type.document-type': 'dokumentumtípus',
  /** Type hint of a params form field: a whole number */
  'vision.params-form.type.integer': 'egész szám',
  /** Type hint of a params form field: a list of values */
  'vision.params-form.type.list': 'lista, minden elem: {{type}}',
  /** Type hint of a params form field: a number with a largest value */
  'vision.params-form.type.max': '{{type}}, legfeljebb {{max}}',
  /** Type hint of a params form field: a number with a smallest value */
  'vision.params-form.type.min': '{{type}}, legalább {{min}}',
  /** Type hint of a params form field: a number */
  'vision.params-form.type.number': 'szám',
  /** Type hint of a params form field: an object whose keys the query reads */
  'vision.params-form.type.object': 'objektum',
  /** Type hint of a params form field: one of the values the schema allows */
  'vision.params-form.type.options': '{{type}}, a lehetséges értékek száma: {{count}}',
  /** Type hint of a params form field: a number between a smallest and a largest value */
  'vision.params-form.type.range': '{{type}}, {{min}} és {{max}} között',
  /** Type hint of a params form field: text */
  'vision.params-form.type.string': 'szöveg',
  /** Accessible label of the info icon by the unused params heading, about where types come from */
  'vision.params-form.types-details': 'A paramétertípusokról',
  /** Heading of the params the query does not use, listed in the params form */
  'vision.params-form.unused': 'A lekérdezés nem használja',
  /** Before the expressions that use a param, in the params form */
  'vision.params-form.used-in': 'Felhasználva itt:',
  /** Accessible label of the `…` menu next to the params view tabs */
  'vision.params.actions': 'Paraméterek műveletei',
  /** Accessible label of the button next to the params view tabs that copies the params */
  'vision.params.copy': 'Paraméterek másolása',
  /** Accessible name of the params JSON editor */
  'vision.params.editor': 'Lekérdezési paraméterek, JSON',
  /** Menu item in the params `…` menu exporting TypeScript types for the params */
  'vision.params.export-typescript': 'TypeScript exportálása…',
  /** Tooltip of the params export menu items when the query uses no params */
  'vision.params.export-unavailable':
    'A lekérdezés nem használ paramétereket, amelyekhez típusokat lehetne exportálni',
  /** Menu item in the params `…` menu exporting a Zod schema for the params */
  'vision.params.export-zod': 'Zod exportálása…',
  /** Note at the top of the dialog exporting types for the params */
  'vision.params.export.source':
    'Abból következtetve, hogy a lekérdezés hogyan használja az egyes paramétereket, a workspace sémája alapján, ugyanúgy, ahogy a paraméterűrlap típusokat rendel hozzájuk.',
  /** Shown in the params export dialog when the workspace schema could not be read */
  'vision.params.export.source-no-schema':
    'Abból következtetve, hogy a lekérdezés hogyan használja az egyes paramétereket. A workspace sémája nem olvasható, ezért a mezőkkel összehasonlított paraméterek típusa csak annyira pontos, amennyit a lekérdezés elárul.',
  /** Caution in the params export dialog when the query does not parse */
  'vision.params.export.syntax-error':
    'A lekérdezés nem értelmezhető, ezért a paraméterei unknown típusúak, amíg ez így marad.',
  /** Title of the dialog exporting TypeScript types for the params */
  'vision.params.export.title-typescript': 'Paraméterek exportálása TypeScriptként',
  /** Title of the dialog exporting a Zod schema for the params */
  'vision.params.export.title-zod': 'Paraméterek exportálása Zodként',
  /** Accessible label of the button next to the params view menu that reformats the params JSON */
  'vision.params.format': 'Paraméterek formázása',
  /** Accessible label of the params view dropdown, with the view it shows such as JSON */
  'vision.params.view.button': 'Paraméterek szerkesztése így: {{view}}',
  /** Menu item editing the params as a form inferred from the query */
  'vision.params.view.form': 'Űrlap',
  /** Menu item editing the params as JSON */
  'vision.params.view.json': 'JSON',
  /** Accessible label of the menu switching how the params are edited */
  'vision.params.view.label': 'Paraméterek szerkesztése így',
  /** Toast shown after a query URL was pasted and loaded into the tab */
  'vision.paste.parsed': 'Lekérdezés betöltve a beillesztett URL-ből',
  /** Toast shown after a curl command for a query was pasted and loaded into the tab */
  'vision.paste.parsed-curl': 'Lekérdezés betöltve a beillesztett cURL-parancsból',
  /** Toast shown when a pasted URL used a content variant the tab does not send */
  'vision.paste.unavailable-variant':
    'A beillesztett URL a(z) "{{variant}}" variánst használta; válassza ki a navigációs sávban, hogy a lekérdezést azzal futtassa.',
  /** Toast shown when the dataset of a pasted URL is not available here */
  'vision.paste.unknown-dataset':
    'A beillesztett URL-ben szereplő "{{dataset}}" dataset itt nem érhető el, ezért marad a jelenlegi.',
  /** Toast shown when the perspective of a pasted URL cannot be used */
  'vision.paste.unsupported-perspective':
    'A beillesztett URL-ben szereplő perspective itt nem támogatott, ezért a jelenlegi marad.',
  /** Toast shown when a pasted URL used a content variant, but this workspace has variants switched off */
  'vision.paste.variants-disabled':
    'A beillesztett URL a(z) „{{variant}}” variánst használta; ebben a munkaterületen a variánsok ki vannak kapcsolva, ezért a lekérdezés enélkül fut.',
  /** Accessible label for the query actions menu */
  'vision.query.actions': 'Lekérdezési műveletek',
  /** Tooltip when automatic refetching is not available for the API version */
  'vision.query.auto-refetch.unsupported':
    'Az automatikus újralekérés a v2021-03-25 vagy újabb API-verziót igényli.',
  /** Accessible label of the button in the query editor's corner that copies the query */
  'vision.query.copy': 'Lekérdezés másolása',
  /** Accessible name of the query editor */
  'vision.query.editor': 'GROQ lekérdezés',
  /** Menu item opening the export query dialog */
  'vision.query.export': 'Lekérdezés exportálása…',
  /** Accessible label of the button in the query editor's corner that reformats the query */
  'vision.query.format': 'Lekérdezés formázása',
  /** Toast shown when the query could not be reformatted */
  'vision.query.prettify.failed': 'A lekérdezést nem sikerült formázni',
  /** The Fetch button while a fetch is running, stopping it; paired with Stop live */
  'vision.query.stop': 'Leállítás',
  /** Tooltip and accessible label of the Stop button, which stops the running fetch only */
  'vision.query.stop.description': 'Lekérés leállítása',
  /**
   * Button next to Fetch in the classic tool that switches to the redesigned one
   * @deprecated no longer in use
   */
  'vision.redesign.try': 'Az újratervezett verzió kipróbálása',
  /**
   * Tooltip of the button next to Fetch in the classic tool that switches to the redesign
   * @deprecated no longer in use
   */
  'vision.redesign.try.description':
    'Váltson az újratervezett Visionre (béta). Bármikor visszaválthat az oldalsávjából.',
  /** Empty state of the response panel before anything was fetched */
  'vision.response.empty': 'Még nincs lekért adat',
  /** Label for the payload size in the response tab */
  'vision.response.payload-size': 'Adatcsomag mérete',
  /** Label for the sync tags in the response tab */
  'vision.response.sync-tags': 'Szinkronizálási címkék',
  /** Shown when the response carried no sync tags */
  'vision.response.sync-tags.none': 'A válasz nem tartalmaz szinkronizálási címkéket',
  /** Tooltip of a sync tag that stands for the whole of another dataset, read through a cross-dataset reference */
  'vision.response.sync-tags.other-dataset':
    'Ez a címke a(z) „{{dataset}}” dataset egészét lefedi, adatkészletek közötti hivatkozáson keresztül olvasva. Sanity Live vagy élő lekérés esetén a dataset bármely módosítása újralekérést indít.',
  /** Under the sync tags when some of them stand for nothing the lookup could find */
  'vision.response.sync-tags.partly-resolved':
    '{{total}} szinkronizálási címkéből {{count}} nem oldható fel, ezért eredeti formában jelenik meg.',
  /** Under the sync tags when looking up what they stand for failed */
  'vision.response.sync-tags.resolve-failed':
    'Nem sikerült feloldani a szinkronizálási címkéket: {{message}}',
  /** Under the sync tags while the lookup of what they stand for is running */
  'vision.response.sync-tags.resolving': 'Szinkronizálási címkék feloldása…',
  /** Tooltip of the Sync tags label while it shows what the tags stand for */
  'vision.response.sync-tags.show-raw':
    'A szinkronizálási címkék megjelenítése eredeti formájukban',
  /** Tooltip of the Sync tags label while it shows the tags as they came */
  'vision.response.sync-tags.show-resolved':
    'Annak megjelenítése, mit jelentenek a szinkronizálási címkék',
  /** Tooltip of a sync tag the lookup could not resolve */
  'vision.response.sync-tags.unresolved':
    'Nem sikerült feloldani: a keresés {{budget}} próbálkozásán belül egyetlen, a lekérdezés által összehasonlított vagy olvasott típus, slug, dokumentum vagy dataset sem adta ezt a címkét.',
  /** Tooltip of the sync tag that stands for the whole dataset, the `*` or `ALL` tag */
  'vision.response.sync-tags.wildcard':
    'Ez a címke a teljes dataset-et lefedi. Sanity Live vagy élő lekérés esetén a dataset bármely módosítása újralekérést indít.',
  /** Under the query URL when the request went out as a POST body rather than that URL */
  'vision.response.url.sent-as-post':
    'POST törzsként elküldve: a lekérdezés és a paraméterek túl hosszúak egy URL-hez, ezért a @sanity/client JSON-ként küldte el őket. Ennek az URL-nek a Visionbe illesztése így is betölti a lekérdezést.',
  /** Toast shown after the whole result was copied from the result tree or graph */
  'vision.result.copied': 'Az eredmény a vágólapra másolva',
  /** Toast shown after a value in the result was copied, with its path such as [0].author.name */
  'vision.result.copied-value': 'Másolva: {{path}}',
  /**
   * Button in the result's action bar copying the result as JSON
   * @deprecated no longer in use
   */
  'vision.result.copy': 'Eredmény másolása',
  /** Button next to each property in the result tree, copying its value */
  'vision.result.copy-value': 'Érték másolása',
  /** Toast confirming the document list copied a document's ID */
  'vision.result.documents.copied-id': 'Másolva: {{id}}',
  /** Button on a row of the document list copying the document's ID */
  'vision.result.documents.copy-id': 'Azonosító másolása',
  /** Empty state of a document list whose result lists no documents */
  'vision.result.documents.empty': 'Az eredmény nem tartalmaz dokumentumokat',
  /** Button in the document list that has Agent Actions change the query for the list to show it */
  'vision.result.documents.fit': 'Lekérdezés frissítése MI-vel',
  /** Shown beside the button over a list whose rows lack attributes the list shows, which it names */
  'vision.result.documents.fit.description':
    'Ezekből a sorokból hiányzik: {{fields}}. Az Agent Actions hozzáadhatja ezeket a lekérdezéshez, miközben megtartja a szűrőt és a megjegyzéseket; minden próbálkozás egy MI-kreditet használ fel.',
  /** Shown under the expected shape when the result is not a document list */
  'vision.result.documents.fit.description-invalid':
    'Az Agent Actions módosíthatja a lekérdezést, hogy dokumentumokat listázzon, miközben megtartja a szűrőt és a megjegyzéseket; minden próbálkozás egy MI-kreditet használ fel.',
  /** Shown when the query could not be changed for the document list, above the reason */
  'vision.result.documents.fit.failed': 'A lekérdezést nem sikerült frissíteni',
  /** Shown while the first attempt at the query for the document list is written */
  'vision.result.documents.fit.progress': 'A lista lekérdezésének frissítése…',
  /** Shown when some items of the result have no _id, with how many and how many items there are */
  'vision.result.documents.invalid.missing-id':
    '{{total}} elemből {{count}} nem rendelkezik _id mezővel, ezért a Dokumentumok nézet nem tudja listázni őket. Az _id megadása kötelező. A _type, title, subtitle és media nem kötelező. Elvárt formátum:',
  /** Shown when the result is not an array, so Documents cannot list it */
  'vision.result.documents.invalid.not-array':
    'Ez az eredmény nem tömb, ezért a Documents nem tudja listázni. Az _id kötelező. A _type, title, subtitle és media nem kötelező. Várt szerkezet:',
  /** Button on a row of the document list opening the document in a new browser tab */
  'vision.result.documents.open-new-tab': 'Megnyitás új lapon',
  /** Tooltip and accessible label of the button after an `_id` or `_ref` in the result tree, opening that document */
  'vision.result.edit-document': 'Dokumentum szerkesztése',
  /** Accessible name of the read-only editor showing the result as JSON */
  'vision.result.editor': 'Eredmény, JSON',
  /** Empty state of the result view */
  'vision.result.empty': 'Futtassa a lekérdezést, hogy itt lássa az eredményt',
  /** Menu item saving the result as a CSV file */
  'vision.result.export-csv': 'Mentés CSV-ként…',
  /** Menu item saving the result as a JSON file */
  'vision.result.export-json': 'Mentés JSON-ként…',
  /** Menu item opening the TypeScript export dialog */
  'vision.result.export-typescript': 'TypeScript exportálása…',
  /** Menu item opening the Zod export dialog */
  'vision.result.export-zod': 'Zod exportálása…',
  /** Button on a graph node hiding the objects and arrays it holds */
  'vision.result.graph.collapse': 'Tartalma elrejtése',
  /** Button on a collapsed graph node showing the objects and arrays it holds again */
  'vision.result.graph.expand': 'A benne lévő objektumok és tömbök megjelenítése ({{count}})',
  /** Button fitting the whole graph in view */
  'vision.result.graph.fit': 'Igazítás a nézethez',
  /** Accessible label of the graph, saying how to move around in it */
  'vision.result.graph.label':
    'Eredménygráf: húzással mozgathatja, görgetéssel nagyíthat; fókuszban a nyílbillentyűk mozgatnak, a + és - nagyít, a 0 igazít',
  /** Ends the note on a graph that leaves part of this result out */
  'vision.result.graph.left-out-hint': 'A fa- és a JSON-nézet mindent megjelenít.',
  /** The last row of a graph node with more entries than it lists */
  'vision.result.graph.more': '… még {{count}}',
  /** Note on a graph of a result with more objects and arrays than it draws */
  'vision.result.graph.node-limit': 'Csak az első {{nodes}} objektum és tömb látható.',
  /**
   * Note on a graph whose objects or arrays have more entries than it lists; the nodes are the
   * ones in this result, each with its number of entries
   */
  'vision.result.graph.partial':
    'Csak az első {{rows}} bejegyzés szerepel a következőknél: {{nodes}}.',
  /** After the objects and arrays the note names, how many more list only their first entries */
  'vision.result.graph.partial.more': 'és még {{count}}',
  /** An object or array in the note, with how many entries it has (always more than listed) */
  'vision.result.graph.partial.node': '{{name}} ({{entries}} bejegyzés)',
  /** Title of the graph node of the result itself */
  'vision.result.graph.root': 'eredmény',
  /** Button zooming into the graph */
  'vision.result.graph.zoom-in': 'Nagyítás',
  /** Button zooming out of the graph */
  'vision.result.graph.zoom-out': 'Kicsinyítés',
  /** Tooltip and accessible label of the result header's menu of export and save options */
  'vision.result.more-actions': 'További műveletek',
  /** Accessible label of the result view dropdown, with the view it shows such as JSON */
  'vision.result.view.button': 'Eredménynézet: {{view}}',
  /** View listing a result shaped `*[]{_id, _type, title?, subtitle?, media?}` as document previews */
  'vision.result.view.documents': 'Dokumentumok',
  /** View showing the result as a graph of its objects and arrays */
  'vision.result.view.graph': 'Gráf',
  /** View showing the result as indented JSON text, to select and copy from */
  'vision.result.view.json': 'JSON',
  /** Accessible label of the menu that switches how the result shows */
  'vision.result.view.label': 'Eredménynézet',
  /** View showing the result as a tree to browse */
  'vision.result.view.tree': 'Fa',
  /** Empty state of the Shared tabs and Restore tabs drawers when the search matches nothing */
  'vision.saved.empty-search': 'Egyetlen lap sem felel meg a keresésnek',
  /** Toast shown when a shared link names an API version that does not exist */
  'vision.saved.link-invalid-api-version':
    'Ez a megosztott hivatkozás nem nyitható meg: a(z) "{{apiVersion}}" nem érvényes API-verzió.',
  /** Toast shown when a shared link has a parameter whose value is not valid JSON */
  'vision.saved.link-invalid-params':
    'Ez a megosztott hivatkozás nem nyitható meg: a(z) "{{param}}" paraméter értéke nem érvényes JSON.',
  /** Toast shown when a shared link carries no query */
  'vision.saved.link-missing-query':
    'Ez a megosztott hivatkozás nem nyitható meg: nincs benne lekérdezés.',
  /** Toast shown when a shared link is not the URL of a Content Lake query */
  'vision.saved.link-not-a-query-url':
    'Ez a megosztott hivatkozás nem nyitható meg: nem egy lekérdezés URL-je.',
  /** Menu item loading a shared tab into the active tab */
  'vision.saved.load-in-current-tab': 'Betöltés az aktuális lapra',
  /** Menu item opening a shared tab in a new tab */
  'vision.saved.open-in-new-tab': 'Megnyitás új lapon',
  /** Toast shown when saved queries were opened as tabs, which happens once in each browser */
  'vision.saved.opened-as-tabs': 'Lapokként megnyitott mentett lekérdezések: {{count}}',
  /** Menu item renaming a shared tab */
  'vision.saved.rename': 'Átnevezés',
  /** Toast shown when an opened shared tab used a content variant the tab does not send */
  'vision.saved.unavailable-variant':
    'Ez a megosztott lap a(z) "{{variant}}" variánst használta; válassza ki a navigációs sávon, hogy a lekérdezést vele futtassa.',
  /** Toast shown when an opened shared tab names a dataset that is not available here */
  'vision.saved.unknown-dataset':
    'A megosztott lap "{{dataset}}" datasetje itt nem érhető el, ezért marad az aktuális.',
  /** Toast shown when an opened shared tab used a content variant, but this workspace has variants switched off */
  'vision.saved.variants-disabled':
    'Ez a megosztott lap a(z) "{{variant}}" variánst használta; ebben a munkaterületen a variánsok ki vannak kapcsolva, ezért a lekérdezés nélküle fut.',
  /** Completion detail of a document type name without a title, in `_type == "…"` */
  'vision.schema.editor.document-type': 'Dokumentumtípus',
  /** Under a field's type in its completion info and hover: the schema types that declare it */
  'vision.schema.editor.field-of': 'A(z) {{types}} mezője',
  /** Link at the end of an operator's hover documentation in the query editor */
  'vision.schema.editor.operator-reference': 'GROQ operátorok referenciája',
  /** Under a param's type in its hover, when the params give it no value yet */
  'vision.schema.editor.param-not-set':
    'Még nincs érték a paraméterekben; a lekérdezés használata alapján várt típus',
  /** Under a param's type in its hover: the type is its value in the params */
  'vision.schema.editor.param-value': 'Értéke a paraméterekben',
  /** Completion detail of the fields every document or reference has (`_id`, `_ref`) */
  'vision.schema.editor.system-field': 'Rendszermező',
  /** Explains the settings that switch Vision's AI features off */
  'vision.settings.ai.description':
    'Ezek a funkciók Sanity Agent Actions segítségével írnak, és a szervezet AI-kreditjeit használják. Kapcsolja ki azokat, amelyeket nem szeretne; a választás ebben a böngészőben kerül mentésre.',
  /** Switch in the settings for editing queries with Agent Actions */
  'vision.settings.ai.edit-query': 'Lekérdezések szerkesztése',
  /** Description of the switch for editing queries with Agent Actions */
  'vision.settings.ai.edit-query.description':
    'A Szerkesztés a leírása szerint módosítja a lekérdezést.',
  /** Switch in the settings that turns every AI feature on or off */
  'vision.settings.ai.enabled': 'AI-funkciók használata',
  /** Switch in the settings for explaining queries with Agent Actions */
  'vision.settings.ai.explain-query': 'Lekérdezések magyarázata',
  /** Description of the switch for explaining queries with Agent Actions */
  'vision.settings.ai.explain-query.description':
    'Magyarázd el ezt nekem az Explain panelen. A lekérdezési terv továbbra is elérhető marad.',
  /** Switch in the settings for fixing lint problems with Agent Actions */
  'vision.settings.ai.fix-lint': 'Lint-problémák javítása',
  /** Description of the switch for fixing lint problems with Agent Actions */
  'vision.settings.ai.fix-lint.description':
    'A Lint panelen az AI-val javítás kijavítja a linter által talált problémákat.',
  /** Switch in the settings for generating mutations with Agent Actions */
  'vision.settings.ai.generate-mutations': 'Mutációk generálása',
  /** Description of the switch for generating mutations with Agent Actions */
  'vision.settings.ai.generate-mutations.description':
    'A Mutate panelen a Generálás leírásból készít mutációkat.',
  /** Switch in the settings for generating queries with Agent Actions */
  'vision.settings.ai.generate-query': 'Lekérdezések generálása',
  /** Description of the switch for generating queries with Agent Actions */
  'vision.settings.ai.generate-query.description': 'A Generálás leírásból írja meg a lekérdezést.',
  /** Title of the settings that switch Vision's AI features off */
  'vision.settings.ai.title': 'AI-funkciók',
  /** Button in the settings dialog that clears the stored state */
  'vision.settings.clear-storage': 'Tárhely törlése',
  /** Confirmation button for clearing the storage */
  'vision.settings.clear-storage.confirm': 'Igen, tárhely törlése',
  /** Explanation of what clearing the storage does */
  'vision.settings.clear-storage.description':
    'Törli a függvénykönyvtárat és a bezárt füleket, valamint visszaállítja a megnyitott füleket és ezeket az alapértékeket ebben a böngészőben. A megosztott fülek megmaradnak.',
  /** Toast shown after the storage was cleared */
  'vision.settings.clear-storage.success': 'A tárhely törölve',
  /** Explanation at the top of the settings dialog */
  'vision.settings.description':
    'Az új fülek alapértékei. A megnyitott fülek megtartják saját beállításaikat.',
  /** Switch in the settings that reformats a prettified query when the query editor is resized */
  'vision.settings.editor.auto-format-on-resize': 'GROQ automatikus formázása átméretezéskor',
  /** Description of the switch that reformats a prettified query when the query editor is resized */
  'vision.settings.editor.auto-format-on-resize.description':
    'Amikor a lekérdezésszerkesztő szélesebb vagy keskenyebb lesz, a Prettify által elrendezett lekérdezés az új szélességhez igazodva újra elrendeződik. A saját kezűleg formázott lekérdezések változatlanok maradnak.',
  /** Title of the settings section about the query editor */
  'vision.settings.editor.title': 'Lekérdezésszerkesztő',
  /** Explains the settings that pick the snippets of the Export query dialog and their order */
  'vision.settings.export-snippets.description':
    'A kódrészletek, amelyeket a Lekérdezés exportálása párbeszédpanel fülekként kínál, ebben a sorrendben. Kapcsolja ki azokat, amelyeket nem használ; a választás ebben a böngészőben van mentve.',
  /** Accessible label of the button that moves an export snippet one tab later */
  'vision.settings.export-snippets.move-down': '{{snippet}} mozgatása lefelé',
  /** Accessible label of the button that moves an export snippet one tab earlier */
  'vision.settings.export-snippets.move-up': '{{snippet}} mozgatása felfelé',
  /** Button that shows every export snippet again, in the default order */
  'vision.settings.export-snippets.reset': 'Visszaállítás az alapértelmezettre',
  /** Title of the settings that pick the snippets of the Export query dialog */
  'vision.settings.export-snippets.title': 'Exportálási kódrészletek',
  /** Explains the setting listing the fields left out of History diffs */
  'vision.settings.history-diff.description':
    'Soronként egy mezőútvonal. Az útvonal az eredmény bármely mélységében egyezik, így a _rev elrejti az összes benne lévő dokumentum revízióját. Az egyes különbségnézetek ettől még megjeleníthetik őket.',
  /** Button restoring the default fields left out of History diffs */
  'vision.settings.history-diff.reset': 'Visszaállítás az alapértelmezettre',
  /** Label of the setting listing the fields left out of History diffs */
  'vision.settings.history-diff.title': 'Az Előzmények különbségnézeteiből elrejtett mezők',
  /** Switch in the settings that lets the Sync tags row show what each tag stands for */
  'vision.settings.response.resolve-sync-tags': 'Szinkronizálási címkék feloldása',
  /** Description of the switch that lets the Sync tags row show what each tag stands for */
  'vision.settings.response.resolve-sync-tags.description':
    'Megmutatja, hogy a Válasz panelen lévő egyes szinkronizálási címkék mely dokumentumokat jelentik: minden dokumentumot, egy típust, egy azonosítót vagy egy slugot. A Szinkronizálási címkék gombra kattintva az eredeti címkékre válthat. A dokumentumok megkeresése néhány további lekérdezést küld a datasetnek, amelyből a válasz érkezett.',
  /** Title of the settings section about the Response panel */
  'vision.settings.response.title': 'Válasz panel',
  /** Switch in the settings that turns the Content Source Map features on */
  'vision.settings.source-map.enabled': 'Content Source Map funkciók',
  /** Description of the switch in the settings that turns the Content Source Map features on */
  'vision.settings.source-map.enabled.description':
    'Megjeleníti az „Include content source map” opciót és a Content Source Map fület. Kikapcsolt állapotban a lekérdezések és a Lekérdezés exportálása kódrészletei sosem kérnek source mapet.',
  /** Label of the setting picking the `resultSourceMap` value queries send */
  'vision.settings.source-map.format': 'Source map formátuma',
  /** Option of the content source map format setting: `resultSourceMap: true` */
  'vision.settings.source-map.format.default': 'Standard (true)',
  /** Description of the setting picking the `resultSourceMap` value queries send */
  'vision.settings.source-map.format.description':
    'A resultSourceMap érték, amelyet a rendszer minden alkalommal elküld, amikor egy lekérdezés source mapet kér: bekapcsolt „Include content source map” esetén, a Fetch source map használatakor és a Lekérdezés exportálása kódrészleteiben.',
  /** Option of the content source map format setting: `resultSourceMap: 'withKeyArraySelector'` */
  'vision.settings.source-map.format.with-key-array-selector':
    'Tömbelemek _key alapján (withKeyArraySelector)',
  /** Title of the settings section about Content Source Maps */
  'vision.settings.source-map.title': 'Content Source Map',
  /** Title of the settings dialog */
  'vision.settings.title': 'Beállítások',
  /** Empty state of the shared tabs panel */
  'vision.shared.empty':
    'Még nincsenek megosztott fülek. Ha egyet meg szeretne osztani a datasetet használó összes felhasználóval, használja a Fül megosztása elemet a lekérdezése feletti További műveletek menüben.',
  /** Shortcut description: close dialogs and menus */
  'vision.shortcuts.close': 'Párbeszédpanelek és menük bezárása',
  /** Shortcut description: close the query tab that is showing */
  'vision.shortcuts.close-tab': 'Az aktuális fül bezárása',
  /** Shortcut that lists the functions matching the name being typed in the query editor */
  'vision.shortcuts.complete': 'Függvénynév kiegészítése',
  /** Shortcut description: copy the query, or the params while they have focus */
  'vision.shortcuts.copy-query':
    'A lekérdezés másolása, vagy a paramétereké, ha azok vannak fókuszban',
  /** Shortcut that turns the selected projection, or the one around the cursor, into a custom function */
  'vision.shortcuts.extract-function': 'A kurzornál lévő projekció kiemelése függvénybe',
  /** Shortcut description: run the query */
  'vision.shortcuts.fetch': 'Lekérdezés futtatása',
  /**
   * Note under the editor shortcuts in the keyboard shortcuts dialog. Tab indents inside the code
   * editors, so the keyboard needs another way out of them
   */
  'vision.shortcuts.leave-editor':
    'A Tab behúzást ad a szerkesztőn belül. A szerkesztő billentyűzettel való elhagyásához nyomja meg az Esc billentyűt, majd két másodpercen belül a Tab vagy a Shift+Tab billentyűt.',
  /** Shortcut description: open a new query tab */
  'vision.shortcuts.new-tab': 'Új lap megnyitása',
  /** Shortcut description: move the cursor to the next lint finding in the query editor */
  'vision.shortcuts.next-finding': 'Ugrás a következő lint-találatra',
  /** Shortcut description: show the query tab after the current one, the first after the last */
  'vision.shortcuts.next-tab': 'Ugrás a következő lapra',
  /** Shortcut description: reformat the query, or the params JSON while it has focus */
  'vision.shortcuts.prettify': 'A lekérdezés vagy fókusz esetén a params JSON formázása',
  /** Shortcut description: show the query tab before the current one, the last before the first */
  'vision.shortcuts.previous-tab': 'Ugrás az előző lapra',
  /**
   * Note under the tab shortcuts in the keyboard shortcuts dialog. Browsers keep VS Code's keys
   * for their own tabs, except in an app window, which has none; `keys` lists them, eg "⌘+N, ⌘+W"
   */
  'vision.shortcuts.tabs-app-window':
    'A VS Code saját lapkezelő billentyűi telepített alkalmazásablakban is működnek: {{keys}}',
  /** Title of the keyboard shortcuts dialog */
  'vision.shortcuts.title': 'Billentyűparancsok',
  /** Sidebar item and drawer title for the tabs closed in the last 30 days, which can be reopened */
  'vision.sidebar.closed-tabs': 'Lapok visszaállítása',
  /** Sidebar toggle: show icons only */
  'vision.sidebar.collapse': 'Oldalsáv összecsukása',
  /** Sidebar toggle: show labels next to the icons */
  'vision.sidebar.expand': 'Oldalsáv kibontása',
  /** Accessible label for the sidebar navigation */
  'vision.sidebar.label': 'Vision oldalsáv',
  /** Sidebar item opening the settings dialog */
  'vision.sidebar.settings': 'Beállítások',
  /** Sidebar item and drawer title for shared tabs, the tabs stored as shared queries */
  'vision.sidebar.shared-queries': 'Megosztott lapok',
  /** Sidebar item opening the keyboard shortcuts dialog */
  'vision.sidebar.shortcuts': 'Billentyűparancsok',
  /** Accessible name of the read-only editor showing the content source map as JSON */
  'vision.source-map.editor': 'Content source map, JSON',
  /** Empty state of the content source map panel */
  'vision.source-map.empty': 'Ehhez a válaszhoz nem tartozik content source map.',
  /** Empty state of the content source map panel after "Fetch source map" came back without one */
  'vision.source-map.empty-after-fetch': 'A lekérdezés content source map nélkül érkezett vissza.',
  /** Button in the content source map panel that runs the query once with a source map */
  'vision.source-map.fetch': 'Source map lekérése',
  /** Explains the "Fetch source map" button */
  'vision.source-map.fetch.description':
    'Egyszer lefuttatja a lekérdezést source mappel, csak ehhez a laphoz. Az eredmény és a beállítások változatlanok maradnak.',
  /** Shown when "Fetch source map" failed; `message` is the error */
  'vision.source-map.fetch.error': 'Nem sikerült lekérni a source mapet: {{message}}',
  /** Explains the "Include content source map" option, next to the button that shows it */
  'vision.source-map.include-hint':
    'Ha minden lekérésnél source mapet szeretne kapni, kapcsolja be az „Include content source map” opciót a Beállításokban. Ekkor a lekérdezés-kódrészletek exportja is kérni fogja.',
  /** Beside the content source map's view menu, when the map came from "Fetch source map" */
  'vision.source-map.one-off': 'Egyszer lekérve, a következő lekérésig',
  /** Button in the content source map panel that opens Options on "Include content source map" */
  'vision.source-map.show-option': 'Beállítás megjelenítése',
  /** Accessible label of the divider between the result and the response details panel */
  'vision.split.bottom-panel':
    'A válasz részleteit megjelenítő panel átméretezése: húzással vagy a nyílbillentyűkkel; a Home és az End a határokra ugrik, az Enter visszaállítja',
  /** Accessible label of the divider between the query editor and the params */
  'vision.split.query-params':
    'A lekérdezés és a paraméterek átméretezése: húzással vagy a nyílbillentyűkkel; a Home és az End a határokra ugrik, az Enter visszaállítja',
  /** Accessible label of the divider between the query editor and the request details panel */
  'vision.split.request-bottom-panel':
    'A kérés részleteit megjelenítő panel átméretezése: húzással vagy a nyílbillentyűkkel; a Home és az End a határokra ugrik, az Enter visszaállítja',
  /** Accessible label of the divider between the request and response panes */
  'vision.split.request-response':
    'A kérés és a válasz paneljeinek átméretezése: húzással vagy a nyílbillentyűkkel; a Home és az End a határokra ugrik, az Enter visszaállítja',
  /** Toast shown when the tab being shared is the same query as one already shared */
  'vision.tabs.already-shared': 'Ez a lap már meg van osztva',
  /** Accessible label for the button closing a query tab */
  'vision.tabs.close-tab': 'Lap bezárása',
  /** Accessible label for the list of query tabs */
  'vision.tabs.label': 'Lekérdezéslapok',
  /** Accessible label for the button opening a new query tab */
  'vision.tabs.new-tab': 'Új lap',
  /**
   * Menu item sharing a tab with everyone using the dataset, or sharing a shared tab again after
   * it changed, and the title of the dialog confirming a first share
   */
  'vision.tabs.share': 'Lap megosztása',
  /** Toast shown when sharing a tab failed */
  'vision.tabs.share-failed': 'A lap megosztása nem sikerült',
  /** Toast shown when a tab was shared */
  'vision.tabs.share-success': 'Lap megosztva',
  /** Toast shown when a shared tab was shared again, replacing what was shared */
  'vision.tabs.share-update-success': 'Megosztott lap frissítve',
  /** Accessible label of the icon marking a tab the user shared */
  'vision.tabs.shared': 'Megosztott lap',
  /** Toast shown when edits to a shared tab could not be saved, so they are undone */
  'vision.tabs.sync-failed': 'A megosztott lapon végzett módosításokat nem sikerült menteni',
  /** Placeholder of the input renaming a tab */
  'vision.tabs.title-placeholder': 'Lap címe',
  /** Menu item that stops sharing a tab: the tab stays open, only for the user who shared it */
  'vision.tabs.unshare': 'Lap megosztásának megszüntetése',
  /** Toast shown when unsharing a tab failed */
  'vision.tabs.unshare-failed': 'A lap megosztását nem sikerült megszüntetni',
  /** Toast shown when a tab was unshared */
  'vision.tabs.unshare-success': 'Lap megosztása megszüntetve',
  /** Title of a tab whose query is still empty */
  'vision.tabs.untitled': 'Névtelen lekérdezés',
  /** Title the browser shows for the WebMCP tool that lints a query */
  'vision.webmcp.check-query': 'GROQ-lekérdezés ellenőrzése a Visionben',
  /** Title the browser shows for the WebMCP tool that describes the workspace schema */
  'vision.webmcp.describe-schema': 'A séma leírása a Visionben',
  /** Title the browser shows for the WebMCP tool that returns a query plan */
  'vision.webmcp.explain-query': 'GROQ-lekérdezés magyarázata a Visionben',
  /** Title the browser shows for the WebMCP tool that reads the active Vision tab */
  'vision.webmcp.get-state': 'A megnyitott Vision-lap beolvasása',
  /** Title the browser shows for the WebMCP tool that opens a query in a new tab */
  'vision.webmcp.open-query': 'GROQ-lekérdezés megnyitása a Visionben',
  /** Title the browser shows for the WebMCP tool that runs mutations as a dry run */
  'vision.webmcp.preview-mutations': 'Mutációk előnézete a Visionben',
  /** Title the browser shows for the WebMCP tool that runs a query */
  'vision.webmcp.run-query': 'GROQ-lekérdezés futtatása a Visionben',
})
