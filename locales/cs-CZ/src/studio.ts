import {removeUndefinedLocaleResources} from 'sanity'

export default removeUndefinedLocaleResources({
  /** "Configuration issue" header */
  'about-dialog.configuration-issue.header': 'Zjištěn problém s konfigurací',
  /** Message shown if sanity.cli.ts is missing deployment.appId */
  'about-dialog.configuration-issue.missing-appid':
    'Automatické aktualizace jsou povoleny, ale v <code>sanity.cli.ts</code> není nakonfigurováno <code>deployment.appId</code>. Toto Studio se aktualizuje proti kanálu <strong>latest</strong>.',
  /** "View documentation" link for auto-updating studios */
  'about-dialog.configuration-issue.missing-appid.view-documentation': 'Zobrazit dokumentaci',
  /** "Disabled" status for auto-updates in About-dialog */
  'about-dialog.version-info.auto-updates.disabled': 'Zakázáno',
  /** "Enabled" status for auto-updates in About-dialog */
  'about-dialog.version-info.auto-updates.enabled': 'Povoleno',
  /** @deprecated "Auto Updates" status header in About-dialog */
  'about-dialog.version-info.auto-updates.header': 'Automatické aktualizace',
  /** "How to enable" next to Disabled state for Auto updates in version info dialog */
  'about-dialog.version-info.auto-updates.how-to-enable': 'Povolit',
  /** "Manage version" link text */
  'about-dialog.version-info.auto-updates.manage-version': 'Spravovat verzi',
  /** Text displayed on the "Copy to clipboard"-button after clicked */
  'about-dialog.version-info.copy-to-clipboard-button.copied-text':
    'Zkopírováno do schránky. Veselé vkládání!',
  /** "Copy to Clipboard" button text for copying version details from About-dialog */
  'about-dialog.version-info.copy-to-clipboard-button.text': 'Kopírovat do schránky',
  /** "Current version" header in version info dialog  */
  'about-dialog.version-info.current-version.header': 'Současná verze',
  /** Deprecation warning in About-dialog: the running (or pinned) version is deprecated */
  'about-dialog.version-info.deprecated.current':
    'Verze v{{version}} je zastaralá a neměla by se již používat.',
  /** Deprecation warning in About-dialog: header */
  'about-dialog.version-info.deprecated.header': 'Zastaralá verze',
  /** Deprecation warning in About-dialog: what to do when the studio is auto-updating but pinned to the deprecated version */
  'about-dialog.version-info.deprecated.next-step.pinned':
    'Toto Studio je připnuto na zastaralou verzi. Vyberte jinou verzi v části Spravovat verzi.',
  /** Deprecation warning in About-dialog: what to do when the studio is not auto-updating */
  'about-dialog.version-info.deprecated.next-step.upgrade':
    'Aktualizujte balíček sanity na novější verzi a znovu nasaďte Studio.',
  /** Deprecation warning in About-dialog: link to the upgrade guide for studios that are not auto-updating */
  'about-dialog.version-info.deprecated.next-step.upgrade.learn-how': 'Zjistěte, jak aktualizovat',
  /** Deprecation warning in About-dialog: the reason given when the version was deprecated */
  'about-dialog.version-info.deprecated.reason': 'Důvod: {{reason}}',
  /** @deprecated "How to upgrade" link text */
  'about-dialog.version-info.how-to-upgrade': 'Aktualizovat nyní',
  /** "Latest version" header in version info dialog */
  'about-dialog.version-info.latest-version.header': 'Nejnovější verze',
  /** Info text when auto updates is enabled and a new version is available */
  'about-dialog.version-info.new-auto-update-version-available': 'Dostupná nová verze',
  /** "New version" header in version info dialog - Note that this is not necessary a *higher* version compared to current:
   *  It's a new version configured for auto updates which in some cases could even be a version below current  */
  'about-dialog.version-info.new-version.text': 'Nová verze',
  /** "Reload"-button when auto updates is enabled and a new version is available */
  'about-dialog.version-info.reload': 'Znovu načíst',
  /** "Reload to update"-tooltip when auto updates is enabled and a new version is available */
  'about-dialog.version-info.reload-to-update': 'Znovu načíst Studio pro aktualizaci',
  /** "Deprecated" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.deprecated': 'Zastaralé',
  /** "Development" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.development': 'Vývoj',
  /** "New version available" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.new-version-available': 'Dostupná nová verze',
  /** "Prerelease" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.prerelease': 'Předběžné vydání',
  /** "Up to date" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.up-to-date': 'Aktuální',
  /** @deprecated "Up to date" status in About-dialog */
  'about-dialog.version-info.up-to-date': 'Aktuální',
  /** "Upgrade"-button text */
  'about-dialog.version-info.update-button.text': 'Aktualizovat',
  /** "Upgrade"-button tooltip text */
  'about-dialog.version-info.update-button.tooltip': 'Zjistěte, jak aktualizovat Sanity Studio',
  /** "User agent" header in About-dialog */
  'about-dialog.version-info.user-agent.header': 'Uživatelský agent',
  /** "View on GitHub" link from version info dialog */
  'about-dialog.version-info.view-on-github': 'Zobrazit na GitHubu',

  /** The text used in the tooltip shown in the dialog close button */
  'announcement.dialog.close': 'Zavřít',
  /** Aria label to be used in the dialog close button */
  'announcement.dialog.close-label': 'Zavřít dialog',
  /**Text to be used in the tooltip in the button in the studio announcement card */
  'announcement.floating-button.dismiss': 'Zavřít',
  /**Aria label to be used in the floating button in the studio announcement card, to dismiss the card */
  'announcement.floating-button.dismiss-label': 'Zavřít oznámení',
  /**Aria label to be used in the floating button in the studio announcement card */
  'announcement.floating-button.open-label': 'Otevřít oznámení',

  /** Menu item for deleting the asset */
  'asset-source.asset-list.menu.delete': 'Smazat',
  /** Menu item for showing where a particular asset is used */
  'asset-source.asset-list.menu.show-usage': 'Zobrazit použití',
  /** Header in usage dialog for file assets */
  'asset-source.asset-usage-dialog.header_file': 'Dokumenty používající soubor',
  /** Header in usage dialog for image assets */
  'asset-source.asset-usage-dialog.header_image': 'Dokumenty používající obrázek',
  /** Text shown in usage dialog when loading documents using the selected asset */
  'asset-source.asset-usage-dialog.loading': 'Načítání…',
  /** Browse button text */
  'asset-source.browse-button.text': 'Vybrat',
  /** Text for cancel action in delete-asset dialog */
  'asset-source.delete-dialog.action.cancel': 'Zrušit',
  /** Text for "confirm delete" action in delete-asset dialog */
  'asset-source.delete-dialog.action.delete': 'Smazat',
  /** Dialog header for delete-asset dialog when deleting a file */
  'asset-source.delete-dialog.header_file': 'Smazat soubor',
  /** Dialog header for delete-asset dialog when deleting an image */
  'asset-source.delete-dialog.header_image': 'Smazat obrázek',
  /** Text shown in delete dialog when loading documents using the selected asset */
  'asset-source.delete-dialog.loading': 'Načítání…',
  /** Message confirming to delete *named* file */
  'asset-source.delete-dialog.usage-list.confirm-delete-file_named':
    'Chystáte se smazat soubor <strong>{{filename}}}</strong> a jeho metadata. Jste si jisti?',
  /** Message confirming to delete *unnamed* file */
  'asset-source.delete-dialog.usage-list.confirm-delete-file_unnamed':
    'Chystáte se smazat soubor a jeho metadata. Jste si jisti?',
  /** Message confirming to delete *named* image */
  'asset-source.delete-dialog.usage-list.confirm-delete-image_named':
    'Chystáte se smazat obrázek <strong>{{filename}}</strong> a jeho metadata. Jste si jisti?',
  /** Message confirming to delete *unnamed* image */
  'asset-source.delete-dialog.usage-list.confirm-delete-image_unnamed':
    'Chystáte se smazat obrázek a jeho metadata. Jste si jisti?',
  /** Alt text showing on image preview in delete asset dialog  */
  'asset-source.delete-dialog.usage-list.image-preview-alt': 'Náhled obrázku',
  /** Warning message showing when *named* file can't be deleted because it is in use */
  'asset-source.delete-dialog.usage-list.warning-file-is-in-use_named':
    '{{filename}} nelze smazat, protože se používá. Aby bylo možné tento soubor smazat, musíte nejprve odstranit všechna jeho použití.',
  /** Warning message showing when *unnamed* file can't be deleted because it is in use */
  'asset-source.delete-dialog.usage-list.warning-file-is-in-use_unnamed':
    'Tento soubor nelze smazat, protože se používá. Aby bylo možné ho smazat, musíte nejprve odstranit všechna jeho použití.',
  /** Warning message showing when *named* image can't be deleted because it is in use */
  'asset-source.delete-dialog.usage-list.warning-image-is-in-use_named':
    '{{filename}} nelze smazat, protože se používá. Aby bylo možné tento obrázek smazat, musíte nejprve odstranit všechna jeho použití.',
  /** Warning message showing when *unnamed* image can't be deleted because it is in use */
  'asset-source.delete-dialog.usage-list.warning-image-is-in-use_unnamed':
    'Tento obrázek nelze smazat, protože se používá. Aby bylo možné ho smazat, musíte nejprve odstranit všechna jeho použití.',
  /** Text shown when the list of assets only include a specific set of types */
  'asset-source.dialog.accept-message':
    'Zobrazují se pouze assety přijatých typů: <strong>{{acceptTypes}}</strong>',
  /** Select asset dialog cancel-button */
  'asset-source.dialog.button.cancel': 'Zrušit',
  /** Select asset dialog select-button */
  'asset-source.dialog.button.select': 'Vybrat',
  /** Fallback title of the select asset dialog for files, when the input provides none */
  'asset-source.dialog.default-title_file': 'Vybrat soubor',
  /** Fallback title of the select asset dialog for images, when the input provides none */
  'asset-source.dialog.default-title_image': 'Vybrat obrázek',
  /** Fallback title of the select asset dialog for videos, when the input provides none */
  'asset-source.dialog.default-title_video': 'Vybrat video',
  /** Keys shared between both image asset source and file asset source */
  /** Insert asset error */
  'asset-source.dialog.insert-asset-error':
    'Chyba při vkládání assetu. Více informací naleznete v konzoli.',
  /** Toast title shown when the list of assets failed to load */
  'asset-source.dialog.load-error': 'Načtení assetů se nezdařilo',
  /** Select asset dialog load more items */
  'asset-source.dialog.load-more': 'Načíst více',
  /** Text shown when selecting a file but there's no files to select from
   * @deprecated no longer in use
   */
  'asset-source.dialog.no-assets_file': 'Žádné soubory',
  /** Text shown when selecting an image but there's no images to select from
   * @deprecated no longer in use
   */
  'asset-source.dialog.no-assets_image': 'Žádné obrázky',
  'asset-source.file.asset-list.action.delete.disabled-cannot-delete-current-file':
    'Nelze smazat aktuálně vybraný soubor',
  'asset-source.file.asset-list.action.delete.text': 'Smazat',
  'asset-source.file.asset-list.action.delete.title': 'Smazat soubor',
  'asset-source.file.asset-list.action.select-file.title': 'Vybrat soubor {{filename}}',
  'asset-source.file.asset-list.action.show-usage.title': 'Zobrazit použití',
  'asset-source.file.asset-list.delete-failed': 'Soubor se nepodařilo smazat',
  'asset-source.file.asset-list.delete-successful': 'Soubor byl smazán',
  'asset-source.file.asset-list.header.date-added': 'Datum přidání',
  /** File asset source */
  'asset-source.file.asset-list.header.filename': 'Název souboru',
  'asset-source.file.asset-list.header.size': 'Velikost',
  'asset-source.file.asset-list.header.type': 'Typ',
  /** Text displayed on button or menu invoking the file asset source */
  'asset-source.file.title': 'Nahrané soubory',
  'asset-source.image.asset-list.delete-failed': 'Obrázek se nepodařilo smazat',
  /** Image asset source */
  'asset-source.image.asset-list.delete-successful': 'Obrázek byl smazán',
  /** Text displayed on button or menu invoking the image asset source */
  'asset-source.image.title': 'Nahrané obrázky',
  'asset-source.usage-list.documents-using-file_named_few': undefined, // '{{count}} documents are using file <code>{{filename}}</code>'
  'asset-source.usage-list.documents-using-file_named_many': undefined, // '{{count}} documents are using file <code>{{filename}}</code>'
  /** Built in asset source usage texts */
  'asset-source.usage-list.documents-using-file_named_one':
    'Jeden dokument používá soubor <code>{{filename}}</code>',
  'asset-source.usage-list.documents-using-file_named_other':
    '{{count}} dokumentů používá soubor <code>{{filename}}</code>',
  /** Text shown in usage dialog for a file asset when there are zero, one or more documents using the *named* file **/
  'asset-source.usage-list.documents-using-file_named_zero':
    'Žádný dokument nepoužívá soubor <code>{{filename}}</code>',
  'asset-source.usage-list.documents-using-file_unnamed_few': undefined, // '{{count}} documents are using this file'
  'asset-source.usage-list.documents-using-file_unnamed_many': undefined, // '{{count}} documents are using this file'
  'asset-source.usage-list.documents-using-file_unnamed_one': 'Jeden dokument používá tento soubor',
  'asset-source.usage-list.documents-using-file_unnamed_other':
    '{{count}} dokumentů používá tento soubor',
  /** Text shown in usage dialog for a file asset when there are zero, one or more documents using the *unnamed* file **/
  'asset-source.usage-list.documents-using-file_unnamed_zero':
    'Žádný dokument nepoužívá tento soubor',
  'asset-source.usage-list.documents-using-image_named_few': undefined, // '{{count}} documents are using image <code>{{filename}}</code>'
  'asset-source.usage-list.documents-using-image_named_many': undefined, // '{{count}} documents are using image <code>{{filename}}</code>'
  'asset-source.usage-list.documents-using-image_named_one':
    'Jeden dokument používá obrázek <code>{{filename}}</code>',
  'asset-source.usage-list.documents-using-image_named_other':
    '{{count}} dokumentů používá obrázek <code>{{filename}}</code>',
  /** Text shown in usage dialog for an image asset when there are zero, one or more documents using the *named* image **/
  'asset-source.usage-list.documents-using-image_named_zero':
    'Žádný dokument nepoužívá obrázek <code>{{filename}}</code>',
  'asset-source.usage-list.documents-using-image_unnamed_few': undefined, // '{{count}} documents are using this image'
  'asset-source.usage-list.documents-using-image_unnamed_many': undefined, // '{{count}} documents are using this image'
  'asset-source.usage-list.documents-using-image_unnamed_one':
    'Jeden dokument používá tento obrázek',
  'asset-source.usage-list.documents-using-image_unnamed_other':
    '{{count}} dokumentů používá tento obrázek',
  /** Text shown in usage dialog for an image asset when there are zero, one or more documents using the *unnamed* image **/
  'asset-source.usage-list.documents-using-image_unnamed_zero':
    'Žádné dokumenty nepoužívají tento obrázek',

  /** Common (all) Asset Source texts. Note that all translation keys starting with 'asset-source.' is for the built in asset source. */
  'asset-sources.common.uploader.upload-failed.description': 'Více informací naleznete v konzoli.',
  'asset-sources.common.uploader.upload-failed.title': 'Nahrávání selhalo',
  /** Warning shown when an uploaded file already exists in the selected asset source */
  'asset-sources.common.warning.file-already-exist.description':
    'Používá se existující soubor nalezený v tomto zdroji.',
  'asset-sources.common.warning.file-already-exist.title': 'Soubor „{{filename}}“ již existuje',
  /** Menu Items for Dataset Asset Source (will be replaced with workspace name by default) */
  'asset-sources.dataset.file.title': 'Soubory pracovního prostoru',
  'asset-sources.dataset.image.title': 'Obrázky pracovního prostoru',
  /** Accessible label for the button that closes a federated (workbench-brokered) asset source dialog */
  'asset-sources.federated.dialog.close-label': 'Zavřít dialog',
  /** Error message shown when a federated (workbench-brokered) asset source view fails to load */
  'asset-sources.federated.error.unavailable':
    'Tento zdroj médií se nepodařilo načíst. Zavřete dialog a zkuste to znovu.',
  /** Error messages for the Media Library Asset Source  */
  'asset-sources.media-library.error.library-could-not-be-resolved':
    'Něco se pokazilo při pokusu o vyřešení Media Library pro tento projekt.',
  /** Error message shown when no media library has been provisioned for the current organization */
  'asset-sources.media-library.error.no-media-library-provisioned':
    'Pro tuto organizaci nebyla připravena žádná mediální knihovna.',
  /** Menu Items for Media Library Asset Source */
  'asset-sources.media-library.file.title': 'Mediální knihovna',
  'asset-sources.media-library.image.title': 'Mediální knihovna',
  /** Done button text */
  'asset-sources.media-library.open-in-source-dialog.button.done': 'Hotovo',
  /** Select new asset button text with target title */
  'asset-sources.media-library.open-in-source-dialog.button.select-new-asset':
    'Vyberte nový asset pro “{{targetTitle}}”',
  'asset-sources.media-library.open-in-source-dialog.button.select-new-asset-fallback':
    'Vyberte nový asset',
  /** Title for the open in source dialog */
  'asset-sources.media-library.open-in-source-dialog.title': 'Upravit asset',
  /** Fallback title of the Media Library select dialog for files, when the input provides none */
  'asset-sources.media-library.select-dialog.title_file': 'Výběr souboru pro {{targetTitle}}',
  /** Fallback title of the Media Library select dialog for images, when the input provides none */
  'asset-sources.media-library.select-dialog.title_image': 'Výběr obrázku pro {{targetTitle}}',
  /** Fallback title of the Media Library select dialog for videos, when the input provides none */
  'asset-sources.media-library.select-dialog.title_video': 'Výběr videa pro {{targetTitle}}',
  /** Title for the upload dialog (component mode) */
  'asset-sources.media-library.upload-dialog.title': 'Nahrát do knihovny médií',

  /** Banner shown on a document when the selected release has been archived */
  'banners.archived-release-banner.text': 'Release „<strong>{{title}}</strong>“ byl archivován.',
  /** Label when a release has been deleted by a different user */
  'banners.deleted-bundle-banner.text': "Vydání '<strong>{{title}}</strong>' bylo smazáno.",

  /** Action message for navigating to next month */
  'calendar.action.go-to-next-month': 'Přejít na příští měsíc',
  /** Action message for navigating to next year */
  'calendar.action.go-to-next-year': 'Přejít na příští rok',
  /** Action message for navigating to previous month */
  'calendar.action.go-to-previous-month': 'Přejít na předchozí měsíc',
  /** Action message for navigating to previous year */
  'calendar.action.go-to-previous-year': 'Přejít na předchozí rok',
  'calendar.action.go-to-today': 'Dnes',
  'calendar.action.go-to-today-aria-label': 'Přejít na dnešek',
  'calendar.action.go-to-tomorrow': 'Zítra',
  'calendar.action.go-to-yesterday': 'Včera',
  /** Label for switch that controls whether or not to include time in given timestamp */
  'calendar.action.include-time-label': 'Zahrnout čas',
  /** Action message for selecting the time */
  'calendar.action.select-time': 'Vybrat čas',
  /** Action message for setting to the current time */
  'calendar.action.set-to-current-time': 'Nastavit na aktuální čas',
  /** Label for selecting an hour preset. Receives a `time` param as a string on hh:mm format and a `date` param as a Date instance denoting the preset date */
  'calendar.action.set-to-time-preset': '{{time}} dne {{date, datetime}}',
  /** Aria label for button to open date picker */
  'calendar.button.aria-label': 'Otevřít kalendář',
  /** Tooltip content for button to open datetime input */
  'calendar.button.tooltip-text': 'Vybrat datum',
  /** Error message displayed in calendar when entered date is not the correct format */
  'calendar.error.must-be-in-format': 'Musí být ve formátu <Emphasis>{{exampleDate}}</Emphasis>',
  /** Month name for April */
  'calendar.month-names.april': 'Duben',
  /** Month name for August */
  'calendar.month-names.august': 'Srpen',
  /** Month name for December */
  'calendar.month-names.december': 'Prosinec',
  /** Month name for February */
  'calendar.month-names.february': 'Únor',
  /** Month name for January */
  'calendar.month-names.january': 'Leden',
  /** Month name for July */
  'calendar.month-names.july': 'Červenec',
  /** Month name for June */
  'calendar.month-names.june': 'Červen',
  /** Month name for March */
  'calendar.month-names.march': 'Březen',
  /** Month name for May */
  'calendar.month-names.may': 'Květen',
  /** Month name for November */
  'calendar.month-names.november': 'Listopad',
  /** Month name for October */
  'calendar.month-names.october': 'Říjen',
  /** Month name for September */
  'calendar.month-names.september': 'Září',
  /** Short weekday name for Friday */
  'calendar.weekday-names.short.friday': 'Pá',
  /** Short weekday name for Monday */
  'calendar.weekday-names.short.monday': 'Po',
  /** Short weekday name for Saturdayday */
  'calendar.weekday-names.short.saturday': 'So',
  /** Short weekday name for Sunday */
  'calendar.weekday-names.short.sunday': 'Ne',
  /** Short weekday name for Thursday */
  'calendar.weekday-names.short.thursday': 'Čt',
  /** Short weekday name for Tuesday */
  'calendar.weekday-names.short.tuesday': 'Út',
  /** Short weekday name for Wednesday */
  'calendar.weekday-names.short.wednesday': 'St',

  /** Label for the close button label in Review Changes pane */
  'changes.action.close-label': 'Zavřít kontrolu změn',
  /** Cancel label for revert button prompt action */
  'changes.action.revert-all-cancel': 'Zrušit',
  /** Revert all confirm label for revert button action - used on prompt button + review changes pane */
  'changes.action.revert-all-confirm': 'Vrátit vše',
  /** Prompt for reverting all changes in document in Review Changes pane. Includes a count of changes. */
  'changes.action.revert-all-description': undefined, // 'Are you sure you want to revert all {{count}} changes?'
  /** Revert for confirming revert (plural) label for field change action */
  'changes.action.revert-changes-confirm-change_few': undefined, // 'Revert changes'
  /** Revert for confirming revert (plural) label for field change action */
  'changes.action.revert-changes-confirm-change_many': undefined, // 'Revert changes'
  /** Prompt for confirming revert change (singular) label for field change action */
  'changes.action.revert-changes-confirm-change_one': 'Vrátit změnu',
  /** Revert for confirming revert (plural) label for field change action */
  'changes.action.revert-changes-confirm-change_other': 'Vrátit změny',
  /** Prompt for reverting changes for a field change */
  'changes.action.revert-changes-description': 'Jste si jisti, že chcete vrátit změny?',
  /** Prompt for reverting changes for a field change */
  'changes.action.revert-changes-description_few': undefined, // 'Are you sure you want to revert the changes?'
  /** Prompt for reverting changes for a field change */
  'changes.action.revert-changes-description_many': undefined, // 'Are you sure you want to revert the changes?'
  /** Prompt for reverting changes for a group change, eg multiple changes */
  'changes.action.revert-changes-description_one': 'Jste si jisti, že chcete vrátit změnu?',
  /** Label for when the action of the change was to set something that was previously empty, eg a field was given a value, an array item was added, an asset was selected or similar */
  'changes.added-label': 'Přidáno',
  /** Array diff: An item was added in a given position (`{{position}}`) */
  'changes.array.item-added-in-position': 'Přidáno na pozici {{position}}',
  'changes.array.item-moved_down_few': undefined, // 'Moved {{count}} positions down'
  'changes.array.item-moved_down_many': undefined, // 'Moved {{count}} positions down'
  'changes.array.item-moved_down_one': 'Posunuto o {{count}} pozici dolů',
  'changes.array.item-moved_down_other': 'Posunuto o {{count}} pozic dolů',
  'changes.array.item-moved_up_few': undefined, // 'Moved {{count}} positions up'
  'changes.array.item-moved_up_many': undefined, // 'Moved {{count}} positions up'
  /**
   * Array diff: An item was moved within the array.
   * Receives `{{count}}` representing number of positions it moved.
   * Context is the direction of the move, either `up` or `down`.
   */
  'changes.array.item-moved_up_one': 'Posunuto o {{count}} pozici nahoru',
  'changes.array.item-moved_up_other': 'Posunuto o {{count}} pozic nahoru',
  /** Array diff: An item was removed from a given position (`{{position}}`) */
  'changes.array.item-removed-from-position': 'Odebráno z pozice {{position}}',
  /** Accessibility label for the "change bar" shown when there are edits on a field-level */
  'changes.change-bar.aria-label': 'Kontrola změn',
  /** Label for when the action of the change was _not_ an add/remove, eg a text field changed value, an image was changed from one asset to another or similar */
  'changes.changed-label': 'Změněno',
  /** Label and text for tooltip that indicates the authors of the changes */
  'changes.changes-by-author': 'Změny od',
  /** Additional text shown in development mode when a diff component crashes during rendering */
  'changes.error-boundary.developer-info': 'Pro více informací zkontrolujte konzoli pro vývojáře',
  /** Text shown when a diff component crashes during rendering, triggering the error boundary */
  'changes.error-boundary.title': 'Zobrazení změn tohoto pole způsobilo chybu',
  'changes.error-description': 'Nemůžeme načíst změny pro tento dokument.',
  /** Error title when changes could not be loaded */
  'changes.error-title': 'Něco se pokazilo',
  /** Error message shown when the value of a field is not the expected one */
  'changes.error.incorrect-type-message':
    'Chyba hodnoty: Hodnota je typu "<code>{{actualType}}</code>", očekáván typ "<code>{{expectedType}}</code>"',
  /** File diff: Fallback title for the meta info section when there is no original filename to use  */
  'changes.file.meta-info-fallback-title': 'Bez názvu',
  /** The base-variant mark's tooltip, before the chips naming the base variant and the compared version: "Differs from [Default] [Draft]" */
  'changes.from-base-variant.differs-from': 'Liší se od',
  /** The label displayed to indicate a document's value is different to its base variant. */
  'changes.from-base-variant.label': 'Změněno oproti základní variantě',
  /** In the comparison view, the field mark's tooltip chip naming the version the field is compared with: "Differs from [Reference]" */
  'changes.from-reference.reference': 'Reference',
  /** Image diff: Text shown in tooltip when hovering hotspot that has changed in diff view */
  'changes.image.crop-changed': 'Změněný ořez',
  /** Image diff: Text shown if the previous image asset was deleted (shouldn't theoretically happen) */
  'changes.image.deleted': 'Obrázek smazán',
  /** Image diff: Text shown if the image failed to be loaded when previewing it */
  'changes.image.error-loading-image': 'Chyba při načítání obrázku',
  /** Image diff: Text shown in tooltip when hovering hotspot that has changed in diff view */
  'changes.image.hotspot-changed': 'Změněný hotspot',
  /** Image diff: Fallback title for the meta info section when there is no original filename to use  */
  'changes.image.meta-info-fallback-title': 'Bez názvu',
  /** Image diff: Text shown if no asset has been set for the field (but has metadata changes) */
  'changes.image.no-asset-set': 'Obrázek nenastaven',
  /** Image diff: Text shown when the from/to state has/had no image */
  'changes.image.no-image-placeholder': '(žádný obrázek)',
  /** Label for the "from" value in the change inspector */
  'changes.inspector.from-label': 'Od',
  /** Label for the "meta" (field path, action etc) information in the change inspector */
  'changes.inspector.meta-label': 'Meta',
  /** Label for the "to" value in the change inspector */
  'changes.inspector.to-label': 'Do',
  /** Loading author of change in the differences tooltip in the review changes pane */
  'changes.loading-author': 'Načítání…',
  /** Loading changes in Review Changes Pane */
  'changes.loading-changes': 'Načítání změn…',
  /** Error message shown when the document revision could not be found */
  'changes.missing-since-document-error':
    'Revizi dokumentu s id <code>{{revisionId}}</code>, kterou chcete porovnat, se nepodařilo najít. <Break/> Pravděpodobně je to způsobeno zásadami uchovávání historie vašeho plánu. <Break/> Vyberte prosím jiný záznam <strong>Od</strong>.',
  /** No Changes description in the Review Changes pane */
  'changes.no-changes-description':
    'Upravte dokument nebo vyberte starší verzi v časové ose, aby se v tomto panelu zobrazil seznam změn.',
  /** No Changes title in the Review Changes pane */
  'changes.no-changes-title': 'Nejsou žádné změny',
  'changes.not-selectable': 'Tuto událost není možné vybrat',
  /** Portable Text diff: An annotation was added */
  'changes.portable-text.annotation_added': 'Přidána anotace',
  /** Portable Text diff: An annotation was changed */
  'changes.portable-text.annotation_changed': 'Změněná anotace',
  /** Portable Text diff: An annotation was removed */
  'changes.portable-text.annotation_removed': 'Odebraná anotace',
  /** Portable Text diff: An annotation was left unchanged */
  'changes.portable-text.annotation_unchanged': 'Neměnná anotace',
  /** Portable Text diff: A block changed from one style to another (eg `normal` to `h1` or similar) */
  'changes.portable-text.block-style-changed':
    'Změněn styl bloku z "{{fromStyle}}" na "{{toStyle}}"',
  /** Portable Text diff: Change formatting of text (setting/unsetting marks, eg bold/italic etc) */
  'changes.portable-text.changed-formatting': 'Změněné formátování',
  /** Portable Text diff: An empty inline object is part of a change */
  'changes.portable-text.empty-inline-object': 'Prázdný {{inlineObjectType}}',
  /** Portable Text diff: An empty object is the result of adding/removing an annotation */
  'changes.portable-text.empty-object-annotation': 'Prázdný {{annotationType}}',
  /** Portable Text diff: Added a block containing no text (eg empty block) */
  'changes.portable-text.empty-text_added': 'Přidán prázdný text',
  /** Portable Text diff: Changed a block that contained no text (eg empty block) */
  'changes.portable-text.empty-text_changed': 'Změněn prázdný text',
  /** Portable Text diff: Removed a block containing no text (eg empty block) */
  'changes.portable-text.empty-text_removed': 'Odebrán prázdný text',
  /** Portable Text diff: An inline object was added */
  'changes.portable-text.inline-object_added': 'Přidán inline objekt',
  /** Portable Text diff: An inline object was changed */
  'changes.portable-text.inline-object_changed': 'Změněn inline objekt',
  /** Portable Text diff: An inline object was removed */
  'changes.portable-text.inline-object_removed': 'Odebrán inline objekt',
  /** Portable Text diff: An inline object was left unchanged */
  'changes.portable-text.inline-object_unchanged': 'Nezměněný inline objekt',
  /** Portable Text diff: Added a chunk of text */
  'changes.portable-text.text_added': 'Přidán text',
  /** Portable Text diff: Removed a chunk of text */
  'changes.portable-text.text_removed': 'Odebrán text',
  /** Portable Text diff: Annotation has an unknown schema type */
  'changes.portable-text.unknown-annotation-schema-type': 'Neznámý typ schématu',
  /** Portable Text diff: Inline object has an unknown schema type */
  'changes.portable-text.unknown-inline-object-schema-type': 'Neznámý typ schématu',
  /** Label for when the action of the change was a removal, eg a field was cleared, an array item was removed, an asset was deselected or similar */
  'changes.removed-label': 'Odebráno',
  /** Same Revision Selected description in the Review Changes pane */
  'changes.same-revision-selected-description':
    'Vybrali jste stejnou revizi <strong>od</strong> i <strong>do</strong>. Vyberte prosím různé revize, abyste mohli porovnat změny mezi nimi.',
  /** Same Revision Selected title in the Review Changes pane */
  'changes.same-revision-selected-title': 'Vybrána stejná revize',
  /** Title for the Review Changes pane */
  'changes.title': 'Přehled změn',
  /** Shown above raw JSON diff for document fields that are not defined in the schema */
  'changes.unknown-schema-field.description':
    'Toto pole není definováno ve schématu. Hodnoty jsou zobrazeny jako JSON.',
  /**The title that will be shown in the badge inside the events when the item is a draft */
  'changes.versions.draft': 'Koncept',

  /** --- Common components --- */
  /** Tooltip text for context menu buttons */
  'common.context-menu-button.tooltip': 'Zobrazit více',
  /** Default text for dialog cancel button */
  'common.dialog.cancel-button.text': 'Zrušit',
  /** Default text for dialog confirm button */
  'common.dialog.confirm-button.text': 'Potvrdit',
  /** Default text in shared error text */
  'common.error': 'Chyba',
  /** Default text in shared loader text / spinner lockup */
  'common.loading': 'Načítání',
  /** The description of the reconnecting toast, explaining why documents can't be edited */
  'common.reconnecting.toast.description': 'Dokumenty jsou až do obnovení připojení jen pro čtení.',
  /** The title of the reconnecting toast */
  'common.reconnecting.toast.title': 'Pokus o připojení…',

  /** Tooltip when a variant has more than one condition that is not in the configured list. */
  'conditions.mismatch.multiple':
    'Tato varianta používá podmínky, které již nejsou nakonfigurovány. Upravte variantu, abyste to opravili.',
  /** Tooltip when a stored condition key is not in the configured list. */
  'conditions.mismatch.unknown-key':
    'Podmínka „{{key}}“ není v nakonfigurovaném seznamu. Upravte variantu, abyste to opravili.',
  /** Tooltip when a stored condition value is not in the configured list for that key. */
  'conditions.mismatch.unknown-value':
    'Hodnota „{{value}}“ není platná pro „{{key}}“. Upravte variantu, abyste to opravili.',

  /** --- Configuration issues --- */
  /** Default label text on configuration issues button */
  'configuration-issues.button.label': 'Problémy s konfigurací',
  /** Tooltip displayed on configuration issues button */
  'configuration-issues.button.tooltip': 'Nalezeny problémy s konfigurací',

  /** The name of Content Agent, the product. */
  'content-agent': 'Content Agent',

  /** --- Content Variants open beta feedback --- */
  /** The label and tooltip for the icons that open the Content Variants feedback dialog */
  'content-variants.feedback.action': 'Odeslat zpětnou vazbu společnosti Sanity',
  /** The question in the Content Variants feedback dialog that asks how easy the feature is to use */
  'content-variants.feedback.sentiment-label':
    'Jak snadné nebo obtížné je vytvářet a spravovat verze a varianty dokumentů?',
  /** The title of the Content Variants feedback dialog */
  'content-variants.feedback.title': 'Sdílejte se Sanity zpětnou vazbu k verzím a variantám',

  /** The fallback title for an ordering menu item if no localized titles are provided. */
  'default-menu-item.fallback-title': 'Seřadit podle {{title}}',

  /** Title for the default ordering/SortOrder if no orderings are provided and the caption field is found */
  'default-orderings.caption': 'Seřadit podle Popisku',
  /** Title for the default ordering/SortOrder if no orderings are provided and the description field is found */
  'default-orderings.description': 'Seřadit podle Popisu',
  /** Title for the default ordering/SortOrder if no orderings are provided and the header field is found */
  'default-orderings.header': 'Seřadit podle Záhlaví',
  /** Title for the default ordering/SortOrder if no orderings are provided and the heading field is found */
  'default-orderings.heading': 'Seřadit podle Nadpisu',
  /** Title for the default ordering/SortOrder if no orderings are provided and the label field is found */
  'default-orderings.label': 'Seřadit podle Štítku',
  /** Title for the default ordering/SortOrder if no orderings are provided and the name field is found */
  'default-orderings.name': 'Seřadit podle Jména',
  /** Title for the default ordering/SortOrder if no orderings are provided and the title field is found */
  'default-orderings.title': 'Seřadit podle Titulku',

  /** Toast shown when the command that registers a self-hosted studio is copied */
  'deploy-studio-command.copied': 'Příkaz byl zkopírován',
  /** Button that copies the command that registers a self-hosted studio */
  'deploy-studio-command.copy': 'Kopírovat příkaz',
  /** Toast shown when the command that registers a self-hosted studio fails to copy */
  'deploy-studio-command.copy-failed': 'Příkaz se nepodařilo zkopírovat',
  /** Description of the toast shown when the command that registers a self-hosted studio fails to copy */
  'deploy-studio-command.copy-failed.description': 'Vyberte příkaz a zkopírujte jej ručně.',

  /** Menu item that opens Studio diagnostics */
  'diagnostics.menu-item': 'Diagnostika',

  /** Label for action that closes divergence inspector */
  'divergence.action.close.label': 'Zavřít',
  /** Label for action that marks divergence as resolved */
  'divergence.action.markResolved.label': 'Ignorovat',
  /** Label for action that moves inspector to the next divergence in the document */
  'divergence.action.next.label': 'Další',
  /** Label for action that moves inspector to the previous divergence in the document */
  'divergence.action.previous.label': 'Předchozí',
  /** Label for action that replaces the node's value in the current version with its latest value in the upstream version */
  'divergence.action.takeFromUpstream.label': 'Kopírovat ze základny',
  /** Verb to describe the node's value changed */
  'divergence.effect.changed': 'změněno',
  /** Summary of the change that occurred */
  'divergence.effect.summary': '{{title}} {{effect}} ve verzi {{versionName}}',
  /** Description of the position of the current divergence being inspected, compared to the total count of divergences */
  'divergence.pagination': undefined, // '{{position}} of {{count}}'
  /** Label for divergences in multiple nodes */
  'divergence.unresolved-divergence_few': undefined, // '{{count}} unresolved changes in {{versionName}} version'
  /** Label for divergences in multiple nodes */
  'divergence.unresolved-divergence_many': undefined, // '{{count}} unresolved changes in {{versionName}} version'
  /** Label for divergence in a single node */
  'divergence.unresolved-divergence_one': 'Nevyřešená změna ve verzi {{versionName}}',
  /** Label for divergences in multiple nodes */
  'divergence.unresolved-divergence_other': '{{count}} nevyřešených změn ve verzi {{versionName}}',

  /** --- Document inventory --- */
  /** The label for the button that opens the document group inventory */
  'document-group-inventory.action.manage-versions': 'Správa verzí',
  /**
   * The label used in the feedback dialog asking how easy the document group inventory is to use
   * @deprecated no longer in use
   */
  'document-group-inventory.feedback.sentiment-label':
    'Jak snadné nebo obtížné je používání nového inventáře verzí?',
  /** The question in the version inventory's feedback dialog in a studio without Content Variants */
  'document-group-inventory.feedback.versions-sentiment-label':
    'Jak snadné nebo obtížné je vytvářet a spravovat verze dokumentů?',
  /** The title of the version inventory's feedback dialog in a studio without Content Variants */
  'document-group-inventory.feedback.versions-title': 'Sdílejte se Sanity zpětnou vazbu k verzím',
  /** The label for the input that filters the variants in the document group inventory */
  'document-group-inventory.filter-string.label': 'Filtrovat {{subject}}',
  /** The title of the document group inventory panel, in its header */
  'document-group-inventory.panel-title': 'Přehled dokumentů',
  /** The document inventory title (singular) */
  'document-group-inventory.title': undefined, // '{{count}} {{subject}}'
  /** The document inventory title (plural) */
  'document-group-inventory.title_few': undefined, // '{{count}} {{subject}}'
  /** The document inventory title (plural) */
  'document-group-inventory.title_many': undefined, // '{{count}} {{subject}}'
  /** The document inventory title (plural) */
  'document-group-inventory.title_one': '{{count}} {{subject}}',
  /** The document inventory title (plural) */
  'document-group-inventory.title_other': '{{count}} {{subject}}',
  /** The label text that indicates an item in the document group inventory is currently being viewed */
  'document-group-inventory.viewing-item-label': 'zobrazeno',

  /** --- Document group --- */
  /** The label given to a document group's base variant */
  'document-group.base-variant': 'Všichni uživatelé (výchozí)',
  /** The button in the inventory's action bar that clears the selection */
  'document-group.clear-selection': 'Zrušit výběr',
  /** The text of the actions that open the variant creation form and confirm the creation */
  'document-group.create-variant': 'Vytvořit verzi',
  /**
   * Describes the variant creation form's picker for the version the new variant starts from
   * @deprecated no longer in use
   */
  'document-group.create-variant.base-description': 'Z čeho vychází',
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
  'document-group.create-variant.base-option-nearest': 'Nejbližší verze',
  /** The text of the button that closes the variant creation form without creating anything */
  'document-group.create-variant.cancel-button.text': 'Zrušit',
  /**
   * The text of the button that creates the variant picked in the variant creation form
   * @deprecated no longer in use: the form's confirm button reads `document-group.create-variant`
   */
  'document-group.create-variant.confirm': 'Vytvořit variantu',
  /** The header of the variant creation form. `<DocumentTitle/>` is the title of the document the variant is created for */
  'document-group.create-variant.description': 'Nová varianta dokumentu <DocumentTitle/>',
  /** Placeholder of the filter input in the variant creation form's pickers */
  'document-group.create-variant.filter-placeholder': 'Hledat…',
  /** The tooltip of the info button after the "Start from" title in the variant creation form: what the new version copies */
  'document-group.create-variant.form.base-info':
    'Vyberte verzi ke zkopírování a poté změňte jen to, co se má lišit',
  /** The accessible name of the info button after the "Start from" title in the variant creation form */
  'document-group.create-variant.form.base-info-label': 'O možnosti Začít z',
  /** The title of the variant creation form's picker for the version the new variant starts from */
  'document-group.create-variant.form.base-label': 'Začít z',
  /** The second line of the Drafts row in the variant creation form's "Add to" picker when the picked variant already has a draft, so Drafts cannot be picked */
  'document-group.create-variant.form.drafts-taken': 'Koncept již existuje',
  /** The second line of the Published row in the variant creation form's "Add to" picker (a workspace with drafts off) when the picked variant is already published, so Published cannot be picked */
  'document-group.create-variant.form.published-taken': 'Již publikováno',
  /** The hint of the variant creation form's picker for the draft or release, shown while nothing is picked */
  'document-group.create-variant.form.target-hint': 'Vyberte, kam patří',
  /** The tooltip of the info button after the "Add to" title in the variant creation form: where the new version goes and when it is published */
  'document-group.create-variant.form.target-info':
    'Koncept nebo vydání, ke kterému se tato verze připojí',
  /** The accessible name of the info button after the "Add to" title in the variant creation form */
  'document-group.create-variant.form.target-info-label': 'O možnosti Přidat do',
  /** The tooltip of the info button after the "Add to" title in a studio with content releases off */
  'document-group.create-variant.form.target-info-no-releases':
    'Koncept, ke kterému se tato verze připojí',
  /** The tooltip of the info button after the "Add to" title in a studio with drafts off, where the new version is published */
  'document-group.create-variant.form.target-info-published':
    'Publikováno, nebo release, ke kterému se tato verze připojí',
  /** The tooltip of the info button after the "Add to" title in a studio with drafts and content releases off */
  'document-group.create-variant.form.target-info-published-no-releases':
    'Tato verze je publikována',
  /** The title of the variant creation form's picker for the draft or release to create the variant in */
  'document-group.create-variant.form.target-label': 'Přidat do',
  /** The hint of the variant creation form's picker for the variant definition, shown while nothing is picked */
  'document-group.create-variant.form.variant-hint': 'Vyberte, kdo to uvidí',
  /** The tooltip of the info button after the "Variant" title in the variant creation form: who sees the new version */
  'document-group.create-variant.form.variant-info': 'Publikum, pro které je tato verze určena',
  /** The accessible name of the info button after the "Variant" title in the variant creation form */
  'document-group.create-variant.form.variant-info-label': 'O variantě',
  /**
   * Describes the variant creation form's picker for the draft or release to create the variant in
   * @deprecated no longer in use
   */
  'document-group.create-variant.target-description': 'Kde se nachází',
  /**
   * The label of the variant creation form's picker for the draft or release to create the variant in
   * @deprecated no longer in use
   */
  'document-group.create-variant.target-label': 'Cíl',
  /**
   * Describes the variant creation form's picker for the variant definition to create
   * @deprecated no longer in use
   */
  'document-group.create-variant.variant-description': 'Kdo uvidí tuto variantu',
  /** The label of the variant creation form's picker for the variant definition to create */
  'document-group.create-variant.variant-label': 'Varianta',
  /** The text in the "Cancel" button in the confirm delete dialog that cancels the action */
  'document-group.delete.cancel-button.text': 'Zrušit',
  /** Used in `document-group.delete.cdr-summary.title` */
  'document-group.delete.cdr-summary.document-count_few': undefined, // '{{count}} documents'
  /** Used in `document-group.delete.cdr-summary.title` */
  'document-group.delete.cdr-summary.document-count_many': undefined, // '{{count}} documents'
  /** Used in `document-group.delete.cdr-summary.title` */
  'document-group.delete.cdr-summary.document-count_one': '1 dokument',
  /** Used in `document-group.delete.cdr-summary.title` */
  'document-group.delete.cdr-summary.document-count_other': '{{count}} dokumentů',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'document-group.delete.cdr-summary.subtitle_few': undefined, // 'Datasets: {{datasets}}'
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'document-group.delete.cdr-summary.subtitle_many': undefined, // 'Datasets: {{datasets}}'
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'document-group.delete.cdr-summary.subtitle_one': 'Dataset: {{datasets}}',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'document-group.delete.cdr-summary.subtitle_other': 'Datasety: {{datasets}}',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'document-group.delete.cdr-summary.subtitle_unavailable_few': undefined, // 'Unavailable datasets'
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'document-group.delete.cdr-summary.subtitle_unavailable_many': undefined, // 'Unavailable datasets'
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'document-group.delete.cdr-summary.subtitle_unavailable_one': 'Nedostupný dataset',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'document-group.delete.cdr-summary.subtitle_unavailable_other': 'Nedostupné datasety',
  /** The text that appears in the title `<summary>` that includes the list of CDRs (plural) */
  'document-group.delete.cdr-summary.title_few': undefined, // '{{documentCount}} in {{count}} datasets'
  /** The text that appears in the title `<summary>` that includes the list of CDRs (plural) */
  'document-group.delete.cdr-summary.title_many': undefined, // '{{documentCount}} in {{count}} datasets'
  /** The text that appears in the title `<summary>` that includes the list of CDRs (singular) */
  'document-group.delete.cdr-summary.title_one': '{{documentCount}} v jiném datasetu',
  /** The text that appears in the title `<summary>` that includes the list of CDRs (plural) */
  'document-group.delete.cdr-summary.title_other': '{{documentCount}} v {{count}} datasetech',
  /** Appears when hovering over the copy button to copy */
  'document-group.delete.cdr-table.copy-id-button.tooltip': 'Kopírovat ID do schránky',
  /** The header for the dataset column in the list of cross-dataset references found */
  'document-group.delete.cdr-table.dataset.label': 'Dataset',
  /** The header for the document ID column in the list of cross-dataset references found */
  'document-group.delete.cdr-table.document-id.label': 'ID dokumentu',
  /** The toast title when the copy button has been clicked but copying failed */
  'document-group.delete.cdr-table.id-copied-toast.title-failed':
    'Kopírování ID dokumentu se nezdařilo',
  /** The header for the project ID column in the list of cross-dataset references found */
  'document-group.delete.cdr-table.project-id.label': 'ID projektu',
  /** The label given to the delete action */
  'document-group.delete.confirm-button.text': 'Smazat',
  /** The message shown after deletion fails */
  'document-group.delete.error.message':
    'Při pokusu o smazání tohoto dokumentu došlo k chybě. To obvykle znamená, že existují jiné dokumenty, které na něj odkazují.',
  /** Shown if there are references to other documents but the user does not have the permission to see the relevant document IDs */
  'document-group.delete.other-reference-count.title_few': undefined, // '{{count}} other references not shown'
  /** Shown if there are references to other documents but the user does not have the permission to see the relevant document IDs */
  'document-group.delete.other-reference-count.title_many': undefined, // '{{count}} other references not shown'
  /** Shown if there are references to other documents but the user does not have the permission to see the relevant document IDs */
  'document-group.delete.other-reference-count.title_one': '1 další odkaz není zobrazen',
  /** Shown if there are references to other documents but the user does not have the permission to see the relevant document IDs */
  'document-group.delete.other-reference-count.title_other':
    '{{count}} dalších odkazů není zobrazeno',
  /** Text in the tooltip of this component if hovering over the info icon */
  'document-group.delete.other-reference-count.tooltip':
    'Metadata těchto odkazů nelze zobrazit z důvodu chybějícího přístupového tokenu pro příslušné datasety.',
  /** Appears when unable to render a document preview in the referring document list */
  'document-group.delete.preview-item.preview-unavailable.subtitle': 'ID: {{documentId}}',
  /** Appears when unable to render a document preview in the referring document list */
  'document-group.delete.preview-item.preview-unavailable.title': 'Náhled není dostupný',
  /** Tells the user the count of how many other referring documents there are before listing them. (plural) */
  'document-group.delete.referring-document-count.text_few': undefined, // '{{count}} documents refer to “<DocumentTitle/>”'
  /** Tells the user the count of how many other referring documents there are before listing them. (plural) */
  'document-group.delete.referring-document-count.text_many': undefined, // '{{count}} documents refer to “<DocumentTitle/>”'
  /** Tells the user the count of how many other referring documents there are before listing them. (singular) */
  'document-group.delete.referring-document-count.text_one':
    '1 dokument odkazuje na „<DocumentTitle/>"',
  /** Tells the user the count of how many other referring documents there are before listing them. (plural) */
  'document-group.delete.referring-document-count.text_other':
    '{{count}} dokumentů odkazuje na „<DocumentTitle/>"',
  /** Describes the list of documents that refer to the one trying to be deleted (delete) */
  'document-group.delete.referring-documents-descriptor.text':
    'Možná nebude možné smazat „<DocumentTitle/>", protože na něj odkazují následující dokumenty:',
  /** Header of the delete dialog. `count` controls pluralization; `subject` is a translated noun (see `document-group.subject.*`) (plural) */
  'document-group.delete.title_few': undefined, // 'Delete {{count}} {{subject}}'
  /** Header of the delete dialog. `count` controls pluralization; `subject` is a translated noun (see `document-group.subject.*`) (plural) */
  'document-group.delete.title_many': undefined, // 'Delete {{count}} {{subject}}'
  /** Header of the delete dialog. `count` controls pluralization; `subject` is a translated noun (see `document-group.subject.*`) (singular) */
  'document-group.delete.title_one': 'Smazat {{count}} {{subject}}',
  /** Header of the delete dialog. `count` controls pluralization; `subject` is a translated noun (see `document-group.subject.*`) (plural) */
  'document-group.delete.title_other': 'Smazat {{count}} {{subject}}',
  /** The label for the action that clears every selected variant in the document group inventory */
  'document-group.deselect-all': 'Zrušit výběr všech',
  /** An audience row in the versions flyout, detail: when the audience was last edited, for one that was never published ("edited 2 hr ago") */
  'document-group.flyout.audience.detail.edited': 'upraveno {{date}}',
  /** An audience row in the versions flyout, detail: the unscheduled release the audience is waiting in, for one that was never published */
  'document-group.flyout.audience.detail.in-release': 'v {{releaseTitle}}',
  /** An audience row in the versions flyout, detail: how many other releases the audience is in (plural) */
  'document-group.flyout.audience.detail.more-releases_few': undefined, // '+{{count}} releases'
  /** An audience row in the versions flyout, detail: how many other releases the audience is in (plural) */
  'document-group.flyout.audience.detail.more-releases_many': undefined, // '+{{count}} releases'
  /** An audience row in the versions flyout, detail: how many other releases the audience is in (singular) */
  'document-group.flyout.audience.detail.more-releases_one': '+{{count}} release',
  /** An audience row in the versions flyout, detail: how many other releases the audience is in (plural) */
  'document-group.flyout.audience.detail.more-releases_other': '+{{count}} releasů',
  /** An audience row in the versions flyout, detail: the release the audience is waiting in has no publish time */
  'document-group.flyout.audience.detail.no-date-set': 'datum není nastaveno',
  /** An audience row in the versions flyout, detail: the audience also has a draft, which does not go out with the scheduled release */
  'document-group.flyout.audience.detail.unpublished-edits': 'nepublikované úpravy',
  /** An audience row in the versions flyout, lead: the audience was never published and goes live for the first time when a scheduled release publishes. `date` is the release's publish time */
  'document-group.flyout.audience.lead.first-publish-scheduled':
    'První publikace naplánována {{date}}',
  /** An audience row in the versions flyout, lead: nothing is live for this audience yet */
  'document-group.flyout.audience.lead.not-published-yet': 'Zatím nepublikováno',
  /** An audience row in the versions flyout, lead: published, nothing pending. `date` is a relative time ("3 wk ago") */
  'document-group.flyout.audience.lead.published': 'Publikováno {{date}}',
  /** An audience row in the versions flyout, lead: a draft that is not published yet */
  'document-group.flyout.audience.lead.unpublished-edits': 'Nepublikované úpravy',
  /** An audience row in the versions flyout, lead: what is published changes when a scheduled release publishes. `date` is the release's publish time */
  'document-group.flyout.audience.lead.update-scheduled': 'Aktualizace naplánována {{date}}',
  /** An audience row in the versions flyout, lead: a published audience has an update in a release with no publish time */
  'document-group.flyout.audience.lead.update-waiting': 'Aktualizace čeká v {{releaseTitle}}',
  /** An audience row in the versions flyout, lead: a scheduled release with this audience in it has gone out. `date` is a relative time ("2 hr ago") */
  'document-group.flyout.audience.lead.updated': 'Aktualizováno {{date}}',
  /** Tooltip and accessible name of the avatars on a row of the versions flyout: one person is editing that audience */
  'document-group.flyout.avatars.one': '{{displayName}} upravuje',
  /** Tooltip and accessible name of the avatars on a row of the versions flyout: more than one person is editing that audience. `count` is the number of other people (plural) */
  'document-group.flyout.avatars.other_few': undefined, // '{{displayName}} and {{count}} others are editing'
  /** Tooltip and accessible name of the avatars on a row of the versions flyout: more than one person is editing that audience. `count` is the number of other people (plural) */
  'document-group.flyout.avatars.other_many': undefined, // '{{displayName}} and {{count}} others are editing'
  /** Tooltip and accessible name of the avatars on a row of the versions flyout: more than one person is editing that audience. `count` is the number of other people (singular) */
  'document-group.flyout.avatars.other_one': '{{displayName}} a {{count}} další upravují',
  /** Tooltip and accessible name of the avatars on a row of the versions flyout: more than one person is editing that audience. `count` is the number of other people (plural) */
  'document-group.flyout.avatars.other_other': '{{displayName}} a {{count}} dalších upravují',
  /** The count at the end of the versions flyout's last row, when the flyout lists only its first audiences: how many it does not show */
  'document-group.flyout.footer.hidden-count': undefined, // '+{{count}}'
  /** The accessible name of that count (plural) */
  'document-group.flyout.footer.hidden-count.aria-label_few': undefined, // '{{count}} more'
  /** The accessible name of that count (plural) */
  'document-group.flyout.footer.hidden-count.aria-label_many': undefined, // '{{count}} more'
  /** The accessible name of that count (singular) */
  'document-group.flyout.footer.hidden-count.aria-label_one': '{{count}} další',
  /** The accessible name of that count (plural) */
  'document-group.flyout.footer.hidden-count.aria-label_other': '{{count}} dalších',
  /** The last row of the versions flyout on a document list row, when the inventory has more than the flyout shows: opens the document group inventory */
  'document-group.flyout.manage-all-versions': 'Spravovat všechny verze',
  /** Accessible name of the versions flyout on a document list row */
  'document-group.flyout.title': 'Verze',
  /** Accessible summary of a search result's or reference preview's status marks, while the document group inventory is enabled (several versions) */
  'document-group.marks.label_few': undefined, // '{{count}} versions'
  /** Accessible summary of a search result's or reference preview's status marks, while the document group inventory is enabled (several versions) */
  'document-group.marks.label_many': undefined, // '{{count}} versions'
  /** Accessible summary of a search result's or reference preview's status marks, while the document group inventory is enabled (one version) */
  'document-group.marks.label_one': '{{count}} verze',
  /** Accessible summary of a search result's or reference preview's status marks, while the document group inventory is enabled (several versions) */
  'document-group.marks.label_other': '{{count}} verzí',
  /** The action in the header of a scheduled release's set in the inventory: opens a dialog that unschedules the release */
  'document-group.release.unschedule.action': 'Zrušit naplánování',
  /** The confirm button of that dialog */
  'document-group.release.unschedule.confirm': 'Zrušit naplánování vydání',
  /** The text of that dialog: unscheduling acts on every document in the release */
  'document-group.release.unschedule.description':
    'Naplánování se zruší u všech dokumentů v tomto vydání, nejen u tohoto. Vydání můžete znovu naplánovat v sekci Vydání.',
  /** The toast when unscheduling a release from the inventory fails. `title` is the release's title */
  'document-group.release.unschedule.error': 'Nepodařilo se zrušit naplánování {{title}}',
  /** The title of the dialog that unschedules a release from the inventory. `title` is the release's title */
  'document-group.release.unschedule.title': 'Zrušit naplánování {{title}}?',
  /** The tooltip of that action */
  'document-group.release.unschedule.tooltip':
    'Zrušte naplánování vydání, aby bylo možné měnit jeho verze',
  /** The action in the header of a scheduled draft's set in the inventory: opens a dialog that pauses its schedule, as Studio calls unscheduling a scheduled draft */
  'document-group.scheduled-draft.pause.action': 'Pozastavit',
  /** The confirm button of that dialog */
  'document-group.scheduled-draft.pause.confirm': 'Pozastavit plán',
  /** The text of that dialog: only this document is affected, and the publish date is kept */
  'document-group.scheduled-draft.pause.description':
    'Tento dokument přestane být naplánován. Datum publikování zůstane zachováno, takže jej můžete znovu naplánovat v sekci Naplánované koncepty.',
  /** The toast when pausing a scheduled draft from the inventory fails */
  'document-group.scheduled-draft.pause.error': 'Nepodařilo se pozastavit naplánované publikování',
  /** The title of the dialog that pauses a scheduled draft from the inventory */
  'document-group.scheduled-draft.pause.title': 'Pozastavit naplánované publikování?',
  /** The tooltip of that action */
  'document-group.scheduled-draft.pause.tooltip':
    'Pozastavte plán, aby bylo možné tento dokument měnit',
  /** The action in the header of a paused scheduled draft's set in the inventory: opens the schedule dialog to schedule it again */
  'document-group.scheduled-draft.schedule.action': 'Naplánovat',
  /** The toast when scheduling a paused scheduled draft from the inventory fails */
  'document-group.scheduled-draft.schedule.error': 'Nepodařilo se naplánovat publikování',
  /** The tooltip of that action */
  'document-group.scheduled-draft.schedule.tooltip':
    'Naplánovat opětovné publikování tohoto dokumentu',
  /** The tooltip of that action while the version has validation errors, which keep it from being scheduled */
  'document-group.scheduled-draft.schedule.validation-errors':
    'Před naplánováním opravte chyby validace v této verzi',
  /** The number of variants currently selected in the document group inventory */
  /** Accessible name of a group checkbox in the document group inventory, which selects every version in the group */
  'document-group.select-group': 'Vybrat vše ve skupině {{name}}',
  /** Accessible name of a version's checkbox in the document group inventory */
  'document-group.select-version': 'Vybrat {{name}}',
  /** Why a version in a scheduled draft (a release of one document) cannot be selected for deletion in the document group inventory */
  'document-group.select.blocked.scheduled-draft':
    'Naplánováno k publikování · pozastavte plán, abyste mohli tuto verzi změnit',
  /** The tooltip on the lock of a set header whose scheduled draft is scheduled, so none of its versions can be selected */
  'document-group.select.blocked.scheduled-draft-group':
    'Naplánováno k publikování · pozastavte plán, abyste mohli tyto verze změnit',
  /** Why a version in a scheduled release cannot be selected for deletion in the document group inventory */
  'document-group.select.blocked.scheduled-release':
    'Naplánováno · zrušte naplánování release, abyste mohli tuto verzi změnit',
  /** The tooltip on the lock of a set header whose release is scheduled, so none of its versions can be selected */
  'document-group.select.blocked.scheduled-release-group':
    'Naplánováno · zrušte naplánování release, abyste mohli tyto verze změnit',
  /**
   * The second line of a set header in the document group inventory when none of its versions can be selected because its release is scheduled. Short, so it fits the narrow panel; the checkbox's tooltip has the full reason
   * @deprecated no longer in use
   */
  'document-group.select.blocked.scheduled-release-note': 'Naplánováno, nelze změnit',
  /** The number of variants currently selected in the document group inventory */
  'document-group.selected-count': undefined, // '{{count}} selected'
  /** Last line of the document versions popover, counting the versions it does not list (plural) */
  'document-group.status.more_few': undefined, // 'and {{count}} more versions'
  /** Last line of the document versions popover, counting the versions it does not list (plural) */
  'document-group.status.more_many': undefined, // 'and {{count}} more versions'
  /** Last line of the document versions popover, counting the versions it does not list (singular) */
  'document-group.status.more_one': 'a {{count}} další verze',
  /** Last line of the document versions popover, counting the versions it does not list (plural) */
  'document-group.status.more_other': 'a {{count}} dalších verzí',
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (plural) */
  'document-group.subject.variant_few': undefined, // 'variants'
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (plural) */
  'document-group.subject.variant_many': undefined, // 'variants'
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (singular) */
  'document-group.subject.variant_one': 'variantu',
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (plural) */
  'document-group.subject.variant_other': 'variant',
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (plural) */
  'document-group.subject.version_few': undefined, // 'versions'
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (plural) */
  'document-group.subject.version_many': undefined, // 'versions'
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (singular) */
  'document-group.subject.version_one': 'verzi',
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (plural) */
  'document-group.subject.version_other': 'verzí',
  /** A version that was never published: its status line, with `status` the usual edited text, followed by a note */
  'document-group.version.not-published-yet': '{{status}} · zatím nepublikováno',
  /**
   * The second line of the inventory's ghost row: in Drafts, the open audience has no draft yet, and
   * the first edit in the form creates it
   */
  'document-group.version.pending-draft': 'Zatím nevytvořeno',
  /** The tooltip on the inventory's ghost row, which says how its draft gets created */
  'document-group.version.pending-draft.tooltip': 'Úpravou formuláře vytvoříte tento koncept',
  /** Accessible name of the avatars on a version row in the document group inventory, naming the people who have that version open (plural) */
  'document-group.version.presence_few': undefined, // '{{names}} have this version open'
  /** Accessible name of the avatars on a version row in the document group inventory, naming the people who have that version open (plural) */
  'document-group.version.presence_many': undefined, // '{{names}} have this version open'
  /** Accessible name of the avatars on a version row in the document group inventory, naming the people who have that version open (singular) */
  'document-group.version.presence_one': '{{names}} má otevřenou tuto verzi',
  /** Accessible name of the avatars on a version row in the document group inventory, naming the people who have that version open (plural) */
  'document-group.version.presence_other': '{{names}} mají otevřenou tuto verzi',
  /** The label text that indicates a version in the document group is served for the selected perspective and variant */
  'document-group.version.served': 'Poskytováno',
  /** The label text that indicates a base version in the document group is served because the selected variant has no version */
  'document-group.version.served-instead': 'Poskytováno místo toho',
  /** The tooltip for the badges that indicate which version in the document group is served for the selected perspective and variant */
  'document-group.version.served.tooltip':
    'Návštěvník odpovídající vybranému perspective uvidí tuto verzi.',

  /** Label to show in the document footer indicating the creation date of the document */
  'document-status.created': 'Vytvořeno {{date}}',
  /** Label to show in the document status indicating the date of the status */
  'document-status.date': '{{date}}',
  /** Label to show in the document footer indicating the last edited date of the document */
  'document-status.edited': 'Editováno {{date}}',
  /** Label to show in the document footer status line when a document was last published */
  'document-status.last-published': 'Naposledy publikováno',
  /** Label to show in the document footer indicating the document is not published*/
  'document-status.not-published': 'Nepublikováno',
  /** Label to show in the document footer indicating the published date of the document */
  'document-status.published': 'Publikováno {{date}}',
  /** Label to show in document versions status for a published (non-live-edit) document */
  'document-status.published-at': 'Publikováno {{date}}',
  /** Label to show in the document footer indicating the revision from date of the document */
  'document-status.revision-from': 'Revize od <em>{{date}}</em>',
  /** Label to show in the document footer indicating that the revision was not found */
  'document-status.revision-not-found': 'Revize nenalezena',
  /** Accessible label of the outline diamond on a document list row: the document has no version for the selected variant, so its status marks describe the Default version. `variant` is the variant's title */
  'document-status.variant-mark.no-version': 'Žádná verze {{variant}}, zobrazuje se výchozí',
  /** Accessible label of the filled diamond on a document list row: the status marks describe the document's version for the selected variant. `variant` is the variant's title */
  'document-status.variant-mark.version': 'Verze {{variant}}',

  /** Toast description shown when saving changes is taking longer than expected */
  'document-store.slow-commit.description': 'Vaše změny se stále ukládají.',
  /** Toast title shown when saving changes is taking longer than expected */
  'document-store.slow-commit.title': 'Ukládání trvá déle než se očekávalo',

  /**
   * Toast description shown when a document's initial value could not be
   * resolved. Includes the underlying error message.
   */
  'document.initial-value.error.description':
    'Dokument byl otevřen s prázdnou hodnotou. {{errorMessage}}',
  /** Toast title shown when a document's initial value could not be resolved */
  'document.initial-value.error.title': 'Počáteční hodnotu se nepodařilo načíst',
  /** Label to indicate that a document type was not found */
  'document.type.not-found': 'Typ dokumentu "{{type}}" nebyl nalezen',

  /** Error message shown when an action cannot be performed */
  'errors.unable-to-perform-action': 'Nelze provést tuto akci',

  /** The value of the <code>_key</code> property must be a unique string. */
  'form.error.duplicate-keys-alert.details.additional-description':
    'Hodnota vlastnosti <code>_key</code> musí být jedinečný řetězec.',
  /** This usually happens when items are created using an API client, and the <code>_key</code> property of each elements has been generated non-uniquely. */
  'form.error.duplicate-keys-alert.details.description':
    'To se obvykle stává, když jsou položky vytvořeny pomocí API klienta a vlastnost <code>_key</code> každého prvku byla generována nejedinečně.',
  /** Developer info */
  'form.error.duplicate-keys-alert.details.title': 'Informace pro vývojáře',
  /** Generate unique keys */
  'form.error.duplicate-keys-alert.generate-button.text': 'Generovat jedinečné klíče',
  /** Several items in this list share the same identifier (key). Every item must have an unique identifier. */
  'form.error.duplicate-keys-alert.summary':
    'Několik položek v tomto seznamu sdílí stejný identifikátor (klíč). Každá položka musí mít jedinečný identifikátor.',
  /** Non-unique keys */
  'form.error.duplicate-keys-alert.title': 'Nejedinečné klíče',
  /** Error text shown when a field with a given name cannot be found in the schema or is conditionally hidden but explicitly told to render  */
  'form.error.field-not-found':
    'Pole "{{fieldName}}" nebylo nalezeno mezi členy – ověřte, že je definováno ve schématu a že nebylo podmíněně skryto.',
  /** Add missing keys */
  'form.error.missing-keys-alert.add-button.text': 'Přidat chybějící klíče',
  /** The value of the <code>_key</code> property must be a unique string. */
  'form.error.missing-keys-alert.details.additional-description':
    'Hodnota vlastnosti <code>_key</code> musí být jedinečný řetězec.',
  /** This usually happens when items are created using an API client, and the <code>_key</code> property has not been included. */
  'form.error.missing-keys-alert.details.description':
    'To se obvykle stává, když jsou položky vytvořeny pomocí API klienta a nebyla zahrnuta vlastnost <code>_key</code>.',
  /** Developer info */
  'form.error.missing-keys-alert.details.title': 'Informace pro vývojáře',
  /** Some items in the list are missing their keys. This must be fixed in order to edit the list. */
  'form.error.missing-keys-alert.summary':
    'Některým položkám v seznamu chybí jejich klíče. To musí být opraveno, aby bylo možné seznam upravovat.',
  /** Missing keys */
  'form.error.missing-keys-alert.title': 'Chybějící klíče',
  /** This usually happens when items are created using an API client, or when a custom input component has added invalid data to the list. */
  'form.error.mixed-array-alert.details.description':
    'To se obvykle stává, když jsou položky vytvořeny pomocí API klienta, nebo když vlastní vstupní komponenta přidala do seznamu neplatná data.',
  /** Developer info */
  'form.error.mixed-array-alert.details.title': 'Informace pro vývojáře',
  /**  Remove non-object values */
  'form.error.mixed-array-alert.remove-button.text': 'Odstranit hodnoty, které nejsou objekty',
  /** Some items in this list are not objects. This must be fixed in order to edit the list. */
  'form.error.mixed-array-alert.summary':
    'Některé položky v tomto seznamu nejsou objekty. To musí být opraveno, aby bylo možné seznam upravovat.',
  /** Invalid list values */
  'form.error.mixed-array-alert.title': 'Neplatné hodnoty seznamu',
  /** Error text shown when form is unable to find an array item at a given indexed path */
  'form.error.no-array-item-at-index':
    'Na cestě <code>{{path}}</code> nebyla nalezena žádná položka pole na indexu <code>{{index}}</code>',
  /** Error text shown when form is unable to find an array item at a given keyed path */
  'form.error.no-array-item-at-key':
    'Na cestě <code>{{path}}</code> nebyla nalezena žádná položka pole s `_key` <code>"{{key}}"</code>',
  /** The title above the error call stack output related to the crash */
  'form.error.unhandled-runtime-error.call-stack.title': 'Zásobník volání:',
  /** The title above the error component stack provided by React's underlying ErrorBoundary component */
  'form.error.unhandled-runtime-error.component-stack.title': 'Komponentový zásobník:',
  /** The error message for the unhandled error that crashed the Input component during render */
  'form.error.unhandled-runtime-error.error-message': 'Chyba: {{message}}',
  /** The title for the error card rendered inside a field in place of a crashing input */
  'form.error.unhandled-runtime-error.title': 'Nezpracovaná chyba za běhu',
  /** Tooltip / accessible label for the field actions overflow menu button */
  'form.field.actions-menu.title': 'Akce pole',
  /** Form field deprecated label */
  'form.field.deprecated-label': 'zastaralé',
  /** Fallback title shown above field if it has no defined title */
  'form.field.untitled-field-label': 'Nepojmenované',
  /** Accessibility label for the icon that indicates the field has a validation error */
  'form.validation.has-error-aria-label': 'Obsahuje chybu',
  /** Accessibility label for the icon that indicates the field has validation information */
  'form.validation.has-info-aria-label': 'Obsahuje informace',
  /** Accessibility label for the icon that indicates the field has a validation warning */
  'form.validation.has-warning-aria-label': 'Obsahuje varování',
  'form.validation.summary.errors-count_few': undefined, // '{{count}} errors'
  'form.validation.summary.errors-count_many': undefined, // '{{count}} errors'
  /** Text shown when summarizing validation information, when the field has one or more errors */
  'form.validation.summary.errors-count_one': '{{count}} chyba',
  'form.validation.summary.errors-count_other': '{{count}} chyb',
  'form.validation.summary.warnings-count_few': undefined, // '{{count}} warnings'
  'form.validation.summary.warnings-count_many': undefined, // '{{count}} warnings'
  /** Text shown when summarizing validation information, when the field has one or more warnings */
  'form.validation.summary.warnings-count_one': '{{count}} varování',
  'form.validation.summary.warnings-count_other': '{{count}} varování',

  'free-trial.tooltip.days-count_few': undefined, // '{{count}} days left in trial'
  'free-trial.tooltip.days-count_many': undefined, // '{{count}} days left in trial'
  /** Tooltip for free trial navbar button indicating remaining days */
  'free-trial.tooltip.days-count_one': '{{count}} den zbývá do konce zkušební doby',
  'free-trial.tooltip.days-count_other': '{{count}} dní zbývá do konce zkušební doby',
  /** Tooltip for free trial navbar button, once trial has ended */
  'free-trial.tooltip.trial-finished': 'Vylepšete svůj projekt',

  /**
   * Label for "contact sales" call to action
   * These are titles for fallback links in the event the help & resources endpoint isn't able to be fetched
   */
  'help-resources.action.contact-sales': 'Kontaktovat obchodní oddělení',
  /**
   * Label for "help and support" call to action
   * These are titles for fallback links in the event the help & resources endpoint isn't able to be fetched
   */
  'help-resources.action.help-and-support': 'Pomoc a podpora',
  /**
   * Label for "join our community" call to action
   * These are titles for fallback links in the event the help & resources endpoint isn't able to be fetched
   */
  'help-resources.action.join-our-community': 'Připojte se k naší komunitě',
  /** Information for what the latest sanity version is */
  'help-resources.latest-sanity-version': 'Nejnovější verze je {{latestVersion}}',
  /** Text for link to register a studio */
  'help-resources.register-studio': 'Registrovat studio',
  /** Explains the command in the dialog that "Register studio" opens */
  'help-resources.register-studio-dialog.description':
    'Spusťte tento příkaz ve složce projektu studia. Zaregistruje studio ve vašem projektu, přidá ho do Dashboardu a nasadí jeho schéma.',
  /** Link to the docs from the dialog that "Register studio" opens */
  'help-resources.register-studio-dialog.learn-more': 'Více o registraci studií',
  /** Title of the dialog that "Register studio" opens */
  'help-resources.register-studio-dialog.title': 'Zaregistrovat toto studio',
  /** Name of the sanity studio */
  'help-resources.studio': 'Sanity Studio',
  /** Menu item for registered studios (i.e. copies app id) */
  'help-resources.studio-app-id': 'ID aplikace',
  /** Menu item for reloading Studio to update */
  'help-resources.studio-auto-update-now': 'Znovu načíst pro aktualizaci na verzi v{{newVersion}}',
  /** Information for what studio version the current studio is running */
  'help-resources.studio-version': 'Verze Sanity Studio {{studioVersion}}',
  /** Subtitle for the studio version menu item when the running or pinned version is deprecated */
  'help-resources.studio-version-deprecated': 'v{{version}} je zastaralá',
  /** Title for help and resources menus */
  'help-resources.title': 'Nápověda a zdroje',
  /** Label for studio's which are up to date */
  'help-resources.up-to-date': 'Aktuální',
  /** Version text */
  'help-resources.version': 'v{{version}}',

  /** Accessibility label for the close button of the incoming references inspector */
  'incoming-references.close-button-aria-label': 'Zavřít příchozí reference',
  /**Incoming references inspector title */
  'incoming-references.title': 'Příchozí reference',

  /** Text for button to cancel an ongoing upload */
  'input.files.common.cancel-upload': 'Zrušit',
  /** Text for menuitem upload button default asset source */
  'input.files.common.upload-placeholder.file-input-button.default-source.badge': 'Výchozí',
  /** Text for file input button in upload placeholder */
  'input.files.common.upload-placeholder.file-input-button.text': 'Nahrát',
  /** Uploading <FileName/> */
  'input.files.common.upload-progress': 'Nahrávání <FileName/>',
  /** The referenced document cannot be opened, because the URL failed to be resolved */
  'input.reference.document-cannot-be-opened.failed-to-resolve-url':
    'Tento dokument nelze otevřít (nelze vyřešit URL na Studio)',

  /** Label for adding item after a specific array item */
  'inputs.array.action.add-after': 'Přidat položku za',
  /** Label for adding item before a specific array item */
  'inputs.array.action.add-before': 'Přidat položku před',
  /** Label for adding array item action when the schema allows for only one schema type */
  'inputs.array.action.add-item': 'Přidat položku',
  /**
   * Label for adding one array item action when the schema allows for multiple schema types,
   * eg. will prompt the user to select a type once triggered
   */
  'inputs.array.action.add-item-select-type': 'Přidat položku...',
  /** Label for copying an array item  */
  'inputs.array.action.copy': 'Kopírovat',
  /** Array drag handle button tooltip */
  'inputs.array.action.drag.tooltip': 'Přetáhněte pro změnu pořadí',
  /** Label for duplicating an array item  */
  'inputs.array.action.duplicate': 'Duplikovat',
  /** Label for editing the item of a specific type, eg "Edit Person" */
  'inputs.array.action.edit': 'Upravit {{itemTypeTitle}}',
  /** Tooltip text explaining why adding items is disabled when array max is reached */
  'inputs.array.action.max-reached': 'Dosaženo maximálního počtu položek',
  /** Label for removing an array item action  */
  'inputs.array.action.remove': 'Odstranit',
  /** Label for removing action when an array item has an error  */
  'inputs.array.action.remove-invalid-item': 'Odstranit',
  /** Label for expanding a collapsed array to show every item */
  'inputs.array.action.show-all-items_few': undefined, // 'Show all {{count}} items'
  /** Label for expanding a collapsed array to show every item */
  'inputs.array.action.show-all-items_many': undefined, // 'Show all {{count}} items'
  /** Label for expanding a collapsed array to show every item */
  'inputs.array.action.show-all-items_one': 'Zobrazit 1 položku',
  /** Label for expanding a collapsed array to show every item */
  'inputs.array.action.show-all-items_other': 'Zobrazit všechny položky ({{count}})',
  /** Label for collapsing an expanded array back to a limited number of items */
  'inputs.array.action.show-fewer-items': 'Zobrazit méně položek',
  /** Label for viewing the item of a specific type, eg "View Person" */
  'inputs.array.action.view': 'Zobrazit {{itemTypeTitle}}',
  /** Error description for the array item tooltip that explains that the current item can still be moved or deleted but not edited since the schema definition is not found */
  'inputs.array.error.can-delete-but-no-edit-description':
    'Tuto položku můžete stále přesunout nebo odstranit, ale nelze ji upravit, protože definice schématu pro její typ nebyla nalezena.',
  /** Error description for toast when array could not resolve the initial value */
  'inputs.array.error.cannot-resolve-initial-value-description':
    'Nelze určit počáteční hodnotu pro typ: {{schemaTypeTitle}}: {{errorMessage}}.',
  /** Error label for toast when array could not resolve the initial value */
  'inputs.array.error.cannot-resolve-initial-value-title':
    'Nelze vyřešit počáteční hodnotu pro typ: {{schemaTypeTitle}}: {{errorMessage}}.',
  /** Error label for toast when trying to upload multiple array items of a type that cannot be converted to array */
  'inputs.array.error.cannot-upload-unable-to-convert_few': undefined, // 'The following items can\'t be uploaded because there\'s no known conversion from content types to array item:'
  /** Error label for toast when trying to upload multiple array items of a type that cannot be converted to array */
  'inputs.array.error.cannot-upload-unable-to-convert_many': undefined, // 'The following items can\'t be uploaded because there\'s no known conversion from content types to array item:'
  /** Error label for toast when trying to upload one array item of a type that cannot be converted to array */
  'inputs.array.error.cannot-upload-unable-to-convert_one':
    'Následující položku nelze nahrát, protože neexistuje známá konverze z typu obsahu na položku pole:',
  /** Error label for toast when trying to upload multiple array items of a type that cannot be converted to array */
  'inputs.array.error.cannot-upload-unable-to-convert_other':
    'Následující položky nelze nahrát, protože neexistuje známá konverze z typů obsahu na položku pole:',
  /** Error description for the array item tooltip that explains that the current type item is not valid for the list  */
  'inputs.array.error.current-schema-not-declare-description':
    'Aktuální schéma neuvádí položky typu <code>{{typeName}}</code> jako platné pro tento seznam. To může znamenat, že byl typ odstraněn jako platný typ položky, nebo že někdo jiný ho přidal do svého vlastního lokálního schématu, které ještě není nasazeno.',
  /** Error description to show how the item is being represented in the json format */
  'inputs.array.error.json-representation-description': 'JSON reprezentace této položky:',
  /** Error description for the array item tooltip that explains what the error means with more context */
  'inputs.array.error.type-is-incompatible-prompt':
    'Položka typu <code>{{typeName}}</code> není platná pro tento seznam',
  /** Error title for when an item type within an array input is incompatible, used in the tooltip */
  'inputs.array.error.type-is-incompatible-title': 'Proč se to děje?',
  /** Error label for unexpected errors in the Array Input */
  'inputs.array.error.unexpected-error': 'Neočekávaná chyba: {{error}}',
  /** Label for the array insert menu all items filter  */
  'inputs.array.insert-menu.filter.all-items': 'Vše',
  /** Label for when the array insert menu search shows no items */
  'inputs.array.insert-menu.search.no-results': 'Nebyly nalezeny žádné položky',
  /** Placeholder for the array insert menu search field */
  'inputs.array.insert-menu.search.placeholder': 'Hledat',
  /** Tooltip for the array insert menu grid view toggle */
  'inputs.array.insert-menu.toggle-grid-view.tooltip': 'Přepnout zobrazení mřížky',
  /** Tooltip for the array insert menu list view toggle */
  'inputs.array.insert-menu.toggle-list-view.tooltip': 'Přepnout zobrazení seznamu',
  /** Label for when the array input doesn't have any items */
  'inputs.array.no-items-label': 'Žádné položky',
  /** Label for read only array fields */
  'inputs.array.read-only-label': 'Toto pole je pouze pro čtení',
  /** Label for when the array input is resolving the initial value for the item */
  'inputs.array.resolving-initial-value': 'Řešení počáteční hodnoty…',
  /** Tooltip content when boolean input is disabled */
  'inputs.boolean.disabled': 'Zakázáno',
  /** Warning label when selected datetime is in the past */
  'inputs.dateTime.past-date-warning': 'Vyberte datum v budoucnosti.',
  /** Placeholder value for datetime input */
  'inputs.datetime.placeholder': 'např. {{example}}',
  /** Acessibility label for button to open file options menu */
  'inputs.file.actions-menu.file-options.aria-label': 'Otevřít menu možností souboru',
  /** Unknown member kind: `{{kind}}` */
  'inputs.file.error.unknown-member-kind': 'Neznámý typ člena: {{kind}}',
  /** The value of this field is not a valid file. Resetting this field will let you choose a new file. */
  'inputs.file.invalid-file-warning.description':
    'Hodnota tohoto pole není platný soubor. Resetováním tohoto pole můžete vybrat nový soubor.',
  /** Reset value */
  'inputs.file.invalid-file-warning.reset-button.text': 'Resetovat hodnotu',
  /** Invalid file value */
  'inputs.file.invalid-file-warning.title': 'Neplatná hodnota souboru',
  /** The upload could not be completed at this time. */
  'inputs.file.upload-failed.description': 'Nahrávání se v tuto chvíli nepodařilo dokončit.',
  /** Upload failed */
  'inputs.file.upload-failed.title': 'Nahrávání selhalo',
  /** Private access policy badge label */
  'inputs.files.common.access-policy.private.label': 'Soukromý asset',
  /** Private access policy badge tooltip */
  'inputs.files.common.access-policy.private.tooltip': 'Přístup CDN omezen na podepsané URL',
  /** Clear field */
  'inputs.files.common.actions-menu.clear-field.label': 'Vyčistit pole',
  /** Copy URL */
  'inputs.files.common.actions-menu.copy-url.label': 'Kopírovat URL',
  /** Download */
  'inputs.files.common.actions-menu.download.label': 'Stáhnout',
  /** The URL is copied to the clipboard */
  'inputs.files.common.actions-menu.notification.url-copied': 'URL byla zkopírována do schránky',
  /** Open in source */
  'inputs.files.common.actions-menu.open-in-source.label': 'Otevřít v {{sourceName}}',
  /** Replace */
  'inputs.files.common.actions-menu.replace.label': 'Nahradit',
  /** Upload */
  'inputs.files.common.actions-menu.upload.label': 'Nahrát',
  /** Drop to upload */
  'inputs.files.common.drop-message.drop-to-upload': 'Přetáhněte pro nahrání',
  /** Drop to upload `{{count}}` files */
  'inputs.files.common.drop-message.drop-to-upload-multi_few': undefined, // 'Drop to upload {{count}} files'
  /** Drop to upload `{{count}}` files */
  'inputs.files.common.drop-message.drop-to-upload-multi_many': undefined, // 'Drop to upload {{count}} files'
  /** Drop to upload `{{count}}` file */
  'inputs.files.common.drop-message.drop-to-upload-multi_one':
    'Přetáhněte pro nahrání {{count}} souboru',
  /** Drop to upload `{{count}}` files */
  'inputs.files.common.drop-message.drop-to-upload-multi_other':
    'Přetáhněte pro nahrání {{count}} souborů',
  /** Can't upload any of these files here */
  'inputs.files.common.drop-message.drop-to-upload.no-accepted-file-message_few': undefined, // 'Can\'t upload any of these files here'
  /** Can't upload any of these files here */
  'inputs.files.common.drop-message.drop-to-upload.no-accepted-file-message_many': undefined, // 'Can\'t upload any of these files here'
  /** Can't upload this file here */
  'inputs.files.common.drop-message.drop-to-upload.no-accepted-file-message_one':
    'Tento soubor zde nelze nahrát',
  /** Can't upload any of these files here */
  'inputs.files.common.drop-message.drop-to-upload.no-accepted-file-message_other':
    'Žádný z těchto souborů zde nelze nahrát',
  /** `{{count}}` files can't be uploaded here */
  'inputs.files.common.drop-message.drop-to-upload.rejected-file-message_few': undefined, // '{{count}} files can\'t be uploaded here'
  /** `{{count}}` files can't be uploaded here */
  'inputs.files.common.drop-message.drop-to-upload.rejected-file-message_many': undefined, // '{{count}} files can\'t be uploaded here'
  /** `{{count}}` file can't be uploaded here */
  'inputs.files.common.drop-message.drop-to-upload.rejected-file-message_one':
    '{{count}} soubor nelze zde nahrát',
  /** `{{count}}` files can't be uploaded here */
  'inputs.files.common.drop-message.drop-to-upload.rejected-file-message_other':
    '{{count}} souborů nelze zde nahrát',
  'inputs.files.common.placeholder.cannot-upload-some-files_few': undefined, // 'Cannot upload {{count}} files'
  'inputs.files.common.placeholder.cannot-upload-some-files_many': undefined, // 'Cannot upload {{count}} files'
  /** Cannot upload `{{count}}` files */
  'inputs.files.common.placeholder.cannot-upload-some-files_one': 'Nelze nahrát soubor',
  'inputs.files.common.placeholder.cannot-upload-some-files_other':
    'Nelze nahrát {{count}} souborů',
  /** Drag or paste type here */
  'inputs.files.common.placeholder.drag-or-paste-to-upload_file':
    'Přetáhněte nebo vložte soubor sem',
  /** Drag or paste image here */
  'inputs.files.common.placeholder.drag-or-paste-to-upload_image':
    'Přetáhněte nebo vložte obrázek sem',
  /** Drop to upload file */
  'inputs.files.common.placeholder.drop-to-upload_file': 'Pusťte pro nahrání souboru',
  /** Drop to upload image */
  'inputs.files.common.placeholder.drop-to-upload_image': 'Pusťte pro nahrání obrázku',
  /** Read only */
  'inputs.files.common.placeholder.read-only': 'Pouze pro čtení',
  /** Select asset source destination for files to upload */
  'inputs.files.common.placeholder.select-asset-source-upload-destination': 'Nahrát soubory do:',
  /** Can't upload files here */
  'inputs.files.common.placeholder.upload-not-supported': 'Nelze zde nahrávat soubory',
  /** Clear upload */
  'inputs.files.common.stale-upload-warning.clear': 'Vymazat nahrávání',
  /** An upload has made no progress for at least `{{staleThresholdMinutes}}` minutes and likely got interrupted. You can safely clear the incomplete upload and try uploading again. */
  'inputs.files.common.stale-upload-warning.description':
    'Nahrávání nepokročilo po dobu alespoň {{staleThresholdMinutes}} minut a pravděpodobně bylo přerušeno. Bezpečně můžete vymazat nedokončené nahrávání a pokusit se o nahrání znovu.',
  /** Incomplete upload */
  'inputs.files.common.stale-upload-warning.title': 'Nedokončené nahrávání',
  /** Select file */
  'inputs.files.select-dialog.title': 'Vyberte soubor pro "{{targetTitle}}"',
  /** Tooltip text for action to crop image */
  'inputs.image.actions-menu.crop-image-tooltip': 'Oříznout obrázek',
  /** Accessibility label for button to open image edit dialog */
  'inputs.image.actions-menu.edit-details.aria-label': 'Otevřít dialog úpravy obrázku',
  /** Accessibility label for button to open image options menu */
  'inputs.image.actions-menu.options.aria-label': 'Otevřít menu možností obrázku',
  /** Cannot upload this file here */
  'inputs.image.drag-overlay.cannot-upload-here': 'Zde nelze nahrát tento soubor',
  /** Drop image to upload */
  'inputs.image.drag-overlay.drop-to-upload-image': 'Pusťte obrázek pro nahrání',
  /** This field is read only */
  'inputs.image.drag-overlay.this-field-is-read-only': 'Toto pole je pouze pro čtení',
  /** Image could not be loaded due to possible access restrictions */
  'inputs.image.error.possible-access-restriction':
    'Nelze načíst obrázek. To může být způsobeno omezením přístupu.',
  /** Unknown member kind: `{{kind}}` */
  'inputs.image.error.unknown-member-kind': 'Neznámý typ člena: {{kind}}',
  /** Edit hotspot and crop */
  'inputs.image.hotspot-dialog.title': 'Upravit hotspot a oříznout',
  /** The value of this field is not a valid image. Resetting this field will let you choose a new image. */
  'inputs.image.invalid-image-warning.description':
    'Hodnota tohoto pole není platný obrázek. Resetováním tohoto pole můžete vybrat nový obrázek.',
  /** Reset value */
  'inputs.image.invalid-image-warning.reset-button.text': 'Resetovat hodnotu',
  /** Invalid image value */
  'inputs.image.invalid-image-warning.title': 'Neplatná hodnota obrázku',
  /** Preview of uploaded image */
  'inputs.image.preview-uploaded-image': 'Náhled nahraného obrázku',
  /** Select image */
  'inputs.image.select-dialog.title': 'Vyberte obrázek pro "{{targetTitle}}"',
  /** The upload could not be completed at this time. */
  'inputs.image.upload-error.description': 'Nahrávání se v tuto chvíli nemohlo dokončit.',
  /** Upload failed */
  'inputs.image.upload-error.title': 'Nahrávání selhalo',
  /** Adjust the rectangle to crop image. Adjust the circle to specify the area that should always be visible. */
  'inputs.imagetool.description':
    'Upravte obdélník pro oříznutí obrázku. Upravte kruh pro určení oblasti, která by měla být vždy viditelná.',
  /** Error: `{{errorMessage}}` */
  'inputs.imagetool.load-error': 'Chyba: {{errorMessage}}',
  /** Hotspot & Crop */
  'inputs.imagetool.title': 'Hotspot & Crop',
  /** Warnings displayed to developers when using the crop/hotspot tool on vector images, notifying them that crops/hotspot are not respected when serving the image in vector format. For the crop/hotspot to apply, images must be served in a raster format such as JPG or PNG, by appending eg `fm=jpg` to the image url, or calling `format('jpg')` if using `@sanity/image-url` */
  'inputs.imagetool.vector-warning.developer-info':
    "Asset Pipeline nepodporuje hotspot a ořez pro vektorové formáty. Pro povolení hotspotu & ořezu vyexportujte tento obrázek do kteréhokoli podporovaného rastrového formátu. Například: <code>fm=jpg</code> na <ImageUrlDocumentationLink>URL obrázku</ImageUrlDocumentationLink> nebo zavolejte <code>.format('png')</code> s <ImageUrlPackageDocumentationLink>@sanity/image-url</ImageUrlPackageDocumentationLink>.",
  /** See developer info */
  'inputs.imagetool.vector-warning.expand-developer-info': 'Zobrazit informace pro vývojáře',
  /** Gotcha: Serving vector images with hotspot and crop from the Sanity Image API */
  'inputs.imagetool.vector-warning.title':
    'Upozornění: Hotspot a ořez se u tohoto obrázku nemusí použít všude, kde se zobrazuje.',
  /** Convert to `{{targetType}}` */
  'inputs.invalid-value.convert-button.text': 'Převést na <code>{{targetType}}</code>',
  /** The current value (<code>`{{actualType}}`</code>) */
  'inputs.invalid-value.current-type': 'Současná hodnota (<code>{{actualType}}</code>)',
  /** The property value is stored as a value type that does not match the expected type. */
  'inputs.invalid-value.description':
    'Hodnota vlastnosti je uložena jako typ hodnoty, který neodpovídá očekávanému typu.',
  /** The value of this property must be of type <code>`{{validType}}`</code> according to the schema. */
  'inputs.invalid-value.details.description':
    'Hodnota této vlastnosti musí být typu <code>{{validType}}</code> podle schématu.',
  /** Only the following types are valid here according to schema: */
  'inputs.invalid-value.details.multi-type-description':
    'Podle schématu jsou zde platné pouze následující typy:',
  /** Mismatching value types typically occur when the schema has recently been changed. */
  'inputs.invalid-value.details.possible-reason':
    'Nesoulad typů hodnot obvykle nastává, když bylo schéma nedávno změněno.',
  /** Developer info */
  'inputs.invalid-value.details.title': 'Informace pro vývojáře',
  /** -- Invalid Value Input -- */
  /** Reset value */
  'inputs.invalid-value.reset-button.text': 'Resetovat hodnotu',
  /** Invalid property value */
  'inputs.invalid-value.title': 'Neplatná hodnota vlastnosti',
  /** Title for the "All fields" field group */
  'inputs.object.field-group-tabs.all-fields-title': 'Všechna pole',
  /** Aria label for the "Field groups" select control on smaller screens */
  'inputs.object.field-group-tabs.aria-label': 'Skupiny polí',
  /** Text shown in field group select for a group with error validation */
  'inputs.object.field-group-tabs.validation-error': 'chyba',
  /** Text shown in field group select for a group with info validation */
  'inputs.object.field-group-tabs.validation-info': 'informace',
  /** Text shown in field group select for a group with warning validation */
  'inputs.object.field-group-tabs.validation-warning': 'varování',
  /** Read-only field description */
  'inputs.object.unknown-fields.read-only.description':
    'Toto pole je podle schématu dokumentu <strong>pouze pro čtení</strong> a nelze jej zrušit. Pokud chcete, aby bylo možné toto v Studio zrušit, ujistěte se, že jste odstranili pole <code>readOnly</code> z obklopujícího typu ve schématu.',
  /** Fallback description shown when the unknown reference preview cannot be loaded */
  'inputs.object.unknown-fields.reference.preview.unavailable':
    'Nelze načíst náhled pro referenci "{{documentId}}".',
  /** Remove field */
  'inputs.object.unknown-fields.remove-field-button.text': 'Odstranit pole',
  'inputs.object.unknown-fields.warning.description_few': undefined, // 'Encountered {{count}} fields that are not defined in the schema.'
  'inputs.object.unknown-fields.warning.description_many': undefined, // 'Encountered {{count}} fields that are not defined in the schema.'
  /** Encountered `{{count}}` fields that are not defined in the schema. */
  'inputs.object.unknown-fields.warning.description_one':
    'Bylo nalezeno pole, které není definováno v schématu.',
  'inputs.object.unknown-fields.warning.description_other':
    'Bylo nalezeno {{count}} polí, které nejsou definovány v schématu.',
  'inputs.object.unknown-fields.warning.details.description_few': undefined, // 'These fields are not defined in the document’s schema, which could mean that the field definitions have been removed or that someone else has added them to their own local project and have not deployed their changes yet.'
  'inputs.object.unknown-fields.warning.details.description_many': undefined, // 'These fields are not defined in the document’s schema, which could mean that the field definitions have been removed or that someone else has added them to their own local project and have not deployed their changes yet.'
  /** Detailed description of unknown field warning */
  'inputs.object.unknown-fields.warning.details.description_one':
    'Toto pole není definováno ve schématu, což by mohlo znamenat, že byla definice pole odstraněna nebo že ji někdo přidal do svého vlastního lokálního projektu a dosud neimplementoval své změny.',
  'inputs.object.unknown-fields.warning.details.description_other':
    'Tato pole nejsou definována ve schématu dokumentu, což by mohlo znamenat, že byly definice polí odstraněny nebo že je někdo přidal do svého vlastního lokálního projektu a dosud neimplementoval své změny.',
  /** Developer info */
  'inputs.object.unknown-fields.warning.details.title': 'Informace pro vývojáře',
  'inputs.object.unknown-fields.warning.title_few': undefined, // 'Unknown fields found'
  'inputs.object.unknown-fields.warning.title_many': undefined, // 'Unknown fields found'
  /** Unknown field found */
  'inputs.object.unknown-fields.warning.title_one': 'Nalezeno neznámé pole',
  'inputs.object.unknown-fields.warning.title_other': 'Nalezena neznámá pole',
  /** Collapse the editor to save screen space  */
  'inputs.portable-text.action.collapse-editor': 'Sbalit editor',
  /** Aria label for action to edit an existing annotation */
  'inputs.portable-text.action.edit-annotation-aria-label': 'Upravit anotaci',
  /** Expand the editor to give more editing space */
  'inputs.portable-text.action.expand-editor': 'Rozbalit editor',
  /** Label label for action to insert a block of a given type (`{{typeName}}`) */
  'inputs.portable-text.action.insert-block': 'Vložit {{typeName}}',
  /** Accessibility label for action to insert a block of a given type (`{{typeName}}`) */
  'inputs.portable-text.action.insert-block-aria-label': 'Vložit {{typeName}} (blok)',
  /** Label for action to insert an inline object of a given type (`{{typeName}}`) */
  'inputs.portable-text.action.insert-inline-object': 'Vložit {{typeName}}',
  /** Accessibility label for action to insert an inline object of a given type (`{{typeName}}`) */
  'inputs.portable-text.action.insert-inline-object-aria-label': 'Vložit {{typeName}} (inline)',
  /** Aria label for action to remove an annotation */
  'inputs.portable-text.action.remove-annotation-aria-label': 'Odebrat anotaci',
  /** Label for activate on focus with context of click and not focused */
  'inputs.portable-text.activate-on-focus-message_click': 'Klikněte pro aktivaci',
  /** Label for activate on focus with context of click and focused */
  'inputs.portable-text.activate-on-focus-message_click-focused':
    'Klikněte nebo stiskněte mezerník pro aktivaci',
  /** Label for activate on focus with context of tap and not focused */
  'inputs.portable-text.activate-on-focus-message_tap': 'Klepněte pro aktivaci',
  /** Aria label for the annotation object */
  'inputs.portable-text.annotation-aria-label': 'Objekt anotace',
  /** Title for dialog that allows editing an annotation */
  'inputs.portable-text.annotation-editor.title': 'Upravit {{schemaType}}',
  /** Title of the default "link" annotation */
  'inputs.portable-text.annotation.link': 'Odkaz',
  /** Aria label for the block object */
  'inputs.portable-text.block.aria-label': 'Objekt bloku',
  /** Label for action to edit a block item, in the case where it is editable */
  'inputs.portable-text.block.edit': 'Upravit',
  /** Accessibility label for the button that opens the actions menu on blocks */
  'inputs.portable-text.block.open-menu-aria-label': 'Otevřít menu',
  /** Label for action to open a reference, in the case of block-level reference types */
  'inputs.portable-text.block.open-reference': 'Otevřít referenci',
  /** Label for action to remove a block item */
  'inputs.portable-text.block.remove': 'Odstranit',
  /** Label for action to view a block item, in the case where it is read-only and thus cannot be edited */
  'inputs.portable-text.block.view': 'Zobrazit',
  /** Title of the "code" decorator */
  'inputs.portable-text.decorator.code': 'Kód',
  /** Title of the "em" (emphasis) decorator */
  'inputs.portable-text.decorator.emphasis': 'Kurzíva',
  /** Title of the "strike-through" decorator */
  'inputs.portable-text.decorator.strike-through': 'Přeškrtnutí',
  /** Title of the "strong" decorator */
  'inputs.portable-text.decorator.strong': 'Tučné',
  /** Title of the "underline" decorator */
  'inputs.portable-text.decorator.underline': 'Podtržení',
  /** Placeholder text for when the editor is empty */
  'inputs.portable-text.empty-placeholder': 'Prázdné',
  /** Aria label for the block object */
  'inputs.portable-text.inline-block.aria-label': 'Vložený objekt',
  /** Label for action to edit an inline object item */
  'inputs.portable-text.inline-object.edit': 'Upravit objekt',
  /** Aria label for icon for action to edit an inline object item */
  'inputs.portable-text.inline-object.edit-aria-label': 'Upravit objekt',
  /** Label for action to remove an inline object item */
  'inputs.portable-text.inline-object.remove': 'Odstranit objekt',
  /** Aria label for icon for action to remove an inline object item */
  'inputs.portable-text.inline-object.remove-aria-label': 'Odebrat objekt',
  /** Disclaimer text shown on invalid Portable Text value, when an action is available to unblock the user, but it is not guaranteed to be safe */
  'inputs.portable-text.invalid-value.action-disclaimer':
    'POZNÁMKA: Akce výše je obvykle bezpečná, ale pokud máte pochybnosti, obraťte se na osoby odpovědné za konfiguraci vašeho studia.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` has a child with key `{{childKey}}` of type `{{childType}}` which is not allowed by the schema definition */
  'inputs.portable-text.invalid-value.disallowed-child-type.action': 'Odstraňte objekt',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` has a child with key `{{childKey}}` of type `{{childType}}` which is not allowed by the schema definition */
  'inputs.portable-text.invalid-value.disallowed-child-type.description':
    'Dítě s klíčem {{childKey}} bloku s klíčem <code>{{key}}</code> je typu <code>{{childType}}</code>, který není povolen definicí schématu.',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` has a type (`{{typeName}}`) that is not an allowed block type for this field */
  'inputs.portable-text.invalid-value.disallowed-type.action': 'Odstraňte blok',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` has a type (`{{typeName}}`) that is not an allowed block type for this field */
  'inputs.portable-text.invalid-value.disallowed-type.description':
    'Blok s klíčem <code>{{key}}</code> je typu <code>{{typeName}}</code>, který není povolen definicí schématu.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` contains no children */
  'inputs.portable-text.invalid-value.empty-children.action': 'Vložte prázdný textový úsek',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` contains no children */
  'inputs.portable-text.invalid-value.empty-children.description':
    'Textový blok s klíčem <code>{{key}}</code> nemá žádné textové úseky.',
  /** Label for the button to ignore invalid values in the Portable Text editor */
  'inputs.portable-text.invalid-value.ignore-button.text': 'Ignorovat',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` has a `_type` property that is set to `block`, but the block type defined in schema has a different name (`{{expectedTypeName}}`) */
  'inputs.portable-text.invalid-value.incorrect-block-type.action':
    'Použijte typ <code>{{expectedTypeName}}</code>',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` has a `_type` property that is set to `block`, but the block type defined in schema has a different name (`{{expectedTypeName}}`) */
  'inputs.portable-text.invalid-value.incorrect-block-type.description':
    'Blok s klíčem <code>{{key}}</code> má neplatný název typu. Podle schématu by to mělo být <code>{{expectedTypeName}}</code>.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` has a span with key `{{childKey}}` that has a missing or invalid `text` property */
  'inputs.portable-text.invalid-value.invalid-span-text.action':
    'Nastavte prázdnou textovou hodnotu',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` has a span with key `{{childKey}}` that has a missing or invalid `text` property */
  'inputs.portable-text.invalid-value.invalid-span-text.description':
    'Úsek s klíčem {{childKey}} bloku s klíčem <code>{{key}}</code> má chybějící nebo neplatnou vlastnost <code>text</code>.',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` is missing a `_type` property, but seems to be a block of type `{{expectedTypeName}}` */
  'inputs.portable-text.invalid-value.missing-block-type.action':
    'Použijte typ <code>{{expectedTypeName}}</code>',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` is missing a `_type` property, but seems to be a block of type `{{expectedTypeName}}` */
  'inputs.portable-text.invalid-value.missing-block-type.description':
    'Blok s klíčem <code>{{key}}</code> postrádá název typu. Podle schématu by to mělo být <code>{{expectedTypeName}}</code>.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` has a child at `{{index}}` which is missing `_key` property */
  'inputs.portable-text.invalid-value.missing-child-key.action': 'Přiřaďte náhodný klíč',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` has a child at `{{index}}` which is missing `_key` property */
  'inputs.portable-text.invalid-value.missing-child-key.description':
    'Dítě na indexu <code>{{index}}</code> bloku s klíčem <code>{{key}}</code> postrádá vlastnost <code>_key</code>.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` has a child with key `{{childKey}}` which is missing a `_type` property */
  'inputs.portable-text.invalid-value.missing-child-type.action': 'Odstraňte objekt',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` has a child with key `{{childKey}}` which is missing a `_type` property */
  'inputs.portable-text.invalid-value.missing-child-type.description':
    'Dítě s klíčem {{childKey}} bloku s klíčem <code>{{key}}</code> postrádá vlastnost <code>_type</code>.',
  /** Action presented when the Portable Text field value is invalid, when child at `{{index}}` is missing the required `_key` property */
  'inputs.portable-text.invalid-value.missing-key.action': 'Přiřaďte náhodný klíč',
  /** Text explaining that the Portable Text field value is invalid, when child at `{{index}}` is missing the required `_key` property */
  'inputs.portable-text.invalid-value.missing-key.description':
    'Blok na indexu <code>{{index}}</code> postrádá požadovanou vlastnost <code>_key</code>.',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` has a missing or invalid `children` property */
  'inputs.portable-text.invalid-value.missing-or-invalid-children.action': 'Odstraňte blok',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` has a missing or invalid `children` property */
  'inputs.portable-text.invalid-value.missing-or-invalid-children.description':
    'Textový blok s klíčem <code>{{key}}</code> má neplatnou nebo chybějící vlastnost `children`.',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` has a missing or invalid `markDefs` property */
  'inputs.portable-text.invalid-value.missing-or-invalid-markdefs.action': 'Přidejte vlastnost',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` has a missing or invalid `markDefs` property */
  'inputs.portable-text.invalid-value.missing-or-invalid-markdefs.description':
    'Textový blok s klíčem <code>{{key}}</code> má neplatnou nebo chybějící vlastnost `markDefs`.',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` is missing a `_type` property  */
  'inputs.portable-text.invalid-value.missing-type.action': 'Odstraňte blok',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` is missing a `_type` property  */
  'inputs.portable-text.invalid-value.missing-type.description':
    'Blok s klíčem <code>{{key}}</code> postrádá název typu.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` contains a non-object child at index `{{index}}` */
  'inputs.portable-text.invalid-value.non-object-child.action': 'Odstranit položku',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` contains a non-object child at index `{{index}}` */
  'inputs.portable-text.invalid-value.non-object-child.description':
    'Dítě na indexu <code>{{index}}</code> bloku s klíčem <code>{{key}}</code> není objekt.',
  /** Action presented when the Portable Text field value is invalid, when the Portable Text field is not an array, or the array is empty */
  'inputs.portable-text.invalid-value.not-an-array.action': 'Zrušit hodnotu',
  /** Text explaining that the Portable Text field value is invalid, when the Portable Text field is not an array, or the array is empty */
  'inputs.portable-text.invalid-value.not-an-array.description':
    'Hodnota musí být pole bloků Portable Text nebo nedefinovaná.',
  /** Action presented when the Portable Text field value is invalid, when child at `{{index}}` is not an object */
  'inputs.portable-text.invalid-value.not-an-object.action': 'Odstranit položku',
  /** Text explaining that the Portable Text field value is invalid, when child at `{{index}}` is not an object */
  'inputs.portable-text.invalid-value.not-an-object.description':
    'Položka na <code>{{index}}</code> není objekt.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` contains marks (`{{orphanedMarks}}`) that are not supported by the current schema */
  'inputs.portable-text.invalid-value.orphaned-marks.action': 'Odstranit nepovolené značky',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` contains marks (`{{orphanedMarks}}`) that are not supported by the current schema */
  'inputs.portable-text.invalid-value.orphaned-marks.description':
    'Textový blok s klíčem <code>{{key}}</code> obsahuje značky <code>({{orphanedMarks, list}})</code>, které nejsou povoleny schématem.',
  /** Title for the alert indicating that the Portable Text field has an invalid value */
  'inputs.portable-text.invalid-value.title': 'Neplatná hodnota Portable Text',
  /** Title of "bulleted" list type */
  'inputs.portable-text.list-type.bullet': 'Odrážkový seznam',
  /** Title of numbered list type */
  'inputs.portable-text.list-type.number': 'Číslovaný seznam',
  /** Title of the "h1" block style */
  'inputs.portable-text.style.h1': 'Nadpis 1',
  /** Title of the "h2" block style */
  'inputs.portable-text.style.h2': 'Nadpis 2',
  /** Title of the "h3" block style */
  'inputs.portable-text.style.h3': 'Nadpis 3',
  /** Title of the "h4" block style */
  'inputs.portable-text.style.h4': 'Nadpis 4',
  /** Title of the "h5" block style */
  'inputs.portable-text.style.h5': 'Nadpis 5',
  /** Title of the "h6" block style */
  'inputs.portable-text.style.h6': 'Nadpis 6',
  /** Title shown when multiple blocks of varying styles is selected */
  'inputs.portable-text.style.multiple': 'Více možností',
  /** Title of fallback when no style is given for a block */
  'inputs.portable-text.style.none': 'Bez stylu',
  /** Title of the "normal" block style */
  'inputs.portable-text.style.normal': 'Normální',
  /** Title of the "quote" block style */
  'inputs.portable-text.style.quote': 'Citace',
  /** Label for the table lane that appends a column */
  'inputs.portable-text.table.add-column': 'Přidat sloupec na konec',
  /** Label for the table lane that appends a row */
  'inputs.portable-text.table.add-row': 'Přidat řádek na konec',
  /** Aria label for a table column's drag/select handle */
  'inputs.portable-text.table.column-handle': 'Úchyt sloupce',
  /** Label for the trash chip that deletes the selected column */
  'inputs.portable-text.table.delete-column': 'Smazat sloupec',
  /** Label for the trash chip that deletes the selected row */
  'inputs.portable-text.table.delete-row': 'Smazat řádek',
  /** Label for the table menu item that deletes the table */
  'inputs.portable-text.table.delete-table': 'Smazat tabulku',
  /** Label for the table menu's header row toggle */
  'inputs.portable-text.table.header-row': 'Záhlaví řádku',
  /** Aria label for the dots that insert a row or column at a boundary */
  'inputs.portable-text.table.insert-here': 'Vložit zde',
  /** Aria label for the table menu button */
  'inputs.portable-text.table.menu-aria-label': 'Možnosti tabulky',
  /** Aria label for a table row's drag/select handle */
  'inputs.portable-text.table.row-handle': 'Úchyt řádku',
  /** Label for the table menu item that selects the whole table */
  'inputs.portable-text.table.select-table': 'Vybrat tabulku',
  /** Tooltip on text whose annotation type is not defined in the schema */
  'inputs.portable-text.unknown-value.annotation': 'Anotace není definována ve schématu: {{name}}',
  /** Tooltip on a block whose list type is not defined in the schema */
  'inputs.portable-text.unknown-value.list-item':
    'Typ seznamu není definován ve schématu: {{name}}',
  /** Tooltip on text carrying a mark that is not defined in the schema */
  'inputs.portable-text.unknown-value.mark': 'Značka není definována ve schématu: {{name}}',
  /** Tooltip on a block whose style is not defined in the schema */
  'inputs.portable-text.unknown-value.style': 'Styl není definován ve schématu: {{name}}',
  /** Label for action to clear the current value of the reference field */
  'inputs.reference.action.clear': 'Vymazat',
  /** Label for action to copy the current item (used within arrays) */
  'inputs.reference.action.copy': 'Kopírovat',
  /** Label for action to create a new document from the reference input */
  'inputs.reference.action.create-new-document': 'Vytvořit nový',
  /** Label for action to create a new document from the reference input, when there are multiple templates or document types to choose from */
  'inputs.reference.action.create-new-document-select': 'Vytvořit nový…',
  /** Label for action to duplicate the current item to a new item (used within arrays) */
  'inputs.reference.action.duplicate': 'Duplikovat',
  /** Label for action that opens the referenced document in a new tab */
  'inputs.reference.action.open-in-new-tab': 'Otevřít v novém tabu',
  /** Label for action to remove the reference from an array */
  'inputs.reference.action.remove': 'Odstranit',
  /** Label for action to replace the current value of the field */
  'inputs.reference.action.replace': 'Nahradit',
  /** Label for action to cancel a previously initiated replace action  */
  'inputs.reference.action.replace-cancel': 'Zrušit nahrazení',
  /** The cross-dataset reference field currently has a reference, but the feature has been disabled since it was created. This explains what can/cannot be done in its current state. */
  'inputs.reference.cross-dataset.feature-disabled-actions':
    'Stále můžete vymazat stávající odkaz v tomto poli, ale dokud je funkce zakázána, nemůže být změněn na jiný dokument.',
  /** A cross-dataset reference field exists but the feature has been disabled. A <DocumentationLink> component is available. */
  'inputs.reference.cross-dataset.feature-disabled-description':
    'Tato funkce byla zakázána. Přečtěte si, jak ji povolit, v <DocumentationLink>dokumentaci</DocumentationLink>.',
  /** Title for a warning telling the user that the current project does not have the "cross dataset references" feature */
  'inputs.reference.cross-dataset.feature-unavailable-title':
    'Nedostupná funkce: Odkaz mezi datasetem',
  /** The cross-dataset reference points to a document with an invalid type  */
  'inputs.reference.cross-dataset.invalid-type':
    'Odkazovaný dokument je neplatného typu ({{typeName}}) <JsonValue/>',
  /** The referenced document will open in a new tab (due to external studio) */
  'inputs.reference.document-opens-in-new-tab': 'Tento dokument se otevře v novém tabu',
  /** Error title for when the document is unavailable (for any possible reason) */
  'inputs.reference.error.document-unavailable-title': 'Dokument není dostupný',
  /** Error title for when the referenced document failed to be loaded */
  'inputs.reference.error.failed-to-load-document-title':
    'Nepodařilo se načíst odkazovaný dokument',
  /** Error title for when the reference search returned a document that is not an allowed type for the field */
  'inputs.reference.error.invalid-search-result-type-title':
    'Vyhledávání vrátilo typ, který není platný pro tento odkaz: "{{returnedType}}"',
  /** Error description for when the document referenced is not one of the types declared as allowed target types in schema */
  'inputs.reference.error.invalid-type-description':
    'Odkazovaný dokument (<code>{{documentId}}</code>) je typu <code>{{actualType}}</code>. Podle schématu mohou být odkazované dokumenty pouze typu <AllowedTypes />.',
  /** Error title for when the document referenced is not one of the types declared as allowed target types in schema */
  'inputs.reference.error.invalid-type-title': 'Dokument neplatného typu',
  /** Error description for when the user does not have permissions to read the referenced document */
  'inputs.reference.error.missing-read-permissions-description':
    'Odkazovaný dokument nebylo možné přistupovat kvůli nedostatečným oprávněním',
  /** Error title for when the user does not have permissions to read the referenced document */
  'inputs.reference.error.missing-read-permissions-title': 'Nedostatečná oprávnění',
  /** Error description for when the current reference value points to a document that does not exist (on weak references) */
  'inputs.reference.error.nonexistent-document-description':
    'Odkazovaný dokument neexistuje (ID: <code>{{documentId}}</code>). Můžete buď odstranit odkaz, nebo jej nahradit jiným dokumentem.',
  /** Error title for when the current reference value points to a document that does not exist (on weak references) */
  'inputs.reference.error.nonexistent-document-title': 'Nenalezeno',
  /** Label for button that clears the reference when it points to a document that does not exist (on weak references) */
  'inputs.reference.error.nonexistent-document.clear-button-label': 'Vymazat',
  /** Error title for when the search for a reference failed. Note that the message sent by the backend may not be localized. */
  'inputs.reference.error.search-failed-title': 'Vyhledávání odkazu selhalo',
  /** Label for when the GDR points to an invalid type  */
  'inputs.reference.global.invalid-type': 'Odkazovaný dokument je neplatného typu ({{typeName}})',
  /** Alternative text for the image shown in cross-dataset reference input */
  'inputs.reference.image-preview-alt-text': 'Náhled obrázku odkazovaného dokumentu',
  /** Description for alert shown when a reference in a live-edit document is marked as being weak, the referenced document exists, AND the reference is supposed to be have been strengthened on publish */
  'inputs.reference.incomplete-reference.finalize-action-description':
    '<strong>{{referencedDocument}}</strong> je publikován a tento odkaz by nyní měl být finalizován.',
  /** Title for alert shown when a reference in a live-edit document is marked as being weak, the referenced document exists, AND the reference is supposed to be have been strengthened on publish */
  'inputs.reference.incomplete-reference.finalize-action-title': 'Finalizovat odkaz',
  /** Description for alert shown when a reference in a live-edit document points to a document that exists and has been published, but the reference is still marked as weak */
  'inputs.reference.incomplete-reference.strengthen-action-description':
    '<strong>{{referencedDocument}}</strong> je publikován a tento odkaz by nyní měl být převeden na silný odkaz.',
  /** Title for alert shown when a reference in a live-edit document points to a document that exists and has been published, but the reference is still marked as weak */
  'inputs.reference.incomplete-reference.strengthen-action-title': 'Převést na silný odkaz',
  /** Label for button that triggers the action that strengthen a reference */
  'inputs.reference.incomplete-reference.strengthen-button-label': 'Převést na silnou referenci',
  /** Label for button that triggers a retry attempt for reference metadata  */
  'inputs.reference.metadata-error.retry-button-label': 'Zkusit znovu',
  /** Title for alert shown when reference metadata fails to be loaded */
  'inputs.reference.metadata-error.title': 'Nelze načíst metadata reference',
  /** Message shown when no documents were found that matched the given search string */
  'inputs.reference.no-results-for-query': 'Žádné výsledky pro <strong>“{{searchTerm}}”</strong>',
  /** Text for tooltip showing when a document was edited, using relative time (eg "how long ago was it edited?") */
  'inputs.reference.preview.edited-at-time': 'Editováno <RelativeTime/>',
  /** Accessibility label for icon indicating that document does _not_ have any unpublished changes */
  'inputs.reference.preview.has-no-unpublished-changes-aria-label': 'Žádné nezveřejněné úpravy',
  /** Accessibility label for icon indicating that document has unpublished changes */
  'inputs.reference.preview.has-unpublished-changes-aria-label': 'Editováno',
  /** Accessibility label for icon indicating that document does _not_ have a published version */
  'inputs.reference.preview.is-not-published-aria-label': 'Nezveřejněno',
  /** Accessibility label for icon indicating that document has a published version */
  'inputs.reference.preview.is-published-aria-label': 'Zveřejněno',
  /** Text for tooltip indicating that a document has no unpublished edits */
  'inputs.reference.preview.no-unpublished-edits': 'Žádné nezveřejněné úpravy',
  /** Text for tooltip indicating that a document has not yet been published */
  'inputs.reference.preview.not-published': 'Nezveřejněno',
  /** Text for tooltip showing when a document was published, using relative time (eg "how long ago was it published?") */
  'inputs.reference.preview.published-at-time': 'Zveřejněno <RelativeTime/>',
  /** The referenced document no longer exist and might have been deleted (for weak references) */
  'inputs.reference.referenced-document-does-not-exist':
    'Referencovaný dokument již neexistuje a mohl být smazán (ID dokumentu: <code>{{documentId}}</code>).',
  /** The referenced document could not be displayed to the user because of insufficient permissions */
  'inputs.reference.referenced-document-insufficient-permissions':
    'K referencovanému dokumentu nelze přistoupit kvůli nedostatečným oprávněním',
  /** Label for when the reference input is resolving the initial value for an item */
  'inputs.reference.resolving-initial-value': 'Řešení počáteční hodnoty…',
  /** Placeholder shown in a reference input with no current value */
  'inputs.reference.search-placeholder': 'Začněte psát pro vyhledávání',
  /** Explanation of the consequences of leaving the reference as strong instead of weak */
  'inputs.reference.strength-mismatch.is-strong-consquences':
    'Nebude možné smazat referencovaný dokument bez prvního odstranění této reference nebo jejího převedení na slabou.',
  /** Description for alert shown when a reference is supposed to be weak, but the actual value is strong */
  'inputs.reference.strength-mismatch.is-strong-description':
    'Tato reference je <em>silná</em>, ale podle aktuálního schématu by měla být <em>slabá</em>.',
  /** Explanation of the consequences of leaving the reference as weak instead of strong */
  'inputs.reference.strength-mismatch.is-weak-consquences':
    'To umožňuje smazat referencovaný dokument bez prvního smazání této reference, což zanechá toto pole odkazující na neexistující dokument.',
  /** Description for alert shown when a reference is supposed to be strong, but the actual value is weak */
  'inputs.reference.strength-mismatch.is-weak-description':
    'Tato reference je <em>slabá</em>, ale podle aktuálního schématu by měla být <em>silná</em>.',
  /** Label for button that triggers the action that strengthens a reference on strength mismatch */
  'inputs.reference.strength-mismatch.strengthen-button-label': 'Převést na silnou referenci',
  /** Title for alert shown when a reference is supposed to be weak/strong, but the actual value is the opposite of what it is supposed to be */
  'inputs.reference.strength-mismatch.title': 'Nesoulad síly reference',
  /** Label for button that triggers the action that weakens a reference on strength mismatch */
  'inputs.reference.strength-mismatch.weaken-button-label': 'Převést na slabou referenci',
  /** Label for action to clear the current value of the select field */
  'inputs.select.action.clear': 'Vymazat',
  /** Action message for generating the slug */
  'inputs.slug.action.generate': 'Vygenerovat',
  /** Loading message for when the input is actively generating a slug */
  'inputs.slug.action.generating': 'Generování…',
  /** Error message for when the source to generate a slug from is missing */
  'inputs.slug.error.missing-source':
    'Zdroj chybí. Zkontrolujte zdroj u typu {{schemaType}} ve schématu',
  /** Placeholder for an empty tag input */
  'inputs.tags.placeholder': 'Zadejte štítek a stiskněte ENTER…',
  /** Placeholder for an empty tag input on touch devices */
  'inputs.tags.placeholder_touch': 'Zadejte štítek…',
  /** Convert to `{{targetType}}` */
  'inputs.untyped-value.convert-button.text': 'Převést na <code>{{targetType}}</code>',
  /** Encountered an object value without a <code>_type</code> property. */
  'inputs.untyped-value.description':
    'Narazil jsem na objektovou hodnotu bez vlastnosti <code>_type</code>.',
  /** Either remove the <code>name</code> property of the object declaration, or set <code>_type</code> property on items. */
  'inputs.untyped-value.details.description':
    'Buď odstraňte vlastnost <code>name</code> z deklarace objektu, nebo nastavte vlastnost <code>_type</code> na položkách.',
  /** Current value (<code>object</code>): */
  'inputs.untyped-value.details.json-dump-prefix': 'Aktuální hodnota (<code>object</code>):',
  /** The following types are valid here according to schema: */
  'inputs.untyped-value.details.multi-type-description':
    'Podle schématu jsou zde platné následující typy:',
  /** Developer info */
  'inputs.untyped-value.details.title': 'Informace pro vývojáře',
  /** Property value missing <code>_type</code> */
  'inputs.untyped-value.title': 'Chybí vlastnost hodnoty <code>_type</code>',
  /** Unset value */
  'inputs.untyped-value.unset-item-button.text': 'Zrušit hodnotu',
  /** Select video */
  'inputs.video.select-dialog.title': 'Vyberte video pro "{{targetTitle}}"',

  /** The fallback explanation if no context is provided */
  'insufficient-permissions-message.not-authorized-explanation':
    'Nemáte oprávnění přistupovat k této funkci.',
  /** The explanation when unable to create any document at all */
  'insufficient-permissions-message.not-authorized-explanation_create-any-document':
    'Nemáte oprávnění vytvořit dokument.',
  /** The explanation when unable to create a particular document */
  'insufficient-permissions-message.not-authorized-explanation_create-document':
    'Nemáte oprávnění vytvořit tento dokument.',
  /** The explanation when unable to create a particular type of document */
  'insufficient-permissions-message.not-authorized-explanation_create-document-type':
    'Nemáte oprávnění vytvořit tento typ dokumentu.',
  /** The explanation when unable to create a new reference in a document */
  'insufficient-permissions-message.not-authorized-explanation_create-new-reference':
    'Nemáte oprávnění vytvořit novou referenci.',
  /** The explanation when unable to delete a particular document */
  'insufficient-permissions-message.not-authorized-explanation_delete-document':
    'Nemáte oprávnění smazat tento dokument.',
  /** The explanation when unable to delete a schedule on scheduled publishing */
  'insufficient-permissions-message.not-authorized-explanation_delete-schedules':
    'Nemáte oprávnění mazat plány.',
  /** The explanation when unable to discard changes in a particular document */
  'insufficient-permissions-message.not-authorized-explanation_discard-changes':
    'Nemáte oprávnění zahodit změny v tomto dokumentu.',
  /** The explanation when unable to duplicate a particular document */
  'insufficient-permissions-message.not-authorized-explanation_duplicate-document':
    'Nemáte oprávnění duplikovat tento dokument.',
  /** The explanation when unable to edit a schedule on scheduled publishing */
  'insufficient-permissions-message.not-authorized-explanation_edit-schedules':
    'Nemáte oprávnění upravovat plány.',
  /** The explanation when unable to execute a schedule on scheduled publishing */
  'insufficient-permissions-message.not-authorized-explanation_execute-schedules':
    'Nemáte oprávnění spouštět plány.',
  /** The explanation when unable to publish a particular document */
  'insufficient-permissions-message.not-authorized-explanation_publish-document':
    'Nemáte oprávnění publikovat tento dokument.',
  /** The explanation when unable to unpublish a particular document */
  'insufficient-permissions-message.not-authorized-explanation_unpublish-document':
    'Nemáte oprávnění zrušit publikaci tohoto dokumentu.',
  /** Appears after the not-authorized message. Lists the current roles. */
  'insufficient-permissions-message.roles': 'Vaše role: <Roles/>',
  /** The title for the insufficient permissions message component */
  'insufficient-permissions-message.title': 'Nedostatečná oprávnění',

  /** Body of the logged-out banner shown above the login form for an unknown reason */
  'login.logged-out.generic': 'Vaše relace již není platná. Přihlaste se prosím znovu.',
  /** Body of the logged-out banner shown above the login form when the session expired */
  'login.logged-out.session-expired': 'Vaše relace vypršela. Přihlaste se prosím znovu.',
  /** Title of the banner shown above the login form after the studio logs the user out */
  'login.logged-out.title': 'Byli jste odhlášeni',
  /** Shown above the authorization server's reason when it refused the sign-in */
  'login.oauth.authorization-failed': 'Přihlášení se nezdařilo',
  /** Reference below the reason the sign-in was refused, with the OAuth error code the authorization server returned (eg `invalid_target`) */
  'login.oauth.error-code': 'Kód chyby: {{code}}',
  /** Shown in place of the authorization server's reason when it refused to sign in to the workspace's project (`invalid_target`) */
  'login.oauth.invalid-target-hint':
    'Tento účet nemá k tomuto projektu přístup, nebo projekt nepovoluje přihlášení přes toto Studio. Přihlaste se pomocí jiného účtu nebo kontaktujte správce projektu.',
  /** Button on the login screen of a Studio that signs in with OAuth */
  'login.oauth.sign-in': 'Přihlásit se přes Sanity',
  /** Shown above the reason when the Studio could not start signing in with OAuth */
  'login.oauth.sign-in-failed': 'Přihlášení se nepodařilo zahájit',
  /** Heading on the login screen of a Studio that signs in with OAuth */
  'login.oauth.title': 'Pro pokračování se přihlaste',

  /** Unexpected error: `{{error}}` */
  'member-field-error.unexpected-error': 'Neočekávaná chyba: {{error}}',

  /** Message shown in the releases and variants menus when the filter matches nothing. `{{filter}}` is the query. */
  'navbar.filter.no-matches': 'Nic neodpovídá „{{filter}}“',
  /** Default option label when no variant is selected. */
  'navbar.variant.default': 'Výchozí',
  /** Placeholder for the variant filter input in the dropdown. */
  'navbar.variant.filter-placeholder': 'Hledat definice variant…',
  /** New audience option label for the menu item dropdown in the variants selection menu. */
  'navbar.variant.menu.new-audience': 'Nové publikum',
  /** View all option label for the menu item dropdown in the variants selection menu. */
  'navbar.variant.menu.view-all': 'Zobrazit všechny definice variant',
  /** Tooltip for the link that opens an audience's page from the variants selection menu. */
  'navbar.variant.menu.view-variant': 'Zobrazit publikum',
  /** Accessible label for the link that opens an audience's page from the variants selection menu. */
  'navbar.variant.menu.view-variant-aria-label': 'Zobrazit publikum {{title}}',

  /** Text shown in warning when browser is using HTTP1 to communicate with the Sanity API */
  'network-check.slow-protocol-warning.description':
    'Váš prohlížeč používá zastaralý HTTP protokol pro komunikaci se Sanity. To může vést k výraznému snížení výkonu.',
  /** Text for link that takes the user to the Sanity documentation to learn more about the HTTP1 issue */
  'network-check.slow-protocol-warning.learn-more-button.text': 'Zjistit více',
  /** Tooltip for the link that takes the user to the Sanity documentation about the HTTP1 issue */
  'network-check.slow-protocol-warning.learn-more-button.tooltip':
    'Otevře dokumentaci Sanity na nové kartě',
  /** Text for link that takes the user to the Sanity documentation to learn more about the HTTP1 issue */
  'network-check.slow-protocol-warning.snooze-button.text': 'Znovu nezobrazovat v této relaci',
  /** Title text for the warning dialog when browser is using HTTP1 to communicate with the Sanity API */
  'network-check.slow-protocol-warning.title': 'Máte zapnutou ruční brzdu',

  /** Button label for "Create new document" button */
  'new-document.button': 'Vytvořit',
  /**
   * Tooltip message displayed when hovering/activating the "Create new document" action,
   * when there are templates/types available for creation
   */
  'new-document.create-new-document-label': 'Nový dokument…',
  /** Placeholder for the "filter" input within the new document menu */
  'new-document.filter-placeholder': 'Filtr',
  /** Loading indicator text within the new document menu */
  'new-document.loading': 'Načítání…',
  /** Accessibility label for the list displaying options in the new document menu */
  'new-document.new-document-aria-label': 'Nový dokument',
  /** Message for when there are no document type options in the new document menu */
  'new-document.no-document-types-found': 'Nenalezeny žádné typy dokumentů',
  /**
   * Tooltip message displayed when hovering/activating the "Create new document" action,
   * when there are no templates/types to create from
   */
  'new-document.no-document-types-label': 'Žádné typy dokumentů',
  /** Message for when no results are found for a specific search query in the new document menu */
  'new-document.no-results': 'Pro <strong>{{searchQuery}}</strong> nebyly nalezeny žádné výsledky',
  /** Aria label for the button that opens the "Create new document" popover/dialog */
  'new-document.open-dialog-aria-label': 'Vytvořit nový dokument',
  /** Title for "Create new document" dialog */
  'new-document.title': 'Vytvořit nový dokument',

  /** @deprecated Label for button that will make the browser reload when users' studio version is out-of-date */
  'package-version.new-package-available.reload-button': 'Klikněte pro obnovení',
  /** @deprecated Title of the alert for studio users when packages in their studio are out-of-date */
  'package-version.new-package-available.title': 'Sanity Studio je připraveno k aktualizaci!',

  /** Accessible name and tooltip for the button that clears the selected global perspective */
  'perspective.action.clear': 'Zrušit výběr',

  /** Label for action to invite members to the current studio project */
  'presence.action.manage-members': 'Spravovat členy',
  /** Accessibility label for presence menu button */
  'presence.aria-label': 'Kdo je zde',
  /** Message description for when no one else is currently present */
  'presence.no-one-else-description':
    'Pozvěte lidi do projektu, abyste viděli jejich online status.',
  /** Message title for when no one else is currently present */
  'presence.no-one-else-title': 'Nikdo další zde není',
  /** Message for when a user is not in a document (displayed in the global presence menu) */
  'presence.not-in-a-document': 'Není v dokumentu',
  /** Tooltip content text for presence menu button */
  'presence.tooltip-content': 'Kdo je zde',
  /** Tooltip text for document previews when one user is editing the document in a release */
  'presence.tooltip.one':
    '{{displayName}} právě upravuje tento dokument ve vydání „{{releaseTitle}}“',
  /** Tooltip text for document previews when one user is editing a published or draft document */
  'presence.tooltip.one-without-release': '{{displayName}} právě upravuje tento dokument',
  /** Tooltip text for document previews when multiple users are editing the document */
  'presence.tooltip.other': undefined, // '{{count}} people are editing this document right now'
  /** Release title used in the document preview presence tooltip when the release has no title */
  'presence.tooltip.untitled-release': 'Bez názvu',

  /** Fallback title shown when a preview does not provide a title */
  'preview.default.title-fallback': 'Bez názvu',
  /** Fallback preview value for types that have "no value" (eg null, undefined) */
  'preview.fallback.no-value': '(žádná hodnota)',
  /** Alternative text for image being shown while image is being uploaded, in previews */
  'preview.image.file-is-being-uploaded.alt-text': 'Obrázek, který se právě nahrává',

  /** Compact relative time in the past, in days, eg "3 days ago" (plural) */
  'relative-time.compact.days-ago_few': undefined, // '{{count}} days ago'
  /** Compact relative time in the past, in days, eg "3 days ago" (plural) */
  'relative-time.compact.days-ago_many': undefined, // '{{count}} days ago'
  /** Compact relative time in the past, in days, eg "3 days ago" (singular) */
  'relative-time.compact.days-ago_one': 'před {{count}} dnem',
  /** Compact relative time in the past, in days, eg "3 days ago" (plural) */
  'relative-time.compact.days-ago_other': 'před {{count}} dny',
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
  'relative-time.just-now': 'právě teď',

  /** Action message to add document to new release */
  'release.action.add-to-new-release': 'Přidat do vydání',
  /** Action message to add document to release */
  'release.action.add-to-release': 'Přidat do {{title}}',
  /** Tooltip message for document that is already added to release */
  'release.action.already-exists-in-release': 'Dokument již existuje ve vydání',
  /** Action message for when document is already in release  */
  'release.action.already-in-release': 'Již ve vydání {{title}}',
  /** Action message for when you click to view all versions you can copy the current document to */
  'release.action.copy-to': 'Kopírovat verzi do',
  /** Action message for creating new releases */
  'release.action.create-new': 'Nové vydání',
  /** Description for toast when version creation failed */
  'release.action.create-version.failure': 'Nepodařilo se vytvořit verzi',
  /** Action message for deleting a scheduled publish */
  'release.action.delete-schedule': 'Smazat plán',
  /** Action message for when document is already in release  */
  'release.action.discard-version': 'Zahodit verzi',
  /** Description for toast when version discarding failed */
  'release.action.discard-version.failure': 'Nepodařilo se zahodit verzi',
  /** Tooltip/label for the action that opens the release edit dialog on the detail page */
  'release.action.edit-details': 'Upravit podrobnosti',
  /** Action message for editing the schedule of a scheduled publish */
  'release.action.edit-schedule': 'Upravit plán',
  /** Action message for when a new release is created off an existing version, draft or published document */
  'release.action.new-release': 'Nové vydání',
  /** Explanation provided when releases can't be created because the workspace release limit has been reached */
  'release.action.new-release.limit-reached': undefined, // 'This workspace is limited to {{count}} release'
  'release.action.new-release.limit-reached_few': undefined, // 'This workspace is limited to {{count}} releases'
  'release.action.new-release.limit-reached_many': undefined, // 'This workspace is limited to {{count}} releases'
  'release.action.new-release.limit-reached_other':
    'Tento pracovní prostor je omezen na {{count}} vydání',
  /** Action message for pausing a scheduled draft so it can be edited */
  'release.action.pause-to-edit': 'Pozastavit pro úpravy',
  /** Tooltip message for not having permissions for creating new releases */
  'release.action.permission.error': 'Nemáte oprávnění k provedení této akce',
  /** Action message for running a scheduled draft immediately */
  'release.action.publish-now': 'Publikovat nyní',
  /** Error message description for when a version is reverted from being unpublished */
  'release.action.revert-unpublish-version.failure.description':
    'Zkuste to prosím znovu nebo zkontrolujte své připojení. Dokument bude při vydání stále odpublikován.',
  /** Error message title for when a version is reverted from being unpublished */
  'release.action.revert-unpublish-version.failure.title':
    'Nepodařilo se zrušit nastavení odpublikování při vydání.',
  /** Action message description for when a version is reverted from being unpublished */
  'release.action.revert-unpublish-version.success.description':
    'Nyní můžete tuto verzi upravovat.',
  /** Action message title for when a version is reverted from being unpublished */
  'release.action.revert-unpublish-version.success.title':
    'Nastavení odpublikování při vydání bylo úspěšně zrušeno.',
  /** Action message for scheduling a paused draft */
  'release.action.schedule-publish': 'Naplánovat publikaci',
  /** Error message for when a version is set to be unpublished */
  'release.action.unpublish-version.failure':
    'Nepodařilo se nastavit verzi jako nepublikovanou ve vydání',
  /** Action message for when a version is set to be unpublished successfully */
  'release.action.unpublish-version.success':
    'Úspěšně nastaveno <strong>{{title}}</strong> jako nepublikované ve vydání',
  /** Action message for when the view release is pressed */
  'release.action.view-release': 'Zobrazit vydání',
  /** Action message for when the view scheduled drafts is pressed */
  'release.action.view-scheduled-drafts': 'Zobrazit naplánované koncepty',
  /** Label for banner when release is scheduled */
  'release.banner.scheduled-for-publishing-on': 'Naplánováno k publikování dne {{date}}',
  /** Label for button to show other variants in the document perspective list */
  'release.chip.button.other-variants_few': undefined, // '+{{count}} variants'
  /** Label for button to show other variants in the document perspective list */
  'release.chip.button.other-variants_many': undefined, // '+{{count}} variants'
  /** Label for button to show other variants in the document perspective list */
  'release.chip.button.other-variants_one': '+{{count}} varianta',
  /** Label for button to show other variants in the document perspective list */
  'release.chip.button.other-variants_other': '+{{count}} variant',
  /** Label for button to show other versions in the document perspective list */
  'release.chip.button.other-versions_few': undefined, // '+{{count}} versions'
  /** Label for button to show other versions in the document perspective list */
  'release.chip.button.other-versions_many': undefined, // '+{{count}} versions'
  /** Label for button to show other versions in the document perspective list*/
  'release.chip.button.other-versions_one': '+{{count}} verze',
  /** Label for button to show other versions in the document perspective list */
  'release.chip.button.other-versions_other': '+{{count}} verzí',
  /** Label for Draft chip in document header */
  'release.chip.draft': 'Koncept',
  /** Label for Draft chip in global header */
  'release.chip.global.drafts': 'Koncepty',
  /** Label for Published chip in document header */
  'release.chip.published': 'Publikováno',
  /** Label for tooltip in chip when document is in an archived release */
  'release.chip.tooltip.archived': 'Toto vydání je archivováno a nelze jej upravovat.',
  /** Label for tooltip in chip with the created date */
  'release.chip.tooltip.created-date': 'Vytvořeno {{date}}',
  /** Label for tooltip in draft chip when it's a live edit document */
  'release.chip.tooltip.draft-disabled.live-edit':
    'Tento dokument je v režimu živé úpravy, koncepty jsou zakázány',
  /** Label for tooltip in chip with the lasted edited date */
  'release.chip.tooltip.edited-date': 'Upraveno {{date}}',
  /** Label for tooltip in chip when document is intended for a future release that hasn't been scheduled */
  'release.chip.tooltip.intended-for-date': 'Určeno pro {{date}}',
  /** Label for tooltip in chip when there is no recent draft edits */
  'release.chip.tooltip.no-edits': 'Žádné úpravy',
  /** Label for tooltip in chip when document isn't published */
  'release.chip.tooltip.not-published': 'Nepublikováno',
  'release.chip.tooltip.other-variants_few': undefined, // '{{count}} variants'
  'release.chip.tooltip.other-variants_many': undefined, // '{{count}} variants'
  'release.chip.tooltip.other-variants_one': 'Jedna varianta',
  'release.chip.tooltip.other-variants_other': '{{count}} variant',
  'release.chip.tooltip.other-versions_few': undefined, // '{{count}} additional versions outside of releases'
  'release.chip.tooltip.other-versions_many': undefined, // '{{count}} additional versions outside of releases'
  'release.chip.tooltip.other-versions_one': 'Jedna další verze mimo vydání',
  'release.chip.tooltip.other-versions_other': '{{count}} dalších verzí mimo vydání',
  /** Label for tooltip in chip with the published date */
  'release.chip.tooltip.published-date': 'Publikováno {{date}}',
  /** Label for tooltip in chip when document is in a release that has been scheduled */
  'release.chip.tooltip.scheduled-for-date': 'Naplánováno na {{date}}',
  /** Label for tooltip in scheduled chip without a known date */
  'release.chip.tooltip.unknown-date': 'Neznámé datum',
  /** Label for tooltip on deleted release */
  'release.deleted-tooltip': 'Toto vydání bylo smazáno',
  /** Title for copying version to a new release dialog */
  'release.dialog.copy-to-release.title': 'Kopírovat verzi do nového vydání',
  /** Title for action create a release */
  'release.dialog.create.confirm': 'Vytvořit vydání',
  /** Title for creating releases dialog */
  'release.dialog.create.title': 'Nové vydání',
  /** Body text when deleting scheduled draft and draft is already up to date */
  'release.dialog.delete-schedule-draft.body-already-current':
    'Smazat tento naplánovaný koncept? Váš koncept je již aktuální.',
  /** Body text when deleting scheduled draft and changes will be saved to draft */
  'release.dialog.delete-schedule-draft.body-will-save-to-draft':
    'Smazat tento naplánovaný koncept? Vaše změny budou uloženy do konceptu.',
  /** Body text when deleting scheduled draft with checkbox shown for user choice */
  'release.dialog.delete-schedule-draft.body-with-choice': 'Smazat tento naplánovaný koncept?',
  /** Confirm button text for deleting a scheduled draft */
  'release.dialog.delete-schedule-draft.confirm': 'Ano, smazat plán',
  /** Checkbox label for copying scheduled draft to draft before deletion */
  'release.dialog.delete-schedule-draft.copy-checkbox':
    'Zachovejte mé naplánované změny kopírováním do konceptu (doporučeno)',
  /** Explanation text shown when scheduled draft has different changes than current draft */
  'release.dialog.delete-schedule-draft.different-changes-explanation':
    'Váš naplánovaný koncept má odlišné změny než váš aktuální koncept.',
  /** Header for the dialog confirming deletion of a scheduled draft */
  'release.dialog.delete-schedule-draft.header': 'Smazat naplánovaný koncept',
  /** Explanation text shown when the current draft could not be read */
  'release.dialog.delete-schedule-draft.unresolved-draft-explanation':
    'Váš aktuální koncept se nepodařilo načíst. Zkopírováním naplánovaných změn jej přepíšete.',
  /** Explanation text shown when the scheduled draft could not be read */
  'release.dialog.delete-schedule-draft.unresolved-scheduled-draft-explanation':
    'Váš naplánovaný koncept se nepodařilo načíst. Jeho zkopírováním můžete přepsat svůj koncept nesprávným obsahem.',
  /** Body text for change schedule dialog */
  'release.dialog.edit-schedule.body': 'Vyberte nové datum a čas pro naplánované publikování.',
  /** Confirm button text for change schedule dialog */
  'release.dialog.edit-schedule.confirm': 'Aktualizovat plán',
  /** Header for change schedule dialog */
  'release.dialog.edit-schedule.header': 'Změnit plán',
  /** Label for the save action in the edit release dialog */
  'release.dialog.edit.confirm': 'Uložit',
  /** Field label for the release description in the edit release dialog */
  'release.dialog.edit.description-label': 'Popis',
  /** Title for the edit release dialog */
  'release.dialog.edit.title': 'Upravit release',
  /** Field label for the release title in the edit release dialog */
  'release.dialog.edit.title-label': 'Název',
  /** Body text for the dialog confirming running a scheduled draft immediately */
  'release.dialog.publish-scheduled-draft.body':
    'Jste si jisti, že chcete okamžitě publikovat tento naplánovaný koncept?',
  /** Confirm button text for running a scheduled draft immediately */
  'release.dialog.publish-scheduled-draft.confirm': 'Ano, spustit nyní',
  /** Header for the dialog confirming running a scheduled draft immediately */
  'release.dialog.publish-scheduled-draft.header': 'Publikovat koncept nyní',
  /** Label for description in tooltip to explain release types */
  'release.dialog.tooltip.description':
    'Slouží pouze k plánování, náhledům a upozorněním na případné konflikty mezi dokumenty. Nastavením času zde své vydání nenaplánujete. Jakmile budou všechny dokumenty připravené, budete vydání stále muset spustit nebo naplánovat.',
  /** Label for noting that a release time is not final */
  'release.dialog.tooltip.note': 'Vždy to můžete později změnit.',
  /** Title for tooltip to explain release time */
  'release.dialog.tooltip.title': 'Přibližný čas vydání',
  /** The placeholder text when the release doesn't have a description */
  'release.form.placeholder-describe-release': 'Popište vydání…',
  /** Tooltip for button to hide release visibility */
  'release.layer.hide': 'Skrýt vydání',
  /** Label for the release menu */
  'release.menu.label': 'Menu vydání',
  /** Menu item label for scheduled drafts */
  'release.menu.scheduled-drafts': 'Zobrazit naplánované koncepty',
  /** Menu item label for scheduled drafts, in the releases menu of a studio with the variants beta */
  'release.menu.scheduled-drafts-variants': 'Zobrazit naplánované koncepty',
  /** Tooltip for the release menu */
  'release.menu.tooltip': 'Akce',
  /** Menu item label for viewing content releases */
  'release.menu.view-releases': 'Zobrazit vydání obsahu',
  /** Menu item label for viewing content releases, in the releases menu of a studio with the variants beta */
  'release.menu.view-releases-variants': 'Zobrazit obsahová vydání',
  /** Label above a release's title in the navbar perspective chip's tooltip */
  'release.navbar.chip-label.release': 'Vydání',
  /** Label above "Drafts" or "Published" in the navbar perspective chip's tooltip */
  'release.navbar.chip-label.version': 'Verze',
  /** Label for draft perspective in navbar */
  'release.navbar.drafts': 'Koncepty',
  /** Placeholder for the releases perspective filter. */
  'release.navbar.filter-placeholder': 'Najít verzi nebo vydání',
  /** Placeholder for the perspective filter in a studio with content releases off, where the menu lists no releases. */
  'release.navbar.filter-placeholder-no-releases': 'Hledat verze…',
  /** Placeholder for the releases perspective filter in a studio with the variants beta. */
  'release.navbar.filter-placeholder-variants': 'Hledat verze a vydání…',
  /** Accessible name for the chevron that opens the releases menu */
  'release.navbar.open-releases': 'Otevřít vydání',
  /** Label for published releases in navbar */
  'release.navbar.published': 'Publikováno',
  /** Tooltip for releases navigation in navbar */
  'release.navbar.tooltip': 'Zobrazit plánování',
  /** Accessible label for the link that opens a release's page from the global perspective menu */
  'release.navbar.view-release-aria-label': 'Zobrazit vydání {{title}}',
  /** The placeholder text when the release doesn't have a title */
  'release.placeholder-untitled-release': 'Nepojmenované vydání',
  /** Description for warning that the published schedule time is in the past */
  'release.schedule-dialog.publish-date-in-past-warning':
    'Naplánujte toto vydání na budoucí čas a datum.',
  /** Label for date picker when scheduling a release */
  'release.schedule-dialog.select-publish-date-label': 'Publikovat dne',
  /** The toast description that will be shown when the user has a release perspective which is now archived */
  'release.toast.archived-release.description': 'Toto vydání bylo odepnuto',
  /** The toast title that will be shown when the user has a release perspective which is now archived */
  'release.toast.archived-release.title': "Vydání '{{title}}' bylo archivováno",
  /** The toast title that will be shown the creating a release fails */
  'release.toast.create-release-error.title': 'Nepodařilo se vytvořit vydání',
  /** Error toast for deleting a scheduled draft */
  'release.toast.delete-schedule-draft.error':
    'Nepodařilo se smazat dokument naplánovaného konceptu <strong>{{title}}</strong>: {{error}}',
  /** Success toast for deleting a scheduled draft */
  'release.toast.delete-schedule-draft.success':
    'Dokument naplánovaného konceptu <strong>{{title}}</strong> byl smazán.',
  /** The toast title shown when saving edits to a release's details fails */
  'release.toast.edit-release-error.title': 'Uložení podrobností release se nezdařilo',
  /** The toast title that will be shown when the user has a release perspective which is now deleted
   * @deprecated – no longer needed
   * */
  'release.toast.not-found-release.title': "Vydání '{{title}}' nebylo nalezeno",
  /** Error toast for pausing a scheduled draft */
  'release.toast.pause-scheduled-draft.error':
    'Nepodařilo se pozastavit naplánovaný koncept dokumentu <strong>{{title}}</strong>: {{error}}',
  /** Error toast for running a scheduled publish immediately */
  'release.toast.publish-scheduled-draft.error':
    'Nepodařilo se publikovat naplánovaný koncept dokumentu <strong>{{title}}</strong>: {{error}}',
  /** Success toast for running a scheduled publish immediately */
  'release.toast.publish-scheduled-draft.success':
    'Naplánovaný koncept dokumentu <strong>{{title}}</strong> byl publikován.',
  /** The toast description that will be shown when the user has a release perspective which is now published */
  'release.toast.published-release.description': 'Toto vydání bylo odepnuto',
  /** The toast title that will be shown when the user has a release perspective which is now published */
  'release.toast.published-release.title': "Vydání '{{title}}' bylo publikováno",
  /** The toast title shown when a link selects a release in a studio with content releases off. `{{name}}` is the release id from the link */
  'release.toast.releases-off-perspective.title':
    'Vydání jsou v tomto studiu vypnutá, proto se tento odkaz otevře bez svého vydání',
  /** Error toast for rescheduling a draft */
  'release.toast.reschedule-scheduled-draft.error':
    'Nepodařilo se přeplánovat naplánovaný koncept dokumentu <strong>{{title}}</strong>: {{error}}',
  /** Success toast for rescheduling a draft */
  'release.toast.reschedule-scheduled-draft.success':
    'Naplánovaný koncept dokumentu <strong>{{title}}</strong> byl přeplánován.',
  /** Error toast for scheduling a paused draft */
  'release.toast.schedule-publish.error': 'Nepodařilo se naplánovat koncept: {{error}}',
  /** Success toast for scheduling a paused draft */
  'release.toast.schedule-publish.success': 'Koncept byl úspěšně naplánován',
  /** The toast title that will be shown when the user has a scheduled draft perspective which is now published */
  'release.toast.scheduled-draft-published.title': 'Naplánovaný koncept byl publikován',
  /** Label for when a version of a document has already been added to the release */
  'release.tooltip.already-added': 'Verze tohoto dokumentu již byla přidána',
  /** Label for when a release is scheduled / scheduling and a user can't add a document version to it */
  'release.tooltip.locked':
    'Toto vydání bylo naplánováno. Zrušte plánování, abyste mohli přidat další dokumenty.',
  /** Label for the release type 'as soon as possible' */
  'release.type.asap': 'Co nejdříve',
  /** Label for the release type 'at time', meaning it's a release with a scheduled date */
  'release.type.scheduled': 'V určený čas',
  /** Label for the release type 'undecided' */
  'release.type.undecided': 'Nerozhodnuto',
  /** Tooltip for the dropdown to show all versions of document */
  'release.version-list.tooltip': 'Zobrazit všechny verze dokumentu',

  /** Button text for contacting support in the releases misconfiguration dialog */
  'releases.upsell.misconfiguration.contact-support': 'Kontaktovat podporu',
  /** Header for the releases misconfiguration dialog */
  'releases.upsell.misconfiguration.header': 'Problém s konfigurací vydání obsahu',
  /** Message shown in the releases misconfiguration dialog */
  'releases.upsell.misconfiguration.message':
    'Vydání obsahu jsou pro váš projekt povolena, ale zdá se, že existuje problém s konfigurací limitů vydání. Prosím, kontaktujte podporu, aby byla vaše vydání obsahu správně nakonfigurována.',

  /** Confirm button text for the schedule publish dialog */
  'schedule-publish-dialog.confirm': 'Naplánovat',
  /** Description for the schedule publish dialog */
  'schedule-publish-dialog.description': 'Vyberte, kdy má být tento dokument publikován.',
  /** Header for the schedule publish dialog */
  'schedule-publish-dialog.header': 'Naplánovat koncept k publikaci',

  /** Title for a scheduled draft release */
  'scheduled-drafts.release.title': 'Naplánovaná publikace',

  /** Label for the dataset of the workspace whose schema failed to compile */
  'schema-errors.location.dataset': 'Dataset',
  /** Label for the project ID of the workspace whose schema failed to compile */
  'schema-errors.location.project-id': 'ID projektu',
  /** Label for the source within the workspace whose schema failed to compile
   * @deprecated no longer in use
   */
  'schema-errors.location.source': 'Zdroj',
  /** Title for the section naming the workspace whose schema failed to compile */
  'schema-errors.location.title': 'Místo chyby',
  /** Label for the workspace whose schema failed to compile */
  'schema-errors.location.workspace': 'Pracovní prostor',
  /** Title for the schema errors screen */
  'schema-errors.title': 'Chyby schématu',

  /** Accessibility label to open search action when the search would go fullscreen (eg on narrower screens) */
  'search.action-open-aria-label': 'Otevřít vyhledávání',
  /** Action label for adding a search filter */
  'search.action.add-filter': 'Přidat filtr',
  /** Action label for clearing search filters */
  'search.action.clear-filters': 'Vymazat filtry',
  /** Label for action to clear recent searches */
  'search.action.clear-recent-searches': 'Vymazat nedávná vyhledávání',
  /** Accessibility label for action to clear all currently applied document type filters */
  'search.action.clear-type-filters-aria-label': 'Vymazat zaškrtnuté filtry',
  /** Label for action to clear all currently applied document type filters */
  'search.action.clear-type-filters-label': 'Vymazat',
  /** Accessibility label for when the search is full screen (on narrow screens) and you want to close the search */
  'search.action.close-search-aria-label': 'Zavřít vyhledávání',
  /** Accessibility label for filtering by document type */
  'search.action.filter-by-document-type-aria-label': 'Filtrovat podle typu dokumentu',
  /** Accessibility action label for removing an already applied search filter */
  'search.action.remove-filter-aria-label': 'Odstranit filtr',
  /**
   * Text displayed when either no document type(s) have been selected, or we need a fallback,
   * eg "Search for all types".
   */
  'search.action.search-all-types': 'Vyhledat všechny dokumenty',
  /**
   * Text displayed when we are able to determine one or more document types that will be used for
   * searching, and can fit within the space assigned by the design.
   */
  'search.action.search-specific-types': 'Hledat {{types, list}}',
  /**
   * Text displayed when we are able to determine one or more document types that will be used for
   * searching, but cannot list them all within the space assigned by the design, so we need an
   * additional "and X more" suffix. Allows using pluralization suffixes, eg `_one`, `_other` etc.
   */
  'search.action.search-specific-types-truncated': undefined, // 'Search for {{types, list}} +{{count}} more'
  /** Dialog title for action to select an asset of unknown type */
  'search.action.select-asset': 'Vybrat prostředek',
  /** Dialog title for action to select a file asset */
  'search.action.select-asset_file': 'Vybrat soubor',
  /** Dialog title for action to select an image asset */
  'search.action.select-asset_image': 'Vybrat obrázek',
  /** Accessibility label for when the search is full screen (on narrow screens) and you want to hide filters */
  'search.action.toggle-filters-aria-label_hide': 'Skrýt filtry',
  /** Accessibility label for when the search is full screen (on narrow screens) and you want to show filters */
  'search.action.toggle-filters-aria-label_show': 'Zobrazit filtry',
  /** Label for when the search is full screen (on narrow screens) and you want to hide filters */
  'search.action.toggle-filters-label_hide': 'Skrýt filtry',
  /** Label for when the search is full screen (on narrow screens) and you want to show filters */
  'search.action.toggle-filters-label_show': 'Zobrazit filtry',
  /** Tooltip text for the global search button */
  'search.button.tooltip': 'Hledat',
  /**
   * A list of provided types (use `list` formatter preferably).
   */
  'search.document-type-list': '{{types, list}}',
  /**
   * In the context of a list of document types - no filtering selection has been done,
   * thus the default is "all types".
   */
  'search.document-type-list-all-types': 'Všechny typy',
  /**
   * A list of provided types that has been truncated - more types are included but not displayed,
   * thus we need to indicate that there are more. Allows using pluralization suffixes,
   * eg `_one`, `_other` etc.
   */
  'search.document-type-list-truncated': undefined, // '{{types, list}} +{{count}} more'
  /** Accessibility label for list displaying the available document types */
  'search.document-types-aria-label': 'Typy dokumentů',
  /** Label for when no document types matching the filter are found */
  'search.document-types-no-matches-found': 'Žádné shody pro {{filter}}',
  /** Description for error when a filter cannot be displayed, describes that you should check the schema */
  'search.error.display-filter-description':
    'To může naznačovat neplatné možnosti definované ve vašem schématu.',
  /** Title for error when a filter cannot be displayed (mainly a developer-oriented error) */
  'search.error.display-filter-title': 'Při zobrazování tohoto filtru došlo k chybě.',
  /** Description for error when no valid asset source is found, describes that you should check the the current studio config */
  'search.error.no-valid-asset-source-check-config-description':
    'Ujistěte se, že je povoleno ve vašem konfiguračním souboru studia.',
  /** Description for error when no valid asset source is found, describes that only the default asset is supported */
  'search.error.no-valid-asset-source-only-default-description':
    'V současné době je podporován pouze výchozí zdroj prostředků.',
  /** Title for error when no valid asset sources found */
  'search.error.no-valid-asset-source-title': 'Nenalezeny žádné platné zdroje prostředků.',
  /** Helpful description for when search returned an error that we are not able to describe in detail */
  'search.error.unspecified-error-help-description':
    'Zkuste to prosím znovu nebo zkontrolujte své připojení',
  /** Title label for when search returned an error that we are not able to describe in detail */
  'search.error.unspecified-error-title': 'Při hledání se něco pokazilo',
  /**
   * Label for "All fields", a label that appears above the list of available fields when filtering.
   * If one or more document type has been chosen as filter, this label is replaced with a group of
   * fields per selected document type
   */
  'search.filter-all-fields-header': 'Všechna pole',
  /** Label for the action of changing from one file to a different file in asset search filter */
  'search.filter-asset-change_file': 'Změnit soubor',
  /** Label for the action of changing from one image to a different image in asset search filter */
  'search.filter-asset-change_image': 'Změnit obrázek',
  /** Label for the action of clearing the currently selected asset in an image/file filter */
  'search.filter-asset-clear': 'Vymazat',
  /** Label for the action of selecting a file in asset search filter */
  'search.filter-asset-select_file': 'Vybrat soubor',
  /** Label for the action of selecting an image in asset search filter */
  'search.filter-asset-select_image': 'Vybrat obrázek',
  /** Label for boolean filter - false */
  'search.filter-boolean-false': 'Nepravda',
  /** Label for boolean filter - true */
  'search.filter-boolean-true': 'Pravda',
  /** Accessibility label for list that lets you filter fields by title, when adding a new filter in search */
  'search.filter-by-title-aria-label': 'Filtrovat podle názvu',
  /** Accessibility label for date filter input */
  'search.filter-date-aria-label': 'Datum',
  /** Accessibility label for selecting end date on the date range search filter */
  'search.filter-date-range-end-date-aria-label': 'Datum konce',
  /** Accessibility label for selecting start date on the date range search filter */
  'search.filter-date-range-start-date-aria-label': 'Datum začátku',
  /**
   * Label for "Days"/"Months"/"Years" when selecting it as unit in "X days ago" search filter.
   * Capitalized, as it would be listed in a dropdown.
   */
  'search.filter-date-unit_days': 'Dny',
  'search.filter-date-unit_months': 'Měsíce',
  'search.filter-date-unit_years': 'Roky',
  /** Accessibility label for selecting the unit (day/month/year) when adding "X days ago" search filter */
  'search.filter-date-unit-aria-label': 'Vyberte jednotku',
  /** Accessibility label for the input value (days/months/years) when adding "X days ago" search filter */
  'search.filter-date-value-aria-label': 'Hodnota jednotky',
  /** Label for "field description" shown in tooltip when navigating list of possible fields to filter */
  'search.filter-field-tooltip-description': 'Popis pole',
  /** Label for "field name" shown in tooltip when navigating list of possible fields to filter */
  'search.filter-field-tooltip-name': 'Název pole',
  /** Label for "Used in document types", a list of the document types a field appears in. Shown in tooltip when navigating list of possible fields to filter */
  'search.filter-field-tooltip-used-in-document-types': 'Použito v typech dokumentů',
  /** Label for when no fields/filters are found for the given term */
  'search.filter-no-matches-found': 'Pro {{filter}} nebyly nalezeny žádné shody',
  /** Placeholder value for maximum numeric value filter */
  'search.filter-number-max-value-placeholder': 'Maximální hodnota',
  /** Placeholder value for minimum numeric value filter */
  'search.filter-number-min-value-placeholder': 'Minimální hodnota',
  /** Placeholder value for the number filter */
  'search.filter-number-value-placeholder': 'Hodnota',
  /** Placeholder for the "Filter" input, when narrowing possible fields/filters */
  'search.filter-placeholder': 'Filtr',
  /** Label for the action of clearing the currently selected document in a reference filter */
  'search.filter-reference-clear': 'Vymazat',
  /**
   * Label for "shared fields", a label that appears above a list of fields that all filtered types
   * have in common, when adding a new filter. For instance, if "book" and "employee" both have a
   * "title" field, this field would be listed under "shared fields".
   * */
  'search.filter-shared-fields-header': 'Sdílená pole',
  /** Placeholder value for the string filter */
  'search.filter-string-value-placeholder': 'Hodnota',
  /** Label/placeholder prompting user to select one of the predefined, allowed values for a string field */
  'search.filter-string-value-select-predefined-value': 'Vyberte…',
  /** Accessibility label for the "Filters" list, that is shown when using "Add filter" in search (plural) */
  'search.filters-aria-label_few': undefined, // 'Filters'
  /** Accessibility label for the "Filters" list, that is shown when using "Add filter" in search (plural) */
  'search.filters-aria-label_many': undefined, // 'Filters'
  /** Accessibility label for the "Filters" list, that is shown when using "Add filter" in search (singular) */
  'search.filters-aria-label_one': 'Filtr',
  /** Accessibility label for the "Filters" list, that is shown when using "Add filter" in search (plural) */
  'search.filters-aria-label_other': 'Filtry',
  /** Label for instructions on how to use the search - displayed when no recent searches are available */
  'search.instructions': 'Použijte <ControlsIcon/> pro upřesnění vašeho hledání',
  /** Helpful description for when no search results are found */
  'search.no-results-help-description': 'Zkuste jiné klíčové slovo nebo upravte vaše filtry',
  /** Title label for when no search results are found */
  'search.no-results-title': 'Nebyly nalezeny žádné výsledky',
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
    '<Field/> <Operator>má</Operator> <Value>{{count}} položku</Value>',
  'search.operator.array-count-equal.description_other':
    '<Field/> <Operator>má</Operator> <Value>{{count}} položek</Value>',
  'search.operator.array-count-equal.name': 'množství je',
  'search.operator.array-count-gt.description_few': undefined, // '<Field/> <Operator>has ></Operator> <Value>{{count}} items</Value>'
  'search.operator.array-count-gt.description_many': undefined, // '<Field/> <Operator>has ></Operator> <Value>{{count}} items</Value>'
  'search.operator.array-count-gt.description_one':
    '<Field/> <Operator>má ></Operator> <Value>{{count}} položku</Value>',
  'search.operator.array-count-gt.description_other':
    '<Field/> <Operator>má ></Operator> <Value>{{count}} položek</Value>',
  'search.operator.array-count-gt.name': 'množství větší než',
  'search.operator.array-count-gte.description_few': undefined, // '<Field/> <Operator>has ≥</Operator> <Value>{{count}} items</Value>'
  'search.operator.array-count-gte.description_many': undefined, // '<Field/> <Operator>has ≥</Operator> <Value>{{count}} items</Value>'
  'search.operator.array-count-gte.description_one':
    '<Field/> <Operator>má ≥</Operator> <Value>{{count}} položku</Value>',
  'search.operator.array-count-gte.description_other':
    '<Field/> <Operator>má ≥</Operator> <Value>{{count}} položek</Value>',
  'search.operator.array-count-gte.name': 'množství větší než nebo rovno',
  'search.operator.array-count-lt.description_few': undefined, // '<Field/> <Operator>has <</Operator> <Value>{{count}} items</Value>'
  'search.operator.array-count-lt.description_many': undefined, // '<Field/> <Operator>has <</Operator> <Value>{{count}} items</Value>'
  'search.operator.array-count-lt.description_one':
    '<Field/> <Operator>má <</Operator> <Value>{{count}} položku</Value>',
  'search.operator.array-count-lt.description_other':
    '<Field/> <Operator>má <</Operator> <Value>{{count}} položek</Value>',
  'search.operator.array-count-lt.name': 'množství menší než',
  'search.operator.array-count-lte.description_few': undefined, // '<Field/> <Operator>has ≤</Operator> <Value>{{count}} items</Value>'
  'search.operator.array-count-lte.description_many': undefined, // '<Field/> <Operator>has ≤</Operator> <Value>{{count}} items</Value>'
  'search.operator.array-count-lte.description_one':
    '<Field/> <Operator>má ≤</Operator> <Value>{{count}} položku</Value>',
  'search.operator.array-count-lte.description_other':
    '<Field/> <Operator>má ≤</Operator> <Value>{{count}} položek</Value>',
  'search.operator.array-count-lte.name': 'množství menší než nebo rovno',
  'search.operator.array-count-not-equal.description_few': undefined, // '<Field/> <Operator>does not have</Operator> <Value>{{count}} items</Value>'
  'search.operator.array-count-not-equal.description_many': undefined, // '<Field/> <Operator>does not have</Operator> <Value>{{count}} items</Value>'
  'search.operator.array-count-not-equal.description_one':
    '<Field/> <Operator>nemá</Operator> <Value>{{count}} položku</Value>',
  'search.operator.array-count-not-equal.description_other':
    '<Field/> <Operator>nemá</Operator> <Value>{{count}} položek</Value>',
  'search.operator.array-count-not-equal.name': 'množství není',
  /**
   * Array should have a count within the range of given filter values.
   * Gets passed `{{from}}` and `{{to}}` values.
   **/
  'search.operator.array-count-range.description':
    '<Field/> <Operator>má mezi</Operator> <Value>{{from}} → {{to}} položkami</Value>',
  'search.operator.array-count-range.name': 'množství je mezi',
  'search.operator.array-list-includes.description':
    '<Field/> <Operator>obsahuje</Operator> <Value>{{value}}</Value>',
  'search.operator.array-list-includes.name': 'obsahuje',
  'search.operator.array-list-not-includes.description':
    '<Field/> <Operator>neobsahuje</Operator> <Value>{{value}}</Value>',
  'search.operator.array-list-not-includes.name': 'neobsahuje',
  'search.operator.array-reference-includes.description':
    '<Field/> <Operator>obsahuje</Operator> <Value>{{value}}</Value>',
  'search.operator.array-reference-includes.name': 'obsahuje',
  'search.operator.array-reference-not-includes.description':
    '<Field/> <Operator>neobsahuje</Operator> <Value>{{value}}</Value>',
  'search.operator.array-reference-not-includes.name': 'neobsahuje',
  'search.operator.asset-file-equal.description':
    '<Field/> <Operator>je</Operator> <Value>{{value}}</Value>',
  'search.operator.asset-file-equal.name': 'je',
  'search.operator.asset-file-not-equal.description':
    '<Field/> <Operator>není</Operator> <Value>{{value}}</Value>',
  'search.operator.asset-file-not-equal.name': 'není',
  'search.operator.asset-image-equal.description':
    '<Field/> <Operator>je</Operator> <Value>{{value}}</Value>',
  'search.operator.asset-image-equal.name': 'je',
  'search.operator.asset-image-not-equal.description':
    '<Field/> <Operator>není</Operator> <Value>{{value}}</Value>',
  'search.operator.asset-image-not-equal.name': 'není',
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
    '<Field/> <Operator>je po</Operator> <Value>{{value}}</Value>',
  'search.operator.date-after.name': 'po',
  'search.operator.date-before.description':
    '<Field/> <Operator>je před</Operator> <Value>{{value}}</Value>',
  'search.operator.date-before.name': 'před',
  'search.operator.date-equal.description':
    '<Field/> <Operator>je</Operator> <Value>{{value}}</Value>',
  'search.operator.date-equal.name': 'je',
  'search.operator.date-last.description':
    '<Field/> <Operator>je v posledních</Operator> <Value>{{value}}</Value>',
  'search.operator.date-last.name': 'poslední',
  'search.operator.date-not-equal.description':
    '<Field/> <Operator>není</Operator> <Value>{{value}}</Value>',
  'search.operator.date-not-equal.name': 'není',
  'search.operator.date-range.description': '<Field/> <Operator>je mezi</Operator> <Value/>',
  'search.operator.date-range.name': 'je mezi',
  'search.operator.date-time-after.description':
    '<Field/> <Operator>je po</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-after.name': 'po',
  'search.operator.date-time-before.description':
    '<Field/> <Operator>je před</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-before.name': 'před',
  'search.operator.date-time-equal.description':
    '<Field/> <Operator>je</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-equal.name': 'je',
  'search.operator.date-time-last.description':
    '<Field/> <Operator>je v posledních</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-last.name': 'poslední',
  'search.operator.date-time-not-equal.description':
    '<Field/> <Operator>není</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-not-equal.name': 'není',
  'search.operator.date-time-range.description': '<Field/> <Operator>je mezi</Operator> <Value/>',
  'search.operator.date-time-range.name': 'je mezi',
  'search.operator.defined.description':
    '<Field/> <Operator>je</Operator> <Value>neprázdný</Value>',
  'search.operator.defined.name': 'neprázdný',
  'search.operator.not-defined.description':
    '<Field/> <Operator>je</Operator> <Value>prázdný</Value>',
  'search.operator.not-defined.name': 'prázdný',
  'search.operator.number-equal.description':
    '<Field/> <Operator>je</Operator> <Value>{{value}}</Value>',
  'search.operator.number-equal.name': 'je',
  'search.operator.number-gt.description':
    '<Field/> <Operator>></Operator> <Value>{{value}}</Value>',
  'search.operator.number-gt.name': 'větší než',
  'search.operator.number-gte.description':
    '<Field/> <Operator>≥</Operator> <Value>{{value}}</Value>',
  'search.operator.number-gte.name': 'větší nebo rovno',
  'search.operator.number-lt.description':
    '<Field/> <Operator><</Operator> <Value>{{value}}</Value>',
  'search.operator.number-lt.name': 'menší než',
  'search.operator.number-lte.description':
    '<Field/> <Operator>≤</Operator> <Value>{{value}}</Value>',
  'search.operator.number-lte.name': 'menší nebo rovno',
  'search.operator.number-not-equal.description':
    '<Field/> <Operator>není</Operator> <Value>{{value}}</Value>',
  'search.operator.number-not-equal.name': 'není',
  'search.operator.number-range.description':
    '<Field/> <Operator>je mezi</Operator> <Value>{{from}} → {{to}}</Value>',
  'search.operator.number-range.name': 'je mezi',
  'search.operator.portable-text-contains.description':
    '<Field/> <Operator>obsahuje</Operator> <Value>{{value}}</Value>',
  'search.operator.portable-text-contains.name': 'obsahuje',
  'search.operator.portable-text-equal.description':
    '<Field/> <Operator>je</Operator> <Value>{{value}}</Value>',
  'search.operator.portable-text-equal.name': 'je',
  'search.operator.portable-text-not-contains.description':
    '<Field/> <Operator>neobsahuje</Operator> <Value>{{value}}</Value>',
  'search.operator.portable-text-not-contains.name': 'neobsahuje',
  'search.operator.portable-text-not-equal.description':
    '<Field/> <Operator>není</Operator> <Value>{{value}}</Value>',
  'search.operator.portable-text-not-equal.name': 'není',
  'search.operator.reference-asset-file.description':
    '<Field/> <Operator>→</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-asset-file.name': 'soubor',
  'search.operator.reference-asset-image.description':
    '<Field/> <Operator>→</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-asset-image.name': 'obrázek',
  'search.operator.reference-document.description':
    '<Field/> <Operator>→</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-document.name': 'dokument',
  'search.operator.reference-equal.description':
    '<Field/> <Operator>je</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-equal.name': 'je',
  'search.operator.reference-not-equal.description':
    '<Field/> <Operator>není</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-not-equal.name': 'není',
  'search.operator.slug-contains.description':
    '<Field/> <Operator>obsahuje</Operator> <Value>{{value}}</Value>',
  'search.operator.slug-contains.name': 'obsahuje',
  'search.operator.slug-equal.description':
    '<Field/> <Operator>je</Operator> <Value>{{value}}</Value>',
  'search.operator.slug-equal.name': 'je',
  'search.operator.slug-not-contains.description':
    '<Field/> <Operator>neobsahuje</Operator> <Value>{{value}}</Value>',
  'search.operator.slug-not-contains.name': 'neobsahuje',
  'search.operator.slug-not-equal.description':
    '<Field/> <Operator>není</Operator> <Value>{{value}}</Value>',
  'search.operator.slug-not-equal.name': 'není',
  'search.operator.string-contains.description':
    '<Field/> <Operator>obsahuje</Operator> <Value>{{value}}</Value>',
  'search.operator.string-contains.name': 'obsahuje',
  'search.operator.string-equal.description':
    '<Field/> <Operator>je</Operator> <Value>{{value}}</Value>',
  'search.operator.string-equal.name': 'je',
  'search.operator.string-list-equal.description':
    '<Field/> <Operator>je</Operator> <Value>{{value}}</Value>',
  'search.operator.string-list-equal.name': 'je',
  'search.operator.string-list-not-equal.description':
    '<Field/> <Operator>není</Operator> <Value>{{value}}</Value>',
  'search.operator.string-list-not-equal.name': 'není',
  'search.operator.string-not-contains.description':
    '<Field/> <Operator>neobsahuje</Operator> <Value>{{value}}</Value>',
  'search.operator.string-not-contains.name': 'neobsahuje',
  'search.operator.string-not-equal.description':
    '<Field/> <Operator>není</Operator> <Value>{{value}}</Value>',
  'search.operator.string-not-equal.name': 'není',
  /** Label for the "Best match" search ordering type */
  'search.ordering.best-match-label': 'Nejlepší shoda',
  /** Label for the "Created: Oldest first" search ordering type */
  'search.ordering.created-ascending-label': 'Vytvořeno: Nejstarší první',
  /** Label for the "Created: Newest first" search ordering type */
  'search.ordering.created-descending-label': 'Vytvořeno: Nejnovější první',
  /** Label for the "Updated: Oldest first" search ordering type */
  'search.ordering.updated-ascending-label': 'Aktualizováno: Nejstarší první',
  /** Label for the "Updated: Newest first" search ordering type */
  'search.ordering.updated-descending-label': 'Aktualizováno: Nejnovější první',
  /** Placeholder text for the global search input field */
  'search.placeholder': 'Hledat',
  /** Accessibility label for the recent searches section, shown when no valid search terms has been given */
  'search.recent-searches-aria-label': 'Nedávné vyhledávání',
  /** Label/heading shown for the recent searches section */
  'search.recent-searches-label': 'Nedávné vyhledávání',
  /** Accessibility label for the search results section, shown when the user has typed valid terms */
  'search.search-results-aria-label': 'Výsledky vyhledávání',

  /** Accessibility label for the navbar status button */
  'status-button.aria-label': 'Stav konfigurace',

  'time-zone.action.search-for-timezone-placeholder': 'Hledejte město nebo časové pásmo',
  'time-zone.action.select-local-time-zone': 'Vyberte místní časové pásmo',
  'time-zone.dialog-info.content-releases':
    'Vybrané časové pásmo změní způsob, jakým jsou data reprezentována v obsahových vydáních.',
  'time-zone.dialog-info.input':
    'Vybrané časové pásmo změní způsob, jakým jsou data reprezentována pouze pro tento vstup v tomto dokumentu.',
  'time-zone.dialog-info.scheduled-publishing':
    'Vybrané časové pásmo změní způsob, jakým jsou data reprezentována v plánech.',
  'time-zone.local-time': 'místní čas',
  'time-zone.time-zone': 'Časové pásmo',
  /**
   * Tooltip content for the time zone dialog
   * @deprecated no longer in use
   */
  'time-zone.time-zone-tooltip-content-releases':
    'Zobrazování vydání v {{alternativeName}} GMT{{offset}}',
  'time-zone.time-zone-tooltip-input':
    'Zobrazování <em>{{title}}</em> v {{alternativeName}} GMT{{offset}}',
  /**
   * Tooltip content for the time zone dialog
   * @deprecated no longer in use
   */
  'time-zone.time-zone-tooltip-scheduled-publishing':
    'Zobrazování plánů v {{alternativeName}} GMT{{offset}}',

  /** Title for the changes tooltip in the history inspector*/
  'timeline.changes.title': 'Změny od',
  /** Description for error when the timeline for the given document can't be loaded */
  'timeline.error.load-document-changes-description':
    'Transakce historie dokumentu nebyly ovlivněny.',
  /** Title for error when the timeline for the given document can't be loaded */
  'timeline.error.load-document-changes-title': 'Při načítání změn dokumentu došlo k chybě.',
  /** Description for error when the timeline for the given document can't be loaded */
  'timeline.error.load-document-changes-version-description':
    'Pro zobrazení historie dokumentu povolte API událostí v konfiguraci Studia.',
  /** Title for error when the timeline for the given version document can't be loaded */
  'timeline.error.load-document-changes-version-title':
    'Historie verzí dokumentů je dostupná pouze prostřednictvím API událostí.',
  /** Error description for when the document doesn't have history */
  'timeline.error.no-document-history-description':
    'Po změně obsahu dokumentu se zde objeví verze dokumentu.',
  /** Error title for when the document doesn't have history */
  'timeline.error.no-document-history-title': 'Žádná historie dokumentu',
  /** Error prompt when revision cannot be loaded */
  'timeline.error.unable-to-load-revision': 'Nelze načíst revizi',
  /** Label for when the timeline item is the latest in the history */
  'timeline.latest': 'Nejnovější',
  /** Label for latest revision for timeline menu dropdown */
  'timeline.latest-revision': 'Poslední revize',
  /**
   * Label for latest revision for timeline menu dropdown
   * @deprecated as of `v3.47.0` `timeline.latest-revision` should be used instead. Note: _usage_ of this key is deprecated, but Studios on `< v3.47.0` still require this key to be _defined_
   * */
  'timeline.latest-version': 'Nejnovější verze',
  /** The aria-label for the list of revisions in the timeline */
  'timeline.list.aria-label': 'Revize dokumentu',
  /** Label for loading history */
  'timeline.loading-history': 'Načítání historie…',
  'timeline.no-previous-events': 'Žádné předchozí události',
  /** Label shown in review changes timeline when a document has been created */
  'timeline.operation.created': 'Vytvořeno',
  /** Label shown in review changes timeline when a document has been created, with a timestamp */
  'timeline.operation.created_timestamp': 'Vytvořeno: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document was initially created */
  'timeline.operation.created-initial': 'Vytvořeno',
  /** Label shown in review changes timeline when a document was initially created, with a timestamp */
  'timeline.operation.created-initial_timestamp': 'Vytvořeno: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document has been deleted */
  'timeline.operation.deleted': 'Smazáno',
  /** Label shown in review changes timeline when a document has been deleted, with a timestamp */
  'timeline.operation.deleted_timestamp': 'Smazáno: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a draft document has been created*/
  'timeline.operation.draft-created': 'Koncept vytvořen',
  /** Label shown in review changes timeline when a draft document has been created, with a timestamp */
  'timeline.operation.draft-created_timestamp': 'Koncept vytvořen: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a draft has been discarded */
  'timeline.operation.draft-discarded': 'Zahozený koncept',
  /** Label shown in review changes timeline when a draft has been discarded, with a timestamp */
  'timeline.operation.draft-discarded_timestamp': 'Zahozený koncept: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a draft has been edited */
  'timeline.operation.edited-draft': 'Editováno',
  /** Label shown in review changes timeline when a draft has been edited, with a timestamp */
  'timeline.operation.edited-draft_timestamp': 'Editováno: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document has been edited live */
  'timeline.operation.edited-live': 'Editováno živě',
  /** Label shown in review changes timeline when a document has been edited live, with a timestamp */
  'timeline.operation.edited-live_timestamp': 'Editováno živě: {{timestamp, datetime}}',
  /** Label shown in review changes timeline event when transactions have been deleted by retention policy */
  'timeline.operation.history-cleared': 'Smazáno zásadami uchovávání',
  /** Label shown in review changes timeline when a document was published */
  'timeline.operation.published': 'Publikováno',
  /** Label shown in review changes timeline when a document was published, with a timestamp */
  'timeline.operation.published_timestamp': 'Publikováno: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document was unpublished */
  'timeline.operation.unpublished': 'Nepublikováno',
  /** Label shown in review changes timeline when a document was unpublished, with a timestamp */
  'timeline.operation.unpublished_timestamp': 'Nepublikováno: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document version has been created */
  'timeline.operation.version-created': 'Vytvořena verze',
  /** Label shown in review changes timeline when a document version has been created, with a timestamp */
  'timeline.operation.version-created_timestamp': 'Vytvořena verze: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document version has been discarded */
  'timeline.operation.version-discarded': 'Verze zahozena',
  /** Label shown in review changes timeline when a document version has been discarded, with a timestamp */
  'timeline.operation.version-discarded_timestamp': 'Verze zahozena: {{timestamp, datetime}}',
  /**
   * Label for determining since which version the changes for timeline menu dropdown are showing.
   * Receives the time label as a parameter (`timestamp`).
   */
  'timeline.since': 'Od: {{timestamp, datetime}}',
  /** Label for missing change version for timeline menu dropdown are showing */
  'timeline.since-version-missing': 'Od: neznámá verze',

  /** Aria label for the action buttons in the PTE toolbar */
  'toolbar.portable-text.action-button-aria-label': '{{action}}',

  /** Accessibility label for the breadcrumb menu */
  'tree-editing-dialog.breadcrumbs.menu': 'Menu drobečkové navigace',
  /** Title placeholder for search input in array of objects */
  'tree-editing-dialog.search-placeholder': 'Hledat',
  /** Menu aria label for the search menu */
  'tree-editing-dialog.search.menu-label': 'Menu vyhledávání',
  /** Title label for when no search results are found on the tree of objects */
  'tree-editing-dialog.search.no-results-title': 'Nebyly nalezeny žádné výsledky',
  /** Label to close the sidebar */
  'tree-editing-dialog.sidebar.action.close': 'Zavřít postranní panel',
  /** Collapse label the menu item in the sidebar  */
  'tree-editing-dialog.sidebar.action.collapse': 'Sbalit',
  /** Label to close the dialog */
  'tree-editing-dialog.sidebar.action.done': 'Hotovo',
  /** Exapnd label the menu item in the sidebar  */
  'tree-editing-dialog.sidebar.action.expand': 'Rozbalit',
  /** Label to open the sidebar */
  'tree-editing-dialog.sidebar.action.open': 'Otevřít postranní panel',

  /** Label for action to claim a project created through unauthenticated provisioning */
  'user-menu.action.claim-project': 'Nárokovat tento projekt',
  'user-menu.action.free-trial_few': undefined, // '{{count}} days left in trial'
  'user-menu.action.free-trial_many': undefined, // '{{count}} days left in trial'
  /** Label for button showing the free trial days left */
  'user-menu.action.free-trial_one': '{{count}} den zbývá do konce zkušební doby',
  'user-menu.action.free-trial_other': '{{count}} dní zbývá do konce zkušební doby',
  /** Label for the button showed after trial ended */
  'user-menu.action.free-trial-finished': 'Přejít z bezplatné verze',
  /** Label for action to invite members to the current sanity project */
  'user-menu.action.invite-members': 'Pozvat členy',
  /** Accessibility label for action to invite members to the current sanity project */
  'user-menu.action.invite-members-aria-label': 'Pozvat členy',
  /** Label for action to manage the current sanity project */
  'user-menu.action.manage-project': 'Spravovat projekt',
  /** Accessibility label for the action to manage the current project */
  'user-menu.action.manage-project-aria-label': 'Spravovat projekt',
  /** Tooltip helper text when portable text annotation is disabled for empty block*/
  'user-menu.action.portable-text.annotation-disabled_empty-block':
    'Nelze použít {{name}} na prázdný blok',
  /** Tooltip helper text when portable text annotation is disabled for multiple blocks */
  'user-menu.action.portable-text.annotation-disabled_multiple-blocks':
    'Nelze použít {{name}} na více bloků',
  /** Label for action to sign out of the current sanity project */
  'user-menu.action.sign-out': 'Odhlásit se',
  /** Title for appearance section for the current studio (dark / light / system scheme) */
  'user-menu.appearance-title': 'Vzhled',
  /** Label for close menu button for user menu */
  'user-menu.close-menu': 'Zavřít menu',
  /** Description for using the "dark theme" in the appearance user menu */
  'user-menu.color-scheme.dark-description': 'Použít tmavý vzhled',
  /** Title for using the "dark theme" in the appearance user menu */
  'user-menu.color-scheme.dark-title': 'Tmavý',
  /** Description for using the "light theme" in the appearance user menu */
  'user-menu.color-scheme.light-description': 'Použít světlý vzhled',
  /** Title for using the "light theme" in the appearance user menu */
  'user-menu.color-scheme.light-title': 'Světlý',
  /** Description for using "system apparence" in the appearance user menu */
  'user-menu.color-scheme.system-description': 'Použít systémový vzhled',
  /** Title for using system apparence in the appearance user menu */
  'user-menu.color-scheme.system-title': 'Systém',
  /** Title for locale section for the current studio */
  'user-menu.locale-title': 'Jazyk',
  /** Label for tooltip to show which provider the currently logged in user is using */
  'user-menu.login-provider': 'Přihlášen s {{providerTitle}}',
  /** Label for open menu button for user menu */
  'user-menu.open-menu': 'Otevřít menu',

  /** Placeholder of every search field that filters variant definitions: the Variants overview and the variant creation form's picker */
  'variants.definitions.search.placeholder': 'Hledat definice variant…',
  /** In a list of variant definitions, the heading above the ones the document has a version in, with how many */
  'variants.definitions.section.of-document': undefined, // 'Variants of this document ({{count}})'
  /** In a list of variant definitions, the heading above the ones the document has no version in yet */
  'variants.definitions.section.other': 'Další varianty',

  /** Label for other users' agent bundle versions */
  'version.agent-bundle.agent-changes': 'Změny agenta',
  /** Label for the current user's agent bundle versions */
  'version.agent-bundle.proposed-changes': 'Navrhované změny',

  /**
   * Label for action to add a workspace (currently a developer-oriented action, as this will
   * lead to the documentation on workspace configuration)
   */
  'workspaces.action.add-workspace': 'Přidat pracovní prostor',
  /**
   * Label for action to choose a different workspace, in the case where you are not logged in,
   * have selected a workspace, and are faced with the authentication options for the selected
   * workspace. In other words, label for the action shown when you have reconsidered which
   * workspace to authenticate in.
   */
  'workspaces.action.choose-another-workspace': 'Vybrat jiný pracovní prostor',
  /** Label for title to switch workspace before workspaces are listed */
  'workspaces.action.switch-workspace': 'Přepnout pracovní prostor',
  /** Label for heading that indicates that you can choose your workspace */
  'workspaces.choose-your-workspace-label': 'Vyberte svůj pracovní prostor',
  /** Label for the workspace menu */
  'workspaces.select-workspace-aria-label': 'Vybrat pracovní prostor',
  /** Button label for opening the workspace switcher */
  'workspaces.select-workspace-label': 'Vybrat pracovní prostor',
  /** Tooltip for the workspace menu */
  'workspaces.select-workspace-tooltip': 'Vybrat pracovní prostor',
  /** Title for Workplaces dropdown menu */
  'workspaces.title': 'Pracovní prostory',
})
