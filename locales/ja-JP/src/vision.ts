import {removeUndefinedLocaleResources} from 'sanity'

export default removeUndefinedLocaleResources({
  /** Label for action "Copy to clipboard", tied to the "Query URL" field. Also used for accessibility purposes on button */
  'action.copy-url-to-clipboard': 'クリップボードにコピー',
  /**
   * Label for deleting a query
   * @deprecated no longer in use
   */
  'action.delete': '削除',
  /**
   * Label for editing a query's title
   * @deprecated no longer in use
   */
  'action.edit-title': 'タイトルを編集',
  /**
   * Label for stopping an ongoing listen operation
   * @deprecated no longer in use
   */
  'action.listen-cancel': '停止',
  /**
   * Label for setting up a listener
   * @deprecated no longer in use
   */
  'action.listen-execute': 'リッスン',
  /**
   * Label for query loading table
   * @deprecated no longer in use
   */
  'action.load-queries': 'クエリを読み込む',
  /**
   * Label for loading a query
   * @deprecated no longer in use
   */
  'action.load-query': 'クエリを読み込む',
  /** Label for cancelling an ongoing query */
  'action.query-cancel': 'キャンセル',
  /** Label for executing the query, eg doing a fetch */
  'action.query-execute': 'フェッチ',
  /**
   * Label for saving a query
   * @deprecated no longer in use
   */
  'action.save-personal-copy': '個人用コピーを保存',
  /**
   * Label for saving a personal query
   * @deprecated no longer in use
   */
  'action.save-personal-query': '個人用として保存',
  /**
   * Label for saving a query
   * @deprecated no longer in use
   */
  'action.save-query': 'クエリを保存',
  /**
   * Label for saving a shared query
   * @deprecated no longer in use
   */
  'action.save-shared-query': '共有として保存',
  /**
   * Label for unsharing a query
   * @deprecated no longer in use
   */
  'action.unshare': '共有を解除',
  /**
   * Label for updating a query
   * @deprecated no longer in use
   */
  'action.update': '更新',

  /**
   * Label for actions user can take
   * @deprecated no longer in use
   */
  'label.actions': 'アクション',
  /**
   * Label for all saved queries
   * @deprecated no longer in use
   */
  'label.all': 'すべて',
  /**
   * Label for saved queries that have been edited
   * @deprecated no longer in use
   */
  'label.edited': '編集済み',
  /**
   * Some features has a "New" label indicating that the feature was recently introduced.
   * This defines what the text of that label is. Keep it short and sweet.
   * @deprecated no longer in use
   */
  'label.new': '新規',
  /**
   * Label for query type "personal"
   * @deprecated no longer in use
   */
  'label.personal': '個人',
  /**
   * Label for savedAt date
   * @deprecated no longer in use
   */
  'label.saved-at': '保存日時',
  /**
   * Saved queries
   * @deprecated no longer in use
   */
  'label.saved-queries': '保存されたクエリ',
  /** Search queries */
  'label.search-queries': 'クエリを検索',
  /** Share query */
  'label.share': '共有',
  /**
   * Label for query type "shared"
   * @deprecated no longer in use
   */
  'label.shared': '共有',
  /**
   * Label for saved query type "team"
   * @deprecated no longer in use
   */
  'label.team': 'チーム',
  /** Label for untitled query fallback */
  'label.untitled-query': '無題',

  /** Error message for when the "Params" input are not a valid json */
  'params.error.params-invalid-json': 'パラメータが有効なJSONではありません',
  /** Label for "Params" (parameters) editor/input */
  'params.label': 'パラメータ',

  /** Label for 'Column' indicator when there is an error within the query */
  'query.error.column': '列',
  /** Label for 'Line' indicator when there is an error within the query */
  'query.error.line': '行',
  /** Extra explanation when a 400 is returned for a release perspective on an old API version */
  'query.error.unsupported-release-perspective':
    'このAPIバージョンは複合パースペクティブをサポートしていません。{{apiVersion}}以降を使用してください。',
  /** Extra explanation when a 400 is returned for a variant on an incompatible API version */
  'query.error.unsupported-variant':
    'このAPIバージョンはコンテンツバリアントをサポートしていません。{{apiVersion}}以降を使用してください。',
  /** Label for "Query" editor/input */
  'query.label': 'クエリ',
  /** Label for the "Query URL" field, shown after executing a query, and allows for copying */
  'query.url': 'クエリのURL',

  /** Label for "End to End time" information of the fetched query */
  'result.end-to-end-time-label': 'エンドツーエンド時間',
  /** Label for "Execution time" information of the fetched query */
  'result.execution-time-label': '実行時間',
  /** Label for "Result" explorer/view */
  'result.label': '結果',
  /** Tooltip text shown when the query result is not encodable as CSV */
  'result.save-result-as-csv.not-csv-encodable': '結果はCSVとしてエンコードできません',
  /**
   * Label for "Save result as" result action
   * @deprecated no longer in use
   */
  'result.save-result-as-format': '結果を<SaveResultButtons/>として保存',
  /**
   * "Not applicable" message for when there is no Execution time or End to End time information
   * available for the query (eg when the query has not been executed, or errored)
   */
  'result.timing-not-applicable': '該当なし',

  /**
   * Query already saved error label
   * @deprecated no longer in use
   */
  'save-query.already-saved': 'クエリは既に保存されています',
  /** Save error label */
  'save-query.error': 'クエリの保存中にエラーが発生しました',
  /**
   * Save personal copy success label
   * @deprecated no longer in use
   */
  'save-query.personal-copy-success': '個人用コピーを保存しました',
  /** Warning displayed before sharing a query */
  'save-query.share-warning':
    '共有クエリはdataset内のドキュメントとして保存され、ドキュメントクォータにカウントされます。',
  /**
   * Save shared query success label
   * @deprecated no longer in use
   */
  'save-query.shared-success': '共有クエリを保存しました',
  /**
   * Save success label
   * @deprecated no longer in use
   */
  'save-query.success': 'クエリを保存しました',
  /**
   * Save unshared query success label
   * @deprecated no longer in use
   */
  'save-query.unshared-success': 'クエリを個人用に移動しました',

  /** Label for the "API version" dropdown in settings */
  'settings.api-version-label': 'APIバージョン',
  /** Tooltip shown when the API version selector is locked because a variant is selected */
  'settings.api-version-locked-for-variant':
    'バリアントが選択されている場合、APIバージョンは{{apiVersion}}である必要があります。',
  /**
   * Label for the "Custom API version" input in settings, shown when "other" is chosen as API version
   * @deprecated no longer in use
   */
  'settings.custom-api-version-label': 'カスタムAPIバージョン',
  /** Label for the "Dataset" dropdown in vision settings */
  'settings.dataset-label': 'データセット',
  /** Error label for when the API version in 'Custom API version' input is invalid */
  'settings.error.invalid-api-version': '無効なAPIバージョン',
  /**
   * Label for the "other" versions within the "API version" dropdown
   * @deprecated no longer in use
   */
  'settings.other-api-version-label': 'その他',
  /**
   * Label for the "Perspective" dropdown in vision settings
   * @see {@link https://www.sanity.io/docs/perspectives}
   */
  'settings.perspective-label': 'パースペクティブ',
  /**
   * Notification about previewDrafts to drafts rename
   * @deprecated no longer in use
   */
  'settings.perspective.preview-drafts-renamed-to-drafts.description':
    '<code>previewDrafts</code> パースペクティブは <code>drafts</code> に名称変更され、現在非推奨です。この変更はパースペクティブサポートがあるバージョン (>= v2021-03-25) にて有効です。',
  /**
   * Call to action to read the docs related to "Perspectives"
   * @deprecated no longer in use
   */
  'settings.perspectives.action.docs-link': 'ドキュメントを読む',
  /** Option for selecting default perspective */
  'settings.perspectives.default': 'パースペクティブなし（APIデフォルト）',
  /**
   * Description for popover that explains what "Perspectives" are
   * @deprecated no longer in use
   */
  'settings.perspectives.description':
    'パースペクティブを使用すると、異なる"ビュー"に対してクエリを実行して、データセットのコンテンツを異なる方法で見ることができます',
  /**
   * Description for upcoming default perspective change
   * @deprecated no longer in use
   */
  'settings.perspectives.new-default.description':
    'デフォルトのパースペクティブは、今後のAPIバージョンで「<code>raw</code>」から「<code>published</code>」に変更されます。詳細についてはドキュメントを参照してください。',
  /**
   * Label for the pinned release perspective
   * @deprecated no longer in use
   */
  'settings.perspectives.pinned-release-label': 'ピン留めされたリリース',
  /** Label for the scheduled drafts perspective */
  'settings.perspectives.scheduled-drafts': 'スケジュール済み下書き',
  /**
   * Title for popover that explains what "Perspectives" are
   * @deprecated no longer in use
   */
  'settings.perspectives.title': 'パースペクティブ',

  /** Tooltip and accessible label of the `…` buttons that open a menu of more actions */
  'vision.actions.more': 'その他のアクション',
  /** Tooltip line of every control that calls Sanity Agent Actions, which bills AI credits */
  'vision.agent-actions.credits': '1リクエストにつきAIクレジットを1消費します',
  /** Under an Agent Actions control: the organization's AI credits balance this month */
  'vision.ai-credits.balance': '今月の残りAIクレジット:{{quota}}中{{balance}}',
  /** Under an Agent Actions control: the credits used beyond the plan's monthly quota */
  'vision.ai-credits.deficit':
    '今月は{{used}} AIクレジットを使用しました。含まれる{{quota}}を{{deficit}}超過しています。',
  /** Body of the out-of-credits card, with the credits used and the plan's monthly quota */
  'vision.ai-credits.limit.description':
    '組織は今月、{{quota}} AIクレジットのうち{{used}}を使用したため、Sanity Agent Actionsは来月まで、または利用上限が引き上げられるまで一時停止されます。',
  /** Body of the out-of-credits card when the usage and the quota are unknown */
  'vision.ai-credits.limit.description-unknown':
    '組織はAIクレジットの利用上限に達したため、Sanity Agent Actionsは来月まで、または上限が引き上げられるまで一時停止されます。',
  /** Body of the out-of-credits card where a bigger plan comes with more credits */
  'vision.ai-credits.limit.description-upgrade':
    '組織は今月、プランに含まれる{{quota}} AIクレジットのうち{{used}}を使用したため、Sanity Agent Actionsは来月まで、またはプランがアップグレードされるまで一時停止されます。',
  /** Body of the out-of-credits card where a bigger plan comes with more credits, when the usage and the quota are unknown */
  'vision.ai-credits.limit.description-upgrade-unknown':
    '組織は今月、プランに含まれるAIクレジットをすべて使用したため、Sanity Agent Actionsは来月まで、またはプランがアップグレードされるまで一時停止されます。',
  /** Link in the out-of-credits card to the documentation of AI credits */
  'vision.ai-credits.limit.learn-more': 'AIクレジットの仕組み',
  /** Button in the out-of-credits card leading to the organization's spending limits in Manage */
  'vision.ai-credits.limit.manage': 'AIクレジットを管理',
  /** Title of the card shown where the organization is out of AI credits */
  'vision.ai-credits.limit.title': 'AIクレジットがありません',
  /** Button in the out-of-credits card opening the upsell dialog for a plan with more AI credits */
  'vision.ai-credits.limit.upgrade': 'プランをアップグレード',
  /** Link after the AI credits note, to the organization's AI usage in Manage */
  'vision.ai-credits.usage': 'AI使用状況',
  /** Under an Agent Actions control: the credits used, on a plan without a quota */
  'vision.ai-credits.used': '今月は{{used}} AIクレジットを使用しました。',
  /** Button in the request column's action bar naming the API version requests go out with */
  'vision.api-version.button': 'API {{version}}',
  /** The API version button while queries go through the API CDN */
  'vision.api-version.button-cdn': 'API CDN {{version}}',
  /** The API version button while the "Other" API version input holds an unfinished version */
  'vision.api-version.button-invalid': '未完了のAPIバージョン',
  /** Tooltip of the API version button */
  'vision.api-version.tooltip':
    'クエリはAPIバージョン{{version}}で実行されます。変更するには選択してオプションを開いてください。',
  /** Tooltip of the API version button while queries go through the API CDN */
  'vision.api-version.tooltip-cdn':
    'クエリはAPIバージョン{{version}}のAPI CDNで実行されます。変更するには選択してオプションを開いてください。',
  /**
   * Tooltip of the API version button while the API CDN is asked for but the perspective, as the
   * perspective select names it, keeps queries on the API
   */
  'vision.api-version.tooltip-cdn-blocked':
    'クエリはAPI CDNではなく、APIバージョン{{version}}のAPIで実行されます。API CDNは{{perspective}} perspectiveに対応していません。変更するには選択してオプションを開いてください。',
  /** Tooltip of the API version button while the "Other" input holds an unfinished version */
  'vision.api-version.tooltip-invalid':
    'オプションのAPIバージョンが未完了のため、完了するまで何も取得できません。',
  /** Tooltip of the API version button while a selected variant forces the variants API version */
  'vision.api-version.tooltip-locked':
    'クエリは、選択したバリアントが必要とするAPIバージョン{{version}}で実行されます。',
  /**
   * Tooltip of the API version button while the API version is too old for the tab's perspective,
   * which is left off the queries; the perspective is named as the perspective select names it
   */
  'vision.api-version.tooltip-perspective-not-sent':
    'クエリはAPIバージョン{{version}}で、{{perspective}} perspectiveなしで実行されます。このバージョンはこれに対応していません。理由を確認するには選択してオプションを開いてください。',
  /** When a tab in the Restore tabs drawer was closed; `date` is the date and time */
  'vision.closed-tabs.closed-at': '{{date}}に閉じました',
  /** Menu item deleting a tab from the Restore tabs drawer for good */
  'vision.closed-tabs.delete': '完全に削除',
  /** Empty state of the Restore tabs drawer */
  'vision.closed-tabs.empty': '閉じたタブはありません。閉じたタブは30日間ここに保存されます。',
  /** Menu item reopening a tab from the Restore tabs drawer */
  'vision.closed-tabs.restore': 'タブを復元',
  /** Copy button of a pane header, for a moment after it copied */
  'vision.copied': 'コピーしました',
  /** Label of the document after the change in the Delta panel */
  'vision.delta.after': '変更後',
  /** Label of the document before the change in the Delta panel */
  'vision.delta.before': '変更前',
  /** What the Delta panel does */
  'vision.delta.description':
    'GROQ を利用した webhook、リスナー、Sanity Functions と同様に、クエリを delta モードで実行します。before() と after() は変更前と変更後のドキュメント、@ は変更後のドキュメントで、delta::changedAny() はそれらを比較します。groq-js を使用してブラウザー上で実行されます。片側が空の場合はドキュメントが存在しないことを意味し、その変更によってドキュメントが作成または削除されます。',
  /** Label of the document ID field in the Delta panel */
  'vision.delta.document-id': 'ドキュメント ID',
  /** Shown when there is a query but no documents to compare */
  'vision.delta.empty':
    'ドキュメントの履歴を読み込むか、変更前と変更後にドキュメントを記述してください。',
  /** Shown when the query fails in delta mode */
  'vision.delta.failed': 'delta モードでクエリを実行できませんでした: {{message}}',
  /** Shown when the After document is not valid JSON */
  'vision.delta.invalid-after': '変更後が有効な JSON ではありません: {{message}}',
  /** Shown when the Before document is not valid JSON */
  'vision.delta.invalid-before': '変更前が有効な JSON ではありません: {{message}}',
  /** Button loading the document's revisions from the History API */
  'vision.delta.load': '履歴を読み込む',
  /** Shown when the history could not be loaded */
  'vision.delta.load-failed': '履歴を読み込めませんでした: {{message}}',
  /** A delta filter that is true for the change */
  'vision.delta.matches':
    '一致: このフィルターを持つ webhook または関数は、この変更で実行されます。',
  /** A delta filter that is false for the change */
  'vision.delta.no-match':
    '不一致: このフィルターを持つ webhook または関数は、この変更では実行されません。',
  /** Shown while the query or its params cannot be sent */
  'vision.delta.no-request':
    'delta モードで実行するには、クエリとそのパラメーターを修正してください。',
  /** Heading of the delta result */
  'vision.delta.result': '結果',
  /** The After choice for a change that deletes the document */
  'vision.delta.revision.none-after': 'なし: この変更でドキュメントが削除されます',
  /** The Before choice for a change that creates the document */
  'vision.delta.revision.none-before': 'なし: この変更でドキュメントが作成されます',
  /** A revision in the Before and After lists */
  'vision.delta.revision.option': '{{time}} · {{revision}}',
  /** Accessible label for the button that closes the sidebar drawer */
  'vision.drawer.close': 'パネルを閉じる',
  /** Button under the query editor that opens the bar changing the query as described */
  'vision.edit.button': '編集',
  /** Explanation under the edit query field */
  'vision.edit.description':
    'Sanity Agent Actions が、ドキュメントタイプを参照しながら説明に従って GROQ を変更し、Content Lake が各試行を検証します。試行ごとに AI クレジットを1つ消費します。このタブのクエリが置き換えられて実行されます。エディターで元に戻すと、以前のクエリに戻せます。',
  /** Shown when the query could not be changed, above the reason */
  'vision.edit.failed': 'クエリを変更できませんでした',
  /** Accessible label of the description field in the edit query bar */
  'vision.edit.label': 'クエリをどのように変更しますか?',
  /** Placeholder of the description field in the edit query bar */
  'vision.edit.placeholder': '著者名も取得し、公開済みの投稿のみを表示する',
  /** Shown while the first attempt at the changed query is written */
  'vision.edit.progress': 'クエリを変更中…',
  /** Button changing the query */
  'vision.edit.submit': '編集',
  /** The Copy button in the corner of the query and params editors, for a few seconds after a copy */
  'vision.editor.copied': 'コピーしました',
  /** Button in the corner of the query and params editors that reformats their text */
  'vision.editor.format': 'フォーマット',
  /** Explanation at the top of the Explain panel */
  'vision.explain.description':
    'クエリプランとは、Content Lake がクエリを実行する方法のことです。何を読み取るか、読み取り中に何をフィルタリング・ソートするか、後続のステップに何を残すかを示します。「説明してもらう」を使うと、Sanity Agent Actions がクエリを分かりやすい言葉で説明し、パフォーマンスが良好かどうかを伝え、改善方法を提案します。AI クレジットを1つ消費します。',
  /** Explanation at the top of the Explain panel when the AI explanation is switched off */
  'vision.explain.description-plan':
    'クエリプランとは、Content Lake がクエリを実行する方法のことです。何を読み取るか、読み取り中に何をフィルタリング・ソートするか、後続のステップに何を残すかを示します。',
  /** Toggle under the explanation showing how the query plan runs the query, step by step */
  'vision.explain.details': '実行方法の詳細',
  /** Shown in the Explain panel while the query is empty */
  'vision.explain.empty': '説明するクエリを入力してください。',
  /** Button in the Explain panel asking Agent Actions to explain the query and its plan */
  'vision.explain.explain': '説明してもらう',
  /** Shown when the explanation could not be written */
  'vision.explain.failed': 'クエリを説明できませんでした: {{message}}',
  /** Button under the explanation's suggestions that has Agent Actions make them to the query */
  'vision.explain.improve': 'クエリを改善',
  /** Explanation under the Improve query button */
  'vision.explain.improve.description':
    'Sanity Agent Actions がドキュメントタイプを踏まえて GROQ にこれらの変更を加え、Content Lake が各試行を検証します。試行ごとに AI クレジットを1つ消費します。このタブのクエリが置き換えられて実行されます。エディターで元に戻すと、以前のクエリに戻ります。',
  /** Shown when the query could not be improved, above the reason */
  'vision.explain.improve.failed': 'クエリを改善できませんでした',
  /** Shown while the first attempt at the improved query is written */
  'vision.explain.improve.progress': 'クエリを改善中…',
  /** A count the index computes without reading the documents */
  'vision.explain.insight.aggregate': 'ドキュメントを読み取らずに、インデックスで集計されます。',
  /** A subquery the plan runs once for all documents */
  'vision.explain.insight.batched-subquery':
    'サブクエリは、ドキュメントごとではなく、1回のバッチ取得ですべてのドキュメントに対して1度だけ実行されます。',
  /** Part of the filter runs in memory; the expression follows */
  'vision.explain.insight.filter-in-memory':
    'フィルターの一部は、読み取り後にメモリ内で実行されます。インデックスを通過したすべてのドキュメントが先に読み取られるため、大規模な dataset では遅くなります。フィルター内の結合(->)や関数はインデックスを使用できません。',
  /** The in-memory filter when the verdict is that the query cannot be faster */
  'vision.explain.insight.filter-in-memory.cannot-improve':
    'フィルターの一部は、ドキュメントの読み取り後にメモリ内で実行されます。このデータに必要な処理であり、これより高速な方法はありません。',
  /** The index sorts and limits while reading */
  'vision.explain.insight.index-sort-limit':
    'インデックスが、ドキュメントを読み取りながらソートと件数制限を行います。',
  /** The plan slices in memory */
  'vision.explain.insight.slice-in-memory':
    'スライスは、読み取り中の件数制限ではなく、読み取り後にメモリ内で行われます。',
  /** The in-memory slice when the verdict is that the query cannot be faster */
  'vision.explain.insight.slice-in-memory.cannot-improve':
    'スライスは読み取り後にメモリ内で行われます。このデータに必要な処理であり、これより高速な方法はありません。',
  /** The plan sorts in memory */
  'vision.explain.insight.sort-in-memory':
    'ソートは、一致するすべてのドキュメントを読み取った後、メモリ内で行われます。インデックスでソートできる属性でソートしてください。',
  /** The in-memory sort when the verdict is that the query cannot be faster */
  'vision.explain.insight.sort-in-memory.cannot-improve':
    'ソートは、一致するすべてのドキュメントを読み取った後、メモリ内で行われます。このデータに必要な処理であり、これより高速な方法はありません。',
  /** Link under the plan insights to the guide on fast queries */
  'vision.explain.insights.guide': '高パフォーマンスな GROQ',
  /** Heading of the plan insights in the Explain panel */
  'vision.explain.insights.title': '注目すべき点',
  /** Shown in the Explain panel while there is a query but an option, the API version, is unfinished */
  'vision.explain.invalid-options':
    'クエリを説明するには、オプションの API バージョンを修正してください。',
  /** Shown in the Explain panel while there is a query but the params are not valid */
  'vision.explain.invalid-params': 'クエリを説明するには、パラメータのエラーを修正してください。',
  /** Button in the Explain panel fetching the query plan */
  'vision.explain.plan': 'クエリプランを表示',
  /** Shown when the query plan could not be fetched */
  'vision.explain.plan-failed': 'クエリプランを取得できませんでした: {{message}}',
  /** Heading of the query plan in the Explain panel */
  'vision.explain.plan-title': 'クエリプラン',
  /** Heading of the explanation's list of changes that would make the query faster */
  'vision.explain.suggestions.title': 'クエリを改善する方法はこちらです',
  /** Verdict of an explanation: the query does slow work, but there is no faster way to get its data */
  'vision.explain.verdict.cannot-improve':
    'このクエリは処理に時間がかかりますが、このデータを取得するより速い方法は実際にはありません',
  /** Verdict of an explanation: a change to the query would make it faster */
  'vision.explain.verdict.improvable': 'このクエリは高速化できます',
  /** Verdict of an explanation: the query runs well as it is */
  'vision.explain.verdict.performant': 'これは高速で優れたクエリです',
  /** Toast shown after a code snippet was copied */
  'vision.export-query.copied': 'スニペットをクリップボードにコピーしました',
  /** Label for the button that copies a code snippet */
  'vision.export-query.copy': 'スニペットをコピー',
  /** Label for the button that copies every file of a code snippet, each under a comment with its path */
  'vision.export-query.copy-all': 'すべてのファイルをコピー',
  /** Accessible label and tooltip of the icon button in a file's header that copies that file */
  'vision.export-query.copy-file': 'ファイルをコピー',
  /** Explanation at the top of the export query dialog */
  'vision.export-query.description':
    'これらのスニペットのいずれかを使って、Studio の外でこのクエリを実行できます。',
  /** Note under the curl snippet when the query is sent as a request body rather than in the URL */
  'vision.export-query.post-body-note':
    'クエリとパラメータは検索パラメータとして {{size}} 文字になります。{{limit}} 文字以上の場合、@sanity/client は URL ではなく JSON ボディとして送信するため、このスニペットも同様にします。',
  /** Title of the dialog that exports the query as code snippets */
  'vision.export-query.title': 'クエリをエクスポート',
  /** Note under a snippet that reads an API token, because its perspective includes drafts or releases */
  'vision.export-query.token-env-note':
    '{{perspective}} perspective はドラフトまたはリリースバージョンを返しますが、これらは認証済みのリクエストでのみ読み取れます。読み取り権限のあるトークンを SANITY_API_TOKEN に設定してください(サーバー側のみ)。',
  /** Toast shown after the generated code was copied */
  'vision.export-types.copied': 'コードをクリップボードにコピーしました',
  /** Label for the button that copies the generated code */
  'vision.export-types.copy': 'コードをコピー',
  /** Shown in the types dialog when there is neither a schema evaluation nor a result */
  'vision.export-types.empty': '型の元となる結果を得るため、先にクエリを実行してください。',
  /** Why the workspace schema could not be used for the types; shown under the result fallback note */
  'vision.export-types.schema-unavailable':
    'このクエリにワークスペースのスキーマを使用できませんでした: {{message}}',
  /** Note shown when the types were derived from the fetched result instead of the schema */
  'vision.export-types.source.result':
    'クエリをワークスペースのスキーマで評価できなかったため、取得した結果から推論しました。',
  /** Note shown when the types were derived from the workspace schema */
  'vision.export-types.source.schema':
    'sanity typegen と同じ方法で、ワークスペースのスキーマから推論しました。',
  /** Shown when the schema cannot be evaluated and the shown result belongs to an older query */
  'vision.export-types.stale-result':
    '表示中の結果は別のクエリまたはパラメータで取得されたものです。型の元となる結果を得るため、現在のクエリを先に実行してください。',
  /** Title of the dialog exporting TypeScript types for the result */
  'vision.export-types.title-typescript': 'TypeScriptをエクスポート',
  /** Title of the dialog exporting a Zod schema for the result */
  'vision.export-types.title-zod': 'Zodをエクスポート',
  /** Button of a library function the query does not declare, which declares it at the top */
  'vision.functions.add': 'クエリに追加',
  /** Shown on a library function the query declares the same way */
  'vision.functions.declared': 'このクエリ内',
  /** Lint action on a call of a library function the query does not declare */
  'vision.functions.editor.add-from-library': '宣言する',
  /** Note in a function's hover documentation: the API version it needs */
  'vision.functions.editor.api-version': 'APIバージョン {{version}} 以降が必要です',
  /** Detail of a completion for a custom function the query declares */
  'vision.functions.editor.completion-declared': 'このクエリ内',
  /** Detail of a completion for a library function, which declares it too */
  'vision.functions.editor.completion-library': 'ライブラリから',
  /** Note in the hover documentation of a custom function the query declares */
  'vision.functions.editor.declared-on': 'カスタム関数、{{line}}行目で宣言',
  /** Note in the hover documentation of the functions that only work in delta mode */
  'vision.functions.editor.delta-only':
    'delta モードでのみ動作します。webhook や Sanity Functions はこのモードでフィルターを実行します',
  /** Button over a selected projection in the query editor, turning it into a custom function */
  'vision.functions.editor.extract': '関数に抽出',
  /** Note in the hover documentation of a library function the query does not declare */
  'vision.functions.editor.in-library':
    '関数ライブラリにありますが、このクエリでは宣言されていません',
  /** Link at the end of a built-in function's hover documentation */
  'vision.functions.editor.reference': 'GROQ 関数リファレンス',
  /** Explanation under the library heading in the Functions panel */
  'vision.functions.library.description':
    'プロジェクトのすべての dataset 用に、このブラウザーに保存されます。補完ではこれらの関数が候補に表示され、lint ではクエリが呼び出す関数の宣言を提案します。',
  /** Shown in the Functions panel while the library is empty */
  'vision.functions.library.empty':
    'クエリで宣言した関数を保存すると、他のクエリでも使用できます。',
  /** Heading of the functions library in the Functions panel */
  'vision.functions.library.title': 'ライブラリ',
  /** Shown in the Functions panel while the query declares no custom functions */
  'vision.functions.query.empty':
    'クエリの先頭でカスタム関数を宣言するか、author->{name} のようなプロジェクション内にカーソルを置いて、エディター上の抽出ボタン({{shortcut}})を押してください。',
  /** Heading of the functions the query declares in the Functions panel */
  'vision.functions.query.title': 'このクエリ内',
  /** Removes a function from the library */
  'vision.functions.remove': 'ライブラリから削除',
  /** Button of a library function the query declares differently, which puts the library's version in */
  'vision.functions.replace': 'クエリ内で置き換え',
  /** Accessible name of a declared function in the Functions panel, which selects it in the editor */
  'vision.functions.reveal': 'エディターで {{name}} を表示',
  /** Button of a function the query declares that is not in the library yet */
  'vision.functions.save': 'ライブラリに保存',
  /** Shown on a function the query declares the way the library has it */
  'vision.functions.saved': '保存済み',
  /** Button of a function the query declares differently from the library's version */
  'vision.functions.update': 'ライブラリを更新',
  /** Button over the query editor that opens the bar writing a query from a description */
  'vision.generate.button': '生成',
  /** Closes the generate query bar */
  'vision.generate.close': '閉じる',
  /** Explanation under the generate query field */
  'vision.generate.description':
    'Sanity Agent Actions が、入力された説明とドキュメントタイプをもとに GROQ を作成し、Content Lake が各試行を検証します。試行ごとに AI クレジットを 1 つ消費します。このタブのクエリが置き換えられて実行されますが、エディターで元に戻すと以前のクエリに戻せます。',
  /** Shown when no query could be generated, above the reason */
  'vision.generate.failed': 'クエリを生成できませんでした',
  /** Accessible label of the description field in the generate query bar */
  'vision.generate.label': 'どのようなデータを取得しますか？',
  /** Opens the last rejected attempt, without running it, to fix it by hand */
  'vision.generate.open-anyway': '最後の試行を開く',
  /** Placeholder of the description field in the generate query bar */
  'vision.generate.placeholder': '最新の著者10人を、姓、名の順で並べる',
  /** Shown while the first attempt at a query is written */
  'vision.generate.progress': 'クエリを作成しています…',
  /** Shown while a rejected attempt is retried */
  'vision.generate.progress-retry': 'クエリを修正しています（{{max}}回中{{attempt}}回目）…',
  /** Button generating the query */
  'vision.generate.submit': '生成',
  /** Link at the bottom of a help popover, to the docs page about what it explains */
  'vision.help.read-docs': 'ドキュメントを読む',
  /** Heading of the explanation summary an AI improvement of the query followed, in the history */
  'vision.history.ai.explanation': '説明',
  /** In a history entry, what the AI was asked when it fitted the query to the document list */
  'vision.history.ai.fit-document-list':
    'Documents ビューで結果を一覧表示できるようにクエリを変更するよう依頼されました',
  /** Heading of the lint findings Fix with AI was asked to fix, in the history */
  'vision.history.ai.lint-findings': 'Lint の検出結果',
  /** Where a lint finding Fix with AI was asked to fix is, in the history */
  'vision.history.ai.lint-location': '{{line}}行目、{{column}}列目',
  /** Heading of the description the user wrote for Generate query or Edit with AI, in the history */
  'vision.history.ai.prompt': 'プロンプト',
  /** Heading of the explanation's suggestions an AI improvement made, in the history */
  'vision.history.ai.suggestions': '提案',
  /** Badge on a history entry the API CDN answered */
  'vision.history.cdn': 'API CDN',
  /** Badge on a history entry the API CDN answered from its cache */
  'vision.history.cdn-cache-hit': 'CDN キャッシュヒット',
  /** A history entry whose result differs from the previous result, which is no longer kept */
  'vision.history.changed': '変更あり',
  /**
   * Toggle on a history entry that shows how its request and result differ from the previous
   * successful fetch
   */
  'vision.history.changes': '変更点',
  /** Shown instead of the changes when they could not be loaded or rendered */
  'vision.history.changes-failed': '変更点を表示できませんでした。',
  /** Button retrying to show the changes of a history entry */
  'vision.history.changes-retry': '再試行',
  /** Above the changes of a history entry: the fetch they are compared with */
  'vision.history.compared-with': '{{time}} のフェッチと比較',
  /**
   * Label of the diff of the GROQ query in the changes of a history entry an AI action wrote: the
   * query the action started from, and the one it wrote
   */
  'vision.history.diff.ai-query': 'AI による変更前後のクエリ',
  /** Label of the diff of the GROQ params in a history entry's changes */
  'vision.history.diff.params': 'パラメーター',
  /** Label of the diff of the GROQ query in a history entry's changes */
  'vision.history.diff.query': 'クエリ',
  /** Instead of the query diff, when the two queries only differ in whitespace and line breaks */
  'vision.history.diff.query-formatting-only': '書式のみ変更されました',
  /** Label of the diff of the query result in a history entry's changes */
  'vision.history.diff.result': '結果',
  /**
   * Label of the diff of the request URL in a history entry's changes: the API host, version and
   * dataset, and options such as the perspective
   */
  'vision.history.diff.url': 'リクエストURL',
  /** Empty state of the history panel */
  'vision.history.empty': 'まだ何も取得されていません',
  /** Status label for a failed fetch in the history */
  'vision.history.failed': '失敗',
  /** Button putting the hidden fields back into the diff out of a history entry's changes */
  'vision.history.hide-hidden': '非表示にする',
  /** Next to a history entry's changes: the fields the diff leaves out */
  'vision.history.hiding': '{{fields}} を非表示にしています',
  /** A history entry whose result only differs from the previous one in hidden fields */
  'vision.history.only-hidden-changed': '非表示のフィールドのみ変更されました',
  /** History reason: Edit with AI changed the tab's query as the user described, and ran it */
  'vision.history.reason.ai.edit': 'AIで編集しました',
  /** History reason: AI rewrote the query so its result lists documents, and ran it */
  'vision.history.reason.ai.fit-document-list': 'AIでドキュメントリスト向けに更新しました',
  /** History reason: Fix with AI in the Lint panel fixed the query's lint findings, and ran it */
  'vision.history.reason.ai.fix-lint': 'AIでLintの問題を修正しました',
  /** History reason: Generate query wrote a query from the user's description, and ran it */
  'vision.history.reason.ai.generate': 'AIで生成しました',
  /** History reason: Improve query made the explanation's suggestions to the query, and ran it */
  'vision.history.reason.ai.improve': '説明に基づいてAIで改善しました',
  /** History reason: a tab opened with a generated query fetched it */
  'vision.history.reason.generated': '生成されたクエリ',
  /** History reason: a link to the tool named a query URL, which opened in a tab and ran */
  'vision.history.reason.link': 'リンクを開きました',
  /** History reason: a live event matched the query's sync tags */
  'vision.history.reason.live': 'ライブ更新',
  /** History reason: the live connection asked every client to refetch */
  'vision.history.reason.live-restart': 'ライブ接続が再開されました',
  /** History reason: a saved query was loaded into a tab that refetches automatically */
  'vision.history.reason.load': 'クエリを読み込みました',
  /** History reason: the fetch button was pressed */
  'vision.history.reason.manual': '取得ボタン',
  /** History reason: dataset, API version or perspective changed while refetching automatically */
  'vision.history.reason.options': 'オプションが変更されました',
  /** History reason: a query URL was pasted into the tab, which runs it */
  'vision.history.reason.paste': '貼り付けたURL',
  /** History reason: a tab that refetches automatically was opened again, or the studio reloaded */
  'vision.history.reason.resume': '自動再取得を再開しました',
  /** History reason: the keyboard shortcut was used */
  'vision.history.reason.shortcut': 'キーボードショートカット',
  /** A history entry whose result is the same as the previous result, for a changed request */
  'vision.history.same-result': '同じ結果',
  /** Button showing the hidden fields in a history entry's changes */
  'vision.history.show-hidden': '表示する',
  /** Next to a history entry's changes while the hidden fields are shown */
  'vision.history.showing-hidden': '{{fields}} を表示中(デフォルトでは非表示)',
  /** A history entry whose result, or the previous one, is too large to compare */
  'vision.history.too-large': '大きすぎて比較できません',
  /** A history entry whose result is the same as the previous result */
  'vision.history.unchanged': '変更なし',
  /** Shown in the Lint panel while the query has no lint findings */
  'vision.lint.empty':
    'Lintの指摘はありません。クエリ内でGROQ linterが検出した問題は、入力中にここに一覧表示されます。1つ選択すると、エディターでその箇所が選択されます。',
  /** Button in the Lint panel that fixes the listed problems with Agent Actions */
  'vision.lint.fix': 'AIで修正',
  /** Shown when the lint problems could not be fixed, above the reason */
  'vision.lint.fix.failed': '問題を修正できませんでした',
  /** Opens the last rejected fix, without running it, to finish by hand */
  'vision.lint.fix.open-anyway': '最後の試行を開く',
  /** Shown while the fixed query is written */
  'vision.lint.fix.progress': 'クエリを修正中…',
  /** Button in the Lint panel when every listed problem has a suggestion, which it writes in place without Agent Actions */
  'vision.lint.fix.suggestions': '提案を適用',
  /** Where a lint finding sits in the query, shown under its message */
  'vision.lint.position': '{{line}}行目、{{column}}列目',
  /** Where a lint finding caused by a param's value is: the param, and the item in it (`type`, `types[1]`) */
  'vision.lint.position-param': 'パラメーター · {{param}}',
  /** Severity badge of a lint finding */
  'vision.lint.severity.error': 'エラー',
  /** Severity badge of a lint finding */
  'vision.lint.severity.hint': 'ヒント',
  /** Severity badge of a lint finding */
  'vision.lint.severity.info': '情報',
  /** Severity badge of a lint finding */
  'vision.lint.severity.warning': '警告',
  /** Lint action writing the type, field or operator a schema finding suggests */
  'vision.lint.use-suggestion': '{{suggestion}} を使用',
  /** Button in the request column's action bar that refetches automatically */
  'vision.live.button': 'ライブフェッチ',
  /** Tooltip of the Live button while automatic refetching is off */
  'vision.live.button.start': '結果内のドキュメントが変更されるたびに再取得します',
  /** Tooltip of the Stop live button, while the tab refetches automatically */
  'vision.live.button.stop':
    '結果内のドキュメントが変更されても再取得しません。now() のように、ドキュメントの変更に影響されない結果には、引き続きフェッチで手動取得できます',
  /** Error shown when the live connection breaks */
  'vision.live.error': 'ライブ更新が切断されました: {{message}}',
  /** The Live fetch button while the tab refetches automatically, stopping it */
  'vision.live.stop': 'ライブを停止',
  /** Button in the Mutate panel adding a mutation to the list */
  'vision.mutate.add': 'ミューテーションを追加',
  /** Adds a mutation creating a document, with the type of the result's first document */
  'vision.mutate.add.create': 'ドキュメントを作成',
  /** Adds a mutation deleting a document, its ID to fill in */
  'vision.mutate.add.delete': 'ドキュメントを削除',
  /** Adds a mutation deleting the documents of the shown result */
  'vision.mutate.add.delete-result': '結果のドキュメントを削除',
  /** Adds a mutation patching a document, its ID to fill in */
  'vision.mutate.add.patch': 'ドキュメントにパッチを適用',
  /** Adds a mutation patching the documents of the shown result */
  'vision.mutate.add.patch-result': '結果のドキュメントにパッチを適用',
  /** Shown once the mutations were applied */
  'vision.mutate.applied': undefined, // 'Applied to {{dataset}} in transaction {{transactionId}}. Documents changed: {{count}}.'
  /** Button applying the mutations a dry run showed */
  'vision.mutate.apply': '{{dataset}} に適用',
  /** Heading of the error shown when applying the mutations failed */
  'vision.mutate.apply-failed': 'ミューテーションは適用されませんでした',
  /** Next to Apply while the mutations as they are have had no dry run */
  'vision.mutate.apply-needs-preview':
    '適用はドライランで確認した内容を送信します。まずドライランを実行してください。',
  /** Option giving array items without a _key one */
  'vision.mutate.auto-keys': '_key のない配列項目に _key を追加する',
  /** Under the option giving array items a _key */
  'vision.mutate.auto-keys.description':
    'Studio で編集するには、すべての配列項目に _key が必要です。',
  /** Button showing a document's changes in the dry run */
  'vision.mutate.changes': '変更内容',
  /** Shown instead of a document's changes when they could not be loaded or rendered */
  'vision.mutate.changes-failed': '変更内容を表示できませんでした。',
  /** Button retrying to show a document's changes */
  'vision.mutate.changes-retry': '再試行',
  /** What the Mutate panel does */
  'vision.mutate.description':
    'Mutations API が受け付ける形式でミューテーションをリストに記述します。create、createOrReplace、createIfNotExists、delete、patch が使え、IDまたは GROQ クエリで対象を指定できます。ドライランでは、何も変更せずに各ドキュメントへの影響を確認できます。適用すると、あなたのアカウントで 1 つのトランザクションとして dataset に書き込まれます。',
  /** What the API says went wrong with one of the mutations */
  'vision.mutate.failure-item': 'ミューテーション {{index}}: {{message}}',
  /** Tooltip and accessible label of the button opening the generate mutations field */
  'vision.mutate.generate.button': 'ミューテーションを生成',
  /** Explanation under the generate mutations field */
  'vision.mutate.generate.description':
    'Sanity Agent Actions が、あなたの説明、結果のドキュメントとその型からミューテーションを作成し、ドライランで各試行を検証します。試行ごとに AI クレジットを 1 つ消費します。生成されたミューテーションはここにあるものと置き換わりますが、元に戻す操作で復元できます。適用するまで何も書き込まれません。',
  /** Shown when no mutations could be generated, above the reason */
  'vision.mutate.generate.failed': 'ミューテーションを生成できませんでした',
  /** Accessible label of the description field in the generate mutations bar */
  'vision.mutate.generate.label': 'ミューテーションで何をしますか?',
  /** Placeholder of the description field in the generate mutations bar */
  'vision.mutate.generate.placeholder': '結果のドキュメントのタイトルを foobar に変更する',
  /** Shown while the first attempt at the mutations is written */
  'vision.mutate.generate.progress': 'ミューテーションを作成中…',
  /** Shown while an attempt the dry run turned down is retried */
  'vision.mutate.generate.progress-retry': 'ミューテーションを修正中(試行 {{attempt}} / {{max}})…',
  /** Under the dry run: the fields the diffs leave out */
  'vision.mutate.hiding': '履歴と同様に、変更内容には {{fields}} が含まれません。',
  /** Shown when the mutations are not valid JSON */
  'vision.mutate.invalid-json': 'ミューテーションが有効な JSON ではありません: {{message}}',
  /** Shown when a mutation does not name exactly one thing to do */
  'vision.mutate.invalid-mutation':
    'ミューテーション {{index}} には、create、createOrReplace、createIfNotExists、delete、patch のいずれか 1 つだけが必要です。',
  /** Label of the mutations editor */
  'vision.mutate.mutations': 'ミューテーション',
  /** The dry run touched no documents */
  'vision.mutate.no-documents': 'ミューテーションの対象となるドキュメントはありません。',
  /** Shown when the JSON is not a list of mutations */
  'vision.mutate.not-a-list':
    'ミューテーションのリスト、単一のミューテーション、またはミューテーションのリストを含むリクエストボディを記述してください。',
  /** Under the dry run when it touched more documents than it compares */
  'vision.mutate.not-shown': undefined, // 'Documents also touched, not compared here: {{count}}'
  /** A document the mutations create */
  'vision.mutate.operation.create': '作成',
  /** A document the mutations delete */
  'vision.mutate.operation.delete': '削除',
  /** A document the mutations touch without changing its content */
  'vision.mutate.operation.none': '変更なし',
  /** A document the mutations change */
  'vision.mutate.operation.update': '更新',
  /** Button running the mutations as a dry run */
  'vision.mutate.preview': 'ドライラン',
  /** Heading of the error shown when the dry run failed */
  'vision.mutate.preview-failed': 'ドライランに失敗しました',
  /** Heading of the dry run's outcome */
  'vision.mutate.preview-heading': 'ドライラン',
  /** Shown over a dry run made for other mutations, another dataset or other options */
  'vision.mutate.stale':
    'このドライランの後で、ミューテーション、dataset、またはオプションが変更されました。反映するには、もう一度実行してください。',
  /** How many documents the dry run changes and leaves as they are */
  'vision.mutate.summary': '変更あり: {{changed}} · 変更なし: {{unchanged}}',
  /** In the Response panel: whether a cache answered the query */
  'vision.network.cache': 'キャッシュ',
  /** The API CDN answered from its cache */
  'vision.network.cache.hit': 'ヒット',
  /** Under the details of a CDN cache hit */
  'vision.network.cache.hit-explained':
    'CDNは、お使いの場所の近くにキャッシュしていたレスポンスを返しました。クエリはAPIに到達していません。',
  /** The API CDN answered with a response this session had not seen */
  'vision.network.cache.miss': 'このセッションから判断する限り、ミス',
  /** The API answered, which caches nothing */
  'vision.network.cache.none': 'なし。APIはすべてのリクエストに最新のコンテンツで応答します',
  /** In the Response panel: the round trip, from sending the query to the end of the response */
  'vision.network.end-to-end-time': 'エンドツーエンドの時間',
  /** In the Response panel: the endpoint that answered */
  'vision.network.endpoint': '応答元',
  /** The live API answered */
  'vision.network.endpoint.api': 'API',
  /** The API CDN answered */
  'vision.network.endpoint.cdn': 'API CDN',
  /** In the Response panel: the time the query took on the server */
  'vision.network.execution-time': '実行時間',
  /** In the Response panel: the HTTP method the query was sent with */
  'vision.network.method': 'メソッド',
  /** The query and its params went in the URL */
  'vision.network.method.get': 'GET(クエリとパラメータをURLに含む)',
  /** The query and its params went in the request body */
  'vision.network.method.post': 'POST(クエリとパラメータをJSONボディで送信)',
  /** Under the method of a POST request: why the query was not sent in the URL */
  'vision.network.method.post-explained':
    'クエリとパラメータは検索パラメータとして{{size}}文字になります。{{limit}}文字以上の場合、APIがURLの長さを制限しているため、@sanity/clientはJSONボディとして送信します。オプションはURLに残ります。',
  /** In the Response panel: the region the query ran in */
  'vision.network.region': 'クエリの実行リージョン',
  /** The response did not say where the query ran */
  'vision.network.region.unknown': '報告なし',
  /**
   * In the Response panel: the round trip and the time on the server
   * @deprecated no longer in use
   */
  'vision.network.timing': '時間',
  /** In the Response panel: the trace of the request, for Sanity support */
  'vision.network.trace': 'トレースID',
  /** Tooltip next to the endpoint in the Response panel while queries go to the API */
  'vision.network.use-cdn-hint':
    'クエリをCDN経由で送信するには、オプションで「API CDNを使用」をオンにしてください。',
  /** Names the info button that shows how to send queries through the API CDN */
  'vision.network.use-cdn-hint.label': 'API CDNについて',
  /** Label of the browser's marker on the Response panel's globe, placed from its time zone */
  'vision.network.you': 'あなた',
  /** Heading of the API version list's dated versions, below its Today option */
  'vision.options.api-version.dated': '日付指定のバージョン',
  /** Under vX in the API version list */
  'vision.options.api-version.experimental': '実験的',
  /** Under v1 in the API version list */
  'vision.options.api-version.legacy': 'レガシー(非推奨)',
  /** Under the first option of the API version list, which is today's date */
  'vision.options.api-version.today': '今日',
  /** Under the API version content variants need, in the API version list */
  'vision.options.api-version.variants': 'バリアントに必須',
  /** The first and default option of the dataset, perspective and variant menus, which follows the workspace and navbar */
  'vision.options.auto': '自動',
  /** What a picker's button shows while Auto is selected; the name is what Auto resolves to */
  'vision.options.auto.button': '自動({{name}})',
  /** Label of the Options field that holds the API CDN switch */
  'vision.options.caching-label': 'キャッシュ',
  /** Under the dataset menu's Auto option: the workspace's dataset, which it follows */
  'vision.options.dataset.auto.subtitle': 'ワークスペースのdataset: {{dataset}}',
  /** Shown in the dataset menu when the search matches no dataset */
  'vision.options.dataset.no-matches': '一致するdatasetはありません',
  /** Heading of the dataset menu's datasets no workspace of this project uses */
  'vision.options.dataset.other-datasets': 'その他のdataset',
  /** Placeholder of the search field at the top of the dataset menu */
  'vision.options.dataset.search-placeholder': 'datasetを検索',
  /** Heading of the dataset menu's datasets the other workspaces of this project use */
  'vision.options.dataset.workspace-datasets': 'ワークスペースのdataset',
  /** Label for the "Include content source map" switch */
  'vision.options.include-source-map': 'コンテンツソースマップを含める',
  /** Description for the "Include content source map" switch, in its info tooltip */
  'vision.options.include-source-map.description':
    'レスポンスにresultSourceMapを追加し、Content Source Mapタブに表示します。',
  /** Under the perspective menu's Auto option; the name is the navbar's perspective */
  'vision.options.perspective.auto.subtitle': 'Studioに従う: {{name}}',
  /** Under the perspective menu's API default option while the API version does not parse */
  'vision.options.perspective.default.subtitle': 'APIバージョンのデフォルトに従います',
  /**
   * Under the perspective menu's API default option: the perspective the API applies to a query
   * without one, for the selected API version
   */
  'vision.options.perspective.default.subtitle-for-version':
    'APIバージョン{{apiVersion}}ではデフォルトで{{perspective}}',
  /** Names the help button beside the perspective menu, which explains perspectives */
  'vision.options.perspective.help': 'perspectiveについて',
  /** Heading of the perspective menu's group of perspectives only Vision offers */
  'vision.options.perspective.more': 'その他の perspective',
  /** Shown in the perspective menu when the search matches no perspective */
  'vision.options.perspective.no-matches': '一致する perspective はありません',
  /**
   * Notice in Options while the API version is too old for any perspective, so queries go out
   * without one. The perspective is named as the perspective select names it; the required
   * version is the first one that takes perspectives.
   */
  'vision.options.perspective.not-sent':
    '{{perspective}} perspective は送信されません: API バージョン {{apiVersion}} は perspective をサポートしていないため、クエリは perspective なしで実行されます。適用するには {{requiredApiVersion}} 以降を使用してください。',
  /**
   * Notice in Options while the API version is too old for release perspectives (a pinned
   * release, scheduled drafts), so queries go out without a perspective. The required version is
   * the first one that takes releases in a perspective.
   */
  'vision.options.perspective.not-sent-release':
    '{{perspective}} perspective は送信されません: API バージョン {{apiVersion}} はリリース perspective をサポートしていないため、クエリは perspective なしで実行されます。適用するには {{requiredApiVersion}} 以降を使用してください。',
  /** Under the perspective menu's raw option */
  'vision.options.perspective.raw.subtitle':
    'ドラフトとバージョンを含む、保存されたままのすべてのドキュメント',
  /** Placeholder of the search field at the top of the perspective menu */
  'vision.options.perspective.search-placeholder': 'perspective を検索',
  /** Label of the switch that sends queries to the API CDN */
  'vision.options.use-cdn': 'API CDN を使用',
  /** Note in the API CDN switch's info tooltip while the studio signs in with a cookie */
  'vision.options.use-cdn.anonymous':
    'この Studio は Cookie でサインインしますが、API CDN は Cookie を受け取りません。そのため、匿名の訪問者と同様に、公開 dataset で表示される内容で応答します。',
  /**
   * Why the API CDN is asked for but not used: the perspective is the one the perspective
   * select shows, such as "Global (drafts)"
   */
  'vision.options.use-cdn.blocked':
    'API CDN はドラフトやリリースを配信しないため、{{perspective}} perspective のクエリは API に送信されます。published や raw では CDN が使用されます。',
  /** Heading of the notice shown while the perspective keeps queries off the API CDN */
  'vision.options.use-cdn.blocked.title': 'クエリは CDN ではなく API に送信されます',
  /** Description of the API CDN switch, in its info tooltip */
  'vision.options.use-cdn.description':
    '@sanity/client の useCdn: true と同様に、published と raw の perspective でクエリを API CDN に送信します。ドラフトとリリースは常に API に送信されます。応答は最大1分間キャッシュされ、キャッシュからの応答は Response パネルに表示されます。',
  /** The short line under the API CDN switch; the rest is in its tooltip */
  'vision.options.use-cdn.summary': 'published と raw 向けのキャッシュされた応答',
  /** Button in the API CDN notice switching the tab to the published perspective */
  'vision.options.use-cdn.use-published': 'published perspective を使用',
  /** Label of the variant field */
  'vision.options.variant-label': 'バリアント',
  /** Under the variant menu's Auto option; the name is the navbar's variant */
  'vision.options.variant.auto.subtitle': 'Studio に従う: {{name}}',
  /** Under the variant menu's Auto option while the navbar has no variant selected */
  'vision.options.variant.auto.subtitle-none': 'Studio に従う(選択されているものはありません)',
  /** Variant option sending no variant */
  'vision.options.variant.none': 'なし',
  /** Under the variant menu's None option */
  'vision.options.variant.none.subtitle': 'バリアントなしでクエリを実行',
  /**
   * Accessible name of the chip in the request column's action bar while the tab queries another
   * dataset than the workspace; the chip shows a database icon and the dataset name
   */
  'vision.overrides.dataset.button': 'Dataset {{dataset}}',
  /** Tooltip of the dataset override chip */
  'vision.overrides.dataset.tooltip':
    'Dataset {{dataset}} はワークスペースの dataset {{workspaceDataset}} と異なります。選択すると Options で変更できます。',
  /**
   * Accessible name of the chip in the request column's action bar while the tab's perspective
   * differs from the navbar's; the chip shows the perspective menu's icon and the perspective name
   */
  'vision.overrides.perspective.button': 'Perspective {{perspective}}',
  /** Tooltip of the perspective override chip; both names as the perspective select shows them */
  'vision.overrides.perspective.tooltip':
    'Perspective {{perspective}} はグローバル perspective {{globalPerspective}} と異なります。選択すると Options で変更できます。',
  /** Chip in the request column's action bar while the tab sends no variant but the navbar has one */
  'vision.overrides.variant.button': 'バリアントなし',
  /** Tooltip of the variant override chip */
  'vision.overrides.variant.tooltip':
    'クエリはバリアントを送信しません。これはグローバルバリアント {{variant}} と異なります。選択すると Options で変更できます。',
  /** Accessible label for collapsing a bottom panel */
  'vision.panel.collapse': 'パネルを折りたたむ',
  /** Label of the Delta tab in the response panel, which tests the query in delta mode */
  'vision.panel.delta': 'Delta',
  /** Accessible label for expanding a bottom panel */
  'vision.panel.expand': 'パネルを展開',
  /** Label of the "Explain" tab in the response panel: the query plan and an explanation */
  'vision.panel.explain': 'Explain',
  /** Label of the Functions tab in the request panel */
  'vision.panel.functions': '関数',
  /** Label of the "History" tab in the response panel */
  'vision.panel.history': '履歴',
  /** Label of the "Lint" tab in the request panel, listing the query's lint findings */
  'vision.panel.lint': 'Lint',
  /** Label of the Lint tab when the query has findings. `count` is how many */
  'vision.panel.lint-count': undefined, // 'Lint ({{count}})'
  /** Label of the Mutate tab in the response panel, which runs and applies mutations */
  'vision.panel.mutate': 'Mutate',
  /** Label of the "Options" panel in the request column */
  'vision.panel.options': 'オプション',
  /** Label of the "Response" tab in the response panel */
  'vision.panel.response': 'レスポンス',
  /** Label of the "Content Source Map" tab in the response panel */
  'vision.panel.source-map': 'Content Source Map',
  /** Button adding an item to a list param in the params form */
  'vision.params-form.add-item': '項目を追加',
  /** Placeholder of a params form field that takes any JSON value */
  'vision.params-form.any-placeholder':
    '任意のJSON値。それ以外のテキストは文字列として送信されます',
  /** Accessible label of the button setting a param the query treats as optional to null */
  'vision.params-form.clear': '${{name}} を null に設定',
  /** Accessible label of the info icon showing a params form field's type and usages */
  'vision.params-form.details': '${{name}} について',
  /** Shown in the params form when the query uses no params */
  'vision.params-form.empty':
    'クエリでパラメータが使用されていません。クエリ内の各 $name に対応するフィールドがここに表示されます。',
  /** Shown in the params form while the params JSON cannot be parsed */
  'vision.params-form.invalid-json':
    'パラメータが有効なJSONではありません。JSONビューで修正すると、ここで編集できます。',
  /** A boolean param's value is not true or false; it is sent anyway */
  'vision.params-form.invalid.boolean':
    'true でも false でもありません。{{value}} として送信されます',
  /** A document type param's value is not a document type of the workspace; it is sent anyway */
  'vision.params-form.invalid.document-type':
    'このワークスペースのドキュメントタイプではありませんが、そのまま送信されます',
  /** A whole number param (a slice bound, a count, a field of whole numbers) holds a fraction */
  'vision.params-form.invalid.integer': '整数ではありませんが、そのまま送信されます',
  /** A list param's value is not a list; it is sent anyway */
  'vision.params-form.invalid.list': 'リストではありません。{{value}} として送信されます',
  /** A number param's value is above the largest value the query or the schema takes */
  'vision.params-form.invalid.max': '{{max}} を超えていますが、そのまま送信されます',
  /** A number param's value is below the smallest value the query or the schema takes */
  'vision.params-form.invalid.min': '{{min}} 未満ですが、そのまま送信されます',
  /** A number param's value is not a number; it is sent anyway */
  'vision.params-form.invalid.number': '数値ではありません。テキストとして送信されます',
  /** A param's value is not one of the values the schema allows; it is sent anyway */
  'vision.params-form.invalid.option': '既知の値のいずれでもありませんが、そのまま送信されます',
  /** A text param's value is not text; it is sent anyway */
  'vision.params-form.invalid.string': 'テキストではありません。{{value}} として送信されます',
  /** Accessible label of an item input of a list param in the params form */
  'vision.params-form.item-label': '${{name}}、項目 {{index}}',
  /** Placeholder of an item input of a list param in the params form */
  'vision.params-form.item-placeholder': '項目',
  /**
   * Shown under a list param in the Form view when it has more items than the form renders.
   * Switch to the JSON view to edit the rest.
   */
  'vision.params-form.list-truncated': undefined, // 'Showing the first {{shown}} of {{count}} items. Switch to JSON to edit the rest.'
  /** Shown in the params form when the workspace schema could not be read */
  'vision.params-form.no-schema':
    '型はクエリのみから取得されます。ワークスペースのスキーマを読み取れませんでした。',
  /** Shown in the params form while the params JSON is valid but not an object, such as a list; fields would replace it */
  'vision.params-form.not-an-object':
    'params が JSON オブジェクトではないため、{} として送信されます。ここで編集するには、JSON ビューでオブジェクトに変更してください。',
  /** Placeholder of a params form field without a value, and the state of an unset boolean */
  'vision.params-form.not-set': '未設定',
  /** Placeholder of a params form field whose param is null; typing sends text instead */
  'vision.params-form.null': 'null',
  /** Accessible label of the preview of an object param, which opens a dialog to edit its keys */
  'vision.params-form.object.edit': '{{name}} を編集',
  /** In the dialog of an object param whose keys are neither read by the query nor set */
  'vision.params-form.object.empty':
    'クエリはこのパラメータのキーを読み取りません。追加するには params JSON を使用してください。',
  /** Button removing a param the query does not use from the params */
  'vision.params-form.remove': '削除',
  /** Button removing every param the query does not use from the params */
  'vision.params-form.remove-all': 'すべて削除',
  /** Accessible label of the button removing an item from a list param */
  'vision.params-form.remove-item': '項目を削除',
  /** Tooltip of the alert icon of a params form field whose param has no value */
  'vision.params-form.required': 'このパラメータに値が設定されるまで、クエリは失敗します',
  /** Shown in the params form when the query does not parse */
  'vision.params-form.syntax-error': 'クエリを解析できないため、パラメータは型なしで表示されます。',
  /** In the details tooltip of a params form field: the type of value the query expects */
  'vision.params-form.type-detail': '型: {{type}}',
  /** Type hint of a params form field: any JSON value */
  'vision.params-form.type.any': '任意の JSON 値',
  /** Type hint of a params form field: true or false */
  'vision.params-form.type.boolean': 'true または false',
  /** Type hint of a params form field: an ISO 8601 date and time */
  'vision.params-form.type.datetime': '日時 (ISO 8601)',
  /** Type hint of a params form field: a document ID */
  'vision.params-form.type.document-id': 'ドキュメント ID',
  /** Type hint of a params form field: one of the workspace's document types */
  'vision.params-form.type.document-type': 'ドキュメントタイプ',
  /** Type hint of a params form field: a whole number */
  'vision.params-form.type.integer': '整数',
  /** Type hint of a params form field: a list of values */
  'vision.params-form.type.list': 'リスト、各要素は {{type}}',
  /** Type hint of a params form field: a number with a largest value */
  'vision.params-form.type.max': '{{type}}、最大 {{max}}',
  /** Type hint of a params form field: a number with a smallest value */
  'vision.params-form.type.min': '{{type}}、最小 {{min}}',
  /** Type hint of a params form field: a number */
  'vision.params-form.type.number': '数値',
  /** Type hint of a params form field: an object whose keys the query reads */
  'vision.params-form.type.object': 'オブジェクト',
  /** Type hint of a params form field: one of the values the schema allows */
  'vision.params-form.type.options': undefined, // '{{type}}, one of {{count}} values'
  /** Type hint of a params form field: a number between a smallest and a largest value */
  'vision.params-form.type.range': '{{type}}、{{min}}から{{max}}まで',
  /** Type hint of a params form field: text */
  'vision.params-form.type.string': 'テキスト',
  /** Accessible label of the info icon by the unused params heading, about where types come from */
  'vision.params-form.types-details': 'パラメーターの型について',
  /** Heading of the params the query does not use, listed in the params form */
  'vision.params-form.unused': 'クエリで使用されていません',
  /** Before the expressions that use a param, in the params form */
  'vision.params-form.used-in': '使用箇所',
  /** Accessible label of the `…` menu next to the params view tabs */
  'vision.params.actions': 'パラメーターのアクション',
  /** Accessible label of the button next to the params view tabs that copies the params */
  'vision.params.copy': 'パラメーターをコピー',
  /** Accessible name of the params JSON editor */
  'vision.params.editor': 'クエリパラメーター(JSON)',
  /** Menu item in the params `…` menu exporting TypeScript types for the params */
  'vision.params.export-typescript': 'TypeScriptをエクスポート…',
  /** Tooltip of the params export menu items when the query uses no params */
  'vision.params.export-unavailable':
    'クエリでパラメーターが使用されていないため、型をエクスポートできません',
  /** Menu item in the params `…` menu exporting a Zod schema for the params */
  'vision.params.export-zod': 'Zodをエクスポート…',
  /** Note at the top of the dialog exporting types for the params */
  'vision.params.export.source':
    'パラメーターフォームで型を決める方法と同様に、クエリが各パラメーターをどのように使用しているかに基づき、ワークスペースのスキーマと照らして推論しています。',
  /** Shown in the params export dialog when the workspace schema could not be read */
  'vision.params.export.source-no-schema':
    'クエリが各パラメーターをどのように使用しているかに基づいて推論しています。ワークスペースのスキーマを読み取れなかったため、フィールドと比較されるパラメーターの型は、クエリから分かる範囲に限られます。',
  /** Caution in the params export dialog when the query does not parse */
  'vision.params.export.syntax-error':
    'クエリを解析できないため、解析できるようになるまでパラメーターの型はunknownになります。',
  /** Title of the dialog exporting TypeScript types for the params */
  'vision.params.export.title-typescript': 'パラメーターをTypeScriptとしてエクスポート',
  /** Title of the dialog exporting a Zod schema for the params */
  'vision.params.export.title-zod': 'パラメーターをZodとしてエクスポート',
  /** Accessible label of the button next to the params view menu that reformats the params JSON */
  'vision.params.format': 'パラメーターを整形',
  /** Accessible label of the params view dropdown, with the view it shows such as JSON */
  'vision.params.view.button': 'パラメーターの編集形式: {{view}}',
  /** Menu item editing the params as a form inferred from the query */
  'vision.params.view.form': 'フォーム',
  /** Menu item editing the params as JSON */
  'vision.params.view.json': 'JSON',
  /** Accessible label of the menu switching how the params are edited */
  'vision.params.view.label': 'パラメーターの編集形式',
  /** Toast shown after a query URL was pasted and loaded into the tab */
  'vision.paste.parsed': '貼り付けたURLからクエリを読み込みました',
  /** Toast shown after a curl command for a query was pasted and loaded into the tab */
  'vision.paste.parsed-curl': '貼り付けたcURLコマンドからクエリを読み込みました',
  /** Toast shown when a pasted URL used a content variant the tab does not send */
  'vision.paste.unavailable-variant':
    '貼り付けたURLでは「{{variant}}」バリアントが使用されていました。このバリアントでクエリを実行するには、ナビバーで選択してください。',
  /** Toast shown when the dataset of a pasted URL is not available here */
  'vision.paste.unknown-dataset':
    '貼り付けたURLのdataset「{{dataset}}」はここでは利用できないため、現在のdatasetを維持します。',
  /** Toast shown when the perspective of a pasted URL cannot be used */
  'vision.paste.unsupported-perspective':
    '貼り付けられた URL の perspective はここではサポートされていないため、現在の perspective を維持します。',
  /** Toast shown when a pasted URL used a content variant, but this workspace has variants switched off */
  'vision.paste.variants-disabled':
    '貼り付けられた URL では「{{variant}}」バリアントが使用されていましたが、このワークスペースではバリアントが無効になっているため、バリアントなしでクエリを実行します。',
  /** Accessible label for the query actions menu */
  'vision.query.actions': 'クエリアクション',
  /** Tooltip when automatic refetching is not available for the API version */
  'vision.query.auto-refetch.unsupported':
    '自動再取得には API バージョン v2021-03-25 以降が必要です。',
  /** Accessible label of the button in the query editor's corner that copies the query */
  'vision.query.copy': 'クエリをコピー',
  /** Accessible name of the query editor */
  'vision.query.editor': 'GROQ クエリ',
  /** Menu item opening the export query dialog */
  'vision.query.export': 'クエリをエクスポート…',
  /** Accessible label of the button in the query editor's corner that reformats the query */
  'vision.query.format': 'クエリを整形',
  /** Toast shown when the query could not be reformatted */
  'vision.query.prettify.failed': 'クエリを整形できませんでした',
  /** The Fetch button while a fetch is running, stopping it; paired with Stop live */
  'vision.query.stop': '停止',
  /** Tooltip and accessible label of the Stop button, which stops the running fetch only */
  'vision.query.stop.description': '取得を停止',
  /**
   * Button next to Fetch in the classic tool that switches to the redesigned one
   * @deprecated no longer in use
   */
  'vision.redesign.try': '新デザインを試す',
  /**
   * Tooltip of the button next to Fetch in the classic tool that switches to the redesign
   * @deprecated no longer in use
   */
  'vision.redesign.try.description':
    'ベータ版の新しい Vision に切り替えます。サイドバーからいつでも元に戻せます。',
  /** Empty state of the response panel before anything was fetched */
  'vision.response.empty': 'まだ何も取得されていません',
  /** Label for the payload size in the response tab */
  'vision.response.payload-size': 'ペイロードサイズ',
  /** Label for the sync tags in the response tab */
  'vision.response.sync-tags': '同期タグ',
  /** Shown when the response carried no sync tags */
  'vision.response.sync-tags.none': 'レスポンスに同期タグはありません',
  /** Tooltip of a sync tag that stands for the whole of another dataset, read through a cross-dataset reference */
  'vision.response.sync-tags.other-dataset':
    'このタグは、クロス dataset 参照を通じて読み取られた dataset「{{dataset}}」全体を対象とします。Sanity Live またはライブフェッチでは、その dataset の変更があると再取得がトリガーされます。',
  /** Under the sync tags when some of them stand for nothing the lookup could find */
  'vision.response.sync-tags.partly-resolved': undefined, // '{{count}} of {{total}} sync tags could not be resolved and are shown as they came.'
  /** Under the sync tags when looking up what they stand for failed */
  'vision.response.sync-tags.resolve-failed': '同期タグを解決できませんでした: {{message}}',
  /** Under the sync tags while the lookup of what they stand for is running */
  'vision.response.sync-tags.resolving': '同期タグを解決中…',
  /** Tooltip of the Sync tags label while it shows what the tags stand for */
  'vision.response.sync-tags.show-raw': '同期タグを元の形式で表示',
  /** Tooltip of the Sync tags label while it shows the tags as they came */
  'vision.response.sync-tags.show-resolved': '同期タグが表す内容を表示',
  /** Tooltip of a sync tag the lookup could not resolve */
  'vision.response.sync-tags.unresolved':
    '未解決: クエリが比較または読み取る type、slug、ドキュメント、dataset のいずれも、ルックアップの {{budget}} 回の試行内でこのタグに該当しませんでした。',
  /** Tooltip of the sync tag that stands for the whole dataset, the `*` or `ALL` tag */
  'vision.response.sync-tags.wildcard':
    'このタグは dataset 全体を対象とします。Sanity Live またはライブフェッチでは、dataset の変更があると再取得がトリガーされます。',
  /** Under the query URL when the request went out as a POST body rather than that URL */
  'vision.response.url.sent-as-post':
    'POST ボディとして送信されました: クエリとパラメータが URL には長すぎるため、@sanity/client が JSON として送信しました。この URL を Vision に貼り付けても、クエリは読み込まれます。',
  /** Toast shown after the whole result was copied from the result tree or graph */
  'vision.result.copied': '結果をクリップボードにコピーしました',
  /** Toast shown after a value in the result was copied, with its path such as [0].author.name */
  'vision.result.copied-value': '{{path}} をコピーしました',
  /**
   * Button in the result's action bar copying the result as JSON
   * @deprecated no longer in use
   */
  'vision.result.copy': '結果をコピー',
  /** Button next to each property in the result tree, copying its value */
  'vision.result.copy-value': '値をコピー',
  /** Toast confirming the document list copied a document's ID */
  'vision.result.documents.copied-id': '{{id}} をコピーしました',
  /** Button on a row of the document list copying the document's ID */
  'vision.result.documents.copy-id': 'IDをコピー',
  /** Empty state of a document list whose result lists no documents */
  'vision.result.documents.empty': '結果にドキュメントがありません',
  /** Button in the document list that has Agent Actions change the query for the list to show it */
  'vision.result.documents.fit': 'AIでクエリを更新',
  /** Shown beside the button over a list whose rows lack attributes the list shows, which it names */
  'vision.result.documents.fit.description':
    'これらの行には {{fields}} がありません。Agent Actions を使うと、フィルターとコメントを保ったまま、クエリにそれらを追加できます。試行するたびにAIクレジットを1つ消費します。',
  /** Shown under the expected shape when the result is not a document list */
  'vision.result.documents.fit.description-invalid':
    'Agent Actions を使うと、フィルターとコメントを保ったまま、ドキュメントを一覧表示するようにクエリを変更できます。試行するたびにAIクレジットを1つ消費します。',
  /** Shown when the query could not be changed for the document list, above the reason */
  'vision.result.documents.fit.failed': 'クエリを更新できませんでした',
  /** Shown while the first attempt at the query for the document list is written */
  'vision.result.documents.fit.progress': '一覧用にクエリを更新しています…',
  /** Shown when some items of the result have no _id, with how many and how many items there are */
  'vision.result.documents.invalid.missing-id': undefined, // '{{count}} of {{total}} items have no _id, so Documents cannot list them. _id is required. _type, title, subtitle and media are optional. Expected shape:'
  /** Shown when the result is not an array, so Documents cannot list it */
  'vision.result.documents.invalid.not-array':
    'この結果は配列ではないため、Documents で一覧表示できません。_id は必須です。_type、title、subtitle、media は任意です。期待される形式:',
  /** Button on a row of the document list opening the document in a new browser tab */
  'vision.result.documents.open-new-tab': '新しいタブで開く',
  /** Tooltip and accessible label of the button after an `_id` or `_ref` in the result tree, opening that document */
  'vision.result.edit-document': 'ドキュメントを編集',
  /** Accessible name of the read-only editor showing the result as JSON */
  'vision.result.editor': '結果(JSON)',
  /** Empty state of the result view */
  'vision.result.empty': 'クエリを実行すると、ここに結果が表示されます',
  /** Menu item saving the result as a CSV file */
  'vision.result.export-csv': 'CSVとして保存…',
  /** Menu item saving the result as a JSON file */
  'vision.result.export-json': 'JSONとして保存…',
  /** Menu item opening the TypeScript export dialog */
  'vision.result.export-typescript': 'TypeScriptをエクスポート…',
  /** Menu item opening the Zod export dialog */
  'vision.result.export-zod': 'Zodをエクスポート…',
  /** Button on a graph node hiding the objects and arrays it holds */
  'vision.result.graph.collapse': '内容を非表示',
  /** Button on a collapsed graph node showing the objects and arrays it holds again */
  'vision.result.graph.expand': undefined, // 'Show the {{count}} objects and arrays it holds'
  /** Button fitting the whole graph in view */
  'vision.result.graph.fit': '表示に合わせる',
  /** Accessible label of the graph, saying how to move around in it */
  'vision.result.graph.label':
    '結果グラフ:ドラッグで移動、スクロールでズーム。フォーカス中は、矢印キーで移動、+ と - でズーム、0 で全体表示します',
  /** Ends the note on a graph that leaves part of this result out */
  'vision.result.graph.left-out-hint': 'ツリービューとJSONビューではすべて表示されます。',
  /** The last row of a graph node with more entries than it lists */
  'vision.result.graph.more': undefined, // '… {{count}} more'
  /** Note on a graph of a result with more objects and arrays than it draws */
  'vision.result.graph.node-limit': '最初の{{nodes}}個のオブジェクトと配列のみが描画されています。',
  /**
   * Note on a graph whose objects or arrays have more entries than it lists; the nodes are the
   * ones in this result, each with its number of entries
   */
  'vision.result.graph.partial':
    '{{nodes}}については、最初の{{rows}}個のエントリのみが表示されています。',
  /** After the objects and arrays the note names, how many more list only their first entries */
  'vision.result.graph.partial.more': undefined, // 'and {{count}} more'
  /** An object or array in the note, with how many entries it has (always more than listed) */
  'vision.result.graph.partial.node': '{{name}}({{entries}}個のエントリ)',
  /** Title of the graph node of the result itself */
  'vision.result.graph.root': '結果',
  /** Button zooming into the graph */
  'vision.result.graph.zoom-in': '拡大',
  /** Button zooming out of the graph */
  'vision.result.graph.zoom-out': '縮小',
  /** Tooltip and accessible label of the result header's menu of export and save options */
  'vision.result.more-actions': 'その他のアクション',
  /** Accessible label of the result view dropdown, with the view it shows such as JSON */
  'vision.result.view.button': '結果ビュー: {{view}}',
  /** View listing a result shaped `*[]{_id, _type, title?, subtitle?, media?}` as document previews */
  'vision.result.view.documents': 'ドキュメント',
  /** View showing the result as a graph of its objects and arrays */
  'vision.result.view.graph': 'グラフ',
  /** View showing the result as indented JSON text, to select and copy from */
  'vision.result.view.json': 'JSON',
  /** Accessible label of the menu that switches how the result shows */
  'vision.result.view.label': '結果ビュー',
  /** View showing the result as a tree to browse */
  'vision.result.view.tree': 'ツリー',
  /** Empty state of the Shared tabs and Restore tabs drawers when the search matches nothing */
  'vision.saved.empty-search': '検索に一致するタブはありません',
  /** Toast shown when a shared link names an API version that does not exist */
  'vision.saved.link-invalid-api-version':
    'この共有リンクを開けませんでした: "{{apiVersion}}" は有効な API バージョンではありません。',
  /** Toast shown when a shared link has a parameter whose value is not valid JSON */
  'vision.saved.link-invalid-params':
    'この共有リンクを開けませんでした: パラメーター "{{param}}" の値が有効な JSON ではありません。',
  /** Toast shown when a shared link carries no query */
  'vision.saved.link-missing-query': 'この共有リンクを開けませんでした: クエリがありません。',
  /** Toast shown when a shared link is not the URL of a Content Lake query */
  'vision.saved.link-not-a-query-url':
    'この共有リンクを開けませんでした: クエリの URL ではありません。',
  /** Menu item loading a shared tab into the active tab */
  'vision.saved.load-in-current-tab': '現在のタブに読み込む',
  /** Menu item opening a shared tab in a new tab */
  'vision.saved.open-in-new-tab': '新しいタブで開く',
  /** Toast shown when saved queries were opened as tabs, which happens once in each browser */
  'vision.saved.opened-as-tabs': undefined, // 'Saved queries opened as tabs: {{count}}'
  /** Menu item renaming a shared tab */
  'vision.saved.rename': '名前を変更',
  /** Toast shown when an opened shared tab used a content variant the tab does not send */
  'vision.saved.unavailable-variant':
    'この共有タブは "{{variant}}" バリアントを使用していました。クエリをそのバリアントで実行するには、ナビバーで選択してください。',
  /** Toast shown when an opened shared tab names a dataset that is not available here */
  'vision.saved.unknown-dataset':
    'この共有タブの dataset "{{dataset}}" はここでは利用できないため、現在のものを維持します。',
  /** Toast shown when an opened shared tab used a content variant, but this workspace has variants switched off */
  'vision.saved.variants-disabled':
    'この共有タブは "{{variant}}" バリアントを使用していましたが、このワークスペースではバリアントがオフになっているため、バリアントなしでクエリを実行します。',
  /** Completion detail of a document type name without a title, in `_type == "…"` */
  'vision.schema.editor.document-type': 'ドキュメントタイプ',
  /** Under a field's type in its completion info and hover: the schema types that declare it */
  'vision.schema.editor.field-of': '{{types}} のフィールド',
  /** Link at the end of an operator's hover documentation in the query editor */
  'vision.schema.editor.operator-reference': 'GROQ 演算子リファレンス',
  /** Under a param's type in its hover, when the params give it no value yet */
  'vision.schema.editor.param-not-set':
    'パラメーターにはまだ値がありません。クエリでの使われ方から推測された型です',
  /** Under a param's type in its hover: the type is its value in the params */
  'vision.schema.editor.param-value': 'パラメーター内の値',
  /** Completion detail of the fields every document or reference has (`_id`, `_ref`) */
  'vision.schema.editor.system-field': 'システムフィールド',
  /** Explains the settings that switch Vision's AI features off */
  'vision.settings.ai.description':
    'これらの機能は Sanity Agent Actions を使って書き込みを行い、組織の AI クレジットを消費します。不要な機能はオフにしてください。選択内容はこのブラウザーに保存されます。',
  /** Switch in the settings for editing queries with Agent Actions */
  'vision.settings.ai.edit-query': 'クエリを編集',
  /** Description of the switch for editing queries with Agent Actions */
  'vision.settings.ai.edit-query.description':
    '「編集」は、説明した内容に沿ってクエリを変更します。',
  /** Switch in the settings that turns every AI feature on or off */
  'vision.settings.ai.enabled': 'AI 機能を使用',
  /** Switch in the settings for explaining queries with Agent Actions */
  'vision.settings.ai.explain-query': 'クエリを説明',
  /** Description of the switch for explaining queries with Agent Actions */
  'vision.settings.ai.explain-query.description':
    '「説明」パネルで「これを説明して」を使えます。クエリプランは引き続き利用できます。',
  /** Switch in the settings for fixing lint problems with Agent Actions */
  'vision.settings.ai.fix-lint': 'Lint の問題を修正',
  /** Description of the switch for fixing lint problems with Agent Actions */
  'vision.settings.ai.fix-lint.description':
    'Lint パネルの「AI で修正」は、リンターが検出した問題を修正します。',
  /** Switch in the settings for generating mutations with Agent Actions */
  'vision.settings.ai.generate-mutations': 'ミューテーションを生成',
  /** Description of the switch for generating mutations with Agent Actions */
  'vision.settings.ai.generate-mutations.description':
    'Mutate パネルの「生成」は、説明からミューテーションを作成します。',
  /** Switch in the settings for generating queries with Agent Actions */
  'vision.settings.ai.generate-query': 'クエリを生成',
  /** Description of the switch for generating queries with Agent Actions */
  'vision.settings.ai.generate-query.description': '「生成」は、説明からクエリを作成します。',
  /** Title of the settings that switch Vision's AI features off */
  'vision.settings.ai.title': 'AI 機能',
  /** Button in the settings dialog that clears the stored state */
  'vision.settings.clear-storage': 'ストレージをクリア',
  /** Confirmation button for clearing the storage */
  'vision.settings.clear-storage.confirm': 'はい、ストレージをクリアします',
  /** Explanation of what clearing the storage does */
  'vision.settings.clear-storage.description':
    'このブラウザー内の関数ライブラリと閉じたタブを削除し、開いているタブとこれらの既定値をリセットします。共有タブは保持されます。',
  /** Toast shown after the storage was cleared */
  'vision.settings.clear-storage.success': 'ストレージをクリアしました',
  /** Explanation at the top of the settings dialog */
  'vision.settings.description':
    '新しいタブの既定値です。開いているタブは独自のオプションを保持します。',
  /** Switch in the settings that reformats a prettified query when the query editor is resized */
  'vision.settings.editor.auto-format-on-resize': 'リサイズ時に GROQ を自動整形',
  /** Description of the switch that reformats a prettified query when the query editor is resized */
  'vision.settings.editor.auto-format-on-resize.description':
    'クエリエディターの幅が変わると、Prettify で整形されたクエリは新しい幅に合わせて再整形されます。ご自身で整形したクエリはそのままです。',
  /** Title of the settings section about the query editor */
  'vision.settings.editor.title': 'クエリエディター',
  /** Explains the settings that pick the snippets of the Export query dialog and their order */
  'vision.settings.export-snippets.description':
    'クエリのエクスポートダイアログに表示されるスニペットを、このタブの順序で指定します。使わないものはオフにしてください。選択内容はこのブラウザーに保存されます。',
  /** Accessible label of the button that moves an export snippet one tab later */
  'vision.settings.export-snippets.move-down': '{{snippet}}を下へ移動',
  /** Accessible label of the button that moves an export snippet one tab earlier */
  'vision.settings.export-snippets.move-up': '{{snippet}}を上へ移動',
  /** Button that shows every export snippet again, in the default order */
  'vision.settings.export-snippets.reset': 'デフォルトに戻す',
  /** Title of the settings that pick the snippets of the Export query dialog */
  'vision.settings.export-snippets.title': 'エクスポートスニペット',
  /** Explains the setting listing the fields left out of History diffs */
  'vision.settings.history-diff.description':
    '1行につき1つのフィールドパスを入力します。パスは結果のどの深さでも一致するため、_rev を指定すると、結果内のすべてのドキュメントのリビジョンが非表示になります。各差分では、これらを表示することもできます。',
  /** Button restoring the default fields left out of History diffs */
  'vision.settings.history-diff.reset': 'デフォルトに戻す',
  /** Label of the setting listing the fields left out of History diffs */
  'vision.settings.history-diff.title': '履歴の差分で非表示にするフィールド',
  /** Switch in the settings that lets the Sync tags row show what each tag stands for */
  'vision.settings.response.resolve-sync-tags': '同期タグを解決する',
  /** Description of the switch that lets the Sync tags row show what each tag stands for */
  'vision.settings.response.resolve-sync-tags.description':
    'レスポンスパネルの各同期タグが表すドキュメント(すべてのドキュメント、タイプ、ID、スラッグ)を表示します。同期タグをクリックすると、元のタグの表示に切り替わります。ドキュメントの検索では、レスポンスの取得元の dataset に追加のクエリがいくつか送信されます。',
  /** Title of the settings section about the Response panel */
  'vision.settings.response.title': 'レスポンスパネル',
  /** Switch in the settings that turns the Content Source Map features on */
  'vision.settings.source-map.enabled': 'Content Source Map 機能',
  /** Description of the switch in the settings that turns the Content Source Map features on */
  'vision.settings.source-map.enabled.description':
    '「Content Source Map を含める」オプションと Content Source Map タブを表示します。オフの間は、クエリやクエリのエクスポートスニペットがソースマップを要求することはありません。',
  /** Label of the setting picking the `resultSourceMap` value queries send */
  'vision.settings.source-map.format': 'ソースマップの形式',
  /** Option of the content source map format setting: `resultSourceMap: true` */
  'vision.settings.source-map.format.default': '標準 (true)',
  /** Description of the setting picking the `resultSourceMap` value queries send */
  'vision.settings.source-map.format.description':
    'クエリがソースマップを要求するときに送信される resultSourceMap の値です。「Content Source Map を含める」がオンの場合、ソースマップの取得時、およびクエリのエクスポートスニペットで使われます。',
  /** Option of the content source map format setting: `resultSourceMap: 'withKeyArraySelector'` */
  'vision.settings.source-map.format.with-key-array-selector':
    '配列項目を _key で指定 (withKeyArraySelector)',
  /** Title of the settings section about Content Source Maps */
  'vision.settings.source-map.title': 'Content Source Map',
  /** Title of the settings dialog */
  'vision.settings.title': '設定',
  /** Empty state of the shared tabs panel */
  'vision.shared.empty':
    '共有タブはまだありません。この dataset を使うすべてのユーザーとタブを共有するには、クエリ上部の「その他のアクション」メニューにある「タブを共有」を使用してください。',
  /** Shortcut description: close dialogs and menus */
  'vision.shortcuts.close': 'ダイアログとメニューを閉じる',
  /** Shortcut description: close the query tab that is showing */
  'vision.shortcuts.close-tab': '現在のタブを閉じる',
  /** Shortcut that lists the functions matching the name being typed in the query editor */
  'vision.shortcuts.complete': '関数名を補完する',
  /** Shortcut description: copy the query, or the params while they have focus */
  'vision.shortcuts.copy-query':
    'クエリをコピー(パラメーターにフォーカスがある場合はパラメーターをコピー)',
  /** Shortcut that turns the selected projection, or the one around the cursor, into a custom function */
  'vision.shortcuts.extract-function': 'カーソル位置のプロジェクションを関数に抽出する',
  /** Shortcut description: run the query */
  'vision.shortcuts.fetch': 'クエリを実行する',
  /**
   * Note under the editor shortcuts in the keyboard shortcuts dialog. Tab indents inside the code
   * editors, so the keyboard needs another way out of them
   */
  'vision.shortcuts.leave-editor':
    'エディター内では Tab でインデントされます。キーボードでエディターから出るには、Esc を押してから、2秒以内に Tab または Shift+Tab を押してください。',
  /** Shortcut description: open a new query tab */
  'vision.shortcuts.new-tab': '新しいタブを開く',
  /** Shortcut description: move the cursor to the next lint finding in the query editor */
  'vision.shortcuts.next-finding': '次のリント結果へ移動する',
  /** Shortcut description: show the query tab after the current one, the first after the last */
  'vision.shortcuts.next-tab': '次のタブへ移動する',
  /** Shortcut description: reformat the query, or the params JSON while it has focus */
  'vision.shortcuts.prettify':
    'クエリを整形する(params の JSON にフォーカスがある場合はその JSON を整形する)',
  /** Shortcut description: show the query tab before the current one, the last before the first */
  'vision.shortcuts.previous-tab': '前のタブへ移動する',
  /**
   * Note under the tab shortcuts in the keyboard shortcuts dialog. Browsers keep VS Code's keys
   * for their own tabs, except in an app window, which has none; `keys` lists them, eg "⌘+N, ⌘+W"
   */
  'vision.shortcuts.tabs-app-window':
    'インストールしたアプリのウィンドウでは、VS Code のタブ用キーも使えます: {{keys}}',
  /** Title of the keyboard shortcuts dialog */
  'vision.shortcuts.title': 'キーボードショートカット',
  /** Sidebar item and drawer title for the tabs closed in the last 30 days, which can be reopened */
  'vision.sidebar.closed-tabs': 'タブを復元',
  /** Sidebar toggle: show icons only */
  'vision.sidebar.collapse': 'サイドバーを折りたたむ',
  /** Sidebar toggle: show labels next to the icons */
  'vision.sidebar.expand': 'サイドバーを展開する',
  /** Accessible label for the sidebar navigation */
  'vision.sidebar.label': 'Vision サイドバー',
  /** Sidebar item opening the settings dialog */
  'vision.sidebar.settings': '設定',
  /** Sidebar item and drawer title for shared tabs, the tabs stored as shared queries */
  'vision.sidebar.shared-queries': '共有タブ',
  /** Sidebar item opening the keyboard shortcuts dialog */
  'vision.sidebar.shortcuts': 'キーボードショートカット',
  /** Accessible name of the read-only editor showing the content source map as JSON */
  'vision.source-map.editor': 'Content source map(JSON)',
  /** Empty state of the content source map panel */
  'vision.source-map.empty': 'このレスポンスには content source map がありません。',
  /** Empty state of the content source map panel after "Fetch source map" came back without one */
  'vision.source-map.empty-after-fetch':
    'クエリの結果に content source map は含まれていませんでした。',
  /** Button in the content source map panel that runs the query once with a source map */
  'vision.source-map.fetch': 'ソースマップを取得',
  /** Explains the "Fetch source map" button */
  'vision.source-map.fetch.description':
    'このタブに限り、ソースマップ付きでクエリを1回実行します。結果とオプションは変更されません。',
  /** Shown when "Fetch source map" failed; `message` is the error */
  'vision.source-map.fetch.error': 'ソースマップを取得できませんでした: {{message}}',
  /** Explains the "Include content source map" option, next to the button that shows it */
  'vision.source-map.include-hint':
    '取得のたびにソースマップを取得するには、オプションで「Include content source map」をオンにしてください。クエリスニペットのエクスポートでも、ソースマップが要求されるようになります。',
  /** Beside the content source map's view menu, when the map came from "Fetch source map" */
  'vision.source-map.one-off': '1回のみ取得。次の取得まで有効',
  /** Button in the content source map panel that opens Options on "Include content source map" */
  'vision.source-map.show-option': 'オプションを表示',
  /** Accessible label of the divider between the result and the response details panel */
  'vision.split.bottom-panel':
    'レスポンス詳細パネルのサイズを変更: ドラッグするか矢印キーを使用します。Home と End で範囲の端に移動し、Enter でリセットします',
  /** Accessible label of the divider between the query editor and the params */
  'vision.split.query-params':
    'クエリとパラメーターのサイズを変更: ドラッグするか矢印キーを使用します。Home と End で範囲の端に移動し、Enter でリセットします',
  /** Accessible label of the divider between the query editor and the request details panel */
  'vision.split.request-bottom-panel':
    'リクエスト詳細パネルのサイズを変更: ドラッグするか矢印キーを使用します。Home と End で範囲の端に移動し、Enter でリセットします',
  /** Accessible label of the divider between the request and response panes */
  'vision.split.request-response':
    'リクエストペインとレスポンスペインのサイズを変更: ドラッグするか矢印キーを使用します。Home と End で範囲の端に移動し、Enter でリセットします',
  /** Toast shown when the tab being shared is the same query as one already shared */
  'vision.tabs.already-shared': 'このタブはすでに共有されています',
  /** Accessible label for the button closing a query tab */
  'vision.tabs.close-tab': 'タブを閉じる',
  /** Accessible label for the list of query tabs */
  'vision.tabs.label': 'クエリタブ',
  /** Accessible label for the button opening a new query tab */
  'vision.tabs.new-tab': '新しいタブ',
  /**
   * Menu item sharing a tab with everyone using the dataset, or sharing a shared tab again after
   * it changed, and the title of the dialog confirming a first share
   */
  'vision.tabs.share': 'タブを共有',
  /** Toast shown when sharing a tab failed */
  'vision.tabs.share-failed': 'タブを共有できませんでした',
  /** Toast shown when a tab was shared */
  'vision.tabs.share-success': 'タブを共有しました',
  /** Toast shown when a shared tab was shared again, replacing what was shared */
  'vision.tabs.share-update-success': '共有タブを更新しました',
  /** Accessible label of the icon marking a tab the user shared */
  'vision.tabs.shared': '共有タブ',
  /** Toast shown when edits to a shared tab could not be saved, so they are undone */
  'vision.tabs.sync-failed': '共有タブへの編集を保存できませんでした',
  /** Placeholder of the input renaming a tab */
  'vision.tabs.title-placeholder': 'タブのタイトル',
  /** Menu item that stops sharing a tab: the tab stays open, only for the user who shared it */
  'vision.tabs.unshare': 'タブの共有を解除',
  /** Toast shown when unsharing a tab failed */
  'vision.tabs.unshare-failed': 'タブの共有を解除できませんでした',
  /** Toast shown when a tab was unshared */
  'vision.tabs.unshare-success': 'タブの共有を解除しました',
  /** Title of a tab whose query is still empty */
  'vision.tabs.untitled': '無題のクエリ',
  /** Title the browser shows for the WebMCP tool that lints a query */
  'vision.webmcp.check-query': 'Vision で GROQ クエリをチェック',
  /** Title the browser shows for the WebMCP tool that describes the workspace schema */
  'vision.webmcp.describe-schema': 'Vision でスキーマを説明',
  /** Title the browser shows for the WebMCP tool that returns a query plan */
  'vision.webmcp.explain-query': 'Vision で GROQ クエリを解説',
  /** Title the browser shows for the WebMCP tool that reads the active Vision tab */
  'vision.webmcp.get-state': '開いている Vision タブを読み取る',
  /** Title the browser shows for the WebMCP tool that opens a query in a new tab */
  'vision.webmcp.open-query': 'Vision で GROQ クエリを開く',
  /** Title the browser shows for the WebMCP tool that runs mutations as a dry run */
  'vision.webmcp.preview-mutations': 'Vision でミューテーションをプレビュー',
  /** Title the browser shows for the WebMCP tool that runs a query */
  'vision.webmcp.run-query': 'Vision で GROQ クエリを実行',
})
