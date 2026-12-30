import {removeUndefinedLocaleResources} from 'sanity'

export default removeUndefinedLocaleResources({
  /** "Configuration issue" header */
  'about-dialog.configuration-issue.header': 'Обнаружена проблема с конфигурацией',
  /** Message shown if sanity.cli.ts is missing deployment.appId */
  'about-dialog.configuration-issue.missing-appid':
    'Автообновления включены, но в <code>sanity.cli.ts</code> не настроен <code>deployment.appId</code>. Эта Студия обновляется по каналу <strong>latest</strong>.',
  /** "View documentation" link for auto-updating studios */
  'about-dialog.configuration-issue.missing-appid.view-documentation': 'Посмотреть документацию',
  /** "Disabled" status for auto-updates in About-dialog */
  'about-dialog.version-info.auto-updates.disabled': 'Автообновления отключены',
  /** "Enabled" status for auto-updates in About-dialog */
  'about-dialog.version-info.auto-updates.enabled': 'Автообновления включены',
  /** @deprecated "Auto Updates" status header in About-dialog */
  'about-dialog.version-info.auto-updates.header': 'Автообновления',
  /** "How to enable" next to Disabled state for Auto updates in version info dialog */
  'about-dialog.version-info.auto-updates.how-to-enable': 'Включить',
  /** "Manage version" link text */
  'about-dialog.version-info.auto-updates.manage-version': 'Управление версией',
  /** Text displayed on the "Copy to clipboard"-button after clicked */
  'about-dialog.version-info.copy-to-clipboard-button.copied-text':
    'Скопировано в буфер обмена. Удачной вставки!',
  /** "Copy to Clipboard" button text for copying version details from About-dialog */
  'about-dialog.version-info.copy-to-clipboard-button.text': 'Копировать в буфер обмена',
  /** "Current version" header in version info dialog  */
  'about-dialog.version-info.current-version.header': 'Текущая версия',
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
  'about-dialog.version-info.how-to-upgrade': 'Обновить сейчас',
  /** "Latest version" header in version info dialog */
  'about-dialog.version-info.latest-version.header': 'Последняя версия',
  /** Info text when auto updates is enabled and a new version is available */
  'about-dialog.version-info.new-auto-update-version-available': 'Доступна новая версия',
  /** "New version" header in version info dialog - Note that this is not necessary a *higher* version compared to current:
   *  It's a new version configured for auto updates which in some cases could even be a version below current  */
  'about-dialog.version-info.new-version.text': 'Новая версия',
  /** "Reload"-button when auto updates is enabled and a new version is available */
  'about-dialog.version-info.reload': 'Перезагрузить',
  /** "Reload to update"-tooltip when auto updates is enabled and a new version is available */
  'about-dialog.version-info.reload-to-update': 'Перезагрузите Студию для обновления',
  /** "Deprecated" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.deprecated': undefined, // 'Deprecated'
  /** "Development" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.development': 'Разработка',
  /** "New version available" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.new-version-available': 'Доступна новая версия',
  /** "Prerelease" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.prerelease': 'Предварительный выпуск',
  /** "Up to date" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.up-to-date': 'Актуальная версия',
  /** @deprecated "Up to date" status in About-dialog */
  'about-dialog.version-info.up-to-date': 'Актуально',
  /** "Upgrade"-button text */
  'about-dialog.version-info.update-button.text': 'Обновить',
  /** "Upgrade"-button tooltip text */
  'about-dialog.version-info.update-button.tooltip': 'Узнайте, как обновить Sanity Studio',
  /** "User agent" header in About-dialog */
  'about-dialog.version-info.user-agent.header': 'Пользовательский агент',
  /** "View on GitHub" link from version info dialog */
  'about-dialog.version-info.view-on-github': 'Посмотреть на GitHub',

  /** The text used in the tooltip shown in the dialog close button */
  'announcement.dialog.close': 'Закрыть',
  /** Aria label to be used in the dialog close button */
  'announcement.dialog.close-label': 'Закрыть диалог',
  /**Text to be used in the tooltip in the button in the studio announcement card */
  'announcement.floating-button.dismiss': 'Закрыть',
  /**Aria label to be used in the floating button in the studio announcement card, to dismiss the card */
  'announcement.floating-button.dismiss-label': 'Скрыть объявления',
  /**Aria label to be used in the floating button in the studio announcement card */
  'announcement.floating-button.open-label': 'Открыть объявления',

  /** Menu item for deleting the asset */
  'asset-source.asset-list.menu.delete': 'Удалить',
  /** Menu item for showing where a particular asset is used */
  'asset-source.asset-list.menu.show-usage': 'Показать использование',
  /** Header in usage dialog for file assets */
  'asset-source.asset-usage-dialog.header_file': 'Документы, использующие файл',
  /** Header in usage dialog for image assets */
  'asset-source.asset-usage-dialog.header_image': 'Документы, использующие изображение',
  /** Text shown in usage dialog when loading documents using the selected asset */
  'asset-source.asset-usage-dialog.loading': 'Загрузка…',
  /** Browse button text */
  'asset-source.browse-button.text': 'Выбрать',
  /** Text for cancel action in delete-asset dialog */
  'asset-source.delete-dialog.action.cancel': 'Отмена',
  /** Text for "confirm delete" action in delete-asset dialog */
  'asset-source.delete-dialog.action.delete': 'Удалить',
  /** Dialog header for delete-asset dialog when deleting a file */
  'asset-source.delete-dialog.header_file': 'Удалить файл',
  /** Dialog header for delete-asset dialog when deleting an image */
  'asset-source.delete-dialog.header_image': 'Удалить изображение',
  /** Text shown in delete dialog when loading documents using the selected asset */
  'asset-source.delete-dialog.loading': 'Загрузка…',
  /** Message confirming to delete *named* file */
  'asset-source.delete-dialog.usage-list.confirm-delete-file_named':
    'Вы собираетесь удалить файл <strong>{{filename}}</strong> и его метаданные. Вы уверены?',
  /** Message confirming to delete *unnamed* file */
  'asset-source.delete-dialog.usage-list.confirm-delete-file_unnamed':
    'Вы собираетесь удалить файл и его метаданные. Вы уверены?',
  /** Message confirming to delete *named* image */
  'asset-source.delete-dialog.usage-list.confirm-delete-image_named':
    'Вы собираетесь удалить изображение <strong>{{filename}}</strong> и его метаданные. Вы уверены?',
  /** Message confirming to delete *unnamed* image */
  'asset-source.delete-dialog.usage-list.confirm-delete-image_unnamed':
    'Вы собираетесь удалить изображение и его метаданные. Вы уверены?',
  /** Alt text showing on image preview in delete asset dialog  */
  'asset-source.delete-dialog.usage-list.image-preview-alt': 'Предпросмотр изображения',
  /** Warning message showing when *named* file can't be deleted because it is in use */
  'asset-source.delete-dialog.usage-list.warning-file-is-in-use_named':
    '{{filename}} не может быть удален, так как он используется. Чтобы удалить этот файл, сначала нужно удалить все его использования.',
  /** Warning message showing when *unnamed* file can't be deleted because it is in use */
  'asset-source.delete-dialog.usage-list.warning-file-is-in-use_unnamed':
    'Этот файл не может быть удален, так как он используется. Чтобы удалить его, сначала нужно удалить все его использования.',
  /** Warning message showing when *named* image can't be deleted because it is in use */
  'asset-source.delete-dialog.usage-list.warning-image-is-in-use_named':
    '{{filename}} не может быть удалено, так как оно используется. Чтобы удалить это изображение, сначала нужно удалить все его использования.',
  /** Warning message showing when *unnamed* image can't be deleted because it is in use */
  'asset-source.delete-dialog.usage-list.warning-image-is-in-use_unnamed':
    'Это изображение не может быть удалено, так как оно используется. Чтобы удалить его, сначала нужно удалить все его использования.',
  /** Text shown when the list of assets only include a specific set of types */
  'asset-source.dialog.accept-message':
    'Показаны только ресурсы допустимых типов: <strong>{{acceptTypes}}</strong>',
  /** Select asset dialog cancel-button */
  'asset-source.dialog.button.cancel': 'Отмена',
  /** Select asset dialog select-button */
  'asset-source.dialog.button.select': 'Выбрать',
  /** Fallback title of the select asset dialog for files, when the input provides none */
  'asset-source.dialog.default-title_file': undefined, // 'Select file'
  /** Fallback title of the select asset dialog for images, when the input provides none */
  'asset-source.dialog.default-title_image': undefined, // 'Select image'
  /** Fallback title of the select asset dialog for videos, when the input provides none */
  'asset-source.dialog.default-title_video': undefined, // 'Select video'
  /** Keys shared between both image asset source and file asset source */
  /** Insert asset error */
  'asset-source.dialog.insert-asset-error':
    'Ошибка при вставке ресурса. Смотрите консоль для получения дополнительной информации.',
  /** Toast title shown when the list of assets failed to load */
  'asset-source.dialog.load-error': 'Не удалось загрузить ресурсы',
  /** Select asset dialog load more items */
  'asset-source.dialog.load-more': 'Загрузить еще',
  /** Text shown when selecting a file but there's no files to select from
   * @deprecated no longer in use
   */
  'asset-source.dialog.no-assets_file': 'Нет файлов',
  /** Text shown when selecting an image but there's no images to select from
   * @deprecated no longer in use
   */
  'asset-source.dialog.no-assets_image': 'Нет изображений',
  'asset-source.file.asset-list.action.delete.disabled-cannot-delete-current-file':
    'Невозможно удалить текущий выбранный файл',
  'asset-source.file.asset-list.action.delete.text': 'Удалить',
  'asset-source.file.asset-list.action.delete.title': 'Удалить файл',
  'asset-source.file.asset-list.action.select-file.title': 'Выберите файл {{filename}}',
  'asset-source.file.asset-list.action.show-usage.title': 'Показать использование',
  'asset-source.file.asset-list.delete-failed': 'Файл не удалось удалить',
  'asset-source.file.asset-list.delete-successful': 'Файл был удален',
  'asset-source.file.asset-list.header.date-added': 'Дата добавления',
  /** File asset source */
  'asset-source.file.asset-list.header.filename': 'Имя файла',
  'asset-source.file.asset-list.header.size': 'Размер',
  'asset-source.file.asset-list.header.type': 'Тип',
  /** Text displayed on button or menu invoking the file asset source */
  'asset-source.file.title': 'Загруженные файлы',
  'asset-source.image.asset-list.delete-failed': 'Изображение не удалось удалить',
  /** Image asset source */
  'asset-source.image.asset-list.delete-successful': 'Изображение было удалено',
  /** Text displayed on button or menu invoking the image asset source */
  'asset-source.image.title': 'Загруженные изображения',
  'asset-source.usage-list.documents-using-file_named_few': undefined, // '{{count}} documents are using file <code>{{filename}}</code>'
  'asset-source.usage-list.documents-using-file_named_many': undefined, // '{{count}} documents are using file <code>{{filename}}</code>'
  /** Built in asset source usage texts */
  'asset-source.usage-list.documents-using-file_named_one':
    'Один документ использует файл <code>{{filename}}</code>',
  'asset-source.usage-list.documents-using-file_named_other':
    'Документов, использующих файл <code>{{filename}}</code>: {{count}}',
  /** Text shown in usage dialog for a file asset when there are zero, one or more documents using the *named* file **/
  'asset-source.usage-list.documents-using-file_named_zero':
    'Ни один документ не использует файл <code>{{filename}}</code>',
  'asset-source.usage-list.documents-using-file_unnamed_few': undefined, // '{{count}} documents are using this file'
  'asset-source.usage-list.documents-using-file_unnamed_many': undefined, // '{{count}} documents are using this file'
  'asset-source.usage-list.documents-using-file_unnamed_one': 'Один документ использует этот файл',
  'asset-source.usage-list.documents-using-file_unnamed_other':
    'Документов, использующих этот файл: {{count}}',
  /** Text shown in usage dialog for a file asset when there are zero, one or more documents using the *unnamed* file **/
  'asset-source.usage-list.documents-using-file_unnamed_zero':
    'Ни один документ не использует этот файл',
  'asset-source.usage-list.documents-using-image_named_few': undefined, // '{{count}} documents are using image <code>{{filename}}</code>'
  'asset-source.usage-list.documents-using-image_named_many': undefined, // '{{count}} documents are using image <code>{{filename}}</code>'
  'asset-source.usage-list.documents-using-image_named_one':
    'Один документ использует изображение <code>{{filename}}</code>',
  'asset-source.usage-list.documents-using-image_named_other':
    'Документов, использующих изображение <code>{{filename}}</code>: {{count}}',
  /** Text shown in usage dialog for an image asset when there are zero, one or more documents using the *named* image **/
  'asset-source.usage-list.documents-using-image_named_zero':
    'Ни один документ не использует изображение <code>{{filename}}</code>',
  'asset-source.usage-list.documents-using-image_unnamed_few': undefined, // '{{count}} documents are using this image'
  'asset-source.usage-list.documents-using-image_unnamed_many': undefined, // '{{count}} documents are using this image'
  'asset-source.usage-list.documents-using-image_unnamed_one':
    'Один документ использует это изображение',
  'asset-source.usage-list.documents-using-image_unnamed_other':
    'Документов, использующих это изображение: {{count}}',
  /** Text shown in usage dialog for an image asset when there are zero, one or more documents using the *unnamed* image **/
  'asset-source.usage-list.documents-using-image_unnamed_zero':
    'Ни один документ не использует это изображение',

  /** Common (all) Asset Source texts. Note that all translation keys starting with 'asset-source.' is for the built in asset source. */
  'asset-sources.common.uploader.upload-failed.description':
    'Смотрите консоль для получения дополнительной информации.',
  'asset-sources.common.uploader.upload-failed.title': 'Не удалось загрузить',
  /** Warning shown when an uploaded file already exists in the selected asset source */
  'asset-sources.common.warning.file-already-exist.description': undefined, // 'Using the existing file found in this source.'
  'asset-sources.common.warning.file-already-exist.title': undefined, // 'File: \'{{filename}}\' already exists'
  /** Menu Items for Dataset Asset Source (will be replaced with workspace name by default) */
  'asset-sources.dataset.file.title': 'Файлы рабочей области',
  'asset-sources.dataset.image.title': 'Изображения рабочей области',
  /** Accessible label for the button that closes a federated (workbench-brokered) asset source dialog */
  'asset-sources.federated.dialog.close-label': undefined, // 'Close dialog'
  /** Error message shown when a federated (workbench-brokered) asset source view fails to load */
  'asset-sources.federated.error.unavailable': undefined, // 'This asset source failed to load. Close the dialog and try again.'
  /** Error messages for the Media Library Asset Source  */
  'asset-sources.media-library.error.library-could-not-be-resolved':
    'Не удалось определить медиатеку для этого проекта.',
  /** Error message shown when no media library has been provisioned for the current organization */
  'asset-sources.media-library.error.no-media-library-provisioned':
    'Для этой организации не подключена медиатека.',
  /** Menu Items for Media Library Asset Source */
  'asset-sources.media-library.file.title': 'Медиатека',
  'asset-sources.media-library.image.title': 'Медиатека',
  /** Done button text */
  'asset-sources.media-library.open-in-source-dialog.button.done': 'Готово',
  /** Select new asset button text with target title */
  'asset-sources.media-library.open-in-source-dialog.button.select-new-asset':
    'Выбрать новый ресурс для «{{targetTitle}}»',
  'asset-sources.media-library.open-in-source-dialog.button.select-new-asset-fallback':
    'Выбрать новый ресурс',
  /** Title for the open in source dialog */
  'asset-sources.media-library.open-in-source-dialog.title': 'Редактировать ресурс',
  /** Fallback title of the Media Library select dialog for files, when the input provides none */
  'asset-sources.media-library.select-dialog.title_file': undefined, // 'Selecting file for {{targetTitle}}'
  /** Fallback title of the Media Library select dialog for images, when the input provides none */
  'asset-sources.media-library.select-dialog.title_image': undefined, // 'Selecting image for {{targetTitle}}'
  /** Fallback title of the Media Library select dialog for videos, when the input provides none */
  'asset-sources.media-library.select-dialog.title_video': undefined, // 'Selecting video for {{targetTitle}}'
  /** Title for the upload dialog (component mode) */
  'asset-sources.media-library.upload-dialog.title': 'Загрузить в медиатеку',

  /** Banner shown on a document when the selected release has been archived */
  'banners.archived-release-banner.text': undefined, // 'The \'<strong>{{title}}</strong>\' release has been archived.'
  /** Label when a release has been deleted by a different user */
  'banners.deleted-bundle-banner.text': "Релиз '<strong>{{title}}</strong>' был удален.",

  /** Action message for navigating to next month */
  'calendar.action.go-to-next-month': 'Перейти к следующему месяцу',
  /** Action message for navigating to next year */
  'calendar.action.go-to-next-year': 'Перейти к следующему году',
  /** Action message for navigating to previous month */
  'calendar.action.go-to-previous-month': 'Перейти к предыдущему месяцу',
  /** Action message for navigating to previous year */
  'calendar.action.go-to-previous-year': 'Перейти к предыдущему году',
  'calendar.action.go-to-today': 'Сегодня',
  'calendar.action.go-to-today-aria-label': 'Перейти к сегодняшнему дню',
  'calendar.action.go-to-tomorrow': 'Завтра',
  'calendar.action.go-to-yesterday': 'Вчера',
  /** Label for switch that controls whether or not to include time in given timestamp */
  'calendar.action.include-time-label': 'Включить время',
  /** Action message for selecting the time */
  'calendar.action.select-time': 'Выбрать время',
  /** Action message for setting to the current time */
  'calendar.action.set-to-current-time': 'Установить текущее время',
  /** Label for selecting an hour preset. Receives a `time` param as a string on hh:mm format and a `date` param as a Date instance denoting the preset date */
  'calendar.action.set-to-time-preset': '{{time}}, {{date, datetime}}',
  /** Aria label for button to open date picker */
  'calendar.button.aria-label': 'Открыть календарь',
  /** Tooltip content for button to open datetime input */
  'calendar.button.tooltip-text': 'Выбрать дату',
  /** Error message displayed in calendar when entered date is not the correct format */
  'calendar.error.must-be-in-format': 'Должно быть в формате: {{exampleDate}}',
  /** Month name for April */
  'calendar.month-names.april': 'Апрель',
  /** Month name for August */
  'calendar.month-names.august': 'Август',
  /** Month name for December */
  'calendar.month-names.december': 'Декабрь',
  /** Month name for February */
  'calendar.month-names.february': 'Февраль',
  /** Month name for January */
  'calendar.month-names.january': 'Январь',
  /** Month name for July */
  'calendar.month-names.july': 'Июль',
  /** Month name for June */
  'calendar.month-names.june': 'Июнь',
  /** Month name for March */
  'calendar.month-names.march': 'Март',
  /** Month name for May */
  'calendar.month-names.may': 'Май',
  /** Month name for November */
  'calendar.month-names.november': 'Ноябрь',
  /** Month name for October */
  'calendar.month-names.october': 'Октябрь',
  /** Month name for September */
  'calendar.month-names.september': 'Сентябрь',
  /** Short weekday name for Friday */
  'calendar.weekday-names.short.friday': 'Пт',
  /** Short weekday name for Monday */
  'calendar.weekday-names.short.monday': 'Пн',
  /** Short weekday name for Saturdayday */
  'calendar.weekday-names.short.saturday': 'Сб',
  /** Short weekday name for Sunday */
  'calendar.weekday-names.short.sunday': 'Вс',
  /** Short weekday name for Thursday */
  'calendar.weekday-names.short.thursday': 'Чт',
  /** Short weekday name for Tuesday */
  'calendar.weekday-names.short.tuesday': 'Вт',
  /** Short weekday name for Wednesday */
  'calendar.weekday-names.short.wednesday': 'Ср',

  /** Label for the close button label in Review Changes pane */
  'changes.action.close-label': 'Закрыть историю',
  /** Cancel label for revert button prompt action */
  'changes.action.revert-all-cancel': 'Отмена',
  /** Revert all confirm label for revert button action - used on prompt button + review changes pane */
  'changes.action.revert-all-confirm': 'Отменить все',
  /** Prompt for reverting all changes in document in Review Changes pane. Includes a count of changes. */
  'changes.action.revert-all-description':
    'Вы уверены, что хотите отменить все изменения ({{count}})?',
  /** Revert for confirming revert (plural) label for field change action */
  'changes.action.revert-changes-confirm-change_few': undefined, // 'Revert changes'
  /** Revert for confirming revert (plural) label for field change action */
  'changes.action.revert-changes-confirm-change_many': undefined, // 'Revert changes'
  /** Prompt for confirming revert change (singular) label for field change action */
  'changes.action.revert-changes-confirm-change_one': 'Отменить изменение',
  /** Revert for confirming revert (plural) label for field change action */
  'changes.action.revert-changes-confirm-change_other': 'Отменить изменения',
  /** Prompt for reverting changes for a field change */
  'changes.action.revert-changes-description': 'Вы уверены, что хотите отменить изменения?',
  /** Prompt for reverting changes for a field change */
  'changes.action.revert-changes-description_few': undefined, // 'Are you sure you want to revert the changes?'
  /** Prompt for reverting changes for a field change */
  'changes.action.revert-changes-description_many': undefined, // 'Are you sure you want to revert the changes?'
  /** Prompt for reverting changes for a group change, eg multiple changes */
  'changes.action.revert-changes-description_one': 'Вы уверены, что хотите отменить изменение?',
  /** Label for when the action of the change was to set something that was previously empty, eg a field was given a value, an array item was added, an asset was selected or similar */
  'changes.added-label': 'Добавлено',
  /** Array diff: An item was added in a given position (`{{position}}`) */
  'changes.array.item-added-in-position': 'Добавлено на позицию {{position}}',
  'changes.array.item-moved_down_few': undefined, // 'Moved {{count}} positions down'
  'changes.array.item-moved_down_many': undefined, // 'Moved {{count}} positions down'
  'changes.array.item-moved_down_one': 'Перемещено на {{count}} позицию вниз',
  'changes.array.item-moved_down_other': 'Перемещено вниз на позиций: {{count}}',
  'changes.array.item-moved_up_few': undefined, // 'Moved {{count}} positions up'
  'changes.array.item-moved_up_many': undefined, // 'Moved {{count}} positions up'
  /**
   * Array diff: An item was moved within the array.
   * Receives `{{count}}` representing number of positions it moved.
   * Context is the direction of the move, either `up` or `down`.
   */
  'changes.array.item-moved_up_one': 'Перемещено на {{count}} позицию вверх',
  'changes.array.item-moved_up_other': 'Перемещено вверх на позиций: {{count}}',
  /** Array diff: An item was removed from a given position (`{{position}}`) */
  'changes.array.item-removed-from-position': 'Удалено с позиции {{position}}',
  /** Accessibility label for the "change bar" shown when there are edits on a field-level */
  'changes.change-bar.aria-label': 'Просмотр изменений',
  /** Label for when the action of the change was _not_ an add/remove, eg a text field changed value, an image was changed from one asset to another or similar */
  'changes.changed-label': 'Изменено',
  /** Label and text for tooltip that indicates the authors of the changes */
  'changes.changes-by-author': 'Изменения от',
  /** Additional text shown in development mode when a diff component crashes during rendering */
  'changes.error-boundary.developer-info':
    'Проверьте консоль разработчика для получения дополнительной информации',
  /** Text shown when a diff component crashes during rendering, triggering the error boundary */
  'changes.error-boundary.title': 'Отображение изменений в этом поле вызвало ошибку',
  'changes.error-description': 'Мы не можем загрузить изменения для этого документа.',
  /** Error title when changes could not be loaded */
  'changes.error-title': 'Что-то пошло не так',
  /** Error message shown when the value of a field is not the expected one */
  'changes.error.incorrect-type-message':
    'Ошибка значения: значение имеет тип "<code>{{actualType}}</code>", ожидалось "<code>{{expectedType}}</code>"',
  /** File diff: Fallback title for the meta info section when there is no original filename to use  */
  'changes.file.meta-info-fallback-title': 'Без названия',
  /** The base-variant mark's tooltip, before the chips naming the base variant and the compared version: "Differs from [Default] [Draft]" */
  'changes.from-base-variant.differs-from': undefined, // 'Differs from'
  /** The label displayed to indicate a document's value is different to its base variant. */
  'changes.from-base-variant.label': 'Изменено по сравнению с базовым вариантом',
  /** In the comparison view, the field mark's tooltip chip naming the version the field is compared with: "Differs from [Reference]" */
  'changes.from-reference.reference': undefined, // 'Reference'
  /** Image diff: Text shown in tooltip when hovering hotspot that has changed in diff view */
  'changes.image.crop-changed': 'Обрезка изменена',
  /** Image diff: Text shown if the previous image asset was deleted (shouldn't theoretically happen) */
  'changes.image.deleted': 'Изображение удалено',
  /** Image diff: Text shown if the image failed to be loaded when previewing it */
  'changes.image.error-loading-image': 'Ошибка загрузки изображения',
  /** Image diff: Text shown in tooltip when hovering hotspot that has changed in diff view */
  'changes.image.hotspot-changed': 'Хотспот изменен',
  /** Image diff: Fallback title for the meta info section when there is no original filename to use  */
  'changes.image.meta-info-fallback-title': 'Без названия',
  /** Image diff: Text shown if no asset has been set for the field (but has metadata changes) */
  'changes.image.no-asset-set': 'Изображение не установлено',
  /** Image diff: Text shown when the from/to state has/had no image */
  'changes.image.no-image-placeholder': '(нет изображения)',
  /** Label for the "from" value in the change inspector */
  'changes.inspector.from-label': 'От',
  /** Label for the "meta" (field path, action etc) information in the change inspector */
  'changes.inspector.meta-label': 'Мета',
  /** Label for the "to" value in the change inspector */
  'changes.inspector.to-label': 'К',
  /** Loading author of change in the differences tooltip in the review changes pane */
  'changes.loading-author': 'Загрузка…',
  /** Loading changes in Review Changes Pane */
  'changes.loading-changes': 'Загрузка изменений…',
  /** Error message shown when the document revision could not be found */
  'changes.missing-since-document-error':
    'Мы не смогли найти версию документа с идентификатором: <code>{{revisionId}}</code>, с которой вы пытаетесь сравнить. <Break/> Это, вероятно, связано с политикой хранения истории вашего плана. <Break/> Пожалуйста, выберите другую запись <strong>От</strong>.',
  /** No Changes description in the Review Changes pane */
  'changes.no-changes-description':
    'Отредактируйте документ или выберите более старую версию во временной шкале, чтобы увидеть список изменений в этой панели.',
  /** No Changes title in the Review Changes pane */
  'changes.no-changes-title': 'Изменений нет',
  'changes.not-selectable': 'Невозможно выбрать это событие',
  /** Portable Text diff: An annotation was added */
  'changes.portable-text.annotation_added': 'Добавлена аннотация',
  /** Portable Text diff: An annotation was changed */
  'changes.portable-text.annotation_changed': 'Изменена аннотация',
  /** Portable Text diff: An annotation was removed */
  'changes.portable-text.annotation_removed': 'Удалена аннотация',
  /** Portable Text diff: An annotation was left unchanged */
  'changes.portable-text.annotation_unchanged': 'Аннотация без изменений',
  /** Portable Text diff: A block changed from one style to another (eg `normal` to `h1` or similar) */
  'changes.portable-text.block-style-changed':
    'Изменен стиль блока с "{{fromStyle}}" на "{{toStyle}}"',
  /** Portable Text diff: Change formatting of text (setting/unsetting marks, eg bold/italic etc) */
  'changes.portable-text.changed-formatting': 'Изменено форматирование',
  /** Portable Text diff: An empty inline object is part of a change */
  'changes.portable-text.empty-inline-object': 'Пустой {{inlineObjectType}}',
  /** Portable Text diff: An empty object is the result of adding/removing an annotation */
  'changes.portable-text.empty-object-annotation': 'Пустой {{annotationType}}',
  /** Portable Text diff: Added a block containing no text (eg empty block) */
  'changes.portable-text.empty-text_added': 'Добавлен пустой текст',
  /** Portable Text diff: Changed a block that contained no text (eg empty block) */
  'changes.portable-text.empty-text_changed': 'Изменен пустой текст',
  /** Portable Text diff: Removed a block containing no text (eg empty block) */
  'changes.portable-text.empty-text_removed': 'Удален пустой текст',
  /** Portable Text diff: An inline object was added */
  'changes.portable-text.inline-object_added': 'Добавлен встроенный объект',
  /** Portable Text diff: An inline object was changed */
  'changes.portable-text.inline-object_changed': 'Изменен встроенный объект',
  /** Portable Text diff: An inline object was removed */
  'changes.portable-text.inline-object_removed': 'Удален встроенный объект',
  /** Portable Text diff: An inline object was left unchanged */
  'changes.portable-text.inline-object_unchanged': 'Встроенный объект без изменений',
  /** Portable Text diff: Added a chunk of text */
  'changes.portable-text.text_added': 'Текст добавлен',
  /** Portable Text diff: Removed a chunk of text */
  'changes.portable-text.text_removed': 'Текст удален',
  /** Portable Text diff: Annotation has an unknown schema type */
  'changes.portable-text.unknown-annotation-schema-type': 'Неизвестный тип схемы аннотации',
  /** Portable Text diff: Inline object has an unknown schema type */
  'changes.portable-text.unknown-inline-object-schema-type':
    'Неизвестный тип схемы встроенного объекта',
  /** Label for when the action of the change was a removal, eg a field was cleared, an array item was removed, an asset was deselected or similar */
  'changes.removed-label': 'Удалено',
  /** Same Revision Selected description in the Review Changes pane */
  'changes.same-revision-selected-description':
    'Вы выбрали одну и ту же ревизию в полях <strong>От</strong> и <strong>К</strong>. Выберите разные ревизии, чтобы сравнить изменения между ними.',
  /** Same Revision Selected title in the Review Changes pane */
  'changes.same-revision-selected-title': 'Выбрана одна и та же ревизия',
  /** Title for the Review Changes pane */
  'changes.title': 'История',
  /** Shown above raw JSON diff for document fields that are not defined in the schema */
  'changes.unknown-schema-field.description':
    'Это поле не определено в схеме. Значения показаны в формате JSON.',
  /**The title that will be shown in the badge inside the events when the item is a draft */
  'changes.versions.draft': 'Черновик',

  /** --- Common components --- */
  /** Tooltip text for context menu buttons */
  'common.context-menu-button.tooltip': 'Показать больше',
  /** Default text for dialog cancel button */
  'common.dialog.cancel-button.text': 'Отмена',
  /** Default text for dialog confirm button */
  'common.dialog.confirm-button.text': 'Подтвердить',
  /** Default text in shared error text */
  'common.error': 'Ошибка',
  /** Default text in shared loader text / spinner lockup */
  'common.loading': 'Загрузка',
  /** The description of the reconnecting toast, explaining why documents can't be edited */
  'common.reconnecting.toast.description': undefined, // 'Documents are read-only until the connection is restored.'
  /** The title of the reconnecting toast */
  'common.reconnecting.toast.title': 'Попытка подключения…',

  /** Tooltip when a variant has more than one condition that is not in the configured list. */
  'conditions.mismatch.multiple': undefined, // 'This variant uses conditions that are no longer configured. Edit the variant to fix it.'
  /** Tooltip when a stored condition key is not in the configured list. */
  'conditions.mismatch.unknown-key': undefined, // 'The condition "{{key}}" is not in the configured list. Edit the variant to fix it.'
  /** Tooltip when a stored condition value is not in the configured list for that key. */
  'conditions.mismatch.unknown-value': undefined, // 'The value "{{value}}" is not valid for "{{key}}". Edit the variant to fix it.'

  /** --- Configuration issues --- */
  /** Default label text on configuration issues button */
  'configuration-issues.button.label': 'Проблемы с конфигурацией',
  /** Tooltip displayed on configuration issues button */
  'configuration-issues.button.tooltip': 'Обнаружены проблемы конфигурации',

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
  'default-menu-item.fallback-title': 'Сортировать по {{title}}',

  /** Title for the default ordering/SortOrder if no orderings are provided and the caption field is found */
  'default-orderings.caption': 'Сортировать по подписи',
  /** Title for the default ordering/SortOrder if no orderings are provided and the description field is found */
  'default-orderings.description': 'Сортировать по описанию',
  /** Title for the default ordering/SortOrder if no orderings are provided and the header field is found */
  'default-orderings.header': 'Сортировать по заголовку',
  /** Title for the default ordering/SortOrder if no orderings are provided and the heading field is found */
  'default-orderings.heading': 'Сортировать по заголовку',
  /** Title for the default ordering/SortOrder if no orderings are provided and the label field is found */
  'default-orderings.label': 'Сортировать по метке',
  /** Title for the default ordering/SortOrder if no orderings are provided and the name field is found */
  'default-orderings.name': 'Сортировать по имени',
  /** Title for the default ordering/SortOrder if no orderings are provided and the title field is found */
  'default-orderings.title': 'Сортировать по названию',

  /** Toast shown when the command that registers a self-hosted studio is copied */
  'deploy-studio-command.copied': undefined, // 'Command copied'
  /** Button that copies the command that registers a self-hosted studio */
  'deploy-studio-command.copy': undefined, // 'Copy command'
  /** Toast shown when the command that registers a self-hosted studio fails to copy */
  'deploy-studio-command.copy-failed': undefined, // 'Couldn\'t copy the command'
  /** Description of the toast shown when the command that registers a self-hosted studio fails to copy */
  'deploy-studio-command.copy-failed.description': undefined, // 'Select the command and copy it yourself.'

  /** Menu item that opens Studio diagnostics */
  'diagnostics.menu-item': 'Диагностика',

  /** Label for action that closes divergence inspector */
  'divergence.action.close.label': 'Закрыть',
  /** Label for action that marks divergence as resolved */
  'divergence.action.markResolved.label': 'Игнорировать',
  /** Label for action that moves inspector to the next divergence in the document */
  'divergence.action.next.label': 'Следующее',
  /** Label for action that moves inspector to the previous divergence in the document */
  'divergence.action.previous.label': 'Предыдущее',
  /** Label for action that replaces the node's value in the current version with its latest value in the upstream version */
  'divergence.action.takeFromUpstream.label': 'Скопировать из базового варианта',
  /** Verb to describe the node's value changed */
  'divergence.effect.changed': 'изменено',
  /** Summary of the change that occurred */
  'divergence.effect.summary': '{{title}}: {{effect}} в версии {{versionName}}',
  /** Description of the position of the current divergence being inspected, compared to the total count of divergences */
  'divergence.pagination': '{{position}} из {{count}}',
  /** Label for divergences in multiple nodes */
  'divergence.unresolved-divergence_few': undefined, // '{{count}} unresolved changes in {{versionName}} version'
  /** Label for divergences in multiple nodes */
  'divergence.unresolved-divergence_many': undefined, // '{{count}} unresolved changes in {{versionName}} version'
  /** Label for divergence in a single node */
  'divergence.unresolved-divergence_one': 'Нерешенное изменение в версии {{versionName}}',
  /** Label for divergences in multiple nodes */
  'divergence.unresolved-divergence_other':
    'Нерешенных изменений в версии {{versionName}}: {{count}}',

  /** --- Document inventory --- */
  /** The label for the button that opens the document group inventory */
  'document-group-inventory.action.manage-versions': 'Управление версиями',
  /**
   * The label used in the feedback dialog asking how easy the document group inventory is to use
   * @deprecated no longer in use
   */
  'document-group-inventory.feedback.sentiment-label':
    'Насколько легко или сложно пользоваться новым списком версий?',
  /** The question in the version inventory's feedback dialog in a studio without Content Variants */
  'document-group-inventory.feedback.versions-sentiment-label': undefined, // 'How easy or difficult is it to create and manage document versions?'
  /** The title of the version inventory's feedback dialog in a studio without Content Variants */
  'document-group-inventory.feedback.versions-title': undefined, // 'Share feedback with Sanity on versions'
  /** The label for the input that filters the variants in the document group inventory */
  'document-group-inventory.filter-string.label': 'Фильтр {{subject}}',
  /** The title of the document group inventory panel, in its header */
  'document-group-inventory.panel-title': undefined, // 'Document inventory'
  /** The document inventory title (singular) */
  'document-group-inventory.title': '{{count}} {{subject}}',
  /** The document inventory title (plural) */
  'document-group-inventory.title_few': undefined, // '{{count}} {{subject}}'
  /** The document inventory title (plural) */
  'document-group-inventory.title_many': undefined, // '{{count}} {{subject}}'
  /** The document inventory title (plural) */
  'document-group-inventory.title_one': '{{count}} {{subject}}',
  /** The document inventory title (plural) */
  'document-group-inventory.title_other': '{{count}} {{subject}}',
  /** The label text that indicates an item in the document group inventory is currently being viewed */
  'document-group-inventory.viewing-item-label': 'просмотр',

  /** --- Document group --- */
  /** The label given to a document group's base variant */
  'document-group.base-variant': 'Все пользователи (по умолчанию)',
  /** The button in the inventory's action bar that clears the selection */
  'document-group.clear-selection': undefined, // 'Clear'
  /** The text of the actions that open the variant creation form and confirm the creation */
  'document-group.create-variant': 'Создать вариант',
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
  'document-group.delete.cancel-button.text': 'Отмена',
  /** Used in `document-group.delete.cdr-summary.title` */
  'document-group.delete.cdr-summary.document-count_few': undefined, // '{{count}} documents'
  /** Used in `document-group.delete.cdr-summary.title` */
  'document-group.delete.cdr-summary.document-count_many': undefined, // '{{count}} documents'
  /** Used in `document-group.delete.cdr-summary.title` */
  'document-group.delete.cdr-summary.document-count_one': '1 документ',
  /** Used in `document-group.delete.cdr-summary.title` */
  'document-group.delete.cdr-summary.document-count_other': 'Документов: {{count}}',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'document-group.delete.cdr-summary.subtitle_few': undefined, // 'Datasets: {{datasets}}'
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'document-group.delete.cdr-summary.subtitle_many': undefined, // 'Datasets: {{datasets}}'
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'document-group.delete.cdr-summary.subtitle_one': 'Набор данных: {{datasets}}',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'document-group.delete.cdr-summary.subtitle_other': 'Наборы данных: {{datasets}}',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'document-group.delete.cdr-summary.subtitle_unavailable_few': undefined, // 'Unavailable datasets'
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'document-group.delete.cdr-summary.subtitle_unavailable_many': undefined, // 'Unavailable datasets'
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'document-group.delete.cdr-summary.subtitle_unavailable_one': 'Недоступный набор данных',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'document-group.delete.cdr-summary.subtitle_unavailable_other': 'Недоступные наборы данных',
  /** The text that appears in the title `<summary>` that includes the list of CDRs (plural) */
  'document-group.delete.cdr-summary.title_few': undefined, // '{{documentCount}} in {{count}} datasets'
  /** The text that appears in the title `<summary>` that includes the list of CDRs (plural) */
  'document-group.delete.cdr-summary.title_many': undefined, // '{{documentCount}} in {{count}} datasets'
  /** The text that appears in the title `<summary>` that includes the list of CDRs (singular) */
  'document-group.delete.cdr-summary.title_one': '{{documentCount}} в другом наборе данных',
  /** The text that appears in the title `<summary>` that includes the list of CDRs (plural) */
  'document-group.delete.cdr-summary.title_other':
    '{{documentCount}} в других наборах данных ({{count}})',
  /** Appears when hovering over the copy button to copy */
  'document-group.delete.cdr-table.copy-id-button.tooltip': 'Скопировать ID в буфер обмена',
  /** The header for the dataset column in the list of cross-dataset references found */
  'document-group.delete.cdr-table.dataset.label': 'Набор данных',
  /** The header for the document ID column in the list of cross-dataset references found */
  'document-group.delete.cdr-table.document-id.label': 'ID документа',
  /** The toast title when the copy button has been clicked but copying failed */
  'document-group.delete.cdr-table.id-copied-toast.title-failed':
    'Не удалось скопировать ID документа',
  /** The header for the project ID column in the list of cross-dataset references found */
  'document-group.delete.cdr-table.project-id.label': 'ID проекта',
  /** The label given to the delete action */
  'document-group.delete.confirm-button.text': undefined, // 'Delete'
  /** The message shown after deletion fails */
  'document-group.delete.error.message':
    'При попытке удалить этот документ произошла ошибка. Обычно это означает, что на него ссылаются другие документы.',
  /** Shown if there are references to other documents but the user does not have the permission to see the relevant document IDs */
  'document-group.delete.other-reference-count.title_few': undefined, // '{{count}} other references not shown'
  /** Shown if there are references to other documents but the user does not have the permission to see the relevant document IDs */
  'document-group.delete.other-reference-count.title_many': undefined, // '{{count}} other references not shown'
  /** Shown if there are references to other documents but the user does not have the permission to see the relevant document IDs */
  'document-group.delete.other-reference-count.title_one': '1 другая ссылка не отображается',
  /** Shown if there are references to other documents but the user does not have the permission to see the relevant document IDs */
  'document-group.delete.other-reference-count.title_other':
    'Другие ссылки не отображаются: {{count}}',
  /** Text in the tooltip of this component if hovering over the info icon */
  'document-group.delete.other-reference-count.tooltip':
    'Мы не можем отобразить метаданные для этих ссылок из-за отсутствия токена доступа для связанных наборов данных.',
  /** Appears when unable to render a document preview in the referring document list */
  'document-group.delete.preview-item.preview-unavailable.subtitle': 'ID: {{documentId}}',
  /** Appears when unable to render a document preview in the referring document list */
  'document-group.delete.preview-item.preview-unavailable.title':
    'Предварительный просмотр недоступен',
  /** Tells the user the count of how many other referring documents there are before listing them. (plural) */
  'document-group.delete.referring-document-count.text_few': undefined, // '{{count}} documents refer to “<DocumentTitle/>”'
  /** Tells the user the count of how many other referring documents there are before listing them. (plural) */
  'document-group.delete.referring-document-count.text_many': undefined, // '{{count}} documents refer to “<DocumentTitle/>”'
  /** Tells the user the count of how many other referring documents there are before listing them. (singular) */
  'document-group.delete.referring-document-count.text_one':
    '1 документ ссылается на «<DocumentTitle/>»',
  /** Tells the user the count of how many other referring documents there are before listing them. (plural) */
  'document-group.delete.referring-document-count.text_other':
    'Документов, ссылающихся на «<DocumentTitle/>»: {{count}}',
  /** Describes the list of documents that refer to the one trying to be deleted (delete) */
  'document-group.delete.referring-documents-descriptor.text':
    'Возможно, вы не сможете удалить «<DocumentTitle/>», так как на него ссылаются следующие документы:',
  /** Header of the delete dialog. `count` controls pluralization; `subject` is a translated noun (see `document-group.subject.*`) (plural) */
  'document-group.delete.title_few': undefined, // 'Delete {{count}} {{subject}}'
  /** Header of the delete dialog. `count` controls pluralization; `subject` is a translated noun (see `document-group.subject.*`) (plural) */
  'document-group.delete.title_many': undefined, // 'Delete {{count}} {{subject}}'
  /** Header of the delete dialog. `count` controls pluralization; `subject` is a translated noun (see `document-group.subject.*`) (singular) */
  'document-group.delete.title_one': 'Удалить {{count}} {{subject}}',
  /** Header of the delete dialog. `count` controls pluralization; `subject` is a translated noun (see `document-group.subject.*`) (plural) */
  'document-group.delete.title_other': 'Удалить {{count}} {{subject}}',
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
  'document-group.subject.variant_one': 'вариант',
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (plural) */
  'document-group.subject.variant_other': 'вариантов',
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (plural) */
  'document-group.subject.version_few': undefined, // 'versions'
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (plural) */
  'document-group.subject.version_many': undefined, // 'versions'
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (singular) */
  'document-group.subject.version_one': 'версия',
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (plural) */
  'document-group.subject.version_other': 'версий',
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
  'document-status.created': 'Создано {{date}}',
  /** Label to show in the document status indicating the date of the status */
  'document-status.date': '{{date}}',
  /** Label to show in the document footer indicating the last edited date of the document */
  'document-status.edited': 'Отредактировано {{date}}',
  /** Label to show in the document footer status line when a document was last published */
  'document-status.last-published': 'Последняя публикация',
  /** Label to show in the document footer indicating the document is not published*/
  'document-status.not-published': 'Не опубликовано',
  /** Label to show in the document footer indicating the published date of the document */
  'document-status.published': 'Опубликовано {{date}}',
  /** Label to show in document versions status for a published (non-live-edit) document */
  'document-status.published-at': 'Опубликовано {{date}}',
  /** Label to show in the document footer indicating the revision from date of the document */
  'document-status.revision-from': 'Ревизия от <em>{{date}}</em>',
  /** Label to show in the document footer indicating that the revision was not found */
  'document-status.revision-not-found': 'Ревизия не найдена',
  /** Accessible label of the outline diamond on a document list row: the document has no version for the selected variant, so its status marks describe the Default version. `variant` is the variant's title */
  'document-status.variant-mark.no-version': undefined, // 'No {{variant}} version, showing Default'
  /** Accessible label of the filled diamond on a document list row: the status marks describe the document's version for the selected variant. `variant` is the variant's title */
  'document-status.variant-mark.version': undefined, // '{{variant}} version'

  /** Toast description shown when saving changes is taking longer than expected */
  'document-store.slow-commit.description': 'Ваши изменения все еще сохраняются.',
  /** Toast title shown when saving changes is taking longer than expected */
  'document-store.slow-commit.title': 'Сохранение занимает больше времени, чем ожидалось',

  /**
   * Toast description shown when a document's initial value could not be
   * resolved. Includes the underlying error message.
   */
  'document.initial-value.error.description':
    'Документ открыт с пустым значением. {{errorMessage}}',
  /** Toast title shown when a document's initial value could not be resolved */
  'document.initial-value.error.title': 'Не удалось определить начальное значение',
  /** Label to indicate that a document type was not found */
  'document.type.not-found': 'Тип документа "{{type}}" не найден',

  /** Error message shown when an action cannot be performed */
  'errors.unable-to-perform-action': 'Невозможно выполнить это действие',

  /** The value of the <code>_key</code> property must be a unique string. */
  'form.error.duplicate-keys-alert.details.additional-description':
    'Значение свойства <code>_key</code> должно быть уникальной строкой.',
  /** This usually happens when items are created using an API client, and the <code>_key</code> property of each elements has been generated non-uniquely. */
  'form.error.duplicate-keys-alert.details.description':
    'Это обычно происходит, когда элементы создаются с помощью клиента API, и свойство <code>_key</code> каждого элемента было сгенерировано неуникально.',
  /** Developer info */
  'form.error.duplicate-keys-alert.details.title': 'Информация для разработчиков',
  /** Generate unique keys */
  'form.error.duplicate-keys-alert.generate-button.text': 'Сгенерировать уникальные ключи',
  /** Several items in this list share the same identifier (key). Every item must have an unique identifier. */
  'form.error.duplicate-keys-alert.summary':
    'Несколько элементов в этом списке имеют одинаковый идентификатор (ключ). Каждый элемент должен иметь уникальный идентификатор.',
  /** Non-unique keys */
  'form.error.duplicate-keys-alert.title': 'Неуникальные ключи',
  /** Error text shown when a field with a given name cannot be found in the schema or is conditionally hidden but explicitly told to render  */
  'form.error.field-not-found':
    'Поле "{{fieldName}}" не найдено среди элементов – убедитесь, что оно определено в схеме и что оно не было условно скрыто.',
  /** Add missing keys */
  'form.error.missing-keys-alert.add-button.text': 'Добавить отсутствующие ключи',
  /** The value of the <code>_key</code> property must be a unique string. */
  'form.error.missing-keys-alert.details.additional-description':
    'Значение свойства <code>_key</code> должно быть уникальной строкой.',
  /** This usually happens when items are created using an API client, and the <code>_key</code> property has not been included. */
  'form.error.missing-keys-alert.details.description':
    'Это обычно происходит, когда элементы создаются с помощью клиента API, и свойство <code>_key</code> не было включено.',
  /** Developer info */
  'form.error.missing-keys-alert.details.title': 'Информация для разработчиков',
  /** Some items in the list are missing their keys. This must be fixed in order to edit the list. */
  'form.error.missing-keys-alert.summary':
    'Некоторым элементам в списке не хватает ключей. Это должно быть исправлено для редактирования списка.',
  /** Missing keys */
  'form.error.missing-keys-alert.title': 'Отсутствующие ключи',
  /** This usually happens when items are created using an API client, or when a custom input component has added invalid data to the list. */
  'form.error.mixed-array-alert.details.description':
    'Это обычно происходит, когда элементы создаются с помощью клиента API, или когда пользовательский компонент ввода добавил неверные данные в список.',
  /** Developer info */
  'form.error.mixed-array-alert.details.title': 'Информация для разработчиков',
  /**  Remove non-object values */
  'form.error.mixed-array-alert.remove-button.text': 'Удалить необъектные значения',
  /** Some items in this list are not objects. This must be fixed in order to edit the list. */
  'form.error.mixed-array-alert.summary':
    'Некоторые элементы в этом списке не являются объектами. Это должно быть исправлено для редактирования списка.',
  /** Invalid list values */
  'form.error.mixed-array-alert.title': 'Неверные значения списка',
  /** Error text shown when form is unable to find an array item at a given indexed path */
  'form.error.no-array-item-at-index':
    'Элемент массива по индексу <code>{{index}}</code> не найден по пути <code>{{path}}</code>',
  /** Error text shown when form is unable to find an array item at a given keyed path */
  'form.error.no-array-item-at-key':
    'Элемент массива с `_key` <code>"{{key}}"</code> не найден по пути <code>{{path}}</code>',
  /** The title above the error call stack output related to the crash */
  'form.error.unhandled-runtime-error.call-stack.title': 'Стек вызовов:',
  /** The title above the error component stack provided by React's underlying ErrorBoundary component */
  'form.error.unhandled-runtime-error.component-stack.title': 'Стек компонентов:',
  /** The error message for the unhandled error that crashed the Input component during render */
  'form.error.unhandled-runtime-error.error-message': 'Ошибка: {{message}}',
  /** The title for the error card rendered inside a field in place of a crashing input */
  'form.error.unhandled-runtime-error.title': 'Необработанная ошибка времени выполнения',
  /** Tooltip / accessible label for the field actions overflow menu button */
  'form.field.actions-menu.title': 'Действия с полем',
  /** Form field deprecated label */
  'form.field.deprecated-label': 'устаревший',
  /** Fallback title shown above field if it has no defined title */
  'form.field.untitled-field-label': 'Без названия',
  /** Accessibility label for the icon that indicates the field has a validation error */
  'form.validation.has-error-aria-label': 'Есть ошибка',
  /** Accessibility label for the icon that indicates the field has validation information */
  'form.validation.has-info-aria-label': 'Есть информация',
  /** Accessibility label for the icon that indicates the field has a validation warning */
  'form.validation.has-warning-aria-label': 'Есть предупреждение',
  'form.validation.summary.errors-count_few': undefined, // '{{count}} errors'
  'form.validation.summary.errors-count_many': undefined, // '{{count}} errors'
  /** Text shown when summarizing validation information, when the field has one or more errors */
  'form.validation.summary.errors-count_one': '{{count}} ошибка',
  'form.validation.summary.errors-count_other': 'Ошибок: {{count}}',
  'form.validation.summary.warnings-count_few': undefined, // '{{count}} warnings'
  'form.validation.summary.warnings-count_many': undefined, // '{{count}} warnings'
  /** Text shown when summarizing validation information, when the field has one or more warnings */
  'form.validation.summary.warnings-count_one': '{{count}} предупреждение',
  'form.validation.summary.warnings-count_other': 'Предупреждений: {{count}}',

  'free-trial.tooltip.days-count_few': undefined, // '{{count}} days left in trial'
  'free-trial.tooltip.days-count_many': undefined, // '{{count}} days left in trial'
  /** Tooltip for free trial navbar button indicating remaining days */
  'free-trial.tooltip.days-count_one': 'До конца пробного периода остался {{count}} день',
  'free-trial.tooltip.days-count_other': 'Дней до конца пробного периода: {{count}}',
  /** Tooltip for free trial navbar button, once trial has ended */
  'free-trial.tooltip.trial-finished': 'Перейдите на расширенный тарифный план',

  /**
   * Label for "contact sales" call to action
   * These are titles for fallback links in the event the help & resources endpoint isn't able to be fetched
   */
  'help-resources.action.contact-sales': 'Связаться с отделом продаж',
  /**
   * Label for "help and support" call to action
   * These are titles for fallback links in the event the help & resources endpoint isn't able to be fetched
   */
  'help-resources.action.help-and-support': 'Помощь и поддержка',
  /**
   * Label for "join our community" call to action
   * These are titles for fallback links in the event the help & resources endpoint isn't able to be fetched
   */
  'help-resources.action.join-our-community': 'Присоединиться к нашему сообществу',
  /** Information for what the latest sanity version is */
  'help-resources.latest-sanity-version': 'Последняя версия — v{{latestVersion}}',
  /** Text for link to register a studio */
  'help-resources.register-studio': 'Зарегистрировать студию',
  /** Explains the command in the dialog that "Register studio" opens */
  'help-resources.register-studio-dialog.description': undefined, // 'Run this command from the studio\'s project folder. It registers the studio with your project, adds it to Dashboard, and deploys its schema.'
  /** Link to the docs from the dialog that "Register studio" opens */
  'help-resources.register-studio-dialog.learn-more': undefined, // 'Learn about registering studios'
  /** Title of the dialog that "Register studio" opens */
  'help-resources.register-studio-dialog.title': undefined, // 'Register this studio'
  /** Name of the sanity studio */
  'help-resources.studio': 'Sanity Studio',
  /** Menu item for registered studios (i.e. copies app id) */
  'help-resources.studio-app-id': 'ID приложения',
  /** Menu item for reloading Studio to update */
  'help-resources.studio-auto-update-now': 'Перезагрузить для обновления до v{{newVersion}}',
  /** Information for what studio version the current studio is running */
  'help-resources.studio-version': 'Sanity Studio v{{studioVersion}}',
  /** Subtitle for the studio version menu item when the running or pinned version is deprecated */
  'help-resources.studio-version-deprecated': undefined, // 'v{{version}} is deprecated'
  /** Title for help and resources menus */
  'help-resources.title': 'Помощь и ресурсы',
  /** Label for studio's which are up to date */
  'help-resources.up-to-date': 'Актуальная версия',
  /** Version text */
  'help-resources.version': 'v{{version}}',

  /** Accessibility label for the close button of the incoming references inspector */
  'incoming-references.close-button-aria-label': undefined, // 'Close incoming references'
  /**Incoming references inspector title */
  'incoming-references.title': 'Входящие ссылки',

  /** Text for button to cancel an ongoing upload */
  'input.files.common.cancel-upload': 'Отменить загрузку',
  /** Text for menuitem upload button default asset source */
  'input.files.common.upload-placeholder.file-input-button.default-source.badge': 'По умолчанию',
  /** Text for file input button in upload placeholder */
  'input.files.common.upload-placeholder.file-input-button.text': 'Загрузить',
  /** Uploading <FileName/> */
  'input.files.common.upload-progress': 'Загрузка <FileName/>',
  /** The referenced document cannot be opened, because the URL failed to be resolved */
  'input.reference.document-cannot-be-opened.failed-to-resolve-url':
    'Этот документ нельзя открыть (не удалось определить URL студии)',

  /** Label for adding item after a specific array item */
  'inputs.array.action.add-after': 'Добавить элемент после',
  /** Label for adding item before a specific array item */
  'inputs.array.action.add-before': 'Добавить элемент до',
  /** Label for adding array item action when the schema allows for only one schema type */
  'inputs.array.action.add-item': 'Добавить элемент',
  /**
   * Label for adding one array item action when the schema allows for multiple schema types,
   * eg. will prompt the user to select a type once triggered
   */
  'inputs.array.action.add-item-select-type': 'Добавить элемент...',
  /** Label for copying an array item  */
  'inputs.array.action.copy': 'Копировать',
  /** Array drag handle button tooltip */
  'inputs.array.action.drag.tooltip': 'Перетащите для изменения порядка',
  /** Label for duplicating an array item  */
  'inputs.array.action.duplicate': 'Дублировать',
  /** Label for editing the item of a specific type, eg "Edit Person" */
  'inputs.array.action.edit': 'Редактировать {{itemTypeTitle}}',
  /** Tooltip text explaining why adding items is disabled when array max is reached */
  'inputs.array.action.max-reached': 'Достигнуто максимальное количество элементов',
  /** Label for removing an array item action  */
  'inputs.array.action.remove': 'Удалить',
  /** Label for removing action when an array item has an error  */
  'inputs.array.action.remove-invalid-item': 'Удалить',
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
  'inputs.array.action.view': 'Просмотреть {{itemTypeTitle}}',
  /** Error description for the array item tooltip that explains that the current item can still be moved or deleted but not edited since the schema definition is not found */
  'inputs.array.error.can-delete-but-no-edit-description':
    'Вы все еще можете переместить или удалить этот элемент, но его нельзя редактировать, поскольку определение схемы для его типа нигде не найдено.',
  /** Error description for toast when array could not resolve the initial value */
  'inputs.array.error.cannot-resolve-initial-value-description': undefined, // 'Unable to resolve initial value for type: {{schemaTypeTitle}}: {{errorMessage}}.'
  /** Error label for toast when array could not resolve the initial value */
  'inputs.array.error.cannot-resolve-initial-value-title':
    'Невозможно определить исходное значение для типа: {{schemaTypeTitle}}: {{errorMessage}}.',
  /** Error label for toast when trying to upload multiple array items of a type that cannot be converted to array */
  'inputs.array.error.cannot-upload-unable-to-convert_few': undefined, // 'The following items can\'t be uploaded because there\'s no known conversion from content types to array item:'
  /** Error label for toast when trying to upload multiple array items of a type that cannot be converted to array */
  'inputs.array.error.cannot-upload-unable-to-convert_many': undefined, // 'The following items can\'t be uploaded because there\'s no known conversion from content types to array item:'
  /** Error label for toast when trying to upload one array item of a type that cannot be converted to array */
  'inputs.array.error.cannot-upload-unable-to-convert_one':
    'Следующий элемент не может быть загружен, потому что нет известного преобразования из типа содержимого в элемент массива:',
  /** Error label for toast when trying to upload multiple array items of a type that cannot be converted to array */
  'inputs.array.error.cannot-upload-unable-to-convert_other':
    'Следующие элементы нельзя загрузить, потому что неизвестно, как преобразовать эти типы содержимого в элемент массива:',
  /** Error description for the array item tooltip that explains that the current type item is not valid for the list  */
  'inputs.array.error.current-schema-not-declare-description':
    'Текущая схема не объявляет элементы типа <code>{{typeName}}</code> допустимыми для этого списка. Это может означать, что тип был удален как допустимый тип элемента, или кто-то другой добавил его в свою локальную схему, которая еще не развернута.',
  /** Error description to show how the item is being represented in the json format */
  'inputs.array.error.json-representation-description':
    'Представление этого элемента в формате JSON:',
  /** Error description for the array item tooltip that explains what the error means with more context */
  'inputs.array.error.type-is-incompatible-prompt':
    'Элемент типа <code>{{typeName}}</code> не допустим для этого списка',
  /** Error title for when an item type within an array input is incompatible, used in the tooltip */
  'inputs.array.error.type-is-incompatible-title': 'Почему это происходит?',
  /** Error label for unexpected errors in the Array Input */
  'inputs.array.error.unexpected-error': 'Неожиданная ошибка: {{error}}',
  /** Label for the array insert menu all items filter  */
  'inputs.array.insert-menu.filter.all-items': 'Все',
  /** Label for when the array insert menu search shows no items */
  'inputs.array.insert-menu.search.no-results': 'Элементы не найдены',
  /** Placeholder for the array insert menu search field */
  'inputs.array.insert-menu.search.placeholder': 'Поиск',
  /** Tooltip for the array insert menu grid view toggle */
  'inputs.array.insert-menu.toggle-grid-view.tooltip': 'Переключить вид сетки',
  /** Tooltip for the array insert menu list view toggle */
  'inputs.array.insert-menu.toggle-list-view.tooltip': 'Переключить вид списка',
  /** Label for when the array input doesn't have any items */
  'inputs.array.no-items-label': 'Нет элементов',
  /** Label for read only array fields */
  'inputs.array.read-only-label': 'Это поле только для чтения',
  /** Label for when the array input is resolving the initial value for the item */
  'inputs.array.resolving-initial-value': 'Определение исходного значения…',
  /** Tooltip content when boolean input is disabled */
  'inputs.boolean.disabled': 'Отключено',
  /** Warning label when selected datetime is in the past */
  'inputs.dateTime.past-date-warning': 'Выберите дату в будущем.',
  /** Placeholder value for datetime input */
  'inputs.datetime.placeholder': 'например, {{example}}',
  /** Acessibility label for button to open file options menu */
  'inputs.file.actions-menu.file-options.aria-label': 'Открыть меню параметров файла',
  /** Unknown member kind: `{{kind}}` */
  'inputs.file.error.unknown-member-kind': 'Неизвестный тип элемента: {{kind}}',
  /** The value of this field is not a valid file. Resetting this field will let you choose a new file. */
  'inputs.file.invalid-file-warning.description':
    'Значение этого поля не является допустимым файлом. Сброс этого поля позволит вам выбрать новый файл.',
  /** Reset value */
  'inputs.file.invalid-file-warning.reset-button.text': 'Сбросить значение',
  /** Invalid file value */
  'inputs.file.invalid-file-warning.title': 'Недопустимое значение файла',
  /** The upload could not be completed at this time. */
  'inputs.file.upload-failed.description': 'Загрузка не может быть завершена в настоящее время.',
  /** Upload failed */
  'inputs.file.upload-failed.title': 'Загрузка не удалась',
  /** Private access policy badge label */
  'inputs.files.common.access-policy.private.label': 'Закрытый ресурс',
  /** Private access policy badge tooltip */
  'inputs.files.common.access-policy.private.tooltip':
    'Доступ через CDN ограничен подписанными URL',
  /** Clear field */
  'inputs.files.common.actions-menu.clear-field.label': 'Очистить поле',
  /** Copy URL */
  'inputs.files.common.actions-menu.copy-url.label': 'Копировать URL',
  /** Download */
  'inputs.files.common.actions-menu.download.label': 'Скачать',
  /** The URL is copied to the clipboard */
  'inputs.files.common.actions-menu.notification.url-copied': 'URL скопирован в буфер обмена',
  /** Open in source */
  'inputs.files.common.actions-menu.open-in-source.label': 'Открыть в {{sourceName}}',
  /** Replace */
  'inputs.files.common.actions-menu.replace.label': 'Заменить',
  /** Upload */
  'inputs.files.common.actions-menu.upload.label': 'Загрузить',
  /** Drop to upload */
  'inputs.files.common.drop-message.drop-to-upload': 'Перетащите для загрузки',
  /** Drop to upload `{{count}}` files */
  'inputs.files.common.drop-message.drop-to-upload-multi_few': undefined, // 'Drop to upload {{count}} files'
  /** Drop to upload `{{count}}` files */
  'inputs.files.common.drop-message.drop-to-upload-multi_many': undefined, // 'Drop to upload {{count}} files'
  /** Drop to upload `{{count}}` file */
  'inputs.files.common.drop-message.drop-to-upload-multi_one':
    'Перетащите для загрузки {{count}} файла',
  /** Drop to upload `{{count}}` files */
  'inputs.files.common.drop-message.drop-to-upload-multi_other':
    'Перетащите, чтобы загрузить файлы ({{count}})',
  /** Can't upload any of these files here */
  'inputs.files.common.drop-message.drop-to-upload.no-accepted-file-message_few': undefined, // 'Can\'t upload any of these files here'
  /** Can't upload any of these files here */
  'inputs.files.common.drop-message.drop-to-upload.no-accepted-file-message_many': undefined, // 'Can\'t upload any of these files here'
  /** Can't upload this file here */
  'inputs.files.common.drop-message.drop-to-upload.no-accepted-file-message_one':
    'Невозможно загрузить этот файл здесь',
  /** Can't upload any of these files here */
  'inputs.files.common.drop-message.drop-to-upload.no-accepted-file-message_other':
    'Ни один из этих файлов нельзя загрузить сюда',
  /** `{{count}}` files can't be uploaded here */
  'inputs.files.common.drop-message.drop-to-upload.rejected-file-message_few': undefined, // '{{count}} files can\'t be uploaded here'
  /** `{{count}}` files can't be uploaded here */
  'inputs.files.common.drop-message.drop-to-upload.rejected-file-message_many': undefined, // '{{count}} files can\'t be uploaded here'
  /** `{{count}}` file can't be uploaded here */
  'inputs.files.common.drop-message.drop-to-upload.rejected-file-message_one':
    '{{count}} файл не может быть загружен здесь',
  /** `{{count}}` files can't be uploaded here */
  'inputs.files.common.drop-message.drop-to-upload.rejected-file-message_other':
    'Файлов, которые нельзя загрузить сюда: {{count}}',
  'inputs.files.common.placeholder.cannot-upload-some-files_few': undefined, // 'Cannot upload {{count}} files'
  'inputs.files.common.placeholder.cannot-upload-some-files_many': undefined, // 'Cannot upload {{count}} files'
  /** Cannot upload `{{count}}` files */
  'inputs.files.common.placeholder.cannot-upload-some-files_one': 'Невозможно загрузить файл',
  'inputs.files.common.placeholder.cannot-upload-some-files_other':
    'Невозможно загрузить файлы ({{count}})',
  /** Drag or paste type here */
  'inputs.files.common.placeholder.drag-or-paste-to-upload_file':
    'Перетащите или вставьте файл сюда',
  /** Drag or paste image here */
  'inputs.files.common.placeholder.drag-or-paste-to-upload_image':
    'Перетащите или вставьте изображение сюда',
  /** Drop to upload file */
  'inputs.files.common.placeholder.drop-to-upload_file': 'Перетащите для загрузки файла',
  /** Drop to upload image */
  'inputs.files.common.placeholder.drop-to-upload_image': 'Перетащите для загрузки изображения',
  /** Read only */
  'inputs.files.common.placeholder.read-only': 'Только для чтения',
  /** Select asset source destination for files to upload */
  'inputs.files.common.placeholder.select-asset-source-upload-destination': 'Загрузить файлы в:',
  /** Can't upload files here */
  'inputs.files.common.placeholder.upload-not-supported': 'Загрузка файлов здесь невозможна',
  /** Clear upload */
  'inputs.files.common.stale-upload-warning.clear': 'Очистить загрузку',
  /** An upload has made no progress for at least `{{staleThresholdMinutes}}` minutes and likely got interrupted. You can safely clear the incomplete upload and try uploading again. */
  'inputs.files.common.stale-upload-warning.description':
    'Загрузка не продвигалась как минимум {{staleThresholdMinutes}} минут и, вероятно, была прервана. Вы можете безопасно очистить незавершенную загрузку и попробовать загрузить снова.',
  /** Incomplete upload */
  'inputs.files.common.stale-upload-warning.title': 'Незавершенная загрузка',
  /** Select file */
  'inputs.files.select-dialog.title': 'Выбрать файл для «{{targetTitle}}»',
  /** Tooltip text for action to crop image */
  'inputs.image.actions-menu.crop-image-tooltip': 'Обрезать изображение',
  /** Accessibility label for button to open image edit dialog */
  'inputs.image.actions-menu.edit-details.aria-label': 'Открыть диалог редактирования изображения',
  /** Accessibility label for button to open image options menu */
  'inputs.image.actions-menu.options.aria-label': 'Открыть меню опций изображения',
  /** Cannot upload this file here */
  'inputs.image.drag-overlay.cannot-upload-here': 'Здесь нельзя загружать этот файл',
  /** Drop image to upload */
  'inputs.image.drag-overlay.drop-to-upload-image': 'Перетащите изображение для загрузки',
  /** This field is read only */
  'inputs.image.drag-overlay.this-field-is-read-only': 'Это поле только для чтения',
  /** Image could not be loaded due to possible access restrictions */
  'inputs.image.error.possible-access-restriction':
    'Не удалось загрузить изображение. Это может быть связано с ограничениями доступа.',
  /** Unknown member kind: `{{kind}}` */
  'inputs.image.error.unknown-member-kind': 'Неизвестный тип элемента: {{kind}}',
  /** Edit hotspot and crop */
  'inputs.image.hotspot-dialog.title': 'Редактировать хотспот и обрезку',
  /** The value of this field is not a valid image. Resetting this field will let you choose a new image. */
  'inputs.image.invalid-image-warning.description':
    'Значение этого поля не является допустимым изображением. Сброс этого поля позволит вам выбрать новое изображение.',
  /** Reset value */
  'inputs.image.invalid-image-warning.reset-button.text': 'Сбросить значение',
  /** Invalid image value */
  'inputs.image.invalid-image-warning.title': 'Недопустимое значение изображения',
  /** Preview of uploaded image */
  'inputs.image.preview-uploaded-image': 'Предварительный просмотр загруженного изображения',
  /** Select image */
  'inputs.image.select-dialog.title': 'Выбрать изображение для «{{targetTitle}}»',
  /** The upload could not be completed at this time. */
  'inputs.image.upload-error.description': 'Загрузка не может быть завершена в данный момент.',
  /** Upload failed */
  'inputs.image.upload-error.title': 'Ошибка загрузки',
  /** Adjust the rectangle to crop image. Adjust the circle to specify the area that should always be visible. */
  'inputs.imagetool.description':
    'Настройте прямоугольник для обрезки изображения. Настройте круг, чтобы указать область, которая всегда должна быть видна.',
  /** Error: `{{errorMessage}}` */
  'inputs.imagetool.load-error': 'Ошибка: {{errorMessage}}',
  /** Hotspot & Crop */
  'inputs.imagetool.title': 'Хотспот и обрезка',
  /** Warnings displayed to developers when using the crop/hotspot tool on vector images, notifying them that crops/hotspot are not respected when serving the image in vector format. For the crop/hotspot to apply, images must be served in a raster format such as JPG or PNG, by appending eg `fm=jpg` to the image url, or calling `format('jpg')` if using `@sanity/image-url` */
  'inputs.imagetool.vector-warning.developer-info':
    "Asset Pipeline не поддерживает хотспот и обрезку для векторных форматов. Чтобы включить хотспот и обрезку, выводите это изображение в любом из поддерживаемых растровых форматов. Например, добавьте <code>fm=jpg</code> в <ImageUrlDocumentationLink>URL изображения</ImageUrlDocumentationLink> или вызовите <code>.format('png')</code> в <ImageUrlPackageDocumentationLink>@sanity/image-url</ImageUrlPackageDocumentationLink>.",
  /** See developer info */
  'inputs.imagetool.vector-warning.expand-developer-info': 'Показать информацию для разработчиков',
  /** Gotcha: Serving vector images with hotspot and crop from the Sanity Image API */
  'inputs.imagetool.vector-warning.title':
    'Внимание: хотспот и обрезка могут не примениться к этому изображению там, где оно показывается.',
  /** Convert to `{{targetType}}` */
  'inputs.invalid-value.convert-button.text': 'Преобразовать в {{targetType}}',
  /** The current value (<code>`{{actualType}}`</code>) */
  'inputs.invalid-value.current-type': 'Текущее значение (<code>{{actualType}}</code>)',
  /** The property value is stored as a value type that does not match the expected type. */
  'inputs.invalid-value.description':
    'Значение свойства сохранено как тип значения, который не соответствует ожидаемому типу.',
  /** The value of this property must be of type <code>`{{validType}}`</code> according to the schema. */
  'inputs.invalid-value.details.description':
    'Значение этого свойства должно быть типа <code>{{validType}}</code> согласно схеме.',
  /** Only the following types are valid here according to schema: */
  'inputs.invalid-value.details.multi-type-description':
    'Только следующие типы допустимы здесь согласно схеме:',
  /** Mismatching value types typically occur when the schema has recently been changed. */
  'inputs.invalid-value.details.possible-reason':
    'Несоответствие типов значений обычно происходит, когда схема недавно была изменена.',
  /** Developer info */
  'inputs.invalid-value.details.title': 'Информация для разработчиков',
  /** -- Invalid Value Input -- */
  /** Reset value */
  'inputs.invalid-value.reset-button.text': 'Сбросить значение',
  /** Invalid property value */
  'inputs.invalid-value.title': 'Недопустимое значение свойства',
  /** Title for the "All fields" field group */
  'inputs.object.field-group-tabs.all-fields-title': 'Все поля',
  /** Aria label for the "Field groups" select control on smaller screens */
  'inputs.object.field-group-tabs.aria-label': 'Группы полей',
  /** Text shown in field group select for a group with error validation */
  'inputs.object.field-group-tabs.validation-error': 'ошибка',
  /** Text shown in field group select for a group with info validation */
  'inputs.object.field-group-tabs.validation-info': 'информация',
  /** Text shown in field group select for a group with warning validation */
  'inputs.object.field-group-tabs.validation-warning': 'предупреждение',
  /** Read-only field description */
  'inputs.object.unknown-fields.read-only.description':
    'Согласно схеме документа это поле <strong>доступно только для чтения</strong>, и его значение нельзя удалить. Чтобы удалять его в Studio, уберите поле <code>readOnly</code> из родительского типа в схеме.',
  /** Fallback description shown when the unknown reference preview cannot be loaded */
  'inputs.object.unknown-fields.reference.preview.unavailable':
    'Не удалось загрузить предварительный просмотр для ссылки «{{documentId}}».',
  /** Remove field */
  'inputs.object.unknown-fields.remove-field-button.text': 'Удалить поле',
  'inputs.object.unknown-fields.warning.description_few': undefined, // 'Encountered {{count}} fields that are not defined in the schema.'
  'inputs.object.unknown-fields.warning.description_many': undefined, // 'Encountered {{count}} fields that are not defined in the schema.'
  /** Encountered `{{count}}` fields that are not defined in the schema. */
  'inputs.object.unknown-fields.warning.description_one':
    'Обнаружено поле, которое не определено в схеме.',
  'inputs.object.unknown-fields.warning.description_other':
    'Обнаружены поля, которые не определены в схеме: {{count}}.',
  'inputs.object.unknown-fields.warning.details.description_few': undefined, // 'These fields are not defined in the document’s schema, which could mean that the field definitions have been removed or that someone else has added them to their own local project and have not deployed their changes yet.'
  'inputs.object.unknown-fields.warning.details.description_many': undefined, // 'These fields are not defined in the document’s schema, which could mean that the field definitions have been removed or that someone else has added them to their own local project and have not deployed their changes yet.'
  /** Detailed description of unknown field warning */
  'inputs.object.unknown-fields.warning.details.description_one':
    'Это поле не определено в схеме, что может означать, что определение поля было удалено или кто-то другой добавил его в свой локальный проект и еще не развернул свои изменения.',
  'inputs.object.unknown-fields.warning.details.description_other':
    'Эти поля не определены в схеме документа. Возможно, их определения были удалены или кто-то другой добавил их в свой локальный проект и еще не развернул изменения.',
  /** Developer info */
  'inputs.object.unknown-fields.warning.details.title': 'Информация для разработчиков',
  'inputs.object.unknown-fields.warning.title_few': undefined, // 'Unknown fields found'
  'inputs.object.unknown-fields.warning.title_many': undefined, // 'Unknown fields found'
  /** Unknown field found */
  'inputs.object.unknown-fields.warning.title_one': 'Обнаружено неизвестное поле',
  'inputs.object.unknown-fields.warning.title_other': 'Обнаружены неизвестные поля',
  /** Collapse the editor to save screen space  */
  'inputs.portable-text.action.collapse-editor': 'Свернуть редактор',
  /** Aria label for action to edit an existing annotation */
  'inputs.portable-text.action.edit-annotation-aria-label': 'Редактировать аннотацию',
  /** Expand the editor to give more editing space */
  'inputs.portable-text.action.expand-editor': 'Развернуть редактор',
  /** Label label for action to insert a block of a given type (`{{typeName}}`) */
  'inputs.portable-text.action.insert-block': 'Вставить {{typeName}}',
  /** Accessibility label for action to insert a block of a given type (`{{typeName}}`) */
  'inputs.portable-text.action.insert-block-aria-label': 'Вставить {{typeName}} (блок)',
  /** Label for action to insert an inline object of a given type (`{{typeName}}`) */
  'inputs.portable-text.action.insert-inline-object': 'Вставить {{typeName}}',
  /** Accessibility label for action to insert an inline object of a given type (`{{typeName}}`) */
  'inputs.portable-text.action.insert-inline-object-aria-label':
    'Вставить {{typeName}} (встроенный)',
  /** Aria label for action to remove an annotation */
  'inputs.portable-text.action.remove-annotation-aria-label': 'Удалить аннотацию',
  /** Label for activate on focus with context of click and not focused */
  'inputs.portable-text.activate-on-focus-message_click': 'Щелкните для активации',
  /** Label for activate on focus with context of click and focused */
  'inputs.portable-text.activate-on-focus-message_click-focused':
    'Щелкните или нажмите пробел для активации',
  /** Label for activate on focus with context of tap and not focused */
  'inputs.portable-text.activate-on-focus-message_tap': 'Коснитесь для активации',
  /** Aria label for the annotation object */
  'inputs.portable-text.annotation-aria-label': 'Объект аннотации',
  /** Title for dialog that allows editing an annotation */
  'inputs.portable-text.annotation-editor.title': 'Редактировать {{schemaType}}',
  /** Title of the default "link" annotation */
  'inputs.portable-text.annotation.link': 'Ссылка',
  /** Aria label for the block object */
  'inputs.portable-text.block.aria-label': 'Блочный объект',
  /** Label for action to edit a block item, in the case where it is editable */
  'inputs.portable-text.block.edit': 'Редактировать',
  /** Accessibility label for the button that opens the actions menu on blocks */
  'inputs.portable-text.block.open-menu-aria-label': 'Открыть меню',
  /** Label for action to open a reference, in the case of block-level reference types */
  'inputs.portable-text.block.open-reference': 'Открыть ссылку',
  /** Label for action to remove a block item */
  'inputs.portable-text.block.remove': 'Удалить',
  /** Label for action to view a block item, in the case where it is read-only and thus cannot be edited */
  'inputs.portable-text.block.view': 'Просмотреть',
  /** Title of the "code" decorator */
  'inputs.portable-text.decorator.code': 'Код',
  /** Title of the "em" (emphasis) decorator */
  'inputs.portable-text.decorator.emphasis': 'Курсив',
  /** Title of the "strike-through" decorator */
  'inputs.portable-text.decorator.strike-through': 'Зачеркнутый',
  /** Title of the "strong" decorator */
  'inputs.portable-text.decorator.strong': 'Жирный',
  /** Title of the "underline" decorator */
  'inputs.portable-text.decorator.underline': 'Подчеркнутый',
  /** Placeholder text for when the editor is empty */
  'inputs.portable-text.empty-placeholder': 'Пусто',
  /** Aria label for the block object */
  'inputs.portable-text.inline-block.aria-label': 'Встроенный объект',
  /** Label for action to edit an inline object item */
  'inputs.portable-text.inline-object.edit': 'Редактировать объект',
  /** Aria label for icon for action to edit an inline object item */
  'inputs.portable-text.inline-object.edit-aria-label': 'Редактировать объект',
  /** Label for action to remove an inline object item */
  'inputs.portable-text.inline-object.remove': 'Удалить объект',
  /** Aria label for icon for action to remove an inline object item */
  'inputs.portable-text.inline-object.remove-aria-label': 'Удалить объект',
  /** Disclaimer text shown on invalid Portable Text value, when an action is available to unblock the user, but it is not guaranteed to be safe */
  'inputs.portable-text.invalid-value.action-disclaimer':
    'ПРИМЕЧАНИЕ: Обычно безопасно выполнять действие выше, но если вы сомневаетесь, свяжитесь с ответственными за настройку вашей студии.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` has a child with key `{{childKey}}` of type `{{childType}}` which is not allowed by the schema definition */
  'inputs.portable-text.invalid-value.disallowed-child-type.action': 'Удалить объект',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` has a child with key `{{childKey}}` of type `{{childType}}` which is not allowed by the schema definition */
  'inputs.portable-text.invalid-value.disallowed-child-type.description':
    'Дочерний элемент с ключом {{childKey}} блока с ключом <code>{{key}}</code> имеет тип <code>{{childType}}</code>, который не разрешен определением схемы.',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` has a type (`{{typeName}}`) that is not an allowed block type for this field */
  'inputs.portable-text.invalid-value.disallowed-type.action': 'Удалить блок',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` has a type (`{{typeName}}`) that is not an allowed block type for this field */
  'inputs.portable-text.invalid-value.disallowed-type.description':
    'Блок с ключом <code>{{key}}</code> имеет тип <code>{{typeName}}</code>, который не разрешен определением схемы.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` contains no children */
  'inputs.portable-text.invalid-value.empty-children.action': 'Вставить пустой текстовый спан',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` contains no children */
  'inputs.portable-text.invalid-value.empty-children.description':
    'Текстовый блок с ключом <code>{{key}}</code> не имеет текстовых спанов.',
  /** Label for the button to ignore invalid values in the Portable Text editor */
  'inputs.portable-text.invalid-value.ignore-button.text': 'Игнорировать',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` has a `_type` property that is set to `block`, but the block type defined in schema has a different name (`{{expectedTypeName}}`) */
  'inputs.portable-text.invalid-value.incorrect-block-type.action':
    'Использовать тип <code>{{expectedTypeName}}</code>',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` has a `_type` property that is set to `block`, but the block type defined in schema has a different name (`{{expectedTypeName}}`) */
  'inputs.portable-text.invalid-value.incorrect-block-type.description':
    'Блок с ключом <code>{{key}}</code> имеет неверное имя типа. Согласно схеме, это должно быть <code>{{expectedTypeName}}</code>.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` has a span with key `{{childKey}}` that has a missing or invalid `text` property */
  'inputs.portable-text.invalid-value.invalid-span-text.action':
    'Установить пустое текстовое значение',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` has a span with key `{{childKey}}` that has a missing or invalid `text` property */
  'inputs.portable-text.invalid-value.invalid-span-text.description':
    'Спан с ключом {{childKey}} блока с ключом <code>{{key}}</code> имеет отсутствующее или неверное свойство <code>text</code>.',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` is missing a `_type` property, but seems to be a block of type `{{expectedTypeName}}` */
  'inputs.portable-text.invalid-value.missing-block-type.action':
    'Использовать тип <code>{{expectedTypeName}}</code>',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` is missing a `_type` property, but seems to be a block of type `{{expectedTypeName}}` */
  'inputs.portable-text.invalid-value.missing-block-type.description':
    'Блок с ключом <code>{{key}}</code> не имеет имени типа. Согласно схеме, это должно быть <code>{{expectedTypeName}}</code>.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` has a child at `{{index}}` which is missing `_key` property */
  'inputs.portable-text.invalid-value.missing-child-key.action': 'Присвоить случайный ключ',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` has a child at `{{index}}` which is missing `_key` property */
  'inputs.portable-text.invalid-value.missing-child-key.description':
    'Дочерний элемент на позиции <code>{{index}}</code> блока с ключом <code>{{key}}</code> не имеет свойства <code>_key</code>.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` has a child with key `{{childKey}}` which is missing a `_type` property */
  'inputs.portable-text.invalid-value.missing-child-type.action': 'Удалить объект',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` has a child with key `{{childKey}}` which is missing a `_type` property */
  'inputs.portable-text.invalid-value.missing-child-type.description':
    'Дочерний элемент с ключом {{childKey}} блока с ключом <code>{{key}}</code> не имеет свойства <code>_type</code>.',
  /** Action presented when the Portable Text field value is invalid, when child at `{{index}}` is missing the required `_key` property */
  'inputs.portable-text.invalid-value.missing-key.action': 'Назначить случайный ключ',
  /** Text explaining that the Portable Text field value is invalid, when child at `{{index}}` is missing the required `_key` property */
  'inputs.portable-text.invalid-value.missing-key.description':
    'Блок с индексом <code>{{index}}</code> не содержит необходимого свойства <code>_key</code>.',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` has a missing or invalid `children` property */
  'inputs.portable-text.invalid-value.missing-or-invalid-children.action': 'Удалить блок',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` has a missing or invalid `children` property */
  'inputs.portable-text.invalid-value.missing-or-invalid-children.description':
    'Текстовый блок с ключом <code>{{key}}</code> содержит недопустимое или отсутствующее свойство `children`.',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` has a missing or invalid `markDefs` property */
  'inputs.portable-text.invalid-value.missing-or-invalid-markdefs.action': 'Добавить свойство',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` has a missing or invalid `markDefs` property */
  'inputs.portable-text.invalid-value.missing-or-invalid-markdefs.description':
    'Текстовый блок с ключом <code>{{key}}</code> содержит недопустимое или отсутствующее свойство `markDefs`.',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` is missing a `_type` property  */
  'inputs.portable-text.invalid-value.missing-type.action': 'Удалить блок',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` is missing a `_type` property  */
  'inputs.portable-text.invalid-value.missing-type.description':
    'Блок с ключом <code>{{key}}</code> не содержит название типа.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` contains a non-object child at index `{{index}}` */
  'inputs.portable-text.invalid-value.non-object-child.action': 'Удалить элемент',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` contains a non-object child at index `{{index}}` */
  'inputs.portable-text.invalid-value.non-object-child.description':
    'Элемент с индексом <code>{{index}}</code> в блоке с ключом <code>{{key}}</code> не является объектом.',
  /** Action presented when the Portable Text field value is invalid, when the Portable Text field is not an array, or the array is empty */
  'inputs.portable-text.invalid-value.not-an-array.action': 'Сбросить значение',
  /** Text explaining that the Portable Text field value is invalid, when the Portable Text field is not an array, or the array is empty */
  'inputs.portable-text.invalid-value.not-an-array.description':
    'Значение должно быть массивом блоков Portable Text или отсутствовать.',
  /** Action presented when the Portable Text field value is invalid, when child at `{{index}}` is not an object */
  'inputs.portable-text.invalid-value.not-an-object.action': 'Удалить элемент',
  /** Text explaining that the Portable Text field value is invalid, when child at `{{index}}` is not an object */
  'inputs.portable-text.invalid-value.not-an-object.description':
    'Элемент с индексом <code>{{index}}</code> не является объектом.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` contains marks (`{{orphanedMarks}}`) that are not supported by the current schema */
  'inputs.portable-text.invalid-value.orphaned-marks.action': 'Удалить недопустимые маркировки',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` contains marks (`{{orphanedMarks}}`) that are not supported by the current schema */
  'inputs.portable-text.invalid-value.orphaned-marks.description':
    'Текстовый блок с ключом <code>{{key}}</code> содержит маркировки <code>({{orphanedMarks, list}})</code>, которые не разрешены схемой.',
  /** Title for the alert indicating that the Portable Text field has an invalid value */
  'inputs.portable-text.invalid-value.title': 'Недопустимое значение Portable Text',
  /** Title of "bulleted" list type */
  'inputs.portable-text.list-type.bullet': 'Маркированный список',
  /** Title of numbered list type */
  'inputs.portable-text.list-type.number': 'Нумерованный список',
  /** Title of the "h1" block style */
  'inputs.portable-text.style.h1': 'Заголовок 1',
  /** Title of the "h2" block style */
  'inputs.portable-text.style.h2': 'Заголовок 2',
  /** Title of the "h3" block style */
  'inputs.portable-text.style.h3': 'Заголовок 3',
  /** Title of the "h4" block style */
  'inputs.portable-text.style.h4': 'Заголовок 4',
  /** Title of the "h5" block style */
  'inputs.portable-text.style.h5': 'Заголовок 5',
  /** Title of the "h6" block style */
  'inputs.portable-text.style.h6': 'Заголовок 6',
  /** Title shown when multiple blocks of varying styles is selected */
  'inputs.portable-text.style.multiple': 'Несколько',
  /** Title of fallback when no style is given for a block */
  'inputs.portable-text.style.none': 'Без стиля',
  /** Title of the "normal" block style */
  'inputs.portable-text.style.normal': 'Обычный',
  /** Title of the "quote" block style */
  'inputs.portable-text.style.quote': 'Цитата',
  /** Label for the table lane that appends a column */
  'inputs.portable-text.table.add-column': 'Добавить столбец в конец',
  /** Label for the table lane that appends a row */
  'inputs.portable-text.table.add-row': 'Добавить строку в конец',
  /** Aria label for a table column's drag/select handle */
  'inputs.portable-text.table.column-handle': 'Маркер столбца',
  /** Label for the trash chip that deletes the selected column */
  'inputs.portable-text.table.delete-column': 'Удалить столбец',
  /** Label for the trash chip that deletes the selected row */
  'inputs.portable-text.table.delete-row': 'Удалить строку',
  /** Label for the table menu item that deletes the table */
  'inputs.portable-text.table.delete-table': 'Удалить таблицу',
  /** Label for the table menu's header row toggle */
  'inputs.portable-text.table.header-row': 'Строка заголовка',
  /** Aria label for the dots that insert a row or column at a boundary */
  'inputs.portable-text.table.insert-here': 'Вставить здесь',
  /** Aria label for the table menu button */
  'inputs.portable-text.table.menu-aria-label': 'Параметры таблицы',
  /** Aria label for a table row's drag/select handle */
  'inputs.portable-text.table.row-handle': 'Маркер строки',
  /** Label for the table menu item that selects the whole table */
  'inputs.portable-text.table.select-table': 'Выбрать таблицу',
  /** Tooltip on text whose annotation type is not defined in the schema */
  'inputs.portable-text.unknown-value.annotation': undefined, // 'Annotation not defined in the schema: {{name}}'
  /** Tooltip on a block whose list type is not defined in the schema */
  'inputs.portable-text.unknown-value.list-item': undefined, // 'List type not defined in the schema: {{name}}'
  /** Tooltip on text carrying a mark that is not defined in the schema */
  'inputs.portable-text.unknown-value.mark': undefined, // 'Mark not defined in the schema: {{name}}'
  /** Tooltip on a block whose style is not defined in the schema */
  'inputs.portable-text.unknown-value.style': undefined, // 'Style not defined in the schema: {{name}}'
  /** Label for action to clear the current value of the reference field */
  'inputs.reference.action.clear': 'Очистить',
  /** Label for action to copy the current item (used within arrays) */
  'inputs.reference.action.copy': 'Копировать',
  /** Label for action to create a new document from the reference input */
  'inputs.reference.action.create-new-document': 'Создать новый',
  /** Label for action to create a new document from the reference input, when there are multiple templates or document types to choose from */
  'inputs.reference.action.create-new-document-select': 'Создать новый…',
  /** Label for action to duplicate the current item to a new item (used within arrays) */
  'inputs.reference.action.duplicate': 'Дублировать',
  /** Label for action that opens the referenced document in a new tab */
  'inputs.reference.action.open-in-new-tab': 'Открыть в новой вкладке',
  /** Label for action to remove the reference from an array */
  'inputs.reference.action.remove': 'Удалить',
  /** Label for action to replace the current value of the field */
  'inputs.reference.action.replace': 'Заменить',
  /** Label for action to cancel a previously initiated replace action  */
  'inputs.reference.action.replace-cancel': 'Отменить замену',
  /** The cross-dataset reference field currently has a reference, but the feature has been disabled since it was created. This explains what can/cannot be done in its current state. */
  'inputs.reference.cross-dataset.feature-disabled-actions':
    'Вы все еще можете очистить существующую ссылку в этом поле, но пока функция отключена, ссылку на другой документ изменить нельзя.',
  /** A cross-dataset reference field exists but the feature has been disabled. A <DocumentationLink> component is available. */
  'inputs.reference.cross-dataset.feature-disabled-description':
    'Эта функция была отключена. Прочтите, как ее включить, в <DocumentationLink>документации</DocumentationLink>.',
  /** Title for a warning telling the user that the current project does not have the "cross dataset references" feature */
  'inputs.reference.cross-dataset.feature-unavailable-title':
    'Недоступная функция: Ссылка на другой набор данных',
  /** The cross-dataset reference points to a document with an invalid type  */
  'inputs.reference.cross-dataset.invalid-type':
    'Ссылка на документ недопустимого типа ({{typeName}}) <JsonValue/>',
  /** The referenced document will open in a new tab (due to external studio) */
  'inputs.reference.document-opens-in-new-tab': 'Этот документ откроется в новой вкладке',
  /** Error title for when the document is unavailable (for any possible reason) */
  'inputs.reference.error.document-unavailable-title': 'Документ недоступен',
  /** Error title for when the referenced document failed to be loaded */
  'inputs.reference.error.failed-to-load-document-title': 'Не удалось загрузить ссылочный документ',
  /** Error title for when the reference search returned a document that is not an allowed type for the field */
  'inputs.reference.error.invalid-search-result-type-title':
    'Поиск вернул тип, который не допустим для этой ссылки: "{{returnedType}}"',
  /** Error description for when the document referenced is not one of the types declared as allowed target types in schema */
  'inputs.reference.error.invalid-type-description':
    'Ссылочный документ (<code>{{documentId}}</code>) имеет тип <code>{{actualType}}</code>. Согласно схеме, ссылочные документы могут быть только типа <AllowedTypes />.',
  /** Error title for when the document referenced is not one of the types declared as allowed target types in schema */
  'inputs.reference.error.invalid-type-title': 'Документ недопустимого типа',
  /** Error description for when the user does not have permissions to read the referenced document */
  'inputs.reference.error.missing-read-permissions-description':
    'Невозможно получить доступ к ссылочному документу из-за недостаточных прав',
  /** Error title for when the user does not have permissions to read the referenced document */
  'inputs.reference.error.missing-read-permissions-title': 'Недостаточно прав',
  /** Error description for when the current reference value points to a document that does not exist (on weak references) */
  'inputs.reference.error.nonexistent-document-description':
    'Ссылочный документ не существует (ID: <code>{{documentId}}</code>). Вы можете либо удалить ссылку, либо заменить ее другим документом.',
  /** Error title for when the current reference value points to a document that does not exist (on weak references) */
  'inputs.reference.error.nonexistent-document-title': 'Не найдено',
  /** Label for button that clears the reference when it points to a document that does not exist (on weak references) */
  'inputs.reference.error.nonexistent-document.clear-button-label': 'Очистить',
  /** Error title for when the search for a reference failed. Note that the message sent by the backend may not be localized. */
  'inputs.reference.error.search-failed-title': 'Поиск ссылки не удался',
  /** Label for when the GDR points to an invalid type  */
  'inputs.reference.global.invalid-type':
    'Ссылочный документ имеет недопустимый тип ({{typeName}})',
  /** Alternative text for the image shown in cross-dataset reference input */
  'inputs.reference.image-preview-alt-text':
    'Предварительный просмотр изображения ссылочного документа',
  /** Description for alert shown when a reference in a live-edit document is marked as being weak, the referenced document exists, AND the reference is supposed to be have been strengthened on publish */
  'inputs.reference.incomplete-reference.finalize-action-description':
    '<strong>{{referencedDocument}}</strong> опубликован и эта ссылка теперь должна быть окончательно оформлена.',
  /** Title for alert shown when a reference in a live-edit document is marked as being weak, the referenced document exists, AND the reference is supposed to be have been strengthened on publish */
  'inputs.reference.incomplete-reference.finalize-action-title': 'Оформить ссылку',
  /** Description for alert shown when a reference in a live-edit document points to a document that exists and has been published, but the reference is still marked as weak */
  'inputs.reference.incomplete-reference.strengthen-action-description':
    '<strong>{{referencedDocument}}</strong> опубликован и эта ссылка теперь должна быть преобразована в сильную ссылку.',
  /** Title for alert shown when a reference in a live-edit document points to a document that exists and has been published, but the reference is still marked as weak */
  'inputs.reference.incomplete-reference.strengthen-action-title': 'Преобразовать в сильную ссылку',
  /** Label for button that triggers the action that strengthen a reference */
  'inputs.reference.incomplete-reference.strengthen-button-label': 'Преобразовать в сильную ссылку',
  /** Label for button that triggers a retry attempt for reference metadata  */
  'inputs.reference.metadata-error.retry-button-label': 'Повторить попытку',
  /** Title for alert shown when reference metadata fails to be loaded */
  'inputs.reference.metadata-error.title': 'Не удалось загрузить метаданные ссылки',
  /** Message shown when no documents were found that matched the given search string */
  'inputs.reference.no-results-for-query': 'Нет результатов для <strong>“{{searchTerm}}”</strong>',
  /** Text for tooltip showing when a document was edited, using relative time (eg "how long ago was it edited?") */
  'inputs.reference.preview.edited-at-time': 'Отредактировано <RelativeTime/>',
  /** Accessibility label for icon indicating that document does _not_ have any unpublished changes */
  'inputs.reference.preview.has-no-unpublished-changes-aria-label': 'Нет неопубликованных правок',
  /** Accessibility label for icon indicating that document has unpublished changes */
  'inputs.reference.preview.has-unpublished-changes-aria-label': 'Отредактировано',
  /** Accessibility label for icon indicating that document does _not_ have a published version */
  'inputs.reference.preview.is-not-published-aria-label': 'Не опубликовано',
  /** Accessibility label for icon indicating that document has a published version */
  'inputs.reference.preview.is-published-aria-label': 'Опубликовано',
  /** Text for tooltip indicating that a document has no unpublished edits */
  'inputs.reference.preview.no-unpublished-edits': 'Нет неопубликованных правок',
  /** Text for tooltip indicating that a document has not yet been published */
  'inputs.reference.preview.not-published': 'Не опубликовано',
  /** Text for tooltip showing when a document was published, using relative time (eg "how long ago was it published?") */
  'inputs.reference.preview.published-at-time': 'Опубликовано <RelativeTime/>',
  /** The referenced document no longer exist and might have been deleted (for weak references) */
  'inputs.reference.referenced-document-does-not-exist':
    'Ссылочный документ больше не существует и, возможно, был удален (ID документа: <code>{{documentId}}</code>).',
  /** The referenced document could not be displayed to the user because of insufficient permissions */
  'inputs.reference.referenced-document-insufficient-permissions':
    'Доступ к ссылочному документу невозможен из-за недостаточных прав',
  /** Label for when the reference input is resolving the initial value for an item */
  'inputs.reference.resolving-initial-value': 'Определение исходного значения…',
  /** Placeholder shown in a reference input with no current value */
  'inputs.reference.search-placeholder': 'Начните печатать для поиска',
  /** Explanation of the consequences of leaving the reference as strong instead of weak */
  'inputs.reference.strength-mismatch.is-strong-consquences':
    'Документ, на который указывает ссылка, нельзя будет удалить, пока эта ссылка не будет удалена или преобразована в слабую.',
  /** Description for alert shown when a reference is supposed to be weak, but the actual value is strong */
  'inputs.reference.strength-mismatch.is-strong-description':
    'Эта ссылка <em>сильная</em>, но согласно текущей схеме она должна быть <em>слабой</em>.',
  /** Explanation of the consequences of leaving the reference as weak instead of strong */
  'inputs.reference.strength-mismatch.is-weak-consquences':
    'Это позволяет удалить документ, на который указывает ссылка, не удаляя саму ссылку. В этом случае поле будет ссылаться на несуществующий документ.',
  /** Description for alert shown when a reference is supposed to be strong, but the actual value is weak */
  'inputs.reference.strength-mismatch.is-weak-description':
    'Эта ссылка <em>слабая</em>, но согласно текущей схеме она должна быть <em>сильной</em>.',
  /** Label for button that triggers the action that strengthens a reference on strength mismatch */
  'inputs.reference.strength-mismatch.strengthen-button-label': 'Преобразовать в сильную ссылку',
  /** Title for alert shown when a reference is supposed to be weak/strong, but the actual value is the opposite of what it is supposed to be */
  'inputs.reference.strength-mismatch.title': 'Несоответствие силы ссылки',
  /** Label for button that triggers the action that weakens a reference on strength mismatch */
  'inputs.reference.strength-mismatch.weaken-button-label': 'Преобразовать в слабую ссылку',
  /** Label for action to clear the current value of the select field */
  'inputs.select.action.clear': 'Очистить',
  /** Action message for generating the slug */
  'inputs.slug.action.generate': 'Сгенерировать',
  /** Loading message for when the input is actively generating a slug */
  'inputs.slug.action.generating': 'Генерация…',
  /** Error message for when the source to generate a slug from is missing */
  'inputs.slug.error.missing-source':
    'Источник отсутствует. Проверьте источник для типа {{schemaType}} в схеме',
  /** Placeholder for an empty tag input */
  'inputs.tags.placeholder': 'Введите тег и нажмите ENTER…',
  /** Placeholder for an empty tag input on touch devices */
  'inputs.tags.placeholder_touch': 'Введите тег…',
  /** Convert to `{{targetType}}` */
  'inputs.untyped-value.convert-button.text': 'Преобразовать в {{targetType}}',
  /** Encountered an object value without a <code>_type</code> property. */
  'inputs.untyped-value.description':
    'Обнаружено значение объекта без свойства <code>_type</code>.',
  /** Either remove the <code>name</code> property of the object declaration, or set <code>_type</code> property on items. */
  'inputs.untyped-value.details.description':
    'Удалите свойство <code>name</code> из объявления объекта или установите свойство <code>_type</code> для элементов.',
  /** Current value (<code>object</code>): */
  'inputs.untyped-value.details.json-dump-prefix': 'Текущее значение (<code>object</code>):',
  /** The following types are valid here according to schema: */
  'inputs.untyped-value.details.multi-type-description':
    'Согласно схеме здесь допустимы следующие типы:',
  /** Developer info */
  'inputs.untyped-value.details.title': 'Информация для разработчиков',
  /** Property value missing <code>_type</code> */
  'inputs.untyped-value.title': 'Отсутствует значение свойства <code>_type</code>',
  /** Unset value */
  'inputs.untyped-value.unset-item-button.text': 'Сбросить значение',
  /** Select video */
  'inputs.video.select-dialog.title': 'Выбрать видео для «{{targetTitle}}»',

  /** The fallback explanation if no context is provided */
  'insufficient-permissions-message.not-authorized-explanation':
    'У вас нет разрешения на доступ к этой функции.',
  /** The explanation when unable to create any document at all */
  'insufficient-permissions-message.not-authorized-explanation_create-any-document':
    'У вас нет разрешения на создание документа.',
  /** The explanation when unable to create a particular document */
  'insufficient-permissions-message.not-authorized-explanation_create-document':
    'У вас нет разрешения на создание этого документа.',
  /** The explanation when unable to create a particular type of document */
  'insufficient-permissions-message.not-authorized-explanation_create-document-type':
    'У вас нет разрешения на создание документа этого типа.',
  /** The explanation when unable to create a new reference in a document */
  'insufficient-permissions-message.not-authorized-explanation_create-new-reference':
    'У вас нет разрешения на создание новой ссылки.',
  /** The explanation when unable to delete a particular document */
  'insufficient-permissions-message.not-authorized-explanation_delete-document':
    'У вас нет разрешения на удаление этого документа.',
  /** The explanation when unable to delete a schedule on scheduled publishing */
  'insufficient-permissions-message.not-authorized-explanation_delete-schedules':
    'У вас нет разрешения на удаление расписаний.',
  /** The explanation when unable to discard changes in a particular document */
  'insufficient-permissions-message.not-authorized-explanation_discard-changes':
    'У вас нет разрешения на отмену изменений в этом документе.',
  /** The explanation when unable to duplicate a particular document */
  'insufficient-permissions-message.not-authorized-explanation_duplicate-document':
    'У вас нет разрешения на дублирование этого документа.',
  /** The explanation when unable to edit a schedule on scheduled publishing */
  'insufficient-permissions-message.not-authorized-explanation_edit-schedules':
    'У вас нет разрешения на редактирование расписаний.',
  /** The explanation when unable to execute a schedule on scheduled publishing */
  'insufficient-permissions-message.not-authorized-explanation_execute-schedules':
    'У вас нет разрешения на выполнение расписаний.',
  /** The explanation when unable to publish a particular document */
  'insufficient-permissions-message.not-authorized-explanation_publish-document':
    'У вас нет разрешения на публикацию этого документа.',
  /** The explanation when unable to unpublish a particular document */
  'insufficient-permissions-message.not-authorized-explanation_unpublish-document':
    'У вас нет разрешения на отмену публикации этого документа.',
  /** Appears after the not-authorized message. Lists the current roles. */
  'insufficient-permissions-message.roles': 'Ваши роли: <Roles/>',
  /** The title for the insufficient permissions message component */
  'insufficient-permissions-message.title': 'Недостаточно прав',

  /** Body of the logged-out banner shown above the login form for an unknown reason */
  'login.logged-out.generic': 'Ваша сессия больше не действительна. Пожалуйста, войдите снова.',
  /** Body of the logged-out banner shown above the login form when the session expired */
  'login.logged-out.session-expired':
    'Срок действия вашей сессии истек. Пожалуйста, войдите снова.',
  /** Title of the banner shown above the login form after the studio logs the user out */
  'login.logged-out.title': 'Вы вышли из системы',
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
  'member-field-error.unexpected-error': 'Неожиданная ошибка: {{error}}',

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
    'Ваш браузер использует устаревший HTTP протокол для связи с Sanity. Это может привести к значительному снижению производительности.',
  /** Text for link that takes the user to the Sanity documentation to learn more about the HTTP1 issue */
  'network-check.slow-protocol-warning.learn-more-button.text': 'Узнать больше',
  /** Tooltip for the link that takes the user to the Sanity documentation about the HTTP1 issue */
  'network-check.slow-protocol-warning.learn-more-button.tooltip': undefined, // 'Opens the Sanity documentation in a new tab'
  /** Text for link that takes the user to the Sanity documentation to learn more about the HTTP1 issue */
  'network-check.slow-protocol-warning.snooze-button.text': 'Больше не показывать в этом сеансе',
  /** Title text for the warning dialog when browser is using HTTP1 to communicate with the Sanity API */
  'network-check.slow-protocol-warning.title': 'У вас включен ручной тормоз',

  /** Button label for "Create new document" button */
  'new-document.button': 'Создать',
  /**
   * Tooltip message displayed when hovering/activating the "Create new document" action,
   * when there are templates/types available for creation
   */
  'new-document.create-new-document-label': 'Новый документ…',
  /** Placeholder for the "filter" input within the new document menu */
  'new-document.filter-placeholder': 'Поиск типов документов',
  /** Loading indicator text within the new document menu */
  'new-document.loading': 'Загрузка…',
  /** Accessibility label for the list displaying options in the new document menu */
  'new-document.new-document-aria-label': 'Новый документ',
  /** Message for when there are no document type options in the new document menu */
  'new-document.no-document-types-found': 'Типы документов не найдены',
  /**
   * Tooltip message displayed when hovering/activating the "Create new document" action,
   * when there are no templates/types to create from
   */
  'new-document.no-document-types-label': 'Нет типов документов',
  /** Message for when no results are found for a specific search query in the new document menu */
  'new-document.no-results': 'Нет результатов для <strong>{{searchQuery}}</strong>',
  /** Aria label for the button that opens the "Create new document" popover/dialog */
  'new-document.open-dialog-aria-label': 'Создать новый документ',
  /** Title for "Create new document" dialog */
  'new-document.title': 'Создать новый документ',

  /** @deprecated Label for button that will make the browser reload when users' studio version is out-of-date */
  'package-version.new-package-available.reload-button': 'Нажмите, чтобы перезагрузить',
  /** @deprecated Title of the alert for studio users when packages in their studio are out-of-date */
  'package-version.new-package-available.title': 'Sanity Studio готов к обновлению!',

  /** Accessible name and tooltip for the button that clears the selected global perspective */
  'perspective.action.clear': undefined, // 'Clear selection'

  /** Label for action to invite members to the current studio project */
  'presence.action.manage-members': 'Пригласить участников',
  /** Accessibility label for presence menu button */
  'presence.aria-label': 'Кто здесь',
  /** Message description for when no one else is currently present */
  'presence.no-one-else-description': 'Пригласите людей в проект, чтобы видеть их онлайн-статус.',
  /** Message title for when no one else is currently present */
  'presence.no-one-else-title': 'Здесь никого нет',
  /** Message for when a user is not in a document (displayed in the global presence menu) */
  'presence.not-in-a-document': 'Не в документе',
  /** Tooltip content text for presence menu button */
  'presence.tooltip-content': 'Кто здесь',
  /** Tooltip text for document previews when one user is editing the document in a release */
  'presence.tooltip.one': undefined, // '{{displayName}} is editing this document in the "{{releaseTitle}}" release right now'
  /** Tooltip text for document previews when one user is editing a published or draft document */
  'presence.tooltip.one-without-release': undefined, // '{{displayName}} is editing this document right now'
  /** Tooltip text for document previews when multiple users are editing the document */
  'presence.tooltip.other': undefined, // '{{count}} people are editing this document right now'
  /** Release title used in the document preview presence tooltip when the release has no title */
  'presence.tooltip.untitled-release': undefined, // 'Untitled'

  /** Fallback title shown when a preview does not provide a title */
  'preview.default.title-fallback': 'Без названия',
  /** Fallback preview value for types that have "no value" (eg null, undefined) */
  'preview.fallback.no-value': '(нет значения)',
  /** Alternative text for image being shown while image is being uploaded, in previews */
  'preview.image.file-is-being-uploaded.alt-text': 'Изображение в процессе загрузки',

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
  'relative-time.just-now': 'только что',

  /** Action message to add document to new release */
  'release.action.add-to-new-release': 'Добавить в релиз',
  /** Action message to add document to release */
  'release.action.add-to-release': 'Добавить в {{title}}',
  /** Tooltip message for document that is already added to release */
  'release.action.already-exists-in-release': 'Документ уже существует в релизе',
  /** Action message for when document is already in release  */
  'release.action.already-in-release': 'Уже в релизе {{title}}',
  /** Action message for when you click to view all versions you can copy the current document to */
  'release.action.copy-to': 'Копировать версию в',
  /** Action message for creating new releases */
  'release.action.create-new': 'Новый релиз',
  /** Description for toast when version creation failed */
  'release.action.create-version.failure': 'Не удалось создать версию',
  /** Action message for deleting a scheduled publish */
  'release.action.delete-schedule': 'Удалить расписание',
  /** Action message for when document is already in release  */
  'release.action.discard-version': 'Отменить версию',
  /** Description for toast when version discarding failed */
  'release.action.discard-version.failure': 'Не удалось отменить версию',
  /** Tooltip/label for the action that opens the release edit dialog on the detail page */
  'release.action.edit-details': 'Редактировать детали',
  /** Action message for editing the schedule of a scheduled publish */
  'release.action.edit-schedule': 'Редактировать расписание',
  /** Action message for when a new release is created off an existing version, draft or published document */
  'release.action.new-release': 'Новый релиз',
  /** Explanation provided when releases can't be created because the workspace release limit has been reached */
  'release.action.new-release.limit-reached':
    'Максимальное число релизов в этом рабочем пространстве: {{count}}',
  'release.action.new-release.limit-reached_few': undefined, // 'This workspace is limited to {{count}} releases'
  'release.action.new-release.limit-reached_many': undefined, // 'This workspace is limited to {{count}} releases'
  'release.action.new-release.limit-reached_other':
    'Максимальное число релизов в этом рабочем пространстве: {{count}}',
  /** Action message for pausing a scheduled draft so it can be edited */
  'release.action.pause-to-edit': undefined, // 'Pause to edit'
  /** Tooltip message for not having permissions for creating new releases */
  'release.action.permission.error': 'У вас нет разрешения на выполнение этого действия',
  /** Action message for running a scheduled draft immediately */
  'release.action.publish-now': 'Опубликовать сейчас',
  /** Error message description for when a version is reverted from being unpublished */
  'release.action.revert-unpublish-version.failure.description':
    'Попробуйте еще раз или проверьте подключение. Документ по-прежнему будет снят с публикации при выпуске релиза.',
  /** Error message title for when a version is reverted from being unpublished */
  'release.action.revert-unpublish-version.failure.title':
    'Не удалось отменить снятие с публикации при выпуске релиза.',
  /** Action message description for when a version is reverted from being unpublished */
  'release.action.revert-unpublish-version.success.description':
    'Теперь вы можете редактировать эту версию.',
  /** Action message title for when a version is reverted from being unpublished */
  'release.action.revert-unpublish-version.success.title':
    'Снятие с публикации при выпуске релиза отменено.',
  /** Action message for scheduling a paused draft */
  'release.action.schedule-publish': 'Запланировать публикацию',
  /** Error message for when a version is set to be unpublished */
  'release.action.unpublish-version.failure':
    'Не удалось запланировать снятие версии с публикации при выпуске релиза',
  /** Action message for when a version is set to be unpublished successfully */
  'release.action.unpublish-version.success':
    'Документ <strong>{{title}}</strong> будет снят с публикации при выпуске релиза',
  /** Action message for when the view release is pressed */
  'release.action.view-release': 'Просмотреть релиз',
  /** Action message for when the view scheduled drafts is pressed */
  'release.action.view-scheduled-drafts': 'Просмотр запланированных черновиков',
  /** Label for banner when release is scheduled */
  'release.banner.scheduled-for-publishing-on': 'Запланировано к публикации на {{date}}',
  /** Label for button to show other variants in the document perspective list */
  'release.chip.button.other-variants_few': undefined, // '+{{count}} variants'
  /** Label for button to show other variants in the document perspective list */
  'release.chip.button.other-variants_many': undefined, // '+{{count}} variants'
  /** Label for button to show other variants in the document perspective list */
  'release.chip.button.other-variants_one': '+{{count}} вариант',
  /** Label for button to show other variants in the document perspective list */
  'release.chip.button.other-variants_other': '+{{count}} вариантов',
  /** Label for button to show other versions in the document perspective list */
  'release.chip.button.other-versions_few': undefined, // '+{{count}} versions'
  /** Label for button to show other versions in the document perspective list */
  'release.chip.button.other-versions_many': undefined, // '+{{count}} versions'
  /** Label for button to show other versions in the document perspective list*/
  'release.chip.button.other-versions_one': '+{{count}} версия',
  /** Label for button to show other versions in the document perspective list */
  'release.chip.button.other-versions_other': '+{{count}} версий',
  /** Label for Draft chip in document header */
  'release.chip.draft': 'Черновик',
  /** Label for Draft chip in global header */
  'release.chip.global.drafts': 'Черновики',
  /** Label for Published chip in document header */
  'release.chip.published': 'Опубликовано',
  /** Label for tooltip in chip when document is in an archived release */
  'release.chip.tooltip.archived': 'Этот релиз заархивирован и не может быть отредактирован.',
  /** Label for tooltip in chip with the created date */
  'release.chip.tooltip.created-date': 'Создано {{date}}',
  /** Label for tooltip in draft chip when it's a live edit document */
  'release.chip.tooltip.draft-disabled.live-edit':
    'Этот документ редактируется в режиме реального времени, черновики отключены',
  /** Label for tooltip in chip with the lasted edited date */
  'release.chip.tooltip.edited-date': 'Отредактировано {{date}}',
  /** Label for tooltip in chip when document is intended for a future release that hasn't been scheduled */
  'release.chip.tooltip.intended-for-date': 'Предназначено для {{date}}',
  /** Label for tooltip in chip when there is no recent draft edits */
  'release.chip.tooltip.no-edits': 'Нет правок',
  /** Label for tooltip in chip when document isn't published */
  'release.chip.tooltip.not-published': 'Не опубликовано',
  'release.chip.tooltip.other-variants_few': undefined, // '{{count}} variants'
  'release.chip.tooltip.other-variants_many': undefined, // '{{count}} variants'
  'release.chip.tooltip.other-variants_one': 'Один вариант',
  'release.chip.tooltip.other-variants_other': 'Вариантов: {{count}}',
  'release.chip.tooltip.other-versions_few': undefined, // '{{count}} additional versions outside of releases'
  'release.chip.tooltip.other-versions_many': undefined, // '{{count}} additional versions outside of releases'
  'release.chip.tooltip.other-versions_one': 'Одна дополнительная версия вне релизов',
  'release.chip.tooltip.other-versions_other': 'Дополнительных версий вне релизов: {{count}}',
  /** Label for tooltip in chip with the published date */
  'release.chip.tooltip.published-date': 'Опубликовано {{date}}',
  /** Label for tooltip in chip when document is in a release that has been scheduled */
  'release.chip.tooltip.scheduled-for-date': 'Запланировано на {{date}}',
  /** Label for tooltip in scheduled chip without a known date */
  'release.chip.tooltip.unknown-date': 'Неизвестная дата',
  /** Label for tooltip on deleted release */
  'release.deleted-tooltip': 'Этот релиз был удален',
  /** Title for copying version to a new release dialog */
  'release.dialog.copy-to-release.title': 'Копировать версию в новый релиз',
  /** Title for action create a release */
  'release.dialog.create.confirm': 'Создать релиз',
  /** Title for creating releases dialog */
  'release.dialog.create.title': 'Новый релиз',
  /** Body text when deleting scheduled draft and draft is already up to date */
  'release.dialog.delete-schedule-draft.body-already-current':
    'Удалить этот запланированный черновик? Ваш черновик уже обновлен.',
  /** Body text when deleting scheduled draft and changes will be saved to draft */
  'release.dialog.delete-schedule-draft.body-will-save-to-draft':
    'Удалить этот запланированный черновик? Ваши изменения будут сохранены в черновик.',
  /** Body text when deleting scheduled draft with checkbox shown for user choice */
  'release.dialog.delete-schedule-draft.body-with-choice': 'Удалить этот запланированный черновик?',
  /** Confirm button text for deleting a scheduled draft */
  'release.dialog.delete-schedule-draft.confirm': 'Да, удалить расписание',
  /** Checkbox label for copying scheduled draft to draft before deletion */
  'release.dialog.delete-schedule-draft.copy-checkbox':
    'Сохранить мои запланированные изменения, скопировав их в черновик (рекомендуется)',
  /** Explanation text shown when scheduled draft has different changes than current draft */
  'release.dialog.delete-schedule-draft.different-changes-explanation':
    'Ваш запланированный черновик содержит изменения, отличные от текущего черновика.',
  /** Header for the dialog confirming deletion of a scheduled draft */
  'release.dialog.delete-schedule-draft.header': 'Удалить запланированный черновик',
  /** Explanation text shown when the current draft could not be read */
  'release.dialog.delete-schedule-draft.unresolved-draft-explanation': undefined, // 'Your current draft could not be loaded. Copying your scheduled changes will overwrite it.'
  /** Explanation text shown when the scheduled draft could not be read */
  'release.dialog.delete-schedule-draft.unresolved-scheduled-draft-explanation': undefined, // 'Your scheduled draft could not be loaded. Copying it could overwrite your draft with the wrong content.'
  /** Body text for change schedule dialog */
  'release.dialog.edit-schedule.body':
    'Выберите новую дату и время для запланированной публикации.',
  /** Confirm button text for change schedule dialog */
  'release.dialog.edit-schedule.confirm': 'Обновить расписание',
  /** Header for change schedule dialog */
  'release.dialog.edit-schedule.header': 'Изменить расписание',
  /** Label for the save action in the edit release dialog */
  'release.dialog.edit.confirm': 'Сохранить',
  /** Field label for the release description in the edit release dialog */
  'release.dialog.edit.description-label': 'Описание',
  /** Title for the edit release dialog */
  'release.dialog.edit.title': 'Редактировать релиз',
  /** Field label for the release title in the edit release dialog */
  'release.dialog.edit.title-label': 'Название',
  /** Body text for the dialog confirming running a scheduled draft immediately */
  'release.dialog.publish-scheduled-draft.body':
    'Вы уверены, что хотите немедленно опубликовать этот запланированный черновик?',
  /** Confirm button text for running a scheduled draft immediately */
  'release.dialog.publish-scheduled-draft.confirm': 'Да, выполнить сейчас',
  /** Header for the dialog confirming running a scheduled draft immediately */
  'release.dialog.publish-scheduled-draft.header': 'Опубликовать черновик сейчас',
  /** Label for description in tooltip to explain release types */
  'release.dialog.tooltip.description':
    'Это время используется только для планирования, предварительного просмотра и подсказок о конфликтах документов. Указанное здесь время не планирует релиз. Когда все документы будут готовы, релиз все равно нужно будет выпустить или запланировать.',
  /** Label for noting that a release time is not final */
  'release.dialog.tooltip.note': 'Вы всегда можете изменить это позже.',
  /** Title for tooltip to explain release time */
  'release.dialog.tooltip.title': 'Приблизительное время релиза',
  /** The placeholder text when the release doesn't have a description */
  'release.form.placeholder-describe-release': 'Опишите релиз…',
  /** Tooltip for button to hide release visibility */
  'release.layer.hide': 'Скрыть релиз',
  /** Label for the release menu */
  'release.menu.label': 'Меню релиза',
  /** Menu item label for scheduled drafts */
  'release.menu.scheduled-drafts': 'Просмотреть запланированные черновики',
  /** Menu item label for scheduled drafts, in the releases menu of a studio with the variants beta */
  'release.menu.scheduled-drafts-variants': undefined, // 'View scheduled drafts'
  /** Tooltip for the release menu */
  'release.menu.tooltip': 'Действия',
  /** Menu item label for viewing content releases */
  'release.menu.view-releases': 'Просмотреть контентные релизы',
  /** Menu item label for viewing content releases, in the releases menu of a studio with the variants beta */
  'release.menu.view-releases-variants': undefined, // 'View content releases'
  /** Label above a release's title in the navbar perspective chip's tooltip */
  'release.navbar.chip-label.release': undefined, // 'Release'
  /** Label above "Drafts" or "Published" in the navbar perspective chip's tooltip */
  'release.navbar.chip-label.version': undefined, // 'Version'
  /** Label for draft perspective in navbar */
  'release.navbar.drafts': 'Черновики',
  /** Placeholder for the releases perspective filter. */
  'release.navbar.filter-placeholder': undefined, // 'Find a version or release'
  /** Placeholder for the perspective filter in a studio with content releases off, where the menu lists no releases. */
  'release.navbar.filter-placeholder-no-releases': undefined, // 'Search versions…'
  /** Placeholder for the releases perspective filter in a studio with the variants beta. */
  'release.navbar.filter-placeholder-variants': undefined, // 'Search versions and releases…'
  /** Accessible name for the chevron that opens the releases menu */
  'release.navbar.open-releases': undefined, // 'Open releases'
  /** Label for published releases in navbar */
  'release.navbar.published': 'Опубликовано',
  /** Tooltip for releases navigation in navbar */
  'release.navbar.tooltip': 'Просмотр расписания',
  /** Accessible label for the link that opens a release's page from the global perspective menu */
  'release.navbar.view-release-aria-label': undefined, // 'View release {{title}}'
  /** The placeholder text when the release doesn't have a title */
  'release.placeholder-untitled-release': 'Релиз без названия',
  /** Description for warning that the published schedule time is in the past */
  'release.schedule-dialog.publish-date-in-past-warning': 'Запланируйте на будущее время и дату.',
  /** Label for date picker when scheduling a release */
  'release.schedule-dialog.select-publish-date-label': 'Дата и время публикации',
  /** The toast description that will be shown when the user has a release perspective which is now archived */
  'release.toast.archived-release.description': 'Этот релиз был откреплен',
  /** The toast title that will be shown when the user has a release perspective which is now archived */
  'release.toast.archived-release.title': "Релиз '{{title}}' был архивирован",
  /** The toast title that will be shown the creating a release fails */
  'release.toast.create-release-error.title': 'Не удалось создать релиз',
  /** Error toast for deleting a scheduled draft */
  'release.toast.delete-schedule-draft.error':
    'Не удалось удалить документ запланированного черновика <strong>{{title}}</strong>: {{error}}',
  /** Success toast for deleting a scheduled draft */
  'release.toast.delete-schedule-draft.success':
    'Документ запланированного черновика <strong>{{title}}</strong> был удален.',
  /** The toast title shown when saving edits to a release's details fails */
  'release.toast.edit-release-error.title': 'Не удалось сохранить детали релиза',
  /** The toast title that will be shown when the user has a release perspective which is now deleted
   * @deprecated – no longer needed
   * */
  'release.toast.not-found-release.title': "Релиз '{{title}}' не был найден",
  /** Error toast for pausing a scheduled draft */
  'release.toast.pause-scheduled-draft.error':
    'Не удалось приостановить запланированный черновик документа <strong>{{title}}</strong>: {{error}}',
  /** Error toast for running a scheduled publish immediately */
  'release.toast.publish-scheduled-draft.error':
    'Не удалось опубликовать документ запланированного черновика <strong>{{title}}</strong>: {{error}}',
  /** Success toast for running a scheduled publish immediately */
  'release.toast.publish-scheduled-draft.success':
    'Документ запланированного черновика <strong>{{title}}</strong> был опубликован.',
  /** The toast description that will be shown when the user has a release perspective which is now published */
  'release.toast.published-release.description': 'Этот релиз был откреплен',
  /** The toast title that will be shown when the user has a release perspective which is now published */
  'release.toast.published-release.title': "Релиз '{{title}}' был опубликован",
  /** The toast title shown when a link selects a release in a studio with content releases off. `{{name}}` is the release id from the link */
  'release.toast.releases-off-perspective.title': undefined, // 'Releases are off in this studio, so this link opens without its release'
  /** Error toast for rescheduling a draft */
  'release.toast.reschedule-scheduled-draft.error':
    'Не удалось перенести документ запланированного черновика <strong>{{title}}</strong>: {{error}}',
  /** Success toast for rescheduling a draft */
  'release.toast.reschedule-scheduled-draft.success':
    'Документ запланированного черновика <strong>{{title}}</strong> был перенесен.',
  /** Error toast for scheduling a paused draft */
  'release.toast.schedule-publish.error': 'Не удалось запланировать черновик: {{error}}',
  /** Success toast for scheduling a paused draft */
  'release.toast.schedule-publish.success': 'Черновик успешно запланирован',
  /** The toast title that will be shown when the user has a scheduled draft perspective which is now published */
  'release.toast.scheduled-draft-published.title': 'Запланированный черновик опубликован',
  /** Label for when a version of a document has already been added to the release */
  'release.tooltip.already-added': 'Версия этого документа уже была добавлена',
  /** Label for when a release is scheduled / scheduling and a user can't add a document version to it */
  'release.tooltip.locked':
    'Этот релиз был запланирован. Отмените планирование, чтобы добавить больше документов.',
  /** Label for the release type 'as soon as possible' */
  'release.type.asap': 'Как можно скорее',
  /** Label for the release type 'at time', meaning it's a release with a scheduled date */
  'release.type.scheduled': 'В назначенное время',
  /** Label for the release type 'undecided' */
  'release.type.undecided': 'Не решено',
  /** Tooltip for the dropdown to show all versions of document */
  'release.version-list.tooltip': 'Посмотреть все версии документа',

  /** Button text for contacting support in the releases misconfiguration dialog */
  'releases.upsell.misconfiguration.contact-support': 'Связаться со службой поддержки',
  /** Header for the releases misconfiguration dialog */
  'releases.upsell.misconfiguration.header': 'Проблема конфигурации контентных релизов',
  /** Message shown in the releases misconfiguration dialog */
  'releases.upsell.misconfiguration.message':
    'Контентные релизы включены для вашего проекта, но в конфигурации лимитов релизов есть проблема. Свяжитесь со службой поддержки, чтобы правильно настроить контентные релизы.',

  /** Confirm button text for the schedule publish dialog */
  'schedule-publish-dialog.confirm': 'Запланировать',
  /** Description for the schedule publish dialog */
  'schedule-publish-dialog.description': 'Выберите, когда этот документ должен быть опубликован.',
  /** Header for the schedule publish dialog */
  'schedule-publish-dialog.header': 'Запланировать публикацию черновика',

  /** Title for a scheduled draft release */
  'scheduled-drafts.release.title': 'Запланированная публикация',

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
  'search.action-open-aria-label': 'Открыть поиск',
  /** Action label for adding a search filter */
  'search.action.add-filter': 'Добавить фильтр',
  /** Action label for clearing search filters */
  'search.action.clear-filters': 'Очистить фильтры',
  /** Label for action to clear recent searches */
  'search.action.clear-recent-searches': 'Очистить последние поиски',
  /** Accessibility label for action to clear all currently applied document type filters */
  'search.action.clear-type-filters-aria-label': 'Очистить отмеченные фильтры',
  /** Label for action to clear all currently applied document type filters */
  'search.action.clear-type-filters-label': 'Очистить',
  /** Accessibility label for when the search is full screen (on narrow screens) and you want to close the search */
  'search.action.close-search-aria-label': 'Закрыть поиск',
  /** Accessibility label for filtering by document type */
  'search.action.filter-by-document-type-aria-label': 'Фильтровать по типу документа',
  /** Accessibility action label for removing an already applied search filter */
  'search.action.remove-filter-aria-label': 'Удалить фильтр',
  /**
   * Text displayed when either no document type(s) have been selected, or we need a fallback,
   * eg "Search for all types".
   */
  'search.action.search-all-types': 'Искать все документы',
  /**
   * Text displayed when we are able to determine one or more document types that will be used for
   * searching, and can fit within the space assigned by the design.
   */
  'search.action.search-specific-types': 'Искать {{types, list}}',
  /**
   * Text displayed when we are able to determine one or more document types that will be used for
   * searching, but cannot list them all within the space assigned by the design, so we need an
   * additional "and X more" suffix. Allows using pluralization suffixes, eg `_one`, `_other` etc.
   */
  'search.action.search-specific-types-truncated': 'Искать {{types, list}} и еще {{count}}',
  /** Dialog title for action to select an asset of unknown type */
  'search.action.select-asset': 'Выбрать ресурс',
  /** Dialog title for action to select a file asset */
  'search.action.select-asset_file': 'Выбрать файл',
  /** Dialog title for action to select an image asset */
  'search.action.select-asset_image': 'Выбрать изображение',
  /** Accessibility label for when the search is full screen (on narrow screens) and you want to hide filters */
  'search.action.toggle-filters-aria-label_hide': 'Скрыть фильтры',
  /** Accessibility label for when the search is full screen (on narrow screens) and you want to show filters */
  'search.action.toggle-filters-aria-label_show': 'Показать фильтры',
  /** Label for when the search is full screen (on narrow screens) and you want to hide filters */
  'search.action.toggle-filters-label_hide': 'Скрыть фильтры',
  /** Label for when the search is full screen (on narrow screens) and you want to show filters */
  'search.action.toggle-filters-label_show': 'Показать фильтры',
  /** Tooltip text for the global search button */
  'search.button.tooltip': 'Поиск',
  /**
   * A list of provided types (use `list` formatter preferably).
   */
  'search.document-type-list': '{{types, list}}',
  /**
   * In the context of a list of document types - no filtering selection has been done,
   * thus the default is "all types".
   */
  'search.document-type-list-all-types': 'Все типы',
  /**
   * A list of provided types that has been truncated - more types are included but not displayed,
   * thus we need to indicate that there are more. Allows using pluralization suffixes,
   * eg `_one`, `_other` etc.
   */
  'search.document-type-list-truncated': '{{types, list}} и еще {{count}}',
  /** Accessibility label for list displaying the available document types */
  'search.document-types-aria-label': 'Типы документов',
  /** Label for when no document types matching the filter are found */
  'search.document-types-no-matches-found': 'Нет совпадений для {{filter}}',
  /** Description for error when a filter cannot be displayed, describes that you should check the schema */
  'search.error.display-filter-description':
    'Это может указывать на неверные опции, определенные в вашей схеме.',
  /** Title for error when a filter cannot be displayed (mainly a developer-oriented error) */
  'search.error.display-filter-title': 'Произошла ошибка при отображении этого фильтра.',
  /** Description for error when no valid asset source is found, describes that you should check the the current studio config */
  'search.error.no-valid-asset-source-check-config-description':
    'Пожалуйста, убедитесь, что он включен в файле конфигурации вашей студии.',
  /** Description for error when no valid asset source is found, describes that only the default asset is supported */
  'search.error.no-valid-asset-source-only-default-description':
    'В настоящее время поддерживается только источник ресурсов по умолчанию.',
  /** Title for error when no valid asset sources found */
  'search.error.no-valid-asset-source-title': 'Не найдены действительные источники ресурсов.',
  /** Helpful description for when search returned an error that we are not able to describe in detail */
  'search.error.unspecified-error-help-description':
    'Пожалуйста, попробуйте еще раз или проверьте ваше соединение',
  /** Title label for when search returned an error that we are not able to describe in detail */
  'search.error.unspecified-error-title': 'Что-то пошло не так во время поиска',
  /**
   * Label for "All fields", a label that appears above the list of available fields when filtering.
   * If one or more document type has been chosen as filter, this label is replaced with a group of
   * fields per selected document type
   */
  'search.filter-all-fields-header': 'Все поля',
  /** Label for the action of changing from one file to a different file in asset search filter */
  'search.filter-asset-change_file': 'Сменить файл',
  /** Label for the action of changing from one image to a different image in asset search filter */
  'search.filter-asset-change_image': 'Сменить изображение',
  /** Label for the action of clearing the currently selected asset in an image/file filter */
  'search.filter-asset-clear': 'Очистить',
  /** Label for the action of selecting a file in asset search filter */
  'search.filter-asset-select_file': 'Выбрать файл',
  /** Label for the action of selecting an image in asset search filter */
  'search.filter-asset-select_image': 'Выбрать изображение',
  /** Label for boolean filter - false */
  'search.filter-boolean-false': 'Ложь',
  /** Label for boolean filter - true */
  'search.filter-boolean-true': 'Истина',
  /** Accessibility label for list that lets you filter fields by title, when adding a new filter in search */
  'search.filter-by-title-aria-label': 'Фильтровать по названию',
  /** Accessibility label for date filter input */
  'search.filter-date-aria-label': 'Дата',
  /** Accessibility label for selecting end date on the date range search filter */
  'search.filter-date-range-end-date-aria-label': 'Дата окончания',
  /** Accessibility label for selecting start date on the date range search filter */
  'search.filter-date-range-start-date-aria-label': 'Дата начала',
  /**
   * Label for "Days"/"Months"/"Years" when selecting it as unit in "X days ago" search filter.
   * Capitalized, as it would be listed in a dropdown.
   */
  'search.filter-date-unit_days': 'Дни',
  'search.filter-date-unit_months': 'Месяцы',
  'search.filter-date-unit_years': 'Годы',
  /** Accessibility label for selecting the unit (day/month/year) when adding "X days ago" search filter */
  'search.filter-date-unit-aria-label': 'Выбрать единицу измерения',
  /** Accessibility label for the input value (days/months/years) when adding "X days ago" search filter */
  'search.filter-date-value-aria-label': 'Значение единицы',
  /** Label for "field description" shown in tooltip when navigating list of possible fields to filter */
  'search.filter-field-tooltip-description': 'Описание поля',
  /** Label for "field name" shown in tooltip when navigating list of possible fields to filter */
  'search.filter-field-tooltip-name': 'Название поля',
  /** Label for "Used in document types", a list of the document types a field appears in. Shown in tooltip when navigating list of possible fields to filter */
  'search.filter-field-tooltip-used-in-document-types': 'Используется в типах документов',
  /** Label for when no fields/filters are found for the given term */
  'search.filter-no-matches-found': 'Нет совпадений для {{filter}}',
  /** Placeholder value for maximum numeric value filter */
  'search.filter-number-max-value-placeholder': 'Максимальное значение',
  /** Placeholder value for minimum numeric value filter */
  'search.filter-number-min-value-placeholder': 'Минимальное значение',
  /** Placeholder value for the number filter */
  'search.filter-number-value-placeholder': 'Значение',
  /** Placeholder for the "Filter" input, when narrowing possible fields/filters */
  'search.filter-placeholder': 'Фильтр',
  /** Label for the action of clearing the currently selected document in a reference filter */
  'search.filter-reference-clear': 'Очистить',
  /**
   * Label for "shared fields", a label that appears above a list of fields that all filtered types
   * have in common, when adding a new filter. For instance, if "book" and "employee" both have a
   * "title" field, this field would be listed under "shared fields".
   * */
  'search.filter-shared-fields-header': 'Общие поля',
  /** Placeholder value for the string filter */
  'search.filter-string-value-placeholder': 'Значение',
  /** Label/placeholder prompting user to select one of the predefined, allowed values for a string field */
  'search.filter-string-value-select-predefined-value': 'Выбрать…',
  /** Accessibility label for the "Filters" list, that is shown when using "Add filter" in search (plural) */
  'search.filters-aria-label_few': undefined, // 'Filters'
  /** Accessibility label for the "Filters" list, that is shown when using "Add filter" in search (plural) */
  'search.filters-aria-label_many': undefined, // 'Filters'
  /** Accessibility label for the "Filters" list, that is shown when using "Add filter" in search (singular) */
  'search.filters-aria-label_one': 'Фильтр',
  /** Accessibility label for the "Filters" list, that is shown when using "Add filter" in search (plural) */
  'search.filters-aria-label_other': 'Фильтры',
  /** Label for instructions on how to use the search - displayed when no recent searches are available */
  'search.instructions': 'Используйте <ControlsIcon/>, чтобы уточнить поиск',
  /** Helpful description for when no search results are found */
  'search.no-results-help-description':
    'Попробуйте другое ключевое слово или настройте ваши фильтры',
  /** Title label for when no search results are found */
  'search.no-results-title': 'Результаты не найдены',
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
    '<Field/> <Operator>имеет</Operator> <Value>{{count}} элемент</Value>',
  'search.operator.array-count-equal.description_other':
    '<Field/> <Operator>имеет</Operator> <Value>{{count}} элементов</Value>',
  'search.operator.array-count-equal.name': 'количество равно',
  'search.operator.array-count-gt.description_few': undefined, // '<Field/> <Operator>has ></Operator> <Value>{{count}} items</Value>'
  'search.operator.array-count-gt.description_many': undefined, // '<Field/> <Operator>has ></Operator> <Value>{{count}} items</Value>'
  'search.operator.array-count-gt.description_one':
    '<Field/> <Operator>имеет ></Operator> <Value>{{count}} элемент</Value>',
  'search.operator.array-count-gt.description_other':
    '<Field/> <Operator>имеет ></Operator> <Value>{{count}} элементов</Value>',
  'search.operator.array-count-gt.name': 'количество больше',
  'search.operator.array-count-gte.description_few': undefined, // '<Field/> <Operator>has ≥</Operator> <Value>{{count}} items</Value>'
  'search.operator.array-count-gte.description_many': undefined, // '<Field/> <Operator>has ≥</Operator> <Value>{{count}} items</Value>'
  'search.operator.array-count-gte.description_one':
    '<Field/> <Operator>имеет ≥</Operator> <Value>{{count}} элемент</Value>',
  'search.operator.array-count-gte.description_other':
    '<Field/> <Operator>имеет ≥</Operator> <Value>{{count}} элементов</Value>',
  'search.operator.array-count-gte.name': 'количество больше или равно',
  'search.operator.array-count-lt.description_few': undefined, // '<Field/> <Operator>has <</Operator> <Value>{{count}} items</Value>'
  'search.operator.array-count-lt.description_many': undefined, // '<Field/> <Operator>has <</Operator> <Value>{{count}} items</Value>'
  'search.operator.array-count-lt.description_one':
    '<Field/> <Operator>имеет <</Operator> <Value>{{count}} элемент</Value>',
  'search.operator.array-count-lt.description_other':
    '<Field/> <Operator>имеет <</Operator> <Value>{{count}} элементов</Value>',
  'search.operator.array-count-lt.name': 'количество меньше',
  'search.operator.array-count-lte.description_few': undefined, // '<Field/> <Operator>has ≤</Operator> <Value>{{count}} items</Value>'
  'search.operator.array-count-lte.description_many': undefined, // '<Field/> <Operator>has ≤</Operator> <Value>{{count}} items</Value>'
  'search.operator.array-count-lte.description_one':
    '<Field/> <Operator>имеет ≤</Operator> <Value>{{count}} элемент</Value>',
  'search.operator.array-count-lte.description_other':
    '<Field/> <Operator>имеет ≤</Operator> <Value>{{count}} элементов</Value>',
  'search.operator.array-count-lte.name': 'количество меньше или равно',
  'search.operator.array-count-not-equal.description_few': undefined, // '<Field/> <Operator>does not have</Operator> <Value>{{count}} items</Value>'
  'search.operator.array-count-not-equal.description_many': undefined, // '<Field/> <Operator>does not have</Operator> <Value>{{count}} items</Value>'
  'search.operator.array-count-not-equal.description_one':
    '<Field/> <Operator>не имеет</Operator> <Value>{{count}} элемент</Value>',
  'search.operator.array-count-not-equal.description_other':
    '<Field/> <Operator>не имеет</Operator> <Value>{{count}} элементов</Value>',
  'search.operator.array-count-not-equal.name': 'количество не равно',
  /**
   * Array should have a count within the range of given filter values.
   * Gets passed `{{from}}` and `{{to}}` values.
   **/
  'search.operator.array-count-range.description':
    '<Field/> <Operator>имеет от</Operator> <Value>{{from}} → {{to}} элементов</Value>',
  'search.operator.array-count-range.name': 'количество между',
  'search.operator.array-list-includes.description':
    '<Field/> <Operator>включает</Operator> <Value>{{value}}</Value>',
  'search.operator.array-list-includes.name': 'включает',
  'search.operator.array-list-not-includes.description':
    '<Field/> <Operator>не включает</Operator> <Value>{{value}}</Value>',
  'search.operator.array-list-not-includes.name': 'не включает',
  'search.operator.array-reference-includes.description':
    '<Field/> <Operator>включает</Operator> <Value>{{value}}</Value>',
  'search.operator.array-reference-includes.name': 'включает',
  'search.operator.array-reference-not-includes.description':
    '<Field/> <Operator>не включает</Operator> <Value>{{value}}</Value>',
  'search.operator.array-reference-not-includes.name': 'не включает',
  'search.operator.asset-file-equal.description':
    '<Field/> <Operator>является</Operator> <Value>{{value}}</Value>',
  'search.operator.asset-file-equal.name': 'является',
  'search.operator.asset-file-not-equal.description':
    '<Field/> <Operator>не является</Operator> <Value>{{value}}</Value>',
  'search.operator.asset-file-not-equal.name': 'не является',
  'search.operator.asset-image-equal.description':
    '<Field/> <Operator>является</Operator> <Value>{{value}}</Value>',
  'search.operator.asset-image-equal.name': 'является',
  'search.operator.asset-image-not-equal.description':
    '<Field/> <Operator>не является</Operator> <Value>{{value}}</Value>',
  'search.operator.asset-image-not-equal.name': 'не является',
  /**
   * Boolean value should be the given filter value (true/false).
   * Context passed is `true` and `false`, allowing for more specific translations:
   * - `search.operator.boolean-equal.description_true`
   * - `search.operator.boolean-equal.description_false`
   */
  'search.operator.boolean-equal.description':
    '<Field/> <Operator>является</Operator> <Value>{{value}}</Value>',
  'search.operator.boolean-equal.name': 'является',
  'search.operator.date-after.description':
    '<Field/> <Operator>после</Operator> <Value>{{value}}</Value>',
  'search.operator.date-after.name': 'после',
  'search.operator.date-before.description':
    '<Field/> <Operator>до</Operator> <Value>{{value}}</Value>',
  'search.operator.date-before.name': 'до',
  'search.operator.date-equal.description':
    '<Field/> <Operator>является</Operator> <Value>{{value}}</Value>',
  'search.operator.date-equal.name': 'является',
  'search.operator.date-last.description':
    '<Field/> <Operator>в последние</Operator> <Value>{{value}}</Value>',
  'search.operator.date-last.name': 'последние',
  'search.operator.date-not-equal.description':
    '<Field/> <Operator>не является</Operator> <Value>{{value}}</Value>',
  'search.operator.date-not-equal.name': 'не является',
  'search.operator.date-range.description':
    '<Field/> <Operator>находится между</Operator> <Value/>',
  'search.operator.date-range.name': 'между',
  'search.operator.date-time-after.description':
    '<Field/> <Operator>после</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-after.name': 'после',
  'search.operator.date-time-before.description':
    '<Field/> <Operator>до</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-before.name': 'до',
  'search.operator.date-time-equal.description':
    '<Field/> <Operator>является</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-equal.name': 'является',
  'search.operator.date-time-last.description':
    '<Field/> <Operator>в последние</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-last.name': 'последние',
  'search.operator.date-time-not-equal.description':
    '<Field/> <Operator>не является</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-not-equal.name': 'не является',
  'search.operator.date-time-range.description':
    '<Field/> <Operator>находится между</Operator> <Value/>',
  'search.operator.date-time-range.name': 'между',
  'search.operator.defined.description':
    '<Field/> <Operator>является</Operator> <Value>не пустым</Value>',
  'search.operator.defined.name': 'не пустое',
  'search.operator.not-defined.description':
    '<Field/> <Operator>является</Operator> <Value>пустым</Value>',
  'search.operator.not-defined.name': 'пустое',
  'search.operator.number-equal.description':
    '<Field/> <Operator>является</Operator> <Value>{{value}}</Value>',
  'search.operator.number-equal.name': 'является',
  'search.operator.number-gt.description':
    '<Field/> <Operator>></Operator> <Value>{{value}}</Value>',
  'search.operator.number-gt.name': 'больше чем',
  'search.operator.number-gte.description':
    '<Field/> <Operator>≥</Operator> <Value>{{value}}</Value>',
  'search.operator.number-gte.name': 'больше или равно',
  'search.operator.number-lt.description':
    '<Field/> <Operator><</Operator> <Value>{{value}}</Value>',
  'search.operator.number-lt.name': 'меньше чем',
  'search.operator.number-lte.description':
    '<Field/> <Operator>≤</Operator> <Value>{{value}}</Value>',
  'search.operator.number-lte.name': 'меньше или равно',
  'search.operator.number-not-equal.description':
    '<Field/> <Operator>не является</Operator> <Value>{{value}}</Value>',
  'search.operator.number-not-equal.name': 'не является',
  'search.operator.number-range.description':
    '<Field/> <Operator>находится между</Operator> <Value>{{from}} → {{to}}</Value>',
  'search.operator.number-range.name': 'находится между',
  'search.operator.portable-text-contains.description':
    '<Field/> <Operator>содержит</Operator> <Value>{{value}}</Value>',
  'search.operator.portable-text-contains.name': 'содержит',
  'search.operator.portable-text-equal.description':
    '<Field/> <Operator>является</Operator> <Value>{{value}}</Value>',
  'search.operator.portable-text-equal.name': 'является',
  'search.operator.portable-text-not-contains.description':
    '<Field/> <Operator>не содержит</Operator> <Value>{{value}}</Value>',
  'search.operator.portable-text-not-contains.name': 'не содержит',
  'search.operator.portable-text-not-equal.description':
    '<Field/> <Operator>не является</Operator> <Value>{{value}}</Value>',
  'search.operator.portable-text-not-equal.name': 'не является',
  'search.operator.reference-asset-file.description':
    '<Field/> <Operator>→</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-asset-file.name': 'файл',
  'search.operator.reference-asset-image.description':
    '<Field/> <Operator>→</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-asset-image.name': 'изображение',
  'search.operator.reference-document.description':
    '<Field/> <Operator>→</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-document.name': 'документ',
  'search.operator.reference-equal.description':
    '<Field/> <Operator>является</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-equal.name': 'является',
  'search.operator.reference-not-equal.description':
    '<Field/> <Operator>не является</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-not-equal.name': 'не является',
  'search.operator.slug-contains.description':
    '<Field/> <Operator>содержит</Operator> <Value>{{value}}</Value>',
  'search.operator.slug-contains.name': 'содержит',
  'search.operator.slug-equal.description':
    '<Field/> <Operator>является</Operator> <Value>{{value}}</Value>',
  'search.operator.slug-equal.name': 'является',
  'search.operator.slug-not-contains.description':
    '<Field/> <Operator>не содержит</Operator> <Value>{{value}}</Value>',
  'search.operator.slug-not-contains.name': 'не содержит',
  'search.operator.slug-not-equal.description':
    '<Field/> <Operator>не является</Operator> <Value>{{value}}</Value>',
  'search.operator.slug-not-equal.name': 'не является',
  'search.operator.string-contains.description':
    '<Field/> <Operator>содержит</Operator> <Value>{{value}}</Value>',
  'search.operator.string-contains.name': 'содержит',
  'search.operator.string-equal.description':
    '<Field/> <Operator>является</Operator> <Value>{{value}}</Value>',
  'search.operator.string-equal.name': 'является',
  'search.operator.string-list-equal.description':
    '<Field/> <Operator>является</Operator> <Value>{{value}}</Value>',
  'search.operator.string-list-equal.name': 'является',
  'search.operator.string-list-not-equal.description':
    '<Field/> <Operator>не является</Operator> <Value>{{value}}</Value>',
  'search.operator.string-list-not-equal.name': 'не является',
  'search.operator.string-not-contains.description':
    '<Field/> <Operator>не содержит</Operator> <Value>{{value}}</Value>',
  'search.operator.string-not-contains.name': 'не содержит',
  'search.operator.string-not-equal.description':
    '<Field/> <Operator>не является</Operator> <Value>{{value}}</Value>',
  'search.operator.string-not-equal.name': 'не является',
  /** Label for the "Best match" search ordering type */
  'search.ordering.best-match-label': 'Наилучшее соответствие',
  /** Label for the "Created: Oldest first" search ordering type */
  'search.ordering.created-ascending-label': 'Создано: Сначала старые',
  /** Label for the "Created: Newest first" search ordering type */
  'search.ordering.created-descending-label': 'Создано: Сначала новые',
  /** Label for the "Updated: Oldest first" search ordering type */
  'search.ordering.updated-ascending-label': 'Обновлено: Сначала старые',
  /** Label for the "Updated: Newest first" search ordering type */
  'search.ordering.updated-descending-label': 'Обновлено: Сначала новые',
  /** Placeholder text for the global search input field */
  'search.placeholder': 'Поиск',
  /** Accessibility label for the recent searches section, shown when no valid search terms has been given */
  'search.recent-searches-aria-label': 'Недавние поиски',
  /** Label/heading shown for the recent searches section */
  'search.recent-searches-label': 'Недавние поиски',
  /** Accessibility label for the search results section, shown when the user has typed valid terms */
  'search.search-results-aria-label': 'Результаты поиска',

  /** Accessibility label for the navbar status button */
  'status-button.aria-label': 'Статус конфигурации',

  'time-zone.action.search-for-timezone-placeholder': 'Поиск города или часового пояса',
  'time-zone.action.select-local-time-zone': 'Выбрать местный часовой пояс',
  'time-zone.dialog-info.content-releases':
    'Выбранный часовой пояс изменит способ отображения дат в контентных релизах.',
  'time-zone.dialog-info.input':
    'Выбранный часовой пояс изменит способ отображения дат только для этого ввода в этом документе.',
  'time-zone.dialog-info.scheduled-publishing':
    'Выбранный часовой пояс изменит способ отображения дат в расписаниях.',
  'time-zone.local-time': 'местное время',
  'time-zone.time-zone': 'Часовой пояс',
  /**
   * Tooltip content for the time zone dialog
   * @deprecated no longer in use
   */
  'time-zone.time-zone-tooltip-content-releases':
    'Отображение релизов в {{alternativeName}} GMT{{offset}}',
  'time-zone.time-zone-tooltip-input':
    'Отображение <em>{{title}}</em> в {{alternativeName}} GMT{{offset}}',
  /**
   * Tooltip content for the time zone dialog
   * @deprecated no longer in use
   */
  'time-zone.time-zone-tooltip-scheduled-publishing':
    'Отображение расписаний в {{alternativeName}} GMT{{offset}}',

  /** Title for the changes tooltip in the history inspector*/
  'timeline.changes.title': 'Изменения от',
  /** Description for error when the timeline for the given document can't be loaded */
  'timeline.error.load-document-changes-description':
    'Транзакции истории документа не были затронуты.',
  /** Title for error when the timeline for the given document can't be loaded */
  'timeline.error.load-document-changes-title':
    'Произошла ошибка при получении изменений документа.',
  /** Description for error when the timeline for the given document can't be loaded */
  'timeline.error.load-document-changes-version-description':
    'Включите API событий через конфигурацию Studio, чтобы просмотреть историю документа.',
  /** Title for error when the timeline for the given version document can't be loaded */
  'timeline.error.load-document-changes-version-title':
    'История версий документов доступна только через API событий.',
  /** Error description for when the document doesn't have history */
  'timeline.error.no-document-history-description':
    'При изменении содержимого документа версии документа появятся в этом меню.',
  /** Error title for when the document doesn't have history */
  'timeline.error.no-document-history-title': 'Нет истории документа',
  /** Error prompt when revision cannot be loaded */
  'timeline.error.unable-to-load-revision': 'Невозможно загрузить ревизию',
  /** Label for when the timeline item is the latest in the history */
  'timeline.latest': 'Последний',
  /** Label for latest revision for timeline menu dropdown */
  'timeline.latest-revision': 'Последняя ревизия',
  /**
   * Label for latest revision for timeline menu dropdown
   * @deprecated as of `v3.47.0` `timeline.latest-revision` should be used instead. Note: _usage_ of this key is deprecated, but Studios on `< v3.47.0` still require this key to be _defined_
   * */
  'timeline.latest-version': 'Последняя ревизия',
  /** The aria-label for the list of revisions in the timeline */
  'timeline.list.aria-label': 'Ревизии документа',
  /** Label for loading history */
  'timeline.loading-history': 'Загрузка истории…',
  'timeline.no-previous-events': 'Предыдущие события отсутствуют',
  /** Label shown in review changes timeline when a document has been created */
  'timeline.operation.created': 'Создано',
  /** Label shown in review changes timeline when a document has been created, with a timestamp */
  'timeline.operation.created_timestamp': 'Создано: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document was initially created */
  'timeline.operation.created-initial': 'Создано',
  /** Label shown in review changes timeline when a document was initially created, with a timestamp */
  'timeline.operation.created-initial_timestamp': 'Создано: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document has been deleted */
  'timeline.operation.deleted': 'Удалено',
  /** Label shown in review changes timeline when a document has been deleted, with a timestamp */
  'timeline.operation.deleted_timestamp': 'Удалено: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a draft document has been created*/
  'timeline.operation.draft-created': 'Черновик создан',
  /** Label shown in review changes timeline when a draft document has been created, with a timestamp */
  'timeline.operation.draft-created_timestamp': 'Черновик создан: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a draft has been discarded */
  'timeline.operation.draft-discarded': 'Черновик отменен',
  /** Label shown in review changes timeline when a draft has been discarded, with a timestamp */
  'timeline.operation.draft-discarded_timestamp': 'Черновик отменен: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a draft has been edited */
  'timeline.operation.edited-draft': 'Отредактировано',
  /** Label shown in review changes timeline when a draft has been edited, with a timestamp */
  'timeline.operation.edited-draft_timestamp': 'Отредактировано: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document has been edited live */
  'timeline.operation.edited-live': 'Отредактировано в реальном времени',
  /** Label shown in review changes timeline when a document has been edited live, with a timestamp */
  'timeline.operation.edited-live_timestamp':
    'Отредактировано в реальном времени: {{timestamp, datetime}}',
  /** Label shown in review changes timeline event when transactions have been deleted by retention policy */
  'timeline.operation.history-cleared': 'Удалено политикой хранения',
  /** Label shown in review changes timeline when a document was published */
  'timeline.operation.published': 'Опубликовано',
  /** Label shown in review changes timeline when a document was published, with a timestamp */
  'timeline.operation.published_timestamp': 'Опубликовано: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document was unpublished */
  'timeline.operation.unpublished': 'Снято с публикации',
  /** Label shown in review changes timeline when a document was unpublished, with a timestamp */
  'timeline.operation.unpublished_timestamp': 'Снято с публикации: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document version has been created */
  'timeline.operation.version-created': 'Версия создана',
  /** Label shown in review changes timeline when a document version has been created, with a timestamp */
  'timeline.operation.version-created_timestamp': 'Версия создана: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document version has been discarded */
  'timeline.operation.version-discarded': 'Версия отменена',
  /** Label shown in review changes timeline when a document version has been discarded, with a timestamp */
  'timeline.operation.version-discarded_timestamp': 'Версия отменена: {{timestamp, datetime}}',
  /**
   * Label for determining since which version the changes for timeline menu dropdown are showing.
   * Receives the time label as a parameter (`timestamp`).
   */
  'timeline.since': '{{timestamp, datetime}}',
  /** Label for missing change version for timeline menu dropdown are showing */
  'timeline.since-version-missing': 'С: неизвестная версия',

  /** Aria label for the action buttons in the PTE toolbar */
  'toolbar.portable-text.action-button-aria-label': '{{action}}',

  /** Accessibility label for the breadcrumb menu */
  'tree-editing-dialog.breadcrumbs.menu': 'Меню хлебных крошек',
  /** Title placeholder for search input in array of objects */
  'tree-editing-dialog.search-placeholder': 'Поиск',
  /** Menu aria label for the search menu */
  'tree-editing-dialog.search.menu-label': 'Меню поиска',
  /** Title label for when no search results are found on the tree of objects */
  'tree-editing-dialog.search.no-results-title': 'Результаты не найдены',
  /** Label to close the sidebar */
  'tree-editing-dialog.sidebar.action.close': 'Закрыть боковую панель',
  /** Collapse label the menu item in the sidebar  */
  'tree-editing-dialog.sidebar.action.collapse': 'Свернуть',
  /** Label to close the dialog */
  'tree-editing-dialog.sidebar.action.done': 'Готово',
  /** Exapnd label the menu item in the sidebar  */
  'tree-editing-dialog.sidebar.action.expand': 'Развернуть',
  /** Label to open the sidebar */
  'tree-editing-dialog.sidebar.action.open': 'Открыть боковую панель',

  /** Label for action to claim a project created through unauthenticated provisioning */
  'user-menu.action.claim-project': 'Стать владельцем проекта',
  'user-menu.action.free-trial_few': undefined, // '{{count}} days left in trial'
  'user-menu.action.free-trial_many': undefined, // '{{count}} days left in trial'
  /** Label for button showing the free trial days left */
  'user-menu.action.free-trial_one': 'Остался {{count}} день пробного периода',
  'user-menu.action.free-trial_other': 'Дней до конца пробного периода: {{count}}',
  /** Label for the button showed after trial ended */
  'user-menu.action.free-trial-finished': 'Перейти на платный тариф',
  /** Label for action to invite members to the current sanity project */
  'user-menu.action.invite-members': 'Пригласить участников',
  /** Accessibility label for action to invite members to the current sanity project */
  'user-menu.action.invite-members-aria-label': 'Пригласить участников',
  /** Label for action to manage the current sanity project */
  'user-menu.action.manage-project': 'Управление проектом',
  /** Accessibility label for the action to manage the current project */
  'user-menu.action.manage-project-aria-label': 'Управление проектом',
  /** Tooltip helper text when portable text annotation is disabled for empty block*/
  'user-menu.action.portable-text.annotation-disabled_empty-block':
    'Невозможно применить {{name}} к пустому блоку',
  /** Tooltip helper text when portable text annotation is disabled for multiple blocks */
  'user-menu.action.portable-text.annotation-disabled_multiple-blocks':
    'Невозможно применить {{name}} к нескольким блокам',
  /** Label for action to sign out of the current sanity project */
  'user-menu.action.sign-out': 'Выйти',
  /** Title for appearance section for the current studio (dark / light / system scheme) */
  'user-menu.appearance-title': 'Внешний вид',
  /** Label for close menu button for user menu */
  'user-menu.close-menu': 'Закрыть меню',
  /** Description for using the "dark theme" in the appearance user menu */
  'user-menu.color-scheme.dark-description': 'Использовать темное оформление',
  /** Title for using the "dark theme" in the appearance user menu */
  'user-menu.color-scheme.dark-title': 'Темная',
  /** Description for using the "light theme" in the appearance user menu */
  'user-menu.color-scheme.light-description': 'Использовать светлое оформление',
  /** Title for using the "light theme" in the appearance user menu */
  'user-menu.color-scheme.light-title': 'Светлая',
  /** Description for using "system apparence" in the appearance user menu */
  'user-menu.color-scheme.system-description': 'Использовать системное оформление',
  /** Title for using system apparence in the appearance user menu */
  'user-menu.color-scheme.system-title': 'Системная',
  /** Title for locale section for the current studio */
  'user-menu.locale-title': 'Язык',
  /** Label for tooltip to show which provider the currently logged in user is using */
  'user-menu.login-provider': 'Вход выполнен через {{providerTitle}}',
  /** Label for open menu button for user menu */
  'user-menu.open-menu': 'Открыть меню',

  /** Placeholder of every search field that filters variant definitions: the Variants overview and the variant creation form's picker */
  'variants.definitions.search.placeholder': undefined, // 'Search variant definitions…'
  /** In a list of variant definitions, the heading above the ones the document has a version in, with how many */
  'variants.definitions.section.of-document': undefined, // 'Variants of this document ({{count}})'
  /** In a list of variant definitions, the heading above the ones the document has no version in yet */
  'variants.definitions.section.other': undefined, // 'Other variants'

  /** Label for other users' agent bundle versions */
  'version.agent-bundle.agent-changes': 'Изменения агента',
  /** Label for the current user's agent bundle versions */
  'version.agent-bundle.proposed-changes': 'Предлагаемые изменения',

  /**
   * Label for action to add a workspace (currently a developer-oriented action, as this will
   * lead to the documentation on workspace configuration)
   */
  'workspaces.action.add-workspace': 'Добавить рабочее пространство',
  /**
   * Label for action to choose a different workspace, in the case where you are not logged in,
   * have selected a workspace, and are faced with the authentication options for the selected
   * workspace. In other words, label for the action shown when you have reconsidered which
   * workspace to authenticate in.
   */
  'workspaces.action.choose-another-workspace': 'Выбрать другое рабочее пространство',
  /** Label for title to switch workspace before workspaces are listed */
  'workspaces.action.switch-workspace': 'Переключить рабочее пространство',
  /** Label for heading that indicates that you can choose your workspace */
  'workspaces.choose-your-workspace-label': 'Выберите ваше рабочее пространство',
  /** Label for the workspace menu */
  'workspaces.select-workspace-aria-label': 'Выбрать рабочее пространство',
  /** Button label for opening the workspace switcher */
  'workspaces.select-workspace-label': 'Выбрать рабочее пространство',
  /** Tooltip for the workspace menu */
  'workspaces.select-workspace-tooltip': 'Выберите рабочее пространство',
  /** Title for Workplaces dropdown menu */
  'workspaces.title': 'Рабочие пространства',
})
