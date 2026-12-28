import {removeUndefinedLocaleResources} from 'sanity'

export default removeUndefinedLocaleResources({
  /** "Configuration issue" header */
  'about-dialog.configuration-issue.header': 'Konfigurációs probléma észlelve',
  /** Message shown if sanity.cli.ts is missing deployment.appId */
  'about-dialog.configuration-issue.missing-appid':
    'Az automatikus frissítések engedélyezve vannak, de a <code>sanity.cli.ts</code> fájlban nincs beállítva <code>deployment.appId</code>. Ez a Stúdió a <strong>latest</strong> csatornáról frissül.',
  /** "View documentation" link for auto-updating studios */
  'about-dialog.configuration-issue.missing-appid.view-documentation': 'Dokumentáció megtekintése',
  /** "Disabled" status for auto-updates in About-dialog */
  'about-dialog.version-info.auto-updates.disabled': 'Letiltva',
  /** "Enabled" status for auto-updates in About-dialog */
  'about-dialog.version-info.auto-updates.enabled': 'Engedélyezve',
  /** @deprecated "Auto Updates" status header in About-dialog */
  'about-dialog.version-info.auto-updates.header': 'Automatikus frissítések',
  /** "How to enable" next to Disabled state for Auto updates in version info dialog */
  'about-dialog.version-info.auto-updates.how-to-enable': 'Engedélyezés',
  /** "Manage version" link text */
  'about-dialog.version-info.auto-updates.manage-version': 'Verzió kezelése',
  /** Text displayed on the "Copy to clipboard"-button after clicked */
  'about-dialog.version-info.copy-to-clipboard-button.copied-text':
    'Vágólapra másolva. Boldog beillesztést!',
  /** "Copy to Clipboard" button text for copying version details from About-dialog */
  'about-dialog.version-info.copy-to-clipboard-button.text': 'Másolás vágólapra',
  /** "Current version" header in version info dialog  */
  'about-dialog.version-info.current-version.header': 'Jelenlegi verzió',
  /** Deprecation warning in About-dialog: the running (or pinned) version is deprecated */
  'about-dialog.version-info.deprecated.current':
    'A(z) v{{version}} elavult, ezért használata nem javasolt.',
  /** Deprecation warning in About-dialog: header */
  'about-dialog.version-info.deprecated.header': 'Elavult verzió',
  /** Deprecation warning in About-dialog: what to do when the studio is auto-updating but pinned to the deprecated version */
  'about-dialog.version-info.deprecated.next-step.pinned':
    'Ez a Studio egy elavult verzióhoz van rögzítve. Válasszon másik verziót a Verzió kezelése felületen.',
  /** Deprecation warning in About-dialog: what to do when the studio is not auto-updating */
  'about-dialog.version-info.deprecated.next-step.upgrade':
    'Frissítse a sanity csomagot újabb verzióra, majd telepítse újra a Studiót.',
  /** Deprecation warning in About-dialog: link to the upgrade guide for studios that are not auto-updating */
  'about-dialog.version-info.deprecated.next-step.upgrade.learn-how':
    'Tudja meg, hogyan frissíthet',
  /** Deprecation warning in About-dialog: the reason given when the version was deprecated */
  'about-dialog.version-info.deprecated.reason': 'Ok: {{reason}}',
  /** @deprecated "How to upgrade" link text */
  'about-dialog.version-info.how-to-upgrade': 'Frissítés most',
  /** "Latest version" header in version info dialog */
  'about-dialog.version-info.latest-version.header': 'Legújabb verzió',
  /** Info text when auto updates is enabled and a new version is available */
  'about-dialog.version-info.new-auto-update-version-available': 'Új verzió elérhető',
  /** "New version" header in version info dialog - Note that this is not necessary a *higher* version compared to current:
   *  It's a new version configured for auto updates which in some cases could even be a version below current  */
  'about-dialog.version-info.new-version.text': 'Új verzió',
  /** "Reload"-button when auto updates is enabled and a new version is available */
  'about-dialog.version-info.reload': 'Újratöltés',
  /** "Reload to update"-tooltip when auto updates is enabled and a new version is available */
  'about-dialog.version-info.reload-to-update': 'Stúdió újratöltése a frissítéshez',
  /** "Deprecated" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.deprecated': 'Elavult',
  /** "Development" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.development': 'Fejlesztés',
  /** "New version available" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.new-version-available': 'Új verzió elérhető',
  /** "Prerelease" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.prerelease': 'Előzetes kiadás',
  /** "Up to date" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.up-to-date': 'Naprakész',
  /** @deprecated "Up to date" status in About-dialog */
  'about-dialog.version-info.up-to-date': 'Naprakész',
  /** "Upgrade"-button text */
  'about-dialog.version-info.update-button.text': 'Frissítés',
  /** "Upgrade"-button tooltip text */
  'about-dialog.version-info.update-button.tooltip':
    'Tudj meg többet a Sanity Studio frissítéséről',
  /** "User agent" header in About-dialog */
  'about-dialog.version-info.user-agent.header': 'Felhasználói ügynök',
  /** "View on GitHub" link from version info dialog */
  'about-dialog.version-info.view-on-github': 'Megtekintés a GitHubon',

  /** The text used in the tooltip shown in the dialog close button */
  'announcement.dialog.close': 'Bezárás',
  /** Aria label to be used in the dialog close button */
  'announcement.dialog.close-label': 'Párbeszédablak bezárása',
  /**Text to be used in the tooltip in the button in the studio announcement card */
  'announcement.floating-button.dismiss': 'Bezárás',
  /**Aria label to be used in the floating button in the studio announcement card, to dismiss the card */
  'announcement.floating-button.dismiss-label': 'Bejelentések elutasítása',
  /**Aria label to be used in the floating button in the studio announcement card */
  'announcement.floating-button.open-label': 'Bejelentések megnyitása',

  /** Menu item for deleting the asset */
  'asset-source.asset-list.menu.delete': 'Törlés',
  /** Menu item for showing where a particular asset is used */
  'asset-source.asset-list.menu.show-usage': 'Használat megjelenítése',
  /** Header in usage dialog for file assets */
  'asset-source.asset-usage-dialog.header_file': 'Fájlt használó dokumentumok',
  /** Header in usage dialog for image assets */
  'asset-source.asset-usage-dialog.header_image': 'Képet használó dokumentumok',
  /** Text shown in usage dialog when loading documents using the selected asset */
  'asset-source.asset-usage-dialog.loading': 'Betöltés…',
  /** Browse button text */
  'asset-source.browse-button.text': 'Kiválasztás',
  /** Text for cancel action in delete-asset dialog */
  'asset-source.delete-dialog.action.cancel': 'Mégse',
  /** Text for "confirm delete" action in delete-asset dialog */
  'asset-source.delete-dialog.action.delete': 'Törlés',
  /** Dialog header for delete-asset dialog when deleting a file */
  'asset-source.delete-dialog.header_file': 'Fájl törlése',
  /** Dialog header for delete-asset dialog when deleting an image */
  'asset-source.delete-dialog.header_image': 'Kép törlése',
  /** Text shown in delete dialog when loading documents using the selected asset */
  'asset-source.delete-dialog.loading': 'Betöltés…',
  /** Message confirming to delete *named* file */
  'asset-source.delete-dialog.usage-list.confirm-delete-file_named':
    'Arra készülsz, hogy töröld a(z) <strong>{{filename}}}</strong> fájlt és annak metaadatait. Biztos vagy benne?',
  /** Message confirming to delete *unnamed* file */
  'asset-source.delete-dialog.usage-list.confirm-delete-file_unnamed':
    'Arra készülsz, hogy töröld a fájlt és annak metaadatait. Biztos vagy benne?',
  /** Message confirming to delete *named* image */
  'asset-source.delete-dialog.usage-list.confirm-delete-image_named':
    'Arra készülsz, hogy töröld a(z) <strong>{{filename}}</strong> képet és annak metaadatait. Biztos vagy benne?',
  /** Message confirming to delete *unnamed* image */
  'asset-source.delete-dialog.usage-list.confirm-delete-image_unnamed':
    'Arra készülsz, hogy töröld a képet és annak metaadatait. Biztos vagy benne?',
  /** Alt text showing on image preview in delete asset dialog  */
  'asset-source.delete-dialog.usage-list.image-preview-alt': 'Kép előnézete',
  /** Warning message showing when *named* file can't be deleted because it is in use */
  'asset-source.delete-dialog.usage-list.warning-file-is-in-use_named':
    '{{filename}} nem törölhető, mert használatban van. A fájl törléséhez először el kell távolítanod minden használatát.',
  /** Warning message showing when *unnamed* file can't be deleted because it is in use */
  'asset-source.delete-dialog.usage-list.warning-file-is-in-use_unnamed':
    'Ez a fájl nem törölhető, mert használatban van. A törléshez először el kell távolítanod minden használatát.',
  /** Warning message showing when *named* image can't be deleted because it is in use */
  'asset-source.delete-dialog.usage-list.warning-image-is-in-use_named':
    '{{filename}} nem törölhető, mert használatban van. A kép törléséhez először el kell távolítanod minden használatát.',
  /** Warning message showing when *unnamed* image can't be deleted because it is in use */
  'asset-source.delete-dialog.usage-list.warning-image-is-in-use_unnamed':
    'Ez a kép nem törölhető, mert használatban van. A törléshez először el kell távolítanod minden használatát.',
  /** Text shown when the list of assets only include a specific set of types */
  'asset-source.dialog.accept-message':
    'Csak elfogadott típusú eszközök jelennek meg: <strong>{{acceptTypes}}</strong>',
  /** Select asset dialog cancel-button */
  'asset-source.dialog.button.cancel': 'Mégse',
  /** Select asset dialog select-button */
  'asset-source.dialog.button.select': 'Kiválaszt',
  /** Fallback title of the select asset dialog for files, when the input provides none */
  'asset-source.dialog.default-title_file': 'Fájl kiválasztása',
  /** Fallback title of the select asset dialog for images, when the input provides none */
  'asset-source.dialog.default-title_image': 'Kép kiválasztása',
  /** Fallback title of the select asset dialog for videos, when the input provides none */
  'asset-source.dialog.default-title_video': 'Videó kiválasztása',
  /** Keys shared between both image asset source and file asset source */
  /** Insert asset error */
  'asset-source.dialog.insert-asset-error':
    'Hiba történt az eszköz beillesztésekor. További információkért nézze meg a konzolt.',
  /** Toast title shown when the list of assets failed to load */
  'asset-source.dialog.load-error': 'Nem sikerült betölteni az eszközöket',
  /** Select asset dialog load more items */
  'asset-source.dialog.load-more': 'Több betöltése',
  /** Text shown when selecting a file but there's no files to select from
   * @deprecated no longer in use
   */
  'asset-source.dialog.no-assets_file': 'Nincsenek fájlok',
  /** Text shown when selecting an image but there's no images to select from
   * @deprecated no longer in use
   */
  'asset-source.dialog.no-assets_image': 'Nincsenek képek',
  'asset-source.file.asset-list.action.delete.disabled-cannot-delete-current-file':
    'Nem lehet törölni a jelenleg kiválasztott fájlt',
  'asset-source.file.asset-list.action.delete.text': 'Törlés',
  'asset-source.file.asset-list.action.delete.title': 'Fájl törlése',
  'asset-source.file.asset-list.action.select-file.title': 'Válassza ki a(z) {{filename}} fájlt',
  'asset-source.file.asset-list.action.show-usage.title': 'Használat megjelenítése',
  'asset-source.file.asset-list.delete-failed': 'A fájlt nem sikerült törölni',
  'asset-source.file.asset-list.delete-successful': 'A fájlt törölték',
  'asset-source.file.asset-list.header.date-added': 'Hozzáadás dátuma',
  /** File asset source */
  'asset-source.file.asset-list.header.filename': 'Fájlnév',
  'asset-source.file.asset-list.header.size': 'Méret',
  'asset-source.file.asset-list.header.type': 'Típus',
  /** Text displayed on button or menu invoking the file asset source */
  'asset-source.file.title': 'Feltöltött fájlok',
  'asset-source.image.asset-list.delete-failed': 'A képet nem sikerült törölni',
  /** Image asset source */
  'asset-source.image.asset-list.delete-successful': 'A képet törölték',
  /** Text displayed on button or menu invoking the image asset source */
  'asset-source.image.title': 'Feltöltött képek',
  /** Built in asset source usage texts */
  'asset-source.usage-list.documents-using-file_named_one':
    'Egy dokumentum használja a(z) <code>{{filename}}</code> fájlt',
  'asset-source.usage-list.documents-using-file_named_other':
    '{{count}} dokumentum használja a(z) <code>{{filename}}</code> fájlt',
  /** Text shown in usage dialog for a file asset when there are zero, one or more documents using the *named* file **/
  'asset-source.usage-list.documents-using-file_named_zero':
    'Egyetlen dokumentum sem használja a(z) <code>{{filename}}</code> fájlt',
  'asset-source.usage-list.documents-using-file_unnamed_one':
    'Egy dokumentum használja ezt a fájlt',
  'asset-source.usage-list.documents-using-file_unnamed_other':
    '{{count}} dokumentum használja ezt a fájlt',
  /** Text shown in usage dialog for a file asset when there are zero, one or more documents using the *unnamed* file **/
  'asset-source.usage-list.documents-using-file_unnamed_zero':
    'Egyetlen dokumentum sem használja ezt a fájlt',
  'asset-source.usage-list.documents-using-image_named_one':
    'Egy dokumentum használja a(z) <code>{{filename}}</code> képet',
  'asset-source.usage-list.documents-using-image_named_other':
    '{{count}} dokumentum használja a(z) <code>{{filename}}</code> képet',
  /** Text shown in usage dialog for an image asset when there are zero, one or more documents using the *named* image **/
  'asset-source.usage-list.documents-using-image_named_zero':
    'Egyetlen dokumentum sem használja a(z) <code>{{filename}}</code> képet',
  'asset-source.usage-list.documents-using-image_unnamed_one':
    'Egy dokumentum használja ezt a képet',
  'asset-source.usage-list.documents-using-image_unnamed_other':
    '{{count}} dokumentum használja ezt a képet',
  /** Text shown in usage dialog for an image asset when there are zero, one or more documents using the *unnamed* image **/
  'asset-source.usage-list.documents-using-image_unnamed_zero':
    'Egyetlen dokumentum sem használja ezt a képet',

  /** Common (all) Asset Source texts. Note that all translation keys starting with 'asset-source.' is for the built in asset source. */
  'asset-sources.common.uploader.upload-failed.description':
    'További információkért nézze meg a konzolt.',
  'asset-sources.common.uploader.upload-failed.title': 'Feltöltés sikertelen',
  /** Warning shown when an uploaded file already exists in the selected asset source */
  'asset-sources.common.warning.file-already-exist.description':
    'A forrásban található meglévő fájl használata.',
  'asset-sources.common.warning.file-already-exist.title': 'Fájl: „{{filename}}” már létezik',
  /** Menu Items for Dataset Asset Source (will be replaced with workspace name by default) */
  'asset-sources.dataset.file.title': 'Munkaterület fájlok',
  'asset-sources.dataset.image.title': 'Munkaterület képek',
  /** Accessible label for the button that closes a federated (workbench-brokered) asset source dialog */
  'asset-sources.federated.dialog.close-label': 'Párbeszédablak bezárása',
  /** Error message shown when a federated (workbench-brokered) asset source view fails to load */
  'asset-sources.federated.error.unavailable':
    'Ez az eszközforrás nem töltődött be. Zárja be a párbeszédablakot, és próbálja újra.',
  /** Error messages for the Media Library Asset Source  */
  'asset-sources.media-library.error.library-could-not-be-resolved':
    'Hiba történt a projekt Media Library-jének feloldásakor.',
  /** Error message shown when no media library has been provisioned for the current organization */
  'asset-sources.media-library.error.no-media-library-provisioned':
    'Ehhez a szervezethez nincs Media Library kiépítve.',
  /** Menu Items for Media Library Asset Source */
  'asset-sources.media-library.file.title': 'Media Library',
  'asset-sources.media-library.image.title': 'Media Library',
  /** Done button text */
  'asset-sources.media-library.open-in-source-dialog.button.done': 'Kész',
  /** Select new asset button text with target title */
  'asset-sources.media-library.open-in-source-dialog.button.select-new-asset':
    'Új eszköz kiválasztása a(z) „{{targetTitle}}” számára',
  'asset-sources.media-library.open-in-source-dialog.button.select-new-asset-fallback':
    'Új eszköz kiválasztása',
  /** Title for the open in source dialog */
  'asset-sources.media-library.open-in-source-dialog.title': 'Eszköz szerkesztése',
  /** Fallback title of the Media Library select dialog for files, when the input provides none */
  'asset-sources.media-library.select-dialog.title_file':
    'Fájl kiválasztása ehhez: {{targetTitle}}',
  /** Fallback title of the Media Library select dialog for images, when the input provides none */
  'asset-sources.media-library.select-dialog.title_image':
    'Kép kiválasztása ehhez: {{targetTitle}}',
  /** Fallback title of the Media Library select dialog for videos, when the input provides none */
  'asset-sources.media-library.select-dialog.title_video':
    'Videó kiválasztása ehhez: {{targetTitle}}',
  /** Title for the upload dialog (component mode) */
  'asset-sources.media-library.upload-dialog.title': 'Feltöltés a Media Library-ba',

  /** Banner shown on a document when the selected release has been archived */
  'banners.archived-release-banner.text':
    'A(z) „<strong>{{title}}</strong>” kiadás archiválva lett.',
  /** Label when a release has been deleted by a different user */
  'banners.deleted-bundle-banner.text': "A(z) '<strong>{{title}}</strong>' kiadás törölve lett.",

  /** Action message for navigating to next month */
  'calendar.action.go-to-next-month': 'Ugrás a következő hónapra',
  /** Action message for navigating to next year */
  'calendar.action.go-to-next-year': 'Ugrás a következő évre',
  /** Action message for navigating to previous month */
  'calendar.action.go-to-previous-month': 'Ugrás az előző hónapra',
  /** Action message for navigating to previous year */
  'calendar.action.go-to-previous-year': 'Ugrás az előző évre',
  'calendar.action.go-to-today': 'Ma',
  'calendar.action.go-to-today-aria-label': 'Ugrás a mai napra',
  'calendar.action.go-to-tomorrow': 'Holnap',
  'calendar.action.go-to-yesterday': 'Tegnap',
  /** Label for switch that controls whether or not to include time in given timestamp */
  'calendar.action.include-time-label': 'Idő hozzáadása',
  /** Action message for selecting the time */
  'calendar.action.select-time': 'Időpont kiválasztása',
  /** Action message for setting to the current time */
  'calendar.action.set-to-current-time': 'Beállítás az aktuális időre',
  /** Label for selecting an hour preset. Receives a `time` param as a string on hh:mm format and a `date` param as a Date instance denoting the preset date */
  'calendar.action.set-to-time-preset': '{{time}} ekkor: {{date, datetime}}',
  /** Aria label for button to open date picker */
  'calendar.button.aria-label': 'Naptár megnyitása',
  /** Tooltip content for button to open datetime input */
  'calendar.button.tooltip-text': 'Dátum kiválasztása',
  /** Error message displayed in calendar when entered date is not the correct format */
  'calendar.error.must-be-in-format': 'A formátumnak így kell kinéznie: {{exampleDate}}',
  /** Month name for April */
  'calendar.month-names.april': 'Április',
  /** Month name for August */
  'calendar.month-names.august': 'Augusztus',
  /** Month name for December */
  'calendar.month-names.december': 'December',
  /** Month name for February */
  'calendar.month-names.february': 'Február',
  /** Month name for January */
  'calendar.month-names.january': 'Január',
  /** Month name for July */
  'calendar.month-names.july': 'Július',
  /** Month name for June */
  'calendar.month-names.june': 'Június',
  /** Month name for March */
  'calendar.month-names.march': 'Március',
  /** Month name for May */
  'calendar.month-names.may': 'Május',
  /** Month name for November */
  'calendar.month-names.november': 'November',
  /** Month name for October */
  'calendar.month-names.october': 'Október',
  /** Month name for September */
  'calendar.month-names.september': 'Szeptember',
  /** Short weekday name for Friday */
  'calendar.weekday-names.short.friday': 'Pé',
  /** Short weekday name for Monday */
  'calendar.weekday-names.short.monday': 'Hé',
  /** Short weekday name for Saturdayday */
  'calendar.weekday-names.short.saturday': 'Szo',
  /** Short weekday name for Sunday */
  'calendar.weekday-names.short.sunday': 'Va',
  /** Short weekday name for Thursday */
  'calendar.weekday-names.short.thursday': 'Csüt',
  /** Short weekday name for Tuesday */
  'calendar.weekday-names.short.tuesday': 'Ke',
  /** Short weekday name for Wednesday */
  'calendar.weekday-names.short.wednesday': 'Sze',

  /** Label for the close button label in Review Changes pane */
  'changes.action.close-label': 'Változások áttekintésének bezárása',
  /** Cancel label for revert button prompt action */
  'changes.action.revert-all-cancel': 'Mégse',
  /** Revert all confirm label for revert button action - used on prompt button + review changes pane */
  'changes.action.revert-all-confirm': 'Mindent visszaállít',
  /** Prompt for reverting all changes in document in Review Changes pane. Includes a count of changes. */
  'changes.action.revert-all-description': undefined, // 'Are you sure you want to revert all {{count}} changes?'
  /** Prompt for confirming revert change (singular) label for field change action */
  'changes.action.revert-changes-confirm-change_one': 'Változás visszaállítása',
  /** Revert for confirming revert (plural) label for field change action */
  'changes.action.revert-changes-confirm-change_other': 'Változások visszaállítása',
  /** Prompt for reverting changes for a field change */
  'changes.action.revert-changes-description': 'Biztosan vissza akarod állítani a változásokat?',
  /** Prompt for reverting changes for a group change, eg multiple changes */
  'changes.action.revert-changes-description_one': 'Biztosan vissza akarod állítani a változást?',
  /** Label for when the action of the change was to set something that was previously empty, eg a field was given a value, an array item was added, an asset was selected or similar */
  'changes.added-label': 'Hozzáadva',
  /** Array diff: An item was added in a given position (`{{position}}`) */
  'changes.array.item-added-in-position': 'Hozzáadva a(z) {{position}} pozícióban',
  'changes.array.item-moved_down_one': 'Lemásolt {{count}} pozíciót lefelé',
  'changes.array.item-moved_down_other': 'Lemásolt {{count}} pozíciót lefelé',
  /**
   * Array diff: An item was moved within the array.
   * Receives `{{count}}` representing number of positions it moved.
   * Context is the direction of the move, either `up` or `down`.
   */
  'changes.array.item-moved_up_one': 'Mozgatva {{count}} pozícióval felfelé',
  'changes.array.item-moved_up_other': 'Mozgatva {{count}} pozícióval felfelé',
  /** Array diff: An item was removed from a given position (`{{position}}`) */
  'changes.array.item-removed-from-position': 'Eltávolítva a(z) {{position}} pozícióból',
  /** Accessibility label for the "change bar" shown when there are edits on a field-level */
  'changes.change-bar.aria-label': 'Változások áttekintése',
  /** Label for when the action of the change was _not_ an add/remove, eg a text field changed value, an image was changed from one asset to another or similar */
  'changes.changed-label': 'Megváltozott',
  /** Label and text for tooltip that indicates the authors of the changes */
  'changes.changes-by-author': 'Változtatások szerzője',
  /** Additional text shown in development mode when a diff component crashes during rendering */
  'changes.error-boundary.developer-info':
    'További információkért ellenőrizze a fejlesztői konzolt',
  /** Text shown when a diff component crashes during rendering, triggering the error boundary */
  'changes.error-boundary.title': 'Hiba történt a mező változásainak megjelenítésekor',
  'changes.error-description': 'Nem sikerült betölteni a dokumentum változásait.',
  /** Error title when changes could not be loaded */
  'changes.error-title': 'Valami hiba történt',
  /** Error message shown when the value of a field is not the expected one */
  'changes.error.incorrect-type-message':
    'Érték hiba: Az érték típusa "<code>{{actualType}}</code>", a várt típus: "<code>{{expectedType}}</code>"',
  /** File diff: Fallback title for the meta info section when there is no original filename to use  */
  'changes.file.meta-info-fallback-title': 'Cím nélkül',
  /** The base-variant mark's tooltip, before the chips naming the base variant and the compared version: "Differs from [Default] [Draft]" */
  'changes.from-base-variant.differs-from': 'Eltér ettől:',
  /** The label displayed to indicate a document's value is different to its base variant. */
  'changes.from-base-variant.label': 'Módosítva az alapváltozathoz képest',
  /** In the comparison view, the field mark's tooltip chip naming the version the field is compared with: "Differs from [Reference]" */
  'changes.from-reference.reference': 'Referencia',
  /** Image diff: Text shown in tooltip when hovering hotspot that has changed in diff view */
  'changes.image.crop-changed': 'Kivágás megváltozott',
  /** Image diff: Text shown if the previous image asset was deleted (shouldn't theoretically happen) */
  'changes.image.deleted': 'Kép törölve',
  /** Image diff: Text shown if the image failed to be loaded when previewing it */
  'changes.image.error-loading-image': 'Hiba a kép betöltésekor',
  /** Image diff: Text shown in tooltip when hovering hotspot that has changed in diff view */
  'changes.image.hotspot-changed': 'Hotspot megváltozott',
  /** Image diff: Fallback title for the meta info section when there is no original filename to use  */
  'changes.image.meta-info-fallback-title': 'Cím nélkül',
  /** Image diff: Text shown if no asset has been set for the field (but has metadata changes) */
  'changes.image.no-asset-set': 'Kép nincs beállítva',
  /** Image diff: Text shown when the from/to state has/had no image */
  'changes.image.no-image-placeholder': '(nincs kép)',
  /** Label for the "from" value in the change inspector */
  'changes.inspector.from-label': 'Eredeti',
  /** Label for the "meta" (field path, action etc) information in the change inspector */
  'changes.inspector.meta-label': 'Meta',
  /** Label for the "to" value in the change inspector */
  'changes.inspector.to-label': 'Új',
  /** Loading author of change in the differences tooltip in the review changes pane */
  'changes.loading-author': 'Betöltés…',
  /** Loading changes in Review Changes Pane */
  'changes.loading-changes': 'Változások betöltése…',
  /** Error message shown when the document revision could not be found */
  'changes.missing-since-document-error':
    'Nem található a(z) <code>{{revisionId}}</code> azonosítójú dokumentumrevízió, amelyet össze szeretne hasonlítani. <Break/> Ennek valószínűleg a csomagja előzménymegőrzési szabályzata az oka. <Break/> Kérjük, válasszon egy másik <strong>Eredeti</strong> bejegyzést.',
  /** No Changes description in the Review Changes pane */
  'changes.no-changes-description':
    'Szerkessze a dokumentumot vagy válasszon egy régebbi verziót az idővonalon, hogy megjelenjen a változások listája ebben a panelben.',
  /** No Changes title in the Review Changes pane */
  'changes.no-changes-title': 'Nincsenek változások',
  'changes.not-selectable': 'Ezt az eseményt nem lehet kiválasztani',
  /** Portable Text diff: An annotation was added */
  'changes.portable-text.annotation_added': 'Megjegyzés hozzáadva',
  /** Portable Text diff: An annotation was changed */
  'changes.portable-text.annotation_changed': 'Megjegyzés megváltozott',
  /** Portable Text diff: An annotation was removed */
  'changes.portable-text.annotation_removed': 'Megjegyzés eltávolítva',
  /** Portable Text diff: An annotation was left unchanged */
  'changes.portable-text.annotation_unchanged': 'Megjegyzés változatlan',
  /** Portable Text diff: A block changed from one style to another (eg `normal` to `h1` or similar) */
  'changes.portable-text.block-style-changed':
    'A blokk stílusa megváltozott "{{fromStyle}}"-ről "{{toStyle}}"-re',
  /** Portable Text diff: Change formatting of text (setting/unsetting marks, eg bold/italic etc) */
  'changes.portable-text.changed-formatting': 'Formázás megváltoztatva',
  /** Portable Text diff: An empty inline object is part of a change */
  'changes.portable-text.empty-inline-object': 'Üres {{inlineObjectType}}',
  /** Portable Text diff: An empty object is the result of adding/removing an annotation */
  'changes.portable-text.empty-object-annotation': 'Üres {{annotationType}}',
  /** Portable Text diff: Added a block containing no text (eg empty block) */
  'changes.portable-text.empty-text_added': 'Üres szöveg hozzáadva',
  /** Portable Text diff: Changed a block that contained no text (eg empty block) */
  'changes.portable-text.empty-text_changed': 'Üres szöveg megváltoztatva',
  /** Portable Text diff: Removed a block containing no text (eg empty block) */
  'changes.portable-text.empty-text_removed': 'Üres szöveg eltávolítva',
  /** Portable Text diff: An inline object was added */
  'changes.portable-text.inline-object_added': 'Beágyazott objektum hozzáadva',
  /** Portable Text diff: An inline object was changed */
  'changes.portable-text.inline-object_changed': 'Beágyazott objektum megváltoztatva',
  /** Portable Text diff: An inline object was removed */
  'changes.portable-text.inline-object_removed': 'Beágyazott objektum eltávolítva',
  /** Portable Text diff: An inline object was left unchanged */
  'changes.portable-text.inline-object_unchanged': 'Változatlan beágyazott objektum',
  /** Portable Text diff: Added a chunk of text */
  'changes.portable-text.text_added': 'Szöveg hozzáadva',
  /** Portable Text diff: Removed a chunk of text */
  'changes.portable-text.text_removed': 'Szöveg eltávolítva',
  /** Portable Text diff: Annotation has an unknown schema type */
  'changes.portable-text.unknown-annotation-schema-type': 'Ismeretlen sématípus',
  /** Portable Text diff: Inline object has an unknown schema type */
  'changes.portable-text.unknown-inline-object-schema-type': 'Ismeretlen sématípus',
  /** Label for when the action of the change was a removal, eg a field was cleared, an array item was removed, an asset was deselected or similar */
  'changes.removed-label': 'Eltávolítva',
  /** Same Revision Selected description in the Review Changes pane */
  'changes.same-revision-selected-description':
    'Ugyanazt a revíziót választotta ki <strong>eredetiként</strong> és <strong>újként</strong> is, kérjük, válasszon két különböző revíziót a közöttük lévő változások összehasonlításához.',
  /** Same Revision Selected title in the Review Changes pane */
  'changes.same-revision-selected-title': 'Ugyanaz a revízió lett kiválasztva',
  /** Title for the Review Changes pane */
  'changes.title': 'Változások áttekintése',
  /** Shown above raw JSON diff for document fields that are not defined in the schema */
  'changes.unknown-schema-field.description':
    'Ez a mező nincs definiálva a sémában. Az értékek JSON formátumban jelennek meg.',
  /**The title that will be shown in the badge inside the events when the item is a draft */
  'changes.versions.draft': 'Vázlat',

  /** --- Common components --- */
  /** Tooltip text for context menu buttons */
  'common.context-menu-button.tooltip': 'Több megjelenítése',
  /** Default text for dialog cancel button */
  'common.dialog.cancel-button.text': 'Mégse',
  /** Default text for dialog confirm button */
  'common.dialog.confirm-button.text': 'Megerősít',
  /** Default text in shared error text */
  'common.error': 'Hiba',
  /** Default text in shared loader text / spinner lockup */
  'common.loading': 'Betöltés',
  /** The description of the reconnecting toast, explaining why documents can't be edited */
  'common.reconnecting.toast.description':
    'A dokumentumok csak olvashatók, amíg a kapcsolat helyre nem áll.',
  /** The title of the reconnecting toast */
  'common.reconnecting.toast.title': 'Kapcsolódás kísérlete…',

  /** Tooltip when a variant has more than one condition that is not in the configured list. */
  'conditions.mismatch.multiple':
    'Ez a változat olyan feltételeket használ, amelyek már nincsenek konfigurálva. A javításhoz szerkessze a változatot.',
  /** Tooltip when a stored condition key is not in the configured list. */
  'conditions.mismatch.unknown-key':
    'A(z) „{{key}}” feltétel nem szerepel a konfigurált listában. A javításhoz szerkessze a változatot.',
  /** Tooltip when a stored condition value is not in the configured list for that key. */
  'conditions.mismatch.unknown-value':
    'A(z) „{{value}}” érték nem érvényes ehhez: „{{key}}”. A javításhoz szerkessze a változatot.',

  /** --- Configuration issues --- */
  /** Default label text on configuration issues button */
  'configuration-issues.button.label': 'Konfigurációs problémák',
  /** Tooltip displayed on configuration issues button */
  'configuration-issues.button.tooltip': 'Konfigurációs problémák találhatók',

  /** The name of Content Agent, the product. */
  'content-agent': 'Content Agent',

  /** --- Content Variants open beta feedback --- */
  /** The label and tooltip for the icons that open the Content Variants feedback dialog */
  'content-variants.feedback.action': 'Visszajelzés küldése a Sanitynek',
  /** The question in the Content Variants feedback dialog that asks how easy the feature is to use */
  'content-variants.feedback.sentiment-label':
    'Mennyire könnyű vagy nehéz dokumentumverziókat és -változatokat létrehozni és kezelni?',
  /** The title of the Content Variants feedback dialog */
  'content-variants.feedback.title':
    'Oszd meg a Sanity-vel a véleményedet a verziókról és változatokról',

  /** The fallback title for an ordering menu item if no localized titles are provided. */
  'default-menu-item.fallback-title': 'Rendezés {{title}} szerint',

  /** Title for the default ordering/SortOrder if no orderings are provided and the caption field is found */
  'default-orderings.caption': 'Rendezés felirat szerint',
  /** Title for the default ordering/SortOrder if no orderings are provided and the description field is found */
  'default-orderings.description': 'Rendezés leírás szerint',
  /** Title for the default ordering/SortOrder if no orderings are provided and the header field is found */
  'default-orderings.header': 'Rendezés fejléc szerint',
  /** Title for the default ordering/SortOrder if no orderings are provided and the heading field is found */
  'default-orderings.heading': 'Cím szerinti rendezés',
  /** Title for the default ordering/SortOrder if no orderings are provided and the label field is found */
  'default-orderings.label': 'Címke szerinti rendezés',
  /** Title for the default ordering/SortOrder if no orderings are provided and the name field is found */
  'default-orderings.name': 'Név szerinti rendezés',
  /** Title for the default ordering/SortOrder if no orderings are provided and the title field is found */
  'default-orderings.title': 'Cím szerinti rendezés',

  /** Toast shown when the command that registers a self-hosted studio is copied */
  'deploy-studio-command.copied': 'Parancs kimásolva',
  /** Button that copies the command that registers a self-hosted studio */
  'deploy-studio-command.copy': 'Parancs másolása',
  /** Toast shown when the command that registers a self-hosted studio fails to copy */
  'deploy-studio-command.copy-failed': 'A parancsot nem sikerült kimásolni',
  /** Description of the toast shown when the command that registers a self-hosted studio fails to copy */
  'deploy-studio-command.copy-failed.description':
    'Jelöld ki a parancsot, és másold ki saját kezűleg.',

  /** Menu item that opens Studio diagnostics */
  'diagnostics.menu-item': 'Diagnosztika',

  /** Label for action that closes divergence inspector */
  'divergence.action.close.label': 'Bezárás',
  /** Label for action that marks divergence as resolved */
  'divergence.action.markResolved.label': 'Figyelmen kívül hagyás',
  /** Label for action that moves inspector to the next divergence in the document */
  'divergence.action.next.label': 'Következő',
  /** Label for action that moves inspector to the previous divergence in the document */
  'divergence.action.previous.label': 'Előző',
  /** Label for action that replaces the node's value in the current version with its latest value in the upstream version */
  'divergence.action.takeFromUpstream.label': 'Másolás az alapból',
  /** Verb to describe the node's value changed */
  'divergence.effect.changed': 'megváltozott',
  /** Summary of the change that occurred */
  'divergence.effect.summary': '{{title}} {{effect}} a {{versionName}} verzióban',
  /** Description of the position of the current divergence being inspected, compared to the total count of divergences */
  'divergence.pagination': undefined, // '{{position}} of {{count}}'
  /** Label for divergence in a single node */
  'divergence.unresolved-divergence_one': 'Feloldatlan változás a {{versionName}} verzióban',
  /** Label for divergences in multiple nodes */
  'divergence.unresolved-divergence_other':
    '{{count}} feloldatlan változás a {{versionName}} verzióban',

  /** --- Document inventory --- */
  /** The label for the button that opens the document group inventory */
  'document-group-inventory.action.manage-versions': 'Verziók kezelése',
  /**
   * The label used in the feedback dialog asking how easy the document group inventory is to use
   * @deprecated no longer in use
   */
  'document-group-inventory.feedback.sentiment-label':
    'Mennyire könnyű vagy nehéz az új verziókönyvtárat használni?',
  /** The question in the version inventory's feedback dialog in a studio without Content Variants */
  'document-group-inventory.feedback.versions-sentiment-label':
    'Mennyire könnyű vagy nehéz dokumentumverziókat létrehozni és kezelni?',
  /** The title of the version inventory's feedback dialog in a studio without Content Variants */
  'document-group-inventory.feedback.versions-title':
    'Oszd meg a Sanity-vel a véleményedet a verziókról',
  /** The label for the input that filters the variants in the document group inventory */
  'document-group-inventory.filter-string.label': '{{subject}} szűrése',
  /** The title of the document group inventory panel, in its header */
  'document-group-inventory.panel-title': 'Dokumentumleltár',
  /** The document inventory title (singular) */
  'document-group-inventory.title': undefined, // '{{count}} {{subject}}'
  /** The document inventory title (plural) */
  'document-group-inventory.title_one': '{{count}} {{subject}}',
  /** The document inventory title (plural) */
  'document-group-inventory.title_other': '{{count}} {{subject}}',
  /** The label text that indicates an item in the document group inventory is currently being viewed */
  'document-group-inventory.viewing-item-label': 'megtekintés alatt',

  /** --- Document group --- */
  /** The label given to a document group's base variant */
  'document-group.base-variant': 'Minden felhasználó (Alapértelmezett)',
  /** The button in the inventory's action bar that clears the selection */
  'document-group.clear-selection': 'Kijelölés törlése',
  /** The text of the actions that open the variant creation form and confirm the creation */
  'document-group.create-variant': 'Variáns létrehozása',
  /**
   * Describes the variant creation form's picker for the version the new variant starts from
   * @deprecated no longer in use
   */
  'document-group.create-variant.base-description': 'Miből indul ki',
  /**
   * The label of the variant creation form's picker for the version the new variant starts from
   * @deprecated no longer in use
   */
  'document-group.create-variant.base-label': 'Dokumentum',
  /** An option of the variant creation form's picker for the version to start from, while Content Variants is switched on: the version's variant and the draft, release or published bundle it is in */
  'document-group.create-variant.base-option': '{{variantName}} · {{bundleName}}',
  /**
   * The default option of the variant creation form's picker for the version to start from, listed first: the version nearest to the picked variant and target, resolved when the version is created
   * @deprecated no longer in use
   */
  'document-group.create-variant.base-option-nearest': 'Legközelebbi verzió',
  /** The text of the button that closes the variant creation form without creating anything */
  'document-group.create-variant.cancel-button.text': 'Mégse',
  /**
   * The text of the button that creates the variant picked in the variant creation form
   * @deprecated no longer in use: the form's confirm button reads `document-group.create-variant`
   */
  'document-group.create-variant.confirm': 'Változat létrehozása',
  /** The header of the variant creation form. `<DocumentTitle/>` is the title of the document the variant is created for */
  'document-group.create-variant.description': '<DocumentTitle/> új változata',
  /** Placeholder of the filter input in the variant creation form's pickers */
  'document-group.create-variant.filter-placeholder': 'Keresés…',
  /** The tooltip of the info button after the "Start from" title in the variant creation form: what the new version copies */
  'document-group.create-variant.form.base-info':
    'Válassz egy másolandó verziót, majd csak azt módosítsd, aminek különbözni kell',
  /** The accessible name of the info button after the "Start from" title in the variant creation form */
  'document-group.create-variant.form.base-info-label': 'A Kiindulás ismertetése',
  /** The title of the variant creation form's picker for the version the new variant starts from */
  'document-group.create-variant.form.base-label': 'Kiindulás',
  /** The second line of the Drafts row in the variant creation form's "Add to" picker when the picked variant already has a draft, so Drafts cannot be picked */
  'document-group.create-variant.form.drafts-taken': 'Már van piszkozata',
  /** The second line of the Published row in the variant creation form's "Add to" picker (a workspace with drafts off) when the picked variant is already published, so Published cannot be picked */
  'document-group.create-variant.form.published-taken': 'Már közzé van téve',
  /** The hint of the variant creation form's picker for the draft or release, shown while nothing is picked */
  'document-group.create-variant.form.target-hint': 'Válaszd ki, hová kerüljön',
  /** The tooltip of the info button after the "Add to" title in the variant creation form: where the new version goes and when it is published */
  'document-group.create-variant.form.target-info':
    'A piszkozat vagy kiadás, amelyhez ez a verzió csatlakozik',
  /** The accessible name of the info button after the "Add to" title in the variant creation form */
  'document-group.create-variant.form.target-info-label': 'A Hozzáadás helye információ',
  /** The tooltip of the info button after the "Add to" title in a studio with content releases off */
  'document-group.create-variant.form.target-info-no-releases':
    'A piszkozat, amelyhez ez a verzió csatlakozik',
  /** The tooltip of the info button after the "Add to" title in a studio with drafts off, where the new version is published */
  'document-group.create-variant.form.target-info-published':
    'Közzétéve, vagy a kiadás, amelyhez ez a verzió csatlakozik',
  /** The tooltip of the info button after the "Add to" title in a studio with drafts and content releases off */
  'document-group.create-variant.form.target-info-published-no-releases':
    'Ez a verzió közzé van téve',
  /** The title of the variant creation form's picker for the draft or release to create the variant in */
  'document-group.create-variant.form.target-label': 'Hozzáadás helye',
  /** The hint of the variant creation form's picker for the variant definition, shown while nothing is picked */
  'document-group.create-variant.form.variant-hint': 'Válassza ki, kik láthatják',
  /** The tooltip of the info button after the "Variant" title in the variant creation form: who sees the new version */
  'document-group.create-variant.form.variant-info': 'A közönség, amelynek ez a verzió szól',
  /** The accessible name of the info button after the "Variant" title in the variant creation form */
  'document-group.create-variant.form.variant-info-label': 'A Variáns információ',
  /**
   * Describes the variant creation form's picker for the draft or release to create the variant in
   * @deprecated no longer in use
   */
  'document-group.create-variant.target-description': 'Hol található',
  /**
   * The label of the variant creation form's picker for the draft or release to create the variant in
   * @deprecated no longer in use
   */
  'document-group.create-variant.target-label': 'Cél',
  /**
   * Describes the variant creation form's picker for the variant definition to create
   * @deprecated no longer in use
   */
  'document-group.create-variant.variant-description': 'Kik látják ezt a variánst',
  /** The label of the variant creation form's picker for the variant definition to create */
  'document-group.create-variant.variant-label': 'Variáns',
  /** The text in the "Cancel" button in the confirm delete dialog that cancels the action */
  'document-group.delete.cancel-button.text': 'Mégse',
  /** Used in `document-group.delete.cdr-summary.title` */
  'document-group.delete.cdr-summary.document-count_one': '1 dokumentum',
  /** Used in `document-group.delete.cdr-summary.title` */
  'document-group.delete.cdr-summary.document-count_other': '{{count}} dokumentum',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'document-group.delete.cdr-summary.subtitle_one': 'Dataset: {{datasets}}',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'document-group.delete.cdr-summary.subtitle_other': 'Datasetek: {{datasets}}',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'document-group.delete.cdr-summary.subtitle_unavailable_one': 'Nem elérhető dataset',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'document-group.delete.cdr-summary.subtitle_unavailable_other': 'Nem elérhető datasetek',
  /** The text that appears in the title `<summary>` that includes the list of CDRs (singular) */
  'document-group.delete.cdr-summary.title_one': '{{documentCount}} egy másik datasetben',
  /** The text that appears in the title `<summary>` that includes the list of CDRs (plural) */
  'document-group.delete.cdr-summary.title_other': '{{documentCount}} {{count}} datasetben',
  /** Appears when hovering over the copy button to copy */
  'document-group.delete.cdr-table.copy-id-button.tooltip': 'Azonosító másolása a vágólapra',
  /** The header for the dataset column in the list of cross-dataset references found */
  'document-group.delete.cdr-table.dataset.label': 'Dataset',
  /** The header for the document ID column in the list of cross-dataset references found */
  'document-group.delete.cdr-table.document-id.label': 'Dokumentum azonosító',
  /** The toast title when the copy button has been clicked but copying failed */
  'document-group.delete.cdr-table.id-copied-toast.title-failed':
    'A dokumentum azonosító másolása sikertelen',
  /** The header for the project ID column in the list of cross-dataset references found */
  'document-group.delete.cdr-table.project-id.label': 'Projekt azonosító',
  /** The label given to the delete action */
  'document-group.delete.confirm-button.text': 'Törlés',
  /** The message shown after deletion fails */
  'document-group.delete.error.message':
    'Hiba történt a dokumentum törlésének kísérlete során. Ez általában azt jelenti, hogy más dokumentumok hivatkoznak rá.',
  /** Shown if there are references to other documents but the user does not have the permission to see the relevant document IDs */
  'document-group.delete.other-reference-count.title_one': '1 másik hivatkozás nem jelenik meg',
  /** Shown if there are references to other documents but the user does not have the permission to see the relevant document IDs */
  'document-group.delete.other-reference-count.title_other':
    '{{count}} másik hivatkozás nem jelenik meg',
  /** Text in the tooltip of this component if hovering over the info icon */
  'document-group.delete.other-reference-count.tooltip':
    'Ezekhez a hivatkozásokhoz nem tudjuk megjeleníteni a metaadatokat, mert hiányzik a hozzáférési token a kapcsolódó dataset-ekhez.',
  /** Appears when unable to render a document preview in the referring document list */
  'document-group.delete.preview-item.preview-unavailable.subtitle': 'Azonosító: {{documentId}}',
  /** Appears when unable to render a document preview in the referring document list */
  'document-group.delete.preview-item.preview-unavailable.title': 'Az előnézet nem érhető el',
  /** Tells the user the count of how many other referring documents there are before listing them. (singular) */
  'document-group.delete.referring-document-count.text_one':
    '1 dokumentum hivatkozik a(z) „<DocumentTitle/>" elemre',
  /** Tells the user the count of how many other referring documents there are before listing them. (plural) */
  'document-group.delete.referring-document-count.text_other':
    '{{count}} dokumentum hivatkozik a(z) „<DocumentTitle/>" elemre',
  /** Describes the list of documents that refer to the one trying to be deleted (delete) */
  'document-group.delete.referring-documents-descriptor.text':
    'Előfordulhat, hogy nem tudja törölni a(z) „<DocumentTitle/>" elemet, mert a következő dokumentumok hivatkoznak rá:',
  /** Header of the delete dialog. `count` controls pluralization; `subject` is a translated noun (see `document-group.subject.*`) (singular) */
  'document-group.delete.title_one': '{{count}} {{subject}} törlése',
  /** Header of the delete dialog. `count` controls pluralization; `subject` is a translated noun (see `document-group.subject.*`) (plural) */
  'document-group.delete.title_other': '{{count}} {{subject}} törlése',
  /** The label for the action that clears every selected variant in the document group inventory */
  'document-group.deselect-all': 'Összes kijelölésének törlése',
  /** An audience row in the versions flyout, detail: when the audience was last edited, for one that was never published ("edited 2 hr ago") */
  'document-group.flyout.audience.detail.edited': 'szerkesztve: {{date}}',
  /** An audience row in the versions flyout, detail: the unscheduled release the audience is waiting in, for one that was never published */
  'document-group.flyout.audience.detail.in-release': 'itt: {{releaseTitle}}',
  /** An audience row in the versions flyout, detail: how many other releases the audience is in (singular) */
  'document-group.flyout.audience.detail.more-releases_one': '+{{count}} kiadás',
  /** An audience row in the versions flyout, detail: how many other releases the audience is in (plural) */
  'document-group.flyout.audience.detail.more-releases_other': '+{{count}} kiadás',
  /** An audience row in the versions flyout, detail: the release the audience is waiting in has no publish time */
  'document-group.flyout.audience.detail.no-date-set': 'nincs megadva dátum',
  /** An audience row in the versions flyout, detail: the audience also has a draft, which does not go out with the scheduled release */
  'document-group.flyout.audience.detail.unpublished-edits': 'közzé nem tett módosítások',
  /** An audience row in the versions flyout, lead: the audience was never published and goes live for the first time when a scheduled release publishes. `date` is the release's publish time */
  'document-group.flyout.audience.lead.first-publish-scheduled':
    'Első közzététel ütemezve: {{date}}',
  /** An audience row in the versions flyout, lead: nothing is live for this audience yet */
  'document-group.flyout.audience.lead.not-published-yet': 'Még nincs közzétéve',
  /** An audience row in the versions flyout, lead: published, nothing pending. `date` is a relative time ("3 wk ago") */
  'document-group.flyout.audience.lead.published': 'Közzétéve: {{date}}',
  /** An audience row in the versions flyout, lead: a draft that is not published yet */
  'document-group.flyout.audience.lead.unpublished-edits': 'Közzé nem tett módosítások',
  /** An audience row in the versions flyout, lead: what is published changes when a scheduled release publishes. `date` is the release's publish time */
  'document-group.flyout.audience.lead.update-scheduled': 'Frissítés ütemezve: {{date}}',
  /** An audience row in the versions flyout, lead: a published audience has an update in a release with no publish time */
  'document-group.flyout.audience.lead.update-waiting': 'Frissítés vár itt: {{releaseTitle}}',
  /** An audience row in the versions flyout, lead: a scheduled release with this audience in it has gone out. `date` is a relative time ("2 hr ago") */
  'document-group.flyout.audience.lead.updated': 'Frissítve: {{date}}',
  /** Tooltip and accessible name of the avatars on a row of the versions flyout: one person is editing that audience */
  'document-group.flyout.avatars.one': '{{displayName}} szerkeszti',
  /** Tooltip and accessible name of the avatars on a row of the versions flyout: more than one person is editing that audience. `count` is the number of other people (singular) */
  'document-group.flyout.avatars.other_one': '{{displayName}} és még {{count}} személy szerkeszti',
  /** Tooltip and accessible name of the avatars on a row of the versions flyout: more than one person is editing that audience. `count` is the number of other people (plural) */
  'document-group.flyout.avatars.other_other':
    '{{displayName}} és még {{count}} személy szerkeszti',
  /** The count at the end of the versions flyout's last row, when the flyout lists only its first audiences: how many it does not show */
  'document-group.flyout.footer.hidden-count': undefined, // '+{{count}}'
  /** The accessible name of that count (singular) */
  'document-group.flyout.footer.hidden-count.aria-label_one': 'még {{count}}',
  /** The accessible name of that count (plural) */
  'document-group.flyout.footer.hidden-count.aria-label_other': 'még {{count}}',
  /** The last row of the versions flyout on a document list row, when the inventory has more than the flyout shows: opens the document group inventory */
  'document-group.flyout.manage-all-versions': 'Összes verzió kezelése',
  /** Accessible name of the versions flyout on a document list row */
  'document-group.flyout.title': 'Verziók',
  /** Accessible summary of a search result's or reference preview's status marks, while the document group inventory is enabled (one version) */
  'document-group.marks.label_one': '{{count}} verzió',
  /** Accessible summary of a search result's or reference preview's status marks, while the document group inventory is enabled (several versions) */
  'document-group.marks.label_other': '{{count}} verzió',
  /** The action in the header of a scheduled release's set in the inventory: opens a dialog that unschedules the release */
  'document-group.release.unschedule.action': 'Ütemezés visszavonása',
  /** The confirm button of that dialog */
  'document-group.release.unschedule.confirm': 'Kiadás ütemezésének visszavonása',
  /** The text of that dialog: unscheduling acts on every document in the release */
  'document-group.release.unschedule.description':
    'A kiadás minden dokumentumának ütemezése megszűnik, nem csak ennek az egynek. A kiadást a Kiadások oldalon ütemezheti újra.',
  /** The toast when unscheduling a release from the inventory fails. `title` is the release's title */
  'document-group.release.unschedule.error': 'Nem sikerült visszavonni a(z) {{title}} ütemezését',
  /** The title of the dialog that unschedules a release from the inventory. `title` is the release's title */
  'document-group.release.unschedule.title': 'Visszavonja a(z) {{title}} ütemezését?',
  /** The tooltip of that action */
  'document-group.release.unschedule.tooltip':
    'Az ütemezés visszavonása, hogy a kiadás verziói módosíthatók legyenek',
  /** The action in the header of a scheduled draft's set in the inventory: opens a dialog that pauses its schedule, as Studio calls unscheduling a scheduled draft */
  'document-group.scheduled-draft.pause.action': 'Szüneteltetés',
  /** The confirm button of that dialog */
  'document-group.scheduled-draft.pause.confirm': 'Ütemezés szüneteltetése',
  /** The text of that dialog: only this document is affected, and the publish date is kept */
  'document-group.scheduled-draft.pause.description':
    'Ennek a dokumentumnak az ütemezése megszűnik. A közzétételi dátum megmarad, így az Ütemezett piszkozatok oldalon újra ütemezheti.',
  /** The toast when pausing a scheduled draft from the inventory fails */
  'document-group.scheduled-draft.pause.error':
    'Nem sikerült szüneteltetni az ütemezett közzétételt',
  /** The title of the dialog that pauses a scheduled draft from the inventory */
  'document-group.scheduled-draft.pause.title': 'Szünetelteti az ütemezett közzétételt?',
  /** The tooltip of that action */
  'document-group.scheduled-draft.pause.tooltip':
    'Az ütemezés szüneteltetése, hogy a dokumentum módosítható legyen',
  /** The action in the header of a paused scheduled draft's set in the inventory: opens the schedule dialog to schedule it again */
  'document-group.scheduled-draft.schedule.action': 'Ütemezés',
  /** The toast when scheduling a paused scheduled draft from the inventory fails */
  'document-group.scheduled-draft.schedule.error': 'Nem sikerült ütemezni a közzétételt',
  /** The tooltip of that action */
  'document-group.scheduled-draft.schedule.tooltip': 'Ütemezd a dokumentum újbóli közzétételét',
  /** The tooltip of that action while the version has validation errors, which keep it from being scheduled */
  'document-group.scheduled-draft.schedule.validation-errors':
    'Az ütemezés előtt javítsd a verzió érvényesítési hibáit',
  /** The number of variants currently selected in the document group inventory */
  /** Accessible name of a group checkbox in the document group inventory, which selects every version in the group */
  'document-group.select-group': 'Összes kijelölése itt: {{name}}',
  /** Accessible name of a version's checkbox in the document group inventory */
  'document-group.select-version': '{{name}} kijelölése',
  /** Why a version in a scheduled draft (a release of one document) cannot be selected for deletion in the document group inventory */
  'document-group.select.blocked.scheduled-draft':
    'Közzétételre ütemezve · szüneteltesd az ütemezést a verzió módosításához',
  /** The tooltip on the lock of a set header whose scheduled draft is scheduled, so none of its versions can be selected */
  'document-group.select.blocked.scheduled-draft-group':
    'Közzétételre ütemezve · szüneteltesd az ütemezést a verziók módosításához',
  /** Why a version in a scheduled release cannot be selected for deletion in the document group inventory */
  'document-group.select.blocked.scheduled-release':
    'Ütemezve · szüntesd meg a kiadás ütemezését a verzió módosításához',
  /** The tooltip on the lock of a set header whose release is scheduled, so none of its versions can be selected */
  'document-group.select.blocked.scheduled-release-group':
    'Ütemezve · szüntesd meg a kiadás ütemezését a verziók módosításához',
  /**
   * The second line of a set header in the document group inventory when none of its versions can be selected because its release is scheduled. Short, so it fits the narrow panel; the checkbox's tooltip has the full reason
   * @deprecated no longer in use
   */
  'document-group.select.blocked.scheduled-release-note': 'Ütemezve, ezért nem módosítható',
  /** The number of variants currently selected in the document group inventory */
  'document-group.selected-count': undefined, // '{{count}} selected'
  /** Last line of the document versions popover, counting the versions it does not list (singular) */
  'document-group.status.more_one': 'és még {{count}} verzió',
  /** Last line of the document versions popover, counting the versions it does not list (plural) */
  'document-group.status.more_other': 'és még {{count}} verzió',
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (singular) */
  'document-group.subject.variant_one': 'változat',
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (plural) */
  'document-group.subject.variant_other': 'változat',
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (singular) */
  'document-group.subject.version_one': 'verzió',
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (plural) */
  'document-group.subject.version_other': 'verzió',
  /** A version that was never published: its status line, with `status` the usual edited text, followed by a note */
  'document-group.version.not-published-yet': '{{status}} · még nincs közzétéve',
  /**
   * The second line of the inventory's ghost row: in Drafts, the open audience has no draft yet, and
   * the first edit in the form creates it
   */
  'document-group.version.pending-draft': 'Még nincs létrehozva',
  /** The tooltip on the inventory's ghost row, which says how its draft gets created */
  'document-group.version.pending-draft.tooltip': 'Szerkeszd az űrlapot a piszkozat létrehozásához',
  /** Accessible name of the avatars on a version row in the document group inventory, naming the people who have that version open (singular) */
  'document-group.version.presence_one': '{{names}} jelenleg megnyitva tartja ezt a verziót',
  /** Accessible name of the avatars on a version row in the document group inventory, naming the people who have that version open (plural) */
  'document-group.version.presence_other': '{{names}} jelenleg megnyitva tartják ezt a verziót',
  /** The label text that indicates a version in the document group is served for the selected perspective and variant */
  'document-group.version.served': 'Kiszolgálva',
  /** The label text that indicates a base version in the document group is served because the selected variant has no version */
  'document-group.version.served-instead': 'Helyette kiszolgálva',
  /** The tooltip for the badges that indicate which version in the document group is served for the selected perspective and variant */
  'document-group.version.served.tooltip':
    'A kiválasztott perspective-nek megfelelő látogató ezt a verziót fogja látni.',

  /** Label to show in the document footer indicating the creation date of the document */
  'document-status.created': 'Létrehozva {{date}}',
  /** Label to show in the document status indicating the date of the status */
  'document-status.date': '{{date}}',
  /** Label to show in the document footer indicating the last edited date of the document */
  'document-status.edited': 'Szerkesztve {{date}}',
  /** Label to show in the document footer status line when a document was last published */
  'document-status.last-published': 'Utoljára közzétéve',
  /** Label to show in the document footer indicating the document is not published*/
  'document-status.not-published': 'Nem publikált',
  /** Label to show in the document footer indicating the published date of the document */
  'document-status.published': 'Publikálva {{date}}',
  /** Label to show in document versions status for a published (non-live-edit) document */
  'document-status.published-at': 'Közzétéve: {{date}}',
  /** Label to show in the document footer indicating the revision from date of the document */
  'document-status.revision-from': '<em>{{date}}</em> dátumú revízió',
  /** Label to show in the document footer indicating that the revision was not found */
  'document-status.revision-not-found': 'A revízió nem található',
  /** Accessible label of the outline diamond on a document list row: the document has no version for the selected variant, so its status marks describe the Default version. `variant` is the variant's title */
  'document-status.variant-mark.no-version': 'Nincs {{variant}} verzió, az alapértelmezett látható',
  /** Accessible label of the filled diamond on a document list row: the status marks describe the document's version for the selected variant. `variant` is the variant's title */
  'document-status.variant-mark.version': '{{variant}} verzió',

  /** Toast description shown when saving changes is taking longer than expected */
  'document-store.slow-commit.description': 'A módosítások mentése még folyamatban van.',
  /** Toast title shown when saving changes is taking longer than expected */
  'document-store.slow-commit.title': 'A mentés a vártnál tovább tart',

  /**
   * Toast description shown when a document's initial value could not be
   * resolved. Includes the underlying error message.
   */
  'document.initial-value.error.description':
    'A dokumentum üres értékkel nyílt meg. {{errorMessage}}',
  /** Toast title shown when a document's initial value could not be resolved */
  'document.initial-value.error.title': 'A kezdeti érték nem oldható fel',
  /** Label to indicate that a document type was not found */
  'document.type.not-found': 'A "{{type}}" típusú dokumentum nem található',

  /** Error message shown when an action cannot be performed */
  'errors.unable-to-perform-action': 'Nem lehet végrehajtani ezt a műveletet',

  /** The value of the <code>_key</code> property must be a unique string. */
  'form.error.duplicate-keys-alert.details.additional-description':
    'A <code>_key</code> tulajdonság értékének egyedi szövegnek kell lennie.',
  /** This usually happens when items are created using an API client, and the <code>_key</code> property of each elements has been generated non-uniquely. */
  'form.error.duplicate-keys-alert.details.description':
    'Ez általában akkor fordul elő, amikor elemeket hoznak létre egy API kliensen keresztül, és az egyes elemek <code>_key</code> tulajdonságát nem egyedileg generálták.',
  /** Developer info */
  'form.error.duplicate-keys-alert.details.title': 'Fejlesztői információ',
  /** Generate unique keys */
  'form.error.duplicate-keys-alert.generate-button.text': 'Egyedi kulcsok generálása',
  /** Several items in this list share the same identifier (key). Every item must have an unique identifier. */
  'form.error.duplicate-keys-alert.summary':
    'Ebben a listában több elemenek egyezik az azonosítója (kulcsa). Minden elemnek egyedi azonosítóval kell rendelkeznie.',
  /** Non-unique keys */
  'form.error.duplicate-keys-alert.title': 'Nem egyedi kulcsok',
  /** Error text shown when a field with a given name cannot be found in the schema or is conditionally hidden but explicitly told to render  */
  'form.error.field-not-found':
    'A "{{fieldName}}" mező nem található a tagok között – ellenőrizze, hogy definiálva van-e a sémában és hogy nem került-e feltételesen elrejtésre.',
  /** Add missing keys */
  'form.error.missing-keys-alert.add-button.text': 'Hiányzó kulcsok hozzáadása',
  /** The value of the <code>_key</code> property must be a unique string. */
  'form.error.missing-keys-alert.details.additional-description':
    'A <code>_key</code> tulajdonság értékének egyedi szövegnek kell lennie.',
  /** This usually happens when items are created using an API client, and the <code>_key</code> property has not been included. */
  'form.error.missing-keys-alert.details.description':
    'Ez általában akkor fordul elő, amikor elemeket hoznak létre egy API kliensen keresztül, és nem tartalmazták a <code>_key</code> tulajdonságot.',
  /** Developer info */
  'form.error.missing-keys-alert.details.title': 'Fejlesztői információ',
  /** Some items in the list are missing their keys. This must be fixed in order to edit the list. */
  'form.error.missing-keys-alert.summary':
    'Néhány elemnek hiányzik a kulcsa a listában. Ezt javítani kell a lista szerkesztéséhez.',
  /** Missing keys */
  'form.error.missing-keys-alert.title': 'Hiányzó kulcsok',
  /** This usually happens when items are created using an API client, or when a custom input component has added invalid data to the list. */
  'form.error.mixed-array-alert.details.description':
    'Ez általában akkor fordul elő, amikor elemeket hoznak létre egy API kliensen keresztül, vagy amikor egy egyéni bemeneti komponens érvénytelen adatokat adott hozzá a listához.',
  /** Developer info */
  'form.error.mixed-array-alert.details.title': 'Fejlesztői információ',
  /**  Remove non-object values */
  'form.error.mixed-array-alert.remove-button.text': 'Nem objektum értékek eltávolítása',
  /** Some items in this list are not objects. This must be fixed in order to edit the list. */
  'form.error.mixed-array-alert.summary':
    'Néhány elem ebben a listában nem objektum. Ezt javítani kell a lista szerkesztéséhez.',
  /** Invalid list values */
  'form.error.mixed-array-alert.title': 'Érvénytelen lista értékek',
  /** Error text shown when form is unable to find an array item at a given indexed path */
  'form.error.no-array-item-at-index':
    'Nem található tömbelem a következő indexen: <code>{{index}}</code> a következő útvonalon: <code>{{path}}</code>',
  /** Error text shown when form is unable to find an array item at a given keyed path */
  'form.error.no-array-item-at-key':
    'Nem található tömbelem `_key`-vel: <code>"{{key}}"</code> a következő útvonalon: <code>{{path}}</code>',
  /** The title above the error call stack output related to the crash */
  'form.error.unhandled-runtime-error.call-stack.title': 'Call Stack:',
  /** The title above the error component stack provided by React's underlying ErrorBoundary component */
  'form.error.unhandled-runtime-error.component-stack.title': 'Komponens Stack:',
  /** The error message for the unhandled error that crashed the Input component during render */
  'form.error.unhandled-runtime-error.error-message': 'Hiba: {{message}}',
  /** The title for the error card rendered inside a field in place of a crashing input */
  'form.error.unhandled-runtime-error.title': 'Kezeletlen futásidejű hiba',
  /** Tooltip / accessible label for the field actions overflow menu button */
  'form.field.actions-menu.title': 'Mezőműveletek',
  /** Form field deprecated label */
  'form.field.deprecated-label': 'elavult',
  /** Fallback title shown above field if it has no defined title */
  'form.field.untitled-field-label': 'Cím nélküli',
  /** Accessibility label for the icon that indicates the field has a validation error */
  'form.validation.has-error-aria-label': 'Hiba van',
  /** Accessibility label for the icon that indicates the field has validation information */
  'form.validation.has-info-aria-label': 'Információ van',
  /** Accessibility label for the icon that indicates the field has a validation warning */
  'form.validation.has-warning-aria-label': 'Figyelmeztetés van',
  /** Text shown when summarizing validation information, when the field has one or more errors */
  'form.validation.summary.errors-count_one': '{{count}} hiba',
  'form.validation.summary.errors-count_other': '{{count}} hibák',
  /** Text shown when summarizing validation information, when the field has one or more warnings */
  'form.validation.summary.warnings-count_one': '{{count}} figyelmeztetés',
  'form.validation.summary.warnings-count_other': '{{count}} figyelmeztetések',

  /** Tooltip for free trial navbar button indicating remaining days */
  'free-trial.tooltip.days-count_one': '{{count}} nap van hátra a próbaidőből',
  'free-trial.tooltip.days-count_other': '{{count}} nap van hátra a próbaidőből',
  /** Tooltip for free trial navbar button, once trial has ended */
  'free-trial.tooltip.trial-finished': 'Frissítsd a projektedet',

  /**
   * Label for "contact sales" call to action
   * These are titles for fallback links in the event the help & resources endpoint isn't able to be fetched
   */
  'help-resources.action.contact-sales': 'Kapcsolatfelvétel az értékesítéssel',
  /**
   * Label for "help and support" call to action
   * These are titles for fallback links in the event the help & resources endpoint isn't able to be fetched
   */
  'help-resources.action.help-and-support': 'Segítség és támogatás',
  /**
   * Label for "join our community" call to action
   * These are titles for fallback links in the event the help & resources endpoint isn't able to be fetched
   */
  'help-resources.action.join-our-community': 'Csatlakozás a közösségünkhöz',
  /** Information for what the latest sanity version is */
  'help-resources.latest-sanity-version': 'A legújabb verzió {{latestVersion}}',
  /** Text for link to register a studio */
  'help-resources.register-studio': 'Stúdió regisztrálása',
  /** Explains the command in the dialog that "Register studio" opens */
  'help-resources.register-studio-dialog.description':
    'Futtasd ezt a parancsot a studio projektmappájából. Regisztrálja a studiót a projektedhez, hozzáadja a Dashboardhoz, és telepíti a sémáját.',
  /** Link to the docs from the dialog that "Register studio" opens */
  'help-resources.register-studio-dialog.learn-more': 'Tudj meg többet a studiók regisztrálásáról',
  /** Title of the dialog that "Register studio" opens */
  'help-resources.register-studio-dialog.title': 'Studio regisztrálása',
  /** Name of the sanity studio */
  'help-resources.studio': 'Sanity Studio',
  /** Menu item for registered studios (i.e. copies app id) */
  'help-resources.studio-app-id': 'Alkalmazás azonosító',
  /** Menu item for reloading Studio to update */
  'help-resources.studio-auto-update-now': 'Újratöltés a v{{newVersion}} frissítéséhez',
  /** Information for what studio version the current studio is running */
  'help-resources.studio-version': 'Sanity Studio verzió {{studioVersion}}',
  /** Subtitle for the studio version menu item when the running or pinned version is deprecated */
  'help-resources.studio-version-deprecated': 'A v{{version}} elavult',
  /** Title for help and resources menus */
  'help-resources.title': 'Segítség és erőforrások',
  /** Label for studio's which are up to date */
  'help-resources.up-to-date': 'Naprakész',
  /** Version text */
  'help-resources.version': 'v{{version}}',

  /** Accessibility label for the close button of the incoming references inspector */
  'incoming-references.close-button-aria-label': 'Bejövő hivatkozások bezárása',
  /**Incoming references inspector title */
  'incoming-references.title': 'Bejövő hivatkozások',

  /** Text for button to cancel an ongoing upload */
  'input.files.common.cancel-upload': 'Feltöltés megszakítása',
  /** Text for menuitem upload button default asset source */
  'input.files.common.upload-placeholder.file-input-button.default-source.badge': 'Alapértelmezett',
  /** Text for file input button in upload placeholder */
  'input.files.common.upload-placeholder.file-input-button.text': 'Feltöltés',
  /** Uploading <FileName/> */
  'input.files.common.upload-progress': 'Feltöltés <FileName/>',
  /** The referenced document cannot be opened, because the URL failed to be resolved */
  'input.reference.document-cannot-be-opened.failed-to-resolve-url':
    'Ezt a dokumentumot nem lehet megnyitni (nem sikerült feloldani az URL-t a Studio számára)',

  /** Label for adding item after a specific array item */
  'inputs.array.action.add-after': 'Elem hozzáadása utána',
  /** Label for adding item before a specific array item */
  'inputs.array.action.add-before': 'Elem hozzáadása elé',
  /** Label for adding array item action when the schema allows for only one schema type */
  'inputs.array.action.add-item': 'Elem hozzáadása',
  /**
   * Label for adding one array item action when the schema allows for multiple schema types,
   * eg. will prompt the user to select a type once triggered
   */
  'inputs.array.action.add-item-select-type': 'Elem hozzáadása...',
  /** Label for copying an array item  */
  'inputs.array.action.copy': 'Másolás',
  /** Array drag handle button tooltip */
  'inputs.array.action.drag.tooltip': 'Húzza az átrendezéshez',
  /** Label for duplicating an array item  */
  'inputs.array.action.duplicate': 'Másolat készítése',
  /** Label for editing the item of a specific type, eg "Edit Person" */
  'inputs.array.action.edit': '{{itemTypeTitle}} szerkesztése',
  /** Tooltip text explaining why adding items is disabled when array max is reached */
  'inputs.array.action.max-reached': 'Elérte az elemek maximális számát',
  /** Label for removing an array item action  */
  'inputs.array.action.remove': 'Eltávolítás',
  /** Label for removing action when an array item has an error  */
  'inputs.array.action.remove-invalid-item': 'Eltávolítás',
  /** Label for expanding a collapsed array to show every item */
  'inputs.array.action.show-all-items_one': '1 elem megjelenítése',
  /** Label for expanding a collapsed array to show every item */
  'inputs.array.action.show-all-items_other': 'Mind a(z) {{count}} elem megjelenítése',
  /** Label for collapsing an expanded array back to a limited number of items */
  'inputs.array.action.show-fewer-items': 'Kevesebb elem megjelenítése',
  /** Label for viewing the item of a specific type, eg "View Person" */
  'inputs.array.action.view': '{{itemTypeTitle}} megtekintése',
  /** Error description for the array item tooltip that explains that the current item can still be moved or deleted but not edited since the schema definition is not found */
  'inputs.array.error.can-delete-but-no-edit-description':
    'Ezt az elemet még mozgathatja vagy törölheti, de nem szerkesztheti, mivel a típusának sémadefiníciója sehol sem található.',
  /** Error description for toast when array could not resolve the initial value */
  'inputs.array.error.cannot-resolve-initial-value-description':
    'Nem sikerült meghatározni a kezdőértéket a következő típushoz: {{schemaTypeTitle}}: {{errorMessage}}.',
  /** Error label for toast when array could not resolve the initial value */
  'inputs.array.error.cannot-resolve-initial-value-title':
    'Nem lehet megoldani a kezdeti értéket a következő típushoz: {{schemaTypeTitle}}: {{errorMessage}}.',
  /** Error label for toast when trying to upload one array item of a type that cannot be converted to array */
  'inputs.array.error.cannot-upload-unable-to-convert_one':
    'A következő elemet nem lehet feltölteni, mert nincs ismert konverzió a tartalomtípustól az elemek listájához:',
  /** Error label for toast when trying to upload multiple array items of a type that cannot be converted to array */
  'inputs.array.error.cannot-upload-unable-to-convert_other':
    'A következő elemeket nem lehet feltölteni, mert nincs ismert konverzió a tartalomtípusoktól az elemek listájához:',
  /** Error description for the array item tooltip that explains that the current type item is not valid for the list  */
  'inputs.array.error.current-schema-not-declare-description':
    'A jelenlegi séma nem jelöli meg a <code>{{typeName}}</code> típusú elemeket érvényesként erre a listára. Ez azt jelentheti, hogy az elemet eltávolították az érvényes elemek közül, vagy valaki más hozzáadta a saját helyi sémájához, amely még nincs telepítve.',
  /** Error description to show how the item is being represented in the json format */
  'inputs.array.error.json-representation-description': 'Ennek az elemnek a JSON reprezentációja:',
  /** Error description for the array item tooltip that explains what the error means with more context */
  'inputs.array.error.type-is-incompatible-prompt':
    'A <code>{{typeName}}</code> típusú elem nem érvényes erre a listára',
  /** Error title for when an item type within an array input is incompatible, used in the tooltip */
  'inputs.array.error.type-is-incompatible-title': 'Miért történik ez?',
  /** Error label for unexpected errors in the Array Input */
  'inputs.array.error.unexpected-error': 'Váratlan hiba: {{error}}',
  /** Label for the array insert menu all items filter  */
  'inputs.array.insert-menu.filter.all-items': 'Összes',
  /** Label for when the array insert menu search shows no items */
  'inputs.array.insert-menu.search.no-results': 'Nincs találat',
  /** Placeholder for the array insert menu search field */
  'inputs.array.insert-menu.search.placeholder': 'Keresés',
  /** Tooltip for the array insert menu grid view toggle */
  'inputs.array.insert-menu.toggle-grid-view.tooltip': 'Rácsnézet váltása',
  /** Tooltip for the array insert menu list view toggle */
  'inputs.array.insert-menu.toggle-list-view.tooltip': 'Listanézet váltása',
  /** Label for when the array input doesn't have any items */
  'inputs.array.no-items-label': 'Nincsenek elemek',
  /** Label for read only array fields */
  'inputs.array.read-only-label': 'Ez a mező csak olvasható',
  /** Label for when the array input is resolving the initial value for the item */
  'inputs.array.resolving-initial-value': 'Kezdeti érték megoldása…',
  /** Tooltip content when boolean input is disabled */
  'inputs.boolean.disabled': 'Letiltva',
  /** Warning label when selected datetime is in the past */
  'inputs.dateTime.past-date-warning': 'Válasszon egy jövőbeli dátumot.',
  /** Placeholder value for datetime input */
  'inputs.datetime.placeholder': 'pl. {{example}}',
  /** Acessibility label for button to open file options menu */
  'inputs.file.actions-menu.file-options.aria-label': 'Fájlopciók menü megnyitása',
  /** Unknown member kind: `{{kind}}` */
  'inputs.file.error.unknown-member-kind': 'Ismeretlen tagtípus: {{kind}}',
  /** The value of this field is not a valid file. Resetting this field will let you choose a new file. */
  'inputs.file.invalid-file-warning.description':
    'Ennek a mezőnek az értéke nem érvényes fájl. A mező alaphelyzetbe állításával új fájlt választhat.',
  /** Reset value */
  'inputs.file.invalid-file-warning.reset-button.text': 'Érték alaphelyzetbe állítása',
  /** Invalid file value */
  'inputs.file.invalid-file-warning.title': 'Érvénytelen fájlérték',
  /** The upload could not be completed at this time. */
  'inputs.file.upload-failed.description': 'A feltöltés jelenleg nem hajtható végre.',
  /** Upload failed */
  'inputs.file.upload-failed.title': 'A feltöltés sikertelen',
  /** Private access policy badge label */
  'inputs.files.common.access-policy.private.label': 'Privát eszköz',
  /** Private access policy badge tooltip */
  'inputs.files.common.access-policy.private.tooltip': 'CDN hozzáférés korlátozva aláírt URL-ekre',
  /** Clear field */
  'inputs.files.common.actions-menu.clear-field.label': 'Mező törlése',
  /** Copy URL */
  'inputs.files.common.actions-menu.copy-url.label': 'URL másolása',
  /** Download */
  'inputs.files.common.actions-menu.download.label': 'Letöltés',
  /** The URL is copied to the clipboard */
  'inputs.files.common.actions-menu.notification.url-copied': 'Az URL vágólapra másolva',
  /** Open in source */
  'inputs.files.common.actions-menu.open-in-source.label': 'Megnyitás itt: {{sourceName}}',
  /** Replace */
  'inputs.files.common.actions-menu.replace.label': 'Csere',
  /** Upload */
  'inputs.files.common.actions-menu.upload.label': 'Feltöltés',
  /** Drop to upload */
  'inputs.files.common.drop-message.drop-to-upload': 'Húzza ide a feltöltéshez',
  /** Drop to upload `{{count}}` file */
  'inputs.files.common.drop-message.drop-to-upload-multi_one':
    'Húzza ide a feltöltéshez {{count}} fájlt',
  /** Drop to upload `{{count}}` files */
  'inputs.files.common.drop-message.drop-to-upload-multi_other':
    'Húzza ide a feltöltéshez {{count}} fájlt',
  /** Can't upload this file here */
  'inputs.files.common.drop-message.drop-to-upload.no-accepted-file-message_one':
    'Ezt a fájlt nem lehet itt feltölteni',
  /** Can't upload any of these files here */
  'inputs.files.common.drop-message.drop-to-upload.no-accepted-file-message_other':
    'Egyik fájlt sem lehet itt feltölteni',
  /** `{{count}}` file can't be uploaded here */
  'inputs.files.common.drop-message.drop-to-upload.rejected-file-message_one':
    '{{count}} fájlt nem lehet itt feltölteni',
  /** `{{count}}` files can't be uploaded here */
  'inputs.files.common.drop-message.drop-to-upload.rejected-file-message_other':
    '{{count}} fájlt nem lehet itt feltölteni',
  /** Cannot upload `{{count}}` files */
  'inputs.files.common.placeholder.cannot-upload-some-files_one': 'Nem lehet feltölteni a fájlt',
  'inputs.files.common.placeholder.cannot-upload-some-files_other':
    'Nem lehet feltölteni {{count}} fájlt',
  /** Drag or paste type here */
  'inputs.files.common.placeholder.drag-or-paste-to-upload_file':
    'Húzza vagy illessze be a fájlt ide',
  /** Drag or paste image here */
  'inputs.files.common.placeholder.drag-or-paste-to-upload_image':
    'Húzza vagy illessze be a képet ide',
  /** Drop to upload file */
  'inputs.files.common.placeholder.drop-to-upload_file': 'Dobja ide a fájlt a feltöltéshez',
  /** Drop to upload image */
  'inputs.files.common.placeholder.drop-to-upload_image': 'Dobja ide a képet a feltöltéshez',
  /** Read only */
  'inputs.files.common.placeholder.read-only': 'Csak olvasható',
  /** Select asset source destination for files to upload */
  'inputs.files.common.placeholder.select-asset-source-upload-destination':
    'Fájlok feltöltése ide:',
  /** Can't upload files here */
  'inputs.files.common.placeholder.upload-not-supported': 'Fájlok feltöltése nem támogatott',
  /** Clear upload */
  'inputs.files.common.stale-upload-warning.clear': 'Feltöltés törlése',
  /** An upload has made no progress for at least `{{staleThresholdMinutes}}` minutes and likely got interrupted. You can safely clear the incomplete upload and try uploading again. */
  'inputs.files.common.stale-upload-warning.description':
    'Egy feltöltés legalább {{staleThresholdMinutes}} perce nem haladt előre és valószínűleg megszakadt. Biztonságosan törölheti a befejezetlen feltöltést és újra megpróbálhatja feltölteni.',
  /** Incomplete upload */
  'inputs.files.common.stale-upload-warning.title': 'Befejezetlen feltöltés',
  /** Select file */
  'inputs.files.select-dialog.title': 'Fájl kiválasztása a következőhöz: „{{targetTitle}}"',
  /** Tooltip text for action to crop image */
  'inputs.image.actions-menu.crop-image-tooltip': 'Kép vágása',
  /** Accessibility label for button to open image edit dialog */
  'inputs.image.actions-menu.edit-details.aria-label': 'Képszerkesztő párbeszédablak megnyitása',
  /** Accessibility label for button to open image options menu */
  'inputs.image.actions-menu.options.aria-label': 'Képbeállítások menüjének megnyitása',
  /** Cannot upload this file here */
  'inputs.image.drag-overlay.cannot-upload-here': 'Itt nem lehet feltölteni ezt a fájlt',
  /** Drop image to upload */
  'inputs.image.drag-overlay.drop-to-upload-image': 'Dobja ide a képet a feltöltéshez',
  /** This field is read only */
  'inputs.image.drag-overlay.this-field-is-read-only': 'Ez a mező csak olvasható',
  /** Image could not be loaded due to possible access restrictions */
  'inputs.image.error.possible-access-restriction':
    'Nem sikerült betölteni a képet. Ez hozzáférési korlátozások miatt lehet.',
  /** Unknown member kind: `{{kind}}` */
  'inputs.image.error.unknown-member-kind': 'Ismeretlen tagtípus: {{kind}}',
  /** Edit hotspot and crop */
  'inputs.image.hotspot-dialog.title': 'Hotspot és vágás szerkesztése',
  /** The value of this field is not a valid image. Resetting this field will let you choose a new image. */
  'inputs.image.invalid-image-warning.description':
    'Ennek a mezőnek az értéke nem érvényes kép. A mező alaphelyzetbe állításával új képet választhat.',
  /** Reset value */
  'inputs.image.invalid-image-warning.reset-button.text': 'Érték alaphelyzetbe állítása',
  /** Invalid image value */
  'inputs.image.invalid-image-warning.title': 'Érvénytelen képérték',
  /** Preview of uploaded image */
  'inputs.image.preview-uploaded-image': 'Feltöltött kép előnézete',
  /** Select image */
  'inputs.image.select-dialog.title': 'Kép kiválasztása a következőhöz: „{{targetTitle}}"',
  /** The upload could not be completed at this time. */
  'inputs.image.upload-error.description': 'A feltöltés jelenleg nem fejezhető be.',
  /** Upload failed */
  'inputs.image.upload-error.title': 'A feltöltés sikertelen',
  /** Adjust the rectangle to crop image. Adjust the circle to specify the area that should always be visible. */
  'inputs.imagetool.description':
    'Állítsa be a téglalapot a kép vágásához. Állítsa be a kört azon terület meghatározásához, amelynek mindig láthatónak kell lennie.',
  /** Error: `{{errorMessage}}` */
  'inputs.imagetool.load-error': 'Hiba: {{errorMessage}}',
  /** Hotspot & Crop */
  'inputs.imagetool.title': 'Hotspot & Vágás',
  /** Warnings displayed to developers when using the crop/hotspot tool on vector images, notifying them that crops/hotspot are not respected when serving the image in vector format. For the crop/hotspot to apply, images must be served in a raster format such as JPG or PNG, by appending eg `fm=jpg` to the image url, or calling `format('jpg')` if using `@sanity/image-url` */
  'inputs.imagetool.vector-warning.developer-info':
    "Az Asset Pipeline nem támogatja a hotspot és a crop funkciókat vektor formátumokhoz. A hotspot & crop engedélyezéséhez jelenítse meg ezt a képet bármelyik támogatott raszter formátumban. Például: <code>fm=jpg</code> az <ImageUrlDocumentationLink>kép URL-jéhez</ImageUrlDocumentationLink> vagy hívja meg a <code>.format('png')</code> funkciót a <ImageUrlPackageDocumentationLink>@sanity/image-url</ImageUrlPackageDocumentationLink> használatával.",
  /** See developer info */
  'inputs.imagetool.vector-warning.expand-developer-info': 'Fejlesztői információ megtekintése',
  /** Gotcha: Serving vector images with hotspot and crop from the Sanity Image API */
  'inputs.imagetool.vector-warning.title':
    'Figyelmeztetés: A hotspot és a crop nem biztos, hogy alkalmazva lesz erre a képre, ahol megjelenik.',
  /** Convert to `{{targetType}}` */
  'inputs.invalid-value.convert-button.text': 'Átalakítás erre: {{targetType}}',
  /** The current value (<code>`{{actualType}}`</code>) */
  'inputs.invalid-value.current-type': 'A jelenlegi érték (<code>{{actualType}}</code>)',
  /** The property value is stored as a value type that does not match the expected type. */
  'inputs.invalid-value.description':
    'A tulajdonság értéke olyan értéktípusban van tárolva, amely nem egyezik a várt típussal.',
  /** The value of this property must be of type <code>`{{validType}}`</code> according to the schema. */
  'inputs.invalid-value.details.description':
    'Ennek a tulajdonságnak az értékének a séma szerint <code>{{validType}}</code> típusúnak kell lennie.',
  /** Only the following types are valid here according to schema: */
  'inputs.invalid-value.details.multi-type-description':
    'Csak a következő típusok érvényesek itt a séma szerint:',
  /** Mismatching value types typically occur when the schema has recently been changed. */
  'inputs.invalid-value.details.possible-reason':
    'A nem egyező értéktípusok általában akkor fordulnak elő, amikor a séma nemrégiben megváltozott.',
  /** Developer info */
  'inputs.invalid-value.details.title': 'Fejlesztői információ',
  /** -- Invalid Value Input -- */
  /** Reset value */
  'inputs.invalid-value.reset-button.text': 'Érték visszaállítása',
  /** Invalid property value */
  'inputs.invalid-value.title': 'Érvénytelen tulajdonságérték',
  /** Title for the "All fields" field group */
  'inputs.object.field-group-tabs.all-fields-title': 'Összes mező',
  /** Aria label for the "Field groups" select control on smaller screens */
  'inputs.object.field-group-tabs.aria-label': 'Mezőcsoportok',
  /** Text shown in field group select for a group with error validation */
  'inputs.object.field-group-tabs.validation-error': 'hiba',
  /** Text shown in field group select for a group with info validation */
  'inputs.object.field-group-tabs.validation-info': 'információ',
  /** Text shown in field group select for a group with warning validation */
  'inputs.object.field-group-tabs.validation-warning': 'figyelmeztetés',
  /** Read-only field description */
  'inputs.object.unknown-fields.read-only.description':
    'Ez a mező <strong>csak olvasható</strong> a dokumentum sémája szerint és nem távolítható el. Ha szeretnéd, hogy ezt a Studioban el lehessen távolítani, győződj meg róla, hogy eltávolítod a <code>readOnly</code> mezőt a séma beágyazott típusából.',
  /** Fallback description shown when the unknown reference preview cannot be loaded */
  'inputs.object.unknown-fields.reference.preview.unavailable':
    'Nem sikerült betölteni az előnézetet a következő hivatkozáshoz: „{{documentId}}".',
  /** Remove field */
  'inputs.object.unknown-fields.remove-field-button.text': 'Mező eltávolítása',
  /** Encountered `{{count}}` fields that are not defined in the schema. */
  'inputs.object.unknown-fields.warning.description_one':
    'Egy olyan mezőt találtunk, amely nincs meghatározva a séma szerint.',
  'inputs.object.unknown-fields.warning.description_other':
    '{{count}} olyan mezőt találtunk, amelyek nincsenek meghatározva a séma szerint.',
  /** Detailed description of unknown field warning */
  'inputs.object.unknown-fields.warning.details.description_one':
    'Ez a mező nincs meghatározva a séma szerint, ami azt jelentheti, hogy a mező definícióját eltávolították, vagy valaki más hozzáadta a saját helyi projektjéhez és még nem telepítette a változásokat.',
  'inputs.object.unknown-fields.warning.details.description_other':
    'Ezek a mezők nincsenek meghatározva a dokumentum sémájában, ami azt jelentheti, hogy a mező definícióit eltávolították, vagy valaki más hozzáadta őket a saját helyi projektjéhez és még nem telepítette a változásokat.',
  /** Developer info */
  'inputs.object.unknown-fields.warning.details.title': 'Fejlesztői információ',
  /** Unknown field found */
  'inputs.object.unknown-fields.warning.title_one': 'Ismeretlen mező található',
  'inputs.object.unknown-fields.warning.title_other': 'Ismeretlen mezők találhatók',
  /** Collapse the editor to save screen space  */
  'inputs.portable-text.action.collapse-editor': 'Szerkesztő összecsukása',
  /** Aria label for action to edit an existing annotation */
  'inputs.portable-text.action.edit-annotation-aria-label': 'Megjegyzés szerkesztése',
  /** Expand the editor to give more editing space */
  'inputs.portable-text.action.expand-editor': 'Szerkesztő kibontása',
  /** Label label for action to insert a block of a given type (`{{typeName}}`) */
  'inputs.portable-text.action.insert-block': '{{typeName}} beszúrása',
  /** Accessibility label for action to insert a block of a given type (`{{typeName}}`) */
  'inputs.portable-text.action.insert-block-aria-label': '{{typeName}} beszúrása (blokk)',
  /** Label for action to insert an inline object of a given type (`{{typeName}}`) */
  'inputs.portable-text.action.insert-inline-object': '{{typeName}} beszúrása',
  /** Accessibility label for action to insert an inline object of a given type (`{{typeName}}`) */
  'inputs.portable-text.action.insert-inline-object-aria-label': '{{typeName}} beszúrása (inline)',
  /** Aria label for action to remove an annotation */
  'inputs.portable-text.action.remove-annotation-aria-label': 'Megjegyzés eltávolítása',
  /** Label for activate on focus with context of click and not focused */
  'inputs.portable-text.activate-on-focus-message_click': 'Kattints az aktiváláshoz',
  /** Label for activate on focus with context of click and focused */
  'inputs.portable-text.activate-on-focus-message_click-focused':
    'Kattints vagy nyomd meg a szóközt az aktiváláshoz',
  /** Label for activate on focus with context of tap and not focused */
  'inputs.portable-text.activate-on-focus-message_tap': 'Koppints az aktiváláshoz',
  /** Aria label for the annotation object */
  'inputs.portable-text.annotation-aria-label': 'Megjegyzés objektum',
  /** Title for dialog that allows editing an annotation */
  'inputs.portable-text.annotation-editor.title': 'Szerkesztés {{schemaType}}',
  /** Title of the default "link" annotation */
  'inputs.portable-text.annotation.link': 'Link',
  /** Aria label for the block object */
  'inputs.portable-text.block.aria-label': 'Blokk objektum',
  /** Label for action to edit a block item, in the case where it is editable */
  'inputs.portable-text.block.edit': 'Szerkesztés',
  /** Accessibility label for the button that opens the actions menu on blocks */
  'inputs.portable-text.block.open-menu-aria-label': 'Menü megnyitása',
  /** Label for action to open a reference, in the case of block-level reference types */
  'inputs.portable-text.block.open-reference': 'Hivatkozás megnyitása',
  /** Label for action to remove a block item */
  'inputs.portable-text.block.remove': 'Eltávolítás',
  /** Label for action to view a block item, in the case where it is read-only and thus cannot be edited */
  'inputs.portable-text.block.view': 'Megtekintés',
  /** Title of the "code" decorator */
  'inputs.portable-text.decorator.code': 'Kód',
  /** Title of the "em" (emphasis) decorator */
  'inputs.portable-text.decorator.emphasis': 'Dőlt',
  /** Title of the "strike-through" decorator */
  'inputs.portable-text.decorator.strike-through': 'Áthúzott',
  /** Title of the "strong" decorator */
  'inputs.portable-text.decorator.strong': 'Félkövér',
  /** Title of the "underline" decorator */
  'inputs.portable-text.decorator.underline': 'Aláhúzott',
  /** Placeholder text for when the editor is empty */
  'inputs.portable-text.empty-placeholder': 'Üres',
  /** Aria label for the block object */
  'inputs.portable-text.inline-block.aria-label': 'Beágyazott objektum',
  /** Label for action to edit an inline object item */
  'inputs.portable-text.inline-object.edit': 'Objektum szerkesztése',
  /** Aria label for icon for action to edit an inline object item */
  'inputs.portable-text.inline-object.edit-aria-label': 'Objektum szerkesztése',
  /** Label for action to remove an inline object item */
  'inputs.portable-text.inline-object.remove': 'Objektum eltávolítása',
  /** Aria label for icon for action to remove an inline object item */
  'inputs.portable-text.inline-object.remove-aria-label': 'Objektum eltávolítása',
  /** Disclaimer text shown on invalid Portable Text value, when an action is available to unblock the user, but it is not guaranteed to be safe */
  'inputs.portable-text.invalid-value.action-disclaimer':
    'MEGJEGYZÉS: Általában biztonságos elvégezni a fenti műveletet, de ha kétségeid vannak, lépj kapcsolatba azokkal, akik felelősek a stúdió konfigurálásáért.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` has a child with key `{{childKey}}` of type `{{childType}}` which is not allowed by the schema definition */
  'inputs.portable-text.invalid-value.disallowed-child-type.action': 'Objektum eltávolítása',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` has a child with key `{{childKey}}` of type `{{childType}}` which is not allowed by the schema definition */
  'inputs.portable-text.invalid-value.disallowed-child-type.description':
    'A(z) <code>{{key}}</code> kulcsú blokk <code>{{childKey}}</code> kulcsú gyermeke <code>{{childType}}</code> típusú, ami nem megengedett a séma definíciója szerint.',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` has a type (`{{typeName}}`) that is not an allowed block type for this field */
  'inputs.portable-text.invalid-value.disallowed-type.action': 'Blokk eltávolítása',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` has a type (`{{typeName}}`) that is not an allowed block type for this field */
  'inputs.portable-text.invalid-value.disallowed-type.description':
    'A(z) <code>{{key}}</code> kulcsú blokk <code>{{typeName}}</code> típusú, ami nem megengedett a séma definíciója szerint.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` contains no children */
  'inputs.portable-text.invalid-value.empty-children.action': 'Üres szövegspan beillesztése',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` contains no children */
  'inputs.portable-text.invalid-value.empty-children.description':
    'A(z) <code>{{key}}</code> kulcsú szövegblokknak nincsenek szövegspanjai.',
  /** Label for the button to ignore invalid values in the Portable Text editor */
  'inputs.portable-text.invalid-value.ignore-button.text': 'Figyelmen kívül hagyás',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` has a `_type` property that is set to `block`, but the block type defined in schema has a different name (`{{expectedTypeName}}`) */
  'inputs.portable-text.invalid-value.incorrect-block-type.action':
    'Használja a(z) <code>{{expectedTypeName}}</code> típust',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` has a `_type` property that is set to `block`, but the block type defined in schema has a different name (`{{expectedTypeName}}`) */
  'inputs.portable-text.invalid-value.incorrect-block-type.description':
    'A <code>{{key}}</code> kulcsú blokk érvénytelen típusnevet használ. A sémának megfelelően <code>{{expectedTypeName}}</code> típusúnak kellene lennie.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` has a span with key `{{childKey}}` that has a missing or invalid `text` property */
  'inputs.portable-text.invalid-value.invalid-span-text.action': 'Üres szövegérték beállítása',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` has a span with key `{{childKey}}` that has a missing or invalid `text` property */
  'inputs.portable-text.invalid-value.invalid-span-text.description':
    'A <code>{{key}}</code> kulcsú blokk <code>{{childKey}}</code> kulcsú spanje hiányzó vagy érvénytelen <code>text</code> tulajdonsággal rendelkezik.',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` is missing a `_type` property, but seems to be a block of type `{{expectedTypeName}}` */
  'inputs.portable-text.invalid-value.missing-block-type.action':
    '<code>{{expectedTypeName}}</code> típus használata',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` is missing a `_type` property, but seems to be a block of type `{{expectedTypeName}}` */
  'inputs.portable-text.invalid-value.missing-block-type.description':
    'A <code>{{key}}</code> kulcsú blokk típusneve hiányzik. A sémának megfelelően <code>{{expectedTypeName}}</code> típusúnak kellene lennie.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` has a child at `{{index}}` which is missing `_key` property */
  'inputs.portable-text.invalid-value.missing-child-key.action':
    'Véletlenszerű kulcs hozzárendelése',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` has a child at `{{index}}` which is missing `_key` property */
  'inputs.portable-text.invalid-value.missing-child-key.description':
    'A <code>{{key}}</code> kulcsú blokk <code>{{index}}</code> indexű gyermekénél hiányzik a <code>_key</code> tulajdonság.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` has a child with key `{{childKey}}` which is missing a `_type` property */
  'inputs.portable-text.invalid-value.missing-child-type.action': 'Az objektum eltávolítása',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` has a child with key `{{childKey}}` which is missing a `_type` property */
  'inputs.portable-text.invalid-value.missing-child-type.description':
    'A <code>{{key}}</code> kulcsú blokk <code>{{childKey}}</code> kulcsú gyermekénél hiányzik a <code>_type</code> tulajdonság.',
  /** Action presented when the Portable Text field value is invalid, when child at `{{index}}` is missing the required `_key` property */
  'inputs.portable-text.invalid-value.missing-key.action': 'Véletlenszerű kulcs hozzárendelése',
  /** Text explaining that the Portable Text field value is invalid, when child at `{{index}}` is missing the required `_key` property */
  'inputs.portable-text.invalid-value.missing-key.description':
    'A <code>{{index}}</code> indexű blokknál hiányzik a szükséges <code>_key</code> tulajdonság.',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` has a missing or invalid `children` property */
  'inputs.portable-text.invalid-value.missing-or-invalid-children.action': 'A blokk eltávolítása',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` has a missing or invalid `children` property */
  'inputs.portable-text.invalid-value.missing-or-invalid-children.description':
    'A <code>{{key}}</code> kulcsú szövegblokk érvénytelen vagy hiányzó `children` tulajdonsággal rendelkezik.',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` has a missing or invalid `markDefs` property */
  'inputs.portable-text.invalid-value.missing-or-invalid-markdefs.action': 'Tulajdonság hozzáadása',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` has a missing or invalid `markDefs` property */
  'inputs.portable-text.invalid-value.missing-or-invalid-markdefs.description':
    'A <code>{{key}}</code> kulcsú szövegblokk érvénytelen vagy hiányzó `markDefs` tulajdonsággal rendelkezik.',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` is missing a `_type` property  */
  'inputs.portable-text.invalid-value.missing-type.action': 'A blokk eltávolítása',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` is missing a `_type` property  */
  'inputs.portable-text.invalid-value.missing-type.description':
    'A <code>{{key}}</code> kulcsú blokk típusneve hiányzik.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` contains a non-object child at index `{{index}}` */
  'inputs.portable-text.invalid-value.non-object-child.action': 'Az elem eltávolítása',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` contains a non-object child at index `{{index}}` */
  'inputs.portable-text.invalid-value.non-object-child.description':
    'A <code>{{key}}</code> kulcsú blokk <code>{{index}}</code> indexű gyermekénél nem objektum található.',
  /** Action presented when the Portable Text field value is invalid, when the Portable Text field is not an array, or the array is empty */
  'inputs.portable-text.invalid-value.not-an-array.action': 'Az érték törlése',
  /** Text explaining that the Portable Text field value is invalid, when the Portable Text field is not an array, or the array is empty */
  'inputs.portable-text.invalid-value.not-an-array.description':
    'Az értéknek Portable Text blokkokból álló tömbnek vagy `undefined`-nak kell lennie.',
  /** Action presented when the Portable Text field value is invalid, when child at `{{index}}` is not an object */
  'inputs.portable-text.invalid-value.not-an-object.action': 'Elem eltávolítása',
  /** Text explaining that the Portable Text field value is invalid, when child at `{{index}}` is not an object */
  'inputs.portable-text.invalid-value.not-an-object.description':
    'A <code>{{index}}</code> indexű elem nem objektum.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` contains marks (`{{orphanedMarks}}`) that are not supported by the current schema */
  'inputs.portable-text.invalid-value.orphaned-marks.action':
    'Nem engedélyezett jelek eltávolítása',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` contains marks (`{{orphanedMarks}}`) that are not supported by the current schema */
  'inputs.portable-text.invalid-value.orphaned-marks.description':
    'A <code>{{key}}</code> kulcsú szövegblokk olyan jeleket <code>({{orphanedMarks, list}})</code> tartalmaz, amelyeket a séma nem engedélyez.',
  /** Title for the alert indicating that the Portable Text field has an invalid value */
  'inputs.portable-text.invalid-value.title': 'Érvénytelen Portable Text érték',
  /** Title of "bulleted" list type */
  'inputs.portable-text.list-type.bullet': 'Pontozott lista',
  /** Title of numbered list type */
  'inputs.portable-text.list-type.number': 'Számozott lista',
  /** Title of the "h1" block style */
  'inputs.portable-text.style.h1': 'Címsor 1',
  /** Title of the "h2" block style */
  'inputs.portable-text.style.h2': 'Címsor 2',
  /** Title of the "h3" block style */
  'inputs.portable-text.style.h3': 'Címsor 3',
  /** Title of the "h4" block style */
  'inputs.portable-text.style.h4': 'Címsor 4',
  /** Title of the "h5" block style */
  'inputs.portable-text.style.h5': 'Címsor 5',
  /** Title of the "h6" block style */
  'inputs.portable-text.style.h6': 'Címsor 6',
  /** Title shown when multiple blocks of varying styles is selected */
  'inputs.portable-text.style.multiple': 'Többféle',
  /** Title of fallback when no style is given for a block */
  'inputs.portable-text.style.none': 'Stílus nélkül',
  /** Title of the "normal" block style */
  'inputs.portable-text.style.normal': 'Normál',
  /** Title of the "quote" block style */
  'inputs.portable-text.style.quote': 'Idézet',
  /** Label for the table lane that appends a column */
  'inputs.portable-text.table.add-column': 'Oszlop hozzáadása a végéhez',
  /** Label for the table lane that appends a row */
  'inputs.portable-text.table.add-row': 'Sor hozzáadása a végéhez',
  /** Aria label for a table column's drag/select handle */
  'inputs.portable-text.table.column-handle': 'Oszlop fogantyú',
  /** Label for the trash chip that deletes the selected column */
  'inputs.portable-text.table.delete-column': 'Oszlop törlése',
  /** Label for the trash chip that deletes the selected row */
  'inputs.portable-text.table.delete-row': 'Sor törlése',
  /** Label for the table menu item that deletes the table */
  'inputs.portable-text.table.delete-table': 'Táblázat törlése',
  /** Label for the table menu's header row toggle */
  'inputs.portable-text.table.header-row': 'Fejlécsor',
  /** Aria label for the dots that insert a row or column at a boundary */
  'inputs.portable-text.table.insert-here': 'Beszúrás ide',
  /** Aria label for the table menu button */
  'inputs.portable-text.table.menu-aria-label': 'Táblázat beállításai',
  /** Aria label for a table row's drag/select handle */
  'inputs.portable-text.table.row-handle': 'Sor fogantyú',
  /** Label for the table menu item that selects the whole table */
  'inputs.portable-text.table.select-table': 'Táblázat kijelölése',
  /** Tooltip on text whose annotation type is not defined in the schema */
  'inputs.portable-text.unknown-value.annotation':
    'A séma nem definiálja ezt az annotációt: {{name}}',
  /** Tooltip on a block whose list type is not defined in the schema */
  'inputs.portable-text.unknown-value.list-item':
    'A séma nem definiálja ezt a listatípust: {{name}}',
  /** Tooltip on text carrying a mark that is not defined in the schema */
  'inputs.portable-text.unknown-value.mark': 'A séma nem definiálja ezt a jelölést: {{name}}',
  /** Tooltip on a block whose style is not defined in the schema */
  'inputs.portable-text.unknown-value.style': 'A séma nem definiálja ezt a stílust: {{name}}',
  /** Label for action to clear the current value of the reference field */
  'inputs.reference.action.clear': 'Törlés',
  /** Label for action to copy the current item (used within arrays) */
  'inputs.reference.action.copy': 'Másolás',
  /** Label for action to create a new document from the reference input */
  'inputs.reference.action.create-new-document': 'Létrehozás',
  /** Label for action to create a new document from the reference input, when there are multiple templates or document types to choose from */
  'inputs.reference.action.create-new-document-select': 'Létrehozás…',
  /** Label for action to duplicate the current item to a new item (used within arrays) */
  'inputs.reference.action.duplicate': 'Másolat készítése',
  /** Label for action that opens the referenced document in a new tab */
  'inputs.reference.action.open-in-new-tab': 'Megnyitás új lapon',
  /** Label for action to remove the reference from an array */
  'inputs.reference.action.remove': 'Eltávolítás',
  /** Label for action to replace the current value of the field */
  'inputs.reference.action.replace': 'Csere',
  /** Label for action to cancel a previously initiated replace action  */
  'inputs.reference.action.replace-cancel': 'Csere megszakítása',
  /** The cross-dataset reference field currently has a reference, but the feature has been disabled since it was created. This explains what can/cannot be done in its current state. */
  'inputs.reference.cross-dataset.feature-disabled-actions':
    'Ezt a mezőt továbbra is törölheti, de amíg a funkció le van tiltva, nem cserélhető ki másik dokumentumra.',
  /** A cross-dataset reference field exists but the feature has been disabled. A <DocumentationLink> component is available. */
  'inputs.reference.cross-dataset.feature-disabled-description':
    'Ez a funkció le van tiltva. Olvassa el, hogyan engedélyezheti a <DocumentationLink>dokumentációban</DocumentationLink>.',
  /** Title for a warning telling the user that the current project does not have the "cross dataset references" feature */
  'inputs.reference.cross-dataset.feature-unavailable-title':
    'Nem elérhető funkció: Kereszt dataset hivatkozás',
  /** The cross-dataset reference points to a document with an invalid type  */
  'inputs.reference.cross-dataset.invalid-type':
    'A hivatkozott dokumentum érvénytelen típusú ({{typeName}}) <JsonValue/>',
  /** The referenced document will open in a new tab (due to external studio) */
  'inputs.reference.document-opens-in-new-tab': 'Ez a dokumentum új fülön nyílik meg',
  /** Error title for when the document is unavailable (for any possible reason) */
  'inputs.reference.error.document-unavailable-title': 'Dokumentum nem elérhető',
  /** Error title for when the referenced document failed to be loaded */
  'inputs.reference.error.failed-to-load-document-title':
    'Nem sikerült betölteni a hivatkozott dokumentumot',
  /** Error title for when the reference search returned a document that is not an allowed type for the field */
  'inputs.reference.error.invalid-search-result-type-title':
    'A keresés olyan típust adott vissza, ami nem érvényes erre a hivatkozásra: "{{returnedType}}"',
  /** Error description for when the document referenced is not one of the types declared as allowed target types in schema */
  'inputs.reference.error.invalid-type-description':
    'A hivatkozott dokumentum (<code>{{documentId}}</code>) típusa <code>{{actualType}}</code>. A séma szerint a hivatkozott dokumentumok csak <AllowedTypes /> típusúak lehetnek.',
  /** Error title for when the document referenced is not one of the types declared as allowed target types in schema */
  'inputs.reference.error.invalid-type-title': 'Érvénytelen típusú dokumentum',
  /** Error description for when the user does not have permissions to read the referenced document */
  'inputs.reference.error.missing-read-permissions-description':
    'A hivatkozott dokumentumhoz nem lehet hozzáférni elégtelen jogosultságok miatt',
  /** Error title for when the user does not have permissions to read the referenced document */
  'inputs.reference.error.missing-read-permissions-title': 'Nem megfelelő jogosultságok',
  /** Error description for when the current reference value points to a document that does not exist (on weak references) */
  'inputs.reference.error.nonexistent-document-description':
    'A hivatkozott dokumentum nem létezik (ID: <code>{{documentId}}</code>). Eltávolíthatja a hivatkozást vagy helyettesítheti egy másik dokumentummal.',
  /** Error title for when the current reference value points to a document that does not exist (on weak references) */
  'inputs.reference.error.nonexistent-document-title': 'Nem található',
  /** Label for button that clears the reference when it points to a document that does not exist (on weak references) */
  'inputs.reference.error.nonexistent-document.clear-button-label': 'Törlés',
  /** Error title for when the search for a reference failed. Note that the message sent by the backend may not be localized. */
  'inputs.reference.error.search-failed-title': 'A hivatkozás keresése sikertelen',
  /** Label for when the GDR points to an invalid type  */
  'inputs.reference.global.invalid-type':
    'A hivatkozott dokumentum érvénytelen típusú ({{typeName}})',
  /** Alternative text for the image shown in cross-dataset reference input */
  'inputs.reference.image-preview-alt-text': 'A hivatkozott dokumentum kép előnézete',
  /** Description for alert shown when a reference in a live-edit document is marked as being weak, the referenced document exists, AND the reference is supposed to be have been strengthened on publish */
  'inputs.reference.incomplete-reference.finalize-action-description':
    '<strong>{{referencedDocument}}</strong> közzétéve lett és ezt a hivatkozást most kell véglegesíteni.',
  /** Title for alert shown when a reference in a live-edit document is marked as being weak, the referenced document exists, AND the reference is supposed to be have been strengthened on publish */
  'inputs.reference.incomplete-reference.finalize-action-title': 'Hivatkozás véglegesítése',
  /** Description for alert shown when a reference in a live-edit document points to a document that exists and has been published, but the reference is still marked as weak */
  'inputs.reference.incomplete-reference.strengthen-action-description':
    '<strong>{{referencedDocument}}</strong> közzétéve lett és ezt a hivatkozást most erős hivatkozássá kell alakítani.',
  /** Title for alert shown when a reference in a live-edit document points to a document that exists and has been published, but the reference is still marked as weak */
  'inputs.reference.incomplete-reference.strengthen-action-title': 'Átalakítás erős hivatkozássá',
  /** Label for button that triggers the action that strengthen a reference */
  'inputs.reference.incomplete-reference.strengthen-button-label': 'Átalakítás erős hivatkozássá',
  /** Label for button that triggers a retry attempt for reference metadata  */
  'inputs.reference.metadata-error.retry-button-label': 'Újrapróbálkozás',
  /** Title for alert shown when reference metadata fails to be loaded */
  'inputs.reference.metadata-error.title': 'Nem sikerült betölteni a hivatkozás metaadatait',
  /** Message shown when no documents were found that matched the given search string */
  'inputs.reference.no-results-for-query':
    'Nincs eredmény a következőre: <strong>“{{searchTerm}}”</strong>',
  /** Text for tooltip showing when a document was edited, using relative time (eg "how long ago was it edited?") */
  'inputs.reference.preview.edited-at-time': 'Szerkesztve <RelativeTime/>',
  /** Accessibility label for icon indicating that document does _not_ have any unpublished changes */
  'inputs.reference.preview.has-no-unpublished-changes-aria-label':
    'Nincsenek közzé nem tett szerkesztések',
  /** Accessibility label for icon indicating that document has unpublished changes */
  'inputs.reference.preview.has-unpublished-changes-aria-label': 'Szerkesztve',
  /** Accessibility label for icon indicating that document does _not_ have a published version */
  'inputs.reference.preview.is-not-published-aria-label': 'Nem közzétéve',
  /** Accessibility label for icon indicating that document has a published version */
  'inputs.reference.preview.is-published-aria-label': 'Közzétéve',
  /** Text for tooltip indicating that a document has no unpublished edits */
  'inputs.reference.preview.no-unpublished-edits': 'Nincsenek közzé nem tett szerkesztések',
  /** Text for tooltip indicating that a document has not yet been published */
  'inputs.reference.preview.not-published': 'Nem közzétéve',
  /** Text for tooltip showing when a document was published, using relative time (eg "how long ago was it published?") */
  'inputs.reference.preview.published-at-time': 'Közzétéve <RelativeTime/>',
  /** The referenced document no longer exist and might have been deleted (for weak references) */
  'inputs.reference.referenced-document-does-not-exist':
    'A hivatkozott dokumentum már nem létezik és lehet, hogy törölve lett (dokumentumazonosító: <code>{{documentId}}</code>).',
  /** The referenced document could not be displayed to the user because of insufficient permissions */
  'inputs.reference.referenced-document-insufficient-permissions':
    'A hivatkozott dokumentumhoz nem lehet hozzáférni elégtelen jogosultságok miatt',
  /** Label for when the reference input is resolving the initial value for an item */
  'inputs.reference.resolving-initial-value': 'Kezdeti érték feloldása…',
  /** Placeholder shown in a reference input with no current value */
  'inputs.reference.search-placeholder': 'Írjon be a kereséshez',
  /** Explanation of the consequences of leaving the reference as strong instead of weak */
  'inputs.reference.strength-mismatch.is-strong-consquences':
    'Nem lesz lehetséges a hivatkozott dokumentum törlése anélkül, hogy először eltávolítaná ezt a hivatkozást vagy gyengére alakítaná azt.',
  /** Description for alert shown when a reference is supposed to be weak, but the actual value is strong */
  'inputs.reference.strength-mismatch.is-strong-description':
    'Ez a hivatkozás <em>erős</em>, de a jelenlegi séma szerint <em>gyenge</em> kellene legyen.',
  /** Explanation of the consequences of leaving the reference as weak instead of strong */
  'inputs.reference.strength-mismatch.is-weak-consquences':
    'Ez lehetővé teszi a hivatkozott dokumentum törlését anélkül, hogy először törölné ezt a hivatkozást, így ez a mező egy nem létező dokumentumra hivatkozna.',
  /** Description for alert shown when a reference is supposed to be strong, but the actual value is weak */
  'inputs.reference.strength-mismatch.is-weak-description':
    'Ez a hivatkozás <em>gyenge</em>, de a jelenlegi séma szerint <em>erős</em> kellene legyen.',
  /** Label for button that triggers the action that strengthens a reference on strength mismatch */
  'inputs.reference.strength-mismatch.strengthen-button-label': 'Átalakítás erős hivatkozássá',
  /** Title for alert shown when a reference is supposed to be weak/strong, but the actual value is the opposite of what it is supposed to be */
  'inputs.reference.strength-mismatch.title': 'Hivatkozás erősségének eltérése',
  /** Label for button that triggers the action that weakens a reference on strength mismatch */
  'inputs.reference.strength-mismatch.weaken-button-label': 'Átalakítás gyenge hivatkozássá',
  /** Label for action to clear the current value of the select field */
  'inputs.select.action.clear': 'Törlés',
  /** Action message for generating the slug */
  'inputs.slug.action.generate': 'Generálás',
  /** Loading message for when the input is actively generating a slug */
  'inputs.slug.action.generating': 'Generálás…',
  /** Error message for when the source to generate a slug from is missing */
  'inputs.slug.error.missing-source':
    'Forrás hiányzik. Ellenőrizze a forrást a {{schemaType}} típuson a sémában',
  /** Placeholder for an empty tag input */
  'inputs.tags.placeholder': 'Adjon meg egy címkét és nyomja meg az ENTER-t…',
  /** Placeholder for an empty tag input on touch devices */
  'inputs.tags.placeholder_touch': 'Adjon meg egy címkét…',
  /** Convert to `{{targetType}}` */
  'inputs.untyped-value.convert-button.text': 'Átalakítás {{targetType}} típusúvá',
  /** Encountered an object value without a <code>_type</code> property. */
  'inputs.untyped-value.description':
    'Olyan objektum értékkel találkoztunk, amelynek nincs <code>_type</code> tulajdonsága.',
  /** Either remove the <code>name</code> property of the object declaration, or set <code>_type</code> property on items. */
  'inputs.untyped-value.details.description':
    'Vagy távolítsa el az objektumdeklaráció <code>name</code> tulajdonságát, vagy állítson be <code>_type</code> tulajdonságot az elemeken.',
  /** Current value (<code>object</code>): */
  'inputs.untyped-value.details.json-dump-prefix': 'Jelenlegi érték (<code>objektum</code>):',
  /** The following types are valid here according to schema: */
  'inputs.untyped-value.details.multi-type-description':
    'A séma szerint a következő típusok érvényesek itt:',
  /** Developer info */
  'inputs.untyped-value.details.title': 'Fejlesztői információ',
  /** Property value missing <code>_type</code> */
  'inputs.untyped-value.title': 'Hiányzó tulajdonságérték <code>_type</code>',
  /** Unset value */
  'inputs.untyped-value.unset-item-button.text': 'Érték törlése',
  /** Select video */
  'inputs.video.select-dialog.title': 'Videó kiválasztása a következőhöz: „{{targetTitle}}"',

  /** The fallback explanation if no context is provided */
  'insufficient-permissions-message.not-authorized-explanation':
    'Nincs jogosultságod hozzáférni ehhez a funkcióhoz.',
  /** The explanation when unable to create any document at all */
  'insufficient-permissions-message.not-authorized-explanation_create-any-document':
    'Nincs jogosultságod dokumentumot létrehozni.',
  /** The explanation when unable to create a particular document */
  'insufficient-permissions-message.not-authorized-explanation_create-document':
    'Nincs jogosultságod ezt a dokumentumot létrehozni.',
  /** The explanation when unable to create a particular type of document */
  'insufficient-permissions-message.not-authorized-explanation_create-document-type':
    'Nincs jogosultságod ilyen típusú dokumentumot létrehozni.',
  /** The explanation when unable to create a new reference in a document */
  'insufficient-permissions-message.not-authorized-explanation_create-new-reference':
    'Nincs jogosultságod új hivatkozást létrehozni.',
  /** The explanation when unable to delete a particular document */
  'insufficient-permissions-message.not-authorized-explanation_delete-document':
    'Nincs jogosultságod ezt a dokumentumot törölni.',
  /** The explanation when unable to delete a schedule on scheduled publishing */
  'insufficient-permissions-message.not-authorized-explanation_delete-schedules':
    'Nincs jogosultságod az ütemezések törlésére.',
  /** The explanation when unable to discard changes in a particular document */
  'insufficient-permissions-message.not-authorized-explanation_discard-changes':
    'Nincs jogosultságod a változtatások elvetésére ebben a dokumentumban.',
  /** The explanation when unable to duplicate a particular document */
  'insufficient-permissions-message.not-authorized-explanation_duplicate-document':
    'Nincs jogosultságod ezt a dokumentumot duplikálni.',
  /** The explanation when unable to edit a schedule on scheduled publishing */
  'insufficient-permissions-message.not-authorized-explanation_edit-schedules':
    'Nincs jogosultságod az ütemezések szerkesztésére.',
  /** The explanation when unable to execute a schedule on scheduled publishing */
  'insufficient-permissions-message.not-authorized-explanation_execute-schedules':
    'Nincs jogosultságod az ütemezések végrehajtására.',
  /** The explanation when unable to publish a particular document */
  'insufficient-permissions-message.not-authorized-explanation_publish-document':
    'Nincs jogosultságod ezt a dokumentumot közzétenni.',
  /** The explanation when unable to unpublish a particular document */
  'insufficient-permissions-message.not-authorized-explanation_unpublish-document':
    'Nincs jogosultságod ezt a dokumentumot visszavonni.',
  /** Appears after the not-authorized message. Lists the current roles. */
  'insufficient-permissions-message.roles': 'A szerepeid: <Roles/>',
  /** The title for the insufficient permissions message component */
  'insufficient-permissions-message.title': 'Nem megfelelő jogosultságok',

  /** Body of the logged-out banner shown above the login form for an unknown reason */
  'login.logged-out.generic': 'A munkamenete már nem érvényes. Kérjük, jelentkezzen be újra.',
  /** Body of the logged-out banner shown above the login form when the session expired */
  'login.logged-out.session-expired': 'A munkamenete lejárt. Kérjük, jelentkezzen be újra.',
  /** Title of the banner shown above the login form after the studio logs the user out */
  'login.logged-out.title': 'Kijelentkezett',
  /** Shown above the authorization server's reason when it refused the sign-in */
  'login.oauth.authorization-failed': 'Nem sikerült bejelentkezni',
  /** Reference below the reason the sign-in was refused, with the OAuth error code the authorization server returned (eg `invalid_target`) */
  'login.oauth.error-code': 'Hibakód: {{code}}',
  /** Shown in place of the authorization server's reason when it refused to sign in to the workspace's project (`invalid_target`) */
  'login.oauth.invalid-target-hint':
    'Ez a fiók nem fér hozzá ehhez a projekthez, vagy a projekt nem engedélyezi a bejelentkezést ezen a Studión keresztül. Jelentkezzen be másik fiókkal, vagy forduljon a projekt adminisztrátorához.',
  /** Button on the login screen of a Studio that signs in with OAuth */
  'login.oauth.sign-in': 'Bejelentkezés a Sanityvel',
  /** Shown above the reason when the Studio could not start signing in with OAuth */
  'login.oauth.sign-in-failed': 'Nem sikerült elindítani a bejelentkezést',
  /** Heading on the login screen of a Studio that signs in with OAuth */
  'login.oauth.title': 'Jelentkezzen be a folytatáshoz',

  /** Unexpected error: `{{error}}` */
  'member-field-error.unexpected-error': 'Váratlan hiba: {{error}}',

  /** Message shown in the releases and variants menus when the filter matches nothing. `{{filter}}` is the query. */
  'navbar.filter.no-matches': 'Nincs találat a következőre: "{{filter}}"',
  /** Default option label when no variant is selected. */
  'navbar.variant.default': 'Alapértelmezett',
  /** Placeholder for the variant filter input in the dropdown. */
  'navbar.variant.filter-placeholder': 'Variánsdefiníciók keresése…',
  /** New audience option label for the menu item dropdown in the variants selection menu. */
  'navbar.variant.menu.new-audience': 'Új közönség',
  /** View all option label for the menu item dropdown in the variants selection menu. */
  'navbar.variant.menu.view-all': 'Összes variánsdefiníció megtekintése',
  /** Tooltip for the link that opens an audience's page from the variants selection menu. */
  'navbar.variant.menu.view-variant': 'Közönség megtekintése',
  /** Accessible label for the link that opens an audience's page from the variants selection menu. */
  'navbar.variant.menu.view-variant-aria-label': 'Közönség megtekintése: {{title}}',

  /** Text shown in warning when browser is using HTTP1 to communicate with the Sanity API */
  'network-check.slow-protocol-warning.description':
    'A böngészője elavult HTTP protokollt használ a Sanityvel való kommunikációhoz. Ez jelentősen csökkentheti a teljesítményt.',
  /** Text for link that takes the user to the Sanity documentation to learn more about the HTTP1 issue */
  'network-check.slow-protocol-warning.learn-more-button.text': 'Tudjon meg többet',
  /** Tooltip for the link that takes the user to the Sanity documentation about the HTTP1 issue */
  'network-check.slow-protocol-warning.learn-more-button.tooltip':
    'Megnyitja a Sanity dokumentációját egy új lapon',
  /** Text for link that takes the user to the Sanity documentation to learn more about the HTTP1 issue */
  'network-check.slow-protocol-warning.snooze-button.text':
    'Ne jelenjen meg újra ebben a munkamenetben',
  /** Title text for the warning dialog when browser is using HTTP1 to communicate with the Sanity API */
  'network-check.slow-protocol-warning.title': 'Fékezve halad',

  /** Button label for "Create new document" button */
  'new-document.button': 'Létrehozás',
  /**
   * Tooltip message displayed when hovering/activating the "Create new document" action,
   * when there are templates/types available for creation
   */
  'new-document.create-new-document-label': 'Új dokumentum…',
  /** Placeholder for the "filter" input within the new document menu */
  'new-document.filter-placeholder': 'Szűrő',
  /** Loading indicator text within the new document menu */
  'new-document.loading': 'Betöltés…',
  /** Accessibility label for the list displaying options in the new document menu */
  'new-document.new-document-aria-label': 'Új dokumentum',
  /** Message for when there are no document type options in the new document menu */
  'new-document.no-document-types-found': 'Nem található dokumentumtípus',
  /**
   * Tooltip message displayed when hovering/activating the "Create new document" action,
   * when there are no templates/types to create from
   */
  'new-document.no-document-types-label': 'Nincsenek dokumentumtípusok',
  /** Message for when no results are found for a specific search query in the new document menu */
  'new-document.no-results': 'Nincs eredmény a következőre: <strong>{{searchQuery}}</strong>',
  /** Aria label for the button that opens the "Create new document" popover/dialog */
  'new-document.open-dialog-aria-label': 'Új dokumentum létrehozása',
  /** Title for "Create new document" dialog */
  'new-document.title': 'Új dokumentum létrehozása',

  /** @deprecated Label for button that will make the browser reload when users' studio version is out-of-date */
  'package-version.new-package-available.reload-button': 'Frissítéshez nyomd meg',
  /** @deprecated Title of the alert for studio users when packages in their studio are out-of-date */
  'package-version.new-package-available.title': 'A Sanity Studio készen áll a frissítésre!',

  /** Accessible name and tooltip for the button that clears the selected global perspective */
  'perspective.action.clear': 'Kijelölés törlése',

  /** Label for action to invite members to the current studio project */
  'presence.action.manage-members': 'Tagok kezelése',
  /** Accessibility label for presence menu button */
  'presence.aria-label': 'Ki van itt',
  /** Message description for when no one else is currently present */
  'presence.no-one-else-description':
    'Hívj meg embereket a projektre, hogy lásd az online státuszukat.',
  /** Message title for when no one else is currently present */
  'presence.no-one-else-title': 'Senki más nincs itt',
  /** Message for when a user is not in a document (displayed in the global presence menu) */
  'presence.not-in-a-document': 'Nincs dokumentumban',
  /** Tooltip content text for presence menu button */
  'presence.tooltip-content': 'Ki van itt',
  /** Tooltip text for document previews when one user is editing the document in a release */
  'presence.tooltip.one':
    '{{displayName}} éppen szerkeszti ezt a dokumentumot a(z) "{{releaseTitle}}" release-ben',
  /** Tooltip text for document previews when one user is editing a published or draft document */
  'presence.tooltip.one-without-release': '{{displayName}} éppen szerkeszti ezt a dokumentumot',
  /** Tooltip text for document previews when multiple users are editing the document */
  'presence.tooltip.other': undefined, // '{{count}} people are editing this document right now'
  /** Release title used in the document preview presence tooltip when the release has no title */
  'presence.tooltip.untitled-release': 'Cím nélkül',

  /** Fallback title shown when a preview does not provide a title */
  'preview.default.title-fallback': 'Cím nélkül',
  /** Fallback preview value for types that have "no value" (eg null, undefined) */
  'preview.fallback.no-value': '(nincs érték)',
  /** Alternative text for image being shown while image is being uploaded, in previews */
  'preview.image.file-is-being-uploaded.alt-text': 'A kép jelenleg feltöltés alatt áll',

  /** Compact relative time in the past, in days, eg "3 days ago" (singular) */
  'relative-time.compact.days-ago_one': '{{count}} napja',
  /** Compact relative time in the past, in days, eg "3 days ago" (plural) */
  'relative-time.compact.days-ago_other': '{{count}} napja',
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
  'relative-time.just-now': 'épp most',

  /** Action message to add document to new release */
  'release.action.add-to-new-release': 'Hozzáadás a kiadáshoz',
  /** Action message to add document to release */
  'release.action.add-to-release': 'Hozzáadás a(z) {{title}} kiadáshoz',
  /** Tooltip message for document that is already added to release */
  'release.action.already-exists-in-release': 'A dokumentum már szerepel a kiadásban',
  /** Action message for when document is already in release  */
  'release.action.already-in-release': 'Már hozzáadva a(z) {{title}} kiadáshoz',
  /** Action message for when you click to view all versions you can copy the current document to */
  'release.action.copy-to': 'Verzió másolása ide',
  /** Action message for creating new releases */
  'release.action.create-new': 'Új kiadás',
  /** Description for toast when version creation failed */
  'release.action.create-version.failure': 'A verzió létrehozása sikertelen',
  /** Action message for deleting a scheduled publish */
  'release.action.delete-schedule': 'Ütemezés törlése',
  /** Action message for when document is already in release  */
  'release.action.discard-version': 'Verzió elvetése',
  /** Description for toast when version discarding failed */
  'release.action.discard-version.failure': 'Nem sikerült a verziót elvetni',
  /** Tooltip/label for the action that opens the release edit dialog on the detail page */
  'release.action.edit-details': 'Részletek szerkesztése',
  /** Action message for editing the schedule of a scheduled publish */
  'release.action.edit-schedule': 'Ütemezés szerkesztése',
  /** Action message for when a new release is created off an existing version, draft or published document */
  'release.action.new-release': 'Új kiadás',
  /** Explanation provided when releases can't be created because the workspace release limit has been reached */
  'release.action.new-release.limit-reached': undefined, // 'This workspace is limited to {{count}} release'
  'release.action.new-release.limit-reached_other':
    'Ez a munkaterület korlátozva van {{count}} kiadásra',
  /** Action message for pausing a scheduled draft so it can be edited */
  'release.action.pause-to-edit': 'Szüneteltetés a szerkesztéshez',
  /** Tooltip message for not having permissions for creating new releases */
  'release.action.permission.error': 'Nincs jogosultsága ezt a műveletet végrehajtani',
  /** Action message for running a scheduled draft immediately */
  'release.action.publish-now': 'Közzététel most',
  /** Error message description for when a version is reverted from being unpublished */
  'release.action.revert-unpublish-version.failure.description':
    'Kérjük, próbálja újra, vagy ellenőrizze a kapcsolatot. A dokumentum közzététele továbbra is vissza lesz vonva a kiadáskor.',
  /** Error message title for when a version is reverted from being unpublished */
  'release.action.revert-unpublish-version.failure.title':
    'Nem sikerült megszüntetni a kiadáskori közzététel-visszavonás beállítását.',
  /** Action message description for when a version is reverted from being unpublished */
  'release.action.revert-unpublish-version.success.description':
    'Most már szerkesztheti ezt a verziót.',
  /** Action message title for when a version is reverted from being unpublished */
  'release.action.revert-unpublish-version.success.title':
    'A kiadáskori közzététel-visszavonás beállítása sikeresen megszüntetve.',
  /** Action message for scheduling a paused draft */
  'release.action.schedule-publish': 'Közzététel ütemezése',
  /** Error message for when a version is set to be unpublished */
  'release.action.unpublish-version.failure':
    'Nem sikerült beállítani, hogy a verzió közzététele vissza legyen vonva a kiadáskor',
  /** Action message for when a version is set to be unpublished successfully */
  'release.action.unpublish-version.success':
    'Sikeresen beállítva, hogy a(z) <strong>{{title}}</strong> közzététele vissza lesz vonva a kiadáskor',
  /** Action message for when the view release is pressed */
  'release.action.view-release': 'Kiadás megtekintése',
  /** Action message for when the view scheduled drafts is pressed */
  'release.action.view-scheduled-drafts': 'Ütemezett vázlatok megtekintése',
  /** Label for banner when release is scheduled */
  'release.banner.scheduled-for-publishing-on': 'Közzétételre ütemezve erre a dátumra: {{date}}',
  /** Label for button to show other variants in the document perspective list */
  'release.chip.button.other-variants_one': '+{{count}} változat',
  /** Label for button to show other variants in the document perspective list */
  'release.chip.button.other-variants_other': '+{{count}} változat',
  /** Label for button to show other versions in the document perspective list*/
  'release.chip.button.other-versions_one': '+{{count}} verzió',
  /** Label for button to show other versions in the document perspective list */
  'release.chip.button.other-versions_other': '+{{count}} verzió',
  /** Label for Draft chip in document header */
  'release.chip.draft': 'Vázlat',
  /** Label for Draft chip in global header */
  'release.chip.global.drafts': 'Piszkozatok',
  /** Label for Published chip in document header */
  'release.chip.published': 'Közzétéve',
  /** Label for tooltip in chip when document is in an archived release */
  'release.chip.tooltip.archived': 'Ez a kiadás archiválva lett és nem szerkeszthető.',
  /** Label for tooltip in chip with the created date */
  'release.chip.tooltip.created-date': 'Létrehozva {{date}}',
  /** Label for tooltip in draft chip when it's a live edit document */
  'release.chip.tooltip.draft-disabled.live-edit':
    'Ez a dokumentum élő szerkesztési módban van, a piszkozatok le vannak tiltva',
  /** Label for tooltip in chip with the lasted edited date */
  'release.chip.tooltip.edited-date': 'Szerkesztve {{date}}',
  /** Label for tooltip in chip when document is intended for a future release that hasn't been scheduled */
  'release.chip.tooltip.intended-for-date': 'Tervezett dátum: {{date}}',
  /** Label for tooltip in chip when there is no recent draft edits */
  'release.chip.tooltip.no-edits': 'Nincsenek szerkesztések',
  /** Label for tooltip in chip when document isn't published */
  'release.chip.tooltip.not-published': 'Nincs közzétéve',
  'release.chip.tooltip.other-variants_one': 'Egy változat',
  'release.chip.tooltip.other-variants_other': '{{count}} változat',
  'release.chip.tooltip.other-versions_one': 'Egy további verzió a kiadásokon kívül',
  'release.chip.tooltip.other-versions_other': '{{count}} további verzió a kiadásokon kívül',
  /** Label for tooltip in chip with the published date */
  'release.chip.tooltip.published-date': 'Közzétéve {{date}}',
  /** Label for tooltip in chip when document is in a release that has been scheduled */
  'release.chip.tooltip.scheduled-for-date': 'Ütemezett dátum: {{date}}',
  /** Label for tooltip in scheduled chip without a known date */
  'release.chip.tooltip.unknown-date': 'Ismeretlen dátum',
  /** Label for tooltip on deleted release */
  'release.deleted-tooltip': 'Ez a kiadás törölve lett',
  /** Title for copying version to a new release dialog */
  'release.dialog.copy-to-release.title': 'Verzió másolása új kiadásba',
  /** Title for action create a release */
  'release.dialog.create.confirm': 'Kiadás létrehozása',
  /** Title for creating releases dialog */
  'release.dialog.create.title': 'Új kiadás',
  /** Body text when deleting scheduled draft and draft is already up to date */
  'release.dialog.delete-schedule-draft.body-already-current':
    'Töröljük ezt az ütemezett vázlatot? A vázlatod már naprakész.',
  /** Body text when deleting scheduled draft and changes will be saved to draft */
  'release.dialog.delete-schedule-draft.body-will-save-to-draft':
    'Töröljük ezt az ütemezett vázlatot? A változások mentésre kerülnek a vázlatba.',
  /** Body text when deleting scheduled draft with checkbox shown for user choice */
  'release.dialog.delete-schedule-draft.body-with-choice': 'Töröljük ezt az ütemezett vázlatot?',
  /** Confirm button text for deleting a scheduled draft */
  'release.dialog.delete-schedule-draft.confirm': 'Igen, ütemezés törlése',
  /** Checkbox label for copying scheduled draft to draft before deletion */
  'release.dialog.delete-schedule-draft.copy-checkbox':
    'Megtartom az ütemezett változásaimat azzal, hogy másolom őket a vázlatba (ajánlott)',
  /** Explanation text shown when scheduled draft has different changes than current draft */
  'release.dialog.delete-schedule-draft.different-changes-explanation':
    'Az ütemezett vázlatod különböző változásokat tartalmaz, mint a jelenlegi vázlatod.',
  /** Header for the dialog confirming deletion of a scheduled draft */
  'release.dialog.delete-schedule-draft.header': 'Ütemezett vázlat törlése',
  /** Explanation text shown when the current draft could not be read */
  'release.dialog.delete-schedule-draft.unresolved-draft-explanation':
    'A jelenlegi piszkozatot nem sikerült betölteni. Az ütemezett módosítások másolása felülírja azt.',
  /** Explanation text shown when the scheduled draft could not be read */
  'release.dialog.delete-schedule-draft.unresolved-scheduled-draft-explanation':
    'Az ütemezett piszkozatot nem sikerült betölteni. A másolása felülírhatja a piszkozatot hibás tartalommal.',
  /** Body text for change schedule dialog */
  'release.dialog.edit-schedule.body':
    'Válasszon új dátumot és időpontot az ütemezett közzétételhez.',
  /** Confirm button text for change schedule dialog */
  'release.dialog.edit-schedule.confirm': 'Ütemezés frissítése',
  /** Header for change schedule dialog */
  'release.dialog.edit-schedule.header': 'Ütemezés megváltoztatása',
  /** Label for the save action in the edit release dialog */
  'release.dialog.edit.confirm': 'Mentés',
  /** Field label for the release description in the edit release dialog */
  'release.dialog.edit.description-label': 'Leírás',
  /** Title for the edit release dialog */
  'release.dialog.edit.title': 'Kiadás szerkesztése',
  /** Field label for the release title in the edit release dialog */
  'release.dialog.edit.title-label': 'Cím',
  /** Body text for the dialog confirming running a scheduled draft immediately */
  'release.dialog.publish-scheduled-draft.body':
    'Biztosan azonnal közzé szeretné tenni ezt az ütemezett vázlatot?',
  /** Confirm button text for running a scheduled draft immediately */
  'release.dialog.publish-scheduled-draft.confirm': 'Igen, futtatás most',
  /** Header for the dialog confirming running a scheduled draft immediately */
  'release.dialog.publish-scheduled-draft.header': 'Vázlat közzététele most',
  /** Label for description in tooltip to explain release types */
  'release.dialog.tooltip.description':
    'Ez csak tervezéshez, előnézetekhez és a dokumentumok közötti ütközések jelzéséhez szolgál. Az itt megadott időpont nem ütemezi a kiadást. A kiadást továbbra is el kell indítania vagy ütemeznie, amint minden dokumentum készen áll.',
  /** Label for noting that a release time is not final */
  'release.dialog.tooltip.note': 'Később mindig megváltoztathatja.',
  /** Title for tooltip to explain release time */
  'release.dialog.tooltip.title': 'A kiadás körülbelüli ideje',
  /** The placeholder text when the release doesn't have a description */
  'release.form.placeholder-describe-release': 'Írja le a kiadást...',
  /** Tooltip for button to hide release visibility */
  'release.layer.hide': 'Kiadás elrejtése',
  /** Label for the release menu */
  'release.menu.label': 'Kiadás menü',
  /** Menu item label for scheduled drafts */
  'release.menu.scheduled-drafts': 'Ütemezett vázlatok megtekintése',
  /** Menu item label for scheduled drafts, in the releases menu of a studio with the variants beta */
  'release.menu.scheduled-drafts-variants': 'Ütemezett piszkozatok megtekintése',
  /** Tooltip for the release menu */
  'release.menu.tooltip': 'Műveletek',
  /** Menu item label for viewing content releases */
  'release.menu.view-releases': 'Tartalomkiadások megtekintése',
  /** Menu item label for viewing content releases, in the releases menu of a studio with the variants beta */
  'release.menu.view-releases-variants': 'Tartalomkiadások megtekintése',
  /** Label above a release's title in the navbar perspective chip's tooltip */
  'release.navbar.chip-label.release': 'Kiadás',
  /** Label above "Drafts" or "Published" in the navbar perspective chip's tooltip */
  'release.navbar.chip-label.version': 'Verzió',
  /** Label for draft perspective in navbar */
  'release.navbar.drafts': 'Piszkozatok',
  /** Placeholder for the releases perspective filter. */
  'release.navbar.filter-placeholder': 'Verzió vagy kiadás keresése',
  /** Placeholder for the perspective filter in a studio with content releases off, where the menu lists no releases. */
  'release.navbar.filter-placeholder-no-releases': 'Verziók keresése…',
  /** Placeholder for the releases perspective filter in a studio with the variants beta. */
  'release.navbar.filter-placeholder-variants': 'Verziók és kiadások keresése…',
  /** Accessible name for the chevron that opens the releases menu */
  'release.navbar.open-releases': 'Kiadások megnyitása',
  /** Label for published releases in navbar */
  'release.navbar.published': 'Közzétéve',
  /** Tooltip for releases navigation in navbar */
  'release.navbar.tooltip': 'Ütemezés megtekintése',
  /** Accessible label for the link that opens a release's page from the global perspective menu */
  'release.navbar.view-release-aria-label': '{{title}} kiadás megtekintése',
  /** The placeholder text when the release doesn't have a title */
  'release.placeholder-untitled-release': 'Cím nélküli kiadás',
  /** Description for warning that the published schedule time is in the past */
  'release.schedule-dialog.publish-date-in-past-warning': 'Jövőbeli időpontra és dátumra ütemezze.',
  /** Label for date picker when scheduling a release */
  'release.schedule-dialog.select-publish-date-label': 'Közzététel ekkor',
  /** The toast description that will be shown when the user has a release perspective which is now archived */
  'release.toast.archived-release.description': 'A kiadás rögzítése fel lett oldva',
  /** The toast title that will be shown when the user has a release perspective which is now archived */
  'release.toast.archived-release.title': "A(z) '{{title}}' kiadás archiválva lett",
  /** The toast title that will be shown the creating a release fails */
  'release.toast.create-release-error.title': 'A kiadás létrehozása sikertelen',
  /** Error toast for deleting a scheduled draft */
  'release.toast.delete-schedule-draft.error':
    'Nem sikerült törölni az ütemezett vázlatdokumentumot <strong>{{title}}</strong>: {{error}}',
  /** Success toast for deleting a scheduled draft */
  'release.toast.delete-schedule-draft.success':
    'Az ütemezett vázlatdokumentum <strong>{{title}}</strong> törölve lett.',
  /** The toast title shown when saving edits to a release's details fails */
  'release.toast.edit-release-error.title': 'Nem sikerült menteni a kiadás részleteit',
  /** The toast title that will be shown when the user has a release perspective which is now deleted
   * @deprecated – no longer needed
   * */
  'release.toast.not-found-release.title': "A(z) '{{title}}' kiadás nem található",
  /** Error toast for pausing a scheduled draft */
  'release.toast.pause-scheduled-draft.error':
    'Nem sikerült szüneteltetni az ütemezett vázlatdokumentumot <strong>{{title}}</strong>: {{error}}',
  /** Error toast for running a scheduled publish immediately */
  'release.toast.publish-scheduled-draft.error':
    'Nem sikerült közzétenni az ütemezett vázlatdokumentumot <strong>{{title}}</strong>: {{error}}',
  /** Success toast for running a scheduled publish immediately */
  'release.toast.publish-scheduled-draft.success':
    'Az ütemezett vázlatdokumentum <strong>{{title}}</strong> közzétéve lett.',
  /** The toast description that will be shown when the user has a release perspective which is now published */
  'release.toast.published-release.description': 'A kiadás rögzítése fel lett oldva',
  /** The toast title that will be shown when the user has a release perspective which is now published */
  'release.toast.published-release.title': "A(z) '{{title}}' kiadás közzétéve lett",
  /** The toast title shown when a link selects a release in a studio with content releases off. `{{name}}` is the release id from the link */
  'release.toast.releases-off-perspective.title':
    'A kiadások ki vannak kapcsolva ebben a studióban, ezért ez a hivatkozás a kiadás nélkül nyílik meg',
  /** Error toast for rescheduling a draft */
  'release.toast.reschedule-scheduled-draft.error':
    'Nem sikerült újraütemezni az ütemezett vázlatdokumentumot <strong>{{title}}</strong>: {{error}}',
  /** Success toast for rescheduling a draft */
  'release.toast.reschedule-scheduled-draft.success':
    'Az ütemezett vázlatdokumentum <strong>{{title}}</strong> újraütemezve lett.',
  /** Error toast for scheduling a paused draft */
  'release.toast.schedule-publish.error': 'Nem sikerült ütemezni a vázlatot: {{error}}',
  /** Success toast for scheduling a paused draft */
  'release.toast.schedule-publish.success': 'A vázlat ütemezése sikeresen megtörtént',
  /** The toast title that will be shown when the user has a scheduled draft perspective which is now published */
  'release.toast.scheduled-draft-published.title': 'Az ütemezett vázlat közzététele megtörtént',
  /** Label for when a version of a document has already been added to the release */
  'release.tooltip.already-added': 'E dokumentum egy verziója már hozzá lett adva',
  /** Label for when a release is scheduled / scheduling and a user can't add a document version to it */
  'release.tooltip.locked':
    'Ez a kiadás ütemezve lett. Törölje az ütemezést, hogy több dokumentumot adhasson hozzá.',
  /** Label for the release type 'as soon as possible' */
  'release.type.asap': 'ASAP',
  /** Label for the release type 'at time', meaning it's a release with a scheduled date */
  'release.type.scheduled': 'Meghatározott időpontban',
  /** Label for the release type 'undecided' */
  'release.type.undecided': 'Határozatlan',
  /** Tooltip for the dropdown to show all versions of document */
  'release.version-list.tooltip': 'Az összes dokumentumverzió megtekintése',

  /** Button text for contacting support in the releases misconfiguration dialog */
  'releases.upsell.misconfiguration.contact-support': 'Kapcsolatfelvétel a támogatással',
  /** Header for the releases misconfiguration dialog */
  'releases.upsell.misconfiguration.header': 'A tartalomkiadások konfigurációs problémája',
  /** Message shown in the releases misconfiguration dialog */
  'releases.upsell.misconfiguration.message':
    'A tartalomkiadások engedélyezve vannak a projektedhez, de úgy tűnik, hogy konfigurációs probléma van a kiadási korlátaiddal. Kérjük, lépj kapcsolatba a támogatással, hogy a tartalomkiadásaid megfelelően legyenek konfigurálva.',

  /** Confirm button text for the schedule publish dialog */
  'schedule-publish-dialog.confirm': 'Ütemezés',
  /** Description for the schedule publish dialog */
  'schedule-publish-dialog.description': 'Válassza ki, mikor legyen közzétéve ez a dokumentum.',
  /** Header for the schedule publish dialog */
  'schedule-publish-dialog.header': 'Vázlat közzétételének ütemezése',

  /** Title for a scheduled draft release */
  'scheduled-drafts.release.title': 'Ütemezett közzététel',

  /** Label for the dataset of the workspace whose schema failed to compile */
  'schema-errors.location.dataset': 'Dataset',
  /** Label for the project ID of the workspace whose schema failed to compile */
  'schema-errors.location.project-id': 'Projektazonosító',
  /** Label for the source within the workspace whose schema failed to compile
   * @deprecated no longer in use
   */
  'schema-errors.location.source': 'Forrás',
  /** Title for the section naming the workspace whose schema failed to compile */
  'schema-errors.location.title': 'A hiba helye',
  /** Label for the workspace whose schema failed to compile */
  'schema-errors.location.workspace': 'Munkaterület',
  /** Title for the schema errors screen */
  'schema-errors.title': 'Sémahibák',

  /** Accessibility label to open search action when the search would go fullscreen (eg on narrower screens) */
  'search.action-open-aria-label': 'Keresés megnyitása',
  /** Action label for adding a search filter */
  'search.action.add-filter': 'Szűrő hozzáadása',
  /** Action label for clearing search filters */
  'search.action.clear-filters': 'Szűrők törlése',
  /** Label for action to clear recent searches */
  'search.action.clear-recent-searches': 'Legutóbbi keresések törlése',
  /** Accessibility label for action to clear all currently applied document type filters */
  'search.action.clear-type-filters-aria-label': 'Kijelölt szűrők törlése',
  /** Label for action to clear all currently applied document type filters */
  'search.action.clear-type-filters-label': 'Törlés',
  /** Accessibility label for when the search is full screen (on narrow screens) and you want to close the search */
  'search.action.close-search-aria-label': 'Keresés bezárása',
  /** Accessibility label for filtering by document type */
  'search.action.filter-by-document-type-aria-label': 'Szűrés dokumentumtípus alapján',
  /** Accessibility action label for removing an already applied search filter */
  'search.action.remove-filter-aria-label': 'Szűrő eltávolítása',
  /**
   * Text displayed when either no document type(s) have been selected, or we need a fallback,
   * eg "Search for all types".
   */
  'search.action.search-all-types': 'Összes dokumentum keresése',
  /**
   * Text displayed when we are able to determine one or more document types that will be used for
   * searching, and can fit within the space assigned by the design.
   */
  'search.action.search-specific-types': 'Keresés a következőkre: {{types, list}}',
  /**
   * Text displayed when we are able to determine one or more document types that will be used for
   * searching, but cannot list them all within the space assigned by the design, so we need an
   * additional "and X more" suffix. Allows using pluralization suffixes, eg `_one`, `_other` etc.
   */
  'search.action.search-specific-types-truncated': undefined, // 'Search for {{types, list}} +{{count}} more'
  /** Dialog title for action to select an asset of unknown type */
  'search.action.select-asset': 'Eszköz kiválasztása',
  /** Dialog title for action to select a file asset */
  'search.action.select-asset_file': 'Fájl kiválasztása',
  /** Dialog title for action to select an image asset */
  'search.action.select-asset_image': 'Kép kiválasztása',
  /** Accessibility label for when the search is full screen (on narrow screens) and you want to hide filters */
  'search.action.toggle-filters-aria-label_hide': 'Szűrők elrejtése',
  /** Accessibility label for when the search is full screen (on narrow screens) and you want to show filters */
  'search.action.toggle-filters-aria-label_show': 'Szűrők megjelenítése',
  /** Label for when the search is full screen (on narrow screens) and you want to hide filters */
  'search.action.toggle-filters-label_hide': 'Szűrők elrejtése',
  /** Label for when the search is full screen (on narrow screens) and you want to show filters */
  'search.action.toggle-filters-label_show': 'Szűrők megjelenítése',
  /** Tooltip text for the global search button */
  'search.button.tooltip': 'Keresés',
  /**
   * A list of provided types (use `list` formatter preferably).
   */
  'search.document-type-list': '{{types, list}}',
  /**
   * In the context of a list of document types - no filtering selection has been done,
   * thus the default is "all types".
   */
  'search.document-type-list-all-types': 'Összes típus',
  /**
   * A list of provided types that has been truncated - more types are included but not displayed,
   * thus we need to indicate that there are more. Allows using pluralization suffixes,
   * eg `_one`, `_other` etc.
   */
  'search.document-type-list-truncated': undefined, // '{{types, list}} +{{count}} more'
  /** Accessibility label for list displaying the available document types */
  'search.document-types-aria-label': 'Dokumentumtípusok',
  /** Label for when no document types matching the filter are found */
  'search.document-types-no-matches-found': 'Nincs találat erre: {{filter}}',
  /** Description for error when a filter cannot be displayed, describes that you should check the schema */
  'search.error.display-filter-description':
    'Ez azt jelezheti, hogy érvénytelen beállítások vannak a sémában.',
  /** Title for error when a filter cannot be displayed (mainly a developer-oriented error) */
  'search.error.display-filter-title': 'Hiba történt a szűrő megjelenítése közben.',
  /** Description for error when no valid asset source is found, describes that you should check the the current studio config */
  'search.error.no-valid-asset-source-check-config-description':
    'Kérjük, ellenőrizze, hogy engedélyezve van-e a stúdió konfigurációs fájljában.',
  /** Description for error when no valid asset source is found, describes that only the default asset is supported */
  'search.error.no-valid-asset-source-only-default-description':
    'Jelenleg csak az alapértelmezett eszközforrás támogatott.',
  /** Title for error when no valid asset sources found */
  'search.error.no-valid-asset-source-title': 'Nem található érvényes eszközforrás.',
  /** Helpful description for when search returned an error that we are not able to describe in detail */
  'search.error.unspecified-error-help-description':
    'Kérjük, próbálja újra vagy ellenőrizze a kapcsolatot',
  /** Title label for when search returned an error that we are not able to describe in detail */
  'search.error.unspecified-error-title': 'Valami hiba történt a keresés során',
  /**
   * Label for "All fields", a label that appears above the list of available fields when filtering.
   * If one or more document type has been chosen as filter, this label is replaced with a group of
   * fields per selected document type
   */
  'search.filter-all-fields-header': 'Összes mező',
  /** Label for the action of changing from one file to a different file in asset search filter */
  'search.filter-asset-change_file': 'Fájl cseréje',
  /** Label for the action of changing from one image to a different image in asset search filter */
  'search.filter-asset-change_image': 'Kép cseréje',
  /** Label for the action of clearing the currently selected asset in an image/file filter */
  'search.filter-asset-clear': 'Törlés',
  /** Label for the action of selecting a file in asset search filter */
  'search.filter-asset-select_file': 'Fájl kiválasztása',
  /** Label for the action of selecting an image in asset search filter */
  'search.filter-asset-select_image': 'Kép kiválasztása',
  /** Label for boolean filter - false */
  'search.filter-boolean-false': 'Hamis',
  /** Label for boolean filter - true */
  'search.filter-boolean-true': 'Igaz',
  /** Accessibility label for list that lets you filter fields by title, when adding a new filter in search */
  'search.filter-by-title-aria-label': 'Szűrés cím alapján',
  /** Accessibility label for date filter input */
  'search.filter-date-aria-label': 'Dátum',
  /** Accessibility label for selecting end date on the date range search filter */
  'search.filter-date-range-end-date-aria-label': 'Befejezés dátuma',
  /** Accessibility label for selecting start date on the date range search filter */
  'search.filter-date-range-start-date-aria-label': 'Kezdő dátum',
  /**
   * Label for "Days"/"Months"/"Years" when selecting it as unit in "X days ago" search filter.
   * Capitalized, as it would be listed in a dropdown.
   */
  'search.filter-date-unit_days': 'Napok',
  'search.filter-date-unit_months': 'Hónapok',
  'search.filter-date-unit_years': 'Évek',
  /** Accessibility label for selecting the unit (day/month/year) when adding "X days ago" search filter */
  'search.filter-date-unit-aria-label': 'Egység kiválasztása',
  /** Accessibility label for the input value (days/months/years) when adding "X days ago" search filter */
  'search.filter-date-value-aria-label': 'Egység értéke',
  /** Label for "field description" shown in tooltip when navigating list of possible fields to filter */
  'search.filter-field-tooltip-description': 'Mező leírása',
  /** Label for "field name" shown in tooltip when navigating list of possible fields to filter */
  'search.filter-field-tooltip-name': 'Mező neve',
  /** Label for "Used in document types", a list of the document types a field appears in. Shown in tooltip when navigating list of possible fields to filter */
  'search.filter-field-tooltip-used-in-document-types': 'Használt dokumentumtípusokban',
  /** Label for when no fields/filters are found for the given term */
  'search.filter-no-matches-found': 'Nincs találat erre: {{filter}}',
  /** Placeholder value for maximum numeric value filter */
  'search.filter-number-max-value-placeholder': 'Max érték',
  /** Placeholder value for minimum numeric value filter */
  'search.filter-number-min-value-placeholder': 'Min érték',
  /** Placeholder value for the number filter */
  'search.filter-number-value-placeholder': 'Érték',
  /** Placeholder for the "Filter" input, when narrowing possible fields/filters */
  'search.filter-placeholder': 'Szűrő',
  /** Label for the action of clearing the currently selected document in a reference filter */
  'search.filter-reference-clear': 'Törlés',
  /**
   * Label for "shared fields", a label that appears above a list of fields that all filtered types
   * have in common, when adding a new filter. For instance, if "book" and "employee" both have a
   * "title" field, this field would be listed under "shared fields".
   * */
  'search.filter-shared-fields-header': 'Közös mezők',
  /** Placeholder value for the string filter */
  'search.filter-string-value-placeholder': 'Érték',
  /** Label/placeholder prompting user to select one of the predefined, allowed values for a string field */
  'search.filter-string-value-select-predefined-value': 'Válasszon...',
  /** Accessibility label for the "Filters" list, that is shown when using "Add filter" in search (singular) */
  'search.filters-aria-label_one': 'Szűrő',
  /** Accessibility label for the "Filters" list, that is shown when using "Add filter" in search (plural) */
  'search.filters-aria-label_other': 'Szűrők',
  /** Label for instructions on how to use the search - displayed when no recent searches are available */
  'search.instructions': 'Használja a <ControlsIcon/>-t a keresés finomításához',
  /** Helpful description for when no search results are found */
  'search.no-results-help-description':
    'Próbálj meg egy másik kulcsszót vagy állítsd be a szűrőket',
  /** Title label for when no search results are found */
  'search.no-results-title': 'Nincs találat',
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
    '<Field/> <Operator>van</Operator> <Value>{{count}} elem</Value>',
  'search.operator.array-count-equal.description_other':
    '<Field/> <Operator>van</Operator> <Value>{{count}} elem</Value>',
  'search.operator.array-count-equal.name': 'mennyiség az',
  'search.operator.array-count-gt.description_one':
    '<Field/> <Operator>van ></Operator> <Value>{{count}} elem</Value>',
  'search.operator.array-count-gt.description_other':
    '<Field/> <Operator>van ></Operator> <Value>{{count}} elem</Value>',
  'search.operator.array-count-gt.name': 'mennyiség több mint',
  'search.operator.array-count-gte.description_one':
    '<Field/> <Operator>van ≥</Operator> <Value>{{count}} elem</Value>',
  'search.operator.array-count-gte.description_other':
    '<Field/> <Operator>van ≥</Operator> <Value>{{count}} elem</Value>',
  'search.operator.array-count-gte.name': 'mennyiség több vagy egyenlő',
  'search.operator.array-count-lt.description_one':
    '<Field/> <Operator><</Operator> <Value>{{count}} elemet tartalmaz</Value>',
  'search.operator.array-count-lt.description_other':
    '<Field/> <Operator><</Operator> <Value>{{count}} elemet tartalmaz</Value>',
  'search.operator.array-count-lt.name': 'mennyiség kevesebb mint',
  'search.operator.array-count-lte.description_one':
    '<Field/> <Operator>≤</Operator> <Value>{{count}} elemet tartalmaz</Value>',
  'search.operator.array-count-lte.description_other':
    '<Field/> <Operator>≤</Operator> <Value>{{count}} elemet tartalmaz</Value>',
  'search.operator.array-count-lte.name': 'mennyiség kevesebb vagy egyenlő',
  'search.operator.array-count-not-equal.description_one':
    '<Field/> <Operator>nem tartalmaz</Operator> <Value>{{count}} elemet</Value>',
  'search.operator.array-count-not-equal.description_other':
    '<Field/> <Operator>nem tartalmaz</Operator> <Value>{{count}} elemet</Value>',
  'search.operator.array-count-not-equal.name': 'mennyiség nem az',
  /**
   * Array should have a count within the range of given filter values.
   * Gets passed `{{from}}` and `{{to}}` values.
   **/
  'search.operator.array-count-range.description':
    '<Field/> <Operator>van között</Operator> <Value>{{from}} → {{to}} elem</Value>',
  'search.operator.array-count-range.name': 'mennyiség között van',
  'search.operator.array-list-includes.description':
    '<Field/> <Operator>tartalmaz</Operator> <Value>{{value}}</Value>',
  'search.operator.array-list-includes.name': 'tartalmaz',
  'search.operator.array-list-not-includes.description':
    '<Field/> <Operator>nem tartalmaz</Operator> <Value>{{value}}</Value>',
  'search.operator.array-list-not-includes.name': 'nem tartalmaz',
  'search.operator.array-reference-includes.description':
    '<Field/> <Operator>tartalmaz</Operator> <Value>{{value}}</Value>',
  'search.operator.array-reference-includes.name': 'tartalmaz',
  'search.operator.array-reference-not-includes.description':
    '<Field/> <Operator>nem tartalmazza</Operator> <Value>{{value}}</Value>',
  'search.operator.array-reference-not-includes.name': 'nem tartalmazza',
  'search.operator.asset-file-equal.description':
    '<Field/> <Operator>az</Operator> <Value>{{value}}</Value>',
  'search.operator.asset-file-equal.name': 'az',
  'search.operator.asset-file-not-equal.description':
    '<Field/> <Operator>nem az</Operator> <Value>{{value}}</Value>',
  'search.operator.asset-file-not-equal.name': 'nem az',
  'search.operator.asset-image-equal.description':
    '<Field/> <Operator>az</Operator> <Value>{{value}}</Value>',
  'search.operator.asset-image-equal.name': 'az',
  'search.operator.asset-image-not-equal.description':
    '<Field/> <Operator>nem az</Operator> <Value>{{value}}</Value>',
  'search.operator.asset-image-not-equal.name': 'nem az',
  /**
   * Boolean value should be the given filter value (true/false).
   * Context passed is `true` and `false`, allowing for more specific translations:
   * - `search.operator.boolean-equal.description_true`
   * - `search.operator.boolean-equal.description_false`
   */
  'search.operator.boolean-equal.description':
    '<Field/> <Operator>az</Operator> <Value>{{value}}</Value>',
  'search.operator.boolean-equal.name': 'az',
  'search.operator.date-after.description':
    '<Field/> <Operator>utána van</Operator> <Value>{{value}}</Value>',
  'search.operator.date-after.name': 'utána van',
  'search.operator.date-before.description':
    '<Field/> <Operator>előtte van</Operator> <Value>{{value}}</Value>',
  'search.operator.date-before.name': 'előtte van',
  'search.operator.date-equal.description':
    '<Field/> <Operator>az</Operator> <Value>{{value}}</Value>',
  'search.operator.date-equal.name': 'az',
  'search.operator.date-last.description':
    '<Field/> <Operator>az utolsóban van</Operator> <Value>{{value}}</Value>',
  'search.operator.date-last.name': 'az utolsóban van',
  'search.operator.date-not-equal.description':
    '<Field/> <Operator>nem az</Operator> <Value>{{value}}</Value>',
  'search.operator.date-not-equal.name': 'nem az',
  'search.operator.date-range.description': '<Field/> <Operator>között van</Operator> <Value/>',
  'search.operator.date-range.name': 'között van',
  'search.operator.date-time-after.description':
    '<Field/> <Operator>utána van</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-after.name': 'után',
  'search.operator.date-time-before.description':
    '<Field/> <Operator>korábbi, mint</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-before.name': 'előtt',
  'search.operator.date-time-equal.description':
    '<Field/> <Operator>ez</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-equal.name': 'ez',
  'search.operator.date-time-last.description':
    '<Field/> <Operator>az utolsó</Operator> <Value>{{value}}</Value> időszakban van',
  'search.operator.date-time-last.name': 'utolsó',
  'search.operator.date-time-not-equal.description':
    '<Field/> <Operator>nem</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-not-equal.name': 'nem',
  'search.operator.date-time-range.description':
    '<Field/> <Operator>között van</Operator> <Value/>',
  'search.operator.date-time-range.name': 'között van',
  'search.operator.defined.description':
    '<Field/> <Operator>van</Operator> <Value>nem üres</Value>',
  'search.operator.defined.name': 'nem üres',
  'search.operator.not-defined.description':
    '<Field/> <Operator>van</Operator> <Value>üres</Value>',
  'search.operator.not-defined.name': 'üres',
  'search.operator.number-equal.description':
    '<Field/> <Operator>ez</Operator> <Value>{{value}}</Value>',
  'search.operator.number-equal.name': 'ez',
  'search.operator.number-gt.description':
    '<Field/> <Operator>></Operator> <Value>{{value}}</Value>',
  'search.operator.number-gt.name': 'nagyobb, mint',
  'search.operator.number-gte.description':
    '<Field/> <Operator>≥</Operator> <Value>{{value}}</Value>',
  'search.operator.number-gte.name': 'nagyobb vagy egyenlő',
  'search.operator.number-lt.description':
    '<Field/> <Operator><</Operator> <Value>{{value}}</Value>',
  'search.operator.number-lt.name': 'kisebb, mint',
  'search.operator.number-lte.description':
    '<Field/> <Operator>≤</Operator> <Value>{{value}}</Value>',
  'search.operator.number-lte.name': 'kisebb vagy egyenlő',
  'search.operator.number-not-equal.description':
    '<Field/> <Operator>nem</Operator> <Value>{{value}}</Value>',
  'search.operator.number-not-equal.name': 'nem',
  'search.operator.number-range.description':
    '<Field/> <Operator>között van</Operator> <Value>{{from}} → {{to}}</Value>',
  'search.operator.number-range.name': 'között van',
  'search.operator.portable-text-contains.description':
    '<Field/> <Operator>tartalmazza</Operator> <Value>{{value}}</Value>',
  'search.operator.portable-text-contains.name': 'tartalmazza',
  'search.operator.portable-text-equal.description':
    '<Field/> <Operator>az</Operator> <Value>{{value}}</Value>',
  'search.operator.portable-text-equal.name': 'az',
  'search.operator.portable-text-not-contains.description':
    '<Field/> <Operator>nem tartalmazza</Operator> <Value>{{value}}</Value>',
  'search.operator.portable-text-not-contains.name': 'nem tartalmazza',
  'search.operator.portable-text-not-equal.description':
    '<Field/> <Operator>nem</Operator> <Value>{{value}}</Value>',
  'search.operator.portable-text-not-equal.name': 'nem',
  'search.operator.reference-asset-file.description':
    '<Field/> <Operator>→</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-asset-file.name': 'fájl',
  'search.operator.reference-asset-image.description':
    '<Field/> <Operator>→</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-asset-image.name': 'kép',
  'search.operator.reference-document.description':
    '<Field/> <Operator>→</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-document.name': 'dokumentum',
  'search.operator.reference-equal.description':
    '<Field/> <Operator>az</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-equal.name': 'az',
  'search.operator.reference-not-equal.description':
    '<Field/> <Operator>nem</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-not-equal.name': 'nem',
  'search.operator.slug-contains.description':
    '<Field/> <Operator>tartalmazza</Operator> <Value>{{value}}</Value>',
  'search.operator.slug-contains.name': 'tartalmazza',
  'search.operator.slug-equal.description':
    '<Field/> <Operator>az</Operator> <Value>{{value}}</Value>',
  'search.operator.slug-equal.name': 'az',
  'search.operator.slug-not-contains.description':
    '<Field/> <Operator>nem tartalmazza</Operator> <Value>{{value}}</Value>',
  'search.operator.slug-not-contains.name': 'nem tartalmazza',
  'search.operator.slug-not-equal.description':
    '<Field/> <Operator>nem</Operator> <Value>{{value}}</Value>',
  'search.operator.slug-not-equal.name': 'nem',
  'search.operator.string-contains.description':
    '<Field/> <Operator>tartalmazza</Operator> <Value>{{value}}</Value>',
  'search.operator.string-contains.name': 'tartalmazza',
  'search.operator.string-equal.description':
    '<Field/> <Operator>az</Operator> <Value>{{value}}</Value>',
  'search.operator.string-equal.name': 'az',
  'search.operator.string-list-equal.description':
    '<Field/> <Operator>az</Operator> <Value>{{value}}</Value>',
  'search.operator.string-list-equal.name': 'az',
  'search.operator.string-list-not-equal.description':
    '<Field/> <Operator>nem</Operator> <Value>{{value}}</Value>',
  'search.operator.string-list-not-equal.name': 'nem',
  'search.operator.string-not-contains.description':
    '<Field/> <Operator>nem tartalmazza</Operator> <Value>{{value}}</Value>',
  'search.operator.string-not-contains.name': 'nem tartalmazza',
  'search.operator.string-not-equal.description':
    '<Field/> <Operator>nem</Operator> <Value>{{value}}</Value>',
  'search.operator.string-not-equal.name': 'nem',
  /** Label for the "Best match" search ordering type */
  'search.ordering.best-match-label': 'Legjobb találat',
  /** Label for the "Created: Oldest first" search ordering type */
  'search.ordering.created-ascending-label': 'Létrehozva: A legrégebbi először',
  /** Label for the "Created: Newest first" search ordering type */
  'search.ordering.created-descending-label': 'Létrehozva: A legújabb először',
  /** Label for the "Updated: Oldest first" search ordering type */
  'search.ordering.updated-ascending-label': 'Frissítve: A legrégebbi először',
  /** Label for the "Updated: Newest first" search ordering type */
  'search.ordering.updated-descending-label': 'Frissítve: A legújabb először',
  /** Placeholder text for the global search input field */
  'search.placeholder': 'Keresés',
  /** Accessibility label for the recent searches section, shown when no valid search terms has been given */
  'search.recent-searches-aria-label': 'Legutóbbi keresések',
  /** Label/heading shown for the recent searches section */
  'search.recent-searches-label': 'Legutóbbi keresések',
  /** Accessibility label for the search results section, shown when the user has typed valid terms */
  'search.search-results-aria-label': 'Keresési eredmények',

  /** Accessibility label for the navbar status button */
  'status-button.aria-label': 'Konfiguráció állapota',

  'time-zone.action.search-for-timezone-placeholder': 'Keressen várost vagy időzónát',
  'time-zone.action.select-local-time-zone': 'Válassza ki a helyi időzónát',
  'time-zone.dialog-info.content-releases':
    'A kiválasztott időzóna megváltoztatja, hogy hogyan jelennek meg a dátumok a tartalomkiadásokban.',
  'time-zone.dialog-info.input':
    'A kiválasztott időzóna csak ennek a bevitelnek a dátumait változtatja meg ebben a dokumentumban.',
  'time-zone.dialog-info.scheduled-publishing':
    'A kiválasztott időzóna megváltoztatja, hogy hogyan jelennek meg a dátumok az ütemezésekben.',
  'time-zone.local-time': 'helyi idő',
  'time-zone.time-zone': 'Időzóna',
  /**
   * Tooltip content for the time zone dialog
   * @deprecated no longer in use
   */
  'time-zone.time-zone-tooltip-content-releases':
    'Kiadások megjelenítése {{alternativeName}} GMT{{offset}} szerint',
  'time-zone.time-zone-tooltip-input':
    '<em>{{title}}</em> megjelenítése {{alternativeName}} GMT{{offset}} szerint',
  /**
   * Tooltip content for the time zone dialog
   * @deprecated no longer in use
   */
  'time-zone.time-zone-tooltip-scheduled-publishing':
    'Ütemezések megjelenítése {{alternativeName}} GMT{{offset}} szerint',

  /** Title for the changes tooltip in the history inspector*/
  'timeline.changes.title': 'Változtatások szerzője',
  /** Description for error when the timeline for the given document can't be loaded */
  'timeline.error.load-document-changes-description':
    'A dokumentum előzmény tranzakciói nem érintettek.',
  /** Title for error when the timeline for the given document can't be loaded */
  'timeline.error.load-document-changes-title':
    'Hiba történt a dokumentum változásainak lekérése közben.',
  /** Description for error when the timeline for the given document can't be loaded */
  'timeline.error.load-document-changes-version-description':
    'Engedélyezze az események API-ját a Studio konfigurációban a dokumentumtörténet megtekintéséhez.',
  /** Title for error when the timeline for the given version document can't be loaded */
  'timeline.error.load-document-changes-version-title':
    'A verziódokumentumok története csak az Események API-ján keresztül érhető el.',
  /** Error description for when the document doesn't have history */
  'timeline.error.no-document-history-description':
    'A dokumentum tartalmának megváltoztatásakor a dokumentum verziói megjelennek ebben a menüben.',
  /** Error title for when the document doesn't have history */
  'timeline.error.no-document-history-title': 'Nincs dokumentum előzmény',
  /** Error prompt when revision cannot be loaded */
  'timeline.error.unable-to-load-revision': 'Nem lehet betölteni a revíziót',
  /** Label for when the timeline item is the latest in the history */
  'timeline.latest': 'Legújabb',
  /** Label for latest revision for timeline menu dropdown */
  'timeline.latest-revision': 'Legújabb verzió',
  /**
   * Label for latest revision for timeline menu dropdown
   * @deprecated as of `v3.47.0` `timeline.latest-revision` should be used instead. Note: _usage_ of this key is deprecated, but Studios on `< v3.47.0` still require this key to be _defined_
   * */
  'timeline.latest-version': 'Legújabb verzió',
  /** The aria-label for the list of revisions in the timeline */
  'timeline.list.aria-label': 'Dokumentum revíziók',
  /** Label for loading history */
  'timeline.loading-history': 'Előzmények betöltése…',
  'timeline.no-previous-events': 'Nincsenek korábbi események',
  /** Label shown in review changes timeline when a document has been created */
  'timeline.operation.created': 'Létrehozva',
  /** Label shown in review changes timeline when a document has been created, with a timestamp */
  'timeline.operation.created_timestamp': 'Létrehozva: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document was initially created */
  'timeline.operation.created-initial': 'Létrehozva',
  /** Label shown in review changes timeline when a document was initially created, with a timestamp */
  'timeline.operation.created-initial_timestamp': 'Létrehozva: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document has been deleted */
  'timeline.operation.deleted': 'Törölve',
  /** Label shown in review changes timeline when a document has been deleted, with a timestamp */
  'timeline.operation.deleted_timestamp': 'Törölve: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a draft document has been created*/
  'timeline.operation.draft-created': 'Vázlat létrehozva',
  /** Label shown in review changes timeline when a draft document has been created, with a timestamp */
  'timeline.operation.draft-created_timestamp': 'Vázlat létrehozva: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a draft has been discarded */
  'timeline.operation.draft-discarded': 'Piszkozat elvetve',
  /** Label shown in review changes timeline when a draft has been discarded, with a timestamp */
  'timeline.operation.draft-discarded_timestamp': 'Piszkozat elvetve: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a draft has been edited */
  'timeline.operation.edited-draft': 'Szerkesztve',
  /** Label shown in review changes timeline when a draft has been edited, with a timestamp */
  'timeline.operation.edited-draft_timestamp': 'Szerkesztve: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document has been edited live */
  'timeline.operation.edited-live': 'Élőben szerkesztve',
  /** Label shown in review changes timeline when a document has been edited live, with a timestamp */
  'timeline.operation.edited-live_timestamp': 'Élőben szerkesztve: {{timestamp, datetime}}',
  /** Label shown in review changes timeline event when transactions have been deleted by retention policy */
  'timeline.operation.history-cleared': 'Törölve a megőrzési szabályzat alapján',
  /** Label shown in review changes timeline when a document was published */
  'timeline.operation.published': 'Közzétéve',
  /** Label shown in review changes timeline when a document was published, with a timestamp */
  'timeline.operation.published_timestamp': 'Közzétéve: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document was unpublished */
  'timeline.operation.unpublished': 'Közzététel visszavonva',
  /** Label shown in review changes timeline when a document was unpublished, with a timestamp */
  'timeline.operation.unpublished_timestamp': 'Közzététel visszavonva: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document version has been created */
  'timeline.operation.version-created': 'Verzió létrehozva',
  /** Label shown in review changes timeline when a document version has been created, with a timestamp */
  'timeline.operation.version-created_timestamp': 'Verzió létrehozva: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document version has been discarded */
  'timeline.operation.version-discarded': 'Verzió elvetve',
  /** Label shown in review changes timeline when a document version has been discarded, with a timestamp */
  'timeline.operation.version-discarded_timestamp': 'Verzió elvetve: {{timestamp, datetime}}',
  /**
   * Label for determining since which version the changes for timeline menu dropdown are showing.
   * Receives the time label as a parameter (`timestamp`).
   */
  'timeline.since': 'Ettől: {{timestamp, datetime}}',
  /** Label for missing change version for timeline menu dropdown are showing */
  'timeline.since-version-missing': 'Ettől: ismeretlen verzió',

  /** Aria label for the action buttons in the PTE toolbar */
  'toolbar.portable-text.action-button-aria-label': '{{action}}',

  /** Accessibility label for the breadcrumb menu */
  'tree-editing-dialog.breadcrumbs.menu': 'Breadcrumb menü',
  /** Title placeholder for search input in array of objects */
  'tree-editing-dialog.search-placeholder': 'Keresés',
  /** Menu aria label for the search menu */
  'tree-editing-dialog.search.menu-label': 'Keresési menü',
  /** Title label for when no search results are found on the tree of objects */
  'tree-editing-dialog.search.no-results-title': 'Nincs találat',
  /** Label to close the sidebar */
  'tree-editing-dialog.sidebar.action.close': 'Oldalsáv bezárása',
  /** Collapse label the menu item in the sidebar  */
  'tree-editing-dialog.sidebar.action.collapse': 'Összecsukás',
  /** Label to close the dialog */
  'tree-editing-dialog.sidebar.action.done': 'Kész',
  /** Exapnd label the menu item in the sidebar  */
  'tree-editing-dialog.sidebar.action.expand': 'Kibontás',
  /** Label to open the sidebar */
  'tree-editing-dialog.sidebar.action.open': 'Oldalsáv megnyitása',

  /** Label for action to claim a project created through unauthenticated provisioning */
  'user-menu.action.claim-project': 'Projekt igénylése',
  /** Label for button showing the free trial days left */
  'user-menu.action.free-trial_one': '{{count}} nap van hátra a próbaidőből',
  'user-menu.action.free-trial_other': '{{count}} nap van hátra a próbaidőből',
  /** Label for the button showed after trial ended */
  'user-menu.action.free-trial-finished': 'Frissítés ingyenesről',
  /** Label for action to invite members to the current sanity project */
  'user-menu.action.invite-members': 'Tagok meghívása',
  /** Accessibility label for action to invite members to the current sanity project */
  'user-menu.action.invite-members-aria-label': 'Tagok meghívása',
  /** Label for action to manage the current sanity project */
  'user-menu.action.manage-project': 'Projekt kezelése',
  /** Accessibility label for the action to manage the current project */
  'user-menu.action.manage-project-aria-label': 'Projekt kezelése',
  /** Tooltip helper text when portable text annotation is disabled for empty block*/
  'user-menu.action.portable-text.annotation-disabled_empty-block':
    'Nem lehet {{name}} alkalmazni üres blokkra',
  /** Tooltip helper text when portable text annotation is disabled for multiple blocks */
  'user-menu.action.portable-text.annotation-disabled_multiple-blocks':
    'Nem lehet {{name}} alkalmazni több blokkra',
  /** Label for action to sign out of the current sanity project */
  'user-menu.action.sign-out': 'Kijelentkezés',
  /** Title for appearance section for the current studio (dark / light / system scheme) */
  'user-menu.appearance-title': 'Megjelenés',
  /** Label for close menu button for user menu */
  'user-menu.close-menu': 'Menü bezárása',
  /** Description for using the "dark theme" in the appearance user menu */
  'user-menu.color-scheme.dark-description': 'Sötét megjelenés használata',
  /** Title for using the "dark theme" in the appearance user menu */
  'user-menu.color-scheme.dark-title': 'Sötét',
  /** Description for using the "light theme" in the appearance user menu */
  'user-menu.color-scheme.light-description': 'Világos megjelenés használata',
  /** Title for using the "light theme" in the appearance user menu */
  'user-menu.color-scheme.light-title': 'Világos',
  /** Description for using "system apparence" in the appearance user menu */
  'user-menu.color-scheme.system-description': 'Rendszer megjelenés használata',
  /** Title for using system apparence in the appearance user menu */
  'user-menu.color-scheme.system-title': 'Rendszer',
  /** Title for locale section for the current studio */
  'user-menu.locale-title': 'Nyelv',
  /** Label for tooltip to show which provider the currently logged in user is using */
  'user-menu.login-provider': 'Bejelentkezve a következővel: {{providerTitle}}',
  /** Label for open menu button for user menu */
  'user-menu.open-menu': 'Menü megnyitása',

  /** Placeholder of every search field that filters variant definitions: the Variants overview and the variant creation form's picker */
  'variants.definitions.search.placeholder': 'Variánsdefiníciók keresése…',
  /** In a list of variant definitions, the heading above the ones the document has a version in, with how many */
  'variants.definitions.section.of-document': undefined, // 'Variants of this document ({{count}})'
  /** In a list of variant definitions, the heading above the ones the document has no version in yet */
  'variants.definitions.section.other': 'Egyéb variánsok',

  /** Label for other users' agent bundle versions */
  'version.agent-bundle.agent-changes': 'Agent módosítások',
  /** Label for the current user's agent bundle versions */
  'version.agent-bundle.proposed-changes': 'Javasolt módosítások',

  /**
   * Label for action to add a workspace (currently a developer-oriented action, as this will
   * lead to the documentation on workspace configuration)
   */
  'workspaces.action.add-workspace': 'Munkaterület hozzáadása',
  /**
   * Label for action to choose a different workspace, in the case where you are not logged in,
   * have selected a workspace, and are faced with the authentication options for the selected
   * workspace. In other words, label for the action shown when you have reconsidered which
   * workspace to authenticate in.
   */
  'workspaces.action.choose-another-workspace': 'Válassz másik munkaterületet',
  /** Label for title to switch workspace before workspaces are listed */
  'workspaces.action.switch-workspace': 'Munkaterület váltása',
  /** Label for heading that indicates that you can choose your workspace */
  'workspaces.choose-your-workspace-label': 'Válasszd ki a munkaterületet',
  /** Label for the workspace menu */
  'workspaces.select-workspace-aria-label': 'Munkaterület kiválasztása',
  /** Button label for opening the workspace switcher */
  'workspaces.select-workspace-label': 'Munkaterület kiválasztása',
  /** Tooltip for the workspace menu */
  'workspaces.select-workspace-tooltip': 'Munkaterület kiválasztása',
  /** Title for Workplaces dropdown menu */
  'workspaces.title': 'Munkaterületek',
})
