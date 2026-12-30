import {removeUndefinedLocaleResources} from 'sanity'

export default removeUndefinedLocaleResources({
  /** Label for action "Copy to clipboard", tied to the "Query URL" field. Also used for accessibility purposes on button */
  'action.copy-url-to-clipboard': 'Sao chép vào clipboard',
  /**
   * Label for deleting a query
   * @deprecated no longer in use
   */
  'action.delete': 'Xóa',
  /**
   * Label for editing a query's title
   * @deprecated no longer in use
   */
  'action.edit-title': 'Chỉnh sửa tiêu đề',
  /**
   * Label for stopping an ongoing listen operation
   * @deprecated no longer in use
   */
  'action.listen-cancel': 'Dừng lại',
  /**
   * Label for setting up a listener
   * @deprecated no longer in use
   */
  'action.listen-execute': 'Lắng nghe',
  /**
   * Label for query loading table
   * @deprecated no longer in use
   */
  'action.load-queries': 'Tải các truy vấn',
  /**
   * Label for loading a query
   * @deprecated no longer in use
   */
  'action.load-query': 'Tải truy vấn',
  /** Label for cancelling an ongoing query */
  'action.query-cancel': 'Hủy bỏ',
  /** Label for executing the query, eg doing a fetch */
  'action.query-execute': 'Truy vấn',
  /**
   * Label for saving a query
   * @deprecated no longer in use
   */
  'action.save-personal-copy': 'Lưu bản sao cá nhân',
  /**
   * Label for saving a personal query
   * @deprecated no longer in use
   */
  'action.save-personal-query': 'Lưu dưới dạng cá nhân',
  /**
   * Label for saving a query
   * @deprecated no longer in use
   */
  'action.save-query': 'Lưu truy vấn',
  /**
   * Label for saving a shared query
   * @deprecated no longer in use
   */
  'action.save-shared-query': 'Lưu dưới dạng chia sẻ',
  /**
   * Label for unsharing a query
   * @deprecated no longer in use
   */
  'action.unshare': 'Hủy chia sẻ',
  /**
   * Label for updating a query
   * @deprecated no longer in use
   */
  'action.update': 'Cập nhật',

  /**
   * Label for actions user can take
   * @deprecated no longer in use
   */
  'label.actions': 'Hành động',
  /**
   * Label for all saved queries
   * @deprecated no longer in use
   */
  'label.all': 'Tất cả',
  /**
   * Label for saved queries that have been edited
   * @deprecated no longer in use
   */
  'label.edited': 'Đã chỉnh sửa',
  /**
   * Some features has a "New" label indicating that the feature was recently introduced.
   * This defines what the text of that label is. Keep it short and sweet.
   * @deprecated no longer in use
   */
  'label.new': 'Mới',
  /**
   * Label for query type "personal"
   * @deprecated no longer in use
   */
  'label.personal': 'Cá nhân',
  /**
   * Label for savedAt date
   * @deprecated no longer in use
   */
  'label.saved-at': 'Đã lưu lúc',
  /**
   * Saved queries
   * @deprecated no longer in use
   */
  'label.saved-queries': 'Các truy vấn đã lưu',
  /** Search queries */
  'label.search-queries': 'Tìm kiếm truy vấn',
  /** Share query */
  'label.share': 'Chia sẻ',
  /**
   * Label for query type "shared"
   * @deprecated no longer in use
   */
  'label.shared': 'Đã chia sẻ',
  /**
   * Label for saved query type "team"
   * @deprecated no longer in use
   */
  'label.team': 'Nhóm',
  /** Label for untitled query fallback */
  'label.untitled-query': 'Chưa đặt tên',

  /** Error message for when the "Params" input are not a valid json */
  'params.error.params-invalid-json': 'Tham số không phải là JSON hợp lệ',
  /** Label for "Params" (parameters) editor/input */
  'params.label': 'Tham số',

  /** Label for 'Column' indicator when there is an error within the query */
  'query.error.column': 'Cột',
  /** Label for 'Line' indicator when there is an error within the query */
  'query.error.line': 'Dòng',
  /** Extra explanation when a 400 is returned for a release perspective on an old API version */
  'query.error.unsupported-release-perspective':
    'Phiên bản API này không hỗ trợ các perspective phức tạp. Hãy sử dụng {{apiVersion}} hoặc phiên bản mới hơn.',
  /** Extra explanation when a 400 is returned for a variant on an incompatible API version */
  'query.error.unsupported-variant':
    'Phiên bản API này không hỗ trợ các biến thể nội dung. Hãy sử dụng {{apiVersion}} hoặc phiên bản mới hơn.',
  /** Label for "Query" editor/input */
  'query.label': 'Truy vấn',
  /** Label for the "Query URL" field, shown after executing a query, and allows for copying */
  'query.url': 'URL Truy vấn',

  /** Label for "End to End time" information of the fetched query */
  'result.end-to-end-time-label': 'Thời gian đầu cuối',
  /** Label for "Execution time" information of the fetched query */
  'result.execution-time-label': 'Thời gian thực thi',
  /** Label for "Result" explorer/view */
  'result.label': 'Kết quả',
  /** Tooltip text shown when the query result is not encodable as CSV */
  'result.save-result-as-csv.not-csv-encodable': 'Kết quả không thể mã hóa dưới dạng CSV',
  /**
   * Label for "Save result as" result action
   * @deprecated no longer in use
   */
  'result.save-result-as-format': 'Lưu kết quả dưới dạng <SaveResultButtons/>',
  /**
   * "Not applicable" message for when there is no Execution time or End to End time information
   * available for the query (eg when the query has not been executed, or errored)
   */
  'result.timing-not-applicable': 'không áp dụng',

  /**
   * Query already saved error label
   * @deprecated no longer in use
   */
  'save-query.already-saved': 'Truy vấn đã được lưu',
  /** Save error label */
  'save-query.error': 'Lỗi khi lưu truy vấn',
  /**
   * Save personal copy success label
   * @deprecated no longer in use
   */
  'save-query.personal-copy-success': 'Đã lưu bản sao cá nhân',
  /** Warning displayed before sharing a query */
  'save-query.share-warning':
    'Các truy vấn được chia sẻ được lưu trữ dưới dạng tài liệu trong dataset của bạn và được tính vào hạn mức tài liệu của bạn.',
  /**
   * Save shared query success label
   * @deprecated no longer in use
   */
  'save-query.shared-success': 'Đã lưu truy vấn được chia sẻ',
  /**
   * Save success label
   * @deprecated no longer in use
   */
  'save-query.success': 'Truy vấn đã được lưu',
  /**
   * Save unshared query success label
   * @deprecated no longer in use
   */
  'save-query.unshared-success': 'Truy vấn đã được chuyển sang cá nhân',

  /** Label for the "API version" dropdown in settings */
  'settings.api-version-label': 'Phiên bản API',
  /** Tooltip shown when the API version selector is locked because a variant is selected */
  'settings.api-version-locked-for-variant':
    'Khi một biến thể được chọn, phiên bản API cần phải là vX.',
  /**
   * Label for the "Custom API version" input in settings, shown when "other" is chosen as API version
   * @deprecated no longer in use
   */
  'settings.custom-api-version-label': 'Phiên bản API Tùy chỉnh',
  /** Label for the "Dataset" dropdown in vision settings */
  'settings.dataset-label': 'Dataset',
  /** Error label for when the API version in 'Custom API version' input is invalid */
  'settings.error.invalid-api-version': 'Phiên bản API không hợp lệ',
  /**
   * Label for the "other" versions within the "API version" dropdown
   * @deprecated no longer in use
   */
  'settings.other-api-version-label': 'Khác',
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
    'Góc nhìn "<code>previewDrafts</code>" đã được đổi tên thành "<code>drafts</code>" và hiện không còn được sử dụng. Thay đổi này có hiệu lực cho tất cả các phiên bản hỗ trợ góc nhìn (>= v2021-03-25).',
  /**
   * Call to action to read the docs related to "Perspectives"
   * @deprecated no longer in use
   */
  'settings.perspectives.action.docs-link': 'Đọc tài liệu',
  /** Option for selecting default perspective */
  'settings.perspectives.default': 'Không có góc nhìn (mặc định API)',
  /**
   * Description for popover that explains what "Perspectives" are
   * @deprecated no longer in use
   */
  'settings.perspectives.description':
    'Perspectives cho phép truy vấn của bạn chạy trên các "góc nhìn" khác nhau của nội dung trong dataset của bạn',
  /**
   * Description for upcoming default perspective change
   * @deprecated no longer in use
   */
  'settings.perspectives.new-default.description':
    'Góc nhìn mặc định sẽ thay đổi từ "<code>raw</code>" sang "<code>published</code>" trong phiên bản API sắp tới. Vui lòng tham khảo tài liệu để biết thêm chi tiết.',
  /**
   * Label for the pinned release perspective
   * @deprecated no longer in use
   */
  'settings.perspectives.pinned-release-label': 'Release được ghim',
  /** Label for the scheduled drafts perspective */
  'settings.perspectives.scheduled-drafts': 'Bản nháp đã lên lịch',
  /**
   * Title for popover that explains what "Perspectives" are
   * @deprecated no longer in use
   */
  'settings.perspectives.title': 'Perspectives',

  /** Tooltip and accessible label of the `…` buttons that open a menu of more actions */
  'vision.actions.more': 'Thêm hành động',
  /** Tooltip line of every control that calls Sanity Agent Actions, which bills AI credits */
  'vision.agent-actions.credits': 'Sử dụng một tín dụng AI cho mỗi yêu cầu',
  /** Under an Agent Actions control: the organization's AI credits balance this month */
  'vision.ai-credits.balance':
    'Còn {{balance}} trong tổng số {{quota}} tín dụng AI trong tháng này.',
  /** Under an Agent Actions control: the credits used beyond the plan's monthly quota */
  'vision.ai-credits.deficit':
    'Đã dùng {{used}} tín dụng AI trong tháng này, nhiều hơn {{deficit}} so với {{quota}} được bao gồm.',
  /** Body of the out-of-credits card, with the credits used and the plan's monthly quota */
  'vision.ai-credits.limit.description':
    'Tổ chức của bạn đã dùng {{used}} trong tổng số {{quota}} tín dụng AI trong tháng này, nên Sanity Agent Actions bị tạm dừng đến tháng sau hoặc cho đến khi hạn mức chi tiêu được nâng lên.',
  /** Body of the out-of-credits card when the usage and the quota are unknown */
  'vision.ai-credits.limit.description-unknown':
    'Tổ chức của bạn đã đạt hạn mức chi tiêu tín dụng AI, nên Sanity Agent Actions bị tạm dừng đến tháng sau hoặc cho đến khi hạn mức được nâng lên.',
  /** Body of the out-of-credits card where a bigger plan comes with more credits */
  'vision.ai-credits.limit.description-upgrade':
    'Tổ chức của bạn đã dùng {{used}} trong tổng số {{quota}} tín dụng AI mà gói bao gồm trong tháng này, nên Sanity Agent Actions bị tạm dừng đến tháng sau hoặc cho đến khi gói được nâng cấp.',
  /** Body of the out-of-credits card where a bigger plan comes with more credits, when the usage and the quota are unknown */
  'vision.ai-credits.limit.description-upgrade-unknown':
    'Tổ chức của bạn đã dùng hết số tín dụng AI mà gói bao gồm trong tháng này, nên Sanity Agent Actions bị tạm dừng đến tháng sau hoặc cho đến khi gói được nâng cấp.',
  /** Link in the out-of-credits card to the documentation of AI credits */
  'vision.ai-credits.limit.learn-more': 'Cách tín dụng AI hoạt động',
  /** Button in the out-of-credits card leading to the organization's spending limits in Manage */
  'vision.ai-credits.limit.manage': 'Quản lý tín dụng AI',
  /** Title of the card shown where the organization is out of AI credits */
  'vision.ai-credits.limit.title': 'Đã hết tín dụng AI',
  /** Button in the out-of-credits card opening the upsell dialog for a plan with more AI credits */
  'vision.ai-credits.limit.upgrade': 'Nâng cấp gói',
  /** Link after the AI credits note, to the organization's AI usage in Manage */
  'vision.ai-credits.usage': 'Mức sử dụng AI',
  /** Under an Agent Actions control: the credits used, on a plan without a quota */
  'vision.ai-credits.used': 'Đã dùng {{used}} tín dụng AI trong tháng này.',
  /** Button in the request column's action bar naming the API version requests go out with */
  'vision.api-version.button': 'API {{version}}',
  /** The API version button while queries go through the API CDN */
  'vision.api-version.button-cdn': 'API CDN {{version}}',
  /** The API version button while the "Other" API version input holds an unfinished version */
  'vision.api-version.button-invalid': 'Phiên bản API chưa hoàn tất',
  /** Tooltip of the API version button */
  'vision.api-version.tooltip':
    'Các truy vấn chạy trên phiên bản API {{version}}. Chọn để thay đổi trong Tùy chọn.',
  /** Tooltip of the API version button while queries go through the API CDN */
  'vision.api-version.tooltip-cdn':
    'Các truy vấn chạy trên API CDN với phiên bản API {{version}}. Chọn để thay đổi trong Tùy chọn.',
  /**
   * Tooltip of the API version button while the API CDN is asked for but the perspective, as the
   * perspective select names it, keeps queries on the API
   */
  'vision.api-version.tooltip-cdn-blocked':
    'Các truy vấn chạy trên API với phiên bản API {{version}}, không phải API CDN: API CDN không hỗ trợ perspective {{perspective}}. Chọn để thay đổi trong Tùy chọn.',
  /** Tooltip of the API version button while the "Other" input holds an unfinished version */
  'vision.api-version.tooltip-invalid':
    'Phiên bản API trong Tùy chọn chưa hoàn tất, nên không thể tải dữ liệu cho đến khi hoàn tất.',
  /** Tooltip of the API version button while a selected variant forces the variants API version */
  'vision.api-version.tooltip-locked':
    'Các truy vấn chạy trên phiên bản API {{version}}, là phiên bản mà biến thể đã chọn yêu cầu.',
  /**
   * Tooltip of the API version button while the API version is too old for the tab's perspective,
   * which is left off the queries; the perspective is named as the perspective select names it
   */
  'vision.api-version.tooltip-perspective-not-sent':
    'Các truy vấn chạy trên phiên bản API {{version}} mà không có perspective {{perspective}}, vì phiên bản này không hỗ trợ. Chọn để xem lý do trong Tùy chọn.',
  /** When a tab in the Restore tabs drawer was closed; `date` is the date and time */
  'vision.closed-tabs.closed-at': 'Đã đóng {{date}}',
  /** Menu item deleting a tab from the Restore tabs drawer for good */
  'vision.closed-tabs.delete': 'Xóa vĩnh viễn',
  /** Empty state of the Restore tabs drawer */
  'vision.closed-tabs.empty':
    'Không có tab nào đã đóng. Các tab bạn đóng sẽ được lưu ở đây trong 30 ngày.',
  /** Menu item reopening a tab from the Restore tabs drawer */
  'vision.closed-tabs.restore': 'Khôi phục tab',
  /** Copy button of a pane header, for a moment after it copied */
  'vision.copied': 'Đã sao chép',
  /** Label of the document after the change in the Delta panel */
  'vision.delta.after': 'Sau',
  /** Label of the document before the change in the Delta panel */
  'vision.delta.before': 'Trước',
  /** What the Delta panel does */
  'vision.delta.description':
    'Chạy truy vấn ở chế độ delta, giống như các webhook, listener và Sanity Function dùng GROQ: before() và after() lần lượt là tài liệu trước và sau một thay đổi, @ là tài liệu sau thay đổi, và delta::changedAny() so sánh chúng. Truy vấn chạy trong trình duyệt bằng groq-js. Một bên trống nghĩa là không có tài liệu: thay đổi tạo ra hoặc xóa tài liệu đó.',
  /** Label of the document ID field in the Delta panel */
  'vision.delta.document-id': 'ID tài liệu',
  /** Shown when there is a query but no documents to compare */
  'vision.delta.empty':
    'Hãy tải lịch sử của một tài liệu, hoặc nhập các tài liệu vào Trước và Sau.',
  /** Shown when the query fails in delta mode */
  'vision.delta.failed': 'Không thể chạy truy vấn ở chế độ delta: {{message}}',
  /** Shown when the After document is not valid JSON */
  'vision.delta.invalid-after': 'Sau không phải là JSON hợp lệ: {{message}}',
  /** Shown when the Before document is not valid JSON */
  'vision.delta.invalid-before': 'Trước không phải là JSON hợp lệ: {{message}}',
  /** Button loading the document's revisions from the History API */
  'vision.delta.load': 'Tải lịch sử',
  /** Shown when the history could not be loaded */
  'vision.delta.load-failed': 'Không thể tải lịch sử: {{message}}',
  /** A delta filter that is true for the change */
  'vision.delta.matches': 'Khớp: webhook hoặc function có bộ lọc này sẽ chạy cho thay đổi này.',
  /** A delta filter that is false for the change */
  'vision.delta.no-match':
    'Không khớp: webhook hoặc function có bộ lọc này sẽ không chạy cho thay đổi này.',
  /** Shown while the query or its params cannot be sent */
  'vision.delta.no-request': 'Hãy sửa truy vấn và các tham số của nó để chạy ở chế độ delta.',
  /** Heading of the delta result */
  'vision.delta.result': 'Kết quả',
  /** The After choice for a change that deletes the document */
  'vision.delta.revision.none-after': 'Không có: thay đổi xóa tài liệu',
  /** The Before choice for a change that creates the document */
  'vision.delta.revision.none-before': 'Không có: thay đổi tạo tài liệu',
  /** A revision in the Before and After lists */
  'vision.delta.revision.option': '{{time}} · {{revision}}',
  /** Accessible label for the button that closes the sidebar drawer */
  'vision.drawer.close': 'Đóng bảng',
  /** Button under the query editor that opens the bar changing the query as described */
  'vision.edit.button': 'Chỉnh sửa',
  /** Explanation under the edit query field */
  'vision.edit.description':
    'Sanity Agent Actions thay đổi GROQ theo mô tả của bạn, dựa trên các loại tài liệu, và Content Lake kiểm tra từng lần thử; mỗi lần thử dùng một credit AI. Hành động này thay thế truy vấn của tab này và chạy nó; hoàn tác trong trình soạn thảo sẽ khôi phục truy vấn trước đó.',
  /** Shown when the query could not be changed, above the reason */
  'vision.edit.failed': 'Không thể thay đổi truy vấn',
  /** Accessible label of the description field in the edit query bar */
  'vision.edit.label': 'Truy vấn nên thay đổi như thế nào?',
  /** Placeholder of the description field in the edit query bar */
  'vision.edit.placeholder': 'Lấy thêm tên tác giả và chỉ hiển thị các bài viết đã xuất bản',
  /** Shown while the first attempt at the changed query is written */
  'vision.edit.progress': 'Đang thay đổi truy vấn…',
  /** Button changing the query */
  'vision.edit.submit': 'Chỉnh sửa',
  /** The Copy button in the corner of the query and params editors, for a few seconds after a copy */
  'vision.editor.copied': 'Đã sao chép',
  /** Button in the corner of the query and params editors that reformats their text */
  'vision.editor.format': 'Định dạng',
  /** Explanation at the top of the Explain panel */
  'vision.explain.description':
    'Kế hoạch truy vấn là cách Content Lake thực thi truy vấn: những gì nó đọc, lọc và sắp xếp trong khi đọc, và những gì còn lại cho các bước sau. Explain this to me sẽ nhờ Sanity Agent Actions mô tả truy vấn bằng ngôn ngữ đơn giản, cho biết truy vấn chạy có tốt không và đề xuất cách cải thiện, và sẽ dùng một lượt AI credit.',
  /** Explanation at the top of the Explain panel when the AI explanation is switched off */
  'vision.explain.description-plan':
    'Kế hoạch truy vấn là cách Content Lake thực thi truy vấn: những gì nó đọc, lọc và sắp xếp trong khi đọc, và những gì còn lại cho các bước sau.',
  /** Toggle under the explanation showing how the query plan runs the query, step by step */
  'vision.explain.details': 'Cách thực thi, chi tiết',
  /** Shown in the Explain panel while the query is empty */
  'vision.explain.empty': 'Hãy viết một truy vấn để được giải thích.',
  /** Button in the Explain panel asking Agent Actions to explain the query and its plan */
  'vision.explain.explain': 'Giải thích cho tôi',
  /** Shown when the explanation could not be written */
  'vision.explain.failed': 'Không thể giải thích truy vấn: {{message}}',
  /** Button under the explanation's suggestions that has Agent Actions make them to the query */
  'vision.explain.improve': 'Cải thiện truy vấn',
  /** Explanation under the Improve query button */
  'vision.explain.improve.description':
    'Sanity Agent Actions thực hiện các thay đổi này đối với GROQ, cùng với các loại tài liệu, và Content Lake kiểm tra từng lần thử; mỗi lần thử dùng một AI credit. Nó thay thế truy vấn của tab này và chạy; hoàn tác trong trình soạn thảo sẽ khôi phục truy vấn trước đó.',
  /** Shown when the query could not be improved, above the reason */
  'vision.explain.improve.failed': 'Không thể cải thiện truy vấn',
  /** Shown while the first attempt at the improved query is written */
  'vision.explain.improve.progress': 'Đang cải thiện truy vấn…',
  /** A count the index computes without reading the documents */
  'vision.explain.insight.aggregate': 'Được đếm trong chỉ mục, không cần đọc các tài liệu.',
  /** A subquery the plan runs once for all documents */
  'vision.explain.insight.batched-subquery':
    'Truy vấn con chỉ chạy một lần cho tất cả tài liệu, trong một lần lấy dữ liệu theo lô, chứ không chạy một lần cho mỗi tài liệu.',
  /** Part of the filter runs in memory; the expression follows */
  'vision.explain.insight.filter-in-memory':
    'Một phần của bộ lọc chạy trong bộ nhớ, sau khi đọc: mọi tài liệu mà chỉ mục cho qua đều được đọc trước, điều này sẽ chậm trên các dataset lớn. Phép nối (->) và các hàm trong bộ lọc không thể dùng chỉ mục.',
  /** The in-memory filter when the verdict is that the query cannot be faster */
  'vision.explain.insight.filter-in-memory.cannot-improve':
    'Một phần của bộ lọc chạy trong bộ nhớ, sau khi các tài liệu được đọc. Đó là công việc mà dữ liệu này đòi hỏi, và không có cách nào nhanh hơn.',
  /** The index sorts and limits while reading */
  'vision.explain.insight.index-sort-limit':
    'Chỉ mục sắp xếp và giới hạn các tài liệu trong khi đọc chúng.',
  /** The plan slices in memory */
  'vision.explain.insight.slice-in-memory':
    'Phép cắt lát được thực hiện trong bộ nhớ sau khi đọc, không phải là giới hạn trong khi đọc.',
  /** The in-memory slice when the verdict is that the query cannot be faster */
  'vision.explain.insight.slice-in-memory.cannot-improve':
    'Phép cắt lát được thực hiện trong bộ nhớ, sau khi đọc. Đó là công việc mà dữ liệu này đòi hỏi, và không có cách nào nhanh hơn.',
  /** The plan sorts in memory */
  'vision.explain.insight.sort-in-memory':
    'Việc sắp xếp diễn ra trong bộ nhớ, sau khi đọc mọi kết quả khớp. Hãy sắp xếp theo các thuộc tính mà chỉ mục có thể sắp xếp.',
  /** The in-memory sort when the verdict is that the query cannot be faster */
  'vision.explain.insight.sort-in-memory.cannot-improve':
    'Việc sắp xếp diễn ra trong bộ nhớ, sau khi đọc mọi kết quả khớp. Đó là công việc mà dữ liệu này đòi hỏi, và không có cách nào nhanh hơn.',
  /** Link under the plan insights to the guide on fast queries */
  'vision.explain.insights.guide': 'GROQ hiệu năng cao',
  /** Heading of the plan insights in the Explain panel */
  'vision.explain.insights.title': 'Điểm đáng chú ý',
  /** Shown in the Explain panel while there is a query but an option, the API version, is unfinished */
  'vision.explain.invalid-options': 'Hãy sửa phiên bản API trong Options để giải thích truy vấn.',
  /** Shown in the Explain panel while there is a query but the params are not valid */
  'vision.explain.invalid-params': 'Hãy sửa các lỗi trong Params để giải thích truy vấn.',
  /** Button in the Explain panel fetching the query plan */
  'vision.explain.plan': 'Hiển thị kế hoạch truy vấn',
  /** Shown when the query plan could not be fetched */
  'vision.explain.plan-failed': 'Không thể lấy kế hoạch truy vấn: {{message}}',
  /** Heading of the query plan in the Explain panel */
  'vision.explain.plan-title': 'Kế hoạch truy vấn',
  /** Heading of the explanation's list of changes that would make the query faster */
  'vision.explain.suggestions.title': 'Dưới đây là các cách bạn có thể cải thiện truy vấn',
  /** Verdict of an explanation: the query does slow work, but there is no faster way to get its data */
  'vision.explain.verdict.cannot-improve':
    'Truy vấn này cần xử lý khá nhiều, nhưng thực sự không có cách nào nhanh hơn để lấy dữ liệu này',
  /** Verdict of an explanation: a change to the query would make it faster */
  'vision.explain.verdict.improvable': 'Truy vấn này có thể nhanh hơn',
  /** Verdict of an explanation: the query runs well as it is */
  'vision.explain.verdict.performant': 'Đây là một truy vấn tốt và nhanh',
  /** Toast shown after a code snippet was copied */
  'vision.export-query.copied': 'Đã sao chép đoạn mã vào bộ nhớ tạm',
  /** Label for the button that copies a code snippet */
  'vision.export-query.copy': 'Sao chép đoạn mã',
  /** Label for the button that copies every file of a code snippet, each under a comment with its path */
  'vision.export-query.copy-all': 'Sao chép tất cả tệp',
  /** Accessible label and tooltip of the icon button in a file's header that copies that file */
  'vision.export-query.copy-file': 'Sao chép tệp',
  /** Explanation at the top of the export query dialog */
  'vision.export-query.description':
    'Chạy truy vấn này bên ngoài studio bằng một trong các đoạn mã sau.',
  /** Note under the curl snippet when the query is sent as a request body rather than in the URL */
  'vision.export-query.post-body-note':
    'Truy vấn và params có tổng cộng {{size}} ký tự dưới dạng search params; từ {{limit}} trở lên, @sanity/client gửi chúng dưới dạng nội dung JSON thay vì trong URL, nên đoạn mã cũng làm như vậy.',
  /** Title of the dialog that exports the query as code snippets */
  'vision.export-query.title': 'Xuất truy vấn',
  /** Note under a snippet that reads an API token, because its perspective includes drafts or releases */
  'vision.export-query.token-env-note':
    'perspective {{perspective}} trả về bản nháp hoặc các phiên bản release, mà chỉ yêu cầu đã xác thực mới đọc được. Hãy đặt SANITY_API_TOKEN thành một token có quyền đọc, chỉ trên máy chủ.',
  /** Toast shown after the generated code was copied */
  'vision.export-types.copied': 'Đã sao chép mã vào bộ nhớ tạm',
  /** Label for the button that copies the generated code */
  'vision.export-types.copy': 'Sao chép mã',
  /** Shown in the types dialog when there is neither a schema evaluation nor a result */
  'vision.export-types.empty': 'Hãy chạy truy vấn trước để có kết quả dùng suy ra các kiểu.',
  /** Why the workspace schema could not be used for the types; shown under the result fallback note */
  'vision.export-types.schema-unavailable':
    'Không thể dùng schema của workspace cho truy vấn này: {{message}}',
  /** Note shown when the types were derived from the fetched result instead of the schema */
  'vision.export-types.source.result':
    'Được suy ra từ kết quả đã lấy, vì không thể đánh giá truy vấn dựa trên schema của workspace.',
  /** Note shown when the types were derived from the workspace schema */
  'vision.export-types.source.schema':
    'Được suy ra từ schema của workspace, giống cách sanity typegen thực hiện.',
  /** Shown when the schema cannot be evaluated and the shown result belongs to an older query */
  'vision.export-types.stale-result':
    'Kết quả hiển thị được lấy cho một truy vấn hoặc params khác. Hãy chạy truy vấn hiện tại trước để có kết quả dùng suy ra các kiểu.',
  /** Title of the dialog exporting TypeScript types for the result */
  'vision.export-types.title-typescript': 'Xuất TypeScript',
  /** Title of the dialog exporting a Zod schema for the result */
  'vision.export-types.title-zod': 'Xuất Zod',
  /** Button of a library function the query does not declare, which declares it at the top */
  'vision.functions.add': 'Thêm vào truy vấn',
  /** Shown on a library function the query declares the same way */
  'vision.functions.declared': 'Trong truy vấn này',
  /** Lint action on a call of a library function the query does not declare */
  'vision.functions.editor.add-from-library': 'Khai báo hàm',
  /** Note in a function's hover documentation: the API version it needs */
  'vision.functions.editor.api-version': 'Cần phiên bản API {{version}} trở lên',
  /** Detail of a completion for a custom function the query declares */
  'vision.functions.editor.completion-declared': 'trong truy vấn này',
  /** Detail of a completion for a library function, which declares it too */
  'vision.functions.editor.completion-library': 'từ thư viện của bạn',
  /** Note in the hover documentation of a custom function the query declares */
  'vision.functions.editor.declared-on': 'Hàm tùy chỉnh, được khai báo ở dòng {{line}}',
  /** Note in the hover documentation of the functions that only work in delta mode */
  'vision.functions.editor.delta-only':
    'Chỉ hoạt động ở chế độ delta, nơi webhook và Sanity Functions chạy các bộ lọc của chúng',
  /** Button over a selected projection in the query editor, turning it into a custom function */
  'vision.functions.editor.extract': 'Trích xuất thành hàm',
  /** Note in the hover documentation of a library function the query does not declare */
  'vision.functions.editor.in-library':
    'Có trong thư viện hàm của bạn, chưa được khai báo trong truy vấn này',
  /** Link at the end of a built-in function's hover documentation */
  'vision.functions.editor.reference': 'Tài liệu tham khảo hàm GROQ',
  /** Explanation under the library heading in the Functions panel */
  'vision.functions.library.description':
    'Được lưu trong trình duyệt này cho mọi dataset của dự án. Gợi ý tự động sẽ đề xuất các hàm này, và lint sẽ đề nghị khai báo hàm mà truy vấn gọi tới.',
  /** Shown in the Functions panel while the library is empty */
  'vision.functions.library.empty':
    'Hãy lưu một hàm mà truy vấn đã khai báo để dùng trong các truy vấn khác.',
  /** Heading of the functions library in the Functions panel */
  'vision.functions.library.title': 'Thư viện',
  /** Shown in the Functions panel while the query declares no custom functions */
  'vision.functions.query.empty':
    'Hãy khai báo các hàm tùy chỉnh ở đầu truy vấn, hoặc đặt con trỏ trong một projection, như author->{name}, rồi nhấn nút trích xuất phía trên trình soạn thảo ({{shortcut}}).',
  /** Heading of the functions the query declares in the Functions panel */
  'vision.functions.query.title': 'Trong truy vấn này',
  /** Removes a function from the library */
  'vision.functions.remove': 'Xóa khỏi thư viện',
  /** Button of a library function the query declares differently, which puts the library's version in */
  'vision.functions.replace': 'Thay thế trong truy vấn',
  /** Accessible name of a declared function in the Functions panel, which selects it in the editor */
  'vision.functions.reveal': 'Hiển thị {{name}} trong trình soạn thảo',
  /** Button of a function the query declares that is not in the library yet */
  'vision.functions.save': 'Lưu vào thư viện',
  /** Shown on a function the query declares the way the library has it */
  'vision.functions.saved': 'Đã lưu',
  /** Button of a function the query declares differently from the library's version */
  'vision.functions.update': 'Cập nhật thư viện',
  /** Button over the query editor that opens the bar writing a query from a description */
  'vision.generate.button': 'Tạo',
  /** Closes the generate query bar */
  'vision.generate.close': 'Đóng',
  /** Explanation under the generate query field */
  'vision.generate.description':
    'Sanity Agent Actions viết GROQ từ mô tả của bạn và các loại tài liệu, và Content Lake kiểm tra từng lần thử; mỗi lần thử tốn một credit AI. Truy vấn này thay thế truy vấn của tab này và được chạy; hoàn tác trong trình soạn thảo sẽ khôi phục truy vấn trước đó.',
  /** Shown when no query could be generated, above the reason */
  'vision.generate.failed': 'Không thể tạo truy vấn',
  /** Accessible label of the description field in the generate query bar */
  'vision.generate.label': 'Truy vấn nên lấy dữ liệu gì?',
  /** Opens the last rejected attempt, without running it, to fix it by hand */
  'vision.generate.open-anyway': 'Mở lần thử gần nhất',
  /** Placeholder of the description field in the generate query bar */
  'vision.generate.placeholder': '10 tác giả mới nhất, sắp xếp theo họ rồi đến tên',
  /** Shown while the first attempt at a query is written */
  'vision.generate.progress': 'Đang viết truy vấn…',
  /** Shown while a rejected attempt is retried */
  'vision.generate.progress-retry': 'Đang sửa truy vấn (lần thử {{attempt}}/{{max}})…',
  /** Button generating the query */
  'vision.generate.submit': 'Tạo',
  /** Link at the bottom of a help popover, to the docs page about what it explains */
  'vision.help.read-docs': 'Đọc tài liệu',
  /** Heading of the explanation summary an AI improvement of the query followed, in the history */
  'vision.history.ai.explanation': 'Giải thích',
  /** In a history entry, what the AI was asked when it fitted the query to the document list */
  'vision.history.ai.fit-document-list':
    'Đã yêu cầu thay đổi truy vấn để chế độ xem Documents có thể liệt kê kết quả của nó',
  /** Heading of the lint findings Fix with AI was asked to fix, in the history */
  'vision.history.ai.lint-findings': 'Kết quả lint',
  /** Where a lint finding Fix with AI was asked to fix is, in the history */
  'vision.history.ai.lint-location': 'Dòng {{line}}, cột {{column}}',
  /** Heading of the description the user wrote for Generate query or Edit with AI, in the history */
  'vision.history.ai.prompt': 'Lời nhắc',
  /** Heading of the explanation's suggestions an AI improvement made, in the history */
  'vision.history.ai.suggestions': 'Gợi ý',
  /** Badge on a history entry the API CDN answered */
  'vision.history.cdn': 'API CDN',
  /** Badge on a history entry the API CDN answered from its cache */
  'vision.history.cdn-cache-hit': 'CDN cache hit',
  /** A history entry whose result differs from the previous result, which is no longer kept */
  'vision.history.changed': 'Đã thay đổi',
  /**
   * Toggle on a history entry that shows how its request and result differ from the previous
   * successful fetch
   */
  'vision.history.changes': 'Thay đổi',
  /** Shown instead of the changes when they could not be loaded or rendered */
  'vision.history.changes-failed': 'Không thể hiển thị các thay đổi.',
  /** Button retrying to show the changes of a history entry */
  'vision.history.changes-retry': 'Thử lại',
  /** Above the changes of a history entry: the fetch they are compared with */
  'vision.history.compared-with': 'So sánh với lần fetch lúc {{time}}',
  /**
   * Label of the diff of the GROQ query in the changes of a history entry an AI action wrote: the
   * query the action started from, and the one it wrote
   */
  'vision.history.diff.ai-query': 'Truy vấn trước và sau AI',
  /** Label of the diff of the GROQ params in a history entry's changes */
  'vision.history.diff.params': 'Tham số',
  /** Label of the diff of the GROQ query in a history entry's changes */
  'vision.history.diff.query': 'Truy vấn',
  /** Instead of the query diff, when the two queries only differ in whitespace and line breaks */
  'vision.history.diff.query-formatting-only': 'Chỉ có định dạng thay đổi',
  /** Label of the diff of the query result in a history entry's changes */
  'vision.history.diff.result': 'Kết quả',
  /**
   * Label of the diff of the request URL in a history entry's changes: the API host, version and
   * dataset, and options such as the perspective
   */
  'vision.history.diff.url': 'URL yêu cầu',
  /** Empty state of the history panel */
  'vision.history.empty': 'Chưa tải gì cả',
  /** Status label for a failed fetch in the history */
  'vision.history.failed': 'Thất bại',
  /** Button putting the hidden fields back into the diff out of a history entry's changes */
  'vision.history.hide-hidden': 'Ẩn chúng',
  /** Next to a history entry's changes: the fields the diff leaves out */
  'vision.history.hiding': 'Đang ẩn {{fields}}',
  /** A history entry whose result only differs from the previous one in hidden fields */
  'vision.history.only-hidden-changed': 'Chỉ các trường bị ẩn thay đổi',
  /** History reason: Edit with AI changed the tab's query as the user described, and ran it */
  'vision.history.reason.ai.edit': 'Đã chỉnh sửa bằng AI',
  /** History reason: AI rewrote the query so its result lists documents, and ran it */
  'vision.history.reason.ai.fit-document-list': 'Đã cập nhật cho danh sách tài liệu bằng AI',
  /** History reason: Fix with AI in the Lint panel fixed the query's lint findings, and ran it */
  'vision.history.reason.ai.fix-lint': 'Đã sửa các lỗi lint bằng AI',
  /** History reason: Generate query wrote a query from the user's description, and ran it */
  'vision.history.reason.ai.generate': 'Được tạo bằng AI',
  /** History reason: Improve query made the explanation's suggestions to the query, and ran it */
  'vision.history.reason.ai.improve': 'Đã cải thiện bằng AI từ phần giải thích',
  /** History reason: a tab opened with a generated query fetched it */
  'vision.history.reason.generated': 'Truy vấn được tạo',
  /** History reason: a link to the tool named a query URL, which opened in a tab and ran */
  'vision.history.reason.link': 'Đã mở liên kết',
  /** History reason: a live event matched the query's sync tags */
  'vision.history.reason.live': 'Cập nhật trực tiếp',
  /** History reason: the live connection asked every client to refetch */
  'vision.history.reason.live-restart': 'Kết nối trực tiếp đã khởi động lại',
  /** History reason: a saved query was loaded into a tab that refetches automatically */
  'vision.history.reason.load': 'Đã tải truy vấn',
  /** History reason: the fetch button was pressed */
  'vision.history.reason.manual': 'Nút tải',
  /** History reason: dataset, API version or perspective changed while refetching automatically */
  'vision.history.reason.options': 'Tùy chọn đã thay đổi',
  /** History reason: a query URL was pasted into the tab, which runs it */
  'vision.history.reason.paste': 'URL đã dán',
  /** History reason: a tab that refetches automatically was opened again, or the studio reloaded */
  'vision.history.reason.resume': 'Đã tiếp tục tự động tải lại',
  /** History reason: the keyboard shortcut was used */
  'vision.history.reason.shortcut': 'Phím tắt',
  /** A history entry whose result is the same as the previous result, for a changed request */
  'vision.history.same-result': 'Kết quả giống nhau',
  /** Button showing the hidden fields in a history entry's changes */
  'vision.history.show-hidden': 'Hiển thị',
  /** Next to a history entry's changes while the hidden fields are shown */
  'vision.history.showing-hidden': 'Đang hiển thị {{fields}}, mặc định bị ẩn',
  /** A history entry whose result, or the previous one, is too large to compare */
  'vision.history.too-large': 'Quá lớn để so sánh',
  /** A history entry whose result is the same as the previous result */
  'vision.history.unchanged': 'Không có thay đổi',
  /** Shown in the Lint panel while the query has no lint findings */
  'vision.lint.empty':
    'Không có phát hiện lint nào. Các vấn đề mà trình lint GROQ phát hiện trong truy vấn sẽ được liệt kê ở đây khi bạn nhập; chọn một mục để chọn nó trong trình soạn thảo.',
  /** Button in the Lint panel that fixes the listed problems with Agent Actions */
  'vision.lint.fix': 'Sửa bằng AI',
  /** Shown when the lint problems could not be fixed, above the reason */
  'vision.lint.fix.failed': 'Không thể sửa các vấn đề',
  /** Opens the last rejected fix, without running it, to finish by hand */
  'vision.lint.fix.open-anyway': 'Mở lần thử gần nhất',
  /** Shown while the fixed query is written */
  'vision.lint.fix.progress': 'Đang sửa truy vấn…',
  /** Button in the Lint panel when every listed problem has a suggestion, which it writes in place without Agent Actions */
  'vision.lint.fix.suggestions': 'Áp dụng gợi ý',
  /** Where a lint finding sits in the query, shown under its message */
  'vision.lint.position': 'Dòng {{line}}, cột {{column}}',
  /** Where a lint finding caused by a param's value is: the param, and the item in it (`type`, `types[1]`) */
  'vision.lint.position-param': 'Params · {{param}}',
  /** Severity badge of a lint finding */
  'vision.lint.severity.error': 'Lỗi',
  /** Severity badge of a lint finding */
  'vision.lint.severity.hint': 'Gợi ý',
  /** Severity badge of a lint finding */
  'vision.lint.severity.info': 'Thông tin',
  /** Severity badge of a lint finding */
  'vision.lint.severity.warning': 'Cảnh báo',
  /** Lint action writing the type, field or operator a schema finding suggests */
  'vision.lint.use-suggestion': 'Dùng {{suggestion}}',
  /** Button in the request column's action bar that refetches automatically */
  'vision.live.button': 'Tải trực tiếp',
  /** Tooltip of the Live button while automatic refetching is off */
  'vision.live.button.start': 'Tải lại mỗi khi các tài liệu trong kết quả thay đổi',
  /** Tooltip of the Stop live button, while the tab refetches automatically */
  'vision.live.button.stop':
    'Ngừng tải khi các tài liệu trong kết quả thay đổi. Fetch vẫn tải theo yêu cầu, cho các kết quả mà thay đổi tài liệu không ảnh hưởng, như now()',
  /** Error shown when the live connection breaks */
  'vision.live.error': 'Cập nhật trực tiếp đã bị ngắt kết nối: {{message}}',
  /** The Live fetch button while the tab refetches automatically, stopping it */
  'vision.live.stop': 'Dừng trực tiếp',
  /** Button in the Mutate panel adding a mutation to the list */
  'vision.mutate.add': 'Thêm mutation',
  /** Adds a mutation creating a document, with the type of the result's first document */
  'vision.mutate.add.create': 'Tạo một tài liệu',
  /** Adds a mutation deleting a document, its ID to fill in */
  'vision.mutate.add.delete': 'Xóa một tài liệu',
  /** Adds a mutation deleting the documents of the shown result */
  'vision.mutate.add.delete-result': 'Xóa các tài liệu trong kết quả',
  /** Adds a mutation patching a document, its ID to fill in */
  'vision.mutate.add.patch': 'Vá một tài liệu',
  /** Adds a mutation patching the documents of the shown result */
  'vision.mutate.add.patch-result': 'Vá các tài liệu trong kết quả',
  /** Shown once the mutations were applied */
  'vision.mutate.applied': undefined, // 'Applied to {{dataset}} in transaction {{transactionId}}. Documents changed: {{count}}.'
  /** Button applying the mutations a dry run showed */
  'vision.mutate.apply': 'Áp dụng vào {{dataset}}',
  /** Heading of the error shown when applying the mutations failed */
  'vision.mutate.apply-failed': 'Các mutation chưa được áp dụng',
  /** Next to Apply while the mutations as they are have had no dry run */
  'vision.mutate.apply-needs-preview':
    'Áp dụng sẽ gửi những gì lần chạy thử đã hiển thị: hãy chạy thử trước.',
  /** Option giving array items without a _key one */
  'vision.mutate.auto-keys': 'Thêm _key vào các phần tử mảng chưa có',
  /** Under the option giving array items a _key */
  'vision.mutate.auto-keys.description':
    'Studio cần có _key trên mọi phần tử mảng để chỉnh sửa nó.',
  /** Button showing a document's changes in the dry run */
  'vision.mutate.changes': 'Thay đổi',
  /** Shown instead of a document's changes when they could not be loaded or rendered */
  'vision.mutate.changes-failed': 'Không thể hiển thị các thay đổi.',
  /** Button retrying to show a document's changes */
  'vision.mutate.changes-retry': 'Thử lại',
  /** What the Mutate panel does */
  'vision.mutate.description':
    'Viết các mutation theo định dạng Mutations API chấp nhận, trong một danh sách: create, createOrReplace, createIfNotExists, delete và patch, theo ID hoặc bằng truy vấn GROQ. Chạy thử cho biết các mutation sẽ tác động thế nào đến từng tài liệu mà không thay đổi gì; sau đó Áp dụng sẽ ghi chúng vào dataset trong một giao dịch, bằng tài khoản của bạn.',
  /** What the API says went wrong with one of the mutations */
  'vision.mutate.failure-item': 'Mutation {{index}}: {{message}}',
  /** Tooltip and accessible label of the button opening the generate mutations field */
  'vision.mutate.generate.button': 'Tạo mutation',
  /** Explanation under the generate mutations field */
  'vision.mutate.generate.description':
    'Sanity Agent Actions viết các mutation dựa trên mô tả của bạn, các tài liệu trong kết quả và kiểu của chúng, và một lần chạy thử sẽ kiểm tra mỗi lần thử; mỗi lần thử tốn một AI credit. Chúng thay thế các mutation hiện có ở đây, và bạn có thể hoàn tác để khôi phục; không có gì được ghi cho đến khi bạn áp dụng.',
  /** Shown when no mutations could be generated, above the reason */
  'vision.mutate.generate.failed': 'Không thể tạo các mutation',
  /** Accessible label of the description field in the generate mutations bar */
  'vision.mutate.generate.label': 'Các mutation nên làm gì?',
  /** Placeholder of the description field in the generate mutations bar */
  'vision.mutate.generate.placeholder': 'Đổi tiêu đề của các tài liệu trong kết quả thành foobar',
  /** Shown while the first attempt at the mutations is written */
  'vision.mutate.generate.progress': 'Đang viết các mutation…',
  /** Shown while an attempt the dry run turned down is retried */
  'vision.mutate.generate.progress-retry': 'Đang sửa các mutation (lần thử {{attempt}}/{{max}})…',
  /** Under the dry run: the fields the diffs leave out */
  'vision.mutate.hiding': 'Các thay đổi bỏ qua {{fields}}, giống như History.',
  /** Shown when the mutations are not valid JSON */
  'vision.mutate.invalid-json': 'Các mutation không phải JSON hợp lệ: {{message}}',
  /** Shown when a mutation does not name exactly one thing to do */
  'vision.mutate.invalid-mutation':
    'Mutation {{index}} cần đúng một trong các thao tác create, createOrReplace, createIfNotExists, delete hoặc patch.',
  /** Label of the mutations editor */
  'vision.mutate.mutations': 'Mutation',
  /** The dry run touched no documents */
  'vision.mutate.no-documents': 'Các mutation không tác động đến tài liệu nào.',
  /** Shown when the JSON is not a list of mutations */
  'vision.mutate.not-a-list':
    'Hãy viết một danh sách mutation, một mutation đơn lẻ, hoặc một request body chứa danh sách mutation.',
  /** Under the dry run when it touched more documents than it compares */
  'vision.mutate.not-shown': undefined, // 'Documents also touched, not compared here: {{count}}'
  /** A document the mutations create */
  'vision.mutate.operation.create': 'Tạo',
  /** A document the mutations delete */
  'vision.mutate.operation.delete': 'Xóa',
  /** A document the mutations touch without changing its content */
  'vision.mutate.operation.none': 'Không thay đổi',
  /** A document the mutations change */
  'vision.mutate.operation.update': 'Cập nhật',
  /** Button running the mutations as a dry run */
  'vision.mutate.preview': 'Chạy thử',
  /** Heading of the error shown when the dry run failed */
  'vision.mutate.preview-failed': 'Chạy thử không thành công',
  /** Heading of the dry run's outcome */
  'vision.mutate.preview-heading': 'Chạy thử',
  /** Shown over a dry run made for other mutations, another dataset or other options */
  'vision.mutate.stale':
    'Các mutation, dataset hoặc các tùy chọn đã thay đổi sau lần chạy thử này. Hãy chạy lại để áp dụng chúng.',
  /** How many documents the dry run changes and leaves as they are */
  'vision.mutate.summary': 'Đã thay đổi: {{changed}} · Không thay đổi: {{unchanged}}',
  /** In the Response panel: whether a cache answered the query */
  'vision.network.cache': 'Bộ nhớ đệm',
  /** The API CDN answered from its cache */
  'vision.network.cache.hit': 'Trúng',
  /** Under the details of a CDN cache hit */
  'vision.network.cache.hit-explained':
    'CDN đã trả lời bằng phản hồi được lưu trong bộ nhớ đệm, từ một vị trí gần bạn; truy vấn không đến được API.',
  /** The API CDN answered with a response this session had not seen */
  'vision.network.cache.miss': 'Trượt, theo những gì phiên này có thể nhận biết',
  /** The API answered, which caches nothing */
  'vision.network.cache.none': 'Không có, API trả lời mọi yêu cầu bằng nội dung mới',
  /** In the Response panel: the round trip, from sending the query to the end of the response */
  'vision.network.end-to-end-time': 'Thời gian toàn trình',
  /** In the Response panel: the endpoint that answered */
  'vision.network.endpoint': 'Được trả lời bởi',
  /** The live API answered */
  'vision.network.endpoint.api': 'API',
  /** The API CDN answered */
  'vision.network.endpoint.cdn': 'API CDN',
  /** In the Response panel: the time the query took on the server */
  'vision.network.execution-time': 'Thời gian thực thi',
  /** In the Response panel: the HTTP method the query was sent with */
  'vision.network.method': 'Phương thức',
  /** The query and its params went in the URL */
  'vision.network.method.get': 'GET, với truy vấn và tham số trong URL',
  /** The query and its params went in the request body */
  'vision.network.method.post': 'POST, với truy vấn và tham số dưới dạng JSON body',
  /** Under the method of a POST request: why the query was not sent in the URL */
  'vision.network.method.post-explained':
    'Truy vấn và tham số có {{size}} ký tự khi ở dạng search params; từ {{limit}} trở lên, @sanity/client gửi chúng dưới dạng JSON body, vì API giới hạn độ dài của URL. Các tùy chọn vẫn nằm trong URL.',
  /** In the Response panel: the region the query ran in */
  'vision.network.region': 'Truy vấn chạy tại',
  /** The response did not say where the query ran */
  'vision.network.region.unknown': 'Không được báo cáo',
  /**
   * In the Response panel: the round trip and the time on the server
   * @deprecated no longer in use
   */
  'vision.network.timing': 'Thời gian',
  /** In the Response panel: the trace of the request, for Sanity support */
  'vision.network.trace': 'Trace ID',
  /** Tooltip next to the endpoint in the Response panel while queries go to the API */
  'vision.network.use-cdn-hint': 'Bật Use the API CDN trong Options để gửi truy vấn qua CDN.',
  /** Names the info button that shows how to send queries through the API CDN */
  'vision.network.use-cdn-hint.label': 'Giới thiệu về API CDN',
  /** Label of the browser's marker on the Response panel's globe, placed from its time zone */
  'vision.network.you': 'Bạn',
  /** Heading of the API version list's dated versions, below its Today option */
  'vision.options.api-version.dated': 'Các phiên bản theo ngày',
  /** Under vX in the API version list */
  'vision.options.api-version.experimental': 'Thử nghiệm',
  /** Under v1 in the API version list */
  'vision.options.api-version.legacy': 'Cũ, không khuyến nghị',
  /** Under the first option of the API version list, which is today's date */
  'vision.options.api-version.today': 'Hôm nay',
  /** Under the API version content variants need, in the API version list */
  'vision.options.api-version.variants': 'Bắt buộc đối với các biến thể',
  /** The first and default option of the dataset, perspective and variant menus, which follows the workspace and navbar */
  'vision.options.auto': 'Tự động',
  /** What a picker's button shows while Auto is selected; the name is what Auto resolves to */
  'vision.options.auto.button': 'Tự động ({{name}})',
  /** Label of the Options field that holds the API CDN switch */
  'vision.options.caching-label': 'Bộ nhớ đệm',
  /** Under the dataset menu's Auto option: the workspace's dataset, which it follows */
  'vision.options.dataset.auto.subtitle': 'dataset của workspace: {{dataset}}',
  /** Shown in the dataset menu when the search matches no dataset */
  'vision.options.dataset.no-matches': 'Không có dataset nào khớp',
  /** Heading of the dataset menu's datasets no workspace of this project uses */
  'vision.options.dataset.other-datasets': 'Các dataset khác',
  /** Placeholder of the search field at the top of the dataset menu */
  'vision.options.dataset.search-placeholder': 'Tìm kiếm dataset',
  /** Heading of the dataset menu's datasets the other workspaces of this project use */
  'vision.options.dataset.workspace-datasets': 'Các dataset của workspace',
  /** Label for the "Include content source map" switch */
  'vision.options.include-source-map': 'Bao gồm content source map',
  /** Description for the "Include content source map" switch, in its info tooltip */
  'vision.options.include-source-map.description':
    'Thêm resultSourceMap vào phản hồi, hiển thị trong tab Content Source Map.',
  /** Under the perspective menu's Auto option; the name is the navbar's perspective */
  'vision.options.perspective.auto.subtitle': 'Theo studio: {{name}}',
  /** Under the perspective menu's API default option while the API version does not parse */
  'vision.options.perspective.default.subtitle': 'Theo mặc định của phiên bản API',
  /**
   * Under the perspective menu's API default option: the perspective the API applies to a query
   * without one, for the selected API version
   */
  'vision.options.perspective.default.subtitle-for-version':
    'Mặc định là {{perspective}} trên phiên bản API {{apiVersion}}',
  /** Names the help button beside the perspective menu, which explains perspectives */
  'vision.options.perspective.help': 'Giới thiệu về perspective',
  /** Heading of the perspective menu's group of perspectives only Vision offers */
  'vision.options.perspective.more': 'Thêm perspective',
  /** Shown in the perspective menu when the search matches no perspective */
  'vision.options.perspective.no-matches': 'Không có perspective nào khớp',
  /**
   * Notice in Options while the API version is too old for any perspective, so queries go out
   * without one. The perspective is named as the perspective select names it; the required
   * version is the first one that takes perspectives.
   */
  'vision.options.perspective.not-sent':
    'Perspective {{perspective}} không được gửi: phiên bản API {{apiVersion}} không hỗ trợ perspective, nên các truy vấn chạy mà không có perspective. Hãy dùng {{requiredApiVersion}} trở lên để áp dụng.',
  /**
   * Notice in Options while the API version is too old for release perspectives (a pinned
   * release, scheduled drafts), so queries go out without a perspective. The required version is
   * the first one that takes releases in a perspective.
   */
  'vision.options.perspective.not-sent-release':
    'Perspective {{perspective}} không được gửi: phiên bản API {{apiVersion}} không hỗ trợ perspective của bản phát hành, nên các truy vấn chạy mà không có perspective. Hãy dùng {{requiredApiVersion}} trở lên để áp dụng.',
  /** Under the perspective menu's raw option */
  'vision.options.perspective.raw.subtitle':
    'Mọi tài liệu như được lưu trữ, bao gồm bản nháp và các phiên bản',
  /** Placeholder of the search field at the top of the perspective menu */
  'vision.options.perspective.search-placeholder': 'Tìm kiếm perspective',
  /** Label of the switch that sends queries to the API CDN */
  'vision.options.use-cdn': 'Dùng API CDN',
  /** Note in the API CDN switch's info tooltip while the studio signs in with a cookie */
  'vision.options.use-cdn.anonymous':
    'Studio này đăng nhập bạn bằng cookie, mà API CDN không bao giờ nhận được: nó phản hồi như với khách truy cập ẩn danh, với những gì một dataset công khai hiển thị.',
  /**
   * Why the API CDN is asked for but not used: the perspective is the one the perspective
   * select shows, such as "Global (drafts)"
   */
  'vision.options.use-cdn.blocked':
    'API CDN không phục vụ bản nháp hoặc bản phát hành, nên các truy vấn với perspective {{perspective}} sẽ đi tới API. Với published hoặc raw, chúng dùng CDN.',
  /** Heading of the notice shown while the perspective keeps queries off the API CDN */
  'vision.options.use-cdn.blocked.title': 'Truy vấn đi tới API, không phải CDN',
  /** Description of the API CDN switch, in its info tooltip */
  'vision.options.use-cdn.description':
    'Gửi truy vấn tới API CDN, giống useCdn: true trong @sanity/client, với các perspective published và raw: bản nháp và bản phát hành luôn đi tới API. Phản hồi được lưu đệm tối đa một phút; bảng Response cho biết khi nào một phản hồi đến từ bộ nhớ đệm.',
  /** The short line under the API CDN switch; the rest is in its tooltip */
  'vision.options.use-cdn.summary': 'Phản hồi được lưu đệm, cho published và raw',
  /** Button in the API CDN notice switching the tab to the published perspective */
  'vision.options.use-cdn.use-published': 'Dùng perspective published',
  /** Label of the variant field */
  'vision.options.variant-label': 'Biến thể',
  /** Under the variant menu's Auto option; the name is the navbar's variant */
  'vision.options.variant.auto.subtitle': 'Theo studio: {{name}}',
  /** Under the variant menu's Auto option while the navbar has no variant selected */
  'vision.options.variant.auto.subtitle-none': 'Theo studio, hiện chưa chọn biến thể nào',
  /** Variant option sending no variant */
  'vision.options.variant.none': 'Không',
  /** Under the variant menu's None option */
  'vision.options.variant.none.subtitle': 'Truy vấn không có biến thể',
  /**
   * Accessible name of the chip in the request column's action bar while the tab queries another
   * dataset than the workspace; the chip shows a database icon and the dataset name
   */
  'vision.overrides.dataset.button': 'Dataset {{dataset}}',
  /** Tooltip of the dataset override chip */
  'vision.overrides.dataset.tooltip':
    'Dataset {{dataset}} khác với dataset của workspace {{workspaceDataset}}. Chọn để thay đổi trong Tùy chọn.',
  /**
   * Accessible name of the chip in the request column's action bar while the tab's perspective
   * differs from the navbar's; the chip shows the perspective menu's icon and the perspective name
   */
  'vision.overrides.perspective.button': 'Perspective {{perspective}}',
  /** Tooltip of the perspective override chip; both names as the perspective select shows them */
  'vision.overrides.perspective.tooltip':
    'Perspective {{perspective}} khác với perspective toàn cục {{globalPerspective}}. Chọn để thay đổi trong Tùy chọn.',
  /** Chip in the request column's action bar while the tab sends no variant but the navbar has one */
  'vision.overrides.variant.button': 'Không có biến thể',
  /** Tooltip of the variant override chip */
  'vision.overrides.variant.tooltip':
    'Truy vấn không gửi biến thể, khác với biến thể toàn cục {{variant}}. Chọn để thay đổi trong Tùy chọn.',
  /** Accessible label for collapsing a bottom panel */
  'vision.panel.collapse': 'Thu gọn bảng',
  /** Label of the Delta tab in the response panel, which tests the query in delta mode */
  'vision.panel.delta': 'Delta',
  /** Accessible label for expanding a bottom panel */
  'vision.panel.expand': 'Mở rộng bảng điều khiển',
  /** Label of the "Explain" tab in the response panel: the query plan and an explanation */
  'vision.panel.explain': 'Giải thích',
  /** Label of the Functions tab in the request panel */
  'vision.panel.functions': 'Hàm',
  /** Label of the "History" tab in the response panel */
  'vision.panel.history': 'Lịch sử',
  /** Label of the "Lint" tab in the request panel, listing the query's lint findings */
  'vision.panel.lint': 'Lint',
  /** Label of the Lint tab when the query has findings. `count` is how many */
  'vision.panel.lint-count': undefined, // 'Lint ({{count}})'
  /** Label of the Mutate tab in the response panel, which runs and applies mutations */
  'vision.panel.mutate': 'Mutate',
  /** Label of the "Options" panel in the request column */
  'vision.panel.options': 'Tùy chọn',
  /** Label of the "Response" tab in the response panel */
  'vision.panel.response': 'Phản hồi',
  /** Label of the "Content Source Map" tab in the response panel */
  'vision.panel.source-map': 'Content Source Map',
  /** Button adding an item to a list param in the params form */
  'vision.params-form.add-item': 'Thêm mục',
  /** Placeholder of a params form field that takes any JSON value */
  'vision.params-form.any-placeholder':
    'Bất kỳ giá trị JSON nào; văn bản khác sẽ được gửi dưới dạng chuỗi',
  /** Accessible label of the button setting a param the query treats as optional to null */
  'vision.params-form.clear': 'Đặt ${{name}} thành null',
  /** Accessible label of the info icon showing a params form field's type and usages */
  'vision.params-form.details': 'Giới thiệu về ${{name}}',
  /** Shown in the params form when the query uses no params */
  'vision.params-form.empty':
    'Truy vấn không dùng tham số nào. Mỗi $name trong truy vấn sẽ có một trường tại đây.',
  /** Shown in the params form while the params JSON cannot be parsed */
  'vision.params-form.invalid-json':
    'Các tham số không phải là JSON hợp lệ. Hãy sửa chúng trong chế độ xem JSON để chỉnh sửa tại đây.',
  /** A boolean param's value is not true or false; it is sent anyway */
  'vision.params-form.invalid.boolean': 'Không phải true hoặc false; được gửi dưới dạng {{value}}',
  /** A document type param's value is not a document type of the workspace; it is sent anyway */
  'vision.params-form.invalid.document-type':
    'Không phải loại tài liệu trong workspace này; vẫn được gửi',
  /** A whole number param (a slice bound, a count, a field of whole numbers) holds a fraction */
  'vision.params-form.invalid.integer': 'Không phải số nguyên; vẫn được gửi',
  /** A list param's value is not a list; it is sent anyway */
  'vision.params-form.invalid.list': 'Không phải danh sách; được gửi dưới dạng {{value}}',
  /** A number param's value is above the largest value the query or the schema takes */
  'vision.params-form.invalid.max': 'Lớn hơn {{max}}; vẫn được gửi',
  /** A number param's value is below the smallest value the query or the schema takes */
  'vision.params-form.invalid.min': 'Nhỏ hơn {{min}}; vẫn được gửi',
  /** A number param's value is not a number; it is sent anyway */
  'vision.params-form.invalid.number': 'Không phải số; được gửi dưới dạng văn bản',
  /** A param's value is not one of the values the schema allows; it is sent anyway */
  'vision.params-form.invalid.option': 'Không phải một trong các giá trị đã biết; vẫn được gửi',
  /** A text param's value is not text; it is sent anyway */
  'vision.params-form.invalid.string': 'Không phải văn bản; được gửi dưới dạng {{value}}',
  /** Accessible label of an item input of a list param in the params form */
  'vision.params-form.item-label': '${{name}}, mục {{index}}',
  /** Placeholder of an item input of a list param in the params form */
  'vision.params-form.item-placeholder': 'Mục',
  /**
   * Shown under a list param in the Form view when it has more items than the form renders.
   * Switch to the JSON view to edit the rest.
   */
  'vision.params-form.list-truncated': undefined, // 'Showing the first {{shown}} of {{count}} items. Switch to JSON to edit the rest.'
  /** Shown in the params form when the workspace schema could not be read */
  'vision.params-form.no-schema':
    'Các kiểu chỉ được lấy từ truy vấn: không thể đọc schema của workspace.',
  /** Shown in the params form while the params JSON is valid but not an object, such as a list; fields would replace it */
  'vision.params-form.not-an-object':
    'Các tham số không phải là một đối tượng JSON nên được gửi dưới dạng {}. Hãy đổi chúng thành đối tượng trong chế độ xem JSON để chỉnh sửa tại đây.',
  /** Placeholder of a params form field without a value, and the state of an unset boolean */
  'vision.params-form.not-set': 'Chưa đặt',
  /** Placeholder of a params form field whose param is null; typing sends text instead */
  'vision.params-form.null': 'null',
  /** Accessible label of the preview of an object param, which opens a dialog to edit its keys */
  'vision.params-form.object.edit': 'Chỉnh sửa {{name}}',
  /** In the dialog of an object param whose keys are neither read by the query nor set */
  'vision.params-form.object.empty':
    'Truy vấn không đọc khóa nào của tham số này. Hãy dùng JSON của tham số để thêm khóa.',
  /** Button removing a param the query does not use from the params */
  'vision.params-form.remove': 'Xóa',
  /** Button removing every param the query does not use from the params */
  'vision.params-form.remove-all': 'Xóa tất cả',
  /** Accessible label of the button removing an item from a list param */
  'vision.params-form.remove-item': 'Xóa mục',
  /** Tooltip of the alert icon of a params form field whose param has no value */
  'vision.params-form.required': 'Truy vấn sẽ thất bại cho đến khi tham số này có giá trị',
  /** Shown in the params form when the query does not parse */
  'vision.params-form.syntax-error':
    'Không thể phân tích truy vấn nên các tham số được liệt kê mà không có kiểu.',
  /** In the details tooltip of a params form field: the type of value the query expects */
  'vision.params-form.type-detail': 'kiểu: {{type}}',
  /** Type hint of a params form field: any JSON value */
  'vision.params-form.type.any': 'bất kỳ giá trị JSON nào',
  /** Type hint of a params form field: true or false */
  'vision.params-form.type.boolean': 'true hoặc false',
  /** Type hint of a params form field: an ISO 8601 date and time */
  'vision.params-form.type.datetime': 'ngày và giờ (ISO 8601)',
  /** Type hint of a params form field: a document ID */
  'vision.params-form.type.document-id': 'ID tài liệu',
  /** Type hint of a params form field: one of the workspace's document types */
  'vision.params-form.type.document-type': 'loại tài liệu',
  /** Type hint of a params form field: a whole number */
  'vision.params-form.type.integer': 'số nguyên',
  /** Type hint of a params form field: a list of values */
  'vision.params-form.type.list': 'danh sách, mỗi phần tử là {{type}}',
  /** Type hint of a params form field: a number with a largest value */
  'vision.params-form.type.max': '{{type}}, tối đa {{max}}',
  /** Type hint of a params form field: a number with a smallest value */
  'vision.params-form.type.min': '{{type}}, tối thiểu {{min}}',
  /** Type hint of a params form field: a number */
  'vision.params-form.type.number': 'số',
  /** Type hint of a params form field: an object whose keys the query reads */
  'vision.params-form.type.object': 'đối tượng',
  /** Type hint of a params form field: one of the values the schema allows */
  'vision.params-form.type.options': undefined, // '{{type}}, one of {{count}} values'
  /** Type hint of a params form field: a number between a smallest and a largest value */
  'vision.params-form.type.range': '{{type}}, từ {{min}} đến {{max}}',
  /** Type hint of a params form field: text */
  'vision.params-form.type.string': 'văn bản',
  /** Accessible label of the info icon by the unused params heading, about where types come from */
  'vision.params-form.types-details': 'Giới thiệu về các kiểu tham số',
  /** Heading of the params the query does not use, listed in the params form */
  'vision.params-form.unused': 'Không được truy vấn sử dụng',
  /** Before the expressions that use a param, in the params form */
  'vision.params-form.used-in': 'Được dùng trong',
  /** Accessible label of the `…` menu next to the params view tabs */
  'vision.params.actions': 'Thao tác với tham số',
  /** Accessible label of the button next to the params view tabs that copies the params */
  'vision.params.copy': 'Sao chép tham số',
  /** Accessible name of the params JSON editor */
  'vision.params.editor': 'Tham số truy vấn, JSON',
  /** Menu item in the params `…` menu exporting TypeScript types for the params */
  'vision.params.export-typescript': 'Xuất TypeScript…',
  /** Tooltip of the params export menu items when the query uses no params */
  'vision.params.export-unavailable': 'Truy vấn không dùng tham số nào để xuất kiểu',
  /** Menu item in the params `…` menu exporting a Zod schema for the params */
  'vision.params.export-zod': 'Xuất Zod…',
  /** Note at the top of the dialog exporting types for the params */
  'vision.params.export.source':
    'Được suy luận từ cách truy vấn sử dụng từng tham số, dựa trên schema của workspace, giống cách biểu mẫu tham số xác định kiểu.',
  /** Shown in the params export dialog when the workspace schema could not be read */
  'vision.params.export.source-no-schema':
    'Được suy luận từ cách truy vấn sử dụng từng tham số. Không thể đọc schema của workspace, nên các tham số được so sánh với trường chỉ được xác định kiểu trong phạm vi truy vấn cho biết.',
  /** Caution in the params export dialog when the query does not parse */
  'vision.params.export.syntax-error':
    'Truy vấn không thể phân tích cú pháp, nên các tham số được coi là unknown cho đến khi truy vấn hợp lệ.',
  /** Title of the dialog exporting TypeScript types for the params */
  'vision.params.export.title-typescript': 'Xuất tham số dưới dạng TypeScript',
  /** Title of the dialog exporting a Zod schema for the params */
  'vision.params.export.title-zod': 'Xuất tham số dưới dạng Zod',
  /** Accessible label of the button next to the params view menu that reformats the params JSON */
  'vision.params.format': 'Định dạng tham số',
  /** Accessible label of the params view dropdown, with the view it shows such as JSON */
  'vision.params.view.button': 'Chỉnh sửa tham số dưới dạng: {{view}}',
  /** Menu item editing the params as a form inferred from the query */
  'vision.params.view.form': 'Biểu mẫu',
  /** Menu item editing the params as JSON */
  'vision.params.view.json': 'JSON',
  /** Accessible label of the menu switching how the params are edited */
  'vision.params.view.label': 'Chỉnh sửa tham số dưới dạng',
  /** Toast shown after a query URL was pasted and loaded into the tab */
  'vision.paste.parsed': 'Đã tải truy vấn từ URL đã dán',
  /** Toast shown after a curl command for a query was pasted and loaded into the tab */
  'vision.paste.parsed-curl': 'Đã tải truy vấn từ lệnh cURL đã dán',
  /** Toast shown when a pasted URL used a content variant the tab does not send */
  'vision.paste.unavailable-variant':
    'URL đã dán dùng biến thể "{{variant}}"; hãy chọn biến thể đó trên thanh điều hướng để chạy truy vấn với nó.',
  /** Toast shown when the dataset of a pasted URL is not available here */
  'vision.paste.unknown-dataset':
    'dataset "{{dataset}}" trong URL đã dán không khả dụng ở đây, giữ nguyên dataset hiện tại.',
  /** Toast shown when the perspective of a pasted URL cannot be used */
  'vision.paste.unsupported-perspective':
    'Perspective trong URL đã dán không được hỗ trợ ở đây, giữ nguyên perspective hiện tại.',
  /** Toast shown when a pasted URL used a content variant, but this workspace has variants switched off */
  'vision.paste.variants-disabled':
    'URL đã dán sử dụng biến thể "{{variant}}"; workspace này đã tắt biến thể, nên truy vấn chạy mà không có biến thể đó.',
  /** Accessible label for the query actions menu */
  'vision.query.actions': 'Hành động truy vấn',
  /** Tooltip when automatic refetching is not available for the API version */
  'vision.query.auto-refetch.unsupported': 'Tự động tải lại cần API phiên bản v2021-03-25 trở lên.',
  /** Accessible label of the button in the query editor's corner that copies the query */
  'vision.query.copy': 'Sao chép truy vấn',
  /** Accessible name of the query editor */
  'vision.query.editor': 'Truy vấn GROQ',
  /** Menu item opening the export query dialog */
  'vision.query.export': 'Xuất truy vấn…',
  /** Accessible label of the button in the query editor's corner that reformats the query */
  'vision.query.format': 'Định dạng truy vấn',
  /** Toast shown when the query could not be reformatted */
  'vision.query.prettify.failed': 'Không thể định dạng truy vấn',
  /** The Fetch button while a fetch is running, stopping it; paired with Stop live */
  'vision.query.stop': 'Dừng',
  /** Tooltip and accessible label of the Stop button, which stops the running fetch only */
  'vision.query.stop.description': 'Dừng tải dữ liệu',
  /**
   * Button next to Fetch in the classic tool that switches to the redesigned one
   * @deprecated no longer in use
   */
  'vision.redesign.try': 'Dùng thử giao diện mới',
  /**
   * Tooltip of the button next to Fetch in the classic tool that switches to the redesign
   * @deprecated no longer in use
   */
  'vision.redesign.try.description':
    'Chuyển sang Vision được thiết kế lại, bản beta. Bạn có thể chuyển lại bất cứ lúc nào từ thanh bên của nó.',
  /** Empty state of the response panel before anything was fetched */
  'vision.response.empty': 'Chưa tải dữ liệu nào',
  /** Label for the payload size in the response tab */
  'vision.response.payload-size': 'Kích thước payload',
  /** Label for the sync tags in the response tab */
  'vision.response.sync-tags': 'Sync tag',
  /** Shown when the response carried no sync tags */
  'vision.response.sync-tags.none': 'Không có sync tag nào trong phản hồi',
  /** Tooltip of a sync tag that stands for the whole of another dataset, read through a cross-dataset reference */
  'vision.response.sync-tags.other-dataset':
    'Tag này bao phủ toàn bộ dataset “{{dataset}}”, được đọc thông qua tham chiếu liên dataset. Với Sanity Live hoặc live fetch, bất kỳ thay đổi nào trong dataset đó đều kích hoạt tải lại.',
  /** Under the sync tags when some of them stand for nothing the lookup could find */
  'vision.response.sync-tags.partly-resolved': undefined, // '{{count}} of {{total}} sync tags could not be resolved and are shown as they came.'
  /** Under the sync tags when looking up what they stand for failed */
  'vision.response.sync-tags.resolve-failed': 'Không thể phân giải các sync tag: {{message}}',
  /** Under the sync tags while the lookup of what they stand for is running */
  'vision.response.sync-tags.resolving': 'Đang phân giải sync tag…',
  /** Tooltip of the Sync tags label while it shows what the tags stand for */
  'vision.response.sync-tags.show-raw': 'Hiển thị sync tag ở dạng gốc',
  /** Tooltip of the Sync tags label while it shows the tags as they came */
  'vision.response.sync-tags.show-resolved': 'Hiển thị ý nghĩa của các sync tag',
  /** Tooltip of a sync tag the lookup could not resolve */
  'vision.response.sync-tags.unresolved':
    'Chưa phân giải: không có type, slug, document hoặc dataset nào mà truy vấn so sánh hoặc đọc trả về tag này trong {{budget}} lần thăm dò của việc tra cứu.',
  /** Tooltip of the sync tag that stands for the whole dataset, the `*` or `ALL` tag */
  'vision.response.sync-tags.wildcard':
    'Tag này bao phủ toàn bộ dataset. Với Sanity Live hoặc live fetch, bất kỳ thay đổi nào trong dataset đều kích hoạt tải lại.',
  /** Under the query URL when the request went out as a POST body rather than that URL */
  'vision.response.url.sent-as-post':
    'Đã gửi dưới dạng nội dung POST: truy vấn và tham số quá dài cho một URL, nên @sanity/client đã gửi chúng dưới dạng JSON. Dán URL này vào Vision vẫn tải được truy vấn.',
  /** Toast shown after the whole result was copied from the result tree or graph */
  'vision.result.copied': 'Đã sao chép kết quả vào bảng nhớ tạm',
  /** Toast shown after a value in the result was copied, with its path such as [0].author.name */
  'vision.result.copied-value': 'Đã sao chép {{path}}',
  /**
   * Button in the result's action bar copying the result as JSON
   * @deprecated no longer in use
   */
  'vision.result.copy': 'Sao chép kết quả',
  /** Button next to each property in the result tree, copying its value */
  'vision.result.copy-value': 'Sao chép giá trị',
  /** Toast confirming the document list copied a document's ID */
  'vision.result.documents.copied-id': 'Đã sao chép {{id}}',
  /** Button on a row of the document list copying the document's ID */
  'vision.result.documents.copy-id': 'Sao chép ID',
  /** Empty state of a document list whose result lists no documents */
  'vision.result.documents.empty': 'Kết quả không liệt kê tài liệu nào',
  /** Button in the document list that has Agent Actions change the query for the list to show it */
  'vision.result.documents.fit': 'Cập nhật truy vấn bằng AI',
  /** Shown beside the button over a list whose rows lack attributes the list shows, which it names */
  'vision.result.documents.fit.description':
    'Các hàng này không có {{fields}}. Agent Actions có thể thêm chúng vào truy vấn, đồng thời giữ nguyên bộ lọc và chú thích; mỗi lần thử sử dụng một tín dụng AI.',
  /** Shown under the expected shape when the result is not a document list */
  'vision.result.documents.fit.description-invalid':
    'Agent Actions có thể thay đổi truy vấn để liệt kê tài liệu, đồng thời giữ nguyên bộ lọc và chú thích; mỗi lần thử sử dụng một tín dụng AI.',
  /** Shown when the query could not be changed for the document list, above the reason */
  'vision.result.documents.fit.failed': 'Không thể cập nhật truy vấn',
  /** Shown while the first attempt at the query for the document list is written */
  'vision.result.documents.fit.progress': 'Đang cập nhật truy vấn cho danh sách…',
  /** Shown when some items of the result have no _id, with how many and how many items there are */
  'vision.result.documents.invalid.missing-id': undefined, // '{{count}} of {{total}} items have no _id, so Documents cannot list them. _id is required. _type, title, subtitle and media are optional. Expected shape:'
  /** Shown when the result is not an array, so Documents cannot list it */
  'vision.result.documents.invalid.not-array':
    'Kết quả này không phải là mảng nên Documents không thể liệt kê. Bắt buộc có _id. _type, title, subtitle và media là tùy chọn. Cấu trúc mong đợi:',
  /** Button on a row of the document list opening the document in a new browser tab */
  'vision.result.documents.open-new-tab': 'Mở trong tab mới',
  /** Tooltip and accessible label of the button after an `_id` or `_ref` in the result tree, opening that document */
  'vision.result.edit-document': 'Chỉnh sửa tài liệu',
  /** Accessible name of the read-only editor showing the result as JSON */
  'vision.result.editor': 'Kết quả, JSON',
  /** Empty state of the result view */
  'vision.result.empty': 'Chạy truy vấn để xem kết quả tại đây',
  /** Menu item saving the result as a CSV file */
  'vision.result.export-csv': 'Lưu dưới dạng CSV…',
  /** Menu item saving the result as a JSON file */
  'vision.result.export-json': 'Lưu dưới dạng JSON…',
  /** Menu item opening the TypeScript export dialog */
  'vision.result.export-typescript': 'Xuất TypeScript…',
  /** Menu item opening the Zod export dialog */
  'vision.result.export-zod': 'Xuất Zod…',
  /** Button on a graph node hiding the objects and arrays it holds */
  'vision.result.graph.collapse': 'Ẩn nội dung bên trong',
  /** Button on a collapsed graph node showing the objects and arrays it holds again */
  'vision.result.graph.expand': undefined, // 'Show the {{count}} objects and arrays it holds'
  /** Button fitting the whole graph in view */
  'vision.result.graph.fit': 'Vừa khung nhìn',
  /** Accessible label of the graph, saying how to move around in it */
  'vision.result.graph.label':
    'Biểu đồ kết quả: kéo để di chuyển, cuộn để thu phóng; khi đang được chọn, phím mũi tên để di chuyển, + và - để thu phóng, 0 để vừa khung nhìn',
  /** Ends the note on a graph that leaves part of this result out */
  'vision.result.graph.left-out-hint': 'Chế độ xem cây và JSON hiển thị toàn bộ.',
  /** The last row of a graph node with more entries than it lists */
  'vision.result.graph.more': undefined, // '… {{count}} more'
  /** Note on a graph of a result with more objects and arrays than it draws */
  'vision.result.graph.node-limit': 'Chỉ {{nodes}} đối tượng và mảng đầu tiên được vẽ.',
  /**
   * Note on a graph whose objects or arrays have more entries than it lists; the nodes are the
   * ones in this result, each with its number of entries
   */
  'vision.result.graph.partial': 'Chỉ {{rows}} mục đầu tiên được liệt kê cho {{nodes}}.',
  /** After the objects and arrays the note names, how many more list only their first entries */
  'vision.result.graph.partial.more': undefined, // 'and {{count}} more'
  /** An object or array in the note, with how many entries it has (always more than listed) */
  'vision.result.graph.partial.node': '{{name}} ({{entries}} mục)',
  /** Title of the graph node of the result itself */
  'vision.result.graph.root': 'kết quả',
  /** Button zooming into the graph */
  'vision.result.graph.zoom-in': 'Phóng to',
  /** Button zooming out of the graph */
  'vision.result.graph.zoom-out': 'Thu nhỏ',
  /** Tooltip and accessible label of the result header's menu of export and save options */
  'vision.result.more-actions': 'Thêm hành động',
  /** Accessible label of the result view dropdown, with the view it shows such as JSON */
  'vision.result.view.button': 'Chế độ xem kết quả: {{view}}',
  /** View listing a result shaped `*[]{_id, _type, title?, subtitle?, media?}` as document previews */
  'vision.result.view.documents': 'Tài liệu',
  /** View showing the result as a graph of its objects and arrays */
  'vision.result.view.graph': 'Đồ thị',
  /** View showing the result as indented JSON text, to select and copy from */
  'vision.result.view.json': 'JSON',
  /** Accessible label of the menu that switches how the result shows */
  'vision.result.view.label': 'Chế độ xem kết quả',
  /** View showing the result as a tree to browse */
  'vision.result.view.tree': 'Cây',
  /** Empty state of the Shared tabs and Restore tabs drawers when the search matches nothing */
  'vision.saved.empty-search': 'Không có tab nào khớp với tìm kiếm của bạn',
  /** Toast shown when a shared link names an API version that does not exist */
  'vision.saved.link-invalid-api-version':
    'Không thể mở liên kết được chia sẻ này: "{{apiVersion}}" không phải là phiên bản API hợp lệ.',
  /** Toast shown when a shared link has a parameter whose value is not valid JSON */
  'vision.saved.link-invalid-params':
    'Không thể mở liên kết được chia sẻ này: giá trị của tham số "{{param}}" không phải là JSON hợp lệ.',
  /** Toast shown when a shared link carries no query */
  'vision.saved.link-missing-query':
    'Không thể mở liên kết được chia sẻ này: liên kết không có truy vấn.',
  /** Toast shown when a shared link is not the URL of a Content Lake query */
  'vision.saved.link-not-a-query-url':
    'Không thể mở liên kết được chia sẻ này: đây không phải là URL của một truy vấn.',
  /** Menu item loading a shared tab into the active tab */
  'vision.saved.load-in-current-tab': 'Tải vào tab hiện tại',
  /** Menu item opening a shared tab in a new tab */
  'vision.saved.open-in-new-tab': 'Mở trong tab mới',
  /** Toast shown when saved queries were opened as tabs, which happens once in each browser */
  'vision.saved.opened-as-tabs': undefined, // 'Saved queries opened as tabs: {{count}}'
  /** Menu item renaming a shared tab */
  'vision.saved.rename': 'Đổi tên',
  /** Toast shown when an opened shared tab used a content variant the tab does not send */
  'vision.saved.unavailable-variant':
    'Tab được chia sẻ này đã dùng biến thể "{{variant}}"; hãy chọn biến thể đó trên thanh điều hướng để chạy truy vấn với nó.',
  /** Toast shown when an opened shared tab names a dataset that is not available here */
  'vision.saved.unknown-dataset':
    'dataset "{{dataset}}" của tab được chia sẻ này không khả dụng ở đây, giữ nguyên dataset hiện tại.',
  /** Toast shown when an opened shared tab used a content variant, but this workspace has variants switched off */
  'vision.saved.variants-disabled':
    'Tab được chia sẻ này đã dùng biến thể "{{variant}}"; workspace này đã tắt biến thể, nên truy vấn chạy mà không có nó.',
  /** Completion detail of a document type name without a title, in `_type == "…"` */
  'vision.schema.editor.document-type': 'Loại tài liệu',
  /** Under a field's type in its completion info and hover: the schema types that declare it */
  'vision.schema.editor.field-of': 'Trường của {{types}}',
  /** Link at the end of an operator's hover documentation in the query editor */
  'vision.schema.editor.operator-reference': 'Tài liệu tham khảo toán tử GROQ',
  /** Under a param's type in its hover, when the params give it no value yet */
  'vision.schema.editor.param-not-set':
    'Chưa có giá trị trong params; được suy ra từ cách truy vấn sử dụng nó',
  /** Under a param's type in its hover: the type is its value in the params */
  'vision.schema.editor.param-value': 'Giá trị của nó trong params',
  /** Completion detail of the fields every document or reference has (`_id`, `_ref`) */
  'vision.schema.editor.system-field': 'Trường hệ thống',
  /** Explains the settings that switch Vision's AI features off */
  'vision.settings.ai.description':
    'Các tính năng này viết bằng Sanity Agent Actions và sử dụng tín dụng AI của tổ chức bạn. Hãy tắt những tính năng bạn không muốn dùng; lựa chọn được lưu trong trình duyệt này.',
  /** Switch in the settings for editing queries with Agent Actions */
  'vision.settings.ai.edit-query': 'Chỉnh sửa truy vấn',
  /** Description of the switch for editing queries with Agent Actions */
  'vision.settings.ai.edit-query.description': 'Chỉnh sửa sẽ thay đổi truy vấn theo mô tả của bạn.',
  /** Switch in the settings that turns every AI feature on or off */
  'vision.settings.ai.enabled': 'Dùng các tính năng AI',
  /** Switch in the settings for explaining queries with Agent Actions */
  'vision.settings.ai.explain-query': 'Giải thích truy vấn',
  /** Description of the switch for explaining queries with Agent Actions */
  'vision.settings.ai.explain-query.description':
    'Giải thích điều này cho tôi trong bảng Explain. Kế hoạch truy vấn vẫn khả dụng.',
  /** Switch in the settings for fixing lint problems with Agent Actions */
  'vision.settings.ai.fix-lint': 'Sửa lỗi lint',
  /** Description of the switch for fixing lint problems with Agent Actions */
  'vision.settings.ai.fix-lint.description':
    'Sửa bằng AI trong bảng Lint sẽ sửa các lỗi mà linter tìm thấy.',
  /** Switch in the settings for generating mutations with Agent Actions */
  'vision.settings.ai.generate-mutations': 'Tạo mutation',
  /** Description of the switch for generating mutations with Agent Actions */
  'vision.settings.ai.generate-mutations.description':
    'Tạo trong bảng Mutate sẽ viết mutation từ một mô tả.',
  /** Switch in the settings for generating queries with Agent Actions */
  'vision.settings.ai.generate-query': 'Tạo truy vấn',
  /** Description of the switch for generating queries with Agent Actions */
  'vision.settings.ai.generate-query.description': 'Tạo sẽ viết truy vấn từ một mô tả.',
  /** Title of the settings that switch Vision's AI features off */
  'vision.settings.ai.title': 'Tính năng AI',
  /** Button in the settings dialog that clears the stored state */
  'vision.settings.clear-storage': 'Xóa bộ nhớ lưu trữ',
  /** Confirmation button for clearing the storage */
  'vision.settings.clear-storage.confirm': 'Có, xóa bộ nhớ lưu trữ',
  /** Explanation of what clearing the storage does */
  'vision.settings.clear-storage.description':
    'Xóa thư viện hàm và các tab đã đóng, đồng thời đặt lại các tab đang mở và các giá trị mặc định này trong trình duyệt này. Các tab được chia sẻ vẫn được giữ lại.',
  /** Toast shown after the storage was cleared */
  'vision.settings.clear-storage.success': 'Đã xóa bộ nhớ lưu trữ',
  /** Explanation at the top of the settings dialog */
  'vision.settings.description':
    'Giá trị mặc định cho các tab mới. Các tab đang mở giữ tùy chọn riêng của chúng.',
  /** Switch in the settings that reformats a prettified query when the query editor is resized */
  'vision.settings.editor.auto-format-on-resize': 'Tự động định dạng GROQ khi thay đổi kích thước',
  /** Description of the switch that reformats a prettified query when the query editor is resized */
  'vision.settings.editor.auto-format-on-resize.description':
    'Khi trình soạn thảo truy vấn rộng hơn hoặc hẹp hơn, truy vấn đã được bố cục bằng Prettify sẽ được bố cục lại theo chiều rộng mới. Các truy vấn bạn tự định dạng được giữ nguyên.',
  /** Title of the settings section about the query editor */
  'vision.settings.editor.title': 'Trình soạn thảo truy vấn',
  /** Explains the settings that pick the snippets of the Export query dialog and their order */
  'vision.settings.export-snippets.description':
    'Các đoạn mã mà hộp thoại Export query cung cấp, hiển thị dưới dạng các tab theo thứ tự này. Hãy tắt những đoạn bạn không dùng; lựa chọn được lưu trong trình duyệt này.',
  /** Accessible label of the button that moves an export snippet one tab later */
  'vision.settings.export-snippets.move-down': 'Di chuyển {{snippet}} xuống',
  /** Accessible label of the button that moves an export snippet one tab earlier */
  'vision.settings.export-snippets.move-up': 'Di chuyển {{snippet}} lên',
  /** Button that shows every export snippet again, in the default order */
  'vision.settings.export-snippets.reset': 'Đặt lại về mặc định',
  /** Title of the settings that pick the snippets of the Export query dialog */
  'vision.settings.export-snippets.title': 'Đoạn mã xuất',
  /** Explains the setting listing the fields left out of History diffs */
  'vision.settings.history-diff.description':
    'Mỗi dòng một đường dẫn trường. Đường dẫn khớp ở mọi độ sâu của kết quả, nên _rev sẽ ẩn bản sửa đổi của mọi tài liệu trong đó. Mỗi diff vẫn có thể hiển thị chúng.',
  /** Button restoring the default fields left out of History diffs */
  'vision.settings.history-diff.reset': 'Đặt lại về mặc định',
  /** Label of the setting listing the fields left out of History diffs */
  'vision.settings.history-diff.title': 'Các trường bị ẩn khỏi diff History',
  /** Switch in the settings that lets the Sync tags row show what each tag stands for */
  'vision.settings.response.resolve-sync-tags': 'Phân giải sync tag',
  /** Description of the switch that lets the Sync tags row show what each tag stands for */
  'vision.settings.response.resolve-sync-tags.description':
    'Hiển thị các tài liệu mà mỗi sync tag trong bảng Response đại diện: mọi tài liệu, một loại, một id hoặc một slug. Nhấp vào Sync tags để chuyển sang các tag nguyên bản. Việc tìm tài liệu sẽ gửi thêm một vài truy vấn đến dataset mà phản hồi đến từ đó.',
  /** Title of the settings section about the Response panel */
  'vision.settings.response.title': 'Bảng Response',
  /** Switch in the settings that turns the Content Source Map features on */
  'vision.settings.source-map.enabled': 'Các tính năng Content Source Map',
  /** Description of the switch in the settings that turns the Content Source Map features on */
  'vision.settings.source-map.enabled.description':
    'Hiển thị tùy chọn "Include content source map" và tab Content Source Map. Khi tắt, các truy vấn và đoạn mã Export query sẽ không bao giờ yêu cầu source map.',
  /** Label of the setting picking the `resultSourceMap` value queries send */
  'vision.settings.source-map.format': 'Định dạng source map',
  /** Option of the content source map format setting: `resultSourceMap: true` */
  'vision.settings.source-map.format.default': 'Tiêu chuẩn (true)',
  /** Description of the setting picking the `resultSourceMap` value queries send */
  'vision.settings.source-map.format.description':
    'Giá trị resultSourceMap được gửi mỗi khi truy vấn yêu cầu source map: khi bật "Include content source map", từ Fetch source map và trong các đoạn mã Export query.',
  /** Option of the content source map format setting: `resultSourceMap: 'withKeyArraySelector'` */
  'vision.settings.source-map.format.with-key-array-selector':
    'Phần tử mảng theo _key (withKeyArraySelector)',
  /** Title of the settings section about Content Source Maps */
  'vision.settings.source-map.title': 'Content Source Map',
  /** Title of the settings dialog */
  'vision.settings.title': 'Cài đặt',
  /** Empty state of the shared tabs panel */
  'vision.shared.empty':
    'Chưa có tab được chia sẻ. Để chia sẻ một tab với mọi người dùng dataset này, hãy dùng Share tab trong menu More actions phía trên truy vấn của tab đó.',
  /** Shortcut description: close dialogs and menus */
  'vision.shortcuts.close': 'Đóng hộp thoại và menu',
  /** Shortcut description: close the query tab that is showing */
  'vision.shortcuts.close-tab': 'Đóng tab hiện tại',
  /** Shortcut that lists the functions matching the name being typed in the query editor */
  'vision.shortcuts.complete': 'Hoàn thành tên hàm',
  /** Shortcut description: copy the query, or the params while they have focus */
  'vision.shortcuts.copy-query': 'Sao chép truy vấn, hoặc params khi đang được focus',
  /** Shortcut that turns the selected projection, or the one around the cursor, into a custom function */
  'vision.shortcuts.extract-function': 'Trích xuất projection tại con trỏ thành một hàm',
  /** Shortcut description: run the query */
  'vision.shortcuts.fetch': 'Thực thi truy vấn',
  /**
   * Note under the editor shortcuts in the keyboard shortcuts dialog. Tab indents inside the code
   * editors, so the keyboard needs another way out of them
   */
  'vision.shortcuts.leave-editor':
    'Phím Tab dùng để thụt lề trong trình soạn thảo. Để thoát khỏi trình soạn thảo bằng bàn phím, hãy nhấn Esc, rồi nhấn Tab hoặc Shift+Tab trong vòng hai giây.',
  /** Shortcut description: open a new query tab */
  'vision.shortcuts.new-tab': 'Mở tab mới',
  /** Shortcut description: move the cursor to the next lint finding in the query editor */
  'vision.shortcuts.next-finding': 'Chuyển đến cảnh báo lint tiếp theo',
  /** Shortcut description: show the query tab after the current one, the first after the last */
  'vision.shortcuts.next-tab': 'Chuyển đến tab tiếp theo',
  /** Shortcut description: reformat the query, or the params JSON while it has focus */
  'vision.shortcuts.prettify': 'Định dạng truy vấn, hoặc JSON params khi đang được focus',
  /** Shortcut description: show the query tab before the current one, the last before the first */
  'vision.shortcuts.previous-tab': 'Chuyển đến tab trước',
  /**
   * Note under the tab shortcuts in the keyboard shortcuts dialog. Browsers keep VS Code's keys
   * for their own tabs, except in an app window, which has none; `keys` lists them, eg "⌘+N, ⌘+W"
   */
  'vision.shortcuts.tabs-app-window':
    'Các phím tắt tab riêng của VS Code cũng hoạt động trong cửa sổ ứng dụng đã cài đặt: {{keys}}',
  /** Title of the keyboard shortcuts dialog */
  'vision.shortcuts.title': 'Phím tắt',
  /** Sidebar item and drawer title for the tabs closed in the last 30 days, which can be reopened */
  'vision.sidebar.closed-tabs': 'Khôi phục tab',
  /** Sidebar toggle: show icons only */
  'vision.sidebar.collapse': 'Thu gọn thanh bên',
  /** Sidebar toggle: show labels next to the icons */
  'vision.sidebar.expand': 'Mở rộng thanh bên',
  /** Accessible label for the sidebar navigation */
  'vision.sidebar.label': 'Thanh bên Vision',
  /** Sidebar item opening the settings dialog */
  'vision.sidebar.settings': 'Cài đặt',
  /** Sidebar item and drawer title for shared tabs, the tabs stored as shared queries */
  'vision.sidebar.shared-queries': 'Tab được chia sẻ',
  /** Sidebar item opening the keyboard shortcuts dialog */
  'vision.sidebar.shortcuts': 'Phím tắt',
  /** Accessible name of the read-only editor showing the content source map as JSON */
  'vision.source-map.editor': 'Content source map, JSON',
  /** Empty state of the content source map panel */
  'vision.source-map.empty': 'Phản hồi này không có content source map.',
  /** Empty state of the content source map panel after "Fetch source map" came back without one */
  'vision.source-map.empty-after-fetch': 'Truy vấn trả về mà không có content source map.',
  /** Button in the content source map panel that runs the query once with a source map */
  'vision.source-map.fetch': 'Lấy source map',
  /** Explains the "Fetch source map" button */
  'vision.source-map.fetch.description':
    'Chạy truy vấn một lần với source map, chỉ cho tab này. Kết quả và các tùy chọn của bạn được giữ nguyên.',
  /** Shown when "Fetch source map" failed; `message` is the error */
  'vision.source-map.fetch.error': 'Không thể lấy source map: {{message}}',
  /** Explains the "Include content source map" option, next to the button that shows it */
  'vision.source-map.include-hint':
    'Để nhận source map với mỗi lần thực thi, hãy bật "Include content source map" trong Tùy chọn. Các đoạn mã truy vấn khi xuất cũng sẽ yêu cầu source map.',
  /** Beside the content source map's view menu, when the map came from "Fetch source map" */
  'vision.source-map.one-off': 'Lấy một lần, cho đến lần thực thi tiếp theo',
  /** Button in the content source map panel that opens Options on "Include content source map" */
  'vision.source-map.show-option': 'Hiển thị tùy chọn',
  /** Accessible label of the divider between the result and the response details panel */
  'vision.split.bottom-panel':
    'Thay đổi kích thước bảng chi tiết phản hồi: kéo hoặc dùng phím mũi tên; Home và End để đến giới hạn, Enter để đặt lại',
  /** Accessible label of the divider between the query editor and the params */
  'vision.split.query-params':
    'Thay đổi kích thước truy vấn và tham số: kéo hoặc dùng phím mũi tên; Home và End để đến giới hạn, Enter để đặt lại',
  /** Accessible label of the divider between the query editor and the request details panel */
  'vision.split.request-bottom-panel':
    'Thay đổi kích thước bảng chi tiết yêu cầu: kéo hoặc dùng phím mũi tên; Home và End để đến giới hạn, Enter để đặt lại',
  /** Accessible label of the divider between the request and response panes */
  'vision.split.request-response':
    'Thay đổi kích thước khung yêu cầu và phản hồi: kéo hoặc dùng phím mũi tên; Home và End để đến giới hạn, Enter để đặt lại',
  /** Toast shown when the tab being shared is the same query as one already shared */
  'vision.tabs.already-shared': 'Tab này đã được chia sẻ',
  /** Accessible label for the button closing a query tab */
  'vision.tabs.close-tab': 'Đóng tab',
  /** Accessible label for the list of query tabs */
  'vision.tabs.label': 'Các tab truy vấn',
  /** Accessible label for the button opening a new query tab */
  'vision.tabs.new-tab': 'Tab mới',
  /**
   * Menu item sharing a tab with everyone using the dataset, or sharing a shared tab again after
   * it changed, and the title of the dialog confirming a first share
   */
  'vision.tabs.share': 'Chia sẻ tab',
  /** Toast shown when sharing a tab failed */
  'vision.tabs.share-failed': 'Không thể chia sẻ tab',
  /** Toast shown when a tab was shared */
  'vision.tabs.share-success': 'Đã chia sẻ tab',
  /** Toast shown when a shared tab was shared again, replacing what was shared */
  'vision.tabs.share-update-success': 'Đã cập nhật tab được chia sẻ',
  /** Accessible label of the icon marking a tab the user shared */
  'vision.tabs.shared': 'Tab được chia sẻ',
  /** Toast shown when edits to a shared tab could not be saved, so they are undone */
  'vision.tabs.sync-failed': 'Không thể lưu các chỉnh sửa của bạn cho tab được chia sẻ',
  /** Placeholder of the input renaming a tab */
  'vision.tabs.title-placeholder': 'Tiêu đề tab',
  /** Menu item that stops sharing a tab: the tab stays open, only for the user who shared it */
  'vision.tabs.unshare': 'Hủy chia sẻ tab',
  /** Toast shown when unsharing a tab failed */
  'vision.tabs.unshare-failed': 'Không thể hủy chia sẻ tab',
  /** Toast shown when a tab was unshared */
  'vision.tabs.unshare-success': 'Đã hủy chia sẻ tab',
  /** Title of a tab whose query is still empty */
  'vision.tabs.untitled': 'Truy vấn chưa có tiêu đề',
  /** Title the browser shows for the WebMCP tool that lints a query */
  'vision.webmcp.check-query': 'Kiểm tra truy vấn GROQ trong Vision',
  /** Title the browser shows for the WebMCP tool that describes the workspace schema */
  'vision.webmcp.describe-schema': 'Mô tả schema trong Vision',
  /** Title the browser shows for the WebMCP tool that returns a query plan */
  'vision.webmcp.explain-query': 'Giải thích truy vấn GROQ trong Vision',
  /** Title the browser shows for the WebMCP tool that reads the active Vision tab */
  'vision.webmcp.get-state': 'Đọc tab Vision đang mở',
  /** Title the browser shows for the WebMCP tool that opens a query in a new tab */
  'vision.webmcp.open-query': 'Mở truy vấn GROQ trong Vision',
  /** Title the browser shows for the WebMCP tool that runs mutations as a dry run */
  'vision.webmcp.preview-mutations': 'Xem trước các mutation trong Vision',
  /** Title the browser shows for the WebMCP tool that runs a query */
  'vision.webmcp.run-query': 'Chạy truy vấn GROQ trong Vision',
})
