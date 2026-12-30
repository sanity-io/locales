import {removeUndefinedLocaleResources} from 'sanity'

export default removeUndefinedLocaleResources({
  /** "Configuration issue" header */
  'about-dialog.configuration-issue.header': 'Wykryto problem z konfiguracją',
  /** Message shown if sanity.cli.ts is missing deployment.appId */
  'about-dialog.configuration-issue.missing-appid':
    'Automatyczne aktualizacje są włączone, ale nie skonfigurowano <code>deployment.appId</code> w <code>sanity.cli.ts</code>. To Studio aktualizuje się w kanale <strong>latest</strong>.',
  /** "View documentation" link for auto-updating studios */
  'about-dialog.configuration-issue.missing-appid.view-documentation': 'Zobacz dokumentację',
  /** "Disabled" status for auto-updates in About-dialog */
  'about-dialog.version-info.auto-updates.disabled': 'Wyłączone',
  /** "Enabled" status for auto-updates in About-dialog */
  'about-dialog.version-info.auto-updates.enabled': 'Włączone',
  /** @deprecated "Auto Updates" status header in About-dialog */
  'about-dialog.version-info.auto-updates.header': 'Autoaktualizacje',
  /** "How to enable" next to Disabled state for Auto updates in version info dialog */
  'about-dialog.version-info.auto-updates.how-to-enable': 'Jak włączyć',
  /** "Manage version" link text */
  'about-dialog.version-info.auto-updates.manage-version': 'Zarządzaj wersją',
  /** Text displayed on the "Copy to clipboard"-button after clicked */
  'about-dialog.version-info.copy-to-clipboard-button.copied-text':
    'Skopiowane do schowka. Miłego wklejania!',
  /** "Copy to Clipboard" button text for copying version details from About-dialog */
  'about-dialog.version-info.copy-to-clipboard-button.text': 'Kopiuj do schowka',
  /** "Current version" header in version info dialog  */
  'about-dialog.version-info.current-version.header': 'Obecna wersja',
  /** Deprecation warning in About-dialog: the running (or pinned) version is deprecated */
  'about-dialog.version-info.deprecated.current':
    'Wersja v{{version}} jest przestarzała i nie powinna być już używana.',
  /** Deprecation warning in About-dialog: header */
  'about-dialog.version-info.deprecated.header': 'Przestarzała wersja',
  /** Deprecation warning in About-dialog: what to do when the studio is auto-updating but pinned to the deprecated version */
  'about-dialog.version-info.deprecated.next-step.pinned':
    'To Studio jest przypięte do przestarzałej wersji. Wybierz inną wersję w sekcji Zarządzaj wersją.',
  /** Deprecation warning in About-dialog: what to do when the studio is not auto-updating */
  'about-dialog.version-info.deprecated.next-step.upgrade':
    'Zaktualizuj pakiet sanity do nowszej wersji i ponownie wdróż Studio.',
  /** Deprecation warning in About-dialog: link to the upgrade guide for studios that are not auto-updating */
  'about-dialog.version-info.deprecated.next-step.upgrade.learn-how':
    'Dowiedz się, jak zaktualizować',
  /** Deprecation warning in About-dialog: the reason given when the version was deprecated */
  'about-dialog.version-info.deprecated.reason': 'Powód: {{reason}}',
  /** @deprecated "How to upgrade" link text */
  'about-dialog.version-info.how-to-upgrade': 'Zaktualizuj teraz',
  /** "Latest version" header in version info dialog */
  'about-dialog.version-info.latest-version.header': 'Najnowsza wersja',
  /** Info text when auto updates is enabled and a new version is available */
  'about-dialog.version-info.new-auto-update-version-available': 'Dostępna nowa wersja',
  /** "New version" header in version info dialog - Note that this is not necessary a *higher* version compared to current:
   *  It's a new version configured for auto updates which in some cases could even be a version below current  */
  'about-dialog.version-info.new-version.text': 'Nowa wersja',
  /** "Reload"-button when auto updates is enabled and a new version is available */
  'about-dialog.version-info.reload': 'Przeładuj',
  /** "Reload to update"-tooltip when auto updates is enabled and a new version is available */
  'about-dialog.version-info.reload-to-update': 'Przeładuj Studio, aby zaktualizować',
  /** "Deprecated" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.deprecated': 'Przestarzała',
  /** "Development" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.development': 'Wersja deweloperska',
  /** "New version available" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.new-version-available': 'Dostępna nowa wersja',
  /** "Prerelease" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.prerelease': 'Przedpremiera',
  /** "Up to date" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.up-to-date': 'Aktualne',
  /** @deprecated "Up to date" status in About-dialog */
  'about-dialog.version-info.up-to-date': 'Aktualne',
  /** "Upgrade"-button text */
  'about-dialog.version-info.update-button.text': 'Aktualizuj',
  /** "Upgrade"-button tooltip text */
  'about-dialog.version-info.update-button.tooltip': 'Dowiedz się, jak zaktualizować Sanity Studio',
  /** "User agent" header in About-dialog */
  'about-dialog.version-info.user-agent.header': 'Agent użytkownika',
  /** "View on GitHub" link from version info dialog */
  'about-dialog.version-info.view-on-github': 'Zobacz na GitHubie',

  /** The text used in the tooltip shown in the dialog close button */
  'announcement.dialog.close': 'Zamknij',
  /** Aria label to be used in the dialog close button */
  'announcement.dialog.close-label': 'Zamknij dialog',
  /**Text to be used in the tooltip in the button in the studio announcement card */
  'announcement.floating-button.dismiss': 'Zamknij',
  /**Aria label to be used in the floating button in the studio announcement card, to dismiss the card */
  'announcement.floating-button.dismiss-label': 'Odrzuć ogłoszenia',
  /**Aria label to be used in the floating button in the studio announcement card */
  'announcement.floating-button.open-label': 'Otwórz ogłoszenia',

  /** Menu item for deleting the asset */
  'asset-source.asset-list.menu.delete': 'Usuń',
  /** Menu item for showing where a particular asset is used */
  'asset-source.asset-list.menu.show-usage': 'Pokaż użycie',
  /** Header in usage dialog for file assets */
  'asset-source.asset-usage-dialog.header_file': 'Dokumenty używające pliku',
  /** Header in usage dialog for image assets */
  'asset-source.asset-usage-dialog.header_image': 'Dokumenty używające obrazu',
  /** Text shown in usage dialog when loading documents using the selected asset */
  'asset-source.asset-usage-dialog.loading': 'Ładowanie…',
  /** Browse button text */
  'asset-source.browse-button.text': 'Wybierz',
  /** Text for cancel action in delete-asset dialog */
  'asset-source.delete-dialog.action.cancel': 'Anuluj',
  /** Text for "confirm delete" action in delete-asset dialog */
  'asset-source.delete-dialog.action.delete': 'Usuń',
  /** Dialog header for delete-asset dialog when deleting a file */
  'asset-source.delete-dialog.header_file': 'Usuń plik',
  /** Dialog header for delete-asset dialog when deleting an image */
  'asset-source.delete-dialog.header_image': 'Usuń obraz',
  /** Text shown in delete dialog when loading documents using the selected asset */
  'asset-source.delete-dialog.loading': 'Ładowanie…',
  /** Message confirming to delete *named* file */
  'asset-source.delete-dialog.usage-list.confirm-delete-file_named':
    'Zamierzasz usunąć plik <strong>{{filename}}}</strong> oraz jego metadane. Czy jesteś pewien?',
  /** Message confirming to delete *unnamed* file */
  'asset-source.delete-dialog.usage-list.confirm-delete-file_unnamed':
    'Zamierzasz usunąć plik oraz jego metadane. Czy jesteś pewien?',
  /** Message confirming to delete *named* image */
  'asset-source.delete-dialog.usage-list.confirm-delete-image_named':
    'Zamierzasz usunąć obraz <strong>{{filename}}</strong> oraz jego metadane. Czy jesteś pewien?',
  /** Message confirming to delete *unnamed* image */
  'asset-source.delete-dialog.usage-list.confirm-delete-image_unnamed':
    'Zamierzasz usunąć obraz oraz jego metadane. Czy jesteś pewien?',
  /** Alt text showing on image preview in delete asset dialog  */
  'asset-source.delete-dialog.usage-list.image-preview-alt': 'Podgląd obrazu',
  /** Warning message showing when *named* file can't be deleted because it is in use */
  'asset-source.delete-dialog.usage-list.warning-file-is-in-use_named':
    '{{filename}} nie może zostać usunięty, ponieważ jest używany. Aby usunąć ten plik, musisz najpierw usunąć wszystkie jego użycia.',
  /** Warning message showing when *unnamed* file can't be deleted because it is in use */
  'asset-source.delete-dialog.usage-list.warning-file-is-in-use_unnamed':
    'Ten plik nie może zostać usunięty, ponieważ jest używany. Aby go usunąć, musisz najpierw usunąć wszystkie jego użycia.',
  /** Warning message showing when *named* image can't be deleted because it is in use */
  'asset-source.delete-dialog.usage-list.warning-image-is-in-use_named':
    '{{filename}} nie może zostać usunięty, ponieważ jest używany. Aby usunąć ten obraz, musisz najpierw usunąć wszystkie jego użycia.',
  /** Warning message showing when *unnamed* image can't be deleted because it is in use */
  'asset-source.delete-dialog.usage-list.warning-image-is-in-use_unnamed':
    'Ten obraz nie może zostać usunięty, ponieważ jest używany. Aby go usunąć, musisz najpierw usunąć wszystkie jego użycia.',
  /** Text shown when the list of assets only include a specific set of types */
  'asset-source.dialog.accept-message':
    'Pokazuję tylko zasoby akceptowanych typów: <strong>{{acceptTypes}}</strong>',
  /** Select asset dialog cancel-button */
  'asset-source.dialog.button.cancel': 'Anuluj',
  /** Select asset dialog select-button */
  'asset-source.dialog.button.select': 'Wybierz',
  /** Fallback title of the select asset dialog for files, when the input provides none */
  'asset-source.dialog.default-title_file': 'Wybierz plik',
  /** Fallback title of the select asset dialog for images, when the input provides none */
  'asset-source.dialog.default-title_image': 'Wybierz obraz',
  /** Fallback title of the select asset dialog for videos, when the input provides none */
  'asset-source.dialog.default-title_video': 'Wybierz wideo',
  /** Keys shared between both image asset source and file asset source */
  /** Insert asset error */
  'asset-source.dialog.insert-asset-error':
    'Błąd podczas wstawiania zasobu. Więcej informacji w konsoli.',
  /** Toast title shown when the list of assets failed to load */
  'asset-source.dialog.load-error': 'Nie udało się załadować zasobów',
  /** Select asset dialog load more items */
  'asset-source.dialog.load-more': 'Załaduj więcej',
  /** Text shown when selecting a file but there's no files to select from
   * @deprecated no longer in use
   */
  'asset-source.dialog.no-assets_file': 'Brak plików',
  /** Text shown when selecting an image but there's no images to select from
   * @deprecated no longer in use
   */
  'asset-source.dialog.no-assets_image': 'Brak obrazów',
  'asset-source.file.asset-list.action.delete.disabled-cannot-delete-current-file':
    'Nie można usunąć aktualnie wybranego pliku',
  'asset-source.file.asset-list.action.delete.text': 'Usuń',
  'asset-source.file.asset-list.action.delete.title': 'Usuń plik',
  'asset-source.file.asset-list.action.select-file.title': 'Wybierz plik {{filename}}',
  'asset-source.file.asset-list.action.show-usage.title': 'Pokaż użycie',
  'asset-source.file.asset-list.delete-failed': 'Nie udało się usunąć pliku',
  'asset-source.file.asset-list.delete-successful': 'Plik został usunięty',
  'asset-source.file.asset-list.header.date-added': 'Data dodania',
  /** File asset source */
  'asset-source.file.asset-list.header.filename': 'Nazwa pliku',
  'asset-source.file.asset-list.header.size': 'Rozmiar',
  'asset-source.file.asset-list.header.type': 'Typ',
  /** Text displayed on button or menu invoking the file asset source */
  'asset-source.file.title': 'Przesłane pliki',
  'asset-source.image.asset-list.delete-failed': 'Nie udało się usunąć obrazu',
  /** Image asset source */
  'asset-source.image.asset-list.delete-successful': 'Obraz został usunięty',
  /** Text displayed on button or menu invoking the image asset source */
  'asset-source.image.title': 'Przesłane obrazy',
  'asset-source.usage-list.documents-using-file_named_few': undefined, // '{{count}} documents are using file <code>{{filename}}</code>'
  'asset-source.usage-list.documents-using-file_named_many': undefined, // '{{count}} documents are using file <code>{{filename}}</code>'
  /** Built in asset source usage texts */
  'asset-source.usage-list.documents-using-file_named_one':
    'Jeden dokument używa pliku <code>{{filename}}</code>',
  'asset-source.usage-list.documents-using-file_named_other': undefined, // '{{count}} documents are using file <code>{{filename}}</code>'
  /** Text shown in usage dialog for a file asset when there are zero, one or more documents using the *named* file **/
  'asset-source.usage-list.documents-using-file_named_zero':
    'Żaden dokument nie używa pliku <code>{{filename}}</code>',
  'asset-source.usage-list.documents-using-file_unnamed_few': undefined, // '{{count}} documents are using this file'
  'asset-source.usage-list.documents-using-file_unnamed_many': undefined, // '{{count}} documents are using this file'
  'asset-source.usage-list.documents-using-file_unnamed_one': 'Jeden dokument używa tego pliku',
  'asset-source.usage-list.documents-using-file_unnamed_other': undefined, // '{{count}} documents are using this file'
  /** Text shown in usage dialog for a file asset when there are zero, one or more documents using the *unnamed* file **/
  'asset-source.usage-list.documents-using-file_unnamed_zero':
    'Żaden dokument nie używa tego pliku',
  'asset-source.usage-list.documents-using-image_named_few': undefined, // '{{count}} documents are using image <code>{{filename}}</code>'
  'asset-source.usage-list.documents-using-image_named_many': undefined, // '{{count}} documents are using image <code>{{filename}}</code>'
  'asset-source.usage-list.documents-using-image_named_one':
    'Jeden dokument używa obrazu <code>{{filename}}</code>',
  'asset-source.usage-list.documents-using-image_named_other': undefined, // '{{count}} documents are using image <code>{{filename}}</code>'
  /** Text shown in usage dialog for an image asset when there are zero, one or more documents using the *named* image **/
  'asset-source.usage-list.documents-using-image_named_zero':
    'Żaden dokument nie używa obrazu <code>{{filename}}</code>',
  'asset-source.usage-list.documents-using-image_unnamed_few': undefined, // '{{count}} documents are using this image'
  'asset-source.usage-list.documents-using-image_unnamed_many': undefined, // '{{count}} documents are using this image'
  'asset-source.usage-list.documents-using-image_unnamed_one': 'Jeden dokument używa tego obrazu',
  'asset-source.usage-list.documents-using-image_unnamed_other': undefined, // '{{count}} documents are using this image'
  /** Text shown in usage dialog for an image asset when there are zero, one or more documents using the *unnamed* image **/
  'asset-source.usage-list.documents-using-image_unnamed_zero':
    'Żaden dokument nie używa tego obrazu',

  /** Common (all) Asset Source texts. Note that all translation keys starting with 'asset-source.' is for the built in asset source. */
  'asset-sources.common.uploader.upload-failed.description': 'Więcej informacji w konsoli.',
  'asset-sources.common.uploader.upload-failed.title': 'Przesyłanie nieudane',
  /** Warning shown when an uploaded file already exists in the selected asset source */
  'asset-sources.common.warning.file-already-exist.description':
    'Użyto istniejącego pliku znalezionego w tym źródle.',
  'asset-sources.common.warning.file-already-exist.title': "Plik '{{filename}}' już istnieje",
  /** Menu Items for Dataset Asset Source (will be replaced with workspace name by default) */
  'asset-sources.dataset.file.title': 'Pliki przestrzeni roboczej',
  'asset-sources.dataset.image.title': 'Obrazy przestrzeni roboczej',
  /** Accessible label for the button that closes a federated (workbench-brokered) asset source dialog */
  'asset-sources.federated.dialog.close-label': 'Zamknij okno dialogowe',
  /** Error message shown when a federated (workbench-brokered) asset source view fails to load */
  'asset-sources.federated.error.unavailable':
    'Nie udało się załadować tego źródła zasobów. Zamknij okno dialogowe i spróbuj ponownie.',
  /** Error messages for the Media Library Asset Source  */
  'asset-sources.media-library.error.library-could-not-be-resolved':
    'Coś poszło nie tak podczas próby odnalezienia Biblioteki Mediów dla tego projektu.',
  /** Error message shown when no media library has been provisioned for the current organization */
  'asset-sources.media-library.error.no-media-library-provisioned':
    'Nie skonfigurowano biblioteki multimediów dla tej organizacji.',
  /** Menu Items for Media Library Asset Source */
  'asset-sources.media-library.file.title': 'Biblioteka Mediów',
  'asset-sources.media-library.image.title': 'Biblioteka Mediów',
  /** Done button text */
  'asset-sources.media-library.open-in-source-dialog.button.done': 'Gotowe',
  /** Select new asset button text with target title */
  'asset-sources.media-library.open-in-source-dialog.button.select-new-asset':
    'Wybierz nowy zasób dla “{{targetTitle}}”',
  'asset-sources.media-library.open-in-source-dialog.button.select-new-asset-fallback':
    'Wybierz nowy zasób',
  /** Title for the open in source dialog */
  'asset-sources.media-library.open-in-source-dialog.title': 'Edytuj zasób',
  /** Fallback title of the Media Library select dialog for files, when the input provides none */
  'asset-sources.media-library.select-dialog.title_file': 'Wybieranie pliku dla: {{targetTitle}}',
  /** Fallback title of the Media Library select dialog for images, when the input provides none */
  'asset-sources.media-library.select-dialog.title_image': 'Wybieranie obrazu dla: {{targetTitle}}',
  /** Fallback title of the Media Library select dialog for videos, when the input provides none */
  'asset-sources.media-library.select-dialog.title_video': 'Wybieranie wideo dla: {{targetTitle}}',
  /** Title for the upload dialog (component mode) */
  'asset-sources.media-library.upload-dialog.title': 'Prześlij do Media Library',

  /** Banner shown on a document when the selected release has been archived */
  'banners.archived-release-banner.text':
    "Release '<strong>{{title}}</strong>' został zarchiwizowany.",
  /** Label when a release has been deleted by a different user */
  'banners.deleted-bundle-banner.text': "Wydanie '<strong>{{title}}</strong>' zostało usunięte.",

  /** Action message for navigating to next month */
  'calendar.action.go-to-next-month': 'Przejdź do następnego miesiąca',
  /** Action message for navigating to next year */
  'calendar.action.go-to-next-year': 'Przejdź do następnego roku',
  /** Action message for navigating to previous month */
  'calendar.action.go-to-previous-month': 'Idź do poprzedniego miesiąca',
  /** Action message for navigating to previous year */
  'calendar.action.go-to-previous-year': 'Idź do poprzedniego roku',
  'calendar.action.go-to-today': 'Dzisiaj',
  'calendar.action.go-to-today-aria-label': 'Idź do dzisiaj',
  'calendar.action.go-to-tomorrow': 'Jutro',
  'calendar.action.go-to-yesterday': 'Wczoraj',
  /** Label for switch that controls whether or not to include time in given timestamp */
  'calendar.action.include-time-label': 'Uwzględnij czas',
  /** Action message for selecting the time */
  'calendar.action.select-time': 'Wybierz czas',
  /** Action message for setting to the current time */
  'calendar.action.set-to-current-time': 'Ustaw na aktualny czas',
  /** Label for selecting an hour preset. Receives a `time` param as a string on hh:mm format and a `date` param as a Date instance denoting the preset date */
  'calendar.action.set-to-time-preset': '{{time}} w dniu {{date, datetime}}',
  /** Aria label for button to open date picker */
  'calendar.button.aria-label': 'Otwórz kalendarz',
  /** Tooltip content for button to open datetime input */
  'calendar.button.tooltip-text': 'Wybierz datę',
  /** Error message displayed in calendar when entered date is not the correct format */
  'calendar.error.must-be-in-format': 'Musisz użyć formatu <Emphasis>{{exampleDate}}</Emphasis>',
  /** Month name for April */
  'calendar.month-names.april': 'Kwiecień',
  /** Month name for August */
  'calendar.month-names.august': 'Sierpień',
  /** Month name for December */
  'calendar.month-names.december': 'Grudzień',
  /** Month name for February */
  'calendar.month-names.february': 'Luty',
  /** Month name for January */
  'calendar.month-names.january': 'Styczeń',
  /** Month name for July */
  'calendar.month-names.july': 'Lipiec',
  /** Month name for June */
  'calendar.month-names.june': 'Czerwiec',
  /** Month name for March */
  'calendar.month-names.march': 'Marzec',
  /** Month name for May */
  'calendar.month-names.may': 'Maj',
  /** Month name for November */
  'calendar.month-names.november': 'Listopad',
  /** Month name for October */
  'calendar.month-names.october': 'Październik',
  /** Month name for September */
  'calendar.month-names.september': 'Wrzesień',
  /** Short weekday name for Friday */
  'calendar.weekday-names.short.friday': 'Pt',
  /** Short weekday name for Monday */
  'calendar.weekday-names.short.monday': 'Pon',
  /** Short weekday name for Saturdayday */
  'calendar.weekday-names.short.saturday': 'Sob',
  /** Short weekday name for Sunday */
  'calendar.weekday-names.short.sunday': 'Niedz',
  /** Short weekday name for Thursday */
  'calendar.weekday-names.short.thursday': 'Czw',
  /** Short weekday name for Tuesday */
  'calendar.weekday-names.short.tuesday': 'Wt',
  /** Short weekday name for Wednesday */
  'calendar.weekday-names.short.wednesday': 'Śr',

  /** Label for the close button label in Review Changes pane */
  'changes.action.close-label': 'Zamknij przegląd zmian',
  /** Cancel label for revert button prompt action */
  'changes.action.revert-all-cancel': 'Anuluj',
  /** Revert all confirm label for revert button action - used on prompt button + review changes pane */
  'changes.action.revert-all-confirm': 'Cofnij wszystko',
  /** Prompt for reverting all changes in document in Review Changes pane. Includes a count of changes. */
  'changes.action.revert-all-description': undefined, // 'Are you sure you want to revert all {{count}} changes?'
  /** Revert for confirming revert (plural) label for field change action */
  'changes.action.revert-changes-confirm-change_few': undefined, // 'Revert changes'
  /** Revert for confirming revert (plural) label for field change action */
  'changes.action.revert-changes-confirm-change_many': undefined, // 'Revert changes'
  /** Prompt for confirming revert change (singular) label for field change action */
  'changes.action.revert-changes-confirm-change_one': 'Cofnij zmianę',
  /** Revert for confirming revert (plural) label for field change action */
  'changes.action.revert-changes-confirm-change_other': undefined, // 'Revert changes'
  /** Prompt for reverting changes for a field change */
  'changes.action.revert-changes-description': 'Czy na pewno chcesz cofnąć zmiany?',
  /** Prompt for reverting changes for a field change */
  'changes.action.revert-changes-description_few': undefined, // 'Are you sure you want to revert the changes?'
  /** Prompt for reverting changes for a field change */
  'changes.action.revert-changes-description_many': undefined, // 'Are you sure you want to revert the changes?'
  /** Prompt for reverting changes for a group change, eg multiple changes */
  'changes.action.revert-changes-description_one': 'Czy na pewno chcesz cofnąć zmianę?',
  /** Label for when the action of the change was to set something that was previously empty, eg a field was given a value, an array item was added, an asset was selected or similar */
  'changes.added-label': 'Dodano',
  /** Array diff: An item was added in a given position (`{{position}}`) */
  'changes.array.item-added-in-position': 'Dodano na pozycji {{position}}',
  'changes.array.item-moved_down_few': undefined, // 'Moved {{count}} positions down'
  'changes.array.item-moved_down_many': undefined, // 'Moved {{count}} positions down'
  'changes.array.item-moved_down_one': 'Przesunięto o {{count}} pozycję w dół',
  'changes.array.item-moved_down_other': undefined, // 'Moved {{count}} positions down'
  'changes.array.item-moved_up_few': undefined, // 'Moved {{count}} positions up'
  'changes.array.item-moved_up_many': undefined, // 'Moved {{count}} positions up'
  /**
   * Array diff: An item was moved within the array.
   * Receives `{{count}}` representing number of positions it moved.
   * Context is the direction of the move, either `up` or `down`.
   */
  'changes.array.item-moved_up_one': 'Przesunięto o {{count}} pozycję w górę',
  'changes.array.item-moved_up_other': undefined, // 'Moved {{count}} positions up'
  /** Array diff: An item was removed from a given position (`{{position}}`) */
  'changes.array.item-removed-from-position': 'Usunięto z pozycji {{position}}',
  /** Accessibility label for the "change bar" shown when there are edits on a field-level */
  'changes.change-bar.aria-label': 'Przegląd zmian',
  /** Label for when the action of the change was _not_ an add/remove, eg a text field changed value, an image was changed from one asset to another or similar */
  'changes.changed-label': 'Zmieniono',
  /** Label and text for tooltip that indicates the authors of the changes */
  'changes.changes-by-author': 'Zmiany przez',
  /** Additional text shown in development mode when a diff component crashes during rendering */
  'changes.error-boundary.developer-info':
    'Sprawdź konsolę deweloperską, aby uzyskać więcej informacji',
  /** Text shown when a diff component crashes during rendering, triggering the error boundary */
  'changes.error-boundary.title': 'Renderowanie zmian w tym polu spowodowało błąd',
  'changes.error-description': 'Nie możemy załadować zmian dla tego dokumentu.',
  /** Error title when changes could not be loaded */
  'changes.error-title': 'Coś poszło nie tak',
  /** Error message shown when the value of a field is not the expected one */
  'changes.error.incorrect-type-message':
    'Błąd wartości: Wartość jest typu "<code>{{actualType}}</code>", oczekiwano "<code>{{expectedType}}</code>"',
  /** File diff: Fallback title for the meta info section when there is no original filename to use  */
  'changes.file.meta-info-fallback-title': 'Bez tytułu',
  /** The base-variant mark's tooltip, before the chips naming the base variant and the compared version: "Differs from [Default] [Draft]" */
  'changes.from-base-variant.differs-from': 'Różni się od',
  /** The label displayed to indicate a document's value is different to its base variant. */
  'changes.from-base-variant.label': 'Zmieniono w stosunku do wariantu bazowego',
  /** In the comparison view, the field mark's tooltip chip naming the version the field is compared with: "Differs from [Reference]" */
  'changes.from-reference.reference': 'Wersja bazowa',
  /** Image diff: Text shown in tooltip when hovering hotspot that has changed in diff view */
  'changes.image.crop-changed': 'Zmieniono kadrowanie',
  /** Image diff: Text shown if the previous image asset was deleted (shouldn't theoretically happen) */
  'changes.image.deleted': 'Obraz usunięty',
  /** Image diff: Text shown if the image failed to be loaded when previewing it */
  'changes.image.error-loading-image': 'Błąd ładowania obrazu',
  /** Image diff: Text shown in tooltip when hovering hotspot that has changed in diff view */
  'changes.image.hotspot-changed': 'Zmieniono hotspot',
  /** Image diff: Fallback title for the meta info section when there is no original filename to use  */
  'changes.image.meta-info-fallback-title': 'Bez tytułu',
  /** Image diff: Text shown if no asset has been set for the field (but has metadata changes) */
  'changes.image.no-asset-set': 'Obraz nie ustawiony',
  /** Image diff: Text shown when the from/to state has/had no image */
  'changes.image.no-image-placeholder': '(brak obrazu)',
  /** Label for the "from" value in the change inspector */
  'changes.inspector.from-label': 'Od',
  /** Label for the "meta" (field path, action etc) information in the change inspector */
  'changes.inspector.meta-label': 'Meta',
  /** Label for the "to" value in the change inspector */
  'changes.inspector.to-label': 'Do',
  /** Loading author of change in the differences tooltip in the review changes pane */
  'changes.loading-author': 'Ładowanie…',
  /** Loading changes in Review Changes Pane */
  'changes.loading-changes': 'Ładowanie zmian…',
  /** Error message shown when the document revision could not be found */
  'changes.missing-since-document-error':
    'Nie udało się znaleźć wersji dokumentu o id: <code>{{revisionId}}</code>, z którą próbujesz porównać. <Break/> Jest to prawdopodobnie spowodowane polityką przechowywania historii Twojego planu. <Break/> Proszę wybrać inną pozycję <strong>Od</strong>.',
  /** No Changes description in the Review Changes pane */
  'changes.no-changes-description':
    'Edytuj dokument lub wybierz starszą wersję na osi czasu, aby zobaczyć listę zmian w tym panelu.',
  /** No Changes title in the Review Changes pane */
  'changes.no-changes-title': 'Nie ma zmian',
  'changes.not-selectable': 'Nie można wybrać tego zdarzenia',
  /** Portable Text diff: An annotation was added */
  'changes.portable-text.annotation_added': 'Dodano adnotację',
  /** Portable Text diff: An annotation was changed */
  'changes.portable-text.annotation_changed': 'Zmieniono adnotację',
  /** Portable Text diff: An annotation was removed */
  'changes.portable-text.annotation_removed': 'Usunięto adnotację',
  /** Portable Text diff: An annotation was left unchanged */
  'changes.portable-text.annotation_unchanged': 'Adnotacja bez zmian',
  /** Portable Text diff: A block changed from one style to another (eg `normal` to `h1` or similar) */
  'changes.portable-text.block-style-changed':
    'Zmieniono styl bloku z "{{fromStyle}}" na "{{toStyle}}"',
  /** Portable Text diff: Change formatting of text (setting/unsetting marks, eg bold/italic etc) */
  'changes.portable-text.changed-formatting': 'Zmieniono formatowanie',
  /** Portable Text diff: An empty inline object is part of a change */
  'changes.portable-text.empty-inline-object': 'Pusty {{inlineObjectType}}',
  /** Portable Text diff: An empty object is the result of adding/removing an annotation */
  'changes.portable-text.empty-object-annotation': 'Pusta {{annotationType}}',
  /** Portable Text diff: Added a block containing no text (eg empty block) */
  'changes.portable-text.empty-text_added': 'Dodano pusty tekst',
  /** Portable Text diff: Changed a block that contained no text (eg empty block) */
  'changes.portable-text.empty-text_changed': 'Zmieniono pusty tekst',
  /** Portable Text diff: Removed a block containing no text (eg empty block) */
  'changes.portable-text.empty-text_removed': 'Usunięto pusty tekst',
  /** Portable Text diff: An inline object was added */
  'changes.portable-text.inline-object_added': 'Dodano obiekt w linii',
  /** Portable Text diff: An inline object was changed */
  'changes.portable-text.inline-object_changed': 'Zmieniony obiekt w tekście',
  /** Portable Text diff: An inline object was removed */
  'changes.portable-text.inline-object_removed': 'Usunięty obiekt w tekście',
  /** Portable Text diff: An inline object was left unchanged */
  'changes.portable-text.inline-object_unchanged': 'Niezmieniony obiekt w tekście',
  /** Portable Text diff: Added a chunk of text */
  'changes.portable-text.text_added': 'Dodany tekst',
  /** Portable Text diff: Removed a chunk of text */
  'changes.portable-text.text_removed': 'Usunięty tekst',
  /** Portable Text diff: Annotation has an unknown schema type */
  'changes.portable-text.unknown-annotation-schema-type': 'Nieznany typ schematu adnotacji',
  /** Portable Text diff: Inline object has an unknown schema type */
  'changes.portable-text.unknown-inline-object-schema-type':
    'Nieznany typ schematu obiektu w tekście',
  /** Label for when the action of the change was a removal, eg a field was cleared, an array item was removed, an asset was deselected or similar */
  'changes.removed-label': 'Usunięte',
  /** Same Revision Selected description in the Review Changes pane */
  'changes.same-revision-selected-description':
    'Wybrano tę samą wersję jako <strong>od</strong> i <strong>do</strong>. Wybierz różne wersje, aby porównać zmiany między nimi.',
  /** Same Revision Selected title in the Review Changes pane */
  'changes.same-revision-selected-title': 'Wybrano tę samą wersję',
  /** Title for the Review Changes pane */
  'changes.title': 'Przejrzyj zmiany',
  /** Shown above raw JSON diff for document fields that are not defined in the schema */
  'changes.unknown-schema-field.description':
    'To pole nie jest zdefiniowane w schemacie. Wartości są wyświetlane jako JSON.',
  /**The title that will be shown in the badge inside the events when the item is a draft */
  'changes.versions.draft': 'Szkic',

  /** --- Common components --- */
  /** Tooltip text for context menu buttons */
  'common.context-menu-button.tooltip': 'Pokaż więcej',
  /** Default text for dialog cancel button */
  'common.dialog.cancel-button.text': 'Anuluj',
  /** Default text for dialog confirm button */
  'common.dialog.confirm-button.text': 'Potwierdź',
  /** Default text in shared error text */
  'common.error': 'Błąd',
  /** Default text in shared loader text / spinner lockup */
  'common.loading': 'Ładowanie',
  /** The description of the reconnecting toast, explaining why documents can't be edited */
  'common.reconnecting.toast.description':
    'Dokumenty są tylko do odczytu do czasu przywrócenia połączenia.',
  /** The title of the reconnecting toast */
  'common.reconnecting.toast.title': 'Próba połączenia…',

  /** Tooltip when a variant has more than one condition that is not in the configured list. */
  'conditions.mismatch.multiple':
    'Ten wariant używa warunków, które nie są już skonfigurowane. Edytuj wariant, aby to naprawić.',
  /** Tooltip when a stored condition key is not in the configured list. */
  'conditions.mismatch.unknown-key':
    'Warunku "{{key}}" nie ma na skonfigurowanej liście. Edytuj wariant, aby to naprawić.',
  /** Tooltip when a stored condition value is not in the configured list for that key. */
  'conditions.mismatch.unknown-value':
    'Wartość "{{value}}" jest nieprawidłowa dla "{{key}}". Edytuj wariant, aby to naprawić.',

  /** --- Configuration issues --- */
  /** Default label text on configuration issues button */
  'configuration-issues.button.label': 'Problemy z konfiguracją',
  /** Tooltip displayed on configuration issues button */
  'configuration-issues.button.tooltip': 'Znaleziono problemy z konfiguracją',

  /** The name of Content Agent, the product. */
  'content-agent': 'Content Agent',

  /** --- Content Variants open beta feedback --- */
  /** The label and tooltip for the icons that open the Content Variants feedback dialog */
  'content-variants.feedback.action': 'Wyślij opinię do Sanity',
  /** The question in the Content Variants feedback dialog that asks how easy the feature is to use */
  'content-variants.feedback.sentiment-label':
    'Jak łatwe lub trudne jest tworzenie wersji i wariantów dokumentów oraz zarządzanie nimi?',
  /** The title of the Content Variants feedback dialog */
  'content-variants.feedback.title': 'Podziel się z Sanity opinią o wersjach i wariantach',

  /** The fallback title for an ordering menu item if no localized titles are provided. */
  'default-menu-item.fallback-title': 'Sortuj według {{title}}',

  /** Title for the default ordering/SortOrder if no orderings are provided and the caption field is found */
  'default-orderings.caption': 'Sortuj według Podpisu',
  /** Title for the default ordering/SortOrder if no orderings are provided and the description field is found */
  'default-orderings.description': 'Sortuj według Opisu',
  /** Title for the default ordering/SortOrder if no orderings are provided and the header field is found */
  'default-orderings.header': 'Sortuj według Nagłówka',
  /** Title for the default ordering/SortOrder if no orderings are provided and the heading field is found */
  'default-orderings.heading': 'Sortuj według Nagłówka',
  /** Title for the default ordering/SortOrder if no orderings are provided and the label field is found */
  'default-orderings.label': 'Sortuj według Etykiety',
  /** Title for the default ordering/SortOrder if no orderings are provided and the name field is found */
  'default-orderings.name': 'Sortuj według Nazwy',
  /** Title for the default ordering/SortOrder if no orderings are provided and the title field is found */
  'default-orderings.title': 'Sortuj według Tytułu',

  /** Toast shown when the command that registers a self-hosted studio is copied */
  'deploy-studio-command.copied': 'Skopiowano polecenie',
  /** Button that copies the command that registers a self-hosted studio */
  'deploy-studio-command.copy': 'Kopiuj polecenie',
  /** Toast shown when the command that registers a self-hosted studio fails to copy */
  'deploy-studio-command.copy-failed': 'Nie udało się skopiować polecenia',
  /** Description of the toast shown when the command that registers a self-hosted studio fails to copy */
  'deploy-studio-command.copy-failed.description': 'Zaznacz polecenie i skopiuj je samodzielnie.',

  /** Menu item that opens Studio diagnostics */
  'diagnostics.menu-item': 'Diagnostyka',

  /** Label for action that closes divergence inspector */
  'divergence.action.close.label': 'Zamknij',
  /** Label for action that marks divergence as resolved */
  'divergence.action.markResolved.label': 'Ignoruj',
  /** Label for action that moves inspector to the next divergence in the document */
  'divergence.action.next.label': 'Następny',
  /** Label for action that moves inspector to the previous divergence in the document */
  'divergence.action.previous.label': 'Poprzedni',
  /** Label for action that replaces the node's value in the current version with its latest value in the upstream version */
  'divergence.action.takeFromUpstream.label': 'Kopiuj z bazy',
  /** Verb to describe the node's value changed */
  'divergence.effect.changed': 'zmieniono',
  /** Summary of the change that occurred */
  'divergence.effect.summary': '{{title}} {{effect}} w wersji {{versionName}}',
  /** Description of the position of the current divergence being inspected, compared to the total count of divergences */
  'divergence.pagination': undefined, // '{{position}} of {{count}}'
  /** Label for divergences in multiple nodes */
  'divergence.unresolved-divergence_few': undefined, // '{{count}} unresolved changes in {{versionName}} version'
  /** Label for divergences in multiple nodes */
  'divergence.unresolved-divergence_many': undefined, // '{{count}} unresolved changes in {{versionName}} version'
  /** Label for divergence in a single node */
  'divergence.unresolved-divergence_one': 'Nierozwiązana zmiana w wersji {{versionName}}',
  /** Label for divergences in multiple nodes */
  'divergence.unresolved-divergence_other': undefined, // '{{count}} unresolved changes in {{versionName}} version'

  /** --- Document inventory --- */
  /** The label for the button that opens the document group inventory */
  'document-group-inventory.action.manage-versions': 'Zarządzaj wersjami',
  /**
   * The label used in the feedback dialog asking how easy the document group inventory is to use
   * @deprecated no longer in use
   */
  'document-group-inventory.feedback.sentiment-label':
    'Jak łatwa lub trudna jest w użyciu nowa wersja inwentarza?',
  /** The question in the version inventory's feedback dialog in a studio without Content Variants */
  'document-group-inventory.feedback.versions-sentiment-label':
    'Jak łatwe lub trudne jest tworzenie wersji dokumentów i zarządzanie nimi?',
  /** The title of the version inventory's feedback dialog in a studio without Content Variants */
  'document-group-inventory.feedback.versions-title': 'Podziel się z Sanity opinią o wersjach',
  /** The label for the input that filters the variants in the document group inventory */
  'document-group-inventory.filter-string.label': 'Filtruj {{subject}}',
  /** The title of the document group inventory panel, in its header */
  'document-group-inventory.panel-title': 'Spis dokumentów',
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
  'document-group-inventory.viewing-item-label': 'wyświetlanie',

  /** --- Document group --- */
  /** The label given to a document group's base variant */
  'document-group.base-variant': 'Wszyscy użytkownicy (domyślnie)',
  /** The button in the inventory's action bar that clears the selection */
  'document-group.clear-selection': 'Wyczyść',
  /** The text of the actions that open the variant creation form and confirm the creation */
  'document-group.create-variant': 'Utwórz wariant',
  /**
   * Describes the variant creation form's picker for the version the new variant starts from
   * @deprecated no longer in use
   */
  'document-group.create-variant.base-description': 'Od czego się zaczyna',
  /**
   * The label of the variant creation form's picker for the version the new variant starts from
   * @deprecated no longer in use
   */
  'document-group.create-variant.base-label': 'Dokument',
  /** An option of the variant creation form's picker for the version to start from, while Content Variants is switched on: the version's variant and the draft, release or published bundle it is in */
  'document-group.create-variant.base-option': '{{variantName}} · {{bundleName}}',
  /**
   * The default option of the variant creation form's picker for the version to start from, listed first: the version nearest to the picked variant and target, resolved when the version is created
   * @deprecated no longer in use
   */
  'document-group.create-variant.base-option-nearest': 'Najbliższa wersja',
  /** The text of the button that closes the variant creation form without creating anything */
  'document-group.create-variant.cancel-button.text': 'Anuluj',
  /**
   * The text of the button that creates the variant picked in the variant creation form
   * @deprecated no longer in use: the form's confirm button reads `document-group.create-variant`
   */
  'document-group.create-variant.confirm': 'Utwórz wariant',
  /** The header of the variant creation form. `<DocumentTitle/>` is the title of the document the variant is created for */
  'document-group.create-variant.description': 'Nowy wariant dokumentu <DocumentTitle/>',
  /** Placeholder of the filter input in the variant creation form's pickers */
  'document-group.create-variant.filter-placeholder': 'Szukaj…',
  /** The tooltip of the info button after the "Start from" title in the variant creation form: what the new version copies */
  'document-group.create-variant.form.base-info':
    'Wybierz wersję do skopiowania, a następnie zmień tylko to, co ma się różnić',
  /** The accessible name of the info button after the "Start from" title in the variant creation form */
  'document-group.create-variant.form.base-info-label': 'Informacje o opcji Zacznij od',
  /** The title of the variant creation form's picker for the version the new variant starts from */
  'document-group.create-variant.form.base-label': 'Zacznij od',
  /** The second line of the Drafts row in the variant creation form's "Add to" picker when the picked variant already has a draft, so Drafts cannot be picked */
  'document-group.create-variant.form.drafts-taken': 'Ma już wersję roboczą',
  /** The second line of the Published row in the variant creation form's "Add to" picker (a workspace with drafts off) when the picked variant is already published, so Published cannot be picked */
  'document-group.create-variant.form.published-taken': 'Już opublikowano',
  /** The hint of the variant creation form's picker for the draft or release, shown while nothing is picked */
  'document-group.create-variant.form.target-hint': 'Wybierz, gdzie ma trafić',
  /** The tooltip of the info button after the "Add to" title in the variant creation form: where the new version goes and when it is published */
  'document-group.create-variant.form.target-info':
    'Wersja robocza lub release, do którego dołącza ta wersja',
  /** The accessible name of the info button after the "Add to" title in the variant creation form */
  'document-group.create-variant.form.target-info-label': 'Informacje o opcji Dodaj do',
  /** The tooltip of the info button after the "Add to" title in a studio with content releases off */
  'document-group.create-variant.form.target-info-no-releases':
    'Wersja robocza, do której dołącza ta wersja',
  /** The tooltip of the info button after the "Add to" title in a studio with drafts off, where the new version is published */
  'document-group.create-variant.form.target-info-published':
    'Opublikowana lub release, do którego dołącza ta wersja',
  /** The tooltip of the info button after the "Add to" title in a studio with drafts and content releases off */
  'document-group.create-variant.form.target-info-published-no-releases':
    'Ta wersja jest opublikowana',
  /** The title of the variant creation form's picker for the draft or release to create the variant in */
  'document-group.create-variant.form.target-label': 'Dodaj do',
  /** The hint of the variant creation form's picker for the variant definition, shown while nothing is picked */
  'document-group.create-variant.form.variant-hint': 'Wybierz, kto to zobaczy',
  /** The tooltip of the info button after the "Variant" title in the variant creation form: who sees the new version */
  'document-group.create-variant.form.variant-info':
    'Odbiorcy, dla których przeznaczona jest ta wersja',
  /** The accessible name of the info button after the "Variant" title in the variant creation form */
  'document-group.create-variant.form.variant-info-label': 'Informacje o wariancie',
  /**
   * Describes the variant creation form's picker for the draft or release to create the variant in
   * @deprecated no longer in use
   */
  'document-group.create-variant.target-description': 'Gdzie się znajduje',
  /**
   * The label of the variant creation form's picker for the draft or release to create the variant in
   * @deprecated no longer in use
   */
  'document-group.create-variant.target-label': 'Cel',
  /**
   * Describes the variant creation form's picker for the variant definition to create
   * @deprecated no longer in use
   */
  'document-group.create-variant.variant-description': 'Kto widzi ten wariant',
  /** The label of the variant creation form's picker for the variant definition to create */
  'document-group.create-variant.variant-label': 'Wariant',
  /** The text in the "Cancel" button in the confirm delete dialog that cancels the action */
  'document-group.delete.cancel-button.text': 'Anuluj',
  /** Used in `document-group.delete.cdr-summary.title` */
  'document-group.delete.cdr-summary.document-count_few': undefined, // '{{count}} documents'
  /** Used in `document-group.delete.cdr-summary.title` */
  'document-group.delete.cdr-summary.document-count_many': undefined, // '{{count}} documents'
  /** Used in `document-group.delete.cdr-summary.title` */
  'document-group.delete.cdr-summary.document-count_one': '1 dokument',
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
  'document-group.delete.cdr-summary.subtitle_unavailable_one': 'Niedostępny dataset',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'document-group.delete.cdr-summary.subtitle_unavailable_other': undefined, // 'Unavailable datasets'
  /** The text that appears in the title `<summary>` that includes the list of CDRs (plural) */
  'document-group.delete.cdr-summary.title_few': undefined, // '{{documentCount}} in {{count}} datasets'
  /** The text that appears in the title `<summary>` that includes the list of CDRs (plural) */
  'document-group.delete.cdr-summary.title_many': undefined, // '{{documentCount}} in {{count}} datasets'
  /** The text that appears in the title `<summary>` that includes the list of CDRs (singular) */
  'document-group.delete.cdr-summary.title_one': '{{documentCount}} w innym dataset',
  /** The text that appears in the title `<summary>` that includes the list of CDRs (plural) */
  'document-group.delete.cdr-summary.title_other': undefined, // '{{documentCount}} in {{count}} datasets'
  /** Appears when hovering over the copy button to copy */
  'document-group.delete.cdr-table.copy-id-button.tooltip': 'Kopiuj ID do schowka',
  /** The header for the dataset column in the list of cross-dataset references found */
  'document-group.delete.cdr-table.dataset.label': 'Dataset',
  /** The header for the document ID column in the list of cross-dataset references found */
  'document-group.delete.cdr-table.document-id.label': 'ID dokumentu',
  /** The toast title when the copy button has been clicked but copying failed */
  'document-group.delete.cdr-table.id-copied-toast.title-failed':
    'Nie udało się skopiować ID dokumentu',
  /** The header for the project ID column in the list of cross-dataset references found */
  'document-group.delete.cdr-table.project-id.label': 'ID projektu',
  /** The label given to the delete action */
  'document-group.delete.confirm-button.text': 'Usuń',
  /** The message shown after deletion fails */
  'document-group.delete.error.message':
    'Wystąpił błąd podczas próby usunięcia tego dokumentu. Zazwyczaj oznacza to, że istnieją inne dokumenty, które się do niego odwołują.',
  /** Shown if there are references to other documents but the user does not have the permission to see the relevant document IDs */
  'document-group.delete.other-reference-count.title_few': undefined, // '{{count}} other references not shown'
  /** Shown if there are references to other documents but the user does not have the permission to see the relevant document IDs */
  'document-group.delete.other-reference-count.title_many': undefined, // '{{count}} other references not shown'
  /** Shown if there are references to other documents but the user does not have the permission to see the relevant document IDs */
  'document-group.delete.other-reference-count.title_one': '1 inne odwołanie nie jest wyświetlane',
  /** Shown if there are references to other documents but the user does not have the permission to see the relevant document IDs */
  'document-group.delete.other-reference-count.title_other': undefined, // '{{count}} other references not shown'
  /** Text in the tooltip of this component if hovering over the info icon */
  'document-group.delete.other-reference-count.tooltip':
    'Nie możemy wyświetlić metadanych dla tych odwołań z powodu brakującego tokenu dostępu dla powiązanych datasets.',
  /** Appears when unable to render a document preview in the referring document list */
  'document-group.delete.preview-item.preview-unavailable.subtitle': 'ID: {{documentId}}',
  /** Appears when unable to render a document preview in the referring document list */
  'document-group.delete.preview-item.preview-unavailable.title': 'Podgląd niedostępny',
  /** Tells the user the count of how many other referring documents there are before listing them. (plural) */
  'document-group.delete.referring-document-count.text_few': undefined, // '{{count}} documents refer to “<DocumentTitle/>”'
  /** Tells the user the count of how many other referring documents there are before listing them. (plural) */
  'document-group.delete.referring-document-count.text_many': undefined, // '{{count}} documents refer to “<DocumentTitle/>”'
  /** Tells the user the count of how many other referring documents there are before listing them. (singular) */
  'document-group.delete.referring-document-count.text_one':
    '1 dokument odwołuje się do „<DocumentTitle/>"',
  /** Tells the user the count of how many other referring documents there are before listing them. (plural) */
  'document-group.delete.referring-document-count.text_other': undefined, // '{{count}} documents refer to “<DocumentTitle/>”'
  /** Describes the list of documents that refer to the one trying to be deleted (delete) */
  'document-group.delete.referring-documents-descriptor.text':
    'Możliwe, że nie będziesz w stanie usunąć „<DocumentTitle/>", ponieważ następujące dokumenty się do niego odwołują:',
  /** Header of the delete dialog. `count` controls pluralization; `subject` is a translated noun (see `document-group.subject.*`) (plural) */
  'document-group.delete.title_few': undefined, // 'Delete {{count}} {{subject}}'
  /** Header of the delete dialog. `count` controls pluralization; `subject` is a translated noun (see `document-group.subject.*`) (plural) */
  'document-group.delete.title_many': undefined, // 'Delete {{count}} {{subject}}'
  /** Header of the delete dialog. `count` controls pluralization; `subject` is a translated noun (see `document-group.subject.*`) (singular) */
  'document-group.delete.title_one': 'Usuń {{count}} {{subject}}',
  /** Header of the delete dialog. `count` controls pluralization; `subject` is a translated noun (see `document-group.subject.*`) (plural) */
  'document-group.delete.title_other': undefined, // 'Delete {{count}} {{subject}}'
  /** The label for the action that clears every selected variant in the document group inventory */
  'document-group.deselect-all': 'Odznacz wszystko',
  /** An audience row in the versions flyout, detail: when the audience was last edited, for one that was never published ("edited 2 hr ago") */
  'document-group.flyout.audience.detail.edited': 'edytowano {{date}}',
  /** An audience row in the versions flyout, detail: the unscheduled release the audience is waiting in, for one that was never published */
  'document-group.flyout.audience.detail.in-release': 'w {{releaseTitle}}',
  /** An audience row in the versions flyout, detail: how many other releases the audience is in (plural) */
  'document-group.flyout.audience.detail.more-releases_few': undefined, // '+{{count}} releases'
  /** An audience row in the versions flyout, detail: how many other releases the audience is in (plural) */
  'document-group.flyout.audience.detail.more-releases_many': undefined, // '+{{count}} releases'
  /** An audience row in the versions flyout, detail: how many other releases the audience is in (singular) */
  'document-group.flyout.audience.detail.more-releases_one': '+{{count}} release',
  /** An audience row in the versions flyout, detail: how many other releases the audience is in (plural) */
  'document-group.flyout.audience.detail.more-releases_other': undefined, // '+{{count}} releases'
  /** An audience row in the versions flyout, detail: the release the audience is waiting in has no publish time */
  'document-group.flyout.audience.detail.no-date-set': 'brak ustawionej daty',
  /** An audience row in the versions flyout, detail: the audience also has a draft, which does not go out with the scheduled release */
  'document-group.flyout.audience.detail.unpublished-edits': 'nieopublikowane zmiany',
  /** An audience row in the versions flyout, lead: the audience was never published and goes live for the first time when a scheduled release publishes. `date` is the release's publish time */
  'document-group.flyout.audience.lead.first-publish-scheduled':
    'Pierwsza publikacja zaplanowana na {{date}}',
  /** An audience row in the versions flyout, lead: nothing is live for this audience yet */
  'document-group.flyout.audience.lead.not-published-yet': 'Jeszcze nie opublikowano',
  /** An audience row in the versions flyout, lead: published, nothing pending. `date` is a relative time ("3 wk ago") */
  'document-group.flyout.audience.lead.published': 'Opublikowano {{date}}',
  /** An audience row in the versions flyout, lead: a draft that is not published yet */
  'document-group.flyout.audience.lead.unpublished-edits': 'Nieopublikowane zmiany',
  /** An audience row in the versions flyout, lead: what is published changes when a scheduled release publishes. `date` is the release's publish time */
  'document-group.flyout.audience.lead.update-scheduled': 'Aktualizacja zaplanowana na {{date}}',
  /** An audience row in the versions flyout, lead: a published audience has an update in a release with no publish time */
  'document-group.flyout.audience.lead.update-waiting': 'Aktualizacja czeka w {{releaseTitle}}',
  /** An audience row in the versions flyout, lead: a scheduled release with this audience in it has gone out. `date` is a relative time ("2 hr ago") */
  'document-group.flyout.audience.lead.updated': 'Zaktualizowano {{date}}',
  /** Tooltip and accessible name of the avatars on a row of the versions flyout: one person is editing that audience */
  'document-group.flyout.avatars.one': '{{displayName}} edytuje',
  /** Tooltip and accessible name of the avatars on a row of the versions flyout: more than one person is editing that audience. `count` is the number of other people (plural) */
  'document-group.flyout.avatars.other_few': undefined, // '{{displayName}} and {{count}} others are editing'
  /** Tooltip and accessible name of the avatars on a row of the versions flyout: more than one person is editing that audience. `count` is the number of other people (plural) */
  'document-group.flyout.avatars.other_many': undefined, // '{{displayName}} and {{count}} others are editing'
  /** Tooltip and accessible name of the avatars on a row of the versions flyout: more than one person is editing that audience. `count` is the number of other people (singular) */
  'document-group.flyout.avatars.other_one': '{{displayName}} i {{count}} inna osoba edytują',
  /** Tooltip and accessible name of the avatars on a row of the versions flyout: more than one person is editing that audience. `count` is the number of other people (plural) */
  'document-group.flyout.avatars.other_other': undefined, // '{{displayName}} and {{count}} others are editing'
  /** The count at the end of the versions flyout's last row, when the flyout lists only its first audiences: how many it does not show */
  'document-group.flyout.footer.hidden-count': undefined, // '+{{count}}'
  /** The accessible name of that count (plural) */
  'document-group.flyout.footer.hidden-count.aria-label_few': undefined, // '{{count}} more'
  /** The accessible name of that count (plural) */
  'document-group.flyout.footer.hidden-count.aria-label_many': undefined, // '{{count}} more'
  /** The accessible name of that count (singular) */
  'document-group.flyout.footer.hidden-count.aria-label_one': 'jeszcze {{count}}',
  /** The accessible name of that count (plural) */
  'document-group.flyout.footer.hidden-count.aria-label_other': undefined, // '{{count}} more'
  /** The last row of the versions flyout on a document list row, when the inventory has more than the flyout shows: opens the document group inventory */
  'document-group.flyout.manage-all-versions': 'Zarządzaj wszystkimi wersjami',
  /** Accessible name of the versions flyout on a document list row */
  'document-group.flyout.title': 'Wersje',
  /** Accessible summary of a search result's or reference preview's status marks, while the document group inventory is enabled (several versions) */
  'document-group.marks.label_few': undefined, // '{{count}} versions'
  /** Accessible summary of a search result's or reference preview's status marks, while the document group inventory is enabled (several versions) */
  'document-group.marks.label_many': undefined, // '{{count}} versions'
  /** Accessible summary of a search result's or reference preview's status marks, while the document group inventory is enabled (one version) */
  'document-group.marks.label_one': '{{count}} wersja',
  /** Accessible summary of a search result's or reference preview's status marks, while the document group inventory is enabled (several versions) */
  'document-group.marks.label_other': undefined, // '{{count}} versions'
  /** The action in the header of a scheduled release's set in the inventory: opens a dialog that unschedules the release */
  'document-group.release.unschedule.action': 'Anuluj harmonogram',
  /** The confirm button of that dialog */
  'document-group.release.unschedule.confirm': 'Anuluj harmonogram wydania',
  /** The text of that dialog: unscheduling acts on every document in the release */
  'document-group.release.unschedule.description':
    'Wszystkie dokumenty w tym wydaniu przestaną być zaplanowane, nie tylko ten jeden. Możesz ponownie zaplanować wydanie w sekcji Wydania.',
  /** The toast when unscheduling a release from the inventory fails. `title` is the release's title */
  'document-group.release.unschedule.error': 'Nie udało się anulować harmonogramu: {{title}}',
  /** The title of the dialog that unschedules a release from the inventory. `title` is the release's title */
  'document-group.release.unschedule.title': 'Anulować harmonogram: {{title}}?',
  /** The tooltip of that action */
  'document-group.release.unschedule.tooltip':
    'Anuluj harmonogram wydania, aby można było zmieniać jego wersje',
  /** The action in the header of a scheduled draft's set in the inventory: opens a dialog that pauses its schedule, as Studio calls unscheduling a scheduled draft */
  'document-group.scheduled-draft.pause.action': 'Wstrzymaj',
  /** The confirm button of that dialog */
  'document-group.scheduled-draft.pause.confirm': 'Wstrzymaj harmonogram',
  /** The text of that dialog: only this document is affected, and the publish date is kept */
  'document-group.scheduled-draft.pause.description':
    'Ten dokument przestaje być zaplanowany. Data publikacji zostanie zachowana, więc możesz ponownie go zaplanować w sekcji Zaplanowane szkice.',
  /** The toast when pausing a scheduled draft from the inventory fails */
  'document-group.scheduled-draft.pause.error': 'Nie udało się wstrzymać zaplanowanej publikacji',
  /** The title of the dialog that pauses a scheduled draft from the inventory */
  'document-group.scheduled-draft.pause.title': 'Wstrzymać zaplanowaną publikację?',
  /** The tooltip of that action */
  'document-group.scheduled-draft.pause.tooltip':
    'Wstrzymaj harmonogram, aby można było zmieniać ten dokument',
  /** The action in the header of a paused scheduled draft's set in the inventory: opens the schedule dialog to schedule it again */
  'document-group.scheduled-draft.schedule.action': 'Zaplanuj',
  /** The toast when scheduling a paused scheduled draft from the inventory fails */
  'document-group.scheduled-draft.schedule.error': 'Nie udało się zaplanować publikacji',
  /** The tooltip of that action */
  'document-group.scheduled-draft.schedule.tooltip': 'Zaplanuj ponownie publikację tego dokumentu',
  /** The tooltip of that action while the version has validation errors, which keep it from being scheduled */
  'document-group.scheduled-draft.schedule.validation-errors':
    'Napraw błędy walidacji w tej wersji przed jej zaplanowaniem',
  /** The number of variants currently selected in the document group inventory */
  /** Accessible name of a group checkbox in the document group inventory, which selects every version in the group */
  'document-group.select-group': 'Zaznacz wszystko w grupie {{name}}',
  /** Accessible name of a version's checkbox in the document group inventory */
  'document-group.select-version': 'Zaznacz {{name}}',
  /** Why a version in a scheduled draft (a release of one document) cannot be selected for deletion in the document group inventory */
  'document-group.select.blocked.scheduled-draft':
    'Zaplanowano publikację · wstrzymaj harmonogram, aby zmienić tę wersję',
  /** The tooltip on the lock of a set header whose scheduled draft is scheduled, so none of its versions can be selected */
  'document-group.select.blocked.scheduled-draft-group':
    'Zaplanowano publikację · wstrzymaj harmonogram, aby zmienić te wersje',
  /** Why a version in a scheduled release cannot be selected for deletion in the document group inventory */
  'document-group.select.blocked.scheduled-release':
    'Zaplanowano · anuluj harmonogram wydania, aby zmienić tę wersję',
  /** The tooltip on the lock of a set header whose release is scheduled, so none of its versions can be selected */
  'document-group.select.blocked.scheduled-release-group':
    'Zaplanowano · anuluj harmonogram wydania, aby zmienić te wersje',
  /**
   * The second line of a set header in the document group inventory when none of its versions can be selected because its release is scheduled. Short, so it fits the narrow panel; the checkbox's tooltip has the full reason
   * @deprecated no longer in use
   */
  'document-group.select.blocked.scheduled-release-note':
    'Zaplanowano, więc nie można tego zmienić',
  /** The number of variants currently selected in the document group inventory */
  'document-group.selected-count': undefined, // '{{count}} selected'
  /** Last line of the document versions popover, counting the versions it does not list (plural) */
  'document-group.status.more_few': undefined, // 'and {{count}} more versions'
  /** Last line of the document versions popover, counting the versions it does not list (plural) */
  'document-group.status.more_many': undefined, // 'and {{count}} more versions'
  /** Last line of the document versions popover, counting the versions it does not list (singular) */
  'document-group.status.more_one': 'i jeszcze {{count}} wersja',
  /** Last line of the document versions popover, counting the versions it does not list (plural) */
  'document-group.status.more_other': undefined, // 'and {{count}} more versions'
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (plural) */
  'document-group.subject.variant_few': undefined, // 'variants'
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (plural) */
  'document-group.subject.variant_many': undefined, // 'variants'
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (singular) */
  'document-group.subject.variant_one': 'wariant',
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (plural) */
  'document-group.subject.variant_other': undefined, // 'variants'
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (plural) */
  'document-group.subject.version_few': undefined, // 'versions'
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (plural) */
  'document-group.subject.version_many': undefined, // 'versions'
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (singular) */
  'document-group.subject.version_one': 'wersja',
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (plural) */
  'document-group.subject.version_other': undefined, // 'versions'
  /** A version that was never published: its status line, with `status` the usual edited text, followed by a note */
  'document-group.version.not-published-yet': '{{status}} · jeszcze nie opublikowano',
  /**
   * The second line of the inventory's ghost row: in Drafts, the open audience has no draft yet, and
   * the first edit in the form creates it
   */
  'document-group.version.pending-draft': 'Jeszcze nie utworzono',
  /** The tooltip on the inventory's ghost row, which says how its draft gets created */
  'document-group.version.pending-draft.tooltip': 'Edytuj formularz, aby utworzyć ten szkic',
  /** Accessible name of the avatars on a version row in the document group inventory, naming the people who have that version open (plural) */
  'document-group.version.presence_few': undefined, // '{{names}} have this version open'
  /** Accessible name of the avatars on a version row in the document group inventory, naming the people who have that version open (plural) */
  'document-group.version.presence_many': undefined, // '{{names}} have this version open'
  /** Accessible name of the avatars on a version row in the document group inventory, naming the people who have that version open (singular) */
  'document-group.version.presence_one': '{{names}} ma otwartą tę wersję',
  /** Accessible name of the avatars on a version row in the document group inventory, naming the people who have that version open (plural) */
  'document-group.version.presence_other': undefined, // '{{names}} have this version open'
  /** The label text that indicates a version in the document group is served for the selected perspective and variant */
  'document-group.version.served': 'Udostępniana',
  /** The label text that indicates a base version in the document group is served because the selected variant has no version */
  'document-group.version.served-instead': 'Udostępniana zamiast tego',
  /** The tooltip for the badges that indicate which version in the document group is served for the selected perspective and variant */
  'document-group.version.served.tooltip':
    'Odwiedzający pasujący do wybranej perspective zobaczy tę wersję.',

  /** Label to show in the document footer indicating the creation date of the document */
  'document-status.created': 'Utworzono {{date}}',
  /** Label to show in the document status indicating the date of the status */
  'document-status.date': '{{date}}',
  /** Label to show in the document footer indicating the last edited date of the document */
  'document-status.edited': 'Edytowano {{date}}',
  /** Label to show in the document footer status line when a document was last published */
  'document-status.last-published': 'Ostatnio opublikowany',
  /** Label to show in the document footer indicating the document is not published*/
  'document-status.not-published': 'Nieopublikowany',
  /** Label to show in the document footer indicating the published date of the document */
  'document-status.published': 'Opublikowano {{date}}',
  /** Label to show in document versions status for a published (non-live-edit) document */
  'document-status.published-at': 'Opublikowano {{date}}',
  /** Label to show in the document footer indicating the revision from date of the document */
  'document-status.revision-from': 'Wersja z dnia <em>{{date}}</em>',
  /** Label to show in the document footer indicating that the revision was not found */
  'document-status.revision-not-found': 'Nie znaleziono wersji',
  /** Accessible label of the outline diamond on a document list row: the document has no version for the selected variant, so its status marks describe the Default version. `variant` is the variant's title */
  'document-status.variant-mark.no-version': 'Brak wersji {{variant}}, wyświetlana jest domyślna',
  /** Accessible label of the filled diamond on a document list row: the status marks describe the document's version for the selected variant. `variant` is the variant's title */
  'document-status.variant-mark.version': 'Wersja {{variant}}',

  /** Toast description shown when saving changes is taking longer than expected */
  'document-store.slow-commit.description': 'Twoje zmiany są nadal zapisywane.',
  /** Toast title shown when saving changes is taking longer than expected */
  'document-store.slow-commit.title': 'Zapisywanie trwa dłużej niż oczekiwano',

  /**
   * Toast description shown when a document's initial value could not be
   * resolved. Includes the underlying error message.
   */
  'document.initial-value.error.description':
    'Dokument został otwarty z pustą wartością. {{errorMessage}}',
  /** Toast title shown when a document's initial value could not be resolved */
  'document.initial-value.error.title': 'Nie można rozwiązać wartości początkowej',
  /** Label to indicate that a document type was not found */
  'document.type.not-found': 'Nie znaleziono typu dokumentu "{{type}}"',

  /** Error message shown when an action cannot be performed */
  'errors.unable-to-perform-action': 'Nie można wykonać tej akcji',

  /** The value of the <code>_key</code> property must be a unique string. */
  'form.error.duplicate-keys-alert.details.additional-description':
    'Wartość właściwości <code>_key</code> musi być unikalnym ciągiem znaków.',
  /** This usually happens when items are created using an API client, and the <code>_key</code> property of each elements has been generated non-uniquely. */
  'form.error.duplicate-keys-alert.details.description':
    'Zazwyczaj dzieje się to, gdy elementy są tworzone za pomocą klienta API, a właściwość <code>_key</code> każdego elementu została wygenerowana w sposób nieunikalny.',
  /** Developer info */
  'form.error.duplicate-keys-alert.details.title': 'Informacje dla programistów',
  /** Generate unique keys */
  'form.error.duplicate-keys-alert.generate-button.text': 'Generuj unikalne klucze',
  /** Several items in this list share the same identifier (key). Every item must have an unique identifier. */
  'form.error.duplicate-keys-alert.summary':
    'Kilka elementów na tej liście ma ten sam identyfikator (klucz). Każdy element musi mieć unikalny identyfikator.',
  /** Non-unique keys */
  'form.error.duplicate-keys-alert.title': 'Nieunikalne klucze',
  /** Error text shown when a field with a given name cannot be found in the schema or is conditionally hidden but explicitly told to render  */
  'form.error.field-not-found':
    'Pole "{{fieldName}}" nie znalezione wśród elementów – sprawdź, czy jest zdefiniowane w schemacie i czy nie zostało warunkowo ukryte.',
  /** Add missing keys */
  'form.error.missing-keys-alert.add-button.text': 'Dodaj brakujące klucze',
  /** The value of the <code>_key</code> property must be a unique string. */
  'form.error.missing-keys-alert.details.additional-description':
    'Wartość właściwości <code>_key</code> musi być unikalnym ciągiem znaków.',
  /** This usually happens when items are created using an API client, and the <code>_key</code> property has not been included. */
  'form.error.missing-keys-alert.details.description':
    'Zazwyczaj dzieje się to, gdy elementy są tworzone za pomocą klienta API, a właściwość <code>_key</code> nie została dołączona.',
  /** Developer info */
  'form.error.missing-keys-alert.details.title': 'Informacje dla programistów',
  /** Some items in the list are missing their keys. This must be fixed in order to edit the list. */
  'form.error.missing-keys-alert.summary':
    'Niektórym elementom na liście brakuje kluczy. Należy to naprawić, aby móc edytować listę.',
  /** Missing keys */
  'form.error.missing-keys-alert.title': 'Brakujące klucze',
  /** This usually happens when items are created using an API client, or when a custom input component has added invalid data to the list. */
  'form.error.mixed-array-alert.details.description':
    'Zazwyczaj dzieje się to, gdy elementy są tworzone za pomocą klienta API, lub gdy niestandardowy komponent wejściowy dodał nieprawidłowe dane do listy.',
  /** Developer info */
  'form.error.mixed-array-alert.details.title': 'Informacje dla programistów',
  /**  Remove non-object values */
  'form.error.mixed-array-alert.remove-button.text': 'Usuń wartości inne niż obiekty',
  /** Some items in this list are not objects. This must be fixed in order to edit the list. */
  'form.error.mixed-array-alert.summary':
    'Niektóre elementy na tej liście nie są obiektami. Musi to zostać naprawione, aby można było edytować listę.',
  /** Invalid list values */
  'form.error.mixed-array-alert.title': 'Nieprawidłowe wartości listy',
  /** Error text shown when form is unable to find an array item at a given indexed path */
  'form.error.no-array-item-at-index':
    'Nie znaleziono elementu tablicy na indeksie <code>{{index}}</code> na ścieżce <code>{{path}}</code>',
  /** Error text shown when form is unable to find an array item at a given keyed path */
  'form.error.no-array-item-at-key':
    'Nie znaleziono elementu tablicy z `_key` <code>"{{key}}"</code> na ścieżce <code>{{path}}</code>',
  /** The title above the error call stack output related to the crash */
  'form.error.unhandled-runtime-error.call-stack.title': 'Stos wywołań:',
  /** The title above the error component stack provided by React's underlying ErrorBoundary component */
  'form.error.unhandled-runtime-error.component-stack.title': 'Stos komponentów:',
  /** The error message for the unhandled error that crashed the Input component during render */
  'form.error.unhandled-runtime-error.error-message': 'Błąd: {{message}}',
  /** The title for the error card rendered inside a field in place of a crashing input */
  'form.error.unhandled-runtime-error.title': 'Nieobsługiwany błąd czasu wykonania',
  /** Tooltip / accessible label for the field actions overflow menu button */
  'form.field.actions-menu.title': 'Akcje pola',
  /** Form field deprecated label */
  'form.field.deprecated-label': 'przestarzałe',
  /** Fallback title shown above field if it has no defined title */
  'form.field.untitled-field-label': 'Bez tytułu',
  /** Accessibility label for the icon that indicates the field has a validation error */
  'form.validation.has-error-aria-label': 'Zawiera błąd',
  /** Accessibility label for the icon that indicates the field has validation information */
  'form.validation.has-info-aria-label': 'Zawiera informacje',
  /** Accessibility label for the icon that indicates the field has a validation warning */
  'form.validation.has-warning-aria-label': 'Zawiera ostrzeżenie',
  'form.validation.summary.errors-count_few': undefined, // '{{count}} errors'
  'form.validation.summary.errors-count_many': undefined, // '{{count}} errors'
  /** Text shown when summarizing validation information, when the field has one or more errors */
  'form.validation.summary.errors-count_one': '{{count}} błąd',
  'form.validation.summary.errors-count_other': undefined, // '{{count}} errors'
  'form.validation.summary.warnings-count_few': undefined, // '{{count}} warnings'
  'form.validation.summary.warnings-count_many': undefined, // '{{count}} warnings'
  /** Text shown when summarizing validation information, when the field has one or more warnings */
  'form.validation.summary.warnings-count_one': '{{count}} ostrzeżenie',
  'form.validation.summary.warnings-count_other': undefined, // '{{count}} warnings'

  'free-trial.tooltip.days-count_few': undefined, // '{{count}} days left in trial'
  'free-trial.tooltip.days-count_many': undefined, // '{{count}} days left in trial'
  /** Tooltip for free trial navbar button indicating remaining days */
  'free-trial.tooltip.days-count_one': 'Pozostał {{count}} dzień w okresie próbnym',
  'free-trial.tooltip.days-count_other': undefined, // '{{count}} days left in trial'
  /** Tooltip for free trial navbar button, once trial has ended */
  'free-trial.tooltip.trial-finished': 'Ulepsz swój projekt',

  /**
   * Label for "contact sales" call to action
   * These are titles for fallback links in the event the help & resources endpoint isn't able to be fetched
   */
  'help-resources.action.contact-sales': 'Kontakt z działem sprzedaży',
  /**
   * Label for "help and support" call to action
   * These are titles for fallback links in the event the help & resources endpoint isn't able to be fetched
   */
  'help-resources.action.help-and-support': 'Pomoc i wsparcie',
  /**
   * Label for "join our community" call to action
   * These are titles for fallback links in the event the help & resources endpoint isn't able to be fetched
   */
  'help-resources.action.join-our-community': 'Dołącz do naszej społeczności',
  /** Information for what the latest sanity version is */
  'help-resources.latest-sanity-version': 'Najnowsza wersja to {{latestVersion}}',
  /** Text for link to register a studio */
  'help-resources.register-studio': 'Zarejestruj studio',
  /** Explains the command in the dialog that "Register studio" opens */
  'help-resources.register-studio-dialog.description':
    'Uruchom to polecenie w folderze projektu studia. Rejestruje ono studio w Twoim projekcie, dodaje je do Dashboard i wdraża jego schemat.',
  /** Link to the docs from the dialog that "Register studio" opens */
  'help-resources.register-studio-dialog.learn-more': 'Dowiedz się więcej o rejestrowaniu studiów',
  /** Title of the dialog that "Register studio" opens */
  'help-resources.register-studio-dialog.title': 'Zarejestruj to studio',
  /** Name of the sanity studio */
  'help-resources.studio': 'Sanity Studio',
  /** Menu item for registered studios (i.e. copies app id) */
  'help-resources.studio-app-id': 'Identyfikator aplikacji',
  /** Menu item for reloading Studio to update */
  'help-resources.studio-auto-update-now': 'Przeładuj, aby zaktualizować do wersji v{{newVersion}}',
  /** Information for what studio version the current studio is running */
  'help-resources.studio-version': 'Wersja Sanity Studio to {{studioVersion}}',
  /** Subtitle for the studio version menu item when the running or pinned version is deprecated */
  'help-resources.studio-version-deprecated': 'v{{version}} jest przestarzała',
  /** Title for help and resources menus */
  'help-resources.title': 'Pomoc i zasoby',
  /** Label for studio's which are up to date */
  'help-resources.up-to-date': 'Aktualne',
  /** Version text */
  'help-resources.version': 'wersja {{version}}',

  /** Accessibility label for the close button of the incoming references inspector */
  'incoming-references.close-button-aria-label': 'Zamknij przychodzące referencje',
  /**Incoming references inspector title */
  'incoming-references.title': 'Przychodzące odniesienia',

  /** Text for button to cancel an ongoing upload */
  'input.files.common.cancel-upload': 'Anuluj',
  /** Text for menuitem upload button default asset source */
  'input.files.common.upload-placeholder.file-input-button.default-source.badge': 'Domyślny',
  /** Text for file input button in upload placeholder */
  'input.files.common.upload-placeholder.file-input-button.text': 'Prześlij',
  /** Uploading <FileName/> */
  'input.files.common.upload-progress': 'Przesyłanie <FileName/>',
  /** The referenced document cannot be opened, because the URL failed to be resolved */
  'input.reference.document-cannot-be-opened.failed-to-resolve-url':
    'Nie można otworzyć tego dokumentu (nie udało się rozwiązać URL do Studio)',

  /** Label for adding item after a specific array item */
  'inputs.array.action.add-after': 'Dodaj element po',
  /** Label for adding item before a specific array item */
  'inputs.array.action.add-before': 'Dodaj element przed',
  /** Label for adding array item action when the schema allows for only one schema type */
  'inputs.array.action.add-item': 'Dodaj element',
  /**
   * Label for adding one array item action when the schema allows for multiple schema types,
   * eg. will prompt the user to select a type once triggered
   */
  'inputs.array.action.add-item-select-type': 'Dodaj element...',
  /** Label for copying an array item  */
  'inputs.array.action.copy': 'Kopiuj',
  /** Array drag handle button tooltip */
  'inputs.array.action.drag.tooltip': 'Przeciągnij, aby zmienić kolejność',
  /** Label for duplicating an array item  */
  'inputs.array.action.duplicate': 'Duplikuj',
  /** Label for editing the item of a specific type, eg "Edit Person" */
  'inputs.array.action.edit': 'Edytuj {{itemTypeTitle}}',
  /** Tooltip text explaining why adding items is disabled when array max is reached */
  'inputs.array.action.max-reached': 'Osiągnięto maksymalną liczbę elementów',
  /** Label for removing an array item action  */
  'inputs.array.action.remove': 'Usuń',
  /** Label for removing action when an array item has an error  */
  'inputs.array.action.remove-invalid-item': 'Usuń',
  /** Label for expanding a collapsed array to show every item */
  'inputs.array.action.show-all-items_few': undefined, // 'Show all {{count}} items'
  /** Label for expanding a collapsed array to show every item */
  'inputs.array.action.show-all-items_many': undefined, // 'Show all {{count}} items'
  /** Label for expanding a collapsed array to show every item */
  'inputs.array.action.show-all-items_one': 'Pokaż 1 element',
  /** Label for expanding a collapsed array to show every item */
  'inputs.array.action.show-all-items_other': undefined, // 'Show all {{count}} items'
  /** Label for collapsing an expanded array back to a limited number of items */
  'inputs.array.action.show-fewer-items': 'Pokaż mniej elementów',
  /** Label for viewing the item of a specific type, eg "View Person" */
  'inputs.array.action.view': 'Zobacz {{itemTypeTitle}}',
  /** Error description for the array item tooltip that explains that the current item can still be moved or deleted but not edited since the schema definition is not found */
  'inputs.array.error.can-delete-but-no-edit-description':
    'Możesz nadal przenieść lub usunąć ten element, ale nie można go edytować, ponieważ definicja schematu dla jego typu nigdzie nie została znaleziona.',
  /** Error description for toast when array could not resolve the initial value */
  'inputs.array.error.cannot-resolve-initial-value-description':
    'Nie można ustalić wartości początkowej dla typu: {{schemaTypeTitle}}: {{errorMessage}}.',
  /** Error label for toast when array could not resolve the initial value */
  'inputs.array.error.cannot-resolve-initial-value-title':
    'Nie można rozwiązać wartości początkowej dla typu: {{schemaTypeTitle}}: {{errorMessage}}.',
  /** Error label for toast when trying to upload multiple array items of a type that cannot be converted to array */
  'inputs.array.error.cannot-upload-unable-to-convert_few': undefined, // 'The following items can\'t be uploaded because there\'s no known conversion from content types to array item:'
  /** Error label for toast when trying to upload multiple array items of a type that cannot be converted to array */
  'inputs.array.error.cannot-upload-unable-to-convert_many': undefined, // 'The following items can\'t be uploaded because there\'s no known conversion from content types to array item:'
  /** Error label for toast when trying to upload one array item of a type that cannot be converted to array */
  'inputs.array.error.cannot-upload-unable-to-convert_one':
    'Następującego elementu nie można przesłać, ponieważ nie istnieje znana konwersja z typu zawartości do elementu tablicy:',
  /** Error label for toast when trying to upload multiple array items of a type that cannot be converted to array */
  'inputs.array.error.cannot-upload-unable-to-convert_other': undefined, // 'The following items can\'t be uploaded because there\'s no known conversion from content types to array item:'
  /** Error description for the array item tooltip that explains that the current type item is not valid for the list  */
  'inputs.array.error.current-schema-not-declare-description':
    'Bieżący schemat nie deklaruje elementów typu <code>{{typeName}}</code> jako ważnych dla tej listy. Może to oznaczać, że typ został usunięty jako ważny element listy, lub że ktoś inny dodał go do własnego lokalnego schematu, który nie jest jeszcze wdrożony.',
  /** Error description to show how the item is being represented in the json format */
  'inputs.array.error.json-representation-description': 'Reprezentacja JSON tego elementu:',
  /** Error description for the array item tooltip that explains what the error means with more context */
  'inputs.array.error.type-is-incompatible-prompt':
    'Element typu <code>{{typeName}}</code> nie jest ważny dla tej listy',
  /** Error title for when an item type within an array input is incompatible, used in the tooltip */
  'inputs.array.error.type-is-incompatible-title': 'Dlaczego się to dzieje?',
  /** Error label for unexpected errors in the Array Input */
  'inputs.array.error.unexpected-error': 'Nieoczekiwany błąd: {{error}}',
  /** Label for the array insert menu all items filter  */
  'inputs.array.insert-menu.filter.all-items': 'Wszystkie',
  /** Label for when the array insert menu search shows no items */
  'inputs.array.insert-menu.search.no-results': 'Nie znaleziono żadnych elementów',
  /** Placeholder for the array insert menu search field */
  'inputs.array.insert-menu.search.placeholder': 'Szukaj',
  /** Tooltip for the array insert menu grid view toggle */
  'inputs.array.insert-menu.toggle-grid-view.tooltip': 'Przełącz widok siatki',
  /** Tooltip for the array insert menu list view toggle */
  'inputs.array.insert-menu.toggle-list-view.tooltip': 'Przełącz widok listy',
  /** Label for when the array input doesn't have any items */
  'inputs.array.no-items-label': 'Brak elementów',
  /** Label for read only array fields */
  'inputs.array.read-only-label': 'To pole jest tylko do odczytu',
  /** Label for when the array input is resolving the initial value for the item */
  'inputs.array.resolving-initial-value': 'Rozwiązywanie wartości początkowej…',
  /** Tooltip content when boolean input is disabled */
  'inputs.boolean.disabled': 'Wyłączone',
  /** Warning label when selected datetime is in the past */
  'inputs.dateTime.past-date-warning': 'Wybierz datę w przyszłości.',
  /** Placeholder value for datetime input */
  'inputs.datetime.placeholder': 'np. {{example}}',
  /** Acessibility label for button to open file options menu */
  'inputs.file.actions-menu.file-options.aria-label': 'Otwórz menu opcji pliku',
  /** Unknown member kind: `{{kind}}` */
  'inputs.file.error.unknown-member-kind': 'Nieznany rodzaj elementu: {{kind}}',
  /** The value of this field is not a valid file. Resetting this field will let you choose a new file. */
  'inputs.file.invalid-file-warning.description':
    'Wartość tego pola nie jest ważnym plikiem. Zresetowanie tego pola pozwoli wybrać nowy plik.',
  /** Reset value */
  'inputs.file.invalid-file-warning.reset-button.text': 'Zresetuj wartość',
  /** Invalid file value */
  'inputs.file.invalid-file-warning.title': 'Nieprawidłowa wartość pliku',
  /** The upload could not be completed at this time. */
  'inputs.file.upload-failed.description': 'Przesyłanie nie mogło zostać ukończone w tym czasie.',
  /** Upload failed */
  'inputs.file.upload-failed.title': 'Przesyłanie nie powiodło się',
  /** Private access policy badge label */
  'inputs.files.common.access-policy.private.label': 'Prywatny zasób',
  /** Private access policy badge tooltip */
  'inputs.files.common.access-policy.private.tooltip':
    'Dostęp CDN ograniczony do podpisanych adresów URL',
  /** Clear field */
  'inputs.files.common.actions-menu.clear-field.label': 'Wyczyść pole',
  /** Copy URL */
  'inputs.files.common.actions-menu.copy-url.label': 'Kopiuj URL',
  /** Download */
  'inputs.files.common.actions-menu.download.label': 'Pobierz',
  /** The URL is copied to the clipboard */
  'inputs.files.common.actions-menu.notification.url-copied': 'URL został skopiowany do schowka',
  /** Open in source */
  'inputs.files.common.actions-menu.open-in-source.label': 'Otwórz w {{sourceName}}',
  /** Replace */
  'inputs.files.common.actions-menu.replace.label': 'Zamień',
  /** Upload */
  'inputs.files.common.actions-menu.upload.label': 'Prześlij',
  /** Drop to upload */
  'inputs.files.common.drop-message.drop-to-upload': 'Upuść, aby przesłać',
  /** Drop to upload `{{count}}` files */
  'inputs.files.common.drop-message.drop-to-upload-multi_few': undefined, // 'Drop to upload {{count}} files'
  /** Drop to upload `{{count}}` files */
  'inputs.files.common.drop-message.drop-to-upload-multi_many': undefined, // 'Drop to upload {{count}} files'
  /** Drop to upload `{{count}}` file */
  'inputs.files.common.drop-message.drop-to-upload-multi_one': 'Upuść, aby przesłać {{count}} plik',
  /** Drop to upload `{{count}}` files */
  'inputs.files.common.drop-message.drop-to-upload-multi_other': undefined, // 'Drop to upload {{count}} files'
  /** Can't upload any of these files here */
  'inputs.files.common.drop-message.drop-to-upload.no-accepted-file-message_few': undefined, // 'Can\'t upload any of these files here'
  /** Can't upload any of these files here */
  'inputs.files.common.drop-message.drop-to-upload.no-accepted-file-message_many': undefined, // 'Can\'t upload any of these files here'
  /** Can't upload this file here */
  'inputs.files.common.drop-message.drop-to-upload.no-accepted-file-message_one':
    'Nie można przesłać tego pliku tutaj',
  /** Can't upload any of these files here */
  'inputs.files.common.drop-message.drop-to-upload.no-accepted-file-message_other': undefined, // 'Can\'t upload any of these files here'
  /** `{{count}}` files can't be uploaded here */
  'inputs.files.common.drop-message.drop-to-upload.rejected-file-message_few': undefined, // '{{count}} files can\'t be uploaded here'
  /** `{{count}}` files can't be uploaded here */
  'inputs.files.common.drop-message.drop-to-upload.rejected-file-message_many': undefined, // '{{count}} files can\'t be uploaded here'
  /** `{{count}}` file can't be uploaded here */
  'inputs.files.common.drop-message.drop-to-upload.rejected-file-message_one':
    '{{count}} plik nie może zostać przesłany tutaj',
  /** `{{count}}` files can't be uploaded here */
  'inputs.files.common.drop-message.drop-to-upload.rejected-file-message_other': undefined, // '{{count}} files can\'t be uploaded here'
  'inputs.files.common.placeholder.cannot-upload-some-files_few': undefined, // 'Cannot upload {{count}} files'
  'inputs.files.common.placeholder.cannot-upload-some-files_many': undefined, // 'Cannot upload {{count}} files'
  /** Cannot upload `{{count}}` files */
  'inputs.files.common.placeholder.cannot-upload-some-files_one': 'Nie można przesłać pliku',
  'inputs.files.common.placeholder.cannot-upload-some-files_other': undefined, // 'Cannot upload {{count}} files'
  /** Drag or paste type here */
  'inputs.files.common.placeholder.drag-or-paste-to-upload_file':
    'Przeciągnij lub wklej plik tutaj',
  /** Drag or paste image here */
  'inputs.files.common.placeholder.drag-or-paste-to-upload_image':
    'Przeciągnij lub wklej obraz tutaj',
  /** Drop to upload file */
  'inputs.files.common.placeholder.drop-to-upload_file': 'Upuść, aby przesłać plik',
  /** Drop to upload image */
  'inputs.files.common.placeholder.drop-to-upload_image': 'Upuść, aby przesłać obraz',
  /** Read only */
  'inputs.files.common.placeholder.read-only': 'Tylko do odczytu',
  /** Select asset source destination for files to upload */
  'inputs.files.common.placeholder.select-asset-source-upload-destination': 'Prześlij pliki do:',
  /** Can't upload files here */
  'inputs.files.common.placeholder.upload-not-supported': 'Nie można przesłać plików tutaj',
  /** Clear upload */
  'inputs.files.common.stale-upload-warning.clear': 'Wyczyść przesyłanie',
  /** An upload has made no progress for at least `{{staleThresholdMinutes}}` minutes and likely got interrupted. You can safely clear the incomplete upload and try uploading again. */
  'inputs.files.common.stale-upload-warning.description':
    'Przesyłanie nie postępowało przez co najmniej {{staleThresholdMinutes}} minut i prawdopodobnie zostało przerwane. Możesz bezpiecznie wyczyścić niedokończone przesyłanie i spróbować przesłać ponownie.',
  /** Incomplete upload */
  'inputs.files.common.stale-upload-warning.title': 'Niedokończone przesyłanie',
  /** Select file */
  'inputs.files.select-dialog.title': 'Wybierz plik dla „{{targetTitle}}"',
  /** Tooltip text for action to crop image */
  'inputs.image.actions-menu.crop-image-tooltip': 'Przytnij obraz',
  /** Accessibility label for button to open image edit dialog */
  'inputs.image.actions-menu.edit-details.aria-label': 'Otwórz okno edycji obrazu',
  /** Accessibility label for button to open image options menu */
  'inputs.image.actions-menu.options.aria-label': 'Otwórz menu opcji obrazu',
  /** Cannot upload this file here */
  'inputs.image.drag-overlay.cannot-upload-here': 'Nie można tutaj przesłać tego pliku',
  /** Drop image to upload */
  'inputs.image.drag-overlay.drop-to-upload-image': 'Upuść obraz, aby przesłać',
  /** This field is read only */
  'inputs.image.drag-overlay.this-field-is-read-only': 'To pole jest tylko do odczytu',
  /** Image could not be loaded due to possible access restrictions */
  'inputs.image.error.possible-access-restriction':
    'Nie można załadować obrazu. Może to być spowodowane ograniczeniami dostępu.',
  /** Unknown member kind: `{{kind}}` */
  'inputs.image.error.unknown-member-kind': 'Nieznany rodzaj elementu: {{kind}}',
  /** Edit hotspot and crop */
  'inputs.image.hotspot-dialog.title': 'Edytuj hotspot i przycięcie',
  /** The value of this field is not a valid image. Resetting this field will let you choose a new image. */
  'inputs.image.invalid-image-warning.description':
    'Wartość tego pola nie jest prawidłowym obrazem. Zresetowanie tego pola pozwoli wybrać nowy obraz.',
  /** Reset value */
  'inputs.image.invalid-image-warning.reset-button.text': 'Zresetuj wartość',
  /** Invalid image value */
  'inputs.image.invalid-image-warning.title': 'Nieprawidłowa wartość obrazu',
  /** Preview of uploaded image */
  'inputs.image.preview-uploaded-image': 'Podgląd przesłanego obrazu',
  /** Select image */
  'inputs.image.select-dialog.title': 'Wybierz obraz dla „{{targetTitle}}"',
  /** The upload could not be completed at this time. */
  'inputs.image.upload-error.description': 'Przesyłanie nie mogło zostać ukończone w tym momencie.',
  /** Upload failed */
  'inputs.image.upload-error.title': 'Przesyłanie nieudane',
  /** Adjust the rectangle to crop image. Adjust the circle to specify the area that should always be visible. */
  'inputs.imagetool.description':
    'Dostosuj prostokąt, aby przyciąć obraz. Dostosuj koło, aby określić obszar, który zawsze powinien być widoczny.',
  /** Error: `{{errorMessage}}` */
  'inputs.imagetool.load-error': 'Błąd: {{errorMessage}}',
  /** Hotspot & Crop */
  'inputs.imagetool.title': 'Hotspot & Przycięcie',
  /** Warnings displayed to developers when using the crop/hotspot tool on vector images, notifying them that crops/hotspot are not respected when serving the image in vector format. For the crop/hotspot to apply, images must be served in a raster format such as JPG or PNG, by appending eg `fm=jpg` to the image url, or calling `format('jpg')` if using `@sanity/image-url` */
  'inputs.imagetool.vector-warning.developer-info':
    "Asset Pipeline nie obsługuje hotspot i crop dla formatów wektorowych. Aby włączyć hotspot & crop, wyeksportuj ten obraz do jednego z obsługiwanych formatów rastrowych. Na przykład: <code>fm=jpg</code> do <ImageUrlDocumentationLink>URL obrazu</ImageUrlDocumentationLink> lub wywołaj <code>.format('png')</code> z <ImageUrlPackageDocumentationLink>@sanity/image-url</ImageUrlPackageDocumentationLink>.",
  /** See developer info */
  'inputs.imagetool.vector-warning.expand-developer-info': 'Zobacz informacje dla deweloperów',
  /** Gotcha: Serving vector images with hotspot and crop from the Sanity Image API */
  'inputs.imagetool.vector-warning.title':
    'Ostrzeżenie: Hotspot i crop mogą nie zostać zastosowane do tego obrazu tam, gdzie jest prezentowany.',
  /** Convert to `{{targetType}}` */
  'inputs.invalid-value.convert-button.text': 'Konwertuj na <code>{{targetType}}</code>',
  /** The current value (<code>`{{actualType}}`</code>) */
  'inputs.invalid-value.current-type': 'Aktualna wartość (<code>{{actualType}}</code>)',
  /** The property value is stored as a value type that does not match the expected type. */
  'inputs.invalid-value.description':
    'Wartość właściwości jest przechowywana jako typ wartości, który nie pasuje do oczekiwanego typu.',
  /** The value of this property must be of type <code>`{{validType}}`</code> according to the schema. */
  'inputs.invalid-value.details.description':
    'Wartość tej właściwości musi być typu <code>{{validType}}</code> zgodnie z schematem.',
  /** Only the following types are valid here according to schema: */
  'inputs.invalid-value.details.multi-type-description':
    'Tylko następujące typy są tutaj prawidłowe zgodnie ze schematem:',
  /** Mismatching value types typically occur when the schema has recently been changed. */
  'inputs.invalid-value.details.possible-reason':
    'Niezgodność typów wartości zwykle występuje, gdy schemat został niedawno zmieniony.',
  /** Developer info */
  'inputs.invalid-value.details.title': 'Informacje dla programistów',
  /** -- Invalid Value Input -- */
  /** Reset value */
  'inputs.invalid-value.reset-button.text': 'Zresetuj wartość',
  /** Invalid property value */
  'inputs.invalid-value.title': 'Nieprawidłowa wartość właściwości',
  /** Title for the "All fields" field group */
  'inputs.object.field-group-tabs.all-fields-title': 'Wszystkie pola',
  /** Aria label for the "Field groups" select control on smaller screens */
  'inputs.object.field-group-tabs.aria-label': 'Grupy pól',
  /** Text shown in field group select for a group with error validation */
  'inputs.object.field-group-tabs.validation-error': 'błąd',
  /** Text shown in field group select for a group with info validation */
  'inputs.object.field-group-tabs.validation-info': 'informacja',
  /** Text shown in field group select for a group with warning validation */
  'inputs.object.field-group-tabs.validation-warning': 'ostrzeżenie',
  /** Read-only field description */
  'inputs.object.unknown-fields.read-only.description':
    'To pole jest <strong>tylko do odczytu</strong> zgodnie z definicją dokumentu i nie może być usunięte. Jeśli chcesz móc to usunąć w Studio, upewnij się, że usunąłeś pole <code>readOnly</code> z otaczającego typu w schemacie.',
  /** Fallback description shown when the unknown reference preview cannot be loaded */
  'inputs.object.unknown-fields.reference.preview.unavailable':
    'Nie można załadować podglądu dla referencji „{{documentId}}".',
  /** Remove field */
  'inputs.object.unknown-fields.remove-field-button.text': 'Usuń pole',
  'inputs.object.unknown-fields.warning.description_few': undefined, // 'Encountered {{count}} fields that are not defined in the schema.'
  'inputs.object.unknown-fields.warning.description_many': undefined, // 'Encountered {{count}} fields that are not defined in the schema.'
  /** Encountered `{{count}}` fields that are not defined in the schema. */
  'inputs.object.unknown-fields.warning.description_one':
    'Napotkano pole, które nie jest zdefiniowane w schemacie.',
  'inputs.object.unknown-fields.warning.description_other': undefined, // 'Encountered {{count}} fields that are not defined in the schema.'
  'inputs.object.unknown-fields.warning.details.description_few': undefined, // 'These fields are not defined in the document’s schema, which could mean that the field definitions have been removed or that someone else has added them to their own local project and have not deployed their changes yet.'
  'inputs.object.unknown-fields.warning.details.description_many': undefined, // 'These fields are not defined in the document’s schema, which could mean that the field definitions have been removed or that someone else has added them to their own local project and have not deployed their changes yet.'
  /** Detailed description of unknown field warning */
  'inputs.object.unknown-fields.warning.details.description_one':
    'To pole nie jest zdefiniowane w schemacie, co może oznaczać, że definicja pola została usunięta lub ktoś inny dodał je do swojego lokalnego projektu i jeszcze nie wdrożył swoich zmian.',
  'inputs.object.unknown-fields.warning.details.description_other': undefined, // 'These fields are not defined in the document’s schema, which could mean that the field definitions have been removed or that someone else has added them to their own local project and have not deployed their changes yet.'
  /** Developer info */
  'inputs.object.unknown-fields.warning.details.title': 'Informacje dla programistów',
  'inputs.object.unknown-fields.warning.title_few': undefined, // 'Unknown fields found'
  'inputs.object.unknown-fields.warning.title_many': undefined, // 'Unknown fields found'
  /** Unknown field found */
  'inputs.object.unknown-fields.warning.title_one': 'Znaleziono nieznane pole',
  'inputs.object.unknown-fields.warning.title_other': undefined, // 'Unknown fields found'
  /** Collapse the editor to save screen space  */
  'inputs.portable-text.action.collapse-editor': 'Zwiń edytor',
  /** Aria label for action to edit an existing annotation */
  'inputs.portable-text.action.edit-annotation-aria-label': 'Edytuj adnotację',
  /** Expand the editor to give more editing space */
  'inputs.portable-text.action.expand-editor': 'Rozwiń edytor',
  /** Label label for action to insert a block of a given type (`{{typeName}}`) */
  'inputs.portable-text.action.insert-block': 'Wstaw {{typeName}}',
  /** Accessibility label for action to insert a block of a given type (`{{typeName}}`) */
  'inputs.portable-text.action.insert-block-aria-label': 'Wstaw {{typeName}} (blok)',
  /** Label for action to insert an inline object of a given type (`{{typeName}}`) */
  'inputs.portable-text.action.insert-inline-object': 'Wstaw {{typeName}}',
  /** Accessibility label for action to insert an inline object of a given type (`{{typeName}}`) */
  'inputs.portable-text.action.insert-inline-object-aria-label': 'Wstaw {{typeName}} (w linii)',
  /** Aria label for action to remove an annotation */
  'inputs.portable-text.action.remove-annotation-aria-label': 'Usuń adnotację',
  /** Label for activate on focus with context of click and not focused */
  'inputs.portable-text.activate-on-focus-message_click': 'Kliknij, aby aktywować',
  /** Label for activate on focus with context of click and focused */
  'inputs.portable-text.activate-on-focus-message_click-focused':
    'Kliknij lub naciśnij spację, aby aktywować',
  /** Label for activate on focus with context of tap and not focused */
  'inputs.portable-text.activate-on-focus-message_tap': 'Stuknij, aby aktywować',
  /** Aria label for the annotation object */
  'inputs.portable-text.annotation-aria-label': 'Obiekt adnotacji',
  /** Title for dialog that allows editing an annotation */
  'inputs.portable-text.annotation-editor.title': 'Edytuj {{schemaType}}',
  /** Title of the default "link" annotation */
  'inputs.portable-text.annotation.link': 'Link',
  /** Aria label for the block object */
  'inputs.portable-text.block.aria-label': 'Obiekt bloku',
  /** Label for action to edit a block item, in the case where it is editable */
  'inputs.portable-text.block.edit': 'Edytuj',
  /** Accessibility label for the button that opens the actions menu on blocks */
  'inputs.portable-text.block.open-menu-aria-label': 'Otwórz menu',
  /** Label for action to open a reference, in the case of block-level reference types */
  'inputs.portable-text.block.open-reference': 'Otwórz odniesienie',
  /** Label for action to remove a block item */
  'inputs.portable-text.block.remove': 'Usuń',
  /** Label for action to view a block item, in the case where it is read-only and thus cannot be edited */
  'inputs.portable-text.block.view': 'Zobacz',
  /** Title of the "code" decorator */
  'inputs.portable-text.decorator.code': 'Kod',
  /** Title of the "em" (emphasis) decorator */
  'inputs.portable-text.decorator.emphasis': 'Kursywa',
  /** Title of the "strike-through" decorator */
  'inputs.portable-text.decorator.strike-through': 'Przekreślenie',
  /** Title of the "strong" decorator */
  'inputs.portable-text.decorator.strong': 'Pogrubienie',
  /** Title of the "underline" decorator */
  'inputs.portable-text.decorator.underline': 'Podkreślenie',
  /** Placeholder text for when the editor is empty */
  'inputs.portable-text.empty-placeholder': 'Puste',
  /** Aria label for the block object */
  'inputs.portable-text.inline-block.aria-label': 'Obiekt w linii',
  /** Label for action to edit an inline object item */
  'inputs.portable-text.inline-object.edit': 'Edytuj obiekt',
  /** Aria label for icon for action to edit an inline object item */
  'inputs.portable-text.inline-object.edit-aria-label': 'Edytuj obiekt',
  /** Label for action to remove an inline object item */
  'inputs.portable-text.inline-object.remove': 'Usuń obiekt',
  /** Aria label for icon for action to remove an inline object item */
  'inputs.portable-text.inline-object.remove-aria-label': 'Usuń obiekt',
  /** Disclaimer text shown on invalid Portable Text value, when an action is available to unblock the user, but it is not guaranteed to be safe */
  'inputs.portable-text.invalid-value.action-disclaimer':
    'UWAGA: Zazwyczaj można bezpiecznie wykonać powyższą akcję, ale jeśli masz wątpliwości, skontaktuj się z osobami odpowiedzialnymi za konfigurację twojego studia.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` has a child with key `{{childKey}}` of type `{{childType}}` which is not allowed by the schema definition */
  'inputs.portable-text.invalid-value.disallowed-child-type.action': 'Usuń obiekt',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` has a child with key `{{childKey}}` of type `{{childType}}` which is not allowed by the schema definition */
  'inputs.portable-text.invalid-value.disallowed-child-type.description':
    'Dziecko z kluczem {{childKey}} bloku z kluczem <code>{{key}}</code> jest typu <code>{{childType}}</code>, który nie jest dozwolony przez definicję schematu.',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` has a type (`{{typeName}}`) that is not an allowed block type for this field */
  'inputs.portable-text.invalid-value.disallowed-type.action': 'Usuń blok',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` has a type (`{{typeName}}`) that is not an allowed block type for this field */
  'inputs.portable-text.invalid-value.disallowed-type.description':
    'Blok z kluczem <code>{{key}}</code> jest typu <code>{{typeName}}</code>, który nie jest dozwolony przez schemat.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` contains no children */
  'inputs.portable-text.invalid-value.empty-children.action': 'Wstaw pusty fragment tekstu',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` contains no children */
  'inputs.portable-text.invalid-value.empty-children.description':
    'Blok tekstu z kluczem <code>{{key}}</code> nie ma fragmentów tekstu.',
  /** Label for the button to ignore invalid values in the Portable Text editor */
  'inputs.portable-text.invalid-value.ignore-button.text': 'Ignoruj',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` has a `_type` property that is set to `block`, but the block type defined in schema has a different name (`{{expectedTypeName}}`) */
  'inputs.portable-text.invalid-value.incorrect-block-type.action':
    'Użyj typu <code>{{expectedTypeName}}</code>',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` has a `_type` property that is set to `block`, but the block type defined in schema has a different name (`{{expectedTypeName}}`) */
  'inputs.portable-text.invalid-value.incorrect-block-type.description':
    'Blok z kluczem <code>{{key}}</code> ma nieprawidłową nazwę typu. Zgodnie ze schematem powinien być <code>{{expectedTypeName}}</code>.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` has a span with key `{{childKey}}` that has a missing or invalid `text` property */
  'inputs.portable-text.invalid-value.invalid-span-text.action': 'Ustaw pustą wartość tekstu',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` has a span with key `{{childKey}}` that has a missing or invalid `text` property */
  'inputs.portable-text.invalid-value.invalid-span-text.description':
    'Fragment z kluczem {{childKey}} bloku z kluczem <code>{{key}}</code> ma brakującą lub nieprawidłową właściwość <code>text</code>.',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` is missing a `_type` property, but seems to be a block of type `{{expectedTypeName}}` */
  'inputs.portable-text.invalid-value.missing-block-type.action':
    'Użyj typu <code>{{expectedTypeName}}</code>',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` is missing a `_type` property, but seems to be a block of type `{{expectedTypeName}}` */
  'inputs.portable-text.invalid-value.missing-block-type.description':
    'Blok z kluczem <code>{{key}}</code> nie ma nazwy typu. Zgodnie ze schematem powinien być <code>{{expectedTypeName}}</code>.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` has a child at `{{index}}` which is missing `_key` property */
  'inputs.portable-text.invalid-value.missing-child-key.action': 'Przypisz losowy klucz',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` has a child at `{{index}}` which is missing `_key` property */
  'inputs.portable-text.invalid-value.missing-child-key.description':
    'Dziecko na pozycji <code>{{index}}</code> bloku z kluczem <code>{{key}}</code> nie ma właściwości <code>_key</code>.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` has a child with key `{{childKey}}` which is missing a `_type` property */
  'inputs.portable-text.invalid-value.missing-child-type.action': 'Usuń obiekt',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` has a child with key `{{childKey}}` which is missing a `_type` property */
  'inputs.portable-text.invalid-value.missing-child-type.description':
    'Dziecko z kluczem {{childKey}} bloku z kluczem <code>{{key}}</code> nie ma właściwości <code>_type</code>.',
  /** Action presented when the Portable Text field value is invalid, when child at `{{index}}` is missing the required `_key` property */
  'inputs.portable-text.invalid-value.missing-key.action': 'Przypisz losowy klucz',
  /** Text explaining that the Portable Text field value is invalid, when child at `{{index}}` is missing the required `_key` property */
  'inputs.portable-text.invalid-value.missing-key.description':
    'Blok na indeksie <code>{{index}}</code> nie zawiera wymaganego <code>_key</code> właściwości.',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` has a missing or invalid `children` property */
  'inputs.portable-text.invalid-value.missing-or-invalid-children.action': 'Usuń blok',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` has a missing or invalid `children` property */
  'inputs.portable-text.invalid-value.missing-or-invalid-children.description':
    'Blok tekstowy z kluczem <code>{{key}}</code> ma nieprawidłową lub brakującą właściwość `children`.',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` has a missing or invalid `markDefs` property */
  'inputs.portable-text.invalid-value.missing-or-invalid-markdefs.action': 'Dodaj właściwość',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` has a missing or invalid `markDefs` property */
  'inputs.portable-text.invalid-value.missing-or-invalid-markdefs.description':
    'Blok tekstowy z kluczem <code>{{key}}</code> ma nieprawidłową lub brakującą właściwość `markDefs`.',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` is missing a `_type` property  */
  'inputs.portable-text.invalid-value.missing-type.action': 'Usuń blok',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` is missing a `_type` property  */
  'inputs.portable-text.invalid-value.missing-type.description':
    'Blok z kluczem <code>{{key}}</code> nie zawiera nazwy typu.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` contains a non-object child at index `{{index}}` */
  'inputs.portable-text.invalid-value.non-object-child.action': 'Usuń element',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` contains a non-object child at index `{{index}}` */
  'inputs.portable-text.invalid-value.non-object-child.description':
    'Dziecko na indeksie <code>{{index}}</code> bloku z kluczem <code>{{key}}</code> nie jest obiektem.',
  /** Action presented when the Portable Text field value is invalid, when the Portable Text field is not an array, or the array is empty */
  'inputs.portable-text.invalid-value.not-an-array.action': 'Usuń wartość',
  /** Text explaining that the Portable Text field value is invalid, when the Portable Text field is not an array, or the array is empty */
  'inputs.portable-text.invalid-value.not-an-array.description':
    'Wartość musi być tablicą bloków Portable Text lub niezdefiniowana.',
  /** Action presented when the Portable Text field value is invalid, when child at `{{index}}` is not an object */
  'inputs.portable-text.invalid-value.not-an-object.action': 'Usuń element',
  /** Text explaining that the Portable Text field value is invalid, when child at `{{index}}` is not an object */
  'inputs.portable-text.invalid-value.not-an-object.description':
    'Element na <code>{{index}}</code> nie jest obiektem,.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` contains marks (`{{orphanedMarks}}`) that are not supported by the current schema */
  'inputs.portable-text.invalid-value.orphaned-marks.action': 'Usuń niedozwolone znaki',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` contains marks (`{{orphanedMarks}}`) that are not supported by the current schema */
  'inputs.portable-text.invalid-value.orphaned-marks.description':
    'Blok tekstowy z kluczem <code>{{key}}</code> zawiera znaki <code>({{orphanedMarks, list}})</code>, które nie są dozwolone przez schemat.',
  /** Title for the alert indicating that the Portable Text field has an invalid value */
  'inputs.portable-text.invalid-value.title': 'Nieprawidłowa wartość Portable Text',
  /** Title of "bulleted" list type */
  'inputs.portable-text.list-type.bullet': 'Lista punktowana',
  /** Title of numbered list type */
  'inputs.portable-text.list-type.number': 'Lista numerowana',
  /** Title of the "h1" block style */
  'inputs.portable-text.style.h1': 'Nagłówek 1',
  /** Title of the "h2" block style */
  'inputs.portable-text.style.h2': 'Nagłówek 2',
  /** Title of the "h3" block style */
  'inputs.portable-text.style.h3': 'Nagłówek 3',
  /** Title of the "h4" block style */
  'inputs.portable-text.style.h4': 'Nagłówek 4',
  /** Title of the "h5" block style */
  'inputs.portable-text.style.h5': 'Nagłówek 5',
  /** Title of the "h6" block style */
  'inputs.portable-text.style.h6': 'Nagłówek 6',
  /** Title shown when multiple blocks of varying styles is selected */
  'inputs.portable-text.style.multiple': 'Wiele',
  /** Title of fallback when no style is given for a block */
  'inputs.portable-text.style.none': 'Brak stylu',
  /** Title of the "normal" block style */
  'inputs.portable-text.style.normal': 'Normalny',
  /** Title of the "quote" block style */
  'inputs.portable-text.style.quote': 'Cytat',
  /** Label for the table lane that appends a column */
  'inputs.portable-text.table.add-column': 'Dodaj kolumnę na końcu',
  /** Label for the table lane that appends a row */
  'inputs.portable-text.table.add-row': 'Dodaj wiersz na końcu',
  /** Aria label for a table column's drag/select handle */
  'inputs.portable-text.table.column-handle': 'Uchwyt kolumny',
  /** Label for the trash chip that deletes the selected column */
  'inputs.portable-text.table.delete-column': 'Usuń kolumnę',
  /** Label for the trash chip that deletes the selected row */
  'inputs.portable-text.table.delete-row': 'Usuń wiersz',
  /** Label for the table menu item that deletes the table */
  'inputs.portable-text.table.delete-table': 'Usuń tabelę',
  /** Label for the table menu's header row toggle */
  'inputs.portable-text.table.header-row': 'Wiersz nagłówka',
  /** Aria label for the dots that insert a row or column at a boundary */
  'inputs.portable-text.table.insert-here': 'Wstaw tutaj',
  /** Aria label for the table menu button */
  'inputs.portable-text.table.menu-aria-label': 'Opcje tabeli',
  /** Aria label for a table row's drag/select handle */
  'inputs.portable-text.table.row-handle': 'Uchwyt wiersza',
  /** Label for the table menu item that selects the whole table */
  'inputs.portable-text.table.select-table': 'Zaznacz tabelę',
  /** Tooltip on text whose annotation type is not defined in the schema */
  'inputs.portable-text.unknown-value.annotation':
    'Adnotacja nie jest zdefiniowana w schemacie: {{name}}',
  /** Tooltip on a block whose list type is not defined in the schema */
  'inputs.portable-text.unknown-value.list-item':
    'Typ listy nie jest zdefiniowany w schemacie: {{name}}',
  /** Tooltip on text carrying a mark that is not defined in the schema */
  'inputs.portable-text.unknown-value.mark': 'Znacznik niezdefiniowany w schemacie: {{name}}',
  /** Tooltip on a block whose style is not defined in the schema */
  'inputs.portable-text.unknown-value.style': 'Styl niezdefiniowany w schemacie: {{name}}',
  /** Label for action to clear the current value of the reference field */
  'inputs.reference.action.clear': 'Wyczyść',
  /** Label for action to copy the current item (used within arrays) */
  'inputs.reference.action.copy': 'Kopiuj',
  /** Label for action to create a new document from the reference input */
  'inputs.reference.action.create-new-document': 'Utwórz nowy',
  /** Label for action to create a new document from the reference input, when there are multiple templates or document types to choose from */
  'inputs.reference.action.create-new-document-select': 'Utwórz nowy…',
  /** Label for action to duplicate the current item to a new item (used within arrays) */
  'inputs.reference.action.duplicate': 'Duplikuj',
  /** Label for action that opens the referenced document in a new tab */
  'inputs.reference.action.open-in-new-tab': 'Otwórz w nowej karcie',
  /** Label for action to remove the reference from an array */
  'inputs.reference.action.remove': 'Usuń',
  /** Label for action to replace the current value of the field */
  'inputs.reference.action.replace': 'Zastąp',
  /** Label for action to cancel a previously initiated replace action  */
  'inputs.reference.action.replace-cancel': 'Anuluj zastępowanie',
  /** The cross-dataset reference field currently has a reference, but the feature has been disabled since it was created. This explains what can/cannot be done in its current state. */
  'inputs.reference.cross-dataset.feature-disabled-actions':
    'Możesz nadal wyczyścić istniejące odniesienie w tym polu, ale nie można go zmienić na inny dokument, dopóki funkcja jest wyłączona.',
  /** A cross-dataset reference field exists but the feature has been disabled. A <DocumentationLink> component is available. */
  'inputs.reference.cross-dataset.feature-disabled-description':
    'Ta funkcja została wyłączona. Przeczytaj, jak ją włączyć w <DocumentationLink>dokumentacji</DocumentationLink>.',
  /** Title for a warning telling the user that the current project does not have the "cross dataset references" feature */
  'inputs.reference.cross-dataset.feature-unavailable-title':
    'Niedostępna funkcja: Odniesienie między zbiorami danych',
  /** The cross-dataset reference points to a document with an invalid type  */
  'inputs.reference.cross-dataset.invalid-type':
    'Odniesiony dokument jest nieprawidłowego typu ({{typeName}}) <JsonValue/>',
  /** The referenced document will open in a new tab (due to external studio) */
  'inputs.reference.document-opens-in-new-tab': 'Ten dokument otworzy się w nowej karcie',
  /** Error title for when the document is unavailable (for any possible reason) */
  'inputs.reference.error.document-unavailable-title': 'Dokument niedostępny',
  /** Error title for when the referenced document failed to be loaded */
  'inputs.reference.error.failed-to-load-document-title':
    'Nie udało się załadować odniesionego dokumentu',
  /** Error title for when the reference search returned a document that is not an allowed type for the field */
  'inputs.reference.error.invalid-search-result-type-title':
    'Wyszukiwanie zwróciło typ, który nie jest prawidłowy dla tego odniesienia: "{{returnedType}}"',
  /** Error description for when the document referenced is not one of the types declared as allowed target types in schema */
  'inputs.reference.error.invalid-type-description':
    'Odniesiony dokument (<code>{{documentId}}</code>) jest typu <code>{{actualType}}</code>. Zgodnie ze schematem, odniesione dokumenty mogą być tylko typu <AllowedTypes />.',
  /** Error title for when the document referenced is not one of the types declared as allowed target types in schema */
  'inputs.reference.error.invalid-type-title': 'Dokument nieprawidłowego typu',
  /** Error description for when the user does not have permissions to read the referenced document */
  'inputs.reference.error.missing-read-permissions-description':
    'Nie można uzyskać dostępu do odniesionego dokumentu z powodu niewystarczających uprawnień',
  /** Error title for when the user does not have permissions to read the referenced document */
  'inputs.reference.error.missing-read-permissions-title': 'Niewystarczające uprawnienia',
  /** Error description for when the current reference value points to a document that does not exist (on weak references) */
  'inputs.reference.error.nonexistent-document-description':
    'Odniesiony dokument nie istnieje (ID: <code>{{documentId}}</code>). Możesz usunąć odniesienie lub zastąpić je innym dokumentem.',
  /** Error title for when the current reference value points to a document that does not exist (on weak references) */
  'inputs.reference.error.nonexistent-document-title': 'Nie znaleziono',
  /** Label for button that clears the reference when it points to a document that does not exist (on weak references) */
  'inputs.reference.error.nonexistent-document.clear-button-label': 'Wyczyść',
  /** Error title for when the search for a reference failed. Note that the message sent by the backend may not be localized. */
  'inputs.reference.error.search-failed-title': 'Wyszukiwanie referencji nie powiodło się',
  /** Label for when the GDR points to an invalid type  */
  'inputs.reference.global.invalid-type':
    'Odniesiony dokument jest nieprawidłowego typu ({{typeName}})',
  /** Alternative text for the image shown in cross-dataset reference input */
  'inputs.reference.image-preview-alt-text': 'Podgląd obrazu dokumentu referencyjnego',
  /** Description for alert shown when a reference in a live-edit document is marked as being weak, the referenced document exists, AND the reference is supposed to be have been strengthened on publish */
  'inputs.reference.incomplete-reference.finalize-action-description':
    '<strong>{{referencedDocument}}</strong> jest opublikowany i ta referencja powinna być teraz sfinalizowana.',
  /** Title for alert shown when a reference in a live-edit document is marked as being weak, the referenced document exists, AND the reference is supposed to be have been strengthened on publish */
  'inputs.reference.incomplete-reference.finalize-action-title': 'Sfinalizuj referencję',
  /** Description for alert shown when a reference in a live-edit document points to a document that exists and has been published, but the reference is still marked as weak */
  'inputs.reference.incomplete-reference.strengthen-action-description':
    '<strong>{{referencedDocument}}</strong> jest opublikowany i ta referencja powinna być teraz przekształcona w silną referencję.',
  /** Title for alert shown when a reference in a live-edit document points to a document that exists and has been published, but the reference is still marked as weak */
  'inputs.reference.incomplete-reference.strengthen-action-title': 'Przekształć w silną referencję',
  /** Label for button that triggers the action that strengthen a reference */
  'inputs.reference.incomplete-reference.strengthen-button-label': 'Przekształć w silną referencję',
  /** Label for button that triggers a retry attempt for reference metadata  */
  'inputs.reference.metadata-error.retry-button-label': 'Ponów próbę',
  /** Title for alert shown when reference metadata fails to be loaded */
  'inputs.reference.metadata-error.title': 'Nie można załadować metadanych referencji',
  /** Message shown when no documents were found that matched the given search string */
  'inputs.reference.no-results-for-query': 'Brak wyników dla <strong>“{{searchTerm}}”</strong>',
  /** Text for tooltip showing when a document was edited, using relative time (eg "how long ago was it edited?") */
  'inputs.reference.preview.edited-at-time': 'Edytowano <RelativeTime/>',
  /** Accessibility label for icon indicating that document does _not_ have any unpublished changes */
  'inputs.reference.preview.has-no-unpublished-changes-aria-label': 'Brak nieopublikowanych edycji',
  /** Accessibility label for icon indicating that document has unpublished changes */
  'inputs.reference.preview.has-unpublished-changes-aria-label': 'Edytowano',
  /** Accessibility label for icon indicating that document does _not_ have a published version */
  'inputs.reference.preview.is-not-published-aria-label': 'Nieopublikowany',
  /** Accessibility label for icon indicating that document has a published version */
  'inputs.reference.preview.is-published-aria-label': 'Opublikowany',
  /** Text for tooltip indicating that a document has no unpublished edits */
  'inputs.reference.preview.no-unpublished-edits': 'Brak nieopublikowanych edycji',
  /** Text for tooltip indicating that a document has not yet been published */
  'inputs.reference.preview.not-published': 'Nieopublikowany',
  /** Text for tooltip showing when a document was published, using relative time (eg "how long ago was it published?") */
  'inputs.reference.preview.published-at-time': 'Opublikowano <RelativeTime/>',
  /** The referenced document no longer exist and might have been deleted (for weak references) */
  'inputs.reference.referenced-document-does-not-exist':
    'Referencyjny dokument już nie istnieje i mógł zostać usunięty (ID dokumentu: <code>{{documentId}}</code>).',
  /** The referenced document could not be displayed to the user because of insufficient permissions */
  'inputs.reference.referenced-document-insufficient-permissions':
    'Nie można uzyskać dostępu do dokumentu referencyjnego z powodu niewystarczających uprawnień',
  /** Label for when the reference input is resolving the initial value for an item */
  'inputs.reference.resolving-initial-value': 'Rozwiązywanie wartości początkowej…',
  /** Placeholder shown in a reference input with no current value */
  'inputs.reference.search-placeholder': 'Wpisz, aby wyszukać',
  /** Explanation of the consequences of leaving the reference as strong instead of weak */
  'inputs.reference.strength-mismatch.is-strong-consquences':
    'Nie będzie możliwe usunięcie dokumentu referencyjnego bez wcześniejszego usunięcia tej referencji lub przekształcenia jej w słabą.',
  /** Description for alert shown when a reference is supposed to be weak, but the actual value is strong */
  'inputs.reference.strength-mismatch.is-strong-description':
    'To odniesienie jest <em>mocne</em>, ale zgodnie z aktualnym schematem powinno być <em>słabe</em>.',
  /** Explanation of the consequences of leaving the reference as weak instead of strong */
  'inputs.reference.strength-mismatch.is-weak-consquences':
    'Pozwala to na usunięcie odniesionego dokumentu bez konieczności wcześniejszego usuwania tego odniesienia, pozostawiając to pole odnoszące się do nieistniejącego dokumentu.',
  /** Description for alert shown when a reference is supposed to be strong, but the actual value is weak */
  'inputs.reference.strength-mismatch.is-weak-description':
    'To odniesienie jest <em>słabe</em>, ale zgodnie z aktualnym schematem powinno być <em>mocne</em>.',
  /** Label for button that triggers the action that strengthens a reference on strength mismatch */
  'inputs.reference.strength-mismatch.strengthen-button-label': 'Przekształć w mocne odniesienie',
  /** Title for alert shown when a reference is supposed to be weak/strong, but the actual value is the opposite of what it is supposed to be */
  'inputs.reference.strength-mismatch.title': 'Niezgodność siły odniesienia',
  /** Label for button that triggers the action that weakens a reference on strength mismatch */
  'inputs.reference.strength-mismatch.weaken-button-label': 'Przekształć w słabe odniesienie',
  /** Label for action to clear the current value of the select field */
  'inputs.select.action.clear': 'Wyczyść',
  /** Action message for generating the slug */
  'inputs.slug.action.generate': 'Generuj',
  /** Loading message for when the input is actively generating a slug */
  'inputs.slug.action.generating': 'Generowanie…',
  /** Error message for when the source to generate a slug from is missing */
  'inputs.slug.error.missing-source': 'Brak źródła. Sprawdź źródło typu {{schemaType}} w schemacie',
  /** Placeholder for an empty tag input */
  'inputs.tags.placeholder': 'Wpisz tag i naciśnij ENTER…',
  /** Placeholder for an empty tag input on touch devices */
  'inputs.tags.placeholder_touch': 'Wpisz tag…',
  /** Convert to `{{targetType}}` */
  'inputs.untyped-value.convert-button.text': 'Przekształć na <code>{{targetType}}</code>',
  /** Encountered an object value without a <code>_type</code> property. */
  'inputs.untyped-value.description':
    'Napotkano wartość obiektu bez właściwości <code>_type</code>.',
  /** Either remove the <code>name</code> property of the object declaration, or set <code>_type</code> property on items. */
  'inputs.untyped-value.details.description':
    'Usuń właściwość <code>name</code> z deklaracji obiektu lub ustaw właściwość <code>_type</code> dla elementów.',
  /** Current value (<code>object</code>): */
  'inputs.untyped-value.details.json-dump-prefix': 'Aktualna wartość (<code>object</code>):',
  /** The following types are valid here according to schema: */
  'inputs.untyped-value.details.multi-type-description':
    'Następujące typy są tutaj prawidłowe zgodnie ze schematem:',
  /** Developer info */
  'inputs.untyped-value.details.title': 'Informacje dla programistów',
  /** Property value missing <code>_type</code> */
  'inputs.untyped-value.title': 'Brakująca wartość właściwości <code>_type</code>',
  /** Unset value */
  'inputs.untyped-value.unset-item-button.text': 'Usuń wartość',
  /** Select video */
  'inputs.video.select-dialog.title': 'Wybierz wideo dla „{{targetTitle}}"',

  /** The fallback explanation if no context is provided */
  'insufficient-permissions-message.not-authorized-explanation':
    'Nie masz uprawnień do dostępu do tej funkcji.',
  /** The explanation when unable to create any document at all */
  'insufficient-permissions-message.not-authorized-explanation_create-any-document':
    'Nie masz uprawnień do tworzenia dokumentu.',
  /** The explanation when unable to create a particular document */
  'insufficient-permissions-message.not-authorized-explanation_create-document':
    'Nie masz uprawnień do tworzenia tego dokumentu.',
  /** The explanation when unable to create a particular type of document */
  'insufficient-permissions-message.not-authorized-explanation_create-document-type':
    'Nie masz uprawnień do tworzenia tego rodzaju dokumentu.',
  /** The explanation when unable to create a new reference in a document */
  'insufficient-permissions-message.not-authorized-explanation_create-new-reference':
    'Nie masz uprawnień do tworzenia nowego odniesienia.',
  /** The explanation when unable to delete a particular document */
  'insufficient-permissions-message.not-authorized-explanation_delete-document':
    'Nie masz uprawnień do usunięcia tego dokumentu.',
  /** The explanation when unable to delete a schedule on scheduled publishing */
  'insufficient-permissions-message.not-authorized-explanation_delete-schedules':
    'Nie masz uprawnień do usuwania harmonogramów.',
  /** The explanation when unable to discard changes in a particular document */
  'insufficient-permissions-message.not-authorized-explanation_discard-changes':
    'Nie masz uprawnień do odrzucenia zmian w tym dokumencie.',
  /** The explanation when unable to duplicate a particular document */
  'insufficient-permissions-message.not-authorized-explanation_duplicate-document':
    'Nie masz uprawnień do duplikowania tego dokumentu.',
  /** The explanation when unable to edit a schedule on scheduled publishing */
  'insufficient-permissions-message.not-authorized-explanation_edit-schedules':
    'Nie masz uprawnień do edycji harmonogramów.',
  /** The explanation when unable to execute a schedule on scheduled publishing */
  'insufficient-permissions-message.not-authorized-explanation_execute-schedules':
    'Nie masz uprawnień do wykonywania harmonogramów.',
  /** The explanation when unable to publish a particular document */
  'insufficient-permissions-message.not-authorized-explanation_publish-document':
    'Nie masz uprawnień do publikacji tego dokumentu.',
  /** The explanation when unable to unpublish a particular document */
  'insufficient-permissions-message.not-authorized-explanation_unpublish-document':
    'Nie masz uprawnień do cofnięcia publikacji tego dokumentu.',
  /** Appears after the not-authorized message. Lists the current roles. */
  'insufficient-permissions-message.roles': 'Twoje role: <Roles/>',
  /** The title for the insufficient permissions message component */
  'insufficient-permissions-message.title': 'Niewystarczające uprawnienia',

  /** Body of the logged-out banner shown above the login form for an unknown reason */
  'login.logged-out.generic': 'Twoja sesja jest już nieważna. Zaloguj się ponownie.',
  /** Body of the logged-out banner shown above the login form when the session expired */
  'login.logged-out.session-expired': 'Twoja sesja wygasła. Zaloguj się ponownie.',
  /** Title of the banner shown above the login form after the studio logs the user out */
  'login.logged-out.title': 'Zostałeś wylogowany',
  /** Shown above the authorization server's reason when it refused the sign-in */
  'login.oauth.authorization-failed': 'Nie udało się zalogować',
  /** Reference below the reason the sign-in was refused, with the OAuth error code the authorization server returned (eg `invalid_target`) */
  'login.oauth.error-code': 'Kod błędu: {{code}}',
  /** Shown in place of the authorization server's reason when it refused to sign in to the workspace's project (`invalid_target`) */
  'login.oauth.invalid-target-hint':
    'To konto nie ma dostępu do tego projektu albo projekt nie zezwala na logowanie przez to Studio. Zaloguj się na inne konto lub skontaktuj się z administratorem projektu.',
  /** Button on the login screen of a Studio that signs in with OAuth */
  'login.oauth.sign-in': 'Zaloguj się przez Sanity',
  /** Shown above the reason when the Studio could not start signing in with OAuth */
  'login.oauth.sign-in-failed': 'Nie udało się rozpocząć logowania',
  /** Heading on the login screen of a Studio that signs in with OAuth */
  'login.oauth.title': 'Zaloguj się, aby kontynuować',

  /** Unexpected error: `{{error}}` */
  'member-field-error.unexpected-error': 'Nieoczekiwany błąd: {{error}}',

  /** Message shown in the releases and variants menus when the filter matches nothing. `{{filter}}` is the query. */
  'navbar.filter.no-matches': 'Brak wyników dla „{{filter}}”',
  /** Default option label when no variant is selected. */
  'navbar.variant.default': 'Domyślny',
  /** Placeholder for the variant filter input in the dropdown. */
  'navbar.variant.filter-placeholder': 'Szukaj definicji wariantów…',
  /** New audience option label for the menu item dropdown in the variants selection menu. */
  'navbar.variant.menu.new-audience': 'Nowa grupa odbiorców',
  /** View all option label for the menu item dropdown in the variants selection menu. */
  'navbar.variant.menu.view-all': 'Zobacz wszystkie definicje wariantów',
  /** Tooltip for the link that opens an audience's page from the variants selection menu. */
  'navbar.variant.menu.view-variant': 'Zobacz grupę odbiorców',
  /** Accessible label for the link that opens an audience's page from the variants selection menu. */
  'navbar.variant.menu.view-variant-aria-label': 'Zobacz grupę odbiorców {{title}}',

  /** Text shown in warning when browser is using HTTP1 to communicate with the Sanity API */
  'network-check.slow-protocol-warning.description':
    'Twoja przeglądarka używa przestarzałego protokołu HTTP do komunikacji z Sanity. Może to skutkować znacznym pogorszeniem wydajności.',
  /** Text for link that takes the user to the Sanity documentation to learn more about the HTTP1 issue */
  'network-check.slow-protocol-warning.learn-more-button.text': 'Dowiedz się więcej',
  /** Tooltip for the link that takes the user to the Sanity documentation about the HTTP1 issue */
  'network-check.slow-protocol-warning.learn-more-button.tooltip':
    'Otwiera dokumentację Sanity w nowej karcie',
  /** Text for link that takes the user to the Sanity documentation to learn more about the HTTP1 issue */
  'network-check.slow-protocol-warning.snooze-button.text': 'Nie pokazuj ponownie w tej sesji',
  /** Title text for the warning dialog when browser is using HTTP1 to communicate with the Sanity API */
  'network-check.slow-protocol-warning.title': 'Masz włączony hamulec',

  /** Button label for "Create new document" button */
  'new-document.button': 'Utwórz',
  /**
   * Tooltip message displayed when hovering/activating the "Create new document" action,
   * when there are templates/types available for creation
   */
  'new-document.create-new-document-label': 'Nowy dokument…',
  /** Placeholder for the "filter" input within the new document menu */
  'new-document.filter-placeholder': 'Filtruj',
  /** Loading indicator text within the new document menu */
  'new-document.loading': 'Ładowanie…',
  /** Accessibility label for the list displaying options in the new document menu */
  'new-document.new-document-aria-label': 'Nowy dokument',
  /** Message for when there are no document type options in the new document menu */
  'new-document.no-document-types-found': 'Nie znaleziono typów dokumentów',
  /**
   * Tooltip message displayed when hovering/activating the "Create new document" action,
   * when there are no templates/types to create from
   */
  'new-document.no-document-types-label': 'Brak typów dokumentów',
  /** Message for when no results are found for a specific search query in the new document menu */
  'new-document.no-results': 'Brak wyników dla <strong>{{searchQuery}}</strong>',
  /** Aria label for the button that opens the "Create new document" popover/dialog */
  'new-document.open-dialog-aria-label': 'Utwórz nowy dokument',
  /** Title for "Create new document" dialog */
  'new-document.title': 'Utwórz nowy dokument',

  /** @deprecated Label for button that will make the browser reload when users' studio version is out-of-date */
  'package-version.new-package-available.reload-button': 'Odśwież',
  /** @deprecated Title of the alert for studio users when packages in their studio are out-of-date */
  'package-version.new-package-available.title': 'Sanity Studio jest gotowe do aktualizacji!',

  /** Accessible name and tooltip for the button that clears the selected global perspective */
  'perspective.action.clear': 'Wyczyść wybór',

  /** Label for action to invite members to the current studio project */
  'presence.action.manage-members': 'Zarządzaj członkami',
  /** Accessibility label for presence menu button */
  'presence.aria-label': 'Kto jest obecny',
  /** Message description for when no one else is currently present */
  'presence.no-one-else-description': 'Zaproś osoby do projektu, aby zobaczyć ich status online.',
  /** Message title for when no one else is currently present */
  'presence.no-one-else-title': 'Nikogo innego tu nie ma',
  /** Message for when a user is not in a document (displayed in the global presence menu) */
  'presence.not-in-a-document': 'Nie w dokumencie',
  /** Tooltip content text for presence menu button */
  'presence.tooltip-content': 'Kto jest obecny',
  /** Tooltip text for document previews when one user is editing the document in a release */
  'presence.tooltip.one': '{{displayName}} edytuje teraz ten dokument w wydaniu „{{releaseTitle}}”',
  /** Tooltip text for document previews when one user is editing a published or draft document */
  'presence.tooltip.one-without-release': '{{displayName}} edytuje teraz ten dokument',
  /** Tooltip text for document previews when multiple users are editing the document */
  'presence.tooltip.other': undefined, // '{{count}} people are editing this document right now'
  /** Release title used in the document preview presence tooltip when the release has no title */
  'presence.tooltip.untitled-release': 'Bez tytułu',

  /** Fallback title shown when a preview does not provide a title */
  'preview.default.title-fallback': 'Bez tytułu',
  /** Fallback preview value for types that have "no value" (eg null, undefined) */
  'preview.fallback.no-value': '(brak wartości)',
  /** Alternative text for image being shown while image is being uploaded, in previews */
  'preview.image.file-is-being-uploaded.alt-text': 'Obraz jest aktualnie przesyłany',

  /** Compact relative time in the past, in days, eg "3 days ago" (plural) */
  'relative-time.compact.days-ago_few': undefined, // '{{count}} days ago'
  /** Compact relative time in the past, in days, eg "3 days ago" (plural) */
  'relative-time.compact.days-ago_many': undefined, // '{{count}} days ago'
  /** Compact relative time in the past, in days, eg "3 days ago" (singular) */
  'relative-time.compact.days-ago_one': '{{count}} dzień temu',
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
  'relative-time.just-now': 'przed chwilą',

  /** Action message to add document to new release */
  'release.action.add-to-new-release': 'Dodaj do wydania',
  /** Action message to add document to release */
  'release.action.add-to-release': 'Dodaj do {{title}}',
  /** Tooltip message for document that is already added to release */
  'release.action.already-exists-in-release': 'Dokument już istnieje w wydaniu',
  /** Action message for when document is already in release  */
  'release.action.already-in-release': 'Już w wydaniu {{title}}',
  /** Action message for when you click to view all versions you can copy the current document to */
  'release.action.copy-to': 'Kopiuj wersję do',
  /** Action message for creating new releases */
  'release.action.create-new': 'Nowe wydanie',
  /** Description for toast when version creation failed */
  'release.action.create-version.failure': 'Nie udało się utworzyć wersji',
  /** Action message for deleting a scheduled publish */
  'release.action.delete-schedule': 'Usuń harmonogram',
  /** Action message for when document is already in release  */
  'release.action.discard-version': 'Odrzuć wersję',
  /** Description for toast when version discarding failed */
  'release.action.discard-version.failure': 'Nie udało się odrzucić wersji',
  /** Tooltip/label for the action that opens the release edit dialog on the detail page */
  'release.action.edit-details': 'Edytuj szczegóły',
  /** Action message for editing the schedule of a scheduled publish */
  'release.action.edit-schedule': 'Edytuj harmonogram',
  /** Action message for when a new release is created off an existing version, draft or published document */
  'release.action.new-release': 'Nowe wydanie',
  /** Explanation provided when releases can't be created because the workspace release limit has been reached */
  'release.action.new-release.limit-reached': undefined, // 'This workspace is limited to {{count}} release'
  'release.action.new-release.limit-reached_few': undefined, // 'This workspace is limited to {{count}} releases'
  'release.action.new-release.limit-reached_many': undefined, // 'This workspace is limited to {{count}} releases'
  'release.action.new-release.limit-reached_other': undefined, // 'This workspace is limited to {{count}} releases'
  /** Action message for pausing a scheduled draft so it can be edited */
  'release.action.pause-to-edit': 'Wstrzymaj, aby edytować',
  /** Tooltip message for not having permissions for creating new releases */
  'release.action.permission.error': 'Nie masz uprawnień do wykonania tej akcji',
  /** Action message for running a scheduled draft immediately */
  'release.action.publish-now': 'Opublikuj teraz',
  /** Error message description for when a version is reverted from being unpublished */
  'release.action.revert-unpublish-version.failure.description':
    'Spróbuj ponownie lub sprawdź połączenie. Dokument nadal zostanie cofnięty z publikacji wraz z wydaniem.',
  /** Error message title for when a version is reverted from being unpublished */
  'release.action.revert-unpublish-version.failure.title':
    'Nie udało się cofnąć ustawienia niepublikowania przy wydaniu.',
  /** Action message description for when a version is reverted from being unpublished */
  'release.action.revert-unpublish-version.success.description': 'Możesz teraz edytować tę wersję.',
  /** Action message title for when a version is reverted from being unpublished */
  'release.action.revert-unpublish-version.success.title':
    'Pomyślnie cofnięto ustawienie niepublikowania przy wydaniu.',
  /** Action message for scheduling a paused draft */
  'release.action.schedule-publish': 'Zaplanuj publikację',
  /** Error message for when a version is set to be unpublished */
  'release.action.unpublish-version.failure':
    'Nie udało się ustawić wersji jako nieopublikowanej w wydaniu',
  /** Action message for when a version is set to be unpublished successfully */
  'release.action.unpublish-version.success':
    'Pomyślnie ustawiono <strong>{{title}}</strong> jako nieopublikowane w wydaniu',
  /** Action message for when the view release is pressed */
  'release.action.view-release': 'Zobacz wydanie',
  /** Action message for when the view scheduled drafts is pressed */
  'release.action.view-scheduled-drafts': 'Zobacz zaplanowane szkice',
  /** Label for banner when release is scheduled */
  'release.banner.scheduled-for-publishing-on': 'Zaplanowano do publikacji na {{date}}',
  /** Label for button to show other variants in the document perspective list */
  'release.chip.button.other-variants_few': undefined, // '+{{count}} variants'
  /** Label for button to show other variants in the document perspective list */
  'release.chip.button.other-variants_many': undefined, // '+{{count}} variants'
  /** Label for button to show other variants in the document perspective list */
  'release.chip.button.other-variants_one': '+{{count}} wariant',
  /** Label for button to show other variants in the document perspective list */
  'release.chip.button.other-variants_other': undefined, // '+{{count}} variants'
  /** Label for button to show other versions in the document perspective list */
  'release.chip.button.other-versions_few': undefined, // '+{{count}} versions'
  /** Label for button to show other versions in the document perspective list */
  'release.chip.button.other-versions_many': undefined, // '+{{count}} versions'
  /** Label for button to show other versions in the document perspective list*/
  'release.chip.button.other-versions_one': '+{{count}} wersja',
  /** Label for button to show other versions in the document perspective list */
  'release.chip.button.other-versions_other': undefined, // '+{{count}} versions'
  /** Label for Draft chip in document header */
  'release.chip.draft': 'Szkic',
  /** Label for Draft chip in global header */
  'release.chip.global.drafts': 'Szkice',
  /** Label for Published chip in document header */
  'release.chip.published': 'Opublikowane',
  /** Label for tooltip in chip when document is in an archived release */
  'release.chip.tooltip.archived': 'To wydanie jest zarchiwizowane i nie może być edytowane.',
  /** Label for tooltip in chip with the created date */
  'release.chip.tooltip.created-date': 'Utworzono {{date}}',
  /** Label for tooltip in draft chip when it's a live edit document */
  'release.chip.tooltip.draft-disabled.live-edit':
    'Ten dokument jest w trybie edycji na żywo, szkice są wyłączone',
  /** Label for tooltip in chip with the lasted edited date */
  'release.chip.tooltip.edited-date': 'Edytowano {{date}}',
  /** Label for tooltip in chip when document is intended for a future release that hasn't been scheduled */
  'release.chip.tooltip.intended-for-date': 'Przeznaczone na {{date}}',
  /** Label for tooltip in chip when there is no recent draft edits */
  'release.chip.tooltip.no-edits': 'Brak edycji',
  /** Label for tooltip in chip when document isn't published */
  'release.chip.tooltip.not-published': 'Nieopublikowane',
  'release.chip.tooltip.other-variants_few': undefined, // '{{count}} variants'
  'release.chip.tooltip.other-variants_many': undefined, // '{{count}} variants'
  'release.chip.tooltip.other-variants_one': 'Jeden wariant',
  'release.chip.tooltip.other-variants_other': undefined, // '{{count}} variants'
  'release.chip.tooltip.other-versions_few': undefined, // '{{count}} additional versions outside of releases'
  'release.chip.tooltip.other-versions_many': undefined, // '{{count}} additional versions outside of releases'
  'release.chip.tooltip.other-versions_one': 'Jedna dodatkowa wersja poza wydaniami',
  'release.chip.tooltip.other-versions_other': undefined, // '{{count}} additional versions outside of releases'
  /** Label for tooltip in chip with the published date */
  'release.chip.tooltip.published-date': 'Opublikowano {{date}}',
  /** Label for tooltip in chip when document is in a release that has been scheduled */
  'release.chip.tooltip.scheduled-for-date': 'Zaplanowano na {{date}}',
  /** Label for tooltip in scheduled chip without a known date */
  'release.chip.tooltip.unknown-date': 'Nieznana data',
  /** Label for tooltip on deleted release */
  'release.deleted-tooltip': 'To wydanie zostało usunięte',
  /** Title for copying version to a new release dialog */
  'release.dialog.copy-to-release.title': 'Skopiuj wersję do nowego wydania',
  /** Title for action create a release */
  'release.dialog.create.confirm': 'Utwórz wydanie',
  /** Title for creating releases dialog */
  'release.dialog.create.title': 'Nowe wydanie',
  /** Body text when deleting scheduled draft and draft is already up to date */
  'release.dialog.delete-schedule-draft.body-already-current':
    'Usunąć ten zaplanowany szkic? Twój szkic jest już aktualny.',
  /** Body text when deleting scheduled draft and changes will be saved to draft */
  'release.dialog.delete-schedule-draft.body-will-save-to-draft':
    'Usunąć ten zaplanowany szkic? Twoje zmiany zostaną zapisane w szkicu.',
  /** Body text when deleting scheduled draft with checkbox shown for user choice */
  'release.dialog.delete-schedule-draft.body-with-choice': 'Usunąć ten zaplanowany szkic?',
  /** Confirm button text for deleting a scheduled draft */
  'release.dialog.delete-schedule-draft.confirm': 'Tak, usuń harmonogram',
  /** Checkbox label for copying scheduled draft to draft before deletion */
  'release.dialog.delete-schedule-draft.copy-checkbox':
    'Zachowaj moje zaplanowane zmiany, kopiując je do szkicu (zalecane)',
  /** Explanation text shown when scheduled draft has different changes than current draft */
  'release.dialog.delete-schedule-draft.different-changes-explanation':
    'Twój zaplanowany szkic zawiera inne zmiany niż Twój obecny szkic.',
  /** Header for the dialog confirming deletion of a scheduled draft */
  'release.dialog.delete-schedule-draft.header': 'Usuń zaplanowany szkic',
  /** Explanation text shown when the current draft could not be read */
  'release.dialog.delete-schedule-draft.unresolved-draft-explanation':
    'Nie udało się wczytać Twojej bieżącej wersji roboczej. Skopiowanie zaplanowanych zmian nadpisze ją.',
  /** Explanation text shown when the scheduled draft could not be read */
  'release.dialog.delete-schedule-draft.unresolved-scheduled-draft-explanation':
    'Nie udało się wczytać Twojej zaplanowanej wersji roboczej. Jej skopiowanie może nadpisać Twoją wersję roboczą nieprawidłową treścią.',
  /** Body text for change schedule dialog */
  'release.dialog.edit-schedule.body': 'Wybierz nową datę i godzinę dla zaplanowanej publikacji.',
  /** Confirm button text for change schedule dialog */
  'release.dialog.edit-schedule.confirm': 'Zaktualizuj harmonogram',
  /** Header for change schedule dialog */
  'release.dialog.edit-schedule.header': 'Zmień harmonogram',
  /** Label for the save action in the edit release dialog */
  'release.dialog.edit.confirm': 'Zapisz',
  /** Field label for the release description in the edit release dialog */
  'release.dialog.edit.description-label': 'Opis',
  /** Title for the edit release dialog */
  'release.dialog.edit.title': 'Edytuj wydanie',
  /** Field label for the release title in the edit release dialog */
  'release.dialog.edit.title-label': 'Tytuł',
  /** Body text for the dialog confirming running a scheduled draft immediately */
  'release.dialog.publish-scheduled-draft.body':
    'Czy na pewno chcesz opublikować ten zaplanowany szkic natychmiast?',
  /** Confirm button text for running a scheduled draft immediately */
  'release.dialog.publish-scheduled-draft.confirm': 'Tak, uruchom teraz',
  /** Header for the dialog confirming running a scheduled draft immediately */
  'release.dialog.publish-scheduled-draft.header': 'Opublikuj szkic teraz',
  /** Label for description in tooltip to explain release types */
  'release.dialog.tooltip.description':
    'Służy to wyłącznie do planowania, podglądów i wskazówek, czy dokumenty są ze sobą w konflikcie. Ustawienie tutaj czasu nie zaplanuje wydania. Nadal trzeba będzie uruchomić lub zaplanować wydanie, gdy wszystkie dokumenty będą gotowe.',
  /** Label for noting that a release time is not final */
  'release.dialog.tooltip.note': 'Zawsze możesz to później zmienić.',
  /** Title for tooltip to explain release time */
  'release.dialog.tooltip.title': 'Przybliżony czas wydania',
  /** The placeholder text when the release doesn't have a description */
  'release.form.placeholder-describe-release': 'Opisz wydanie…',
  /** Tooltip for button to hide release visibility */
  'release.layer.hide': 'Ukryj wydanie',
  /** Label for the release menu */
  'release.menu.label': 'Menu wydania',
  /** Menu item label for scheduled drafts */
  'release.menu.scheduled-drafts': 'Zobacz zaplanowane szkice',
  /** Menu item label for scheduled drafts, in the releases menu of a studio with the variants beta */
  'release.menu.scheduled-drafts-variants': 'Zobacz zaplanowane wersje robocze',
  /** Tooltip for the release menu */
  'release.menu.tooltip': 'Akcje',
  /** Menu item label for viewing content releases */
  'release.menu.view-releases': 'Zobacz wydania treści',
  /** Menu item label for viewing content releases, in the releases menu of a studio with the variants beta */
  'release.menu.view-releases-variants': 'Wyświetl wydania treści',
  /** Label above a release's title in the navbar perspective chip's tooltip */
  'release.navbar.chip-label.release': 'Wydanie',
  /** Label above "Drafts" or "Published" in the navbar perspective chip's tooltip */
  'release.navbar.chip-label.version': 'Wersja',
  /** Label for draft perspective in navbar */
  'release.navbar.drafts': 'Szkice',
  /** Placeholder for the releases perspective filter. */
  'release.navbar.filter-placeholder': 'Znajdź wersję lub wydanie',
  /** Placeholder for the perspective filter in a studio with content releases off, where the menu lists no releases. */
  'release.navbar.filter-placeholder-no-releases': 'Szukaj wersji…',
  /** Placeholder for the releases perspective filter in a studio with the variants beta. */
  'release.navbar.filter-placeholder-variants': 'Szukaj wersji i wydań…',
  /** Accessible name for the chevron that opens the releases menu */
  'release.navbar.open-releases': 'Otwórz wydania',
  /** Label for published releases in navbar */
  'release.navbar.published': 'Opublikowane',
  /** Tooltip for releases navigation in navbar */
  'release.navbar.tooltip': 'Zobacz harmonogram',
  /** Accessible label for the link that opens a release's page from the global perspective menu */
  'release.navbar.view-release-aria-label': 'Wyświetl wydanie {{title}}',
  /** The placeholder text when the release doesn't have a title */
  'release.placeholder-untitled-release': 'Wydanie bez tytułu',
  /** Description for warning that the published schedule time is in the past */
  'release.schedule-dialog.publish-date-in-past-warning': 'Zaplanuj na przyszłą datę i godzinę.',
  /** Label for date picker when scheduling a release */
  'release.schedule-dialog.select-publish-date-label': 'Opublikuj dnia',
  /** The toast description that will be shown when the user has a release perspective which is now archived */
  'release.toast.archived-release.description': 'To wydanie zostało odpięte',
  /** The toast title that will be shown when the user has a release perspective which is now archived */
  'release.toast.archived-release.title': "Wydanie '{{title}}' zostało zarchiwizowane",
  /** The toast title that will be shown the creating a release fails */
  'release.toast.create-release-error.title': 'Nie udało się utworzyć wydania',
  /** Error toast for deleting a scheduled draft */
  'release.toast.delete-schedule-draft.error':
    'Nie udało się usunąć zaplanowanego dokumentu szkicu <strong>{{title}}</strong>: {{error}}',
  /** Success toast for deleting a scheduled draft */
  'release.toast.delete-schedule-draft.success':
    'Zaplanowany dokument szkicu <strong>{{title}}</strong> został usunięty.',
  /** The toast title shown when saving edits to a release's details fails */
  'release.toast.edit-release-error.title': 'Nie udało się zapisać szczegółów wydania',
  /** The toast title that will be shown when the user has a release perspective which is now deleted
   * @deprecated – no longer needed
   * */
  'release.toast.not-found-release.title': "Nie można znaleźć wydania '{{title}}'",
  /** Error toast for pausing a scheduled draft */
  'release.toast.pause-scheduled-draft.error':
    'Nie udało się wstrzymać zaplanowanego dokumentu szkicu <strong>{{title}}</strong>: {{error}}',
  /** Error toast for running a scheduled publish immediately */
  'release.toast.publish-scheduled-draft.error':
    'Nie udało się opublikować zaplanowanego dokumentu szkicu <strong>{{title}}</strong>: {{error}}',
  /** Success toast for running a scheduled publish immediately */
  'release.toast.publish-scheduled-draft.success':
    'Zaplanowany dokument szkicu <strong>{{title}}</strong> został opublikowany.',
  /** The toast description that will be shown when the user has a release perspective which is now published */
  'release.toast.published-release.description': 'To wydanie zostało odpięte',
  /** The toast title that will be shown when the user has a release perspective which is now published */
  'release.toast.published-release.title': "Wydanie '{{title}}' zostało opublikowane",
  /** The toast title shown when a link selects a release in a studio with content releases off. `{{name}}` is the release id from the link */
  'release.toast.releases-off-perspective.title':
    'Wydania są wyłączone w tym studiu, więc ten link otwiera się bez swojego wydania',
  /** Error toast for rescheduling a draft */
  'release.toast.reschedule-scheduled-draft.error':
    'Nie udało się zmienić harmonogramu zaplanowanego dokumentu szkicu <strong>{{title}}</strong>: {{error}}',
  /** Success toast for rescheduling a draft */
  'release.toast.reschedule-scheduled-draft.success':
    'Harmonogram zaplanowanego dokumentu szkicu <strong>{{title}}</strong> został zmieniony.',
  /** Error toast for scheduling a paused draft */
  'release.toast.schedule-publish.error': 'Nie udało się zaplanować szkicu: {{error}}',
  /** Success toast for scheduling a paused draft */
  'release.toast.schedule-publish.success': 'Zaplanowano wersję roboczą pomyślnie',
  /** The toast title that will be shown when the user has a scheduled draft perspective which is now published */
  'release.toast.scheduled-draft-published.title': 'Zaplanowany szkic został opublikowany',
  /** Label for when a version of a document has already been added to the release */
  'release.tooltip.already-added': 'Wersja tego dokumentu została już dodana',
  /** Label for when a release is scheduled / scheduling and a user can't add a document version to it */
  'release.tooltip.locked':
    'To wydanie zostało zaplanowane. Anuluj planowanie, aby dodać więcej dokumentów.',
  /** Label for the release type 'as soon as possible' */
  'release.type.asap': 'Jak najszybciej',
  /** Label for the release type 'at time', meaning it's a release with a scheduled date */
  'release.type.scheduled': 'W wyznaczonym czasie',
  /** Label for the release type 'undecided' */
  'release.type.undecided': 'Nieokreślony',
  /** Tooltip for the dropdown to show all versions of document */
  'release.version-list.tooltip': 'Zobacz wszystkie wersje dokumentu',

  /** Button text for contacting support in the releases misconfiguration dialog */
  'releases.upsell.misconfiguration.contact-support': 'Skontaktuj się z pomocą techniczną',
  /** Header for the releases misconfiguration dialog */
  'releases.upsell.misconfiguration.header': 'Problem z konfiguracją wydań treści',
  /** Message shown in the releases misconfiguration dialog */
  'releases.upsell.misconfiguration.message':
    'Wydania treści są włączone dla Twojego projektu, ale wygląda na to, że występuje problem z konfiguracją limitów wydań. Skontaktuj się z pomocą techniczną, aby prawidłowo skonfigurować wydania treści.',

  /** Confirm button text for the schedule publish dialog */
  'schedule-publish-dialog.confirm': 'Zaplanuj',
  /** Description for the schedule publish dialog */
  'schedule-publish-dialog.description':
    'Wybierz, kiedy ten dokument powinien zostać opublikowany.',
  /** Header for the schedule publish dialog */
  'schedule-publish-dialog.header': 'Zaplanuj publikację szkicu',

  /** Title for a scheduled draft release */
  'scheduled-drafts.release.title': 'Zaplanowana publikacja',

  /** Label for the dataset of the workspace whose schema failed to compile */
  'schema-errors.location.dataset': 'Dataset',
  /** Label for the project ID of the workspace whose schema failed to compile */
  'schema-errors.location.project-id': 'ID projektu',
  /** Label for the source within the workspace whose schema failed to compile
   * @deprecated no longer in use
   */
  'schema-errors.location.source': 'Źródło',
  /** Title for the section naming the workspace whose schema failed to compile */
  'schema-errors.location.title': 'Lokalizacja błędu',
  /** Label for the workspace whose schema failed to compile */
  'schema-errors.location.workspace': 'Przestrzeń robocza',
  /** Title for the schema errors screen */
  'schema-errors.title': 'Błędy schematu',

  /** Accessibility label to open search action when the search would go fullscreen (eg on narrower screens) */
  'search.action-open-aria-label': 'Otwórz wyszukiwanie',
  /** Action label for adding a search filter */
  'search.action.add-filter': 'Dodaj filtr',
  /** Action label for clearing search filters */
  'search.action.clear-filters': 'Wyczyść filtry',
  /** Label for action to clear recent searches */
  'search.action.clear-recent-searches': 'Wyczyść ostatnie wyszukiwania',
  /** Accessibility label for action to clear all currently applied document type filters */
  'search.action.clear-type-filters-aria-label': 'Wyczyść zaznaczone filtry',
  /** Label for action to clear all currently applied document type filters */
  'search.action.clear-type-filters-label': 'Wyczyść',
  /** Accessibility label for when the search is full screen (on narrow screens) and you want to close the search */
  'search.action.close-search-aria-label': 'Zamknij wyszukiwanie',
  /** Accessibility label for filtering by document type */
  'search.action.filter-by-document-type-aria-label': 'Filtruj według typu dokumentu',
  /** Accessibility action label for removing an already applied search filter */
  'search.action.remove-filter-aria-label': 'Usuń filtr',
  /**
   * Text displayed when either no document type(s) have been selected, or we need a fallback,
   * eg "Search for all types".
   */
  'search.action.search-all-types': 'Wyszukaj wszystkie dokumenty',
  /**
   * Text displayed when we are able to determine one or more document types that will be used for
   * searching, and can fit within the space assigned by the design.
   */
  'search.action.search-specific-types': 'Wyszukaj {{types, list}}',
  /**
   * Text displayed when we are able to determine one or more document types that will be used for
   * searching, but cannot list them all within the space assigned by the design, so we need an
   * additional "and X more" suffix. Allows using pluralization suffixes, eg `_one`, `_other` etc.
   */
  'search.action.search-specific-types-truncated': undefined, // 'Search for {{types, list}} +{{count}} more'
  /** Dialog title for action to select an asset of unknown type */
  'search.action.select-asset': 'Wybierz zasób',
  /** Dialog title for action to select a file asset */
  'search.action.select-asset_file': 'Wybierz plik',
  /** Dialog title for action to select an image asset */
  'search.action.select-asset_image': 'Wybierz obraz',
  /** Accessibility label for when the search is full screen (on narrow screens) and you want to hide filters */
  'search.action.toggle-filters-aria-label_hide': 'Ukryj filtry',
  /** Accessibility label for when the search is full screen (on narrow screens) and you want to show filters */
  'search.action.toggle-filters-aria-label_show': 'Pokaż filtry',
  /** Label for when the search is full screen (on narrow screens) and you want to hide filters */
  'search.action.toggle-filters-label_hide': 'Ukryj filtry',
  /** Label for when the search is full screen (on narrow screens) and you want to show filters */
  'search.action.toggle-filters-label_show': 'Pokaż filtry',
  /** Tooltip text for the global search button */
  'search.button.tooltip': 'Szukaj',
  /**
   * A list of provided types (use `list` formatter preferably).
   */
  'search.document-type-list': '{{types, list}}',
  /**
   * In the context of a list of document types - no filtering selection has been done,
   * thus the default is "all types".
   */
  'search.document-type-list-all-types': 'Wszystkie typy',
  /**
   * A list of provided types that has been truncated - more types are included but not displayed,
   * thus we need to indicate that there are more. Allows using pluralization suffixes,
   * eg `_one`, `_other` etc.
   */
  'search.document-type-list-truncated': undefined, // '{{types, list}} +{{count}} more'
  /** Accessibility label for list displaying the available document types */
  'search.document-types-aria-label': 'Typy dokumentów',
  /** Label for when no document types matching the filter are found */
  'search.document-types-no-matches-found': 'Brak dopasowań dla {{filter}}',
  /** Description for error when a filter cannot be displayed, describes that you should check the schema */
  'search.error.display-filter-description':
    'Może to wskazywać na nieprawidłowe opcje zdefiniowane w schemacie.',
  /** Title for error when a filter cannot be displayed (mainly a developer-oriented error) */
  'search.error.display-filter-title': 'Wystąpił błąd podczas wyświetlania tego filtra.',
  /** Description for error when no valid asset source is found, describes that you should check the the current studio config */
  'search.error.no-valid-asset-source-check-config-description':
    'Upewnij się, że jest włączone w pliku konfiguracyjnym twojego studia.',
  /** Description for error when no valid asset source is found, describes that only the default asset is supported */
  'search.error.no-valid-asset-source-only-default-description':
    'Obecnie obsługiwane jest tylko domyślne źródło zasobów.',
  /** Title for error when no valid asset sources found */
  'search.error.no-valid-asset-source-title': 'Nie znaleziono prawidłowych źródeł zasobów.',
  /** Helpful description for when search returned an error that we are not able to describe in detail */
  'search.error.unspecified-error-help-description':
    'Spróbuj ponownie lub sprawdź swoje połączenie',
  /** Title label for when search returned an error that we are not able to describe in detail */
  'search.error.unspecified-error-title': 'Coś poszło nie tak podczas wyszukiwania',
  /**
   * Label for "All fields", a label that appears above the list of available fields when filtering.
   * If one or more document type has been chosen as filter, this label is replaced with a group of
   * fields per selected document type
   */
  'search.filter-all-fields-header': 'Wszystkie pola',
  /** Label for the action of changing from one file to a different file in asset search filter */
  'search.filter-asset-change_file': 'Zmień plik',
  /** Label for the action of changing from one image to a different image in asset search filter */
  'search.filter-asset-change_image': 'Zmień obraz',
  /** Label for the action of clearing the currently selected asset in an image/file filter */
  'search.filter-asset-clear': 'Wyczyść',
  /** Label for the action of selecting a file in asset search filter */
  'search.filter-asset-select_file': 'Wybierz plik',
  /** Label for the action of selecting an image in asset search filter */
  'search.filter-asset-select_image': 'Wybierz obraz',
  /** Label for boolean filter - false */
  'search.filter-boolean-false': 'Fałsz',
  /** Label for boolean filter - true */
  'search.filter-boolean-true': 'Prawda',
  /** Accessibility label for list that lets you filter fields by title, when adding a new filter in search */
  'search.filter-by-title-aria-label': 'Filtruj według tytułu',
  /** Accessibility label for date filter input */
  'search.filter-date-aria-label': 'Data',
  /** Accessibility label for selecting end date on the date range search filter */
  'search.filter-date-range-end-date-aria-label': 'Data końcowa',
  /** Accessibility label for selecting start date on the date range search filter */
  'search.filter-date-range-start-date-aria-label': 'Data początkowa',
  /**
   * Label for "Days"/"Months"/"Years" when selecting it as unit in "X days ago" search filter.
   * Capitalized, as it would be listed in a dropdown.
   */
  'search.filter-date-unit_days': 'Dni',
  'search.filter-date-unit_months': 'Miesiące',
  'search.filter-date-unit_years': 'Lata',
  /** Accessibility label for selecting the unit (day/month/year) when adding "X days ago" search filter */
  'search.filter-date-unit-aria-label': 'Wybierz jednostkę',
  /** Accessibility label for the input value (days/months/years) when adding "X days ago" search filter */
  'search.filter-date-value-aria-label': 'Wartość jednostki',
  /** Label for "field description" shown in tooltip when navigating list of possible fields to filter */
  'search.filter-field-tooltip-description': 'Opis pola',
  /** Label for "field name" shown in tooltip when navigating list of possible fields to filter */
  'search.filter-field-tooltip-name': 'Nazwa pola',
  /** Label for "Used in document types", a list of the document types a field appears in. Shown in tooltip when navigating list of possible fields to filter */
  'search.filter-field-tooltip-used-in-document-types': 'Używane w typach dokumentów',
  /** Label for when no fields/filters are found for the given term */
  'search.filter-no-matches-found': 'Brak dopasowań dla {{filter}}',
  /** Placeholder value for maximum numeric value filter */
  'search.filter-number-max-value-placeholder': 'Maksymalna wartość',
  /** Placeholder value for minimum numeric value filter */
  'search.filter-number-min-value-placeholder': 'Minimalna wartość',
  /** Placeholder value for the number filter */
  'search.filter-number-value-placeholder': 'Wartość',
  /** Placeholder for the "Filter" input, when narrowing possible fields/filters */
  'search.filter-placeholder': 'Filtr',
  /** Label for the action of clearing the currently selected document in a reference filter */
  'search.filter-reference-clear': 'Wyczyść',
  /**
   * Label for "shared fields", a label that appears above a list of fields that all filtered types
   * have in common, when adding a new filter. For instance, if "book" and "employee" both have a
   * "title" field, this field would be listed under "shared fields".
   * */
  'search.filter-shared-fields-header': 'Wspólne pola',
  /** Placeholder value for the string filter */
  'search.filter-string-value-placeholder': 'Wartość',
  /** Label/placeholder prompting user to select one of the predefined, allowed values for a string field */
  'search.filter-string-value-select-predefined-value': 'Wybierz…',
  /** Accessibility label for the "Filters" list, that is shown when using "Add filter" in search (plural) */
  'search.filters-aria-label_few': undefined, // 'Filters'
  /** Accessibility label for the "Filters" list, that is shown when using "Add filter" in search (plural) */
  'search.filters-aria-label_many': undefined, // 'Filters'
  /** Accessibility label for the "Filters" list, that is shown when using "Add filter" in search (singular) */
  'search.filters-aria-label_one': 'Filtr',
  /** Accessibility label for the "Filters" list, that is shown when using "Add filter" in search (plural) */
  'search.filters-aria-label_other': undefined, // 'Filters'
  /** Label for instructions on how to use the search - displayed when no recent searches are available */
  'search.instructions': 'Użyj <ControlsIcon/>, aby doprecyzować wyszukiwanie',
  /** Helpful description for when no search results are found */
  'search.no-results-help-description':
    'Spróbuj użyć innego słowa kluczowego lub dostosuj swoje filtry',
  /** Title label for when no search results are found */
  'search.no-results-title': 'Nie znaleziono wyników',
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
    '<Field/> <Operator>ma</Operator> <Value>{{count}} element</Value>',
  'search.operator.array-count-equal.description_other': undefined, // '<Field/> <Operator>has</Operator> <Value>{{count}} items</Value>'
  'search.operator.array-count-equal.name': 'ilość wynosi',
  'search.operator.array-count-gt.description_few': undefined, // '<Field/> <Operator>has ></Operator> <Value>{{count}} items</Value>'
  'search.operator.array-count-gt.description_many': undefined, // '<Field/> <Operator>has ></Operator> <Value>{{count}} items</Value>'
  'search.operator.array-count-gt.description_one':
    '<Field/> <Operator>ma ></Operator> <Value>{{count}} element</Value>',
  'search.operator.array-count-gt.description_other': undefined, // '<Field/> <Operator>has ></Operator> <Value>{{count}} items</Value>'
  'search.operator.array-count-gt.name': 'ilość większa niż',
  'search.operator.array-count-gte.description_few': undefined, // '<Field/> <Operator>has ≥</Operator> <Value>{{count}} items</Value>'
  'search.operator.array-count-gte.description_many': undefined, // '<Field/> <Operator>has ≥</Operator> <Value>{{count}} items</Value>'
  'search.operator.array-count-gte.description_one':
    '<Field/> <Operator>ma ≥</Operator> <Value>{{count}} element</Value>',
  'search.operator.array-count-gte.description_other': undefined, // '<Field/> <Operator>has ≥</Operator> <Value>{{count}} items</Value>'
  'search.operator.array-count-gte.name': 'ilość większa lub równa',
  'search.operator.array-count-lt.description_few': undefined, // '<Field/> <Operator>has <</Operator> <Value>{{count}} items</Value>'
  'search.operator.array-count-lt.description_many': undefined, // '<Field/> <Operator>has <</Operator> <Value>{{count}} items</Value>'
  'search.operator.array-count-lt.description_one':
    '<Field/> <Operator>ma <</Operator> <Value>{{count}} element</Value>',
  'search.operator.array-count-lt.description_other': undefined, // '<Field/> <Operator>has <</Operator> <Value>{{count}} items</Value>'
  'search.operator.array-count-lt.name': 'ilość mniejsza niż',
  'search.operator.array-count-lte.description_few': undefined, // '<Field/> <Operator>has ≤</Operator> <Value>{{count}} items</Value>'
  'search.operator.array-count-lte.description_many': undefined, // '<Field/> <Operator>has ≤</Operator> <Value>{{count}} items</Value>'
  'search.operator.array-count-lte.description_one':
    '<Field/> <Operator>ma ≤</Operator> <Value>{{count}} element</Value>',
  'search.operator.array-count-lte.description_other': undefined, // '<Field/> <Operator>has ≤</Operator> <Value>{{count}} items</Value>'
  'search.operator.array-count-lte.name': 'ilość mniejsza lub równa',
  'search.operator.array-count-not-equal.description_few': undefined, // '<Field/> <Operator>does not have</Operator> <Value>{{count}} items</Value>'
  'search.operator.array-count-not-equal.description_many': undefined, // '<Field/> <Operator>does not have</Operator> <Value>{{count}} items</Value>'
  'search.operator.array-count-not-equal.description_one':
    '<Field/> <Operator>nie ma</Operator> <Value>{{count}} elementu</Value>',
  'search.operator.array-count-not-equal.description_other': undefined, // '<Field/> <Operator>does not have</Operator> <Value>{{count}} items</Value>'
  'search.operator.array-count-not-equal.name': 'ilość nie jest równa',
  /**
   * Array should have a count within the range of given filter values.
   * Gets passed `{{from}}` and `{{to}}` values.
   **/
  'search.operator.array-count-range.description':
    '<Field/> <Operator>ma między</Operator> <Value>{{from}} → {{to}} elementów</Value>',
  'search.operator.array-count-range.name': 'ilość jest pomiędzy',
  'search.operator.array-list-includes.description':
    '<Field/> <Operator>zawiera</Operator> <Value>{{value}}</Value>',
  'search.operator.array-list-includes.name': 'zawiera',
  'search.operator.array-list-not-includes.description':
    '<Field/> <Operator>nie zawiera</Operator> <Value>{{value}}</Value>',
  'search.operator.array-list-not-includes.name': 'nie zawiera',
  'search.operator.array-reference-includes.description':
    '<Field/> <Operator>zawiera</Operator> <Value>{{value}}</Value>',
  'search.operator.array-reference-includes.name': 'zawiera',
  'search.operator.array-reference-not-includes.description':
    '<Field/> <Operator>nie zawiera</Operator> <Value>{{value}}</Value>',
  'search.operator.array-reference-not-includes.name': 'nie zawiera',
  'search.operator.asset-file-equal.description':
    '<Field/> <Operator>jest</Operator> <Value>{{value}}</Value>',
  'search.operator.asset-file-equal.name': 'jest',
  'search.operator.asset-file-not-equal.description':
    '<Field/> <Operator>nie jest</Operator> <Value>{{value}}</Value>',
  'search.operator.asset-file-not-equal.name': 'nie jest',
  'search.operator.asset-image-equal.description':
    '<Field/> <Operator>jest</Operator> <Value>{{value}}</Value>',
  'search.operator.asset-image-equal.name': 'jest',
  'search.operator.asset-image-not-equal.description':
    '<Field/> <Operator>nie jest</Operator> <Value>{{value}}</Value>',
  'search.operator.asset-image-not-equal.name': 'nie jest',
  /**
   * Boolean value should be the given filter value (true/false).
   * Context passed is `true` and `false`, allowing for more specific translations:
   * - `search.operator.boolean-equal.description_true`
   * - `search.operator.boolean-equal.description_false`
   */
  'search.operator.boolean-equal.description':
    '<Field/> <Operator>jest</Operator> <Value>{{value}}</Value>',
  'search.operator.boolean-equal.name': 'jest',
  'search.operator.date-after.description':
    '<Field/> <Operator>jest po</Operator> <Value>{{value}}</Value>',
  'search.operator.date-after.name': 'po',
  'search.operator.date-before.description':
    '<Field/> <Operator>jest przed</Operator> <Value>{{value}}</Value>',
  'search.operator.date-before.name': 'przed',
  'search.operator.date-equal.description':
    '<Field/> <Operator>jest</Operator> <Value>{{value}}</Value>',
  'search.operator.date-equal.name': 'jest',
  'search.operator.date-last.description':
    '<Field/> <Operator>jest w ciągu ostatnich</Operator> <Value>{{value}}</Value>',
  'search.operator.date-last.name': 'ostatni',
  'search.operator.date-not-equal.description':
    '<Field/> <Operator>nie jest</Operator> <Value>{{value}}</Value>',
  'search.operator.date-not-equal.name': 'nie jest',
  'search.operator.date-range.description': '<Field/> <Operator>jest pomiędzy</Operator> <Value/>',
  'search.operator.date-range.name': 'jest pomiędzy',
  'search.operator.date-time-after.description':
    '<Field/> <Operator>jest po</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-after.name': 'po',
  'search.operator.date-time-before.description':
    '<Field/> <Operator>jest przed</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-before.name': 'przed',
  'search.operator.date-time-equal.description':
    '<Field/> <Operator>jest</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-equal.name': 'jest',
  'search.operator.date-time-last.description':
    '<Field/> <Operator>jest w ciągu ostatnich</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-last.name': 'ostatni',
  'search.operator.date-time-not-equal.description':
    '<Field/> <Operator>nie jest</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-not-equal.name': 'nie jest',
  'search.operator.date-time-range.description':
    '<Field/> <Operator>jest pomiędzy</Operator> <Value/>',
  'search.operator.date-time-range.name': 'jest pomiędzy',
  'search.operator.defined.description':
    '<Field/> <Operator>jest</Operator> <Value>niepusty</Value>',
  'search.operator.defined.name': 'niepusty',
  'search.operator.not-defined.description':
    '<Field/> <Operator>jest</Operator> <Value>pusty</Value>',
  'search.operator.not-defined.name': 'pusty',
  'search.operator.number-equal.description':
    '<Field/> <Operator>jest</Operator> <Value>{{value}}</Value>',
  'search.operator.number-equal.name': 'jest',
  'search.operator.number-gt.description':
    '<Field/> <Operator>></Operator> <Value>{{value}}</Value>',
  'search.operator.number-gt.name': 'większy niż',
  'search.operator.number-gte.description':
    '<Field/> <Operator>≥</Operator> <Value>{{value}}</Value>',
  'search.operator.number-gte.name': 'większy lub równy',
  'search.operator.number-lt.description':
    '<Field/> <Operator><</Operator> <Value>{{value}}</Value>',
  'search.operator.number-lt.name': 'mniej niż',
  'search.operator.number-lte.description':
    '<Field/> <Operator>≤</Operator> <Value>{{value}}</Value>',
  'search.operator.number-lte.name': 'mniej niż lub równy',
  'search.operator.number-not-equal.description':
    '<Field/> <Operator>nie jest</Operator> <Value>{{value}}</Value>',
  'search.operator.number-not-equal.name': 'nie jest',
  'search.operator.number-range.description':
    '<Field/> <Operator>jest pomiędzy</Operator> <Value>{{from}} → {{to}}</Value>',
  'search.operator.number-range.name': 'jest pomiędzy',
  'search.operator.portable-text-contains.description':
    '<Field/> <Operator>zawiera</Operator> <Value>{{value}}</Value>',
  'search.operator.portable-text-contains.name': 'zawiera',
  'search.operator.portable-text-equal.description':
    '<Field/> <Operator>jest</Operator> <Value>{{value}}</Value>',
  'search.operator.portable-text-equal.name': 'jest',
  'search.operator.portable-text-not-contains.description':
    '<Field/> <Operator>nie zawiera</Operator> <Value>{{value}}</Value>',
  'search.operator.portable-text-not-contains.name': 'nie zawiera',
  'search.operator.portable-text-not-equal.description':
    '<Field/> <Operator>nie jest</Operator> <Value>{{value}}</Value>',
  'search.operator.portable-text-not-equal.name': 'nie jest',
  'search.operator.reference-asset-file.description':
    '<Field/> <Operator>→</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-asset-file.name': 'plik',
  'search.operator.reference-asset-image.description':
    '<Field/> <Operator>→</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-asset-image.name': 'obraz',
  'search.operator.reference-document.description':
    '<Field/> <Operator>→</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-document.name': 'dokument',
  'search.operator.reference-equal.description':
    '<Field/> <Operator>jest</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-equal.name': 'jest',
  'search.operator.reference-not-equal.description':
    '<Field/> <Operator>nie jest</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-not-equal.name': 'nie jest',
  'search.operator.slug-contains.description':
    '<Field/> <Operator>zawiera</Operator> <Value>{{value}}</Value>',
  'search.operator.slug-contains.name': 'zawiera',
  'search.operator.slug-equal.description':
    '<Field/> <Operator>jest</Operator> <Value>{{value}}</Value>',
  'search.operator.slug-equal.name': 'jest',
  'search.operator.slug-not-contains.description':
    '<Field/> <Operator>nie zawiera</Operator> <Value>{{value}}</Value>',
  'search.operator.slug-not-contains.name': 'nie zawiera',
  'search.operator.slug-not-equal.description':
    '<Field/> <Operator>nie jest</Operator> <Value>{{value}}</Value>',
  'search.operator.slug-not-equal.name': 'nie jest',
  'search.operator.string-contains.description':
    '<Field/> <Operator>zawiera</Operator> <Value>{{value}}</Value>',
  'search.operator.string-contains.name': 'zawiera',
  'search.operator.string-equal.description':
    '<Field/> <Operator>jest</Operator> <Value>{{value}}</Value>',
  'search.operator.string-equal.name': 'jest',
  'search.operator.string-list-equal.description':
    '<Field/> <Operator>jest</Operator> <Value>{{value}}</Value>',
  'search.operator.string-list-equal.name': 'jest',
  'search.operator.string-list-not-equal.description':
    '<Field/> <Operator>nie jest</Operator> <Value>{{value}}</Value>',
  'search.operator.string-list-not-equal.name': 'nie jest',
  'search.operator.string-not-contains.description':
    '<Field/> <Operator>nie zawiera</Operator> <Value>{{value}}</Value>',
  'search.operator.string-not-contains.name': 'nie zawiera',
  'search.operator.string-not-equal.description':
    '<Field/> <Operator>nie jest</Operator> <Value>{{value}}</Value>',
  'search.operator.string-not-equal.name': 'nie jest',
  /** Label for the "Best match" search ordering type */
  'search.ordering.best-match-label': 'Najlepsze dopasowanie',
  /** Label for the "Created: Oldest first" search ordering type */
  'search.ordering.created-ascending-label': 'Utworzone: Najstarsze pierwsze',
  /** Label for the "Created: Newest first" search ordering type */
  'search.ordering.created-descending-label': 'Utworzone: Najnowsze pierwsze',
  /** Label for the "Updated: Oldest first" search ordering type */
  'search.ordering.updated-ascending-label': 'Zaktualizowane: Najstarsze pierwsze',
  /** Label for the "Updated: Newest first" search ordering type */
  'search.ordering.updated-descending-label': 'Zaktualizowane: Najnowsze pierwsze',
  /** Placeholder text for the global search input field */
  'search.placeholder': 'Szukaj',
  /** Accessibility label for the recent searches section, shown when no valid search terms has been given */
  'search.recent-searches-aria-label': 'Ostatnie wyszukiwania',
  /** Label/heading shown for the recent searches section */
  'search.recent-searches-label': 'Ostatnie wyszukiwania',
  /** Accessibility label for the search results section, shown when the user has typed valid terms */
  'search.search-results-aria-label': 'Wyniki wyszukiwania',

  /** Accessibility label for the navbar status button */
  'status-button.aria-label': 'Status konfiguracji',

  'time-zone.action.search-for-timezone-placeholder': 'Wyszukaj miasto lub strefę czasową',
  'time-zone.action.select-local-time-zone': 'Wybierz lokalną strefę czasową',
  'time-zone.dialog-info.content-releases':
    'Wybrana strefa czasowa zmieni sposób wyświetlania dat w wydaniach treści.',
  'time-zone.dialog-info.input':
    'Wybrana strefa czasowa zmieni sposób wyświetlania dat tylko dla tego pola wejściowego w tym dokumencie.',
  'time-zone.dialog-info.scheduled-publishing':
    'Wybrana strefa czasowa zmieni sposób wyświetlania dat w harmonogramach.',
  'time-zone.local-time': 'czas lokalny',
  'time-zone.time-zone': 'Strefa czasowa',
  /**
   * Tooltip content for the time zone dialog
   * @deprecated no longer in use
   */
  'time-zone.time-zone-tooltip-content-releases':
    'Wyświetlanie wydań w {{alternativeName}} GMT{{offset}}',
  'time-zone.time-zone-tooltip-input':
    'Wyświetlanie <em>{{title}}</em> w {{alternativeName}} GMT{{offset}}',
  /**
   * Tooltip content for the time zone dialog
   * @deprecated no longer in use
   */
  'time-zone.time-zone-tooltip-scheduled-publishing':
    'Wyświetlanie harmonogramów w {{alternativeName}} GMT{{offset}}',

  /** Title for the changes tooltip in the history inspector*/
  'timeline.changes.title': 'Zmiany dokonane przez',
  /** Description for error when the timeline for the given document can't be loaded */
  'timeline.error.load-document-changes-description':
    'Transakcje historii dokumentu nie zostały dotknięte.',
  /** Title for error when the timeline for the given document can't be loaded */
  'timeline.error.load-document-changes-title':
    'Wystąpił błąd podczas pobierania zmian w dokumencie.',
  /** Description for error when the timeline for the given document can't be loaded */
  'timeline.error.load-document-changes-version-description':
    'Włącz API zdarzeń w konfiguracji Studio, aby wyświetlić historię dokumentu.',
  /** Title for error when the timeline for the given version document can't be loaded */
  'timeline.error.load-document-changes-version-title':
    'Historia wersji dokumentów jest dostępna tylko przez API zdarzeń.',
  /** Error description for when the document doesn't have history */
  'timeline.error.no-document-history-description':
    'Po zmianie zawartości dokumentu, wersje dokumentu pojawią się w tym menu.',
  /** Error title for when the document doesn't have history */
  'timeline.error.no-document-history-title': 'Brak historii dokumentu',
  /** Error prompt when revision cannot be loaded */
  'timeline.error.unable-to-load-revision': 'Nie można załadować wersji',
  /** Label for when the timeline item is the latest in the history */
  'timeline.latest': 'Najnowsze',
  /** Label for latest revision for timeline menu dropdown */
  'timeline.latest-revision': 'Najnowsza wersja',
  /**
   * Label for latest revision for timeline menu dropdown
   * @deprecated as of `v3.47.0` `timeline.latest-revision` should be used instead. Note: _usage_ of this key is deprecated, but Studios on `< v3.47.0` still require this key to be _defined_
   * */
  'timeline.latest-version': 'Najnowsza wersja',
  /** The aria-label for the list of revisions in the timeline */
  'timeline.list.aria-label': 'Wersje dokumentu',
  /** Label for loading history */
  'timeline.loading-history': 'Ładowanie historii…',
  'timeline.no-previous-events': 'Brak poprzednich wydarzeń',
  /** Label shown in review changes timeline when a document has been created */
  'timeline.operation.created': 'Utworzono',
  /** Label shown in review changes timeline when a document has been created, with a timestamp */
  'timeline.operation.created_timestamp': 'Utworzono: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document was initially created */
  'timeline.operation.created-initial': 'Utworzono',
  /** Label shown in review changes timeline when a document was initially created, with a timestamp */
  'timeline.operation.created-initial_timestamp': 'Utworzono: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document has been deleted */
  'timeline.operation.deleted': 'Usunięto',
  /** Label shown in review changes timeline when a document has been deleted, with a timestamp */
  'timeline.operation.deleted_timestamp': 'Usunięto: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a draft document has been created*/
  'timeline.operation.draft-created': 'Utworzono szkic',
  /** Label shown in review changes timeline when a draft document has been created, with a timestamp */
  'timeline.operation.draft-created_timestamp': 'Utworzono szkic: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a draft has been discarded */
  'timeline.operation.draft-discarded': 'Odrzucono szkic',
  /** Label shown in review changes timeline when a draft has been discarded, with a timestamp */
  'timeline.operation.draft-discarded_timestamp': 'Odrzucono szkic: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a draft has been edited */
  'timeline.operation.edited-draft': 'Edytowano',
  /** Label shown in review changes timeline when a draft has been edited, with a timestamp */
  'timeline.operation.edited-draft_timestamp': 'Edytowano: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document has been edited live */
  'timeline.operation.edited-live': 'Edytowano na żywo',
  /** Label shown in review changes timeline when a document has been edited live, with a timestamp */
  'timeline.operation.edited-live_timestamp': 'Edytowano na żywo: {{timestamp, datetime}}',
  /** Label shown in review changes timeline event when transactions have been deleted by retention policy */
  'timeline.operation.history-cleared': 'Usunięto przez politykę retencji',
  /** Label shown in review changes timeline when a document was published */
  'timeline.operation.published': 'Opublikowano',
  /** Label shown in review changes timeline when a document was published, with a timestamp */
  'timeline.operation.published_timestamp': 'Opublikowano: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document was unpublished */
  'timeline.operation.unpublished': 'Cofnięto publikację',
  /** Label shown in review changes timeline when a document was unpublished, with a timestamp */
  'timeline.operation.unpublished_timestamp': 'Cofnięto publikację: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document version has been created */
  'timeline.operation.version-created': 'Utworzono wersję',
  /** Label shown in review changes timeline when a document version has been created, with a timestamp */
  'timeline.operation.version-created_timestamp': 'Utworzono wersję: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document version has been discarded */
  'timeline.operation.version-discarded': 'Odrzucono wersję',
  /** Label shown in review changes timeline when a document version has been discarded, with a timestamp */
  'timeline.operation.version-discarded_timestamp': 'Odrzucono wersję: {{timestamp, datetime}}',
  /**
   * Label for determining since which version the changes for timeline menu dropdown are showing.
   * Receives the time label as a parameter (`timestamp`).
   */
  'timeline.since': 'Od: {{timestamp, datetime}}',
  /** Label for missing change version for timeline menu dropdown are showing */
  'timeline.since-version-missing': 'Od: nieznana wersja',

  /** Aria label for the action buttons in the PTE toolbar */
  'toolbar.portable-text.action-button-aria-label': '{{action}}',

  /** Accessibility label for the breadcrumb menu */
  'tree-editing-dialog.breadcrumbs.menu': 'Menu ścieżki nawigacyjnej',
  /** Title placeholder for search input in array of objects */
  'tree-editing-dialog.search-placeholder': 'Szukaj',
  /** Menu aria label for the search menu */
  'tree-editing-dialog.search.menu-label': 'Menu wyszukiwania',
  /** Title label for when no search results are found on the tree of objects */
  'tree-editing-dialog.search.no-results-title': 'Nie znaleziono wyników',
  /** Label to close the sidebar */
  'tree-editing-dialog.sidebar.action.close': 'Zamknij pasek boczny',
  /** Collapse label the menu item in the sidebar  */
  'tree-editing-dialog.sidebar.action.collapse': 'Zwiń',
  /** Label to close the dialog */
  'tree-editing-dialog.sidebar.action.done': 'Gotowe',
  /** Exapnd label the menu item in the sidebar  */
  'tree-editing-dialog.sidebar.action.expand': 'Rozwiń',
  /** Label to open the sidebar */
  'tree-editing-dialog.sidebar.action.open': 'Otwórz pasek boczny',

  /** Label for action to claim a project created through unauthenticated provisioning */
  'user-menu.action.claim-project': 'Przejmij ten projekt',
  'user-menu.action.free-trial_few': undefined, // '{{count}} days left in trial'
  'user-menu.action.free-trial_many': undefined, // '{{count}} days left in trial'
  /** Label for button showing the free trial days left */
  'user-menu.action.free-trial_one': '{{count}} dzień pozostały w okresie próbnym',
  'user-menu.action.free-trial_other': undefined, // '{{count}} days left in trial'
  /** Label for the button showed after trial ended */
  'user-menu.action.free-trial-finished': 'Przejdź z wersji darmowej',
  /** Label for action to invite members to the current sanity project */
  'user-menu.action.invite-members': 'Zaproś członków',
  /** Accessibility label for action to invite members to the current sanity project */
  'user-menu.action.invite-members-aria-label': 'Zaproś członków',
  /** Label for action to manage the current sanity project */
  'user-menu.action.manage-project': 'Zarządzaj projektem',
  /** Accessibility label for the action to manage the current project */
  'user-menu.action.manage-project-aria-label': 'Zarządzaj projektem',
  /** Tooltip helper text when portable text annotation is disabled for empty block*/
  'user-menu.action.portable-text.annotation-disabled_empty-block':
    'Nie można zastosować {{name}} do pustego bloku',
  /** Tooltip helper text when portable text annotation is disabled for multiple blocks */
  'user-menu.action.portable-text.annotation-disabled_multiple-blocks':
    'Nie można zastosować {{name}} do wielu bloków',
  /** Label for action to sign out of the current sanity project */
  'user-menu.action.sign-out': 'Wyloguj się',
  /** Title for appearance section for the current studio (dark / light / system scheme) */
  'user-menu.appearance-title': 'Wygląd',
  /** Label for close menu button for user menu */
  'user-menu.close-menu': 'Zamknij menu',
  /** Description for using the "dark theme" in the appearance user menu */
  'user-menu.color-scheme.dark-description': 'Użyj ciemnego wyglądu',
  /** Title for using the "dark theme" in the appearance user menu */
  'user-menu.color-scheme.dark-title': 'Ciemny',
  /** Description for using the "light theme" in the appearance user menu */
  'user-menu.color-scheme.light-description': 'Użyj jasnego wyglądu',
  /** Title for using the "light theme" in the appearance user menu */
  'user-menu.color-scheme.light-title': 'Jasny',
  /** Description for using "system apparence" in the appearance user menu */
  'user-menu.color-scheme.system-description': 'Użyj wyglądu systemowego',
  /** Title for using system apparence in the appearance user menu */
  'user-menu.color-scheme.system-title': 'Systemowy',
  /** Title for locale section for the current studio */
  'user-menu.locale-title': 'Język',
  /** Label for tooltip to show which provider the currently logged in user is using */
  'user-menu.login-provider': 'Zalogowano przez {{providerTitle}}',
  /** Label for open menu button for user menu */
  'user-menu.open-menu': 'Otwórz menu',

  /** Placeholder of every search field that filters variant definitions: the Variants overview and the variant creation form's picker */
  'variants.definitions.search.placeholder': 'Szukaj definicji wariantów…',
  /** In a list of variant definitions, the heading above the ones the document has a version in, with how many */
  'variants.definitions.section.of-document': undefined, // 'Variants of this document ({{count}})'
  /** In a list of variant definitions, the heading above the ones the document has no version in yet */
  'variants.definitions.section.other': 'Inne warianty',

  /** Label for other users' agent bundle versions */
  'version.agent-bundle.agent-changes': 'Zmiany agenta',
  /** Label for the current user's agent bundle versions */
  'version.agent-bundle.proposed-changes': 'Proponowane zmiany',

  /**
   * Label for action to add a workspace (currently a developer-oriented action, as this will
   * lead to the documentation on workspace configuration)
   */
  'workspaces.action.add-workspace': 'Dodaj przestrzeń roboczą',
  /**
   * Label for action to choose a different workspace, in the case where you are not logged in,
   * have selected a workspace, and are faced with the authentication options for the selected
   * workspace. In other words, label for the action shown when you have reconsidered which
   * workspace to authenticate in.
   */
  'workspaces.action.choose-another-workspace': 'Wybierz inną przestrzeń roboczą',
  /** Label for title to switch workspace before workspaces are listed */
  'workspaces.action.switch-workspace': 'Przełącz obszar roboczy',
  /** Label for heading that indicates that you can choose your workspace */
  'workspaces.choose-your-workspace-label': 'Wybierz swoją przestrzeń roboczą',
  /** Label for the workspace menu */
  'workspaces.select-workspace-aria-label': 'Wybierz przestrzeń roboczą',
  /** Button label for opening the workspace switcher */
  'workspaces.select-workspace-label': 'Wybierz obszar roboczy',
  /** Tooltip for the workspace menu */
  'workspaces.select-workspace-tooltip': 'Wybierz przestrzeń roboczą',
  /** Title for Workplaces dropdown menu */
  'workspaces.title': 'Obszary robocze',
})
