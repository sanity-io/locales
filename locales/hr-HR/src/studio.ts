import {removeUndefinedLocaleResources} from 'sanity'

export default removeUndefinedLocaleResources({
  /** "Configuration issue" header */
  'about-dialog.configuration-issue.header': 'Otkriven problem s konfiguracijom',
  /** Message shown if sanity.cli.ts is missing deployment.appId */
  'about-dialog.configuration-issue.missing-appid':
    'Automatska ažuriranja su omogućena, ali nije konfiguriran <code>deployment.appId</code> u <code>sanity.cli.ts</code>. Ovaj Studio se ažurira protiv <strong>najnovijeg</strong> kanala.',
  /** "View documentation" link for auto-updating studios */
  'about-dialog.configuration-issue.missing-appid.view-documentation': 'Pogledaj dokumentaciju',
  /** "Disabled" status for auto-updates in About-dialog */
  'about-dialog.version-info.auto-updates.disabled': 'Onemogućeno',
  /** "Enabled" status for auto-updates in About-dialog */
  'about-dialog.version-info.auto-updates.enabled': 'Omogućeno',
  /** @deprecated "Auto Updates" status header in About-dialog */
  'about-dialog.version-info.auto-updates.header': 'Automatska ažuriranja',
  /** "How to enable" next to Disabled state for Auto updates in version info dialog */
  'about-dialog.version-info.auto-updates.how-to-enable': 'Kako omogućiti',
  /** "Manage version" link text */
  'about-dialog.version-info.auto-updates.manage-version': 'Upravljanje verzijom',
  /** Text displayed on the "Copy to clipboard"-button after clicked */
  'about-dialog.version-info.copy-to-clipboard-button.copied-text':
    'Kopirano u međuspremnik. Sretno lijepljenje!',
  /** "Copy to Clipboard" button text for copying version details from About-dialog */
  'about-dialog.version-info.copy-to-clipboard-button.text': 'Kopiraj u međuspremnik',
  /** "Current version" header in version info dialog  */
  'about-dialog.version-info.current-version.header': 'Trenutna verzija',
  /** Deprecation warning in About-dialog: the running (or pinned) version is deprecated */
  'about-dialog.version-info.deprecated.current':
    'Verzija v{{version}} je zastarjela i više se ne bi trebala koristiti.',
  /** Deprecation warning in About-dialog: header */
  'about-dialog.version-info.deprecated.header': 'Zastarjela verzija',
  /** Deprecation warning in About-dialog: what to do when the studio is auto-updating but pinned to the deprecated version */
  'about-dialog.version-info.deprecated.next-step.pinned':
    'Ovaj Studio je prikvačen na zastarjelu verziju. Odaberite drugu verziju u opciji Upravljanje verzijom.',
  /** Deprecation warning in About-dialog: what to do when the studio is not auto-updating */
  'about-dialog.version-info.deprecated.next-step.upgrade':
    'Ažurirajte paket sanity na noviju verziju i ponovno implementirajte Studio.',
  /** Deprecation warning in About-dialog: link to the upgrade guide for studios that are not auto-updating */
  'about-dialog.version-info.deprecated.next-step.upgrade.learn-how': 'Saznajte kako ažurirati',
  /** Deprecation warning in About-dialog: the reason given when the version was deprecated */
  'about-dialog.version-info.deprecated.reason': 'Razlog: {{reason}}',
  /** @deprecated "How to upgrade" link text */
  'about-dialog.version-info.how-to-upgrade': 'Kako nadograditi',
  /** "Latest version" header in version info dialog */
  'about-dialog.version-info.latest-version.header': 'Najnovija verzija',
  /** Info text when auto updates is enabled and a new version is available */
  'about-dialog.version-info.new-auto-update-version-available': 'Dostupna je nova verzija',
  /** "New version" header in version info dialog - Note that this is not necessary a *higher* version compared to current:
   *  It's a new version configured for auto updates which in some cases could even be a version below current  */
  'about-dialog.version-info.new-version.text': 'Nova verzija',
  /** "Reload"-button when auto updates is enabled and a new version is available */
  'about-dialog.version-info.reload': 'Ponovno učitaj',
  /** "Reload to update"-tooltip when auto updates is enabled and a new version is available */
  'about-dialog.version-info.reload-to-update': 'Ponovno učitaj Studio za ažuriranje',
  /** "Deprecated" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.deprecated': 'Zastarjelo',
  /** "Development" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.development': 'Razvoj',
  /** "New version available" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.new-version-available': 'Dostupna je nova verzija',
  /** "Prerelease" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.prerelease': 'Predizdanje',
  /** "Up to date" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.up-to-date': 'Ažurirano',
  /** @deprecated "Up to date" status in About-dialog */
  'about-dialog.version-info.up-to-date': 'Ažurno',
  /** "Upgrade"-button text */
  'about-dialog.version-info.update-button.text': 'Ažuriraj',
  /** "Upgrade"-button tooltip text */
  'about-dialog.version-info.update-button.tooltip': 'Saznajte kako ažurirati Sanity Studio',
  /** "User agent" header in About-dialog */
  'about-dialog.version-info.user-agent.header': 'Korisnički agent',
  /** "View on GitHub" link from version info dialog */
  'about-dialog.version-info.view-on-github': 'Pogledaj na GitHubu',

  /** The text used in the tooltip shown in the dialog close button */
  'announcement.dialog.close': 'Zatvori',
  /** Aria label to be used in the dialog close button */
  'announcement.dialog.close-label': 'Zatvori dijalog',
  /**Text to be used in the tooltip in the button in the studio announcement card */
  'announcement.floating-button.dismiss': 'Zatvori',
  /**Aria label to be used in the floating button in the studio announcement card, to dismiss the card */
  'announcement.floating-button.dismiss-label': 'Odbaci obavijesti',
  /**Aria label to be used in the floating button in the studio announcement card */
  'announcement.floating-button.open-label': 'Otvori obavijesti',

  /** Menu item for deleting the asset */
  'asset-source.asset-list.menu.delete': 'Izbriši',
  /** Menu item for showing where a particular asset is used */
  'asset-source.asset-list.menu.show-usage': 'Prikaži upotrebu',
  /** Header in usage dialog for file assets */
  'asset-source.asset-usage-dialog.header_file': 'Dokumenti koji koriste datoteku',
  /** Header in usage dialog for image assets */
  'asset-source.asset-usage-dialog.header_image': 'Dokumenti koji koriste sliku',
  /** Text shown in usage dialog when loading documents using the selected asset */
  'asset-source.asset-usage-dialog.loading': 'Učitavanje…',
  /** Browse button text */
  'asset-source.browse-button.text': 'Odaberi',
  /** Text for cancel action in delete-asset dialog */
  'asset-source.delete-dialog.action.cancel': 'Odustani',
  /** Text for "confirm delete" action in delete-asset dialog */
  'asset-source.delete-dialog.action.delete': 'Izbriši',
  /** Dialog header for delete-asset dialog when deleting a file */
  'asset-source.delete-dialog.header_file': 'Izbriši datoteku',
  /** Dialog header for delete-asset dialog when deleting an image */
  'asset-source.delete-dialog.header_image': 'Izbriši sliku',
  /** Text shown in delete dialog when loading documents using the selected asset */
  'asset-source.delete-dialog.loading': 'Učitavanje…',
  /** Message confirming to delete *named* file */
  'asset-source.delete-dialog.usage-list.confirm-delete-file_named':
    'Na putu ste da izbrišete datoteku <strong>{{filename}}}</strong> i njene metapodatke. Jeste li sigurni?',
  /** Message confirming to delete *unnamed* file */
  'asset-source.delete-dialog.usage-list.confirm-delete-file_unnamed':
    'Na putu ste da izbrišete datoteku i njene metapodatke. Jeste li sigurni?',
  /** Message confirming to delete *named* image */
  'asset-source.delete-dialog.usage-list.confirm-delete-image_named':
    'Na putu ste da izbrišete sliku <strong>{{filename}}</strong> i njene metapodatke. Jeste li sigurni?',
  /** Message confirming to delete *unnamed* image */
  'asset-source.delete-dialog.usage-list.confirm-delete-image_unnamed':
    'Na putu ste da izbrišete sliku i njene metapodatke. Jeste li sigurni?',
  /** Alt text showing on image preview in delete asset dialog  */
  'asset-source.delete-dialog.usage-list.image-preview-alt': 'Pregled slike',
  /** Warning message showing when *named* file can't be deleted because it is in use */
  'asset-source.delete-dialog.usage-list.warning-file-is-in-use_named':
    '{{filename}} se ne može izbrisati jer se koristi. Da biste izbrisali ovu datoteku, prvo morate ukloniti sve njene upotrebe.',
  /** Warning message showing when *unnamed* file can't be deleted because it is in use */
  'asset-source.delete-dialog.usage-list.warning-file-is-in-use_unnamed':
    'Ova datoteka se ne može izbrisati jer se koristi. Da biste je izbrisali, prvo morate ukloniti sve njene upotrebe.',
  /** Warning message showing when *named* image can't be deleted because it is in use */
  'asset-source.delete-dialog.usage-list.warning-image-is-in-use_named':
    '{{filename}} se ne može izbrisati jer se koristi. Da biste izbrisali ovu sliku, prvo morate ukloniti sve njene upotrebe.',
  /** Warning message showing when *unnamed* image can't be deleted because it is in use */
  'asset-source.delete-dialog.usage-list.warning-image-is-in-use_unnamed':
    'Ova slika se ne može izbrisati jer se koristi. Da biste je izbrisali, prvo morate ukloniti sve njene upotrebe.',
  /** Text shown when the list of assets only include a specific set of types */
  'asset-source.dialog.accept-message':
    'Prikazuju se samo datoteke prihvaćenih tipova: <strong>{{acceptTypes}}</strong>',
  /** Select asset dialog cancel-button */
  'asset-source.dialog.button.cancel': 'Odustani',
  /** Select asset dialog select-button */
  'asset-source.dialog.button.select': 'Odaberi',
  /** Fallback title of the select asset dialog for files, when the input provides none */
  'asset-source.dialog.default-title_file': 'Odaberi datoteku',
  /** Fallback title of the select asset dialog for images, when the input provides none */
  'asset-source.dialog.default-title_image': 'Odaberi sliku',
  /** Fallback title of the select asset dialog for videos, when the input provides none */
  'asset-source.dialog.default-title_video': 'Odaberi videozapis',
  /** Keys shared between both image asset source and file asset source */
  /** Insert asset error */
  'asset-source.dialog.insert-asset-error':
    'Greška pri umetanju resursa. Za više informacija pogledajte konzolu.',
  /** Toast title shown when the list of assets failed to load */
  'asset-source.dialog.load-error': 'Učitavanje resursa nije uspjelo',
  /** Select asset dialog load more items */
  'asset-source.dialog.load-more': 'Učitaj više',
  /** Text shown when selecting a file but there's no files to select from
   * @deprecated no longer in use
   */
  'asset-source.dialog.no-assets_file': 'Nema datoteka',
  /** Text shown when selecting an image but there's no images to select from
   * @deprecated no longer in use
   */
  'asset-source.dialog.no-assets_image': 'Nema slika',
  'asset-source.file.asset-list.action.delete.disabled-cannot-delete-current-file':
    'Trenutno odabrana datoteka ne može biti obrisana',
  'asset-source.file.asset-list.action.delete.text': 'Obriši',
  'asset-source.file.asset-list.action.delete.title': 'Obriši datoteku',
  'asset-source.file.asset-list.action.select-file.title': 'Odaberi datoteku {{filename}}',
  'asset-source.file.asset-list.action.show-usage.title': 'Prikaži upotrebu',
  'asset-source.file.asset-list.delete-failed': 'Datoteka nije mogla biti obrisana',
  'asset-source.file.asset-list.delete-successful': 'Datoteka je obrisana',
  'asset-source.file.asset-list.header.date-added': 'Datum dodavanja',
  /** File asset source */
  'asset-source.file.asset-list.header.filename': 'Naziv datoteke',
  'asset-source.file.asset-list.header.size': 'Veličina',
  'asset-source.file.asset-list.header.type': 'Tip',
  /** Text displayed on button or menu invoking the file asset source */
  'asset-source.file.title': 'Prenesene datoteke',
  'asset-source.image.asset-list.delete-failed': 'Slika nije mogla biti obrisana',
  /** Image asset source */
  'asset-source.image.asset-list.delete-successful': 'Slika je obrisana',
  /** Text displayed on button or menu invoking the image asset source */
  'asset-source.image.title': 'Prenesene slike',
  'asset-source.usage-list.documents-using-file_named_few': undefined, // '{{count}} documents are using file <code>{{filename}}</code>'
  /** Built in asset source usage texts */
  'asset-source.usage-list.documents-using-file_named_one':
    'Jedan dokument koristi datoteku <code>{{filename}}</code>',
  'asset-source.usage-list.documents-using-file_named_other':
    '{{count}} dokumenata koristi datoteku <code>{{filename}}</code>',
  /** Text shown in usage dialog for a file asset when there are zero, one or more documents using the *named* file **/
  'asset-source.usage-list.documents-using-file_named_zero':
    'Niti jedan dokument ne koristi datoteku <code>{{filename}}</code>',
  'asset-source.usage-list.documents-using-file_unnamed_few': undefined, // '{{count}} documents are using this file'
  'asset-source.usage-list.documents-using-file_unnamed_one': 'Jedan dokument koristi ovu datoteku',
  'asset-source.usage-list.documents-using-file_unnamed_other':
    '{{count}} dokumenata koristi ovu datoteku',
  /** Text shown in usage dialog for a file asset when there are zero, one or more documents using the *unnamed* file **/
  'asset-source.usage-list.documents-using-file_unnamed_zero':
    'Niti jedan dokument ne koristi ovu datoteku',
  'asset-source.usage-list.documents-using-image_named_few': undefined, // '{{count}} documents are using image <code>{{filename}}</code>'
  'asset-source.usage-list.documents-using-image_named_one':
    'Jedan dokument koristi sliku <code>{{filename}}</code>',
  'asset-source.usage-list.documents-using-image_named_other':
    '{{count}} dokumenata koristi sliku <code>{{filename}}</code>',
  /** Text shown in usage dialog for an image asset when there are zero, one or more documents using the *named* image **/
  'asset-source.usage-list.documents-using-image_named_zero':
    'Niti jedan dokument ne koristi sliku <code>{{filename}}</code>',
  'asset-source.usage-list.documents-using-image_unnamed_few': undefined, // '{{count}} documents are using this image'
  'asset-source.usage-list.documents-using-image_unnamed_one': 'Jedan dokument koristi ovu sliku',
  'asset-source.usage-list.documents-using-image_unnamed_other':
    '{{count}} dokumenta koriste ovu sliku',
  /** Text shown in usage dialog for an image asset when there are zero, one or more documents using the *unnamed* image **/
  'asset-source.usage-list.documents-using-image_unnamed_zero':
    'Niti jedan dokument ne koristi ovu sliku',

  /** Common (all) Asset Source texts. Note that all translation keys starting with 'asset-source.' is for the built in asset source. */
  'asset-sources.common.uploader.upload-failed.description':
    'Za više informacija pogledajte konzolu.',
  'asset-sources.common.uploader.upload-failed.title': 'Prijenos nije uspio',
  /** Warning shown when an uploaded file already exists in the selected asset source */
  'asset-sources.common.warning.file-already-exist.description':
    'Koristi se postojeća datoteka pronađena u ovom izvoru.',
  'asset-sources.common.warning.file-already-exist.title': "Datoteka: '{{filename}}' već postoji",
  /** Menu Items for Dataset Asset Source (will be replaced with workspace name by default) */
  'asset-sources.dataset.file.title': 'Datoteke radnog prostora',
  'asset-sources.dataset.image.title': 'Slike radnog prostora',
  /** Accessible label for the button that closes a federated (workbench-brokered) asset source dialog */
  'asset-sources.federated.dialog.close-label': 'Zatvori dijalog',
  /** Error message shown when a federated (workbench-brokered) asset source view fails to load */
  'asset-sources.federated.error.unavailable':
    'Ovaj izvor resursa nije se uspio učitati. Zatvorite dijalog i pokušajte ponovno.',
  /** Error messages for the Media Library Asset Source  */
  'asset-sources.media-library.error.library-could-not-be-resolved':
    'Došlo je do pogreške pri pokušaju spajanja Medijske knjižnice.',
  /** Error message shown when no media library has been provisioned for the current organization */
  'asset-sources.media-library.error.no-media-library-provisioned':
    'Nije postavljena medijska knjižnica za ovu organizaciju.',
  /** Menu Items for Media Library Asset Source */
  'asset-sources.media-library.file.title': 'Medijska knjižnica',
  'asset-sources.media-library.image.title': 'Medijska knjižnica',
  /** Done button text */
  'asset-sources.media-library.open-in-source-dialog.button.done': 'Gotovo',
  /** Select new asset button text with target title */
  'asset-sources.media-library.open-in-source-dialog.button.select-new-asset':
    'Odaberite novu datoteku za "{{targetTitle}}"',
  'asset-sources.media-library.open-in-source-dialog.button.select-new-asset-fallback':
    'Odaberite novu datoteku',
  /** Title for the open in source dialog */
  'asset-sources.media-library.open-in-source-dialog.title': 'Uredi datoteku',
  /** Fallback title of the Media Library select dialog for files, when the input provides none */
  'asset-sources.media-library.select-dialog.title_file': 'Odabir datoteke za {{targetTitle}}',
  /** Fallback title of the Media Library select dialog for images, when the input provides none */
  'asset-sources.media-library.select-dialog.title_image': 'Odabir slike za {{targetTitle}}',
  /** Fallback title of the Media Library select dialog for videos, when the input provides none */
  'asset-sources.media-library.select-dialog.title_video': 'Odabir videozapisa za {{targetTitle}}',
  /** Title for the upload dialog (component mode) */
  'asset-sources.media-library.upload-dialog.title': 'Učitaj u Media Library',

  /** Banner shown on a document when the selected release has been archived */
  'banners.archived-release-banner.text': "Izdanje '<strong>{{title}}</strong>' je arhivirano.",
  /** Label when a release has been deleted by a different user */
  'banners.deleted-bundle-banner.text': "Izdanje '<strong>{{title}}</strong>' je izbrisano.",

  /** Action message for navigating to next month */
  'calendar.action.go-to-next-month': 'Idi na sljedeći mjesec',
  /** Action message for navigating to next year */
  'calendar.action.go-to-next-year': 'Idi na sljedeću godinu',
  /** Action message for navigating to previous month */
  'calendar.action.go-to-previous-month': 'Idi na prethodni mjesec',
  /** Action message for navigating to previous year */
  'calendar.action.go-to-previous-year': 'Idi na prethodnu godinu',
  'calendar.action.go-to-today': 'Danas',
  'calendar.action.go-to-today-aria-label': 'Idi na današnji dan',
  'calendar.action.go-to-tomorrow': 'Sutra',
  'calendar.action.go-to-yesterday': 'Jučer',
  /** Label for switch that controls whether or not to include time in given timestamp */
  'calendar.action.include-time-label': 'Uključi vrijeme',
  /** Action message for selecting the time */
  'calendar.action.select-time': 'Odaberi vrijeme',
  /** Action message for setting to the current time */
  'calendar.action.set-to-current-time': 'Postavi na trenutno vrijeme',
  /** Label for selecting an hour preset. Receives a `time` param as a string on hh:mm format and a `date` param as a Date instance denoting the preset date */
  'calendar.action.set-to-time-preset': '{{time}} na {{date, datetime}}',
  /** Aria label for button to open date picker */
  'calendar.button.aria-label': 'Otvori kalendar',
  /** Tooltip content for button to open datetime input */
  'calendar.button.tooltip-text': 'Odaberi datum',
  /** Error message displayed in calendar when entered date is not the correct format */
  'calendar.error.must-be-in-format': 'Mora biti u formatu: {{exampleDate}}',
  /** Month name for April */
  'calendar.month-names.april': 'Travanj',
  /** Month name for August */
  'calendar.month-names.august': 'Kolovoz',
  /** Month name for December */
  'calendar.month-names.december': 'Prosinac',
  /** Month name for February */
  'calendar.month-names.february': 'Veljača',
  /** Month name for January */
  'calendar.month-names.january': 'Siječanj',
  /** Month name for July */
  'calendar.month-names.july': 'Srpanj',
  /** Month name for June */
  'calendar.month-names.june': 'Lipanj',
  /** Month name for March */
  'calendar.month-names.march': 'Ožujak',
  /** Month name for May */
  'calendar.month-names.may': 'Svibanj',
  /** Month name for November */
  'calendar.month-names.november': 'Studeni',
  /** Month name for October */
  'calendar.month-names.october': 'Listopad',
  /** Month name for September */
  'calendar.month-names.september': 'Rujan',
  /** Short weekday name for Friday */
  'calendar.weekday-names.short.friday': 'Pet',
  /** Short weekday name for Monday */
  'calendar.weekday-names.short.monday': 'Pon',
  /** Short weekday name for Saturdayday */
  'calendar.weekday-names.short.saturday': 'Sub',
  /** Short weekday name for Sunday */
  'calendar.weekday-names.short.sunday': 'Ned',
  /** Short weekday name for Thursday */
  'calendar.weekday-names.short.thursday': 'Čet',
  /** Short weekday name for Tuesday */
  'calendar.weekday-names.short.tuesday': 'Uto',
  /** Short weekday name for Wednesday */
  'calendar.weekday-names.short.wednesday': 'Sri',

  /** Label for the close button label in Review Changes pane */
  'changes.action.close-label': 'Zatvori pregled promjena',
  /** Cancel label for revert button prompt action */
  'changes.action.revert-all-cancel': 'Odustani',
  /** Revert all confirm label for revert button action - used on prompt button + review changes pane */
  'changes.action.revert-all-confirm': 'Vrati sve promjene',
  /** Prompt for reverting all changes in document in Review Changes pane. Includes a count of changes. */
  'changes.action.revert-all-description': undefined, // 'Are you sure you want to revert all {{count}} changes?'
  /** Revert for confirming revert (plural) label for field change action */
  'changes.action.revert-changes-confirm-change_few': undefined, // 'Revert changes'
  /** Prompt for confirming revert change (singular) label for field change action */
  'changes.action.revert-changes-confirm-change_one': 'Vrati promjenu',
  /** Revert for confirming revert (plural) label for field change action */
  'changes.action.revert-changes-confirm-change_other': 'Vrati promjene',
  /** Prompt for reverting changes for a field change */
  'changes.action.revert-changes-description': 'Jeste li sigurni da želite vratiti promjene?',
  /** Prompt for reverting changes for a field change */
  'changes.action.revert-changes-description_few': undefined, // 'Are you sure you want to revert the changes?'
  /** Prompt for reverting changes for a group change, eg multiple changes */
  'changes.action.revert-changes-description_one': 'Jeste li sigurni da želite vratiti promjenu?',
  /** Label for when the action of the change was to set something that was previously empty, eg a field was given a value, an array item was added, an asset was selected or similar */
  'changes.added-label': 'Dodano',
  /** Array diff: An item was added in a given position (`{{position}}`) */
  'changes.array.item-added-in-position': 'Dodano na poziciju {{position}}',
  'changes.array.item-moved_down_few': undefined, // 'Moved {{count}} positions down'
  'changes.array.item-moved_down_one': 'Pomaknuto {{count}} poziciju dolje',
  'changes.array.item-moved_down_other': 'Pomaknuto {{count}} pozicija dolje',
  'changes.array.item-moved_up_few': undefined, // 'Moved {{count}} positions up'
  /**
   * Array diff: An item was moved within the array.
   * Receives `{{count}}` representing number of positions it moved.
   * Context is the direction of the move, either `up` or `down`.
   */
  'changes.array.item-moved_up_one': 'Pomaknuto {{count}} poziciju gore',
  'changes.array.item-moved_up_other': 'Pomaknuto {{count}} pozicija gore',
  /** Array diff: An item was removed from a given position (`{{position}}`) */
  'changes.array.item-removed-from-position': 'Uklonjeno s pozicije {{position}}',
  /** Accessibility label for the "change bar" shown when there are edits on a field-level */
  'changes.change-bar.aria-label': 'Pregledaj promjene',
  /** Label for when the action of the change was _not_ an add/remove, eg a text field changed value, an image was changed from one asset to another or similar */
  'changes.changed-label': 'Promijenjeno',
  /** Label and text for tooltip that indicates the authors of the changes */
  'changes.changes-by-author': 'Promjene od',
  /** Additional text shown in development mode when a diff component crashes during rendering */
  'changes.error-boundary.developer-info':
    'Provjerite konzolu za razvojne programere za više informacija',
  /** Text shown when a diff component crashes during rendering, triggering the error boundary */
  'changes.error-boundary.title': 'Prikazivanje promjena na ovom polju uzrokovalo je grešku',
  'changes.error-description': 'Nismo u mogućnosti učitati promjene za ovaj dokument.',
  /** Error title when changes could not be loaded */
  'changes.error-title': 'Došlo je do pogreške',
  /** Error message shown when the value of a field is not the expected one */
  'changes.error.incorrect-type-message':
    'Greška vrijednosti: Vrijednost je tipa "<code>{{actualType}}</code>", očekivano "<code>{{expectedType}}</code>"',
  /** File diff: Fallback title for the meta info section when there is no original filename to use  */
  'changes.file.meta-info-fallback-title': 'Bez naslova',
  /** The base-variant mark's tooltip, before the chips naming the base variant and the compared version: "Differs from [Default] [Draft]" */
  'changes.from-base-variant.differs-from': 'Razlikuje se od',
  /** The label displayed to indicate a document's value is different to its base variant. */
  'changes.from-base-variant.label': 'Promijenjeno u odnosu na osnovnu varijantu',
  /** In the comparison view, the field mark's tooltip chip naming the version the field is compared with: "Differs from [Reference]" */
  'changes.from-reference.reference': 'Referenca',
  /** Image diff: Text shown in tooltip when hovering hotspot that has changed in diff view */
  'changes.image.crop-changed': 'Promijenjen izrez',
  /** Image diff: Text shown if the previous image asset was deleted (shouldn't theoretically happen) */
  'changes.image.deleted': 'Slika obrisana',
  /** Image diff: Text shown if the image failed to be loaded when previewing it */
  'changes.image.error-loading-image': 'Greška pri učitavanju slike',
  /** Image diff: Text shown in tooltip when hovering hotspot that has changed in diff view */
  'changes.image.hotspot-changed': 'Promijenjeno žarište',
  /** Image diff: Fallback title for the meta info section when there is no original filename to use  */
  'changes.image.meta-info-fallback-title': 'Bez naslova',
  /** Image diff: Text shown if no asset has been set for the field (but has metadata changes) */
  'changes.image.no-asset-set': 'Slika nije postavljena',
  /** Image diff: Text shown when the from/to state has/had no image */
  'changes.image.no-image-placeholder': '(nema slike)',
  /** Label for the "from" value in the change inspector */
  'changes.inspector.from-label': 'Od',
  /** Label for the "meta" (field path, action etc) information in the change inspector */
  'changes.inspector.meta-label': 'Meta',
  /** Label for the "to" value in the change inspector */
  'changes.inspector.to-label': 'Do',
  /** Loading author of change in the differences tooltip in the review changes pane */
  'changes.loading-author': 'Učitavanje…',
  /** Loading changes in Review Changes Pane */
  'changes.loading-changes': 'Učitavanje promjena…',
  /** Error message shown when the document revision could not be found */
  'changes.missing-since-document-error':
    'Nismo mogli pronaći reviziju dokumenta s id: <code>{{revisionId}}</code> koju pokušavate usporediti. <Break/> To je vjerojatno zbog politike zadržavanja povijesti vašeg plana. <Break/> Molimo odaberite drugi <strong>From</strong> unos.',
  /** No Changes description in the Review Changes pane */
  'changes.no-changes-description':
    'Uredite dokument ili odaberite stariju verziju na vremenskoj traci kako bi se popis promjena pojavio na ovoj ploči.',
  /** No Changes title in the Review Changes pane */
  'changes.no-changes-title': 'Nema promjena',
  'changes.not-selectable': 'Nije moguće odabrati ovaj događaj',
  /** Portable Text diff: An annotation was added */
  'changes.portable-text.annotation_added': 'Dodana anotacija',
  /** Portable Text diff: An annotation was changed */
  'changes.portable-text.annotation_changed': 'Promijenjena anotacija',
  /** Portable Text diff: An annotation was removed */
  'changes.portable-text.annotation_removed': 'Uklonjena anotacija',
  /** Portable Text diff: An annotation was left unchanged */
  'changes.portable-text.annotation_unchanged': 'Nepromijenjena anotacija',
  /** Portable Text diff: A block changed from one style to another (eg `normal` to `h1` or similar) */
  'changes.portable-text.block-style-changed':
    'Promijenjen stil bloka s "{{fromStyle}}" na "{{toStyle}}"',
  /** Portable Text diff: Change formatting of text (setting/unsetting marks, eg bold/italic etc) */
  'changes.portable-text.changed-formatting': 'Promijenjeno formatiranje',
  /** Portable Text diff: An empty inline object is part of a change */
  'changes.portable-text.empty-inline-object': 'Prazan {{inlineObjectType}}',
  /** Portable Text diff: An empty object is the result of adding/removing an annotation */
  'changes.portable-text.empty-object-annotation': 'Prazan {{annotationType}}',
  /** Portable Text diff: Added a block containing no text (eg empty block) */
  'changes.portable-text.empty-text_added': 'Dodan prazan tekst',
  /** Portable Text diff: Changed a block that contained no text (eg empty block) */
  'changes.portable-text.empty-text_changed': 'Promijenjen prazan tekst',
  /** Portable Text diff: Removed a block containing no text (eg empty block) */
  'changes.portable-text.empty-text_removed': 'Uklonjen prazan tekst',
  /** Portable Text diff: An inline object was added */
  'changes.portable-text.inline-object_added': 'Dodan ugrađeni objekt',
  /** Portable Text diff: An inline object was changed */
  'changes.portable-text.inline-object_changed': 'Promijenjen ugrađeni objekt',
  /** Portable Text diff: An inline object was removed */
  'changes.portable-text.inline-object_removed': 'Uklonjen ugrađeni objekt',
  /** Portable Text diff: An inline object was left unchanged */
  'changes.portable-text.inline-object_unchanged': 'Nepromijenjen ugrađeni objekt',
  /** Portable Text diff: Added a chunk of text */
  'changes.portable-text.text_added': 'Dodan tekst',
  /** Portable Text diff: Removed a chunk of text */
  'changes.portable-text.text_removed': 'Uklonjen tekst',
  /** Portable Text diff: Annotation has an unknown schema type */
  'changes.portable-text.unknown-annotation-schema-type': 'Nepoznata vrsta sheme anotacije',
  /** Portable Text diff: Inline object has an unknown schema type */
  'changes.portable-text.unknown-inline-object-schema-type':
    'Nepoznata vrsta sheme ugrađenog objekta',
  /** Label for when the action of the change was a removal, eg a field was cleared, an array item was removed, an asset was deselected or similar */
  'changes.removed-label': 'Uklonjeno',
  /** Same Revision Selected description in the Review Changes pane */
  'changes.same-revision-selected-description':
    'Odabrali ste istu <strong>from</strong> i <strong>to</strong> reviziju, molimo odaberite različite revizije kako biste usporedili promjene između njih.',
  /** Same Revision Selected title in the Review Changes pane */
  'changes.same-revision-selected-title': 'Odabrana ista revizija',
  /** Title for the Review Changes pane */
  'changes.title': 'Pregled promjena',
  /** Shown above raw JSON diff for document fields that are not defined in the schema */
  'changes.unknown-schema-field.description':
    'Ovo polje nije definirano u shemi. Vrijednosti su prikazane kao JSON.',
  /**The title that will be shown in the badge inside the events when the item is a draft */
  'changes.versions.draft': 'Nacrt',

  /** --- Common components --- */
  /** Tooltip text for context menu buttons */
  'common.context-menu-button.tooltip': 'Prikaži više',
  /** Default text for dialog cancel button */
  'common.dialog.cancel-button.text': 'Odustani',
  /** Default text for dialog confirm button */
  'common.dialog.confirm-button.text': 'Potvrdi',
  /** Default text in shared error text */
  'common.error': 'Pogreška',
  /** Default text in shared loader text / spinner lockup */
  'common.loading': 'Učitavanje',
  /** The description of the reconnecting toast, explaining why documents can't be edited */
  'common.reconnecting.toast.description':
    'Dokumenti su samo za čitanje dok se veza ne uspostavi ponovno.',
  /** The title of the reconnecting toast */
  'common.reconnecting.toast.title': 'Pokušavamo se povezati…',

  /** Tooltip when a variant has more than one condition that is not in the configured list. */
  'conditions.mismatch.multiple':
    'Ova varijanta koristi uvjete koji više nisu konfigurirani. Uredite varijantu da to ispravite.',
  /** Tooltip when a stored condition key is not in the configured list. */
  'conditions.mismatch.unknown-key':
    'Uvjet "{{key}}" nije na konfiguriranom popisu. Uredite varijantu da to ispravite.',
  /** Tooltip when a stored condition value is not in the configured list for that key. */
  'conditions.mismatch.unknown-value':
    'Vrijednost "{{value}}" nije valjana za "{{key}}". Uredite varijantu da to ispravite.',

  /** --- Configuration issues --- */
  /** Default label text on configuration issues button */
  'configuration-issues.button.label': 'Problemi s konfiguracijom',
  /** Tooltip displayed on configuration issues button */
  'configuration-issues.button.tooltip': 'Pronađeni problemi s konfiguracijom',

  /** The name of Content Agent, the product. */
  'content-agent': 'Content Agent',

  /** --- Content Variants open beta feedback --- */
  /** The label and tooltip for the icons that open the Content Variants feedback dialog */
  'content-variants.feedback.action': 'Pošaljite povratne informacije Sanityju',
  /** The question in the Content Variants feedback dialog that asks how easy the feature is to use */
  'content-variants.feedback.sentiment-label':
    'Koliko je lako ili teško stvarati verzije i varijante dokumenata te upravljati njima?',
  /** The title of the Content Variants feedback dialog */
  'content-variants.feedback.title':
    'Podijelite povratne informacije o verzijama i varijantama sa Sanityjem',

  /** The fallback title for an ordering menu item if no localized titles are provided. */
  'default-menu-item.fallback-title': 'Sortiraj po {{title}}',

  /** Title for the default ordering/SortOrder if no orderings are provided and the caption field is found */
  'default-orderings.caption': 'Sortiraj po Natpisu',
  /** Title for the default ordering/SortOrder if no orderings are provided and the description field is found */
  'default-orderings.description': 'Sortiraj po Opisu',
  /** Title for the default ordering/SortOrder if no orderings are provided and the header field is found */
  'default-orderings.header': 'Sortiraj po Zaglavlju',
  /** Title for the default ordering/SortOrder if no orderings are provided and the heading field is found */
  'default-orderings.heading': 'Sortiraj po Zaglavlju',
  /** Title for the default ordering/SortOrder if no orderings are provided and the label field is found */
  'default-orderings.label': 'Sortiraj po Oznaci',
  /** Title for the default ordering/SortOrder if no orderings are provided and the name field is found */
  'default-orderings.name': 'Sortiraj po Imenu',
  /** Title for the default ordering/SortOrder if no orderings are provided and the title field is found */
  'default-orderings.title': 'Sortiraj po Naslovu',

  /** Toast shown when the command that registers a self-hosted studio is copied */
  'deploy-studio-command.copied': 'Naredba je kopirana',
  /** Button that copies the command that registers a self-hosted studio */
  'deploy-studio-command.copy': 'Kopiraj naredbu',
  /** Toast shown when the command that registers a self-hosted studio fails to copy */
  'deploy-studio-command.copy-failed': 'Naredbu nije moguće kopirati',
  /** Description of the toast shown when the command that registers a self-hosted studio fails to copy */
  'deploy-studio-command.copy-failed.description': 'Odaberite naredbu i kopirajte je sami.',

  /** Menu item that opens Studio diagnostics */
  'diagnostics.menu-item': 'Dijagnostika',

  /** Label for action that closes divergence inspector */
  'divergence.action.close.label': 'Zatvori',
  /** Label for action that marks divergence as resolved */
  'divergence.action.markResolved.label': 'Zanemari',
  /** Label for action that moves inspector to the next divergence in the document */
  'divergence.action.next.label': 'Sljedeće',
  /** Label for action that moves inspector to the previous divergence in the document */
  'divergence.action.previous.label': 'Prethodno',
  /** Label for action that replaces the node's value in the current version with its latest value in the upstream version */
  'divergence.action.takeFromUpstream.label': 'Kopiraj iz baze',
  /** Verb to describe the node's value changed */
  'divergence.effect.changed': 'promijenjeno',
  /** Summary of the change that occurred */
  'divergence.effect.summary': '{{title}} {{effect}} u verziji {{versionName}}',
  /** Description of the position of the current divergence being inspected, compared to the total count of divergences */
  'divergence.pagination': undefined, // '{{position}} of {{count}}'
  /** Label for divergences in multiple nodes */
  'divergence.unresolved-divergence_few': undefined, // '{{count}} unresolved changes in {{versionName}} version'
  /** Label for divergence in a single node */
  'divergence.unresolved-divergence_one': 'Neriješena promjena u verziji {{versionName}}',
  /** Label for divergences in multiple nodes */
  'divergence.unresolved-divergence_other':
    '{{count}} neriješenih promjena u verziji {{versionName}}',

  /** --- Document inventory --- */
  /** The label for the button that opens the document group inventory */
  'document-group-inventory.action.manage-versions': 'Upravljanje verzijama',
  /**
   * The label used in the feedback dialog asking how easy the document group inventory is to use
   * @deprecated no longer in use
   */
  'document-group-inventory.feedback.sentiment-label':
    'Koliko je lako ili teško koristiti novi inventar verzija?',
  /** The question in the version inventory's feedback dialog in a studio without Content Variants */
  'document-group-inventory.feedback.versions-sentiment-label':
    'Koliko je lako ili teško stvarati verzije dokumenata i upravljati njima?',
  /** The title of the version inventory's feedback dialog in a studio without Content Variants */
  'document-group-inventory.feedback.versions-title':
    'Podijelite povratne informacije o verzijama sa Sanityjem',
  /** The label for the input that filters the variants in the document group inventory */
  'document-group-inventory.filter-string.label': 'Filtriraj {{subject}}',
  /** The title of the document group inventory panel, in its header */
  'document-group-inventory.panel-title': 'Inventar dokumenata',
  /** The document inventory title (singular) */
  'document-group-inventory.title': undefined, // '{{count}} {{subject}}'
  /** The document inventory title (plural) */
  'document-group-inventory.title_few': undefined, // '{{count}} {{subject}}'
  /** The document inventory title (plural) */
  'document-group-inventory.title_one': '{{count}} {{subject}}',
  /** The document inventory title (plural) */
  'document-group-inventory.title_other': '{{count}} {{subject}}',
  /** The label text that indicates an item in the document group inventory is currently being viewed */
  'document-group-inventory.viewing-item-label': 'pregledava se',

  /** --- Document group --- */
  /** The label given to a document group's base variant */
  'document-group.base-variant': 'Svi korisnici (Zadano)',
  /** The button in the inventory's action bar that clears the selection */
  'document-group.clear-selection': 'Očisti',
  /** The text of the actions that open the variant creation form and confirm the creation */
  'document-group.create-variant': 'Stvori verziju',
  /**
   * Describes the variant creation form's picker for the version the new variant starts from
   * @deprecated no longer in use
   */
  'document-group.create-variant.base-description': 'Od čega počinje',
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
  'document-group.create-variant.base-option-nearest': 'Najbliža verzija',
  /** The text of the button that closes the variant creation form without creating anything */
  'document-group.create-variant.cancel-button.text': 'Odustani',
  /**
   * The text of the button that creates the variant picked in the variant creation form
   * @deprecated no longer in use: the form's confirm button reads `document-group.create-variant`
   */
  'document-group.create-variant.confirm': 'Izradi varijantu',
  /** The header of the variant creation form. `<DocumentTitle/>` is the title of the document the variant is created for */
  'document-group.create-variant.description': 'Nova varijanta dokumenta <DocumentTitle/>',
  /** Placeholder of the filter input in the variant creation form's pickers */
  'document-group.create-variant.filter-placeholder': 'Traži…',
  /** The tooltip of the info button after the "Start from" title in the variant creation form: what the new version copies */
  'document-group.create-variant.form.base-info':
    'Odaberite verziju za kopiranje, a zatim promijenite samo ono što se treba razlikovati',
  /** The accessible name of the info button after the "Start from" title in the variant creation form */
  'document-group.create-variant.form.base-info-label': 'O opciji Počni od',
  /** The title of the variant creation form's picker for the version the new variant starts from */
  'document-group.create-variant.form.base-label': 'Počni od',
  /** The second line of the Drafts row in the variant creation form's "Add to" picker when the picked variant already has a draft, so Drafts cannot be picked */
  'document-group.create-variant.form.drafts-taken': 'Već ima skicu',
  /** The second line of the Published row in the variant creation form's "Add to" picker (a workspace with drafts off) when the picked variant is already published, so Published cannot be picked */
  'document-group.create-variant.form.published-taken': 'Već je objavljeno',
  /** The hint of the variant creation form's picker for the draft or release, shown while nothing is picked */
  'document-group.create-variant.form.target-hint': 'Odaberite kamo ide',
  /** The tooltip of the info button after the "Add to" title in the variant creation form: where the new version goes and when it is published */
  'document-group.create-variant.form.target-info':
    'Skica ili izdanje kojem se ova verzija pridružuje',
  /** The accessible name of the info button after the "Add to" title in the variant creation form */
  'document-group.create-variant.form.target-info-label': 'O opciji Dodaj u',
  /** The tooltip of the info button after the "Add to" title in a studio with content releases off */
  'document-group.create-variant.form.target-info-no-releases':
    'Skica kojoj se ova verzija pridružuje',
  /** The tooltip of the info button after the "Add to" title in a studio with drafts off, where the new version is published */
  'document-group.create-variant.form.target-info-published':
    'Objavljeno ili izdanje kojem se ova verzija pridružuje',
  /** The tooltip of the info button after the "Add to" title in a studio with drafts and content releases off */
  'document-group.create-variant.form.target-info-published-no-releases':
    'Ova verzija je objavljena',
  /** The title of the variant creation form's picker for the draft or release to create the variant in */
  'document-group.create-variant.form.target-label': 'Dodaj u',
  /** The hint of the variant creation form's picker for the variant definition, shown while nothing is picked */
  'document-group.create-variant.form.variant-hint': 'Odaberite tko to vidi',
  /** The tooltip of the info button after the "Variant" title in the variant creation form: who sees the new version */
  'document-group.create-variant.form.variant-info': 'Publika kojoj je ova verzija namijenjena',
  /** The accessible name of the info button after the "Variant" title in the variant creation form */
  'document-group.create-variant.form.variant-info-label': 'O varijanti',
  /**
   * Describes the variant creation form's picker for the draft or release to create the variant in
   * @deprecated no longer in use
   */
  'document-group.create-variant.target-description': 'Gdje se nalazi',
  /**
   * The label of the variant creation form's picker for the draft or release to create the variant in
   * @deprecated no longer in use
   */
  'document-group.create-variant.target-label': 'Cilj',
  /**
   * Describes the variant creation form's picker for the variant definition to create
   * @deprecated no longer in use
   */
  'document-group.create-variant.variant-description': 'Tko vidi ovu varijantu',
  /** The label of the variant creation form's picker for the variant definition to create */
  'document-group.create-variant.variant-label': 'Varijanta',
  /** The text in the "Cancel" button in the confirm delete dialog that cancels the action */
  'document-group.delete.cancel-button.text': 'Odustani',
  /** Used in `document-group.delete.cdr-summary.title` */
  'document-group.delete.cdr-summary.document-count_few': undefined, // '{{count}} documents'
  /** Used in `document-group.delete.cdr-summary.title` */
  'document-group.delete.cdr-summary.document-count_one': '1 dokument',
  /** Used in `document-group.delete.cdr-summary.title` */
  'document-group.delete.cdr-summary.document-count_other': '{{count}} dokumenata',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'document-group.delete.cdr-summary.subtitle_few': undefined, // 'Datasets: {{datasets}}'
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'document-group.delete.cdr-summary.subtitle_one': 'Dataset: {{datasets}}',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'document-group.delete.cdr-summary.subtitle_other': 'Dataseti: {{datasets}}',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'document-group.delete.cdr-summary.subtitle_unavailable_few': undefined, // 'Unavailable datasets'
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'document-group.delete.cdr-summary.subtitle_unavailable_one': 'Nedostupan dataset',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'document-group.delete.cdr-summary.subtitle_unavailable_other': 'Nedostupni dataseti',
  /** The text that appears in the title `<summary>` that includes the list of CDRs (plural) */
  'document-group.delete.cdr-summary.title_few': undefined, // '{{documentCount}} in {{count}} datasets'
  /** The text that appears in the title `<summary>` that includes the list of CDRs (singular) */
  'document-group.delete.cdr-summary.title_one': '{{documentCount}} u drugom datasetu',
  /** The text that appears in the title `<summary>` that includes the list of CDRs (plural) */
  'document-group.delete.cdr-summary.title_other': '{{documentCount}} u {{count}} dataseta',
  /** Appears when hovering over the copy button to copy */
  'document-group.delete.cdr-table.copy-id-button.tooltip': 'Kopiraj ID u međuspremnik',
  /** The header for the dataset column in the list of cross-dataset references found */
  'document-group.delete.cdr-table.dataset.label': 'Dataset',
  /** The header for the document ID column in the list of cross-dataset references found */
  'document-group.delete.cdr-table.document-id.label': 'ID dokumenta',
  /** The toast title when the copy button has been clicked but copying failed */
  'document-group.delete.cdr-table.id-copied-toast.title-failed':
    'Kopiranje ID-a dokumenta nije uspjelo',
  /** The header for the project ID column in the list of cross-dataset references found */
  'document-group.delete.cdr-table.project-id.label': 'ID projekta',
  /** The label given to the delete action */
  'document-group.delete.confirm-button.text': 'Izbriši',
  /** The message shown after deletion fails */
  'document-group.delete.error.message':
    'Došlo je do pogreške prilikom pokušaja brisanja ovog dokumenta. To obično znači da postoje drugi dokumenti koji se na njega referiraju.',
  /** Shown if there are references to other documents but the user does not have the permission to see the relevant document IDs */
  'document-group.delete.other-reference-count.title_few': undefined, // '{{count}} other references not shown'
  /** Shown if there are references to other documents but the user does not have the permission to see the relevant document IDs */
  'document-group.delete.other-reference-count.title_one': '1 druga referenca nije prikazana',
  /** Shown if there are references to other documents but the user does not have the permission to see the relevant document IDs */
  'document-group.delete.other-reference-count.title_other':
    '{{count}} druge reference nisu prikazane',
  /** Text in the tooltip of this component if hovering over the info icon */
  'document-group.delete.other-reference-count.tooltip':
    'Ne možemo prikazati metapodatke za ove reference zbog nedostajućeg pristupnog tokena za povezane dataset-ove.',
  /** Appears when unable to render a document preview in the referring document list */
  'document-group.delete.preview-item.preview-unavailable.subtitle': 'ID: {{documentId}}',
  /** Appears when unable to render a document preview in the referring document list */
  'document-group.delete.preview-item.preview-unavailable.title': 'Pregled nije dostupan',
  /** Tells the user the count of how many other referring documents there are before listing them. (plural) */
  'document-group.delete.referring-document-count.text_few': undefined, // '{{count}} documents refer to “<DocumentTitle/>”'
  /** Tells the user the count of how many other referring documents there are before listing them. (singular) */
  'document-group.delete.referring-document-count.text_one':
    '1 dokument se referira na „<DocumentTitle/>"',
  /** Tells the user the count of how many other referring documents there are before listing them. (plural) */
  'document-group.delete.referring-document-count.text_other':
    '{{count}} dokumenata se referira na „<DocumentTitle/>"',
  /** Describes the list of documents that refer to the one trying to be deleted (delete) */
  'document-group.delete.referring-documents-descriptor.text':
    'Možda nećete moći izbrisati „<DocumentTitle/>" jer se sljedeći dokumenti referiraju na njega:',
  /** Header of the delete dialog. `count` controls pluralization; `subject` is a translated noun (see `document-group.subject.*`) (plural) */
  'document-group.delete.title_few': undefined, // 'Delete {{count}} {{subject}}'
  /** Header of the delete dialog. `count` controls pluralization; `subject` is a translated noun (see `document-group.subject.*`) (singular) */
  'document-group.delete.title_one': 'Izbriši {{count}} {{subject}}',
  /** Header of the delete dialog. `count` controls pluralization; `subject` is a translated noun (see `document-group.subject.*`) (plural) */
  'document-group.delete.title_other': 'Izbriši {{count}} {{subject}}',
  /** The label for the action that clears every selected variant in the document group inventory */
  'document-group.deselect-all': 'Poništi cijeli odabir',
  /** An audience row in the versions flyout, detail: when the audience was last edited, for one that was never published ("edited 2 hr ago") */
  'document-group.flyout.audience.detail.edited': 'uređeno {{date}}',
  /** An audience row in the versions flyout, detail: the unscheduled release the audience is waiting in, for one that was never published */
  'document-group.flyout.audience.detail.in-release': 'u {{releaseTitle}}',
  /** An audience row in the versions flyout, detail: how many other releases the audience is in (plural) */
  'document-group.flyout.audience.detail.more-releases_few': undefined, // '+{{count}} releases'
  /** An audience row in the versions flyout, detail: how many other releases the audience is in (singular) */
  'document-group.flyout.audience.detail.more-releases_one': '+{{count}} izdanje',
  /** An audience row in the versions flyout, detail: how many other releases the audience is in (plural) */
  'document-group.flyout.audience.detail.more-releases_other': '+{{count}} izdanja',
  /** An audience row in the versions flyout, detail: the release the audience is waiting in has no publish time */
  'document-group.flyout.audience.detail.no-date-set': 'datum nije postavljen',
  /** An audience row in the versions flyout, detail: the audience also has a draft, which does not go out with the scheduled release */
  'document-group.flyout.audience.detail.unpublished-edits': 'neobjavljene izmjene',
  /** An audience row in the versions flyout, lead: the audience was never published and goes live for the first time when a scheduled release publishes. `date` is the release's publish time */
  'document-group.flyout.audience.lead.first-publish-scheduled': 'Prva objava zakazana {{date}}',
  /** An audience row in the versions flyout, lead: nothing is live for this audience yet */
  'document-group.flyout.audience.lead.not-published-yet': 'Još nije objavljeno',
  /** An audience row in the versions flyout, lead: published, nothing pending. `date` is a relative time ("3 wk ago") */
  'document-group.flyout.audience.lead.published': 'Objavljeno {{date}}',
  /** An audience row in the versions flyout, lead: a draft that is not published yet */
  'document-group.flyout.audience.lead.unpublished-edits': 'Neobjavljene izmjene',
  /** An audience row in the versions flyout, lead: what is published changes when a scheduled release publishes. `date` is the release's publish time */
  'document-group.flyout.audience.lead.update-scheduled': 'Ažuriranje zakazano {{date}}',
  /** An audience row in the versions flyout, lead: a published audience has an update in a release with no publish time */
  'document-group.flyout.audience.lead.update-waiting': 'Ažuriranje čeka u {{releaseTitle}}',
  /** An audience row in the versions flyout, lead: a scheduled release with this audience in it has gone out. `date` is a relative time ("2 hr ago") */
  'document-group.flyout.audience.lead.updated': 'Ažurirano {{date}}',
  /** Tooltip and accessible name of the avatars on a row of the versions flyout: one person is editing that audience */
  'document-group.flyout.avatars.one': '{{displayName}} uređuje',
  /** Tooltip and accessible name of the avatars on a row of the versions flyout: more than one person is editing that audience. `count` is the number of other people (plural) */
  'document-group.flyout.avatars.other_few': undefined, // '{{displayName}} and {{count}} others are editing'
  /** Tooltip and accessible name of the avatars on a row of the versions flyout: more than one person is editing that audience. `count` is the number of other people (singular) */
  'document-group.flyout.avatars.other_one': '{{displayName}} i još {{count}} osoba uređuju',
  /** Tooltip and accessible name of the avatars on a row of the versions flyout: more than one person is editing that audience. `count` is the number of other people (plural) */
  'document-group.flyout.avatars.other_other': '{{displayName}} i još {{count}} osoba uređuju',
  /** The count at the end of the versions flyout's last row, when the flyout lists only its first audiences: how many it does not show */
  'document-group.flyout.footer.hidden-count': undefined, // '+{{count}}'
  /** The accessible name of that count (plural) */
  'document-group.flyout.footer.hidden-count.aria-label_few': undefined, // '{{count}} more'
  /** The accessible name of that count (singular) */
  'document-group.flyout.footer.hidden-count.aria-label_one': 'još {{count}}',
  /** The accessible name of that count (plural) */
  'document-group.flyout.footer.hidden-count.aria-label_other': 'još {{count}}',
  /** The last row of the versions flyout on a document list row, when the inventory has more than the flyout shows: opens the document group inventory */
  'document-group.flyout.manage-all-versions': 'Upravljaj svim verzijama',
  /** Accessible name of the versions flyout on a document list row */
  'document-group.flyout.title': 'Verzije',
  /** Accessible summary of a search result's or reference preview's status marks, while the document group inventory is enabled (several versions) */
  'document-group.marks.label_few': undefined, // '{{count}} versions'
  /** Accessible summary of a search result's or reference preview's status marks, while the document group inventory is enabled (one version) */
  'document-group.marks.label_one': '{{count}} verzija',
  /** Accessible summary of a search result's or reference preview's status marks, while the document group inventory is enabled (several versions) */
  'document-group.marks.label_other': '{{count}} verzija',
  /** The action in the header of a scheduled release's set in the inventory: opens a dialog that unschedules the release */
  'document-group.release.unschedule.action': 'Otkaži zakazivanje',
  /** The confirm button of that dialog */
  'document-group.release.unschedule.confirm': 'Otkaži zakazivanje izdanja',
  /** The text of that dialog: unscheduling acts on every document in the release */
  'document-group.release.unschedule.description':
    'Zakazivanje se otkazuje za svaki dokument u ovom izdanju, a ne samo za ovaj. Izdanje možete ponovno zakazati u odjeljku Releases.',
  /** The toast when unscheduling a release from the inventory fails. `title` is the release's title */
  'document-group.release.unschedule.error': 'Nije moguće otkazati zakazivanje za {{title}}',
  /** The title of the dialog that unschedules a release from the inventory. `title` is the release's title */
  'document-group.release.unschedule.title': 'Otkazati zakazivanje za {{title}}?',
  /** The tooltip of that action */
  'document-group.release.unschedule.tooltip':
    'Otkažite zakazivanje izdanja kako bi se njegove verzije mogle mijenjati',
  /** The action in the header of a scheduled draft's set in the inventory: opens a dialog that pauses its schedule, as Studio calls unscheduling a scheduled draft */
  'document-group.scheduled-draft.pause.action': 'Pauziraj',
  /** The confirm button of that dialog */
  'document-group.scheduled-draft.pause.confirm': 'Pauziraj zakazivanje',
  /** The text of that dialog: only this document is affected, and the publish date is kept */
  'document-group.scheduled-draft.pause.description':
    'Ovaj dokument više nije zakazan. Datum objave ostaje sačuvan, pa ga možete ponovno zakazati u odjeljku Zakazane skice.',
  /** The toast when pausing a scheduled draft from the inventory fails */
  'document-group.scheduled-draft.pause.error': 'Nije moguće pauzirati zakazanu objavu',
  /** The title of the dialog that pauses a scheduled draft from the inventory */
  'document-group.scheduled-draft.pause.title': 'Pauzirati zakazanu objavu?',
  /** The tooltip of that action */
  'document-group.scheduled-draft.pause.tooltip':
    'Pauzirajte zakazivanje kako bi se ovaj dokument mogao mijenjati',
  /** The action in the header of a paused scheduled draft's set in the inventory: opens the schedule dialog to schedule it again */
  'document-group.scheduled-draft.schedule.action': 'Zakaži',
  /** The toast when scheduling a paused scheduled draft from the inventory fails */
  'document-group.scheduled-draft.schedule.error': 'Nije moguće zakazati objavu',
  /** The tooltip of that action */
  'document-group.scheduled-draft.schedule.tooltip':
    'Zakažite ponovno objavljivanje ovog dokumenta',
  /** The tooltip of that action while the version has validation errors, which keep it from being scheduled */
  'document-group.scheduled-draft.schedule.validation-errors':
    'Ispravite pogreške provjere valjanosti u ovoj verziji prije nego što je zakažete',
  /** The number of variants currently selected in the document group inventory */
  /** Accessible name of a group checkbox in the document group inventory, which selects every version in the group */
  'document-group.select-group': 'Odaberi sve u {{name}}',
  /** Accessible name of a version's checkbox in the document group inventory */
  'document-group.select-version': 'Odaberi {{name}}',
  /** Why a version in a scheduled draft (a release of one document) cannot be selected for deletion in the document group inventory */
  'document-group.select.blocked.scheduled-draft':
    'Zakazano za objavu · pauzirajte raspored da biste promijenili ovu verziju',
  /** The tooltip on the lock of a set header whose scheduled draft is scheduled, so none of its versions can be selected */
  'document-group.select.blocked.scheduled-draft-group':
    'Zakazano za objavu · pauzirajte raspored da biste promijenili ove verzije',
  /** Why a version in a scheduled release cannot be selected for deletion in the document group inventory */
  'document-group.select.blocked.scheduled-release':
    'Zakazano · otkažite zakazivanje izdanja da biste promijenili ovu verziju',
  /** The tooltip on the lock of a set header whose release is scheduled, so none of its versions can be selected */
  'document-group.select.blocked.scheduled-release-group':
    'Zakazano · otkažite zakazivanje izdanja da biste promijenili ove verzije',
  /**
   * The second line of a set header in the document group inventory when none of its versions can be selected because its release is scheduled. Short, so it fits the narrow panel; the checkbox's tooltip has the full reason
   * @deprecated no longer in use
   */
  'document-group.select.blocked.scheduled-release-note': 'Zakazano, pa se ne može mijenjati',
  /** The number of variants currently selected in the document group inventory */
  'document-group.selected-count': undefined, // '{{count}} selected'
  /** Last line of the document versions popover, counting the versions it does not list (plural) */
  'document-group.status.more_few': undefined, // 'and {{count}} more versions'
  /** Last line of the document versions popover, counting the versions it does not list (singular) */
  'document-group.status.more_one': 'i još {{count}} verzija',
  /** Last line of the document versions popover, counting the versions it does not list (plural) */
  'document-group.status.more_other': 'i još {{count}} verzija',
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (plural) */
  'document-group.subject.variant_few': undefined, // 'variants'
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (singular) */
  'document-group.subject.variant_one': 'varijantu',
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (plural) */
  'document-group.subject.variant_other': 'varijante',
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (plural) */
  'document-group.subject.version_few': undefined, // 'versions'
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (singular) */
  'document-group.subject.version_one': 'verziju',
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (plural) */
  'document-group.subject.version_other': 'verzije',
  /** A version that was never published: its status line, with `status` the usual edited text, followed by a note */
  'document-group.version.not-published-yet': '{{status}} · još nije objavljeno',
  /**
   * The second line of the inventory's ghost row: in Drafts, the open audience has no draft yet, and
   * the first edit in the form creates it
   */
  'document-group.version.pending-draft': 'Još nije izrađeno',
  /** The tooltip on the inventory's ghost row, which says how its draft gets created */
  'document-group.version.pending-draft.tooltip': 'Uredite obrazac da biste izradili ovaj nacrt',
  /** Accessible name of the avatars on a version row in the document group inventory, naming the people who have that version open (plural) */
  'document-group.version.presence_few': undefined, // '{{names}} have this version open'
  /** Accessible name of the avatars on a version row in the document group inventory, naming the people who have that version open (singular) */
  'document-group.version.presence_one': '{{names}} ima otvorenu ovu verziju',
  /** Accessible name of the avatars on a version row in the document group inventory, naming the people who have that version open (plural) */
  'document-group.version.presence_other': '{{names}} imaju otvorenu ovu verziju',
  /** The label text that indicates a version in the document group is served for the selected perspective and variant */
  'document-group.version.served': 'Posluženo',
  /** The label text that indicates a base version in the document group is served because the selected variant has no version */
  'document-group.version.served-instead': 'Posluženo umjesto toga',
  /** The tooltip for the badges that indicate which version in the document group is served for the selected perspective and variant */
  'document-group.version.served.tooltip':
    'Posjetitelj koji odgovara odabranom perspective vidjet će ovu verziju.',

  /** Label to show in the document footer indicating the creation date of the document */
  'document-status.created': 'Stvoreno {{date}}',
  /** Label to show in the document status indicating the date of the status */
  'document-status.date': '{{date}}',
  /** Label to show in the document footer indicating the last edited date of the document */
  'document-status.edited': 'Uređeno {{date}}',
  /** Label to show in the document footer status line when a document was last published */
  'document-status.last-published': 'Zadnje objavljeno',
  /** Label to show in the document footer indicating the document is not published*/
  'document-status.not-published': 'Nije objavljeno',
  /** Label to show in the document footer indicating the published date of the document */
  'document-status.published': 'Objavljeno {{date}}',
  /** Label to show in document versions status for a published (non-live-edit) document */
  'document-status.published-at': 'Objavljeno {{date}}',
  /** Label to show in the document footer indicating the revision from date of the document */
  'document-status.revision-from': 'Revizija od <em>{{date}}</em>',
  /** Label to show in the document footer indicating that the revision was not found */
  'document-status.revision-not-found': 'Revizija nije pronađena',
  /** Accessible label of the outline diamond on a document list row: the document has no version for the selected variant, so its status marks describe the Default version. `variant` is the variant's title */
  'document-status.variant-mark.no-version': 'Nema verzije {{variant}}, prikazuje se zadana',
  /** Accessible label of the filled diamond on a document list row: the status marks describe the document's version for the selected variant. `variant` is the variant's title */
  'document-status.variant-mark.version': 'Verzija {{variant}}',

  /** Toast description shown when saving changes is taking longer than expected */
  'document-store.slow-commit.description': 'Vaše promjene se još uvijek spremaju.',
  /** Toast title shown when saving changes is taking longer than expected */
  'document-store.slow-commit.title': 'Spremanje traje dulje nego očekivano',

  /**
   * Toast description shown when a document's initial value could not be
   * resolved. Includes the underlying error message.
   */
  'document.initial-value.error.description':
    'Dokument je otvoren s praznom vrijednošću. {{errorMessage}}',
  /** Toast title shown when a document's initial value could not be resolved */
  'document.initial-value.error.title': 'Nije moguće razriješiti početnu vrijednost',
  /** Label to indicate that a document type was not found */
  'document.type.not-found': 'Tip dokumenta "{{type}}" nije pronađen',

  /** Error message shown when an action cannot be performed */
  'errors.unable-to-perform-action': 'Nije moguće izvršiti ovu akciju',

  /** The value of the <code>_key</code> property must be a unique string. */
  'form.error.duplicate-keys-alert.details.additional-description':
    'Vrijednost svojstva <code>_key</code> mora biti jedinstveni niz.',
  /** This usually happens when items are created using an API client, and the <code>_key</code> property of each elements has been generated non-uniquely. */
  'form.error.duplicate-keys-alert.details.description':
    'To se obično događa kada se stavke stvaraju pomoću API klijenta i svojstvo <code>_key</code> svakog elementa je generirano na nejedinstven način.',
  /** Developer info */
  'form.error.duplicate-keys-alert.details.title': 'Informacije za developere',
  /** Generate unique keys */
  'form.error.duplicate-keys-alert.generate-button.text': 'Generiraj jedinstvene ključeve',
  /** Several items in this list share the same identifier (key). Every item must have an unique identifier. */
  'form.error.duplicate-keys-alert.summary':
    'Nekoliko stavki na ovom popisu dijeli isti identifikator (ključ). Svaka stavka mora imati jedinstveni identifikator.',
  /** Non-unique keys */
  'form.error.duplicate-keys-alert.title': 'Nejedinstveni ključevi',
  /** Error text shown when a field with a given name cannot be found in the schema or is conditionally hidden but explicitly told to render  */
  'form.error.field-not-found':
    'Polje "{{fieldName}}" nije pronađeno među članovima – provjerite je li definirano u shemi i da nije uvjetno skriveno.',
  /** Add missing keys */
  'form.error.missing-keys-alert.add-button.text': 'Dodaj nedostajuće ključeve',
  /** The value of the <code>_key</code> property must be a unique string. */
  'form.error.missing-keys-alert.details.additional-description':
    'Vrijednost svojstva <code>_key</code> mora biti jedinstveni niz.',
  /** This usually happens when items are created using an API client, and the <code>_key</code> property has not been included. */
  'form.error.missing-keys-alert.details.description':
    'To se obično događa kada se stavke stvaraju pomoću API klijenta, i svojstvo <code>_key</code> nije uključeno.',
  /** Developer info */
  'form.error.missing-keys-alert.details.title': 'Informacije za developere',
  /** Some items in the list are missing their keys. This must be fixed in order to edit the list. */
  'form.error.missing-keys-alert.summary':
    'Nekim stavkama na popisu nedostaju ključevi. To se mora ispraviti kako bi se moglo uređivati popis.',
  /** Missing keys */
  'form.error.missing-keys-alert.title': 'Nedostajući ključevi',
  /** This usually happens when items are created using an API client, or when a custom input component has added invalid data to the list. */
  'form.error.mixed-array-alert.details.description':
    'To se obično događa kada se stavke stvaraju pomoću API klijenta, ili kada je prilagođena komponenta za unos dodala nevaljane podatke na popis.',
  /** Developer info */
  'form.error.mixed-array-alert.details.title': 'Informacije za developere',
  /**  Remove non-object values */
  'form.error.mixed-array-alert.remove-button.text': 'Ukloni vrijednosti koje nisu objekti',
  /** Some items in this list are not objects. This must be fixed in order to edit the list. */
  'form.error.mixed-array-alert.summary':
    'Nekim stavkama na ovom popisu nisu objekti. To se mora ispraviti kako bi se moglo uređivati popis.',
  /** Invalid list values */
  'form.error.mixed-array-alert.title': 'Nevaljane vrijednosti popisa',
  /** Error text shown when form is unable to find an array item at a given indexed path */
  'form.error.no-array-item-at-index':
    'Nema elementa niza na indeksu <code>{{index}}</code> na putanji <code>{{path}}</code>',
  /** Error text shown when form is unable to find an array item at a given keyed path */
  'form.error.no-array-item-at-key':
    'Nema elementa niza s `_key` <code>"{{key}}"</code> na putanji <code>{{path}}</code>',
  /** The title above the error call stack output related to the crash */
  'form.error.unhandled-runtime-error.call-stack.title': 'Stog poziva:',
  /** The title above the error component stack provided by React's underlying ErrorBoundary component */
  'form.error.unhandled-runtime-error.component-stack.title': 'Stog komponenti:',
  /** The error message for the unhandled error that crashed the Input component during render */
  'form.error.unhandled-runtime-error.error-message': 'Greška: {{message}}',
  /** The title for the error card rendered inside a field in place of a crashing input */
  'form.error.unhandled-runtime-error.title': 'Neobrađena pogreška u izvođenju',
  /** Tooltip / accessible label for the field actions overflow menu button */
  'form.field.actions-menu.title': 'Radnje polja',
  /** Form field deprecated label */
  'form.field.deprecated-label': 'zastarjelo',
  /** Fallback title shown above field if it has no defined title */
  'form.field.untitled-field-label': 'Bez naslova',
  /** Accessibility label for the icon that indicates the field has a validation error */
  'form.validation.has-error-aria-label': 'Ima grešku',
  /** Accessibility label for the icon that indicates the field has validation information */
  'form.validation.has-info-aria-label': 'Ima informaciju',
  /** Accessibility label for the icon that indicates the field has a validation warning */
  'form.validation.has-warning-aria-label': 'Ima upozorenje',
  'form.validation.summary.errors-count_few': undefined, // '{{count}} errors'
  /** Text shown when summarizing validation information, when the field has one or more errors */
  'form.validation.summary.errors-count_one': '{{count}} greška',
  'form.validation.summary.errors-count_other': '{{count}} greške',
  'form.validation.summary.warnings-count_few': undefined, // '{{count}} warnings'
  /** Text shown when summarizing validation information, when the field has one or more warnings */
  'form.validation.summary.warnings-count_one': '{{count}} upozorenje',
  'form.validation.summary.warnings-count_other': '{{count}} upozorenja',

  'free-trial.tooltip.days-count_few': undefined, // '{{count}} days left in trial'
  /** Tooltip for free trial navbar button indicating remaining days */
  'free-trial.tooltip.days-count_one': '{{count}} dan preostao u probnom razdoblju',
  'free-trial.tooltip.days-count_other': '{{count}} dana preostalo u probnom razdoblju',
  /** Tooltip for free trial navbar button, once trial has ended */
  'free-trial.tooltip.trial-finished': 'Nadogradite svoj projekt',

  /**
   * Label for "contact sales" call to action
   * These are titles for fallback links in the event the help & resources endpoint isn't able to be fetched
   */
  'help-resources.action.contact-sales': 'Kontaktirajte prodaju',
  /**
   * Label for "help and support" call to action
   * These are titles for fallback links in the event the help & resources endpoint isn't able to be fetched
   */
  'help-resources.action.help-and-support': 'Pomoć i podrška',
  /**
   * Label for "join our community" call to action
   * These are titles for fallback links in the event the help & resources endpoint isn't able to be fetched
   */
  'help-resources.action.join-our-community': 'Pridružite se našoj zajednici',
  /** Information for what the latest sanity version is */
  'help-resources.latest-sanity-version': 'Najnovija verzija je {{latestVersion}}',
  /** Text for link to register a studio */
  'help-resources.register-studio': 'Registrirajte studio',
  /** Explains the command in the dialog that "Register studio" opens */
  'help-resources.register-studio-dialog.description':
    'Pokrenite ovu naredbu iz mape projekta studija. Ona registrira studio u vašem projektu, dodaje ga na Dashboard i implementira njegovu shemu.',
  /** Link to the docs from the dialog that "Register studio" opens */
  'help-resources.register-studio-dialog.learn-more': 'Saznajte više o registraciji studija',
  /** Title of the dialog that "Register studio" opens */
  'help-resources.register-studio-dialog.title': 'Registrirajte ovaj studio',
  /** Name of the sanity studio */
  'help-resources.studio': 'Sanity Studio',
  /** Menu item for registered studios (i.e. copies app id) */
  'help-resources.studio-app-id': 'ID aplikacije',
  /** Menu item for reloading Studio to update */
  'help-resources.studio-auto-update-now': 'Ponovno učitaj za ažuriranje na v{{newVersion}}',
  /** Information for what studio version the current studio is running */
  'help-resources.studio-version': 'Verzija Sanity Studija {{studioVersion}}',
  /** Subtitle for the studio version menu item when the running or pinned version is deprecated */
  'help-resources.studio-version-deprecated': 'v{{version}} je zastarjela',
  /** Title for help and resources menus */
  'help-resources.title': 'Pomoć i resursi',
  /** Label for studio's which are up to date */
  'help-resources.up-to-date': 'Ažurirano',
  /** Version text */
  'help-resources.version': 'v{{version}}',

  /** Accessibility label for the close button of the incoming references inspector */
  'incoming-references.close-button-aria-label': 'Zatvori dolazne reference',
  /**Incoming references inspector title */
  'incoming-references.title': 'Dolazne reference',

  /** Text for button to cancel an ongoing upload */
  'input.files.common.cancel-upload': 'Otkaži',
  /** Text for menuitem upload button default asset source */
  'input.files.common.upload-placeholder.file-input-button.default-source.badge': 'Zadano',
  /** Text for file input button in upload placeholder */
  'input.files.common.upload-placeholder.file-input-button.text': 'Prenesi',
  /** Uploading <FileName/> */
  'input.files.common.upload-progress': 'Prenosim <FileName/>',
  /** The referenced document cannot be opened, because the URL failed to be resolved */
  'input.reference.document-cannot-be-opened.failed-to-resolve-url':
    'Ovaj dokument se ne može otvoriti (nije moguće riješiti URL do Studija)',

  /** Label for adding item after a specific array item */
  'inputs.array.action.add-after': 'Dodaj element poslije',
  /** Label for adding item before a specific array item */
  'inputs.array.action.add-before': 'Dodaj element prije',
  /** Label for adding array item action when the schema allows for only one schema type */
  'inputs.array.action.add-item': 'Dodaj element',
  /**
   * Label for adding one array item action when the schema allows for multiple schema types,
   * eg. will prompt the user to select a type once triggered
   */
  'inputs.array.action.add-item-select-type': 'Dodaj element...',
  /** Label for copying an array item  */
  'inputs.array.action.copy': 'Kopiraj',
  /** Array drag handle button tooltip */
  'inputs.array.action.drag.tooltip': 'Povucite za promjenu redoslijeda',
  /** Label for duplicating an array item  */
  'inputs.array.action.duplicate': 'Dupliciraj',
  /** Label for editing the item of a specific type, eg "Edit Person" */
  'inputs.array.action.edit': 'Uredi {{itemTypeTitle}}',
  /** Tooltip text explaining why adding items is disabled when array max is reached */
  'inputs.array.action.max-reached': 'Dostignut maksimalan broj stavki',
  /** Label for removing an array item action  */
  'inputs.array.action.remove': 'Ukloni',
  /** Label for removing action when an array item has an error  */
  'inputs.array.action.remove-invalid-item': 'Ukloni',
  /** Label for expanding a collapsed array to show every item */
  'inputs.array.action.show-all-items_few': undefined, // 'Show all {{count}} items'
  /** Label for expanding a collapsed array to show every item */
  'inputs.array.action.show-all-items_one': 'Prikaži {{count}} stavku',
  /** Label for expanding a collapsed array to show every item */
  'inputs.array.action.show-all-items_other': 'Prikaži svih {{count}} stavki',
  /** Label for collapsing an expanded array back to a limited number of items */
  'inputs.array.action.show-fewer-items': 'Prikaži manje stavki',
  /** Label for viewing the item of a specific type, eg "View Person" */
  'inputs.array.action.view': 'Pogledaj {{itemTypeTitle}}',
  /** Error description for the array item tooltip that explains that the current item can still be moved or deleted but not edited since the schema definition is not found */
  'inputs.array.error.can-delete-but-no-edit-description':
    'Još uvijek možete premjestiti ili izbrisati ovu stavku, ali je ne možete uređivati jer definicija sheme za njezin tip nije pronađena.',
  /** Error description for toast when array could not resolve the initial value */
  'inputs.array.error.cannot-resolve-initial-value-description':
    'Nije moguće odrediti početnu vrijednost za tip: {{schemaTypeTitle}}: {{errorMessage}}.',
  /** Error label for toast when array could not resolve the initial value */
  'inputs.array.error.cannot-resolve-initial-value-title':
    'Nije moguće riješiti početnu vrijednost za tip: {{schemaTypeTitle}}: {{errorMessage}}.',
  /** Error label for toast when trying to upload multiple array items of a type that cannot be converted to array */
  'inputs.array.error.cannot-upload-unable-to-convert_few': undefined, // 'The following items can\'t be uploaded because there\'s no known conversion from content types to array item:'
  /** Error label for toast when trying to upload one array item of a type that cannot be converted to array */
  'inputs.array.error.cannot-upload-unable-to-convert_one':
    'Sljedeću stavku nije moguće učitati jer ne postoji poznata konverzija iz tipa sadržaja u stavku niza:',
  /** Error label for toast when trying to upload multiple array items of a type that cannot be converted to array */
  'inputs.array.error.cannot-upload-unable-to-convert_other':
    'Sljedeće stavke nije moguće učitati jer ne postoji poznata konverzija iz tipova sadržaja u stavku niza:',
  /** Error description for the array item tooltip that explains that the current type item is not valid for the list  */
  'inputs.array.error.current-schema-not-declare-description':
    'Trenutna shema ne deklarira stavke tipa <code>{{typeName}}</code> kao valjane za ovaj popis. To bi moglo značiti da je tip uklonjen kao valjana stavka ili da je netko drugi dodao u svoju lokalnu shemu koja još nije implementirana.',
  /** Error description to show how the item is being represented in the json format */
  'inputs.array.error.json-representation-description': 'JSON reprezentacija ove stavke:',
  /** Error description for the array item tooltip that explains what the error means with more context */
  'inputs.array.error.type-is-incompatible-prompt':
    'Stavka tipa <code>{{typeName}}</code> nije valjana za ovaj popis',
  /** Error title for when an item type within an array input is incompatible, used in the tooltip */
  'inputs.array.error.type-is-incompatible-title': 'Zašto se ovo događa?',
  /** Error label for unexpected errors in the Array Input */
  'inputs.array.error.unexpected-error': 'Neočekivana greška: {{error}}',
  /** Label for the array insert menu all items filter  */
  'inputs.array.insert-menu.filter.all-items': 'Sve',
  /** Label for when the array insert menu search shows no items */
  'inputs.array.insert-menu.search.no-results': 'Nema pronađenih stavki',
  /** Placeholder for the array insert menu search field */
  'inputs.array.insert-menu.search.placeholder': 'Pretraži',
  /** Tooltip for the array insert menu grid view toggle */
  'inputs.array.insert-menu.toggle-grid-view.tooltip': 'Prebaci na prikaz mreže',
  /** Tooltip for the array insert menu list view toggle */
  'inputs.array.insert-menu.toggle-list-view.tooltip': 'Prebaci na prikaz popisa',
  /** Label for when the array input doesn't have any items */
  'inputs.array.no-items-label': 'Nema stavki',
  /** Label for read only array fields */
  'inputs.array.read-only-label': 'Ovo polje je samo za čitanje',
  /** Label for when the array input is resolving the initial value for the item */
  'inputs.array.resolving-initial-value': 'Rješavanje početne vrijednosti…',
  /** Tooltip content when boolean input is disabled */
  'inputs.boolean.disabled': 'Onemogućeno',
  /** Warning label when selected datetime is in the past */
  'inputs.dateTime.past-date-warning': 'Odaberite datum u budućnosti.',
  /** Placeholder value for datetime input */
  'inputs.datetime.placeholder': 'npr. {{example}}',
  /** Acessibility label for button to open file options menu */
  'inputs.file.actions-menu.file-options.aria-label': 'Otvori izbornik opcija datoteke',
  /** Unknown member kind: `{{kind}}` */
  'inputs.file.error.unknown-member-kind': 'Nepoznata vrsta člana: {{kind}}',
  /** The value of this field is not a valid file. Resetting this field will let you choose a new file. */
  'inputs.file.invalid-file-warning.description':
    'Vrijednost ovog polja nije valjana datoteka. Resetiranjem ovog polja moći ćete odabrati novu datoteku.',
  /** Reset value */
  'inputs.file.invalid-file-warning.reset-button.text': 'Resetiraj vrijednost',
  /** Invalid file value */
  'inputs.file.invalid-file-warning.title': 'Neispravna vrijednost datoteke',
  /** The upload could not be completed at this time. */
  'inputs.file.upload-failed.description': 'Prijenos nije moguće dovršiti u ovom trenutku.',
  /** Upload failed */
  'inputs.file.upload-failed.title': 'Prijenos nije uspio',
  /** Private access policy badge label */
  'inputs.files.common.access-policy.private.label': 'Privatna datoteka',
  /** Private access policy badge tooltip */
  'inputs.files.common.access-policy.private.tooltip':
    'Pristup CDN-u ograničen na potpisane URL-ove',
  /** Clear field */
  'inputs.files.common.actions-menu.clear-field.label': 'Očisti polje',
  /** Copy URL */
  'inputs.files.common.actions-menu.copy-url.label': 'Kopiraj URL',
  /** Download */
  'inputs.files.common.actions-menu.download.label': 'Preuzmi',
  /** The URL is copied to the clipboard */
  'inputs.files.common.actions-menu.notification.url-copied': 'URL je kopiran u međuspremnik',
  /** Open in source */
  'inputs.files.common.actions-menu.open-in-source.label': 'Otvori u {{sourceName}}',
  /** Replace */
  'inputs.files.common.actions-menu.replace.label': 'Zamijeni',
  /** Upload */
  'inputs.files.common.actions-menu.upload.label': 'Prenesi',
  /** Drop to upload */
  'inputs.files.common.drop-message.drop-to-upload': 'Ispusti za prijenos',
  /** Drop to upload `{{count}}` files */
  'inputs.files.common.drop-message.drop-to-upload-multi_few': undefined, // 'Drop to upload {{count}} files'
  /** Drop to upload `{{count}}` file */
  'inputs.files.common.drop-message.drop-to-upload-multi_one':
    'Ispusti za prijenos {{count}} datoteke',
  /** Drop to upload `{{count}}` files */
  'inputs.files.common.drop-message.drop-to-upload-multi_other':
    'Ispusti za prijenos {{count}} datoteka',
  /** Can't upload any of these files here */
  'inputs.files.common.drop-message.drop-to-upload.no-accepted-file-message_few': undefined, // 'Can\'t upload any of these files here'
  /** Can't upload this file here */
  'inputs.files.common.drop-message.drop-to-upload.no-accepted-file-message_one':
    'Ovdje nije moguće prenijeti ovu datoteku',
  /** Can't upload any of these files here */
  'inputs.files.common.drop-message.drop-to-upload.no-accepted-file-message_other':
    'Ovdje nije moguće prenijeti niti jednu od ovih datoteka',
  /** `{{count}}` files can't be uploaded here */
  'inputs.files.common.drop-message.drop-to-upload.rejected-file-message_few': undefined, // '{{count}} files can\'t be uploaded here'
  /** `{{count}}` file can't be uploaded here */
  'inputs.files.common.drop-message.drop-to-upload.rejected-file-message_one':
    '{{count}} datoteka se ne može prenijeti ovdje',
  /** `{{count}}` files can't be uploaded here */
  'inputs.files.common.drop-message.drop-to-upload.rejected-file-message_other':
    '{{count}} datoteka se ne može prenijeti ovdje',
  'inputs.files.common.placeholder.cannot-upload-some-files_few': undefined, // 'Cannot upload {{count}} files'
  /** Cannot upload `{{count}}` files */
  'inputs.files.common.placeholder.cannot-upload-some-files_one': 'Nije moguće prenijeti datoteku',
  'inputs.files.common.placeholder.cannot-upload-some-files_other':
    'Nije moguće prenijeti {{count}} datoteka',
  /** Drag or paste type here */
  'inputs.files.common.placeholder.drag-or-paste-to-upload_file':
    'Povuci ili zalijepi datoteku ovdje',
  /** Drag or paste image here */
  'inputs.files.common.placeholder.drag-or-paste-to-upload_image':
    'Povuci ili zalijepi sliku ovdje',
  /** Drop to upload file */
  'inputs.files.common.placeholder.drop-to-upload_file': 'Ispusti za prijenos datoteke',
  /** Drop to upload image */
  'inputs.files.common.placeholder.drop-to-upload_image': 'Ispusti za prijenos slike',
  /** Read only */
  'inputs.files.common.placeholder.read-only': 'Samo za čitanje',
  /** Select asset source destination for files to upload */
  'inputs.files.common.placeholder.select-asset-source-upload-destination': 'Prenesi datoteke u:',
  /** Can't upload files here */
  'inputs.files.common.placeholder.upload-not-supported': 'Ovdje nije moguće prenijeti datoteke',
  /** Clear upload */
  'inputs.files.common.stale-upload-warning.clear': 'Očisti prijenos',
  /** An upload has made no progress for at least `{{staleThresholdMinutes}}` minutes and likely got interrupted. You can safely clear the incomplete upload and try uploading again. */
  'inputs.files.common.stale-upload-warning.description':
    'Prijenos nije napredovao najmanje {{staleThresholdMinutes}} minuta i vjerojatno je prekinut. Možete sigurno očistiti nedovršeni prijenos i pokušati ponovno učitati.',
  /** Incomplete upload */
  'inputs.files.common.stale-upload-warning.title': 'Nedovršeni prijenos',
  /** Select file */
  'inputs.files.select-dialog.title': 'Odaberi datoteku za „{{targetTitle}}"',
  /** Tooltip text for action to crop image */
  'inputs.image.actions-menu.crop-image-tooltip': 'Obreži sliku',
  /** Accessibility label for button to open image edit dialog */
  'inputs.image.actions-menu.edit-details.aria-label': 'Otvori dijalog za uređivanje slike',
  /** Accessibility label for button to open image options menu */
  'inputs.image.actions-menu.options.aria-label': 'Otvori izbornik opcija slike',
  /** Cannot upload this file here */
  'inputs.image.drag-overlay.cannot-upload-here': 'Ovdje nije moguće učitati datoteku',
  /** Drop image to upload */
  'inputs.image.drag-overlay.drop-to-upload-image': 'Ispusti sliku za učitavanje',
  /** This field is read only */
  'inputs.image.drag-overlay.this-field-is-read-only': 'Ovo polje je samo za čitanje',
  /** Image could not be loaded due to possible access restrictions */
  'inputs.image.error.possible-access-restriction':
    'Nije moguće učitati sliku. To može biti zbog ograničenja pristupa.',
  /** Unknown member kind: `{{kind}}` */
  'inputs.image.error.unknown-member-kind': 'Nepoznata vrsta člana: {{kind}}',
  /** Edit hotspot and crop */
  'inputs.image.hotspot-dialog.title': 'Uredi hotspot i obrezivanje',
  /** The value of this field is not a valid image. Resetting this field will let you choose a new image. */
  'inputs.image.invalid-image-warning.description':
    'Vrijednost ovog polja nije valjana slika. Resetiranjem ovog polja možete odabrati novu sliku.',
  /** Reset value */
  'inputs.image.invalid-image-warning.reset-button.text': 'Resetiraj vrijednost',
  /** Invalid image value */
  'inputs.image.invalid-image-warning.title': 'Nevažeća vrijednost slike',
  /** Preview of uploaded image */
  'inputs.image.preview-uploaded-image': 'Pregled učitane slike',
  /** Select image */
  'inputs.image.select-dialog.title': 'Odaberi sliku za „{{targetTitle}}"',
  /** The upload could not be completed at this time. */
  'inputs.image.upload-error.description': 'Prijenos trenutno nije moguće dovršiti.',
  /** Upload failed */
  'inputs.image.upload-error.title': 'Prijenos nije uspio',
  /** Adjust the rectangle to crop image. Adjust the circle to specify the area that should always be visible. */
  'inputs.imagetool.description':
    'Prilagodi pravokutnik za obrezivanje slike. Prilagodi krug kako bi odredio područje koje bi uvijek trebalo biti vidljivo.',
  /** Error: `{{errorMessage}}` */
  'inputs.imagetool.load-error': 'Greška: {{errorMessage}}',
  /** Hotspot & Crop */
  'inputs.imagetool.title': 'Izrez i Obrezivanje',
  /** Warnings displayed to developers when using the crop/hotspot tool on vector images, notifying them that crops/hotspot are not respected when serving the image in vector format. For the crop/hotspot to apply, images must be served in a raster format such as JPG or PNG, by appending eg `fm=jpg` to the image url, or calling `format('jpg')` if using `@sanity/image-url` */
  'inputs.imagetool.vector-warning.developer-info':
    "Asset Pipeline ne podržava hotspot i crop za vektorske formate. Da biste omogućili hotspot i crop, prebacite ovu sliku u bilo koji od podržanih rasterskih formata. Na primjer: <code>fm=jpg</code> na <ImageUrlDocumentationLink>URL-u slike</ImageUrlDocumentationLink> ili pozovite <code>.format('png')</code> s <ImageUrlPackageDocumentationLink>@sanity/image-url</ImageUrlPackageDocumentationLink>.",
  /** See developer info */
  'inputs.imagetool.vector-warning.expand-developer-info': 'Pogledajte informacije za developere',
  /** Gotcha: Serving vector images with hotspot and crop from the Sanity Image API */
  'inputs.imagetool.vector-warning.title':
    'Upozorenje: Hotspot i crop možda neće biti primijenjeni prilikom prikazivanja ove slike.',
  /** Convert to `{{targetType}}` */
  'inputs.invalid-value.convert-button.text': 'Pretvori u {{targetType}}',
  /** The current value (<code>`{{actualType}}`</code>) */
  'inputs.invalid-value.current-type': 'Trenutna vrijednost (<code>{{actualType}}</code>)',
  /** The property value is stored as a value type that does not match the expected type. */
  'inputs.invalid-value.description':
    'Vrijednost svojstva je pohranjena kao tip vrijednosti koji se ne podudara s očekivanim tipom.',
  /** The value of this property must be of type <code>`{{validType}}`</code> according to the schema. */
  'inputs.invalid-value.details.description':
    'Vrijednost ovog svojstva mora biti tipa <code>{{validType}}</code> prema shemi.',
  /** Only the following types are valid here according to schema: */
  'inputs.invalid-value.details.multi-type-description':
    'Samo sljedeći tipovi su valjani ovdje prema shemi:',
  /** Mismatching value types typically occur when the schema has recently been changed. */
  'inputs.invalid-value.details.possible-reason':
    'Neslaganje tipova vrijednosti obično se događa kada je shema nedavno promijenjena.',
  /** Developer info */
  'inputs.invalid-value.details.title': 'Informacije za developere',
  /** -- Invalid Value Input -- */
  /** Reset value */
  'inputs.invalid-value.reset-button.text': 'Resetiraj vrijednost',
  /** Invalid property value */
  'inputs.invalid-value.title': 'Neispravna vrijednost svojstva',
  /** Title for the "All fields" field group */
  'inputs.object.field-group-tabs.all-fields-title': 'Sva polja',
  /** Aria label for the "Field groups" select control on smaller screens */
  'inputs.object.field-group-tabs.aria-label': 'Grupe polja',
  /** Text shown in field group select for a group with error validation */
  'inputs.object.field-group-tabs.validation-error': 'greška',
  /** Text shown in field group select for a group with info validation */
  'inputs.object.field-group-tabs.validation-info': 'informacija',
  /** Text shown in field group select for a group with warning validation */
  'inputs.object.field-group-tabs.validation-warning': 'upozorenje',
  /** Read-only field description */
  'inputs.object.unknown-fields.read-only.description':
    'Ovo polje je <strong>samo za čitanje</strong> prema shemi dokumenta i ne može se poništiti. Ako želite moći poništiti ovo u Studiju, pobrinite se da uklonite <code>readOnly</code> polje iz obuhvaćenog tipa u shemi.',
  /** Fallback description shown when the unknown reference preview cannot be loaded */
  'inputs.object.unknown-fields.reference.preview.unavailable':
    'Nije moguće učitati pregled za referencu „{{documentId}}".',
  /** Remove field */
  'inputs.object.unknown-fields.remove-field-button.text': 'Ukloni polje',
  'inputs.object.unknown-fields.warning.description_few': undefined, // 'Encountered {{count}} fields that are not defined in the schema.'
  /** Encountered `{{count}}` fields that are not defined in the schema. */
  'inputs.object.unknown-fields.warning.description_one':
    'Naišlo se na polje koje nije definirano u shemi.',
  'inputs.object.unknown-fields.warning.description_other':
    'Naišlo se na {{count}} polja koja nisu definirana u shemi.',
  'inputs.object.unknown-fields.warning.details.description_few': undefined, // 'These fields are not defined in the document’s schema, which could mean that the field definitions have been removed or that someone else has added them to their own local project and have not deployed their changes yet.'
  /** Detailed description of unknown field warning */
  'inputs.object.unknown-fields.warning.details.description_one':
    'Ovo polje nije definirano u shemi, što bi moglo značiti da je definicija polja uklonjena ili da je netko drugi dodao u svoj lokalni projekt i još nije primijenio svoje promjene.',
  'inputs.object.unknown-fields.warning.details.description_other':
    'Ova polja nisu definirana u shemi dokumenta, što bi moglo značiti da su definicije polja uklonjene ili da je netko drugi dodao u svoj lokalni projekt i još nije primijenio svoje promjene.',
  /** Developer info */
  'inputs.object.unknown-fields.warning.details.title': 'Informacije za developere',
  'inputs.object.unknown-fields.warning.title_few': undefined, // 'Unknown fields found'
  /** Unknown field found */
  'inputs.object.unknown-fields.warning.title_one': 'Nepoznato polje pronađeno',
  'inputs.object.unknown-fields.warning.title_other': 'Nepoznata polja pronađena',
  /** Collapse the editor to save screen space  */
  'inputs.portable-text.action.collapse-editor': 'Skupi uređivač',
  /** Aria label for action to edit an existing annotation */
  'inputs.portable-text.action.edit-annotation-aria-label': 'Uredi napomenu',
  /** Expand the editor to give more editing space */
  'inputs.portable-text.action.expand-editor': 'Proširi uređivač',
  /** Label label for action to insert a block of a given type (`{{typeName}}`) */
  'inputs.portable-text.action.insert-block': 'Umetni {{typeName}}',
  /** Accessibility label for action to insert a block of a given type (`{{typeName}}`) */
  'inputs.portable-text.action.insert-block-aria-label': 'Umetni {{typeName}} (blok)',
  /** Label for action to insert an inline object of a given type (`{{typeName}}`) */
  'inputs.portable-text.action.insert-inline-object': 'Umetni {{typeName}}',
  /** Accessibility label for action to insert an inline object of a given type (`{{typeName}}`) */
  'inputs.portable-text.action.insert-inline-object-aria-label': 'Umetni {{typeName}} (inline)',
  /** Aria label for action to remove an annotation */
  'inputs.portable-text.action.remove-annotation-aria-label': 'Ukloni napomenu',
  /** Label for activate on focus with context of click and not focused */
  'inputs.portable-text.activate-on-focus-message_click': 'Kliknite za aktivaciju',
  /** Label for activate on focus with context of click and focused */
  'inputs.portable-text.activate-on-focus-message_click-focused':
    'Kliknite ili pritisnite razmaknicu za aktivaciju',
  /** Label for activate on focus with context of tap and not focused */
  'inputs.portable-text.activate-on-focus-message_tap': 'Dodirnite za aktivaciju',
  /** Aria label for the annotation object */
  'inputs.portable-text.annotation-aria-label': 'Objekt napomene',
  /** Title for dialog that allows editing an annotation */
  'inputs.portable-text.annotation-editor.title': 'Uredi {{schemaType}}',
  /** Title of the default "link" annotation */
  'inputs.portable-text.annotation.link': 'Poveznica',
  /** Aria label for the block object */
  'inputs.portable-text.block.aria-label': 'Objekt bloka',
  /** Label for action to edit a block item, in the case where it is editable */
  'inputs.portable-text.block.edit': 'Uredi',
  /** Accessibility label for the button that opens the actions menu on blocks */
  'inputs.portable-text.block.open-menu-aria-label': 'Otvori izbornik',
  /** Label for action to open a reference, in the case of block-level reference types */
  'inputs.portable-text.block.open-reference': 'Otvori referencu',
  /** Label for action to remove a block item */
  'inputs.portable-text.block.remove': 'Ukloni',
  /** Label for action to view a block item, in the case where it is read-only and thus cannot be edited */
  'inputs.portable-text.block.view': 'Pogledaj',
  /** Title of the "code" decorator */
  'inputs.portable-text.decorator.code': 'Kod',
  /** Title of the "em" (emphasis) decorator */
  'inputs.portable-text.decorator.emphasis': 'Kurziv',
  /** Title of the "strike-through" decorator */
  'inputs.portable-text.decorator.strike-through': 'Precrtano',
  /** Title of the "strong" decorator */
  'inputs.portable-text.decorator.strong': 'Podebljano',
  /** Title of the "underline" decorator */
  'inputs.portable-text.decorator.underline': 'Podcrtano',
  /** Placeholder text for when the editor is empty */
  'inputs.portable-text.empty-placeholder': 'Prazno',
  /** Aria label for the block object */
  'inputs.portable-text.inline-block.aria-label': 'Umetnuti objekt',
  /** Label for action to edit an inline object item */
  'inputs.portable-text.inline-object.edit': 'Uredi objekt',
  /** Aria label for icon for action to edit an inline object item */
  'inputs.portable-text.inline-object.edit-aria-label': 'Uredi objekt',
  /** Label for action to remove an inline object item */
  'inputs.portable-text.inline-object.remove': 'Ukloni objekt',
  /** Aria label for icon for action to remove an inline object item */
  'inputs.portable-text.inline-object.remove-aria-label': 'Ukloni objekt',
  /** Disclaimer text shown on invalid Portable Text value, when an action is available to unblock the user, but it is not guaranteed to be safe */
  'inputs.portable-text.invalid-value.action-disclaimer':
    'NAPOMENA: Općenito je sigurno izvršiti gore navedenu radnju, ali ako ste u nedoumici, obratite se onima koji su odgovorni za konfiguraciju vašeg Studija.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` has a child with key `{{childKey}}` of type `{{childType}}` which is not allowed by the schema definition */
  'inputs.portable-text.invalid-value.disallowed-child-type.action': 'Ukloni objekt',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` has a child with key `{{childKey}}` of type `{{childType}}` which is not allowed by the schema definition */
  'inputs.portable-text.invalid-value.disallowed-child-type.description':
    'Dijete s ključem {{childKey}} bloka s ključem <code>{{key}}</code> je tipa <code>{{childType}}</code>, što nije dopušteno prema definiciji sheme.',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` has a type (`{{typeName}}`) that is not an allowed block type for this field */
  'inputs.portable-text.invalid-value.disallowed-type.action': 'Ukloni blok',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` has a type (`{{typeName}}`) that is not an allowed block type for this field */
  'inputs.portable-text.invalid-value.disallowed-type.description':
    'Blok s ključem <code>{{key}}</code> je tipa <code>{{typeName}}</code>, što nije dopušteno prema shemi.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` contains no children */
  'inputs.portable-text.invalid-value.empty-children.action': 'Umetni prazan tekstualni raspon',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` contains no children */
  'inputs.portable-text.invalid-value.empty-children.description':
    'Tekstualni blok s ključem <code>{{key}}</code> nema tekstualnih raspona.',
  /** Label for the button to ignore invalid values in the Portable Text editor */
  'inputs.portable-text.invalid-value.ignore-button.text': 'Ignoriraj',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` has a `_type` property that is set to `block`, but the block type defined in schema has a different name (`{{expectedTypeName}}`) */
  'inputs.portable-text.invalid-value.incorrect-block-type.action':
    'Koristi tip <code>{{expectedTypeName}}</code>',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` has a `_type` property that is set to `block`, but the block type defined in schema has a different name (`{{expectedTypeName}}`) */
  'inputs.portable-text.invalid-value.incorrect-block-type.description':
    'Blok s ključem <code>{{key}}</code> ima neispravno ime tipa. Prema shemi, trebao bi biti <code>{{expectedTypeName}}</code>.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` has a span with key `{{childKey}}` that has a missing or invalid `text` property */
  'inputs.portable-text.invalid-value.invalid-span-text.action': 'Postavi praznu vrijednost teksta',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` has a span with key `{{childKey}}` that has a missing or invalid `text` property */
  'inputs.portable-text.invalid-value.invalid-span-text.description':
    'Raspon s ključem {{childKey}} bloka s ključem <code>{{key}}</code> ima nedostajuće ili neispravno <code>text</code> svojstvo.',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` is missing a `_type` property, but seems to be a block of type `{{expectedTypeName}}` */
  'inputs.portable-text.invalid-value.missing-block-type.action':
    'Koristi tip <code>{{expectedTypeName}}</code>',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` is missing a `_type` property, but seems to be a block of type `{{expectedTypeName}}` */
  'inputs.portable-text.invalid-value.missing-block-type.description':
    'Blok s ključem <code>{{key}}</code> nedostaje ime tipa. Prema shemi, trebao bi biti <code>{{expectedTypeName}}</code>.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` has a child at `{{index}}` which is missing `_key` property */
  'inputs.portable-text.invalid-value.missing-child-key.action': 'Dodijeli nasumični ključ',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` has a child at `{{index}}` which is missing `_key` property */
  'inputs.portable-text.invalid-value.missing-child-key.description':
    'Dijete na indeksu <code>{{index}}</code> bloka s ključem <code>{{key}}</code> nedostaje <code>_key</code> svojstvo.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` has a child with key `{{childKey}}` which is missing a `_type` property */
  'inputs.portable-text.invalid-value.missing-child-type.action': 'Ukloni objekt',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` has a child with key `{{childKey}}` which is missing a `_type` property */
  'inputs.portable-text.invalid-value.missing-child-type.description':
    'Dijete s ključem {{childKey}} bloka s ključem <code>{{key}}</code> nedostaje <code>_type</code> svojstvo.',
  /** Action presented when the Portable Text field value is invalid, when child at `{{index}}` is missing the required `_key` property */
  'inputs.portable-text.invalid-value.missing-key.action': 'Dodijeli nasumični ključ',
  /** Text explaining that the Portable Text field value is invalid, when child at `{{index}}` is missing the required `_key` property */
  'inputs.portable-text.invalid-value.missing-key.description':
    'Blok na indeksu <code>{{index}}</code> nedostaje potrebno <code>_key</code> svojstvo.',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` has a missing or invalid `children` property */
  'inputs.portable-text.invalid-value.missing-or-invalid-children.action': 'Ukloni blok',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` has a missing or invalid `children` property */
  'inputs.portable-text.invalid-value.missing-or-invalid-children.description':
    'Tekstualni blok s ključem <code>{{key}}</code> ima neispravno ili nedostajuće `children` svojstvo.',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` has a missing or invalid `markDefs` property */
  'inputs.portable-text.invalid-value.missing-or-invalid-markdefs.action': 'Dodaj svojstvo',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` has a missing or invalid `markDefs` property */
  'inputs.portable-text.invalid-value.missing-or-invalid-markdefs.description':
    'Tekstualni blok s ključem <code>{{key}}</code> ima neispravno ili nedostajuće `markDefs` svojstvo.',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` is missing a `_type` property  */
  'inputs.portable-text.invalid-value.missing-type.action': 'Ukloni blok',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` is missing a `_type` property  */
  'inputs.portable-text.invalid-value.missing-type.description':
    'Blok s ključem <code>{{key}}</code> nedostaje ime tipa.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` contains a non-object child at index `{{index}}` */
  'inputs.portable-text.invalid-value.non-object-child.action': 'Ukloni stavku',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` contains a non-object child at index `{{index}}` */
  'inputs.portable-text.invalid-value.non-object-child.description':
    'Dijete na indeksu <code>{{index}}</code> bloka s ključem <code>{{key}}</code> nije objekt.',
  /** Action presented when the Portable Text field value is invalid, when the Portable Text field is not an array, or the array is empty */
  'inputs.portable-text.invalid-value.not-an-array.action': 'Poništi vrijednost',
  /** Text explaining that the Portable Text field value is invalid, when the Portable Text field is not an array, or the array is empty */
  'inputs.portable-text.invalid-value.not-an-array.description':
    'Vrijednost mora biti niz blokova Portable Text ili nedefinirana.',
  /** Action presented when the Portable Text field value is invalid, when child at `{{index}}` is not an object */
  'inputs.portable-text.invalid-value.not-an-object.action': 'Ukloni stavku',
  /** Text explaining that the Portable Text field value is invalid, when child at `{{index}}` is not an object */
  'inputs.portable-text.invalid-value.not-an-object.description':
    'Stavka na <code>{{index}}</code> nije objekt,.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` contains marks (`{{orphanedMarks}}`) that are not supported by the current schema */
  'inputs.portable-text.invalid-value.orphaned-marks.action': 'Ukloni nedozvoljene oznake',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` contains marks (`{{orphanedMarks}}`) that are not supported by the current schema */
  'inputs.portable-text.invalid-value.orphaned-marks.description':
    'Tekstualni blok s ključem <code>{{key}}</code> sadrži oznake <code>({{orphanedMarks, list}})</code> koje nisu dozvoljene shemom.',
  /** Title for the alert indicating that the Portable Text field has an invalid value */
  'inputs.portable-text.invalid-value.title': 'Neispravna vrijednost Portable Texta',
  /** Title of "bulleted" list type */
  'inputs.portable-text.list-type.bullet': 'Popis s grafičkim oznakama',
  /** Title of numbered list type */
  'inputs.portable-text.list-type.number': 'Numerirani popis',
  /** Title of the "h1" block style */
  'inputs.portable-text.style.h1': 'Naslov 1',
  /** Title of the "h2" block style */
  'inputs.portable-text.style.h2': 'Naslov 2',
  /** Title of the "h3" block style */
  'inputs.portable-text.style.h3': 'Naslov 3',
  /** Title of the "h4" block style */
  'inputs.portable-text.style.h4': 'Naslov 4',
  /** Title of the "h5" block style */
  'inputs.portable-text.style.h5': 'Naslov 5',
  /** Title of the "h6" block style */
  'inputs.portable-text.style.h6': 'Naslov 6',
  /** Title shown when multiple blocks of varying styles is selected */
  'inputs.portable-text.style.multiple': 'Višestruko',
  /** Title of fallback when no style is given for a block */
  'inputs.portable-text.style.none': 'Bez stila',
  /** Title of the "normal" block style */
  'inputs.portable-text.style.normal': 'Normalno',
  /** Title of the "quote" block style */
  'inputs.portable-text.style.quote': 'Citat',
  /** Label for the table lane that appends a column */
  'inputs.portable-text.table.add-column': 'Dodaj stupac na kraj',
  /** Label for the table lane that appends a row */
  'inputs.portable-text.table.add-row': 'Dodaj redak na kraj',
  /** Aria label for a table column's drag/select handle */
  'inputs.portable-text.table.column-handle': 'Ručica stupca',
  /** Label for the trash chip that deletes the selected column */
  'inputs.portable-text.table.delete-column': 'Izbriši stupac',
  /** Label for the trash chip that deletes the selected row */
  'inputs.portable-text.table.delete-row': 'Izbriši redak',
  /** Label for the table menu item that deletes the table */
  'inputs.portable-text.table.delete-table': 'Izbriši tablicu',
  /** Label for the table menu's header row toggle */
  'inputs.portable-text.table.header-row': 'Zaglavni redak',
  /** Aria label for the dots that insert a row or column at a boundary */
  'inputs.portable-text.table.insert-here': 'Umetni ovdje',
  /** Aria label for the table menu button */
  'inputs.portable-text.table.menu-aria-label': 'Opcije tablice',
  /** Aria label for a table row's drag/select handle */
  'inputs.portable-text.table.row-handle': 'Ručica retka',
  /** Label for the table menu item that selects the whole table */
  'inputs.portable-text.table.select-table': 'Odaberi tablicu',
  /** Tooltip on text whose annotation type is not defined in the schema */
  'inputs.portable-text.unknown-value.annotation': 'Anotacija nije definirana u shemi: {{name}}',
  /** Tooltip on a block whose list type is not defined in the schema */
  'inputs.portable-text.unknown-value.list-item': 'Tip popisa nije definiran u shemi: {{name}}',
  /** Tooltip on text carrying a mark that is not defined in the schema */
  'inputs.portable-text.unknown-value.mark': 'Oznaka nije definirana u shemi: {{name}}',
  /** Tooltip on a block whose style is not defined in the schema */
  'inputs.portable-text.unknown-value.style': 'Stil nije definiran u shemi: {{name}}',
  /** Label for action to clear the current value of the reference field */
  'inputs.reference.action.clear': 'Očisti',
  /** Label for action to copy the current item (used within arrays) */
  'inputs.reference.action.copy': 'Kopiraj',
  /** Label for action to create a new document from the reference input */
  'inputs.reference.action.create-new-document': 'Stvori',
  /** Label for action to create a new document from the reference input, when there are multiple templates or document types to choose from */
  'inputs.reference.action.create-new-document-select': 'Stvori…',
  /** Label for action to duplicate the current item to a new item (used within arrays) */
  'inputs.reference.action.duplicate': 'Dupliciraj',
  /** Label for action that opens the referenced document in a new tab */
  'inputs.reference.action.open-in-new-tab': 'Otvori u novoj kartici',
  /** Label for action to remove the reference from an array */
  'inputs.reference.action.remove': 'Ukloni',
  /** Label for action to replace the current value of the field */
  'inputs.reference.action.replace': 'Zamijeni',
  /** Label for action to cancel a previously initiated replace action  */
  'inputs.reference.action.replace-cancel': 'Otkaži zamjenu',
  /** The cross-dataset reference field currently has a reference, but the feature has been disabled since it was created. This explains what can/cannot be done in its current state. */
  'inputs.reference.cross-dataset.feature-disabled-actions':
    'Još uvijek možete očistiti postojeću referencu ovog polja, ali je ne možete promijeniti na drugi dokument dok je značajka onemogućena.',
  /** A cross-dataset reference field exists but the feature has been disabled. A <DocumentationLink> component is available. */
  'inputs.reference.cross-dataset.feature-disabled-description':
    'Ova značajka je onemogućena. Pročitajte kako je omogućiti u <DocumentationLink>dokumentaciji</DocumentationLink>.',
  /** Title for a warning telling the user that the current project does not have the "cross dataset references" feature */
  'inputs.reference.cross-dataset.feature-unavailable-title':
    'Nedostupna značajka: Referenca preko više skupova podataka',
  /** The cross-dataset reference points to a document with an invalid type  */
  'inputs.reference.cross-dataset.invalid-type':
    'Referencirani dokument je neispravnog tipa ({{typeName}}) <JsonValue/>',
  /** The referenced document will open in a new tab (due to external studio) */
  'inputs.reference.document-opens-in-new-tab': 'Ovaj dokument se otvara u novom tabu',
  /** Error title for when the document is unavailable (for any possible reason) */
  'inputs.reference.error.document-unavailable-title': 'Dokument nije dostupan',
  /** Error title for when the referenced document failed to be loaded */
  'inputs.reference.error.failed-to-load-document-title':
    'Učitavanje referentnog dokumenta nije uspjelo',
  /** Error title for when the reference search returned a document that is not an allowed type for the field */
  'inputs.reference.error.invalid-search-result-type-title':
    'Pretraga je vratila tip koji nije valjan za ovu referencu: "{{returnedType}}"',
  /** Error description for when the document referenced is not one of the types declared as allowed target types in schema */
  'inputs.reference.error.invalid-type-description':
    'Referentni dokument (<code>{{documentId}}</code>) je tipa <code>{{actualType}}</code>. Prema shemi, referentni dokumenti mogu biti samo tipa <AllowedTypes />.',
  /** Error title for when the document referenced is not one of the types declared as allowed target types in schema */
  'inputs.reference.error.invalid-type-title': 'Dokument nevažećeg tipa',
  /** Error description for when the user does not have permissions to read the referenced document */
  'inputs.reference.error.missing-read-permissions-description':
    'Referentni dokument nije moguće pristupiti zbog nedovoljnih dozvola',
  /** Error title for when the user does not have permissions to read the referenced document */
  'inputs.reference.error.missing-read-permissions-title': 'Nedovoljne dozvole',
  /** Error description for when the current reference value points to a document that does not exist (on weak references) */
  'inputs.reference.error.nonexistent-document-description':
    'Referentni dokument ne postoji (ID: <code>{{documentId}}</code>). Možete ukloniti referencu ili je zamijeniti s drugim dokumentom.',
  /** Error title for when the current reference value points to a document that does not exist (on weak references) */
  'inputs.reference.error.nonexistent-document-title': 'Nije pronađeno',
  /** Label for button that clears the reference when it points to a document that does not exist (on weak references) */
  'inputs.reference.error.nonexistent-document.clear-button-label': 'Očisti',
  /** Error title for when the search for a reference failed. Note that the message sent by the backend may not be localized. */
  'inputs.reference.error.search-failed-title': 'Pretraga reference nije uspjela',
  /** Label for when the GDR points to an invalid type  */
  'inputs.reference.global.invalid-type': 'Referencirani dokument je nevažećeg tipa ({{typeName}})',
  /** Alternative text for the image shown in cross-dataset reference input */
  'inputs.reference.image-preview-alt-text': 'Pregled slike referentnog dokumenta',
  /** Description for alert shown when a reference in a live-edit document is marked as being weak, the referenced document exists, AND the reference is supposed to be have been strengthened on publish */
  'inputs.reference.incomplete-reference.finalize-action-description':
    '<strong>{{referencedDocument}}</strong> je objavljen i ova referenca sada treba biti finalizirana.',
  /** Title for alert shown when a reference in a live-edit document is marked as being weak, the referenced document exists, AND the reference is supposed to be have been strengthened on publish */
  'inputs.reference.incomplete-reference.finalize-action-title': 'Finaliziraj referencu',
  /** Description for alert shown when a reference in a live-edit document points to a document that exists and has been published, but the reference is still marked as weak */
  'inputs.reference.incomplete-reference.strengthen-action-description':
    '<strong>{{referencedDocument}}</strong> je objavljen i ova referenca sada treba biti pretvorena u jaku referencu.',
  /** Title for alert shown when a reference in a live-edit document points to a document that exists and has been published, but the reference is still marked as weak */
  'inputs.reference.incomplete-reference.strengthen-action-title': 'Pretvori u jaku referencu',
  /** Label for button that triggers the action that strengthen a reference */
  'inputs.reference.incomplete-reference.strengthen-button-label': 'Pretvori u jaku referencu',
  /** Label for button that triggers a retry attempt for reference metadata  */
  'inputs.reference.metadata-error.retry-button-label': 'Pokušaj ponovno',
  /** Title for alert shown when reference metadata fails to be loaded */
  'inputs.reference.metadata-error.title': 'Nije moguće učitati metapodatke reference',
  /** Message shown when no documents were found that matched the given search string */
  'inputs.reference.no-results-for-query': 'Nema rezultata za <strong>“{{searchTerm}}”</strong>',
  /** Text for tooltip showing when a document was edited, using relative time (eg "how long ago was it edited?") */
  'inputs.reference.preview.edited-at-time': 'Uređeno <RelativeTime/>',
  /** Accessibility label for icon indicating that document does _not_ have any unpublished changes */
  'inputs.reference.preview.has-no-unpublished-changes-aria-label': 'Nema neobjavljenih izmjena',
  /** Accessibility label for icon indicating that document has unpublished changes */
  'inputs.reference.preview.has-unpublished-changes-aria-label': 'Uređeno',
  /** Accessibility label for icon indicating that document does _not_ have a published version */
  'inputs.reference.preview.is-not-published-aria-label': 'Nije objavljeno',
  /** Accessibility label for icon indicating that document has a published version */
  'inputs.reference.preview.is-published-aria-label': 'Objavljeno',
  /** Text for tooltip indicating that a document has no unpublished edits */
  'inputs.reference.preview.no-unpublished-edits': 'Nema neobjavljenih izmjena',
  /** Text for tooltip indicating that a document has not yet been published */
  'inputs.reference.preview.not-published': 'Nije objavljeno',
  /** Text for tooltip showing when a document was published, using relative time (eg "how long ago was it published?") */
  'inputs.reference.preview.published-at-time': 'Objavljeno <RelativeTime/>',
  /** The referenced document no longer exist and might have been deleted (for weak references) */
  'inputs.reference.referenced-document-does-not-exist':
    'Referencirani dokument više ne postoji i mogao je biti izbrisan (ID dokumenta: <code>{{documentId}}</code>).',
  /** The referenced document could not be displayed to the user because of insufficient permissions */
  'inputs.reference.referenced-document-insufficient-permissions':
    'Referencirani dokument nije moguće pristupiti zbog nedovoljnih dozvola',
  /** Label for when the reference input is resolving the initial value for an item */
  'inputs.reference.resolving-initial-value': 'Rješavanje početne vrijednosti…',
  /** Placeholder shown in a reference input with no current value */
  'inputs.reference.search-placeholder': 'Upišite za pretragu',
  /** Explanation of the consequences of leaving the reference as strong instead of weak */
  'inputs.reference.strength-mismatch.is-strong-consquences':
    'Neće biti moguće izbrisati referencirani dokument bez prethodnog uklanjanja ove reference ili pretvaranja u slabu.',
  /** Description for alert shown when a reference is supposed to be weak, but the actual value is strong */
  'inputs.reference.strength-mismatch.is-strong-description':
    'Ova referenca je <em>jaka</em>, ali prema trenutnoj shemi trebala bi biti <em>slaba</em>.',
  /** Explanation of the consequences of leaving the reference as weak instead of strong */
  'inputs.reference.strength-mismatch.is-weak-consquences':
    'To omogućuje brisanje referenciranog dokumenta bez prethodnog brisanja ove reference, ostavljajući ovo polje koje referencira nepostojeći dokument.',
  /** Description for alert shown when a reference is supposed to be strong, but the actual value is weak */
  'inputs.reference.strength-mismatch.is-weak-description':
    'Ova referenca je <em>slaba</em>, ali prema trenutnoj shemi trebala bi biti <em>jaka</em>.',
  /** Label for button that triggers the action that strengthens a reference on strength mismatch */
  'inputs.reference.strength-mismatch.strengthen-button-label': 'Pretvori u jaku referencu',
  /** Title for alert shown when a reference is supposed to be weak/strong, but the actual value is the opposite of what it is supposed to be */
  'inputs.reference.strength-mismatch.title': 'Neslaganje jačine reference',
  /** Label for button that triggers the action that weakens a reference on strength mismatch */
  'inputs.reference.strength-mismatch.weaken-button-label': 'Pretvori u slabu referencu',
  /** Label for action to clear the current value of the select field */
  'inputs.select.action.clear': 'Očisti',
  /** Action message for generating the slug */
  'inputs.slug.action.generate': 'Generiraj',
  /** Loading message for when the input is actively generating a slug */
  'inputs.slug.action.generating': 'Generiranje…',
  /** Error message for when the source to generate a slug from is missing */
  'inputs.slug.error.missing-source':
    'Izvor nedostaje. Provjerite izvor na tipu {{schemaType}} u shemi',
  /** Placeholder for an empty tag input */
  'inputs.tags.placeholder': 'Unesite oznaku i pritisnite ENTER…',
  /** Placeholder for an empty tag input on touch devices */
  'inputs.tags.placeholder_touch': 'Unesite oznaku…',
  /** Convert to `{{targetType}}` */
  'inputs.untyped-value.convert-button.text': 'Pretvori u {{targetType}}',
  /** Encountered an object value without a <code>_type</code> property. */
  'inputs.untyped-value.description':
    'Naišlo se na vrijednost objekta bez svojstva <code>_type</code>.',
  /** Either remove the <code>name</code> property of the object declaration, or set <code>_type</code> property on items. */
  'inputs.untyped-value.details.description':
    'Ili uklonite svojstvo <code>name</code> iz deklaracije objekta, ili postavite svojstvo <code>_type</code> na stavkama.',
  /** Current value (<code>object</code>): */
  'inputs.untyped-value.details.json-dump-prefix': 'Trenutna vrijednost (<code>objekt</code>):',
  /** The following types are valid here according to schema: */
  'inputs.untyped-value.details.multi-type-description':
    'Prema shemi ovdje su valjani sljedeći tipovi:',
  /** Developer info */
  'inputs.untyped-value.details.title': 'Informacije za developere',
  /** Property value missing <code>_type</code> */
  'inputs.untyped-value.title': 'Vrijednost svojstva nedostaje <code>_type</code>',
  /** Unset value */
  'inputs.untyped-value.unset-item-button.text': 'Poništi vrijednost',
  /** Select video */
  'inputs.video.select-dialog.title': 'Odaberi video za „{{targetTitle}}"',

  /** The fallback explanation if no context is provided */
  'insufficient-permissions-message.not-authorized-explanation':
    'Nemate dopuštenje za pristup ovoj značajci.',
  /** The explanation when unable to create any document at all */
  'insufficient-permissions-message.not-authorized-explanation_create-any-document':
    'Nemate dopuštenje za stvaranje dokumenta.',
  /** The explanation when unable to create a particular document */
  'insufficient-permissions-message.not-authorized-explanation_create-document':
    'Nemate dopuštenje za stvaranje ovog dokumenta.',
  /** The explanation when unable to create a particular type of document */
  'insufficient-permissions-message.not-authorized-explanation_create-document-type':
    'Nemate dopuštenje za stvaranje ovakve vrste dokumenta.',
  /** The explanation when unable to create a new reference in a document */
  'insufficient-permissions-message.not-authorized-explanation_create-new-reference':
    'Nemate dopuštenje za stvaranje nove reference.',
  /** The explanation when unable to delete a particular document */
  'insufficient-permissions-message.not-authorized-explanation_delete-document':
    'Nemate dopuštenje za brisanje ovog dokumenta.',
  /** The explanation when unable to delete a schedule on scheduled publishing */
  'insufficient-permissions-message.not-authorized-explanation_delete-schedules':
    'Nemate dopuštenje za brisanje rasporeda.',
  /** The explanation when unable to discard changes in a particular document */
  'insufficient-permissions-message.not-authorized-explanation_discard-changes':
    'Nemate dopuštenje za odbacivanje promjena u ovom dokumentu.',
  /** The explanation when unable to duplicate a particular document */
  'insufficient-permissions-message.not-authorized-explanation_duplicate-document':
    'Nemate dopuštenje za dupliciranje ovog dokumenta.',
  /** The explanation when unable to edit a schedule on scheduled publishing */
  'insufficient-permissions-message.not-authorized-explanation_edit-schedules':
    'Nemate dopuštenje za uređivanje rasporeda.',
  /** The explanation when unable to execute a schedule on scheduled publishing */
  'insufficient-permissions-message.not-authorized-explanation_execute-schedules':
    'Nemate dopuštenje za izvršavanje rasporeda.',
  /** The explanation when unable to publish a particular document */
  'insufficient-permissions-message.not-authorized-explanation_publish-document':
    'Nemate dopuštenje za objavljivanje ovog dokumenta.',
  /** The explanation when unable to unpublish a particular document */
  'insufficient-permissions-message.not-authorized-explanation_unpublish-document':
    'Nemate dopuštenje za povlačenje objave ovog dokumenta.',
  /** Appears after the not-authorized message. Lists the current roles. */
  'insufficient-permissions-message.roles': 'Vaše uloge: <Roles/>',
  /** The title for the insufficient permissions message component */
  'insufficient-permissions-message.title': 'Nedovoljne dozvole',

  /** Body of the logged-out banner shown above the login form for an unknown reason */
  'login.logged-out.generic': 'Vaša sesija više nije važeća. Molimo prijavite se ponovo.',
  /** Body of the logged-out banner shown above the login form when the session expired */
  'login.logged-out.session-expired': 'Vaša sesija je istekla. Molimo prijavite se ponovo.',
  /** Title of the banner shown above the login form after the studio logs the user out */
  'login.logged-out.title': 'Odjavljeni ste',
  /** Shown above the authorization server's reason when it refused the sign-in */
  'login.oauth.authorization-failed': 'Prijava nije uspjela',
  /** Reference below the reason the sign-in was refused, with the OAuth error code the authorization server returned (eg `invalid_target`) */
  'login.oauth.error-code': 'Kôd pogreške: {{code}}',
  /** Shown in place of the authorization server's reason when it refused to sign in to the workspace's project (`invalid_target`) */
  'login.oauth.invalid-target-hint':
    'Ovaj račun nema pristup ovom projektu ili projekt ne dopušta prijavu putem ovog Studija. Prijavite se drugim računom ili kontaktirajte administratora projekta.',
  /** Button on the login screen of a Studio that signs in with OAuth */
  'login.oauth.sign-in': 'Prijavite se putem Sanityja',
  /** Shown above the reason when the Studio could not start signing in with OAuth */
  'login.oauth.sign-in-failed': 'Nije moguće pokrenuti prijavu',
  /** Heading on the login screen of a Studio that signs in with OAuth */
  'login.oauth.title': 'Prijavite se za nastavak',

  /** Unexpected error: `{{error}}` */
  'member-field-error.unexpected-error': 'Neočekivana greška: {{error}}',

  /** Message shown in the releases and variants menus when the filter matches nothing. `{{filter}}` is the query. */
  'navbar.filter.no-matches': 'Ništa ne odgovara pojmu "{{filter}}"',
  /** Default option label when no variant is selected. */
  'navbar.variant.default': 'Zadano',
  /** Placeholder for the variant filter input in the dropdown. */
  'navbar.variant.filter-placeholder': 'Pretraži definicije varijanti…',
  /** New audience option label for the menu item dropdown in the variants selection menu. */
  'navbar.variant.menu.new-audience': 'Nova publika',
  /** View all option label for the menu item dropdown in the variants selection menu. */
  'navbar.variant.menu.view-all': 'Prikaži sve definicije varijanti',
  /** Tooltip for the link that opens an audience's page from the variants selection menu. */
  'navbar.variant.menu.view-variant': 'Prikaži publiku',
  /** Accessible label for the link that opens an audience's page from the variants selection menu. */
  'navbar.variant.menu.view-variant-aria-label': 'Prikaži publiku {{title}}',

  /** Text shown in warning when browser is using HTTP1 to communicate with the Sanity API */
  'network-check.slow-protocol-warning.description':
    'Vaš preglednik koristi zastarjeli HTTP protokol za komunikaciju sa Sanity. To može rezultirati znatno smanjenom učinkovitošću.',
  /** Text for link that takes the user to the Sanity documentation to learn more about the HTTP1 issue */
  'network-check.slow-protocol-warning.learn-more-button.text': 'Saznajte više',
  /** Tooltip for the link that takes the user to the Sanity documentation about the HTTP1 issue */
  'network-check.slow-protocol-warning.learn-more-button.tooltip':
    'Otvara Sanity dokumentaciju u novoj kartici',
  /** Text for link that takes the user to the Sanity documentation to learn more about the HTTP1 issue */
  'network-check.slow-protocol-warning.snooze-button.text': 'Ne prikazuj ponovno za ovu sesiju',
  /** Title text for the warning dialog when browser is using HTTP1 to communicate with the Sanity API */
  'network-check.slow-protocol-warning.title': 'Imate uključene kočnice',

  /** Button label for "Create new document" button */
  'new-document.button': 'Stvori',
  /**
   * Tooltip message displayed when hovering/activating the "Create new document" action,
   * when there are templates/types available for creation
   */
  'new-document.create-new-document-label': 'Novi dokument…',
  /** Placeholder for the "filter" input within the new document menu */
  'new-document.filter-placeholder': 'Filtriraj',
  /** Loading indicator text within the new document menu */
  'new-document.loading': 'Učitavanje…',
  /** Accessibility label for the list displaying options in the new document menu */
  'new-document.new-document-aria-label': 'Novi dokument',
  /** Message for when there are no document type options in the new document menu */
  'new-document.no-document-types-found': 'Nisu pronađene vrste dokumenata',
  /**
   * Tooltip message displayed when hovering/activating the "Create new document" action,
   * when there are no templates/types to create from
   */
  'new-document.no-document-types-label': 'Nema vrsta dokumenata',
  /** Message for when no results are found for a specific search query in the new document menu */
  'new-document.no-results': 'Nema rezultata za <strong>{{searchQuery}}</strong>',
  /** Aria label for the button that opens the "Create new document" popover/dialog */
  'new-document.open-dialog-aria-label': 'Stvori novi dokument',
  /** Title for "Create new document" dialog */
  'new-document.title': 'Stvori novi dokument',

  /** @deprecated Label for button that will make the browser reload when users' studio version is out-of-date */
  'package-version.new-package-available.reload-button': 'Ponovno učitaj',
  /** @deprecated Title of the alert for studio users when packages in their studio are out-of-date */
  'package-version.new-package-available.title': 'Sanity Studio je spreman za ažuriranje!',

  /** Accessible name and tooltip for the button that clears the selected global perspective */
  'perspective.action.clear': 'Očisti odabir',

  /** Label for action to invite members to the current studio project */
  'presence.action.manage-members': 'Upravljanje članovima',
  /** Accessibility label for presence menu button */
  'presence.aria-label': 'Tko je ovdje',
  /** Message description for when no one else is currently present */
  'presence.no-one-else-description':
    'Pozovite ljude u projekt kako biste vidjeli njihov online status.',
  /** Message title for when no one else is currently present */
  'presence.no-one-else-title': 'Nitko drugi nije ovdje',
  /** Message for when a user is not in a document (displayed in the global presence menu) */
  'presence.not-in-a-document': 'Nije u dokumentu',
  /** Tooltip content text for presence menu button */
  'presence.tooltip-content': 'Tko je ovdje',
  /** Tooltip text for document previews when one user is editing the document in a release */
  'presence.tooltip.one':
    '{{displayName}} trenutačno uređuje ovaj dokument u izdanju "{{releaseTitle}}"',
  /** Tooltip text for document previews when one user is editing a published or draft document */
  'presence.tooltip.one-without-release': '{{displayName}} trenutačno uređuje ovaj dokument',
  /** Tooltip text for document previews when multiple users are editing the document */
  'presence.tooltip.other': undefined, // '{{count}} people are editing this document right now'
  /** Release title used in the document preview presence tooltip when the release has no title */
  'presence.tooltip.untitled-release': 'Bez naslova',

  /** Fallback title shown when a preview does not provide a title */
  'preview.default.title-fallback': 'Bez naslova',
  /** Fallback preview value for types that have "no value" (eg null, undefined) */
  'preview.fallback.no-value': '(nema vrijednosti)',
  /** Alternative text for image being shown while image is being uploaded, in previews */
  'preview.image.file-is-being-uploaded.alt-text': 'Slika se trenutno učitava',

  /** Compact relative time in the past, in days, eg "3 days ago" (plural) */
  'relative-time.compact.days-ago_few': undefined, // '{{count}} days ago'
  /** Compact relative time in the past, in days, eg "3 days ago" (singular) */
  'relative-time.compact.days-ago_one': 'prije {{count}} dana',
  /** Compact relative time in the past, in days, eg "3 days ago" (plural) */
  'relative-time.compact.days-ago_other': 'prije {{count}} dana',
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
  'relative-time.just-now': 'upravo sada',

  /** Action message to add document to new release */
  'release.action.add-to-new-release': 'Dodaj u izdanje',
  /** Action message to add document to release */
  'release.action.add-to-release': 'Dodaj u {{title}}',
  /** Tooltip message for document that is already added to release */
  'release.action.already-exists-in-release': 'Dokument već postoji u izdanju',
  /** Action message for when document is already in release  */
  'release.action.already-in-release': 'Već u izdanju {{title}}',
  /** Action message for when you click to view all versions you can copy the current document to */
  'release.action.copy-to': 'Kopiraj verziju u',
  /** Action message for creating new releases */
  'release.action.create-new': 'Novo izdanje',
  /** Description for toast when version creation failed */
  'release.action.create-version.failure': 'Stvaranje verzije nije uspjelo',
  /** Action message for deleting a scheduled publish */
  'release.action.delete-schedule': 'Izbriši raspored',
  /** Action message for when document is already in release  */
  'release.action.discard-version': 'Odbaci verziju',
  /** Description for toast when version discarding failed */
  'release.action.discard-version.failure': 'Nije uspjelo odbacivanje verzije',
  /** Tooltip/label for the action that opens the release edit dialog on the detail page */
  'release.action.edit-details': 'Uredi pojedinosti',
  /** Action message for editing the schedule of a scheduled publish */
  'release.action.edit-schedule': 'Uredi raspored',
  /** Action message for when a new release is created off an existing version, draft or published document */
  'release.action.new-release': 'Novo Izdanje',
  /** Explanation provided when releases can't be created because the workspace release limit has been reached */
  'release.action.new-release.limit-reached': undefined, // 'This workspace is limited to {{count}} release'
  'release.action.new-release.limit-reached_few': undefined, // 'This workspace is limited to {{count}} releases'
  'release.action.new-release.limit-reached_other':
    'Ovaj radni prostor je ograničen na {{count}} izdanja',
  /** Action message for pausing a scheduled draft so it can be edited */
  'release.action.pause-to-edit': 'Pauziraj za uređivanje',
  /** Tooltip message for not having permissions for creating new releases */
  'release.action.permission.error': 'Nemate dopuštenje za izvođenje ove radnje',
  /** Action message for running a scheduled draft immediately */
  'release.action.publish-now': 'Objavi odmah',
  /** Error message description for when a version is reverted from being unpublished */
  'release.action.revert-unpublish-version.failure.description':
    'Molimo pokušajte ponovno ili provjerite svoju vezu. Dokument će i dalje biti nepobjavljen pri objavi.',
  /** Error message title for when a version is reverted from being unpublished */
  'release.action.revert-unpublish-version.failure.title':
    'Neuspjelo vraćanje s postavke za nepobjavljivanje pri objavi.',
  /** Action message description for when a version is reverted from being unpublished */
  'release.action.revert-unpublish-version.success.description':
    'Sada možete uređivati ovu verziju.',
  /** Action message title for when a version is reverted from being unpublished */
  'release.action.revert-unpublish-version.success.title':
    'Uspješno vraćeno s postavke za nepobjavljivanje pri objavi.',
  /** Action message for scheduling a paused draft */
  'release.action.schedule-publish': 'Zakaži objavljivanje',
  /** Error message for when a version is set to be unpublished */
  'release.action.unpublish-version.failure':
    'Nije uspjelo postavljanje verzije da se ne objavi u izdanju',
  /** Action message for when a version is set to be unpublished successfully */
  'release.action.unpublish-version.success':
    'Uspješno postavljeno <strong>{{title}}</strong> da se ne objavi u izdanju',
  /** Action message for when the view release is pressed */
  'release.action.view-release': 'Pogledaj izdanje',
  /** Action message for when the view scheduled drafts is pressed */
  'release.action.view-scheduled-drafts': 'Pogledaj zakazane skice',
  /** Label for banner when release is scheduled */
  'release.banner.scheduled-for-publishing-on': 'Zakazano za objavljivanje na {{date}}',
  /** Label for button to show other variants in the document perspective list */
  'release.chip.button.other-variants_few': undefined, // '+{{count}} variants'
  /** Label for button to show other variants in the document perspective list */
  'release.chip.button.other-variants_one': '+{{count}} varijanta',
  /** Label for button to show other variants in the document perspective list */
  'release.chip.button.other-variants_other': '+{{count}} varijante',
  /** Label for button to show other versions in the document perspective list */
  'release.chip.button.other-versions_few': undefined, // '+{{count}} versions'
  /** Label for button to show other versions in the document perspective list*/
  'release.chip.button.other-versions_one': '+{{count}} verzija',
  /** Label for button to show other versions in the document perspective list */
  'release.chip.button.other-versions_other': '+{{count}} verzije',
  /** Label for Draft chip in document header */
  'release.chip.draft': 'Nacrt',
  /** Label for Draft chip in global header */
  'release.chip.global.drafts': 'Nacrti',
  /** Label for Published chip in document header */
  'release.chip.published': 'Objavljeno',
  /** Label for tooltip in chip when document is in an archived release */
  'release.chip.tooltip.archived': 'Ovo izdanje je arhivirano i ne može se uređivati.',
  /** Label for tooltip in chip with the created date */
  'release.chip.tooltip.created-date': 'Stvoreno {{date}}',
  /** Label for tooltip in draft chip when it's a live edit document */
  'release.chip.tooltip.draft-disabled.live-edit':
    'Ovaj dokument je u načinu uređivanja uživo, nacrti su onemogućeni',
  /** Label for tooltip in chip with the lasted edited date */
  'release.chip.tooltip.edited-date': 'Uređeno {{date}}',
  /** Label for tooltip in chip when document is intended for a future release that hasn't been scheduled */
  'release.chip.tooltip.intended-for-date': 'Namijenjeno za {{date}}',
  /** Label for tooltip in chip when there is no recent draft edits */
  'release.chip.tooltip.no-edits': 'Nema uređivanja',
  /** Label for tooltip in chip when document isn't published */
  'release.chip.tooltip.not-published': 'Nije objavljeno',
  'release.chip.tooltip.other-variants_few': undefined, // '{{count}} variants'
  'release.chip.tooltip.other-variants_one': 'Jedna varijanta',
  'release.chip.tooltip.other-variants_other': '{{count}} varijante',
  'release.chip.tooltip.other-versions_few': undefined, // '{{count}} additional versions outside of releases'
  'release.chip.tooltip.other-versions_one': 'Jedna dodatna verzija izvan izdanja',
  'release.chip.tooltip.other-versions_other': '{{count}} dodatnih verzija izvan izdanja',
  /** Label for tooltip in chip with the published date */
  'release.chip.tooltip.published-date': 'Objavljeno {{date}}',
  /** Label for tooltip in chip when document is in a release that has been scheduled */
  'release.chip.tooltip.scheduled-for-date': 'Zakazano za {{date}}',
  /** Label for tooltip in scheduled chip without a known date */
  'release.chip.tooltip.unknown-date': 'Nepoznat datum',
  /** Label for tooltip on deleted release */
  'release.deleted-tooltip': 'Ovo izdanje je izbrisano',
  /** Title for copying version to a new release dialog */
  'release.dialog.copy-to-release.title': 'Kopiraj verziju u novo izdanje',
  /** Title for action create a release */
  'release.dialog.create.confirm': 'Kreiraj izdanje',
  /** Title for creating releases dialog */
  'release.dialog.create.title': 'Stvori izdanje',
  /** Body text when deleting scheduled draft and draft is already up to date */
  'release.dialog.delete-schedule-draft.body-already-current':
    'Izbrisati ovaj zakazani nacrt? Vaš nacrt je već ažuriran.',
  /** Body text when deleting scheduled draft and changes will be saved to draft */
  'release.dialog.delete-schedule-draft.body-will-save-to-draft':
    'Izbrisati ovaj zakazani nacrt? Vaše promjene će biti spremljene u nacrt.',
  /** Body text when deleting scheduled draft with checkbox shown for user choice */
  'release.dialog.delete-schedule-draft.body-with-choice': 'Izbrisati ovaj zakazani nacrt?',
  /** Confirm button text for deleting a scheduled draft */
  'release.dialog.delete-schedule-draft.confirm': 'Da, izbriši raspored',
  /** Checkbox label for copying scheduled draft to draft before deletion */
  'release.dialog.delete-schedule-draft.copy-checkbox':
    'Zadržite moje zakazane promjene kopiranjem u nacrt (preporučeno)',
  /** Explanation text shown when scheduled draft has different changes than current draft */
  'release.dialog.delete-schedule-draft.different-changes-explanation':
    'Vaš zakazani nacrt ima različite promjene od vašeg trenutnog nacrta.',
  /** Header for the dialog confirming deletion of a scheduled draft */
  'release.dialog.delete-schedule-draft.header': 'Izbriši zakazanu skicu',
  /** Explanation text shown when the current draft could not be read */
  'release.dialog.delete-schedule-draft.unresolved-draft-explanation':
    'Vaš trenutačni nacrt nije se mogao učitati. Kopiranjem zakazanih promjena prepisat ćete ga.',
  /** Explanation text shown when the scheduled draft could not be read */
  'release.dialog.delete-schedule-draft.unresolved-scheduled-draft-explanation':
    'Vaš zakazani nacrt nije se mogao učitati. Kopiranjem bi se vaš nacrt mogao prepisati pogrešnim sadržajem.',
  /** Body text for change schedule dialog */
  'release.dialog.edit-schedule.body': 'Odaberite novi datum i vrijeme za zakazano objavljivanje.',
  /** Confirm button text for change schedule dialog */
  'release.dialog.edit-schedule.confirm': 'Ažuriraj raspored',
  /** Header for change schedule dialog */
  'release.dialog.edit-schedule.header': 'Promijeni raspored',
  /** Label for the save action in the edit release dialog */
  'release.dialog.edit.confirm': 'Spremi',
  /** Field label for the release description in the edit release dialog */
  'release.dialog.edit.description-label': 'Opis',
  /** Title for the edit release dialog */
  'release.dialog.edit.title': 'Uredi izdanje',
  /** Field label for the release title in the edit release dialog */
  'release.dialog.edit.title-label': 'Naslov',
  /** Body text for the dialog confirming running a scheduled draft immediately */
  'release.dialog.publish-scheduled-draft.body':
    'Jeste li sigurni da želite odmah objaviti ovu zakazanu skicu?',
  /** Confirm button text for running a scheduled draft immediately */
  'release.dialog.publish-scheduled-draft.confirm': 'Da, pokreni odmah',
  /** Header for the dialog confirming running a scheduled draft immediately */
  'release.dialog.publish-scheduled-draft.header': 'Objavi skicu odmah',
  /** Label for description in tooltip to explain release types */
  'release.dialog.tooltip.description':
    'To omogućuje prikazivanje postojanja sukoba u dokumentima prilikom rada na više verzija.',
  /** Label for noting that a release time is not final */
  'release.dialog.tooltip.note':
    'NAPOMENA: Možete promijeniti vrijeme izdanja i postaviti točno vrijeme za zakazano objavljivanje kasnije.',
  /** Title for tooltip to explain release time */
  'release.dialog.tooltip.title': 'Približno vrijeme izdanja',
  /** The placeholder text when the release doesn't have a description */
  'release.form.placeholder-describe-release': 'Opišite izdanje…',
  /** Tooltip for button to hide release visibility */
  'release.layer.hide': 'Sakrij izdanje',
  /** Label for the release menu */
  'release.menu.label': 'Izbornik izdanja',
  /** Menu item label for scheduled drafts */
  'release.menu.scheduled-drafts': 'Pogledajte zakazane skice',
  /** Menu item label for scheduled drafts, in the releases menu of a studio with the variants beta */
  'release.menu.scheduled-drafts-variants': 'Prikaži zakazane nacrte',
  /** Tooltip for the release menu */
  'release.menu.tooltip': 'Akcije',
  /** Menu item label for viewing content releases */
  'release.menu.view-releases': 'Pogledajte izdanja sadržaja',
  /** Menu item label for viewing content releases, in the releases menu of a studio with the variants beta */
  'release.menu.view-releases-variants': 'Prikaži izdanja sadržaja',
  /** Label above a release's title in the navbar perspective chip's tooltip */
  'release.navbar.chip-label.release': 'Izdanje',
  /** Label above "Drafts" or "Published" in the navbar perspective chip's tooltip */
  'release.navbar.chip-label.version': 'Verzija',
  /** Label for draft perspective in navbar */
  'release.navbar.drafts': 'Nacrti',
  /** Placeholder for the releases perspective filter. */
  'release.navbar.filter-placeholder': 'Pronađi verziju ili izdanje',
  /** Placeholder for the perspective filter in a studio with content releases off, where the menu lists no releases. */
  'release.navbar.filter-placeholder-no-releases': 'Pretraži verzije…',
  /** Placeholder for the releases perspective filter in a studio with the variants beta. */
  'release.navbar.filter-placeholder-variants': 'Pretraži verzije i izdanja…',
  /** Accessible name for the chevron that opens the releases menu */
  'release.navbar.open-releases': 'Otvori izdanja',
  /** Label for published releases in navbar */
  'release.navbar.published': 'Objavljeno',
  /** Tooltip for releases navigation in navbar */
  'release.navbar.tooltip': 'Izdanja',
  /** Accessible label for the link that opens a release's page from the global perspective menu */
  'release.navbar.view-release-aria-label': 'Prikaži izdanje {{title}}',
  /** The placeholder text when the release doesn't have a title */
  'release.placeholder-untitled-release': 'Izdanje bez naslova',
  /** Description for warning that the published schedule time is in the past */
  'release.schedule-dialog.publish-date-in-past-warning': 'Zakažite za budući datum i vrijeme.',
  /** Label for date picker when scheduling a release */
  'release.schedule-dialog.select-publish-date-label': 'Objavi na',
  /** The toast description that will be shown when the user has a release perspective which is now archived */
  'release.toast.archived-release.description': 'Ovo izdanje je odspojeno',
  /** The toast title that will be shown when the user has a release perspective which is now archived */
  'release.toast.archived-release.title': "Izdanje '{{title}}' je arhivirano",
  /** The toast title that will be shown the creating a release fails */
  'release.toast.create-release-error.title': 'Neuspješno stvaranje izdanja',
  /** Error toast for deleting a scheduled draft */
  'release.toast.delete-schedule-draft.error':
    'Nije uspjelo brisanje zakazanog dokumenta skice <strong>{{title}}</strong>: {{error}}',
  /** Success toast for deleting a scheduled draft */
  'release.toast.delete-schedule-draft.success':
    'Zakazani dokument skice <strong>{{title}}</strong> je izbrisan.',
  /** The toast title shown when saving edits to a release's details fails */
  'release.toast.edit-release-error.title': 'Spremanje pojedinosti izdanja nije uspjelo',
  /** The toast title that will be shown when the user has a release perspective which is now deleted
   * @deprecated – no longer needed
   * */
  'release.toast.not-found-release.title': "Izdanje '{{title}}' nije moguće pronaći",
  /** Error toast for pausing a scheduled draft */
  'release.toast.pause-scheduled-draft.error':
    'Nije uspjelo pauziranje zakazanog nacrta dokumenta <strong>{{title}}</strong>: {{error}}',
  /** Error toast for running a scheduled publish immediately */
  'release.toast.publish-scheduled-draft.error':
    'Nije uspjelo objavljivanje zakazanog dokumenta skice <strong>{{title}}</strong>: {{error}}',
  /** Success toast for running a scheduled publish immediately */
  'release.toast.publish-scheduled-draft.success':
    'Zakazani dokument skice <strong>{{title}}</strong> je objavljen.',
  /** The toast description that will be shown when the user has a release perspective which is now published */
  'release.toast.published-release.description': 'Ovo izdanje je odspojeno',
  /** The toast title that will be shown when the user has a release perspective which is now published */
  'release.toast.published-release.title': "Izdanje '{{title}}' je objavljeno",
  /** The toast title shown when a link selects a release in a studio with content releases off. `{{name}}` is the release id from the link */
  'release.toast.releases-off-perspective.title':
    'Izdanja su isključena u ovom studiju pa se ova poveznica otvara bez svog izdanja',
  /** Error toast for rescheduling a draft */
  'release.toast.reschedule-scheduled-draft.error':
    'Nije uspjelo preusmjeravanje zakazanog dokumenta skice <strong>{{title}}</strong>: {{error}}',
  /** Success toast for rescheduling a draft */
  'release.toast.reschedule-scheduled-draft.success':
    'Zakazani dokument skice <strong>{{title}}</strong> je preusmjeren.',
  /** Error toast for scheduling a paused draft */
  'release.toast.schedule-publish.error': 'Nije uspjelo zakazivanje nacrta: {{error}}',
  /** Success toast for scheduling a paused draft */
  'release.toast.schedule-publish.success': 'Nacrt je uspješno zakazan',
  /** The toast title that will be shown when the user has a scheduled draft perspective which is now published */
  'release.toast.scheduled-draft-published.title': 'Zakazani nacrt je objavljen',
  /** Label for when a version of a document has already been added to the release */
  'release.tooltip.already-added': 'Verzija ovog dokumenta je već dodana',
  /** Label for when a release is scheduled / scheduling and a user can't add a document version to it */
  'release.tooltip.locked': 'Ovo izdanje je zakazano. Otkazati ga za dodavanje više dokumenata.',
  /** Label for the release type 'as soon as possible' */
  'release.type.asap': 'Što prije',
  /** Label for the release type 'at time', meaning it's a release with a scheduled date */
  'release.type.scheduled': 'U to vrijeme',
  /** Label for the release type 'undecided' */
  'release.type.undecided': 'Neodlučeno',
  /** Tooltip for the dropdown to show all versions of document */
  'release.version-list.tooltip': 'Pogledajte sve verzije dokumenta',

  /** Button text for contacting support in the releases misconfiguration dialog */
  'releases.upsell.misconfiguration.contact-support': 'Kontaktirajte podršku',
  /** Header for the releases misconfiguration dialog */
  'releases.upsell.misconfiguration.header': 'Problem s konfiguracijom izdanja sadržaja',
  /** Message shown in the releases misconfiguration dialog */
  'releases.upsell.misconfiguration.message':
    'Izdanja sadržaja su omogućena za vaš projekt, ali čini se da postoji problem s konfiguracijom vaših ograničenja izdanja. Molimo kontaktirajte podršku kako bi vaša izdanja sadržaja bila pravilno konfigurirana.',

  /** Confirm button text for the schedule publish dialog */
  'schedule-publish-dialog.confirm': 'Zakaži',
  /** Description for the schedule publish dialog */
  'schedule-publish-dialog.description': 'Odaberite kada bi ovaj dokument trebao biti objavljen.',
  /** Header for the schedule publish dialog */
  'schedule-publish-dialog.header': 'Zakaži objavljivanje nacrta',

  /** Title for a scheduled draft release */
  'scheduled-drafts.release.title': 'Zakazano objavljivanje',

  /** Label for the dataset of the workspace whose schema failed to compile */
  'schema-errors.location.dataset': 'Dataset',
  /** Label for the project ID of the workspace whose schema failed to compile */
  'schema-errors.location.project-id': 'ID projekta',
  /** Label for the source within the workspace whose schema failed to compile
   * @deprecated no longer in use
   */
  'schema-errors.location.source': 'Izvor',
  /** Title for the section naming the workspace whose schema failed to compile */
  'schema-errors.location.title': 'Lokacija pogreške',
  /** Label for the workspace whose schema failed to compile */
  'schema-errors.location.workspace': 'Radni prostor',
  /** Title for the schema errors screen */
  'schema-errors.title': 'Pogreške sheme',

  /** Accessibility label to open search action when the search would go fullscreen (eg on narrower screens) */
  'search.action-open-aria-label': 'Otvori pretragu',
  /** Action label for adding a search filter */
  'search.action.add-filter': 'Dodaj filter',
  /** Action label for clearing search filters */
  'search.action.clear-filters': 'Očisti filtere',
  /** Label for action to clear recent searches */
  'search.action.clear-recent-searches': 'Očisti nedavne pretrage',
  /** Accessibility label for action to clear all currently applied document type filters */
  'search.action.clear-type-filters-aria-label': 'Očisti odabrane filtere',
  /** Label for action to clear all currently applied document type filters */
  'search.action.clear-type-filters-label': 'Očisti',
  /** Accessibility label for when the search is full screen (on narrow screens) and you want to close the search */
  'search.action.close-search-aria-label': 'Zatvori pretragu',
  /** Accessibility label for filtering by document type */
  'search.action.filter-by-document-type-aria-label': 'Filtriraj po tipu dokumenta',
  /** Accessibility action label for removing an already applied search filter */
  'search.action.remove-filter-aria-label': 'Ukloni filter',
  /**
   * Text displayed when either no document type(s) have been selected, or we need a fallback,
   * eg "Search for all types".
   */
  'search.action.search-all-types': 'Pretraži sve dokumente',
  /**
   * Text displayed when we are able to determine one or more document types that will be used for
   * searching, and can fit within the space assigned by the design.
   */
  'search.action.search-specific-types': 'Pretraži za {{types, list}}',
  /**
   * Text displayed when we are able to determine one or more document types that will be used for
   * searching, but cannot list them all within the space assigned by the design, so we need an
   * additional "and X more" suffix. Allows using pluralization suffixes, eg `_one`, `_other` etc.
   */
  'search.action.search-specific-types-truncated': undefined, // 'Search for {{types, list}} +{{count}} more'
  /** Dialog title for action to select an asset of unknown type */
  'search.action.select-asset': 'Odaberi datoteku',
  /** Dialog title for action to select a file asset */
  'search.action.select-asset_file': 'Odaberi datoteku',
  /** Dialog title for action to select an image asset */
  'search.action.select-asset_image': 'Odaberi sliku',
  /** Accessibility label for when the search is full screen (on narrow screens) and you want to hide filters */
  'search.action.toggle-filters-aria-label_hide': 'Sakrij filtere',
  /** Accessibility label for when the search is full screen (on narrow screens) and you want to show filters */
  'search.action.toggle-filters-aria-label_show': 'Prikaži filtre',
  /** Label for when the search is full screen (on narrow screens) and you want to hide filters */
  'search.action.toggle-filters-label_hide': 'Sakrij filtre',
  /** Label for when the search is full screen (on narrow screens) and you want to show filters */
  'search.action.toggle-filters-label_show': 'Prikaži filtre',
  /** Tooltip text for the global search button */
  'search.button.tooltip': 'Pretraži',
  /**
   * A list of provided types (use `list` formatter preferably).
   */
  'search.document-type-list': '{{types, list}}',
  /**
   * In the context of a list of document types - no filtering selection has been done,
   * thus the default is "all types".
   */
  'search.document-type-list-all-types': 'Svi tipovi',
  /**
   * A list of provided types that has been truncated - more types are included but not displayed,
   * thus we need to indicate that there are more. Allows using pluralization suffixes,
   * eg `_one`, `_other` etc.
   */
  'search.document-type-list-truncated': undefined, // '{{types, list}} +{{count}} more'
  /** Accessibility label for list displaying the available document types */
  'search.document-types-aria-label': 'Tipovi dokumenata',
  /** Label for when no document types matching the filter are found */
  'search.document-types-no-matches-found': 'Nema podudaranja za {{filter}}',
  /** Description for error when a filter cannot be displayed, describes that you should check the schema */
  'search.error.display-filter-description':
    'To može ukazivati na nevažeće opcije definirane u vašoj shemi.',
  /** Title for error when a filter cannot be displayed (mainly a developer-oriented error) */
  'search.error.display-filter-title': 'Došlo je do pogreške prilikom prikazivanja ovog filtra.',
  /** Description for error when no valid asset source is found, describes that you should check the the current studio config */
  'search.error.no-valid-asset-source-check-config-description':
    'Molimo provjerite da li je omogućeno u konfiguracijskoj datoteci vašeg Studija.',
  /** Description for error when no valid asset source is found, describes that only the default asset is supported */
  'search.error.no-valid-asset-source-only-default-description':
    'Trenutno je podržan samo zadani izvor datoteka.',
  /** Title for error when no valid asset sources found */
  'search.error.no-valid-asset-source-title': 'Nisu pronađeni važeći izvori datoteka.',
  /** Helpful description for when search returned an error that we are not able to describe in detail */
  'search.error.unspecified-error-help-description':
    'Molimo pokušajte ponovno ili provjerite svoju vezu',
  /** Title label for when search returned an error that we are not able to describe in detail */
  'search.error.unspecified-error-title': 'Nešto je pošlo po zlu tijekom pretraživanja',
  /**
   * Label for "All fields", a label that appears above the list of available fields when filtering.
   * If one or more document type has been chosen as filter, this label is replaced with a group of
   * fields per selected document type
   */
  'search.filter-all-fields-header': 'Sva polja',
  /** Label for the action of changing from one file to a different file in asset search filter */
  'search.filter-asset-change_file': 'Promijeni datoteku',
  /** Label for the action of changing from one image to a different image in asset search filter */
  'search.filter-asset-change_image': 'Promijeni sliku',
  /** Label for the action of clearing the currently selected asset in an image/file filter */
  'search.filter-asset-clear': 'Očisti',
  /** Label for the action of selecting a file in asset search filter */
  'search.filter-asset-select_file': 'Odaberi datoteku',
  /** Label for the action of selecting an image in asset search filter */
  'search.filter-asset-select_image': 'Odaberi sliku',
  /** Label for boolean filter - false */
  'search.filter-boolean-false': 'Netočno',
  /** Label for boolean filter - true */
  'search.filter-boolean-true': 'Točno',
  /** Accessibility label for list that lets you filter fields by title, when adding a new filter in search */
  'search.filter-by-title-aria-label': 'Filtriraj po naslovu',
  /** Accessibility label for date filter input */
  'search.filter-date-aria-label': 'Datum',
  /** Accessibility label for selecting end date on the date range search filter */
  'search.filter-date-range-end-date-aria-label': 'Krajnji datum',
  /** Accessibility label for selecting start date on the date range search filter */
  'search.filter-date-range-start-date-aria-label': 'Početni datum',
  /**
   * Label for "Days"/"Months"/"Years" when selecting it as unit in "X days ago" search filter.
   * Capitalized, as it would be listed in a dropdown.
   */
  'search.filter-date-unit_days': 'Dani',
  'search.filter-date-unit_months': 'Mjeseci',
  'search.filter-date-unit_years': 'Godine',
  /** Accessibility label for selecting the unit (day/month/year) when adding "X days ago" search filter */
  'search.filter-date-unit-aria-label': 'Odaberite jedinicu',
  /** Accessibility label for the input value (days/months/years) when adding "X days ago" search filter */
  'search.filter-date-value-aria-label': 'Vrijednost jedinice',
  /** Label for "field description" shown in tooltip when navigating list of possible fields to filter */
  'search.filter-field-tooltip-description': 'Opis polja',
  /** Label for "field name" shown in tooltip when navigating list of possible fields to filter */
  'search.filter-field-tooltip-name': 'Naziv polja',
  /** Label for "Used in document types", a list of the document types a field appears in. Shown in tooltip when navigating list of possible fields to filter */
  'search.filter-field-tooltip-used-in-document-types': 'Korišteno u vrstama dokumenata',
  /** Label for when no fields/filters are found for the given term */
  'search.filter-no-matches-found': 'Nema podudaranja za {{filter}}',
  /** Placeholder value for maximum numeric value filter */
  'search.filter-number-max-value-placeholder': 'Maksimalna vrijednost',
  /** Placeholder value for minimum numeric value filter */
  'search.filter-number-min-value-placeholder': 'Minimalna vrijednost',
  /** Placeholder value for the number filter */
  'search.filter-number-value-placeholder': 'Vrijednost',
  /** Placeholder for the "Filter" input, when narrowing possible fields/filters */
  'search.filter-placeholder': 'Filtriraj',
  /** Label for the action of clearing the currently selected document in a reference filter */
  'search.filter-reference-clear': 'Očisti',
  /**
   * Label for "shared fields", a label that appears above a list of fields that all filtered types
   * have in common, when adding a new filter. For instance, if "book" and "employee" both have a
   * "title" field, this field would be listed under "shared fields".
   * */
  'search.filter-shared-fields-header': 'Zajednička polja',
  /** Placeholder value for the string filter */
  'search.filter-string-value-placeholder': 'Vrijednost',
  /** Label/placeholder prompting user to select one of the predefined, allowed values for a string field */
  'search.filter-string-value-select-predefined-value': 'Odaberite…',
  /** Accessibility label for the "Filters" list, that is shown when using "Add filter" in search (plural) */
  'search.filters-aria-label_few': undefined, // 'Filters'
  /** Accessibility label for the "Filters" list, that is shown when using "Add filter" in search (singular) */
  'search.filters-aria-label_one': 'Filter',
  /** Accessibility label for the "Filters" list, that is shown when using "Add filter" in search (plural) */
  'search.filters-aria-label_other': 'Filteri',
  /** Label for instructions on how to use the search - displayed when no recent searches are available */
  'search.instructions': 'Koristite <ControlsIcon/> za preciziranje pretrage',
  /** Helpful description for when no search results are found */
  'search.no-results-help-description':
    'Pokušajte s drugom ključnom riječi ili prilagodite svoje filtere',
  /** Title label for when no search results are found */
  'search.no-results-title': 'Nema rezultata',
  'search.operator.array-count-equal.description_few': undefined, // '<Field/> <Operator>has</Operator> <Value>{{count}} items</Value>'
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
    '<Field/> <Operator>ima</Operator> <Value>{{count}} stavku</Value>',
  'search.operator.array-count-equal.description_other':
    '<Field/> <Operator>ima</Operator> <Value>{{count}} stavki</Value>',
  'search.operator.array-count-equal.name': 'količina je',
  'search.operator.array-count-gt.description_few': undefined, // '<Field/> <Operator>has ></Operator> <Value>{{count}} items</Value>'
  'search.operator.array-count-gt.description_one':
    '<Field/> <Operator>ima ></Operator> <Value>{{count}} stavku</Value>',
  'search.operator.array-count-gt.description_other':
    '<Field/> <Operator>ima ></Operator> <Value>{{count}} stavki</Value>',
  'search.operator.array-count-gt.name': 'količina veća od',
  'search.operator.array-count-gte.description_few': undefined, // '<Field/> <Operator>has ≥</Operator> <Value>{{count}} items</Value>'
  'search.operator.array-count-gte.description_one':
    '<Field/> <Operator>ima ≥</Operator> <Value>{{count}} stavku</Value>',
  'search.operator.array-count-gte.description_other':
    '<Field/> <Operator>ima ≥</Operator> <Value>{{count}} stavki</Value>',
  'search.operator.array-count-gte.name': 'količina veća ili jednaka',
  'search.operator.array-count-lt.description_few': undefined, // '<Field/> <Operator>has <</Operator> <Value>{{count}} items</Value>'
  'search.operator.array-count-lt.description_one':
    '<Field/> <Operator>ima <</Operator> <Value>{{count}} stavku</Value>',
  'search.operator.array-count-lt.description_other':
    '<Field/> <Operator>ima <</Operator> <Value>{{count}} stavki</Value>',
  'search.operator.array-count-lt.name': 'količina manja od',
  'search.operator.array-count-lte.description_few': undefined, // '<Field/> <Operator>has ≤</Operator> <Value>{{count}} items</Value>'
  'search.operator.array-count-lte.description_one':
    '<Field/> <Operator>ima ≤</Operator> <Value>{{count}} stavku</Value>',
  'search.operator.array-count-lte.description_other':
    '<Field/> <Operator>ima ≤</Operator> <Value>{{count}} stavki</Value>',
  'search.operator.array-count-lte.name': 'količina manja ili jednaka',
  'search.operator.array-count-not-equal.description_few': undefined, // '<Field/> <Operator>does not have</Operator> <Value>{{count}} items</Value>'
  'search.operator.array-count-not-equal.description_one':
    '<Field/> <Operator>nema</Operator> <Value>{{count}} stavku</Value>',
  'search.operator.array-count-not-equal.description_other':
    '<Field/> <Operator>nema</Operator> <Value>{{count}} stavki</Value>',
  'search.operator.array-count-not-equal.name': 'količina nije',
  /**
   * Array should have a count within the range of given filter values.
   * Gets passed `{{from}}` and `{{to}}` values.
   **/
  'search.operator.array-count-range.description':
    '<Field/> <Operator>ima između</Operator> <Value>{{from}} → {{to}} stavki</Value>',
  'search.operator.array-count-range.name': 'količina je između',
  'search.operator.array-list-includes.description':
    '<Field/> <Operator>uključuje</Operator> <Value>{{value}}</Value>',
  'search.operator.array-list-includes.name': 'uključuje',
  'search.operator.array-list-not-includes.description':
    '<Field/> <Operator>ne uključuje</Operator> <Value>{{value}}</Value>',
  'search.operator.array-list-not-includes.name': 'ne uključuje',
  'search.operator.array-reference-includes.description':
    '<Field/> <Operator>uključuje</Operator> <Value>{{value}}</Value>',
  'search.operator.array-reference-includes.name': 'uključuje',
  'search.operator.array-reference-not-includes.description':
    '<Field/> <Operator>ne uključuje</Operator> <Value>{{value}}</Value>',
  'search.operator.array-reference-not-includes.name': 'ne uključuje',
  'search.operator.asset-file-equal.description':
    '<Field/> <Operator>je</Operator> <Value>{{value}}</Value>',
  'search.operator.asset-file-equal.name': 'je',
  'search.operator.asset-file-not-equal.description':
    '<Field/> <Operator>nije</Operator> <Value>{{value}}</Value>',
  'search.operator.asset-file-not-equal.name': 'nije',
  'search.operator.asset-image-equal.description':
    '<Field/> <Operator>je</Operator> <Value>{{value}}</Value>',
  'search.operator.asset-image-equal.name': 'je',
  'search.operator.asset-image-not-equal.description':
    '<Field/> <Operator>nije</Operator> <Value>{{value}}</Value>',
  'search.operator.asset-image-not-equal.name': 'nije',
  /**
   * Boolean value should be the given filter value (true/false).
   * Context passed is `true` and `false`, allowing for more specific translations:
   * - `search.operator.boolean-equal.description_true`
   * - `search.operator.boolean-equal.description_false`
   */
  'search.operator.boolean-equal.description':
    '<Field/> <Operator>je</Operator> <Value>{{value}}</Value>',
  'search.operator.boolean-equal.name': 'je',
  'search.operator.date-after.description':
    '<Field/> <Operator>je nakon</Operator> <Value>{{value}}</Value>',
  'search.operator.date-after.name': 'nakon',
  'search.operator.date-before.description':
    '<Field/> <Operator>je prije</Operator> <Value>{{value}}</Value>',
  'search.operator.date-before.name': 'prije',
  'search.operator.date-equal.description':
    '<Field/> <Operator>je</Operator> <Value>{{value}}</Value>',
  'search.operator.date-equal.name': 'je',
  'search.operator.date-last.description':
    '<Field/> <Operator>je u zadnjem</Operator> <Value>{{value}}</Value>',
  'search.operator.date-last.name': 'zadnji',
  'search.operator.date-not-equal.description':
    '<Field/> <Operator>nije</Operator> <Value>{{value}}</Value>',
  'search.operator.date-not-equal.name': 'nije',
  'search.operator.date-range.description': '<Field/> <Operator>je između</Operator> <Value/>',
  'search.operator.date-range.name': 'je između',
  'search.operator.date-time-after.description':
    '<Field/> <Operator>je nakon</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-after.name': 'poslije',
  'search.operator.date-time-before.description':
    '<Field/> <Operator>je prije</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-before.name': 'prije',
  'search.operator.date-time-equal.description':
    '<Field/> <Operator>je</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-equal.name': 'je',
  'search.operator.date-time-last.description':
    '<Field/> <Operator>je u zadnjih</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-last.name': 'zadnji',
  'search.operator.date-time-not-equal.description':
    '<Field/> <Operator>nije</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-not-equal.name': 'nije',
  'search.operator.date-time-range.description': '<Field/> <Operator>je između</Operator> <Value/>',
  'search.operator.date-time-range.name': 'je između',
  'search.operator.defined.description':
    '<Field/> <Operator>je</Operator> <Value>nije prazno</Value>',
  'search.operator.defined.name': 'nije prazno',
  'search.operator.not-defined.description':
    '<Field/> <Operator>je</Operator> <Value>prazno</Value>',
  'search.operator.not-defined.name': 'prazno',
  'search.operator.number-equal.description':
    '<Field/> <Operator>je</Operator> <Value>{{value}}</Value>',
  'search.operator.number-equal.name': 'je',
  'search.operator.number-gt.description':
    '<Field/> <Operator>></Operator> <Value>{{value}}</Value>',
  'search.operator.number-gt.name': 'veće od',
  'search.operator.number-gte.description':
    '<Field/> <Operator>≥</Operator> <Value>{{value}}</Value>',
  'search.operator.number-gte.name': 'veće ili jednako',
  'search.operator.number-lt.description':
    '<Field/> <Operator><</Operator> <Value>{{value}}</Value>',
  'search.operator.number-lt.name': 'manje od',
  'search.operator.number-lte.description':
    '<Field/> <Operator>≤</Operator> <Value>{{value}}</Value>',
  'search.operator.number-lte.name': 'manje ili jednako',
  'search.operator.number-not-equal.description':
    '<Field/> <Operator>nije</Operator> <Value>{{value}}</Value>',
  'search.operator.number-not-equal.name': 'nije',
  'search.operator.number-range.description':
    '<Field/> <Operator>je između</Operator> <Value>{{from}} → {{to}}</Value>',
  'search.operator.number-range.name': 'je između',
  'search.operator.portable-text-contains.description':
    '<Field/> <Operator>sadrži</Operator> <Value>{{value}}</Value>',
  'search.operator.portable-text-contains.name': 'sadrži',
  'search.operator.portable-text-equal.description':
    '<Field/> <Operator>je</Operator> <Value>{{value}}</Value>',
  'search.operator.portable-text-equal.name': 'je',
  'search.operator.portable-text-not-contains.description':
    '<Field/> <Operator>ne sadrži</Operator> <Value>{{value}}</Value>',
  'search.operator.portable-text-not-contains.name': 'ne sadrži',
  'search.operator.portable-text-not-equal.description':
    '<Field/> <Operator>nije</Operator> <Value>{{value}}</Value>',
  'search.operator.portable-text-not-equal.name': 'nije',
  'search.operator.reference-asset-file.description':
    '<Field/> <Operator>→</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-asset-file.name': 'datoteka',
  'search.operator.reference-asset-image.description':
    '<Field/> <Operator>→</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-asset-image.name': 'slika',
  'search.operator.reference-document.description':
    '<Field/> <Operator>→</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-document.name': 'dokument',
  'search.operator.reference-equal.description':
    '<Field/> <Operator>je</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-equal.name': 'je',
  'search.operator.reference-not-equal.description':
    '<Field/> <Operator>nije</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-not-equal.name': 'nije',
  'search.operator.slug-contains.description':
    '<Field/> <Operator>sadrži</Operator> <Value>{{value}}</Value>',
  'search.operator.slug-contains.name': 'sadrži',
  'search.operator.slug-equal.description':
    '<Field/> <Operator>je</Operator> <Value>{{value}}</Value>',
  'search.operator.slug-equal.name': 'je',
  'search.operator.slug-not-contains.description':
    '<Field/> <Operator>ne sadrži</Operator> <Value>{{value}}</Value>',
  'search.operator.slug-not-contains.name': 'ne sadrži',
  'search.operator.slug-not-equal.description':
    '<Field/> <Operator>nije</Operator> <Value>{{value}}</Value>',
  'search.operator.slug-not-equal.name': 'nije',
  'search.operator.string-contains.description':
    '<Field/> <Operator>sadrži</Operator> <Value>{{value}}</Value>',
  'search.operator.string-contains.name': 'sadrži',
  'search.operator.string-equal.description':
    '<Field/> <Operator>je</Operator> <Value>{{value}}</Value>',
  'search.operator.string-equal.name': 'je',
  'search.operator.string-list-equal.description':
    '<Field/> <Operator>je</Operator> <Value>{{value}}</Value>',
  'search.operator.string-list-equal.name': 'je',
  'search.operator.string-list-not-equal.description':
    '<Field/> <Operator>nije</Operator> <Value>{{value}}</Value>',
  'search.operator.string-list-not-equal.name': 'nije',
  'search.operator.string-not-contains.description':
    '<Field/> <Operator>ne sadrži</Operator> <Value>{{value}}</Value>',
  'search.operator.string-not-contains.name': 'ne sadrži',
  'search.operator.string-not-equal.description':
    '<Field/> <Operator>nije</Operator> <Value>{{value}}</Value>',
  'search.operator.string-not-equal.name': 'nije',
  /** Label for the "Best match" search ordering type */
  'search.ordering.best-match-label': 'Najbolje podudaranje',
  /** Label for the "Created: Oldest first" search ordering type */
  'search.ordering.created-ascending-label': 'Stvoreno: Najstarije prvo',
  /** Label for the "Created: Newest first" search ordering type */
  'search.ordering.created-descending-label': 'Stvoreno: Najnovije prvo',
  /** Label for the "Updated: Oldest first" search ordering type */
  'search.ordering.updated-ascending-label': 'Ažurirano: Najstarije prvo',
  /** Label for the "Updated: Newest first" search ordering type */
  'search.ordering.updated-descending-label': 'Ažurirano: Najnovije prvo',
  /** Placeholder text for the global search input field */
  'search.placeholder': 'Pretraži',
  /** Accessibility label for the recent searches section, shown when no valid search terms has been given */
  'search.recent-searches-aria-label': 'Nedavne pretrage',
  /** Label/heading shown for the recent searches section */
  'search.recent-searches-label': 'Nedavne pretrage',
  /** Accessibility label for the search results section, shown when the user has typed valid terms */
  'search.search-results-aria-label': 'Rezultati pretraživanja',

  /** Accessibility label for the navbar status button */
  'status-button.aria-label': 'Status konfiguracije',

  'time-zone.action.search-for-timezone-placeholder': 'Pretražite grad ili vremensku zonu',
  'time-zone.action.select-local-time-zone': 'Odaberite lokalnu vremensku zonu',
  'time-zone.dialog-info.content-releases':
    'Odabrana vremenska zona će promijeniti kako su datumi prikazani u izdanjima sadržaja.',
  'time-zone.dialog-info.input':
    'Odabrana vremenska zona će promijeniti kako su datumi prikazani samo za ovaj unos u ovom dokumentu.',
  'time-zone.dialog-info.scheduled-publishing':
    'Odabrana vremenska zona će promijeniti kako su datumi prikazani u rasporedima.',
  'time-zone.local-time': 'lokalno vrijeme',
  'time-zone.time-zone': 'Vremenska zona',
  /**
   * Tooltip content for the time zone dialog
   * @deprecated no longer in use
   */
  'time-zone.time-zone-tooltip-content-releases':
    'Prikazivanje izdanja u {{alternativeName}} GMT{{offset}}',
  'time-zone.time-zone-tooltip-input':
    'Prikazivanje <em>{{title}}</em> u {{alternativeName}} GMT{{offset}}',
  /**
   * Tooltip content for the time zone dialog
   * @deprecated no longer in use
   */
  'time-zone.time-zone-tooltip-scheduled-publishing':
    'Prikazivanje rasporeda u {{alternativeName}} GMT{{offset}}',

  /** Title for the changes tooltip in the history inspector*/
  'timeline.changes.title': 'Promjene od',
  /** Description for error when the timeline for the given document can't be loaded */
  'timeline.error.load-document-changes-description':
    'Transakcije povijesti dokumenta nije moguće učitati.',
  /** Title for error when the timeline for the given document can't be loaded */
  'timeline.error.load-document-changes-title':
    'Došlo je do pogreške prilikom dohvaćanja promjena dokumenta.',
  /** Description for error when the timeline for the given document can't be loaded */
  'timeline.error.load-document-changes-version-description':
    'Omogućite API događaja kroz Studio konfiguraciju za pregled povijesti dokumenta.',
  /** Title for error when the timeline for the given version document can't be loaded */
  'timeline.error.load-document-changes-version-title':
    'Povijest verzija dokumenata dostupna je samo kroz API događaja.',
  /** Error description for when the document doesn't have history */
  'timeline.error.no-document-history-description':
    'Kada mijenjate sadržaj dokumenta, verzije dokumenta će se pojaviti u ovom izborniku.',
  /** Error title for when the document doesn't have history */
  'timeline.error.no-document-history-title': 'Nema povijesti dokumenta',
  /** Error prompt when revision cannot be loaded */
  'timeline.error.unable-to-load-revision': 'Nije moguće učitati reviziju',
  /** Label for when the timeline item is the latest in the history */
  'timeline.latest': 'Najnovije',
  /** Label for latest revision for timeline menu dropdown */
  'timeline.latest-revision': 'Najnovija revizija',
  /**
   * Label for latest revision for timeline menu dropdown
   * @deprecated as of `v3.47.0` `timeline.latest-revision` should be used instead. Note: _usage_ of this key is deprecated, but Studios on `< v3.47.0` still require this key to be _defined_
   * */
  'timeline.latest-version': 'Najnovija verzija',
  /** The aria-label for the list of revisions in the timeline */
  'timeline.list.aria-label': 'Revizije dokumenta',
  /** Label for loading history */
  'timeline.loading-history': 'Učitavanje povijesti…',
  'timeline.no-previous-events': 'Nema prethodnih događaja',
  /** Label shown in review changes timeline when a document has been created */
  'timeline.operation.created': 'Stvoreno',
  /** Label shown in review changes timeline when a document has been created, with a timestamp */
  'timeline.operation.created_timestamp': 'Stvoreno: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document was initially created */
  'timeline.operation.created-initial': 'Stvoreno',
  /** Label shown in review changes timeline when a document was initially created, with a timestamp */
  'timeline.operation.created-initial_timestamp': 'Stvoreno: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document has been deleted */
  'timeline.operation.deleted': 'Izbrisano',
  /** Label shown in review changes timeline when a document has been deleted, with a timestamp */
  'timeline.operation.deleted_timestamp': 'Izbrisano: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a draft document has been created*/
  'timeline.operation.draft-created': 'Nacrt stvoren',
  /** Label shown in review changes timeline when a draft document has been created, with a timestamp */
  'timeline.operation.draft-created_timestamp': 'Nacrt stvoren: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a draft has been discarded */
  'timeline.operation.draft-discarded': 'Odbačena skica',
  /** Label shown in review changes timeline when a draft has been discarded, with a timestamp */
  'timeline.operation.draft-discarded_timestamp': 'Odbačena skica: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a draft has been edited */
  'timeline.operation.edited-draft': 'Uređeno',
  /** Label shown in review changes timeline when a draft has been edited, with a timestamp */
  'timeline.operation.edited-draft_timestamp': 'Uređeno: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document has been edited live */
  'timeline.operation.edited-live': 'Uređeno uživo',
  /** Label shown in review changes timeline when a document has been edited live, with a timestamp */
  'timeline.operation.edited-live_timestamp': 'Uređeno uživo: {{timestamp, datetime}}',
  /** Label shown in review changes timeline event when transactions have been deleted by retention policy */
  'timeline.operation.history-cleared': 'Izbrisano zbog politike zadržavanja',
  /** Label shown in review changes timeline when a document was published */
  'timeline.operation.published': 'Objavljeno',
  /** Label shown in review changes timeline when a document was published, with a timestamp */
  'timeline.operation.published_timestamp': 'Objavljeno: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document was unpublished */
  'timeline.operation.unpublished': 'Poništena objava',
  /** Label shown in review changes timeline when a document was unpublished, with a timestamp */
  'timeline.operation.unpublished_timestamp': 'Poništena objava: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document version has been created */
  'timeline.operation.version-created': 'Verzija stvorena',
  /** Label shown in review changes timeline when a document version has been created, with a timestamp */
  'timeline.operation.version-created_timestamp': 'Verzija stvorena: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document version has been discarded */
  'timeline.operation.version-discarded': 'Verzija odbačena',
  /** Label shown in review changes timeline when a document version has been discarded, with a timestamp */
  'timeline.operation.version-discarded_timestamp': 'Verzija odbačena: {{timestamp, datetime}}',
  /**
   * Label for determining since which version the changes for timeline menu dropdown are showing.
   * Receives the time label as a parameter (`timestamp`).
   */
  'timeline.since': 'Od: {{timestamp, datetime}}',
  /** Label for missing change version for timeline menu dropdown are showing */
  'timeline.since-version-missing': 'Od: nepoznata verzija',

  /** Aria label for the action buttons in the PTE toolbar */
  'toolbar.portable-text.action-button-aria-label': '{{action}}',

  /** Accessibility label for the breadcrumb menu */
  'tree-editing-dialog.breadcrumbs.menu': 'Izbornik putokaza',
  /** Title placeholder for search input in array of objects */
  'tree-editing-dialog.search-placeholder': 'Pretraži',
  /** Menu aria label for the search menu */
  'tree-editing-dialog.search.menu-label': 'Izbornik pretraživanja',
  /** Title label for when no search results are found on the tree of objects */
  'tree-editing-dialog.search.no-results-title': 'Nema rezultata',
  /** Label to close the sidebar */
  'tree-editing-dialog.sidebar.action.close': 'Zatvori bočnu traku',
  /** Collapse label the menu item in the sidebar  */
  'tree-editing-dialog.sidebar.action.collapse': 'Skupi',
  /** Label to close the dialog */
  'tree-editing-dialog.sidebar.action.done': 'Gotovo',
  /** Exapnd label the menu item in the sidebar  */
  'tree-editing-dialog.sidebar.action.expand': 'Proširi',
  /** Label to open the sidebar */
  'tree-editing-dialog.sidebar.action.open': 'Otvori bočnu traku',

  /** Label for action to claim a project created through unauthenticated provisioning */
  'user-menu.action.claim-project': 'Preuzmi ovaj projekt',
  'user-menu.action.free-trial_few': undefined, // '{{count}} days left in trial'
  /** Label for button showing the free trial days left */
  'user-menu.action.free-trial_one': 'Preostao {{count}} dan probnog roka',
  'user-menu.action.free-trial_other': 'Preostalo {{count}} dana probnog roka',
  /** Label for the button showed after trial ended */
  'user-menu.action.free-trial-finished': 'Nadogradite iz besplatne verzije',
  /** Label for action to invite members to the current sanity project */
  'user-menu.action.invite-members': 'Pozovite članove',
  /** Accessibility label for action to invite members to the current sanity project */
  'user-menu.action.invite-members-aria-label': 'Pozovite članove',
  /** Label for action to manage the current sanity project */
  'user-menu.action.manage-project': 'Upravljajte projektom',
  /** Accessibility label for the action to manage the current project */
  'user-menu.action.manage-project-aria-label': 'Upravljajte projektom',
  /** Tooltip helper text when portable text annotation is disabled for empty block*/
  'user-menu.action.portable-text.annotation-disabled_empty-block':
    'Nije moguće primijeniti {{name}} na prazan blok',
  /** Tooltip helper text when portable text annotation is disabled for multiple blocks */
  'user-menu.action.portable-text.annotation-disabled_multiple-blocks':
    'Nije moguće primijeniti {{name}} na više blokova',
  /** Label for action to sign out of the current sanity project */
  'user-menu.action.sign-out': 'Odjavite se',
  /** Title for appearance section for the current studio (dark / light / system scheme) */
  'user-menu.appearance-title': 'Izgled',
  /** Label for close menu button for user menu */
  'user-menu.close-menu': 'Zatvorite izbornik',
  /** Description for using the "dark theme" in the appearance user menu */
  'user-menu.color-scheme.dark-description': 'Koristite tamni izgled',
  /** Title for using the "dark theme" in the appearance user menu */
  'user-menu.color-scheme.dark-title': 'Tamno',
  /** Description for using the "light theme" in the appearance user menu */
  'user-menu.color-scheme.light-description': 'Koristite svijetli izgled',
  /** Title for using the "light theme" in the appearance user menu */
  'user-menu.color-scheme.light-title': 'Svijetlo',
  /** Description for using "system apparence" in the appearance user menu */
  'user-menu.color-scheme.system-description': 'Koristite izgled sustava',
  /** Title for using system apparence in the appearance user menu */
  'user-menu.color-scheme.system-title': 'Sustav',
  /** Title for locale section for the current studio */
  'user-menu.locale-title': 'Jezik',
  /** Label for tooltip to show which provider the currently logged in user is using */
  'user-menu.login-provider': 'Prijavljeni s {{providerTitle}}',
  /** Label for open menu button for user menu */
  'user-menu.open-menu': 'Otvori izbornik',

  /** Placeholder of every search field that filters variant definitions: the Variants overview and the variant creation form's picker */
  'variants.definitions.search.placeholder': 'Pretraži definicije varijanti…',
  /** In a list of variant definitions, the heading above the ones the document has a version in, with how many */
  'variants.definitions.section.of-document': undefined, // 'Variants of this document ({{count}})'
  /** In a list of variant definitions, the heading above the ones the document has no version in yet */
  'variants.definitions.section.other': 'Ostale varijante',

  /** Label for other users' agent bundle versions */
  'version.agent-bundle.agent-changes': 'Promjene agenta',
  /** Label for the current user's agent bundle versions */
  'version.agent-bundle.proposed-changes': 'Predložene promjene',

  /**
   * Label for action to add a workspace (currently a developer-oriented action, as this will
   * lead to the documentation on workspace configuration)
   */
  'workspaces.action.add-workspace': 'Dodajte radni prostor',
  /**
   * Label for action to choose a different workspace, in the case where you are not logged in,
   * have selected a workspace, and are faced with the authentication options for the selected
   * workspace. In other words, label for the action shown when you have reconsidered which
   * workspace to authenticate in.
   */
  'workspaces.action.choose-another-workspace': 'Odaberite drugi radni prostor',
  /** Label for title to switch workspace before workspaces are listed */
  'workspaces.action.switch-workspace': 'Promijeni radni prostor',
  /** Label for heading that indicates that you can choose your workspace */
  'workspaces.choose-your-workspace-label': 'Odaberite svoj radni prostor',
  /** Label for the workspace menu */
  'workspaces.select-workspace-aria-label': 'Odaberite radni prostor',
  /** Button label for opening the workspace switcher */
  'workspaces.select-workspace-label': 'Odaberite radni prostor',
  /** Tooltip for the workspace menu */
  'workspaces.select-workspace-tooltip': 'Odaberite radni prostor',
  /** Title for Workplaces dropdown menu */
  'workspaces.title': 'Radni prostori',
})
