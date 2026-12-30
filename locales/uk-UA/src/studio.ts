import {removeUndefinedLocaleResources} from 'sanity'

export default removeUndefinedLocaleResources({
  /** "Configuration issue" header */
  'about-dialog.configuration-issue.header': 'Виявлено проблему конфігурації',
  /** Message shown if sanity.cli.ts is missing deployment.appId */
  'about-dialog.configuration-issue.missing-appid':
    'Автоматичні оновлення ввімкнено, але не налаштовано <code>deployment.appId</code> у <code>sanity.cli.ts</code>. Ця Студія оновлюється проти каналу <strong>latest</strong>.',
  /** "View documentation" link for auto-updating studios */
  'about-dialog.configuration-issue.missing-appid.view-documentation': 'Переглянути документацію',
  /** "Disabled" status for auto-updates in About-dialog */
  'about-dialog.version-info.auto-updates.disabled': 'Вимкнено',
  /** "Enabled" status for auto-updates in About-dialog */
  'about-dialog.version-info.auto-updates.enabled': 'Увімкнено',
  /** @deprecated "Auto Updates" status header in About-dialog */
  'about-dialog.version-info.auto-updates.header': 'Автоматичні оновлення',
  /** "How to enable" next to Disabled state for Auto updates in version info dialog */
  'about-dialog.version-info.auto-updates.how-to-enable': 'Як увімкнути',
  /** "Manage version" link text */
  'about-dialog.version-info.auto-updates.manage-version': 'Керувати версією',
  /** Text displayed on the "Copy to clipboard"-button after clicked */
  'about-dialog.version-info.copy-to-clipboard-button.copied-text':
    'Скопійовано до буфера обміну. З радістю вставляйте!',
  /** "Copy to Clipboard" button text for copying version details from About-dialog */
  'about-dialog.version-info.copy-to-clipboard-button.text': 'Копіювати до буфера обміну',
  /** "Current version" header in version info dialog  */
  'about-dialog.version-info.current-version.header': 'Поточна версія',
  /** Deprecation warning in About-dialog: the running (or pinned) version is deprecated */
  'about-dialog.version-info.deprecated.current':
    'Версію v{{version}} визнано застарілою, і її більше не слід використовувати.',
  /** Deprecation warning in About-dialog: header */
  'about-dialog.version-info.deprecated.header': 'Застаріла версія',
  /** Deprecation warning in About-dialog: what to do when the studio is auto-updating but pinned to the deprecated version */
  'about-dialog.version-info.deprecated.next-step.pinned':
    'Ця Studio закріплена на застарілій версії. Виберіть іншу версію в розділі «Керувати версією».',
  /** Deprecation warning in About-dialog: what to do when the studio is not auto-updating */
  'about-dialog.version-info.deprecated.next-step.upgrade':
    'Оновіть пакет sanity до новішої версії та повторно розгорніть Studio.',
  /** Deprecation warning in About-dialog: link to the upgrade guide for studios that are not auto-updating */
  'about-dialog.version-info.deprecated.next-step.upgrade.learn-how': 'Дізнайтеся, як оновити',
  /** Deprecation warning in About-dialog: the reason given when the version was deprecated */
  'about-dialog.version-info.deprecated.reason': 'Причина: {{reason}}',
  /** @deprecated "How to upgrade" link text */
  'about-dialog.version-info.how-to-upgrade': 'Як оновити',
  /** "Latest version" header in version info dialog */
  'about-dialog.version-info.latest-version.header': 'Остання версія',
  /** Info text when auto updates is enabled and a new version is available */
  'about-dialog.version-info.new-auto-update-version-available': 'Доступна нова версія',
  /** "New version" header in version info dialog - Note that this is not necessary a *higher* version compared to current:
   *  It's a new version configured for auto updates which in some cases could even be a version below current  */
  'about-dialog.version-info.new-version.text': 'Нова версія',
  /** "Reload"-button when auto updates is enabled and a new version is available */
  'about-dialog.version-info.reload': 'Перезавантажити',
  /** "Reload to update"-tooltip when auto updates is enabled and a new version is available */
  'about-dialog.version-info.reload-to-update': 'Перезавантажте Студію для оновлення',
  /** "Deprecated" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.deprecated': 'Застаріла',
  /** "Development" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.development': 'Розробка',
  /** "New version available" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.new-version-available': 'Доступна нова версія',
  /** "Prerelease" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.prerelease': 'Попередній випуск',
  /** "Up to date" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.up-to-date': 'Актуальна',
  /** @deprecated "Up to date" status in About-dialog */
  'about-dialog.version-info.up-to-date': 'Актуально',
  /** "Upgrade"-button text */
  'about-dialog.version-info.update-button.text': 'Оновити',
  /** "Upgrade"-button tooltip text */
  'about-dialog.version-info.update-button.tooltip': 'Дізнайтеся, як оновити Sanity Studio',
  /** "User agent" header in About-dialog */
  'about-dialog.version-info.user-agent.header': 'Агент користувача',
  /** "View on GitHub" link from version info dialog */
  'about-dialog.version-info.view-on-github': 'Переглянути на GitHub',

  /** The text used in the tooltip shown in the dialog close button */
  'announcement.dialog.close': 'Закрити',
  /** Aria label to be used in the dialog close button */
  'announcement.dialog.close-label': 'Закрити діалог',
  /**Text to be used in the tooltip in the button in the studio announcement card */
  'announcement.floating-button.dismiss': 'Закрити',
  /**Aria label to be used in the floating button in the studio announcement card, to dismiss the card */
  'announcement.floating-button.dismiss-label': 'Закрити оголошення',
  /**Aria label to be used in the floating button in the studio announcement card */
  'announcement.floating-button.open-label': 'Відкрити оголошення',

  /** Menu item for deleting the asset */
  'asset-source.asset-list.menu.delete': 'Видалити',
  /** Menu item for showing where a particular asset is used */
  'asset-source.asset-list.menu.show-usage': 'Показати використання',
  /** Header in usage dialog for file assets */
  'asset-source.asset-usage-dialog.header_file': 'Документи, що використовують файл',
  /** Header in usage dialog for image assets */
  'asset-source.asset-usage-dialog.header_image': 'Документи, що використовують зображення',
  /** Text shown in usage dialog when loading documents using the selected asset */
  'asset-source.asset-usage-dialog.loading': 'Завантаження…',
  /** Browse button text */
  'asset-source.browse-button.text': 'Вибрати',
  /** Text for cancel action in delete-asset dialog */
  'asset-source.delete-dialog.action.cancel': 'Скасувати',
  /** Text for "confirm delete" action in delete-asset dialog */
  'asset-source.delete-dialog.action.delete': 'Видалити',
  /** Dialog header for delete-asset dialog when deleting a file */
  'asset-source.delete-dialog.header_file': 'Видалити файл',
  /** Dialog header for delete-asset dialog when deleting an image */
  'asset-source.delete-dialog.header_image': 'Видалити зображення',
  /** Text shown in delete dialog when loading documents using the selected asset */
  'asset-source.delete-dialog.loading': 'Завантаження…',
  /** Message confirming to delete *named* file */
  'asset-source.delete-dialog.usage-list.confirm-delete-file_named':
    'Ви збираєтеся видалити файл <strong>{{filename}}}</strong> та його метадані. Ви впевнені?',
  /** Message confirming to delete *unnamed* file */
  'asset-source.delete-dialog.usage-list.confirm-delete-file_unnamed':
    'Ви збираєтеся видалити файл та його метадані. Ви впевнені?',
  /** Message confirming to delete *named* image */
  'asset-source.delete-dialog.usage-list.confirm-delete-image_named':
    'Ви збираєтеся видалити зображення <strong>{{filename}}</strong> та його метадані. Ви впевнені?',
  /** Message confirming to delete *unnamed* image */
  'asset-source.delete-dialog.usage-list.confirm-delete-image_unnamed':
    'Ви збираєтеся видалити зображення та його метадані. Ви впевнені?',
  /** Alt text showing on image preview in delete asset dialog  */
  'asset-source.delete-dialog.usage-list.image-preview-alt': 'Попередній перегляд зображення',
  /** Warning message showing when *named* file can't be deleted because it is in use */
  'asset-source.delete-dialog.usage-list.warning-file-is-in-use_named':
    '{{filename}} не може бути видалений, оскільки він використовується. Щоб видалити цей файл, спершу вам потрібно видалити всі його використання.',
  /** Warning message showing when *unnamed* file can't be deleted because it is in use */
  'asset-source.delete-dialog.usage-list.warning-file-is-in-use_unnamed':
    'Цей файл не може бути видалений, оскільки він використовується. Щоб видалити його, спершу вам потрібно видалити всі його використання.',
  /** Warning message showing when *named* image can't be deleted because it is in use */
  'asset-source.delete-dialog.usage-list.warning-image-is-in-use_named':
    '{{filename}} не може бути видалений, оскільки він використовується. Щоб видалити це зображення, спершу вам потрібно видалити всі його використання.',
  /** Warning message showing when *unnamed* image can't be deleted because it is in use */
  'asset-source.delete-dialog.usage-list.warning-image-is-in-use_unnamed':
    'Це зображення не може бути видалене, оскільки воно використовується. Щоб видалити його, спершу вам потрібно видалити всі його використання.',
  /** Text shown when the list of assets only include a specific set of types */
  'asset-source.dialog.accept-message':
    'Показуються лише активи прийнятих типів: <strong>{{acceptTypes}}</strong>',
  /** Select asset dialog cancel-button */
  'asset-source.dialog.button.cancel': 'Скасувати',
  /** Select asset dialog select-button */
  'asset-source.dialog.button.select': 'Вибрати',
  /** Fallback title of the select asset dialog for files, when the input provides none */
  'asset-source.dialog.default-title_file': 'Вибрати файл',
  /** Fallback title of the select asset dialog for images, when the input provides none */
  'asset-source.dialog.default-title_image': 'Вибрати зображення',
  /** Fallback title of the select asset dialog for videos, when the input provides none */
  'asset-source.dialog.default-title_video': 'Вибрати відео',
  /** Keys shared between both image asset source and file asset source */
  /** Insert asset error */
  'asset-source.dialog.insert-asset-error':
    'Помилка вставки ресурсу. Дивіться консоль для отримання додаткової інформації.',
  /** Toast title shown when the list of assets failed to load */
  'asset-source.dialog.load-error': 'Не вдалося завантажити ресурси',
  /** Select asset dialog load more items */
  'asset-source.dialog.load-more': 'Завантажити більше',
  /** Text shown when selecting a file but there's no files to select from
   * @deprecated no longer in use
   */
  'asset-source.dialog.no-assets_file': 'Немає файлів',
  /** Text shown when selecting an image but there's no images to select from
   * @deprecated no longer in use
   */
  'asset-source.dialog.no-assets_image': 'Немає зображень',
  'asset-source.file.asset-list.action.delete.disabled-cannot-delete-current-file':
    'Не можна видалити поточно вибраний файл',
  'asset-source.file.asset-list.action.delete.text': 'Видалити',
  'asset-source.file.asset-list.action.delete.title': 'Видалити файл',
  'asset-source.file.asset-list.action.select-file.title': 'Вибрати файл {{filename}}',
  'asset-source.file.asset-list.action.show-usage.title': 'Показати використання',
  'asset-source.file.asset-list.delete-failed': 'Файл не вдалося видалити',
  'asset-source.file.asset-list.delete-successful': 'Файл було видалено',
  'asset-source.file.asset-list.header.date-added': 'Дата додавання',
  /** File asset source */
  'asset-source.file.asset-list.header.filename': 'Назва файлу',
  'asset-source.file.asset-list.header.size': 'Розмір',
  'asset-source.file.asset-list.header.type': 'Тип',
  /** Text displayed on button or menu invoking the file asset source */
  'asset-source.file.title': 'Завантажені файли',
  'asset-source.image.asset-list.delete-failed': 'Зображення не вдалося видалити',
  /** Image asset source */
  'asset-source.image.asset-list.delete-successful': 'Зображення було видалено',
  /** Text displayed on button or menu invoking the image asset source */
  'asset-source.image.title': 'Завантажені зображення',
  'asset-source.usage-list.documents-using-file_named_few': undefined, // '{{count}} documents are using file <code>{{filename}}</code>'
  'asset-source.usage-list.documents-using-file_named_many': undefined, // '{{count}} documents are using file <code>{{filename}}</code>'
  /** Built in asset source usage texts */
  'asset-source.usage-list.documents-using-file_named_one':
    'Один документ використовує файл <code>{{filename}}</code>',
  'asset-source.usage-list.documents-using-file_named_other': undefined, // '{{count}} documents are using file <code>{{filename}}</code>'
  /** Text shown in usage dialog for a file asset when there are zero, one or more documents using the *named* file **/
  'asset-source.usage-list.documents-using-file_named_zero':
    'Жоден документ не використовує файл <code>{{filename}}</code>',
  'asset-source.usage-list.documents-using-file_unnamed_few': undefined, // '{{count}} documents are using this file'
  'asset-source.usage-list.documents-using-file_unnamed_many': undefined, // '{{count}} documents are using this file'
  'asset-source.usage-list.documents-using-file_unnamed_one': 'Один документ використовує цей файл',
  'asset-source.usage-list.documents-using-file_unnamed_other': undefined, // '{{count}} documents are using this file'
  /** Text shown in usage dialog for a file asset when there are zero, one or more documents using the *unnamed* file **/
  'asset-source.usage-list.documents-using-file_unnamed_zero':
    'Жоден документ не використовує цей файл',
  'asset-source.usage-list.documents-using-image_named_few': undefined, // '{{count}} documents are using image <code>{{filename}}</code>'
  'asset-source.usage-list.documents-using-image_named_many': undefined, // '{{count}} documents are using image <code>{{filename}}</code>'
  'asset-source.usage-list.documents-using-image_named_one':
    'Один документ використовує зображення <code>{{filename}}</code>',
  'asset-source.usage-list.documents-using-image_named_other': undefined, // '{{count}} documents are using image <code>{{filename}}</code>'
  /** Text shown in usage dialog for an image asset when there are zero, one or more documents using the *named* image **/
  'asset-source.usage-list.documents-using-image_named_zero':
    'Жоден документ не використовує зображення <code>{{filename}}</code>',
  'asset-source.usage-list.documents-using-image_unnamed_few': undefined, // '{{count}} documents are using this image'
  'asset-source.usage-list.documents-using-image_unnamed_many': undefined, // '{{count}} documents are using this image'
  'asset-source.usage-list.documents-using-image_unnamed_one':
    'Один документ використовує це зображення',
  'asset-source.usage-list.documents-using-image_unnamed_other': undefined, // '{{count}} documents are using this image'
  /** Text shown in usage dialog for an image asset when there are zero, one or more documents using the *unnamed* image **/
  'asset-source.usage-list.documents-using-image_unnamed_zero':
    'Жоден документ не використовує це зображення',

  /** Common (all) Asset Source texts. Note that all translation keys starting with 'asset-source.' is for the built in asset source. */
  'asset-sources.common.uploader.upload-failed.description':
    'Дивіться консоль для отримання додаткової інформації.',
  'asset-sources.common.uploader.upload-failed.title': 'Не вдалося завантажити',
  /** Warning shown when an uploaded file already exists in the selected asset source */
  'asset-sources.common.warning.file-already-exist.description':
    'Використовується наявний файл, знайдений у цьому джерелі.',
  'asset-sources.common.warning.file-already-exist.title': "Файл '{{filename}}' уже існує",
  /** Menu Items for Dataset Asset Source (will be replaced with workspace name by default) */
  'asset-sources.dataset.file.title': 'Файли робочого простору',
  'asset-sources.dataset.image.title': 'Зображення робочого простору',
  /** Accessible label for the button that closes a federated (workbench-brokered) asset source dialog */
  'asset-sources.federated.dialog.close-label': 'Закрити діалог',
  /** Error message shown when a federated (workbench-brokered) asset source view fails to load */
  'asset-sources.federated.error.unavailable':
    'Не вдалося завантажити це джерело ресурсів. Закрийте діалог і спробуйте ще раз.',
  /** Error messages for the Media Library Asset Source  */
  'asset-sources.media-library.error.library-could-not-be-resolved':
    'Щось пішло не так при спробі вирішити Media Library для цього проекту.',
  /** Error message shown when no media library has been provisioned for the current organization */
  'asset-sources.media-library.error.no-media-library-provisioned':
    'Для цієї організації не налаштовано Media Library.',
  /** Menu Items for Media Library Asset Source */
  'asset-sources.media-library.file.title': 'Media Library',
  'asset-sources.media-library.image.title': 'Media Library',
  /** Done button text */
  'asset-sources.media-library.open-in-source-dialog.button.done': 'Готово',
  /** Select new asset button text with target title */
  'asset-sources.media-library.open-in-source-dialog.button.select-new-asset':
    'Вибрати новий актив для “{{targetTitle}}”',
  'asset-sources.media-library.open-in-source-dialog.button.select-new-asset-fallback':
    'Вибрати новий актив',
  /** Title for the open in source dialog */
  'asset-sources.media-library.open-in-source-dialog.title': 'Редагувати актив',
  /** Fallback title of the Media Library select dialog for files, when the input provides none */
  'asset-sources.media-library.select-dialog.title_file': 'Вибір файлу для {{targetTitle}}',
  /** Fallback title of the Media Library select dialog for images, when the input provides none */
  'asset-sources.media-library.select-dialog.title_image': 'Вибір зображення для {{targetTitle}}',
  /** Fallback title of the Media Library select dialog for videos, when the input provides none */
  'asset-sources.media-library.select-dialog.title_video': 'Вибір відео для {{targetTitle}}',
  /** Title for the upload dialog (component mode) */
  'asset-sources.media-library.upload-dialog.title': 'Завантажити до Media Library',

  /** Banner shown on a document when the selected release has been archived */
  'banners.archived-release-banner.text': "Реліз '<strong>{{title}}</strong>' архівовано.",
  /** Label when a release has been deleted by a different user */
  'banners.deleted-bundle-banner.text': "Реліз '<strong>{{title}}</strong>' було видалено.",

  /** Action message for navigating to next month */
  'calendar.action.go-to-next-month': 'Перейти до наступного місяця',
  /** Action message for navigating to next year */
  'calendar.action.go-to-next-year': 'Перейти до наступного року',
  /** Action message for navigating to previous month */
  'calendar.action.go-to-previous-month': 'Перейти до попереднього місяця',
  /** Action message for navigating to previous year */
  'calendar.action.go-to-previous-year': 'Перейти до попереднього року',
  'calendar.action.go-to-today': 'Сьогодні',
  'calendar.action.go-to-today-aria-label': 'Перейти до сьогоднішнього дня',
  'calendar.action.go-to-tomorrow': 'Завтра',
  'calendar.action.go-to-yesterday': 'Вчора',
  /** Label for switch that controls whether or not to include time in given timestamp */
  'calendar.action.include-time-label': 'Включити час',
  /** Action message for selecting the time */
  'calendar.action.select-time': 'Вибрати час',
  /** Action message for setting to the current time */
  'calendar.action.set-to-current-time': 'Встановити поточний час',
  /** Label for selecting an hour preset. Receives a `time` param as a string on hh:mm format and a `date` param as a Date instance denoting the preset date */
  'calendar.action.set-to-time-preset': '{{time}} на {{date, datetime}}',
  /** Aria label for button to open date picker */
  'calendar.button.aria-label': 'Відкрити календар',
  /** Tooltip content for button to open datetime input */
  'calendar.button.tooltip-text': 'Вибрати дату',
  /** Error message displayed in calendar when entered date is not the correct format */
  'calendar.error.must-be-in-format': 'Повинно бути у форматі: {{exampleDate}}',
  /** Month name for April */
  'calendar.month-names.april': 'Квітень',
  /** Month name for August */
  'calendar.month-names.august': 'Серпень',
  /** Month name for December */
  'calendar.month-names.december': 'Грудень',
  /** Month name for February */
  'calendar.month-names.february': 'Лютий',
  /** Month name for January */
  'calendar.month-names.january': 'Січень',
  /** Month name for July */
  'calendar.month-names.july': 'Липень',
  /** Month name for June */
  'calendar.month-names.june': 'Червень',
  /** Month name for March */
  'calendar.month-names.march': 'Березень',
  /** Month name for May */
  'calendar.month-names.may': 'Травень',
  /** Month name for November */
  'calendar.month-names.november': 'Листопад',
  /** Month name for October */
  'calendar.month-names.october': 'Жовтень',
  /** Month name for September */
  'calendar.month-names.september': 'Вересень',
  /** Short weekday name for Friday */
  'calendar.weekday-names.short.friday': 'Пт',
  /** Short weekday name for Monday */
  'calendar.weekday-names.short.monday': 'Пн',
  /** Short weekday name for Saturdayday */
  'calendar.weekday-names.short.saturday': 'Сб',
  /** Short weekday name for Sunday */
  'calendar.weekday-names.short.sunday': 'Нд',
  /** Short weekday name for Thursday */
  'calendar.weekday-names.short.thursday': 'Чт',
  /** Short weekday name for Tuesday */
  'calendar.weekday-names.short.tuesday': 'Вт',
  /** Short weekday name for Wednesday */
  'calendar.weekday-names.short.wednesday': 'Ср',

  /** Label for the close button label in Review Changes pane */
  'changes.action.close-label': 'Закрити перегляд змін',
  /** Cancel label for revert button prompt action */
  'changes.action.revert-all-cancel': 'Скасувати',
  /** Revert all confirm label for revert button action - used on prompt button + review changes pane */
  'changes.action.revert-all-confirm': 'Відмінити всі',
  /** Prompt for reverting all changes in document in Review Changes pane. Includes a count of changes. */
  'changes.action.revert-all-description': undefined, // 'Are you sure you want to revert all {{count}} changes?'
  /** Revert for confirming revert (plural) label for field change action */
  'changes.action.revert-changes-confirm-change_few': undefined, // 'Revert changes'
  /** Revert for confirming revert (plural) label for field change action */
  'changes.action.revert-changes-confirm-change_many': undefined, // 'Revert changes'
  /** Prompt for confirming revert change (singular) label for field change action */
  'changes.action.revert-changes-confirm-change_one': 'Відмінити зміну',
  /** Revert for confirming revert (plural) label for field change action */
  'changes.action.revert-changes-confirm-change_other': undefined, // 'Revert changes'
  /** Prompt for reverting changes for a field change */
  'changes.action.revert-changes-description': 'Ви впевнені, що хочете відмінити зміни?',
  /** Prompt for reverting changes for a field change */
  'changes.action.revert-changes-description_few': undefined, // 'Are you sure you want to revert the changes?'
  /** Prompt for reverting changes for a field change */
  'changes.action.revert-changes-description_many': undefined, // 'Are you sure you want to revert the changes?'
  /** Prompt for reverting changes for a group change, eg multiple changes */
  'changes.action.revert-changes-description_one': 'Ви впевнені, що хочете відмінити зміну?',
  /** Label for when the action of the change was to set something that was previously empty, eg a field was given a value, an array item was added, an asset was selected or similar */
  'changes.added-label': 'Додано',
  /** Array diff: An item was added in a given position (`{{position}}`) */
  'changes.array.item-added-in-position': 'Додано на позицію {{position}}',
  'changes.array.item-moved_down_few': undefined, // 'Moved {{count}} positions down'
  'changes.array.item-moved_down_many': undefined, // 'Moved {{count}} positions down'
  'changes.array.item-moved_down_one': 'Переміщено на {{count}} позицію вниз',
  'changes.array.item-moved_down_other': undefined, // 'Moved {{count}} positions down'
  'changes.array.item-moved_up_few': undefined, // 'Moved {{count}} positions up'
  'changes.array.item-moved_up_many': undefined, // 'Moved {{count}} positions up'
  /**
   * Array diff: An item was moved within the array.
   * Receives `{{count}}` representing number of positions it moved.
   * Context is the direction of the move, either `up` or `down`.
   */
  'changes.array.item-moved_up_one': 'Переміщено на {{count}} позицію вгору',
  'changes.array.item-moved_up_other': undefined, // 'Moved {{count}} positions up'
  /** Array diff: An item was removed from a given position (`{{position}}`) */
  'changes.array.item-removed-from-position': 'Видалено з позиції {{position}}',
  /** Accessibility label for the "change bar" shown when there are edits on a field-level */
  'changes.change-bar.aria-label': 'Переглянути зміни',
  /** Label for when the action of the change was _not_ an add/remove, eg a text field changed value, an image was changed from one asset to another or similar */
  'changes.changed-label': 'Змінено',
  /** Label and text for tooltip that indicates the authors of the changes */
  'changes.changes-by-author': 'Зміни від',
  /** Additional text shown in development mode when a diff component crashes during rendering */
  'changes.error-boundary.developer-info':
    'Перевірте консоль розробника для отримання додаткової інформації',
  /** Text shown when a diff component crashes during rendering, triggering the error boundary */
  'changes.error-boundary.title': 'Відображення змін у цьому полі спричинило помилку',
  'changes.error-description': 'Не вдається завантажити зміни для цього документа.',
  /** Error title when changes could not be loaded */
  'changes.error-title': 'Щось пішло не так',
  /** Error message shown when the value of a field is not the expected one */
  'changes.error.incorrect-type-message':
    'Помилка значення: Значення є типу "<code>{{actualType}}</code>", очікуваний тип "<code>{{expectedType}}</code>"',
  /** File diff: Fallback title for the meta info section when there is no original filename to use  */
  'changes.file.meta-info-fallback-title': 'Без назви',
  /** The base-variant mark's tooltip, before the chips naming the base variant and the compared version: "Differs from [Default] [Draft]" */
  'changes.from-base-variant.differs-from': 'Відрізняється від',
  /** The label displayed to indicate a document's value is different to its base variant. */
  'changes.from-base-variant.label': 'Змінено відносно базового варіанта',
  /** In the comparison view, the field mark's tooltip chip naming the version the field is compared with: "Differs from [Reference]" */
  'changes.from-reference.reference': 'Еталон',
  /** Image diff: Text shown in tooltip when hovering hotspot that has changed in diff view */
  'changes.image.crop-changed': 'Кадрування змінено',
  /** Image diff: Text shown if the previous image asset was deleted (shouldn't theoretically happen) */
  'changes.image.deleted': 'Зображення видалено',
  /** Image diff: Text shown if the image failed to be loaded when previewing it */
  'changes.image.error-loading-image': 'Помилка завантаження зображення',
  /** Image diff: Text shown in tooltip when hovering hotspot that has changed in diff view */
  'changes.image.hotspot-changed': 'Гаряча точка змінена',
  /** Image diff: Fallback title for the meta info section when there is no original filename to use  */
  'changes.image.meta-info-fallback-title': 'Без назви',
  /** Image diff: Text shown if no asset has been set for the field (but has metadata changes) */
  'changes.image.no-asset-set': 'Зображення не встановлено',
  /** Image diff: Text shown when the from/to state has/had no image */
  'changes.image.no-image-placeholder': '(немає зображення)',
  /** Label for the "from" value in the change inspector */
  'changes.inspector.from-label': 'З',
  /** Label for the "meta" (field path, action etc) information in the change inspector */
  'changes.inspector.meta-label': 'Мета',
  /** Label for the "to" value in the change inspector */
  'changes.inspector.to-label': 'До',
  /** Loading author of change in the differences tooltip in the review changes pane */
  'changes.loading-author': 'Завантаження…',
  /** Loading changes in Review Changes Pane */
  'changes.loading-changes': 'Завантаження змін…',
  /** Error message shown when the document revision could not be found */
  'changes.missing-since-document-error':
    'Ми не можемо знайти ревізію документа з ідентифікатором: <code>{{revisionId}}</code>, з якою ви намагаєтеся порівняти. <Break/> Це, ймовірно, через політику зберігання історії вашого плану. <Break/> Будь ласка, виберіть інший <strong>Від</strong> запис.',
  /** No Changes description in the Review Changes pane */
  'changes.no-changes-description':
    "Відредагуйте документ або виберіть старішу версію в часовій шкалі, щоб у цій панелі з'явився список змін.",
  /** No Changes title in the Review Changes pane */
  'changes.no-changes-title': 'Змін немає',
  'changes.not-selectable': 'Неможливо вибрати цю подію',
  /** Portable Text diff: An annotation was added */
  'changes.portable-text.annotation_added': 'Додано анотацію',
  /** Portable Text diff: An annotation was changed */
  'changes.portable-text.annotation_changed': 'Змінено анотацію',
  /** Portable Text diff: An annotation was removed */
  'changes.portable-text.annotation_removed': 'Видалено анотацію',
  /** Portable Text diff: An annotation was left unchanged */
  'changes.portable-text.annotation_unchanged': 'Анотація без змін',
  /** Portable Text diff: A block changed from one style to another (eg `normal` to `h1` or similar) */
  'changes.portable-text.block-style-changed':
    'Змінено стиль блоку з "{{fromStyle}}" на "{{toStyle}}"',
  /** Portable Text diff: Change formatting of text (setting/unsetting marks, eg bold/italic etc) */
  'changes.portable-text.changed-formatting': 'Змінено форматування',
  /** Portable Text diff: An empty inline object is part of a change */
  'changes.portable-text.empty-inline-object': 'Порожній {{inlineObjectType}}',
  /** Portable Text diff: An empty object is the result of adding/removing an annotation */
  'changes.portable-text.empty-object-annotation': 'Порожній {{annotationType}}',
  /** Portable Text diff: Added a block containing no text (eg empty block) */
  'changes.portable-text.empty-text_added': 'Додано порожній текст',
  /** Portable Text diff: Changed a block that contained no text (eg empty block) */
  'changes.portable-text.empty-text_changed': 'Змінено порожній текст',
  /** Portable Text diff: Removed a block containing no text (eg empty block) */
  'changes.portable-text.empty-text_removed': 'Видалено порожній текст',
  /** Portable Text diff: An inline object was added */
  'changes.portable-text.inline-object_added': "Додано вбудований об'єкт",
  /** Portable Text diff: An inline object was changed */
  'changes.portable-text.inline-object_changed': "Змінено вбудований об'єкт",
  /** Portable Text diff: An inline object was removed */
  'changes.portable-text.inline-object_removed': "Видалено вбудований об'єкт",
  /** Portable Text diff: An inline object was left unchanged */
  'changes.portable-text.inline-object_unchanged': "Вбудований об'єкт без змін",
  /** Portable Text diff: Added a chunk of text */
  'changes.portable-text.text_added': 'Додано текст',
  /** Portable Text diff: Removed a chunk of text */
  'changes.portable-text.text_removed': 'Видалено текст',
  /** Portable Text diff: Annotation has an unknown schema type */
  'changes.portable-text.unknown-annotation-schema-type': 'Невідомий тип схеми анотації',
  /** Portable Text diff: Inline object has an unknown schema type */
  'changes.portable-text.unknown-inline-object-schema-type':
    "Невідомий тип схеми вбудованого об'єкта",
  /** Label for when the action of the change was a removal, eg a field was cleared, an array item was removed, an asset was deselected or similar */
  'changes.removed-label': 'Видалено',
  /** Same Revision Selected description in the Review Changes pane */
  'changes.same-revision-selected-description':
    'Ви обрали однакові ревізії <strong>від</strong> та <strong>до</strong>, будь ласка, оберіть різні ревізії, щоб порівняти зміни між ними.',
  /** Same Revision Selected title in the Review Changes pane */
  'changes.same-revision-selected-title': 'Обрано однакову ревізію',
  /** Title for the Review Changes pane */
  'changes.title': 'Переглянути зміни',
  /** Shown above raw JSON diff for document fields that are not defined in the schema */
  'changes.unknown-schema-field.description':
    'Це поле не визначено в схемі. Значення відображаються як JSON.',
  /**The title that will be shown in the badge inside the events when the item is a draft */
  'changes.versions.draft': 'Чернетка',

  /** --- Common components --- */
  /** Tooltip text for context menu buttons */
  'common.context-menu-button.tooltip': 'Показати більше',
  /** Default text for dialog cancel button */
  'common.dialog.cancel-button.text': 'Скасувати',
  /** Default text for dialog confirm button */
  'common.dialog.confirm-button.text': 'Підтвердити',
  /** Default text in shared error text */
  'common.error': 'Помилка',
  /** Default text in shared loader text / spinner lockup */
  'common.loading': 'Завантаження',
  /** The description of the reconnecting toast, explaining why documents can't be edited */
  'common.reconnecting.toast.description':
    "Документи доступні лише для читання, доки з'єднання не буде відновлено.",
  /** The title of the reconnecting toast */
  'common.reconnecting.toast.title': 'Спроба підключення…',

  /** Tooltip when a variant has more than one condition that is not in the configured list. */
  'conditions.mismatch.multiple':
    'Цей варіант використовує умови, які більше не налаштовані. Відредагуйте варіант, щоб це виправити.',
  /** Tooltip when a stored condition key is not in the configured list. */
  'conditions.mismatch.unknown-key':
    'Умови "{{key}}" немає в налаштованому списку. Відредагуйте варіант, щоб це виправити.',
  /** Tooltip when a stored condition value is not in the configured list for that key. */
  'conditions.mismatch.unknown-value':
    'Значення "{{value}}" недійсне для "{{key}}". Відредагуйте варіант, щоб це виправити.',

  /** --- Configuration issues --- */
  /** Default label text on configuration issues button */
  'configuration-issues.button.label': 'Проблеми з конфігурацією',
  /** Tooltip displayed on configuration issues button */
  'configuration-issues.button.tooltip': 'Знайдено проблеми конфігурації',

  /** The name of Content Agent, the product. */
  'content-agent': 'Content Agent',

  /** --- Content Variants open beta feedback --- */
  /** The label and tooltip for the icons that open the Content Variants feedback dialog */
  'content-variants.feedback.action': 'Надіслати відгук до Sanity',
  /** The question in the Content Variants feedback dialog that asks how easy the feature is to use */
  'content-variants.feedback.sentiment-label':
    'Наскільки легко або складно створювати версії та варіанти документів і керувати ними?',
  /** The title of the Content Variants feedback dialog */
  'content-variants.feedback.title': 'Поділіться з Sanity відгуком про версії та варіанти',

  /** The fallback title for an ordering menu item if no localized titles are provided. */
  'default-menu-item.fallback-title': 'Сортувати за {{title}}',

  /** Title for the default ordering/SortOrder if no orderings are provided and the caption field is found */
  'default-orderings.caption': 'Сортувати за підписом',
  /** Title for the default ordering/SortOrder if no orderings are provided and the description field is found */
  'default-orderings.description': 'Сортувати за описом',
  /** Title for the default ordering/SortOrder if no orderings are provided and the header field is found */
  'default-orderings.header': 'Сортувати за заголовком',
  /** Title for the default ordering/SortOrder if no orderings are provided and the heading field is found */
  'default-orderings.heading': 'Сортувати за рубрикою',
  /** Title for the default ordering/SortOrder if no orderings are provided and the label field is found */
  'default-orderings.label': 'Сортувати за міткою',
  /** Title for the default ordering/SortOrder if no orderings are provided and the name field is found */
  'default-orderings.name': 'Сортувати за іменем',
  /** Title for the default ordering/SortOrder if no orderings are provided and the title field is found */
  'default-orderings.title': 'Сортувати за назвою',

  /** Toast shown when the command that registers a self-hosted studio is copied */
  'deploy-studio-command.copied': 'Команду скопійовано',
  /** Button that copies the command that registers a self-hosted studio */
  'deploy-studio-command.copy': 'Скопіювати команду',
  /** Toast shown when the command that registers a self-hosted studio fails to copy */
  'deploy-studio-command.copy-failed': 'Не вдалося скопіювати команду',
  /** Description of the toast shown when the command that registers a self-hosted studio fails to copy */
  'deploy-studio-command.copy-failed.description': 'Виділіть команду та скопіюйте її самостійно.',

  /** Menu item that opens Studio diagnostics */
  'diagnostics.menu-item': 'Діагностика',

  /** Label for action that closes divergence inspector */
  'divergence.action.close.label': 'Закрити',
  /** Label for action that marks divergence as resolved */
  'divergence.action.markResolved.label': 'Ігнорувати',
  /** Label for action that moves inspector to the next divergence in the document */
  'divergence.action.next.label': 'Наступне',
  /** Label for action that moves inspector to the previous divergence in the document */
  'divergence.action.previous.label': 'Попереднє',
  /** Label for action that replaces the node's value in the current version with its latest value in the upstream version */
  'divergence.action.takeFromUpstream.label': 'Копіювати з базової версії',
  /** Verb to describe the node's value changed */
  'divergence.effect.changed': 'змінено',
  /** Summary of the change that occurred */
  'divergence.effect.summary': '{{title}} {{effect}} у версії {{versionName}}',
  /** Description of the position of the current divergence being inspected, compared to the total count of divergences */
  'divergence.pagination': undefined, // '{{position}} of {{count}}'
  /** Label for divergences in multiple nodes */
  'divergence.unresolved-divergence_few': undefined, // '{{count}} unresolved changes in {{versionName}} version'
  /** Label for divergences in multiple nodes */
  'divergence.unresolved-divergence_many': undefined, // '{{count}} unresolved changes in {{versionName}} version'
  /** Label for divergence in a single node */
  'divergence.unresolved-divergence_one': 'Невирішена зміна у версії {{versionName}}',
  /** Label for divergences in multiple nodes */
  'divergence.unresolved-divergence_other': undefined, // '{{count}} unresolved changes in {{versionName}} version'

  /** --- Document inventory --- */
  /** The label for the button that opens the document group inventory */
  'document-group-inventory.action.manage-versions': 'Керувати версіями',
  /**
   * The label used in the feedback dialog asking how easy the document group inventory is to use
   * @deprecated no longer in use
   */
  'document-group-inventory.feedback.sentiment-label':
    'Наскільки легко або важко користуватися новою версією інвентарю?',
  /** The question in the version inventory's feedback dialog in a studio without Content Variants */
  'document-group-inventory.feedback.versions-sentiment-label':
    'Наскільки легко або складно створювати версії документів і керувати ними?',
  /** The title of the version inventory's feedback dialog in a studio without Content Variants */
  'document-group-inventory.feedback.versions-title': 'Поділіться з Sanity відгуком про версії',
  /** The label for the input that filters the variants in the document group inventory */
  'document-group-inventory.filter-string.label': 'Фільтрувати {{subject}}',
  /** The title of the document group inventory panel, in its header */
  'document-group-inventory.panel-title': 'Інвентар документів',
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
  'document-group-inventory.viewing-item-label': 'перегляд',

  /** --- Document group --- */
  /** The label given to a document group's base variant */
  'document-group.base-variant': 'Усі користувачі (за замовчуванням)',
  /** The button in the inventory's action bar that clears the selection */
  'document-group.clear-selection': 'Очистити',
  /** The text of the actions that open the variant creation form and confirm the creation */
  'document-group.create-variant': 'Створити варіант',
  /**
   * Describes the variant creation form's picker for the version the new variant starts from
   * @deprecated no longer in use
   */
  'document-group.create-variant.base-description': 'З чого він починається',
  /**
   * The label of the variant creation form's picker for the version the new variant starts from
   * @deprecated no longer in use
   */
  'document-group.create-variant.base-label': 'Документ',
  /** An option of the variant creation form's picker for the version to start from, while Content Variants is switched on: the version's variant and the draft, release or published bundle it is in */
  'document-group.create-variant.base-option': '{{variantName}} · {{bundleName}}',
  /**
   * The default option of the variant creation form's picker for the version to start from, listed first: the version nearest to the picked variant and target, resolved when the version is created
   * @deprecated no longer in use
   */
  'document-group.create-variant.base-option-nearest': 'Найближча версія',
  /** The text of the button that closes the variant creation form without creating anything */
  'document-group.create-variant.cancel-button.text': 'Скасувати',
  /**
   * The text of the button that creates the variant picked in the variant creation form
   * @deprecated no longer in use: the form's confirm button reads `document-group.create-variant`
   */
  'document-group.create-variant.confirm': 'Створити варіант',
  /** The header of the variant creation form. `<DocumentTitle/>` is the title of the document the variant is created for */
  'document-group.create-variant.description': 'Новий варіант <DocumentTitle/>',
  /** Placeholder of the filter input in the variant creation form's pickers */
  'document-group.create-variant.filter-placeholder': 'Пошук…',
  /** The tooltip of the info button after the "Start from" title in the variant creation form: what the new version copies */
  'document-group.create-variant.form.base-info':
    'Виберіть версію для копіювання, а потім змініть лише те, що має відрізнятися',
  /** The accessible name of the info button after the "Start from" title in the variant creation form */
  'document-group.create-variant.form.base-info-label': 'Про «Почати з»',
  /** The title of the variant creation form's picker for the version the new variant starts from */
  'document-group.create-variant.form.base-label': 'Почати з',
  /** The second line of the Drafts row in the variant creation form's "Add to" picker when the picked variant already has a draft, so Drafts cannot be picked */
  'document-group.create-variant.form.drafts-taken': 'Чернетка вже є',
  /** The second line of the Published row in the variant creation form's "Add to" picker (a workspace with drafts off) when the picked variant is already published, so Published cannot be picked */
  'document-group.create-variant.form.published-taken': 'Уже опубліковано',
  /** The hint of the variant creation form's picker for the draft or release, shown while nothing is picked */
  'document-group.create-variant.form.target-hint': 'Виберіть, куди його додати',
  /** The tooltip of the info button after the "Add to" title in the variant creation form: where the new version goes and when it is published */
  'document-group.create-variant.form.target-info':
    'Чернетка або реліз, до яких приєднається ця версія',
  /** The accessible name of the info button after the "Add to" title in the variant creation form */
  'document-group.create-variant.form.target-info-label': 'Про «Додати до»',
  /** The tooltip of the info button after the "Add to" title in a studio with content releases off */
  'document-group.create-variant.form.target-info-no-releases':
    'Чернетка, до якої долучається ця версія',
  /** The tooltip of the info button after the "Add to" title in a studio with drafts off, where the new version is published */
  'document-group.create-variant.form.target-info-published':
    'Опубліковано або реліз, до якого долучається ця версія',
  /** The tooltip of the info button after the "Add to" title in a studio with drafts and content releases off */
  'document-group.create-variant.form.target-info-published-no-releases': 'Ця версія опублікована',
  /** The title of the variant creation form's picker for the draft or release to create the variant in */
  'document-group.create-variant.form.target-label': 'Додати до',
  /** The hint of the variant creation form's picker for the variant definition, shown while nothing is picked */
  'document-group.create-variant.form.variant-hint': 'Оберіть, хто це бачить',
  /** The tooltip of the info button after the "Variant" title in the variant creation form: who sees the new version */
  'document-group.create-variant.form.variant-info': 'Аудиторія, для якої призначена ця версія',
  /** The accessible name of the info button after the "Variant" title in the variant creation form */
  'document-group.create-variant.form.variant-info-label': 'Про варіант',
  /**
   * Describes the variant creation form's picker for the draft or release to create the variant in
   * @deprecated no longer in use
   */
  'document-group.create-variant.target-description': 'Де це розміщено',
  /**
   * The label of the variant creation form's picker for the draft or release to create the variant in
   * @deprecated no longer in use
   */
  'document-group.create-variant.target-label': 'Ціль',
  /**
   * Describes the variant creation form's picker for the variant definition to create
   * @deprecated no longer in use
   */
  'document-group.create-variant.variant-description': 'Хто бачить цей варіант',
  /** The label of the variant creation form's picker for the variant definition to create */
  'document-group.create-variant.variant-label': 'Варіант',
  /** The text in the "Cancel" button in the confirm delete dialog that cancels the action */
  'document-group.delete.cancel-button.text': 'Скасувати',
  /** Used in `document-group.delete.cdr-summary.title` */
  'document-group.delete.cdr-summary.document-count_few': undefined, // '{{count}} documents'
  /** Used in `document-group.delete.cdr-summary.title` */
  'document-group.delete.cdr-summary.document-count_many': undefined, // '{{count}} documents'
  /** Used in `document-group.delete.cdr-summary.title` */
  'document-group.delete.cdr-summary.document-count_one': '1 документ',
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
  'document-group.delete.cdr-summary.subtitle_unavailable_one': 'Недоступний dataset',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'document-group.delete.cdr-summary.subtitle_unavailable_other': undefined, // 'Unavailable datasets'
  /** The text that appears in the title `<summary>` that includes the list of CDRs (plural) */
  'document-group.delete.cdr-summary.title_few': undefined, // '{{documentCount}} in {{count}} datasets'
  /** The text that appears in the title `<summary>` that includes the list of CDRs (plural) */
  'document-group.delete.cdr-summary.title_many': undefined, // '{{documentCount}} in {{count}} datasets'
  /** The text that appears in the title `<summary>` that includes the list of CDRs (singular) */
  'document-group.delete.cdr-summary.title_one': '{{documentCount}} в іншому dataset',
  /** The text that appears in the title `<summary>` that includes the list of CDRs (plural) */
  'document-group.delete.cdr-summary.title_other': undefined, // '{{documentCount}} in {{count}} datasets'
  /** Appears when hovering over the copy button to copy */
  'document-group.delete.cdr-table.copy-id-button.tooltip': 'Копіювати ID до буфера обміну',
  /** The header for the dataset column in the list of cross-dataset references found */
  'document-group.delete.cdr-table.dataset.label': 'Dataset',
  /** The header for the document ID column in the list of cross-dataset references found */
  'document-group.delete.cdr-table.document-id.label': 'ID документа',
  /** The toast title when the copy button has been clicked but copying failed */
  'document-group.delete.cdr-table.id-copied-toast.title-failed':
    'Не вдалося скопіювати ID документа',
  /** The header for the project ID column in the list of cross-dataset references found */
  'document-group.delete.cdr-table.project-id.label': 'ID проєкту',
  /** The label given to the delete action */
  'document-group.delete.confirm-button.text': 'Видалити',
  /** The message shown after deletion fails */
  'document-group.delete.error.message':
    'Під час спроби видалити цей документ сталася помилка. Зазвичай це означає, що є інші документи, які посилаються на нього.',
  /** Shown if there are references to other documents but the user does not have the permission to see the relevant document IDs */
  'document-group.delete.other-reference-count.title_few': undefined, // '{{count}} other references not shown'
  /** Shown if there are references to other documents but the user does not have the permission to see the relevant document IDs */
  'document-group.delete.other-reference-count.title_many': undefined, // '{{count}} other references not shown'
  /** Shown if there are references to other documents but the user does not have the permission to see the relevant document IDs */
  'document-group.delete.other-reference-count.title_one': '1 інше посилання не відображається',
  /** Shown if there are references to other documents but the user does not have the permission to see the relevant document IDs */
  'document-group.delete.other-reference-count.title_other': undefined, // '{{count}} other references not shown'
  /** Text in the tooltip of this component if hovering over the info icon */
  'document-group.delete.other-reference-count.tooltip':
    "Ми не можемо відобразити метадані для цих посилань через відсутній токен доступу до пов'язаних datasets.",
  /** Appears when unable to render a document preview in the referring document list */
  'document-group.delete.preview-item.preview-unavailable.subtitle': 'ID: {{documentId}}',
  /** Appears when unable to render a document preview in the referring document list */
  'document-group.delete.preview-item.preview-unavailable.title': 'Попередній перегляд недоступний',
  /** Tells the user the count of how many other referring documents there are before listing them. (plural) */
  'document-group.delete.referring-document-count.text_few': undefined, // '{{count}} documents refer to “<DocumentTitle/>”'
  /** Tells the user the count of how many other referring documents there are before listing them. (plural) */
  'document-group.delete.referring-document-count.text_many': undefined, // '{{count}} documents refer to “<DocumentTitle/>”'
  /** Tells the user the count of how many other referring documents there are before listing them. (singular) */
  'document-group.delete.referring-document-count.text_one':
    '1 документ посилається на «<DocumentTitle/>»',
  /** Tells the user the count of how many other referring documents there are before listing them. (plural) */
  'document-group.delete.referring-document-count.text_other': undefined, // '{{count}} documents refer to “<DocumentTitle/>”'
  /** Describes the list of documents that refer to the one trying to be deleted (delete) */
  'document-group.delete.referring-documents-descriptor.text':
    'Можливо, вам не вдасться видалити «<DocumentTitle/>», оскільки на нього посилаються такі документи:',
  /** Header of the delete dialog. `count` controls pluralization; `subject` is a translated noun (see `document-group.subject.*`) (plural) */
  'document-group.delete.title_few': undefined, // 'Delete {{count}} {{subject}}'
  /** Header of the delete dialog. `count` controls pluralization; `subject` is a translated noun (see `document-group.subject.*`) (plural) */
  'document-group.delete.title_many': undefined, // 'Delete {{count}} {{subject}}'
  /** Header of the delete dialog. `count` controls pluralization; `subject` is a translated noun (see `document-group.subject.*`) (singular) */
  'document-group.delete.title_one': 'Видалити {{count}} {{subject}}',
  /** Header of the delete dialog. `count` controls pluralization; `subject` is a translated noun (see `document-group.subject.*`) (plural) */
  'document-group.delete.title_other': undefined, // 'Delete {{count}} {{subject}}'
  /** The label for the action that clears every selected variant in the document group inventory */
  'document-group.deselect-all': 'Скасувати вибір усіх',
  /** An audience row in the versions flyout, detail: when the audience was last edited, for one that was never published ("edited 2 hr ago") */
  'document-group.flyout.audience.detail.edited': 'відредаговано {{date}}',
  /** An audience row in the versions flyout, detail: the unscheduled release the audience is waiting in, for one that was never published */
  'document-group.flyout.audience.detail.in-release': 'у {{releaseTitle}}',
  /** An audience row in the versions flyout, detail: how many other releases the audience is in (plural) */
  'document-group.flyout.audience.detail.more-releases_few': undefined, // '+{{count}} releases'
  /** An audience row in the versions flyout, detail: how many other releases the audience is in (plural) */
  'document-group.flyout.audience.detail.more-releases_many': undefined, // '+{{count}} releases'
  /** An audience row in the versions flyout, detail: how many other releases the audience is in (singular) */
  'document-group.flyout.audience.detail.more-releases_one': '+{{count}} реліз',
  /** An audience row in the versions flyout, detail: how many other releases the audience is in (plural) */
  'document-group.flyout.audience.detail.more-releases_other': undefined, // '+{{count}} releases'
  /** An audience row in the versions flyout, detail: the release the audience is waiting in has no publish time */
  'document-group.flyout.audience.detail.no-date-set': 'дату не вказано',
  /** An audience row in the versions flyout, detail: the audience also has a draft, which does not go out with the scheduled release */
  'document-group.flyout.audience.detail.unpublished-edits': 'неопубліковані зміни',
  /** An audience row in the versions flyout, lead: the audience was never published and goes live for the first time when a scheduled release publishes. `date` is the release's publish time */
  'document-group.flyout.audience.lead.first-publish-scheduled':
    'Першу публікацію заплановано на {{date}}',
  /** An audience row in the versions flyout, lead: nothing is live for this audience yet */
  'document-group.flyout.audience.lead.not-published-yet': 'Ще не опубліковано',
  /** An audience row in the versions flyout, lead: published, nothing pending. `date` is a relative time ("3 wk ago") */
  'document-group.flyout.audience.lead.published': 'Опубліковано {{date}}',
  /** An audience row in the versions flyout, lead: a draft that is not published yet */
  'document-group.flyout.audience.lead.unpublished-edits': 'Неопубліковані зміни',
  /** An audience row in the versions flyout, lead: what is published changes when a scheduled release publishes. `date` is the release's publish time */
  'document-group.flyout.audience.lead.update-scheduled': 'Оновлення заплановано на {{date}}',
  /** An audience row in the versions flyout, lead: a published audience has an update in a release with no publish time */
  'document-group.flyout.audience.lead.update-waiting': 'Оновлення очікує в {{releaseTitle}}',
  /** An audience row in the versions flyout, lead: a scheduled release with this audience in it has gone out. `date` is a relative time ("2 hr ago") */
  'document-group.flyout.audience.lead.updated': 'Оновлено {{date}}',
  /** Tooltip and accessible name of the avatars on a row of the versions flyout: one person is editing that audience */
  'document-group.flyout.avatars.one': '{{displayName}} редагує',
  /** Tooltip and accessible name of the avatars on a row of the versions flyout: more than one person is editing that audience. `count` is the number of other people (plural) */
  'document-group.flyout.avatars.other_few': undefined, // '{{displayName}} and {{count}} others are editing'
  /** Tooltip and accessible name of the avatars on a row of the versions flyout: more than one person is editing that audience. `count` is the number of other people (plural) */
  'document-group.flyout.avatars.other_many': undefined, // '{{displayName}} and {{count}} others are editing'
  /** Tooltip and accessible name of the avatars on a row of the versions flyout: more than one person is editing that audience. `count` is the number of other people (singular) */
  'document-group.flyout.avatars.other_one': '{{displayName}} та ще {{count}} особа редагують',
  /** Tooltip and accessible name of the avatars on a row of the versions flyout: more than one person is editing that audience. `count` is the number of other people (plural) */
  'document-group.flyout.avatars.other_other': undefined, // '{{displayName}} and {{count}} others are editing'
  /** The count at the end of the versions flyout's last row, when the flyout lists only its first audiences: how many it does not show */
  'document-group.flyout.footer.hidden-count': undefined, // '+{{count}}'
  /** The accessible name of that count (plural) */
  'document-group.flyout.footer.hidden-count.aria-label_few': undefined, // '{{count}} more'
  /** The accessible name of that count (plural) */
  'document-group.flyout.footer.hidden-count.aria-label_many': undefined, // '{{count}} more'
  /** The accessible name of that count (singular) */
  'document-group.flyout.footer.hidden-count.aria-label_one': 'ще {{count}}',
  /** The accessible name of that count (plural) */
  'document-group.flyout.footer.hidden-count.aria-label_other': undefined, // '{{count}} more'
  /** The last row of the versions flyout on a document list row, when the inventory has more than the flyout shows: opens the document group inventory */
  'document-group.flyout.manage-all-versions': 'Керувати всіма версіями',
  /** Accessible name of the versions flyout on a document list row */
  'document-group.flyout.title': 'Версії',
  /** Accessible summary of a search result's or reference preview's status marks, while the document group inventory is enabled (several versions) */
  'document-group.marks.label_few': undefined, // '{{count}} versions'
  /** Accessible summary of a search result's or reference preview's status marks, while the document group inventory is enabled (several versions) */
  'document-group.marks.label_many': undefined, // '{{count}} versions'
  /** Accessible summary of a search result's or reference preview's status marks, while the document group inventory is enabled (one version) */
  'document-group.marks.label_one': '{{count}} версія',
  /** Accessible summary of a search result's or reference preview's status marks, while the document group inventory is enabled (several versions) */
  'document-group.marks.label_other': undefined, // '{{count}} versions'
  /** The action in the header of a scheduled release's set in the inventory: opens a dialog that unschedules the release */
  'document-group.release.unschedule.action': 'Скасувати планування',
  /** The confirm button of that dialog */
  'document-group.release.unschedule.confirm': 'Скасувати планування релізу',
  /** The text of that dialog: unscheduling acts on every document in the release */
  'document-group.release.unschedule.description':
    'Планування буде скасовано для кожного документа в цьому релізі, а не лише для цього. Ви можете знову запланувати реліз у розділі «Релізи».',
  /** The toast when unscheduling a release from the inventory fails. `title` is the release's title */
  'document-group.release.unschedule.error': 'Не вдалося скасувати планування {{title}}',
  /** The title of the dialog that unschedules a release from the inventory. `title` is the release's title */
  'document-group.release.unschedule.title': 'Скасувати планування {{title}}?',
  /** The tooltip of that action */
  'document-group.release.unschedule.tooltip':
    'Скасуйте планування релізу, щоб можна було змінювати його версії',
  /** The action in the header of a scheduled draft's set in the inventory: opens a dialog that pauses its schedule, as Studio calls unscheduling a scheduled draft */
  'document-group.scheduled-draft.pause.action': 'Призупинити',
  /** The confirm button of that dialog */
  'document-group.scheduled-draft.pause.confirm': 'Призупинити розклад',
  /** The text of that dialog: only this document is affected, and the publish date is kept */
  'document-group.scheduled-draft.pause.description':
    'Планування цього документа буде скасовано. Дату публікації збережено, тож ви можете знову запланувати його в розділі «Заплановані чернетки».',
  /** The toast when pausing a scheduled draft from the inventory fails */
  'document-group.scheduled-draft.pause.error': 'Не вдалося призупинити заплановану публікацію',
  /** The title of the dialog that pauses a scheduled draft from the inventory */
  'document-group.scheduled-draft.pause.title': 'Призупинити заплановану публікацію?',
  /** The tooltip of that action */
  'document-group.scheduled-draft.pause.tooltip':
    'Призупиніть розклад, щоб можна було змінювати цей документ',
  /** The action in the header of a paused scheduled draft's set in the inventory: opens the schedule dialog to schedule it again */
  'document-group.scheduled-draft.schedule.action': 'Запланувати',
  /** The toast when scheduling a paused scheduled draft from the inventory fails */
  'document-group.scheduled-draft.schedule.error': 'Не вдалося запланувати публікацію',
  /** The tooltip of that action */
  'document-group.scheduled-draft.schedule.tooltip':
    'Запланувати повторну публікацію цього документа',
  /** The tooltip of that action while the version has validation errors, which keep it from being scheduled */
  'document-group.scheduled-draft.schedule.validation-errors':
    'Виправте помилки валідації в цій версії, перш ніж планувати її',
  /** The number of variants currently selected in the document group inventory */
  /** Accessible name of a group checkbox in the document group inventory, which selects every version in the group */
  'document-group.select-group': 'Вибрати все в {{name}}',
  /** Accessible name of a version's checkbox in the document group inventory */
  'document-group.select-version': 'Вибрати {{name}}',
  /** Why a version in a scheduled draft (a release of one document) cannot be selected for deletion in the document group inventory */
  'document-group.select.blocked.scheduled-draft':
    'Заплановано до публікації · призупиніть розклад, щоб змінити цю версію',
  /** The tooltip on the lock of a set header whose scheduled draft is scheduled, so none of its versions can be selected */
  'document-group.select.blocked.scheduled-draft-group':
    'Заплановано до публікації · призупиніть розклад, щоб змінити ці версії',
  /** Why a version in a scheduled release cannot be selected for deletion in the document group inventory */
  'document-group.select.blocked.scheduled-release':
    'Заплановано · скасуйте планування релізу, щоб змінити цю версію',
  /** The tooltip on the lock of a set header whose release is scheduled, so none of its versions can be selected */
  'document-group.select.blocked.scheduled-release-group':
    'Заплановано · скасуйте планування релізу, щоб змінити ці версії',
  /**
   * The second line of a set header in the document group inventory when none of its versions can be selected because its release is scheduled. Short, so it fits the narrow panel; the checkbox's tooltip has the full reason
   * @deprecated no longer in use
   */
  'document-group.select.blocked.scheduled-release-note': 'Заплановано, тому змінити не можна',
  /** The number of variants currently selected in the document group inventory */
  'document-group.selected-count': undefined, // '{{count}} selected'
  /** Last line of the document versions popover, counting the versions it does not list (plural) */
  'document-group.status.more_few': undefined, // 'and {{count}} more versions'
  /** Last line of the document versions popover, counting the versions it does not list (plural) */
  'document-group.status.more_many': undefined, // 'and {{count}} more versions'
  /** Last line of the document versions popover, counting the versions it does not list (singular) */
  'document-group.status.more_one': 'і ще {{count}} версія',
  /** Last line of the document versions popover, counting the versions it does not list (plural) */
  'document-group.status.more_other': undefined, // 'and {{count}} more versions'
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (plural) */
  'document-group.subject.variant_few': undefined, // 'variants'
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (plural) */
  'document-group.subject.variant_many': undefined, // 'variants'
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (singular) */
  'document-group.subject.variant_one': 'варіант',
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
  'document-group.version.not-published-yet': '{{status}} · ще не опубліковано',
  /**
   * The second line of the inventory's ghost row: in Drafts, the open audience has no draft yet, and
   * the first edit in the form creates it
   */
  'document-group.version.pending-draft': 'Ще не створено',
  /** The tooltip on the inventory's ghost row, which says how its draft gets created */
  'document-group.version.pending-draft.tooltip': 'Відредагуйте форму, щоб створити цю чернетку',
  /** Accessible name of the avatars on a version row in the document group inventory, naming the people who have that version open (plural) */
  'document-group.version.presence_few': undefined, // '{{names}} have this version open'
  /** Accessible name of the avatars on a version row in the document group inventory, naming the people who have that version open (plural) */
  'document-group.version.presence_many': undefined, // '{{names}} have this version open'
  /** Accessible name of the avatars on a version row in the document group inventory, naming the people who have that version open (singular) */
  'document-group.version.presence_one': 'Ця версія відкрита в: {{names}}',
  /** Accessible name of the avatars on a version row in the document group inventory, naming the people who have that version open (plural) */
  'document-group.version.presence_other': undefined, // '{{names}} have this version open'
  /** The label text that indicates a version in the document group is served for the selected perspective and variant */
  'document-group.version.served': 'Віддається',
  /** The label text that indicates a base version in the document group is served because the selected variant has no version */
  'document-group.version.served-instead': 'Віддається замість',
  /** The tooltip for the badges that indicate which version in the document group is served for the selected perspective and variant */
  'document-group.version.served.tooltip':
    'Відвідувач, що відповідає вибраному perspective, побачить цю версію.',

  /** Label to show in the document footer indicating the creation date of the document */
  'document-status.created': 'Створено {{date}}',
  /** Label to show in the document status indicating the date of the status */
  'document-status.date': '{{date}}',
  /** Label to show in the document footer indicating the last edited date of the document */
  'document-status.edited': 'Відредаговано {{date}}',
  /** Label to show in the document footer status line when a document was last published */
  'document-status.last-published': 'Остання публікація',
  /** Label to show in the document footer indicating the document is not published*/
  'document-status.not-published': 'Не опубліковано',
  /** Label to show in the document footer indicating the published date of the document */
  'document-status.published': 'Опубліковано {{date}}',
  /** Label to show in document versions status for a published (non-live-edit) document */
  'document-status.published-at': 'Опубліковано {{date}}',
  /** Label to show in the document footer indicating the revision from date of the document */
  'document-status.revision-from': 'Ревізія з <em>{{date}}</em>',
  /** Label to show in the document footer indicating that the revision was not found */
  'document-status.revision-not-found': 'Ревізію не знайдено',
  /** Accessible label of the outline diamond on a document list row: the document has no version for the selected variant, so its status marks describe the Default version. `variant` is the variant's title */
  'document-status.variant-mark.no-version': 'Немає версії {{variant}}, показано Default',
  /** Accessible label of the filled diamond on a document list row: the status marks describe the document's version for the selected variant. `variant` is the variant's title */
  'document-status.variant-mark.version': 'Версія {{variant}}',

  /** Toast description shown when saving changes is taking longer than expected */
  'document-store.slow-commit.description': 'Ваші зміни ще зберігаються.',
  /** Toast title shown when saving changes is taking longer than expected */
  'document-store.slow-commit.title': 'Збереження займає більше часу, ніж очікувалося',

  /**
   * Toast description shown when a document's initial value could not be
   * resolved. Includes the underlying error message.
   */
  'document.initial-value.error.description':
    'Документ відкрито з порожнім значенням. {{errorMessage}}',
  /** Toast title shown when a document's initial value could not be resolved */
  'document.initial-value.error.title': 'Не вдалося визначити початкове значення',
  /** Label to indicate that a document type was not found */
  'document.type.not-found': 'Тип документу "{{type}}" не знайдено',

  /** Error message shown when an action cannot be performed */
  'errors.unable-to-perform-action': 'Неможливо виконати цю дію',

  /** The value of the <code>_key</code> property must be a unique string. */
  'form.error.duplicate-keys-alert.details.additional-description':
    'Значення властивості <code>_key</code> має бути унікальним рядком.',
  /** This usually happens when items are created using an API client, and the <code>_key</code> property of each elements has been generated non-uniquely. */
  'form.error.duplicate-keys-alert.details.description':
    'Це зазвичай трапляється, коли елементи створюються за допомогою API клієнта, і властивість <code>_key</code> кожного елемента була згенерована неунікально.',
  /** Developer info */
  'form.error.duplicate-keys-alert.details.title': 'Інформація для розробників',
  /** Generate unique keys */
  'form.error.duplicate-keys-alert.generate-button.text': 'Генерувати унікальні ключі',
  /** Several items in this list share the same identifier (key). Every item must have an unique identifier. */
  'form.error.duplicate-keys-alert.summary':
    'Декілька елементів у цьому списку мають однаковий ідентифікатор (ключ). Кожен елемент має мати унікальний ідентифікатор.',
  /** Non-unique keys */
  'form.error.duplicate-keys-alert.title': 'Неунікальні ключі',
  /** Error text shown when a field with a given name cannot be found in the schema or is conditionally hidden but explicitly told to render  */
  'form.error.field-not-found':
    'Поле "{{fieldName}}" не знайдено серед членів – перевірте, чи воно визначене в схемі та чи не було умовно приховане.',
  /** Add missing keys */
  'form.error.missing-keys-alert.add-button.text': 'Додати відсутні ключі',
  /** The value of the <code>_key</code> property must be a unique string. */
  'form.error.missing-keys-alert.details.additional-description':
    'Значення властивості <code>_key</code> має бути унікальним рядком.',
  /** This usually happens when items are created using an API client, and the <code>_key</code> property has not been included. */
  'form.error.missing-keys-alert.details.description':
    'Це зазвичай трапляється, коли елементи створюються за допомогою API клієнта, і властивість <code>_key</code> не була включена.',
  /** Developer info */
  'form.error.missing-keys-alert.details.title': 'Інформація для розробників',
  /** Some items in the list are missing their keys. This must be fixed in order to edit the list. */
  'form.error.missing-keys-alert.summary':
    'Деякі елементи у списку не мають ключів. Це потрібно виправити для редагування списку.',
  /** Missing keys */
  'form.error.missing-keys-alert.title': 'Відсутні ключі',
  /** This usually happens when items are created using an API client, or when a custom input component has added invalid data to the list. */
  'form.error.mixed-array-alert.details.description':
    'Це зазвичай трапляється, коли елементи створюються за допомогою API клієнта, або коли користувацький компонент вводу додав недійсні дані до списку.',
  /** Developer info */
  'form.error.mixed-array-alert.details.title': 'Інформація для розробників',
  /**  Remove non-object values */
  'form.error.mixed-array-alert.remove-button.text': "Видалити необ'єктні значення",
  /** Some items in this list are not objects. This must be fixed in order to edit the list. */
  'form.error.mixed-array-alert.summary':
    "Деякі елементи у цьому списку не є об'єктами. Це потрібно виправити для редагування списку.",
  /** Invalid list values */
  'form.error.mixed-array-alert.title': 'Недійсні значення списку',
  /** Error text shown when form is unable to find an array item at a given indexed path */
  'form.error.no-array-item-at-index':
    'Елемент масиву за індексом <code>{{index}}</code> не знайдено за шляхом <code>{{path}}</code>',
  /** Error text shown when form is unable to find an array item at a given keyed path */
  'form.error.no-array-item-at-key':
    'Елемент масиву з `_key` <code>"{{key}}"</code> не знайдено за шляхом <code>{{path}}</code>',
  /** The title above the error call stack output related to the crash */
  'form.error.unhandled-runtime-error.call-stack.title': 'Стек викликів:',
  /** The title above the error component stack provided by React's underlying ErrorBoundary component */
  'form.error.unhandled-runtime-error.component-stack.title': 'Стек компонентів:',
  /** The error message for the unhandled error that crashed the Input component during render */
  'form.error.unhandled-runtime-error.error-message': 'Помилка: {{message}}',
  /** The title for the error card rendered inside a field in place of a crashing input */
  'form.error.unhandled-runtime-error.title': 'Некерована помилка виконання',
  /** Tooltip / accessible label for the field actions overflow menu button */
  'form.field.actions-menu.title': 'Дії з полем',
  /** Form field deprecated label */
  'form.field.deprecated-label': 'застарілий',
  /** Fallback title shown above field if it has no defined title */
  'form.field.untitled-field-label': 'Без назви',
  /** Accessibility label for the icon that indicates the field has a validation error */
  'form.validation.has-error-aria-label': 'Має помилку',
  /** Accessibility label for the icon that indicates the field has validation information */
  'form.validation.has-info-aria-label': 'Має інформацію',
  /** Accessibility label for the icon that indicates the field has a validation warning */
  'form.validation.has-warning-aria-label': 'Має попередження',
  'form.validation.summary.errors-count_few': undefined, // '{{count}} errors'
  'form.validation.summary.errors-count_many': undefined, // '{{count}} errors'
  /** Text shown when summarizing validation information, when the field has one or more errors */
  'form.validation.summary.errors-count_one': '{{count}} помилка',
  'form.validation.summary.errors-count_other': undefined, // '{{count}} errors'
  'form.validation.summary.warnings-count_few': undefined, // '{{count}} warnings'
  'form.validation.summary.warnings-count_many': undefined, // '{{count}} warnings'
  /** Text shown when summarizing validation information, when the field has one or more warnings */
  'form.validation.summary.warnings-count_one': '{{count}} попередження',
  'form.validation.summary.warnings-count_other': undefined, // '{{count}} warnings'

  'free-trial.tooltip.days-count_few': undefined, // '{{count}} days left in trial'
  'free-trial.tooltip.days-count_many': undefined, // '{{count}} days left in trial'
  /** Tooltip for free trial navbar button indicating remaining days */
  'free-trial.tooltip.days-count_one': '{{count}} день залишився в пробному періоді',
  'free-trial.tooltip.days-count_other': undefined, // '{{count}} days left in trial'
  /** Tooltip for free trial navbar button, once trial has ended */
  'free-trial.tooltip.trial-finished': 'Оновіть ваш проект',

  /**
   * Label for "contact sales" call to action
   * These are titles for fallback links in the event the help & resources endpoint isn't able to be fetched
   */
  'help-resources.action.contact-sales': "Зв'язатися з відділом продажу",
  /**
   * Label for "help and support" call to action
   * These are titles for fallback links in the event the help & resources endpoint isn't able to be fetched
   */
  'help-resources.action.help-and-support': 'Допомога та підтримка',
  /**
   * Label for "join our community" call to action
   * These are titles for fallback links in the event the help & resources endpoint isn't able to be fetched
   */
  'help-resources.action.join-our-community': 'Приєднатися до нашої спільноти',
  /** Information for what the latest sanity version is */
  'help-resources.latest-sanity-version': 'Остання версія {{latestVersion}}',
  /** Text for link to register a studio */
  'help-resources.register-studio': 'Зареєструвати студію',
  /** Explains the command in the dialog that "Register studio" opens */
  'help-resources.register-studio-dialog.description':
    'Виконайте цю команду в папці проєкту studio. Вона реєструє studio у вашому проєкті, додає його до Dashboard і розгортає його схему.',
  /** Link to the docs from the dialog that "Register studio" opens */
  'help-resources.register-studio-dialog.learn-more': 'Дізнайтеся більше про реєстрацію studio',
  /** Title of the dialog that "Register studio" opens */
  'help-resources.register-studio-dialog.title': 'Зареєструвати це studio',
  /** Name of the sanity studio */
  'help-resources.studio': 'Sanity Studio',
  /** Menu item for registered studios (i.e. copies app id) */
  'help-resources.studio-app-id': 'ID додатку',
  /** Menu item for reloading Studio to update */
  'help-resources.studio-auto-update-now': 'Перезавантажте, щоб оновити до v{{newVersion}}',
  /** Information for what studio version the current studio is running */
  'help-resources.studio-version': 'Версія Sanity Studio {{studioVersion}}',
  /** Subtitle for the studio version menu item when the running or pinned version is deprecated */
  'help-resources.studio-version-deprecated': 'v{{version}} застаріла',
  /** Title for help and resources menus */
  'help-resources.title': 'Допомога та ресурси',
  /** Label for studio's which are up to date */
  'help-resources.up-to-date': 'Актуальна версія',
  /** Version text */
  'help-resources.version': 'v{{version}}',

  /** Accessibility label for the close button of the incoming references inspector */
  'incoming-references.close-button-aria-label': 'Закрити вхідні посилання',
  /**Incoming references inspector title */
  'incoming-references.title': 'Вхідні посилання',

  /** Text for button to cancel an ongoing upload */
  'input.files.common.cancel-upload': 'Скасувати',
  /** Text for menuitem upload button default asset source */
  'input.files.common.upload-placeholder.file-input-button.default-source.badge':
    'За замовчуванням',
  /** Text for file input button in upload placeholder */
  'input.files.common.upload-placeholder.file-input-button.text': 'Завантажити',
  /** Uploading <FileName/> */
  'input.files.common.upload-progress': 'Завантаження <FileName/>',
  /** The referenced document cannot be opened, because the URL failed to be resolved */
  'input.reference.document-cannot-be-opened.failed-to-resolve-url':
    'Цей документ не можна відкрити (не вдалося вирішити URL до Studio)',

  /** Label for adding item after a specific array item */
  'inputs.array.action.add-after': 'Додати елемент після',
  /** Label for adding item before a specific array item */
  'inputs.array.action.add-before': 'Додати елемент перед',
  /** Label for adding array item action when the schema allows for only one schema type */
  'inputs.array.action.add-item': 'Додати елемент',
  /**
   * Label for adding one array item action when the schema allows for multiple schema types,
   * eg. will prompt the user to select a type once triggered
   */
  'inputs.array.action.add-item-select-type': 'Додати елемент...',
  /** Label for copying an array item  */
  'inputs.array.action.copy': 'Копіювати',
  /** Array drag handle button tooltip */
  'inputs.array.action.drag.tooltip': 'Перетягнути для зміни порядку',
  /** Label for duplicating an array item  */
  'inputs.array.action.duplicate': 'Дублювати',
  /** Label for editing the item of a specific type, eg "Edit Person" */
  'inputs.array.action.edit': 'Редагувати {{itemTypeTitle}}',
  /** Tooltip text explaining why adding items is disabled when array max is reached */
  'inputs.array.action.max-reached': 'Досягнуто максимальної кількості елементів',
  /** Label for removing an array item action  */
  'inputs.array.action.remove': 'Видалити',
  /** Label for removing action when an array item has an error  */
  'inputs.array.action.remove-invalid-item': 'Видалити',
  /** Label for expanding a collapsed array to show every item */
  'inputs.array.action.show-all-items_few': undefined, // 'Show all {{count}} items'
  /** Label for expanding a collapsed array to show every item */
  'inputs.array.action.show-all-items_many': undefined, // 'Show all {{count}} items'
  /** Label for expanding a collapsed array to show every item */
  'inputs.array.action.show-all-items_one': 'Показати 1 елемент',
  /** Label for expanding a collapsed array to show every item */
  'inputs.array.action.show-all-items_other': undefined, // 'Show all {{count}} items'
  /** Label for collapsing an expanded array back to a limited number of items */
  'inputs.array.action.show-fewer-items': 'Показати менше елементів',
  /** Label for viewing the item of a specific type, eg "View Person" */
  'inputs.array.action.view': 'Переглянути {{itemTypeTitle}}',
  /** Error description for the array item tooltip that explains that the current item can still be moved or deleted but not edited since the schema definition is not found */
  'inputs.array.error.can-delete-but-no-edit-description':
    'Ви все ще можете перемістити або видалити цей елемент, але його не можна редагувати, оскільки визначення схеми для його типу ніде не знайдено.',
  /** Error description for toast when array could not resolve the initial value */
  'inputs.array.error.cannot-resolve-initial-value-description':
    'Не вдалося визначити початкове значення для типу: {{schemaTypeTitle}}: {{errorMessage}}.',
  /** Error label for toast when array could not resolve the initial value */
  'inputs.array.error.cannot-resolve-initial-value-title':
    'Не вдається вирішити початкове значення для типу: {{schemaTypeTitle}}: {{errorMessage}}.',
  /** Error label for toast when trying to upload multiple array items of a type that cannot be converted to array */
  'inputs.array.error.cannot-upload-unable-to-convert_few': undefined, // 'The following items can\'t be uploaded because there\'s no known conversion from content types to array item:'
  /** Error label for toast when trying to upload multiple array items of a type that cannot be converted to array */
  'inputs.array.error.cannot-upload-unable-to-convert_many': undefined, // 'The following items can\'t be uploaded because there\'s no known conversion from content types to array item:'
  /** Error label for toast when trying to upload one array item of a type that cannot be converted to array */
  'inputs.array.error.cannot-upload-unable-to-convert_one':
    'Наступний елемент не можна завантажити, оскільки немає відомого перетворення з типу вмісту в елемент масиву:',
  /** Error label for toast when trying to upload multiple array items of a type that cannot be converted to array */
  'inputs.array.error.cannot-upload-unable-to-convert_other': undefined, // 'The following items can\'t be uploaded because there\'s no known conversion from content types to array item:'
  /** Error description for the array item tooltip that explains that the current type item is not valid for the list  */
  'inputs.array.error.current-schema-not-declare-description':
    'Поточна схема не оголошує елементи типу <code>{{typeName}}</code> як дійсні для цього списку. Це може означати, що тип було вилучено як дійсний тип елемента, або хтось інший додав його до своєї локальної схеми, яка ще не розгорнута.',
  /** Error description to show how the item is being represented in the json format */
  'inputs.array.error.json-representation-description': 'JSON-представлення цього елемента:',
  /** Error description for the array item tooltip that explains what the error means with more context */
  'inputs.array.error.type-is-incompatible-prompt':
    'Елемент типу <code>{{typeName}}</code> не дійсний для цього списку',
  /** Error title for when an item type within an array input is incompatible, used in the tooltip */
  'inputs.array.error.type-is-incompatible-title': 'Чому це відбувається?',
  /** Error label for unexpected errors in the Array Input */
  'inputs.array.error.unexpected-error': 'Несподівана помилка: {{error}}',
  /** Label for the array insert menu all items filter  */
  'inputs.array.insert-menu.filter.all-items': 'Всі',
  /** Label for when the array insert menu search shows no items */
  'inputs.array.insert-menu.search.no-results': 'Елементів не знайдено',
  /** Placeholder for the array insert menu search field */
  'inputs.array.insert-menu.search.placeholder': 'Пошук',
  /** Tooltip for the array insert menu grid view toggle */
  'inputs.array.insert-menu.toggle-grid-view.tooltip': 'Перемкнути на сітковий перегляд',
  /** Tooltip for the array insert menu list view toggle */
  'inputs.array.insert-menu.toggle-list-view.tooltip': 'Перемкнути на перегляд списком',
  /** Label for when the array input doesn't have any items */
  'inputs.array.no-items-label': 'Немає елементів',
  /** Label for read only array fields */
  'inputs.array.read-only-label': 'Це поле тільки для читання',
  /** Label for when the array input is resolving the initial value for the item */
  'inputs.array.resolving-initial-value': 'Визначення початкового значення…',
  /** Tooltip content when boolean input is disabled */
  'inputs.boolean.disabled': 'Вимкнено',
  /** Warning label when selected datetime is in the past */
  'inputs.dateTime.past-date-warning': 'Виберіть дату у майбутньому.',
  /** Placeholder value for datetime input */
  'inputs.datetime.placeholder': 'наприклад, {{example}}',
  /** Acessibility label for button to open file options menu */
  'inputs.file.actions-menu.file-options.aria-label': 'Відкрити меню опцій файлу',
  /** Unknown member kind: `{{kind}}` */
  'inputs.file.error.unknown-member-kind': 'Невідомий тип елемента: {{kind}}',
  /** The value of this field is not a valid file. Resetting this field will let you choose a new file. */
  'inputs.file.invalid-file-warning.description':
    'Значення цього поля не є дійсним файлом. Скидання цього поля дозволить вам вибрати новий файл.',
  /** Reset value */
  'inputs.file.invalid-file-warning.reset-button.text': 'Скинути значення',
  /** Invalid file value */
  'inputs.file.invalid-file-warning.title': 'Недійсне значення файлу',
  /** The upload could not be completed at this time. */
  'inputs.file.upload-failed.description': 'Завантаження не може бути завершене на даний момент.',
  /** Upload failed */
  'inputs.file.upload-failed.title': 'Завантаження не вдалося',
  /** Private access policy badge label */
  'inputs.files.common.access-policy.private.label': 'Приватний актив',
  /** Private access policy badge tooltip */
  'inputs.files.common.access-policy.private.tooltip': 'Доступ до CDN обмежений підписаними URL',
  /** Clear field */
  'inputs.files.common.actions-menu.clear-field.label': 'Очистити поле',
  /** Copy URL */
  'inputs.files.common.actions-menu.copy-url.label': 'Копіювати URL',
  /** Download */
  'inputs.files.common.actions-menu.download.label': 'Завантажити',
  /** The URL is copied to the clipboard */
  'inputs.files.common.actions-menu.notification.url-copied': 'URL скопійовано до буфера обміну',
  /** Open in source */
  'inputs.files.common.actions-menu.open-in-source.label': 'Відкрити в {{sourceName}}',
  /** Replace */
  'inputs.files.common.actions-menu.replace.label': 'Замінити',
  /** Upload */
  'inputs.files.common.actions-menu.upload.label': 'Завантажити',
  /** Drop to upload */
  'inputs.files.common.drop-message.drop-to-upload': 'Перетягніть, щоб завантажити',
  /** Drop to upload `{{count}}` files */
  'inputs.files.common.drop-message.drop-to-upload-multi_few': undefined, // 'Drop to upload {{count}} files'
  /** Drop to upload `{{count}}` files */
  'inputs.files.common.drop-message.drop-to-upload-multi_many': undefined, // 'Drop to upload {{count}} files'
  /** Drop to upload `{{count}}` file */
  'inputs.files.common.drop-message.drop-to-upload-multi_one':
    'Перетягніть, щоб завантажити {{count}} файл',
  /** Drop to upload `{{count}}` files */
  'inputs.files.common.drop-message.drop-to-upload-multi_other': undefined, // 'Drop to upload {{count}} files'
  /** Can't upload any of these files here */
  'inputs.files.common.drop-message.drop-to-upload.no-accepted-file-message_few': undefined, // 'Can\'t upload any of these files here'
  /** Can't upload any of these files here */
  'inputs.files.common.drop-message.drop-to-upload.no-accepted-file-message_many': undefined, // 'Can\'t upload any of these files here'
  /** Can't upload this file here */
  'inputs.files.common.drop-message.drop-to-upload.no-accepted-file-message_one':
    'Не можна завантажити цей файл тут',
  /** Can't upload any of these files here */
  'inputs.files.common.drop-message.drop-to-upload.no-accepted-file-message_other': undefined, // 'Can\'t upload any of these files here'
  /** `{{count}}` files can't be uploaded here */
  'inputs.files.common.drop-message.drop-to-upload.rejected-file-message_few': undefined, // '{{count}} files can\'t be uploaded here'
  /** `{{count}}` files can't be uploaded here */
  'inputs.files.common.drop-message.drop-to-upload.rejected-file-message_many': undefined, // '{{count}} files can\'t be uploaded here'
  /** `{{count}}` file can't be uploaded here */
  'inputs.files.common.drop-message.drop-to-upload.rejected-file-message_one':
    '{{count}} файл не можна завантажити тут',
  /** `{{count}}` files can't be uploaded here */
  'inputs.files.common.drop-message.drop-to-upload.rejected-file-message_other': undefined, // '{{count}} files can\'t be uploaded here'
  'inputs.files.common.placeholder.cannot-upload-some-files_few': undefined, // 'Cannot upload {{count}} files'
  'inputs.files.common.placeholder.cannot-upload-some-files_many': undefined, // 'Cannot upload {{count}} files'
  /** Cannot upload `{{count}}` files */
  'inputs.files.common.placeholder.cannot-upload-some-files_one': 'Не можна завантажити файл',
  'inputs.files.common.placeholder.cannot-upload-some-files_other': undefined, // 'Cannot upload {{count}} files'
  /** Drag or paste type here */
  'inputs.files.common.placeholder.drag-or-paste-to-upload_file':
    'Перетягніть або вставте файл сюди',
  /** Drag or paste image here */
  'inputs.files.common.placeholder.drag-or-paste-to-upload_image':
    'Перетягніть або вставте зображення сюди',
  /** Drop to upload file */
  'inputs.files.common.placeholder.drop-to-upload_file': 'Перетягніть, щоб завантажити файл',
  /** Drop to upload image */
  'inputs.files.common.placeholder.drop-to-upload_image': 'Перетягніть, щоб завантажити зображення',
  /** Read only */
  'inputs.files.common.placeholder.read-only': 'Тільки для читання',
  /** Select asset source destination for files to upload */
  'inputs.files.common.placeholder.select-asset-source-upload-destination': 'Завантажити файли до:',
  /** Can't upload files here */
  'inputs.files.common.placeholder.upload-not-supported': 'Не можна завантажити файли тут',
  /** Clear upload */
  'inputs.files.common.stale-upload-warning.clear': 'Очистити завантаження',
  /** An upload has made no progress for at least `{{staleThresholdMinutes}}` minutes and likely got interrupted. You can safely clear the incomplete upload and try uploading again. */
  'inputs.files.common.stale-upload-warning.description':
    'Завантаження не робилося протягом щонайменше {{staleThresholdMinutes}} хвилин і, ймовірно, було перервано. Ви можете безпечно очистити неповне завантаження та спробувати завантажити знову.',
  /** Incomplete upload */
  'inputs.files.common.stale-upload-warning.title': 'Неповне завантаження',
  /** Select file */
  'inputs.files.select-dialog.title': 'Вибрати файл для «{{targetTitle}}»',
  /** Tooltip text for action to crop image */
  'inputs.image.actions-menu.crop-image-tooltip': 'Обрізати зображення',
  /** Accessibility label for button to open image edit dialog */
  'inputs.image.actions-menu.edit-details.aria-label': 'Відкрити діалог редагування зображення',
  /** Accessibility label for button to open image options menu */
  'inputs.image.actions-menu.options.aria-label': 'Відкрити меню параметрів зображення',
  /** Cannot upload this file here */
  'inputs.image.drag-overlay.cannot-upload-here': 'Не можна завантажити цей файл тут',
  /** Drop image to upload */
  'inputs.image.drag-overlay.drop-to-upload-image': 'Перетягніть зображення, щоб завантажити',
  /** This field is read only */
  'inputs.image.drag-overlay.this-field-is-read-only': 'Це поле тільки для читання',
  /** Image could not be loaded due to possible access restrictions */
  'inputs.image.error.possible-access-restriction':
    "Не вдалося завантажити зображення. Це може бути пов'язано з обмеженнями доступу.",
  /** Unknown member kind: `{{kind}}` */
  'inputs.image.error.unknown-member-kind': 'Невідомий тип елемента: {{kind}}',
  /** Edit hotspot and crop */
  'inputs.image.hotspot-dialog.title': 'Редагувати гарячу точку та обрізати',
  /** The value of this field is not a valid image. Resetting this field will let you choose a new image. */
  'inputs.image.invalid-image-warning.description':
    'Значення цього поля не є дійсним зображенням. Скидання цього поля дозволить вам вибрати нове зображення.',
  /** Reset value */
  'inputs.image.invalid-image-warning.reset-button.text': 'Скинути значення',
  /** Invalid image value */
  'inputs.image.invalid-image-warning.title': 'Недійсне значення зображення',
  /** Preview of uploaded image */
  'inputs.image.preview-uploaded-image': 'Попередній перегляд завантаженого зображення',
  /** Select image */
  'inputs.image.select-dialog.title': 'Вибрати зображення для «{{targetTitle}}»',
  /** The upload could not be completed at this time. */
  'inputs.image.upload-error.description': 'Завантаження не може бути завершене на даний момент.',
  /** Upload failed */
  'inputs.image.upload-error.title': 'Завантаження не вдалося',
  /** Adjust the rectangle to crop image. Adjust the circle to specify the area that should always be visible. */
  'inputs.imagetool.description':
    'Відрегулюйте прямокутник для обрізки зображення. Відрегулюйте коло, щоб вказати область, яка завжди повинна бути видимою.',
  /** Error: `{{errorMessage}}` */
  'inputs.imagetool.load-error': 'Помилка: {{errorMessage}}',
  /** Hotspot & Crop */
  'inputs.imagetool.title': 'Hotspot & Crop',
  /** Warnings displayed to developers when using the crop/hotspot tool on vector images, notifying them that crops/hotspot are not respected when serving the image in vector format. For the crop/hotspot to apply, images must be served in a raster format such as JPG or PNG, by appending eg `fm=jpg` to the image url, or calling `format('jpg')` if using `@sanity/image-url` */
  'inputs.imagetool.vector-warning.developer-info':
    "Asset Pipeline не підтримує гарячі точки та обрізання для векторних форматів. Щоб увімкнути гарячі точки та обрізання, виведіть це зображення у будь-якому з підтримуваних растрових форматів. Наприклад: <code>fm=jpg</code> до <ImageUrlDocumentationLink>URL зображення</ImageUrlDocumentationLink> або викличте <code>.format('png')</code> з <ImageUrlPackageDocumentationLink>@sanity/image-url</ImageUrlPackageDocumentationLink>.",
  /** See developer info */
  'inputs.imagetool.vector-warning.expand-developer-info': 'Дивитися інформацію для розробників',
  /** Gotcha: Serving vector images with hotspot and crop from the Sanity Image API */
  'inputs.imagetool.vector-warning.title':
    'Увага: гаряча точка й обрізання можуть не застосовуватися до цього зображення там, де воно відображається.',
  /** Convert to `{{targetType}}` */
  'inputs.invalid-value.convert-button.text': 'Перетворити на {{targetType}}',
  /** The current value (<code>`{{actualType}}`</code>) */
  'inputs.invalid-value.current-type': 'Поточне значення (<code>{{actualType}}</code>)',
  /** The property value is stored as a value type that does not match the expected type. */
  'inputs.invalid-value.description':
    'Значення властивості зберігається як тип значення, який не відповідає очікуваному типу.',
  /** The value of this property must be of type <code>`{{validType}}`</code> according to the schema. */
  'inputs.invalid-value.details.description':
    'Значення цієї властивості має бути типу <code>{{validType}}</code> згідно зі схемою.',
  /** Only the following types are valid here according to schema: */
  'inputs.invalid-value.details.multi-type-description':
    'Тільки наступні типи є дійсними тут згідно зі схемою:',
  /** Mismatching value types typically occur when the schema has recently been changed. */
  'inputs.invalid-value.details.possible-reason':
    'Невідповідність типів значень зазвичай виникає, коли схема нещодавно була змінена.',
  /** Developer info */
  'inputs.invalid-value.details.title': 'Інформація для розробників',
  /** -- Invalid Value Input -- */
  /** Reset value */
  'inputs.invalid-value.reset-button.text': 'Скинути значення',
  /** Invalid property value */
  'inputs.invalid-value.title': 'Недійсне значення властивості',
  /** Title for the "All fields" field group */
  'inputs.object.field-group-tabs.all-fields-title': 'Всі поля',
  /** Aria label for the "Field groups" select control on smaller screens */
  'inputs.object.field-group-tabs.aria-label': 'Групи полів',
  /** Text shown in field group select for a group with error validation */
  'inputs.object.field-group-tabs.validation-error': 'помилка',
  /** Text shown in field group select for a group with info validation */
  'inputs.object.field-group-tabs.validation-info': 'інформація',
  /** Text shown in field group select for a group with warning validation */
  'inputs.object.field-group-tabs.validation-warning': 'попередження',
  /** Read-only field description */
  'inputs.object.unknown-fields.read-only.description':
    'Це поле є <strong>тільки для читання</strong> згідно зі схемою документа і не може бути видалене. Якщо ви хочете мати можливість видалити це в Studio, переконайтеся, що ви видалили поле <code>readOnly</code> з охоплюючого типу в схемі.',
  /** Fallback description shown when the unknown reference preview cannot be loaded */
  'inputs.object.unknown-fields.reference.preview.unavailable':
    'Неможливо завантажити попередній перегляд для посилання "{{documentId}}".',
  /** Remove field */
  'inputs.object.unknown-fields.remove-field-button.text': 'Видалити поле',
  'inputs.object.unknown-fields.warning.description_few': undefined, // 'Encountered {{count}} fields that are not defined in the schema.'
  'inputs.object.unknown-fields.warning.description_many': undefined, // 'Encountered {{count}} fields that are not defined in the schema.'
  /** Encountered `{{count}}` fields that are not defined in the schema. */
  'inputs.object.unknown-fields.warning.description_one':
    'Зустрічено поле, яке не визначено в схемі.',
  'inputs.object.unknown-fields.warning.description_other': undefined, // 'Encountered {{count}} fields that are not defined in the schema.'
  'inputs.object.unknown-fields.warning.details.description_few': undefined, // 'These fields are not defined in the document’s schema, which could mean that the field definitions have been removed or that someone else has added them to their own local project and have not deployed their changes yet.'
  'inputs.object.unknown-fields.warning.details.description_many': undefined, // 'These fields are not defined in the document’s schema, which could mean that the field definitions have been removed or that someone else has added them to their own local project and have not deployed their changes yet.'
  /** Detailed description of unknown field warning */
  'inputs.object.unknown-fields.warning.details.description_one':
    'Це поле не визначено в схемі, що може означати, що визначення поля було видалено або хтось інший додав його до свого локального проекту і ще не розгорнув свої зміни.',
  'inputs.object.unknown-fields.warning.details.description_other': undefined, // 'These fields are not defined in the document’s schema, which could mean that the field definitions have been removed or that someone else has added them to their own local project and have not deployed their changes yet.'
  /** Developer info */
  'inputs.object.unknown-fields.warning.details.title': 'Інформація для розробників',
  'inputs.object.unknown-fields.warning.title_few': undefined, // 'Unknown fields found'
  'inputs.object.unknown-fields.warning.title_many': undefined, // 'Unknown fields found'
  /** Unknown field found */
  'inputs.object.unknown-fields.warning.title_one': 'Знайдено невідоме поле',
  'inputs.object.unknown-fields.warning.title_other': undefined, // 'Unknown fields found'
  /** Collapse the editor to save screen space  */
  'inputs.portable-text.action.collapse-editor': 'Згорнути редактор',
  /** Aria label for action to edit an existing annotation */
  'inputs.portable-text.action.edit-annotation-aria-label': 'Редагувати анотацію',
  /** Expand the editor to give more editing space */
  'inputs.portable-text.action.expand-editor': 'Розгорнути редактор',
  /** Label label for action to insert a block of a given type (`{{typeName}}`) */
  'inputs.portable-text.action.insert-block': 'Вставити {{typeName}}',
  /** Accessibility label for action to insert a block of a given type (`{{typeName}}`) */
  'inputs.portable-text.action.insert-block-aria-label': 'Вставити {{typeName}} (блок)',
  /** Label for action to insert an inline object of a given type (`{{typeName}}`) */
  'inputs.portable-text.action.insert-inline-object': 'Вставити {{typeName}}',
  /** Accessibility label for action to insert an inline object of a given type (`{{typeName}}`) */
  'inputs.portable-text.action.insert-inline-object-aria-label':
    'Вставити {{typeName}} (вбудований)',
  /** Aria label for action to remove an annotation */
  'inputs.portable-text.action.remove-annotation-aria-label': 'Видалити анотацію',
  /** Label for activate on focus with context of click and not focused */
  'inputs.portable-text.activate-on-focus-message_click': 'Клікніть, щоб активувати',
  /** Label for activate on focus with context of click and focused */
  'inputs.portable-text.activate-on-focus-message_click-focused':
    'Клікніть або натисніть пробіл, щоб активувати',
  /** Label for activate on focus with context of tap and not focused */
  'inputs.portable-text.activate-on-focus-message_tap': 'Торкніться, щоб активувати',
  /** Aria label for the annotation object */
  'inputs.portable-text.annotation-aria-label': "Об'єкт анотації",
  /** Title for dialog that allows editing an annotation */
  'inputs.portable-text.annotation-editor.title': 'Редагувати {{schemaType}}',
  /** Title of the default "link" annotation */
  'inputs.portable-text.annotation.link': 'Посилання',
  /** Aria label for the block object */
  'inputs.portable-text.block.aria-label': "Об'єкт блоку",
  /** Label for action to edit a block item, in the case where it is editable */
  'inputs.portable-text.block.edit': 'Редагувати',
  /** Accessibility label for the button that opens the actions menu on blocks */
  'inputs.portable-text.block.open-menu-aria-label': 'Відкрити меню',
  /** Label for action to open a reference, in the case of block-level reference types */
  'inputs.portable-text.block.open-reference': 'Відкрити посилання',
  /** Label for action to remove a block item */
  'inputs.portable-text.block.remove': 'Видалити',
  /** Label for action to view a block item, in the case where it is read-only and thus cannot be edited */
  'inputs.portable-text.block.view': 'Переглянути',
  /** Title of the "code" decorator */
  'inputs.portable-text.decorator.code': 'Код',
  /** Title of the "em" (emphasis) decorator */
  'inputs.portable-text.decorator.emphasis': 'Курсив',
  /** Title of the "strike-through" decorator */
  'inputs.portable-text.decorator.strike-through': 'Закреслення',
  /** Title of the "strong" decorator */
  'inputs.portable-text.decorator.strong': 'Напівжирний',
  /** Title of the "underline" decorator */
  'inputs.portable-text.decorator.underline': 'Підкреслення',
  /** Placeholder text for when the editor is empty */
  'inputs.portable-text.empty-placeholder': 'Порожньо',
  /** Aria label for the block object */
  'inputs.portable-text.inline-block.aria-label': "Вбудований об'єкт",
  /** Label for action to edit an inline object item */
  'inputs.portable-text.inline-object.edit': "Редагувати об'єкт",
  /** Aria label for icon for action to edit an inline object item */
  'inputs.portable-text.inline-object.edit-aria-label': "Редагувати об'єкт",
  /** Label for action to remove an inline object item */
  'inputs.portable-text.inline-object.remove': "Видалити об'єкт",
  /** Aria label for icon for action to remove an inline object item */
  'inputs.portable-text.inline-object.remove-aria-label': "Видалити об'єкт",
  /** Disclaimer text shown on invalid Portable Text value, when an action is available to unblock the user, but it is not guaranteed to be safe */
  'inputs.portable-text.invalid-value.action-disclaimer':
    "УВАГА: Зазвичай дія вище є безпечною, але якщо ви сумніваєтеся, зв'яжіться з відповідальними за налаштування вашої студії.",
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` has a child with key `{{childKey}}` of type `{{childType}}` which is not allowed by the schema definition */
  'inputs.portable-text.invalid-value.disallowed-child-type.action': "Видалити об'єкт",
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` has a child with key `{{childKey}}` of type `{{childType}}` which is not allowed by the schema definition */
  'inputs.portable-text.invalid-value.disallowed-child-type.description':
    'Дочірній елемент з ключем {{childKey}} блоку з ключем <code>{{key}}</code> має тип <code>{{childType}}</code>, який не дозволений визначенням схеми.',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` has a type (`{{typeName}}`) that is not an allowed block type for this field */
  'inputs.portable-text.invalid-value.disallowed-type.action': 'Видалити блок',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` has a type (`{{typeName}}`) that is not an allowed block type for this field */
  'inputs.portable-text.invalid-value.disallowed-type.description':
    'Блок з ключем <code>{{key}}</code> має тип <code>{{typeName}}</code>, який не дозволений визначенням схеми.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` contains no children */
  'inputs.portable-text.invalid-value.empty-children.action': 'Вставити порожній текстовий спан',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` contains no children */
  'inputs.portable-text.invalid-value.empty-children.description':
    'Текстовий блок з ключем <code>{{key}}</code> не має текстових спанів.',
  /** Label for the button to ignore invalid values in the Portable Text editor */
  'inputs.portable-text.invalid-value.ignore-button.text': 'Ігнорувати',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` has a `_type` property that is set to `block`, but the block type defined in schema has a different name (`{{expectedTypeName}}`) */
  'inputs.portable-text.invalid-value.incorrect-block-type.action':
    'Використовувати тип <code>{{expectedTypeName}}</code>',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` has a `_type` property that is set to `block`, but the block type defined in schema has a different name (`{{expectedTypeName}}`) */
  'inputs.portable-text.invalid-value.incorrect-block-type.description':
    'Блок з ключем <code>{{key}}</code> має неправильну назву типу. Згідно зі схемою, вона повинна бути <code>{{expectedTypeName}}</code>.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` has a span with key `{{childKey}}` that has a missing or invalid `text` property */
  'inputs.portable-text.invalid-value.invalid-span-text.action':
    'Встановити порожнє значення тексту',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` has a span with key `{{childKey}}` that has a missing or invalid `text` property */
  'inputs.portable-text.invalid-value.invalid-span-text.description':
    'Спан з ключем {{childKey}} блоку з ключем <code>{{key}}</code> має відсутнє або неправильне значення властивості <code>text</code>.',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` is missing a `_type` property, but seems to be a block of type `{{expectedTypeName}}` */
  'inputs.portable-text.invalid-value.missing-block-type.action':
    'Використовувати тип <code>{{expectedTypeName}}</code>',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` is missing a `_type` property, but seems to be a block of type `{{expectedTypeName}}` */
  'inputs.portable-text.invalid-value.missing-block-type.description':
    'Блок з ключем <code>{{key}}</code> не має назви типу. Згідно зі схемою, вона повинна бути <code>{{expectedTypeName}}</code>.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` has a child at `{{index}}` which is missing `_key` property */
  'inputs.portable-text.invalid-value.missing-child-key.action': 'Присвоїти випадковий ключ',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` has a child at `{{index}}` which is missing `_key` property */
  'inputs.portable-text.invalid-value.missing-child-key.description':
    'Дочірній елемент на позиції <code>{{index}}</code> блоку з ключем <code>{{key}}</code> не має властивості <code>_key</code>.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` has a child with key `{{childKey}}` which is missing a `_type` property */
  'inputs.portable-text.invalid-value.missing-child-type.action': "Видалити об'єкт",
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` has a child with key `{{childKey}}` which is missing a `_type` property */
  'inputs.portable-text.invalid-value.missing-child-type.description':
    'Дочірній елемент з ключем {{childKey}} блоку з ключем <code>{{key}}</code> не має властивості <code>_type</code>.',
  /** Action presented when the Portable Text field value is invalid, when child at `{{index}}` is missing the required `_key` property */
  'inputs.portable-text.invalid-value.missing-key.action': 'Присвоїти випадковий ключ',
  /** Text explaining that the Portable Text field value is invalid, when child at `{{index}}` is missing the required `_key` property */
  'inputs.portable-text.invalid-value.missing-key.description':
    'Блок на позиції <code>{{index}}</code> не має необхідної властивості <code>_key</code>.',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` has a missing or invalid `children` property */
  'inputs.portable-text.invalid-value.missing-or-invalid-children.action': 'Видалити блок',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` has a missing or invalid `children` property */
  'inputs.portable-text.invalid-value.missing-or-invalid-children.description':
    'Текстовий блок з ключем <code>{{key}}</code> має неправильну або відсутню властивість `children`.',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` has a missing or invalid `markDefs` property */
  'inputs.portable-text.invalid-value.missing-or-invalid-markdefs.action': 'Додати властивість',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` has a missing or invalid `markDefs` property */
  'inputs.portable-text.invalid-value.missing-or-invalid-markdefs.description':
    'Текстовий блок з ключем <code>{{key}}</code> має неправильну або відсутню властивість `markDefs`.',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` is missing a `_type` property  */
  'inputs.portable-text.invalid-value.missing-type.action': 'Видалити блок',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` is missing a `_type` property  */
  'inputs.portable-text.invalid-value.missing-type.description':
    'Блок з ключем <code>{{key}}</code> не має назви типу.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` contains a non-object child at index `{{index}}` */
  'inputs.portable-text.invalid-value.non-object-child.action': 'Видалити елемент',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` contains a non-object child at index `{{index}}` */
  'inputs.portable-text.invalid-value.non-object-child.description':
    "Дочірній елемент за індексом <code>{{index}}</code> блоку з ключем <code>{{key}}</code> не є об'єктом.",
  /** Action presented when the Portable Text field value is invalid, when the Portable Text field is not an array, or the array is empty */
  'inputs.portable-text.invalid-value.not-an-array.action': 'Скинути значення',
  /** Text explaining that the Portable Text field value is invalid, when the Portable Text field is not an array, or the array is empty */
  'inputs.portable-text.invalid-value.not-an-array.description':
    'Значення має бути масивом блоків Portable Text або не визначеним.',
  /** Action presented when the Portable Text field value is invalid, when child at `{{index}}` is not an object */
  'inputs.portable-text.invalid-value.not-an-object.action': 'Видалити елемент',
  /** Text explaining that the Portable Text field value is invalid, when child at `{{index}}` is not an object */
  'inputs.portable-text.invalid-value.not-an-object.description':
    "Елемент за <code>{{index}}</code> не є об'єктом.",
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` contains marks (`{{orphanedMarks}}`) that are not supported by the current schema */
  'inputs.portable-text.invalid-value.orphaned-marks.action': 'Видалити недозволені маркування',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` contains marks (`{{orphanedMarks}}`) that are not supported by the current schema */
  'inputs.portable-text.invalid-value.orphaned-marks.description':
    'Текстовий блок з ключем <code>{{key}}</code> містить маркування <code>({{orphanedMarks, list}})</code>, які не дозволені схемою.',
  /** Title for the alert indicating that the Portable Text field has an invalid value */
  'inputs.portable-text.invalid-value.title': 'Недійсне значення Portable Text',
  /** Title of "bulleted" list type */
  'inputs.portable-text.list-type.bullet': 'Маркований список',
  /** Title of numbered list type */
  'inputs.portable-text.list-type.number': 'Нумерований список',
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
  'inputs.portable-text.style.multiple': 'Декілька',
  /** Title of fallback when no style is given for a block */
  'inputs.portable-text.style.none': 'Без стилю',
  /** Title of the "normal" block style */
  'inputs.portable-text.style.normal': 'Звичайний',
  /** Title of the "quote" block style */
  'inputs.portable-text.style.quote': 'Цитата',
  /** Label for the table lane that appends a column */
  'inputs.portable-text.table.add-column': 'Додати стовпець у кінець',
  /** Label for the table lane that appends a row */
  'inputs.portable-text.table.add-row': 'Додати рядок у кінець',
  /** Aria label for a table column's drag/select handle */
  'inputs.portable-text.table.column-handle': 'Маркер стовпця',
  /** Label for the trash chip that deletes the selected column */
  'inputs.portable-text.table.delete-column': 'Видалити стовпець',
  /** Label for the trash chip that deletes the selected row */
  'inputs.portable-text.table.delete-row': 'Видалити рядок',
  /** Label for the table menu item that deletes the table */
  'inputs.portable-text.table.delete-table': 'Видалити таблицю',
  /** Label for the table menu's header row toggle */
  'inputs.portable-text.table.header-row': 'Рядок заголовка',
  /** Aria label for the dots that insert a row or column at a boundary */
  'inputs.portable-text.table.insert-here': 'Вставити тут',
  /** Aria label for the table menu button */
  'inputs.portable-text.table.menu-aria-label': 'Параметри таблиці',
  /** Aria label for a table row's drag/select handle */
  'inputs.portable-text.table.row-handle': 'Маркер рядка',
  /** Label for the table menu item that selects the whole table */
  'inputs.portable-text.table.select-table': 'Вибрати таблицю',
  /** Tooltip on text whose annotation type is not defined in the schema */
  'inputs.portable-text.unknown-value.annotation': 'Анотацію не визначено в схемі: {{name}}',
  /** Tooltip on a block whose list type is not defined in the schema */
  'inputs.portable-text.unknown-value.list-item': 'Тип списку не визначено в схемі: {{name}}',
  /** Tooltip on text carrying a mark that is not defined in the schema */
  'inputs.portable-text.unknown-value.mark': 'Позначку не визначено в схемі: {{name}}',
  /** Tooltip on a block whose style is not defined in the schema */
  'inputs.portable-text.unknown-value.style': 'Стиль не визначено в схемі: {{name}}',
  /** Label for action to clear the current value of the reference field */
  'inputs.reference.action.clear': 'Очистити',
  /** Label for action to copy the current item (used within arrays) */
  'inputs.reference.action.copy': 'Копіювати',
  /** Label for action to create a new document from the reference input */
  'inputs.reference.action.create-new-document': 'Створити',
  /** Label for action to create a new document from the reference input, when there are multiple templates or document types to choose from */
  'inputs.reference.action.create-new-document-select': 'Створити…',
  /** Label for action to duplicate the current item to a new item (used within arrays) */
  'inputs.reference.action.duplicate': 'Дублювати',
  /** Label for action that opens the referenced document in a new tab */
  'inputs.reference.action.open-in-new-tab': 'Відкрити у новій вкладці',
  /** Label for action to remove the reference from an array */
  'inputs.reference.action.remove': 'Видалити',
  /** Label for action to replace the current value of the field */
  'inputs.reference.action.replace': 'Замінити',
  /** Label for action to cancel a previously initiated replace action  */
  'inputs.reference.action.replace-cancel': 'Скасувати заміну',
  /** The cross-dataset reference field currently has a reference, but the feature has been disabled since it was created. This explains what can/cannot be done in its current state. */
  'inputs.reference.cross-dataset.feature-disabled-actions':
    'Ви все ще можете очистити існуюче посилання цього поля, але ви не можете змінити його на інший документ, поки функція вимкнена.',
  /** A cross-dataset reference field exists but the feature has been disabled. A <DocumentationLink> component is available. */
  'inputs.reference.cross-dataset.feature-disabled-description':
    'Ця функція була вимкнена. Прочитайте, як її увімкнути, у <DocumentationLink>документації</DocumentationLink>.',
  /** Title for a warning telling the user that the current project does not have the "cross dataset references" feature */
  'inputs.reference.cross-dataset.feature-unavailable-title':
    'Недоступна функція: Посилання між наборами даних',
  /** The cross-dataset reference points to a document with an invalid type  */
  'inputs.reference.cross-dataset.invalid-type':
    'Посиланий документ має недійсний тип ({{typeName}}) <JsonValue/>',
  /** The referenced document will open in a new tab (due to external studio) */
  'inputs.reference.document-opens-in-new-tab': 'Цей документ відкриється у новій вкладці',
  /** Error title for when the document is unavailable (for any possible reason) */
  'inputs.reference.error.document-unavailable-title': 'Документ недоступний',
  /** Error title for when the referenced document failed to be loaded */
  'inputs.reference.error.failed-to-load-document-title':
    'Не вдалося завантажити посиланий документ',
  /** Error title for when the reference search returned a document that is not an allowed type for the field */
  'inputs.reference.error.invalid-search-result-type-title':
    'Пошук повернув тип, який не є дійсним для цього посилання: "{{returnedType}}"',
  /** Error description for when the document referenced is not one of the types declared as allowed target types in schema */
  'inputs.reference.error.invalid-type-description':
    'Посиланий документ (<code>{{documentId}}</code>) є типу <code>{{actualType}}</code>. Згідно зі схемою, посилані документи можуть бути лише типу <AllowedTypes />.',
  /** Error title for when the document referenced is not one of the types declared as allowed target types in schema */
  'inputs.reference.error.invalid-type-title': 'Документ недійсного типу',
  /** Error description for when the user does not have permissions to read the referenced document */
  'inputs.reference.error.missing-read-permissions-description':
    'Посиланий документ не може бути доступний через недостатні права',
  /** Error title for when the user does not have permissions to read the referenced document */
  'inputs.reference.error.missing-read-permissions-title': 'Недостатньо прав',
  /** Error description for when the current reference value points to a document that does not exist (on weak references) */
  'inputs.reference.error.nonexistent-document-description':
    'Посиланий документ не існує (ID: <code>{{documentId}}</code>). Ви можете або видалити посилання, або замінити його іншим документом.',
  /** Error title for when the current reference value points to a document that does not exist (on weak references) */
  'inputs.reference.error.nonexistent-document-title': 'Не знайдено',
  /** Label for button that clears the reference when it points to a document that does not exist (on weak references) */
  'inputs.reference.error.nonexistent-document.clear-button-label': 'Очистити',
  /** Error title for when the search for a reference failed. Note that the message sent by the backend may not be localized. */
  'inputs.reference.error.search-failed-title': 'Пошук посилання не вдався',
  /** Label for when the GDR points to an invalid type  */
  'inputs.reference.global.invalid-type': 'Посиланий документ має недійсний тип ({{typeName}})',
  /** Alternative text for the image shown in cross-dataset reference input */
  'inputs.reference.image-preview-alt-text': 'Попередній перегляд зображення посиланого документа',
  /** Description for alert shown when a reference in a live-edit document is marked as being weak, the referenced document exists, AND the reference is supposed to be have been strengthened on publish */
  'inputs.reference.incomplete-reference.finalize-action-description':
    '<strong>{{referencedDocument}}</strong> опубліковано і це посилання тепер має бути остаточно завершено.',
  /** Title for alert shown when a reference in a live-edit document is marked as being weak, the referenced document exists, AND the reference is supposed to be have been strengthened on publish */
  'inputs.reference.incomplete-reference.finalize-action-title': 'Завершити посилання',
  /** Description for alert shown when a reference in a live-edit document points to a document that exists and has been published, but the reference is still marked as weak */
  'inputs.reference.incomplete-reference.strengthen-action-description':
    '<strong>{{referencedDocument}}</strong> опубліковано і це посилання тепер має бути перетворено на сильне посилання.',
  /** Title for alert shown when a reference in a live-edit document points to a document that exists and has been published, but the reference is still marked as weak */
  'inputs.reference.incomplete-reference.strengthen-action-title':
    'Перетворити на сильне посилання',
  /** Label for button that triggers the action that strengthen a reference */
  'inputs.reference.incomplete-reference.strengthen-button-label': 'Перетворити на міцне посилання',
  /** Label for button that triggers a retry attempt for reference metadata  */
  'inputs.reference.metadata-error.retry-button-label': 'Повторити спробу',
  /** Title for alert shown when reference metadata fails to be loaded */
  'inputs.reference.metadata-error.title': 'Не вдалося завантажити метадані посилання',
  /** Message shown when no documents were found that matched the given search string */
  'inputs.reference.no-results-for-query':
    'Немає результатів для <strong>“{{searchTerm}}”</strong>',
  /** Text for tooltip showing when a document was edited, using relative time (eg "how long ago was it edited?") */
  'inputs.reference.preview.edited-at-time': 'Відредаговано <RelativeTime/>',
  /** Accessibility label for icon indicating that document does _not_ have any unpublished changes */
  'inputs.reference.preview.has-no-unpublished-changes-aria-label':
    'Немає неопублікованих редагувань',
  /** Accessibility label for icon indicating that document has unpublished changes */
  'inputs.reference.preview.has-unpublished-changes-aria-label': 'Відредаговано',
  /** Accessibility label for icon indicating that document does _not_ have a published version */
  'inputs.reference.preview.is-not-published-aria-label': 'Не опубліковано',
  /** Accessibility label for icon indicating that document has a published version */
  'inputs.reference.preview.is-published-aria-label': 'Опубліковано',
  /** Text for tooltip indicating that a document has no unpublished edits */
  'inputs.reference.preview.no-unpublished-edits': 'Немає неопублікованих редагувань',
  /** Text for tooltip indicating that a document has not yet been published */
  'inputs.reference.preview.not-published': 'Не опубліковано',
  /** Text for tooltip showing when a document was published, using relative time (eg "how long ago was it published?") */
  'inputs.reference.preview.published-at-time': 'Опубліковано <RelativeTime/>',
  /** The referenced document no longer exist and might have been deleted (for weak references) */
  'inputs.reference.referenced-document-does-not-exist':
    'Документ, на який було посилання, більше не існує і міг бути видалений (ID документа: <code>{{documentId}}</code>).',
  /** The referenced document could not be displayed to the user because of insufficient permissions */
  'inputs.reference.referenced-document-insufficient-permissions':
    'Доступ до документа, на який було посилання, неможливий через недостатні права',
  /** Label for when the reference input is resolving the initial value for an item */
  'inputs.reference.resolving-initial-value': 'Визначення початкового значення…',
  /** Placeholder shown in a reference input with no current value */
  'inputs.reference.search-placeholder': 'Почніть вводити для пошуку',
  /** Explanation of the consequences of leaving the reference as strong instead of weak */
  'inputs.reference.strength-mismatch.is-strong-consquences':
    'Буде неможливо видалити документ, на який є посилання, без попереднього видалення цього посилання або перетворення його на слабке.',
  /** Description for alert shown when a reference is supposed to be weak, but the actual value is strong */
  'inputs.reference.strength-mismatch.is-strong-description':
    'Це посилання є <em>міцним</em>, але згідно з поточною схемою воно повинно бути <em>слабким</em>.',
  /** Explanation of the consequences of leaving the reference as weak instead of strong */
  'inputs.reference.strength-mismatch.is-weak-consquences':
    'Це дозволяє видалити документ, на який є посилання, без попереднього видалення цього посилання, залишаючи це поле з посиланням на неіснуючий документ.',
  /** Description for alert shown when a reference is supposed to be strong, but the actual value is weak */
  'inputs.reference.strength-mismatch.is-weak-description':
    'Це посилання є <em>слабким</em>, але згідно з поточною схемою воно повинно бути <em>міцним</em>.',
  /** Label for button that triggers the action that strengthens a reference on strength mismatch */
  'inputs.reference.strength-mismatch.strengthen-button-label': 'Перетворити на міцне посилання',
  /** Title for alert shown when a reference is supposed to be weak/strong, but the actual value is the opposite of what it is supposed to be */
  'inputs.reference.strength-mismatch.title': 'Невідповідність міцності посилання',
  /** Label for button that triggers the action that weakens a reference on strength mismatch */
  'inputs.reference.strength-mismatch.weaken-button-label': 'Перетворити на слабке посилання',
  /** Label for action to clear the current value of the select field */
  'inputs.select.action.clear': 'Очистити',
  /** Action message for generating the slug */
  'inputs.slug.action.generate': 'Згенерувати',
  /** Loading message for when the input is actively generating a slug */
  'inputs.slug.action.generating': 'Генерація…',
  /** Error message for when the source to generate a slug from is missing */
  'inputs.slug.error.missing-source':
    'Джерело відсутнє. Перевірте джерело для типу {{schemaType}} у схемі',
  /** Placeholder for an empty tag input */
  'inputs.tags.placeholder': 'Введіть тег та натисніть ENTER…',
  /** Placeholder for an empty tag input on touch devices */
  'inputs.tags.placeholder_touch': 'Введіть тег…',
  /** Convert to `{{targetType}}` */
  'inputs.untyped-value.convert-button.text': 'Конвертувати в {{targetType}}',
  /** Encountered an object value without a <code>_type</code> property. */
  'inputs.untyped-value.description': "Зустрінуто об'єкт без властивості <code>_type</code>.",
  /** Either remove the <code>name</code> property of the object declaration, or set <code>_type</code> property on items. */
  'inputs.untyped-value.details.description':
    "Або видаліть властивість <code>name</code> з оголошення об'єкта, або встановіть властивість <code>_type</code> для елементів.",
  /** Current value (<code>object</code>): */
  'inputs.untyped-value.details.json-dump-prefix': 'Поточне значення (<code>object</code>):',
  /** The following types are valid here according to schema: */
  'inputs.untyped-value.details.multi-type-description':
    'Згідно зі схемою тут допустимі наступні типи:',
  /** Developer info */
  'inputs.untyped-value.details.title': 'Інформація для розробників',
  /** Property value missing <code>_type</code> */
  'inputs.untyped-value.title': "Властивість об'єкта відсутня <code>_type</code>",
  /** Unset value */
  'inputs.untyped-value.unset-item-button.text': 'Скинути значення',
  /** Select video */
  'inputs.video.select-dialog.title': 'Вибрати відео для «{{targetTitle}}»',

  /** The fallback explanation if no context is provided */
  'insufficient-permissions-message.not-authorized-explanation':
    'У вас немає дозволу на доступ до цієї функції.',
  /** The explanation when unable to create any document at all */
  'insufficient-permissions-message.not-authorized-explanation_create-any-document':
    'У вас немає дозволу на створення документа.',
  /** The explanation when unable to create a particular document */
  'insufficient-permissions-message.not-authorized-explanation_create-document':
    'У вас немає дозволу на створення цього документа.',
  /** The explanation when unable to create a particular type of document */
  'insufficient-permissions-message.not-authorized-explanation_create-document-type':
    'У вас немає дозволу на створення цього типу документа.',
  /** The explanation when unable to create a new reference in a document */
  'insufficient-permissions-message.not-authorized-explanation_create-new-reference':
    'У вас немає дозволу на створення нового посилання.',
  /** The explanation when unable to delete a particular document */
  'insufficient-permissions-message.not-authorized-explanation_delete-document':
    'У вас немає дозволу на видалення цього документа.',
  /** The explanation when unable to delete a schedule on scheduled publishing */
  'insufficient-permissions-message.not-authorized-explanation_delete-schedules':
    'У вас немає дозволу видаляти розклади.',
  /** The explanation when unable to discard changes in a particular document */
  'insufficient-permissions-message.not-authorized-explanation_discard-changes':
    'У вас немає дозволу на скасування змін у цьому документі.',
  /** The explanation when unable to duplicate a particular document */
  'insufficient-permissions-message.not-authorized-explanation_duplicate-document':
    'У вас немає дозволу на дублювання цього документа.',
  /** The explanation when unable to edit a schedule on scheduled publishing */
  'insufficient-permissions-message.not-authorized-explanation_edit-schedules':
    'У вас немає дозволу редагувати розклади.',
  /** The explanation when unable to execute a schedule on scheduled publishing */
  'insufficient-permissions-message.not-authorized-explanation_execute-schedules':
    'У вас немає дозволу виконувати розклади.',
  /** The explanation when unable to publish a particular document */
  'insufficient-permissions-message.not-authorized-explanation_publish-document':
    'У вас немає дозволу на публікацію цього документа.',
  /** The explanation when unable to unpublish a particular document */
  'insufficient-permissions-message.not-authorized-explanation_unpublish-document':
    'У вас немає дозволу на зняття з публікації цього документа.',
  /** Appears after the not-authorized message. Lists the current roles. */
  'insufficient-permissions-message.roles': 'Ваші ролі: <Roles/>',
  /** The title for the insufficient permissions message component */
  'insufficient-permissions-message.title': 'Недостатньо прав',

  /** Body of the logged-out banner shown above the login form for an unknown reason */
  'login.logged-out.generic': 'Ваша сесія більше не дійсна. Будь ласка, увійдіть знову.',
  /** Body of the logged-out banner shown above the login form when the session expired */
  'login.logged-out.session-expired':
    'Термін дії вашої сесії закінчився. Будь ласка, увійдіть знову.',
  /** Title of the banner shown above the login form after the studio logs the user out */
  'login.logged-out.title': 'Вас було виведено з системи',
  /** Shown above the authorization server's reason when it refused the sign-in */
  'login.oauth.authorization-failed': 'Не вдалося увійти',
  /** Reference below the reason the sign-in was refused, with the OAuth error code the authorization server returned (eg `invalid_target`) */
  'login.oauth.error-code': 'Код помилки: {{code}}',
  /** Shown in place of the authorization server's reason when it refused to sign in to the workspace's project (`invalid_target`) */
  'login.oauth.invalid-target-hint':
    'Цей обліковий запис не має доступу до цього проєкту, або проєкт не дозволяє вхід через цю Studio. Увійдіть з іншим обліковим записом або зверніться до адміністратора проєкту.',
  /** Button on the login screen of a Studio that signs in with OAuth */
  'login.oauth.sign-in': 'Увійти через Sanity',
  /** Shown above the reason when the Studio could not start signing in with OAuth */
  'login.oauth.sign-in-failed': 'Не вдалося розпочати вхід',
  /** Heading on the login screen of a Studio that signs in with OAuth */
  'login.oauth.title': 'Увійдіть, щоб продовжити',

  /** Unexpected error: `{{error}}` */
  'member-field-error.unexpected-error': 'Несподівана помилка: {{error}}',

  /** Message shown in the releases and variants menus when the filter matches nothing. `{{filter}}` is the query. */
  'navbar.filter.no-matches': 'Нічого не знайдено за запитом "{{filter}}"',
  /** Default option label when no variant is selected. */
  'navbar.variant.default': 'За замовчуванням',
  /** Placeholder for the variant filter input in the dropdown. */
  'navbar.variant.filter-placeholder': 'Пошук визначень варіантів…',
  /** New audience option label for the menu item dropdown in the variants selection menu. */
  'navbar.variant.menu.new-audience': 'Нова аудиторія',
  /** View all option label for the menu item dropdown in the variants selection menu. */
  'navbar.variant.menu.view-all': 'Переглянути всі визначення варіантів',
  /** Tooltip for the link that opens an audience's page from the variants selection menu. */
  'navbar.variant.menu.view-variant': 'Переглянути аудиторію',
  /** Accessible label for the link that opens an audience's page from the variants selection menu. */
  'navbar.variant.menu.view-variant-aria-label': 'Переглянути аудиторію {{title}}',

  /** Text shown in warning when browser is using HTTP1 to communicate with the Sanity API */
  'network-check.slow-protocol-warning.description':
    "Ваш браузер використовує застарілий HTTP протокол для зв'язку з Sanity. Це може призвести до значного зниження продуктивності.",
  /** Text for link that takes the user to the Sanity documentation to learn more about the HTTP1 issue */
  'network-check.slow-protocol-warning.learn-more-button.text': 'Дізнатися більше',
  /** Tooltip for the link that takes the user to the Sanity documentation about the HTTP1 issue */
  'network-check.slow-protocol-warning.learn-more-button.tooltip':
    'Відкриває документацію Sanity в новій вкладці',
  /** Text for link that takes the user to the Sanity documentation to learn more about the HTTP1 issue */
  'network-check.slow-protocol-warning.snooze-button.text': 'Не показувати знову в цій сесії',
  /** Title text for the warning dialog when browser is using HTTP1 to communicate with the Sanity API */
  'network-check.slow-protocol-warning.title': 'У вас увімкнені гальма',

  /** Button label for "Create new document" button */
  'new-document.button': 'Створити',
  /**
   * Tooltip message displayed when hovering/activating the "Create new document" action,
   * when there are templates/types available for creation
   */
  'new-document.create-new-document-label': 'Новий документ…',
  /** Placeholder for the "filter" input within the new document menu */
  'new-document.filter-placeholder': 'Фільтр',
  /** Loading indicator text within the new document menu */
  'new-document.loading': 'Завантаження…',
  /** Accessibility label for the list displaying options in the new document menu */
  'new-document.new-document-aria-label': 'Новий документ',
  /** Message for when there are no document type options in the new document menu */
  'new-document.no-document-types-found': 'Типи документів не знайдено',
  /**
   * Tooltip message displayed when hovering/activating the "Create new document" action,
   * when there are no templates/types to create from
   */
  'new-document.no-document-types-label': 'Немає типів документів',
  /** Message for when no results are found for a specific search query in the new document menu */
  'new-document.no-results': 'Немає результатів для <strong>{{searchQuery}}</strong>',
  /** Aria label for the button that opens the "Create new document" popover/dialog */
  'new-document.open-dialog-aria-label': 'Створити новий документ',
  /** Title for "Create new document" dialog */
  'new-document.title': 'Створити новий документ',

  /** @deprecated Label for button that will make the browser reload when users' studio version is out-of-date */
  'package-version.new-package-available.reload-button': 'Натисніть, щоб перезавантажити',
  /** @deprecated Title of the alert for studio users when packages in their studio are out-of-date */
  'package-version.new-package-available.title': 'Sanity Studio готове до оновлення!',

  /** Accessible name and tooltip for the button that clears the selected global perspective */
  'perspective.action.clear': 'Очистити вибір',

  /** Label for action to invite members to the current studio project */
  'presence.action.manage-members': 'Керування учасниками',
  /** Accessibility label for presence menu button */
  'presence.aria-label': 'Хто тут',
  /** Message description for when no one else is currently present */
  'presence.no-one-else-description': 'Запросіть людей до проекту, щоб бачити їх онлайн-статус.',
  /** Message title for when no one else is currently present */
  'presence.no-one-else-title': 'Тут нікого немає',
  /** Message for when a user is not in a document (displayed in the global presence menu) */
  'presence.not-in-a-document': 'Не в документі',
  /** Tooltip content text for presence menu button */
  'presence.tooltip-content': 'Хто тут',
  /** Tooltip text for document previews when one user is editing the document in a release */
  'presence.tooltip.one': '{{displayName}} зараз редагує цей документ у релізі "{{releaseTitle}}"',
  /** Tooltip text for document previews when one user is editing a published or draft document */
  'presence.tooltip.one-without-release': '{{displayName}} зараз редагує цей документ',
  /** Tooltip text for document previews when multiple users are editing the document */
  'presence.tooltip.other': undefined, // '{{count}} people are editing this document right now'
  /** Release title used in the document preview presence tooltip when the release has no title */
  'presence.tooltip.untitled-release': 'Без назви',

  /** Fallback title shown when a preview does not provide a title */
  'preview.default.title-fallback': 'Без назви',
  /** Fallback preview value for types that have "no value" (eg null, undefined) */
  'preview.fallback.no-value': '(немає значення)',
  /** Alternative text for image being shown while image is being uploaded, in previews */
  'preview.image.file-is-being-uploaded.alt-text': 'Зображення, яке зараз завантажується',

  /** Compact relative time in the past, in days, eg "3 days ago" (plural) */
  'relative-time.compact.days-ago_few': undefined, // '{{count}} days ago'
  /** Compact relative time in the past, in days, eg "3 days ago" (plural) */
  'relative-time.compact.days-ago_many': undefined, // '{{count}} days ago'
  /** Compact relative time in the past, in days, eg "3 days ago" (singular) */
  'relative-time.compact.days-ago_one': '{{count}} дн. тому',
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
  'relative-time.just-now': 'щойно',

  /** Action message to add document to new release */
  'release.action.add-to-new-release': 'Додати до релізу',
  /** Action message to add document to release */
  'release.action.add-to-release': 'Додати до {{title}}',
  /** Tooltip message for document that is already added to release */
  'release.action.already-exists-in-release': 'Документ вже існує в релізі',
  /** Action message for when document is already in release  */
  'release.action.already-in-release': 'Вже у релізі {{title}}',
  /** Action message for when you click to view all versions you can copy the current document to */
  'release.action.copy-to': 'Копіювати версію до',
  /** Action message for creating new releases */
  'release.action.create-new': 'Новий реліз',
  /** Description for toast when version creation failed */
  'release.action.create-version.failure': 'Не вдалося створити версію',
  /** Action message for deleting a scheduled publish */
  'release.action.delete-schedule': 'Видалити розклад',
  /** Action message for when document is already in release  */
  'release.action.discard-version': 'Відхилити версію',
  /** Description for toast when version discarding failed */
  'release.action.discard-version.failure': 'Не вдалося відхилити версію',
  /** Tooltip/label for the action that opens the release edit dialog on the detail page */
  'release.action.edit-details': 'Редагувати деталі',
  /** Action message for editing the schedule of a scheduled publish */
  'release.action.edit-schedule': 'Редагувати розклад',
  /** Action message for when a new release is created off an existing version, draft or published document */
  'release.action.new-release': 'Новий Реліз',
  /** Explanation provided when releases can't be created because the workspace release limit has been reached */
  'release.action.new-release.limit-reached': undefined, // 'This workspace is limited to {{count}} release'
  'release.action.new-release.limit-reached_few': undefined, // 'This workspace is limited to {{count}} releases'
  'release.action.new-release.limit-reached_many': undefined, // 'This workspace is limited to {{count}} releases'
  'release.action.new-release.limit-reached_other': undefined, // 'This workspace is limited to {{count}} releases'
  /** Action message for pausing a scheduled draft so it can be edited */
  'release.action.pause-to-edit': 'Призупинити для редагування',
  /** Tooltip message for not having permissions for creating new releases */
  'release.action.permission.error': 'У вас немає дозволу на виконання цієї дії',
  /** Action message for running a scheduled draft immediately */
  'release.action.publish-now': 'Опублікувати зараз',
  /** Error message description for when a version is reverted from being unpublished */
  'release.action.revert-unpublish-version.failure.description':
    "Будь ласка, спробуйте ще раз або перевірте з'єднання. Документ усе одно буде знято з публікації під час релізу.",
  /** Error message title for when a version is reverted from being unpublished */
  'release.action.revert-unpublish-version.failure.title':
    'Не вдалося скасувати налаштування зняття з публікації у релізі.',
  /** Action message description for when a version is reverted from being unpublished */
  'release.action.revert-unpublish-version.success.description':
    'Тепер ви можете редагувати цю версію.',
  /** Action message title for when a version is reverted from being unpublished */
  'release.action.revert-unpublish-version.success.title':
    'Успішно скасовано налаштування зняття з публікації у релізі.',
  /** Action message for scheduling a paused draft */
  'release.action.schedule-publish': 'Запланувати публікацію',
  /** Error message for when a version is set to be unpublished */
  'release.action.unpublish-version.failure':
    'Не вдалося встановити версію як непубліковану у релізі',
  /** Action message for when a version is set to be unpublished successfully */
  'release.action.unpublish-version.success':
    'Успішно встановлено <strong>{{title}}</strong> як непубліковану у релізі',
  /** Action message for when the view release is pressed */
  'release.action.view-release': 'Переглянути реліз',
  /** Action message for when the view scheduled drafts is pressed */
  'release.action.view-scheduled-drafts': 'Переглянути заплановані чернетки',
  /** Label for banner when release is scheduled */
  'release.banner.scheduled-for-publishing-on': 'Заплановано до публікації на {{date}}',
  /** Label for button to show other variants in the document perspective list */
  'release.chip.button.other-variants_few': undefined, // '+{{count}} variants'
  /** Label for button to show other variants in the document perspective list */
  'release.chip.button.other-variants_many': undefined, // '+{{count}} variants'
  /** Label for button to show other variants in the document perspective list */
  'release.chip.button.other-variants_one': '+{{count}} варіант',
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
  'release.chip.draft': 'Чернетка',
  /** Label for Draft chip in global header */
  'release.chip.global.drafts': 'Чернетки',
  /** Label for Published chip in document header */
  'release.chip.published': 'Опубліковано',
  /** Label for tooltip in chip when document is in an archived release */
  'release.chip.tooltip.archived': 'Цей реліз заархівовано і його не можна редагувати.',
  /** Label for tooltip in chip with the created date */
  'release.chip.tooltip.created-date': 'Створено {{date}}',
  /** Label for tooltip in draft chip when it's a live edit document */
  'release.chip.tooltip.draft-disabled.live-edit':
    'Цей документ знаходиться в режимі живого редагування, чернетки вимкнені',
  /** Label for tooltip in chip with the lasted edited date */
  'release.chip.tooltip.edited-date': 'Відредаговано {{date}}',
  /** Label for tooltip in chip when document is intended for a future release that hasn't been scheduled */
  'release.chip.tooltip.intended-for-date': 'Призначено для {{date}}',
  /** Label for tooltip in chip when there is no recent draft edits */
  'release.chip.tooltip.no-edits': 'Без редагувань',
  /** Label for tooltip in chip when document isn't published */
  'release.chip.tooltip.not-published': 'Не опубліковано',
  'release.chip.tooltip.other-variants_few': undefined, // '{{count}} variants'
  'release.chip.tooltip.other-variants_many': undefined, // '{{count}} variants'
  'release.chip.tooltip.other-variants_one': 'Один варіант',
  'release.chip.tooltip.other-variants_other': undefined, // '{{count}} variants'
  'release.chip.tooltip.other-versions_few': undefined, // '{{count}} additional versions outside of releases'
  'release.chip.tooltip.other-versions_many': undefined, // '{{count}} additional versions outside of releases'
  'release.chip.tooltip.other-versions_one': 'Одна додаткова версія поза релізами',
  'release.chip.tooltip.other-versions_other': undefined, // '{{count}} additional versions outside of releases'
  /** Label for tooltip in chip with the published date */
  'release.chip.tooltip.published-date': 'Опубліковано {{date}}',
  /** Label for tooltip in chip when document is in a release that has been scheduled */
  'release.chip.tooltip.scheduled-for-date': 'Заплановано на {{date}}',
  /** Label for tooltip in scheduled chip without a known date */
  'release.chip.tooltip.unknown-date': 'Невідома дата',
  /** Label for tooltip on deleted release */
  'release.deleted-tooltip': 'Цей реліз було видалено',
  /** Title for copying version to a new release dialog */
  'release.dialog.copy-to-release.title': 'Копіювати версію до нового релізу',
  /** Title for action create a release */
  'release.dialog.create.confirm': 'Створити реліз',
  /** Title for creating releases dialog */
  'release.dialog.create.title': 'Новий реліз',
  /** Body text when deleting scheduled draft and draft is already up to date */
  'release.dialog.delete-schedule-draft.body-already-current':
    'Видалити цей запланований чернетку? Ваш чернетка вже актуальний.',
  /** Body text when deleting scheduled draft and changes will be saved to draft */
  'release.dialog.delete-schedule-draft.body-will-save-to-draft':
    'Видалити цей запланований чернетку? Ваші зміни будуть збережені в чернетці.',
  /** Body text when deleting scheduled draft with checkbox shown for user choice */
  'release.dialog.delete-schedule-draft.body-with-choice': 'Видалити цей запланований чернетку?',
  /** Confirm button text for deleting a scheduled draft */
  'release.dialog.delete-schedule-draft.confirm': 'Так, видалити розклад',
  /** Checkbox label for copying scheduled draft to draft before deletion */
  'release.dialog.delete-schedule-draft.copy-checkbox':
    'Зберегти мої заплановані зміни, скопіювавши їх у чернетку (рекомендовано)',
  /** Explanation text shown when scheduled draft has different changes than current draft */
  'release.dialog.delete-schedule-draft.different-changes-explanation':
    'Ваш запланований чернетка має інші зміни, ніж ваш поточний чернетка.',
  /** Header for the dialog confirming deletion of a scheduled draft */
  'release.dialog.delete-schedule-draft.header': 'Видалити заплановану чернетку',
  /** Explanation text shown when the current draft could not be read */
  'release.dialog.delete-schedule-draft.unresolved-draft-explanation':
    'Не вдалося завантажити ваш поточний чернетку. Копіювання запланованих змін перезапише її.',
  /** Explanation text shown when the scheduled draft could not be read */
  'release.dialog.delete-schedule-draft.unresolved-scheduled-draft-explanation':
    'Не вдалося завантажити вашу заплановану чернетку. Її копіювання може перезаписати вашу чернетку неправильним вмістом.',
  /** Body text for change schedule dialog */
  'release.dialog.edit-schedule.body': 'Виберіть нову дату та час для запланованої публікації.',
  /** Confirm button text for change schedule dialog */
  'release.dialog.edit-schedule.confirm': 'Оновити розклад',
  /** Header for change schedule dialog */
  'release.dialog.edit-schedule.header': 'Змінити розклад',
  /** Label for the save action in the edit release dialog */
  'release.dialog.edit.confirm': 'Зберегти',
  /** Field label for the release description in the edit release dialog */
  'release.dialog.edit.description-label': 'Опис',
  /** Title for the edit release dialog */
  'release.dialog.edit.title': 'Редагувати реліз',
  /** Field label for the release title in the edit release dialog */
  'release.dialog.edit.title-label': 'Назва',
  /** Body text for the dialog confirming running a scheduled draft immediately */
  'release.dialog.publish-scheduled-draft.body':
    'Ви впевнені, що хочете негайно опублікувати цю заплановану чернетку?',
  /** Confirm button text for running a scheduled draft immediately */
  'release.dialog.publish-scheduled-draft.confirm': 'Так, запустити зараз',
  /** Header for the dialog confirming running a scheduled draft immediately */
  'release.dialog.publish-scheduled-draft.header': 'Опублікувати чернетку зараз',
  /** Label for description in tooltip to explain release types */
  'release.dialog.tooltip.description':
    'Призначений час релізу використовується для створення кращих попередніх переглядів та підказок про те, чи є конфлікти в документах.',
  /** Label for noting that a release time is not final */
  'release.dialog.tooltip.note': 'Ви завжди можете змінити це пізніше.',
  /** Title for tooltip to explain release time */
  'release.dialog.tooltip.title': 'Приблизний час релізу',
  /** The placeholder text when the release doesn't have a description */
  'release.form.placeholder-describe-release': 'Опишіть реліз…',
  /** Tooltip for button to hide release visibility */
  'release.layer.hide': 'Сховати реліз',
  /** Label for the release menu */
  'release.menu.label': 'Меню випуску',
  /** Menu item label for scheduled drafts */
  'release.menu.scheduled-drafts': 'Переглянути заплановані чернетки',
  /** Menu item label for scheduled drafts, in the releases menu of a studio with the variants beta */
  'release.menu.scheduled-drafts-variants': 'Переглянути заплановані чернетки',
  /** Tooltip for the release menu */
  'release.menu.tooltip': 'Дії',
  /** Menu item label for viewing content releases */
  'release.menu.view-releases': 'Переглянути релізи контенту',
  /** Menu item label for viewing content releases, in the releases menu of a studio with the variants beta */
  'release.menu.view-releases-variants': 'Переглянути релізи контенту',
  /** Label above a release's title in the navbar perspective chip's tooltip */
  'release.navbar.chip-label.release': 'Реліз',
  /** Label above "Drafts" or "Published" in the navbar perspective chip's tooltip */
  'release.navbar.chip-label.version': 'Версія',
  /** Label for draft perspective in navbar */
  'release.navbar.drafts': 'Чернетки',
  /** Placeholder for the releases perspective filter. */
  'release.navbar.filter-placeholder': 'Знайти версію або випуск',
  /** Placeholder for the perspective filter in a studio with content releases off, where the menu lists no releases. */
  'release.navbar.filter-placeholder-no-releases': 'Пошук версій…',
  /** Placeholder for the releases perspective filter in a studio with the variants beta. */
  'release.navbar.filter-placeholder-variants': 'Пошук версій і випусків…',
  /** Accessible name for the chevron that opens the releases menu */
  'release.navbar.open-releases': 'Відкрити релізи',
  /** Label for published releases in navbar */
  'release.navbar.published': 'Опубліковані',
  /** Tooltip for releases navigation in navbar */
  'release.navbar.tooltip': 'Релізи',
  /** Accessible label for the link that opens a release's page from the global perspective menu */
  'release.navbar.view-release-aria-label': 'Переглянути випуск {{title}}',
  /** The placeholder text when the release doesn't have a title */
  'release.placeholder-untitled-release': 'Реліз без назви',
  /** Description for warning that the published schedule time is in the past */
  'release.schedule-dialog.publish-date-in-past-warning': 'Заплануйте на майбутню дату та час.',
  /** Label for date picker when scheduling a release */
  'release.schedule-dialog.select-publish-date-label': 'Опублікувати',
  /** The toast description that will be shown when the user has a release perspective which is now archived */
  'release.toast.archived-release.description': 'Цей реліз було відкріплено',
  /** The toast title that will be shown when the user has a release perspective which is now archived */
  'release.toast.archived-release.title': "Реліз '{{title}}' було архівовано",
  /** The toast title that will be shown the creating a release fails */
  'release.toast.create-release-error.title': 'Не вдалося створити реліз',
  /** Error toast for deleting a scheduled draft */
  'release.toast.delete-schedule-draft.error':
    'Не вдалося видалити документ запланованої чернетки <strong>{{title}}</strong>: {{error}}',
  /** Success toast for deleting a scheduled draft */
  'release.toast.delete-schedule-draft.success':
    'Документ запланованої чернетки <strong>{{title}}</strong> було видалено.',
  /** The toast title shown when saving edits to a release's details fails */
  'release.toast.edit-release-error.title': 'Не вдалося зберегти деталі релізу',
  /** The toast title that will be shown when the user has a release perspective which is now deleted
   * @deprecated – no longer needed
   * */
  'release.toast.not-found-release.title': "Реліз '{{title}}' не вдалося знайти",
  /** Error toast for pausing a scheduled draft */
  'release.toast.pause-scheduled-draft.error':
    'Не вдалося призупинити заплановану чернетку документа <strong>{{title}}</strong>: {{error}}',
  /** Error toast for running a scheduled publish immediately */
  'release.toast.publish-scheduled-draft.error':
    'Не вдалося опублікувати документ запланованої чернетки <strong>{{title}}</strong>: {{error}}',
  /** Success toast for running a scheduled publish immediately */
  'release.toast.publish-scheduled-draft.success':
    'Документ запланованої чернетки <strong>{{title}}</strong> було опубліковано.',
  /** The toast description that will be shown when the user has a release perspective which is now published */
  'release.toast.published-release.description': 'Цей реліз було відкріплено',
  /** The toast title that will be shown when the user has a release perspective which is now published */
  'release.toast.published-release.title': "Реліз '{{title}}' було опубліковано",
  /** The toast title shown when a link selects a release in a studio with content releases off. `{{name}}` is the release id from the link */
  'release.toast.releases-off-perspective.title':
    'Випуски вимкнено в цій студії, тому це посилання відкривається без свого випуску',
  /** Error toast for rescheduling a draft */
  'release.toast.reschedule-scheduled-draft.error':
    'Не вдалося перепланувати документ запланованої чернетки <strong>{{title}}</strong>: {{error}}',
  /** Success toast for rescheduling a draft */
  'release.toast.reschedule-scheduled-draft.success':
    'Документ запланованої чернетки <strong>{{title}}</strong> було переплановано.',
  /** Error toast for scheduling a paused draft */
  'release.toast.schedule-publish.error': 'Не вдалося запланувати чернетку: {{error}}',
  /** Success toast for scheduling a paused draft */
  'release.toast.schedule-publish.success': 'Чернетку успішно заплановано',
  /** The toast title that will be shown when the user has a scheduled draft perspective which is now published */
  'release.toast.scheduled-draft-published.title': 'Заплановану чернетку було опубліковано',
  /** Label for when a version of a document has already been added to the release */
  'release.tooltip.already-added': 'Версія цього документа вже була додана',
  /** Label for when a release is scheduled / scheduling and a user can't add a document version to it */
  'release.tooltip.locked':
    'Цей реліз було заплановано. Скасуйте планування, щоб додати більше документів.',
  /** Label for the release type 'as soon as possible' */
  'release.type.asap': 'Якнайшвидше',
  /** Label for the release type 'at time', meaning it's a release with a scheduled date */
  'release.type.scheduled': 'На час',
  /** Label for the release type 'undecided' */
  'release.type.undecided': 'Не визначено',
  /** Tooltip for the dropdown to show all versions of document */
  'release.version-list.tooltip': 'Переглянути всі версії документа',

  /** Button text for contacting support in the releases misconfiguration dialog */
  'releases.upsell.misconfiguration.contact-support': 'Звернутися до підтримки',
  /** Header for the releases misconfiguration dialog */
  'releases.upsell.misconfiguration.header': 'Проблема конфігурації випусків контенту',
  /** Message shown in the releases misconfiguration dialog */
  'releases.upsell.misconfiguration.message':
    'Випуски контенту активовані для вашого проекту, але, схоже, є проблема з конфігурацією лімітів випусків. Будь ласка, зверніться до підтримки, щоб належним чином налаштувати випуски вашого контенту.',

  /** Confirm button text for the schedule publish dialog */
  'schedule-publish-dialog.confirm': 'Запланувати',
  /** Description for the schedule publish dialog */
  'schedule-publish-dialog.description': 'Виберіть, коли цей документ має бути опублікований.',
  /** Header for the schedule publish dialog */
  'schedule-publish-dialog.header': 'Запланувати публікацію чернетки',

  /** Title for a scheduled draft release */
  'scheduled-drafts.release.title': 'Запланована публікація',

  /** Label for the dataset of the workspace whose schema failed to compile */
  'schema-errors.location.dataset': 'Dataset',
  /** Label for the project ID of the workspace whose schema failed to compile */
  'schema-errors.location.project-id': 'ID проєкту',
  /** Label for the source within the workspace whose schema failed to compile
   * @deprecated no longer in use
   */
  'schema-errors.location.source': 'Джерело',
  /** Title for the section naming the workspace whose schema failed to compile */
  'schema-errors.location.title': 'Місце помилки',
  /** Label for the workspace whose schema failed to compile */
  'schema-errors.location.workspace': 'Робочий простір',
  /** Title for the schema errors screen */
  'schema-errors.title': 'Помилки схеми',

  /** Accessibility label to open search action when the search would go fullscreen (eg on narrower screens) */
  'search.action-open-aria-label': 'Відкрити пошук',
  /** Action label for adding a search filter */
  'search.action.add-filter': 'Додати фільтр',
  /** Action label for clearing search filters */
  'search.action.clear-filters': 'Очистити фільтри',
  /** Label for action to clear recent searches */
  'search.action.clear-recent-searches': 'Очистити останні пошуки',
  /** Accessibility label for action to clear all currently applied document type filters */
  'search.action.clear-type-filters-aria-label': 'Очистити вибрані фільтри',
  /** Label for action to clear all currently applied document type filters */
  'search.action.clear-type-filters-label': 'Очистити',
  /** Accessibility label for when the search is full screen (on narrow screens) and you want to close the search */
  'search.action.close-search-aria-label': 'Закрити пошук',
  /** Accessibility label for filtering by document type */
  'search.action.filter-by-document-type-aria-label': 'Фільтрувати за типом документа',
  /** Accessibility action label for removing an already applied search filter */
  'search.action.remove-filter-aria-label': 'Видалити фільтр',
  /**
   * Text displayed when either no document type(s) have been selected, or we need a fallback,
   * eg "Search for all types".
   */
  'search.action.search-all-types': 'Шукати всі документи',
  /**
   * Text displayed when we are able to determine one or more document types that will be used for
   * searching, and can fit within the space assigned by the design.
   */
  'search.action.search-specific-types': 'Шукати {{types, list}}',
  /**
   * Text displayed when we are able to determine one or more document types that will be used for
   * searching, but cannot list them all within the space assigned by the design, so we need an
   * additional "and X more" suffix. Allows using pluralization suffixes, eg `_one`, `_other` etc.
   */
  'search.action.search-specific-types-truncated': undefined, // 'Search for {{types, list}} +{{count}} more'
  /** Dialog title for action to select an asset of unknown type */
  'search.action.select-asset': 'Вибрати актив',
  /** Dialog title for action to select a file asset */
  'search.action.select-asset_file': 'Вибрати файл',
  /** Dialog title for action to select an image asset */
  'search.action.select-asset_image': 'Вибрати зображення',
  /** Accessibility label for when the search is full screen (on narrow screens) and you want to hide filters */
  'search.action.toggle-filters-aria-label_hide': 'Сховати фільтри',
  /** Accessibility label for when the search is full screen (on narrow screens) and you want to show filters */
  'search.action.toggle-filters-aria-label_show': 'Показати фільтри',
  /** Label for when the search is full screen (on narrow screens) and you want to hide filters */
  'search.action.toggle-filters-label_hide': 'Сховати фільтри',
  /** Label for when the search is full screen (on narrow screens) and you want to show filters */
  'search.action.toggle-filters-label_show': 'Показати фільтри',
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
  'search.document-type-list-all-types': 'Всі типи',
  /**
   * A list of provided types that has been truncated - more types are included but not displayed,
   * thus we need to indicate that there are more. Allows using pluralization suffixes,
   * eg `_one`, `_other` etc.
   */
  'search.document-type-list-truncated': undefined, // '{{types, list}} +{{count}} more'
  /** Accessibility label for list displaying the available document types */
  'search.document-types-aria-label': 'Типи документів',
  /** Label for when no document types matching the filter are found */
  'search.document-types-no-matches-found': 'Не знайдено відповідностей для {{filter}}',
  /** Description for error when a filter cannot be displayed, describes that you should check the schema */
  'search.error.display-filter-description':
    'Це може вказувати на невірні параметри, визначені у вашій схемі.',
  /** Title for error when a filter cannot be displayed (mainly a developer-oriented error) */
  'search.error.display-filter-title': 'Під час відображення цього фільтра сталася помилка.',
  /** Description for error when no valid asset source is found, describes that you should check the the current studio config */
  'search.error.no-valid-asset-source-check-config-description':
    'Будь ласка, переконайтеся, що він увімкнений у файлі конфігурації вашої студії.',
  /** Description for error when no valid asset source is found, describes that only the default asset is supported */
  'search.error.no-valid-asset-source-only-default-description':
    'Наразі підтримується лише стандартне джерело активів.',
  /** Title for error when no valid asset sources found */
  'search.error.no-valid-asset-source-title': 'Не знайдено дійсних джерел активів.',
  /** Helpful description for when search returned an error that we are not able to describe in detail */
  'search.error.unspecified-error-help-description':
    "Будь ласка, спробуйте ще раз або перевірте ваше з'єднання",
  /** Title label for when search returned an error that we are not able to describe in detail */
  'search.error.unspecified-error-title': 'Щось пішло не так під час пошуку',
  /**
   * Label for "All fields", a label that appears above the list of available fields when filtering.
   * If one or more document type has been chosen as filter, this label is replaced with a group of
   * fields per selected document type
   */
  'search.filter-all-fields-header': 'Всі поля',
  /** Label for the action of changing from one file to a different file in asset search filter */
  'search.filter-asset-change_file': 'Змінити файл',
  /** Label for the action of changing from one image to a different image in asset search filter */
  'search.filter-asset-change_image': 'Змінити зображення',
  /** Label for the action of clearing the currently selected asset in an image/file filter */
  'search.filter-asset-clear': 'Очистити',
  /** Label for the action of selecting a file in asset search filter */
  'search.filter-asset-select_file': 'Вибрати файл',
  /** Label for the action of selecting an image in asset search filter */
  'search.filter-asset-select_image': 'Вибрати зображення',
  /** Label for boolean filter - false */
  'search.filter-boolean-false': 'Неправда',
  /** Label for boolean filter - true */
  'search.filter-boolean-true': 'Правда',
  /** Accessibility label for list that lets you filter fields by title, when adding a new filter in search */
  'search.filter-by-title-aria-label': 'Фільтрувати за назвою',
  /** Accessibility label for date filter input */
  'search.filter-date-aria-label': 'Дата',
  /** Accessibility label for selecting end date on the date range search filter */
  'search.filter-date-range-end-date-aria-label': 'Дата закінчення',
  /** Accessibility label for selecting start date on the date range search filter */
  'search.filter-date-range-start-date-aria-label': 'Дата початку',
  /**
   * Label for "Days"/"Months"/"Years" when selecting it as unit in "X days ago" search filter.
   * Capitalized, as it would be listed in a dropdown.
   */
  'search.filter-date-unit_days': 'Дні',
  'search.filter-date-unit_months': 'Місяці',
  'search.filter-date-unit_years': 'Роки',
  /** Accessibility label for selecting the unit (day/month/year) when adding "X days ago" search filter */
  'search.filter-date-unit-aria-label': 'Вибрати одиницю',
  /** Accessibility label for the input value (days/months/years) when adding "X days ago" search filter */
  'search.filter-date-value-aria-label': 'Значення одиниці',
  /** Label for "field description" shown in tooltip when navigating list of possible fields to filter */
  'search.filter-field-tooltip-description': 'Опис поля',
  /** Label for "field name" shown in tooltip when navigating list of possible fields to filter */
  'search.filter-field-tooltip-name': 'Назва поля',
  /** Label for "Used in document types", a list of the document types a field appears in. Shown in tooltip when navigating list of possible fields to filter */
  'search.filter-field-tooltip-used-in-document-types': 'Використовується в типах документів',
  /** Label for when no fields/filters are found for the given term */
  'search.filter-no-matches-found': 'Немає відповідностей для {{filter}}',
  /** Placeholder value for maximum numeric value filter */
  'search.filter-number-max-value-placeholder': 'Максимальне значення',
  /** Placeholder value for minimum numeric value filter */
  'search.filter-number-min-value-placeholder': 'Мінімальне значення',
  /** Placeholder value for the number filter */
  'search.filter-number-value-placeholder': 'Значення',
  /** Placeholder for the "Filter" input, when narrowing possible fields/filters */
  'search.filter-placeholder': 'Фільтр',
  /** Label for the action of clearing the currently selected document in a reference filter */
  'search.filter-reference-clear': 'Очистити',
  /**
   * Label for "shared fields", a label that appears above a list of fields that all filtered types
   * have in common, when adding a new filter. For instance, if "book" and "employee" both have a
   * "title" field, this field would be listed under "shared fields".
   * */
  'search.filter-shared-fields-header': 'Спільні поля',
  /** Placeholder value for the string filter */
  'search.filter-string-value-placeholder': 'Значення',
  /** Label/placeholder prompting user to select one of the predefined, allowed values for a string field */
  'search.filter-string-value-select-predefined-value': 'Вибрати…',
  /** Accessibility label for the "Filters" list, that is shown when using "Add filter" in search (plural) */
  'search.filters-aria-label_few': undefined, // 'Filters'
  /** Accessibility label for the "Filters" list, that is shown when using "Add filter" in search (plural) */
  'search.filters-aria-label_many': undefined, // 'Filters'
  /** Accessibility label for the "Filters" list, that is shown when using "Add filter" in search (singular) */
  'search.filters-aria-label_one': 'Фільтр',
  /** Accessibility label for the "Filters" list, that is shown when using "Add filter" in search (plural) */
  'search.filters-aria-label_other': undefined, // 'Filters'
  /** Label for instructions on how to use the search - displayed when no recent searches are available */
  'search.instructions': 'Використовуйте <ControlsIcon/>, щоб уточнити ваш пошук',
  /** Helpful description for when no search results are found */
  'search.no-results-help-description': 'Спробуйте інше ключове слово або налаштуйте ваші фільтри',
  /** Title label for when no search results are found */
  'search.no-results-title': 'Результатів не знайдено',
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
    '<Field/> <Operator>має</Operator> <Value>{{count}} елемент</Value>',
  'search.operator.array-count-equal.description_other': undefined, // '<Field/> <Operator>has</Operator> <Value>{{count}} items</Value>'
  'search.operator.array-count-equal.name': 'кількість є',
  'search.operator.array-count-gt.description_few': undefined, // '<Field/> <Operator>has ></Operator> <Value>{{count}} items</Value>'
  'search.operator.array-count-gt.description_many': undefined, // '<Field/> <Operator>has ></Operator> <Value>{{count}} items</Value>'
  'search.operator.array-count-gt.description_one':
    '<Field/> <Operator>має ></Operator> <Value>{{count}} елемент</Value>',
  'search.operator.array-count-gt.description_other': undefined, // '<Field/> <Operator>has ></Operator> <Value>{{count}} items</Value>'
  'search.operator.array-count-gt.name': 'кількість більша ніж',
  'search.operator.array-count-gte.description_few': undefined, // '<Field/> <Operator>has ≥</Operator> <Value>{{count}} items</Value>'
  'search.operator.array-count-gte.description_many': undefined, // '<Field/> <Operator>has ≥</Operator> <Value>{{count}} items</Value>'
  'search.operator.array-count-gte.description_one':
    '<Field/> <Operator>має ≥</Operator> <Value>{{count}} елемент</Value>',
  'search.operator.array-count-gte.description_other': undefined, // '<Field/> <Operator>has ≥</Operator> <Value>{{count}} items</Value>'
  'search.operator.array-count-gte.name': 'кількість більша або дорівнює',
  'search.operator.array-count-lt.description_few': undefined, // '<Field/> <Operator>has <</Operator> <Value>{{count}} items</Value>'
  'search.operator.array-count-lt.description_many': undefined, // '<Field/> <Operator>has <</Operator> <Value>{{count}} items</Value>'
  'search.operator.array-count-lt.description_one':
    '<Field/> <Operator>має <</Operator> <Value>{{count}} елемент</Value>',
  'search.operator.array-count-lt.description_other': undefined, // '<Field/> <Operator>has <</Operator> <Value>{{count}} items</Value>'
  'search.operator.array-count-lt.name': 'кількість менша ніж',
  'search.operator.array-count-lte.description_few': undefined, // '<Field/> <Operator>has ≤</Operator> <Value>{{count}} items</Value>'
  'search.operator.array-count-lte.description_many': undefined, // '<Field/> <Operator>has ≤</Operator> <Value>{{count}} items</Value>'
  'search.operator.array-count-lte.description_one':
    '<Field/> <Operator>має ≤</Operator> <Value>{{count}} елемент</Value>',
  'search.operator.array-count-lte.description_other': undefined, // '<Field/> <Operator>has ≤</Operator> <Value>{{count}} items</Value>'
  'search.operator.array-count-lte.name': 'кількість менша або дорівнює',
  'search.operator.array-count-not-equal.description_few': undefined, // '<Field/> <Operator>does not have</Operator> <Value>{{count}} items</Value>'
  'search.operator.array-count-not-equal.description_many': undefined, // '<Field/> <Operator>does not have</Operator> <Value>{{count}} items</Value>'
  'search.operator.array-count-not-equal.description_one':
    '<Field/> <Operator>не має</Operator> <Value>{{count}} елемент</Value>',
  'search.operator.array-count-not-equal.description_other': undefined, // '<Field/> <Operator>does not have</Operator> <Value>{{count}} items</Value>'
  'search.operator.array-count-not-equal.name': 'кількість не є',
  /**
   * Array should have a count within the range of given filter values.
   * Gets passed `{{from}}` and `{{to}}` values.
   **/
  'search.operator.array-count-range.description':
    '<Field/> <Operator>має від</Operator> <Value>{{from}} → {{to}} елементів</Value>',
  'search.operator.array-count-range.name': 'кількість між',
  'search.operator.array-list-includes.description':
    '<Field/> <Operator>включає</Operator> <Value>{{value}}</Value>',
  'search.operator.array-list-includes.name': 'включає',
  'search.operator.array-list-not-includes.description':
    '<Field/> <Operator>не включає</Operator> <Value>{{value}}</Value>',
  'search.operator.array-list-not-includes.name': 'не включає',
  'search.operator.array-reference-includes.description':
    '<Field/> <Operator>включає</Operator> <Value>{{value}}</Value>',
  'search.operator.array-reference-includes.name': 'включає',
  'search.operator.array-reference-not-includes.description':
    '<Field/> <Operator>не включає</Operator> <Value>{{value}}</Value>',
  'search.operator.array-reference-not-includes.name': 'не включає',
  'search.operator.asset-file-equal.description':
    '<Field/> <Operator>є</Operator> <Value>{{value}}</Value>',
  'search.operator.asset-file-equal.name': 'є',
  'search.operator.asset-file-not-equal.description':
    '<Field/> <Operator>не є</Operator> <Value>{{value}}</Value>',
  'search.operator.asset-file-not-equal.name': 'не є',
  'search.operator.asset-image-equal.description':
    '<Field/> <Operator>є</Operator> <Value>{{value}}</Value>',
  'search.operator.asset-image-equal.name': 'є',
  'search.operator.asset-image-not-equal.description':
    '<Field/> <Operator>не є</Operator> <Value>{{value}}</Value>',
  'search.operator.asset-image-not-equal.name': 'не є',
  /**
   * Boolean value should be the given filter value (true/false).
   * Context passed is `true` and `false`, allowing for more specific translations:
   * - `search.operator.boolean-equal.description_true`
   * - `search.operator.boolean-equal.description_false`
   */
  'search.operator.boolean-equal.description':
    '<Field/> <Operator>є</Operator> <Value>{{value}}</Value>',
  'search.operator.boolean-equal.name': 'є',
  'search.operator.date-after.description':
    '<Field/> <Operator>після</Operator> <Value>{{value}}</Value>',
  'search.operator.date-after.name': 'після',
  'search.operator.date-before.description':
    '<Field/> <Operator>до</Operator> <Value>{{value}}</Value>',
  'search.operator.date-before.name': 'до',
  'search.operator.date-equal.description':
    '<Field/> <Operator>є</Operator> <Value>{{value}}</Value>',
  'search.operator.date-equal.name': 'є',
  'search.operator.date-last.description':
    '<Field/> <Operator>в останні</Operator> <Value>{{value}}</Value>',
  'search.operator.date-last.name': 'останні',
  'search.operator.date-not-equal.description':
    '<Field/> <Operator>не є</Operator> <Value>{{value}}</Value>',
  'search.operator.date-not-equal.name': 'не є',
  'search.operator.date-range.description': '<Field/> <Operator>між</Operator> <Value/>',
  'search.operator.date-range.name': 'між',
  'search.operator.date-time-after.description':
    '<Field/> <Operator>після</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-after.name': 'після',
  'search.operator.date-time-before.description':
    '<Field/> <Operator>до</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-before.name': 'до',
  'search.operator.date-time-equal.description':
    '<Field/> <Operator>є</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-equal.name': 'є',
  'search.operator.date-time-last.description':
    '<Field/> <Operator>в останні</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-last.name': 'останні',
  'search.operator.date-time-not-equal.description':
    '<Field/> <Operator>не є</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-not-equal.name': 'не є',
  'search.operator.date-time-range.description': '<Field/> <Operator>між</Operator> <Value/>',
  'search.operator.date-time-range.name': 'між',
  'search.operator.defined.description':
    '<Field/> <Operator>є</Operator> <Value>не порожнім</Value>',
  'search.operator.defined.name': 'не порожній',
  'search.operator.not-defined.description':
    '<Field/> <Operator>є</Operator> <Value>порожнім</Value>',
  'search.operator.not-defined.name': 'порожній',
  'search.operator.number-equal.description':
    '<Field/> <Operator>є</Operator> <Value>{{value}}</Value>',
  'search.operator.number-equal.name': 'є',
  'search.operator.number-gt.description':
    '<Field/> <Operator>></Operator> <Value>{{value}}</Value>',
  'search.operator.number-gt.name': 'більше ніж',
  'search.operator.number-gte.description':
    '<Field/> <Operator>≥</Operator> <Value>{{value}}</Value>',
  'search.operator.number-gte.name': 'більше ніж або дорівнює',
  'search.operator.number-lt.description':
    '<Field/> <Operator><</Operator> <Value>{{value}}</Value>',
  'search.operator.number-lt.name': 'менше ніж',
  'search.operator.number-lte.description':
    '<Field/> <Operator>≤</Operator> <Value>{{value}}</Value>',
  'search.operator.number-lte.name': 'менше або дорівнює',
  'search.operator.number-not-equal.description':
    '<Field/> <Operator>не є</Operator> <Value>{{value}}</Value>',
  'search.operator.number-not-equal.name': 'не є',
  'search.operator.number-range.description':
    '<Field/> <Operator>знаходиться між</Operator> <Value>{{from}} → {{to}}</Value>',
  'search.operator.number-range.name': 'знаходиться між',
  'search.operator.portable-text-contains.description':
    '<Field/> <Operator>містить</Operator> <Value>{{value}}</Value>',
  'search.operator.portable-text-contains.name': 'містить',
  'search.operator.portable-text-equal.description':
    '<Field/> <Operator>є</Operator> <Value>{{value}}</Value>',
  'search.operator.portable-text-equal.name': 'є',
  'search.operator.portable-text-not-contains.description':
    '<Field/> <Operator>не містить</Operator> <Value>{{value}}</Value>',
  'search.operator.portable-text-not-contains.name': 'не містить',
  'search.operator.portable-text-not-equal.description':
    '<Field/> <Operator>не є</Operator> <Value>{{value}}</Value>',
  'search.operator.portable-text-not-equal.name': 'не є',
  'search.operator.reference-asset-file.description':
    '<Field/> <Operator>→</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-asset-file.name': 'файл',
  'search.operator.reference-asset-image.description':
    '<Field/> <Operator>→</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-asset-image.name': 'зображення',
  'search.operator.reference-document.description':
    '<Field/> <Operator>→</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-document.name': 'документ',
  'search.operator.reference-equal.description':
    '<Field/> <Operator>є</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-equal.name': 'є',
  'search.operator.reference-not-equal.description':
    '<Field/> <Operator>не є</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-not-equal.name': 'не є',
  'search.operator.slug-contains.description':
    '<Field/> <Operator>містить</Operator> <Value>{{value}}</Value>',
  'search.operator.slug-contains.name': 'містить',
  'search.operator.slug-equal.description':
    '<Field/> <Operator>є</Operator> <Value>{{value}}</Value>',
  'search.operator.slug-equal.name': 'є',
  'search.operator.slug-not-contains.description':
    '<Field/> <Operator>не містить</Operator> <Value>{{value}}</Value>',
  'search.operator.slug-not-contains.name': 'не містить',
  'search.operator.slug-not-equal.description':
    '<Field/> <Operator>не є</Operator> <Value>{{value}}</Value>',
  'search.operator.slug-not-equal.name': 'не є',
  'search.operator.string-contains.description':
    '<Field/> <Operator>містить</Operator> <Value>{{value}}</Value>',
  'search.operator.string-contains.name': 'містить',
  'search.operator.string-equal.description':
    '<Field/> <Operator>є</Operator> <Value>{{value}}</Value>',
  'search.operator.string-equal.name': 'є',
  'search.operator.string-list-equal.description':
    '<Field/> <Operator>є</Operator> <Value>{{value}}</Value>',
  'search.operator.string-list-equal.name': 'є',
  'search.operator.string-list-not-equal.description':
    '<Field/> <Operator>не є</Operator> <Value>{{value}}</Value>',
  'search.operator.string-list-not-equal.name': 'не є',
  'search.operator.string-not-contains.description':
    '<Field/> <Operator>не містить</Operator> <Value>{{value}}</Value>',
  'search.operator.string-not-contains.name': 'не містить',
  'search.operator.string-not-equal.description':
    '<Field/> <Operator>не є</Operator> <Value>{{value}}</Value>',
  'search.operator.string-not-equal.name': 'не є',
  /** Label for the "Best match" search ordering type */
  'search.ordering.best-match-label': 'Найкраща відповідність',
  /** Label for the "Created: Oldest first" search ordering type */
  'search.ordering.created-ascending-label': 'Створено: спочатку найстаріші',
  /** Label for the "Created: Newest first" search ordering type */
  'search.ordering.created-descending-label': 'Створено: спочатку найновіші',
  /** Label for the "Updated: Oldest first" search ordering type */
  'search.ordering.updated-ascending-label': 'Оновлено: спочатку найстаріші',
  /** Label for the "Updated: Newest first" search ordering type */
  'search.ordering.updated-descending-label': 'Оновлено: спочатку найновіші',
  /** Placeholder text for the global search input field */
  'search.placeholder': 'Пошук',
  /** Accessibility label for the recent searches section, shown when no valid search terms has been given */
  'search.recent-searches-aria-label': 'Останні пошуки',
  /** Label/heading shown for the recent searches section */
  'search.recent-searches-label': 'Останні пошуки',
  /** Accessibility label for the search results section, shown when the user has typed valid terms */
  'search.search-results-aria-label': 'Результати пошуку',

  /** Accessibility label for the navbar status button */
  'status-button.aria-label': 'Статус конфігурації',

  'time-zone.action.search-for-timezone-placeholder': 'Пошук міста або часового поясу',
  'time-zone.action.select-local-time-zone': 'Вибрати локальний часовий пояс',
  'time-zone.dialog-info.content-releases':
    'Обраний часовий пояс змінить спосіб відображення дат у релізах контенту.',
  'time-zone.dialog-info.input':
    'Обраний часовий пояс змінить спосіб відображення дат лише для цього поля у цьому документі.',
  'time-zone.dialog-info.scheduled-publishing':
    'Обраний часовий пояс змінить спосіб відображення дат у розкладах.',
  'time-zone.local-time': 'місцевий час',
  'time-zone.time-zone': 'Часовий пояс',
  /**
   * Tooltip content for the time zone dialog
   * @deprecated no longer in use
   */
  'time-zone.time-zone-tooltip-content-releases':
    'Відображення релізів у {{alternativeName}} GMT{{offset}}',
  'time-zone.time-zone-tooltip-input':
    'Відображення <em>{{title}}</em> у {{alternativeName}} GMT{{offset}}',
  /**
   * Tooltip content for the time zone dialog
   * @deprecated no longer in use
   */
  'time-zone.time-zone-tooltip-scheduled-publishing':
    'Відображення розкладів у {{alternativeName}} GMT{{offset}}',

  /** Title for the changes tooltip in the history inspector*/
  'timeline.changes.title': 'Зміни від',
  /** Description for error when the timeline for the given document can't be loaded */
  'timeline.error.load-document-changes-description':
    'Транзакції історії документів не були змінені.',
  /** Title for error when the timeline for the given document can't be loaded */
  'timeline.error.load-document-changes-title': 'Під час отримання змін документа сталася помилка.',
  /** Description for error when the timeline for the given document can't be loaded */
  'timeline.error.load-document-changes-version-description':
    'Увімкніть API подій через конфігурацію Studio, щоб переглянути історію документа.',
  /** Title for error when the timeline for the given version document can't be loaded */
  'timeline.error.load-document-changes-version-title':
    'Історія версій документів доступна лише через API подій.',
  /** Error description for when the document doesn't have history */
  'timeline.error.no-document-history-description':
    "Після зміни вмісту документа версії документа з'являться в цьому меню.",
  /** Error title for when the document doesn't have history */
  'timeline.error.no-document-history-title': 'Немає історії документа',
  /** Error prompt when revision cannot be loaded */
  'timeline.error.unable-to-load-revision': 'Неможливо завантажити ревізію',
  /** Label for when the timeline item is the latest in the history */
  'timeline.latest': 'Останні',
  /** Label for latest revision for timeline menu dropdown */
  'timeline.latest-revision': 'Остання ревізія',
  /**
   * Label for latest revision for timeline menu dropdown
   * @deprecated as of `v3.47.0` `timeline.latest-revision` should be used instead. Note: _usage_ of this key is deprecated, but Studios on `< v3.47.0` still require this key to be _defined_
   * */
  'timeline.latest-version': 'Остання версія',
  /** The aria-label for the list of revisions in the timeline */
  'timeline.list.aria-label': 'Ревізії документа',
  /** Label for loading history */
  'timeline.loading-history': 'Завантаження історії…',
  'timeline.no-previous-events': 'Немає попередніх подій',
  /** Label shown in review changes timeline when a document has been created */
  'timeline.operation.created': 'Створено',
  /** Label shown in review changes timeline when a document has been created, with a timestamp */
  'timeline.operation.created_timestamp': 'Створено: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document was initially created */
  'timeline.operation.created-initial': 'Створено',
  /** Label shown in review changes timeline when a document was initially created, with a timestamp */
  'timeline.operation.created-initial_timestamp': 'Створено: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document has been deleted */
  'timeline.operation.deleted': 'Видалено',
  /** Label shown in review changes timeline when a document has been deleted, with a timestamp */
  'timeline.operation.deleted_timestamp': 'Видалено: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a draft document has been created*/
  'timeline.operation.draft-created': 'Створено чернетку',
  /** Label shown in review changes timeline when a draft document has been created, with a timestamp */
  'timeline.operation.draft-created_timestamp': 'Чернетку створено: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a draft has been discarded */
  'timeline.operation.draft-discarded': 'Чернетку відхилено',
  /** Label shown in review changes timeline when a draft has been discarded, with a timestamp */
  'timeline.operation.draft-discarded_timestamp': 'Чернетку відхилено: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a draft has been edited */
  'timeline.operation.edited-draft': 'Відредаговано',
  /** Label shown in review changes timeline when a draft has been edited, with a timestamp */
  'timeline.operation.edited-draft_timestamp': 'Відредаговано: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document has been edited live */
  'timeline.operation.edited-live': 'Відредаговано наживо',
  /** Label shown in review changes timeline when a document has been edited live, with a timestamp */
  'timeline.operation.edited-live_timestamp': 'Відредаговано наживо: {{timestamp, datetime}}',
  /** Label shown in review changes timeline event when transactions have been deleted by retention policy */
  'timeline.operation.history-cleared': 'Видалено політикою зберігання',
  /** Label shown in review changes timeline when a document was published */
  'timeline.operation.published': 'Опубліковано',
  /** Label shown in review changes timeline when a document was published, with a timestamp */
  'timeline.operation.published_timestamp': 'Опубліковано: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document was unpublished */
  'timeline.operation.unpublished': 'Неопубліковано',
  /** Label shown in review changes timeline when a document was unpublished, with a timestamp */
  'timeline.operation.unpublished_timestamp': 'Неопубліковано: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document version has been created */
  'timeline.operation.version-created': 'Створено версію',
  /** Label shown in review changes timeline when a document version has been created, with a timestamp */
  'timeline.operation.version-created_timestamp': 'Версію створено: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document version has been discarded */
  'timeline.operation.version-discarded': 'Версію відхилено',
  /** Label shown in review changes timeline when a document version has been discarded, with a timestamp */
  'timeline.operation.version-discarded_timestamp': 'Версію відхилено: {{timestamp, datetime}}',
  /**
   * Label for determining since which version the changes for timeline menu dropdown are showing.
   * Receives the time label as a parameter (`timestamp`).
   */
  'timeline.since': 'З: {{timestamp, datetime}}',
  /** Label for missing change version for timeline menu dropdown are showing */
  'timeline.since-version-missing': 'З: невідома версія',

  /** Aria label for the action buttons in the PTE toolbar */
  'toolbar.portable-text.action-button-aria-label': '{{action}}',

  /** Accessibility label for the breadcrumb menu */
  'tree-editing-dialog.breadcrumbs.menu': 'Меню хлібних крихт',
  /** Title placeholder for search input in array of objects */
  'tree-editing-dialog.search-placeholder': 'Пошук',
  /** Menu aria label for the search menu */
  'tree-editing-dialog.search.menu-label': 'Меню пошуку',
  /** Title label for when no search results are found on the tree of objects */
  'tree-editing-dialog.search.no-results-title': 'Результатів не знайдено',
  /** Label to close the sidebar */
  'tree-editing-dialog.sidebar.action.close': 'Закрити бічну панель',
  /** Collapse label the menu item in the sidebar  */
  'tree-editing-dialog.sidebar.action.collapse': 'Згорнути',
  /** Label to close the dialog */
  'tree-editing-dialog.sidebar.action.done': 'Готово',
  /** Exapnd label the menu item in the sidebar  */
  'tree-editing-dialog.sidebar.action.expand': 'Розгорнути',
  /** Label to open the sidebar */
  'tree-editing-dialog.sidebar.action.open': 'Відкрити бічну панель',

  /** Label for action to claim a project created through unauthenticated provisioning */
  'user-menu.action.claim-project': 'Заявити права на цей проєкт',
  'user-menu.action.free-trial_few': undefined, // '{{count}} days left in trial'
  'user-menu.action.free-trial_many': undefined, // '{{count}} days left in trial'
  /** Label for button showing the free trial days left */
  'user-menu.action.free-trial_one': '{{count}} день залишився у пробному періоді',
  'user-menu.action.free-trial_other': undefined, // '{{count}} days left in trial'
  /** Label for the button showed after trial ended */
  'user-menu.action.free-trial-finished': 'Перехід з безкоштовної версії',
  /** Label for action to invite members to the current sanity project */
  'user-menu.action.invite-members': 'Запросити учасників',
  /** Accessibility label for action to invite members to the current sanity project */
  'user-menu.action.invite-members-aria-label': 'Запросити учасників',
  /** Label for action to manage the current sanity project */
  'user-menu.action.manage-project': 'Керувати проектом',
  /** Accessibility label for the action to manage the current project */
  'user-menu.action.manage-project-aria-label': 'Керувати проектом',
  /** Tooltip helper text when portable text annotation is disabled for empty block*/
  'user-menu.action.portable-text.annotation-disabled_empty-block':
    'Неможливо застосувати {{name}} до порожнього блоку',
  /** Tooltip helper text when portable text annotation is disabled for multiple blocks */
  'user-menu.action.portable-text.annotation-disabled_multiple-blocks':
    'Неможливо застосувати {{name}} до декількох блоків',
  /** Label for action to sign out of the current sanity project */
  'user-menu.action.sign-out': 'Вийти',
  /** Title for appearance section for the current studio (dark / light / system scheme) */
  'user-menu.appearance-title': 'Зовнішній вигляд',
  /** Label for close menu button for user menu */
  'user-menu.close-menu': 'Закрити меню',
  /** Description for using the "dark theme" in the appearance user menu */
  'user-menu.color-scheme.dark-description': 'Використовувати темний вигляд',
  /** Title for using the "dark theme" in the appearance user menu */
  'user-menu.color-scheme.dark-title': 'Темна',
  /** Description for using the "light theme" in the appearance user menu */
  'user-menu.color-scheme.light-description': 'Використовувати світлий вигляд',
  /** Title for using the "light theme" in the appearance user menu */
  'user-menu.color-scheme.light-title': 'Світла',
  /** Description for using "system apparence" in the appearance user menu */
  'user-menu.color-scheme.system-description': 'Використовувати системний вигляд',
  /** Title for using system apparence in the appearance user menu */
  'user-menu.color-scheme.system-title': 'Система',
  /** Title for locale section for the current studio */
  'user-menu.locale-title': 'Мова',
  /** Label for tooltip to show which provider the currently logged in user is using */
  'user-menu.login-provider': 'Увійшли через {{providerTitle}}',
  /** Label for open menu button for user menu */
  'user-menu.open-menu': 'Відкрити меню',

  /** Placeholder of every search field that filters variant definitions: the Variants overview and the variant creation form's picker */
  'variants.definitions.search.placeholder': 'Пошук визначень варіантів…',
  /** In a list of variant definitions, the heading above the ones the document has a version in, with how many */
  'variants.definitions.section.of-document': undefined, // 'Variants of this document ({{count}})'
  /** In a list of variant definitions, the heading above the ones the document has no version in yet */
  'variants.definitions.section.other': 'Інші варіанти',

  /** Label for other users' agent bundle versions */
  'version.agent-bundle.agent-changes': 'Зміни агента',
  /** Label for the current user's agent bundle versions */
  'version.agent-bundle.proposed-changes': 'Запропоновані зміни',

  /**
   * Label for action to add a workspace (currently a developer-oriented action, as this will
   * lead to the documentation on workspace configuration)
   */
  'workspaces.action.add-workspace': 'Додати робочий простір',
  /**
   * Label for action to choose a different workspace, in the case where you are not logged in,
   * have selected a workspace, and are faced with the authentication options for the selected
   * workspace. In other words, label for the action shown when you have reconsidered which
   * workspace to authenticate in.
   */
  'workspaces.action.choose-another-workspace': 'Вибрати інший робочий простір',
  /** Label for title to switch workspace before workspaces are listed */
  'workspaces.action.switch-workspace': 'Перемкнути робочий простір',
  /** Label for heading that indicates that you can choose your workspace */
  'workspaces.choose-your-workspace-label': 'Оберіть ваш робочий простір',
  /** Label for the workspace menu */
  'workspaces.select-workspace-aria-label': 'Обрати робочий простір',
  /** Button label for opening the workspace switcher */
  'workspaces.select-workspace-label': 'Обрати робочий простір',
  /** Tooltip for the workspace menu */
  'workspaces.select-workspace-tooltip': 'Вибрати робочий простір',
  /** Title for Workplaces dropdown menu */
  'workspaces.title': 'Робочі простори',
})
