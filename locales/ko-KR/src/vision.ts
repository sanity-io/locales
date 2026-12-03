import {removeUndefinedLocaleResources} from 'sanity'

export default removeUndefinedLocaleResources({
  /** Label for action "Copy to clipboard", tied to the "Query URL" field. Also used for accessibility purposes on button */
  'action.copy-url-to-clipboard': '클립보드에 복사',
  /**
   * Label for deleting a query
   * @deprecated no longer in use
   */
  'action.delete': '삭제',
  /**
   * Label for editing a query's title
   * @deprecated no longer in use
   */
  'action.edit-title': '제목 편집',
  /**
   * Label for stopping an ongoing listen operation
   * @deprecated no longer in use
   */
  'action.listen-cancel': '중지',
  /**
   * Label for setting up a listener
   * @deprecated no longer in use
   */
  'action.listen-execute': '듣기 설정',
  /**
   * Label for query loading table
   * @deprecated no longer in use
   */
  'action.load-queries': '쿼리 불러오기',
  /**
   * Label for loading a query
   * @deprecated no longer in use
   */
  'action.load-query': '쿼리 불러오기',
  /** Label for cancelling an ongoing query */
  'action.query-cancel': '취소',
  /** Label for executing the query, eg doing a fetch */
  'action.query-execute': '가져오기',
  /**
   * Label for saving a query
   * @deprecated no longer in use
   */
  'action.save-personal-copy': '개인 사본 저장',
  /**
   * Label for saving a personal query
   * @deprecated no longer in use
   */
  'action.save-personal-query': '개인으로 저장',
  /**
   * Label for saving a query
   * @deprecated no longer in use
   */
  'action.save-query': '쿼리 저장',
  /**
   * Label for saving a shared query
   * @deprecated no longer in use
   */
  'action.save-shared-query': '공유로 저장',
  /**
   * Label for unsharing a query
   * @deprecated no longer in use
   */
  'action.unshare': '공유 해제',
  /**
   * Label for updating a query
   * @deprecated no longer in use
   */
  'action.update': '업데이트',

  /**
   * Label for actions user can take
   * @deprecated no longer in use
   */
  'label.actions': '액션',
  /**
   * Label for all saved queries
   * @deprecated no longer in use
   */
  'label.all': '전체',
  /**
   * Label for saved queries that have been edited
   * @deprecated no longer in use
   */
  'label.edited': '편집됨',
  /**
   * Some features has a "New" label indicating that the feature was recently introduced.
   * This defines what the text of that label is. Keep it short and sweet.
   * @deprecated no longer in use
   */
  'label.new': '새로운',
  /**
   * Label for query type "personal"
   * @deprecated no longer in use
   */
  'label.personal': '개인',
  /**
   * Label for savedAt date
   * @deprecated no longer in use
   */
  'label.saved-at': '저장된 시간',
  /**
   * Saved queries
   * @deprecated no longer in use
   */
  'label.saved-queries': '저장된 쿼리',
  /** Search queries */
  'label.search-queries': '쿼리 검색',
  /** Share query */
  'label.share': '공유',
  /**
   * Label for query type "shared"
   * @deprecated no longer in use
   */
  'label.shared': '공유됨',
  /**
   * Label for saved query type "team"
   * @deprecated no longer in use
   */
  'label.team': '팀',
  /** Label for untitled query fallback */
  'label.untitled-query': '제목 없음',

  /** Error message for when the "Params" input are not a valid json */
  'params.error.params-invalid-json': '파라미터가 유효한 JSON이 아닙니다',
  /** Label for "Params" (parameters) editor/input */
  'params.label': '파라미터',

  /** Label for 'Column' indicator when there is an error within the query */
  'query.error.column': '열',
  /** Label for 'Line' indicator when there is an error within the query */
  'query.error.line': '줄',
  /** Extra explanation when a 400 is returned for a release perspective on an old API version */
  'query.error.unsupported-release-perspective':
    '이 API 버전은 복합 perspective를 지원하지 않습니다. {{apiVersion}} 이상을 사용하세요.',
  /** Extra explanation when a 400 is returned for a variant on an incompatible API version */
  'query.error.unsupported-variant':
    '이 API 버전은 콘텐츠 variant를 지원하지 않습니다. {{apiVersion}} 이상을 사용하세요.',
  /** Label for "Query" editor/input */
  'query.label': '쿼리',
  /** Label for the "Query URL" field, shown after executing a query, and allows for copying */
  'query.url': '쿼리 URL',

  /** Label for "End to End time" information of the fetched query */
  'result.end-to-end-time-label': '종단 간 시간',
  /** Label for "Execution time" information of the fetched query */
  'result.execution-time-label': '실행 시간',
  /** Label for "Result" explorer/view */
  'result.label': '결과',
  /** Tooltip text shown when the query result is not encodable as CSV */
  'result.save-result-as-csv.not-csv-encodable': '결과를 CSV로 인코딩할 수 없습니다',
  /**
   * Label for "Save result as" result action
   * @deprecated no longer in use
   */
  'result.save-result-as-format': '<SaveResultButtons/>로 결과 저장',
  /**
   * "Not applicable" message for when there is no Execution time or End to End time information
   * available for the query (eg when the query has not been executed, or errored)
   */
  'result.timing-not-applicable': '해당 없음',

  /**
   * Query already saved error label
   * @deprecated no longer in use
   */
  'save-query.already-saved': '쿼리가 이미 저장됨',
  /** Save error label */
  'save-query.error': '쿼리 저장 오류',
  /**
   * Save personal copy success label
   * @deprecated no longer in use
   */
  'save-query.personal-copy-success': '개인 사본이 저장되었습니다',
  /** Warning displayed before sharing a query */
  'save-query.share-warning': '공유된 쿼리는 dataset의 문서로 저장되며 문서 할당량에 포함됩니다.',
  /**
   * Save shared query success label
   * @deprecated no longer in use
   */
  'save-query.shared-success': '공유 쿼리가 저장되었습니다',
  /**
   * Save success label
   * @deprecated no longer in use
   */
  'save-query.success': '쿼리 저장됨',
  /**
   * Save unshared query success label
   * @deprecated no longer in use
   */
  'save-query.unshared-success': '쿼리가 개인으로 이동되었습니다',

  /** Label for the "API version" dropdown in settings */
  'settings.api-version-label': 'API 버전',
  /** Tooltip shown when the API version selector is locked because a variant is selected */
  'settings.api-version-locked-for-variant':
    '변형(variant)이 선택된 경우 API 버전은 {{apiVersion}}(이)어야 합니다.',
  /**
   * Label for the "Custom API version" input in settings, shown when "other" is chosen as API version
   * @deprecated no longer in use
   */
  'settings.custom-api-version-label': '사용자 정의 API 버전',
  /** Label for the "Dataset" dropdown in vision settings */
  'settings.dataset-label': '데이터셋',
  /** Error label for when the API version in 'Custom API version' input is invalid */
  'settings.error.invalid-api-version': '잘못된 API 버전',
  /**
   * Label for the "other" versions within the "API version" dropdown
   * @deprecated no longer in use
   */
  'settings.other-api-version-label': '기타',
  /**
   * Label for the "Perspective" dropdown in vision settings
   * @see {@link https://www.sanity.io/docs/perspectives}
   */
  'settings.perspective-label': '관점',
  /**
   * Notification about previewDrafts to drafts rename
   * @deprecated no longer in use
   */
  'settings.perspective.preview-drafts-renamed-to-drafts.description':
    '"<code>previewDrafts</code>" 관점이 "<code>drafts</code>"로 이름이 변경되었으며 이제 사용되지 않습니다. 이 변경사항은 관점 지원이 있는 모든 버전(>= v2021-03-25)에 적용됩니다.',
  /**
   * Call to action to read the docs related to "Perspectives"
   * @deprecated no longer in use
   */
  'settings.perspectives.action.docs-link': '문서 읽기',
  /** Option for selecting default perspective */
  'settings.perspectives.default': '관점 없음(API 기본값)',
  /**
   * Description for popover that explains what "Perspectives" are
   * @deprecated no longer in use
   */
  'settings.perspectives.description':
    '관점은 여러분의 쿼리가 데이터셋의 콘텐츠에 대한 다양한 "뷰"를 대상으로 실행될 수 있게 해줍니다',
  /**
   * Description for upcoming default perspective change
   * @deprecated no longer in use
   */
  'settings.perspectives.new-default.description':
    '기본 관점이 곧 "<code>raw</code>"에서 "<code>published</code>"로 변경될 예정입니다. 자세한 내용은 문서를 참조하세요.',
  /**
   * Label for the pinned release perspective
   * @deprecated no longer in use
   */
  'settings.perspectives.pinned-release-label': '고정된 릴리스',
  /** Label for the scheduled drafts perspective */
  'settings.perspectives.scheduled-drafts': '예약된 초안',
  /**
   * Title for popover that explains what "Perspectives" are
   * @deprecated no longer in use
   */
  'settings.perspectives.title': '관점들',

  /** Tooltip and accessible label of the `…` buttons that open a menu of more actions */
  'vision.actions.more': undefined, // 'More actions'
  /** Tooltip line of every control that calls Sanity Agent Actions, which bills AI credits */
  'vision.agent-actions.credits': '요청당 AI 크레딧 1개가 사용됩니다',
  /** Under an Agent Actions control: the organization's AI credits balance this month */
  'vision.ai-credits.balance': '이번 달 AI 크레딧 {{quota}}개 중 {{balance}}개가 남았습니다.',
  /** Under an Agent Actions control: the credits used beyond the plan's monthly quota */
  'vision.ai-credits.deficit':
    '이번 달 AI 크레딧 {{used}}개를 사용했으며, 포함된 {{quota}}개보다 {{deficit}}개 더 많습니다.',
  /** Body of the out-of-credits card, with the credits used and the plan's monthly quota */
  'vision.ai-credits.limit.description':
    '귀하의 조직은 이번 달에 AI 크레딧 {{quota}}개 중 {{used}}개를 사용했으므로, 다음 달까지 또는 지출 한도가 상향될 때까지 Sanity Agent Actions가 일시 중지됩니다.',
  /** Body of the out-of-credits card when the usage and the quota are unknown */
  'vision.ai-credits.limit.description-unknown':
    '귀하의 조직이 AI 크레딧 지출 한도에 도달했으므로, 다음 달까지 또는 한도가 상향될 때까지 Sanity Agent Actions가 일시 중지됩니다.',
  /** Body of the out-of-credits card where a bigger plan comes with more credits */
  'vision.ai-credits.limit.description-upgrade': undefined, // 'Your organization has used {{used}} of the {{quota}} AI credits its plan includes this month, so Sanity Agent Actions are paused until next month or until the plan is upgraded.'
  /** Body of the out-of-credits card where a bigger plan comes with more credits, when the usage and the quota are unknown */
  'vision.ai-credits.limit.description-upgrade-unknown': undefined, // 'Your organization has used all the AI credits its plan includes this month, so Sanity Agent Actions are paused until next month or until the plan is upgraded.'
  /** Link in the out-of-credits card to the documentation of AI credits */
  'vision.ai-credits.limit.learn-more': 'AI 크레딧 작동 방식',
  /** Button in the out-of-credits card leading to the organization's spending limits in Manage */
  'vision.ai-credits.limit.manage': 'AI 크레딧 관리',
  /** Title of the card shown where the organization is out of AI credits */
  'vision.ai-credits.limit.title': 'AI 크레딧 소진',
  /** Button in the out-of-credits card opening the upsell dialog for a plan with more AI credits */
  'vision.ai-credits.limit.upgrade': undefined, // 'Upgrade plan'
  /** Link after the AI credits note, to the organization's AI usage in Manage */
  'vision.ai-credits.usage': 'AI 사용량',
  /** Under an Agent Actions control: the credits used, on a plan without a quota */
  'vision.ai-credits.used': '이번 달 AI 크레딧 {{used}}개를 사용했습니다.',
  /** Button in the request column's action bar naming the API version requests go out with */
  'vision.api-version.button': 'API {{version}}',
  /** The API version button while queries go through the API CDN */
  'vision.api-version.button-cdn': 'API CDN {{version}}',
  /** The API version button while the "Other" API version input holds an unfinished version */
  'vision.api-version.button-invalid': '미완성된 API 버전',
  /** Tooltip of the API version button */
  'vision.api-version.tooltip':
    '쿼리는 API 버전 {{version}}에 대해 실행됩니다. 옵션에서 변경하려면 선택하세요.',
  /** Tooltip of the API version button while queries go through the API CDN */
  'vision.api-version.tooltip-cdn':
    '쿼리는 API 버전 {{version}}으로 API CDN에 대해 실행됩니다. 옵션에서 변경하려면 선택하세요.',
  /**
   * Tooltip of the API version button while the API CDN is asked for but the perspective, as the
   * perspective select names it, keeps queries on the API
   */
  'vision.api-version.tooltip-cdn-blocked':
    '쿼리는 API 버전 {{version}}으로 API에 대해 실행되며, API CDN이 아닙니다: {{perspective}} 관점을 지원하지 않기 때문입니다. 옵션에서 변경하려면 선택하세요.',
  /** Tooltip of the API version button while the "Other" input holds an unfinished version */
  'vision.api-version.tooltip-invalid':
    '옵션의 API 버전이 미완성되어, 완료될 때까지 아무것도 가져올 수 없습니다.',
  /** Tooltip of the API version button while a selected variant forces the variants API version */
  'vision.api-version.tooltip-locked':
    '쿼리는 선택된 변형이 필요로 하는 API 버전 {{version}}에 대해 실행됩니다.',
  /** When a tab in the Restore tabs drawer was closed; `date` is the date and time */
  'vision.closed-tabs.closed-at': undefined, // 'Closed {{date}}'
  /** Menu item deleting a tab from the Restore tabs drawer for good */
  'vision.closed-tabs.delete': undefined, // 'Delete permanently'
  /** Empty state of the Restore tabs drawer */
  'vision.closed-tabs.empty': undefined, // 'No closed tabs. Tabs you close are kept here for 30 days.'
  /** Menu item reopening a tab from the Restore tabs drawer */
  'vision.closed-tabs.restore': undefined, // 'Restore tab'
  /** Copy button of a pane header, for a moment after it copied */
  'vision.copied': undefined, // 'Copied'
  /** Label of the document after the change in the Delta panel */
  'vision.delta.after': '이후',
  /** Label of the document before the change in the Delta panel */
  'vision.delta.before': '이전',
  /** What the Delta panel does */
  'vision.delta.description':
    'GROQ 기반 웹훅, 리스너 및 Sanity Functions가 하는 것처럼 델타 모드로 쿼리를 실행합니다: before()와 after()는 변경 전과 후의 문서이며, @는 변경 후의 문서이고, delta::changedAny()는 이들을 비교합니다. 이는 groq-js를 사용하여 브라우저에서 실행됩니다. 빈 쪽은 문서가 없음을 의미합니다: 해당 변경이 문서를 생성하거나 삭제합니다.',
  /** Label of the document ID field in the Delta panel */
  'vision.delta.document-id': '문서 ID',
  /** Shown when there is a query but no documents to compare */
  'vision.delta.empty': '문서의 기록을 불러오거나, 이전과 이후에 문서를 작성하세요.',
  /** Shown when the query fails in delta mode */
  'vision.delta.failed': '쿼리를 델타 모드로 실행할 수 없습니다: {{message}}',
  /** Shown when the After document is not valid JSON */
  'vision.delta.invalid-after': '이후 문서가 유효한 JSON이 아닙니다: {{message}}',
  /** Shown when the Before document is not valid JSON */
  'vision.delta.invalid-before': '이전 문서가 유효한 JSON이 아닙니다: {{message}}',
  /** Button loading the document's revisions from the History API */
  'vision.delta.load': '기록 불러오기',
  /** Shown when the history could not be loaded */
  'vision.delta.load-failed': '기록을 불러올 수 없습니다: {{message}}',
  /** A delta filter that is true for the change */
  'vision.delta.matches': '일치함: 이 필터가 있는 웹훅 또는 함수가 이 변경에 대해 실행됩니다.',
  /** A delta filter that is false for the change */
  'vision.delta.no-match':
    '일치하지 않음: 이 필터가 있는 웹훅 또는 함수가 이 변경에 대해 실행되지 않습니다.',
  /** Shown while the query or its params cannot be sent */
  'vision.delta.no-request': '델타 모드에서 실행하려면 쿼리와 해당 매개변수를 수정하세요.',
  /** Heading of the delta result */
  'vision.delta.result': '결과',
  /** The After choice for a change that deletes the document */
  'vision.delta.revision.none-after': '없음: 변경으로 문서가 삭제됩니다',
  /** The Before choice for a change that creates the document */
  'vision.delta.revision.none-before': '없음: 변경으로 문서가 생성됩니다',
  /** A revision in the Before and After lists */
  'vision.delta.revision.option': '{{time}} · {{revision}}',
  /** Accessible label for the button that closes the sidebar drawer */
  'vision.drawer.close': '패널 닫기',
  /** Button under the query editor that opens the bar changing the query as described */
  'vision.edit.button': undefined, // 'Edit'
  /** Explanation under the edit query field */
  'vision.edit.description': undefined, // 'Sanity Agent Actions change the GROQ as you describe, with the document types, and the Content Lake checks each attempt; every attempt uses one AI credit. It replaces this tab’s query and runs; undo in the editor brings the previous query back.'
  /** Shown when the query could not be changed, above the reason */
  'vision.edit.failed': undefined, // 'The query could not be changed'
  /** Accessible label of the description field in the edit query bar */
  'vision.edit.label': undefined, // 'How should the query change?'
  /** Placeholder of the description field in the edit query bar */
  'vision.edit.placeholder': undefined, // 'Also fetch the author’s name, and only show published posts'
  /** Shown while the first attempt at the changed query is written */
  'vision.edit.progress': undefined, // 'Changing the query…'
  /** Button changing the query */
  'vision.edit.submit': undefined, // 'Edit'
  /** The Copy button in the corner of the query and params editors, for a few seconds after a copy */
  'vision.editor.copied': undefined, // 'Copied'
  /** Button in the corner of the query and params editors that reformats their text */
  'vision.editor.format': undefined, // 'Format'
  /** Explanation at the top of the Explain panel */
  'vision.explain.description':
    "쿼리 플랜은 Content Lake가 쿼리를 실행하는 방식입니다: 읽는 동안 무엇을 읽고, 필터링하고, 정렬하는지, 그리고 이후 단계로 남겨지는 작업이 무엇인지를 보여줍니다. '이것을 설명해줘'를 사용하면 Sanity Agent Actions가 쿼리와 그 플랜을 쉬운 말로 설명해 주며, 이때 AI 크레딧 1개가 사용됩니다.",
  /** Explanation at the top of the Explain panel when the AI explanation is switched off */
  'vision.explain.description-plan': undefined, // 'The query plan is how the Content Lake runs the query: what it reads, filters and sorts while reading, and what is left for later steps.'
  /** Toggle under the explanation showing how the query plan runs the query, step by step */
  'vision.explain.details': undefined, // 'How it runs, in detail'
  /** Shown in the Explain panel while there is no valid query to explain */
  'vision.explain.empty': '설명할 쿼리를 작성하세요.',
  /** Button in the Explain panel asking Agent Actions to explain the query and its plan */
  'vision.explain.explain': '이것을 설명해줘',
  /** Shown when the explanation could not be written */
  'vision.explain.failed': '쿼리를 설명할 수 없습니다: {{message}}',
  /** Button under the explanation's suggestions that has Agent Actions make them to the query */
  'vision.explain.improve': undefined, // 'Improve query'
  /** Explanation under the Improve query button */
  'vision.explain.improve.description': undefined, // 'Sanity Agent Actions make these changes to the GROQ, with the document types, and the Content Lake checks each attempt; every attempt uses one AI credit. It replaces this tab’s query and runs; undo in the editor brings the previous query back.'
  /** Shown when the query could not be improved, above the reason */
  'vision.explain.improve.failed': undefined, // 'The query could not be improved'
  /** Shown while the first attempt at the improved query is written */
  'vision.explain.improve.progress': undefined, // 'Improving the query…'
  /** A count the index computes without reading the documents */
  'vision.explain.insight.aggregate': '문서를 읽지 않고 인덱스에서 개수를 계산했습니다.',
  /** A subquery the plan runs once for all documents */
  'vision.explain.insight.batched-subquery':
    '서브쿼리는 문서마다 한 번씩 실행되는 것이 아니라, 모든 문서에 대해 한 번의 일괄 가져오기로 실행됩니다.',
  /** Part of the filter runs in memory; the expression follows */
  'vision.explain.insight.filter-in-memory':
    '필터의 일부는 읽은 후 메모리에서 실행됩니다: 인덱스를 통과한 모든 문서가 먼저 읽히며, 이는 대용량 데이터셋에서 느려질 수 있습니다. 필터 내의 조인(->)과 함수는 인덱스를 사용할 수 없습니다.',
  /** The in-memory filter when the verdict is that the query cannot be faster */
  'vision.explain.insight.filter-in-memory.cannot-improve': undefined, // 'Part of the filter runs in memory, after the documents are read. That is the work this data takes, and there isn’t a faster way.'
  /** The index sorts and limits while reading */
  'vision.explain.insight.index-sort-limit': '인덱스는 문서를 읽는 동안 정렬하고 제한합니다.',
  /** The plan slices in memory */
  'vision.explain.insight.slice-in-memory':
    '슬라이스는 읽는 동안 제한으로 적용되는 것이 아니라, 읽은 후 메모리에서 처리됩니다.',
  /** The in-memory slice when the verdict is that the query cannot be faster */
  'vision.explain.insight.slice-in-memory.cannot-improve': undefined, // 'The slice is taken in memory, after reading. That is the work this data takes, and there isn’t a faster way.'
  /** The plan sorts in memory */
  'vision.explain.insight.sort-in-memory':
    '정렬은 모든 일치 항목을 읽은 후 메모리에서 이루어집니다. 인덱스가 정렬할 수 있는 속성으로 정렬하세요.',
  /** The in-memory sort when the verdict is that the query cannot be faster */
  'vision.explain.insight.sort-in-memory.cannot-improve': undefined, // 'Sorting happens in memory, after reading every match. That is the work this data takes, and there isn’t a faster way.'
  /** Link under the plan insights to the guide on fast queries */
  'vision.explain.insights.guide': '고성능 GROQ',
  /** Heading of the plan insights in the Explain panel */
  'vision.explain.insights.title': '주목할 점',
  /** Button in the Explain panel fetching the query plan */
  'vision.explain.plan': '쿼리 플랜 보기',
  /** Shown when the query plan could not be fetched */
  'vision.explain.plan-failed': '쿼리 플랜을 가져올 수 없습니다: {{message}}',
  /** Heading of the query plan in the Explain panel */
  'vision.explain.plan-title': '쿼리 플랜',
  /** Heading of the explanation's list of changes that would make the query faster */
  'vision.explain.suggestions.title': undefined, // 'Here are ways you can improve your query'
  /** Verdict of an explanation: the query does slow work, but there is no faster way to get its data */
  'vision.explain.verdict.cannot-improve': undefined, // 'This query takes some work, but there isn’t really a faster way to get this data'
  /** Verdict of an explanation: a change to the query would make it faster */
  'vision.explain.verdict.improvable': undefined, // 'This query can be faster'
  /** Verdict of an explanation: the query runs well as it is */
  'vision.explain.verdict.performant': undefined, // 'This is a good, fast query'
  /** Toast shown after a code snippet was copied */
  'vision.export-query.copied': '스니펫이 클립보드에 복사되었습니다',
  /** Label for the button that copies a code snippet */
  'vision.export-query.copy': '스니펫 복사',
  /** Label for the button that copies every file of a code snippet, each under a comment with its path */
  'vision.export-query.copy-all': undefined, // 'Copy all files'
  /** Accessible label and tooltip of the icon button in a file's header that copies that file */
  'vision.export-query.copy-file': undefined, // 'Copy file'
  /** Explanation at the top of the export query dialog */
  'vision.export-query.description':
    '다음 스니펫 중 하나를 사용하여 스튜디오 외부에서 이 쿼리를 실행하세요.',
  /** Note under the curl snippet when the query is sent as a request body rather than in the URL */
  'vision.export-query.post-body-note':
    '쿼리와 매개변수는 검색 매개변수로 {{size}}자가 됩니다. {{limit}}자부터는 @sanity/client가 이를 URL이 아닌 JSON 본문으로 전송하므로, 스니펫도 동일하게 작동합니다.',
  /** Title of the dialog that exports the query as code snippets */
  'vision.export-query.title': '쿼리 내보내기',
  /** Note under a snippet that reads an API token, because its perspective includes drafts or releases */
  'vision.export-query.token-env-note': undefined, // 'The {{perspective}} perspective returns drafts or release versions, which only an authenticated request can read. Set SANITY_API_TOKEN to a token with read access, on the server only.'
  /** Toast shown after the generated code was copied */
  'vision.export-types.copied': '코드가 클립보드에 복사되었습니다',
  /** Label for the button that copies the generated code */
  'vision.export-types.copy': '코드 복사',
  /** Shown in the types dialog when there is neither a schema evaluation nor a result */
  'vision.export-types.empty': '타입을 도출할 결과가 있도록 먼저 쿼리를 가져오세요.',
  /** Why the workspace schema could not be used for the types; shown under the result fallback note */
  'vision.export-types.schema-unavailable': undefined, // 'The workspace schema could not be used for this query: {{message}}'
  /** Note shown when the types were derived from the fetched result instead of the schema */
  'vision.export-types.source.result':
    '쿼리를 워크스페이스 스키마에 대해 평가할 수 없었기 때문에 가져온 결과로부터 추론되었습니다.',
  /** Note shown when the types were derived from the workspace schema */
  'vision.export-types.source.schema':
    'sanity typegen과 동일한 방식으로 워크스페이스 스키마로부터 추론되었습니다.',
  /** Shown when the schema cannot be evaluated and the shown result belongs to an older query */
  'vision.export-types.stale-result':
    '표시된 결과는 다른 쿼리나 매개변수로 가져온 것입니다. 타입을 도출할 결과가 있도록 먼저 현재 쿼리를 가져오세요.',
  /** Title of the dialog exporting TypeScript types for the result */
  'vision.export-types.title-typescript': 'TypeScript 내보내기',
  /** Title of the dialog exporting a Zod schema for the result */
  'vision.export-types.title-zod': 'Zod 내보내기',
  /** Button of a library function the query does not declare, which declares it at the top */
  'vision.functions.add': '쿼리에 추가',
  /** Shown on a library function the query declares the same way */
  'vision.functions.declared': '이 쿼리에서',
  /** Lint action on a call of a library function the query does not declare */
  'vision.functions.editor.add-from-library': '선언하기',
  /** Note in a function's hover documentation: the API version it needs */
  'vision.functions.editor.api-version': 'API 버전 {{version}} 이상이 필요합니다',
  /** Detail of a completion for a custom function the query declares */
  'vision.functions.editor.completion-declared': '이 쿼리에서',
  /** Detail of a completion for a library function, which declares it too */
  'vision.functions.editor.completion-library': '라이브러리에서',
  /** Note in the hover documentation of a custom function the query declares */
  'vision.functions.editor.declared-on': '사용자 지정 함수, {{line}}번째 줄에서 선언됨',
  /** Note in the hover documentation of the functions that only work in delta mode */
  'vision.functions.editor.delta-only':
    '델타 모드에서만 작동하며, 웹훅과 Sanity Functions가 필터를 실행하는 방식입니다',
  /** Button over a selected projection in the query editor, turning it into a custom function */
  'vision.functions.editor.extract': '함수로 추출',
  /** Note in the hover documentation of a library function the query does not declare */
  'vision.functions.editor.in-library': '함수 라이브러리에 있으며, 이 쿼리에서는 선언되지 않음',
  /** Link at the end of a built-in function's hover documentation */
  'vision.functions.editor.reference': 'GROQ 함수 참조',
  /** Explanation under the library heading in the Functions panel */
  'vision.functions.library.description':
    '프로젝트의 모든 데이터셋을 위해 이 브라우저에 보관됩니다. 자동완성 시 이 함수들을 제안하며, 린트는 쿼리가 호출하는 함수를 선언하도록 제안합니다.',
  /** Shown in the Functions panel while the library is empty */
  'vision.functions.library.empty': '쿼리가 선언한 함수를 저장하여 다른 쿼리에서 사용하세요.',
  /** Heading of the functions library in the Functions panel */
  'vision.functions.library.title': '라이브러리',
  /** Shown in the Functions panel while the query declares no custom functions */
  'vision.functions.query.empty':
    '쿼리 상단에 사용자 지정 함수를 선언하거나, author->{name}과 같은 프로젝션 안에 커서를 놓고 에디터 위의 추출 버튼({{shortcut}})을 누르세요.',
  /** Heading of the functions the query declares in the Functions panel */
  'vision.functions.query.title': '이 쿼리에서',
  /** Removes a function from the library */
  'vision.functions.remove': '라이브러리에서 제거',
  /** Button of a library function the query declares differently, which puts the library's version in */
  'vision.functions.replace': '쿼리에서 교체',
  /** Accessible name of a declared function in the Functions panel, which selects it in the editor */
  'vision.functions.reveal': '에디터에서 {{name}} 표시',
  /** Button of a function the query declares that is not in the library yet */
  'vision.functions.save': '라이브러리에 저장',
  /** Shown on a function the query declares the way the library has it */
  'vision.functions.saved': '저장됨',
  /** Button of a function the query declares differently from the library's version */
  'vision.functions.update': '라이브러리 업데이트',
  /** Button over the query editor that opens the bar writing a query from a description */
  'vision.generate.button': '쿼리 생성',
  /** Closes the generate query bar */
  'vision.generate.close': '닫기',
  /** Explanation under the generate query field */
  'vision.generate.description':
    'Sanity Agent Actions가 설명과 문서 유형을 바탕으로 GROQ를 작성하며, Content Lake가 각 시도를 검사합니다. 시도할 때마다 AI 크레딧 1개가 사용됩니다. 이 탭의 쿼리를 대체하고 실행하며, 에디터에서 실행 취소하면 이전 쿼리로 돌아갑니다.',
  /** Shown when no query could be generated, above the reason */
  'vision.generate.failed': '쿼리를 생성할 수 없습니다',
  /** Accessible label of the description field in the generate query bar */
  'vision.generate.label': '쿼리가 무엇을 가져와야 하나요?',
  /** Opens the last rejected attempt, without running it, to fix it by hand */
  'vision.generate.open-anyway': '마지막 시도 열기',
  /** Placeholder of the description field in the generate query bar */
  'vision.generate.placeholder': '성과 이름순으로 정렬된 가장 최근 저자 10명',
  /** Shown while the first attempt at a query is written */
  'vision.generate.progress': '쿼리 작성 중…',
  /** Shown while a rejected attempt is retried */
  'vision.generate.progress-retry': '쿼리 수정 중 (시도 {{attempt}}/{{max}})…',
  /** Button generating the query */
  'vision.generate.submit': '생성',
  /** Link at the bottom of a help popover, to the docs page about what it explains */
  'vision.help.read-docs': undefined, // 'Read docs'
  /** Heading of the explanation summary an AI improvement of the query followed, in the history */
  'vision.history.ai.explanation': undefined, // 'Explanation'
  /** In a history entry, what the AI was asked when it fitted the query to the document list */
  'vision.history.ai.fit-document-list': undefined, // 'Asked to change the query so the Documents view can list its result'
  /** Heading of the lint findings Fix with AI was asked to fix, in the history */
  'vision.history.ai.lint-findings': undefined, // 'Lint findings'
  /** Where a lint finding Fix with AI was asked to fix is, in the history */
  'vision.history.ai.lint-location': undefined, // 'Line {{line}}, column {{column}}'
  /** Heading of the description the user wrote for Generate query or Edit with AI, in the history */
  'vision.history.ai.prompt': undefined, // 'Prompt'
  /** Heading of the explanation's suggestions an AI improvement made, in the history */
  'vision.history.ai.suggestions': undefined, // 'Suggestions'
  /** Badge on a history entry the API CDN answered */
  'vision.history.cdn': 'API CDN',
  /** Badge on a history entry the API CDN answered from its cache */
  'vision.history.cdn-cache-hit': 'CDN 캐시 적중',
  /** A history entry whose result differs from the previous result, which is no longer kept */
  'vision.history.changed': '변경됨',
  /**
   * Toggle on a history entry that shows how its request and result differ from the previous
   * successful fetch
   */
  'vision.history.changes': '변경 사항',
  /** Shown instead of the changes when they could not be loaded or rendered */
  'vision.history.changes-failed': '변경 사항을 표시할 수 없습니다.',
  /** Button retrying to show the changes of a history entry */
  'vision.history.changes-retry': '재시도',
  /** Above the changes of a history entry: the fetch they are compared with */
  'vision.history.compared-with': '{{time}}에 가져온 데이터와 비교함',
  /**
   * Label of the diff of the GROQ query in the changes of a history entry an AI action wrote: the
   * query the action started from, and the one it wrote
   */
  'vision.history.diff.ai-query': undefined, // 'Query before and after AI'
  /** Label of the diff of the GROQ params in a history entry's changes */
  'vision.history.diff.params': '매개변수',
  /** Label of the diff of the GROQ query in a history entry's changes */
  'vision.history.diff.query': '쿼리',
  /** Instead of the query diff, when the two queries only differ in whitespace and line breaks */
  'vision.history.diff.query-formatting-only': '서식만 변경되었습니다',
  /** Label of the diff of the query result in a history entry's changes */
  'vision.history.diff.result': '결과',
  /**
   * Label of the diff of the request URL in a history entry's changes: the API host, version and
   * dataset, and options such as the perspective
   */
  'vision.history.diff.url': '요청 URL',
  /** Empty state of the history panel */
  'vision.history.empty': '아직 가져온 항목이 없습니다',
  /** Status label for a failed fetch in the history */
  'vision.history.failed': '실패',
  /** Button putting the hidden fields back into the diff out of a history entry's changes */
  'vision.history.hide-hidden': '숨기기',
  /** Next to a history entry's changes: the fields the diff leaves out */
  'vision.history.hiding': '{{fields}} 숨김',
  /** A history entry whose result only differs from the previous one in hidden fields */
  'vision.history.only-hidden-changed': '숨겨진 필드만 변경되었습니다',
  /** History reason: Edit with AI changed the tab's query as the user described, and ran it */
  'vision.history.reason.ai.edit': undefined, // 'Edited with AI'
  /** History reason: AI rewrote the query so its result lists documents, and ran it */
  'vision.history.reason.ai.fit-document-list': undefined, // 'Updated for the document list with AI'
  /** History reason: Fix with AI in the Lint panel fixed the query's lint findings, and ran it */
  'vision.history.reason.ai.fix-lint': undefined, // 'Lint issues fixed with AI'
  /** History reason: Generate query wrote a query from the user's description, and ran it */
  'vision.history.reason.ai.generate': undefined, // 'Generated with AI'
  /** History reason: Improve query made the explanation's suggestions to the query, and ran it */
  'vision.history.reason.ai.improve': undefined, // 'Improved with AI from the explanation'
  /** History reason: a tab opened with a generated query fetched it */
  'vision.history.reason.generated': '생성된 쿼리',
  /** History reason: a link to the tool named a query URL, which opened in a tab and ran */
  'vision.history.reason.link': '열린 링크',
  /** History reason: a live event matched the query's sync tags */
  'vision.history.reason.live': '실시간 업데이트',
  /** History reason: the live connection asked every client to refetch */
  'vision.history.reason.live-restart': '실시간 연결 재시작됨',
  /** History reason: a saved query was loaded into a tab that refetches automatically */
  'vision.history.reason.load': '쿼리 로드됨',
  /** History reason: the fetch button was pressed */
  'vision.history.reason.manual': '가져오기 버튼',
  /** History reason: dataset, API version or perspective changed while refetching automatically */
  'vision.history.reason.options': '옵션 변경됨',
  /** History reason: a query URL was pasted into the tab, which runs it */
  'vision.history.reason.paste': '붙여넣은 URL',
  /** History reason: a tab that refetches automatically was opened again, or the studio reloaded */
  'vision.history.reason.resume': '자동 다시 가져오기 재개됨',
  /** History reason: the keyboard shortcut was used */
  'vision.history.reason.shortcut': '키보드 단축키',
  /** A history entry whose result is the same as the previous result, for a changed request */
  'vision.history.same-result': '동일한 결과',
  /** Button showing the hidden fields in a history entry's changes */
  'vision.history.show-hidden': '표시하기',
  /** Next to a history entry's changes while the hidden fields are shown */
  'vision.history.showing-hidden': '{{fields}} 표시 중, 기본적으로 숨겨짐',
  /** A history entry whose result, or the previous one, is too large to compare */
  'vision.history.too-large': '비교하기에 너무 큼',
  /** A history entry whose result is the same as the previous result */
  'vision.history.unchanged': '변경 사항 없음',
  /** Shown in the Lint panel while the query has no lint findings */
  'vision.lint.empty':
    '린트 결과 없음. GROQ 린터가 쿼리에서 발견한 문제가 입력하는 동안 여기에 표시됩니다. 항목을 선택하면 에디터에서 해당 위치가 선택됩니다.',
  /** Button in the Lint panel that fixes the listed problems with Agent Actions */
  'vision.lint.fix': undefined, // 'Fix with AI'
  /** Shown when the lint problems could not be fixed, above the reason */
  'vision.lint.fix.failed': undefined, // 'The problems could not be fixed'
  /** Opens the last rejected fix, without running it, to finish by hand */
  'vision.lint.fix.open-anyway': undefined, // 'Open the last attempt'
  /** Shown while the fixed query is written */
  'vision.lint.fix.progress': undefined, // 'Fixing the query…'
  /** Button in the Lint panel when every listed problem has a suggestion, which it writes in place without Agent Actions */
  'vision.lint.fix.suggestions': undefined, // 'Apply suggestions'
  /** Where a lint finding sits in the query, shown under its message */
  'vision.lint.position': '{{line}}번째 줄, {{column}}번째 열',
  /** Where a lint finding caused by a param's value is: the param, and the item in it (`type`, `types[1]`) */
  'vision.lint.position-param': undefined, // 'Params · {{param}}'
  /** Severity badge of a lint finding */
  'vision.lint.severity.error': '오류',
  /** Severity badge of a lint finding */
  'vision.lint.severity.hint': '힌트',
  /** Severity badge of a lint finding */
  'vision.lint.severity.info': '정보',
  /** Severity badge of a lint finding */
  'vision.lint.severity.warning': '경고',
  /** Lint action writing the type, field or operator a schema finding suggests */
  'vision.lint.use-suggestion': '{{suggestion}} 사용',
  /** Button in the request column's action bar that refetches automatically */
  'vision.live.button': '실시간 가져오기',
  /** Tooltip of the Live button while automatic refetching is off */
  'vision.live.button.start': '가져온 후, 결과의 문서가 변경될 때마다 다시 가져옵니다',
  /** Tooltip of the Stop live button, while the tab refetches automatically */
  'vision.live.button.stop':
    '결과의 문서가 변경될 때 가져오기를 중지합니다. now()처럼 문서 변경과 관계없는 결과는 여전히 요청 시 가져옵니다',
  /** Error shown when the live connection breaks */
  'vision.live.error': '실시간 업데이트 연결 끊김: {{message}}',
  /** The Live fetch button while the tab refetches automatically, stopping it */
  'vision.live.stop': '실시간 중지',
  /** Button in the Mutate panel adding a mutation to the list */
  'vision.mutate.add': '뮤테이션 추가',
  /** Adds a mutation creating a document, with the type of the result's first document */
  'vision.mutate.add.create': '문서 생성',
  /** Adds a mutation deleting a document, its ID to fill in */
  'vision.mutate.add.delete': '문서 삭제',
  /** Adds a mutation deleting the documents of the shown result */
  'vision.mutate.add.delete-result': '결과에 있는 문서 삭제',
  /** Adds a mutation patching a document, its ID to fill in */
  'vision.mutate.add.patch': '문서 패치',
  /** Adds a mutation patching the documents of the shown result */
  'vision.mutate.add.patch-result': '결과에 표시된 문서에 패치 적용',
  /** Button applying the mutations a dry run showed */
  'vision.mutate.apply': '{{dataset}}에 적용',
  /** Heading of the error shown when applying the mutations failed */
  'vision.mutate.apply-failed': '뮤테이션이 적용되지 않았습니다',
  /** Next to Apply while the mutations as they are have had no dry run */
  'vision.mutate.apply-needs-preview':
    '적용은 드라이 런에서 표시된 내용을 전송합니다: 먼저 실행해 주세요.',
  /** Option giving array items without a _key one */
  'vision.mutate.auto-keys': '_key가 없는 배열 항목에 _key 추가',
  /** Under the option giving array items a _key */
  'vision.mutate.auto-keys.description':
    '스튜디오에서 배열 항목을 편집하려면 모든 항목에 _key가 있어야 합니다.',
  /** Button showing a document's changes in the dry run */
  'vision.mutate.changes': '변경 사항',
  /** Shown instead of a document's changes when they could not be loaded or rendered */
  'vision.mutate.changes-failed': '변경 사항을 표시할 수 없습니다.',
  /** Button retrying to show a document's changes */
  'vision.mutate.changes-retry': '다시 시도',
  /** What the Mutate panel does */
  'vision.mutate.description':
    '뮤테이션 API가 받는 형식대로 목록으로 뮤테이션을 작성하세요: create, createOrReplace, createIfNotExists, delete, patch를 ID 또는 GROQ 쿼리로 지정합니다. 드라이 런은 아무것도 변경하지 않고 각 문서에 대해 수행될 작업을 보여줍니다. 적용하면 해당 계정으로 하나의 트랜잭션에서 데이터셋에 기록됩니다.',
  /** What the API says went wrong with one of the mutations */
  'vision.mutate.failure-item': '뮤테이션 {{index}}: {{message}}',
  /** Tooltip and accessible label of the button opening the generate mutations field */
  'vision.mutate.generate.button': '뮤테이션 생성',
  /** Explanation under the generate mutations field */
  'vision.mutate.generate.description':
    'Sanity Agent Actions가 설명, 결과에 포함된 문서와 그 유형을 바탕으로 뮤테이션을 작성하고, 드라이 런이 각 시도를 확인합니다. 각 시도마다 AI 크레딧 1개가 사용됩니다. 이들은 여기의 뮤테이션을 대체하며, 실행 취소하면 다시 되돌릴 수 있습니다. 적용하기 전까지는 아무것도 기록되지 않습니다.',
  /** Shown when no mutations could be generated, above the reason */
  'vision.mutate.generate.failed': '뮤테이션을 생성할 수 없습니다',
  /** Accessible label of the description field in the generate mutations bar */
  'vision.mutate.generate.label': '뮤테이션이 무엇을 해야 하나요?',
  /** Placeholder of the description field in the generate mutations bar */
  'vision.mutate.generate.placeholder': '결과에 있는 문서의 제목을 foobar로 변경',
  /** Shown while the first attempt at the mutations is written */
  'vision.mutate.generate.progress': '뮤테이션 작성 중…',
  /** Shown while an attempt the dry run turned down is retried */
  'vision.mutate.generate.progress-retry': '뮤테이션 수정 중 (시도 {{attempt}}/{{max}})…',
  /** Under the dry run: the fields the diffs leave out */
  'vision.mutate.hiding': '변경 사항은 기록(History)과 마찬가지로 {{fields}}를 제외합니다.',
  /** Shown when the mutations are not valid JSON */
  'vision.mutate.invalid-json': '뮤테이션이 올바른 JSON이 아닙니다: {{message}}',
  /** Shown when a mutation does not name exactly one thing to do */
  'vision.mutate.invalid-mutation':
    '뮤테이션 {{index}}은(는) create, createOrReplace, createIfNotExists, delete, patch 중 정확히 하나만 지정해야 합니다.',
  /** Label of the mutations editor */
  'vision.mutate.mutations': '뮤테이션',
  /** The dry run touched no documents */
  'vision.mutate.no-documents': '뮤테이션이 어떤 문서에도 영향을 주지 않습니다.',
  /** Shown when the JSON is not a list of mutations */
  'vision.mutate.not-a-list':
    '뮤테이션 목록, 단일 뮤테이션, 또는 뮤테이션 목록이 포함된 요청 본문을 작성하세요.',
  /** A document the mutations create */
  'vision.mutate.operation.create': '생성',
  /** A document the mutations delete */
  'vision.mutate.operation.delete': '삭제',
  /** A document the mutations touch without changing its content */
  'vision.mutate.operation.none': '변경 없음',
  /** A document the mutations change */
  'vision.mutate.operation.update': '업데이트',
  /** Button running the mutations as a dry run */
  'vision.mutate.preview': '드라이 런',
  /** Heading of the error shown when the dry run failed */
  'vision.mutate.preview-failed': '드라이 런이 실패했습니다',
  /** Heading of the dry run's outcome */
  'vision.mutate.preview-heading': '드라이 런',
  /** Shown over a dry run made for other mutations, another dataset or other options */
  'vision.mutate.stale':
    '이 드라이 런 이후 뮤테이션, 데이터셋 또는 옵션이 변경되었습니다. 이를 적용하려면 다시 실행하세요.',
  /** How many documents the dry run changes and leaves as they are */
  'vision.mutate.summary': '변경됨: {{changed}} · 변경되지 않음: {{unchanged}}',
  /** In the Response panel: whether a cache answered the query */
  'vision.network.cache': '캐시',
  /** The API CDN answered from its cache */
  'vision.network.cache.hit': '적중',
  /** Under the details of a CDN cache hit */
  'vision.network.cache.hit-explained':
    'CDN이 사용자와 가까운 위치에 캐시해 둔 응답으로 답했습니다. 쿼리는 API까지 도달하지 않았습니다.',
  /** The API CDN answered with a response this session had not seen */
  'vision.network.cache.miss': '이 세션에서 확인한 바로는 캐시 미스입니다',
  /** The API answered, which caches nothing */
  'vision.network.cache.none': '없음, API는 모든 요청에 최신 콘텐츠로 응답합니다',
  /** In the Response panel: the endpoint that answered */
  'vision.network.endpoint': '응답한 주체',
  /** The live API answered */
  'vision.network.endpoint.api': 'API',
  /** The API CDN answered */
  'vision.network.endpoint.cdn': 'API CDN',
  /** In the Response panel: the HTTP method the query was sent with */
  'vision.network.method': '메서드',
  /** The query and its params went in the URL */
  'vision.network.method.get': 'GET, 쿼리와 매개변수가 URL에 포함됨',
  /** The query and its params went in the request body */
  'vision.network.method.post': 'POST, 쿼리와 매개변수가 JSON 본문으로 전송됨',
  /** Under the method of a POST request: why the query was not sent in the URL */
  'vision.network.method.post-explained':
    '쿼리와 매개변수가 검색 매개변수로 {{size}}자에 달합니다. {{limit}}자부터는 API가 URL 길이를 제한하기 때문에 @sanity/client가 이를 JSON 본문으로 전송합니다. 옵션은 URL에 그대로 유지됩니다.',
  /** In the Response panel: the region the query ran in */
  'vision.network.region': '쿼리가 실행된 지역',
  /** The response did not say where the query ran */
  'vision.network.region.unknown': '보고되지 않음',
  /** In the Response panel: the round trip and the time on the server */
  'vision.network.timing': '시간',
  /** In the Response panel: the trace of the request, for Sanity support */
  'vision.network.trace': '추적 ID',
  /** Tooltip next to the endpoint in the Response panel while queries go to the API */
  'vision.network.use-cdn-hint': '옵션에서 API CDN 사용을 켜면 쿼리가 CDN을 통해 전송됩니다.',
  /** Names the info button that shows how to send queries through the API CDN */
  'vision.network.use-cdn-hint.label': undefined, // 'About the API CDN'
  /** Label of the browser's marker on the Response panel's globe, placed from its time zone */
  'vision.network.you': '사용자',
  /** Heading of the API version list's dated versions, below its Today option */
  'vision.options.api-version.dated': undefined, // 'Dated versions'
  /** Under vX in the API version list */
  'vision.options.api-version.experimental': undefined, // 'Experimental'
  /** Under v1 in the API version list */
  'vision.options.api-version.legacy': undefined, // 'Legacy, not recommended'
  /** Under the first option of the API version list, which is today's date */
  'vision.options.api-version.today': undefined, // 'Today'
  /** Under the API version content variants need, in the API version list */
  'vision.options.api-version.variants': undefined, // 'Required for variants'
  /** The first and default option of the dataset, perspective and variant menus, which follows the workspace and navbar */
  'vision.options.auto': undefined, // 'Auto'
  /** What a picker's button shows while Auto is selected; the name is what Auto resolves to */
  'vision.options.auto.button': undefined, // 'Auto ({{name}})'
  /** Label of the Options field that holds the API CDN switch */
  'vision.options.caching-label': undefined, // 'Caching'
  /** Under the dataset menu's Auto option: the workspace's dataset, which it follows */
  'vision.options.dataset.auto.subtitle': undefined, // 'Workspace dataset: {{dataset}}'
  /** Shown in the dataset menu when the search matches no dataset */
  'vision.options.dataset.no-matches': undefined, // 'No datasets match'
  /** Heading of the dataset menu's datasets no workspace of this project uses */
  'vision.options.dataset.other-datasets': undefined, // 'Other datasets'
  /** Placeholder of the search field at the top of the dataset menu */
  'vision.options.dataset.search-placeholder': undefined, // 'Search datasets'
  /** Heading of the dataset menu's datasets the other workspaces of this project use */
  'vision.options.dataset.workspace-datasets': undefined, // 'Workspace datasets'
  /** Label for the "Include content source map" switch */
  'vision.options.include-source-map': '콘텐츠 소스 맵 포함',
  /** Description for the "Include content source map" switch, in its info tooltip */
  'vision.options.include-source-map.description':
    '응답에 resultSourceMap을 추가하며, 콘텐츠 소스 맵 탭에 표시됩니다.',
  /** Under the perspective menu's Auto option; the name is the navbar's perspective */
  'vision.options.perspective.auto.subtitle': undefined, // 'Follows the studio: {{name}}'
  /** Under the perspective menu's API default option while the API version does not parse */
  'vision.options.perspective.default.subtitle': undefined, // 'Whatever the API version defaults to'
  /**
   * Under the perspective menu's API default option: the perspective the API applies to a query
   * without one, for the selected API version
   */
  'vision.options.perspective.default.subtitle-for-version': undefined, // 'Defaults to {{perspective}} on API version {{apiVersion}}'
  /** Names the help button beside the perspective menu, which explains perspectives */
  'vision.options.perspective.help': undefined, // 'About perspectives'
  /** Heading of the perspective menu's group of perspectives only Vision offers */
  'vision.options.perspective.more': undefined, // 'More perspectives'
  /** Shown in the perspective menu when the search matches no perspective */
  'vision.options.perspective.no-matches': undefined, // 'No perspectives match'
  /** Under the perspective menu's raw option */
  'vision.options.perspective.raw.subtitle': undefined, // 'Every document as stored, drafts and versions included'
  /** Placeholder of the search field at the top of the perspective menu */
  'vision.options.perspective.search-placeholder': undefined, // 'Search perspectives'
  /** Label of the switch that sends queries to the API CDN */
  'vision.options.use-cdn': 'API CDN 사용',
  /** Note in the API CDN switch's info tooltip while the studio signs in with a cookie */
  'vision.options.use-cdn.anonymous':
    '이 스튜디오는 쿠키로 로그인하지만, API CDN은 이를 전혀 받지 않습니다: 익명 방문자에게 응답하는 방식으로, 공개 데이터셋이 보여주는 내용을 반환합니다.',
  /**
   * Why the API CDN is asked for but not used: the perspective is the one the perspective
   * select shows, such as "Global (drafts)"
   */
  'vision.options.use-cdn.blocked':
    'API CDN은 초안이나 릴리스를 제공하지 않으므로, {{perspective}} 관점의 쿼리는 API로 전송됩니다. 게시됨 또는 원본의 경우 CDN을 사용합니다.',
  /** Heading of the notice shown while the perspective keeps queries off the API CDN */
  'vision.options.use-cdn.blocked.title': '쿼리가 CDN이 아닌 API로 전송됩니다',
  /** Description of the API CDN switch, in its info tooltip */
  'vision.options.use-cdn.description':
    '@sanity/client의 useCdn: true와 같이, 게시됨 및 원본 관점으로 쿼리를 API CDN에 전송합니다: 초안과 릴리스는 항상 API로 전송됩니다. 응답은 최대 1분 동안 캐시되며, 네트워크 패널에서 캐시에서 가져온 응답을 확인할 수 있습니다.',
  /** The short line under the API CDN switch; the rest is in its tooltip */
  'vision.options.use-cdn.summary': undefined, // 'Cached responses, for published and raw'
  /** Button in the API CDN notice switching the tab to the published perspective */
  'vision.options.use-cdn.use-published': '게시됨 관점 사용',
  /** Label of the variant field */
  'vision.options.variant-label': '변형',
  /** Under the variant menu's Auto option; the name is the navbar's variant */
  'vision.options.variant.auto.subtitle': undefined, // 'Follows the studio: {{name}}'
  /** Under the variant menu's Auto option while the navbar has no variant selected */
  'vision.options.variant.auto.subtitle-none': undefined, // 'Follows the studio, which has none selected'
  /** Variant option sending no variant */
  'vision.options.variant.none': '없음',
  /** Under the variant menu's None option */
  'vision.options.variant.none.subtitle': undefined, // 'Queries without a variant'
  /**
   * Accessible name of the chip in the request column's action bar while the tab queries another
   * dataset than the workspace; the chip shows a database icon and the dataset name
   */
  'vision.overrides.dataset.button': undefined, // 'Dataset {{dataset}}'
  /** Tooltip of the dataset override chip */
  'vision.overrides.dataset.tooltip': undefined, // 'Dataset {{dataset}} differs from the workspace dataset {{workspaceDataset}}. Select to change it in Options.'
  /**
   * Accessible name of the chip in the request column's action bar while the tab's perspective
   * differs from the navbar's; the chip shows the perspective menu's icon and the perspective name
   */
  'vision.overrides.perspective.button': undefined, // 'Perspective {{perspective}}'
  /** Tooltip of the perspective override chip; both names as the perspective select shows them */
  'vision.overrides.perspective.tooltip': undefined, // 'Perspective {{perspective}} differs from the global perspective {{globalPerspective}}. Select to change it in Options.'
  /** Chip in the request column's action bar while the tab sends no variant but the navbar has one */
  'vision.overrides.variant.button': undefined, // 'No variant'
  /** Tooltip of the variant override chip */
  'vision.overrides.variant.tooltip': undefined, // 'Queries send no variant, which differs from the global variant {{variant}}. Select to change it in Options.'
  /** Accessible label for collapsing a bottom panel */
  'vision.panel.collapse': '패널 접기',
  /** Label of the Delta tab in the response panel, which tests the query in delta mode */
  'vision.panel.delta': '델타',
  /** Accessible label for expanding a bottom panel */
  'vision.panel.expand': '패널 펼치기',
  /** Label of the "Explain" tab in the response panel: the query plan and an explanation */
  'vision.panel.explain': '설명',
  /** Label of the Functions tab in the request panel */
  'vision.panel.functions': '함수',
  /** Label of the "History" tab in the response panel */
  'vision.panel.history': '기록',
  /** Label of the "Lint" tab in the request panel, listing the query's lint findings */
  'vision.panel.lint': '린트',
  /** Label of the Mutate tab in the response panel, which runs and applies mutations */
  'vision.panel.mutate': '뮤테이션',
  /** Label of the "Options" panel in the request column */
  'vision.panel.options': '옵션',
  /** Label of the "Response" tab in the response panel */
  'vision.panel.response': '응답',
  /** Label of the "Content Source Map" tab in the response panel */
  'vision.panel.source-map': '콘텐츠 소스 맵',
  /** Button adding an item to a list param in the params form */
  'vision.params-form.add-item': '항목 추가',
  /** Placeholder of a params form field that takes any JSON value */
  'vision.params-form.any-placeholder': '모든 JSON 값; 그 외 텍스트는 문자열로 전송됩니다',
  /** Accessible label of the button setting a param the query treats as optional to null */
  'vision.params-form.clear': undefined, // 'Set ${{name}} to null'
  /** Accessible label of the info icon showing a params form field's type and usages */
  'vision.params-form.details': undefined, // 'About ${{name}}'
  /** Shown in the params form when the query uses no params */
  'vision.params-form.empty':
    '쿼리에서 파라미터를 사용하지 않습니다. 쿼리에 있는 각 $name마다 여기에 필드가 생성됩니다.',
  /** Shown in the params form while the params JSON cannot be parsed */
  'vision.params-form.invalid-json':
    '파라미터가 유효한 JSON이 아닙니다. JSON 보기에서 수정하면 여기에서 편집할 수 있습니다.',
  /** A boolean param's value is not true or false; it is sent anyway */
  'vision.params-form.invalid.boolean': 'true 또는 false가 아님; {{value}}(으)로 전송됩니다',
  /** A document type param's value is not a document type of the workspace; it is sent anyway */
  'vision.params-form.invalid.document-type':
    '이 워크스페이스의 문서 유형이 아닙니다. 그래도 전송됩니다',
  /** A whole number param (a slice bound, a count, a field of whole numbers) holds a fraction */
  'vision.params-form.invalid.integer': '정수가 아닙니다. 슬라이스에는 정수가 필요합니다',
  /** A list param's value is not a list; it is sent anyway */
  'vision.params-form.invalid.list': '목록이 아님; {{value}}(으)로 전송됩니다',
  /** A number param's value is above the largest value the query or the schema takes */
  'vision.params-form.invalid.max': undefined, // 'More than {{max}}; sent anyway'
  /** A number param's value is below the smallest value the query or the schema takes */
  'vision.params-form.invalid.min': undefined, // 'Less than {{min}}; sent anyway'
  /** A number param's value is not a number; it is sent anyway */
  'vision.params-form.invalid.number': '숫자가 아님; 텍스트로 전송됩니다',
  /** A param's value is not one of the values the schema allows; it is sent anyway */
  'vision.params-form.invalid.option': '알려진 값 중 하나가 아닙니다. 그래도 전송됩니다',
  /** A text param's value is not text; it is sent anyway */
  'vision.params-form.invalid.string': '텍스트가 아님; {{value}}(으)로 전송됩니다',
  /** Accessible label of an item input of a list param in the params form */
  'vision.params-form.item-label': '${{name}}, 항목 {{index}}',
  /** Placeholder of an item input of a list param in the params form */
  'vision.params-form.item-placeholder': '항목',
  /** Shown in the params form when the workspace schema could not be read */
  'vision.params-form.no-schema':
    '유형은 쿼리에서만 가져옵니다: 워크스페이스 스키마를 읽을 수 없습니다.',
  /** Placeholder of a params form field without a value, and the state of an unset boolean */
  'vision.params-form.not-set': '설정되지 않음',
  /** Placeholder of a params form field whose param is null; typing sends text instead */
  'vision.params-form.null': undefined, // 'null'
  /** Accessible label of the preview of an object param, which opens a dialog to edit its keys */
  'vision.params-form.object.edit': undefined, // 'Edit {{name}}'
  /** In the dialog of an object param whose keys are neither read by the query nor set */
  'vision.params-form.object.empty': undefined, // 'The query reads no keys of this param. Use the params JSON to add some.'
  /** Button removing a param the query does not use from the params */
  'vision.params-form.remove': '제거',
  /** Button removing every param the query does not use from the params */
  'vision.params-form.remove-all': undefined, // 'Remove all'
  /** Accessible label of the button removing an item from a list param */
  'vision.params-form.remove-item': '항목 제거',
  /** Tooltip of the alert icon of a params form field whose param has no value */
  'vision.params-form.required': undefined, // 'The query fails until this param has a value'
  /** Shown in the params form when the query does not parse */
  'vision.params-form.syntax-error': '쿼리가 파싱되지 않아 매개변수가 유형 없이 나열됩니다.',
  /** In the details tooltip of a params form field: the type of value the query expects */
  'vision.params-form.type-detail': undefined, // 'type: {{type}}'
  /** Type hint of a params form field: any JSON value */
  'vision.params-form.type.any': '모든 JSON 값',
  /** Type hint of a params form field: true or false */
  'vision.params-form.type.boolean': 'true 또는 false',
  /** Type hint of a params form field: an ISO 8601 date and time */
  'vision.params-form.type.datetime': '날짜 및 시간(ISO 8601)',
  /** Type hint of a params form field: a document ID */
  'vision.params-form.type.document-id': '문서 ID',
  /** Type hint of a params form field: one of the workspace's document types */
  'vision.params-form.type.document-type': '문서 유형',
  /** Type hint of a params form field: a whole number */
  'vision.params-form.type.integer': '정수',
  /** Type hint of a params form field: a list of values */
  'vision.params-form.type.list': '목록, 각 항목은 {{type}}',
  /** Type hint of a params form field: a number with a largest value */
  'vision.params-form.type.max': undefined, // '{{type}}, at most {{max}}'
  /** Type hint of a params form field: a number with a smallest value */
  'vision.params-form.type.min': undefined, // '{{type}}, at least {{min}}'
  /** Type hint of a params form field: a number */
  'vision.params-form.type.number': '숫자',
  /** Type hint of a params form field: an object whose keys the query reads */
  'vision.params-form.type.object': undefined, // 'object'
  /** Type hint of a params form field: a number between a smallest and a largest value */
  'vision.params-form.type.range': undefined, // '{{type}}, from {{min}} to {{max}}'
  /** Type hint of a params form field: text */
  'vision.params-form.type.string': '텍스트',
  /** Accessible label of the info icon by the unused params heading, about where types come from */
  'vision.params-form.types-details': undefined, // 'About the param types'
  /** Heading of the params the query does not use, listed in the params form */
  'vision.params-form.unused': '쿼리에서 사용되지 않음',
  /** Before the expressions that use a param, in the params form */
  'vision.params-form.used-in': '다음에서 사용됨',
  /** Accessible label of the `…` menu next to the params view tabs */
  'vision.params.actions': undefined, // 'Params actions'
  /** Accessible label of the button next to the params view tabs that copies the params */
  'vision.params.copy': undefined, // 'Copy params'
  /** Menu item in the params `…` menu exporting TypeScript types for the params */
  'vision.params.export-typescript': undefined, // 'Export TypeScript…'
  /** Tooltip of the params export menu items when the query uses no params */
  'vision.params.export-unavailable': undefined, // 'The query uses no params to export types for'
  /** Menu item in the params `…` menu exporting a Zod schema for the params */
  'vision.params.export-zod': undefined, // 'Export Zod…'
  /** Note at the top of the dialog exporting types for the params */
  'vision.params.export.source': undefined, // 'Inferred from how the query uses each param, against the workspace schema, the same way the params form types them.'
  /** Shown in the params export dialog when the workspace schema could not be read */
  'vision.params.export.source-no-schema': undefined, // 'Inferred from how the query uses each param. The workspace schema could not be read, so params compared with fields are typed only as far as the query tells.'
  /** Caution in the params export dialog when the query does not parse */
  'vision.params.export.syntax-error': undefined, // 'The query does not parse, so its params are typed as unknown until it does.'
  /** Title of the dialog exporting TypeScript types for the params */
  'vision.params.export.title-typescript': undefined, // 'Export params as TypeScript'
  /** Title of the dialog exporting a Zod schema for the params */
  'vision.params.export.title-zod': undefined, // 'Export params as Zod'
  /** Accessible label of the button next to the params view menu that reformats the params JSON */
  'vision.params.format': undefined, // 'Format params'
  /** Accessible label of the params view dropdown, with the view it shows such as JSON */
  'vision.params.view.button': undefined, // 'Edit params as: {{view}}'
  /** Menu item editing the params as a form inferred from the query */
  'vision.params.view.form': '폼',
  /** Menu item editing the params as JSON */
  'vision.params.view.json': 'JSON',
  /** Accessible label of the menu switching how the params are edited */
  'vision.params.view.label': '매개변수 편집 방식',
  /** Toast shown after a query URL was pasted and loaded into the tab */
  'vision.paste.parsed': '붙여넣은 URL에서 쿼리를 불러왔습니다',
  /** Toast shown after a curl command for a query was pasted and loaded into the tab */
  'vision.paste.parsed-curl': '붙여넣은 cURL 명령어에서 쿼리를 불러왔습니다',
  /** Toast shown when a pasted URL used a content variant the tab does not send */
  'vision.paste.unavailable-variant':
    '붙여넣은 URL이 "{{variant}}" 변형을 사용했습니다. 이 변형으로 쿼리를 실행하려면 내비게이션 바에서 선택하세요.',
  /** Toast shown when the dataset of a pasted URL is not available here */
  'vision.paste.unknown-dataset':
    '붙여넣은 URL의 데이터셋 "{{dataset}}"을(를) 여기서 사용할 수 없어 현재 데이터셋을 유지합니다.',
  /** Toast shown when the perspective of a pasted URL cannot be used */
  'vision.paste.unsupported-perspective':
    '붙여넣은 URL의 퍼스펙티브는 여기서 지원되지 않아 현재 퍼스펙티브를 유지합니다.',
  /** Toast shown when a pasted URL used a content variant, but this workspace has variants switched off */
  'vision.paste.variants-disabled':
    '붙여넣은 URL이 "{{variant}}" 변형을 사용했지만, 이 워크스페이스는 변형 기능이 꺼져 있어 변형 없이 쿼리가 실행됩니다.',
  /** Accessible label for the query actions menu */
  'vision.query.actions': '쿼리 작업',
  /** Tooltip when automatic refetching is not available for the API version */
  'vision.query.auto-refetch.unsupported':
    '자동 다시 가져오기는 API 버전 v2021-03-25 이상이 필요합니다.',
  /** Accessible label of the button in the query editor's corner that copies the query */
  'vision.query.copy': '쿼리 복사',
  /** Menu item opening the export query dialog */
  'vision.query.export': '쿼리 내보내기…',
  /** Accessible label of the button in the query editor's corner that reformats the query */
  'vision.query.format': undefined, // 'Format query'
  /** Toast shown when the query could not be reformatted */
  'vision.query.prettify.failed': '쿼리를 정리할 수 없습니다',
  /** The Fetch button while a fetch is running, stopping it; paired with Stop live */
  'vision.query.stop': '중지',
  /** Tooltip and accessible label of the Stop button, which stops the running fetch only */
  'vision.query.stop.description': '가져오기 중지',
  /**
   * Button next to Fetch in the classic tool that switches to the redesigned one
   * @deprecated no longer in use
   */
  'vision.redesign.try': '재설계판 사용해 보기',
  /**
   * Tooltip of the button next to Fetch in the classic tool that switches to the redesign
   * @deprecated no longer in use
   */
  'vision.redesign.try.description':
    '베타 버전인 재설계된 Vision으로 전환합니다. 언제든지 사이드바에서 다시 전환할 수 있습니다.',
  /** Empty state of the response panel before anything was fetched */
  'vision.response.empty': '아직 가져온 내용이 없습니다',
  /** Label for the payload size in the response tab */
  'vision.response.payload-size': '페이로드 크기',
  /** Label for the sync tags in the response tab */
  'vision.response.sync-tags': '동기화 태그',
  /** Shown when the response carried no sync tags */
  'vision.response.sync-tags.none': '응답에 동기화 태그가 없습니다',
  /** Tooltip of a sync tag that stands for the whole of another dataset, read through a cross-dataset reference */
  'vision.response.sync-tags.other-dataset': undefined, // 'This tag covers the whole of the dataset “{{dataset}}”, read through a cross-dataset reference. With Sanity Live or live fetch, any change in that dataset triggers a refetch.'
  /** Under the sync tags when looking up what they stand for failed */
  'vision.response.sync-tags.resolve-failed': undefined, // 'Could not resolve the sync tags: {{message}}'
  /** Under the sync tags while the lookup of what they stand for is running */
  'vision.response.sync-tags.resolving': undefined, // 'Resolving sync tags…'
  /** Tooltip of the Sync tags label while it shows what the tags stand for */
  'vision.response.sync-tags.show-raw': undefined, // 'Show the sync tags as they came'
  /** Tooltip of the Sync tags label while it shows the tags as they came */
  'vision.response.sync-tags.show-resolved': undefined, // 'Show what the sync tags stand for'
  /** Tooltip of a sync tag the lookup could not resolve */
  'vision.response.sync-tags.unresolved': undefined, // 'Not resolved: no type, slug, document or dataset the query compares or reads answered with this tag within the lookup’s {{budget}} probes.'
  /** Tooltip of the sync tag that stands for the whole dataset, the `*` or `ALL` tag */
  'vision.response.sync-tags.wildcard': undefined, // 'This tag covers the whole dataset. With Sanity Live or live fetch, any change in the dataset triggers a refetch.'
  /** Under the query URL when the request went out as a POST body rather than that URL */
  'vision.response.url.sent-as-post':
    'POST 본문으로 전송됨: 쿼리와 매개변수가 URL에 담기에 너무 길어서 @sanity/client가 이를 JSON으로 전송했습니다. 이 URL을 Vision에 붙여넣어도 쿼리는 그대로 로드됩니다.',
  /** Toast shown after the whole result was copied from the result tree or graph */
  'vision.result.copied': '결과가 클립보드에 복사되었습니다',
  /** Toast shown after a value in the result was copied, with its path such as [0].author.name */
  'vision.result.copied-value': '{{path}} 복사됨',
  /**
   * Button in the result's action bar copying the result as JSON
   * @deprecated no longer in use
   */
  'vision.result.copy': '결과 복사',
  /** Button next to each property in the result tree, copying its value */
  'vision.result.copy-value': '값 복사',
  /** Toast confirming the document list copied a document's ID */
  'vision.result.documents.copied-id': undefined, // 'Copied {{id}}'
  /** Button on a row of the document list copying the document's ID */
  'vision.result.documents.copy-id': undefined, // 'Copy ID'
  /** Empty state of a document list whose result lists no documents */
  'vision.result.documents.empty': undefined, // 'The result lists no documents'
  /** Button in the document list that has Agent Actions change the query for the list to show it */
  'vision.result.documents.fit': undefined, // 'Update query with AI'
  /** Shown beside the button over a list whose rows lack attributes the list shows, which it names */
  'vision.result.documents.fit.description': undefined, // 'These rows have no {{fields}}. Agent Actions can add them to the query, keeping its filter and comments; every attempt uses one AI credit.'
  /** Shown under the expected shape when the result is not a document list */
  'vision.result.documents.fit.description-invalid': undefined, // 'Agent Actions can change the query to list documents, keeping its filter and comments; every attempt uses one AI credit.'
  /** Shown when the query could not be changed for the document list, above the reason */
  'vision.result.documents.fit.failed': undefined, // 'The query could not be updated'
  /** Shown while the first attempt at the query for the document list is written */
  'vision.result.documents.fit.progress': undefined, // 'Updating the query for the list…'
  /** Shown when the result is not an array, so Documents cannot list it */
  'vision.result.documents.invalid.not-array': undefined, // 'This result is not an array, so Documents cannot list it. _id is required. _type, title, subtitle and media are optional. Expected shape:'
  /** Button on a row of the document list opening the document in a new browser tab */
  'vision.result.documents.open-new-tab': undefined, // 'Open in new tab'
  /** Tooltip and accessible label of the button after an `_id` or `_ref` in the result tree, opening that document */
  'vision.result.edit-document': undefined, // 'Edit document'
  /** Empty state of the result view */
  'vision.result.empty': '쿼리를 실행하면 결과가 여기에 표시됩니다',
  /** Menu item saving the result as a CSV file */
  'vision.result.export-csv': 'CSV로 내보내기',
  /** Menu item saving the result as a JSON file */
  'vision.result.export-json': 'JSON으로 내보내기',
  /** Menu item opening the TypeScript export dialog */
  'vision.result.export-typescript': 'TypeScript로 내보내기…',
  /** Menu item opening the Zod export dialog */
  'vision.result.export-zod': 'Zod로 내보내기…',
  /** Button on a graph node hiding the objects and arrays it holds */
  'vision.result.graph.collapse': '포함된 내용 숨기기',
  /** Button fitting the whole graph in view */
  'vision.result.graph.fit': '화면에 맞추기',
  /** Accessible label of the graph, saying how to move around in it */
  'vision.result.graph.label':
    '결과 그래프: 드래그하여 이동, 스크롤하여 확대/축소; 포커스된 상태에서 화살표 키로 이동, +와 -로 확대/축소, 0으로 맞춤',
  /** Ends the note on a graph that leaves part of this result out */
  'vision.result.graph.left-out-hint': '트리 및 JSON 보기에는 전체 내용이 표시됩니다.',
  /** Note on a graph of a result with more objects and arrays than it draws */
  'vision.result.graph.node-limit': '처음 {{nodes}}개의 객체와 배열만 표시됩니다.',
  /**
   * Note on a graph whose objects or arrays have more entries than it lists; the nodes are the
   * ones in this result, each with its number of entries
   */
  'vision.result.graph.partial': '{{nodes}}에 대해 처음 {{rows}}개의 항목만 나열됩니다.',
  /** An object or array in the note, with how many entries it has (always more than listed) */
  'vision.result.graph.partial.node': '{{name}} ({{entries}}개 항목)',
  /** Title of the graph node of the result itself */
  'vision.result.graph.root': '결과',
  /** Button zooming into the graph */
  'vision.result.graph.zoom-in': '확대',
  /** Button zooming out of the graph */
  'vision.result.graph.zoom-out': '축소',
  /** Tooltip and accessible label of the result header's menu of export and save options */
  'vision.result.more-actions': undefined, // 'More actions'
  /** Accessible label of the result view dropdown, with the view it shows such as JSON */
  'vision.result.view.button': undefined, // 'Result view: {{view}}'
  /** View listing a result shaped `*[]{_id, _type, title?, subtitle?, media?}` as document previews */
  'vision.result.view.documents': undefined, // 'Documents'
  /** View showing the result as a graph of its objects and arrays */
  'vision.result.view.graph': '그래프',
  /** View showing the result as indented JSON text, to select and copy from */
  'vision.result.view.json': 'JSON',
  /** Accessible label of the menu that switches how the result shows */
  'vision.result.view.label': '결과 보기',
  /** View showing the result as a tree to browse */
  'vision.result.view.tree': '트리',
  /** Empty state of the Shared tabs and Restore tabs drawers when the search matches nothing */
  'vision.saved.empty-search': '검색과 일치하는 쿼리가 없습니다',
  /** Menu item loading a shared tab into the active tab */
  'vision.saved.load-in-current-tab': '현재 탭에 불러오기',
  /** Menu item opening a shared tab in a new tab */
  'vision.saved.open-in-new-tab': '새 탭에서 열기',
  /** Menu item renaming a shared tab */
  'vision.saved.rename': '이름 바꾸기',
  /** Toast shown when an opened shared tab used a content variant the tab does not send */
  'vision.saved.unavailable-variant':
    '이 저장된 쿼리는 "{{variant}}" 변형을 사용했습니다. 이 변형으로 쿼리를 실행하려면 내비게이션 바에서 선택하세요.',
  /** Toast shown when an opened shared tab names a dataset that is not available here */
  'vision.saved.unknown-dataset':
    '이 저장된 쿼리의 데이터셋 "{{dataset}}"은(는) 여기에서 사용할 수 없어 현재 데이터셋을 유지합니다.',
  /** Toast shown when an opened shared tab used a content variant, but this workspace has variants switched off */
  'vision.saved.variants-disabled':
    '이 저장된 쿼리는 "{{variant}}" 변형을 사용했지만, 이 워크스페이스는 변형 기능이 꺼져 있어 변형 없이 쿼리가 실행됩니다.',
  /** Completion detail of a document type name without a title, in `_type == "…"` */
  'vision.schema.editor.document-type': undefined, // 'Document type'
  /** Under a field's type in its completion info and hover: the schema types that declare it */
  'vision.schema.editor.field-of': undefined, // 'Field of {{types}}'
  /** Link at the end of an operator's hover documentation in the query editor */
  'vision.schema.editor.operator-reference': undefined, // 'GROQ operators reference'
  /** Under a param's type in its hover, when the params give it no value yet */
  'vision.schema.editor.param-not-set': undefined, // 'No value in the params yet; expected from how the query uses it'
  /** Under a param's type in its hover: the type is its value in the params */
  'vision.schema.editor.param-value': undefined, // 'Its value in the params'
  /** Completion detail of the fields every document or reference has (`_id`, `_ref`) */
  'vision.schema.editor.system-field': undefined, // 'System field'
  /** Explains the settings that switch Vision's AI features off */
  'vision.settings.ai.description': undefined, // 'These features write with Sanity Agent Actions and use your organization\'s AI credits. Switch off the ones you do not want; the choice is saved in this browser.'
  /** Switch in the settings for editing queries with Agent Actions */
  'vision.settings.ai.edit-query': undefined, // 'Edit queries'
  /** Description of the switch for editing queries with Agent Actions */
  'vision.settings.ai.edit-query.description': undefined, // 'Edit changes the query as you describe.'
  /** Switch in the settings that turns every AI feature on or off */
  'vision.settings.ai.enabled': undefined, // 'Use AI features'
  /** Switch in the settings for explaining queries with Agent Actions */
  'vision.settings.ai.explain-query': undefined, // 'Explain queries'
  /** Description of the switch for explaining queries with Agent Actions */
  'vision.settings.ai.explain-query.description': undefined, // 'Explain this to me in the Explain panel. The query plan stays available.'
  /** Switch in the settings for fixing lint problems with Agent Actions */
  'vision.settings.ai.fix-lint': undefined, // 'Fix lint problems'
  /** Description of the switch for fixing lint problems with Agent Actions */
  'vision.settings.ai.fix-lint.description': undefined, // 'Fix with AI in the Lint panel fixes the problems the linter found.'
  /** Switch in the settings for generating mutations with Agent Actions */
  'vision.settings.ai.generate-mutations': undefined, // 'Generate mutations'
  /** Description of the switch for generating mutations with Agent Actions */
  'vision.settings.ai.generate-mutations.description': undefined, // 'Generate in the Mutate panel writes mutations from a description.'
  /** Switch in the settings for generating queries with Agent Actions */
  'vision.settings.ai.generate-query': undefined, // 'Generate queries'
  /** Description of the switch for generating queries with Agent Actions */
  'vision.settings.ai.generate-query.description': undefined, // 'Generate writes the query from a description.'
  /** Title of the settings that switch Vision's AI features off */
  'vision.settings.ai.title': undefined, // 'AI features'
  /** Button in the settings dialog that clears the stored state */
  'vision.settings.clear-storage': '저장소 지우기',
  /** Confirmation button for clearing the storage */
  'vision.settings.clear-storage.confirm': '예, 저장소를 지웁니다',
  /** Explanation of what clearing the storage does */
  'vision.settings.clear-storage.description':
    '개인 저장 쿼리와 함수 라이브러리를 삭제하고, 열려 있는 탭과 이 브라우저의 기본값을 재설정하며, 클래식 Vision 도구로 돌아갑니다. 공유된 쿼리는 유지됩니다.',
  /** Toast shown after the storage was cleared */
  'vision.settings.clear-storage.success': '저장소가 지워졌습니다',
  /** Explanation at the top of the settings dialog */
  'vision.settings.description': '새 탭의 기본값입니다. 열려 있는 탭은 각자의 옵션을 유지합니다.',
  /** Switch in the settings that reformats a prettified query when the query editor is resized */
  'vision.settings.editor.auto-format-on-resize': undefined, // 'Auto-format GROQ on resize'
  /** Description of the switch that reformats a prettified query when the query editor is resized */
  'vision.settings.editor.auto-format-on-resize.description': undefined, // 'When the query editor gets wider or narrower, a query laid out by Prettify is laid out again for the new width. Queries you formatted yourself are left as they are.'
  /** Title of the settings section about the query editor */
  'vision.settings.editor.title': undefined, // 'Query editor'
  /** Explains the settings that pick the snippets of the Export query dialog and their order */
  'vision.settings.export-snippets.description': undefined, // 'The snippets the Export query dialog offers, as its tabs in this order. Switch off the ones you do not use; the choice is saved in this browser.'
  /** Accessible label of the button that moves an export snippet one tab later */
  'vision.settings.export-snippets.move-down': undefined, // 'Move {{snippet}} down'
  /** Accessible label of the button that moves an export snippet one tab earlier */
  'vision.settings.export-snippets.move-up': undefined, // 'Move {{snippet}} up'
  /** Button that shows every export snippet again, in the default order */
  'vision.settings.export-snippets.reset': undefined, // 'Reset to defaults'
  /** Title of the settings that pick the snippets of the Export query dialog */
  'vision.settings.export-snippets.title': undefined, // 'Export snippets'
  /** Explains the setting listing the fields left out of History diffs */
  'vision.settings.history-diff.description':
    '줄마다 하나의 필드 경로를 입력하세요. 경로는 결과의 어느 깊이에서든 일치하므로, _rev를 입력하면 그 안의 모든 문서의 리비전이 숨겨집니다. 각 diff에서는 여전히 표시할 수 있습니다.',
  /** Button restoring the default fields left out of History diffs */
  'vision.settings.history-diff.reset': '기본값으로 재설정',
  /** Label of the setting listing the fields left out of History diffs */
  'vision.settings.history-diff.title': 'History diff에서 숨겨진 필드',
  /** Switch in the settings that lets the Sync tags row show what each tag stands for */
  'vision.settings.response.resolve-sync-tags': undefined, // 'Resolve sync tags'
  /** Description of the switch that lets the Sync tags row show what each tag stands for */
  'vision.settings.response.resolve-sync-tags.description': undefined, // 'Show the documents each sync tag in the Response panel stands for: every document, a type, an id or a slug. Click Sync tags to switch to the tags as they came. Finding the documents sends a few extra queries to the dataset the response came from.'
  /** Title of the settings section about the Response panel */
  'vision.settings.response.title': undefined, // 'Response panel'
  /** Switch in the settings that turns the Content Source Map features on */
  'vision.settings.source-map.enabled': undefined, // 'Content Source Map features'
  /** Description of the switch in the settings that turns the Content Source Map features on */
  'vision.settings.source-map.enabled.description': undefined, // 'Shows the "Include content source map" option and the Content Source Map tab. While off, queries and Export query snippets never ask for a source map.'
  /** Label of the setting picking the `resultSourceMap` value queries send */
  'vision.settings.source-map.format': undefined, // 'Source map format'
  /** Option of the content source map format setting: `resultSourceMap: true` */
  'vision.settings.source-map.format.default': undefined, // 'Standard (true)'
  /** Description of the setting picking the `resultSourceMap` value queries send */
  'vision.settings.source-map.format.description': undefined, // 'The resultSourceMap value sent whenever a query asks for a source map: with "Include content source map" on, from Fetch source map, and in the Export query snippets.'
  /** Option of the content source map format setting: `resultSourceMap: 'withKeyArraySelector'` */
  'vision.settings.source-map.format.with-key-array-selector': undefined, // 'Array items by _key (withKeyArraySelector)'
  /** Title of the settings section about Content Source Maps */
  'vision.settings.source-map.title': undefined, // 'Content Source Map'
  /** Title of the settings dialog */
  'vision.settings.title': '설정',
  /** Empty state of the shared tabs panel */
  'vision.shared.empty':
    '아직 공유된 쿼리가 없습니다. 저장된 쿼리를 공유하면 이 데이터셋을 사용하는 모든 사람이 사용할 수 있습니다.',
  /** Shortcut description: close dialogs and menus */
  'vision.shortcuts.close': '대화 상자와 메뉴 닫기',
  /** Shortcut description: close the query tab that is showing */
  'vision.shortcuts.close-tab': undefined, // 'Close the current tab'
  /** Shortcut that lists the functions matching the name being typed in the query editor */
  'vision.shortcuts.complete': '함수 이름 자동 완성',
  /** Shortcut description: copy the query, or the params while they have focus */
  'vision.shortcuts.copy-query': '쿼리 복사',
  /** Shortcut that turns the selected projection, or the one around the cursor, into a custom function */
  'vision.shortcuts.extract-function': '커서 위치의 프로젝션을 함수로 추출',
  /** Shortcut description: run the query */
  'vision.shortcuts.fetch': '쿼리 가져오기',
  /** Shortcut description: open a new query tab */
  'vision.shortcuts.new-tab': undefined, // 'Open a new tab'
  /** Shortcut description: move the cursor to the next lint finding in the query editor */
  'vision.shortcuts.next-finding': '다음 린트 결과로 이동',
  /** Shortcut description: show the query tab after the current one, the first after the last */
  'vision.shortcuts.next-tab': undefined, // 'Go to the next tab'
  /** Shortcut description: reformat the query, or the params JSON while it has focus */
  'vision.shortcuts.prettify': '쿼리 서식 정리',
  /** Shortcut description: show the query tab before the current one, the last before the first */
  'vision.shortcuts.previous-tab': undefined, // 'Go to the previous tab'
  /**
   * Note under the tab shortcuts in the keyboard shortcuts dialog. Browsers keep VS Code's keys
   * for their own tabs, except in an app window, which has none; `keys` lists them, eg "⌘+N, ⌘+W"
   */
  'vision.shortcuts.tabs-app-window': undefined, // 'VS Code’s own keys for tabs work in an installed app window too: {{keys}}'
  /** Title of the keyboard shortcuts dialog */
  'vision.shortcuts.title': '키보드 단축키',
  /** Sidebar item and drawer title for the tabs closed in the last 30 days, which can be reopened */
  'vision.sidebar.closed-tabs': undefined, // 'Restore tabs'
  /** Sidebar toggle: show icons only */
  'vision.sidebar.collapse': '사이드바 접기',
  /** Sidebar toggle: show labels next to the icons */
  'vision.sidebar.expand': '사이드바 펼치기',
  /** Accessible label for the sidebar navigation */
  'vision.sidebar.label': 'Vision 사이드바',
  /** Sidebar item opening the settings dialog */
  'vision.sidebar.settings': '설정',
  /** Sidebar item and drawer title for shared tabs, the tabs stored as shared queries */
  'vision.sidebar.shared-queries': '공유된 쿼리',
  /** Sidebar item opening the keyboard shortcuts dialog */
  'vision.sidebar.shortcuts': '키보드 단축키',
  /** Empty state of the content source map panel */
  'vision.source-map.empty':
    '응답에 콘텐츠 소스 맵이 없습니다. 옵션에서 "콘텐츠 소스 맵 포함"을 켜고 다시 가져오세요.',
  /** Empty state of the content source map panel after "Fetch source map" came back without one */
  'vision.source-map.empty-after-fetch': undefined, // 'The query came back without a content source map.'
  /** Button in the content source map panel that runs the query once with a source map */
  'vision.source-map.fetch': undefined, // 'Fetch source map'
  /** Explains the "Fetch source map" button */
  'vision.source-map.fetch.description': undefined, // 'Runs the query once with a source map, just for this tab. The result and your options stay as they are.'
  /** Shown when "Fetch source map" failed; `message` is the error */
  'vision.source-map.fetch.error': undefined, // 'Could not fetch the source map: {{message}}'
  /** Explains the "Include content source map" option, next to the button that shows it */
  'vision.source-map.include-hint': undefined, // 'To get a source map with every fetch, turn on "Include content source map" in Options. The Export query snippets then ask for one too.'
  /** Beside the content source map's view menu, when the map came from "Fetch source map" */
  'vision.source-map.one-off': undefined, // 'Fetched once, until the next fetch'
  /** Button in the content source map panel that opens Options on "Include content source map" */
  'vision.source-map.show-option': undefined, // 'Show option'
  /** Accessible label of the divider between the result and the response details panel */
  'vision.split.bottom-panel':
    '응답 세부 정보 패널 크기 조정: 드래그하거나 화살표 키를 사용하세요. Home과 End는 경계로 이동하고, Enter는 초기화합니다',
  /** Accessible label of the divider between the query editor and the params */
  'vision.split.query-params': undefined, // 'Resize the query and params: drag or use the arrow keys; Home and End go to the bounds, Enter resets'
  /** Accessible label of the divider between the request and response panes */
  'vision.split.request-response':
    '요청 및 응답 패널 크기 조정: 드래그하거나 화살표 키를 사용하세요. Home과 End는 경계로 이동하고, Enter는 초기화합니다',
  /** Toast shown when the tab being shared is the same query as one already shared */
  'vision.tabs.already-shared': undefined, // 'This tab is already shared'
  /** Accessible label for the button closing a query tab */
  'vision.tabs.close-tab': '탭 닫기',
  /** Accessible label for the list of query tabs */
  'vision.tabs.label': '쿼리 탭',
  /** Accessible label for the button opening a new query tab */
  'vision.tabs.new-tab': '새 탭',
  /**
   * Menu item sharing a tab with everyone using the dataset, or sharing a shared tab again after
   * it changed, and the title of the dialog confirming a first share
   */
  'vision.tabs.share': undefined, // 'Share tab'
  /** Toast shown when sharing a tab failed */
  'vision.tabs.share-failed': undefined, // 'Could not share the tab'
  /** Toast shown when a tab was shared */
  'vision.tabs.share-success': undefined, // 'Tab shared'
  /** Toast shown when a shared tab was shared again, replacing what was shared */
  'vision.tabs.share-update-success': undefined, // 'Shared tab updated'
  /** Accessible label of the icon marking a tab the user shared */
  'vision.tabs.shared': undefined, // 'Shared tab'
  /** Toast shown when edits to a shared tab could not be saved, so they are undone */
  'vision.tabs.sync-failed': undefined, // 'Could not save your edits to the shared tab'
  /** Placeholder of the input renaming a tab */
  'vision.tabs.title-placeholder': '탭 제목',
  /** Menu item that stops sharing a tab: the tab stays open, only for the user who shared it */
  'vision.tabs.unshare': undefined, // 'Unshare tab'
  /** Toast shown when unsharing a tab failed */
  'vision.tabs.unshare-failed': undefined, // 'Could not unshare the tab'
  /** Toast shown when a tab was unshared */
  'vision.tabs.unshare-success': undefined, // 'Tab unshared'
  /** Title of a tab whose query is still empty */
  'vision.tabs.untitled': '제목 없는 쿼리',
  /** Title the browser shows for the WebMCP tool that lints a query */
  'vision.webmcp.check-query': 'Vision에서 GROQ 쿼리 검사',
  /** Title the browser shows for the WebMCP tool that describes the workspace schema */
  'vision.webmcp.describe-schema': 'Vision에서 스키마 설명',
  /** Title the browser shows for the WebMCP tool that returns a query plan */
  'vision.webmcp.explain-query': 'Vision에서 GROQ 쿼리 설명',
  /** Title the browser shows for the WebMCP tool that reads the active Vision tab */
  'vision.webmcp.get-state': '열려 있는 Vision 탭 읽기',
  /** Title the browser shows for the WebMCP tool that opens a query in a new tab */
  'vision.webmcp.open-query': 'Vision에서 GROQ 쿼리 열기',
  /** Title the browser shows for the WebMCP tool that runs mutations as a dry run */
  'vision.webmcp.preview-mutations': 'Vision에서 변경 사항 미리보기',
  /** Title the browser shows for the WebMCP tool that runs a query */
  'vision.webmcp.run-query': 'Vision에서 GROQ 쿼리 실행',
})
