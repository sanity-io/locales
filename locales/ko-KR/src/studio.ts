import {removeUndefinedLocaleResources} from 'sanity'

export default removeUndefinedLocaleResources({
  /** "Configuration issue" header */
  'about-dialog.configuration-issue.header': '구성 문제가 감지되었습니다',
  /** Message shown if sanity.cli.ts is missing deployment.appId */
  'about-dialog.configuration-issue.missing-appid':
    '자동 업데이트가 활성화되어 있지만 <code>sanity.cli.ts</code>에 <code>deployment.appId</code>가 구성되어 있지 않습니다. 이 스튜디오는 <strong>최신</strong>-채널에 대해 업데이트됩니다.',
  /** "View documentation" link for auto-updating studios */
  'about-dialog.configuration-issue.missing-appid.view-documentation': '문서 보기',
  /** "Disabled" status for auto-updates in About-dialog */
  'about-dialog.version-info.auto-updates.disabled': '비활성화됨',
  /** "Enabled" status for auto-updates in About-dialog */
  'about-dialog.version-info.auto-updates.enabled': '활성화됨',
  /** @deprecated "Auto Updates" status header in About-dialog */
  'about-dialog.version-info.auto-updates.header': '자동 업데이트',
  /** "How to enable" next to Disabled state for Auto updates in version info dialog */
  'about-dialog.version-info.auto-updates.how-to-enable': '활성화 방법',
  /** "Manage version" link text */
  'about-dialog.version-info.auto-updates.manage-version': '버전 관리',
  /** Text displayed on the "Copy to clipboard"-button after clicked */
  'about-dialog.version-info.copy-to-clipboard-button.copied-text':
    '클립보드에 복사됨. 붙여넣기를 즐기세요!',
  /** "Copy to Clipboard" button text for copying version details from About-dialog */
  'about-dialog.version-info.copy-to-clipboard-button.text': '클립보드에 복사',
  /** "Current version" header in version info dialog  */
  'about-dialog.version-info.current-version.header': '현재 버전',
  /** Deprecation warning in About-dialog: the running (or pinned) version is deprecated */
  'about-dialog.version-info.deprecated.current':
    'v{{version}}은(는) 더 이상 사용되지 않으며 사용을 중단해야 합니다.',
  /** Deprecation warning in About-dialog: header */
  'about-dialog.version-info.deprecated.header': '지원 중단된 버전',
  /** Deprecation warning in About-dialog: what to do when the studio is auto-updating but pinned to the deprecated version */
  'about-dialog.version-info.deprecated.next-step.pinned':
    '이 스튜디오는 지원이 중단된 버전으로 고정되어 있습니다. Manage에서 다른 버전을 선택하세요.',
  /** Deprecation warning in About-dialog: what to do when the studio is not auto-updating */
  'about-dialog.version-info.deprecated.next-step.upgrade':
    'sanity 패키지를 최신 버전으로 업데이트하고 스튜디오를 다시 배포하세요.',
  /** Deprecation warning in About-dialog: link to the upgrade guide for studios that are not auto-updating */
  'about-dialog.version-info.deprecated.next-step.upgrade.learn-how': '업데이트 방법 알아보기',
  /** Deprecation warning in About-dialog: the reason given when the version was deprecated */
  'about-dialog.version-info.deprecated.reason': '사유: {{reason}}',
  /** @deprecated "How to upgrade" link text */
  'about-dialog.version-info.how-to-upgrade': '지금 업데이트',
  /** "Latest version" header in version info dialog */
  'about-dialog.version-info.latest-version.header': '최신 버전',
  /** Info text when auto updates is enabled and a new version is available */
  'about-dialog.version-info.new-auto-update-version-available': '새 버전 사용 가능',
  /** "New version" header in version info dialog - Note that this is not necessary a *higher* version compared to current:
   *  It's a new version configured for auto updates which in some cases could even be a version below current  */
  'about-dialog.version-info.new-version.text': '새 버전',
  /** "Reload"-button when auto updates is enabled and a new version is available */
  'about-dialog.version-info.reload': '다시 로드',
  /** "Reload to update"-tooltip when auto updates is enabled and a new version is available */
  'about-dialog.version-info.reload-to-update': '업데이트하려면 스튜디오를 다시 로드하세요',
  /** "Deprecated" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.deprecated': '지원 중단됨',
  /** "Development" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.development': '개발',
  /** "New version available" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.new-version-available': '새 버전 사용 가능',
  /** "Prerelease" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.prerelease': '사전 출시',
  /** "Up to date" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.up-to-date': '최신 상태',
  /** @deprecated "Up to date" status in About-dialog */
  'about-dialog.version-info.up-to-date': '최신 상태',
  /** "Upgrade"-button text */
  'about-dialog.version-info.update-button.text': '업데이트',
  /** "Upgrade"-button tooltip text */
  'about-dialog.version-info.update-button.tooltip': 'Sanity 스튜디오를 업데이트하는 방법 알아보기',
  /** "User agent" header in About-dialog */
  'about-dialog.version-info.user-agent.header': '사용자 에이전트',
  /** "View on GitHub" link from version info dialog */
  'about-dialog.version-info.view-on-github': 'GitHub에서 보기',

  /** The text used in the tooltip shown in the dialog close button */
  'announcement.dialog.close': '닫기',
  /** Aria label to be used in the dialog close button */
  'announcement.dialog.close-label': '대화 상자 닫기',
  /**Text to be used in the tooltip in the button in the studio announcement card */
  'announcement.floating-button.dismiss': '닫기',
  /**Aria label to be used in the floating button in the studio announcement card, to dismiss the card */
  'announcement.floating-button.dismiss-label': '공지 사항 무시하기',
  /**Aria label to be used in the floating button in the studio announcement card */
  'announcement.floating-button.open-label': '공지 사항 열기',

  /** Menu item for deleting the asset */
  'asset-source.asset-list.menu.delete': '삭제',
  /** Menu item for showing where a particular asset is used */
  'asset-source.asset-list.menu.show-usage': '사용처 보기',
  /** Header in usage dialog for file assets */
  'asset-source.asset-usage-dialog.header_file': '파일을 사용하는 문서',
  /** Header in usage dialog for image assets */
  'asset-source.asset-usage-dialog.header_image': '이미지를 사용하는 문서',
  /** Text shown in usage dialog when loading documents using the selected asset */
  'asset-source.asset-usage-dialog.loading': '로딩 중…',
  /** Browse button text */
  'asset-source.browse-button.text': '선택',
  /** Text for cancel action in delete-asset dialog */
  'asset-source.delete-dialog.action.cancel': '취소',
  /** Text for "confirm delete" action in delete-asset dialog */
  'asset-source.delete-dialog.action.delete': '삭제',
  /** Dialog header for delete-asset dialog when deleting a file */
  'asset-source.delete-dialog.header_file': '파일 삭제',
  /** Dialog header for delete-asset dialog when deleting an image */
  'asset-source.delete-dialog.header_image': '이미지 삭제',
  /** Text shown in delete dialog when loading documents using the selected asset */
  'asset-source.delete-dialog.loading': '로딩 중…',
  /** Message confirming to delete *named* file */
  'asset-source.delete-dialog.usage-list.confirm-delete-file_named':
    '파일 <strong>{{filename}}}</strong>과 그 메타데이터를 삭제하려고 합니다. 확실합니까?',
  /** Message confirming to delete *unnamed* file */
  'asset-source.delete-dialog.usage-list.confirm-delete-file_unnamed':
    '파일과 그 메타데이터를 삭제하려고 합니다. 확실합니까?',
  /** Message confirming to delete *named* image */
  'asset-source.delete-dialog.usage-list.confirm-delete-image_named':
    '이미지 <strong>{{filename}}</strong>와 메타데이터를 삭제하려고 합니다. 확실합니까?',
  /** Message confirming to delete *unnamed* image */
  'asset-source.delete-dialog.usage-list.confirm-delete-image_unnamed':
    '이미지와 메타데이터를 삭제하려고 합니다. 확실합니까?',
  /** Alt text showing on image preview in delete asset dialog  */
  'asset-source.delete-dialog.usage-list.image-preview-alt': '이미지 미리보기',
  /** Warning message showing when *named* file can't be deleted because it is in use */
  'asset-source.delete-dialog.usage-list.warning-file-is-in-use_named':
    '{{filename}}은(는) 사용 중이기 때문에 삭제할 수 없습니다. 이 파일을 삭제하려면 먼저 모든 사용을 제거해야 합니다.',
  /** Warning message showing when *unnamed* file can't be deleted because it is in use */
  'asset-source.delete-dialog.usage-list.warning-file-is-in-use_unnamed':
    '이 파일은 사용 중이기 때문에 삭제할 수 없습니다. 삭제하려면 먼저 모든 사용을 제거해야 합니다.',
  /** Warning message showing when *named* image can't be deleted because it is in use */
  'asset-source.delete-dialog.usage-list.warning-image-is-in-use_named':
    '{{filename}}은(는) 사용 중이기 때문에 삭제할 수 없습니다. 이 이미지를 삭제하려면 먼저 모든 사용을 제거해야 합니다.',
  /** Warning message showing when *unnamed* image can't be deleted because it is in use */
  'asset-source.delete-dialog.usage-list.warning-image-is-in-use_unnamed':
    '이 이미지는 사용 중이기 때문에 삭제할 수 없습니다. 삭제하려면 먼저 모든 사용을 제거해야 합니다.',
  /** Text shown when the list of assets only include a specific set of types */
  'asset-source.dialog.accept-message':
    '허용된 유형의 자산만 표시: <strong>{{acceptTypes}}</strong>',
  /** Select asset dialog cancel-button */
  'asset-source.dialog.button.cancel': '취소',
  /** Select asset dialog select-button */
  'asset-source.dialog.button.select': '선택',
  /** Fallback title of the select asset dialog for files, when the input provides none */
  'asset-source.dialog.default-title_file': '파일 선택',
  /** Fallback title of the select asset dialog for images, when the input provides none */
  'asset-source.dialog.default-title_image': '이미지 선택',
  /** Fallback title of the select asset dialog for videos, when the input provides none */
  'asset-source.dialog.default-title_video': '비디오 선택',
  /** Keys shared between both image asset source and file asset source */
  /** Insert asset error */
  'asset-source.dialog.insert-asset-error': '자산 삽입 오류. 자세한 정보는 콘솔을 확인하세요.',
  /** Toast title shown when the list of assets failed to load */
  'asset-source.dialog.load-error': '자산을 불러오지 못했습니다',
  /** Select asset dialog load more items */
  'asset-source.dialog.load-more': '더 많이 불러오기',
  /** Text shown when selecting a file but there's no files to select from
   * @deprecated no longer in use
   */
  'asset-source.dialog.no-assets_file': '파일 없음',
  /** Text shown when selecting an image but there's no images to select from
   * @deprecated no longer in use
   */
  'asset-source.dialog.no-assets_image': '이미지 없음',
  'asset-source.file.asset-list.action.delete.disabled-cannot-delete-current-file':
    '현재 선택된 파일을 삭제할 수 없습니다',
  'asset-source.file.asset-list.action.delete.text': '삭제',
  'asset-source.file.asset-list.action.delete.title': '파일 삭제',
  'asset-source.file.asset-list.action.select-file.title': '파일 {{filename}} 선택',
  'asset-source.file.asset-list.action.show-usage.title': '사용 표시',
  'asset-source.file.asset-list.delete-failed': '파일을 삭제할 수 없습니다',
  'asset-source.file.asset-list.delete-successful': '파일이 삭제되었습니다',
  'asset-source.file.asset-list.header.date-added': '추가된 날짜',
  /** File asset source */
  'asset-source.file.asset-list.header.filename': '파일명',
  'asset-source.file.asset-list.header.size': '크기',
  'asset-source.file.asset-list.header.type': '유형',
  /** Text displayed on button or menu invoking the file asset source */
  'asset-source.file.title': '업로드된 파일들',
  'asset-source.image.asset-list.delete-failed': '이미지를 삭제할 수 없습니다',
  /** Image asset source */
  'asset-source.image.asset-list.delete-successful': '이미지가 삭제되었습니다',
  /** Text displayed on button or menu invoking the image asset source */
  'asset-source.image.title': '업로드된 이미지들',
  /** Built in asset source usage texts */
  'asset-source.usage-list.documents-using-file_named_one':
    '하나의 문서가 파일 <code>{{filename}}</code>을 사용하고 있습니다',
  'asset-source.usage-list.documents-using-file_named_other':
    '{{count}}개의 문서들이 파일 <code>{{filename}}</code>을 사용하고 있습니다',
  /** Text shown in usage dialog for a file asset when there are zero, one or more documents using the *named* file **/
  'asset-source.usage-list.documents-using-file_named_zero':
    '파일 <code>{{filename}}</code>을 사용하는 문서가 없습니다',
  'asset-source.usage-list.documents-using-file_unnamed_one':
    '한 문서가 이 파일을 사용하고 있습니다',
  'asset-source.usage-list.documents-using-file_unnamed_other':
    '{{count}}개의 문서가 이 파일을 사용하고 있습니다',
  /** Text shown in usage dialog for a file asset when there are zero, one or more documents using the *unnamed* file **/
  'asset-source.usage-list.documents-using-file_unnamed_zero': '이 파일을 사용하는 문서가 없습니다',
  'asset-source.usage-list.documents-using-image_named_one':
    '하나의 문서가 이미지 <code>{{filename}}</code>를 사용하고 있습니다',
  'asset-source.usage-list.documents-using-image_named_other':
    '{{count}}개의 문서들이 이미지 <code>{{filename}}</code>를 사용하고 있습니다',
  /** Text shown in usage dialog for an image asset when there are zero, one or more documents using the *named* image **/
  'asset-source.usage-list.documents-using-image_named_zero':
    '이미지 <code>{{filename}}</code>를 사용하는 문서가 없습니다',
  'asset-source.usage-list.documents-using-image_unnamed_one':
    '하나의 문서가 이 이미지를 사용하고 있습니다',
  'asset-source.usage-list.documents-using-image_unnamed_other':
    '{{count}}개의 문서들이 이 이미지를 사용하고 있습니다',
  /** Text shown in usage dialog for an image asset when there are zero, one or more documents using the *unnamed* image **/
  'asset-source.usage-list.documents-using-image_unnamed_zero':
    '이 이미지를 사용하는 문서가 없습니다',

  /** Common (all) Asset Source texts. Note that all translation keys starting with 'asset-source.' is for the built in asset source. */
  'asset-sources.common.uploader.upload-failed.description': '자세한 정보는 콘솔을 확인하세요.',
  'asset-sources.common.uploader.upload-failed.title': '업로드 실패',
  /** Warning shown when an uploaded file already exists in the selected asset source */
  'asset-sources.common.warning.file-already-exist.description':
    '이 소스에서 발견된 기존 파일을 사용합니다.',
  'asset-sources.common.warning.file-already-exist.title':
    "파일 '{{filename}}'이(가) 이미 존재합니다",
  /** Menu Items for Dataset Asset Source (will be replaced with workspace name by default) */
  'asset-sources.dataset.file.title': '워크스페이스 파일',
  'asset-sources.dataset.image.title': '워크스페이스 이미지',
  /** Accessible label for the button that closes a federated (workbench-brokered) asset source dialog */
  'asset-sources.federated.dialog.close-label': '대화 상자 닫기',
  /** Error message shown when a federated (workbench-brokered) asset source view fails to load */
  'asset-sources.federated.error.unavailable':
    '이 자산 소스를 불러오지 못했습니다. 대화 상자를 닫고 다시 시도하세요.',
  /** Error messages for the Media Library Asset Source  */
  'asset-sources.media-library.error.library-could-not-be-resolved':
    '이 프로젝트의 미디어 라이브러리를 확인하는 도중 문제가 발생했습니다.',
  /** Error message shown when no media library has been provisioned for the current organization */
  'asset-sources.media-library.error.no-media-library-provisioned':
    '이 조직을 위한 미디어 라이브러리가 프로비저닝되지 않았습니다.',
  /** Menu Items for Media Library Asset Source */
  'asset-sources.media-library.file.title': '미디어 라이브러리',
  'asset-sources.media-library.image.title': '미디어 라이브러리',
  /** Done button text */
  'asset-sources.media-library.open-in-source-dialog.button.done': '완료',
  /** Select new asset button text with target title */
  'asset-sources.media-library.open-in-source-dialog.button.select-new-asset':
    '“{{targetTitle}}”에 대한 새 자산 선택',
  'asset-sources.media-library.open-in-source-dialog.button.select-new-asset-fallback':
    '새 자산 선택',
  /** Title for the open in source dialog */
  'asset-sources.media-library.open-in-source-dialog.title': '자산 편집',
  /** Fallback title of the Media Library select dialog for files, when the input provides none */
  'asset-sources.media-library.select-dialog.title_file': '{{targetTitle}}에 대한 파일 선택 중',
  /** Fallback title of the Media Library select dialog for images, when the input provides none */
  'asset-sources.media-library.select-dialog.title_image': '{{targetTitle}}에 대한 이미지 선택 중',
  /** Fallback title of the Media Library select dialog for videos, when the input provides none */
  'asset-sources.media-library.select-dialog.title_video': '{{targetTitle}}에 대한 비디오 선택 중',
  /** Title for the upload dialog (component mode) */
  'asset-sources.media-library.upload-dialog.title': 'Media Library에 업로드',

  /** Banner shown on a document when the selected release has been archived */
  'banners.archived-release-banner.text': "'<strong>{{title}}</strong>' 릴리스가 보관되었습니다.",
  /** Label when a release has been deleted by a different user */
  'banners.deleted-bundle-banner.text': "'<strong>{{title}}</strong>' 릴리스가 삭제되었습니다.",

  /** Action message for navigating to next month */
  'calendar.action.go-to-next-month': '다음 달로 이동',
  /** Action message for navigating to next year */
  'calendar.action.go-to-next-year': '다음 해로 이동',
  /** Action message for navigating to previous month */
  'calendar.action.go-to-previous-month': '이전 달로 이동',
  /** Action message for navigating to previous year */
  'calendar.action.go-to-previous-year': '이전 해로 이동',
  'calendar.action.go-to-today': '오늘',
  'calendar.action.go-to-today-aria-label': '오늘로 가기',
  'calendar.action.go-to-tomorrow': '내일',
  'calendar.action.go-to-yesterday': '어제',
  /** Label for switch that controls whether or not to include time in given timestamp */
  'calendar.action.include-time-label': '시간 포함',
  /** Action message for selecting the time */
  'calendar.action.select-time': '시간 선택',
  /** Action message for setting to the current time */
  'calendar.action.set-to-current-time': '현재 시간으로 설정',
  /** Label for selecting an hour preset. Receives a `time` param as a string on hh:mm format and a `date` param as a Date instance denoting the preset date */
  'calendar.action.set-to-time-preset': '{{time}}에 {{date, datetime}}',
  /** Aria label for button to open date picker */
  'calendar.button.aria-label': '달력 열기',
  /** Tooltip content for button to open datetime input */
  'calendar.button.tooltip-text': '날짜 선택',
  /** Error message displayed in calendar when entered date is not the correct format */
  'calendar.error.must-be-in-format': '<Emphasis>{{exampleDate}}</Emphasis> 형식이어야 합니다',
  /** Month name for April */
  'calendar.month-names.april': '4월',
  /** Month name for August */
  'calendar.month-names.august': '8월',
  /** Month name for December */
  'calendar.month-names.december': '12월',
  /** Month name for February */
  'calendar.month-names.february': '2월',
  /** Month name for January */
  'calendar.month-names.january': '1월',
  /** Month name for July */
  'calendar.month-names.july': '7월',
  /** Month name for June */
  'calendar.month-names.june': '6월',
  /** Month name for March */
  'calendar.month-names.march': '3월',
  /** Month name for May */
  'calendar.month-names.may': '5월',
  /** Month name for November */
  'calendar.month-names.november': '11월',
  /** Month name for October */
  'calendar.month-names.october': '10월',
  /** Month name for September */
  'calendar.month-names.september': '9월',
  /** Short weekday name for Friday */
  'calendar.weekday-names.short.friday': '금',
  /** Short weekday name for Monday */
  'calendar.weekday-names.short.monday': '월',
  /** Short weekday name for Saturdayday */
  'calendar.weekday-names.short.saturday': '토',
  /** Short weekday name for Sunday */
  'calendar.weekday-names.short.sunday': '일',
  /** Short weekday name for Thursday */
  'calendar.weekday-names.short.thursday': '목',
  /** Short weekday name for Tuesday */
  'calendar.weekday-names.short.tuesday': '화',
  /** Short weekday name for Wednesday */
  'calendar.weekday-names.short.wednesday': '수',

  /** Label for the close button label in Review Changes pane */
  'changes.action.close-label': '변경 사항 검토 닫기',
  /** Cancel label for revert button prompt action */
  'changes.action.revert-all-cancel': '취소',
  /** Revert all confirm label for revert button action - used on prompt button + review changes pane */
  'changes.action.revert-all-confirm': '모두 되돌리기',
  /** Prompt for reverting all changes in document in Review Changes pane. Includes a count of changes. */
  'changes.action.revert-all-description': '모든 {{count}} 변경사항을 되돌리시겠습니까?',
  /** Prompt for confirming revert change (singular) label for field change action */
  'changes.action.revert-changes-confirm-change_one': '변경 사항 되돌리기',
  /** Revert for confirming revert (plural) label for field change action */
  'changes.action.revert-changes-confirm-change_other': '변경 사항들 되돌리기',
  /** Prompt for reverting changes for a field change */
  'changes.action.revert-changes-description': '변경 사항을 되돌리시겠습니까?',
  /** Prompt for reverting changes for a group change, eg multiple changes */
  'changes.action.revert-changes-description_one': '변경 사항을 되돌리시겠습니까?',
  /** Label for when the action of the change was to set something that was previously empty, eg a field was given a value, an array item was added, an asset was selected or similar */
  'changes.added-label': '추가됨',
  /** Array diff: An item was added in a given position (`{{position}}`) */
  'changes.array.item-added-in-position': '{{position}} 위치에 추가됨',
  'changes.array.item-moved_down_one': '{{count}} 위치 아래로 이동함',
  'changes.array.item-moved_down_other': '{{count}} 위치 아래로 이동함',
  /**
   * Array diff: An item was moved within the array.
   * Receives `{{count}}` representing number of positions it moved.
   * Context is the direction of the move, either `up` or `down`.
   */
  'changes.array.item-moved_up_one': '{{count}} 위치 위로 이동함',
  'changes.array.item-moved_up_other': '{{count}} 위치 위로 이동함',
  /** Array diff: An item was removed from a given position (`{{position}}`) */
  'changes.array.item-removed-from-position': '{{position}} 위치에서 제거됨',
  /** Accessibility label for the "change bar" shown when there are edits on a field-level */
  'changes.change-bar.aria-label': '변경 사항 검토',
  /** Label for when the action of the change was _not_ an add/remove, eg a text field changed value, an image was changed from one asset to another or similar */
  'changes.changed-label': '변경됨',
  /** Label and text for tooltip that indicates the authors of the changes */
  'changes.changes-by-author': '변경한 사람',
  /** Additional text shown in development mode when a diff component crashes during rendering */
  'changes.error-boundary.developer-info': '자세한 정보는 개발자 콘솔을 확인하세요',
  /** Text shown when a diff component crashes during rendering, triggering the error boundary */
  'changes.error-boundary.title': '이 필드의 변경 사항을 렌더링하는 중 오류가 발생했습니다',
  'changes.error-description': '이 문서의 변경 사항을 불러올 수 없습니다.',
  /** Error title when changes could not be loaded */
  'changes.error-title': '문제가 발생했습니다',
  /** Error message shown when the value of a field is not the expected one */
  'changes.error.incorrect-type-message':
    '값 오류: 값의 유형은 "<code>{{actualType}}</code>"이며, 예상 유형은 "<code>{{expectedType}}</code>"입니다',
  /** File diff: Fallback title for the meta info section when there is no original filename to use  */
  'changes.file.meta-info-fallback-title': '제목 없음',
  /** The base-variant mark's tooltip, before the chips naming the base variant and the compared version: "Differs from [Default] [Draft]" */
  'changes.from-base-variant.differs-from': '다음과 다름',
  /** The label displayed to indicate a document's value is different to its base variant. */
  'changes.from-base-variant.label': '기본 변형에서 변경됨',
  /** In the comparison view, the field mark's tooltip chip naming the version the field is compared with: "Differs from [Reference]" */
  'changes.from-reference.reference': '참조',
  /** Image diff: Text shown in tooltip when hovering hotspot that has changed in diff view */
  'changes.image.crop-changed': '크롭 변경됨',
  /** Image diff: Text shown if the previous image asset was deleted (shouldn't theoretically happen) */
  'changes.image.deleted': '이미지 삭제됨',
  /** Image diff: Text shown if the image failed to be loaded when previewing it */
  'changes.image.error-loading-image': '이미지 로딩 오류',
  /** Image diff: Text shown in tooltip when hovering hotspot that has changed in diff view */
  'changes.image.hotspot-changed': '핫스팟 변경됨',
  /** Image diff: Fallback title for the meta info section when there is no original filename to use  */
  'changes.image.meta-info-fallback-title': '제목 없음',
  /** Image diff: Text shown if no asset has been set for the field (but has metadata changes) */
  'changes.image.no-asset-set': '이미지 설정되지 않음',
  /** Image diff: Text shown when the from/to state has/had no image */
  'changes.image.no-image-placeholder': '(이미지 없음)',
  /** Label for the "from" value in the change inspector */
  'changes.inspector.from-label': '에서',
  /** Label for the "meta" (field path, action etc) information in the change inspector */
  'changes.inspector.meta-label': '메타',
  /** Label for the "to" value in the change inspector */
  'changes.inspector.to-label': '까지',
  /** Loading author of change in the differences tooltip in the review changes pane */
  'changes.loading-author': '로딩 중…',
  /** Loading changes in Review Changes Pane */
  'changes.loading-changes': '변경 사항 불러오는 중…',
  /** Error message shown when the document revision could not be found */
  'changes.missing-since-document-error':
    '비교하려는 문서 리비전(id: <code>{{revisionId}}</code>)을 찾을 수 없습니다. <Break/> 이는 요금제의 기록 보존 정책 때문일 가능성이 높습니다. <Break/> 다른 <strong>에서</strong> 항목을 선택해 주세요.',
  /** No Changes description in the Review Changes pane */
  'changes.no-changes-description':
    '이 패널에 변경 사항 목록이 표시되려면 문서를 편집하거나 타임라인에서 이전 버전을 선택하세요.',
  /** No Changes title in the Review Changes pane */
  'changes.no-changes-title': '변경 사항 없음',
  'changes.not-selectable': '이 이벤트를 선택할 수 없습니다',
  /** Portable Text diff: An annotation was added */
  'changes.portable-text.annotation_added': '주석 추가됨',
  /** Portable Text diff: An annotation was changed */
  'changes.portable-text.annotation_changed': '주석 변경됨',
  /** Portable Text diff: An annotation was removed */
  'changes.portable-text.annotation_removed': '주석 제거됨',
  /** Portable Text diff: An annotation was left unchanged */
  'changes.portable-text.annotation_unchanged': '주석 변경되지 않음',
  /** Portable Text diff: A block changed from one style to another (eg `normal` to `h1` or similar) */
  'changes.portable-text.block-style-changed':
    '블록 스타일이 "{{fromStyle}}"에서 "{{toStyle}}"(으)로 변경됨',
  /** Portable Text diff: Change formatting of text (setting/unsetting marks, eg bold/italic etc) */
  'changes.portable-text.changed-formatting': '텍스트 형식 변경됨',
  /** Portable Text diff: An empty inline object is part of a change */
  'changes.portable-text.empty-inline-object': '빈 {{inlineObjectType}}',
  /** Portable Text diff: An empty object is the result of adding/removing an annotation */
  'changes.portable-text.empty-object-annotation': '빈 {{annotationType}}',
  /** Portable Text diff: Added a block containing no text (eg empty block) */
  'changes.portable-text.empty-text_added': '빈 텍스트 추가됨',
  /** Portable Text diff: Changed a block that contained no text (eg empty block) */
  'changes.portable-text.empty-text_changed': '빈 텍스트 변경됨',
  /** Portable Text diff: Removed a block containing no text (eg empty block) */
  'changes.portable-text.empty-text_removed': '빈 텍스트 제거됨',
  /** Portable Text diff: An inline object was added */
  'changes.portable-text.inline-object_added': '인라인 객체 추가됨',
  /** Portable Text diff: An inline object was changed */
  'changes.portable-text.inline-object_changed': '인라인 객체 변경됨',
  /** Portable Text diff: An inline object was removed */
  'changes.portable-text.inline-object_removed': '인라인 객체 제거됨',
  /** Portable Text diff: An inline object was left unchanged */
  'changes.portable-text.inline-object_unchanged': '인라인 객체 변경되지 않음',
  /** Portable Text diff: Added a chunk of text */
  'changes.portable-text.text_added': '텍스트 추가됨',
  /** Portable Text diff: Removed a chunk of text */
  'changes.portable-text.text_removed': '텍스트 제거됨',
  /** Portable Text diff: Annotation has an unknown schema type */
  'changes.portable-text.unknown-annotation-schema-type': '알 수 없는 스키마 유형',
  /** Portable Text diff: Inline object has an unknown schema type */
  'changes.portable-text.unknown-inline-object-schema-type': '알 수 없는 스키마 유형',
  /** Label for when the action of the change was a removal, eg a field was cleared, an array item was removed, an asset was deselected or similar */
  'changes.removed-label': '제거됨',
  /** Same Revision Selected description in the Review Changes pane */
  'changes.same-revision-selected-description':
    '<strong>에서</strong>와 <strong>까지</strong>에 동일한 리비전을 선택했습니다. 변경 사항을 비교하려면 서로 다른 리비전을 선택하세요.',
  /** Same Revision Selected title in the Review Changes pane */
  'changes.same-revision-selected-title': '동일한 리비전이 선택되었습니다',
  /** Title for the Review Changes pane */
  'changes.title': '변경 사항 검토',
  /** Shown above raw JSON diff for document fields that are not defined in the schema */
  'changes.unknown-schema-field.description':
    '이 필드는 스키마에 정의되어 있지 않습니다. 값은 JSON으로 표시됩니다.',
  /**The title that will be shown in the badge inside the events when the item is a draft */
  'changes.versions.draft': '초안',

  /** --- Common components --- */
  /** Tooltip text for context menu buttons */
  'common.context-menu-button.tooltip': '더 보기',
  /** Default text for dialog cancel button */
  'common.dialog.cancel-button.text': '취소',
  /** Default text for dialog confirm button */
  'common.dialog.confirm-button.text': '확인',
  /** Default text in shared error text */
  'common.error': '오류',
  /** Default text in shared loader text / spinner lockup */
  'common.loading': '로딩 중',
  /** The description of the reconnecting toast, explaining why documents can't be edited */
  'common.reconnecting.toast.description': '연결이 복원될 때까지 문서는 읽기 전용입니다.',
  /** The title of the reconnecting toast */
  'common.reconnecting.toast.title': '연결을 시도하는 중…',

  /** Tooltip when a variant has more than one condition that is not in the configured list. */
  'conditions.mismatch.multiple':
    '이 변형은 더 이상 구성되지 않은 조건을 사용합니다. 변형을 수정하여 문제를 해결하세요.',
  /** Tooltip when a stored condition key is not in the configured list. */
  'conditions.mismatch.unknown-key':
    '조건 "{{key}}"은(는) 구성된 목록에 없습니다. 변형을 수정하여 문제를 해결하세요.',
  /** Tooltip when a stored condition value is not in the configured list for that key. */
  'conditions.mismatch.unknown-value':
    '값 "{{value}}"은(는) "{{key}}"에 유효하지 않습니다. 변형을 수정하여 문제를 해결하세요.',

  /** --- Configuration issues --- */
  /** Default label text on configuration issues button */
  'configuration-issues.button.label': '구성 문제',
  /** Tooltip displayed on configuration issues button */
  'configuration-issues.button.tooltip': '구성 문제 발견',

  /** The name of Content Agent, the product. */
  'content-agent': 'Content Agent',

  /** --- Content Variants open beta feedback --- */
  /** The label and tooltip for the icons that open the Content Variants feedback dialog */
  'content-variants.feedback.action': 'Sanity에 피드백 보내기',
  /** The question in the Content Variants feedback dialog that asks how easy the feature is to use */
  'content-variants.feedback.sentiment-label':
    '문서 버전과 variant를 만들고 관리하는 것이 얼마나 쉽거나 어렵나요?',
  /** The title of the Content Variants feedback dialog */
  'content-variants.feedback.title': '버전 및 variant에 대한 피드백을 Sanity에 공유하세요',

  /** The fallback title for an ordering menu item if no localized titles are provided. */
  'default-menu-item.fallback-title': '{{title}}로 정렬',

  /** Title for the default ordering/SortOrder if no orderings are provided and the caption field is found */
  'default-orderings.caption': '캡션별 정렬',
  /** Title for the default ordering/SortOrder if no orderings are provided and the description field is found */
  'default-orderings.description': '설명별 정렬',
  /** Title for the default ordering/SortOrder if no orderings are provided and the header field is found */
  'default-orderings.header': '헤더별 정렬',
  /** Title for the default ordering/SortOrder if no orderings are provided and the heading field is found */
  'default-orderings.heading': '제목별 정렬',
  /** Title for the default ordering/SortOrder if no orderings are provided and the label field is found */
  'default-orderings.label': '라벨별 정렬',
  /** Title for the default ordering/SortOrder if no orderings are provided and the name field is found */
  'default-orderings.name': '이름별 정렬',
  /** Title for the default ordering/SortOrder if no orderings are provided and the title field is found */
  'default-orderings.title': '타이틀별 정렬',

  /** Toast shown when the command that registers a self-hosted studio is copied */
  'deploy-studio-command.copied': '명령어를 복사했습니다',
  /** Button that copies the command that registers a self-hosted studio */
  'deploy-studio-command.copy': '명령어 복사',
  /** Toast shown when the command that registers a self-hosted studio fails to copy */
  'deploy-studio-command.copy-failed': '명령어를 복사하지 못했습니다',
  /** Description of the toast shown when the command that registers a self-hosted studio fails to copy */
  'deploy-studio-command.copy-failed.description': '명령어를 선택하여 직접 복사하세요.',

  /** Menu item that opens Studio diagnostics */
  'diagnostics.menu-item': '진단',

  /** Label for action that closes divergence inspector */
  'divergence.action.close.label': '닫기',
  /** Label for action that marks divergence as resolved */
  'divergence.action.markResolved.label': '무시',
  /** Label for action that moves inspector to the next divergence in the document */
  'divergence.action.next.label': '다음',
  /** Label for action that moves inspector to the previous divergence in the document */
  'divergence.action.previous.label': '이전',
  /** Label for action that replaces the node's value in the current version with its latest value in the upstream version */
  'divergence.action.takeFromUpstream.label': '기본에서 복사',
  /** Verb to describe the node's value changed */
  'divergence.effect.changed': '변경됨',
  /** Summary of the change that occurred */
  'divergence.effect.summary': '{{versionName}} 버전에서 {{title}}이(가) {{effect}}',
  /** Description of the position of the current divergence being inspected, compared to the total count of divergences */
  'divergence.pagination': undefined, // '{{position}} of {{count}}'
  /** Label for divergences in multiple nodes */
  'divergence.unresolved-divergence_other':
    '{{versionName}} 버전에서 {{count}}개의 미해결 변경 사항',

  /** --- Document inventory --- */
  /** The label for the button that opens the document group inventory */
  'document-group-inventory.action.manage-versions': '버전 관리',
  /**
   * The label used in the feedback dialog asking how easy the document group inventory is to use
   * @deprecated no longer in use
   */
  'document-group-inventory.feedback.sentiment-label':
    '새 버전 인벤토리는 얼마나 사용하기 쉽거나 어렵습니까?',
  /** The question in the version inventory's feedback dialog in a studio without Content Variants */
  'document-group-inventory.feedback.versions-sentiment-label':
    '문서 버전을 만들고 관리하는 것이 얼마나 쉽거나 어렵나요?',
  /** The title of the version inventory's feedback dialog in a studio without Content Variants */
  'document-group-inventory.feedback.versions-title': '버전에 대한 피드백을 Sanity에 공유하세요',
  /** The label for the input that filters the variants in the document group inventory */
  'document-group-inventory.filter-string.label': '{{subject}} 필터',
  /** The title of the document group inventory panel, in its header */
  'document-group-inventory.panel-title': '문서 인벤토리',
  /** The document inventory title (singular) */
  'document-group-inventory.title': undefined, // '{{count}} {{subject}}'
  /** The document inventory title (plural) */
  'document-group-inventory.title_other': '{{count}} {{subject}}',
  /** The label text that indicates an item in the document group inventory is currently being viewed */
  'document-group-inventory.viewing-item-label': '편집 중',

  /** --- Document group --- */
  /** The label given to a document group's base variant */
  'document-group.base-variant': '기본값',
  /** The button in the inventory's action bar that clears the selection */
  'document-group.clear-selection': '지우기',
  /** The text of the actions that open the variant creation form and confirm the creation */
  'document-group.create-variant': '버전 만들기',
  /**
   * Describes the variant creation form's picker for the version the new variant starts from
   * @deprecated no longer in use
   */
  'document-group.create-variant.base-description': '시작 기준',
  /**
   * The label of the variant creation form's picker for the version the new variant starts from
   * @deprecated no longer in use
   */
  'document-group.create-variant.base-label': '문서',
  /** An option of the variant creation form's picker for the version to start from, while Content Variants is switched on: the version's variant and the draft, release or published bundle it is in */
  'document-group.create-variant.base-option': '{{variantName}} · {{bundleName}}',
  /**
   * The default option of the variant creation form's picker for the version to start from, listed first: the version nearest to the picked variant and target, resolved when the version is created
   * @deprecated no longer in use
   */
  'document-group.create-variant.base-option-nearest': '가장 가까운 버전',
  /** The text of the button that closes the variant creation form without creating anything */
  'document-group.create-variant.cancel-button.text': '취소',
  /**
   * The text of the button that creates the variant picked in the variant creation form
   * @deprecated no longer in use: the form's confirm button reads `document-group.create-variant`
   */
  'document-group.create-variant.confirm': '베리언트 만들기',
  /** The header of the variant creation form. `<DocumentTitle/>` is the title of the document the variant is created for */
  'document-group.create-variant.description': '<DocumentTitle/>의 새 버전',
  /** Placeholder of the filter input in the variant creation form's pickers */
  'document-group.create-variant.filter-placeholder': '찾기',
  /** The tooltip of the info button after the "Start from" title in the variant creation form: what the new version copies */
  'document-group.create-variant.form.base-info':
    '복사할 버전을 선택한 다음, 달라져야 하는 부분만 변경하세요',
  /** The accessible name of the info button after the "Start from" title in the variant creation form */
  'document-group.create-variant.form.base-info-label': '시작 기준 정보',
  /** The title of the variant creation form's picker for the version the new variant starts from */
  'document-group.create-variant.form.base-label': '시작 기준',
  /** The second line of the Drafts row in the variant creation form's "Add to" picker when the picked variant already has a draft, so Drafts cannot be picked */
  'document-group.create-variant.form.drafts-taken': '이미 초안이 있습니다',
  /** The second line of the Published row in the variant creation form's "Add to" picker (a workspace with drafts off) when the picked variant is already published, so Published cannot be picked */
  'document-group.create-variant.form.published-taken': '이미 게시되었습니다',
  /** The hint of the variant creation form's picker for the draft or release, shown while nothing is picked */
  'document-group.create-variant.form.target-hint': '추가할 위치를 선택하세요',
  /** The tooltip of the info button after the "Add to" title in the variant creation form: where the new version goes and when it is published */
  'document-group.create-variant.form.target-info': '이 버전이 포함될 초안 또는 릴리스',
  /** The accessible name of the info button after the "Add to" title in the variant creation form */
  'document-group.create-variant.form.target-info-label': '추가 위치 정보',
  /** The tooltip of the info button after the "Add to" title in a studio with content releases off */
  'document-group.create-variant.form.target-info-no-releases': '이 버전이 포함될 초안',
  /** The tooltip of the info button after the "Add to" title in a studio with drafts off, where the new version is published */
  'document-group.create-variant.form.target-info-published': '게시됨 또는 이 버전이 포함될 릴리스',
  /** The tooltip of the info button after the "Add to" title in a studio with drafts and content releases off */
  'document-group.create-variant.form.target-info-published-no-releases': '이 버전은 게시됩니다',
  /** The title of the variant creation form's picker for the draft or release to create the variant in */
  'document-group.create-variant.form.target-label': '추가 위치',
  /** The hint of the variant creation form's picker for the variant definition, shown while nothing is picked */
  'document-group.create-variant.form.variant-hint': '볼 수 있는 대상을 선택하세요',
  /** The tooltip of the info button after the "Variant" title in the variant creation form: who sees the new version */
  'document-group.create-variant.form.variant-info': '이 버전의 대상 사용자',
  /** The accessible name of the info button after the "Variant" title in the variant creation form */
  'document-group.create-variant.form.variant-info-label': 'Variant 정보',
  /**
   * Describes the variant creation form's picker for the draft or release to create the variant in
   * @deprecated no longer in use
   */
  'document-group.create-variant.target-description': '저장될 위치',
  /**
   * The label of the variant creation form's picker for the draft or release to create the variant in
   * @deprecated no longer in use
   */
  'document-group.create-variant.target-label': '대상',
  /**
   * Describes the variant creation form's picker for the variant definition to create
   * @deprecated no longer in use
   */
  'document-group.create-variant.variant-description': '이 버전을 볼 수 있는 대상',
  /** The label of the variant creation form's picker for the variant definition to create */
  'document-group.create-variant.variant-label': '변형',
  /** The text in the "Cancel" button in the confirm delete dialog that cancels the action */
  'document-group.delete.cancel-button.text': '취소',
  /** Used in `document-group.delete.cdr-summary.title` */
  'document-group.delete.cdr-summary.document-count_other': '{{count}}개 문서',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'document-group.delete.cdr-summary.subtitle_other': '데이터셋: {{datasets}}',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'document-group.delete.cdr-summary.subtitle_unavailable_other': '사용할 수 없는 데이터셋',
  /** The text that appears in the title `<summary>` that includes the list of CDRs (plural) */
  'document-group.delete.cdr-summary.title_other':
    '{{count}}개의 데이터셋에 있는 {{documentCount}}',
  /** Appears when hovering over the copy button to copy */
  'document-group.delete.cdr-table.copy-id-button.tooltip': '클립보드에 ID 복사',
  /** The header for the dataset column in the list of cross-dataset references found */
  'document-group.delete.cdr-table.dataset.label': '데이터셋',
  /** The header for the document ID column in the list of cross-dataset references found */
  'document-group.delete.cdr-table.document-id.label': '문서 ID',
  /** The toast title when the copy button has been clicked but copying failed */
  'document-group.delete.cdr-table.id-copied-toast.title-failed': '문서 ID 복사 실패',
  /** The header for the project ID column in the list of cross-dataset references found */
  'document-group.delete.cdr-table.project-id.label': '프로젝트 ID',
  /** The label given to the delete action */
  'document-group.delete.confirm-button.text': '삭제',
  /** The message shown after deletion fails */
  'document-group.delete.error.message':
    '이 문서를 삭제하는 중 오류가 발생했습니다. 일반적으로 이 문서를 참조하는 다른 문서가 있음을 의미합니다.',
  /** Shown if there are references to other documents but the user does not have the permission to see the relevant document IDs */
  'document-group.delete.other-reference-count.title_other':
    '{{count}}개의 다른 참조가 표시되지 않음',
  /** Text in the tooltip of this component if hovering over the info icon */
  'document-group.delete.other-reference-count.tooltip':
    '관련 데이터셋에 대한 액세스 토큰이 없어 이 참조들의 메타데이터를 표시할 수 없습니다.',
  /** Appears when unable to render a document preview in the referring document list */
  'document-group.delete.preview-item.preview-unavailable.subtitle': 'ID: {{documentId}}',
  /** Appears when unable to render a document preview in the referring document list */
  'document-group.delete.preview-item.preview-unavailable.title': '미리보기를 사용할 수 없음',
  /** Tells the user the count of how many other referring documents there are before listing them. (plural) */
  'document-group.delete.referring-document-count.text_other':
    '{{count}}개의 문서가 "<DocumentTitle/>"을(를) 참조합니다',
  /** Describes the list of documents that refer to the one trying to be deleted (delete) */
  'document-group.delete.referring-documents-descriptor.text':
    '다음 문서들이 "<DocumentTitle/>"을(를) 참조하고 있으므로 삭제하지 못할 수 있습니다:',
  /** Header of the delete dialog. `count` controls pluralization; `subject` is a translated noun (see `document-group.subject.*`) (plural) */
  'document-group.delete.title_other': '{{count}}개의 {{subject}} 삭제',
  /** The label for the action that clears every selected variant in the document group inventory */
  'document-group.deselect-all': '모두 선택 해제',
  /** An audience row in the versions flyout, detail: when the audience was last edited, for one that was never published ("edited 2 hr ago") */
  'document-group.flyout.audience.detail.edited': '{{date}} 편집됨',
  /** An audience row in the versions flyout, detail: the unscheduled release the audience is waiting in, for one that was never published */
  'document-group.flyout.audience.detail.in-release': '{{releaseTitle}}에 포함',
  /** An audience row in the versions flyout, detail: how many other releases the audience is in (plural) */
  'document-group.flyout.audience.detail.more-releases_other': '+릴리스 {{count}}개',
  /** An audience row in the versions flyout, detail: the release the audience is waiting in has no publish time */
  'document-group.flyout.audience.detail.no-date-set': '날짜 미설정',
  /** An audience row in the versions flyout, detail: the audience also has a draft, which does not go out with the scheduled release */
  'document-group.flyout.audience.detail.unpublished-edits': '게시되지 않은 편집 내용',
  /** An audience row in the versions flyout, lead: the audience was never published and goes live for the first time when a scheduled release publishes. `date` is the release's publish time */
  'document-group.flyout.audience.lead.first-publish-scheduled': '최초 게시 예약됨 {{date}}',
  /** An audience row in the versions flyout, lead: nothing is live for this audience yet */
  'document-group.flyout.audience.lead.not-published-yet': '아직 게시되지 않음',
  /** An audience row in the versions flyout, lead: published, nothing pending. `date` is a relative time ("3 wk ago") */
  'document-group.flyout.audience.lead.published': '{{date}} 게시됨',
  /** An audience row in the versions flyout, lead: a draft that is not published yet */
  'document-group.flyout.audience.lead.unpublished-edits': '게시되지 않은 편집 내용',
  /** An audience row in the versions flyout, lead: what is published changes when a scheduled release publishes. `date` is the release's publish time */
  'document-group.flyout.audience.lead.update-scheduled': '업데이트 예약됨 {{date}}',
  /** An audience row in the versions flyout, lead: a published audience has an update in a release with no publish time */
  'document-group.flyout.audience.lead.update-waiting': '{{releaseTitle}}에서 업데이트 대기 중',
  /** An audience row in the versions flyout, lead: a scheduled release with this audience in it has gone out. `date` is a relative time ("2 hr ago") */
  'document-group.flyout.audience.lead.updated': '{{date}} 업데이트됨',
  /** Tooltip and accessible name of the avatars on a row of the versions flyout: one person is editing that audience */
  'document-group.flyout.avatars.one': '{{displayName}} 님이 편집 중',
  /** Tooltip and accessible name of the avatars on a row of the versions flyout: more than one person is editing that audience. `count` is the number of other people (plural) */
  'document-group.flyout.avatars.other_other': '{{displayName}} 님 외 {{count}}명이 편집 중',
  /** The count at the end of the versions flyout's last row, when the flyout lists only its first audiences: how many it does not show */
  'document-group.flyout.footer.hidden-count': undefined, // '+{{count}}'
  /** The accessible name of that count (plural) */
  'document-group.flyout.footer.hidden-count.aria-label_other': '{{count}}개 더 있음',
  /** The last row of the versions flyout on a document list row, when the inventory has more than the flyout shows: opens the document group inventory */
  'document-group.flyout.manage-all-versions': '모든 버전 관리',
  /** Accessible name of the versions flyout on a document list row */
  'document-group.flyout.title': '버전',
  /** Accessible summary of a search result's or reference preview's status marks, while the document group inventory is enabled (several versions) */
  'document-group.marks.label_other': '버전 {{count}}개',
  /** The action in the header of a scheduled release's set in the inventory: opens a dialog that unschedules the release */
  'document-group.release.unschedule.action': '예약 취소',
  /** The confirm button of that dialog */
  'document-group.release.unschedule.confirm': '릴리스 예약 취소',
  /** The text of that dialog: unscheduling acts on every document in the release */
  'document-group.release.unschedule.description':
    '이 문서뿐만 아니라 이 릴리스의 모든 문서의 예약이 취소됩니다. 릴리스에서 릴리스를 다시 예약할 수 있습니다.',
  /** The toast when unscheduling a release from the inventory fails. `title` is the release's title */
  'document-group.release.unschedule.error': '{{title}}의 예약을 취소할 수 없습니다',
  /** The title of the dialog that unschedules a release from the inventory. `title` is the release's title */
  'document-group.release.unschedule.title': '{{title}}의 예약을 취소하시겠습니까?',
  /** The tooltip of that action */
  'document-group.release.unschedule.tooltip':
    '릴리스 예약을 취소하여 버전을 변경할 수 있게 합니다',
  /** The action in the header of a scheduled draft's set in the inventory: opens a dialog that pauses its schedule, as Studio calls unscheduling a scheduled draft */
  'document-group.scheduled-draft.pause.action': '일시 중지',
  /** The confirm button of that dialog */
  'document-group.scheduled-draft.pause.confirm': '예약 일시 중지',
  /** The text of that dialog: only this document is affected, and the publish date is kept */
  'document-group.scheduled-draft.pause.description':
    '이 문서의 예약이 중지됩니다. 게시 날짜는 유지되므로 예약된 초안에서 다시 예약할 수 있습니다.',
  /** The toast when pausing a scheduled draft from the inventory fails */
  'document-group.scheduled-draft.pause.error': '예약된 게시를 일시 중지할 수 없습니다',
  /** The title of the dialog that pauses a scheduled draft from the inventory */
  'document-group.scheduled-draft.pause.title': '예약된 게시를 일시 중지하시겠습니까?',
  /** The tooltip of that action */
  'document-group.scheduled-draft.pause.tooltip':
    '예약을 일시 중지하여 이 문서를 변경할 수 있게 합니다',
  /** The action in the header of a paused scheduled draft's set in the inventory: opens the schedule dialog to schedule it again */
  'document-group.scheduled-draft.schedule.action': '예약',
  /** The toast when scheduling a paused scheduled draft from the inventory fails */
  'document-group.scheduled-draft.schedule.error': '게시를 예약할 수 없습니다',
  /** The tooltip of that action */
  'document-group.scheduled-draft.schedule.tooltip': '이 문서를 다시 게시하도록 예약합니다',
  /** The tooltip of that action while the version has validation errors, which keep it from being scheduled */
  'document-group.scheduled-draft.schedule.validation-errors':
    '예약하기 전에 이 버전의 유효성 검사 오류를 수정하세요',
  /** The number of variants currently selected in the document group inventory */
  /** Accessible name of a group checkbox in the document group inventory, which selects every version in the group */
  'document-group.select-group': '{{name}}의 모든 항목 선택',
  /** Accessible name of a version's checkbox in the document group inventory */
  'document-group.select-version': '{{name}} 선택',
  /** Why a version in a scheduled draft (a release of one document) cannot be selected for deletion in the document group inventory */
  'document-group.select.blocked.scheduled-draft':
    '게시 예약됨 · 이 버전을 변경하려면 예약을 일시 중지하세요',
  /** The tooltip on the lock of a set header whose scheduled draft is scheduled, so none of its versions can be selected */
  'document-group.select.blocked.scheduled-draft-group':
    '게시 예약됨 · 이 버전들을 변경하려면 예약을 일시 중지하세요',
  /** Why a version in a scheduled release cannot be selected for deletion in the document group inventory */
  'document-group.select.blocked.scheduled-release':
    '예약됨 · 이 버전을 변경하려면 릴리스 예약을 취소하세요',
  /** The tooltip on the lock of a set header whose release is scheduled, so none of its versions can be selected */
  'document-group.select.blocked.scheduled-release-group':
    '예약됨 · 이 버전들을 변경하려면 릴리스 예약을 취소하세요',
  /**
   * The second line of a set header in the document group inventory when none of its versions can be selected because its release is scheduled. Short, so it fits the narrow panel; the checkbox's tooltip has the full reason
   * @deprecated no longer in use
   */
  'document-group.select.blocked.scheduled-release-note': '예약되어 있어 변경할 수 없습니다',
  /** The number of variants currently selected in the document group inventory */
  'document-group.selected-count': undefined, // '{{count}} selected'
  /** Last line of the document versions popover, counting the versions it does not list (plural) */
  'document-group.status.more_other': '그 외 버전 {{count}}개',
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (plural) */
  'document-group.subject.variant_other': '변형',
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (plural) */
  'document-group.subject.version_other': '버전',
  /** A version that was never published: its status line, with `status` the usual edited text, followed by a note */
  'document-group.version.not-published-yet': '{{status}} · 아직 게시되지 않음',
  /**
   * The second line of the inventory's ghost row: in Drafts, the open audience has no draft yet, and
   * the first edit in the form creates it
   */
  'document-group.version.pending-draft': '아직 생성되지 않음',
  /** The tooltip on the inventory's ghost row, which says how its draft gets created */
  'document-group.version.pending-draft.tooltip': '양식을 편집하여 이 초안을 생성하세요',
  /** Accessible name of the avatars on a version row in the document group inventory, naming the people who have that version open (plural) */
  'document-group.version.presence_other': '{{names}}님이 이 버전을 열어 두었습니다',
  /** The label text that indicates a version in the document group is served for the selected perspective and variant */
  'document-group.version.served': '제공됨',
  /** The label text that indicates a base version in the document group is served because the selected variant has no version */
  'document-group.version.served-instead': '대신 제공됨',
  /** The tooltip for the badges that indicate which version in the document group is served for the selected perspective and variant */
  'document-group.version.served.tooltip':
    '선택한 퍼스펙티브와 일치하는 방문자에게는 이 버전이 표시됩니다.',

  /** Label to show in the document footer indicating the creation date of the document */
  'document-status.created': '{{date}}에 생성됨',
  /** Label to show in the document status indicating the date of the status */
  'document-status.date': '{{date}}',
  /** Label to show in the document footer indicating the last edited date of the document */
  'document-status.edited': '{{date}}에 편집됨',
  /** Label to show in the document footer status line when a document was last published */
  'document-status.last-published': '마지막으로 발행됨',
  /** Label to show in the document footer indicating the document is not published*/
  'document-status.not-published': '게시되지 않음',
  /** Label to show in the document footer indicating the published date of the document */
  'document-status.published': '{{date}}에 게시됨',
  /** Label to show in document versions status for a published (non-live-edit) document */
  'document-status.published-at': '{{date}}에 게시됨',
  /** Label to show in the document footer indicating the revision from date of the document */
  'document-status.revision-from': '<em>{{date}}</em>의 리비전',
  /** Label to show in the document footer indicating that the revision was not found */
  'document-status.revision-not-found': '리비전을 찾을 수 없습니다',
  /** Accessible label of the outline diamond on a document list row: the document has no version for the selected variant, so its status marks describe the Default version. `variant` is the variant's title */
  'document-status.variant-mark.no-version': '{{variant}} 버전 없음, 기본 버전 표시 중',
  /** Accessible label of the filled diamond on a document list row: the status marks describe the document's version for the selected variant. `variant` is the variant's title */
  'document-status.variant-mark.version': '{{variant}} 버전',

  /** Toast description shown when saving changes is taking longer than expected */
  'document-store.slow-commit.description': '변경 사항이 아직 저장 중입니다.',
  /** Toast title shown when saving changes is taking longer than expected */
  'document-store.slow-commit.title': '저장이 예상보다 오래 걸리고 있습니다',

  /**
   * Toast description shown when a document's initial value could not be
   * resolved. Includes the underlying error message.
   */
  'document.initial-value.error.description': '문서가 빈 값으로 열렸습니다. {{errorMessage}}',
  /** Toast title shown when a document's initial value could not be resolved */
  'document.initial-value.error.title': '초기 값을 확인할 수 없습니다',
  /** Label to indicate that a document type was not found */
  'document.type.not-found': '문서 유형 "{{type}}"을(를) 찾을 수 없습니다',

  /** Error message shown when an action cannot be performed */
  'errors.unable-to-perform-action': '이 작업을 수행할 수 없습니다',

  /** The value of the <code>_key</code> property must be a unique string. */
  'form.error.duplicate-keys-alert.details.additional-description':
    '<code>_key</code> 속성의 값은 고유한 문자열이어야 합니다.',
  /** This usually happens when items are created using an API client, and the <code>_key</code> property of each elements has been generated non-uniquely. */
  'form.error.duplicate-keys-alert.details.description':
    '이것은 보통 항목들이 API 클라이언트를 사용하여 생성될 때 발생하며, 각 요소의 <code>_key</code> 속성이 고유하지 않게 생성되었습니다.',
  /** Developer info */
  'form.error.duplicate-keys-alert.details.title': '개발자 정보',
  /** Generate unique keys */
  'form.error.duplicate-keys-alert.generate-button.text': '고유한 키 생성',
  /** Several items in this list share the same identifier (key). Every item must have an unique identifier. */
  'form.error.duplicate-keys-alert.summary':
    '이 목록의 여러 항목이 동일한 식별자(키)를 공유하고 있습니다. 모든 항목은 고유한 식별자를 가져야 합니다.',
  /** Non-unique keys */
  'form.error.duplicate-keys-alert.title': '고유하지 않은 키',
  /** Error text shown when a field with a given name cannot be found in the schema or is conditionally hidden but explicitly told to render  */
  'form.error.field-not-found':
    '스키마에서 "{{fieldName}}" 필드를 찾을 수 없거나 조건부로 숨겨져 있지만 명시적으로 렌더링하라고 지시된 경우입니다 – 스키마에 정의되어 있는지 확인하고 조건부로 숨겨져 있지 않은지 확인하세요.',
  /** Add missing keys */
  'form.error.missing-keys-alert.add-button.text': '누락된 키 추가',
  /** The value of the <code>_key</code> property must be a unique string. */
  'form.error.missing-keys-alert.details.additional-description':
    '<code>_key</code> 속성의 값은 고유한 문자열이어야 합니다.',
  /** This usually happens when items are created using an API client, and the <code>_key</code> property has not been included. */
  'form.error.missing-keys-alert.details.description':
    '이는 보통 API 클라이언트를 사용하여 항목을 생성할 때 <code>_key</code> 속성이 포함되지 않았을 때 발생합니다.',
  /** Developer info */
  'form.error.missing-keys-alert.details.title': '개발자 정보',
  /** Some items in the list are missing their keys. This must be fixed in order to edit the list. */
  'form.error.missing-keys-alert.summary':
    '리스트의 일부 항목에 키가 누락되었습니다. 리스트를 편집하려면 이를 수정해야 합니다.',
  /** Missing keys */
  'form.error.missing-keys-alert.title': '누락된 키',
  /** This usually happens when items are created using an API client, or when a custom input component has added invalid data to the list. */
  'form.error.mixed-array-alert.details.description':
    '이는 보통 API 클라이언트를 사용하여 항목을 생성하거나 사용자 정의 입력 컴포넌트가 리스트에 유효하지 않은 데이터를 추가했을 때 발생합니다.',
  /** Developer info */
  'form.error.mixed-array-alert.details.title': '개발자 정보',
  /**  Remove non-object values */
  'form.error.mixed-array-alert.remove-button.text': '비객체 값 제거',
  /** Some items in this list are not objects. This must be fixed in order to edit the list. */
  'form.error.mixed-array-alert.summary':
    '이 리스트의 일부 항목이 객체가 아닙니다. 리스트를 편집하려면 이를 수정해야 합니다.',
  /** Invalid list values */
  'form.error.mixed-array-alert.title': '유효하지 않은 리스트 값',
  /** Error text shown when form is unable to find an array item at a given indexed path */
  'form.error.no-array-item-at-index':
    '주어진 경로 <code>{{path}}</code>에서 인덱스 <code>{{index}}</code>의 배열 항목을 찾을 수 없습니다',
  /** Error text shown when form is unable to find an array item at a given keyed path */
  'form.error.no-array-item-at-key':
    '주어진 경로 <code>{{path}}</code>에서 `_key` <code>"{{key}}"</code>를 가진 배열 항목을 찾을 수 없습니다',
  /** The title above the error call stack output related to the crash */
  'form.error.unhandled-runtime-error.call-stack.title': '호출 스택:',
  /** The title above the error component stack provided by React's underlying ErrorBoundary component */
  'form.error.unhandled-runtime-error.component-stack.title': '컴포넌트 스택:',
  /** The error message for the unhandled error that crashed the Input component during render */
  'form.error.unhandled-runtime-error.error-message': '오류: {{message}}',
  /** The title for the error card rendered inside a field in place of a crashing input */
  'form.error.unhandled-runtime-error.title': '처리되지 않은 런타임 오류',
  /** Tooltip / accessible label for the field actions overflow menu button */
  'form.field.actions-menu.title': '필드 작업',
  /** Form field deprecated label */
  'form.field.deprecated-label': '사용되지 않음',
  /** Fallback title shown above field if it has no defined title */
  'form.field.untitled-field-label': '제목 없음',
  /** Accessibility label for the icon that indicates the field has a validation error */
  'form.validation.has-error-aria-label': '오류가 있음',
  /** Accessibility label for the icon that indicates the field has validation information */
  'form.validation.has-info-aria-label': '정보가 있음',
  /** Accessibility label for the icon that indicates the field has a validation warning */
  'form.validation.has-warning-aria-label': '경고가 있음',
  /** Text shown when summarizing validation information, when the field has one or more errors */
  'form.validation.summary.errors-count_one': '{{count}}개의 오류',
  'form.validation.summary.errors-count_other': '{{count}}개의 오류',
  /** Text shown when summarizing validation information, when the field has one or more warnings */
  'form.validation.summary.warnings-count_one': '{{count}}개의 경고',
  'form.validation.summary.warnings-count_other': '{{count}}개의 경고들',

  'free-trial.tooltip.days-count_other': '{{count}}일의 시험 사용 기간이 남았습니다',
  /** Tooltip for free trial navbar button, once trial has ended */
  'free-trial.tooltip.trial-finished': '프로젝트를 업그레이드하세요',

  /**
   * Label for "contact sales" call to action
   * These are titles for fallback links in the event the help & resources endpoint isn't able to be fetched
   */
  'help-resources.action.contact-sales': '영업팀에 문의하기',
  /**
   * Label for "help and support" call to action
   * These are titles for fallback links in the event the help & resources endpoint isn't able to be fetched
   */
  'help-resources.action.help-and-support': '도움말 및 지원',
  /**
   * Label for "join our community" call to action
   * These are titles for fallback links in the event the help & resources endpoint isn't able to be fetched
   */
  'help-resources.action.join-our-community': '우리 커뮤니티에 가입하세요',
  /** Information for what the latest sanity version is */
  'help-resources.latest-sanity-version': '최신 버전은 {{latestVersion}}입니다',
  /** Text for link to register a studio */
  'help-resources.register-studio': '스튜디오 등록',
  /** Explains the command in the dialog that "Register studio" opens */
  'help-resources.register-studio-dialog.description':
    '스튜디오의 프로젝트 폴더에서 이 명령을 실행하세요. 스튜디오를 프로젝트에 등록하고, Dashboard에 추가하며, 스키마를 배포합니다.',
  /** Link to the docs from the dialog that "Register studio" opens */
  'help-resources.register-studio-dialog.learn-more': '스튜디오 등록에 대해 알아보기',
  /** Title of the dialog that "Register studio" opens */
  'help-resources.register-studio-dialog.title': '이 스튜디오 등록',
  /** Name of the sanity studio */
  'help-resources.studio': 'Sanity Studio',
  /** Menu item for registered studios (i.e. copies app id) */
  'help-resources.studio-app-id': '앱 ID',
  /** Menu item for reloading Studio to update */
  'help-resources.studio-auto-update-now': '다시 로드하여 v{{newVersion}}(으)로 업데이트',
  /** Information for what studio version the current studio is running */
  'help-resources.studio-version': 'Sanity 스튜디오 버전 {{studioVersion}}',
  /** Subtitle for the studio version menu item when the running or pinned version is deprecated */
  'help-resources.studio-version-deprecated': 'v{{version}}은(는) 지원이 중단되었습니다',
  /** Title for help and resources menus */
  'help-resources.title': '도움말 및 리소스',
  /** Label for studio's which are up to date */
  'help-resources.up-to-date': '최신 상태',
  /** Version text */
  'help-resources.version': 'v{{version}}',

  /** Accessibility label for the close button of the incoming references inspector */
  'incoming-references.close-button-aria-label': '수신 참조 닫기',
  /**Incoming references inspector title */
  'incoming-references.title': '들어오는 참조',

  /** Text for button to cancel an ongoing upload */
  'input.files.common.cancel-upload': '업로드 취소',
  /** Text for menuitem upload button default asset source */
  'input.files.common.upload-placeholder.file-input-button.default-source.badge': '기본',
  /** Text for file input button in upload placeholder */
  'input.files.common.upload-placeholder.file-input-button.text': '업로드',
  /** Uploading <FileName/> */
  'input.files.common.upload-progress': '<FileName/> 업로드 중',
  /** The referenced document cannot be opened, because the URL failed to be resolved */
  'input.reference.document-cannot-be-opened.failed-to-resolve-url':
    '이 문서는 열 수 없습니다 (스튜디오로의 URL 해석 실패)',

  /** Label for adding item after a specific array item */
  'inputs.array.action.add-after': '다음에 항목 추가',
  /** Label for adding item before a specific array item */
  'inputs.array.action.add-before': '이전에 항목 추가',
  /** Label for adding array item action when the schema allows for only one schema type */
  'inputs.array.action.add-item': '항목 추가',
  /**
   * Label for adding one array item action when the schema allows for multiple schema types,
   * eg. will prompt the user to select a type once triggered
   */
  'inputs.array.action.add-item-select-type': '항목 추가...',
  /** Label for copying an array item  */
  'inputs.array.action.copy': '복사',
  /** Array drag handle button tooltip */
  'inputs.array.action.drag.tooltip': '재정렬하려면 드래그하세요',
  /** Label for duplicating an array item  */
  'inputs.array.action.duplicate': '복제',
  /** Label for editing the item of a specific type, eg "Edit Person" */
  'inputs.array.action.edit': '{{itemTypeTitle}} 편집',
  /** Tooltip text explaining why adding items is disabled when array max is reached */
  'inputs.array.action.max-reached': '최대 항목 수에 도달했습니다',
  /** Label for removing an array item action  */
  'inputs.array.action.remove': '제거',
  /** Label for removing action when an array item has an error  */
  'inputs.array.action.remove-invalid-item': '제거',
  /** Label for expanding a collapsed array to show every item */
  'inputs.array.action.show-all-items_other': '{{count}}개 항목 모두 표시',
  /** Label for collapsing an expanded array back to a limited number of items */
  'inputs.array.action.show-fewer-items': '항목 줄여서 표시',
  /** Label for viewing the item of a specific type, eg "View Person" */
  'inputs.array.action.view': '{{itemTypeTitle}} 보기',
  /** Error description for the array item tooltip that explains that the current item can still be moved or deleted but not edited since the schema definition is not found */
  'inputs.array.error.can-delete-but-no-edit-description':
    '이 항목을 여전히 이동하거나 삭제할 수는 있지만, 해당 유형의 스키마 정의를 찾을 수 없으므로 편집할 수는 없습니다.',
  /** Error description for toast when array could not resolve the initial value */
  'inputs.array.error.cannot-resolve-initial-value-description':
    '유형: {{schemaTypeTitle}}에 대한 초기값을 확인할 수 없습니다: {{errorMessage}}.',
  /** Error label for toast when array could not resolve the initial value */
  'inputs.array.error.cannot-resolve-initial-value-title':
    '유형에 대한 초기 값을 해결할 수 없습니다: {{schemaTypeTitle}}: {{errorMessage}}.',
  /** Error label for toast when trying to upload one array item of a type that cannot be converted to array */
  'inputs.array.error.cannot-upload-unable-to-convert_one':
    '다음 항목은 내용 유형에서 배열 항목으로 알려진 변환이 없어 업로드할 수 없습니다:',
  /** Error label for toast when trying to upload multiple array items of a type that cannot be converted to array */
  'inputs.array.error.cannot-upload-unable-to-convert_other':
    '다음 항목들은 내용 유형에서 배열 항목으로 알려진 변환이 없어 업로드할 수 없습니다:',
  /** Error description for the array item tooltip that explains that the current type item is not valid for the list  */
  'inputs.array.error.current-schema-not-declare-description':
    '현재 스키마는 이 목록에 <code>{{typeName}}</code> 유형의 항목을 유효하다고 선언하지 않았습니다. 이는 유형이 유효한 항목 유형으로 제거되었거나 누군가가 아직 배포되지 않은 자신의 로컬 스키마에 추가했을 수 있음을 의미할 수 있습니다.',
  /** Error description to show how the item is being represented in the json format */
  'inputs.array.error.json-representation-description': '이 항목의 JSON 표현:',
  /** Error description for the array item tooltip that explains what the error means with more context */
  'inputs.array.error.type-is-incompatible-prompt':
    '이 목록에는 <code>{{typeName}}</code> 유형의 항목이 유효하지 않습니다',
  /** Error title for when an item type within an array input is incompatible, used in the tooltip */
  'inputs.array.error.type-is-incompatible-title': '왜 이런 일이 발생하나요?',
  /** Error label for unexpected errors in the Array Input */
  'inputs.array.error.unexpected-error': '예상치 못한 오류: {{error}}',
  /** Label for the array insert menu all items filter  */
  'inputs.array.insert-menu.filter.all-items': '전체',
  /** Label for when the array insert menu search shows no items */
  'inputs.array.insert-menu.search.no-results': '항목을 찾을 수 없음',
  /** Placeholder for the array insert menu search field */
  'inputs.array.insert-menu.search.placeholder': '검색',
  /** Tooltip for the array insert menu grid view toggle */
  'inputs.array.insert-menu.toggle-grid-view.tooltip': '그리드 보기 전환',
  /** Tooltip for the array insert menu list view toggle */
  'inputs.array.insert-menu.toggle-list-view.tooltip': '목록 보기 전환',
  /** Label for when the array input doesn't have any items */
  'inputs.array.no-items-label': '항목 없음',
  /** Label for read only array fields */
  'inputs.array.read-only-label': '이 필드는 읽기 전용입니다',
  /** Label for when the array input is resolving the initial value for the item */
  'inputs.array.resolving-initial-value': '초기 값을 확인하는 중…',
  /** Tooltip content when boolean input is disabled */
  'inputs.boolean.disabled': '비활성화됨',
  /** Warning label when selected datetime is in the past */
  'inputs.dateTime.past-date-warning': '미래의 날짜를 선택하세요.',
  /** Placeholder value for datetime input */
  'inputs.datetime.placeholder': '예: {{example}}',
  /** Acessibility label for button to open file options menu */
  'inputs.file.actions-menu.file-options.aria-label': '파일 옵션 메뉴 열기',
  /** Unknown member kind: `{{kind}}` */
  'inputs.file.error.unknown-member-kind': '알 수 없는 멤버 종류: {{kind}}',
  /** The value of this field is not a valid file. Resetting this field will let you choose a new file. */
  'inputs.file.invalid-file-warning.description':
    '이 필드의 값은 유효한 파일이 아닙니다. 이 필드를 재설정하면 새 파일을 선택할 수 있습니다.',
  /** Reset value */
  'inputs.file.invalid-file-warning.reset-button.text': '값 재설정',
  /** Invalid file value */
  'inputs.file.invalid-file-warning.title': '잘못된 파일 값',
  /** The upload could not be completed at this time. */
  'inputs.file.upload-failed.description': '현재 업로드를 완료할 수 없습니다.',
  /** Upload failed */
  'inputs.file.upload-failed.title': '업로드 실패',
  /** Private access policy badge label */
  'inputs.files.common.access-policy.private.label': '비공개 자산',
  /** Private access policy badge tooltip */
  'inputs.files.common.access-policy.private.tooltip': 'CDN 접근은 서명된 URL에 한정됩니다',
  /** Clear field */
  'inputs.files.common.actions-menu.clear-field.label': '필드 지우기',
  /** Copy URL */
  'inputs.files.common.actions-menu.copy-url.label': 'URL 복사',
  /** Download */
  'inputs.files.common.actions-menu.download.label': '다운로드',
  /** The URL is copied to the clipboard */
  'inputs.files.common.actions-menu.notification.url-copied': 'URL이 클립보드에 복사되었습니다',
  /** Open in source */
  'inputs.files.common.actions-menu.open-in-source.label': '{{sourceName}}에서 열기',
  /** Replace */
  'inputs.files.common.actions-menu.replace.label': '교체',
  /** Upload */
  'inputs.files.common.actions-menu.upload.label': '업로드',
  /** Drop to upload */
  'inputs.files.common.drop-message.drop-to-upload': '업로드를 위해 놓기',
  /** Drop to upload `{{count}}` file */
  'inputs.files.common.drop-message.drop-to-upload-multi_one':
    '{{count}}개 파일을 업로드하려면 놓으세요',
  /** Drop to upload `{{count}}` files */
  'inputs.files.common.drop-message.drop-to-upload-multi_other':
    '{{count}}개 파일을 업로드하려면 놓으세요',
  /** Can't upload this file here */
  'inputs.files.common.drop-message.drop-to-upload.no-accepted-file-message_one':
    '이 파일은 여기에 업로드할 수 없습니다',
  /** Can't upload any of these files here */
  'inputs.files.common.drop-message.drop-to-upload.no-accepted-file-message_other':
    '이 파일들 중 어떤 것도 여기에 업로드할 수 없습니다',
  /** `{{count}}` file can't be uploaded here */
  'inputs.files.common.drop-message.drop-to-upload.rejected-file-message_one':
    '{{count}}개 파일은 여기에 업로드할 수 없습니다',
  /** `{{count}}` files can't be uploaded here */
  'inputs.files.common.drop-message.drop-to-upload.rejected-file-message_other':
    '{{count}}개 파일은 여기에 업로드할 수 없습니다',
  /** Cannot upload `{{count}}` files */
  'inputs.files.common.placeholder.cannot-upload-some-files_one': '파일을 업로드할 수 없습니다',
  'inputs.files.common.placeholder.cannot-upload-some-files_other':
    '{{count}}개의 파일을 업로드할 수 없습니다',
  /** Drag or paste type here */
  'inputs.files.common.placeholder.drag-or-paste-to-upload_file':
    '여기에 파일을 드래그하거나 붙여넣기',
  /** Drag or paste image here */
  'inputs.files.common.placeholder.drag-or-paste-to-upload_image':
    '여기에 이미지를 드래그하거나 붙여넣기',
  /** Drop to upload file */
  'inputs.files.common.placeholder.drop-to-upload_file': '파일 업로드를 위해 놓기',
  /** Drop to upload image */
  'inputs.files.common.placeholder.drop-to-upload_image': '이미지 업로드를 위해 놓기',
  /** Read only */
  'inputs.files.common.placeholder.read-only': '읽기 전용',
  /** Select asset source destination for files to upload */
  'inputs.files.common.placeholder.select-asset-source-upload-destination': '파일을 업로드할 위치:',
  /** Can't upload files here */
  'inputs.files.common.placeholder.upload-not-supported': '여기에 파일을 업로드할 수 없습니다',
  /** Clear upload */
  'inputs.files.common.stale-upload-warning.clear': '업로드 지우기',
  /** An upload has made no progress for at least `{{staleThresholdMinutes}}` minutes and likely got interrupted. You can safely clear the incomplete upload and try uploading again. */
  'inputs.files.common.stale-upload-warning.description':
    '업로드가 적어도 {{staleThresholdMinutes}}분 동안 진행되지 않고 중단되었을 가능성이 있습니다. 미완료된 업로드를 안전하게 지우고 다시 업로드를 시도할 수 있습니다.',
  /** Incomplete upload */
  'inputs.files.common.stale-upload-warning.title': '미완료된 업로드',
  /** Select file */
  'inputs.files.select-dialog.title': '"{{targetTitle}}"의 파일 선택',
  /** Tooltip text for action to crop image */
  'inputs.image.actions-menu.crop-image-tooltip': '이미지 자르기',
  /** Accessibility label for button to open image edit dialog */
  'inputs.image.actions-menu.edit-details.aria-label': '이미지 편집 대화 상자 열기',
  /** Accessibility label for button to open image options menu */
  'inputs.image.actions-menu.options.aria-label': '이미지 옵션 메뉴 열기',
  /** Cannot upload this file here */
  'inputs.image.drag-overlay.cannot-upload-here': '여기에 이 파일을 업로드할 수 없습니다',
  /** Drop image to upload */
  'inputs.image.drag-overlay.drop-to-upload-image': '업로드할 이미지를 드롭하세요',
  /** This field is read only */
  'inputs.image.drag-overlay.this-field-is-read-only': '이 필드는 읽기 전용입니다',
  /** Image could not be loaded due to possible access restrictions */
  'inputs.image.error.possible-access-restriction':
    '이미지를 불러올 수 없습니다. 접근 제한 때문일 수 있습니다.',
  /** Unknown member kind: `{{kind}}` */
  'inputs.image.error.unknown-member-kind': '알 수 없는 멤버 종류: {{kind}}',
  /** Edit hotspot and crop */
  'inputs.image.hotspot-dialog.title': '핫스팟 및 크롭 편집',
  /** The value of this field is not a valid image. Resetting this field will let you choose a new image. */
  'inputs.image.invalid-image-warning.description':
    '이 필드의 값은 유효한 이미지가 아닙니다. 이 필드를 재설정하면 새 이미지를 선택할 수 있습니다.',
  /** Reset value */
  'inputs.image.invalid-image-warning.reset-button.text': '값 재설정',
  /** Invalid image value */
  'inputs.image.invalid-image-warning.title': '잘못된 이미지 값',
  /** Preview of uploaded image */
  'inputs.image.preview-uploaded-image': '업로드된 이미지 미리보기',
  /** Select image */
  'inputs.image.select-dialog.title': '"{{targetTitle}}"의 이미지 선택',
  /** The upload could not be completed at this time. */
  'inputs.image.upload-error.description': '현재 업로드를 완료할 수 없습니다.',
  /** Upload failed */
  'inputs.image.upload-error.title': '업로드 실패',
  /** Adjust the rectangle to crop image. Adjust the circle to specify the area that should always be visible. */
  'inputs.imagetool.description':
    '이미지를 크롭하기 위해 사각형을 조정하세요. 항상 보여야 할 영역을 지정하기 위해 원을 조정하세요.',
  /** Error: `{{errorMessage}}` */
  'inputs.imagetool.load-error': '오류: {{errorMessage}}',
  /** Hotspot & Crop */
  'inputs.imagetool.title': '핫스팟 & 크롭',
  /** Warnings displayed to developers when using the crop/hotspot tool on vector images, notifying them that crops/hotspot are not respected when serving the image in vector format. For the crop/hotspot to apply, images must be served in a raster format such as JPG or PNG, by appending eg `fm=jpg` to the image url, or calling `format('jpg')` if using `@sanity/image-url` */
  'inputs.imagetool.vector-warning.developer-info':
    "자산 파이프라인은 벡터 형식에 대한 핫스팟과 크롭을 지원하지 않습니다. 핫스팟 & 크롭을 활성화하려면, 이 이미지를 지원되는 래스터 형식 중 하나로 출력하세요. 예를 들어: <code>fm=jpg</code>를 <ImageUrlDocumentationLink>이미지 URL</ImageUrlDocumentationLink>에 추가하거나 <ImageUrlPackageDocumentationLink>@sanity/image-url</ImageUrlPackageDocumentationLink>을 사용하여 <code>.format('png')</code>를 호출하세요.",
  /** See developer info */
  'inputs.imagetool.vector-warning.expand-developer-info': '개발자 정보 보기',
  /** Gotcha: Serving vector images with hotspot and crop from the Sanity Image API */
  'inputs.imagetool.vector-warning.title':
    '경고: 이 이미지에 핫스팟과 크롭이 적용되지 않을 수 있습니다.',
  /** Convert to `{{targetType}}` */
  'inputs.invalid-value.convert-button.text': '<code>{{targetType}}</code>(으)로 변환',
  /** The current value (<code>`{{actualType}}`</code>) */
  'inputs.invalid-value.current-type': '현재 값 (<code>{{actualType}}</code>)',
  /** The property value is stored as a value type that does not match the expected type. */
  'inputs.invalid-value.description':
    '속성 값이 예상된 유형과 일치하지 않는 값 유형으로 저장됩니다.',
  /** The value of this property must be of type <code>`{{validType}}`</code> according to the schema. */
  'inputs.invalid-value.details.description':
    '이 속성의 값은 스키마에 따라 <code>{{validType}}</code> 유형이어야 합니다.',
  /** Only the following types are valid here according to schema: */
  'inputs.invalid-value.details.multi-type-description':
    '스키마에 따라 여기서 유효한 유형은 다음과 같습니다:',
  /** Mismatching value types typically occur when the schema has recently been changed. */
  'inputs.invalid-value.details.possible-reason':
    '스키마가 최근에 변경되었을 때 일반적으로 값 유형이 일치하지 않습니다.',
  /** Developer info */
  'inputs.invalid-value.details.title': '개발자 정보',
  /** -- Invalid Value Input -- */
  /** Reset value */
  'inputs.invalid-value.reset-button.text': '값 재설정',
  /** Invalid property value */
  'inputs.invalid-value.title': '잘못된 속성 값',
  /** Title for the "All fields" field group */
  'inputs.object.field-group-tabs.all-fields-title': '모든 필드',
  /** Aria label for the "Field groups" select control on smaller screens */
  'inputs.object.field-group-tabs.aria-label': '필드 그룹',
  /** Text shown in field group select for a group with error validation */
  'inputs.object.field-group-tabs.validation-error': '오류',
  /** Text shown in field group select for a group with info validation */
  'inputs.object.field-group-tabs.validation-info': '정보',
  /** Text shown in field group select for a group with warning validation */
  'inputs.object.field-group-tabs.validation-warning': '경고',
  /** Read-only field description */
  'inputs.object.unknown-fields.read-only.description':
    '이 필드는 문서의 스키마에 따라 <strong>읽기 전용</strong>이며 해제할 수 없습니다. 스튜디오에서 이를 해제할 수 있게 하려면 스키마의 포함 유형에서 <code>readOnly</code> 필드를 제거하세요.',
  /** Fallback description shown when the unknown reference preview cannot be loaded */
  'inputs.object.unknown-fields.reference.preview.unavailable':
    '"{{documentId}}"에 대한 미리보기를 불러올 수 없습니다.',
  /** Remove field */
  'inputs.object.unknown-fields.remove-field-button.text': '필드 제거',
  /** Encountered `{{count}}` fields that are not defined in the schema. */
  'inputs.object.unknown-fields.warning.description_one':
    '스키마에 정의되지 않은 필드를 발견했습니다.',
  'inputs.object.unknown-fields.warning.description_other':
    '스키마에 정의되지 않은 {{count}}개의 필드를 발견했습니다.',
  /** Detailed description of unknown field warning */
  'inputs.object.unknown-fields.warning.details.description_one':
    '이 필드는 스키마에 정의되어 있지 않아, 필드 정의가 제거되었거나 누군가가 자신의 로컬 프로젝트에 추가하고 아직 변경 사항을 배포하지 않았을 수 있습니다.',
  'inputs.object.unknown-fields.warning.details.description_other':
    '이 필드들은 문서의 스키마에 정의되어 있지 않아, 필드 정의가 제거되었거나 누군가가 자신의 로컬 프로젝트에 추가하고 아직 변경 사항을 배포하지 않았을 수 있습니다.',
  /** Developer info */
  'inputs.object.unknown-fields.warning.details.title': '개발자 정보',
  /** Unknown field found */
  'inputs.object.unknown-fields.warning.title_one': '알 수 없는 필드 발견',
  'inputs.object.unknown-fields.warning.title_other': '알 수 없는 필드들 발견',
  /** Collapse the editor to save screen space  */
  'inputs.portable-text.action.collapse-editor': '에디터 접기',
  /** Aria label for action to edit an existing annotation */
  'inputs.portable-text.action.edit-annotation-aria-label': '주석 편집',
  /** Expand the editor to give more editing space */
  'inputs.portable-text.action.expand-editor': '에디터 확장하기',
  /** Label label for action to insert a block of a given type (`{{typeName}}`) */
  'inputs.portable-text.action.insert-block': '{{typeName}} 삽입하기',
  /** Accessibility label for action to insert a block of a given type (`{{typeName}}`) */
  'inputs.portable-text.action.insert-block-aria-label': '{{typeName}} 삽입하기 (블록)',
  /** Label for action to insert an inline object of a given type (`{{typeName}}`) */
  'inputs.portable-text.action.insert-inline-object': '{{typeName}} 삽입하기',
  /** Accessibility label for action to insert an inline object of a given type (`{{typeName}}`) */
  'inputs.portable-text.action.insert-inline-object-aria-label': '{{typeName}} 삽입하기 (인라인)',
  /** Aria label for action to remove an annotation */
  'inputs.portable-text.action.remove-annotation-aria-label': '주석 제거',
  /** Label for activate on focus with context of click and not focused */
  'inputs.portable-text.activate-on-focus-message_click': '활성화하려면 클릭하세요',
  /** Label for activate on focus with context of click and focused */
  'inputs.portable-text.activate-on-focus-message_click-focused':
    '활성화하려면 클릭하거나 스페이스를 누르세요',
  /** Label for activate on focus with context of tap and not focused */
  'inputs.portable-text.activate-on-focus-message_tap': '활성화하려면 탭하세요',
  /** Aria label for the annotation object */
  'inputs.portable-text.annotation-aria-label': '주석 객체',
  /** Title for dialog that allows editing an annotation */
  'inputs.portable-text.annotation-editor.title': '{{schemaType}} 편집하기',
  /** Title of the default "link" annotation */
  'inputs.portable-text.annotation.link': '링크',
  /** Aria label for the block object */
  'inputs.portable-text.block.aria-label': '블록 객체',
  /** Label for action to edit a block item, in the case where it is editable */
  'inputs.portable-text.block.edit': '편집하기',
  /** Accessibility label for the button that opens the actions menu on blocks */
  'inputs.portable-text.block.open-menu-aria-label': '메뉴 열기',
  /** Label for action to open a reference, in the case of block-level reference types */
  'inputs.portable-text.block.open-reference': '참조 열기',
  /** Label for action to remove a block item */
  'inputs.portable-text.block.remove': '제거하기',
  /** Label for action to view a block item, in the case where it is read-only and thus cannot be edited */
  'inputs.portable-text.block.view': '보기',
  /** Title of the "code" decorator */
  'inputs.portable-text.decorator.code': '코드',
  /** Title of the "em" (emphasis) decorator */
  'inputs.portable-text.decorator.emphasis': '기울임꼴',
  /** Title of the "strike-through" decorator */
  'inputs.portable-text.decorator.strike-through': '취소선',
  /** Title of the "strong" decorator */
  'inputs.portable-text.decorator.strong': '굵게',
  /** Title of the "underline" decorator */
  'inputs.portable-text.decorator.underline': '밑줄',
  /** Placeholder text for when the editor is empty */
  'inputs.portable-text.empty-placeholder': '비어 있음',
  /** Aria label for the block object */
  'inputs.portable-text.inline-block.aria-label': '인라인 객체',
  /** Label for action to edit an inline object item */
  'inputs.portable-text.inline-object.edit': '객체 편집하기',
  /** Aria label for icon for action to edit an inline object item */
  'inputs.portable-text.inline-object.edit-aria-label': '객체 편집',
  /** Label for action to remove an inline object item */
  'inputs.portable-text.inline-object.remove': '객체 제거하기',
  /** Aria label for icon for action to remove an inline object item */
  'inputs.portable-text.inline-object.remove-aria-label': '객체 제거',
  /** Disclaimer text shown on invalid Portable Text value, when an action is available to unblock the user, but it is not guaranteed to be safe */
  'inputs.portable-text.invalid-value.action-disclaimer':
    '참고: 위의 작업을 수행하는 것이 일반적으로 안전하지만, 확신이 서지 않는 경우 스튜디오를 구성하는 담당자에게 문의하세요.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` has a child with key `{{childKey}}` of type `{{childType}}` which is not allowed by the schema definition */
  'inputs.portable-text.invalid-value.disallowed-child-type.action': '해당 객체 제거하기',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` has a child with key `{{childKey}}` of type `{{childType}}` which is not allowed by the schema definition */
  'inputs.portable-text.invalid-value.disallowed-child-type.description':
    '키 <code>{{key}}</code>를 가진 블록의 키 {{childKey}}를 가진 자식이 <code>{{childType}}</code> 타입인데, 이는 스키마에서 허용되지 않습니다.',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` has a type (`{{typeName}}`) that is not an allowed block type for this field */
  'inputs.portable-text.invalid-value.disallowed-type.action': '블록 제거',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` has a type (`{{typeName}}`) that is not an allowed block type for this field */
  'inputs.portable-text.invalid-value.disallowed-type.description':
    '키 <code>{{key}}</code>를 가진 블록이 <code>{{typeName}}</code> 유형이며, 이는 스키마에서 허용되지 않습니다.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` contains no children */
  'inputs.portable-text.invalid-value.empty-children.action': '빈 텍스트 범위 삽입하기',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` contains no children */
  'inputs.portable-text.invalid-value.empty-children.description':
    '키 <code>{{key}}</code>를 가진 텍스트 블록에 텍스트 범위가 없습니다.',
  /** Label for the button to ignore invalid values in the Portable Text editor */
  'inputs.portable-text.invalid-value.ignore-button.text': '무시하기',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` has a `_type` property that is set to `block`, but the block type defined in schema has a different name (`{{expectedTypeName}}`) */
  'inputs.portable-text.invalid-value.incorrect-block-type.action':
    '유형 <code>{{expectedTypeName}}</code> 사용',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` has a `_type` property that is set to `block`, but the block type defined in schema has a different name (`{{expectedTypeName}}`) */
  'inputs.portable-text.invalid-value.incorrect-block-type.description':
    '키 <code>{{key}}</code>를 가진 블록의 유형 이름이 잘못되었습니다. 스키마에 따르면 <code>{{expectedTypeName}}</code>이어야 합니다.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` has a span with key `{{childKey}}` that has a missing or invalid `text` property */
  'inputs.portable-text.invalid-value.invalid-span-text.action': '빈 텍스트 값 설정하기',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` has a span with key `{{childKey}}` that has a missing or invalid `text` property */
  'inputs.portable-text.invalid-value.invalid-span-text.description':
    '키 <code>{{key}}</code>를 가진 블록의 키 {{childKey}}를 가진 범위에 누락되었거나 잘못된 <code>text</code> 속성이 있습니다.',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` is missing a `_type` property, but seems to be a block of type `{{expectedTypeName}}` */
  'inputs.portable-text.invalid-value.missing-block-type.action':
    '유형 <code>{{expectedTypeName}}</code> 사용',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` is missing a `_type` property, but seems to be a block of type `{{expectedTypeName}}` */
  'inputs.portable-text.invalid-value.missing-block-type.description':
    '키 <code>{{key}}</code>를 가진 블록이 유형 이름이 누락되었습니다. 스키마에 따르면 <code>{{expectedTypeName}}</code>이어야 합니다.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` has a child at `{{index}}` which is missing `_key` property */
  'inputs.portable-text.invalid-value.missing-child-key.action': '임의의 키 할당하기',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` has a child at `{{index}}` which is missing `_key` property */
  'inputs.portable-text.invalid-value.missing-child-key.description':
    '키 <code>{{key}}</code>를 가진 블록의 인덱스 <code>{{index}}</code>에 있는 자식에 <code>_key</code> 속성이 누락되었습니다.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` has a child with key `{{childKey}}` which is missing a `_type` property */
  'inputs.portable-text.invalid-value.missing-child-type.action': '해당 객체 제거하기',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` has a child with key `{{childKey}}` which is missing a `_type` property */
  'inputs.portable-text.invalid-value.missing-child-type.description':
    '키 <code>{{key}}</code>를 가진 블록의 키 {{childKey}}를 가진 자식에 <code>_type</code> 속성이 누락되었습니다.',
  /** Action presented when the Portable Text field value is invalid, when child at `{{index}}` is missing the required `_key` property */
  'inputs.portable-text.invalid-value.missing-key.action': '임의의 키 할당',
  /** Text explaining that the Portable Text field value is invalid, when child at `{{index}}` is missing the required `_key` property */
  'inputs.portable-text.invalid-value.missing-key.description':
    '인덱스 <code>{{index}}</code>의 블록이 필수 <code>_key</code> 속성이 누락되었습니다.',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` has a missing or invalid `children` property */
  'inputs.portable-text.invalid-value.missing-or-invalid-children.action': '블록 제거하기',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` has a missing or invalid `children` property */
  'inputs.portable-text.invalid-value.missing-or-invalid-children.description':
    '키 <code>{{key}}</code>를 가진 텍스트 블록에 잘못되었거나 누락된 `children` 속성이 있습니다.',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` has a missing or invalid `markDefs` property */
  'inputs.portable-text.invalid-value.missing-or-invalid-markdefs.action': '속성 추가하기',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` has a missing or invalid `markDefs` property */
  'inputs.portable-text.invalid-value.missing-or-invalid-markdefs.description':
    '키 <code>{{key}}</code>를 가진 텍스트 블록에 잘못되었거나 누락된 `markDefs` 속성이 있습니다.',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` is missing a `_type` property  */
  'inputs.portable-text.invalid-value.missing-type.action': '블록 제거',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` is missing a `_type` property  */
  'inputs.portable-text.invalid-value.missing-type.description':
    '키 <code>{{key}}</code>를 가진 블록이 유형 이름이 누락되었습니다.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` contains a non-object child at index `{{index}}` */
  'inputs.portable-text.invalid-value.non-object-child.action': '해당 항목 제거하기',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` contains a non-object child at index `{{index}}` */
  'inputs.portable-text.invalid-value.non-object-child.description':
    '키 <code>{{key}}</code>를 가진 블록의 인덱스 <code>{{index}}</code>에 있는 자식이 객체가 아닙니다.',
  /** Action presented when the Portable Text field value is invalid, when the Portable Text field is not an array, or the array is empty */
  'inputs.portable-text.invalid-value.not-an-array.action': '값을 해제',
  /** Text explaining that the Portable Text field value is invalid, when the Portable Text field is not an array, or the array is empty */
  'inputs.portable-text.invalid-value.not-an-array.description':
    '값은 Portable Text 블록의 배열이거나 undefined이어야 합니다.',
  /** Action presented when the Portable Text field value is invalid, when child at `{{index}}` is not an object */
  'inputs.portable-text.invalid-value.not-an-object.action': '항목 제거',
  /** Text explaining that the Portable Text field value is invalid, when child at `{{index}}` is not an object */
  'inputs.portable-text.invalid-value.not-an-object.description':
    '<code>{{index}}</code> 위치의 항목이 객체가 아닙니다.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` contains marks (`{{orphanedMarks}}`) that are not supported by the current schema */
  'inputs.portable-text.invalid-value.orphaned-marks.action': '허용되지 않는 마크 제거하기',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` contains marks (`{{orphanedMarks}}`) that are not supported by the current schema */
  'inputs.portable-text.invalid-value.orphaned-marks.description':
    '키 <code>{{key}}</code>를 가진 텍스트 블록에 스키마에서 허용하지 않는 마크 <code>({{orphanedMarks, list}})</code>가 포함되어 있습니다.',
  /** Title for the alert indicating that the Portable Text field has an invalid value */
  'inputs.portable-text.invalid-value.title': '잘못된 Portable Text 값',
  /** Title of "bulleted" list type */
  'inputs.portable-text.list-type.bullet': '글머리 기호 목록',
  /** Title of numbered list type */
  'inputs.portable-text.list-type.number': '번호가 매겨진 목록',
  /** Title of the "h1" block style */
  'inputs.portable-text.style.h1': '제목 1',
  /** Title of the "h2" block style */
  'inputs.portable-text.style.h2': '제목 2',
  /** Title of the "h3" block style */
  'inputs.portable-text.style.h3': '제목 3',
  /** Title of the "h4" block style */
  'inputs.portable-text.style.h4': '제목 4',
  /** Title of the "h5" block style */
  'inputs.portable-text.style.h5': '제목 5',
  /** Title of the "h6" block style */
  'inputs.portable-text.style.h6': '제목 6',
  /** Title shown when multiple blocks of varying styles is selected */
  'inputs.portable-text.style.multiple': '다중',
  /** Title of fallback when no style is given for a block */
  'inputs.portable-text.style.none': '스타일 없음',
  /** Title of the "normal" block style */
  'inputs.portable-text.style.normal': '보통',
  /** Title of the "quote" block style */
  'inputs.portable-text.style.quote': '인용구',
  /** Label for the table lane that appends a column */
  'inputs.portable-text.table.add-column': '끝에 열 추가',
  /** Label for the table lane that appends a row */
  'inputs.portable-text.table.add-row': '끝에 행 추가',
  /** Aria label for a table column's drag/select handle */
  'inputs.portable-text.table.column-handle': '열 핸들',
  /** Label for the trash chip that deletes the selected column */
  'inputs.portable-text.table.delete-column': '열 삭제',
  /** Label for the trash chip that deletes the selected row */
  'inputs.portable-text.table.delete-row': '행 삭제',
  /** Label for the table menu item that deletes the table */
  'inputs.portable-text.table.delete-table': '표 삭제',
  /** Label for the table menu's header row toggle */
  'inputs.portable-text.table.header-row': '헤더 행',
  /** Aria label for the dots that insert a row or column at a boundary */
  'inputs.portable-text.table.insert-here': '여기에 삽입',
  /** Aria label for the table menu button */
  'inputs.portable-text.table.menu-aria-label': '표 옵션',
  /** Aria label for a table row's drag/select handle */
  'inputs.portable-text.table.row-handle': '행 핸들',
  /** Label for the table menu item that selects the whole table */
  'inputs.portable-text.table.select-table': '표 선택',
  /** Tooltip on text whose annotation type is not defined in the schema */
  'inputs.portable-text.unknown-value.annotation': '스키마에 정의되지 않은 주석입니다: {{name}}',
  /** Tooltip on a block whose list type is not defined in the schema */
  'inputs.portable-text.unknown-value.list-item':
    '스키마에 정의되지 않은 목록 유형입니다: {{name}}',
  /** Tooltip on text carrying a mark that is not defined in the schema */
  'inputs.portable-text.unknown-value.mark': '스키마에 정의되지 않은 마크입니다: {{name}}',
  /** Tooltip on a block whose style is not defined in the schema */
  'inputs.portable-text.unknown-value.style': '스키마에 정의되지 않은 스타일: {{name}}',
  /** Label for action to clear the current value of the reference field */
  'inputs.reference.action.clear': '지우기',
  /** Label for action to copy the current item (used within arrays) */
  'inputs.reference.action.copy': '복사',
  /** Label for action to create a new document from the reference input */
  'inputs.reference.action.create-new-document': '새로 만들기',
  /** Label for action to create a new document from the reference input, when there are multiple templates or document types to choose from */
  'inputs.reference.action.create-new-document-select': '새로 만들기…',
  /** Label for action to duplicate the current item to a new item (used within arrays) */
  'inputs.reference.action.duplicate': '복제하기',
  /** Label for action that opens the referenced document in a new tab */
  'inputs.reference.action.open-in-new-tab': '새 탭에서 열기',
  /** Label for action to remove the reference from an array */
  'inputs.reference.action.remove': '제거하기',
  /** Label for action to replace the current value of the field */
  'inputs.reference.action.replace': '교체하기',
  /** Label for action to cancel a previously initiated replace action  */
  'inputs.reference.action.replace-cancel': '교체 취소하기',
  /** The cross-dataset reference field currently has a reference, but the feature has been disabled since it was created. This explains what can/cannot be done in its current state. */
  'inputs.reference.cross-dataset.feature-disabled-actions':
    '이 필드의 기존 참조는 여전히 삭제할 수 있지만, 기능이 비활성화된 상태로 다른 문서로 변경할 수는 없습니다.',
  /** A cross-dataset reference field exists but the feature has been disabled. A <DocumentationLink> component is available. */
  'inputs.reference.cross-dataset.feature-disabled-description':
    '이 기능은 비활성화되었습니다. <DocumentationLink>문서</DocumentationLink>에서 활성화하는 방법을 읽어보세요.',
  /** Title for a warning telling the user that the current project does not have the "cross dataset references" feature */
  'inputs.reference.cross-dataset.feature-unavailable-title':
    '사용할 수 없는 기능: 크로스 데이터셋 참조',
  /** The cross-dataset reference points to a document with an invalid type  */
  'inputs.reference.cross-dataset.invalid-type':
    '참조된 문서가 유효하지 않은 타입입니다 ({{typeName}}) <JsonValue/>',
  /** The referenced document will open in a new tab (due to external studio) */
  'inputs.reference.document-opens-in-new-tab': '이 문서는 새 탭에서 열립니다',
  /** Error title for when the document is unavailable (for any possible reason) */
  'inputs.reference.error.document-unavailable-title': '문서를 사용할 수 없음',
  /** Error title for when the referenced document failed to be loaded */
  'inputs.reference.error.failed-to-load-document-title': '참조된 문서를 불러오는 데 실패했습니다',
  /** Error title for when the reference search returned a document that is not an allowed type for the field */
  'inputs.reference.error.invalid-search-result-type-title':
    '참조에 유효하지 않은 유형을 반환한 검색: "{{returnedType}}"',
  /** Error description for when the document referenced is not one of the types declared as allowed target types in schema */
  'inputs.reference.error.invalid-type-description':
    '참조된 문서 (<code>{{documentId}}</code>)는 유형 <code>{{actualType}}</code>입니다. 스키마에 따르면, 참조된 문서는 <AllowedTypes /> 유형만 가능합니다.',
  /** Error title for when the document referenced is not one of the types declared as allowed target types in schema */
  'inputs.reference.error.invalid-type-title': '유효하지 않은 유형의 문서',
  /** Error description for when the user does not have permissions to read the referenced document */
  'inputs.reference.error.missing-read-permissions-description':
    '참조된 문서에 접근할 수 없습니다. 권한이 충분하지 않습니다',
  /** Error title for when the user does not have permissions to read the referenced document */
  'inputs.reference.error.missing-read-permissions-title': '권한 부족',
  /** Error description for when the current reference value points to a document that does not exist (on weak references) */
  'inputs.reference.error.nonexistent-document-description':
    '참조된 문서가 존재하지 않습니다 (ID: <code>{{documentId}}</code>). 참조를 제거하거나 다른 문서로 교체할 수 있습니다.',
  /** Error title for when the current reference value points to a document that does not exist (on weak references) */
  'inputs.reference.error.nonexistent-document-title': '찾을 수 없음',
  /** Label for button that clears the reference when it points to a document that does not exist (on weak references) */
  'inputs.reference.error.nonexistent-document.clear-button-label': '지우기',
  /** Error title for when the search for a reference failed. Note that the message sent by the backend may not be localized. */
  'inputs.reference.error.search-failed-title': '참조 검색 실패',
  /** Label for when the GDR points to an invalid type  */
  'inputs.reference.global.invalid-type': '참조된 문서가 잘못된 유형입니다 ({{typeName}})',
  /** Alternative text for the image shown in cross-dataset reference input */
  'inputs.reference.image-preview-alt-text': '참조된 문서의 이미지 미리보기',
  /** Description for alert shown when a reference in a live-edit document is marked as being weak, the referenced document exists, AND the reference is supposed to be have been strengthened on publish */
  'inputs.reference.incomplete-reference.finalize-action-description':
    '<strong>{{referencedDocument}}</strong>가 발행되었고 이 참조는 이제 완성되어야 합니다.',
  /** Title for alert shown when a reference in a live-edit document is marked as being weak, the referenced document exists, AND the reference is supposed to be have been strengthened on publish */
  'inputs.reference.incomplete-reference.finalize-action-title': '참조 완성하기',
  /** Description for alert shown when a reference in a live-edit document points to a document that exists and has been published, but the reference is still marked as weak */
  'inputs.reference.incomplete-reference.strengthen-action-description':
    '<strong>{{referencedDocument}}</strong>가 발행되었고 이 참조는 이제 강한 참조로 변환되어야 합니다.',
  /** Title for alert shown when a reference in a live-edit document points to a document that exists and has been published, but the reference is still marked as weak */
  'inputs.reference.incomplete-reference.strengthen-action-title': '강한 참조로 변환하기',
  /** Label for button that triggers the action that strengthen a reference */
  'inputs.reference.incomplete-reference.strengthen-button-label': '강한 참조로 변환하기',
  /** Label for button that triggers a retry attempt for reference metadata  */
  'inputs.reference.metadata-error.retry-button-label': '재시도',
  /** Title for alert shown when reference metadata fails to be loaded */
  'inputs.reference.metadata-error.title': '참조 메타데이터를 불러올 수 없음',
  /** Message shown when no documents were found that matched the given search string */
  'inputs.reference.no-results-for-query':
    '<strong>“{{searchTerm}}”</strong>에 대한 결과가 없습니다',
  /** Text for tooltip showing when a document was edited, using relative time (eg "how long ago was it edited?") */
  'inputs.reference.preview.edited-at-time': '편집된 시간 <RelativeTime/>',
  /** Accessibility label for icon indicating that document does _not_ have any unpublished changes */
  'inputs.reference.preview.has-no-unpublished-changes-aria-label': '발행되지 않은 편집 없음',
  /** Accessibility label for icon indicating that document has unpublished changes */
  'inputs.reference.preview.has-unpublished-changes-aria-label': '편집됨',
  /** Accessibility label for icon indicating that document does _not_ have a published version */
  'inputs.reference.preview.is-not-published-aria-label': '게시되지 않음',
  /** Accessibility label for icon indicating that document has a published version */
  'inputs.reference.preview.is-published-aria-label': '게시됨',
  /** Text for tooltip indicating that a document has no unpublished edits */
  'inputs.reference.preview.no-unpublished-edits': '발행되지 않은 편집 없음',
  /** Text for tooltip indicating that a document has not yet been published */
  'inputs.reference.preview.not-published': '게시되지 않음',
  /** Text for tooltip showing when a document was published, using relative time (eg "how long ago was it published?") */
  'inputs.reference.preview.published-at-time': '<RelativeTime/>에 게시됨',
  /** The referenced document no longer exist and might have been deleted (for weak references) */
  'inputs.reference.referenced-document-does-not-exist':
    '참조된 문서가 더 이상 존재하지 않고 삭제되었을 수 있습니다 (문서 ID: <code>{{documentId}}</code>).',
  /** The referenced document could not be displayed to the user because of insufficient permissions */
  'inputs.reference.referenced-document-insufficient-permissions':
    '권한이 부족하여 참조된 문서에 접근할 수 없습니다',
  /** Label for when the reference input is resolving the initial value for an item */
  'inputs.reference.resolving-initial-value': '초기 값을 확인 중…',
  /** Placeholder shown in a reference input with no current value */
  'inputs.reference.search-placeholder': '검색하려면 입력하세요',
  /** Explanation of the consequences of leaving the reference as strong instead of weak */
  'inputs.reference.strength-mismatch.is-strong-consquences':
    '이 참조를 약한 참조로 변환하거나 이 참조를 제거하기 전까지는 참조된 문서를 삭제할 수 없습니다.',
  /** Description for alert shown when a reference is supposed to be weak, but the actual value is strong */
  'inputs.reference.strength-mismatch.is-strong-description':
    '이 참조는 <em>강함</em>이지만, 현재 스키마에 따르면 <em>약함</em>이어야 합니다.',
  /** Explanation of the consequences of leaving the reference as weak instead of strong */
  'inputs.reference.strength-mismatch.is-weak-consquences':
    '이것은 이 참조를 삭제하지 않고 참조된 문서를 삭제할 수 있게 하여, 이 필드가 존재하지 않는 문서를 참조하게 됩니다.',
  /** Description for alert shown when a reference is supposed to be strong, but the actual value is weak */
  'inputs.reference.strength-mismatch.is-weak-description':
    '이 참조는 <em>약함</em>이지만, 현재 스키마에 따르면 <em>강함</em>이어야 합니다.',
  /** Label for button that triggers the action that strengthens a reference on strength mismatch */
  'inputs.reference.strength-mismatch.strengthen-button-label': '강한 참조로 변환하기',
  /** Title for alert shown when a reference is supposed to be weak/strong, but the actual value is the opposite of what it is supposed to be */
  'inputs.reference.strength-mismatch.title': '참조 강도 불일치',
  /** Label for button that triggers the action that weakens a reference on strength mismatch */
  'inputs.reference.strength-mismatch.weaken-button-label': '약한 참조로 변환',
  /** Label for action to clear the current value of the select field */
  'inputs.select.action.clear': '지우기',
  /** Action message for generating the slug */
  'inputs.slug.action.generate': '생성하기',
  /** Loading message for when the input is actively generating a slug */
  'inputs.slug.action.generating': '생성 중…',
  /** Error message for when the source to generate a slug from is missing */
  'inputs.slug.error.missing-source':
    '소스가 누락되었습니다. 스키마에서 {{schemaType}} 유형의 소스를 확인하세요',
  /** Placeholder for an empty tag input */
  'inputs.tags.placeholder': '태그를 입력하고 ENTER를 누르세요…',
  /** Placeholder for an empty tag input on touch devices */
  'inputs.tags.placeholder_touch': '태그 입력…',
  /** Convert to `{{targetType}}` */
  'inputs.untyped-value.convert-button.text': '<code>{{targetType}}</code>(으)로 변환',
  /** Encountered an object value without a <code>_type</code> property. */
  'inputs.untyped-value.description': '<code>_type</code> 속성이 없는 객체 값이 발견되었습니다.',
  /** Either remove the <code>name</code> property of the object declaration, or set <code>_type</code> property on items. */
  'inputs.untyped-value.details.description':
    '객체 선언의 <code>name</code> 속성을 제거하거나 항목에 <code>_type</code> 속성을 설정하세요.',
  /** Current value (<code>object</code>): */
  'inputs.untyped-value.details.json-dump-prefix': '현재 값 (<code>object</code>):',
  /** The following types are valid here according to schema: */
  'inputs.untyped-value.details.multi-type-description':
    '스키마에 따르면 여기에 유효한 타입은 다음과 같습니다:',
  /** Developer info */
  'inputs.untyped-value.details.title': '개발자 정보',
  /** Property value missing <code>_type</code> */
  'inputs.untyped-value.title': '속성 값에 <code>_type</code>이 누락됨',
  /** Unset value */
  'inputs.untyped-value.unset-item-button.text': '값 해제',
  /** Select video */
  'inputs.video.select-dialog.title': '"{{targetTitle}}"의 동영상 선택',

  /** The fallback explanation if no context is provided */
  'insufficient-permissions-message.not-authorized-explanation':
    '이 기능에 접근할 권한이 없습니다.',
  /** The explanation when unable to create any document at all */
  'insufficient-permissions-message.not-authorized-explanation_create-any-document':
    '문서를 생성할 수 있는 권한이 없습니다.',
  /** The explanation when unable to create a particular document */
  'insufficient-permissions-message.not-authorized-explanation_create-document':
    '이 문서를 생성할 수 있는 권한이 없습니다.',
  /** The explanation when unable to create a particular type of document */
  'insufficient-permissions-message.not-authorized-explanation_create-document-type':
    '이 종류의 문서를 생성할 수 있는 권한이 없습니다.',
  /** The explanation when unable to create a new reference in a document */
  'insufficient-permissions-message.not-authorized-explanation_create-new-reference':
    '새 참조를 생성할 권한이 없습니다.',
  /** The explanation when unable to delete a particular document */
  'insufficient-permissions-message.not-authorized-explanation_delete-document':
    '이 문서를 삭제할 수 있는 권한이 없습니다.',
  /** The explanation when unable to delete a schedule on scheduled publishing */
  'insufficient-permissions-message.not-authorized-explanation_delete-schedules':
    '일정을 삭제할 권한이 없습니다.',
  /** The explanation when unable to discard changes in a particular document */
  'insufficient-permissions-message.not-authorized-explanation_discard-changes':
    '이 문서의 변경 사항을 폐기할 수 있는 권한이 없습니다.',
  /** The explanation when unable to duplicate a particular document */
  'insufficient-permissions-message.not-authorized-explanation_duplicate-document':
    '이 문서를 복제할 수 있는 권한이 없습니다.',
  /** The explanation when unable to edit a schedule on scheduled publishing */
  'insufficient-permissions-message.not-authorized-explanation_edit-schedules':
    '일정을 편집할 권한이 없습니다.',
  /** The explanation when unable to execute a schedule on scheduled publishing */
  'insufficient-permissions-message.not-authorized-explanation_execute-schedules':
    '일정을 실행할 권한이 없습니다.',
  /** The explanation when unable to publish a particular document */
  'insufficient-permissions-message.not-authorized-explanation_publish-document':
    '이 문서를 게시할 수 있는 권한이 없습니다.',
  /** The explanation when unable to unpublish a particular document */
  'insufficient-permissions-message.not-authorized-explanation_unpublish-document':
    '이 문서를 게시 취소할 수 있는 권한이 없습니다.',
  /** Appears after the not-authorized message. Lists the current roles. */
  'insufficient-permissions-message.roles': '당신의 역할: <Roles/>',
  /** The title for the insufficient permissions message component */
  'insufficient-permissions-message.title': '권한 부족',

  /** Body of the logged-out banner shown above the login form for an unknown reason */
  'login.logged-out.generic': '세션이 더 이상 유효하지 않습니다. 다시 로그인해 주세요.',
  /** Body of the logged-out banner shown above the login form when the session expired */
  'login.logged-out.session-expired': '세션이 만료되었습니다. 다시 로그인해 주세요.',
  /** Title of the banner shown above the login form after the studio logs the user out */
  'login.logged-out.title': '로그아웃되었습니다',
  /** Shown above the authorization server's reason when it refused the sign-in */
  'login.oauth.authorization-failed': '로그인할 수 없습니다',
  /** Reference below the reason the sign-in was refused, with the OAuth error code the authorization server returned (eg `invalid_target`) */
  'login.oauth.error-code': '오류 코드: {{code}}',
  /** Shown in place of the authorization server's reason when it refused to sign in to the workspace's project (`invalid_target`) */
  'login.oauth.invalid-target-hint':
    '이 계정은 이 프로젝트에 접근할 수 없거나, 프로젝트에서 이 Studio를 통한 로그인을 허용하지 않습니다. 다른 계정으로 로그인하거나 프로젝트 관리자에게 문의하세요.',
  /** Button on the login screen of a Studio that signs in with OAuth */
  'login.oauth.sign-in': 'Sanity로 로그인',
  /** Shown above the reason when the Studio could not start signing in with OAuth */
  'login.oauth.sign-in-failed': '로그인을 시작할 수 없습니다',
  /** Heading on the login screen of a Studio that signs in with OAuth */
  'login.oauth.title': '계속하려면 로그인하세요',

  /** Unexpected error: `{{error}}` */
  'member-field-error.unexpected-error': '예상치 못한 오류: {{error}}',

  /** Message shown in the releases and variants menus when the filter matches nothing. `{{filter}}` is the query. */
  'navbar.filter.no-matches': '"{{filter}}"와(과) 일치하는 항목이 없습니다',
  /** Default option label when no variant is selected. */
  'navbar.variant.default': '기본값',
  /** Placeholder for the variant filter input in the dropdown. */
  'navbar.variant.filter-placeholder': '대상 찾기',
  /** New audience option label for the menu item dropdown in the variants selection menu. */
  'navbar.variant.menu.new-audience': '새 대상',
  /** View all option label for the menu item dropdown in the variants selection menu. */
  'navbar.variant.menu.view-all': '모두 보기',
  /** Tooltip for the link that opens an audience's page from the variants selection menu. */
  'navbar.variant.menu.view-variant': '대상 보기',
  /** Accessible label for the link that opens an audience's page from the variants selection menu. */
  'navbar.variant.menu.view-variant-aria-label': '대상 {{title}} 보기',

  /** Text shown in warning when browser is using HTTP1 to communicate with the Sanity API */
  'network-check.slow-protocol-warning.description':
    '브라우저가 Sanity와 통신하기 위해 구식 HTTP 프로토콜을 사용하고 있습니다. 이로 인해 성능이 크게 저하될 수 있습니다.',
  /** Text for link that takes the user to the Sanity documentation to learn more about the HTTP1 issue */
  'network-check.slow-protocol-warning.learn-more-button.text': '더 알아보기',
  /** Tooltip for the link that takes the user to the Sanity documentation about the HTTP1 issue */
  'network-check.slow-protocol-warning.learn-more-button.tooltip': '새 탭에서 Sanity 문서를 엽니다',
  /** Text for link that takes the user to the Sanity documentation to learn more about the HTTP1 issue */
  'network-check.slow-protocol-warning.snooze-button.text': '이 세션에 다시 표시하지 않기',
  /** Title text for the warning dialog when browser is using HTTP1 to communicate with the Sanity API */
  'network-check.slow-protocol-warning.title': '브레이크를 걸고 있습니다',

  /** Button label for "Create new document" button */
  'new-document.button': '새로 만들기',
  /**
   * Tooltip message displayed when hovering/activating the "Create new document" action,
   * when there are templates/types available for creation
   */
  'new-document.create-new-document-label': '새 문서…',
  /** Placeholder for the "filter" input within the new document menu */
  'new-document.filter-placeholder': '필터',
  /** Loading indicator text within the new document menu */
  'new-document.loading': '로딩 중…',
  /** Accessibility label for the list displaying options in the new document menu */
  'new-document.new-document-aria-label': '새 문서',
  /** Message for when there are no document type options in the new document menu */
  'new-document.no-document-types-found': '문서 유형을 찾을 수 없습니다',
  /**
   * Tooltip message displayed when hovering/activating the "Create new document" action,
   * when there are no templates/types to create from
   */
  'new-document.no-document-types-label': '문서 유형 없음',
  /** Message for when no results are found for a specific search query in the new document menu */
  'new-document.no-results': '<strong>{{searchQuery}}</strong>에 대한 결과가 없습니다',
  /** Aria label for the button that opens the "Create new document" popover/dialog */
  'new-document.open-dialog-aria-label': '새 문서 만들기',
  /** Title for "Create new document" dialog */
  'new-document.title': '새 문서 만들기',

  /** @deprecated Label for button that will make the browser reload when users' studio version is out-of-date */
  'package-version.new-package-available.reload-button': '새로 고침',
  /** @deprecated Title of the alert for studio users when packages in their studio are out-of-date */
  'package-version.new-package-available.title': 'Sanity Studio를 업데이트할 준비가 되었습니다!',

  /** Accessible name and tooltip for the button that clears the selected global perspective */
  'perspective.action.clear': '선택 지우기',

  /** Label for action to invite members to the current studio project */
  'presence.action.manage-members': '멤버 관리',
  /** Accessibility label for presence menu button */
  'presence.aria-label': '여기 있는 사람',
  /** Message description for when no one else is currently present */
  'presence.no-one-else-description':
    '프로젝트에 사람들을 초대하여 그들의 온라인 상태를 확인하세요.',
  /** Message title for when no one else is currently present */
  'presence.no-one-else-title': '다른 사람이 없습니다',
  /** Message for when a user is not in a document (displayed in the global presence menu) */
  'presence.not-in-a-document': '문서에 있지 않음',
  /** Tooltip content text for presence menu button */
  'presence.tooltip-content': '누가 여기에 있나요',
  /** Tooltip text for document previews when one user is editing the document in a release */
  'presence.tooltip.one':
    '{{displayName}}님이 지금 "{{releaseTitle}}" 릴리스에서 이 문서를 편집하고 있습니다',
  /** Tooltip text for document previews when one user is editing a published or draft document */
  'presence.tooltip.one-without-release': '{{displayName}}님이 지금 이 문서를 편집하고 있습니다',
  /** Tooltip text for document previews when multiple users are editing the document */
  'presence.tooltip.other': undefined, // '{{count}} people are editing this document right now'
  /** Release title used in the document preview presence tooltip when the release has no title */
  'presence.tooltip.untitled-release': '제목 없음',

  /** Fallback title shown when a preview does not provide a title */
  'preview.default.title-fallback': '제목 없음',
  /** Fallback preview value for types that have "no value" (eg null, undefined) */
  'preview.fallback.no-value': '(값 없음)',
  /** Alternative text for image being shown while image is being uploaded, in previews */
  'preview.image.file-is-being-uploaded.alt-text': '현재 업로드 중인 이미지',

  /** Compact relative time in the past, in days, eg "3 days ago" (plural) */
  'relative-time.compact.days-ago_other': '{{count}}일 전',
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
  'relative-time.just-now': '방금',

  /** Action message to add document to new release */
  'release.action.add-to-new-release': '릴리스에 추가',
  /** Action message to add document to release */
  'release.action.add-to-release': '{{title}}에 추가',
  /** Tooltip message for document that is already added to release */
  'release.action.already-exists-in-release': '문서가 이미 릴리스에 존재합니다',
  /** Action message for when document is already in release  */
  'release.action.already-in-release': '이미 릴리스 {{title}}에 포함됨',
  /** Action message for when you click to view all versions you can copy the current document to */
  'release.action.copy-to': '버전 복사 위치',
  /** Action message for creating new releases */
  'release.action.create-new': '새 릴리스',
  /** Description for toast when version creation failed */
  'release.action.create-version.failure': '버전을 생성하지 못했습니다',
  /** Action message for deleting a scheduled publish */
  'release.action.delete-schedule': '일정 삭제',
  /** Action message for when document is already in release  */
  'release.action.discard-version': '버전 버리기',
  /** Description for toast when version discarding failed */
  'release.action.discard-version.failure': '버전 버리기에 실패했습니다',
  /** Tooltip/label for the action that opens the release edit dialog on the detail page */
  'release.action.edit-details': '세부 정보 편집',
  /** Action message for editing the schedule of a scheduled publish */
  'release.action.edit-schedule': '일정 편집',
  /** Action message for when a new release is created off an existing version, draft or published document */
  'release.action.new-release': '새 릴리스',
  /** Explanation provided when releases can't be created because the workspace release limit has been reached */
  'release.action.new-release.limit-reached': undefined, // 'This workspace is limited to {{count}} release'
  'release.action.new-release.limit-reached_other':
    '이 워크스페이스는 릴리스 {{count}}개로 제한됩니다',
  /** Action message for pausing a scheduled draft so it can be edited */
  'release.action.pause-to-edit': '일시 중지 후 편집',
  /** Tooltip message for not having permissions for creating new releases */
  'release.action.permission.error': '이 작업을 수행할 권한이 없습니다',
  /** Action message for running a scheduled draft immediately */
  'release.action.publish-now': '지금 게시',
  /** Error message description for when a version is reverted from being unpublished */
  'release.action.revert-unpublish-version.failure.description':
    '다시 시도하거나 연결을 확인해 주세요. 문서는 릴리스 시 여전히 게시 취소됩니다.',
  /** Error message title for when a version is reverted from being unpublished */
  'release.action.revert-unpublish-version.failure.title':
    '릴리스 시 게시 취소 설정을 되돌리지 못했습니다.',
  /** Action message description for when a version is reverted from being unpublished */
  'release.action.revert-unpublish-version.success.description':
    '이제 이 버전을 편집할 수 있습니다.',
  /** Action message title for when a version is reverted from being unpublished */
  'release.action.revert-unpublish-version.success.title':
    '릴리스 시 게시 취소 설정을 성공적으로 되돌렸습니다.',
  /** Action message for scheduling a paused draft */
  'release.action.schedule-publish': '게시 예약',
  /** Error message for when a version is set to be unpublished */
  'release.action.unpublish-version.failure':
    '릴리스에서 버전을 게시 취소하도록 설정하지 못했습니다',
  /** Action message for when a version is set to be unpublished successfully */
  'release.action.unpublish-version.success':
    '<strong>{{title}}</strong>을(를) 릴리스 시 게시 취소되도록 설정했습니다',
  /** Action message for when the view release is pressed */
  'release.action.view-release': '릴리스 보기',
  /** Action message for when the view scheduled drafts is pressed */
  'release.action.view-scheduled-drafts': '예약된 초안 보기',
  /** Label for banner when release is scheduled */
  'release.banner.scheduled-for-publishing-on': '{{date}}에 게시 예정',
  /** Label for button to show other variants in the document perspective list */
  'release.chip.button.other-variants_other': '+{{count}}개의 변형',
  /** Label for button to show other versions in the document perspective list */
  'release.chip.button.other-versions_other': '+{{count}} 버전',
  /** Label for Draft chip in document header */
  'release.chip.draft': '초안',
  /** Label for Draft chip in global header */
  'release.chip.global.drafts': '초안',
  /** Label for Published chip in document header */
  'release.chip.published': '게시됨',
  /** Label for tooltip in chip when document is in an archived release */
  'release.chip.tooltip.archived': '이 릴리스는 보관되어 있으며 편집할 수 없습니다.',
  /** Label for tooltip in chip with the created date */
  'release.chip.tooltip.created-date': '생성된 날짜 {{date}}',
  /** Label for tooltip in draft chip when it's a live edit document */
  'release.chip.tooltip.draft-disabled.live-edit':
    '이 문서는 라이브 편집 모드에 있으며, 초안이 비활성화되었습니다',
  /** Label for tooltip in chip with the lasted edited date */
  'release.chip.tooltip.edited-date': '편집된 날짜 {{date}}',
  /** Label for tooltip in chip when document is intended for a future release that hasn't been scheduled */
  'release.chip.tooltip.intended-for-date': '{{date}} 예정',
  /** Label for tooltip in chip when there is no recent draft edits */
  'release.chip.tooltip.no-edits': '편집 없음',
  /** Label for tooltip in chip when document isn't published */
  'release.chip.tooltip.not-published': '게시되지 않음',
  'release.chip.tooltip.other-variants_other': '{{count}}개의 변형',
  'release.chip.tooltip.other-versions_other': '릴리스 외부의 추가 {{count}} 버전',
  /** Label for tooltip in chip with the published date */
  'release.chip.tooltip.published-date': '게시된 날짜 {{date}}',
  /** Label for tooltip in chip when document is in a release that has been scheduled */
  'release.chip.tooltip.scheduled-for-date': '{{date}}에 예정됨',
  /** Label for tooltip in scheduled chip without a known date */
  'release.chip.tooltip.unknown-date': '알 수 없는 날짜',
  /** Label for tooltip on deleted release */
  'release.deleted-tooltip': '이 릴리스는 삭제되었습니다',
  /** Title for copying version to a new release dialog */
  'release.dialog.copy-to-release.title': '새 릴리스에 버전 복사',
  /** Title for action create a release */
  'release.dialog.create.confirm': '릴리스 생성',
  /** Title for creating releases dialog */
  'release.dialog.create.title': '릴리스 생성',
  /** Body text when deleting scheduled draft and draft is already up to date */
  'release.dialog.delete-schedule-draft.body-already-current':
    '이 예약된 초안을 삭제하시겠습니까? 귀하의 초안은 이미 최신 상태입니다.',
  /** Body text when deleting scheduled draft and changes will be saved to draft */
  'release.dialog.delete-schedule-draft.body-will-save-to-draft':
    '이 예약된 초안을 삭제하시겠습니까? 변경 사항은 초안에 저장됩니다.',
  /** Body text when deleting scheduled draft with checkbox shown for user choice */
  'release.dialog.delete-schedule-draft.body-with-choice': '이 예약된 초안을 삭제하시겠습니까?',
  /** Confirm button text for deleting a scheduled draft */
  'release.dialog.delete-schedule-draft.confirm': '예, 일정 삭제',
  /** Checkbox label for copying scheduled draft to draft before deletion */
  'release.dialog.delete-schedule-draft.copy-checkbox':
    '예약된 변경 사항을 초안에 복사하여 보관합니다(권장)',
  /** Explanation text shown when scheduled draft has different changes than current draft */
  'release.dialog.delete-schedule-draft.different-changes-explanation':
    '귀하의 예약된 초안은 현재 초안과 다른 변경 사항이 있습니다.',
  /** Header for the dialog confirming deletion of a scheduled draft */
  'release.dialog.delete-schedule-draft.header': '예약된 초안 삭제',
  /** Explanation text shown when the current draft could not be read */
  'release.dialog.delete-schedule-draft.unresolved-draft-explanation':
    '현재 초안을 불러올 수 없습니다. 예약된 변경 사항을 복사하면 이를 덮어쓰게 됩니다.',
  /** Explanation text shown when the scheduled draft could not be read */
  'release.dialog.delete-schedule-draft.unresolved-scheduled-draft-explanation':
    '예약된 초안을 불러올 수 없습니다. 이를 복사하면 잘못된 내용으로 초안을 덮어쓸 수 있습니다.',
  /** Body text for change schedule dialog */
  'release.dialog.edit-schedule.body': '예약된 게시를 위한 새로운 날짜와 시간을 선택하세요.',
  /** Confirm button text for change schedule dialog */
  'release.dialog.edit-schedule.confirm': '일정 업데이트',
  /** Header for change schedule dialog */
  'release.dialog.edit-schedule.header': '일정 변경',
  /** Label for the save action in the edit release dialog */
  'release.dialog.edit.confirm': '저장',
  /** Field label for the release description in the edit release dialog */
  'release.dialog.edit.description-label': '설명',
  /** Title for the edit release dialog */
  'release.dialog.edit.title': '릴리스 편집',
  /** Field label for the release title in the edit release dialog */
  'release.dialog.edit.title-label': '제목',
  /** Body text for the dialog confirming running a scheduled draft immediately */
  'release.dialog.publish-scheduled-draft.body': '예약된 초안을 즉시 게시하시겠습니까?',
  /** Confirm button text for running a scheduled draft immediately */
  'release.dialog.publish-scheduled-draft.confirm': '네, 지금 실행',
  /** Header for the dialog confirming running a scheduled draft immediately */
  'release.dialog.publish-scheduled-draft.header': '초안 지금 게시',
  /** Label for description in tooltip to explain release types */
  'release.dialog.tooltip.description':
    '이 설정은 계획, 미리보기, 문서 충돌 여부 안내용입니다. 여기에서 시간을 설정해도 릴리스가 예약되지는 않습니다. 모든 문서가 준비되면 릴리스를 직접 실행하거나 예약해야 합니다.',
  /** Label for noting that a release time is not final */
  'release.dialog.tooltip.note': '나중에 언제든지 변경할 수 있습니다.',
  /** Title for tooltip to explain release time */
  'release.dialog.tooltip.title': '릴리스의 대략적인 시간',
  /** The placeholder text when the release doesn't have a description */
  'release.form.placeholder-describe-release': '릴리스를 설명하세요…',
  /** Tooltip for button to hide release visibility */
  'release.layer.hide': '릴리스 숨기기',
  /** Label for the release menu */
  'release.menu.label': '릴리스 메뉴',
  /** Menu item label for scheduled drafts */
  'release.menu.scheduled-drafts': '예약된 초안 보기',
  /** Menu item label for scheduled drafts, in the releases menu of a studio with the variants beta */
  'release.menu.scheduled-drafts-variants': '예약된 초안 보기',
  /** Tooltip for the release menu */
  'release.menu.tooltip': '작업',
  /** Menu item label for viewing content releases */
  'release.menu.view-releases': '콘텐츠 릴리스 보기',
  /** Menu item label for viewing content releases, in the releases menu of a studio with the variants beta */
  'release.menu.view-releases-variants': '콘텐츠 릴리스 보기',
  /** Label above a release's title in the navbar perspective chip's tooltip */
  'release.navbar.chip-label.release': '릴리스',
  /** Label above "Drafts" or "Published" in the navbar perspective chip's tooltip */
  'release.navbar.chip-label.version': '버전',
  /** Label for draft perspective in navbar */
  'release.navbar.drafts': '초안',
  /** Placeholder for the releases perspective filter. */
  'release.navbar.filter-placeholder': '버전 또는 릴리스 찾기',
  /** Placeholder for the perspective filter in a studio with content releases off, where the menu lists no releases. */
  'release.navbar.filter-placeholder-no-releases': '버전 검색…',
  /** Placeholder for the releases perspective filter in a studio with the variants beta. */
  'release.navbar.filter-placeholder-variants': '버전 및 릴리스 검색…',
  /** Accessible name for the chevron that opens the releases menu */
  'release.navbar.open-releases': '릴리스 열기',
  /** Label for published releases in navbar */
  'release.navbar.published': '게시됨',
  /** Tooltip for releases navigation in navbar */
  'release.navbar.tooltip': '예약 보기',
  /** Accessible label for the link that opens a release's page from the global perspective menu */
  'release.navbar.view-release-aria-label': '릴리스 {{title}} 보기',
  /** The placeholder text when the release doesn't have a title */
  'release.placeholder-untitled-release': '제목 없는 릴리스',
  /** Description for warning that the published schedule time is in the past */
  'release.schedule-dialog.publish-date-in-past-warning':
    '이 릴리스를 미래의 시간과 날짜로 예약하세요.',
  /** Label for date picker when scheduling a release */
  'release.schedule-dialog.select-publish-date-label': '게시 날짜',
  /** The toast description that will be shown when the user has a release perspective which is now archived */
  'release.toast.archived-release.description': '이 릴리스는 고정 해제되었습니다',
  /** The toast title that will be shown when the user has a release perspective which is now archived */
  'release.toast.archived-release.title': "'{{title}}' 릴리스가 보관되었습니다",
  /** The toast title that will be shown the creating a release fails */
  'release.toast.create-release-error.title': '릴리스 생성 실패',
  /** Error toast for deleting a scheduled draft */
  'release.toast.delete-schedule-draft.error':
    '예약된 초안 문서 <strong>{{title}}</strong> 삭제에 실패했습니다: {{error}}',
  /** Success toast for deleting a scheduled draft */
  'release.toast.delete-schedule-draft.success':
    '예약된 초안 문서 <strong>{{title}}</strong>이(가) 삭제되었습니다.',
  /** The toast title shown when saving edits to a release's details fails */
  'release.toast.edit-release-error.title': '릴리스 세부 정보 저장에 실패했습니다',
  /** The toast title that will be shown when the user has a release perspective which is now deleted
   * @deprecated – no longer needed
   * */
  'release.toast.not-found-release.title': "'{{title}}' 릴리스를 찾을 수 없습니다",
  /** Error toast for pausing a scheduled draft */
  'release.toast.pause-scheduled-draft.error':
    '예약된 초안 문서 <strong>{{title}}</strong>을(를) 일시 중지하는 데 실패했습니다: {{error}}',
  /** Error toast for running a scheduled publish immediately */
  'release.toast.publish-scheduled-draft.error':
    '예약된 초안 문서 <strong>{{title}}</strong> 게시에 실패했습니다: {{error}}',
  /** Success toast for running a scheduled publish immediately */
  'release.toast.publish-scheduled-draft.success':
    '예약된 초안 문서 <strong>{{title}}</strong>이(가) 게시되었습니다.',
  /** The toast description that will be shown when the user has a release perspective which is now published */
  'release.toast.published-release.description': '이 릴리스는 고정 해제되었습니다',
  /** The toast title that will be shown when the user has a release perspective which is now published */
  'release.toast.published-release.title': "'{{title}}' 릴리스가 게시되었습니다",
  /** The toast title shown when a link selects a release in a studio with content releases off. `{{name}}` is the release id from the link */
  'release.toast.releases-off-perspective.title':
    '이 Studio에서는 릴리스가 꺼져 있으므로 이 링크는 릴리스 없이 열립니다',
  /** Error toast for rescheduling a draft */
  'release.toast.reschedule-scheduled-draft.error':
    '예약된 초안 문서 <strong>{{title}}</strong>의 일정 변경에 실패했습니다: {{error}}',
  /** Success toast for rescheduling a draft */
  'release.toast.reschedule-scheduled-draft.success':
    '예약된 초안 문서 <strong>{{title}}</strong>의 일정이 변경되었습니다.',
  /** Error toast for scheduling a paused draft */
  'release.toast.schedule-publish.error': '초안 예약에 실패했습니다: {{error}}',
  /** Success toast for scheduling a paused draft */
  'release.toast.schedule-publish.success': '초안이 예약되었습니다',
  /** The toast title that will be shown when the user has a scheduled draft perspective which is now published */
  'release.toast.scheduled-draft-published.title': '예약된 초안이 발행되었습니다',
  /** Label for when a version of a document has already been added to the release */
  'release.tooltip.already-added': '이 문서의 버전이 이미 추가되었습니다',
  /** Label for when a release is scheduled / scheduling and a user can't add a document version to it */
  'release.tooltip.locked': '이 릴리스는 예약되었습니다. 문서를 추가하려면 예약을 취소하세요.',
  /** Label for the release type 'as soon as possible' */
  'release.type.asap': '가능한 한 빨리',
  /** Label for the release type 'at time', meaning it's a release with a scheduled date */
  'release.type.scheduled': '예약된 시간',
  /** Label for the release type 'undecided' */
  'release.type.undecided': '미정',
  /** Tooltip for the dropdown to show all versions of document */
  'release.version-list.tooltip': '모든 문서 버전 보기',

  /** Button text for contacting support in the releases misconfiguration dialog */
  'releases.upsell.misconfiguration.contact-support': '지원팀에 문의하기',
  /** Header for the releases misconfiguration dialog */
  'releases.upsell.misconfiguration.header': '콘텐츠 릴리스 구성 문제',
  /** Message shown in the releases misconfiguration dialog */
  'releases.upsell.misconfiguration.message':
    '귀하의 프로젝트에 콘텐츠 릴리스가 활성화되어 있지만, 릴리스 제한에 구성 문제가 있는 것으로 보입니다. 콘텐츠 릴리스가 올바르게 구성되도록 지원팀에 문의해 주세요.',

  /** Confirm button text for the schedule publish dialog */
  'schedule-publish-dialog.confirm': '예약',
  /** Description for the schedule publish dialog */
  'schedule-publish-dialog.description': '이 문서를 언제 게시할지 선택하세요.',
  /** Header for the schedule publish dialog */
  'schedule-publish-dialog.header': '게시를 위해 초안 예약',

  /** Title for a scheduled draft release */
  'scheduled-drafts.release.title': '예약된 게시',

  /** Label for the dataset of the workspace whose schema failed to compile */
  'schema-errors.location.dataset': '데이터셋',
  /** Label for the project ID of the workspace whose schema failed to compile */
  'schema-errors.location.project-id': '프로젝트 ID',
  /** Label for the source within the workspace whose schema failed to compile
   * @deprecated no longer in use
   */
  'schema-errors.location.source': '소스',
  /** Title for the section naming the workspace whose schema failed to compile */
  'schema-errors.location.title': '오류 위치',
  /** Label for the workspace whose schema failed to compile */
  'schema-errors.location.workspace': '워크스페이스',
  /** Title for the schema errors screen */
  'schema-errors.title': '스키마 오류',

  /** Accessibility label to open search action when the search would go fullscreen (eg on narrower screens) */
  'search.action-open-aria-label': '검색 열기',
  /** Action label for adding a search filter */
  'search.action.add-filter': '필터 추가하기',
  /** Action label for clearing search filters */
  'search.action.clear-filters': '필터 지우기',
  /** Label for action to clear recent searches */
  'search.action.clear-recent-searches': '최근 검색 기록 지우기',
  /** Accessibility label for action to clear all currently applied document type filters */
  'search.action.clear-type-filters-aria-label': '선택된 필터 지우기',
  /** Label for action to clear all currently applied document type filters */
  'search.action.clear-type-filters-label': '지우기',
  /** Accessibility label for when the search is full screen (on narrow screens) and you want to close the search */
  'search.action.close-search-aria-label': '검색 닫기',
  /** Accessibility label for filtering by document type */
  'search.action.filter-by-document-type-aria-label': '문서 유형별로 필터하기',
  /** Accessibility action label for removing an already applied search filter */
  'search.action.remove-filter-aria-label': '필터 제거하기',
  /**
   * Text displayed when either no document type(s) have been selected, or we need a fallback,
   * eg "Search for all types".
   */
  'search.action.search-all-types': '모든 문서 유형 검색',
  /**
   * Text displayed when we are able to determine one or more document types that will be used for
   * searching, and can fit within the space assigned by the design.
   */
  'search.action.search-specific-types': '{{types, list}} 검색',
  /**
   * Text displayed when we are able to determine one or more document types that will be used for
   * searching, but cannot list them all within the space assigned by the design, so we need an
   * additional "and X more" suffix. Allows using pluralization suffixes, eg `_one`, `_other` etc.
   */
  'search.action.search-specific-types-truncated': '{{types, list}} 와(과) {{count}}개 더 검색',
  /** Dialog title for action to select an asset of unknown type */
  'search.action.select-asset': '자산 선택',
  /** Dialog title for action to select a file asset */
  'search.action.select-asset_file': '파일 자산 선택',
  /** Dialog title for action to select an image asset */
  'search.action.select-asset_image': '이미지 자산 선택',
  /** Accessibility label for when the search is full screen (on narrow screens) and you want to hide filters */
  'search.action.toggle-filters-aria-label_hide': '필터 숨기기',
  /** Accessibility label for when the search is full screen (on narrow screens) and you want to show filters */
  'search.action.toggle-filters-aria-label_show': '필터 보이기',
  /** Label for when the search is full screen (on narrow screens) and you want to hide filters */
  'search.action.toggle-filters-label_hide': '필터 숨기기',
  /** Label for when the search is full screen (on narrow screens) and you want to show filters */
  'search.action.toggle-filters-label_show': '필터 보기',
  /** Tooltip text for the global search button */
  'search.button.tooltip': '검색',
  /**
   * A list of provided types (use `list` formatter preferably).
   */
  'search.document-type-list': '{{types, list}}',
  /**
   * In the context of a list of document types - no filtering selection has been done,
   * thus the default is "all types".
   */
  'search.document-type-list-all-types': '모든 유형',
  /**
   * A list of provided types that has been truncated - more types are included but not displayed,
   * thus we need to indicate that there are more. Allows using pluralization suffixes,
   * eg `_one`, `_other` etc.
   */
  'search.document-type-list-truncated': '{{types, list}} 와(과) {{count}}개 더',
  /** Accessibility label for list displaying the available document types */
  'search.document-types-aria-label': '문서 유형들',
  /** Label for when no document types matching the filter are found */
  'search.document-types-no-matches-found': '{{filter}}에 대한 일치하는 문서 유형이 없습니다',
  /** Description for error when a filter cannot be displayed, describes that you should check the schema */
  'search.error.display-filter-description':
    '스키마에 정의된 옵션이 유효하지 않을 수 있음을 나타냅니다.',
  /** Title for error when a filter cannot be displayed (mainly a developer-oriented error) */
  'search.error.display-filter-title': '이 필터를 표시하는 동안 오류가 발생했습니다.',
  /** Description for error when no valid asset source is found, describes that you should check the the current studio config */
  'search.error.no-valid-asset-source-check-config-description':
    '스튜디오 구성 파일에서 활성화되어 있는지 확인하세요.',
  /** Description for error when no valid asset source is found, describes that only the default asset is supported */
  'search.error.no-valid-asset-source-only-default-description':
    '현재 기본 자산 소스만 지원됩니다.',
  /** Title for error when no valid asset sources found */
  'search.error.no-valid-asset-source-title': '유효한 자산 소스를 찾을 수 없습니다.',
  /** Helpful description for when search returned an error that we are not able to describe in detail */
  'search.error.unspecified-error-help-description': '다시 시도하거나 연결을 확인해주세요',
  /** Title label for when search returned an error that we are not able to describe in detail */
  'search.error.unspecified-error-title': '검색 중에 문제가 발생했습니다',
  /**
   * Label for "All fields", a label that appears above the list of available fields when filtering.
   * If one or more document type has been chosen as filter, this label is replaced with a group of
   * fields per selected document type
   */
  'search.filter-all-fields-header': '모든 필드',
  /** Label for the action of changing from one file to a different file in asset search filter */
  'search.filter-asset-change_file': '파일 변경',
  /** Label for the action of changing from one image to a different image in asset search filter */
  'search.filter-asset-change_image': '이미지 변경',
  /** Label for the action of clearing the currently selected asset in an image/file filter */
  'search.filter-asset-clear': '지우기',
  /** Label for the action of selecting a file in asset search filter */
  'search.filter-asset-select_file': '파일 선택',
  /** Label for the action of selecting an image in asset search filter */
  'search.filter-asset-select_image': '이미지 선택',
  /** Label for boolean filter - false */
  'search.filter-boolean-false': '거짓',
  /** Label for boolean filter - true */
  'search.filter-boolean-true': '참',
  /** Accessibility label for list that lets you filter fields by title, when adding a new filter in search */
  'search.filter-by-title-aria-label': '제목별로 필터하기',
  /** Accessibility label for date filter input */
  'search.filter-date-aria-label': '날짜',
  /** Accessibility label for selecting end date on the date range search filter */
  'search.filter-date-range-end-date-aria-label': '종료 날짜',
  /** Accessibility label for selecting start date on the date range search filter */
  'search.filter-date-range-start-date-aria-label': '시작 날짜',
  /**
   * Label for "Days"/"Months"/"Years" when selecting it as unit in "X days ago" search filter.
   * Capitalized, as it would be listed in a dropdown.
   */
  'search.filter-date-unit_days': '일',
  'search.filter-date-unit_months': '월',
  'search.filter-date-unit_years': '년',
  /** Accessibility label for selecting the unit (day/month/year) when adding "X days ago" search filter */
  'search.filter-date-unit-aria-label': '단위 선택',
  /** Accessibility label for the input value (days/months/years) when adding "X days ago" search filter */
  'search.filter-date-value-aria-label': '단위 값',
  /** Label for "field description" shown in tooltip when navigating list of possible fields to filter */
  'search.filter-field-tooltip-description': '필드 설명',
  /** Label for "field name" shown in tooltip when navigating list of possible fields to filter */
  'search.filter-field-tooltip-name': '필드 이름',
  /** Label for "Used in document types", a list of the document types a field appears in. Shown in tooltip when navigating list of possible fields to filter */
  'search.filter-field-tooltip-used-in-document-types': '문서 유형에서 사용됨',
  /** Label for when no fields/filters are found for the given term */
  'search.filter-no-matches-found': '{{filter}}에 대한 일치하는 항목이 없습니다',
  /** Placeholder value for maximum numeric value filter */
  'search.filter-number-max-value-placeholder': '최대값',
  /** Placeholder value for minimum numeric value filter */
  'search.filter-number-min-value-placeholder': '최소값',
  /** Placeholder value for the number filter */
  'search.filter-number-value-placeholder': '값',
  /** Placeholder for the "Filter" input, when narrowing possible fields/filters */
  'search.filter-placeholder': '필터',
  /** Label for the action of clearing the currently selected document in a reference filter */
  'search.filter-reference-clear': '지우기',
  /**
   * Label for "shared fields", a label that appears above a list of fields that all filtered types
   * have in common, when adding a new filter. For instance, if "book" and "employee" both have a
   * "title" field, this field would be listed under "shared fields".
   * */
  'search.filter-shared-fields-header': '공유 필드',
  /** Placeholder value for the string filter */
  'search.filter-string-value-placeholder': '값',
  /** Label/placeholder prompting user to select one of the predefined, allowed values for a string field */
  'search.filter-string-value-select-predefined-value': '선택…',
  /** Accessibility label for the "Filters" list, that is shown when using "Add filter" in search (singular) */
  'search.filters-aria-label_one': '필터',
  /** Accessibility label for the "Filters" list, that is shown when using "Add filter" in search (plural) */
  'search.filters-aria-label_other': '필터들',
  /** Label for instructions on how to use the search - displayed when no recent searches are available */
  'search.instructions': '<ControlsIcon/>을 사용하여 검색을 세분화하세요',
  /** Helpful description for when no search results are found */
  'search.no-results-help-description': '다른 키워드를 시도하거나 필터를 조정해보세요',
  /** Title label for when no search results are found */
  'search.no-results-title': '검색 결과가 없습니다',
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
    '<Field/> <Operator>는</Operator> <Value>{{count}}개 항목</Value>',
  'search.operator.array-count-equal.description_other':
    '<Field/> <Operator>는</Operator> <Value>{{count}}개 항목들</Value>',
  'search.operator.array-count-equal.name': '수량이',
  'search.operator.array-count-gt.description_one':
    '<Field/> <Operator>는 ></Operator> <Value>{{count}}개 항목</Value>',
  'search.operator.array-count-gt.description_other':
    '<Field/> <Operator>는 ></Operator> <Value>{{count}}개 항목들</Value>',
  'search.operator.array-count-gt.name': '수량이 더 많음',
  'search.operator.array-count-gte.description_one':
    '<Field/> <Operator>는 ≥</Operator> <Value>{{count}}개 항목</Value>',
  'search.operator.array-count-gte.description_other':
    '<Field/> <Operator>는 ≥</Operator> <Value>{{count}}개 항목들</Value>',
  'search.operator.array-count-gte.name': '수량이 더 많거나 같음',
  'search.operator.array-count-lt.description_one':
    '<Field/> <Operator>는 <</Operator> <Value>{{count}}개 항목</Value>',
  'search.operator.array-count-lt.description_other':
    '<Field/> <Operator>는 <</Operator> <Value>{{count}}개 항목들</Value>',
  'search.operator.array-count-lt.name': '수량이 더 적음',
  'search.operator.array-count-lte.description_one':
    '<Field/> <Operator>는 ≤</Operator> <Value>{{count}}개 항목</Value>',
  'search.operator.array-count-lte.description_other':
    '<Field/> <Operator>는 ≤</Operator> <Value>{{count}}개 항목들</Value>',
  'search.operator.array-count-lte.name': '수량이 더 적거나 같음',
  'search.operator.array-count-not-equal.description_one':
    '<Field/> <Operator>는 가지고 있지 않음</Operator> <Value>{{count}}개 항목</Value>',
  'search.operator.array-count-not-equal.description_other':
    '<Field/> <Operator>는 가지고 있지 않음</Operator> <Value>{{count}}개 항목들</Value>',
  'search.operator.array-count-not-equal.name': '수량이 아님',
  /**
   * Array should have a count within the range of given filter values.
   * Gets passed `{{from}}` and `{{to}}` values.
   **/
  'search.operator.array-count-range.description':
    '<Field/> <Operator>는 사이에 있음</Operator> <Value>{{from}} → {{to}}개 항목들</Value>',
  'search.operator.array-count-range.name': '수량이 사이에 있음',
  'search.operator.array-list-includes.description':
    '<Field/> <Operator>포함함</Operator> <Value>{{value}}</Value>',
  'search.operator.array-list-includes.name': '포함함',
  'search.operator.array-list-not-includes.description':
    '<Field/> <Operator>포함하지 않음</Operator> <Value>{{value}}</Value>',
  'search.operator.array-list-not-includes.name': '포함하지 않음',
  'search.operator.array-reference-includes.description':
    '<Field/> <Operator>포함함</Operator> <Value>{{value}}</Value>',
  'search.operator.array-reference-includes.name': '포함함',
  'search.operator.array-reference-not-includes.description':
    '<Field/> <Operator>포함하지 않음</Operator> <Value>{{value}}</Value>',
  'search.operator.array-reference-not-includes.name': '포함하지 않음',
  'search.operator.asset-file-equal.description':
    '<Field/> <Operator>임</Operator> <Value>{{value}}</Value>',
  'search.operator.asset-file-equal.name': '임',
  'search.operator.asset-file-not-equal.description':
    '<Field/> <Operator>아님</Operator> <Value>{{value}}</Value>',
  'search.operator.asset-file-not-equal.name': '아님',
  'search.operator.asset-image-equal.description':
    '<Field/> <Operator>임</Operator> <Value>{{value}}</Value>',
  'search.operator.asset-image-equal.name': '임',
  'search.operator.asset-image-not-equal.description':
    '<Field/> <Operator>아님</Operator> <Value>{{value}}</Value>',
  'search.operator.asset-image-not-equal.name': '아님',
  /**
   * Boolean value should be the given filter value (true/false).
   * Context passed is `true` and `false`, allowing for more specific translations:
   * - `search.operator.boolean-equal.description_true`
   * - `search.operator.boolean-equal.description_false`
   */
  'search.operator.boolean-equal.description':
    '<Field/> <Operator>임</Operator> <Value>{{value}}</Value>',
  'search.operator.boolean-equal.name': '임',
  'search.operator.date-after.description':
    '<Field/> <Operator>는 이후임</Operator> <Value>{{value}}</Value>',
  'search.operator.date-after.name': '이후',
  'search.operator.date-before.description':
    '<Field/> <Operator>는 이전임</Operator> <Value>{{value}}</Value>',
  'search.operator.date-before.name': '이전',
  'search.operator.date-equal.description':
    '<Field/> <Operator>임</Operator> <Value>{{value}}</Value>',
  'search.operator.date-equal.name': '임',
  'search.operator.date-last.description':
    '<Field/> <Operator>는 마지막에 있음</Operator> <Value>{{value}}</Value>',
  'search.operator.date-last.name': '마지막',
  'search.operator.date-not-equal.description':
    '<Field/> <Operator>아님</Operator> <Value>{{value}}</Value>',
  'search.operator.date-not-equal.name': '아님',
  'search.operator.date-range.description': '<Field/> <Operator>사이에 있음</Operator> <Value/>',
  'search.operator.date-range.name': '사이에 있음',
  'search.operator.date-time-after.description':
    '<Field/> <Operator>는 이후임</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-after.name': '이후',
  'search.operator.date-time-before.description':
    '<Field/> <Operator>는 이전임</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-before.name': '이전',
  'search.operator.date-time-equal.description':
    '<Field/> <Operator>임</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-equal.name': '임',
  'search.operator.date-time-last.description':
    '<Field/> <Operator>는 마지막에 있음</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-last.name': '마지막',
  'search.operator.date-time-not-equal.description':
    '<Field/> <Operator>아님</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-not-equal.name': '아님',
  'search.operator.date-time-range.description':
    '<Field/> <Operator>사이에 있음</Operator> <Value/>',
  'search.operator.date-time-range.name': '사이에 있음',
  'search.operator.defined.description':
    '<Field/> <Operator>임</Operator> <Value>비어 있지 않음</Value>',
  'search.operator.defined.name': '비어 있지 않음',
  'search.operator.not-defined.description':
    '<Field/> <Operator>임</Operator> <Value>비어 있음</Value>',
  'search.operator.not-defined.name': '비어 있음',
  'search.operator.number-equal.description':
    '<Field/> <Operator>임</Operator> <Value>{{value}}</Value>',
  'search.operator.number-equal.name': '임',
  'search.operator.number-gt.description':
    '<Field/> <Operator>></Operator> <Value>{{value}}</Value>',
  'search.operator.number-gt.name': '더 큼',
  'search.operator.number-gte.description':
    '<Field/> <Operator>≥</Operator> <Value>{{value}}</Value>',
  'search.operator.number-gte.name': '더 크거나 같음',
  'search.operator.number-lt.description':
    '<Field/> <Operator><</Operator> <Value>{{value}}</Value>',
  'search.operator.number-lt.name': '더 작음',
  'search.operator.number-lte.description':
    '<Field/> <Operator>≤</Operator> <Value>{{value}}</Value>',
  'search.operator.number-lte.name': '더 작거나 같음',
  'search.operator.number-not-equal.description':
    '<Field/> <Operator>아님</Operator> <Value>{{value}}</Value>',
  'search.operator.number-not-equal.name': '아님',
  'search.operator.number-range.description':
    '<Field/> <Operator>사이에 있음</Operator> <Value>{{from}} → {{to}}</Value>',
  'search.operator.number-range.name': '사이에 있음',
  'search.operator.portable-text-contains.description':
    '<Field/> <Operator>포함함</Operator> <Value>{{value}}</Value>',
  'search.operator.portable-text-contains.name': '포함함',
  'search.operator.portable-text-equal.description':
    '<Field/> <Operator>임</Operator> <Value>{{value}}</Value>',
  'search.operator.portable-text-equal.name': '임',
  'search.operator.portable-text-not-contains.description':
    '<Field/> <Operator>포함하지 않음</Operator> <Value>{{value}}</Value>',
  'search.operator.portable-text-not-contains.name': '포함하지 않음',
  'search.operator.portable-text-not-equal.description':
    '<Field/> <Operator>아님</Operator> <Value>{{value}}</Value>',
  'search.operator.portable-text-not-equal.name': '아님',
  'search.operator.reference-asset-file.description':
    '<Field/> <Operator>→</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-asset-file.name': '파일',
  'search.operator.reference-asset-image.description':
    '<Field/> <Operator>→</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-asset-image.name': '이미지',
  'search.operator.reference-document.description':
    '<Field/> <Operator>→</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-document.name': '문서',
  'search.operator.reference-equal.description':
    '<Field/> <Operator>임</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-equal.name': '임',
  'search.operator.reference-not-equal.description':
    '<Field/> <Operator>아님</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-not-equal.name': '아님',
  'search.operator.slug-contains.description':
    '<Field/> <Operator>포함함</Operator> <Value>{{value}}</Value>',
  'search.operator.slug-contains.name': '포함함',
  'search.operator.slug-equal.description':
    '<Field/> <Operator>임</Operator> <Value>{{value}}</Value>',
  'search.operator.slug-equal.name': '임',
  'search.operator.slug-not-contains.description':
    '<Field/> <Operator>포함하지 않음</Operator> <Value>{{value}}</Value>',
  'search.operator.slug-not-contains.name': '포함하지 않음',
  'search.operator.slug-not-equal.description':
    '<Field/> <Operator>아님</Operator> <Value>{{value}}</Value>',
  'search.operator.slug-not-equal.name': '아님',
  'search.operator.string-contains.description':
    '<Field/> <Operator>포함함</Operator> <Value>{{value}}</Value>',
  'search.operator.string-contains.name': '포함함',
  'search.operator.string-equal.description':
    '<Field/> <Operator>임</Operator> <Value>{{value}}</Value>',
  'search.operator.string-equal.name': '임',
  'search.operator.string-list-equal.description':
    '<Field/> <Operator>임</Operator> <Value>{{value}}</Value>',
  'search.operator.string-list-equal.name': '임',
  'search.operator.string-list-not-equal.description':
    '<Field/> <Operator>아님</Operator> <Value>{{value}}</Value>',
  'search.operator.string-list-not-equal.name': '아님',
  'search.operator.string-not-contains.description':
    '<Field/> <Operator>포함하지 않음</Operator> <Value>{{value}}</Value>',
  'search.operator.string-not-contains.name': '포함하지 않음',
  'search.operator.string-not-equal.description':
    '<Field/> <Operator>아님</Operator> <Value>{{value}}</Value>',
  'search.operator.string-not-equal.name': '아님',
  /** Label for the "Best match" search ordering type */
  'search.ordering.best-match-label': '최적 일치',
  /** Label for the "Created: Oldest first" search ordering type */
  'search.ordering.created-ascending-label': '생성됨: 오래된 순',
  /** Label for the "Created: Newest first" search ordering type */
  'search.ordering.created-descending-label': '생성됨: 최신 순',
  /** Label for the "Updated: Oldest first" search ordering type */
  'search.ordering.updated-ascending-label': '업데이트됨: 오래된 순',
  /** Label for the "Updated: Newest first" search ordering type */
  'search.ordering.updated-descending-label': '업데이트됨: 최신 순',
  /** Placeholder text for the global search input field */
  'search.placeholder': '검색',
  /** Accessibility label for the recent searches section, shown when no valid search terms has been given */
  'search.recent-searches-aria-label': '최근 검색',
  /** Label/heading shown for the recent searches section */
  'search.recent-searches-label': '최근 검색',
  /** Accessibility label for the search results section, shown when the user has typed valid terms */
  'search.search-results-aria-label': '검색 결과',

  /** Accessibility label for the navbar status button */
  'status-button.aria-label': '구성 상태',

  'time-zone.action.search-for-timezone-placeholder': '도시 또는 시간대를 검색',
  'time-zone.action.select-local-time-zone': '현지 시간대 선택',
  'time-zone.dialog-info.content-releases':
    '선택된 시간대는 콘텐츠 릴리스에서 날짜 표시 방식을 변경합니다.',
  'time-zone.dialog-info.input':
    '선택된 시간대는 이 문서의 이 입력란에 대한 날짜 표시 방식만 변경합니다.',
  'time-zone.dialog-info.scheduled-publishing':
    '선택된 시간대는 일정에 표시되는 날짜를 변경합니다.',
  'time-zone.local-time': '현지 시간',
  'time-zone.time-zone': '시간대',
  /**
   * Tooltip content for the time zone dialog
   * @deprecated no longer in use
   */
  'time-zone.time-zone-tooltip-content-releases': '{{alternativeName}} GMT{{offset}}에 릴리스 표시',
  'time-zone.time-zone-tooltip-input':
    '{{alternativeName}} GMT{{offset}}에 <em>{{title}}</em> 표시',
  /**
   * Tooltip content for the time zone dialog
   * @deprecated no longer in use
   */
  'time-zone.time-zone-tooltip-scheduled-publishing':
    '{{alternativeName}} GMT{{offset}}에 일정 표시',

  /** Title for the changes tooltip in the history inspector*/
  'timeline.changes.title': '변경한 사람',
  /** Description for error when the timeline for the given document can't be loaded */
  'timeline.error.load-document-changes-description':
    '문서 기록 트랜잭션은 영향을 받지 않았습니다.',
  /** Title for error when the timeline for the given document can't be loaded */
  'timeline.error.load-document-changes-title':
    '문서 변경 사항을 검색하는 동안 오류가 발생했습니다.',
  /** Description for error when the timeline for the given document can't be loaded */
  'timeline.error.load-document-changes-version-description':
    '문서 기록을 보려면 스튜디오 설정을 통해 이벤트 API를 활성화하세요.',
  /** Title for error when the timeline for the given version document can't be loaded */
  'timeline.error.load-document-changes-version-title':
    '버전 문서의 기록은 이벤트 API를 통해서만 사용할 수 있습니다.',
  /** Error description for when the document doesn't have history */
  'timeline.error.no-document-history-description':
    '문서 내용을 변경하면, 이 메뉴에 문서 버전이 표시됩니다.',
  /** Error title for when the document doesn't have history */
  'timeline.error.no-document-history-title': '문서 기록 없음',
  /** Error prompt when revision cannot be loaded */
  'timeline.error.unable-to-load-revision': '리비전을 불러올 수 없습니다',
  /** Label for when the timeline item is the latest in the history */
  'timeline.latest': '최신',
  /** Label for latest revision for timeline menu dropdown */
  'timeline.latest-revision': '최신 수정본',
  /**
   * Label for latest revision for timeline menu dropdown
   * @deprecated as of `v3.47.0` `timeline.latest-revision` should be used instead. Note: _usage_ of this key is deprecated, but Studios on `< v3.47.0` still require this key to be _defined_
   * */
  'timeline.latest-version': '최신 버전',
  /** The aria-label for the list of revisions in the timeline */
  'timeline.list.aria-label': '문서 개정 목록',
  /** Label for loading history */
  'timeline.loading-history': '기록 로딩 중…',
  'timeline.no-previous-events': '이전 이벤트 없음',
  /** Label shown in review changes timeline when a document has been created */
  'timeline.operation.created': '생성됨',
  /** Label shown in review changes timeline when a document has been created, with a timestamp */
  'timeline.operation.created_timestamp': '생성됨: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document was initially created */
  'timeline.operation.created-initial': '최초 생성됨',
  /** Label shown in review changes timeline when a document was initially created, with a timestamp */
  'timeline.operation.created-initial_timestamp': '최초 생성됨: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document has been deleted */
  'timeline.operation.deleted': '삭제됨',
  /** Label shown in review changes timeline when a document has been deleted, with a timestamp */
  'timeline.operation.deleted_timestamp': '삭제됨: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a draft document has been created*/
  'timeline.operation.draft-created': '초안 생성됨',
  /** Label shown in review changes timeline when a draft document has been created, with a timestamp */
  'timeline.operation.draft-created_timestamp': '초안 생성됨: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a draft has been discarded */
  'timeline.operation.draft-discarded': '초안 폐기됨',
  /** Label shown in review changes timeline when a draft has been discarded, with a timestamp */
  'timeline.operation.draft-discarded_timestamp': '초안 폐기됨: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a draft has been edited */
  'timeline.operation.edited-draft': '편집됨',
  /** Label shown in review changes timeline when a draft has been edited, with a timestamp */
  'timeline.operation.edited-draft_timestamp': '편집됨: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document has been edited live */
  'timeline.operation.edited-live': '라이브 편집됨',
  /** Label shown in review changes timeline when a document has been edited live, with a timestamp */
  'timeline.operation.edited-live_timestamp': '라이브 편집됨: {{timestamp, datetime}}',
  /** Label shown in review changes timeline event when transactions have been deleted by retention policy */
  'timeline.operation.history-cleared': '보존 정책에 의해 삭제됨',
  /** Label shown in review changes timeline when a document was published */
  'timeline.operation.published': '게시됨',
  /** Label shown in review changes timeline when a document was published, with a timestamp */
  'timeline.operation.published_timestamp': '게시됨: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document was unpublished */
  'timeline.operation.unpublished': '게시 취소됨',
  /** Label shown in review changes timeline when a document was unpublished, with a timestamp */
  'timeline.operation.unpublished_timestamp': '게시 취소됨: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document version has been created */
  'timeline.operation.version-created': '버전 생성됨',
  /** Label shown in review changes timeline when a document version has been created, with a timestamp */
  'timeline.operation.version-created_timestamp': '버전 생성됨: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document version has been discarded */
  'timeline.operation.version-discarded': '버전 폐기됨',
  /** Label shown in review changes timeline when a document version has been discarded, with a timestamp */
  'timeline.operation.version-discarded_timestamp': '버전 폐기됨: {{timestamp, datetime}}',
  /**
   * Label for determining since which version the changes for timeline menu dropdown are showing.
   * Receives the time label as a parameter (`timestamp`).
   */
  'timeline.since': '시작 시간: {{timestamp, datetime}}',
  /** Label for missing change version for timeline menu dropdown are showing */
  'timeline.since-version-missing': '시작 시간: 알 수 없는 버전',

  /** Aria label for the action buttons in the PTE toolbar */
  'toolbar.portable-text.action-button-aria-label': '{{action}}',

  /** Accessibility label for the breadcrumb menu */
  'tree-editing-dialog.breadcrumbs.menu': '브레드크럼 메뉴',
  /** Title placeholder for search input in array of objects */
  'tree-editing-dialog.search-placeholder': '검색',
  /** Menu aria label for the search menu */
  'tree-editing-dialog.search.menu-label': '검색 메뉴',
  /** Title label for when no search results are found on the tree of objects */
  'tree-editing-dialog.search.no-results-title': '결과를 찾을 수 없음',
  /** Label to close the sidebar */
  'tree-editing-dialog.sidebar.action.close': '사이드바 닫기',
  /** Collapse label the menu item in the sidebar  */
  'tree-editing-dialog.sidebar.action.collapse': '접기',
  /** Label to close the dialog */
  'tree-editing-dialog.sidebar.action.done': '완료',
  /** Exapnd label the menu item in the sidebar  */
  'tree-editing-dialog.sidebar.action.expand': '펼치기',
  /** Label to open the sidebar */
  'tree-editing-dialog.sidebar.action.open': '사이드바 열기',

  /** Label for action to claim a project created through unauthenticated provisioning */
  'user-menu.action.claim-project': '이 프로젝트 소유권 주장하기',
  'user-menu.action.free-trial_other': '시험 사용 기간이 {{count}}일 남았습니다',
  /** Label for the button showed after trial ended */
  'user-menu.action.free-trial-finished': '무료에서 업그레이드',
  /** Label for action to invite members to the current sanity project */
  'user-menu.action.invite-members': '멤버 초대',
  /** Accessibility label for action to invite members to the current sanity project */
  'user-menu.action.invite-members-aria-label': '멤버 초대',
  /** Label for action to manage the current sanity project */
  'user-menu.action.manage-project': '프로젝트 관리',
  /** Accessibility label for the action to manage the current project */
  'user-menu.action.manage-project-aria-label': '프로젝트 관리',
  /** Tooltip helper text when portable text annotation is disabled for empty block*/
  'user-menu.action.portable-text.annotation-disabled_empty-block':
    '빈 블록에 {{name}}을 적용할 수 없습니다',
  /** Tooltip helper text when portable text annotation is disabled for multiple blocks */
  'user-menu.action.portable-text.annotation-disabled_multiple-blocks':
    '여러 블록에 {{name}}을 적용할 수 없습니다',
  /** Label for action to sign out of the current sanity project */
  'user-menu.action.sign-out': '로그아웃',
  /** Title for appearance section for the current studio (dark / light / system scheme) */
  'user-menu.appearance-title': '외관',
  /** Label for close menu button for user menu */
  'user-menu.close-menu': '메뉴 닫기',
  /** Description for using the "dark theme" in the appearance user menu */
  'user-menu.color-scheme.dark-description': '다크 외관 사용',
  /** Title for using the "dark theme" in the appearance user menu */
  'user-menu.color-scheme.dark-title': '다크',
  /** Description for using the "light theme" in the appearance user menu */
  'user-menu.color-scheme.light-description': '라이트 모양 사용하기',
  /** Title for using the "light theme" in the appearance user menu */
  'user-menu.color-scheme.light-title': '라이트',
  /** Description for using "system apparence" in the appearance user menu */
  'user-menu.color-scheme.system-description': '시스템 외관 사용',
  /** Title for using system apparence in the appearance user menu */
  'user-menu.color-scheme.system-title': '시스템',
  /** Title for locale section for the current studio */
  'user-menu.locale-title': '언어',
  /** Label for tooltip to show which provider the currently logged in user is using */
  'user-menu.login-provider': '{{providerTitle}}로 로그인됨',
  /** Label for open menu button for user menu */
  'user-menu.open-menu': '메뉴 열기',

  /** Placeholder of every search field that filters variant definitions: the Variants overview and the variant creation form's picker */
  'variants.definitions.search.placeholder': '변형 정의 검색…',
  /** In a list of variant definitions, the heading above the ones the document has a version in, with how many */
  'variants.definitions.section.of-document': undefined, // 'Variants of this document ({{count}})'
  /** In a list of variant definitions, the heading above the ones the document has no version in yet */
  'variants.definitions.section.other': '기타 변형',

  /** Label for other users' agent bundle versions */
  'version.agent-bundle.agent-changes': '에이전트 변경 사항',
  /** Label for the current user's agent bundle versions */
  'version.agent-bundle.proposed-changes': '제안된 변경 사항',

  /**
   * Label for action to add a workspace (currently a developer-oriented action, as this will
   * lead to the documentation on workspace configuration)
   */
  'workspaces.action.add-workspace': '워크스페이스 추가',
  /**
   * Label for action to choose a different workspace, in the case where you are not logged in,
   * have selected a workspace, and are faced with the authentication options for the selected
   * workspace. In other words, label for the action shown when you have reconsidered which
   * workspace to authenticate in.
   */
  'workspaces.action.choose-another-workspace': '다른 워크스페이스 선택',
  /** Label for title to switch workspace before workspaces are listed */
  'workspaces.action.switch-workspace': '워크스페이스 전환',
  /** Label for heading that indicates that you can choose your workspace */
  'workspaces.choose-your-workspace-label': '워크스페이스를 선택하세요',
  /** Label for the workspace menu */
  'workspaces.select-workspace-aria-label': '워크스페이스 선택',
  /** Button label for opening the workspace switcher */
  'workspaces.select-workspace-label': '워크스페이스 선택',
  /** Tooltip for the workspace menu */
  'workspaces.select-workspace-tooltip': '워크스페이스 선택',
  /** Title for Workplaces dropdown menu */
  'workspaces.title': '워크스페이스',
})
