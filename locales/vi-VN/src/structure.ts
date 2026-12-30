import {removeUndefinedLocaleResources} from 'sanity'

export default removeUndefinedLocaleResources({
  /** Label for the "Copy document ID" menu item */
  'action.copy-document-id.label': 'Sao chép ID tài liệu',
  /** Tooltip for the copy actions dropdown button in the document panel header */
  'action.copy-document-url.label': 'Sao chép',
  /** Label for the "Copy document URL" menu item */
  'action.copy-link-to-document.label': 'Sao chép URL tài liệu',
  /** Tooltip when action button is disabled because the operation is not ready   */
  'action.delete.disabled.not-ready': 'Thao tác chưa sẵn sàng',
  /** Tooltip when action button is disabled because the document does not exist */
  'action.delete.disabled.nothing-to-delete': 'Tài liệu này chưa tồn tại hoặc đã bị xóa',
  /** Tooltip when action button is disabled because the document exists in scheduled releases */
  'action.delete.disabled.scheduled-release':
    'Không thể xóa tài liệu này vì nó nằm trong các bản phát hành đã lên lịch',
  /** Tooltip when action button is disabled because the selected release or variant does not contain this document */
  'action.delete.disabled.target-not-found':
    'Bản phát hành hoặc biến thể đã chọn không chứa tài liệu này',
  /** Label for the "Delete" document action button */
  'action.delete.label': 'Xóa',
  /** Label for the "Delete" document action while the document is being deleted */
  'action.delete.running.label': 'Đang xóa…',
  /** Tooltip when action is disabled because the document is linked to Canvas */
  'action.disabled-by-canvas.tooltip':
    'Một số hành động với tài liệu bị vô hiệu hóa cho các tài liệu được liên kết với Canvas',
  /** Message prompting the user to confirm discarding changes */
  'action.discard-changes.confirm-dialog.confirm-discard-changes':
    'Bạn có chắc chắn muốn hủy bỏ tất cả các thay đổi kể từ lần xuất bản cuối cùng không?',
  /** Message prompting the user to confirm discarding changes */
  'action.discard-changes.confirm-dialog.confirm-discard-changes-draft':
    'Bạn có chắc chắn muốn loại bỏ tất cả các thay đổi và xóa bản nháp này không?',
  /**Header for the confirm discard dialog */
  'action.discard-changes.confirm-dialog.header.text': 'Loại bỏ các thay đổi?',
  /** Tooltip when action is disabled because the document has no unpublished changes */
  'action.discard-changes.disabled.no-change': 'Tài liệu này không có thay đổi chưa xuất bản',
  /** Tooltip when action is disabled because the document is not published */
  'action.discard-changes.disabled.not-published': 'Tài liệu này chưa được xuất bản',
  /** Tooltip when action button is disabled because the operation is not ready   */
  'action.discard-changes.disabled.not-ready': 'Thao tác chưa sẵn sàng',
  /** Tooltip when action is disabled because the selected release or variant does not contain this document */
  'action.discard-changes.disabled.target-not-found':
    'Bản phát hành hoặc biến thể đã chọn không chứa tài liệu này',
  /** Label for the "Discard changes" document action */
  'action.discard-changes.label': 'Hủy thay đổi',
  /** Tooltip when action is disabled because the operation is not ready   */
  'action.duplicate.disabled.not-ready': 'Thao tác chưa sẵn sàng',
  /** Tooltip when action is disabled because the document doesn't exist */
  'action.duplicate.disabled.nothing-to-duplicate':
    'Tài liệu này chưa tồn tại nên không có gì để sao chép',
  /** Tooltip when action is disabled because the selected release or variant does not contain this document */
  'action.duplicate.disabled.target-not-found':
    'Bản phát hành hoặc biến thể đã chọn không chứa tài liệu này',
  /** Label for the "Duplicate" document action */
  'action.duplicate.label': 'Sao chép',
  /** Label for the "Duplicate" document action while the document is being duplicated */
  'action.duplicate.running.label': 'Đang sao chép…',
  /** Tooltip when publish button is disabled because the document is already published, and published time is unavailable.*/
  'action.publish.already-published.no-time-ago.tooltip': 'Đã xuất bản',
  /** Tooltip when publish button is disabled because the document is already published.*/
  'action.publish.already-published.tooltip': 'Đã xuất bản {{timeSincePublished}} trước',
  /** Tooltip when action is disabled because the version is published as part of its release */
  'action.publish.disabled.not-publishable':
    'Phiên bản này được xuất bản như một phần của bản phát hành của nó',
  /** Tooltip when action is disabled because the studio is not ready.*/
  'action.publish.disabled.not-ready': 'Thao tác chưa sẵn sàng',
  /** Tooltip when action is disabled because the selected release or variant does not contain this document */
  'action.publish.disabled.target-not-found':
    'Bản phát hành hoặc biến thể đã chọn không chứa tài liệu này',
  /** Label for action when there are pending changes.*/
  'action.publish.draft.label': 'Xuất bản',
  /** Label for the "Publish" document action */
  'action.publish.label': 'Xuất bản',
  /** Label for the "Publish" document action when the document has live edit enabled.*/
  'action.publish.live-edit.label': 'Xuất bản',
  /** Fallback tooltip for the "Publish" document action when publish is invoked for a document with live edit enabled.*/
  'action.publish.live-edit.publish-disabled':
    'Không thể xuất bản vì Chế độ Chỉnh sửa Trực tiếp đã được bật cho loại tài liệu này',
  /** Tooltip for the "Publish" document action when the document has live edit enabled.*/
  'action.publish.live-edit.tooltip':
    'Chế độ Chỉnh sửa Trực tiếp đã được bật cho loại nội dung này và việc xuất bản sẽ tự động diễn ra khi bạn thực hiện thay đổi',
  /** Tooltip when publish button is disabled because there are no changes.*/
  'action.publish.no-changes.tooltip': 'Không có thay đổi chưa xuất bản',
  /** Label for the "Publish" document action when there are no changes.*/
  'action.publish.published.label': 'Đã xuất bản',
  /** Label for the "Publish" document action while publish is being executed.*/
  'action.publish.running.label': 'Đang xuất bản…',
  /** Label for the "Publish" document action while publish is being executed.*/
  'action.publish.validation-in-progress.label': 'Đang kiểm tra tài liệu…',
  /** Toast description when trying to publish with validation errors */
  'action.publish.validation-issues-toast.description':
    'Vui lòng sửa các lỗi kiểm tra trước khi xuất bản',
  /** Toast title when trying to publish with validation errors */
  'action.publish.validation-issues-toast.title': 'Lỗi kiểm tra',
  /** Tooltip when the "Publish" document action is disabled due to validation issues */
  'action.publish.validation-issues.tooltip':
    'Có lỗi xác thực cần được khắc phục trước khi tài liệu này có thể được xuất bản',
  /** Tooltip when publish button is waiting for validation and async tasks to complete.*/
  'action.publish.waiting': 'Đang chờ các tác vụ hoàn thành trước khi xuất bản',
  /** Message prompting the user to confirm that they want to restore to an earlier revision*/
  'action.restore.confirm.message': 'Bạn có chắc chắn muốn khôi phục tài liệu này không?',
  /** Fallback tooltip for when user is looking at the initial revision */
  'action.restore.disabled.cannot-restore-initial': 'Bạn không thể khôi phục về phiên bản ban đầu',
  /** Label for the "Restore" document action */
  'action.restore.label': 'Khôi phục',
  /** Default tooltip for the action */
  'action.restore.tooltip': 'Khôi phục về phiên bản này',
  /** Tooltip when action is disabled because the version is already marked for unpublishing */
  'action.unpublish.disabled.already-unpublished': 'Tài liệu này đã được đặt để bỏ xuất bản',
  /** Tooltip when action is disabled because the document is not already published */
  'action.unpublish.disabled.not-published': 'Tài liệu này chưa được xuất bản',
  /** Tooltip when action is disabled because the operation is not ready   */
  'action.unpublish.disabled.not-ready': 'Thao tác chưa sẵn sàng',
  /** Tooltip when action is disabled because the selected release or variant does not contain this document */
  'action.unpublish.disabled.target-not-found':
    'Bản phát hành hoặc biến thể đã chọn không chứa tài liệu này',
  /** Label for the "Unpublish" document action */
  'action.unpublish.label': 'Hủy xuất bản',
  /** Fallback tooltip for the Unpublish document action when publish is invoked for a document with live edit enabled.*/
  'action.unpublish.live-edit.disabled':
    'Tài liệu này có chức năng chỉnh sửa trực tiếp và không thể hủy xuất bản',

  /** Description for the archived release banner, rendered when viewing the history of a version document from the publihed view */
  'banners.archived-release.description':
    'Phiên bản tài liệu này thuộc bản phát hành <VersionBadge>{{title}}</VersionBadge> đã được lưu trữ',
  /** Description for the archived scheduled draft banner, rendered when viewing the history of a cardinality one release document */
  'banners.archived-scheduled-draft.description': 'Bản nháp đã lên lịch này đã được lưu trữ',
  /** The explanation displayed when a user attempts to create a new draft document, but the draft model is not switched on */
  'banners.choose-new-document-destination.cannot-create-draft-document':
    'Không thể tạo tài liệu nháp.',
  /** The explanation displayed when a user attempts to create a new published document, but the schema type doesn't support live-editing */
  'banners.choose-new-document-destination.cannot-create-published-document':
    'Không thể tạo tài liệu đã xuất bản.',
  /** The prompt displayed when a user must select a different perspective in order to create a document */
  'banners.choose-new-document-destination.choose-destination':
    'Chọn một đích đến cho tài liệu này:',
  /** The explanation displayed when a user attempts to create a new document in a release, but the selected release is inactive */
  'banners.choose-new-document-destination.release-inactive':
    'Phiên bản <VersionBadge>{{title}}</VersionBadge> không hoạt động.',
  /** The text for the restore button on the deleted document banner */
  'banners.deleted-document-banner.restore-button.text': 'Khôi phục phiên bản gần nhất',
  /** The text content for the deleted document banner */
  'banners.deleted-document-banner.text': 'Tài liệu này đã bị xóa.',
  /** The text content for the deprecated document type banner */
  'banners.deprecated-document-type-banner.text': 'Loại tài liệu này đã không còn được sử dụng.',
  /** The text for publish action for discarding the version */
  'banners.live-edit-draft-banner.discard.tooltip': 'Hủy bản nháp để tiếp tục chỉnh sửa.',
  /** The text for publish action for the draft banner */
  'banners.live-edit-draft-banner.publish.tooltip': 'Xuất bản bản nháp để tiếp tục chỉnh sửa.',
  /** The text content for the live edit document when it's a draft */
  'banners.live-edit-draft-banner.text':
    'Loại <strong>{{schemaType}}</strong> đã bật <code>liveEdit</code>, nhưng một bản nháp của tài liệu này vẫn tồn tại. Xuất bản hoặc hủy bản nháp để tiếp tục chỉnh sửa trực tiếp.',
  /** The label for the "compare draft" action */
  'banners.obsolete-draft.actions.compare-draft.text': 'So sánh bản nháp',
  /** Tooltip when compare draft is disabled because the published document does not exist */
  'banners.obsolete-draft.actions.compare-draft.tooltip':
    'Tài liệu đã xuất bản không tồn tại, vì vậy bản nháp này không thể được so sánh.',
  /** The label for the "discard draft" action */
  'banners.obsolete-draft.actions.discard-draft.text': 'Hủy bản nháp',
  /** The label for the "publish draft" action */
  'banners.obsolete-draft.actions.publish-draft.text': 'Xuất bản bản nháp',
  /** The warning displayed when editing a document that has an obsolete draft because the draft model is not switched on */
  'banners.obsolete-draft.draft-model-inactive.text':
    'Không gian làm việc không kích hoạt chế độ nháp, nhưng một phiên bản nháp của tài liệu này tồn tại.',
  /** The text content for the paused scheduled draft banner */
  'banners.paused-scheduled-draft.text':
    'Lịch trình đã tạm dừng khi đang chỉnh sửa. Nhấn Lên lịch để kích hoạt lại hoặc chọn ngày mới.',
  /** The text for the permission check banner if the user only has multiple roles, but they do not allow publishing this document */
  /** The text for the permission check banner if the user only has one role, and it does not allow publishing this document */
  'banners.permission-check-banner.missing-permission_create_other':
    'Các vai trò <Roles/> của bạn không có quyền tạo tài liệu này.',
  /** The text for the permission check banner if the user only has multiple roles, but they do not allow editing this document */
  /** The text for the permission check banner if the user only has one role, and it does not allow editing this document */
  'banners.permission-check-banner.missing-permission_update_other':
    'Các vai trò <Roles/> của bạn không có quyền cập nhật tài liệu này.',
  /** The pending text for the request permission button that appears for viewer roles */
  'banners.permission-check-banner.request-permission-button.sent': 'Yêu cầu chỉnh sửa đã được gửi',
  /** The text for the request permission button that appears for viewer roles */
  'banners.permission-check-banner.request-permission-button.text': 'Yêu cầu chỉnh sửa',
  /** Description for the archived release banner, rendered when viewing the history of a version document from the published view */
  'banners.published-release.description':
    'Bạn đang xem một tài liệu chỉ đọc đã được xuất bản như một phần của <VersionBadge>{{title}}</VersionBadge>. Không thể chỉnh sửa tài liệu này',
  /** Action that switches from the published perspective to drafts */
  'banners.published.see-draft.action': 'Xem bản nháp',
  /** Banner shown for non-live-edit documents with a published sibling in the published perspective */
  'banners.published.see-draft.text':
    'Đây là tài liệu đã xuất bản. Hãy chuyển sang bản nháp để chỉnh sửa.',
  /** The text for the reload button */
  'banners.reference-changed-banner.reason-changed.reload-button.text': 'Tải lại tham chiếu',
  /** The text for the reference change banner if the reason is that the reference has been changed */
  'banners.reference-changed-banner.reason-changed.text':
    'Tham chiếu này đã thay đổi kể từ khi bạn mở nó.',
  /** The text for the close button */
  'banners.reference-changed-banner.reason-removed.close-button.text': 'Đóng tham chiếu',
  /** The text for the reference change banner if the reason is that the reference has been deleted */
  'banners.reference-changed-banner.reason-removed.text':
    'Tham chiếu này đã bị xóa kể từ khi bạn mở nó.',
  /** The text that appears for the action button to add the current document to the global bundle, this happens when user is viewing an anonymous bundle */
  'banners.release.action.add-to-bundle': 'Thêm vào bundle',
  /** The text that appears for the action button to add the current document to the global release */
  'banners.release.action.add-to-release': 'Thêm vào bản phát hành',
  /** The text that appears for the action button to add the current document to the global release */
  'banners.release.action.open-to-edit': 'Mở release để chỉnh sửa',
  /** Toast description in case an error occurs when adding a document to a release  */
  'banners.release.error.description':
    'Đã xảy ra lỗi khi thêm tài liệu vào bản phát hành: {{message}}',
  /** Toast title in case an error occurs when adding a document to a release  */
  'banners.release.error.title': 'Lỗi khi thêm tài liệu vào bản phát hành',
  /** The kind of an agent bundle, before its chip in the not-in-release banner */
  'banners.release.lead.bundle': 'gói',
  /**
   * The word before a release's chip in the release banners ("the release [Winter sale]"). The chip renders it on one line
   * with the name, so the sentences leave it out.
   */
  'banners.release.lead.release': 'bản phát hành',
  /** The text for the banner that appears when a document only has versions but is in a draft or published pinned release */
  'banners.release.navigate-to-edit-description': 'Tài liệu chỉ tồn tại trong',
  /** The text for the banner that appears when a document only has versions but is in a draft or published pinned release */
  'banners.release.navigate-to-edit-description-end_other': 'các release',
  /** The text for the banner that appears when there are multiple versions but no drafts or published, more than one extra releases */
  /** The text for the banner that appears when there are multiple versions but no drafts or published, only one extra releases */
  'banners.release.navigate-to-edit-description-multiple_other':
    'Tài liệu này là một phần của release <VersionBadge/> và {{count}} release khác',
  /** The text for the banner that appears when a document is not part of any release
   * @deprecated – no longer in use
   * */
  'banners.release.navigate-to-edit-description-none':
    'Tài liệu này không thuộc bất kỳ bản phát hành nào',
  /** The text for the banner that appears when a document only has one version but is in a draft or published pinned release */
  'banners.release.navigate-to-edit-description-single':
    'Tài liệu này là một phần của release <VersionBadge/>',
  /** The text for the banner that appears when a document is not in the current global release */
  'banners.release.not-in-release':
    'Không nằm trong bản phát hành <VersionBadge>{{title}}</VersionBadge>.',
  /** The not-in-release banner with Variants on, for a scheduled release: it can't take new documents, so there is no "yet" */
  'banners.release.not-in-release-scheduled':
    'Tài liệu này không nằm trong <VersionBadge>{{title}}</VersionBadge>.',
  /** The not-in-release banner with Variants on: the chip carries the kind ("release") before the name */
  'banners.release.not-in-release-yet':
    'Tài liệu này chưa nằm trong <VersionBadge>{{title}}</VersionBadge>.',
  /** Description of toast that will appear in case of latency between the user adding a document to a release and the UI reflecting it */
  'banners.release.waiting.description':
    'Vui lòng chờ trong khi tài liệu được thêm vào bản phát hành. Quá trình này không nên mất nhiều hơn vài giây.',
  /** Title of toast that will appear in case of latency between the user adding a document to a release and the UI reflecting it */
  'banners.release.waiting.title': 'Đang thêm tài liệu vào bản phát hành…',
  /** The text for the revision not found banner */
  'banners.revision-not-found.description':
    'Chúng tôi không thể tìm thấy phiên bản tài liệu đã chọn, vui lòng chọn một mục khác từ danh sách lịch sử.',
  /** The text content for the scheduled draft override banner */
  'banners.scheduled-draft-override-banner.text':
    'Một bản nháp đã lên lịch cho tài liệu này tồn tại. Nếu bạn xuất bản thay đổi ngay bây giờ, chúng sẽ bị ghi đè khi lịch trình được thực hiện.',
  /** The text content for the unpublished document banner when is part of a release */
  'banners.unpublished-release-banner.text':
    'Tài liệu này sẽ được gỡ xuất bản như một phần của bản phát hành <VersionBadge>{{title}}</VersionBadge>',
  /** The text content for the unpublished document banner letting the user know that the current published version is being shown */
  'banners.unpublished-release-banner.text-with-published':
    'Đang hiển thị phiên bản <strong>đã xuất bản</strong> hiện tại:',
  /** The text that appears for the action button to add the current document to the selected variant */
  'banners.variant.action.add-to-variant': 'Tạo biến thể',
  /** The action on the variant-not-found banner: clears the selected variant, back to the Default content */
  'banners.variant.action.back-to-default': 'Quay lại Mặc định',
  /**
   * The variant banner's action while the document inventory is open: a link at the end of the
   * banner's sentence that opens the inventory's Create variant form, filled in for the variant
   */
  'banners.variant.action.create-in-document-inventory': 'Tạo trong kho tài liệu.',
  /** The action on the banner of a scheduled (locked) release: opens the release in the Releases tool */
  'banners.variant.action.open-release': 'Mở bản phát hành',
  /** The action on the Published banner when the selected variant has a draft: switches to Drafts, keeping the variant */
  'banners.variant.action.switch-to-drafts': 'Chuyển sang Bản nháp',
  /**
   * The text for the banner that appears when the selected variant matches no variant definition
   * @deprecated no longer in use
   */
  'banners.variant.definition-not-found':
    'Không tìm thấy biến thể đã chọn <VariantName>{{name}}</VariantName>.',
  /** The text for the banner that appears when the selected variant matches no variant definition (it was deleted, or the URL names one that never existed) */
  'banners.variant.definition-not-found-unknown': 'Biến thể đã chọn không còn tồn tại.',
  /** Toast description in case an error occurs when adding a document to a variant */
  'banners.variant.error.description': 'Đã xảy ra lỗi khi thêm tài liệu vào biến thể: {{message}}',
  /** Toast title in case an error occurs when adding a document to a variant */
  'banners.variant.error.title': 'Lỗi khi thêm tài liệu vào biến thể',
  /**
   * Added after the variant banner's sentence while the Create variant form in the document
   * inventory is open for the variant: the banner drops its own Create action and points to the
   * form instead
   */
  'banners.variant.finish-in-document-inventory': 'Hoàn tất việc tạo trong kho tài liệu.',
  /** The word before a variant's chip in the variant banners ("the variant [Alpha]"), kept on one line with the chip */
  'banners.variant.lead.variant': 'biến thể',
  /**
   * The text for the banner that appears when a document is not in the selected variant
   * @deprecated no longer in use. Kept with its original tags: published translations still carry
   * them, so reusing the key with other tags would break those locales.
   */
  'banners.variant.not-in-variant':
    'Không có tài liệu biến thể <PerspectiveTitle>{{perspectiveTitle}}</PerspectiveTitle> nào tồn tại cho <VariantBadge>{{variantTitle}}</VariantBadge>.',
  /**
   * The text for the banner that appears in Drafts when the document has no draft for the selected variant.
   * `VariantBadge` renders the word "variant" and the variant's chip.
   */
  'banners.variant.not-in-variant-drafts':
    'Tài liệu này chưa có bản nháp cho <VariantBadge>{{variantTitle}}</VariantBadge>. Hãy tạo một bản để bắt đầu chỉnh sửa.',
  /** The variant banner in a scheduled release, which is locked. `ReleaseBadge` renders the word "release" and the release's chip */
  'banners.variant.not-in-variant-locked-release':
    '<ReleaseBadge>{{releaseTitle}}</ReleaseBadge> đã lên lịch đang bị khóa. Hãy hủy lên lịch để thêm một phiên bản cho <VariantBadge>{{variantTitle}}</VariantBadge>.',
  /** The variant banner in Published, for a document without Drafts (live edit, or drafts off): the variant is created in place */
  'banners.variant.not-in-variant-published':
    'Tài liệu này chưa có phiên bản đã xuất bản cho <VariantBadge>{{variantTitle}}</VariantBadge>. Hãy tạo một bản để bắt đầu chỉnh sửa.',
  /** The variant banner in Published when the variant has no draft either: the action creates the draft and switches to Drafts */
  'banners.variant.not-in-variant-published-create-in-drafts':
    'Tài liệu này chưa có phiên bản đã xuất bản cho <VariantBadge>{{variantTitle}}</VariantBadge>. Hãy tạo một bản trong <DraftsBadge>{{draftsTitle}}</DraftsBadge> để bắt đầu chỉnh sửa.',
  /** The variant banner in Published when the variant has a draft: the action switches to Drafts */
  'banners.variant.not-in-variant-published-switch-to-drafts':
    'Tài liệu này chưa có phiên bản đã xuất bản cho <VariantBadge>{{variantTitle}}</VariantBadge>. Bản nháp của nó nằm trong <DraftsBadge>{{draftsTitle}}</DraftsBadge>.',
  /** The variant banner in an open release (at a time, not yet scheduled) when the document has no version for the variant in it */
  'banners.variant.not-in-variant-release':
    'Tài liệu này chưa có phiên bản nào cho <VariantBadge>{{variantTitle}}</VariantBadge> trong <ReleaseBadge>{{releaseTitle}}</ReleaseBadge>. Hãy tạo một bản để bắt đầu chỉnh sửa.',
  /** The variant banner in an ASAP release */
  'banners.variant.not-in-variant-release-asap':
    'Tài liệu này chưa có phiên bản nào cho <VariantBadge>{{variantTitle}}</VariantBadge> trong <ReleaseBadge>{{releaseTitle}}</ReleaseBadge> ASAP. Hãy tạo một bản để bắt đầu chỉnh sửa.',
  /** The variant banner in an undecided release */
  'banners.variant.not-in-variant-release-undecided':
    'Tài liệu này chưa có phiên bản nào cho <VariantBadge>{{variantTitle}}</VariantBadge> trong <ReleaseBadge>{{releaseTitle}}</ReleaseBadge> chưa xác định thời gian. Hãy tạo một bản để bắt đầu chỉnh sửa.',
  /**
   * The variant banner's sentence in Drafts without its instruction, followed by the link into the
   * document inventory while the inventory is open
   */
  'banners.variant.statement.no-draft':
    'Tài liệu này chưa có bản nháp cho <VariantBadge>{{variantTitle}}</VariantBadge>.',
  /** The variant banner's sentence in Published without its instruction, followed by the link into the document inventory */
  'banners.variant.statement.no-published-version':
    'Tài liệu này chưa có phiên bản đã xuất bản cho <VariantBadge>{{variantTitle}}</VariantBadge>.',
  /** The variant banner's sentence in an open release without its instruction, followed by the link into the document inventory */
  'banners.variant.statement.no-release-version':
    'Tài liệu này chưa có phiên bản nào cho <VariantBadge>{{variantTitle}}</VariantBadge> trong <ReleaseBadge>{{releaseTitle}}</ReleaseBadge>.',
  /** The variant banner's sentence in an ASAP release without its instruction, followed by the link into the document inventory */
  'banners.variant.statement.no-release-version-asap':
    'Tài liệu này chưa có phiên bản nào cho <VariantBadge>{{variantTitle}}</VariantBadge> trong <ReleaseBadge>{{releaseTitle}}</ReleaseBadge> ASAP.',
  /** The variant banner's sentence in an undecided release without its instruction, followed by the link into the document inventory */
  'banners.variant.statement.no-release-version-undecided':
    'Tài liệu này chưa có phiên bản nào cho <VariantBadge>{{variantTitle}}</VariantBadge> trong <ReleaseBadge>{{releaseTitle}}</ReleaseBadge> chưa quyết định.',
  /** Description of toast that will appear while the document is added to the variant */
  'banners.variant.waiting.description':
    'Vui lòng chờ trong khi tài liệu đang được thêm vào biến thể. Quá trình này sẽ không mất quá vài giây.',
  /** Title of toast that will appear while the document is added to the variant */
  'banners.variant.waiting.title': 'Đang thêm tài liệu vào biến thể…',

  /** Browser/tab title when creating a new document of a given type */
  'browser-document-title.new-document': 'Tạo mới {{schemaType}}',
  /** Browser/tab title when editing a document where the title cannot be resolved from preview configuration */
  'browser-document-title.untitled-document': 'Không tiêu đề',

  /** The action menu button aria-label */
  'buttons.action-menu-button.aria-label': 'Mở hành động tài liệu',
  /** The action menu button tooltip */
  'buttons.action-menu-button.tooltip': 'Hành động tài liệu',
  /** The aria-label for the collapse pane button on the document panel header */
  'buttons.focus-pane-button.aria-label.collapse': 'Thoát chế độ tập trung (hiện thanh điều hướng)',
  /** The aria-label for the focus pane button on the document panel header */
  'buttons.focus-pane-button.aria-label.focus': 'Vào chế độ tập trung (ẩn thanh điều hướng)',
  /** The tooltip for the collapse pane button on the document panel header */
  'buttons.focus-pane-button.tooltip.collapse': 'Thoát chế độ tập trung',
  /** The tooltip for the focus pane button on the document panel header */
  'buttons.focus-pane-button.tooltip.focus': 'Vào chế độ tập trung',
  /** The aria-label for the split pane button on the document panel header */
  'buttons.split-pane-button.aria-label': 'Chia cửa sổ bên phải',
  /** The tool tip for the split pane button on the document panel header */
  'buttons.split-pane-button.tooltip': 'Chia cửa sổ bên phải',
  /** The title for the close button on the split pane on the document panel header */
  'buttons.split-pane-close-button.title': 'Đóng cửa sổ chia',
  /** The title for the close group button on the split pane on the document panel header */
  'buttons.split-pane-close-group-button.title': 'Đóng nhóm cửa sổ',

  /** The text for the canvas linked banner action button */
  'canvas.banner.edit-in-canvas-action': 'Chỉnh sửa trong Canvas',
  /** The text for the canvas linked banner when the document in editable mode*/
  'canvas.banner.editable.linked-text': 'Tài liệu này có thể được chỉnh sửa trong Canvas.',
  /** The description for the canvas linked banner popover in editable mode*/
  'canvas.banner.editable.popover-description':
    'Canvas cho phép bạn viết tự do, sau đó cập nhật nội dung trong Studio mà không cần sao chép thủ công từng trường một.',
  /** The heading for the canvas linked banner popover in editable mode*/
  'canvas.banner.editable.popover-heading': 'Viết tự do',
  /** The text for the canvas linked banner when the document is a draft */
  'canvas.banner.linked-text.draft': 'Bản nháp tài liệu này được liên kết với Canvas',
  /** The text for the canvas linked banner when the document is a live document */
  'canvas.banner.linked-text.published': 'Tài liệu trực tiếp này được liên kết với Canvas',
  /** The text for the canvas linked banner when the document is a version document */
  'canvas.banner.linked-text.version': 'Tài liệu phiên bản này được liên kết với Canvas',
  /** The text for the canvas linked banner popover button */
  'canvas.banner.popover-button-text': 'Tìm hiểu thêm',
  /** The description for the canvas linked banner popover */
  'canvas.banner.popover-description':
    'Canvas cho phép bạn tạo nội dung trong một trình soạn thảo tự do mà tự động ánh xạ trở lại Studio dưới dạng nội dung có cấu trúc - ngay khi bạn đánh máy.',
  /** The heading for the canvas linked banner popover */
  'canvas.banner.popover-heading': 'Soạn thảo ưu tiên ý tưởng',

  /** The description for the changes banner */
  'changes.banner.description':
    'Đang hiển thị lịch sử cho phiên bản <strong>{{perspective}}</strong> của tài liệu này.',
  /** The tooltip for the changes banner */
  'changes.banner.tooltip':
    'Chế độ xem này hiển thị những thay đổi đã xảy ra trong một phiên bản cụ thể của tài liệu này. Chọn một phiên bản khác để xem những thay đổi của nó',
  /** The label used in the changes inspector for the from selector */
  'changes.from.label': 'Từ',
  'changes.tab.history': 'Lịch sử',
  'changes.tab.review-changes': 'Xem xét các thay đổi',
  /** The label used in the changes inspector for the to selector */
  'changes.to.label': 'Đến',

  /** The error message shown when the specified document comparison mode is not supported */
  'compare-version.error.invalidModeParam':
    '"{{input}}" không phải là chế độ so sánh tài liệu được hỗ trợ.',
  /** The error message shown when the next document for comparison could not be extracted from the URL */
  'compare-version.error.invalidNextDocumentParam': 'Tham số tài liệu tiếp theo không hợp lệ.',
  /** The error message shown when the document comparison URL could not be parsed */
  'compare-version.error.invalidParams.title': 'Không thể so sánh tài liệu',
  /** The error message shown when the previous document for comparison could not be extracted from the URL */
  'compare-version.error.invalidPreviousDocumentParam': 'Tham số tài liệu trước đó không hợp lệ.',
  /** The error message shown when releases failed to load */
  'compare-version.error.loadReleases.title': 'Không tải được các bản phát hành',
  /** The error message shown when document versions or variants failed to load */
  'compare-version.error.loadVersions.title': 'Không thể tải các phiên bản',

  /** The title used when comparing versions of a document, with Content Variants on */
  'compare-versions.comparison-view.title': 'Chế độ xem so sánh',
  /** The next side of Compare versions before a version is picked to compare with */
  'compare-versions.empty.description': 'Chọn một phiên bản ở trên để so sánh',
  /** The text for the tooltip when the "Compare versions" action for a document is disabled */
  'compare-versions.menu-item.disabled-reason':
    'Không có phiên bản khác của tài liệu này để so sánh.',
  /** The text for the "Compare versions" action for a document */
  'compare-versions.menu-item.title': 'So sánh các phiên bản',
  /** A side of Compare versions whose version no longer exists */
  'compare-versions.missing-version':
    'Phiên bản này không còn tồn tại. Hãy chọn phiên bản khác ở trên.',
  /** A side's picker in Compare versions when the URL names a version that does not exist */
  'compare-versions.picker.missing': 'Thiếu phiên bản',
  /** The next side's picker in Compare versions before a version is picked */
  'compare-versions.picker.placeholder': 'Chọn một phiên bản',
  /** The label before the right side's picker in Compare versions: the version whose changes are marked */
  'compare-versions.side.compared': 'So sánh với',
  /** The label before the left side's picker in Compare versions: the version the other side is compared against */
  'compare-versions.side.reference': 'Tham chiếu',
  /** The string used to label draft documents */
  'compare-versions.status.draft': 'Bản nháp',
  /** The string used to label published documents */
  'compare-versions.status.published': 'Đã xuất bản',
  /** The title used when comparing versions of a document */
  'compare-versions.title': 'So sánh các phiên bản',

  /** The text in the "Cancel" button in the confirm delete dialog that cancels the action and closes the dialog */
  'confirm-delete-dialog.cancel-button.text': 'Hủy bỏ',
  /** Used in `confirm-delete-dialog.cdr-summary.title` */
  'confirm-delete-dialog.cdr-summary.document-count_other': '{{count}} tài liệu',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'confirm-delete-dialog.cdr-summary.subtitle_other': 'Datasets: {{datasets}}',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'confirm-delete-dialog.cdr-summary.subtitle_unavailable_other': 'Datasets không khả dụng',
  /** The text that appears in the title `<summary>` that includes the list of CDRs (plural) */
  /** The text that appears in the title `<summary>` that includes the list of CDRs (singular) */
  'confirm-delete-dialog.cdr-summary.title_other': '{{documentCount}} trong {{count}} bộ dữ liệu',
  /** Appears when hovering over the copy button to copy */
  'confirm-delete-dialog.cdr-table.copy-id-button.tooltip': 'Sao chép ID vào bảng tạm',
  /** The header for the dataset column in the list of cross-dataset references found */
  'confirm-delete-dialog.cdr-table.dataset.label': 'Dataset',
  /** The header for the document ID column in the list of cross-dataset references found */
  'confirm-delete-dialog.cdr-table.document-id.label': 'ID Tài liệu',
  /** The toast title when the copy button has been clicked but copying failed */
  'confirm-delete-dialog.cdr-table.id-copied-toast.title-failed': 'Không thể sao chép ID tài liệu',
  /** The header for the project ID column in the list of cross-dataset references found */
  'confirm-delete-dialog.cdr-table.project-id.label': 'ID Dự án',
  /** The text in the "Delete anyway" button in the confirm delete dialog that confirms the action */
  'confirm-delete-dialog.confirm-anyway-button.text_delete': 'Xóa bất kỳ',
  /** The text in the "Delete anyway" button when the document has multiple versions */
  /** The text in the "Delete anyway" button when the document only has a single version */
  'confirm-delete-dialog.confirm-anyway-button.text_delete_other': 'Vẫn xóa tất cả các phiên bản',
  /** The text in the "Unpublish anyway" button in the confirm delete dialog that confirms the action */
  'confirm-delete-dialog.confirm-anyway-button.text_unpublish': 'Gỡ xuất bản bất kỳ',
  /** The text in the "Delete now" button in the confirm delete dialog that confirms the action */
  'confirm-delete-dialog.confirm-button.text_delete': 'Xóa ngay',
  /** The text in the "Delete now" button when the document has multiple versions */
  /** The text in the "Delete now" button when the document only has a single version */
  'confirm-delete-dialog.confirm-button.text_delete_other': 'Xóa tất cả các phiên bản',
  /** The text in the "Unpublish now" button in the confirm delete dialog that confirms the action */
  'confirm-delete-dialog.confirm-button.text_unpublish': 'Gỡ xuất bản ngay',
  /** If no referring documents are found, this text appears above the cancel and confirmation buttons */
  'confirm-delete-dialog.confirmation.text_delete':
    'Bạn có chắc chắn muốn xóa “<DocumentTitle/>” không?',
  /** The confirmation text when the document has multiple versions */
  /** The confirmation text when the document only has a single version */
  'confirm-delete-dialog.confirmation.text_delete_other':
    'Bạn có chắc chắn muốn xóa tất cả các phiên bản của tài liệu này không?',
  /** If no referring documents are found, this text appears above the cancel and confirmation buttons */
  'confirm-delete-dialog.confirmation.text_unpublish':
    'Bạn có chắc chắn muốn gỡ xuất bản “<DocumentTitle/>” không?',
  /** The text body of the error dialog. */
  'confirm-delete-dialog.error.message.text':
    'Đã xảy ra lỗi trong quá trình tải tài liệu tham chiếu.',
  /** The text in the retry button of the confirm delete dialog if an error occurred. */
  'confirm-delete-dialog.error.retry-button.text': 'Thử lại',
  /** The header of the confirm delete dialog if an error occurred while the confirm delete dialog was open. */
  'confirm-delete-dialog.error.title.text': 'Lỗi',
  /** The header of the confirm delete dialog */
  'confirm-delete-dialog.header.text_delete': 'Xóa tài liệu?',
  /** The header of the confirm delete dialog */
  'confirm-delete-dialog.header.text_unpublish': 'Gỡ xuất bản tài liệu?',
  /** The text that appears while the referring documents are queried */
  'confirm-delete-dialog.loading.text': 'Đang tìm kiếm tài liệu tham chiếu…',
  /** Shown if there are references to other documents but the user does not have the permission to see the relevant document IDs */
  'confirm-delete-dialog.other-reference-count.title_other':
    '{{count}} tham chiếu khác không được hiển thị',
  /** Text in the tooltip of this component if hovering over the info icon */
  'confirm-delete-dialog.other-reference-count.tooltip':
    'Chúng tôi không thể hiển thị metadata cho những tham chiếu này do thiếu token truy cập cho các bộ dữ liệu liên quan.',
  /** Appears when unable to render a document preview in the referring document list */
  'confirm-delete-dialog.preview-item.preview-unavailable.subtitle': 'ID: {{documentId}}',
  /** Appears when unable to render a document preview in the referring document list */
  'confirm-delete-dialog.preview-item.preview-unavailable.title': 'Không có bản xem trước',
  /** Warns the user of affects to other documents if the action is confirmed (delete) */
  'confirm-delete-dialog.referential-integrity-disclaimer.text_delete':
    'Nếu bạn xóa tài liệu này, các tài liệu tham chiếu đến nó sẽ không thể truy cập được nữa.',
  /** Warns the user of affects to other documents if the action is confirmed (unpublish) */
  'confirm-delete-dialog.referential-integrity-disclaimer.text_unpublish':
    'Nếu bạn gỡ xuất bản tài liệu này, các tài liệu tham chiếu đến nó sẽ không thể truy cập được nữa.',
  /** Tells the user the count of how many other referring documents there are before listing them. (plural) */
  /** Tells the user the count of how many other referring documents there are before listing them. (singular) */
  'confirm-delete-dialog.referring-document-count.text_other':
    '{{count}} tài liệu tham chiếu đến “<DocumentTitle/>”',
  /** Describes the list of documents that refer to the one trying to be deleted (delete) */
  'confirm-delete-dialog.referring-documents-descriptor.text_delete':
    'Bạn có thể không thể xóa “<DocumentTitle/>” vì các tài liệu sau đây tham chiếu đến nó:',
  /** Describes the list of documents that refer to the one trying to be deleted (unpublish) */
  'confirm-delete-dialog.referring-documents-descriptor.text_unpublish':
    'Bạn có thể không thể bỏ xuất bản “<DocumentTitle/>” vì các tài liệu sau đây tham chiếu đến nó:',

  /** The text for the cancel button in the confirm dialog used in document action shortcuts if none is provided */
  'confirm-dialog.cancel-button.fallback-text': 'Hủy bỏ',
  /** The text for the confirm button in the confirm dialog used in document action shortcuts if none is provided */
  'confirm-dialog.confirm-button.fallback-text': 'Xác nhận',

  /** For the default structure definition, the title for the "Content" pane */
  'default-definition.content-title': 'Nội dung',

  /** The text shown if there was an error while getting the document's title via a preview value */
  'doc-title.error.text': 'Lỗi: {{errorMessage}}',
  /** The text shown if the preview value for a document is non-existent or empty */
  'doc-title.fallback.text': 'Không có tiêu đề',
  /** The text shown if a document's title via a preview value cannot be determined due to an unknown schema type */
  'doc-title.unknown-schema-type.text': 'Loại schema không xác định: {{schemaType}}',

  /** Accessibility label for the close button of the "Inspect" inspector */
  'document-inspector.close-button.aria-label': 'Đóng trình kiểm tra',
  /** Tooltip text shown for the close button of the document inspector */
  'document-inspector.close-button.tooltip': 'Đóng',
  /** Accessibility label and tooltip of the button on the top line of the "Inspect" inspector, which copies the whole document */
  'document-inspector.copy-document-button.label': 'Sao chép tài liệu',
  /** Accessibility label and tooltip of the button of a line in the "Inspect" inspector, right after it copied the line's value */
  'document-inspector.copy-value-button.copied': 'Đã sao chép',
  /** Accessibility label and tooltip of the button that copies the value of a line in the "Inspect" inspector */
  'document-inspector.copy-value-button.label': 'Sao chép giá trị',
  /** Title of the toast shown when the "Inspect" inspector could not copy a line's value */
  'document-inspector.copy-value-toast.title-failed': 'Không thể sao chép giá trị',
  /**
   * The title shown in the dialog header, when inspecting a valid document
   * @deprecated no longer in use
   */
  'document-inspector.dialog.title': 'Đang kiểm tra <DocumentTitle/>',
  /**
   * The title shown in the dialog header, when the document being inspected is not created yet/has no value
   * @deprecated no longer in use
   */
  'document-inspector.dialog.title-no-value': 'Không có giá trị',
  /** Accessibility label for the close button shown when an inspector panel failed to render */
  'document-inspector.error.close-button.aria-label': 'Đóng bảng',
  /** Text explaining that the inspector panel failed to render */
  'document-inspector.error.description': 'Đã xảy ra lỗi khi hiển thị bảng này.',
  /** Label for the button that attempts to render the inspector panel again */
  'document-inspector.error.retry-button.text': 'Thử lại',
  /** The title shown in the inspector panel header when the panel failed to render */
  'document-inspector.error.title': 'Đã xảy ra sự cố',
  /** Title of the "Inspect" inspector, shown in its header and in the menu item that opens it */
  'document-inspector.menu-item.title': 'Kiểm tra',
  /** the placeholder text for the search input of the "Inspect" inspector */
  'document-inspector.search.placeholder': 'Tìm kiếm',
  /** The "parsed" view mode, meaning the JSON is searchable, collapsible etc */
  'document-inspector.view-mode.parsed': 'Đã phân tích',
  /** The "raw" view mode, meaning the JSON is presented syntax-highlighted, but with no other features - optimal for copying */
  'document-inspector.view-mode.raw-json': 'JSON thô',

  /** Placeholder of the filter input in the variants and releases menus of the document header */
  'document-panel-navigation.filter-placeholder': 'Tìm',
  /** Label of the releases menu trigger in the document header when no release is selected */
  'document-panel-navigation.releases.button.text': 'Releases',
  /** Placeholder of the search field in the releases menu of the document header */
  'document-panel-navigation.releases.filter-placeholder': 'Tìm kiếm releases…',
  /** A scheduled release in the releases menu of the document header: its title and publish date */
  'document-panel-navigation.releases.item.title-with-date': '{{title}} · {{date}}',
  /** Section header listing the releases the document can be added to, when it is in none yet */
  'document-panel-navigation.releases.section.add-to': 'Thêm tài liệu này vào',
  /** Section header listing the releases the document can be added to, below the ones it is already in */
  'document-panel-navigation.releases.section.add-to-more': 'Thêm vào nhiều releases hơn',
  /**
   * Section header listing the releases the document has a version in
   * @deprecated no longer in use
   */
  'document-panel-navigation.releases.section.in-releases_other': 'Trong {{count}} releases',
  /**
   * Tooltip on the "In 0 releases" section header of the releases menu in the document header
   * @deprecated no longer in use
   */
  'document-panel-navigation.releases.section.no-releases-tooltip':
    'Tài liệu này chưa thuộc release nào. Hãy chọn một release bên dưới để thêm.',
  /**
   * Section header listing the releases the document has no version in
   * @deprecated no longer in use
   */
  'document-panel-navigation.releases.section.other': 'Releases khác',
  /** Section header listing the releases the document has a version in, with how many */
  'document-panel-navigation.releases.section.with-document': undefined, // 'Releases with this document ({{count}})'
  /** Label of the scheduled drafts menu trigger in the document header when none is open */
  'document-panel-navigation.scheduled-drafts.button.text': 'Bản nháp đã lên lịch',
  /** Placeholder of the search field in the scheduled drafts menu of the document header */
  'document-panel-navigation.scheduled-drafts.filter-placeholder': 'Tìm kiếm bản nháp đã lên lịch…',
  /** Section header listing the dates the scheduled drafts of the document go out */
  'document-panel-navigation.scheduled-drafts.section.scheduled-for': 'Lên lịch cho',
  /** Label of the variants menu trigger in the document header when no variant is selected */
  'document-panel-navigation.variants.button.text': 'Biến thể',
  /** Placeholder of the search field in the variants menu of the document header */
  'document-panel-navigation.variants.filter-placeholder': 'Tìm kiếm định nghĩa biến thể…',
  /**
   * Section header listing the variants the document has versions in
   * @deprecated no longer in use
   */
  'document-panel-navigation.variants.section.has-variants_other': 'Có {{count}} biến thể',
  /**
   * Tooltip on the "Has no variants" section header of the variants menu in the document header
   * @deprecated no longer in use
   */
  'document-panel-navigation.variants.section.no-variants-tooltip':
    'Tài liệu này chưa có biến thể nào. Hãy chọn một biến thể bên dưới để tạo biến thể',
  /** Section header listing the variants the document has versions in, with how many */
  'document-panel-navigation.variants.section.of-document': undefined, // 'Variants of this document ({{count}})'
  /** Section header listing the variants the document has no version in */
  'document-panel-navigation.variants.section.other': 'Các biến thể khác',
  /** Tooltip on the version count of a variants menu item. `{{bundles}}` lists the bundle titles */
  'document-panel-navigation.variants.versions-tooltip_other': '{{count}} phiên bản: {{bundles}}',

  /** The text for when a form is hidden */
  'document-view.form-view.form-hidden': 'Mẫu này bị ẩn',
  /** Fallback title shown when a form title is not provided */
  'document-view.form-view.form-title-fallback': 'Không tiêu đề',
  /** The text for when the form view is loading a document */
  'document-view.form-view.loading': 'Đang tải tài liệu…',
  /** The description of the sync lock toast on the form view */
  'document-view.form-view.sync-lock-toast.description':
    'Vui lòng chờ trong khi tài liệu được đồng bộ. Điều này thường xảy ra ngay sau khi tài liệu được xuất bản, và nó không nên mất nhiều hơn vài giây',
  /** The title of the sync lock toast on the form view */
  'document-view.form-view.sync-lock-toast.title': 'Đang đồng bộ tài liệu…',
  /** Description of the toast shown when recent edits haven't synced for a while (still retrying) */
  'document-view.form-view.sync-pending.description':
    'Chúng tôi sẽ tiếp tục thử. Trong thời gian đó, các thay đổi của bạn được lưu trữ trên trình duyệt.',
  /** Title of the toast shown when recent edits haven't synced for a while (still retrying) */
  'document-view.form-view.sync-pending.title': 'Các thay đổi của bạn chưa được lưu',
  /** Description of the toast shown when the connection is back and buffered edits are being submitted */
  'document-view.form-view.sync-recovering.description':
    'Việc chỉnh sửa sẽ tiếp tục ngay khi các thay đổi của bạn được lưu.',
  /** Title of the toast shown when the connection is back and buffered edits are being submitted */
  'document-view.form-view.sync-recovering.title': 'Đang lưu các thay đổi của bạn…',
  /** Description of the toast shown when edits have been unsynced long enough that editing is locked */
  'document-view.form-view.sync-stalled.description':
    'Việc chỉnh sửa bị tạm dừng cho đến khi lưu thành công. Các thay đổi của bạn được lưu trữ trên trình duyệt, vì vậy hãy giữ tab này mở trong khi chúng tôi tiếp tục thử.',
  /** Title of the toast shown when edits have been unsynced long enough that editing is locked */
  'document-view.form-view.sync-stalled.title': 'Các thay đổi của bạn vẫn chưa được lưu',

  /** The description for the document favorite action */
  'document.favorites.add-to-favorites': 'Thêm vào mục yêu thích',
  /** The description for the document unfavorite action */
  'document.favorites.remove-from-favorites': 'Xóa khỏi mục yêu thích',
  /** Details about a singleton document */
  'document.singleton.details': 'Đây là tài liệu singleton với id "{{documentGroupId}}"',
  /** The label describing singleton documents */
  'document.singleton.label': 'Singleton',

  /** The description for the events inspector when we can't load the document so we default to compare with published */
  'events.compare-with-published.description':
    'Chúng tôi không thể tải những thay đổi cho tài liệu này, có thể do chính sách giữ lịch sử của gói dịch vụ của bạn, điều này cho bạn thấy phiên bản <strong>{{version}}</strong> so sánh như thế nào với phiên bản <strong>đã xuất bản</strong>.',
  /** The title for the events inspector when we can't load the document so we default to compare with published */
  'events.compare-with-published.title': 'So sánh với phiên bản đã xuất bản',
  /**The title for the menu items that will be shown when expanding a publish release event to inspect the document */
  'events.inspect.release': 'Kiểm tra tài liệu <VersionBadge>{{releaseTitle}}</VersionBadge>',
  /**The title for the menu items that will be shown when expanding a publish draft event to inspect the draft document*/
  'events.open.draft': 'Mở tài liệu <VersionBadge>nháp</VersionBadge>',
  /**The title for the menu items that will be shown when expanding a publish release event to inspect the release*/
  'events.open.release': 'Mở bản phát hành <VersionBadge>{{releaseTitle}}</VersionBadge>',

  /** The text for the add reference item in the incoming references input */
  'incoming-references-input.add-reference-item': 'Thêm mục',
  /** The aria-label for the incoming references list */
  'incoming-references-input.list-label': 'Tham chiếu đến loại {{type}}',
  /** The text for the no items in the incoming references input */
  'incoming-references-input.no-items': 'Không có mục',
  /** The text for the reference from in the incoming references input */
  'incoming-references-input.reference-from': 'Tham chiếu từ {{type}}',
  /** The text for the schema type not found in the incoming references input */
  'incoming-references-input.schema-type-not-found': 'Không tìm thấy loại sơ đồ {{type}}',
  /** The text for the type to search in the incoming references input */
  'incoming-references-input.type-to-search': 'Nhập để tìm kiếm',
  /** The text for the loading state in the incoming references input */
  'incoming-references-input.types-loading': 'Đang tải tài liệu...',
  /** The text for the loading state in the incoming references input */
  'incoming-references-input.types-loading-cross-dataset':
    'Đang tải tài liệu qua các bộ dữ liệu...',
  /** The text for the no references defined in the incoming references input */
  'incoming-references-input.types-not-defined':
    'Không có tham chiếu đến được xác định cho loại này, xem tài liệu để biết thêm thông tin.',

  /** The text shown if there are no incoming references in the inspector */
  'incoming-references-pane.no-references': 'Không tìm thấy tham chiếu đến nào.',
  /** The text shown if there are no incoming references for a type */
  'incoming-references-pane.no-references-found': 'Không tìm thấy tham chiếu của loại này.',
  /** The text shown if there is no schema type found for a document in the incoming references pane */
  'incoming-references-pane.schema-type-not-found': 'Không tìm thấy loại sơ đồ {{type}}',

  /** The loading messaging for when the tooltip is still loading permission info */
  'insufficient-permissions-message-tooltip.loading-text': 'Đang tải…',

  /** --- Menu items --- */
  /** The menu item group title to use for the Action menu items */
  'menu-item-groups.actions-group': 'Hành động',
  /** The menu item group title to use for the Layout menu items */
  'menu-item-groups.layout-group': 'Bố cục',
  /** The menu item group title to use for the Sort menu items */
  'menu-item-groups.sorting-group': 'Sắp xếp',

  /** The menu item title to use the compact view */
  'menu-items.layout.compact-view': 'Chế độ xem gọn gàng',
  /** The menu item title to use the detailed view */
  'menu-items.layout.detailed-view': 'Chế độ xem chi tiết',
  /** The menu item title that restores the structure-configured default layout */
  'menu-items.layout.restore-default': 'Chế độ xem mặc định',
  /** Tooltip shown when the restore-default layout item is disabled (default already in use) */
  'menu-items.layout.restore-default.disabled-reason': 'Đang sử dụng chế độ xem mặc định',
  /** The menu item title to Sort by Created */
  'menu-items.sort-by.created': 'Sắp xếp theo Ngày tạo',
  /** The menu item title to Sort by Last Edited */
  'menu-items.sort-by.last-edited': 'Sắp xếp theo Lần chỉnh sửa cuối',
  /** The menu item title that restores the structure-configured default sort order */
  'menu-items.sort-by.restore-default': 'Sắp xếp mặc định',
  /** Tooltip shown when the restore-default sort item is disabled (default already in use) */
  'menu-items.sort-by.restore-default.disabled-reason': 'Đang sử dụng thứ tự sắp xếp mặc định',

  /** The link text of the no document type screen that appears directly below the subtitle */
  'no-document-types-screen.link-text': 'Tìm hiểu cách thêm một loại tài liệu →',
  /** The subtitle of the no document type screen that appears directly below the title */
  'no-document-types-screen.subtitle':
    'Vui lòng định nghĩa ít nhất một loại tài liệu trong schema của bạn.',
  /** The title of the no document type screen */
  'no-document-types-screen.title': 'Không có loại tài liệu',

  /** Text shown on back button visible on smaller breakpoints */
  'pane-header.back-button.text': 'Quay lại',
  /** tooltip text (via `title` attribute) for the menu button */
  'pane-header.context-menu-button.tooltip': 'Hiển thị menu',
  /** Appears in a document list pane header if there are more than one option for create. This is the label for that menu */
  'pane-header.create-menu.label': 'Tạo',
  /** Tooltip displayed on the create new button in document lists */
  'pane-header.create-new-button.tooltip': 'Tạo tài liệu mới',
  /** The `aria-label` for the disabled button in the pane header if create permissions are granted */
  'pane-header.disabled-created-button.aria-label': 'Quyền không đủ',

  /** The text shown in the tooltip of pane item previews of documents if there are unpublished edits */
  'pane-item.draft-status.has-draft.tooltip': 'Đã chỉnh sửa <RelativeTime/>',
  /** The text shown in the tooltip of pane item previews of documents if there are no unpublished edits */
  'pane-item.draft-status.no-draft.tooltip': 'Không có chỉnh sửa chưa xuất bản',
  /** The subtitle tor pane item previews if there isn't a matching schema type found */
  'pane-item.missing-schema-type.subtitle': 'Tài liệu: <Code>{{documentId}}</Code>',
  /** The title tor pane item previews if there isn't a matching schema type found */
  'pane-item.missing-schema-type.title':
    'Không tìm thấy lược đồ cho loại <Code>{{documentType}}</Code>',
  /** The text shown in the tooltip of pane item previews of documents if there are unpublished edits */
  'pane-item.published-status.has-published.tooltip': 'Đã xuất bản <RelativeTime/>',
  /** The text shown in the tooltip of pane item previews of documents if there are no unpublished edits */
  'pane-item.published-status.no-published.tooltip': 'Không có chỉnh sửa chưa xuất bản',

  /** The text used in the document header title if there is an error */
  'panes.document-header-title.error.text': 'Lỗi: {{error}}',
  /** The text used in the document header title if creating a new item */
  'panes.document-header-title.new.text': 'Mới {{schemaType}}',
  /** The text used in the document header title if no other title can be determined */
  'panes.document-header-title.untitled.text': 'Không tiêu đề',
  /** The help text saying that we have given up on automatic retry */
  'panes.document-list-pane.error.max-retries-attempted': undefined, // 'Not automatically retrying after {{count}} unsuccessful attempts.'
  /** The help text saying that we'll retry fetching the document list */
  'panes.document-list-pane.error.retrying': 'Đang thử lại…',
  /** The error text on the document list pane */
  'panes.document-list-pane.error.text': 'Lỗi: <Code>{{error}}</Code>',
  /** The error text on the document list pane */
  'panes.document-list-pane.error.text.dev': 'Lỗi: <Code>{{error}}</Code>',
  /** The error text on the document list pane if the browser appears to be offlline */
  'panes.document-list-pane.error.text.offline': 'Kết nối Internet dường như đang ngoại tuyến.',
  /** The error title on the document list pane */
  'panes.document-list-pane.error.title': 'Không thể tải các mục danh sách',
  /** The help text saying that we'll retry fetching the document list */
  'panes.document-list-pane.error.will-retry-automatically_other': 'Đang thử lại… (#{{count}}).',
  /** The text of the document list pane if more than a maximum number of documents are returned */
  'panes.document-list-pane.max-items.text': 'Hiển thị tối đa {{limit}} tài liệu',
  /** The text of the document list pane if no documents are found for a specified type */
  'panes.document-list-pane.no-documents-of-type.text': 'Không có tài liệu của loại này',
  /** The text of the document list pane if no documents are found */
  'panes.document-list-pane.no-documents.text': 'Không tìm thấy kết quả',
  /** The text of the document list pane if no documents are found matching specified criteria */
  'panes.document-list-pane.no-matching-documents.text': 'Không có tài liệu phù hợp',
  /** The search input for the search input on the document list pane */
  'panes.document-list-pane.reconnecting': 'Đang cố gắng kết nối…',
  /** The aria-label for the search input on the document list pane */
  'panes.document-list-pane.search-input.aria-label': 'Tìm kiếm danh sách',
  /** The search input for the search input on the document list pane */
  'panes.document-list-pane.search-input.placeholder': 'Tìm kiếm danh sách',
  /** The aria-label for the sort-order control shown beneath the document list search input */
  'panes.document-list-pane.search-ordering.aria-label': 'Thay đổi thứ tự kết quả tìm kiếm',
  /** The label for the sort-order control beneath the search input, summarising the applied ordering (e.g. "Sorted by relevance") */
  'panes.document-list-pane.search-ordering.label': 'Sắp xếp theo {{order}}',
  /** The label for the relevance (best match) option in the document list search sort-order control */
  'panes.document-list-pane.search-ordering.relevance': 'Độ liên quan',
  /** The sort-order control summary shown when results are ranked by relevance */
  'panes.document-list-pane.search-ordering.summary-relevance': 'Sắp xếp theo độ liên quan',
  /** The tooltip text shown when a sort menu item references fields not present in the current schema */
  'panes.document-list-pane.sort-order.disabled-reason':
    'Tùy chọn sắp xếp này sử dụng các trường không thuộc loại tài liệu này',
  /** The summary title when displaying an error for a document operation result */
  'panes.document-operation-results.error.summary.title': 'Chi tiết',
  /** The text when a generic operation failed (fallback, generally not shown)  */
  'panes.document-operation-results.operation-error': 'Đã xảy ra lỗi trong quá trình {{context}}',
  /** The text when a delete operation failed  */
  'panes.document-operation-results.operation-error_delete':
    'Đã xảy ra lỗi khi cố gắng xóa tài liệu này. Điều này thường có nghĩa là có các tài liệu khác tham chiếu đến nó.',
  /** The text when an unpublish operation failed  */
  'panes.document-operation-results.operation-error_unpublish':
    'Đã xảy ra lỗi khi cố gắng hủy xuất bản tài liệu này. Điều này thường có nghĩa là có các tài liệu khác tham chiếu đến nó.',
  /** The text when a generic operation succeeded (fallback, generally not shown)  */
  'panes.document-operation-results.operation-success':
    'Đã thực hiện thành công {{context}} trên tài liệu',
  /** The text when copy document ID operation succeeded */
  'panes.document-operation-results.operation-success_copy-id':
    'ID tài liệu đã được sao chép vào bảng tạm',
  /** The text when copy URL operation succeeded  */
  'panes.document-operation-results.operation-success_copy-url':
    'URL tài liệu đã được sao chép vào bảng tạm',
  /**  */
  'panes.document-operation-results.operation-success_createVersion':
    '<Strong>{{title}}</Strong> đã được thêm vào bản phát hành',
  /** The text when a delete operation succeeded  */
  'panes.document-operation-results.operation-success_delete': 'Tài liệu đã được xóa thành công',
  /** The text when a discard changes operation succeeded  */
  'panes.document-operation-results.operation-success_discardChanges':
    'Tất cả các thay đổi kể từ lần xuất bản cuối cùng đã được loại bỏ. Bản nháp đã loại bỏ vẫn có thể được khôi phục từ lịch sử',
  /** The text when a duplicate operation succeeded  */
  'panes.document-operation-results.operation-success_duplicate':
    'Tài liệu đã được nhân bản thành công',
  /** The text when a publish operation succeeded  */
  'panes.document-operation-results.operation-success_publish': 'Tài liệu đã được xuất bản',
  /** The text when a publish operation succeeded in an anonymous version */
  'panes.document-operation-results.operation-success_publishVersion': 'Phiên bản đã được xuất bản',
  /** The text when a restore operation succeeded  */
  'panes.document-operation-results.operation-success_restore':
    '<Strong>{{title}}</Strong> đã được khôi phục',
  /** The text when an unpublish operation succeeded  */
  'panes.document-operation-results.operation-success_unpublish':
    'Tài liệu đã được hủy xuất bản. Một bản nháp đã được tạo từ phiên bản xuất bản cuối cùng.',
  /** The text when an unpublish operation succeeded for a document in a release */
  'panes.document-operation-results.operation-success_unpublishVersion':
    'Phiên bản sẽ được bỏ xuất bản khi bản phát hành được xuất bản',
  /** The document title shown when document title is "undefined" in operation message */
  'panes.document-operation-results.operation-undefined-title': 'Không tiêu đề',
  /** The loading message for the document not found pane */
  'panes.document-pane.document-not-found.loading': 'Đang tải tài liệu…',
  /** The text of the document not found pane if the schema is known */
  'panes.document-pane.document-not-found.text':
    'Loại tài liệu không được xác định, và không thể tìm thấy tài liệu với mã định danh <Code>{{id}}</Code>.',
  /** The title of the document not found pane if the schema is known */
  'panes.document-pane.document-not-found.title': 'Không tìm thấy tài liệu',
  /** The text of the document not found pane if the schema is not found */
  'panes.document-pane.document-unknown-type.text':
    'Tài liệu này có loại schema <Code>{{documentType}}</Code>, không được xác định là một loại trong schema của local content studio.',
  /** The title of the document not found pane if the schema is not found or unknown */
  'panes.document-pane.document-unknown-type.title':
    'Loại tài liệu không xác định: <Code>{{documentType}}</Code>',
  /** The title of the document not found pane if the schema is unknown */
  'panes.document-pane.document-unknown-type.without-schema.text':
    'Tài liệu này không tồn tại, và không có loại schema nào được chỉ định cho nó.',
  /** The loading message shown while the document targeted by the selected variant is resolving */
  'panes.document-pane.variant-target.loading': 'Đang tải tài liệu…',
  /** Default message shown while resolving the structure definition for an asynchronous node */
  'panes.resolving.default-message': 'Đang tải…',
  /** Message shown in place of the structure while a document opened from a link is being found in it */
  'panes.resolving.finding-document-message': 'Đang tìm tài liệu trong cấu trúc…',
  /** Message shown while resolving the structure definition for an asynchronous node and it is taking a while (more than 5s) */
  'panes.resolving.slow-resolve-message': 'Vẫn đang tải…',
  /** The text to display when type is missing */
  'panes.unknown-pane-type.missing-type.text':
    'Mục cấu trúc thiếu thuộc tính <Code>type</Code> bắt buộc.',
  /** The title of the unknown pane */
  'panes.unknown-pane-type.title': 'Loại pane không xác định',
  /** The text to display when type is unknown */
  'panes.unknown-pane-type.unknown-type.text':
    'Mục cấu trúc của loại <Code>{{type}}</Code> không phải là một thực thể đã biết.',

  /** The text for the "Open preview" action for a document */
  'production-preview.menu-item.title': 'Mở xem trước',

  /** The text for the confirm button in the request permission dialog used in the permissions banner */
  'request-permission-dialog.confirm-button.text': 'Gửi yêu cầu',
  /** The description text for the request permission dialog used in the permissions banner */
  'request-permission-dialog.description.text':
    'Yêu cầu của bạn sẽ được gửi đến người quản trị dự án. Nếu bạn muốn, bạn cũng có thể bao gồm một ghi chú',
  /** The header/title for the request permission dialog used in the permissions banner */
  'request-permission-dialog.header.text': 'Yêu cầu quyền chỉnh sửa',
  /** The text describing the note input for the request permission dialog used in the permissions banner */
  'request-permission-dialog.note-input.description.text':
    'Nếu bạn muốn, bạn có thể thêm một ghi chú',
  /** The placeholder for the note input in the request permission dialog used in the permissions banner */
  'request-permission-dialog.note-input.placeholder.text': 'Thêm ghi chú...',
  /** The error/warning text in the request permission dialog when the user's request has been declined */
  'request-permission-dialog.warning.denied.text':
    'Yêu cầu của bạn để truy cập dự án này đã bị từ chối.',
  /** The error/warning text in the request permission dialog when the user's request has been denied due to too many outstanding requests */
  'request-permission-dialog.warning.limit-reached.text':
    'Bạn đã đạt đến giới hạn yêu cầu vai trò trên tất cả các dự án. Vui lòng đợi trước khi gửi thêm yêu cầu hoặc liên hệ với quản trị viên để được hỗ trợ.',

  /** Label for button when status is saved */
  'status-bar.document-status-pulse.status.saved.text': 'Đã lưu',
  /** Label for button when status is syncing */
  'status-bar.document-status-pulse.status.syncing.text': 'Đang lưu...',
  /** Accessibility label indicating when the document was last published, in relative time, eg "3 weeks ago" */
  'status-bar.publish-status-button.last-published-time.aria-label':
    'Lần cuối xuất bản {{relativeTime}}',
  /** Text for tooltip showing explanation of timestamp/relative time, eg "Last published <RelativeTime/>" */
  'status-bar.publish-status-button.last-published-time.tooltip':
    'Lần cuối xuất bản <RelativeTime/>',
  /** Accessibility label indicating when the document was last updated, in relative time, eg "2 hours ago" */
  'status-bar.publish-status-button.last-updated-time.aria-label':
    'Lần cuối cập nhật {{relativeTime}}',
  /** Text for tooltip showing explanation of timestamp/relative time, eg "Last updated <RelativeTime/>" */
  'status-bar.publish-status-button.last-updated-time.tooltip': 'Lần cuối cập nhật <RelativeTime/>',
  /** Aria label for the button */
  'status-bar.review-changes-button.aria-label': 'Xem lại thay đổi',
  /** Label for button when status is saved */
  'status-bar.review-changes-button.status.saved.text': 'Đã lưu!',
  /** Label for button when status is syncing */
  'status-bar.review-changes-button.status.syncing.text': 'Đang lưu...',
  /** Text for the secondary text for tooltip for the button */
  'status-bar.review-changes-button.tooltip.changes-saved': 'Thay đổi đã được lưu',
  /** Primary text for tooltip for the button */
  'status-bar.review-changes-button.tooltip.text': 'Xem lại thay đổi',

  /** The text that appears in side the documentation link */
  'structure-error.docs-link.text': 'Xem tài liệu',
  /** Labels the error message or error stack of the structure error screen */
  'structure-error.error.label': 'Lỗi',
  /** The header that appears at the top of the error screen */
  'structure-error.header.text': 'Gặp lỗi khi đọc cấu trúc',
  /** The text in the reload button to retry rendering the structure */
  'structure-error.reload-button.text': 'Tải lại',
  /** Labels the structure path of the structure error screen */
  'structure-error.structure-path.label': 'Đường dẫn cấu trúc',

  /** The aria label for the menu button in the timeline item */
  'timeline-item.menu-button.aria-label': 'Mở menu hành động',
  /** The text for the tooltip in menu button the timeline item */
  'timeline-item.menu-button.tooltip': 'Hành động',
  /** The text for the collapse action in the timeline item menu */
  'timeline-item.menu.action-collapse': 'Thu gọn',
  /** The text for the expand action in the timeline item menu */
  'timeline-item.menu.action-expand': 'Mở rộng',
  /** The text for the published event menu tooltip when the release is not found */
  'timeline-item.not-found-release.tooltip': 'Không tìm thấy bản phát hành với id "{{releaseId}}"',

  /** The text for the "Inline changes" action, which is used to toggle the visibility of content diffs inside inputs */
  'toggle-inline-changes.menu-item.title': 'Thay đổi nội tuyến',
})
