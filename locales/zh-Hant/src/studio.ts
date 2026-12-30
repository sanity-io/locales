import {removeUndefinedLocaleResources} from 'sanity'

export default removeUndefinedLocaleResources({
  /** "Configuration issue" header */
  'about-dialog.configuration-issue.header': '檢測到配置問題',
  /** Message shown if sanity.cli.ts is missing deployment.appId */
  'about-dialog.configuration-issue.missing-appid':
    '自動更新已啟用，但在 <code>sanity.cli.ts</code> 中未配置 <code>deployment.appId</code>。這個 Studio 正在針對 <strong>latest</strong>-channel 更新。',
  /** "View documentation" link for auto-updating studios */
  'about-dialog.configuration-issue.missing-appid.view-documentation': '查看文件',
  /** "Disabled" status for auto-updates in About-dialog */
  'about-dialog.version-info.auto-updates.disabled': '已禁用',
  /** "Enabled" status for auto-updates in About-dialog */
  'about-dialog.version-info.auto-updates.enabled': '已啟用',
  /** @deprecated "Auto Updates" status header in About-dialog */
  'about-dialog.version-info.auto-updates.header': '自動更新',
  /** "How to enable" next to Disabled state for Auto updates in version info dialog */
  'about-dialog.version-info.auto-updates.how-to-enable': '如何啟用',
  /** "Manage version" link text */
  'about-dialog.version-info.auto-updates.manage-version': '管理版本',
  /** Text displayed on the "Copy to clipboard"-button after clicked */
  'about-dialog.version-info.copy-to-clipboard-button.copied-text': '已複製到剪貼簿。盡情貼上吧！',
  /** "Copy to Clipboard" button text for copying version details from About-dialog */
  'about-dialog.version-info.copy-to-clipboard-button.text': '複製到剪貼簿',
  /** "Current version" header in version info dialog  */
  'about-dialog.version-info.current-version.header': '當前版本',
  /** Deprecation warning in About-dialog: the running (or pinned) version is deprecated */
  'about-dialog.version-info.deprecated.current': 'v{{version}} 已被棄用,不應再使用。',
  /** Deprecation warning in About-dialog: header */
  'about-dialog.version-info.deprecated.header': '已棄用的版本',
  /** Deprecation warning in About-dialog: what to do when the studio is auto-updating but pinned to the deprecated version */
  'about-dialog.version-info.deprecated.next-step.pinned':
    '此 Studio 已固定在已棄用的版本。請在 Manage 中選擇其他版本。',
  /** Deprecation warning in About-dialog: what to do when the studio is not auto-updating */
  'about-dialog.version-info.deprecated.next-step.upgrade':
    '請將 sanity 套件更新至較新版本,然後重新部署 Studio。',
  /** Deprecation warning in About-dialog: link to the upgrade guide for studios that are not auto-updating */
  'about-dialog.version-info.deprecated.next-step.upgrade.learn-how': '了解如何更新',
  /** Deprecation warning in About-dialog: the reason given when the version was deprecated */
  'about-dialog.version-info.deprecated.reason': '原因:{{reason}}',
  /** @deprecated "How to upgrade" link text */
  'about-dialog.version-info.how-to-upgrade': '立即更新',
  /** "Latest version" header in version info dialog */
  'about-dialog.version-info.latest-version.header': '最新版本',
  /** Info text when auto updates is enabled and a new version is available */
  'about-dialog.version-info.new-auto-update-version-available': '新版本可用',
  /** "New version" header in version info dialog - Note that this is not necessary a *higher* version compared to current:
   *  It's a new version configured for auto updates which in some cases could even be a version below current  */
  'about-dialog.version-info.new-version.text': '新版本',
  /** "Reload"-button when auto updates is enabled and a new version is available */
  'about-dialog.version-info.reload': '重新載入',
  /** "Reload to update"-tooltip when auto updates is enabled and a new version is available */
  'about-dialog.version-info.reload-to-update': '重新載入 Studio 以更新',
  /** "Deprecated" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.deprecated': '已棄用',
  /** "Development" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.development': '開發',
  /** "New version available" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.new-version-available': '新版本可用',
  /** "Prerelease" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.prerelease': '預發布',
  /** "Up to date" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.up-to-date': '已是最新',
  /** @deprecated "Up to date" status in About-dialog */
  'about-dialog.version-info.up-to-date': '已是最新',
  /** "Upgrade"-button text */
  'about-dialog.version-info.update-button.text': '更新',
  /** "Upgrade"-button tooltip text */
  'about-dialog.version-info.update-button.tooltip': '了解如何更新 Sanity Studio',
  /** "User agent" header in About-dialog */
  'about-dialog.version-info.user-agent.header': '用戶代理',
  /** "View on GitHub" link from version info dialog */
  'about-dialog.version-info.view-on-github': '在 GitHub 上查看',

  /** The text used in the tooltip shown in the dialog close button */
  'announcement.dialog.close': '關閉',
  /** Aria label to be used in the dialog close button */
  'announcement.dialog.close-label': '關閉對話框',
  /**Text to be used in the tooltip in the button in the studio announcement card */
  'announcement.floating-button.dismiss': '關閉',
  /**Aria label to be used in the floating button in the studio announcement card, to dismiss the card */
  'announcement.floating-button.dismiss-label': '忽略公告',
  /**Aria label to be used in the floating button in the studio announcement card */
  'announcement.floating-button.open-label': '打開公告',

  /** Menu item for deleting the asset */
  'asset-source.asset-list.menu.delete': '刪除',
  /** Menu item for showing where a particular asset is used */
  'asset-source.asset-list.menu.show-usage': '顯示用途',
  /** Header in usage dialog for file assets */
  'asset-source.asset-usage-dialog.header_file': '使用檔案的文件',
  /** Header in usage dialog for image assets */
  'asset-source.asset-usage-dialog.header_image': '使用圖片的文件',
  /** Text shown in usage dialog when loading documents using the selected asset */
  'asset-source.asset-usage-dialog.loading': '讀取中…',
  /** Browse button text */
  'asset-source.browse-button.text': '選取',
  /** Text for cancel action in delete-asset dialog */
  'asset-source.delete-dialog.action.cancel': '取消',
  /** Text for "confirm delete" action in delete-asset dialog */
  'asset-source.delete-dialog.action.delete': '刪除',
  /** Dialog header for delete-asset dialog when deleting a file */
  'asset-source.delete-dialog.header_file': '刪除檔案',
  /** Dialog header for delete-asset dialog when deleting an image */
  'asset-source.delete-dialog.header_image': '刪除圖片',
  /** Text shown in delete dialog when loading documents using the selected asset */
  'asset-source.delete-dialog.loading': '讀取中…',
  /** Message confirming to delete *named* file */
  'asset-source.delete-dialog.usage-list.confirm-delete-file_named':
    '即將刪除檔案：<strong>{{filename}}}</strong> 及其元數據。確定嗎？',
  /** Message confirming to delete *unnamed* file */
  'asset-source.delete-dialog.usage-list.confirm-delete-file_unnamed':
    '即將刪除檔案及其元數據。確定嗎？',
  /** Message confirming to delete *named* image */
  'asset-source.delete-dialog.usage-list.confirm-delete-image_named':
    '即將刪除圖片 <strong>{{filename}}</strong> 及其元數據。確定嗎？',
  /** Message confirming to delete *unnamed* image */
  'asset-source.delete-dialog.usage-list.confirm-delete-image_unnamed':
    '即將刪除圖片及其元數據。確定嗎？',
  /** Alt text showing on image preview in delete asset dialog  */
  'asset-source.delete-dialog.usage-list.image-preview-alt': '圖片預覽',
  /** Warning message showing when *named* file can't be deleted because it is in use */
  'asset-source.delete-dialog.usage-list.warning-file-is-in-use_named':
    '{{filename}} 因為使用中而無法刪除。若要刪除，得先移除它的所有用途。',
  /** Warning message showing when *unnamed* file can't be deleted because it is in use */
  'asset-source.delete-dialog.usage-list.warning-file-is-in-use_unnamed':
    '檔案因為使用中而無法刪除。若要刪除，得先移除它的所有用途。',
  /** Warning message showing when *named* image can't be deleted because it is in use */
  'asset-source.delete-dialog.usage-list.warning-image-is-in-use_named':
    '{{filename}} 因為使用中而無法刪除。若要刪除這張圖片，得先移除它的所有用途。',
  /** Warning message showing when *unnamed* image can't be deleted because it is in use */
  'asset-source.delete-dialog.usage-list.warning-image-is-in-use_unnamed':
    '圖片因為使用中而無法刪除。若要刪除，得先移除它的所有用途。',
  /** Text shown when the list of assets only include a specific set of types */
  'asset-source.dialog.accept-message': '僅顯示接受類型的資產：<strong>{{acceptTypes}}</strong>',
  /** Select asset dialog cancel-button */
  'asset-source.dialog.button.cancel': '取消',
  /** Select asset dialog select-button */
  'asset-source.dialog.button.select': '選擇',
  /** Fallback title of the select asset dialog for files, when the input provides none */
  'asset-source.dialog.default-title_file': '選取檔案',
  /** Fallback title of the select asset dialog for images, when the input provides none */
  'asset-source.dialog.default-title_image': '選取圖片',
  /** Fallback title of the select asset dialog for videos, when the input provides none */
  'asset-source.dialog.default-title_video': '選取影片',
  /** Keys shared between both image asset source and file asset source */
  /** Insert asset error */
  'asset-source.dialog.insert-asset-error': '插入資產時出錯。請查看主控台以取得更多資訊。',
  /** Toast title shown when the list of assets failed to load */
  'asset-source.dialog.load-error': '載入資產失敗',
  /** Select asset dialog load more items */
  'asset-source.dialog.load-more': '繼續讀取',
  /** Text shown when selecting a file but there's no files to select from
   * @deprecated no longer in use
   */
  'asset-source.dialog.no-assets_file': '沒有檔案',
  /** Text shown when selecting an image but there's no images to select from
   * @deprecated no longer in use
   */
  'asset-source.dialog.no-assets_image': '沒有圖片',
  'asset-source.file.asset-list.action.delete.disabled-cannot-delete-current-file':
    '無法刪除當前選擇的文件',
  'asset-source.file.asset-list.action.delete.text': '刪除',
  'asset-source.file.asset-list.action.delete.title': '刪除檔案',
  'asset-source.file.asset-list.action.select-file.title': '選擇檔案 {{filename}}',
  'asset-source.file.asset-list.action.show-usage.title': '顯示使用情況',
  'asset-source.file.asset-list.delete-failed': '無法刪除文件',
  'asset-source.file.asset-list.delete-successful': '檔案已刪除',
  'asset-source.file.asset-list.header.date-added': '加入日期',
  /** File asset source */
  'asset-source.file.asset-list.header.filename': '檔案名稱',
  'asset-source.file.asset-list.header.size': '大小',
  'asset-source.file.asset-list.header.type': '類型',
  /** Text displayed on button or menu invoking the file asset source */
  'asset-source.file.title': '已上傳檔案',
  'asset-source.image.asset-list.delete-failed': '無法刪除圖片',
  /** Image asset source */
  'asset-source.image.asset-list.delete-successful': '圖片已刪除',
  /** Text displayed on button or menu invoking the image asset source */
  'asset-source.image.title': '已上傳圖片',
  /** Built in asset source usage texts */
  'asset-source.usage-list.documents-using-file_named_other':
    '{{count}} 份文件在使用檔案 <code>{{filename}}</code>',
  /** Text shown in usage dialog for a file asset when there are zero, one or more documents using the *named* file **/
  'asset-source.usage-list.documents-using-file_named_zero':
    '沒有文件在使用檔案 <code>{{filename}}</code>',
  'asset-source.usage-list.documents-using-file_unnamed_other': '{{count}} 份文件在使用這個檔案',
  /** Text shown in usage dialog for a file asset when there are zero, one or more documents using the *unnamed* file **/
  'asset-source.usage-list.documents-using-file_unnamed_zero': '沒有文件在使用這個檔案',
  'asset-source.usage-list.documents-using-image_named_other':
    '{{count}}份文件正在使用圖片<code>{{filename}}</code>',
  /** Text shown in usage dialog for an image asset when there are zero, one or more documents using the *named* image **/
  'asset-source.usage-list.documents-using-image_named_zero':
    '沒有文件正在使用圖片<code>{{filename}}</code>',
  'asset-source.usage-list.documents-using-image_unnamed_other': '{{count}}份文件正在使用這張圖片',
  /** Text shown in usage dialog for an image asset when there are zero, one or more documents using the *unnamed* image **/
  'asset-source.usage-list.documents-using-image_unnamed_zero': '沒有文件正在使用這張圖片',

  /** Common (all) Asset Source texts. Note that all translation keys starting with 'asset-source.' is for the built in asset source. */
  'asset-sources.common.uploader.upload-failed.description': '請查看主控台以取得更多資訊。',
  'asset-sources.common.uploader.upload-failed.title': '上傳失敗',
  /** Warning shown when an uploaded file already exists in the selected asset source */
  'asset-sources.common.warning.file-already-exist.description': '使用此來源中現有的檔案。',
  'asset-sources.common.warning.file-already-exist.title': "檔案:'{{filename}}' 已存在",
  /** Menu Items for Dataset Asset Source (will be replaced with workspace name by default) */
  'asset-sources.dataset.file.title': '工作區檔案',
  'asset-sources.dataset.image.title': '工作區圖片',
  /** Accessible label for the button that closes a federated (workbench-brokered) asset source dialog */
  'asset-sources.federated.dialog.close-label': '關閉對話框',
  /** Error message shown when a federated (workbench-brokered) asset source view fails to load */
  'asset-sources.federated.error.unavailable': '此資產來源載入失敗。請關閉對話框後再試一次。',
  /** Error messages for the Media Library Asset Source  */
  'asset-sources.media-library.error.library-could-not-be-resolved':
    '嘗試解析此項目的 Media Library 時出了些問題。',
  /** Error message shown when no media library has been provisioned for the current organization */
  'asset-sources.media-library.error.no-media-library-provisioned': '此組織尚未配置媒體庫。',
  /** Menu Items for Media Library Asset Source */
  'asset-sources.media-library.file.title': 'Media Library',
  'asset-sources.media-library.image.title': 'Media Library',
  /** Done button text */
  'asset-sources.media-library.open-in-source-dialog.button.done': '完成',
  /** Select new asset button text with target title */
  'asset-sources.media-library.open-in-source-dialog.button.select-new-asset':
    '為“{{targetTitle}}”選擇新資產',
  'asset-sources.media-library.open-in-source-dialog.button.select-new-asset-fallback':
    '選擇新資產',
  /** Title for the open in source dialog */
  'asset-sources.media-library.open-in-source-dialog.title': '編輯資產',
  /** Fallback title of the Media Library select dialog for files, when the input provides none */
  'asset-sources.media-library.select-dialog.title_file': '正在為 {{targetTitle}} 選取檔案',
  /** Fallback title of the Media Library select dialog for images, when the input provides none */
  'asset-sources.media-library.select-dialog.title_image': '正在為 {{targetTitle}} 選取圖片',
  /** Fallback title of the Media Library select dialog for videos, when the input provides none */
  'asset-sources.media-library.select-dialog.title_video': '正在為 {{targetTitle}} 選取影片',
  /** Title for the upload dialog (component mode) */
  'asset-sources.media-library.upload-dialog.title': '上傳至 Media Library',

  /** Banner shown on a document when the selected release has been archived */
  'banners.archived-release-banner.text': '「<strong>{{title}}</strong>」release 已封存。',
  /** Label when a release has been deleted by a different user */
  'banners.deleted-bundle-banner.text': '「<strong>{{title}}</strong>」發布已被刪除。',

  /** Action message for navigating to next month */
  'calendar.action.go-to-next-month': '切換到下個月',
  /** Action message for navigating to next year */
  'calendar.action.go-to-next-year': '切換到下一年',
  /** Action message for navigating to previous month */
  'calendar.action.go-to-previous-month': '切換到上個月',
  /** Action message for navigating to previous year */
  'calendar.action.go-to-previous-year': '切換到上一年',
  'calendar.action.go-to-today': '今天',
  'calendar.action.go-to-today-aria-label': '回到今天',
  'calendar.action.go-to-tomorrow': '明天',
  'calendar.action.go-to-yesterday': '昨天',
  /** Label for switch that controls whether or not to include time in given timestamp */
  'calendar.action.include-time-label': '包括時間',
  /** Action message for selecting the time */
  'calendar.action.select-time': '選擇時間',
  /** Action message for setting to the current time */
  'calendar.action.set-to-current-time': '設為當前時間',
  /** Label for selecting an hour preset. Receives a `time` param as a string on hh:mm format and a `date` param as a Date instance denoting the preset date */
  'calendar.action.set-to-time-preset': '{{time}} 在 {{date, datetime}}',
  /** Aria label for button to open date picker */
  'calendar.button.aria-label': '打開日曆',
  /** Tooltip content for button to open datetime input */
  'calendar.button.tooltip-text': '選擇日期',
  /** Error message displayed in calendar when entered date is not the correct format */
  'calendar.error.must-be-in-format': '必須是以下格式 <Emphasis>{{exampleDate}}</Emphasis>',
  /** Month name for April */
  'calendar.month-names.april': '四月',
  /** Month name for August */
  'calendar.month-names.august': '八月',
  /** Month name for December */
  'calendar.month-names.december': '十二月',
  /** Month name for February */
  'calendar.month-names.february': '二月',
  /** Month name for January */
  'calendar.month-names.january': '一月',
  /** Month name for July */
  'calendar.month-names.july': '七月',
  /** Month name for June */
  'calendar.month-names.june': '六月',
  /** Month name for March */
  'calendar.month-names.march': '三月',
  /** Month name for May */
  'calendar.month-names.may': '五月',
  /** Month name for November */
  'calendar.month-names.november': '十一月',
  /** Month name for October */
  'calendar.month-names.october': '十月',
  /** Month name for September */
  'calendar.month-names.september': '九月',
  /** Short weekday name for Friday */
  'calendar.weekday-names.short.friday': '週五',
  /** Short weekday name for Monday */
  'calendar.weekday-names.short.monday': '週一',
  /** Short weekday name for Saturdayday */
  'calendar.weekday-names.short.saturday': '週六',
  /** Short weekday name for Sunday */
  'calendar.weekday-names.short.sunday': '週日',
  /** Short weekday name for Thursday */
  'calendar.weekday-names.short.thursday': '週四',
  /** Short weekday name for Tuesday */
  'calendar.weekday-names.short.tuesday': '週二',
  /** Short weekday name for Wednesday */
  'calendar.weekday-names.short.wednesday': '週三',

  /** Label for the close button label in Review Changes pane */
  'changes.action.close-label': '關閉改動回顧',
  /** Cancel label for revert button prompt action */
  'changes.action.revert-all-cancel': '取消',
  /** Revert all confirm label for revert button action - used on prompt button + review changes pane */
  'changes.action.revert-all-confirm': '全部還原',
  /** Prompt for reverting all changes in document in Review Changes pane. Includes a count of changes. */
  'changes.action.revert-all-description': undefined, // 'Are you sure you want to revert all {{count}} changes?'
  /** Revert for confirming revert (plural) label for field change action */
  /** Prompt for confirming revert change (singular) label for field change action */
  'changes.action.revert-changes-confirm-change_other': '還原更改',
  /** Prompt for reverting changes for a field change */
  /** Prompt for reverting changes for a group change, eg multiple changes */
  'changes.action.revert-changes-description': '確定要還原這些更改嗎？',
  /** Label for when the action of the change was to set something that was previously empty, eg a field was given a value, an array item was added, an asset was selected or similar */
  'changes.added-label': '已新增',
  /** Array diff: An item was added in a given position (`{{position}}`) */
  'changes.array.item-added-in-position': '在第 {{position}} 位新增',
  'changes.array.item-moved_down_other': '向下移動 {{count}} 位',
  /**
   * Array diff: An item was moved within the array.
   * Receives `{{count}}` representing number of positions it moved.
   * Context is the direction of the move, either `up` or `down`.
   */
  'changes.array.item-moved_up_other': '向上移動 {{count}} 位',
  /** Array diff: An item was removed from a given position (`{{position}}`) */
  'changes.array.item-removed-from-position': '從第 {{position}} 位移除',
  /** Accessibility label for the "change bar" shown when there are edits on a field-level */
  'changes.change-bar.aria-label': '回顧更改',
  /** Label for when the action of the change was _not_ an add/remove, eg a text field changed value, an image was changed from one asset to another or similar */
  'changes.changed-label': '已更改',
  /** Label and text for tooltip that indicates the authors of the changes */
  'changes.changes-by-author': '更改人',
  /** Additional text shown in development mode when a diff component crashes during rendering */
  'changes.error-boundary.developer-info': '要獲取更多訊息，請檢視開發者控制台',
  /** Text shown when a diff component crashes during rendering, triggering the error boundary */
  'changes.error-boundary.title': '渲染此字段的更改時發生錯誤',
  'changes.error-description': '我們無法載入此文件的更改。',
  /** Error title when changes could not be loaded */
  'changes.error-title': '出了些問題',
  /** Error message shown when the value of a field is not the expected one */
  'changes.error.incorrect-type-message':
    '值錯誤：值的類型為 "<code>{{actualType}}</code>"，預期為 "<code>{{expectedType}}</code>"',
  /** File diff: Fallback title for the meta info section when there is no original filename to use  */
  'changes.file.meta-info-fallback-title': '無標題',
  /** The base-variant mark's tooltip, before the chips naming the base variant and the compared version: "Differs from [Default] [Draft]" */
  'changes.from-base-variant.differs-from': '與下列不同:',
  /** The label displayed to indicate a document's value is different to its base variant. */
  'changes.from-base-variant.label': '已從基本變體變更',
  /** In the comparison view, the field mark's tooltip chip naming the version the field is compared with: "Differs from [Reference]" */
  'changes.from-reference.reference': '參考',
  /** Image diff: Text shown in tooltip when hovering hotspot that has changed in diff view */
  'changes.image.crop-changed': '已更新裁切',
  /** Image diff: Text shown if the previous image asset was deleted (shouldn't theoretically happen) */
  'changes.image.deleted': '圖片已刪除',
  /** Image diff: Text shown if the image failed to be loaded when previewing it */
  'changes.image.error-loading-image': '讀取圖片出錯',
  /** Image diff: Text shown in tooltip when hovering hotspot that has changed in diff view */
  'changes.image.hotspot-changed': '熱點已更改',
  /** Image diff: Fallback title for the meta info section when there is no original filename to use  */
  'changes.image.meta-info-fallback-title': '無標題',
  /** Image diff: Text shown if no asset has been set for the field (but has metadata changes) */
  'changes.image.no-asset-set': '未設置圖片',
  /** Image diff: Text shown when the from/to state has/had no image */
  'changes.image.no-image-placeholder': '（無圖片）',
  /** Label for the "from" value in the change inspector */
  'changes.inspector.from-label': '從',
  /** Label for the "meta" (field path, action etc) information in the change inspector */
  'changes.inspector.meta-label': '元數據',
  /** Label for the "to" value in the change inspector */
  'changes.inspector.to-label': '到',
  /** Loading author of change in the differences tooltip in the review changes pane */
  'changes.loading-author': '讀取中…',
  /** Loading changes in Review Changes Pane */
  'changes.loading-changes': '正在讀取更改…',
  /** Error message shown when the document revision could not be found */
  'changes.missing-since-document-error':
    '我們找不到您嘗試比較的文件修訂版，其 ID 為 <code>{{revisionId}}</code>。<Break/> 這可能是因為您方案的歷史記錄保留政策所致。<Break/> 請選擇不同的<strong>從</strong>項目。',
  /** No Changes description in the Review Changes pane */
  'changes.no-changes-description':
    '編輯文件或在時間線中選擇較舊的版本，以在此面板中看到更改列表。',
  /** No Changes title in the Review Changes pane */
  'changes.no-changes-title': '沒有更改',
  'changes.not-selectable': '無法選擇此事件',
  /** Portable Text diff: An annotation was added */
  'changes.portable-text.annotation_added': '已新增批註',
  /** Portable Text diff: An annotation was changed */
  'changes.portable-text.annotation_changed': '已更改批註',
  /** Portable Text diff: An annotation was removed */
  'changes.portable-text.annotation_removed': '已移除批註',
  /** Portable Text diff: An annotation was left unchanged */
  'changes.portable-text.annotation_unchanged': '批註未更改',
  /** Portable Text diff: A block changed from one style to another (eg `normal` to `h1` or similar) */
  'changes.portable-text.block-style-changed': '已從「{{fromStyle}}」更改塊樣式為「{{toStyle}}」',
  /** Portable Text diff: Change formatting of text (setting/unsetting marks, eg bold/italic etc) */
  'changes.portable-text.changed-formatting': '已更改格式',
  /** Portable Text diff: An empty inline object is part of a change */
  'changes.portable-text.empty-inline-object': '空的{{inlineObjectType}}',
  /** Portable Text diff: An empty object is the result of adding/removing an annotation */
  'changes.portable-text.empty-object-annotation': '空的{{annotationType}}',
  /** Portable Text diff: Added a block containing no text (eg empty block) */
  'changes.portable-text.empty-text_added': '已新增空文本',
  /** Portable Text diff: Changed a block that contained no text (eg empty block) */
  'changes.portable-text.empty-text_changed': '已更改空文本',
  /** Portable Text diff: Removed a block containing no text (eg empty block) */
  'changes.portable-text.empty-text_removed': '已移除空文本',
  /** Portable Text diff: An inline object was added */
  'changes.portable-text.inline-object_added': '已新增內聯對象',
  /** Portable Text diff: An inline object was changed */
  'changes.portable-text.inline-object_changed': '已更改內聯對象',
  /** Portable Text diff: An inline object was removed */
  'changes.portable-text.inline-object_removed': '移除了內嵌物件',
  /** Portable Text diff: An inline object was left unchanged */
  'changes.portable-text.inline-object_unchanged': '未變更的內嵌物件',
  /** Portable Text diff: Added a chunk of text */
  'changes.portable-text.text_added': '新增了文字',
  /** Portable Text diff: Removed a chunk of text */
  'changes.portable-text.text_removed': '移除了文字',
  /** Portable Text diff: Annotation has an unknown schema type */
  'changes.portable-text.unknown-annotation-schema-type': '未知的標註架構類型',
  /** Portable Text diff: Inline object has an unknown schema type */
  'changes.portable-text.unknown-inline-object-schema-type': '未知的內嵌物件架構類型',
  /** Label for when the action of the change was a removal, eg a field was cleared, an array item was removed, an asset was deselected or similar */
  'changes.removed-label': '已移除',
  /** Same Revision Selected description in the Review Changes pane */
  'changes.same-revision-selected-description':
    '您選擇了相同的<strong>從</strong>和<strong>到</strong>修訂版，請選擇不同的修訂版以比較其間的變更。',
  /** Same Revision Selected title in the Review Changes pane */
  'changes.same-revision-selected-title': '選擇了相同的修訂版',
  /** Title for the Review Changes pane */
  'changes.title': '回顧改動',
  /** Shown above raw JSON diff for document fields that are not defined in the schema */
  'changes.unknown-schema-field.description': '此欄位未在結構描述中定義。值以 JSON 格式顯示。',
  /**The title that will be shown in the badge inside the events when the item is a draft */
  'changes.versions.draft': '草稿',

  /** --- Common components --- */
  /** Tooltip text for context menu buttons */
  'common.context-menu-button.tooltip': '顯示更多',
  /** Default text for dialog cancel button */
  'common.dialog.cancel-button.text': '取消',
  /** Default text for dialog confirm button */
  'common.dialog.confirm-button.text': '確認',
  /** Default text in shared error text */
  'common.error': '錯誤',
  /** Default text in shared loader text / spinner lockup */
  'common.loading': '讀取中',
  /** The description of the reconnecting toast, explaining why documents can't be edited */
  'common.reconnecting.toast.description': '在連線恢復之前,文件為唯讀。',
  /** The title of the reconnecting toast */
  'common.reconnecting.toast.title': '嘗試連線中…',

  /** Tooltip when a variant has more than one condition that is not in the configured list. */
  'conditions.mismatch.multiple': '此變體使用了已不再設定的條件。請編輯變體以修正。',
  /** Tooltip when a stored condition key is not in the configured list. */
  'conditions.mismatch.unknown-key': '條件「{{key}}」不在已設定的清單中。請編輯變體以修正。',
  /** Tooltip when a stored condition value is not in the configured list for that key. */
  'conditions.mismatch.unknown-value': '值「{{value}}」對「{{key}}」無效。請編輯變體以修正。',

  /** --- Configuration issues --- */
  /** Default label text on configuration issues button */
  'configuration-issues.button.label': '配置問題',
  /** Tooltip displayed on configuration issues button */
  'configuration-issues.button.tooltip': '發現配置問題',

  /** The name of Content Agent, the product. */
  'content-agent': 'Content Agent',

  /** --- Content Variants open beta feedback --- */
  /** The label and tooltip for the icons that open the Content Variants feedback dialog */
  'content-variants.feedback.action': '向 Sanity 傳送意見回饋',
  /** The question in the Content Variants feedback dialog that asks how easy the feature is to use */
  'content-variants.feedback.sentiment-label': '建立和管理文件版本與變體的難易程度如何?',
  /** The title of the Content Variants feedback dialog */
  'content-variants.feedback.title': '與 Sanity 分享關於版本與變體的意見回饋',

  /** The fallback title for an ordering menu item if no localized titles are provided. */
  'default-menu-item.fallback-title': '按 {{title}} 排序',

  /** Title for the default ordering/SortOrder if no orderings are provided and the caption field is found */
  'default-orderings.caption': '按標題排序',
  /** Title for the default ordering/SortOrder if no orderings are provided and the description field is found */
  'default-orderings.description': '按描述排序',
  /** Title for the default ordering/SortOrder if no orderings are provided and the header field is found */
  'default-orderings.header': '按標頭排序',
  /** Title for the default ordering/SortOrder if no orderings are provided and the heading field is found */
  'default-orderings.heading': '按標題排序',
  /** Title for the default ordering/SortOrder if no orderings are provided and the label field is found */
  'default-orderings.label': '按標籤排序',
  /** Title for the default ordering/SortOrder if no orderings are provided and the name field is found */
  'default-orderings.name': '按名稱排序',
  /** Title for the default ordering/SortOrder if no orderings are provided and the title field is found */
  'default-orderings.title': '按標題排序',

  /** Toast shown when the command that registers a self-hosted studio is copied */
  'deploy-studio-command.copied': '已複製指令',
  /** Button that copies the command that registers a self-hosted studio */
  'deploy-studio-command.copy': '複製指令',
  /** Toast shown when the command that registers a self-hosted studio fails to copy */
  'deploy-studio-command.copy-failed': '無法複製指令',
  /** Description of the toast shown when the command that registers a self-hosted studio fails to copy */
  'deploy-studio-command.copy-failed.description': '請選取指令並自行複製。',

  /** Menu item that opens Studio diagnostics */
  'diagnostics.menu-item': '診斷',

  /** Label for action that closes divergence inspector */
  'divergence.action.close.label': '關閉',
  /** Label for action that marks divergence as resolved */
  'divergence.action.markResolved.label': '忽略',
  /** Label for action that moves inspector to the next divergence in the document */
  'divergence.action.next.label': '下一個',
  /** Label for action that moves inspector to the previous divergence in the document */
  'divergence.action.previous.label': '上一個',
  /** Label for action that replaces the node's value in the current version with its latest value in the upstream version */
  'divergence.action.takeFromUpstream.label': '從基礎複製',
  /** Verb to describe the node's value changed */
  'divergence.effect.changed': '已變更',
  /** Summary of the change that occurred */
  'divergence.effect.summary': '{{title}} 在 {{versionName}} 版本中{{effect}}',
  /** Description of the position of the current divergence being inspected, compared to the total count of divergences */
  'divergence.pagination': undefined, // '{{position}} of {{count}}'
  /** Label for divergences in multiple nodes */
  /** Label for divergence in a single node */
  'divergence.unresolved-divergence_other': '{{versionName}} 版本中有 {{count}} 個未解決的變更',

  /** --- Document inventory --- */
  /** The label for the button that opens the document group inventory */
  'document-group-inventory.action.manage-versions': '管理版本',
  /**
   * The label used in the feedback dialog asking how easy the document group inventory is to use
   * @deprecated no longer in use
   */
  'document-group-inventory.feedback.sentiment-label': '新版本庫存的使用難易度如何？',
  /** The question in the version inventory's feedback dialog in a studio without Content Variants */
  'document-group-inventory.feedback.versions-sentiment-label': '建立和管理文件版本的難易程度如何?',
  /** The title of the version inventory's feedback dialog in a studio without Content Variants */
  'document-group-inventory.feedback.versions-title': '與 Sanity 分享關於版本的意見回饋',
  /** The label for the input that filters the variants in the document group inventory */
  'document-group-inventory.filter-string.label': '篩選 {{subject}}',
  /** The title of the document group inventory panel, in its header */
  'document-group-inventory.panel-title': '文件清單',
  /** The document inventory title (singular) */
  'document-group-inventory.title': undefined, // '{{count}} {{subject}}'
  /** The document inventory title (plural) */
  'document-group-inventory.title_other': '{{count}} {{subject}}',
  /** The label text that indicates an item in the document group inventory is currently being viewed */
  'document-group-inventory.viewing-item-label': '檢視中',

  /** --- Document group --- */
  /** The label given to a document group's base variant */
  'document-group.base-variant': '所有使用者（預設）',
  /** The button in the inventory's action bar that clears the selection */
  'document-group.clear-selection': '清除',
  /** The text of the actions that open the variant creation form and confirm the creation */
  'document-group.create-variant': '建立版本',
  /**
   * Describes the variant creation form's picker for the version the new variant starts from
   * @deprecated no longer in use
   */
  'document-group.create-variant.base-description': '起始來源',
  /**
   * The label of the variant creation form's picker for the version the new variant starts from
   * @deprecated no longer in use
   */
  'document-group.create-variant.base-label': '文件',
  /** An option of the variant creation form's picker for the version to start from, while Content Variants is switched on: the version's variant and the draft, release or published bundle it is in */
  'document-group.create-variant.base-option': '{{variantName}} · {{bundleName}}',
  /**
   * The default option of the variant creation form's picker for the version to start from, listed first: the version nearest to the picked variant and target, resolved when the version is created
   * @deprecated no longer in use
   */
  'document-group.create-variant.base-option-nearest': '最接近的版本',
  /** The text of the button that closes the variant creation form without creating anything */
  'document-group.create-variant.cancel-button.text': '取消',
  /**
   * The text of the button that creates the variant picked in the variant creation form
   * @deprecated no longer in use: the form's confirm button reads `document-group.create-variant`
   */
  'document-group.create-variant.confirm': '建立變體',
  /** The header of the variant creation form. `<DocumentTitle/>` is the title of the document the variant is created for */
  'document-group.create-variant.description': '<DocumentTitle/> 的新變體',
  /** Placeholder of the filter input in the variant creation form's pickers */
  'document-group.create-variant.filter-placeholder': '搜尋…',
  /** The tooltip of the info button after the "Start from" title in the variant creation form: what the new version copies */
  'document-group.create-variant.form.base-info': '選擇要複製的版本,然後只修改需要不同的部分',
  /** The accessible name of the info button after the "Start from" title in the variant creation form */
  'document-group.create-variant.form.base-info-label': '關於「起始來源」',
  /** The title of the variant creation form's picker for the version the new variant starts from */
  'document-group.create-variant.form.base-label': '起始來源',
  /** The second line of the Drafts row in the variant creation form's "Add to" picker when the picked variant already has a draft, so Drafts cannot be picked */
  'document-group.create-variant.form.drafts-taken': '已有草稿',
  /** The second line of the Published row in the variant creation form's "Add to" picker (a workspace with drafts off) when the picked variant is already published, so Published cannot be picked */
  'document-group.create-variant.form.published-taken': '已發布',
  /** The hint of the variant creation form's picker for the draft or release, shown while nothing is picked */
  'document-group.create-variant.form.target-hint': '選擇放置位置',
  /** The tooltip of the info button after the "Add to" title in the variant creation form: where the new version goes and when it is published */
  'document-group.create-variant.form.target-info': '此版本要加入的草稿或發布',
  /** The accessible name of the info button after the "Add to" title in the variant creation form */
  'document-group.create-variant.form.target-info-label': '關於「加入至」',
  /** The tooltip of the info button after the "Add to" title in a studio with content releases off */
  'document-group.create-variant.form.target-info-no-releases': '此版本所加入的草稿',
  /** The tooltip of the info button after the "Add to" title in a studio with drafts off, where the new version is published */
  'document-group.create-variant.form.target-info-published': '已發布,或此版本所加入的發布版本',
  /** The tooltip of the info button after the "Add to" title in a studio with drafts and content releases off */
  'document-group.create-variant.form.target-info-published-no-releases':
    '此版本將發布至「已發布」',
  /** The title of the variant creation form's picker for the draft or release to create the variant in */
  'document-group.create-variant.form.target-label': '加入至',
  /** The hint of the variant creation form's picker for the variant definition, shown while nothing is picked */
  'document-group.create-variant.form.variant-hint': '選擇誰可以看到',
  /** The tooltip of the info button after the "Variant" title in the variant creation form: who sees the new version */
  'document-group.create-variant.form.variant-info': '此版本面向的受眾',
  /** The accessible name of the info button after the "Variant" title in the variant creation form */
  'document-group.create-variant.form.variant-info-label': '關於變體',
  /**
   * Describes the variant creation form's picker for the draft or release to create the variant in
   * @deprecated no longer in use
   */
  'document-group.create-variant.target-description': '存放位置',
  /**
   * The label of the variant creation form's picker for the draft or release to create the variant in
   * @deprecated no longer in use
   */
  'document-group.create-variant.target-label': '目標',
  /**
   * Describes the variant creation form's picker for the variant definition to create
   * @deprecated no longer in use
   */
  'document-group.create-variant.variant-description': '誰可以看到此變體',
  /** The label of the variant creation form's picker for the variant definition to create */
  'document-group.create-variant.variant-label': '變體',
  /** The text in the "Cancel" button in the confirm delete dialog that cancels the action */
  'document-group.delete.cancel-button.text': '取消',
  /** Used in `document-group.delete.cdr-summary.title` */
  'document-group.delete.cdr-summary.document-count_other': '{{count}} 份文件',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'document-group.delete.cdr-summary.subtitle_other': 'Datasets：{{datasets}}',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'document-group.delete.cdr-summary.subtitle_unavailable_other': '無法使用的 datasets',
  /** The text that appears in the title `<summary>` that includes the list of CDRs (plural) */
  /** The text that appears in the title `<summary>` that includes the list of CDRs (singular) */
  'document-group.delete.cdr-summary.title_other':
    '{{documentCount}} 位於 {{count}} 個 datasets 中',
  /** Appears when hovering over the copy button to copy */
  'document-group.delete.cdr-table.copy-id-button.tooltip': '複製 ID 至剪貼簿',
  /** The header for the dataset column in the list of cross-dataset references found */
  'document-group.delete.cdr-table.dataset.label': 'Dataset',
  /** The header for the document ID column in the list of cross-dataset references found */
  'document-group.delete.cdr-table.document-id.label': '文件 ID',
  /** The toast title when the copy button has been clicked but copying failed */
  'document-group.delete.cdr-table.id-copied-toast.title-failed': '複製文件 ID 失敗',
  /** The header for the project ID column in the list of cross-dataset references found */
  'document-group.delete.cdr-table.project-id.label': '專案 ID',
  /** The label given to the delete action */
  'document-group.delete.confirm-button.text': '刪除',
  /** The message shown after deletion fails */
  'document-group.delete.error.message': '嘗試刪除此文件時發生錯誤。這通常表示有其他文件參照了它。',
  /** Shown if there are references to other documents but the user does not have the permission to see the relevant document IDs */
  'document-group.delete.other-reference-count.title_other': '另有 {{count}} 個參照未顯示',
  /** Text in the tooltip of this component if hovering over the info icon */
  'document-group.delete.other-reference-count.tooltip':
    '由於相關 datasets 缺少存取權杖，我們無法顯示這些參照的中繼資料。',
  /** Appears when unable to render a document preview in the referring document list */
  'document-group.delete.preview-item.preview-unavailable.subtitle': 'ID：{{documentId}}',
  /** Appears when unable to render a document preview in the referring document list */
  'document-group.delete.preview-item.preview-unavailable.title': '預覽無法使用',
  /** Tells the user the count of how many other referring documents there are before listing them. (plural) */
  /** Tells the user the count of how many other referring documents there are before listing them. (singular) */
  'document-group.delete.referring-document-count.text_other':
    '{{count}} 份文件參照了「<DocumentTitle/>」',
  /** Describes the list of documents that refer to the one trying to be deleted (delete) */
  'document-group.delete.referring-documents-descriptor.text':
    '您可能無法刪除「<DocumentTitle/>」，因為以下文件參照了它：',
  /** Header of the delete dialog. `count` controls pluralization; `subject` is a translated noun (see `document-group.subject.*`) (plural) */
  /** Header of the delete dialog. `count` controls pluralization; `subject` is a translated noun (see `document-group.subject.*`) (singular) */
  'document-group.delete.title_other': '刪除 {{count}} 個{{subject}}',
  /** The label for the action that clears every selected variant in the document group inventory */
  'document-group.deselect-all': '取消全選',
  /** An audience row in the versions flyout, detail: when the audience was last edited, for one that was never published ("edited 2 hr ago") */
  'document-group.flyout.audience.detail.edited': '編輯於 {{date}}',
  /** An audience row in the versions flyout, detail: the unscheduled release the audience is waiting in, for one that was never published */
  'document-group.flyout.audience.detail.in-release': '在 {{releaseTitle}} 中',
  /** An audience row in the versions flyout, detail: how many other releases the audience is in (plural) */
  /** An audience row in the versions flyout, detail: how many other releases the audience is in (singular) */
  'document-group.flyout.audience.detail.more-releases_other': '+{{count}} 個發布版本',
  /** An audience row in the versions flyout, detail: the release the audience is waiting in has no publish time */
  'document-group.flyout.audience.detail.no-date-set': '未設定日期',
  /** An audience row in the versions flyout, detail: the audience also has a draft, which does not go out with the scheduled release */
  'document-group.flyout.audience.detail.unpublished-edits': '未發布的編輯',
  /** An audience row in the versions flyout, lead: the audience was never published and goes live for the first time when a scheduled release publishes. `date` is the release's publish time */
  'document-group.flyout.audience.lead.first-publish-scheduled': '已排定首次發布時間:{{date}}',
  /** An audience row in the versions flyout, lead: nothing is live for this audience yet */
  'document-group.flyout.audience.lead.not-published-yet': '尚未發布',
  /** An audience row in the versions flyout, lead: published, nothing pending. `date` is a relative time ("3 wk ago") */
  'document-group.flyout.audience.lead.published': '發布於 {{date}}',
  /** An audience row in the versions flyout, lead: a draft that is not published yet */
  'document-group.flyout.audience.lead.unpublished-edits': '未發布的編輯',
  /** An audience row in the versions flyout, lead: what is published changes when a scheduled release publishes. `date` is the release's publish time */
  'document-group.flyout.audience.lead.update-scheduled': '已排定更新時間:{{date}}',
  /** An audience row in the versions flyout, lead: a published audience has an update in a release with no publish time */
  'document-group.flyout.audience.lead.update-waiting': '更新正在 {{releaseTitle}} 中等待',
  /** An audience row in the versions flyout, lead: a scheduled release with this audience in it has gone out. `date` is a relative time ("2 hr ago") */
  'document-group.flyout.audience.lead.updated': '{{date}}更新',
  /** Tooltip and accessible name of the avatars on a row of the versions flyout: one person is editing that audience */
  'document-group.flyout.avatars.one': '{{displayName}} 正在編輯',
  /** Tooltip and accessible name of the avatars on a row of the versions flyout: more than one person is editing that audience. `count` is the number of other people (plural) */
  /** Tooltip and accessible name of the avatars on a row of the versions flyout: more than one person is editing that audience. `count` is the number of other people (singular) */
  'document-group.flyout.avatars.other_other': '{{displayName}} 和其他 {{count}} 人正在編輯',
  /** The count at the end of the versions flyout's last row, when the flyout lists only its first audiences: how many it does not show */
  'document-group.flyout.footer.hidden-count': undefined, // '+{{count}}'
  /** The accessible name of that count (plural) */
  /** The accessible name of that count (singular) */
  'document-group.flyout.footer.hidden-count.aria-label_other': '還有 {{count}} 個',
  /** The last row of the versions flyout on a document list row, when the inventory has more than the flyout shows: opens the document group inventory */
  'document-group.flyout.manage-all-versions': '管理所有版本',
  /** Accessible name of the versions flyout on a document list row */
  'document-group.flyout.title': '版本',
  /** Accessible summary of a search result's or reference preview's status marks, while the document group inventory is enabled (several versions) */
  /** Accessible summary of a search result's or reference preview's status marks, while the document group inventory is enabled (one version) */
  'document-group.marks.label_other': '{{count}} 個版本',
  /** The action in the header of a scheduled release's set in the inventory: opens a dialog that unschedules the release */
  'document-group.release.unschedule.action': '取消排程',
  /** The confirm button of that dialog */
  'document-group.release.unschedule.confirm': '取消排程發佈',
  /** The text of that dialog: unscheduling acts on every document in the release */
  'document-group.release.unschedule.description':
    '此發佈中的所有文件都將取消排程，而不僅是這一份。您可以稍後從「發佈」中重新排程。',
  /** The toast when unscheduling a release from the inventory fails. `title` is the release's title */
  'document-group.release.unschedule.error': '無法取消排程 {{title}}',
  /** The title of the dialog that unschedules a release from the inventory. `title` is the release's title */
  'document-group.release.unschedule.title': '要取消排程 {{title}} 嗎？',
  /** The tooltip of that action */
  'document-group.release.unschedule.tooltip': '取消發佈排程，以便修改其版本',
  /** The action in the header of a scheduled draft's set in the inventory: opens a dialog that pauses its schedule, as Studio calls unscheduling a scheduled draft */
  'document-group.scheduled-draft.pause.action': '暫停',
  /** The confirm button of that dialog */
  'document-group.scheduled-draft.pause.confirm': '暫停排程',
  /** The text of that dialog: only this document is affected, and the publish date is kept */
  'document-group.scheduled-draft.pause.description':
    '此文件將取消排程，但會保留其發佈日期，您可以稍後從「已排程草稿」中重新排程。',
  /** The toast when pausing a scheduled draft from the inventory fails */
  'document-group.scheduled-draft.pause.error': '無法暫停排程發佈',
  /** The title of the dialog that pauses a scheduled draft from the inventory */
  'document-group.scheduled-draft.pause.title': '要暫停排程發佈嗎？',
  /** The tooltip of that action */
  'document-group.scheduled-draft.pause.tooltip': '暫停排程，以便修改此文件',
  /** The action in the header of a paused scheduled draft's set in the inventory: opens the schedule dialog to schedule it again */
  'document-group.scheduled-draft.schedule.action': '排程',
  /** The toast when scheduling a paused scheduled draft from the inventory fails */
  'document-group.scheduled-draft.schedule.error': '無法排程發佈',
  /** The tooltip of that action */
  'document-group.scheduled-draft.schedule.tooltip': '重新排程發佈此文件',
  /** The tooltip of that action while the version has validation errors, which keep it from being scheduled */
  'document-group.scheduled-draft.schedule.validation-errors':
    '請先修正此版本中的驗證錯誤，再進行排程',
  /** The number of variants currently selected in the document group inventory */
  /** Accessible name of a group checkbox in the document group inventory, which selects every version in the group */
  'document-group.select-group': '選取 {{name}} 中的全部項目',
  /** Accessible name of a version's checkbox in the document group inventory */
  'document-group.select-version': '選取 {{name}}',
  /** Why a version in a scheduled draft (a release of one document) cannot be selected for deletion in the document group inventory */
  'document-group.select.blocked.scheduled-draft': '已排程發佈 · 請暫停排程以變更此版本',
  /** The tooltip on the lock of a set header whose scheduled draft is scheduled, so none of its versions can be selected */
  'document-group.select.blocked.scheduled-draft-group': '已排程發佈 · 請暫停排程以變更這些版本',
  /** Why a version in a scheduled release cannot be selected for deletion in the document group inventory */
  'document-group.select.blocked.scheduled-release': '已排程 · 請取消 release 的排程以變更此版本',
  /** The tooltip on the lock of a set header whose release is scheduled, so none of its versions can be selected */
  'document-group.select.blocked.scheduled-release-group':
    '已排程 · 請取消 release 的排程以變更這些版本',
  /**
   * The second line of a set header in the document group inventory when none of its versions can be selected because its release is scheduled. Short, so it fits the narrow panel; the checkbox's tooltip has the full reason
   * @deprecated no longer in use
   */
  'document-group.select.blocked.scheduled-release-note': '已排程,因此無法變更',
  /** The number of variants currently selected in the document group inventory */
  'document-group.selected-count': undefined, // '{{count}} selected'
  /** Last line of the document versions popover, counting the versions it does not list (plural) */
  /** Last line of the document versions popover, counting the versions it does not list (singular) */
  'document-group.status.more_other': '以及另外 {{count}} 個版本',
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (plural) */
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (singular) */
  'document-group.subject.variant_other': '變體',
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (plural) */
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (singular) */
  'document-group.subject.version_other': '版本',
  /** A version that was never published: its status line, with `status` the usual edited text, followed by a note */
  'document-group.version.not-published-yet': '{{status}} · 尚未發佈',
  /**
   * The second line of the inventory's ghost row: in Drafts, the open audience has no draft yet, and
   * the first edit in the form creates it
   */
  'document-group.version.pending-draft': '尚未建立',
  /** The tooltip on the inventory's ghost row, which says how its draft gets created */
  'document-group.version.pending-draft.tooltip': '編輯表單以建立此草稿',
  /** Accessible name of the avatars on a version row in the document group inventory, naming the people who have that version open (plural) */
  /** Accessible name of the avatars on a version row in the document group inventory, naming the people who have that version open (singular) */
  'document-group.version.presence_other': '{{names}} 正開啟此版本',
  /** The label text that indicates a version in the document group is served for the selected perspective and variant */
  'document-group.version.served': '已提供',
  /** The label text that indicates a base version in the document group is served because the selected variant has no version */
  'document-group.version.served-instead': '改為提供',
  /** The tooltip for the badges that indicate which version in the document group is served for the selected perspective and variant */
  'document-group.version.served.tooltip': '符合所選 perspective 的訪客將會看到此版本。',

  /** Label to show in the document footer indicating the creation date of the document */
  'document-status.created': '創建於 {{date}}',
  /** Label to show in the document status indicating the date of the status */
  'document-status.date': '{{date}}',
  /** Label to show in the document footer indicating the last edited date of the document */
  'document-status.edited': '編輯於 {{date}}',
  /** Label to show in the document footer status line when a document was last published */
  'document-status.last-published': '最後發布',
  /** Label to show in the document footer indicating the document is not published*/
  'document-status.not-published': '未發布',
  /** Label to show in the document footer indicating the published date of the document */
  'document-status.published': '發布於 {{date}}',
  /** Label to show in document versions status for a published (non-live-edit) document */
  'document-status.published-at': '已於 {{date}} 發布',
  /** Label to show in the document footer indicating the revision from date of the document */
  'document-status.revision-from': '修訂自 <em>{{date}}</em>',
  /** Label to show in the document footer indicating that the revision was not found */
  'document-status.revision-not-found': '未找到修訂版',
  /** Accessible label of the outline diamond on a document list row: the document has no version for the selected variant, so its status marks describe the Default version. `variant` is the variant's title */
  'document-status.variant-mark.no-version': '沒有 {{variant}} 版本,顯示預設版本',
  /** Accessible label of the filled diamond on a document list row: the status marks describe the document's version for the selected variant. `variant` is the variant's title */
  'document-status.variant-mark.version': '{{variant}} 版本',

  /** Toast description shown when saving changes is taking longer than expected */
  'document-store.slow-commit.description': '您的變更仍在儲存中。',
  /** Toast title shown when saving changes is taking longer than expected */
  'document-store.slow-commit.title': '儲存時間比預期更長',

  /**
   * Toast description shown when a document's initial value could not be
   * resolved. Includes the underlying error message.
   */
  'document.initial-value.error.description': '文件以空值開啟。{{errorMessage}}',
  /** Toast title shown when a document's initial value could not be resolved */
  'document.initial-value.error.title': '無法解析初始值',
  /** Label to indicate that a document type was not found */
  'document.type.not-found': '未找到文件類型"{{type}}"',

  /** Error message shown when an action cannot be performed */
  'errors.unable-to-perform-action': '無法執行此操作',

  /** The value of the <code>_key</code> property must be a unique string. */
  'form.error.duplicate-keys-alert.details.additional-description':
    'The value of the <code>_key</code> property must be a unique string.',
  /** This usually happens when items are created using an API client, and the <code>_key</code> property of each elements has been generated non-uniquely. */
  'form.error.duplicate-keys-alert.details.description':
    'This usually happens when items are created using an API client, and the <code>_key</code> property of each elements has been generated non-uniquely.',
  /** Developer info */
  'form.error.duplicate-keys-alert.details.title': '開發者資訊',
  /** Generate unique keys */
  'form.error.duplicate-keys-alert.generate-button.text': '生成唯一鍵值',
  /** Several items in this list share the same identifier (key). Every item must have an unique identifier. */
  'form.error.duplicate-keys-alert.summary':
    '這個列表中的幾個項目共享相同的標識符（鍵）。每個項目必須有一個唯一的標識符。',
  /** Non-unique keys */
  'form.error.duplicate-keys-alert.title': '鍵值不唯一',
  /** Error text shown when a field with a given name cannot be found in the schema or is conditionally hidden but explicitly told to render  */
  'form.error.field-not-found':
    '字段 "{{fieldName}}" 在成員中未找到 – 請確認它已在架構中定義並且沒有被條件隱藏。',
  /** Add missing keys */
  'form.error.missing-keys-alert.add-button.text': '新增缺失的鍵值',
  /** The value of the <code>_key</code> property must be a unique string. */
  'form.error.missing-keys-alert.details.additional-description':
    'The value of the <code>_key</code> property must be a unique string.',
  /** This usually happens when items are created using an API client, and the <code>_key</code> property has not been included. */
  'form.error.missing-keys-alert.details.description':
    'This usually happens when items are created using an API client, and the <code>_key</code> property has not been included.',
  /** Developer info */
  'form.error.missing-keys-alert.details.title': '開發者資訊',
  /** Some items in the list are missing their keys. This must be fixed in order to edit the list. */
  'form.error.missing-keys-alert.summary':
    '列表中的一些項目缺少鍵值。必須修正這個問題才能編輯列表。',
  /** Missing keys */
  'form.error.missing-keys-alert.title': '缺少鍵值',
  /** This usually happens when items are created using an API client, or when a custom input component has added invalid data to the list. */
  'form.error.mixed-array-alert.details.description':
    'This usually happens when items are created using an API client, or when a custom input component has added invalid data to the list.',
  /** Developer info */
  'form.error.mixed-array-alert.details.title': '開發者資訊',
  /**  Remove non-object values */
  'form.error.mixed-array-alert.remove-button.text': '移除非物件值',
  /** Some items in this list are not objects. This must be fixed in order to edit the list. */
  'form.error.mixed-array-alert.summary':
    '這個列表中的一些項目不是物件。必須修正這個問題才能編輯列表。',
  /** Invalid list values */
  'form.error.mixed-array-alert.title': '無效的列表值',
  /** Error text shown when form is unable to find an array item at a given indexed path */
  'form.error.no-array-item-at-index':
    '在路徑 <code>{{path}}</code> 上未找到索引 <code>{{index}}</code> 的陣列項目',
  /** Error text shown when form is unable to find an array item at a given keyed path */
  'form.error.no-array-item-at-key':
    '在路徑 <code>{{path}}</code> 上未找到 `_key` <code>"{{key}}"</code> 的陣列項目',
  /** The title above the error call stack output related to the crash */
  'form.error.unhandled-runtime-error.call-stack.title': '呼叫堆疊：',
  /** The title above the error component stack provided by React's underlying ErrorBoundary component */
  'form.error.unhandled-runtime-error.component-stack.title': '組件堆疊：',
  /** The error message for the unhandled error that crashed the Input component during render */
  'form.error.unhandled-runtime-error.error-message': '錯誤：{{message}}',
  /** The title for the error card rendered inside a field in place of a crashing input */
  'form.error.unhandled-runtime-error.title': '未處理的運行時錯誤',
  /** Tooltip / accessible label for the field actions overflow menu button */
  'form.field.actions-menu.title': '欄位操作',
  /** Form field deprecated label */
  'form.field.deprecated-label': '已棄用',
  /** Fallback title shown above field if it has no defined title */
  'form.field.untitled-field-label': '無標題',
  /** Accessibility label for the icon that indicates the field has a validation error */
  'form.validation.has-error-aria-label': '有錯誤',
  /** Accessibility label for the icon that indicates the field has validation information */
  'form.validation.has-info-aria-label': '有資訊',
  /** Accessibility label for the icon that indicates the field has a validation warning */
  'form.validation.has-warning-aria-label': '有警告',
  /** Text shown when summarizing validation information, when the field has one or more errors */
  'form.validation.summary.errors-count_other': '{{count}} 個錯誤',
  /** Text shown when summarizing validation information, when the field has one or more warnings */
  'form.validation.summary.warnings-count_other': '{{count}} 個警告',

  /** Tooltip for free trial navbar button indicating remaining days */
  'free-trial.tooltip.days-count_other': '{{count}} 天試用期剩餘',
  /** Tooltip for free trial navbar button, once trial has ended */
  'free-trial.tooltip.trial-finished': '升級您的項目',

  /**
   * Label for "contact sales" call to action
   * These are titles for fallback links in the event the help & resources endpoint isn't able to be fetched
   */
  'help-resources.action.contact-sales': '聯繫銷售',
  /**
   * Label for "help and support" call to action
   * These are titles for fallback links in the event the help & resources endpoint isn't able to be fetched
   */
  'help-resources.action.help-and-support': '幫助與支持',
  /**
   * Label for "join our community" call to action
   * These are titles for fallback links in the event the help & resources endpoint isn't able to be fetched
   */
  'help-resources.action.join-our-community': '加入我們的社群',
  /** Information for what the latest sanity version is */
  'help-resources.latest-sanity-version': '最新版本是 {{latestVersion}}',
  /** Text for link to register a studio */
  'help-resources.register-studio': '註冊工作室',
  /** Explains the command in the dialog that "Register studio" opens */
  'help-resources.register-studio-dialog.description':
    '請在 studio 的專案資料夾中執行此指令。它會將 studio 註冊到您的專案、加入 Dashboard,並部署其 schema。',
  /** Link to the docs from the dialog that "Register studio" opens */
  'help-resources.register-studio-dialog.learn-more': '瞭解如何註冊 studio',
  /** Title of the dialog that "Register studio" opens */
  'help-resources.register-studio-dialog.title': '註冊此 studio',
  /** Name of the sanity studio */
  'help-resources.studio': 'Sanity Studio',
  /** Menu item for registered studios (i.e. copies app id) */
  'help-resources.studio-app-id': '應用程式 ID',
  /** Menu item for reloading Studio to update */
  'help-resources.studio-auto-update-now': '重新載入以更新至 v{{newVersion}}',
  /** Information for what studio version the current studio is running */
  'help-resources.studio-version': 'Sanity Studio 版本 {{studioVersion}}',
  /** Subtitle for the studio version menu item when the running or pinned version is deprecated */
  'help-resources.studio-version-deprecated': 'v{{version}} 已棄用',
  /** Title for help and resources menus */
  'help-resources.title': '幫助與資源',
  /** Label for studio's which are up to date */
  'help-resources.up-to-date': '已是最新',
  /** Version text */
  'help-resources.version': 'v{{version}}',

  /** Accessibility label for the close button of the incoming references inspector */
  'incoming-references.close-button-aria-label': '關閉傳入參照',
  /**Incoming references inspector title */
  'incoming-references.title': '傳入的參考',

  /** Text for button to cancel an ongoing upload */
  'input.files.common.cancel-upload': '取消上傳',
  /** Text for menuitem upload button default asset source */
  'input.files.common.upload-placeholder.file-input-button.default-source.badge': '預設',
  /** Text for file input button in upload placeholder */
  'input.files.common.upload-placeholder.file-input-button.text': '上傳',
  /** Uploading <FileName/> */
  'input.files.common.upload-progress': '正在上傳 <FileName/>',
  /** The referenced document cannot be opened, because the URL failed to be resolved */
  'input.reference.document-cannot-be-opened.failed-to-resolve-url':
    '無法打開此文件（無法解析 URL 到 Studio）',

  /** Label for adding item after a specific array item */
  'inputs.array.action.add-after': '在之後新增項目',
  /** Label for adding item before a specific array item */
  'inputs.array.action.add-before': '在之前新增項目',
  /** Label for adding array item action when the schema allows for only one schema type */
  'inputs.array.action.add-item': '新增項目',
  /**
   * Label for adding one array item action when the schema allows for multiple schema types,
   * eg. will prompt the user to select a type once triggered
   */
  'inputs.array.action.add-item-select-type': '新增項目...',
  /** Label for copying an array item  */
  'inputs.array.action.copy': '複製',
  /** Array drag handle button tooltip */
  'inputs.array.action.drag.tooltip': '拖動以重新排序',
  /** Label for duplicating an array item  */
  'inputs.array.action.duplicate': '複製',
  /** Label for editing the item of a specific type, eg "Edit Person" */
  'inputs.array.action.edit': '編輯 {{itemTypeTitle}}',
  /** Tooltip text explaining why adding items is disabled when array max is reached */
  'inputs.array.action.max-reached': '已達到項目上限',
  /** Label for removing an array item action  */
  'inputs.array.action.remove': '移除',
  /** Label for removing action when an array item has an error  */
  'inputs.array.action.remove-invalid-item': '移除',
  /** Label for expanding a collapsed array to show every item */
  'inputs.array.action.show-all-items_other': '顯示全部 {{count}} 個項目',
  /** Label for collapsing an expanded array back to a limited number of items */
  'inputs.array.action.show-fewer-items': '顯示較少項目',
  /** Label for viewing the item of a specific type, eg "View Person" */
  'inputs.array.action.view': '查看{{itemTypeTitle}}',
  /** Error description for the array item tooltip that explains that the current item can still be moved or deleted but not edited since the schema definition is not found */
  'inputs.array.error.can-delete-but-no-edit-description':
    '您仍然可以移動或刪除此項目，但由於找不到其類型的架構定義，因此無法編輯。',
  /** Error description for toast when array could not resolve the initial value */
  'inputs.array.error.cannot-resolve-initial-value-description':
    '無法解析類型的初始值:{{schemaTypeTitle}}:{{errorMessage}}。',
  /** Error label for toast when array could not resolve the initial value */
  'inputs.array.error.cannot-resolve-initial-value-title':
    '無法為類型解析初始值：{{schemaTypeTitle}}：{{errorMessage}}。',
  /** Error label for toast when trying to upload multiple array items of a type that cannot be converted to array */
  /** Error label for toast when trying to upload one array item of a type that cannot be converted to array */
  'inputs.array.error.cannot-upload-unable-to-convert_other':
    '以下項目無法上傳，因為沒有已知的從內容類型到陣列項目的轉換：',
  /** Error description for the array item tooltip that explains that the current type item is not valid for the list  */
  'inputs.array.error.current-schema-not-declare-description':
    '當前架構沒有聲明類型<code>{{typeName}}</code>的項目對此列表有效。這可能意味著該類型已被移除為有效項目類型，或者有人將其新增到他們自己的本地架構中，該架構尚未部署。',
  /** Error description to show how the item is being represented in the json format */
  'inputs.array.error.json-representation-description': '此項目的JSON表示形式：',
  /** Error description for the array item tooltip that explains what the error means with more context */
  'inputs.array.error.type-is-incompatible-prompt':
    '類型<code>{{typeName}}</code>的項目對此列表無效',
  /** Error title for when an item type within an array input is incompatible, used in the tooltip */
  'inputs.array.error.type-is-incompatible-title': '為什麼會這樣？',
  /** Error label for unexpected errors in the Array Input */
  'inputs.array.error.unexpected-error': '意外錯誤：{{error}}',
  /** Label for the array insert menu all items filter  */
  'inputs.array.insert-menu.filter.all-items': '全部',
  /** Label for when the array insert menu search shows no items */
  'inputs.array.insert-menu.search.no-results': '未找到項目',
  /** Placeholder for the array insert menu search field */
  'inputs.array.insert-menu.search.placeholder': '搜索',
  /** Tooltip for the array insert menu grid view toggle */
  'inputs.array.insert-menu.toggle-grid-view.tooltip': '切換網格視圖',
  /** Tooltip for the array insert menu list view toggle */
  'inputs.array.insert-menu.toggle-list-view.tooltip': '切換列表視圖',
  /** Label for when the array input doesn't have any items */
  'inputs.array.no-items-label': '沒有項目',
  /** Label for read only array fields */
  'inputs.array.read-only-label': '此欄位為唯讀',
  /** Label for when the array input is resolving the initial value for the item */
  'inputs.array.resolving-initial-value': '正在解析初始值…',
  /** Tooltip content when boolean input is disabled */
  'inputs.boolean.disabled': '已禁用',
  /** Warning label when selected datetime is in the past */
  'inputs.dateTime.past-date-warning': '請選擇一個未來的日期。',
  /** Placeholder value for datetime input */
  'inputs.datetime.placeholder': '例如 {{example}}',
  /** Acessibility label for button to open file options menu */
  'inputs.file.actions-menu.file-options.aria-label': '打開文件選項選單',
  /** Unknown member kind: `{{kind}}` */
  'inputs.file.error.unknown-member-kind': '未知成員類型：{{kind}}',
  /** The value of this field is not a valid file. Resetting this field will let you choose a new file. */
  'inputs.file.invalid-file-warning.description':
    '此欄位的值不是有效的文件。重置此欄位將允許您選擇新文件。',
  /** Reset value */
  'inputs.file.invalid-file-warning.reset-button.text': '重置值',
  /** Invalid file value */
  'inputs.file.invalid-file-warning.title': '文件值無效',
  /** The upload could not be completed at this time. */
  'inputs.file.upload-failed.description': '此時無法完成上傳。',
  /** Upload failed */
  'inputs.file.upload-failed.title': '上傳失敗',
  /** Private access policy badge label */
  'inputs.files.common.access-policy.private.label': '私有資產',
  /** Private access policy badge tooltip */
  'inputs.files.common.access-policy.private.tooltip': 'CDN訪問限於簽名的URL',
  /** Clear field */
  'inputs.files.common.actions-menu.clear-field.label': '清除欄位',
  /** Copy URL */
  'inputs.files.common.actions-menu.copy-url.label': '複製網址',
  /** Download */
  'inputs.files.common.actions-menu.download.label': '下載',
  /** The URL is copied to the clipboard */
  'inputs.files.common.actions-menu.notification.url-copied': '網址已複製到剪貼簿',
  /** Open in source */
  'inputs.files.common.actions-menu.open-in-source.label': '在{{sourceName}}中打開',
  /** Replace */
  'inputs.files.common.actions-menu.replace.label': '替換',
  /** Upload */
  'inputs.files.common.actions-menu.upload.label': '上傳',
  /** Drop to upload */
  'inputs.files.common.drop-message.drop-to-upload': '拖放以上傳',
  /** Drop to upload `{{count}}` files */
  /** Drop to upload `{{count}}` file */
  'inputs.files.common.drop-message.drop-to-upload-multi_other': '拖放以上傳 {{count}} 個檔案',
  /** Can't upload any of these files here */
  /** Can't upload this file here */
  'inputs.files.common.drop-message.drop-to-upload.no-accepted-file-message_other':
    '無法在此上傳任何檔案',
  /** `{{count}}` files can't be uploaded here */
  /** `{{count}}` file can't be uploaded here */
  'inputs.files.common.drop-message.drop-to-upload.rejected-file-message_other':
    '{{count}} 個檔案無法在此上傳',
  /** Cannot upload `{{count}}` files */
  'inputs.files.common.placeholder.cannot-upload-some-files_other': '無法上傳 {{count}} 個檔案',
  /** Drag or paste type here */
  'inputs.files.common.placeholder.drag-or-paste-to-upload_file': '把檔案在這裡拖曳或貼上',
  /** Drag or paste image here */
  'inputs.files.common.placeholder.drag-or-paste-to-upload_image': '把圖片在這裡拖曳或貼上',
  /** Drop to upload file */
  'inputs.files.common.placeholder.drop-to-upload_file': '拖放以上傳檔案',
  /** Drop to upload image */
  'inputs.files.common.placeholder.drop-to-upload_image': '拖放以上傳圖片',
  /** Read only */
  'inputs.files.common.placeholder.read-only': '唯讀',
  /** Select asset source destination for files to upload */
  'inputs.files.common.placeholder.select-asset-source-upload-destination': '將檔案上傳至：',
  /** Can't upload files here */
  'inputs.files.common.placeholder.upload-not-supported': '無法在此上傳檔案',
  /** Clear upload */
  'inputs.files.common.stale-upload-warning.clear': '清除上傳',
  /** An upload has made no progress for at least `{{staleThresholdMinutes}}` minutes and likely got interrupted. You can safely clear the incomplete upload and try uploading again. */
  'inputs.files.common.stale-upload-warning.description':
    '一個上傳已經至少 {{staleThresholdMinutes}} 分鐘沒有進展，很可能已經中斷。您可以安全地清除未完成的上傳並再次嘗試上傳。',
  /** Incomplete upload */
  'inputs.files.common.stale-upload-warning.title': '未完成的上傳',
  /** Select file */
  'inputs.files.select-dialog.title': '為「{{targetTitle}}」選取檔案',
  /** Tooltip text for action to crop image */
  'inputs.image.actions-menu.crop-image-tooltip': '裁切圖片',
  /** Accessibility label for button to open image edit dialog */
  'inputs.image.actions-menu.edit-details.aria-label': '開啟圖片編輯對話框',
  /** Accessibility label for button to open image options menu */
  'inputs.image.actions-menu.options.aria-label': '開啟圖片選項選單',
  /** Cannot upload this file here */
  'inputs.image.drag-overlay.cannot-upload-here': '無法在此上傳此檔案',
  /** Drop image to upload */
  'inputs.image.drag-overlay.drop-to-upload-image': '拖放圖片以上傳',
  /** This field is read only */
  'inputs.image.drag-overlay.this-field-is-read-only': '此欄位為唯讀',
  /** Image could not be loaded due to possible access restrictions */
  'inputs.image.error.possible-access-restriction': '無法載入圖片。這可能是由於存取限制。',
  /** Unknown member kind: `{{kind}}` */
  'inputs.image.error.unknown-member-kind': '未知的成員類型：{{kind}}',
  /** Edit hotspot and crop */
  'inputs.image.hotspot-dialog.title': '編輯熱點和裁切',
  /** The value of this field is not a valid image. Resetting this field will let you choose a new image. */
  'inputs.image.invalid-image-warning.description':
    '此欄位的值不是有效的圖片。重置此欄位將讓您選擇新圖片。',
  /** Reset value */
  'inputs.image.invalid-image-warning.reset-button.text': '重置值',
  /** Invalid image value */
  'inputs.image.invalid-image-warning.title': '無效的圖片值',
  /** Preview of uploaded image */
  'inputs.image.preview-uploaded-image': '上傳圖片的預覽',
  /** Select image */
  'inputs.image.select-dialog.title': '為「{{targetTitle}}」選取圖片',
  /** The upload could not be completed at this time. */
  'inputs.image.upload-error.description': '目前無法完成上傳。',
  /** Upload failed */
  'inputs.image.upload-error.title': '上傳失敗',
  /** Adjust the rectangle to crop image. Adjust the circle to specify the area that should always be visible. */
  'inputs.imagetool.description': '以調整矩形進行圖片裁切；以調整圓圈指定一定可見的區域。',
  /** Error: `{{errorMessage}}` */
  'inputs.imagetool.load-error': '錯誤：{{errorMessage}}',
  /** Hotspot & Crop */
  'inputs.imagetool.title': '熱點 & 裁切',
  /** Warnings displayed to developers when using the crop/hotspot tool on vector images, notifying them that crops/hotspot are not respected when serving the image in vector format. For the crop/hotspot to apply, images must be served in a raster format such as JPG or PNG, by appending eg `fm=jpg` to the image url, or calling `format('jpg')` if using `@sanity/image-url` */
  'inputs.imagetool.vector-warning.developer-info':
    "資產管線不支援向量格式的熱點和裁切。若要啟用熱點和裁切，請將此圖片輸出為任一支援的點陣圖格式，例如在 <ImageUrlDocumentationLink>圖片 URL</ImageUrlDocumentationLink> 中加入 <code>fm=jpg</code>，或透過 <ImageUrlPackageDocumentationLink>@sanity/image-url</ImageUrlPackageDocumentationLink> 呼叫 <code>.format('png')</code>。",
  /** See developer info */
  'inputs.imagetool.vector-warning.expand-developer-info': '查看開發者資訊',
  /** Gotcha: Serving vector images with hotspot and crop from the Sanity Image API */
  'inputs.imagetool.vector-warning.title': '警告：熱點和裁切在顯示此圖片時可能不會生效。',
  /** Convert to `{{targetType}}` */
  'inputs.invalid-value.convert-button.text': '轉換為<code>{{targetType}}</code>',
  /** The current value (<code>`{{actualType}}`</code>) */
  'inputs.invalid-value.current-type': '當前值（<code>{{actualType}}</code>）',
  /** The property value is stored as a value type that does not match the expected type. */
  'inputs.invalid-value.description': '屬性值以不符合預期類型的值類型存儲。',
  /** The value of this property must be of type <code>`{{validType}}`</code> according to the schema. */
  'inputs.invalid-value.details.description':
    '根據架構，此屬性的值必須是<code>{{validType}}</code>類型。',
  /** Only the following types are valid here according to schema: */
  'inputs.invalid-value.details.multi-type-description': '根據架構，這裡只有以下類型是有效的：',
  /** Mismatching value types typically occur when the schema has recently been changed. */
  'inputs.invalid-value.details.possible-reason':
    '當架構最近發生變化時，通常會出現不相符的值類型。',
  /** Developer info */
  'inputs.invalid-value.details.title': '開發者資訊',
  /** -- Invalid Value Input -- */
  /** Reset value */
  'inputs.invalid-value.reset-button.text': '重置值',
  /** Invalid property value */
  'inputs.invalid-value.title': '無效的屬性值',
  /** Title for the "All fields" field group */
  'inputs.object.field-group-tabs.all-fields-title': '所有欄位',
  /** Aria label for the "Field groups" select control on smaller screens */
  'inputs.object.field-group-tabs.aria-label': '欄位群組',
  /** Text shown in field group select for a group with error validation */
  'inputs.object.field-group-tabs.validation-error': '錯誤',
  /** Text shown in field group select for a group with info validation */
  'inputs.object.field-group-tabs.validation-info': '資訊',
  /** Text shown in field group select for a group with warning validation */
  'inputs.object.field-group-tabs.validation-warning': '警告',
  /** Read-only field description */
  'inputs.object.unknown-fields.read-only.description':
    '根據文件的架構，此欄位為<strong>唯讀</strong>，不能被取消設置。如果您希望在Studio中能夠取消設置此欄位，請確保您從架構中的封閉類型中移除<code>readOnly</code>欄位。',
  /** Fallback description shown when the unknown reference preview cannot be loaded */
  'inputs.object.unknown-fields.reference.preview.unavailable':
    '無法為參考 "{{documentId}}" 載入預覽。',
  /** Remove field */
  'inputs.object.unknown-fields.remove-field-button.text': '移除欄位',
  /** Encountered `{{count}}` fields that are not defined in the schema. */
  'inputs.object.unknown-fields.warning.description_other': '遇到{{count}}個未在架構中定義的欄位。',
  /** Detailed description of unknown field warning */
  'inputs.object.unknown-fields.warning.details.description_other':
    '這些欄位未在文件的架構中定義，這可能意味著欄位定義已被移除，或者有人在他們自己的本地項目中新增了這些欄位，並且還沒有部署他們的更改。',
  /** Developer info */
  'inputs.object.unknown-fields.warning.details.title': '開發者資訊',
  /** Unknown field found */
  'inputs.object.unknown-fields.warning.title_other': '發現未知欄位',
  /** Collapse the editor to save screen space  */
  'inputs.portable-text.action.collapse-editor': '摺疊編輯器',
  /** Aria label for action to edit an existing annotation */
  'inputs.portable-text.action.edit-annotation-aria-label': '編輯批註',
  /** Expand the editor to give more editing space */
  'inputs.portable-text.action.expand-editor': '展開編輯器',
  /** Label label for action to insert a block of a given type (`{{typeName}}`) */
  'inputs.portable-text.action.insert-block': '插入{{typeName}}',
  /** Accessibility label for action to insert a block of a given type (`{{typeName}}`) */
  'inputs.portable-text.action.insert-block-aria-label': '插入{{typeName}}（區塊）',
  /** Label for action to insert an inline object of a given type (`{{typeName}}`) */
  'inputs.portable-text.action.insert-inline-object': '插入{{typeName}}',
  /** Accessibility label for action to insert an inline object of a given type (`{{typeName}}`) */
  'inputs.portable-text.action.insert-inline-object-aria-label': '插入{{typeName}}（內聯）',
  /** Aria label for action to remove an annotation */
  'inputs.portable-text.action.remove-annotation-aria-label': '移除批註',
  /** Label for activate on focus with context of click and not focused */
  'inputs.portable-text.activate-on-focus-message_click': '點擊以啟動',
  /** Label for activate on focus with context of click and focused */
  'inputs.portable-text.activate-on-focus-message_click-focused': '點擊或按空格以啟動',
  /** Label for activate on focus with context of tap and not focused */
  'inputs.portable-text.activate-on-focus-message_tap': '輕觸以啟動',
  /** Aria label for the annotation object */
  'inputs.portable-text.annotation-aria-label': '批註物件',
  /** Title for dialog that allows editing an annotation */
  'inputs.portable-text.annotation-editor.title': '編輯{{schemaType}}',
  /** Title of the default "link" annotation */
  'inputs.portable-text.annotation.link': '連結',
  /** Aria label for the block object */
  'inputs.portable-text.block.aria-label': '塊物件',
  /** Label for action to edit a block item, in the case where it is editable */
  'inputs.portable-text.block.edit': '編輯',
  /** Accessibility label for the button that opens the actions menu on blocks */
  'inputs.portable-text.block.open-menu-aria-label': '打開選單',
  /** Label for action to open a reference, in the case of block-level reference types */
  'inputs.portable-text.block.open-reference': '打開參考',
  /** Label for action to remove a block item */
  'inputs.portable-text.block.remove': '移除',
  /** Label for action to view a block item, in the case where it is read-only and thus cannot be edited */
  'inputs.portable-text.block.view': '查看',
  /** Title of the "code" decorator */
  'inputs.portable-text.decorator.code': '代碼',
  /** Title of the "em" (emphasis) decorator */
  'inputs.portable-text.decorator.emphasis': '斜體',
  /** Title of the "strike-through" decorator */
  'inputs.portable-text.decorator.strike-through': '刪除線',
  /** Title of the "strong" decorator */
  'inputs.portable-text.decorator.strong': '加粗',
  /** Title of the "underline" decorator */
  'inputs.portable-text.decorator.underline': '下劃線',
  /** Placeholder text for when the editor is empty */
  'inputs.portable-text.empty-placeholder': '空的',
  /** Aria label for the block object */
  'inputs.portable-text.inline-block.aria-label': '內聯物件',
  /** Label for action to edit an inline object item */
  'inputs.portable-text.inline-object.edit': '編輯物件',
  /** Aria label for icon for action to edit an inline object item */
  'inputs.portable-text.inline-object.edit-aria-label': '編輯物件',
  /** Label for action to remove an inline object item */
  'inputs.portable-text.inline-object.remove': '移除物件',
  /** Aria label for icon for action to remove an inline object item */
  'inputs.portable-text.inline-object.remove-aria-label': '移除物件',
  /** Disclaimer text shown on invalid Portable Text value, when an action is available to unblock the user, but it is not guaranteed to be safe */
  'inputs.portable-text.invalid-value.action-disclaimer':
    '注意：執行上述操作通常是安全的，但如果您有疑問，請聯繫負責配置您工作室的相關人員。',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` has a child with key `{{childKey}}` of type `{{childType}}` which is not allowed by the schema definition */
  'inputs.portable-text.invalid-value.disallowed-child-type.action': '移除該物件',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` has a child with key `{{childKey}}` of type `{{childType}}` which is not allowed by the schema definition */
  'inputs.portable-text.invalid-value.disallowed-child-type.description':
    '鍵為 {{childKey}} 的子項目屬於鍵為 <code>{{key}}</code> 的塊的類型為 <code>{{childType}}</code>，該類型不被模式定義允許。',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` has a type (`{{typeName}}`) that is not an allowed block type for this field */
  'inputs.portable-text.invalid-value.disallowed-type.action': '移除該塊',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` has a type (`{{typeName}}`) that is not an allowed block type for this field */
  'inputs.portable-text.invalid-value.disallowed-type.description':
    '鍵為 <code>{{key}}</code> 的塊的類型為 <code>{{typeName}}</code>，該類型不被模式定義允許。',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` contains no children */
  'inputs.portable-text.invalid-value.empty-children.action': '插入空的文本跨度',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` contains no children */
  'inputs.portable-text.invalid-value.empty-children.description':
    '鍵為 <code>{{key}}</code> 的文本塊沒有文本跨度。',
  /** Label for the button to ignore invalid values in the Portable Text editor */
  'inputs.portable-text.invalid-value.ignore-button.text': '忽略',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` has a `_type` property that is set to `block`, but the block type defined in schema has a different name (`{{expectedTypeName}}`) */
  'inputs.portable-text.invalid-value.incorrect-block-type.action':
    '使用類型 <code>{{expectedTypeName}}</code>',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` has a `_type` property that is set to `block`, but the block type defined in schema has a different name (`{{expectedTypeName}}`) */
  'inputs.portable-text.invalid-value.incorrect-block-type.description':
    '鍵為 <code>{{key}}</code> 的塊有一個無效的類型名稱。根據模式，它應該是 <code>{{expectedTypeName}}</code>。',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` has a span with key `{{childKey}}` that has a missing or invalid `text` property */
  'inputs.portable-text.invalid-value.invalid-span-text.action': '設置空的文本值',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` has a span with key `{{childKey}}` that has a missing or invalid `text` property */
  'inputs.portable-text.invalid-value.invalid-span-text.description':
    '鍵為 {{childKey}} 的跨度屬於鍵為 <code>{{key}}</code> 的塊，具有缺失或無效的 <code>text</code> 屬性。',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` is missing a `_type` property, but seems to be a block of type `{{expectedTypeName}}` */
  'inputs.portable-text.invalid-value.missing-block-type.action':
    '使用類型 <code>{{expectedTypeName}}</code>',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` is missing a `_type` property, but seems to be a block of type `{{expectedTypeName}}` */
  'inputs.portable-text.invalid-value.missing-block-type.description':
    '鍵為 <code>{{key}}</code> 的塊缺少類型名稱。根據模式，它應該是 <code>{{expectedTypeName}}</code>。',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` has a child at `{{index}}` which is missing `_key` property */
  'inputs.portable-text.invalid-value.missing-child-key.action': '分配隨機鍵',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` has a child at `{{index}}` which is missing `_key` property */
  'inputs.portable-text.invalid-value.missing-child-key.description':
    '鍵為 <code>{{key}}</code> 的塊在索引 <code>{{index}}</code> 處的子項目缺少 <code>_key</code> 屬性。',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` has a child with key `{{childKey}}` which is missing a `_type` property */
  'inputs.portable-text.invalid-value.missing-child-type.action': '移除該物件',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` has a child with key `{{childKey}}` which is missing a `_type` property */
  'inputs.portable-text.invalid-value.missing-child-type.description':
    '鍵為 {{childKey}} 的子項目屬於鍵為 <code>{{key}}</code> 的塊缺少 <code>_type</code> 屬性。',
  /** Action presented when the Portable Text field value is invalid, when child at `{{index}}` is missing the required `_key` property */
  'inputs.portable-text.invalid-value.missing-key.action': '分配隨機鍵',
  /** Text explaining that the Portable Text field value is invalid, when child at `{{index}}` is missing the required `_key` property */
  'inputs.portable-text.invalid-value.missing-key.description':
    '位於索引<code>{{index}}</code>的區塊缺少必要的<code>_key</code>屬性。',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` has a missing or invalid `children` property */
  'inputs.portable-text.invalid-value.missing-or-invalid-children.action': '移除該區塊',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` has a missing or invalid `children` property */
  'inputs.portable-text.invalid-value.missing-or-invalid-children.description':
    '鍵值為<code>{{key}}</code>的文字區塊有一個無效或缺失的`children`屬性。',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` has a missing or invalid `markDefs` property */
  'inputs.portable-text.invalid-value.missing-or-invalid-markdefs.action': '新增屬性',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` has a missing or invalid `markDefs` property */
  'inputs.portable-text.invalid-value.missing-or-invalid-markdefs.description':
    '鍵值為<code>{{key}}</code>的文字區塊有一個無效或缺失的`markDefs`屬性。',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` is missing a `_type` property  */
  'inputs.portable-text.invalid-value.missing-type.action': '移除該區塊',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` is missing a `_type` property  */
  'inputs.portable-text.invalid-value.missing-type.description':
    '鍵值為<code>{{key}}</code>的區塊缺少類型名稱。',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` contains a non-object child at index `{{index}}` */
  'inputs.portable-text.invalid-value.non-object-child.action': '移除該項目',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` contains a non-object child at index `{{index}}` */
  'inputs.portable-text.invalid-value.non-object-child.description':
    '鍵值為<code>{{key}}</code>的區塊中索引為<code>{{index}}</code>的子項不是一個物件。',
  /** Action presented when the Portable Text field value is invalid, when the Portable Text field is not an array, or the array is empty */
  'inputs.portable-text.invalid-value.not-an-array.action': '取消設定值',
  /** Text explaining that the Portable Text field value is invalid, when the Portable Text field is not an array, or the array is empty */
  'inputs.portable-text.invalid-value.not-an-array.description':
    '值必須是一個Portable Text區塊的陣列，或未定義。',
  /** Action presented when the Portable Text field value is invalid, when child at `{{index}}` is not an object */
  'inputs.portable-text.invalid-value.not-an-object.action': '移除項目',
  /** Text explaining that the Portable Text field value is invalid, when child at `{{index}}` is not an object */
  'inputs.portable-text.invalid-value.not-an-object.description':
    '位於<code>{{index}}</code>的項目不是一個物件。',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` contains marks (`{{orphanedMarks}}`) that are not supported by the current schema */
  'inputs.portable-text.invalid-value.orphaned-marks.action': '移除不允許的標記',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` contains marks (`{{orphanedMarks}}`) that are not supported by the current schema */
  'inputs.portable-text.invalid-value.orphaned-marks.description':
    '鍵值為<code>{{key}}</code>的文字區塊包含了不被架構允許的標記<code>({{orphanedMarks, list}})</code>。',
  /** Title for the alert indicating that the Portable Text field has an invalid value */
  'inputs.portable-text.invalid-value.title': '無效的Portable Text值',
  /** Title of "bulleted" list type */
  'inputs.portable-text.list-type.bullet': '項目符號列表',
  /** Title of numbered list type */
  'inputs.portable-text.list-type.number': '編號列表',
  /** Title of the "h1" block style */
  'inputs.portable-text.style.h1': '標題 1',
  /** Title of the "h2" block style */
  'inputs.portable-text.style.h2': '標題 2',
  /** Title of the "h3" block style */
  'inputs.portable-text.style.h3': '標題 3',
  /** Title of the "h4" block style */
  'inputs.portable-text.style.h4': '標題 4',
  /** Title of the "h5" block style */
  'inputs.portable-text.style.h5': '標題 5',
  /** Title of the "h6" block style */
  'inputs.portable-text.style.h6': '標題 6',
  /** Title shown when multiple blocks of varying styles is selected */
  'inputs.portable-text.style.multiple': '多種',
  /** Title of fallback when no style is given for a block */
  'inputs.portable-text.style.none': '無樣式',
  /** Title of the "normal" block style */
  'inputs.portable-text.style.normal': '正常',
  /** Title of the "quote" block style */
  'inputs.portable-text.style.quote': '引用',
  /** Label for the table lane that appends a column */
  'inputs.portable-text.table.add-column': '在末尾新增欄',
  /** Label for the table lane that appends a row */
  'inputs.portable-text.table.add-row': '在末尾新增列',
  /** Aria label for a table column's drag/select handle */
  'inputs.portable-text.table.column-handle': '欄控點',
  /** Label for the trash chip that deletes the selected column */
  'inputs.portable-text.table.delete-column': '刪除欄',
  /** Label for the trash chip that deletes the selected row */
  'inputs.portable-text.table.delete-row': '刪除列',
  /** Label for the table menu item that deletes the table */
  'inputs.portable-text.table.delete-table': '刪除表格',
  /** Label for the table menu's header row toggle */
  'inputs.portable-text.table.header-row': '標題列',
  /** Aria label for the dots that insert a row or column at a boundary */
  'inputs.portable-text.table.insert-here': '在此插入',
  /** Aria label for the table menu button */
  'inputs.portable-text.table.menu-aria-label': '表格選項',
  /** Aria label for a table row's drag/select handle */
  'inputs.portable-text.table.row-handle': '列控點',
  /** Label for the table menu item that selects the whole table */
  'inputs.portable-text.table.select-table': '選取表格',
  /** Tooltip on text whose annotation type is not defined in the schema */
  'inputs.portable-text.unknown-value.annotation': 'schema 中未定義的註解:{{name}}',
  /** Tooltip on a block whose list type is not defined in the schema */
  'inputs.portable-text.unknown-value.list-item': 'schema 中未定義的清單類型:{{name}}',
  /** Tooltip on text carrying a mark that is not defined in the schema */
  'inputs.portable-text.unknown-value.mark': '標記未在 schema 中定義:{{name}}',
  /** Tooltip on a block whose style is not defined in the schema */
  'inputs.portable-text.unknown-value.style': '樣式未在 schema 中定義:{{name}}',
  /** Label for action to clear the current value of the reference field */
  'inputs.reference.action.clear': '清除',
  /** Label for action to copy the current item (used within arrays) */
  'inputs.reference.action.copy': '複製',
  /** Label for action to create a new document from the reference input */
  'inputs.reference.action.create-new-document': '創建新的',
  /** Label for action to create a new document from the reference input, when there are multiple templates or document types to choose from */
  'inputs.reference.action.create-new-document-select': '創建新文件…',
  /** Label for action to duplicate the current item to a new item (used within arrays) */
  'inputs.reference.action.duplicate': '複製',
  /** Label for action that opens the referenced document in a new tab */
  'inputs.reference.action.open-in-new-tab': '在新頁籤打開',
  /** Label for action to remove the reference from an array */
  'inputs.reference.action.remove': '移除',
  /** Label for action to replace the current value of the field */
  'inputs.reference.action.replace': '替換',
  /** Label for action to cancel a previously initiated replace action  */
  'inputs.reference.action.replace-cancel': '取消替換',
  /** The cross-dataset reference field currently has a reference, but the feature has been disabled since it was created. This explains what can/cannot be done in its current state. */
  'inputs.reference.cross-dataset.feature-disabled-actions':
    '您仍然可以清除此欄位的現有參考，但只要功能被禁用，就無法將其更改為不同的文件。',
  /** A cross-dataset reference field exists but the feature has been disabled. A <DocumentationLink> component is available. */
  'inputs.reference.cross-dataset.feature-disabled-description':
    '此功能已被禁用。閱讀如何在<DocumentationLink>文件</DocumentationLink>中啟用它。',
  /** Title for a warning telling the user that the current project does not have the "cross dataset references" feature */
  'inputs.reference.cross-dataset.feature-unavailable-title': '不可用功能：跨數據集參考',
  /** The cross-dataset reference points to a document with an invalid type  */
  'inputs.reference.cross-dataset.invalid-type': '參考的文件類型無效 ({{typeName}}) <JsonValue/>',
  /** The referenced document will open in a new tab (due to external studio) */
  'inputs.reference.document-opens-in-new-tab': '此文件將在新頁籤打開',
  /** Error title for when the document is unavailable (for any possible reason) */
  'inputs.reference.error.document-unavailable-title': '文件不可用',
  /** Error title for when the referenced document failed to be loaded */
  'inputs.reference.error.failed-to-load-document-title': '無法讀取參考文件',
  /** Error title for when the reference search returned a document that is not an allowed type for the field */
  'inputs.reference.error.invalid-search-result-type-title':
    '搜索返回的類型對此參考無效："{{returnedType}}"',
  /** Error description for when the document referenced is not one of the types declared as allowed target types in schema */
  'inputs.reference.error.invalid-type-description':
    '參考文件（<code>{{documentId}}</code>）的類型為<code>{{actualType}}</code>。根據模式，參考文件只能是<AllowedTypes />類型。',
  /** Error title for when the document referenced is not one of the types declared as allowed target types in schema */
  'inputs.reference.error.invalid-type-title': '文件類型無效',
  /** Error description for when the user does not have permissions to read the referenced document */
  'inputs.reference.error.missing-read-permissions-description': '由於權限不足，無法訪問參考文件',
  /** Error title for when the user does not have permissions to read the referenced document */
  'inputs.reference.error.missing-read-permissions-title': '權限不足',
  /** Error description for when the current reference value points to a document that does not exist (on weak references) */
  'inputs.reference.error.nonexistent-document-description':
    '參考的文件不存在（ID：<code>{{documentId}}</code>）。您可以選擇移除參考或用另一個文件替換。',
  /** Error title for when the current reference value points to a document that does not exist (on weak references) */
  'inputs.reference.error.nonexistent-document-title': '未找到',
  /** Label for button that clears the reference when it points to a document that does not exist (on weak references) */
  'inputs.reference.error.nonexistent-document.clear-button-label': '清除',
  /** Error title for when the search for a reference failed. Note that the message sent by the backend may not be localized. */
  'inputs.reference.error.search-failed-title': '參考搜索失敗',
  /** Label for when the GDR points to an invalid type  */
  'inputs.reference.global.invalid-type': '參照的文件類型無效 ({{typeName}})',
  /** Alternative text for the image shown in cross-dataset reference input */
  'inputs.reference.image-preview-alt-text': '參考文件的圖片預覽',
  /** Description for alert shown when a reference in a live-edit document is marked as being weak, the referenced document exists, AND the reference is supposed to be have been strengthened on publish */
  'inputs.reference.incomplete-reference.finalize-action-description':
    '<strong>{{referencedDocument}}</strong> 已發布，此參考現在應該被最終確定。',
  /** Title for alert shown when a reference in a live-edit document is marked as being weak, the referenced document exists, AND the reference is supposed to be have been strengthened on publish */
  'inputs.reference.incomplete-reference.finalize-action-title': '最終確定參考',
  /** Description for alert shown when a reference in a live-edit document points to a document that exists and has been published, but the reference is still marked as weak */
  'inputs.reference.incomplete-reference.strengthen-action-description':
    '<strong>{{referencedDocument}}</strong> 已發布，此參考現在應該轉換為強參考。',
  /** Title for alert shown when a reference in a live-edit document points to a document that exists and has been published, but the reference is still marked as weak */
  'inputs.reference.incomplete-reference.strengthen-action-title': '轉換為強參考',
  /** Label for button that triggers the action that strengthen a reference */
  'inputs.reference.incomplete-reference.strengthen-button-label': '轉換為強參考',
  /** Label for button that triggers a retry attempt for reference metadata  */
  'inputs.reference.metadata-error.retry-button-label': '重試',
  /** Title for alert shown when reference metadata fails to be loaded */
  'inputs.reference.metadata-error.title': '無法讀取參考元數據',
  /** Message shown when no documents were found that matched the given search string */
  'inputs.reference.no-results-for-query': '沒有符合<strong>“{{searchTerm}}”</strong>的結果',
  /** Text for tooltip showing when a document was edited, using relative time (eg "how long ago was it edited?") */
  'inputs.reference.preview.edited-at-time': '<RelativeTime/>編輯',
  /** Accessibility label for icon indicating that document does _not_ have any unpublished changes */
  'inputs.reference.preview.has-no-unpublished-changes-aria-label': '沒有未發布的編輯',
  /** Accessibility label for icon indicating that document has unpublished changes */
  'inputs.reference.preview.has-unpublished-changes-aria-label': '已編輯',
  /** Accessibility label for icon indicating that document does _not_ have a published version */
  'inputs.reference.preview.is-not-published-aria-label': '未發布',
  /** Accessibility label for icon indicating that document has a published version */
  'inputs.reference.preview.is-published-aria-label': '已發布',
  /** Text for tooltip indicating that a document has no unpublished edits */
  'inputs.reference.preview.no-unpublished-edits': '沒有未發布的編輯',
  /** Text for tooltip indicating that a document has not yet been published */
  'inputs.reference.preview.not-published': '未發布',
  /** Text for tooltip showing when a document was published, using relative time (eg "how long ago was it published?") */
  'inputs.reference.preview.published-at-time': '<RelativeTime/>發布',
  /** The referenced document no longer exist and might have been deleted (for weak references) */
  'inputs.reference.referenced-document-does-not-exist':
    '參考的文件不再存在，可能已被刪除（文件ID：<code>{{documentId}}</code>）。',
  /** The referenced document could not be displayed to the user because of insufficient permissions */
  'inputs.reference.referenced-document-insufficient-permissions':
    '由於權限不足，無法訪問參考的文件',
  /** Label for when the reference input is resolving the initial value for an item */
  'inputs.reference.resolving-initial-value': '正在解析初始值…',
  /** Placeholder shown in a reference input with no current value */
  'inputs.reference.search-placeholder': '輸入以搜索',
  /** Explanation of the consequences of leaving the reference as strong instead of weak */
  'inputs.reference.strength-mismatch.is-strong-consquences':
    '如果不先移除此參考或將其轉換為弱參考，將無法刪除參考文件。',
  /** Description for alert shown when a reference is supposed to be weak, but the actual value is strong */
  'inputs.reference.strength-mismatch.is-strong-description':
    '此參考是<em>強</em>的，但根據當前架構它應該是<em>弱</em>的。',
  /** Explanation of the consequences of leaving the reference as weak instead of strong */
  'inputs.reference.strength-mismatch.is-weak-consquences':
    '這使得可以在不先刪除此參考的情況下刪除被參考的文件，留下此欄位參考一個不存在的文件。',
  /** Description for alert shown when a reference is supposed to be strong, but the actual value is weak */
  'inputs.reference.strength-mismatch.is-weak-description':
    '這個參考是<em>弱</em>的，但根據當前架構它應該是<em>強</em>的。',
  /** Label for button that triggers the action that strengthens a reference on strength mismatch */
  'inputs.reference.strength-mismatch.strengthen-button-label': '轉換為強參考',
  /** Title for alert shown when a reference is supposed to be weak/strong, but the actual value is the opposite of what it is supposed to be */
  'inputs.reference.strength-mismatch.title': '參考強度不相符',
  /** Label for button that triggers the action that weakens a reference on strength mismatch */
  'inputs.reference.strength-mismatch.weaken-button-label': '轉換為弱參考',
  /** Label for action to clear the current value of the select field */
  'inputs.select.action.clear': '清除',
  /** Action message for generating the slug */
  'inputs.slug.action.generate': '生成',
  /** Loading message for when the input is actively generating a slug */
  'inputs.slug.action.generating': '正在生成…',
  /** Error message for when the source to generate a slug from is missing */
  'inputs.slug.error.missing-source': '來源缺失。檢查架構中的類型{{schemaType}}上的來源',
  /** Placeholder for an empty tag input */
  'inputs.tags.placeholder': '輸入標籤並按 ENTER…',
  /** Placeholder for an empty tag input on touch devices */
  'inputs.tags.placeholder_touch': '輸入標籤…',
  /** Convert to `{{targetType}}` */
  'inputs.untyped-value.convert-button.text': '轉換為<code>{{targetType}}</code>',
  /** Encountered an object value without a <code>_type</code> property. */
  'inputs.untyped-value.description': '遇到一個沒有<code>_type</code>屬性的物件值。',
  /** Either remove the <code>name</code> property of the object declaration, or set <code>_type</code> property on items. */
  'inputs.untyped-value.details.description':
    '要麼移除物件聲明的<code>name</code>屬性，要麼在項目上設置<code>_type</code>屬性。',
  /** Current value (<code>object</code>): */
  'inputs.untyped-value.details.json-dump-prefix': '當前值(<code>物件</code>)：',
  /** The following types are valid here according to schema: */
  'inputs.untyped-value.details.multi-type-description': '根據架構，以下類型在這裡是有效的：',
  /** Developer info */
  'inputs.untyped-value.details.title': '開發者訊息',
  /** Property value missing <code>_type</code> */
  'inputs.untyped-value.title': '屬性值缺少<code>_type</code>',
  /** Unset value */
  'inputs.untyped-value.unset-item-button.text': '取消設置值',
  /** Select video */
  'inputs.video.select-dialog.title': '為「{{targetTitle}}」選取影片',

  /** The fallback explanation if no context is provided */
  'insufficient-permissions-message.not-authorized-explanation': '您沒有權限訪問此功能。',
  /** The explanation when unable to create any document at all */
  'insufficient-permissions-message.not-authorized-explanation_create-any-document':
    '您沒有權限創建文件。',
  /** The explanation when unable to create a particular document */
  'insufficient-permissions-message.not-authorized-explanation_create-document':
    '您沒有權限創建此文件。',
  /** The explanation when unable to create a particular type of document */
  'insufficient-permissions-message.not-authorized-explanation_create-document-type':
    '您沒有權限創建這種類型的文件。',
  /** The explanation when unable to create a new reference in a document */
  'insufficient-permissions-message.not-authorized-explanation_create-new-reference':
    '您沒有權限創建新的參考。',
  /** The explanation when unable to delete a particular document */
  'insufficient-permissions-message.not-authorized-explanation_delete-document':
    '沒有刪除此文件的權限。',
  /** The explanation when unable to delete a schedule on scheduled publishing */
  'insufficient-permissions-message.not-authorized-explanation_delete-schedules':
    '您沒有刪除排程的權限。',
  /** The explanation when unable to discard changes in a particular document */
  'insufficient-permissions-message.not-authorized-explanation_discard-changes':
    '沒有捨棄更改此文件的權限。',
  /** The explanation when unable to duplicate a particular document */
  'insufficient-permissions-message.not-authorized-explanation_duplicate-document':
    '沒有複製此文件的權限。',
  /** The explanation when unable to edit a schedule on scheduled publishing */
  'insufficient-permissions-message.not-authorized-explanation_edit-schedules':
    '您沒有編輯排程的權限。',
  /** The explanation when unable to execute a schedule on scheduled publishing */
  'insufficient-permissions-message.not-authorized-explanation_execute-schedules':
    '您沒有執行排程的權限。',
  /** The explanation when unable to publish a particular document */
  'insufficient-permissions-message.not-authorized-explanation_publish-document':
    '沒有發布此文件的權限。',
  /** The explanation when unable to unpublish a particular document */
  'insufficient-permissions-message.not-authorized-explanation_unpublish-document':
    '您沒有權限取消發布此文件。',
  /** Appears after the not-authorized message. Lists the current roles. */
  'insufficient-permissions-message.roles': '您的角色：<Roles/>',
  /** The title for the insufficient permissions message component */
  'insufficient-permissions-message.title': '權限不足',

  /** Body of the logged-out banner shown above the login form for an unknown reason */
  'login.logged-out.generic': '您的工作階段已失效，請重新登入。',
  /** Body of the logged-out banner shown above the login form when the session expired */
  'login.logged-out.session-expired': '您的工作階段已過期，請重新登入。',
  /** Title of the banner shown above the login form after the studio logs the user out */
  'login.logged-out.title': '您已登出',
  /** Shown above the authorization server's reason when it refused the sign-in */
  'login.oauth.authorization-failed': '無法登入',
  /** Reference below the reason the sign-in was refused, with the OAuth error code the authorization server returned (eg `invalid_target`) */
  'login.oauth.error-code': '錯誤代碼:{{code}}',
  /** Shown in place of the authorization server's reason when it refused to sign in to the workspace's project (`invalid_target`) */
  'login.oauth.invalid-target-hint':
    '此帳號無權存取此專案,或該專案不允許透過此 Studio 登入。請使用其他帳號登入,或聯絡您的專案管理員。',
  /** Button on the login screen of a Studio that signs in with OAuth */
  'login.oauth.sign-in': '使用 Sanity 登入',
  /** Shown above the reason when the Studio could not start signing in with OAuth */
  'login.oauth.sign-in-failed': '無法開始登入',
  /** Heading on the login screen of a Studio that signs in with OAuth */
  'login.oauth.title': '請登入以繼續',

  /** Unexpected error: `{{error}}` */
  'member-field-error.unexpected-error': '意外錯誤：{{error}}',

  /** Message shown in the releases and variants menus when the filter matches nothing. `{{filter}}` is the query. */
  'navbar.filter.no-matches': '找不到符合「{{filter}}」的項目',
  /** Default option label when no variant is selected. */
  'navbar.variant.default': '預設',
  /** Placeholder for the variant filter input in the dropdown. */
  'navbar.variant.filter-placeholder': '搜尋變體定義…',
  /** New audience option label for the menu item dropdown in the variants selection menu. */
  'navbar.variant.menu.new-audience': '新增受眾',
  /** View all option label for the menu item dropdown in the variants selection menu. */
  'navbar.variant.menu.view-all': '檢視所有變體定義',
  /** Tooltip for the link that opens an audience's page from the variants selection menu. */
  'navbar.variant.menu.view-variant': '檢視受眾',
  /** Accessible label for the link that opens an audience's page from the variants selection menu. */
  'navbar.variant.menu.view-variant-aria-label': '檢視受眾 {{title}}',

  /** Text shown in warning when browser is using HTTP1 to communicate with the Sanity API */
  'network-check.slow-protocol-warning.description':
    '您的瀏覽器正在使用過時的 HTTP 通訊協定與 Sanity 通訊。這可能會導致效能大幅下降。',
  /** Text for link that takes the user to the Sanity documentation to learn more about the HTTP1 issue */
  'network-check.slow-protocol-warning.learn-more-button.text': '了解更多',
  /** Tooltip for the link that takes the user to the Sanity documentation about the HTTP1 issue */
  'network-check.slow-protocol-warning.learn-more-button.tooltip': '在新分頁中開啟 Sanity 文件',
  /** Text for link that takes the user to the Sanity documentation to learn more about the HTTP1 issue */
  'network-check.slow-protocol-warning.snooze-button.text': '本次會話不再顯示',
  /** Title text for the warning dialog when browser is using HTTP1 to communicate with the Sanity API */
  'network-check.slow-protocol-warning.title': '您已經開啟了剎車',

  /** Button label for "Create new document" button */
  'new-document.button': '創建',
  /**
   * Tooltip message displayed when hovering/activating the "Create new document" action,
   * when there are templates/types available for creation
   */
  'new-document.create-new-document-label': '新建文件…',
  /** Placeholder for the "filter" input within the new document menu */
  'new-document.filter-placeholder': '篩選',
  /** Loading indicator text within the new document menu */
  'new-document.loading': '讀取中…',
  /** Accessibility label for the list displaying options in the new document menu */
  'new-document.new-document-aria-label': '新建文件',
  /** Message for when there are no document type options in the new document menu */
  'new-document.no-document-types-found': '未找到文件類型',
  /**
   * Tooltip message displayed when hovering/activating the "Create new document" action,
   * when there are no templates/types to create from
   */
  'new-document.no-document-types-label': '沒有文件類型',
  /** Message for when no results are found for a specific search query in the new document menu */
  'new-document.no-results': '對於<strong>{{searchQuery}}</strong>沒有結果',
  /** Aria label for the button that opens the "Create new document" popover/dialog */
  'new-document.open-dialog-aria-label': '創建新文件',
  /** Title for "Create new document" dialog */
  'new-document.title': '創建新文件',

  /** @deprecated Label for button that will make the browser reload when users' studio version is out-of-date */
  'package-version.new-package-available.reload-button': '重新載入',
  /** @deprecated Title of the alert for studio users when packages in their studio are out-of-date */
  'package-version.new-package-available.title': 'Sanity Studio 已準備好更新！',

  /** Accessible name and tooltip for the button that clears the selected global perspective */
  'perspective.action.clear': '清除選取',

  /** Label for action to invite members to the current studio project */
  'presence.action.manage-members': '管理成員',
  /** Accessibility label for presence menu button */
  'presence.aria-label': '誰在這裡',
  /** Message description for when no one else is currently present */
  'presence.no-one-else-description': '邀請成員到項目中，即可查看是否在線上。',
  /** Message title for when no one else is currently present */
  'presence.no-one-else-title': '只有你在這',
  /** Message for when a user is not in a document (displayed in the global presence menu) */
  'presence.not-in-a-document': '不在文件中',
  /** Tooltip content text for presence menu button */
  'presence.tooltip-content': '誰在這裡',
  /** Tooltip text for document previews when one user is editing the document in a release */
  'presence.tooltip.one': '{{displayName}} 目前正在「{{releaseTitle}}」release 中編輯此文件',
  /** Tooltip text for document previews when one user is editing a published or draft document */
  'presence.tooltip.one-without-release': '{{displayName}} 目前正在編輯此文件',
  /** Tooltip text for document previews when multiple users are editing the document */
  'presence.tooltip.other': undefined, // '{{count}} people are editing this document right now'
  /** Release title used in the document preview presence tooltip when the release has no title */
  'presence.tooltip.untitled-release': '無標題',

  /** Fallback title shown when a preview does not provide a title */
  'preview.default.title-fallback': '無標題',
  /** Fallback preview value for types that have "no value" (eg null, undefined) */
  'preview.fallback.no-value': '（無值）',
  /** Alternative text for image being shown while image is being uploaded, in previews */
  'preview.image.file-is-being-uploaded.alt-text': '當前正在上傳的圖片',

  /** Compact relative time in the past, in days, eg "3 days ago" (plural) */
  /** Compact relative time in the past, in days, eg "3 days ago" (singular) */
  'relative-time.compact.days-ago_other': '{{count}} 天前',
  /** Compact relative time in the past, in hours, eg "3 hr ago" */
  'relative-time.compact.hours-ago': undefined, // '{{count}} hr ago'
  /** Compact relative time in the past, in minutes, eg "5 min ago" */
  'relative-time.compact.minutes-ago': undefined, // '{{count}} min ago'
  /** Compact relative time in the past, in months, eg "2 mo ago" */
  'relative-time.compact.months-ago': undefined, // '{{count}} mo ago'
  /** Compact relative time in the past, in weeks, eg "2 wk ago" */
  'relative-time.compact.weeks-ago': undefined, // '{{count}} wk ago'
  /** Compact relative time in the past, in years, eg "1 yr ago" */
  'relative-time.compact.years-ago': undefined, // '{{count}} yr ago'
  'relative-time.just-now': '剛剛',

  /** Action message to add document to new release */
  'release.action.add-to-new-release': '新增至發布',
  /** Action message to add document to release */
  'release.action.add-to-release': '新增至 {{title}}',
  /** Tooltip message for document that is already added to release */
  'release.action.already-exists-in-release': '文件已存在於發布中',
  /** Action message for when document is already in release  */
  'release.action.already-in-release': '已在發布 {{title}} 中',
  /** Action message for when you click to view all versions you can copy the current document to */
  'release.action.copy-to': '複製版本到',
  /** Action message for creating new releases */
  'release.action.create-new': '新建發布',
  /** Description for toast when version creation failed */
  'release.action.create-version.failure': '創建版本失敗',
  /** Action message for deleting a scheduled publish */
  'release.action.delete-schedule': '刪除排程',
  /** Action message for when document is already in release  */
  'release.action.discard-version': '捨棄版本',
  /** Description for toast when version discarding failed */
  'release.action.discard-version.failure': '捨棄版本失敗',
  /** Tooltip/label for the action that opens the release edit dialog on the detail page */
  'release.action.edit-details': '編輯詳細資料',
  /** Action message for editing the schedule of a scheduled publish */
  'release.action.edit-schedule': '編輯排程',
  /** Action message for when a new release is created off an existing version, draft or published document */
  'release.action.new-release': '新發布',
  /** Explanation provided when releases can't be created because the workspace release limit has been reached */
  'release.action.new-release.limit-reached': undefined, // 'This workspace is limited to {{count}} release'
  'release.action.new-release.limit-reached_other': '此工作區最多只能有 {{count}} 個發布',
  /** Action message for pausing a scheduled draft so it can be edited */
  'release.action.pause-to-edit': '暫停以進行編輯',
  /** Tooltip message for not having permissions for creating new releases */
  'release.action.permission.error': '您沒有執行此操作的權限',
  /** Action message for running a scheduled draft immediately */
  'release.action.publish-now': '立即發布',
  /** Error message description for when a version is reverted from being unpublished */
  'release.action.revert-unpublish-version.failure.description':
    '請再試一次或檢查您的連線。文件仍會在發布時被取消發布。',
  /** Error message title for when a version is reverted from being unpublished */
  'release.action.revert-unpublish-version.failure.title': '無法還原「發布時取消發布」的設定。',
  /** Action message description for when a version is reverted from being unpublished */
  'release.action.revert-unpublish-version.success.description': '您現在可以編輯此版本。',
  /** Action message title for when a version is reverted from being unpublished */
  'release.action.revert-unpublish-version.success.title': '已成功還原「發布時取消發布」的設定。',
  /** Action message for scheduling a paused draft */
  'release.action.schedule-publish': '排程發布',
  /** Error message for when a version is set to be unpublished */
  'release.action.unpublish-version.failure': '無法將版本設為在發布時取消發布',
  /** Action message for when a version is set to be unpublished successfully */
  'release.action.unpublish-version.success':
    '已成功將 <strong>{{title}}</strong> 設為在發布時取消發布',
  /** Action message for when the view release is pressed */
  'release.action.view-release': '查看發布',
  /** Action message for when the view scheduled drafts is pressed */
  'release.action.view-scheduled-drafts': '查看排程草稿',
  /** Label for banner when release is scheduled */
  'release.banner.scheduled-for-publishing-on': '排程於 {{date}} 發布',
  /** Label for button to show other variants in the document perspective list */
  'release.chip.button.other-variants_other': '+{{count}} 個變體',
  /** Label for button to show other versions in the document perspective list */
  'release.chip.button.other-versions_other': '+{{count}}個版本',
  /** Label for Draft chip in document header */
  'release.chip.draft': '草稿',
  /** Label for Draft chip in global header */
  'release.chip.global.drafts': '草稿',
  /** Label for Published chip in document header */
  'release.chip.published': '已發布',
  /** Label for tooltip in chip when document is in an archived release */
  'release.chip.tooltip.archived': '此發布已封存，無法編輯。',
  /** Label for tooltip in chip with the created date */
  'release.chip.tooltip.created-date': '創建於 {{date}}',
  /** Label for tooltip in draft chip when it's a live edit document */
  'release.chip.tooltip.draft-disabled.live-edit': '此文件處於即時編輯模式，草稿功能已禁用',
  /** Label for tooltip in chip with the lasted edited date */
  'release.chip.tooltip.edited-date': '編輯於 {{date}}',
  /** Label for tooltip in chip when document is intended for a future release that hasn't been scheduled */
  'release.chip.tooltip.intended-for-date': '預計於 {{date}}',
  /** Label for tooltip in chip when there is no recent draft edits */
  'release.chip.tooltip.no-edits': '無編輯',
  /** Label for tooltip in chip when document isn't published */
  'release.chip.tooltip.not-published': '未發布',
  'release.chip.tooltip.other-variants_other': '{{count}} 個變體',
  'release.chip.tooltip.other-versions_other': '{{count}}個額外版本不在發布範圍內',
  /** Label for tooltip in chip with the published date */
  'release.chip.tooltip.published-date': '發布於 {{date}}',
  /** Label for tooltip in chip when document is in a release that has been scheduled */
  'release.chip.tooltip.scheduled-for-date': '排程於 {{date}}',
  /** Label for tooltip in scheduled chip without a known date */
  'release.chip.tooltip.unknown-date': '未知日期',
  /** Label for tooltip on deleted release */
  'release.deleted-tooltip': '此發布已被刪除',
  /** Title for copying version to a new release dialog */
  'release.dialog.copy-to-release.title': '複製版本到新發布',
  /** Title for action create a release */
  'release.dialog.create.confirm': '創建發布',
  /** Title for creating releases dialog */
  'release.dialog.create.title': '新建發布',
  /** Body text when deleting scheduled draft and draft is already up to date */
  'release.dialog.delete-schedule-draft.body-already-current':
    '刪除這個排程草稿？您的草稿已經是最新的。',
  /** Body text when deleting scheduled draft and changes will be saved to draft */
  'release.dialog.delete-schedule-draft.body-will-save-to-draft':
    '刪除這個排程草稿？您的更改將儲存至草稿。',
  /** Body text when deleting scheduled draft with checkbox shown for user choice */
  'release.dialog.delete-schedule-draft.body-with-choice': '刪除這個排程草稿？',
  /** Confirm button text for deleting a scheduled draft */
  'release.dialog.delete-schedule-draft.confirm': '是的，刪除排程',
  /** Checkbox label for copying scheduled draft to draft before deletion */
  'release.dialog.delete-schedule-draft.copy-checkbox': '將我的排程更改複製到草稿以保留（建議）',
  /** Explanation text shown when scheduled draft has different changes than current draft */
  'release.dialog.delete-schedule-draft.different-changes-explanation':
    '您的排程草稿與目前草稿的更改不同。',
  /** Header for the dialog confirming deletion of a scheduled draft */
  'release.dialog.delete-schedule-draft.header': '刪除排程草稿',
  /** Explanation text shown when the current draft could not be read */
  'release.dialog.delete-schedule-draft.unresolved-draft-explanation':
    '無法載入您目前的草稿。複製您已排程的變更將會覆寫該草稿。',
  /** Explanation text shown when the scheduled draft could not be read */
  'release.dialog.delete-schedule-draft.unresolved-scheduled-draft-explanation':
    '無法載入您已排程的草稿。複製它可能會以錯誤的內容覆寫您的草稿。',
  /** Body text for change schedule dialog */
  'release.dialog.edit-schedule.body': '選擇一個新的日期和時間來安排發布。',
  /** Confirm button text for change schedule dialog */
  'release.dialog.edit-schedule.confirm': '更新排程',
  /** Header for change schedule dialog */
  'release.dialog.edit-schedule.header': '更改排程',
  /** Label for the save action in the edit release dialog */
  'release.dialog.edit.confirm': '儲存',
  /** Field label for the release description in the edit release dialog */
  'release.dialog.edit.description-label': '描述',
  /** Title for the edit release dialog */
  'release.dialog.edit.title': '編輯發布',
  /** Field label for the release title in the edit release dialog */
  'release.dialog.edit.title-label': '標題',
  /** Body text for the dialog confirming running a scheduled draft immediately */
  'release.dialog.publish-scheduled-draft.body': '您確定要立即發布這個預定草稿嗎？',
  /** Confirm button text for running a scheduled draft immediately */
  'release.dialog.publish-scheduled-draft.confirm': '是的，立即執行',
  /** Header for the dialog confirming running a scheduled draft immediately */
  'release.dialog.publish-scheduled-draft.header': '立即發布草稿',
  /** Label for description in tooltip to explain release types */
  'release.dialog.tooltip.description':
    '此時間僅用於規劃、預覽，以及提示文件是否衝突。在此設定時間並不會排程您的發布。待所有文件準備就緒後，您仍需執行或排程該發布。',
  /** Label for noting that a release time is not final */
  'release.dialog.tooltip.note': '您隨時可以更改。',
  /** Title for tooltip to explain release time */
  'release.dialog.tooltip.title': '大約發布時間',
  /** The placeholder text when the release doesn't have a description */
  'release.form.placeholder-describe-release': '描述發布…',
  /** Tooltip for button to hide release visibility */
  'release.layer.hide': '隱藏發布',
  /** Label for the release menu */
  'release.menu.label': '發布選單',
  /** Menu item label for scheduled drafts */
  'release.menu.scheduled-drafts': '查看排程草稿',
  /** Menu item label for scheduled drafts, in the releases menu of a studio with the variants beta */
  'release.menu.scheduled-drafts-variants': '檢視已排程的草稿',
  /** Tooltip for the release menu */
  'release.menu.tooltip': '操作',
  /** Menu item label for viewing content releases */
  'release.menu.view-releases': '查看內容發布',
  /** Menu item label for viewing content releases, in the releases menu of a studio with the variants beta */
  'release.menu.view-releases-variants': '檢視內容發佈',
  /** Label above a release's title in the navbar perspective chip's tooltip */
  'release.navbar.chip-label.release': '發佈',
  /** Label above "Drafts" or "Published" in the navbar perspective chip's tooltip */
  'release.navbar.chip-label.version': '版本',
  /** Label for draft perspective in navbar */
  'release.navbar.drafts': '草稿',
  /** Placeholder for the releases perspective filter. */
  'release.navbar.filter-placeholder': '尋找版本或發佈',
  /** Placeholder for the perspective filter in a studio with content releases off, where the menu lists no releases. */
  'release.navbar.filter-placeholder-no-releases': '搜尋版本…',
  /** Placeholder for the releases perspective filter in a studio with the variants beta. */
  'release.navbar.filter-placeholder-variants': '搜尋版本和發佈…',
  /** Accessible name for the chevron that opens the releases menu */
  'release.navbar.open-releases': '開啟發佈',
  /** Label for published releases in navbar */
  'release.navbar.published': '已發布',
  /** Tooltip for releases navigation in navbar */
  'release.navbar.tooltip': '查看排程',
  /** Accessible label for the link that opens a release's page from the global perspective menu */
  'release.navbar.view-release-aria-label': '檢視發佈 {{title}}',
  /** The placeholder text when the release doesn't have a title */
  'release.placeholder-untitled-release': '未命名發布',
  /** Description for warning that the published schedule time is in the past */
  'release.schedule-dialog.publish-date-in-past-warning': '請安排一個未來的時間和日期。',
  /** Label for date picker when scheduling a release */
  'release.schedule-dialog.select-publish-date-label': '發布於',
  /** The toast description that will be shown when the user has a release perspective which is now archived */
  'release.toast.archived-release.description': '此發布已被取消固定',
  /** The toast title that will be shown when the user has a release perspective which is now archived */
  'release.toast.archived-release.title': '「{{title}}」發布已封存',
  /** The toast title that will be shown the creating a release fails */
  'release.toast.create-release-error.title': '創建發布失敗',
  /** Error toast for deleting a scheduled draft */
  'release.toast.delete-schedule-draft.error':
    '無法刪除排程草稿文件 <strong>{{title}}</strong>：{{error}}',
  /** Success toast for deleting a scheduled draft */
  'release.toast.delete-schedule-draft.success':
    '排程草稿文件 <strong>{{title}}</strong> 已被刪除。',
  /** The toast title shown when saving edits to a release's details fails */
  'release.toast.edit-release-error.title': '儲存發布詳細資料失敗',
  /** The toast title that will be shown when the user has a release perspective which is now deleted
   * @deprecated – no longer needed
   * */
  'release.toast.not-found-release.title': "找不到 '{{title}}' 發布",
  /** Error toast for pausing a scheduled draft */
  'release.toast.pause-scheduled-draft.error':
    '無法暫停排程草稿文件 <strong>{{title}}</strong>：{{error}}',
  /** Error toast for running a scheduled publish immediately */
  'release.toast.publish-scheduled-draft.error':
    '無法立即發布排程草稿文件 <strong>{{title}}</strong>：{{error}}',
  /** Success toast for running a scheduled publish immediately */
  'release.toast.publish-scheduled-draft.success':
    '排程草稿文件 <strong>{{title}}</strong> 已被發布。',
  /** The toast description that will be shown when the user has a release perspective which is now published */
  'release.toast.published-release.description': '此發布已被取消固定',
  /** The toast title that will be shown when the user has a release perspective which is now published */
  'release.toast.published-release.title': '「{{title}}」發布已發布',
  /** The toast title shown when a link selects a release in a studio with content releases off. `{{name}}` is the release id from the link */
  'release.toast.releases-off-perspective.title':
    '此 Studio 已關閉內容 release 功能,因此此連結將在不含其 release 的情況下開啟',
  /** Error toast for rescheduling a draft */
  'release.toast.reschedule-scheduled-draft.error':
    '無法重新排程草稿文件 <strong>{{title}}</strong>：{{error}}',
  /** Success toast for rescheduling a draft */
  'release.toast.reschedule-scheduled-draft.success':
    '預定草稿文件 <strong>{{title}}</strong> 已被重新安排。',
  /** Error toast for scheduling a paused draft */
  'release.toast.schedule-publish.error': '排程草稿失敗：{{error}}',
  /** Success toast for scheduling a paused draft */
  'release.toast.schedule-publish.success': '已成功排程草稿',
  /** The toast title that will be shown when the user has a scheduled draft perspective which is now published */
  'release.toast.scheduled-draft-published.title': '已發布預定草稿',
  /** Label for when a version of a document has already been added to the release */
  'release.tooltip.already-added': '此文件的一個版本已新增',
  /** Label for when a release is scheduled / scheduling and a user can't add a document version to it */
  'release.tooltip.locked': '此發布已被排程。取消排程以新增更多文件。',
  /** Label for the release type 'as soon as possible' */
  'release.type.asap': '盡快',
  /** Label for the release type 'at time', meaning it's a release with a scheduled date */
  'release.type.scheduled': '定時',
  /** Label for the release type 'undecided' */
  'release.type.undecided': '未決定',
  /** Tooltip for the dropdown to show all versions of document */
  'release.version-list.tooltip': '查看所有文件版本',

  /** Button text for contacting support in the releases misconfiguration dialog */
  'releases.upsell.misconfiguration.contact-support': '聯繫支持',
  /** Header for the releases misconfiguration dialog */
  'releases.upsell.misconfiguration.header': '內容發布配置問題',
  /** Message shown in the releases misconfiguration dialog */
  'releases.upsell.misconfiguration.message':
    '您的項目已啟用內容發布，但您的發布限制配置似乎存在問題。請聯繫支持以正確配置您的內容發布。',

  /** Confirm button text for the schedule publish dialog */
  'schedule-publish-dialog.confirm': '排程',
  /** Description for the schedule publish dialog */
  'schedule-publish-dialog.description': '選擇此文件應該發布的時間。',
  /** Header for the schedule publish dialog */
  'schedule-publish-dialog.header': '排程草稿以發布',

  /** Title for a scheduled draft release */
  'scheduled-drafts.release.title': '排程發布',

  /** Label for the dataset of the workspace whose schema failed to compile */
  'schema-errors.location.dataset': 'Dataset',
  /** Label for the project ID of the workspace whose schema failed to compile */
  'schema-errors.location.project-id': '專案 ID',
  /** Label for the source within the workspace whose schema failed to compile
   * @deprecated no longer in use
   */
  'schema-errors.location.source': '來源',
  /** Title for the section naming the workspace whose schema failed to compile */
  'schema-errors.location.title': '錯誤位置',
  /** Label for the workspace whose schema failed to compile */
  'schema-errors.location.workspace': '工作區',
  /** Title for the schema errors screen */
  'schema-errors.title': '結構描述錯誤',

  /** Accessibility label to open search action when the search would go fullscreen (eg on narrower screens) */
  'search.action-open-aria-label': '打開搜索',
  /** Action label for adding a search filter */
  'search.action.add-filter': '新增篩選器',
  /** Action label for clearing search filters */
  'search.action.clear-filters': '清除篩選器',
  /** Label for action to clear recent searches */
  'search.action.clear-recent-searches': '清除最近的搜索',
  /** Accessibility label for action to clear all currently applied document type filters */
  'search.action.clear-type-filters-aria-label': '清除已勾選的篩選器',
  /** Label for action to clear all currently applied document type filters */
  'search.action.clear-type-filters-label': '清除',
  /** Accessibility label for when the search is full screen (on narrow screens) and you want to close the search */
  'search.action.close-search-aria-label': '關閉搜索',
  /** Accessibility label for filtering by document type */
  'search.action.filter-by-document-type-aria-label': '按文件類型篩選',
  /** Accessibility action label for removing an already applied search filter */
  'search.action.remove-filter-aria-label': '移除篩選器',
  /**
   * Text displayed when either no document type(s) have been selected, or we need a fallback,
   * eg "Search for all types".
   */
  'search.action.search-all-types': '搜索所有文件',
  /**
   * Text displayed when we are able to determine one or more document types that will be used for
   * searching, and can fit within the space assigned by the design.
   */
  'search.action.search-specific-types': '搜索 {{types, list}}',
  /**
   * Text displayed when we are able to determine one or more document types that will be used for
   * searching, but cannot list them all within the space assigned by the design, so we need an
   * additional "and X more" suffix. Allows using pluralization suffixes, eg `_one`, `_other` etc.
   */
  'search.action.search-specific-types-truncated': undefined, // 'Search for {{types, list}} +{{count}} more'
  /** Dialog title for action to select an asset of unknown type */
  'search.action.select-asset': '選擇資產',
  /** Dialog title for action to select a file asset */
  'search.action.select-asset_file': '選擇文件',
  /** Dialog title for action to select an image asset */
  'search.action.select-asset_image': '選擇圖片',
  /** Accessibility label for when the search is full screen (on narrow screens) and you want to hide filters */
  'search.action.toggle-filters-aria-label_hide': '隱藏篩選器',
  /** Accessibility label for when the search is full screen (on narrow screens) and you want to show filters */
  'search.action.toggle-filters-aria-label_show': '顯示篩選器',
  /** Label for when the search is full screen (on narrow screens) and you want to hide filters */
  'search.action.toggle-filters-label_hide': '隱藏過濾器',
  /** Label for when the search is full screen (on narrow screens) and you want to show filters */
  'search.action.toggle-filters-label_show': '顯示過濾器',
  /** Tooltip text for the global search button */
  'search.button.tooltip': '搜索',
  /**
   * A list of provided types (use `list` formatter preferably).
   */
  'search.document-type-list': '{{types, list}}',
  /**
   * In the context of a list of document types - no filtering selection has been done,
   * thus the default is "all types".
   */
  'search.document-type-list-all-types': '所有類型',
  /**
   * A list of provided types that has been truncated - more types are included but not displayed,
   * thus we need to indicate that there are more. Allows using pluralization suffixes,
   * eg `_one`, `_other` etc.
   */
  'search.document-type-list-truncated': undefined, // '{{types, list}} +{{count}} more'
  /** Accessibility label for list displaying the available document types */
  'search.document-types-aria-label': '文件類型',
  /** Label for when no document types matching the filter are found */
  'search.document-types-no-matches-found': '沒有相符 {{filter}} 的文件',
  /** Description for error when a filter cannot be displayed, describes that you should check the schema */
  'search.error.display-filter-description': '這可能表示您的架構中定義了無效選項。',
  /** Title for error when a filter cannot be displayed (mainly a developer-oriented error) */
  'search.error.display-filter-title': '顯示此篩選器時發生錯誤。',
  /** Description for error when no valid asset source is found, describes that you should check the the current studio config */
  'search.error.no-valid-asset-source-check-config-description':
    '請確保它在您的工作室配置文件中已啟用。',
  /** Description for error when no valid asset source is found, describes that only the default asset is supported */
  'search.error.no-valid-asset-source-only-default-description': '目前，僅支持默認資產源。',
  /** Title for error when no valid asset sources found */
  'search.error.no-valid-asset-source-title': '未找到有效的資產源。',
  /** Helpful description for when search returned an error that we are not able to describe in detail */
  'search.error.unspecified-error-help-description': '請再試一次或檢查您的連接',
  /** Title label for when search returned an error that we are not able to describe in detail */
  'search.error.unspecified-error-title': '搜索時出了點問題',
  /**
   * Label for "All fields", a label that appears above the list of available fields when filtering.
   * If one or more document type has been chosen as filter, this label is replaced with a group of
   * fields per selected document type
   */
  'search.filter-all-fields-header': '所有字段',
  /** Label for the action of changing from one file to a different file in asset search filter */
  'search.filter-asset-change_file': '更換檔案',
  /** Label for the action of changing from one image to a different image in asset search filter */
  'search.filter-asset-change_image': '更換圖片',
  /** Label for the action of clearing the currently selected asset in an image/file filter */
  'search.filter-asset-clear': '清除',
  /** Label for the action of selecting a file in asset search filter */
  'search.filter-asset-select_file': '選擇檔案',
  /** Label for the action of selecting an image in asset search filter */
  'search.filter-asset-select_image': '選擇圖片',
  /** Label for boolean filter - false */
  'search.filter-boolean-false': '假',
  /** Label for boolean filter - true */
  'search.filter-boolean-true': '真',
  /** Accessibility label for list that lets you filter fields by title, when adding a new filter in search */
  'search.filter-by-title-aria-label': '按標題篩選',
  /** Accessibility label for date filter input */
  'search.filter-date-aria-label': '日期',
  /** Accessibility label for selecting end date on the date range search filter */
  'search.filter-date-range-end-date-aria-label': '結束日期',
  /** Accessibility label for selecting start date on the date range search filter */
  'search.filter-date-range-start-date-aria-label': '開始日期',
  /**
   * Label for "Days"/"Months"/"Years" when selecting it as unit in "X days ago" search filter.
   * Capitalized, as it would be listed in a dropdown.
   */
  'search.filter-date-unit_days': '天',
  'search.filter-date-unit_months': '月',
  'search.filter-date-unit_years': '年',
  /** Accessibility label for selecting the unit (day/month/year) when adding "X days ago" search filter */
  'search.filter-date-unit-aria-label': '選擇單位',
  /** Accessibility label for the input value (days/months/years) when adding "X days ago" search filter */
  'search.filter-date-value-aria-label': '單位值',
  /** Label for "field description" shown in tooltip when navigating list of possible fields to filter */
  'search.filter-field-tooltip-description': '欄位描述',
  /** Label for "field name" shown in tooltip when navigating list of possible fields to filter */
  'search.filter-field-tooltip-name': '欄位名稱',
  /** Label for "Used in document types", a list of the document types a field appears in. Shown in tooltip when navigating list of possible fields to filter */
  'search.filter-field-tooltip-used-in-document-types': '用於文件類型',
  /** Label for when no fields/filters are found for the given term */
  'search.filter-no-matches-found': '沒有符合 {{filter}} 的結果',
  /** Placeholder value for maximum numeric value filter */
  'search.filter-number-max-value-placeholder': '最大值',
  /** Placeholder value for minimum numeric value filter */
  'search.filter-number-min-value-placeholder': '最小值',
  /** Placeholder value for the number filter */
  'search.filter-number-value-placeholder': '值',
  /** Placeholder for the "Filter" input, when narrowing possible fields/filters */
  'search.filter-placeholder': '篩選',
  /** Label for the action of clearing the currently selected document in a reference filter */
  'search.filter-reference-clear': '清除',
  /**
   * Label for "shared fields", a label that appears above a list of fields that all filtered types
   * have in common, when adding a new filter. For instance, if "book" and "employee" both have a
   * "title" field, this field would be listed under "shared fields".
   * */
  'search.filter-shared-fields-header': '共享欄位',
  /** Placeholder value for the string filter */
  'search.filter-string-value-placeholder': '值',
  /** Label/placeholder prompting user to select one of the predefined, allowed values for a string field */
  'search.filter-string-value-select-predefined-value': '選擇…',
  /** Accessibility label for the "Filters" list, that is shown when using "Add filter" in search (plural) */
  /** Accessibility label for the "Filters" list, that is shown when using "Add filter" in search (singular) */
  'search.filters-aria-label_other': '篩選器',
  /** Label for instructions on how to use the search - displayed when no recent searches are available */
  'search.instructions': '使用 <ControlsIcon/> 來精煉您的搜索',
  /** Helpful description for when no search results are found */
  'search.no-results-help-description': '嘗試另一個關鍵詞或調整您的篩選條件',
  /** Title label for when no search results are found */
  'search.no-results-title': '未找到結果',
  /**
   * Individual search operators.
   *
   * The `name` variant is the form we use when the user is building a query, and selecting from a
   * list of available operators for a field. Keep in mind that since the user knows what the field
   * represents, we do not need to contextualize too much, and that the user may not be a developer
   * eg prefer "quantity is" over "array has length". Additionally, (if applicable in language) use
   * lowercased names.
   *
   * The `description` variant is the form shown once the filter has enough information to apply,
   * and is shown in the list of applied filters. It is passed components that _should_ be used to
   * compose the filter string, and to format them correctly:
   *
   * `<Field/>` - eg "Bird species", "Category", "Date of birth"
   * `<Operator>operator text</Operator>` - eg "has ≤", "includes", "is"
   * `<Value>{{value}}</Value>` - eg "Hawk", "Sparrow", "Eagle"
   *
   * Where applicable, a `count` is passed, allowing you to pluralize where needed, by using
   * suffixes such as `_zero`, `_one`, `_other` etc.
   *
   * Prefer (reasonable) brevity since many filters may be applied. For instance:
   * `<Field/> has ≤ <Value/>` may be better than
   * `<Field/> has less than or equal to <Value/>`
   **/
  'search.operator.array-count-equal.description_other':
    '<Field/> <Operator>有</Operator> <Value>{{count}} 個項目</Value>',
  'search.operator.array-count-equal.name': '數量是',
  'search.operator.array-count-gt.description_other':
    '<Field/> <Operator>有 ></Operator> <Value>{{count}} 個項目</Value>',
  'search.operator.array-count-gt.name': '數量大於',
  'search.operator.array-count-gte.description_other':
    '<Field/> <Operator>有 ≥</Operator> <Value>{{count}} 個項目</Value>',
  'search.operator.array-count-gte.name': '數量大於或等於',
  'search.operator.array-count-lt.description_other':
    '<Field/> <Operator>有 <</Operator> <Value>{{count}} 個項目</Value>',
  'search.operator.array-count-lt.name': '數量小於',
  'search.operator.array-count-lte.description_other':
    '<Field/> <Operator>有 ≤</Operator> <Value>{{count}} 個項目</Value>',
  'search.operator.array-count-lte.name': '數量小於或等於',
  'search.operator.array-count-not-equal.description_other':
    '<Field/> <Operator>沒有</Operator> <Value>{{count}} 個項目</Value>',
  'search.operator.array-count-not-equal.name': '數量不是',
  /**
   * Array should have a count within the range of given filter values.
   * Gets passed `{{from}}` and `{{to}}` values.
   **/
  'search.operator.array-count-range.description':
    '<Field/> <Operator>有介於</Operator> <Value>{{from}} → {{to}} 個項目</Value>',
  'search.operator.array-count-range.name': '數量介於',
  'search.operator.array-list-includes.description':
    '<Field/> <Operator>包括</Operator> <Value>{{value}}</Value>',
  'search.operator.array-list-includes.name': '包括',
  'search.operator.array-list-not-includes.description':
    '<Field/> <Operator>不包括</Operator> <Value>{{value}}</Value>',
  'search.operator.array-list-not-includes.name': '不包括',
  'search.operator.array-reference-includes.description':
    '<Field/> <Operator>包含</Operator> <Value>{{value}}</Value>',
  'search.operator.array-reference-includes.name': '包含',
  'search.operator.array-reference-not-includes.description':
    '<Field/> <Operator>不包含</Operator> <Value>{{value}}</Value>',
  'search.operator.array-reference-not-includes.name': '不包含',
  'search.operator.asset-file-equal.description':
    '<Field/> <Operator>是</Operator> <Value>{{value}}</Value>',
  'search.operator.asset-file-equal.name': '是',
  'search.operator.asset-file-not-equal.description':
    '<Field/> <Operator>不是</Operator> <Value>{{value}}</Value>',
  'search.operator.asset-file-not-equal.name': '不是',
  'search.operator.asset-image-equal.description':
    '<Field/> <Operator>是</Operator> <Value>{{value}}</Value>',
  'search.operator.asset-image-equal.name': '是',
  'search.operator.asset-image-not-equal.description':
    '<Field/> <Operator>不是</Operator> <Value>{{value}}</Value>',
  'search.operator.asset-image-not-equal.name': '不是',
  /**
   * Boolean value should be the given filter value (true/false).
   * Context passed is `true` and `false`, allowing for more specific translations:
   * - `search.operator.boolean-equal.description_true`
   * - `search.operator.boolean-equal.description_false`
   */
  'search.operator.boolean-equal.description':
    '<Field/> <Operator>是</Operator> <Value>{{value}}</Value>',
  'search.operator.boolean-equal.name': '是',
  'search.operator.date-after.description':
    '<Field/> <Operator>在之後</Operator> <Value>{{value}}</Value>',
  'search.operator.date-after.name': '之後',
  'search.operator.date-before.description':
    '<Field/> <Operator>在之前</Operator> <Value>{{value}}</Value>',
  'search.operator.date-before.name': '之前',
  'search.operator.date-equal.description':
    '<Field/> <Operator>是</Operator> <Value>{{value}}</Value>',
  'search.operator.date-equal.name': '是',
  'search.operator.date-last.description':
    '<Field/> <Operator>在最後</Operator> <Value>{{value}}</Value>',
  'search.operator.date-last.name': '最後',
  'search.operator.date-not-equal.description':
    '<Field/> <Operator>不是</Operator> <Value>{{value}}</Value>',
  'search.operator.date-not-equal.name': '不是',
  'search.operator.date-range.description': '<Field/> <Operator>介於</Operator> <Value/>',
  'search.operator.date-range.name': '介於',
  'search.operator.date-time-after.description':
    '<Field/> <Operator>在之後</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-after.name': '之後',
  'search.operator.date-time-before.description':
    '<Field/> <Operator>在之前</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-before.name': '之前',
  'search.operator.date-time-equal.description':
    '<Field/> <Operator>是</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-equal.name': '是',
  'search.operator.date-time-last.description':
    '<Field/> <Operator>在最後</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-last.name': '最後',
  'search.operator.date-time-not-equal.description':
    '<Field/> <Operator>不是</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-not-equal.name': '不是',
  'search.operator.date-time-range.description': '<Field/> <Operator>介於</Operator> <Value/>',
  'search.operator.date-time-range.name': '介於',
  'search.operator.defined.description': '<Field/> <Operator>是</Operator> <Value>非空</Value>',
  'search.operator.defined.name': '非空',
  'search.operator.not-defined.description': '<Field/> <Operator>是</Operator> <Value>空的</Value>',
  'search.operator.not-defined.name': '空的',
  'search.operator.number-equal.description':
    '<Field/> <Operator>是</Operator> <Value>{{value}}</Value>',
  'search.operator.number-equal.name': '是',
  'search.operator.number-gt.description':
    '<Field/> <Operator>></Operator> <Value>{{value}}</Value>',
  'search.operator.number-gt.name': '大於',
  'search.operator.number-gte.description':
    '<Field/> <Operator>≥</Operator> <Value>{{value}}</Value>',
  'search.operator.number-gte.name': '大於或等於',
  'search.operator.number-lt.description':
    '<Field/> <Operator><</Operator> <Value>{{value}}</Value>',
  'search.operator.number-lt.name': '小於',
  'search.operator.number-lte.description':
    '<Field/> <Operator>≤</Operator> <Value>{{value}}</Value>',
  'search.operator.number-lte.name': '小於或等於',
  'search.operator.number-not-equal.description':
    '<Field/> <Operator>不是</Operator> <Value>{{value}}</Value>',
  'search.operator.number-not-equal.name': '不是',
  'search.operator.number-range.description':
    '<Field/> <Operator>介於</Operator> <Value>{{from}} → {{to}}</Value>',
  'search.operator.number-range.name': '介於',
  'search.operator.portable-text-contains.description':
    '<Field/> <Operator>包含</Operator> <Value>{{value}}</Value>',
  'search.operator.portable-text-contains.name': '包含',
  'search.operator.portable-text-equal.description':
    '<Field/> <Operator>是</Operator> <Value>{{value}}</Value>',
  'search.operator.portable-text-equal.name': '是',
  'search.operator.portable-text-not-contains.description':
    '<Field/> <Operator>不包含</Operator> <Value>{{value}}</Value>',
  'search.operator.portable-text-not-contains.name': '不包含',
  'search.operator.portable-text-not-equal.description':
    '<Field/> <Operator>不是</Operator> <Value>{{value}}</Value>',
  'search.operator.portable-text-not-equal.name': '不是',
  'search.operator.reference-asset-file.description':
    '<Field/> <Operator>→</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-asset-file.name': '檔案',
  'search.operator.reference-asset-image.description':
    '<Field/> <Operator>→</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-asset-image.name': '圖片',
  'search.operator.reference-document.description':
    '<Field/> <Operator>→</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-document.name': '文件',
  'search.operator.reference-equal.description':
    '<Field/> <Operator>是</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-equal.name': '是',
  'search.operator.reference-not-equal.description':
    '<Field/> <Operator>不是</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-not-equal.name': '不是',
  'search.operator.slug-contains.description':
    '<Field/> <Operator>包含</Operator> <Value>{{value}}</Value>',
  'search.operator.slug-contains.name': '包含',
  'search.operator.slug-equal.description':
    '<Field/> <Operator>是</Operator> <Value>{{value}}</Value>',
  'search.operator.slug-equal.name': '是',
  'search.operator.slug-not-contains.description':
    '<Field/> <Operator>不包含</Operator> <Value>{{value}}</Value>',
  'search.operator.slug-not-contains.name': '不包含',
  'search.operator.slug-not-equal.description':
    '<Field/> <Operator>不是</Operator> <Value>{{value}}</Value>',
  'search.operator.slug-not-equal.name': '不是',
  'search.operator.string-contains.description':
    '<Field/> <Operator>包含</Operator> <Value>{{value}}</Value>',
  'search.operator.string-contains.name': '包含',
  'search.operator.string-equal.description':
    '<Field/> <Operator>是</Operator> <Value>{{value}}</Value>',
  'search.operator.string-equal.name': '是',
  'search.operator.string-list-equal.description':
    '<Field/> <Operator>是</Operator> <Value>{{value}}</Value>',
  'search.operator.string-list-equal.name': '是',
  'search.operator.string-list-not-equal.description':
    '<Field/> <Operator>不是</Operator> <Value>{{value}}</Value>',
  'search.operator.string-list-not-equal.name': '不是',
  'search.operator.string-not-contains.description':
    '<Field/> <Operator>不包含</Operator> <Value>{{value}}</Value>',
  'search.operator.string-not-contains.name': '不包含',
  'search.operator.string-not-equal.description':
    '<Field/> <Operator>不是</Operator> <Value>{{value}}</Value>',
  'search.operator.string-not-equal.name': '不是',
  /** Label for the "Best match" search ordering type */
  'search.ordering.best-match-label': '最相符',
  /** Label for the "Created: Oldest first" search ordering type */
  'search.ordering.created-ascending-label': '創建時間：最早的在前',
  /** Label for the "Created: Newest first" search ordering type */
  'search.ordering.created-descending-label': '創建時間：最新的在前',
  /** Label for the "Updated: Oldest first" search ordering type */
  'search.ordering.updated-ascending-label': '更新時間：最早的在前',
  /** Label for the "Updated: Newest first" search ordering type */
  'search.ordering.updated-descending-label': '更新時間：最新的在前',
  /** Placeholder text for the global search input field */
  'search.placeholder': '搜索',
  /** Accessibility label for the recent searches section, shown when no valid search terms has been given */
  'search.recent-searches-aria-label': '最近的搜索',
  /** Label/heading shown for the recent searches section */
  'search.recent-searches-label': '最近的搜索',
  /** Accessibility label for the search results section, shown when the user has typed valid terms */
  'search.search-results-aria-label': '搜索結果',

  /** Accessibility label for the navbar status button */
  'status-button.aria-label': '配置狀態',

  'time-zone.action.search-for-timezone-placeholder': '搜索城市或時區',
  'time-zone.action.select-local-time-zone': '選擇本地時區',
  'time-zone.dialog-info.content-releases': '選擇的時區將改變內容發布中的日期表示方式。',
  'time-zone.dialog-info.input': '所選時區只會變更此文件中這個輸入欄位的日期顯示方式。',
  'time-zone.dialog-info.scheduled-publishing': '選擇的時區將改變排程中的日期表示方式。',
  'time-zone.local-time': '本地時間',
  'time-zone.time-zone': '時區',
  /**
   * Tooltip content for the time zone dialog
   * @deprecated no longer in use
   */
  'time-zone.time-zone-tooltip-content-releases': '在 {{alternativeName}} GMT{{offset}} 顯示發布',
  'time-zone.time-zone-tooltip-input':
    '在 {{alternativeName}} GMT{{offset}} 顯示 <em>{{title}}</em>',
  /**
   * Tooltip content for the time zone dialog
   * @deprecated no longer in use
   */
  'time-zone.time-zone-tooltip-scheduled-publishing':
    '在 {{alternativeName}} GMT{{offset}} 顯示排程',

  /** Title for the changes tooltip in the history inspector*/
  'timeline.changes.title': '更改者',
  /** Description for error when the timeline for the given document can't be loaded */
  'timeline.error.load-document-changes-description': '文件歷史交易未受影響。',
  /** Title for error when the timeline for the given document can't be loaded */
  'timeline.error.load-document-changes-title': '檢索文件更改時發生錯誤。',
  /** Description for error when the timeline for the given document can't be loaded */
  'timeline.error.load-document-changes-version-description':
    '透過 Studio 設定啟用事件 API，即可檢視文件歷史。',
  /** Title for error when the timeline for the given version document can't be loaded */
  'timeline.error.load-document-changes-version-title': '版本文件的歷史記錄僅通過事件 API 提供。',
  /** Error description for when the document doesn't have history */
  'timeline.error.no-document-history-description': '更改文件內容時，文件版本將出現在此選單中。',
  /** Error title for when the document doesn't have history */
  'timeline.error.no-document-history-title': '沒有文件歷史',
  /** Error prompt when revision cannot be loaded */
  'timeline.error.unable-to-load-revision': '無法讀取修訂版',
  /** Label for when the timeline item is the latest in the history */
  'timeline.latest': '最新',
  /** Label for latest revision for timeline menu dropdown */
  'timeline.latest-revision': '最新修訂',
  /**
   * Label for latest revision for timeline menu dropdown
   * @deprecated as of `v3.47.0` `timeline.latest-revision` should be used instead. Note: _usage_ of this key is deprecated, but Studios on `< v3.47.0` still require this key to be _defined_
   * */
  'timeline.latest-version': '最新版本',
  /** The aria-label for the list of revisions in the timeline */
  'timeline.list.aria-label': '文件修訂版',
  /** Label for loading history */
  'timeline.loading-history': '正在讀取歷史記錄…',
  'timeline.no-previous-events': '沒有以前的事件',
  /** Label shown in review changes timeline when a document has been created */
  'timeline.operation.created': '創建',
  /** Label shown in review changes timeline when a document has been created, with a timestamp */
  'timeline.operation.created_timestamp': '創建時間：{{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document was initially created */
  'timeline.operation.created-initial': '創建',
  /** Label shown in review changes timeline when a document was initially created, with a timestamp */
  'timeline.operation.created-initial_timestamp': '創建時間：{{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document has been deleted */
  'timeline.operation.deleted': '已刪除',
  /** Label shown in review changes timeline when a document has been deleted, with a timestamp */
  'timeline.operation.deleted_timestamp': '刪除時間：{{timestamp, datetime}}',
  /** Label shown in review changes timeline when a draft document has been created*/
  'timeline.operation.draft-created': '草稿已創建',
  /** Label shown in review changes timeline when a draft document has been created, with a timestamp */
  'timeline.operation.draft-created_timestamp': '草稿創建時間：{{timestamp, datetime}}',
  /** Label shown in review changes timeline when a draft has been discarded */
  'timeline.operation.draft-discarded': '已捨棄草稿',
  /** Label shown in review changes timeline when a draft has been discarded, with a timestamp */
  'timeline.operation.draft-discarded_timestamp': '捨棄草稿時間：{{timestamp, datetime}}',
  /** Label shown in review changes timeline when a draft has been edited */
  'timeline.operation.edited-draft': '編輯',
  /** Label shown in review changes timeline when a draft has been edited, with a timestamp */
  'timeline.operation.edited-draft_timestamp': '編輯時間：{{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document has been edited live */
  'timeline.operation.edited-live': '即時編輯',
  /** Label shown in review changes timeline when a document has been edited live, with a timestamp */
  'timeline.operation.edited-live_timestamp': '即時編輯時間：{{timestamp, datetime}}',
  /** Label shown in review changes timeline event when transactions have been deleted by retention policy */
  'timeline.operation.history-cleared': '由保留政策刪除',
  /** Label shown in review changes timeline when a document was published */
  'timeline.operation.published': '已發布',
  /** Label shown in review changes timeline when a document was published, with a timestamp */
  'timeline.operation.published_timestamp': '已發布：{{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document was unpublished */
  'timeline.operation.unpublished': '未發布',
  /** Label shown in review changes timeline when a document was unpublished, with a timestamp */
  'timeline.operation.unpublished_timestamp': '未發布：{{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document version has been created */
  'timeline.operation.version-created': '版本已創建',
  /** Label shown in review changes timeline when a document version has been created, with a timestamp */
  'timeline.operation.version-created_timestamp': '版本創建時間：{{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document version has been discarded */
  'timeline.operation.version-discarded': '版本已捨棄',
  /** Label shown in review changes timeline when a document version has been discarded, with a timestamp */
  'timeline.operation.version-discarded_timestamp': '版本捨棄時間：{{timestamp, datetime}}',
  /**
   * Label for determining since which version the changes for timeline menu dropdown are showing.
   * Receives the time label as a parameter (`timestamp`).
   */
  'timeline.since': '自：{{timestamp, datetime}}',
  /** Label for missing change version for timeline menu dropdown are showing */
  'timeline.since-version-missing': '自：未知版本',

  /** Aria label for the action buttons in the PTE toolbar */
  'toolbar.portable-text.action-button-aria-label': '{{action}}',

  /** Accessibility label for the breadcrumb menu */
  'tree-editing-dialog.breadcrumbs.menu': '導覽選單',
  /** Title placeholder for search input in array of objects */
  'tree-editing-dialog.search-placeholder': '搜索',
  /** Menu aria label for the search menu */
  'tree-editing-dialog.search.menu-label': '搜索選單',
  /** Title label for when no search results are found on the tree of objects */
  'tree-editing-dialog.search.no-results-title': '未找到結果',
  /** Label to close the sidebar */
  'tree-editing-dialog.sidebar.action.close': '關閉側邊欄',
  /** Collapse label the menu item in the sidebar  */
  'tree-editing-dialog.sidebar.action.collapse': '摺疊',
  /** Label to close the dialog */
  'tree-editing-dialog.sidebar.action.done': '完成',
  /** Exapnd label the menu item in the sidebar  */
  'tree-editing-dialog.sidebar.action.expand': '展開',
  /** Label to open the sidebar */
  'tree-editing-dialog.sidebar.action.open': '打開側邊欄',

  /** Label for action to claim a project created through unauthenticated provisioning */
  'user-menu.action.claim-project': '認領此專案',
  /** Label for button showing the free trial days left */
  'user-menu.action.free-trial_other': '試用期還剩 {{count}} 天',
  /** Label for the button showed after trial ended */
  'user-menu.action.free-trial-finished': '從免費版升級',
  /** Label for action to invite members to the current sanity project */
  'user-menu.action.invite-members': '邀請成員',
  /** Accessibility label for action to invite members to the current sanity project */
  'user-menu.action.invite-members-aria-label': '邀請成員',
  /** Label for action to manage the current sanity project */
  'user-menu.action.manage-project': '管理項目',
  /** Accessibility label for the action to manage the current project */
  'user-menu.action.manage-project-aria-label': '管理項目',
  /** Tooltip helper text when portable text annotation is disabled for empty block*/
  'user-menu.action.portable-text.annotation-disabled_empty-block': '不能對空白塊應用 {{name}}',
  /** Tooltip helper text when portable text annotation is disabled for multiple blocks */
  'user-menu.action.portable-text.annotation-disabled_multiple-blocks': '不能對多個塊應用 {{name}}',
  /** Label for action to sign out of the current sanity project */
  'user-menu.action.sign-out': '登出',
  /** Title for appearance section for the current studio (dark / light / system scheme) */
  'user-menu.appearance-title': '外觀',
  /** Label for close menu button for user menu */
  'user-menu.close-menu': '關閉選單',
  /** Description for using the "dark theme" in the appearance user menu */
  'user-menu.color-scheme.dark-description': '使用深色外觀',
  /** Title for using the "dark theme" in the appearance user menu */
  'user-menu.color-scheme.dark-title': '深色',
  /** Description for using the "light theme" in the appearance user menu */
  'user-menu.color-scheme.light-description': '使用淺色外觀',
  /** Title for using the "light theme" in the appearance user menu */
  'user-menu.color-scheme.light-title': '淺色',
  /** Description for using "system apparence" in the appearance user menu */
  'user-menu.color-scheme.system-description': '使用系統外觀',
  /** Title for using system apparence in the appearance user menu */
  'user-menu.color-scheme.system-title': '系統',
  /** Title for locale section for the current studio */
  'user-menu.locale-title': '語言',
  /** Label for tooltip to show which provider the currently logged in user is using */
  'user-menu.login-provider': '已使用{{providerTitle}}登入',
  /** Label for open menu button for user menu */
  'user-menu.open-menu': '開啟選單',

  /** Placeholder of every search field that filters variant definitions: the Variants overview and the variant creation form's picker */
  'variants.definitions.search.placeholder': '搜尋變體定義…',
  /** In a list of variant definitions, the heading above the ones the document has a version in, with how many */
  'variants.definitions.section.of-document': undefined, // 'Variants of this document ({{count}})'
  /** In a list of variant definitions, the heading above the ones the document has no version in yet */
  'variants.definitions.section.other': '其他變體',

  /** Label for other users' agent bundle versions */
  'version.agent-bundle.agent-changes': 'Agent 變更',
  /** Label for the current user's agent bundle versions */
  'version.agent-bundle.proposed-changes': '建議的變更',

  /**
   * Label for action to add a workspace (currently a developer-oriented action, as this will
   * lead to the documentation on workspace configuration)
   */
  'workspaces.action.add-workspace': '新增工作區',
  /**
   * Label for action to choose a different workspace, in the case where you are not logged in,
   * have selected a workspace, and are faced with the authentication options for the selected
   * workspace. In other words, label for the action shown when you have reconsidered which
   * workspace to authenticate in.
   */
  'workspaces.action.choose-another-workspace': '選擇另一個工作區',
  /** Label for title to switch workspace before workspaces are listed */
  'workspaces.action.switch-workspace': '切換工作區',
  /** Label for heading that indicates that you can choose your workspace */
  'workspaces.choose-your-workspace-label': '選擇您的工作區',
  /** Label for the workspace menu */
  'workspaces.select-workspace-aria-label': '選擇工作區',
  /** Button label for opening the workspace switcher */
  'workspaces.select-workspace-label': '選擇工作區',
  /** Tooltip for the workspace menu */
  'workspaces.select-workspace-tooltip': '選擇工作區',
  /** Title for Workplaces dropdown menu */
  'workspaces.title': '工作區',
})
