import {removeUndefinedLocaleResources} from 'sanity'

export default removeUndefinedLocaleResources({
  /** "Configuration issue" header */
  'about-dialog.configuration-issue.header': 'Konfigurationsproblem upptäckt',
  /** Message shown if sanity.cli.ts is missing deployment.appId */
  'about-dialog.configuration-issue.missing-appid':
    'Automatiska uppdateringar är aktiverade, men ingen <code>deployment.appId</code> konfigurerad i <code>sanity.cli.ts</code>. Denna Studio uppdateras mot <strong>senaste</strong>-kanalen.',
  /** "View documentation" link for auto-updating studios */
  'about-dialog.configuration-issue.missing-appid.view-documentation': 'Visa dokumentation',
  /** "Disabled" status for auto-updates in About-dialog */
  'about-dialog.version-info.auto-updates.disabled': 'Inaktiverad',
  /** "Enabled" status for auto-updates in About-dialog */
  'about-dialog.version-info.auto-updates.enabled': 'Aktiverad',
  /** @deprecated "Auto Updates" status header in About-dialog */
  'about-dialog.version-info.auto-updates.header': 'Automatiska uppdateringar',
  /** "How to enable" next to Disabled state for Auto updates in version info dialog */
  'about-dialog.version-info.auto-updates.how-to-enable': 'Aktivera',
  /** "Manage version" link text */
  'about-dialog.version-info.auto-updates.manage-version': 'Hantera version',
  /** Text displayed on the "Copy to clipboard"-button after clicked */
  'about-dialog.version-info.copy-to-clipboard-button.copied-text':
    'Kopierat till Urklipp. Glad att klistra in!',
  /** "Copy to Clipboard" button text for copying version details from About-dialog */
  'about-dialog.version-info.copy-to-clipboard-button.text': 'Kopiera till Urklipp',
  /** "Current version" header in version info dialog  */
  'about-dialog.version-info.current-version.header': 'Nuvarande version',
  /** Deprecation warning in About-dialog: the running (or pinned) version is deprecated */
  'about-dialog.version-info.deprecated.current':
    'v{{version}} har fasats ut och bör inte längre användas.',
  /** Deprecation warning in About-dialog: header */
  'about-dialog.version-info.deprecated.header': 'Utfasad version',
  /** Deprecation warning in About-dialog: what to do when the studio is auto-updating but pinned to the deprecated version */
  'about-dialog.version-info.deprecated.next-step.pinned':
    'Den här Studion är låst till en utfasad version. Välj en annan version i Manage.',
  /** Deprecation warning in About-dialog: what to do when the studio is not auto-updating */
  'about-dialog.version-info.deprecated.next-step.upgrade':
    'Uppdatera sanity-paketet till en nyare version och distribuera Studion igen.',
  /** Deprecation warning in About-dialog: link to the upgrade guide for studios that are not auto-updating */
  'about-dialog.version-info.deprecated.next-step.upgrade.learn-how': 'Läs hur du uppdaterar',
  /** Deprecation warning in About-dialog: the reason given when the version was deprecated */
  'about-dialog.version-info.deprecated.reason': 'Orsak: {{reason}}',
  /** @deprecated "How to upgrade" link text */
  'about-dialog.version-info.how-to-upgrade': 'Uppdatera nu',
  /** "Latest version" header in version info dialog */
  'about-dialog.version-info.latest-version.header': 'Senaste versionen',
  /** Info text when auto updates is enabled and a new version is available */
  'about-dialog.version-info.new-auto-update-version-available': 'Ny version tillgänglig',
  /** "New version" header in version info dialog - Note that this is not necessary a *higher* version compared to current:
   *  It's a new version configured for auto updates which in some cases could even be a version below current  */
  'about-dialog.version-info.new-version.text': 'Ny version',
  /** "Reload"-button when auto updates is enabled and a new version is available */
  'about-dialog.version-info.reload': 'Ladda om',
  /** "Reload to update"-tooltip when auto updates is enabled and a new version is available */
  'about-dialog.version-info.reload-to-update': 'Ladda om Studio för att uppdatera',
  /** "Deprecated" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.deprecated': 'Utfasad',
  /** "Development" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.development': 'Utveckling',
  /** "New version available" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.new-version-available': 'Ny version tillgänglig',
  /** "Prerelease" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.prerelease': 'Förhandsversion',
  /** "Up to date" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.up-to-date': 'Uppdaterad',
  /** @deprecated "Up to date" status in About-dialog */
  'about-dialog.version-info.up-to-date': 'Uppdaterad',
  /** "Upgrade"-button text */
  'about-dialog.version-info.update-button.text': 'Uppdatera',
  /** "Upgrade"-button tooltip text */
  'about-dialog.version-info.update-button.tooltip': 'Lär dig hur du uppdaterar Sanity Studio',
  /** "User agent" header in About-dialog */
  'about-dialog.version-info.user-agent.header': 'Användaragent',
  /** "View on GitHub" link from version info dialog */
  'about-dialog.version-info.view-on-github': 'Visa på GitHub',

  /** The text used in the tooltip shown in the dialog close button */
  'announcement.dialog.close': 'Stäng',
  /** Aria label to be used in the dialog close button */
  'announcement.dialog.close-label': 'Stäng dialog',
  /**Text to be used in the tooltip in the button in the studio announcement card */
  'announcement.floating-button.dismiss': 'Stäng',
  /**Aria label to be used in the floating button in the studio announcement card, to dismiss the card */
  'announcement.floating-button.dismiss-label': 'Avfärda meddelanden',
  /**Aria label to be used in the floating button in the studio announcement card */
  'announcement.floating-button.open-label': 'Öppna meddelanden',

  /** Menu item for deleting the asset */
  'asset-source.asset-list.menu.delete': 'Radera',
  /** Menu item for showing where a particular asset is used */
  'asset-source.asset-list.menu.show-usage': 'Visa användning',
  /** Header in usage dialog for file assets */
  'asset-source.asset-usage-dialog.header_file': 'Dokument som använder fil',
  /** Header in usage dialog for image assets */
  'asset-source.asset-usage-dialog.header_image': 'Dokument som använder bild',
  /** Text shown in usage dialog when loading documents using the selected asset */
  'asset-source.asset-usage-dialog.loading': 'Laddar…',
  /** Browse button text */
  'asset-source.browse-button.text': 'Välj',
  /** Text for cancel action in delete-asset dialog */
  'asset-source.delete-dialog.action.cancel': 'Avbryt',
  /** Text for "confirm delete" action in delete-asset dialog */
  'asset-source.delete-dialog.action.delete': 'Radera',
  /** Dialog header for delete-asset dialog when deleting a file */
  'asset-source.delete-dialog.header_file': 'Radera fil',
  /** Dialog header for delete-asset dialog when deleting an image */
  'asset-source.delete-dialog.header_image': 'Radera bild',
  /** Text shown in delete dialog when loading documents using the selected asset */
  'asset-source.delete-dialog.loading': 'Laddar…',
  /** Message confirming to delete *named* file */
  'asset-source.delete-dialog.usage-list.confirm-delete-file_named':
    'Du håller på att radera filen <strong>{{filename}}}</strong> och dess metadata. Är du säker?',
  /** Message confirming to delete *unnamed* file */
  'asset-source.delete-dialog.usage-list.confirm-delete-file_unnamed':
    'Du håller på att radera filen och dess metadata. Är du säker?',
  /** Message confirming to delete *named* image */
  'asset-source.delete-dialog.usage-list.confirm-delete-image_named':
    'Du håller på att radera bilden <strong>{{filename}}</strong> och dess metadata. Är du säker?',
  /** Message confirming to delete *unnamed* image */
  'asset-source.delete-dialog.usage-list.confirm-delete-image_unnamed':
    'Du håller på att radera bilden och dess metadata. Är du säker?',
  /** Alt text showing on image preview in delete asset dialog  */
  'asset-source.delete-dialog.usage-list.image-preview-alt': 'Förhandsgranskning av bild',
  /** Warning message showing when *named* file can't be deleted because it is in use */
  'asset-source.delete-dialog.usage-list.warning-file-is-in-use_named':
    '{{filename}} kan inte raderas eftersom den används. För att kunna radera denna fil måste du först ta bort alla användningar av den.',
  /** Warning message showing when *unnamed* file can't be deleted because it is in use */
  'asset-source.delete-dialog.usage-list.warning-file-is-in-use_unnamed':
    'Denna fil kan inte raderas eftersom den används. För att kunna radera den måste du först ta bort alla användningar av den.',
  /** Warning message showing when *named* image can't be deleted because it is in use */
  'asset-source.delete-dialog.usage-list.warning-image-is-in-use_named':
    '{{filename}} kan inte raderas eftersom den används. För att kunna radera denna bild måste du först ta bort alla användningar av den.',
  /** Warning message showing when *unnamed* image can't be deleted because it is in use */
  'asset-source.delete-dialog.usage-list.warning-image-is-in-use_unnamed':
    'Denna bild kan inte raderas eftersom den används. För att kunna radera den måste du först ta bort alla användningar av den.',
  /** Text shown when the list of assets only include a specific set of types */
  'asset-source.dialog.accept-message':
    'Visar endast tillgångar av accepterade typer: <strong>{{acceptTypes}}</strong>',
  /** Select asset dialog cancel-button */
  'asset-source.dialog.button.cancel': 'Avbryt',
  /** Select asset dialog select-button */
  'asset-source.dialog.button.select': 'Välj',
  /** Fallback title of the select asset dialog for files, when the input provides none */
  'asset-source.dialog.default-title_file': 'Välj fil',
  /** Fallback title of the select asset dialog for images, when the input provides none */
  'asset-source.dialog.default-title_image': 'Välj bild',
  /** Fallback title of the select asset dialog for videos, when the input provides none */
  'asset-source.dialog.default-title_video': 'Välj video',
  /** Keys shared between both image asset source and file asset source */
  /** Insert asset error */
  'asset-source.dialog.insert-asset-error':
    'Fel vid infogning av tillgång. Se konsolen för mer information.',
  /** Toast title shown when the list of assets failed to load */
  'asset-source.dialog.load-error': 'Det gick inte att läsa in resurser',
  /** Select asset dialog load more items */
  'asset-source.dialog.load-more': 'Ladda fler',
  /** Text shown when selecting a file but there's no files to select from
   * @deprecated no longer in use
   */
  'asset-source.dialog.no-assets_file': 'Inga filer',
  /** Text shown when selecting an image but there's no images to select from
   * @deprecated no longer in use
   */
  'asset-source.dialog.no-assets_image': 'Inga bilder',
  'asset-source.file.asset-list.action.delete.disabled-cannot-delete-current-file':
    'Kan inte radera vald fil just nu',
  'asset-source.file.asset-list.action.delete.text': 'Radera',
  'asset-source.file.asset-list.action.delete.title': 'Radera fil',
  'asset-source.file.asset-list.action.select-file.title': 'Välj filen {{filename}}',
  'asset-source.file.asset-list.action.show-usage.title': 'Visa användning',
  'asset-source.file.asset-list.delete-failed': 'Filen kunde inte raderas',
  'asset-source.file.asset-list.delete-successful': 'Filen har raderats',
  'asset-source.file.asset-list.header.date-added': 'Tillagd datum',
  /** File asset source */
  'asset-source.file.asset-list.header.filename': 'Filnamn',
  'asset-source.file.asset-list.header.size': 'Storlek',
  'asset-source.file.asset-list.header.type': 'Typ',
  /** Text displayed on button or menu invoking the file asset source */
  'asset-source.file.title': 'Uppladdade filer',
  'asset-source.image.asset-list.delete-failed': 'Bilden kunde inte raderas',
  /** Image asset source */
  'asset-source.image.asset-list.delete-successful': 'Bilden har raderats',
  /** Text displayed on button or menu invoking the image asset source */
  'asset-source.image.title': 'Uppladdade bilder',
  /** Built in asset source usage texts */
  'asset-source.usage-list.documents-using-file_named_one':
    'Ett dokument använder filen <code>{{filename}}</code>',
  'asset-source.usage-list.documents-using-file_named_other':
    '{{count}} dokument använder filen <code>{{filename}}</code>',
  /** Text shown in usage dialog for a file asset when there are zero, one or more documents using the *named* file **/
  'asset-source.usage-list.documents-using-file_named_zero':
    'Inga dokument använder filen <code>{{filename}}</code>',
  'asset-source.usage-list.documents-using-file_unnamed_one': 'Ett dokument använder denna fil',
  'asset-source.usage-list.documents-using-file_unnamed_other':
    '{{count}} dokument använder denna fil',
  /** Text shown in usage dialog for a file asset when there are zero, one or more documents using the *unnamed* file **/
  'asset-source.usage-list.documents-using-file_unnamed_zero': 'Inga dokument använder denna fil',
  'asset-source.usage-list.documents-using-image_named_one':
    'Ett dokument använder bilden <code>{{filename}}</code>',
  'asset-source.usage-list.documents-using-image_named_other':
    '{{count}} dokument använder bilden <code>{{filename}}</code>',
  /** Text shown in usage dialog for an image asset when there are zero, one or more documents using the *named* image **/
  'asset-source.usage-list.documents-using-image_named_zero':
    'Inga dokument använder bilden <code>{{filename}}</code>',
  'asset-source.usage-list.documents-using-image_unnamed_one': 'Ett dokument använder denna bild',
  'asset-source.usage-list.documents-using-image_unnamed_other':
    '{{count}} dokument använder den här bilden',
  /** Text shown in usage dialog for an image asset when there are zero, one or more documents using the *unnamed* image **/
  'asset-source.usage-list.documents-using-image_unnamed_zero':
    'Inga dokument använder den här bilden',

  /** Common (all) Asset Source texts. Note that all translation keys starting with 'asset-source.' is for the built in asset source. */
  'asset-sources.common.uploader.upload-failed.description': 'Se konsolen för mer information.',
  'asset-sources.common.uploader.upload-failed.title': 'Uppladdning misslyckades',
  /** Warning shown when an uploaded file already exists in the selected asset source */
  'asset-sources.common.warning.file-already-exist.description':
    'Använder den befintliga filen som finns i den här källan.',
  'asset-sources.common.warning.file-already-exist.title': "Filen '{{filename}}' finns redan",
  /** Menu Items for Dataset Asset Source (will be replaced with workspace name by default) */
  'asset-sources.dataset.file.title': 'Arbetsytefiler',
  'asset-sources.dataset.image.title': 'Arbetsytebilder',
  /** Accessible label for the button that closes a federated (workbench-brokered) asset source dialog */
  'asset-sources.federated.dialog.close-label': 'Stäng dialogrutan',
  /** Error message shown when a federated (workbench-brokered) asset source view fails to load */
  'asset-sources.federated.error.unavailable':
    'Det gick inte att läsa in den här resurskällan. Stäng dialogrutan och försök igen.',
  /** Error messages for the Media Library Asset Source  */
  'asset-sources.media-library.error.library-could-not-be-resolved':
    'Något gick fel när Media Library för det här projektet skulle hittas.',
  /** Error message shown when no media library has been provisioned for the current organization */
  'asset-sources.media-library.error.no-media-library-provisioned':
    'Inget mediebibliotek har tillhandahållits för denna organisation.',
  /** Menu Items for Media Library Asset Source */
  'asset-sources.media-library.file.title': 'Media Library',
  'asset-sources.media-library.image.title': 'Media Library',
  /** Done button text */
  'asset-sources.media-library.open-in-source-dialog.button.done': 'Klar',
  /** Select new asset button text with target title */
  'asset-sources.media-library.open-in-source-dialog.button.select-new-asset':
    'Välj ny tillgång för “{{targetTitle}}”',
  'asset-sources.media-library.open-in-source-dialog.button.select-new-asset-fallback':
    'Välj ny tillgång',
  /** Title for the open in source dialog */
  'asset-sources.media-library.open-in-source-dialog.title': 'Redigera tillgång',
  /** Fallback title of the Media Library select dialog for files, when the input provides none */
  'asset-sources.media-library.select-dialog.title_file': 'Väljer fil för {{targetTitle}}',
  /** Fallback title of the Media Library select dialog for images, when the input provides none */
  'asset-sources.media-library.select-dialog.title_image': 'Väljer bild för {{targetTitle}}',
  /** Fallback title of the Media Library select dialog for videos, when the input provides none */
  'asset-sources.media-library.select-dialog.title_video': 'Väljer video för {{targetTitle}}',
  /** Title for the upload dialog (component mode) */
  'asset-sources.media-library.upload-dialog.title': 'Ladda upp till Media Library',

  /** Banner shown on a document when the selected release has been archived */
  'banners.archived-release-banner.text': "Releasen '<strong>{{title}}</strong>' har arkiverats.",
  /** Label when a release has been deleted by a different user */
  'banners.deleted-bundle-banner.text': "Releasen '<strong>{{title}}</strong>' har raderats.",

  /** Action message for navigating to next month */
  'calendar.action.go-to-next-month': 'Gå till nästa månad',
  /** Action message for navigating to next year */
  'calendar.action.go-to-next-year': 'Gå till nästa år',
  /** Action message for navigating to previous month */
  'calendar.action.go-to-previous-month': 'Gå till föregående månad',
  /** Action message for navigating to previous year */
  'calendar.action.go-to-previous-year': 'Gå till föregående år',
  'calendar.action.go-to-today': 'Idag',
  'calendar.action.go-to-today-aria-label': 'Gå till idag',
  'calendar.action.go-to-tomorrow': 'Imorgon',
  'calendar.action.go-to-yesterday': 'Igår',
  /** Label for switch that controls whether or not to include time in given timestamp */
  'calendar.action.include-time-label': 'Inkludera tid',
  /** Action message for selecting the time */
  'calendar.action.select-time': 'Välj tid',
  /** Action message for setting to the current time */
  'calendar.action.set-to-current-time': 'Ställ in på aktuell tid',
  /** Label for selecting an hour preset. Receives a `time` param as a string on hh:mm format and a `date` param as a Date instance denoting the preset date */
  'calendar.action.set-to-time-preset': '{{time}} den {{date, datetime}}',
  /** Aria label for button to open date picker */
  'calendar.button.aria-label': 'Öppna kalender',
  /** Tooltip content for button to open datetime input */
  'calendar.button.tooltip-text': 'Välj datum',
  /** Error message displayed in calendar when entered date is not the correct format */
  'calendar.error.must-be-in-format': 'Måste vara i formatet <Emphasis>{{exampleDate}}</Emphasis>',
  /** Month name for April */
  'calendar.month-names.april': 'April',
  /** Month name for August */
  'calendar.month-names.august': 'Augusti',
  /** Month name for December */
  'calendar.month-names.december': 'December',
  /** Month name for February */
  'calendar.month-names.february': 'Februari',
  /** Month name for January */
  'calendar.month-names.january': 'Januari',
  /** Month name for July */
  'calendar.month-names.july': 'Juli',
  /** Month name for June */
  'calendar.month-names.june': 'Juni',
  /** Month name for March */
  'calendar.month-names.march': 'Mars',
  /** Month name for May */
  'calendar.month-names.may': 'Maj',
  /** Month name for November */
  'calendar.month-names.november': 'November',
  /** Month name for October */
  'calendar.month-names.october': 'Oktober',
  /** Month name for September */
  'calendar.month-names.september': 'September',
  /** Short weekday name for Friday */
  'calendar.weekday-names.short.friday': 'Fre',
  /** Short weekday name for Monday */
  'calendar.weekday-names.short.monday': 'Mån',
  /** Short weekday name for Saturdayday */
  'calendar.weekday-names.short.saturday': 'Lör',
  /** Short weekday name for Sunday */
  'calendar.weekday-names.short.sunday': 'Sön',
  /** Short weekday name for Thursday */
  'calendar.weekday-names.short.thursday': 'Tor',
  /** Short weekday name for Tuesday */
  'calendar.weekday-names.short.tuesday': 'Tis',
  /** Short weekday name for Wednesday */
  'calendar.weekday-names.short.wednesday': 'Ons',

  /** Label for the close button label in Review Changes pane */
  'changes.action.close-label': 'Stäng granska ändringar',
  /** Cancel label for revert button prompt action */
  'changes.action.revert-all-cancel': 'Avbryt',
  /** Revert all confirm label for revert button action - used on prompt button + review changes pane */
  'changes.action.revert-all-confirm': 'Återställ alla',
  /** Prompt for reverting all changes in document in Review Changes pane. Includes a count of changes. */
  'changes.action.revert-all-description': undefined, // 'Are you sure you want to revert all {{count}} changes?'
  /** Prompt for confirming revert change (singular) label for field change action */
  'changes.action.revert-changes-confirm-change_one': 'Återställ ändring',
  /** Revert for confirming revert (plural) label for field change action */
  'changes.action.revert-changes-confirm-change_other': 'Återställ ändringar',
  /** Prompt for reverting changes for a field change */
  'changes.action.revert-changes-description': 'Är du säker på att du vill återställa ändringarna?',
  /** Prompt for reverting changes for a group change, eg multiple changes */
  'changes.action.revert-changes-description_one':
    'Är du säker på att du vill återställa ändringen?',
  /** Label for when the action of the change was to set something that was previously empty, eg a field was given a value, an array item was added, an asset was selected or similar */
  'changes.added-label': 'Tillagd',
  /** Array diff: An item was added in a given position (`{{position}}`) */
  'changes.array.item-added-in-position': 'Tillagd på position {{position}}',
  'changes.array.item-moved_down_one': 'Flyttad {{count}} position ner',
  'changes.array.item-moved_down_other': 'Flyttad {{count}} positioner ner',
  /**
   * Array diff: An item was moved within the array.
   * Receives `{{count}}` representing number of positions it moved.
   * Context is the direction of the move, either `up` or `down`.
   */
  'changes.array.item-moved_up_one': 'Flyttad {{count}} position upp',
  'changes.array.item-moved_up_other': 'Flyttad {{count}} positioner upp',
  /** Array diff: An item was removed from a given position (`{{position}}`) */
  'changes.array.item-removed-from-position': 'Borttagen från position {{position}}',
  /** Accessibility label for the "change bar" shown when there are edits on a field-level */
  'changes.change-bar.aria-label': 'Granska ändringar',
  /** Label for when the action of the change was _not_ an add/remove, eg a text field changed value, an image was changed from one asset to another or similar */
  'changes.changed-label': 'Ändrad',
  /** Label and text for tooltip that indicates the authors of the changes */
  'changes.changes-by-author': 'Ändringar av',
  /** Additional text shown in development mode when a diff component crashes during rendering */
  'changes.error-boundary.developer-info': 'Kontrollera utvecklarkonsolen för mer information',
  /** Text shown when a diff component crashes during rendering, triggering the error boundary */
  'changes.error-boundary.title': 'Att rendera ändringarna för detta fält orsakade ett fel',
  'changes.error-description': 'Vi kan inte ladda ändringarna för detta dokument.',
  /** Error title when changes could not be loaded */
  'changes.error-title': 'Något gick fel',
  /** Error message shown when the value of a field is not the expected one */
  'changes.error.incorrect-type-message':
    'Värdefel: Värdet är av typen "<code>{{actualType}}</code>", förväntad "<code>{{expectedType}}</code>"',
  /** File diff: Fallback title for the meta info section when there is no original filename to use  */
  'changes.file.meta-info-fallback-title': 'Namnlös',
  /** The base-variant mark's tooltip, before the chips naming the base variant and the compared version: "Differs from [Default] [Draft]" */
  'changes.from-base-variant.differs-from': 'Skiljer sig från',
  /** The label displayed to indicate a document's value is different to its base variant. */
  'changes.from-base-variant.label': 'Ändrad från basvariant',
  /** In the comparison view, the field mark's tooltip chip naming the version the field is compared with: "Differs from [Reference]" */
  'changes.from-reference.reference': 'Referens',
  /** Image diff: Text shown in tooltip when hovering hotspot that has changed in diff view */
  'changes.image.crop-changed': 'Beskärning ändrad',
  /** Image diff: Text shown if the previous image asset was deleted (shouldn't theoretically happen) */
  'changes.image.deleted': 'Bild raderad',
  /** Image diff: Text shown if the image failed to be loaded when previewing it */
  'changes.image.error-loading-image': 'Fel vid laddning av bild',
  /** Image diff: Text shown in tooltip when hovering hotspot that has changed in diff view */
  'changes.image.hotspot-changed': 'Fokuspunkt ändrad',
  /** Image diff: Fallback title for the meta info section when there is no original filename to use  */
  'changes.image.meta-info-fallback-title': 'Namnlös',
  /** Image diff: Text shown if no asset has been set for the field (but has metadata changes) */
  'changes.image.no-asset-set': 'Bild inte inställd',
  /** Image diff: Text shown when the from/to state has/had no image */
  'changes.image.no-image-placeholder': '(ingen bild)',
  /** Label for the "from" value in the change inspector */
  'changes.inspector.from-label': 'Från',
  /** Label for the "meta" (field path, action etc) information in the change inspector */
  'changes.inspector.meta-label': 'Meta',
  /** Label for the "to" value in the change inspector */
  'changes.inspector.to-label': 'Till',
  /** Loading author of change in the differences tooltip in the review changes pane */
  'changes.loading-author': 'Laddar…',
  /** Loading changes in Review Changes Pane */
  'changes.loading-changes': 'Laddar ändringar…',
  /** Error message shown when the document revision could not be found */
  'changes.missing-since-document-error':
    'Vi kunde inte hitta dokumentrevisionen med id: <code>{{revisionId}}</code> som du försöker jämföra. <Break/> Detta beror troligen på din plans historikbevarandepolicy. <Break/> Vänligen välj en annan <strong>Från</strong> post.',
  /** No Changes description in the Review Changes pane */
  'changes.no-changes-description':
    'Redigera dokumentet eller välj en äldre version i tidslinjen för att se en lista över ändringar som visas i det här fönstret.',
  /** No Changes title in the Review Changes pane */
  'changes.no-changes-title': 'Det finns inga ändringar',
  'changes.not-selectable': 'Det är inte möjligt att välja denna händelse',
  /** Portable Text diff: An annotation was added */
  'changes.portable-text.annotation_added': 'Tillagd anmärkning',
  /** Portable Text diff: An annotation was changed */
  'changes.portable-text.annotation_changed': 'Ändrad anmärkning',
  /** Portable Text diff: An annotation was removed */
  'changes.portable-text.annotation_removed': 'Borttagen anmärkning',
  /** Portable Text diff: An annotation was left unchanged */
  'changes.portable-text.annotation_unchanged': 'Oförändrad anmärkning',
  /** Portable Text diff: A block changed from one style to another (eg `normal` to `h1` or similar) */
  'changes.portable-text.block-style-changed':
    'Ändrad blockstil från "{{fromStyle}}" till "{{toStyle}}"',
  /** Portable Text diff: Change formatting of text (setting/unsetting marks, eg bold/italic etc) */
  'changes.portable-text.changed-formatting': 'Ändrad formatering',
  /** Portable Text diff: An empty inline object is part of a change */
  'changes.portable-text.empty-inline-object': 'Tom {{inlineObjectType}}',
  /** Portable Text diff: An empty object is the result of adding/removing an annotation */
  'changes.portable-text.empty-object-annotation': 'Tom {{annotationType}}',
  /** Portable Text diff: Added a block containing no text (eg empty block) */
  'changes.portable-text.empty-text_added': 'Lade till tom text',
  /** Portable Text diff: Changed a block that contained no text (eg empty block) */
  'changes.portable-text.empty-text_changed': 'Ändrad tom text',
  /** Portable Text diff: Removed a block containing no text (eg empty block) */
  'changes.portable-text.empty-text_removed': 'Borttagen tom text',
  /** Portable Text diff: An inline object was added */
  'changes.portable-text.inline-object_added': 'Lade till inline-objekt',
  /** Portable Text diff: An inline object was changed */
  'changes.portable-text.inline-object_changed': 'Ändrat inline-objekt',
  /** Portable Text diff: An inline object was removed */
  'changes.portable-text.inline-object_removed': 'Borttaget inline-objekt',
  /** Portable Text diff: An inline object was left unchanged */
  'changes.portable-text.inline-object_unchanged': 'Oförändrat inline-objekt',
  /** Portable Text diff: Added a chunk of text */
  'changes.portable-text.text_added': 'Lade till text',
  /** Portable Text diff: Removed a chunk of text */
  'changes.portable-text.text_removed': 'Borttagen text',
  /** Portable Text diff: Annotation has an unknown schema type */
  'changes.portable-text.unknown-annotation-schema-type': 'Okänd schematyp',
  /** Portable Text diff: Inline object has an unknown schema type */
  'changes.portable-text.unknown-inline-object-schema-type': 'Okänd schematyp',
  /** Label for when the action of the change was a removal, eg a field was cleared, an array item was removed, an asset was deselected or similar */
  'changes.removed-label': 'Borttaget',
  /** Same Revision Selected description in the Review Changes pane */
  'changes.same-revision-selected-description':
    'Du har valt samma <strong>från</strong> och <strong>till</strong> revision, vänligen välj olika revisioner för att jämföra ändringarna mellan dem.',
  /** Same Revision Selected title in the Review Changes pane */
  'changes.same-revision-selected-title': 'Samma revision vald',
  /** Title for the Review Changes pane */
  'changes.title': 'Granska ändringar',
  /** Shown above raw JSON diff for document fields that are not defined in the schema */
  'changes.unknown-schema-field.description':
    'Det här fältet är inte definierat i schemat. Värden visas som JSON.',
  /**The title that will be shown in the badge inside the events when the item is a draft */
  'changes.versions.draft': 'Utkast',

  /** --- Common components --- */
  /** Tooltip text for context menu buttons */
  'common.context-menu-button.tooltip': 'Visa mer',
  /** Default text for dialog cancel button */
  'common.dialog.cancel-button.text': 'Avbryt',
  /** Default text for dialog confirm button */
  'common.dialog.confirm-button.text': 'Bekräfta',
  /** Default text in shared error text */
  'common.error': 'Fel',
  /** Default text in shared loader text / spinner lockup */
  'common.loading': 'Laddar',
  /** The description of the reconnecting toast, explaining why documents can't be edited */
  'common.reconnecting.toast.description':
    'Dokument är skrivskyddade tills anslutningen har återställts.',
  /** The title of the reconnecting toast */
  'common.reconnecting.toast.title': 'Försöker ansluta…',

  /** Tooltip when a variant has more than one condition that is not in the configured list. */
  'conditions.mismatch.multiple':
    'Den här varianten använder villkor som inte längre är konfigurerade. Redigera varianten för att åtgärda det.',
  /** Tooltip when a stored condition key is not in the configured list. */
  'conditions.mismatch.unknown-key':
    'Villkoret "{{key}}" finns inte i den konfigurerade listan. Redigera varianten för att åtgärda det.',
  /** Tooltip when a stored condition value is not in the configured list for that key. */
  'conditions.mismatch.unknown-value':
    'Värdet "{{value}}" är inte giltigt för "{{key}}". Redigera varianten för att åtgärda det.',

  /** --- Configuration issues --- */
  /** Default label text on configuration issues button */
  'configuration-issues.button.label': 'Konfigurationsproblem',
  /** Tooltip displayed on configuration issues button */
  'configuration-issues.button.tooltip': 'Hittade konfigurationsproblem',

  /** The name of Content Agent, the product. */
  'content-agent': 'Content Agent',

  /** --- Content Variants open beta feedback --- */
  /** The label and tooltip for the icons that open the Content Variants feedback dialog */
  'content-variants.feedback.action': 'Skicka feedback till Sanity',
  /** The question in the Content Variants feedback dialog that asks how easy the feature is to use */
  'content-variants.feedback.sentiment-label':
    'Hur enkelt eller svårt är det att skapa och hantera dokumentversioner och varianter?',
  /** The title of the Content Variants feedback dialog */
  'content-variants.feedback.title': 'Dela feedback med Sanity om versioner och varianter',

  /** The fallback title for an ordering menu item if no localized titles are provided. */
  'default-menu-item.fallback-title': 'Sortera efter {{title}}',

  /** Title for the default ordering/SortOrder if no orderings are provided and the caption field is found */
  'default-orderings.caption': 'Sortera efter bildtext',
  /** Title for the default ordering/SortOrder if no orderings are provided and the description field is found */
  'default-orderings.description': 'Sortera efter beskrivning',
  /** Title for the default ordering/SortOrder if no orderings are provided and the header field is found */
  'default-orderings.header': 'Sortera efter rubrik',
  /** Title for the default ordering/SortOrder if no orderings are provided and the heading field is found */
  'default-orderings.heading': 'Sortera efter rubrik',
  /** Title for the default ordering/SortOrder if no orderings are provided and the label field is found */
  'default-orderings.label': 'Sortera efter etikett',
  /** Title for the default ordering/SortOrder if no orderings are provided and the name field is found */
  'default-orderings.name': 'Sortera efter namn',
  /** Title for the default ordering/SortOrder if no orderings are provided and the title field is found */
  'default-orderings.title': 'Sortera efter titel',

  /** Toast shown when the command that registers a self-hosted studio is copied */
  'deploy-studio-command.copied': 'Kommandot kopierades',
  /** Button that copies the command that registers a self-hosted studio */
  'deploy-studio-command.copy': 'Kopiera kommando',
  /** Toast shown when the command that registers a self-hosted studio fails to copy */
  'deploy-studio-command.copy-failed': 'Kommandot kunde inte kopieras',
  /** Description of the toast shown when the command that registers a self-hosted studio fails to copy */
  'deploy-studio-command.copy-failed.description': 'Markera kommandot och kopiera det själv.',

  /** Menu item that opens Studio diagnostics */
  'diagnostics.menu-item': 'Diagnostik',

  /** Label for action that closes divergence inspector */
  'divergence.action.close.label': 'Stäng',
  /** Label for action that marks divergence as resolved */
  'divergence.action.markResolved.label': 'Ignorera',
  /** Label for action that moves inspector to the next divergence in the document */
  'divergence.action.next.label': 'Nästa',
  /** Label for action that moves inspector to the previous divergence in the document */
  'divergence.action.previous.label': 'Föregående',
  /** Label for action that replaces the node's value in the current version with its latest value in the upstream version */
  'divergence.action.takeFromUpstream.label': 'Kopiera från bas',
  /** Verb to describe the node's value changed */
  'divergence.effect.changed': 'ändrades',
  /** Summary of the change that occurred */
  'divergence.effect.summary': '{{title}} {{effect}} i {{versionName}}-versionen',
  /** Description of the position of the current divergence being inspected, compared to the total count of divergences */
  'divergence.pagination': undefined, // '{{position}} of {{count}}'
  /** Label for divergence in a single node */
  'divergence.unresolved-divergence_one': 'Olöst ändring i {{versionName}}-versionen',
  /** Label for divergences in multiple nodes */
  'divergence.unresolved-divergence_other':
    '{{count}} olösta ändringar i {{versionName}}-versionen',

  /** --- Document inventory --- */
  /** The label for the button that opens the document group inventory */
  'document-group-inventory.action.manage-versions': 'Hantera versioner',
  /**
   * The label used in the feedback dialog asking how easy the document group inventory is to use
   * @deprecated no longer in use
   */
  'document-group-inventory.feedback.sentiment-label':
    'Hur lätt eller svårt är den nya versionsförteckningen att använda?',
  /** The question in the version inventory's feedback dialog in a studio without Content Variants */
  'document-group-inventory.feedback.versions-sentiment-label':
    'Hur enkelt eller svårt är det att skapa och hantera dokumentversioner?',
  /** The title of the version inventory's feedback dialog in a studio without Content Variants */
  'document-group-inventory.feedback.versions-title': 'Dela feedback med Sanity om versioner',
  /** The label for the input that filters the variants in the document group inventory */
  'document-group-inventory.filter-string.label': 'Filtrera {{subject}}',
  /** The title of the document group inventory panel, in its header */
  'document-group-inventory.panel-title': 'Dokumentinventering',
  /** The document inventory title (singular) */
  'document-group-inventory.title': undefined, // '{{count}} {{subject}}'
  /** The document inventory title (plural) */
  'document-group-inventory.title_one': '{{count}} {{subject}}',
  /** The document inventory title (plural) */
  'document-group-inventory.title_other': '{{count}} {{subject}}',
  /** The label text that indicates an item in the document group inventory is currently being viewed */
  'document-group-inventory.viewing-item-label': 'visas',

  /** --- Document group --- */
  /** The label given to a document group's base variant */
  'document-group.base-variant': 'Alla användare (Standard)',
  /** The button in the inventory's action bar that clears the selection */
  'document-group.clear-selection': 'Rensa',
  /** The text of the actions that open the variant creation form and confirm the creation */
  'document-group.create-variant': 'Skapa variant',
  /**
   * Describes the variant creation form's picker for the version the new variant starts from
   * @deprecated no longer in use
   */
  'document-group.create-variant.base-description': 'Vad den utgår från',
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
  'document-group.create-variant.base-option-nearest': 'Närmaste version',
  /** The text of the button that closes the variant creation form without creating anything */
  'document-group.create-variant.cancel-button.text': 'Avbryt',
  /**
   * The text of the button that creates the variant picked in the variant creation form
   * @deprecated no longer in use: the form's confirm button reads `document-group.create-variant`
   */
  'document-group.create-variant.confirm': 'Skapa variant',
  /** The header of the variant creation form. `<DocumentTitle/>` is the title of the document the variant is created for */
  'document-group.create-variant.description': 'Ny variant av <DocumentTitle/>',
  /** Placeholder of the filter input in the variant creation form's pickers */
  'document-group.create-variant.filter-placeholder': 'Sök…',
  /** The tooltip of the info button after the "Start from" title in the variant creation form: what the new version copies */
  'document-group.create-variant.form.base-info':
    'Välj en version att kopiera och ändra sedan bara det som ska skilja sig',
  /** The accessible name of the info button after the "Start from" title in the variant creation form */
  'document-group.create-variant.form.base-info-label': 'Om Utgå från',
  /** The title of the variant creation form's picker for the version the new variant starts from */
  'document-group.create-variant.form.base-label': 'Utgå från',
  /** The second line of the Drafts row in the variant creation form's "Add to" picker when the picked variant already has a draft, so Drafts cannot be picked */
  'document-group.create-variant.form.drafts-taken': 'Har redan ett utkast',
  /** The second line of the Published row in the variant creation form's "Add to" picker (a workspace with drafts off) when the picked variant is already published, so Published cannot be picked */
  'document-group.create-variant.form.published-taken': 'Redan publicerad',
  /** The hint of the variant creation form's picker for the draft or release, shown while nothing is picked */
  'document-group.create-variant.form.target-hint': 'Välj vart den ska',
  /** The tooltip of the info button after the "Add to" title in the variant creation form: where the new version goes and when it is published */
  'document-group.create-variant.form.target-info':
    'Utkastet eller releasen som den här versionen ansluter sig till',
  /** The accessible name of the info button after the "Add to" title in the variant creation form */
  'document-group.create-variant.form.target-info-label': 'Om Lägg till i',
  /** The tooltip of the info button after the "Add to" title in a studio with content releases off */
  'document-group.create-variant.form.target-info-no-releases':
    'Utkastet som den här versionen går med i',
  /** The tooltip of the info button after the "Add to" title in a studio with drafts off, where the new version is published */
  'document-group.create-variant.form.target-info-published':
    'Publicerad, eller releasen som den här versionen går med i',
  /** The tooltip of the info button after the "Add to" title in a studio with drafts and content releases off */
  'document-group.create-variant.form.target-info-published-no-releases':
    'Den här versionen är publicerad',
  /** The title of the variant creation form's picker for the draft or release to create the variant in */
  'document-group.create-variant.form.target-label': 'Lägg till i',
  /** The hint of the variant creation form's picker for the variant definition, shown while nothing is picked */
  'document-group.create-variant.form.variant-hint': 'Välj vem som ser den',
  /** The tooltip of the info button after the "Variant" title in the variant creation form: who sees the new version */
  'document-group.create-variant.form.variant-info': 'Målgruppen som den här versionen är till för',
  /** The accessible name of the info button after the "Variant" title in the variant creation form */
  'document-group.create-variant.form.variant-info-label': 'Om Variant',
  /**
   * Describes the variant creation form's picker for the draft or release to create the variant in
   * @deprecated no longer in use
   */
  'document-group.create-variant.target-description': 'Var den finns',
  /**
   * The label of the variant creation form's picker for the draft or release to create the variant in
   * @deprecated no longer in use
   */
  'document-group.create-variant.target-label': 'Mål',
  /**
   * Describes the variant creation form's picker for the variant definition to create
   * @deprecated no longer in use
   */
  'document-group.create-variant.variant-description': 'Vem som ser den här varianten',
  /** The label of the variant creation form's picker for the variant definition to create */
  'document-group.create-variant.variant-label': 'Variant',
  /** The text in the "Cancel" button in the confirm delete dialog that cancels the action */
  'document-group.delete.cancel-button.text': 'Avbryt',
  /** Used in `document-group.delete.cdr-summary.title` */
  'document-group.delete.cdr-summary.document-count_one': '1 dokument',
  /** Used in `document-group.delete.cdr-summary.title` */
  'document-group.delete.cdr-summary.document-count_other': '{{count}} dokument',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'document-group.delete.cdr-summary.subtitle_one': 'Dataset: {{datasets}}',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'document-group.delete.cdr-summary.subtitle_other': 'Dataset: {{datasets}}',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'document-group.delete.cdr-summary.subtitle_unavailable_one': 'Otillgängligt dataset',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'document-group.delete.cdr-summary.subtitle_unavailable_other': 'Otillgängliga dataset',
  /** The text that appears in the title `<summary>` that includes the list of CDRs (singular) */
  'document-group.delete.cdr-summary.title_one': '{{documentCount}} i ett annat dataset',
  /** The text that appears in the title `<summary>` that includes the list of CDRs (plural) */
  'document-group.delete.cdr-summary.title_other': '{{documentCount}} i {{count}} dataset',
  /** Appears when hovering over the copy button to copy */
  'document-group.delete.cdr-table.copy-id-button.tooltip': 'Kopiera ID till urklipp',
  /** The header for the dataset column in the list of cross-dataset references found */
  'document-group.delete.cdr-table.dataset.label': 'Dataset',
  /** The header for the document ID column in the list of cross-dataset references found */
  'document-group.delete.cdr-table.document-id.label': 'Dokument-ID',
  /** The toast title when the copy button has been clicked but copying failed */
  'document-group.delete.cdr-table.id-copied-toast.title-failed':
    'Det gick inte att kopiera dokument-ID',
  /** The header for the project ID column in the list of cross-dataset references found */
  'document-group.delete.cdr-table.project-id.label': 'Projekt-ID',
  /** The label given to the delete action */
  'document-group.delete.confirm-button.text': 'Ta bort',
  /** The message shown after deletion fails */
  'document-group.delete.error.message':
    'Ett fel uppstod vid försök att radera det här dokumentet. Det beror vanligtvis på att det finns andra dokument som refererar till det.',
  /** Shown if there are references to other documents but the user does not have the permission to see the relevant document IDs */
  'document-group.delete.other-reference-count.title_one': '1 annan referens visas inte',
  /** Shown if there are references to other documents but the user does not have the permission to see the relevant document IDs */
  'document-group.delete.other-reference-count.title_other':
    '{{count}} andra referenser visas inte',
  /** Text in the tooltip of this component if hovering over the info icon */
  'document-group.delete.other-reference-count.tooltip':
    'Vi kan inte visa metadata för dessa referenser på grund av en saknad åtkomsttoken för de relaterade datasets.',
  /** Appears when unable to render a document preview in the referring document list */
  'document-group.delete.preview-item.preview-unavailable.subtitle': 'ID: {{documentId}}',
  /** Appears when unable to render a document preview in the referring document list */
  'document-group.delete.preview-item.preview-unavailable.title':
    'Förhandsgranskning ej tillgänglig',
  /** Tells the user the count of how many other referring documents there are before listing them. (singular) */
  'document-group.delete.referring-document-count.text_one':
    '1 dokument refererar till "<DocumentTitle/>"',
  /** Tells the user the count of how many other referring documents there are before listing them. (plural) */
  'document-group.delete.referring-document-count.text_other':
    '{{count}} dokument refererar till "<DocumentTitle/>"',
  /** Describes the list of documents that refer to the one trying to be deleted (delete) */
  'document-group.delete.referring-documents-descriptor.text':
    'Du kanske inte kan radera "<DocumentTitle/>" eftersom följande dokument refererar till det:',
  /** Header of the delete dialog. `count` controls pluralization; `subject` is a translated noun (see `document-group.subject.*`) (singular) */
  'document-group.delete.title_one': 'Radera {{count}} {{subject}}',
  /** Header of the delete dialog. `count` controls pluralization; `subject` is a translated noun (see `document-group.subject.*`) (plural) */
  'document-group.delete.title_other': 'Radera {{count}} {{subject}}',
  /** The label for the action that clears every selected variant in the document group inventory */
  'document-group.deselect-all': 'Avmarkera alla',
  /** An audience row in the versions flyout, detail: when the audience was last edited, for one that was never published ("edited 2 hr ago") */
  'document-group.flyout.audience.detail.edited': 'redigerad {{date}}',
  /** An audience row in the versions flyout, detail: the unscheduled release the audience is waiting in, for one that was never published */
  'document-group.flyout.audience.detail.in-release': 'i {{releaseTitle}}',
  /** An audience row in the versions flyout, detail: how many other releases the audience is in (singular) */
  'document-group.flyout.audience.detail.more-releases_one': '+{{count}} release',
  /** An audience row in the versions flyout, detail: how many other releases the audience is in (plural) */
  'document-group.flyout.audience.detail.more-releases_other': '+{{count}} releaser',
  /** An audience row in the versions flyout, detail: the release the audience is waiting in has no publish time */
  'document-group.flyout.audience.detail.no-date-set': 'inget datum angivet',
  /** An audience row in the versions flyout, detail: the audience also has a draft, which does not go out with the scheduled release */
  'document-group.flyout.audience.detail.unpublished-edits': 'opublicerade ändringar',
  /** An audience row in the versions flyout, lead: the audience was never published and goes live for the first time when a scheduled release publishes. `date` is the release's publish time */
  'document-group.flyout.audience.lead.first-publish-scheduled':
    'Första publicering schemalagd {{date}}',
  /** An audience row in the versions flyout, lead: nothing is live for this audience yet */
  'document-group.flyout.audience.lead.not-published-yet': 'Inte publicerad än',
  /** An audience row in the versions flyout, lead: published, nothing pending. `date` is a relative time ("3 wk ago") */
  'document-group.flyout.audience.lead.published': 'Publicerad {{date}}',
  /** An audience row in the versions flyout, lead: a draft that is not published yet */
  'document-group.flyout.audience.lead.unpublished-edits': 'Opublicerade ändringar',
  /** An audience row in the versions flyout, lead: what is published changes when a scheduled release publishes. `date` is the release's publish time */
  'document-group.flyout.audience.lead.update-scheduled': 'Uppdatering schemalagd {{date}}',
  /** An audience row in the versions flyout, lead: a published audience has an update in a release with no publish time */
  'document-group.flyout.audience.lead.update-waiting': 'Uppdatering väntar i {{releaseTitle}}',
  /** An audience row in the versions flyout, lead: a scheduled release with this audience in it has gone out. `date` is a relative time ("2 hr ago") */
  'document-group.flyout.audience.lead.updated': 'Uppdaterad {{date}}',
  /** Tooltip and accessible name of the avatars on a row of the versions flyout: one person is editing that audience */
  'document-group.flyout.avatars.one': '{{displayName}} redigerar',
  /** Tooltip and accessible name of the avatars on a row of the versions flyout: more than one person is editing that audience. `count` is the number of other people (singular) */
  'document-group.flyout.avatars.other_one': '{{displayName}} och {{count}} till redigerar',
  /** Tooltip and accessible name of the avatars on a row of the versions flyout: more than one person is editing that audience. `count` is the number of other people (plural) */
  'document-group.flyout.avatars.other_other': '{{displayName}} och {{count}} andra redigerar',
  /** The count at the end of the versions flyout's last row, when the flyout lists only its first audiences: how many it does not show */
  'document-group.flyout.footer.hidden-count': undefined, // '+{{count}}'
  /** The accessible name of that count (singular) */
  'document-group.flyout.footer.hidden-count.aria-label_one': '{{count}} till',
  /** The accessible name of that count (plural) */
  'document-group.flyout.footer.hidden-count.aria-label_other': '{{count}} till',
  /** The last row of the versions flyout on a document list row, when the inventory has more than the flyout shows: opens the document group inventory */
  'document-group.flyout.manage-all-versions': 'Hantera alla versioner',
  /** Accessible name of the versions flyout on a document list row */
  'document-group.flyout.title': 'Versioner',
  /** Accessible summary of a search result's or reference preview's status marks, while the document group inventory is enabled (one version) */
  'document-group.marks.label_one': '{{count}} version',
  /** Accessible summary of a search result's or reference preview's status marks, while the document group inventory is enabled (several versions) */
  'document-group.marks.label_other': '{{count}} versioner',
  /** The action in the header of a scheduled release's set in the inventory: opens a dialog that unschedules the release */
  'document-group.release.unschedule.action': 'Avschemalägg',
  /** The confirm button of that dialog */
  'document-group.release.unschedule.confirm': 'Avschemalägg release',
  /** The text of that dialog: unscheduling acts on every document in the release */
  'document-group.release.unschedule.description':
    'Alla dokument i den här releasen slutar vara schemalagda, inte bara det här. Du kan schemalägga releasen igen från Releases.',
  /** The toast when unscheduling a release from the inventory fails. `title` is the release's title */
  'document-group.release.unschedule.error': 'Det gick inte att avschemalägga {{title}}',
  /** The title of the dialog that unschedules a release from the inventory. `title` is the release's title */
  'document-group.release.unschedule.title': 'Avschemalägga {{title}}?',
  /** The tooltip of that action */
  'document-group.release.unschedule.tooltip':
    'Avschemalägg releasen så att dess versioner kan ändras',
  /** The action in the header of a scheduled draft's set in the inventory: opens a dialog that pauses its schedule, as Studio calls unscheduling a scheduled draft */
  'document-group.scheduled-draft.pause.action': 'Pausa',
  /** The confirm button of that dialog */
  'document-group.scheduled-draft.pause.confirm': 'Pausa schemaläggning',
  /** The text of that dialog: only this document is affected, and the publish date is kept */
  'document-group.scheduled-draft.pause.description':
    'Det här dokumentet slutar vara schemalagt. Publiceringsdatumet behålls, så du kan schemalägga det igen från Schemalagda utkast.',
  /** The toast when pausing a scheduled draft from the inventory fails */
  'document-group.scheduled-draft.pause.error':
    'Det gick inte att pausa den schemalagda publiceringen',
  /** The title of the dialog that pauses a scheduled draft from the inventory */
  'document-group.scheduled-draft.pause.title': 'Pausa den schemalagda publiceringen?',
  /** The tooltip of that action */
  'document-group.scheduled-draft.pause.tooltip':
    'Pausa schemaläggningen så att det här dokumentet kan ändras',
  /** The action in the header of a paused scheduled draft's set in the inventory: opens the schedule dialog to schedule it again */
  'document-group.scheduled-draft.schedule.action': 'Schemalägg',
  /** The toast when scheduling a paused scheduled draft from the inventory fails */
  'document-group.scheduled-draft.schedule.error': 'Det gick inte att schemalägga publiceringen',
  /** The tooltip of that action */
  'document-group.scheduled-draft.schedule.tooltip':
    'Schemalägg det här dokumentet för publicering igen',
  /** The tooltip of that action while the version has validation errors, which keep it from being scheduled */
  'document-group.scheduled-draft.schedule.validation-errors':
    'Åtgärda valideringsfelen i den här versionen innan du schemalägger den',
  /** The number of variants currently selected in the document group inventory */
  /** Accessible name of a group checkbox in the document group inventory, which selects every version in the group */
  'document-group.select-group': 'Markera alla i {{name}}',
  /** Accessible name of a version's checkbox in the document group inventory */
  'document-group.select-version': 'Markera {{name}}',
  /** Why a version in a scheduled draft (a release of one document) cannot be selected for deletion in the document group inventory */
  'document-group.select.blocked.scheduled-draft':
    'Schemalagd för publicering · pausa schemat för att ändra den här versionen',
  /** The tooltip on the lock of a set header whose scheduled draft is scheduled, so none of its versions can be selected */
  'document-group.select.blocked.scheduled-draft-group':
    'Schemalagd för publicering · pausa schemat för att ändra de här versionerna',
  /** Why a version in a scheduled release cannot be selected for deletion in the document group inventory */
  'document-group.select.blocked.scheduled-release':
    'Schemalagd · avschemalägg releasen för att ändra den här versionen',
  /** The tooltip on the lock of a set header whose release is scheduled, so none of its versions can be selected */
  'document-group.select.blocked.scheduled-release-group':
    'Schemalagd · avschemalägg releasen för att ändra de här versionerna',
  /**
   * The second line of a set header in the document group inventory when none of its versions can be selected because its release is scheduled. Short, so it fits the narrow panel; the checkbox's tooltip has the full reason
   * @deprecated no longer in use
   */
  'document-group.select.blocked.scheduled-release-note': 'Schemalagd, så den kan inte ändras',
  /** The number of variants currently selected in the document group inventory */
  'document-group.selected-count': undefined, // '{{count}} selected'
  /** Last line of the document versions popover, counting the versions it does not list (singular) */
  'document-group.status.more_one': 'och {{count}} version till',
  /** Last line of the document versions popover, counting the versions it does not list (plural) */
  'document-group.status.more_other': 'och {{count}} versioner till',
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (singular) */
  'document-group.subject.variant_one': 'variant',
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (plural) */
  'document-group.subject.variant_other': 'varianter',
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (singular) */
  'document-group.subject.version_one': 'version',
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (plural) */
  'document-group.subject.version_other': 'versioner',
  /** A version that was never published: its status line, with `status` the usual edited text, followed by a note */
  'document-group.version.not-published-yet': '{{status}} · inte publicerad ännu',
  /**
   * The second line of the inventory's ghost row: in Drafts, the open audience has no draft yet, and
   * the first edit in the form creates it
   */
  'document-group.version.pending-draft': 'Inte skapad ännu',
  /** The tooltip on the inventory's ghost row, which says how its draft gets created */
  'document-group.version.pending-draft.tooltip':
    'Redigera formuläret för att skapa det här utkastet',
  /** Accessible name of the avatars on a version row in the document group inventory, naming the people who have that version open (singular) */
  'document-group.version.presence_one': '{{names}} har den här versionen öppen',
  /** Accessible name of the avatars on a version row in the document group inventory, naming the people who have that version open (plural) */
  'document-group.version.presence_other': '{{names}} har den här versionen öppen',
  /** The label text that indicates a version in the document group is served for the selected perspective and variant */
  'document-group.version.served': 'Levereras',
  /** The label text that indicates a base version in the document group is served because the selected variant has no version */
  'document-group.version.served-instead': 'Levereras i stället',
  /** The tooltip for the badges that indicate which version in the document group is served for the selected perspective and variant */
  'document-group.version.served.tooltip':
    'En besökare som matchar den valda perspective ser den här versionen.',

  /** Label to show in the document footer indicating the creation date of the document */
  'document-status.created': 'Skapad {{date}}',
  /** Label to show in the document status indicating the date of the status */
  'document-status.date': '{{date}}',
  /** Label to show in the document footer indicating the last edited date of the document */
  'document-status.edited': 'Redigerad {{date}}',
  /** Label to show in the document footer status line when a document was last published */
  'document-status.last-published': 'Senast publicerad',
  /** Label to show in the document footer indicating the document is not published*/
  'document-status.not-published': 'Inte publicerad',
  /** Label to show in the document footer indicating the published date of the document */
  'document-status.published': 'Publicerad {{date}}',
  /** Label to show in document versions status for a published (non-live-edit) document */
  'document-status.published-at': 'Publicerad {{date}}',
  /** Label to show in the document footer indicating the revision from date of the document */
  'document-status.revision-from': 'Revision från <em>{{date}}</em>',
  /** Label to show in the document footer indicating that the revision was not found */
  'document-status.revision-not-found': 'Revisionen hittades inte',
  /** Accessible label of the outline diamond on a document list row: the document has no version for the selected variant, so its status marks describe the Default version. `variant` is the variant's title */
  'document-status.variant-mark.no-version': 'Ingen {{variant}}-version, visar Standard',
  /** Accessible label of the filled diamond on a document list row: the status marks describe the document's version for the selected variant. `variant` is the variant's title */
  'document-status.variant-mark.version': '{{variant}}-version',

  /** Toast description shown when saving changes is taking longer than expected */
  'document-store.slow-commit.description': 'Dina ändringar sparas fortfarande.',
  /** Toast title shown when saving changes is taking longer than expected */
  'document-store.slow-commit.title': 'Sparandet tar längre tid än förväntat',

  /**
   * Toast description shown when a document's initial value could not be
   * resolved. Includes the underlying error message.
   */
  'document.initial-value.error.description':
    'Dokumentet öppnades med ett tomt värde. {{errorMessage}}',
  /** Toast title shown when a document's initial value could not be resolved */
  'document.initial-value.error.title': 'Det gick inte att lösa initialt värde',
  /** Label to indicate that a document type was not found */
  'document.type.not-found': 'Dokumenttypen "{{type}}" hittades inte',

  /** Error message shown when an action cannot be performed */
  'errors.unable-to-perform-action': 'Kan inte utföra denna åtgärd',

  /** The value of the <code>_key</code> property must be a unique string. */
  'form.error.duplicate-keys-alert.details.additional-description':
    'Värdet på egenskapen <code>_key</code> måste vara en unik sträng.',
  /** This usually happens when items are created using an API client, and the <code>_key</code> property of each elements has been generated non-uniquely. */
  'form.error.duplicate-keys-alert.details.description':
    'Detta händer vanligtvis när objekt skapas med hjälp av en API-klient, och egenskapen <code>_key</code> för varje element har genererats på ett icke-unikt sätt.',
  /** Developer info */
  'form.error.duplicate-keys-alert.details.title': 'Information för utvecklare',
  /** Generate unique keys */
  'form.error.duplicate-keys-alert.generate-button.text': 'Generera unika nycklar',
  /** Several items in this list share the same identifier (key). Every item must have an unique identifier. */
  'form.error.duplicate-keys-alert.summary':
    'Flera objekt i denna lista delar samma identifierare (nyckel). Varje objekt måste ha en unik identifierare.',
  /** Non-unique keys */
  'form.error.duplicate-keys-alert.title': 'Icke-unika nycklar',
  /** Error text shown when a field with a given name cannot be found in the schema or is conditionally hidden but explicitly told to render  */
  'form.error.field-not-found':
    'Fältet "{{fieldName}}" hittades inte bland medlemmarna – verifiera att det är definierat i schemat och att det inte har dolt villkorligt.',
  /** Add missing keys */
  'form.error.missing-keys-alert.add-button.text': 'Lägg till saknade nycklar',
  /** The value of the <code>_key</code> property must be a unique string. */
  'form.error.missing-keys-alert.details.additional-description':
    'Värdet på egenskapen <code>_key</code> måste vara en unik sträng.',
  /** This usually happens when items are created using an API client, and the <code>_key</code> property has not been included. */
  'form.error.missing-keys-alert.details.description':
    'Detta händer vanligtvis när objekt skapas med hjälp av en API-klient, och egenskapen <code>_key</code> inte har inkluderats.',
  /** Developer info */
  'form.error.missing-keys-alert.details.title': 'Information för utvecklare',
  /** Some items in the list are missing their keys. This must be fixed in order to edit the list. */
  'form.error.missing-keys-alert.summary':
    'Vissa objekt i listan saknar sina nycklar. Detta måste åtgärdas för att kunna redigera listan.',
  /** Missing keys */
  'form.error.missing-keys-alert.title': 'Saknade nycklar',
  /** This usually happens when items are created using an API client, or when a custom input component has added invalid data to the list. */
  'form.error.mixed-array-alert.details.description':
    'Detta händer vanligtvis när objekt skapas med hjälp av en API-klient, eller när en anpassad inmatningskomponent har lagt till ogiltiga data i listan.',
  /** Developer info */
  'form.error.mixed-array-alert.details.title': 'Information för utvecklare',
  /**  Remove non-object values */
  'form.error.mixed-array-alert.remove-button.text': 'Ta bort icke-objektvärden',
  /** Some items in this list are not objects. This must be fixed in order to edit the list. */
  'form.error.mixed-array-alert.summary':
    'Vissa objekt i denna lista är inte objekt. Detta måste åtgärdas för att kunna redigera listan.',
  /** Invalid list values */
  'form.error.mixed-array-alert.title': 'Ogiltiga listvärden',
  /** Error text shown when form is unable to find an array item at a given indexed path */
  'form.error.no-array-item-at-index':
    'Inget arrayobjekt vid index <code>{{index}}</code> hittades på sökvägen <code>{{path}}</code>',
  /** Error text shown when form is unable to find an array item at a given keyed path */
  'form.error.no-array-item-at-key':
    'Inget arrayobjekt med `_key` <code>"{{key}}"</code> hittades på sökvägen <code>{{path}}</code>',
  /** The title above the error call stack output related to the crash */
  'form.error.unhandled-runtime-error.call-stack.title': 'Anropsstack:',
  /** The title above the error component stack provided by React's underlying ErrorBoundary component */
  'form.error.unhandled-runtime-error.component-stack.title': 'Komponentstack:',
  /** The error message for the unhandled error that crashed the Input component during render */
  'form.error.unhandled-runtime-error.error-message': 'Fel: {{message}}',
  /** The title for the error card rendered inside a field in place of a crashing input */
  'form.error.unhandled-runtime-error.title': 'Ohanterat körtidsfel',
  /** Tooltip / accessible label for the field actions overflow menu button */
  'form.field.actions-menu.title': 'Fältåtgärder',
  /** Form field deprecated label */
  'form.field.deprecated-label': 'föråldrad',
  /** Fallback title shown above field if it has no defined title */
  'form.field.untitled-field-label': 'Namnlös',
  /** Accessibility label for the icon that indicates the field has a validation error */
  'form.validation.has-error-aria-label': 'Har fel',
  /** Accessibility label for the icon that indicates the field has validation information */
  'form.validation.has-info-aria-label': 'Har information',
  /** Accessibility label for the icon that indicates the field has a validation warning */
  'form.validation.has-warning-aria-label': 'Har varning',
  /** Text shown when summarizing validation information, when the field has one or more errors */
  'form.validation.summary.errors-count_one': '{{count}} fel',
  'form.validation.summary.errors-count_other': '{{count}} fel',
  /** Text shown when summarizing validation information, when the field has one or more warnings */
  'form.validation.summary.warnings-count_one': '{{count}} varning',
  'form.validation.summary.warnings-count_other': '{{count}} varningar',

  /** Tooltip for free trial navbar button indicating remaining days */
  'free-trial.tooltip.days-count_one': '{{count}} dag kvar av provperioden',
  'free-trial.tooltip.days-count_other': '{{count}} dagar kvar av provperioden',
  /** Tooltip for free trial navbar button, once trial has ended */
  'free-trial.tooltip.trial-finished': 'Uppgradera ditt projekt',

  /**
   * Label for "contact sales" call to action
   * These are titles for fallback links in the event the help & resources endpoint isn't able to be fetched
   */
  'help-resources.action.contact-sales': 'Kontakta försäljning',
  /**
   * Label for "help and support" call to action
   * These are titles for fallback links in the event the help & resources endpoint isn't able to be fetched
   */
  'help-resources.action.help-and-support': 'Hjälp och support',
  /**
   * Label for "join our community" call to action
   * These are titles for fallback links in the event the help & resources endpoint isn't able to be fetched
   */
  'help-resources.action.join-our-community': 'Gå med i vårt community',
  /** Information for what the latest sanity version is */
  'help-resources.latest-sanity-version': 'Senaste versionen är {{latestVersion}}',
  /** Text for link to register a studio */
  'help-resources.register-studio': 'Registrera studio',
  /** Explains the command in the dialog that "Register studio" opens */
  'help-resources.register-studio-dialog.description':
    'Kör det här kommandot från studions projektmapp. Det registrerar studion i ditt projekt, lägger till den i Dashboard och distribuerar dess schema.',
  /** Link to the docs from the dialog that "Register studio" opens */
  'help-resources.register-studio-dialog.learn-more': 'Läs om hur man registrerar studior',
  /** Title of the dialog that "Register studio" opens */
  'help-resources.register-studio-dialog.title': 'Registrera den här studion',
  /** Name of the sanity studio */
  'help-resources.studio': 'Sanity Studio',
  /** Menu item for registered studios (i.e. copies app id) */
  'help-resources.studio-app-id': 'App id',
  /** Menu item for reloading Studio to update */
  'help-resources.studio-auto-update-now': 'Ladda om för att uppdatera till v{{newVersion}}',
  /** Information for what studio version the current studio is running */
  'help-resources.studio-version': 'Sanity Studio version {{studioVersion}}',
  /** Subtitle for the studio version menu item when the running or pinned version is deprecated */
  'help-resources.studio-version-deprecated': 'v{{version}} är föråldrad',
  /** Title for help and resources menus */
  'help-resources.title': 'Hjälp och resurser',
  /** Label for studio's which are up to date */
  'help-resources.up-to-date': 'Uppdaterad',
  /** Version text */
  'help-resources.version': 'v{{version}}',

  /** Accessibility label for the close button of the incoming references inspector */
  'incoming-references.close-button-aria-label': 'Stäng inkommande referenser',
  /**Incoming references inspector title */
  'incoming-references.title': 'Inkommande referenser',

  /** Text for button to cancel an ongoing upload */
  'input.files.common.cancel-upload': 'Avbryt',
  /** Text for menuitem upload button default asset source */
  'input.files.common.upload-placeholder.file-input-button.default-source.badge': 'Standard',
  /** Text for file input button in upload placeholder */
  'input.files.common.upload-placeholder.file-input-button.text': 'Ladda upp',
  /** Uploading <FileName/> */
  'input.files.common.upload-progress': 'Laddar upp <FileName/>',
  /** The referenced document cannot be opened, because the URL failed to be resolved */
  'input.reference.document-cannot-be-opened.failed-to-resolve-url':
    'Detta dokument kan inte öppnas (kan inte lösa URL till Studio)',

  /** Label for adding item after a specific array item */
  'inputs.array.action.add-after': 'Lägg till objekt efter',
  /** Label for adding item before a specific array item */
  'inputs.array.action.add-before': 'Lägg till objekt före',
  /** Label for adding array item action when the schema allows for only one schema type */
  'inputs.array.action.add-item': 'Lägg till objekt',
  /**
   * Label for adding one array item action when the schema allows for multiple schema types,
   * eg. will prompt the user to select a type once triggered
   */
  'inputs.array.action.add-item-select-type': 'Lägg till objekt...',
  /** Label for copying an array item  */
  'inputs.array.action.copy': 'Kopiera',
  /** Array drag handle button tooltip */
  'inputs.array.action.drag.tooltip': 'Dra för att ändra ordning',
  /** Label for duplicating an array item  */
  'inputs.array.action.duplicate': 'Duplicera',
  /** Label for editing the item of a specific type, eg "Edit Person" */
  'inputs.array.action.edit': 'Redigera {{itemTypeTitle}}',
  /** Tooltip text explaining why adding items is disabled when array max is reached */
  'inputs.array.action.max-reached': 'Maximalt antal objekt uppnått',
  /** Label for removing an array item action  */
  'inputs.array.action.remove': 'Ta bort',
  /** Label for removing action when an array item has an error  */
  'inputs.array.action.remove-invalid-item': 'Ta bort',
  /** Label for expanding a collapsed array to show every item */
  'inputs.array.action.show-all-items_one': 'Visa 1 objekt',
  /** Label for expanding a collapsed array to show every item */
  'inputs.array.action.show-all-items_other': 'Visa alla {{count}} objekt',
  /** Label for collapsing an expanded array back to a limited number of items */
  'inputs.array.action.show-fewer-items': 'Visa färre objekt',
  /** Label for viewing the item of a specific type, eg "View Person" */
  'inputs.array.action.view': 'Visa {{itemTypeTitle}}',
  /** Error description for the array item tooltip that explains that the current item can still be moved or deleted but not edited since the schema definition is not found */
  'inputs.array.error.can-delete-but-no-edit-description':
    'Du kan fortfarande flytta eller ta bort detta objekt, men det kan inte redigeras eftersom schemadefinitionen för dess typ inte kan hittas.',
  /** Error description for toast when array could not resolve the initial value */
  'inputs.array.error.cannot-resolve-initial-value-description':
    'Det gick inte att fastställa initialvärdet för typen: {{schemaTypeTitle}}: {{errorMessage}}.',
  /** Error label for toast when array could not resolve the initial value */
  'inputs.array.error.cannot-resolve-initial-value-title':
    'Kan inte lösa initialt värde för typ: {{schemaTypeTitle}}: {{errorMessage}}.',
  /** Error label for toast when trying to upload one array item of a type that cannot be converted to array */
  'inputs.array.error.cannot-upload-unable-to-convert_one':
    'Följande objekt kan inte laddas upp eftersom det inte finns någon känd konvertering från innehållstyp till arrayobjekt:',
  /** Error label for toast when trying to upload multiple array items of a type that cannot be converted to array */
  'inputs.array.error.cannot-upload-unable-to-convert_other':
    'Följande objekt kan inte laddas upp eftersom det inte finns någon känd konvertering från innehållstyper till arrayobjekt:',
  /** Error description for the array item tooltip that explains that the current type item is not valid for the list  */
  'inputs.array.error.current-schema-not-declare-description':
    'Det aktuella schemat deklarerar inte objekt av typ <code>{{typeName}}</code> som giltiga för denna lista. Detta kan betyda att typen har tagits bort som ett giltigt objekttyp, eller att någon annan har lagt till den i sitt eget lokala schema som ännu inte är distribuerat.',
  /** Error description to show how the item is being represented in the json format */
  'inputs.array.error.json-representation-description': 'JSON-representation av detta objekt:',
  /** Error description for the array item tooltip that explains what the error means with more context */
  'inputs.array.error.type-is-incompatible-prompt':
    'Objekt av typ <code>{{typeName}}</code> inte giltigt för denna lista',
  /** Error title for when an item type within an array input is incompatible, used in the tooltip */
  'inputs.array.error.type-is-incompatible-title': 'Varför händer detta?',
  /** Error label for unexpected errors in the Array Input */
  'inputs.array.error.unexpected-error': 'Oväntat fel: {{error}}',
  /** Label for the array insert menu all items filter  */
  'inputs.array.insert-menu.filter.all-items': 'Alla',
  /** Label for when the array insert menu search shows no items */
  'inputs.array.insert-menu.search.no-results': 'Inga objekt hittades',
  /** Placeholder for the array insert menu search field */
  'inputs.array.insert-menu.search.placeholder': 'Sök',
  /** Tooltip for the array insert menu grid view toggle */
  'inputs.array.insert-menu.toggle-grid-view.tooltip': 'Växla rutnätsvy',
  /** Tooltip for the array insert menu list view toggle */
  'inputs.array.insert-menu.toggle-list-view.tooltip': 'Växla listvy',
  /** Label for when the array input doesn't have any items */
  'inputs.array.no-items-label': 'Inga objekt',
  /** Label for read only array fields */
  'inputs.array.read-only-label': 'Detta fält är skrivskyddat',
  /** Label for when the array input is resolving the initial value for the item */
  'inputs.array.resolving-initial-value': 'Löser initialt värde…',
  /** Tooltip content when boolean input is disabled */
  'inputs.boolean.disabled': 'Inaktiverad',
  /** Warning label when selected datetime is in the past */
  'inputs.dateTime.past-date-warning': 'Välj ett datum i framtiden.',
  /** Placeholder value for datetime input */
  'inputs.datetime.placeholder': 't.ex. {{example}}',
  /** Acessibility label for button to open file options menu */
  'inputs.file.actions-menu.file-options.aria-label': 'Öppna filalternativmenyn',
  /** Unknown member kind: `{{kind}}` */
  'inputs.file.error.unknown-member-kind': 'Okänd medlemstyp: {{kind}}',
  /** The value of this field is not a valid file. Resetting this field will let you choose a new file. */
  'inputs.file.invalid-file-warning.description':
    'Värdet på detta fält är inte en giltig fil. Att återställa detta fält låter dig välja en ny fil.',
  /** Reset value */
  'inputs.file.invalid-file-warning.reset-button.text': 'Återställ värde',
  /** Invalid file value */
  'inputs.file.invalid-file-warning.title': 'Ogiltigt filvärde',
  /** The upload could not be completed at this time. */
  'inputs.file.upload-failed.description': 'Uppladdningen kunde inte slutföras just nu.',
  /** Upload failed */
  'inputs.file.upload-failed.title': 'Uppladdning misslyckades',
  /** Private access policy badge label */
  'inputs.files.common.access-policy.private.label': 'Privat tillgång',
  /** Private access policy badge tooltip */
  'inputs.files.common.access-policy.private.tooltip':
    'CDN-åtkomst begränsad till signerade URL:er',
  /** Clear field */
  'inputs.files.common.actions-menu.clear-field.label': 'Rensa fält',
  /** Copy URL */
  'inputs.files.common.actions-menu.copy-url.label': 'Kopiera URL',
  /** Download */
  'inputs.files.common.actions-menu.download.label': 'Ladda ner',
  /** The URL is copied to the clipboard */
  'inputs.files.common.actions-menu.notification.url-copied': 'URL:en är kopierad till urklipp',
  /** Open in source */
  'inputs.files.common.actions-menu.open-in-source.label': 'Öppna i {{sourceName}}',
  /** Replace */
  'inputs.files.common.actions-menu.replace.label': 'Ersätt',
  /** Upload */
  'inputs.files.common.actions-menu.upload.label': 'Ladda upp',
  /** Drop to upload */
  'inputs.files.common.drop-message.drop-to-upload': 'Släpp för att ladda upp',
  /** Drop to upload `{{count}}` file */
  'inputs.files.common.drop-message.drop-to-upload-multi_one':
    'Släpp för att ladda upp {{count}} fil',
  /** Drop to upload `{{count}}` files */
  'inputs.files.common.drop-message.drop-to-upload-multi_other':
    'Släpp för att ladda upp {{count}} filer',
  /** Can't upload this file here */
  'inputs.files.common.drop-message.drop-to-upload.no-accepted-file-message_one':
    'Kan inte ladda upp den här filen här',
  /** Can't upload any of these files here */
  'inputs.files.common.drop-message.drop-to-upload.no-accepted-file-message_other':
    'Kan inte ladda upp någon av dessa filer här',
  /** `{{count}}` file can't be uploaded here */
  'inputs.files.common.drop-message.drop-to-upload.rejected-file-message_one':
    '{{count}} fil kan inte laddas upp här',
  /** `{{count}}` files can't be uploaded here */
  'inputs.files.common.drop-message.drop-to-upload.rejected-file-message_other':
    '{{count}} filer kan inte laddas upp här',
  /** Cannot upload `{{count}}` files */
  'inputs.files.common.placeholder.cannot-upload-some-files_one': 'Kan inte ladda upp fil',
  'inputs.files.common.placeholder.cannot-upload-some-files_other':
    'Kan inte ladda upp {{count}} filer',
  /** Drag or paste type here */
  'inputs.files.common.placeholder.drag-or-paste-to-upload_file': 'Dra eller klistra in filen här',
  /** Drag or paste image here */
  'inputs.files.common.placeholder.drag-or-paste-to-upload_image':
    'Dra eller klistra in bilden här',
  /** Drop to upload file */
  'inputs.files.common.placeholder.drop-to-upload_file': 'Släpp för att ladda upp filen',
  /** Drop to upload image */
  'inputs.files.common.placeholder.drop-to-upload_image': 'Släpp för att ladda upp bilden',
  /** Read only */
  'inputs.files.common.placeholder.read-only': 'Endast läsning',
  /** Select asset source destination for files to upload */
  'inputs.files.common.placeholder.select-asset-source-upload-destination': 'Ladda upp filer till:',
  /** Can't upload files here */
  'inputs.files.common.placeholder.upload-not-supported': 'Kan inte ladda upp filer här',
  /** Clear upload */
  'inputs.files.common.stale-upload-warning.clear': 'Rensa uppladdning',
  /** An upload has made no progress for at least `{{staleThresholdMinutes}}` minutes and likely got interrupted. You can safely clear the incomplete upload and try uploading again. */
  'inputs.files.common.stale-upload-warning.description':
    'En uppladdning har inte gjort några framsteg på minst {{staleThresholdMinutes}} minuter och har troligen avbrutits. Du kan säkert rensa den ofullständiga uppladdningen och försöka ladda upp igen.',
  /** Incomplete upload */
  'inputs.files.common.stale-upload-warning.title': 'Ofullständig uppladdning',
  /** Select file */
  'inputs.files.select-dialog.title': 'Välj fil för "{{targetTitle}}"',
  /** Tooltip text for action to crop image */
  'inputs.image.actions-menu.crop-image-tooltip': 'Beskär bild',
  /** Accessibility label for button to open image edit dialog */
  'inputs.image.actions-menu.edit-details.aria-label': 'Öppna bildredigeringsdialog',
  /** Accessibility label for button to open image options menu */
  'inputs.image.actions-menu.options.aria-label': 'Öppna bildalternativmenyn',
  /** Cannot upload this file here */
  'inputs.image.drag-overlay.cannot-upload-here': 'Kan inte ladda upp denna fil här',
  /** Drop image to upload */
  'inputs.image.drag-overlay.drop-to-upload-image': 'Släpp bilden för att ladda upp',
  /** This field is read only */
  'inputs.image.drag-overlay.this-field-is-read-only': 'Detta fält är endast läsning',
  /** Image could not be loaded due to possible access restrictions */
  'inputs.image.error.possible-access-restriction':
    'Kunde inte ladda bild. Detta kan bero på åtkomstbegränsningar.',
  /** Unknown member kind: `{{kind}}` */
  'inputs.image.error.unknown-member-kind': 'Okänd medlemstyp: {{kind}}',
  /** Edit hotspot and crop */
  'inputs.image.hotspot-dialog.title': 'Redigera hotspot och beskärning',
  /** The value of this field is not a valid image. Resetting this field will let you choose a new image. */
  'inputs.image.invalid-image-warning.description':
    'Värdet på detta fält är inte en giltig bild. Att återställa detta fält låter dig välja en ny bild.',
  /** Reset value */
  'inputs.image.invalid-image-warning.reset-button.text': 'Återställ värde',
  /** Invalid image value */
  'inputs.image.invalid-image-warning.title': 'Ogiltigt bildvärde',
  /** Preview of uploaded image */
  'inputs.image.preview-uploaded-image': 'Förhandsgranskning av uppladdad bild',
  /** Select image */
  'inputs.image.select-dialog.title': 'Välj bild för "{{targetTitle}}"',
  /** The upload could not be completed at this time. */
  'inputs.image.upload-error.description': 'Uppladdningen kunde inte slutföras just nu.',
  /** Upload failed */
  'inputs.image.upload-error.title': 'Uppladdning misslyckades',
  /** Adjust the rectangle to crop image. Adjust the circle to specify the area that should always be visible. */
  'inputs.imagetool.description':
    'Justera rektangeln för att beskära bilden. Justera cirkeln för att ange det område som alltid ska vara synligt.',
  /** Error: `{{errorMessage}}` */
  'inputs.imagetool.load-error': 'Fel: {{errorMessage}}',
  /** Hotspot & Crop */
  'inputs.imagetool.title': 'Hotspot & Crop',
  /** Warnings displayed to developers when using the crop/hotspot tool on vector images, notifying them that crops/hotspot are not respected when serving the image in vector format. For the crop/hotspot to apply, images must be served in a raster format such as JPG or PNG, by appending eg `fm=jpg` to the image url, or calling `format('jpg')` if using `@sanity/image-url` */
  'inputs.imagetool.vector-warning.developer-info':
    "Asset Pipeline stöder inte hotspot och beskärning för vektorformat. För att aktivera hotspot & beskärning, exportera denna bild till något av de stödda rasterformaten. Till exempel: <code>fm=jpg</code> till <ImageUrlDocumentationLink>bild-URL</ImageUrlDocumentationLink> eller anropa <code>.format('png')</code> med <ImageUrlPackageDocumentationLink>@sanity/image-url</ImageUrlPackageDocumentationLink>.",
  /** See developer info */
  'inputs.imagetool.vector-warning.expand-developer-info': 'Se utvecklarinformation',
  /** Gotcha: Serving vector images with hotspot and crop from the Sanity Image API */
  'inputs.imagetool.vector-warning.title':
    'Varning: Hotspot och beskärning kanske inte tillämpas på denna bild där den presenteras.',
  /** Convert to `{{targetType}}` */
  'inputs.invalid-value.convert-button.text': 'Konvertera till <code>{{targetType}}</code>',
  /** The current value (<code>`{{actualType}}`</code>) */
  'inputs.invalid-value.current-type': 'Det aktuella värdet (<code>{{actualType}}</code>)',
  /** The property value is stored as a value type that does not match the expected type. */
  'inputs.invalid-value.description':
    'Egenskapens värde är lagrat som en värde typ som inte matchar den förväntade typen.',
  /** The value of this property must be of type <code>`{{validType}}`</code> according to the schema. */
  'inputs.invalid-value.details.description':
    'Värdet på denna egenskap måste vara av typ <code>{{validType}}</code> enligt schemat.',
  /** Only the following types are valid here according to schema: */
  'inputs.invalid-value.details.multi-type-description':
    'Endast följande typer är giltiga här enligt schema:',
  /** Mismatching value types typically occur when the schema has recently been changed. */
  'inputs.invalid-value.details.possible-reason':
    'Omatchande värde typer uppstår vanligtvis när schemat nyligen har ändrats.',
  /** Developer info */
  'inputs.invalid-value.details.title': 'Utvecklarinfo',
  /** -- Invalid Value Input -- */
  /** Reset value */
  'inputs.invalid-value.reset-button.text': 'Återställ värde',
  /** Invalid property value */
  'inputs.invalid-value.title': 'Ogiltigt egenskapsvärde',
  /** Title for the "All fields" field group */
  'inputs.object.field-group-tabs.all-fields-title': 'Alla fält',
  /** Aria label for the "Field groups" select control on smaller screens */
  'inputs.object.field-group-tabs.aria-label': 'Fältgrupper',
  /** Text shown in field group select for a group with error validation */
  'inputs.object.field-group-tabs.validation-error': 'fel',
  /** Text shown in field group select for a group with info validation */
  'inputs.object.field-group-tabs.validation-info': 'info',
  /** Text shown in field group select for a group with warning validation */
  'inputs.object.field-group-tabs.validation-warning': 'varning',
  /** Read-only field description */
  'inputs.object.unknown-fields.read-only.description':
    'Detta fält är <strong>skrivskyddat</strong> enligt dokumentets schema och kan inte avmarkeras. Om du vill kunna avmarkera detta i Studio, se till att du tar bort <code>readOnly</code> fältet från den inneslutande typen i schemat.',
  /** Fallback description shown when the unknown reference preview cannot be loaded */
  'inputs.object.unknown-fields.reference.preview.unavailable':
    'Det går inte att läsa in förhandsgranskning för referensen "{{documentId}}".',
  /** Remove field */
  'inputs.object.unknown-fields.remove-field-button.text': 'Ta bort fält',
  /** Encountered `{{count}}` fields that are not defined in the schema. */
  'inputs.object.unknown-fields.warning.description_one':
    'Stötte på ett fält som inte är definierat i schemat.',
  'inputs.object.unknown-fields.warning.description_other':
    'Stötte på {{count}} fält som inte är definierade i schemat.',
  /** Detailed description of unknown field warning */
  'inputs.object.unknown-fields.warning.details.description_one':
    'Detta fält är inte definierat i schemat, vilket kan betyda att fältdefinitionen har tagits bort eller att någon annan har lagt till det i sitt eget lokala projekt och inte har distribuerat sina ändringar ännu.',
  'inputs.object.unknown-fields.warning.details.description_other':
    'Dessa fält är inte definierade i dokumentets schema, vilket kan betyda att fältdefinitionerna har tagits bort eller att någon annan har lagt till dem i sitt eget lokala projekt och inte har distribuerat sina ändringar ännu.',
  /** Developer info */
  'inputs.object.unknown-fields.warning.details.title': 'Utvecklarinfo',
  /** Unknown field found */
  'inputs.object.unknown-fields.warning.title_one': 'Okänt fält hittat',
  'inputs.object.unknown-fields.warning.title_other': 'Okända fält hittade',
  /** Collapse the editor to save screen space  */
  'inputs.portable-text.action.collapse-editor': 'Fäll ihop redigeraren för att spara skärmutrymme',
  /** Aria label for action to edit an existing annotation */
  'inputs.portable-text.action.edit-annotation-aria-label': 'Redigera anteckning',
  /** Expand the editor to give more editing space */
  'inputs.portable-text.action.expand-editor': 'Expandera redigeraren',
  /** Label label for action to insert a block of a given type (`{{typeName}}`) */
  'inputs.portable-text.action.insert-block': 'Infoga {{typeName}}',
  /** Accessibility label for action to insert a block of a given type (`{{typeName}}`) */
  'inputs.portable-text.action.insert-block-aria-label': 'Infoga {{typeName}} (block)',
  /** Label for action to insert an inline object of a given type (`{{typeName}}`) */
  'inputs.portable-text.action.insert-inline-object': 'Infoga {{typeName}}',
  /** Accessibility label for action to insert an inline object of a given type (`{{typeName}}`) */
  'inputs.portable-text.action.insert-inline-object-aria-label': 'Infoga {{typeName}} (inline)',
  /** Aria label for action to remove an annotation */
  'inputs.portable-text.action.remove-annotation-aria-label': 'Ta bort anteckning',
  /** Label for activate on focus with context of click and not focused */
  'inputs.portable-text.activate-on-focus-message_click': 'Klicka för att aktivera',
  /** Label for activate on focus with context of click and focused */
  'inputs.portable-text.activate-on-focus-message_click-focused':
    'Klicka eller tryck på mellanslag för att aktivera',
  /** Label for activate on focus with context of tap and not focused */
  'inputs.portable-text.activate-on-focus-message_tap': 'Tryck för att aktivera',
  /** Aria label for the annotation object */
  'inputs.portable-text.annotation-aria-label': 'Anteckningsobjekt',
  /** Title for dialog that allows editing an annotation */
  'inputs.portable-text.annotation-editor.title': 'Redigera {{schemaType}}',
  /** Title of the default "link" annotation */
  'inputs.portable-text.annotation.link': 'Länk',
  /** Aria label for the block object */
  'inputs.portable-text.block.aria-label': 'Blockobjekt',
  /** Label for action to edit a block item, in the case where it is editable */
  'inputs.portable-text.block.edit': 'Redigera',
  /** Accessibility label for the button that opens the actions menu on blocks */
  'inputs.portable-text.block.open-menu-aria-label': 'Öppna meny',
  /** Label for action to open a reference, in the case of block-level reference types */
  'inputs.portable-text.block.open-reference': 'Öppna referens',
  /** Label for action to remove a block item */
  'inputs.portable-text.block.remove': 'Ta bort',
  /** Label for action to view a block item, in the case where it is read-only and thus cannot be edited */
  'inputs.portable-text.block.view': 'Visa',
  /** Title of the "code" decorator */
  'inputs.portable-text.decorator.code': 'Kod',
  /** Title of the "em" (emphasis) decorator */
  'inputs.portable-text.decorator.emphasis': 'Kursiv',
  /** Title of the "strike-through" decorator */
  'inputs.portable-text.decorator.strike-through': 'Genomstruken',
  /** Title of the "strong" decorator */
  'inputs.portable-text.decorator.strong': 'Fetstil',
  /** Title of the "underline" decorator */
  'inputs.portable-text.decorator.underline': 'Understruken',
  /** Placeholder text for when the editor is empty */
  'inputs.portable-text.empty-placeholder': 'Tom',
  /** Aria label for the block object */
  'inputs.portable-text.inline-block.aria-label': 'Inbäddat objekt',
  /** Label for action to edit an inline object item */
  'inputs.portable-text.inline-object.edit': 'Redigera objekt',
  /** Aria label for icon for action to edit an inline object item */
  'inputs.portable-text.inline-object.edit-aria-label': 'Redigera objekt',
  /** Label for action to remove an inline object item */
  'inputs.portable-text.inline-object.remove': 'Ta bort objekt',
  /** Aria label for icon for action to remove an inline object item */
  'inputs.portable-text.inline-object.remove-aria-label': 'Ta bort objekt',
  /** Disclaimer text shown on invalid Portable Text value, when an action is available to unblock the user, but it is not guaranteed to be safe */
  'inputs.portable-text.invalid-value.action-disclaimer':
    'OBS: Det är generellt säkert att utföra ovanstående åtgärd, men om du är osäker, kontakta de som ansvarar för att konfigurera din studio.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` has a child with key `{{childKey}}` of type `{{childType}}` which is not allowed by the schema definition */
  'inputs.portable-text.invalid-value.disallowed-child-type.action': 'Ta bort objektet',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` has a child with key `{{childKey}}` of type `{{childType}}` which is not allowed by the schema definition */
  'inputs.portable-text.invalid-value.disallowed-child-type.description':
    'Barn med nyckel {{childKey}} i block med nyckel <code>{{key}}</code> är av typ <code>{{childType}}</code>, vilket inte är tillåtet enligt schemat.',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` has a type (`{{typeName}}`) that is not an allowed block type for this field */
  'inputs.portable-text.invalid-value.disallowed-type.action': 'Ta bort blocket',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` has a type (`{{typeName}}`) that is not an allowed block type for this field */
  'inputs.portable-text.invalid-value.disallowed-type.description':
    'Block med nyckel <code>{{key}}</code> är av typ <code>{{typeName}}</code>, vilket inte är tillåtet enligt schemat.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` contains no children */
  'inputs.portable-text.invalid-value.empty-children.action': 'Infoga tomt textspann',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` contains no children */
  'inputs.portable-text.invalid-value.empty-children.description':
    'Textblock med nyckel <code>{{key}}</code> har inga textspann.',
  /** Label for the button to ignore invalid values in the Portable Text editor */
  'inputs.portable-text.invalid-value.ignore-button.text': 'Ignorera',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` has a `_type` property that is set to `block`, but the block type defined in schema has a different name (`{{expectedTypeName}}`) */
  'inputs.portable-text.invalid-value.incorrect-block-type.action':
    'Använd typ <code>{{expectedTypeName}}</code>',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` has a `_type` property that is set to `block`, but the block type defined in schema has a different name (`{{expectedTypeName}}`) */
  'inputs.portable-text.invalid-value.incorrect-block-type.description':
    'Block med nyckel <code>{{key}}</code> har ett ogiltigt typnamn. Enligt schemat bör det vara <code>{{expectedTypeName}}</code>.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` has a span with key `{{childKey}}` that has a missing or invalid `text` property */
  'inputs.portable-text.invalid-value.invalid-span-text.action': 'Ange tomt textvärde',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` has a span with key `{{childKey}}` that has a missing or invalid `text` property */
  'inputs.portable-text.invalid-value.invalid-span-text.description':
    'Spann med nyckel {{childKey}} i block med nyckel <code>{{key}}</code> har en saknad eller ogiltig <code>text</code>-egenskap.',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` is missing a `_type` property, but seems to be a block of type `{{expectedTypeName}}` */
  'inputs.portable-text.invalid-value.missing-block-type.action':
    'Använd typ <code>{{expectedTypeName}}</code>',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` is missing a `_type` property, but seems to be a block of type `{{expectedTypeName}}` */
  'inputs.portable-text.invalid-value.missing-block-type.description':
    'Block med nyckel <code>{{key}}</code> saknar ett typnamn. Enligt schemat bör det vara <code>{{expectedTypeName}}</code>.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` has a child at `{{index}}` which is missing `_key` property */
  'inputs.portable-text.invalid-value.missing-child-key.action': 'Tilldela slumpmässig nyckel',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` has a child at `{{index}}` which is missing `_key` property */
  'inputs.portable-text.invalid-value.missing-child-key.description':
    'Barn vid index <code>{{index}}</code> i block med nyckel <code>{{key}}</code> saknar <code>_key</code>-egenskap.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` has a child with key `{{childKey}}` which is missing a `_type` property */
  'inputs.portable-text.invalid-value.missing-child-type.action': 'Ta bort objektet',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` has a child with key `{{childKey}}` which is missing a `_type` property */
  'inputs.portable-text.invalid-value.missing-child-type.description':
    'Barn med nyckel {{childKey}} i block med nyckel <code>{{key}}</code> saknar <code>_type</code>-egenskap.',
  /** Action presented when the Portable Text field value is invalid, when child at `{{index}}` is missing the required `_key` property */
  'inputs.portable-text.invalid-value.missing-key.action': 'Tilldela slumpmässig nyckel',
  /** Text explaining that the Portable Text field value is invalid, when child at `{{index}}` is missing the required `_key` property */
  'inputs.portable-text.invalid-value.missing-key.description':
    'Block vid index <code>{{index}}</code> saknar den nödvändiga <code>_key</code>-egenskapen.',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` has a missing or invalid `children` property */
  'inputs.portable-text.invalid-value.missing-or-invalid-children.action': 'Ta bort blocket',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` has a missing or invalid `children` property */
  'inputs.portable-text.invalid-value.missing-or-invalid-children.description':
    'Textblock med nyckel <code>{{key}}</code> har en ogiltig eller saknad `children`-egenskap.',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` has a missing or invalid `markDefs` property */
  'inputs.portable-text.invalid-value.missing-or-invalid-markdefs.action': 'Lägg till egenskap',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` has a missing or invalid `markDefs` property */
  'inputs.portable-text.invalid-value.missing-or-invalid-markdefs.description':
    'Textblock med nyckel <code>{{key}}</code> har en ogiltig eller saknad `markDefs`-egenskap.',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` is missing a `_type` property  */
  'inputs.portable-text.invalid-value.missing-type.action': 'Ta bort blocket',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` is missing a `_type` property  */
  'inputs.portable-text.invalid-value.missing-type.description':
    'Block med nyckel <code>{{key}}</code> saknar ett typnamn.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` contains a non-object child at index `{{index}}` */
  'inputs.portable-text.invalid-value.non-object-child.action': 'Ta bort objektet',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` contains a non-object child at index `{{index}}` */
  'inputs.portable-text.invalid-value.non-object-child.description':
    'Barn på index <code>{{index}}</code> av block med nyckel <code>{{key}}</code> är inte ett objekt.',
  /** Action presented when the Portable Text field value is invalid, when the Portable Text field is not an array, or the array is empty */
  'inputs.portable-text.invalid-value.not-an-array.action': 'Avmarkera värdet',
  /** Text explaining that the Portable Text field value is invalid, when the Portable Text field is not an array, or the array is empty */
  'inputs.portable-text.invalid-value.not-an-array.description':
    'Värdet måste vara en array av Portable Text-block, eller odefinierat.',
  /** Action presented when the Portable Text field value is invalid, when child at `{{index}}` is not an object */
  'inputs.portable-text.invalid-value.not-an-object.action': 'Ta bort objektet',
  /** Text explaining that the Portable Text field value is invalid, when child at `{{index}}` is not an object */
  'inputs.portable-text.invalid-value.not-an-object.description':
    'Objektet på <code>{{index}}</code> är inte ett objekt,.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` contains marks (`{{orphanedMarks}}`) that are not supported by the current schema */
  'inputs.portable-text.invalid-value.orphaned-marks.action': 'Ta bort otillåtna markeringar',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` contains marks (`{{orphanedMarks}}`) that are not supported by the current schema */
  'inputs.portable-text.invalid-value.orphaned-marks.description':
    'Textblock med nyckel <code>{{key}}</code> innehåller markeringar <code>({{orphanedMarks, list}})</code> som inte är tillåtna av schemat.',
  /** Title for the alert indicating that the Portable Text field has an invalid value */
  'inputs.portable-text.invalid-value.title': 'Ogiltigt Portable Text-värde',
  /** Title of "bulleted" list type */
  'inputs.portable-text.list-type.bullet': 'Punktlista',
  /** Title of numbered list type */
  'inputs.portable-text.list-type.number': 'Numrerad lista',
  /** Title of the "h1" block style */
  'inputs.portable-text.style.h1': 'Rubrik 1',
  /** Title of the "h2" block style */
  'inputs.portable-text.style.h2': 'Rubrik 2',
  /** Title of the "h3" block style */
  'inputs.portable-text.style.h3': 'Rubrik 3',
  /** Title of the "h4" block style */
  'inputs.portable-text.style.h4': 'Rubrik 4',
  /** Title of the "h5" block style */
  'inputs.portable-text.style.h5': 'Rubrik 5',
  /** Title of the "h6" block style */
  'inputs.portable-text.style.h6': 'Rubrik 6',
  /** Title shown when multiple blocks of varying styles is selected */
  'inputs.portable-text.style.multiple': 'Flera',
  /** Title of fallback when no style is given for a block */
  'inputs.portable-text.style.none': 'Ingen stil',
  /** Title of the "normal" block style */
  'inputs.portable-text.style.normal': 'Normal',
  /** Title of the "quote" block style */
  'inputs.portable-text.style.quote': 'Citat',
  /** Label for the table lane that appends a column */
  'inputs.portable-text.table.add-column': 'Lägg till kolumn i slutet',
  /** Label for the table lane that appends a row */
  'inputs.portable-text.table.add-row': 'Lägg till rad i slutet',
  /** Aria label for a table column's drag/select handle */
  'inputs.portable-text.table.column-handle': 'Kolumnhandtag',
  /** Label for the trash chip that deletes the selected column */
  'inputs.portable-text.table.delete-column': 'Ta bort kolumn',
  /** Label for the trash chip that deletes the selected row */
  'inputs.portable-text.table.delete-row': 'Ta bort rad',
  /** Label for the table menu item that deletes the table */
  'inputs.portable-text.table.delete-table': 'Ta bort tabell',
  /** Label for the table menu's header row toggle */
  'inputs.portable-text.table.header-row': 'Rubrikrad',
  /** Aria label for the dots that insert a row or column at a boundary */
  'inputs.portable-text.table.insert-here': 'Infoga här',
  /** Aria label for the table menu button */
  'inputs.portable-text.table.menu-aria-label': 'Tabellalternativ',
  /** Aria label for a table row's drag/select handle */
  'inputs.portable-text.table.row-handle': 'Radhandtag',
  /** Label for the table menu item that selects the whole table */
  'inputs.portable-text.table.select-table': 'Markera tabell',
  /** Tooltip on text whose annotation type is not defined in the schema */
  'inputs.portable-text.unknown-value.annotation':
    'Annotering som inte är definierad i schemat: {{name}}',
  /** Tooltip on a block whose list type is not defined in the schema */
  'inputs.portable-text.unknown-value.list-item':
    'Listtyp som inte är definierad i schemat: {{name}}',
  /** Tooltip on text carrying a mark that is not defined in the schema */
  'inputs.portable-text.unknown-value.mark': 'Markering som inte är definierad i schemat: {{name}}',
  /** Tooltip on a block whose style is not defined in the schema */
  'inputs.portable-text.unknown-value.style': 'Stil som inte är definierad i schemat: {{name}}',
  /** Label for action to clear the current value of the reference field */
  'inputs.reference.action.clear': 'Rensa',
  /** Label for action to copy the current item (used within arrays) */
  'inputs.reference.action.copy': 'Kopiera',
  /** Label for action to create a new document from the reference input */
  'inputs.reference.action.create-new-document': 'Skapa ny',
  /** Label for action to create a new document from the reference input, when there are multiple templates or document types to choose from */
  'inputs.reference.action.create-new-document-select': 'Skapa ny…',
  /** Label for action to duplicate the current item to a new item (used within arrays) */
  'inputs.reference.action.duplicate': 'Duplicera',
  /** Label for action that opens the referenced document in a new tab */
  'inputs.reference.action.open-in-new-tab': 'Öppna i ny flik',
  /** Label for action to remove the reference from an array */
  'inputs.reference.action.remove': 'Ta bort',
  /** Label for action to replace the current value of the field */
  'inputs.reference.action.replace': 'Ersätt',
  /** Label for action to cancel a previously initiated replace action  */
  'inputs.reference.action.replace-cancel': 'Avbryt ersättning',
  /** The cross-dataset reference field currently has a reference, but the feature has been disabled since it was created. This explains what can/cannot be done in its current state. */
  'inputs.reference.cross-dataset.feature-disabled-actions':
    'Du kan fortfarande rensa detta fälts befintliga referens, men det kan inte ändras till ett annat dokument så länge funktionen är inaktiverad.',
  /** A cross-dataset reference field exists but the feature has been disabled. A <DocumentationLink> component is available. */
  'inputs.reference.cross-dataset.feature-disabled-description':
    'Denna funktion har inaktiverats. Läs hur du aktiverar den i <DocumentationLink>dokumentationen</DocumentationLink>.',
  /** Title for a warning telling the user that the current project does not have the "cross dataset references" feature */
  'inputs.reference.cross-dataset.feature-unavailable-title':
    'Otillgänglig funktion: Korsdatasetreferens',
  /** The cross-dataset reference points to a document with an invalid type  */
  'inputs.reference.cross-dataset.invalid-type':
    'Det refererade dokumentet är av ogiltig typ ({{typeName}}) <JsonValue/>',
  /** The referenced document will open in a new tab (due to external studio) */
  'inputs.reference.document-opens-in-new-tab': 'Detta dokument öppnas i en ny flik',
  /** Error title for when the document is unavailable (for any possible reason) */
  'inputs.reference.error.document-unavailable-title': 'Dokument otillgängligt',
  /** Error title for when the referenced document failed to be loaded */
  'inputs.reference.error.failed-to-load-document-title':
    'Misslyckades med att ladda refererat dokument',
  /** Error title for when the reference search returned a document that is not an allowed type for the field */
  'inputs.reference.error.invalid-search-result-type-title':
    'Sökningen returnerade en typ som inte är giltig för denna referens: "{{returnedType}}"',
  /** Error description for when the document referenced is not one of the types declared as allowed target types in schema */
  'inputs.reference.error.invalid-type-description':
    'Refererat dokument (<code>{{documentId}}</code>) är av typ <code>{{actualType}}</code>. Enligt schemat kan refererade dokument endast vara av typ <AllowedTypes />.',
  /** Error title for when the document referenced is not one of the types declared as allowed target types in schema */
  'inputs.reference.error.invalid-type-title': 'Dokument av ogiltig typ',
  /** Error description for when the user does not have permissions to read the referenced document */
  'inputs.reference.error.missing-read-permissions-description':
    'Det refererade dokumentet kunde inte nås på grund av otillräckliga behörigheter',
  /** Error title for when the user does not have permissions to read the referenced document */
  'inputs.reference.error.missing-read-permissions-title': 'Otillräckliga behörigheter',
  /** Error description for when the current reference value points to a document that does not exist (on weak references) */
  'inputs.reference.error.nonexistent-document-description':
    'Det refererade dokumentet finns inte (ID: <code>{{documentId}}</code>). Du kan antingen ta bort referensen eller ersätta den med ett annat dokument.',
  /** Error title for when the current reference value points to a document that does not exist (on weak references) */
  'inputs.reference.error.nonexistent-document-title': 'Hittades inte',
  /** Label for button that clears the reference when it points to a document that does not exist (on weak references) */
  'inputs.reference.error.nonexistent-document.clear-button-label': 'Rensa',
  /** Error title for when the search for a reference failed. Note that the message sent by the backend may not be localized. */
  'inputs.reference.error.search-failed-title': 'Referenssökning misslyckades',
  /** Label for when the GDR points to an invalid type  */
  'inputs.reference.global.invalid-type':
    'Det refererade dokumentet är av ogiltig typ ({{typeName}})',
  /** Alternative text for the image shown in cross-dataset reference input */
  'inputs.reference.image-preview-alt-text': 'Bildförhandsvisning av refererat dokument',
  /** Description for alert shown when a reference in a live-edit document is marked as being weak, the referenced document exists, AND the reference is supposed to be have been strengthened on publish */
  'inputs.reference.incomplete-reference.finalize-action-description':
    '<strong>{{referencedDocument}}</strong> är publicerat och denna referens bör nu slutföras.',
  /** Title for alert shown when a reference in a live-edit document is marked as being weak, the referenced document exists, AND the reference is supposed to be have been strengthened on publish */
  'inputs.reference.incomplete-reference.finalize-action-title': 'Slutför referens',
  /** Description for alert shown when a reference in a live-edit document points to a document that exists and has been published, but the reference is still marked as weak */
  'inputs.reference.incomplete-reference.strengthen-action-description':
    '<strong>{{referencedDocument}}</strong> är publicerat och denna referens bör nu omvandlas till en stark referens.',
  /** Title for alert shown when a reference in a live-edit document points to a document that exists and has been published, but the reference is still marked as weak */
  'inputs.reference.incomplete-reference.strengthen-action-title': 'Omvandla till stark referens',
  /** Label for button that triggers the action that strengthen a reference */
  'inputs.reference.incomplete-reference.strengthen-button-label': 'Omvandla till stark referens',
  /** Label for button that triggers a retry attempt for reference metadata  */
  'inputs.reference.metadata-error.retry-button-label': 'Försök igen',
  /** Title for alert shown when reference metadata fails to be loaded */
  'inputs.reference.metadata-error.title': 'Kunde inte ladda referensmetadata',
  /** Message shown when no documents were found that matched the given search string */
  'inputs.reference.no-results-for-query': 'Inga resultat för <strong>“{{searchTerm}}”</strong>',
  /** Text for tooltip showing when a document was edited, using relative time (eg "how long ago was it edited?") */
  'inputs.reference.preview.edited-at-time': 'Redigerad <RelativeTime/>',
  /** Accessibility label for icon indicating that document does _not_ have any unpublished changes */
  'inputs.reference.preview.has-no-unpublished-changes-aria-label':
    'Inga opublicerade redigeringar',
  /** Accessibility label for icon indicating that document has unpublished changes */
  'inputs.reference.preview.has-unpublished-changes-aria-label': 'Redigerad',
  /** Accessibility label for icon indicating that document does _not_ have a published version */
  'inputs.reference.preview.is-not-published-aria-label': 'Inte publicerad',
  /** Accessibility label for icon indicating that document has a published version */
  'inputs.reference.preview.is-published-aria-label': 'Publicerad',
  /** Text for tooltip indicating that a document has no unpublished edits */
  'inputs.reference.preview.no-unpublished-edits': 'Inga opublicerade redigeringar',
  /** Text for tooltip indicating that a document has not yet been published */
  'inputs.reference.preview.not-published': 'Inte publicerad',
  /** Text for tooltip showing when a document was published, using relative time (eg "how long ago was it published?") */
  'inputs.reference.preview.published-at-time': 'Publicerad <RelativeTime/>',
  /** The referenced document no longer exist and might have been deleted (for weak references) */
  'inputs.reference.referenced-document-does-not-exist':
    'Det refererade dokumentet finns inte längre och kan ha blivit raderat (dokument-ID: <code>{{documentId}}</code>).',
  /** The referenced document could not be displayed to the user because of insufficient permissions */
  'inputs.reference.referenced-document-insufficient-permissions':
    'Det refererade dokumentet kunde inte nås på grund av otillräckliga behörigheter',
  /** Label for when the reference input is resolving the initial value for an item */
  'inputs.reference.resolving-initial-value': 'Löser initialt värde…',
  /** Placeholder shown in a reference input with no current value */
  'inputs.reference.search-placeholder': 'Skriv för att söka',
  /** Explanation of the consequences of leaving the reference as strong instead of weak */
  'inputs.reference.strength-mismatch.is-strong-consquences':
    'Det kommer inte att vara möjligt att radera det refererade dokumentet utan att först ta bort denna referens eller omvandla den till svag.',
  /** Description for alert shown when a reference is supposed to be weak, but the actual value is strong */
  'inputs.reference.strength-mismatch.is-strong-description':
    'Denna referens är <em>stark</em>, men enligt det aktuella schemat bör den vara <em>svag</em>.',
  /** Explanation of the consequences of leaving the reference as weak instead of strong */
  'inputs.reference.strength-mismatch.is-weak-consquences':
    'Detta gör det möjligt att radera det refererade dokumentet utan att först ta bort denna referens, vilket lämnar detta fält som refererar till ett icke-existerande dokument.',
  /** Description for alert shown when a reference is supposed to be strong, but the actual value is weak */
  'inputs.reference.strength-mismatch.is-weak-description':
    'Denna referens är <em>svag</em>, men enligt det aktuella schemat bör den vara <em>stark</em>.',
  /** Label for button that triggers the action that strengthens a reference on strength mismatch */
  'inputs.reference.strength-mismatch.strengthen-button-label': 'Omvandla till stark referens',
  /** Title for alert shown when a reference is supposed to be weak/strong, but the actual value is the opposite of what it is supposed to be */
  'inputs.reference.strength-mismatch.title': 'Motsvarighet i referensstyrka',
  /** Label for button that triggers the action that weakens a reference on strength mismatch */
  'inputs.reference.strength-mismatch.weaken-button-label': 'Omvandla till svag referens',
  /** Label for action to clear the current value of the select field */
  'inputs.select.action.clear': 'Rensa',
  /** Action message for generating the slug */
  'inputs.slug.action.generate': 'Generera',
  /** Loading message for when the input is actively generating a slug */
  'inputs.slug.action.generating': 'Genererar…',
  /** Error message for when the source to generate a slug from is missing */
  'inputs.slug.error.missing-source':
    'Källan saknas. Kontrollera källan på typ {{schemaType}} i schemat',
  /** Placeholder for an empty tag input */
  'inputs.tags.placeholder': 'Ange tagg och tryck på ENTER…',
  /** Placeholder for an empty tag input on touch devices */
  'inputs.tags.placeholder_touch': 'Ange tagg…',
  /** Convert to `{{targetType}}` */
  'inputs.untyped-value.convert-button.text': 'Konvertera till <code>{{targetType}}</code>',
  /** Encountered an object value without a <code>_type</code> property. */
  'inputs.untyped-value.description':
    'Stötte på ett objektvärde utan en <code>_type</code> egenskap.',
  /** Either remove the <code>name</code> property of the object declaration, or set <code>_type</code> property on items. */
  'inputs.untyped-value.details.description':
    'Antingen ta bort <code>name</code> egenskapen från objektdeklarationen, eller sätt en <code>_type</code> egenskap på objekten.',
  /** Current value (<code>object</code>): */
  'inputs.untyped-value.details.json-dump-prefix': 'Nuvarande värde (<code>objekt</code>):',
  /** The following types are valid here according to schema: */
  'inputs.untyped-value.details.multi-type-description':
    'Följande typer är giltiga här enligt schema:',
  /** Developer info */
  'inputs.untyped-value.details.title': 'Utvecklarinfo',
  /** Property value missing <code>_type</code> */
  'inputs.untyped-value.title': 'Egenskapsvärde saknar <code>_type</code>',
  /** Unset value */
  'inputs.untyped-value.unset-item-button.text': 'Avmarkera värde',
  /** Select video */
  'inputs.video.select-dialog.title': 'Välj video för "{{targetTitle}}"',

  /** The fallback explanation if no context is provided */
  'insufficient-permissions-message.not-authorized-explanation':
    'Du har inte behörighet att komma åt den här funktionen.',
  /** The explanation when unable to create any document at all */
  'insufficient-permissions-message.not-authorized-explanation_create-any-document':
    'Du har inte behörighet att skapa ett dokument.',
  /** The explanation when unable to create a particular document */
  'insufficient-permissions-message.not-authorized-explanation_create-document':
    'Du har inte behörighet att skapa detta dokument.',
  /** The explanation when unable to create a particular type of document */
  'insufficient-permissions-message.not-authorized-explanation_create-document-type':
    'Du har inte behörighet att skapa den här typen av dokument.',
  /** The explanation when unable to create a new reference in a document */
  'insufficient-permissions-message.not-authorized-explanation_create-new-reference':
    'Du har inte behörighet att skapa en ny referens.',
  /** The explanation when unable to delete a particular document */
  'insufficient-permissions-message.not-authorized-explanation_delete-document':
    'Du har inte behörighet att radera detta dokument.',
  /** The explanation when unable to delete a schedule on scheduled publishing */
  'insufficient-permissions-message.not-authorized-explanation_delete-schedules':
    'Du har inte behörighet att radera scheman.',
  /** The explanation when unable to discard changes in a particular document */
  'insufficient-permissions-message.not-authorized-explanation_discard-changes':
    'Du har inte behörighet att kassera ändringar i detta dokument.',
  /** The explanation when unable to duplicate a particular document */
  'insufficient-permissions-message.not-authorized-explanation_duplicate-document':
    'Du har inte behörighet att duplicera detta dokument.',
  /** The explanation when unable to edit a schedule on scheduled publishing */
  'insufficient-permissions-message.not-authorized-explanation_edit-schedules':
    'Du har inte behörighet att redigera scheman.',
  /** The explanation when unable to execute a schedule on scheduled publishing */
  'insufficient-permissions-message.not-authorized-explanation_execute-schedules':
    'Du har inte behörighet att utföra scheman.',
  /** The explanation when unable to publish a particular document */
  'insufficient-permissions-message.not-authorized-explanation_publish-document':
    'Du har inte behörighet att publicera detta dokument.',
  /** The explanation when unable to unpublish a particular document */
  'insufficient-permissions-message.not-authorized-explanation_unpublish-document':
    'Du har inte behörighet att avpublicera detta dokument.',
  /** Appears after the not-authorized message. Lists the current roles. */
  'insufficient-permissions-message.roles': 'Dina roller: <Roles/>',
  /** The title for the insufficient permissions message component */
  'insufficient-permissions-message.title': 'Otillräckliga behörigheter',

  /** Body of the logged-out banner shown above the login form for an unknown reason */
  'login.logged-out.generic': 'Din session är inte längre giltig. Vänligen logga in igen.',
  /** Body of the logged-out banner shown above the login form when the session expired */
  'login.logged-out.session-expired': 'Din session har gått ut. Vänligen logga in igen.',
  /** Title of the banner shown above the login form after the studio logs the user out */
  'login.logged-out.title': 'Du har loggats ut',
  /** Shown above the authorization server's reason when it refused the sign-in */
  'login.oauth.authorization-failed': 'Det gick inte att logga in',
  /** Reference below the reason the sign-in was refused, with the OAuth error code the authorization server returned (eg `invalid_target`) */
  'login.oauth.error-code': 'Felkod: {{code}}',
  /** Shown in place of the authorization server's reason when it refused to sign in to the workspace's project (`invalid_target`) */
  'login.oauth.invalid-target-hint':
    'Det här kontot har inte åtkomst till det här projektet, eller så tillåter projektet inte inloggning via den här Studion. Logga in med ett annat konto eller kontakta din projektadministratör.',
  /** Button on the login screen of a Studio that signs in with OAuth */
  'login.oauth.sign-in': 'Logga in med Sanity',
  /** Shown above the reason when the Studio could not start signing in with OAuth */
  'login.oauth.sign-in-failed': 'Det gick inte att starta inloggningen',
  /** Heading on the login screen of a Studio that signs in with OAuth */
  'login.oauth.title': 'Logga in för att fortsätta',

  /** Unexpected error: `{{error}}` */
  'member-field-error.unexpected-error': 'Oväntat fel: {{error}}',

  /** Message shown in the releases and variants menus when the filter matches nothing. `{{filter}}` is the query. */
  'navbar.filter.no-matches': 'Inget matchar "{{filter}}"',
  /** Default option label when no variant is selected. */
  'navbar.variant.default': 'Standard',
  /** Placeholder for the variant filter input in the dropdown. */
  'navbar.variant.filter-placeholder': 'Sök variantdefinitioner…',
  /** New audience option label for the menu item dropdown in the variants selection menu. */
  'navbar.variant.menu.new-audience': 'Ny målgrupp',
  /** View all option label for the menu item dropdown in the variants selection menu. */
  'navbar.variant.menu.view-all': 'Visa alla variantdefinitioner',
  /** Tooltip for the link that opens an audience's page from the variants selection menu. */
  'navbar.variant.menu.view-variant': 'Visa målgrupp',
  /** Accessible label for the link that opens an audience's page from the variants selection menu. */
  'navbar.variant.menu.view-variant-aria-label': 'Visa målgruppen {{title}}',

  /** Text shown in warning when browser is using HTTP1 to communicate with the Sanity API */
  'network-check.slow-protocol-warning.description':
    'Din webbläsare använder ett föråldrat HTTP-protokoll för att kommunicera med Sanity. Detta kan resultera i avsevärt försämrad prestanda.',
  /** Text for link that takes the user to the Sanity documentation to learn more about the HTTP1 issue */
  'network-check.slow-protocol-warning.learn-more-button.text': 'Läs mer',
  /** Tooltip for the link that takes the user to the Sanity documentation about the HTTP1 issue */
  'network-check.slow-protocol-warning.learn-more-button.tooltip':
    'Öppnar Sanity-dokumentationen i en ny flik',
  /** Text for link that takes the user to the Sanity documentation to learn more about the HTTP1 issue */
  'network-check.slow-protocol-warning.snooze-button.text': 'Visa inte igen för denna session',
  /** Title text for the warning dialog when browser is using HTTP1 to communicate with the Sanity API */
  'network-check.slow-protocol-warning.title': 'Du har bromsarna på',

  /** Button label for "Create new document" button */
  'new-document.button': 'Skapa',
  /**
   * Tooltip message displayed when hovering/activating the "Create new document" action,
   * when there are templates/types available for creation
   */
  'new-document.create-new-document-label': 'Nytt dokument…',
  /** Placeholder for the "filter" input within the new document menu */
  'new-document.filter-placeholder': 'Filtrera',
  /** Loading indicator text within the new document menu */
  'new-document.loading': 'Laddar…',
  /** Accessibility label for the list displaying options in the new document menu */
  'new-document.new-document-aria-label': 'Nytt dokument',
  /** Message for when there are no document type options in the new document menu */
  'new-document.no-document-types-found': 'Inga dokumenttyper hittades',
  /**
   * Tooltip message displayed when hovering/activating the "Create new document" action,
   * when there are no templates/types to create from
   */
  'new-document.no-document-types-label': 'Inga dokumenttyper',
  /** Message for when no results are found for a specific search query in the new document menu */
  'new-document.no-results': 'Inga resultat för <strong>{{searchQuery}}</strong>',
  /** Aria label for the button that opens the "Create new document" popover/dialog */
  'new-document.open-dialog-aria-label': 'Skapa nytt dokument',
  /** Title for "Create new document" dialog */
  'new-document.title': 'Skapa nytt dokument',

  /** @deprecated Label for button that will make the browser reload when users' studio version is out-of-date */
  'package-version.new-package-available.reload-button': 'Ladda om',
  /** @deprecated Title of the alert for studio users when packages in their studio are out-of-date */
  'package-version.new-package-available.title': 'Sanity Studio har uppdaterats',

  /** Accessible name and tooltip for the button that clears the selected global perspective */
  'perspective.action.clear': 'Rensa markering',

  /** Label for action to invite members to the current studio project */
  'presence.action.manage-members': 'Hantera medlemmar',
  /** Accessibility label for presence menu button */
  'presence.aria-label': 'Vem är här',
  /** Message description for when no one else is currently present */
  'presence.no-one-else-description':
    'Bjud in personer till projektet för att se deras online-status.',
  /** Message title for when no one else is currently present */
  'presence.no-one-else-title': 'Ingen annan är här',
  /** Message for when a user is not in a document (displayed in the global presence menu) */
  'presence.not-in-a-document': 'Inte i ett dokument',
  /** Tooltip content text for presence menu button */
  'presence.tooltip-content': 'Vem är här',
  /** Tooltip text for document previews when one user is editing the document in a release */
  'presence.tooltip.one':
    '{{displayName}} redigerar det här dokumentet i releasen "{{releaseTitle}}" just nu',
  /** Tooltip text for document previews when one user is editing a published or draft document */
  'presence.tooltip.one-without-release': '{{displayName}} redigerar det här dokumentet just nu',
  /** Tooltip text for document previews when multiple users are editing the document */
  'presence.tooltip.other': undefined, // '{{count}} people are editing this document right now'
  /** Release title used in the document preview presence tooltip when the release has no title */
  'presence.tooltip.untitled-release': 'Namnlös',

  /** Fallback title shown when a preview does not provide a title */
  'preview.default.title-fallback': 'Namnlös',
  /** Fallback preview value for types that have "no value" (eg null, undefined) */
  'preview.fallback.no-value': '(inget värde)',
  /** Alternative text for image being shown while image is being uploaded, in previews */
  'preview.image.file-is-being-uploaded.alt-text': 'Bilden som för närvarande laddas upp',

  /** Compact relative time in the past, in days, eg "3 days ago" (singular) */
  'relative-time.compact.days-ago_one': 'för {{count}} dag sedan',
  /** Compact relative time in the past, in days, eg "3 days ago" (plural) */
  'relative-time.compact.days-ago_other': 'för {{count}} dagar sedan',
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
  'relative-time.just-now': 'just nu',

  /** Action message to add document to new release */
  'release.action.add-to-new-release': 'Lägg till i release',
  /** Action message to add document to release */
  'release.action.add-to-release': 'Lägg till i {{title}}',
  /** Tooltip message for document that is already added to release */
  'release.action.already-exists-in-release': 'Dokumentet finns redan i utgåvan',
  /** Action message for when document is already in release  */
  'release.action.already-in-release': 'Redan i release {{title}}',
  /** Action message for when you click to view all versions you can copy the current document to */
  'release.action.copy-to': 'Kopiera version till',
  /** Action message for creating new releases */
  'release.action.create-new': 'Ny release',
  /** Description for toast when version creation failed */
  'release.action.create-version.failure': 'Misslyckades med att skapa version',
  /** Action message for deleting a scheduled publish */
  'release.action.delete-schedule': 'Ta bort schema',
  /** Action message for when document is already in release  */
  'release.action.discard-version': 'Kassera version',
  /** Description for toast when version discarding failed */
  'release.action.discard-version.failure': 'Misslyckades med att kassera version',
  /** Tooltip/label for the action that opens the release edit dialog on the detail page */
  'release.action.edit-details': 'Redigera detaljer',
  /** Action message for editing the schedule of a scheduled publish */
  'release.action.edit-schedule': 'Redigera schema',
  /** Action message for when a new release is created off an existing version, draft or published document */
  'release.action.new-release': 'Ny Release',
  /** Explanation provided when releases can't be created because the workspace release limit has been reached */
  'release.action.new-release.limit-reached': undefined, // 'This workspace is limited to {{count}} release'
  'release.action.new-release.limit-reached_other':
    'Denna arbetsyta är begränsad till {{count}} utgåvor',
  /** Action message for pausing a scheduled draft so it can be edited */
  'release.action.pause-to-edit': 'Pausa för att redigera',
  /** Tooltip message for not having permissions for creating new releases */
  'release.action.permission.error': 'Du har inte behörighet att utföra denna åtgärd',
  /** Action message for running a scheduled draft immediately */
  'release.action.publish-now': 'Publicera nu',
  /** Error message description for when a version is reverted from being unpublished */
  'release.action.revert-unpublish-version.failure.description':
    'Försök igen eller kontrollera din anslutning. Dokumentet kommer fortfarande att avpubliceras när releasen publiceras.',
  /** Error message title for when a version is reverted from being unpublished */
  'release.action.revert-unpublish-version.failure.title':
    'Misslyckades med att återställa inställningen att avpublicera vid publicering.',
  /** Action message description for when a version is reverted from being unpublished */
  'release.action.revert-unpublish-version.success.description':
    'Du kan nu redigera denna version.',
  /** Action message title for when a version is reverted from being unpublished */
  'release.action.revert-unpublish-version.success.title':
    'Lyckades återställa inställningen att avpublicera vid publicering.',
  /** Action message for scheduling a paused draft */
  'release.action.schedule-publish': 'Schemalägg publicering',
  /** Error message for when a version is set to be unpublished */
  'release.action.unpublish-version.failure':
    'Misslyckades med att ställa in versionen som ej publicerad på release',
  /** Action message for when a version is set to be unpublished successfully */
  'release.action.unpublish-version.success':
    'Lyckades ställa in <strong>{{title}}</strong> som ej publicerad på release',
  /** Action message for when the view release is pressed */
  'release.action.view-release': 'Visa release',
  /** Action message for when the view scheduled drafts is pressed */
  'release.action.view-scheduled-drafts': 'Visa schemalagda utkast',
  /** Label for banner when release is scheduled */
  'release.banner.scheduled-for-publishing-on': 'Schemalagd för publicering den {{date}}',
  /** Label for button to show other variants in the document perspective list */
  'release.chip.button.other-variants_one': '+{{count}} variant',
  /** Label for button to show other variants in the document perspective list */
  'release.chip.button.other-variants_other': '+{{count}} varianter',
  /** Label for button to show other versions in the document perspective list*/
  'release.chip.button.other-versions_one': '+{{count}} version',
  /** Label for button to show other versions in the document perspective list */
  'release.chip.button.other-versions_other': '+{{count}} versioner',
  /** Label for Draft chip in document header */
  'release.chip.draft': 'Utkast',
  /** Label for Draft chip in global header */
  'release.chip.global.drafts': 'Utkast',
  /** Label for Published chip in document header */
  'release.chip.published': 'Publicerad',
  /** Label for tooltip in chip when document is in an archived release */
  'release.chip.tooltip.archived': 'Denna release är arkiverad och kan inte redigeras.',
  /** Label for tooltip in chip with the created date */
  'release.chip.tooltip.created-date': 'Skapad {{date}}',
  /** Label for tooltip in draft chip when it's a live edit document */
  'release.chip.tooltip.draft-disabled.live-edit':
    'Detta dokument är i live redigeringsläge, utkast är inaktiverade',
  /** Label for tooltip in chip with the lasted edited date */
  'release.chip.tooltip.edited-date': 'Redigerad {{date}}',
  /** Label for tooltip in chip when document is intended for a future release that hasn't been scheduled */
  'release.chip.tooltip.intended-for-date': 'Avsedd för {{date}}',
  /** Label for tooltip in chip when there is no recent draft edits */
  'release.chip.tooltip.no-edits': 'Inga förändringar',
  /** Label for tooltip in chip when document isn't published */
  'release.chip.tooltip.not-published': 'Ej publicerad',
  'release.chip.tooltip.other-variants_one': 'En variant',
  'release.chip.tooltip.other-variants_other': '{{count}} varianter',
  'release.chip.tooltip.other-versions_one': 'En ytterligare version utanför releaser',
  'release.chip.tooltip.other-versions_other': '{{count}} ytterligare versioner utanför releaser',
  /** Label for tooltip in chip with the published date */
  'release.chip.tooltip.published-date': 'Publicerad {{date}}',
  /** Label for tooltip in chip when document is in a release that has been scheduled */
  'release.chip.tooltip.scheduled-for-date': 'Planerad för {{date}}',
  /** Label for tooltip in scheduled chip without a known date */
  'release.chip.tooltip.unknown-date': 'Okänt datum',
  /** Label for tooltip on deleted release */
  'release.deleted-tooltip': 'Denna release har raderats',
  /** Title for copying version to a new release dialog */
  'release.dialog.copy-to-release.title': 'Kopiera version till ny release',
  /** Title for action create a release */
  'release.dialog.create.confirm': 'Skapa release',
  /** Title for creating releases dialog */
  'release.dialog.create.title': 'Skapa release',
  /** Body text when deleting scheduled draft and draft is already up to date */
  'release.dialog.delete-schedule-draft.body-already-current':
    'Vill du radera detta schemalagda utkast? Ditt utkast är redan uppdaterat.',
  /** Body text when deleting scheduled draft and changes will be saved to draft */
  'release.dialog.delete-schedule-draft.body-will-save-to-draft':
    'Vill du radera detta schemalagda utkast? Dina ändringar kommer att sparas till utkast.',
  /** Body text when deleting scheduled draft with checkbox shown for user choice */
  'release.dialog.delete-schedule-draft.body-with-choice':
    'Vill du radera detta schemalagda utkast?',
  /** Confirm button text for deleting a scheduled draft */
  'release.dialog.delete-schedule-draft.confirm': 'Ja, ta bort schemaläggning',
  /** Checkbox label for copying scheduled draft to draft before deletion */
  'release.dialog.delete-schedule-draft.copy-checkbox':
    'Behåll mina schemalagda ändringar genom att kopiera dem till utkast (rekommenderas)',
  /** Explanation text shown when scheduled draft has different changes than current draft */
  'release.dialog.delete-schedule-draft.different-changes-explanation':
    'Ditt schemalagda utkast har andra ändringar än ditt nuvarande utkast.',
  /** Header for the dialog confirming deletion of a scheduled draft */
  'release.dialog.delete-schedule-draft.header': 'Ta bort schemalagt utkast',
  /** Explanation text shown when the current draft could not be read */
  'release.dialog.delete-schedule-draft.unresolved-draft-explanation':
    'Ditt nuvarande utkast kunde inte läsas in. Om du kopierar dina schemalagda ändringar skrivs det över.',
  /** Explanation text shown when the scheduled draft could not be read */
  'release.dialog.delete-schedule-draft.unresolved-scheduled-draft-explanation':
    'Ditt schemalagda utkast kunde inte läsas in. Om du kopierar det kan ditt utkast skrivas över med fel innehåll.',
  /** Body text for change schedule dialog */
  'release.dialog.edit-schedule.body':
    'Välj ett nytt datum och tid för den schemalagda publiceringen.',
  /** Confirm button text for change schedule dialog */
  'release.dialog.edit-schedule.confirm': 'Uppdatera schemaläggning',
  /** Header for change schedule dialog */
  'release.dialog.edit-schedule.header': 'Ändra schemaläggning',
  /** Label for the save action in the edit release dialog */
  'release.dialog.edit.confirm': 'Spara',
  /** Field label for the release description in the edit release dialog */
  'release.dialog.edit.description-label': 'Beskrivning',
  /** Title for the edit release dialog */
  'release.dialog.edit.title': 'Redigera release',
  /** Field label for the release title in the edit release dialog */
  'release.dialog.edit.title-label': 'Titel',
  /** Body text for the dialog confirming running a scheduled draft immediately */
  'release.dialog.publish-scheduled-draft.body':
    'Är du säker på att du vill publicera detta schemalagda utkast omedelbart?',
  /** Confirm button text for running a scheduled draft immediately */
  'release.dialog.publish-scheduled-draft.confirm': 'Ja, kör nu',
  /** Header for the dialog confirming running a scheduled draft immediately */
  'release.dialog.publish-scheduled-draft.header': 'Publicera utkast nu',
  /** Label for description in tooltip to explain release types */
  'release.dialog.tooltip.description':
    'Detta gör det möjligt att visa om dokument är i konflikt när man arbetar med flera versioner.',
  /** Label for noting that a release time is not final */
  'release.dialog.tooltip.note':
    'OBS: Du kan ändra tidpunkten för release och ställa in en exakt tid för schemalagd publicering senare.',
  /** Title for tooltip to explain release time */
  'release.dialog.tooltip.title': 'Ungefärlig tid för release',
  /** The placeholder text when the release doesn't have a description */
  'release.form.placeholder-describe-release': 'Beskriv releasen…',
  /** Tooltip for button to hide release visibility */
  'release.layer.hide': 'Dölj release',
  /** Label for the release menu */
  'release.menu.label': 'Meny för publicering',
  /** Menu item label for scheduled drafts */
  'release.menu.scheduled-drafts': 'Visa schemalagda utkast',
  /** Menu item label for scheduled drafts, in the releases menu of a studio with the variants beta */
  'release.menu.scheduled-drafts-variants': 'Visa schemalagda utkast',
  /** Tooltip for the release menu */
  'release.menu.tooltip': 'Åtgärder',
  /** Menu item label for viewing content releases */
  'release.menu.view-releases': 'Visa innehållsreleaser',
  /** Menu item label for viewing content releases, in the releases menu of a studio with the variants beta */
  'release.menu.view-releases-variants': 'Visa innehållsreleaser',
  /** Label above a release's title in the navbar perspective chip's tooltip */
  'release.navbar.chip-label.release': 'Release',
  /** Label above "Drafts" or "Published" in the navbar perspective chip's tooltip */
  'release.navbar.chip-label.version': 'Version',
  /** Label for draft perspective in navbar */
  'release.navbar.drafts': 'Utkast',
  /** Placeholder for the releases perspective filter. */
  'release.navbar.filter-placeholder': 'Hitta en version eller release',
  /** Placeholder for the perspective filter in a studio with content releases off, where the menu lists no releases. */
  'release.navbar.filter-placeholder-no-releases': 'Sök versioner…',
  /** Placeholder for the releases perspective filter in a studio with the variants beta. */
  'release.navbar.filter-placeholder-variants': 'Sök versioner och releaser…',
  /** Accessible name for the chevron that opens the releases menu */
  'release.navbar.open-releases': 'Öppna releaser',
  /** Label for published releases in navbar */
  'release.navbar.published': 'Publicerade',
  /** Tooltip for releases navigation in navbar */
  'release.navbar.tooltip': 'Releaser',
  /** Accessible label for the link that opens a release's page from the global perspective menu */
  'release.navbar.view-release-aria-label': 'Visa release {{title}}',
  /** The placeholder text when the release doesn't have a title */
  'release.placeholder-untitled-release': 'Namnlös release',
  /** Description for warning that the published schedule time is in the past */
  'release.schedule-dialog.publish-date-in-past-warning':
    'Schemalägg för en framtida tid och datum.',
  /** Label for date picker when scheduling a release */
  'release.schedule-dialog.select-publish-date-label': 'Publicera den',
  /** The toast description that will be shown when the user has a release perspective which is now archived */
  'release.toast.archived-release.description': 'Denna release har blivit avpinnad',
  /** The toast title that will be shown when the user has a release perspective which is now archived */
  'release.toast.archived-release.title': "Releasen '{{title}}' har arkiverats",
  /** The toast title that will be shown the creating a release fails */
  'release.toast.create-release-error.title': 'Misslyckades med att skapa release',
  /** Error toast for deleting a scheduled draft */
  'release.toast.delete-schedule-draft.error':
    'Misslyckades med att ta bort det schemalagda utkastdokumentet <strong>{{title}}</strong>: {{error}}',
  /** Success toast for deleting a scheduled draft */
  'release.toast.delete-schedule-draft.success':
    'Det schemalagda utkastdokumentet <strong>{{title}}</strong> har tagits bort.',
  /** The toast title shown when saving edits to a release's details fails */
  'release.toast.edit-release-error.title': 'Det gick inte att spara releasedetaljerna',
  /** The toast title that will be shown when the user has a release perspective which is now deleted
   * @deprecated – no longer needed
   * */
  'release.toast.not-found-release.title': "Releasen '{{title}}' kunde inte hittas",
  /** Error toast for pausing a scheduled draft */
  'release.toast.pause-scheduled-draft.error':
    'Misslyckades med att pausa det schemalagda utkastdokumentet <strong>{{title}}</strong>: {{error}}',
  /** Error toast for running a scheduled publish immediately */
  'release.toast.publish-scheduled-draft.error':
    'Misslyckades med att publicera det schemalagda utkastdokumentet <strong>{{title}}</strong>: {{error}}',
  /** Success toast for running a scheduled publish immediately */
  'release.toast.publish-scheduled-draft.success':
    'Det schemalagda utkastdokumentet <strong>{{title}}</strong> har publicerats.',
  /** The toast description that will be shown when the user has a release perspective which is now published */
  'release.toast.published-release.description': 'Denna release har blivit avpinnad',
  /** The toast title that will be shown when the user has a release perspective which is now published */
  'release.toast.published-release.title': "Releasen '{{title}}' har publicerats",
  /** The toast title shown when a link selects a release in a studio with content releases off. `{{name}}` is the release id from the link */
  'release.toast.releases-off-perspective.title':
    'Releaser är avstängda i den här studion, så länken öppnas utan sin release',
  /** Error toast for rescheduling a draft */
  'release.toast.reschedule-scheduled-draft.error':
    'Misslyckades med att omschemalägga det schemalagda utkastdokumentet <strong>{{title}}</strong>: {{error}}',
  /** Success toast for rescheduling a draft */
  'release.toast.reschedule-scheduled-draft.success':
    'Det schemalagda utkastdokumentet <strong>{{title}}</strong> har omschemalagts.',
  /** Error toast for scheduling a paused draft */
  'release.toast.schedule-publish.error': 'Misslyckades med att schemalägga utkast: {{error}}',
  /** Success toast for scheduling a paused draft */
  'release.toast.schedule-publish.success': 'Utkastet har schemalagts',
  /** The toast title that will be shown when the user has a scheduled draft perspective which is now published */
  'release.toast.scheduled-draft-published.title': 'Det schemalagda utkastet har publicerats',
  /** Label for when a version of a document has already been added to the release */
  'release.tooltip.already-added': 'En version av detta dokument har redan lagts till',
  /** Label for when a release is scheduled / scheduling and a user can't add a document version to it */
  'release.tooltip.locked':
    'Denna release har schemalagts. Avschemalägg den för att lägga till fler dokument.',
  /** Label for the release type 'as soon as possible' */
  'release.type.asap': 'Så snart som möjligt',
  /** Label for the release type 'at time', meaning it's a release with a scheduled date */
  'release.type.scheduled': 'Vid tidpunkt',
  /** Label for the release type 'undecided' */
  'release.type.undecided': 'Oavgjort',
  /** Tooltip for the dropdown to show all versions of document */
  'release.version-list.tooltip': 'Se alla dokumentversioner',

  /** Button text for contacting support in the releases misconfiguration dialog */
  'releases.upsell.misconfiguration.contact-support': 'Kontakta supporten',
  /** Header for the releases misconfiguration dialog */
  'releases.upsell.misconfiguration.header': 'Konfigurationsproblem för content releaser',
  /** Message shown in the releases misconfiguration dialog */
  'releases.upsell.misconfiguration.message':
    'Content releaser är aktiverade för ditt projekt, men det verkar vara ett konfigurationsproblem med dina release-gränser. Vänligen kontakta supporten för att få dina content releaser korrekt konfigurerade.',

  /** Confirm button text for the schedule publish dialog */
  'schedule-publish-dialog.confirm': 'Schemalägg',
  /** Description for the schedule publish dialog */
  'schedule-publish-dialog.description': 'Välj när detta dokument ska publiceras.',
  /** Header for the schedule publish dialog */
  'schedule-publish-dialog.header': 'Schemalägg utkast för publicering',

  /** Title for a scheduled draft release */
  'scheduled-drafts.release.title': 'Schemalagd publicering',

  /** Label for the dataset of the workspace whose schema failed to compile */
  'schema-errors.location.dataset': 'Dataset',
  /** Label for the project ID of the workspace whose schema failed to compile */
  'schema-errors.location.project-id': 'Projekt-ID',
  /** Label for the source within the workspace whose schema failed to compile
   * @deprecated no longer in use
   */
  'schema-errors.location.source': 'Källa',
  /** Title for the section naming the workspace whose schema failed to compile */
  'schema-errors.location.title': 'Felplats',
  /** Label for the workspace whose schema failed to compile */
  'schema-errors.location.workspace': 'Arbetsyta',
  /** Title for the schema errors screen */
  'schema-errors.title': 'Schemafel',

  /** Accessibility label to open search action when the search would go fullscreen (eg on narrower screens) */
  'search.action-open-aria-label': 'Öppna sökning',
  /** Action label for adding a search filter */
  'search.action.add-filter': 'Lägg till filter',
  /** Action label for clearing search filters */
  'search.action.clear-filters': 'Rensa filter',
  /** Label for action to clear recent searches */
  'search.action.clear-recent-searches': 'Rensa senaste sökningar',
  /** Accessibility label for action to clear all currently applied document type filters */
  'search.action.clear-type-filters-aria-label': 'Rensa markerade filter',
  /** Label for action to clear all currently applied document type filters */
  'search.action.clear-type-filters-label': 'Rensa',
  /** Accessibility label for when the search is full screen (on narrow screens) and you want to close the search */
  'search.action.close-search-aria-label': 'Stäng sökning',
  /** Accessibility label for filtering by document type */
  'search.action.filter-by-document-type-aria-label': 'Filtrera efter dokumenttyp',
  /** Accessibility action label for removing an already applied search filter */
  'search.action.remove-filter-aria-label': 'Ta bort filter',
  /**
   * Text displayed when either no document type(s) have been selected, or we need a fallback,
   * eg "Search for all types".
   */
  'search.action.search-all-types': 'Sök alla dokument',
  /**
   * Text displayed when we are able to determine one or more document types that will be used for
   * searching, and can fit within the space assigned by the design.
   */
  'search.action.search-specific-types': 'Sök efter {{types, list}}',
  /**
   * Text displayed when we are able to determine one or more document types that will be used for
   * searching, but cannot list them all within the space assigned by the design, so we need an
   * additional "and X more" suffix. Allows using pluralization suffixes, eg `_one`, `_other` etc.
   */
  'search.action.search-specific-types-truncated': undefined, // 'Search for {{types, list}} +{{count}} more'
  /** Dialog title for action to select an asset of unknown type */
  'search.action.select-asset': 'Välj tillgång',
  /** Dialog title for action to select a file asset */
  'search.action.select-asset_file': 'Välj fil',
  /** Dialog title for action to select an image asset */
  'search.action.select-asset_image': 'Välj bild',
  /** Accessibility label for when the search is full screen (on narrow screens) and you want to hide filters */
  'search.action.toggle-filters-aria-label_hide': 'Dölj filter',
  /** Accessibility label for when the search is full screen (on narrow screens) and you want to show filters */
  'search.action.toggle-filters-aria-label_show': 'Visa filter',
  /** Label for when the search is full screen (on narrow screens) and you want to hide filters */
  'search.action.toggle-filters-label_hide': 'Dölj filter',
  /** Label for when the search is full screen (on narrow screens) and you want to show filters */
  'search.action.toggle-filters-label_show': 'Visa filter',
  /** Tooltip text for the global search button */
  'search.button.tooltip': 'Sök',
  /**
   * A list of provided types (use `list` formatter preferably).
   */
  'search.document-type-list': '{{types, list}}',
  /**
   * In the context of a list of document types - no filtering selection has been done,
   * thus the default is "all types".
   */
  'search.document-type-list-all-types': 'Alla typer',
  /**
   * A list of provided types that has been truncated - more types are included but not displayed,
   * thus we need to indicate that there are more. Allows using pluralization suffixes,
   * eg `_one`, `_other` etc.
   */
  'search.document-type-list-truncated': undefined, // '{{types, list}} +{{count}} more'
  /** Accessibility label for list displaying the available document types */
  'search.document-types-aria-label': 'Dokumenttyper',
  /** Label for when no document types matching the filter are found */
  'search.document-types-no-matches-found': 'Inga träffar för {{filter}}',
  /** Description for error when a filter cannot be displayed, describes that you should check the schema */
  'search.error.display-filter-description':
    'Detta kan tyda på ogiltiga alternativ som definierats i ditt schema.',
  /** Title for error when a filter cannot be displayed (mainly a developer-oriented error) */
  'search.error.display-filter-title': 'Ett fel uppstod vid visning av detta filter.',
  /** Description for error when no valid asset source is found, describes that you should check the the current studio config */
  'search.error.no-valid-asset-source-check-config-description':
    'Vänligen se till att det är aktiverat i din studio konfigurationsfil.',
  /** Description for error when no valid asset source is found, describes that only the default asset is supported */
  'search.error.no-valid-asset-source-only-default-description':
    'För närvarande stöds endast standardkällan för tillgångar.',
  /** Title for error when no valid asset sources found */
  'search.error.no-valid-asset-source-title': 'Inga giltiga källor för tillgångar hittades.',
  /** Helpful description for when search returned an error that we are not able to describe in detail */
  'search.error.unspecified-error-help-description': 'Försök igen eller kontrollera din anslutning',
  /** Title label for when search returned an error that we are not able to describe in detail */
  'search.error.unspecified-error-title': 'Något gick fel vid sökningen',
  /**
   * Label for "All fields", a label that appears above the list of available fields when filtering.
   * If one or more document type has been chosen as filter, this label is replaced with a group of
   * fields per selected document type
   */
  'search.filter-all-fields-header': 'Alla fält',
  /** Label for the action of changing from one file to a different file in asset search filter */
  'search.filter-asset-change_file': 'Byt fil',
  /** Label for the action of changing from one image to a different image in asset search filter */
  'search.filter-asset-change_image': 'Byt bild',
  /** Label for the action of clearing the currently selected asset in an image/file filter */
  'search.filter-asset-clear': 'Rensa',
  /** Label for the action of selecting a file in asset search filter */
  'search.filter-asset-select_file': 'Välj fil',
  /** Label for the action of selecting an image in asset search filter */
  'search.filter-asset-select_image': 'Välj bild',
  /** Label for boolean filter - false */
  'search.filter-boolean-false': 'Falskt',
  /** Label for boolean filter - true */
  'search.filter-boolean-true': 'Sant',
  /** Accessibility label for list that lets you filter fields by title, when adding a new filter in search */
  'search.filter-by-title-aria-label': 'Filtrera efter titel',
  /** Accessibility label for date filter input */
  'search.filter-date-aria-label': 'Datum',
  /** Accessibility label for selecting end date on the date range search filter */
  'search.filter-date-range-end-date-aria-label': 'Slutdatum',
  /** Accessibility label for selecting start date on the date range search filter */
  'search.filter-date-range-start-date-aria-label': 'Startdatum',
  /**
   * Label for "Days"/"Months"/"Years" when selecting it as unit in "X days ago" search filter.
   * Capitalized, as it would be listed in a dropdown.
   */
  'search.filter-date-unit_days': 'Dagar',
  'search.filter-date-unit_months': 'Månader',
  'search.filter-date-unit_years': 'År',
  /** Accessibility label for selecting the unit (day/month/year) when adding "X days ago" search filter */
  'search.filter-date-unit-aria-label': 'Välj enhet',
  /** Accessibility label for the input value (days/months/years) when adding "X days ago" search filter */
  'search.filter-date-value-aria-label': 'Enhetsvärde',
  /** Label for "field description" shown in tooltip when navigating list of possible fields to filter */
  'search.filter-field-tooltip-description': 'Fältbeskrivning',
  /** Label for "field name" shown in tooltip when navigating list of possible fields to filter */
  'search.filter-field-tooltip-name': 'Fältnamn',
  /** Label for "Used in document types", a list of the document types a field appears in. Shown in tooltip when navigating list of possible fields to filter */
  'search.filter-field-tooltip-used-in-document-types': 'Används i dokumenttyper',
  /** Label for when no fields/filters are found for the given term */
  'search.filter-no-matches-found': 'Inga träffar för {{filter}}',
  /** Placeholder value for maximum numeric value filter */
  'search.filter-number-max-value-placeholder': 'Maxvärde',
  /** Placeholder value for minimum numeric value filter */
  'search.filter-number-min-value-placeholder': 'Minvärde',
  /** Placeholder value for the number filter */
  'search.filter-number-value-placeholder': 'Värde',
  /** Placeholder for the "Filter" input, when narrowing possible fields/filters */
  'search.filter-placeholder': 'Filtrera',
  /** Label for the action of clearing the currently selected document in a reference filter */
  'search.filter-reference-clear': 'Rensa',
  /**
   * Label for "shared fields", a label that appears above a list of fields that all filtered types
   * have in common, when adding a new filter. For instance, if "book" and "employee" both have a
   * "title" field, this field would be listed under "shared fields".
   * */
  'search.filter-shared-fields-header': 'Delade fält',
  /** Placeholder value for the string filter */
  'search.filter-string-value-placeholder': 'Värde',
  /** Label/placeholder prompting user to select one of the predefined, allowed values for a string field */
  'search.filter-string-value-select-predefined-value': 'Välj…',
  /** Accessibility label for the "Filters" list, that is shown when using "Add filter" in search (singular) */
  'search.filters-aria-label_one': 'Filter',
  /** Accessibility label for the "Filters" list, that is shown when using "Add filter" in search (plural) */
  'search.filters-aria-label_other': 'Filter',
  /** Label for instructions on how to use the search - displayed when no recent searches are available */
  'search.instructions': 'Använd <ControlsIcon/> för att förfinna din sökning',
  /** Helpful description for when no search results are found */
  'search.no-results-help-description': 'Prova ett annat sökord eller justera dina filter',
  /** Title label for when no search results are found */
  'search.no-results-title': 'Inga resultat hittades',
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
    '<Field/> <Operator>har</Operator> <Value>{{count}} objekt</Value>',
  'search.operator.array-count-equal.description_other':
    '<Field/> <Operator>har</Operator> <Value>{{count}} objekt</Value>',
  'search.operator.array-count-equal.name': 'kvantitet är',
  'search.operator.array-count-gt.description_one':
    '<Field/> <Operator>har ></Operator> <Value>{{count}} objekt</Value>',
  'search.operator.array-count-gt.description_other':
    '<Field/> <Operator>har ></Operator> <Value>{{count}} objekt</Value>',
  'search.operator.array-count-gt.name': 'kvantitet större än',
  'search.operator.array-count-gte.description_one':
    '<Field/> <Operator>har ≥</Operator> <Value>{{count}} objekt</Value>',
  'search.operator.array-count-gte.description_other':
    '<Field/> <Operator>har ≥</Operator> <Value>{{count}} objekt</Value>',
  'search.operator.array-count-gte.name': 'kvantitet större än eller lika med',
  'search.operator.array-count-lt.description_one':
    '<Field/> <Operator>har <</Operator> <Value>{{count}} objekt</Value>',
  'search.operator.array-count-lt.description_other':
    '<Field/> <Operator>har <</Operator> <Value>{{count}} objekt</Value>',
  'search.operator.array-count-lt.name': 'kvantitet mindre än',
  'search.operator.array-count-lte.description_one':
    '<Field/> <Operator>har ≤</Operator> <Value>{{count}} objekt</Value>',
  'search.operator.array-count-lte.description_other':
    '<Field/> <Operator>har ≤</Operator> <Value>{{count}} objekt</Value>',
  'search.operator.array-count-lte.name': 'kvantitet mindre än eller lika med',
  'search.operator.array-count-not-equal.description_one':
    '<Field/> <Operator>har inte</Operator> <Value>{{count}} objekt</Value>',
  'search.operator.array-count-not-equal.description_other':
    '<Field/> <Operator>har inte</Operator> <Value>{{count}} objekt</Value>',
  'search.operator.array-count-not-equal.name': 'kvantitet är inte',
  /**
   * Array should have a count within the range of given filter values.
   * Gets passed `{{from}}` and `{{to}}` values.
   **/
  'search.operator.array-count-range.description':
    '<Field/> <Operator>har mellan</Operator> <Value>{{from}} → {{to}} objekt</Value>',
  'search.operator.array-count-range.name': 'kvantitet är mellan',
  'search.operator.array-list-includes.description':
    '<Field/> <Operator>inkluderar</Operator> <Value>{{value}}</Value>',
  'search.operator.array-list-includes.name': 'inkluderar',
  'search.operator.array-list-not-includes.description':
    '<Field/> <Operator>inkluderar inte</Operator> <Value>{{value}}</Value>',
  'search.operator.array-list-not-includes.name': 'inkluderar inte',
  'search.operator.array-reference-includes.description':
    '<Field/> <Operator>inkluderar</Operator> <Value>{{value}}</Value>',
  'search.operator.array-reference-includes.name': 'inkluderar',
  'search.operator.array-reference-not-includes.description':
    '<Field/> <Operator>inkluderar inte</Operator> <Value>{{value}}</Value>',
  'search.operator.array-reference-not-includes.name': 'inkluderar inte',
  'search.operator.asset-file-equal.description':
    '<Field/> <Operator>är</Operator> <Value>{{value}}</Value>',
  'search.operator.asset-file-equal.name': 'är',
  'search.operator.asset-file-not-equal.description':
    '<Field/> <Operator>är inte</Operator> <Value>{{value}}</Value>',
  'search.operator.asset-file-not-equal.name': 'är inte',
  'search.operator.asset-image-equal.description':
    '<Field/> <Operator>är</Operator> <Value>{{value}}</Value>',
  'search.operator.asset-image-equal.name': 'är',
  'search.operator.asset-image-not-equal.description':
    '<Field/> <Operator>är inte</Operator> <Value>{{value}}</Value>',
  'search.operator.asset-image-not-equal.name': 'är inte',
  /**
   * Boolean value should be the given filter value (true/false).
   * Context passed is `true` and `false`, allowing for more specific translations:
   * - `search.operator.boolean-equal.description_true`
   * - `search.operator.boolean-equal.description_false`
   */
  'search.operator.boolean-equal.description':
    '<Field/> <Operator>är</Operator> <Value>{{value}}</Value>',
  'search.operator.boolean-equal.name': 'är',
  'search.operator.date-after.description':
    '<Field/> <Operator>är efter</Operator> <Value>{{value}}</Value>',
  'search.operator.date-after.name': 'efter',
  'search.operator.date-before.description':
    '<Field/> <Operator>är före</Operator> <Value>{{value}}</Value>',
  'search.operator.date-before.name': 'före',
  'search.operator.date-equal.description':
    '<Field/> <Operator>är</Operator> <Value>{{value}}</Value>',
  'search.operator.date-equal.name': 'är',
  'search.operator.date-last.description':
    '<Field/> <Operator>är inom de senaste</Operator> <Value>{{value}}</Value>',
  'search.operator.date-last.name': 'senaste',
  'search.operator.date-not-equal.description':
    '<Field/> <Operator>är inte</Operator> <Value>{{value}}</Value>',
  'search.operator.date-not-equal.name': 'är inte',
  'search.operator.date-range.description': '<Field/> <Operator>är mellan</Operator> <Value/>',
  'search.operator.date-range.name': 'är mellan',
  'search.operator.date-time-after.description':
    '<Field/> <Operator>är efter</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-after.name': 'efter',
  'search.operator.date-time-before.description':
    '<Field/> <Operator>är före</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-before.name': 'före',
  'search.operator.date-time-equal.description':
    '<Field/> <Operator>är</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-equal.name': 'är',
  'search.operator.date-time-last.description':
    '<Field/> <Operator>är under de senaste</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-last.name': 'sista',
  'search.operator.date-time-not-equal.description':
    '<Field/> <Operator>är inte</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-not-equal.name': 'är inte',
  'search.operator.date-time-range.description': '<Field/> <Operator>är mellan</Operator> <Value/>',
  'search.operator.date-time-range.name': 'är mellan',
  'search.operator.defined.description': '<Field/> <Operator>är</Operator> <Value>inte tom</Value>',
  'search.operator.defined.name': 'inte tom',
  'search.operator.not-defined.description': '<Field/> <Operator>är</Operator> <Value>tom</Value>',
  'search.operator.not-defined.name': 'tom',
  'search.operator.number-equal.description':
    '<Field/> <Operator>är</Operator> <Value>{{value}}</Value>',
  'search.operator.number-equal.name': 'är',
  'search.operator.number-gt.description':
    '<Field/> <Operator>></Operator> <Value>{{value}}</Value>',
  'search.operator.number-gt.name': 'större än',
  'search.operator.number-gte.description':
    '<Field/> <Operator>≥</Operator> <Value>{{value}}</Value>',
  'search.operator.number-gte.name': 'större än eller lika med',
  'search.operator.number-lt.description':
    '<Field/> <Operator><</Operator> <Value>{{value}}</Value>',
  'search.operator.number-lt.name': 'mindre än',
  'search.operator.number-lte.description':
    '<Field/> <Operator>≤</Operator> <Value>{{value}}</Value>',
  'search.operator.number-lte.name': 'mindre än eller lika med',
  'search.operator.number-not-equal.description':
    '<Field/> <Operator>är inte</Operator> <Value>{{value}}</Value>',
  'search.operator.number-not-equal.name': 'är inte',
  'search.operator.number-range.description':
    '<Field/> <Operator>är mellan</Operator> <Value>{{from}} → {{to}}</Value>',
  'search.operator.number-range.name': 'är mellan',
  'search.operator.portable-text-contains.description':
    '<Field/> <Operator>innehåller</Operator> <Value>{{value}}</Value>',
  'search.operator.portable-text-contains.name': 'innehåller',
  'search.operator.portable-text-equal.description':
    '<Field/> <Operator>är</Operator> <Value>{{value}}</Value>',
  'search.operator.portable-text-equal.name': 'är',
  'search.operator.portable-text-not-contains.description':
    '<Field/> <Operator>innehåller inte</Operator> <Value>{{value}}</Value>',
  'search.operator.portable-text-not-contains.name': 'innehåller inte',
  'search.operator.portable-text-not-equal.description':
    '<Field/> <Operator>är inte</Operator> <Value>{{value}}</Value>',
  'search.operator.portable-text-not-equal.name': 'är inte',
  'search.operator.reference-asset-file.description':
    '<Field/> <Operator>→</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-asset-file.name': 'fil',
  'search.operator.reference-asset-image.description':
    '<Field/> <Operator>→</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-asset-image.name': 'bild',
  'search.operator.reference-document.description':
    '<Field/> <Operator>→</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-document.name': 'dokument',
  'search.operator.reference-equal.description':
    '<Field/> <Operator>är</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-equal.name': 'är',
  'search.operator.reference-not-equal.description':
    '<Field/> <Operator>är inte</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-not-equal.name': 'är inte',
  'search.operator.slug-contains.description':
    '<Field/> <Operator>innehåller</Operator> <Value>{{value}}</Value>',
  'search.operator.slug-contains.name': 'innehåller',
  'search.operator.slug-equal.description':
    '<Field/> <Operator>är</Operator> <Value>{{value}}</Value>',
  'search.operator.slug-equal.name': 'är',
  'search.operator.slug-not-contains.description':
    '<Field/> <Operator>innehåller inte</Operator> <Value>{{value}}</Value>',
  'search.operator.slug-not-contains.name': 'innehåller inte',
  'search.operator.slug-not-equal.description':
    '<Field/> <Operator>är inte</Operator> <Value>{{value}}</Value>',
  'search.operator.slug-not-equal.name': 'är inte',
  'search.operator.string-contains.description':
    '<Field/> <Operator>innehåller</Operator> <Value>{{value}}</Value>',
  'search.operator.string-contains.name': 'innehåller',
  'search.operator.string-equal.description':
    '<Field/> <Operator>är</Operator> <Value>{{value}}</Value>',
  'search.operator.string-equal.name': 'är',
  'search.operator.string-list-equal.description':
    '<Field/> <Operator>är</Operator> <Value>{{value}}</Value>',
  'search.operator.string-list-equal.name': 'är',
  'search.operator.string-list-not-equal.description':
    '<Field/> <Operator>är inte</Operator> <Value>{{value}}</Value>',
  'search.operator.string-list-not-equal.name': 'är inte',
  'search.operator.string-not-contains.description':
    '<Field/> <Operator>innehåller inte</Operator> <Value>{{value}}</Value>',
  'search.operator.string-not-contains.name': 'innehåller inte',
  'search.operator.string-not-equal.description':
    '<Field/> <Operator>är inte</Operator> <Value>{{value}}</Value>',
  'search.operator.string-not-equal.name': 'är inte',
  /** Label for the "Best match" search ordering type */
  'search.ordering.best-match-label': 'Bästa träff',
  /** Label for the "Created: Oldest first" search ordering type */
  'search.ordering.created-ascending-label': 'Skapad: Äldst först',
  /** Label for the "Created: Newest first" search ordering type */
  'search.ordering.created-descending-label': 'Skapad: Nyast först',
  /** Label for the "Updated: Oldest first" search ordering type */
  'search.ordering.updated-ascending-label': 'Uppdaterad: Äldst först',
  /** Label for the "Updated: Newest first" search ordering type */
  'search.ordering.updated-descending-label': 'Uppdaterad: Nyast först',
  /** Placeholder text for the global search input field */
  'search.placeholder': 'Sök',
  /** Accessibility label for the recent searches section, shown when no valid search terms has been given */
  'search.recent-searches-aria-label': 'Senaste sökningar',
  /** Label/heading shown for the recent searches section */
  'search.recent-searches-label': 'Senaste sökningar',
  /** Accessibility label for the search results section, shown when the user has typed valid terms */
  'search.search-results-aria-label': 'Sökresultat',

  /** Accessibility label for the navbar status button */
  'status-button.aria-label': 'Konfigurationsstatus',

  'time-zone.action.search-for-timezone-placeholder': 'Sök efter en stad eller tidszon',
  'time-zone.action.select-local-time-zone': 'Välj lokal tidszon',
  'time-zone.dialog-info.content-releases':
    'Den valda tidszonen kommer att ändra hur datum representeras i innehållsutgåvor.',
  'time-zone.dialog-info.input':
    'Den valda tidszonen kommer att ändra hur datum representeras endast för detta inmatningsfält i detta dokument.',
  'time-zone.dialog-info.scheduled-publishing':
    'Den valda tidszonen kommer att ändra hur datum representeras i schemaläggningar.',
  'time-zone.local-time': 'lokal tid',
  'time-zone.time-zone': 'Tidszon',
  /**
   * Tooltip content for the time zone dialog
   * @deprecated no longer in use
   */
  'time-zone.time-zone-tooltip-content-releases':
    'Visar utgåvor i {{alternativeName}} GMT{{offset}}',
  'time-zone.time-zone-tooltip-input':
    'Visar <em>{{title}}</em> i {{alternativeName}} GMT{{offset}}',
  /**
   * Tooltip content for the time zone dialog
   * @deprecated no longer in use
   */
  'time-zone.time-zone-tooltip-scheduled-publishing':
    'Visar scheman i {{alternativeName}} GMT{{offset}}',

  /** Title for the changes tooltip in the history inspector*/
  'timeline.changes.title': 'Ändringar av',
  /** Description for error when the timeline for the given document can't be loaded */
  'timeline.error.load-document-changes-description':
    'Dokumentets historiktransaktioner har inte påverkats.',
  /** Title for error when the timeline for the given document can't be loaded */
  'timeline.error.load-document-changes-title':
    'Ett fel inträffade vid hämtning av dokumentändringar.',
  /** Description for error when the timeline for the given document can't be loaded */
  'timeline.error.load-document-changes-version-description':
    'Aktivera events API genom Studio-konfigurationen för att visa dokumenthistorik.',
  /** Title for error when the timeline for the given version document can't be loaded */
  'timeline.error.load-document-changes-version-title':
    'Historik för versioner av dokument är endast tillgänglig genom Events API.',
  /** Error description for when the document doesn't have history */
  'timeline.error.no-document-history-description':
    'När du ändrar innehållet i dokumentet kommer dokumentversionerna att visas i denna meny.',
  /** Error title for when the document doesn't have history */
  'timeline.error.no-document-history-title': 'Ingen dokumenthistorik',
  /** Error prompt when revision cannot be loaded */
  'timeline.error.unable-to-load-revision': 'Kan inte ladda revision',
  /** Label for when the timeline item is the latest in the history */
  'timeline.latest': 'Senaste',
  /** Label for latest revision for timeline menu dropdown */
  'timeline.latest-revision': 'Senaste revisionen',
  /**
   * Label for latest revision for timeline menu dropdown
   * @deprecated as of `v3.47.0` `timeline.latest-revision` should be used instead. Note: _usage_ of this key is deprecated, but Studios on `< v3.47.0` still require this key to be _defined_
   * */
  'timeline.latest-version': 'Senaste versionen',
  /** The aria-label for the list of revisions in the timeline */
  'timeline.list.aria-label': 'Dokumentrevisioner',
  /** Label for loading history */
  'timeline.loading-history': 'Laddar historik…',
  'timeline.no-previous-events': 'Inga tidigare händelser',
  /** Label shown in review changes timeline when a document has been created */
  'timeline.operation.created': 'Skapad',
  /** Label shown in review changes timeline when a document has been created, with a timestamp */
  'timeline.operation.created_timestamp': 'Skapad: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document was initially created */
  'timeline.operation.created-initial': 'Skapad',
  /** Label shown in review changes timeline when a document was initially created, with a timestamp */
  'timeline.operation.created-initial_timestamp': 'Skapad: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document has been deleted */
  'timeline.operation.deleted': 'Raderad',
  /** Label shown in review changes timeline when a document has been deleted, with a timestamp */
  'timeline.operation.deleted_timestamp': 'Raderad: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a draft document has been created*/
  'timeline.operation.draft-created': 'Utkast skapat',
  /** Label shown in review changes timeline when a draft document has been created, with a timestamp */
  'timeline.operation.draft-created_timestamp': 'Utkast skapat: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a draft has been discarded */
  'timeline.operation.draft-discarded': 'Utkast kasserat',
  /** Label shown in review changes timeline when a draft has been discarded, with a timestamp */
  'timeline.operation.draft-discarded_timestamp': 'Utkast kasserat: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a draft has been edited */
  'timeline.operation.edited-draft': 'Redigerad',
  /** Label shown in review changes timeline when a draft has been edited, with a timestamp */
  'timeline.operation.edited-draft_timestamp': 'Redigerad: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document has been edited live */
  'timeline.operation.edited-live': 'Redigerad live',
  /** Label shown in review changes timeline when a document has been edited live, with a timestamp */
  'timeline.operation.edited-live_timestamp': 'Redigerad live: {{timestamp, datetime}}',
  /** Label shown in review changes timeline event when transactions have been deleted by retention policy */
  'timeline.operation.history-cleared': 'Raderad av bevarandepolicy',
  /** Label shown in review changes timeline when a document was published */
  'timeline.operation.published': 'Publicerad',
  /** Label shown in review changes timeline when a document was published, with a timestamp */
  'timeline.operation.published_timestamp': 'Publicerad: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document was unpublished */
  'timeline.operation.unpublished': 'Opublicerad',
  /** Label shown in review changes timeline when a document was unpublished, with a timestamp */
  'timeline.operation.unpublished_timestamp': 'Opublicerad: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document version has been created */
  'timeline.operation.version-created': 'Version skapad',
  /** Label shown in review changes timeline when a document version has been created, with a timestamp */
  'timeline.operation.version-created_timestamp': 'Version skapad: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document version has been discarded */
  'timeline.operation.version-discarded': 'Version kasserad',
  /** Label shown in review changes timeline when a document version has been discarded, with a timestamp */
  'timeline.operation.version-discarded_timestamp': 'Version kasserad: {{timestamp, datetime}}',
  /**
   * Label for determining since which version the changes for timeline menu dropdown are showing.
   * Receives the time label as a parameter (`timestamp`).
   */
  'timeline.since': 'Sedan: {{timestamp, datetime}}',
  /** Label for missing change version for timeline menu dropdown are showing */
  'timeline.since-version-missing': 'Sedan: okänd version',

  /** Aria label for the action buttons in the PTE toolbar */
  'toolbar.portable-text.action-button-aria-label': '{{action}}',

  /** Accessibility label for the breadcrumb menu */
  'tree-editing-dialog.breadcrumbs.menu': 'Brödsmulemeny',
  /** Title placeholder for search input in array of objects */
  'tree-editing-dialog.search-placeholder': 'Sök',
  /** Menu aria label for the search menu */
  'tree-editing-dialog.search.menu-label': 'Sökmeny',
  /** Title label for when no search results are found on the tree of objects */
  'tree-editing-dialog.search.no-results-title': 'Inga resultat hittades',
  /** Label to close the sidebar */
  'tree-editing-dialog.sidebar.action.close': 'Stäng sidofältet',
  /** Collapse label the menu item in the sidebar  */
  'tree-editing-dialog.sidebar.action.collapse': 'Kollapsa',
  /** Label to close the dialog */
  'tree-editing-dialog.sidebar.action.done': 'Klar',
  /** Exapnd label the menu item in the sidebar  */
  'tree-editing-dialog.sidebar.action.expand': 'Expandera',
  /** Label to open the sidebar */
  'tree-editing-dialog.sidebar.action.open': 'Öppna sidofältet',

  /** Label for action to claim a project created through unauthenticated provisioning */
  'user-menu.action.claim-project': 'Gör anspråk på det här projektet',
  /** Label for button showing the free trial days left */
  'user-menu.action.free-trial_one': '{{count}} dag kvar av provperioden',
  'user-menu.action.free-trial_other': '{{count}} dagar kvar av provperioden',
  /** Label for the button showed after trial ended */
  'user-menu.action.free-trial-finished': 'Uppgradera från gratis',
  /** Label for action to invite members to the current sanity project */
  'user-menu.action.invite-members': 'Bjud in medlemmar',
  /** Accessibility label for action to invite members to the current sanity project */
  'user-menu.action.invite-members-aria-label': 'Bjud in medlemmar',
  /** Label for action to manage the current sanity project */
  'user-menu.action.manage-project': 'Hantera projekt',
  /** Accessibility label for the action to manage the current project */
  'user-menu.action.manage-project-aria-label': 'Hantera projekt',
  /** Tooltip helper text when portable text annotation is disabled for empty block*/
  'user-menu.action.portable-text.annotation-disabled_empty-block':
    'Kan inte tillämpa {{name}} på tomt block',
  /** Tooltip helper text when portable text annotation is disabled for multiple blocks */
  'user-menu.action.portable-text.annotation-disabled_multiple-blocks':
    'Kan inte tillämpa {{name}} på flera block',
  /** Label for action to sign out of the current sanity project */
  'user-menu.action.sign-out': 'Logga ut',
  /** Title for appearance section for the current studio (dark / light / system scheme) */
  'user-menu.appearance-title': 'Utseende',
  /** Label for close menu button for user menu */
  'user-menu.close-menu': 'Stäng meny',
  /** Description for using the "dark theme" in the appearance user menu */
  'user-menu.color-scheme.dark-description': 'Använd mörkt utseende',
  /** Title for using the "dark theme" in the appearance user menu */
  'user-menu.color-scheme.dark-title': 'Mörk',
  /** Description for using the "light theme" in the appearance user menu */
  'user-menu.color-scheme.light-description': 'Använd ljust utseende',
  /** Title for using the "light theme" in the appearance user menu */
  'user-menu.color-scheme.light-title': 'Ljus',
  /** Description for using "system apparence" in the appearance user menu */
  'user-menu.color-scheme.system-description': 'Använd systemets utseende',
  /** Title for using system apparence in the appearance user menu */
  'user-menu.color-scheme.system-title': 'System',
  /** Title for locale section for the current studio */
  'user-menu.locale-title': 'Språk',
  /** Label for tooltip to show which provider the currently logged in user is using */
  'user-menu.login-provider': 'Inloggad med {{providerTitle}}',
  /** Label for open menu button for user menu */
  'user-menu.open-menu': 'Öppna meny',

  /** Placeholder of every search field that filters variant definitions: the Variants overview and the variant creation form's picker */
  'variants.definitions.search.placeholder': 'Sök variantdefinitioner…',
  /** In a list of variant definitions, the heading above the ones the document has a version in, with how many */
  'variants.definitions.section.of-document': undefined, // 'Variants of this document ({{count}})'
  /** In a list of variant definitions, the heading above the ones the document has no version in yet */
  'variants.definitions.section.other': 'Andra varianter',

  /** Label for other users' agent bundle versions */
  'version.agent-bundle.agent-changes': 'Agentändringar',
  /** Label for the current user's agent bundle versions */
  'version.agent-bundle.proposed-changes': 'Föreslagna ändringar',

  /**
   * Label for action to add a workspace (currently a developer-oriented action, as this will
   * lead to the documentation on workspace configuration)
   */
  'workspaces.action.add-workspace': 'Lägg till arbetsyta',
  /**
   * Label for action to choose a different workspace, in the case where you are not logged in,
   * have selected a workspace, and are faced with the authentication options for the selected
   * workspace. In other words, label for the action shown when you have reconsidered which
   * workspace to authenticate in.
   */
  'workspaces.action.choose-another-workspace': 'Välj en annan arbetsyta',
  /** Label for title to switch workspace before workspaces are listed */
  'workspaces.action.switch-workspace': 'Byt arbetsyta',
  /** Label for heading that indicates that you can choose your workspace */
  'workspaces.choose-your-workspace-label': 'Välj din arbetsyta',
  /** Label for the workspace menu */
  'workspaces.select-workspace-aria-label': 'Välj arbetsyta',
  /** Button label for opening the workspace switcher */
  'workspaces.select-workspace-label': 'Välj arbetsyta',
  /** Tooltip for the workspace menu */
  'workspaces.select-workspace-tooltip': 'Välj arbetsyta',
  /** Title for Workplaces dropdown menu */
  'workspaces.title': 'Arbetsytor',
})
