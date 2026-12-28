import {removeUndefinedLocaleResources} from 'sanity'

export default removeUndefinedLocaleResources({
  /** Label for action "Copy to clipboard", tied to the "Query URL" field. Also used for accessibility purposes on button */
  'action.copy-url-to-clipboard': '複製到剪貼簿',
  /**
   * Label for deleting a query
   * @deprecated no longer in use
   */
  'action.delete': '刪除',
  /**
   * Label for editing a query's title
   * @deprecated no longer in use
   */
  'action.edit-title': '編輯標題',
  /**
   * Label for stopping an ongoing listen operation
   * @deprecated no longer in use
   */
  'action.listen-cancel': '停止',
  /**
   * Label for setting up a listener
   * @deprecated no longer in use
   */
  'action.listen-execute': '監聽',
  /**
   * Label for query loading table
   * @deprecated no longer in use
   */
  'action.load-queries': '載入查詢',
  /**
   * Label for loading a query
   * @deprecated no longer in use
   */
  'action.load-query': '載入查詢',
  /** Label for cancelling an ongoing query */
  'action.query-cancel': '取消',
  /** Label for executing the query, eg doing a fetch */
  'action.query-execute': '提取',
  /**
   * Label for saving a query
   * @deprecated no longer in use
   */
  'action.save-personal-copy': '儲存個人副本',
  /**
   * Label for saving a personal query
   * @deprecated no longer in use
   */
  'action.save-personal-query': '另存為個人',
  /**
   * Label for saving a query
   * @deprecated no longer in use
   */
  'action.save-query': '儲存查詢',
  /**
   * Label for saving a shared query
   * @deprecated no longer in use
   */
  'action.save-shared-query': '另存為共用',
  /**
   * Label for unsharing a query
   * @deprecated no longer in use
   */
  'action.unshare': '取消共用',
  /**
   * Label for updating a query
   * @deprecated no longer in use
   */
  'action.update': '更新',

  /**
   * Label for actions user can take
   * @deprecated no longer in use
   */
  'label.actions': '操作',
  /**
   * Label for all saved queries
   * @deprecated no longer in use
   */
  'label.all': '全部',
  /**
   * Label for saved queries that have been edited
   * @deprecated no longer in use
   */
  'label.edited': '已編輯',
  /**
   * Some features has a "New" label indicating that the feature was recently introduced.
   * This defines what the text of that label is. Keep it short and sweet.
   * @deprecated no longer in use
   */
  'label.new': '新登場',
  /**
   * Label for query type "personal"
   * @deprecated no longer in use
   */
  'label.personal': '個人的',
  /**
   * Label for savedAt date
   * @deprecated no longer in use
   */
  'label.saved-at': '儲存於',
  /**
   * Saved queries
   * @deprecated no longer in use
   */
  'label.saved-queries': '已儲存的查詢',
  /** Search queries */
  'label.search-queries': '搜索查詢',
  /** Share query */
  'label.share': '分享',
  /**
   * Label for query type "shared"
   * @deprecated no longer in use
   */
  'label.shared': '共用',
  /**
   * Label for saved query type "team"
   * @deprecated no longer in use
   */
  'label.team': '團隊',
  /** Label for untitled query fallback */
  'label.untitled-query': '未命名',

  /** Error message for when the "Params" input are not a valid json */
  'params.error.params-invalid-json': '參數不是有效的JSON',
  /** Label for "Params" (parameters) editor/input */
  'params.label': '參數',

  /** Label for 'Column' indicator when there is an error within the query */
  'query.error.column': '列',
  /** Label for 'Line' indicator when there is an error within the query */
  'query.error.line': '行',
  /** Extra explanation when a 400 is returned for a release perspective on an old API version */
  'query.error.unsupported-release-perspective':
    '此 API 版本不支援複雜視角(perspectives)。請使用 {{apiVersion}} 或更新版本。',
  /** Extra explanation when a 400 is returned for a variant on an incompatible API version */
  'query.error.unsupported-variant':
    '此 API 版本不支援內容變體。請使用 {{apiVersion}} 或更新版本。',
  /** Label for "Query" editor/input */
  'query.label': '查詢',
  /** Label for the "Query URL" field, shown after executing a query, and allows for copying */
  'query.url': '查詢網址',

  /** Label for "End to End time" information of the fetched query */
  'result.end-to-end-time-label': '端到端',
  /** Label for "Execution time" information of the fetched query */
  'result.execution-time-label': '執行',
  /** Label for "Result" explorer/view */
  'result.label': '結果',
  /** Tooltip text shown when the query result is not encodable as CSV */
  'result.save-result-as-csv.not-csv-encodable': '結果無法編碼為 CSV',
  /**
   * Label for "Save result as" result action
   * @deprecated no longer in use
   */
  'result.save-result-as-format': '將結果儲存為 <SaveResultButtons/>',
  /**
   * "Not applicable" message for when there is no Execution time or End to End time information
   * available for the query (eg when the query has not been executed, or errored)
   */
  'result.timing-not-applicable': '不適用',

  /**
   * Query already saved error label
   * @deprecated no longer in use
   */
  'save-query.already-saved': '查詢已儲存',
  /** Save error label */
  'save-query.error': '儲存查詢時出錯',
  /**
   * Save personal copy success label
   * @deprecated no longer in use
   */
  'save-query.personal-copy-success': '個人副本已儲存',
  /** Warning displayed before sharing a query */
  'save-query.share-warning': '共用查詢會以文件形式儲存在您的 dataset 中，並計入您的文件配額。',
  /**
   * Save shared query success label
   * @deprecated no longer in use
   */
  'save-query.shared-success': '共用查詢已儲存',
  /**
   * Save success label
   * @deprecated no longer in use
   */
  'save-query.success': '查詢已儲存',
  /**
   * Save unshared query success label
   * @deprecated no longer in use
   */
  'save-query.unshared-success': '查詢已移至個人',

  /** Label for the "API version" dropdown in settings */
  'settings.api-version-label': 'API 版本',
  /** Tooltip shown when the API version selector is locked because a variant is selected */
  'settings.api-version-locked-for-variant': '選取變體時，API 版本必須為 {{apiVersion}}。',
  /**
   * Label for the "Custom API version" input in settings, shown when "other" is chosen as API version
   * @deprecated no longer in use
   */
  'settings.custom-api-version-label': '自定義 API 版本',
  /** Label for the "Dataset" dropdown in vision settings */
  'settings.dataset-label': '數據集',
  /** Error label for when the API version in 'Custom API version' input is invalid */
  'settings.error.invalid-api-version': '無效的 API 版本',
  /**
   * Label for the "other" versions within the "API version" dropdown
   * @deprecated no longer in use
   */
  'settings.other-api-version-label': '其它',
  /**
   * Label for the "Perspective" dropdown in vision settings
   * @see {@link https://www.sanity.io/docs/perspectives}
   */
  'settings.perspective-label': '視角',
  /**
   * Notification about previewDrafts to drafts rename
   * @deprecated no longer in use
   */
  'settings.perspective.preview-drafts-renamed-to-drafts.description':
    '「<code>previewDrafts</code>」視角已更名為「<code>drafts</code>」，現已不推薦使用。此更改適用於所有支援視角的版本（>= v2021-03-25）。',
  /**
   * Call to action to read the docs related to "Perspectives"
   * @deprecated no longer in use
   */
  'settings.perspectives.action.docs-link': '閱讀文件',
  /** Option for selecting default perspective */
  'settings.perspectives.default': '無視角（API 預設值）',
  /**
   * Description for popover that explains what "Perspectives" are
   * @deprecated no longer in use
   */
  'settings.perspectives.description': '視角允許您的查詢針對數據集中不同的「視圖」運行',
  /**
   * Description for upcoming default perspective change
   * @deprecated no longer in use
   */
  'settings.perspectives.new-default.description':
    '在即將推出的 API 版本中，預設視角將從「<code>raw</code>」變更為「<code>published</code>」。詳情請參閱文件。',
  /**
   * Label for the pinned release perspective
   * @deprecated no longer in use
   */
  'settings.perspectives.pinned-release-label': '固定發布',
  /** Label for the scheduled drafts perspective */
  'settings.perspectives.scheduled-drafts': '已排程的草稿',
  /**
   * Title for popover that explains what "Perspectives" are
   * @deprecated no longer in use
   */
  'settings.perspectives.title': '視角',

  /** Tooltip and accessible label of the `…` buttons that open a menu of more actions */
  'vision.actions.more': '更多操作',
  /** Tooltip line of every control that calls Sanity Agent Actions, which bills AI credits */
  'vision.agent-actions.credits': '每次請求使用一點 AI 點數',
  /** Under an Agent Actions control: the organization's AI credits balance this month */
  'vision.ai-credits.balance': '本月剩餘 {{balance}} / {{quota}} 點 AI 點數。',
  /** Under an Agent Actions control: the credits used beyond the plan's monthly quota */
  'vision.ai-credits.deficit':
    '本月已使用 {{used}} 點 AI 點數,比包含的 {{quota}} 點多出 {{deficit}} 點。',
  /** Body of the out-of-credits card, with the credits used and the plan's monthly quota */
  'vision.ai-credits.limit.description':
    '您的組織本月已使用 {{quota}} 點 AI 點數中的 {{used}} 點,因此 Sanity Agent Actions 將暫停,直到下個月或提高其支出上限為止。',
  /** Body of the out-of-credits card when the usage and the quota are unknown */
  'vision.ai-credits.limit.description-unknown':
    '您的組織已達到 AI 點數支出上限,因此 Sanity Agent Actions 將暫停,直到下個月或提高上限為止。',
  /** Body of the out-of-credits card where a bigger plan comes with more credits */
  'vision.ai-credits.limit.description-upgrade':
    '您的組織本月已使用方案包含的 {{quota}} 點 AI 點數中的 {{used}} 點,因此 Sanity Agent Actions 將暫停,直到下個月或升級方案為止。',
  /** Body of the out-of-credits card where a bigger plan comes with more credits, when the usage and the quota are unknown */
  'vision.ai-credits.limit.description-upgrade-unknown':
    '您的組織本月已用完方案包含的所有 AI 點數,因此 Sanity Agent Actions 將暫停,直到下個月或升級方案為止。',
  /** Link in the out-of-credits card to the documentation of AI credits */
  'vision.ai-credits.limit.learn-more': 'AI 點數的運作方式',
  /** Button in the out-of-credits card leading to the organization's spending limits in Manage */
  'vision.ai-credits.limit.manage': '管理 AI 點數',
  /** Title of the card shown where the organization is out of AI credits */
  'vision.ai-credits.limit.title': 'AI 點數已用完',
  /** Button in the out-of-credits card opening the upsell dialog for a plan with more AI credits */
  'vision.ai-credits.limit.upgrade': '升級方案',
  /** Link after the AI credits note, to the organization's AI usage in Manage */
  'vision.ai-credits.usage': 'AI 使用量',
  /** Under an Agent Actions control: the credits used, on a plan without a quota */
  'vision.ai-credits.used': '本月已使用 {{used}} 點 AI 點數。',
  /** Button in the request column's action bar naming the API version requests go out with */
  'vision.api-version.button': 'API {{version}}',
  /** The API version button while queries go through the API CDN */
  'vision.api-version.button-cdn': 'API CDN {{version}}',
  /** The API version button while the "Other" API version input holds an unfinished version */
  'vision.api-version.button-invalid': 'API 版本未完成',
  /** Tooltip of the API version button */
  'vision.api-version.tooltip': '查詢以 API 版本 {{version}} 執行。選取即可在選項中變更。',
  /** Tooltip of the API version button while queries go through the API CDN */
  'vision.api-version.tooltip-cdn':
    '查詢透過 API CDN 以 API 版本 {{version}} 執行。選取即可在選項中變更。',
  /**
   * Tooltip of the API version button while the API CDN is asked for but the perspective, as the
   * perspective select names it, keeps queries on the API
   */
  'vision.api-version.tooltip-cdn-blocked':
    '查詢以 API 版本 {{version}} 對 API 執行,而非 API CDN:API CDN 不支援 {{perspective}} perspective。選取即可在選項中變更。',
  /** Tooltip of the API version button while the "Other" input holds an unfinished version */
  'vision.api-version.tooltip-invalid': '選項中的 API 版本尚未完成,因此在完成前無法擷取任何內容。',
  /** Tooltip of the API version button while a selected variant forces the variants API version */
  'vision.api-version.tooltip-locked': '查詢以 API 版本 {{version}} 執行,這是所選變體所需的版本。',
  /**
   * Tooltip of the API version button while the API version is too old for the tab's perspective,
   * which is left off the queries; the perspective is named as the perspective select names it
   */
  'vision.api-version.tooltip-perspective-not-sent':
    '查詢以 API 版本 {{version}} 執行,且不含 {{perspective}} perspective,因為此版本不支援。選取即可在選項中查看原因。',
  /** When a tab in the Restore tabs drawer was closed; `date` is the date and time */
  'vision.closed-tabs.closed-at': '已於 {{date}} 關閉',
  /** Menu item deleting a tab from the Restore tabs drawer for good */
  'vision.closed-tabs.delete': '永久刪除',
  /** Empty state of the Restore tabs drawer */
  'vision.closed-tabs.empty': '沒有已關閉的分頁。您關閉的分頁會在此保留 30 天。',
  /** Menu item reopening a tab from the Restore tabs drawer */
  'vision.closed-tabs.restore': '還原分頁',
  /** Copy button of a pane header, for a moment after it copied */
  'vision.copied': '已複製',
  /** Label of the document after the change in the Delta panel */
  'vision.delta.after': '之後',
  /** Label of the document before the change in the Delta panel */
  'vision.delta.before': '之前',
  /** What the Delta panel does */
  'vision.delta.description':
    '以 delta 模式執行查詢,就像由 GROQ 驅動的 webhook、監聽器和 Sanity Functions 一樣:before() 和 after() 分別是變更前後的文件,@ 是變更後的文件,delta::changedAny() 會比較兩者。查詢使用 groq-js 在瀏覽器中執行。若某一側為空,表示沒有文件:該變更會建立或刪除該文件。',
  /** Label of the document ID field in the Delta panel */
  'vision.delta.document-id': '文件 ID',
  /** Shown when there is a query but no documents to compare */
  'vision.delta.empty': '請載入文件的歷史記錄,或在「之前」和「之後」中填入文件內容。',
  /** Shown when the query fails in delta mode */
  'vision.delta.failed': '無法以 delta 模式執行查詢:{{message}}',
  /** Shown when the After document is not valid JSON */
  'vision.delta.invalid-after': '「之後」不是有效的 JSON:{{message}}',
  /** Shown when the Before document is not valid JSON */
  'vision.delta.invalid-before': '「之前」不是有效的 JSON:{{message}}',
  /** Button loading the document's revisions from the History API */
  'vision.delta.load': '載入歷史記錄',
  /** Shown when the history could not be loaded */
  'vision.delta.load-failed': '無法載入歷史記錄:{{message}}',
  /** A delta filter that is true for the change */
  'vision.delta.matches': '符合:使用此篩選條件的 webhook 或函式會因此變更而執行。',
  /** A delta filter that is false for the change */
  'vision.delta.no-match': '不符合:使用此篩選條件的 webhook 或函式不會因此變更而執行。',
  /** Shown while the query or its params cannot be sent */
  'vision.delta.no-request': '請修正查詢及其參數,以便在 delta 模式下執行。',
  /** Heading of the delta result */
  'vision.delta.result': '結果',
  /** The After choice for a change that deletes the document */
  'vision.delta.revision.none-after': '無:此變更會刪除該文件',
  /** The Before choice for a change that creates the document */
  'vision.delta.revision.none-before': '無:此變更會建立該文件',
  /** A revision in the Before and After lists */
  'vision.delta.revision.option': '{{time}} · {{revision}}',
  /** Accessible label for the button that closes the sidebar drawer */
  'vision.drawer.close': '關閉面板',
  /** Button under the query editor that opens the bar changing the query as described */
  'vision.edit.button': '編輯',
  /** Explanation under the edit query field */
  'vision.edit.description':
    'Sanity Agent Actions 會根據您的描述和文件類型修改 GROQ,並由 Content Lake 檢查每次嘗試;每次嘗試會使用 1 點 AI 額度。它會取代此分頁的查詢並執行;在編輯器中復原可恢復先前的查詢。',
  /** Shown when the query could not be changed, above the reason */
  'vision.edit.failed': '無法變更查詢',
  /** Accessible label of the description field in the edit query bar */
  'vision.edit.label': '查詢應如何變更?',
  /** Placeholder of the description field in the edit query bar */
  'vision.edit.placeholder': '同時取得作者的姓名,並且只顯示已發佈的文章',
  /** Shown while the first attempt at the changed query is written */
  'vision.edit.progress': '正在變更查詢…',
  /** Button changing the query */
  'vision.edit.submit': '編輯',
  /** The Copy button in the corner of the query and params editors, for a few seconds after a copy */
  'vision.editor.copied': '已複製',
  /** Button in the corner of the query and params editors that reformats their text */
  'vision.editor.format': '格式化',
  /** Explanation at the top of the Explain panel */
  'vision.explain.description':
    '查詢計畫說明 Content Lake 如何執行查詢:它讀取什麼、在讀取時篩選與排序什麼,以及哪些留待後續步驟處理。「向我說明」會讓 Sanity Agent Actions 以白話描述該查詢、說明其執行效能是否良好並建議改進方式,這會使用一個 AI 額度。',
  /** Explanation at the top of the Explain panel when the AI explanation is switched off */
  'vision.explain.description-plan':
    '查詢計畫說明 Content Lake 如何執行查詢:它讀取什麼、在讀取時篩選與排序什麼,以及哪些留待後續步驟處理。',
  /** Toggle under the explanation showing how the query plan runs the query, step by step */
  'vision.explain.details': '詳細執行方式',
  /** Shown in the Explain panel while the query is empty */
  'vision.explain.empty': '請撰寫查詢以進行說明。',
  /** Button in the Explain panel asking Agent Actions to explain the query and its plan */
  'vision.explain.explain': '向我說明',
  /** Shown when the explanation could not be written */
  'vision.explain.failed': '無法說明此查詢:{{message}}',
  /** Button under the explanation's suggestions that has Agent Actions make them to the query */
  'vision.explain.improve': '改進查詢',
  /** Explanation under the Improve query button */
  'vision.explain.improve.description':
    'Sanity Agent Actions 會根據文件類型對 GROQ 進行這些變更,且 Content Lake 會檢查每次嘗試;每次嘗試會使用一個 AI 額度。它會取代此分頁的查詢並執行;在編輯器中復原可還原先前的查詢。',
  /** Shown when the query could not be improved, above the reason */
  'vision.explain.improve.failed': '無法改進此查詢',
  /** Shown while the first attempt at the improved query is written */
  'vision.explain.improve.progress': '正在改進查詢…',
  /** A count the index computes without reading the documents */
  'vision.explain.insight.aggregate': '在索引中計數,無需讀取文件。',
  /** A subquery the plan runs once for all documents */
  'vision.explain.insight.batched-subquery':
    '子查詢對所有文件只執行一次,以單一批次擷取完成,而非每份文件各執行一次。',
  /** Part of the filter runs in memory; the expression follows */
  'vision.explain.insight.filter-in-memory':
    '部分篩選在讀取後於記憶體中執行:索引放行的每份文件都會先被讀取,在大型 dataset 上會變慢。篩選中的聯結 (->) 與函式無法使用索引。',
  /** The in-memory filter when the verdict is that the query cannot be faster */
  'vision.explain.insight.filter-in-memory.cannot-improve':
    '部分篩選在讀取文件後於記憶體中執行。這是此資料所需的工作,沒有更快的方式。',
  /** The index sorts and limits while reading */
  'vision.explain.insight.index-sort-limit': '索引在讀取文件時同時進行排序與限制筆數。',
  /** The plan slices in memory */
  'vision.explain.insight.slice-in-memory': '切片是在讀取後於記憶體中進行,而非在讀取時作為限制。',
  /** The in-memory slice when the verdict is that the query cannot be faster */
  'vision.explain.insight.slice-in-memory.cannot-improve':
    '切片是在讀取後於記憶體中進行。這是此資料所需的工作,沒有更快的方式。',
  /** The plan sorts in memory */
  'vision.explain.insight.sort-in-memory':
    '排序在讀取所有符合項目後於記憶體中進行。請依索引可排序的屬性排序。',
  /** The in-memory sort when the verdict is that the query cannot be faster */
  'vision.explain.insight.sort-in-memory.cannot-improve':
    '排序在讀取所有符合項目後於記憶體中進行。這是此資料所需的工作,沒有更快的方式。',
  /** Link under the plan insights to the guide on fast queries */
  'vision.explain.insights.guide': '高效能 GROQ',
  /** Heading of the plan insights in the Explain panel */
  'vision.explain.insights.title': '值得注意的重點',
  /** Shown in the Explain panel while there is a query but an option, the API version, is unfinished */
  'vision.explain.invalid-options': '請修正「選項」中的 API 版本,以解析此查詢。',
  /** Shown in the Explain panel while there is a query but the params are not valid */
  'vision.explain.invalid-params': '請修正「參數」中的錯誤,以解析此查詢。',
  /** Button in the Explain panel fetching the query plan */
  'vision.explain.plan': '顯示查詢計畫',
  /** Shown when the query plan could not be fetched */
  'vision.explain.plan-failed': '無法擷取查詢計畫:{{message}}',
  /** Heading of the query plan in the Explain panel */
  'vision.explain.plan-title': '查詢計畫',
  /** Heading of the explanation's list of changes that would make the query faster */
  'vision.explain.suggestions.title': '以下是改善查詢的方法',
  /** Verdict of an explanation: the query does slow work, but there is no faster way to get its data */
  'vision.explain.verdict.cannot-improve':
    '此查詢需要一些處理時間,但實際上沒有更快的方式取得這些資料',
  /** Verdict of an explanation: a change to the query would make it faster */
  'vision.explain.verdict.improvable': '此查詢可以更快',
  /** Verdict of an explanation: the query runs well as it is */
  'vision.explain.verdict.performant': '這是一個良好且快速的查詢',
  /** Toast shown after a code snippet was copied */
  'vision.export-query.copied': '程式碼片段已複製到剪貼簿',
  /** Label for the button that copies a code snippet */
  'vision.export-query.copy': '複製程式碼片段',
  /** Label for the button that copies every file of a code snippet, each under a comment with its path */
  'vision.export-query.copy-all': '複製所有檔案',
  /** Accessible label and tooltip of the icon button in a file's header that copies that file */
  'vision.export-query.copy-file': '複製檔案',
  /** Explanation at the top of the export query dialog */
  'vision.export-query.description': '使用以下其中一個程式碼片段,在 Studio 之外執行此查詢。',
  /** Note under the curl snippet when the query is sent as a request body rather than in the URL */
  'vision.export-query.post-body-note':
    '查詢與參數作為搜尋參數共有 {{size}} 個字元;達到 {{limit}} 個字元時,@sanity/client 會以 JSON 主體而非 URL 傳送,因此此程式碼片段也採用相同做法。',
  /** Title of the dialog that exports the query as code snippets */
  'vision.export-query.title': '匯出查詢',
  /** Note under a snippet that reads an API token, because its perspective includes drafts or releases */
  'vision.export-query.token-env-note':
    '{{perspective}} perspective 會回傳草稿或 release 版本,只有經過驗證的請求才能讀取。請將 SANITY_API_TOKEN 設為具有讀取權限的權杖,且僅限在伺服器端設定。',
  /** Toast shown after the generated code was copied */
  'vision.export-types.copied': '程式碼已複製到剪貼簿',
  /** Label for the button that copies the generated code */
  'vision.export-types.copy': '複製程式碼',
  /** Shown in the types dialog when there is neither a schema evaluation nor a result */
  'vision.export-types.empty': '請先擷取查詢,以便有結果可用來推導型別。',
  /** Why the workspace schema could not be used for the types; shown under the result fallback note */
  'vision.export-types.schema-unavailable': '無法將工作區結構描述用於此查詢:{{message}}',
  /** Note shown when the types were derived from the fetched result instead of the schema */
  'vision.export-types.source.result':
    '由於無法依據工作區結構描述評估查詢,因此改從擷取的結果推斷。',
  /** Note shown when the types were derived from the workspace schema */
  'vision.export-types.source.schema': '從工作區結構描述推斷,方式與 sanity typegen 相同。',
  /** Shown when the schema cannot be evaluated and the shown result belongs to an older query */
  'vision.export-types.stale-result':
    '顯示的結果是針對不同的查詢或參數所擷取。請先擷取目前的查詢,以便有結果可用來推導型別。',
  /** Title of the dialog exporting TypeScript types for the result */
  'vision.export-types.title-typescript': '匯出 TypeScript',
  /** Title of the dialog exporting a Zod schema for the result */
  'vision.export-types.title-zod': '匯出 Zod',
  /** Button of a library function the query does not declare, which declares it at the top */
  'vision.functions.add': '加入查詢',
  /** Shown on a library function the query declares the same way */
  'vision.functions.declared': '在此查詢中',
  /** Lint action on a call of a library function the query does not declare */
  'vision.functions.editor.add-from-library': '宣告它',
  /** Note in a function's hover documentation: the API version it needs */
  'vision.functions.editor.api-version': '需要 API 版本 {{version}} 或更新版本',
  /** Detail of a completion for a custom function the query declares */
  'vision.functions.editor.completion-declared': '在此查詢中',
  /** Detail of a completion for a library function, which declares it too */
  'vision.functions.editor.completion-library': '來自您的函式庫',
  /** Note in the hover documentation of a custom function the query declares */
  'vision.functions.editor.declared-on': '自訂函式,宣告於第 {{line}} 行',
  /** Note in the hover documentation of the functions that only work in delta mode */
  'vision.functions.editor.delta-only':
    '僅適用於 delta 模式,webhook 和 Sanity Functions 會在該模式下執行其篩選條件',
  /** Button over a selected projection in the query editor, turning it into a custom function */
  'vision.functions.editor.extract': '擷取為函式',
  /** Note in the hover documentation of a library function the query does not declare */
  'vision.functions.editor.in-library': '在您的函式庫中,未在此查詢中宣告',
  /** Link at the end of a built-in function's hover documentation */
  'vision.functions.editor.reference': 'GROQ 函式參考',
  /** Explanation under the library heading in the Functions panel */
  'vision.functions.library.description':
    '儲存在此瀏覽器中,適用於專案的所有 dataset。自動完成會提供這些函式,而 lint 會建議宣告查詢所呼叫的函式。',
  /** Shown in the Functions panel while the library is empty */
  'vision.functions.library.empty': '儲存查詢中宣告的函式,以便在其他查詢中使用。',
  /** Heading of the functions library in the Functions panel */
  'vision.functions.library.title': '函式庫',
  /** Shown in the Functions panel while the query declares no custom functions */
  'vision.functions.query.empty':
    '在查詢頂端宣告自訂函式,或將游標放在投影(例如 author->{name})中,然後按下編輯器上方的擷取按鈕({{shortcut}})。',
  /** Heading of the functions the query declares in the Functions panel */
  'vision.functions.query.title': '在此查詢中',
  /** Removes a function from the library */
  'vision.functions.remove': '從函式庫移除',
  /** Button of a library function the query declares differently, which puts the library's version in */
  'vision.functions.replace': '在查詢中取代',
  /** Accessible name of a declared function in the Functions panel, which selects it in the editor */
  'vision.functions.reveal': '在編輯器中顯示 {{name}}',
  /** Button of a function the query declares that is not in the library yet */
  'vision.functions.save': '儲存到函式庫',
  /** Shown on a function the query declares the way the library has it */
  'vision.functions.saved': '已儲存',
  /** Button of a function the query declares differently from the library's version */
  'vision.functions.update': '更新函式庫',
  /** Button over the query editor that opens the bar writing a query from a description */
  'vision.generate.button': '生成',
  /** Closes the generate query bar */
  'vision.generate.close': '關閉',
  /** Explanation under the generate query field */
  'vision.generate.description':
    'Sanity Agent Actions 會根據您的描述和文件類型撰寫 GROQ,並由 Content Lake 檢查每次嘗試;每次嘗試會使用 1 個 AI 點數。它會取代此分頁的查詢並執行;在編輯器中復原即可還原先前的查詢。',
  /** Shown when no query could be generated, above the reason */
  'vision.generate.failed': '無法產生查詢',
  /** Accessible label of the description field in the generate query bar */
  'vision.generate.label': '查詢應取得什麼內容?',
  /** Opens the last rejected attempt, without running it, to fix it by hand */
  'vision.generate.open-anyway': '開啟最後一次嘗試',
  /** Placeholder of the description field in the generate query bar */
  'vision.generate.placeholder': '最近的 10 位作者,依姓氏再依名字排序',
  /** Shown while the first attempt at a query is written */
  'vision.generate.progress': '正在撰寫查詢…',
  /** Shown while a rejected attempt is retried */
  'vision.generate.progress-retry': '正在修正查詢(第 {{attempt}} 次嘗試,共 {{max}} 次)…',
  /** Button generating the query */
  'vision.generate.submit': '產生',
  /** Link at the bottom of a help popover, to the docs page about what it explains */
  'vision.help.read-docs': '閱讀文件',
  /** Heading of the explanation summary an AI improvement of the query followed, in the history */
  'vision.history.ai.explanation': '說明',
  /** In a history entry, what the AI was asked when it fitted the query to the document list */
  'vision.history.ai.fit-document-list': '已要求修改查詢,以便「文件」檢視能列出其結果',
  /** Heading of the lint findings Fix with AI was asked to fix, in the history */
  'vision.history.ai.lint-findings': 'Lint 發現的問題',
  /** Where a lint finding Fix with AI was asked to fix is, in the history */
  'vision.history.ai.lint-location': '第 {{line}} 行,第 {{column}} 列',
  /** Heading of the description the user wrote for Generate query or Edit with AI, in the history */
  'vision.history.ai.prompt': '提示',
  /** Heading of the explanation's suggestions an AI improvement made, in the history */
  'vision.history.ai.suggestions': '建議',
  /** Badge on a history entry the API CDN answered */
  'vision.history.cdn': 'API CDN',
  /** Badge on a history entry the API CDN answered from its cache */
  'vision.history.cdn-cache-hit': 'CDN 快取命中',
  /** A history entry whose result differs from the previous result, which is no longer kept */
  'vision.history.changed': '已變更',
  /**
   * Toggle on a history entry that shows how its request and result differ from the previous
   * successful fetch
   */
  'vision.history.changes': '變更',
  /** Shown instead of the changes when they could not be loaded or rendered */
  'vision.history.changes-failed': '無法顯示變更。',
  /** Button retrying to show the changes of a history entry */
  'vision.history.changes-retry': '重試',
  /** Above the changes of a history entry: the fetch they are compared with */
  'vision.history.compared-with': '與 {{time}} 的擷取結果比較',
  /**
   * Label of the diff of the GROQ query in the changes of a history entry an AI action wrote: the
   * query the action started from, and the one it wrote
   */
  'vision.history.diff.ai-query': 'AI 處理前後的查詢',
  /** Label of the diff of the GROQ params in a history entry's changes */
  'vision.history.diff.params': '參數',
  /** Label of the diff of the GROQ query in a history entry's changes */
  'vision.history.diff.query': '查詢',
  /** Instead of the query diff, when the two queries only differ in whitespace and line breaks */
  'vision.history.diff.query-formatting-only': '僅格式變更',
  /** Label of the diff of the query result in a history entry's changes */
  'vision.history.diff.result': '結果',
  /**
   * Label of the diff of the request URL in a history entry's changes: the API host, version and
   * dataset, and options such as the perspective
   */
  'vision.history.diff.url': '請求 URL',
  /** Empty state of the history panel */
  'vision.history.empty': '尚未擷取任何內容',
  /** Status label for a failed fetch in the history */
  'vision.history.failed': '失敗',
  /** Button putting the hidden fields back into the diff out of a history entry's changes */
  'vision.history.hide-hidden': '隱藏這些欄位',
  /** Next to a history entry's changes: the fields the diff leaves out */
  'vision.history.hiding': '正在隱藏 {{fields}}',
  /** A history entry whose result only differs from the previous one in hidden fields */
  'vision.history.only-hidden-changed': '僅隱藏欄位有變更',
  /** History reason: Edit with AI changed the tab's query as the user described, and ran it */
  'vision.history.reason.ai.edit': '已使用 AI 編輯',
  /** History reason: AI rewrote the query so its result lists documents, and ran it */
  'vision.history.reason.ai.fit-document-list': '已使用 AI 更新以符合文件列表',
  /** History reason: Fix with AI in the Lint panel fixed the query's lint findings, and ran it */
  'vision.history.reason.ai.fix-lint': '已使用 AI 修正 Lint 問題',
  /** History reason: Generate query wrote a query from the user's description, and ran it */
  'vision.history.reason.ai.generate': '已使用 AI 產生',
  /** History reason: Improve query made the explanation's suggestions to the query, and ran it */
  'vision.history.reason.ai.improve': '已根據說明使用 AI 改進',
  /** History reason: a tab opened with a generated query fetched it */
  'vision.history.reason.generated': '已產生的查詢',
  /** History reason: a link to the tool named a query URL, which opened in a tab and ran */
  'vision.history.reason.link': '已開啟連結',
  /** History reason: a live event matched the query's sync tags */
  'vision.history.reason.live': '即時更新',
  /** History reason: the live connection asked every client to refetch */
  'vision.history.reason.live-restart': '即時連線已重新啟動',
  /** History reason: a saved query was loaded into a tab that refetches automatically */
  'vision.history.reason.load': '已載入查詢',
  /** History reason: the fetch button was pressed */
  'vision.history.reason.manual': '擷取按鈕',
  /** History reason: dataset, API version or perspective changed while refetching automatically */
  'vision.history.reason.options': '選項已變更',
  /** History reason: a query URL was pasted into the tab, which runs it */
  'vision.history.reason.paste': '已貼上 URL',
  /** History reason: a tab that refetches automatically was opened again, or the studio reloaded */
  'vision.history.reason.resume': '已恢復自動重新擷取',
  /** History reason: the keyboard shortcut was used */
  'vision.history.reason.shortcut': '鍵盤快速鍵',
  /** A history entry whose result is the same as the previous result, for a changed request */
  'vision.history.same-result': '結果相同',
  /** Button showing the hidden fields in a history entry's changes */
  'vision.history.show-hidden': '顯示',
  /** Next to a history entry's changes while the hidden fields are shown */
  'vision.history.showing-hidden': '顯示 {{fields}}(預設為隱藏)',
  /** A history entry whose result, or the previous one, is too large to compare */
  'vision.history.too-large': '太大,無法比較',
  /** A history entry whose result is the same as the previous result */
  'vision.history.unchanged': '沒有變更',
  /** Shown in the Lint panel while the query has no lint findings */
  'vision.lint.empty':
    '沒有 Lint 發現。GROQ linter 在您輸入時偵測到的查詢問題會列於此處;選取其中一項即可在編輯器中選取。',
  /** Button in the Lint panel that fixes the listed problems with Agent Actions */
  'vision.lint.fix': '使用 AI 修正',
  /** Shown when the lint problems could not be fixed, above the reason */
  'vision.lint.fix.failed': '無法修正這些問題',
  /** Opens the last rejected fix, without running it, to finish by hand */
  'vision.lint.fix.open-anyway': '開啟上一次嘗試',
  /** Shown while the fixed query is written */
  'vision.lint.fix.progress': '正在修正查詢…',
  /** Button in the Lint panel when every listed problem has a suggestion, which it writes in place without Agent Actions */
  'vision.lint.fix.suggestions': '套用建議',
  /** Where a lint finding sits in the query, shown under its message */
  'vision.lint.position': '第 {{line}} 行,第 {{column}} 列',
  /** Where a lint finding caused by a param's value is: the param, and the item in it (`type`, `types[1]`) */
  'vision.lint.position-param': '參數 · {{param}}',
  /** Severity badge of a lint finding */
  'vision.lint.severity.error': '錯誤',
  /** Severity badge of a lint finding */
  'vision.lint.severity.hint': '提示',
  /** Severity badge of a lint finding */
  'vision.lint.severity.info': '資訊',
  /** Severity badge of a lint finding */
  'vision.lint.severity.warning': '警告',
  /** Lint action writing the type, field or operator a schema finding suggests */
  'vision.lint.use-suggestion': '使用 {{suggestion}}',
  /** Button in the request column's action bar that refetches automatically */
  'vision.live.button': '即時擷取',
  /** Tooltip of the Live button while automatic refetching is off */
  'vision.live.button.start': '每當結果中的文件變更時重新擷取',
  /** Tooltip of the Stop live button, while the tab refetches automatically */
  'vision.live.button.stop':
    '停止在結果中的文件變更時擷取。對於不受文件變更影響的結果(例如 now()),仍可按需擷取',
  /** Error shown when the live connection breaks */
  'vision.live.error': '即時更新已中斷連線:{{message}}',
  /** The Live fetch button while the tab refetches automatically, stopping it */
  'vision.live.stop': '停止即時',
  /** Button in the Mutate panel adding a mutation to the list */
  'vision.mutate.add': '新增 mutation',
  /** Adds a mutation creating a document, with the type of the result's first document */
  'vision.mutate.add.create': '建立文件',
  /** Adds a mutation deleting a document, its ID to fill in */
  'vision.mutate.add.delete': '刪除文件',
  /** Adds a mutation deleting the documents of the shown result */
  'vision.mutate.add.delete-result': '刪除結果中的文件',
  /** Adds a mutation patching a document, its ID to fill in */
  'vision.mutate.add.patch': '修補文件',
  /** Adds a mutation patching the documents of the shown result */
  'vision.mutate.add.patch-result': '修補結果中的文件',
  /** Shown once the mutations were applied */
  'vision.mutate.applied': undefined, // 'Applied to {{dataset}} in transaction {{transactionId}}. Documents changed: {{count}}.'
  /** Button applying the mutations a dry run showed */
  'vision.mutate.apply': '套用至 {{dataset}}',
  /** Heading of the error shown when applying the mutations failed */
  'vision.mutate.apply-failed': '未能套用變更',
  /** Next to Apply while the mutations as they are have had no dry run */
  'vision.mutate.apply-needs-preview': '套用會送出試運行所顯示的內容:請先執行一次試運行。',
  /** Option giving array items without a _key one */
  'vision.mutate.auto-keys': '為沒有 _key 的陣列項目加上 _key',
  /** Under the option giving array items a _key */
  'vision.mutate.auto-keys.description': 'Studio 需要每個陣列項目都有 _key 才能進行編輯。',
  /** Button showing a document's changes in the dry run */
  'vision.mutate.changes': '變更',
  /** Shown instead of a document's changes when they could not be loaded or rendered */
  'vision.mutate.changes-failed': '無法顯示變更。',
  /** Button retrying to show a document's changes */
  'vision.mutate.changes-retry': '重試',
  /** What the Mutate panel does */
  'vision.mutate.description':
    '以 Mutations API 接受的格式,在清單中撰寫 mutation:create、createOrReplace、createIfNotExists、delete 和 patch,可依 ID 或 GROQ 查詢指定。試運行會顯示這些 mutation 對每份文件的影響,且不會更改任何內容;套用則會以您的帳號,在單一交易中將它們寫入 dataset。',
  /** What the API says went wrong with one of the mutations */
  'vision.mutate.failure-item': 'Mutation {{index}}:{{message}}',
  /** Tooltip and accessible label of the button opening the generate mutations field */
  'vision.mutate.generate.button': '產生 mutation',
  /** Explanation under the generate mutations field */
  'vision.mutate.generate.description':
    'Sanity Agent Actions 會根據您的描述、結果中的文件及其類型來撰寫 mutation,並以試運行檢查每次嘗試;每次嘗試會使用一點 AI 額度。產生的內容會取代此處的 mutation,您可以用復原還原原內容;在您套用之前不會寫入任何資料。',
  /** Shown when no mutations could be generated, above the reason */
  'vision.mutate.generate.failed': '無法產生 mutation',
  /** Accessible label of the description field in the generate mutations bar */
  'vision.mutate.generate.label': '這些 mutation 應該做什麼?',
  /** Placeholder of the description field in the generate mutations bar */
  'vision.mutate.generate.placeholder': '將結果中文件的標題改為 foobar',
  /** Shown while the first attempt at the mutations is written */
  'vision.mutate.generate.progress': '正在撰寫 mutation…',
  /** Shown while an attempt the dry run turned down is retried */
  'vision.mutate.generate.progress-retry':
    '正在修正 mutation(第 {{attempt}} 次嘗試,共 {{max}} 次)…',
  /** Under the dry run: the fields the diffs leave out */
  'vision.mutate.hiding': '與「歷程記錄」相同,變更中省略了 {{fields}}。',
  /** Shown when the mutations are not valid JSON */
  'vision.mutate.invalid-json': 'Mutation 不是有效的 JSON:{{message}}',
  /** Shown when a mutation does not name exactly one thing to do */
  'vision.mutate.invalid-mutation':
    'Mutation {{index}} 必須恰好包含 create、createOrReplace、createIfNotExists、delete 或 patch 其中之一。',
  /** Label of the mutations editor */
  'vision.mutate.mutations': 'Mutation',
  /** The dry run touched no documents */
  'vision.mutate.no-documents': '這些 mutation 不會影響任何文件。',
  /** Shown when the JSON is not a list of mutations */
  'vision.mutate.not-a-list':
    '請撰寫一個 mutation 清單、單一 mutation,或包含 mutation 清單的請求本文。',
  /** Under the dry run when it touched more documents than it compares */
  'vision.mutate.not-shown': undefined, // 'Documents also touched, not compared here: {{count}}'
  /** A document the mutations create */
  'vision.mutate.operation.create': '建立',
  /** A document the mutations delete */
  'vision.mutate.operation.delete': '刪除',
  /** A document the mutations touch without changing its content */
  'vision.mutate.operation.none': '無變更',
  /** A document the mutations change */
  'vision.mutate.operation.update': '更新',
  /** Button running the mutations as a dry run */
  'vision.mutate.preview': '試運行',
  /** Heading of the error shown when the dry run failed */
  'vision.mutate.preview-failed': '試運行失敗',
  /** Heading of the dry run's outcome */
  'vision.mutate.preview-heading': '試運行',
  /** Shown over a dry run made for other mutations, another dataset or other options */
  'vision.mutate.stale': '在此次試運行之後,mutation、dataset 或選項已變更。請重新執行以套用變更。',
  /** How many documents the dry run changes and leaves as they are */
  'vision.mutate.summary': '已變更:{{changed}} · 未變更:{{unchanged}}',
  /** In the Response panel: whether a cache answered the query */
  'vision.network.cache': '快取',
  /** The API CDN answered from its cache */
  'vision.network.cache.hit': '命中',
  /** Under the details of a CDN cache hit */
  'vision.network.cache.hit-explained':
    'CDN 以其已快取的回應作答,該回應來自離您較近的位置;查詢並未送達 API。',
  /** The API CDN answered with a response this session had not seen */
  'vision.network.cache.miss': '未命中(就此工作階段所能判斷)',
  /** The API answered, which caches nothing */
  'vision.network.cache.none': '無,API 對每個請求都回應最新內容',
  /** In the Response panel: the round trip, from sending the query to the end of the response */
  'vision.network.end-to-end-time': '端對端時間',
  /** In the Response panel: the endpoint that answered */
  'vision.network.endpoint': '回應來源',
  /** The live API answered */
  'vision.network.endpoint.api': 'API',
  /** The API CDN answered */
  'vision.network.endpoint.cdn': 'API CDN',
  /** In the Response panel: the time the query took on the server */
  'vision.network.execution-time': '執行時間',
  /** In the Response panel: the HTTP method the query was sent with */
  'vision.network.method': '方法',
  /** The query and its params went in the URL */
  'vision.network.method.get': 'GET,查詢與參數置於 URL 中',
  /** The query and its params went in the request body */
  'vision.network.method.post': 'POST,查詢與參數以 JSON 本文傳送',
  /** Under the method of a POST request: why the query was not sent in the URL */
  'vision.network.method.post-explained':
    '作為搜尋參數時,查詢與參數共 {{size}} 個字元;達到 {{limit}} 個字元起,@sanity/client 會改以 JSON 本文傳送,因為 API 會限制 URL 的長度。選項仍保留在 URL 中。',
  /** In the Response panel: the region the query ran in */
  'vision.network.region': '查詢執行區域',
  /** The response did not say where the query ran */
  'vision.network.region.unknown': '未回報',
  /**
   * In the Response panel: the round trip and the time on the server
   * @deprecated no longer in use
   */
  'vision.network.timing': '時間',
  /** In the Response panel: the trace of the request, for Sanity support */
  'vision.network.trace': '追蹤 ID',
  /** Tooltip next to the endpoint in the Response panel while queries go to the API */
  'vision.network.use-cdn-hint': '在「選項」中開啟「使用 API CDN」，即可透過 CDN 傳送查詢。',
  /** Names the info button that shows how to send queries through the API CDN */
  'vision.network.use-cdn-hint.label': '關於 API CDN',
  /** Label of the browser's marker on the Response panel's globe, placed from its time zone */
  'vision.network.you': '您',
  /** Heading of the API version list's dated versions, below its Today option */
  'vision.options.api-version.dated': '日期版本',
  /** Under vX in the API version list */
  'vision.options.api-version.experimental': '實驗性',
  /** Under v1 in the API version list */
  'vision.options.api-version.legacy': '舊版，不建議使用',
  /** Under the first option of the API version list, which is today's date */
  'vision.options.api-version.today': '今天',
  /** Under the API version content variants need, in the API version list */
  'vision.options.api-version.variants': '變體所需',
  /** The first and default option of the dataset, perspective and variant menus, which follows the workspace and navbar */
  'vision.options.auto': '自動',
  /** What a picker's button shows while Auto is selected; the name is what Auto resolves to */
  'vision.options.auto.button': '自動（{{name}}）',
  /** Label of the Options field that holds the API CDN switch */
  'vision.options.caching-label': '快取',
  /** Under the dataset menu's Auto option: the workspace's dataset, which it follows */
  'vision.options.dataset.auto.subtitle': '工作區 dataset：{{dataset}}',
  /** Shown in the dataset menu when the search matches no dataset */
  'vision.options.dataset.no-matches': '沒有符合的 dataset',
  /** Heading of the dataset menu's datasets no workspace of this project uses */
  'vision.options.dataset.other-datasets': '其他 dataset',
  /** Placeholder of the search field at the top of the dataset menu */
  'vision.options.dataset.search-placeholder': '搜尋 dataset',
  /** Heading of the dataset menu's datasets the other workspaces of this project use */
  'vision.options.dataset.workspace-datasets': '工作區 dataset',
  /** Label for the "Include content source map" switch */
  'vision.options.include-source-map': '包含內容來源對應',
  /** Description for the "Include content source map" switch, in its info tooltip */
  'vision.options.include-source-map.description':
    '將 resultSourceMap 加入回應，並顯示在「內容來源對應」分頁中。',
  /** Under the perspective menu's Auto option; the name is the navbar's perspective */
  'vision.options.perspective.auto.subtitle': '跟隨 Studio：{{name}}',
  /** Under the perspective menu's API default option while the API version does not parse */
  'vision.options.perspective.default.subtitle': '以 API 版本的預設值為準',
  /**
   * Under the perspective menu's API default option: the perspective the API applies to a query
   * without one, for the selected API version
   */
  'vision.options.perspective.default.subtitle-for-version':
    '在 API 版本 {{apiVersion}} 中預設為 {{perspective}}',
  /** Names the help button beside the perspective menu, which explains perspectives */
  'vision.options.perspective.help': '關於 perspective',
  /** Heading of the perspective menu's group of perspectives only Vision offers */
  'vision.options.perspective.more': '更多 perspective',
  /** Shown in the perspective menu when the search matches no perspective */
  'vision.options.perspective.no-matches': '沒有符合的 perspective',
  /**
   * Notice in Options while the API version is too old for any perspective, so queries go out
   * without one. The perspective is named as the perspective select names it; the required
   * version is the first one that takes perspectives.
   */
  'vision.options.perspective.not-sent':
    '未傳送 {{perspective}} perspective:API 版本 {{apiVersion}} 不支援 perspective,因此查詢將在沒有 perspective 的情況下執行。請使用 {{requiredApiVersion}} 或更新版本以套用。',
  /**
   * Notice in Options while the API version is too old for release perspectives (a pinned
   * release, scheduled drafts), so queries go out without a perspective. The required version is
   * the first one that takes releases in a perspective.
   */
  'vision.options.perspective.not-sent-release':
    '未傳送 {{perspective}} perspective:API 版本 {{apiVersion}} 不支援 release perspective,因此查詢將在沒有 perspective 的情況下執行。請使用 {{requiredApiVersion}} 或更新版本以套用。',
  /** Under the perspective menu's raw option */
  'vision.options.perspective.raw.subtitle': '所有文件皆依儲存狀態顯示,包含草稿與版本',
  /** Placeholder of the search field at the top of the perspective menu */
  'vision.options.perspective.search-placeholder': '搜尋 perspective',
  /** Label of the switch that sends queries to the API CDN */
  'vision.options.use-cdn': '使用 API CDN',
  /** Note in the API CDN switch's info tooltip while the studio signs in with a cookie */
  'vision.options.use-cdn.anonymous':
    '此 studio 使用 cookie 讓您登入,而 API CDN never 會收到 cookie:它會以匿名訪客的身分回應,僅顯示公開 dataset 的內容。',
  /**
   * Why the API CDN is asked for but not used: the perspective is the one the perspective
   * select shows, such as "Global (drafts)"
   */
  'vision.options.use-cdn.blocked':
    'API CDN 不提供草稿或 release,因此使用 {{perspective}} perspective 的查詢會傳送至 API。使用 published 或 raw 時則會使用 CDN。',
  /** Heading of the notice shown while the perspective keeps queries off the API CDN */
  'vision.options.use-cdn.blocked.title': '查詢會傳送至 API,而非 CDN',
  /** Description of the API CDN switch, in its info tooltip */
  'vision.options.use-cdn.description':
    '將查詢傳送至 API CDN,類似 @sanity/client 中的 useCdn: true,適用於 published 與 raw perspective:草稿與 release 一律傳送至 API。其回應最多會快取一分鐘;回應來自快取時,Response 面板會顯示提示。',
  /** The short line under the API CDN switch; the rest is in its tooltip */
  'vision.options.use-cdn.summary': '快取回應,適用於 published 與 raw',
  /** Button in the API CDN notice switching the tab to the published perspective */
  'vision.options.use-cdn.use-published': '使用 published perspective',
  /** Label of the variant field */
  'vision.options.variant-label': '變體',
  /** Under the variant menu's Auto option; the name is the navbar's variant */
  'vision.options.variant.auto.subtitle': '跟隨 studio:{{name}}',
  /** Under the variant menu's Auto option while the navbar has no variant selected */
  'vision.options.variant.auto.subtitle-none': '跟隨 studio,目前未選取任何變體',
  /** Variant option sending no variant */
  'vision.options.variant.none': '無',
  /** Under the variant menu's None option */
  'vision.options.variant.none.subtitle': '不使用變體進行查詢',
  /**
   * Accessible name of the chip in the request column's action bar while the tab queries another
   * dataset than the workspace; the chip shows a database icon and the dataset name
   */
  'vision.overrides.dataset.button': 'Dataset {{dataset}}',
  /** Tooltip of the dataset override chip */
  'vision.overrides.dataset.tooltip':
    'Dataset {{dataset}} 與工作區的 dataset {{workspaceDataset}} 不同。選取即可在選項中變更。',
  /**
   * Accessible name of the chip in the request column's action bar while the tab's perspective
   * differs from the navbar's; the chip shows the perspective menu's icon and the perspective name
   */
  'vision.overrides.perspective.button': 'Perspective {{perspective}}',
  /** Tooltip of the perspective override chip; both names as the perspective select shows them */
  'vision.overrides.perspective.tooltip':
    'Perspective {{perspective}} 與全域 perspective {{globalPerspective}} 不同。選取即可在選項中變更。',
  /** Chip in the request column's action bar while the tab sends no variant but the navbar has one */
  'vision.overrides.variant.button': '無變體',
  /** Tooltip of the variant override chip */
  'vision.overrides.variant.tooltip':
    '查詢不傳送變體,與全域變體 {{variant}} 不同。選取即可在選項中變更。',
  /** Accessible label for collapsing a bottom panel */
  'vision.panel.collapse': '收合面板',
  /** Label of the Delta tab in the response panel, which tests the query in delta mode */
  'vision.panel.delta': 'Delta',
  /** Accessible label for expanding a bottom panel */
  'vision.panel.expand': '展開面板',
  /** Label of the "Explain" tab in the response panel: the query plan and an explanation */
  'vision.panel.explain': '說明',
  /** Label of the Functions tab in the request panel */
  'vision.panel.functions': '函式',
  /** Label of the "History" tab in the response panel */
  'vision.panel.history': '歷史記錄',
  /** Label of the "Lint" tab in the request panel, listing the query's lint findings */
  'vision.panel.lint': 'Lint',
  /** Label of the Lint tab when the query has findings. `count` is how many */
  'vision.panel.lint-count': undefined, // 'Lint ({{count}})'
  /** Label of the Mutate tab in the response panel, which runs and applies mutations */
  'vision.panel.mutate': '變更',
  /** Label of the "Options" panel in the request column */
  'vision.panel.options': '選項',
  /** Label of the "Response" tab in the response panel */
  'vision.panel.response': '回應',
  /** Label of the "Content Source Map" tab in the response panel */
  'vision.panel.source-map': 'Content Source Map',
  /** Button adding an item to a list param in the params form */
  'vision.params-form.add-item': '新增項目',
  /** Placeholder of a params form field that takes any JSON value */
  'vision.params-form.any-placeholder': '任何 JSON 值;其他文字會以字串傳送',
  /** Accessible label of the button setting a param the query treats as optional to null */
  'vision.params-form.clear': '將 ${{name}} 設為 null',
  /** Accessible label of the info icon showing a params form field's type and usages */
  'vision.params-form.details': '關於 ${{name}}',
  /** Shown in the params form when the query uses no params */
  'vision.params-form.empty': '此查詢未使用任何參數。其中的每個 $name 都會在此顯示一個欄位。',
  /** Shown in the params form while the params JSON cannot be parsed */
  'vision.params-form.invalid-json': '參數不是有效的 JSON。請在 JSON 檢視中修正後,再於此處編輯。',
  /** A boolean param's value is not true or false; it is sent anyway */
  'vision.params-form.invalid.boolean': '不是 true 或 false;將以 {{value}} 傳送',
  /** A document type param's value is not a document type of the workspace; it is sent anyway */
  'vision.params-form.invalid.document-type': '不是此工作區中的文件類型;仍會傳送',
  /** A whole number param (a slice bound, a count, a field of whole numbers) holds a fraction */
  'vision.params-form.invalid.integer': '不是整數;仍會傳送',
  /** A list param's value is not a list; it is sent anyway */
  'vision.params-form.invalid.list': '不是列表;將以 {{value}} 傳送',
  /** A number param's value is above the largest value the query or the schema takes */
  'vision.params-form.invalid.max': '大於 {{max}};仍會傳送',
  /** A number param's value is below the smallest value the query or the schema takes */
  'vision.params-form.invalid.min': '小於 {{min}};仍會傳送',
  /** A number param's value is not a number; it is sent anyway */
  'vision.params-form.invalid.number': '不是數字;將以文字傳送',
  /** A param's value is not one of the values the schema allows; it is sent anyway */
  'vision.params-form.invalid.option': '不是已知的值之一;仍會傳送',
  /** A text param's value is not text; it is sent anyway */
  'vision.params-form.invalid.string': '不是文字;將以 {{value}} 傳送',
  /** Accessible label of an item input of a list param in the params form */
  'vision.params-form.item-label': '${{name}},第 {{index}} 項',
  /** Placeholder of an item input of a list param in the params form */
  'vision.params-form.item-placeholder': '項目',
  /**
   * Shown under a list param in the Form view when it has more items than the form renders.
   * Switch to the JSON view to edit the rest.
   */
  'vision.params-form.list-truncated': undefined, // 'Showing the first {{shown}} of {{count}} items. Switch to JSON to edit the rest.'
  /** Shown in the params form when the workspace schema could not be read */
  'vision.params-form.no-schema': '類型僅來自查詢:無法讀取工作區結構描述。',
  /** Shown in the params form while the params JSON is valid but not an object, such as a list; fields would replace it */
  'vision.params-form.not-an-object':
    '這些參數不是 JSON 物件,因此會以 {} 傳送。請在 JSON 檢視中將其改為物件,才能在此編輯。',
  /** Placeholder of a params form field without a value, and the state of an unset boolean */
  'vision.params-form.not-set': '未設定',
  /** Placeholder of a params form field whose param is null; typing sends text instead */
  'vision.params-form.null': 'null',
  /** Accessible label of the preview of an object param, which opens a dialog to edit its keys */
  'vision.params-form.object.edit': '編輯 {{name}}',
  /** In the dialog of an object param whose keys are neither read by the query nor set */
  'vision.params-form.object.empty': '查詢未讀取此參數的任何鍵。請使用參數 JSON 新增。',
  /** Button removing a param the query does not use from the params */
  'vision.params-form.remove': '移除',
  /** Button removing every param the query does not use from the params */
  'vision.params-form.remove-all': '全部移除',
  /** Accessible label of the button removing an item from a list param */
  'vision.params-form.remove-item': '移除項目',
  /** Tooltip of the alert icon of a params form field whose param has no value */
  'vision.params-form.required': '在此參數有值之前,查詢會失敗',
  /** Shown in the params form when the query does not parse */
  'vision.params-form.syntax-error': '查詢無法解析,因此列出的參數不含類型。',
  /** In the details tooltip of a params form field: the type of value the query expects */
  'vision.params-form.type-detail': '類型:{{type}}',
  /** Type hint of a params form field: any JSON value */
  'vision.params-form.type.any': '任何 JSON 值',
  /** Type hint of a params form field: true or false */
  'vision.params-form.type.boolean': 'true 或 false',
  /** Type hint of a params form field: an ISO 8601 date and time */
  'vision.params-form.type.datetime': '日期與時間 (ISO 8601)',
  /** Type hint of a params form field: a document ID */
  'vision.params-form.type.document-id': '文件 ID',
  /** Type hint of a params form field: one of the workspace's document types */
  'vision.params-form.type.document-type': '文件類型',
  /** Type hint of a params form field: a whole number */
  'vision.params-form.type.integer': '整數',
  /** Type hint of a params form field: a list of values */
  'vision.params-form.type.list': '清單,每項為 {{type}}',
  /** Type hint of a params form field: a number with a largest value */
  'vision.params-form.type.max': '{{type}},最大 {{max}}',
  /** Type hint of a params form field: a number with a smallest value */
  'vision.params-form.type.min': '{{type}},最小 {{min}}',
  /** Type hint of a params form field: a number */
  'vision.params-form.type.number': '數字',
  /** Type hint of a params form field: an object whose keys the query reads */
  'vision.params-form.type.object': '物件',
  /** Type hint of a params form field: one of the values the schema allows */
  'vision.params-form.type.options': undefined, // '{{type}}, one of {{count}} values'
  /** Type hint of a params form field: a number between a smallest and a largest value */
  'vision.params-form.type.range': '{{type}},從 {{min}} 到 {{max}}',
  /** Type hint of a params form field: text */
  'vision.params-form.type.string': '文字',
  /** Accessible label of the info icon by the unused params heading, about where types come from */
  'vision.params-form.types-details': '關於參數類型',
  /** Heading of the params the query does not use, listed in the params form */
  'vision.params-form.unused': '查詢未使用',
  /** Before the expressions that use a param, in the params form */
  'vision.params-form.used-in': '使用於',
  /** Accessible label of the `…` menu next to the params view tabs */
  'vision.params.actions': '參數操作',
  /** Accessible label of the button next to the params view tabs that copies the params */
  'vision.params.copy': '複製參數',
  /** Accessible name of the params JSON editor */
  'vision.params.editor': '查詢參數,JSON',
  /** Menu item in the params `…` menu exporting TypeScript types for the params */
  'vision.params.export-typescript': '匯出 TypeScript…',
  /** Tooltip of the params export menu items when the query uses no params */
  'vision.params.export-unavailable': '查詢未使用任何可匯出類型的參數',
  /** Menu item in the params `…` menu exporting a Zod schema for the params */
  'vision.params.export-zod': '匯出 Zod…',
  /** Note at the top of the dialog exporting types for the params */
  'vision.params.export.source':
    '根據查詢使用各參數的方式,對照工作區 schema 推斷,與參數表單的類型推斷方式相同。',
  /** Shown in the params export dialog when the workspace schema could not be read */
  'vision.params.export.source-no-schema':
    '根據查詢使用各參數的方式推斷。無法讀取工作區 schema,因此與欄位比較的參數僅能依查詢所示的程度來定義類型。',
  /** Caution in the params export dialog when the query does not parse */
  'vision.params.export.syntax-error':
    '查詢無法解析,因此在可解析之前,其參數的類型會被視為 unknown。',
  /** Title of the dialog exporting TypeScript types for the params */
  'vision.params.export.title-typescript': '將參數匯出為 TypeScript',
  /** Title of the dialog exporting a Zod schema for the params */
  'vision.params.export.title-zod': '將參數匯出為 Zod',
  /** Accessible label of the button next to the params view menu that reformats the params JSON */
  'vision.params.format': '格式化參數',
  /** Accessible label of the params view dropdown, with the view it shows such as JSON */
  'vision.params.view.button': '參數編輯方式:{{view}}',
  /** Menu item editing the params as a form inferred from the query */
  'vision.params.view.form': '表單',
  /** Menu item editing the params as JSON */
  'vision.params.view.json': 'JSON',
  /** Accessible label of the menu switching how the params are edited */
  'vision.params.view.label': '參數編輯方式',
  /** Toast shown after a query URL was pasted and loaded into the tab */
  'vision.paste.parsed': '已從貼上的 URL 載入查詢',
  /** Toast shown after a curl command for a query was pasted and loaded into the tab */
  'vision.paste.parsed-curl': '已從貼上的 cURL 指令載入查詢',
  /** Toast shown when a pasted URL used a content variant the tab does not send */
  'vision.paste.unavailable-variant':
    '貼上的 URL 使用了「{{variant}}」變體;請在導覽列中選取它,以使用該變體執行查詢。',
  /** Toast shown when the dataset of a pasted URL is not available here */
  'vision.paste.unknown-dataset':
    '貼上的 URL 中的 dataset「{{dataset}}」在此處無法使用,將保留目前的 dataset。',
  /** Toast shown when the perspective of a pasted URL cannot be used */
  'vision.paste.unsupported-perspective': '此處不支援貼上網址中的 perspective，將保留目前的設定。',
  /** Toast shown when a pasted URL used a content variant, but this workspace has variants switched off */
  'vision.paste.variants-disabled':
    '貼上的網址使用了「{{variant}}」變體；此工作區已關閉變體功能，因此查詢將不含該變體執行。',
  /** Accessible label for the query actions menu */
  'vision.query.actions': '查詢操作',
  /** Tooltip when automatic refetching is not available for the API version */
  'vision.query.auto-refetch.unsupported': '自動重新擷取需要 API 版本 v2021-03-25 或更新版本。',
  /** Accessible label of the button in the query editor's corner that copies the query */
  'vision.query.copy': '複製查詢',
  /** Accessible name of the query editor */
  'vision.query.editor': 'GROQ 查詢',
  /** Menu item opening the export query dialog */
  'vision.query.export': '匯出查詢…',
  /** Accessible label of the button in the query editor's corner that reformats the query */
  'vision.query.format': '格式化查詢',
  /** Toast shown when the query could not be reformatted */
  'vision.query.prettify.failed': '無法格式化查詢',
  /** The Fetch button while a fetch is running, stopping it; paired with Stop live */
  'vision.query.stop': '停止',
  /** Tooltip and accessible label of the Stop button, which stops the running fetch only */
  'vision.query.stop.description': '停止擷取',
  /**
   * Button next to Fetch in the classic tool that switches to the redesigned one
   * @deprecated no longer in use
   */
  'vision.redesign.try': '試用新版設計',
  /**
   * Tooltip of the button next to Fetch in the classic tool that switches to the redesign
   * @deprecated no longer in use
   */
  'vision.redesign.try.description':
    '切換至重新設計的 Vision（測試版）。您可隨時從其側邊欄切換回來。',
  /** Empty state of the response panel before anything was fetched */
  'vision.response.empty': '尚未擷取任何內容',
  /** Label for the payload size in the response tab */
  'vision.response.payload-size': '負載大小',
  /** Label for the sync tags in the response tab */
  'vision.response.sync-tags': '同步標籤',
  /** Shown when the response carried no sync tags */
  'vision.response.sync-tags.none': '回應中沒有同步標籤',
  /** Tooltip of a sync tag that stands for the whole of another dataset, read through a cross-dataset reference */
  'vision.response.sync-tags.other-dataset':
    '此標籤涵蓋整個 dataset「{{dataset}}」，是透過跨 dataset 參照讀取。使用 Sanity Live 或即時擷取時，該 dataset 中的任何變更都會觸發重新擷取。',
  /** Under the sync tags when some of them stand for nothing the lookup could find */
  'vision.response.sync-tags.partly-resolved': undefined, // '{{count}} of {{total}} sync tags could not be resolved and are shown as they came.'
  /** Under the sync tags when looking up what they stand for failed */
  'vision.response.sync-tags.resolve-failed': '無法解析同步標籤：{{message}}',
  /** Under the sync tags while the lookup of what they stand for is running */
  'vision.response.sync-tags.resolving': '正在解析同步標籤…',
  /** Tooltip of the Sync tags label while it shows what the tags stand for */
  'vision.response.sync-tags.show-raw': '依原樣顯示同步標籤',
  /** Tooltip of the Sync tags label while it shows the tags as they came */
  'vision.response.sync-tags.show-resolved': '顯示同步標籤所代表的內容',
  /** Tooltip of a sync tag the lookup could not resolve */
  'vision.response.sync-tags.unresolved':
    '未解析：在查詢比對或讀取的類型、slug、文件或 dataset 中，沒有任何項目在查找的 {{budget}} 次探測內對應此標籤。',
  /** Tooltip of the sync tag that stands for the whole dataset, the `*` or `ALL` tag */
  'vision.response.sync-tags.wildcard':
    '此標籤涵蓋整個 dataset。使用 Sanity Live 或即時擷取時，dataset 中的任何變更都會觸發重新擷取。',
  /** Under the query URL when the request went out as a POST body rather than that URL */
  'vision.response.url.sent-as-post':
    '已以 POST 內容傳送：查詢與參數過長，無法放入網址，因此 @sanity/client 以 JSON 傳送。將此網址貼到 Vision 仍可載入該查詢。',
  /** Toast shown after the whole result was copied from the result tree or graph */
  'vision.result.copied': '結果已複製到剪貼簿',
  /** Toast shown after a value in the result was copied, with its path such as [0].author.name */
  'vision.result.copied-value': '已複製 {{path}}',
  /**
   * Button in the result's action bar copying the result as JSON
   * @deprecated no longer in use
   */
  'vision.result.copy': '複製結果',
  /** Button next to each property in the result tree, copying its value */
  'vision.result.copy-value': '複製值',
  /** Toast confirming the document list copied a document's ID */
  'vision.result.documents.copied-id': '已複製 {{id}}',
  /** Button on a row of the document list copying the document's ID */
  'vision.result.documents.copy-id': '複製 ID',
  /** Empty state of a document list whose result lists no documents */
  'vision.result.documents.empty': '結果中沒有文件',
  /** Button in the document list that has Agent Actions change the query for the list to show it */
  'vision.result.documents.fit': '使用 AI 更新查詢',
  /** Shown beside the button over a list whose rows lack attributes the list shows, which it names */
  'vision.result.documents.fit.description':
    '這些列沒有 {{fields}}。Agent Actions 可以將它們加入查詢,同時保留其篩選條件與註解;每次嘗試會使用一個 AI 點數。',
  /** Shown under the expected shape when the result is not a document list */
  'vision.result.documents.fit.description-invalid':
    'Agent Actions 可以修改查詢以列出文件,同時保留其篩選條件與註解;每次嘗試會使用一個 AI 點數。',
  /** Shown when the query could not be changed for the document list, above the reason */
  'vision.result.documents.fit.failed': '無法更新查詢',
  /** Shown while the first attempt at the query for the document list is written */
  'vision.result.documents.fit.progress': '正在更新清單的查詢…',
  /** Shown when some items of the result have no _id, with how many and how many items there are */
  'vision.result.documents.invalid.missing-id': undefined, // '{{count}} of {{total}} items have no _id, so Documents cannot list them. _id is required. _type, title, subtitle and media are optional. Expected shape:'
  /** Shown when the result is not an array, so Documents cannot list it */
  'vision.result.documents.invalid.not-array':
    '此結果不是陣列,因此 Documents 無法列出。_id 為必填。_type、title、subtitle 和 media 為選填。預期的結構:',
  /** Button on a row of the document list opening the document in a new browser tab */
  'vision.result.documents.open-new-tab': '在新分頁中開啟',
  /** Tooltip and accessible label of the button after an `_id` or `_ref` in the result tree, opening that document */
  'vision.result.edit-document': '編輯文件',
  /** Accessible name of the read-only editor showing the result as JSON */
  'vision.result.editor': '結果,JSON',
  /** Empty state of the result view */
  'vision.result.empty': '執行查詢即可在此查看結果',
  /** Menu item saving the result as a CSV file */
  'vision.result.export-csv': '另存為 CSV…',
  /** Menu item saving the result as a JSON file */
  'vision.result.export-json': '另存為 JSON…',
  /** Menu item opening the TypeScript export dialog */
  'vision.result.export-typescript': '匯出 TypeScript…',
  /** Menu item opening the Zod export dialog */
  'vision.result.export-zod': '匯出 Zod…',
  /** Button on a graph node hiding the objects and arrays it holds */
  'vision.result.graph.collapse': '隱藏其包含的內容',
  /** Button on a collapsed graph node showing the objects and arrays it holds again */
  'vision.result.graph.expand': undefined, // 'Show the {{count}} objects and arrays it holds'
  /** Button fitting the whole graph in view */
  'vision.result.graph.fit': '符合檢視大小',
  /** Accessible label of the graph, saying how to move around in it */
  'vision.result.graph.label':
    '結果圖:拖曳以移動,捲動以縮放;取得焦點時,方向鍵可移動,+ 和 - 可縮放,0 可符合檢視大小',
  /** Ends the note on a graph that leaves part of this result out */
  'vision.result.graph.left-out-hint': '樹狀檢視和 JSON 檢視會顯示全部內容。',
  /** The last row of a graph node with more entries than it lists */
  'vision.result.graph.more': undefined, // '… {{count}} more'
  /** Note on a graph of a result with more objects and arrays than it draws */
  'vision.result.graph.node-limit': '僅繪製前 {{nodes}} 個物件和陣列。',
  /**
   * Note on a graph whose objects or arrays have more entries than it lists; the nodes are the
   * ones in this result, each with its number of entries
   */
  'vision.result.graph.partial': '{{nodes}} 僅列出前 {{rows}} 個項目。',
  /** After the objects and arrays the note names, how many more list only their first entries */
  'vision.result.graph.partial.more': undefined, // 'and {{count}} more'
  /** An object or array in the note, with how many entries it has (always more than listed) */
  'vision.result.graph.partial.node': '{{name}}（{{entries}} 個項目）',
  /** Title of the graph node of the result itself */
  'vision.result.graph.root': '結果',
  /** Button zooming into the graph */
  'vision.result.graph.zoom-in': '放大',
  /** Button zooming out of the graph */
  'vision.result.graph.zoom-out': '縮小',
  /** Tooltip and accessible label of the result header's menu of export and save options */
  'vision.result.more-actions': '更多動作',
  /** Accessible label of the result view dropdown, with the view it shows such as JSON */
  'vision.result.view.button': '結果檢視：{{view}}',
  /** View listing a result shaped `*[]{_id, _type, title?, subtitle?, media?}` as document previews */
  'vision.result.view.documents': '文件',
  /** View showing the result as a graph of its objects and arrays */
  'vision.result.view.graph': '圖形',
  /** View showing the result as indented JSON text, to select and copy from */
  'vision.result.view.json': 'JSON',
  /** Accessible label of the menu that switches how the result shows */
  'vision.result.view.label': '結果檢視',
  /** View showing the result as a tree to browse */
  'vision.result.view.tree': '樹狀',
  /** Empty state of the Shared tabs and Restore tabs drawers when the search matches nothing */
  'vision.saved.empty-search': '沒有符合搜尋條件的分頁',
  /** Toast shown when a shared link names an API version that does not exist */
  'vision.saved.link-invalid-api-version':
    '無法開啟此分享連結：「{{apiVersion}}」不是有效的 API 版本。',
  /** Toast shown when a shared link has a parameter whose value is not valid JSON */
  'vision.saved.link-invalid-params': '無法開啟此分享連結：參數「{{param}}」的值不是有效的 JSON。',
  /** Toast shown when a shared link carries no query */
  'vision.saved.link-missing-query': '無法開啟此分享連結：連結中沒有查詢。',
  /** Toast shown when a shared link is not the URL of a Content Lake query */
  'vision.saved.link-not-a-query-url': '無法開啟此分享連結：這不是查詢的 URL。',
  /** Menu item loading a shared tab into the active tab */
  'vision.saved.load-in-current-tab': '載入至目前分頁',
  /** Menu item opening a shared tab in a new tab */
  'vision.saved.open-in-new-tab': '在新分頁中開啟',
  /** Toast shown when saved queries were opened as tabs, which happens once in each browser */
  'vision.saved.opened-as-tabs': undefined, // 'Saved queries opened as tabs: {{count}}'
  /** Menu item renaming a shared tab */
  'vision.saved.rename': '重新命名',
  /** Toast shown when an opened shared tab used a content variant the tab does not send */
  'vision.saved.unavailable-variant':
    '此分享分頁使用了「{{variant}}」變體；請在導覽列中選取它，以便使用該變體執行查詢。',
  /** Toast shown when an opened shared tab names a dataset that is not available here */
  'vision.saved.unknown-dataset':
    '此處無法使用此分享分頁的 dataset「{{dataset}}」，將保留目前的 dataset。',
  /** Toast shown when an opened shared tab used a content variant, but this workspace has variants switched off */
  'vision.saved.variants-disabled':
    '此分享分頁使用了「{{variant}}」變體；此工作區已關閉變體功能，因此查詢將在不使用該變體的情況下執行。',
  /** Completion detail of a document type name without a title, in `_type == "…"` */
  'vision.schema.editor.document-type': '文件類型',
  /** Under a field's type in its completion info and hover: the schema types that declare it */
  'vision.schema.editor.field-of': '{{types}} 的欄位',
  /** Link at the end of an operator's hover documentation in the query editor */
  'vision.schema.editor.operator-reference': 'GROQ 運算子參考',
  /** Under a param's type in its hover, when the params give it no value yet */
  'vision.schema.editor.param-not-set': '參數中尚無值;預期值來自查詢使用它的方式',
  /** Under a param's type in its hover: the type is its value in the params */
  'vision.schema.editor.param-value': '它在參數中的值',
  /** Completion detail of the fields every document or reference has (`_id`, `_ref`) */
  'vision.schema.editor.system-field': '系統欄位',
  /** Explains the settings that switch Vision's AI features off */
  'vision.settings.ai.description':
    '這些功能使用 Sanity Agent Actions 撰寫內容,並會消耗貴組織的 AI 點數。請關閉您不需要的功能;此選擇會儲存在這個瀏覽器中。',
  /** Switch in the settings for editing queries with Agent Actions */
  'vision.settings.ai.edit-query': '編輯查詢',
  /** Description of the switch for editing queries with Agent Actions */
  'vision.settings.ai.edit-query.description': '「編輯」會依照您的描述修改查詢。',
  /** Switch in the settings that turns every AI feature on or off */
  'vision.settings.ai.enabled': '使用 AI 功能',
  /** Switch in the settings for explaining queries with Agent Actions */
  'vision.settings.ai.explain-query': '解釋查詢',
  /** Description of the switch for explaining queries with Agent Actions */
  'vision.settings.ai.explain-query.description': '在「解釋」面板中向我說明。查詢計畫仍然可用。',
  /** Switch in the settings for fixing lint problems with Agent Actions */
  'vision.settings.ai.fix-lint': '修正 Lint 問題',
  /** Description of the switch for fixing lint problems with Agent Actions */
  'vision.settings.ai.fix-lint.description':
    'Lint 面板中的「使用 AI 修正」會修正 linter 發現的問題。',
  /** Switch in the settings for generating mutations with Agent Actions */
  'vision.settings.ai.generate-mutations': '產生 mutation',
  /** Description of the switch for generating mutations with Agent Actions */
  'vision.settings.ai.generate-mutations.description':
    'Mutate 面板中的「產生」會根據描述撰寫 mutation。',
  /** Switch in the settings for generating queries with Agent Actions */
  'vision.settings.ai.generate-query': '產生查詢',
  /** Description of the switch for generating queries with Agent Actions */
  'vision.settings.ai.generate-query.description': '「產生」會根據描述撰寫查詢。',
  /** Title of the settings that switch Vision's AI features off */
  'vision.settings.ai.title': 'AI 功能',
  /** Button in the settings dialog that clears the stored state */
  'vision.settings.clear-storage': '清除儲存空間',
  /** Confirmation button for clearing the storage */
  'vision.settings.clear-storage.confirm': '是,清除儲存空間',
  /** Explanation of what clearing the storage does */
  'vision.settings.clear-storage.description':
    '刪除函式庫和已關閉的分頁,並重設此瀏覽器中已開啟的分頁和這些預設值。共用的分頁會保留。',
  /** Toast shown after the storage was cleared */
  'vision.settings.clear-storage.success': '已清除儲存空間',
  /** Explanation at the top of the settings dialog */
  'vision.settings.description': '新分頁的預設值。已開啟的分頁會保留各自的選項。',
  /** Switch in the settings that reformats a prettified query when the query editor is resized */
  'vision.settings.editor.auto-format-on-resize': '調整大小時自動格式化 GROQ',
  /** Description of the switch that reformats a prettified query when the query editor is resized */
  'vision.settings.editor.auto-format-on-resize.description':
    '當查詢編輯器變寬或變窄時,以 Prettify 排版的查詢會依新的寬度重新排版。您自行格式化的查詢則維持原樣。',
  /** Title of the settings section about the query editor */
  'vision.settings.editor.title': '查詢編輯器',
  /** Explains the settings that pick the snippets of the Export query dialog and their order */
  'vision.settings.export-snippets.description':
    '「匯出查詢」對話框提供的程式碼片段,會依此順序顯示為分頁。請關閉您不使用的項目;您的選擇會儲存在此瀏覽器中。',
  /** Accessible label of the button that moves an export snippet one tab later */
  'vision.settings.export-snippets.move-down': '將 {{snippet}} 下移',
  /** Accessible label of the button that moves an export snippet one tab earlier */
  'vision.settings.export-snippets.move-up': '將 {{snippet}} 上移',
  /** Button that shows every export snippet again, in the default order */
  'vision.settings.export-snippets.reset': '重設為預設值',
  /** Title of the settings that pick the snippets of the Export query dialog */
  'vision.settings.export-snippets.title': '匯出程式碼片段',
  /** Explains the setting listing the fields left out of History diffs */
  'vision.settings.history-diff.description':
    '每行一個欄位路徑。路徑會比對結果中任何深度的欄位,因此 _rev 會隱藏其中每份文件的修訂版本。每個差異仍可顯示這些欄位。',
  /** Button restoring the default fields left out of History diffs */
  'vision.settings.history-diff.reset': '重設為預設值',
  /** Label of the setting listing the fields left out of History diffs */
  'vision.settings.history-diff.title': '在 History 差異中隱藏的欄位',
  /** Switch in the settings that lets the Sync tags row show what each tag stands for */
  'vision.settings.response.resolve-sync-tags': '解析 sync tags',
  /** Description of the switch that lets the Sync tags row show what each tag stands for */
  'vision.settings.response.resolve-sync-tags.description':
    '顯示 Response 面板中每個 sync tag 所代表的文件:所有文件、某個類型、某個 id 或某個 slug。點擊 Sync tags 可切換為原始標籤。尋找文件時,會向回應所來自的 dataset 額外發送幾個查詢。',
  /** Title of the settings section about the Response panel */
  'vision.settings.response.title': 'Response 面板',
  /** Switch in the settings that turns the Content Source Map features on */
  'vision.settings.source-map.enabled': 'Content Source Map 功能',
  /** Description of the switch in the settings that turns the Content Source Map features on */
  'vision.settings.source-map.enabled.description':
    '顯示「Include content source map」選項和 Content Source Map 分頁。關閉時,查詢和匯出查詢程式碼片段都不會要求 source map。',
  /** Label of the setting picking the `resultSourceMap` value queries send */
  'vision.settings.source-map.format': 'Source map 格式',
  /** Option of the content source map format setting: `resultSourceMap: true` */
  'vision.settings.source-map.format.default': '標準 (true)',
  /** Description of the setting picking the `resultSourceMap` value queries send */
  'vision.settings.source-map.format.description':
    '每當查詢要求 source map 時所傳送的 resultSourceMap 值:包括開啟「Include content source map」時、使用 Fetch source map 時,以及在匯出查詢程式碼片段中。',
  /** Option of the content source map format setting: `resultSourceMap: 'withKeyArraySelector'` */
  'vision.settings.source-map.format.with-key-array-selector':
    '依 _key 取得陣列項目 (withKeyArraySelector)',
  /** Title of the settings section about Content Source Maps */
  'vision.settings.source-map.title': 'Content Source Map',
  /** Title of the settings dialog */
  'vision.settings.title': '設定',
  /** Empty state of the shared tabs panel */
  'vision.shared.empty':
    '尚無共用分頁。若要與使用此 dataset 的所有人共用,請使用查詢上方「更多動作」選單中的「共用分頁」。',
  /** Shortcut description: close dialogs and menus */
  'vision.shortcuts.close': '關閉對話框和選單',
  /** Shortcut description: close the query tab that is showing */
  'vision.shortcuts.close-tab': '關閉目前的分頁',
  /** Shortcut that lists the functions matching the name being typed in the query editor */
  'vision.shortcuts.complete': '自動完成函式名稱',
  /** Shortcut description: copy the query, or the params while they have focus */
  'vision.shortcuts.copy-query': '複製查詢,或在參數取得焦點時複製參數',
  /** Shortcut that turns the selected projection, or the one around the cursor, into a custom function */
  'vision.shortcuts.extract-function': '將游標處的 projection 擷取為函式',
  /** Shortcut description: run the query */
  'vision.shortcuts.fetch': '執行查詢',
  /**
   * Note under the editor shortcuts in the keyboard shortcuts dialog. Tab indents inside the code
   * editors, so the keyboard needs another way out of them
   */
  'vision.shortcuts.leave-editor':
    'Tab 鍵會在編輯器內縮排。若要使用鍵盤離開編輯器,請按 Esc,然後在兩秒內按 Tab 或 Shift+Tab。',
  /** Shortcut description: open a new query tab */
  'vision.shortcuts.new-tab': '開啟新分頁',
  /** Shortcut description: move the cursor to the next lint finding in the query editor */
  'vision.shortcuts.next-finding': '跳至下一個 lint 發現',
  /** Shortcut description: show the query tab after the current one, the first after the last */
  'vision.shortcuts.next-tab': '前往下一個分頁',
  /** Shortcut description: reformat the query, or the params JSON while it has focus */
  'vision.shortcuts.prettify': '格式化查詢,或在焦點位於參數 JSON 時格式化該 JSON',
  /** Shortcut description: show the query tab before the current one, the last before the first */
  'vision.shortcuts.previous-tab': '前往上一個分頁',
  /**
   * Note under the tab shortcuts in the keyboard shortcuts dialog. Browsers keep VS Code's keys
   * for their own tabs, except in an app window, which has none; `keys` lists them, eg "⌘+N, ⌘+W"
   */
  'vision.shortcuts.tabs-app-window': 'VS Code 的分頁按鍵也適用於已安裝的應用程式視窗:{{keys}}',
  /** Title of the keyboard shortcuts dialog */
  'vision.shortcuts.title': '鍵盤快速鍵',
  /** Sidebar item and drawer title for the tabs closed in the last 30 days, which can be reopened */
  'vision.sidebar.closed-tabs': '還原分頁',
  /** Sidebar toggle: show icons only */
  'vision.sidebar.collapse': '收合側邊欄',
  /** Sidebar toggle: show labels next to the icons */
  'vision.sidebar.expand': '展開側邊欄',
  /** Accessible label for the sidebar navigation */
  'vision.sidebar.label': 'Vision 側邊欄',
  /** Sidebar item opening the settings dialog */
  'vision.sidebar.settings': '設定',
  /** Sidebar item and drawer title for shared tabs, the tabs stored as shared queries */
  'vision.sidebar.shared-queries': '共用分頁',
  /** Sidebar item opening the keyboard shortcuts dialog */
  'vision.sidebar.shortcuts': '鍵盤快速鍵',
  /** Accessible name of the read-only editor showing the content source map as JSON */
  'vision.source-map.editor': '內容 source map,JSON',
  /** Empty state of the content source map panel */
  'vision.source-map.empty': '此回應沒有內容 source map。',
  /** Empty state of the content source map panel after "Fetch source map" came back without one */
  'vision.source-map.empty-after-fetch': '查詢結果未包含內容 source map。',
  /** Button in the content source map panel that runs the query once with a source map */
  'vision.source-map.fetch': '擷取 source map',
  /** Explains the "Fetch source map" button */
  'vision.source-map.fetch.description':
    '僅針對此分頁,使用 source map 執行一次查詢。結果和您的選項將維持不變。',
  /** Shown when "Fetch source map" failed; `message` is the error */
  'vision.source-map.fetch.error': '無法擷取 source map:{{message}}',
  /** Explains the "Include content source map" option, next to the button that shows it */
  'vision.source-map.include-hint':
    '若要在每次擷取時都取得 source map,請在「選項」中開啟「包含內容 source map」。匯出查詢程式碼片段時也會要求 source map。',
  /** Beside the content source map's view menu, when the map came from "Fetch source map" */
  'vision.source-map.one-off': '僅擷取一次,直到下次擷取為止',
  /** Button in the content source map panel that opens Options on "Include content source map" */
  'vision.source-map.show-option': '顯示選項',
  /** Accessible label of the divider between the result and the response details panel */
  'vision.split.bottom-panel':
    '調整回應詳細資料面板大小:拖曳或使用方向鍵;Home 和 End 可移至邊界,Enter 可重設',
  /** Accessible label of the divider between the query editor and the params */
  'vision.split.query-params':
    '調整查詢和參數的大小:拖曳或使用方向鍵;Home 和 End 可移至邊界,Enter 可重設',
  /** Accessible label of the divider between the query editor and the request details panel */
  'vision.split.request-bottom-panel':
    '調整請求詳細資料面板大小:拖曳或使用方向鍵;Home 和 End 可移至邊界,Enter 可重設',
  /** Accessible label of the divider between the request and response panes */
  'vision.split.request-response':
    '調整請求和回應窗格的大小:拖曳或使用方向鍵;Home 和 End 可移至邊界,Enter 可重設',
  /** Toast shown when the tab being shared is the same query as one already shared */
  'vision.tabs.already-shared': '此分頁已共享',
  /** Accessible label for the button closing a query tab */
  'vision.tabs.close-tab': '關閉分頁',
  /** Accessible label for the list of query tabs */
  'vision.tabs.label': '查詢分頁',
  /** Accessible label for the button opening a new query tab */
  'vision.tabs.new-tab': '新增分頁',
  /**
   * Menu item sharing a tab with everyone using the dataset, or sharing a shared tab again after
   * it changed, and the title of the dialog confirming a first share
   */
  'vision.tabs.share': '共享分頁',
  /** Toast shown when sharing a tab failed */
  'vision.tabs.share-failed': '無法共享分頁',
  /** Toast shown when a tab was shared */
  'vision.tabs.share-success': '分頁已共享',
  /** Toast shown when a shared tab was shared again, replacing what was shared */
  'vision.tabs.share-update-success': '共享分頁已更新',
  /** Accessible label of the icon marking a tab the user shared */
  'vision.tabs.shared': '共享分頁',
  /** Toast shown when edits to a shared tab could not be saved, so they are undone */
  'vision.tabs.sync-failed': '無法儲存您對共享分頁所做的編輯',
  /** Placeholder of the input renaming a tab */
  'vision.tabs.title-placeholder': '分頁標題',
  /** Menu item that stops sharing a tab: the tab stays open, only for the user who shared it */
  'vision.tabs.unshare': '取消共享分頁',
  /** Toast shown when unsharing a tab failed */
  'vision.tabs.unshare-failed': '無法取消共享分頁',
  /** Toast shown when a tab was unshared */
  'vision.tabs.unshare-success': '已取消共享分頁',
  /** Title of a tab whose query is still empty */
  'vision.tabs.untitled': '未命名查詢',
  /** Title the browser shows for the WebMCP tool that lints a query */
  'vision.webmcp.check-query': '在 Vision 中檢查 GROQ 查詢',
  /** Title the browser shows for the WebMCP tool that describes the workspace schema */
  'vision.webmcp.describe-schema': '在 Vision 中描述 schema',
  /** Title the browser shows for the WebMCP tool that returns a query plan */
  'vision.webmcp.explain-query': '在 Vision 中解釋 GROQ 查詢',
  /** Title the browser shows for the WebMCP tool that reads the active Vision tab */
  'vision.webmcp.get-state': '讀取已開啟的 Vision 分頁',
  /** Title the browser shows for the WebMCP tool that opens a query in a new tab */
  'vision.webmcp.open-query': '在 Vision 中開啟 GROQ 查詢',
  /** Title the browser shows for the WebMCP tool that runs mutations as a dry run */
  'vision.webmcp.preview-mutations': '在 Vision 中預覽 mutations',
  /** Title the browser shows for the WebMCP tool that runs a query */
  'vision.webmcp.run-query': '在 Vision 中執行 GROQ 查詢',
})
