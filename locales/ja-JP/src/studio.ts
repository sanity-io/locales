import {removeUndefinedLocaleResources} from 'sanity'

export default removeUndefinedLocaleResources({
  /** "Configuration issue" header */
  'about-dialog.configuration-issue.header': '構成の問題が検出されました',
  /** Message shown if sanity.cli.ts is missing deployment.appId */
  'about-dialog.configuration-issue.missing-appid':
    '自動更新が有効ですが、<code>sanity.cli.ts</code>に<code>deployment.appId</code>が設定されていません。このStudioは<strong>最新</strong>チャンネルに対して更新しています。',
  /** "View documentation" link for auto-updating studios */
  'about-dialog.configuration-issue.missing-appid.view-documentation': 'ドキュメントを見る',
  /** "Disabled" status for auto-updates in About-dialog */
  'about-dialog.version-info.auto-updates.disabled': '無効',
  /** "Enabled" status for auto-updates in About-dialog */
  'about-dialog.version-info.auto-updates.enabled': '有効',
  /** @deprecated "Auto Updates" status header in About-dialog */
  'about-dialog.version-info.auto-updates.header': '自動更新',
  /** "How to enable" next to Disabled state for Auto updates in version info dialog */
  'about-dialog.version-info.auto-updates.how-to-enable': '有効にする方法',
  /** "Manage version" link text */
  'about-dialog.version-info.auto-updates.manage-version': 'バージョンを管理する',
  /** Text displayed on the "Copy to clipboard"-button after clicked */
  'about-dialog.version-info.copy-to-clipboard-button.copied-text':
    'クリップボードにコピーしました。貼り付けをお楽しみください！',
  /** "Copy to Clipboard" button text for copying version details from About-dialog */
  'about-dialog.version-info.copy-to-clipboard-button.text': 'クリップボードにコピー',
  /** "Current version" header in version info dialog  */
  'about-dialog.version-info.current-version.header': '現在のバージョン',
  /** Deprecation warning in About-dialog: the running (or pinned) version is deprecated */
  'about-dialog.version-info.deprecated.current': undefined, // 'v{{version}} has been deprecated and should no longer be used.'
  /** Deprecation warning in About-dialog: header */
  'about-dialog.version-info.deprecated.header': undefined, // 'Deprecated version'
  /** Deprecation warning in About-dialog: what to do when the studio is auto-updating but pinned to the deprecated version */
  'about-dialog.version-info.deprecated.next-step.pinned': undefined, // 'This Studio is pinned to a deprecated version. Choose a different version in Manage.'
  /** Deprecation warning in About-dialog: what to do when the studio is not auto-updating */
  'about-dialog.version-info.deprecated.next-step.upgrade': undefined, // 'Update the sanity package to a newer version and redeploy the Studio.'
  /** Deprecation warning in About-dialog: link to the upgrade guide for studios that are not auto-updating */
  'about-dialog.version-info.deprecated.next-step.upgrade.learn-how': undefined, // 'Learn how to update'
  /** Deprecation warning in About-dialog: the reason given when the version was deprecated */
  'about-dialog.version-info.deprecated.reason': undefined, // 'Reason: {{reason}}'
  /** @deprecated "How to upgrade" link text */
  'about-dialog.version-info.how-to-upgrade': 'アップグレード方法',
  /** "Latest version" header in version info dialog */
  'about-dialog.version-info.latest-version.header': '最新バージョン',
  /** Info text when auto updates is enabled and a new version is available */
  'about-dialog.version-info.new-auto-update-version-available': '新しいバージョンが利用可能です',
  /** "New version" header in version info dialog - Note that this is not necessary a *higher* version compared to current:
   *  It's a new version configured for auto updates which in some cases could even be a version below current  */
  'about-dialog.version-info.new-version.text': '新しいバージョン',
  /** "Reload"-button when auto updates is enabled and a new version is available */
  'about-dialog.version-info.reload': 'リロード',
  /** "Reload to update"-tooltip when auto updates is enabled and a new version is available */
  'about-dialog.version-info.reload-to-update': 'Studioをリロードして更新',
  /** "Deprecated" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.deprecated': undefined, // 'Deprecated'
  /** "Development" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.development': '開発',
  /** "New version available" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.new-version-available': '新しいバージョンが利用可能です',
  /** "Prerelease" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.prerelease': 'プレリリース',
  /** "Up to date" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.up-to-date': '最新の状態です',
  /** @deprecated "Up to date" status in About-dialog */
  'about-dialog.version-info.up-to-date': '最新の状態です',
  /** "Upgrade"-button text */
  'about-dialog.version-info.update-button.text': '更新',
  /** "Upgrade"-button tooltip text */
  'about-dialog.version-info.update-button.tooltip': 'Sanity Studioの更新方法を学ぶ',
  /** "User agent" header in About-dialog */
  'about-dialog.version-info.user-agent.header': 'ユーザーエージェント',
  /** "View on GitHub" link from version info dialog */
  'about-dialog.version-info.view-on-github': 'GitHubで見る',

  /** The text used in the tooltip shown in the dialog close button */
  'announcement.dialog.close': '閉じる',
  /** Aria label to be used in the dialog close button */
  'announcement.dialog.close-label': 'ダイアログを閉じる',
  /**Text to be used in the tooltip in the button in the studio announcement card */
  'announcement.floating-button.dismiss': '閉じる',
  /**Aria label to be used in the floating button in the studio announcement card, to dismiss the card */
  'announcement.floating-button.dismiss-label': 'アナウンスを消す',
  /**Aria label to be used in the floating button in the studio announcement card */
  'announcement.floating-button.open-label': 'アナウンスを開く',

  /** Menu item for deleting the asset */
  'asset-source.asset-list.menu.delete': '削除',
  /** Menu item for showing where a particular asset is used */
  'asset-source.asset-list.menu.show-usage': '使用状況を表示',
  /** Header in usage dialog for file assets */
  'asset-source.asset-usage-dialog.header_file': 'ファイルを使用しているドキュメント',
  /** Header in usage dialog for image assets */
  'asset-source.asset-usage-dialog.header_image': '画像を使用しているドキュメント',
  /** Text shown in usage dialog when loading documents using the selected asset */
  'asset-source.asset-usage-dialog.loading': '読み込み中…',
  /** Browse button text */
  'asset-source.browse-button.text': '選択',
  /** Text for cancel action in delete-asset dialog */
  'asset-source.delete-dialog.action.cancel': 'キャンセル',
  /** Text for "confirm delete" action in delete-asset dialog */
  'asset-source.delete-dialog.action.delete': '削除',
  /** Dialog header for delete-asset dialog when deleting a file */
  'asset-source.delete-dialog.header_file': 'ファイルを削除',
  /** Dialog header for delete-asset dialog when deleting an image */
  'asset-source.delete-dialog.header_image': '画像を削除',
  /** Text shown in delete dialog when loading documents using the selected asset */
  'asset-source.delete-dialog.loading': '読み込み中…',
  /** Message confirming to delete *named* file */
  'asset-source.delete-dialog.usage-list.confirm-delete-file_named':
    'ファイル<strong>{{filename}}}</strong>とそのメタデータを削除しようとしています。よろしいですか？',
  /** Message confirming to delete *unnamed* file */
  'asset-source.delete-dialog.usage-list.confirm-delete-file_unnamed':
    'ファイルとそのメタデータを削除しようとしています。よろしいですか？',
  /** Message confirming to delete *named* image */
  'asset-source.delete-dialog.usage-list.confirm-delete-image_named':
    '画像 <strong>{{filename}}</strong> とそのメタデータを削除しようとしています。よろしいですか？',
  /** Message confirming to delete *unnamed* image */
  'asset-source.delete-dialog.usage-list.confirm-delete-image_unnamed':
    '画像とそのメタデータを削除しようとしています。よろしいですか？',
  /** Alt text showing on image preview in delete asset dialog  */
  'asset-source.delete-dialog.usage-list.image-preview-alt': '画像のプレビュー',
  /** Warning message showing when *named* file can't be deleted because it is in use */
  'asset-source.delete-dialog.usage-list.warning-file-is-in-use_named':
    '{{filename}}は使用中のため削除できません。このファイルを削除するには、まずすべての使用を取り除く必要があります。',
  /** Warning message showing when *unnamed* file can't be deleted because it is in use */
  'asset-source.delete-dialog.usage-list.warning-file-is-in-use_unnamed':
    'このファイルは使用中のため削除できません。削除するには、まずすべての使用を取り除く必要があります。',
  /** Warning message showing when *named* image can't be deleted because it is in use */
  'asset-source.delete-dialog.usage-list.warning-image-is-in-use_named':
    '{{filename}}は使用中のため削除できません。この画像を削除するには、まずすべての使用を取り除く必要があります。',
  /** Warning message showing when *unnamed* image can't be deleted because it is in use */
  'asset-source.delete-dialog.usage-list.warning-image-is-in-use_unnamed':
    'この画像は使用中のため削除できません。削除するには、まずすべての使用を取り除く必要があります。',
  /** Text shown when the list of assets only include a specific set of types */
  'asset-source.dialog.accept-message':
    '承認されたタイプのアセットのみ表示: <strong>{{acceptTypes}}</strong>',
  /** Select asset dialog cancel-button */
  'asset-source.dialog.button.cancel': 'キャンセル',
  /** Select asset dialog select-button */
  'asset-source.dialog.button.select': '選択',
  /** Fallback title of the select asset dialog for files, when the input provides none */
  'asset-source.dialog.default-title_file': undefined, // 'Select file'
  /** Fallback title of the select asset dialog for images, when the input provides none */
  'asset-source.dialog.default-title_image': undefined, // 'Select image'
  /** Fallback title of the select asset dialog for videos, when the input provides none */
  'asset-source.dialog.default-title_video': undefined, // 'Select video'
  /** Keys shared between both image asset source and file asset source */
  /** Insert asset error */
  'asset-source.dialog.insert-asset-error':
    'アセットの挿入エラー。詳細はコンソールを参照してください。',
  /** Toast title shown when the list of assets failed to load */
  'asset-source.dialog.load-error': 'アセットの読み込みに失敗しました',
  /** Select asset dialog load more items */
  'asset-source.dialog.load-more': 'もっと読み込む',
  /** Text shown when selecting a file but there's no files to select from
   * @deprecated no longer in use
   */
  'asset-source.dialog.no-assets_file': 'ファイルがありません',
  /** Text shown when selecting an image but there's no images to select from
   * @deprecated no longer in use
   */
  'asset-source.dialog.no-assets_image': '画像がありません',
  'asset-source.file.asset-list.action.delete.disabled-cannot-delete-current-file':
    '現在選択されているファイルは削除できません',
  'asset-source.file.asset-list.action.delete.text': '削除',
  'asset-source.file.asset-list.action.delete.title': 'ファイルを削除',
  'asset-source.file.asset-list.action.select-file.title': 'ファイル {{filename}} を選択',
  'asset-source.file.asset-list.action.show-usage.title': '使用状況を表示',
  'asset-source.file.asset-list.delete-failed': 'ファイルを削除できませんでした',
  'asset-source.file.asset-list.delete-successful': 'ファイルが削除されました',
  'asset-source.file.asset-list.header.date-added': '追加日',
  /** File asset source */
  'asset-source.file.asset-list.header.filename': 'ファイル名',
  'asset-source.file.asset-list.header.size': 'サイズ',
  'asset-source.file.asset-list.header.type': 'タイプ',
  /** Text displayed on button or menu invoking the file asset source */
  'asset-source.file.title': 'アップロードされたファイル',
  'asset-source.image.asset-list.delete-failed': '画像を削除できませんでした',
  /** Image asset source */
  'asset-source.image.asset-list.delete-successful': '画像が削除されました',
  /** Text displayed on button or menu invoking the image asset source */
  'asset-source.image.title': 'アップロードされた画像',
  /** Built in asset source usage texts */
  'asset-source.usage-list.documents-using-file_named_one':
    'ファイル<code>{{filename}}</code>を使用しているドキュメントが1つあります',
  'asset-source.usage-list.documents-using-file_named_other':
    'ファイル<code>{{filename}}</code>を使用しているドキュメントが{{count}}件あります',
  /** Text shown in usage dialog for a file asset when there are zero, one or more documents using the *named* file **/
  'asset-source.usage-list.documents-using-file_named_zero':
    'ファイル<code>{{filename}}</code>を使用しているドキュメントはありません',
  'asset-source.usage-list.documents-using-file_unnamed_one':
    '1つのドキュメントがこのファイルを使用しています',
  'asset-source.usage-list.documents-using-file_unnamed_other':
    '{{count}}つのドキュメントがこのファイルを使用しています',
  /** Text shown in usage dialog for a file asset when there are zero, one or more documents using the *unnamed* file **/
  'asset-source.usage-list.documents-using-file_unnamed_zero':
    'このファイルを使用しているドキュメントはありません',
  'asset-source.usage-list.documents-using-image_named_one':
    '画像<code>{{filename}}</code>を使用しているドキュメントが1つあります',
  'asset-source.usage-list.documents-using-image_named_other':
    '画像<code>{{filename}}</code>を使用しているドキュメントが{{count}}件あります',
  /** Text shown in usage dialog for an image asset when there are zero, one or more documents using the *named* image **/
  'asset-source.usage-list.documents-using-image_named_zero':
    '画像<code>{{filename}}</code>を使用しているドキュメントはありません',
  'asset-source.usage-list.documents-using-image_unnamed_one':
    'この画像を使用しているドキュメントが1つあります',
  'asset-source.usage-list.documents-using-image_unnamed_other':
    'この画像を使用しているドキュメントが{{count}}件あります',
  /** Text shown in usage dialog for an image asset when there are zero, one or more documents using the *unnamed* image **/
  'asset-source.usage-list.documents-using-image_unnamed_zero':
    'この画像を使用しているドキュメントはありません',

  /** Common (all) Asset Source texts. Note that all translation keys starting with 'asset-source.' is for the built in asset source. */
  'asset-sources.common.uploader.upload-failed.description': '詳細はコンソールを参照してください。',
  'asset-sources.common.uploader.upload-failed.title': 'アップロードに失敗しました',
  /** Warning shown when an uploaded file already exists in the selected asset source */
  'asset-sources.common.warning.file-already-exist.description': undefined, // 'Using the existing file found in this source.'
  'asset-sources.common.warning.file-already-exist.title': undefined, // 'File: \'{{filename}}\' already exists'
  /** Menu Items for Dataset Asset Source (will be replaced with workspace name by default) */
  'asset-sources.dataset.file.title': 'ワークスペースファイル',
  'asset-sources.dataset.image.title': 'ワークスペース画像',
  /** Accessible label for the button that closes a federated (workbench-brokered) asset source dialog */
  'asset-sources.federated.dialog.close-label': undefined, // 'Close dialog'
  /** Error message shown when a federated (workbench-brokered) asset source view fails to load */
  'asset-sources.federated.error.unavailable': undefined, // 'This asset source failed to load. Close the dialog and try again.'
  /** Error messages for the Media Library Asset Source  */
  'asset-sources.media-library.error.library-could-not-be-resolved':
    'このプロジェクトのメディアライブラリを解決しようとして何か問題が発生しました。',
  /** Error message shown when no media library has been provisioned for the current organization */
  'asset-sources.media-library.error.no-media-library-provisioned':
    'この組織にはメディアライブラリが提供されていません。',
  /** Menu Items for Media Library Asset Source */
  'asset-sources.media-library.file.title': 'メディアライブラリ',
  'asset-sources.media-library.image.title': 'メディアライブラリ',
  /** Done button text */
  'asset-sources.media-library.open-in-source-dialog.button.done': '完了',
  /** Select new asset button text with target title */
  'asset-sources.media-library.open-in-source-dialog.button.select-new-asset':
    '「{{targetTitle}}」の新しいアセットを選択',
  'asset-sources.media-library.open-in-source-dialog.button.select-new-asset-fallback':
    '新しいアセットを選択',
  /** Title for the open in source dialog */
  'asset-sources.media-library.open-in-source-dialog.title': 'アセットを編集',
  /** Fallback title of the Media Library select dialog for files, when the input provides none */
  'asset-sources.media-library.select-dialog.title_file': undefined, // 'Selecting file for {{targetTitle}}'
  /** Fallback title of the Media Library select dialog for images, when the input provides none */
  'asset-sources.media-library.select-dialog.title_image': undefined, // 'Selecting image for {{targetTitle}}'
  /** Fallback title of the Media Library select dialog for videos, when the input provides none */
  'asset-sources.media-library.select-dialog.title_video': undefined, // 'Selecting video for {{targetTitle}}'
  /** Title for the upload dialog (component mode) */
  'asset-sources.media-library.upload-dialog.title': 'メディアライブラリにアップロード',

  /** Banner shown on a document when the selected release has been archived */
  'banners.archived-release-banner.text': undefined, // 'The \'<strong>{{title}}</strong>\' release has been archived.'
  /** Label when a release has been deleted by a different user */
  'banners.deleted-bundle-banner.text': "リリース '<strong>{{title}}</strong>' が削除されました。",

  /** Action message for navigating to next month */
  'calendar.action.go-to-next-month': '次の月へ',
  /** Action message for navigating to next year */
  'calendar.action.go-to-next-year': '次の年へ',
  /** Action message for navigating to previous month */
  'calendar.action.go-to-previous-month': '前の月へ',
  /** Action message for navigating to previous year */
  'calendar.action.go-to-previous-year': '前の年へ',
  'calendar.action.go-to-today': '今日',
  'calendar.action.go-to-today-aria-label': '今日に移動',
  'calendar.action.go-to-tomorrow': '明日',
  'calendar.action.go-to-yesterday': '昨日',
  /** Label for switch that controls whether or not to include time in given timestamp */
  'calendar.action.include-time-label': '時間を含む',
  /** Action message for selecting the time */
  'calendar.action.select-time': '時間を選択',
  /** Action message for setting to the current time */
  'calendar.action.set-to-current-time': '現在の時刻に設定',
  /** Label for selecting an hour preset. Receives a `time` param as a string on hh:mm format and a `date` param as a Date instance denoting the preset date */
  'calendar.action.set-to-time-preset': '{{time}}の{{date, datetime}}に設定',
  /** Aria label for button to open date picker */
  'calendar.button.aria-label': 'カレンダーを開く',
  /** Tooltip content for button to open datetime input */
  'calendar.button.tooltip-text': '日付を選択',
  /** Error message displayed in calendar when entered date is not the correct format */
  'calendar.error.must-be-in-format':
    '<Emphasis>{{exampleDate}}</Emphasis>の形式でなければなりません',
  /** Month name for April */
  'calendar.month-names.april': '4月',
  /** Month name for August */
  'calendar.month-names.august': '8月',
  /** Month name for December */
  'calendar.month-names.december': '12月',
  /** Month name for February */
  'calendar.month-names.february': '2月',
  /** Month name for January */
  'calendar.month-names.january': '1月',
  /** Month name for July */
  'calendar.month-names.july': '7月',
  /** Month name for June */
  'calendar.month-names.june': '6月',
  /** Month name for March */
  'calendar.month-names.march': '3月',
  /** Month name for May */
  'calendar.month-names.may': '5月',
  /** Month name for November */
  'calendar.month-names.november': '11月',
  /** Month name for October */
  'calendar.month-names.october': '10月',
  /** Month name for September */
  'calendar.month-names.september': '9月',
  /** Short weekday name for Friday */
  'calendar.weekday-names.short.friday': '金',
  /** Short weekday name for Monday */
  'calendar.weekday-names.short.monday': '月',
  /** Short weekday name for Saturdayday */
  'calendar.weekday-names.short.saturday': '土',
  /** Short weekday name for Sunday */
  'calendar.weekday-names.short.sunday': '日',
  /** Short weekday name for Thursday */
  'calendar.weekday-names.short.thursday': '木',
  /** Short weekday name for Tuesday */
  'calendar.weekday-names.short.tuesday': '火',
  /** Short weekday name for Wednesday */
  'calendar.weekday-names.short.wednesday': '水',

  /** Label for the close button label in Review Changes pane */
  'changes.action.close-label': '変更レビューを閉じる',
  /** Cancel label for revert button prompt action */
  'changes.action.revert-all-cancel': 'キャンセル',
  /** Revert all confirm label for revert button action - used on prompt button + review changes pane */
  'changes.action.revert-all-confirm': 'すべてを元に戻す',
  /** Prompt for reverting all changes in document in Review Changes pane. Includes a count of changes. */
  'changes.action.revert-all-description': 'すべての{{count}}変更を元に戻してもよろしいですか？',
  /** Prompt for confirming revert change (singular) label for field change action */
  'changes.action.revert-changes-confirm-change_one': '変更を元に戻す',
  /** Revert for confirming revert (plural) label for field change action */
  'changes.action.revert-changes-confirm-change_other': '変更を元に戻す',
  /** Prompt for reverting changes for a field change */
  'changes.action.revert-changes-description': '変更を元に戻してもよろしいですか？',
  /** Prompt for reverting changes for a group change, eg multiple changes */
  'changes.action.revert-changes-description_one': '変更を元に戻してもよろしいですか？',
  /** Label for when the action of the change was to set something that was previously empty, eg a field was given a value, an array item was added, an asset was selected or similar */
  'changes.added-label': '追加されました',
  /** Array diff: An item was added in a given position (`{{position}}`) */
  'changes.array.item-added-in-position': '位置{{position}}に追加されました',
  'changes.array.item-moved_down_one': '位置を{{count}}つ下に移動しました',
  'changes.array.item-moved_down_other': '位置を{{count}}つ下に移動しました',
  /**
   * Array diff: An item was moved within the array.
   * Receives `{{count}}` representing number of positions it moved.
   * Context is the direction of the move, either `up` or `down`.
   */
  'changes.array.item-moved_up_one': '位置を{{count}}つ上に移動しました',
  'changes.array.item-moved_up_other': '位置を{{count}}つ上に移動しました',
  /** Array diff: An item was removed from a given position (`{{position}}`) */
  'changes.array.item-removed-from-position': '位置{{position}}から削除されました',
  /** Accessibility label for the "change bar" shown when there are edits on a field-level */
  'changes.change-bar.aria-label': '変更をレビュー',
  /** Label for when the action of the change was _not_ an add/remove, eg a text field changed value, an image was changed from one asset to another or similar */
  'changes.changed-label': '変更されました',
  /** Label and text for tooltip that indicates the authors of the changes */
  'changes.changes-by-author': '変更者',
  /** Additional text shown in development mode when a diff component crashes during rendering */
  'changes.error-boundary.developer-info': '詳細は開発者コンソールを確認してください',
  /** Text shown when a diff component crashes during rendering, triggering the error boundary */
  'changes.error-boundary.title': 'このフィールドの変更をレンダリング中にエラーが発生しました',
  'changes.error-description': 'このドキュメントの変更を読み込むことができません。',
  /** Error title when changes could not be loaded */
  'changes.error-title': '何か問題が発生しました',
  /** Error message shown when the value of a field is not the expected one */
  'changes.error.incorrect-type-message':
    '値のエラー：値のタイプは "<code>{{actualType}}</code>" ですが、期待されるタイプは "<code>{{expectedType}}</code>" です',
  /** File diff: Fallback title for the meta info section when there is no original filename to use  */
  'changes.file.meta-info-fallback-title': '無題',
  /** The base-variant mark's tooltip, before the chips naming the base variant and the compared version: "Differs from [Default] [Draft]" */
  'changes.from-base-variant.differs-from': undefined, // 'Differs from'
  /** The label displayed to indicate a document's value is different to its base variant. */
  'changes.from-base-variant.label': 'ベースバリアントから変更されました',
  /** In the comparison view, the field mark's tooltip chip naming the version the field is compared with: "Differs from [Reference]" */
  'changes.from-reference.reference': undefined, // 'Reference'
  /** Image diff: Text shown in tooltip when hovering hotspot that has changed in diff view */
  'changes.image.crop-changed': 'クロップが変更されました',
  /** Image diff: Text shown if the previous image asset was deleted (shouldn't theoretically happen) */
  'changes.image.deleted': '画像が削除されました',
  /** Image diff: Text shown if the image failed to be loaded when previewing it */
  'changes.image.error-loading-image': '画像の読み込みエラー',
  /** Image diff: Text shown in tooltip when hovering hotspot that has changed in diff view */
  'changes.image.hotspot-changed': 'ホットスポットが変更されました',
  /** Image diff: Fallback title for the meta info section when there is no original filename to use  */
  'changes.image.meta-info-fallback-title': '無題',
  /** Image diff: Text shown if no asset has been set for the field (but has metadata changes) */
  'changes.image.no-asset-set': '画像が設定されていません',
  /** Image diff: Text shown when the from/to state has/had no image */
  'changes.image.no-image-placeholder': '（画像なし）',
  /** Label for the "from" value in the change inspector */
  'changes.inspector.from-label': '元',
  /** Label for the "meta" (field path, action etc) information in the change inspector */
  'changes.inspector.meta-label': 'メタ',
  /** Label for the "to" value in the change inspector */
  'changes.inspector.to-label': '先',
  /** Loading author of change in the differences tooltip in the review changes pane */
  'changes.loading-author': '読み込み中…',
  /** Loading changes in Review Changes Pane */
  'changes.loading-changes': '変更を読み込み中…',
  /** Error message shown when the document revision could not be found */
  'changes.missing-since-document-error':
    '比較しようとしているid: <code>{{revisionId}}</code>のドキュメントリビジョンが見つかりませんでした。<Break/>これはおそらくプランの履歴保持ポリシーによるものです。<Break/>異なる<strong>From</strong>エントリを選択してください。',
  /** No Changes description in the Review Changes pane */
  'changes.no-changes-description':
    'このパネルに変更リストが表示されるように、ドキュメントを編集するか、タイムラインで古いバージョンを選択してください。',
  /** No Changes title in the Review Changes pane */
  'changes.no-changes-title': '変更はありません',
  'changes.not-selectable': 'このイベントを選択することはできません',
  /** Portable Text diff: An annotation was added */
  'changes.portable-text.annotation_added': '注釈を追加しました',
  /** Portable Text diff: An annotation was changed */
  'changes.portable-text.annotation_changed': '注釈を変更しました',
  /** Portable Text diff: An annotation was removed */
  'changes.portable-text.annotation_removed': '注釈を削除しました',
  /** Portable Text diff: An annotation was left unchanged */
  'changes.portable-text.annotation_unchanged': '注釈は変更されていません',
  /** Portable Text diff: A block changed from one style to another (eg `normal` to `h1` or similar) */
  'changes.portable-text.block-style-changed':
    'ブロックスタイルを "{{fromStyle}}" から "{{toStyle}}" に変更しました',
  /** Portable Text diff: Change formatting of text (setting/unsetting marks, eg bold/italic etc) */
  'changes.portable-text.changed-formatting': 'テキストのフォーマットを変更しました',
  /** Portable Text diff: An empty inline object is part of a change */
  'changes.portable-text.empty-inline-object': '空の {{inlineObjectType}}',
  /** Portable Text diff: An empty object is the result of adding/removing an annotation */
  'changes.portable-text.empty-object-annotation': '空の {{annotationType}}',
  /** Portable Text diff: Added a block containing no text (eg empty block) */
  'changes.portable-text.empty-text_added': '空のテキストを追加しました',
  /** Portable Text diff: Changed a block that contained no text (eg empty block) */
  'changes.portable-text.empty-text_changed': '空のテキストを変更しました',
  /** Portable Text diff: Removed a block containing no text (eg empty block) */
  'changes.portable-text.empty-text_removed': '空のテキストを削除しました',
  /** Portable Text diff: An inline object was added */
  'changes.portable-text.inline-object_added': 'インラインオブジェクトを追加しました',
  /** Portable Text diff: An inline object was changed */
  'changes.portable-text.inline-object_changed': 'インラインオブジェクトを変更しました',
  /** Portable Text diff: An inline object was removed */
  'changes.portable-text.inline-object_removed': 'インラインオブジェクトを削除しました',
  /** Portable Text diff: An inline object was left unchanged */
  'changes.portable-text.inline-object_unchanged': 'インラインオブジェクトは変更されていません',
  /** Portable Text diff: Added a chunk of text */
  'changes.portable-text.text_added': 'テキストを追加しました',
  /** Portable Text diff: Removed a chunk of text */
  'changes.portable-text.text_removed': 'テキストを削除しました',
  /** Portable Text diff: Annotation has an unknown schema type */
  'changes.portable-text.unknown-annotation-schema-type': '未知のスキーマタイプ',
  /** Portable Text diff: Inline object has an unknown schema type */
  'changes.portable-text.unknown-inline-object-schema-type': '未知のスキーマタイプ',
  /** Label for when the action of the change was a removal, eg a field was cleared, an array item was removed, an asset was deselected or similar */
  'changes.removed-label': '削除されました',
  /** Same Revision Selected description in the Review Changes pane */
  'changes.same-revision-selected-description':
    '同じ<strong>from</strong>と<strong>to</strong>のリビジョンを選択しています。変更点を比較するためには、異なるリビジョンを選択してください。',
  /** Same Revision Selected title in the Review Changes pane */
  'changes.same-revision-selected-title': '同じリビジョンが選択されました',
  /** Title for the Review Changes pane */
  'changes.title': '変更をレビュー',
  /** Shown above raw JSON diff for document fields that are not defined in the schema */
  'changes.unknown-schema-field.description':
    'このフィールドはスキーマに定義されていません。値はJSONとして表示されます。',
  /**The title that will be shown in the badge inside the events when the item is a draft */
  'changes.versions.draft': 'ドラフト',

  /** --- Common components --- */
  /** Tooltip text for context menu buttons */
  'common.context-menu-button.tooltip': 'もっと見る',
  /** Default text for dialog cancel button */
  'common.dialog.cancel-button.text': 'キャンセル',
  /** Default text for dialog confirm button */
  'common.dialog.confirm-button.text': '確認',
  /** Default text in shared error text */
  'common.error': 'エラー',
  /** Default text in shared loader text / spinner lockup */
  'common.loading': '読み込み中',
  /** The description of the reconnecting toast, explaining why documents can't be edited */
  'common.reconnecting.toast.description': undefined, // 'Documents are read-only until the connection is restored.'
  /** The title of the reconnecting toast */
  'common.reconnecting.toast.title': '接続を試みています…',

  /** Tooltip when a variant has more than one condition that is not in the configured list. */
  'conditions.mismatch.multiple': undefined, // 'This variant uses conditions that are no longer configured. Edit the variant to fix it.'
  /** Tooltip when a stored condition key is not in the configured list. */
  'conditions.mismatch.unknown-key': undefined, // 'The condition "{{key}}" is not in the configured list. Edit the variant to fix it.'
  /** Tooltip when a stored condition value is not in the configured list for that key. */
  'conditions.mismatch.unknown-value': undefined, // 'The value "{{value}}" is not valid for "{{key}}". Edit the variant to fix it.'

  /** --- Configuration issues --- */
  /** Default label text on configuration issues button */
  'configuration-issues.button.label': '設定の問題',
  /** Tooltip displayed on configuration issues button */
  'configuration-issues.button.tooltip': '設定の問題を発見',

  /** The name of Content Agent, the product. */
  'content-agent': 'Content Agent',

  /** --- Content Variants open beta feedback --- */
  /** The label and tooltip for the icons that open the Content Variants feedback dialog */
  'content-variants.feedback.action': undefined, // 'Send feedback to Sanity'
  /** The question in the Content Variants feedback dialog that asks how easy the feature is to use */
  'content-variants.feedback.sentiment-label': undefined, // 'How easy or difficult is it to create and manage document versions and variants?'
  /** The title of the Content Variants feedback dialog */
  'content-variants.feedback.title': undefined, // 'Share feedback with Sanity on versions and variants'

  /** The fallback title for an ordering menu item if no localized titles are provided. */
  'default-menu-item.fallback-title': '{{title}}で並べ替え',

  /** Title for the default ordering/SortOrder if no orderings are provided and the caption field is found */
  'default-orderings.caption': 'キャプションで並べ替え',
  /** Title for the default ordering/SortOrder if no orderings are provided and the description field is found */
  'default-orderings.description': '説明で並べ替え',
  /** Title for the default ordering/SortOrder if no orderings are provided and the header field is found */
  'default-orderings.header': 'ヘッダーで並べ替え',
  /** Title for the default ordering/SortOrder if no orderings are provided and the heading field is found */
  'default-orderings.heading': '見出しで並べ替え',
  /** Title for the default ordering/SortOrder if no orderings are provided and the label field is found */
  'default-orderings.label': 'ラベルで並べ替え',
  /** Title for the default ordering/SortOrder if no orderings are provided and the name field is found */
  'default-orderings.name': '名前で並べ替え',
  /** Title for the default ordering/SortOrder if no orderings are provided and the title field is found */
  'default-orderings.title': 'タイトルで並べ替え',

  /** Toast shown when the command that registers a self-hosted studio is copied */
  'deploy-studio-command.copied': undefined, // 'Command copied'
  /** Button that copies the command that registers a self-hosted studio */
  'deploy-studio-command.copy': undefined, // 'Copy command'
  /** Toast shown when the command that registers a self-hosted studio fails to copy */
  'deploy-studio-command.copy-failed': undefined, // 'Couldn\'t copy the command'
  /** Description of the toast shown when the command that registers a self-hosted studio fails to copy */
  'deploy-studio-command.copy-failed.description': undefined, // 'Select the command and copy it yourself.'

  /** Menu item that opens Studio diagnostics */
  'diagnostics.menu-item': '診断',

  /** Label for action that closes divergence inspector */
  'divergence.action.close.label': '閉じる',
  /** Label for action that marks divergence as resolved */
  'divergence.action.markResolved.label': '無視する',
  /** Label for action that moves inspector to the next divergence in the document */
  'divergence.action.next.label': '次へ',
  /** Label for action that moves inspector to the previous divergence in the document */
  'divergence.action.previous.label': '前へ',
  /** Label for action that replaces the node's value in the current version with its latest value in the upstream version */
  'divergence.action.takeFromUpstream.label': 'ベースからコピー',
  /** Verb to describe the node's value changed */
  'divergence.effect.changed': '変更されました',
  /** Summary of the change that occurred */
  'divergence.effect.summary': '{{versionName}}バージョンで{{title}}が{{effect}}',
  /** Label for divergences in multiple nodes */
  'divergence.unresolved-divergence_other':
    '{{versionName}}バージョンに{{count}}件の未解決の変更があります',

  /** --- Document inventory --- */
  /** The label for the button that opens the document group inventory */
  'document-group-inventory.action.manage-versions': 'バージョンを管理',
  /**
   * The label used in the feedback dialog asking how easy the document group inventory is to use
   * @deprecated no longer in use
   */
  'document-group-inventory.feedback.sentiment-label':
    '新しいバージョンのインベントリは使いやすいですか、それとも使いにくいですか？',
  /** The question in the version inventory's feedback dialog in a studio without Content Variants */
  'document-group-inventory.feedback.versions-sentiment-label': undefined, // 'How easy or difficult is it to create and manage document versions?'
  /** The title of the version inventory's feedback dialog in a studio without Content Variants */
  'document-group-inventory.feedback.versions-title': undefined, // 'Share feedback with Sanity on versions'
  /** The label for the input that filters the variants in the document group inventory */
  'document-group-inventory.filter-string.label': '{{subject}}をフィルター',
  /** The title of the document group inventory panel, in its header */
  'document-group-inventory.panel-title': undefined, // 'Document inventory'
  /** The document inventory title (plural) */
  'document-group-inventory.title_other': '{{count}} {{subject}}',
  /** The label text that indicates an item in the document group inventory is currently being viewed */
  'document-group-inventory.viewing-item-label': '表示中',

  /** --- Document group --- */
  /** The label given to a document group's base variant */
  'document-group.base-variant': 'すべてのユーザー（デフォルト）',
  /** The button in the inventory's action bar that clears the selection */
  'document-group.clear-selection': undefined, // 'Clear'
  /** The text of the actions that open the variant creation form and confirm the creation */
  'document-group.create-variant': 'バリアントを作成',
  /**
   * Describes the variant creation form's picker for the version the new variant starts from
   * @deprecated no longer in use
   */
  'document-group.create-variant.base-description': undefined, // 'What it starts from'
  /**
   * The label of the variant creation form's picker for the version the new variant starts from
   * @deprecated no longer in use
   */
  'document-group.create-variant.base-label': undefined, // 'Document'
  /** An option of the variant creation form's picker for the version to start from, while Content Variants is switched on: the version's variant and the draft, release or published bundle it is in */
  'document-group.create-variant.base-option': undefined, // '{{variantName}} · {{bundleName}}'
  /**
   * The default option of the variant creation form's picker for the version to start from, listed first: the version nearest to the picked variant and target, resolved when the version is created
   * @deprecated no longer in use
   */
  'document-group.create-variant.base-option-nearest': undefined, // 'Nearest version'
  /** The text of the button that closes the variant creation form without creating anything */
  'document-group.create-variant.cancel-button.text': undefined, // 'Cancel'
  /**
   * The text of the button that creates the variant picked in the variant creation form
   * @deprecated no longer in use: the form's confirm button reads `document-group.create-variant`
   */
  'document-group.create-variant.confirm': undefined, // 'Create variant'
  /** The header of the variant creation form. `<DocumentTitle/>` is the title of the document the variant is created for */
  'document-group.create-variant.description': undefined, // 'New variant of <DocumentTitle/>'
  /** Placeholder of the filter input in the variant creation form's pickers */
  'document-group.create-variant.filter-placeholder': undefined, // 'Search…'
  /** The tooltip of the info button after the "Start from" title in the variant creation form: what the new version copies */
  'document-group.create-variant.form.base-info': undefined, // 'Pick a version to copy, then change only what should differ'
  /** The accessible name of the info button after the "Start from" title in the variant creation form */
  'document-group.create-variant.form.base-info-label': undefined, // 'About Start from'
  /** The title of the variant creation form's picker for the version the new variant starts from */
  'document-group.create-variant.form.base-label': undefined, // 'Start from'
  /** The second line of the Drafts row in the variant creation form's "Add to" picker when the picked variant already has a draft, so Drafts cannot be picked */
  'document-group.create-variant.form.drafts-taken': undefined, // 'Already has a draft'
  /** The second line of the Published row in the variant creation form's "Add to" picker (a workspace with drafts off) when the picked variant is already published, so Published cannot be picked */
  'document-group.create-variant.form.published-taken': undefined, // 'Already published'
  /** The hint of the variant creation form's picker for the draft or release, shown while nothing is picked */
  'document-group.create-variant.form.target-hint': undefined, // 'Choose where it goes'
  /** The tooltip of the info button after the "Add to" title in the variant creation form: where the new version goes and when it is published */
  'document-group.create-variant.form.target-info': undefined, // 'The draft or release this version joins'
  /** The accessible name of the info button after the "Add to" title in the variant creation form */
  'document-group.create-variant.form.target-info-label': undefined, // 'About Add to'
  /** The tooltip of the info button after the "Add to" title in a studio with content releases off */
  'document-group.create-variant.form.target-info-no-releases': undefined, // 'The draft this version joins'
  /** The tooltip of the info button after the "Add to" title in a studio with drafts off, where the new version is published */
  'document-group.create-variant.form.target-info-published': undefined, // 'Published, or the release this version joins'
  /** The tooltip of the info button after the "Add to" title in a studio with drafts and content releases off */
  'document-group.create-variant.form.target-info-published-no-releases': undefined, // 'This version is published'
  /** The title of the variant creation form's picker for the draft or release to create the variant in */
  'document-group.create-variant.form.target-label': undefined, // 'Add to'
  /** The hint of the variant creation form's picker for the variant definition, shown while nothing is picked */
  'document-group.create-variant.form.variant-hint': undefined, // 'Choose who sees it'
  /** The tooltip of the info button after the "Variant" title in the variant creation form: who sees the new version */
  'document-group.create-variant.form.variant-info': undefined, // 'The audience this version is for'
  /** The accessible name of the info button after the "Variant" title in the variant creation form */
  'document-group.create-variant.form.variant-info-label': undefined, // 'About Variant'
  /**
   * Describes the variant creation form's picker for the draft or release to create the variant in
   * @deprecated no longer in use
   */
  'document-group.create-variant.target-description': undefined, // 'Where it lives'
  /**
   * The label of the variant creation form's picker for the draft or release to create the variant in
   * @deprecated no longer in use
   */
  'document-group.create-variant.target-label': undefined, // 'Target'
  /**
   * Describes the variant creation form's picker for the variant definition to create
   * @deprecated no longer in use
   */
  'document-group.create-variant.variant-description': undefined, // 'Who sees this variant'
  /** The label of the variant creation form's picker for the variant definition to create */
  'document-group.create-variant.variant-label': undefined, // 'Variant'
  /** The text in the "Cancel" button in the confirm delete dialog that cancels the action */
  'document-group.delete.cancel-button.text': 'キャンセル',
  /** Used in `document-group.delete.cdr-summary.title` */
  'document-group.delete.cdr-summary.document-count_other': '{{count}}件のドキュメント',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'document-group.delete.cdr-summary.subtitle_other': 'dataset: {{datasets}}',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'document-group.delete.cdr-summary.subtitle_unavailable_other': '利用不可のdataset',
  /** The text that appears in the title `<summary>` that includes the list of CDRs (plural) */
  'document-group.delete.cdr-summary.title_other': '{{count}}個のdatasetに{{documentCount}}件',
  /** Appears when hovering over the copy button to copy */
  'document-group.delete.cdr-table.copy-id-button.tooltip': 'IDをクリップボードにコピー',
  /** The header for the dataset column in the list of cross-dataset references found */
  'document-group.delete.cdr-table.dataset.label': 'Dataset',
  /** The header for the document ID column in the list of cross-dataset references found */
  'document-group.delete.cdr-table.document-id.label': 'ドキュメントID',
  /** The toast title when the copy button has been clicked but copying failed */
  'document-group.delete.cdr-table.id-copied-toast.title-failed':
    'ドキュメントIDのコピーに失敗しました',
  /** The header for the project ID column in the list of cross-dataset references found */
  'document-group.delete.cdr-table.project-id.label': 'プロジェクトID',
  /** The label given to the delete action */
  'document-group.delete.confirm-button.text': undefined, // 'Delete'
  /** The message shown after deletion fails */
  'document-group.delete.error.message':
    'このドキュメントを削除しようとした際にエラーが発生しました。通常、このドキュメントを参照している他のドキュメントが存在することが原因です。',
  /** Shown if there are references to other documents but the user does not have the permission to see the relevant document IDs */
  'document-group.delete.other-reference-count.title_other':
    '{{count}} 件の他の参照は表示されていません',
  /** Text in the tooltip of this component if hovering over the info icon */
  'document-group.delete.other-reference-count.tooltip':
    '関連する dataset のアクセストークンが見つからないため、これらの参照のメタデータを表示できません。',
  /** Appears when unable to render a document preview in the referring document list */
  'document-group.delete.preview-item.preview-unavailable.subtitle': 'ID: {{documentId}}',
  /** Appears when unable to render a document preview in the referring document list */
  'document-group.delete.preview-item.preview-unavailable.title': 'プレビューを利用できません',
  /** Tells the user the count of how many other referring documents there are before listing them. (plural) */
  'document-group.delete.referring-document-count.text_other':
    '{{count}} 件のドキュメントが「<DocumentTitle/>」を参照しています',
  /** Describes the list of documents that refer to the one trying to be deleted (delete) */
  'document-group.delete.referring-documents-descriptor.text':
    '以下のドキュメントが「<DocumentTitle/>」を参照しているため、削除できない場合があります：',
  /** Header of the delete dialog. `count` controls pluralization; `subject` is a translated noun (see `document-group.subject.*`) (plural) */
  'document-group.delete.title_other': '{{count}} 件の{{subject}}を削除',
  /** The label for the action that clears every selected variant in the document group inventory */
  'document-group.deselect-all': undefined, // 'Deselect all'
  /** An audience row in the versions flyout, detail: when the audience was last edited, for one that was never published ("edited 2 hr ago") */
  'document-group.flyout.audience.detail.edited': undefined, // 'edited {{date}}'
  /** An audience row in the versions flyout, detail: the unscheduled release the audience is waiting in, for one that was never published */
  'document-group.flyout.audience.detail.in-release': undefined, // 'in {{releaseTitle}}'
  /** An audience row in the versions flyout, detail: how many other releases the audience is in (plural) */
  'document-group.flyout.audience.detail.more-releases_other': undefined, // '+{{count}} releases'
  /** An audience row in the versions flyout, detail: the release the audience is waiting in has no publish time */
  'document-group.flyout.audience.detail.no-date-set': undefined, // 'no date set'
  /** An audience row in the versions flyout, detail: the audience also has a draft, which does not go out with the scheduled release */
  'document-group.flyout.audience.detail.unpublished-edits': undefined, // 'unpublished edits'
  /** An audience row in the versions flyout, lead: the audience was never published and goes live for the first time when a scheduled release publishes. `date` is the release's publish time */
  'document-group.flyout.audience.lead.first-publish-scheduled': undefined, // 'First publish scheduled {{date}}'
  /** An audience row in the versions flyout, lead: nothing is live for this audience yet */
  'document-group.flyout.audience.lead.not-published-yet': undefined, // 'Not published yet'
  /** An audience row in the versions flyout, lead: published, nothing pending. `date` is a relative time ("3 wk ago") */
  'document-group.flyout.audience.lead.published': undefined, // 'Published {{date}}'
  /** An audience row in the versions flyout, lead: a draft that is not published yet */
  'document-group.flyout.audience.lead.unpublished-edits': undefined, // 'Unpublished edits'
  /** An audience row in the versions flyout, lead: what is published changes when a scheduled release publishes. `date` is the release's publish time */
  'document-group.flyout.audience.lead.update-scheduled': undefined, // 'Update scheduled {{date}}'
  /** An audience row in the versions flyout, lead: a published audience has an update in a release with no publish time */
  'document-group.flyout.audience.lead.update-waiting': undefined, // 'Update waiting in {{releaseTitle}}'
  /** An audience row in the versions flyout, lead: a scheduled release with this audience in it has gone out. `date` is a relative time ("2 hr ago") */
  'document-group.flyout.audience.lead.updated': undefined, // 'Updated {{date}}'
  /** Tooltip and accessible name of the avatars on a row of the versions flyout: one person is editing that audience */
  'document-group.flyout.avatars.one': undefined, // '{{displayName}} is editing'
  /** Tooltip and accessible name of the avatars on a row of the versions flyout: more than one person is editing that audience. `count` is the number of other people (plural) */
  'document-group.flyout.avatars.other_other': undefined, // '{{displayName}} and {{count}} others are editing'
  /** The accessible name of that count (plural) */
  'document-group.flyout.footer.hidden-count.aria-label_other': undefined, // '{{count}} more'
  /** The last row of the versions flyout on a document list row, when the inventory has more than the flyout shows: opens the document group inventory */
  'document-group.flyout.manage-all-versions': undefined, // 'Manage all versions'
  /** Accessible name of the versions flyout on a document list row */
  'document-group.flyout.title': undefined, // 'Versions'
  /** Accessible summary of a search result's or reference preview's status marks, while the document group inventory is enabled (several versions) */
  'document-group.marks.label_other': undefined, // '{{count}} versions'
  /** The action in the header of a scheduled release's set in the inventory: opens a dialog that unschedules the release */
  'document-group.release.unschedule.action': undefined, // 'Unschedule'
  /** The confirm button of that dialog */
  'document-group.release.unschedule.confirm': undefined, // 'Unschedule release'
  /** The text of that dialog: unscheduling acts on every document in the release */
  'document-group.release.unschedule.description': undefined, // 'Every document in this release stops being scheduled, not only this one. You can schedule the release again from Releases.'
  /** The toast when unscheduling a release from the inventory fails. `title` is the release's title */
  'document-group.release.unschedule.error': undefined, // 'Could not unschedule {{title}}'
  /** The title of the dialog that unschedules a release from the inventory. `title` is the release's title */
  'document-group.release.unschedule.title': undefined, // 'Unschedule {{title}}?'
  /** The tooltip of that action */
  'document-group.release.unschedule.tooltip': undefined, // 'Unschedule the release so its versions can be changed'
  /** The action in the header of a scheduled draft's set in the inventory: opens a dialog that pauses its schedule, as Studio calls unscheduling a scheduled draft */
  'document-group.scheduled-draft.pause.action': undefined, // 'Pause'
  /** The confirm button of that dialog */
  'document-group.scheduled-draft.pause.confirm': undefined, // 'Pause schedule'
  /** The text of that dialog: only this document is affected, and the publish date is kept */
  'document-group.scheduled-draft.pause.description': undefined, // 'This document stops being scheduled. Its publish date is kept, so you can schedule it again from Scheduled drafts.'
  /** The toast when pausing a scheduled draft from the inventory fails */
  'document-group.scheduled-draft.pause.error': undefined, // 'Could not pause the scheduled publish'
  /** The title of the dialog that pauses a scheduled draft from the inventory */
  'document-group.scheduled-draft.pause.title': undefined, // 'Pause the scheduled publish?'
  /** The tooltip of that action */
  'document-group.scheduled-draft.pause.tooltip': undefined, // 'Pause the schedule so this document can be changed'
  /** The action in the header of a paused scheduled draft's set in the inventory: opens the schedule dialog to schedule it again */
  'document-group.scheduled-draft.schedule.action': undefined, // 'Schedule'
  /** The toast when scheduling a paused scheduled draft from the inventory fails */
  'document-group.scheduled-draft.schedule.error': undefined, // 'Could not schedule the publish'
  /** The tooltip of that action */
  'document-group.scheduled-draft.schedule.tooltip': undefined, // 'Schedule this document to publish again'
  /** The tooltip of that action while the version has validation errors, which keep it from being scheduled */
  'document-group.scheduled-draft.schedule.validation-errors': undefined, // 'Fix the validation errors in this version before you schedule it'
  /** The number of variants currently selected in the document group inventory */
  /** Accessible name of a group checkbox in the document group inventory, which selects every version in the group */
  'document-group.select-group': undefined, // 'Select all in {{name}}'
  /** Accessible name of a version's checkbox in the document group inventory */
  'document-group.select-version': undefined, // 'Select {{name}}'
  /** Why a version in a scheduled draft (a release of one document) cannot be selected for deletion in the document group inventory */
  'document-group.select.blocked.scheduled-draft': undefined, // 'Scheduled to publish · pause the schedule to change this version'
  /** The tooltip on the lock of a set header whose scheduled draft is scheduled, so none of its versions can be selected */
  'document-group.select.blocked.scheduled-draft-group': undefined, // 'Scheduled to publish · pause the schedule to change these versions'
  /** Why a version in a scheduled release cannot be selected for deletion in the document group inventory */
  'document-group.select.blocked.scheduled-release': undefined, // 'Scheduled · unschedule the release to change this version'
  /** The tooltip on the lock of a set header whose release is scheduled, so none of its versions can be selected */
  'document-group.select.blocked.scheduled-release-group': undefined, // 'Scheduled · unschedule the release to change these versions'
  /**
   * The second line of a set header in the document group inventory when none of its versions can be selected because its release is scheduled. Short, so it fits the narrow panel; the checkbox's tooltip has the full reason
   * @deprecated no longer in use
   */
  'document-group.select.blocked.scheduled-release-note': undefined, // 'Scheduled, so it can\'t be changed'
  /** Last line of the document versions popover, counting the versions it does not list (plural) */
  'document-group.status.more_other': undefined, // 'and {{count}} more versions'
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (plural) */
  'document-group.subject.variant_other': 'バリアント',
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (plural) */
  'document-group.subject.version_other': 'バージョン',
  /** A version that was never published: its status line, with `status` the usual edited text, followed by a note */
  'document-group.version.not-published-yet': undefined, // '{{status}} · not published yet'
  /**
   * The second line of the inventory's ghost row: in Drafts, the open audience has no draft yet, and
   * the first edit in the form creates it
   */
  'document-group.version.pending-draft': undefined, // 'Not created yet'
  /** The tooltip on the inventory's ghost row, which says how its draft gets created */
  'document-group.version.pending-draft.tooltip': undefined, // 'Edit the form to create this draft'
  /** Accessible name of the avatars on a version row in the document group inventory, naming the people who have that version open (plural) */
  'document-group.version.presence_other': undefined, // '{{names}} have this version open'
  /** The label text that indicates a version in the document group is served for the selected perspective and variant */
  'document-group.version.served': undefined, // 'Served'
  /** The label text that indicates a base version in the document group is served because the selected variant has no version */
  'document-group.version.served-instead': undefined, // 'Served instead'
  /** The tooltip for the badges that indicate which version in the document group is served for the selected perspective and variant */
  'document-group.version.served.tooltip': undefined, // 'A visitor matching the selected perspective will see this version.'

  /** Label to show in the document footer indicating the creation date of the document */
  'document-status.created': '{{date}}に作成されました',
  /** Label to show in the document status indicating the date of the status */
  'document-status.date': '{{date}}',
  /** Label to show in the document footer indicating the last edited date of the document */
  'document-status.edited': '{{date}}に編集されました',
  /** Label to show in the document footer status line when a document was last published */
  'document-status.last-published': '最終公開',
  /** Label to show in the document footer indicating the document is not published*/
  'document-status.not-published': '未公開',
  /** Label to show in the document footer indicating the published date of the document */
  'document-status.published': '{{date}}に公開されました',
  /** Label to show in document versions status for a published (non-live-edit) document */
  'document-status.published-at': '{{date}}に公開済み',
  /** Label to show in the document footer indicating the revision from date of the document */
  'document-status.revision-from': '改訂日 <em>{{date}}</em>',
  /** Label to show in the document footer indicating that the revision was not found */
  'document-status.revision-not-found': 'リビジョンが見つかりません',
  /** Accessible label of the outline diamond on a document list row: the document has no version for the selected variant, so its status marks describe the Default version. `variant` is the variant's title */
  'document-status.variant-mark.no-version': undefined, // 'No {{variant}} version, showing Default'
  /** Accessible label of the filled diamond on a document list row: the status marks describe the document's version for the selected variant. `variant` is the variant's title */
  'document-status.variant-mark.version': undefined, // '{{variant}} version'

  /** Toast description shown when saving changes is taking longer than expected */
  'document-store.slow-commit.description': '変更はまだ保存中です。',
  /** Toast title shown when saving changes is taking longer than expected */
  'document-store.slow-commit.title': '保存に予想以上の時間がかかっています',

  /**
   * Toast description shown when a document's initial value could not be
   * resolved. Includes the underlying error message.
   */
  'document.initial-value.error.description':
    'ドキュメントは空の値で開かれました。{{errorMessage}}',
  /** Toast title shown when a document's initial value could not be resolved */
  'document.initial-value.error.title': '初期値を解決できませんでした',
  /** Label to indicate that a document type was not found */
  'document.type.not-found': 'ドキュメントタイプ "{{type}}" が見つかりません',

  /** Error message shown when an action cannot be performed */
  'errors.unable-to-perform-action': 'このアクションを実行できません',

  /** The value of the <code>_key</code> property must be a unique string. */
  'form.error.duplicate-keys-alert.details.additional-description':
    '<code>_key</code>プロパティの値は一意の文字列でなければなりません。',
  /** This usually happens when items are created using an API client, and the <code>_key</code> property of each elements has been generated non-uniquely. */
  'form.error.duplicate-keys-alert.details.description':
    'これは通常、APIクライアントを使用してアイテムが作成されたときに発生し、各要素の<code>_key</code>プロパティが一意に生成されていない場合に起こります。',
  /** Developer info */
  'form.error.duplicate-keys-alert.details.title': '開発者情報',
  /** Generate unique keys */
  'form.error.duplicate-keys-alert.generate-button.text': '一意のキーを生成',
  /** Several items in this list share the same identifier (key). Every item must have an unique identifier. */
  'form.error.duplicate-keys-alert.summary':
    'このリストの複数のアイテムが同じ識別子（キー）を共有しています。すべてのアイテムには一意の識別子が必要です。',
  /** Non-unique keys */
  'form.error.duplicate-keys-alert.title': '一意でないキー',
  /** Error text shown when a field with a given name cannot be found in the schema or is conditionally hidden but explicitly told to render  */
  'form.error.field-not-found':
    'フィールド "{{fieldName}}" がメンバーの中に見つからないか、条件付きで非表示になっているが明示的にレンダリングするよう指示されています – スキーマで定義されていることを確認し、条件付きで非表示になっていないかを検証してください。',
  /** Add missing keys */
  'form.error.missing-keys-alert.add-button.text': '不足しているキーを追加',
  /** The value of the <code>_key</code> property must be a unique string. */
  'form.error.missing-keys-alert.details.additional-description':
    '<code>_key</code>プロパティの値は一意の文字列でなければなりません。',
  /** This usually happens when items are created using an API client, and the <code>_key</code> property has not been included. */
  'form.error.missing-keys-alert.details.description':
    'これは通常、APIクライアントを使用してアイテムが作成され、<code>_key</code>プロパティが含まれていない場合に発生します。',
  /** Developer info */
  'form.error.missing-keys-alert.details.title': '開発者情報',
  /** Some items in the list are missing their keys. This must be fixed in order to edit the list. */
  'form.error.missing-keys-alert.summary':
    'リスト内のいくつかのアイテムにキーがありません。リストを編集するためには、これを修正する必要があります。',
  /** Missing keys */
  'form.error.missing-keys-alert.title': '不足しているキー',
  /** This usually happens when items are created using an API client, or when a custom input component has added invalid data to the list. */
  'form.error.mixed-array-alert.details.description':
    'これは通常、APIクライアントを使用してアイテムが作成された場合、またはカスタム入力コンポーネントがリストに無効なデータを追加した場合に発生します。',
  /** Developer info */
  'form.error.mixed-array-alert.details.title': '開発者情報',
  /**  Remove non-object values */
  'form.error.mixed-array-alert.remove-button.text': 'オブジェクトでない値を削除',
  /** Some items in this list are not objects. This must be fixed in order to edit the list. */
  'form.error.mixed-array-alert.summary':
    'このリストのいくつかのアイテムはオブジェクトではありません。リストを編集するためには、これを修正する必要があります。',
  /** Invalid list values */
  'form.error.mixed-array-alert.title': '無効なリスト値',
  /** Error text shown when form is unable to find an array item at a given indexed path */
  'form.error.no-array-item-at-index':
    '指定されたパス<code>{{path}}</code>でインデックス<code>{{index}}</code>の配列アイテムが見つかりません',
  /** Error text shown when form is unable to find an array item at a given keyed path */
  'form.error.no-array-item-at-key':
    '指定されたパス<code>{{path}}</code>で`_key` <code>"{{key}}"</code>の配列アイテムが見つかりません',
  /** The title above the error call stack output related to the crash */
  'form.error.unhandled-runtime-error.call-stack.title': 'コールスタック：',
  /** The title above the error component stack provided by React's underlying ErrorBoundary component */
  'form.error.unhandled-runtime-error.component-stack.title': 'コンポーネントスタック：',
  /** The error message for the unhandled error that crashed the Input component during render */
  'form.error.unhandled-runtime-error.error-message': 'エラー：{{message}}',
  /** The title for the error card rendered inside a field in place of a crashing input */
  'form.error.unhandled-runtime-error.title': '処理されないランタイムエラー',
  /** Tooltip / accessible label for the field actions overflow menu button */
  'form.field.actions-menu.title': 'フィールドアクション',
  /** Form field deprecated label */
  'form.field.deprecated-label': '非推奨',
  /** Fallback title shown above field if it has no defined title */
  'form.field.untitled-field-label': '無題',
  /** Accessibility label for the icon that indicates the field has a validation error */
  'form.validation.has-error-aria-label': 'エラーがあります',
  /** Accessibility label for the icon that indicates the field has validation information */
  'form.validation.has-info-aria-label': '情報があります',
  /** Accessibility label for the icon that indicates the field has a validation warning */
  'form.validation.has-warning-aria-label': '警告があります',
  /** Text shown when summarizing validation information, when the field has one or more errors */
  'form.validation.summary.errors-count_one': '{{count}}つのエラー',
  'form.validation.summary.errors-count_other': '{{count}}つのエラー',
  /** Text shown when summarizing validation information, when the field has one or more warnings */
  'form.validation.summary.warnings-count_one': '{{count}}件の警告',
  'form.validation.summary.warnings-count_other': '{{count}}件の警告',

  'free-trial.tooltip.days-count_other': '{{count}}日間のトライアルが残っています',
  /** Tooltip for free trial navbar button, once trial has ended */
  'free-trial.tooltip.trial-finished': 'プロジェクトをアップグレードしてください',

  /**
   * Label for "contact sales" call to action
   * These are titles for fallback links in the event the help & resources endpoint isn't able to be fetched
   */
  'help-resources.action.contact-sales': 'セールスに連絡する',
  /**
   * Label for "help and support" call to action
   * These are titles for fallback links in the event the help & resources endpoint isn't able to be fetched
   */
  'help-resources.action.help-and-support': 'ヘルプとサポート',
  /**
   * Label for "join our community" call to action
   * These are titles for fallback links in the event the help & resources endpoint isn't able to be fetched
   */
  'help-resources.action.join-our-community': '私たちのコミュニティに参加する',
  /** Information for what the latest sanity version is */
  'help-resources.latest-sanity-version': '最新バージョンは {{latestVersion}}です',
  /** Text for link to register a studio */
  'help-resources.register-studio': 'スタジオを登録',
  /** Explains the command in the dialog that "Register studio" opens */
  'help-resources.register-studio-dialog.description': undefined, // 'Run this command from the studio\'s project folder. It registers the studio with your project, adds it to Dashboard, and deploys its schema.'
  /** Link to the docs from the dialog that "Register studio" opens */
  'help-resources.register-studio-dialog.learn-more': undefined, // 'Learn about registering studios'
  /** Title of the dialog that "Register studio" opens */
  'help-resources.register-studio-dialog.title': undefined, // 'Register this studio'
  /** Name of the sanity studio */
  'help-resources.studio': 'Sanity Studio',
  /** Menu item for registered studios (i.e. copies app id) */
  'help-resources.studio-app-id': 'アプリID',
  /** Menu item for reloading Studio to update */
  'help-resources.studio-auto-update-now': 'リロードしてv{{newVersion}}に更新',
  /** Information for what studio version the current studio is running */
  'help-resources.studio-version': 'Sanity Studioバージョン {{studioVersion}}',
  /** Subtitle for the studio version menu item when the running or pinned version is deprecated */
  'help-resources.studio-version-deprecated': undefined, // 'v{{version}} is deprecated'
  /** Title for help and resources menus */
  'help-resources.title': 'ヘルプとリソース',
  /** Label for studio's which are up to date */
  'help-resources.up-to-date': '最新の状態',
  /** Version text */
  'help-resources.version': 'v{{version}}',

  /** Accessibility label for the close button of the incoming references inspector */
  'incoming-references.close-button-aria-label': undefined, // 'Close incoming references'
  /**Incoming references inspector title */
  'incoming-references.title': '参照元',

  /** Text for button to cancel an ongoing upload */
  'input.files.common.cancel-upload': 'アップロードをキャンセル',
  /** Text for menuitem upload button default asset source */
  'input.files.common.upload-placeholder.file-input-button.default-source.badge': 'デフォルト',
  /** Text for file input button in upload placeholder */
  'input.files.common.upload-placeholder.file-input-button.text': 'アップロード',
  /** Uploading <FileName/> */
  'input.files.common.upload-progress': '<FileName/>をアップロード中',
  /** The referenced document cannot be opened, because the URL failed to be resolved */
  'input.reference.document-cannot-be-opened.failed-to-resolve-url':
    'このドキュメントは開けません（StudioへのURL解決に失敗しました）',

  /** Label for adding item after a specific array item */
  'inputs.array.action.add-after': '後にアイテムを追加',
  /** Label for adding item before a specific array item */
  'inputs.array.action.add-before': '前にアイテムを追加',
  /** Label for adding array item action when the schema allows for only one schema type */
  'inputs.array.action.add-item': 'アイテムを追加',
  /**
   * Label for adding one array item action when the schema allows for multiple schema types,
   * eg. will prompt the user to select a type once triggered
   */
  'inputs.array.action.add-item-select-type': 'アイテムを追加…',
  /** Label for copying an array item  */
  'inputs.array.action.copy': 'コピー',
  /** Array drag handle button tooltip */
  'inputs.array.action.drag.tooltip': 'ドラッグして順序を変更',
  /** Label for duplicating an array item  */
  'inputs.array.action.duplicate': '複製',
  /** Label for editing the item of a specific type, eg "Edit Person" */
  'inputs.array.action.edit': '{{itemTypeTitle}}を編集',
  /** Tooltip text explaining why adding items is disabled when array max is reached */
  'inputs.array.action.max-reached': '最大アイテム数に達しました',
  /** Label for removing an array item action  */
  'inputs.array.action.remove': '削除',
  /** Label for removing action when an array item has an error  */
  'inputs.array.action.remove-invalid-item': '削除',
  /** Label for expanding a collapsed array to show every item */
  'inputs.array.action.show-all-items_other': undefined, // 'Show all {{count}} items'
  /** Label for collapsing an expanded array back to a limited number of items */
  'inputs.array.action.show-fewer-items': undefined, // 'Show fewer items'
  /** Label for viewing the item of a specific type, eg "View Person" */
  'inputs.array.action.view': '{{itemTypeTitle}}を見る',
  /** Error description for the array item tooltip that explains that the current item can still be moved or deleted but not edited since the schema definition is not found */
  'inputs.array.error.can-delete-but-no-edit-description':
    'このアイテムは移動または削除することはできますが、そのタイプのスキーマ定義が見つからないため編集はできません。',
  /** Error description for toast when array could not resolve the initial value */
  'inputs.array.error.cannot-resolve-initial-value-description': undefined, // 'Unable to resolve initial value for type: {{schemaTypeTitle}}: {{errorMessage}}.'
  /** Error label for toast when array could not resolve the initial value */
  'inputs.array.error.cannot-resolve-initial-value-title':
    'タイプの初期値を解決できません: {{schemaTypeTitle}}: {{errorMessage}}。',
  /** Error label for toast when trying to upload one array item of a type that cannot be converted to array */
  'inputs.array.error.cannot-upload-unable-to-convert_one':
    '次のアイテムはアップロードできません。コンテンツタイプから配列アイテムへの変換方法がわかりません。:',
  /** Error label for toast when trying to upload multiple array items of a type that cannot be converted to array */
  'inputs.array.error.cannot-upload-unable-to-convert_other':
    '次のアイテムはアップロードできません。コンテンツタイプから配列アイテムへの変換方法がわかりません。:',
  /** Error description for the array item tooltip that explains that the current type item is not valid for the list  */
  'inputs.array.error.current-schema-not-declare-description':
    '現在のスキーマはこのリストに<code>{{typeName}}</code>タイプのアイテムを有効として宣言していません。これは、そのタイプが有効なアイテムタイプとして削除されたことを意味するか、または他の誰かがまだデプロイされていない自分のローカルスキーマにそれを追加したことを意味するかもしれません。',
  /** Error description to show how the item is being represented in the json format */
  'inputs.array.error.json-representation-description': 'このアイテムのJSON表現:',
  /** Error description for the array item tooltip that explains what the error means with more context */
  'inputs.array.error.type-is-incompatible-prompt':
    'このリストには<code>{{typeName}}</code>タイプのアイテムは有効ではありません',
  /** Error title for when an item type within an array input is incompatible, used in the tooltip */
  'inputs.array.error.type-is-incompatible-title': 'これはなぜ起こるのですか？',
  /** Error label for unexpected errors in the Array Input */
  'inputs.array.error.unexpected-error': '予期せぬエラー: {{error}}',
  /** Label for the array insert menu all items filter  */
  'inputs.array.insert-menu.filter.all-items': 'すべて',
  /** Label for when the array insert menu search shows no items */
  'inputs.array.insert-menu.search.no-results': '項目が見つかりません',
  /** Placeholder for the array insert menu search field */
  'inputs.array.insert-menu.search.placeholder': '検索',
  /** Tooltip for the array insert menu grid view toggle */
  'inputs.array.insert-menu.toggle-grid-view.tooltip': 'グリッドビューを切り替え',
  /** Tooltip for the array insert menu list view toggle */
  'inputs.array.insert-menu.toggle-list-view.tooltip': 'リストビューを切り替え',
  /** Label for when the array input doesn't have any items */
  'inputs.array.no-items-label': 'アイテムなし',
  /** Label for read only array fields */
  'inputs.array.read-only-label': 'このフィールドは読み取り専用です',
  /** Label for when the array input is resolving the initial value for the item */
  'inputs.array.resolving-initial-value': '初期値を解決中…',
  /** Tooltip content when boolean input is disabled */
  'inputs.boolean.disabled': '無効',
  /** Warning label when selected datetime is in the past */
  'inputs.dateTime.past-date-warning': '将来の日付を選択してください。',
  /** Placeholder value for datetime input */
  'inputs.datetime.placeholder': '例: {{example}}',
  /** Acessibility label for button to open file options menu */
  'inputs.file.actions-menu.file-options.aria-label': 'ファイルオプションメニューを開く',
  /** Unknown member kind: `{{kind}}` */
  'inputs.file.error.unknown-member-kind': '未知のメンバー種類: {{kind}}',
  /** The value of this field is not a valid file. Resetting this field will let you choose a new file. */
  'inputs.file.invalid-file-warning.description':
    'このフィールドの値は有効なファイルではありません。このフィールドをリセットすると、新しいファイルを選択できます。',
  /** Reset value */
  'inputs.file.invalid-file-warning.reset-button.text': '値をリセット',
  /** Invalid file value */
  'inputs.file.invalid-file-warning.title': '無効なファイル値',
  /** The upload could not be completed at this time. */
  'inputs.file.upload-failed.description': '現在、アップロードを完了できませんでした。',
  /** Upload failed */
  'inputs.file.upload-failed.title': 'アップロード失敗',
  /** Private access policy badge label */
  'inputs.files.common.access-policy.private.label': 'プライベートアセット',
  /** Private access policy badge tooltip */
  'inputs.files.common.access-policy.private.tooltip': 'CDNアクセスは署名付きURLに限定されます',
  /** Clear field */
  'inputs.files.common.actions-menu.clear-field.label': 'フィールドをクリア',
  /** Copy URL */
  'inputs.files.common.actions-menu.copy-url.label': 'URLをコピー',
  /** Download */
  'inputs.files.common.actions-menu.download.label': 'ダウンロード',
  /** The URL is copied to the clipboard */
  'inputs.files.common.actions-menu.notification.url-copied':
    'URLがクリップボードにコピーされました',
  /** Open in source */
  'inputs.files.common.actions-menu.open-in-source.label': '{{sourceName}}で開く',
  /** Replace */
  'inputs.files.common.actions-menu.replace.label': '置き換え',
  /** Upload */
  'inputs.files.common.actions-menu.upload.label': 'アップロード',
  /** Drop to upload */
  'inputs.files.common.drop-message.drop-to-upload': 'ドロップしてアップロード',
  /** Drop to upload `{{count}}` file */
  'inputs.files.common.drop-message.drop-to-upload-multi_one':
    '{{count}}ファイルをアップロードするためにドロップ',
  /** Drop to upload `{{count}}` files */
  'inputs.files.common.drop-message.drop-to-upload-multi_other':
    '{{count}}ファイルをアップロードするためにドロップ',
  /** Can't upload this file here */
  'inputs.files.common.drop-message.drop-to-upload.no-accepted-file-message_one':
    'このファイルはここにアップロードできません',
  /** Can't upload any of these files here */
  'inputs.files.common.drop-message.drop-to-upload.no-accepted-file-message_other':
    'これらのファイルはどれもここにアップロードできません',
  /** `{{count}}` file can't be uploaded here */
  'inputs.files.common.drop-message.drop-to-upload.rejected-file-message_one':
    '{{count}}ファイルはここにアップロードできません',
  /** `{{count}}` files can't be uploaded here */
  'inputs.files.common.drop-message.drop-to-upload.rejected-file-message_other':
    '{{count}}ファイルはここにアップロードできません',
  /** Cannot upload `{{count}}` files */
  'inputs.files.common.placeholder.cannot-upload-some-files_one':
    'ファイルをアップロードできません',
  'inputs.files.common.placeholder.cannot-upload-some-files_other':
    '{{count}}個のファイルをアップロードできません',
  /** Drag or paste type here */
  'inputs.files.common.placeholder.drag-or-paste-to-upload_file':
    'ここにファイルをドラッグまたは貼り付け',
  /** Drag or paste image here */
  'inputs.files.common.placeholder.drag-or-paste-to-upload_image':
    'ここに画像をドラッグまたは貼り付け',
  /** Drop to upload file */
  'inputs.files.common.placeholder.drop-to-upload_file': 'ファイルをドロップしてアップロード',
  /** Drop to upload image */
  'inputs.files.common.placeholder.drop-to-upload_image': '画像をドロップしてアップロード',
  /** Read only */
  'inputs.files.common.placeholder.read-only': '読み取り専用',
  /** Select asset source destination for files to upload */
  'inputs.files.common.placeholder.select-asset-source-upload-destination':
    'ファイルをアップロードする場所:',
  /** Can't upload files here */
  'inputs.files.common.placeholder.upload-not-supported': 'ここにファイルをアップロードできません',
  /** Clear upload */
  'inputs.files.common.stale-upload-warning.clear': 'アップロードをクリア',
  /** An upload has made no progress for at least `{{staleThresholdMinutes}}` minutes and likely got interrupted. You can safely clear the incomplete upload and try uploading again. */
  'inputs.files.common.stale-upload-warning.description':
    'アップロードは少なくとも{{staleThresholdMinutes}}分間進行しておらず、おそらく中断されました。不完全なアップロードを安全にクリアして、再度アップロードを試みることができます。',
  /** Incomplete upload */
  'inputs.files.common.stale-upload-warning.title': '不完全なアップロード',
  /** Select file */
  'inputs.files.select-dialog.title': '「{{targetTitle}}」のファイルを選択',
  /** Tooltip text for action to crop image */
  'inputs.image.actions-menu.crop-image-tooltip': '画像を切り抜く',
  /** Accessibility label for button to open image edit dialog */
  'inputs.image.actions-menu.edit-details.aria-label': '画像編集ダイアログを開く',
  /** Accessibility label for button to open image options menu */
  'inputs.image.actions-menu.options.aria-label': '画像オプションメニューを開く',
  /** Cannot upload this file here */
  'inputs.image.drag-overlay.cannot-upload-here':
    'ここにファイルをアップロードすることはできません',
  /** Drop image to upload */
  'inputs.image.drag-overlay.drop-to-upload-image': 'アップロードするために画像をドロップ',
  /** This field is read only */
  'inputs.image.drag-overlay.this-field-is-read-only': 'このフィールドは読み取り専用です',
  /** Image could not be loaded due to possible access restrictions */
  'inputs.image.error.possible-access-restriction':
    'アクセス制限のため画像を読み込めませんでした。',
  /** Unknown member kind: `{{kind}}` */
  'inputs.image.error.unknown-member-kind': '不明なメンバーの種類: {{kind}}',
  /** Edit hotspot and crop */
  'inputs.image.hotspot-dialog.title': 'ホットスポットと切り抜きを編集',
  /** The value of this field is not a valid image. Resetting this field will let you choose a new image. */
  'inputs.image.invalid-image-warning.description':
    'このフィールドの値は有効な画像ではありません。このフィールドをリセットすると、新しい画像を選択できます。',
  /** Reset value */
  'inputs.image.invalid-image-warning.reset-button.text': '値をリセット',
  /** Invalid image value */
  'inputs.image.invalid-image-warning.title': '無効な画像値',
  /** Preview of uploaded image */
  'inputs.image.preview-uploaded-image': 'アップロードされた画像のプレビュー',
  /** Select image */
  'inputs.image.select-dialog.title': '「{{targetTitle}}」の画像を選択',
  /** The upload could not be completed at this time. */
  'inputs.image.upload-error.description': '現在、アップロードを完了することはできません。',
  /** Upload failed */
  'inputs.image.upload-error.title': 'アップロードに失敗しました',
  /** Adjust the rectangle to crop image. Adjust the circle to specify the area that should always be visible. */
  'inputs.imagetool.description':
    '画像をクロップするために四角形を調整します。常に表示されるべきエリアを指定するために円を調整します。',
  /** Error: `{{errorMessage}}` */
  'inputs.imagetool.load-error': 'エラー: {{errorMessage}}',
  /** Hotspot & Crop */
  'inputs.imagetool.title': 'ホットスポット & クロップ',
  /** Warnings displayed to developers when using the crop/hotspot tool on vector images, notifying them that crops/hotspot are not respected when serving the image in vector format. For the crop/hotspot to apply, images must be served in a raster format such as JPG or PNG, by appending eg `fm=jpg` to the image url, or calling `format('jpg')` if using `@sanity/image-url` */
  'inputs.imagetool.vector-warning.developer-info':
    "アセットパイプラインはベクターフォーマットのホットスポットとクロップをサポートしていません。ホットスポットとクロップを有効にするには、この画像をサポートされているラスターフォーマットのいずれかに出力してください。例えば、<ImageUrlDocumentationLink>画像URL</ImageUrlDocumentationLink>に<code>fm=jpg</code>を追加するか、<ImageUrlPackageDocumentationLink>@sanity/image-url</ImageUrlPackageDocumentationLink>で<code>.format('png')</code>を呼び出します。",
  /** See developer info */
  'inputs.imagetool.vector-warning.expand-developer-info': '開発者情報を見る',
  /** Gotcha: Serving vector images with hotspot and crop from the Sanity Image API */
  'inputs.imagetool.vector-warning.title':
    '警告：この画像にはホットスポットとクロップが適用されない場合があります。',
  /** Convert to `{{targetType}}` */
  'inputs.invalid-value.convert-button.text': '<code>{{targetType}}</code>に変換',
  /** The current value (<code>`{{actualType}}`</code>) */
  'inputs.invalid-value.current-type': '現在の値(<code>{{actualType}}</code>)',
  /** The property value is stored as a value type that does not match the expected type. */
  'inputs.invalid-value.description':
    'プロパティ値は、期待されるタイプと一致しない値タイプとして保存されています。',
  /** The value of this property must be of type <code>`{{validType}}`</code> according to the schema. */
  'inputs.invalid-value.details.description':
    'このプロパティの値は、スキーマによると<code>{{validType}}</code>タイプでなければなりません。',
  /** Only the following types are valid here according to schema: */
  'inputs.invalid-value.details.multi-type-description':
    'スキーマによると、ここで有効なのは次のタイプのみです:',
  /** Mismatching value types typically occur when the schema has recently been changed. */
  'inputs.invalid-value.details.possible-reason':
    '値のタイプの不一致は、通常、スキーマが最近変更されたときに発生します。',
  /** Developer info */
  'inputs.invalid-value.details.title': '開発者情報',
  /** -- Invalid Value Input -- */
  /** Reset value */
  'inputs.invalid-value.reset-button.text': '値をリセット',
  /** Invalid property value */
  'inputs.invalid-value.title': '無効なプロパティ値',
  /** Title for the "All fields" field group */
  'inputs.object.field-group-tabs.all-fields-title': 'すべてのフィールド',
  /** Aria label for the "Field groups" select control on smaller screens */
  'inputs.object.field-group-tabs.aria-label': 'フィールドグループ',
  /** Text shown in field group select for a group with error validation */
  'inputs.object.field-group-tabs.validation-error': 'エラー',
  /** Text shown in field group select for a group with info validation */
  'inputs.object.field-group-tabs.validation-info': '情報',
  /** Text shown in field group select for a group with warning validation */
  'inputs.object.field-group-tabs.validation-warning': '警告',
  /** Read-only field description */
  'inputs.object.unknown-fields.read-only.description':
    'このフィールドはドキュメントのスキーマによると<strong>読み取り専用</strong>であり、解除することはできません。Studioでこれを解除できるようにするには、スキーマのエンクロージングタイプから<code>readOnly</code>フィールドを削除してください。',
  /** Fallback description shown when the unknown reference preview cannot be loaded */
  'inputs.object.unknown-fields.reference.preview.unavailable':
    '参照「{{documentId}}」のプレビューを読み込めません。',
  /** Remove field */
  'inputs.object.unknown-fields.remove-field-button.text': 'フィールドを削除',
  /** Encountered `{{count}}` fields that are not defined in the schema. */
  'inputs.object.unknown-fields.warning.description_one':
    'スキーマに定義されていないフィールドが見つかりました。',
  'inputs.object.unknown-fields.warning.description_other':
    'スキーマに定義されていない{{count}}個のフィールドが見つかりました。',
  /** Detailed description of unknown field warning */
  'inputs.object.unknown-fields.warning.details.description_one':
    'このフィールドはスキーマに定義されていません。これはフィールド定義が削除されたか、または他の誰かが自分のローカルプロジェクトに追加してまだ変更をデプロイしていないことを意味する可能性があります。',
  'inputs.object.unknown-fields.warning.details.description_other':
    'これらのフィールドはドキュメントのスキーマに定義されていません。これはフィールド定義が削除されたか、または他の誰かが自分のローカルプロジェクトに追加してまだ変更をデプロイしていないことを意味する可能性があります。',
  /** Developer info */
  'inputs.object.unknown-fields.warning.details.title': '開発者情報',
  /** Unknown field found */
  'inputs.object.unknown-fields.warning.title_one': '未知のフィールドが見つかりました',
  'inputs.object.unknown-fields.warning.title_other': '未知のフィールドが見つかりました',
  /** Collapse the editor to save screen space  */
  'inputs.portable-text.action.collapse-editor': 'エディターを折りたたむ',
  /** Aria label for action to edit an existing annotation */
  'inputs.portable-text.action.edit-annotation-aria-label': '注釈を編集',
  /** Expand the editor to give more editing space */
  'inputs.portable-text.action.expand-editor': 'エディターを展開する',
  /** Label label for action to insert a block of a given type (`{{typeName}}`) */
  'inputs.portable-text.action.insert-block': '{{typeName}}を挿入する',
  /** Accessibility label for action to insert a block of a given type (`{{typeName}}`) */
  'inputs.portable-text.action.insert-block-aria-label': '{{typeName}}を挿入する（ブロック）',
  /** Label for action to insert an inline object of a given type (`{{typeName}}`) */
  'inputs.portable-text.action.insert-inline-object': '{{typeName}}を挿入する',
  /** Accessibility label for action to insert an inline object of a given type (`{{typeName}}`) */
  'inputs.portable-text.action.insert-inline-object-aria-label':
    '{{typeName}}を挿入する（インライン）',
  /** Aria label for action to remove an annotation */
  'inputs.portable-text.action.remove-annotation-aria-label': '注釈を削除',
  /** Label for activate on focus with context of click and not focused */
  'inputs.portable-text.activate-on-focus-message_click': 'クリックしてアクティブにする',
  /** Label for activate on focus with context of click and focused */
  'inputs.portable-text.activate-on-focus-message_click-focused':
    'クリックまたはスペースキーを押してアクティブにする',
  /** Label for activate on focus with context of tap and not focused */
  'inputs.portable-text.activate-on-focus-message_tap': 'タップしてアクティブにする',
  /** Aria label for the annotation object */
  'inputs.portable-text.annotation-aria-label': '注釈オブジェクト',
  /** Title for dialog that allows editing an annotation */
  'inputs.portable-text.annotation-editor.title': '{{schemaType}}を編集する',
  /** Title of the default "link" annotation */
  'inputs.portable-text.annotation.link': 'リンク',
  /** Aria label for the block object */
  'inputs.portable-text.block.aria-label': 'ブロックオブジェクト',
  /** Label for action to edit a block item, in the case where it is editable */
  'inputs.portable-text.block.edit': '編集',
  /** Accessibility label for the button that opens the actions menu on blocks */
  'inputs.portable-text.block.open-menu-aria-label': 'メニューを開く',
  /** Label for action to open a reference, in the case of block-level reference types */
  'inputs.portable-text.block.open-reference': '参照を開く',
  /** Label for action to remove a block item */
  'inputs.portable-text.block.remove': '削除',
  /** Label for action to view a block item, in the case where it is read-only and thus cannot be edited */
  'inputs.portable-text.block.view': '表示',
  /** Title of the "code" decorator */
  'inputs.portable-text.decorator.code': 'コード',
  /** Title of the "em" (emphasis) decorator */
  'inputs.portable-text.decorator.emphasis': 'イタリック',
  /** Title of the "strike-through" decorator */
  'inputs.portable-text.decorator.strike-through': '取り消し線',
  /** Title of the "strong" decorator */
  'inputs.portable-text.decorator.strong': '太字',
  /** Title of the "underline" decorator */
  'inputs.portable-text.decorator.underline': '下線',
  /** Placeholder text for when the editor is empty */
  'inputs.portable-text.empty-placeholder': '空',
  /** Aria label for the block object */
  'inputs.portable-text.inline-block.aria-label': 'インラインオブジェクト',
  /** Label for action to edit an inline object item */
  'inputs.portable-text.inline-object.edit': 'オブジェクトを編集する',
  /** Aria label for icon for action to edit an inline object item */
  'inputs.portable-text.inline-object.edit-aria-label': 'オブジェクトを編集',
  /** Label for action to remove an inline object item */
  'inputs.portable-text.inline-object.remove': 'オブジェクトを削除する',
  /** Aria label for icon for action to remove an inline object item */
  'inputs.portable-text.inline-object.remove-aria-label': 'オブジェクトを削除',
  /** Disclaimer text shown on invalid Portable Text value, when an action is available to unblock the user, but it is not guaranteed to be safe */
  'inputs.portable-text.invalid-value.action-disclaimer':
    '注意: 上記のアクションを実行することは一般的に安全ですが、不安な場合はスタジオの設定責任者に連絡してください。',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` has a child with key `{{childKey}}` of type `{{childType}}` which is not allowed by the schema definition */
  'inputs.portable-text.invalid-value.disallowed-child-type.action': 'オブジェクトを削除する',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` has a child with key `{{childKey}}` of type `{{childType}}` which is not allowed by the schema definition */
  'inputs.portable-text.invalid-value.disallowed-child-type.description':
    'キー<code>{{key}}</code>を持つブロックのキー{{childKey}}を持つ子はタイプ<code>{{childType}}</code>であり、スキーマでは許可されていません。',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` has a type (`{{typeName}}`) that is not an allowed block type for this field */
  'inputs.portable-text.invalid-value.disallowed-type.action': 'ブロックを削除する',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` has a type (`{{typeName}}`) that is not an allowed block type for this field */
  'inputs.portable-text.invalid-value.disallowed-type.description':
    'キー<code>{{key}}</code>を持つブロックは、<code>{{typeName}}</code>タイプであり、スキーマによって許可されていないタイプです。',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` contains no children */
  'inputs.portable-text.invalid-value.empty-children.action': '空のテキストスパンを挿入する',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` contains no children */
  'inputs.portable-text.invalid-value.empty-children.description':
    'キー<code>{{key}}</code>を持つテキストブロックにテキストスパンがありません。',
  /** Label for the button to ignore invalid values in the Portable Text editor */
  'inputs.portable-text.invalid-value.ignore-button.text': '無視する',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` has a `_type` property that is set to `block`, but the block type defined in schema has a different name (`{{expectedTypeName}}`) */
  'inputs.portable-text.invalid-value.incorrect-block-type.action':
    'タイプ<code>{{expectedTypeName}}</code>を使用する',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` has a `_type` property that is set to `block`, but the block type defined in schema has a different name (`{{expectedTypeName}}`) */
  'inputs.portable-text.invalid-value.incorrect-block-type.description':
    'キー<code>{{key}}</code>を持つブロックのタイプ名が無効です。スキーマによると、<code>{{expectedTypeName}}</code>であるべきです。',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` has a span with key `{{childKey}}` that has a missing or invalid `text` property */
  'inputs.portable-text.invalid-value.invalid-span-text.action': '空のテキスト値を設定する',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` has a span with key `{{childKey}}` that has a missing or invalid `text` property */
  'inputs.portable-text.invalid-value.invalid-span-text.description':
    'キー<code>{{key}}</code>を持つブロックのキー{{childKey}}を持つスパンには、欠落しているか無効な<code>text</code>プロパティがあります。',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` is missing a `_type` property, but seems to be a block of type `{{expectedTypeName}}` */
  'inputs.portable-text.invalid-value.missing-block-type.action':
    'タイプ<code>{{expectedTypeName}}</code>を使用する',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` is missing a `_type` property, but seems to be a block of type `{{expectedTypeName}}` */
  'inputs.portable-text.invalid-value.missing-block-type.description':
    'キー<code>{{key}}</code>を持つブロックにタイプ名がありません。スキーマによると、<code>{{expectedTypeName}}</code>であるべきです。',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` has a child at `{{index}}` which is missing `_key` property */
  'inputs.portable-text.invalid-value.missing-child-key.action': 'ランダムなキーを割り当てる',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` has a child at `{{index}}` which is missing `_key` property */
  'inputs.portable-text.invalid-value.missing-child-key.description':
    'キー<code>{{key}}</code>を持つブロックのインデックス<code>{{index}}</code>にある子には<code>_key</code>プロパティがありません。',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` has a child with key `{{childKey}}` which is missing a `_type` property */
  'inputs.portable-text.invalid-value.missing-child-type.action': 'オブジェクトを削除する',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` has a child with key `{{childKey}}` which is missing a `_type` property */
  'inputs.portable-text.invalid-value.missing-child-type.description':
    'キー<code>{{key}}</code>を持つブロックのキー{{childKey}}を持つ子には<code>_type</code>プロパティがありません。',
  /** Action presented when the Portable Text field value is invalid, when child at `{{index}}` is missing the required `_key` property */
  'inputs.portable-text.invalid-value.missing-key.action': 'ランダムなキーを割り当てる',
  /** Text explaining that the Portable Text field value is invalid, when child at `{{index}}` is missing the required `_key` property */
  'inputs.portable-text.invalid-value.missing-key.description':
    'インデックス<code>{{index}}</code>のブロックに必要な<code>_key</code>プロパティがありません。',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` has a missing or invalid `children` property */
  'inputs.portable-text.invalid-value.missing-or-invalid-children.action': 'ブロックを削除する',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` has a missing or invalid `children` property */
  'inputs.portable-text.invalid-value.missing-or-invalid-children.description':
    'キー<code>{{key}}</code>を持つテキストブロックに無効または欠落している`children`プロパティがあります。',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` has a missing or invalid `markDefs` property */
  'inputs.portable-text.invalid-value.missing-or-invalid-markdefs.action': 'プロパティを追加する',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` has a missing or invalid `markDefs` property */
  'inputs.portable-text.invalid-value.missing-or-invalid-markdefs.description':
    'キー<code>{{key}}</code>を持つテキストブロックに無効または欠落している`markDefs`プロパティがあります。',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` is missing a `_type` property  */
  'inputs.portable-text.invalid-value.missing-type.action': 'ブロックを削除する',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` is missing a `_type` property  */
  'inputs.portable-text.invalid-value.missing-type.description':
    'キー<code>{{key}}</code>を持つブロックにタイプ名がありません。',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` contains a non-object child at index `{{index}}` */
  'inputs.portable-text.invalid-value.non-object-child.action': 'アイテムを削除する',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` contains a non-object child at index `{{index}}` */
  'inputs.portable-text.invalid-value.non-object-child.description':
    'キー<code>{{key}}</code>を持つブロックのインデックス<code>{{index}}</code>にある子はオブジェクトではありません。',
  /** Action presented when the Portable Text field value is invalid, when the Portable Text field is not an array, or the array is empty */
  'inputs.portable-text.invalid-value.not-an-array.action': '値を未設定にする',
  /** Text explaining that the Portable Text field value is invalid, when the Portable Text field is not an array, or the array is empty */
  'inputs.portable-text.invalid-value.not-an-array.description':
    '値はPortable Textブロックの配列、またはundefinedでなければなりません。',
  /** Action presented when the Portable Text field value is invalid, when child at `{{index}}` is not an object */
  'inputs.portable-text.invalid-value.not-an-object.action': '項目を削除する',
  /** Text explaining that the Portable Text field value is invalid, when child at `{{index}}` is not an object */
  'inputs.portable-text.invalid-value.not-an-object.description':
    '<code>{{index}}</code>の項目はオブジェクトではありません。',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` contains marks (`{{orphanedMarks}}`) that are not supported by the current schema */
  'inputs.portable-text.invalid-value.orphaned-marks.action': '許可されていないマークを削除する',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` contains marks (`{{orphanedMarks}}`) that are not supported by the current schema */
  'inputs.portable-text.invalid-value.orphaned-marks.description':
    'キー<code>{{key}}</code>を持つテキストブロックには、スキーマで許可されていないマーク<code>({{orphanedMarks, list}})</code>が含まれています。',
  /** Title for the alert indicating that the Portable Text field has an invalid value */
  'inputs.portable-text.invalid-value.title': 'Portable Textの値が無効です',
  /** Title of "bulleted" list type */
  'inputs.portable-text.list-type.bullet': '箇条書きリスト',
  /** Title of numbered list type */
  'inputs.portable-text.list-type.number': '番号付きリスト',
  /** Title of the "h1" block style */
  'inputs.portable-text.style.h1': '見出し1',
  /** Title of the "h2" block style */
  'inputs.portable-text.style.h2': '見出し2',
  /** Title of the "h3" block style */
  'inputs.portable-text.style.h3': '見出し3',
  /** Title of the "h4" block style */
  'inputs.portable-text.style.h4': '見出し4',
  /** Title of the "h5" block style */
  'inputs.portable-text.style.h5': '見出し5',
  /** Title of the "h6" block style */
  'inputs.portable-text.style.h6': '見出し6',
  /** Title shown when multiple blocks of varying styles is selected */
  'inputs.portable-text.style.multiple': '複数',
  /** Title of fallback when no style is given for a block */
  'inputs.portable-text.style.none': 'スタイルなし',
  /** Title of the "normal" block style */
  'inputs.portable-text.style.normal': '標準',
  /** Title of the "quote" block style */
  'inputs.portable-text.style.quote': '引用',
  /** Label for the table lane that appends a column */
  'inputs.portable-text.table.add-column': '末尾に列を追加',
  /** Label for the table lane that appends a row */
  'inputs.portable-text.table.add-row': '末尾に行を追加',
  /** Aria label for a table column's drag/select handle */
  'inputs.portable-text.table.column-handle': '列ハンドル',
  /** Label for the trash chip that deletes the selected column */
  'inputs.portable-text.table.delete-column': '列を削除',
  /** Label for the trash chip that deletes the selected row */
  'inputs.portable-text.table.delete-row': '行を削除',
  /** Label for the table menu item that deletes the table */
  'inputs.portable-text.table.delete-table': 'テーブルを削除',
  /** Label for the table menu's header row toggle */
  'inputs.portable-text.table.header-row': 'ヘッダー行',
  /** Aria label for the dots that insert a row or column at a boundary */
  'inputs.portable-text.table.insert-here': 'ここに挿入',
  /** Aria label for the table menu button */
  'inputs.portable-text.table.menu-aria-label': 'テーブルオプション',
  /** Aria label for a table row's drag/select handle */
  'inputs.portable-text.table.row-handle': '行ハンドル',
  /** Label for the table menu item that selects the whole table */
  'inputs.portable-text.table.select-table': 'テーブルを選択',
  /** Tooltip on text whose annotation type is not defined in the schema */
  'inputs.portable-text.unknown-value.annotation': undefined, // 'Annotation not defined in the schema: {{name}}'
  /** Tooltip on a block whose list type is not defined in the schema */
  'inputs.portable-text.unknown-value.list-item': undefined, // 'List type not defined in the schema: {{name}}'
  /** Tooltip on text carrying a mark that is not defined in the schema */
  'inputs.portable-text.unknown-value.mark': undefined, // 'Mark not defined in the schema: {{name}}'
  /** Tooltip on a block whose style is not defined in the schema */
  'inputs.portable-text.unknown-value.style': undefined, // 'Style not defined in the schema: {{name}}'
  /** Label for action to clear the current value of the reference field */
  'inputs.reference.action.clear': 'クリア',
  /** Label for action to copy the current item (used within arrays) */
  'inputs.reference.action.copy': 'コピー',
  /** Label for action to create a new document from the reference input */
  'inputs.reference.action.create-new-document': '新規作成',
  /** Label for action to create a new document from the reference input, when there are multiple templates or document types to choose from */
  'inputs.reference.action.create-new-document-select': '新規作成…',
  /** Label for action to duplicate the current item to a new item (used within arrays) */
  'inputs.reference.action.duplicate': '複製',
  /** Label for action that opens the referenced document in a new tab */
  'inputs.reference.action.open-in-new-tab': '新しいタブで開く',
  /** Label for action to remove the reference from an array */
  'inputs.reference.action.remove': '削除',
  /** Label for action to replace the current value of the field */
  'inputs.reference.action.replace': '置き換え',
  /** Label for action to cancel a previously initiated replace action  */
  'inputs.reference.action.replace-cancel': '置き換えをキャンセル',
  /** The cross-dataset reference field currently has a reference, but the feature has been disabled since it was created. This explains what can/cannot be done in its current state. */
  'inputs.reference.cross-dataset.feature-disabled-actions':
    'このフィールドの既存の参照をクリアすることはできますが、機能が無効にされている限り、異なるドキュメントに変更することはできません。',
  /** A cross-dataset reference field exists but the feature has been disabled. A <DocumentationLink> component is available. */
  'inputs.reference.cross-dataset.feature-disabled-description':
    'この機能は無効にされています。<DocumentationLink>ドキュメント</DocumentationLink>で有効化する方法を読んでください。',
  /** Title for a warning telling the user that the current project does not have the "cross dataset references" feature */
  'inputs.reference.cross-dataset.feature-unavailable-title':
    '利用できない機能: クロスデータセット参照',
  /** The cross-dataset reference points to a document with an invalid type  */
  'inputs.reference.cross-dataset.invalid-type':
    '参照されたドキュメントは無効なタイプです ({{typeName}}) <JsonValue/>',
  /** The referenced document will open in a new tab (due to external studio) */
  'inputs.reference.document-opens-in-new-tab': 'このドキュメントは新しいタブで開きます',
  /** Error title for when the document is unavailable (for any possible reason) */
  'inputs.reference.error.document-unavailable-title': 'ドキュメントが利用できません',
  /** Error title for when the referenced document failed to be loaded */
  'inputs.reference.error.failed-to-load-document-title':
    '参照されたドキュメントの読み込みに失敗しました',
  /** Error title for when the reference search returned a document that is not an allowed type for the field */
  'inputs.reference.error.invalid-search-result-type-title':
    '検索がこのリファレンスに無効なタイプを返しました: "{{returnedType}}"',
  /** Error description for when the document referenced is not one of the types declared as allowed target types in schema */
  'inputs.reference.error.invalid-type-description':
    '参照されたドキュメント（<code>{{documentId}}</code>）はタイプ<code>{{actualType}}</code>です。スキーマによると、参照されるドキュメントは<AllowedTypes />のタイプのみにすることができます。',
  /** Error title for when the document referenced is not one of the types declared as allowed target types in schema */
  'inputs.reference.error.invalid-type-title': '無効なタイプのドキュメント',
  /** Error description for when the user does not have permissions to read the referenced document */
  'inputs.reference.error.missing-read-permissions-description':
    '参照されたドキュメントにアクセスできませんでした。権限が不足しているためです',
  /** Error title for when the user does not have permissions to read the referenced document */
  'inputs.reference.error.missing-read-permissions-title': '権限が不足しています',
  /** Error description for when the current reference value points to a document that does not exist (on weak references) */
  'inputs.reference.error.nonexistent-document-description':
    '参照されているドキュメントは存在しません（ID: <code>{{documentId}}</code>）。参照を削除するか、別のドキュメントに置き換えることができます。',
  /** Error title for when the current reference value points to a document that does not exist (on weak references) */
  'inputs.reference.error.nonexistent-document-title': '見つかりません',
  /** Label for button that clears the reference when it points to a document that does not exist (on weak references) */
  'inputs.reference.error.nonexistent-document.clear-button-label': 'クリア',
  /** Error title for when the search for a reference failed. Note that the message sent by the backend may not be localized. */
  'inputs.reference.error.search-failed-title': '参照検索に失敗しました',
  /** Label for when the GDR points to an invalid type  */
  'inputs.reference.global.invalid-type': '参照されたドキュメントのタイプが無効です ({{typeName}})',
  /** Alternative text for the image shown in cross-dataset reference input */
  'inputs.reference.image-preview-alt-text': '参照されたドキュメントの画像プレビュー',
  /** Description for alert shown when a reference in a live-edit document is marked as being weak, the referenced document exists, AND the reference is supposed to be have been strengthened on publish */
  'inputs.reference.incomplete-reference.finalize-action-description':
    '<strong>{{referencedDocument}}</strong>が公開されており、この参照は今確定されるべきです。',
  /** Title for alert shown when a reference in a live-edit document is marked as being weak, the referenced document exists, AND the reference is supposed to be have been strengthened on publish */
  'inputs.reference.incomplete-reference.finalize-action-title': '参照を確定する',
  /** Description for alert shown when a reference in a live-edit document points to a document that exists and has been published, but the reference is still marked as weak */
  'inputs.reference.incomplete-reference.strengthen-action-description':
    '<strong>{{referencedDocument}}</strong>が公開されており、この参照は今強い参照に変換されるべきです。',
  /** Title for alert shown when a reference in a live-edit document points to a document that exists and has been published, but the reference is still marked as weak */
  'inputs.reference.incomplete-reference.strengthen-action-title': '強い参照に変換する',
  /** Label for button that triggers the action that strengthen a reference */
  'inputs.reference.incomplete-reference.strengthen-button-label': '強い参照に変換する',
  /** Label for button that triggers a retry attempt for reference metadata  */
  'inputs.reference.metadata-error.retry-button-label': '再試行',
  /** Title for alert shown when reference metadata fails to be loaded */
  'inputs.reference.metadata-error.title': '参照メタデータを読み込めません',
  /** Message shown when no documents were found that matched the given search string */
  'inputs.reference.no-results-for-query':
    '<strong>“{{searchTerm}}”</strong>に一致する結果はありません',
  /** Text for tooltip showing when a document was edited, using relative time (eg "how long ago was it edited?") */
  'inputs.reference.preview.edited-at-time': '編集された<RelativeTime/>',
  /** Accessibility label for icon indicating that document does _not_ have any unpublished changes */
  'inputs.reference.preview.has-no-unpublished-changes-aria-label': '未公開の編集はありません',
  /** Accessibility label for icon indicating that document has unpublished changes */
  'inputs.reference.preview.has-unpublished-changes-aria-label': '編集された',
  /** Accessibility label for icon indicating that document does _not_ have a published version */
  'inputs.reference.preview.is-not-published-aria-label': '未公開',
  /** Accessibility label for icon indicating that document has a published version */
  'inputs.reference.preview.is-published-aria-label': '公開済み',
  /** Text for tooltip indicating that a document has no unpublished edits */
  'inputs.reference.preview.no-unpublished-edits': '未公開の編集はありません',
  /** Text for tooltip indicating that a document has not yet been published */
  'inputs.reference.preview.not-published': '未公開',
  /** Text for tooltip showing when a document was published, using relative time (eg "how long ago was it published?") */
  'inputs.reference.preview.published-at-time': '<RelativeTime/>に公開されました',
  /** The referenced document no longer exist and might have been deleted (for weak references) */
  'inputs.reference.referenced-document-does-not-exist':
    '参照されたドキュメントはもう存在せず、削除された可能性があります（ドキュメントID: <code>{{documentId}}</code>）。',
  /** The referenced document could not be displayed to the user because of insufficient permissions */
  'inputs.reference.referenced-document-insufficient-permissions':
    '不十分な権限のため、参照されたドキュメントにアクセスできませんでした',
  /** Label for when the reference input is resolving the initial value for an item */
  'inputs.reference.resolving-initial-value': '初期値を解決中…',
  /** Placeholder shown in a reference input with no current value */
  'inputs.reference.search-placeholder': '検索するために入力してください',
  /** Explanation of the consequences of leaving the reference as strong instead of weak */
  'inputs.reference.strength-mismatch.is-strong-consquences':
    'この参照を弱いものに変換するか、この参照を削除することなく参照文書を削除することはできません。',
  /** Description for alert shown when a reference is supposed to be weak, but the actual value is strong */
  'inputs.reference.strength-mismatch.is-strong-description':
    'この参照は<em>強い</em>ですが、現在のスキーマによると<em>弱い</em>であるべきです。',
  /** Explanation of the consequences of leaving the reference as weak instead of strong */
  'inputs.reference.strength-mismatch.is-weak-consquences':
    'これにより、この参照を削除することなく参照されている文書を削除することが可能になり、このフィールドが存在しない文書を参照することになります。',
  /** Description for alert shown when a reference is supposed to be strong, but the actual value is weak */
  'inputs.reference.strength-mismatch.is-weak-description':
    'この参照は<em>弱い</em>ですが、現在のスキーマによると<em>強い</em>であるべきです。',
  /** Label for button that triggers the action that strengthens a reference on strength mismatch */
  'inputs.reference.strength-mismatch.strengthen-button-label': '強い参照に変換する',
  /** Title for alert shown when a reference is supposed to be weak/strong, but the actual value is the opposite of what it is supposed to be */
  'inputs.reference.strength-mismatch.title': '参照の強さの不一致',
  /** Label for button that triggers the action that weakens a reference on strength mismatch */
  'inputs.reference.strength-mismatch.weaken-button-label': '弱い参照に変換',
  /** Label for action to clear the current value of the select field */
  'inputs.select.action.clear': 'クリア',
  /** Action message for generating the slug */
  'inputs.slug.action.generate': '生成',
  /** Loading message for when the input is actively generating a slug */
  'inputs.slug.action.generating': '生成中…',
  /** Error message for when the source to generate a slug from is missing */
  'inputs.slug.error.missing-source':
    'ソースがありません。スキーマの{{schemaType}}タイプでソースを確認してください',
  /** Placeholder for an empty tag input */
  'inputs.tags.placeholder': 'タグを入力してENTERを押してください…',
  /** Placeholder for an empty tag input on touch devices */
  'inputs.tags.placeholder_touch': 'タグを入力…',
  /** Convert to `{{targetType}}` */
  'inputs.untyped-value.convert-button.text': '<code>{{targetType}}</code>に変換',
  /** Encountered an object value without a <code>_type</code> property. */
  'inputs.untyped-value.description':
    '<code>_type</code>プロパティのないオブジェクト値に遭遇しました。',
  /** Either remove the <code>name</code> property of the object declaration, or set <code>_type</code> property on items. */
  'inputs.untyped-value.details.description':
    'オブジェクト宣言の<code>name</code>プロパティを削除するか、アイテムに<code>_type</code>プロパティを設定してください。',
  /** Current value (<code>object</code>): */
  'inputs.untyped-value.details.json-dump-prefix': '現在の値 (<code>object</code>):',
  /** The following types are valid here according to schema: */
  'inputs.untyped-value.details.multi-type-description':
    'スキーマによると、ここで有効なタイプは以下の通りです:',
  /** Developer info */
  'inputs.untyped-value.details.title': '開発者情報',
  /** Property value missing <code>_type</code> */
  'inputs.untyped-value.title': 'プロパティ値に<code>_type</code>がありません',
  /** Unset value */
  'inputs.untyped-value.unset-item-button.text': '値を未設定にする',
  /** Select video */
  'inputs.video.select-dialog.title': '「{{targetTitle}}」の動画を選択',

  /** The fallback explanation if no context is provided */
  'insufficient-permissions-message.not-authorized-explanation':
    'この機能にアクセスする権限がありません。',
  /** The explanation when unable to create any document at all */
  'insufficient-permissions-message.not-authorized-explanation_create-any-document':
    'ドキュメントを作成する権限がありません。',
  /** The explanation when unable to create a particular document */
  'insufficient-permissions-message.not-authorized-explanation_create-document':
    'このドキュメントを作成する権限がありません。',
  /** The explanation when unable to create a particular type of document */
  'insufficient-permissions-message.not-authorized-explanation_create-document-type':
    'この種類のドキュメントを作成する権限がありません。',
  /** The explanation when unable to create a new reference in a document */
  'insufficient-permissions-message.not-authorized-explanation_create-new-reference':
    '新しいリファレンスを作成する権限がありません。',
  /** The explanation when unable to delete a particular document */
  'insufficient-permissions-message.not-authorized-explanation_delete-document':
    'このドキュメントを削除する権限がありません。',
  /** The explanation when unable to delete a schedule on scheduled publishing */
  'insufficient-permissions-message.not-authorized-explanation_delete-schedules':
    'スケジュールを削除する権限がありません。',
  /** The explanation when unable to discard changes in a particular document */
  'insufficient-permissions-message.not-authorized-explanation_discard-changes':
    'このドキュメントの変更を破棄する権限がありません。',
  /** The explanation when unable to duplicate a particular document */
  'insufficient-permissions-message.not-authorized-explanation_duplicate-document':
    'このドキュメントを複製する権限がありません。',
  /** The explanation when unable to edit a schedule on scheduled publishing */
  'insufficient-permissions-message.not-authorized-explanation_edit-schedules':
    'スケジュールを編集する権限がありません。',
  /** The explanation when unable to execute a schedule on scheduled publishing */
  'insufficient-permissions-message.not-authorized-explanation_execute-schedules':
    'スケジュールを実行する権限がありません。',
  /** The explanation when unable to publish a particular document */
  'insufficient-permissions-message.not-authorized-explanation_publish-document':
    'このドキュメントを公開する権限がありません。',
  /** The explanation when unable to unpublish a particular document */
  'insufficient-permissions-message.not-authorized-explanation_unpublish-document':
    'このドキュメントの公開を取り消す権限がありません。',
  /** Appears after the not-authorized message. Lists the current roles. */
  'insufficient-permissions-message.roles': 'あなたのロール: <Roles/>',
  /** The title for the insufficient permissions message component */
  'insufficient-permissions-message.title': '権限が不足しています',

  /** Body of the logged-out banner shown above the login form for an unknown reason */
  'login.logged-out.generic': 'セッションが無効になりました。再度サインインしてください。',
  /** Body of the logged-out banner shown above the login form when the session expired */
  'login.logged-out.session-expired':
    'セッションの有効期限が切れました。再度サインインしてください。',
  /** Title of the banner shown above the login form after the studio logs the user out */
  'login.logged-out.title': 'ログアウトされました',
  /** Shown above the authorization server's reason when it refused the sign-in */
  'login.oauth.authorization-failed': undefined, // 'Couldn\'t sign in'
  /** Reference below the reason the sign-in was refused, with the OAuth error code the authorization server returned (eg `invalid_target`) */
  'login.oauth.error-code': undefined, // 'Error code: {{code}}'
  /** Shown in place of the authorization server's reason when it refused to sign in to the workspace's project (`invalid_target`) */
  'login.oauth.invalid-target-hint': undefined, // 'This account doesn\'t have access to this project, or the project doesn\'t allow signing in through this Studio. Sign in with another account, or contact your project admin.'
  /** Button on the login screen of a Studio that signs in with OAuth */
  'login.oauth.sign-in': undefined, // 'Sign in with Sanity'
  /** Shown above the reason when the Studio could not start signing in with OAuth */
  'login.oauth.sign-in-failed': undefined, // 'Couldn\'t start signing in'
  /** Heading on the login screen of a Studio that signs in with OAuth */
  'login.oauth.title': undefined, // 'Sign in to continue'

  /** Unexpected error: `{{error}}` */
  'member-field-error.unexpected-error': '予期せぬエラー: {{error}}',

  /** Message shown in the releases and variants menus when the filter matches nothing. `{{filter}}` is the query. */
  'navbar.filter.no-matches': undefined, // 'Nothing matches "{{filter}}"'
  /** Default option label when no variant is selected. */
  'navbar.variant.default': undefined, // 'Default'
  /** Placeholder for the variant filter input in the dropdown. */
  'navbar.variant.filter-placeholder': undefined, // 'Search variant definitions…'
  /** New audience option label for the menu item dropdown in the variants selection menu. */
  'navbar.variant.menu.new-audience': undefined, // 'New audience'
  /** View all option label for the menu item dropdown in the variants selection menu. */
  'navbar.variant.menu.view-all': undefined, // 'View all variant definitions'
  /** Tooltip for the link that opens an audience's page from the variants selection menu. */
  'navbar.variant.menu.view-variant': undefined, // 'View audience'
  /** Accessible label for the link that opens an audience's page from the variants selection menu. */
  'navbar.variant.menu.view-variant-aria-label': undefined, // 'View audience {{title}}'

  /** Text shown in warning when browser is using HTTP1 to communicate with the Sanity API */
  'network-check.slow-protocol-warning.description':
    'お使いのブラウザは、Sanityと通信するために古いHTTPプロトコルを使用しています。これにより、パフォーマンスが大幅に低下する可能性があります。',
  /** Text for link that takes the user to the Sanity documentation to learn more about the HTTP1 issue */
  'network-check.slow-protocol-warning.learn-more-button.text': '詳しくはこちら',
  /** Tooltip for the link that takes the user to the Sanity documentation about the HTTP1 issue */
  'network-check.slow-protocol-warning.learn-more-button.tooltip': undefined, // 'Opens the Sanity documentation in a new tab'
  /** Text for link that takes the user to the Sanity documentation to learn more about the HTTP1 issue */
  'network-check.slow-protocol-warning.snooze-button.text': 'このセッションでは再表示しない',
  /** Title text for the warning dialog when browser is using HTTP1 to communicate with the Sanity API */
  'network-check.slow-protocol-warning.title': 'ブレーキがかかっています',

  /** Button label for "Create new document" button */
  'new-document.button': '新規作成',
  /**
   * Tooltip message displayed when hovering/activating the "Create new document" action,
   * when there are templates/types available for creation
   */
  'new-document.create-new-document-label': '新しいドキュメント…',
  /** Placeholder for the "filter" input within the new document menu */
  'new-document.filter-placeholder': 'フィルター',
  /** Loading indicator text within the new document menu */
  'new-document.loading': '読み込み中…',
  /** Accessibility label for the list displaying options in the new document menu */
  'new-document.new-document-aria-label': '新しいドキュメント',
  /** Message for when there are no document type options in the new document menu */
  'new-document.no-document-types-found': 'ドキュメントタイプが見つかりません',
  /**
   * Tooltip message displayed when hovering/activating the "Create new document" action,
   * when there are no templates/types to create from
   */
  'new-document.no-document-types-label': 'ドキュメントタイプがありません',
  /** Message for when no results are found for a specific search query in the new document menu */
  'new-document.no-results': '<strong>{{searchQuery}}</strong>に対する結果はありません',
  /** Aria label for the button that opens the "Create new document" popover/dialog */
  'new-document.open-dialog-aria-label': '新しいドキュメントを作成',
  /** Title for "Create new document" dialog */
  'new-document.title': '新しいドキュメントを作成',

  /** @deprecated Label for button that will make the browser reload when users' studio version is out-of-date */
  'package-version.new-package-available.reload-button': 'リロード',
  /** @deprecated Title of the alert for studio users when packages in their studio are out-of-date */
  'package-version.new-package-available.title': 'Sanity Studioが更新されました',

  /** Accessible name and tooltip for the button that clears the selected global perspective */
  'perspective.action.clear': undefined, // 'Clear selection'

  /** Label for action to invite members to the current studio project */
  'presence.action.manage-members': 'メンバーを管理する',
  /** Accessibility label for presence menu button */
  'presence.aria-label': 'ここにいる人',
  /** Message description for when no one else is currently present */
  'presence.no-one-else-description':
    'プロジェクトに人を招待して、オンライン状態を確認しましょう。',
  /** Message title for when no one else is currently present */
  'presence.no-one-else-title': '他に誰もいません',
  /** Message for when a user is not in a document (displayed in the global presence menu) */
  'presence.not-in-a-document': 'ドキュメントにいません',
  /** Tooltip content text for presence menu button */
  'presence.tooltip-content': '誰がここにいる',
  /** Tooltip text for document previews when one user is editing the document in a release */
  'presence.tooltip.one': undefined, // '{{displayName}} is editing this document in the "{{releaseTitle}}" release right now'
  /** Tooltip text for document previews when one user is editing a published or draft document */
  'presence.tooltip.one-without-release': undefined, // '{{displayName}} is editing this document right now'
  /** Release title used in the document preview presence tooltip when the release has no title */
  'presence.tooltip.untitled-release': undefined, // 'Untitled'

  /** Fallback title shown when a preview does not provide a title */
  'preview.default.title-fallback': '無題',
  /** Fallback preview value for types that have "no value" (eg null, undefined) */
  'preview.fallback.no-value': '（値なし）',
  /** Alternative text for image being shown while image is being uploaded, in previews */
  'preview.image.file-is-being-uploaded.alt-text': '現在アップロード中の画像',

  /** Compact relative time in the past, in days, eg "3 days ago" (plural) */
  'relative-time.compact.days-ago_other': undefined, // '{{count}} days ago'
  'relative-time.just-now': 'たった今',

  /** Action message to add document to new release */
  'release.action.add-to-new-release': 'リリースに追加',
  /** Action message to add document to release */
  'release.action.add-to-release': '{{title}}に追加',
  /** Tooltip message for document that is already added to release */
  'release.action.already-exists-in-release': 'ドキュメントはすでにリリースに存在しています',
  /** Action message for when document is already in release  */
  'release.action.already-in-release': '既にリリース{{title}}に含まれています',
  /** Action message for when you click to view all versions you can copy the current document to */
  'release.action.copy-to': 'バージョンをコピーする',
  /** Action message for creating new releases */
  'release.action.create-new': '新しいリリース',
  /** Description for toast when version creation failed */
  'release.action.create-version.failure': 'バージョンの作成に失敗しました',
  /** Action message for deleting a scheduled publish */
  'release.action.delete-schedule': 'スケジュールを削除',
  /** Action message for when document is already in release  */
  'release.action.discard-version': 'バージョンを破棄',
  /** Description for toast when version discarding failed */
  'release.action.discard-version.failure': 'バージョンの破棄に失敗しました',
  /** Tooltip/label for the action that opens the release edit dialog on the detail page */
  'release.action.edit-details': '詳細を編集',
  /** Action message for editing the schedule of a scheduled publish */
  'release.action.edit-schedule': 'スケジュールを編集',
  /** Action message for when a new release is created off an existing version, draft or published document */
  'release.action.new-release': '新規リリース',
  'release.action.new-release.limit-reached_other':
    'このワークスペースは{{count}}リリースに制限されています',
  /** Action message for pausing a scheduled draft so it can be edited */
  'release.action.pause-to-edit': undefined, // 'Pause to edit'
  /** Tooltip message for not having permissions for creating new releases */
  'release.action.permission.error': 'このアクションを実行する権限がありません',
  /** Action message for running a scheduled draft immediately */
  'release.action.publish-now': '今すぐ公開',
  /** Error message description for when a version is reverted from being unpublished */
  'release.action.revert-unpublish-version.failure.description':
    'もう一度お試しいただくか、接続を確認してください。ドキュメントは引き続き、リリース時に非公開になります。',
  /** Error message title for when a version is reverted from being unpublished */
  'release.action.revert-unpublish-version.failure.title':
    'リリース時の非公開設定を元に戻すことに失敗しました。',
  /** Action message description for when a version is reverted from being unpublished */
  'release.action.revert-unpublish-version.success.description':
    'このバージョンを編集できるようになりました。',
  /** Action message title for when a version is reverted from being unpublished */
  'release.action.revert-unpublish-version.success.title':
    'リリース時の非公開設定を元に戻すことに成功しました。',
  /** Action message for scheduling a paused draft */
  'release.action.schedule-publish': '公開をスケジュール',
  /** Error message for when a version is set to be unpublished */
  'release.action.unpublish-version.failure':
    'リリースで未公開に設定するバージョンの設定に失敗しました',
  /** Action message for when a version is set to be unpublished successfully */
  'release.action.unpublish-version.success':
    '<strong>{{title}}</strong>をリリースで未公開に設定することに成功しました',
  /** Action message for when the view release is pressed */
  'release.action.view-release': 'リリースを表示',
  /** Action message for when the view scheduled drafts is pressed */
  'release.action.view-scheduled-drafts': 'スケジュール済み下書きを見る',
  /** Label for banner when release is scheduled */
  'release.banner.scheduled-for-publishing-on': '{{date}}に公開予定',
  /** Label for button to show other variants in the document perspective list */
  'release.chip.button.other-variants_other': '+{{count}} バリアント',
  /** Label for button to show other versions in the document perspective list */
  'release.chip.button.other-versions_other': '+{{count}}バージョン',
  /** Label for Draft chip in document header */
  'release.chip.draft': 'ドラフト',
  /** Label for Draft chip in global header */
  'release.chip.global.drafts': 'ドラフト',
  /** Label for Published chip in document header */
  'release.chip.published': '公開済み',
  /** Label for tooltip in chip when document is in an archived release */
  'release.chip.tooltip.archived': 'このリリースはアーカイブされており、編集できません。',
  /** Label for tooltip in chip with the created date */
  'release.chip.tooltip.created-date': '作成日 {{date}}',
  /** Label for tooltip in draft chip when it's a live edit document */
  'release.chip.tooltip.draft-disabled.live-edit':
    'このドキュメントはライブ編集モードで、ドラフトは無効です',
  /** Label for tooltip in chip with the lasted edited date */
  'release.chip.tooltip.edited-date': '編集日 {{date}}',
  /** Label for tooltip in chip when document is intended for a future release that hasn't been scheduled */
  'release.chip.tooltip.intended-for-date': '{{date}}用に意図されています',
  /** Label for tooltip in chip when there is no recent draft edits */
  'release.chip.tooltip.no-edits': '編集なし',
  /** Label for tooltip in chip when document isn't published */
  'release.chip.tooltip.not-published': '未公開',
  'release.chip.tooltip.other-variants_other': '{{count}} バリアント',
  'release.chip.tooltip.other-versions_other': 'リリース外の追加{{count}}バージョン',
  /** Label for tooltip in chip with the published date */
  'release.chip.tooltip.published-date': '公開日 {{date}}',
  /** Label for tooltip in chip when document is in a release that has been scheduled */
  'release.chip.tooltip.scheduled-for-date': '{{date}}に予定されています',
  /** Label for tooltip in scheduled chip without a known date */
  'release.chip.tooltip.unknown-date': '不明な日付',
  /** Label for tooltip on deleted release */
  'release.deleted-tooltip': 'このリリースは削除されました',
  /** Title for copying version to a new release dialog */
  'release.dialog.copy-to-release.title': '新しいリリースにバージョンをコピー',
  /** Title for action create a release */
  'release.dialog.create.confirm': 'リリースを作成',
  /** Title for creating releases dialog */
  'release.dialog.create.title': 'リリースを作成',
  /** Body text when deleting scheduled draft and draft is already up to date */
  'release.dialog.delete-schedule-draft.body-already-current':
    'このスケジュールされたドラフトを削除しますか？あなたのドラフトはすでに最新です。',
  /** Body text when deleting scheduled draft and changes will be saved to draft */
  'release.dialog.delete-schedule-draft.body-will-save-to-draft':
    'このスケジュールされたドラフトを削除しますか？変更はドラフトに保存されます。',
  /** Body text when deleting scheduled draft with checkbox shown for user choice */
  'release.dialog.delete-schedule-draft.body-with-choice':
    'このスケジュールされたドラフトを削除しますか？',
  /** Confirm button text for deleting a scheduled draft */
  'release.dialog.delete-schedule-draft.confirm': 'はい、スケジュールを削除',
  /** Checkbox label for copying scheduled draft to draft before deletion */
  'release.dialog.delete-schedule-draft.copy-checkbox':
    'スケジュールされた変更をドラフトにコピーして保持する（推奨）',
  /** Explanation text shown when scheduled draft has different changes than current draft */
  'release.dialog.delete-schedule-draft.different-changes-explanation':
    'あなたのスケジュールされたドラフトは現在のドラフトと異なる変更があります。',
  /** Header for the dialog confirming deletion of a scheduled draft */
  'release.dialog.delete-schedule-draft.header': 'スケジュールされたドラフトを削除',
  /** Explanation text shown when the current draft could not be read */
  'release.dialog.delete-schedule-draft.unresolved-draft-explanation': undefined, // 'Your current draft could not be loaded. Copying your scheduled changes will overwrite it.'
  /** Explanation text shown when the scheduled draft could not be read */
  'release.dialog.delete-schedule-draft.unresolved-scheduled-draft-explanation': undefined, // 'Your scheduled draft could not be loaded. Copying it could overwrite your draft with the wrong content.'
  /** Body text for change schedule dialog */
  'release.dialog.edit-schedule.body': '予定された公開のための新しい日付と時間を選択してください。',
  /** Confirm button text for change schedule dialog */
  'release.dialog.edit-schedule.confirm': 'スケジュールを更新',
  /** Header for change schedule dialog */
  'release.dialog.edit-schedule.header': 'スケジュールを変更',
  /** Label for the save action in the edit release dialog */
  'release.dialog.edit.confirm': '保存',
  /** Field label for the release description in the edit release dialog */
  'release.dialog.edit.description-label': '説明',
  /** Title for the edit release dialog */
  'release.dialog.edit.title': 'リリースを編集',
  /** Field label for the release title in the edit release dialog */
  'release.dialog.edit.title-label': 'タイトル',
  /** Body text for the dialog confirming running a scheduled draft immediately */
  'release.dialog.publish-scheduled-draft.body':
    'この予定された下書きをすぐに公開してもよろしいですか？',
  /** Confirm button text for running a scheduled draft immediately */
  'release.dialog.publish-scheduled-draft.confirm': 'はい、今すぐ実行',
  /** Header for the dialog confirming running a scheduled draft immediately */
  'release.dialog.publish-scheduled-draft.header': '下書きを今すぐ公開',
  /** Label for description in tooltip to explain release types */
  'release.dialog.tooltip.description':
    'これにより、複数のバージョンで作業しているときにドキュメントが競合しているかどうかを表示することができます。',
  /** Label for noting that a release time is not final */
  'release.dialog.tooltip.note':
    '注意：リリースの時間を変更し、後でスケジュールされた公開の正確な時間を設定することができます。',
  /** Title for tooltip to explain release time */
  'release.dialog.tooltip.title': 'リリースのおおよその時間',
  /** The placeholder text when the release doesn't have a description */
  'release.form.placeholder-describe-release': 'リリースの説明を記入してください…',
  /** Tooltip for button to hide release visibility */
  'release.layer.hide': 'リリースを非表示にする',
  /** Label for the release menu */
  'release.menu.label': 'リリースメニュー',
  /** Menu item label for scheduled drafts */
  'release.menu.scheduled-drafts': 'スケジュールされた下書きを見る',
  /** Menu item label for scheduled drafts, in the releases menu of a studio with the variants beta */
  'release.menu.scheduled-drafts-variants': undefined, // 'View scheduled drafts'
  /** Tooltip for the release menu */
  'release.menu.tooltip': 'アクション',
  /** Menu item label for viewing content releases */
  'release.menu.view-releases': 'コンテンツリリースを見る',
  /** Menu item label for viewing content releases, in the releases menu of a studio with the variants beta */
  'release.menu.view-releases-variants': undefined, // 'View content releases'
  /** Label above a release's title in the navbar perspective chip's tooltip */
  'release.navbar.chip-label.release': undefined, // 'Release'
  /** Label above "Drafts" or "Published" in the navbar perspective chip's tooltip */
  'release.navbar.chip-label.version': undefined, // 'Version'
  /** Label for draft perspective in navbar */
  'release.navbar.drafts': 'ドラフト',
  /** Placeholder for the releases perspective filter. */
  'release.navbar.filter-placeholder': undefined, // 'Find a version or release'
  /** Placeholder for the perspective filter in a studio with content releases off, where the menu lists no releases. */
  'release.navbar.filter-placeholder-no-releases': undefined, // 'Search versions…'
  /** Placeholder for the releases perspective filter in a studio with the variants beta. */
  'release.navbar.filter-placeholder-variants': undefined, // 'Search versions and releases…'
  /** Accessible name for the chevron that opens the releases menu */
  'release.navbar.open-releases': undefined, // 'Open releases'
  /** Label for published releases in navbar */
  'release.navbar.published': '公開済み',
  /** Tooltip for releases navigation in navbar */
  'release.navbar.tooltip': 'リリース',
  /** Accessible label for the link that opens a release's page from the global perspective menu */
  'release.navbar.view-release-aria-label': undefined, // 'View release {{title}}'
  /** The placeholder text when the release doesn't have a title */
  'release.placeholder-untitled-release': '無題のリリース',
  /** Description for warning that the published schedule time is in the past */
  'release.schedule-dialog.publish-date-in-past-warning':
    '将来の時間と日付にスケジュールしてください。',
  /** Label for date picker when scheduling a release */
  'release.schedule-dialog.select-publish-date-label': '公開日',
  /** The toast description that will be shown when the user has a release perspective which is now archived */
  'release.toast.archived-release.description': 'このリリースはピン留めが解除されました',
  /** The toast title that will be shown when the user has a release perspective which is now archived */
  'release.toast.archived-release.title': "'{{title}}' リリースはアーカイブされました",
  /** The toast title that will be shown the creating a release fails */
  'release.toast.create-release-error.title': 'リリースの作成に失敗しました',
  /** Error toast for deleting a scheduled draft */
  'release.toast.delete-schedule-draft.error':
    'スケジュールされた下書きドキュメント<strong>{{title}}</strong>の削除に失敗しました：{{error}}',
  /** Success toast for deleting a scheduled draft */
  'release.toast.delete-schedule-draft.success':
    'スケジュールされた下書きドキュメント<strong>{{title}}</strong>が削除されました。',
  /** The toast title shown when saving edits to a release's details fails */
  'release.toast.edit-release-error.title': 'リリースの詳細を保存できませんでした',
  /** The toast title that will be shown when the user has a release perspective which is now deleted
   * @deprecated – no longer needed
   * */
  'release.toast.not-found-release.title': "'{{title}}' リリースが見つかりませんでした",
  /** Error toast for pausing a scheduled draft */
  'release.toast.pause-scheduled-draft.error':
    'スケジュールされた下書きドキュメント<strong>{{title}}</strong>の一時停止に失敗しました：{{error}}',
  /** Error toast for running a scheduled publish immediately */
  'release.toast.publish-scheduled-draft.error':
    'スケジュールされた下書きドキュメント<strong>{{title}}</strong>の公開に失敗しました：{{error}}',
  /** Success toast for running a scheduled publish immediately */
  'release.toast.publish-scheduled-draft.success':
    'スケジュールされた下書きドキュメント<strong>{{title}}</strong>が公開されました。',
  /** The toast description that will be shown when the user has a release perspective which is now published */
  'release.toast.published-release.description': 'このリリースはピン留めが解除されました',
  /** The toast title that will be shown when the user has a release perspective which is now published */
  'release.toast.published-release.title': "'{{title}}' リリースが公開されました",
  /** The toast title shown when a link selects a release in a studio with content releases off. `{{name}}` is the release id from the link */
  'release.toast.releases-off-perspective.title': undefined, // 'Releases are off in this studio, so this link opens without its release'
  /** Error toast for rescheduling a draft */
  'release.toast.reschedule-scheduled-draft.error':
    'スケジュールされた下書きドキュメント<strong>{{title}}</strong>の再スケジュールに失敗しました：{{error}}',
  /** Success toast for rescheduling a draft */
  'release.toast.reschedule-scheduled-draft.success':
    'スケジュールされた下書きドキュメント<strong>{{title}}</strong>のスケジュールが変更されました。',
  /** Error toast for scheduling a paused draft */
  'release.toast.schedule-publish.error': '下書きのスケジュールに失敗しました：{{error}}',
  /** Success toast for scheduling a paused draft */
  'release.toast.schedule-publish.success': 'ドラフトのスケジュール設定に成功しました',
  /** The toast title that will be shown when the user has a scheduled draft perspective which is now published */
  'release.toast.scheduled-draft-published.title': 'スケジュールされた下書きが公開されました',
  /** Label for when a version of a document has already been added to the release */
  'release.tooltip.already-added': 'このドキュメントのバージョンはすでに追加されています',
  /** Label for when a release is scheduled / scheduling and a user can't add a document version to it */
  'release.tooltip.locked':
    'このリリースはスケジュールされています。ドキュメントを追加するにはスケジュールを解除してください。',
  /** Label for the release type 'as soon as possible' */
  'release.type.asap': 'できるだけ早く',
  /** Label for the release type 'at time', meaning it's a release with a scheduled date */
  'release.type.scheduled': '指定時刻',
  /** Label for the release type 'undecided' */
  'release.type.undecided': '未定',
  /** Tooltip for the dropdown to show all versions of document */
  'release.version-list.tooltip': 'すべてのドキュメントバージョンを見る',

  /** Button text for contacting support in the releases misconfiguration dialog */
  'releases.upsell.misconfiguration.contact-support': 'サポートに連絡する',
  /** Header for the releases misconfiguration dialog */
  'releases.upsell.misconfiguration.header': 'コンテンツリリースの設定問題',
  /** Message shown in the releases misconfiguration dialog */
  'releases.upsell.misconfiguration.message':
    'あなたのプロジェクトにはコンテンツリリースが有効になっていますが、リリース制限の設定に問題があるようです。コンテンツリリースが適切に設定されるようにサポートに連絡してください。',

  /** Confirm button text for the schedule publish dialog */
  'schedule-publish-dialog.confirm': 'スケジュールする',
  /** Description for the schedule publish dialog */
  'schedule-publish-dialog.description': 'このドキュメントをいつ公開するか選択してください。',
  /** Header for the schedule publish dialog */
  'schedule-publish-dialog.header': 'ドラフトの公開をスケジュールする',

  /** Title for a scheduled draft release */
  'scheduled-drafts.release.title': '予定された公開',

  /** Label for the dataset of the workspace whose schema failed to compile */
  'schema-errors.location.dataset': undefined, // 'Dataset'
  /** Label for the project ID of the workspace whose schema failed to compile */
  'schema-errors.location.project-id': undefined, // 'Project ID'
  /** Label for the source within the workspace whose schema failed to compile
   * @deprecated no longer in use
   */
  'schema-errors.location.source': undefined, // 'Source'
  /** Title for the section naming the workspace whose schema failed to compile */
  'schema-errors.location.title': undefined, // 'Error location'
  /** Label for the workspace whose schema failed to compile */
  'schema-errors.location.workspace': undefined, // 'Workspace'
  /** Title for the schema errors screen */
  'schema-errors.title': undefined, // 'Schema errors'

  /** Accessibility label to open search action when the search would go fullscreen (eg on narrower screens) */
  'search.action-open-aria-label': '検索を開く',
  /** Action label for adding a search filter */
  'search.action.add-filter': 'フィルターを追加',
  /** Action label for clearing search filters */
  'search.action.clear-filters': 'フィルターをクリア',
  /** Label for action to clear recent searches */
  'search.action.clear-recent-searches': '最近の検索をクリア',
  /** Accessibility label for action to clear all currently applied document type filters */
  'search.action.clear-type-filters-aria-label': '選択されたフィルターをクリア',
  /** Label for action to clear all currently applied document type filters */
  'search.action.clear-type-filters-label': 'クリア',
  /** Accessibility label for when the search is full screen (on narrow screens) and you want to close the search */
  'search.action.close-search-aria-label': '検索を閉じる',
  /** Accessibility label for filtering by document type */
  'search.action.filter-by-document-type-aria-label': 'ドキュメントタイプでフィルター',
  /** Accessibility action label for removing an already applied search filter */
  'search.action.remove-filter-aria-label': 'フィルターを削除',
  /**
   * Text displayed when either no document type(s) have been selected, or we need a fallback,
   * eg "Search for all types".
   */
  'search.action.search-all-types': 'すべてのドキュメントを検索',
  /**
   * Text displayed when we are able to determine one or more document types that will be used for
   * searching, and can fit within the space assigned by the design.
   */
  'search.action.search-specific-types': '{{types, list}}の検索',
  /**
   * Text displayed when we are able to determine one or more document types that will be used for
   * searching, but cannot list them all within the space assigned by the design, so we need an
   * additional "and X more" suffix. Allows using pluralization suffixes, eg `_one`, `_other` etc.
   */
  'search.action.search-specific-types-truncated': '{{types, list}} +{{count}}件をさらに検索',
  /** Dialog title for action to select an asset of unknown type */
  'search.action.select-asset': 'アセットを選択',
  /** Dialog title for action to select a file asset */
  'search.action.select-asset_file': 'ファイルを選択',
  /** Dialog title for action to select an image asset */
  'search.action.select-asset_image': '画像を選択',
  /** Accessibility label for when the search is full screen (on narrow screens) and you want to hide filters */
  'search.action.toggle-filters-aria-label_hide': 'フィルターを隠す',
  /** Accessibility label for when the search is full screen (on narrow screens) and you want to show filters */
  'search.action.toggle-filters-aria-label_show': 'フィルターを表示',
  /** Label for when the search is full screen (on narrow screens) and you want to hide filters */
  'search.action.toggle-filters-label_hide': 'フィルターを隠す',
  /** Label for when the search is full screen (on narrow screens) and you want to show filters */
  'search.action.toggle-filters-label_show': 'フィルターを表示',
  /** Tooltip text for the global search button */
  'search.button.tooltip': '検索',
  /**
   * A list of provided types (use `list` formatter preferably).
   */
  'search.document-type-list': '{{types, list}}',
  /**
   * In the context of a list of document types - no filtering selection has been done,
   * thus the default is "all types".
   */
  'search.document-type-list-all-types': '全てのタイプ',
  /**
   * A list of provided types that has been truncated - more types are included but not displayed,
   * thus we need to indicate that there are more. Allows using pluralization suffixes,
   * eg `_one`, `_other` etc.
   */
  'search.document-type-list-truncated': '{{types, list}} +{{count}}件をさらに',
  /** Accessibility label for list displaying the available document types */
  'search.document-types-aria-label': 'ドキュメントタイプ',
  /** Label for when no document types matching the filter are found */
  'search.document-types-no-matches-found': '{{filter}}に一致するドキュメントタイプはありません',
  /** Description for error when a filter cannot be displayed, describes that you should check the schema */
  'search.error.display-filter-description':
    'これはスキーマに無効なオプションが定義されていることを示している可能性があります。',
  /** Title for error when a filter cannot be displayed (mainly a developer-oriented error) */
  'search.error.display-filter-title': 'このフィルターを表示する際にエラーが発生しました。',
  /** Description for error when no valid asset source is found, describes that you should check the the current studio config */
  'search.error.no-valid-asset-source-check-config-description':
    'スタジオの設定ファイルで有効になっていることを確認してください。',
  /** Description for error when no valid asset source is found, describes that only the default asset is supported */
  'search.error.no-valid-asset-source-only-default-description':
    '現在、デフォルトのアセットソースのみがサポートされています。',
  /** Title for error when no valid asset sources found */
  'search.error.no-valid-asset-source-title': '有効なアセットソースが見つかりませんでした。',
  /** Helpful description for when search returned an error that we are not able to describe in detail */
  'search.error.unspecified-error-help-description': 'もう一度試すか、接続を確認してください',
  /** Title label for when search returned an error that we are not able to describe in detail */
  'search.error.unspecified-error-title': '検索中に何か問題が発生しました',
  /**
   * Label for "All fields", a label that appears above the list of available fields when filtering.
   * If one or more document type has been chosen as filter, this label is replaced with a group of
   * fields per selected document type
   */
  'search.filter-all-fields-header': '全てのフィールド',
  /** Label for the action of changing from one file to a different file in asset search filter */
  'search.filter-asset-change_file': 'ファイルを変更',
  /** Label for the action of changing from one image to a different image in asset search filter */
  'search.filter-asset-change_image': '画像を変更',
  /** Label for the action of clearing the currently selected asset in an image/file filter */
  'search.filter-asset-clear': 'クリア',
  /** Label for the action of selecting a file in asset search filter */
  'search.filter-asset-select_file': 'ファイルを選択',
  /** Label for the action of selecting an image in asset search filter */
  'search.filter-asset-select_image': '画像を選択',
  /** Label for boolean filter - false */
  'search.filter-boolean-false': '偽',
  /** Label for boolean filter - true */
  'search.filter-boolean-true': '真',
  /** Accessibility label for list that lets you filter fields by title, when adding a new filter in search */
  'search.filter-by-title-aria-label': 'タイトルでフィルタ',
  /** Accessibility label for date filter input */
  'search.filter-date-aria-label': '日付',
  /** Accessibility label for selecting end date on the date range search filter */
  'search.filter-date-range-end-date-aria-label': '終了日',
  /** Accessibility label for selecting start date on the date range search filter */
  'search.filter-date-range-start-date-aria-label': '開始日',
  /**
   * Label for "Days"/"Months"/"Years" when selecting it as unit in "X days ago" search filter.
   * Capitalized, as it would be listed in a dropdown.
   */
  'search.filter-date-unit_days': '日',
  'search.filter-date-unit_months': '月',
  'search.filter-date-unit_years': '年',
  /** Accessibility label for selecting the unit (day/month/year) when adding "X days ago" search filter */
  'search.filter-date-unit-aria-label': '単位を選択',
  /** Accessibility label for the input value (days/months/years) when adding "X days ago" search filter */
  'search.filter-date-value-aria-label': '単位の値',
  /** Label for "field description" shown in tooltip when navigating list of possible fields to filter */
  'search.filter-field-tooltip-description': 'フィールド説明',
  /** Label for "field name" shown in tooltip when navigating list of possible fields to filter */
  'search.filter-field-tooltip-name': 'フィールド名',
  /** Label for "Used in document types", a list of the document types a field appears in. Shown in tooltip when navigating list of possible fields to filter */
  'search.filter-field-tooltip-used-in-document-types': '使用されているドキュメントタイプ',
  /** Label for when no fields/filters are found for the given term */
  'search.filter-no-matches-found': '{{filter}}に一致するものはありません',
  /** Placeholder value for maximum numeric value filter */
  'search.filter-number-max-value-placeholder': '最大値',
  /** Placeholder value for minimum numeric value filter */
  'search.filter-number-min-value-placeholder': '最小値',
  /** Placeholder value for the number filter */
  'search.filter-number-value-placeholder': '値',
  /** Placeholder for the "Filter" input, when narrowing possible fields/filters */
  'search.filter-placeholder': 'フィルター',
  /** Label for the action of clearing the currently selected document in a reference filter */
  'search.filter-reference-clear': 'クリア',
  /**
   * Label for "shared fields", a label that appears above a list of fields that all filtered types
   * have in common, when adding a new filter. For instance, if "book" and "employee" both have a
   * "title" field, this field would be listed under "shared fields".
   * */
  'search.filter-shared-fields-header': '共有フィールド',
  /** Placeholder value for the string filter */
  'search.filter-string-value-placeholder': '値',
  /** Label/placeholder prompting user to select one of the predefined, allowed values for a string field */
  'search.filter-string-value-select-predefined-value': '選択…',
  /** Accessibility label for the "Filters" list, that is shown when using "Add filter" in search (singular) */
  'search.filters-aria-label_one': 'フィルター',
  /** Accessibility label for the "Filters" list, that is shown when using "Add filter" in search (plural) */
  'search.filters-aria-label_other': 'フィルター',
  /** Label for instructions on how to use the search - displayed when no recent searches are available */
  'search.instructions': '<ControlsIcon/>を使用して検索を絞り込む',
  /** Helpful description for when no search results are found */
  'search.no-results-help-description': '別のキーワードを試すか、フィルターを調整してください',
  /** Title label for when no search results are found */
  'search.no-results-title': '結果が見つかりませんでした',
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
  'search.operator.array-count-equal.description_one':
    '<Field/> <Operator>は</Operator> <Value>{{count}} アイテム</Value>',
  'search.operator.array-count-equal.description_other':
    '<Field/> <Operator>は</Operator> <Value>{{count}} アイテム</Value>',
  'search.operator.array-count-equal.name': '数量が等しい',
  'search.operator.array-count-gt.description_one':
    '<Field/> <Operator>は ></Operator> <Value>{{count}} アイテム</Value>',
  'search.operator.array-count-gt.description_other':
    '<Field/> <Operator>は ></Operator> <Value>{{count}} アイテム</Value>',
  'search.operator.array-count-gt.name': '数量がより大きい',
  'search.operator.array-count-gte.description_one':
    '<Field/> <Operator>は ≥</Operator> <Value>{{count}} アイテム</Value>',
  'search.operator.array-count-gte.description_other':
    '<Field/> <Operator>は ≥</Operator> <Value>{{count}} アイテム</Value>',
  'search.operator.array-count-gte.name': '数量が以上',
  'search.operator.array-count-lt.description_one':
    '<Field/> <Operator>は <</Operator> <Value>{{count}} アイテム</Value>',
  'search.operator.array-count-lt.description_other':
    '<Field/> <Operator>は <</Operator> <Value>{{count}} アイテム</Value>',
  'search.operator.array-count-lt.name': '数量がより少ない',
  'search.operator.array-count-lte.description_one':
    '<Field/> <Operator>は ≤</Operator> <Value>{{count}} アイテム</Value>',
  'search.operator.array-count-lte.description_other':
    '<Field/> <Operator>は ≤</Operator> <Value>{{count}} アイテム</Value>',
  'search.operator.array-count-lte.name': '数量が以下',
  'search.operator.array-count-not-equal.description_one':
    '<Field/> <Operator>は持っていない</Operator> <Value>{{count}} アイテム</Value>',
  'search.operator.array-count-not-equal.description_other':
    '<Field/> <Operator>は持っていない</Operator> <Value>{{count}} アイテム</Value>',
  'search.operator.array-count-not-equal.name': '数量が等しくない',
  /**
   * Array should have a count within the range of given filter values.
   * Gets passed `{{from}}` and `{{to}}` values.
   **/
  'search.operator.array-count-range.description':
    '<Field/> <Operator>は</Operator> <Value>{{from}} → {{to}} アイテムの間</Value>',
  'search.operator.array-count-range.name': '数量が範囲内',
  'search.operator.array-list-includes.description':
    '<Field/> <Operator>は含む</Operator> <Value>{{value}}</Value>',
  'search.operator.array-list-includes.name': '含む',
  'search.operator.array-list-not-includes.description':
    '<Field/> <Operator>は含まない</Operator> <Value>{{value}}</Value>',
  'search.operator.array-list-not-includes.name': '含まない',
  'search.operator.array-reference-includes.description':
    '<Field/> <Operator>は含む</Operator> <Value>{{value}}</Value>',
  'search.operator.array-reference-includes.name': '含む',
  'search.operator.array-reference-not-includes.description':
    '<Field/> <Operator>は含まない</Operator> <Value>{{value}}</Value>',
  'search.operator.array-reference-not-includes.name': '含まない',
  'search.operator.asset-file-equal.description':
    '<Field/> <Operator>は</Operator> <Value>{{value}}</Value>',
  'search.operator.asset-file-equal.name': 'が等しい',
  'search.operator.asset-file-not-equal.description':
    '<Field/> <Operator>は</Operator> <Value>{{value}}</Value>',
  'search.operator.asset-file-not-equal.name': 'が等しくない',
  'search.operator.asset-image-equal.description':
    '<Field/> <Operator>は</Operator> <Value>{{value}}</Value>',
  'search.operator.asset-image-equal.name': 'が等しい',
  'search.operator.asset-image-not-equal.description':
    '<Field/> <Operator>は</Operator> <Value>{{value}}</Value>',
  'search.operator.asset-image-not-equal.name': 'が等しくない',
  /**
   * Boolean value should be the given filter value (true/false).
   * Context passed is `true` and `false`, allowing for more specific translations:
   * - `search.operator.boolean-equal.description_true`
   * - `search.operator.boolean-equal.description_false`
   */
  'search.operator.boolean-equal.description':
    '<Field/> <Operator>は</Operator> <Value>{{value}}</Value>',
  'search.operator.boolean-equal.name': 'が等しい',
  'search.operator.date-after.description':
    '<Field/> <Operator>は後</Operator> <Value>{{value}}</Value>',
  'search.operator.date-after.name': 'より後',
  'search.operator.date-before.description':
    '<Field/> <Operator>は前</Operator> <Value>{{value}}</Value>',
  'search.operator.date-before.name': 'より前',
  'search.operator.date-equal.description':
    '<Field/> <Operator>は</Operator> <Value>{{value}}</Value>',
  'search.operator.date-equal.name': 'が等しい',
  'search.operator.date-last.description':
    '<Field/> <Operator>は最後の</Operator> <Value>{{value}}</Value>',
  'search.operator.date-last.name': '最後の',
  'search.operator.date-not-equal.description':
    '<Field/> <Operator>は</Operator> <Value>{{value}}</Value>',
  'search.operator.date-not-equal.name': 'が等しくない',
  'search.operator.date-range.description': '<Field/> <Operator>は範囲内</Operator> <Value/>',
  'search.operator.date-range.name': '範囲内',
  'search.operator.date-time-after.description':
    '<Field/> <Operator>は後</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-after.name': 'より後',
  'search.operator.date-time-before.description':
    '<Field/> <Operator>は前</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-before.name': 'より前',
  'search.operator.date-time-equal.description':
    '<Field/> <Operator>は</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-equal.name': 'が等しい',
  'search.operator.date-time-last.description':
    '<Field/> <Operator>は最後の</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-last.name': '最後の',
  'search.operator.date-time-not-equal.description':
    '<Field/> <Operator>は</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-not-equal.name': 'が等しくない',
  'search.operator.date-time-range.description': '<Field/> <Operator>は範囲内</Operator> <Value/>',
  'search.operator.date-time-range.name': '範囲内',
  'search.operator.defined.description': '<Field/> <Operator>は</Operator> <Value>空でない</Value>',
  'search.operator.defined.name': '空でない',
  'search.operator.not-defined.description': '<Field/> <Operator>は</Operator> <Value>空</Value>',
  'search.operator.not-defined.name': '空',
  'search.operator.number-equal.description':
    '<Field/> <Operator>は</Operator> <Value>{{value}}</Value>',
  'search.operator.number-equal.name': 'が等しい',
  'search.operator.number-gt.description':
    '<Field/> <Operator>></Operator> <Value>{{value}}</Value>',
  'search.operator.number-gt.name': 'より大きい',
  'search.operator.number-gte.description':
    '<Field/> <Operator>≥</Operator> <Value>{{value}}</Value>',
  'search.operator.number-gte.name': '以上',
  'search.operator.number-lt.description':
    '<Field/> <Operator><</Operator> <Value>{{value}}</Value>',
  'search.operator.number-lt.name': 'より少ない',
  'search.operator.number-lte.description':
    '<Field/> <Operator>≤</Operator> <Value>{{value}}</Value>',
  'search.operator.number-lte.name': '以下',
  'search.operator.number-not-equal.description':
    '<Field/> <Operator>は</Operator> <Value>{{value}}</Value>',
  'search.operator.number-not-equal.name': 'が等しくない',
  'search.operator.number-range.description':
    '<Field/> <Operator>は範囲内</Operator> <Value>{{from}} → {{to}}</Value>',
  'search.operator.number-range.name': '範囲内',
  'search.operator.portable-text-contains.description':
    '<Field/> <Operator>は含む</Operator> <Value>{{value}}</Value>',
  'search.operator.portable-text-contains.name': '含む',
  'search.operator.portable-text-equal.description':
    '<Field/> <Operator>は</Operator> <Value>{{value}}</Value>',
  'search.operator.portable-text-equal.name': 'が等しい',
  'search.operator.portable-text-not-contains.description':
    '<Field/> <Operator>は含まない</Operator> <Value>{{value}}</Value>',
  'search.operator.portable-text-not-contains.name': '含まない',
  'search.operator.portable-text-not-equal.description':
    '<Field/> <Operator>は</Operator> <Value>{{value}}</Value>',
  'search.operator.portable-text-not-equal.name': 'が等しくない',
  'search.operator.reference-asset-file.description':
    '<Field/> <Operator>→</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-asset-file.name': 'ファイル',
  'search.operator.reference-asset-image.description':
    '<Field/> <Operator>→</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-asset-image.name': '画像',
  'search.operator.reference-document.description':
    '<Field/> <Operator>→</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-document.name': 'ドキュメント',
  'search.operator.reference-equal.description':
    '<Field/> <Operator>は</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-equal.name': 'が等しい',
  'search.operator.reference-not-equal.description':
    '<Field/> <Operator>は</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-not-equal.name': 'が等しくない',
  'search.operator.slug-contains.description':
    '<Field/> <Operator>は含む</Operator> <Value>{{value}}</Value>',
  'search.operator.slug-contains.name': '含む',
  'search.operator.slug-equal.description':
    '<Field/> <Operator>は</Operator> <Value>{{value}}</Value>',
  'search.operator.slug-equal.name': 'が等しい',
  'search.operator.slug-not-contains.description':
    '<Field/> <Operator>は含まない</Operator> <Value>{{value}}</Value>',
  'search.operator.slug-not-contains.name': '含まない',
  'search.operator.slug-not-equal.description':
    '<Field/> <Operator>は</Operator> <Value>{{value}}</Value>',
  'search.operator.slug-not-equal.name': 'が等しくない',
  'search.operator.string-contains.description':
    '<Field/> <Operator>は含む</Operator> <Value>{{value}}</Value>',
  'search.operator.string-contains.name': '含む',
  'search.operator.string-equal.description':
    '<Field/> <Operator>は</Operator> <Value>{{value}}</Value>',
  'search.operator.string-equal.name': 'が等しい',
  'search.operator.string-list-equal.description':
    '<Field/> <Operator>は</Operator> <Value>{{value}}</Value>',
  'search.operator.string-list-equal.name': 'が等しい',
  'search.operator.string-list-not-equal.description':
    '<Field/> <Operator>は</Operator> <Value>{{value}}</Value>',
  'search.operator.string-list-not-equal.name': 'が等しくない',
  'search.operator.string-not-contains.description':
    '<Field/> <Operator>は含まない</Operator> <Value>{{value}}</Value>',
  'search.operator.string-not-contains.name': '含まない',
  'search.operator.string-not-equal.description':
    '<Field/> <Operator>は</Operator> <Value>{{value}}</Value>',
  'search.operator.string-not-equal.name': 'が等しくない',
  /** Label for the "Best match" search ordering type */
  'search.ordering.best-match-label': '最適なマッチ',
  /** Label for the "Created: Oldest first" search ordering type */
  'search.ordering.created-ascending-label': '作成日時: 古い順',
  /** Label for the "Created: Newest first" search ordering type */
  'search.ordering.created-descending-label': '作成日時: 新しい順',
  /** Label for the "Updated: Oldest first" search ordering type */
  'search.ordering.updated-ascending-label': '更新日時: 古い順',
  /** Label for the "Updated: Newest first" search ordering type */
  'search.ordering.updated-descending-label': '更新日時: 新しい順',
  /** Placeholder text for the global search input field */
  'search.placeholder': '検索',
  /** Accessibility label for the recent searches section, shown when no valid search terms has been given */
  'search.recent-searches-aria-label': '最近の検索',
  /** Label/heading shown for the recent searches section */
  'search.recent-searches-label': '最近の検索',
  /** Accessibility label for the search results section, shown when the user has typed valid terms */
  'search.search-results-aria-label': '検索結果',

  /** Accessibility label for the navbar status button */
  'status-button.aria-label': '設定ステータス',

  'time-zone.action.search-for-timezone-placeholder': '都市またはタイムゾーンを検索',
  'time-zone.action.select-local-time-zone': 'ローカルタイムゾーンを選択',
  'time-zone.dialog-info.content-releases':
    '選択されたタイムゾーンは、コンテンツリリースでの日付の表示方法を変更します。',
  'time-zone.dialog-info.input':
    '選択されたタイムゾーンは、このドキュメントのこの入力に対してのみ、日付の表示方法を変更します。',
  'time-zone.dialog-info.scheduled-publishing':
    '選択されたタイムゾーンは、スケジュールでの日付の表示方法を変更します。',
  'time-zone.local-time': '現地時間',
  'time-zone.time-zone': 'タイムゾーン',
  /**
   * Tooltip content for the time zone dialog
   * @deprecated no longer in use
   */
  'time-zone.time-zone-tooltip-content-releases':
    '{{alternativeName}} GMT{{offset}}でリリースを表示',
  'time-zone.time-zone-tooltip-input':
    '{{alternativeName}} GMT{{offset}}で<em>{{title}}</em>を表示',
  /**
   * Tooltip content for the time zone dialog
   * @deprecated no longer in use
   */
  'time-zone.time-zone-tooltip-scheduled-publishing':
    '{{alternativeName}} GMT{{offset}}でスケジュールを表示',

  /** Title for the changes tooltip in the history inspector*/
  'timeline.changes.title': '変更者',
  /** Description for error when the timeline for the given document can't be loaded */
  'timeline.error.load-document-changes-description':
    'ドキュメント履歴のトランザクションは影響を受けていません。',
  /** Title for error when the timeline for the given document can't be loaded */
  'timeline.error.load-document-changes-title':
    'ドキュメントの変更を取得中にエラーが発生しました。',
  /** Description for error when the timeline for the given document can't be loaded */
  'timeline.error.load-document-changes-version-description':
    'ドキュメントの履歴を表示するには、Studioの設定を通じてイベントAPIを有効にしてください。',
  /** Title for error when the timeline for the given version document can't be loaded */
  'timeline.error.load-document-changes-version-title':
    'バージョンドキュメントの履歴はイベントAPIを通じてのみ利用可能です。',
  /** Error description for when the document doesn't have history */
  'timeline.error.no-document-history-description':
    'ドキュメントの内容を変更すると、このメニューにドキュメントのバージョンが表示されます。',
  /** Error title for when the document doesn't have history */
  'timeline.error.no-document-history-title': 'ドキュメント履歴がありません',
  /** Error prompt when revision cannot be loaded */
  'timeline.error.unable-to-load-revision': 'リビジョンを読み込めませんでした',
  /** Label for when the timeline item is the latest in the history */
  'timeline.latest': '最新',
  /** Label for latest revision for timeline menu dropdown */
  'timeline.latest-revision': '最新のリビジョン',
  /**
   * Label for latest revision for timeline menu dropdown
   * @deprecated as of `v3.47.0` `timeline.latest-revision` should be used instead. Note: _usage_ of this key is deprecated, but Studios on `< v3.47.0` still require this key to be _defined_
   * */
  'timeline.latest-version': '最新バージョン',
  /** The aria-label for the list of revisions in the timeline */
  'timeline.list.aria-label': 'ドキュメントのリビジョン',
  /** Label for loading history */
  'timeline.loading-history': '履歴を読み込み中…',
  'timeline.no-previous-events': '以前のイベントはありません',
  /** Label shown in review changes timeline when a document has been created */
  'timeline.operation.created': '作成された',
  /** Label shown in review changes timeline when a document has been created, with a timestamp */
  'timeline.operation.created_timestamp': '作成: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document was initially created */
  'timeline.operation.created-initial': '作成された',
  /** Label shown in review changes timeline when a document was initially created, with a timestamp */
  'timeline.operation.created-initial_timestamp': '作成: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document has been deleted */
  'timeline.operation.deleted': '削除された',
  /** Label shown in review changes timeline when a document has been deleted, with a timestamp */
  'timeline.operation.deleted_timestamp': '削除: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a draft document has been created*/
  'timeline.operation.draft-created': 'ドラフトが作成されました',
  /** Label shown in review changes timeline when a draft document has been created, with a timestamp */
  'timeline.operation.draft-created_timestamp': 'ドラフト作成: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a draft has been discarded */
  'timeline.operation.draft-discarded': '下書きを破棄',
  /** Label shown in review changes timeline when a draft has been discarded, with a timestamp */
  'timeline.operation.draft-discarded_timestamp': '下書きを破棄: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a draft has been edited */
  'timeline.operation.edited-draft': '編集された',
  /** Label shown in review changes timeline when a draft has been edited, with a timestamp */
  'timeline.operation.edited-draft_timestamp': '編集: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document has been edited live */
  'timeline.operation.edited-live': 'ライブ編集された',
  /** Label shown in review changes timeline when a document has been edited live, with a timestamp */
  'timeline.operation.edited-live_timestamp': 'ライブ編集: {{timestamp, datetime}}',
  /** Label shown in review changes timeline event when transactions have been deleted by retention policy */
  'timeline.operation.history-cleared': '保持ポリシーにより削除されました',
  /** Label shown in review changes timeline when a document was published */
  'timeline.operation.published': '公開された',
  /** Label shown in review changes timeline when a document was published, with a timestamp */
  'timeline.operation.published_timestamp': '公開: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document was unpublished */
  'timeline.operation.unpublished': '非公開にされた',
  /** Label shown in review changes timeline when a document was unpublished, with a timestamp */
  'timeline.operation.unpublished_timestamp': '非公開: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document version has been created */
  'timeline.operation.version-created': 'バージョンが作成されました',
  /** Label shown in review changes timeline when a document version has been created, with a timestamp */
  'timeline.operation.version-created_timestamp': 'バージョン作成: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document version has been discarded */
  'timeline.operation.version-discarded': 'バージョンが破棄されました',
  /** Label shown in review changes timeline when a document version has been discarded, with a timestamp */
  'timeline.operation.version-discarded_timestamp': 'バージョン破棄: {{timestamp, datetime}}',
  /**
   * Label for determining since which version the changes for timeline menu dropdown are showing.
   * Receives the time label as a parameter (`timestamp`).
   */
  'timeline.since': 'この時点から: {{timestamp, datetime}}',
  /** Label for missing change version for timeline menu dropdown are showing */
  'timeline.since-version-missing': 'この時点から: 不明なバージョン',

  /** Aria label for the action buttons in the PTE toolbar */
  'toolbar.portable-text.action-button-aria-label': '{{action}}',

  /** Accessibility label for the breadcrumb menu */
  'tree-editing-dialog.breadcrumbs.menu': 'パンくずメニュー',
  /** Title placeholder for search input in array of objects */
  'tree-editing-dialog.search-placeholder': '検索',
  /** Menu aria label for the search menu */
  'tree-editing-dialog.search.menu-label': '検索メニュー',
  /** Title label for when no search results are found on the tree of objects */
  'tree-editing-dialog.search.no-results-title': '結果が見つかりません',
  /** Label to close the sidebar */
  'tree-editing-dialog.sidebar.action.close': 'サイドバーを閉じる',
  /** Collapse label the menu item in the sidebar  */
  'tree-editing-dialog.sidebar.action.collapse': '折りたたむ',
  /** Label to close the dialog */
  'tree-editing-dialog.sidebar.action.done': '完了',
  /** Exapnd label the menu item in the sidebar  */
  'tree-editing-dialog.sidebar.action.expand': '展開する',
  /** Label to open the sidebar */
  'tree-editing-dialog.sidebar.action.open': 'サイドバーを開く',

  /** Label for action to claim a project created through unauthenticated provisioning */
  'user-menu.action.claim-project': 'このプロジェクトを引き継ぐ',
  'user-menu.action.free-trial_other': 'トライアル期間があと{{count}}日',
  /** Label for the button showed after trial ended */
  'user-menu.action.free-trial-finished': '無料からアップグレード',
  /** Label for action to invite members to the current sanity project */
  'user-menu.action.invite-members': 'メンバーを招待する',
  /** Accessibility label for action to invite members to the current sanity project */
  'user-menu.action.invite-members-aria-label': 'メンバーを招待する',
  /** Label for action to manage the current sanity project */
  'user-menu.action.manage-project': 'プロジェクトを管理する',
  /** Accessibility label for the action to manage the current project */
  'user-menu.action.manage-project-aria-label': 'プロジェクトを管理する',
  /** Tooltip helper text when portable text annotation is disabled for empty block*/
  'user-menu.action.portable-text.annotation-disabled_empty-block':
    '空のブロックに{{name}}を適用できません',
  /** Tooltip helper text when portable text annotation is disabled for multiple blocks */
  'user-menu.action.portable-text.annotation-disabled_multiple-blocks':
    '複数のブロックに{{name}}を適用できません',
  /** Label for action to sign out of the current sanity project */
  'user-menu.action.sign-out': 'サインアウト',
  /** Title for appearance section for the current studio (dark / light / system scheme) */
  'user-menu.appearance-title': '外観',
  /** Label for close menu button for user menu */
  'user-menu.close-menu': 'メニューを閉じる',
  /** Description for using the "dark theme" in the appearance user menu */
  'user-menu.color-scheme.dark-description': 'ダークな外観を使用する',
  /** Title for using the "dark theme" in the appearance user menu */
  'user-menu.color-scheme.dark-title': 'ダーク',
  /** Description for using the "light theme" in the appearance user menu */
  'user-menu.color-scheme.light-description': 'ライトテーマを使用する',
  /** Title for using the "light theme" in the appearance user menu */
  'user-menu.color-scheme.light-title': 'ライト',
  /** Description for using "system apparence" in the appearance user menu */
  'user-menu.color-scheme.system-description': 'システムの外観を使用する',
  /** Title for using system apparence in the appearance user menu */
  'user-menu.color-scheme.system-title': 'システム',
  /** Title for locale section for the current studio */
  'user-menu.locale-title': '言語',
  /** Label for tooltip to show which provider the currently logged in user is using */
  'user-menu.login-provider': '{{providerTitle}}でサインイン中',
  /** Label for open menu button for user menu */
  'user-menu.open-menu': 'メニューを開く',

  /** Placeholder of every search field that filters variant definitions: the Variants overview and the variant creation form's picker */
  'variants.definitions.search.placeholder': undefined, // 'Search variant definitions…'
  /** In a list of variant definitions, the heading above the ones the document has no version in yet */
  'variants.definitions.section.other': undefined, // 'Other variants'

  /** Label for other users' agent bundle versions */
  'version.agent-bundle.agent-changes': 'Agentの変更',
  /** Label for the current user's agent bundle versions */
  'version.agent-bundle.proposed-changes': '提案された変更',

  /**
   * Label for action to add a workspace (currently a developer-oriented action, as this will
   * lead to the documentation on workspace configuration)
   */
  'workspaces.action.add-workspace': 'ワークスペースを追加',
  /**
   * Label for action to choose a different workspace, in the case where you are not logged in,
   * have selected a workspace, and are faced with the authentication options for the selected
   * workspace. In other words, label for the action shown when you have reconsidered which
   * workspace to authenticate in.
   */
  'workspaces.action.choose-another-workspace': '別のワークスペースを選ぶ',
  /** Label for title to switch workspace before workspaces are listed */
  'workspaces.action.switch-workspace': 'ワークスペースを切り替える',
  /** Label for heading that indicates that you can choose your workspace */
  'workspaces.choose-your-workspace-label': 'ワークスペースを選ぶ',
  /** Label for the workspace menu */
  'workspaces.select-workspace-aria-label': 'ワークスペースを選択',
  /** Button label for opening the workspace switcher */
  'workspaces.select-workspace-label': 'ワークスペースを選択',
  /** Tooltip for the workspace menu */
  'workspaces.select-workspace-tooltip': 'ワークスペースを選択',
  /** Title for Workplaces dropdown menu */
  'workspaces.title': 'ワークスペース',
})
