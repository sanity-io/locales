import {removeUndefinedLocaleResources} from 'sanity'

export default removeUndefinedLocaleResources({
  /** Label for action "Copy to clipboard", tied to the "Query URL" field. Also used for accessibility purposes on button */
  'action.copy-url-to-clipboard': '复制到剪贴板',
  /**
   * Label for deleting a query
   * @deprecated no longer in use
   */
  'action.delete': '删除',
  /**
   * Label for editing a query's title
   * @deprecated no longer in use
   */
  'action.edit-title': '编辑标题',
  /**
   * Label for stopping an ongoing listen operation
   * @deprecated no longer in use
   */
  'action.listen-cancel': '停止',
  /**
   * Label for setting up a listener
   * @deprecated no longer in use
   */
  'action.listen-execute': '监听',
  /**
   * Label for query loading table
   * @deprecated no longer in use
   */
  'action.load-queries': '加载查询',
  /**
   * Label for loading a query
   * @deprecated no longer in use
   */
  'action.load-query': '加载查询',
  /** Label for cancelling an ongoing query */
  'action.query-cancel': '取消',
  /** Label for executing the query, eg doing a fetch */
  'action.query-execute': '获取',
  /**
   * Label for saving a query
   * @deprecated no longer in use
   */
  'action.save-personal-copy': '保存个人副本',
  /**
   * Label for saving a personal query
   * @deprecated no longer in use
   */
  'action.save-personal-query': '另存为个人',
  /**
   * Label for saving a query
   * @deprecated no longer in use
   */
  'action.save-query': '保存查询',
  /**
   * Label for saving a shared query
   * @deprecated no longer in use
   */
  'action.save-shared-query': '另存为共享',
  /**
   * Label for unsharing a query
   * @deprecated no longer in use
   */
  'action.unshare': '取消共享',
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
  'label.edited': '已编辑',
  /**
   * Some features has a "New" label indicating that the feature was recently introduced.
   * This defines what the text of that label is. Keep it short and sweet.
   * @deprecated no longer in use
   */
  'label.new': '新',
  /**
   * Label for query type "personal"
   * @deprecated no longer in use
   */
  'label.personal': '个人',
  /**
   * Label for savedAt date
   * @deprecated no longer in use
   */
  'label.saved-at': '保存于',
  /**
   * Saved queries
   * @deprecated no longer in use
   */
  'label.saved-queries': '已保存的查询',
  /** Search queries */
  'label.search-queries': '搜索查询',
  /** Share query */
  'label.share': '分享',
  /**
   * Label for query type "shared"
   * @deprecated no longer in use
   */
  'label.shared': '已共享',
  /**
   * Label for saved query type "team"
   * @deprecated no longer in use
   */
  'label.team': '团队',
  /** Label for untitled query fallback */
  'label.untitled-query': '未命名',

  /** Error message for when the "Params" input are not a valid json */
  'params.error.params-invalid-json': '参数不是有效的JSON',
  /** Label for "Params" (parameters) editor/input */
  'params.label': '参数',

  /** Label for 'Column' indicator when there is an error within the query */
  'query.error.column': '列',
  /** Label for 'Line' indicator when there is an error within the query */
  'query.error.line': '行',
  /** Extra explanation when a 400 is returned for a release perspective on an old API version */
  'query.error.unsupported-release-perspective':
    '此 API 版本不支持复杂视角。请使用 {{apiVersion}} 或更高版本。',
  /** Extra explanation when a 400 is returned for a variant on an incompatible API version */
  'query.error.unsupported-variant':
    '此 API 版本不支持内容变体。请使用 {{apiVersion}} 或更高版本。',
  /** Label for "Query" editor/input */
  'query.label': '查询',
  /** Label for the "Query URL" field, shown after executing a query, and allows for copying */
  'query.url': '查询 URL',

  /** Label for "End to End time" information of the fetched query */
  'result.end-to-end-time-label': '端到端',
  /** Label for "Execution time" information of the fetched query */
  'result.execution-time-label': '执行',
  /** Label for "Result" explorer/view */
  'result.label': '结果',
  /** Tooltip text shown when the query result is not encodable as CSV */
  'result.save-result-as-csv.not-csv-encodable': '结果无法编码为CSV',
  /**
   * Label for "Save result as" result action
   * @deprecated no longer in use
   */
  'result.save-result-as-format': '将结果保存为 <SaveResultButtons/>',
  /**
   * "Not applicable" message for when there is no Execution time or End to End time information
   * available for the query (eg when the query has not been executed, or errored)
   */
  'result.timing-not-applicable': '不适用',

  /**
   * Query already saved error label
   * @deprecated no longer in use
   */
  'save-query.already-saved': '查询已保存',
  /** Save error label */
  'save-query.error': '保存查询时出错',
  /**
   * Save personal copy success label
   * @deprecated no longer in use
   */
  'save-query.personal-copy-success': '个人副本已保存',
  /** Warning displayed before sharing a query */
  'save-query.share-warning': '共享查询作为文档存储在您的 dataset 中，并计入您的文档配额。',
  /**
   * Save shared query success label
   * @deprecated no longer in use
   */
  'save-query.shared-success': '共享查询已保存',
  /**
   * Save success label
   * @deprecated no longer in use
   */
  'save-query.success': '查询已保存',
  /**
   * Save unshared query success label
   * @deprecated no longer in use
   */
  'save-query.unshared-success': '查询已移至个人',

  /** Label for the "API version" dropdown in settings */
  'settings.api-version-label': 'API 版本',
  /** Tooltip shown when the API version selector is locked because a variant is selected */
  'settings.api-version-locked-for-variant': '选择变体后，API 版本必须为 {{apiVersion}}。',
  /**
   * Label for the "Custom API version" input in settings, shown when "other" is chosen as API version
   * @deprecated no longer in use
   */
  'settings.custom-api-version-label': '自定义 API 版本',
  /** Label for the "Dataset" dropdown in vision settings */
  'settings.dataset-label': '数据集',
  /** Error label for when the API version in 'Custom API version' input is invalid */
  'settings.error.invalid-api-version': '无效的 API 版本',
  /**
   * Label for the "other" versions within the "API version" dropdown
   * @deprecated no longer in use
   */
  'settings.other-api-version-label': '其他',
  /**
   * Label for the "Perspective" dropdown in vision settings
   * @see {@link https://www.sanity.io/docs/perspectives}
   */
  'settings.perspective-label': '视角',
  /**
   * Notification about previewDrafts to drafts rename
   * @deprecated no longer in use
   */
  'settings.perspective.preview-drafts-renamed-to-drafts.description':
    '“<code>previewDrafts</code>”视角已重命名为“<code>drafts</code>”，现已弃用。此更改适用于所有支持视角的版本（>= v2021-03-25）。',
  /**
   * Call to action to read the docs related to "Perspectives"
   * @deprecated no longer in use
   */
  'settings.perspectives.action.docs-link': '阅读文档',
  /** Option for selecting default perspective */
  'settings.perspectives.default': '无视角（API默认）',
  /**
   * Description for popover that explains what "Perspectives" are
   * @deprecated no longer in use
   */
  'settings.perspectives.description': '视角允许您的查询针对数据集中不同的“视图”运行',
  /**
   * Description for upcoming default perspective change
   * @deprecated no longer in use
   */
  'settings.perspectives.new-default.description':
    '默认视角将在即将发布的 API 版本中从“<code>raw</code>”更改为“<code>published</code>”。请查阅文档了解更多详情。',
  /**
   * Label for the pinned release perspective
   * @deprecated no longer in use
   */
  'settings.perspectives.pinned-release-label': '固定发布',
  /** Label for the scheduled drafts perspective */
  'settings.perspectives.scheduled-drafts': '计划草稿',
  /**
   * Title for popover that explains what "Perspectives" are
   * @deprecated no longer in use
   */
  'settings.perspectives.title': '视角',

  /** Tooltip and accessible label of the `…` buttons that open a menu of more actions */
  'vision.actions.more': '更多操作',
  /** Tooltip line of every control that calls Sanity Agent Actions, which bills AI credits */
  'vision.agent-actions.credits': '每次请求消耗一个 AI 额度',
  /** Under an Agent Actions control: the organization's AI credits balance this month */
  'vision.ai-credits.balance': '本月还剩 {{quota}} 个 AI 额度中的 {{balance}} 个。',
  /** Under an Agent Actions control: the credits used beyond the plan's monthly quota */
  'vision.ai-credits.deficit':
    '本月已使用 {{used}} 个 AI 额度,比包含的 {{quota}} 个多出 {{deficit}} 个。',
  /** Body of the out-of-credits card, with the credits used and the plan's monthly quota */
  'vision.ai-credits.limit.description':
    '您的组织本月已使用 {{quota}} 个 AI 额度中的 {{used}} 个,因此 Sanity Agent Actions 已暂停,直到下个月或提高其支出限额为止。',
  /** Body of the out-of-credits card when the usage and the quota are unknown */
  'vision.ai-credits.limit.description-unknown':
    '您的组织已达到其 AI 额度支出限额,因此 Sanity Agent Actions 已暂停,直到下个月或提高限额为止。',
  /** Body of the out-of-credits card where a bigger plan comes with more credits */
  'vision.ai-credits.limit.description-upgrade':
    '您的组织本月已使用套餐包含的 {{quota}} 个 AI 额度中的 {{used}} 个,因此 Sanity Agent Actions 已暂停,将在下月或套餐升级后恢复。',
  /** Body of the out-of-credits card where a bigger plan comes with more credits, when the usage and the quota are unknown */
  'vision.ai-credits.limit.description-upgrade-unknown':
    '您的组织本月已用完套餐包含的所有 AI 额度,因此 Sanity Agent Actions 已暂停,将在下月或套餐升级后恢复。',
  /** Link in the out-of-credits card to the documentation of AI credits */
  'vision.ai-credits.limit.learn-more': '了解 AI 额度的运作方式',
  /** Button in the out-of-credits card leading to the organization's spending limits in Manage */
  'vision.ai-credits.limit.manage': '管理 AI 额度',
  /** Title of the card shown where the organization is out of AI credits */
  'vision.ai-credits.limit.title': 'AI 额度已用尽',
  /** Button in the out-of-credits card opening the upsell dialog for a plan with more AI credits */
  'vision.ai-credits.limit.upgrade': '升级套餐',
  /** Link after the AI credits note, to the organization's AI usage in Manage */
  'vision.ai-credits.usage': 'AI 使用情况',
  /** Under an Agent Actions control: the credits used, on a plan without a quota */
  'vision.ai-credits.used': '本月已使用 {{used}} 个 AI 额度。',
  /** Button in the request column's action bar naming the API version requests go out with */
  'vision.api-version.button': 'API {{version}}',
  /** The API version button while queries go through the API CDN */
  'vision.api-version.button-cdn': 'API CDN {{version}}',
  /** The API version button while the "Other" API version input holds an unfinished version */
  'vision.api-version.button-invalid': '未完成的 API 版本',
  /** Tooltip of the API version button */
  'vision.api-version.tooltip': '查询将针对 API 版本 {{version}} 运行。选择此处以在选项中更改它。',
  /** Tooltip of the API version button while queries go through the API CDN */
  'vision.api-version.tooltip-cdn':
    '查询将通过 API CDN 以 API 版本 {{version}} 运行。选择此处以在选项中更改它。',
  /**
   * Tooltip of the API version button while the API CDN is asked for but the perspective, as the
   * perspective select names it, keeps queries on the API
   */
  'vision.api-version.tooltip-cdn-blocked':
    '查询将通过 API（而非 API CDN）以 API 版本 {{version}} 运行：API CDN 不提供 {{perspective}} 视角。选择此处以在选项中更改它。',
  /** Tooltip of the API version button while the "Other" input holds an unfinished version */
  'vision.api-version.tooltip-invalid':
    '选项中的 API 版本尚未填写完整,因此在填写完成前无法获取任何内容。',
  /** Tooltip of the API version button while a selected variant forces the variants API version */
  'vision.api-version.tooltip-locked':
    '查询将针对 API 版本 {{version}} 运行,这是所选变体所需的版本。',
  /** When a tab in the Restore tabs drawer was closed; `date` is the date and time */
  'vision.closed-tabs.closed-at': '关闭于 {{date}}',
  /** Menu item deleting a tab from the Restore tabs drawer for good */
  'vision.closed-tabs.delete': '永久删除',
  /** Empty state of the Restore tabs drawer */
  'vision.closed-tabs.empty': '没有已关闭的标签页。您关闭的标签页会在此保留 30 天。',
  /** Menu item reopening a tab from the Restore tabs drawer */
  'vision.closed-tabs.restore': '恢复标签页',
  /** Copy button of a pane header, for a moment after it copied */
  'vision.copied': '已复制',
  /** Label of the document after the change in the Delta panel */
  'vision.delta.after': '之后',
  /** Label of the document before the change in the Delta panel */
  'vision.delta.before': '之前',
  /** What the Delta panel does */
  'vision.delta.description':
    '以增量模式运行查询,就像基于 GROQ 的 webhooks、监听器和 Sanity Functions 那样:before() 和 after() 分别表示更改前后的文档,@ 表示更改后的文档,delta::changedAny() 用于比较它们。它在浏览器中使用 groq-js 运行。一侧为空表示没有文档:此更改创建或删除了该文档。',
  /** Label of the document ID field in the Delta panel */
  'vision.delta.document-id': '文档 ID',
  /** Shown when there is a query but no documents to compare */
  'vision.delta.empty': '加载文档的历史记录,或将文档写入“之前”和“之后”。',
  /** Shown when the query fails in delta mode */
  'vision.delta.failed': '无法在增量模式下运行该查询:{{message}}',
  /** Shown when the After document is not valid JSON */
  'vision.delta.invalid-after': '“之后”不是有效的 JSON:{{message}}',
  /** Shown when the Before document is not valid JSON */
  'vision.delta.invalid-before': '“之前”不是有效的 JSON：{{message}}',
  /** Button loading the document's revisions from the History API */
  'vision.delta.load': '加载历史记录',
  /** Shown when the history could not be loaded */
  'vision.delta.load-failed': '无法加载历史记录：{{message}}',
  /** A delta filter that is true for the change */
  'vision.delta.matches': '匹配：具有此过滤条件的 webhook 或函数会针对此更改运行。',
  /** A delta filter that is false for the change */
  'vision.delta.no-match': '不匹配：具有此过滤条件的 webhook 或函数不会针对此更改运行。',
  /** Shown while the query or its params cannot be sent */
  'vision.delta.no-request': '请修复查询及其参数，以便以增量模式运行它。',
  /** Heading of the delta result */
  'vision.delta.result': '结果',
  /** The After choice for a change that deletes the document */
  'vision.delta.revision.none-after': '无：此更改删除了文档',
  /** The Before choice for a change that creates the document */
  'vision.delta.revision.none-before': '无：此更改创建了文档',
  /** A revision in the Before and After lists */
  'vision.delta.revision.option': '{{time}} · {{revision}}',
  /** Accessible label for the button that closes the sidebar drawer */
  'vision.drawer.close': '关闭面板',
  /** Button under the query editor that opens the bar changing the query as described */
  'vision.edit.button': '编辑',
  /** Explanation under the edit query field */
  'vision.edit.description':
    'Sanity Agent Actions 会根据您的描述结合文档类型修改 GROQ,并由 Content Lake 检查每次尝试;每次尝试消耗一个 AI 额度。它会替换此标签页的查询并运行;在编辑器中撤销可恢复之前的查询。',
  /** Shown when the query could not be changed, above the reason */
  'vision.edit.failed': '无法修改查询',
  /** Accessible label of the description field in the edit query bar */
  'vision.edit.label': '查询应如何修改?',
  /** Placeholder of the description field in the edit query bar */
  'vision.edit.placeholder': '同时获取作者的姓名,并且只显示已发布的文章',
  /** Shown while the first attempt at the changed query is written */
  'vision.edit.progress': '正在修改查询…',
  /** Button changing the query */
  'vision.edit.submit': '编辑',
  /** The Copy button in the corner of the query and params editors, for a few seconds after a copy */
  'vision.editor.copied': '已复制',
  /** Button in the corner of the query and params editors that reformats their text */
  'vision.editor.format': '格式化',
  /** Explanation at the top of the Explain panel */
  'vision.explain.description':
    '查询计划是 Content Lake 运行查询的方式：它在读取时读取、过滤和排序的内容，以及留给后续步骤处理的内容。“向我解释这个”会让 Sanity Agent Actions 用通俗的语言描述该查询及其计划，这会消耗一个 AI 额度。',
  /** Explanation at the top of the Explain panel when the AI explanation is switched off */
  'vision.explain.description-plan':
    '查询计划describes Content Lake 运行查询的方式:读取什么、在读取时过滤和排序什么,以及留给后续步骤的内容。',
  /** Toggle under the explanation showing how the query plan runs the query, step by step */
  'vision.explain.details': '运行方式详解',
  /** Shown in the Explain panel while there is no valid query to explain */
  'vision.explain.empty': '编写一个查询以进行解释。',
  /** Button in the Explain panel asking Agent Actions to explain the query and its plan */
  'vision.explain.explain': '向我解释这个',
  /** Shown when the explanation could not be written */
  'vision.explain.failed': '无法解释该查询：{{message}}',
  /** Button under the explanation's suggestions that has Agent Actions make them to the query */
  'vision.explain.improve': '改进查询',
  /** Explanation under the Improve query button */
  'vision.explain.improve.description':
    'Sanity Agent Actions 会结合文档类型对 GROQ 做出这些更改,并由 Content Lake 检查每次尝试;每次尝试消耗一个 AI 额度。它会替换此标签页的查询并运行;在编辑器中撤销可恢复之前的查询。',
  /** Shown when the query could not be improved, above the reason */
  'vision.explain.improve.failed': '无法改进查询',
  /** Shown while the first attempt at the improved query is written */
  'vision.explain.improve.progress': '正在改进查询…',
  /** A count the index computes without reading the documents */
  'vision.explain.insight.aggregate': '在索引中计数，无需读取文档。',
  /** A subquery the plan runs once for all documents */
  'vision.explain.insight.batched-subquery':
    '该子查询针对所有文档只运行一次，通过一次批量获取完成，而不是对每个文档都运行一次。',
  /** Part of the filter runs in memory; the expression follows */
  'vision.explain.insight.filter-in-memory':
    '部分过滤条件在读取后于内存中运行：索引放行的每个文档都会先被读取，这在大型数据集上会变慢。联接（->）和过滤条件中的函数无法使用索引。',
  /** The in-memory filter when the verdict is that the query cannot be faster */
  'vision.explain.insight.filter-in-memory.cannot-improve':
    '部分过滤在文档读取之后于内存中运行。这是这些数据所需的工作,没有更快的方式。',
  /** The index sorts and limits while reading */
  'vision.explain.insight.index-sort-limit': '索引在读取文档的同时对其进行排序和限制。',
  /** The plan slices in memory */
  'vision.explain.insight.slice-in-memory':
    '切片是在读取后于内存中进行的，而不是作为读取时的限制。',
  /** The in-memory slice when the verdict is that the query cannot be faster */
  'vision.explain.insight.slice-in-memory.cannot-improve':
    '切片操作在读取之后于内存中进行。这是这些数据所需的工作量，没有更快的方法。',
  /** The plan sorts in memory */
  'vision.explain.insight.sort-in-memory':
    '排序是在读取完所有匹配项后于内存中进行的。请按索引可以排序的属性进行排序。',
  /** The in-memory sort when the verdict is that the query cannot be faster */
  'vision.explain.insight.sort-in-memory.cannot-improve':
    '排序在读取所有匹配项之后于内存中进行。这是这些数据所需的工作量，没有更快的方法。',
  /** Link under the plan insights to the guide on fast queries */
  'vision.explain.insights.guide': '高性能 GROQ',
  /** Heading of the plan insights in the Explain panel */
  'vision.explain.insights.title': '亮点',
  /** Button in the Explain panel fetching the query plan */
  'vision.explain.plan': '显示查询计划',
  /** Shown when the query plan could not be fetched */
  'vision.explain.plan-failed': '无法获取查询计划：{{message}}',
  /** Heading of the query plan in the Explain panel */
  'vision.explain.plan-title': '查询计划',
  /** Heading of the explanation's list of changes that would make the query faster */
  'vision.explain.suggestions.title': '以下是优化查询的方法',
  /** Verdict of an explanation: the query does slow work, but there is no faster way to get its data */
  'vision.explain.verdict.cannot-improve':
    '此查询需要一定的工作量，但获取这些数据实际上没有更快的方法',
  /** Verdict of an explanation: a change to the query would make it faster */
  'vision.explain.verdict.improvable': '此查询可以更快',
  /** Verdict of an explanation: the query runs well as it is */
  'vision.explain.verdict.performant': '这是一个良好且快速的查询',
  /** Toast shown after a code snippet was copied */
  'vision.export-query.copied': '代码片段已复制到剪贴板',
  /** Label for the button that copies a code snippet */
  'vision.export-query.copy': '复制代码片段',
  /** Label for the button that copies every file of a code snippet, each under a comment with its path */
  'vision.export-query.copy-all': '复制所有文件',
  /** Accessible label and tooltip of the icon button in a file's header that copies that file */
  'vision.export-query.copy-file': '复制文件',
  /** Explanation at the top of the export query dialog */
  'vision.export-query.description': '使用以下代码片段之一在工作室之外运行此查询。',
  /** Note under the curl snippet when the query is sent as a request body rather than in the URL */
  'vision.export-query.post-body-note':
    '查询和参数作为搜索参数时达到 {{size}} 个字符；从 {{limit}} 开始，@sanity/client 会将其作为 JSON 正文发送，而不是放在 URL 中，因此该代码片段也采用相同方式。',
  /** Title of the dialog that exports the query as code snippets */
  'vision.export-query.title': '导出查询',
  /** Note under a snippet that reads an API token, because its perspective includes drafts or releases */
  'vision.export-query.token-env-note':
    '{{perspective}} perspective 会返回草稿或发布版本，只有经过身份验证的请求才能读取。请仅在服务器端将 SANITY_API_TOKEN 设置为具有读取权限的令牌。',
  /** Toast shown after the generated code was copied */
  'vision.export-types.copied': '代码已复制到剪贴板',
  /** Label for the button that copies the generated code */
  'vision.export-types.copy': '复制代码',
  /** Shown in the types dialog when there is neither a schema evaluation nor a result */
  'vision.export-types.empty': '请先获取查询结果，以便从中推导类型。',
  /** Why the workspace schema could not be used for the types; shown under the result fallback note */
  'vision.export-types.schema-unavailable': '无法将工作区 schema 用于此查询：{{message}}',
  /** Note shown when the types were derived from the fetched result instead of the schema */
  'vision.export-types.source.result':
    '由于无法根据工作区模式评估该查询，类型是从获取的结果中推断出来的。',
  /** Note shown when the types were derived from the workspace schema */
  'vision.export-types.source.schema': '与 sanity typegen 的方式相同，从工作区模式中推断得出。',
  /** Shown when the schema cannot be evaluated and the shown result belongs to an older query */
  'vision.export-types.stale-result':
    '显示的结果是为其他查询或参数获取的。请先获取当前查询，以便从中推导类型。',
  /** Title of the dialog exporting TypeScript types for the result */
  'vision.export-types.title-typescript': '导出 TypeScript',
  /** Title of the dialog exporting a Zod schema for the result */
  'vision.export-types.title-zod': '导出 Zod',
  /** Button of a library function the query does not declare, which declares it at the top */
  'vision.functions.add': '添加到查询',
  /** Shown on a library function the query declares the same way */
  'vision.functions.declared': '在此查询中',
  /** Lint action on a call of a library function the query does not declare */
  'vision.functions.editor.add-from-library': '声明它',
  /** Note in a function's hover documentation: the API version it needs */
  'vision.functions.editor.api-version': '需要 API 版本 {{version}} 或更高版本',
  /** Detail of a completion for a custom function the query declares */
  'vision.functions.editor.completion-declared': '在此查询中',
  /** Detail of a completion for a library function, which declares it too */
  'vision.functions.editor.completion-library': '来自您的库',
  /** Note in the hover documentation of a custom function the query declares */
  'vision.functions.editor.declared-on': '自定义函数，声明于第 {{line}} 行',
  /** Note in the hover documentation of the functions that only work in delta mode */
  'vision.functions.editor.delta-only':
    '仅在增量模式下有效，webhooks 和 Sanity Functions 在该模式下运行其过滤器',
  /** Button over a selected projection in the query editor, turning it into a custom function */
  'vision.functions.editor.extract': '提取为函数',
  /** Note in the hover documentation of a library function the query does not declare */
  'vision.functions.editor.in-library': '在您的函数库中，未在此查询中声明',
  /** Link at the end of a built-in function's hover documentation */
  'vision.functions.editor.reference': 'GROQ 函数参考',
  /** Explanation under the library heading in the Functions panel */
  'vision.functions.library.description':
    '为该项目的每个数据集保存在此浏览器中。自动完成会提供这些函数，lint 会建议将查询调用的某个函数声明出来。',
  /** Shown in the Functions panel while the library is empty */
  'vision.functions.library.empty': '保存查询声明的函数，以便在其他查询中使用。',
  /** Heading of the functions library in the Functions panel */
  'vision.functions.library.title': '库',
  /** Shown in the Functions panel while the query declares no custom functions */
  'vision.functions.query.empty':
    '在查询顶部声明自定义函数，或将光标放在投影（例如 author->{name}）中，然后按下编辑器上方的提取按钮（{{shortcut}}）。',
  /** Heading of the functions the query declares in the Functions panel */
  'vision.functions.query.title': '在此查询中',
  /** Removes a function from the library */
  'vision.functions.remove': '从库中移除',
  /** Button of a library function the query declares differently, which puts the library's version in */
  'vision.functions.replace': '在查询中替换',
  /** Accessible name of a declared function in the Functions panel, which selects it in the editor */
  'vision.functions.reveal': '在编辑器中显示 {{name}}',
  /** Button of a function the query declares that is not in the library yet */
  'vision.functions.save': '保存到库',
  /** Shown on a function the query declares the way the library has it */
  'vision.functions.saved': '已保存',
  /** Button of a function the query declares differently from the library's version */
  'vision.functions.update': '更新库',
  /** Button over the query editor that opens the bar writing a query from a description */
  'vision.generate.button': '生成查询',
  /** Closes the generate query bar */
  'vision.generate.close': '关闭',
  /** Explanation under the generate query field */
  'vision.generate.description':
    'Sanity Agent Actions 会根据您的描述和文档类型编写 GROQ，Content Lake 会检查每次尝试；每次尝试都会消耗一个 AI 额度。它会替换此标签页的查询并运行；在编辑器中撤销可恢复之前的查询。',
  /** Shown when no query could be generated, above the reason */
  'vision.generate.failed': '无法生成查询',
  /** Accessible label of the description field in the generate query bar */
  'vision.generate.label': '查询应获取什么内容？',
  /** Opens the last rejected attempt, without running it, to fix it by hand */
  'vision.generate.open-anyway': '打开上一次尝试',
  /** Placeholder of the description field in the generate query bar */
  'vision.generate.placeholder': '最近的 10 位作者，按姓氏然后名字排序',
  /** Shown while the first attempt at a query is written */
  'vision.generate.progress': '正在编写查询……',
  /** Shown while a rejected attempt is retried */
  'vision.generate.progress-retry': '正在修复查询（第 {{attempt}} 次，共 {{max}} 次）……',
  /** Button generating the query */
  'vision.generate.submit': '生成',
  /** Link at the bottom of a help popover, to the docs page about what it explains */
  'vision.help.read-docs': '阅读文档',
  /** Heading of the explanation summary an AI improvement of the query followed, in the history */
  'vision.history.ai.explanation': '说明',
  /** In a history entry, what the AI was asked when it fitted the query to the document list */
  'vision.history.ai.fit-document-list': '要求修改查询，使 Documents 视图能够列出其结果',
  /** Heading of the lint findings Fix with AI was asked to fix, in the history */
  'vision.history.ai.lint-findings': 'Lint 发现的问题',
  /** Where a lint finding Fix with AI was asked to fix is, in the history */
  'vision.history.ai.lint-location': '第 {{line}} 行，第 {{column}} 列',
  /** Heading of the description the user wrote for Generate query or Edit with AI, in the history */
  'vision.history.ai.prompt': '提示词',
  /** Heading of the explanation's suggestions an AI improvement made, in the history */
  'vision.history.ai.suggestions': '建议',
  /** Badge on a history entry the API CDN answered */
  'vision.history.cdn': 'API CDN',
  /** Badge on a history entry the API CDN answered from its cache */
  'vision.history.cdn-cache-hit': 'CDN 缓存命中',
  /** A history entry whose result differs from the previous result, which is no longer kept */
  'vision.history.changed': '已更改',
  /**
   * Toggle on a history entry that shows how its request and result differ from the previous
   * successful fetch
   */
  'vision.history.changes': '更改',
  /** Shown instead of the changes when they could not be loaded or rendered */
  'vision.history.changes-failed': '无法显示更改内容。',
  /** Button retrying to show the changes of a history entry */
  'vision.history.changes-retry': '重试',
  /** Above the changes of a history entry: the fetch they are compared with */
  'vision.history.compared-with': '与 {{time}} 的请求进行比较',
  /**
   * Label of the diff of the GROQ query in the changes of a history entry an AI action wrote: the
   * query the action started from, and the one it wrote
   */
  'vision.history.diff.ai-query': 'AI 处理前后的查询',
  /** Label of the diff of the GROQ params in a history entry's changes */
  'vision.history.diff.params': '参数',
  /** Label of the diff of the GROQ query in a history entry's changes */
  'vision.history.diff.query': '查询',
  /** Instead of the query diff, when the two queries only differ in whitespace and line breaks */
  'vision.history.diff.query-formatting-only': '仅格式发生了更改',
  /** Label of the diff of the query result in a history entry's changes */
  'vision.history.diff.result': '结果',
  /**
   * Label of the diff of the request URL in a history entry's changes: the API host, version and
   * dataset, and options such as the perspective
   */
  'vision.history.diff.url': '请求 URL',
  /** Empty state of the history panel */
  'vision.history.empty': '尚未获取任何内容',
  /** Status label for a failed fetch in the history */
  'vision.history.failed': '失败',
  /** Button putting the hidden fields back into the diff out of a history entry's changes */
  'vision.history.hide-hidden': '隐藏它们',
  /** Next to a history entry's changes: the fields the diff leaves out */
  'vision.history.hiding': '隐藏 {{fields}}',
  /** A history entry whose result only differs from the previous one in hidden fields */
  'vision.history.only-hidden-changed': '仅隐藏字段发生了更改',
  /** History reason: Edit with AI changed the tab's query as the user described, and ran it */
  'vision.history.reason.ai.edit': '已使用 AI 编辑',
  /** History reason: AI rewrote the query so its result lists documents, and ran it */
  'vision.history.reason.ai.fit-document-list': '已使用 AI 针对文档列表进行更新',
  /** History reason: Fix with AI in the Lint panel fixed the query's lint findings, and ran it */
  'vision.history.reason.ai.fix-lint': '已使用 AI 修复 Lint 问题',
  /** History reason: Generate query wrote a query from the user's description, and ran it */
  'vision.history.reason.ai.generate': '由 AI 生成',
  /** History reason: Improve query made the explanation's suggestions to the query, and ran it */
  'vision.history.reason.ai.improve': '已根据说明使用 AI 优化',
  /** History reason: a tab opened with a generated query fetched it */
  'vision.history.reason.generated': '已生成查询',
  /** History reason: a link to the tool named a query URL, which opened in a tab and ran */
  'vision.history.reason.link': '已打开链接',
  /** History reason: a live event matched the query's sync tags */
  'vision.history.reason.live': '实时更新',
  /** History reason: the live connection asked every client to refetch */
  'vision.history.reason.live-restart': '实时连接已重启',
  /** History reason: a saved query was loaded into a tab that refetches automatically */
  'vision.history.reason.load': '已加载查询',
  /** History reason: the fetch button was pressed */
  'vision.history.reason.manual': '获取按钮',
  /** History reason: dataset, API version or perspective changed while refetching automatically */
  'vision.history.reason.options': '选项已更改',
  /** History reason: a query URL was pasted into the tab, which runs it */
  'vision.history.reason.paste': '已粘贴 URL',
  /** History reason: a tab that refetches automatically was opened again, or the studio reloaded */
  'vision.history.reason.resume': '自动重新获取已恢复',
  /** History reason: the keyboard shortcut was used */
  'vision.history.reason.shortcut': '键盘快捷键',
  /** A history entry whose result is the same as the previous result, for a changed request */
  'vision.history.same-result': '结果相同',
  /** Button showing the hidden fields in a history entry's changes */
  'vision.history.show-hidden': '显示它们',
  /** Next to a history entry's changes while the hidden fields are shown */
  'vision.history.showing-hidden': '正在显示 {{fields}}，默认隐藏',
  /** A history entry whose result, or the previous one, is too large to compare */
  'vision.history.too-large': '过大，无法比较',
  /** A history entry whose result is the same as the previous result */
  'vision.history.unchanged': '无变化',
  /** Shown in the Lint panel while the query has no lint findings */
  'vision.lint.empty':
    '没有 lint 结果。GROQ 检查器在查询中发现的问题会在您输入时列在此处；选择一个即可在编辑器中选中它。',
  /** Button in the Lint panel that fixes the listed problems with Agent Actions */
  'vision.lint.fix': '使用 AI 修复',
  /** Shown when the lint problems could not be fixed, above the reason */
  'vision.lint.fix.failed': '无法修复这些问题',
  /** Opens the last rejected fix, without running it, to finish by hand */
  'vision.lint.fix.open-anyway': '打开上一次尝试',
  /** Shown while the fixed query is written */
  'vision.lint.fix.progress': '正在修复查询…',
  /** Button in the Lint panel when every listed problem has a suggestion, which it writes in place without Agent Actions */
  'vision.lint.fix.suggestions': '应用建议',
  /** Where a lint finding sits in the query, shown under its message */
  'vision.lint.position': '第 {{line}} 行，第 {{column}} 列',
  /** Where a lint finding caused by a param's value is: the param, and the item in it (`type`, `types[1]`) */
  'vision.lint.position-param': '参数 · {{param}}',
  /** Severity badge of a lint finding */
  'vision.lint.severity.error': '错误',
  /** Severity badge of a lint finding */
  'vision.lint.severity.hint': '提示',
  /** Severity badge of a lint finding */
  'vision.lint.severity.info': '信息',
  /** Severity badge of a lint finding */
  'vision.lint.severity.warning': '警告',
  /** Lint action writing the type, field or operator a schema finding suggests */
  'vision.lint.use-suggestion': '使用 {{suggestion}}',
  /** Button in the request column's action bar that refetches automatically */
  'vision.live.button': '实时获取',
  /** Tooltip of the Live button while automatic refetching is off */
  'vision.live.button.start': '获取，之后每当结果中的文档发生变化时再次获取',
  /** Tooltip of the Stop live button, while the tab refetches automatically */
  'vision.live.button.stop':
    '停止在结果中的文档发生变化时获取。获取仍会按需执行，适用于没有文档变化触发的结果，例如 now()',
  /** Error shown when the live connection breaks */
  'vision.live.error': '实时更新已断开：{{message}}',
  /** The Live fetch button while the tab refetches automatically, stopping it */
  'vision.live.stop': '停止实时',
  /** Button in the Mutate panel adding a mutation to the list */
  'vision.mutate.add': '添加变更',
  /** Adds a mutation creating a document, with the type of the result's first document */
  'vision.mutate.add.create': '创建文档',
  /** Adds a mutation deleting a document, its ID to fill in */
  'vision.mutate.add.delete': '删除文档',
  /** Adds a mutation deleting the documents of the shown result */
  'vision.mutate.add.delete-result': '删除结果中的文档',
  /** Adds a mutation patching a document, its ID to fill in */
  'vision.mutate.add.patch': '修补文档',
  /** Adds a mutation patching the documents of the shown result */
  'vision.mutate.add.patch-result': '修补结果中的文档',
  /** Button applying the mutations a dry run showed */
  'vision.mutate.apply': '应用到 {{dataset}}',
  /** Heading of the error shown when applying the mutations failed */
  'vision.mutate.apply-failed': '未能应用这些变更操作',
  /** Next to Apply while the mutations as they are have had no dry run */
  'vision.mutate.apply-needs-preview': '应用会发送试运行所显示的内容：请先运行一次试运行。',
  /** Option giving array items without a _key one */
  'vision.mutate.auto-keys': '为没有 _key 的数组项添加 _key',
  /** Under the option giving array items a _key */
  'vision.mutate.auto-keys.description': '工作室需要每个数组项都有一个 _key 才能对其进行编辑。',
  /** Button showing a document's changes in the dry run */
  'vision.mutate.changes': '更改',
  /** Shown instead of a document's changes when they could not be loaded or rendered */
  'vision.mutate.changes-failed': '无法显示更改。',
  /** Button retrying to show a document's changes */
  'vision.mutate.changes-retry': '重试',
  /** What the Mutate panel does */
  'vision.mutate.description':
    '按 Mutations API 所接受的格式，以列表形式编写变更操作：create、createOrReplace、createIfNotExists、delete 和 patch，可按 ID 或 GROQ 查询指定。试运行会显示它们对每个文档会做什么，而不会实际更改任何内容；然后“应用”会使用您的账户，将它们在一个事务中写入数据集。',
  /** What the API says went wrong with one of the mutations */
  'vision.mutate.failure-item': '变更操作 {{index}}：{{message}}',
  /** Tooltip and accessible label of the button opening the generate mutations field */
  'vision.mutate.generate.button': '生成变更操作',
  /** Explanation under the generate mutations field */
  'vision.mutate.generate.description':
    'Sanity Agent Actions 会根据您的描述、结果中的文档及其类型来编写变更操作，并通过试运行检查每次尝试；每次尝试都会消耗一个 AI 额度。它们会替换此处的变更操作，撤销操作可将其恢复；在您应用之前不会写入任何内容。',
  /** Shown when no mutations could be generated, above the reason */
  'vision.mutate.generate.failed': '未能生成变更操作',
  /** Accessible label of the description field in the generate mutations bar */
  'vision.mutate.generate.label': '变更操作应该做什么？',
  /** Placeholder of the description field in the generate mutations bar */
  'vision.mutate.generate.placeholder': '将结果中文档的标题更改为 foobar',
  /** Shown while the first attempt at the mutations is written */
  'vision.mutate.generate.progress': '正在编写变更操作……',
  /** Shown while an attempt the dry run turned down is retried */
  'vision.mutate.generate.progress-retry':
    '正在修复变更操作（第 {{attempt}} 次尝试，共 {{max}} 次）……',
  /** Under the dry run: the fields the diffs leave out */
  'vision.mutate.hiding': '与历史记录一样，这些更改不包括 {{fields}}。',
  /** Shown when the mutations are not valid JSON */
  'vision.mutate.invalid-json': '这些变更操作不是有效的 JSON：{{message}}',
  /** Shown when a mutation does not name exactly one thing to do */
  'vision.mutate.invalid-mutation':
    '变更操作 {{index}} 需要恰好指定 create、createOrReplace、createIfNotExists、delete 或 patch 之一。',
  /** Label of the mutations editor */
  'vision.mutate.mutations': '变更操作',
  /** The dry run touched no documents */
  'vision.mutate.no-documents': '这些变更操作未涉及任何文档。',
  /** Shown when the JSON is not a list of mutations */
  'vision.mutate.not-a-list':
    '请编写一个变更操作列表、单个变更操作，或包含变更操作列表的请求正文。',
  /** A document the mutations create */
  'vision.mutate.operation.create': '创建',
  /** A document the mutations delete */
  'vision.mutate.operation.delete': '删除',
  /** A document the mutations touch without changing its content */
  'vision.mutate.operation.none': '无变化',
  /** A document the mutations change */
  'vision.mutate.operation.update': '更新',
  /** Button running the mutations as a dry run */
  'vision.mutate.preview': '试运行',
  /** Heading of the error shown when the dry run failed */
  'vision.mutate.preview-failed': '试运行失败',
  /** Heading of the dry run's outcome */
  'vision.mutate.preview-heading': '试运行',
  /** Shown over a dry run made for other mutations, another dataset or other options */
  'vision.mutate.stale':
    '在此次试运行之后，变更操作、数据集或选项已发生更改。请重新试运行以应用它们。',
  /** How many documents the dry run changes and leaves as they are */
  'vision.mutate.summary': '已更改:{{changed}} · 未更改:{{unchanged}}',
  /** In the Response panel: whether a cache answered the query */
  'vision.network.cache': '缓存',
  /** The API CDN answered from its cache */
  'vision.network.cache.hit': '命中',
  /** Under the details of a CDN cache hit */
  'vision.network.cache.hit-explained':
    'CDN 使用其缓存的响应进行了应答,该响应来自离您较近的位置;查询未到达 API。',
  /** The API CDN answered with a response this session had not seen */
  'vision.network.cache.miss': '未命中,据此会话所知',
  /** The API answered, which caches nothing */
  'vision.network.cache.none': '无,API 对每个请求都返回最新内容',
  /** In the Response panel: the endpoint that answered */
  'vision.network.endpoint': '应答方',
  /** The live API answered */
  'vision.network.endpoint.api': 'API',
  /** The API CDN answered */
  'vision.network.endpoint.cdn': 'API CDN',
  /** In the Response panel: the HTTP method the query was sent with */
  'vision.network.method': '方法',
  /** The query and its params went in the URL */
  'vision.network.method.get': 'GET,查询和参数位于 URL 中',
  /** The query and its params went in the request body */
  'vision.network.method.post': 'POST,查询和参数作为 JSON 请求体',
  /** Under the method of a POST request: why the query was not sent in the URL */
  'vision.network.method.post-explained':
    '查询和参数作为搜索参数共计 {{size}} 个字符;从 {{limit}} 个字符起,@sanity/client 会将其作为 JSON 请求体发送,因为 API 对 URL 长度有限制。选项仍保留在 URL 中。',
  /** In the Response panel: the region the query ran in */
  'vision.network.region': '查询运行于',
  /** The response did not say where the query ran */
  'vision.network.region.unknown': '未报告',
  /** In the Response panel: the round trip and the time on the server */
  'vision.network.timing': '耗时',
  /** In the Response panel: the trace of the request, for Sanity support */
  'vision.network.trace': '跟踪 ID',
  /** Tooltip next to the endpoint in the Response panel while queries go to the API */
  'vision.network.use-cdn-hint': '在选项中启用“使用 API CDN”，以通过 CDN 发送查询。',
  /** Names the info button that shows how to send queries through the API CDN */
  'vision.network.use-cdn-hint.label': '关于 API CDN',
  /** Label of the browser's marker on the Response panel's globe, placed from its time zone */
  'vision.network.you': '你',
  /** Heading of the API version list's dated versions, below its Today option */
  'vision.options.api-version.dated': '带日期的版本',
  /** Under vX in the API version list */
  'vision.options.api-version.experimental': '实验性',
  /** Under v1 in the API version list */
  'vision.options.api-version.legacy': '旧版,不推荐',
  /** Under the first option of the API version list, which is today's date */
  'vision.options.api-version.today': '今天',
  /** Under the API version content variants need, in the API version list */
  'vision.options.api-version.variants': '变体所需',
  /** The first and default option of the dataset, perspective and variant menus, which follows the workspace and navbar */
  'vision.options.auto': '自动',
  /** What a picker's button shows while Auto is selected; the name is what Auto resolves to */
  'vision.options.auto.button': '自动({{name}})',
  /** Label of the Options field that holds the API CDN switch */
  'vision.options.caching-label': '缓存',
  /** Under the dataset menu's Auto option: the workspace's dataset, which it follows */
  'vision.options.dataset.auto.subtitle': '工作区 dataset:{{dataset}}',
  /** Shown in the dataset menu when the search matches no dataset */
  'vision.options.dataset.no-matches': '没有匹配的 dataset',
  /** Heading of the dataset menu's datasets no workspace of this project uses */
  'vision.options.dataset.other-datasets': '其他 dataset',
  /** Placeholder of the search field at the top of the dataset menu */
  'vision.options.dataset.search-placeholder': '搜索 dataset',
  /** Heading of the dataset menu's datasets the other workspaces of this project use */
  'vision.options.dataset.workspace-datasets': '工作区 dataset',
  /** Label for the "Include content source map" switch */
  'vision.options.include-source-map': '包含内容源映射',
  /** Description for the "Include content source map" switch, in its info tooltip */
  'vision.options.include-source-map.description':
    '在响应中添加 resultSourceMap，显示在“内容源映射”标签页中。',
  /** Under the perspective menu's Auto option; the name is the navbar's perspective */
  'vision.options.perspective.auto.subtitle': '跟随 Studio:{{name}}',
  /** Under the perspective menu's API default option while the API version does not parse */
  'vision.options.perspective.default.subtitle': '以 API 版本的默认值为准',
  /**
   * Under the perspective menu's API default option: the perspective the API applies to a query
   * without one, for the selected API version
   */
  'vision.options.perspective.default.subtitle-for-version':
    '在 API 版本 {{apiVersion}} 上默认为 {{perspective}}',
  /** Names the help button beside the perspective menu, which explains perspectives */
  'vision.options.perspective.help': '关于 perspective',
  /** Heading of the perspective menu's group of perspectives only Vision offers */
  'vision.options.perspective.more': '更多 perspective',
  /** Shown in the perspective menu when the search matches no perspective */
  'vision.options.perspective.no-matches': '没有匹配的 perspective',
  /** Under the perspective menu's raw option */
  'vision.options.perspective.raw.subtitle': '所有文档均按存储原样显示,包括草稿和版本',
  /** Placeholder of the search field at the top of the perspective menu */
  'vision.options.perspective.search-placeholder': '搜索 perspective',
  /** Label of the switch that sends queries to the API CDN */
  'vision.options.use-cdn': '使用 API CDN',
  /** Note in the API CDN switch's info tooltip while the studio signs in with a cookie */
  'vision.options.use-cdn.anonymous':
    '此工作室通过 cookie 登录，而 API CDN 永远不会收到该 cookie：它会像对待匿名访客一样响应，显示公开数据集所展示的内容。',
  /**
   * Why the API CDN is asked for but not used: the perspective is the one the perspective
   * select shows, such as "Global (drafts)"
   */
  'vision.options.use-cdn.blocked':
    'API CDN 不提供草稿或发行版内容，因此使用 {{perspective}} 视角的查询会发送到 API。使用已发布或原始视角时则会使用 CDN。',
  /** Heading of the notice shown while the perspective keeps queries off the API CDN */
  'vision.options.use-cdn.blocked.title': '查询发送到 API，而非 CDN',
  /** Description of the API CDN switch, in its info tooltip */
  'vision.options.use-cdn.description':
    '将查询发送到 API CDN，类似于 @sanity/client 中的 useCdn: true，适用于已发布和原始视角：草稿和发行版始终发送到 API。其响应会被缓存最多一分钟；网络面板会显示响应是否来自缓存。',
  /** The short line under the API CDN switch; the rest is in its tooltip */
  'vision.options.use-cdn.summary': '缓存响应,适用于已发布和原始内容',
  /** Button in the API CDN notice switching the tab to the published perspective */
  'vision.options.use-cdn.use-published': '使用已发布视角',
  /** Label of the variant field */
  'vision.options.variant-label': '变体',
  /** Under the variant menu's Auto option; the name is the navbar's variant */
  'vision.options.variant.auto.subtitle': '跟随 studio:{{name}}',
  /** Under the variant menu's Auto option while the navbar has no variant selected */
  'vision.options.variant.auto.subtitle-none': '跟随 studio,但其未选择任何变体',
  /** Variant option sending no variant */
  'vision.options.variant.none': '无',
  /** Under the variant menu's None option */
  'vision.options.variant.none.subtitle': '不带变体的查询',
  /**
   * Accessible name of the chip in the request column's action bar while the tab queries another
   * dataset than the workspace; the chip shows a database icon and the dataset name
   */
  'vision.overrides.dataset.button': 'Dataset {{dataset}}',
  /** Tooltip of the dataset override chip */
  'vision.overrides.dataset.tooltip':
    'Dataset {{dataset}} 与工作区 dataset {{workspaceDataset}} 不同。选择以在“选项”中更改。',
  /**
   * Accessible name of the chip in the request column's action bar while the tab's perspective
   * differs from the navbar's; the chip shows the perspective menu's icon and the perspective name
   */
  'vision.overrides.perspective.button': 'Perspective {{perspective}}',
  /** Tooltip of the perspective override chip; both names as the perspective select shows them */
  'vision.overrides.perspective.tooltip':
    'Perspective {{perspective}} 与全局 perspective {{globalPerspective}} 不同。选择以在“选项”中更改。',
  /** Chip in the request column's action bar while the tab sends no variant but the navbar has one */
  'vision.overrides.variant.button': '无变体',
  /** Tooltip of the variant override chip */
  'vision.overrides.variant.tooltip':
    '查询不发送变体,这与全局变体 {{variant}} 不同。选择以在“选项”中更改。',
  /** Accessible label for collapsing a bottom panel */
  'vision.panel.collapse': '折叠面板',
  /** Label of the Delta tab in the response panel, which tests the query in delta mode */
  'vision.panel.delta': '差异',
  /** Accessible label for expanding a bottom panel */
  'vision.panel.expand': '展开面板',
  /** Label of the "Explain" tab in the response panel: the query plan and an explanation */
  'vision.panel.explain': '解释',
  /** Label of the Functions tab in the request panel */
  'vision.panel.functions': '函数',
  /** Label of the "History" tab in the response panel */
  'vision.panel.history': '历史记录',
  /** Label of the "Lint" tab in the request panel, listing the query's lint findings */
  'vision.panel.lint': 'Lint',
  /** Label of the Mutate tab in the response panel, which runs and applies mutations */
  'vision.panel.mutate': '变更',
  /** Label of the "Options" panel in the request column */
  'vision.panel.options': '选项',
  /** Label of the "Response" tab in the response panel */
  'vision.panel.response': '响应',
  /** Label of the "Content Source Map" tab in the response panel */
  'vision.panel.source-map': 'Content Source Map',
  /** Button adding an item to a list param in the params form */
  'vision.params-form.add-item': '添加项',
  /** Placeholder of a params form field that takes any JSON value */
  'vision.params-form.any-placeholder': '任意 JSON 值；其他文本将作为字符串发送',
  /** Accessible label of the button setting a param the query treats as optional to null */
  'vision.params-form.clear': '将 ${{name}} 设为 null',
  /** Accessible label of the info icon showing a params form field's type and usages */
  'vision.params-form.details': '关于 ${{name}}',
  /** Shown in the params form when the query uses no params */
  'vision.params-form.empty': '该查询未使用任何参数。其中的每个 $name 都会在此处生成一个字段。',
  /** Shown in the params form while the params JSON cannot be parsed */
  'vision.params-form.invalid-json': '参数不是有效的 JSON。请在 JSON 视图中修正后再在此处编辑。',
  /** A boolean param's value is not true or false; it is sent anyway */
  'vision.params-form.invalid.boolean': '不是 true 或 false；仍将以 {{value}} 发送',
  /** A document type param's value is not a document type of the workspace; it is sent anyway */
  'vision.params-form.invalid.document-type': '不是该工作区中的文档类型；仍将发送',
  /** A whole number param (a slice bound, a count, a field of whole numbers) holds a fraction */
  'vision.params-form.invalid.integer': '不是整数，而切片需要整数',
  /** A list param's value is not a list; it is sent anyway */
  'vision.params-form.invalid.list': '不是列表；仍将以 {{value}} 发送',
  /** A number param's value is above the largest value the query or the schema takes */
  'vision.params-form.invalid.max': '大于 {{max}};仍会发送',
  /** A number param's value is below the smallest value the query or the schema takes */
  'vision.params-form.invalid.min': '小于 {{min}};仍会发送',
  /** A number param's value is not a number; it is sent anyway */
  'vision.params-form.invalid.number': '不是数字；将以文本形式发送',
  /** A param's value is not one of the values the schema allows; it is sent anyway */
  'vision.params-form.invalid.option': '不是已知值之一；仍将发送',
  /** A text param's value is not text; it is sent anyway */
  'vision.params-form.invalid.string': '不是文本；仍将以 {{value}} 发送',
  /** Accessible label of an item input of a list param in the params form */
  'vision.params-form.item-label': '${{name}}，第 {{index}} 项',
  /** Placeholder of an item input of a list param in the params form */
  'vision.params-form.item-placeholder': '项',
  /** Shown in the params form when the workspace schema could not be read */
  'vision.params-form.no-schema': '类型仅来自查询本身：无法读取工作区架构。',
  /** Placeholder of a params form field without a value, and the state of an unset boolean */
  'vision.params-form.not-set': '未设置',
  /** Placeholder of a params form field whose param is null; typing sends text instead */
  'vision.params-form.null': 'null',
  /** Accessible label of the preview of an object param, which opens a dialog to edit its keys */
  'vision.params-form.object.edit': '编辑 {{name}}',
  /** In the dialog of an object param whose keys are neither read by the query nor set */
  'vision.params-form.object.empty': '查询未读取此参数的任何键。请使用参数 JSON 添加。',
  /** Button removing a param the query does not use from the params */
  'vision.params-form.remove': '移除',
  /** Button removing every param the query does not use from the params */
  'vision.params-form.remove-all': '全部移除',
  /** Accessible label of the button removing an item from a list param */
  'vision.params-form.remove-item': '移除项',
  /** Tooltip of the alert icon of a params form field whose param has no value */
  'vision.params-form.required': '在此参数有值之前,查询会失败',
  /** Shown in the params form when the query does not parse */
  'vision.params-form.syntax-error': '该查询无法解析，因此其参数列出时不含类型。',
  /** In the details tooltip of a params form field: the type of value the query expects */
  'vision.params-form.type-detail': '类型:{{type}}',
  /** Type hint of a params form field: any JSON value */
  'vision.params-form.type.any': '任意 JSON 值',
  /** Type hint of a params form field: true or false */
  'vision.params-form.type.boolean': 'true 或 false',
  /** Type hint of a params form field: an ISO 8601 date and time */
  'vision.params-form.type.datetime': '日期和时间（ISO 8601）',
  /** Type hint of a params form field: a document ID */
  'vision.params-form.type.document-id': '文档 ID',
  /** Type hint of a params form field: one of the workspace's document types */
  'vision.params-form.type.document-type': '文档类型',
  /** Type hint of a params form field: a whole number */
  'vision.params-form.type.integer': '整数',
  /** Type hint of a params form field: a list of values */
  'vision.params-form.type.list': '列表，每项为 {{type}}',
  /** Type hint of a params form field: a number with a largest value */
  'vision.params-form.type.max': '{{type}},最大为 {{max}}',
  /** Type hint of a params form field: a number with a smallest value */
  'vision.params-form.type.min': '{{type}},最小为 {{min}}',
  /** Type hint of a params form field: a number */
  'vision.params-form.type.number': '数字',
  /** Type hint of a params form field: an object whose keys the query reads */
  'vision.params-form.type.object': '对象',
  /** Type hint of a params form field: a number between a smallest and a largest value */
  'vision.params-form.type.range': '{{type}},范围从 {{min}} 到 {{max}}',
  /** Type hint of a params form field: text */
  'vision.params-form.type.string': '文本',
  /** Accessible label of the info icon by the unused params heading, about where types come from */
  'vision.params-form.types-details': '关于参数类型',
  /** Heading of the params the query does not use, listed in the params form */
  'vision.params-form.unused': '查询未使用',
  /** Before the expressions that use a param, in the params form */
  'vision.params-form.used-in': '用于',
  /** Accessible label of the `…` menu next to the params view tabs */
  'vision.params.actions': '参数操作',
  /** Accessible label of the button next to the params view tabs that copies the params */
  'vision.params.copy': '复制参数',
  /** Menu item in the params `…` menu exporting TypeScript types for the params */
  'vision.params.export-typescript': '导出 TypeScript…',
  /** Tooltip of the params export menu items when the query uses no params */
  'vision.params.export-unavailable': '该查询未使用任何可导出类型的参数',
  /** Menu item in the params `…` menu exporting a Zod schema for the params */
  'vision.params.export-zod': '导出 Zod…',
  /** Note at the top of the dialog exporting types for the params */
  'vision.params.export.source':
    '根据查询使用每个参数的方式,并对照工作区 schema 推断,与参数表单确定类型的方式相同。',
  /** Shown in the params export dialog when the workspace schema could not be read */
  'vision.params.export.source-no-schema':
    '根据查询使用每个参数的方式推断。无法读取工作区 schema,因此与字段比较的参数仅按查询所能提供的信息确定类型。',
  /** Caution in the params export dialog when the query does not parse */
  'vision.params.export.syntax-error': '该查询无法解析,因此在可解析之前,其参数的类型为 unknown。',
  /** Title of the dialog exporting TypeScript types for the params */
  'vision.params.export.title-typescript': '将参数导出为 TypeScript',
  /** Title of the dialog exporting a Zod schema for the params */
  'vision.params.export.title-zod': '将参数导出为 Zod',
  /** Accessible label of the button next to the params view menu that reformats the params JSON */
  'vision.params.format': '格式化参数',
  /** Accessible label of the params view dropdown, with the view it shows such as JSON */
  'vision.params.view.button': '参数编辑方式:{{view}}',
  /** Menu item editing the params as a form inferred from the query */
  'vision.params.view.form': '表单',
  /** Menu item editing the params as JSON */
  'vision.params.view.json': 'JSON',
  /** Accessible label of the menu switching how the params are edited */
  'vision.params.view.label': '参数编辑方式',
  /** Toast shown after a query URL was pasted and loaded into the tab */
  'vision.paste.parsed': '已从粘贴的 URL 加载查询',
  /** Toast shown after a curl command for a query was pasted and loaded into the tab */
  'vision.paste.parsed-curl': '已从粘贴的 cURL 命令加载查询',
  /** Toast shown when a pasted URL used a content variant the tab does not send */
  'vision.paste.unavailable-variant':
    '粘贴的 URL 使用了“{{variant}}”变体；请在导航栏中选择该变体以使用它运行查询。',
  /** Toast shown when the dataset of a pasted URL is not available here */
  'vision.paste.unknown-dataset':
    '粘贴的 URL 中的数据集“{{dataset}}”在此处不可用，将保留当前数据集。',
  /** Toast shown when the perspective of a pasted URL cannot be used */
  'vision.paste.unsupported-perspective': '粘贴的 URL 中的视角在此处不受支持，将保留当前视角。',
  /** Toast shown when a pasted URL used a content variant, but this workspace has variants switched off */
  'vision.paste.variants-disabled':
    '粘贴的 URL 使用了“{{variant}}”变体；此工作区已关闭变体功能，因此查询将不使用该变体运行。',
  /** Accessible label for the query actions menu */
  'vision.query.actions': '查询操作',
  /** Tooltip when automatic refetching is not available for the API version */
  'vision.query.auto-refetch.unsupported': '自动重新获取需要 API 版本 v2021-03-25 或更高版本。',
  /** Accessible label of the button in the query editor's corner that copies the query */
  'vision.query.copy': '复制查询',
  /** Menu item opening the export query dialog */
  'vision.query.export': '导出查询…',
  /** Accessible label of the button in the query editor's corner that reformats the query */
  'vision.query.format': '格式化查询',
  /** Toast shown when the query could not be reformatted */
  'vision.query.prettify.failed': '无法美化查询',
  /** The Fetch button while a fetch is running, stopping it; paired with Stop live */
  'vision.query.stop': '停止',
  /** Tooltip and accessible label of the Stop button, which stops the running fetch only */
  'vision.query.stop.description': '停止获取',
  /**
   * Button next to Fetch in the classic tool that switches to the redesigned one
   * @deprecated no longer in use
   */
  'vision.redesign.try': '试用新版设计',
  /**
   * Tooltip of the button next to Fetch in the classic tool that switches to the redesign
   * @deprecated no longer in use
   */
  'vision.redesign.try.description':
    '切换到重新设计的 Vision（测试版）。您可以随时从其侧边栏切换回去。',
  /** Empty state of the response panel before anything was fetched */
  'vision.response.empty': '尚未获取任何内容',
  /** Label for the payload size in the response tab */
  'vision.response.payload-size': '有效负载大小',
  /** Label for the sync tags in the response tab */
  'vision.response.sync-tags': '同步标签',
  /** Shown when the response carried no sync tags */
  'vision.response.sync-tags.none': '响应中没有同步标签',
  /** Tooltip of a sync tag that stands for the whole of another dataset, read through a cross-dataset reference */
  'vision.response.sync-tags.other-dataset':
    '此标签涵盖 dataset “{{dataset}}” 的全部内容,通过跨 dataset 引用读取。使用 Sanity Live 或实时获取时,该 dataset 中的任何更改都会触发重新获取。',
  /** Under the sync tags when looking up what they stand for failed */
  'vision.response.sync-tags.resolve-failed': '无法解析同步标签:{{message}}',
  /** Under the sync tags while the lookup of what they stand for is running */
  'vision.response.sync-tags.resolving': '正在解析同步标签…',
  /** Tooltip of the Sync tags label while it shows what the tags stand for */
  'vision.response.sync-tags.show-raw': '显示原始同步标签',
  /** Tooltip of the Sync tags label while it shows the tags as they came */
  'vision.response.sync-tags.show-resolved': '显示同步标签所代表的内容',
  /** Tooltip of a sync tag the lookup could not resolve */
  'vision.response.sync-tags.unresolved':
    '未解析:在查找的 {{budget}} 次探测内,查询所比较或读取的类型、slug、文档或 dataset 均未对应此标签。',
  /** Tooltip of the sync tag that stands for the whole dataset, the `*` or `ALL` tag */
  'vision.response.sync-tags.wildcard':
    '此标签涵盖整个 dataset。使用 Sanity Live 或实时获取时,dataset 中的任何更改都会触发重新获取。',
  /** Under the query URL when the request went out as a POST body rather than that URL */
  'vision.response.url.sent-as-post':
    '以 POST 正文形式发送：查询和参数对 URL 来说太长了，因此 @sanity/client 将其以 JSON 形式发送。将此 URL 粘贴到 Vision 中仍可加载该查询。',
  /** Toast shown after the whole result was copied from the result tree or graph */
  'vision.result.copied': '结果已复制到剪贴板',
  /** Toast shown after a value in the result was copied, with its path such as [0].author.name */
  'vision.result.copied-value': '已复制 {{path}}',
  /**
   * Button in the result's action bar copying the result as JSON
   * @deprecated no longer in use
   */
  'vision.result.copy': '复制结果',
  /** Button next to each property in the result tree, copying its value */
  'vision.result.copy-value': '复制值',
  /** Toast confirming the document list copied a document's ID */
  'vision.result.documents.copied-id': '已复制 {{id}}',
  /** Button on a row of the document list copying the document's ID */
  'vision.result.documents.copy-id': '复制 ID',
  /** Empty state of a document list whose result lists no documents */
  'vision.result.documents.empty': '结果中没有文档',
  /** Button in the document list that has Agent Actions change the query for the list to show it */
  'vision.result.documents.fit': '使用 AI 更新查询',
  /** Shown beside the button over a list whose rows lack attributes the list shows, which it names */
  'vision.result.documents.fit.description':
    '这些行没有 {{fields}}。Agent Actions 可以将它们添加到查询中,并保留其筛选条件和注释;每次尝试会消耗 1 个 AI 额度。',
  /** Shown under the expected shape when the result is not a document list */
  'vision.result.documents.fit.description-invalid':
    'Agent Actions 可以修改查询以列出文档,并保留其筛选条件和注释;每次尝试会消耗 1 个 AI 额度。',
  /** Shown when the query could not be changed for the document list, above the reason */
  'vision.result.documents.fit.failed': '无法更新查询',
  /** Shown while the first attempt at the query for the document list is written */
  'vision.result.documents.fit.progress': '正在为列表更新查询…',
  /** Shown when the result is not an array, so Documents cannot list it */
  'vision.result.documents.invalid.not-array':
    '此结果不是数组,因此 Documents 无法列出它。_id 为必填项。_type、title、subtitle 和 media 为可选项。预期结构:',
  /** Button on a row of the document list opening the document in a new browser tab */
  'vision.result.documents.open-new-tab': '在新标签页中打开',
  /** Tooltip and accessible label of the button after an `_id` or `_ref` in the result tree, opening that document */
  'vision.result.edit-document': '编辑文档',
  /** Empty state of the result view */
  'vision.result.empty': '运行查询以在此处查看结果',
  /** Menu item saving the result as a CSV file */
  'vision.result.export-csv': '导出 CSV',
  /** Menu item saving the result as a JSON file */
  'vision.result.export-json': '导出 JSON',
  /** Menu item opening the TypeScript export dialog */
  'vision.result.export-typescript': '导出 TypeScript…',
  /** Menu item opening the Zod export dialog */
  'vision.result.export-zod': '导出 Zod…',
  /** Button on a graph node hiding the objects and arrays it holds */
  'vision.result.graph.collapse': '隐藏其包含的内容',
  /** Button fitting the whole graph in view */
  'vision.result.graph.fit': '适应视图',
  /** Accessible label of the graph, saying how to move around in it */
  'vision.result.graph.label':
    '结果图：拖动可移动，滚动可缩放；聚焦时，方向键可移动，+ 和 - 可缩放，0 可适应视图',
  /** Ends the note on a graph that leaves part of this result out */
  'vision.result.graph.left-out-hint': '树形视图和 JSON 视图显示全部内容。',
  /** Note on a graph of a result with more objects and arrays than it draws */
  'vision.result.graph.node-limit': '仅绘制前 {{nodes}} 个对象和数组。',
  /**
   * Note on a graph whose objects or arrays have more entries than it lists; the nodes are the
   * ones in this result, each with its number of entries
   */
  'vision.result.graph.partial': '仅列出 {{nodes}} 的前 {{rows}} 个条目。',
  /** An object or array in the note, with how many entries it has (always more than listed) */
  'vision.result.graph.partial.node': '{{name}}（{{entries}} 个条目）',
  /** Title of the graph node of the result itself */
  'vision.result.graph.root': '结果',
  /** Button zooming into the graph */
  'vision.result.graph.zoom-in': '放大',
  /** Button zooming out of the graph */
  'vision.result.graph.zoom-out': '缩小',
  /** Tooltip and accessible label of the result header's menu of export and save options */
  'vision.result.more-actions': '更多操作',
  /** Accessible label of the result view dropdown, with the view it shows such as JSON */
  'vision.result.view.button': '结果视图:{{view}}',
  /** View listing a result shaped `*[]{_id, _type, title?, subtitle?, media?}` as document previews */
  'vision.result.view.documents': 'Documents',
  /** View showing the result as a graph of its objects and arrays */
  'vision.result.view.graph': '图形',
  /** View showing the result as indented JSON text, to select and copy from */
  'vision.result.view.json': 'JSON',
  /** Accessible label of the menu that switches how the result shows */
  'vision.result.view.label': '结果视图',
  /** View showing the result as a tree to browse */
  'vision.result.view.tree': '树形',
  /** Empty state of the Shared tabs and Restore tabs drawers when the search matches nothing */
  'vision.saved.empty-search': '没有符合搜索条件的查询',
  /** Menu item loading a shared tab into the active tab */
  'vision.saved.load-in-current-tab': '加载到当前标签页',
  /** Menu item opening a shared tab in a new tab */
  'vision.saved.open-in-new-tab': '在新标签页中打开',
  /** Menu item renaming a shared tab */
  'vision.saved.rename': '重命名',
  /** Toast shown when an opened shared tab used a content variant the tab does not send */
  'vision.saved.unavailable-variant':
    '此已保存查询使用了“{{variant}}”变体；请在导航栏中选择它以使用该变体运行查询。',
  /** Toast shown when an opened shared tab names a dataset that is not available here */
  'vision.saved.unknown-dataset':
    '此已保存查询的数据集“{{dataset}}”在此处不可用，将保留当前数据集。',
  /** Toast shown when an opened shared tab used a content variant, but this workspace has variants switched off */
  'vision.saved.variants-disabled':
    '此已保存查询使用了“{{variant}}”变体；此工作区已关闭变体功能，因此查询将在没有该变体的情况下运行。',
  /** Completion detail of a document type name without a title, in `_type == "…"` */
  'vision.schema.editor.document-type': '文档类型',
  /** Under a field's type in its completion info and hover: the schema types that declare it */
  'vision.schema.editor.field-of': '{{types}} 的字段',
  /** Link at the end of an operator's hover documentation in the query editor */
  'vision.schema.editor.operator-reference': 'GROQ 运算符参考',
  /** Under a param's type in its hover, when the params give it no value yet */
  'vision.schema.editor.param-not-set': '参数中尚无值;根据查询的使用方式推断',
  /** Under a param's type in its hover: the type is its value in the params */
  'vision.schema.editor.param-value': '其在参数中的值',
  /** Completion detail of the fields every document or reference has (`_id`, `_ref`) */
  'vision.schema.editor.system-field': '系统字段',
  /** Explains the settings that switch Vision's AI features off */
  'vision.settings.ai.description':
    '这些功能通过 Sanity Agent Actions 撰写内容,并使用您组织的 AI 额度。请关闭不需要的功能;该选择会保存在此浏览器中。',
  /** Switch in the settings for editing queries with Agent Actions */
  'vision.settings.ai.edit-query': '编辑查询',
  /** Description of the switch for editing queries with Agent Actions */
  'vision.settings.ai.edit-query.description': '“编辑”会按您的描述修改查询。',
  /** Switch in the settings that turns every AI feature on or off */
  'vision.settings.ai.enabled': '使用 AI 功能',
  /** Switch in the settings for explaining queries with Agent Actions */
  'vision.settings.ai.explain-query': '解释查询',
  /** Description of the switch for explaining queries with Agent Actions */
  'vision.settings.ai.explain-query.description': '在“解释”面板中向我解释。查询计划仍然可用。',
  /** Switch in the settings for fixing lint problems with Agent Actions */
  'vision.settings.ai.fix-lint': '修复 lint 问题',
  /** Description of the switch for fixing lint problems with Agent Actions */
  'vision.settings.ai.fix-lint.description':
    'Lint 面板中的“使用 AI 修复”会修复 linter 发现的问题。',
  /** Switch in the settings for generating mutations with Agent Actions */
  'vision.settings.ai.generate-mutations': '生成 mutation',
  /** Description of the switch for generating mutations with Agent Actions */
  'vision.settings.ai.generate-mutations.description':
    '在 Mutate 面板中,“生成”会根据描述编写 mutation。',
  /** Switch in the settings for generating queries with Agent Actions */
  'vision.settings.ai.generate-query': '生成查询',
  /** Description of the switch for generating queries with Agent Actions */
  'vision.settings.ai.generate-query.description': '“生成”会根据描述编写查询。',
  /** Title of the settings that switch Vision's AI features off */
  'vision.settings.ai.title': 'AI 功能',
  /** Button in the settings dialog that clears the stored state */
  'vision.settings.clear-storage': '清除存储',
  /** Confirmation button for clearing the storage */
  'vision.settings.clear-storage.confirm': '是的，清除存储',
  /** Explanation of what clearing the storage does */
  'vision.settings.clear-storage.description':
    '删除您的个人已保存查询和函数库，重置此浏览器中的打开标签页和这些默认设置，并返回到经典版 Vision 工具。共享查询将被保留。',
  /** Toast shown after the storage was cleared */
  'vision.settings.clear-storage.success': '存储已清除',
  /** Explanation at the top of the settings dialog */
  'vision.settings.description': '新标签页的默认设置。已打开的标签页将保留各自的选项。',
  /** Switch in the settings that reformats a prettified query when the query editor is resized */
  'vision.settings.editor.auto-format-on-resize': '调整大小时自动格式化 GROQ',
  /** Description of the switch that reformats a prettified query when the query editor is resized */
  'vision.settings.editor.auto-format-on-resize.description':
    '当查询编辑器变宽或变窄时,通过 Prettify 排版的查询会按新的宽度重新排版。您自行格式化的查询将保持不变。',
  /** Title of the settings section about the query editor */
  'vision.settings.editor.title': '查询编辑器',
  /** Explains the settings that pick the snippets of the Export query dialog and their order */
  'vision.settings.export-snippets.description':
    '“导出查询”对话框提供的代码片段,按此顺序显示为标签页。请关闭您不使用的片段;该选择会保存在此浏览器中。',
  /** Accessible label of the button that moves an export snippet one tab later */
  'vision.settings.export-snippets.move-down': '下移 {{snippet}}',
  /** Accessible label of the button that moves an export snippet one tab earlier */
  'vision.settings.export-snippets.move-up': '上移 {{snippet}}',
  /** Button that shows every export snippet again, in the default order */
  'vision.settings.export-snippets.reset': '重置为默认值',
  /** Title of the settings that pick the snippets of the Export query dialog */
  'vision.settings.export-snippets.title': '导出代码片段',
  /** Explains the setting listing the fields left out of History diffs */
  'vision.settings.history-diff.description':
    '每行一个字段路径。路径会匹配结果中任意深度的字段，因此 _rev 会隐藏其中每个文档的修订版本。每个差异对比仍可以显示它们。',
  /** Button restoring the default fields left out of History diffs */
  'vision.settings.history-diff.reset': '重置为默认值',
  /** Label of the setting listing the fields left out of History diffs */
  'vision.settings.history-diff.title': '在历史记录差异对比中隐藏的字段',
  /** Switch in the settings that lets the Sync tags row show what each tag stands for */
  'vision.settings.response.resolve-sync-tags': '解析同步标签',
  /** Description of the switch that lets the Sync tags row show what each tag stands for */
  'vision.settings.response.resolve-sync-tags.description':
    '显示响应面板中每个同步标签所代表的文档:所有文档、某个类型、某个 id 或某个 slug。点击“同步标签”可切换为原始标签。查找文档时,会向响应所来自的 dataset 额外发送几个查询。',
  /** Title of the settings section about the Response panel */
  'vision.settings.response.title': '响应面板',
  /** Switch in the settings that turns the Content Source Map features on */
  'vision.settings.source-map.enabled': 'Content Source Map 功能',
  /** Description of the switch in the settings that turns the Content Source Map features on */
  'vision.settings.source-map.enabled.description':
    '显示“包含 content source map”选项和 Content Source Map 标签页。关闭时,查询和导出查询代码片段都不会请求 source map。',
  /** Label of the setting picking the `resultSourceMap` value queries send */
  'vision.settings.source-map.format': 'Source map 格式',
  /** Option of the content source map format setting: `resultSourceMap: true` */
  'vision.settings.source-map.format.default': '标准 (true)',
  /** Description of the setting picking the `resultSourceMap` value queries send */
  'vision.settings.source-map.format.description':
    '每当查询请求 source map 时发送的 resultSourceMap 值:包括开启“包含 content source map”时、通过“获取 source map”以及在导出查询代码片段中。',
  /** Option of the content source map format setting: `resultSourceMap: 'withKeyArraySelector'` */
  'vision.settings.source-map.format.with-key-array-selector':
    '按 _key 标识数组项 (withKeyArraySelector)',
  /** Title of the settings section about Content Source Maps */
  'vision.settings.source-map.title': 'Content Source Map',
  /** Title of the settings dialog */
  'vision.settings.title': '设置',
  /** Empty state of the shared tabs panel */
  'vision.shared.empty': '暂无共享查询。分享一个已保存的查询，使其对使用此数据集的所有人可用。',
  /** Shortcut description: close dialogs and menus */
  'vision.shortcuts.close': '关闭对话框和菜单',
  /** Shortcut description: close the query tab that is showing */
  'vision.shortcuts.close-tab': '关闭当前标签页',
  /** Shortcut that lists the functions matching the name being typed in the query editor */
  'vision.shortcuts.complete': '补全函数名称',
  /** Shortcut description: copy the query, or the params while they have focus */
  'vision.shortcuts.copy-query': '复制查询',
  /** Shortcut that turns the selected projection, or the one around the cursor, into a custom function */
  'vision.shortcuts.extract-function': '将光标处的投影提取为函数',
  /** Shortcut description: run the query */
  'vision.shortcuts.fetch': '获取查询',
  /** Shortcut description: open a new query tab */
  'vision.shortcuts.new-tab': '打开新标签页',
  /** Shortcut description: move the cursor to the next lint finding in the query editor */
  'vision.shortcuts.next-finding': '跳转到下一个检查结果',
  /** Shortcut description: show the query tab after the current one, the first after the last */
  'vision.shortcuts.next-tab': '转到下一个标签页',
  /** Shortcut description: reformat the query, or the params JSON while it has focus */
  'vision.shortcuts.prettify': '美化查询',
  /** Shortcut description: show the query tab before the current one, the last before the first */
  'vision.shortcuts.previous-tab': '转到上一个标签页',
  /**
   * Note under the tab shortcuts in the keyboard shortcuts dialog. Browsers keep VS Code's keys
   * for their own tabs, except in an app window, which has none; `keys` lists them, eg "⌘+N, ⌘+W"
   */
  'vision.shortcuts.tabs-app-window':
    'VS Code 自带的标签页快捷键在已安装的应用窗口中同样有效：{{keys}}',
  /** Title of the keyboard shortcuts dialog */
  'vision.shortcuts.title': '键盘快捷键',
  /** Sidebar item and drawer title for the tabs closed in the last 30 days, which can be reopened */
  'vision.sidebar.closed-tabs': '恢复标签页',
  /** Sidebar toggle: show icons only */
  'vision.sidebar.collapse': '收起侧边栏',
  /** Sidebar toggle: show labels next to the icons */
  'vision.sidebar.expand': '展开侧边栏',
  /** Accessible label for the sidebar navigation */
  'vision.sidebar.label': 'Vision 侧边栏',
  /** Sidebar item opening the settings dialog */
  'vision.sidebar.settings': '设置',
  /** Sidebar item and drawer title for shared tabs, the tabs stored as shared queries */
  'vision.sidebar.shared-queries': '共享查询',
  /** Sidebar item opening the keyboard shortcuts dialog */
  'vision.sidebar.shortcuts': '键盘快捷键',
  /** Empty state of the content source map panel */
  'vision.source-map.empty':
    '响应中没有内容来源映射。请在“选项”中打开“包含内容来源映射”后重新获取。',
  /** Empty state of the content source map panel after "Fetch source map" came back without one */
  'vision.source-map.empty-after-fetch': '查询返回的结果不包含内容源映射（content source map）。',
  /** Button in the content source map panel that runs the query once with a source map */
  'vision.source-map.fetch': '获取源映射',
  /** Explains the "Fetch source map" button */
  'vision.source-map.fetch.description':
    '仅为此标签页使用源映射运行一次查询。结果和您的选项保持不变。',
  /** Shown when "Fetch source map" failed; `message` is the error */
  'vision.source-map.fetch.error': '无法获取源映射：{{message}}',
  /** Explains the "Include content source map" option, next to the button that shows it */
  'vision.source-map.include-hint':
    '若要在每次获取时都获得源映射，请在“选项”中开启“Include content source map”。导出查询代码片段时也会请求源映射。',
  /** Beside the content source map's view menu, when the map came from "Fetch source map" */
  'vision.source-map.one-off': '已获取一次，直到下次获取',
  /** Button in the content source map panel that opens Options on "Include content source map" */
  'vision.source-map.show-option': '显示选项',
  /** Accessible label of the divider between the result and the response details panel */
  'vision.split.bottom-panel':
    '调整响应详情面板大小：拖动或使用方向键；Home 和 End 可到达边界，Enter 可重置',
  /** Accessible label of the divider between the query editor and the params */
  'vision.split.query-params':
    '调整查询和参数的大小：拖动或使用方向键；Home 和 End 跳到边界，Enter 重置',
  /** Accessible label of the divider between the request and response panes */
  'vision.split.request-response':
    '调整请求和响应面板大小：拖动或使用方向键；Home 和 End 可到达边界，Enter 可重置',
  /** Toast shown when the tab being shared is the same query as one already shared */
  'vision.tabs.already-shared': '此标签页已被共享',
  /** Accessible label for the button closing a query tab */
  'vision.tabs.close-tab': '关闭标签页',
  /** Accessible label for the list of query tabs */
  'vision.tabs.label': '查询标签页',
  /** Accessible label for the button opening a new query tab */
  'vision.tabs.new-tab': '新建标签页',
  /**
   * Menu item sharing a tab with everyone using the dataset, or sharing a shared tab again after
   * it changed, and the title of the dialog confirming a first share
   */
  'vision.tabs.share': '共享标签页',
  /** Toast shown when sharing a tab failed */
  'vision.tabs.share-failed': '无法共享标签页',
  /** Toast shown when a tab was shared */
  'vision.tabs.share-success': '标签页已共享',
  /** Toast shown when a shared tab was shared again, replacing what was shared */
  'vision.tabs.share-update-success': '共享标签页已更新',
  /** Accessible label of the icon marking a tab the user shared */
  'vision.tabs.shared': '共享标签页',
  /** Toast shown when edits to a shared tab could not be saved, so they are undone */
  'vision.tabs.sync-failed': '无法保存您对共享标签页的编辑',
  /** Placeholder of the input renaming a tab */
  'vision.tabs.title-placeholder': '标签页标题',
  /** Menu item that stops sharing a tab: the tab stays open, only for the user who shared it */
  'vision.tabs.unshare': '取消共享标签页',
  /** Toast shown when unsharing a tab failed */
  'vision.tabs.unshare-failed': '无法取消共享标签页',
  /** Toast shown when a tab was unshared */
  'vision.tabs.unshare-success': '标签页已取消共享',
  /** Title of a tab whose query is still empty */
  'vision.tabs.untitled': '未命名查询',
  /** Title the browser shows for the WebMCP tool that lints a query */
  'vision.webmcp.check-query': '在 Vision 中检查 GROQ 查询',
  /** Title the browser shows for the WebMCP tool that describes the workspace schema */
  'vision.webmcp.describe-schema': '在 Vision 中描述工作区架构',
  /** Title the browser shows for the WebMCP tool that returns a query plan */
  'vision.webmcp.explain-query': '在 Vision 中解释 GROQ 查询',
  /** Title the browser shows for the WebMCP tool that reads the active Vision tab */
  'vision.webmcp.get-state': '读取已打开的 Vision 标签页',
  /** Title the browser shows for the WebMCP tool that opens a query in a new tab */
  'vision.webmcp.open-query': '在 Vision 中打开 GROQ 查询',
  /** Title the browser shows for the WebMCP tool that runs mutations as a dry run */
  'vision.webmcp.preview-mutations': '在 Vision 中预览变更',
  /** Title the browser shows for the WebMCP tool that runs a query */
  'vision.webmcp.run-query': '在 Vision 中运行 GROQ 查询',
})
