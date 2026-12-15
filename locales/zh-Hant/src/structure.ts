import {removeUndefinedLocaleResources} from 'sanity'

export default removeUndefinedLocaleResources({
  /** Label for the "Copy document ID" menu item */
  'action.copy-document-id.label': '複製文件 ID',
  /** Tooltip for the copy actions dropdown button in the document panel header */
  'action.copy-document-url.label': '複製',
  /** Label for the "Copy document URL" menu item */
  'action.copy-link-to-document.label': '複製文件 URL',
  /** Tooltip when action button is disabled because the operation is not ready   */
  'action.delete.disabled.not-ready': '操作尚未就緒',
  /** Tooltip when action button is disabled because the document does not exist */
  'action.delete.disabled.nothing-to-delete': '此文件尚未存在或已被刪除',
  /** Tooltip when action button is disabled because the document exists in scheduled releases */
  'action.delete.disabled.scheduled-release': '由於該文件存在於已排程的發布中，因此無法刪除',
  /** Tooltip when action button is disabled because the selected release or variant does not contain this document */
  'action.delete.disabled.target-not-found': '所選的 release 或 variant 不包含此文件',
  /** Label for the "Delete" document action button */
  'action.delete.label': '刪除',
  /** Label for the "Delete" document action while the document is being deleted */
  'action.delete.running.label': '正在刪除…',
  /** Tooltip when action is disabled because the document is linked to Canvas */
  'action.disabled-by-canvas.tooltip': '與 Canvas 連結的文件已停用部分文件操作',
  /** Message prompting the user to confirm discarding changes */
  'action.discard-changes.confirm-dialog.confirm-discard-changes':
    '您確定要放棄自上次發布以來的所有更改嗎？',
  /** Message prompting the user to confirm discarding changes */
  'action.discard-changes.confirm-dialog.confirm-discard-changes-draft':
    '您確定要放棄所有更改並刪除此草稿文件嗎？',
  /**Header for the confirm discard dialog */
  'action.discard-changes.confirm-dialog.header.text': '放棄更改？',
  /** Tooltip when action is disabled because the document has no unpublished changes */
  'action.discard-changes.disabled.no-change': '此文件沒有未發布的更改',
  /** Tooltip when action is disabled because the document is not published */
  'action.discard-changes.disabled.not-published': '此文件尚未發布',
  /** Tooltip when action button is disabled because the operation is not ready   */
  'action.discard-changes.disabled.not-ready': '操作尚未就緒',
  /** Tooltip when action is disabled because the selected release or variant does not contain this document */
  'action.discard-changes.disabled.target-not-found': '所選的 release 或 variant 不包含此文件',
  /** Label for the "Discard changes" document action */
  'action.discard-changes.label': '捨棄更改',
  /** Tooltip when action is disabled because the operation is not ready   */
  'action.duplicate.disabled.not-ready': '操作尚未就緒',
  /** Tooltip when action is disabled because the document doesn't exist */
  'action.duplicate.disabled.nothing-to-duplicate': '此文件尚未存在，因此沒有可複製的內容',
  /** Tooltip when action is disabled because the selected release or variant does not contain this document */
  'action.duplicate.disabled.target-not-found': '所選的 release 或 variant 不包含此文件',
  /** Label for the "Duplicate" document action */
  'action.duplicate.label': '複製',
  /** Label for the "Duplicate" document action while the document is being duplicated */
  'action.duplicate.running.label': '正在複製…',
  /** Tooltip when publish button is disabled because the document is already published, and published time is unavailable.*/
  'action.publish.already-published.no-time-ago.tooltip': '已經發布',
  /** Tooltip when publish button is disabled because the document is already published.*/
  'action.publish.already-published.tooltip': '{{timeSincePublished}}前發布',
  /** Tooltip when action is disabled because the version is published as part of its release */
  'action.publish.disabled.not-publishable': '此版本已作為其 release 的一部分發佈',
  /** Tooltip when action is disabled because the studio is not ready.*/
  'action.publish.disabled.not-ready': '操作尚未就緒',
  /** Tooltip when action is disabled because the selected release or variant does not contain this document */
  'action.publish.disabled.target-not-found': '所選的 release 或 variant 不包含此文件',
  /** Label for action when there are pending changes.*/
  'action.publish.draft.label': '發布',
  /** Label for the "Publish" document action */
  'action.publish.label': '發布',
  /** Label for the "Publish" document action when the document has live edit enabled.*/
  'action.publish.live-edit.label': '發布',
  /** Fallback tooltip for the "Publish" document action when publish is invoked for a document with live edit enabled.*/
  'action.publish.live-edit.publish-disabled': '由於此文件類型啟用了即時編輯，無法發布',
  /** Tooltip for the "Publish" document action when the document has live edit enabled.*/
  'action.publish.live-edit.tooltip': '此內容類型已啟用即時編輯，當您進行更改時將自動發布',
  /** Tooltip when publish button is disabled because there are no changes.*/
  'action.publish.no-changes.tooltip': '沒有未發布的更改',
  /** Label for the "Publish" document action when there are no changes.*/
  'action.publish.published.label': '已發布',
  /** Label for the "Publish" document action while publish is being executed.*/
  'action.publish.running.label': '發布中…',
  /** Label for the "Publish" document action while publish is being executed.*/
  'action.publish.validation-in-progress.label': '正在驗證文件…',
  /** Toast description when trying to publish with validation errors */
  'action.publish.validation-issues-toast.description': '請在發布前修正驗證錯誤',
  /** Toast title when trying to publish with validation errors */
  'action.publish.validation-issues-toast.title': '驗證錯誤',
  /** Tooltip when the "Publish" document action is disabled due to validation issues */
  'action.publish.validation-issues.tooltip': '在此文件可以發布之前，需要修復驗證錯誤',
  /** Tooltip when publish button is waiting for validation and async tasks to complete.*/
  'action.publish.waiting': '等待任務完成後才發布',
  /** Message prompting the user to confirm that they want to restore to an earlier revision*/
  'action.restore.confirm.message': '確定要還原此份文件嗎？',
  /** Fallback tooltip for when user is looking at the initial revision */
  'action.restore.disabled.cannot-restore-initial': '無法還原到初始版本',
  /** Label for the "Restore" document action */
  'action.restore.label': '還原',
  /** Default tooltip for the action */
  'action.restore.tooltip': '還原到此版本',
  /** Tooltip when action is disabled because the version is already marked for unpublishing */
  'action.unpublish.disabled.already-unpublished': '此文件已設定為取消發布',
  /** Tooltip when action is disabled because the document is not already published */
  'action.unpublish.disabled.not-published': '此文件還未發布',
  /** Tooltip when action is disabled because the operation is not ready   */
  'action.unpublish.disabled.not-ready': '操作未就緒',
  /** Tooltip when action is disabled because the selected release or variant does not contain this document */
  'action.unpublish.disabled.target-not-found': '所選的 release 或 variant 不包含此文件',
  /** Label for the "Unpublish" document action */
  'action.unpublish.label': '下架',
  /** Fallback tooltip for the Unpublish document action when publish is invoked for a document with live edit enabled.*/
  'action.unpublish.live-edit.disabled': '此文件已啟用即時編輯，無法下架',

  /** Description for the archived release banner, rendered when viewing the history of a version document from the publihed view */
  'banners.archived-release.description':
    '此文件版本屬於已封存的 <VersionBadge>{{title}}</VersionBadge> 發布',
  /** Description for the archived scheduled draft banner, rendered when viewing the history of a cardinality one release document */
  'banners.archived-scheduled-draft.description': '此排程草稿已封存',
  /** The explanation displayed when a user attempts to create a new draft document, but the draft model is not switched on */
  'banners.choose-new-document-destination.cannot-create-draft-document': '無法建立草稿文件。',
  /** The explanation displayed when a user attempts to create a new published document, but the schema type doesn't support live-editing */
  'banners.choose-new-document-destination.cannot-create-published-document':
    '無法建立已發布的文件。',
  /** The prompt displayed when a user must select a different perspective in order to create a document */
  'banners.choose-new-document-destination.choose-destination': '為此文件選擇目的地：',
  /** The explanation displayed when a user attempts to create a new document in a release, but the selected release is inactive */
  'banners.choose-new-document-destination.release-inactive':
    '<VersionBadge>{{title}}</VersionBadge> 版本並非使用中。',
  /** The text for the restore button on the deleted document banner */
  'banners.deleted-document-banner.restore-button.text': '還原最新版本',
  /** The text content for the deleted document banner */
  'banners.deleted-document-banner.text': '此文件已刪除。',
  /** The text content for the deprecated document type banner */
  'banners.deprecated-document-type-banner.text': '此文件類型已棄用。',
  /** The text for publish action for discarding the version */
  'banners.live-edit-draft-banner.discard.tooltip': '捨棄草稿以繼續編輯。',
  /** The text for publish action for the draft banner */
  'banners.live-edit-draft-banner.publish.tooltip': '發布以繼續編輯',
  /** The text content for the live edit document when it's a draft */
  'banners.live-edit-draft-banner.text':
    '類型 <strong>{{schemaType}}</strong> 已啟用 <code>liveEdit</code>，但此文件的草稿版本存在。發布或放棄草稿以繼續即時編輯。',
  /** The label for the "compare draft" action */
  'banners.obsolete-draft.actions.compare-draft.text': '比較草稿',
  /** Tooltip when compare draft is disabled because the published document does not exist */
  'banners.obsolete-draft.actions.compare-draft.tooltip':
    '已發布的文件不存在，因此無法比較此草稿。',
  /** The label for the "discard draft" action */
  'banners.obsolete-draft.actions.discard-draft.text': '捨棄草稿',
  /** The label for the "publish draft" action */
  'banners.obsolete-draft.actions.publish-draft.text': '發布草稿',
  /** The warning displayed when editing a document that has an obsolete draft because the draft model is not switched on */
  'banners.obsolete-draft.draft-model-inactive.text': '工作區未啟用草稿，但此文件存在草稿版本。',
  /** The text content for the paused scheduled draft banner */
  'banners.paused-scheduled-draft.text': '編輯時暫停排程。按下「排程」以重新啟動或選擇新的日期。',
  /** The text for the permission check banner if the user only has multiple roles, but they do not allow publishing this document */
  'banners.permission-check-banner.missing-permission_create_other':
    '你的角色是：<Roles/>，沒有創建此文件的權限。',
  /** The text for the permission check banner if the user only has multiple roles, but they do not allow editing this document */
  'banners.permission-check-banner.missing-permission_update_other':
    '您的角色<Roles/>沒有更新此文件的權限。',
  /** The pending text for the request permission button that appears for viewer roles */
  'banners.permission-check-banner.request-permission-button.sent': '編輯請求已發送',
  /** The text for the request permission button that appears for viewer roles */
  'banners.permission-check-banner.request-permission-button.text': '請求編輯',
  /** Description for the archived release banner, rendered when viewing the history of a version document from the published view */
  'banners.published-release.description':
    '您正在查看作為<VersionBadge>{{title}}</VersionBadge>一部分而發布的唯讀文件。它無法被編輯',
  /** Action that switches from the published perspective to drafts */
  'banners.published.see-draft.action': undefined, // 'View draft'
  /** Banner shown for non-live-edit documents with a published sibling in the published perspective */
  'banners.published.see-draft.text': undefined, // 'This is a published document. Switch to drafts to edit it.'
  /** The text for the reload button */
  'banners.reference-changed-banner.reason-changed.reload-button.text': '重新讀取引用',
  /** The text for the reference change banner if the reason is that the reference has been changed */
  'banners.reference-changed-banner.reason-changed.text': '自您打開它以來，此引用已更改。',
  /** The text for the close button */
  'banners.reference-changed-banner.reason-removed.close-button.text': '關閉引用',
  /** The text for the reference change banner if the reason is that the reference has been deleted */
  'banners.reference-changed-banner.reason-removed.text': '自您打開它以來，此引用已刪除。',
  /** The text that appears for the action button to add the current document to the global bundle, this happens when user is viewing an anonymous bundle */
  'banners.release.action.add-to-bundle': '新增至 bundle',
  /** The text that appears for the action button to add the current document to the global release */
  'banners.release.action.add-to-release': '新增至發布',
  /** The text that appears for the action button to add the current document to the global release */
  'banners.release.action.open-to-edit': '開啟發布以編輯',
  /** Toast description in case an error occurs when adding a document to a release  */
  'banners.release.error.description': '將文件新增至發布時發生錯誤：{{message}}',
  /** Toast title in case an error occurs when adding a document to a release  */
  'banners.release.error.title': '將文件新增至發布時出錯',
  /** The kind of an agent bundle, before its chip in the not-in-release banner */
  'banners.release.lead.bundle': undefined, // 'bundle'
  /**
   * The word before a release's chip in the release banners ("the release [Winter sale]"). The chip renders it on one line
   * with the name, so the sentences leave it out.
   */
  'banners.release.lead.release': undefined, // 'release'
  /** The text for the banner that appears when a document only has versions but is in a draft or published pinned release */
  'banners.release.navigate-to-edit-description': '該文件僅存在於',
  /** The text for the banner that appears when a document only has versions but is in a draft or published pinned release */
  'banners.release.navigate-to-edit-description-end_other': '發布',
  /** The text for the banner that appears when there are multiple versions but no drafts or published, more than one extra releases */
  'banners.release.navigate-to-edit-description-multiple_other':
    '此文件屬於 <VersionBadge/> 發布及另外 {{count}} 個發布',
  /** The text for the banner that appears when a document is not part of any release
   * @deprecated – no longer in use
   * */
  'banners.release.navigate-to-edit-description-none': '此文件不屬於任何發布',
  /** The text for the banner that appears when a document only has one version but is in a draft or published pinned release */
  'banners.release.navigate-to-edit-description-single': '此文件是<VersionBadge/>發布的一部分',
  /** The text for the banner that appears when a document is not in the current global release */
  'banners.release.not-in-release': '不在<VersionBadge>{{title}}</VersionBadge>發布中。',
  /** The not-in-release banner with Variants on, for a scheduled release: it can't take new documents, so there is no "yet" */
  'banners.release.not-in-release-scheduled': undefined, // 'This document isn\'t in the <VersionBadge>{{title}}</VersionBadge>.'
  /** The not-in-release banner with Variants on: the chip carries the kind ("release") before the name */
  'banners.release.not-in-release-yet': undefined, // 'This document isn\'t in the <VersionBadge>{{title}}</VersionBadge> yet.'
  /** Description of toast that will appear in case of latency between the user adding a document to a release and the UI reflecting it */
  'banners.release.waiting.description': '請耐心等待，文件正在新增至發布。這應該不會超過幾秒鐘。',
  /** Title of toast that will appear in case of latency between the user adding a document to a release and the UI reflecting it */
  'banners.release.waiting.title': '正在將文件新增至發布…',
  /** The text for the revision not found banner */
  'banners.revision-not-found.description':
    '我們找不到所選的文件修訂版本，請從歷史列表中選擇另一個項目。',
  /** The text content for the scheduled draft override banner */
  'banners.scheduled-draft-override-banner.text':
    '此文件有排程草稿。若現在發布更改，這些更改將在排程執行時被覆寫。',
  /** The text content for the unpublished document banner when is part of a release */
  'banners.unpublished-release-banner.text':
    '此文件將作為<VersionBadge>{{title}}</VersionBadge>發布的一部分而取消發布',
  /** The text content for the unpublished document banner letting the user know that the current published version is being shown */
  'banners.unpublished-release-banner.text-with-published':
    '顯示當前的<strong>已發布</strong>版本：',
  /** The text that appears for the action button to add the current document to the selected variant */
  'banners.variant.action.add-to-variant': '建立 variant',
  /** The action on the variant-not-found banner: clears the selected variant, back to the Default content */
  'banners.variant.action.back-to-default': undefined, // 'Back to Default'
  /**
   * The variant banner's action while the document inventory is open: a link at the end of the
   * banner's sentence that opens the inventory's Create variant form, filled in for the variant
   */
  'banners.variant.action.create-in-document-inventory': undefined, // 'Create it in the document inventory.'
  /** The action on the banner of a scheduled (locked) release: opens the release in the Releases tool */
  'banners.variant.action.open-release': undefined, // 'Open release'
  /** The action on the Published banner when the selected variant has a draft: switches to Drafts, keeping the variant */
  'banners.variant.action.switch-to-drafts': undefined, // 'Switch to Drafts'
  /**
   * The text for the banner that appears when the selected variant matches no variant definition
   * @deprecated no longer in use
   */
  'banners.variant.definition-not-found':
    '找不到所選的 variant <VariantName>{{name}}</VariantName>。',
  /** The text for the banner that appears when the selected variant matches no variant definition (it was deleted, or the URL names one that never existed) */
  'banners.variant.definition-not-found-unknown': undefined, // 'The selected variant no longer exists.'
  /** Toast description in case an error occurs when adding a document to a variant */
  'banners.variant.error.description': '將文件新增至 variant 時發生錯誤：{{message}}',
  /** Toast title in case an error occurs when adding a document to a variant */
  'banners.variant.error.title': '將文件新增至 variant 時發生錯誤',
  /**
   * Added after the variant banner's sentence while the Create variant form in the document
   * inventory is open for the variant: the banner drops its own Create action and points to the
   * form instead
   */
  'banners.variant.finish-in-document-inventory': undefined, // 'Finish creating it in the document inventory.'
  /** The word before a variant's chip in the variant banners ("the variant [Alpha]"), kept on one line with the chip */
  'banners.variant.lead.variant': undefined, // 'variant'
  /**
   * The text for the banner that appears when a document is not in the selected variant
   * @deprecated no longer in use. Kept with its original tags: published translations still carry
   * them, so reusing the key with other tags would break those locales.
   */
  'banners.variant.not-in-variant':
    '<PerspectiveTitle>{{perspectiveTitle}}</PerspectiveTitle> 中不存在 <VariantBadge>{{variantTitle}}</VariantBadge> 的 variant 文件。',
  /**
   * The text for the banner that appears in Drafts when the document has no draft for the selected variant.
   * `VariantBadge` renders the word "variant" and the variant's chip.
   */
  'banners.variant.not-in-variant-drafts': undefined, // 'This document has no draft for the <VariantBadge>{{variantTitle}}</VariantBadge> yet. Create one to start editing.'
  /** The variant banner in a scheduled release, which is locked. `ReleaseBadge` renders the word "release" and the release's chip */
  'banners.variant.not-in-variant-locked-release': undefined, // 'The scheduled <ReleaseBadge>{{releaseTitle}}</ReleaseBadge> is locked. Unschedule it to add a version for the <VariantBadge>{{variantTitle}}</VariantBadge>.'
  /** The variant banner in Published, for a document without Drafts (live edit, or drafts off): the variant is created in place */
  'banners.variant.not-in-variant-published': undefined, // 'This document has no published version for the <VariantBadge>{{variantTitle}}</VariantBadge> yet. Create one to start editing.'
  /** The variant banner in Published when the variant has no draft either: the action creates the draft and switches to Drafts */
  'banners.variant.not-in-variant-published-create-in-drafts': undefined, // 'This document has no published version for the <VariantBadge>{{variantTitle}}</VariantBadge> yet. Create one in <DraftsBadge>{{draftsTitle}}</DraftsBadge> to start editing.'
  /** The variant banner in Published when the variant has a draft: the action switches to Drafts */
  'banners.variant.not-in-variant-published-switch-to-drafts': undefined, // 'This document has no published version for the <VariantBadge>{{variantTitle}}</VariantBadge> yet. Its draft is in <DraftsBadge>{{draftsTitle}}</DraftsBadge>.'
  /** The variant banner in an open release (at a time, not yet scheduled) when the document has no version for the variant in it */
  'banners.variant.not-in-variant-release': undefined, // 'This document has no version for the <VariantBadge>{{variantTitle}}</VariantBadge> in the <ReleaseBadge>{{releaseTitle}}</ReleaseBadge> yet. Create one to start editing.'
  /** The variant banner in an ASAP release */
  'banners.variant.not-in-variant-release-asap': undefined, // 'This document has no version for the <VariantBadge>{{variantTitle}}</VariantBadge> in the ASAP <ReleaseBadge>{{releaseTitle}}</ReleaseBadge> yet. Create one to start editing.'
  /** The variant banner in an undecided release */
  'banners.variant.not-in-variant-release-undecided': undefined, // 'This document has no version for the <VariantBadge>{{variantTitle}}</VariantBadge> in the undecided <ReleaseBadge>{{releaseTitle}}</ReleaseBadge> yet. Create one to start editing.'
  /**
   * The variant banner's sentence in Drafts without its instruction, followed by the link into the
   * document inventory while the inventory is open
   */
  'banners.variant.statement.no-draft': undefined, // 'This document has no draft for the <VariantBadge>{{variantTitle}}</VariantBadge> yet.'
  /** The variant banner's sentence in Published without its instruction, followed by the link into the document inventory */
  'banners.variant.statement.no-published-version': undefined, // 'This document has no published version for the <VariantBadge>{{variantTitle}}</VariantBadge> yet.'
  /** The variant banner's sentence in an open release without its instruction, followed by the link into the document inventory */
  'banners.variant.statement.no-release-version': undefined, // 'This document has no version for the <VariantBadge>{{variantTitle}}</VariantBadge> in the <ReleaseBadge>{{releaseTitle}}</ReleaseBadge> yet.'
  /** The variant banner's sentence in an ASAP release without its instruction, followed by the link into the document inventory */
  'banners.variant.statement.no-release-version-asap': undefined, // 'This document has no version for the <VariantBadge>{{variantTitle}}</VariantBadge> in the ASAP <ReleaseBadge>{{releaseTitle}}</ReleaseBadge> yet.'
  /** The variant banner's sentence in an undecided release without its instruction, followed by the link into the document inventory */
  'banners.variant.statement.no-release-version-undecided': undefined, // 'This document has no version for the <VariantBadge>{{variantTitle}}</VariantBadge> in the undecided <ReleaseBadge>{{releaseTitle}}</ReleaseBadge> yet.'
  /** Description of toast that will appear while the document is added to the variant */
  'banners.variant.waiting.description':
    '正在將文件新增至 variant，請稍候。此過程應不會超過幾秒鐘。',
  /** Title of toast that will appear while the document is added to the variant */
  'banners.variant.waiting.title': '正在將文件新增至 variant…',

  /** Browser/tab title when creating a new document of a given type */
  'browser-document-title.new-document': '新建 {{schemaType}}',
  /** Browser/tab title when editing a document where the title cannot be resolved from preview configuration */
  'browser-document-title.untitled-document': '無標題',

  /** The action menu button aria-label */
  'buttons.action-menu-button.aria-label': '打開文件操作',
  /** The action menu button tooltip */
  'buttons.action-menu-button.tooltip': '文件操作',
  /** The aria-label for the collapse pane button on the document panel header */
  'buttons.focus-pane-button.aria-label.collapse': '折疊所有窗格',
  /** The aria-label for the focus pane button on the document panel header */
  'buttons.focus-pane-button.aria-label.focus': '聚焦窗格',
  /** The tooltip for the collapse pane button on the document panel header */
  'buttons.focus-pane-button.tooltip.collapse': '折疊所有窗格',
  /** The tooltip for the focus pane button on the document panel header */
  'buttons.focus-pane-button.tooltip.focus': '聚焦窗格',
  /** The aria-label for the split pane button on the document panel header */
  'buttons.split-pane-button.aria-label': '向右分割窗格',
  /** The tool tip for the split pane button on the document panel header */
  'buttons.split-pane-button.tooltip': '向右分割窗格',
  /** The title for the close button on the split pane on the document panel header */
  'buttons.split-pane-close-button.title': '關閉分割窗格',
  /** The title for the close group button on the split pane on the document panel header */
  'buttons.split-pane-close-group-button.title': '關閉窗格組',

  /** The text for the canvas linked banner action button */
  'canvas.banner.edit-in-canvas-action': '在 Canvas 中編輯',
  /** The text for the canvas linked banner when the document in editable mode*/
  'canvas.banner.editable.linked-text': '此文件可在Canvas中編輯。',
  /** The description for the canvas linked banner popover in editable mode*/
  'canvas.banner.editable.popover-description':
    'Canvas 讓您自由撰寫，然後在 Studio 中更新內容，無需手動逐欄位複製。',
  /** The heading for the canvas linked banner popover in editable mode*/
  'canvas.banner.editable.popover-heading': '自由形式寫作',
  /** The text for the canvas linked banner when the document is a draft */
  'canvas.banner.linked-text.draft': '此草稿文件已連結至 Canvas',
  /** The text for the canvas linked banner when the document is a live document */
  'canvas.banner.linked-text.published': '此即時文件已連結至 Canvas',
  /** The text for the canvas linked banner when the document is a version document */
  'canvas.banner.linked-text.version': '此版本文件已連結至 Canvas',
  /** The text for the canvas linked banner popover button */
  'canvas.banner.popover-button-text': '了解更多',
  /** The description for the canvas linked banner popover */
  'canvas.banner.popover-description':
    'Canvas 讓您在自由形式的編輯器中創作，並在您輸入的同時自動對應回 Studio 中的結構化內容。',
  /** The heading for the canvas linked banner popover */
  'canvas.banner.popover-heading': '構想優先的創作',

  /** The description for the changes banner */
  'changes.banner.description': '顯示此文件<strong>{{perspective}}</strong>版本的歷史記錄。',
  /** The tooltip for the changes banner */
  'changes.banner.tooltip': '此視圖顯示此文件特定版本中發生的更改。選擇不同的版本以查看其更改',
  /** The label used in the changes inspector for the from selector */
  'changes.from.label': '從',
  'changes.tab.history': '歷史',
  'changes.tab.review-changes': '審查變更',
  /** The label used in the changes inspector for the to selector */
  'changes.to.label': '到',

  /** The error message shown when the specified document comparison mode is not supported */
  'compare-version.error.invalidModeParam': '"{{input}}"不是受支持的文件比較模式。',
  /** The error message shown when the next document for comparison could not be extracted from the URL */
  'compare-version.error.invalidNextDocumentParam': '下一個文件參數無效。',
  /** The error message shown when the document comparison URL could not be parsed */
  'compare-version.error.invalidParams.title': '無法比較文件',
  /** The error message shown when the previous document for comparison could not be extracted from the URL */
  'compare-version.error.invalidPreviousDocumentParam': '上一個文件參數無效。',
  /** The error message shown when releases failed to load */
  'compare-version.error.loadReleases.title': '載入發布失敗',
  /** The error message shown when document versions or variants failed to load */
  'compare-version.error.loadVersions.title': '載入版本失敗',

  /** The title used when comparing versions of a document, with Content Variants on */
  'compare-versions.comparison-view.title': undefined, // 'Comparison view'
  /** The next side of Compare versions before a version is picked to compare with */
  'compare-versions.empty.description': undefined, // 'Pick a version above to compare with'
  /** The text for the tooltip when the "Compare versions" action for a document is disabled */
  'compare-versions.menu-item.disabled-reason': '此文件沒有其他版本可供比較。',
  /** The text for the "Compare versions" action for a document */
  'compare-versions.menu-item.title': '比較版本',
  /** A side of Compare versions whose version no longer exists */
  'compare-versions.missing-version': undefined, // 'This version no longer exists. Pick another one above.'
  /** A side's picker in Compare versions when the URL names a version that does not exist */
  'compare-versions.picker.missing': undefined, // 'Missing version'
  /** The next side's picker in Compare versions before a version is picked */
  'compare-versions.picker.placeholder': undefined, // 'Pick a version'
  /** The label before the right side's picker in Compare versions: the version whose changes are marked */
  'compare-versions.side.compared': undefined, // 'Comparing with'
  /** The label before the left side's picker in Compare versions: the version the other side is compared against */
  'compare-versions.side.reference': undefined, // 'Reference'
  /** The string used to label draft documents */
  'compare-versions.status.draft': '草稿',
  /** The string used to label published documents */
  'compare-versions.status.published': '已發布',
  /** The title used when comparing versions of a document */
  'compare-versions.title': '比較版本',

  /** The text in the "Cancel" button in the confirm delete dialog that cancels the action and closes the dialog */
  'confirm-delete-dialog.cancel-button.text': '取消',
  /** Used in `confirm-delete-dialog.cdr-summary.title` */
  'confirm-delete-dialog.cdr-summary.document-count_other': '{{count}}份文件',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'confirm-delete-dialog.cdr-summary.subtitle_other': '數據集：{{datasets}}',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'confirm-delete-dialog.cdr-summary.subtitle_unavailable_other': '不可用的數據集',
  /** The text that appears in the title `<summary>` that includes the list of CDRs (plural) */
  'confirm-delete-dialog.cdr-summary.title_other':
    '{{documentCount}} 個文件在 {{count}} 個數據集中',
  /** Appears when hovering over the copy button to copy */
  'confirm-delete-dialog.cdr-table.copy-id-button.tooltip': '複製 ID 到剪貼簿',
  /** The header for the dataset column in the list of cross-dataset references found */
  'confirm-delete-dialog.cdr-table.dataset.label': '數據集',
  /** The header for the document ID column in the list of cross-dataset references found */
  'confirm-delete-dialog.cdr-table.document-id.label': '文件 ID',
  /** The toast title when the copy button has been clicked but copying failed */
  'confirm-delete-dialog.cdr-table.id-copied-toast.title-failed': '複製文件 ID 失敗',
  /** The header for the project ID column in the list of cross-dataset references found */
  'confirm-delete-dialog.cdr-table.project-id.label': '項目 ID',
  /** The text in the "Delete anyway" button in the confirm delete dialog that confirms the action */
  'confirm-delete-dialog.confirm-anyway-button.text_delete': '仍要刪除',
  /** The text in the "Delete anyway" button when the document has multiple versions */
  'confirm-delete-dialog.confirm-anyway-button.text_delete_other': '仍然刪除所有版本',
  /** The text in the "Unpublish anyway" button in the confirm delete dialog that confirms the action */
  'confirm-delete-dialog.confirm-anyway-button.text_unpublish': '仍要取消發布',
  /** The text in the "Delete now" button in the confirm delete dialog that confirms the action */
  'confirm-delete-dialog.confirm-button.text_delete': '立即刪除',
  /** The text in the "Delete now" button when the document has multiple versions */
  'confirm-delete-dialog.confirm-button.text_delete_other': '刪除所有版本',
  /** The text in the "Unpublish now" button in the confirm delete dialog that confirms the action */
  'confirm-delete-dialog.confirm-button.text_unpublish': '立即取消發布',
  /** If no referring documents are found, this text appears above the cancel and confirmation buttons */
  'confirm-delete-dialog.confirmation.text_delete': '確定要刪除「<DocumentTitle/>」嗎？',
  /** The confirmation text when the document has multiple versions */
  'confirm-delete-dialog.confirmation.text_delete_other': '您確定要刪除此文件的所有版本嗎？',
  /** If no referring documents are found, this text appears above the cancel and confirmation buttons */
  'confirm-delete-dialog.confirmation.text_unpublish': '確定要下架「<DocumentTitle/>」嗎？',
  /** The text body of the error dialog. */
  'confirm-delete-dialog.error.message.text': '載入引用文件時發生錯誤。',
  /** The text in the retry button of the confirm delete dialog if an error occurred. */
  'confirm-delete-dialog.error.retry-button.text': '重試',
  /** The header of the confirm delete dialog if an error occurred while the confirm delete dialog was open. */
  'confirm-delete-dialog.error.title.text': '錯誤',
  /** The header of the confirm delete dialog */
  'confirm-delete-dialog.header.text_delete': '刪除文件？',
  /** The header of the confirm delete dialog */
  'confirm-delete-dialog.header.text_unpublish': '下架文件？',
  /** The text that appears while the referring documents are queried */
  'confirm-delete-dialog.loading.text': '正在尋找引用文件…',
  /** Shown if there are references to other documents but the user does not have the permission to see the relevant document IDs */
  'confirm-delete-dialog.other-reference-count.title_other': '{{count}} 其他引用未顯示',
  /** Text in the tooltip of this component if hovering over the info icon */
  'confirm-delete-dialog.other-reference-count.tooltip':
    '由於缺少相關數據集的訪問令牌，我們無法顯示這些引用的元數據。',
  /** Appears when unable to render a document preview in the referring document list */
  'confirm-delete-dialog.preview-item.preview-unavailable.subtitle': 'ID: {{documentId}}',
  /** Appears when unable to render a document preview in the referring document list */
  'confirm-delete-dialog.preview-item.preview-unavailable.title': '預覽不可用',
  /** Warns the user of affects to other documents if the action is confirmed (delete) */
  'confirm-delete-dialog.referential-integrity-disclaimer.text_delete':
    '如果您刪除此文件，引用它的文件將無法再訪問它。',
  /** Warns the user of affects to other documents if the action is confirmed (unpublish) */
  'confirm-delete-dialog.referential-integrity-disclaimer.text_unpublish':
    '如果您取消發布此文件，引用它的文件將無法再訪問它。',
  /** Tells the user the count of how many other referring documents there are before listing them. (plural) */
  'confirm-delete-dialog.referring-document-count.text_other':
    '{{count}} 文件引用了“<DocumentTitle/>”',
  /** Describes the list of documents that refer to the one trying to be deleted (delete) */
  'confirm-delete-dialog.referring-documents-descriptor.text_delete':
    '您可能無法刪除“<DocumentTitle/>”，因為以下文件引用了它：',
  /** Describes the list of documents that refer to the one trying to be deleted (unpublish) */
  'confirm-delete-dialog.referring-documents-descriptor.text_unpublish':
    '您可能無法取消發布“<DocumentTitle/>”，因為以下文件引用了它：',

  /** The text for the cancel button in the confirm dialog used in document action shortcuts if none is provided */
  'confirm-dialog.cancel-button.fallback-text': '取消',
  /** The text for the confirm button in the confirm dialog used in document action shortcuts if none is provided */
  'confirm-dialog.confirm-button.fallback-text': '確認',

  /** For the default structure definition, the title for the "Content" pane */
  'default-definition.content-title': '內容',

  /** The text shown if there was an error while getting the document's title via a preview value */
  'doc-title.error.text': '錯誤：{{errorMessage}}',
  /** The text shown if the preview value for a document is non-existent or empty */
  'doc-title.fallback.text': '無標題',
  /** The text shown if a document's title via a preview value cannot be determined due to an unknown schema type */
  'doc-title.unknown-schema-type.text': '未知的架構類型：{{schemaType}}',

  /** Accessibility label for the close button of the "Inspect" inspector */
  'document-inspector.close-button.aria-label': undefined, // 'Close inspector'
  /** Tooltip text shown for the close button of the document inspector */
  'document-inspector.close-button.tooltip': '關閉',
  /** Accessibility label and tooltip of the button on the top line of the "Inspect" inspector, which copies the whole document */
  'document-inspector.copy-document-button.label': undefined, // 'Copy document'
  /** Accessibility label and tooltip of the button of a line in the "Inspect" inspector, right after it copied the line's value */
  'document-inspector.copy-value-button.copied': undefined, // 'Copied'
  /** Accessibility label and tooltip of the button that copies the value of a line in the "Inspect" inspector */
  'document-inspector.copy-value-button.label': undefined, // 'Copy value'
  /** Title of the toast shown when the "Inspect" inspector could not copy a line's value */
  'document-inspector.copy-value-toast.title-failed': undefined, // 'Failed to copy value'
  /**
   * The title shown in the dialog header, when inspecting a valid document
   * @deprecated no longer in use
   */
  'document-inspector.dialog.title': '正在檢查 <DocumentTitle/>',
  /**
   * The title shown in the dialog header, when the document being inspected is not created yet/has no value
   * @deprecated no longer in use
   */
  'document-inspector.dialog.title-no-value': '無值',
  /** Accessibility label for the close button shown when an inspector panel failed to render */
  'document-inspector.error.close-button.aria-label': '關閉面板',
  /** Text explaining that the inspector panel failed to render */
  'document-inspector.error.description': '呈現此面板時發生錯誤。',
  /** Label for the button that attempts to render the inspector panel again */
  'document-inspector.error.retry-button.text': '重試',
  /** The title shown in the inspector panel header when the panel failed to render */
  'document-inspector.error.title': '發生錯誤',
  /** Title of the "Inspect" inspector, shown in its header and in the menu item that opens it */
  'document-inspector.menu-item.title': '檢查',
  /** the placeholder text for the search input of the "Inspect" inspector */
  'document-inspector.search.placeholder': '搜索',
  /** The "parsed" view mode, meaning the JSON is searchable, collapsible etc */
  'document-inspector.view-mode.parsed': '已解析',
  /** The "raw" view mode, meaning the JSON is presented syntax-highlighted, but with no other features - optimal for copying */
  'document-inspector.view-mode.raw-json': '原始 JSON',

  /** Placeholder of the filter input in the variants and releases menus of the document header */
  'document-panel-navigation.filter-placeholder': undefined, // 'Find'
  /** Label of the releases menu trigger in the document header when no release is selected */
  'document-panel-navigation.releases.button.text': undefined, // 'Releases'
  /** Placeholder of the search field in the releases menu of the document header */
  'document-panel-navigation.releases.filter-placeholder': undefined, // 'Search releases…'
  /** A scheduled release in the releases menu of the document header: its title and publish date */
  'document-panel-navigation.releases.item.title-with-date': undefined, // '{{title}} · {{date}}'
  /** Section header listing the releases the document can be added to, when it is in none yet */
  'document-panel-navigation.releases.section.add-to': undefined, // 'Add this document to'
  /** Section header listing the releases the document can be added to, below the ones it is already in */
  'document-panel-navigation.releases.section.add-to-more': undefined, // 'Add to more releases'
  /**
   * Section header listing the releases the document has a version in
   * @deprecated no longer in use
   */
  'document-panel-navigation.releases.section.in-releases_other': undefined, // 'In {{count}} releases'
  /**
   * Tooltip on the "In 0 releases" section header of the releases menu in the document header
   * @deprecated no longer in use
   */
  'document-panel-navigation.releases.section.no-releases-tooltip': undefined, // 'This document isn\'t in any release yet. Pick one below to add it.'
  /**
   * Section header listing the releases the document has no version in
   * @deprecated no longer in use
   */
  'document-panel-navigation.releases.section.other': undefined, // 'Other releases'
  /** Label of the scheduled drafts menu trigger in the document header when none is open */
  'document-panel-navigation.scheduled-drafts.button.text': undefined, // 'Scheduled drafts'
  /** Placeholder of the search field in the scheduled drafts menu of the document header */
  'document-panel-navigation.scheduled-drafts.filter-placeholder': undefined, // 'Search scheduled drafts…'
  /** Section header listing the dates the scheduled drafts of the document go out */
  'document-panel-navigation.scheduled-drafts.section.scheduled-for': undefined, // 'Scheduled for'
  /** Label of the variants menu trigger in the document header when no variant is selected */
  'document-panel-navigation.variants.button.text': undefined, // 'Variants'
  /** Placeholder of the search field in the variants menu of the document header */
  'document-panel-navigation.variants.filter-placeholder': undefined, // 'Search variant definitions…'
  /**
   * Section header listing the variants the document has versions in
   * @deprecated no longer in use
   */
  'document-panel-navigation.variants.section.has-variants_other': undefined, // 'Has {{count}} variants'
  /**
   * Tooltip on the "Has no variants" section header of the variants menu in the document header
   * @deprecated no longer in use
   */
  'document-panel-navigation.variants.section.no-variants-tooltip': undefined, // 'This document doesn\'t have any variants yet. Pick one below to create a variant'
  /** Section header listing the variants the document has no version in */
  'document-panel-navigation.variants.section.other': undefined, // 'Other variants'
  /** Tooltip on the version count of a variants menu item. `{{bundles}}` lists the bundle titles */
  'document-panel-navigation.variants.versions-tooltip_other': undefined, // '{{count}} versions: {{bundles}}'

  /** The text for when a form is hidden */
  'document-view.form-view.form-hidden': '此表單已隱藏',
  /** Fallback title shown when a form title is not provided */
  'document-view.form-view.form-title-fallback': '無標題',
  /** The text for when the form view is loading a document */
  'document-view.form-view.loading': '正在讀取文件…',
  /** The description of the sync lock toast on the form view */
  'document-view.form-view.sync-lock-toast.description':
    '文件同步時請稍候。這通常在文件發布後立即發生，且不應該超過幾秒鐘',
  /** The title of the sync lock toast on the form view */
  'document-view.form-view.sync-lock-toast.title': '正在同步文件…',
  /** Description of the toast shown when recent edits haven't synced for a while (still retrying) */
  'document-view.form-view.sync-pending.description':
    '我們將持續嘗試。您的變更已暫時保存在瀏覽器中。',
  /** Title of the toast shown when recent edits haven't synced for a while (still retrying) */
  'document-view.form-view.sync-pending.title': '您的變更尚未儲存',
  /** Description of the toast shown when the connection is back and buffered edits are being submitted */
  'document-view.form-view.sync-recovering.description': '您的變更儲存完成後即可繼續編輯。',
  /** Title of the toast shown when the connection is back and buffered edits are being submitted */
  'document-view.form-view.sync-recovering.title': '正在儲存您的變更…',
  /** Description of the toast shown when edits have been unsynced long enough that editing is locked */
  'document-view.form-view.sync-stalled.description':
    '編輯已暫停，直到變更儲存完成。您的變更已保存在瀏覽器中，請在我們持續嘗試的過程中保持此分頁開啟。',
  /** Title of the toast shown when edits have been unsynced long enough that editing is locked */
  'document-view.form-view.sync-stalled.title': '您的變更仍未儲存',

  /** The description for the document favorite action */
  'document.favorites.add-to-favorites': '加入收藏',
  /** The description for the document unfavorite action */
  'document.favorites.remove-from-favorites': '從收藏中移除',
  /** Details about a singleton document */
  'document.singleton.details': undefined, // 'This is a singleton document with id "{{documentGroupId}}"'
  /** The label describing singleton documents */
  'document.singleton.label': undefined, // 'Singleton'

  /** The description for the events inspector when we can't load the document so we default to compare with published */
  'events.compare-with-published.description':
    '我們無法載入此文件的更改，可能是由於您方案的歷史保留政策。以下顯示<strong>{{version}}</strong>版本與<strong>已發布</strong>版本的比較。',
  /** The title for the events inspector when we can't load the document so we default to compare with published */
  'events.compare-with-published.title': '與已發布版本比較',
  /**The title for the menu items that will be shown when expanding a publish release event to inspect the document */
  'events.inspect.release': '檢查<VersionBadge>{{releaseTitle}}</VersionBadge>文件',
  /**The title for the menu items that will be shown when expanding a publish draft event to inspect the draft document*/
  'events.open.draft': '打開<VersionBadge>草稿</VersionBadge>文件',
  /**The title for the menu items that will be shown when expanding a publish release event to inspect the release*/
  'events.open.release': '打開<VersionBadge>{{releaseTitle}}</VersionBadge>發布',

  /** The text for the add reference item in the incoming references input */
  'incoming-references-input.add-reference-item': '新增項目',
  /** The aria-label for the incoming references list */
  'incoming-references-input.list-label': '類型為 {{type}} 的傳入參照',
  /** The text for the no items in the incoming references input */
  'incoming-references-input.no-items': '無項目',
  /** The text for the reference from in the incoming references input */
  'incoming-references-input.reference-from': '來自 {{type}} 的引用',
  /** The text for the schema type not found in the incoming references input */
  'incoming-references-input.schema-type-not-found': '未找到架構類型 {{type}}',
  /** The text for the type to search in the incoming references input */
  'incoming-references-input.type-to-search': '輸入以搜索',
  /** The text for the loading state in the incoming references input */
  'incoming-references-input.types-loading': '正在載入文件...',
  /** The text for the loading state in the incoming references input */
  'incoming-references-input.types-loading-cross-dataset': '正在載入跨數據集文件...',
  /** The text for the no references defined in the incoming references input */
  'incoming-references-input.types-not-defined':
    '此類型未定義任何傳入參照，請參閱說明文件以取得更多資訊。',

  /** The text shown if there are no incoming references in the inspector */
  'incoming-references-pane.no-references': '找不到傳入的參照。',
  /** The text shown if there are no incoming references for a type */
  'incoming-references-pane.no-references-found': '未找到此類型的引用。',
  /** The text shown if there is no schema type found for a document in the incoming references pane */
  'incoming-references-pane.schema-type-not-found': '未找到架構類型 {{type}}',

  /** The loading messaging for when the tooltip is still loading permission info */
  'insufficient-permissions-message-tooltip.loading-text': '讀取中…',

  /** --- Menu items --- */
  /** The menu item group title to use for the Action menu items */
  'menu-item-groups.actions-group': '操作',
  /** The menu item group title to use for the Layout menu items */
  'menu-item-groups.layout-group': '佈局',
  /** The menu item group title to use for the Sort menu items */
  'menu-item-groups.sorting-group': '排序',

  /** The menu item title to use the compact view */
  'menu-items.layout.compact-view': '簡易檢視',
  /** The menu item title to use the detailed view */
  'menu-items.layout.detailed-view': '詳細檢視',
  /** The menu item title that restores the structure-configured default layout */
  'menu-items.layout.restore-default': '預設檢視',
  /** Tooltip shown when the restore-default layout item is disabled (default already in use) */
  'menu-items.layout.restore-default.disabled-reason': '已使用預設檢視',
  /** The menu item title to Sort by Created */
  'menu-items.sort-by.created': '按創建時間排序',
  /** The menu item title to Sort by Last Edited */
  'menu-items.sort-by.last-edited': '按最後編輯排序',
  /** The menu item title that restores the structure-configured default sort order */
  'menu-items.sort-by.restore-default': '預設排序',
  /** Tooltip shown when the restore-default sort item is disabled (default already in use) */
  'menu-items.sort-by.restore-default.disabled-reason': '已使用預設排序順序',

  /** The link text of the no document type screen that appears directly below the subtitle */
  'no-document-types-screen.link-text': '了解如何新增文件類型 →',
  /** The subtitle of the no document type screen that appears directly below the title */
  'no-document-types-screen.subtitle': '請在架構中至少定義一種文件類型。',
  /** The title of the no document type screen */
  'no-document-types-screen.title': '無文件類型',

  /** Text shown on back button visible on smaller breakpoints */
  'pane-header.back-button.text': '返回',
  /** tooltip text (via `title` attribute) for the menu button */
  'pane-header.context-menu-button.tooltip': '顯示選單',
  /** Appears in a document list pane header if there are more than one option for create. This is the label for that menu */
  'pane-header.create-menu.label': '創建',
  /** Tooltip displayed on the create new button in document lists */
  'pane-header.create-new-button.tooltip': '創建新文件',
  /** The `aria-label` for the disabled button in the pane header if create permissions are granted */
  'pane-header.disabled-created-button.aria-label': '權限不足',

  /** The text shown in the tooltip of pane item previews of documents if there are unpublished edits */
  'pane-item.draft-status.has-draft.tooltip': '<RelativeTime/> 編輯過',
  /** The text shown in the tooltip of pane item previews of documents if there are no unpublished edits */
  'pane-item.draft-status.no-draft.tooltip': '無未發布的編輯',
  /** The subtitle tor pane item previews if there isn't a matching schema type found */
  'pane-item.missing-schema-type.subtitle': '文件：<Code>{{documentId}}</Code>',
  /** The title tor pane item previews if there isn't a matching schema type found */
  'pane-item.missing-schema-type.title': '未找到<Code>{{documentType}}</Code>的架構',
  /** The text shown in the tooltip of pane item previews of documents if there are unpublished edits */
  'pane-item.published-status.has-published.tooltip': '已發布<RelativeTime/>',
  /** The text shown in the tooltip of pane item previews of documents if there are no unpublished edits */
  'pane-item.published-status.no-published.tooltip': '沒有未發布的編輯',

  /** The text used in the document header title if there is an error */
  'panes.document-header-title.error.text': '錯誤：{{error}}',
  /** The text used in the document header title if creating a new item */
  'panes.document-header-title.new.text': '新 {{schemaType}}',
  /** The text used in the document header title if no other title can be determined */
  'panes.document-header-title.untitled.text': '無標題',
  /** The help text saying that we'll retry fetching the document list */
  'panes.document-list-pane.error.retrying': '正在重試…',
  /** The error text on the document list pane */
  'panes.document-list-pane.error.text': '錯誤：<Code>{{error}}</Code>',
  /** The error text on the document list pane */
  'panes.document-list-pane.error.text.dev': '錯誤：<Code>{{error}}</Code>',
  /** The error text on the document list pane if the browser appears to be offlline */
  'panes.document-list-pane.error.text.offline': '網路連線似乎處於離線狀態。',
  /** The error title on the document list pane */
  'panes.document-list-pane.error.title': '無法獲取列表項目',
  'panes.document-list-pane.error.will-retry-automatically_other': '正在重試…（#{{count}}）。',
  /** The text of the document list pane if more than a maximum number of documents are returned */
  'panes.document-list-pane.max-items.text': '顯示最多{{limit}}份文件',
  /** The text of the document list pane if no documents are found for a specified type */
  'panes.document-list-pane.no-documents-of-type.text': '此類型無文件',
  /** The text of the document list pane if no documents are found */
  'panes.document-list-pane.no-documents.text': '未找到結果',
  /** The text of the document list pane if no documents are found matching specified criteria */
  'panes.document-list-pane.no-matching-documents.text': '沒有相符的文件',
  /** The search input for the search input on the document list pane */
  'panes.document-list-pane.reconnecting': '正在嘗試連線…',
  /** The aria-label for the search input on the document list pane */
  'panes.document-list-pane.search-input.aria-label': '搜索列表',
  /** The search input for the search input on the document list pane */
  'panes.document-list-pane.search-input.placeholder': '搜索列表',
  /** The aria-label for the sort-order control shown beneath the document list search input */
  'panes.document-list-pane.search-ordering.aria-label': '變更搜尋結果排序',
  /** The label for the sort-order control beneath the search input, summarising the applied ordering (e.g. "Sorted by relevance") */
  'panes.document-list-pane.search-ordering.label': '按 {{order}} 排序',
  /** The label for the relevance (best match) option in the document list search sort-order control */
  'panes.document-list-pane.search-ordering.relevance': '相關性',
  /** The sort-order control summary shown when results are ranked by relevance */
  'panes.document-list-pane.search-ordering.summary-relevance': '按相關性排序',
  /** The tooltip text shown when a sort menu item references fields not present in the current schema */
  'panes.document-list-pane.sort-order.disabled-reason': '此排序選項使用的欄位不屬於此文件類型',
  /** The summary title when displaying an error for a document operation result */
  'panes.document-operation-results.error.summary.title': '詳情',
  /** The text when a generic operation failed (fallback, generally not shown)  */
  'panes.document-operation-results.operation-error': '在{{context}}期間發生錯誤',
  /** The text when a delete operation failed  */
  'panes.document-operation-results.operation-error_delete':
    '嘗試刪除此文件時發生錯誤。這通常意味著有其他文件引用了它。',
  /** The text when an unpublish operation failed  */
  'panes.document-operation-results.operation-error_unpublish':
    '嘗試取消發布此文件時發生錯誤。這通常意味著有其他文件引用了它。',
  /** The text when a generic operation succeeded (fallback, generally not shown)  */
  'panes.document-operation-results.operation-success': '成功對文件執行了{{context}}',
  /** The text when copy document ID operation succeeded */
  'panes.document-operation-results.operation-success_copy-id': '文件 ID 已複製到剪貼簿',
  /** The text when copy URL operation succeeded  */
  'panes.document-operation-results.operation-success_copy-url': '文件 URL 已複製到剪貼簿',
  /**  */
  'panes.document-operation-results.operation-success_createVersion':
    '<Strong>{{title}}</Strong> 已新增至發布',
  /** The text when a delete operation succeeded  */
  'panes.document-operation-results.operation-success_delete': '文件已成功刪除',
  /** The text when a discard changes operation succeeded  */
  'panes.document-operation-results.operation-success_discardChanges':
    '自上次發布以來的所有更改現已被丟棄。被丟棄的草稿仍可從歷史記錄中恢復',
  /** The text when a duplicate operation succeeded  */
  'panes.document-operation-results.operation-success_duplicate': '該文件已成功複製',
  /** The text when a publish operation succeeded  */
  'panes.document-operation-results.operation-success_publish': '文件已發布',
  /** The text when a publish operation succeeded in an anonymous version */
  'panes.document-operation-results.operation-success_publishVersion': '版本已發佈',
  /** The text when a restore operation succeeded  */
  'panes.document-operation-results.operation-success_restore': '<Strong>{{title}}</Strong> 已恢復',
  /** The text when an unpublish operation succeeded  */
  'panes.document-operation-results.operation-success_unpublish':
    '文件已取消發布。已從最新的發布版本創建了一個草稿。',
  /** The text when an unpublish operation succeeded for a document in a release */
  'panes.document-operation-results.operation-success_unpublishVersion':
    '版本將在發布版本發布時取消發布',
  /** The document title shown when document title is "undefined" in operation message */
  'panes.document-operation-results.operation-undefined-title': '無標題',
  /** The loading message for the document not found pane */
  'panes.document-pane.document-not-found.loading': '正在讀取文件…',
  /** The text of the document not found pane if the schema is known */
  'panes.document-pane.document-not-found.text':
    '文件類型未定義，無法找到標識符為<Code>{{id}}</Code>的文件。',
  /** The title of the document not found pane if the schema is known */
  'panes.document-pane.document-not-found.title': '未找到文件',
  /** The text of the document not found pane if the schema is not found */
  'panes.document-pane.document-unknown-type.text':
    '此文件的架構類型為<Code>{{documentType}}</Code>，它未在本地內容工作室架構中定義為一種類型。',
  /** The title of the document not found pane if the schema is not found or unknown */
  'panes.document-pane.document-unknown-type.title':
    '未知的文件類型：<Code>{{documentType}}</Code>',
  /** The title of the document not found pane if the schema is unknown */
  'panes.document-pane.document-unknown-type.without-schema.text':
    '此文件不存在，且未為其指定架構類型。',
  /** The loading message shown while the document targeted by the selected variant is resolving */
  'panes.document-pane.variant-target.loading': '正在載入文件…',
  /** Default message shown while resolving the structure definition for an asynchronous node */
  'panes.resolving.default-message': '讀取中…',
  /** Message shown in place of the structure while a document opened from a link is being found in it */
  'panes.resolving.finding-document-message': undefined, // 'Finding the document in the structure…'
  /** Message shown while resolving the structure definition for an asynchronous node and it is taking a while (more than 5s) */
  'panes.resolving.slow-resolve-message': '仍在讀取…',
  /** The text to display when type is missing */
  'panes.unknown-pane-type.missing-type.text': '結構項目缺少必需的<Code>type</Code>屬性。',
  /** The title of the unknown pane */
  'panes.unknown-pane-type.title': '未知的面板類型',
  /** The text to display when type is unknown */
  'panes.unknown-pane-type.unknown-type.text':
    '類型為<Code>{{type}}</Code>的結構項目不是已知實體。',

  /** The text for the "Open preview" action for a document */
  'production-preview.menu-item.title': '開啟預覽',

  /** The text for the confirm button in the request permission dialog used in the permissions banner */
  'request-permission-dialog.confirm-button.text': '發送請求',
  /** The description text for the request permission dialog used in the permissions banner */
  'request-permission-dialog.description.text':
    '您的請求將發送給項目管理員。如果您願意，也可以附上備註',
  /** The header/title for the request permission dialog used in the permissions banner */
  'request-permission-dialog.header.text': '請求編輯訪問權限',
  /** The text describing the note input for the request permission dialog used in the permissions banner */
  'request-permission-dialog.note-input.description.text': '如果您願意，您可以新增備註',
  /** The placeholder for the note input in the request permission dialog used in the permissions banner */
  'request-permission-dialog.note-input.placeholder.text': '新增備註...',
  /** The error/warning text in the request permission dialog when the user's request has been declined */
  'request-permission-dialog.warning.denied.text': '您訪問此項目的請求已被拒絕。',
  /** The error/warning text in the request permission dialog when the user's request has been denied due to too many outstanding requests */
  'request-permission-dialog.warning.limit-reached.text':
    '您已達到所有項目角色請求的上限。請稍後再提交更多請求，或聯繫管理員尋求協助。',

  /** Label for button when status is saved */
  'status-bar.document-status-pulse.status.saved.text': '已儲存',
  /** Label for button when status is syncing */
  'status-bar.document-status-pulse.status.syncing.text': '儲存中...',
  /** Accessibility label indicating when the document was last published, in relative time, eg "3 weeks ago" */
  'status-bar.publish-status-button.last-published-time.aria-label': '最後發布於{{relativeTime}}',
  /** Text for tooltip showing explanation of timestamp/relative time, eg "Last published <RelativeTime/>" */
  'status-bar.publish-status-button.last-published-time.tooltip': '最後發布於<RelativeTime/>',
  /** Accessibility label indicating when the document was last updated, in relative time, eg "2 hours ago" */
  'status-bar.publish-status-button.last-updated-time.aria-label': '最後更新於{{relativeTime}}',
  /** Text for tooltip showing explanation of timestamp/relative time, eg "Last updated <RelativeTime/>" */
  'status-bar.publish-status-button.last-updated-time.tooltip': '最後更新於<RelativeTime/>',
  /** Aria label for the button */
  'status-bar.review-changes-button.aria-label': '回顧更改',
  /** Label for button when status is saved */
  'status-bar.review-changes-button.status.saved.text': '已儲存！',
  /** Label for button when status is syncing */
  'status-bar.review-changes-button.status.syncing.text': '正在儲存...',
  /** Text for the secondary text for tooltip for the button */
  'status-bar.review-changes-button.tooltip.changes-saved': '已儲存變更',
  /** Primary text for tooltip for the button */
  'status-bar.review-changes-button.tooltip.text': '回顧更改',

  /** The text that appears in side the documentation link */
  'structure-error.docs-link.text': '查看文件',
  /** Labels the error message or error stack of the structure error screen */
  'structure-error.error.label': '錯誤',
  /** The header that appears at the top of the error screen */
  'structure-error.header.text': '讀取結構時遇到錯誤',
  /** The text in the reload button to retry rendering the structure */
  'structure-error.reload-button.text': '重新讀取',
  /** Labels the structure path of the structure error screen */
  'structure-error.structure-path.label': '結構路徑',

  /** The aria label for the menu button in the timeline item */
  'timeline-item.menu-button.aria-label': '開啟操作選單',
  /** The text for the tooltip in menu button the timeline item */
  'timeline-item.menu-button.tooltip': '操作',
  /** The text for the collapse action in the timeline item menu */
  'timeline-item.menu.action-collapse': '折疊',
  /** The text for the expand action in the timeline item menu */
  'timeline-item.menu.action-expand': '展開',
  /** The text for the published event menu tooltip when the release is not found */
  'timeline-item.not-found-release.tooltip': '未找到 id 為 "{{releaseId}}" 的發布',

  /** The text for the "Inline changes" action, which is used to toggle the visibility of content diffs inside inputs */
  'toggle-inline-changes.menu-item.title': '內嵌更改',
})
