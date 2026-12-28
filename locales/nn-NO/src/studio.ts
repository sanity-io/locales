import {removeUndefinedLocaleResources} from 'sanity'

export default removeUndefinedLocaleResources({
  /** "Configuration issue" header */
  'about-dialog.configuration-issue.header': 'Konfigurasjonsproblem oppdaga',
  /** Message shown if sanity.cli.ts is missing deployment.appId */
  'about-dialog.configuration-issue.missing-appid':
    'Automatiske oppdateringar er aktivert, men ingen <code>deployment.appId</code> er konfigurert i <code>sanity.cli.ts</code>. Denne Studio oppdaterer mot <strong>latest</strong>-kanalen.',
  /** "View documentation" link for auto-updating studios */
  'about-dialog.configuration-issue.missing-appid.view-documentation': 'Sjå dokumentasjon',
  /** "Disabled" status for auto-updates in About-dialog */
  'about-dialog.version-info.auto-updates.disabled': 'Deaktivert',
  /** "Enabled" status for auto-updates in About-dialog */
  'about-dialog.version-info.auto-updates.enabled': 'Aktivert',
  /** @deprecated "Auto Updates" status header in About-dialog */
  'about-dialog.version-info.auto-updates.header': 'Automatiske oppdateringar',
  /** "How to enable" next to Disabled state for Auto updates in version info dialog */
  'about-dialog.version-info.auto-updates.how-to-enable': 'Aktiver',
  /** "Manage version" link text */
  'about-dialog.version-info.auto-updates.manage-version': 'Handter versjon',
  /** Text displayed on the "Copy to clipboard"-button after clicked */
  'about-dialog.version-info.copy-to-clipboard-button.copied-text':
    'Kopiert til utklippstavla. Lukke til med liming!',
  /** "Copy to Clipboard" button text for copying version details from About-dialog */
  'about-dialog.version-info.copy-to-clipboard-button.text': 'Kopier til utklippstavla',
  /** "Current version" header in version info dialog  */
  'about-dialog.version-info.current-version.header': 'Gjeldande versjon',
  /** Deprecation warning in About-dialog: the running (or pinned) version is deprecated */
  'about-dialog.version-info.deprecated.current':
    'v{{version}} er forelda og bør ikkje brukast lenger.',
  /** Deprecation warning in About-dialog: header */
  'about-dialog.version-info.deprecated.header': 'Forelda versjon',
  /** Deprecation warning in About-dialog: what to do when the studio is auto-updating but pinned to the deprecated version */
  'about-dialog.version-info.deprecated.next-step.pinned':
    'Denne Studioen er festa til ein forelda versjon. Vel ein annan versjon i Manage.',
  /** Deprecation warning in About-dialog: what to do when the studio is not auto-updating */
  'about-dialog.version-info.deprecated.next-step.upgrade':
    'Oppdater sanity-pakken til ein nyare versjon og distribuer Studioen på nytt.',
  /** Deprecation warning in About-dialog: link to the upgrade guide for studios that are not auto-updating */
  'about-dialog.version-info.deprecated.next-step.upgrade.learn-how': 'Sjå korleis du oppdaterer',
  /** Deprecation warning in About-dialog: the reason given when the version was deprecated */
  'about-dialog.version-info.deprecated.reason': 'Årsak: {{reason}}',
  /** @deprecated "How to upgrade" link text */
  'about-dialog.version-info.how-to-upgrade': 'Oppdater no',
  /** "Latest version" header in version info dialog */
  'about-dialog.version-info.latest-version.header': 'Siste versjon',
  /** Info text when auto updates is enabled and a new version is available */
  'about-dialog.version-info.new-auto-update-version-available': 'Ny versjon tilgjengeleg',
  /** "New version" header in version info dialog - Note that this is not necessary a *higher* version compared to current:
   *  It's a new version configured for auto updates which in some cases could even be a version below current  */
  'about-dialog.version-info.new-version.text': 'Ny versjon',
  /** "Reload"-button when auto updates is enabled and a new version is available */
  'about-dialog.version-info.reload': 'Last inn på nytt',
  /** "Reload to update"-tooltip when auto updates is enabled and a new version is available */
  'about-dialog.version-info.reload-to-update': 'Last Studio på nytt for å oppdatere',
  /** "Deprecated" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.deprecated': 'Forelda',
  /** "Development" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.development': 'Utvikling',
  /** "New version available" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.new-version-available': 'Ny versjon tilgjengeleg',
  /** "Prerelease" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.prerelease': 'Førutgjeving',
  /** "Up to date" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.up-to-date': 'Oppdatert',
  /** @deprecated "Up to date" status in About-dialog */
  'about-dialog.version-info.up-to-date': 'Oppdatert',
  /** "Upgrade"-button text */
  'about-dialog.version-info.update-button.text': 'Oppdater',
  /** "Upgrade"-button tooltip text */
  'about-dialog.version-info.update-button.tooltip': 'Lær korleis du oppdaterer Sanity Studio',
  /** "User agent" header in About-dialog */
  'about-dialog.version-info.user-agent.header': 'Brukaragent',
  /** "View on GitHub" link from version info dialog */
  'about-dialog.version-info.view-on-github': 'Sjå på GitHub',

  /** The text used in the tooltip shown in the dialog close button */
  'announcement.dialog.close': 'Lukk',
  /** Aria label to be used in the dialog close button */
  'announcement.dialog.close-label': 'Lukk dialog',
  /**Text to be used in the tooltip in the button in the studio announcement card */
  'announcement.floating-button.dismiss': 'Lukk',
  /**Aria label to be used in the floating button in the studio announcement card, to dismiss the card */
  'announcement.floating-button.dismiss-label': 'Avvis kunngjeringar',
  /**Aria label to be used in the floating button in the studio announcement card */
  'announcement.floating-button.open-label': 'Opne kunngjeringar',

  /** Menu item for deleting the asset */
  'asset-source.asset-list.menu.delete': 'Slett',
  /** Menu item for showing where a particular asset is used */
  'asset-source.asset-list.menu.show-usage': 'Vis bruk',
  /** Header in usage dialog for file assets */
  'asset-source.asset-usage-dialog.header_file': 'Dokument som bruker fil',
  /** Header in usage dialog for image assets */
  'asset-source.asset-usage-dialog.header_image': 'Dokument som bruker bilete',
  /** Text shown in usage dialog when loading documents using the selected asset */
  'asset-source.asset-usage-dialog.loading': 'Lastar…',
  /** Browse button text */
  'asset-source.browse-button.text': 'Vel',
  /** Text for cancel action in delete-asset dialog */
  'asset-source.delete-dialog.action.cancel': 'Avbryt',
  /** Text for "confirm delete" action in delete-asset dialog */
  'asset-source.delete-dialog.action.delete': 'Slett',
  /** Dialog header for delete-asset dialog when deleting a file */
  'asset-source.delete-dialog.header_file': 'Slett fil',
  /** Dialog header for delete-asset dialog when deleting an image */
  'asset-source.delete-dialog.header_image': 'Slett bilete',
  /** Text shown in delete dialog when loading documents using the selected asset */
  'asset-source.delete-dialog.loading': 'Lastar…',
  /** Message confirming to delete *named* file */
  'asset-source.delete-dialog.usage-list.confirm-delete-file_named':
    'Du er i ferd med å slette fila <strong>{{filename}}}</strong> og metadataen hennar. Er du sikker?',
  /** Message confirming to delete *unnamed* file */
  'asset-source.delete-dialog.usage-list.confirm-delete-file_unnamed':
    'Du er i ferd med å slette fila og metadataen hennar. Er du sikker?',
  /** Message confirming to delete *named* image */
  'asset-source.delete-dialog.usage-list.confirm-delete-image_named':
    'Du er i ferd med å slette biletet <strong>{{filename}}</strong> og metadataen hans. Er du sikker?',
  /** Message confirming to delete *unnamed* image */
  'asset-source.delete-dialog.usage-list.confirm-delete-image_unnamed':
    'Du er i ferd med å slette biletet og metadataen hans. Er du sikker?',
  /** Alt text showing on image preview in delete asset dialog  */
  'asset-source.delete-dialog.usage-list.image-preview-alt': 'Førehandsvising av bilete',
  /** Warning message showing when *named* file can't be deleted because it is in use */
  'asset-source.delete-dialog.usage-list.warning-file-is-in-use_named':
    '{{filename}} kan ikkje slettast fordi det er i bruk. For å slette denne fila, må du først fjerne all bruk av den.',
  /** Warning message showing when *unnamed* file can't be deleted because it is in use */
  'asset-source.delete-dialog.usage-list.warning-file-is-in-use_unnamed':
    'Denne fila kan ikkje slettast fordi den er i bruk. For å slette den, må du først fjerne all bruk av den.',
  /** Warning message showing when *named* image can't be deleted because it is in use */
  'asset-source.delete-dialog.usage-list.warning-image-is-in-use_named':
    '{{filename}} kan ikkje slettast fordi den er i bruk. For å slette dette biletet, må du først fjerne all bruk av det.',
  /** Warning message showing when *unnamed* image can't be deleted because it is in use */
  'asset-source.delete-dialog.usage-list.warning-image-is-in-use_unnamed':
    'Dette biletet kan ikkje slettast fordi det er i bruk. For å slette det, må du først fjerne all bruk av det.',
  /** Text shown when the list of assets only include a specific set of types */
  'asset-source.dialog.accept-message':
    'Viser berre ressursar av aksepterte typar: <strong>{{acceptTypes}}</strong>',
  /** Select asset dialog cancel-button */
  'asset-source.dialog.button.cancel': 'Avbryt',
  /** Select asset dialog select-button */
  'asset-source.dialog.button.select': 'Vel',
  /** Fallback title of the select asset dialog for files, when the input provides none */
  'asset-source.dialog.default-title_file': 'Vel fil',
  /** Fallback title of the select asset dialog for images, when the input provides none */
  'asset-source.dialog.default-title_image': 'Vel bilete',
  /** Fallback title of the select asset dialog for videos, when the input provides none */
  'asset-source.dialog.default-title_video': 'Vel video',
  /** Keys shared between both image asset source and file asset source */
  /** Insert asset error */
  'asset-source.dialog.insert-asset-error':
    'Feil ved innsetting av ressurs. Sjå konsollen for meir informasjon.',
  /** Toast title shown when the list of assets failed to load */
  'asset-source.dialog.load-error': 'Klarte ikkje å laste inn ressursar',
  /** Select asset dialog load more items */
  'asset-source.dialog.load-more': 'Last meir',
  /** Text shown when selecting a file but there's no files to select from
   * @deprecated no longer in use
   */
  'asset-source.dialog.no-assets_file': 'Ingen filer',
  /** Text shown when selecting an image but there's no images to select from
   * @deprecated no longer in use
   */
  'asset-source.dialog.no-assets_image': 'Ingen bilete',
  'asset-source.file.asset-list.action.delete.disabled-cannot-delete-current-file':
    'Kan ikkje slette den valde fila',
  'asset-source.file.asset-list.action.delete.text': 'Slett',
  'asset-source.file.asset-list.action.delete.title': 'Slett fil',
  'asset-source.file.asset-list.action.select-file.title': 'Vel filen {{filename}}',
  'asset-source.file.asset-list.action.show-usage.title': 'Vis bruk',
  'asset-source.file.asset-list.delete-failed': 'Fila kunne ikkje slettast',
  'asset-source.file.asset-list.delete-successful': 'Fila vart sletta',
  'asset-source.file.asset-list.header.date-added': 'Dato lagt til',
  /** File asset source */
  'asset-source.file.asset-list.header.filename': 'Filnamn',
  'asset-source.file.asset-list.header.size': 'Storleik',
  'asset-source.file.asset-list.header.type': 'Type',
  /** Text displayed on button or menu invoking the file asset source */
  'asset-source.file.title': 'Opplasta filer',
  'asset-source.image.asset-list.delete-failed': 'Biletet kunne ikkje slettast',
  /** Image asset source */
  'asset-source.image.asset-list.delete-successful': 'Biletet vart sletta',
  /** Text displayed on button or menu invoking the image asset source */
  'asset-source.image.title': 'Opplasta bilete',
  /** Built in asset source usage texts */
  'asset-source.usage-list.documents-using-file_named_one':
    'Eitt dokument brukar fila <code>{{filename}}</code>',
  'asset-source.usage-list.documents-using-file_named_other':
    '{{count}} dokument brukar fila <code>{{filename}}</code>',
  /** Text shown in usage dialog for a file asset when there are zero, one or more documents using the *named* file **/
  'asset-source.usage-list.documents-using-file_named_zero':
    'Ingen dokument brukar fila <code>{{filename}}</code>',
  'asset-source.usage-list.documents-using-file_unnamed_one': 'Eitt dokument brukar denne fila',
  'asset-source.usage-list.documents-using-file_unnamed_other':
    '{{count}} dokument brukar denne fila',
  /** Text shown in usage dialog for a file asset when there are zero, one or more documents using the *unnamed* file **/
  'asset-source.usage-list.documents-using-file_unnamed_zero': 'Ingen dokument brukar denne fila',
  'asset-source.usage-list.documents-using-image_named_one':
    'Eitt dokument brukar biletet <code>{{filename}}</code>',
  'asset-source.usage-list.documents-using-image_named_other':
    '{{count}} dokument brukar biletet <code>{{filename}}</code>',
  /** Text shown in usage dialog for an image asset when there are zero, one or more documents using the *named* image **/
  'asset-source.usage-list.documents-using-image_named_zero':
    'Ingen dokument brukar biletet <code>{{filename}}</code>',
  'asset-source.usage-list.documents-using-image_unnamed_one': 'Eitt dokument brukar dette biletet',
  'asset-source.usage-list.documents-using-image_unnamed_other':
    '{{count}} dokument brukar dette biletet',
  /** Text shown in usage dialog for an image asset when there are zero, one or more documents using the *unnamed* image **/
  'asset-source.usage-list.documents-using-image_unnamed_zero':
    'Ingen dokument brukar dette biletet',

  /** Common (all) Asset Source texts. Note that all translation keys starting with 'asset-source.' is for the built in asset source. */
  'asset-sources.common.uploader.upload-failed.description': 'Sjå konsollen for meir informasjon.',
  'asset-sources.common.uploader.upload-failed.title': 'Opplasting mislukka',
  /** Warning shown when an uploaded file already exists in the selected asset source */
  'asset-sources.common.warning.file-already-exist.description':
    'Brukar den eksisterande fila som finst i denne kjelda.',
  'asset-sources.common.warning.file-already-exist.title': 'Fil: «{{filename}}» finst allereie',
  /** Menu Items for Dataset Asset Source (will be replaced with workspace name by default) */
  'asset-sources.dataset.file.title': 'Arbeidsområdefiler',
  'asset-sources.dataset.image.title': 'Arbeidsområdebilete',
  /** Accessible label for the button that closes a federated (workbench-brokered) asset source dialog */
  'asset-sources.federated.dialog.close-label': 'Lukk dialog',
  /** Error message shown when a federated (workbench-brokered) asset source view fails to load */
  'asset-sources.federated.error.unavailable':
    'Denne ressurskjelda kunne ikkje lastast. Lukk dialogen og prøv igjen.',
  /** Error messages for the Media Library Asset Source  */
  'asset-sources.media-library.error.library-could-not-be-resolved':
    'Noko gjekk gale med å finne Media Library for dette prosjektet.',
  /** Error message shown when no media library has been provisioned for the current organization */
  'asset-sources.media-library.error.no-media-library-provisioned':
    'Ingen mediebibliotek har blitt oppretta for denne organisasjonen.',
  /** Menu Items for Media Library Asset Source */
  'asset-sources.media-library.file.title': 'Media Library',
  'asset-sources.media-library.image.title': 'Media Library',
  /** Done button text */
  'asset-sources.media-library.open-in-source-dialog.button.done': 'Ferdig',
  /** Select new asset button text with target title */
  'asset-sources.media-library.open-in-source-dialog.button.select-new-asset':
    'Vel ny ressurs for “{{targetTitle}}”',
  'asset-sources.media-library.open-in-source-dialog.button.select-new-asset-fallback':
    'Vel ny ressurs',
  /** Title for the open in source dialog */
  'asset-sources.media-library.open-in-source-dialog.title': 'Rediger ressurs',
  /** Fallback title of the Media Library select dialog for files, when the input provides none */
  'asset-sources.media-library.select-dialog.title_file': 'Vel fil for {{targetTitle}}',
  /** Fallback title of the Media Library select dialog for images, when the input provides none */
  'asset-sources.media-library.select-dialog.title_image': 'Vel bilete for {{targetTitle}}',
  /** Fallback title of the Media Library select dialog for videos, when the input provides none */
  'asset-sources.media-library.select-dialog.title_video': 'Vel video for {{targetTitle}}',
  /** Title for the upload dialog (component mode) */
  'asset-sources.media-library.upload-dialog.title': 'Last opp til Media Library',

  /** Banner shown on a document when the selected release has been archived */
  'banners.archived-release-banner.text': 'Utgivinga «<strong>{{title}}</strong>» er arkivert.',
  /** Label when a release has been deleted by a different user */
  'banners.deleted-bundle-banner.text': "Utgjevinga '<strong>{{title}}</strong>' har blitt sletta.",

  /** Action message for navigating to next month */
  'calendar.action.go-to-next-month': 'Gå til neste månad',
  /** Action message for navigating to next year */
  'calendar.action.go-to-next-year': 'Gå til neste år',
  /** Action message for navigating to previous month */
  'calendar.action.go-to-previous-month': 'Gå til førre månad',
  /** Action message for navigating to previous year */
  'calendar.action.go-to-previous-year': 'Gå til førre år',
  'calendar.action.go-to-today': 'I dag',
  'calendar.action.go-to-today-aria-label': 'Gå til i dag',
  'calendar.action.go-to-tomorrow': 'I morgon',
  'calendar.action.go-to-yesterday': 'I går',
  /** Label for switch that controls whether or not to include time in given timestamp */
  'calendar.action.include-time-label': 'Inkluder tid',
  /** Action message for selecting the time */
  'calendar.action.select-time': 'Vel tid',
  /** Action message for setting to the current time */
  'calendar.action.set-to-current-time': 'Sett til noverande tid',
  /** Label for selecting an hour preset. Receives a `time` param as a string on hh:mm format and a `date` param as a Date instance denoting the preset date */
  'calendar.action.set-to-time-preset': '{{time}} den {{date, datetime}}',
  /** Aria label for button to open date picker */
  'calendar.button.aria-label': 'Opne kalenderen',
  /** Tooltip content for button to open datetime input */
  'calendar.button.tooltip-text': 'Vel dato',
  /** Error message displayed in calendar when entered date is not the correct format */
  'calendar.error.must-be-in-format': 'Må vere i formatet <Emphasis>{{exampleDate}}</Emphasis>',
  /** Month name for April */
  'calendar.month-names.april': 'April',
  /** Month name for August */
  'calendar.month-names.august': 'August',
  /** Month name for December */
  'calendar.month-names.december': 'Desember',
  /** Month name for February */
  'calendar.month-names.february': 'Februar',
  /** Month name for January */
  'calendar.month-names.january': 'Januar',
  /** Month name for July */
  'calendar.month-names.july': 'Juli',
  /** Month name for June */
  'calendar.month-names.june': 'Juni',
  /** Month name for March */
  'calendar.month-names.march': 'Mars',
  /** Month name for May */
  'calendar.month-names.may': 'Mai',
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
  'calendar.weekday-names.short.saturday': 'Lau',
  /** Short weekday name for Sunday */
  'calendar.weekday-names.short.sunday': 'Sun',
  /** Short weekday name for Thursday */
  'calendar.weekday-names.short.thursday': 'Tor',
  /** Short weekday name for Tuesday */
  'calendar.weekday-names.short.tuesday': 'Tys',
  /** Short weekday name for Wednesday */
  'calendar.weekday-names.short.wednesday': 'Ons',

  /** Label for the close button label in Review Changes pane */
  'changes.action.close-label': 'Lukk gjennomgang av endringar',
  /** Cancel label for revert button prompt action */
  'changes.action.revert-all-cancel': 'Avbryt',
  /** Revert all confirm label for revert button action - used on prompt button + review changes pane */
  'changes.action.revert-all-confirm': 'Tilbakestill alle',
  /** Prompt for reverting all changes in document in Review Changes pane. Includes a count of changes. */
  'changes.action.revert-all-description': undefined, // 'Are you sure you want to revert all {{count}} changes?'
  /** Prompt for confirming revert change (singular) label for field change action */
  'changes.action.revert-changes-confirm-change_one': 'Tilbakestill endring',
  /** Revert for confirming revert (plural) label for field change action */
  'changes.action.revert-changes-confirm-change_other': 'Tilbakestill endringar',
  /** Prompt for reverting changes for a field change */
  'changes.action.revert-changes-description':
    'Er du sikker på at du vil tilbakestille endringane?',
  /** Prompt for reverting changes for a group change, eg multiple changes */
  'changes.action.revert-changes-description_one':
    'Er du sikker på at du vil tilbakestille endringa?',
  /** Label for when the action of the change was to set something that was previously empty, eg a field was given a value, an array item was added, an asset was selected or similar */
  'changes.added-label': 'Lagt til',
  /** Array diff: An item was added in a given position (`{{position}}`) */
  'changes.array.item-added-in-position': 'Lagt til i posisjon {{position}}',
  'changes.array.item-moved_down_one': 'Flytta {{count}} posisjon ned',
  'changes.array.item-moved_down_other': 'Flytta {{count}} posisjonar ned',
  /**
   * Array diff: An item was moved within the array.
   * Receives `{{count}}` representing number of positions it moved.
   * Context is the direction of the move, either `up` or `down`.
   */
  'changes.array.item-moved_up_one': 'Flytta {{count}} posisjon opp',
  'changes.array.item-moved_up_other': 'Flytta {{count}} posisjonar opp',
  /** Array diff: An item was removed from a given position (`{{position}}`) */
  'changes.array.item-removed-from-position': 'Fjerna frå posisjon {{position}}',
  /** Accessibility label for the "change bar" shown when there are edits on a field-level */
  'changes.change-bar.aria-label': 'Gjennomgang av endringar',
  /** Label for when the action of the change was _not_ an add/remove, eg a text field changed value, an image was changed from one asset to another or similar */
  'changes.changed-label': 'Endra',
  /** Label and text for tooltip that indicates the authors of the changes */
  'changes.changes-by-author': 'Endringar av',
  /** Additional text shown in development mode when a diff component crashes during rendering */
  'changes.error-boundary.developer-info': 'Sjekk utviklarkonsollen for meir informasjon',
  /** Text shown when a diff component crashes during rendering, triggering the error boundary */
  'changes.error-boundary.title': 'Å gjengi endringane til dette feltet forårsaka ein feil',
  'changes.error-description': 'Vi klarer ikkje å laste endringane for dette dokumentet.',
  /** Error title when changes could not be loaded */
  'changes.error-title': 'Noko gjekk gale',
  /** Error message shown when the value of a field is not the expected one */
  'changes.error.incorrect-type-message':
    'Verdifel: Verdien er av typen "<code>{{actualType}}</code>", forventa "<code>{{expectedType}}</code>"',
  /** File diff: Fallback title for the meta info section when there is no original filename to use  */
  'changes.file.meta-info-fallback-title': 'Utan tittel',
  /** The base-variant mark's tooltip, before the chips naming the base variant and the compared version: "Differs from [Default] [Draft]" */
  'changes.from-base-variant.differs-from': 'Skil seg frå',
  /** The label displayed to indicate a document's value is different to its base variant. */
  'changes.from-base-variant.label': 'Endra frå grunnvarianten',
  /** In the comparison view, the field mark's tooltip chip naming the version the field is compared with: "Differs from [Reference]" */
  'changes.from-reference.reference': 'Referanse',
  /** Image diff: Text shown in tooltip when hovering hotspot that has changed in diff view */
  'changes.image.crop-changed': 'Beskjæring endra',
  /** Image diff: Text shown if the previous image asset was deleted (shouldn't theoretically happen) */
  'changes.image.deleted': 'Bilde sletta',
  /** Image diff: Text shown if the image failed to be loaded when previewing it */
  'changes.image.error-loading-image': 'Feil ved lasting av bilde',
  /** Image diff: Text shown in tooltip when hovering hotspot that has changed in diff view */
  'changes.image.hotspot-changed': 'Hotspot endra',
  /** Image diff: Fallback title for the meta info section when there is no original filename to use  */
  'changes.image.meta-info-fallback-title': 'Utan tittel',
  /** Image diff: Text shown if no asset has been set for the field (but has metadata changes) */
  'changes.image.no-asset-set': 'Bilde ikkje sett',
  /** Image diff: Text shown when the from/to state has/had no image */
  'changes.image.no-image-placeholder': '(inget bilde)',
  /** Label for the "from" value in the change inspector */
  'changes.inspector.from-label': 'Frå',
  /** Label for the "meta" (field path, action etc) information in the change inspector */
  'changes.inspector.meta-label': 'Meta',
  /** Label for the "to" value in the change inspector */
  'changes.inspector.to-label': 'Til',
  /** Loading author of change in the differences tooltip in the review changes pane */
  'changes.loading-author': 'Lastar…',
  /** Loading changes in Review Changes Pane */
  'changes.loading-changes': 'Lastar endringar…',
  /** Error message shown when the document revision could not be found */
  'changes.missing-since-document-error':
    'Vi kunne ikkje finne dokumentrevisjonen med id: <code>{{revisionId}}</code> du prøver å samanlikne. <Break/> Dette er truleg på grunn av historikkbevaringspolitikken for planen din. <Break/> Vel ein annan <strong>Frå</strong> oppføring.',
  /** No Changes description in the Review Changes pane */
  'changes.no-changes-description':
    'Rediger dokumentet eller vel ein eldre versjon i tidslinja for å sjå ei liste over endringar som dukkar opp i dette panelet.',
  /** No Changes title in the Review Changes pane */
  'changes.no-changes-title': 'Det er ingen endringar',
  'changes.not-selectable': 'Det er ikkje mogleg å velje denne hendinga',
  /** Portable Text diff: An annotation was added */
  'changes.portable-text.annotation_added': 'Lagt til annotasjon',
  /** Portable Text diff: An annotation was changed */
  'changes.portable-text.annotation_changed': 'Endra annotasjon',
  /** Portable Text diff: An annotation was removed */
  'changes.portable-text.annotation_removed': 'Fjerna annotasjon',
  /** Portable Text diff: An annotation was left unchanged */
  'changes.portable-text.annotation_unchanged': 'Uendra annotasjon',
  /** Portable Text diff: A block changed from one style to another (eg `normal` to `h1` or similar) */
  'changes.portable-text.block-style-changed':
    'Endra blokkstil frå "{{fromStyle}}" til "{{toStyle}}"',
  /** Portable Text diff: Change formatting of text (setting/unsetting marks, eg bold/italic etc) */
  'changes.portable-text.changed-formatting': 'Endra formatering',
  /** Portable Text diff: An empty inline object is part of a change */
  'changes.portable-text.empty-inline-object': 'Tom {{inlineObjectType}}',
  /** Portable Text diff: An empty object is the result of adding/removing an annotation */
  'changes.portable-text.empty-object-annotation': 'Tom {{annotationType}}',
  /** Portable Text diff: Added a block containing no text (eg empty block) */
  'changes.portable-text.empty-text_added': 'Lagt til tom tekst',
  /** Portable Text diff: Changed a block that contained no text (eg empty block) */
  'changes.portable-text.empty-text_changed': 'Endra tom tekst',
  /** Portable Text diff: Removed a block containing no text (eg empty block) */
  'changes.portable-text.empty-text_removed': 'Fjerna tom tekst',
  /** Portable Text diff: An inline object was added */
  'changes.portable-text.inline-object_added': 'Lagt til inline-objekt',
  /** Portable Text diff: An inline object was changed */
  'changes.portable-text.inline-object_changed': 'Endra inline-objekt',
  /** Portable Text diff: An inline object was removed */
  'changes.portable-text.inline-object_removed': 'Fjerna inline-objekt',
  /** Portable Text diff: An inline object was left unchanged */
  'changes.portable-text.inline-object_unchanged': 'Uendra inline-objekt',
  /** Portable Text diff: Added a chunk of text */
  'changes.portable-text.text_added': 'Lagt til tekst',
  /** Portable Text diff: Removed a chunk of text */
  'changes.portable-text.text_removed': 'Fjerna tekst',
  /** Portable Text diff: Annotation has an unknown schema type */
  'changes.portable-text.unknown-annotation-schema-type': 'Ukjend skjematype',
  /** Portable Text diff: Inline object has an unknown schema type */
  'changes.portable-text.unknown-inline-object-schema-type': 'Ukjend skjematype',
  /** Label for when the action of the change was a removal, eg a field was cleared, an array item was removed, an asset was deselected or similar */
  'changes.removed-label': 'Fjerna',
  /** Same Revision Selected description in the Review Changes pane */
  'changes.same-revision-selected-description':
    'Du har valt same <strong>frå</strong>- og <strong>til</strong>-revisjon. Vel ulike revisjonar for å samanlikne endringane mellom dei.',
  /** Same Revision Selected title in the Review Changes pane */
  'changes.same-revision-selected-title': 'Same revisjon vald',
  /** Title for the Review Changes pane */
  'changes.title': 'Gå gjennom endringar',
  /** Shown above raw JSON diff for document fields that are not defined in the schema */
  'changes.unknown-schema-field.description':
    'Dette feltet er ikkje definert i skjemaet. Verdiar vert viste som JSON.',
  /**The title that will be shown in the badge inside the events when the item is a draft */
  'changes.versions.draft': 'Utkast',

  /** --- Common components --- */
  /** Tooltip text for context menu buttons */
  'common.context-menu-button.tooltip': 'Vis meir',
  /** Default text for dialog cancel button */
  'common.dialog.cancel-button.text': 'Avbryt',
  /** Default text for dialog confirm button */
  'common.dialog.confirm-button.text': 'Stadfest',
  /** Default text in shared error text */
  'common.error': 'Feil',
  /** Default text in shared loader text / spinner lockup */
  'common.loading': 'Lastar',
  /** The description of the reconnecting toast, explaining why documents can't be edited */
  'common.reconnecting.toast.description':
    'Dokument er skrivebeskytta til tilkoplinga er gjenoppretta.',
  /** The title of the reconnecting toast */
  'common.reconnecting.toast.title': 'Prøver å kople til…',

  /** Tooltip when a variant has more than one condition that is not in the configured list. */
  'conditions.mismatch.multiple':
    'Denne varianten brukar vilkår som ikkje lenger er konfigurerte. Rediger varianten for å rette det.',
  /** Tooltip when a stored condition key is not in the configured list. */
  'conditions.mismatch.unknown-key':
    'Vilkåret «{{key}}» finst ikkje i den konfigurerte lista. Rediger varianten for å rette det.',
  /** Tooltip when a stored condition value is not in the configured list for that key. */
  'conditions.mismatch.unknown-value':
    'Verdien «{{value}}» er ikkje gyldig for «{{key}}». Rediger varianten for å rette det.',

  /** --- Configuration issues --- */
  /** Default label text on configuration issues button */
  'configuration-issues.button.label': 'Konfigurasjonsproblem',
  /** Tooltip displayed on configuration issues button */
  'configuration-issues.button.tooltip': 'Fann konfigurasjonsproblem',

  /** The name of Content Agent, the product. */
  'content-agent': 'Content Agent',

  /** --- Content Variants open beta feedback --- */
  /** The label and tooltip for the icons that open the Content Variants feedback dialog */
  'content-variants.feedback.action': 'Send tilbakemelding til Sanity',
  /** The question in the Content Variants feedback dialog that asks how easy the feature is to use */
  'content-variants.feedback.sentiment-label':
    'Kor lett eller vanskeleg er det å opprette og administrere dokumentversjonar og variantar?',
  /** The title of the Content Variants feedback dialog */
  'content-variants.feedback.title': 'Del tilbakemelding med Sanity om versjonar og variantar',

  /** The fallback title for an ordering menu item if no localized titles are provided. */
  'default-menu-item.fallback-title': 'Sorter etter {{title}}',

  /** Title for the default ordering/SortOrder if no orderings are provided and the caption field is found */
  'default-orderings.caption': 'Sorter etter bildetekst',
  /** Title for the default ordering/SortOrder if no orderings are provided and the description field is found */
  'default-orderings.description': 'Sorter etter skildring',
  /** Title for the default ordering/SortOrder if no orderings are provided and the header field is found */
  'default-orderings.header': 'Sorter etter overskrift',
  /** Title for the default ordering/SortOrder if no orderings are provided and the heading field is found */
  'default-orderings.heading': 'Sorter etter overskrift',
  /** Title for the default ordering/SortOrder if no orderings are provided and the label field is found */
  'default-orderings.label': 'Sorter etter etikett',
  /** Title for the default ordering/SortOrder if no orderings are provided and the name field is found */
  'default-orderings.name': 'Sorter etter namn',
  /** Title for the default ordering/SortOrder if no orderings are provided and the title field is found */
  'default-orderings.title': 'Sorter etter tittel',

  /** Toast shown when the command that registers a self-hosted studio is copied */
  'deploy-studio-command.copied': 'Kommandoen er kopiert',
  /** Button that copies the command that registers a self-hosted studio */
  'deploy-studio-command.copy': 'Kopier kommando',
  /** Toast shown when the command that registers a self-hosted studio fails to copy */
  'deploy-studio-command.copy-failed': 'Kunne ikkje kopiere kommandoen',
  /** Description of the toast shown when the command that registers a self-hosted studio fails to copy */
  'deploy-studio-command.copy-failed.description': 'Marker kommandoen og kopier han sjølv.',

  /** Menu item that opens Studio diagnostics */
  'diagnostics.menu-item': 'Diagnostikk',

  /** Label for action that closes divergence inspector */
  'divergence.action.close.label': 'Lukk',
  /** Label for action that marks divergence as resolved */
  'divergence.action.markResolved.label': 'Ignorer',
  /** Label for action that moves inspector to the next divergence in the document */
  'divergence.action.next.label': 'Neste',
  /** Label for action that moves inspector to the previous divergence in the document */
  'divergence.action.previous.label': 'Førre',
  /** Label for action that replaces the node's value in the current version with its latest value in the upstream version */
  'divergence.action.takeFromUpstream.label': 'Kopier frå base',
  /** Verb to describe the node's value changed */
  'divergence.effect.changed': 'endra',
  /** Summary of the change that occurred */
  'divergence.effect.summary': '{{title}} {{effect}} i {{versionName}}-versjonen',
  /** Description of the position of the current divergence being inspected, compared to the total count of divergences */
  'divergence.pagination': undefined, // '{{position}} of {{count}}'
  /** Label for divergence in a single node */
  'divergence.unresolved-divergence_one': 'Uløyst endring i {{versionName}}-versjonen',
  /** Label for divergences in multiple nodes */
  'divergence.unresolved-divergence_other':
    '{{count}} uløyste endringar i {{versionName}}-versjonen',

  /** --- Document inventory --- */
  /** The label for the button that opens the document group inventory */
  'document-group-inventory.action.manage-versions': 'Handsam versjonar',
  /**
   * The label used in the feedback dialog asking how easy the document group inventory is to use
   * @deprecated no longer in use
   */
  'document-group-inventory.feedback.sentiment-label':
    'Kor lett eller vanskeleg er den nye versjonslageret å bruke?',
  /** The question in the version inventory's feedback dialog in a studio without Content Variants */
  'document-group-inventory.feedback.versions-sentiment-label':
    'Kor lett eller vanskeleg er det å opprette og administrere dokumentversjonar?',
  /** The title of the version inventory's feedback dialog in a studio without Content Variants */
  'document-group-inventory.feedback.versions-title': 'Del tilbakemelding med Sanity om versjonar',
  /** The label for the input that filters the variants in the document group inventory */
  'document-group-inventory.filter-string.label': 'Filtrer {{subject}}',
  /** The title of the document group inventory panel, in its header */
  'document-group-inventory.panel-title': 'Dokumentoversikt',
  /** The document inventory title (singular) */
  'document-group-inventory.title': undefined, // '{{count}} {{subject}}'
  /** The document inventory title (plural) */
  'document-group-inventory.title_one': '{{count}} {{subject}}',
  /** The document inventory title (plural) */
  'document-group-inventory.title_other': '{{count}} {{subject}}',
  /** The label text that indicates an item in the document group inventory is currently being viewed */
  'document-group-inventory.viewing-item-label': 'viser',

  /** --- Document group --- */
  /** The label given to a document group's base variant */
  'document-group.base-variant': 'Alle brukarar (Standard)',
  /** The button in the inventory's action bar that clears the selection */
  'document-group.clear-selection': 'Tøm',
  /** The text of the actions that open the variant creation form and confirm the creation */
  'document-group.create-variant': 'Lag variant',
  /**
   * Describes the variant creation form's picker for the version the new variant starts from
   * @deprecated no longer in use
   */
  'document-group.create-variant.base-description': 'Kva han startar frå',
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
  'document-group.create-variant.base-option-nearest': 'Næraste versjon',
  /** The text of the button that closes the variant creation form without creating anything */
  'document-group.create-variant.cancel-button.text': 'Avbryt',
  /**
   * The text of the button that creates the variant picked in the variant creation form
   * @deprecated no longer in use: the form's confirm button reads `document-group.create-variant`
   */
  'document-group.create-variant.confirm': 'Opprett variant',
  /** The header of the variant creation form. `<DocumentTitle/>` is the title of the document the variant is created for */
  'document-group.create-variant.description': 'Ein ny variant av <DocumentTitle/>',
  /** Placeholder of the filter input in the variant creation form's pickers */
  'document-group.create-variant.filter-placeholder': 'Søk…',
  /** The tooltip of the info button after the "Start from" title in the variant creation form: what the new version copies */
  'document-group.create-variant.form.base-info':
    'Vel ein versjon du vil kopiere, og endre berre det som skal vere annleis',
  /** The accessible name of the info button after the "Start from" title in the variant creation form */
  'document-group.create-variant.form.base-info-label': 'Om Start frå',
  /** The title of the variant creation form's picker for the version the new variant starts from */
  'document-group.create-variant.form.base-label': 'Start frå',
  /** The second line of the Drafts row in the variant creation form's "Add to" picker when the picked variant already has a draft, so Drafts cannot be picked */
  'document-group.create-variant.form.drafts-taken': 'Har allereie eit utkast',
  /** The second line of the Published row in the variant creation form's "Add to" picker (a workspace with drafts off) when the picked variant is already published, so Published cannot be picked */
  'document-group.create-variant.form.published-taken': 'Allereie publisert',
  /** The hint of the variant creation form's picker for the draft or release, shown while nothing is picked */
  'document-group.create-variant.form.target-hint': 'Vel kvar han skal',
  /** The tooltip of the info button after the "Add to" title in the variant creation form: where the new version goes and when it is published */
  'document-group.create-variant.form.target-info':
    'Utkastet eller utgjevinga denne versjonen blir med i',
  /** The accessible name of the info button after the "Add to" title in the variant creation form */
  'document-group.create-variant.form.target-info-label': 'Om Legg til i',
  /** The tooltip of the info button after the "Add to" title in a studio with content releases off */
  'document-group.create-variant.form.target-info-no-releases':
    'Utkastet denne versjonen blir med i',
  /** The tooltip of the info button after the "Add to" title in a studio with drafts off, where the new version is published */
  'document-group.create-variant.form.target-info-published':
    'Publisert, eller utgjevinga denne versjonen blir med i',
  /** The tooltip of the info button after the "Add to" title in a studio with drafts and content releases off */
  'document-group.create-variant.form.target-info-published-no-releases':
    'Denne versjonen er publisert',
  /** The title of the variant creation form's picker for the draft or release to create the variant in */
  'document-group.create-variant.form.target-label': 'Legg til i',
  /** The hint of the variant creation form's picker for the variant definition, shown while nothing is picked */
  'document-group.create-variant.form.variant-hint': 'Vel kven som ser han',
  /** The tooltip of the info button after the "Variant" title in the variant creation form: who sees the new version */
  'document-group.create-variant.form.variant-info': 'Målgruppa denne versjonen er for',
  /** The accessible name of the info button after the "Variant" title in the variant creation form */
  'document-group.create-variant.form.variant-info-label': 'Om variant',
  /**
   * Describes the variant creation form's picker for the draft or release to create the variant in
   * @deprecated no longer in use
   */
  'document-group.create-variant.target-description': 'Kvar han held til',
  /**
   * The label of the variant creation form's picker for the draft or release to create the variant in
   * @deprecated no longer in use
   */
  'document-group.create-variant.target-label': 'Mål',
  /**
   * Describes the variant creation form's picker for the variant definition to create
   * @deprecated no longer in use
   */
  'document-group.create-variant.variant-description': 'Kven som ser denne varianten',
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
  'document-group.delete.cdr-summary.subtitle_unavailable_one': 'Utilgjengeleg dataset',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'document-group.delete.cdr-summary.subtitle_unavailable_other': 'Utilgjengelege dataset',
  /** The text that appears in the title `<summary>` that includes the list of CDRs (singular) */
  'document-group.delete.cdr-summary.title_one': '{{documentCount}} i eit anna dataset',
  /** The text that appears in the title `<summary>` that includes the list of CDRs (plural) */
  'document-group.delete.cdr-summary.title_other': '{{documentCount}} i {{count}} dataset',
  /** Appears when hovering over the copy button to copy */
  'document-group.delete.cdr-table.copy-id-button.tooltip': 'Kopier ID til utklippstavla',
  /** The header for the dataset column in the list of cross-dataset references found */
  'document-group.delete.cdr-table.dataset.label': 'Dataset',
  /** The header for the document ID column in the list of cross-dataset references found */
  'document-group.delete.cdr-table.document-id.label': 'Dokument-ID',
  /** The toast title when the copy button has been clicked but copying failed */
  'document-group.delete.cdr-table.id-copied-toast.title-failed':
    'Klarte ikkje å kopiera dokument-ID',
  /** The header for the project ID column in the list of cross-dataset references found */
  'document-group.delete.cdr-table.project-id.label': 'Prosjekt-ID',
  /** The label given to the delete action */
  'document-group.delete.confirm-button.text': 'Slett',
  /** The message shown after deletion fails */
  'document-group.delete.error.message':
    'Det oppstod ein feil under forsøket på å sletta dette dokumentet. Dette tyder vanlegvis at det finst andre dokument som refererer til det.',
  /** Shown if there are references to other documents but the user does not have the permission to see the relevant document IDs */
  'document-group.delete.other-reference-count.title_one': '1 annan referanse vert ikkje vist',
  /** Shown if there are references to other documents but the user does not have the permission to see the relevant document IDs */
  'document-group.delete.other-reference-count.title_other':
    '{{count}} andre referansar vert ikkje viste',
  /** Text in the tooltip of this component if hovering over the info icon */
  'document-group.delete.other-reference-count.tooltip':
    'Me kan ikkje visa metadata for desse referansane på grunn av eit manglande tilgangstoken for dei relaterte datasets.',
  /** Appears when unable to render a document preview in the referring document list */
  'document-group.delete.preview-item.preview-unavailable.subtitle': 'ID: {{documentId}}',
  /** Appears when unable to render a document preview in the referring document list */
  'document-group.delete.preview-item.preview-unavailable.title': 'Førehandsvising utilgjengeleg',
  /** Tells the user the count of how many other referring documents there are before listing them. (singular) */
  'document-group.delete.referring-document-count.text_one':
    '1 dokument refererer til «<DocumentTitle/>»',
  /** Tells the user the count of how many other referring documents there are before listing them. (plural) */
  'document-group.delete.referring-document-count.text_other':
    '{{count}} dokument refererer til «<DocumentTitle/>»',
  /** Describes the list of documents that refer to the one trying to be deleted (delete) */
  'document-group.delete.referring-documents-descriptor.text':
    'Du kan kanskje ikkje sletta «<DocumentTitle/>» fordi følgjande dokument refererer til det:',
  /** Header of the delete dialog. `count` controls pluralization; `subject` is a translated noun (see `document-group.subject.*`) (singular) */
  'document-group.delete.title_one': 'Slett {{count}} {{subject}}',
  /** Header of the delete dialog. `count` controls pluralization; `subject` is a translated noun (see `document-group.subject.*`) (plural) */
  'document-group.delete.title_other': 'Slett {{count}} {{subject}}',
  /** The label for the action that clears every selected variant in the document group inventory */
  'document-group.deselect-all': 'Fjern alle val',
  /** An audience row in the versions flyout, detail: when the audience was last edited, for one that was never published ("edited 2 hr ago") */
  'document-group.flyout.audience.detail.edited': 'redigert {{date}}',
  /** An audience row in the versions flyout, detail: the unscheduled release the audience is waiting in, for one that was never published */
  'document-group.flyout.audience.detail.in-release': 'i {{releaseTitle}}',
  /** An audience row in the versions flyout, detail: how many other releases the audience is in (singular) */
  'document-group.flyout.audience.detail.more-releases_one': '+{{count}} utgjeving',
  /** An audience row in the versions flyout, detail: how many other releases the audience is in (plural) */
  'document-group.flyout.audience.detail.more-releases_other': '+{{count}} utgjevingar',
  /** An audience row in the versions flyout, detail: the release the audience is waiting in has no publish time */
  'document-group.flyout.audience.detail.no-date-set': 'ingen dato sett',
  /** An audience row in the versions flyout, detail: the audience also has a draft, which does not go out with the scheduled release */
  'document-group.flyout.audience.detail.unpublished-edits': 'upubliserte endringar',
  /** An audience row in the versions flyout, lead: the audience was never published and goes live for the first time when a scheduled release publishes. `date` is the release's publish time */
  'document-group.flyout.audience.lead.first-publish-scheduled':
    'Første publisering planlagd {{date}}',
  /** An audience row in the versions flyout, lead: nothing is live for this audience yet */
  'document-group.flyout.audience.lead.not-published-yet': 'Ikkje publisert enno',
  /** An audience row in the versions flyout, lead: published, nothing pending. `date` is a relative time ("3 wk ago") */
  'document-group.flyout.audience.lead.published': 'Publisert {{date}}',
  /** An audience row in the versions flyout, lead: a draft that is not published yet */
  'document-group.flyout.audience.lead.unpublished-edits': 'Upubliserte endringar',
  /** An audience row in the versions flyout, lead: what is published changes when a scheduled release publishes. `date` is the release's publish time */
  'document-group.flyout.audience.lead.update-scheduled': 'Oppdatering planlagd {{date}}',
  /** An audience row in the versions flyout, lead: a published audience has an update in a release with no publish time */
  'document-group.flyout.audience.lead.update-waiting': 'Oppdatering ventar i {{releaseTitle}}',
  /** An audience row in the versions flyout, lead: a scheduled release with this audience in it has gone out. `date` is a relative time ("2 hr ago") */
  'document-group.flyout.audience.lead.updated': 'Oppdatert {{date}}',
  /** Tooltip and accessible name of the avatars on a row of the versions flyout: one person is editing that audience */
  'document-group.flyout.avatars.one': '{{displayName}} redigerer',
  /** Tooltip and accessible name of the avatars on a row of the versions flyout: more than one person is editing that audience. `count` is the number of other people (singular) */
  'document-group.flyout.avatars.other_one': '{{displayName}} og {{count}} annan redigerer',
  /** Tooltip and accessible name of the avatars on a row of the versions flyout: more than one person is editing that audience. `count` is the number of other people (plural) */
  'document-group.flyout.avatars.other_other': '{{displayName}} og {{count}} andre redigerer',
  /** The count at the end of the versions flyout's last row, when the flyout lists only its first audiences: how many it does not show */
  'document-group.flyout.footer.hidden-count': undefined, // '+{{count}}'
  /** The accessible name of that count (singular) */
  'document-group.flyout.footer.hidden-count.aria-label_one': '{{count}} til',
  /** The accessible name of that count (plural) */
  'document-group.flyout.footer.hidden-count.aria-label_other': '{{count}} til',
  /** The last row of the versions flyout on a document list row, when the inventory has more than the flyout shows: opens the document group inventory */
  'document-group.flyout.manage-all-versions': 'Administrer alle versjonar',
  /** Accessible name of the versions flyout on a document list row */
  'document-group.flyout.title': 'Versjonar',
  /** Accessible summary of a search result's or reference preview's status marks, while the document group inventory is enabled (one version) */
  'document-group.marks.label_one': '{{count}} versjon',
  /** Accessible summary of a search result's or reference preview's status marks, while the document group inventory is enabled (several versions) */
  'document-group.marks.label_other': '{{count}} versjonar',
  /** The action in the header of a scheduled release's set in the inventory: opens a dialog that unschedules the release */
  'document-group.release.unschedule.action': 'Avplanlegg',
  /** The confirm button of that dialog */
  'document-group.release.unschedule.confirm': 'Avplanlegg release',
  /** The text of that dialog: unscheduling acts on every document in the release */
  'document-group.release.unschedule.description':
    'Alle dokument i denne releasen blir avplanlagde, ikkje berre dette. Du kan planleggje releasen på nytt frå Releases.',
  /** The toast when unscheduling a release from the inventory fails. `title` is the release's title */
  'document-group.release.unschedule.error': 'Kunne ikkje avplanleggje {{title}}',
  /** The title of the dialog that unschedules a release from the inventory. `title` is the release's title */
  'document-group.release.unschedule.title': 'Avplanlegg {{title}}?',
  /** The tooltip of that action */
  'document-group.release.unschedule.tooltip': 'Avplanlegg releasen slik at versjonane kan endrast',
  /** The action in the header of a scheduled draft's set in the inventory: opens a dialog that pauses its schedule, as Studio calls unscheduling a scheduled draft */
  'document-group.scheduled-draft.pause.action': 'Set på pause',
  /** The confirm button of that dialog */
  'document-group.scheduled-draft.pause.confirm': 'Set planen på pause',
  /** The text of that dialog: only this document is affected, and the publish date is kept */
  'document-group.scheduled-draft.pause.description':
    'Dette dokumentet blir ikkje lenger planlagt. Publiseringsdatoen blir behalden, så du kan planleggje det på nytt frå Scheduled drafts.',
  /** The toast when pausing a scheduled draft from the inventory fails */
  'document-group.scheduled-draft.pause.error':
    'Kunne ikkje setje den planlagde publiseringa på pause',
  /** The title of the dialog that pauses a scheduled draft from the inventory */
  'document-group.scheduled-draft.pause.title': 'Setje den planlagde publiseringa på pause?',
  /** The tooltip of that action */
  'document-group.scheduled-draft.pause.tooltip':
    'Set planen på pause slik at dokumentet kan endrast',
  /** The action in the header of a paused scheduled draft's set in the inventory: opens the schedule dialog to schedule it again */
  'document-group.scheduled-draft.schedule.action': 'Planlegg',
  /** The toast when scheduling a paused scheduled draft from the inventory fails */
  'document-group.scheduled-draft.schedule.error': 'Kunne ikkje planleggje publiseringa',
  /** The tooltip of that action */
  'document-group.scheduled-draft.schedule.tooltip':
    'Planlegg dette dokumentet for publisering på nytt',
  /** The tooltip of that action while the version has validation errors, which keep it from being scheduled */
  'document-group.scheduled-draft.schedule.validation-errors':
    'Rett valideringsfeila i denne versjonen før du planlegg han',
  /** The number of variants currently selected in the document group inventory */
  /** Accessible name of a group checkbox in the document group inventory, which selects every version in the group */
  'document-group.select-group': 'Vel alle i {{name}}',
  /** Accessible name of a version's checkbox in the document group inventory */
  'document-group.select-version': 'Vel {{name}}',
  /** Why a version in a scheduled draft (a release of one document) cannot be selected for deletion in the document group inventory */
  'document-group.select.blocked.scheduled-draft':
    'Planlagt for publisering · set planen på pause for å endre denne versjonen',
  /** The tooltip on the lock of a set header whose scheduled draft is scheduled, so none of its versions can be selected */
  'document-group.select.blocked.scheduled-draft-group':
    'Planlagt for publisering · set planen på pause for å endre desse versjonane',
  /** Why a version in a scheduled release cannot be selected for deletion in the document group inventory */
  'document-group.select.blocked.scheduled-release':
    'Planlagt · avplanlegg releasen for å endre denne versjonen',
  /** The tooltip on the lock of a set header whose release is scheduled, so none of its versions can be selected */
  'document-group.select.blocked.scheduled-release-group':
    'Planlagt · avplanlegg releasen for å endre desse versjonane',
  /**
   * The second line of a set header in the document group inventory when none of its versions can be selected because its release is scheduled. Short, so it fits the narrow panel; the checkbox's tooltip has the full reason
   * @deprecated no longer in use
   */
  'document-group.select.blocked.scheduled-release-note': 'Planlagt, så han kan ikkje endrast',
  /** The number of variants currently selected in the document group inventory */
  'document-group.selected-count': undefined, // '{{count}} selected'
  /** Last line of the document versions popover, counting the versions it does not list (singular) */
  'document-group.status.more_one': 'og {{count}} versjon til',
  /** Last line of the document versions popover, counting the versions it does not list (plural) */
  'document-group.status.more_other': 'og {{count}} versjonar til',
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (singular) */
  'document-group.subject.variant_one': 'variant',
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (plural) */
  'document-group.subject.variant_other': 'variantar',
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (singular) */
  'document-group.subject.version_one': 'versjon',
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (plural) */
  'document-group.subject.version_other': 'versjonar',
  /** A version that was never published: its status line, with `status` the usual edited text, followed by a note */
  'document-group.version.not-published-yet': '{{status}} · ikkje publisert enno',
  /**
   * The second line of the inventory's ghost row: in Drafts, the open audience has no draft yet, and
   * the first edit in the form creates it
   */
  'document-group.version.pending-draft': 'Ikkje oppretta enno',
  /** The tooltip on the inventory's ghost row, which says how its draft gets created */
  'document-group.version.pending-draft.tooltip':
    'Rediger skjemaet for å opprette denne utkastversjonen',
  /** Accessible name of the avatars on a version row in the document group inventory, naming the people who have that version open (singular) */
  'document-group.version.presence_one': '{{names}} har denne versjonen open',
  /** Accessible name of the avatars on a version row in the document group inventory, naming the people who have that version open (plural) */
  'document-group.version.presence_other': '{{names}} har denne versjonen open',
  /** The label text that indicates a version in the document group is served for the selected perspective and variant */
  'document-group.version.served': 'Levert',
  /** The label text that indicates a base version in the document group is served because the selected variant has no version */
  'document-group.version.served-instead': 'Levert i staden',
  /** The tooltip for the badges that indicate which version in the document group is served for the selected perspective and variant */
  'document-group.version.served.tooltip':
    'Ein besøkjande som samsvarer med den valde perspective, vil sjå denne versjonen.',

  /** Label to show in the document footer indicating the creation date of the document */
  'document-status.created': 'Oppretta {{date}}',
  /** Label to show in the document status indicating the date of the status */
  'document-status.date': '{{date}}',
  /** Label to show in the document footer indicating the last edited date of the document */
  'document-status.edited': 'Redigert {{date}}',
  /** Label to show in the document footer status line when a document was last published */
  'document-status.last-published': 'Sist publisert',
  /** Label to show in the document footer indicating the document is not published*/
  'document-status.not-published': 'Ikkje publisert',
  /** Label to show in the document footer indicating the published date of the document */
  'document-status.published': 'Publisert {{date}}',
  /** Label to show in document versions status for a published (non-live-edit) document */
  'document-status.published-at': 'Publisert {{date}}',
  /** Label to show in the document footer indicating the revision from date of the document */
  'document-status.revision-from': 'Revisjon frå <em>{{date}}</em>',
  /** Label to show in the document footer indicating that the revision was not found */
  'document-status.revision-not-found': 'Revisjon ikkje funnen',
  /** Accessible label of the outline diamond on a document list row: the document has no version for the selected variant, so its status marks describe the Default version. `variant` is the variant's title */
  'document-status.variant-mark.no-version': 'Ingen {{variant}}-versjon, viser standard',
  /** Accessible label of the filled diamond on a document list row: the status marks describe the document's version for the selected variant. `variant` is the variant's title */
  'document-status.variant-mark.version': '{{variant}}-versjon',

  /** Toast description shown when saving changes is taking longer than expected */
  'document-store.slow-commit.description': 'Endringane dine vert framleis lagra.',
  /** Toast title shown when saving changes is taking longer than expected */
  'document-store.slow-commit.title': 'Lagring tek lengre tid enn venta',

  /**
   * Toast description shown when a document's initial value could not be
   * resolved. Includes the underlying error message.
   */
  'document.initial-value.error.description':
    'Dokumentet vart opna med ein tom verdi. {{errorMessage}}',
  /** Toast title shown when a document's initial value could not be resolved */
  'document.initial-value.error.title': 'Klarte ikkje å løysa startverdi',
  /** Label to indicate that a document type was not found */
  'document.type.not-found': 'Dokumenttypen "{{type}}" ikkje funnen',

  /** Error message shown when an action cannot be performed */
  'errors.unable-to-perform-action': 'Kan ikkje utføre denne handlinga',

  /** The value of the <code>_key</code> property must be a unique string. */
  'form.error.duplicate-keys-alert.details.additional-description':
    'Verdien av <code>_key</code>-eigenskapen må vere ein unik streng.',
  /** This usually happens when items are created using an API client, and the <code>_key</code> property of each elements has been generated non-uniquely. */
  'form.error.duplicate-keys-alert.details.description':
    'Dette skjer vanlegvis når element blir oppretta ved hjelp av ein API-klient, og <code>_key</code>-eigenskapen til kvart element har blitt generert ikkje-unikt.',
  /** Developer info */
  'form.error.duplicate-keys-alert.details.title': 'Utviklarinfo',
  /** Generate unique keys */
  'form.error.duplicate-keys-alert.generate-button.text': 'Generer unike nøklar',
  /** Several items in this list share the same identifier (key). Every item must have an unique identifier. */
  'form.error.duplicate-keys-alert.summary':
    'Fleire element i denne lista deler den same identifikatoren (nøkkel). Kvart element må ha ein unik identifikator.',
  /** Non-unique keys */
  'form.error.duplicate-keys-alert.title': 'Ikkje-unike nøklar',
  /** Error text shown when a field with a given name cannot be found in the schema or is conditionally hidden but explicitly told to render  */
  'form.error.field-not-found':
    'Feltet "{{fieldName}}" ikkje funne blant medlemmer – verifiser at det er definert i skjemaet og at det ikkje har blitt betinga skjult.',
  /** Add missing keys */
  'form.error.missing-keys-alert.add-button.text': 'Legg til manglande nøklar',
  /** The value of the <code>_key</code> property must be a unique string. */
  'form.error.missing-keys-alert.details.additional-description':
    'Verdien av <code>_key</code>-eigenskapen må vere ein unik streng.',
  /** This usually happens when items are created using an API client, and the <code>_key</code> property has not been included. */
  'form.error.missing-keys-alert.details.description':
    'Dette skjer vanlegvis når element blir oppretta ved hjelp av ein API-klient, og <code>_key</code>-eigenskapen ikkje har blitt inkludert.',
  /** Developer info */
  'form.error.missing-keys-alert.details.title': 'Utviklarinfo',
  /** Some items in the list are missing their keys. This must be fixed in order to edit the list. */
  'form.error.missing-keys-alert.summary':
    'Nokre element i lista manglar nøklane sine. Dette må rettast for å kunne redigere lista.',
  /** Missing keys */
  'form.error.missing-keys-alert.title': 'Manglande nøklar',
  /** This usually happens when items are created using an API client, or when a custom input component has added invalid data to the list. */
  'form.error.mixed-array-alert.details.description':
    'Dette skjer vanlegvis når element blir oppretta ved hjelp av ein API-klient, eller når ein tilpassa inndatakomponent har lagt til ugyldige data i lista.',
  /** Developer info */
  'form.error.mixed-array-alert.details.title': 'Utviklarinfo',
  /**  Remove non-object values */
  'form.error.mixed-array-alert.remove-button.text': 'Fjern ikkje-objektverdiar',
  /** Some items in this list are not objects. This must be fixed in order to edit the list. */
  'form.error.mixed-array-alert.summary':
    'Nokre element i denne lista er ikkje objekt. Dette må rettast for å kunne redigere lista.',
  /** Invalid list values */
  'form.error.mixed-array-alert.title': 'Ugyldige listeverdiar',
  /** Error text shown when form is unable to find an array item at a given indexed path */
  'form.error.no-array-item-at-index':
    'Ingen element i lista ved indeks <code>{{index}}</code> funne på sti <code>{{path}}</code>',
  /** Error text shown when form is unable to find an array item at a given keyed path */
  'form.error.no-array-item-at-key':
    'Ingen element i lista med `_key` <code>"{{key}}"</code> funne på sti <code>{{path}}</code>',
  /** The title above the error call stack output related to the crash */
  'form.error.unhandled-runtime-error.call-stack.title': 'Kallstakk:',
  /** The title above the error component stack provided by React's underlying ErrorBoundary component */
  'form.error.unhandled-runtime-error.component-stack.title': 'Komponentstakk:',
  /** The error message for the unhandled error that crashed the Input component during render */
  'form.error.unhandled-runtime-error.error-message': 'Feil: {{message}}',
  /** The title for the error card rendered inside a field in place of a crashing input */
  'form.error.unhandled-runtime-error.title': 'Uhandtert kjøretidsfeil',
  /** Tooltip / accessible label for the field actions overflow menu button */
  'form.field.actions-menu.title': 'Feltåtgjerder',
  /** Form field deprecated label */
  'form.field.deprecated-label': 'Utfasa',
  /** Fallback title shown above field if it has no defined title */
  'form.field.untitled-field-label': 'Utan tittel',
  /** Accessibility label for the icon that indicates the field has a validation error */
  'form.validation.has-error-aria-label': 'Har feil',
  /** Accessibility label for the icon that indicates the field has validation information */
  'form.validation.has-info-aria-label': 'Har informasjon',
  /** Accessibility label for the icon that indicates the field has a validation warning */
  'form.validation.has-warning-aria-label': 'Har åtvaring',
  /** Text shown when summarizing validation information, when the field has one or more errors */
  'form.validation.summary.errors-count_one': '{{count}} feil',
  'form.validation.summary.errors-count_other': '{{count}} feil',
  /** Text shown when summarizing validation information, when the field has one or more warnings */
  'form.validation.summary.warnings-count_one': '{{count}} åtvaring',
  'form.validation.summary.warnings-count_other': '{{count}} åtvaringar',

  /** Tooltip for free trial navbar button indicating remaining days */
  'free-trial.tooltip.days-count_one': '{{count}} dag att i prøveperioden',
  'free-trial.tooltip.days-count_other': '{{count}} dagar att i prøveperioden',
  /** Tooltip for free trial navbar button, once trial has ended */
  'free-trial.tooltip.trial-finished': 'Oppgrader prosjektet ditt',

  /**
   * Label for "contact sales" call to action
   * These are titles for fallback links in the event the help & resources endpoint isn't able to be fetched
   */
  'help-resources.action.contact-sales': 'Kontakt sal',
  /**
   * Label for "help and support" call to action
   * These are titles for fallback links in the event the help & resources endpoint isn't able to be fetched
   */
  'help-resources.action.help-and-support': 'Hjelp og støtte',
  /**
   * Label for "join our community" call to action
   * These are titles for fallback links in the event the help & resources endpoint isn't able to be fetched
   */
  'help-resources.action.join-our-community': 'Bli med i vårt fellesskap',
  /** Information for what the latest sanity version is */
  'help-resources.latest-sanity-version': 'Siste versjon er {{latestVersion}}',
  /** Text for link to register a studio */
  'help-resources.register-studio': 'Registrer studio',
  /** Explains the command in the dialog that "Register studio" opens */
  'help-resources.register-studio-dialog.description':
    'Køyr denne kommandoen frå prosjektmappa til studioet. Han registrerer studioet i prosjektet ditt, legg det til i Dashboard og deployar skjemaet.',
  /** Link to the docs from the dialog that "Register studio" opens */
  'help-resources.register-studio-dialog.learn-more': 'Les om registrering av studio',
  /** Title of the dialog that "Register studio" opens */
  'help-resources.register-studio-dialog.title': 'Registrer dette studioet',
  /** Name of the sanity studio */
  'help-resources.studio': 'Sanity Studio',
  /** Menu item for registered studios (i.e. copies app id) */
  'help-resources.studio-app-id': 'App id',
  /** Menu item for reloading Studio to update */
  'help-resources.studio-auto-update-now': 'Last inn på nytt for å oppdatere til v{{newVersion}}',
  /** Information for what studio version the current studio is running */
  'help-resources.studio-version': 'Sanity Studio versjon {{studioVersion}}',
  /** Subtitle for the studio version menu item when the running or pinned version is deprecated */
  'help-resources.studio-version-deprecated': 'v{{version}} er førelda',
  /** Title for help and resources menus */
  'help-resources.title': 'Hjelp og ressursar',
  /** Label for studio's which are up to date */
  'help-resources.up-to-date': 'Oppdatert',
  /** Version text */
  'help-resources.version': 'v{{version}}',

  /** Accessibility label for the close button of the incoming references inspector */
  'incoming-references.close-button-aria-label': 'Lukk innkomande referansar',
  /**Incoming references inspector title */
  'incoming-references.title': 'Innkommende referansar',

  /** Text for button to cancel an ongoing upload */
  'input.files.common.cancel-upload': 'Avbryt',
  /** Text for menuitem upload button default asset source */
  'input.files.common.upload-placeholder.file-input-button.default-source.badge': 'Standard',
  /** Text for file input button in upload placeholder */
  'input.files.common.upload-placeholder.file-input-button.text': 'Last opp',
  /** Uploading <FileName/> */
  'input.files.common.upload-progress': 'Lastar opp <FileName/>',
  /** The referenced document cannot be opened, because the URL failed to be resolved */
  'input.reference.document-cannot-be-opened.failed-to-resolve-url':
    'Dette dokumentet kan ikkje opnast (ikkje mogleg å løyse URL til Studio)',

  /** Label for adding item after a specific array item */
  'inputs.array.action.add-after': 'Legg til element etter',
  /** Label for adding item before a specific array item */
  'inputs.array.action.add-before': 'Legg til element før',
  /** Label for adding array item action when the schema allows for only one schema type */
  'inputs.array.action.add-item': 'Legg til element',
  /**
   * Label for adding one array item action when the schema allows for multiple schema types,
   * eg. will prompt the user to select a type once triggered
   */
  'inputs.array.action.add-item-select-type': 'Legg til element...',
  /** Label for copying an array item  */
  'inputs.array.action.copy': 'Kopier',
  /** Array drag handle button tooltip */
  'inputs.array.action.drag.tooltip': 'Dra for å omorganisere',
  /** Label for duplicating an array item  */
  'inputs.array.action.duplicate': 'Dupliser',
  /** Label for editing the item of a specific type, eg "Edit Person" */
  'inputs.array.action.edit': 'Rediger {{itemTypeTitle}}',
  /** Tooltip text explaining why adding items is disabled when array max is reached */
  'inputs.array.action.max-reached': 'Maksimalt tal på element er nådd',
  /** Label for removing an array item action  */
  'inputs.array.action.remove': 'Fjern',
  /** Label for removing action when an array item has an error  */
  'inputs.array.action.remove-invalid-item': 'Fjern',
  /** Label for expanding a collapsed array to show every item */
  'inputs.array.action.show-all-items_one': 'Vis 1 element',
  /** Label for expanding a collapsed array to show every item */
  'inputs.array.action.show-all-items_other': 'Vis alle {{count}} element',
  /** Label for collapsing an expanded array back to a limited number of items */
  'inputs.array.action.show-fewer-items': 'Vis færre element',
  /** Label for viewing the item of a specific type, eg "View Person" */
  'inputs.array.action.view': 'Vis {{itemTypeTitle}}',
  /** Error description for the array item tooltip that explains that the current item can still be moved or deleted but not edited since the schema definition is not found */
  'inputs.array.error.can-delete-but-no-edit-description':
    'Du kan framleis flytte eller slette dette elementet, men det kan ikkje redigerast sidan skjemadefinisjonen for typen ikkje finst.',
  /** Error description for toast when array could not resolve the initial value */
  'inputs.array.error.cannot-resolve-initial-value-description':
    'Kunne ikkje avgjere startverdi for typen: {{schemaTypeTitle}}: {{errorMessage}}.',
  /** Error label for toast when array could not resolve the initial value */
  'inputs.array.error.cannot-resolve-initial-value-title':
    'Kan ikkje løyse initialverdien for typen: {{schemaTypeTitle}}: {{errorMessage}}.',
  /** Error label for toast when trying to upload one array item of a type that cannot be converted to array */
  'inputs.array.error.cannot-upload-unable-to-convert_one':
    'Følgjande element kan ikkje lastast opp fordi det ikkje finst nokon kjend konvertering frå innhaldstype til liste-element:',
  /** Error label for toast when trying to upload multiple array items of a type that cannot be converted to array */
  'inputs.array.error.cannot-upload-unable-to-convert_other':
    'Følgjande element kan ikkje lastast opp fordi det ikkje finst nokon kjend konvertering frå innhaldstyper til liste-element:',
  /** Error description for the array item tooltip that explains that the current type item is not valid for the list  */
  'inputs.array.error.current-schema-not-declare-description':
    'Det noverande skjemaet deklarerer ikkje element av typen <code>{{typeName}}</code> som gyldige for denne lista. Dette kan bety at typen er fjerna som eit gyldig element, eller at nokon andre har lagt det til i sitt eige lokale skjema som enno ikkje er utrulla.',
  /** Error description to show how the item is being represented in the json format */
  'inputs.array.error.json-representation-description': 'JSON-representasjon av dette elementet:',
  /** Error description for the array item tooltip that explains what the error means with more context */
  'inputs.array.error.type-is-incompatible-prompt':
    'Element av typen <code>{{typeName}}</code> er ikkje gyldig for denne lista',
  /** Error title for when an item type within an array input is incompatible, used in the tooltip */
  'inputs.array.error.type-is-incompatible-title': 'Kvifor skjer dette?',
  /** Error label for unexpected errors in the Array Input */
  'inputs.array.error.unexpected-error': 'Uventa feil: {{error}}',
  /** Label for the array insert menu all items filter  */
  'inputs.array.insert-menu.filter.all-items': 'Alle',
  /** Label for when the array insert menu search shows no items */
  'inputs.array.insert-menu.search.no-results': 'Ingen element funne',
  /** Placeholder for the array insert menu search field */
  'inputs.array.insert-menu.search.placeholder': 'Søk',
  /** Tooltip for the array insert menu grid view toggle */
  'inputs.array.insert-menu.toggle-grid-view.tooltip': 'Bytt til rutenettvisning',
  /** Tooltip for the array insert menu list view toggle */
  'inputs.array.insert-menu.toggle-list-view.tooltip': 'Bytt til listevisning',
  /** Label for when the array input doesn't have any items */
  'inputs.array.no-items-label': 'Ingen element',
  /** Label for read only array fields */
  'inputs.array.read-only-label': 'Dette feltet er skrivebeskytta',
  /** Label for when the array input is resolving the initial value for the item */
  'inputs.array.resolving-initial-value': 'Løyser initialverdien…',
  /** Tooltip content when boolean input is disabled */
  'inputs.boolean.disabled': 'Deaktivert',
  /** Warning label when selected datetime is in the past */
  'inputs.dateTime.past-date-warning': 'Vel ein dato i framtida.',
  /** Placeholder value for datetime input */
  'inputs.datetime.placeholder': 't.d. {{example}}',
  /** Acessibility label for button to open file options menu */
  'inputs.file.actions-menu.file-options.aria-label': 'Opne filvalgmenyen',
  /** Unknown member kind: `{{kind}}` */
  'inputs.file.error.unknown-member-kind': 'Ukjend medlemstype: {{kind}}',
  /** The value of this field is not a valid file. Resetting this field will let you choose a new file. */
  'inputs.file.invalid-file-warning.description':
    'Verdien av dette feltet er ikkje ein gyldig fil. Å tilbakestille dette feltet vil la deg velje ein ny fil.',
  /** Reset value */
  'inputs.file.invalid-file-warning.reset-button.text': 'Tilbakestill verdi',
  /** Invalid file value */
  'inputs.file.invalid-file-warning.title': 'Ugyldig filverdi',
  /** The upload could not be completed at this time. */
  'inputs.file.upload-failed.description':
    'Opplastinga kunne ikkje fullførast på dette tidspunktet.',
  /** Upload failed */
  'inputs.file.upload-failed.title': 'Opplasting feila',
  /** Private access policy badge label */
  'inputs.files.common.access-policy.private.label': 'Privat ressurs',
  /** Private access policy badge tooltip */
  'inputs.files.common.access-policy.private.tooltip': 'CDN-tilgang avgrensa til signerte URL-ar',
  /** Clear field */
  'inputs.files.common.actions-menu.clear-field.label': 'Tøm felt',
  /** Copy URL */
  'inputs.files.common.actions-menu.copy-url.label': 'Kopier URL',
  /** Download */
  'inputs.files.common.actions-menu.download.label': 'Last ned',
  /** The URL is copied to the clipboard */
  'inputs.files.common.actions-menu.notification.url-copied': 'URL-en er kopiert til utklippstavla',
  /** Open in source */
  'inputs.files.common.actions-menu.open-in-source.label': 'Opne i {{sourceName}}',
  /** Replace */
  'inputs.files.common.actions-menu.replace.label': 'Erstatt',
  /** Upload */
  'inputs.files.common.actions-menu.upload.label': 'Last opp',
  /** Drop to upload */
  'inputs.files.common.drop-message.drop-to-upload': 'Slepp for å laste opp',
  /** Drop to upload `{{count}}` file */
  'inputs.files.common.drop-message.drop-to-upload-multi_one':
    'Slepp for å laste opp {{count}} fil',
  /** Drop to upload `{{count}}` files */
  'inputs.files.common.drop-message.drop-to-upload-multi_other':
    'Slepp for å laste opp {{count}} filer',
  /** Can't upload this file here */
  'inputs.files.common.drop-message.drop-to-upload.no-accepted-file-message_one':
    'Kan ikkje laste opp denne fila her',
  /** Can't upload any of these files here */
  'inputs.files.common.drop-message.drop-to-upload.no-accepted-file-message_other':
    'Kan ikkje laste opp nokon av desse filene her',
  /** `{{count}}` file can't be uploaded here */
  'inputs.files.common.drop-message.drop-to-upload.rejected-file-message_one':
    '{{count}} fil kan ikkje lastast opp her',
  /** `{{count}}` files can't be uploaded here */
  'inputs.files.common.drop-message.drop-to-upload.rejected-file-message_other':
    '{{count}} filer kan ikkje lastast opp her',
  /** Cannot upload `{{count}}` files */
  'inputs.files.common.placeholder.cannot-upload-some-files_one': 'Kan ikkje laste opp fil',
  'inputs.files.common.placeholder.cannot-upload-some-files_other':
    'Kan ikkje laste opp {{count}} filer',
  /** Drag or paste type here */
  'inputs.files.common.placeholder.drag-or-paste-to-upload_file': 'Dra eller lim inn fil her',
  /** Drag or paste image here */
  'inputs.files.common.placeholder.drag-or-paste-to-upload_image': 'Dra eller lim inn bilete her',
  /** Drop to upload file */
  'inputs.files.common.placeholder.drop-to-upload_file': 'Slepp for å laste opp fil',
  /** Drop to upload image */
  'inputs.files.common.placeholder.drop-to-upload_image': 'Slepp for å laste opp bilete',
  /** Read only */
  'inputs.files.common.placeholder.read-only': 'Berre lese',
  /** Select asset source destination for files to upload */
  'inputs.files.common.placeholder.select-asset-source-upload-destination': 'Last opp filer til:',
  /** Can't upload files here */
  'inputs.files.common.placeholder.upload-not-supported': 'Kan ikkje laste opp filer her',
  /** Clear upload */
  'inputs.files.common.stale-upload-warning.clear': 'Fjern opplasting',
  /** An upload has made no progress for at least `{{staleThresholdMinutes}}` minutes and likely got interrupted. You can safely clear the incomplete upload and try uploading again. */
  'inputs.files.common.stale-upload-warning.description':
    'Ei opplasting har ikkje gjort framsteg på minst {{staleThresholdMinutes}} minuttar og har sannsynlegvis blitt avbrote. Du kan trygt fjerne den ufullstendige opplastinga og prøve igjen.',
  /** Incomplete upload */
  'inputs.files.common.stale-upload-warning.title': 'Ufullstendig opplasting',
  /** Select file */
  'inputs.files.select-dialog.title': 'Vel fil for «{{targetTitle}}»',
  /** Tooltip text for action to crop image */
  'inputs.image.actions-menu.crop-image-tooltip': 'Beskjær bilete',
  /** Accessibility label for button to open image edit dialog */
  'inputs.image.actions-menu.edit-details.aria-label': 'Opne dialog for å redigere bilete',
  /** Accessibility label for button to open image options menu */
  'inputs.image.actions-menu.options.aria-label': 'Opne meny for biletealternativ',
  /** Cannot upload this file here */
  'inputs.image.drag-overlay.cannot-upload-here': 'Kan ikkje laste opp denne fila her',
  /** Drop image to upload */
  'inputs.image.drag-overlay.drop-to-upload-image': 'Slepp bilete for å laste opp',
  /** This field is read only */
  'inputs.image.drag-overlay.this-field-is-read-only': 'Dette feltet er berre lese',
  /** Image could not be loaded due to possible access restrictions */
  'inputs.image.error.possible-access-restriction':
    'Kunne ikkje laste bilete. Dette kan skyldast tilgangsavgrensingar.',
  /** Unknown member kind: `{{kind}}` */
  'inputs.image.error.unknown-member-kind': 'Ukjend medlemstype: {{kind}}',
  /** Edit hotspot and crop */
  'inputs.image.hotspot-dialog.title': 'Rediger hotspot og beskjæring',
  /** The value of this field is not a valid image. Resetting this field will let you choose a new image. */
  'inputs.image.invalid-image-warning.description':
    'Verdien av dette feltet er ikkje eit gyldig bilete. Å tilbakestille dette feltet vil la deg velje eit nytt bilete.',
  /** Reset value */
  'inputs.image.invalid-image-warning.reset-button.text': 'Tilbakestill verdi',
  /** Invalid image value */
  'inputs.image.invalid-image-warning.title': 'Ugyldig bileteverdi',
  /** Preview of uploaded image */
  'inputs.image.preview-uploaded-image': 'Førehandsvisning av opplasta bilete',
  /** Select image */
  'inputs.image.select-dialog.title': 'Vel bilete for «{{targetTitle}}»',
  /** The upload could not be completed at this time. */
  'inputs.image.upload-error.description':
    'Opplastinga kunne ikkje fullførast på dette tidspunktet.',
  /** Upload failed */
  'inputs.image.upload-error.title': 'Opplasting feila',
  /** Adjust the rectangle to crop image. Adjust the circle to specify the area that should always be visible. */
  'inputs.imagetool.description':
    'Justér rektangelet for å beskjære bildet. Justér sirkelen for å spesifisere området som alltid skal vere synleg.',
  /** Error: `{{errorMessage}}` */
  'inputs.imagetool.load-error': 'Feil: {{errorMessage}}',
  /** Hotspot & Crop */
  'inputs.imagetool.title': 'Hotspot & Crop',
  /** Warnings displayed to developers when using the crop/hotspot tool on vector images, notifying them that crops/hotspot are not respected when serving the image in vector format. For the crop/hotspot to apply, images must be served in a raster format such as JPG or PNG, by appending eg `fm=jpg` to the image url, or calling `format('jpg')` if using `@sanity/image-url` */
  'inputs.imagetool.vector-warning.developer-info':
    "Asset Pipeline støttar ikkje hotspot og crop for vektorformat. For å aktivere hotspot & crop, eksporter dette biletet til eit av dei støtta rasterformatene. Til dømes: <code>fm=jpg</code> til <ImageUrlDocumentationLink>bilete-URLen</ImageUrlDocumentationLink> eller kall <code>.format('png')</code> med <ImageUrlPackageDocumentationLink>@sanity/image-url</ImageUrlPackageDocumentationLink>.",
  /** See developer info */
  'inputs.imagetool.vector-warning.expand-developer-info': 'Sjå utviklarinfo',
  /** Gotcha: Serving vector images with hotspot and crop from the Sanity Image API */
  'inputs.imagetool.vector-warning.title':
    'Åtvaring: Hotspot og crop blir kanskje ikkje brukt på dette biletet der det blir vist.',
  /** Convert to `{{targetType}}` */
  'inputs.invalid-value.convert-button.text': 'Konverter til <code>{{targetType}}</code>',
  /** The current value (<code>`{{actualType}}`</code>) */
  'inputs.invalid-value.current-type': 'Den gjeldande verdien (<code>{{actualType}}</code>)',
  /** The property value is stored as a value type that does not match the expected type. */
  'inputs.invalid-value.description':
    'Eigenskapsverdien er lagra som ein verdi type som ikkje samsvarar med den forventa typen.',
  /** The value of this property must be of type <code>`{{validType}}`</code> according to the schema. */
  'inputs.invalid-value.details.description':
    'Verdien av denne eigenskapen må vere av typen <code>{{validType}}</code> i følge skjemaet.',
  /** Only the following types are valid here according to schema: */
  'inputs.invalid-value.details.multi-type-description':
    'Berre dei følgjande typane er gyldige her i følge skjemaet:',
  /** Mismatching value types typically occur when the schema has recently been changed. */
  'inputs.invalid-value.details.possible-reason':
    'Ulike verdi typar oppstår typisk når skjemaet nyleg har blitt endra.',
  /** Developer info */
  'inputs.invalid-value.details.title': 'Utviklarinfo',
  /** -- Invalid Value Input -- */
  /** Reset value */
  'inputs.invalid-value.reset-button.text': 'Tilbakestill verdi',
  /** Invalid property value */
  'inputs.invalid-value.title': 'Ugyldig eigenskapsverdi',
  /** Title for the "All fields" field group */
  'inputs.object.field-group-tabs.all-fields-title': 'Alle felt',
  /** Aria label for the "Field groups" select control on smaller screens */
  'inputs.object.field-group-tabs.aria-label': 'Feltgrupper',
  /** Text shown in field group select for a group with error validation */
  'inputs.object.field-group-tabs.validation-error': 'feil',
  /** Text shown in field group select for a group with info validation */
  'inputs.object.field-group-tabs.validation-info': 'informasjon',
  /** Text shown in field group select for a group with warning validation */
  'inputs.object.field-group-tabs.validation-warning': 'åtvaring',
  /** Read-only field description */
  'inputs.object.unknown-fields.read-only.description':
    'Dette feltet er <strong>berre les</strong> i følge dokumentets skjema og kan ikkje fjernast. Om du vil kunne fjerne dette i Studio, sørg for å fjerne <code>readOnly</code> feltet frå den omsluttande typen i skjemaet.',
  /** Fallback description shown when the unknown reference preview cannot be loaded */
  'inputs.object.unknown-fields.reference.preview.unavailable':
    'Kan ikkje lasta førehandsvising for referansen «{{documentId}}».',
  /** Remove field */
  'inputs.object.unknown-fields.remove-field-button.text': 'Fjern felt',
  /** Encountered `{{count}}` fields that are not defined in the schema. */
  'inputs.object.unknown-fields.warning.description_one':
    'Oppdaget eit felt som ikkje er definert i skjemaet.',
  'inputs.object.unknown-fields.warning.description_other':
    'Oppdaget {{count}} felt som ikkje er definert i skjemaet.',
  /** Detailed description of unknown field warning */
  'inputs.object.unknown-fields.warning.details.description_one':
    'Dette feltet er ikkje definert i skjemaet, noko som kan bety at feltdefinisjonen har blitt fjerna eller at nokon andre har lagt det til i sitt eige lokale prosjekt og ikkje har distribuert endringane sine enno.',
  'inputs.object.unknown-fields.warning.details.description_other':
    'Desse felta er ikkje definert i dokumentets skjema, noko som kan bety at feltdefinisjonane har blitt fjerna eller at nokon andre har lagt dei til i sitt eige lokale prosjekt og ikkje har distribuert endringane sine enno.',
  /** Developer info */
  'inputs.object.unknown-fields.warning.details.title': 'Utviklarinfo',
  /** Unknown field found */
  'inputs.object.unknown-fields.warning.title_one': 'Ukjent felt funnet',
  'inputs.object.unknown-fields.warning.title_other': 'Ukjente felt funnet',
  /** Collapse the editor to save screen space  */
  'inputs.portable-text.action.collapse-editor': 'Kollaps redigeraren',
  /** Aria label for action to edit an existing annotation */
  'inputs.portable-text.action.edit-annotation-aria-label': 'Rediger annotasjon',
  /** Expand the editor to give more editing space */
  'inputs.portable-text.action.expand-editor': 'Utvid redigeraren',
  /** Label label for action to insert a block of a given type (`{{typeName}}`) */
  'inputs.portable-text.action.insert-block': 'Sett inn {{typeName}}',
  /** Accessibility label for action to insert a block of a given type (`{{typeName}}`) */
  'inputs.portable-text.action.insert-block-aria-label': 'Sett inn {{typeName}} (blokk)',
  /** Label for action to insert an inline object of a given type (`{{typeName}}`) */
  'inputs.portable-text.action.insert-inline-object': 'Sett inn {{typeName}}',
  /** Accessibility label for action to insert an inline object of a given type (`{{typeName}}`) */
  'inputs.portable-text.action.insert-inline-object-aria-label': 'Sett inn {{typeName}} (inline)',
  /** Aria label for action to remove an annotation */
  'inputs.portable-text.action.remove-annotation-aria-label': 'Fjern annotasjon',
  /** Label for activate on focus with context of click and not focused */
  'inputs.portable-text.activate-on-focus-message_click': 'Klikk for å aktivere',
  /** Label for activate on focus with context of click and focused */
  'inputs.portable-text.activate-on-focus-message_click-focused':
    'Klikk eller trykk på mellomrom for å aktivere',
  /** Label for activate on focus with context of tap and not focused */
  'inputs.portable-text.activate-on-focus-message_tap': 'Trykk for å aktivere',
  /** Aria label for the annotation object */
  'inputs.portable-text.annotation-aria-label': 'Annotasjonsobjekt',
  /** Title for dialog that allows editing an annotation */
  'inputs.portable-text.annotation-editor.title': 'Rediger {{schemaType}}',
  /** Title of the default "link" annotation */
  'inputs.portable-text.annotation.link': 'Lenke',
  /** Aria label for the block object */
  'inputs.portable-text.block.aria-label': 'Blokkobjekt',
  /** Label for action to edit a block item, in the case where it is editable */
  'inputs.portable-text.block.edit': 'Rediger',
  /** Accessibility label for the button that opens the actions menu on blocks */
  'inputs.portable-text.block.open-menu-aria-label': 'Opne meny',
  /** Label for action to open a reference, in the case of block-level reference types */
  'inputs.portable-text.block.open-reference': 'Opne referanse',
  /** Label for action to remove a block item */
  'inputs.portable-text.block.remove': 'Fjern',
  /** Label for action to view a block item, in the case where it is read-only and thus cannot be edited */
  'inputs.portable-text.block.view': 'Vis',
  /** Title of the "code" decorator */
  'inputs.portable-text.decorator.code': 'Kode',
  /** Title of the "em" (emphasis) decorator */
  'inputs.portable-text.decorator.emphasis': 'Kursiv',
  /** Title of the "strike-through" decorator */
  'inputs.portable-text.decorator.strike-through': 'Gjennomstreking',
  /** Title of the "strong" decorator */
  'inputs.portable-text.decorator.strong': 'Fet',
  /** Title of the "underline" decorator */
  'inputs.portable-text.decorator.underline': 'Understreking',
  /** Placeholder text for when the editor is empty */
  'inputs.portable-text.empty-placeholder': 'Tom',
  /** Aria label for the block object */
  'inputs.portable-text.inline-block.aria-label': 'Innline objekt',
  /** Label for action to edit an inline object item */
  'inputs.portable-text.inline-object.edit': 'Rediger objekt',
  /** Aria label for icon for action to edit an inline object item */
  'inputs.portable-text.inline-object.edit-aria-label': 'Rediger objekt',
  /** Label for action to remove an inline object item */
  'inputs.portable-text.inline-object.remove': 'Fjern objekt',
  /** Aria label for icon for action to remove an inline object item */
  'inputs.portable-text.inline-object.remove-aria-label': 'Fjern objekt',
  /** Disclaimer text shown on invalid Portable Text value, when an action is available to unblock the user, but it is not guaranteed to be safe */
  'inputs.portable-text.invalid-value.action-disclaimer':
    'MERK: Det er generelt trygt å utføre handlinga over, men om du er i tvil, ta kontakt med dei som er ansvarlege for å konfigurere studioet ditt.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` has a child with key `{{childKey}}` of type `{{childType}}` which is not allowed by the schema definition */
  'inputs.portable-text.invalid-value.disallowed-child-type.action': 'Fjern objektet',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` has a child with key `{{childKey}}` of type `{{childType}}` which is not allowed by the schema definition */
  'inputs.portable-text.invalid-value.disallowed-child-type.description':
    'Barn med nøkkel {{childKey}} i blokk med nøkkel <code>{{key}}</code> er av typen <code>{{childType}}</code>, som ikkje er tillate av skjemadefinisjonen.',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` has a type (`{{typeName}}`) that is not an allowed block type for this field */
  'inputs.portable-text.invalid-value.disallowed-type.action': 'Fjern blokken',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` has a type (`{{typeName}}`) that is not an allowed block type for this field */
  'inputs.portable-text.invalid-value.disallowed-type.description':
    'Blokken med nøkkel <code>{{key}}</code> er av typen <code>{{typeName}}</code>, som ikkje er tillate av skjemadefinisjonen.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` contains no children */
  'inputs.portable-text.invalid-value.empty-children.action': 'Sett inn tomt tekstspann',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` contains no children */
  'inputs.portable-text.invalid-value.empty-children.description':
    'Tekstblokk med nøkkel <code>{{key}}</code> har ingen tekstspann.',
  /** Label for the button to ignore invalid values in the Portable Text editor */
  'inputs.portable-text.invalid-value.ignore-button.text': 'Ignorer',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` has a `_type` property that is set to `block`, but the block type defined in schema has a different name (`{{expectedTypeName}}`) */
  'inputs.portable-text.invalid-value.incorrect-block-type.action':
    'Bruk typen <code>{{expectedTypeName}}</code>',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` has a `_type` property that is set to `block`, but the block type defined in schema has a different name (`{{expectedTypeName}}`) */
  'inputs.portable-text.invalid-value.incorrect-block-type.description':
    'Blokken med nøkkel <code>{{key}}</code> har eit ugyldig typenamn. Ifølgje skjemaet, bør det vere <code>{{expectedTypeName}}</code>.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` has a span with key `{{childKey}}` that has a missing or invalid `text` property */
  'inputs.portable-text.invalid-value.invalid-span-text.action': 'Sett tom tekstverdi',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` has a span with key `{{childKey}}` that has a missing or invalid `text` property */
  'inputs.portable-text.invalid-value.invalid-span-text.description':
    'Spann med nøkkel {{childKey}} i blokk med nøkkel <code>{{key}}</code> har ein manglande eller ugyldig <code>text</code> eigenskap.',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` is missing a `_type` property, but seems to be a block of type `{{expectedTypeName}}` */
  'inputs.portable-text.invalid-value.missing-block-type.action':
    'Bruk typen <code>{{expectedTypeName}}</code>',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` is missing a `_type` property, but seems to be a block of type `{{expectedTypeName}}` */
  'inputs.portable-text.invalid-value.missing-block-type.description':
    'Blokken med nøkkel <code>{{key}}</code> manglar eit typenamn. Ifølgje skjemaet, bør det vere <code>{{expectedTypeName}}</code>.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` has a child at `{{index}}` which is missing `_key` property */
  'inputs.portable-text.invalid-value.missing-child-key.action': 'Tilordne tilfeldig nøkkel',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` has a child at `{{index}}` which is missing `_key` property */
  'inputs.portable-text.invalid-value.missing-child-key.description':
    'Barn på indeks <code>{{index}}</code> i blokk med nøkkel <code>{{key}}</code> manglar <code>_key</code> eigenskap.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` has a child with key `{{childKey}}` which is missing a `_type` property */
  'inputs.portable-text.invalid-value.missing-child-type.action': 'Fjern objektet',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` has a child with key `{{childKey}}` which is missing a `_type` property */
  'inputs.portable-text.invalid-value.missing-child-type.description':
    'Barn med nøkkel {{childKey}} i blokk med nøkkel <code>{{key}}</code> manglar <code>_type</code> eigenskap.',
  /** Action presented when the Portable Text field value is invalid, when child at `{{index}}` is missing the required `_key` property */
  'inputs.portable-text.invalid-value.missing-key.action': 'Tilordne tilfeldig nøkkel',
  /** Text explaining that the Portable Text field value is invalid, when child at `{{index}}` is missing the required `_key` property */
  'inputs.portable-text.invalid-value.missing-key.description':
    'Blokken på indeks <code>{{index}}</code> manglar den påkravde <code>_key</code> eigenskapen.',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` has a missing or invalid `children` property */
  'inputs.portable-text.invalid-value.missing-or-invalid-children.action': 'Fjern blokken',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` has a missing or invalid `children` property */
  'inputs.portable-text.invalid-value.missing-or-invalid-children.description':
    'Tekstblokk med nøkkel <code>{{key}}</code> har ein ugyldig eller manglande `children` eigenskap.',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` has a missing or invalid `markDefs` property */
  'inputs.portable-text.invalid-value.missing-or-invalid-markdefs.action': 'Legg til eigenskap',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` has a missing or invalid `markDefs` property */
  'inputs.portable-text.invalid-value.missing-or-invalid-markdefs.description':
    'Tekstblokk med nøkkel <code>{{key}}</code> har ein ugyldig eller manglande `markDefs` eigenskap.',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` is missing a `_type` property  */
  'inputs.portable-text.invalid-value.missing-type.action': 'Fjern blokken',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` is missing a `_type` property  */
  'inputs.portable-text.invalid-value.missing-type.description':
    'Blokken med nøkkel <code>{{key}}</code> manglar eit typenamn.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` contains a non-object child at index `{{index}}` */
  'inputs.portable-text.invalid-value.non-object-child.action': 'Fjern elementet',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` contains a non-object child at index `{{index}}` */
  'inputs.portable-text.invalid-value.non-object-child.description':
    'Barnet på indeks <code>{{index}}</code> av blokk med nøkkel <code>{{key}}</code> er ikkje eit objekt.',
  /** Action presented when the Portable Text field value is invalid, when the Portable Text field is not an array, or the array is empty */
  'inputs.portable-text.invalid-value.not-an-array.action': 'Fjern verdien',
  /** Text explaining that the Portable Text field value is invalid, when the Portable Text field is not an array, or the array is empty */
  'inputs.portable-text.invalid-value.not-an-array.description':
    'Verdien må vere eit array av Portable Text-blokker, eller udefinert.',
  /** Action presented when the Portable Text field value is invalid, when child at `{{index}}` is not an object */
  'inputs.portable-text.invalid-value.not-an-object.action': 'Fjern element',
  /** Text explaining that the Portable Text field value is invalid, when child at `{{index}}` is not an object */
  'inputs.portable-text.invalid-value.not-an-object.description':
    'Elementet på <code>{{index}}</code> er ikkje eit objekt,.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` contains marks (`{{orphanedMarks}}`) that are not supported by the current schema */
  'inputs.portable-text.invalid-value.orphaned-marks.action': 'Fjern ikkje tillatne merker',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` contains marks (`{{orphanedMarks}}`) that are not supported by the current schema */
  'inputs.portable-text.invalid-value.orphaned-marks.description':
    'Tekstblokk med nøkkel <code>{{key}}</code> inneheld merker <code>({{orphanedMarks, list}})</code> som ikkje er tillatne av skjemaet.',
  /** Title for the alert indicating that the Portable Text field has an invalid value */
  'inputs.portable-text.invalid-value.title': 'Ugyldig Portable Text-verdi',
  /** Title of "bulleted" list type */
  'inputs.portable-text.list-type.bullet': 'Punktliste',
  /** Title of numbered list type */
  'inputs.portable-text.list-type.number': 'Nummerert liste',
  /** Title of the "h1" block style */
  'inputs.portable-text.style.h1': 'Overskrift 1',
  /** Title of the "h2" block style */
  'inputs.portable-text.style.h2': 'Overskrift 2',
  /** Title of the "h3" block style */
  'inputs.portable-text.style.h3': 'Overskrift 3',
  /** Title of the "h4" block style */
  'inputs.portable-text.style.h4': 'Overskrift 4',
  /** Title of the "h5" block style */
  'inputs.portable-text.style.h5': 'Overskrift 5',
  /** Title of the "h6" block style */
  'inputs.portable-text.style.h6': 'Overskrift 6',
  /** Title shown when multiple blocks of varying styles is selected */
  'inputs.portable-text.style.multiple': 'Fleire',
  /** Title of fallback when no style is given for a block */
  'inputs.portable-text.style.none': 'Ingen stil',
  /** Title of the "normal" block style */
  'inputs.portable-text.style.normal': 'Normal',
  /** Title of the "quote" block style */
  'inputs.portable-text.style.quote': 'Sitat',
  /** Label for the table lane that appends a column */
  'inputs.portable-text.table.add-column': 'Legg til kolonne på slutten',
  /** Label for the table lane that appends a row */
  'inputs.portable-text.table.add-row': 'Legg til rad på slutten',
  /** Aria label for a table column's drag/select handle */
  'inputs.portable-text.table.column-handle': 'Kolonnehandtak',
  /** Label for the trash chip that deletes the selected column */
  'inputs.portable-text.table.delete-column': 'Slett kolonne',
  /** Label for the trash chip that deletes the selected row */
  'inputs.portable-text.table.delete-row': 'Slett rad',
  /** Label for the table menu item that deletes the table */
  'inputs.portable-text.table.delete-table': 'Slett tabell',
  /** Label for the table menu's header row toggle */
  'inputs.portable-text.table.header-row': 'Overskriftsrad',
  /** Aria label for the dots that insert a row or column at a boundary */
  'inputs.portable-text.table.insert-here': 'Set inn her',
  /** Aria label for the table menu button */
  'inputs.portable-text.table.menu-aria-label': 'Tabellval',
  /** Aria label for a table row's drag/select handle */
  'inputs.portable-text.table.row-handle': 'Radhandtak',
  /** Label for the table menu item that selects the whole table */
  'inputs.portable-text.table.select-table': 'Vel tabell',
  /** Tooltip on text whose annotation type is not defined in the schema */
  'inputs.portable-text.unknown-value.annotation':
    'Annotasjon er ikkje definert i skjemaet: {{name}}',
  /** Tooltip on a block whose list type is not defined in the schema */
  'inputs.portable-text.unknown-value.list-item':
    'Listetype er ikkje definert i skjemaet: {{name}}',
  /** Tooltip on text carrying a mark that is not defined in the schema */
  'inputs.portable-text.unknown-value.mark': 'Markering er ikkje definert i skjemaet: {{name}}',
  /** Tooltip on a block whose style is not defined in the schema */
  'inputs.portable-text.unknown-value.style': 'Stil er ikkje definert i skjemaet: {{name}}',
  /** Label for action to clear the current value of the reference field */
  'inputs.reference.action.clear': 'Fjern',
  /** Label for action to copy the current item (used within arrays) */
  'inputs.reference.action.copy': 'Kopier',
  /** Label for action to create a new document from the reference input */
  'inputs.reference.action.create-new-document': 'Opprett ny',
  /** Label for action to create a new document from the reference input, when there are multiple templates or document types to choose from */
  'inputs.reference.action.create-new-document-select': 'Opprett ny…',
  /** Label for action to duplicate the current item to a new item (used within arrays) */
  'inputs.reference.action.duplicate': 'Dupliser',
  /** Label for action that opens the referenced document in a new tab */
  'inputs.reference.action.open-in-new-tab': 'Opne i ny fane',
  /** Label for action to remove the reference from an array */
  'inputs.reference.action.remove': 'Fjern',
  /** Label for action to replace the current value of the field */
  'inputs.reference.action.replace': 'Erstatt',
  /** Label for action to cancel a previously initiated replace action  */
  'inputs.reference.action.replace-cancel': 'Avbryt erstatting',
  /** The cross-dataset reference field currently has a reference, but the feature has been disabled since it was created. This explains what can/cannot be done in its current state. */
  'inputs.reference.cross-dataset.feature-disabled-actions':
    'Du kan framleis tømme dette feltet sin eksisterande referanse, men det kan ikkje endrast til eit anna dokument så lenge funksjonen er deaktivert.',
  /** A cross-dataset reference field exists but the feature has been disabled. A <DocumentationLink> component is available. */
  'inputs.reference.cross-dataset.feature-disabled-description':
    'Denne funksjonen har blitt deaktivert. Les korleis du aktiverer den i <DocumentationLink>dokumentasjonen</DocumentationLink>.',
  /** Title for a warning telling the user that the current project does not have the "cross dataset references" feature */
  'inputs.reference.cross-dataset.feature-unavailable-title':
    'Utilgjengeleg funksjon: Kryss datasett referanse',
  /** The cross-dataset reference points to a document with an invalid type  */
  'inputs.reference.cross-dataset.invalid-type':
    'Det refererte dokumentet er av ugyldig type ({{typeName}}) <JsonValue/>',
  /** The referenced document will open in a new tab (due to external studio) */
  'inputs.reference.document-opens-in-new-tab': 'Dette dokumentet opnast i ein ny fane',
  /** Error title for when the document is unavailable (for any possible reason) */
  'inputs.reference.error.document-unavailable-title': 'Dokument utilgjengeleg',
  /** Error title for when the referenced document failed to be loaded */
  'inputs.reference.error.failed-to-load-document-title':
    'Klarte ikkje å laste inn referert dokument',
  /** Error title for when the reference search returned a document that is not an allowed type for the field */
  'inputs.reference.error.invalid-search-result-type-title':
    'Søket returnerte ein type som ikkje er gyldig for denne referansen: "{{returnedType}}"',
  /** Error description for when the document referenced is not one of the types declared as allowed target types in schema */
  'inputs.reference.error.invalid-type-description':
    'Det refererte dokumentet (<code>{{documentId}}</code>) er av type <code>{{actualType}}</code>. Ifølgje skjemaet kan refererte dokument berre vere av type <AllowedTypes />.',
  /** Error title for when the document referenced is not one of the types declared as allowed target types in schema */
  'inputs.reference.error.invalid-type-title': 'Dokument av ugyldig type',
  /** Error description for when the user does not have permissions to read the referenced document */
  'inputs.reference.error.missing-read-permissions-description':
    'Det refererte dokumentet kunne ikkje bli tilgjengeleg på grunn av utilstrekkelege tillatelsar',
  /** Error title for when the user does not have permissions to read the referenced document */
  'inputs.reference.error.missing-read-permissions-title': 'Utilstrekkelege tillatelsar',
  /** Error description for when the current reference value points to a document that does not exist (on weak references) */
  'inputs.reference.error.nonexistent-document-description':
    'Det refererte dokumentet eksisterer ikkje (ID: <code>{{documentId}}</code>). Du kan anten fjerne referansen eller erstatte den med eit anna dokument.',
  /** Error title for when the current reference value points to a document that does not exist (on weak references) */
  'inputs.reference.error.nonexistent-document-title': 'Ikkje funne',
  /** Label for button that clears the reference when it points to a document that does not exist (on weak references) */
  'inputs.reference.error.nonexistent-document.clear-button-label': 'Tøm',
  /** Error title for when the search for a reference failed. Note that the message sent by the backend may not be localized. */
  'inputs.reference.error.search-failed-title': 'Referansesøk feila',
  /** Label for when the GDR points to an invalid type  */
  'inputs.reference.global.invalid-type':
    'Det refererte dokumentet er av ugyldig type ({{typeName}})',
  /** Alternative text for the image shown in cross-dataset reference input */
  'inputs.reference.image-preview-alt-text': 'Biletførehandsvisning av referert dokument',
  /** Description for alert shown when a reference in a live-edit document is marked as being weak, the referenced document exists, AND the reference is supposed to be have been strengthened on publish */
  'inputs.reference.incomplete-reference.finalize-action-description':
    '<strong>{{referencedDocument}}</strong> er publisert og denne referansen bør no bli avslutta.',
  /** Title for alert shown when a reference in a live-edit document is marked as being weak, the referenced document exists, AND the reference is supposed to be have been strengthened on publish */
  'inputs.reference.incomplete-reference.finalize-action-title': 'Fullfør referanse',
  /** Description for alert shown when a reference in a live-edit document points to a document that exists and has been published, but the reference is still marked as weak */
  'inputs.reference.incomplete-reference.strengthen-action-description':
    '<strong>{{referencedDocument}}</strong> er publisert og denne referansen bør no bli konvertert til ein sterk referanse.',
  /** Title for alert shown when a reference in a live-edit document points to a document that exists and has been published, but the reference is still marked as weak */
  'inputs.reference.incomplete-reference.strengthen-action-title': 'Konverter til sterk referanse',
  /** Label for button that triggers the action that strengthen a reference */
  'inputs.reference.incomplete-reference.strengthen-button-label': 'Konverter til sterk referanse',
  /** Label for button that triggers a retry attempt for reference metadata  */
  'inputs.reference.metadata-error.retry-button-label': 'Prøv på nytt',
  /** Title for alert shown when reference metadata fails to be loaded */
  'inputs.reference.metadata-error.title': 'Kan ikkje laste referansemetadata',
  /** Message shown when no documents were found that matched the given search string */
  'inputs.reference.no-results-for-query': 'Ingen resultat for <strong>“{{searchTerm}}”</strong>',
  /** Text for tooltip showing when a document was edited, using relative time (eg "how long ago was it edited?") */
  'inputs.reference.preview.edited-at-time': 'Redigert <RelativeTime/>',
  /** Accessibility label for icon indicating that document does _not_ have any unpublished changes */
  'inputs.reference.preview.has-no-unpublished-changes-aria-label':
    'Ingen upubliserte redigeringar',
  /** Accessibility label for icon indicating that document has unpublished changes */
  'inputs.reference.preview.has-unpublished-changes-aria-label': 'Redigert',
  /** Accessibility label for icon indicating that document does _not_ have a published version */
  'inputs.reference.preview.is-not-published-aria-label': 'Ikkje publisert',
  /** Accessibility label for icon indicating that document has a published version */
  'inputs.reference.preview.is-published-aria-label': 'Publisert',
  /** Text for tooltip indicating that a document has no unpublished edits */
  'inputs.reference.preview.no-unpublished-edits': 'Ingen upubliserte redigeringar',
  /** Text for tooltip indicating that a document has not yet been published */
  'inputs.reference.preview.not-published': 'Ikkje publisert',
  /** Text for tooltip showing when a document was published, using relative time (eg "how long ago was it published?") */
  'inputs.reference.preview.published-at-time': 'Publisert <RelativeTime/>',
  /** The referenced document no longer exist and might have been deleted (for weak references) */
  'inputs.reference.referenced-document-does-not-exist':
    'Det refererte dokumentet finst ikkje lenger og kan ha blitt sletta (dokument-ID: <code>{{documentId}}</code>).',
  /** The referenced document could not be displayed to the user because of insufficient permissions */
  'inputs.reference.referenced-document-insufficient-permissions':
    'Det refererte dokumentet kunne ikkje visast på grunn av utilstrekkelege tillatingar',
  /** Label for when the reference input is resolving the initial value for an item */
  'inputs.reference.resolving-initial-value': 'Løyser initialverdi…',
  /** Placeholder shown in a reference input with no current value */
  'inputs.reference.search-placeholder': 'Skriv for å søkje',
  /** Explanation of the consequences of leaving the reference as strong instead of weak */
  'inputs.reference.strength-mismatch.is-strong-consquences':
    'Det vil ikkje vere mogleg å slette det refererte dokumentet utan å først fjerne denne referansen eller konvertere den til svak.',
  /** Description for alert shown when a reference is supposed to be weak, but the actual value is strong */
  'inputs.reference.strength-mismatch.is-strong-description':
    'Denne referansen er <em>sterk</em>, men ifølgje det gjeldande skjemaet bør den vere <em>svak</em>.',
  /** Explanation of the consequences of leaving the reference as weak instead of strong */
  'inputs.reference.strength-mismatch.is-weak-consquences':
    'Dette gjer det mogleg å slette det refererte dokumentet utan å først slette denne referansen, noko som etterlet dette feltet med referanse til eit ikkje-eksisterande dokument.',
  /** Description for alert shown when a reference is supposed to be strong, but the actual value is weak */
  'inputs.reference.strength-mismatch.is-weak-description':
    'Denne referansen er <em>svak</em>, men ifølgje det gjeldande skjemaet bør den vere <em>sterk</em>.',
  /** Label for button that triggers the action that strengthens a reference on strength mismatch */
  'inputs.reference.strength-mismatch.strengthen-button-label': 'Konverter til sterk referanse',
  /** Title for alert shown when a reference is supposed to be weak/strong, but the actual value is the opposite of what it is supposed to be */
  'inputs.reference.strength-mismatch.title': 'Uoverensstemmelse i referansestyrke',
  /** Label for button that triggers the action that weakens a reference on strength mismatch */
  'inputs.reference.strength-mismatch.weaken-button-label': 'Konverter til svak referanse',
  /** Label for action to clear the current value of the select field */
  'inputs.select.action.clear': 'Fjern',
  /** Action message for generating the slug */
  'inputs.slug.action.generate': 'Generer',
  /** Loading message for when the input is actively generating a slug */
  'inputs.slug.action.generating': 'Genererer…',
  /** Error message for when the source to generate a slug from is missing */
  'inputs.slug.error.missing-source':
    'Kjelda manglar. Sjekk kjelda på type {{schemaType}} i skjemaet',
  /** Placeholder for an empty tag input */
  'inputs.tags.placeholder': 'Skriv inn merkelapp og trykk ENTER…',
  /** Placeholder for an empty tag input on touch devices */
  'inputs.tags.placeholder_touch': 'Skriv inn merkelapp…',
  /** Convert to `{{targetType}}` */
  'inputs.untyped-value.convert-button.text': 'Konverter til <code>{{targetType}}</code>',
  /** Encountered an object value without a <code>_type</code> property. */
  'inputs.untyped-value.description':
    'Møtte ein objektverdi utan ein <code>_type</code> eigenskap.',
  /** Either remove the <code>name</code> property of the object declaration, or set <code>_type</code> property on items. */
  'inputs.untyped-value.details.description':
    'Anten fjern <code>name</code> eigenskapen frå objektdeklarasjonen, eller sett ein <code>_type</code> eigenskap på elementa.',
  /** Current value (<code>object</code>): */
  'inputs.untyped-value.details.json-dump-prefix': 'Noeverande verdi (<code>objekt</code>):',
  /** The following types are valid here according to schema: */
  'inputs.untyped-value.details.multi-type-description':
    'Dei følgjande typane er gyldige her i følge skjemaet:',
  /** Developer info */
  'inputs.untyped-value.details.title': 'Utviklarinfo',
  /** Property value missing <code>_type</code> */
  'inputs.untyped-value.title': 'Eigenskapsverdi manglar <code>_type</code>',
  /** Unset value */
  'inputs.untyped-value.unset-item-button.text': 'Fjern verdi',
  /** Select video */
  'inputs.video.select-dialog.title': 'Vel video for «{{targetTitle}}»',

  /** The fallback explanation if no context is provided */
  'insufficient-permissions-message.not-authorized-explanation':
    'Du har ikkje løyve til å få tilgang til denne funksjonen.',
  /** The explanation when unable to create any document at all */
  'insufficient-permissions-message.not-authorized-explanation_create-any-document':
    'Du har ikkje løyve til å opprette eit dokument.',
  /** The explanation when unable to create a particular document */
  'insufficient-permissions-message.not-authorized-explanation_create-document':
    'Du har ikkje løyve til å opprette dette dokumentet.',
  /** The explanation when unable to create a particular type of document */
  'insufficient-permissions-message.not-authorized-explanation_create-document-type':
    'Du har ikkje løyve til å opprette denne typen dokument.',
  /** The explanation when unable to create a new reference in a document */
  'insufficient-permissions-message.not-authorized-explanation_create-new-reference':
    'Du har ikkje løyve til å opprette ein ny referanse.',
  /** The explanation when unable to delete a particular document */
  'insufficient-permissions-message.not-authorized-explanation_delete-document':
    'Du har ikkje løyve til å slette dette dokumentet.',
  /** The explanation when unable to delete a schedule on scheduled publishing */
  'insufficient-permissions-message.not-authorized-explanation_delete-schedules':
    'Du har ikkje løyve til å slette tidsplanar.',
  /** The explanation when unable to discard changes in a particular document */
  'insufficient-permissions-message.not-authorized-explanation_discard-changes':
    'Du har ikkje løyve til å forkaste endringar i dette dokumentet.',
  /** The explanation when unable to duplicate a particular document */
  'insufficient-permissions-message.not-authorized-explanation_duplicate-document':
    'Du har ikkje løyve til å duplisere dette dokumentet.',
  /** The explanation when unable to edit a schedule on scheduled publishing */
  'insufficient-permissions-message.not-authorized-explanation_edit-schedules':
    'Du har ikkje løyve til å redigere tidsplanar.',
  /** The explanation when unable to execute a schedule on scheduled publishing */
  'insufficient-permissions-message.not-authorized-explanation_execute-schedules':
    'Du har ikkje løyve til å utføre tidsplanar.',
  /** The explanation when unable to publish a particular document */
  'insufficient-permissions-message.not-authorized-explanation_publish-document':
    'Du har ikkje løyve til å publisere dette dokumentet.',
  /** The explanation when unable to unpublish a particular document */
  'insufficient-permissions-message.not-authorized-explanation_unpublish-document':
    'Du har ikkje løyve til å avpublisere dette dokumentet.',
  /** Appears after the not-authorized message. Lists the current roles. */
  'insufficient-permissions-message.roles': 'Rollene dine: <Roles/>',
  /** The title for the insufficient permissions message component */
  'insufficient-permissions-message.title': 'Utilstrekkelege løyver',

  /** Body of the logged-out banner shown above the login form for an unknown reason */
  'login.logged-out.generic': 'Økta di er ikkje lenger gyldig. Ver venleg og logg inn på nytt.',
  /** Body of the logged-out banner shown above the login form when the session expired */
  'login.logged-out.session-expired': 'Økta di gjekk ut. Ver venleg og logg inn på nytt.',
  /** Title of the banner shown above the login form after the studio logs the user out */
  'login.logged-out.title': 'Du har vorte logga ut',
  /** Shown above the authorization server's reason when it refused the sign-in */
  'login.oauth.authorization-failed': 'Kunne ikkje logge inn',
  /** Reference below the reason the sign-in was refused, with the OAuth error code the authorization server returned (eg `invalid_target`) */
  'login.oauth.error-code': 'Feilkode: {{code}}',
  /** Shown in place of the authorization server's reason when it refused to sign in to the workspace's project (`invalid_target`) */
  'login.oauth.invalid-target-hint':
    'Denne kontoen har ikkje tilgang til dette prosjektet, eller prosjektet tillèt ikkje innlogging gjennom denne Studioen. Logg inn med ein annan konto, eller kontakt prosjektadministratoren din.',
  /** Button on the login screen of a Studio that signs in with OAuth */
  'login.oauth.sign-in': 'Logg inn med Sanity',
  /** Shown above the reason when the Studio could not start signing in with OAuth */
  'login.oauth.sign-in-failed': 'Kunne ikkje starte innlogginga',
  /** Heading on the login screen of a Studio that signs in with OAuth */
  'login.oauth.title': 'Logg inn for å halde fram',

  /** Unexpected error: `{{error}}` */
  'member-field-error.unexpected-error': 'Uventa feil: {{error}}',

  /** Message shown in the releases and variants menus when the filter matches nothing. `{{filter}}` is the query. */
  'navbar.filter.no-matches': 'Ingenting samsvarar med «{{filter}}»',
  /** Default option label when no variant is selected. */
  'navbar.variant.default': 'Standard',
  /** Placeholder for the variant filter input in the dropdown. */
  'navbar.variant.filter-placeholder': 'Finn målgruppe',
  /** New audience option label for the menu item dropdown in the variants selection menu. */
  'navbar.variant.menu.new-audience': 'Ny målgruppe',
  /** View all option label for the menu item dropdown in the variants selection menu. */
  'navbar.variant.menu.view-all': 'Vis alle',
  /** Tooltip for the link that opens an audience's page from the variants selection menu. */
  'navbar.variant.menu.view-variant': 'Vis målgruppe',
  /** Accessible label for the link that opens an audience's page from the variants selection menu. */
  'navbar.variant.menu.view-variant-aria-label': 'Vis målgruppe {{title}}',

  /** Text shown in warning when browser is using HTTP1 to communicate with the Sanity API */
  'network-check.slow-protocol-warning.description':
    'Nettlesaren din brukar ein utdatert HTTP-protokoll for å kommunisere med Sanity. Dette kan føre til betydeleg redusert ytelse.',
  /** Text for link that takes the user to the Sanity documentation to learn more about the HTTP1 issue */
  'network-check.slow-protocol-warning.learn-more-button.text': 'Lær meir',
  /** Tooltip for the link that takes the user to the Sanity documentation about the HTTP1 issue */
  'network-check.slow-protocol-warning.learn-more-button.tooltip':
    'Opnar Sanity-dokumentasjonen i ei ny fane',
  /** Text for link that takes the user to the Sanity documentation to learn more about the HTTP1 issue */
  'network-check.slow-protocol-warning.snooze-button.text': 'Ikkje vis igjen for denne økta',
  /** Title text for the warning dialog when browser is using HTTP1 to communicate with the Sanity API */
  'network-check.slow-protocol-warning.title': 'Du har bremsene på',

  /** Button label for "Create new document" button */
  'new-document.button': 'Opprett',
  /**
   * Tooltip message displayed when hovering/activating the "Create new document" action,
   * when there are templates/types available for creation
   */
  'new-document.create-new-document-label': 'Nytt dokument…',
  /** Placeholder for the "filter" input within the new document menu */
  'new-document.filter-placeholder': 'Filtrer',
  /** Loading indicator text within the new document menu */
  'new-document.loading': 'Lastar…',
  /** Accessibility label for the list displaying options in the new document menu */
  'new-document.new-document-aria-label': 'Nytt dokument',
  /** Message for when there are no document type options in the new document menu */
  'new-document.no-document-types-found': 'Ingen dokumenttypar funne',
  /**
   * Tooltip message displayed when hovering/activating the "Create new document" action,
   * when there are no templates/types to create from
   */
  'new-document.no-document-types-label': 'Ingen dokumenttypar',
  /** Message for when no results are found for a specific search query in the new document menu */
  'new-document.no-results': 'Ingen resultat for <strong>{{searchQuery}}</strong>',
  /** Aria label for the button that opens the "Create new document" popover/dialog */
  'new-document.open-dialog-aria-label': 'Opprett nytt dokument',
  /** Title for "Create new document" dialog */
  'new-document.title': 'Opprett nytt dokument',

  /** @deprecated Label for button that will make the browser reload when users' studio version is out-of-date */
  'package-version.new-package-available.reload-button': 'Last inn på nytt',
  /** @deprecated Title of the alert for studio users when packages in their studio are out-of-date */
  'package-version.new-package-available.title': 'Sanity Studio er klar for oppdatering!',

  /** Accessible name and tooltip for the button that clears the selected global perspective */
  'perspective.action.clear': 'Tøm val',

  /** Label for action to invite members to the current studio project */
  'presence.action.manage-members': 'Administrer medlemmar',
  /** Accessibility label for presence menu button */
  'presence.aria-label': 'Kven er her',
  /** Message description for when no one else is currently present */
  'presence.no-one-else-description': 'Inviter folk til prosjektet for å sjå deira online status.',
  /** Message title for when no one else is currently present */
  'presence.no-one-else-title': 'Ingen andre er her',
  /** Message for when a user is not in a document (displayed in the global presence menu) */
  'presence.not-in-a-document': 'Ikkje i eit dokument',
  /** Tooltip content text for presence menu button */
  'presence.tooltip-content': 'Kven er her',
  /** Tooltip text for document previews when one user is editing the document in a release */
  'presence.tooltip.one':
    '{{displayName}} redigerer dette dokumentet i utgjevinga «{{releaseTitle}}» akkurat no',
  /** Tooltip text for document previews when one user is editing a published or draft document */
  'presence.tooltip.one-without-release': '{{displayName}} redigerer dette dokumentet akkurat no',
  /** Tooltip text for document previews when multiple users are editing the document */
  'presence.tooltip.other': undefined, // '{{count}} people are editing this document right now'
  /** Release title used in the document preview presence tooltip when the release has no title */
  'presence.tooltip.untitled-release': 'Utan tittel',

  /** Fallback title shown when a preview does not provide a title */
  'preview.default.title-fallback': 'Utan tittel',
  /** Fallback preview value for types that have "no value" (eg null, undefined) */
  'preview.fallback.no-value': '(ingen verdi)',
  /** Alternative text for image being shown while image is being uploaded, in previews */
  'preview.image.file-is-being-uploaded.alt-text': 'Biletet som for tida blir lasta opp',

  /** Compact relative time in the past, in days, eg "3 days ago" (singular) */
  'relative-time.compact.days-ago_one': 'for {{count}} dag sidan',
  /** Compact relative time in the past, in days, eg "3 days ago" (plural) */
  'relative-time.compact.days-ago_other': 'for {{count}} dagar sidan',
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
  'relative-time.just-now': 'nett no',

  /** Action message to add document to new release */
  'release.action.add-to-new-release': 'Legg til i utgjeving',
  /** Action message to add document to release */
  'release.action.add-to-release': 'Legg til i {{title}}',
  /** Tooltip message for document that is already added to release */
  'release.action.already-exists-in-release': 'Dokumentet finst allereie i utgjevinga',
  /** Action message for when document is already in release  */
  'release.action.already-in-release': 'Allereie i utgjeving {{title}}',
  /** Action message for when you click to view all versions you can copy the current document to */
  'release.action.copy-to': 'Kopier versjon til',
  /** Action message for creating new releases */
  'release.action.create-new': 'Ny utgjeving',
  /** Description for toast when version creation failed */
  'release.action.create-version.failure': 'Klarte ikkje å lage versjon',
  /** Action message for deleting a scheduled publish */
  'release.action.delete-schedule': 'Slett tidsplan',
  /** Action message for when document is already in release  */
  'release.action.discard-version': 'Forkast versjon',
  /** Description for toast when version discarding failed */
  'release.action.discard-version.failure': 'Klarte ikkje å forkaste versjon',
  /** Tooltip/label for the action that opens the release edit dialog on the detail page */
  'release.action.edit-details': 'Rediger detaljar',
  /** Action message for editing the schedule of a scheduled publish */
  'release.action.edit-schedule': 'Rediger tidsplan',
  /** Action message for when a new release is created off an existing version, draft or published document */
  'release.action.new-release': 'Ny utgjeving',
  /** Explanation provided when releases can't be created because the workspace release limit has been reached */
  'release.action.new-release.limit-reached': undefined, // 'This workspace is limited to {{count}} release'
  'release.action.new-release.limit-reached_other':
    'Dette arbeidsområdet er avgrensa til {{count}} utgjevingar',
  /** Action message for pausing a scheduled draft so it can be edited */
  'release.action.pause-to-edit': 'Set på pause for å redigere',
  /** Tooltip message for not having permissions for creating new releases */
  'release.action.permission.error': 'Du har ikkje løyve til å utføre denne handlinga',
  /** Action message for running a scheduled draft immediately */
  'release.action.publish-now': 'Publiser no',
  /** Error message description for when a version is reverted from being unpublished */
  'release.action.revert-unpublish-version.failure.description':
    'Prøv igjen eller sjekk tilkoblinga di. Dokumentet vil framleis vere upublisert ved utgjeving.',
  /** Error message title for when a version is reverted from being unpublished */
  'release.action.revert-unpublish-version.failure.title':
    'Klarte ikkje å tilbakestille frå å setje til upublisering ved utgjeving.',
  /** Action message description for when a version is reverted from being unpublished */
  'release.action.revert-unpublish-version.success.description':
    'Du kan no redigere denne versjonen.',
  /** Action message title for when a version is reverted from being unpublished */
  'release.action.revert-unpublish-version.success.title':
    'Vellykka tilbakestilling frå å setje til upublisering ved utgjeving.',
  /** Action message for scheduling a paused draft */
  'release.action.schedule-publish': 'Planlegg publisering',
  /** Error message for when a version is set to be unpublished */
  'release.action.unpublish-version.failure':
    'Klarte ikkje å setje versjonen til å bli avpublisert på utgjeving',
  /** Action message for when a version is set to be unpublished successfully */
  'release.action.unpublish-version.success':
    '<strong>{{title}}</strong> er no sett til å bli avpublisert ved utgjeving',
  /** Action message for when the view release is pressed */
  'release.action.view-release': 'Vis utgjeving',
  /** Action message for when the view scheduled drafts is pressed */
  'release.action.view-scheduled-drafts': 'Vis planlagde utkast',
  /** Label for banner when release is scheduled */
  'release.banner.scheduled-for-publishing-on': 'Planlagt for publisering den {{date}}',
  /** Label for button to show other variants in the document perspective list */
  'release.chip.button.other-variants_one': '+{{count}} variant',
  /** Label for button to show other variants in the document perspective list */
  'release.chip.button.other-variants_other': '+{{count}} variantar',
  /** Label for button to show other versions in the document perspective list*/
  'release.chip.button.other-versions_one': '+{{count}} versjon',
  /** Label for button to show other versions in the document perspective list */
  'release.chip.button.other-versions_other': '+{{count}} versjonar',
  /** Label for Draft chip in document header */
  'release.chip.draft': 'Utkast',
  /** Label for Draft chip in global header */
  'release.chip.global.drafts': 'Utkast',
  /** Label for Published chip in document header */
  'release.chip.published': 'Publisert',
  /** Label for tooltip in chip when document is in an archived release */
  'release.chip.tooltip.archived': 'Denne utgjevinga er arkivert og kan ikkje redigerast.',
  /** Label for tooltip in chip with the created date */
  'release.chip.tooltip.created-date': 'Oppretta {{date}}',
  /** Label for tooltip in draft chip when it's a live edit document */
  'release.chip.tooltip.draft-disabled.live-edit':
    'Dette dokumentet er i live redigeringsmodus, utkast er deaktivert',
  /** Label for tooltip in chip with the lasted edited date */
  'release.chip.tooltip.edited-date': 'Redigert {{date}}',
  /** Label for tooltip in chip when document is intended for a future release that hasn't been scheduled */
  'release.chip.tooltip.intended-for-date': 'Meint for {{date}}',
  /** Label for tooltip in chip when there is no recent draft edits */
  'release.chip.tooltip.no-edits': 'Ingen redigeringar',
  /** Label for tooltip in chip when document isn't published */
  'release.chip.tooltip.not-published': 'Ikkje publisert',
  'release.chip.tooltip.other-variants_one': 'Éin variant',
  'release.chip.tooltip.other-variants_other': '{{count}} variantar',
  'release.chip.tooltip.other-versions_one': 'Ein ekstra versjon utanfor utgjevingar',
  'release.chip.tooltip.other-versions_other': '{{count}} ekstra versjonar utanfor utgjevingar',
  /** Label for tooltip in chip with the published date */
  'release.chip.tooltip.published-date': 'Publisert {{date}}',
  /** Label for tooltip in chip when document is in a release that has been scheduled */
  'release.chip.tooltip.scheduled-for-date': 'Planlagt for {{date}}',
  /** Label for tooltip in scheduled chip without a known date */
  'release.chip.tooltip.unknown-date': 'Ukjent dato',
  /** Label for tooltip on deleted release */
  'release.deleted-tooltip': 'Denne utgjevinga har blitt sletta',
  /** Title for copying version to a new release dialog */
  'release.dialog.copy-to-release.title': 'Kopier versjon til ny utgjeving',
  /** Title for action create a release */
  'release.dialog.create.confirm': 'Opprett utgjeving',
  /** Title for creating releases dialog */
  'release.dialog.create.title': 'Ny utgjeving',
  /** Body text when deleting scheduled draft and draft is already up to date */
  'release.dialog.delete-schedule-draft.body-already-current':
    'Slette denne planlagde utkastet? Utkastet ditt er allereie oppdatert.',
  /** Body text when deleting scheduled draft and changes will be saved to draft */
  'release.dialog.delete-schedule-draft.body-will-save-to-draft':
    'Slette denne planlagde utkastet? Endringane dine vil bli lagra til utkast.',
  /** Body text when deleting scheduled draft with checkbox shown for user choice */
  'release.dialog.delete-schedule-draft.body-with-choice': 'Slette denne planlagde utkastet?',
  /** Confirm button text for deleting a scheduled draft */
  'release.dialog.delete-schedule-draft.confirm': 'Ja, slett tidsplan',
  /** Checkbox label for copying scheduled draft to draft before deletion */
  'release.dialog.delete-schedule-draft.copy-checkbox':
    'Behald dei planlagde endringane mine ved å kopiere dei til utkast (anbefalt)',
  /** Explanation text shown when scheduled draft has different changes than current draft */
  'release.dialog.delete-schedule-draft.different-changes-explanation':
    'Det planlagde utkastet ditt har andre endringar enn det noverande utkastet ditt.',
  /** Header for the dialog confirming deletion of a scheduled draft */
  'release.dialog.delete-schedule-draft.header': 'Slett planlagt utkast',
  /** Explanation text shown when the current draft could not be read */
  'release.dialog.delete-schedule-draft.unresolved-draft-explanation':
    'Det gjeldande utkastet ditt kunne ikkje lastast. Å kopiere dei planlagde endringane dine vil overskrive det.',
  /** Explanation text shown when the scheduled draft could not be read */
  'release.dialog.delete-schedule-draft.unresolved-scheduled-draft-explanation':
    'Det planlagde utkastet ditt kunne ikkje lastast. Å kopiere det kan overskrive utkastet ditt med feil innhald.',
  /** Body text for change schedule dialog */
  'release.dialog.edit-schedule.body': 'Vel ein ny dato og tid for den planlagde publiseringa.',
  /** Confirm button text for change schedule dialog */
  'release.dialog.edit-schedule.confirm': 'Oppdater tidsplan',
  /** Header for change schedule dialog */
  'release.dialog.edit-schedule.header': 'Endre tidsplan',
  /** Label for the save action in the edit release dialog */
  'release.dialog.edit.confirm': 'Lagre',
  /** Field label for the release description in the edit release dialog */
  'release.dialog.edit.description-label': 'Skildring',
  /** Title for the edit release dialog */
  'release.dialog.edit.title': 'Rediger release',
  /** Field label for the release title in the edit release dialog */
  'release.dialog.edit.title-label': 'Tittel',
  /** Body text for the dialog confirming running a scheduled draft immediately */
  'release.dialog.publish-scheduled-draft.body':
    'Er du sikker på at du vil publisere dette planlagde utkastet umiddelbart?',
  /** Confirm button text for running a scheduled draft immediately */
  'release.dialog.publish-scheduled-draft.confirm': 'Ja, køyr no',
  /** Header for the dialog confirming running a scheduled draft immediately */
  'release.dialog.publish-scheduled-draft.header': 'Publiser utkast no',
  /** Label for description in tooltip to explain release types */
  'release.dialog.tooltip.description':
    'Dette er berre for planlegging, førehandsvisningar og hint om dokument er i konflikt. Å setje ei tid her planlegg ikkje utgjevinga di. Du må framleis køyre eller planleggje utgjevinga når alle dokumenta er klare.',
  /** Label for noting that a release time is not final */
  'release.dialog.tooltip.note': 'Du kan alltid endre det seinare.',
  /** Title for tooltip to explain release time */
  'release.dialog.tooltip.title': 'Omtrentleg tid for utgjeving',
  /** The placeholder text when the release doesn't have a description */
  'release.form.placeholder-describe-release': 'Beskriv utgjevinga…',
  /** Tooltip for button to hide release visibility */
  'release.layer.hide': 'Gøym utgjeving',
  /** Label for the release menu */
  'release.menu.label': 'Meny for utgjeving',
  /** Menu item label for scheduled drafts */
  'release.menu.scheduled-drafts': 'Vis planlagde utkast',
  /** Menu item label for scheduled drafts, in the releases menu of a studio with the variants beta */
  'release.menu.scheduled-drafts-variants': 'Vis planlagde utkast',
  /** Tooltip for the release menu */
  'release.menu.tooltip': 'Handlingar',
  /** Menu item label for viewing content releases */
  'release.menu.view-releases': 'Vis innhaldsutgjevingar',
  /** Menu item label for viewing content releases, in the releases menu of a studio with the variants beta */
  'release.menu.view-releases-variants': 'Vis innhaldsreleasar',
  /** Label above a release's title in the navbar perspective chip's tooltip */
  'release.navbar.chip-label.release': 'Release',
  /** Label above "Drafts" or "Published" in the navbar perspective chip's tooltip */
  'release.navbar.chip-label.version': 'Versjon',
  /** Label for draft perspective in navbar */
  'release.navbar.drafts': 'Utkast',
  /** Placeholder for the releases perspective filter. */
  'release.navbar.filter-placeholder': 'Finn ein versjon eller utgjeving',
  /** Placeholder for the perspective filter in a studio with content releases off, where the menu lists no releases. */
  'release.navbar.filter-placeholder-no-releases': 'Søk i versjonar…',
  /** Placeholder for the releases perspective filter in a studio with the variants beta. */
  'release.navbar.filter-placeholder-variants': 'Søk i versjonar og releasar…',
  /** Accessible name for the chevron that opens the releases menu */
  'release.navbar.open-releases': 'Opne utgjevingar',
  /** Label for published releases in navbar */
  'release.navbar.published': 'Publisert',
  /** Tooltip for releases navigation in navbar */
  'release.navbar.tooltip': 'Vis planlegging',
  /** Accessible label for the link that opens a release's page from the global perspective menu */
  'release.navbar.view-release-aria-label': 'Vis utgåve {{title}}',
  /** The placeholder text when the release doesn't have a title */
  'release.placeholder-untitled-release': 'Utgjeving utan tittel',
  /** Description for warning that the published schedule time is in the past */
  'release.schedule-dialog.publish-date-in-past-warning': 'Planlegg for ein framtidig tid og dato.',
  /** Label for date picker when scheduling a release */
  'release.schedule-dialog.select-publish-date-label': 'Publiser på',
  /** The toast description that will be shown when the user has a release perspective which is now archived */
  'release.toast.archived-release.description': 'Denne utgjevinga har blitt fråkopla',
  /** The toast title that will be shown when the user has a release perspective which is now archived */
  'release.toast.archived-release.title': "Utgjevinga '{{title}}' blei arkivert",
  /** The toast title that will be shown the creating a release fails */
  'release.toast.create-release-error.title': 'Klarte ikkje å opprette utgjeving',
  /** Error toast for deleting a scheduled draft */
  'release.toast.delete-schedule-draft.error':
    'Klarte ikkje å slette det planlagde utkastdokumentet <strong>{{title}}</strong>: {{error}}',
  /** Success toast for deleting a scheduled draft */
  'release.toast.delete-schedule-draft.success':
    'Det planlagde utkastdokumentet <strong>{{title}}</strong> har blitt sletta.',
  /** The toast title shown when saving edits to a release's details fails */
  'release.toast.edit-release-error.title': 'Klarte ikkje å lagre release-detaljar',
  /** The toast title that will be shown when the user has a release perspective which is now deleted
   * @deprecated – no longer needed
   * */
  'release.toast.not-found-release.title': "Kunne ikkje finne utgjevinga '{{title}}'",
  /** Error toast for pausing a scheduled draft */
  'release.toast.pause-scheduled-draft.error':
    'Klarte ikkje å pause det planlagde utkastdokumentet <strong>{{title}}</strong>: {{error}}',
  /** Error toast for running a scheduled publish immediately */
  'release.toast.publish-scheduled-draft.error':
    'Klarte ikkje å publisere det planlagde utkastdokumentet <strong>{{title}}</strong>: {{error}}',
  /** Success toast for running a scheduled publish immediately */
  'release.toast.publish-scheduled-draft.success':
    'Det planlagde utkastdokumentet <strong>{{title}}</strong> har blitt publisert.',
  /** The toast description that will be shown when the user has a release perspective which is now published */
  'release.toast.published-release.description': 'Denne utgjevinga har blitt fråkopla',
  /** The toast title that will be shown when the user has a release perspective which is now published */
  'release.toast.published-release.title': "Utgjevinga '{{title}}' blei publisert",
  /** The toast title shown when a link selects a release in a studio with content releases off. `{{name}}` is the release id from the link */
  'release.toast.releases-off-perspective.title':
    'Utgåver er av i dette studioet, så denne lenka opnar utan utgåva si',
  /** Error toast for rescheduling a draft */
  'release.toast.reschedule-scheduled-draft.error':
    'Klarte ikkje å planleggje det planlagde utkastdokumentet <strong>{{title}}</strong> på nytt: {{error}}',
  /** Success toast for rescheduling a draft */
  'release.toast.reschedule-scheduled-draft.success':
    'Det planlagde utkastdokumentet <strong>{{title}}</strong> har blitt planlagt på nytt.',
  /** Error toast for scheduling a paused draft */
  'release.toast.schedule-publish.error': 'Klarte ikkje å planlegge utkast: {{error}}',
  /** Success toast for scheduling a paused draft */
  'release.toast.schedule-publish.success': 'Utkastet er planlagt',
  /** The toast title that will be shown when the user has a scheduled draft perspective which is now published */
  'release.toast.scheduled-draft-published.title': 'Det planlagde utkastet blei publisert',
  /** Label for when a version of a document has already been added to the release */
  'release.tooltip.already-added': 'Ein versjon av dette dokumentet har allereie blitt lagt til',
  /** Label for when a release is scheduled / scheduling and a user can't add a document version to it */
  'release.tooltip.locked':
    'Denne utgjevinga har blitt planlagt. Avplanlegg ho for å leggje til fleire dokument.',
  /** Label for the release type 'as soon as possible' */
  'release.type.asap': 'Så snart som mogleg',
  /** Label for the release type 'at time', meaning it's a release with a scheduled date */
  'release.type.scheduled': 'Til fastsett tid',
  /** Label for the release type 'undecided' */
  'release.type.undecided': 'Uavgjort',
  /** Tooltip for the dropdown to show all versions of document */
  'release.version-list.tooltip': 'Sjå alle dokumentversjonar',

  /** Button text for contacting support in the releases misconfiguration dialog */
  'releases.upsell.misconfiguration.contact-support': 'Kontakt støtte',
  /** Header for the releases misconfiguration dialog */
  'releases.upsell.misconfiguration.header': 'Konfigurasjonsproblem med innhaldsutgjevingar',
  /** Message shown in the releases misconfiguration dialog */
  'releases.upsell.misconfiguration.message':
    'Innhaldsutgjevingar er aktivert for prosjektet ditt, men det ser ut til å vere eit konfigurasjonsproblem med grensene for utgjevingane dine. Vennligst kontakt støtte for å få innhaldsutgjevingane dine riktig konfigurert.',

  /** Confirm button text for the schedule publish dialog */
  'schedule-publish-dialog.confirm': 'Planlegg',
  /** Description for the schedule publish dialog */
  'schedule-publish-dialog.description': 'Vel når dette dokumentet skal publiserast.',
  /** Header for the schedule publish dialog */
  'schedule-publish-dialog.header': 'Planlegg utkast for publisering',

  /** Title for a scheduled draft release */
  'scheduled-drafts.release.title': 'Planlagt publisering',

  /** Label for the dataset of the workspace whose schema failed to compile */
  'schema-errors.location.dataset': 'Dataset',
  /** Label for the project ID of the workspace whose schema failed to compile */
  'schema-errors.location.project-id': 'Prosjekt-ID',
  /** Label for the source within the workspace whose schema failed to compile
   * @deprecated no longer in use
   */
  'schema-errors.location.source': 'Kjelde',
  /** Title for the section naming the workspace whose schema failed to compile */
  'schema-errors.location.title': 'Feilstad',
  /** Label for the workspace whose schema failed to compile */
  'schema-errors.location.workspace': 'Arbeidsområde',
  /** Title for the schema errors screen */
  'schema-errors.title': 'Skjemafeil',

  /** Accessibility label to open search action when the search would go fullscreen (eg on narrower screens) */
  'search.action-open-aria-label': 'Opne søk',
  /** Action label for adding a search filter */
  'search.action.add-filter': 'Legg til filter',
  /** Action label for clearing search filters */
  'search.action.clear-filters': 'Fjern filter',
  /** Label for action to clear recent searches */
  'search.action.clear-recent-searches': 'Fjern nylege søk',
  /** Accessibility label for action to clear all currently applied document type filters */
  'search.action.clear-type-filters-aria-label': 'Fjern valde filter',
  /** Label for action to clear all currently applied document type filters */
  'search.action.clear-type-filters-label': 'Fjern',
  /** Accessibility label for when the search is full screen (on narrow screens) and you want to close the search */
  'search.action.close-search-aria-label': 'Lukk søk',
  /** Accessibility label for filtering by document type */
  'search.action.filter-by-document-type-aria-label': 'Filtrer etter dokumenttype',
  /** Accessibility action label for removing an already applied search filter */
  'search.action.remove-filter-aria-label': 'Fjern filter',
  /**
   * Text displayed when either no document type(s) have been selected, or we need a fallback,
   * eg "Search for all types".
   */
  'search.action.search-all-types': 'Søk alle dokument',
  /**
   * Text displayed when we are able to determine one or more document types that will be used for
   * searching, and can fit within the space assigned by the design.
   */
  'search.action.search-specific-types': 'Søk etter {{types, list}}',
  /**
   * Text displayed when we are able to determine one or more document types that will be used for
   * searching, but cannot list them all within the space assigned by the design, so we need an
   * additional "and X more" suffix. Allows using pluralization suffixes, eg `_one`, `_other` etc.
   */
  'search.action.search-specific-types-truncated': undefined, // 'Search for {{types, list}} +{{count}} more'
  /** Dialog title for action to select an asset of unknown type */
  'search.action.select-asset': 'Velg ressurs',
  /** Dialog title for action to select a file asset */
  'search.action.select-asset_file': 'Velg fil',
  /** Dialog title for action to select an image asset */
  'search.action.select-asset_image': 'Velg bilete',
  /** Accessibility label for when the search is full screen (on narrow screens) and you want to hide filters */
  'search.action.toggle-filters-aria-label_hide': 'Skjul filter',
  /** Accessibility label for when the search is full screen (on narrow screens) and you want to show filters */
  'search.action.toggle-filters-aria-label_show': 'Vis filter',
  /** Label for when the search is full screen (on narrow screens) and you want to hide filters */
  'search.action.toggle-filters-label_hide': 'Skjul filter',
  /** Label for when the search is full screen (on narrow screens) and you want to show filters */
  'search.action.toggle-filters-label_show': 'Vis filter',
  /** Tooltip text for the global search button */
  'search.button.tooltip': 'Søk',
  /**
   * A list of provided types (use `list` formatter preferably).
   */
  'search.document-type-list': '{{types, list}}',
  /**
   * In the context of a list of document types - no filtering selection has been done,
   * thus the default is "all types".
   */
  'search.document-type-list-all-types': 'Alle typar',
  /**
   * A list of provided types that has been truncated - more types are included but not displayed,
   * thus we need to indicate that there are more. Allows using pluralization suffixes,
   * eg `_one`, `_other` etc.
   */
  'search.document-type-list-truncated': undefined, // '{{types, list}} +{{count}} more'
  /** Accessibility label for list displaying the available document types */
  'search.document-types-aria-label': 'Dokumenttypar',
  /** Label for when no document types matching the filter are found */
  'search.document-types-no-matches-found': 'Ingen treff for {{filter}}',
  /** Description for error when a filter cannot be displayed, describes that you should check the schema */
  'search.error.display-filter-description':
    'Dette kan tyde på ugyldige alternativ definert i ditt skjema.',
  /** Title for error when a filter cannot be displayed (mainly a developer-oriented error) */
  'search.error.display-filter-title': 'Ein feil oppstod ved visning av dette filteret.',
  /** Description for error when no valid asset source is found, describes that you should check the the current studio config */
  'search.error.no-valid-asset-source-check-config-description':
    'Sjekk at det er aktivert i konfigurasjonsfila for studioet ditt.',
  /** Description for error when no valid asset source is found, describes that only the default asset is supported */
  'search.error.no-valid-asset-source-only-default-description':
    'For tida er berre standard ressurskjelde støtta.',
  /** Title for error when no valid asset sources found */
  'search.error.no-valid-asset-source-title': 'Ingen gyldige ressurskjelder funne.',
  /** Helpful description for when search returned an error that we are not able to describe in detail */
  'search.error.unspecified-error-help-description': 'Prøv igjen eller sjekk tilkoblinga di',
  /** Title label for when search returned an error that we are not able to describe in detail */
  'search.error.unspecified-error-title': 'Noko gjekk gale under søkinga',
  /**
   * Label for "All fields", a label that appears above the list of available fields when filtering.
   * If one or more document type has been chosen as filter, this label is replaced with a group of
   * fields per selected document type
   */
  'search.filter-all-fields-header': 'Alle felt',
  /** Label for the action of changing from one file to a different file in asset search filter */
  'search.filter-asset-change_file': 'Bytt fil',
  /** Label for the action of changing from one image to a different image in asset search filter */
  'search.filter-asset-change_image': 'Bytt bilete',
  /** Label for the action of clearing the currently selected asset in an image/file filter */
  'search.filter-asset-clear': 'Fjern',
  /** Label for the action of selecting a file in asset search filter */
  'search.filter-asset-select_file': 'Velg fil',
  /** Label for the action of selecting an image in asset search filter */
  'search.filter-asset-select_image': 'Velg bilete',
  /** Label for boolean filter - false */
  'search.filter-boolean-false': 'Usann',
  /** Label for boolean filter - true */
  'search.filter-boolean-true': 'Sann',
  /** Accessibility label for list that lets you filter fields by title, when adding a new filter in search */
  'search.filter-by-title-aria-label': 'Filtrer etter tittel',
  /** Accessibility label for date filter input */
  'search.filter-date-aria-label': 'Dato',
  /** Accessibility label for selecting end date on the date range search filter */
  'search.filter-date-range-end-date-aria-label': 'Sluttdato',
  /** Accessibility label for selecting start date on the date range search filter */
  'search.filter-date-range-start-date-aria-label': 'Startdato',
  /**
   * Label for "Days"/"Months"/"Years" when selecting it as unit in "X days ago" search filter.
   * Capitalized, as it would be listed in a dropdown.
   */
  'search.filter-date-unit_days': 'Dagar',
  'search.filter-date-unit_months': 'Månader',
  'search.filter-date-unit_years': 'År',
  /** Accessibility label for selecting the unit (day/month/year) when adding "X days ago" search filter */
  'search.filter-date-unit-aria-label': 'Vel eining',
  /** Accessibility label for the input value (days/months/years) when adding "X days ago" search filter */
  'search.filter-date-value-aria-label': 'Eining verdi',
  /** Label for "field description" shown in tooltip when navigating list of possible fields to filter */
  'search.filter-field-tooltip-description': 'Feltbeskriving',
  /** Label for "field name" shown in tooltip when navigating list of possible fields to filter */
  'search.filter-field-tooltip-name': 'Feltnamn',
  /** Label for "Used in document types", a list of the document types a field appears in. Shown in tooltip when navigating list of possible fields to filter */
  'search.filter-field-tooltip-used-in-document-types': 'Brukt i dokumenttypar',
  /** Label for when no fields/filters are found for the given term */
  'search.filter-no-matches-found': 'Ingen treff for {{filter}}',
  /** Placeholder value for maximum numeric value filter */
  'search.filter-number-max-value-placeholder': 'Maks verdi',
  /** Placeholder value for minimum numeric value filter */
  'search.filter-number-min-value-placeholder': 'Min verdi',
  /** Placeholder value for the number filter */
  'search.filter-number-value-placeholder': 'Verdi',
  /** Placeholder for the "Filter" input, when narrowing possible fields/filters */
  'search.filter-placeholder': 'Filtrer',
  /** Label for the action of clearing the currently selected document in a reference filter */
  'search.filter-reference-clear': 'Fjern',
  /**
   * Label for "shared fields", a label that appears above a list of fields that all filtered types
   * have in common, when adding a new filter. For instance, if "book" and "employee" both have a
   * "title" field, this field would be listed under "shared fields".
   * */
  'search.filter-shared-fields-header': 'Delte felt',
  /** Placeholder value for the string filter */
  'search.filter-string-value-placeholder': 'Verdi',
  /** Label/placeholder prompting user to select one of the predefined, allowed values for a string field */
  'search.filter-string-value-select-predefined-value': 'Vel…',
  /** Accessibility label for the "Filters" list, that is shown when using "Add filter" in search (singular) */
  'search.filters-aria-label_one': 'Filter',
  /** Accessibility label for the "Filters" list, that is shown when using "Add filter" in search (plural) */
  'search.filters-aria-label_other': 'Filter',
  /** Label for instructions on how to use the search - displayed when no recent searches are available */
  'search.instructions': 'Bruk <ControlsIcon/> for å forbetre søket ditt',
  /** Helpful description for when no search results are found */
  'search.no-results-help-description': 'Prøv eit anna søkeord eller juster filtrene dine',
  /** Title label for when no search results are found */
  'search.no-results-title': 'Ingen resultat funne',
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
    '<Field/> <Operator>har</Operator> <Value>{{count}} element</Value>',
  'search.operator.array-count-equal.description_other':
    '<Field/> <Operator>har</Operator> <Value>{{count}} element</Value>',
  'search.operator.array-count-equal.name': 'mengde er',
  'search.operator.array-count-gt.description_one':
    '<Field/> <Operator>har ></Operator> <Value>{{count}} element</Value>',
  'search.operator.array-count-gt.description_other':
    '<Field/> <Operator>har ></Operator> <Value>{{count}} element</Value>',
  'search.operator.array-count-gt.name': 'mengde større enn',
  'search.operator.array-count-gte.description_one':
    '<Field/> <Operator>har ≥</Operator> <Value>{{count}} element</Value>',
  'search.operator.array-count-gte.description_other':
    '<Field/> <Operator>har ≥</Operator> <Value>{{count}} element</Value>',
  'search.operator.array-count-gte.name': 'mengde større enn eller lik',
  'search.operator.array-count-lt.description_one':
    '<Field/> <Operator>har <</Operator> <Value>{{count}} element</Value>',
  'search.operator.array-count-lt.description_other':
    '<Field/> <Operator>har <</Operator> <Value>{{count}} element</Value>',
  'search.operator.array-count-lt.name': 'mengde mindre enn',
  'search.operator.array-count-lte.description_one':
    '<Field/> <Operator>har ≤</Operator> <Value>{{count}} element</Value>',
  'search.operator.array-count-lte.description_other':
    '<Field/> <Operator>har ≤</Operator> <Value>{{count}} element</Value>',
  'search.operator.array-count-lte.name': 'mengde mindre enn eller lik',
  'search.operator.array-count-not-equal.description_one':
    '<Field/> <Operator>har ikkje</Operator> <Value>{{count}} element</Value>',
  'search.operator.array-count-not-equal.description_other':
    '<Field/> <Operator>har ikkje</Operator> <Value>{{count}} element</Value>',
  'search.operator.array-count-not-equal.name': 'mengde er ikkje',
  /**
   * Array should have a count within the range of given filter values.
   * Gets passed `{{from}}` and `{{to}}` values.
   **/
  'search.operator.array-count-range.description':
    '<Field/> <Operator>har mellom</Operator> <Value>{{from}} → {{to}} element</Value>',
  'search.operator.array-count-range.name': 'mengde er mellom',
  'search.operator.array-list-includes.description':
    '<Field/> <Operator>inkluderer</Operator> <Value>{{value}}</Value>',
  'search.operator.array-list-includes.name': 'inkluderer',
  'search.operator.array-list-not-includes.description':
    '<Field/> <Operator>inkluderer ikkje</Operator> <Value>{{value}}</Value>',
  'search.operator.array-list-not-includes.name': 'inkluderer ikkje',
  'search.operator.array-reference-includes.description':
    '<Field/> <Operator>inkluderer</Operator> <Value>{{value}}</Value>',
  'search.operator.array-reference-includes.name': 'inkluderer',
  'search.operator.array-reference-not-includes.description':
    '<Field/> <Operator>inkluderer ikkje</Operator> <Value>{{value}}</Value>',
  'search.operator.array-reference-not-includes.name': 'inkluderer ikkje',
  'search.operator.asset-file-equal.description':
    '<Field/> <Operator>er</Operator> <Value>{{value}}</Value>',
  'search.operator.asset-file-equal.name': 'er',
  'search.operator.asset-file-not-equal.description':
    '<Field/> <Operator>er ikkje</Operator> <Value>{{value}}</Value>',
  'search.operator.asset-file-not-equal.name': 'er ikkje',
  'search.operator.asset-image-equal.description':
    '<Field/> <Operator>er</Operator> <Value>{{value}}</Value>',
  'search.operator.asset-image-equal.name': 'er',
  'search.operator.asset-image-not-equal.description':
    '<Field/> <Operator>er ikkje</Operator> <Value>{{value}}</Value>',
  'search.operator.asset-image-not-equal.name': 'er ikkje',
  /**
   * Boolean value should be the given filter value (true/false).
   * Context passed is `true` and `false`, allowing for more specific translations:
   * - `search.operator.boolean-equal.description_true`
   * - `search.operator.boolean-equal.description_false`
   */
  'search.operator.boolean-equal.description':
    '<Field/> <Operator>er</Operator> <Value>{{value}}</Value>',
  'search.operator.boolean-equal.name': 'er',
  'search.operator.date-after.description':
    '<Field/> <Operator>er etter</Operator> <Value>{{value}}</Value>',
  'search.operator.date-after.name': 'etter',
  'search.operator.date-before.description':
    '<Field/> <Operator>er før</Operator> <Value>{{value}}</Value>',
  'search.operator.date-before.name': 'før',
  'search.operator.date-equal.description':
    '<Field/> <Operator>er</Operator> <Value>{{value}}</Value>',
  'search.operator.date-equal.name': 'er',
  'search.operator.date-last.description':
    '<Field/> <Operator>er i dei siste</Operator> <Value>{{value}}</Value>',
  'search.operator.date-last.name': 'siste',
  'search.operator.date-not-equal.description':
    '<Field/> <Operator>er ikkje</Operator> <Value>{{value}}</Value>',
  'search.operator.date-not-equal.name': 'er ikkje',
  'search.operator.date-range.description': '<Field/> <Operator>er mellom</Operator> <Value/>',
  'search.operator.date-range.name': 'er mellom',
  'search.operator.date-time-after.description':
    '<Field/> <Operator>er etter</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-after.name': 'etter',
  'search.operator.date-time-before.description':
    '<Field/> <Operator>er før</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-before.name': 'før',
  'search.operator.date-time-equal.description':
    '<Field/> <Operator>er</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-equal.name': 'er',
  'search.operator.date-time-last.description':
    '<Field/> <Operator>er i dei siste</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-last.name': 'siste',
  'search.operator.date-time-not-equal.description':
    '<Field/> <Operator>er ikkje</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-not-equal.name': 'er ikkje',
  'search.operator.date-time-range.description': '<Field/> <Operator>er mellom</Operator> <Value/>',
  'search.operator.date-time-range.name': 'er mellom',
  'search.operator.defined.description':
    '<Field/> <Operator>er</Operator> <Value>ikkje tom</Value>',
  'search.operator.defined.name': 'ikkje tom',
  'search.operator.not-defined.description': '<Field/> <Operator>er</Operator> <Value>tom</Value>',
  'search.operator.not-defined.name': 'tom',
  'search.operator.number-equal.description':
    '<Field/> <Operator>er</Operator> <Value>{{value}}</Value>',
  'search.operator.number-equal.name': 'er',
  'search.operator.number-gt.description':
    '<Field/> <Operator>></Operator> <Value>{{value}}</Value>',
  'search.operator.number-gt.name': 'større enn',
  'search.operator.number-gte.description':
    '<Field/> <Operator>≥</Operator> <Value>{{value}}</Value>',
  'search.operator.number-gte.name': 'større enn eller lik',
  'search.operator.number-lt.description':
    '<Field/> <Operator><</Operator> <Value>{{value}}</Value>',
  'search.operator.number-lt.name': 'mindre enn',
  'search.operator.number-lte.description':
    '<Field/> <Operator>≤</Operator> <Value>{{value}}</Value>',
  'search.operator.number-lte.name': 'mindre enn eller lik',
  'search.operator.number-not-equal.description':
    '<Field/> <Operator>er ikkje</Operator> <Value>{{value}}</Value>',
  'search.operator.number-not-equal.name': 'er ikkje',
  'search.operator.number-range.description':
    '<Field/> <Operator>er mellom</Operator> <Value>{{from}} → {{to}}</Value>',
  'search.operator.number-range.name': 'er mellom',
  'search.operator.portable-text-contains.description':
    '<Field/> <Operator>inneheld</Operator> <Value>{{value}}</Value>',
  'search.operator.portable-text-contains.name': 'inneheld',
  'search.operator.portable-text-equal.description':
    '<Field/> <Operator>er</Operator> <Value>{{value}}</Value>',
  'search.operator.portable-text-equal.name': 'er',
  'search.operator.portable-text-not-contains.description':
    '<Field/> <Operator>inneheld ikkje</Operator> <Value>{{value}}</Value>',
  'search.operator.portable-text-not-contains.name': 'inneheld ikkje',
  'search.operator.portable-text-not-equal.description':
    '<Field/> <Operator>er ikkje</Operator> <Value>{{value}}</Value>',
  'search.operator.portable-text-not-equal.name': 'er ikkje',
  'search.operator.reference-asset-file.description':
    '<Field/> <Operator>→</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-asset-file.name': 'fil',
  'search.operator.reference-asset-image.description':
    '<Field/> <Operator>→</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-asset-image.name': 'bilete',
  'search.operator.reference-document.description':
    '<Field/> <Operator>→</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-document.name': 'dokument',
  'search.operator.reference-equal.description':
    '<Field/> <Operator>er</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-equal.name': 'er',
  'search.operator.reference-not-equal.description':
    '<Field/> <Operator>er ikkje</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-not-equal.name': 'er ikkje',
  'search.operator.slug-contains.description':
    '<Field/> <Operator>inneheld</Operator> <Value>{{value}}</Value>',
  'search.operator.slug-contains.name': 'inneholder',
  'search.operator.slug-equal.description':
    '<Field/> <Operator>er</Operator> <Value>{{value}}</Value>',
  'search.operator.slug-equal.name': 'er',
  'search.operator.slug-not-contains.description':
    '<Field/> <Operator>inneholder ikkje</Operator> <Value>{{value}}</Value>',
  'search.operator.slug-not-contains.name': 'inneholder ikkje',
  'search.operator.slug-not-equal.description':
    '<Field/> <Operator>er ikkje</Operator> <Value>{{value}}</Value>',
  'search.operator.slug-not-equal.name': 'er ikkje',
  'search.operator.string-contains.description':
    '<Field/> <Operator>inneholder</Operator> <Value>{{value}}</Value>',
  'search.operator.string-contains.name': 'inneholder',
  'search.operator.string-equal.description':
    '<Field/> <Operator>er</Operator> <Value>{{value}}</Value>',
  'search.operator.string-equal.name': 'er',
  'search.operator.string-list-equal.description':
    '<Field/> <Operator>er</Operator> <Value>{{value}}</Value>',
  'search.operator.string-list-equal.name': 'er',
  'search.operator.string-list-not-equal.description':
    '<Field/> <Operator>er ikkje</Operator> <Value>{{value}}</Value>',
  'search.operator.string-list-not-equal.name': 'er ikkje',
  'search.operator.string-not-contains.description':
    '<Field/> <Operator>inneholder ikkje</Operator> <Value>{{value}}</Value>',
  'search.operator.string-not-contains.name': 'inneholder ikkje',
  'search.operator.string-not-equal.description':
    '<Field/> <Operator>er ikkje</Operator> <Value>{{value}}</Value>',
  'search.operator.string-not-equal.name': 'er ikkje',
  /** Label for the "Best match" search ordering type */
  'search.ordering.best-match-label': 'Beste treff',
  /** Label for the "Created: Oldest first" search ordering type */
  'search.ordering.created-ascending-label': 'Oppretta: Eldst først',
  /** Label for the "Created: Newest first" search ordering type */
  'search.ordering.created-descending-label': 'Oppretta: Nyast først',
  /** Label for the "Updated: Oldest first" search ordering type */
  'search.ordering.updated-ascending-label': 'Oppdatert: Eldst først',
  /** Label for the "Updated: Newest first" search ordering type */
  'search.ordering.updated-descending-label': 'Oppdatert: Nyast først',
  /** Placeholder text for the global search input field */
  'search.placeholder': 'Søk',
  /** Accessibility label for the recent searches section, shown when no valid search terms has been given */
  'search.recent-searches-aria-label': 'Nylege søk',
  /** Label/heading shown for the recent searches section */
  'search.recent-searches-label': 'Nylege søk',
  /** Accessibility label for the search results section, shown when the user has typed valid terms */
  'search.search-results-aria-label': 'Søkjeresultat',

  /** Accessibility label for the navbar status button */
  'status-button.aria-label': 'Konfigurasjonsstatus',

  'time-zone.action.search-for-timezone-placeholder': 'Søk etter ein by eller tidssone',
  'time-zone.action.select-local-time-zone': 'Vel lokal tidssone',
  'time-zone.dialog-info.content-releases':
    'Den valde tidssonen vil endre korleis datoar blir representerte i innhaldsutgjevingar.',
  'time-zone.dialog-info.input':
    'Den valde tidssonen vil endre korleis datoar blir representerte berre for dette inndatafeltet i dette dokumentet.',
  'time-zone.dialog-info.scheduled-publishing':
    'Den valde tidssonen vil endre korleis datoar blir representerte i tidsplanar.',
  'time-zone.local-time': 'lokal tid',
  'time-zone.time-zone': 'Tidssone',
  /**
   * Tooltip content for the time zone dialog
   * @deprecated no longer in use
   */
  'time-zone.time-zone-tooltip-content-releases':
    'Viser utgjevingar i {{alternativeName}} GMT{{offset}}',
  'time-zone.time-zone-tooltip-input':
    'Viser <em>{{title}}</em> i {{alternativeName}} GMT{{offset}}',
  /**
   * Tooltip content for the time zone dialog
   * @deprecated no longer in use
   */
  'time-zone.time-zone-tooltip-scheduled-publishing':
    'Viser tidsplanar i {{alternativeName}} GMT{{offset}}',

  /** Title for the changes tooltip in the history inspector*/
  'timeline.changes.title': 'Endringar av',
  /** Description for error when the timeline for the given document can't be loaded */
  'timeline.error.load-document-changes-description':
    'Dokumenthistorikktransaksjonane har ikkje blitt påverka.',
  /** Title for error when the timeline for the given document can't be loaded */
  'timeline.error.load-document-changes-title':
    'Det oppstod ein feil under henting av dokumentendringar.',
  /** Description for error when the timeline for the given document can't be loaded */
  'timeline.error.load-document-changes-version-description':
    'Aktiver events API gjennom Studio-konfigurasjonen for å sjå dokumenthistorikk.',
  /** Title for error when the timeline for the given version document can't be loaded */
  'timeline.error.load-document-changes-version-title':
    'Historikk for versjonsdokument er berre tilgjengeleg gjennom Events API.',
  /** Error description for when the document doesn't have history */
  'timeline.error.no-document-history-description':
    'Når du endrar innhaldet i dokumentet, vil versjonane av dokumentet visast i denne menyen.',
  /** Error title for when the document doesn't have history */
  'timeline.error.no-document-history-title': 'Ingen dokumenthistorikk',
  /** Error prompt when revision cannot be loaded */
  'timeline.error.unable-to-load-revision': 'Kan ikkje laste revisjon',
  /** Label for when the timeline item is the latest in the history */
  'timeline.latest': 'Siste',
  /** Label for latest revision for timeline menu dropdown */
  'timeline.latest-revision': 'Siste revisjon',
  /**
   * Label for latest revision for timeline menu dropdown
   * @deprecated as of `v3.47.0` `timeline.latest-revision` should be used instead. Note: _usage_ of this key is deprecated, but Studios on `< v3.47.0` still require this key to be _defined_
   * */
  'timeline.latest-version': 'Siste versjon',
  /** The aria-label for the list of revisions in the timeline */
  'timeline.list.aria-label': 'Dokumentrevisjonar',
  /** Label for loading history */
  'timeline.loading-history': 'Lastar historikk…',
  'timeline.no-previous-events': 'Ingen tidlegare hendingar',
  /** Label shown in review changes timeline when a document has been created */
  'timeline.operation.created': 'Oppretta',
  /** Label shown in review changes timeline when a document has been created, with a timestamp */
  'timeline.operation.created_timestamp': 'Oppretta: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document was initially created */
  'timeline.operation.created-initial': 'Oppretta',
  /** Label shown in review changes timeline when a document was initially created, with a timestamp */
  'timeline.operation.created-initial_timestamp': 'Oppretta: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document has been deleted */
  'timeline.operation.deleted': 'Sletta',
  /** Label shown in review changes timeline when a document has been deleted, with a timestamp */
  'timeline.operation.deleted_timestamp': 'Sletta: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a draft document has been created*/
  'timeline.operation.draft-created': 'Utkast oppretta',
  /** Label shown in review changes timeline when a draft document has been created, with a timestamp */
  'timeline.operation.draft-created_timestamp': 'Utkast oppretta: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a draft has been discarded */
  'timeline.operation.draft-discarded': 'Forkasta utkast',
  /** Label shown in review changes timeline when a draft has been discarded, with a timestamp */
  'timeline.operation.draft-discarded_timestamp': 'Forkasta utkast: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a draft has been edited */
  'timeline.operation.edited-draft': 'Redigert',
  /** Label shown in review changes timeline when a draft has been edited, with a timestamp */
  'timeline.operation.edited-draft_timestamp': 'Redigert: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document has been edited live */
  'timeline.operation.edited-live': 'Redigert live',
  /** Label shown in review changes timeline when a document has been edited live, with a timestamp */
  'timeline.operation.edited-live_timestamp': 'Redigert live: {{timestamp, datetime}}',
  /** Label shown in review changes timeline event when transactions have been deleted by retention policy */
  'timeline.operation.history-cleared': 'Sletta av oppbevaringspolicy',
  /** Label shown in review changes timeline when a document was published */
  'timeline.operation.published': 'Publisert',
  /** Label shown in review changes timeline when a document was published, with a timestamp */
  'timeline.operation.published_timestamp': 'Publisert: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document was unpublished */
  'timeline.operation.unpublished': 'Avpublisert',
  /** Label shown in review changes timeline when a document was unpublished, with a timestamp */
  'timeline.operation.unpublished_timestamp': 'Avpublisert: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document version has been created */
  'timeline.operation.version-created': 'Versjon oppretta',
  /** Label shown in review changes timeline when a document version has been created, with a timestamp */
  'timeline.operation.version-created_timestamp': 'Versjon oppretta: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document version has been discarded */
  'timeline.operation.version-discarded': 'Versjon forkasta',
  /** Label shown in review changes timeline when a document version has been discarded, with a timestamp */
  'timeline.operation.version-discarded_timestamp': 'Versjon forkasta: {{timestamp, datetime}}',
  /**
   * Label for determining since which version the changes for timeline menu dropdown are showing.
   * Receives the time label as a parameter (`timestamp`).
   */
  'timeline.since': 'Sidan: {{timestamp, datetime}}',
  /** Label for missing change version for timeline menu dropdown are showing */
  'timeline.since-version-missing': 'Sidan: ukjend versjon',

  /** Aria label for the action buttons in the PTE toolbar */
  'toolbar.portable-text.action-button-aria-label': '{{action}}',

  /** Accessibility label for the breadcrumb menu */
  'tree-editing-dialog.breadcrumbs.menu': 'Brødsmulemeny',
  /** Title placeholder for search input in array of objects */
  'tree-editing-dialog.search-placeholder': 'Søk',
  /** Menu aria label for the search menu */
  'tree-editing-dialog.search.menu-label': 'Søkemeny',
  /** Title label for when no search results are found on the tree of objects */
  'tree-editing-dialog.search.no-results-title': 'Ingen resultat funne',
  /** Label to close the sidebar */
  'tree-editing-dialog.sidebar.action.close': 'Lukk sidefeltet',
  /** Collapse label the menu item in the sidebar  */
  'tree-editing-dialog.sidebar.action.collapse': 'Fall saman',
  /** Label to close the dialog */
  'tree-editing-dialog.sidebar.action.done': 'Ferdig',
  /** Exapnd label the menu item in the sidebar  */
  'tree-editing-dialog.sidebar.action.expand': 'Utvid',
  /** Label to open the sidebar */
  'tree-editing-dialog.sidebar.action.open': 'Opne sidefeltet',

  /** Label for action to claim a project created through unauthenticated provisioning */
  'user-menu.action.claim-project': 'Gjer krav på dette prosjektet',
  /** Label for button showing the free trial days left */
  'user-menu.action.free-trial_one': '{{count}} dag att i prøveperioden',
  'user-menu.action.free-trial_other': '{{count}} dagar att i prøveperioden',
  /** Label for the button showed after trial ended */
  'user-menu.action.free-trial-finished': 'Oppgrader frå gratis',
  /** Label for action to invite members to the current sanity project */
  'user-menu.action.invite-members': 'Inviter medlemmer',
  /** Accessibility label for action to invite members to the current sanity project */
  'user-menu.action.invite-members-aria-label': 'Inviter medlemmer',
  /** Label for action to manage the current sanity project */
  'user-menu.action.manage-project': 'Administrer prosjekt',
  /** Accessibility label for the action to manage the current project */
  'user-menu.action.manage-project-aria-label': 'Administrer prosjekt',
  /** Tooltip helper text when portable text annotation is disabled for empty block*/
  'user-menu.action.portable-text.annotation-disabled_empty-block':
    'Kan ikkje bruke {{name}} på ein tom blokk',
  /** Tooltip helper text when portable text annotation is disabled for multiple blocks */
  'user-menu.action.portable-text.annotation-disabled_multiple-blocks':
    'Kan ikkje bruke {{name}} på fleire blokker',
  /** Label for action to sign out of the current sanity project */
  'user-menu.action.sign-out': 'Logg ut',
  /** Title for appearance section for the current studio (dark / light / system scheme) */
  'user-menu.appearance-title': 'Utsjånad',
  /** Label for close menu button for user menu */
  'user-menu.close-menu': 'Lukk meny',
  /** Description for using the "dark theme" in the appearance user menu */
  'user-menu.color-scheme.dark-description': 'Bruk mørk utsjånad',
  /** Title for using the "dark theme" in the appearance user menu */
  'user-menu.color-scheme.dark-title': 'Mørk',
  /** Description for using the "light theme" in the appearance user menu */
  'user-menu.color-scheme.light-description': 'Bruk lys utsjånad',
  /** Title for using the "light theme" in the appearance user menu */
  'user-menu.color-scheme.light-title': 'Lys',
  /** Description for using "system apparence" in the appearance user menu */
  'user-menu.color-scheme.system-description': 'Bruk systemutsjånad',
  /** Title for using system apparence in the appearance user menu */
  'user-menu.color-scheme.system-title': 'System',
  /** Title for locale section for the current studio */
  'user-menu.locale-title': 'Språk',
  /** Label for tooltip to show which provider the currently logged in user is using */
  'user-menu.login-provider': 'Innlogga med {{providerTitle}}',
  /** Label for open menu button for user menu */
  'user-menu.open-menu': 'Opne meny',

  /** Placeholder of every search field that filters variant definitions: the Variants overview and the variant creation form's picker */
  'variants.definitions.search.placeholder': 'Søk i variantdefinisjonar…',
  /** In a list of variant definitions, the heading above the ones the document has a version in, with how many */
  'variants.definitions.section.of-document': undefined, // 'Variants of this document ({{count}})'
  /** In a list of variant definitions, the heading above the ones the document has no version in yet */
  'variants.definitions.section.other': 'Andre variantar',

  /** Label for other users' agent bundle versions */
  'version.agent-bundle.agent-changes': 'Agent-endringar',
  /** Label for the current user's agent bundle versions */
  'version.agent-bundle.proposed-changes': 'Føreslåtte endringar',

  /**
   * Label for action to add a workspace (currently a developer-oriented action, as this will
   * lead to the documentation on workspace configuration)
   */
  'workspaces.action.add-workspace': 'Legg til arbeidsområde',
  /**
   * Label for action to choose a different workspace, in the case where you are not logged in,
   * have selected a workspace, and are faced with the authentication options for the selected
   * workspace. In other words, label for the action shown when you have reconsidered which
   * workspace to authenticate in.
   */
  'workspaces.action.choose-another-workspace': 'Vel eit anna arbeidsområde',
  /** Label for title to switch workspace before workspaces are listed */
  'workspaces.action.switch-workspace': 'Bytt arbeidsområde',
  /** Label for heading that indicates that you can choose your workspace */
  'workspaces.choose-your-workspace-label': 'Vel ditt arbeidsområde',
  /** Label for the workspace menu */
  'workspaces.select-workspace-aria-label': 'Vel arbeidsområde',
  /** Button label for opening the workspace switcher */
  'workspaces.select-workspace-label': 'Vel arbeidsområde',
  /** Tooltip for the workspace menu */
  'workspaces.select-workspace-tooltip': 'Vel arbeidsområde',
  /** Title for Workplaces dropdown menu */
  'workspaces.title': 'Arbeidsområde',
})
