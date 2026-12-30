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
  'vision.actions.more': '더 많은 작업',
  /** Tooltip line of every control that calls Sanity Agent Actions, which bills AI credits */
  'vision.agent-actions.credits': '요청당 AI 크레딧 1개를 사용합니다',
  /** Under an Agent Actions control: the organization's AI credits balance this month */
  'vision.ai-credits.balance': '이번 달 AI 크레딧 {{quota}}개 중 {{balance}}개가 남았습니다.',
  /** Under an Agent Actions control: the credits used beyond the plan's monthly quota */
  'vision.ai-credits.deficit':
    '이번 달 AI 크레딧 {{used}}개를 사용했으며, 포함된 {{quota}}개보다 {{deficit}}개 더 많습니다.',
  /** Body of the out-of-credits card, with the credits used and the plan's monthly quota */
  'vision.ai-credits.limit.description':
    '조직이 이번 달 AI 크레딧 {{quota}}개 중 {{used}}개를 사용하여, 다음 달까지 또는 지출 한도가 상향될 때까지 Sanity Agent Actions가 일시 중지됩니다.',
  /** Body of the out-of-credits card when the usage and the quota are unknown */
  'vision.ai-credits.limit.description-unknown':
    '조직이 AI 크레딧 지출 한도에 도달하여, 다음 달까지 또는 한도가 상향될 때까지 Sanity Agent Actions가 일시 중지됩니다.',
  /** Body of the out-of-credits card where a bigger plan comes with more credits */
  'vision.ai-credits.limit.description-upgrade':
    '조직이 이번 달 요금제에 포함된 AI 크레딧 {{quota}}개 중 {{used}}개를 사용하여, 다음 달까지 또는 요금제를 업그레이드할 때까지 Sanity Agent Actions가 일시 중지됩니다.',
  /** Body of the out-of-credits card where a bigger plan comes with more credits, when the usage and the quota are unknown */
  'vision.ai-credits.limit.description-upgrade-unknown':
    '조직이 이번 달 요금제에 포함된 AI 크레딧을 모두 사용하여, 다음 달까지 또는 요금제를 업그레이드할 때까지 Sanity Agent Actions가 일시 중지됩니다.',
  /** Link in the out-of-credits card to the documentation of AI credits */
  'vision.ai-credits.limit.learn-more': 'AI 크레딧 작동 방식',
  /** Button in the out-of-credits card leading to the organization's spending limits in Manage */
  'vision.ai-credits.limit.manage': 'AI 크레딧 관리',
  /** Title of the card shown where the organization is out of AI credits */
  'vision.ai-credits.limit.title': 'AI 크레딧 소진',
  /** Button in the out-of-credits card opening the upsell dialog for a plan with more AI credits */
  'vision.ai-credits.limit.upgrade': '요금제 업그레이드',
  /** Link after the AI credits note, to the organization's AI usage in Manage */
  'vision.ai-credits.usage': 'AI 사용량',
  /** Under an Agent Actions control: the credits used, on a plan without a quota */
  'vision.ai-credits.used': '이번 달 AI 크레딧 {{used}}개를 사용했습니다.',
  /** Button in the request column's action bar naming the API version requests go out with */
  'vision.api-version.button': 'API {{version}}',
  /** The API version button while queries go through the API CDN */
  'vision.api-version.button-cdn': 'API CDN {{version}}',
  /** The API version button while the "Other" API version input holds an unfinished version */
  'vision.api-version.button-invalid': '완성되지 않은 API 버전',
  /** Tooltip of the API version button */
  'vision.api-version.tooltip':
    '쿼리가 API 버전 {{version}}에 대해 실행됩니다. 옵션에서 변경하려면 선택하세요.',
  /** Tooltip of the API version button while queries go through the API CDN */
  'vision.api-version.tooltip-cdn':
    '쿼리가 API 버전 {{version}}의 API CDN에 대해 실행됩니다. 옵션에서 변경하려면 선택하세요.',
  /**
   * Tooltip of the API version button while the API CDN is asked for but the perspective, as the
   * perspective select names it, keeps queries on the API
   */
  'vision.api-version.tooltip-cdn-blocked':
    '쿼리가 API CDN이 아닌 API 버전 {{version}}의 API에 대해 실행됩니다. API CDN은 {{perspective}} perspective를 지원하지 않습니다. 옵션에서 변경하려면 선택하세요.',
  /** Tooltip of the API version button while the "Other" input holds an unfinished version */
  'vision.api-version.tooltip-invalid':
    '옵션의 API 버전이 완성되지 않아, 완성될 때까지 아무것도 가져올 수 없습니다.',
  /** Tooltip of the API version button while a selected variant forces the variants API version */
  'vision.api-version.tooltip-locked':
    '쿼리가 API 버전 {{version}}에 대해 실행됩니다. 선택한 변형에 이 버전이 필요합니다.',
  /**
   * Tooltip of the API version button while the API version is too old for the tab's perspective,
   * which is left off the queries; the perspective is named as the perspective select names it
   */
  'vision.api-version.tooltip-perspective-not-sent':
    '쿼리가 {{perspective}} perspective 없이 API 버전 {{version}}에 대해 실행됩니다. 이 버전은 해당 perspective를 지원하지 않습니다. 이유를 옵션에서 보려면 선택하세요.',
  /** When a tab in the Restore tabs drawer was closed; `date` is the date and time */
  'vision.closed-tabs.closed-at': '{{date}}에 닫음',
  /** Menu item deleting a tab from the Restore tabs drawer for good */
  'vision.closed-tabs.delete': '영구 삭제',
  /** Empty state of the Restore tabs drawer */
  'vision.closed-tabs.empty': '닫은 탭이 없습니다. 닫은 탭은 30일 동안 여기에 보관됩니다.',
  /** Menu item reopening a tab from the Restore tabs drawer */
  'vision.closed-tabs.restore': '탭 복원',
  /** Copy button of a pane header, for a moment after it copied */
  'vision.copied': '복사됨',
  /** Label of the document after the change in the Delta panel */
  'vision.delta.after': '이후',
  /** Label of the document before the change in the Delta panel */
  'vision.delta.before': '이전',
  /** What the Delta panel does */
  'vision.delta.description':
    'GROQ 기반 webhook, 리스너, Sanity Functions와 같이 delta 모드에서 쿼리를 실행합니다. before()와 after()는 변경 전후의 문서이고, @는 변경 후의 문서이며, delta::changedAny()는 둘을 비교합니다. 브라우저에서 groq-js로 실행됩니다. 비어 있는 쪽은 문서가 없음을 의미하며, 해당 변경이 문서를 생성하거나 삭제합니다.',
  /** Label of the document ID field in the Delta panel */
  'vision.delta.document-id': '문서 ID',
  /** Shown when there is a query but no documents to compare */
  'vision.delta.empty': '문서의 기록을 불러오거나 이전과 이후에 문서를 직접 입력하세요.',
  /** Shown when the query fails in delta mode */
  'vision.delta.failed': 'delta 모드에서 쿼리를 실행할 수 없습니다: {{message}}',
  /** Shown when the After document is not valid JSON */
  'vision.delta.invalid-after': '이후 문서가 올바른 JSON이 아닙니다: {{message}}',
  /** Shown when the Before document is not valid JSON */
  'vision.delta.invalid-before': '이전 문서가 올바른 JSON이 아닙니다: {{message}}',
  /** Button loading the document's revisions from the History API */
  'vision.delta.load': '기록 불러오기',
  /** Shown when the history could not be loaded */
  'vision.delta.load-failed': '기록을 불러올 수 없습니다: {{message}}',
  /** A delta filter that is true for the change */
  'vision.delta.matches': '일치: 이 필터를 사용하는 webhook 또는 함수가 이 변경에 대해 실행됩니다.',
  /** A delta filter that is false for the change */
  'vision.delta.no-match':
    '일치하지 않음: 이 필터를 사용하는 webhook 또는 함수가 이 변경에 대해 실행되지 않습니다.',
  /** Shown while the query or its params cannot be sent */
  'vision.delta.no-request': 'delta 모드에서 실행하려면 쿼리와 매개변수를 수정하세요.',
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
  'vision.edit.button': '편집',
  /** Explanation under the edit query field */
  'vision.edit.description':
    'Sanity Agent Actions가 문서 유형을 참고해 설명하신 대로 GROQ를 변경하며, Content Lake가 각 시도를 검증합니다. 시도할 때마다 AI 크레딧이 1개 사용됩니다. 이 탭의 쿼리가 대체되어 실행되며, 편집기에서 실행 취소하면 이전 쿼리로 돌아갑니다.',
  /** Shown when the query could not be changed, above the reason */
  'vision.edit.failed': '쿼리를 변경할 수 없습니다',
  /** Accessible label of the description field in the edit query bar */
  'vision.edit.label': '쿼리를 어떻게 변경할까요?',
  /** Placeholder of the description field in the edit query bar */
  'vision.edit.placeholder': '작성자 이름도 함께 가져오고, 게시된 게시물만 표시하기',
  /** Shown while the first attempt at the changed query is written */
  'vision.edit.progress': '쿼리를 변경하는 중…',
  /** Button changing the query */
  'vision.edit.submit': '편집',
  /** The Copy button in the corner of the query and params editors, for a few seconds after a copy */
  'vision.editor.copied': '복사됨',
  /** Button in the corner of the query and params editors that reformats their text */
  'vision.editor.format': '서식 지정',
  /** Explanation at the top of the Explain panel */
  'vision.explain.description':
    '쿼리 플랜은 Content Lake가 쿼리를 실행하는 방식입니다. 무엇을 읽는지, 읽는 동안 무엇을 필터링하고 정렬하는지, 이후 단계로 무엇이 남는지를 보여 줍니다. "Explain this to me"를 누르면 Sanity Agent Actions가 쿼리를 쉬운 말로 설명하고, 잘 실행되는지 알려 주며 개선 방법을 제안합니다. 이때 AI 크레딧이 1개 사용됩니다.',
  /** Explanation at the top of the Explain panel when the AI explanation is switched off */
  'vision.explain.description-plan':
    '쿼리 플랜은 Content Lake가 쿼리를 실행하는 방식입니다. 무엇을 읽는지, 읽는 동안 무엇을 필터링하고 정렬하는지, 이후 단계로 무엇이 남는지를 보여 줍니다.',
  /** Toggle under the explanation showing how the query plan runs the query, step by step */
  'vision.explain.details': '실행 방식 상세 보기',
  /** Shown in the Explain panel while the query is empty */
  'vision.explain.empty': '쿼리를 작성하면 설명해 드립니다.',
  /** Button in the Explain panel asking Agent Actions to explain the query and its plan */
  'vision.explain.explain': 'Explain this to me',
  /** Shown when the explanation could not be written */
  'vision.explain.failed': '쿼리를 설명할 수 없습니다: {{message}}',
  /** Button under the explanation's suggestions that has Agent Actions make them to the query */
  'vision.explain.improve': '쿼리 개선',
  /** Explanation under the Improve query button */
  'vision.explain.improve.description':
    'Sanity Agent Actions가 문서 타입을 참고하여 GROQ에 이러한 변경을 적용하며, Content Lake가 각 시도를 검증합니다. 시도할 때마다 AI 크레딧이 1개 사용됩니다. 이 탭의 쿼리가 교체되어 실행되며, 편집기에서 실행 취소를 하면 이전 쿼리로 돌아갑니다.',
  /** Shown when the query could not be improved, above the reason */
  'vision.explain.improve.failed': '쿼리를 개선할 수 없습니다',
  /** Shown while the first attempt at the improved query is written */
  'vision.explain.improve.progress': '쿼리를 개선하는 중…',
  /** A count the index computes without reading the documents */
  'vision.explain.insight.aggregate': '문서를 읽지 않고 인덱스에서 개수를 계산했습니다.',
  /** A subquery the plan runs once for all documents */
  'vision.explain.insight.batched-subquery':
    '서브쿼리는 문서마다 한 번씩 실행되지 않고, 모든 문서에 대해 한 번의 일괄 가져오기로 실행됩니다.',
  /** Part of the filter runs in memory; the expression follows */
  'vision.explain.insight.filter-in-memory':
    '필터의 일부가 읽은 후 메모리에서 실행됩니다. 인덱스를 통과한 모든 문서를 먼저 읽기 때문에 대규모 dataset에서는 느려질 수 있습니다. 필터의 조인(->)과 함수는 인덱스를 사용할 수 없습니다.',
  /** The in-memory filter when the verdict is that the query cannot be faster */
  'vision.explain.insight.filter-in-memory.cannot-improve':
    '필터의 일부가 문서를 읽은 후 메모리에서 실행됩니다. 이 데이터에 필요한 작업이며, 더 빠른 방법은 없습니다.',
  /** The index sorts and limits while reading */
  'vision.explain.insight.index-sort-limit':
    '인덱스가 문서를 읽는 동안 정렬하고 개수를 제한합니다.',
  /** The plan slices in memory */
  'vision.explain.insight.slice-in-memory':
    '슬라이스는 읽는 동안의 제한이 아니라, 읽은 후 메모리에서 처리됩니다.',
  /** The in-memory slice when the verdict is that the query cannot be faster */
  'vision.explain.insight.slice-in-memory.cannot-improve':
    '슬라이스는 읽은 후 메모리에서 처리됩니다. 이 데이터에 필요한 작업이며, 더 빠른 방법은 없습니다.',
  /** The plan sorts in memory */
  'vision.explain.insight.sort-in-memory':
    '일치하는 모든 문서를 읽은 후 메모리에서 정렬합니다. 인덱스로 정렬할 수 있는 속성을 기준으로 정렬하세요.',
  /** The in-memory sort when the verdict is that the query cannot be faster */
  'vision.explain.insight.sort-in-memory.cannot-improve':
    '일치하는 모든 문서를 읽은 후 메모리에서 정렬합니다. 이 데이터에 필요한 작업이며, 더 빠른 방법은 없습니다.',
  /** Link under the plan insights to the guide on fast queries */
  'vision.explain.insights.guide': '고성능 GROQ',
  /** Heading of the plan insights in the Explain panel */
  'vision.explain.insights.title': '눈에 띄는 점',
  /** Shown in the Explain panel while there is a query but an option, the API version, is unfinished */
  'vision.explain.invalid-options': '쿼리를 설명하려면 옵션에서 API 버전을 수정하세요.',
  /** Shown in the Explain panel while there is a query but the params are not valid */
  'vision.explain.invalid-params': '쿼리를 설명하려면 Params의 오류를 수정하세요.',
  /** Button in the Explain panel fetching the query plan */
  'vision.explain.plan': '쿼리 플랜 보기',
  /** Shown when the query plan could not be fetched */
  'vision.explain.plan-failed': '쿼리 플랜을 가져올 수 없습니다: {{message}}',
  /** Heading of the query plan in the Explain panel */
  'vision.explain.plan-title': '쿼리 플랜',
  /** Heading of the explanation's list of changes that would make the query faster */
  'vision.explain.suggestions.title': '쿼리를 개선할 수 있는 방법입니다',
  /** Verdict of an explanation: the query does slow work, but there is no faster way to get its data */
  'vision.explain.verdict.cannot-improve':
    '이 쿼리는 처리 작업이 필요하지만, 이 데이터를 가져오는 더 빠른 방법은 사실상 없습니다',
  /** Verdict of an explanation: a change to the query would make it faster */
  'vision.explain.verdict.improvable': '이 쿼리는 더 빠르게 만들 수 있습니다',
  /** Verdict of an explanation: the query runs well as it is */
  'vision.explain.verdict.performant': '좋고 빠른 쿼리입니다',
  /** Toast shown after a code snippet was copied */
  'vision.export-query.copied': '스니펫이 클립보드에 복사되었습니다',
  /** Label for the button that copies a code snippet */
  'vision.export-query.copy': '스니펫 복사',
  /** Label for the button that copies every file of a code snippet, each under a comment with its path */
  'vision.export-query.copy-all': '모든 파일 복사',
  /** Accessible label and tooltip of the icon button in a file's header that copies that file */
  'vision.export-query.copy-file': '파일 복사',
  /** Explanation at the top of the export query dialog */
  'vision.export-query.description': '이 스니펫 중 하나로 스튜디오 밖에서 이 쿼리를 실행하세요.',
  /** Note under the curl snippet when the query is sent as a request body rather than in the URL */
  'vision.export-query.post-body-note':
    '쿼리와 params를 검색 파라미터로 만들면 {{size}}자이며, {{limit}}자부터 @sanity/client는 이를 URL이 아닌 JSON 본문으로 전송하므로 스니펫도 동일하게 동작합니다.',
  /** Title of the dialog that exports the query as code snippets */
  'vision.export-query.title': '쿼리 내보내기',
  /** Note under a snippet that reads an API token, because its perspective includes drafts or releases */
  'vision.export-query.token-env-note':
    '{{perspective}} perspective는 초안 또는 릴리스 버전을 반환하며, 이는 인증된 요청만 읽을 수 있습니다. 서버에서만 SANITY_API_TOKEN을 읽기 권한이 있는 토큰으로 설정하세요.',
  /** Toast shown after the generated code was copied */
  'vision.export-types.copied': '코드가 클립보드에 복사되었습니다',
  /** Label for the button that copies the generated code */
  'vision.export-types.copy': '코드 복사',
  /** Shown in the types dialog when there is neither a schema evaluation nor a result */
  'vision.export-types.empty': '타입을 도출할 결과가 있도록 먼저 쿼리를 실행하세요.',
  /** Why the workspace schema could not be used for the types; shown under the result fallback note */
  'vision.export-types.schema-unavailable':
    '이 쿼리에 워크스페이스 스키마를 사용할 수 없습니다: {{message}}',
  /** Note shown when the types were derived from the fetched result instead of the schema */
  'vision.export-types.source.result':
    '쿼리를 워크스페이스 스키마로 평가할 수 없어 가져온 결과에서 추론했습니다.',
  /** Note shown when the types were derived from the workspace schema */
  'vision.export-types.source.schema':
    'sanity typegen과 같은 방식으로 워크스페이스 스키마에서 추론했습니다.',
  /** Shown when the schema cannot be evaluated and the shown result belongs to an older query */
  'vision.export-types.stale-result':
    '표시된 결과는 다른 쿼리 또는 params로 가져온 것입니다. 타입을 도출할 결과가 있도록 현재 쿼리를 먼저 실행하세요.',
  /** Title of the dialog exporting TypeScript types for the result */
  'vision.export-types.title-typescript': 'TypeScript 내보내기',
  /** Title of the dialog exporting a Zod schema for the result */
  'vision.export-types.title-zod': 'Zod 내보내기',
  /** Button of a library function the query does not declare, which declares it at the top */
  'vision.functions.add': '쿼리에 추가',
  /** Shown on a library function the query declares the same way */
  'vision.functions.declared': '이 쿼리에 있음',
  /** Lint action on a call of a library function the query does not declare */
  'vision.functions.editor.add-from-library': '선언하기',
  /** Note in a function's hover documentation: the API version it needs */
  'vision.functions.editor.api-version': 'API 버전 {{version}} 이상이 필요합니다',
  /** Detail of a completion for a custom function the query declares */
  'vision.functions.editor.completion-declared': '이 쿼리에 있음',
  /** Detail of a completion for a library function, which declares it too */
  'vision.functions.editor.completion-library': '내 라이브러리에서',
  /** Note in the hover documentation of a custom function the query declares */
  'vision.functions.editor.declared-on': '사용자 정의 함수, {{line}}번째 줄에서 선언됨',
  /** Note in the hover documentation of the functions that only work in delta mode */
  'vision.functions.editor.delta-only':
    'webhook과 Sanity Functions가 필터를 실행하는 delta 모드에서만 작동합니다',
  /** Button over a selected projection in the query editor, turning it into a custom function */
  'vision.functions.editor.extract': '함수로 추출',
  /** Note in the hover documentation of a library function the query does not declare */
  'vision.functions.editor.in-library': '함수 라이브러리에 있으며 이 쿼리에는 선언되지 않았습니다',
  /** Link at the end of a built-in function's hover documentation */
  'vision.functions.editor.reference': 'GROQ 함수 참조',
  /** Explanation under the library heading in the Functions panel */
  'vision.functions.library.description':
    '프로젝트의 모든 dataset에 대해 이 브라우저에 저장됩니다. 자동 완성에서 이 함수들을 제안하며, 린트는 쿼리가 호출하는 함수를 선언하도록 제안합니다.',
  /** Shown in the Functions panel while the library is empty */
  'vision.functions.library.empty':
    '쿼리에서 선언한 함수를 저장하면 다른 쿼리에서 사용할 수 있습니다.',
  /** Heading of the functions library in the Functions panel */
  'vision.functions.library.title': '라이브러리',
  /** Shown in the Functions panel while the query declares no custom functions */
  'vision.functions.query.empty':
    '쿼리 맨 위에 사용자 정의 함수를 선언하거나, author->{name} 같은 프로젝션에 커서를 놓고 편집기 위의 추출 버튼({{shortcut}})을 누르세요.',
  /** Heading of the functions the query declares in the Functions panel */
  'vision.functions.query.title': '이 쿼리에 있음',
  /** Removes a function from the library */
  'vision.functions.remove': '라이브러리에서 제거',
  /** Button of a library function the query declares differently, which puts the library's version in */
  'vision.functions.replace': '쿼리에서 교체',
  /** Accessible name of a declared function in the Functions panel, which selects it in the editor */
  'vision.functions.reveal': '편집기에서 {{name}} 표시',
  /** Button of a function the query declares that is not in the library yet */
  'vision.functions.save': '라이브러리에 저장',
  /** Shown on a function the query declares the way the library has it */
  'vision.functions.saved': '저장됨',
  /** Button of a function the query declares differently from the library's version */
  'vision.functions.update': '라이브러리 업데이트',
  /** Button over the query editor that opens the bar writing a query from a description */
  'vision.generate.button': '생성',
  /** Closes the generate query bar */
  'vision.generate.close': '닫기',
  /** Explanation under the generate query field */
  'vision.generate.description':
    'Sanity Agent Actions는 사용자의 설명과 문서 유형을 바탕으로 GROQ를 작성하고, Content Lake가 각 시도를 검사합니다. 시도할 때마다 AI 크레딧이 1개씩 사용됩니다. 이 탭의 쿼리를 대체하여 실행하며, 편집기에서 실행 취소하면 이전 쿼리로 돌아갑니다.',
  /** Shown when no query could be generated, above the reason */
  'vision.generate.failed': '쿼리를 생성할 수 없습니다',
  /** Accessible label of the description field in the generate query bar */
  'vision.generate.label': '어떤 데이터를 가져올까요?',
  /** Opens the last rejected attempt, without running it, to fix it by hand */
  'vision.generate.open-anyway': '마지막 시도 열기',
  /** Placeholder of the description field in the generate query bar */
  'vision.generate.placeholder': '성, 이름 순으로 정렬한 최근 작성자 10명',
  /** Shown while the first attempt at a query is written */
  'vision.generate.progress': '쿼리 작성 중…',
  /** Shown while a rejected attempt is retried */
  'vision.generate.progress-retry': '쿼리 수정 중 ({{max}}회 중 {{attempt}}회째 시도)…',
  /** Button generating the query */
  'vision.generate.submit': '생성',
  /** Link at the bottom of a help popover, to the docs page about what it explains */
  'vision.help.read-docs': '문서 읽기',
  /** Heading of the explanation summary an AI improvement of the query followed, in the history */
  'vision.history.ai.explanation': '설명',
  /** In a history entry, what the AI was asked when it fitted the query to the document list */
  'vision.history.ai.fit-document-list':
    '문서 보기에서 결과를 나열할 수 있도록 쿼리를 변경해 달라고 요청함',
  /** Heading of the lint findings Fix with AI was asked to fix, in the history */
  'vision.history.ai.lint-findings': 'Lint 결과',
  /** Where a lint finding Fix with AI was asked to fix is, in the history */
  'vision.history.ai.lint-location': '{{line}}행, {{column}}열',
  /** Heading of the description the user wrote for Generate query or Edit with AI, in the history */
  'vision.history.ai.prompt': '프롬프트',
  /** Heading of the explanation's suggestions an AI improvement made, in the history */
  'vision.history.ai.suggestions': '제안',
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
  'vision.history.changes-retry': '다시 시도',
  /** Above the changes of a history entry: the fetch they are compared with */
  'vision.history.compared-with': '{{time}}의 가져오기와 비교',
  /**
   * Label of the diff of the GROQ query in the changes of a history entry an AI action wrote: the
   * query the action started from, and the one it wrote
   */
  'vision.history.diff.ai-query': 'AI 적용 전후의 쿼리',
  /** Label of the diff of the GROQ params in a history entry's changes */
  'vision.history.diff.params': '매개변수',
  /** Label of the diff of the GROQ query in a history entry's changes */
  'vision.history.diff.query': '쿼리',
  /** Instead of the query diff, when the two queries only differ in whitespace and line breaks */
  'vision.history.diff.query-formatting-only': '서식만 변경됨',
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
  'vision.history.hide-hidden': '다시 숨기기',
  /** Next to a history entry's changes: the fields the diff leaves out */
  'vision.history.hiding': '{{fields}} 숨김',
  /** A history entry whose result only differs from the previous one in hidden fields */
  'vision.history.only-hidden-changed': '숨겨진 필드만 변경됨',
  /** History reason: Edit with AI changed the tab's query as the user described, and ran it */
  'vision.history.reason.ai.edit': 'AI로 편집됨',
  /** History reason: AI rewrote the query so its result lists documents, and ran it */
  'vision.history.reason.ai.fit-document-list': 'AI로 문서 목록에 맞게 업데이트됨',
  /** History reason: Fix with AI in the Lint panel fixed the query's lint findings, and ran it */
  'vision.history.reason.ai.fix-lint': 'AI로 Lint 문제 수정됨',
  /** History reason: Generate query wrote a query from the user's description, and ran it */
  'vision.history.reason.ai.generate': 'AI로 생성됨',
  /** History reason: Improve query made the explanation's suggestions to the query, and ran it */
  'vision.history.reason.ai.improve': '설명을 바탕으로 AI로 개선됨',
  /** History reason: a tab opened with a generated query fetched it */
  'vision.history.reason.generated': '생성된 쿼리',
  /** History reason: a link to the tool named a query URL, which opened in a tab and ran */
  'vision.history.reason.link': '링크 열림',
  /** History reason: a live event matched the query's sync tags */
  'vision.history.reason.live': '실시간 업데이트',
  /** History reason: the live connection asked every client to refetch */
  'vision.history.reason.live-restart': '실시간 연결 다시 시작됨',
  /** History reason: a saved query was loaded into a tab that refetches automatically */
  'vision.history.reason.load': '쿼리 불러옴',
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
  'vision.history.showing-hidden': '{{fields}} 표시 중, 기본적으로 숨겨져 있음',
  /** A history entry whose result, or the previous one, is too large to compare */
  'vision.history.too-large': '너무 커서 비교할 수 없음',
  /** A history entry whose result is the same as the previous result */
  'vision.history.unchanged': '변경 사항 없음',
  /** Shown in the Lint panel while the query has no lint findings */
  'vision.lint.empty':
    '린트 결과가 없습니다. GROQ 린터가 쿼리에서 찾은 문제는 입력하는 동안 여기에 표시되며, 항목을 선택하면 편집기에서 해당 위치가 선택됩니다.',
  /** Button in the Lint panel that fixes the listed problems with Agent Actions */
  'vision.lint.fix': 'AI로 수정',
  /** Shown when the lint problems could not be fixed, above the reason */
  'vision.lint.fix.failed': '문제를 수정할 수 없었습니다',
  /** Opens the last rejected fix, without running it, to finish by hand */
  'vision.lint.fix.open-anyway': '마지막 시도 열기',
  /** Shown while the fixed query is written */
  'vision.lint.fix.progress': '쿼리를 수정하는 중…',
  /** Button in the Lint panel when every listed problem has a suggestion, which it writes in place without Agent Actions */
  'vision.lint.fix.suggestions': '제안 적용',
  /** Where a lint finding sits in the query, shown under its message */
  'vision.lint.position': '{{line}}행, {{column}}열',
  /** Where a lint finding caused by a param's value is: the param, and the item in it (`type`, `types[1]`) */
  'vision.lint.position-param': '파라미터 · {{param}}',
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
  'vision.live.button.start': '결과의 문서가 변경될 때마다 다시 가져옵니다',
  /** Tooltip of the Stop live button, while the tab refetches automatically */
  'vision.live.button.stop':
    '결과의 문서가 변경되어도 가져오기를 중지합니다. 가져오기 버튼은 now()처럼 문서 변경과 무관한 결과를 위해 여전히 필요 시 가져옵니다',
  /** Error shown when the live connection breaks */
  'vision.live.error': '실시간 업데이트 연결이 끊어졌습니다: {{message}}',
  /** The Live fetch button while the tab refetches automatically, stopping it */
  'vision.live.stop': '실시간 중지',
  /** Button in the Mutate panel adding a mutation to the list */
  'vision.mutate.add': '변경 추가',
  /** Adds a mutation creating a document, with the type of the result's first document */
  'vision.mutate.add.create': '문서 생성',
  /** Adds a mutation deleting a document, its ID to fill in */
  'vision.mutate.add.delete': '문서 삭제',
  /** Adds a mutation deleting the documents of the shown result */
  'vision.mutate.add.delete-result': '결과에 있는 문서 삭제',
  /** Adds a mutation patching a document, its ID to fill in */
  'vision.mutate.add.patch': '문서 패치',
  /** Adds a mutation patching the documents of the shown result */
  'vision.mutate.add.patch-result': '결과에 있는 문서 패치',
  /** Shown once the mutations were applied */
  'vision.mutate.applied': undefined, // 'Applied to {{dataset}} in transaction {{transactionId}}. Documents changed: {{count}}.'
  /** Button applying the mutations a dry run showed */
  'vision.mutate.apply': '{{dataset}}에 적용',
  /** Heading of the error shown when applying the mutations failed */
  'vision.mutate.apply-failed': '변경 작업이 적용되지 않았습니다',
  /** Next to Apply while the mutations as they are have had no dry run */
  'vision.mutate.apply-needs-preview':
    '적용은 드라이 런에서 확인된 내용을 전송합니다. 먼저 드라이 런을 실행하세요.',
  /** Option giving array items without a _key one */
  'vision.mutate.auto-keys': '_key가 없는 배열 항목에 _key 추가',
  /** Under the option giving array items a _key */
  'vision.mutate.auto-keys.description':
    'Studio에서 편집하려면 모든 배열 항목에 _key가 필요합니다.',
  /** Button showing a document's changes in the dry run */
  'vision.mutate.changes': '변경 사항',
  /** Shown instead of a document's changes when they could not be loaded or rendered */
  'vision.mutate.changes-failed': '변경 사항을 표시할 수 없습니다.',
  /** Button retrying to show a document's changes */
  'vision.mutate.changes-retry': '다시 시도',
  /** What the Mutate panel does */
  'vision.mutate.description':
    'Mutations API에서 받는 형식 그대로 변경 작업을 목록으로 작성하세요: create, createOrReplace, createIfNotExists, delete, patch를 ID 또는 GROQ 쿼리로 지정할 수 있습니다. 드라이 런은 아무것도 변경하지 않고 각 문서에 어떤 일이 일어날지 보여 주며, 적용하면 사용자 계정으로 하나의 트랜잭션에서 dataset에 기록됩니다.',
  /** What the API says went wrong with one of the mutations */
  'vision.mutate.failure-item': '변경 작업 {{index}}: {{message}}',
  /** Tooltip and accessible label of the button opening the generate mutations field */
  'vision.mutate.generate.button': '변경 작업 생성',
  /** Explanation under the generate mutations field */
  'vision.mutate.generate.description':
    'Sanity Agent Actions가 사용자의 설명, 결과에 있는 문서와 그 유형을 바탕으로 변경 작업을 작성하고, 드라이 런으로 각 시도를 확인합니다. 시도할 때마다 AI 크레딧이 1개 사용됩니다. 생성된 변경 작업은 여기 있는 기존 작업을 대체하며, 실행 취소로 되돌릴 수 있습니다. 적용하기 전에는 아무것도 기록되지 않습니다.',
  /** Shown when no mutations could be generated, above the reason */
  'vision.mutate.generate.failed': '변경 작업을 생성할 수 없습니다',
  /** Accessible label of the description field in the generate mutations bar */
  'vision.mutate.generate.label': '변경 작업이 무엇을 해야 하나요?',
  /** Placeholder of the description field in the generate mutations bar */
  'vision.mutate.generate.placeholder': '결과에 있는 문서의 제목을 foobar로 변경',
  /** Shown while the first attempt at the mutations is written */
  'vision.mutate.generate.progress': '변경 작업을 작성하는 중…',
  /** Shown while an attempt the dry run turned down is retried */
  'vision.mutate.generate.progress-retry':
    '변경 작업을 수정하는 중 ({{max}}회 중 {{attempt}}회 시도)…',
  /** Under the dry run: the fields the diffs leave out */
  'vision.mutate.hiding': '변경 사항에서 {{fields}}은(는) 기록과 마찬가지로 제외됩니다.',
  /** Shown when the mutations are not valid JSON */
  'vision.mutate.invalid-json': '변경 작업이 올바른 JSON이 아닙니다: {{message}}',
  /** Shown when a mutation does not name exactly one thing to do */
  'vision.mutate.invalid-mutation':
    '변경 작업 {{index}}에는 create, createOrReplace, createIfNotExists, delete, patch 중 정확히 하나가 필요합니다.',
  /** Label of the mutations editor */
  'vision.mutate.mutations': '변경 작업',
  /** The dry run touched no documents */
  'vision.mutate.no-documents': '변경 작업이 어떤 문서에도 영향을 주지 않습니다.',
  /** Shown when the JSON is not a list of mutations */
  'vision.mutate.not-a-list':
    '뮤테이션 목록, 단일 뮤테이션 또는 뮤테이션 목록이 포함된 요청 본문을 작성하세요.',
  /** Under the dry run when it touched more documents than it compares */
  'vision.mutate.not-shown': undefined, // 'Documents also touched, not compared here: {{count}}'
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
  'vision.mutate.preview-failed': '드라이 런에 실패했습니다',
  /** Heading of the dry run's outcome */
  'vision.mutate.preview-heading': '드라이 런',
  /** Shown over a dry run made for other mutations, another dataset or other options */
  'vision.mutate.stale':
    '이 드라이 런 이후 뮤테이션, dataset 또는 옵션이 변경되었습니다. 적용하려면 다시 실행하세요.',
  /** How many documents the dry run changes and leaves as they are */
  'vision.mutate.summary': '변경됨: {{changed}} · 변경 없음: {{unchanged}}',
  /** In the Response panel: whether a cache answered the query */
  'vision.network.cache': '캐시',
  /** The API CDN answered from its cache */
  'vision.network.cache.hit': '적중',
  /** Under the details of a CDN cache hit */
  'vision.network.cache.hit-explained':
    'CDN이 캐시된 응답을 가까운 위치에서 제공했으며, 쿼리는 API에 도달하지 않았습니다.',
  /** The API CDN answered with a response this session had not seen */
  'vision.network.cache.miss': '이 세션에서 확인할 수 있는 범위에서는 미스',
  /** The API answered, which caches nothing */
  'vision.network.cache.none': '없음, API가 모든 요청에 새로운 콘텐츠로 응답합니다',
  /** In the Response panel: the round trip, from sending the query to the end of the response */
  'vision.network.end-to-end-time': '전체 소요 시간',
  /** In the Response panel: the endpoint that answered */
  'vision.network.endpoint': '응답한 곳',
  /** The live API answered */
  'vision.network.endpoint.api': 'API',
  /** The API CDN answered */
  'vision.network.endpoint.cdn': 'API CDN',
  /** In the Response panel: the time the query took on the server */
  'vision.network.execution-time': '실행 시간',
  /** In the Response panel: the HTTP method the query was sent with */
  'vision.network.method': '메서드',
  /** The query and its params went in the URL */
  'vision.network.method.get': 'GET, 쿼리와 params를 URL에 포함',
  /** The query and its params went in the request body */
  'vision.network.method.post': 'POST, 쿼리와 params를 JSON 본문으로 전송',
  /** Under the method of a POST request: why the query was not sent in the URL */
  'vision.network.method.post-explained':
    '쿼리와 params를 검색 매개변수로 만들면 {{size}}자이며, {{limit}}자부터는 API가 URL 길이를 제한하므로 @sanity/client가 JSON 본문으로 전송합니다. 옵션은 URL에 그대로 남습니다.',
  /** In the Response panel: the region the query ran in */
  'vision.network.region': '쿼리 실행 지역',
  /** The response did not say where the query ran */
  'vision.network.region.unknown': '보고되지 않음',
  /**
   * In the Response panel: the round trip and the time on the server
   * @deprecated no longer in use
   */
  'vision.network.timing': '시간',
  /** In the Response panel: the trace of the request, for Sanity support */
  'vision.network.trace': '트레이스 ID',
  /** Tooltip next to the endpoint in the Response panel while queries go to the API */
  'vision.network.use-cdn-hint': 'CDN을 통해 쿼리를 보내려면 옵션에서 API CDN 사용을 켜세요.',
  /** Names the info button that shows how to send queries through the API CDN */
  'vision.network.use-cdn-hint.label': 'API CDN 정보',
  /** Label of the browser's marker on the Response panel's globe, placed from its time zone */
  'vision.network.you': '나',
  /** Heading of the API version list's dated versions, below its Today option */
  'vision.options.api-version.dated': '날짜별 버전',
  /** Under vX in the API version list */
  'vision.options.api-version.experimental': '실험적',
  /** Under v1 in the API version list */
  'vision.options.api-version.legacy': '레거시, 권장하지 않음',
  /** Under the first option of the API version list, which is today's date */
  'vision.options.api-version.today': '오늘',
  /** Under the API version content variants need, in the API version list */
  'vision.options.api-version.variants': '변형에 필요',
  /** The first and default option of the dataset, perspective and variant menus, which follows the workspace and navbar */
  'vision.options.auto': '자동',
  /** What a picker's button shows while Auto is selected; the name is what Auto resolves to */
  'vision.options.auto.button': '자동 ({{name}})',
  /** Label of the Options field that holds the API CDN switch */
  'vision.options.caching-label': '캐싱',
  /** Under the dataset menu's Auto option: the workspace's dataset, which it follows */
  'vision.options.dataset.auto.subtitle': '워크스페이스 dataset: {{dataset}}',
  /** Shown in the dataset menu when the search matches no dataset */
  'vision.options.dataset.no-matches': '일치하는 dataset 없음',
  /** Heading of the dataset menu's datasets no workspace of this project uses */
  'vision.options.dataset.other-datasets': '기타 dataset',
  /** Placeholder of the search field at the top of the dataset menu */
  'vision.options.dataset.search-placeholder': 'dataset 검색',
  /** Heading of the dataset menu's datasets the other workspaces of this project use */
  'vision.options.dataset.workspace-datasets': '워크스페이스 dataset',
  /** Label for the "Include content source map" switch */
  'vision.options.include-source-map': '콘텐츠 소스 맵 포함',
  /** Description for the "Include content source map" switch, in its info tooltip */
  'vision.options.include-source-map.description':
    '응답에 resultSourceMap을 추가하며, 콘텐츠 소스 맵 탭에 표시됩니다.',
  /** Under the perspective menu's Auto option; the name is the navbar's perspective */
  'vision.options.perspective.auto.subtitle': 'Studio를 따름: {{name}}',
  /** Under the perspective menu's API default option while the API version does not parse */
  'vision.options.perspective.default.subtitle': 'API 버전의 기본값에 따름',
  /**
   * Under the perspective menu's API default option: the perspective the API applies to a query
   * without one, for the selected API version
   */
  'vision.options.perspective.default.subtitle-for-version':
    'API 버전 {{apiVersion}}에서의 기본값: {{perspective}}',
  /** Names the help button beside the perspective menu, which explains perspectives */
  'vision.options.perspective.help': 'perspective 정보',
  /** Heading of the perspective menu's group of perspectives only Vision offers */
  'vision.options.perspective.more': '더 많은 perspective',
  /** Shown in the perspective menu when the search matches no perspective */
  'vision.options.perspective.no-matches': '일치하는 perspective 없음',
  /**
   * Notice in Options while the API version is too old for any perspective, so queries go out
   * without one. The perspective is named as the perspective select names it; the required
   * version is the first one that takes perspectives.
   */
  'vision.options.perspective.not-sent':
    '{{perspective}} perspective가 전송되지 않습니다. API 버전 {{apiVersion}}은(는) perspective를 지원하지 않으므로 쿼리가 perspective 없이 실행됩니다. 적용하려면 {{requiredApiVersion}} 이상을 사용하세요.',
  /**
   * Notice in Options while the API version is too old for release perspectives (a pinned
   * release, scheduled drafts), so queries go out without a perspective. The required version is
   * the first one that takes releases in a perspective.
   */
  'vision.options.perspective.not-sent-release':
    '{{perspective}} perspective가 전송되지 않습니다. API 버전 {{apiVersion}}은(는) 릴리스 perspective를 지원하지 않으므로 쿼리가 perspective 없이 실행됩니다. 적용하려면 {{requiredApiVersion}} 이상을 사용하세요.',
  /** Under the perspective menu's raw option */
  'vision.options.perspective.raw.subtitle': '초안과 버전을 포함해 저장된 그대로의 모든 문서',
  /** Placeholder of the search field at the top of the perspective menu */
  'vision.options.perspective.search-placeholder': 'perspective 검색',
  /** Label of the switch that sends queries to the API CDN */
  'vision.options.use-cdn': 'API CDN 사용',
  /** Note in the API CDN switch's info tooltip while the studio signs in with a cookie */
  'vision.options.use-cdn.anonymous':
    '이 Studio는 쿠키로 로그인하는데, API CDN은 쿠키를 받지 않습니다. 따라서 익명 방문자에게 응답하듯 공개 dataset에 표시되는 내용으로 응답합니다.',
  /**
   * Why the API CDN is asked for but not used: the perspective is the one the perspective
   * select shows, such as "Global (drafts)"
   */
  'vision.options.use-cdn.blocked':
    'API CDN은 초안이나 릴리스를 제공하지 않으므로 {{perspective}} perspective를 사용하는 쿼리는 API로 전송됩니다. published 또는 raw에서는 CDN을 사용합니다.',
  /** Heading of the notice shown while the perspective keeps queries off the API CDN */
  'vision.options.use-cdn.blocked.title': '쿼리가 CDN이 아닌 API로 전송됩니다',
  /** Description of the API CDN switch, in its info tooltip */
  'vision.options.use-cdn.description':
    '@sanity/client의 useCdn: true처럼 쿼리를 API CDN으로 보냅니다. published 및 raw perspective에서만 적용되며, 초안과 릴리스는 항상 API로 전송됩니다. 응답은 최대 1분간 캐시되며, 캐시에서 온 응답은 Response 패널에 표시됩니다.',
  /** The short line under the API CDN switch; the rest is in its tooltip */
  'vision.options.use-cdn.summary': '캐시된 응답, published 및 raw용',
  /** Button in the API CDN notice switching the tab to the published perspective */
  'vision.options.use-cdn.use-published': 'published perspective 사용',
  /** Label of the variant field */
  'vision.options.variant-label': '변형',
  /** Under the variant menu's Auto option; the name is the navbar's variant */
  'vision.options.variant.auto.subtitle': 'Studio를 따름: {{name}}',
  /** Under the variant menu's Auto option while the navbar has no variant selected */
  'vision.options.variant.auto.subtitle-none': 'Studio를 따르며, 선택된 변형이 없습니다',
  /** Variant option sending no variant */
  'vision.options.variant.none': '없음',
  /** Under the variant menu's None option */
  'vision.options.variant.none.subtitle': '변형 없이 쿼리',
  /**
   * Accessible name of the chip in the request column's action bar while the tab queries another
   * dataset than the workspace; the chip shows a database icon and the dataset name
   */
  'vision.overrides.dataset.button': 'Dataset {{dataset}}',
  /** Tooltip of the dataset override chip */
  'vision.overrides.dataset.tooltip':
    'Dataset {{dataset}}은(는) 워크스페이스 dataset {{workspaceDataset}}과(와) 다릅니다. 옵션에서 변경하려면 선택하세요.',
  /**
   * Accessible name of the chip in the request column's action bar while the tab's perspective
   * differs from the navbar's; the chip shows the perspective menu's icon and the perspective name
   */
  'vision.overrides.perspective.button': 'Perspective {{perspective}}',
  /** Tooltip of the perspective override chip; both names as the perspective select shows them */
  'vision.overrides.perspective.tooltip':
    'Perspective {{perspective}}은(는) 전역 perspective {{globalPerspective}}과(와) 다릅니다. 옵션에서 변경하려면 선택하세요.',
  /** Chip in the request column's action bar while the tab sends no variant but the navbar has one */
  'vision.overrides.variant.button': '변형 없음',
  /** Tooltip of the variant override chip */
  'vision.overrides.variant.tooltip':
    '쿼리가 변형을 보내지 않으며, 이는 전역 변형 {{variant}}과(와) 다릅니다. 옵션에서 변경하려면 선택하세요.',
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
  /** Label of the Lint tab when the query has findings. `count` is how many */
  'vision.panel.lint-count': undefined, // 'Lint ({{count}})'
  /** Label of the Mutate tab in the response panel, which runs and applies mutations */
  'vision.panel.mutate': '변형',
  /** Label of the "Options" panel in the request column */
  'vision.panel.options': '옵션',
  /** Label of the "Response" tab in the response panel */
  'vision.panel.response': '응답',
  /** Label of the "Content Source Map" tab in the response panel */
  'vision.panel.source-map': 'Content Source Map',
  /** Button adding an item to a list param in the params form */
  'vision.params-form.add-item': '항목 추가',
  /** Placeholder of a params form field that takes any JSON value */
  'vision.params-form.any-placeholder': '모든 JSON 값. 그 외 텍스트는 문자열로 전송됩니다',
  /** Accessible label of the button setting a param the query treats as optional to null */
  'vision.params-form.clear': '${{name}}을(를) null로 설정',
  /** Accessible label of the info icon showing a params form field's type and usages */
  'vision.params-form.details': '${{name}} 정보',
  /** Shown in the params form when the query uses no params */
  'vision.params-form.empty':
    '쿼리에서 사용하는 파라미터가 없습니다. 쿼리의 각 $name에 대해 여기에 필드가 표시됩니다.',
  /** Shown in the params form while the params JSON cannot be parsed */
  'vision.params-form.invalid-json':
    '파라미터가 올바른 JSON이 아닙니다. JSON 보기에서 수정한 후 여기서 편집하세요.',
  /** A boolean param's value is not true or false; it is sent anyway */
  'vision.params-form.invalid.boolean': 'true 또는 false가 아닙니다. {{value}}(으)로 전송됩니다',
  /** A document type param's value is not a document type of the workspace; it is sent anyway */
  'vision.params-form.invalid.document-type':
    '이 워크스페이스의 문서 유형이 아닙니다. 그대로 전송됩니다',
  /** A whole number param (a slice bound, a count, a field of whole numbers) holds a fraction */
  'vision.params-form.invalid.integer': '정수가 아닙니다. 그대로 전송됩니다',
  /** A list param's value is not a list; it is sent anyway */
  'vision.params-form.invalid.list': '목록이 아닙니다. {{value}}(으)로 전송됩니다',
  /** A number param's value is above the largest value the query or the schema takes */
  'vision.params-form.invalid.max': '{{max}}보다 큽니다. 그대로 전송됩니다',
  /** A number param's value is below the smallest value the query or the schema takes */
  'vision.params-form.invalid.min': '{{min}}보다 작습니다. 그대로 전송됩니다',
  /** A number param's value is not a number; it is sent anyway */
  'vision.params-form.invalid.number': '숫자가 아닙니다. 텍스트로 전송됩니다',
  /** A param's value is not one of the values the schema allows; it is sent anyway */
  'vision.params-form.invalid.option': '알려진 값이 아닙니다. 그대로 전송됩니다',
  /** A text param's value is not text; it is sent anyway */
  'vision.params-form.invalid.string': '텍스트가 아닙니다. {{value}}(으)로 전송됩니다',
  /** Accessible label of an item input of a list param in the params form */
  'vision.params-form.item-label': '${{name}}, 항목 {{index}}',
  /** Placeholder of an item input of a list param in the params form */
  'vision.params-form.item-placeholder': '항목',
  /**
   * Shown under a list param in the Form view when it has more items than the form renders.
   * Switch to the JSON view to edit the rest.
   */
  'vision.params-form.list-truncated': undefined, // 'Showing the first {{shown}} of {{count}} items. Switch to JSON to edit the rest.'
  /** Shown in the params form when the workspace schema could not be read */
  'vision.params-form.no-schema':
    '유형은 쿼리만으로 결정됩니다. 워크스페이스 스키마를 읽을 수 없습니다.',
  /** Shown in the params form while the params JSON is valid but not an object, such as a list; fields would replace it */
  'vision.params-form.not-an-object':
    'params가 JSON 객체가 아니므로 {}로 전송됩니다. 여기에서 편집하려면 JSON 보기에서 객체로 변경하세요.',
  /** Placeholder of a params form field without a value, and the state of an unset boolean */
  'vision.params-form.not-set': '설정되지 않음',
  /** Placeholder of a params form field whose param is null; typing sends text instead */
  'vision.params-form.null': 'null',
  /** Accessible label of the preview of an object param, which opens a dialog to edit its keys */
  'vision.params-form.object.edit': '{{name}} 편집',
  /** In the dialog of an object param whose keys are neither read by the query nor set */
  'vision.params-form.object.empty':
    '쿼리가 이 param의 키를 읽지 않습니다. params JSON을 사용하여 키를 추가하세요.',
  /** Button removing a param the query does not use from the params */
  'vision.params-form.remove': '제거',
  /** Button removing every param the query does not use from the params */
  'vision.params-form.remove-all': '모두 제거',
  /** Accessible label of the button removing an item from a list param */
  'vision.params-form.remove-item': '항목 제거',
  /** Tooltip of the alert icon of a params form field whose param has no value */
  'vision.params-form.required': '이 param에 값이 있을 때까지 쿼리가 실패합니다',
  /** Shown in the params form when the query does not parse */
  'vision.params-form.syntax-error':
    '쿼리를 구문 분석할 수 없으므로 params가 유형 없이 표시됩니다.',
  /** In the details tooltip of a params form field: the type of value the query expects */
  'vision.params-form.type-detail': '유형: {{type}}',
  /** Type hint of a params form field: any JSON value */
  'vision.params-form.type.any': '모든 JSON 값',
  /** Type hint of a params form field: true or false */
  'vision.params-form.type.boolean': 'true 또는 false',
  /** Type hint of a params form field: an ISO 8601 date and time */
  'vision.params-form.type.datetime': '날짜 및 시간 (ISO 8601)',
  /** Type hint of a params form field: a document ID */
  'vision.params-form.type.document-id': '문서 ID',
  /** Type hint of a params form field: one of the workspace's document types */
  'vision.params-form.type.document-type': '문서 유형',
  /** Type hint of a params form field: a whole number */
  'vision.params-form.type.integer': '정수',
  /** Type hint of a params form field: a list of values */
  'vision.params-form.type.list': '목록, 각 항목은 {{type}}',
  /** Type hint of a params form field: a number with a largest value */
  'vision.params-form.type.max': '{{type}}, 최대 {{max}}',
  /** Type hint of a params form field: a number with a smallest value */
  'vision.params-form.type.min': '{{type}}, 최소 {{min}}',
  /** Type hint of a params form field: a number */
  'vision.params-form.type.number': '숫자',
  /** Type hint of a params form field: an object whose keys the query reads */
  'vision.params-form.type.object': '객체',
  /** Type hint of a params form field: one of the values the schema allows */
  'vision.params-form.type.options': undefined, // '{{type}}, one of {{count}} values'
  /** Type hint of a params form field: a number between a smallest and a largest value */
  'vision.params-form.type.range': '{{type}}, {{min}}에서 {{max}}까지',
  /** Type hint of a params form field: text */
  'vision.params-form.type.string': '텍스트',
  /** Accessible label of the info icon by the unused params heading, about where types come from */
  'vision.params-form.types-details': '파라미터 유형 정보',
  /** Heading of the params the query does not use, listed in the params form */
  'vision.params-form.unused': '쿼리에서 사용되지 않음',
  /** Before the expressions that use a param, in the params form */
  'vision.params-form.used-in': '사용 위치',
  /** Accessible label of the `…` menu next to the params view tabs */
  'vision.params.actions': '파라미터 작업',
  /** Accessible label of the button next to the params view tabs that copies the params */
  'vision.params.copy': '파라미터 복사',
  /** Accessible name of the params JSON editor */
  'vision.params.editor': '쿼리 파라미터, JSON',
  /** Menu item in the params `…` menu exporting TypeScript types for the params */
  'vision.params.export-typescript': 'TypeScript 내보내기…',
  /** Tooltip of the params export menu items when the query uses no params */
  'vision.params.export-unavailable': '이 쿼리는 타입을 내보낼 파라미터를 사용하지 않습니다',
  /** Menu item in the params `…` menu exporting a Zod schema for the params */
  'vision.params.export-zod': 'Zod 내보내기…',
  /** Note at the top of the dialog exporting types for the params */
  'vision.params.export.source':
    '파라미터 폼이 타입을 지정하는 방식과 동일하게, 쿼리가 각 파라미터를 사용하는 방식과 워크스페이스 스키마를 기준으로 추론되었습니다.',
  /** Shown in the params export dialog when the workspace schema could not be read */
  'vision.params.export.source-no-schema':
    '쿼리가 각 파라미터를 사용하는 방식으로 추론되었습니다. 워크스페이스 스키마를 읽을 수 없어, 필드와 비교되는 파라미터는 쿼리에서 알 수 있는 범위까지만 타입이 지정됩니다.',
  /** Caution in the params export dialog when the query does not parse */
  'vision.params.export.syntax-error':
    '쿼리를 파싱할 수 없으므로, 파싱될 때까지 파라미터는 unknown 타입으로 지정됩니다.',
  /** Title of the dialog exporting TypeScript types for the params */
  'vision.params.export.title-typescript': '파라미터를 TypeScript로 내보내기',
  /** Title of the dialog exporting a Zod schema for the params */
  'vision.params.export.title-zod': '파라미터를 Zod로 내보내기',
  /** Accessible label of the button next to the params view menu that reformats the params JSON */
  'vision.params.format': '파라미터 서식 지정',
  /** Accessible label of the params view dropdown, with the view it shows such as JSON */
  'vision.params.view.button': '파라미터 편집 방식: {{view}}',
  /** Menu item editing the params as a form inferred from the query */
  'vision.params.view.form': '폼',
  /** Menu item editing the params as JSON */
  'vision.params.view.json': 'JSON',
  /** Accessible label of the menu switching how the params are edited */
  'vision.params.view.label': '파라미터 편집 방식',
  /** Toast shown after a query URL was pasted and loaded into the tab */
  'vision.paste.parsed': '붙여넣은 URL에서 쿼리를 불러왔습니다',
  /** Toast shown after a curl command for a query was pasted and loaded into the tab */
  'vision.paste.parsed-curl': '붙여넣은 cURL 명령에서 쿼리를 불러왔습니다',
  /** Toast shown when a pasted URL used a content variant the tab does not send */
  'vision.paste.unavailable-variant':
    '붙여넣은 URL은 "{{variant}}" 변형을 사용했습니다. 이 변형으로 쿼리를 실행하려면 탐색 모음에서 선택하세요.',
  /** Toast shown when the dataset of a pasted URL is not available here */
  'vision.paste.unknown-dataset':
    '붙여넣은 URL의 dataset "{{dataset}}"을(를) 여기서 사용할 수 없어 현재 dataset을 유지합니다.',
  /** Toast shown when the perspective of a pasted URL cannot be used */
  'vision.paste.unsupported-perspective':
    '붙여넣은 URL의 perspective는 여기서 지원되지 않아 현재 perspective를 유지합니다.',
  /** Toast shown when a pasted URL used a content variant, but this workspace has variants switched off */
  'vision.paste.variants-disabled':
    '붙여넣은 URL은 "{{variant}}" 버전을 사용했지만, 이 워크스페이스는 버전 기능이 꺼져 있어 해당 버전 없이 쿼리를 실행합니다.',
  /** Accessible label for the query actions menu */
  'vision.query.actions': '쿼리 작업',
  /** Tooltip when automatic refetching is not available for the API version */
  'vision.query.auto-refetch.unsupported':
    '자동 다시 가져오기는 API 버전 v2021-03-25 이상이 필요합니다.',
  /** Accessible label of the button in the query editor's corner that copies the query */
  'vision.query.copy': '쿼리 복사',
  /** Accessible name of the query editor */
  'vision.query.editor': 'GROQ 쿼리',
  /** Menu item opening the export query dialog */
  'vision.query.export': '쿼리 내보내기…',
  /** Accessible label of the button in the query editor's corner that reformats the query */
  'vision.query.format': '쿼리 서식 지정',
  /** Toast shown when the query could not be reformatted */
  'vision.query.prettify.failed': '쿼리 서식을 지정할 수 없습니다',
  /** The Fetch button while a fetch is running, stopping it; paired with Stop live */
  'vision.query.stop': '중지',
  /** Tooltip and accessible label of the Stop button, which stops the running fetch only */
  'vision.query.stop.description': '가져오기 중지',
  /**
   * Button next to Fetch in the classic tool that switches to the redesigned one
   * @deprecated no longer in use
   */
  'vision.redesign.try': '새 디자인 사용해 보기',
  /**
   * Tooltip of the button next to Fetch in the classic tool that switches to the redesign
   * @deprecated no longer in use
   */
  'vision.redesign.try.description':
    '베타 버전인 새 디자인의 Vision으로 전환합니다. 사이드바에서 언제든지 다시 전환할 수 있습니다.',
  /** Empty state of the response panel before anything was fetched */
  'vision.response.empty': '아직 가져온 항목이 없습니다',
  /** Label for the payload size in the response tab */
  'vision.response.payload-size': '페이로드 크기',
  /** Label for the sync tags in the response tab */
  'vision.response.sync-tags': '동기화 태그',
  /** Shown when the response carried no sync tags */
  'vision.response.sync-tags.none': '응답에 동기화 태그가 없습니다',
  /** Tooltip of a sync tag that stands for the whole of another dataset, read through a cross-dataset reference */
  'vision.response.sync-tags.other-dataset':
    '이 태그는 교차 dataset 참조를 통해 읽은 dataset “{{dataset}}” 전체를 포함합니다. Sanity Live 또는 라이브 가져오기를 사용하면 해당 dataset의 모든 변경이 다시 가져오기를 트리거합니다.',
  /** Under the sync tags when some of them stand for nothing the lookup could find */
  'vision.response.sync-tags.partly-resolved': undefined, // '{{count}} of {{total}} sync tags could not be resolved and are shown as they came.'
  /** Under the sync tags when looking up what they stand for failed */
  'vision.response.sync-tags.resolve-failed': '동기화 태그를 확인할 수 없습니다: {{message}}',
  /** Under the sync tags while the lookup of what they stand for is running */
  'vision.response.sync-tags.resolving': '동기화 태그 확인 중…',
  /** Tooltip of the Sync tags label while it shows what the tags stand for */
  'vision.response.sync-tags.show-raw': '동기화 태그를 원본 그대로 표시',
  /** Tooltip of the Sync tags label while it shows the tags as they came */
  'vision.response.sync-tags.show-resolved': '동기화 태그가 나타내는 대상 표시',
  /** Tooltip of a sync tag the lookup could not resolve */
  'vision.response.sync-tags.unresolved':
    '확인되지 않음: 쿼리가 비교하거나 읽는 유형, 슬러그, 문서 또는 dataset 중 조회의 {{budget}}회 탐색 내에서 이 태그에 해당하는 것이 없습니다.',
  /** Tooltip of the sync tag that stands for the whole dataset, the `*` or `ALL` tag */
  'vision.response.sync-tags.wildcard':
    '이 태그는 전체 dataset을 포함합니다. Sanity Live 또는 라이브 가져오기를 사용하면 dataset의 모든 변경이 다시 가져오기를 트리거합니다.',
  /** Under the query URL when the request went out as a POST body rather than that URL */
  'vision.response.url.sent-as-post':
    'POST 본문으로 전송됨: 쿼리와 매개변수가 URL에 담기에는 너무 길어 @sanity/client가 JSON으로 전송했습니다. 이 URL을 Vision에 붙여넣어도 쿼리가 로드됩니다.',
  /** Toast shown after the whole result was copied from the result tree or graph */
  'vision.result.copied': '결과가 클립보드에 복사되었습니다',
  /** Toast shown after a value in the result was copied, with its path such as [0].author.name */
  'vision.result.copied-value': '{{path}}을(를) 복사했습니다',
  /**
   * Button in the result's action bar copying the result as JSON
   * @deprecated no longer in use
   */
  'vision.result.copy': '결과 복사',
  /** Button next to each property in the result tree, copying its value */
  'vision.result.copy-value': '값 복사',
  /** Toast confirming the document list copied a document's ID */
  'vision.result.documents.copied-id': '{{id}}을(를) 복사했습니다',
  /** Button on a row of the document list copying the document's ID */
  'vision.result.documents.copy-id': 'ID 복사',
  /** Empty state of a document list whose result lists no documents */
  'vision.result.documents.empty': '결과에 문서가 없습니다',
  /** Button in the document list that has Agent Actions change the query for the list to show it */
  'vision.result.documents.fit': 'AI로 쿼리 업데이트',
  /** Shown beside the button over a list whose rows lack attributes the list shows, which it names */
  'vision.result.documents.fit.description':
    '이 행에는 {{fields}}이(가) 없습니다. Agent Actions가 필터와 주석을 유지한 채 쿼리에 해당 항목을 추가할 수 있으며, 시도할 때마다 AI 크레딧이 1개 사용됩니다.',
  /** Shown under the expected shape when the result is not a document list */
  'vision.result.documents.fit.description-invalid':
    'Agent Actions가 필터와 주석을 유지한 채 문서를 나열하도록 쿼리를 변경할 수 있으며, 시도할 때마다 AI 크레딧이 1개 사용됩니다.',
  /** Shown when the query could not be changed for the document list, above the reason */
  'vision.result.documents.fit.failed': '쿼리를 업데이트하지 못했습니다',
  /** Shown while the first attempt at the query for the document list is written */
  'vision.result.documents.fit.progress': '목록용 쿼리를 업데이트하는 중…',
  /** Shown when some items of the result have no _id, with how many and how many items there are */
  'vision.result.documents.invalid.missing-id': undefined, // '{{count}} of {{total}} items have no _id, so Documents cannot list them. _id is required. _type, title, subtitle and media are optional. Expected shape:'
  /** Shown when the result is not an array, so Documents cannot list it */
  'vision.result.documents.invalid.not-array':
    '이 결과는 배열이 아니므로 Documents에서 나열할 수 없습니다. _id는 필수입니다. _type, title, subtitle, media는 선택 사항입니다. 예상 형태:',
  /** Button on a row of the document list opening the document in a new browser tab */
  'vision.result.documents.open-new-tab': '새 탭에서 열기',
  /** Tooltip and accessible label of the button after an `_id` or `_ref` in the result tree, opening that document */
  'vision.result.edit-document': '문서 편집',
  /** Accessible name of the read-only editor showing the result as JSON */
  'vision.result.editor': '결과, JSON',
  /** Empty state of the result view */
  'vision.result.empty': '쿼리를 실행하면 여기에 결과가 표시됩니다',
  /** Menu item saving the result as a CSV file */
  'vision.result.export-csv': 'CSV로 저장…',
  /** Menu item saving the result as a JSON file */
  'vision.result.export-json': 'JSON으로 저장…',
  /** Menu item opening the TypeScript export dialog */
  'vision.result.export-typescript': 'TypeScript 내보내기…',
  /** Menu item opening the Zod export dialog */
  'vision.result.export-zod': 'Zod 내보내기…',
  /** Button on a graph node hiding the objects and arrays it holds */
  'vision.result.graph.collapse': '포함된 항목 숨기기',
  /** Button on a collapsed graph node showing the objects and arrays it holds again */
  'vision.result.graph.expand': undefined, // 'Show the {{count}} objects and arrays it holds'
  /** Button fitting the whole graph in view */
  'vision.result.graph.fit': '화면에 맞추기',
  /** Accessible label of the graph, saying how to move around in it */
  'vision.result.graph.label':
    '결과 그래프: 드래그하여 이동, 스크롤하여 확대/축소. 포커스된 상태에서는 화살표 키로 이동, + 및 -로 확대/축소, 0으로 화면 맞춤',
  /** Ends the note on a graph that leaves part of this result out */
  'vision.result.graph.left-out-hint': '트리 및 JSON 보기에서는 모든 내용을 볼 수 있습니다.',
  /** The last row of a graph node with more entries than it lists */
  'vision.result.graph.more': undefined, // '… {{count}} more'
  /** Note on a graph of a result with more objects and arrays than it draws */
  'vision.result.graph.node-limit': '처음 {{nodes}}개의 객체와 배열만 표시됩니다.',
  /**
   * Note on a graph whose objects or arrays have more entries than it lists; the nodes are the
   * ones in this result, each with its number of entries
   */
  'vision.result.graph.partial': '{{nodes}}에 대해 처음 {{rows}}개의 항목만 나열됩니다.',
  /** After the objects and arrays the note names, how many more list only their first entries */
  'vision.result.graph.partial.more': undefined, // 'and {{count}} more'
  /** An object or array in the note, with how many entries it has (always more than listed) */
  'vision.result.graph.partial.node': '{{name}} (항목 {{entries}}개)',
  /** Title of the graph node of the result itself */
  'vision.result.graph.root': '결과',
  /** Button zooming into the graph */
  'vision.result.graph.zoom-in': '확대',
  /** Button zooming out of the graph */
  'vision.result.graph.zoom-out': '축소',
  /** Tooltip and accessible label of the result header's menu of export and save options */
  'vision.result.more-actions': '더 보기',
  /** Accessible label of the result view dropdown, with the view it shows such as JSON */
  'vision.result.view.button': '결과 보기: {{view}}',
  /** View listing a result shaped `*[]{_id, _type, title?, subtitle?, media?}` as document previews */
  'vision.result.view.documents': '문서',
  /** View showing the result as a graph of its objects and arrays */
  'vision.result.view.graph': '그래프',
  /** View showing the result as indented JSON text, to select and copy from */
  'vision.result.view.json': 'JSON',
  /** Accessible label of the menu that switches how the result shows */
  'vision.result.view.label': '결과 보기',
  /** View showing the result as a tree to browse */
  'vision.result.view.tree': '트리',
  /** Empty state of the Shared tabs and Restore tabs drawers when the search matches nothing */
  'vision.saved.empty-search': '검색과 일치하는 탭이 없습니다',
  /** Toast shown when a shared link names an API version that does not exist */
  'vision.saved.link-invalid-api-version':
    '이 공유 링크를 열 수 없습니다: "{{apiVersion}}"은(는) 유효한 API 버전이 아닙니다.',
  /** Toast shown when a shared link has a parameter whose value is not valid JSON */
  'vision.saved.link-invalid-params':
    '이 공유 링크를 열 수 없습니다: "{{param}}" 매개변수의 값이 유효한 JSON이 아닙니다.',
  /** Toast shown when a shared link carries no query */
  'vision.saved.link-missing-query': '이 공유 링크를 열 수 없습니다: 쿼리가 없습니다.',
  /** Toast shown when a shared link is not the URL of a Content Lake query */
  'vision.saved.link-not-a-query-url': '이 공유 링크를 열 수 없습니다: 쿼리의 URL이 아닙니다.',
  /** Menu item loading a shared tab into the active tab */
  'vision.saved.load-in-current-tab': '현재 탭에 불러오기',
  /** Menu item opening a shared tab in a new tab */
  'vision.saved.open-in-new-tab': '새 탭에서 열기',
  /** Toast shown when saved queries were opened as tabs, which happens once in each browser */
  'vision.saved.opened-as-tabs': undefined, // 'Saved queries opened as tabs: {{count}}'
  /** Menu item renaming a shared tab */
  'vision.saved.rename': '이름 바꾸기',
  /** Toast shown when an opened shared tab used a content variant the tab does not send */
  'vision.saved.unavailable-variant':
    '이 공유 탭은 "{{variant}}" 변형을 사용했습니다. 해당 변형으로 쿼리를 실행하려면 탐색 모음에서 선택하세요.',
  /** Toast shown when an opened shared tab names a dataset that is not available here */
  'vision.saved.unknown-dataset':
    '이 공유 탭의 dataset "{{dataset}}"은(는) 여기에서 사용할 수 없어 현재 dataset을 유지합니다.',
  /** Toast shown when an opened shared tab used a content variant, but this workspace has variants switched off */
  'vision.saved.variants-disabled':
    '이 공유 탭은 "{{variant}}" 변형을 사용했지만 이 워크스페이스에서는 변형이 꺼져 있어 변형 없이 쿼리가 실행됩니다.',
  /** Completion detail of a document type name without a title, in `_type == "…"` */
  'vision.schema.editor.document-type': '문서 유형',
  /** Under a field's type in its completion info and hover: the schema types that declare it */
  'vision.schema.editor.field-of': '{{types}}의 필드',
  /** Link at the end of an operator's hover documentation in the query editor */
  'vision.schema.editor.operator-reference': 'GROQ 연산자 참조',
  /** Under a param's type in its hover, when the params give it no value yet */
  'vision.schema.editor.param-not-set':
    '아직 params에 값이 없습니다. 쿼리에서 사용하는 방식을 기준으로 예상된 값입니다',
  /** Under a param's type in its hover: the type is its value in the params */
  'vision.schema.editor.param-value': 'params에 지정된 값',
  /** Completion detail of the fields every document or reference has (`_id`, `_ref`) */
  'vision.schema.editor.system-field': '시스템 필드',
  /** Explains the settings that switch Vision's AI features off */
  'vision.settings.ai.description':
    '이 기능은 Sanity Agent Actions로 작성하며 조직의 AI 크레딧을 사용합니다. 원하지 않는 기능은 끄세요. 선택 사항은 이 브라우저에 저장됩니다.',
  /** Switch in the settings for editing queries with Agent Actions */
  'vision.settings.ai.edit-query': '쿼리 편집',
  /** Description of the switch for editing queries with Agent Actions */
  'vision.settings.ai.edit-query.description': '편집은 설명하신 대로 쿼리를 수정합니다.',
  /** Switch in the settings that turns every AI feature on or off */
  'vision.settings.ai.enabled': 'AI 기능 사용',
  /** Switch in the settings for explaining queries with Agent Actions */
  'vision.settings.ai.explain-query': '쿼리 설명',
  /** Description of the switch for explaining queries with Agent Actions */
  'vision.settings.ai.explain-query.description':
    'Explain 패널에서 "Explain this to me"로 설명합니다. 쿼리 플랜은 계속 사용할 수 있습니다.',
  /** Switch in the settings for fixing lint problems with Agent Actions */
  'vision.settings.ai.fix-lint': '린트 문제 수정',
  /** Description of the switch for fixing lint problems with Agent Actions */
  'vision.settings.ai.fix-lint.description':
    'Lint 패널의 "Fix with AI"는 린터가 찾은 문제를 수정합니다.',
  /** Switch in the settings for generating mutations with Agent Actions */
  'vision.settings.ai.generate-mutations': '뮤테이션 생성',
  /** Description of the switch for generating mutations with Agent Actions */
  'vision.settings.ai.generate-mutations.description':
    'Mutate 패널의 "Generate"는 설명을 바탕으로 뮤테이션을 작성합니다.',
  /** Switch in the settings for generating queries with Agent Actions */
  'vision.settings.ai.generate-query': '쿼리 생성',
  /** Description of the switch for generating queries with Agent Actions */
  'vision.settings.ai.generate-query.description': 'Generate는 설명을 바탕으로 쿼리를 작성합니다.',
  /** Title of the settings that switch Vision's AI features off */
  'vision.settings.ai.title': 'AI 기능',
  /** Button in the settings dialog that clears the stored state */
  'vision.settings.clear-storage': '저장소 지우기',
  /** Confirmation button for clearing the storage */
  'vision.settings.clear-storage.confirm': '예, 저장소 지우기',
  /** Explanation of what clearing the storage does */
  'vision.settings.clear-storage.description':
    '이 브라우저에서 함수 라이브러리와 닫은 탭을 삭제하고, 열려 있는 탭과 이 기본값을 초기화합니다. 공유된 탭은 유지됩니다.',
  /** Toast shown after the storage was cleared */
  'vision.settings.clear-storage.success': '저장소를 지웠습니다',
  /** Explanation at the top of the settings dialog */
  'vision.settings.description': '새 탭의 기본값입니다. 열려 있는 탭은 자체 옵션을 유지합니다.',
  /** Switch in the settings that reformats a prettified query when the query editor is resized */
  'vision.settings.editor.auto-format-on-resize': '크기 조정 시 GROQ 자동 서식',
  /** Description of the switch that reformats a prettified query when the query editor is resized */
  'vision.settings.editor.auto-format-on-resize.description':
    '쿼리 에디터의 너비가 늘어나거나 줄어들면 Prettify로 정리된 쿼리가 새 너비에 맞게 다시 정리됩니다. 직접 서식을 지정한 쿼리는 그대로 유지됩니다.',
  /** Title of the settings section about the query editor */
  'vision.settings.editor.title': '쿼리 편집기',
  /** Explains the settings that pick the snippets of the Export query dialog and their order */
  'vision.settings.export-snippets.description':
    '쿼리 내보내기 대화상자에서 제공하는 스니펫이며, 이 순서대로 탭으로 표시됩니다. 사용하지 않는 항목은 끄세요. 선택 사항은 이 브라우저에 저장됩니다.',
  /** Accessible label of the button that moves an export snippet one tab later */
  'vision.settings.export-snippets.move-down': '{{snippet}} 아래로 이동',
  /** Accessible label of the button that moves an export snippet one tab earlier */
  'vision.settings.export-snippets.move-up': '{{snippet}} 위로 이동',
  /** Button that shows every export snippet again, in the default order */
  'vision.settings.export-snippets.reset': '기본값으로 재설정',
  /** Title of the settings that pick the snippets of the Export query dialog */
  'vision.settings.export-snippets.title': '내보내기 스니펫',
  /** Explains the setting listing the fields left out of History diffs */
  'vision.settings.history-diff.description':
    '한 줄에 필드 경로 하나씩 입력하세요. 경로는 결과의 어떤 깊이에서든 일치하므로 _rev를 입력하면 결과에 있는 모든 문서의 리비전이 숨겨집니다. 각 diff에서는 여전히 표시할 수 있습니다.',
  /** Button restoring the default fields left out of History diffs */
  'vision.settings.history-diff.reset': '기본값으로 재설정',
  /** Label of the setting listing the fields left out of History diffs */
  'vision.settings.history-diff.title': '기록 diff에서 숨길 필드',
  /** Switch in the settings that lets the Sync tags row show what each tag stands for */
  'vision.settings.response.resolve-sync-tags': '동기화 태그 확인',
  /** Description of the switch that lets the Sync tags row show what each tag stands for */
  'vision.settings.response.resolve-sync-tags.description':
    '응답 패널의 각 동기화 태그가 나타내는 문서(모든 문서, 타입, ID 또는 슬러그)를 표시합니다. 동기화 태그를 클릭하면 원래 태그 상태로 전환됩니다. 문서를 찾기 위해 응답을 받아온 dataset에 몇 가지 추가 쿼리를 보냅니다.',
  /** Title of the settings section about the Response panel */
  'vision.settings.response.title': '응답 패널',
  /** Switch in the settings that turns the Content Source Map features on */
  'vision.settings.source-map.enabled': 'Content Source Map 기능',
  /** Description of the switch in the settings that turns the Content Source Map features on */
  'vision.settings.source-map.enabled.description':
    '"콘텐츠 소스 맵 포함" 옵션과 Content Source Map 탭을 표시합니다. 꺼져 있는 동안에는 쿼리와 쿼리 내보내기 스니펫이 소스 맵을 요청하지 않습니다.',
  /** Label of the setting picking the `resultSourceMap` value queries send */
  'vision.settings.source-map.format': '소스 맵 형식',
  /** Option of the content source map format setting: `resultSourceMap: true` */
  'vision.settings.source-map.format.default': '표준 (true)',
  /** Description of the setting picking the `resultSourceMap` value queries send */
  'vision.settings.source-map.format.description':
    '쿼리가 소스 맵을 요청할 때마다 전송되는 resultSourceMap 값입니다. "콘텐츠 소스 맵 포함"이 켜져 있을 때, 소스 맵 가져오기에서, 그리고 쿼리 내보내기 스니펫에서 사용됩니다.',
  /** Option of the content source map format setting: `resultSourceMap: 'withKeyArraySelector'` */
  'vision.settings.source-map.format.with-key-array-selector':
    '_key별 배열 항목 (withKeyArraySelector)',
  /** Title of the settings section about Content Source Maps */
  'vision.settings.source-map.title': 'Content Source Map',
  /** Title of the settings dialog */
  'vision.settings.title': '설정',
  /** Empty state of the shared tabs panel */
  'vision.shared.empty':
    '아직 공유된 탭이 없습니다. 이 dataset을 사용하는 모든 사용자와 탭을 공유하려면 쿼리 위의 추가 작업 메뉴에서 탭 공유를 사용하세요.',
  /** Shortcut description: close dialogs and menus */
  'vision.shortcuts.close': '대화상자 및 메뉴 닫기',
  /** Shortcut description: close the query tab that is showing */
  'vision.shortcuts.close-tab': '현재 탭 닫기',
  /** Shortcut that lists the functions matching the name being typed in the query editor */
  'vision.shortcuts.complete': '함수 이름 자동 완성',
  /** Shortcut description: copy the query, or the params while they have focus */
  'vision.shortcuts.copy-query': '쿼리 복사, 또는 params에 포커스가 있을 때 params 복사',
  /** Shortcut that turns the selected projection, or the one around the cursor, into a custom function */
  'vision.shortcuts.extract-function': '커서 위치의 프로젝션을 함수로 추출',
  /** Shortcut description: run the query */
  'vision.shortcuts.fetch': '쿼리 가져오기',
  /**
   * Note under the editor shortcuts in the keyboard shortcuts dialog. Tab indents inside the code
   * editors, so the keyboard needs another way out of them
   */
  'vision.shortcuts.leave-editor':
    '편집기 안에서 Tab은 들여쓰기를 합니다. 키보드로 편집기에서 나가려면 Esc를 누른 다음 2초 이내에 Tab 또는 Shift+Tab을 누르세요.',
  /** Shortcut description: open a new query tab */
  'vision.shortcuts.new-tab': '새 탭 열기',
  /** Shortcut description: move the cursor to the next lint finding in the query editor */
  'vision.shortcuts.next-finding': '다음 린트 결과로 이동',
  /** Shortcut description: show the query tab after the current one, the first after the last */
  'vision.shortcuts.next-tab': '다음 탭으로 이동',
  /** Shortcut description: reformat the query, or the params JSON while it has focus */
  'vision.shortcuts.prettify': '쿼리 또는 포커스가 있는 params JSON 서식 지정',
  /** Shortcut description: show the query tab before the current one, the last before the first */
  'vision.shortcuts.previous-tab': '이전 탭으로 이동',
  /**
   * Note under the tab shortcuts in the keyboard shortcuts dialog. Browsers keep VS Code's keys
   * for their own tabs, except in an app window, which has none; `keys` lists them, eg "⌘+N, ⌘+W"
   */
  'vision.shortcuts.tabs-app-window':
    '설치된 앱 창에서도 탭에 VS Code의 자체 단축키를 사용할 수 있습니다: {{keys}}',
  /** Title of the keyboard shortcuts dialog */
  'vision.shortcuts.title': '키보드 단축키',
  /** Sidebar item and drawer title for the tabs closed in the last 30 days, which can be reopened */
  'vision.sidebar.closed-tabs': '탭 복원',
  /** Sidebar toggle: show icons only */
  'vision.sidebar.collapse': '사이드바 접기',
  /** Sidebar toggle: show labels next to the icons */
  'vision.sidebar.expand': '사이드바 펼치기',
  /** Accessible label for the sidebar navigation */
  'vision.sidebar.label': 'Vision 사이드바',
  /** Sidebar item opening the settings dialog */
  'vision.sidebar.settings': '설정',
  /** Sidebar item and drawer title for shared tabs, the tabs stored as shared queries */
  'vision.sidebar.shared-queries': '공유된 탭',
  /** Sidebar item opening the keyboard shortcuts dialog */
  'vision.sidebar.shortcuts': '키보드 단축키',
  /** Accessible name of the read-only editor showing the content source map as JSON */
  'vision.source-map.editor': '콘텐츠 소스 맵, JSON',
  /** Empty state of the content source map panel */
  'vision.source-map.empty': '이 응답에는 콘텐츠 소스 맵이 없습니다.',
  /** Empty state of the content source map panel after "Fetch source map" came back without one */
  'vision.source-map.empty-after-fetch': '쿼리 결과에 콘텐츠 소스 맵이 없습니다.',
  /** Button in the content source map panel that runs the query once with a source map */
  'vision.source-map.fetch': '소스 맵 가져오기',
  /** Explains the "Fetch source map" button */
  'vision.source-map.fetch.description':
    '이 탭에서만 소스 맵을 포함하여 쿼리를 한 번 실행합니다. 결과와 옵션은 그대로 유지됩니다.',
  /** Shown when "Fetch source map" failed; `message` is the error */
  'vision.source-map.fetch.error': '소스 맵을 가져올 수 없습니다: {{message}}',
  /** Explains the "Include content source map" option, next to the button that shows it */
  'vision.source-map.include-hint':
    '가져올 때마다 소스 맵을 받으려면 옵션에서 "콘텐츠 소스 맵 포함"을 켜세요. 그러면 쿼리 스니펫 내보내기에서도 소스 맵을 요청합니다.',
  /** Beside the content source map's view menu, when the map came from "Fetch source map" */
  'vision.source-map.one-off': '한 번 가져옴, 다음 가져오기까지 유지',
  /** Button in the content source map panel that opens Options on "Include content source map" */
  'vision.source-map.show-option': '옵션 표시',
  /** Accessible label of the divider between the result and the response details panel */
  'vision.split.bottom-panel':
    '응답 세부 정보 패널 크기 조절: 드래그하거나 화살표 키를 사용하세요. Home 및 End 키는 한계값으로 이동하고, Enter 키는 초기화합니다',
  /** Accessible label of the divider between the query editor and the params */
  'vision.split.query-params':
    '쿼리 및 매개변수 크기 조절: 드래그하거나 화살표 키를 사용하세요. Home 및 End 키는 한계값으로 이동하고, Enter 키는 초기화합니다',
  /** Accessible label of the divider between the query editor and the request details panel */
  'vision.split.request-bottom-panel':
    '요청 세부 정보 패널 크기 조절: 드래그하거나 화살표 키를 사용하세요. Home 및 End 키는 한계값으로 이동하고, Enter 키는 초기화합니다',
  /** Accessible label of the divider between the request and response panes */
  'vision.split.request-response':
    '요청 및 응답 창 크기 조절: 드래그하거나 화살표 키를 사용하세요. Home 및 End 키는 한계값으로 이동하고, Enter 키는 초기화합니다',
  /** Toast shown when the tab being shared is the same query as one already shared */
  'vision.tabs.already-shared': '이 탭은 이미 공유되었습니다',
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
  'vision.tabs.share': '탭 공유',
  /** Toast shown when sharing a tab failed */
  'vision.tabs.share-failed': '탭을 공유할 수 없습니다',
  /** Toast shown when a tab was shared */
  'vision.tabs.share-success': '탭이 공유되었습니다',
  /** Toast shown when a shared tab was shared again, replacing what was shared */
  'vision.tabs.share-update-success': '공유된 탭이 업데이트되었습니다',
  /** Accessible label of the icon marking a tab the user shared */
  'vision.tabs.shared': '공유된 탭',
  /** Toast shown when edits to a shared tab could not be saved, so they are undone */
  'vision.tabs.sync-failed': '공유된 탭의 편집 내용을 저장할 수 없습니다',
  /** Placeholder of the input renaming a tab */
  'vision.tabs.title-placeholder': '탭 제목',
  /** Menu item that stops sharing a tab: the tab stays open, only for the user who shared it */
  'vision.tabs.unshare': '탭 공유 해제',
  /** Toast shown when unsharing a tab failed */
  'vision.tabs.unshare-failed': '탭 공유를 해제할 수 없습니다',
  /** Toast shown when a tab was unshared */
  'vision.tabs.unshare-success': '탭 공유가 해제되었습니다',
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
  'vision.webmcp.preview-mutations': 'Vision에서 mutation 미리 보기',
  /** Title the browser shows for the WebMCP tool that runs a query */
  'vision.webmcp.run-query': 'Vision에서 GROQ 쿼리 실행',
})
