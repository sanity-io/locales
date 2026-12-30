import {removeUndefinedLocaleResources} from 'sanity'

export default removeUndefinedLocaleResources({
  /** "Configuration issue" header */
  'about-dialog.configuration-issue.header': 'Выяўлена праблема канфігурацыі',
  /** Message shown if sanity.cli.ts is missing deployment.appId */
  'about-dialog.configuration-issue.missing-appid':
    'Аўтаматычныя абнаўленні ўключаны, але ў <code>sanity.cli.ts</code> не сканфігураваны <code>deployment.appId</code>. Гэтая студыя абнаўляецца ў адпаведнасці з каналам <strong>latest</strong>.',
  /** "View documentation" link for auto-updating studios */
  'about-dialog.configuration-issue.missing-appid.view-documentation': 'Праглядзець дакументацыю',
  /** "Disabled" status for auto-updates in About-dialog */
  'about-dialog.version-info.auto-updates.disabled': 'Адключана',
  /** "Enabled" status for auto-updates in About-dialog */
  'about-dialog.version-info.auto-updates.enabled': 'Уключана',
  /** @deprecated "Auto Updates" status header in About-dialog */
  'about-dialog.version-info.auto-updates.header': 'Аўтаматычныя абнаўленні',
  /** "How to enable" next to Disabled state for Auto updates in version info dialog */
  'about-dialog.version-info.auto-updates.how-to-enable': 'Як уключыць',
  /** "Manage version" link text */
  'about-dialog.version-info.auto-updates.manage-version': 'Кіраванне версіяй',
  /** Text displayed on the "Copy to clipboard"-button after clicked */
  'about-dialog.version-info.copy-to-clipboard-button.copied-text':
    'Скапіравана ў буфер абмену. З задавальненнем устаўляйце!',
  /** "Copy to Clipboard" button text for copying version details from About-dialog */
  'about-dialog.version-info.copy-to-clipboard-button.text': 'Скапіраваць у буфер абмену',
  /** "Current version" header in version info dialog  */
  'about-dialog.version-info.current-version.header': 'Бягучая версія',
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
  'about-dialog.version-info.how-to-upgrade': 'Як абнавіць',
  /** "Latest version" header in version info dialog */
  'about-dialog.version-info.latest-version.header': 'Апошняя версія',
  /** Info text when auto updates is enabled and a new version is available */
  'about-dialog.version-info.new-auto-update-version-available': 'Даступная новая версія',
  /** "New version" header in version info dialog - Note that this is not necessary a *higher* version compared to current:
   *  It's a new version configured for auto updates which in some cases could even be a version below current  */
  'about-dialog.version-info.new-version.text': 'Новая версія',
  /** "Reload"-button when auto updates is enabled and a new version is available */
  'about-dialog.version-info.reload': 'Перазагрузіць',
  /** "Reload to update"-tooltip when auto updates is enabled and a new version is available */
  'about-dialog.version-info.reload-to-update': 'Перазагрузіце студыю для абнаўлення',
  /** "Deprecated" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.deprecated': undefined, // 'Deprecated'
  /** "Development" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.development': 'Распрацоўка',
  /** "New version available" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.new-version-available': 'Даступная новая версія',
  /** "Prerelease" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.prerelease': 'Папярэдні выпуск',
  /** "Up to date" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.up-to-date': 'Актуальная',
  /** @deprecated "Up to date" status in About-dialog */
  'about-dialog.version-info.up-to-date': 'Актуальная',
  /** "Upgrade"-button text */
  'about-dialog.version-info.update-button.text': 'Абнавіць',
  /** "Upgrade"-button tooltip text */
  'about-dialog.version-info.update-button.tooltip': 'Даведайцеся, як абнавіць Sanity Studio',
  /** "User agent" header in About-dialog */
  'about-dialog.version-info.user-agent.header': 'Карыстальніцкі агент',
  /** "View on GitHub" link from version info dialog */
  'about-dialog.version-info.view-on-github': 'Праглядзець на GitHub',

  /** The text used in the tooltip shown in the dialog close button */
  'announcement.dialog.close': 'Зачыніць',
  /** Aria label to be used in the dialog close button */
  'announcement.dialog.close-label': 'Зачыніць дыялог',
  /**Text to be used in the tooltip in the button in the studio announcement card */
  'announcement.floating-button.dismiss': 'Зачыніць',
  /**Aria label to be used in the floating button in the studio announcement card, to dismiss the card */
  'announcement.floating-button.dismiss-label': "Адхіліць аб'явы",
  /**Aria label to be used in the floating button in the studio announcement card */
  'announcement.floating-button.open-label': "Адкрыць аб'явы",

  /** Menu item for deleting the asset */
  'asset-source.asset-list.menu.delete': 'Выдаліць',
  /** Menu item for showing where a particular asset is used */
  'asset-source.asset-list.menu.show-usage': 'Паказаць выкарыстанне',
  /** Header in usage dialog for file assets */
  'asset-source.asset-usage-dialog.header_file': 'Дакументы, якія выкарыстоўваюць файл',
  /** Header in usage dialog for image assets */
  'asset-source.asset-usage-dialog.header_image': 'Дакументы, якія выкарыстоўваюць малюнак',
  /** Text shown in usage dialog when loading documents using the selected asset */
  'asset-source.asset-usage-dialog.loading': 'Загрузка…',
  /** Browse button text */
  'asset-source.browse-button.text': 'Выбраць',
  /** Text for cancel action in delete-asset dialog */
  'asset-source.delete-dialog.action.cancel': 'Адмяніць',
  /** Text for "confirm delete" action in delete-asset dialog */
  'asset-source.delete-dialog.action.delete': 'Выдаліць',
  /** Dialog header for delete-asset dialog when deleting a file */
  'asset-source.delete-dialog.header_file': 'Выдаліць файл',
  /** Dialog header for delete-asset dialog when deleting an image */
  'asset-source.delete-dialog.header_image': 'Выдаліць малюнак',
  /** Text shown in delete dialog when loading documents using the selected asset */
  'asset-source.delete-dialog.loading': 'Загрузка…',
  /** Message confirming to delete *named* file */
  'asset-source.delete-dialog.usage-list.confirm-delete-file_named':
    'Вы збіраецеся выдаліць файл <strong>{{filename}}}</strong> і яго метададзеныя. Вы ўпэўнены?',
  /** Message confirming to delete *unnamed* file */
  'asset-source.delete-dialog.usage-list.confirm-delete-file_unnamed':
    'Вы збіраецеся выдаліць файл і яго метададзеныя. Вы ўпэўнены?',
  /** Message confirming to delete *named* image */
  'asset-source.delete-dialog.usage-list.confirm-delete-image_named':
    'Вы збіраецеся выдаліць малюнак <strong>{{filename}}</strong> і яго метададзеныя. Вы ўпэўнены?',
  /** Message confirming to delete *unnamed* image */
  'asset-source.delete-dialog.usage-list.confirm-delete-image_unnamed':
    'Вы збіраецеся выдаліць малюнак і яго метададзеныя. Вы ўпэўнены?',
  /** Alt text showing on image preview in delete asset dialog  */
  'asset-source.delete-dialog.usage-list.image-preview-alt': 'Прадпрагляд малюнка',
  /** Warning message showing when *named* file can't be deleted because it is in use */
  'asset-source.delete-dialog.usage-list.warning-file-is-in-use_named':
    '{{filename}} нельга выдаліць, таму што ён выкарыстоўваецца. Каб выдаліць гэты файл, спачатку вам трэба выдаліць усе яго выкарыстанні.',
  /** Warning message showing when *unnamed* file can't be deleted because it is in use */
  'asset-source.delete-dialog.usage-list.warning-file-is-in-use_unnamed':
    'Гэты файл нельга выдаліць, таму што ён выкарыстоўваецца. Каб выдаліць яго, спачатку вам трэба выдаліць усе яго выкарыстанні.',
  /** Warning message showing when *named* image can't be deleted because it is in use */
  'asset-source.delete-dialog.usage-list.warning-image-is-in-use_named':
    '{{filename}} нельга выдаліць, таму што ён выкарыстоўваецца. Каб выдаліць гэты малюнак, спачатку вам трэба выдаліць усе яго выкарыстанні.',
  /** Warning message showing when *unnamed* image can't be deleted because it is in use */
  'asset-source.delete-dialog.usage-list.warning-image-is-in-use_unnamed':
    'Гэты малюнак нельга выдаліць, таму што ён выкарыстоўваецца. Каб выдаліць яго, спачатку вам трэба выдаліць усе яго выкарыстанні.',
  /** Text shown when the list of assets only include a specific set of types */
  'asset-source.dialog.accept-message':
    'Паказваюцца толькі актывы прынятых тыпаў: <strong>{{acceptTypes}}</strong>',
  /** Select asset dialog cancel-button */
  'asset-source.dialog.button.cancel': 'Адмяніць',
  /** Select asset dialog select-button */
  'asset-source.dialog.button.select': 'Выбраць',
  /** Fallback title of the select asset dialog for files, when the input provides none */
  'asset-source.dialog.default-title_file': undefined, // 'Select file'
  /** Fallback title of the select asset dialog for images, when the input provides none */
  'asset-source.dialog.default-title_image': undefined, // 'Select image'
  /** Fallback title of the select asset dialog for videos, when the input provides none */
  'asset-source.dialog.default-title_video': undefined, // 'Select video'
  /** Keys shared between both image asset source and file asset source */
  /** Insert asset error */
  'asset-source.dialog.insert-asset-error':
    'Памылка ўстаўкі рэсурсу. Глядзіце кансоль для атрымання дадатковай інфармацыі.',
  /** Toast title shown when the list of assets failed to load */
  'asset-source.dialog.load-error': 'Не ўдалося загрузіць рэсурсы',
  /** Select asset dialog load more items */
  'asset-source.dialog.load-more': 'Загрузіць больш',
  /** Text shown when selecting a file but there's no files to select from
   * @deprecated no longer in use
   */
  'asset-source.dialog.no-assets_file': 'Няма файлаў',
  /** Text shown when selecting an image but there's no images to select from
   * @deprecated no longer in use
   */
  'asset-source.dialog.no-assets_image': 'Няма малюнкаў',
  'asset-source.file.asset-list.action.delete.disabled-cannot-delete-current-file':
    'Немагчыма выдаліць файл, які зараз выбраны',
  'asset-source.file.asset-list.action.delete.text': 'Выдаліць',
  'asset-source.file.asset-list.action.delete.title': 'Выдаліць файл',
  'asset-source.file.asset-list.action.select-file.title': 'Выбраць файл {{filename}}',
  'asset-source.file.asset-list.action.show-usage.title': 'Паказаць выкарыстанне',
  'asset-source.file.asset-list.delete-failed': 'Файл не атрымалася выдаліць',
  'asset-source.file.asset-list.delete-successful': 'Файл быў выдалены',
  'asset-source.file.asset-list.header.date-added': 'Дата дадання',
  /** File asset source */
  'asset-source.file.asset-list.header.filename': 'Імя файла',
  'asset-source.file.asset-list.header.size': 'Памер',
  'asset-source.file.asset-list.header.type': 'Тып',
  /** Text displayed on button or menu invoking the file asset source */
  'asset-source.file.title': 'Загружаныя файлы',
  'asset-source.image.asset-list.delete-failed': 'Малюнак не атрымалася выдаліць',
  /** Image asset source */
  'asset-source.image.asset-list.delete-successful': 'Малюнак быў выдалены',
  /** Text displayed on button or menu invoking the image asset source */
  'asset-source.image.title': 'Загружаныя малюнкі',
  'asset-source.usage-list.documents-using-file_named_few': undefined, // '{{count}} documents are using file <code>{{filename}}</code>'
  'asset-source.usage-list.documents-using-file_named_many': undefined, // '{{count}} documents are using file <code>{{filename}}</code>'
  /** Built in asset source usage texts */
  'asset-source.usage-list.documents-using-file_named_one':
    'Адзін дакумент выкарыстоўвае файл <code>{{filename}}</code>',
  'asset-source.usage-list.documents-using-file_named_other': undefined, // '{{count}} documents are using file <code>{{filename}}</code>'
  /** Text shown in usage dialog for a file asset when there are zero, one or more documents using the *named* file **/
  'asset-source.usage-list.documents-using-file_named_zero':
    'Ні адзін дакумент не выкарыстоўвае файл <code>{{filename}}</code>',
  'asset-source.usage-list.documents-using-file_unnamed_few': undefined, // '{{count}} documents are using this file'
  'asset-source.usage-list.documents-using-file_unnamed_many': undefined, // '{{count}} documents are using this file'
  'asset-source.usage-list.documents-using-file_unnamed_one':
    'Адзін дакумент выкарыстоўвае гэты файл',
  'asset-source.usage-list.documents-using-file_unnamed_other': undefined, // '{{count}} documents are using this file'
  /** Text shown in usage dialog for a file asset when there are zero, one or more documents using the *unnamed* file **/
  'asset-source.usage-list.documents-using-file_unnamed_zero':
    'Ні адзін дакумент не выкарыстоўвае гэты файл',
  'asset-source.usage-list.documents-using-image_named_few': undefined, // '{{count}} documents are using image <code>{{filename}}</code>'
  'asset-source.usage-list.documents-using-image_named_many': undefined, // '{{count}} documents are using image <code>{{filename}}</code>'
  'asset-source.usage-list.documents-using-image_named_one':
    'Адзін дакумент выкарыстоўвае малюнак <code>{{filename}}</code>',
  'asset-source.usage-list.documents-using-image_named_other': undefined, // '{{count}} documents are using image <code>{{filename}}</code>'
  /** Text shown in usage dialog for an image asset when there are zero, one or more documents using the *named* image **/
  'asset-source.usage-list.documents-using-image_named_zero':
    'Ні адзін дакумент не выкарыстоўвае малюнак <code>{{filename}}</code>',
  'asset-source.usage-list.documents-using-image_unnamed_few': undefined, // '{{count}} documents are using this image'
  'asset-source.usage-list.documents-using-image_unnamed_many': undefined, // '{{count}} documents are using this image'
  'asset-source.usage-list.documents-using-image_unnamed_one':
    'Адзін дакумент выкарыстоўвае гэты малюнак',
  'asset-source.usage-list.documents-using-image_unnamed_other': undefined, // '{{count}} documents are using this image'
  /** Text shown in usage dialog for an image asset when there are zero, one or more documents using the *unnamed* image **/
  'asset-source.usage-list.documents-using-image_unnamed_zero':
    'Ні адзін дакумент не выкарыстоўвае гэты малюнак',

  /** Common (all) Asset Source texts. Note that all translation keys starting with 'asset-source.' is for the built in asset source. */
  'asset-sources.common.uploader.upload-failed.description':
    'Глядзіце кансоль для атрымання дадатковай інфармацыі.',
  'asset-sources.common.uploader.upload-failed.title': 'Не атрымалася загрузіць',
  /** Warning shown when an uploaded file already exists in the selected asset source */
  'asset-sources.common.warning.file-already-exist.description': undefined, // 'Using the existing file found in this source.'
  'asset-sources.common.warning.file-already-exist.title': undefined, // 'File: \'{{filename}}\' already exists'
  /** Menu Items for Dataset Asset Source (will be replaced with workspace name by default) */
  'asset-sources.dataset.file.title': 'Файлы працоўнай прасторы',
  'asset-sources.dataset.image.title': 'Малюнкі працоўнай прасторы',
  /** Accessible label for the button that closes a federated (workbench-brokered) asset source dialog */
  'asset-sources.federated.dialog.close-label': undefined, // 'Close dialog'
  /** Error message shown when a federated (workbench-brokered) asset source view fails to load */
  'asset-sources.federated.error.unavailable': undefined, // 'This asset source failed to load. Close the dialog and try again.'
  /** Error messages for the Media Library Asset Source  */
  'asset-sources.media-library.error.library-could-not-be-resolved':
    'Штосьці пайшло не так пры спробе вызначыць Медыябібліятэку для гэтага праекта.',
  /** Error message shown when no media library has been provisioned for the current organization */
  'asset-sources.media-library.error.no-media-library-provisioned':
    'Медыябібліятэка не была прадастаўлена для гэтай арганізацыі.',
  /** Menu Items for Media Library Asset Source */
  'asset-sources.media-library.file.title': 'Медыябібліятэка',
  'asset-sources.media-library.image.title': 'Медыябібліятэка',
  /** Done button text */
  'asset-sources.media-library.open-in-source-dialog.button.done': 'Гатова',
  /** Select new asset button text with target title */
  'asset-sources.media-library.open-in-source-dialog.button.select-new-asset':
    'Выбраць новы актыў для “{{targetTitle}}”',
  'asset-sources.media-library.open-in-source-dialog.button.select-new-asset-fallback':
    'Выбраць новы актыў',
  /** Title for the open in source dialog */
  'asset-sources.media-library.open-in-source-dialog.title': 'Рэдагаваць актыў',
  /** Fallback title of the Media Library select dialog for files, when the input provides none */
  'asset-sources.media-library.select-dialog.title_file': undefined, // 'Selecting file for {{targetTitle}}'
  /** Fallback title of the Media Library select dialog for images, when the input provides none */
  'asset-sources.media-library.select-dialog.title_image': undefined, // 'Selecting image for {{targetTitle}}'
  /** Fallback title of the Media Library select dialog for videos, when the input provides none */
  'asset-sources.media-library.select-dialog.title_video': undefined, // 'Selecting video for {{targetTitle}}'
  /** Title for the upload dialog (component mode) */
  'asset-sources.media-library.upload-dialog.title': 'Загрузіць у Медыябібліятэку',

  /** Banner shown on a document when the selected release has been archived */
  'banners.archived-release-banner.text': undefined, // 'The \'<strong>{{title}}</strong>\' release has been archived.'
  /** Label when a release has been deleted by a different user */
  'banners.deleted-bundle-banner.text': "Рэліз '<strong>{{title}}</strong>' быў выдалены.",

  /** Action message for navigating to next month */
  'calendar.action.go-to-next-month': 'Перайсці да наступнага месяца',
  /** Action message for navigating to next year */
  'calendar.action.go-to-next-year': 'Перайсці да наступнага года',
  /** Action message for navigating to previous month */
  'calendar.action.go-to-previous-month': 'Перайсці да папярэдняга месяца',
  /** Action message for navigating to previous year */
  'calendar.action.go-to-previous-year': 'Перайсці да папярэдняга года',
  'calendar.action.go-to-today': 'Сёння',
  'calendar.action.go-to-today-aria-label': 'Перайсці да сённяшняга дня',
  'calendar.action.go-to-tomorrow': 'Заўтра',
  'calendar.action.go-to-yesterday': 'Учора',
  /** Label for switch that controls whether or not to include time in given timestamp */
  'calendar.action.include-time-label': 'Уключыць час',
  /** Action message for selecting the time */
  'calendar.action.select-time': 'Выбраць час',
  /** Action message for setting to the current time */
  'calendar.action.set-to-current-time': 'Усталяваць бягучы час',
  /** Label for selecting an hour preset. Receives a `time` param as a string on hh:mm format and a `date` param as a Date instance denoting the preset date */
  'calendar.action.set-to-time-preset': '{{time}} на {{date, datetime}}',
  /** Aria label for button to open date picker */
  'calendar.button.aria-label': 'Адкрыць каляндар',
  /** Tooltip content for button to open datetime input */
  'calendar.button.tooltip-text': 'Выбраць дату',
  /** Error message displayed in calendar when entered date is not the correct format */
  'calendar.error.must-be-in-format': 'Павінна быць у фармаце: {{exampleDate}}',
  /** Month name for April */
  'calendar.month-names.april': 'Красавік',
  /** Month name for August */
  'calendar.month-names.august': 'Жнівень',
  /** Month name for December */
  'calendar.month-names.december': 'Снежань',
  /** Month name for February */
  'calendar.month-names.february': 'Люты',
  /** Month name for January */
  'calendar.month-names.january': 'Студзень',
  /** Month name for July */
  'calendar.month-names.july': 'Ліпень',
  /** Month name for June */
  'calendar.month-names.june': 'Чэрвень',
  /** Month name for March */
  'calendar.month-names.march': 'Сакавік',
  /** Month name for May */
  'calendar.month-names.may': 'Травень',
  /** Month name for November */
  'calendar.month-names.november': 'Лістапад',
  /** Month name for October */
  'calendar.month-names.october': 'Кастрычнік',
  /** Month name for September */
  'calendar.month-names.september': 'Верасень',
  /** Short weekday name for Friday */
  'calendar.weekday-names.short.friday': 'Пт',
  /** Short weekday name for Monday */
  'calendar.weekday-names.short.monday': 'Пн',
  /** Short weekday name for Saturdayday */
  'calendar.weekday-names.short.saturday': 'Сб',
  /** Short weekday name for Sunday */
  'calendar.weekday-names.short.sunday': 'Нд',
  /** Short weekday name for Thursday */
  'calendar.weekday-names.short.thursday': 'Чц',
  /** Short weekday name for Tuesday */
  'calendar.weekday-names.short.tuesday': 'Аў',
  /** Short weekday name for Wednesday */
  'calendar.weekday-names.short.wednesday': 'Ср',

  /** Label for the close button label in Review Changes pane */
  'changes.action.close-label': 'Зачыніць прагляд зменаў',
  /** Cancel label for revert button prompt action */
  'changes.action.revert-all-cancel': 'Адмяніць',
  /** Revert all confirm label for revert button action - used on prompt button + review changes pane */
  'changes.action.revert-all-confirm': 'Адкаціць усё',
  /** Prompt for reverting all changes in document in Review Changes pane. Includes a count of changes. */
  'changes.action.revert-all-description': undefined, // 'Are you sure you want to revert all {{count}} changes?'
  /** Revert for confirming revert (plural) label for field change action */
  'changes.action.revert-changes-confirm-change_few': undefined, // 'Revert changes'
  /** Revert for confirming revert (plural) label for field change action */
  'changes.action.revert-changes-confirm-change_many': undefined, // 'Revert changes'
  /** Prompt for confirming revert change (singular) label for field change action */
  'changes.action.revert-changes-confirm-change_one': 'Адкаціць змену',
  /** Revert for confirming revert (plural) label for field change action */
  'changes.action.revert-changes-confirm-change_other': undefined, // 'Revert changes'
  /** Prompt for reverting changes for a field change */
  'changes.action.revert-changes-description': 'Вы ўпэўнены, што хочаце адкаціць змены?',
  /** Prompt for reverting changes for a field change */
  'changes.action.revert-changes-description_few': undefined, // 'Are you sure you want to revert the changes?'
  /** Prompt for reverting changes for a field change */
  'changes.action.revert-changes-description_many': undefined, // 'Are you sure you want to revert the changes?'
  /** Prompt for reverting changes for a group change, eg multiple changes */
  'changes.action.revert-changes-description_one': 'Вы ўпэўнены, што хочаце адкаціць змену?',
  /** Label for when the action of the change was to set something that was previously empty, eg a field was given a value, an array item was added, an asset was selected or similar */
  'changes.added-label': 'Дададзена',
  /** Array diff: An item was added in a given position (`{{position}}`) */
  'changes.array.item-added-in-position': 'Дададзена на пазіцыю {{position}}',
  'changes.array.item-moved_down_few': undefined, // 'Moved {{count}} positions down'
  'changes.array.item-moved_down_many': undefined, // 'Moved {{count}} positions down'
  'changes.array.item-moved_down_one': 'Перамешчана на {{count}} пазіцыю ўніз',
  'changes.array.item-moved_down_other': undefined, // 'Moved {{count}} positions down'
  'changes.array.item-moved_up_few': undefined, // 'Moved {{count}} positions up'
  'changes.array.item-moved_up_many': undefined, // 'Moved {{count}} positions up'
  /**
   * Array diff: An item was moved within the array.
   * Receives `{{count}}` representing number of positions it moved.
   * Context is the direction of the move, either `up` or `down`.
   */
  'changes.array.item-moved_up_one': 'Перамешчана на {{count}} пазіцыю ўверх',
  'changes.array.item-moved_up_other': undefined, // 'Moved {{count}} positions up'
  /** Array diff: An item was removed from a given position (`{{position}}`) */
  'changes.array.item-removed-from-position': 'Выдалена з пазіцыі {{position}}',
  /** Accessibility label for the "change bar" shown when there are edits on a field-level */
  'changes.change-bar.aria-label': 'Прагляд зменаў',
  /** Label for when the action of the change was _not_ an add/remove, eg a text field changed value, an image was changed from one asset to another or similar */
  'changes.changed-label': 'Зменена',
  /** Label and text for tooltip that indicates the authors of the changes */
  'changes.changes-by-author': 'Змены аўтара',
  /** Additional text shown in development mode when a diff component crashes during rendering */
  'changes.error-boundary.developer-info':
    'Праверце кансоль распрацоўшчыка для атрымання дадатковай інфармацыі',
  /** Text shown when a diff component crashes during rendering, triggering the error boundary */
  'changes.error-boundary.title': 'Адлюстраванне зменаў у гэтым полі выклікала памылку',
  'changes.error-description': 'Не ўдаецца загрузіць змены для гэтага дакумента.',
  /** Error title when changes could not be loaded */
  'changes.error-title': 'Штосьці пайшло не так',
  /** Error message shown when the value of a field is not the expected one */
  'changes.error.incorrect-type-message':
    'Памылка значэння: Значэнне мае тып "<code>{{actualType}}</code>", чакаецца "<code>{{expectedType}}</code>"',
  /** File diff: Fallback title for the meta info section when there is no original filename to use  */
  'changes.file.meta-info-fallback-title': 'Без назвы',
  /** The base-variant mark's tooltip, before the chips naming the base variant and the compared version: "Differs from [Default] [Draft]" */
  'changes.from-base-variant.differs-from': undefined, // 'Differs from'
  /** The label displayed to indicate a document's value is different to its base variant. */
  'changes.from-base-variant.label': 'Зменена ад базавага варыянту',
  /** In the comparison view, the field mark's tooltip chip naming the version the field is compared with: "Differs from [Reference]" */
  'changes.from-reference.reference': undefined, // 'Reference'
  /** Image diff: Text shown in tooltip when hovering hotspot that has changed in diff view */
  'changes.image.crop-changed': 'Кадраванне зменена',
  /** Image diff: Text shown if the previous image asset was deleted (shouldn't theoretically happen) */
  'changes.image.deleted': 'Выдалены малюнак',
  /** Image diff: Text shown if the image failed to be loaded when previewing it */
  'changes.image.error-loading-image': 'Памылка загрузкі малюнка',
  /** Image diff: Text shown in tooltip when hovering hotspot that has changed in diff view */
  'changes.image.hotspot-changed': 'Гарачая кропка зменена',
  /** Image diff: Fallback title for the meta info section when there is no original filename to use  */
  'changes.image.meta-info-fallback-title': 'Без назвы',
  /** Image diff: Text shown if no asset has been set for the field (but has metadata changes) */
  'changes.image.no-asset-set': 'Малюнак не ўстаноўлены',
  /** Image diff: Text shown when the from/to state has/had no image */
  'changes.image.no-image-placeholder': '(няма малюнка)',
  /** Label for the "from" value in the change inspector */
  'changes.inspector.from-label': 'Ад',
  /** Label for the "meta" (field path, action etc) information in the change inspector */
  'changes.inspector.meta-label': 'Мета',
  /** Label for the "to" value in the change inspector */
  'changes.inspector.to-label': 'Да',
  /** Loading author of change in the differences tooltip in the review changes pane */
  'changes.loading-author': 'Загрузка…',
  /** Loading changes in Review Changes Pane */
  'changes.loading-changes': 'Загрузка зменаў…',
  /** Error message shown when the document revision could not be found */
  'changes.missing-since-document-error':
    'Мы не змаглі знайсці версію дакумента з ідэнтыфікатарам: <code>{{revisionId}}</code>, з якой вы спрабуеце параўнаць. <Break/> Гэта, хутчэй за ўсё, звязана з палітыкай захавання гісторыі вашага плана. <Break/> Калі ласка, выберыце іншы запіс <strong>З</strong>.',
  /** No Changes description in the Review Changes pane */
  'changes.no-changes-description':
    'Рэдагуйце дакумент або выберыце старэйшую версію ў храналогіі, каб убачыць спіс зменаў у гэтай панэлі.',
  /** No Changes title in the Review Changes pane */
  'changes.no-changes-title': 'Зменаў няма',
  'changes.not-selectable': 'Немагчыма выбраць гэту падзею',
  /** Portable Text diff: An annotation was added */
  'changes.portable-text.annotation_added': 'Дададзеная анатацыя',
  /** Portable Text diff: An annotation was changed */
  'changes.portable-text.annotation_changed': 'Змененая анатацыя',
  /** Portable Text diff: An annotation was removed */
  'changes.portable-text.annotation_removed': 'Выдаленая анатацыя',
  /** Portable Text diff: An annotation was left unchanged */
  'changes.portable-text.annotation_unchanged': 'Анатацыя без зменаў',
  /** Portable Text diff: A block changed from one style to another (eg `normal` to `h1` or similar) */
  'changes.portable-text.block-style-changed':
    'Зменены стыль блока з "{{fromStyle}}" на "{{toStyle}}"',
  /** Portable Text diff: Change formatting of text (setting/unsetting marks, eg bold/italic etc) */
  'changes.portable-text.changed-formatting': 'Фарматаванне зменена',
  /** Portable Text diff: An empty inline object is part of a change */
  'changes.portable-text.empty-inline-object': 'Пусты {{inlineObjectType}}',
  /** Portable Text diff: An empty object is the result of adding/removing an annotation */
  'changes.portable-text.empty-object-annotation': 'Пустая {{annotationType}}',
  /** Portable Text diff: Added a block containing no text (eg empty block) */
  'changes.portable-text.empty-text_added': 'Дададзены пусты тэкст',
  /** Portable Text diff: Changed a block that contained no text (eg empty block) */
  'changes.portable-text.empty-text_changed': 'Зменены пусты тэкст',
  /** Portable Text diff: Removed a block containing no text (eg empty block) */
  'changes.portable-text.empty-text_removed': 'Выдалены пусты тэкст',
  /** Portable Text diff: An inline object was added */
  'changes.portable-text.inline-object_added': "Дададзены ўбудаваны аб'ект",
  /** Portable Text diff: An inline object was changed */
  'changes.portable-text.inline-object_changed': "Зменены ўбудаваны аб'ект",
  /** Portable Text diff: An inline object was removed */
  'changes.portable-text.inline-object_removed': "Выдалены ўбудаваны аб'ект",
  /** Portable Text diff: An inline object was left unchanged */
  'changes.portable-text.inline-object_unchanged': "Не зменены ўбудаваны аб'ект",
  /** Portable Text diff: Added a chunk of text */
  'changes.portable-text.text_added': 'Дададзены тэкст',
  /** Portable Text diff: Removed a chunk of text */
  'changes.portable-text.text_removed': 'Выдалены тэкст',
  /** Portable Text diff: Annotation has an unknown schema type */
  'changes.portable-text.unknown-annotation-schema-type': 'Невядомы тып схемы анатацыі',
  /** Portable Text diff: Inline object has an unknown schema type */
  'changes.portable-text.unknown-inline-object-schema-type':
    "Невядомы тып схемы ўбудаванага аб'екта",
  /** Label for when the action of the change was a removal, eg a field was cleared, an array item was removed, an asset was deselected or similar */
  'changes.removed-label': 'Выдалена',
  /** Same Revision Selected description in the Review Changes pane */
  'changes.same-revision-selected-description':
    'Вы выбралі аднолькавыя <strong>from</strong> і <strong>to</strong> рэвізіі, калі ласка, выберыце розныя рэвізіі, каб параўнаць змены паміж імі.',
  /** Same Revision Selected title in the Review Changes pane */
  'changes.same-revision-selected-title': 'Выбрана аднолькавая рэвізія',
  /** Title for the Review Changes pane */
  'changes.title': 'Прагляд зменаў',
  /** Shown above raw JSON diff for document fields that are not defined in the schema */
  'changes.unknown-schema-field.description':
    'Гэта поле не вызначана ў схеме. Значэнні адлюстроўваюцца як JSON.',
  /**The title that will be shown in the badge inside the events when the item is a draft */
  'changes.versions.draft': 'Чарнавік',

  /** --- Common components --- */
  /** Tooltip text for context menu buttons */
  'common.context-menu-button.tooltip': 'Паказаць больш',
  /** Default text for dialog cancel button */
  'common.dialog.cancel-button.text': 'Адмяніць',
  /** Default text for dialog confirm button */
  'common.dialog.confirm-button.text': 'Пацвердзіць',
  /** Default text in shared error text */
  'common.error': 'Памылка',
  /** Default text in shared loader text / spinner lockup */
  'common.loading': 'Загрузка',
  /** The description of the reconnecting toast, explaining why documents can't be edited */
  'common.reconnecting.toast.description': undefined, // 'Documents are read-only until the connection is restored.'
  /** The title of the reconnecting toast */
  'common.reconnecting.toast.title': 'Спроба падключэння…',

  /** Tooltip when a variant has more than one condition that is not in the configured list. */
  'conditions.mismatch.multiple': undefined, // 'This variant uses conditions that are no longer configured. Edit the variant to fix it.'
  /** Tooltip when a stored condition key is not in the configured list. */
  'conditions.mismatch.unknown-key': undefined, // 'The condition "{{key}}" is not in the configured list. Edit the variant to fix it.'
  /** Tooltip when a stored condition value is not in the configured list for that key. */
  'conditions.mismatch.unknown-value': undefined, // 'The value "{{value}}" is not valid for "{{key}}". Edit the variant to fix it.'

  /** --- Configuration issues --- */
  /** Default label text on configuration issues button */
  'configuration-issues.button.label': 'Праблемы канфігурацыі',
  /** Tooltip displayed on configuration issues button */
  'configuration-issues.button.tooltip': 'Знойдзены праблемы канфігурацыі',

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
  'default-menu-item.fallback-title': 'Сартаваць па {{title}}',

  /** Title for the default ordering/SortOrder if no orderings are provided and the caption field is found */
  'default-orderings.caption': 'Сартаваць па Подпісу',
  /** Title for the default ordering/SortOrder if no orderings are provided and the description field is found */
  'default-orderings.description': 'Сартаваць па Апісанні',
  /** Title for the default ordering/SortOrder if no orderings are provided and the header field is found */
  'default-orderings.header': 'Сартаваць па Загалоўку',
  /** Title for the default ordering/SortOrder if no orderings are provided and the heading field is found */
  'default-orderings.heading': 'Сартаваць па Загалоўку',
  /** Title for the default ordering/SortOrder if no orderings are provided and the label field is found */
  'default-orderings.label': 'Сартаваць па Ярлыку',
  /** Title for the default ordering/SortOrder if no orderings are provided and the name field is found */
  'default-orderings.name': 'Сартаваць па Імені',
  /** Title for the default ordering/SortOrder if no orderings are provided and the title field is found */
  'default-orderings.title': 'Сартаваць па Назве',

  /** Toast shown when the command that registers a self-hosted studio is copied */
  'deploy-studio-command.copied': undefined, // 'Command copied'
  /** Button that copies the command that registers a self-hosted studio */
  'deploy-studio-command.copy': undefined, // 'Copy command'
  /** Toast shown when the command that registers a self-hosted studio fails to copy */
  'deploy-studio-command.copy-failed': undefined, // 'Couldn\'t copy the command'
  /** Description of the toast shown when the command that registers a self-hosted studio fails to copy */
  'deploy-studio-command.copy-failed.description': undefined, // 'Select the command and copy it yourself.'

  /** Menu item that opens Studio diagnostics */
  'diagnostics.menu-item': 'Дыягностыка',

  /** Label for action that closes divergence inspector */
  'divergence.action.close.label': 'Закрыць',
  /** Label for action that marks divergence as resolved */
  'divergence.action.markResolved.label': 'Ігнараваць',
  /** Label for action that moves inspector to the next divergence in the document */
  'divergence.action.next.label': 'Наступны',
  /** Label for action that moves inspector to the previous divergence in the document */
  'divergence.action.previous.label': 'Папярэдні',
  /** Label for action that replaces the node's value in the current version with its latest value in the upstream version */
  'divergence.action.takeFromUpstream.label': 'Скапіяваць з базы',
  /** Verb to describe the node's value changed */
  'divergence.effect.changed': 'зменены',
  /** Summary of the change that occurred */
  'divergence.effect.summary': '{{title}} {{effect}} у версіі {{versionName}}',
  /** Description of the position of the current divergence being inspected, compared to the total count of divergences */
  'divergence.pagination': undefined, // '{{position}} of {{count}}'
  /** Label for divergences in multiple nodes */
  'divergence.unresolved-divergence_few': undefined, // '{{count}} unresolved changes in {{versionName}} version'
  /** Label for divergences in multiple nodes */
  'divergence.unresolved-divergence_many': undefined, // '{{count}} unresolved changes in {{versionName}} version'
  /** Label for divergence in a single node */
  'divergence.unresolved-divergence_one': 'Неразгледжаная змена ў версіі {{versionName}}',
  /** Label for divergences in multiple nodes */
  'divergence.unresolved-divergence_other': undefined, // '{{count}} unresolved changes in {{versionName}} version'

  /** --- Document inventory --- */
  /** The label for the button that opens the document group inventory */
  'document-group-inventory.action.manage-versions': 'Кіраваць версіямі',
  /**
   * The label used in the feedback dialog asking how easy the document group inventory is to use
   * @deprecated no longer in use
   */
  'document-group-inventory.feedback.sentiment-label':
    'Наколькі лёгка або цяжка карыстацца новай версіяй інвентара?',
  /** The question in the version inventory's feedback dialog in a studio without Content Variants */
  'document-group-inventory.feedback.versions-sentiment-label': undefined, // 'How easy or difficult is it to create and manage document versions?'
  /** The title of the version inventory's feedback dialog in a studio without Content Variants */
  'document-group-inventory.feedback.versions-title': undefined, // 'Share feedback with Sanity on versions'
  /** The label for the input that filters the variants in the document group inventory */
  'document-group-inventory.filter-string.label': 'Фільтраваць {{subject}}',
  /** The title of the document group inventory panel, in its header */
  'document-group-inventory.panel-title': undefined, // 'Document inventory'
  /** The document inventory title (singular) */
  'document-group-inventory.title': undefined, // '{{count}} {{subject}}'
  /** The document inventory title (plural) */
  'document-group-inventory.title_few': undefined, // '{{count}} {{subject}}'
  /** The document inventory title (plural) */
  'document-group-inventory.title_many': undefined, // '{{count}} {{subject}}'
  /** The document inventory title (plural) */
  'document-group-inventory.title_one': '{{count}} {{subject}}',
  /** The document inventory title (plural) */
  'document-group-inventory.title_other': undefined, // '{{count}} {{subject}}'
  /** The label text that indicates an item in the document group inventory is currently being viewed */
  'document-group-inventory.viewing-item-label': 'прагляд',

  /** --- Document group --- */
  /** The label given to a document group's base variant */
  'document-group.base-variant': 'Усе карыстальнікі (па змаўчанні)',
  /** The button in the inventory's action bar that clears the selection */
  'document-group.clear-selection': undefined, // 'Clear'
  /** The text of the actions that open the variant creation form and confirm the creation */
  'document-group.create-variant': 'Стварыць варыянт',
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
  'document-group.delete.cancel-button.text': 'Адмяніць',
  /** Used in `document-group.delete.cdr-summary.title` */
  'document-group.delete.cdr-summary.document-count_few': undefined, // '{{count}} documents'
  /** Used in `document-group.delete.cdr-summary.title` */
  'document-group.delete.cdr-summary.document-count_many': undefined, // '{{count}} documents'
  /** Used in `document-group.delete.cdr-summary.title` */
  'document-group.delete.cdr-summary.document-count_one': '1 дакумент',
  /** Used in `document-group.delete.cdr-summary.title` */
  'document-group.delete.cdr-summary.document-count_other': undefined, // '{{count}} documents'
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'document-group.delete.cdr-summary.subtitle_few': undefined, // 'Datasets: {{datasets}}'
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'document-group.delete.cdr-summary.subtitle_many': undefined, // 'Datasets: {{datasets}}'
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'document-group.delete.cdr-summary.subtitle_one': 'Dataset: {{datasets}}',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'document-group.delete.cdr-summary.subtitle_other': undefined, // 'Datasets: {{datasets}}'
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'document-group.delete.cdr-summary.subtitle_unavailable_few': undefined, // 'Unavailable datasets'
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'document-group.delete.cdr-summary.subtitle_unavailable_many': undefined, // 'Unavailable datasets'
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'document-group.delete.cdr-summary.subtitle_unavailable_one': 'Недаступны dataset',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'document-group.delete.cdr-summary.subtitle_unavailable_other': undefined, // 'Unavailable datasets'
  /** The text that appears in the title `<summary>` that includes the list of CDRs (plural) */
  'document-group.delete.cdr-summary.title_few': undefined, // '{{documentCount}} in {{count}} datasets'
  /** The text that appears in the title `<summary>` that includes the list of CDRs (plural) */
  'document-group.delete.cdr-summary.title_many': undefined, // '{{documentCount}} in {{count}} datasets'
  /** The text that appears in the title `<summary>` that includes the list of CDRs (singular) */
  'document-group.delete.cdr-summary.title_one': '{{documentCount}} у іншым dataset',
  /** The text that appears in the title `<summary>` that includes the list of CDRs (plural) */
  'document-group.delete.cdr-summary.title_other': undefined, // '{{documentCount}} in {{count}} datasets'
  /** Appears when hovering over the copy button to copy */
  'document-group.delete.cdr-table.copy-id-button.tooltip': 'Скапіяваць ID у буфер абмену',
  /** The header for the dataset column in the list of cross-dataset references found */
  'document-group.delete.cdr-table.dataset.label': 'Dataset',
  /** The header for the document ID column in the list of cross-dataset references found */
  'document-group.delete.cdr-table.document-id.label': 'ID дакумента',
  /** The toast title when the copy button has been clicked but copying failed */
  'document-group.delete.cdr-table.id-copied-toast.title-failed':
    'Не ўдалося скапіяваць ID дакумента',
  /** The header for the project ID column in the list of cross-dataset references found */
  'document-group.delete.cdr-table.project-id.label': 'ID праекта',
  /** The label given to the delete action */
  'document-group.delete.confirm-button.text': undefined, // 'Delete'
  /** The message shown after deletion fails */
  'document-group.delete.error.message':
    'Падчас спробы выдаліць гэты дакумент узнікла памылка. Звычайна гэта азначае, што існуюць іншыя дакументы, якія спасылаюцца на яго.',
  /** Shown if there are references to other documents but the user does not have the permission to see the relevant document IDs */
  'document-group.delete.other-reference-count.title_few': undefined, // '{{count}} other references not shown'
  /** Shown if there are references to other documents but the user does not have the permission to see the relevant document IDs */
  'document-group.delete.other-reference-count.title_many': undefined, // '{{count}} other references not shown'
  /** Shown if there are references to other documents but the user does not have the permission to see the relevant document IDs */
  'document-group.delete.other-reference-count.title_one': '1 іншая спасылка не паказана',
  /** Shown if there are references to other documents but the user does not have the permission to see the relevant document IDs */
  'document-group.delete.other-reference-count.title_other': undefined, // '{{count}} other references not shown'
  /** Text in the tooltip of this component if hovering over the info icon */
  'document-group.delete.other-reference-count.tooltip':
    'Мы не можам адлюстраваць метаданыя для гэтых спасылак з-за адсутнасці токена доступу для звязаных dataset.',
  /** Appears when unable to render a document preview in the referring document list */
  'document-group.delete.preview-item.preview-unavailable.subtitle': 'ID: {{documentId}}',
  /** Appears when unable to render a document preview in the referring document list */
  'document-group.delete.preview-item.preview-unavailable.title': 'Папярэдні прагляд недаступны',
  /** Tells the user the count of how many other referring documents there are before listing them. (plural) */
  'document-group.delete.referring-document-count.text_few': undefined, // '{{count}} documents refer to “<DocumentTitle/>”'
  /** Tells the user the count of how many other referring documents there are before listing them. (plural) */
  'document-group.delete.referring-document-count.text_many': undefined, // '{{count}} documents refer to “<DocumentTitle/>”'
  /** Tells the user the count of how many other referring documents there are before listing them. (singular) */
  'document-group.delete.referring-document-count.text_one':
    '1 дакумент спасылаецца на «<DocumentTitle/>»',
  /** Tells the user the count of how many other referring documents there are before listing them. (plural) */
  'document-group.delete.referring-document-count.text_other': undefined, // '{{count}} documents refer to “<DocumentTitle/>”'
  /** Describes the list of documents that refer to the one trying to be deleted (delete) */
  'document-group.delete.referring-documents-descriptor.text':
    'Магчыма, вы не зможаце выдаліць «<DocumentTitle/>», таму што наступныя дакументы спасылаюцца на яго:',
  /** Header of the delete dialog. `count` controls pluralization; `subject` is a translated noun (see `document-group.subject.*`) (plural) */
  'document-group.delete.title_few': undefined, // 'Delete {{count}} {{subject}}'
  /** Header of the delete dialog. `count` controls pluralization; `subject` is a translated noun (see `document-group.subject.*`) (plural) */
  'document-group.delete.title_many': undefined, // 'Delete {{count}} {{subject}}'
  /** Header of the delete dialog. `count` controls pluralization; `subject` is a translated noun (see `document-group.subject.*`) (singular) */
  'document-group.delete.title_one': 'Выдаліць {{count}} {{subject}}',
  /** Header of the delete dialog. `count` controls pluralization; `subject` is a translated noun (see `document-group.subject.*`) (plural) */
  'document-group.delete.title_other': undefined, // 'Delete {{count}} {{subject}}'
  /** The label for the action that clears every selected variant in the document group inventory */
  'document-group.deselect-all': undefined, // 'Deselect all'
  /** An audience row in the versions flyout, detail: when the audience was last edited, for one that was never published ("edited 2 hr ago") */
  'document-group.flyout.audience.detail.edited': undefined, // 'edited {{date}}'
  /** An audience row in the versions flyout, detail: the unscheduled release the audience is waiting in, for one that was never published */
  'document-group.flyout.audience.detail.in-release': undefined, // 'in {{releaseTitle}}'
  /** An audience row in the versions flyout, detail: how many other releases the audience is in (plural) */
  'document-group.flyout.audience.detail.more-releases_few': undefined, // '+{{count}} releases'
  /** An audience row in the versions flyout, detail: how many other releases the audience is in (plural) */
  'document-group.flyout.audience.detail.more-releases_many': undefined, // '+{{count}} releases'
  /** An audience row in the versions flyout, detail: how many other releases the audience is in (singular) */
  'document-group.flyout.audience.detail.more-releases_one': undefined, // '+{{count}} release'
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
  'document-group.flyout.avatars.other_few': undefined, // '{{displayName}} and {{count}} others are editing'
  /** Tooltip and accessible name of the avatars on a row of the versions flyout: more than one person is editing that audience. `count` is the number of other people (plural) */
  'document-group.flyout.avatars.other_many': undefined, // '{{displayName}} and {{count}} others are editing'
  /** Tooltip and accessible name of the avatars on a row of the versions flyout: more than one person is editing that audience. `count` is the number of other people (singular) */
  'document-group.flyout.avatars.other_one': undefined, // '{{displayName}} and {{count}} other are editing'
  /** Tooltip and accessible name of the avatars on a row of the versions flyout: more than one person is editing that audience. `count` is the number of other people (plural) */
  'document-group.flyout.avatars.other_other': undefined, // '{{displayName}} and {{count}} others are editing'
  /** The count at the end of the versions flyout's last row, when the flyout lists only its first audiences: how many it does not show */
  'document-group.flyout.footer.hidden-count': undefined, // '+{{count}}'
  /** The accessible name of that count (plural) */
  'document-group.flyout.footer.hidden-count.aria-label_few': undefined, // '{{count}} more'
  /** The accessible name of that count (plural) */
  'document-group.flyout.footer.hidden-count.aria-label_many': undefined, // '{{count}} more'
  /** The accessible name of that count (singular) */
  'document-group.flyout.footer.hidden-count.aria-label_one': undefined, // '{{count}} more'
  /** The accessible name of that count (plural) */
  'document-group.flyout.footer.hidden-count.aria-label_other': undefined, // '{{count}} more'
  /** The last row of the versions flyout on a document list row, when the inventory has more than the flyout shows: opens the document group inventory */
  'document-group.flyout.manage-all-versions': undefined, // 'Manage all versions'
  /** Accessible name of the versions flyout on a document list row */
  'document-group.flyout.title': undefined, // 'Versions'
  /** Accessible summary of a search result's or reference preview's status marks, while the document group inventory is enabled (several versions) */
  'document-group.marks.label_few': undefined, // '{{count}} versions'
  /** Accessible summary of a search result's or reference preview's status marks, while the document group inventory is enabled (several versions) */
  'document-group.marks.label_many': undefined, // '{{count}} versions'
  /** Accessible summary of a search result's or reference preview's status marks, while the document group inventory is enabled (one version) */
  'document-group.marks.label_one': undefined, // '{{count}} version'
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
  /** The number of variants currently selected in the document group inventory */
  'document-group.selected-count': undefined, // '{{count}} selected'
  /** Last line of the document versions popover, counting the versions it does not list (plural) */
  'document-group.status.more_few': undefined, // 'and {{count}} more versions'
  /** Last line of the document versions popover, counting the versions it does not list (plural) */
  'document-group.status.more_many': undefined, // 'and {{count}} more versions'
  /** Last line of the document versions popover, counting the versions it does not list (singular) */
  'document-group.status.more_one': undefined, // 'and {{count}} more version'
  /** Last line of the document versions popover, counting the versions it does not list (plural) */
  'document-group.status.more_other': undefined, // 'and {{count}} more versions'
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (plural) */
  'document-group.subject.variant_few': undefined, // 'variants'
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (plural) */
  'document-group.subject.variant_many': undefined, // 'variants'
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (singular) */
  'document-group.subject.variant_one': 'варыянт',
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (plural) */
  'document-group.subject.variant_other': undefined, // 'variants'
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (plural) */
  'document-group.subject.version_few': undefined, // 'versions'
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (plural) */
  'document-group.subject.version_many': undefined, // 'versions'
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (singular) */
  'document-group.subject.version_one': 'версія',
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (plural) */
  'document-group.subject.version_other': undefined, // 'versions'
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
  'document-group.version.presence_few': undefined, // '{{names}} have this version open'
  /** Accessible name of the avatars on a version row in the document group inventory, naming the people who have that version open (plural) */
  'document-group.version.presence_many': undefined, // '{{names}} have this version open'
  /** Accessible name of the avatars on a version row in the document group inventory, naming the people who have that version open (singular) */
  'document-group.version.presence_one': undefined, // '{{names}} has this version open'
  /** Accessible name of the avatars on a version row in the document group inventory, naming the people who have that version open (plural) */
  'document-group.version.presence_other': undefined, // '{{names}} have this version open'
  /** The label text that indicates a version in the document group is served for the selected perspective and variant */
  'document-group.version.served': undefined, // 'Served'
  /** The label text that indicates a base version in the document group is served because the selected variant has no version */
  'document-group.version.served-instead': undefined, // 'Served instead'
  /** The tooltip for the badges that indicate which version in the document group is served for the selected perspective and variant */
  'document-group.version.served.tooltip': undefined, // 'A visitor matching the selected perspective will see this version.'

  /** Label to show in the document footer indicating the creation date of the document */
  'document-status.created': 'Створана {{date}}',
  /** Label to show in the document status indicating the date of the status */
  'document-status.date': '{{date}}',
  /** Label to show in the document footer indicating the last edited date of the document */
  'document-status.edited': 'Адрэдагавана {{date}}',
  /** Label to show in the document footer status line when a document was last published */
  'document-status.last-published': 'Апублікавана апошні раз',
  /** Label to show in the document footer indicating the document is not published*/
  'document-status.not-published': 'Не апублікавана',
  /** Label to show in the document footer indicating the published date of the document */
  'document-status.published': 'Апублікавана {{date}}',
  /** Label to show in document versions status for a published (non-live-edit) document */
  'document-status.published-at': 'Апублікавана {{date}}',
  /** Label to show in the document footer indicating the revision from date of the document */
  'document-status.revision-from': 'Рэвізія з <em>{{date}}</em>',
  /** Label to show in the document footer indicating that the revision was not found */
  'document-status.revision-not-found': 'Рэвізія не знойдзена',
  /** Accessible label of the outline diamond on a document list row: the document has no version for the selected variant, so its status marks describe the Default version. `variant` is the variant's title */
  'document-status.variant-mark.no-version': undefined, // 'No {{variant}} version, showing Default'
  /** Accessible label of the filled diamond on a document list row: the status marks describe the document's version for the selected variant. `variant` is the variant's title */
  'document-status.variant-mark.version': undefined, // '{{variant}} version'

  /** Toast description shown when saving changes is taking longer than expected */
  'document-store.slow-commit.description': 'Вашы змены ўсё яшчэ захоўваюцца.',
  /** Toast title shown when saving changes is taking longer than expected */
  'document-store.slow-commit.title': 'Захаванне займае больш часу, чым чакалася',

  /**
   * Toast description shown when a document's initial value could not be
   * resolved. Includes the underlying error message.
   */
  'document.initial-value.error.description':
    'Дакумент адкрыўся з пустым значэннем. {{errorMessage}}',
  /** Toast title shown when a document's initial value could not be resolved */
  'document.initial-value.error.title': 'Не ўдалося вызначыць пачатковае значэнне',
  /** Label to indicate that a document type was not found */
  'document.type.not-found': 'Тып дакумента "{{type}}" не знойдзены',

  /** Error message shown when an action cannot be performed */
  'errors.unable-to-perform-action': 'Немагчыма выканаць гэта дзеянне',

  /** The value of the <code>_key</code> property must be a unique string. */
  'form.error.duplicate-keys-alert.details.additional-description':
    'Значэнне ўласцівасці <code>_key</code> павінна быць унікальным радком.',
  /** This usually happens when items are created using an API client, and the <code>_key</code> property of each elements has been generated non-uniquely. */
  'form.error.duplicate-keys-alert.details.description':
    'Гэта звычайна адбываецца, калі элементы ствараюцца з дапамогай API-кліенту, і ўласцівасць <code>_key</code> кожнага элемента была створана неўнікальна.',
  /** Developer info */
  'form.error.duplicate-keys-alert.details.title': 'Інфармацыя для распрацоўшчыкаў',
  /** Generate unique keys */
  'form.error.duplicate-keys-alert.generate-button.text': 'Генераваць унікальныя ключы',
  /** Several items in this list share the same identifier (key). Every item must have an unique identifier. */
  'form.error.duplicate-keys-alert.summary':
    'Некалькі элементаў у гэтым спісе маюць аднолькавы ідэнтыфікатар (ключ). Кожны элемент павінен мець унікальны ідэнтыфікатар.',
  /** Non-unique keys */
  'form.error.duplicate-keys-alert.title': 'Неўнікальныя ключы',
  /** Error text shown when a field with a given name cannot be found in the schema or is conditionally hidden but explicitly told to render  */
  'form.error.field-not-found':
    'Поле "{{fieldName}}" не знойдзена сярод членаў – праверце, ці ёсць яно вызначана ў схеме і ці не было ўмоўна схавана.',
  /** Add missing keys */
  'form.error.missing-keys-alert.add-button.text': 'Дадаць адсутнічаючыя ключы',
  /** The value of the <code>_key</code> property must be a unique string. */
  'form.error.missing-keys-alert.details.additional-description':
    'Значэнне ўласцівасці <code>_key</code> павінна быць унікальным радком.',
  /** This usually happens when items are created using an API client, and the <code>_key</code> property has not been included. */
  'form.error.missing-keys-alert.details.description':
    'Гэта звычайна адбываецца, калі элементы ствараюцца з дапамогай кліента API, і ўласцівасць <code>_key</code> не была ўключана.',
  /** Developer info */
  'form.error.missing-keys-alert.details.title': 'Інфармацыя для распрацоўшчыкаў',
  /** Some items in the list are missing their keys. This must be fixed in order to edit the list. */
  'form.error.missing-keys-alert.summary':
    'У некаторых элементах спіса адсутнічаюць ключы. Гэта павінна быць выпраўлена для рэдагавання спіса.',
  /** Missing keys */
  'form.error.missing-keys-alert.title': 'Адсутныя ключы',
  /** This usually happens when items are created using an API client, or when a custom input component has added invalid data to the list. */
  'form.error.mixed-array-alert.details.description':
    'Гэта звычайна адбываецца, калі элементы ствараюцца з дапамогай API-кліенту, альбо калі карыстацкі кампанент уводу дадаў няправільныя дадзеныя ў спіс.',
  /** Developer info */
  'form.error.mixed-array-alert.details.title': 'Інфармацыя для распрацоўшчыкаў',
  /**  Remove non-object values */
  'form.error.mixed-array-alert.remove-button.text': "Выдаліць неаб'ектныя значэнні",
  /** Some items in this list are not objects. This must be fixed in order to edit the list. */
  'form.error.mixed-array-alert.summary':
    "Некаторыя элементы ў гэтым спісе не з'яўляюцца аб'ектамі. Гэта павінна быць выпраўлена для рэдагавання спіса.",
  /** Invalid list values */
  'form.error.mixed-array-alert.title': 'Няправільныя значэнні спіса',
  /** Error text shown when form is unable to find an array item at a given indexed path */
  'form.error.no-array-item-at-index':
    'Элемент масіва па індэксе <code>{{index}}</code> не знойдзены па шляху <code>{{path}}</code>',
  /** Error text shown when form is unable to find an array item at a given keyed path */
  'form.error.no-array-item-at-key':
    'Элемент масіва з `_key` <code>"{{key}}"</code> не знойдзены па шляху <code>{{path}}</code>',
  /** The title above the error call stack output related to the crash */
  'form.error.unhandled-runtime-error.call-stack.title': 'Стэк выклікаў:',
  /** The title above the error component stack provided by React's underlying ErrorBoundary component */
  'form.error.unhandled-runtime-error.component-stack.title': 'Стэк кампанентаў:',
  /** The error message for the unhandled error that crashed the Input component during render */
  'form.error.unhandled-runtime-error.error-message': 'Памылка: {{message}}',
  /** The title for the error card rendered inside a field in place of a crashing input */
  'form.error.unhandled-runtime-error.title': 'Некантралюемая памылка часу выканання',
  /** Tooltip / accessible label for the field actions overflow menu button */
  'form.field.actions-menu.title': 'Дзеянні з полем',
  /** Form field deprecated label */
  'form.field.deprecated-label': 'састарэлы',
  /** Fallback title shown above field if it has no defined title */
  'form.field.untitled-field-label': 'Без назвы',
  /** Accessibility label for the icon that indicates the field has a validation error */
  'form.validation.has-error-aria-label': 'Ёсць памылка',
  /** Accessibility label for the icon that indicates the field has validation information */
  'form.validation.has-info-aria-label': 'Ёсць інфармацыя',
  /** Accessibility label for the icon that indicates the field has a validation warning */
  'form.validation.has-warning-aria-label': 'Ёсць папярэджанне',
  'form.validation.summary.errors-count_few': undefined, // '{{count}} errors'
  'form.validation.summary.errors-count_many': undefined, // '{{count}} errors'
  /** Text shown when summarizing validation information, when the field has one or more errors */
  'form.validation.summary.errors-count_one': '{{count}} памылка',
  'form.validation.summary.errors-count_other': undefined, // '{{count}} errors'
  'form.validation.summary.warnings-count_few': undefined, // '{{count}} warnings'
  'form.validation.summary.warnings-count_many': undefined, // '{{count}} warnings'
  /** Text shown when summarizing validation information, when the field has one or more warnings */
  'form.validation.summary.warnings-count_one': '{{count}} папярэджанне',
  'form.validation.summary.warnings-count_other': undefined, // '{{count}} warnings'

  'free-trial.tooltip.days-count_few': undefined, // '{{count}} days left in trial'
  'free-trial.tooltip.days-count_many': undefined, // '{{count}} days left in trial'
  /** Tooltip for free trial navbar button indicating remaining days */
  'free-trial.tooltip.days-count_one': '{{count}} дзён засталося ў пробным перыядзе',
  'free-trial.tooltip.days-count_other': undefined, // '{{count}} days left in trial'
  /** Tooltip for free trial navbar button, once trial has ended */
  'free-trial.tooltip.trial-finished': 'Абнавіце ваш праект',

  /**
   * Label for "contact sales" call to action
   * These are titles for fallback links in the event the help & resources endpoint isn't able to be fetched
   */
  'help-resources.action.contact-sales': 'Звязацца з аддзелам продажаў',
  /**
   * Label for "help and support" call to action
   * These are titles for fallback links in the event the help & resources endpoint isn't able to be fetched
   */
  'help-resources.action.help-and-support': 'Дапамога і падтрымка',
  /**
   * Label for "join our community" call to action
   * These are titles for fallback links in the event the help & resources endpoint isn't able to be fetched
   */
  'help-resources.action.join-our-community': 'Далучайцеся да нашай супольнасці',
  /** Information for what the latest sanity version is */
  'help-resources.latest-sanity-version': 'Апошняя версія - {{latestVersion}}',
  /** Text for link to register a studio */
  'help-resources.register-studio': 'Зарэгістраваць студыю',
  /** Explains the command in the dialog that "Register studio" opens */
  'help-resources.register-studio-dialog.description': undefined, // 'Run this command from the studio\'s project folder. It registers the studio with your project, adds it to Dashboard, and deploys its schema.'
  /** Link to the docs from the dialog that "Register studio" opens */
  'help-resources.register-studio-dialog.learn-more': undefined, // 'Learn about registering studios'
  /** Title of the dialog that "Register studio" opens */
  'help-resources.register-studio-dialog.title': undefined, // 'Register this studio'
  /** Name of the sanity studio */
  'help-resources.studio': 'Sanity Studio',
  /** Menu item for registered studios (i.e. copies app id) */
  'help-resources.studio-app-id': 'ID прыкладання',
  /** Menu item for reloading Studio to update */
  'help-resources.studio-auto-update-now': 'Перазагрузіце, каб абнавіць да версіі v{{newVersion}}',
  /** Information for what studio version the current studio is running */
  'help-resources.studio-version': 'Версія Sanity Studio {{studioVersion}}',
  /** Subtitle for the studio version menu item when the running or pinned version is deprecated */
  'help-resources.studio-version-deprecated': undefined, // 'v{{version}} is deprecated'
  /** Title for help and resources menus */
  'help-resources.title': 'Дапамога і рэсурсы',
  /** Label for studio's which are up to date */
  'help-resources.up-to-date': 'Актуальная версія',
  /** Version text */
  'help-resources.version': 'v{{version}}',

  /** Accessibility label for the close button of the incoming references inspector */
  'incoming-references.close-button-aria-label': undefined, // 'Close incoming references'
  /**Incoming references inspector title */
  'incoming-references.title': 'Уваходныя спасылкі',

  /** Text for button to cancel an ongoing upload */
  'input.files.common.cancel-upload': 'Адмяніць загрузку',
  /** Text for menuitem upload button default asset source */
  'input.files.common.upload-placeholder.file-input-button.default-source.badge': 'Па змаўчанні',
  /** Text for file input button in upload placeholder */
  'input.files.common.upload-placeholder.file-input-button.text': 'Загрузіць',
  /** Uploading <FileName/> */
  'input.files.common.upload-progress': 'Загрузка <FileName/>',
  /** The referenced document cannot be opened, because the URL failed to be resolved */
  'input.reference.document-cannot-be-opened.failed-to-resolve-url':
    'Гэты дакумент немагчыма адкрыць (немагчыма вызначыць URL да Studio)',

  /** Label for adding item after a specific array item */
  'inputs.array.action.add-after': 'Дадаць элемент пасля',
  /** Label for adding item before a specific array item */
  'inputs.array.action.add-before': 'Дадаць элемент перад',
  /** Label for adding array item action when the schema allows for only one schema type */
  'inputs.array.action.add-item': 'Дадаць элемент',
  /**
   * Label for adding one array item action when the schema allows for multiple schema types,
   * eg. will prompt the user to select a type once triggered
   */
  'inputs.array.action.add-item-select-type': 'Дадаць элемент...',
  /** Label for copying an array item  */
  'inputs.array.action.copy': 'Капіяваць',
  /** Array drag handle button tooltip */
  'inputs.array.action.drag.tooltip': 'Цягніце для змянення парадку',
  /** Label for duplicating an array item  */
  'inputs.array.action.duplicate': 'Дубляваць',
  /** Label for editing the item of a specific type, eg "Edit Person" */
  'inputs.array.action.edit': 'Рэдагаваць {{itemTypeTitle}}',
  /** Tooltip text explaining why adding items is disabled when array max is reached */
  'inputs.array.action.max-reached': 'Дасягнута максімальная колькасць элементаў',
  /** Label for removing an array item action  */
  'inputs.array.action.remove': 'Выдаліць',
  /** Label for removing action when an array item has an error  */
  'inputs.array.action.remove-invalid-item': 'Выдаліць',
  /** Label for expanding a collapsed array to show every item */
  'inputs.array.action.show-all-items_few': undefined, // 'Show all {{count}} items'
  /** Label for expanding a collapsed array to show every item */
  'inputs.array.action.show-all-items_many': undefined, // 'Show all {{count}} items'
  /** Label for expanding a collapsed array to show every item */
  'inputs.array.action.show-all-items_one': undefined, // 'Show 1 item'
  /** Label for expanding a collapsed array to show every item */
  'inputs.array.action.show-all-items_other': undefined, // 'Show all {{count}} items'
  /** Label for collapsing an expanded array back to a limited number of items */
  'inputs.array.action.show-fewer-items': undefined, // 'Show fewer items'
  /** Label for viewing the item of a specific type, eg "View Person" */
  'inputs.array.action.view': 'Праглядзець {{itemTypeTitle}}',
  /** Error description for the array item tooltip that explains that the current item can still be moved or deleted but not edited since the schema definition is not found */
  'inputs.array.error.can-delete-but-no-edit-description':
    'Вы можаце перамяшчаць або выдаляць гэты элемент, але яго немагчыма рэдагаваць, паколькі апісанне схемы для яго тыпу нідзе не знойдзена.',
  /** Error description for toast when array could not resolve the initial value */
  'inputs.array.error.cannot-resolve-initial-value-description': undefined, // 'Unable to resolve initial value for type: {{schemaTypeTitle}}: {{errorMessage}}.'
  /** Error label for toast when array could not resolve the initial value */
  'inputs.array.error.cannot-resolve-initial-value-title':
    'Немагчыма вызначыць пачатковае значэнне для тыпу: {{schemaTypeTitle}}: {{errorMessage}}.',
  /** Error label for toast when trying to upload multiple array items of a type that cannot be converted to array */
  'inputs.array.error.cannot-upload-unable-to-convert_few': undefined, // 'The following items can\'t be uploaded because there\'s no known conversion from content types to array item:'
  /** Error label for toast when trying to upload multiple array items of a type that cannot be converted to array */
  'inputs.array.error.cannot-upload-unable-to-convert_many': undefined, // 'The following items can\'t be uploaded because there\'s no known conversion from content types to array item:'
  /** Error label for toast when trying to upload one array item of a type that cannot be converted to array */
  'inputs.array.error.cannot-upload-unable-to-convert_one':
    'Наступны элемент нельга загрузіць, таму што няма вядомага пераўтварэння з тыпу кантэнту ў элемент масіва:',
  /** Error label for toast when trying to upload multiple array items of a type that cannot be converted to array */
  'inputs.array.error.cannot-upload-unable-to-convert_other': undefined, // 'The following items can\'t be uploaded because there\'s no known conversion from content types to array item:'
  /** Error description for the array item tooltip that explains that the current type item is not valid for the list  */
  'inputs.array.error.current-schema-not-declare-description':
    'Бягучая схема не дэкларуе элементы тыпу <code>{{typeName}}</code> як дапушчальныя для гэтага спісу. Гэта можа азначаць, што тып быў выдалены як дапушчальны тып элемента, альбо хтосьці іншы дадаў яго да сваёй лакальнай схемы, якая яшчэ не разгорнута.',
  /** Error description to show how the item is being represented in the json format */
  'inputs.array.error.json-representation-description': 'JSON-прадстаўленне гэтага элемента:',
  /** Error description for the array item tooltip that explains what the error means with more context */
  'inputs.array.error.type-is-incompatible-prompt':
    'Элемент тыпу <code>{{typeName}}</code> не дапушчальны для гэтага спісу',
  /** Error title for when an item type within an array input is incompatible, used in the tooltip */
  'inputs.array.error.type-is-incompatible-title': 'Чаму гэта адбываецца?',
  /** Error label for unexpected errors in the Array Input */
  'inputs.array.error.unexpected-error': 'Нечаканая памылка: {{error}}',
  /** Label for the array insert menu all items filter  */
  'inputs.array.insert-menu.filter.all-items': 'Усе',
  /** Label for when the array insert menu search shows no items */
  'inputs.array.insert-menu.search.no-results': 'Элементы не знойдзены',
  /** Placeholder for the array insert menu search field */
  'inputs.array.insert-menu.search.placeholder': 'Пошук',
  /** Tooltip for the array insert menu grid view toggle */
  'inputs.array.insert-menu.toggle-grid-view.tooltip': 'Пераключыць рэжым сеткі',
  /** Tooltip for the array insert menu list view toggle */
  'inputs.array.insert-menu.toggle-list-view.tooltip': 'Пераключыць рэжым спісу',
  /** Label for when the array input doesn't have any items */
  'inputs.array.no-items-label': 'Няма элементаў',
  /** Label for read only array fields */
  'inputs.array.read-only-label': 'Гэта поле толькі для чытання',
  /** Label for when the array input is resolving the initial value for the item */
  'inputs.array.resolving-initial-value': 'Вызначэнне пачатковага значэння…',
  /** Tooltip content when boolean input is disabled */
  'inputs.boolean.disabled': 'Адключана',
  /** Warning label when selected datetime is in the past */
  'inputs.dateTime.past-date-warning': 'Выберыце дату ў будучыні.',
  /** Placeholder value for datetime input */
  'inputs.datetime.placeholder': 'напр. {{example}}',
  /** Acessibility label for button to open file options menu */
  'inputs.file.actions-menu.file-options.aria-label': 'Адкрыць меню опцый файла',
  /** Unknown member kind: `{{kind}}` */
  'inputs.file.error.unknown-member-kind': 'Невядомы тып элемента: {{kind}}',
  /** The value of this field is not a valid file. Resetting this field will let you choose a new file. */
  'inputs.file.invalid-file-warning.description':
    "Значэнне гэтага поля не з'яўляецца сапраўдным файлам. Скіданне гэтага поля дазволіць вам выбраць новы файл.",
  /** Reset value */
  'inputs.file.invalid-file-warning.reset-button.text': 'Скінуць значэнне',
  /** Invalid file value */
  'inputs.file.invalid-file-warning.title': 'Недапушчальнае значэнне файла',
  /** The upload could not be completed at this time. */
  'inputs.file.upload-failed.description': 'Загрузка не можа быць завершана ў гэты час.',
  /** Upload failed */
  'inputs.file.upload-failed.title': 'Загрузка не атрымалася',
  /** Private access policy badge label */
  'inputs.files.common.access-policy.private.label': 'Прыватны актыў',
  /** Private access policy badge tooltip */
  'inputs.files.common.access-policy.private.tooltip': 'Доступ да CDN абмежаваны падпісанымі URL',
  /** Clear field */
  'inputs.files.common.actions-menu.clear-field.label': 'Ачысціць поле',
  /** Copy URL */
  'inputs.files.common.actions-menu.copy-url.label': 'Капіяваць URL',
  /** Download */
  'inputs.files.common.actions-menu.download.label': 'Спампаваць',
  /** The URL is copied to the clipboard */
  'inputs.files.common.actions-menu.notification.url-copied': 'URL скапіраваны ў буфер абмену',
  /** Open in source */
  'inputs.files.common.actions-menu.open-in-source.label': 'Адкрыць у {{sourceName}}',
  /** Replace */
  'inputs.files.common.actions-menu.replace.label': 'Замяніць',
  /** Upload */
  'inputs.files.common.actions-menu.upload.label': 'Загрузіць',
  /** Drop to upload */
  'inputs.files.common.drop-message.drop-to-upload': 'Пакіньце, каб загрузіць',
  /** Drop to upload `{{count}}` files */
  'inputs.files.common.drop-message.drop-to-upload-multi_few': undefined, // 'Drop to upload {{count}} files'
  /** Drop to upload `{{count}}` files */
  'inputs.files.common.drop-message.drop-to-upload-multi_many': undefined, // 'Drop to upload {{count}} files'
  /** Drop to upload `{{count}}` file */
  'inputs.files.common.drop-message.drop-to-upload-multi_one':
    'Пакіньце, каб загрузіць {{count}} файл',
  /** Drop to upload `{{count}}` files */
  'inputs.files.common.drop-message.drop-to-upload-multi_other': undefined, // 'Drop to upload {{count}} files'
  /** Can't upload any of these files here */
  'inputs.files.common.drop-message.drop-to-upload.no-accepted-file-message_few': undefined, // 'Can\'t upload any of these files here'
  /** Can't upload any of these files here */
  'inputs.files.common.drop-message.drop-to-upload.no-accepted-file-message_many': undefined, // 'Can\'t upload any of these files here'
  /** Can't upload this file here */
  'inputs.files.common.drop-message.drop-to-upload.no-accepted-file-message_one':
    'Немагчыма загрузіць гэты файл тут',
  /** Can't upload any of these files here */
  'inputs.files.common.drop-message.drop-to-upload.no-accepted-file-message_other': undefined, // 'Can\'t upload any of these files here'
  /** `{{count}}` files can't be uploaded here */
  'inputs.files.common.drop-message.drop-to-upload.rejected-file-message_few': undefined, // '{{count}} files can\'t be uploaded here'
  /** `{{count}}` files can't be uploaded here */
  'inputs.files.common.drop-message.drop-to-upload.rejected-file-message_many': undefined, // '{{count}} files can\'t be uploaded here'
  /** `{{count}}` file can't be uploaded here */
  'inputs.files.common.drop-message.drop-to-upload.rejected-file-message_one':
    '{{count}} файл нельга загрузіць тут',
  /** `{{count}}` files can't be uploaded here */
  'inputs.files.common.drop-message.drop-to-upload.rejected-file-message_other': undefined, // '{{count}} files can\'t be uploaded here'
  'inputs.files.common.placeholder.cannot-upload-some-files_few': undefined, // 'Cannot upload {{count}} files'
  'inputs.files.common.placeholder.cannot-upload-some-files_many': undefined, // 'Cannot upload {{count}} files'
  /** Cannot upload `{{count}}` files */
  'inputs.files.common.placeholder.cannot-upload-some-files_one': 'Немагчыма загрузіць файл',
  'inputs.files.common.placeholder.cannot-upload-some-files_other': undefined, // 'Cannot upload {{count}} files'
  /** Drag or paste type here */
  'inputs.files.common.placeholder.drag-or-paste-to-upload_file':
    'Перацягніце або ўстаўце файл тут',
  /** Drag or paste image here */
  'inputs.files.common.placeholder.drag-or-paste-to-upload_image':
    'Перацягніце або ўстаўце малюнак тут',
  /** Drop to upload file */
  'inputs.files.common.placeholder.drop-to-upload_file': 'Пакіньце, каб загрузіць файл',
  /** Drop to upload image */
  'inputs.files.common.placeholder.drop-to-upload_image': 'Пакіньце, каб загрузіць малюнак',
  /** Read only */
  'inputs.files.common.placeholder.read-only': 'Толькі для чытання',
  /** Select asset source destination for files to upload */
  'inputs.files.common.placeholder.select-asset-source-upload-destination': 'Загрузіць файлы ў:',
  /** Can't upload files here */
  'inputs.files.common.placeholder.upload-not-supported': 'Немагчыма загрузіць файлы тут',
  /** Clear upload */
  'inputs.files.common.stale-upload-warning.clear': 'Ачысціць загрузку',
  /** An upload has made no progress for at least `{{staleThresholdMinutes}}` minutes and likely got interrupted. You can safely clear the incomplete upload and try uploading again. */
  'inputs.files.common.stale-upload-warning.description':
    'Загрузка не рухалася прынамсі {{staleThresholdMinutes}} хвілін і, верагодна, была перапынена. Вы можаце бяспечна ачысціць незавершаную загрузку і паспрабаваць загрузіць зноў.',
  /** Incomplete upload */
  'inputs.files.common.stale-upload-warning.title': 'Незавершаная загрузка',
  /** Select file */
  'inputs.files.select-dialog.title': 'Выбраць файл для «{{targetTitle}}»',
  /** Tooltip text for action to crop image */
  'inputs.image.actions-menu.crop-image-tooltip': 'Абрэзаць малюнак',
  /** Accessibility label for button to open image edit dialog */
  'inputs.image.actions-menu.edit-details.aria-label': 'Адкрыць дыялог рэдагавання малюнка',
  /** Accessibility label for button to open image options menu */
  'inputs.image.actions-menu.options.aria-label': 'Адкрыць меню опцый малюнка',
  /** Cannot upload this file here */
  'inputs.image.drag-overlay.cannot-upload-here': 'Немагчыма загрузіць гэты файл тут',
  /** Drop image to upload */
  'inputs.image.drag-overlay.drop-to-upload-image': 'Пакіньце малюнак, каб загрузіць',
  /** This field is read only */
  'inputs.image.drag-overlay.this-field-is-read-only': 'Гэта поле толькі для чытання',
  /** Image could not be loaded due to possible access restrictions */
  'inputs.image.error.possible-access-restriction':
    'Не ўдалося загрузіць малюнак. Гэта можа быць звязана з абмежаваннямі доступу.',
  /** Unknown member kind: `{{kind}}` */
  'inputs.image.error.unknown-member-kind': 'Невядомы тып элемента: {{kind}}',
  /** Edit hotspot and crop */
  'inputs.image.hotspot-dialog.title': 'Рэдагаваць гарачую кропку і абрэзаць',
  /** The value of this field is not a valid image. Resetting this field will let you choose a new image. */
  'inputs.image.invalid-image-warning.description':
    "Значэнне гэтага поля не з'яўляецца сапраўдным малюнкам. Скід гэтага поля дазволіць вам выбраць новы малюнак.",
  /** Reset value */
  'inputs.image.invalid-image-warning.reset-button.text': 'Скінуць значэнне',
  /** Invalid image value */
  'inputs.image.invalid-image-warning.title': 'Несапраўднае значэнне малюнка',
  /** Preview of uploaded image */
  'inputs.image.preview-uploaded-image': 'Папярэдні прагляд загружанага малюнка',
  /** Select image */
  'inputs.image.select-dialog.title': 'Выбраць малюнак для «{{targetTitle}}»',
  /** The upload could not be completed at this time. */
  'inputs.image.upload-error.description': 'Загрузка не можа быць завершана ў цяперашні час.',
  /** Upload failed */
  'inputs.image.upload-error.title': 'Загрузка не атрымалася',
  /** Adjust the rectangle to crop image. Adjust the circle to specify the area that should always be visible. */
  'inputs.imagetool.description':
    'Наладзьце прамавугольнік для абразання малюнка. Наладзьце кола, каб вызначыць абласць, якая павінна заўсёды заставацца бачнай.',
  /** Error: `{{errorMessage}}` */
  'inputs.imagetool.load-error': 'Памылка: {{errorMessage}}',
  /** Hotspot & Crop */
  'inputs.imagetool.title': 'Hotspot & Crop',
  /** Warnings displayed to developers when using the crop/hotspot tool on vector images, notifying them that crops/hotspot are not respected when serving the image in vector format. For the crop/hotspot to apply, images must be served in a raster format such as JPG or PNG, by appending eg `fm=jpg` to the image url, or calling `format('jpg')` if using `@sanity/image-url` */
  'inputs.imagetool.vector-warning.developer-info':
    "Сістэма кіравання актывамі не падтрымлівае гарачыя кропкі і абразанне для вектарных фарматаў. Каб уключыць гарачыя кропкі і абразанне, вывядзіце гэты малюнак у любы з падтрымліваемых растравых фарматаў. Напрыклад: <code>fm=jpg</code> у <ImageUrlDocumentationLink>URL малюнка</ImageUrlDocumentationLink> або выклічыце <code>.format('png')</code> з <ImageUrlPackageDocumentationLink>@sanity/image-url</ImageUrlPackageDocumentationLink>.",
  /** See developer info */
  'inputs.imagetool.vector-warning.expand-developer-info':
    'Глядзець інфармацыю для распрацоўшчыкаў',
  /** Gotcha: Serving vector images with hotspot and crop from the Sanity Image API */
  'inputs.imagetool.vector-warning.title':
    'Увага: Гарачыя кропкі і абразанне могуць не быць прымененыя да гэтага малюнка, дзе ён прадстаўлены.',
  /** Convert to `{{targetType}}` */
  'inputs.invalid-value.convert-button.text': 'Канвертаваць у {{targetType}}',
  /** The current value (<code>`{{actualType}}`</code>) */
  'inputs.invalid-value.current-type': 'Бягучае значэнне (<code>{{actualType}}</code>)',
  /** The property value is stored as a value type that does not match the expected type. */
  'inputs.invalid-value.description':
    'Значэнне ўласцівасці захоўваецца ў выглядзе тыпу значэння, які не адпавядае чаканаму тыпу.',
  /** The value of this property must be of type <code>`{{validType}}`</code> according to the schema. */
  'inputs.invalid-value.details.description':
    'Значэнне гэтай уласцівасці павінна быць тыпу <code>{{validType}}</code> згодна схеме.',
  /** Only the following types are valid here according to schema: */
  'inputs.invalid-value.details.multi-type-description':
    "Толькі наступныя тыпы з'яўляюцца сапраўднымі тут згодна схеме:",
  /** Mismatching value types typically occur when the schema has recently been changed. */
  'inputs.invalid-value.details.possible-reason':
    'Несупадзенне тыпаў значэнняў звычайна адбываецца, калі схема нядаўна была зменена.',
  /** Developer info */
  'inputs.invalid-value.details.title': 'Інфармацыя для распрацоўшчыкаў',
  /** -- Invalid Value Input -- */
  /** Reset value */
  'inputs.invalid-value.reset-button.text': 'Скінуць значэнне',
  /** Invalid property value */
  'inputs.invalid-value.title': 'Несапраўднае значэнне ўласцівасці',
  /** Title for the "All fields" field group */
  'inputs.object.field-group-tabs.all-fields-title': 'Усе палі',
  /** Aria label for the "Field groups" select control on smaller screens */
  'inputs.object.field-group-tabs.aria-label': 'Групы палёў',
  /** Text shown in field group select for a group with error validation */
  'inputs.object.field-group-tabs.validation-error': 'памылка',
  /** Text shown in field group select for a group with info validation */
  'inputs.object.field-group-tabs.validation-info': 'інфармацыя',
  /** Text shown in field group select for a group with warning validation */
  'inputs.object.field-group-tabs.validation-warning': 'папярэджанне',
  /** Read-only field description */
  'inputs.object.unknown-fields.read-only.description':
    'Гэта поле <strong>толькі для чытання</strong> згодна схеме дакумента і не можа быць выключана. Калі вы хочаце мець магчымасць выключыць гэта ў Studio, пераканайцеся, што вы выдалілі поле <code>readOnly</code> з ахопнага тыпу ў схеме.',
  /** Fallback description shown when the unknown reference preview cannot be loaded */
  'inputs.object.unknown-fields.reference.preview.unavailable':
    'Не ўдалося загрузіць папярэдні прагляд для спасылкі «{{documentId}}».',
  /** Remove field */
  'inputs.object.unknown-fields.remove-field-button.text': 'Выдаліць поле',
  'inputs.object.unknown-fields.warning.description_few': undefined, // 'Encountered {{count}} fields that are not defined in the schema.'
  'inputs.object.unknown-fields.warning.description_many': undefined, // 'Encountered {{count}} fields that are not defined in the schema.'
  /** Encountered `{{count}}` fields that are not defined in the schema. */
  'inputs.object.unknown-fields.warning.description_one':
    'Выяўлена поле, якое не вызначана ў схеме.',
  'inputs.object.unknown-fields.warning.description_other': undefined, // 'Encountered {{count}} fields that are not defined in the schema.'
  'inputs.object.unknown-fields.warning.details.description_few': undefined, // 'These fields are not defined in the document’s schema, which could mean that the field definitions have been removed or that someone else has added them to their own local project and have not deployed their changes yet.'
  'inputs.object.unknown-fields.warning.details.description_many': undefined, // 'These fields are not defined in the document’s schema, which could mean that the field definitions have been removed or that someone else has added them to their own local project and have not deployed their changes yet.'
  /** Detailed description of unknown field warning */
  'inputs.object.unknown-fields.warning.details.description_one':
    'Гэта поле не вызначана ў схеме, што можа азначаць, што апісанне поля было выдаленае, альбо хтосьці іншы дадаў яго да свайго лакальнага праекта і яшчэ не разгарнуў свае змены.',
  'inputs.object.unknown-fields.warning.details.description_other': undefined, // 'These fields are not defined in the document’s schema, which could mean that the field definitions have been removed or that someone else has added them to their own local project and have not deployed their changes yet.'
  /** Developer info */
  'inputs.object.unknown-fields.warning.details.title': 'Інфармацыя для распрацоўшчыкаў',
  'inputs.object.unknown-fields.warning.title_few': undefined, // 'Unknown fields found'
  'inputs.object.unknown-fields.warning.title_many': undefined, // 'Unknown fields found'
  /** Unknown field found */
  'inputs.object.unknown-fields.warning.title_one': 'Знойдзена невядомае поле',
  'inputs.object.unknown-fields.warning.title_other': undefined, // 'Unknown fields found'
  /** Collapse the editor to save screen space  */
  'inputs.portable-text.action.collapse-editor': 'Згарнуць рэдактар',
  /** Aria label for action to edit an existing annotation */
  'inputs.portable-text.action.edit-annotation-aria-label': 'Рэдагаваць анатацыю',
  /** Expand the editor to give more editing space */
  'inputs.portable-text.action.expand-editor': 'Разгарнуць рэдактар',
  /** Label label for action to insert a block of a given type (`{{typeName}}`) */
  'inputs.portable-text.action.insert-block': 'Уставіць {{typeName}}',
  /** Accessibility label for action to insert a block of a given type (`{{typeName}}`) */
  'inputs.portable-text.action.insert-block-aria-label': 'Уставіць {{typeName}} (блок)',
  /** Label for action to insert an inline object of a given type (`{{typeName}}`) */
  'inputs.portable-text.action.insert-inline-object': 'Уставіць {{typeName}}',
  /** Accessibility label for action to insert an inline object of a given type (`{{typeName}}`) */
  'inputs.portable-text.action.insert-inline-object-aria-label': 'Уставіць {{typeName}} (у лінію)',
  /** Aria label for action to remove an annotation */
  'inputs.portable-text.action.remove-annotation-aria-label': 'Выдаліць анатацыю',
  /** Label for activate on focus with context of click and not focused */
  'inputs.portable-text.activate-on-focus-message_click': 'Націсніце, каб актываваць',
  /** Label for activate on focus with context of click and focused */
  'inputs.portable-text.activate-on-focus-message_click-focused':
    'Націсніце або націсніце прастору, каб актываваць',
  /** Label for activate on focus with context of tap and not focused */
  'inputs.portable-text.activate-on-focus-message_tap': 'Націсніце, каб актываваць',
  /** Aria label for the annotation object */
  'inputs.portable-text.annotation-aria-label': "Аб'ект анатацыі",
  /** Title for dialog that allows editing an annotation */
  'inputs.portable-text.annotation-editor.title': 'Рэдагаваць {{schemaType}}',
  /** Title of the default "link" annotation */
  'inputs.portable-text.annotation.link': 'Спасылка',
  /** Aria label for the block object */
  'inputs.portable-text.block.aria-label': "Аб'ект блока",
  /** Label for action to edit a block item, in the case where it is editable */
  'inputs.portable-text.block.edit': 'Рэдагаваць',
  /** Accessibility label for the button that opens the actions menu on blocks */
  'inputs.portable-text.block.open-menu-aria-label': 'Адкрыць меню',
  /** Label for action to open a reference, in the case of block-level reference types */
  'inputs.portable-text.block.open-reference': 'Адкрыць спасылку',
  /** Label for action to remove a block item */
  'inputs.portable-text.block.remove': 'Выдаліць',
  /** Label for action to view a block item, in the case where it is read-only and thus cannot be edited */
  'inputs.portable-text.block.view': 'Праглядзець',
  /** Title of the "code" decorator */
  'inputs.portable-text.decorator.code': 'Код',
  /** Title of the "em" (emphasis) decorator */
  'inputs.portable-text.decorator.emphasis': 'Курсіў',
  /** Title of the "strike-through" decorator */
  'inputs.portable-text.decorator.strike-through': 'Перакрэслены',
  /** Title of the "strong" decorator */
  'inputs.portable-text.decorator.strong': 'Тоўсты',
  /** Title of the "underline" decorator */
  'inputs.portable-text.decorator.underline': 'Падкрэслены',
  /** Placeholder text for when the editor is empty */
  'inputs.portable-text.empty-placeholder': 'Пуста',
  /** Aria label for the block object */
  'inputs.portable-text.inline-block.aria-label': "Убудаваны аб'ект",
  /** Label for action to edit an inline object item */
  'inputs.portable-text.inline-object.edit': "Рэдагаваць аб'ект",
  /** Aria label for icon for action to edit an inline object item */
  'inputs.portable-text.inline-object.edit-aria-label': "Рэдагаваць аб'ект",
  /** Label for action to remove an inline object item */
  'inputs.portable-text.inline-object.remove': "Выдаліць аб'ект",
  /** Aria label for icon for action to remove an inline object item */
  'inputs.portable-text.inline-object.remove-aria-label': "Выдаліць аб'ект",
  /** Disclaimer text shown on invalid Portable Text value, when an action is available to unblock the user, but it is not guaranteed to be safe */
  'inputs.portable-text.invalid-value.action-disclaimer':
    'УВАГА: Звычайна можна бяспечна выканаць дзеянне вышэй, але калі ў вас ёсць сумневы, звяжыцеся з адказнымі за канфігурацыю вашай студыі.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` has a child with key `{{childKey}}` of type `{{childType}}` which is not allowed by the schema definition */
  'inputs.portable-text.invalid-value.disallowed-child-type.action': "Выдаліце аб'ект",
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` has a child with key `{{childKey}}` of type `{{childType}}` which is not allowed by the schema definition */
  'inputs.portable-text.invalid-value.disallowed-child-type.description':
    'Даччына з ключом {{childKey}} блока з ключом <code>{{key}}</code> мае тып <code>{{childType}}</code>, які не дазволены схемай.',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` has a type (`{{typeName}}`) that is not an allowed block type for this field */
  'inputs.portable-text.invalid-value.disallowed-type.action': 'Выдаліце блок',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` has a type (`{{typeName}}`) that is not an allowed block type for this field */
  'inputs.portable-text.invalid-value.disallowed-type.description':
    'Блок з ключом <code>{{key}}</code> мае тып <code>{{typeName}}</code>, які не дазволены схемай.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` contains no children */
  'inputs.portable-text.invalid-value.empty-children.action': 'Уставіце пусты тэкставы спан',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` contains no children */
  'inputs.portable-text.invalid-value.empty-children.description':
    'Тэкставы блок з ключом <code>{{key}}</code> не мае тэкставых спанаў.',
  /** Label for the button to ignore invalid values in the Portable Text editor */
  'inputs.portable-text.invalid-value.ignore-button.text': 'Ігнараваць',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` has a `_type` property that is set to `block`, but the block type defined in schema has a different name (`{{expectedTypeName}}`) */
  'inputs.portable-text.invalid-value.incorrect-block-type.action':
    'Выкарыстоўвайце тып <code>{{expectedTypeName}}</code>',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` has a `_type` property that is set to `block`, but the block type defined in schema has a different name (`{{expectedTypeName}}`) */
  'inputs.portable-text.invalid-value.incorrect-block-type.description':
    'Блок з ключом <code>{{key}}</code> мае няправільнае імя тыпу. Згодна схеме, яно павінна быць <code>{{expectedTypeName}}</code>.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` has a span with key `{{childKey}}` that has a missing or invalid `text` property */
  'inputs.portable-text.invalid-value.invalid-span-text.action':
    'Усталяваць пустое значэнне тэксту',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` has a span with key `{{childKey}}` that has a missing or invalid `text` property */
  'inputs.portable-text.invalid-value.invalid-span-text.description':
    'Спан з ключом {{childKey}} блока з ключом <code>{{key}}</code> адсутнічае або мае няправільную <code>text</code> уласцівасць.',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` is missing a `_type` property, but seems to be a block of type `{{expectedTypeName}}` */
  'inputs.portable-text.invalid-value.missing-block-type.action':
    'Выкарыстоўвайце тып <code>{{expectedTypeName}}</code>',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` is missing a `_type` property, but seems to be a block of type `{{expectedTypeName}}` */
  'inputs.portable-text.invalid-value.missing-block-type.description':
    'Блок з ключом <code>{{key}}</code> не мае імя тыпу. Згодна схеме, яно павінна быць <code>{{expectedTypeName}}</code>.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` has a child at `{{index}}` which is missing `_key` property */
  'inputs.portable-text.invalid-value.missing-child-key.action': 'Прызначце выпадковы ключ',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` has a child at `{{index}}` which is missing `_key` property */
  'inputs.portable-text.invalid-value.missing-child-key.description':
    'Даччына на пазіцыі <code>{{index}}</code> блока з ключом <code>{{key}}</code> не мае <code>_key</code> уласцівасць.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` has a child with key `{{childKey}}` which is missing a `_type` property */
  'inputs.portable-text.invalid-value.missing-child-type.action': "Выдаліце аб'ект",
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` has a child with key `{{childKey}}` which is missing a `_type` property */
  'inputs.portable-text.invalid-value.missing-child-type.description':
    'Даччына з ключом {{childKey}} блока з ключом <code>{{key}}</code> не мае <code>_type</code> уласцівасць.',
  /** Action presented when the Portable Text field value is invalid, when child at `{{index}}` is missing the required `_key` property */
  'inputs.portable-text.invalid-value.missing-key.action': 'Прызначце выпадковы ключ',
  /** Text explaining that the Portable Text field value is invalid, when child at `{{index}}` is missing the required `_key` property */
  'inputs.portable-text.invalid-value.missing-key.description':
    'Блок на пазіцыі <code>{{index}}</code> не мае патрабаванай <code>_key</code> уласцівасць.',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` has a missing or invalid `children` property */
  'inputs.portable-text.invalid-value.missing-or-invalid-children.action': 'Выдаліце блок',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` has a missing or invalid `children` property */
  'inputs.portable-text.invalid-value.missing-or-invalid-children.description':
    'Тэкставы блок з ключом <code>{{key}}</code> мае няправільную або не мае ўвогуле уласцівасць `children`.',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` has a missing or invalid `markDefs` property */
  'inputs.portable-text.invalid-value.missing-or-invalid-markdefs.action': 'Дадайце уласцівасць',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` has a missing or invalid `markDefs` property */
  'inputs.portable-text.invalid-value.missing-or-invalid-markdefs.description':
    'Тэкставы блок з ключом <code>{{key}}</code> мае няправільную або не мае ўвогуле уласцівасць `markDefs`.',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` is missing a `_type` property  */
  'inputs.portable-text.invalid-value.missing-type.action': 'Выдаліце блок',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` is missing a `_type` property  */
  'inputs.portable-text.invalid-value.missing-type.description':
    'Блок з ключом <code>{{key}}</code> не мае імя тыпу.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` contains a non-object child at index `{{index}}` */
  'inputs.portable-text.invalid-value.non-object-child.action': 'Выдаліць элемент',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` contains a non-object child at index `{{index}}` */
  'inputs.portable-text.invalid-value.non-object-child.description':
    "Дачка ў індэксе <code>{{index}}</code> блока з ключом <code>{{key}}</code> не з'яўляецца аб'ектам.",
  /** Action presented when the Portable Text field value is invalid, when the Portable Text field is not an array, or the array is empty */
  'inputs.portable-text.invalid-value.not-an-array.action': 'Ачысціць значэнне',
  /** Text explaining that the Portable Text field value is invalid, when the Portable Text field is not an array, or the array is empty */
  'inputs.portable-text.invalid-value.not-an-array.description':
    'Значэнне павінна быць масівам блокаў Portable Text або не вызначана.',
  /** Action presented when the Portable Text field value is invalid, when child at `{{index}}` is not an object */
  'inputs.portable-text.invalid-value.not-an-object.action': 'Выдаліць элемент',
  /** Text explaining that the Portable Text field value is invalid, when child at `{{index}}` is not an object */
  'inputs.portable-text.invalid-value.not-an-object.description':
    "Элемент у <code>{{index}}</code> не з'яўляецца аб'ектам,.",
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` contains marks (`{{orphanedMarks}}`) that are not supported by the current schema */
  'inputs.portable-text.invalid-value.orphaned-marks.action': 'Выдаліць недазволеныя маркіроўкі',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` contains marks (`{{orphanedMarks}}`) that are not supported by the current schema */
  'inputs.portable-text.invalid-value.orphaned-marks.description':
    'Тэкставы блок з ключом <code>{{key}}</code> змяшчае маркіроўкі <code>({{orphanedMarks, list}})</code>, якія не дазволены схемай.',
  /** Title for the alert indicating that the Portable Text field has an invalid value */
  'inputs.portable-text.invalid-value.title': 'Несапраўднае значэнне Portable Text',
  /** Title of "bulleted" list type */
  'inputs.portable-text.list-type.bullet': 'Спіс з маркерамі',
  /** Title of numbered list type */
  'inputs.portable-text.list-type.number': 'Нумараваны спіс',
  /** Title of the "h1" block style */
  'inputs.portable-text.style.h1': 'Загаловак 1',
  /** Title of the "h2" block style */
  'inputs.portable-text.style.h2': 'Загаловак 2',
  /** Title of the "h3" block style */
  'inputs.portable-text.style.h3': 'Загаловак 3',
  /** Title of the "h4" block style */
  'inputs.portable-text.style.h4': 'Загаловак 4',
  /** Title of the "h5" block style */
  'inputs.portable-text.style.h5': 'Загаловак 5',
  /** Title of the "h6" block style */
  'inputs.portable-text.style.h6': 'Загаловак 6',
  /** Title shown when multiple blocks of varying styles is selected */
  'inputs.portable-text.style.multiple': 'Некалькі',
  /** Title of fallback when no style is given for a block */
  'inputs.portable-text.style.none': 'Без стылю',
  /** Title of the "normal" block style */
  'inputs.portable-text.style.normal': 'Звычайны',
  /** Title of the "quote" block style */
  'inputs.portable-text.style.quote': 'Цытата',
  /** Label for the table lane that appends a column */
  'inputs.portable-text.table.add-column': 'Дадаць слупок у канцы',
  /** Label for the table lane that appends a row */
  'inputs.portable-text.table.add-row': 'Дадаць радок у канцы',
  /** Aria label for a table column's drag/select handle */
  'inputs.portable-text.table.column-handle': 'Маркер слупка',
  /** Label for the trash chip that deletes the selected column */
  'inputs.portable-text.table.delete-column': 'Выдаліць слупок',
  /** Label for the trash chip that deletes the selected row */
  'inputs.portable-text.table.delete-row': 'Выдаліць радок',
  /** Label for the table menu item that deletes the table */
  'inputs.portable-text.table.delete-table': 'Выдаліць табліцу',
  /** Label for the table menu's header row toggle */
  'inputs.portable-text.table.header-row': 'Загаловачны радок',
  /** Aria label for the dots that insert a row or column at a boundary */
  'inputs.portable-text.table.insert-here': 'Уставіць тут',
  /** Aria label for the table menu button */
  'inputs.portable-text.table.menu-aria-label': 'Параметры табліцы',
  /** Aria label for a table row's drag/select handle */
  'inputs.portable-text.table.row-handle': 'Маркер радка',
  /** Label for the table menu item that selects the whole table */
  'inputs.portable-text.table.select-table': 'Выбраць табліцу',
  /** Tooltip on text whose annotation type is not defined in the schema */
  'inputs.portable-text.unknown-value.annotation': undefined, // 'Annotation not defined in the schema: {{name}}'
  /** Tooltip on a block whose list type is not defined in the schema */
  'inputs.portable-text.unknown-value.list-item': undefined, // 'List type not defined in the schema: {{name}}'
  /** Tooltip on text carrying a mark that is not defined in the schema */
  'inputs.portable-text.unknown-value.mark': undefined, // 'Mark not defined in the schema: {{name}}'
  /** Tooltip on a block whose style is not defined in the schema */
  'inputs.portable-text.unknown-value.style': undefined, // 'Style not defined in the schema: {{name}}'
  /** Label for action to clear the current value of the reference field */
  'inputs.reference.action.clear': 'Ачысціць',
  /** Label for action to copy the current item (used within arrays) */
  'inputs.reference.action.copy': 'Капіяваць',
  /** Label for action to create a new document from the reference input */
  'inputs.reference.action.create-new-document': 'Стварыць',
  /** Label for action to create a new document from the reference input, when there are multiple templates or document types to choose from */
  'inputs.reference.action.create-new-document-select': 'Стварыць…',
  /** Label for action to duplicate the current item to a new item (used within arrays) */
  'inputs.reference.action.duplicate': 'Дубляваць',
  /** Label for action that opens the referenced document in a new tab */
  'inputs.reference.action.open-in-new-tab': 'Адкрыць у новай укладцы',
  /** Label for action to remove the reference from an array */
  'inputs.reference.action.remove': 'Выдаліць',
  /** Label for action to replace the current value of the field */
  'inputs.reference.action.replace': 'Замяніць',
  /** Label for action to cancel a previously initiated replace action  */
  'inputs.reference.action.replace-cancel': 'Адмяніць замену',
  /** The cross-dataset reference field currently has a reference, but the feature has been disabled since it was created. This explains what can/cannot be done in its current state. */
  'inputs.reference.cross-dataset.feature-disabled-actions':
    'Вы ўсё яшчэ можаце ачысціць існуючую спасылку ў гэтым полі, але яе нельга змяніць на іншы дакумент, пакуль функцыя адключана.',
  /** A cross-dataset reference field exists but the feature has been disabled. A <DocumentationLink> component is available. */
  'inputs.reference.cross-dataset.feature-disabled-description':
    'Гэтая функцыя была адключана. Прачытайце як яе ўключыць, у <DocumentationLink>дакументацыі</DocumentationLink>.',
  /** Title for a warning telling the user that the current project does not have the "cross dataset references" feature */
  'inputs.reference.cross-dataset.feature-unavailable-title':
    'Недаступная функцыя: Спасылка паміж наборамі дадзеных',
  /** The cross-dataset reference points to a document with an invalid type  */
  'inputs.reference.cross-dataset.invalid-type':
    'Спасылка на дакумент няправільнага тыпу ({{typeName}}) <JsonValue/>',
  /** The referenced document will open in a new tab (due to external studio) */
  'inputs.reference.document-opens-in-new-tab': 'Гэты дакумент адкрываецца ў новай укладцы',
  /** Error title for when the document is unavailable (for any possible reason) */
  'inputs.reference.error.document-unavailable-title': 'Дакумент недаступны',
  /** Error title for when the referenced document failed to be loaded */
  'inputs.reference.error.failed-to-load-document-title': 'Не ўдалося загрузіць спасыланы дакумент',
  /** Error title for when the reference search returned a document that is not an allowed type for the field */
  'inputs.reference.error.invalid-search-result-type-title':
    'Пошук вярнуў тып, які не з\'яўляецца дапушчальным для гэтай спасылкі: "{{returnedType}}"',
  /** Error description for when the document referenced is not one of the types declared as allowed target types in schema */
  'inputs.reference.error.invalid-type-description':
    'Спасыланы дакумент (<code>{{documentId}}</code>) мае тып <code>{{actualType}}</code>. Згодна схеме, спасыланыя дакументы могуць быць толькі тыпу <AllowedTypes />.',
  /** Error title for when the document referenced is not one of the types declared as allowed target types in schema */
  'inputs.reference.error.invalid-type-title': 'Дакумент няправільнага тыпу',
  /** Error description for when the user does not have permissions to read the referenced document */
  'inputs.reference.error.missing-read-permissions-description':
    'Спасыланы дакумент не можа быць даступны з-за недастатковых правоў',
  /** Error title for when the user does not have permissions to read the referenced document */
  'inputs.reference.error.missing-read-permissions-title': 'Недастатковыя правы',
  /** Error description for when the current reference value points to a document that does not exist (on weak references) */
  'inputs.reference.error.nonexistent-document-description':
    'Спасыланы дакумент не існуе (ID: <code>{{documentId}}</code>). Вы можаце выдаліць спасылку альбо замяніць яе на іншы дакумент.',
  /** Error title for when the current reference value points to a document that does not exist (on weak references) */
  'inputs.reference.error.nonexistent-document-title': 'Не знойдзена',
  /** Label for button that clears the reference when it points to a document that does not exist (on weak references) */
  'inputs.reference.error.nonexistent-document.clear-button-label': 'Ачысціць',
  /** Error title for when the search for a reference failed. Note that the message sent by the backend may not be localized. */
  'inputs.reference.error.search-failed-title': 'Пошук спасылкі не атрымаўся',
  /** Label for when the GDR points to an invalid type  */
  'inputs.reference.global.invalid-type':
    'Дакумент, на які зроблена спасылка, мае няправільны тып ({{typeName}})',
  /** Alternative text for the image shown in cross-dataset reference input */
  'inputs.reference.image-preview-alt-text': 'Папярэдні прагляд малюнка спасыланага дакумента',
  /** Description for alert shown when a reference in a live-edit document is marked as being weak, the referenced document exists, AND the reference is supposed to be have been strengthened on publish */
  'inputs.reference.incomplete-reference.finalize-action-description':
    '<strong>{{referencedDocument}}</strong> апублікаваны і гэтая спасылка цяпер павінна быць завершана.',
  /** Title for alert shown when a reference in a live-edit document is marked as being weak, the referenced document exists, AND the reference is supposed to be have been strengthened on publish */
  'inputs.reference.incomplete-reference.finalize-action-title': 'Завяршыць спасылку',
  /** Description for alert shown when a reference in a live-edit document points to a document that exists and has been published, but the reference is still marked as weak */
  'inputs.reference.incomplete-reference.strengthen-action-description':
    '<strong>{{referencedDocument}}</strong> апублікаваны і гэтая спасылка цяпер павінна быць ператворана ў моцную спасылку.',
  /** Title for alert shown when a reference in a live-edit document points to a document that exists and has been published, but the reference is still marked as weak */
  'inputs.reference.incomplete-reference.strengthen-action-title': 'Ператварыць у моцную спасылку',
  /** Label for button that triggers the action that strengthen a reference */
  'inputs.reference.incomplete-reference.strengthen-button-label': 'Ператварыць у моцную спасылку',
  /** Label for button that triggers a retry attempt for reference metadata  */
  'inputs.reference.metadata-error.retry-button-label': 'Паспрабаваць зноў',
  /** Title for alert shown when reference metadata fails to be loaded */
  'inputs.reference.metadata-error.title': 'Не ўдалося загрузіць метададзеныя спасылкі',
  /** Message shown when no documents were found that matched the given search string */
  'inputs.reference.no-results-for-query': 'Няма вынікаў для <strong>“{{searchTerm}}”</strong>',
  /** Text for tooltip showing when a document was edited, using relative time (eg "how long ago was it edited?") */
  'inputs.reference.preview.edited-at-time': 'Адрэдагавана <RelativeTime/>',
  /** Accessibility label for icon indicating that document does _not_ have any unpublished changes */
  'inputs.reference.preview.has-no-unpublished-changes-aria-label':
    'Няма неапублікаваных рэдагаванняў',
  /** Accessibility label for icon indicating that document has unpublished changes */
  'inputs.reference.preview.has-unpublished-changes-aria-label': 'Адрэдагавана',
  /** Accessibility label for icon indicating that document does _not_ have a published version */
  'inputs.reference.preview.is-not-published-aria-label': 'Не апублікавана',
  /** Accessibility label for icon indicating that document has a published version */
  'inputs.reference.preview.is-published-aria-label': 'Апублікавана',
  /** Text for tooltip indicating that a document has no unpublished edits */
  'inputs.reference.preview.no-unpublished-edits': 'Няма неапублікаваных рэдагаванняў',
  /** Text for tooltip indicating that a document has not yet been published */
  'inputs.reference.preview.not-published': 'Не апублікавана',
  /** Text for tooltip showing when a document was published, using relative time (eg "how long ago was it published?") */
  'inputs.reference.preview.published-at-time': 'Апублікавана <RelativeTime/>',
  /** The referenced document no longer exist and might have been deleted (for weak references) */
  'inputs.reference.referenced-document-does-not-exist':
    'Згаданы дакумент больш не існуе і магчыма быў выдалены (ID дакумента: <code>{{documentId}}</code>).',
  /** The referenced document could not be displayed to the user because of insufficient permissions */
  'inputs.reference.referenced-document-insufficient-permissions':
    'Немагчыма атрымаць доступ да згаданага дакумента з-за недастатковых правоў',
  /** Label for when the reference input is resolving the initial value for an item */
  'inputs.reference.resolving-initial-value': 'Вызначэнне пачатковага значэння…',
  /** Placeholder shown in a reference input with no current value */
  'inputs.reference.search-placeholder': 'Пачніце пісаць, каб знайсці',
  /** Explanation of the consequences of leaving the reference as strong instead of weak */
  'inputs.reference.strength-mismatch.is-strong-consquences':
    'Немагчыма будзе выдаліць дакумент-спасылку без папярэдняга выдалення гэтай спасылкі альбо пераўтварэння яе ў слабую.',
  /** Description for alert shown when a reference is supposed to be weak, but the actual value is strong */
  'inputs.reference.strength-mismatch.is-strong-description':
    'Гэтая спасылка <em>моцная</em>, але згодна з бягучай схемай яна павінна быць <em>слабой</em>.',
  /** Explanation of the consequences of leaving the reference as weak instead of strong */
  'inputs.reference.strength-mismatch.is-weak-consquences':
    'Гэта дазваляе выдаляць згаданы дакумент без папярэдняга выдалення гэтай спасылкі, што пакідае гэта поле са спасылкай на неіснуючы дакумент.',
  /** Description for alert shown when a reference is supposed to be strong, but the actual value is weak */
  'inputs.reference.strength-mismatch.is-weak-description':
    'Гэтая спасылка <em>слабая</em>, але згодна з бягучай схемай яна павінна быць <em>моцнай</em>.',
  /** Label for button that triggers the action that strengthens a reference on strength mismatch */
  'inputs.reference.strength-mismatch.strengthen-button-label': 'Ператварыць у моцную спасылку',
  /** Title for alert shown when a reference is supposed to be weak/strong, but the actual value is the opposite of what it is supposed to be */
  'inputs.reference.strength-mismatch.title': 'Несупадзенне моцнасці спасылкі',
  /** Label for button that triggers the action that weakens a reference on strength mismatch */
  'inputs.reference.strength-mismatch.weaken-button-label': 'Ператварыць у слабую спасылку',
  /** Label for action to clear the current value of the select field */
  'inputs.select.action.clear': 'Ачысціць',
  /** Action message for generating the slug */
  'inputs.slug.action.generate': 'Стварыць',
  /** Loading message for when the input is actively generating a slug */
  'inputs.slug.action.generating': 'Стварэнне…',
  /** Error message for when the source to generate a slug from is missing */
  'inputs.slug.error.missing-source':
    'Крыніца адсутнічае. Праверце крыніцу ў тыпе {{schemaType}} ў схеме',
  /** Placeholder for an empty tag input */
  'inputs.tags.placeholder': 'Увядзіце тэг і націсніце ENTER…',
  /** Placeholder for an empty tag input on touch devices */
  'inputs.tags.placeholder_touch': 'Увядзіце тэг…',
  /** Convert to `{{targetType}}` */
  'inputs.untyped-value.convert-button.text': 'Канвертаваць у {{targetType}}',
  /** Encountered an object value without a <code>_type</code> property. */
  'inputs.untyped-value.description': "Выяўлены аб'ект без уласцівасці <code>_type</code>.",
  /** Either remove the <code>name</code> property of the object declaration, or set <code>_type</code> property on items. */
  'inputs.untyped-value.details.description':
    "Альбо выдаліце уласцівасць <code>name</code> аб'яўлення аб'екта, альбо ўсталюйце уласцівасць <code>_type</code> для элементаў.",
  /** Current value (<code>object</code>): */
  'inputs.untyped-value.details.json-dump-prefix': 'Бягучае значэнне (<code>object</code>):',
  /** The following types are valid here according to schema: */
  'inputs.untyped-value.details.multi-type-description':
    "Наступныя тыпы з'яўляюцца дапушчальнымі згодна схеме:",
  /** Developer info */
  'inputs.untyped-value.details.title': 'Інфармацыя для распрацоўшчыкаў',
  /** Property value missing <code>_type</code> */
  'inputs.untyped-value.title': 'Уласцівасць значэння адсутнічае <code>_type</code>',
  /** Unset value */
  'inputs.untyped-value.unset-item-button.text': 'Скінуць значэнне',
  /** Select video */
  'inputs.video.select-dialog.title': 'Выбраць відэа для «{{targetTitle}}»',

  /** The fallback explanation if no context is provided */
  'insufficient-permissions-message.not-authorized-explanation':
    'У вас няма дазволу на доступ да гэтай функцыі.',
  /** The explanation when unable to create any document at all */
  'insufficient-permissions-message.not-authorized-explanation_create-any-document':
    'У вас няма дазволу на стварэнне дакумента.',
  /** The explanation when unable to create a particular document */
  'insufficient-permissions-message.not-authorized-explanation_create-document':
    'У вас няма дазволу на стварэнне гэтага дакумента.',
  /** The explanation when unable to create a particular type of document */
  'insufficient-permissions-message.not-authorized-explanation_create-document-type':
    'У вас няма дазволу на стварэнне гэтага тыпу дакумента.',
  /** The explanation when unable to create a new reference in a document */
  'insufficient-permissions-message.not-authorized-explanation_create-new-reference':
    'У вас няма дазволу на стварэнне новай спасылкі.',
  /** The explanation when unable to delete a particular document */
  'insufficient-permissions-message.not-authorized-explanation_delete-document':
    'У вас няма дазволу на выдаленне гэтага дакумента.',
  /** The explanation when unable to delete a schedule on scheduled publishing */
  'insufficient-permissions-message.not-authorized-explanation_delete-schedules':
    'У вас няма дазволу на выдаленне раскладаў.',
  /** The explanation when unable to discard changes in a particular document */
  'insufficient-permissions-message.not-authorized-explanation_discard-changes':
    'У вас няма дазволу на адхіленне змен у гэтым дакуменце.',
  /** The explanation when unable to duplicate a particular document */
  'insufficient-permissions-message.not-authorized-explanation_duplicate-document':
    'У вас няма дазволу на дубляванне гэтага дакумента.',
  /** The explanation when unable to edit a schedule on scheduled publishing */
  'insufficient-permissions-message.not-authorized-explanation_edit-schedules':
    'У вас няма дазволу на рэдагаванне раскладаў.',
  /** The explanation when unable to execute a schedule on scheduled publishing */
  'insufficient-permissions-message.not-authorized-explanation_execute-schedules':
    'У вас няма дазволу на выкананне раскладаў.',
  /** The explanation when unable to publish a particular document */
  'insufficient-permissions-message.not-authorized-explanation_publish-document':
    'У вас няма дазволу на публікацыю гэтага дакумента.',
  /** The explanation when unable to unpublish a particular document */
  'insufficient-permissions-message.not-authorized-explanation_unpublish-document':
    'У вас няма дазволу на зняцце з публікацыі гэтага дакумента.',
  /** Appears after the not-authorized message. Lists the current roles. */
  'insufficient-permissions-message.roles': 'Вашыя ролі: <Roles/>',
  /** The title for the insufficient permissions message component */
  'insufficient-permissions-message.title': 'Недастатковыя правы',

  /** Body of the logged-out banner shown above the login form for an unknown reason */
  'login.logged-out.generic': 'Ваш сеанс больш не дзейнічае. Калі ласка, увайдзіце зноў.',
  /** Body of the logged-out banner shown above the login form when the session expired */
  'login.logged-out.session-expired':
    'Тэрмін дзеяння вашага сеансу скончыўся. Калі ласка, увайдзіце зноў.',
  /** Title of the banner shown above the login form after the studio logs the user out */
  'login.logged-out.title': 'Вы выйшлі з сістэмы',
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
  'member-field-error.unexpected-error': 'Нечаканая памылка: {{error}}',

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
    'Ваш браўзер выкарыстоўвае састарэлы пратакол HTTP для зносін з Sanity. Гэта можа прывесці да значнага пагаршэння працы.',
  /** Text for link that takes the user to the Sanity documentation to learn more about the HTTP1 issue */
  'network-check.slow-protocol-warning.learn-more-button.text': 'Даведацца больш',
  /** Tooltip for the link that takes the user to the Sanity documentation about the HTTP1 issue */
  'network-check.slow-protocol-warning.learn-more-button.tooltip': undefined, // 'Opens the Sanity documentation in a new tab'
  /** Text for link that takes the user to the Sanity documentation to learn more about the HTTP1 issue */
  'network-check.slow-protocol-warning.snooze-button.text': 'Не паказваць зноў за гэтую сесію',
  /** Title text for the warning dialog when browser is using HTTP1 to communicate with the Sanity API */
  'network-check.slow-protocol-warning.title': 'У вас уключаны тармазы',

  /** Button label for "Create new document" button */
  'new-document.button': 'Стварыць',
  /**
   * Tooltip message displayed when hovering/activating the "Create new document" action,
   * when there are templates/types available for creation
   */
  'new-document.create-new-document-label': 'Новы дакумент…',
  /** Placeholder for the "filter" input within the new document menu */
  'new-document.filter-placeholder': 'Фільтр',
  /** Loading indicator text within the new document menu */
  'new-document.loading': 'Загрузка…',
  /** Accessibility label for the list displaying options in the new document menu */
  'new-document.new-document-aria-label': 'Новы дакумент',
  /** Message for when there are no document type options in the new document menu */
  'new-document.no-document-types-found': 'Тыпы дакументаў не знойдзены',
  /**
   * Tooltip message displayed when hovering/activating the "Create new document" action,
   * when there are no templates/types to create from
   */
  'new-document.no-document-types-label': 'Няма тыпаў дакументаў',
  /** Message for when no results are found for a specific search query in the new document menu */
  'new-document.no-results': 'Няма вынікаў для <strong>{{searchQuery}}</strong>',
  /** Aria label for the button that opens the "Create new document" popover/dialog */
  'new-document.open-dialog-aria-label': 'Стварыць новы дакумент',
  /** Title for "Create new document" dialog */
  'new-document.title': 'Стварыць новы дакумент',

  /** @deprecated Label for button that will make the browser reload when users' studio version is out-of-date */
  'package-version.new-package-available.reload-button': 'Націсніце, каб перазагрузіць',
  /** @deprecated Title of the alert for studio users when packages in their studio are out-of-date */
  'package-version.new-package-available.title': 'Sanity Studio гатова да абнаўлення!',

  /** Accessible name and tooltip for the button that clears the selected global perspective */
  'perspective.action.clear': undefined, // 'Clear selection'

  /** Label for action to invite members to the current studio project */
  'presence.action.manage-members': 'Кіраванне ўдзельнікамі',
  /** Accessibility label for presence menu button */
  'presence.aria-label': 'Хто тут',
  /** Message description for when no one else is currently present */
  'presence.no-one-else-description': 'Запрасіце людзей у праект, каб бачыць іх статус анлайн.',
  /** Message title for when no one else is currently present */
  'presence.no-one-else-title': 'Тут нікога няма',
  /** Message for when a user is not in a document (displayed in the global presence menu) */
  'presence.not-in-a-document': 'Не ў дакуменце',
  /** Tooltip content text for presence menu button */
  'presence.tooltip-content': 'Хто тут',
  /** Tooltip text for document previews when one user is editing the document in a release */
  'presence.tooltip.one': undefined, // '{{displayName}} is editing this document in the "{{releaseTitle}}" release right now'
  /** Tooltip text for document previews when one user is editing a published or draft document */
  'presence.tooltip.one-without-release': undefined, // '{{displayName}} is editing this document right now'
  /** Tooltip text for document previews when multiple users are editing the document */
  'presence.tooltip.other': undefined, // '{{count}} people are editing this document right now'
  /** Release title used in the document preview presence tooltip when the release has no title */
  'presence.tooltip.untitled-release': undefined, // 'Untitled'

  /** Fallback title shown when a preview does not provide a title */
  'preview.default.title-fallback': 'Без назвы',
  /** Fallback preview value for types that have "no value" (eg null, undefined) */
  'preview.fallback.no-value': '(няма значэння)',
  /** Alternative text for image being shown while image is being uploaded, in previews */
  'preview.image.file-is-being-uploaded.alt-text': 'Малюнак, які зараз загружаецца',

  /** Compact relative time in the past, in days, eg "3 days ago" (plural) */
  'relative-time.compact.days-ago_few': undefined, // '{{count}} days ago'
  /** Compact relative time in the past, in days, eg "3 days ago" (plural) */
  'relative-time.compact.days-ago_many': undefined, // '{{count}} days ago'
  /** Compact relative time in the past, in days, eg "3 days ago" (singular) */
  'relative-time.compact.days-ago_one': undefined, // '{{count}} day ago'
  /** Compact relative time in the past, in days, eg "3 days ago" (plural) */
  'relative-time.compact.days-ago_other': undefined, // '{{count}} days ago'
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
  'relative-time.just-now': 'толькі што',

  /** Action message to add document to new release */
  'release.action.add-to-new-release': 'Дадаць у рэліз',
  /** Action message to add document to release */
  'release.action.add-to-release': 'Дадаць у {{title}}',
  /** Tooltip message for document that is already added to release */
  'release.action.already-exists-in-release': 'Дакумент ужо існуе ў выпуску',
  /** Action message for when document is already in release  */
  'release.action.already-in-release': 'Ужо ў рэлізе {{title}}',
  /** Action message for when you click to view all versions you can copy the current document to */
  'release.action.copy-to': 'Капіяваць версію ў',
  /** Action message for creating new releases */
  'release.action.create-new': 'Новы рэліз',
  /** Description for toast when version creation failed */
  'release.action.create-version.failure': 'Не атрымалася стварыць версію',
  /** Action message for deleting a scheduled publish */
  'release.action.delete-schedule': 'Выдаліць расклад',
  /** Action message for when document is already in release  */
  'release.action.discard-version': 'Адхіліць версію',
  /** Description for toast when version discarding failed */
  'release.action.discard-version.failure': 'Не ўдалося адхіліць версію',
  /** Tooltip/label for the action that opens the release edit dialog on the detail page */
  'release.action.edit-details': 'Рэдагаваць дэталі',
  /** Action message for editing the schedule of a scheduled publish */
  'release.action.edit-schedule': 'Рэдагаваць расклад',
  /** Action message for when a new release is created off an existing version, draft or published document */
  'release.action.new-release': 'Новы Рэліз',
  /** Explanation provided when releases can't be created because the workspace release limit has been reached */
  'release.action.new-release.limit-reached': undefined, // 'This workspace is limited to {{count}} release'
  'release.action.new-release.limit-reached_few': undefined, // 'This workspace is limited to {{count}} releases'
  'release.action.new-release.limit-reached_many': undefined, // 'This workspace is limited to {{count}} releases'
  'release.action.new-release.limit-reached_other': undefined, // 'This workspace is limited to {{count}} releases'
  /** Action message for pausing a scheduled draft so it can be edited */
  'release.action.pause-to-edit': undefined, // 'Pause to edit'
  /** Tooltip message for not having permissions for creating new releases */
  'release.action.permission.error': 'У вас няма дазволу на выкананне гэтай дзеяння',
  /** Action message for running a scheduled draft immediately */
  'release.action.publish-now': 'Апублікаваць зараз',
  /** Error message description for when a version is reverted from being unpublished */
  'release.action.revert-unpublish-version.failure.description':
    'Калі ласка, паспрабуйце яшчэ раз або праверце сваё злучэнне. Дакумент будзе заставацца неапублікаваным пасля выпуску.',
  /** Error message title for when a version is reverted from being unpublished */
  'release.action.revert-unpublish-version.failure.title':
    'Не ўдалося адмяніць наладу на зняццё з публікацыі падчас выпуску.',
  /** Action message description for when a version is reverted from being unpublished */
  'release.action.revert-unpublish-version.success.description':
    'Цяпер вы можаце рэдагаваць гэтую версію.',
  /** Action message title for when a version is reverted from being unpublished */
  'release.action.revert-unpublish-version.success.title':
    'Паспяхова адменена налада на зняцце з публікацыі падчас выпуску.',
  /** Action message for scheduling a paused draft */
  'release.action.schedule-publish': 'Запланаваць публікацыю',
  /** Error message for when a version is set to be unpublished */
  'release.action.unpublish-version.failure':
    'Не ўдалося ўсталяваць версію як неапублікаваную ў рэлізе',
  /** Action message for when a version is set to be unpublished successfully */
  'release.action.unpublish-version.success':
    'Паспяхова ўсталявана <strong>{{title}}</strong> як неапублікаваную ў рэлізе',
  /** Action message for when the view release is pressed */
  'release.action.view-release': 'Прагляд рэлізу',
  /** Action message for when the view scheduled drafts is pressed */
  'release.action.view-scheduled-drafts': 'Прагляд запланаваных чарнавікоў',
  /** Label for banner when release is scheduled */
  'release.banner.scheduled-for-publishing-on': 'Запланавана да публікацыі на {{date}}',
  /** Label for button to show other variants in the document perspective list */
  'release.chip.button.other-variants_few': undefined, // '+{{count}} variants'
  /** Label for button to show other variants in the document perspective list */
  'release.chip.button.other-variants_many': undefined, // '+{{count}} variants'
  /** Label for button to show other variants in the document perspective list */
  'release.chip.button.other-variants_one': '+{{count}} варыянт',
  /** Label for button to show other variants in the document perspective list */
  'release.chip.button.other-variants_other': undefined, // '+{{count}} variants'
  /** Label for button to show other versions in the document perspective list */
  'release.chip.button.other-versions_few': undefined, // '+{{count}} versions'
  /** Label for button to show other versions in the document perspective list */
  'release.chip.button.other-versions_many': undefined, // '+{{count}} versions'
  /** Label for button to show other versions in the document perspective list*/
  'release.chip.button.other-versions_one': '+{{count}} версія',
  /** Label for button to show other versions in the document perspective list */
  'release.chip.button.other-versions_other': undefined, // '+{{count}} versions'
  /** Label for Draft chip in document header */
  'release.chip.draft': 'Чарнавік',
  /** Label for Draft chip in global header */
  'release.chip.global.drafts': 'Чарнавікі',
  /** Label for Published chip in document header */
  'release.chip.published': 'Апублікавана',
  /** Label for tooltip in chip when document is in an archived release */
  'release.chip.tooltip.archived': 'Гэты рэліз архіваваны і не можа быць рэдагаваны.',
  /** Label for tooltip in chip with the created date */
  'release.chip.tooltip.created-date': 'Створана {{date}}',
  /** Label for tooltip in draft chip when it's a live edit document */
  'release.chip.tooltip.draft-disabled.live-edit':
    'Гэты дакумент знаходзіцца ў рэжыме рэдагавання ў рэальным часе, чарнавікі адключаны',
  /** Label for tooltip in chip with the lasted edited date */
  'release.chip.tooltip.edited-date': 'Адрэдагавана {{date}}',
  /** Label for tooltip in chip when document is intended for a future release that hasn't been scheduled */
  'release.chip.tooltip.intended-for-date': 'Прызначана для {{date}}',
  /** Label for tooltip in chip when there is no recent draft edits */
  'release.chip.tooltip.no-edits': 'Няма рэдагаванняў',
  /** Label for tooltip in chip when document isn't published */
  'release.chip.tooltip.not-published': 'Не апублікавана',
  'release.chip.tooltip.other-variants_few': undefined, // '{{count}} variants'
  'release.chip.tooltip.other-variants_many': undefined, // '{{count}} variants'
  'release.chip.tooltip.other-variants_one': 'Адзін варыянт',
  'release.chip.tooltip.other-variants_other': undefined, // '{{count}} variants'
  'release.chip.tooltip.other-versions_few': undefined, // '{{count}} additional versions outside of releases'
  'release.chip.tooltip.other-versions_many': undefined, // '{{count}} additional versions outside of releases'
  'release.chip.tooltip.other-versions_one': 'Адна дадатковая версія па-за рэлізамі',
  'release.chip.tooltip.other-versions_other': undefined, // '{{count}} additional versions outside of releases'
  /** Label for tooltip in chip with the published date */
  'release.chip.tooltip.published-date': 'Апублікавана {{date}}',
  /** Label for tooltip in chip when document is in a release that has been scheduled */
  'release.chip.tooltip.scheduled-for-date': 'Запланавана на {{date}}',
  /** Label for tooltip in scheduled chip without a known date */
  'release.chip.tooltip.unknown-date': 'Невядомая дата',
  /** Label for tooltip on deleted release */
  'release.deleted-tooltip': 'Гэты рэліз быў выдалены',
  /** Title for copying version to a new release dialog */
  'release.dialog.copy-to-release.title': 'Скапіяваць версію ў новы рэліз',
  /** Title for action create a release */
  'release.dialog.create.confirm': 'Стварыць рэліз',
  /** Title for creating releases dialog */
  'release.dialog.create.title': 'Новы рэліз',
  /** Body text when deleting scheduled draft and draft is already up to date */
  'release.dialog.delete-schedule-draft.body-already-current':
    'Выдаліць гэты запланаваны чарнавік? Ваш чарнавік ужо абноўлены.',
  /** Body text when deleting scheduled draft and changes will be saved to draft */
  'release.dialog.delete-schedule-draft.body-will-save-to-draft':
    'Выдаліць гэты запланаваны чарнавік? Вашы змены будуць захаваны ў чарнавіку.',
  /** Body text when deleting scheduled draft with checkbox shown for user choice */
  'release.dialog.delete-schedule-draft.body-with-choice': 'Выдаліць гэты запланаваны чарнавік?',
  /** Confirm button text for deleting a scheduled draft */
  'release.dialog.delete-schedule-draft.confirm': 'Так, выдаліць расклад',
  /** Checkbox label for copying scheduled draft to draft before deletion */
  'release.dialog.delete-schedule-draft.copy-checkbox':
    'Захаваць мае запланаваныя змены, скапіраваўшы іх у чарнавік (рэкамендуецца)',
  /** Explanation text shown when scheduled draft has different changes than current draft */
  'release.dialog.delete-schedule-draft.different-changes-explanation':
    'Ваш запланаваны чарнавік мае іншыя змены, чым ваш бягучы чарнавік.',
  /** Header for the dialog confirming deletion of a scheduled draft */
  'release.dialog.delete-schedule-draft.header': 'Выдаліць запланаваны чарнавік',
  /** Explanation text shown when the current draft could not be read */
  'release.dialog.delete-schedule-draft.unresolved-draft-explanation': undefined, // 'Your current draft could not be loaded. Copying your scheduled changes will overwrite it.'
  /** Explanation text shown when the scheduled draft could not be read */
  'release.dialog.delete-schedule-draft.unresolved-scheduled-draft-explanation': undefined, // 'Your scheduled draft could not be loaded. Copying it could overwrite your draft with the wrong content.'
  /** Body text for change schedule dialog */
  'release.dialog.edit-schedule.body': 'Выберыце новую дату і час для запланаванай публікацыі.',
  /** Confirm button text for change schedule dialog */
  'release.dialog.edit-schedule.confirm': 'Абнавіць расклад',
  /** Header for change schedule dialog */
  'release.dialog.edit-schedule.header': 'Змяніць расклад',
  /** Label for the save action in the edit release dialog */
  'release.dialog.edit.confirm': 'Захаваць',
  /** Field label for the release description in the edit release dialog */
  'release.dialog.edit.description-label': 'Апісанне',
  /** Title for the edit release dialog */
  'release.dialog.edit.title': 'Рэдагаваць рэліз',
  /** Field label for the release title in the edit release dialog */
  'release.dialog.edit.title-label': 'Загаловак',
  /** Body text for the dialog confirming running a scheduled draft immediately */
  'release.dialog.publish-scheduled-draft.body':
    'Вы ўпэўнены, што хочаце апублікаваць гэты запланаваны чарнавік негайна?',
  /** Confirm button text for running a scheduled draft immediately */
  'release.dialog.publish-scheduled-draft.confirm': 'Так, запусціць зараз',
  /** Header for the dialog confirming running a scheduled draft immediately */
  'release.dialog.publish-scheduled-draft.header': 'Апублікаваць чарнавік зараз',
  /** Label for description in tooltip to explain release types */
  'release.dialog.tooltip.description':
    'Прызначаны час рэлізу выкарыстоўваецца для стварэння лепшых папярэдніх праглядаў і падказак аб тым, ці ёсць канфлікты ў дакументах.',
  /** Label for noting that a release time is not final */
  'release.dialog.tooltip.note': 'Вы заўсёды можаце змяніць яго пазней.',
  /** Title for tooltip to explain release time */
  'release.dialog.tooltip.title': 'Прыблізны час рэлізу',
  /** The placeholder text when the release doesn't have a description */
  'release.form.placeholder-describe-release': 'Апішыце рэліз…',
  /** Tooltip for button to hide release visibility */
  'release.layer.hide': 'Схаваць рэліз',
  /** Label for the release menu */
  'release.menu.label': 'Меню выпуску',
  /** Menu item label for scheduled drafts */
  'release.menu.scheduled-drafts': 'Прагляд запланаваных чарнавікоў',
  /** Menu item label for scheduled drafts, in the releases menu of a studio with the variants beta */
  'release.menu.scheduled-drafts-variants': undefined, // 'View scheduled drafts'
  /** Tooltip for the release menu */
  'release.menu.tooltip': 'Дзеянні',
  /** Menu item label for viewing content releases */
  'release.menu.view-releases': 'Прагляд выпускаў кантэнту',
  /** Menu item label for viewing content releases, in the releases menu of a studio with the variants beta */
  'release.menu.view-releases-variants': undefined, // 'View content releases'
  /** Label above a release's title in the navbar perspective chip's tooltip */
  'release.navbar.chip-label.release': undefined, // 'Release'
  /** Label above "Drafts" or "Published" in the navbar perspective chip's tooltip */
  'release.navbar.chip-label.version': undefined, // 'Version'
  /** Label for draft perspective in navbar */
  'release.navbar.drafts': 'Чарнавікі',
  /** Placeholder for the releases perspective filter. */
  'release.navbar.filter-placeholder': undefined, // 'Find a version or release'
  /** Placeholder for the perspective filter in a studio with content releases off, where the menu lists no releases. */
  'release.navbar.filter-placeholder-no-releases': undefined, // 'Search versions…'
  /** Placeholder for the releases perspective filter in a studio with the variants beta. */
  'release.navbar.filter-placeholder-variants': undefined, // 'Search versions and releases…'
  /** Accessible name for the chevron that opens the releases menu */
  'release.navbar.open-releases': undefined, // 'Open releases'
  /** Label for published releases in navbar */
  'release.navbar.published': 'Апублікаваныя',
  /** Tooltip for releases navigation in navbar */
  'release.navbar.tooltip': 'Рэлізы',
  /** Accessible label for the link that opens a release's page from the global perspective menu */
  'release.navbar.view-release-aria-label': undefined, // 'View release {{title}}'
  /** The placeholder text when the release doesn't have a title */
  'release.placeholder-untitled-release': 'Рэліз без назвы',
  /** Description for warning that the published schedule time is in the past */
  'release.schedule-dialog.publish-date-in-past-warning': 'Заплануйце на будучы час і дату.',
  /** Label for date picker when scheduling a release */
  'release.schedule-dialog.select-publish-date-label': 'Апублікаваць у',
  /** The toast description that will be shown when the user has a release perspective which is now archived */
  'release.toast.archived-release.description': 'Гэты рэліз быў адпінены',
  /** The toast title that will be shown when the user has a release perspective which is now archived */
  'release.toast.archived-release.title': "Рэліз '{{title}}' быў архіваваны",
  /** The toast title that will be shown the creating a release fails */
  'release.toast.create-release-error.title': 'Не ўдалося стварыць рэліз',
  /** Error toast for deleting a scheduled draft */
  'release.toast.delete-schedule-draft.error':
    'Не ўдалося выдаліць дакумент запланаванага чарнавіка <strong>{{title}}</strong>: {{error}}',
  /** Success toast for deleting a scheduled draft */
  'release.toast.delete-schedule-draft.success':
    'Дакумент запланаванага чарнавіка <strong>{{title}}</strong> быў выдалены.',
  /** The toast title shown when saving edits to a release's details fails */
  'release.toast.edit-release-error.title': 'Не ўдалося захаваць дэталі рэлізу',
  /** The toast title that will be shown when the user has a release perspective which is now deleted
   * @deprecated – no longer needed
   * */
  'release.toast.not-found-release.title': "Рэліз '{{title}}' не можа быць знойдзены",
  /** Error toast for pausing a scheduled draft */
  'release.toast.pause-scheduled-draft.error':
    'Не ўдалося прыпыніць запланаваны чарнавік дакумента <strong>{{title}}</strong>: {{error}}',
  /** Error toast for running a scheduled publish immediately */
  'release.toast.publish-scheduled-draft.error':
    'Не ўдалося апублікаваць дакумент запланаванага чарнавіка <strong>{{title}}</strong>: {{error}}',
  /** Success toast for running a scheduled publish immediately */
  'release.toast.publish-scheduled-draft.success':
    'Дакумент запланаванага чарнавіка <strong>{{title}}</strong> быў апублікаваны.',
  /** The toast description that will be shown when the user has a release perspective which is now published */
  'release.toast.published-release.description': 'Гэты рэліз быў адпінены',
  /** The toast title that will be shown when the user has a release perspective which is now published */
  'release.toast.published-release.title': "Рэліз '{{title}}' быў апублікаваны",
  /** The toast title shown when a link selects a release in a studio with content releases off. `{{name}}` is the release id from the link */
  'release.toast.releases-off-perspective.title': undefined, // 'Releases are off in this studio, so this link opens without its release'
  /** Error toast for rescheduling a draft */
  'release.toast.reschedule-scheduled-draft.error':
    'Не ўдалося перапланаваць дакумент запланаванага чарнавіка <strong>{{title}}</strong>: {{error}}',
  /** Success toast for rescheduling a draft */
  'release.toast.reschedule-scheduled-draft.success':
    'Дакумент запланаванага чарнавіка <strong>{{title}}</strong> быў перапланаваны.',
  /** Error toast for scheduling a paused draft */
  'release.toast.schedule-publish.error': 'Не ўдалося запланаваць чарнавік: {{error}}',
  /** Success toast for scheduling a paused draft */
  'release.toast.schedule-publish.success': 'Чарнавік запланаваны паспяхова',
  /** The toast title that will be shown when the user has a scheduled draft perspective which is now published */
  'release.toast.scheduled-draft-published.title': 'Запланаваны чарнавік быў апублікаваны',
  /** Label for when a version of a document has already been added to the release */
  'release.tooltip.already-added': 'Версія гэтага дакумента ўжо была дададзена',
  /** Label for when a release is scheduled / scheduling and a user can't add a document version to it */
  'release.tooltip.locked':
    'Гэты рэліз быў запланаваны. Адмяніце планаванне, каб дадаць больш дакументаў.',
  /** Label for the release type 'as soon as possible' */
  'release.type.asap': 'Як мага хутчэй',
  /** Label for the release type 'at time', meaning it's a release with a scheduled date */
  'release.type.scheduled': 'У вызначаны час',
  /** Label for the release type 'undecided' */
  'release.type.undecided': 'Не вызначана',
  /** Tooltip for the dropdown to show all versions of document */
  'release.version-list.tooltip': 'Прагледзець усе версіі дакумента',

  /** Button text for contacting support in the releases misconfiguration dialog */
  'releases.upsell.misconfiguration.contact-support': 'Звярнуцца ў службу падтрымкі',
  /** Header for the releases misconfiguration dialog */
  'releases.upsell.misconfiguration.header': 'Праблема канфігурацыі выпускаў кантэнту',
  /** Message shown in the releases misconfiguration dialog */
  'releases.upsell.misconfiguration.message':
    'Выпускі кантэнту ўключаны для вашага праекта, але ёсць праблема з канфігурацыяй лімітаў выпускаў. Калі ласка, звяжыцеся са службай падтрымкі, каб правільна наладзіць выпускі вашага кантэнту.',

  /** Confirm button text for the schedule publish dialog */
  'schedule-publish-dialog.confirm': 'Запланаваць',
  /** Description for the schedule publish dialog */
  'schedule-publish-dialog.description': 'Выберыце, калі гэты дакумент павінен быць апублікаваны.',
  /** Header for the schedule publish dialog */
  'schedule-publish-dialog.header': 'Запланаваць чарнавік для публікацыі',

  /** Title for a scheduled draft release */
  'scheduled-drafts.release.title': 'Запланаваная публікацыя',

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
  'search.action-open-aria-label': 'Адкрыць пошук',
  /** Action label for adding a search filter */
  'search.action.add-filter': 'Дадаць фільтр',
  /** Action label for clearing search filters */
  'search.action.clear-filters': 'Ачысціць фільтры',
  /** Label for action to clear recent searches */
  'search.action.clear-recent-searches': 'Ачысціць апошнія пошукі',
  /** Accessibility label for action to clear all currently applied document type filters */
  'search.action.clear-type-filters-aria-label': 'Ачысціць абраныя фільтры',
  /** Label for action to clear all currently applied document type filters */
  'search.action.clear-type-filters-label': 'Ачысціць',
  /** Accessibility label for when the search is full screen (on narrow screens) and you want to close the search */
  'search.action.close-search-aria-label': 'Зачыніць пошук',
  /** Accessibility label for filtering by document type */
  'search.action.filter-by-document-type-aria-label': 'Фільтраваць па тыпе дакумента',
  /** Accessibility action label for removing an already applied search filter */
  'search.action.remove-filter-aria-label': 'Выдаліць фільтр',
  /**
   * Text displayed when either no document type(s) have been selected, or we need a fallback,
   * eg "Search for all types".
   */
  'search.action.search-all-types': 'Шукаць усе дакументы',
  /**
   * Text displayed when we are able to determine one or more document types that will be used for
   * searching, and can fit within the space assigned by the design.
   */
  'search.action.search-specific-types': 'Шукаць {{types, list}}',
  /**
   * Text displayed when we are able to determine one or more document types that will be used for
   * searching, but cannot list them all within the space assigned by the design, so we need an
   * additional "and X more" suffix. Allows using pluralization suffixes, eg `_one`, `_other` etc.
   */
  'search.action.search-specific-types-truncated': undefined, // 'Search for {{types, list}} +{{count}} more'
  /** Dialog title for action to select an asset of unknown type */
  'search.action.select-asset': 'Выбраць рэсурс',
  /** Dialog title for action to select a file asset */
  'search.action.select-asset_file': 'Выбраць файл',
  /** Dialog title for action to select an image asset */
  'search.action.select-asset_image': 'Выбраць малюнак',
  /** Accessibility label for when the search is full screen (on narrow screens) and you want to hide filters */
  'search.action.toggle-filters-aria-label_hide': 'Схаваць фільтры',
  /** Accessibility label for when the search is full screen (on narrow screens) and you want to show filters */
  'search.action.toggle-filters-aria-label_show': 'Паказаць фільтры',
  /** Label for when the search is full screen (on narrow screens) and you want to hide filters */
  'search.action.toggle-filters-label_hide': 'Схаваць фільтры',
  /** Label for when the search is full screen (on narrow screens) and you want to show filters */
  'search.action.toggle-filters-label_show': 'Паказаць фільтры',
  /** Tooltip text for the global search button */
  'search.button.tooltip': 'Пошук',
  /**
   * A list of provided types (use `list` formatter preferably).
   */
  'search.document-type-list': '{{types, list}}',
  /**
   * In the context of a list of document types - no filtering selection has been done,
   * thus the default is "all types".
   */
  'search.document-type-list-all-types': 'Усе тыпы',
  /**
   * A list of provided types that has been truncated - more types are included but not displayed,
   * thus we need to indicate that there are more. Allows using pluralization suffixes,
   * eg `_one`, `_other` etc.
   */
  'search.document-type-list-truncated': undefined, // '{{types, list}} +{{count}} more'
  /** Accessibility label for list displaying the available document types */
  'search.document-types-aria-label': 'Тыпы дакументаў',
  /** Label for when no document types matching the filter are found */
  'search.document-types-no-matches-found': 'Няма супадзенняў для {{filter}}',
  /** Description for error when a filter cannot be displayed, describes that you should check the schema */
  'search.error.display-filter-description':
    'Гэта можа азначаць няправільныя параметры, вызначаныя ў вашай схеме.',
  /** Title for error when a filter cannot be displayed (mainly a developer-oriented error) */
  'search.error.display-filter-title': 'Пры адлюстраванні гэтага фільтра адбылася памылка.',
  /** Description for error when no valid asset source is found, describes that you should check the the current studio config */
  'search.error.no-valid-asset-source-check-config-description':
    'Калі ласка, пераканайцеся, што ён уключаны ў файл канфігурацыі вашай студыі.',
  /** Description for error when no valid asset source is found, describes that only the default asset is supported */
  'search.error.no-valid-asset-source-only-default-description':
    'На дадзены момант падтрымліваецца толькі стандартная крыніца рэсурсаў.',
  /** Title for error when no valid asset sources found */
  'search.error.no-valid-asset-source-title': 'Не знойдзены дапушчальныя крыніцы рэсурсаў.',
  /** Helpful description for when search returned an error that we are not able to describe in detail */
  'search.error.unspecified-error-help-description':
    'Калі ласка, паспрабуйце яшчэ раз або праверце вашае злучэнне',
  /** Title label for when search returned an error that we are not able to describe in detail */
  'search.error.unspecified-error-title': 'Падчас пошуку адбылася памылка',
  /**
   * Label for "All fields", a label that appears above the list of available fields when filtering.
   * If one or more document type has been chosen as filter, this label is replaced with a group of
   * fields per selected document type
   */
  'search.filter-all-fields-header': 'Усе палі',
  /** Label for the action of changing from one file to a different file in asset search filter */
  'search.filter-asset-change_file': 'Змяніць файл',
  /** Label for the action of changing from one image to a different image in asset search filter */
  'search.filter-asset-change_image': 'Змяніць малюнак',
  /** Label for the action of clearing the currently selected asset in an image/file filter */
  'search.filter-asset-clear': 'Ачысціць',
  /** Label for the action of selecting a file in asset search filter */
  'search.filter-asset-select_file': 'Выбраць файл',
  /** Label for the action of selecting an image in asset search filter */
  'search.filter-asset-select_image': 'Выбраць малюнак',
  /** Label for boolean filter - false */
  'search.filter-boolean-false': 'Няправільна',
  /** Label for boolean filter - true */
  'search.filter-boolean-true': 'Праўда',
  /** Accessibility label for list that lets you filter fields by title, when adding a new filter in search */
  'search.filter-by-title-aria-label': 'Фільтраваць па назве',
  /** Accessibility label for date filter input */
  'search.filter-date-aria-label': 'Дата',
  /** Accessibility label for selecting end date on the date range search filter */
  'search.filter-date-range-end-date-aria-label': 'Дата заканчэння',
  /** Accessibility label for selecting start date on the date range search filter */
  'search.filter-date-range-start-date-aria-label': 'Дата пачатку',
  /**
   * Label for "Days"/"Months"/"Years" when selecting it as unit in "X days ago" search filter.
   * Capitalized, as it would be listed in a dropdown.
   */
  'search.filter-date-unit_days': 'Дні',
  'search.filter-date-unit_months': 'Месяцы',
  'search.filter-date-unit_years': 'Гады',
  /** Accessibility label for selecting the unit (day/month/year) when adding "X days ago" search filter */
  'search.filter-date-unit-aria-label': 'Выбраць адзінку',
  /** Accessibility label for the input value (days/months/years) when adding "X days ago" search filter */
  'search.filter-date-value-aria-label': 'Значэнне адзінкі',
  /** Label for "field description" shown in tooltip when navigating list of possible fields to filter */
  'search.filter-field-tooltip-description': 'Апісанне поля',
  /** Label for "field name" shown in tooltip when navigating list of possible fields to filter */
  'search.filter-field-tooltip-name': 'Назва поля',
  /** Label for "Used in document types", a list of the document types a field appears in. Shown in tooltip when navigating list of possible fields to filter */
  'search.filter-field-tooltip-used-in-document-types': 'Выкарыстоўваецца ў тыпах дакументаў',
  /** Label for when no fields/filters are found for the given term */
  'search.filter-no-matches-found': 'Няма супадзенняў для {{filter}}',
  /** Placeholder value for maximum numeric value filter */
  'search.filter-number-max-value-placeholder': 'Максімальнае значэнне',
  /** Placeholder value for minimum numeric value filter */
  'search.filter-number-min-value-placeholder': 'Мінімальнае значэнне',
  /** Placeholder value for the number filter */
  'search.filter-number-value-placeholder': 'Значэнне',
  /** Placeholder for the "Filter" input, when narrowing possible fields/filters */
  'search.filter-placeholder': 'Фільтр',
  /** Label for the action of clearing the currently selected document in a reference filter */
  'search.filter-reference-clear': 'Ачысціць',
  /**
   * Label for "shared fields", a label that appears above a list of fields that all filtered types
   * have in common, when adding a new filter. For instance, if "book" and "employee" both have a
   * "title" field, this field would be listed under "shared fields".
   * */
  'search.filter-shared-fields-header': 'Агульныя палі',
  /** Placeholder value for the string filter */
  'search.filter-string-value-placeholder': 'Значэнне',
  /** Label/placeholder prompting user to select one of the predefined, allowed values for a string field */
  'search.filter-string-value-select-predefined-value': 'Выбраць…',
  /** Accessibility label for the "Filters" list, that is shown when using "Add filter" in search (plural) */
  'search.filters-aria-label_few': undefined, // 'Filters'
  /** Accessibility label for the "Filters" list, that is shown when using "Add filter" in search (plural) */
  'search.filters-aria-label_many': undefined, // 'Filters'
  /** Accessibility label for the "Filters" list, that is shown when using "Add filter" in search (singular) */
  'search.filters-aria-label_one': 'Фільтр',
  /** Accessibility label for the "Filters" list, that is shown when using "Add filter" in search (plural) */
  'search.filters-aria-label_other': undefined, // 'Filters'
  /** Label for instructions on how to use the search - displayed when no recent searches are available */
  'search.instructions': 'Выкарыстоўвайце <ControlsIcon/>, каб удакладніць пошук',
  /** Helpful description for when no search results are found */
  'search.no-results-help-description': 'Паспрабуйце іншае ключавое слова або наладзьце фільтры',
  /** Title label for when no search results are found */
  'search.no-results-title': 'Вынікаў не знойдзена',
  'search.operator.array-count-equal.description_few': undefined, // '<Field/> <Operator>has</Operator> <Value>{{count}} items</Value>'
  'search.operator.array-count-equal.description_many': undefined, // '<Field/> <Operator>has</Operator> <Value>{{count}} items</Value>'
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
    '<Field/> <Operator>мае</Operator> <Value>{{count}} элемент</Value>',
  'search.operator.array-count-equal.description_other': undefined, // '<Field/> <Operator>has</Operator> <Value>{{count}} items</Value>'
  'search.operator.array-count-equal.name': 'колькасць роўная',
  'search.operator.array-count-gt.description_few': undefined, // '<Field/> <Operator>has ></Operator> <Value>{{count}} items</Value>'
  'search.operator.array-count-gt.description_many': undefined, // '<Field/> <Operator>has ></Operator> <Value>{{count}} items</Value>'
  'search.operator.array-count-gt.description_one':
    '<Field/> <Operator>мае ></Operator> <Value>{{count}} элемент</Value>',
  'search.operator.array-count-gt.description_other': undefined, // '<Field/> <Operator>has ></Operator> <Value>{{count}} items</Value>'
  'search.operator.array-count-gt.name': 'колькасць большая за',
  'search.operator.array-count-gte.description_few': undefined, // '<Field/> <Operator>has ≥</Operator> <Value>{{count}} items</Value>'
  'search.operator.array-count-gte.description_many': undefined, // '<Field/> <Operator>has ≥</Operator> <Value>{{count}} items</Value>'
  'search.operator.array-count-gte.description_one':
    '<Field/> <Operator>мае ≥</Operator> <Value>{{count}} элемент</Value>',
  'search.operator.array-count-gte.description_other': undefined, // '<Field/> <Operator>has ≥</Operator> <Value>{{count}} items</Value>'
  'search.operator.array-count-gte.name': 'колькасць большая або роўная',
  'search.operator.array-count-lt.description_few': undefined, // '<Field/> <Operator>has <</Operator> <Value>{{count}} items</Value>'
  'search.operator.array-count-lt.description_many': undefined, // '<Field/> <Operator>has <</Operator> <Value>{{count}} items</Value>'
  'search.operator.array-count-lt.description_one':
    '<Field/> <Operator>мае <</Operator> <Value>{{count}} элемент</Value>',
  'search.operator.array-count-lt.description_other': undefined, // '<Field/> <Operator>has <</Operator> <Value>{{count}} items</Value>'
  'search.operator.array-count-lt.name': 'колькасць меншая за',
  'search.operator.array-count-lte.description_few': undefined, // '<Field/> <Operator>has ≤</Operator> <Value>{{count}} items</Value>'
  'search.operator.array-count-lte.description_many': undefined, // '<Field/> <Operator>has ≤</Operator> <Value>{{count}} items</Value>'
  'search.operator.array-count-lte.description_one':
    '<Field/> <Operator>мае ≤</Operator> <Value>{{count}} элемент</Value>',
  'search.operator.array-count-lte.description_other': undefined, // '<Field/> <Operator>has ≤</Operator> <Value>{{count}} items</Value>'
  'search.operator.array-count-lte.name': 'колькасць меншая або роўная',
  'search.operator.array-count-not-equal.description_few': undefined, // '<Field/> <Operator>does not have</Operator> <Value>{{count}} items</Value>'
  'search.operator.array-count-not-equal.description_many': undefined, // '<Field/> <Operator>does not have</Operator> <Value>{{count}} items</Value>'
  'search.operator.array-count-not-equal.description_one':
    '<Field/> <Operator>не мае</Operator> <Value>{{count}} элемент</Value>',
  'search.operator.array-count-not-equal.description_other': undefined, // '<Field/> <Operator>does not have</Operator> <Value>{{count}} items</Value>'
  'search.operator.array-count-not-equal.name': 'колькасць не роўная',
  /**
   * Array should have a count within the range of given filter values.
   * Gets passed `{{from}}` and `{{to}}` values.
   **/
  'search.operator.array-count-range.description':
    '<Field/> <Operator>мае паміж</Operator> <Value>{{from}} → {{to}} элементаў</Value>',
  'search.operator.array-count-range.name': 'колькасць паміж',
  'search.operator.array-list-includes.description':
    '<Field/> <Operator>ўключае</Operator> <Value>{{value}}</Value>',
  'search.operator.array-list-includes.name': 'ўключае',
  'search.operator.array-list-not-includes.description':
    '<Field/> <Operator>не ўключае</Operator> <Value>{{value}}</Value>',
  'search.operator.array-list-not-includes.name': 'не ўключае',
  'search.operator.array-reference-includes.description':
    '<Field/> <Operator>ўключае</Operator> <Value>{{value}}</Value>',
  'search.operator.array-reference-includes.name': 'уключае',
  'search.operator.array-reference-not-includes.description':
    '<Field/> <Operator>не ўключае</Operator> <Value>{{value}}</Value>',
  'search.operator.array-reference-not-includes.name': 'не ўключае',
  'search.operator.asset-file-equal.description':
    "<Field/> <Operator>з'яўляецца</Operator> <Value>{{value}}</Value>",
  'search.operator.asset-file-equal.name': "з'яўляецца",
  'search.operator.asset-file-not-equal.description':
    "<Field/> <Operator>не з'яўляецца</Operator> <Value>{{value}}</Value>",
  'search.operator.asset-file-not-equal.name': "не з'яўляецца",
  'search.operator.asset-image-equal.description':
    "<Field/> <Operator>з'яўляецца</Operator> <Value>{{value}}</Value>",
  'search.operator.asset-image-equal.name': "з'яўляецца",
  'search.operator.asset-image-not-equal.description':
    "<Field/> <Operator>не з'яўляецца</Operator> <Value>{{value}}</Value>",
  'search.operator.asset-image-not-equal.name': "не з'яўляецца",
  /**
   * Boolean value should be the given filter value (true/false).
   * Context passed is `true` and `false`, allowing for more specific translations:
   * - `search.operator.boolean-equal.description_true`
   * - `search.operator.boolean-equal.description_false`
   */
  'search.operator.boolean-equal.description':
    "<Field/> <Operator>з'яўляецца</Operator> <Value>{{value}}</Value>",
  'search.operator.boolean-equal.name': "з'яўляецца",
  'search.operator.date-after.description':
    '<Field/> <Operator>пасля</Operator> <Value>{{value}}</Value>',
  'search.operator.date-after.name': 'пасля',
  'search.operator.date-before.description':
    '<Field/> <Operator>да</Operator> <Value>{{value}}</Value>',
  'search.operator.date-before.name': 'да',
  'search.operator.date-equal.description':
    "<Field/> <Operator>з'яўляецца</Operator> <Value>{{value}}</Value>",
  'search.operator.date-equal.name': "з'яўляецца",
  'search.operator.date-last.description':
    '<Field/> <Operator>знаходзіцца ў апошнім</Operator> <Value>{{value}}</Value>',
  'search.operator.date-last.name': 'апошні',
  'search.operator.date-not-equal.description':
    "<Field/> <Operator>не з'яўляецца</Operator> <Value>{{value}}</Value>",
  'search.operator.date-not-equal.name': "не з'яўляецца",
  'search.operator.date-range.description':
    '<Field/> <Operator>знаходзіцца паміж</Operator> <Value/>',
  'search.operator.date-range.name': 'знаходзіцца паміж',
  'search.operator.date-time-after.description':
    '<Field/> <Operator>пасля</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-after.name': 'пасля',
  'search.operator.date-time-before.description':
    '<Field/> <Operator>да</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-before.name': 'да',
  'search.operator.date-time-equal.description':
    "<Field/> <Operator>з'яўляецца</Operator> <Value>{{value}}</Value>",
  'search.operator.date-time-equal.name': "з'яўляецца",
  'search.operator.date-time-last.description':
    '<Field/> <Operator>знаходзіцца ў апошнім</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-last.name': 'апошні',
  'search.operator.date-time-not-equal.description':
    "<Field/> <Operator>не з'яўляецца</Operator> <Value>{{value}}</Value>",
  'search.operator.date-time-not-equal.name': "не з'яўляецца",
  'search.operator.date-time-range.description':
    '<Field/> <Operator>знаходзіцца паміж</Operator> <Value/>',
  'search.operator.date-time-range.name': 'знаходзіцца паміж',
  'search.operator.defined.description':
    "<Field/> <Operator>з'яўляецца</Operator> <Value>не пустым</Value>",
  'search.operator.defined.name': 'не пусты',
  'search.operator.not-defined.description':
    "<Field/> <Operator>з'яўляецца</Operator> <Value>пустым</Value>",
  'search.operator.not-defined.name': 'пусты',
  'search.operator.number-equal.description':
    "<Field/> <Operator>з'яўляецца</Operator> <Value>{{value}}</Value>",
  'search.operator.number-equal.name': "з'яўляецца",
  'search.operator.number-gt.description':
    '<Field/> <Operator>></Operator> <Value>{{value}}</Value>',
  'search.operator.number-gt.name': 'больш за',
  'search.operator.number-gte.description':
    '<Field/> <Operator>≥</Operator> <Value>{{value}}</Value>',
  'search.operator.number-gte.name': 'больш за або роўна',
  'search.operator.number-lt.description':
    '<Field/> <Operator><</Operator> <Value>{{value}}</Value>',
  'search.operator.number-lt.name': 'менш за',
  'search.operator.number-lte.description':
    '<Field/> <Operator>≤</Operator> <Value>{{value}}</Value>',
  'search.operator.number-lte.name': 'менш або роўна',
  'search.operator.number-not-equal.description':
    "<Field/> <Operator>не з'яўляецца</Operator> <Value>{{value}}</Value>",
  'search.operator.number-not-equal.name': "не з'яўляецца",
  'search.operator.number-range.description':
    '<Field/> <Operator>знаходзіцца паміж</Operator> <Value>{{from}} → {{to}}</Value>',
  'search.operator.number-range.name': 'знаходзіцца паміж',
  'search.operator.portable-text-contains.description':
    '<Field/> <Operator>ўтрымлівае</Operator> <Value>{{value}}</Value>',
  'search.operator.portable-text-contains.name': 'ўтрымлівае',
  'search.operator.portable-text-equal.description':
    "<Field/> <Operator>з'яўляецца</Operator> <Value>{{value}}</Value>",
  'search.operator.portable-text-equal.name': "з'яўляецца",
  'search.operator.portable-text-not-contains.description':
    '<Field/> <Operator>не ўтрымлівае</Operator> <Value>{{value}}</Value>',
  'search.operator.portable-text-not-contains.name': 'не ўтрымлівае',
  'search.operator.portable-text-not-equal.description':
    "<Field/> <Operator>не з'яўляецца</Operator> <Value>{{value}}</Value>",
  'search.operator.portable-text-not-equal.name': "не з'яўляецца",
  'search.operator.reference-asset-file.description':
    '<Field/> <Operator>→</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-asset-file.name': 'файл',
  'search.operator.reference-asset-image.description':
    '<Field/> <Operator>→</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-asset-image.name': 'малюнак',
  'search.operator.reference-document.description':
    '<Field/> <Operator>→</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-document.name': 'дакумент',
  'search.operator.reference-equal.description':
    "<Field/> <Operator>з'яўляецца</Operator> <Value>{{value}}</Value>",
  'search.operator.reference-equal.name': "з'яўляецца",
  'search.operator.reference-not-equal.description':
    "<Field/> <Operator>не з'яўляецца</Operator> <Value>{{value}}</Value>",
  'search.operator.reference-not-equal.name': "не з'яўляецца",
  'search.operator.slug-contains.description':
    '<Field/> <Operator>ўтрымлівае</Operator> <Value>{{value}}</Value>',
  'search.operator.slug-contains.name': 'ўтрымлівае',
  'search.operator.slug-equal.description':
    "<Field/> <Operator>з'яўляецца</Operator> <Value>{{value}}</Value>",
  'search.operator.slug-equal.name': "з'яўляецца",
  'search.operator.slug-not-contains.description':
    '<Field/> <Operator>не ўтрымлівае</Operator> <Value>{{value}}</Value>',
  'search.operator.slug-not-contains.name': 'не ўтрымлівае',
  'search.operator.slug-not-equal.description':
    "<Field/> <Operator>не з'яўляецца</Operator> <Value>{{value}}</Value>",
  'search.operator.slug-not-equal.name': "не з'яўляецца",
  'search.operator.string-contains.description':
    '<Field/> <Operator>ўтрымлівае</Operator> <Value>{{value}}</Value>',
  'search.operator.string-contains.name': 'ўтрымлівае',
  'search.operator.string-equal.description':
    "<Field/> <Operator>з'яўляецца</Operator> <Value>{{value}}</Value>",
  'search.operator.string-equal.name': "з'яўляецца",
  'search.operator.string-list-equal.description':
    "<Field/> <Operator>з'яўляецца</Operator> <Value>{{value}}</Value>",
  'search.operator.string-list-equal.name': "з'яўляецца",
  'search.operator.string-list-not-equal.description':
    "<Field/> <Operator>не з'яўляецца</Operator> <Value>{{value}}</Value>",
  'search.operator.string-list-not-equal.name': "не з'яўляецца",
  'search.operator.string-not-contains.description':
    '<Field/> <Operator>не ўтрымлівае</Operator> <Value>{{value}}</Value>',
  'search.operator.string-not-contains.name': 'не ўтрымлівае',
  'search.operator.string-not-equal.description':
    "<Field/> <Operator>не з'яўляецца</Operator> <Value>{{value}}</Value>",
  'search.operator.string-not-equal.name': "не з'яўляецца",
  /** Label for the "Best match" search ordering type */
  'search.ordering.best-match-label': 'Найлепшае супадзенне',
  /** Label for the "Created: Oldest first" search ordering type */
  'search.ordering.created-ascending-label': 'Створана: Спачатку старыя',
  /** Label for the "Created: Newest first" search ordering type */
  'search.ordering.created-descending-label': 'Створана: Спачатку новыя',
  /** Label for the "Updated: Oldest first" search ordering type */
  'search.ordering.updated-ascending-label': 'Абноўлена: Спачатку старыя',
  /** Label for the "Updated: Newest first" search ordering type */
  'search.ordering.updated-descending-label': 'Абноўлена: Спачатку новыя',
  /** Placeholder text for the global search input field */
  'search.placeholder': 'Пошук',
  /** Accessibility label for the recent searches section, shown when no valid search terms has been given */
  'search.recent-searches-aria-label': 'Апошнія пошукі',
  /** Label/heading shown for the recent searches section */
  'search.recent-searches-label': 'Апошнія пошукі',
  /** Accessibility label for the search results section, shown when the user has typed valid terms */
  'search.search-results-aria-label': 'Вынікі пошуку',

  /** Accessibility label for the navbar status button */
  'status-button.aria-label': 'Статус канфігурацыі',

  'time-zone.action.search-for-timezone-placeholder': 'Шукайце горад ці часавы пояс',
  'time-zone.action.select-local-time-zone': 'Выбраць мясцовы часавы пояс',
  'time-zone.dialog-info.content-releases':
    'Абраны часавы пояс зменіць спосаб адлюстравання дат у выпусках кантэнту.',
  'time-zone.dialog-info.input':
    'Абраны часавы пояс зменіць спосаб адлюстравання дат толькі для гэтага ўводу ў гэтым дакуменце.',
  'time-zone.dialog-info.scheduled-publishing':
    'Абраны часавы пояс зменіць спосаб адлюстравання дат у раскладах.',
  'time-zone.local-time': 'мясцовы час',
  'time-zone.time-zone': 'Часавы пояс',
  /**
   * Tooltip content for the time zone dialog
   * @deprecated no longer in use
   */
  'time-zone.time-zone-tooltip-content-releases':
    'Паказ выпускаў у {{alternativeName}} GMT{{offset}}',
  'time-zone.time-zone-tooltip-input':
    'Паказ <em>{{title}}</em> у {{alternativeName}} GMT{{offset}}',
  /**
   * Tooltip content for the time zone dialog
   * @deprecated no longer in use
   */
  'time-zone.time-zone-tooltip-scheduled-publishing':
    'Паказ раскладаў у {{alternativeName}} GMT{{offset}}',

  /** Title for the changes tooltip in the history inspector*/
  'timeline.changes.title': 'Змены ад',
  /** Description for error when the timeline for the given document can't be loaded */
  'timeline.error.load-document-changes-description':
    'Транзакцыі гісторыі дакументаў не былі загружаны.',
  /** Title for error when the timeline for the given document can't be loaded */
  'timeline.error.load-document-changes-title': 'Пры атрыманні зменаў дакумента адбылася памылка.',
  /** Description for error when the timeline for the given document can't be loaded */
  'timeline.error.load-document-changes-version-description':
    'Уключыце API падзей праз канфігурацыю Studio, каб праглядаць гісторыю дакумента.',
  /** Title for error when the timeline for the given version document can't be loaded */
  'timeline.error.load-document-changes-version-title':
    'Гісторыя версій дакументаў даступная толькі праз API падзей.',
  /** Error description for when the document doesn't have history */
  'timeline.error.no-document-history-description':
    "Пры змене змесціва дакумента версіі дакумента будуць з'яўляцца ў гэтым меню.",
  /** Error title for when the document doesn't have history */
  'timeline.error.no-document-history-title': 'Няма гісторыі дакумента',
  /** Error prompt when revision cannot be loaded */
  'timeline.error.unable-to-load-revision': 'Немагчыма загрузіць рэвізію',
  /** Label for when the timeline item is the latest in the history */
  'timeline.latest': 'Апошняя',
  /** Label for latest revision for timeline menu dropdown */
  'timeline.latest-revision': 'Апошняя рэвізія',
  /**
   * Label for latest revision for timeline menu dropdown
   * @deprecated as of `v3.47.0` `timeline.latest-revision` should be used instead. Note: _usage_ of this key is deprecated, but Studios on `< v3.47.0` still require this key to be _defined_
   * */
  'timeline.latest-version': 'Апошняя версія',
  /** The aria-label for the list of revisions in the timeline */
  'timeline.list.aria-label': 'Рэвізіі дакумента',
  /** Label for loading history */
  'timeline.loading-history': 'Загрузка гісторыі…',
  'timeline.no-previous-events': 'Няма папярэдніх падзей',
  /** Label shown in review changes timeline when a document has been created */
  'timeline.operation.created': 'Створана',
  /** Label shown in review changes timeline when a document has been created, with a timestamp */
  'timeline.operation.created_timestamp': 'Створана: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document was initially created */
  'timeline.operation.created-initial': 'Створана',
  /** Label shown in review changes timeline when a document was initially created, with a timestamp */
  'timeline.operation.created-initial_timestamp': 'Створана: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document has been deleted */
  'timeline.operation.deleted': 'Выдалена',
  /** Label shown in review changes timeline when a document has been deleted, with a timestamp */
  'timeline.operation.deleted_timestamp': 'Выдалена: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a draft document has been created*/
  'timeline.operation.draft-created': 'Створаны чарнавік',
  /** Label shown in review changes timeline when a draft document has been created, with a timestamp */
  'timeline.operation.draft-created_timestamp': 'Створаны чарнавік: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a draft has been discarded */
  'timeline.operation.draft-discarded': 'Чарнавік адхілены',
  /** Label shown in review changes timeline when a draft has been discarded, with a timestamp */
  'timeline.operation.draft-discarded_timestamp': 'Чарнавік адхілены: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a draft has been edited */
  'timeline.operation.edited-draft': 'Адрэдагавана',
  /** Label shown in review changes timeline when a draft has been edited, with a timestamp */
  'timeline.operation.edited-draft_timestamp': 'Адрэдагавана: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document has been edited live */
  'timeline.operation.edited-live': 'Адрэдагавана ў рэжыме рэальнага часу',
  /** Label shown in review changes timeline when a document has been edited live, with a timestamp */
  'timeline.operation.edited-live_timestamp':
    'Адрэдагавана ў рэжыме рэальнага часу: {{timestamp, datetime}}',
  /** Label shown in review changes timeline event when transactions have been deleted by retention policy */
  'timeline.operation.history-cleared': 'Выдалены палітыкай захавання',
  /** Label shown in review changes timeline when a document was published */
  'timeline.operation.published': 'Апублікавана',
  /** Label shown in review changes timeline when a document was published, with a timestamp */
  'timeline.operation.published_timestamp': 'Апублікавана: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document was unpublished */
  'timeline.operation.unpublished': 'Неапублікавана',
  /** Label shown in review changes timeline when a document was unpublished, with a timestamp */
  'timeline.operation.unpublished_timestamp': 'Неапублікавана: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document version has been created */
  'timeline.operation.version-created': 'Створана версія',
  /** Label shown in review changes timeline when a document version has been created, with a timestamp */
  'timeline.operation.version-created_timestamp': 'Створана версія: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document version has been discarded */
  'timeline.operation.version-discarded': 'Версія адхілена',
  /** Label shown in review changes timeline when a document version has been discarded, with a timestamp */
  'timeline.operation.version-discarded_timestamp': 'Версія адхілена: {{timestamp, datetime}}',
  /**
   * Label for determining since which version the changes for timeline menu dropdown are showing.
   * Receives the time label as a parameter (`timestamp`).
   */
  'timeline.since': 'З: {{timestamp, datetime}}',
  /** Label for missing change version for timeline menu dropdown are showing */
  'timeline.since-version-missing': 'З: невядомая версія',

  /** Aria label for the action buttons in the PTE toolbar */
  'toolbar.portable-text.action-button-aria-label': '{{action}}',

  /** Accessibility label for the breadcrumb menu */
  'tree-editing-dialog.breadcrumbs.menu': 'Меню хлебных крошак',
  /** Title placeholder for search input in array of objects */
  'tree-editing-dialog.search-placeholder': 'Пошук',
  /** Menu aria label for the search menu */
  'tree-editing-dialog.search.menu-label': 'Меню пошуку',
  /** Title label for when no search results are found on the tree of objects */
  'tree-editing-dialog.search.no-results-title': 'Вынікі не знойдзены',
  /** Label to close the sidebar */
  'tree-editing-dialog.sidebar.action.close': 'Зачыніць бакавую панэль',
  /** Collapse label the menu item in the sidebar  */
  'tree-editing-dialog.sidebar.action.collapse': 'Згарнуць',
  /** Label to close the dialog */
  'tree-editing-dialog.sidebar.action.done': 'Гатова',
  /** Exapnd label the menu item in the sidebar  */
  'tree-editing-dialog.sidebar.action.expand': 'Разгарнуць',
  /** Label to open the sidebar */
  'tree-editing-dialog.sidebar.action.open': 'Адкрыць бакавую панэль',

  /** Label for action to claim a project created through unauthenticated provisioning */
  'user-menu.action.claim-project': 'Прэтэндаваць на гэты праект',
  'user-menu.action.free-trial_few': undefined, // '{{count}} days left in trial'
  'user-menu.action.free-trial_many': undefined, // '{{count}} days left in trial'
  /** Label for button showing the free trial days left */
  'user-menu.action.free-trial_one': '{{count}} дзень засталося ў пробным перыядзе',
  'user-menu.action.free-trial_other': undefined, // '{{count}} days left in trial'
  /** Label for the button showed after trial ended */
  'user-menu.action.free-trial-finished': 'Перайсці з бясплатнай версіі',
  /** Label for action to invite members to the current sanity project */
  'user-menu.action.invite-members': 'Запрасіць удзельнікаў',
  /** Accessibility label for action to invite members to the current sanity project */
  'user-menu.action.invite-members-aria-label': 'Запрасіць удзельнікаў',
  /** Label for action to manage the current sanity project */
  'user-menu.action.manage-project': 'Кіраваць праектам',
  /** Accessibility label for the action to manage the current project */
  'user-menu.action.manage-project-aria-label': 'Кіраваць праектам',
  /** Tooltip helper text when portable text annotation is disabled for empty block*/
  'user-menu.action.portable-text.annotation-disabled_empty-block':
    'Немагчыма прымяніць {{name}} да пустога блока',
  /** Tooltip helper text when portable text annotation is disabled for multiple blocks */
  'user-menu.action.portable-text.annotation-disabled_multiple-blocks':
    'Немагчыма прымяніць {{name}} да некалькіх блокаў',
  /** Label for action to sign out of the current sanity project */
  'user-menu.action.sign-out': 'Выйсці',
  /** Title for appearance section for the current studio (dark / light / system scheme) */
  'user-menu.appearance-title': 'Знешні выгляд',
  /** Label for close menu button for user menu */
  'user-menu.close-menu': 'Зачыніць меню',
  /** Description for using the "dark theme" in the appearance user menu */
  'user-menu.color-scheme.dark-description': 'Выкарыстоўваць цёмную тэму',
  /** Title for using the "dark theme" in the appearance user menu */
  'user-menu.color-scheme.dark-title': 'Цёмная',
  /** Description for using the "light theme" in the appearance user menu */
  'user-menu.color-scheme.light-description': 'Выкарыстоўваць светлую тэму',
  /** Title for using the "light theme" in the appearance user menu */
  'user-menu.color-scheme.light-title': 'Светлая',
  /** Description for using "system apparence" in the appearance user menu */
  'user-menu.color-scheme.system-description': 'Выкарыстоўваць сістэмную тэму',
  /** Title for using system apparence in the appearance user menu */
  'user-menu.color-scheme.system-title': 'Сістэма',
  /** Title for locale section for the current studio */
  'user-menu.locale-title': 'Мова',
  /** Label for tooltip to show which provider the currently logged in user is using */
  'user-menu.login-provider': 'Увайшлі з {{providerTitle}}',
  /** Label for open menu button for user menu */
  'user-menu.open-menu': 'Адкрыць меню',

  /** Placeholder of every search field that filters variant definitions: the Variants overview and the variant creation form's picker */
  'variants.definitions.search.placeholder': undefined, // 'Search variant definitions…'
  /** In a list of variant definitions, the heading above the ones the document has a version in, with how many */
  'variants.definitions.section.of-document': undefined, // 'Variants of this document ({{count}})'
  /** In a list of variant definitions, the heading above the ones the document has no version in yet */
  'variants.definitions.section.other': undefined, // 'Other variants'

  /** Label for other users' agent bundle versions */
  'version.agent-bundle.agent-changes': 'Змены агента',
  /** Label for the current user's agent bundle versions */
  'version.agent-bundle.proposed-changes': 'Прапанаваныя змены',

  /**
   * Label for action to add a workspace (currently a developer-oriented action, as this will
   * lead to the documentation on workspace configuration)
   */
  'workspaces.action.add-workspace': 'Дадаць працоўны прастор',
  /**
   * Label for action to choose a different workspace, in the case where you are not logged in,
   * have selected a workspace, and are faced with the authentication options for the selected
   * workspace. In other words, label for the action shown when you have reconsidered which
   * workspace to authenticate in.
   */
  'workspaces.action.choose-another-workspace': 'Выбраць іншы працоўны прастор',
  /** Label for title to switch workspace before workspaces are listed */
  'workspaces.action.switch-workspace': 'Пераключыць прастору працы',
  /** Label for heading that indicates that you can choose your workspace */
  'workspaces.choose-your-workspace-label': 'Выберыце ваш працоўны прастор',
  /** Label for the workspace menu */
  'workspaces.select-workspace-aria-label': 'Выбраць працоўны прастор',
  /** Button label for opening the workspace switcher */
  'workspaces.select-workspace-label': 'Выбраць працоўны прастор',
  /** Tooltip for the workspace menu */
  'workspaces.select-workspace-tooltip': 'Выбраць працоўную вобласць',
  /** Title for Workplaces dropdown menu */
  'workspaces.title': 'Працоўныя прасторы',
})
