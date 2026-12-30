import {removeUndefinedLocaleResources} from 'sanity'

export default removeUndefinedLocaleResources({
  /** "Configuration issue" header */
  'about-dialog.configuration-issue.header': 'Configuratieprobleem gedetecteerd',
  /** Message shown if sanity.cli.ts is missing deployment.appId */
  'about-dialog.configuration-issue.missing-appid':
    'Automatische updates zijn ingeschakeld, maar er is geen <code>deployment.appId</code> geconfigureerd in <code>sanity.cli.ts</code>. Deze Studio wordt bijgewerkt tegen het <strong>latest</strong>-kanaal.',
  /** "View documentation" link for auto-updating studios */
  'about-dialog.configuration-issue.missing-appid.view-documentation': 'Bekijk documentatie',
  /** "Disabled" status for auto-updates in About-dialog */
  'about-dialog.version-info.auto-updates.disabled': 'Uitgeschakeld',
  /** "Enabled" status for auto-updates in About-dialog */
  'about-dialog.version-info.auto-updates.enabled': 'Ingeschakeld',
  /** @deprecated "Auto Updates" status header in About-dialog */
  'about-dialog.version-info.auto-updates.header': 'Automatische Updates',
  /** "How to enable" next to Disabled state for Auto updates in version info dialog */
  'about-dialog.version-info.auto-updates.how-to-enable': 'Hoe in te schakelen',
  /** "Manage version" link text */
  'about-dialog.version-info.auto-updates.manage-version': 'Beheer versie',
  /** Text displayed on the "Copy to clipboard"-button after clicked */
  'about-dialog.version-info.copy-to-clipboard-button.copied-text':
    'Gekopieerd naar klembord. Gelukkig plakken!',
  /** "Copy to Clipboard" button text for copying version details from About-dialog */
  'about-dialog.version-info.copy-to-clipboard-button.text': 'Kopiëren naar klembord',
  /** "Current version" header in version info dialog  */
  'about-dialog.version-info.current-version.header': 'Huidige versie',
  /** Deprecation warning in About-dialog: the running (or pinned) version is deprecated */
  'about-dialog.version-info.deprecated.current':
    'v{{version}} is verouderd (deprecated) en mag niet meer worden gebruikt.',
  /** Deprecation warning in About-dialog: header */
  'about-dialog.version-info.deprecated.header': 'Verouderde versie',
  /** Deprecation warning in About-dialog: what to do when the studio is auto-updating but pinned to the deprecated version */
  'about-dialog.version-info.deprecated.next-step.pinned':
    'Deze Studio is vastgezet op een verouderde versie. Kies een andere versie via Beheer versie.',
  /** Deprecation warning in About-dialog: what to do when the studio is not auto-updating */
  'about-dialog.version-info.deprecated.next-step.upgrade':
    'Werk het sanity-package bij naar een nieuwere versie en deploy de Studio opnieuw.',
  /** Deprecation warning in About-dialog: link to the upgrade guide for studios that are not auto-updating */
  'about-dialog.version-info.deprecated.next-step.upgrade.learn-how': 'Lees hoe je bijwerkt',
  /** Deprecation warning in About-dialog: the reason given when the version was deprecated */
  'about-dialog.version-info.deprecated.reason': 'Reden: {{reason}}',
  /** @deprecated "How to upgrade" link text */
  'about-dialog.version-info.how-to-upgrade': 'Hoe te upgraden',
  /** "Latest version" header in version info dialog */
  'about-dialog.version-info.latest-version.header': 'Laatste versie',
  /** Info text when auto updates is enabled and a new version is available */
  'about-dialog.version-info.new-auto-update-version-available': 'Nieuwe versie beschikbaar',
  /** "New version" header in version info dialog - Note that this is not necessary a *higher* version compared to current:
   *  It's a new version configured for auto updates which in some cases could even be a version below current  */
  'about-dialog.version-info.new-version.text': 'Nieuwe versie',
  /** "Reload"-button when auto updates is enabled and a new version is available */
  'about-dialog.version-info.reload': 'Herladen',
  /** "Reload to update"-tooltip when auto updates is enabled and a new version is available */
  'about-dialog.version-info.reload-to-update': 'Herlaad Studio om bij te werken',
  /** "Deprecated" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.deprecated': 'Verouderd',
  /** "Development" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.development': 'Ontwikkeling',
  /** "New version available" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.new-version-available': 'Nieuwe versie beschikbaar',
  /** "Prerelease" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.prerelease': 'Vooruitgave',
  /** "Up to date" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.up-to-date': 'Up-to-date',
  /** @deprecated "Up to date" status in About-dialog */
  'about-dialog.version-info.up-to-date': 'Up-to-date',
  /** "Upgrade"-button text */
  'about-dialog.version-info.update-button.text': 'Bijwerken',
  /** "Upgrade"-button tooltip text */
  'about-dialog.version-info.update-button.tooltip': 'Leer hoe je Sanity Studio kunt bijwerken',
  /** "User agent" header in About-dialog */
  'about-dialog.version-info.user-agent.header': 'User agent',
  /** "View on GitHub" link from version info dialog */
  'about-dialog.version-info.view-on-github': 'Bekijk op GitHub',

  /** The text used in the tooltip shown in the dialog close button */
  'announcement.dialog.close': 'Sluiten',
  /** Aria label to be used in the dialog close button */
  'announcement.dialog.close-label': 'Dialoog sluiten',
  /**Text to be used in the tooltip in the button in the studio announcement card */
  'announcement.floating-button.dismiss': 'Sluiten',
  /**Aria label to be used in the floating button in the studio announcement card, to dismiss the card */
  'announcement.floating-button.dismiss-label': 'Aankondigingen negeren',
  /**Aria label to be used in the floating button in the studio announcement card */
  'announcement.floating-button.open-label': 'Aankondigingen openen',

  /** Menu item for deleting the asset */
  'asset-source.asset-list.menu.delete': 'Verwijderen',
  /** Menu item for showing where a particular asset is used */
  'asset-source.asset-list.menu.show-usage': 'Gebruik tonen',
  /** Header in usage dialog for file assets */
  'asset-source.asset-usage-dialog.header_file': 'Documenten die bestand gebruiken',
  /** Header in usage dialog for image assets */
  'asset-source.asset-usage-dialog.header_image': 'Documenten die afbeelding gebruiken',
  /** Text shown in usage dialog when loading documents using the selected asset */
  'asset-source.asset-usage-dialog.loading': 'Laden…',
  /** Browse button text */
  'asset-source.browse-button.text': 'Selecteren',
  /** Text for cancel action in delete-asset dialog */
  'asset-source.delete-dialog.action.cancel': 'Annuleren',
  /** Text for "confirm delete" action in delete-asset dialog */
  'asset-source.delete-dialog.action.delete': 'Verwijderen',
  /** Dialog header for delete-asset dialog when deleting a file */
  'asset-source.delete-dialog.header_file': 'Bestand verwijderen',
  /** Dialog header for delete-asset dialog when deleting an image */
  'asset-source.delete-dialog.header_image': 'Afbeelding verwijderen',
  /** Text shown in delete dialog when loading documents using the selected asset */
  'asset-source.delete-dialog.loading': 'Laden…',
  /** Message confirming to delete *named* file */
  'asset-source.delete-dialog.usage-list.confirm-delete-file_named':
    'U staat op het punt het bestand <strong>{{filename}}}</strong> en de bijbehorende metadata te verwijderen. Weet u het zeker?',
  /** Message confirming to delete *unnamed* file */
  'asset-source.delete-dialog.usage-list.confirm-delete-file_unnamed':
    'U staat op het punt het bestand en de bijbehorende metadata te verwijderen. Weet u het zeker?',
  /** Message confirming to delete *named* image */
  'asset-source.delete-dialog.usage-list.confirm-delete-image_named':
    'U staat op het punt de afbeelding <strong>{{filename}}</strong> en de bijbehorende metadata te verwijderen. Weet u het zeker?',
  /** Message confirming to delete *unnamed* image */
  'asset-source.delete-dialog.usage-list.confirm-delete-image_unnamed':
    'U staat op het punt de afbeelding en de bijbehorende metadata te verwijderen. Weet u het zeker?',
  /** Alt text showing on image preview in delete asset dialog  */
  'asset-source.delete-dialog.usage-list.image-preview-alt': 'Voorbeeld van afbeelding',
  /** Warning message showing when *named* file can't be deleted because it is in use */
  'asset-source.delete-dialog.usage-list.warning-file-is-in-use_named':
    '{{filename}} kan niet worden verwijderd omdat het in gebruik is. Om dit bestand te verwijderen, moet u eerst alle gebruik ervan verwijderen.',
  /** Warning message showing when *unnamed* file can't be deleted because it is in use */
  'asset-source.delete-dialog.usage-list.warning-file-is-in-use_unnamed':
    'Dit bestand kan niet worden verwijderd omdat het in gebruik is. Om het te verwijderen, moet u eerst alle gebruik ervan verwijderen.',
  /** Warning message showing when *named* image can't be deleted because it is in use */
  'asset-source.delete-dialog.usage-list.warning-image-is-in-use_named':
    '{{filename}} kan niet worden verwijderd omdat het in gebruik is. Om deze afbeelding te verwijderen, moet u eerst alle gebruik ervan verwijderen.',
  /** Warning message showing when *unnamed* image can't be deleted because it is in use */
  'asset-source.delete-dialog.usage-list.warning-image-is-in-use_unnamed':
    'Deze afbeelding kan niet worden verwijderd omdat het in gebruik is. Om het te verwijderen, moet u eerst alle gebruik ervan verwijderen.',
  /** Text shown when the list of assets only include a specific set of types */
  'asset-source.dialog.accept-message':
    'Alleen assets van geaccepteerde typen worden getoond: <strong>{{acceptTypes}}</strong>',
  /** Select asset dialog cancel-button */
  'asset-source.dialog.button.cancel': 'Annuleren',
  /** Select asset dialog select-button */
  'asset-source.dialog.button.select': 'Selecteren',
  /** Fallback title of the select asset dialog for files, when the input provides none */
  'asset-source.dialog.default-title_file': 'Bestand selecteren',
  /** Fallback title of the select asset dialog for images, when the input provides none */
  'asset-source.dialog.default-title_image': 'Afbeelding selecteren',
  /** Fallback title of the select asset dialog for videos, when the input provides none */
  'asset-source.dialog.default-title_video': 'Video selecteren',
  /** Keys shared between both image asset source and file asset source */
  /** Insert asset error */
  'asset-source.dialog.insert-asset-error':
    'Fout bij het invoegen van asset. Zie de console voor meer informatie.',
  /** Toast title shown when the list of assets failed to load */
  'asset-source.dialog.load-error': 'Laden van assets mislukt',
  /** Select asset dialog load more items */
  'asset-source.dialog.load-more': 'Meer laden',
  /** Text shown when selecting a file but there's no files to select from
   * @deprecated no longer in use
   */
  'asset-source.dialog.no-assets_file': 'Geen bestanden',
  /** Text shown when selecting an image but there's no images to select from
   * @deprecated no longer in use
   */
  'asset-source.dialog.no-assets_image': 'Geen afbeeldingen',
  'asset-source.file.asset-list.action.delete.disabled-cannot-delete-current-file':
    'Kan het momenteel geselecteerde bestand niet verwijderen',
  'asset-source.file.asset-list.action.delete.text': 'Verwijderen',
  'asset-source.file.asset-list.action.delete.title': 'Bestand verwijderen',
  'asset-source.file.asset-list.action.select-file.title': 'Selecteer het bestand {{filename}}',
  'asset-source.file.asset-list.action.show-usage.title': 'Gebruik tonen',
  'asset-source.file.asset-list.delete-failed': 'Bestand kon niet worden verwijderd',
  'asset-source.file.asset-list.delete-successful': 'Bestand is verwijderd',
  'asset-source.file.asset-list.header.date-added': 'Datum toegevoegd',
  /** File asset source */
  'asset-source.file.asset-list.header.filename': 'Bestandsnaam',
  'asset-source.file.asset-list.header.size': 'Grootte',
  'asset-source.file.asset-list.header.type': 'Type',
  /** Text displayed on button or menu invoking the file asset source */
  'asset-source.file.title': 'Geüploade bestanden',
  'asset-source.image.asset-list.delete-failed': 'Afbeelding kon niet worden verwijderd',
  /** Image asset source */
  'asset-source.image.asset-list.delete-successful': 'Afbeelding is verwijderd',
  /** Text displayed on button or menu invoking the image asset source */
  'asset-source.image.title': 'Geüploade afbeeldingen',
  /** Built in asset source usage texts */
  'asset-source.usage-list.documents-using-file_named_one':
    'Eén document gebruikt bestand <code>{{filename}}</code>',
  'asset-source.usage-list.documents-using-file_named_other':
    '{{count}} documenten gebruiken bestand <code>{{filename}}</code>',
  /** Text shown in usage dialog for a file asset when there are zero, one or more documents using the *named* file **/
  'asset-source.usage-list.documents-using-file_named_zero':
    'Geen documenten gebruiken bestand <code>{{filename}}</code>',
  'asset-source.usage-list.documents-using-file_unnamed_one': 'Eén document gebruikt dit bestand',
  'asset-source.usage-list.documents-using-file_unnamed_other':
    '{{count}} documenten gebruiken dit bestand',
  /** Text shown in usage dialog for a file asset when there are zero, one or more documents using the *unnamed* file **/
  'asset-source.usage-list.documents-using-file_unnamed_zero':
    'Geen documenten gebruiken dit bestand',
  'asset-source.usage-list.documents-using-image_named_one':
    'Eén document gebruikt afbeelding <code>{{filename}}</code>',
  'asset-source.usage-list.documents-using-image_named_other':
    '{{count}} documenten gebruiken afbeelding <code>{{filename}}</code>',
  /** Text shown in usage dialog for an image asset when there are zero, one or more documents using the *named* image **/
  'asset-source.usage-list.documents-using-image_named_zero':
    'Geen documenten gebruiken afbeelding <code>{{filename}}</code>',
  'asset-source.usage-list.documents-using-image_unnamed_one':
    'Eén document gebruikt deze afbeelding',
  'asset-source.usage-list.documents-using-image_unnamed_other':
    '{{count}} documenten gebruiken deze afbeelding',
  /** Text shown in usage dialog for an image asset when there are zero, one or more documents using the *unnamed* image **/
  'asset-source.usage-list.documents-using-image_unnamed_zero':
    'Geen documenten gebruiken deze afbeelding',

  /** Common (all) Asset Source texts. Note that all translation keys starting with 'asset-source.' is for the built in asset source. */
  'asset-sources.common.uploader.upload-failed.description': 'Zie de console voor meer informatie.',
  'asset-sources.common.uploader.upload-failed.title': 'Upload mislukt',
  /** Warning shown when an uploaded file already exists in the selected asset source */
  'asset-sources.common.warning.file-already-exist.description':
    'Het bestaande bestand in deze bron wordt gebruikt.',
  'asset-sources.common.warning.file-already-exist.title': "Bestand: '{{filename}}' bestaat al",
  /** Menu Items for Dataset Asset Source (will be replaced with workspace name by default) */
  'asset-sources.dataset.file.title': 'Werkruimte bestanden',
  'asset-sources.dataset.image.title': 'Werkruimte afbeeldingen',
  /** Accessible label for the button that closes a federated (workbench-brokered) asset source dialog */
  'asset-sources.federated.dialog.close-label': 'Dialoogvenster sluiten',
  /** Error message shown when a federated (workbench-brokered) asset source view fails to load */
  'asset-sources.federated.error.unavailable':
    'Deze assetbron kon niet worden geladen. Sluit het dialoogvenster en probeer het opnieuw.',
  /** Error messages for the Media Library Asset Source  */
  'asset-sources.media-library.error.library-could-not-be-resolved':
    'Er is iets misgegaan bij het ophalen van de Media Bibliotheek voor dit project.',
  /** Error message shown when no media library has been provisioned for the current organization */
  'asset-sources.media-library.error.no-media-library-provisioned':
    'Er is geen mediabibliotheek voor deze organisatie ingericht.',
  /** Menu Items for Media Library Asset Source */
  'asset-sources.media-library.file.title': 'Media Bibliotheek',
  'asset-sources.media-library.image.title': 'Media Bibliotheek',
  /** Done button text */
  'asset-sources.media-library.open-in-source-dialog.button.done': 'Klaar',
  /** Select new asset button text with target title */
  'asset-sources.media-library.open-in-source-dialog.button.select-new-asset':
    'Selecteer een nieuw asset voor “{{targetTitle}}”',
  'asset-sources.media-library.open-in-source-dialog.button.select-new-asset-fallback':
    'Selecteer een nieuw asset',
  /** Title for the open in source dialog */
  'asset-sources.media-library.open-in-source-dialog.title': 'Bewerk asset',
  /** Fallback title of the Media Library select dialog for files, when the input provides none */
  'asset-sources.media-library.select-dialog.title_file': 'Bestand selecteren voor {{targetTitle}}',
  /** Fallback title of the Media Library select dialog for images, when the input provides none */
  'asset-sources.media-library.select-dialog.title_image':
    'Afbeelding selecteren voor {{targetTitle}}',
  /** Fallback title of the Media Library select dialog for videos, when the input provides none */
  'asset-sources.media-library.select-dialog.title_video': 'Video selecteren voor {{targetTitle}}',
  /** Title for the upload dialog (component mode) */
  'asset-sources.media-library.upload-dialog.title': 'Uploaden naar Media Library',

  /** Banner shown on a document when the selected release has been archived */
  'banners.archived-release-banner.text':
    "De release '<strong>{{title}}</strong>' is gearchiveerd.",
  /** Label when a release has been deleted by a different user */
  'banners.deleted-bundle-banner.text': "De release '<strong>{{title}}</strong>' is verwijderd.",

  /** Action message for navigating to next month */
  'calendar.action.go-to-next-month': 'Ga naar de volgende maand',
  /** Action message for navigating to next year */
  'calendar.action.go-to-next-year': 'Ga naar het volgende jaar',
  /** Action message for navigating to previous month */
  'calendar.action.go-to-previous-month': 'Ga naar de vorige maand',
  /** Action message for navigating to previous year */
  'calendar.action.go-to-previous-year': 'Ga naar het vorige jaar',
  'calendar.action.go-to-today': 'Vandaag',
  'calendar.action.go-to-today-aria-label': 'Ga naar vandaag',
  'calendar.action.go-to-tomorrow': 'Morgen',
  'calendar.action.go-to-yesterday': 'Gisteren',
  /** Label for switch that controls whether or not to include time in given timestamp */
  'calendar.action.include-time-label': 'Tijd opnemen',
  /** Action message for selecting the time */
  'calendar.action.select-time': 'Selecteer tijd',
  /** Action message for setting to the current time */
  'calendar.action.set-to-current-time': 'Instellen op de huidige tijd',
  /** Label for selecting an hour preset. Receives a `time` param as a string on hh:mm format and a `date` param as a Date instance denoting the preset date */
  'calendar.action.set-to-time-preset': '{{time}} op {{date, datetime}}',
  /** Aria label for button to open date picker */
  'calendar.button.aria-label': 'Kalender openen',
  /** Tooltip content for button to open datetime input */
  'calendar.button.tooltip-text': 'Selecteer datum',
  /** Error message displayed in calendar when entered date is not the correct format */
  'calendar.error.must-be-in-format':
    'Moet in het formaat <Emphasis>{{exampleDate}}</Emphasis> zijn',
  /** Month name for April */
  'calendar.month-names.april': 'April',
  /** Month name for August */
  'calendar.month-names.august': 'Augustus',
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
  'calendar.month-names.march': 'Maart',
  /** Month name for May */
  'calendar.month-names.may': 'Mei',
  /** Month name for November */
  'calendar.month-names.november': 'November',
  /** Month name for October */
  'calendar.month-names.october': 'Oktober',
  /** Month name for September */
  'calendar.month-names.september': 'September',
  /** Short weekday name for Friday */
  'calendar.weekday-names.short.friday': 'Vrij',
  /** Short weekday name for Monday */
  'calendar.weekday-names.short.monday': 'Ma',
  /** Short weekday name for Saturdayday */
  'calendar.weekday-names.short.saturday': 'Zat',
  /** Short weekday name for Sunday */
  'calendar.weekday-names.short.sunday': 'Zon',
  /** Short weekday name for Thursday */
  'calendar.weekday-names.short.thursday': 'Do',
  /** Short weekday name for Tuesday */
  'calendar.weekday-names.short.tuesday': 'Di',
  /** Short weekday name for Wednesday */
  'calendar.weekday-names.short.wednesday': 'Woe',

  /** Label for the close button label in Review Changes pane */
  'changes.action.close-label': 'Review wijzigingen sluiten',
  /** Cancel label for revert button prompt action */
  'changes.action.revert-all-cancel': 'Annuleren',
  /** Revert all confirm label for revert button action - used on prompt button + review changes pane */
  'changes.action.revert-all-confirm': 'Alles terugdraaien',
  /** Prompt for reverting all changes in document in Review Changes pane. Includes a count of changes. */
  'changes.action.revert-all-description': undefined, // 'Are you sure you want to revert all {{count}} changes?'
  /** Prompt for confirming revert change (singular) label for field change action */
  'changes.action.revert-changes-confirm-change_one': 'Wijziging terugdraaien',
  /** Revert for confirming revert (plural) label for field change action */
  'changes.action.revert-changes-confirm-change_other': 'Wijzigingen terugdraaien',
  /** Prompt for reverting changes for a field change */
  'changes.action.revert-changes-description':
    'Weet u zeker dat u de wijzigingen wilt terugdraaien?',
  /** Prompt for reverting changes for a group change, eg multiple changes */
  'changes.action.revert-changes-description_one':
    'Weet u zeker dat u de wijziging wilt terugdraaien?',
  /** Label for when the action of the change was to set something that was previously empty, eg a field was given a value, an array item was added, an asset was selected or similar */
  'changes.added-label': 'Toegevoegd',
  /** Array diff: An item was added in a given position (`{{position}}`) */
  'changes.array.item-added-in-position': 'Toegevoegd op positie {{position}}',
  'changes.array.item-moved_down_one': '1 positie omlaag verplaatst',
  'changes.array.item-moved_down_other': '{{count}} posities omlaag verplaatst',
  /**
   * Array diff: An item was moved within the array.
   * Receives `{{count}}` representing number of positions it moved.
   * Context is the direction of the move, either `up` or `down`.
   */
  'changes.array.item-moved_up_one': '1 positie omhoog verplaatst',
  'changes.array.item-moved_up_other': '{{count}} posities omhoog verplaatst',
  /** Array diff: An item was removed from a given position (`{{position}}`) */
  'changes.array.item-removed-from-position': 'Verwijderd van positie {{position}}',
  /** Accessibility label for the "change bar" shown when there are edits on a field-level */
  'changes.change-bar.aria-label': 'Wijzigingen beoordelen',
  /** Label for when the action of the change was _not_ an add/remove, eg a text field changed value, an image was changed from one asset to another or similar */
  'changes.changed-label': 'Veranderd',
  /** Label and text for tooltip that indicates the authors of the changes */
  'changes.changes-by-author': 'Wijzigingen door',
  /** Additional text shown in development mode when a diff component crashes during rendering */
  'changes.error-boundary.developer-info':
    'Controleer de ontwikkelaarsconsole voor meer informatie',
  /** Text shown when a diff component crashes during rendering, triggering the error boundary */
  'changes.error-boundary.title':
    'Het weergeven van de wijzigingen in dit veld veroorzaakte een fout',
  'changes.error-description': 'We kunnen de wijzigingen voor dit document niet laden.',
  /** Error title when changes could not be loaded */
  'changes.error-title': 'Er is iets fout gegaan',
  /** Error message shown when the value of a field is not the expected one */
  'changes.error.incorrect-type-message':
    'Waarde fout: Waarde is van type "<code>{{actualType}}</code>", verwacht "<code>{{expectedType}}</code>"',
  /** File diff: Fallback title for the meta info section when there is no original filename to use  */
  'changes.file.meta-info-fallback-title': 'Zonder titel',
  /** The base-variant mark's tooltip, before the chips naming the base variant and the compared version: "Differs from [Default] [Draft]" */
  'changes.from-base-variant.differs-from': 'Wijkt af van',
  /** The label displayed to indicate a document's value is different to its base variant. */
  'changes.from-base-variant.label': 'Gewijzigd ten opzichte van basisvariant',
  /** In the comparison view, the field mark's tooltip chip naming the version the field is compared with: "Differs from [Reference]" */
  'changes.from-reference.reference': 'Referentie',
  /** Image diff: Text shown in tooltip when hovering hotspot that has changed in diff view */
  'changes.image.crop-changed': 'Uitsnede veranderd',
  /** Image diff: Text shown if the previous image asset was deleted (shouldn't theoretically happen) */
  'changes.image.deleted': 'Afbeelding verwijderd',
  /** Image diff: Text shown if the image failed to be loaded when previewing it */
  'changes.image.error-loading-image': 'Fout bij het laden van afbeelding',
  /** Image diff: Text shown in tooltip when hovering hotspot that has changed in diff view */
  'changes.image.hotspot-changed': 'Hotspot veranderd',
  /** Image diff: Fallback title for the meta info section when there is no original filename to use  */
  'changes.image.meta-info-fallback-title': 'Zonder titel',
  /** Image diff: Text shown if no asset has been set for the field (but has metadata changes) */
  'changes.image.no-asset-set': 'Geen afbeelding ingesteld',
  /** Image diff: Text shown when the from/to state has/had no image */
  'changes.image.no-image-placeholder': '(geen afbeelding)',
  /** Label for the "from" value in the change inspector */
  'changes.inspector.from-label': 'Van',
  /** Label for the "meta" (field path, action etc) information in the change inspector */
  'changes.inspector.meta-label': 'Meta',
  /** Label for the "to" value in the change inspector */
  'changes.inspector.to-label': 'Naar',
  /** Loading author of change in the differences tooltip in the review changes pane */
  'changes.loading-author': 'Laden…',
  /** Loading changes in Review Changes Pane */
  'changes.loading-changes': 'Wijzigingen laden…',
  /** Error message shown when the document revision could not be found */
  'changes.missing-since-document-error':
    'We konden de documentrevisie met id: <code>{{revisionId}}</code> waar u naar probeert te vergelijken niet vinden. <Break/> Dit komt waarschijnlijk door het retentiebeleid van uw plan. <Break/> Selecteer een andere <strong>Van</strong> invoer.',
  /** No Changes description in the Review Changes pane */
  'changes.no-changes-description':
    'Bewerk het document of selecteer een oudere versie in de tijdlijn om een lijst van wijzigingen te zien verschijnen in dit paneel.',
  /** No Changes title in the Review Changes pane */
  'changes.no-changes-title': 'Er zijn geen wijzigingen',
  'changes.not-selectable': 'Het is niet mogelijk om deze gebeurtenis te selecteren',
  /** Portable Text diff: An annotation was added */
  'changes.portable-text.annotation_added': 'Annotatie toegevoegd',
  /** Portable Text diff: An annotation was changed */
  'changes.portable-text.annotation_changed': 'Annotatie veranderd',
  /** Portable Text diff: An annotation was removed */
  'changes.portable-text.annotation_removed': 'Annotatie verwijderd',
  /** Portable Text diff: An annotation was left unchanged */
  'changes.portable-text.annotation_unchanged': 'Annotatie ongewijzigd',
  /** Portable Text diff: A block changed from one style to another (eg `normal` to `h1` or similar) */
  'changes.portable-text.block-style-changed':
    'Blokstijl veranderd van "{{fromStyle}}" naar "{{toStyle}}"',
  /** Portable Text diff: Change formatting of text (setting/unsetting marks, eg bold/italic etc) */
  'changes.portable-text.changed-formatting': 'Opmaak gewijzigd',
  /** Portable Text diff: An empty inline object is part of a change */
  'changes.portable-text.empty-inline-object': 'Leeg {{inlineObjectType}}',
  /** Portable Text diff: An empty object is the result of adding/removing an annotation */
  'changes.portable-text.empty-object-annotation': 'Leeg {{annotationType}}',
  /** Portable Text diff: Added a block containing no text (eg empty block) */
  'changes.portable-text.empty-text_added': 'Lege tekst toegevoegd',
  /** Portable Text diff: Changed a block that contained no text (eg empty block) */
  'changes.portable-text.empty-text_changed': 'Lege tekst gewijzigd',
  /** Portable Text diff: Removed a block containing no text (eg empty block) */
  'changes.portable-text.empty-text_removed': 'Lege tekst verwijderd',
  /** Portable Text diff: An inline object was added */
  'changes.portable-text.inline-object_added': 'Inline object toegevoegd',
  /** Portable Text diff: An inline object was changed */
  'changes.portable-text.inline-object_changed': 'Inline object gewijzigd',
  /** Portable Text diff: An inline object was removed */
  'changes.portable-text.inline-object_removed': 'Inline object verwijderd',
  /** Portable Text diff: An inline object was left unchanged */
  'changes.portable-text.inline-object_unchanged': 'Onveranderd inline object',
  /** Portable Text diff: Added a chunk of text */
  'changes.portable-text.text_added': 'Tekst toegevoegd',
  /** Portable Text diff: Removed a chunk of text */
  'changes.portable-text.text_removed': 'Tekst verwijderd',
  /** Portable Text diff: Annotation has an unknown schema type */
  'changes.portable-text.unknown-annotation-schema-type': 'Onbekend schema type',
  /** Portable Text diff: Inline object has an unknown schema type */
  'changes.portable-text.unknown-inline-object-schema-type': 'Onbekend schema type',
  /** Label for when the action of the change was a removal, eg a field was cleared, an array item was removed, an asset was deselected or similar */
  'changes.removed-label': 'Verwijderd',
  /** Same Revision Selected description in the Review Changes pane */
  'changes.same-revision-selected-description':
    'U heeft dezelfde <strong>van</strong> en <strong>naar</strong> revisie geselecteerd, selecteer verschillende revisies om de wijzigingen tussen hen te vergelijken.',
  /** Same Revision Selected title in the Review Changes pane */
  'changes.same-revision-selected-title': 'Zelfde revisie geselecteerd',
  /** Title for the Review Changes pane */
  'changes.title': 'Wijzigingen beoordelen',
  /** Shown above raw JSON diff for document fields that are not defined in the schema */
  'changes.unknown-schema-field.description':
    'Dit veld is niet gedefinieerd in het schema. Waarden worden weergegeven als JSON.',
  /**The title that will be shown in the badge inside the events when the item is a draft */
  'changes.versions.draft': 'Concept',

  /** --- Common components --- */
  /** Tooltip text for context menu buttons */
  'common.context-menu-button.tooltip': 'Toon meer',
  /** Default text for dialog cancel button */
  'common.dialog.cancel-button.text': 'Annuleren',
  /** Default text for dialog confirm button */
  'common.dialog.confirm-button.text': 'Bevestigen',
  /** Default text in shared error text */
  'common.error': 'Fout',
  /** Default text in shared loader text / spinner lockup */
  'common.loading': 'Laden',
  /** The description of the reconnecting toast, explaining why documents can't be edited */
  'common.reconnecting.toast.description':
    'Documenten zijn alleen-lezen totdat de verbinding is hersteld.',
  /** The title of the reconnecting toast */
  'common.reconnecting.toast.title': 'Proberen te verbinden…',

  /** Tooltip when a variant has more than one condition that is not in the configured list. */
  'conditions.mismatch.multiple':
    'Deze variant gebruikt voorwaarden die niet meer zijn geconfigureerd. Bewerk de variant om dit op te lossen.',
  /** Tooltip when a stored condition key is not in the configured list. */
  'conditions.mismatch.unknown-key':
    'De voorwaarde "{{key}}" staat niet in de geconfigureerde lijst. Bewerk de variant om dit op te lossen.',
  /** Tooltip when a stored condition value is not in the configured list for that key. */
  'conditions.mismatch.unknown-value':
    'De waarde "{{value}}" is niet geldig voor "{{key}}". Bewerk de variant om dit op te lossen.',

  /** --- Configuration issues --- */
  /** Default label text on configuration issues button */
  'configuration-issues.button.label': 'Configuratieproblemen',
  /** Tooltip displayed on configuration issues button */
  'configuration-issues.button.tooltip': 'Configuratieproblemen gevonden',

  /** The name of Content Agent, the product. */
  'content-agent': 'Content Agent',

  /** --- Content Variants open beta feedback --- */
  /** The label and tooltip for the icons that open the Content Variants feedback dialog */
  'content-variants.feedback.action': 'Feedback sturen naar Sanity',
  /** The question in the Content Variants feedback dialog that asks how easy the feature is to use */
  'content-variants.feedback.sentiment-label':
    'Hoe gemakkelijk of moeilijk is het om documentversies en -varianten te maken en te beheren?',
  /** The title of the Content Variants feedback dialog */
  'content-variants.feedback.title': 'Deel feedback over versies en varianten met Sanity',

  /** The fallback title for an ordering menu item if no localized titles are provided. */
  'default-menu-item.fallback-title': 'Sorteer op {{title}}',

  /** Title for the default ordering/SortOrder if no orderings are provided and the caption field is found */
  'default-orderings.caption': 'Sorteren op bijschrift',
  /** Title for the default ordering/SortOrder if no orderings are provided and the description field is found */
  'default-orderings.description': 'Sorteren op beschrijving',
  /** Title for the default ordering/SortOrder if no orderings are provided and the header field is found */
  'default-orderings.header': 'Sorteren op koptekst',
  /** Title for the default ordering/SortOrder if no orderings are provided and the heading field is found */
  'default-orderings.heading': 'Sorteren op kop',
  /** Title for the default ordering/SortOrder if no orderings are provided and the label field is found */
  'default-orderings.label': 'Sorteren op label',
  /** Title for the default ordering/SortOrder if no orderings are provided and the name field is found */
  'default-orderings.name': 'Sorteren op naam',
  /** Title for the default ordering/SortOrder if no orderings are provided and the title field is found */
  'default-orderings.title': 'Sorteren op titel',

  /** Toast shown when the command that registers a self-hosted studio is copied */
  'deploy-studio-command.copied': 'Commando gekopieerd',
  /** Button that copies the command that registers a self-hosted studio */
  'deploy-studio-command.copy': 'Commando kopiëren',
  /** Toast shown when the command that registers a self-hosted studio fails to copy */
  'deploy-studio-command.copy-failed': 'Kan het commando niet kopiëren',
  /** Description of the toast shown when the command that registers a self-hosted studio fails to copy */
  'deploy-studio-command.copy-failed.description': 'Selecteer het commando en kopieer het zelf.',

  /** Menu item that opens Studio diagnostics */
  'diagnostics.menu-item': 'Diagnostiek',

  /** Label for action that closes divergence inspector */
  'divergence.action.close.label': 'Sluiten',
  /** Label for action that marks divergence as resolved */
  'divergence.action.markResolved.label': 'Negeren',
  /** Label for action that moves inspector to the next divergence in the document */
  'divergence.action.next.label': 'Volgende',
  /** Label for action that moves inspector to the previous divergence in the document */
  'divergence.action.previous.label': 'Vorige',
  /** Label for action that replaces the node's value in the current version with its latest value in the upstream version */
  'divergence.action.takeFromUpstream.label': 'Kopiëren van basis',
  /** Verb to describe the node's value changed */
  'divergence.effect.changed': 'gewijzigd',
  /** Summary of the change that occurred */
  'divergence.effect.summary': '{{title}} {{effect}} in {{versionName}} versie',
  /** Description of the position of the current divergence being inspected, compared to the total count of divergences */
  'divergence.pagination': undefined, // '{{position}} of {{count}}'
  /** Label for divergence in a single node */
  'divergence.unresolved-divergence_one': 'Onopgeloste wijziging in {{versionName}} versie',
  /** Label for divergences in multiple nodes */
  'divergence.unresolved-divergence_other':
    '{{count}} onopgeloste wijzigingen in {{versionName}} versie',

  /** --- Document inventory --- */
  /** The label for the button that opens the document group inventory */
  'document-group-inventory.action.manage-versions': 'Versies beheren',
  /**
   * The label used in the feedback dialog asking how easy the document group inventory is to use
   * @deprecated no longer in use
   */
  'document-group-inventory.feedback.sentiment-label':
    'Hoe gemakkelijk of moeilijk is de nieuwe versie-inventaris in gebruik?',
  /** The question in the version inventory's feedback dialog in a studio without Content Variants */
  'document-group-inventory.feedback.versions-sentiment-label':
    'Hoe gemakkelijk of moeilijk is het om documentversies te maken en te beheren?',
  /** The title of the version inventory's feedback dialog in a studio without Content Variants */
  'document-group-inventory.feedback.versions-title': 'Deel feedback over versies met Sanity',
  /** The label for the input that filters the variants in the document group inventory */
  'document-group-inventory.filter-string.label': 'Filter {{subject}}',
  /** The title of the document group inventory panel, in its header */
  'document-group-inventory.panel-title': 'Documentinventaris',
  /** The document inventory title (singular) */
  'document-group-inventory.title': undefined, // '{{count}} {{subject}}'
  /** The document inventory title (plural) */
  'document-group-inventory.title_one': '{{count}} {{subject}}',
  /** The document inventory title (plural) */
  'document-group-inventory.title_other': '{{count}} {{subject}}',
  /** The label text that indicates an item in the document group inventory is currently being viewed */
  'document-group-inventory.viewing-item-label': 'bekijken',

  /** --- Document group --- */
  /** The label given to a document group's base variant */
  'document-group.base-variant': 'Alle gebruikers (Standaard)',
  /** The button in the inventory's action bar that clears the selection */
  'document-group.clear-selection': 'Wissen',
  /** The text of the actions that open the variant creation form and confirm the creation */
  'document-group.create-variant': 'Variant aanmaken',
  /**
   * Describes the variant creation form's picker for the version the new variant starts from
   * @deprecated no longer in use
   */
  'document-group.create-variant.base-description': 'Waar het mee begint',
  /**
   * The label of the variant creation form's picker for the version the new variant starts from
   * @deprecated no longer in use
   */
  'document-group.create-variant.base-label': 'Document',
  /** An option of the variant creation form's picker for the version to start from, while Content Variants is switched on: the version's variant and the draft, release or published bundle it is in */
  'document-group.create-variant.base-option': '{{variantName}} · {{bundleName}}',
  /**
   * The default option of the variant creation form's picker for the version to start from, listed first: the version nearest to the picked variant and target, resolved when the version is created
   * @deprecated no longer in use
   */
  'document-group.create-variant.base-option-nearest': 'Dichtstbijzijnde versie',
  /** The text of the button that closes the variant creation form without creating anything */
  'document-group.create-variant.cancel-button.text': 'Annuleren',
  /**
   * The text of the button that creates the variant picked in the variant creation form
   * @deprecated no longer in use: the form's confirm button reads `document-group.create-variant`
   */
  'document-group.create-variant.confirm': 'Variant maken',
  /** The header of the variant creation form. `<DocumentTitle/>` is the title of the document the variant is created for */
  'document-group.create-variant.description': 'Nieuwe variant van <DocumentTitle/>',
  /** Placeholder of the filter input in the variant creation form's pickers */
  'document-group.create-variant.filter-placeholder': 'Zoeken…',
  /** The tooltip of the info button after the "Start from" title in the variant creation form: what the new version copies */
  'document-group.create-variant.form.base-info':
    'Kies een versie om te kopiëren en wijzig dan alleen wat anders moet zijn',
  /** The accessible name of the info button after the "Start from" title in the variant creation form */
  'document-group.create-variant.form.base-info-label': 'Over Beginnen met',
  /** The title of the variant creation form's picker for the version the new variant starts from */
  'document-group.create-variant.form.base-label': 'Beginnen met',
  /** The second line of the Drafts row in the variant creation form's "Add to" picker when the picked variant already has a draft, so Drafts cannot be picked */
  'document-group.create-variant.form.drafts-taken': 'Heeft al een concept',
  /** The second line of the Published row in the variant creation form's "Add to" picker (a workspace with drafts off) when the picked variant is already published, so Published cannot be picked */
  'document-group.create-variant.form.published-taken': 'Al gepubliceerd',
  /** The hint of the variant creation form's picker for the draft or release, shown while nothing is picked */
  'document-group.create-variant.form.target-hint': 'Kies waar het naartoe gaat',
  /** The tooltip of the info button after the "Add to" title in the variant creation form: where the new version goes and when it is published */
  'document-group.create-variant.form.target-info':
    'Het concept of de release waar deze versie deel van gaat uitmaken',
  /** The accessible name of the info button after the "Add to" title in the variant creation form */
  'document-group.create-variant.form.target-info-label': 'Over Toevoegen aan',
  /** The tooltip of the info button after the "Add to" title in a studio with content releases off */
  'document-group.create-variant.form.target-info-no-releases':
    'Het concept waaraan deze versie wordt toegevoegd',
  /** The tooltip of the info button after the "Add to" title in a studio with drafts off, where the new version is published */
  'document-group.create-variant.form.target-info-published':
    'Gepubliceerd, of de release waaraan deze versie wordt toegevoegd',
  /** The tooltip of the info button after the "Add to" title in a studio with drafts and content releases off */
  'document-group.create-variant.form.target-info-published-no-releases':
    'Deze versie is gepubliceerd',
  /** The title of the variant creation form's picker for the draft or release to create the variant in */
  'document-group.create-variant.form.target-label': 'Toevoegen aan',
  /** The hint of the variant creation form's picker for the variant definition, shown while nothing is picked */
  'document-group.create-variant.form.variant-hint': 'Kies wie het ziet',
  /** The tooltip of the info button after the "Variant" title in the variant creation form: who sees the new version */
  'document-group.create-variant.form.variant-info': 'Het publiek voor wie deze versie bedoeld is',
  /** The accessible name of the info button after the "Variant" title in the variant creation form */
  'document-group.create-variant.form.variant-info-label': 'Over Variant',
  /**
   * Describes the variant creation form's picker for the draft or release to create the variant in
   * @deprecated no longer in use
   */
  'document-group.create-variant.target-description': 'Waar het staat',
  /**
   * The label of the variant creation form's picker for the draft or release to create the variant in
   * @deprecated no longer in use
   */
  'document-group.create-variant.target-label': 'Doel',
  /**
   * Describes the variant creation form's picker for the variant definition to create
   * @deprecated no longer in use
   */
  'document-group.create-variant.variant-description': 'Wie deze variant ziet',
  /** The label of the variant creation form's picker for the variant definition to create */
  'document-group.create-variant.variant-label': 'Variant',
  /** The text in the "Cancel" button in the confirm delete dialog that cancels the action */
  'document-group.delete.cancel-button.text': 'Annuleren',
  /** Used in `document-group.delete.cdr-summary.title` */
  'document-group.delete.cdr-summary.document-count_one': '1 document',
  /** Used in `document-group.delete.cdr-summary.title` */
  'document-group.delete.cdr-summary.document-count_other': '{{count}} documenten',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'document-group.delete.cdr-summary.subtitle_one': 'Dataset: {{datasets}}',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'document-group.delete.cdr-summary.subtitle_other': 'Datasets: {{datasets}}',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'document-group.delete.cdr-summary.subtitle_unavailable_one': 'Niet-beschikbare dataset',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'document-group.delete.cdr-summary.subtitle_unavailable_other': 'Niet-beschikbare datasets',
  /** The text that appears in the title `<summary>` that includes the list of CDRs (singular) */
  'document-group.delete.cdr-summary.title_one': '{{documentCount}} in een andere dataset',
  /** The text that appears in the title `<summary>` that includes the list of CDRs (plural) */
  'document-group.delete.cdr-summary.title_other': '{{documentCount}} in {{count}} datasets',
  /** Appears when hovering over the copy button to copy */
  'document-group.delete.cdr-table.copy-id-button.tooltip': 'ID naar klembord kopiëren',
  /** The header for the dataset column in the list of cross-dataset references found */
  'document-group.delete.cdr-table.dataset.label': 'Dataset',
  /** The header for the document ID column in the list of cross-dataset references found */
  'document-group.delete.cdr-table.document-id.label': 'Document ID',
  /** The toast title when the copy button has been clicked but copying failed */
  'document-group.delete.cdr-table.id-copied-toast.title-failed':
    'Kopiëren van document ID mislukt',
  /** The header for the project ID column in the list of cross-dataset references found */
  'document-group.delete.cdr-table.project-id.label': 'Project ID',
  /** The label given to the delete action */
  'document-group.delete.confirm-button.text': 'Verwijderen',
  /** The message shown after deletion fails */
  'document-group.delete.error.message':
    'Er is een fout opgetreden bij het verwijderen van dit document. Dit betekent meestal dat er andere documenten zijn die ernaar verwijzen.',
  /** Shown if there are references to other documents but the user does not have the permission to see the relevant document IDs */
  'document-group.delete.other-reference-count.title_one': '1 andere verwijzing niet weergegeven',
  /** Shown if there are references to other documents but the user does not have the permission to see the relevant document IDs */
  'document-group.delete.other-reference-count.title_other':
    '{{count}} andere verwijzingen niet weergegeven',
  /** Text in the tooltip of this component if hovering over the info icon */
  'document-group.delete.other-reference-count.tooltip':
    'We kunnen geen metadata weergeven voor deze verwijzingen omdat er een toegangstoken ontbreekt voor de gerelateerde datasets.',
  /** Appears when unable to render a document preview in the referring document list */
  'document-group.delete.preview-item.preview-unavailable.subtitle': 'ID: {{documentId}}',
  /** Appears when unable to render a document preview in the referring document list */
  'document-group.delete.preview-item.preview-unavailable.title': 'Voorbeeld niet beschikbaar',
  /** Tells the user the count of how many other referring documents there are before listing them. (singular) */
  'document-group.delete.referring-document-count.text_one':
    '1 document verwijst naar "<DocumentTitle/>"',
  /** Tells the user the count of how many other referring documents there are before listing them. (plural) */
  'document-group.delete.referring-document-count.text_other':
    '{{count}} documenten verwijzen naar "<DocumentTitle/>"',
  /** Describes the list of documents that refer to the one trying to be deleted (delete) */
  'document-group.delete.referring-documents-descriptor.text':
    'Mogelijk kunt u "<DocumentTitle/>" niet verwijderen omdat de volgende documenten ernaar verwijzen:',
  /** Header of the delete dialog. `count` controls pluralization; `subject` is a translated noun (see `document-group.subject.*`) (singular) */
  'document-group.delete.title_one': '{{count}} {{subject}} verwijderen',
  /** Header of the delete dialog. `count` controls pluralization; `subject` is a translated noun (see `document-group.subject.*`) (plural) */
  'document-group.delete.title_other': '{{count}} {{subject}} verwijderen',
  /** The label for the action that clears every selected variant in the document group inventory */
  'document-group.deselect-all': 'Alles deselecteren',
  /** An audience row in the versions flyout, detail: when the audience was last edited, for one that was never published ("edited 2 hr ago") */
  'document-group.flyout.audience.detail.edited': 'bewerkt {{date}}',
  /** An audience row in the versions flyout, detail: the unscheduled release the audience is waiting in, for one that was never published */
  'document-group.flyout.audience.detail.in-release': 'in {{releaseTitle}}',
  /** An audience row in the versions flyout, detail: how many other releases the audience is in (singular) */
  'document-group.flyout.audience.detail.more-releases_one': '+{{count}} release',
  /** An audience row in the versions flyout, detail: how many other releases the audience is in (plural) */
  'document-group.flyout.audience.detail.more-releases_other': '+{{count}} releases',
  /** An audience row in the versions flyout, detail: the release the audience is waiting in has no publish time */
  'document-group.flyout.audience.detail.no-date-set': 'geen datum ingesteld',
  /** An audience row in the versions flyout, detail: the audience also has a draft, which does not go out with the scheduled release */
  'document-group.flyout.audience.detail.unpublished-edits': 'ongepubliceerde wijzigingen',
  /** An audience row in the versions flyout, lead: the audience was never published and goes live for the first time when a scheduled release publishes. `date` is the release's publish time */
  'document-group.flyout.audience.lead.first-publish-scheduled':
    'Eerste publicatie gepland {{date}}',
  /** An audience row in the versions flyout, lead: nothing is live for this audience yet */
  'document-group.flyout.audience.lead.not-published-yet': 'Nog niet gepubliceerd',
  /** An audience row in the versions flyout, lead: published, nothing pending. `date` is a relative time ("3 wk ago") */
  'document-group.flyout.audience.lead.published': 'Gepubliceerd {{date}}',
  /** An audience row in the versions flyout, lead: a draft that is not published yet */
  'document-group.flyout.audience.lead.unpublished-edits': 'Ongepubliceerde wijzigingen',
  /** An audience row in the versions flyout, lead: what is published changes when a scheduled release publishes. `date` is the release's publish time */
  'document-group.flyout.audience.lead.update-scheduled': 'Update gepland {{date}}',
  /** An audience row in the versions flyout, lead: a published audience has an update in a release with no publish time */
  'document-group.flyout.audience.lead.update-waiting': 'Update wacht in {{releaseTitle}}',
  /** An audience row in the versions flyout, lead: a scheduled release with this audience in it has gone out. `date` is a relative time ("2 hr ago") */
  'document-group.flyout.audience.lead.updated': 'Bijgewerkt {{date}}',
  /** Tooltip and accessible name of the avatars on a row of the versions flyout: one person is editing that audience */
  'document-group.flyout.avatars.one': '{{displayName}} is aan het bewerken',
  /** Tooltip and accessible name of the avatars on a row of the versions flyout: more than one person is editing that audience. `count` is the number of other people (singular) */
  'document-group.flyout.avatars.other_one':
    '{{displayName}} en {{count}} andere zijn aan het bewerken',
  /** Tooltip and accessible name of the avatars on a row of the versions flyout: more than one person is editing that audience. `count` is the number of other people (plural) */
  'document-group.flyout.avatars.other_other':
    '{{displayName}} en {{count}} anderen zijn aan het bewerken',
  /** The count at the end of the versions flyout's last row, when the flyout lists only its first audiences: how many it does not show */
  'document-group.flyout.footer.hidden-count': undefined, // '+{{count}}'
  /** The accessible name of that count (singular) */
  'document-group.flyout.footer.hidden-count.aria-label_one': '{{count}} meer',
  /** The accessible name of that count (plural) */
  'document-group.flyout.footer.hidden-count.aria-label_other': '{{count}} meer',
  /** The last row of the versions flyout on a document list row, when the inventory has more than the flyout shows: opens the document group inventory */
  'document-group.flyout.manage-all-versions': 'Alle versies beheren',
  /** Accessible name of the versions flyout on a document list row */
  'document-group.flyout.title': 'Versies',
  /** Accessible summary of a search result's or reference preview's status marks, while the document group inventory is enabled (one version) */
  'document-group.marks.label_one': '{{count}} versie',
  /** Accessible summary of a search result's or reference preview's status marks, while the document group inventory is enabled (several versions) */
  'document-group.marks.label_other': '{{count}} versies',
  /** The action in the header of a scheduled release's set in the inventory: opens a dialog that unschedules the release */
  'document-group.release.unschedule.action': 'Planning opheffen',
  /** The confirm button of that dialog */
  'document-group.release.unschedule.confirm': 'Planning van release opheffen',
  /** The text of that dialog: unscheduling acts on every document in the release */
  'document-group.release.unschedule.description':
    'Alle documenten in deze release worden niet meer gepland, niet alleen dit document. Je kunt de release opnieuw plannen vanuit Releases.',
  /** The toast when unscheduling a release from the inventory fails. `title` is the release's title */
  'document-group.release.unschedule.error': 'Kon de planning van {{title}} niet opheffen',
  /** The title of the dialog that unschedules a release from the inventory. `title` is the release's title */
  'document-group.release.unschedule.title': 'Planning van {{title}} opheffen?',
  /** The tooltip of that action */
  'document-group.release.unschedule.tooltip':
    'Hef de planning van de release op zodat de versies kunnen worden gewijzigd',
  /** The action in the header of a scheduled draft's set in the inventory: opens a dialog that pauses its schedule, as Studio calls unscheduling a scheduled draft */
  'document-group.scheduled-draft.pause.action': 'Pauzeren',
  /** The confirm button of that dialog */
  'document-group.scheduled-draft.pause.confirm': 'Planning pauzeren',
  /** The text of that dialog: only this document is affected, and the publish date is kept */
  'document-group.scheduled-draft.pause.description':
    'Dit document wordt niet meer gepland. De publicatiedatum blijft bewaard, zodat je het opnieuw kunt plannen vanuit Geplande concepten.',
  /** The toast when pausing a scheduled draft from the inventory fails */
  'document-group.scheduled-draft.pause.error': 'Kon de geplande publicatie niet pauzeren',
  /** The title of the dialog that pauses a scheduled draft from the inventory */
  'document-group.scheduled-draft.pause.title': 'De geplande publicatie pauzeren?',
  /** The tooltip of that action */
  'document-group.scheduled-draft.pause.tooltip':
    'Pauzeer de planning zodat dit document kan worden gewijzigd',
  /** The action in the header of a paused scheduled draft's set in the inventory: opens the schedule dialog to schedule it again */
  'document-group.scheduled-draft.schedule.action': 'Plannen',
  /** The toast when scheduling a paused scheduled draft from the inventory fails */
  'document-group.scheduled-draft.schedule.error': 'Kon de publicatie niet plannen',
  /** The tooltip of that action */
  'document-group.scheduled-draft.schedule.tooltip': 'Plan dit document om opnieuw te publiceren',
  /** The tooltip of that action while the version has validation errors, which keep it from being scheduled */
  'document-group.scheduled-draft.schedule.validation-errors':
    'Los de validatiefouten in deze versie op voordat je het inplant',
  /** The number of variants currently selected in the document group inventory */
  /** Accessible name of a group checkbox in the document group inventory, which selects every version in the group */
  'document-group.select-group': 'Alles selecteren in {{name}}',
  /** Accessible name of a version's checkbox in the document group inventory */
  'document-group.select-version': 'Selecteer {{name}}',
  /** Why a version in a scheduled draft (a release of one document) cannot be selected for deletion in the document group inventory */
  'document-group.select.blocked.scheduled-draft':
    'Gepland om te publiceren · pauzeer de planning om deze versie te wijzigen',
  /** The tooltip on the lock of a set header whose scheduled draft is scheduled, so none of its versions can be selected */
  'document-group.select.blocked.scheduled-draft-group':
    'Gepland om te publiceren · pauzeer de planning om deze versies te wijzigen',
  /** Why a version in a scheduled release cannot be selected for deletion in the document group inventory */
  'document-group.select.blocked.scheduled-release':
    'Gepland · annuleer de planning van de release om deze versie te wijzigen',
  /** The tooltip on the lock of a set header whose release is scheduled, so none of its versions can be selected */
  'document-group.select.blocked.scheduled-release-group':
    'Gepland · annuleer de planning van de release om deze versies te wijzigen',
  /**
   * The second line of a set header in the document group inventory when none of its versions can be selected because its release is scheduled. Short, so it fits the narrow panel; the checkbox's tooltip has the full reason
   * @deprecated no longer in use
   */
  'document-group.select.blocked.scheduled-release-note': 'Gepland, dus niet te wijzigen',
  /** The number of variants currently selected in the document group inventory */
  'document-group.selected-count': undefined, // '{{count}} selected'
  /** Last line of the document versions popover, counting the versions it does not list (singular) */
  'document-group.status.more_one': 'en nog {{count}} versie',
  /** Last line of the document versions popover, counting the versions it does not list (plural) */
  'document-group.status.more_other': 'en nog {{count}} versies',
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (singular) */
  'document-group.subject.variant_one': 'variant',
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (plural) */
  'document-group.subject.variant_other': 'varianten',
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (singular) */
  'document-group.subject.version_one': 'versie',
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (plural) */
  'document-group.subject.version_other': 'versies',
  /** A version that was never published: its status line, with `status` the usual edited text, followed by a note */
  'document-group.version.not-published-yet': '{{status}} · nog niet gepubliceerd',
  /**
   * The second line of the inventory's ghost row: in Drafts, the open audience has no draft yet, and
   * the first edit in the form creates it
   */
  'document-group.version.pending-draft': 'Nog niet aangemaakt',
  /** The tooltip on the inventory's ghost row, which says how its draft gets created */
  'document-group.version.pending-draft.tooltip':
    'Bewerk het formulier om dit concept aan te maken',
  /** Accessible name of the avatars on a version row in the document group inventory, naming the people who have that version open (singular) */
  'document-group.version.presence_one': '{{names}} heeft deze versie geopend',
  /** Accessible name of the avatars on a version row in the document group inventory, naming the people who have that version open (plural) */
  'document-group.version.presence_other': '{{names}} hebben deze versie geopend',
  /** The label text that indicates a version in the document group is served for the selected perspective and variant */
  'document-group.version.served': 'Geserveerd',
  /** The label text that indicates a base version in the document group is served because the selected variant has no version */
  'document-group.version.served-instead': 'In plaats daarvan geserveerd',
  /** The tooltip for the badges that indicate which version in the document group is served for the selected perspective and variant */
  'document-group.version.served.tooltip':
    'Een bezoeker die overeenkomt met de geselecteerde perspective ziet deze versie.',

  /** Label to show in the document footer indicating the creation date of the document */
  'document-status.created': 'Gemaakt op {{date}}',
  /** Label to show in the document status indicating the date of the status */
  'document-status.date': '{{date}}',
  /** Label to show in the document footer indicating the last edited date of the document */
  'document-status.edited': 'Bewerkt {{date}}',
  /** Label to show in the document footer status line when a document was last published */
  'document-status.last-published': 'Laatst gepubliceerd',
  /** Label to show in the document footer indicating the document is not published*/
  'document-status.not-published': 'Niet gepubliceerd',
  /** Label to show in the document footer indicating the published date of the document */
  'document-status.published': 'Gepubliceerd {{date}}',
  /** Label to show in document versions status for a published (non-live-edit) document */
  'document-status.published-at': 'Gepubliceerd op {{date}}',
  /** Label to show in the document footer indicating the revision from date of the document */
  'document-status.revision-from': 'Revisie van <em>{{date}}</em>',
  /** Label to show in the document footer indicating that the revision was not found */
  'document-status.revision-not-found': 'Revisie niet gevonden',
  /** Accessible label of the outline diamond on a document list row: the document has no version for the selected variant, so its status marks describe the Default version. `variant` is the variant's title */
  'document-status.variant-mark.no-version': 'Geen {{variant}}-versie, Default wordt getoond',
  /** Accessible label of the filled diamond on a document list row: the status marks describe the document's version for the selected variant. `variant` is the variant's title */
  'document-status.variant-mark.version': '{{variant}}-versie',

  /** Toast description shown when saving changes is taking longer than expected */
  'document-store.slow-commit.description': 'Uw wijzigingen worden nog opgeslagen.',
  /** Toast title shown when saving changes is taking longer than expected */
  'document-store.slow-commit.title': 'Opslaan duurt langer dan verwacht',

  /**
   * Toast description shown when a document's initial value could not be
   * resolved. Includes the underlying error message.
   */
  'document.initial-value.error.description':
    'Het document is geopend met een lege waarde. {{errorMessage}}',
  /** Toast title shown when a document's initial value could not be resolved */
  'document.initial-value.error.title': 'Kan beginwaarde niet bepalen',
  /** Label to indicate that a document type was not found */
  'document.type.not-found': 'Documenttype "{{type}}" niet gevonden',

  /** Error message shown when an action cannot be performed */
  'errors.unable-to-perform-action': 'Niet in staat om deze actie uit te voeren',

  /** The value of the <code>_key</code> property must be a unique string. */
  'form.error.duplicate-keys-alert.details.additional-description':
    'De waarde van de <code>_key</code> eigenschap moet een unieke string zijn.',
  /** This usually happens when items are created using an API client, and the <code>_key</code> property of each elements has been generated non-uniquely. */
  'form.error.duplicate-keys-alert.details.description':
    'Dit gebeurt meestal wanneer items worden gecreëerd met behulp van een API-client, en de <code>_key</code> eigenschap van elk element is gegenereerd op een niet-unieke manier.',
  /** Developer info */
  'form.error.duplicate-keys-alert.details.title': 'Informatie voor ontwikkelaars',
  /** Generate unique keys */
  'form.error.duplicate-keys-alert.generate-button.text': 'Genereer unieke sleutels',
  /** Several items in this list share the same identifier (key). Every item must have an unique identifier. */
  'form.error.duplicate-keys-alert.summary':
    'Verschillende items in deze lijst delen dezelfde identificator (sleutel). Elk item moet een unieke identificator hebben.',
  /** Non-unique keys */
  'form.error.duplicate-keys-alert.title': 'Niet-unieke sleutels',
  /** Error text shown when a field with a given name cannot be found in the schema or is conditionally hidden but explicitly told to render  */
  'form.error.field-not-found':
    'Veld "{{fieldName}}" niet gevonden onder leden – controleer of het is gedefinieerd in het schema en dat het niet conditioneel verborgen is.',
  /** Add missing keys */
  'form.error.missing-keys-alert.add-button.text': 'Ontbrekende sleutels toevoegen',
  /** The value of the <code>_key</code> property must be a unique string. */
  'form.error.missing-keys-alert.details.additional-description':
    'De waarde van de <code>_key</code> eigenschap moet een unieke string zijn.',
  /** This usually happens when items are created using an API client, and the <code>_key</code> property has not been included. */
  'form.error.missing-keys-alert.details.description':
    'Dit gebeurt meestal wanneer items worden gemaakt met behulp van een API-client, en de <code>_key</code> eigenschap niet is opgenomen.',
  /** Developer info */
  'form.error.missing-keys-alert.details.title': 'Informatie voor ontwikkelaars',
  /** Some items in the list are missing their keys. This must be fixed in order to edit the list. */
  'form.error.missing-keys-alert.summary':
    'Sommige items in de lijst missen hun sleutels. Dit moet worden opgelost om de lijst te kunnen bewerken.',
  /** Missing keys */
  'form.error.missing-keys-alert.title': 'Ontbrekende sleutels',
  /** This usually happens when items are created using an API client, or when a custom input component has added invalid data to the list. */
  'form.error.mixed-array-alert.details.description':
    'Dit gebeurt meestal wanneer items worden gemaakt met behulp van een API-client, of wanneer een aangepast invoerelement ongeldige gegevens aan de lijst heeft toegevoegd.',
  /** Developer info */
  'form.error.mixed-array-alert.details.title': 'Informatie voor ontwikkelaars',
  /**  Remove non-object values */
  'form.error.mixed-array-alert.remove-button.text': 'Verwijder niet-objectwaarden',
  /** Some items in this list are not objects. This must be fixed in order to edit the list. */
  'form.error.mixed-array-alert.summary':
    'Sommige items in deze lijst zijn geen objecten. Dit moet worden opgelost om de lijst te kunnen bewerken.',
  /** Invalid list values */
  'form.error.mixed-array-alert.title': 'Ongeldige lijstwaarden',
  /** Error text shown when form is unable to find an array item at a given indexed path */
  'form.error.no-array-item-at-index':
    'Geen array-item op index <code>{{index}}</code> gevonden op pad <code>{{path}}</code>',
  /** Error text shown when form is unable to find an array item at a given keyed path */
  'form.error.no-array-item-at-key':
    'Geen array-item met `_key` <code>"{{key}}"</code> gevonden op pad <code>{{path}}</code>',
  /** The title above the error call stack output related to the crash */
  'form.error.unhandled-runtime-error.call-stack.title': 'Call Stack:',
  /** The title above the error component stack provided by React's underlying ErrorBoundary component */
  'form.error.unhandled-runtime-error.component-stack.title': 'Component Stack:',
  /** The error message for the unhandled error that crashed the Input component during render */
  'form.error.unhandled-runtime-error.error-message': 'Fout: {{message}}',
  /** The title for the error card rendered inside a field in place of a crashing input */
  'form.error.unhandled-runtime-error.title': 'Onafgehandelde Runtime Fout',
  /** Tooltip / accessible label for the field actions overflow menu button */
  'form.field.actions-menu.title': 'Veldacties',
  /** Form field deprecated label */
  'form.field.deprecated-label': 'verouderd',
  /** Fallback title shown above field if it has no defined title */
  'form.field.untitled-field-label': 'Zonder titel',
  /** Accessibility label for the icon that indicates the field has a validation error */
  'form.validation.has-error-aria-label': 'Heeft een fout',
  /** Accessibility label for the icon that indicates the field has validation information */
  'form.validation.has-info-aria-label': 'Heeft informatie',
  /** Accessibility label for the icon that indicates the field has a validation warning */
  'form.validation.has-warning-aria-label': 'Heeft een waarschuwing',
  /** Text shown when summarizing validation information, when the field has one or more errors */
  'form.validation.summary.errors-count_one': '{{count}} fout',
  'form.validation.summary.errors-count_other': '{{count}} fouten',
  /** Text shown when summarizing validation information, when the field has one or more warnings */
  'form.validation.summary.warnings-count_one': '{{count}} waarschuwing',
  'form.validation.summary.warnings-count_other': '{{count}} waarschuwingen',

  /** Tooltip for free trial navbar button indicating remaining days */
  'free-trial.tooltip.days-count_one': '{{count}} dag over in proefperiode',
  'free-trial.tooltip.days-count_other': '{{count}} dagen over in proefperiode',
  /** Tooltip for free trial navbar button, once trial has ended */
  'free-trial.tooltip.trial-finished': 'Upgrade uw project',

  /**
   * Label for "contact sales" call to action
   * These are titles for fallback links in the event the help & resources endpoint isn't able to be fetched
   */
  'help-resources.action.contact-sales': 'Contact opnemen met verkoop',
  /**
   * Label for "help and support" call to action
   * These are titles for fallback links in the event the help & resources endpoint isn't able to be fetched
   */
  'help-resources.action.help-and-support': 'Hulp en ondersteuning',
  /**
   * Label for "join our community" call to action
   * These are titles for fallback links in the event the help & resources endpoint isn't able to be fetched
   */
  'help-resources.action.join-our-community': 'Word lid van onze gemeenschap',
  /** Information for what the latest sanity version is */
  'help-resources.latest-sanity-version': 'De nieuwste versie is {{latestVersion}}',
  /** Text for link to register a studio */
  'help-resources.register-studio': 'Registreer studio',
  /** Explains the command in the dialog that "Register studio" opens */
  'help-resources.register-studio-dialog.description':
    'Voer deze opdracht uit vanuit de projectmap van de studio. Het registreert de studio bij je project, voegt deze toe aan Dashboard en deployt het schema.',
  /** Link to the docs from the dialog that "Register studio" opens */
  'help-resources.register-studio-dialog.learn-more': "Meer over het registreren van studio's",
  /** Title of the dialog that "Register studio" opens */
  'help-resources.register-studio-dialog.title': 'Registreer deze studio',
  /** Name of the sanity studio */
  'help-resources.studio': 'Sanity Studio',
  /** Menu item for registered studios (i.e. copies app id) */
  'help-resources.studio-app-id': 'App id',
  /** Menu item for reloading Studio to update */
  'help-resources.studio-auto-update-now': 'Herlaad om bij te werken naar v{{newVersion}}',
  /** Information for what studio version the current studio is running */
  'help-resources.studio-version': 'Sanity Studio versie {{studioVersion}}',
  /** Subtitle for the studio version menu item when the running or pinned version is deprecated */
  'help-resources.studio-version-deprecated': 'v{{version}} is verouderd',
  /** Title for help and resources menus */
  'help-resources.title': 'Hulp en bronnen',
  /** Label for studio's which are up to date */
  'help-resources.up-to-date': 'Up-to-date',
  /** Version text */
  'help-resources.version': 'v{{version}}',

  /** Accessibility label for the close button of the incoming references inspector */
  'incoming-references.close-button-aria-label': 'Inkomende verwijzingen sluiten',
  /**Incoming references inspector title */
  'incoming-references.title': 'Inkomende referenties',

  /** Text for button to cancel an ongoing upload */
  'input.files.common.cancel-upload': 'Annuleren',
  /** Text for menuitem upload button default asset source */
  'input.files.common.upload-placeholder.file-input-button.default-source.badge': 'Standaard',
  /** Text for file input button in upload placeholder */
  'input.files.common.upload-placeholder.file-input-button.text': 'Uploaden',
  /** Uploading <FileName/> */
  'input.files.common.upload-progress': 'Uploaden <FileName/>',
  /** The referenced document cannot be opened, because the URL failed to be resolved */
  'input.reference.document-cannot-be-opened.failed-to-resolve-url':
    'Dit document kan niet worden geopend (URL naar Studio kan niet worden opgelost)',

  /** Label for adding item after a specific array item */
  'inputs.array.action.add-after': 'Voeg item toe na',
  /** Label for adding item before a specific array item */
  'inputs.array.action.add-before': 'Voeg item toe voor',
  /** Label for adding array item action when the schema allows for only one schema type */
  'inputs.array.action.add-item': 'Voeg item toe',
  /**
   * Label for adding one array item action when the schema allows for multiple schema types,
   * eg. will prompt the user to select a type once triggered
   */
  'inputs.array.action.add-item-select-type': 'Voeg item toe...',
  /** Label for copying an array item  */
  'inputs.array.action.copy': 'Kopiëren',
  /** Array drag handle button tooltip */
  'inputs.array.action.drag.tooltip': 'Slepen om te herschikken',
  /** Label for duplicating an array item  */
  'inputs.array.action.duplicate': 'Dupliceren',
  /** Label for editing the item of a specific type, eg "Edit Person" */
  'inputs.array.action.edit': 'Bewerk {{itemTypeTitle}}',
  /** Tooltip text explaining why adding items is disabled when array max is reached */
  'inputs.array.action.max-reached': 'Maximum aantal items bereikt',
  /** Label for removing an array item action  */
  'inputs.array.action.remove': 'Verwijderen',
  /** Label for removing action when an array item has an error  */
  'inputs.array.action.remove-invalid-item': 'Verwijderen',
  /** Label for expanding a collapsed array to show every item */
  'inputs.array.action.show-all-items_one': '1 item tonen',
  /** Label for expanding a collapsed array to show every item */
  'inputs.array.action.show-all-items_other': 'Alle {{count}} items tonen',
  /** Label for collapsing an expanded array back to a limited number of items */
  'inputs.array.action.show-fewer-items': 'Minder items tonen',
  /** Label for viewing the item of a specific type, eg "View Person" */
  'inputs.array.action.view': 'Bekijk {{itemTypeTitle}}',
  /** Error description for the array item tooltip that explains that the current item can still be moved or deleted but not edited since the schema definition is not found */
  'inputs.array.error.can-delete-but-no-edit-description':
    'U kunt dit item nog steeds verplaatsen of verwijderen, maar het kan niet worden bewerkt omdat de schema-definitie voor het type nergens te vinden is.',
  /** Error description for toast when array could not resolve the initial value */
  'inputs.array.error.cannot-resolve-initial-value-description':
    'Kan de beginwaarde niet bepalen voor type: {{schemaTypeTitle}}: {{errorMessage}}.',
  /** Error label for toast when array could not resolve the initial value */
  'inputs.array.error.cannot-resolve-initial-value-title':
    'Kan de initiële waarde voor type niet oplossen: {{schemaTypeTitle}}: {{errorMessage}}.',
  /** Error label for toast when trying to upload one array item of a type that cannot be converted to array */
  'inputs.array.error.cannot-upload-unable-to-convert_one':
    'Het volgende item kan niet worden geüpload omdat er geen bekende conversie is van contenttype naar array-item:',
  /** Error label for toast when trying to upload multiple array items of a type that cannot be converted to array */
  'inputs.array.error.cannot-upload-unable-to-convert_other':
    'De volgende items kunnen niet worden geüpload omdat er geen bekende conversie is van contenttypes naar array-item:',
  /** Error description for the array item tooltip that explains that the current type item is not valid for the list  */
  'inputs.array.error.current-schema-not-declare-description':
    'Het huidige schema verklaart items van type <code>{{typeName}}</code> niet als geldig voor deze lijst. Dit kan betekenen dat het type is verwijderd als een geldig itemtype, of dat iemand anders het heeft toegevoegd aan hun eigen lokale schema dat nog niet is uitgerold.',
  /** Error description to show how the item is being represented in the json format */
  'inputs.array.error.json-representation-description': 'JSON-representatie van dit item:',
  /** Error description for the array item tooltip that explains what the error means with more context */
  'inputs.array.error.type-is-incompatible-prompt':
    'Item van type <code>{{typeName}}</code> niet geldig voor deze lijst',
  /** Error title for when an item type within an array input is incompatible, used in the tooltip */
  'inputs.array.error.type-is-incompatible-title': 'Waarom gebeurt dit?',
  /** Error label for unexpected errors in the Array Input */
  'inputs.array.error.unexpected-error': 'Onverwachte fout: {{error}}',
  /** Label for the array insert menu all items filter  */
  'inputs.array.insert-menu.filter.all-items': 'Alles',
  /** Label for when the array insert menu search shows no items */
  'inputs.array.insert-menu.search.no-results': 'Geen items gevonden',
  /** Placeholder for the array insert menu search field */
  'inputs.array.insert-menu.search.placeholder': 'Zoeken',
  /** Tooltip for the array insert menu grid view toggle */
  'inputs.array.insert-menu.toggle-grid-view.tooltip': 'Rasterweergave wisselen',
  /** Tooltip for the array insert menu list view toggle */
  'inputs.array.insert-menu.toggle-list-view.tooltip': 'Lijstweergave wisselen',
  /** Label for when the array input doesn't have any items */
  'inputs.array.no-items-label': 'Geen items',
  /** Label for read only array fields */
  'inputs.array.read-only-label': 'Dit veld is alleen-lezen',
  /** Label for when the array input is resolving the initial value for the item */
  'inputs.array.resolving-initial-value': 'Initiële waarde oplossen…',
  /** Tooltip content when boolean input is disabled */
  'inputs.boolean.disabled': 'Uitgeschakeld',
  /** Warning label when selected datetime is in the past */
  'inputs.dateTime.past-date-warning': 'Selecteer een datum in de toekomst.',
  /** Placeholder value for datetime input */
  'inputs.datetime.placeholder': 'bijv. {{example}}',
  /** Acessibility label for button to open file options menu */
  'inputs.file.actions-menu.file-options.aria-label': 'Bestandsopties menu openen',
  /** Unknown member kind: `{{kind}}` */
  'inputs.file.error.unknown-member-kind': 'Onbekend lidtype: {{kind}}',
  /** The value of this field is not a valid file. Resetting this field will let you choose a new file. */
  'inputs.file.invalid-file-warning.description':
    'De waarde van dit veld is geen geldig bestand. Dit veld resetten laat u een nieuw bestand kiezen.',
  /** Reset value */
  'inputs.file.invalid-file-warning.reset-button.text': 'Waarde resetten',
  /** Invalid file value */
  'inputs.file.invalid-file-warning.title': 'Ongeldige bestandswaarde',
  /** The upload could not be completed at this time. */
  'inputs.file.upload-failed.description': 'De upload kon op dit moment niet worden voltooid.',
  /** Upload failed */
  'inputs.file.upload-failed.title': 'Upload mislukt',
  /** Private access policy badge label */
  'inputs.files.common.access-policy.private.label': 'Privé asset',
  /** Private access policy badge tooltip */
  'inputs.files.common.access-policy.private.tooltip': "CDN-toegang beperkt tot ondertekende URL's",
  /** Clear field */
  'inputs.files.common.actions-menu.clear-field.label': 'Veld wissen',
  /** Copy URL */
  'inputs.files.common.actions-menu.copy-url.label': 'URL kopiëren',
  /** Download */
  'inputs.files.common.actions-menu.download.label': 'Downloaden',
  /** The URL is copied to the clipboard */
  'inputs.files.common.actions-menu.notification.url-copied':
    'De URL is naar het klembord gekopieerd',
  /** Open in source */
  'inputs.files.common.actions-menu.open-in-source.label': 'Open in {{sourceName}}',
  /** Replace */
  'inputs.files.common.actions-menu.replace.label': 'Vervangen',
  /** Upload */
  'inputs.files.common.actions-menu.upload.label': 'Uploaden',
  /** Drop to upload */
  'inputs.files.common.drop-message.drop-to-upload': 'Loslaten om te uploaden',
  /** Drop to upload `{{count}}` file */
  'inputs.files.common.drop-message.drop-to-upload-multi_one':
    'Loslaten om {{count}} bestand te uploaden',
  /** Drop to upload `{{count}}` files */
  'inputs.files.common.drop-message.drop-to-upload-multi_other':
    'Loslaten om {{count}} bestanden te uploaden',
  /** Can't upload this file here */
  'inputs.files.common.drop-message.drop-to-upload.no-accepted-file-message_one':
    'Dit bestand kan hier niet geüpload worden',
  /** Can't upload any of these files here */
  'inputs.files.common.drop-message.drop-to-upload.no-accepted-file-message_other':
    'Geen van deze bestanden kan hier geüpload worden',
  /** `{{count}}` file can't be uploaded here */
  'inputs.files.common.drop-message.drop-to-upload.rejected-file-message_one':
    '{{count}} bestand kan hier niet geüpload worden',
  /** `{{count}}` files can't be uploaded here */
  'inputs.files.common.drop-message.drop-to-upload.rejected-file-message_other':
    '{{count}} bestanden kunnen hier niet geüpload worden',
  /** Cannot upload `{{count}}` files */
  'inputs.files.common.placeholder.cannot-upload-some-files_one': 'Kan bestand niet uploaden',
  'inputs.files.common.placeholder.cannot-upload-some-files_other':
    'Kan {{count}} bestanden niet uploaden',
  /** Drag or paste type here */
  'inputs.files.common.placeholder.drag-or-paste-to-upload_file': 'Sleep of plak bestand hier',
  /** Drag or paste image here */
  'inputs.files.common.placeholder.drag-or-paste-to-upload_image': 'Sleep of plak afbeelding hier',
  /** Drop to upload file */
  'inputs.files.common.placeholder.drop-to-upload_file': 'Laat vallen om bestand te uploaden',
  /** Drop to upload image */
  'inputs.files.common.placeholder.drop-to-upload_image': 'Laat vallen om afbeelding te uploaden',
  /** Read only */
  'inputs.files.common.placeholder.read-only': 'Alleen-lezen',
  /** Select asset source destination for files to upload */
  'inputs.files.common.placeholder.select-asset-source-upload-destination':
    'Upload bestanden naar:',
  /** Can't upload files here */
  'inputs.files.common.placeholder.upload-not-supported': 'Kan hier geen bestanden uploaden',
  /** Clear upload */
  'inputs.files.common.stale-upload-warning.clear': 'Upload wissen',
  /** An upload has made no progress for at least `{{staleThresholdMinutes}}` minutes and likely got interrupted. You can safely clear the incomplete upload and try uploading again. */
  'inputs.files.common.stale-upload-warning.description':
    'Een upload heeft ten minste {{staleThresholdMinutes}} minuten geen voortgang gemaakt en is waarschijnlijk onderbroken. U kunt de onvolledige upload veilig wissen en opnieuw proberen te uploaden.',
  /** Incomplete upload */
  'inputs.files.common.stale-upload-warning.title': 'Onvolledige upload',
  /** Select file */
  'inputs.files.select-dialog.title': 'Selecteer bestand voor "{{targetTitle}}"',
  /** Tooltip text for action to crop image */
  'inputs.image.actions-menu.crop-image-tooltip': 'Afbeelding bijsnijden',
  /** Accessibility label for button to open image edit dialog */
  'inputs.image.actions-menu.edit-details.aria-label':
    'Dialoogvenster voor het bewerken van afbeeldingen openen',
  /** Accessibility label for button to open image options menu */
  'inputs.image.actions-menu.options.aria-label': 'Menu met afbeeldingsopties openen',
  /** Cannot upload this file here */
  'inputs.image.drag-overlay.cannot-upload-here': 'Kan dit bestand hier niet uploaden',
  /** Drop image to upload */
  'inputs.image.drag-overlay.drop-to-upload-image': 'Laat afbeelding vallen om te uploaden',
  /** This field is read only */
  'inputs.image.drag-overlay.this-field-is-read-only': 'Dit veld is alleen-lezen',
  /** Image could not be loaded due to possible access restrictions */
  'inputs.image.error.possible-access-restriction':
    'Kon afbeelding niet laden. Dit kan te wijten zijn aan toegangsbeperkingen.',
  /** Unknown member kind: `{{kind}}` */
  'inputs.image.error.unknown-member-kind': 'Onbekend lidtype: {{kind}}',
  /** Edit hotspot and crop */
  'inputs.image.hotspot-dialog.title': 'Hotspot en uitsnede bewerken',
  /** The value of this field is not a valid image. Resetting this field will let you choose a new image. */
  'inputs.image.invalid-image-warning.description':
    'De waarde van dit veld is geen geldige afbeelding. Dit veld resetten zal u toestaan een nieuwe afbeelding te kiezen.',
  /** Reset value */
  'inputs.image.invalid-image-warning.reset-button.text': 'Waarde resetten',
  /** Invalid image value */
  'inputs.image.invalid-image-warning.title': 'Ongeldige afbeeldingswaarde',
  /** Preview of uploaded image */
  'inputs.image.preview-uploaded-image': 'Voorbeeld van geüploade afbeelding',
  /** Select image */
  'inputs.image.select-dialog.title': 'Selecteer afbeelding voor "{{targetTitle}}"',
  /** The upload could not be completed at this time. */
  'inputs.image.upload-error.description': 'De upload kon op dit moment niet worden voltooid.',
  /** Upload failed */
  'inputs.image.upload-error.title': 'Upload mislukt',
  /** Adjust the rectangle to crop image. Adjust the circle to specify the area that should always be visible. */
  'inputs.imagetool.description':
    'Pas het rechthoek aan om de afbeelding bij te snijden. Pas de cirkel aan om het gebied aan te geven dat altijd zichtbaar moet zijn.',
  /** Error: `{{errorMessage}}` */
  'inputs.imagetool.load-error': 'Fout: {{errorMessage}}',
  /** Hotspot & Crop */
  'inputs.imagetool.title': 'Hotspot & Crop',
  /** Warnings displayed to developers when using the crop/hotspot tool on vector images, notifying them that crops/hotspot are not respected when serving the image in vector format. For the crop/hotspot to apply, images must be served in a raster format such as JPG or PNG, by appending eg `fm=jpg` to the image url, or calling `format('jpg')` if using `@sanity/image-url` */
  'inputs.imagetool.vector-warning.developer-info':
    "De Asset Pipeline ondersteunt geen hotspot en crop voor vectorformaten. Om hotspot & crop te gebruiken, zet de afbeelding om naar een van de ondersteunde rasterformaten. Bijvoorbeeld: <code>fm=jpg</code> in combinatie met de <ImageUrlDocumentationLink>afbeeldings-URL</ImageUrlDocumentationLink> of gebruik <code>.format('png')</code> in combinatie met <ImageUrlPackageDocumentationLink>@sanity/image-url</ImageUrlPackageDocumentationLink>.",
  /** See developer info */
  'inputs.imagetool.vector-warning.expand-developer-info': 'Zie ontwikkelaarsinformatie',
  /** Gotcha: Serving vector images with hotspot and crop from the Sanity Image API */
  'inputs.imagetool.vector-warning.title':
    'Waarschuwing: Hotspot en crop worden mogelijk niet toegepast op deze afbeelding waar deze wordt gepresenteerd.',
  /** Convert to `{{targetType}}` */
  'inputs.invalid-value.convert-button.text': 'Converteren naar <code>{{targetType}}</code>',
  /** The current value (<code>`{{actualType}}`</code>) */
  'inputs.invalid-value.current-type': 'De huidige waarde (<code>{{actualType}}</code>)',
  /** The property value is stored as a value type that does not match the expected type. */
  'inputs.invalid-value.description':
    'De eigenschapswaarde is opgeslagen als een waarde type dat niet overeenkomt met het verwachte type.',
  /** The value of this property must be of type <code>`{{validType}}`</code> according to the schema. */
  'inputs.invalid-value.details.description':
    'De waarde van deze eigenschap moet van het type <code>{{validType}}</code> zijn volgens het schema.',
  /** Only the following types are valid here according to schema: */
  'inputs.invalid-value.details.multi-type-description':
    'Alleen de volgende typen zijn hier geldig volgens schema:',
  /** Mismatching value types typically occur when the schema has recently been changed. */
  'inputs.invalid-value.details.possible-reason':
    'Niet-overeenkomende waarde typen komen typisch voor wanneer het schema recentelijk is veranderd.',
  /** Developer info */
  'inputs.invalid-value.details.title': 'Informatie voor ontwikkelaars',
  /** -- Invalid Value Input -- */
  /** Reset value */
  'inputs.invalid-value.reset-button.text': 'Waarde resetten',
  /** Invalid property value */
  'inputs.invalid-value.title': 'Ongeldige eigenschapswaarde',
  /** Title for the "All fields" field group */
  'inputs.object.field-group-tabs.all-fields-title': 'Alle velden',
  /** Aria label for the "Field groups" select control on smaller screens */
  'inputs.object.field-group-tabs.aria-label': 'Veldgroepen',
  /** Text shown in field group select for a group with error validation */
  'inputs.object.field-group-tabs.validation-error': 'fout',
  /** Text shown in field group select for a group with info validation */
  'inputs.object.field-group-tabs.validation-info': 'info',
  /** Text shown in field group select for a group with warning validation */
  'inputs.object.field-group-tabs.validation-warning': 'waarschuwing',
  /** Read-only field description */
  'inputs.object.unknown-fields.read-only.description':
    'Dit veld is <strong>alleen-lezen</strong> volgens het schema van het document en kan niet worden uitgezet. Als je dit in Studio wilt kunnen uitzetten, zorg er dan voor dat je het <code>readOnly</code> veld uit het omvattende type in het schema verwijdert.',
  /** Fallback description shown when the unknown reference preview cannot be loaded */
  'inputs.object.unknown-fields.reference.preview.unavailable':
    'Kan voorvertoning voor referentie "{{documentId}}" niet laden.',
  /** Remove field */
  'inputs.object.unknown-fields.remove-field-button.text': 'Veld verwijderen',
  /** Encountered `{{count}}` fields that are not defined in the schema. */
  'inputs.object.unknown-fields.warning.description_one':
    'Een veld tegengekomen dat niet is gedefinieerd in het schema.',
  'inputs.object.unknown-fields.warning.description_other':
    '{{count}} velden tegengekomen die niet zijn gedefinieerd in het schema.',
  /** Detailed description of unknown field warning */
  'inputs.object.unknown-fields.warning.details.description_one':
    'Dit veld is niet gedefinieerd in het schema, wat kan betekenen dat de velddefinitie is verwijderd of dat iemand anders het aan hun eigen lokale project heeft toegevoegd en hun wijzigingen nog niet heeft uitgerold.',
  'inputs.object.unknown-fields.warning.details.description_other':
    'Deze velden zijn niet gedefinieerd in het schema van het document, wat kan betekenen dat de velddefinities zijn verwijderd of dat iemand anders ze aan hun eigen lokale project heeft toegevoegd en hun wijzigingen nog niet heeft uitgerold.',
  /** Developer info */
  'inputs.object.unknown-fields.warning.details.title': 'Informatie voor ontwikkelaars',
  /** Unknown field found */
  'inputs.object.unknown-fields.warning.title_one': 'Onbekend veld gevonden',
  'inputs.object.unknown-fields.warning.title_other': 'Onbekende velden gevonden',
  /** Collapse the editor to save screen space  */
  'inputs.portable-text.action.collapse-editor': 'Editor samenvouwen',
  /** Aria label for action to edit an existing annotation */
  'inputs.portable-text.action.edit-annotation-aria-label': 'Annotatie bewerken',
  /** Expand the editor to give more editing space */
  'inputs.portable-text.action.expand-editor': 'Editor uitbreiden',
  /** Label label for action to insert a block of a given type (`{{typeName}}`) */
  'inputs.portable-text.action.insert-block': 'Voeg {{typeName}} in',
  /** Accessibility label for action to insert a block of a given type (`{{typeName}}`) */
  'inputs.portable-text.action.insert-block-aria-label': 'Voeg {{typeName}} in (blok)',
  /** Label for action to insert an inline object of a given type (`{{typeName}}`) */
  'inputs.portable-text.action.insert-inline-object': 'Voeg {{typeName}} in',
  /** Accessibility label for action to insert an inline object of a given type (`{{typeName}}`) */
  'inputs.portable-text.action.insert-inline-object-aria-label': 'Voeg {{typeName}} in (inline)',
  /** Aria label for action to remove an annotation */
  'inputs.portable-text.action.remove-annotation-aria-label': 'Annotatie verwijderen',
  /** Label for activate on focus with context of click and not focused */
  'inputs.portable-text.activate-on-focus-message_click': 'Klik om te activeren',
  /** Label for activate on focus with context of click and focused */
  'inputs.portable-text.activate-on-focus-message_click-focused':
    'Klik of druk op spatie om te activeren',
  /** Label for activate on focus with context of tap and not focused */
  'inputs.portable-text.activate-on-focus-message_tap': 'Tik om te activeren',
  /** Aria label for the annotation object */
  'inputs.portable-text.annotation-aria-label': 'Annotatie object',
  /** Title for dialog that allows editing an annotation */
  'inputs.portable-text.annotation-editor.title': 'Bewerk {{schemaType}}',
  /** Title of the default "link" annotation */
  'inputs.portable-text.annotation.link': 'Link',
  /** Aria label for the block object */
  'inputs.portable-text.block.aria-label': 'Blok object',
  /** Label for action to edit a block item, in the case where it is editable */
  'inputs.portable-text.block.edit': 'Bewerken',
  /** Accessibility label for the button that opens the actions menu on blocks */
  'inputs.portable-text.block.open-menu-aria-label': 'Menu openen',
  /** Label for action to open a reference, in the case of block-level reference types */
  'inputs.portable-text.block.open-reference': 'Referentie openen',
  /** Label for action to remove a block item */
  'inputs.portable-text.block.remove': 'Verwijderen',
  /** Label for action to view a block item, in the case where it is read-only and thus cannot be edited */
  'inputs.portable-text.block.view': 'Bekijken',
  /** Title of the "code" decorator */
  'inputs.portable-text.decorator.code': 'Code',
  /** Title of the "em" (emphasis) decorator */
  'inputs.portable-text.decorator.emphasis': 'Cursief',
  /** Title of the "strike-through" decorator */
  'inputs.portable-text.decorator.strike-through': 'Doorhalen',
  /** Title of the "strong" decorator */
  'inputs.portable-text.decorator.strong': 'Vet',
  /** Title of the "underline" decorator */
  'inputs.portable-text.decorator.underline': 'Onderstrepen',
  /** Placeholder text for when the editor is empty */
  'inputs.portable-text.empty-placeholder': 'Leeg',
  /** Aria label for the block object */
  'inputs.portable-text.inline-block.aria-label': 'Inline object',
  /** Label for action to edit an inline object item */
  'inputs.portable-text.inline-object.edit': 'Object bewerken',
  /** Aria label for icon for action to edit an inline object item */
  'inputs.portable-text.inline-object.edit-aria-label': 'Object bewerken',
  /** Label for action to remove an inline object item */
  'inputs.portable-text.inline-object.remove': 'Object verwijderen',
  /** Aria label for icon for action to remove an inline object item */
  'inputs.portable-text.inline-object.remove-aria-label': 'Object verwijderen',
  /** Disclaimer text shown on invalid Portable Text value, when an action is available to unblock the user, but it is not guaranteed to be safe */
  'inputs.portable-text.invalid-value.action-disclaimer':
    'LET OP: Het is over het algemeen veilig om de bovenstaande actie uit te voeren, maar als u twijfelt, neem dan contact op met degenen die verantwoordelijk zijn voor het configureren van uw studio.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` has a child with key `{{childKey}}` of type `{{childType}}` which is not allowed by the schema definition */
  'inputs.portable-text.invalid-value.disallowed-child-type.action': 'Verwijder het object',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` has a child with key `{{childKey}}` of type `{{childType}}` which is not allowed by the schema definition */
  'inputs.portable-text.invalid-value.disallowed-child-type.description':
    'Kind met sleutel {{childKey}} van blok met sleutel <code>{{key}}</code> is van type <code>{{childType}}</code>, wat niet is toegestaan door de schema definitie.',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` has a type (`{{typeName}}`) that is not an allowed block type for this field */
  'inputs.portable-text.invalid-value.disallowed-type.action': 'Verwijder het blok',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` has a type (`{{typeName}}`) that is not an allowed block type for this field */
  'inputs.portable-text.invalid-value.disallowed-type.description':
    'Blok met sleutel <code>{{key}}</code> is van type <code>{{typeName}}</code>, wat niet is toegestaan door de schema definitie.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` contains no children */
  'inputs.portable-text.invalid-value.empty-children.action': 'Voeg lege tekstspan in',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` contains no children */
  'inputs.portable-text.invalid-value.empty-children.description':
    'Tekstblok met sleutel <code>{{key}}</code> heeft geen tekstspannen.',
  /** Label for the button to ignore invalid values in the Portable Text editor */
  'inputs.portable-text.invalid-value.ignore-button.text': 'Negeren',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` has a `_type` property that is set to `block`, but the block type defined in schema has a different name (`{{expectedTypeName}}`) */
  'inputs.portable-text.invalid-value.incorrect-block-type.action':
    'Gebruik type <code>{{expectedTypeName}}</code>',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` has a `_type` property that is set to `block`, but the block type defined in schema has a different name (`{{expectedTypeName}}`) */
  'inputs.portable-text.invalid-value.incorrect-block-type.description':
    'Blok met sleutel <code>{{key}}</code> heeft een ongeldige typenaam. Volgens het schema zou het <code>{{expectedTypeName}}</code> moeten zijn.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` has a span with key `{{childKey}}` that has a missing or invalid `text` property */
  'inputs.portable-text.invalid-value.invalid-span-text.action': 'Stel lege tekstwaarde in',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` has a span with key `{{childKey}}` that has a missing or invalid `text` property */
  'inputs.portable-text.invalid-value.invalid-span-text.description':
    'Span met sleutel {{childKey}} van blok met sleutel <code>{{key}}</code> heeft een ontbrekende of ongeldige <code>text</code> eigenschap.',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` is missing a `_type` property, but seems to be a block of type `{{expectedTypeName}}` */
  'inputs.portable-text.invalid-value.missing-block-type.action':
    'Gebruik type <code>{{expectedTypeName}}</code>',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` is missing a `_type` property, but seems to be a block of type `{{expectedTypeName}}` */
  'inputs.portable-text.invalid-value.missing-block-type.description':
    'Blok met sleutel <code>{{key}}</code> mist een typenaam. Volgens het schema zou het <code>{{expectedTypeName}}</code> moeten zijn.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` has a child at `{{index}}` which is missing `_key` property */
  'inputs.portable-text.invalid-value.missing-child-key.action': 'Wijs willekeurige sleutel toe',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` has a child at `{{index}}` which is missing `_key` property */
  'inputs.portable-text.invalid-value.missing-child-key.description':
    'Kind op index <code>{{index}}</code> van blok met sleutel <code>{{key}}</code> mist <code>_key</code> eigenschap.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` has a child with key `{{childKey}}` which is missing a `_type` property */
  'inputs.portable-text.invalid-value.missing-child-type.action': 'Verwijder het object',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` has a child with key `{{childKey}}` which is missing a `_type` property */
  'inputs.portable-text.invalid-value.missing-child-type.description':
    'Kind met sleutel {{childKey}} van blok met sleutel <code>{{key}}</code> mist <code>_type</code> eigenschap.',
  /** Action presented when the Portable Text field value is invalid, when child at `{{index}}` is missing the required `_key` property */
  'inputs.portable-text.invalid-value.missing-key.action': 'Wijs willekeurige sleutel toe',
  /** Text explaining that the Portable Text field value is invalid, when child at `{{index}}` is missing the required `_key` property */
  'inputs.portable-text.invalid-value.missing-key.description':
    'Blok op index <code>{{index}}</code> mist vereiste <code>_key</code> eigenschap.',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` has a missing or invalid `children` property */
  'inputs.portable-text.invalid-value.missing-or-invalid-children.action': 'Verwijder het blok',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` has a missing or invalid `children` property */
  'inputs.portable-text.invalid-value.missing-or-invalid-children.description':
    'Tekstblok met sleutel <code>{{key}}</code> heeft een ongeldige of ontbrekende `children` eigenschap.',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` has a missing or invalid `markDefs` property */
  'inputs.portable-text.invalid-value.missing-or-invalid-markdefs.action': 'Voeg eigenschap toe',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` has a missing or invalid `markDefs` property */
  'inputs.portable-text.invalid-value.missing-or-invalid-markdefs.description':
    'Tekstblok met sleutel <code>{{key}}</code> heeft een ongeldige of ontbrekende `markDefs` eigenschap.',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` is missing a `_type` property  */
  'inputs.portable-text.invalid-value.missing-type.action': 'Verwijder het blok',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` is missing a `_type` property  */
  'inputs.portable-text.invalid-value.missing-type.description':
    'Blok met sleutel <code>{{key}}</code> mist een typenaam.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` contains a non-object child at index `{{index}}` */
  'inputs.portable-text.invalid-value.non-object-child.action': 'Verwijder het item',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` contains a non-object child at index `{{index}}` */
  'inputs.portable-text.invalid-value.non-object-child.description':
    'Kind op index <code>{{index}}</code> van blok met sleutel <code>{{key}}</code> is geen object.',
  /** Action presented when the Portable Text field value is invalid, when the Portable Text field is not an array, or the array is empty */
  'inputs.portable-text.invalid-value.not-an-array.action': 'Onbepaalde waarde',
  /** Text explaining that the Portable Text field value is invalid, when the Portable Text field is not an array, or the array is empty */
  'inputs.portable-text.invalid-value.not-an-array.description':
    'Waarde moet een array van Portable Text blokken zijn, of ongedefinieerd.',
  /** Action presented when the Portable Text field value is invalid, when child at `{{index}}` is not an object */
  'inputs.portable-text.invalid-value.not-an-object.action': 'Verwijder item',
  /** Text explaining that the Portable Text field value is invalid, when child at `{{index}}` is not an object */
  'inputs.portable-text.invalid-value.not-an-object.description':
    'Item op <code>{{index}}</code> is geen object.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` contains marks (`{{orphanedMarks}}`) that are not supported by the current schema */
  'inputs.portable-text.invalid-value.orphaned-marks.action':
    'Verwijder niet-toegestane markeringen',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` contains marks (`{{orphanedMarks}}`) that are not supported by the current schema */
  'inputs.portable-text.invalid-value.orphaned-marks.description':
    'Tekstblok met sleutel <code>{{key}}</code> bevat markeringen <code>({{orphanedMarks, list}})</code> die niet zijn toegestaan door het schema.',
  /** Title for the alert indicating that the Portable Text field has an invalid value */
  'inputs.portable-text.invalid-value.title': 'Ongeldige Portable Text waarde',
  /** Title of "bulleted" list type */
  'inputs.portable-text.list-type.bullet': 'Lijst met opsommingstekens',
  /** Title of numbered list type */
  'inputs.portable-text.list-type.number': 'Genummerde lijst',
  /** Title of the "h1" block style */
  'inputs.portable-text.style.h1': 'Kop 1',
  /** Title of the "h2" block style */
  'inputs.portable-text.style.h2': 'Kop 2',
  /** Title of the "h3" block style */
  'inputs.portable-text.style.h3': 'Kop 3',
  /** Title of the "h4" block style */
  'inputs.portable-text.style.h4': 'Kop 4',
  /** Title of the "h5" block style */
  'inputs.portable-text.style.h5': 'Kop 5',
  /** Title of the "h6" block style */
  'inputs.portable-text.style.h6': 'Kop 6',
  /** Title shown when multiple blocks of varying styles is selected */
  'inputs.portable-text.style.multiple': 'Meerdere',
  /** Title of fallback when no style is given for a block */
  'inputs.portable-text.style.none': 'Geen stijl',
  /** Title of the "normal" block style */
  'inputs.portable-text.style.normal': 'Normaal',
  /** Title of the "quote" block style */
  'inputs.portable-text.style.quote': 'Citaat',
  /** Label for the table lane that appends a column */
  'inputs.portable-text.table.add-column': 'Kolom aan het einde toevoegen',
  /** Label for the table lane that appends a row */
  'inputs.portable-text.table.add-row': 'Rij aan het einde toevoegen',
  /** Aria label for a table column's drag/select handle */
  'inputs.portable-text.table.column-handle': 'Kolomgreep',
  /** Label for the trash chip that deletes the selected column */
  'inputs.portable-text.table.delete-column': 'Kolom verwijderen',
  /** Label for the trash chip that deletes the selected row */
  'inputs.portable-text.table.delete-row': 'Rij verwijderen',
  /** Label for the table menu item that deletes the table */
  'inputs.portable-text.table.delete-table': 'Tabel verwijderen',
  /** Label for the table menu's header row toggle */
  'inputs.portable-text.table.header-row': 'Headerrij',
  /** Aria label for the dots that insert a row or column at a boundary */
  'inputs.portable-text.table.insert-here': 'Hier invoegen',
  /** Aria label for the table menu button */
  'inputs.portable-text.table.menu-aria-label': 'Tabelopties',
  /** Aria label for a table row's drag/select handle */
  'inputs.portable-text.table.row-handle': 'Rijgreep',
  /** Label for the table menu item that selects the whole table */
  'inputs.portable-text.table.select-table': 'Tabel selecteren',
  /** Tooltip on text whose annotation type is not defined in the schema */
  'inputs.portable-text.unknown-value.annotation':
    'Annotatie niet gedefinieerd in het schema: {{name}}',
  /** Tooltip on a block whose list type is not defined in the schema */
  'inputs.portable-text.unknown-value.list-item':
    'Lijsttype niet gedefinieerd in het schema: {{name}}',
  /** Tooltip on text carrying a mark that is not defined in the schema */
  'inputs.portable-text.unknown-value.mark': 'Markering niet gedefinieerd in het schema: {{name}}',
  /** Tooltip on a block whose style is not defined in the schema */
  'inputs.portable-text.unknown-value.style': 'Stijl niet gedefinieerd in het schema: {{name}}',
  /** Label for action to clear the current value of the reference field */
  'inputs.reference.action.clear': 'Wissen',
  /** Label for action to copy the current item (used within arrays) */
  'inputs.reference.action.copy': 'Kopiëren',
  /** Label for action to create a new document from the reference input */
  'inputs.reference.action.create-new-document': 'Maak nieuw',
  /** Label for action to create a new document from the reference input, when there are multiple templates or document types to choose from */
  'inputs.reference.action.create-new-document-select': 'Nieuw aanmaken…',
  /** Label for action to duplicate the current item to a new item (used within arrays) */
  'inputs.reference.action.duplicate': 'Dupliceren',
  /** Label for action that opens the referenced document in a new tab */
  'inputs.reference.action.open-in-new-tab': 'Openen in nieuw tabblad',
  /** Label for action to remove the reference from an array */
  'inputs.reference.action.remove': 'Verwijderen',
  /** Label for action to replace the current value of the field */
  'inputs.reference.action.replace': 'Vervangen',
  /** Label for action to cancel a previously initiated replace action  */
  'inputs.reference.action.replace-cancel': 'Vervanging annuleren',
  /** The cross-dataset reference field currently has a reference, but the feature has been disabled since it was created. This explains what can/cannot be done in its current state. */
  'inputs.reference.cross-dataset.feature-disabled-actions':
    'U kunt nog steeds de bestaande referentie van dit veld wissen, maar het kan niet worden gewijzigd in een ander document zolang de functie is uitgeschakeld.',
  /** A cross-dataset reference field exists but the feature has been disabled. A <DocumentationLink> component is available. */
  'inputs.reference.cross-dataset.feature-disabled-description':
    'Deze functie is uitgeschakeld. Lees hoe u het kunt inschakelen in <DocumentationLink>de documentatie</DocumentationLink>.',
  /** Title for a warning telling the user that the current project does not have the "cross dataset references" feature */
  'inputs.reference.cross-dataset.feature-unavailable-title':
    'Niet beschikbare functie: Cross dataset referentie',
  /** The cross-dataset reference points to a document with an invalid type  */
  'inputs.reference.cross-dataset.invalid-type':
    'Het gerefereerde document is van een ongeldig type ({{typeName}}) <JsonValue/>',
  /** The referenced document will open in a new tab (due to external studio) */
  'inputs.reference.document-opens-in-new-tab': 'Dit document wordt geopend in een nieuw tabblad',
  /** Error title for when the document is unavailable (for any possible reason) */
  'inputs.reference.error.document-unavailable-title': 'Document niet beschikbaar',
  /** Error title for when the referenced document failed to be loaded */
  'inputs.reference.error.failed-to-load-document-title':
    'Het laden van het gerefereerde document is mislukt',
  /** Error title for when the reference search returned a document that is not an allowed type for the field */
  'inputs.reference.error.invalid-search-result-type-title':
    'Zoeken heeft een type opgeleverd dat niet geldig is voor deze referentie: "{{returnedType}}"',
  /** Error description for when the document referenced is not one of the types declared as allowed target types in schema */
  'inputs.reference.error.invalid-type-description':
    'Het gerefereerde document (<code>{{documentId}}</code>) is van type <code>{{actualType}}</code>. Volgens het schema kunnen gerefereerde documenten alleen van type <AllowedTypes /> zijn.',
  /** Error title for when the document referenced is not one of the types declared as allowed target types in schema */
  'inputs.reference.error.invalid-type-title': 'Document van ongeldig type',
  /** Error description for when the user does not have permissions to read the referenced document */
  'inputs.reference.error.missing-read-permissions-description':
    'Het gerefereerde document kon niet worden geopend vanwege onvoldoende rechten',
  /** Error title for when the user does not have permissions to read the referenced document */
  'inputs.reference.error.missing-read-permissions-title': 'Onvoldoende rechten',
  /** Error description for when the current reference value points to a document that does not exist (on weak references) */
  'inputs.reference.error.nonexistent-document-description':
    'Het gerefereerde document bestaat niet (ID: <code>{{documentId}}</code>). U kunt de referentie verwijderen of vervangen door een ander document.',
  /** Error title for when the current reference value points to a document that does not exist (on weak references) */
  'inputs.reference.error.nonexistent-document-title': 'Niet gevonden',
  /** Label for button that clears the reference when it points to a document that does not exist (on weak references) */
  'inputs.reference.error.nonexistent-document.clear-button-label': 'Wissen',
  /** Error title for when the search for a reference failed. Note that the message sent by the backend may not be localized. */
  'inputs.reference.error.search-failed-title': 'Zoeken naar referentie mislukt',
  /** Label for when the GDR points to an invalid type  */
  'inputs.reference.global.invalid-type':
    'Het gerefereerde document is van een ongeldig type ({{typeName}})',
  /** Alternative text for the image shown in cross-dataset reference input */
  'inputs.reference.image-preview-alt-text': 'Afbeeldingsvoorbeeld van het gerefereerde document',
  /** Description for alert shown when a reference in a live-edit document is marked as being weak, the referenced document exists, AND the reference is supposed to be have been strengthened on publish */
  'inputs.reference.incomplete-reference.finalize-action-description':
    '<strong>{{referencedDocument}}</strong> is gepubliceerd en deze referentie moet nu worden afgerond.',
  /** Title for alert shown when a reference in a live-edit document is marked as being weak, the referenced document exists, AND the reference is supposed to be have been strengthened on publish */
  'inputs.reference.incomplete-reference.finalize-action-title': 'Referentie afronden',
  /** Description for alert shown when a reference in a live-edit document points to a document that exists and has been published, but the reference is still marked as weak */
  'inputs.reference.incomplete-reference.strengthen-action-description':
    '<strong>{{referencedDocument}}</strong> is gepubliceerd en deze referentie moet nu worden omgezet naar een sterke referentie.',
  /** Title for alert shown when a reference in a live-edit document points to a document that exists and has been published, but the reference is still marked as weak */
  'inputs.reference.incomplete-reference.strengthen-action-title':
    'Omzetten naar sterke referentie',
  /** Label for button that triggers the action that strengthen a reference */
  'inputs.reference.incomplete-reference.strengthen-button-label':
    'Converteren naar sterke referentie',
  /** Label for button that triggers a retry attempt for reference metadata  */
  'inputs.reference.metadata-error.retry-button-label': 'Opnieuw proberen',
  /** Title for alert shown when reference metadata fails to be loaded */
  'inputs.reference.metadata-error.title': 'Kan referentiemetadata niet laden',
  /** Message shown when no documents were found that matched the given search string */
  'inputs.reference.no-results-for-query': 'Geen resultaten voor <strong>“{{searchTerm}}”</strong>',
  /** Text for tooltip showing when a document was edited, using relative time (eg "how long ago was it edited?") */
  'inputs.reference.preview.edited-at-time': 'Bewerkt <RelativeTime/>',
  /** Accessibility label for icon indicating that document does _not_ have any unpublished changes */
  'inputs.reference.preview.has-no-unpublished-changes-aria-label':
    'Geen ongepubliceerde bewerkingen',
  /** Accessibility label for icon indicating that document has unpublished changes */
  'inputs.reference.preview.has-unpublished-changes-aria-label': 'Bewerkt',
  /** Accessibility label for icon indicating that document does _not_ have a published version */
  'inputs.reference.preview.is-not-published-aria-label': 'Niet gepubliceerd',
  /** Accessibility label for icon indicating that document has a published version */
  'inputs.reference.preview.is-published-aria-label': 'Gepubliceerd',
  /** Text for tooltip indicating that a document has no unpublished edits */
  'inputs.reference.preview.no-unpublished-edits': 'Geen ongepubliceerde bewerkingen',
  /** Text for tooltip indicating that a document has not yet been published */
  'inputs.reference.preview.not-published': 'Niet gepubliceerd',
  /** Text for tooltip showing when a document was published, using relative time (eg "how long ago was it published?") */
  'inputs.reference.preview.published-at-time': 'Gepubliceerd <RelativeTime/>',
  /** The referenced document no longer exist and might have been deleted (for weak references) */
  'inputs.reference.referenced-document-does-not-exist':
    'Het gerefereerde document bestaat niet meer en kan zijn verwijderd (document-ID: <code>{{documentId}}</code>).',
  /** The referenced document could not be displayed to the user because of insufficient permissions */
  'inputs.reference.referenced-document-insufficient-permissions':
    'Het gerefereerde document kon niet worden geopend vanwege onvoldoende rechten',
  /** Label for when the reference input is resolving the initial value for an item */
  'inputs.reference.resolving-initial-value': 'Initiële waarde oplossen…',
  /** Placeholder shown in a reference input with no current value */
  'inputs.reference.search-placeholder': 'Typ om te zoeken',
  /** Explanation of the consequences of leaving the reference as strong instead of weak */
  'inputs.reference.strength-mismatch.is-strong-consquences':
    'Het zal niet mogelijk zijn om het referentiedocument te verwijderen zonder eerst deze referentie te verwijderen of om te zetten naar zwak.',
  /** Description for alert shown when a reference is supposed to be weak, but the actual value is strong */
  'inputs.reference.strength-mismatch.is-strong-description':
    'Deze referentie is <em>sterk</em>, maar volgens het huidige schema zou het <em>zwak</em> moeten zijn.',
  /** Explanation of the consequences of leaving the reference as weak instead of strong */
  'inputs.reference.strength-mismatch.is-weak-consquences':
    'Hierdoor is het mogelijk om het gerefereerde document te verwijderen zonder eerst deze referentie te verwijderen, waardoor dit veld verwijst naar een niet-bestaand document.',
  /** Description for alert shown when a reference is supposed to be strong, but the actual value is weak */
  'inputs.reference.strength-mismatch.is-weak-description':
    'Deze referentie is <em>zwak</em>, maar volgens het huidige schema zou het <em>sterk</em> moeten zijn.',
  /** Label for button that triggers the action that strengthens a reference on strength mismatch */
  'inputs.reference.strength-mismatch.strengthen-button-label':
    'Converteren naar sterke referentie',
  /** Title for alert shown when a reference is supposed to be weak/strong, but the actual value is the opposite of what it is supposed to be */
  'inputs.reference.strength-mismatch.title': 'Mismatch in referentiekracht',
  /** Label for button that triggers the action that weakens a reference on strength mismatch */
  'inputs.reference.strength-mismatch.weaken-button-label': 'Converteren naar zwakke referentie',
  /** Label for action to clear the current value of the select field */
  'inputs.select.action.clear': 'Wissen',
  /** Action message for generating the slug */
  'inputs.slug.action.generate': 'Genereren',
  /** Loading message for when the input is actively generating a slug */
  'inputs.slug.action.generating': 'Aan het genereren…',
  /** Error message for when the source to generate a slug from is missing */
  'inputs.slug.error.missing-source':
    'Bron ontbreekt. Controleer bron op type {{schemaType}} in schema',
  /** Placeholder for an empty tag input */
  'inputs.tags.placeholder': 'Voer tag in en druk op ENTER…',
  /** Placeholder for an empty tag input on touch devices */
  'inputs.tags.placeholder_touch': 'Voer tag in…',
  /** Convert to `{{targetType}}` */
  'inputs.untyped-value.convert-button.text': 'Converteren naar <code>{{targetType}}</code>',
  /** Encountered an object value without a <code>_type</code> property. */
  'inputs.untyped-value.description':
    'Een objectwaarde zonder een <code>_type</code> eigenschap tegengekomen.',
  /** Either remove the <code>name</code> property of the object declaration, or set <code>_type</code> property on items. */
  'inputs.untyped-value.details.description':
    'Verwijder de <code>name</code> eigenschap van de objectverklaring, of stel een <code>_type</code> eigenschap in op items.',
  /** Current value (<code>object</code>): */
  'inputs.untyped-value.details.json-dump-prefix': 'Huidige waarde (<code>object</code>):',
  /** The following types are valid here according to schema: */
  'inputs.untyped-value.details.multi-type-description':
    'De volgende typen zijn hier geldig volgens schema:',
  /** Developer info */
  'inputs.untyped-value.details.title': 'Informatie voor ontwikkelaars',
  /** Property value missing <code>_type</code> */
  'inputs.untyped-value.title': 'Eigenschapwaarde mist <code>_type</code>',
  /** Unset value */
  'inputs.untyped-value.unset-item-button.text': 'Waarde ongedaan maken',
  /** Select video */
  'inputs.video.select-dialog.title': 'Selecteer video voor "{{targetTitle}}"',

  /** The fallback explanation if no context is provided */
  'insufficient-permissions-message.not-authorized-explanation':
    'U heeft geen toestemming om toegang te krijgen tot deze functie.',
  /** The explanation when unable to create any document at all */
  'insufficient-permissions-message.not-authorized-explanation_create-any-document':
    'U heeft geen toestemming om een document te maken.',
  /** The explanation when unable to create a particular document */
  'insufficient-permissions-message.not-authorized-explanation_create-document':
    'U heeft geen toestemming om dit document te maken.',
  /** The explanation when unable to create a particular type of document */
  'insufficient-permissions-message.not-authorized-explanation_create-document-type':
    'U heeft geen toestemming om dit soort document te maken.',
  /** The explanation when unable to create a new reference in a document */
  'insufficient-permissions-message.not-authorized-explanation_create-new-reference':
    'U heeft geen toestemming om een nieuwe referentie te maken.',
  /** The explanation when unable to delete a particular document */
  'insufficient-permissions-message.not-authorized-explanation_delete-document':
    'U heeft geen toestemming om dit document te verwijderen.',
  /** The explanation when unable to delete a schedule on scheduled publishing */
  'insufficient-permissions-message.not-authorized-explanation_delete-schedules':
    "U hebt geen toestemming om schema's te verwijderen.",
  /** The explanation when unable to discard changes in a particular document */
  'insufficient-permissions-message.not-authorized-explanation_discard-changes':
    'U heeft geen toestemming om wijzigingen in dit document te verwerpen.',
  /** The explanation when unable to duplicate a particular document */
  'insufficient-permissions-message.not-authorized-explanation_duplicate-document':
    'U heeft geen toestemming om dit document te dupliceren.',
  /** The explanation when unable to edit a schedule on scheduled publishing */
  'insufficient-permissions-message.not-authorized-explanation_edit-schedules':
    "U hebt geen toestemming om schema's te bewerken.",
  /** The explanation when unable to execute a schedule on scheduled publishing */
  'insufficient-permissions-message.not-authorized-explanation_execute-schedules':
    "U hebt geen toestemming om schema's uit te voeren.",
  /** The explanation when unable to publish a particular document */
  'insufficient-permissions-message.not-authorized-explanation_publish-document':
    'U heeft geen toestemming om dit document te publiceren.',
  /** The explanation when unable to unpublish a particular document */
  'insufficient-permissions-message.not-authorized-explanation_unpublish-document':
    'U heeft geen toestemming om dit document niet te publiceren.',
  /** Appears after the not-authorized message. Lists the current roles. */
  'insufficient-permissions-message.roles': 'Uw rollen: <Roles/>',
  /** The title for the insufficient permissions message component */
  'insufficient-permissions-message.title': 'Onvoldoende rechten',

  /** Body of the logged-out banner shown above the login form for an unknown reason */
  'login.logged-out.generic': 'Uw sessie is niet meer geldig. Meld u opnieuw aan.',
  /** Body of the logged-out banner shown above the login form when the session expired */
  'login.logged-out.session-expired': 'Uw sessie is verlopen. Meld u opnieuw aan.',
  /** Title of the banner shown above the login form after the studio logs the user out */
  'login.logged-out.title': 'U bent uitgelogd',
  /** Shown above the authorization server's reason when it refused the sign-in */
  'login.oauth.authorization-failed': 'Inloggen is mislukt',
  /** Reference below the reason the sign-in was refused, with the OAuth error code the authorization server returned (eg `invalid_target`) */
  'login.oauth.error-code': 'Foutcode: {{code}}',
  /** Shown in place of the authorization server's reason when it refused to sign in to the workspace's project (`invalid_target`) */
  'login.oauth.invalid-target-hint':
    'Dit account heeft geen toegang tot dit project, of het project staat inloggen via deze Studio niet toe. Log in met een ander account of neem contact op met je projectbeheerder.',
  /** Button on the login screen of a Studio that signs in with OAuth */
  'login.oauth.sign-in': 'Inloggen met Sanity',
  /** Shown above the reason when the Studio could not start signing in with OAuth */
  'login.oauth.sign-in-failed': 'Kon het inloggen niet starten',
  /** Heading on the login screen of a Studio that signs in with OAuth */
  'login.oauth.title': 'Log in om verder te gaan',

  /** Unexpected error: `{{error}}` */
  'member-field-error.unexpected-error': 'Onverwachte fout: {{error}}',

  /** Message shown in the releases and variants menus when the filter matches nothing. `{{filter}}` is the query. */
  'navbar.filter.no-matches': 'Niets komt overeen met "{{filter}}"',
  /** Default option label when no variant is selected. */
  'navbar.variant.default': 'Standaard',
  /** Placeholder for the variant filter input in the dropdown. */
  'navbar.variant.filter-placeholder': 'Variantdefinities zoeken…',
  /** New audience option label for the menu item dropdown in the variants selection menu. */
  'navbar.variant.menu.new-audience': 'Nieuw publiek',
  /** View all option label for the menu item dropdown in the variants selection menu. */
  'navbar.variant.menu.view-all': 'Alle variantdefinities bekijken',
  /** Tooltip for the link that opens an audience's page from the variants selection menu. */
  'navbar.variant.menu.view-variant': 'Publiek bekijken',
  /** Accessible label for the link that opens an audience's page from the variants selection menu. */
  'navbar.variant.menu.view-variant-aria-label': 'Publiek {{title}} bekijken',

  /** Text shown in warning when browser is using HTTP1 to communicate with the Sanity API */
  'network-check.slow-protocol-warning.description':
    'Uw browser gebruikt een verouderd HTTP-protocol om te communiceren met Sanity. Dit kan leiden tot aanzienlijk verminderde prestaties.',
  /** Text for link that takes the user to the Sanity documentation to learn more about the HTTP1 issue */
  'network-check.slow-protocol-warning.learn-more-button.text': 'Meer leren',
  /** Tooltip for the link that takes the user to the Sanity documentation about the HTTP1 issue */
  'network-check.slow-protocol-warning.learn-more-button.tooltip':
    'Opent de Sanity-documentatie in een nieuw tabblad',
  /** Text for link that takes the user to the Sanity documentation to learn more about the HTTP1 issue */
  'network-check.slow-protocol-warning.snooze-button.text': 'Niet meer tonen voor deze sessie',
  /** Title text for the warning dialog when browser is using HTTP1 to communicate with the Sanity API */
  'network-check.slow-protocol-warning.title': 'Je hebt je remmen erop',

  /** Button label for "Create new document" button */
  'new-document.button': 'Aanmaken',
  /**
   * Tooltip message displayed when hovering/activating the "Create new document" action,
   * when there are templates/types available for creation
   */
  'new-document.create-new-document-label': 'Nieuw document…',
  /** Placeholder for the "filter" input within the new document menu */
  'new-document.filter-placeholder': 'Filter',
  /** Loading indicator text within the new document menu */
  'new-document.loading': 'Laden…',
  /** Accessibility label for the list displaying options in the new document menu */
  'new-document.new-document-aria-label': 'Nieuw document',
  /** Message for when there are no document type options in the new document menu */
  'new-document.no-document-types-found': 'Geen documenttypen gevonden',
  /**
   * Tooltip message displayed when hovering/activating the "Create new document" action,
   * when there are no templates/types to create from
   */
  'new-document.no-document-types-label': 'Geen documenttypen',
  /** Message for when no results are found for a specific search query in the new document menu */
  'new-document.no-results': 'Geen resultaten voor <strong>{{searchQuery}}</strong>',
  /** Aria label for the button that opens the "Create new document" popover/dialog */
  'new-document.open-dialog-aria-label': 'Nieuw document maken',
  /** Title for "Create new document" dialog */
  'new-document.title': 'Nieuw document maken',

  /** @deprecated Label for button that will make the browser reload when users' studio version is out-of-date */
  'package-version.new-package-available.reload-button': 'Druk om te herladen',
  /** @deprecated Title of the alert for studio users when packages in their studio are out-of-date */
  'package-version.new-package-available.title': 'Sanity Studio is klaar om te updaten!',

  /** Accessible name and tooltip for the button that clears the selected global perspective */
  'perspective.action.clear': 'Selectie wissen',

  /** Label for action to invite members to the current studio project */
  'presence.action.manage-members': 'Leden beheren',
  /** Accessibility label for presence menu button */
  'presence.aria-label': 'Wie is hier',
  /** Message description for when no one else is currently present */
  'presence.no-one-else-description':
    'Nodig mensen uit voor het project om hun online status te zien.',
  /** Message title for when no one else is currently present */
  'presence.no-one-else-title': 'Er is niemand anders hier',
  /** Message for when a user is not in a document (displayed in the global presence menu) */
  'presence.not-in-a-document': 'Niet in een document',
  /** Tooltip content text for presence menu button */
  'presence.tooltip-content': 'Wie is hier',
  /** Tooltip text for document previews when one user is editing the document in a release */
  'presence.tooltip.one':
    '{{displayName}} bewerkt dit document nu in de release "{{releaseTitle}}"',
  /** Tooltip text for document previews when one user is editing a published or draft document */
  'presence.tooltip.one-without-release': '{{displayName}} bewerkt dit document op dit moment',
  /** Tooltip text for document previews when multiple users are editing the document */
  'presence.tooltip.other': undefined, // '{{count}} people are editing this document right now'
  /** Release title used in the document preview presence tooltip when the release has no title */
  'presence.tooltip.untitled-release': 'Zonder titel',

  /** Fallback title shown when a preview does not provide a title */
  'preview.default.title-fallback': 'Zonder titel',
  /** Fallback preview value for types that have "no value" (eg null, undefined) */
  'preview.fallback.no-value': '(geen waarde)',
  /** Alternative text for image being shown while image is being uploaded, in previews */
  'preview.image.file-is-being-uploaded.alt-text': 'De afbeelding die momenteel wordt geüpload',

  /** Compact relative time in the past, in days, eg "3 days ago" (singular) */
  'relative-time.compact.days-ago_one': '{{count}} dag geleden',
  /** Compact relative time in the past, in days, eg "3 days ago" (plural) */
  'relative-time.compact.days-ago_other': '{{count}} dagen geleden',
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
  'relative-time.just-now': 'zojuist',

  /** Action message to add document to new release */
  'release.action.add-to-new-release': 'Toevoegen aan release',
  /** Action message to add document to release */
  'release.action.add-to-release': 'Toevoegen aan {{title}}',
  /** Tooltip message for document that is already added to release */
  'release.action.already-exists-in-release': 'Document bestaat al in release',
  /** Action message for when document is already in release  */
  'release.action.already-in-release': 'Al in release {{title}}',
  /** Action message for when you click to view all versions you can copy the current document to */
  'release.action.copy-to': 'Kopieer versie naar',
  /** Action message for creating new releases */
  'release.action.create-new': 'Nieuwe release',
  /** Description for toast when version creation failed */
  'release.action.create-version.failure': 'Versie maken mislukt',
  /** Action message for deleting a scheduled publish */
  'release.action.delete-schedule': 'Schema verwijderen',
  /** Action message for when document is already in release  */
  'release.action.discard-version': 'Versie verwijderen',
  /** Description for toast when version discarding failed */
  'release.action.discard-version.failure': 'Mislukt om versie te verwijderen',
  /** Tooltip/label for the action that opens the release edit dialog on the detail page */
  'release.action.edit-details': 'Details bewerken',
  /** Action message for editing the schedule of a scheduled publish */
  'release.action.edit-schedule': 'Schema bewerken',
  /** Action message for when a new release is created off an existing version, draft or published document */
  'release.action.new-release': 'Nieuwe Release',
  /** Explanation provided when releases can't be created because the workspace release limit has been reached */
  'release.action.new-release.limit-reached': undefined, // 'This workspace is limited to {{count}} release'
  'release.action.new-release.limit-reached_other':
    'Deze werkruimte is beperkt tot {{count}} releases',
  /** Action message for pausing a scheduled draft so it can be edited */
  'release.action.pause-to-edit': 'Pauzeren om te bewerken',
  /** Tooltip message for not having permissions for creating new releases */
  'release.action.permission.error': 'U heeft geen toestemming om deze actie uit te voeren',
  /** Action message for running a scheduled draft immediately */
  'release.action.publish-now': 'Nu publiceren',
  /** Error message description for when a version is reverted from being unpublished */
  'release.action.revert-unpublish-version.failure.description':
    'Probeer het opnieuw of controleer uw verbinding. Het document wordt bij release nog steeds ongepubliceerd gemaakt.',
  /** Error message title for when a version is reverted from being unpublished */
  'release.action.revert-unpublish-version.failure.title':
    'Het terugdraaien van het ongepubliceerd maken bij release is mislukt.',
  /** Action message description for when a version is reverted from being unpublished */
  'release.action.revert-unpublish-version.success.description': 'U kunt nu deze versie bewerken.',
  /** Action message title for when a version is reverted from being unpublished */
  'release.action.revert-unpublish-version.success.title':
    'Het ongepubliceerd maken bij release is succesvol teruggedraaid.',
  /** Action message for scheduling a paused draft */
  'release.action.schedule-publish': 'Publicatie plannen',
  /** Error message for when a version is set to be unpublished */
  'release.action.unpublish-version.failure':
    'Mislukt om versie in te stellen om niet gepubliceerd te worden bij release',
  /** Action message for when a version is set to be unpublished successfully */
  'release.action.unpublish-version.success':
    'Succesvol ingesteld dat <strong>{{title}}</strong> niet gepubliceerd wordt bij release',
  /** Action message for when the view release is pressed */
  'release.action.view-release': 'Bekijk release',
  /** Action message for when the view scheduled drafts is pressed */
  'release.action.view-scheduled-drafts': 'Geplande concepten bekijken',
  /** Label for banner when release is scheduled */
  'release.banner.scheduled-for-publishing-on': 'Gepland voor publicatie op {{date}}',
  /** Label for button to show other variants in the document perspective list */
  'release.chip.button.other-variants_one': '+{{count}} variant',
  /** Label for button to show other variants in the document perspective list */
  'release.chip.button.other-variants_other': '+{{count}} varianten',
  /** Label for button to show other versions in the document perspective list*/
  'release.chip.button.other-versions_one': '+{{count}} versie',
  /** Label for button to show other versions in the document perspective list */
  'release.chip.button.other-versions_other': '+{{count}} versies',
  /** Label for Draft chip in document header */
  'release.chip.draft': 'Concept',
  /** Label for Draft chip in global header */
  'release.chip.global.drafts': 'Concepten',
  /** Label for Published chip in document header */
  'release.chip.published': 'Gepubliceerd',
  /** Label for tooltip in chip when document is in an archived release */
  'release.chip.tooltip.archived': 'Deze release is gearchiveerd en kan niet worden bewerkt.',
  /** Label for tooltip in chip with the created date */
  'release.chip.tooltip.created-date': 'Gecreëerd {{date}}',
  /** Label for tooltip in draft chip when it's a live edit document */
  'release.chip.tooltip.draft-disabled.live-edit':
    'Dit document is in live bewerkingsmodus, concepten zijn uitgeschakeld',
  /** Label for tooltip in chip with the lasted edited date */
  'release.chip.tooltip.edited-date': 'Bewerkt {{date}}',
  /** Label for tooltip in chip when document is intended for a future release that hasn't been scheduled */
  'release.chip.tooltip.intended-for-date': 'Bedoeld voor {{date}}',
  /** Label for tooltip in chip when there is no recent draft edits */
  'release.chip.tooltip.no-edits': 'Geen bewerkingen',
  /** Label for tooltip in chip when document isn't published */
  'release.chip.tooltip.not-published': 'Niet gepubliceerd',
  'release.chip.tooltip.other-variants_one': 'Één variant',
  'release.chip.tooltip.other-variants_other': '{{count}} varianten',
  'release.chip.tooltip.other-versions_one': 'Eén extra versie buiten de releases',
  'release.chip.tooltip.other-versions_other': '{{count}} extra versies buiten de releases',
  /** Label for tooltip in chip with the published date */
  'release.chip.tooltip.published-date': 'Gepubliceerd {{date}}',
  /** Label for tooltip in chip when document is in a release that has been scheduled */
  'release.chip.tooltip.scheduled-for-date': 'Gepland voor {{date}}',
  /** Label for tooltip in scheduled chip without a known date */
  'release.chip.tooltip.unknown-date': 'Onbekende datum',
  /** Label for tooltip on deleted release */
  'release.deleted-tooltip': 'Deze release is verwijderd',
  /** Title for copying version to a new release dialog */
  'release.dialog.copy-to-release.title': 'Versie kopiëren naar nieuwe release',
  /** Title for action create a release */
  'release.dialog.create.confirm': 'Release aanmaken',
  /** Title for creating releases dialog */
  'release.dialog.create.title': 'Nieuwe release',
  /** Body text when deleting scheduled draft and draft is already up to date */
  'release.dialog.delete-schedule-draft.body-already-current':
    'Dit geplande concept verwijderen? Uw concept is al up-to-date.',
  /** Body text when deleting scheduled draft and changes will be saved to draft */
  'release.dialog.delete-schedule-draft.body-will-save-to-draft':
    'Dit geplande concept verwijderen? Uw wijzigingen worden opgeslagen in het concept.',
  /** Body text when deleting scheduled draft with checkbox shown for user choice */
  'release.dialog.delete-schedule-draft.body-with-choice': 'Dit geplande concept verwijderen?',
  /** Confirm button text for deleting a scheduled draft */
  'release.dialog.delete-schedule-draft.confirm': 'Ja, schema verwijderen',
  /** Checkbox label for copying scheduled draft to draft before deletion */
  'release.dialog.delete-schedule-draft.copy-checkbox':
    'Bewaar mijn geplande wijzigingen door ze naar het concept te kopiëren (aanbevolen)',
  /** Explanation text shown when scheduled draft has different changes than current draft */
  'release.dialog.delete-schedule-draft.different-changes-explanation':
    'Uw geplande concept heeft andere wijzigingen dan uw huidige concept.',
  /** Header for the dialog confirming deletion of a scheduled draft */
  'release.dialog.delete-schedule-draft.header': 'Gepland concept verwijderen',
  /** Explanation text shown when the current draft could not be read */
  'release.dialog.delete-schedule-draft.unresolved-draft-explanation':
    'Je huidige concept kon niet worden geladen. Als je je geplande wijzigingen kopieert, wordt het overschreven.',
  /** Explanation text shown when the scheduled draft could not be read */
  'release.dialog.delete-schedule-draft.unresolved-scheduled-draft-explanation':
    'Je geplande concept kon niet worden geladen. Als je het kopieert, kan je concept worden overschreven met de verkeerde inhoud.',
  /** Body text for change schedule dialog */
  'release.dialog.edit-schedule.body':
    'Selecteer een nieuwe datum en tijd voor de geplande publicatie.',
  /** Confirm button text for change schedule dialog */
  'release.dialog.edit-schedule.confirm': 'Schema bijwerken',
  /** Header for change schedule dialog */
  'release.dialog.edit-schedule.header': 'Schema wijzigen',
  /** Label for the save action in the edit release dialog */
  'release.dialog.edit.confirm': 'Opslaan',
  /** Field label for the release description in the edit release dialog */
  'release.dialog.edit.description-label': 'Beschrijving',
  /** Title for the edit release dialog */
  'release.dialog.edit.title': 'Release bewerken',
  /** Field label for the release title in the edit release dialog */
  'release.dialog.edit.title-label': 'Titel',
  /** Body text for the dialog confirming running a scheduled draft immediately */
  'release.dialog.publish-scheduled-draft.body':
    'Weet u zeker dat u dit geplande concept onmiddellijk wilt publiceren?',
  /** Confirm button text for running a scheduled draft immediately */
  'release.dialog.publish-scheduled-draft.confirm': 'Ja, nu uitvoeren',
  /** Header for the dialog confirming running a scheduled draft immediately */
  'release.dialog.publish-scheduled-draft.header': 'Concept nu publiceren',
  /** Label for description in tooltip to explain release types */
  'release.dialog.tooltip.description':
    'De beoogde uitgavetijd wordt gebruikt om betere previews te maken en aanwijzingen te geven of documenten conflicteren.',
  /** Label for noting that a release time is not final */
  'release.dialog.tooltip.note': 'Je kunt het altijd later wijzigen.',
  /** Title for tooltip to explain release time */
  'release.dialog.tooltip.title': 'Geschatte tijd van uitgave',
  /** The placeholder text when the release doesn't have a description */
  'release.form.placeholder-describe-release': 'Beschrijf de release…',
  /** Tooltip for button to hide release visibility */
  'release.layer.hide': 'Release verbergen',
  /** Label for the release menu */
  'release.menu.label': 'Release menu',
  /** Menu item label for scheduled drafts */
  'release.menu.scheduled-drafts': 'Geplande concepten bekijken',
  /** Menu item label for scheduled drafts, in the releases menu of a studio with the variants beta */
  'release.menu.scheduled-drafts-variants': 'Geplande concepten bekijken',
  /** Tooltip for the release menu */
  'release.menu.tooltip': 'Acties',
  /** Menu item label for viewing content releases */
  'release.menu.view-releases': 'Content releases bekijken',
  /** Menu item label for viewing content releases, in the releases menu of a studio with the variants beta */
  'release.menu.view-releases-variants': 'Contentreleases bekijken',
  /** Label above a release's title in the navbar perspective chip's tooltip */
  'release.navbar.chip-label.release': 'Release',
  /** Label above "Drafts" or "Published" in the navbar perspective chip's tooltip */
  'release.navbar.chip-label.version': 'Versie',
  /** Label for draft perspective in navbar */
  'release.navbar.drafts': 'Concepten',
  /** Placeholder for the releases perspective filter. */
  'release.navbar.filter-placeholder': 'Zoek een versie of release',
  /** Placeholder for the perspective filter in a studio with content releases off, where the menu lists no releases. */
  'release.navbar.filter-placeholder-no-releases': 'Versies zoeken…',
  /** Placeholder for the releases perspective filter in a studio with the variants beta. */
  'release.navbar.filter-placeholder-variants': 'Versies en releases zoeken…',
  /** Accessible name for the chevron that opens the releases menu */
  'release.navbar.open-releases': 'Releases openen',
  /** Label for published releases in navbar */
  'release.navbar.published': 'Gepubliceerd',
  /** Tooltip for releases navigation in navbar */
  'release.navbar.tooltip': 'Releases',
  /** Accessible label for the link that opens a release's page from the global perspective menu */
  'release.navbar.view-release-aria-label': 'Release {{title}} bekijken',
  /** The placeholder text when the release doesn't have a title */
  'release.placeholder-untitled-release': 'Naamloze release',
  /** Description for warning that the published schedule time is in the past */
  'release.schedule-dialog.publish-date-in-past-warning':
    'Plan voor een toekomstige tijd en datum.',
  /** Label for date picker when scheduling a release */
  'release.schedule-dialog.select-publish-date-label': 'Publiceren op',
  /** The toast description that will be shown when the user has a release perspective which is now archived */
  'release.toast.archived-release.description': 'Deze release is losgemaakt',
  /** The toast title that will be shown when the user has a release perspective which is now archived */
  'release.toast.archived-release.title': "De '{{title}}' release is gearchiveerd",
  /** The toast title that will be shown the creating a release fails */
  'release.toast.create-release-error.title': 'Aanmaken van release mislukt',
  /** Error toast for deleting a scheduled draft */
  'release.toast.delete-schedule-draft.error':
    'Het is niet gelukt om het geplande conceptdocument <strong>{{title}}</strong> te verwijderen: {{error}}',
  /** Success toast for deleting a scheduled draft */
  'release.toast.delete-schedule-draft.success':
    'Het geplande conceptdocument <strong>{{title}}</strong> is verwijderd.',
  /** The toast title shown when saving edits to a release's details fails */
  'release.toast.edit-release-error.title': 'Opslaan van release-details mislukt',
  /** The toast title that will be shown when the user has a release perspective which is now deleted
   * @deprecated – no longer needed
   * */
  'release.toast.not-found-release.title': "De release '{{title}}' kon niet worden gevonden",
  /** Error toast for pausing a scheduled draft */
  'release.toast.pause-scheduled-draft.error':
    'Het pauzeren van het geplande conceptdocument <strong>{{title}}</strong> is mislukt: {{error}}',
  /** Error toast for running a scheduled publish immediately */
  'release.toast.publish-scheduled-draft.error':
    'Het is niet gelukt om het geplande conceptdocument <strong>{{title}}</strong> onmiddellijk te publiceren: {{error}}',
  /** Success toast for running a scheduled publish immediately */
  'release.toast.publish-scheduled-draft.success':
    'Het geplande conceptdocument <strong>{{title}}</strong> is gepubliceerd.',
  /** The toast description that will be shown when the user has a release perspective which is now published */
  'release.toast.published-release.description': 'Deze release is losgemaakt',
  /** The toast title that will be shown when the user has a release perspective which is now published */
  'release.toast.published-release.title': "De '{{title}}' release is gepubliceerd",
  /** The toast title shown when a link selects a release in a studio with content releases off. `{{name}}` is the release id from the link */
  'release.toast.releases-off-perspective.title':
    'Releases staan uit in deze studio, dus deze link wordt geopend zonder de bijbehorende release',
  /** Error toast for rescheduling a draft */
  'release.toast.reschedule-scheduled-draft.error':
    'Het is niet gelukt om het geplande conceptdocument <strong>{{title}}</strong> opnieuw te plannen: {{error}}',
  /** Success toast for rescheduling a draft */
  'release.toast.reschedule-scheduled-draft.success':
    'Het geplande conceptdocument <strong>{{title}}</strong> is opnieuw gepland.',
  /** Error toast for scheduling a paused draft */
  'release.toast.schedule-publish.error': 'Het plannen van het concept is mislukt: {{error}}',
  /** Success toast for scheduling a paused draft */
  'release.toast.schedule-publish.success': 'Concept succesvol gepland',
  /** The toast title that will be shown when the user has a scheduled draft perspective which is now published */
  'release.toast.scheduled-draft-published.title': 'Het geplande conceptdocument is gepubliceerd',
  /** Label for when a version of a document has already been added to the release */
  'release.tooltip.already-added': 'Een versie van dit document is al toegevoegd',
  /** Label for when a release is scheduled / scheduling and a user can't add a document version to it */
  'release.tooltip.locked':
    'Deze release is gepland. Annuleer de planning om meer documenten toe te voegen.',
  /** Label for the release type 'as soon as possible' */
  'release.type.asap': 'Zo snel mogelijk',
  /** Label for the release type 'at time', meaning it's a release with a scheduled date */
  'release.type.scheduled': 'Op tijd',
  /** Label for the release type 'undecided' */
  'release.type.undecided': 'Onbeslist',
  /** Tooltip for the dropdown to show all versions of document */
  'release.version-list.tooltip': 'Bekijk alle documentversies',

  /** Button text for contacting support in the releases misconfiguration dialog */
  'releases.upsell.misconfiguration.contact-support': 'Contact Ondersteuning',
  /** Header for the releases misconfiguration dialog */
  'releases.upsell.misconfiguration.header': 'Configuratieprobleem met content releases',
  /** Message shown in the releases misconfiguration dialog */
  'releases.upsell.misconfiguration.message':
    'Content releases zijn ingeschakeld voor uw project, maar er lijkt een configuratieprobleem te zijn met uw release limieten. Neem contact op met de ondersteuning om uw content releases correct te configureren.',

  /** Confirm button text for the schedule publish dialog */
  'schedule-publish-dialog.confirm': 'Plannen',
  /** Description for the schedule publish dialog */
  'schedule-publish-dialog.description': 'Selecteer wanneer dit document gepubliceerd moet worden.',
  /** Header for the schedule publish dialog */
  'schedule-publish-dialog.header': 'Plan concept voor publicatie',

  /** Title for a scheduled draft release */
  'scheduled-drafts.release.title': 'Geplande publicatie',

  /** Label for the dataset of the workspace whose schema failed to compile */
  'schema-errors.location.dataset': 'Dataset',
  /** Label for the project ID of the workspace whose schema failed to compile */
  'schema-errors.location.project-id': 'Project-ID',
  /** Label for the source within the workspace whose schema failed to compile
   * @deprecated no longer in use
   */
  'schema-errors.location.source': 'Bron',
  /** Title for the section naming the workspace whose schema failed to compile */
  'schema-errors.location.title': 'Foutlocatie',
  /** Label for the workspace whose schema failed to compile */
  'schema-errors.location.workspace': 'Workspace',
  /** Title for the schema errors screen */
  'schema-errors.title': 'Schemafouten',

  /** Accessibility label to open search action when the search would go fullscreen (eg on narrower screens) */
  'search.action-open-aria-label': 'Zoeken openen',
  /** Action label for adding a search filter */
  'search.action.add-filter': 'Filter toevoegen',
  /** Action label for clearing search filters */
  'search.action.clear-filters': 'Filters wissen',
  /** Label for action to clear recent searches */
  'search.action.clear-recent-searches': 'Recente zoekopdrachten wissen',
  /** Accessibility label for action to clear all currently applied document type filters */
  'search.action.clear-type-filters-aria-label': 'Aangevinkte filters wissen',
  /** Label for action to clear all currently applied document type filters */
  'search.action.clear-type-filters-label': 'Wissen',
  /** Accessibility label for when the search is full screen (on narrow screens) and you want to close the search */
  'search.action.close-search-aria-label': 'Zoeken sluiten',
  /** Accessibility label for filtering by document type */
  'search.action.filter-by-document-type-aria-label': 'Filteren op documenttype',
  /** Accessibility action label for removing an already applied search filter */
  'search.action.remove-filter-aria-label': 'Filter verwijderen',
  /**
   * Text displayed when either no document type(s) have been selected, or we need a fallback,
   * eg "Search for all types".
   */
  'search.action.search-all-types': 'Zoek alle documenten',
  /**
   * Text displayed when we are able to determine one or more document types that will be used for
   * searching, and can fit within the space assigned by the design.
   */
  'search.action.search-specific-types': 'Zoeken naar {{types, list}}',
  /**
   * Text displayed when we are able to determine one or more document types that will be used for
   * searching, but cannot list them all within the space assigned by the design, so we need an
   * additional "and X more" suffix. Allows using pluralization suffixes, eg `_one`, `_other` etc.
   */
  'search.action.search-specific-types-truncated': undefined, // 'Search for {{types, list}} +{{count}} more'
  /** Dialog title for action to select an asset of unknown type */
  'search.action.select-asset': 'Selecteer asset',
  /** Dialog title for action to select a file asset */
  'search.action.select-asset_file': 'Selecteer bestand',
  /** Dialog title for action to select an image asset */
  'search.action.select-asset_image': 'Selecteer afbeelding',
  /** Accessibility label for when the search is full screen (on narrow screens) and you want to hide filters */
  'search.action.toggle-filters-aria-label_hide': 'Verberg filters',
  /** Accessibility label for when the search is full screen (on narrow screens) and you want to show filters */
  'search.action.toggle-filters-aria-label_show': 'Toon filters',
  /** Label for when the search is full screen (on narrow screens) and you want to hide filters */
  'search.action.toggle-filters-label_hide': 'Filters verbergen',
  /** Label for when the search is full screen (on narrow screens) and you want to show filters */
  'search.action.toggle-filters-label_show': 'Filters tonen',
  /** Tooltip text for the global search button */
  'search.button.tooltip': 'Zoeken',
  /**
   * A list of provided types (use `list` formatter preferably).
   */
  'search.document-type-list': '{{types, list}}',
  /**
   * In the context of a list of document types - no filtering selection has been done,
   * thus the default is "all types".
   */
  'search.document-type-list-all-types': 'Alle typen',
  /**
   * A list of provided types that has been truncated - more types are included but not displayed,
   * thus we need to indicate that there are more. Allows using pluralization suffixes,
   * eg `_one`, `_other` etc.
   */
  'search.document-type-list-truncated': undefined, // '{{types, list}} +{{count}} more'
  /** Accessibility label for list displaying the available document types */
  'search.document-types-aria-label': 'Documenttypen',
  /** Label for when no document types matching the filter are found */
  'search.document-types-no-matches-found': 'Geen overeenkomsten voor {{filter}}',
  /** Description for error when a filter cannot be displayed, describes that you should check the schema */
  'search.error.display-filter-description':
    'Dit kan duiden op ongeldige opties gedefinieerd in uw schema.',
  /** Title for error when a filter cannot be displayed (mainly a developer-oriented error) */
  'search.error.display-filter-title':
    'Er is een fout opgetreden bij het weergeven van deze filter.',
  /** Description for error when no valid asset source is found, describes that you should check the the current studio config */
  'search.error.no-valid-asset-source-check-config-description':
    'Zorg ervoor dat het is ingeschakeld in uw studio configuratiebestand.',
  /** Description for error when no valid asset source is found, describes that only the default asset is supported */
  'search.error.no-valid-asset-source-only-default-description':
    'Momenteel wordt alleen de standaard asset bron ondersteund.',
  /** Title for error when no valid asset sources found */
  'search.error.no-valid-asset-source-title': 'Geen geldige asset bronnen gevonden.',
  /** Helpful description for when search returned an error that we are not able to describe in detail */
  'search.error.unspecified-error-help-description':
    'Probeer het opnieuw of controleer uw verbinding',
  /** Title label for when search returned an error that we are not able to describe in detail */
  'search.error.unspecified-error-title': 'Er is iets misgegaan tijdens het zoeken',
  /**
   * Label for "All fields", a label that appears above the list of available fields when filtering.
   * If one or more document type has been chosen as filter, this label is replaced with a group of
   * fields per selected document type
   */
  'search.filter-all-fields-header': 'Alle velden',
  /** Label for the action of changing from one file to a different file in asset search filter */
  'search.filter-asset-change_file': 'Wijzig bestand',
  /** Label for the action of changing from one image to a different image in asset search filter */
  'search.filter-asset-change_image': 'Wijzig afbeelding',
  /** Label for the action of clearing the currently selected asset in an image/file filter */
  'search.filter-asset-clear': 'Wissen',
  /** Label for the action of selecting a file in asset search filter */
  'search.filter-asset-select_file': 'Selecteer bestand',
  /** Label for the action of selecting an image in asset search filter */
  'search.filter-asset-select_image': 'Selecteer afbeelding',
  /** Label for boolean filter - false */
  'search.filter-boolean-false': 'Onwaar',
  /** Label for boolean filter - true */
  'search.filter-boolean-true': 'Waar',
  /** Accessibility label for list that lets you filter fields by title, when adding a new filter in search */
  'search.filter-by-title-aria-label': 'Filter op titel',
  /** Accessibility label for date filter input */
  'search.filter-date-aria-label': 'Datum',
  /** Accessibility label for selecting end date on the date range search filter */
  'search.filter-date-range-end-date-aria-label': 'Einddatum',
  /** Accessibility label for selecting start date on the date range search filter */
  'search.filter-date-range-start-date-aria-label': 'Startdatum',
  /**
   * Label for "Days"/"Months"/"Years" when selecting it as unit in "X days ago" search filter.
   * Capitalized, as it would be listed in a dropdown.
   */
  'search.filter-date-unit_days': 'Dagen',
  'search.filter-date-unit_months': 'Maanden',
  'search.filter-date-unit_years': 'Jaren',
  /** Accessibility label for selecting the unit (day/month/year) when adding "X days ago" search filter */
  'search.filter-date-unit-aria-label': 'Selecteer eenheid',
  /** Accessibility label for the input value (days/months/years) when adding "X days ago" search filter */
  'search.filter-date-value-aria-label': 'Waarde van eenheid',
  /** Label for "field description" shown in tooltip when navigating list of possible fields to filter */
  'search.filter-field-tooltip-description': 'Veldbeschrijving',
  /** Label for "field name" shown in tooltip when navigating list of possible fields to filter */
  'search.filter-field-tooltip-name': 'Veldnaam',
  /** Label for "Used in document types", a list of the document types a field appears in. Shown in tooltip when navigating list of possible fields to filter */
  'search.filter-field-tooltip-used-in-document-types': 'Gebruikt in documenttypen',
  /** Label for when no fields/filters are found for the given term */
  'search.filter-no-matches-found': 'Geen overeenkomsten voor {{filter}}',
  /** Placeholder value for maximum numeric value filter */
  'search.filter-number-max-value-placeholder': 'Maximale waarde',
  /** Placeholder value for minimum numeric value filter */
  'search.filter-number-min-value-placeholder': 'Minimale waarde',
  /** Placeholder value for the number filter */
  'search.filter-number-value-placeholder': 'Waarde',
  /** Placeholder for the "Filter" input, when narrowing possible fields/filters */
  'search.filter-placeholder': 'Filter',
  /** Label for the action of clearing the currently selected document in a reference filter */
  'search.filter-reference-clear': 'Wissen',
  /**
   * Label for "shared fields", a label that appears above a list of fields that all filtered types
   * have in common, when adding a new filter. For instance, if "book" and "employee" both have a
   * "title" field, this field would be listed under "shared fields".
   * */
  'search.filter-shared-fields-header': 'Gedeelde velden',
  /** Placeholder value for the string filter */
  'search.filter-string-value-placeholder': 'Waarde',
  /** Label/placeholder prompting user to select one of the predefined, allowed values for a string field */
  'search.filter-string-value-select-predefined-value': 'Selecteer…',
  /** Accessibility label for the "Filters" list, that is shown when using "Add filter" in search (singular) */
  'search.filters-aria-label_one': 'Filter',
  /** Accessibility label for the "Filters" list, that is shown when using "Add filter" in search (plural) */
  'search.filters-aria-label_other': 'Filters',
  /** Label for instructions on how to use the search - displayed when no recent searches are available */
  'search.instructions': 'Gebruik <ControlsIcon/> om uw zoekopdracht te verfijnen',
  /** Helpful description for when no search results are found */
  'search.no-results-help-description': 'Probeer een ander trefwoord of pas uw filters aan',
  /** Title label for when no search results are found */
  'search.no-results-title': 'Geen resultaten gevonden',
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
    '<Field/> <Operator>heeft</Operator> <Value>{{count}} item</Value>',
  'search.operator.array-count-equal.description_other':
    '<Field/> <Operator>heeft</Operator> <Value>{{count}} items</Value>',
  'search.operator.array-count-equal.name': 'hoeveelheid is',
  'search.operator.array-count-gt.description_one':
    '<Field/> <Operator>heeft ></Operator> <Value>{{count}} item</Value>',
  'search.operator.array-count-gt.description_other':
    '<Field/> <Operator>heeft ></Operator> <Value>{{count}} items</Value>',
  'search.operator.array-count-gt.name': 'hoeveelheid groter dan',
  'search.operator.array-count-gte.description_one':
    '<Field/> <Operator>heeft ≥</Operator> <Value>{{count}} item</Value>',
  'search.operator.array-count-gte.description_other':
    '<Field/> <Operator>heeft ≥</Operator> <Value>{{count}} items</Value>',
  'search.operator.array-count-gte.name': 'hoeveelheid groter dan of gelijk aan',
  'search.operator.array-count-lt.description_one':
    '<Field/> <Operator>heeft <</Operator> <Value>{{count}} item</Value>',
  'search.operator.array-count-lt.description_other':
    '<Field/> <Operator>heeft <</Operator> <Value>{{count}} items</Value>',
  'search.operator.array-count-lt.name': 'hoeveelheid minder dan',
  'search.operator.array-count-lte.description_one':
    '<Field/> <Operator>heeft ≤</Operator> <Value>{{count}} item</Value>',
  'search.operator.array-count-lte.description_other':
    '<Field/> <Operator>heeft ≤</Operator> <Value>{{count}} items</Value>',
  'search.operator.array-count-lte.name': 'hoeveelheid minder dan of gelijk aan',
  'search.operator.array-count-not-equal.description_one':
    '<Field/> <Operator>heeft niet</Operator> <Value>{{count}} item</Value>',
  'search.operator.array-count-not-equal.description_other':
    '<Field/> <Operator>heeft niet</Operator> <Value>{{count}} items</Value>',
  'search.operator.array-count-not-equal.name': 'hoeveelheid is niet',
  /**
   * Array should have a count within the range of given filter values.
   * Gets passed `{{from}}` and `{{to}}` values.
   **/
  'search.operator.array-count-range.description':
    '<Field/> <Operator>heeft tussen</Operator> <Value>{{from}} → {{to}} items</Value>',
  'search.operator.array-count-range.name': 'hoeveelheid ligt tussen',
  'search.operator.array-list-includes.description':
    '<Field/> <Operator>bevat</Operator> <Value>{{value}}</Value>',
  'search.operator.array-list-includes.name': 'bevat',
  'search.operator.array-list-not-includes.description':
    '<Field/> <Operator>bevat niet</Operator> <Value>{{value}}</Value>',
  'search.operator.array-list-not-includes.name': 'bevat niet',
  'search.operator.array-reference-includes.description':
    '<Field/> <Operator>bevat</Operator> <Value>{{value}}</Value>',
  'search.operator.array-reference-includes.name': 'bevat',
  'search.operator.array-reference-not-includes.description':
    '<Field/> <Operator>bevat niet</Operator> <Value>{{value}}</Value>',
  'search.operator.array-reference-not-includes.name': 'bevat niet',
  'search.operator.asset-file-equal.description':
    '<Field/> <Operator>is</Operator> <Value>{{value}}</Value>',
  'search.operator.asset-file-equal.name': 'is',
  'search.operator.asset-file-not-equal.description':
    '<Field/> <Operator>is niet</Operator> <Value>{{value}}</Value>',
  'search.operator.asset-file-not-equal.name': 'is niet',
  'search.operator.asset-image-equal.description':
    '<Field/> <Operator>is</Operator> <Value>{{value}}</Value>',
  'search.operator.asset-image-equal.name': 'is',
  'search.operator.asset-image-not-equal.description':
    '<Field/> <Operator>is niet</Operator> <Value>{{value}}</Value>',
  'search.operator.asset-image-not-equal.name': 'is niet',
  /**
   * Boolean value should be the given filter value (true/false).
   * Context passed is `true` and `false`, allowing for more specific translations:
   * - `search.operator.boolean-equal.description_true`
   * - `search.operator.boolean-equal.description_false`
   */
  'search.operator.boolean-equal.description':
    '<Field/> <Operator>is</Operator> <Value>{{value}}</Value>',
  'search.operator.boolean-equal.name': 'is',
  'search.operator.date-after.description':
    '<Field/> <Operator>is na</Operator> <Value>{{value}}</Value>',
  'search.operator.date-after.name': 'na',
  'search.operator.date-before.description':
    '<Field/> <Operator>is voor</Operator> <Value>{{value}}</Value>',
  'search.operator.date-before.name': 'voor',
  'search.operator.date-equal.description':
    '<Field/> <Operator>is</Operator> <Value>{{value}}</Value>',
  'search.operator.date-equal.name': 'is',
  'search.operator.date-last.description':
    '<Field/> <Operator>is in de laatste</Operator> <Value>{{value}}</Value>',
  'search.operator.date-last.name': 'laatste',
  'search.operator.date-not-equal.description':
    '<Field/> <Operator>is niet</Operator> <Value>{{value}}</Value>',
  'search.operator.date-not-equal.name': 'is niet',
  'search.operator.date-range.description': '<Field/> <Operator>ligt tussen</Operator> <Value/>',
  'search.operator.date-range.name': 'is tussen',
  'search.operator.date-time-after.description':
    '<Field/> <Operator>is na</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-after.name': 'na',
  'search.operator.date-time-before.description':
    '<Field/> <Operator>is voor</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-before.name': 'voor',
  'search.operator.date-time-equal.description':
    '<Field/> <Operator>is</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-equal.name': 'is',
  'search.operator.date-time-last.description':
    '<Field/> <Operator>is in de laatste</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-last.name': 'laatste',
  'search.operator.date-time-not-equal.description':
    '<Field/> <Operator>is niet</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-not-equal.name': 'is niet',
  'search.operator.date-time-range.description': '<Field/> <Operator>is tussen</Operator> <Value/>',
  'search.operator.date-time-range.name': 'is tussen',
  'search.operator.defined.description':
    '<Field/> <Operator>is</Operator> <Value>niet leeg</Value>',
  'search.operator.defined.name': 'niet leeg',
  'search.operator.not-defined.description': '<Field/> <Operator>is</Operator> <Value>leeg</Value>',
  'search.operator.not-defined.name': 'leeg',
  'search.operator.number-equal.description':
    '<Field/> <Operator>is</Operator> <Value>{{value}}</Value>',
  'search.operator.number-equal.name': 'is',
  'search.operator.number-gt.description':
    '<Field/> <Operator>></Operator> <Value>{{value}}</Value>',
  'search.operator.number-gt.name': 'groter dan',
  'search.operator.number-gte.description':
    '<Field/> <Operator>≥</Operator> <Value>{{value}}</Value>',
  'search.operator.number-gte.name': 'groter dan of gelijk aan',
  'search.operator.number-lt.description':
    '<Field/> <Operator><</Operator> <Value>{{value}}</Value>',
  'search.operator.number-lt.name': 'minder dan',
  'search.operator.number-lte.description':
    '<Field/> <Operator>≤</Operator> <Value>{{value}}</Value>',
  'search.operator.number-lte.name': 'minder dan of gelijk aan',
  'search.operator.number-not-equal.description':
    '<Field/> <Operator>is niet</Operator> <Value>{{value}}</Value>',
  'search.operator.number-not-equal.name': 'is niet',
  'search.operator.number-range.description':
    '<Field/> <Operator>ligt tussen</Operator> <Value>{{from}} → {{to}}</Value>',
  'search.operator.number-range.name': 'ligt tussen',
  'search.operator.portable-text-contains.description':
    '<Field/> <Operator>bevat</Operator> <Value>{{value}}</Value>',
  'search.operator.portable-text-contains.name': 'bevat',
  'search.operator.portable-text-equal.description':
    '<Field/> <Operator>is</Operator> <Value>{{value}}</Value>',
  'search.operator.portable-text-equal.name': 'is',
  'search.operator.portable-text-not-contains.description':
    '<Field/> <Operator>bevat niet</Operator> <Value>{{value}}</Value>',
  'search.operator.portable-text-not-contains.name': 'bevat niet',
  'search.operator.portable-text-not-equal.description':
    '<Field/> <Operator>is niet</Operator> <Value>{{value}}</Value>',
  'search.operator.portable-text-not-equal.name': 'is niet',
  'search.operator.reference-asset-file.description':
    '<Field/> <Operator>→</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-asset-file.name': 'bestand',
  'search.operator.reference-asset-image.description':
    '<Field/> <Operator>→</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-asset-image.name': 'afbeelding',
  'search.operator.reference-document.description':
    '<Field/> <Operator>→</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-document.name': 'document',
  'search.operator.reference-equal.description':
    '<Field/> <Operator>is</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-equal.name': 'is',
  'search.operator.reference-not-equal.description':
    '<Field/> <Operator>is niet</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-not-equal.name': 'is niet',
  'search.operator.slug-contains.description':
    '<Field/> <Operator>bevat</Operator> <Value>{{value}}</Value>',
  'search.operator.slug-contains.name': 'bevat',
  'search.operator.slug-equal.description':
    '<Field/> <Operator>is</Operator> <Value>{{value}}</Value>',
  'search.operator.slug-equal.name': 'is',
  'search.operator.slug-not-contains.description':
    '<Field/> <Operator>bevat niet</Operator> <Value>{{value}}</Value>',
  'search.operator.slug-not-contains.name': 'bevat niet',
  'search.operator.slug-not-equal.description':
    '<Field/> <Operator>is niet</Operator> <Value>{{value}}</Value>',
  'search.operator.slug-not-equal.name': 'is niet',
  'search.operator.string-contains.description':
    '<Field/> <Operator>bevat</Operator> <Value>{{value}}</Value>',
  'search.operator.string-contains.name': 'bevat',
  'search.operator.string-equal.description':
    '<Field/> <Operator>is</Operator> <Value>{{value}}</Value>',
  'search.operator.string-equal.name': 'is',
  'search.operator.string-list-equal.description':
    '<Field/> <Operator>is</Operator> <Value>{{value}}</Value>',
  'search.operator.string-list-equal.name': 'is',
  'search.operator.string-list-not-equal.description':
    '<Field/> <Operator>is niet</Operator> <Value>{{value}}</Value>',
  'search.operator.string-list-not-equal.name': 'is niet',
  'search.operator.string-not-contains.description':
    '<Field/> <Operator>bevat niet</Operator> <Value>{{value}}</Value>',
  'search.operator.string-not-contains.name': 'bevat niet',
  'search.operator.string-not-equal.description':
    '<Field/> <Operator>is niet</Operator> <Value>{{value}}</Value>',
  'search.operator.string-not-equal.name': 'is niet',
  /** Label for the "Best match" search ordering type */
  'search.ordering.best-match-label': 'Beste overeenkomst',
  /** Label for the "Created: Oldest first" search ordering type */
  'search.ordering.created-ascending-label': 'Aangemaakt: Oudste eerst',
  /** Label for the "Created: Newest first" search ordering type */
  'search.ordering.created-descending-label': 'Aangemaakt: Nieuwste eerst',
  /** Label for the "Updated: Oldest first" search ordering type */
  'search.ordering.updated-ascending-label': 'Bijgewerkt: Oudste eerst',
  /** Label for the "Updated: Newest first" search ordering type */
  'search.ordering.updated-descending-label': 'Bijgewerkt: Nieuwste eerst',
  /** Placeholder text for the global search input field */
  'search.placeholder': 'Zoeken',
  /** Accessibility label for the recent searches section, shown when no valid search terms has been given */
  'search.recent-searches-aria-label': 'Recente zoekopdrachten',
  /** Label/heading shown for the recent searches section */
  'search.recent-searches-label': 'Recente zoekopdrachten',
  /** Accessibility label for the search results section, shown when the user has typed valid terms */
  'search.search-results-aria-label': 'Zoekresultaten',

  /** Accessibility label for the navbar status button */
  'status-button.aria-label': 'Configuratiestatus',

  'time-zone.action.search-for-timezone-placeholder': 'Zoek naar een stad of tijdzone',
  'time-zone.action.select-local-time-zone': 'Selecteer lokale tijdzone',
  'time-zone.dialog-info.content-releases':
    'De geselecteerde tijdzone zal veranderen hoe data wordt weergegeven in content releases.',
  'time-zone.dialog-info.input':
    'De geselecteerde tijdzone zal veranderen hoe data alleen voor deze invoer in dit document wordt weergegeven.',
  'time-zone.dialog-info.scheduled-publishing':
    "De geselecteerde tijdzone zal veranderen hoe data wordt weergegeven in schema's.",
  'time-zone.local-time': 'lokale tijd',
  'time-zone.time-zone': 'Tijdzone',
  /**
   * Tooltip content for the time zone dialog
   * @deprecated no longer in use
   */
  'time-zone.time-zone-tooltip-content-releases':
    'Releases worden weergegeven in {{alternativeName}} GMT{{offset}}',
  'time-zone.time-zone-tooltip-input':
    '<em>{{title}}</em> wordt weergegeven in {{alternativeName}} GMT{{offset}}',
  /**
   * Tooltip content for the time zone dialog
   * @deprecated no longer in use
   */
  'time-zone.time-zone-tooltip-scheduled-publishing':
    "Schema's worden weergegeven in {{alternativeName}} GMT{{offset}}",

  /** Title for the changes tooltip in the history inspector*/
  'timeline.changes.title': 'Wijzigingen door',
  /** Description for error when the timeline for the given document can't be loaded */
  'timeline.error.load-document-changes-description':
    'Documentgeschiedenistransacties zijn niet beïnvloed.',
  /** Title for error when the timeline for the given document can't be loaded */
  'timeline.error.load-document-changes-title':
    'Er is een fout opgetreden bij het ophalen van documentwijzigingen.',
  /** Description for error when the timeline for the given document can't be loaded */
  'timeline.error.load-document-changes-version-description':
    'Schakel de events API in via de Studio-configuratie om de documentgeschiedenis te bekijken.',
  /** Title for error when the timeline for the given version document can't be loaded */
  'timeline.error.load-document-changes-version-title':
    'Versie documentgeschiedenis is alleen beschikbaar via de Events API.',
  /** Error description for when the document doesn't have history */
  'timeline.error.no-document-history-description':
    'Wanneer u de inhoud van het document wijzigt, zullen de documentversies in dit menu verschijnen.',
  /** Error title for when the document doesn't have history */
  'timeline.error.no-document-history-title': 'Geen documentgeschiedenis',
  /** Error prompt when revision cannot be loaded */
  'timeline.error.unable-to-load-revision': 'Kan revisie niet laden',
  /** Label for when the timeline item is the latest in the history */
  'timeline.latest': 'Laatste',
  /** Label for latest revision for timeline menu dropdown */
  'timeline.latest-revision': 'Laatste revisie',
  /**
   * Label for latest revision for timeline menu dropdown
   * @deprecated as of `v3.47.0` `timeline.latest-revision` should be used instead. Note: _usage_ of this key is deprecated, but Studios on `< v3.47.0` still require this key to be _defined_
   * */
  'timeline.latest-version': 'Laatste versie',
  /** The aria-label for the list of revisions in the timeline */
  'timeline.list.aria-label': 'Documentrevisies',
  /** Label for loading history */
  'timeline.loading-history': 'Geschiedenis laden…',
  'timeline.no-previous-events': 'Geen eerdere gebeurtenissen',
  /** Label shown in review changes timeline when a document has been created */
  'timeline.operation.created': 'Gemaakt',
  /** Label shown in review changes timeline when a document has been created, with a timestamp */
  'timeline.operation.created_timestamp': 'Gemaakt: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document was initially created */
  'timeline.operation.created-initial': 'Gemaakt',
  /** Label shown in review changes timeline when a document was initially created, with a timestamp */
  'timeline.operation.created-initial_timestamp': 'Gemaakt: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document has been deleted */
  'timeline.operation.deleted': 'Verwijderd',
  /** Label shown in review changes timeline when a document has been deleted, with a timestamp */
  'timeline.operation.deleted_timestamp': 'Verwijderd: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a draft document has been created*/
  'timeline.operation.draft-created': 'Concept aangemaakt',
  /** Label shown in review changes timeline when a draft document has been created, with a timestamp */
  'timeline.operation.draft-created_timestamp': 'Concept aangemaakt: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a draft has been discarded */
  'timeline.operation.draft-discarded': 'Concept verworpen',
  /** Label shown in review changes timeline when a draft has been discarded, with a timestamp */
  'timeline.operation.draft-discarded_timestamp': 'Concept verworpen: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a draft has been edited */
  'timeline.operation.edited-draft': 'Bewerkt',
  /** Label shown in review changes timeline when a draft has been edited, with a timestamp */
  'timeline.operation.edited-draft_timestamp': 'Bewerkt: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document has been edited live */
  'timeline.operation.edited-live': 'Live bewerkt',
  /** Label shown in review changes timeline when a document has been edited live, with a timestamp */
  'timeline.operation.edited-live_timestamp': 'Live bewerkt: {{timestamp, datetime}}',
  /** Label shown in review changes timeline event when transactions have been deleted by retention policy */
  'timeline.operation.history-cleared': 'Verwijderd door retentiebeleid',
  /** Label shown in review changes timeline when a document was published */
  'timeline.operation.published': 'Gepubliceerd',
  /** Label shown in review changes timeline when a document was published, with a timestamp */
  'timeline.operation.published_timestamp': 'Gepubliceerd: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document was unpublished */
  'timeline.operation.unpublished': 'Niet gepubliceerd',
  /** Label shown in review changes timeline when a document was unpublished, with a timestamp */
  'timeline.operation.unpublished_timestamp': 'Niet gepubliceerd: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document version has been created */
  'timeline.operation.version-created': 'Versie aangemaakt',
  /** Label shown in review changes timeline when a document version has been created, with a timestamp */
  'timeline.operation.version-created_timestamp': 'Versie aangemaakt: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document version has been discarded */
  'timeline.operation.version-discarded': 'Versie verworpen',
  /** Label shown in review changes timeline when a document version has been discarded, with a timestamp */
  'timeline.operation.version-discarded_timestamp': 'Versie verworpen: {{timestamp, datetime}}',
  /**
   * Label for determining since which version the changes for timeline menu dropdown are showing.
   * Receives the time label as a parameter (`timestamp`).
   */
  'timeline.since': 'Sinds: {{timestamp, datetime}}',
  /** Label for missing change version for timeline menu dropdown are showing */
  'timeline.since-version-missing': 'Sinds: onbekende versie',

  /** Aria label for the action buttons in the PTE toolbar */
  'toolbar.portable-text.action-button-aria-label': '{{action}}',

  /** Accessibility label for the breadcrumb menu */
  'tree-editing-dialog.breadcrumbs.menu': 'Broodkruimelmenu',
  /** Title placeholder for search input in array of objects */
  'tree-editing-dialog.search-placeholder': 'Zoeken',
  /** Menu aria label for the search menu */
  'tree-editing-dialog.search.menu-label': 'Zoekmenu',
  /** Title label for when no search results are found on the tree of objects */
  'tree-editing-dialog.search.no-results-title': 'Geen resultaten gevonden',
  /** Label to close the sidebar */
  'tree-editing-dialog.sidebar.action.close': 'Zijbalk sluiten',
  /** Collapse label the menu item in the sidebar  */
  'tree-editing-dialog.sidebar.action.collapse': 'Inklappen',
  /** Label to close the dialog */
  'tree-editing-dialog.sidebar.action.done': 'Klaar',
  /** Exapnd label the menu item in the sidebar  */
  'tree-editing-dialog.sidebar.action.expand': 'Uitklappen',
  /** Label to open the sidebar */
  'tree-editing-dialog.sidebar.action.open': 'Zijbalk openen',

  /** Label for action to claim a project created through unauthenticated provisioning */
  'user-menu.action.claim-project': 'Dit project claimen',
  /** Label for button showing the free trial days left */
  'user-menu.action.free-trial_one': '{{count}} dag over in proefperiode',
  'user-menu.action.free-trial_other': '{{count}} dagen over in proefperiode',
  /** Label for the button showed after trial ended */
  'user-menu.action.free-trial-finished': 'Upgrade van gratis',
  /** Label for action to invite members to the current sanity project */
  'user-menu.action.invite-members': 'Leden uitnodigen',
  /** Accessibility label for action to invite members to the current sanity project */
  'user-menu.action.invite-members-aria-label': 'Leden uitnodigen',
  /** Label for action to manage the current sanity project */
  'user-menu.action.manage-project': 'Project beheren',
  /** Accessibility label for the action to manage the current project */
  'user-menu.action.manage-project-aria-label': 'Project beheren',
  /** Tooltip helper text when portable text annotation is disabled for empty block*/
  'user-menu.action.portable-text.annotation-disabled_empty-block':
    'Kan {{name}} niet toepassen op leeg blok',
  /** Tooltip helper text when portable text annotation is disabled for multiple blocks */
  'user-menu.action.portable-text.annotation-disabled_multiple-blocks':
    'Kan {{name}} niet toepassen op meerdere blokken',
  /** Label for action to sign out of the current sanity project */
  'user-menu.action.sign-out': 'Uitloggen',
  /** Title for appearance section for the current studio (dark / light / system scheme) */
  'user-menu.appearance-title': 'Uiterlijk',
  /** Label for close menu button for user menu */
  'user-menu.close-menu': 'Menu sluiten',
  /** Description for using the "dark theme" in the appearance user menu */
  'user-menu.color-scheme.dark-description': 'Gebruik donker uiterlijk',
  /** Title for using the "dark theme" in the appearance user menu */
  'user-menu.color-scheme.dark-title': 'Donker',
  /** Description for using the "light theme" in the appearance user menu */
  'user-menu.color-scheme.light-description': 'Gebruik licht uiterlijk',
  /** Title for using the "light theme" in the appearance user menu */
  'user-menu.color-scheme.light-title': 'Licht',
  /** Description for using "system apparence" in the appearance user menu */
  'user-menu.color-scheme.system-description': 'Gebruik systeemuiterlijk',
  /** Title for using system apparence in the appearance user menu */
  'user-menu.color-scheme.system-title': 'Systeem',
  /** Title for locale section for the current studio */
  'user-menu.locale-title': 'Taal',
  /** Label for tooltip to show which provider the currently logged in user is using */
  'user-menu.login-provider': 'Ingelogd met {{providerTitle}}',
  /** Label for open menu button for user menu */
  'user-menu.open-menu': 'Menu openen',

  /** Placeholder of every search field that filters variant definitions: the Variants overview and the variant creation form's picker */
  'variants.definitions.search.placeholder': 'Variantdefinities zoeken…',
  /** In a list of variant definitions, the heading above the ones the document has a version in, with how many */
  'variants.definitions.section.of-document': undefined, // 'Variants of this document ({{count}})'
  /** In a list of variant definitions, the heading above the ones the document has no version in yet */
  'variants.definitions.section.other': 'Andere varianten',

  /** Label for other users' agent bundle versions */
  'version.agent-bundle.agent-changes': 'Agentwijzigingen',
  /** Label for the current user's agent bundle versions */
  'version.agent-bundle.proposed-changes': 'Voorgestelde wijzigingen',

  /**
   * Label for action to add a workspace (currently a developer-oriented action, as this will
   * lead to the documentation on workspace configuration)
   */
  'workspaces.action.add-workspace': 'Werkruimte toevoegen',
  /**
   * Label for action to choose a different workspace, in the case where you are not logged in,
   * have selected a workspace, and are faced with the authentication options for the selected
   * workspace. In other words, label for the action shown when you have reconsidered which
   * workspace to authenticate in.
   */
  'workspaces.action.choose-another-workspace': 'Kies een andere werkruimte',
  /** Label for title to switch workspace before workspaces are listed */
  'workspaces.action.switch-workspace': 'Werkruimte wisselen',
  /** Label for heading that indicates that you can choose your workspace */
  'workspaces.choose-your-workspace-label': 'Kies uw werkruimte',
  /** Label for the workspace menu */
  'workspaces.select-workspace-aria-label': 'Selecteer werkruimte',
  /** Button label for opening the workspace switcher */
  'workspaces.select-workspace-label': 'Selecteer werkruimte',
  /** Tooltip for the workspace menu */
  'workspaces.select-workspace-tooltip': 'Werkruimte selecteren',
  /** Title for Workplaces dropdown menu */
  'workspaces.title': 'Werkruimtes',
})
