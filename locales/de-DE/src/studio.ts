import {removeUndefinedLocaleResources} from 'sanity'

export default removeUndefinedLocaleResources({
  /** "Configuration issue" header */
  'about-dialog.configuration-issue.header': 'Konfigurationsproblem erkannt',
  /** Message shown if sanity.cli.ts is missing deployment.appId */
  'about-dialog.configuration-issue.missing-appid':
    'Auto-Updates sind aktiviert, aber es ist keine <code>deployment.appId</code> in <code>sanity.cli.ts</code> konfiguriert. Dieses Studio aktualisiert sich gegen den <strong>latest</strong>-Kanal.',
  /** "View documentation" link for auto-updating studios */
  'about-dialog.configuration-issue.missing-appid.view-documentation': 'Dokumentation ansehen',
  /** "Disabled" status for auto-updates in About-dialog */
  'about-dialog.version-info.auto-updates.disabled': 'Deaktiviert',
  /** "Enabled" status for auto-updates in About-dialog */
  'about-dialog.version-info.auto-updates.enabled': 'Aktiviert',
  /** @deprecated "Auto Updates" status header in About-dialog */
  'about-dialog.version-info.auto-updates.header': 'Auto Updates',
  /** "How to enable" next to Disabled state for Auto updates in version info dialog */
  'about-dialog.version-info.auto-updates.how-to-enable': 'Wie man aktiviert',
  /** "Manage version" link text */
  'about-dialog.version-info.auto-updates.manage-version': 'Version verwalten',
  /** Text displayed on the "Copy to clipboard"-button after clicked */
  'about-dialog.version-info.copy-to-clipboard-button.copied-text':
    'In die Zwischenablage kopiert. Fröhliches Einfügen!',
  /** "Copy to Clipboard" button text for copying version details from About-dialog */
  'about-dialog.version-info.copy-to-clipboard-button.text': 'In die Zwischenablage kopieren',
  /** "Current version" header in version info dialog  */
  'about-dialog.version-info.current-version.header': 'Aktuelle Version',
  /** Deprecation warning in About-dialog: the running (or pinned) version is deprecated */
  'about-dialog.version-info.deprecated.current':
    'v{{version}} ist veraltet und sollte nicht mehr verwendet werden.',
  /** Deprecation warning in About-dialog: header */
  'about-dialog.version-info.deprecated.header': 'Veraltete Version',
  /** Deprecation warning in About-dialog: what to do when the studio is auto-updating but pinned to the deprecated version */
  'about-dialog.version-info.deprecated.next-step.pinned':
    'Dieses Studio ist an eine veraltete Version gebunden. Wähle in Manage eine andere Version aus.',
  /** Deprecation warning in About-dialog: what to do when the studio is not auto-updating */
  'about-dialog.version-info.deprecated.next-step.upgrade':
    'Aktualisiere das sanity-Paket auf eine neuere Version und stelle das Studio erneut bereit.',
  /** Deprecation warning in About-dialog: link to the upgrade guide for studios that are not auto-updating */
  'about-dialog.version-info.deprecated.next-step.upgrade.learn-how':
    'Erfahre, wie du aktualisierst',
  /** Deprecation warning in About-dialog: the reason given when the version was deprecated */
  'about-dialog.version-info.deprecated.reason': 'Grund: {{reason}}',
  /** @deprecated "How to upgrade" link text */
  'about-dialog.version-info.how-to-upgrade': 'Wie man aktualisiert',
  /** "Latest version" header in version info dialog */
  'about-dialog.version-info.latest-version.header': 'Neueste Version',
  /** Info text when auto updates is enabled and a new version is available */
  'about-dialog.version-info.new-auto-update-version-available': 'Neue Version verfügbar',
  /** "New version" header in version info dialog - Note that this is not necessary a *higher* version compared to current:
   *  It's a new version configured for auto updates which in some cases could even be a version below current  */
  'about-dialog.version-info.new-version.text': 'Neue Version',
  /** "Reload"-button when auto updates is enabled and a new version is available */
  'about-dialog.version-info.reload': 'Neu laden',
  /** "Reload to update"-tooltip when auto updates is enabled and a new version is available */
  'about-dialog.version-info.reload-to-update': 'Studio neu laden, um zu aktualisieren',
  /** "Deprecated" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.deprecated': 'Veraltet',
  /** "Development" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.development': 'Entwicklung',
  /** "New version available" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.new-version-available': 'Neue Version verfügbar',
  /** "Prerelease" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.prerelease': 'Vorabversion',
  /** "Up to date" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.up-to-date': 'Aktuell',
  /** @deprecated "Up to date" status in About-dialog */
  'about-dialog.version-info.up-to-date': 'Aktuell',
  /** "Upgrade"-button text */
  'about-dialog.version-info.update-button.text': 'Aktualisieren',
  /** "Upgrade"-button tooltip text */
  'about-dialog.version-info.update-button.tooltip':
    'Erfahren Sie, wie Sie Sanity Studio aktualisieren können',
  /** "User agent" header in About-dialog */
  'about-dialog.version-info.user-agent.header': 'User-Agent',
  /** "View on GitHub" link from version info dialog */
  'about-dialog.version-info.view-on-github': 'Auf GitHub ansehen',

  /** The text used in the tooltip shown in the dialog close button */
  'announcement.dialog.close': 'Schließen',
  /** Aria label to be used in the dialog close button */
  'announcement.dialog.close-label': 'Dialog schließen',
  /**Text to be used in the tooltip in the button in the studio announcement card */
  'announcement.floating-button.dismiss': 'Schließen',
  /**Aria label to be used in the floating button in the studio announcement card, to dismiss the card */
  'announcement.floating-button.dismiss-label': 'Ankündigungen verwerfen',
  /**Aria label to be used in the floating button in the studio announcement card */
  'announcement.floating-button.open-label': 'Ankündigungen öffnen',

  /** Menu item for deleting the asset */
  'asset-source.asset-list.menu.delete': 'Löschen',
  /** Menu item for showing where a particular asset is used */
  'asset-source.asset-list.menu.show-usage': 'Verwendung anzeigen',
  /** Header in usage dialog for file assets */
  'asset-source.asset-usage-dialog.header_file': 'Dokumente, die die Datei verwenden',
  /** Header in usage dialog for image assets */
  'asset-source.asset-usage-dialog.header_image': 'Dokumente, die das Bild verwenden',
  /** Text shown in usage dialog when loading documents using the selected asset */
  'asset-source.asset-usage-dialog.loading': 'Laden…',
  /** Browse button text */
  'asset-source.browse-button.text': 'Auswählen',
  /** Text for cancel action in delete-asset dialog */
  'asset-source.delete-dialog.action.cancel': 'Abbrechen',
  /** Text for "confirm delete" action in delete-asset dialog */
  'asset-source.delete-dialog.action.delete': 'Löschen',
  /** Dialog header for delete-asset dialog when deleting a file */
  'asset-source.delete-dialog.header_file': 'Datei löschen',
  /** Dialog header for delete-asset dialog when deleting an image */
  'asset-source.delete-dialog.header_image': 'Bild löschen',
  /** Text shown in delete dialog when loading documents using the selected asset */
  'asset-source.delete-dialog.loading': 'Laden…',
  /** Message confirming to delete *named* file */
  'asset-source.delete-dialog.usage-list.confirm-delete-file_named':
    'Sie sind dabei, die Datei <strong>{{filename}}}</strong> und ihre Metadaten zu löschen. Sind Sie sicher?',
  /** Message confirming to delete *unnamed* file */
  'asset-source.delete-dialog.usage-list.confirm-delete-file_unnamed':
    'Sie sind dabei, die Datei und ihre Metadaten zu löschen. Sind Sie sicher?',
  /** Message confirming to delete *named* image */
  'asset-source.delete-dialog.usage-list.confirm-delete-image_named':
    'Sie sind dabei, das Bild <strong>{{filename}}</strong> und seine Metadaten zu löschen. Sind Sie sicher?',
  /** Message confirming to delete *unnamed* image */
  'asset-source.delete-dialog.usage-list.confirm-delete-image_unnamed':
    'Sie sind dabei, das Bild und seine Metadaten zu löschen. Sind Sie sicher?',
  /** Alt text showing on image preview in delete asset dialog  */
  'asset-source.delete-dialog.usage-list.image-preview-alt': 'Vorschau des Bildes',
  /** Warning message showing when *named* file can't be deleted because it is in use */
  'asset-source.delete-dialog.usage-list.warning-file-is-in-use_named':
    '{{filename}} kann nicht gelöscht werden, da es verwendet wird. Um diese Datei zu löschen, müssen Sie zuerst alle Verwendungen davon entfernen.',
  /** Warning message showing when *unnamed* file can't be deleted because it is in use */
  'asset-source.delete-dialog.usage-list.warning-file-is-in-use_unnamed':
    'Diese Datei kann nicht gelöscht werden, da sie verwendet wird. Um sie zu löschen, müssen Sie zuerst alle Verwendungen davon entfernen.',
  /** Warning message showing when *named* image can't be deleted because it is in use */
  'asset-source.delete-dialog.usage-list.warning-image-is-in-use_named':
    '{{filename}} kann nicht gelöscht werden, da es verwendet wird. Um dieses Bild zu löschen, müssen Sie zuerst alle Verwendungen davon entfernen.',
  /** Warning message showing when *unnamed* image can't be deleted because it is in use */
  'asset-source.delete-dialog.usage-list.warning-image-is-in-use_unnamed':
    'Dieses Bild kann nicht gelöscht werden, da es verwendet wird. Um es zu löschen, müssen Sie zuerst alle Verwendungen davon entfernen.',
  /** Text shown when the list of assets only include a specific set of types */
  'asset-source.dialog.accept-message':
    'Es werden nur Assets angezeigt, die den akzeptierten Typen entsprechen: <strong>{{acceptTypes}}</strong>',
  /** Select asset dialog cancel-button */
  'asset-source.dialog.button.cancel': 'Abbrechen',
  /** Select asset dialog select-button */
  'asset-source.dialog.button.select': 'Auswählen',
  /** Fallback title of the select asset dialog for files, when the input provides none */
  'asset-source.dialog.default-title_file': 'Datei auswählen',
  /** Fallback title of the select asset dialog for images, when the input provides none */
  'asset-source.dialog.default-title_image': 'Bild auswählen',
  /** Fallback title of the select asset dialog for videos, when the input provides none */
  'asset-source.dialog.default-title_video': 'Video auswählen',
  /** Keys shared between both image asset source and file asset source */
  /** Insert asset error */
  'asset-source.dialog.insert-asset-error':
    'Fehler beim Einfügen des Assets. Siehe Konsole für mehr Informationen.',
  /** Toast title shown when the list of assets failed to load */
  'asset-source.dialog.load-error': 'Assets konnten nicht geladen werden',
  /** Select asset dialog load more items */
  'asset-source.dialog.load-more': 'Mehr laden',
  /** Text shown when selecting a file but there's no files to select from
   * @deprecated no longer in use
   */
  'asset-source.dialog.no-assets_file': 'Keine Dateien',
  /** Text shown when selecting an image but there's no images to select from
   * @deprecated no longer in use
   */
  'asset-source.dialog.no-assets_image': 'Keine Bilder',
  'asset-source.file.asset-list.action.delete.disabled-cannot-delete-current-file':
    'Aktuell ausgewählte Datei kann nicht gelöscht werden',
  'asset-source.file.asset-list.action.delete.text': 'Löschen',
  'asset-source.file.asset-list.action.delete.title': 'Datei löschen',
  'asset-source.file.asset-list.action.select-file.title': 'Wählen Sie die Datei {{filename}} aus',
  'asset-source.file.asset-list.action.show-usage.title': 'Nutzung anzeigen',
  'asset-source.file.asset-list.delete-failed': 'Datei konnte nicht gelöscht werden',
  'asset-source.file.asset-list.delete-successful': 'Datei wurde gelöscht',
  'asset-source.file.asset-list.header.date-added': 'Hinzugefügt am',
  /** File asset source */
  'asset-source.file.asset-list.header.filename': 'Dateiname',
  'asset-source.file.asset-list.header.size': 'Größe',
  'asset-source.file.asset-list.header.type': 'Typ',
  /** Text displayed on button or menu invoking the file asset source */
  'asset-source.file.title': 'Hochgeladene Dateien',
  'asset-source.image.asset-list.delete-failed': 'Bild konnte nicht gelöscht werden',
  /** Image asset source */
  'asset-source.image.asset-list.delete-successful': 'Bild wurde gelöscht',
  /** Text displayed on button or menu invoking the image asset source */
  'asset-source.image.title': 'Hochgeladene Bilder',
  /** Built in asset source usage texts */
  'asset-source.usage-list.documents-using-file_named_one':
    'Ein Dokument verwendet die Datei <code>{{filename}}</code>',
  'asset-source.usage-list.documents-using-file_named_other':
    '{{count}} Dokumente verwenden die Datei <code>{{filename}}</code>',
  /** Text shown in usage dialog for a file asset when there are zero, one or more documents using the *named* file **/
  'asset-source.usage-list.documents-using-file_named_zero':
    'Keine Dokumente verwenden die Datei <code>{{filename}}</code>',
  'asset-source.usage-list.documents-using-file_unnamed_one': 'Ein Dokument verwendet diese Datei',
  'asset-source.usage-list.documents-using-file_unnamed_other':
    '{{count}} Dokumente verwenden diese Datei',
  /** Text shown in usage dialog for a file asset when there are zero, one or more documents using the *unnamed* file **/
  'asset-source.usage-list.documents-using-file_unnamed_zero':
    'Keine Dokumente verwenden diese Datei',
  'asset-source.usage-list.documents-using-image_named_one':
    'Ein Dokument verwendet das Bild <code>{{filename}}</code>',
  'asset-source.usage-list.documents-using-image_named_other':
    '{{count}} Dokumente verwenden das Bild <code>{{filename}}</code>',
  /** Text shown in usage dialog for an image asset when there are zero, one or more documents using the *named* image **/
  'asset-source.usage-list.documents-using-image_named_zero':
    'Keine Dokumente verwenden das Bild <code>{{filename}}</code>',
  'asset-source.usage-list.documents-using-image_unnamed_one': 'Ein Dokument verwendet dieses Bild',
  'asset-source.usage-list.documents-using-image_unnamed_other':
    '{{count}} Dokumente verwenden dieses Bild',
  /** Text shown in usage dialog for an image asset when there are zero, one or more documents using the *unnamed* image **/
  'asset-source.usage-list.documents-using-image_unnamed_zero':
    'Keine Dokumente verwenden dieses Bild',

  /** Common (all) Asset Source texts. Note that all translation keys starting with 'asset-source.' is for the built in asset source. */
  'asset-sources.common.uploader.upload-failed.description':
    'Siehe Konsole für mehr Informationen.',
  'asset-sources.common.uploader.upload-failed.title': 'Hochladen fehlgeschlagen',
  /** Warning shown when an uploaded file already exists in the selected asset source */
  'asset-sources.common.warning.file-already-exist.description':
    'Die in dieser Quelle vorhandene Datei wird verwendet.',
  'asset-sources.common.warning.file-already-exist.title': 'Datei „{{filename}}“ existiert bereits',
  /** Menu Items for Dataset Asset Source (will be replaced with workspace name by default) */
  'asset-sources.dataset.file.title': 'Workspace-Dateien',
  'asset-sources.dataset.image.title': 'Workspace-Bilder',
  /** Accessible label for the button that closes a federated (workbench-brokered) asset source dialog */
  'asset-sources.federated.dialog.close-label': 'Dialog schließen',
  /** Error message shown when a federated (workbench-brokered) asset source view fails to load */
  'asset-sources.federated.error.unavailable':
    'Diese Asset-Quelle konnte nicht geladen werden. Schließe den Dialog und versuche es erneut.',
  /** Error messages for the Media Library Asset Source  */
  'asset-sources.media-library.error.library-could-not-be-resolved':
    'Etwas ist schiefgegangen beim Versuch, die Media Library für dieses Projekt zu finden.',
  /** Error message shown when no media library has been provisioned for the current organization */
  'asset-sources.media-library.error.no-media-library-provisioned':
    'Für diese Organisation wurde keine Medienbibliothek bereitgestellt.',
  /** Menu Items for Media Library Asset Source */
  'asset-sources.media-library.file.title': 'Medienbibliothek',
  'asset-sources.media-library.image.title': 'Medienbibliothek',
  /** Done button text */
  'asset-sources.media-library.open-in-source-dialog.button.done': 'Fertig',
  /** Select new asset button text with target title */
  'asset-sources.media-library.open-in-source-dialog.button.select-new-asset':
    'Neues Asset für „{{targetTitle}}“ auswählen',
  'asset-sources.media-library.open-in-source-dialog.button.select-new-asset-fallback':
    'Neues Asset auswählen',
  /** Title for the open in source dialog */
  'asset-sources.media-library.open-in-source-dialog.title': 'Asset bearbeiten',
  /** Fallback title of the Media Library select dialog for files, when the input provides none */
  'asset-sources.media-library.select-dialog.title_file': 'Datei für {{targetTitle}} auswählen',
  /** Fallback title of the Media Library select dialog for images, when the input provides none */
  'asset-sources.media-library.select-dialog.title_image': 'Bild für {{targetTitle}} auswählen',
  /** Fallback title of the Media Library select dialog for videos, when the input provides none */
  'asset-sources.media-library.select-dialog.title_video': 'Video für {{targetTitle}} auswählen',
  /** Title for the upload dialog (component mode) */
  'asset-sources.media-library.upload-dialog.title': 'In die Media Library hochladen',

  /** Banner shown on a document when the selected release has been archived */
  'banners.archived-release-banner.text':
    'Das Release „<strong>{{title}}</strong>“ wurde archiviert.',
  /** Label when a release has been deleted by a different user */
  'banners.deleted-bundle-banner.text': "Das Release '<strong>{{title}}</strong>' wurde gelöscht.",

  /** Action message for navigating to next month */
  'calendar.action.go-to-next-month': 'Zum nächsten Monat gehen',
  /** Action message for navigating to next year */
  'calendar.action.go-to-next-year': 'Zum nächsten Jahr gehen',
  /** Action message for navigating to previous month */
  'calendar.action.go-to-previous-month': 'Zum vorherigen Monat gehen',
  /** Action message for navigating to previous year */
  'calendar.action.go-to-previous-year': 'Zum vorherigen Jahr gehen',
  'calendar.action.go-to-today': 'Heute',
  'calendar.action.go-to-today-aria-label': 'Gehe zu heute',
  'calendar.action.go-to-tomorrow': 'Morgen',
  'calendar.action.go-to-yesterday': 'Gestern',
  /** Label for switch that controls whether or not to include time in given timestamp */
  'calendar.action.include-time-label': 'Zeit einbeziehen',
  /** Action message for selecting the time */
  'calendar.action.select-time': 'Zeit auswählen',
  /** Action message for setting to the current time */
  'calendar.action.set-to-current-time': 'Auf aktuelle Zeit setzen',
  /** Label for selecting an hour preset. Receives a `time` param as a string on hh:mm format and a `date` param as a Date instance denoting the preset date */
  'calendar.action.set-to-time-preset': '{{time}} am {{date, datetime}}',
  /** Aria label for button to open date picker */
  'calendar.button.aria-label': 'Kalender öffnen',
  /** Tooltip content for button to open datetime input */
  'calendar.button.tooltip-text': 'Datum auswählen',
  /** Error message displayed in calendar when entered date is not the correct format */
  'calendar.error.must-be-in-format': 'Muss im Format <Emphasis>{{exampleDate}}</Emphasis> sein',
  /** Month name for April */
  'calendar.month-names.april': 'April',
  /** Month name for August */
  'calendar.month-names.august': 'August',
  /** Month name for December */
  'calendar.month-names.december': 'Dezember',
  /** Month name for February */
  'calendar.month-names.february': 'Februar',
  /** Month name for January */
  'calendar.month-names.january': 'Januar',
  /** Month name for July */
  'calendar.month-names.july': 'Juli',
  /** Month name for June */
  'calendar.month-names.june': 'Juni',
  /** Month name for March */
  'calendar.month-names.march': 'März',
  /** Month name for May */
  'calendar.month-names.may': 'Mai',
  /** Month name for November */
  'calendar.month-names.november': 'November',
  /** Month name for October */
  'calendar.month-names.october': 'Oktober',
  /** Month name for September */
  'calendar.month-names.september': 'September',
  /** Short weekday name for Friday */
  'calendar.weekday-names.short.friday': 'Fr',
  /** Short weekday name for Monday */
  'calendar.weekday-names.short.monday': 'Mo',
  /** Short weekday name for Saturdayday */
  'calendar.weekday-names.short.saturday': 'Sa',
  /** Short weekday name for Sunday */
  'calendar.weekday-names.short.sunday': 'So',
  /** Short weekday name for Thursday */
  'calendar.weekday-names.short.thursday': 'Do',
  /** Short weekday name for Tuesday */
  'calendar.weekday-names.short.tuesday': 'Di',
  /** Short weekday name for Wednesday */
  'calendar.weekday-names.short.wednesday': 'Mi',

  /** Label for the close button label in Review Changes pane */
  'changes.action.close-label': 'Änderungsüberprüfung schließen',
  /** Cancel label for revert button prompt action */
  'changes.action.revert-all-cancel': 'Abbrechen',
  /** Revert all confirm label for revert button action - used on prompt button + review changes pane */
  'changes.action.revert-all-confirm': 'Alle zurücksetzen',
  /** Prompt for reverting all changes in document in Review Changes pane. Includes a count of changes. */
  'changes.action.revert-all-description':
    'Sind Sie sicher, dass Sie alle {{count}} Änderungen zurücksetzen möchten?',
  /** Prompt for confirming revert change (singular) label for field change action */
  'changes.action.revert-changes-confirm-change_one': 'Änderung rückgängig machen',
  /** Revert for confirming revert (plural) label for field change action */
  'changes.action.revert-changes-confirm-change_other': 'Änderungen rückgängig machen',
  /** Prompt for reverting changes for a field change */
  'changes.action.revert-changes-description':
    'Sind Sie sicher, dass Sie die Änderungen rückgängig machen möchten?',
  /** Prompt for reverting changes for a group change, eg multiple changes */
  'changes.action.revert-changes-description_one':
    'Sind Sie sicher, dass Sie die Änderung rückgängig machen möchten?',
  /** Label for when the action of the change was to set something that was previously empty, eg a field was given a value, an array item was added, an asset was selected or similar */
  'changes.added-label': 'Hinzugefügt',
  /** Array diff: An item was added in a given position (`{{position}}`) */
  'changes.array.item-added-in-position': 'Hinzugefügt an Position {{position}}',
  'changes.array.item-moved_down_one': 'Um {{count}} Position nach unten verschoben',
  'changes.array.item-moved_down_other': 'Um {{count}} Positionen nach unten verschoben',
  /**
   * Array diff: An item was moved within the array.
   * Receives `{{count}}` representing number of positions it moved.
   * Context is the direction of the move, either `up` or `down`.
   */
  'changes.array.item-moved_up_one': 'Um {{count}} Position nach oben verschoben',
  'changes.array.item-moved_up_other': 'Um {{count}} Positionen nach oben verschoben',
  /** Array diff: An item was removed from a given position (`{{position}}`) */
  'changes.array.item-removed-from-position': 'Entfernt von Position {{position}}',
  /** Accessibility label for the "change bar" shown when there are edits on a field-level */
  'changes.change-bar.aria-label': 'Änderungen überprüfen',
  /** Label for when the action of the change was _not_ an add/remove, eg a text field changed value, an image was changed from one asset to another or similar */
  'changes.changed-label': 'Geändert',
  /** Label and text for tooltip that indicates the authors of the changes */
  'changes.changes-by-author': 'Änderungen von',
  /** Additional text shown in development mode when a diff component crashes during rendering */
  'changes.error-boundary.developer-info':
    'Überprüfen Sie die Entwicklerkonsole für weitere Informationen',
  /** Text shown when a diff component crashes during rendering, triggering the error boundary */
  'changes.error-boundary.title':
    'Das Rendern der Änderungen an diesem Feld verursachte einen Fehler',
  'changes.error-description': 'Änderungen für dieses Dokument können nicht geladen werden.',
  /** Error title when changes could not be loaded */
  'changes.error-title': 'Etwas ist schiefgelaufen',
  /** Error message shown when the value of a field is not the expected one */
  'changes.error.incorrect-type-message':
    'Wertfehler: Wert ist vom Typ "<code>{{actualType}}</code>", erwartet wurde "<code>{{expectedType}}</code>"',
  /** File diff: Fallback title for the meta info section when there is no original filename to use  */
  'changes.file.meta-info-fallback-title': 'Ohne Titel',
  /** The base-variant mark's tooltip, before the chips naming the base variant and the compared version: "Differs from [Default] [Draft]" */
  'changes.from-base-variant.differs-from': 'Unterscheidet sich von',
  /** The label displayed to indicate a document's value is different to its base variant. */
  'changes.from-base-variant.label': 'Gegenüber der Basisvariante geändert',
  /** In the comparison view, the field mark's tooltip chip naming the version the field is compared with: "Differs from [Reference]" */
  'changes.from-reference.reference': 'Referenz',
  /** Image diff: Text shown in tooltip when hovering hotspot that has changed in diff view */
  'changes.image.crop-changed': 'Zuschnitt geändert',
  /** Image diff: Text shown if the previous image asset was deleted (shouldn't theoretically happen) */
  'changes.image.deleted': 'Bild gelöscht',
  /** Image diff: Text shown if the image failed to be loaded when previewing it */
  'changes.image.error-loading-image': 'Fehler beim Laden des Bildes',
  /** Image diff: Text shown in tooltip when hovering hotspot that has changed in diff view */
  'changes.image.hotspot-changed': 'Hotspot geändert',
  /** Image diff: Fallback title for the meta info section when there is no original filename to use  */
  'changes.image.meta-info-fallback-title': 'Ohne Titel',
  /** Image diff: Text shown if no asset has been set for the field (but has metadata changes) */
  'changes.image.no-asset-set': 'Bild nicht festgelegt',
  /** Image diff: Text shown when the from/to state has/had no image */
  'changes.image.no-image-placeholder': '(kein Bild)',
  /** Label for the "from" value in the change inspector */
  'changes.inspector.from-label': 'Von',
  /** Label for the "meta" (field path, action etc) information in the change inspector */
  'changes.inspector.meta-label': 'Meta',
  /** Label for the "to" value in the change inspector */
  'changes.inspector.to-label': 'Zu',
  /** Loading author of change in the differences tooltip in the review changes pane */
  'changes.loading-author': 'Lade…',
  /** Loading changes in Review Changes Pane */
  'changes.loading-changes': 'Änderungen werden geladen…',
  /** Error message shown when the document revision could not be found */
  'changes.missing-since-document-error':
    'Wir konnten die Dokumentrevision mit der ID: <code>{{revisionId}}</code>, die Sie vergleichen möchten, nicht finden. <Break/> Dies liegt wahrscheinlich an der Aufbewahrungsrichtlinie für die Historie Ihres Tarifs. <Break/> Bitte wählen Sie einen anderen <strong>Von</strong>-Eintrag.',
  /** No Changes description in the Review Changes pane */
  'changes.no-changes-description':
    'Bearbeiten Sie das Dokument oder wählen Sie eine ältere Version in der Zeitleiste aus, um eine Liste der Änderungen in diesem Panel angezeigt zu bekommen.',
  /** No Changes title in the Review Changes pane */
  'changes.no-changes-title': 'Es gibt keine Änderungen',
  'changes.not-selectable': 'Es ist nicht möglich, dieses Ereignis auszuwählen.',
  /** Portable Text diff: An annotation was added */
  'changes.portable-text.annotation_added': 'Anmerkung hinzugefügt',
  /** Portable Text diff: An annotation was changed */
  'changes.portable-text.annotation_changed': 'Annotation geändert',
  /** Portable Text diff: An annotation was removed */
  'changes.portable-text.annotation_removed': 'Annotation entfernt',
  /** Portable Text diff: An annotation was left unchanged */
  'changes.portable-text.annotation_unchanged': 'Annotation unverändert',
  /** Portable Text diff: A block changed from one style to another (eg `normal` to `h1` or similar) */
  'changes.portable-text.block-style-changed':
    'Blockstil von "{{fromStyle}}" zu "{{toStyle}}" geändert',
  /** Portable Text diff: Change formatting of text (setting/unsetting marks, eg bold/italic etc) */
  'changes.portable-text.changed-formatting': 'Formatierung geändert',
  /** Portable Text diff: An empty inline object is part of a change */
  'changes.portable-text.empty-inline-object': 'Leeres {{inlineObjectType}}',
  /** Portable Text diff: An empty object is the result of adding/removing an annotation */
  'changes.portable-text.empty-object-annotation': 'Leeres {{annotationType}}',
  /** Portable Text diff: Added a block containing no text (eg empty block) */
  'changes.portable-text.empty-text_added': 'Leeren Text hinzugefügt',
  /** Portable Text diff: Changed a block that contained no text (eg empty block) */
  'changes.portable-text.empty-text_changed': 'Leeren Text geändert',
  /** Portable Text diff: Removed a block containing no text (eg empty block) */
  'changes.portable-text.empty-text_removed': 'Leeren Text entfernt',
  /** Portable Text diff: An inline object was added */
  'changes.portable-text.inline-object_added': 'Inline-Objekt hinzugefügt',
  /** Portable Text diff: An inline object was changed */
  'changes.portable-text.inline-object_changed': 'Inline-Objekt geändert',
  /** Portable Text diff: An inline object was removed */
  'changes.portable-text.inline-object_removed': 'Inline-Objekt entfernt',
  /** Portable Text diff: An inline object was left unchanged */
  'changes.portable-text.inline-object_unchanged': 'Inline-Objekt unverändert',
  /** Portable Text diff: Added a chunk of text */
  'changes.portable-text.text_added': 'Text hinzugefügt',
  /** Portable Text diff: Removed a chunk of text */
  'changes.portable-text.text_removed': 'Text entfernt',
  /** Portable Text diff: Annotation has an unknown schema type */
  'changes.portable-text.unknown-annotation-schema-type': 'Unbekannter Schematyp',
  /** Portable Text diff: Inline object has an unknown schema type */
  'changes.portable-text.unknown-inline-object-schema-type': 'Unbekannter Schematyp',
  /** Label for when the action of the change was a removal, eg a field was cleared, an array item was removed, an asset was deselected or similar */
  'changes.removed-label': 'Entfernt',
  /** Same Revision Selected description in the Review Changes pane */
  'changes.same-revision-selected-description':
    'Sie haben dieselbe <strong>von</strong> und <strong>zu</strong> Revision ausgewählt, bitte wählen Sie verschiedene Revisionen, um die Änderungen zwischen ihnen zu vergleichen.',
  /** Same Revision Selected title in the Review Changes pane */
  'changes.same-revision-selected-title': 'Dieselbe Revision ausgewählt',
  /** Title for the Review Changes pane */
  'changes.title': 'Änderungen überprüfen',
  /** Shown above raw JSON diff for document fields that are not defined in the schema */
  'changes.unknown-schema-field.description':
    'Dieses Feld ist nicht im Schema definiert. Werte werden als JSON angezeigt.',
  /**The title that will be shown in the badge inside the events when the item is a draft */
  'changes.versions.draft': 'Entwurf',

  /** --- Common components --- */
  /** Tooltip text for context menu buttons */
  'common.context-menu-button.tooltip': 'Mehr anzeigen',
  /** Default text for dialog cancel button */
  'common.dialog.cancel-button.text': 'Abbrechen',
  /** Default text for dialog confirm button */
  'common.dialog.confirm-button.text': 'Bestätigen',
  /** Default text in shared error text */
  'common.error': 'Fehler',
  /** Default text in shared loader text / spinner lockup */
  'common.loading': 'Laden',
  /** The description of the reconnecting toast, explaining why documents can't be edited */
  'common.reconnecting.toast.description':
    'Dokumente sind schreibgeschützt, bis die Verbindung wiederhergestellt ist.',
  /** The title of the reconnecting toast */
  'common.reconnecting.toast.title': 'Versuch der Verbindung…',

  /** Tooltip when a variant has more than one condition that is not in the configured list. */
  'conditions.mismatch.multiple':
    'Diese Variante verwendet Bedingungen, die nicht mehr konfiguriert sind. Bearbeite die Variante, um das Problem zu beheben.',
  /** Tooltip when a stored condition key is not in the configured list. */
  'conditions.mismatch.unknown-key':
    'Die Bedingung „{{key}}“ steht nicht in der konfigurierten Liste. Bearbeite die Variante, um das Problem zu beheben.',
  /** Tooltip when a stored condition value is not in the configured list for that key. */
  'conditions.mismatch.unknown-value':
    'Der Wert „{{value}}“ ist für „{{key}}“ nicht gültig. Bearbeite die Variante, um das Problem zu beheben.',

  /** --- Configuration issues --- */
  /** Default label text on configuration issues button */
  'configuration-issues.button.label': 'Konfigurationsprobleme',
  /** Tooltip displayed on configuration issues button */
  'configuration-issues.button.tooltip': 'Konfigurationsprobleme gefunden',

  /** The name of Content Agent, the product. */
  'content-agent': 'Content Agent',

  /** --- Content Variants open beta feedback --- */
  /** The label and tooltip for the icons that open the Content Variants feedback dialog */
  'content-variants.feedback.action': 'Feedback an Sanity senden',
  /** The question in the Content Variants feedback dialog that asks how easy the feature is to use */
  'content-variants.feedback.sentiment-label':
    'Wie einfach oder schwierig ist es, Dokumentversionen und -varianten zu erstellen und zu verwalten?',
  /** The title of the Content Variants feedback dialog */
  'content-variants.feedback.title':
    'Teilen Sie Sanity Ihr Feedback zu Versionen und Varianten mit',

  /** The fallback title for an ordering menu item if no localized titles are provided. */
  'default-menu-item.fallback-title': 'Sortieren nach {{title}}',

  /** Title for the default ordering/SortOrder if no orderings are provided and the caption field is found */
  'default-orderings.caption': 'Nach Beschriftung sortieren',
  /** Title for the default ordering/SortOrder if no orderings are provided and the description field is found */
  'default-orderings.description': 'Nach Beschreibung sortieren',
  /** Title for the default ordering/SortOrder if no orderings are provided and the header field is found */
  'default-orderings.header': 'Nach Kopfzeile sortieren',
  /** Title for the default ordering/SortOrder if no orderings are provided and the heading field is found */
  'default-orderings.heading': 'Nach Überschrift sortieren',
  /** Title for the default ordering/SortOrder if no orderings are provided and the label field is found */
  'default-orderings.label': 'Nach Etikett sortieren',
  /** Title for the default ordering/SortOrder if no orderings are provided and the name field is found */
  'default-orderings.name': 'Nach Name sortieren',
  /** Title for the default ordering/SortOrder if no orderings are provided and the title field is found */
  'default-orderings.title': 'Nach Titel sortieren',

  /** Toast shown when the command that registers a self-hosted studio is copied */
  'deploy-studio-command.copied': 'Befehl kopiert',
  /** Button that copies the command that registers a self-hosted studio */
  'deploy-studio-command.copy': 'Befehl kopieren',
  /** Toast shown when the command that registers a self-hosted studio fails to copy */
  'deploy-studio-command.copy-failed': 'Der Befehl konnte nicht kopiert werden',
  /** Description of the toast shown when the command that registers a self-hosted studio fails to copy */
  'deploy-studio-command.copy-failed.description':
    'Markieren Sie den Befehl und kopieren Sie ihn selbst.',

  /** Menu item that opens Studio diagnostics */
  'diagnostics.menu-item': 'Diagnose',

  /** Label for action that closes divergence inspector */
  'divergence.action.close.label': 'Schließen',
  /** Label for action that marks divergence as resolved */
  'divergence.action.markResolved.label': 'Ignorieren',
  /** Label for action that moves inspector to the next divergence in the document */
  'divergence.action.next.label': 'Weiter',
  /** Label for action that moves inspector to the previous divergence in the document */
  'divergence.action.previous.label': 'Zurück',
  /** Label for action that replaces the node's value in the current version with its latest value in the upstream version */
  'divergence.action.takeFromUpstream.label': 'Aus Basis kopieren',
  /** Verb to describe the node's value changed */
  'divergence.effect.changed': 'geändert',
  /** Summary of the change that occurred */
  'divergence.effect.summary': '{{title}} {{effect}} in der Version {{versionName}}',
  /** Description of the position of the current divergence being inspected, compared to the total count of divergences */
  'divergence.pagination': undefined, // '{{position}} of {{count}}'
  /** Label for divergence in a single node */
  'divergence.unresolved-divergence_one': 'Ungelöste Änderung in der Version {{versionName}}',
  /** Label for divergences in multiple nodes */
  'divergence.unresolved-divergence_other':
    '{{count}} ungelöste Änderungen in der Version {{versionName}}',

  /** --- Document inventory --- */
  /** The label for the button that opens the document group inventory */
  'document-group-inventory.action.manage-versions': 'Versionen verwalten',
  /**
   * The label used in the feedback dialog asking how easy the document group inventory is to use
   * @deprecated no longer in use
   */
  'document-group-inventory.feedback.sentiment-label':
    'Wie einfach oder schwierig ist die neue Versionsinventur zu verwenden?',
  /** The question in the version inventory's feedback dialog in a studio without Content Variants */
  'document-group-inventory.feedback.versions-sentiment-label':
    'Wie einfach oder schwierig ist es, Dokumentversionen zu erstellen und zu verwalten?',
  /** The title of the version inventory's feedback dialog in a studio without Content Variants */
  'document-group-inventory.feedback.versions-title':
    'Teilen Sie Sanity Ihr Feedback zu Versionen mit',
  /** The label for the input that filters the variants in the document group inventory */
  'document-group-inventory.filter-string.label': '{{subject}} filtern',
  /** The title of the document group inventory panel, in its header */
  'document-group-inventory.panel-title': 'Dokumentinventar',
  /** The document inventory title (singular) */
  'document-group-inventory.title': undefined, // '{{count}} {{subject}}'
  /** The document inventory title (plural) */
  'document-group-inventory.title_one': '{{count}} {{subject}}',
  /** The document inventory title (plural) */
  'document-group-inventory.title_other': '{{count}} {{subject}}',
  /** The label text that indicates an item in the document group inventory is currently being viewed */
  'document-group-inventory.viewing-item-label': 'wird angezeigt',

  /** --- Document group --- */
  /** The label given to a document group's base variant */
  'document-group.base-variant': 'Alle Benutzer (Standard)',
  /** The button in the inventory's action bar that clears the selection */
  'document-group.clear-selection': 'Zurücksetzen',
  /** The text of the actions that open the variant creation form and confirm the creation */
  'document-group.create-variant': 'Variante erstellen',
  /**
   * Describes the variant creation form's picker for the version the new variant starts from
   * @deprecated no longer in use
   */
  'document-group.create-variant.base-description': 'Woraus sie entsteht',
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
  'document-group.create-variant.base-option-nearest': 'Nächstliegende Version',
  /** The text of the button that closes the variant creation form without creating anything */
  'document-group.create-variant.cancel-button.text': 'Abbrechen',
  /**
   * The text of the button that creates the variant picked in the variant creation form
   * @deprecated no longer in use: the form's confirm button reads `document-group.create-variant`
   */
  'document-group.create-variant.confirm': 'Variante erstellen',
  /** The header of the variant creation form. `<DocumentTitle/>` is the title of the document the variant is created for */
  'document-group.create-variant.description': 'Neue Variante von <DocumentTitle/>',
  /** Placeholder of the filter input in the variant creation form's pickers */
  'document-group.create-variant.filter-placeholder': 'Suchen…',
  /** The tooltip of the info button after the "Start from" title in the variant creation form: what the new version copies */
  'document-group.create-variant.form.base-info':
    'Wählen Sie eine Version zum Kopieren aus und ändern Sie nur, was abweichen soll',
  /** The accessible name of the info button after the "Start from" title in the variant creation form */
  'document-group.create-variant.form.base-info-label': 'Über „Starten mit“',
  /** The title of the variant creation form's picker for the version the new variant starts from */
  'document-group.create-variant.form.base-label': 'Starten mit',
  /** The second line of the Drafts row in the variant creation form's "Add to" picker when the picked variant already has a draft, so Drafts cannot be picked */
  'document-group.create-variant.form.drafts-taken': 'Hat bereits einen Entwurf',
  /** The second line of the Published row in the variant creation form's "Add to" picker (a workspace with drafts off) when the picked variant is already published, so Published cannot be picked */
  'document-group.create-variant.form.published-taken': 'Bereits veröffentlicht',
  /** The hint of the variant creation form's picker for the draft or release, shown while nothing is picked */
  'document-group.create-variant.form.target-hint': 'Wählen Sie das Ziel aus',
  /** The tooltip of the info button after the "Add to" title in the variant creation form: where the new version goes and when it is published */
  'document-group.create-variant.form.target-info':
    'Der Entwurf oder das Release, dem diese Version beitritt',
  /** The accessible name of the info button after the "Add to" title in the variant creation form */
  'document-group.create-variant.form.target-info-label': 'Über Hinzufügen zu',
  /** The tooltip of the info button after the "Add to" title in a studio with content releases off */
  'document-group.create-variant.form.target-info-no-releases':
    'Der Entwurf, dem diese Version beitritt',
  /** The tooltip of the info button after the "Add to" title in a studio with drafts off, where the new version is published */
  'document-group.create-variant.form.target-info-published':
    'Veröffentlicht oder das Release, dem diese Version beitritt',
  /** The tooltip of the info button after the "Add to" title in a studio with drafts and content releases off */
  'document-group.create-variant.form.target-info-published-no-releases':
    'Diese Version ist veröffentlicht',
  /** The title of the variant creation form's picker for the draft or release to create the variant in */
  'document-group.create-variant.form.target-label': 'Hinzufügen zu',
  /** The hint of the variant creation form's picker for the variant definition, shown while nothing is picked */
  'document-group.create-variant.form.variant-hint': 'Wählen, wer es sieht',
  /** The tooltip of the info button after the "Variant" title in the variant creation form: who sees the new version */
  'document-group.create-variant.form.variant-info':
    'Die Zielgruppe, für die diese Version gedacht ist',
  /** The accessible name of the info button after the "Variant" title in the variant creation form */
  'document-group.create-variant.form.variant-info-label': 'Über Variante',
  /**
   * Describes the variant creation form's picker for the draft or release to create the variant in
   * @deprecated no longer in use
   */
  'document-group.create-variant.target-description': 'Wo es liegt',
  /**
   * The label of the variant creation form's picker for the draft or release to create the variant in
   * @deprecated no longer in use
   */
  'document-group.create-variant.target-label': 'Ziel',
  /**
   * Describes the variant creation form's picker for the variant definition to create
   * @deprecated no longer in use
   */
  'document-group.create-variant.variant-description': 'Wer diese Variante sieht',
  /** The label of the variant creation form's picker for the variant definition to create */
  'document-group.create-variant.variant-label': 'Variante',
  /** The text in the "Cancel" button in the confirm delete dialog that cancels the action */
  'document-group.delete.cancel-button.text': 'Abbrechen',
  /** Used in `document-group.delete.cdr-summary.title` */
  'document-group.delete.cdr-summary.document-count_one': '1 Dokument',
  /** Used in `document-group.delete.cdr-summary.title` */
  'document-group.delete.cdr-summary.document-count_other': '{{count}} Dokumente',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'document-group.delete.cdr-summary.subtitle_one': 'Dataset: {{datasets}}',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'document-group.delete.cdr-summary.subtitle_other': 'Datasets: {{datasets}}',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'document-group.delete.cdr-summary.subtitle_unavailable_one': 'Nicht verfügbares Dataset',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'document-group.delete.cdr-summary.subtitle_unavailable_other': 'Nicht verfügbare Datasets',
  /** The text that appears in the title `<summary>` that includes the list of CDRs (singular) */
  'document-group.delete.cdr-summary.title_one': '{{documentCount}} in einem anderen Dataset',
  /** The text that appears in the title `<summary>` that includes the list of CDRs (plural) */
  'document-group.delete.cdr-summary.title_other': '{{documentCount}} in {{count}} Datasets',
  /** Appears when hovering over the copy button to copy */
  'document-group.delete.cdr-table.copy-id-button.tooltip': 'ID in die Zwischenablage kopieren',
  /** The header for the dataset column in the list of cross-dataset references found */
  'document-group.delete.cdr-table.dataset.label': 'Dataset',
  /** The header for the document ID column in the list of cross-dataset references found */
  'document-group.delete.cdr-table.document-id.label': 'Dokument-ID',
  /** The toast title when the copy button has been clicked but copying failed */
  'document-group.delete.cdr-table.id-copied-toast.title-failed':
    'Fehler beim Kopieren der Dokument-ID',
  /** The header for the project ID column in the list of cross-dataset references found */
  'document-group.delete.cdr-table.project-id.label': 'Projekt-ID',
  /** The label given to the delete action */
  'document-group.delete.confirm-button.text': 'Löschen',
  /** The message shown after deletion fails */
  'document-group.delete.error.message':
    'Beim Versuch, dieses Dokument zu löschen, ist ein Fehler aufgetreten. Dies bedeutet in der Regel, dass andere Dokumente darauf verweisen.',
  /** Shown if there are references to other documents but the user does not have the permission to see the relevant document IDs */
  'document-group.delete.other-reference-count.title_one':
    '1 weiterer Verweis wird nicht angezeigt',
  /** Shown if there are references to other documents but the user does not have the permission to see the relevant document IDs */
  'document-group.delete.other-reference-count.title_other':
    '{{count}} weitere Verweise werden nicht angezeigt',
  /** Text in the tooltip of this component if hovering over the info icon */
  'document-group.delete.other-reference-count.tooltip':
    'Wir können keine Metadaten für diese Verweise anzeigen, da ein Zugriffstoken für die zugehörigen datasets fehlt.',
  /** Appears when unable to render a document preview in the referring document list */
  'document-group.delete.preview-item.preview-unavailable.subtitle': 'ID: {{documentId}}',
  /** Appears when unable to render a document preview in the referring document list */
  'document-group.delete.preview-item.preview-unavailable.title': 'Vorschau nicht verfügbar',
  /** Tells the user the count of how many other referring documents there are before listing them. (singular) */
  'document-group.delete.referring-document-count.text_one':
    '1 Dokument verweist auf „<DocumentTitle/>"',
  /** Tells the user the count of how many other referring documents there are before listing them. (plural) */
  'document-group.delete.referring-document-count.text_other':
    '{{count}} Dokumente verweisen auf „<DocumentTitle/>"',
  /** Describes the list of documents that refer to the one trying to be deleted (delete) */
  'document-group.delete.referring-documents-descriptor.text':
    '„<DocumentTitle/>" kann möglicherweise nicht gelöscht werden, da die folgenden Dokumente darauf verweisen:',
  /** Header of the delete dialog. `count` controls pluralization; `subject` is a translated noun (see `document-group.subject.*`) (singular) */
  'document-group.delete.title_one': '{{count}} {{subject}} löschen',
  /** Header of the delete dialog. `count` controls pluralization; `subject` is a translated noun (see `document-group.subject.*`) (plural) */
  'document-group.delete.title_other': '{{count}} {{subject}} löschen',
  /** The label for the action that clears every selected variant in the document group inventory */
  'document-group.deselect-all': 'Alle abwählen',
  /** An audience row in the versions flyout, detail: when the audience was last edited, for one that was never published ("edited 2 hr ago") */
  'document-group.flyout.audience.detail.edited': 'bearbeitet {{date}}',
  /** An audience row in the versions flyout, detail: the unscheduled release the audience is waiting in, for one that was never published */
  'document-group.flyout.audience.detail.in-release': 'in {{releaseTitle}}',
  /** An audience row in the versions flyout, detail: how many other releases the audience is in (singular) */
  'document-group.flyout.audience.detail.more-releases_one': '+{{count}} Release',
  /** An audience row in the versions flyout, detail: how many other releases the audience is in (plural) */
  'document-group.flyout.audience.detail.more-releases_other': '+{{count}} Releases',
  /** An audience row in the versions flyout, detail: the release the audience is waiting in has no publish time */
  'document-group.flyout.audience.detail.no-date-set': 'kein Datum festgelegt',
  /** An audience row in the versions flyout, detail: the audience also has a draft, which does not go out with the scheduled release */
  'document-group.flyout.audience.detail.unpublished-edits': 'unveröffentlichte Änderungen',
  /** An audience row in the versions flyout, lead: the audience was never published and goes live for the first time when a scheduled release publishes. `date` is the release's publish time */
  'document-group.flyout.audience.lead.first-publish-scheduled':
    'Erstveröffentlichung geplant {{date}}',
  /** An audience row in the versions flyout, lead: nothing is live for this audience yet */
  'document-group.flyout.audience.lead.not-published-yet': 'Noch nicht veröffentlicht',
  /** An audience row in the versions flyout, lead: published, nothing pending. `date` is a relative time ("3 wk ago") */
  'document-group.flyout.audience.lead.published': 'Veröffentlicht {{date}}',
  /** An audience row in the versions flyout, lead: a draft that is not published yet */
  'document-group.flyout.audience.lead.unpublished-edits': 'Unveröffentlichte Änderungen',
  /** An audience row in the versions flyout, lead: what is published changes when a scheduled release publishes. `date` is the release's publish time */
  'document-group.flyout.audience.lead.update-scheduled': 'Aktualisierung geplant {{date}}',
  /** An audience row in the versions flyout, lead: a published audience has an update in a release with no publish time */
  'document-group.flyout.audience.lead.update-waiting': 'Update wartet in {{releaseTitle}}',
  /** An audience row in the versions flyout, lead: a scheduled release with this audience in it has gone out. `date` is a relative time ("2 hr ago") */
  'document-group.flyout.audience.lead.updated': 'Aktualisiert {{date}}',
  /** Tooltip and accessible name of the avatars on a row of the versions flyout: one person is editing that audience */
  'document-group.flyout.avatars.one': '{{displayName}} bearbeitet',
  /** Tooltip and accessible name of the avatars on a row of the versions flyout: more than one person is editing that audience. `count` is the number of other people (singular) */
  'document-group.flyout.avatars.other_one':
    '{{displayName}} und {{count}} weitere Person bearbeiten',
  /** Tooltip and accessible name of the avatars on a row of the versions flyout: more than one person is editing that audience. `count` is the number of other people (plural) */
  'document-group.flyout.avatars.other_other':
    '{{displayName}} und {{count}} weitere Personen bearbeiten',
  /** The count at the end of the versions flyout's last row, when the flyout lists only its first audiences: how many it does not show */
  'document-group.flyout.footer.hidden-count': undefined, // '+{{count}}'
  /** The accessible name of that count (singular) */
  'document-group.flyout.footer.hidden-count.aria-label_one': '{{count}} weitere',
  /** The accessible name of that count (plural) */
  'document-group.flyout.footer.hidden-count.aria-label_other': '{{count}} weitere',
  /** The last row of the versions flyout on a document list row, when the inventory has more than the flyout shows: opens the document group inventory */
  'document-group.flyout.manage-all-versions': 'Alle Versionen verwalten',
  /** Accessible name of the versions flyout on a document list row */
  'document-group.flyout.title': 'Versionen',
  /** Accessible summary of a search result's or reference preview's status marks, while the document group inventory is enabled (one version) */
  'document-group.marks.label_one': '{{count}} Version',
  /** Accessible summary of a search result's or reference preview's status marks, while the document group inventory is enabled (several versions) */
  'document-group.marks.label_other': '{{count}} Versionen',
  /** The action in the header of a scheduled release's set in the inventory: opens a dialog that unschedules the release */
  'document-group.release.unschedule.action': 'Planung aufheben',
  /** The confirm button of that dialog */
  'document-group.release.unschedule.confirm': 'Release-Planung aufheben',
  /** The text of that dialog: unscheduling acts on every document in the release */
  'document-group.release.unschedule.description':
    'Die Planung wird für alle Dokumente in diesem Release aufgehoben, nicht nur für dieses. Sie können das Release unter „Releases“ erneut planen.',
  /** The toast when unscheduling a release from the inventory fails. `title` is the release's title */
  'document-group.release.unschedule.error': 'Planung von {{title}} konnte nicht aufgehoben werden',
  /** The title of the dialog that unschedules a release from the inventory. `title` is the release's title */
  'document-group.release.unschedule.title': 'Planung von {{title}} aufheben?',
  /** The tooltip of that action */
  'document-group.release.unschedule.tooltip':
    'Planung des Releases aufheben, damit seine Versionen geändert werden können',
  /** The action in the header of a scheduled draft's set in the inventory: opens a dialog that pauses its schedule, as Studio calls unscheduling a scheduled draft */
  'document-group.scheduled-draft.pause.action': 'Pausieren',
  /** The confirm button of that dialog */
  'document-group.scheduled-draft.pause.confirm': 'Planung pausieren',
  /** The text of that dialog: only this document is affected, and the publish date is kept */
  'document-group.scheduled-draft.pause.description':
    'Dieses Dokument ist nicht mehr geplant. Das Veröffentlichungsdatum bleibt erhalten, sodass Sie es unter „Geplante Entwürfe“ erneut planen können.',
  /** The toast when pausing a scheduled draft from the inventory fails */
  'document-group.scheduled-draft.pause.error':
    'Die geplante Veröffentlichung konnte nicht pausiert werden',
  /** The title of the dialog that pauses a scheduled draft from the inventory */
  'document-group.scheduled-draft.pause.title': 'Geplante Veröffentlichung pausieren?',
  /** The tooltip of that action */
  'document-group.scheduled-draft.pause.tooltip':
    'Planung pausieren, damit dieses Dokument geändert werden kann',
  /** The action in the header of a paused scheduled draft's set in the inventory: opens the schedule dialog to schedule it again */
  'document-group.scheduled-draft.schedule.action': 'Planen',
  /** The toast when scheduling a paused scheduled draft from the inventory fails */
  'document-group.scheduled-draft.schedule.error':
    'Die Veröffentlichung konnte nicht geplant werden',
  /** The tooltip of that action */
  'document-group.scheduled-draft.schedule.tooltip':
    'Dieses Dokument erneut zur Veröffentlichung planen',
  /** The tooltip of that action while the version has validation errors, which keep it from being scheduled */
  'document-group.scheduled-draft.schedule.validation-errors':
    'Behebe die Validierungsfehler in dieser Version, bevor du sie planst',
  /** The number of variants currently selected in the document group inventory */
  /** Accessible name of a group checkbox in the document group inventory, which selects every version in the group */
  'document-group.select-group': 'Alle in {{name}} auswählen',
  /** Accessible name of a version's checkbox in the document group inventory */
  'document-group.select-version': '{{name}} auswählen',
  /** Why a version in a scheduled draft (a release of one document) cannot be selected for deletion in the document group inventory */
  'document-group.select.blocked.scheduled-draft':
    'Zur Veröffentlichung geplant · pausiere den Zeitplan, um diese Version zu ändern',
  /** The tooltip on the lock of a set header whose scheduled draft is scheduled, so none of its versions can be selected */
  'document-group.select.blocked.scheduled-draft-group':
    'Zur Veröffentlichung geplant · pausiere den Zeitplan, um diese Versionen zu ändern',
  /** Why a version in a scheduled release cannot be selected for deletion in the document group inventory */
  'document-group.select.blocked.scheduled-release':
    'Geplant · hebe die Planung des Releases auf, um diese Version zu ändern',
  /** The tooltip on the lock of a set header whose release is scheduled, so none of its versions can be selected */
  'document-group.select.blocked.scheduled-release-group':
    'Geplant · hebe die Planung des Releases auf, um diese Versionen zu ändern',
  /**
   * The second line of a set header in the document group inventory when none of its versions can be selected because its release is scheduled. Short, so it fits the narrow panel; the checkbox's tooltip has the full reason
   * @deprecated no longer in use
   */
  'document-group.select.blocked.scheduled-release-note': 'Geplant, daher nicht änderbar',
  /** The number of variants currently selected in the document group inventory */
  'document-group.selected-count': undefined, // '{{count}} selected'
  /** Last line of the document versions popover, counting the versions it does not list (singular) */
  'document-group.status.more_one': 'und {{count}} weitere Version',
  /** Last line of the document versions popover, counting the versions it does not list (plural) */
  'document-group.status.more_other': 'und {{count}} weitere Versionen',
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (singular) */
  'document-group.subject.variant_one': 'Variante',
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (plural) */
  'document-group.subject.variant_other': 'Varianten',
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (singular) */
  'document-group.subject.version_one': 'Version',
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (plural) */
  'document-group.subject.version_other': 'Versionen',
  /** A version that was never published: its status line, with `status` the usual edited text, followed by a note */
  'document-group.version.not-published-yet': '{{status}} · noch nicht veröffentlicht',
  /**
   * The second line of the inventory's ghost row: in Drafts, the open audience has no draft yet, and
   * the first edit in the form creates it
   */
  'document-group.version.pending-draft': 'Noch nicht erstellt',
  /** The tooltip on the inventory's ghost row, which says how its draft gets created */
  'document-group.version.pending-draft.tooltip':
    'Bearbeite das Formular, um diesen Entwurf zu erstellen',
  /** Accessible name of the avatars on a version row in the document group inventory, naming the people who have that version open (singular) */
  'document-group.version.presence_one': '{{names}} hat diese Version geöffnet',
  /** Accessible name of the avatars on a version row in the document group inventory, naming the people who have that version open (plural) */
  'document-group.version.presence_other': '{{names}} haben diese Version geöffnet',
  /** The label text that indicates a version in the document group is served for the selected perspective and variant */
  'document-group.version.served': 'Ausgeliefert',
  /** The label text that indicates a base version in the document group is served because the selected variant has no version */
  'document-group.version.served-instead': 'Stattdessen ausgeliefert',
  /** The tooltip for the badges that indicate which version in the document group is served for the selected perspective and variant */
  'document-group.version.served.tooltip':
    'Ein Besucher, der zur ausgewählten perspective passt, sieht diese Version.',

  /** Label to show in the document footer indicating the creation date of the document */
  'document-status.created': 'Erstellt am {{date}}',
  /** Label to show in the document status indicating the date of the status */
  'document-status.date': '{{date}}',
  /** Label to show in the document footer indicating the last edited date of the document */
  'document-status.edited': 'Bearbeitet {{date}}',
  /** Label to show in the document footer status line when a document was last published */
  'document-status.last-published': 'Zuletzt veröffentlicht',
  /** Label to show in the document footer indicating the document is not published*/
  'document-status.not-published': 'Nicht veröffentlicht',
  /** Label to show in the document footer indicating the published date of the document */
  'document-status.published': 'Veröffentlicht {{date}}',
  /** Label to show in document versions status for a published (non-live-edit) document */
  'document-status.published-at': 'Veröffentlicht {{date}}',
  /** Label to show in the document footer indicating the revision from date of the document */
  'document-status.revision-from': 'Revision vom <em>{{date}}</em>',
  /** Label to show in the document footer indicating that the revision was not found */
  'document-status.revision-not-found': 'Revision nicht gefunden',
  /** Accessible label of the outline diamond on a document list row: the document has no version for the selected variant, so its status marks describe the Default version. `variant` is the variant's title */
  'document-status.variant-mark.no-version': 'Keine {{variant}}-Version, Standard wird angezeigt',
  /** Accessible label of the filled diamond on a document list row: the status marks describe the document's version for the selected variant. `variant` is the variant's title */
  'document-status.variant-mark.version': '{{variant}}-Version',

  /** Toast description shown when saving changes is taking longer than expected */
  'document-store.slow-commit.description': 'Ihre Änderungen werden noch gespeichert.',
  /** Toast title shown when saving changes is taking longer than expected */
  'document-store.slow-commit.title': 'Das Speichern dauert länger als erwartet',

  /**
   * Toast description shown when a document's initial value could not be
   * resolved. Includes the underlying error message.
   */
  'document.initial-value.error.description':
    'Das Dokument wurde mit einem leeren Wert geöffnet. {{errorMessage}}',
  /** Toast title shown when a document's initial value could not be resolved */
  'document.initial-value.error.title': 'Anfangswert konnte nicht aufgelöst werden',
  /** Label to indicate that a document type was not found */
  'document.type.not-found': 'Dokumenttyp "{{type}}" nicht gefunden',

  /** Error message shown when an action cannot be performed */
  'errors.unable-to-perform-action': 'Diese Aktion kann nicht durchgeführt werden',

  /** The value of the <code>_key</code> property must be a unique string. */
  'form.error.duplicate-keys-alert.details.additional-description':
    'Der Wert der <code>_key</code>-Eigenschaft muss eine eindeutige Zeichenkette sein.',
  /** This usually happens when items are created using an API client, and the <code>_key</code> property of each elements has been generated non-uniquely. */
  'form.error.duplicate-keys-alert.details.description':
    'Dies passiert normalerweise, wenn Elemente mit einem API-Client erstellt werden und die <code>_key</code>-Eigenschaft jedes Elements nicht eindeutig generiert wurde.',
  /** Developer info */
  'form.error.duplicate-keys-alert.details.title': 'Entwicklerinformationen',
  /** Generate unique keys */
  'form.error.duplicate-keys-alert.generate-button.text': 'Eindeutige Schlüssel generieren',
  /** Several items in this list share the same identifier (key). Every item must have an unique identifier. */
  'form.error.duplicate-keys-alert.summary':
    'Mehrere Elemente in dieser Liste teilen denselben Identifikator (Schlüssel). Jedes Element muss einen eindeutigen Identifikator haben.',
  /** Non-unique keys */
  'form.error.duplicate-keys-alert.title': 'Nicht-eindeutige Schlüssel',
  /** Error text shown when a field with a given name cannot be found in the schema or is conditionally hidden but explicitly told to render  */
  'form.error.field-not-found':
    'Feld "{{fieldName}}" nicht unter den Mitgliedern gefunden – überprüfen Sie, ob es im Schema definiert ist und dass es nicht bedingt ausgeblendet wurde.',
  /** Add missing keys */
  'form.error.missing-keys-alert.add-button.text': 'Fehlende Schlüssel hinzufügen',
  /** The value of the <code>_key</code> property must be a unique string. */
  'form.error.missing-keys-alert.details.additional-description':
    'Der Wert der Eigenschaft <code>_key</code> muss eine eindeutige Zeichenkette sein.',
  /** This usually happens when items are created using an API client, and the <code>_key</code> property has not been included. */
  'form.error.missing-keys-alert.details.description':
    'Dies passiert normalerweise, wenn Elemente mit einem API-Client erstellt werden und die Eigenschaft <code>_key</code> nicht einbezogen wurde.',
  /** Developer info */
  'form.error.missing-keys-alert.details.title': 'Entwicklerinfo',
  /** Some items in the list are missing their keys. This must be fixed in order to edit the list. */
  'form.error.missing-keys-alert.summary':
    'Einigen Elementen in der Liste fehlen ihre Schlüssel. Dies muss behoben werden, um die Liste bearbeiten zu können.',
  /** Missing keys */
  'form.error.missing-keys-alert.title': 'Fehlende Schlüssel',
  /** This usually happens when items are created using an API client, or when a custom input component has added invalid data to the list. */
  'form.error.mixed-array-alert.details.description':
    'Dies passiert normalerweise, wenn Elemente mit einem API-Client erstellt werden oder wenn eine benutzerdefinierte Eingabekomponente ungültige Daten zur Liste hinzugefügt hat.',
  /** Developer info */
  'form.error.mixed-array-alert.details.title': 'Entwicklerinfo',
  /**  Remove non-object values */
  'form.error.mixed-array-alert.remove-button.text': 'Nicht-Objekt-Werte entfernen',
  /** Some items in this list are not objects. This must be fixed in order to edit the list. */
  'form.error.mixed-array-alert.summary':
    'Einige Elemente in dieser Liste sind keine Objekte. Dies muss behoben werden, um die Liste bearbeiten zu können.',
  /** Invalid list values */
  'form.error.mixed-array-alert.title': 'Ungültige Listenwerte',
  /** Error text shown when form is unable to find an array item at a given indexed path */
  'form.error.no-array-item-at-index':
    'Kein Array-Element am Index <code>{{index}}</code> unter dem Pfad <code>{{path}}</code> gefunden',
  /** Error text shown when form is unable to find an array item at a given keyed path */
  'form.error.no-array-item-at-key':
    'Kein Array-Element mit `_key` <code>"{{key}}"</code> unter dem Pfad <code>{{path}}</code> gefunden',
  /** The title above the error call stack output related to the crash */
  'form.error.unhandled-runtime-error.call-stack.title': 'Aufrufstapel:',
  /** The title above the error component stack provided by React's underlying ErrorBoundary component */
  'form.error.unhandled-runtime-error.component-stack.title': 'Komponentenstapel:',
  /** The error message for the unhandled error that crashed the Input component during render */
  'form.error.unhandled-runtime-error.error-message': 'Fehler: {{message}}',
  /** The title for the error card rendered inside a field in place of a crashing input */
  'form.error.unhandled-runtime-error.title': 'Unbehandelter Laufzeitfehler',
  /** Tooltip / accessible label for the field actions overflow menu button */
  'form.field.actions-menu.title': 'Feldaktionen',
  /** Form field deprecated label */
  'form.field.deprecated-label': 'veraltet',
  /** Fallback title shown above field if it has no defined title */
  'form.field.untitled-field-label': 'Ohne Titel',
  /** Accessibility label for the icon that indicates the field has a validation error */
  'form.validation.has-error-aria-label': 'Hat einen Fehler',
  /** Accessibility label for the icon that indicates the field has validation information */
  'form.validation.has-info-aria-label': 'Hat Informationen',
  /** Accessibility label for the icon that indicates the field has a validation warning */
  'form.validation.has-warning-aria-label': 'Hat eine Warnung',
  /** Text shown when summarizing validation information, when the field has one or more errors */
  'form.validation.summary.errors-count_one': '{{count}} Fehler',
  'form.validation.summary.errors-count_other': '{{count}} Fehler',
  /** Text shown when summarizing validation information, when the field has one or more warnings */
  'form.validation.summary.warnings-count_one': '{{count}} Warnung',
  'form.validation.summary.warnings-count_other': '{{count}} Warnungen',

  /** Tooltip for free trial navbar button indicating remaining days */
  'free-trial.tooltip.days-count_one': '{{count}} Tag verbleibend im Test',
  'free-trial.tooltip.days-count_other': '{{count}} Tage verbleibend im Test',
  /** Tooltip for free trial navbar button, once trial has ended */
  'free-trial.tooltip.trial-finished': 'Projekt upgraden',

  /**
   * Label for "contact sales" call to action
   * These are titles for fallback links in the event the help & resources endpoint isn't able to be fetched
   */
  'help-resources.action.contact-sales': 'Vertrieb kontaktieren',
  /**
   * Label for "help and support" call to action
   * These are titles for fallback links in the event the help & resources endpoint isn't able to be fetched
   */
  'help-resources.action.help-and-support': 'Hilfe und Unterstützung',
  /**
   * Label for "join our community" call to action
   * These are titles for fallback links in the event the help & resources endpoint isn't able to be fetched
   */
  'help-resources.action.join-our-community': 'Treten Sie unserer Community bei',
  /** Information for what the latest sanity version is */
  'help-resources.latest-sanity-version': 'Die neueste Version ist {{latestVersion}}',
  /** Text for link to register a studio */
  'help-resources.register-studio': 'Studio registrieren',
  /** Explains the command in the dialog that "Register studio" opens */
  'help-resources.register-studio-dialog.description':
    'Führe diesen Befehl im Projektordner des Studios aus. Er registriert das Studio bei deinem Projekt, fügt es zum Dashboard hinzu und deployt sein Schema.',
  /** Link to the docs from the dialog that "Register studio" opens */
  'help-resources.register-studio-dialog.learn-more': 'Mehr über das Registrieren von Studios',
  /** Title of the dialog that "Register studio" opens */
  'help-resources.register-studio-dialog.title': 'Dieses Studio registrieren',
  /** Name of the sanity studio */
  'help-resources.studio': 'Sanity Studio',
  /** Menu item for registered studios (i.e. copies app id) */
  'help-resources.studio-app-id': 'App-ID',
  /** Menu item for reloading Studio to update */
  'help-resources.studio-auto-update-now': 'Neu laden, um auf v{{newVersion}} zu aktualisieren',
  /** Information for what studio version the current studio is running */
  'help-resources.studio-version': 'Sanity Studio Version {{studioVersion}}',
  /** Subtitle for the studio version menu item when the running or pinned version is deprecated */
  'help-resources.studio-version-deprecated': 'v{{version}} ist veraltet',
  /** Title for help and resources menus */
  'help-resources.title': 'Hilfe und Ressourcen',
  /** Label for studio's which are up to date */
  'help-resources.up-to-date': 'Aktuell',
  /** Version text */
  'help-resources.version': 'v{{version}}',

  /** Accessibility label for the close button of the incoming references inspector */
  'incoming-references.close-button-aria-label': 'Eingehende Referenzen schließen',
  /**Incoming references inspector title */
  'incoming-references.title': 'Eingehende Referenzen',

  /** Text for button to cancel an ongoing upload */
  'input.files.common.cancel-upload': 'Hochladen abbrechen',
  /** Text for menuitem upload button default asset source */
  'input.files.common.upload-placeholder.file-input-button.default-source.badge': 'Standard',
  /** Text for file input button in upload placeholder */
  'input.files.common.upload-placeholder.file-input-button.text': 'Hochladen',
  /** Uploading <FileName/> */
  'input.files.common.upload-progress': 'Hochladen <FileName/>',
  /** The referenced document cannot be opened, because the URL failed to be resolved */
  'input.reference.document-cannot-be-opened.failed-to-resolve-url':
    'Dieses Dokument kann nicht geöffnet werden (URL zum Studio konnte nicht aufgelöst werden)',

  /** Label for adding item after a specific array item */
  'inputs.array.action.add-after': 'Element danach hinzufügen',
  /** Label for adding item before a specific array item */
  'inputs.array.action.add-before': 'Element davor hinzufügen',
  /** Label for adding array item action when the schema allows for only one schema type */
  'inputs.array.action.add-item': 'Element hinzufügen',
  /**
   * Label for adding one array item action when the schema allows for multiple schema types,
   * eg. will prompt the user to select a type once triggered
   */
  'inputs.array.action.add-item-select-type': 'Element hinzufügen...',
  /** Label for copying an array item  */
  'inputs.array.action.copy': 'Kopieren',
  /** Array drag handle button tooltip */
  'inputs.array.action.drag.tooltip': 'Ziehen, um neu zu ordnen',
  /** Label for duplicating an array item  */
  'inputs.array.action.duplicate': 'Duplizieren',
  /** Label for editing the item of a specific type, eg "Edit Person" */
  'inputs.array.action.edit': '{{itemTypeTitle}} bearbeiten',
  /** Tooltip text explaining why adding items is disabled when array max is reached */
  'inputs.array.action.max-reached': 'Maximale Anzahl an Elementen erreicht',
  /** Label for removing an array item action  */
  'inputs.array.action.remove': 'Entfernen',
  /** Label for removing action when an array item has an error  */
  'inputs.array.action.remove-invalid-item': 'Entfernen',
  /** Label for expanding a collapsed array to show every item */
  'inputs.array.action.show-all-items_one': '1 Element anzeigen',
  /** Label for expanding a collapsed array to show every item */
  'inputs.array.action.show-all-items_other': 'Alle {{count}} Elemente anzeigen',
  /** Label for collapsing an expanded array back to a limited number of items */
  'inputs.array.action.show-fewer-items': 'Weniger Elemente anzeigen',
  /** Label for viewing the item of a specific type, eg "View Person" */
  'inputs.array.action.view': '{{itemTypeTitle}} ansehen',
  /** Error description for the array item tooltip that explains that the current item can still be moved or deleted but not edited since the schema definition is not found */
  'inputs.array.error.can-delete-but-no-edit-description':
    'Sie können dieses Element noch verschieben oder löschen, aber es kann nicht bearbeitet werden, da die Schema-Definition für seinen Typ nirgendwo zu finden ist.',
  /** Error description for toast when array could not resolve the initial value */
  'inputs.array.error.cannot-resolve-initial-value-description':
    'Der Anfangswert für den Typ konnte nicht ermittelt werden: {{schemaTypeTitle}}: {{errorMessage}}.',
  /** Error label for toast when array could not resolve the initial value */
  'inputs.array.error.cannot-resolve-initial-value-title':
    'Anfangswert für Typ kann nicht aufgelöst werden: {{schemaTypeTitle}}: {{errorMessage}}.',
  /** Error label for toast when trying to upload one array item of a type that cannot be converted to array */
  'inputs.array.error.cannot-upload-unable-to-convert_one':
    'Das folgende Element kann nicht hochgeladen werden, da keine bekannte Konvertierung vom Inhaltstyp zum Array-Element existiert:',
  /** Error label for toast when trying to upload multiple array items of a type that cannot be converted to array */
  'inputs.array.error.cannot-upload-unable-to-convert_other':
    'Die folgenden Elemente können nicht hochgeladen werden, da keine bekannte Konvertierung von Inhaltstypen zum Array-Element existiert:',
  /** Error description for the array item tooltip that explains that the current type item is not valid for the list  */
  'inputs.array.error.current-schema-not-declare-description':
    'Das aktuelle Schema erklärt Elemente vom Typ <code>{{typeName}}</code> nicht als gültig für diese Liste. Das könnte bedeuten, dass der Typ als gültiger Elementtyp entfernt wurde, oder dass jemand anderes ihn zu seinem eigenen lokalen Schema hinzugefügt hat, das noch nicht bereitgestellt ist.',
  /** Error description to show how the item is being represented in the json format */
  'inputs.array.error.json-representation-description': 'JSON-Darstellung dieses Elements:',
  /** Error description for the array item tooltip that explains what the error means with more context */
  'inputs.array.error.type-is-incompatible-prompt':
    'Elementtyp <code>{{typeName}}</code> ist für diese Liste nicht gültig',
  /** Error title for when an item type within an array input is incompatible, used in the tooltip */
  'inputs.array.error.type-is-incompatible-title': 'Warum passiert das?',
  /** Error label for unexpected errors in the Array Input */
  'inputs.array.error.unexpected-error': 'Unerwarteter Fehler: {{error}}',
  /** Label for the array insert menu all items filter  */
  'inputs.array.insert-menu.filter.all-items': 'Alle',
  /** Label for when the array insert menu search shows no items */
  'inputs.array.insert-menu.search.no-results': 'Keine Elemente gefunden',
  /** Placeholder for the array insert menu search field */
  'inputs.array.insert-menu.search.placeholder': 'Suchen',
  /** Tooltip for the array insert menu grid view toggle */
  'inputs.array.insert-menu.toggle-grid-view.tooltip': 'Rasteransicht umschalten',
  /** Tooltip for the array insert menu list view toggle */
  'inputs.array.insert-menu.toggle-list-view.tooltip': 'Listenansicht umschalten',
  /** Label for when the array input doesn't have any items */
  'inputs.array.no-items-label': 'Keine Elemente',
  /** Label for read only array fields */
  'inputs.array.read-only-label': 'Dieses Feld ist schreibgeschützt',
  /** Label for when the array input is resolving the initial value for the item */
  'inputs.array.resolving-initial-value': 'Ermitteln des Anfangswerts…',
  /** Tooltip content when boolean input is disabled */
  'inputs.boolean.disabled': 'Deaktiviert',
  /** Warning label when selected datetime is in the past */
  'inputs.dateTime.past-date-warning': 'Wählen Sie ein Datum in der Zukunft.',
  /** Placeholder value for datetime input */
  'inputs.datetime.placeholder': 'z.B. {{example}}',
  /** Acessibility label for button to open file options menu */
  'inputs.file.actions-menu.file-options.aria-label': 'Dateioptionen-Menü öffnen',
  /** Unknown member kind: `{{kind}}` */
  'inputs.file.error.unknown-member-kind': 'Unbekannter Mitgliedstyp: {{kind}}',
  /** The value of this field is not a valid file. Resetting this field will let you choose a new file. */
  'inputs.file.invalid-file-warning.description':
    'Der Wert dieses Feldes ist keine gültige Datei. Durch Zurücksetzen dieses Feldes können Sie eine neue Datei auswählen.',
  /** Reset value */
  'inputs.file.invalid-file-warning.reset-button.text': 'Wert zurücksetzen',
  /** Invalid file value */
  'inputs.file.invalid-file-warning.title': 'Ungültiger Dateiwert',
  /** The upload could not be completed at this time. */
  'inputs.file.upload-failed.description': 'Der Upload konnte derzeit nicht abgeschlossen werden.',
  /** Upload failed */
  'inputs.file.upload-failed.title': 'Upload fehlgeschlagen',
  /** Private access policy badge label */
  'inputs.files.common.access-policy.private.label': 'Privates Asset',
  /** Private access policy badge tooltip */
  'inputs.files.common.access-policy.private.tooltip': 'CDN-Zugriff beschränkt auf signierte URLs',
  /** Clear field */
  'inputs.files.common.actions-menu.clear-field.label': 'Feld leeren',
  /** Copy URL */
  'inputs.files.common.actions-menu.copy-url.label': 'URL kopieren',
  /** Download */
  'inputs.files.common.actions-menu.download.label': 'Herunterladen',
  /** The URL is copied to the clipboard */
  'inputs.files.common.actions-menu.notification.url-copied':
    'Die URL wurde in die Zwischenablage kopiert',
  /** Open in source */
  'inputs.files.common.actions-menu.open-in-source.label': 'In {{sourceName}} öffnen',
  /** Replace */
  'inputs.files.common.actions-menu.replace.label': 'Ersetzen',
  /** Upload */
  'inputs.files.common.actions-menu.upload.label': 'Hochladen',
  /** Drop to upload */
  'inputs.files.common.drop-message.drop-to-upload': 'Zum Hochladen hierher ziehen',
  /** Drop to upload `{{count}}` file */
  'inputs.files.common.drop-message.drop-to-upload-multi_one':
    'Ziehen Sie die Datei hierher, um sie hochzuladen {{count}} Datei',
  /** Drop to upload `{{count}}` files */
  'inputs.files.common.drop-message.drop-to-upload-multi_other':
    'Ziehen Sie die Dateien hierher, um sie hochzuladen {{count}} Dateien',
  /** Can't upload this file here */
  'inputs.files.common.drop-message.drop-to-upload.no-accepted-file-message_one':
    'Diese Datei kann hier nicht hochgeladen werden',
  /** Can't upload any of these files here */
  'inputs.files.common.drop-message.drop-to-upload.no-accepted-file-message_other':
    'Keine dieser Dateien kann hier hochgeladen werden',
  /** `{{count}}` file can't be uploaded here */
  'inputs.files.common.drop-message.drop-to-upload.rejected-file-message_one':
    '{{count}} Datei kann hier nicht hochgeladen werden',
  /** `{{count}}` files can't be uploaded here */
  'inputs.files.common.drop-message.drop-to-upload.rejected-file-message_other':
    '{{count}} Dateien können hier nicht hochgeladen werden',
  /** Cannot upload `{{count}}` files */
  'inputs.files.common.placeholder.cannot-upload-some-files_one': 'Kann Datei nicht hochladen',
  'inputs.files.common.placeholder.cannot-upload-some-files_other':
    'Kann {{count}} Dateien nicht hochladen',
  /** Drag or paste type here */
  'inputs.files.common.placeholder.drag-or-paste-to-upload_file':
    'Datei hierher ziehen oder einfügen zum Hochladen',
  /** Drag or paste image here */
  'inputs.files.common.placeholder.drag-or-paste-to-upload_image':
    'Bild hierher ziehen oder einfügen zum Hochladen',
  /** Drop to upload file */
  'inputs.files.common.placeholder.drop-to-upload_file': 'Datei hierher ziehen zum Hochladen',
  /** Drop to upload image */
  'inputs.files.common.placeholder.drop-to-upload_image': 'Bild hierher ziehen zum Hochladen',
  /** Read only */
  'inputs.files.common.placeholder.read-only': 'Nur lesen',
  /** Select asset source destination for files to upload */
  'inputs.files.common.placeholder.select-asset-source-upload-destination':
    'Dateien hochladen nach:',
  /** Can't upload files here */
  'inputs.files.common.placeholder.upload-not-supported':
    'Dateien können hier nicht hochgeladen werden',
  /** Clear upload */
  'inputs.files.common.stale-upload-warning.clear': 'Upload löschen',
  /** An upload has made no progress for at least `{{staleThresholdMinutes}}` minutes and likely got interrupted. You can safely clear the incomplete upload and try uploading again. */
  'inputs.files.common.stale-upload-warning.description':
    'Ein Upload hat mindestens {{staleThresholdMinutes}} Minuten lang keinen Fortschritt gemacht und wurde wahrscheinlich unterbrochen. Sie können den unvollständigen Upload sicher löschen und erneut versuchen hochzuladen.',
  /** Incomplete upload */
  'inputs.files.common.stale-upload-warning.title': 'Unvollständiger Upload',
  /** Select file */
  'inputs.files.select-dialog.title': 'Datei für „{{targetTitle}}“ auswählen',
  /** Tooltip text for action to crop image */
  'inputs.image.actions-menu.crop-image-tooltip': 'Bild zuschneiden',
  /** Accessibility label for button to open image edit dialog */
  'inputs.image.actions-menu.edit-details.aria-label': 'Bilddialog bearbeiten öffnen',
  /** Accessibility label for button to open image options menu */
  'inputs.image.actions-menu.options.aria-label': 'Bildoptionen-Menü öffnen',
  /** Cannot upload this file here */
  'inputs.image.drag-overlay.cannot-upload-here': 'Diese Datei kann hier nicht hochgeladen werden',
  /** Drop image to upload */
  'inputs.image.drag-overlay.drop-to-upload-image': 'Bild zum Hochladen hier ablegen',
  /** This field is read only */
  'inputs.image.drag-overlay.this-field-is-read-only': 'Dieses Feld ist schreibgeschützt',
  /** Image could not be loaded due to possible access restrictions */
  'inputs.image.error.possible-access-restriction':
    'Bild konnte nicht geladen werden. Dies könnte auf Zugriffsbeschränkungen zurückzuführen sein.',
  /** Unknown member kind: `{{kind}}` */
  'inputs.image.error.unknown-member-kind': 'Unbekannter Mitgliedstyp: {{kind}}',
  /** Edit hotspot and crop */
  'inputs.image.hotspot-dialog.title': 'Hotspot bearbeiten und zuschneiden',
  /** The value of this field is not a valid image. Resetting this field will let you choose a new image. */
  'inputs.image.invalid-image-warning.description':
    'Der Wert dieses Feldes ist kein gültiges Bild. Durch das Zurücksetzen dieses Feldes können Sie ein neues Bild auswählen.',
  /** Reset value */
  'inputs.image.invalid-image-warning.reset-button.text': 'Wert zurücksetzen',
  /** Invalid image value */
  'inputs.image.invalid-image-warning.title': 'Ungültiger Bildwert',
  /** Preview of uploaded image */
  'inputs.image.preview-uploaded-image': 'Vorschau des hochgeladenen Bildes',
  /** Select image */
  'inputs.image.select-dialog.title': 'Bild für „{{targetTitle}}“ auswählen',
  /** The upload could not be completed at this time. */
  'inputs.image.upload-error.description': 'Der Upload konnte derzeit nicht abgeschlossen werden.',
  /** Upload failed */
  'inputs.image.upload-error.title': 'Upload fehlgeschlagen',
  /** Adjust the rectangle to crop image. Adjust the circle to specify the area that should always be visible. */
  'inputs.imagetool.description':
    'Passen Sie das Rechteck an, um das Bild zuzuschneiden. Passen Sie den Kreis an, um den Bereich zu spezifizieren, der immer sichtbar sein sollte.',
  /** Error: `{{errorMessage}}` */
  'inputs.imagetool.load-error': 'Fehler: {{errorMessage}}',
  /** Hotspot & Crop */
  'inputs.imagetool.title': 'Hotspot & Crop',
  /** Warnings displayed to developers when using the crop/hotspot tool on vector images, notifying them that crops/hotspot are not respected when serving the image in vector format. For the crop/hotspot to apply, images must be served in a raster format such as JPG or PNG, by appending eg `fm=jpg` to the image url, or calling `format('jpg')` if using `@sanity/image-url` */
  'inputs.imagetool.vector-warning.developer-info':
    "Die Asset Pipeline unterstützt kein Hotspot und Crop für Vektorformate. Um Hotspot & Crop zu ermöglichen, geben Sie dieses Bild in einem der unterstützten Rasterformate aus. Zum Beispiel: <code>fm=jpg</code> an die <ImageUrlDocumentationLink>Bild-URL</ImageUrlDocumentationLink> oder rufen Sie <code>.format('png')</code> mit <ImageUrlPackageDocumentationLink>@sanity/image-url</ImageUrlPackageDocumentationLink> auf.",
  /** See developer info */
  'inputs.imagetool.vector-warning.expand-developer-info': 'Siehe Entwicklerinformationen',
  /** Gotcha: Serving vector images with hotspot and crop from the Sanity Image API */
  'inputs.imagetool.vector-warning.title':
    'Warnung: Hotspot und Crop werden möglicherweise nicht auf dieses Bild angewendet, wo es präsentiert wird.',
  /** Convert to `{{targetType}}` */
  'inputs.invalid-value.convert-button.text': 'Konvertieren zu <code>{{targetType}}</code>',
  /** The current value (<code>`{{actualType}}`</code>) */
  'inputs.invalid-value.current-type': 'Der aktuelle Wert (<code>{{actualType}}</code>)',
  /** The property value is stored as a value type that does not match the expected type. */
  'inputs.invalid-value.description':
    'Der Eigenschaftswert ist als ein Werttyp gespeichert, der nicht dem erwarteten Typ entspricht.',
  /** The value of this property must be of type <code>`{{validType}}`</code> according to the schema. */
  'inputs.invalid-value.details.description':
    'Der Wert dieser Eigenschaft muss gemäß dem Schema vom Typ <code>{{validType}}</code> sein.',
  /** Only the following types are valid here according to schema: */
  'inputs.invalid-value.details.multi-type-description':
    'Nur die folgenden Typen sind hier laut Schema gültig:',
  /** Mismatching value types typically occur when the schema has recently been changed. */
  'inputs.invalid-value.details.possible-reason':
    'Nicht übereinstimmende Werttypen treten typischerweise auf, wenn das Schema kürzlich geändert wurde.',
  /** Developer info */
  'inputs.invalid-value.details.title': 'Entwicklerinfo',
  /** -- Invalid Value Input -- */
  /** Reset value */
  'inputs.invalid-value.reset-button.text': 'Wert zurücksetzen',
  /** Invalid property value */
  'inputs.invalid-value.title': 'Ungültiger Eigenschaftswert',
  /** Title for the "All fields" field group */
  'inputs.object.field-group-tabs.all-fields-title': 'Alle Felder',
  /** Aria label for the "Field groups" select control on smaller screens */
  'inputs.object.field-group-tabs.aria-label': 'Feldgruppen',
  /** Text shown in field group select for a group with error validation */
  'inputs.object.field-group-tabs.validation-error': 'Fehler',
  /** Text shown in field group select for a group with info validation */
  'inputs.object.field-group-tabs.validation-info': 'Info',
  /** Text shown in field group select for a group with warning validation */
  'inputs.object.field-group-tabs.validation-warning': 'Warnung',
  /** Read-only field description */
  'inputs.object.unknown-fields.read-only.description':
    'Dieses Feld ist laut Schema des Dokuments <strong>nur lesbar</strong> und kann nicht entfernt werden. Wenn Sie dies im Studio entfernen können möchten, stellen Sie sicher, dass Sie das <code>readOnly</code> Feld aus dem umschließenden Typ im Schema entfernen.',
  /** Fallback description shown when the unknown reference preview cannot be loaded */
  'inputs.object.unknown-fields.reference.preview.unavailable':
    'Vorschau für Referenz „{{documentId}}“ kann nicht geladen werden.',
  /** Remove field */
  'inputs.object.unknown-fields.remove-field-button.text': 'Feld entfernen',
  /** Encountered `{{count}}` fields that are not defined in the schema. */
  'inputs.object.unknown-fields.warning.description_one':
    'Ein Feld, das nicht im Schema definiert ist, wurde gefunden.',
  'inputs.object.unknown-fields.warning.description_other':
    '{{count}} Felder, die nicht im Schema definiert sind, wurden gefunden.',
  /** Detailed description of unknown field warning */
  'inputs.object.unknown-fields.warning.details.description_one':
    'Dieses Feld ist nicht im Schema definiert, was bedeuten könnte, dass die Felddefinition entfernt wurde oder dass jemand anderes es zu seinem eigenen lokalen Projekt hinzugefügt hat und seine Änderungen noch nicht bereitgestellt hat.',
  'inputs.object.unknown-fields.warning.details.description_other':
    'Diese Felder sind nicht im Schema des Dokuments definiert, was bedeuten könnte, dass die Felddefinitionen entfernt wurden oder dass jemand anderes sie zu seinem eigenen lokalen Projekt hinzugefügt hat und seine Änderungen noch nicht bereitgestellt hat.',
  /** Developer info */
  'inputs.object.unknown-fields.warning.details.title': 'Entwicklerinformationen',
  /** Unknown field found */
  'inputs.object.unknown-fields.warning.title_one': 'Unbekanntes Feld gefunden',
  'inputs.object.unknown-fields.warning.title_other': 'Unbekannte Felder gefunden',
  /** Collapse the editor to save screen space  */
  'inputs.portable-text.action.collapse-editor': 'Editor minimieren',
  /** Aria label for action to edit an existing annotation */
  'inputs.portable-text.action.edit-annotation-aria-label': 'Anmerkung bearbeiten',
  /** Expand the editor to give more editing space */
  'inputs.portable-text.action.expand-editor': 'Editor erweitern',
  /** Label label for action to insert a block of a given type (`{{typeName}}`) */
  'inputs.portable-text.action.insert-block': '{{typeName}} einfügen',
  /** Accessibility label for action to insert a block of a given type (`{{typeName}}`) */
  'inputs.portable-text.action.insert-block-aria-label': '{{typeName}} einfügen (Block)',
  /** Label for action to insert an inline object of a given type (`{{typeName}}`) */
  'inputs.portable-text.action.insert-inline-object': '{{typeName}} einfügen',
  /** Accessibility label for action to insert an inline object of a given type (`{{typeName}}`) */
  'inputs.portable-text.action.insert-inline-object-aria-label': '{{typeName}} einfügen (inline)',
  /** Aria label for action to remove an annotation */
  'inputs.portable-text.action.remove-annotation-aria-label': 'Anmerkung entfernen',
  /** Label for activate on focus with context of click and not focused */
  'inputs.portable-text.activate-on-focus-message_click': 'Zum Aktivieren klicken',
  /** Label for activate on focus with context of click and focused */
  'inputs.portable-text.activate-on-focus-message_click-focused':
    'Klicken oder Leertaste drücken zum Aktivieren',
  /** Label for activate on focus with context of tap and not focused */
  'inputs.portable-text.activate-on-focus-message_tap': 'Zum Aktivieren tippen',
  /** Aria label for the annotation object */
  'inputs.portable-text.annotation-aria-label': 'Anmerkungsobjekt',
  /** Title for dialog that allows editing an annotation */
  'inputs.portable-text.annotation-editor.title': '{{schemaType}} bearbeiten',
  /** Title of the default "link" annotation */
  'inputs.portable-text.annotation.link': 'Link',
  /** Aria label for the block object */
  'inputs.portable-text.block.aria-label': 'Blockobjekt',
  /** Label for action to edit a block item, in the case where it is editable */
  'inputs.portable-text.block.edit': 'Bearbeiten',
  /** Accessibility label for the button that opens the actions menu on blocks */
  'inputs.portable-text.block.open-menu-aria-label': 'Menü öffnen',
  /** Label for action to open a reference, in the case of block-level reference types */
  'inputs.portable-text.block.open-reference': 'Referenz öffnen',
  /** Label for action to remove a block item */
  'inputs.portable-text.block.remove': 'Entfernen',
  /** Label for action to view a block item, in the case where it is read-only and thus cannot be edited */
  'inputs.portable-text.block.view': 'Ansehen',
  /** Title of the "code" decorator */
  'inputs.portable-text.decorator.code': 'Code',
  /** Title of the "em" (emphasis) decorator */
  'inputs.portable-text.decorator.emphasis': 'Kursiv',
  /** Title of the "strike-through" decorator */
  'inputs.portable-text.decorator.strike-through': 'Durchgestrichen',
  /** Title of the "strong" decorator */
  'inputs.portable-text.decorator.strong': 'Fett',
  /** Title of the "underline" decorator */
  'inputs.portable-text.decorator.underline': 'Unterstrichen',
  /** Placeholder text for when the editor is empty */
  'inputs.portable-text.empty-placeholder': 'Leer',
  /** Aria label for the block object */
  'inputs.portable-text.inline-block.aria-label': 'Inline-Objekt',
  /** Label for action to edit an inline object item */
  'inputs.portable-text.inline-object.edit': 'Objekt bearbeiten',
  /** Aria label for icon for action to edit an inline object item */
  'inputs.portable-text.inline-object.edit-aria-label': 'Objekt bearbeiten',
  /** Label for action to remove an inline object item */
  'inputs.portable-text.inline-object.remove': 'Objekt entfernen',
  /** Aria label for icon for action to remove an inline object item */
  'inputs.portable-text.inline-object.remove-aria-label': 'Objekt entfernen',
  /** Disclaimer text shown on invalid Portable Text value, when an action is available to unblock the user, but it is not guaranteed to be safe */
  'inputs.portable-text.invalid-value.action-disclaimer':
    'HINWEIS: Es ist im Allgemeinen sicher, die obige Aktion durchzuführen, aber wenn Sie Zweifel haben, wenden Sie sich an die Verantwortlichen für die Konfiguration Ihres Studios.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` has a child with key `{{childKey}}` of type `{{childType}}` which is not allowed by the schema definition */
  'inputs.portable-text.invalid-value.disallowed-child-type.action': 'Objekt entfernen',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` has a child with key `{{childKey}}` of type `{{childType}}` which is not allowed by the schema definition */
  'inputs.portable-text.invalid-value.disallowed-child-type.description':
    'Kind mit dem Schlüssel {{childKey}} des Blocks mit dem Schlüssel <code>{{key}}</code> ist vom Typ <code>{{childType}}</code>, der vom Schema nicht zugelassen ist.',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` has a type (`{{typeName}}`) that is not an allowed block type for this field */
  'inputs.portable-text.invalid-value.disallowed-type.action': 'Block entfernen',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` has a type (`{{typeName}}`) that is not an allowed block type for this field */
  'inputs.portable-text.invalid-value.disallowed-type.description':
    'Block mit Schlüssel <code>{{key}}</code> ist vom Typ <code>{{typeName}}</code>, der laut Schema nicht erlaubt ist.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` contains no children */
  'inputs.portable-text.invalid-value.empty-children.action': 'Leeren Textabschnitt einfügen',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` contains no children */
  'inputs.portable-text.invalid-value.empty-children.description':
    'Textblock mit dem Schlüssel <code>{{key}}</code> hat keine Textabschnitte.',
  /** Label for the button to ignore invalid values in the Portable Text editor */
  'inputs.portable-text.invalid-value.ignore-button.text': 'Ignorieren',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` has a `_type` property that is set to `block`, but the block type defined in schema has a different name (`{{expectedTypeName}}`) */
  'inputs.portable-text.invalid-value.incorrect-block-type.action':
    'Typ <code>{{expectedTypeName}}</code> verwenden',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` has a `_type` property that is set to `block`, but the block type defined in schema has a different name (`{{expectedTypeName}}`) */
  'inputs.portable-text.invalid-value.incorrect-block-type.description':
    'Block mit Schlüssel <code>{{key}}</code> hat einen ungültigen Typnamen. Laut Schema sollte es <code>{{expectedTypeName}}</code> sein.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` has a span with key `{{childKey}}` that has a missing or invalid `text` property */
  'inputs.portable-text.invalid-value.invalid-span-text.action': 'Leeren Textwert setzen',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` has a span with key `{{childKey}}` that has a missing or invalid `text` property */
  'inputs.portable-text.invalid-value.invalid-span-text.description':
    'Spanne mit dem Schlüssel {{childKey}} des Blocks mit dem Schlüssel <code>{{key}}</code> hat eine fehlende oder ungültige <code>text</code> Eigenschaft.',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` is missing a `_type` property, but seems to be a block of type `{{expectedTypeName}}` */
  'inputs.portable-text.invalid-value.missing-block-type.action':
    'Typ <code>{{expectedTypeName}}</code> verwenden',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` is missing a `_type` property, but seems to be a block of type `{{expectedTypeName}}` */
  'inputs.portable-text.invalid-value.missing-block-type.description':
    'Block mit Schlüssel <code>{{key}}</code> fehlt ein Typname. Laut Schema sollte es <code>{{expectedTypeName}}</code> sein.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` has a child at `{{index}}` which is missing `_key` property */
  'inputs.portable-text.invalid-value.missing-child-key.action': 'Zufälligen Schlüssel zuweisen',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` has a child at `{{index}}` which is missing `_key` property */
  'inputs.portable-text.invalid-value.missing-child-key.description':
    'Kind am Index <code>{{index}}</code> des Blocks mit dem Schlüssel <code>{{key}}</code> fehlt die <code>_key</code> Eigenschaft.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` has a child with key `{{childKey}}` which is missing a `_type` property */
  'inputs.portable-text.invalid-value.missing-child-type.action': 'Objekt entfernen',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` has a child with key `{{childKey}}` which is missing a `_type` property */
  'inputs.portable-text.invalid-value.missing-child-type.description':
    'Kind mit dem Schlüssel {{childKey}} des Blocks mit dem Schlüssel <code>{{key}}</code> fehlt die <code>_type</code> Eigenschaft.',
  /** Action presented when the Portable Text field value is invalid, when child at `{{index}}` is missing the required `_key` property */
  'inputs.portable-text.invalid-value.missing-key.action': 'Zufälligen Schlüssel zuweisen',
  /** Text explaining that the Portable Text field value is invalid, when child at `{{index}}` is missing the required `_key` property */
  'inputs.portable-text.invalid-value.missing-key.description':
    'Block bei Index <code>{{index}}</code> fehlt die erforderliche Eigenschaft <code>_key</code>.',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` has a missing or invalid `children` property */
  'inputs.portable-text.invalid-value.missing-or-invalid-children.action': 'Block entfernen',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` has a missing or invalid `children` property */
  'inputs.portable-text.invalid-value.missing-or-invalid-children.description':
    'Textblock mit dem Schlüssel <code>{{key}}</code> hat eine ungültige oder fehlende `children` Eigenschaft.',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` has a missing or invalid `markDefs` property */
  'inputs.portable-text.invalid-value.missing-or-invalid-markdefs.action': 'Eigenschaft hinzufügen',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` has a missing or invalid `markDefs` property */
  'inputs.portable-text.invalid-value.missing-or-invalid-markdefs.description':
    'Textblock mit dem Schlüssel <code>{{key}}</code> hat eine ungültige oder fehlende `markDefs` Eigenschaft.',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` is missing a `_type` property  */
  'inputs.portable-text.invalid-value.missing-type.action': 'Block entfernen',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` is missing a `_type` property  */
  'inputs.portable-text.invalid-value.missing-type.description':
    'Block mit Schlüssel <code>{{key}}</code> fehlt ein Typname.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` contains a non-object child at index `{{index}}` */
  'inputs.portable-text.invalid-value.non-object-child.action': 'Element entfernen',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` contains a non-object child at index `{{index}}` */
  'inputs.portable-text.invalid-value.non-object-child.description':
    'Kind am Index <code>{{index}}</code> des Blocks mit dem Schlüssel <code>{{key}}</code> ist kein Objekt.',
  /** Action presented when the Portable Text field value is invalid, when the Portable Text field is not an array, or the array is empty */
  'inputs.portable-text.invalid-value.not-an-array.action': 'Wert entfernen',
  /** Text explaining that the Portable Text field value is invalid, when the Portable Text field is not an array, or the array is empty */
  'inputs.portable-text.invalid-value.not-an-array.description':
    'Der Wert muss ein Array von Portable Text-Blöcken oder undefiniert sein.',
  /** Action presented when the Portable Text field value is invalid, when child at `{{index}}` is not an object */
  'inputs.portable-text.invalid-value.not-an-object.action': 'Element entfernen',
  /** Text explaining that the Portable Text field value is invalid, when child at `{{index}}` is not an object */
  'inputs.portable-text.invalid-value.not-an-object.description':
    'Element bei <code>{{index}}</code> ist kein Objekt.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` contains marks (`{{orphanedMarks}}`) that are not supported by the current schema */
  'inputs.portable-text.invalid-value.orphaned-marks.action':
    'Nicht zugelassene Markierungen entfernen',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` contains marks (`{{orphanedMarks}}`) that are not supported by the current schema */
  'inputs.portable-text.invalid-value.orphaned-marks.description':
    'Textblock mit dem Schlüssel <code>{{key}}</code> enthält Markierungen <code>({{orphanedMarks, list}})</code>, die vom Schema nicht zugelassen sind.',
  /** Title for the alert indicating that the Portable Text field has an invalid value */
  'inputs.portable-text.invalid-value.title': 'Ungültiger Portable Text-Wert',
  /** Title of "bulleted" list type */
  'inputs.portable-text.list-type.bullet': 'Aufzählungsliste',
  /** Title of numbered list type */
  'inputs.portable-text.list-type.number': 'Nummerierte Liste',
  /** Title of the "h1" block style */
  'inputs.portable-text.style.h1': 'Überschrift 1',
  /** Title of the "h2" block style */
  'inputs.portable-text.style.h2': 'Überschrift 2',
  /** Title of the "h3" block style */
  'inputs.portable-text.style.h3': 'Überschrift 3',
  /** Title of the "h4" block style */
  'inputs.portable-text.style.h4': 'Überschrift 4',
  /** Title of the "h5" block style */
  'inputs.portable-text.style.h5': 'Überschrift 5',
  /** Title of the "h6" block style */
  'inputs.portable-text.style.h6': 'Überschrift 6',
  /** Title shown when multiple blocks of varying styles is selected */
  'inputs.portable-text.style.multiple': 'Mehrere',
  /** Title of fallback when no style is given for a block */
  'inputs.portable-text.style.none': 'Kein Stil',
  /** Title of the "normal" block style */
  'inputs.portable-text.style.normal': 'Normal',
  /** Title of the "quote" block style */
  'inputs.portable-text.style.quote': 'Zitat',
  /** Label for the table lane that appends a column */
  'inputs.portable-text.table.add-column': 'Spalte am Ende hinzufügen',
  /** Label for the table lane that appends a row */
  'inputs.portable-text.table.add-row': 'Zeile am Ende hinzufügen',
  /** Aria label for a table column's drag/select handle */
  'inputs.portable-text.table.column-handle': 'Spalten-Handle',
  /** Label for the trash chip that deletes the selected column */
  'inputs.portable-text.table.delete-column': 'Spalte löschen',
  /** Label for the trash chip that deletes the selected row */
  'inputs.portable-text.table.delete-row': 'Zeile löschen',
  /** Label for the table menu item that deletes the table */
  'inputs.portable-text.table.delete-table': 'Tabelle löschen',
  /** Label for the table menu's header row toggle */
  'inputs.portable-text.table.header-row': 'Kopfzeile',
  /** Aria label for the dots that insert a row or column at a boundary */
  'inputs.portable-text.table.insert-here': 'Hier einfügen',
  /** Aria label for the table menu button */
  'inputs.portable-text.table.menu-aria-label': 'Tabellenoptionen',
  /** Aria label for a table row's drag/select handle */
  'inputs.portable-text.table.row-handle': 'Zeilen-Handle',
  /** Label for the table menu item that selects the whole table */
  'inputs.portable-text.table.select-table': 'Tabelle auswählen',
  /** Tooltip on text whose annotation type is not defined in the schema */
  'inputs.portable-text.unknown-value.annotation': 'Annotation nicht im Schema definiert: {{name}}',
  /** Tooltip on a block whose list type is not defined in the schema */
  'inputs.portable-text.unknown-value.list-item': 'Listentyp nicht im Schema definiert: {{name}}',
  /** Tooltip on text carrying a mark that is not defined in the schema */
  'inputs.portable-text.unknown-value.mark': 'Auszeichnung nicht im Schema definiert: {{name}}',
  /** Tooltip on a block whose style is not defined in the schema */
  'inputs.portable-text.unknown-value.style': 'Stil nicht im Schema definiert: {{name}}',
  /** Label for action to clear the current value of the reference field */
  'inputs.reference.action.clear': 'Löschen',
  /** Label for action to copy the current item (used within arrays) */
  'inputs.reference.action.copy': 'Kopieren',
  /** Label for action to create a new document from the reference input */
  'inputs.reference.action.create-new-document': 'Neu erstellen',
  /** Label for action to create a new document from the reference input, when there are multiple templates or document types to choose from */
  'inputs.reference.action.create-new-document-select': 'Neu erstellen…',
  /** Label for action to duplicate the current item to a new item (used within arrays) */
  'inputs.reference.action.duplicate': 'Duplizieren',
  /** Label for action that opens the referenced document in a new tab */
  'inputs.reference.action.open-in-new-tab': 'In neuem Tab öffnen',
  /** Label for action to remove the reference from an array */
  'inputs.reference.action.remove': 'Entfernen',
  /** Label for action to replace the current value of the field */
  'inputs.reference.action.replace': 'Ersetzen',
  /** Label for action to cancel a previously initiated replace action  */
  'inputs.reference.action.replace-cancel': 'Ersetzen abbrechen',
  /** The cross-dataset reference field currently has a reference, but the feature has been disabled since it was created. This explains what can/cannot be done in its current state. */
  'inputs.reference.cross-dataset.feature-disabled-actions':
    'Sie können die bestehende Referenz dieses Feldes noch löschen, aber es kann nicht in ein anderes Dokument geändert werden, solange die Funktion deaktiviert ist.',
  /** A cross-dataset reference field exists but the feature has been disabled. A <DocumentationLink> component is available. */
  'inputs.reference.cross-dataset.feature-disabled-description':
    'Diese Funktion wurde deaktiviert. Lesen Sie, wie sie in <DocumentationLink>der Dokumentation</DocumentationLink> aktiviert werden kann.',
  /** Title for a warning telling the user that the current project does not have the "cross dataset references" feature */
  'inputs.reference.cross-dataset.feature-unavailable-title':
    'Nicht verfügbare Funktion: Querdatensatz-Referenz',
  /** The cross-dataset reference points to a document with an invalid type  */
  'inputs.reference.cross-dataset.invalid-type':
    'Das referenzierte Dokument hat einen ungültigen Typ ({{typeName}}) <JsonValue/>',
  /** The referenced document will open in a new tab (due to external studio) */
  'inputs.reference.document-opens-in-new-tab': 'Dieses Dokument wird in einem neuen Tab geöffnet',
  /** Error title for when the document is unavailable (for any possible reason) */
  'inputs.reference.error.document-unavailable-title': 'Dokument nicht verfügbar',
  /** Error title for when the referenced document failed to be loaded */
  'inputs.reference.error.failed-to-load-document-title':
    'Referenziertes Dokument konnte nicht geladen werden',
  /** Error title for when the reference search returned a document that is not an allowed type for the field */
  'inputs.reference.error.invalid-search-result-type-title':
    'Die Suche ergab einen Typ, der für diese Referenz nicht gültig ist: "{{returnedType}}"',
  /** Error description for when the document referenced is not one of the types declared as allowed target types in schema */
  'inputs.reference.error.invalid-type-description':
    'Das referenzierte Dokument (<code>{{documentId}}</code>) ist vom Typ <code>{{actualType}}</code>. Laut Schema dürfen referenzierte Dokumente nur vom Typ <AllowedTypes /> sein.',
  /** Error title for when the document referenced is not one of the types declared as allowed target types in schema */
  'inputs.reference.error.invalid-type-title': 'Dokument eines ungültigen Typs',
  /** Error description for when the user does not have permissions to read the referenced document */
  'inputs.reference.error.missing-read-permissions-description':
    'Das referenzierte Dokument konnte aufgrund unzureichender Berechtigungen nicht zugegriffen werden',
  /** Error title for when the user does not have permissions to read the referenced document */
  'inputs.reference.error.missing-read-permissions-title': 'Unzureichende Berechtigungen',
  /** Error description for when the current reference value points to a document that does not exist (on weak references) */
  'inputs.reference.error.nonexistent-document-description':
    'Das referenzierte Dokument existiert nicht (ID: <code>{{documentId}}</code>). Sie können entweder die Referenz entfernen oder sie durch ein anderes Dokument ersetzen.',
  /** Error title for when the current reference value points to a document that does not exist (on weak references) */
  'inputs.reference.error.nonexistent-document-title': 'Nicht gefunden',
  /** Label for button that clears the reference when it points to a document that does not exist (on weak references) */
  'inputs.reference.error.nonexistent-document.clear-button-label': 'Löschen',
  /** Error title for when the search for a reference failed. Note that the message sent by the backend may not be localized. */
  'inputs.reference.error.search-failed-title': 'Referenzsuche fehlgeschlagen',
  /** Label for when the GDR points to an invalid type  */
  'inputs.reference.global.invalid-type':
    'Das referenzierte Dokument hat einen ungültigen Typ ({{typeName}})',
  /** Alternative text for the image shown in cross-dataset reference input */
  'inputs.reference.image-preview-alt-text': 'Bildvorschau des referenzierten Dokuments',
  /** Description for alert shown when a reference in a live-edit document is marked as being weak, the referenced document exists, AND the reference is supposed to be have been strengthened on publish */
  'inputs.reference.incomplete-reference.finalize-action-description':
    '<strong>{{referencedDocument}}</strong> ist veröffentlicht und diese Referenz sollte jetzt abgeschlossen werden.',
  /** Title for alert shown when a reference in a live-edit document is marked as being weak, the referenced document exists, AND the reference is supposed to be have been strengthened on publish */
  'inputs.reference.incomplete-reference.finalize-action-title': 'Referenz abschließen',
  /** Description for alert shown when a reference in a live-edit document points to a document that exists and has been published, but the reference is still marked as weak */
  'inputs.reference.incomplete-reference.strengthen-action-description':
    '<strong>{{referencedDocument}}</strong> ist veröffentlicht und diese Referenz sollte jetzt in eine starke Referenz umgewandelt werden.',
  /** Title for alert shown when a reference in a live-edit document points to a document that exists and has been published, but the reference is still marked as weak */
  'inputs.reference.incomplete-reference.strengthen-action-title': 'In starke Referenz umwandeln',
  /** Label for button that triggers the action that strengthen a reference */
  'inputs.reference.incomplete-reference.strengthen-button-label': 'In starke Referenz umwandeln',
  /** Label for button that triggers a retry attempt for reference metadata  */
  'inputs.reference.metadata-error.retry-button-label': 'Erneut versuchen',
  /** Title for alert shown when reference metadata fails to be loaded */
  'inputs.reference.metadata-error.title': 'Referenzmetadaten können nicht geladen werden',
  /** Message shown when no documents were found that matched the given search string */
  'inputs.reference.no-results-for-query': 'Keine Ergebnisse für <strong>„{{searchTerm}}“</strong>',
  /** Text for tooltip showing when a document was edited, using relative time (eg "how long ago was it edited?") */
  'inputs.reference.preview.edited-at-time': 'Bearbeitet <RelativeTime/>',
  /** Accessibility label for icon indicating that document does _not_ have any unpublished changes */
  'inputs.reference.preview.has-no-unpublished-changes-aria-label':
    'Keine unveröffentlichten Bearbeitungen',
  /** Accessibility label for icon indicating that document has unpublished changes */
  'inputs.reference.preview.has-unpublished-changes-aria-label': 'Bearbeitet',
  /** Accessibility label for icon indicating that document does _not_ have a published version */
  'inputs.reference.preview.is-not-published-aria-label': 'Nicht veröffentlicht',
  /** Accessibility label for icon indicating that document has a published version */
  'inputs.reference.preview.is-published-aria-label': 'Veröffentlicht',
  /** Text for tooltip indicating that a document has no unpublished edits */
  'inputs.reference.preview.no-unpublished-edits': 'Keine unveröffentlichten Bearbeitungen',
  /** Text for tooltip indicating that a document has not yet been published */
  'inputs.reference.preview.not-published': 'Nicht veröffentlicht',
  /** Text for tooltip showing when a document was published, using relative time (eg "how long ago was it published?") */
  'inputs.reference.preview.published-at-time': 'Veröffentlicht <RelativeTime/>',
  /** The referenced document no longer exist and might have been deleted (for weak references) */
  'inputs.reference.referenced-document-does-not-exist':
    'Das referenzierte Dokument existiert nicht mehr und könnte gelöscht worden sein (Dokumenten-ID: <code>{{documentId}}</code>).',
  /** The referenced document could not be displayed to the user because of insufficient permissions */
  'inputs.reference.referenced-document-insufficient-permissions':
    'Das referenzierte Dokument konnte aufgrund unzureichender Berechtigungen nicht zugegriffen werden',
  /** Label for when the reference input is resolving the initial value for an item */
  'inputs.reference.resolving-initial-value': 'Anfänglichen Wert auflösen…',
  /** Placeholder shown in a reference input with no current value */
  'inputs.reference.search-placeholder': 'Zum Suchen tippen',
  /** Explanation of the consequences of leaving the reference as strong instead of weak */
  'inputs.reference.strength-mismatch.is-strong-consquences':
    'Es wird nicht möglich sein, das referenzierte Dokument zu löschen, ohne zuerst diese Referenz zu entfernen oder sie in eine schwache umzuwandeln.',
  /** Description for alert shown when a reference is supposed to be weak, but the actual value is strong */
  'inputs.reference.strength-mismatch.is-strong-description':
    'Diese Referenz ist <em>stark</em>, sollte laut aktuellem Schema jedoch <em>schwach</em> sein.',
  /** Explanation of the consequences of leaving the reference as weak instead of strong */
  'inputs.reference.strength-mismatch.is-weak-consquences':
    'Dies ermöglicht es, das referenzierte Dokument zu löschen, ohne zuerst diese Referenz zu löschen, was dazu führt, dass dieses Feld auf ein nicht vorhandenes Dokument verweist.',
  /** Description for alert shown when a reference is supposed to be strong, but the actual value is weak */
  'inputs.reference.strength-mismatch.is-weak-description':
    'Diese Referenz ist <em>schwach</em>, sollte laut aktuellem Schema jedoch <em>stark</em> sein.',
  /** Label for button that triggers the action that strengthens a reference on strength mismatch */
  'inputs.reference.strength-mismatch.strengthen-button-label': 'In starke Referenz umwandeln',
  /** Title for alert shown when a reference is supposed to be weak/strong, but the actual value is the opposite of what it is supposed to be */
  'inputs.reference.strength-mismatch.title': 'Unstimmigkeit der Referenzstärke',
  /** Label for button that triggers the action that weakens a reference on strength mismatch */
  'inputs.reference.strength-mismatch.weaken-button-label': 'In schwache Referenz umwandeln',
  /** Label for action to clear the current value of the select field */
  'inputs.select.action.clear': 'Löschen',
  /** Action message for generating the slug */
  'inputs.slug.action.generate': 'Generieren',
  /** Loading message for when the input is actively generating a slug */
  'inputs.slug.action.generating': 'Generiere…',
  /** Error message for when the source to generate a slug from is missing */
  'inputs.slug.error.missing-source':
    'Quelle fehlt. Überprüfen Sie die Quelle des Typs {{schemaType}} im Schema',
  /** Placeholder for an empty tag input */
  'inputs.tags.placeholder': 'Tag eingeben und ENTER drücken…',
  /** Placeholder for an empty tag input on touch devices */
  'inputs.tags.placeholder_touch': 'Tag eingeben…',
  /** Convert to `{{targetType}}` */
  'inputs.untyped-value.convert-button.text': 'Konvertieren zu <code>{{targetType}}</code>',
  /** Encountered an object value without a <code>_type</code> property. */
  'inputs.untyped-value.description':
    'Ein Objektwert ohne <code>_type</code> Eigenschaft wurde festgestellt.',
  /** Either remove the <code>name</code> property of the object declaration, or set <code>_type</code> property on items. */
  'inputs.untyped-value.details.description':
    'Entfernen Sie entweder die <code>name</code> Eigenschaft der Objektdeklaration oder setzen Sie die <code>_type</code> Eigenschaft bei den Elementen.',
  /** Current value (<code>object</code>): */
  'inputs.untyped-value.details.json-dump-prefix': 'Aktueller Wert (<code>object</code>):',
  /** The following types are valid here according to schema: */
  'inputs.untyped-value.details.multi-type-description':
    'Folgende Typen sind hier laut Schema gültig:',
  /** Developer info */
  'inputs.untyped-value.details.title': 'Entwicklerinfo',
  /** Property value missing <code>_type</code> */
  'inputs.untyped-value.title': 'Eigenschaftswert fehlt <code>_type</code>',
  /** Unset value */
  'inputs.untyped-value.unset-item-button.text': 'Wert entfernen',
  /** Select video */
  'inputs.video.select-dialog.title': 'Video für „{{targetTitle}}“ auswählen',

  /** The fallback explanation if no context is provided */
  'insufficient-permissions-message.not-authorized-explanation':
    'Sie haben keine Berechtigung, um auf dieses Feature zuzugreifen.',
  /** The explanation when unable to create any document at all */
  'insufficient-permissions-message.not-authorized-explanation_create-any-document':
    'Sie haben keine Berechtigung, ein Dokument zu erstellen.',
  /** The explanation when unable to create a particular document */
  'insufficient-permissions-message.not-authorized-explanation_create-document':
    'Sie haben keine Berechtigung, dieses Dokument zu erstellen.',
  /** The explanation when unable to create a particular type of document */
  'insufficient-permissions-message.not-authorized-explanation_create-document-type':
    'Sie haben keine Berechtigung, diese Art von Dokument zu erstellen.',
  /** The explanation when unable to create a new reference in a document */
  'insufficient-permissions-message.not-authorized-explanation_create-new-reference':
    'Sie haben keine Berechtigung, eine neue Referenz zu erstellen.',
  /** The explanation when unable to delete a particular document */
  'insufficient-permissions-message.not-authorized-explanation_delete-document':
    'Sie haben keine Berechtigung, dieses Dokument zu löschen.',
  /** The explanation when unable to delete a schedule on scheduled publishing */
  'insufficient-permissions-message.not-authorized-explanation_delete-schedules':
    'Sie haben keine Berechtigung, Zeitpläne zu löschen.',
  /** The explanation when unable to discard changes in a particular document */
  'insufficient-permissions-message.not-authorized-explanation_discard-changes':
    'Sie haben keine Berechtigung, Änderungen an diesem Dokument zu verwerfen.',
  /** The explanation when unable to duplicate a particular document */
  'insufficient-permissions-message.not-authorized-explanation_duplicate-document':
    'Sie haben keine Berechtigung, dieses Dokument zu duplizieren.',
  /** The explanation when unable to edit a schedule on scheduled publishing */
  'insufficient-permissions-message.not-authorized-explanation_edit-schedules':
    'Sie haben keine Berechtigung, Zeitpläne zu bearbeiten.',
  /** The explanation when unable to execute a schedule on scheduled publishing */
  'insufficient-permissions-message.not-authorized-explanation_execute-schedules':
    'Sie haben keine Berechtigung, Zeitpläne auszuführen.',
  /** The explanation when unable to publish a particular document */
  'insufficient-permissions-message.not-authorized-explanation_publish-document':
    'Sie haben keine Berechtigung, dieses Dokument zu veröffentlichen.',
  /** The explanation when unable to unpublish a particular document */
  'insufficient-permissions-message.not-authorized-explanation_unpublish-document':
    'Sie haben keine Berechtigung, die Veröffentlichung dieses Dokuments rückgängig zu machen.',
  /** Appears after the not-authorized message. Lists the current roles. */
  'insufficient-permissions-message.roles': 'Ihre Rollen: <Roles/>',
  /** The title for the insufficient permissions message component */
  'insufficient-permissions-message.title': 'Unzureichende Berechtigungen',

  /** Body of the logged-out banner shown above the login form for an unknown reason */
  'login.logged-out.generic':
    'Ihre Sitzung ist nicht mehr gültig. Bitte melden Sie sich erneut an.',
  /** Body of the logged-out banner shown above the login form when the session expired */
  'login.logged-out.session-expired':
    'Ihre Sitzung ist abgelaufen. Bitte melden Sie sich erneut an.',
  /** Title of the banner shown above the login form after the studio logs the user out */
  'login.logged-out.title': 'Sie wurden abgemeldet',
  /** Shown above the authorization server's reason when it refused the sign-in */
  'login.oauth.authorization-failed': 'Anmeldung nicht möglich',
  /** Reference below the reason the sign-in was refused, with the OAuth error code the authorization server returned (eg `invalid_target`) */
  'login.oauth.error-code': 'Fehlercode: {{code}}',
  /** Shown in place of the authorization server's reason when it refused to sign in to the workspace's project (`invalid_target`) */
  'login.oauth.invalid-target-hint':
    'Dieses Konto hat keinen Zugriff auf dieses Projekt, oder das Projekt erlaubt keine Anmeldung über dieses Studio. Melde dich mit einem anderen Konto an oder wende dich an den Administrator deines Projekts.',
  /** Button on the login screen of a Studio that signs in with OAuth */
  'login.oauth.sign-in': 'Mit Sanity anmelden',
  /** Shown above the reason when the Studio could not start signing in with OAuth */
  'login.oauth.sign-in-failed': 'Anmeldung konnte nicht gestartet werden',
  /** Heading on the login screen of a Studio that signs in with OAuth */
  'login.oauth.title': 'Melde dich an, um fortzufahren',

  /** Unexpected error: `{{error}}` */
  'member-field-error.unexpected-error': 'Unerwarteter Fehler: {{error}}',

  /** Message shown in the releases and variants menus when the filter matches nothing. `{{filter}}` is the query. */
  'navbar.filter.no-matches': 'Keine Treffer für "{{filter}}"',
  /** Default option label when no variant is selected. */
  'navbar.variant.default': 'Standard',
  /** Placeholder for the variant filter input in the dropdown. */
  'navbar.variant.filter-placeholder': 'Variantendefinitionen durchsuchen…',
  /** New audience option label for the menu item dropdown in the variants selection menu. */
  'navbar.variant.menu.new-audience': 'Neue Zielgruppe',
  /** View all option label for the menu item dropdown in the variants selection menu. */
  'navbar.variant.menu.view-all': 'Alle Variantendefinitionen anzeigen',
  /** Tooltip for the link that opens an audience's page from the variants selection menu. */
  'navbar.variant.menu.view-variant': 'Zielgruppe anzeigen',
  /** Accessible label for the link that opens an audience's page from the variants selection menu. */
  'navbar.variant.menu.view-variant-aria-label': 'Zielgruppe {{title}} anzeigen',

  /** Text shown in warning when browser is using HTTP1 to communicate with the Sanity API */
  'network-check.slow-protocol-warning.description':
    'Ihr Browser verwendet ein veraltetes HTTP-Protokoll, um mit Sanity zu kommunizieren. Dies kann zu erheblich verschlechterter Leistung führen.',
  /** Text for link that takes the user to the Sanity documentation to learn more about the HTTP1 issue */
  'network-check.slow-protocol-warning.learn-more-button.text': 'Mehr erfahren',
  /** Tooltip for the link that takes the user to the Sanity documentation about the HTTP1 issue */
  'network-check.slow-protocol-warning.learn-more-button.tooltip':
    'Öffnet die Sanity-Dokumentation in einem neuen Tab',
  /** Text for link that takes the user to the Sanity documentation to learn more about the HTTP1 issue */
  'network-check.slow-protocol-warning.snooze-button.text': 'Für diese Sitzung nicht mehr anzeigen',
  /** Title text for the warning dialog when browser is using HTTP1 to communicate with the Sanity API */
  'network-check.slow-protocol-warning.title': 'Sie haben Ihre Bremsen angezogen',

  /** Button label for "Create new document" button */
  'new-document.button': 'Erstellen',
  /**
   * Tooltip message displayed when hovering/activating the "Create new document" action,
   * when there are templates/types available for creation
   */
  'new-document.create-new-document-label': 'Neues Dokument…',
  /** Placeholder for the "filter" input within the new document menu */
  'new-document.filter-placeholder': 'Filter',
  /** Loading indicator text within the new document menu */
  'new-document.loading': 'Lädt…',
  /** Accessibility label for the list displaying options in the new document menu */
  'new-document.new-document-aria-label': 'Neues Dokument',
  /** Message for when there are no document type options in the new document menu */
  'new-document.no-document-types-found': 'Keine Dokumenttypen gefunden',
  /**
   * Tooltip message displayed when hovering/activating the "Create new document" action,
   * when there are no templates/types to create from
   */
  'new-document.no-document-types-label': 'Keine Dokumenttypen',
  /** Message for when no results are found for a specific search query in the new document menu */
  'new-document.no-results': 'Keine Ergebnisse für <strong>{{searchQuery}}</strong>',
  /** Aria label for the button that opens the "Create new document" popover/dialog */
  'new-document.open-dialog-aria-label': 'Neues Dokument erstellen',
  /** Title for "Create new document" dialog */
  'new-document.title': 'Neues Dokument erstellen',

  /** @deprecated Label for button that will make the browser reload when users' studio version is out-of-date */
  'package-version.new-package-available.reload-button': 'Neu laden',
  /** @deprecated Title of the alert for studio users when packages in their studio are out-of-date */
  'package-version.new-package-available.title': 'Sanity Studio kann aktualisiert werden!',

  /** Accessible name and tooltip for the button that clears the selected global perspective */
  'perspective.action.clear': 'Auswahl aufheben',

  /** Label for action to invite members to the current studio project */
  'presence.action.manage-members': 'Mitglieder verwalten',
  /** Accessibility label for presence menu button */
  'presence.aria-label': 'Wer ist hier',
  /** Message description for when no one else is currently present */
  'presence.no-one-else-description':
    'Lade Personen in das Projekt ein, um ihren Online-Status zu sehen.',
  /** Message title for when no one else is currently present */
  'presence.no-one-else-title': 'Niemand sonst ist hier',
  /** Message for when a user is not in a document (displayed in the global presence menu) */
  'presence.not-in-a-document': 'Nicht in einem Dokument',
  /** Tooltip content text for presence menu button */
  'presence.tooltip-content': 'Wer ist hier',
  /** Tooltip text for document previews when one user is editing the document in a release */
  'presence.tooltip.one':
    '{{displayName}} bearbeitet dieses Dokument gerade im Release "{{releaseTitle}}"',
  /** Tooltip text for document previews when one user is editing a published or draft document */
  'presence.tooltip.one-without-release': '{{displayName}} bearbeitet dieses Dokument gerade',
  /** Tooltip text for document previews when multiple users are editing the document */
  'presence.tooltip.other': undefined, // '{{count}} people are editing this document right now'
  /** Release title used in the document preview presence tooltip when the release has no title */
  'presence.tooltip.untitled-release': 'Ohne Titel',

  /** Fallback title shown when a preview does not provide a title */
  'preview.default.title-fallback': 'Ohne Titel',
  /** Fallback preview value for types that have "no value" (eg null, undefined) */
  'preview.fallback.no-value': '(kein Wert)',
  /** Alternative text for image being shown while image is being uploaded, in previews */
  'preview.image.file-is-being-uploaded.alt-text': 'Das Bild wird gerade hochgeladen',

  /** Compact relative time in the past, in days, eg "3 days ago" (singular) */
  'relative-time.compact.days-ago_one': 'vor {{count}} Tag',
  /** Compact relative time in the past, in days, eg "3 days ago" (plural) */
  'relative-time.compact.days-ago_other': 'vor {{count}} Tagen',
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
  'relative-time.just-now': 'gerade eben',

  /** Action message to add document to new release */
  'release.action.add-to-new-release': 'Zum Release hinzufügen',
  /** Action message to add document to release */
  'release.action.add-to-release': 'Zu {{title}} hinzufügen',
  /** Tooltip message for document that is already added to release */
  'release.action.already-exists-in-release': 'Dokument existiert bereits in der Veröffentlichung',
  /** Action message for when document is already in release  */
  'release.action.already-in-release': 'Bereits im Release {{title}}',
  /** Action message for when you click to view all versions you can copy the current document to */
  'release.action.copy-to': 'Version kopieren zu',
  /** Action message for creating new releases */
  'release.action.create-new': 'Neues Release',
  /** Description for toast when version creation failed */
  'release.action.create-version.failure': 'Versionserstellung fehlgeschlagen',
  /** Action message for deleting a scheduled publish */
  'release.action.delete-schedule': 'Zeitplan löschen',
  /** Action message for when document is already in release  */
  'release.action.discard-version': 'Version verwerfen',
  /** Description for toast when version discarding failed */
  'release.action.discard-version.failure': 'Version konnte nicht verworfen werden',
  /** Tooltip/label for the action that opens the release edit dialog on the detail page */
  'release.action.edit-details': 'Details bearbeiten',
  /** Action message for editing the schedule of a scheduled publish */
  'release.action.edit-schedule': 'Zeitplan bearbeiten',
  /** Action message for when a new release is created off an existing version, draft or published document */
  'release.action.new-release': 'Neues Release',
  /** Explanation provided when releases can't be created because the workspace release limit has been reached */
  'release.action.new-release.limit-reached': undefined, // 'This workspace is limited to {{count}} release'
  'release.action.new-release.limit-reached_other':
    'Dieser Arbeitsbereich ist auf {{count}} Veröffentlichungen begrenzt',
  /** Action message for pausing a scheduled draft so it can be edited */
  'release.action.pause-to-edit': 'Zum Bearbeiten pausieren',
  /** Tooltip message for not having permissions for creating new releases */
  'release.action.permission.error': 'Sie haben keine Berechtigung, diese Aktion auszuführen',
  /** Action message for running a scheduled draft immediately */
  'release.action.publish-now': 'Jetzt veröffentlichen',
  /** Error message description for when a version is reverted from being unpublished */
  'release.action.revert-unpublish-version.failure.description':
    'Bitte versuchen Sie es erneut oder überprüfen Sie Ihre Verbindung. Das Dokument wird bei der Veröffentlichung weiterhin nicht veröffentlicht.',
  /** Error message title for when a version is reverted from being unpublished */
  'release.action.revert-unpublish-version.failure.title':
    'Das Zurücksetzen von der Einstellung, bei Veröffentlichung nicht zu veröffentlichen, ist fehlgeschlagen.',
  /** Action message description for when a version is reverted from being unpublished */
  'release.action.revert-unpublish-version.success.description':
    'Sie können diese Version jetzt bearbeiten.',
  /** Action message title for when a version is reverted from being unpublished */
  'release.action.revert-unpublish-version.success.title':
    'Erfolgreich von der Einstellung zurückgesetzt, bei Veröffentlichung nicht zu veröffentlichen.',
  /** Action message for scheduling a paused draft */
  'release.action.schedule-publish': 'Veröffentlichung planen',
  /** Error message for when a version is set to be unpublished */
  'release.action.unpublish-version.failure':
    'Fehler beim Einstellen der Version als unveröffentlicht im Release',
  /** Action message for when a version is set to be unpublished successfully */
  'release.action.unpublish-version.success':
    'Erfolgreich eingestellt, dass <strong>{{title}}</strong> im Release als unveröffentlicht gilt',
  /** Action message for when the view release is pressed */
  'release.action.view-release': 'Release ansehen',
  /** Action message for when the view scheduled drafts is pressed */
  'release.action.view-scheduled-drafts': 'Geplante Entwürfe anzeigen',
  /** Label for banner when release is scheduled */
  'release.banner.scheduled-for-publishing-on': 'Geplant zur Veröffentlichung am {{date}}',
  /** Label for button to show other variants in the document perspective list */
  'release.chip.button.other-variants_one': '+{{count}} Variante',
  /** Label for button to show other variants in the document perspective list */
  'release.chip.button.other-variants_other': '+{{count}} Varianten',
  /** Label for button to show other versions in the document perspective list*/
  'release.chip.button.other-versions_one': '+{{count}} Version',
  /** Label for button to show other versions in the document perspective list */
  'release.chip.button.other-versions_other': '+{{count}} Versionen',
  /** Label for Draft chip in document header */
  'release.chip.draft': 'Entwurf',
  /** Label for Draft chip in global header */
  'release.chip.global.drafts': 'Entwürfe',
  /** Label for Published chip in document header */
  'release.chip.published': 'Veröffentlicht',
  /** Label for tooltip in chip when document is in an archived release */
  'release.chip.tooltip.archived':
    'Diese Veröffentlichung ist archiviert und kann nicht bearbeitet werden.',
  /** Label for tooltip in chip with the created date */
  'release.chip.tooltip.created-date': 'Erstellt am {{date}}',
  /** Label for tooltip in draft chip when it's a live edit document */
  'release.chip.tooltip.draft-disabled.live-edit':
    'Dieses Dokument befindet sich im Live-Bearbeitungsmodus, Entwürfe sind deaktiviert',
  /** Label for tooltip in chip with the lasted edited date */
  'release.chip.tooltip.edited-date': 'Bearbeitet am {{date}}',
  /** Label for tooltip in chip when document is intended for a future release that hasn't been scheduled */
  'release.chip.tooltip.intended-for-date': 'Geplant für {{date}}',
  /** Label for tooltip in chip when there is no recent draft edits */
  'release.chip.tooltip.no-edits': 'Keine Bearbeitungen',
  /** Label for tooltip in chip when document isn't published */
  'release.chip.tooltip.not-published': 'Nicht veröffentlicht',
  'release.chip.tooltip.other-variants_one': 'Eine Variante',
  'release.chip.tooltip.other-variants_other': '{{count}} Varianten',
  'release.chip.tooltip.other-versions_one':
    'Eine zusätzliche Version außerhalb von Veröffentlichungen',
  'release.chip.tooltip.other-versions_other':
    '{{count}} zusätzliche Versionen außerhalb von Veröffentlichungen',
  /** Label for tooltip in chip with the published date */
  'release.chip.tooltip.published-date': 'Veröffentlicht am {{date}}',
  /** Label for tooltip in chip when document is in a release that has been scheduled */
  'release.chip.tooltip.scheduled-for-date': 'Geplant für {{date}}',
  /** Label for tooltip in scheduled chip without a known date */
  'release.chip.tooltip.unknown-date': 'Unbekanntes Datum',
  /** Label for tooltip on deleted release */
  'release.deleted-tooltip': 'Dieses Release wurde gelöscht',
  /** Title for copying version to a new release dialog */
  'release.dialog.copy-to-release.title': 'Version in neues Release kopieren',
  /** Title for action create a release */
  'release.dialog.create.confirm': 'Veröffentlichung erstellen',
  /** Title for creating releases dialog */
  'release.dialog.create.title': 'Neues Release',
  /** Body text when deleting scheduled draft and draft is already up to date */
  'release.dialog.delete-schedule-draft.body-already-current':
    'Diesen geplanten Entwurf löschen? Ihr Entwurf ist bereits auf dem neuesten Stand.',
  /** Body text when deleting scheduled draft and changes will be saved to draft */
  'release.dialog.delete-schedule-draft.body-will-save-to-draft':
    'Diesen geplanten Entwurf löschen? Ihre Änderungen werden im Entwurf gespeichert.',
  /** Body text when deleting scheduled draft with checkbox shown for user choice */
  'release.dialog.delete-schedule-draft.body-with-choice': 'Diesen geplanten Entwurf löschen?',
  /** Confirm button text for deleting a scheduled draft */
  'release.dialog.delete-schedule-draft.confirm': 'Ja, Zeitplan löschen',
  /** Checkbox label for copying scheduled draft to draft before deletion */
  'release.dialog.delete-schedule-draft.copy-checkbox':
    'Meine geplanten Änderungen behalten, indem sie in den Entwurf kopiert werden (empfohlen)',
  /** Explanation text shown when scheduled draft has different changes than current draft */
  'release.dialog.delete-schedule-draft.different-changes-explanation':
    'Ihr geplanter Entwurf weist andere Änderungen auf als Ihr aktueller Entwurf.',
  /** Header for the dialog confirming deletion of a scheduled draft */
  'release.dialog.delete-schedule-draft.header': 'Geplanten Entwurf löschen',
  /** Explanation text shown when the current draft could not be read */
  'release.dialog.delete-schedule-draft.unresolved-draft-explanation':
    'Ihr aktueller Entwurf konnte nicht geladen werden. Wenn Sie Ihre geplanten Änderungen kopieren, wird er überschrieben.',
  /** Explanation text shown when the scheduled draft could not be read */
  'release.dialog.delete-schedule-draft.unresolved-scheduled-draft-explanation':
    'Ihr geplanter Entwurf konnte nicht geladen werden. Beim Kopieren könnte Ihr Entwurf mit falschem Inhalt überschrieben werden.',
  /** Body text for change schedule dialog */
  'release.dialog.edit-schedule.body':
    'Wählen Sie ein neues Datum und eine neue Uhrzeit für die geplante Veröffentlichung.',
  /** Confirm button text for change schedule dialog */
  'release.dialog.edit-schedule.confirm': 'Zeitplan aktualisieren',
  /** Header for change schedule dialog */
  'release.dialog.edit-schedule.header': 'Zeitplan ändern',
  /** Label for the save action in the edit release dialog */
  'release.dialog.edit.confirm': 'Speichern',
  /** Field label for the release description in the edit release dialog */
  'release.dialog.edit.description-label': 'Beschreibung',
  /** Title for the edit release dialog */
  'release.dialog.edit.title': 'Release bearbeiten',
  /** Field label for the release title in the edit release dialog */
  'release.dialog.edit.title-label': 'Titel',
  /** Body text for the dialog confirming running a scheduled draft immediately */
  'release.dialog.publish-scheduled-draft.body':
    'Sind Sie sicher, dass Sie diesen geplanten Entwurf sofort veröffentlichen möchten?',
  /** Confirm button text for running a scheduled draft immediately */
  'release.dialog.publish-scheduled-draft.confirm': 'Ja, jetzt ausführen',
  /** Header for the dialog confirming running a scheduled draft immediately */
  'release.dialog.publish-scheduled-draft.header': 'Entwurf jetzt veröffentlichen',
  /** Label for description in tooltip to explain release types */
  'release.dialog.tooltip.description':
    'Die geplante Veröffentlichungszeit wird verwendet, um bessere Vorschauen zu erstellen und Hinweise darauf zu geben, ob Dokumente in Konflikt stehen.',
  /** Label for noting that a release time is not final */
  'release.dialog.tooltip.note': 'Sie können es später immer ändern.',
  /** Title for tooltip to explain release time */
  'release.dialog.tooltip.title': 'Ungefähre Zeit der Veröffentlichung',
  /** The placeholder text when the release doesn't have a description */
  'release.form.placeholder-describe-release': 'Beschreiben Sie das Release…',
  /** Tooltip for button to hide release visibility */
  'release.layer.hide': 'Release ausblenden',
  /** Label for the release menu */
  'release.menu.label': 'Veröffentlichungsmenü',
  /** Menu item label for scheduled drafts */
  'release.menu.scheduled-drafts': 'Geplante Entwürfe anzeigen',
  /** Menu item label for scheduled drafts, in the releases menu of a studio with the variants beta */
  'release.menu.scheduled-drafts-variants': 'Geplante Entwürfe anzeigen',
  /** Tooltip for the release menu */
  'release.menu.tooltip': 'Aktionen',
  /** Menu item label for viewing content releases */
  'release.menu.view-releases': 'Inhaltsveröffentlichungen anzeigen',
  /** Menu item label for viewing content releases, in the releases menu of a studio with the variants beta */
  'release.menu.view-releases-variants': 'Content-Releases anzeigen',
  /** Label above a release's title in the navbar perspective chip's tooltip */
  'release.navbar.chip-label.release': 'Release',
  /** Label above "Drafts" or "Published" in the navbar perspective chip's tooltip */
  'release.navbar.chip-label.version': 'Version',
  /** Label for draft perspective in navbar */
  'release.navbar.drafts': 'Entwürfe',
  /** Placeholder for the releases perspective filter. */
  'release.navbar.filter-placeholder': 'Version oder Release finden',
  /** Placeholder for the perspective filter in a studio with content releases off, where the menu lists no releases. */
  'release.navbar.filter-placeholder-no-releases': 'Versionen suchen …',
  /** Placeholder for the releases perspective filter in a studio with the variants beta. */
  'release.navbar.filter-placeholder-variants': 'Versionen und Releases suchen …',
  /** Accessible name for the chevron that opens the releases menu */
  'release.navbar.open-releases': 'Releases öffnen',
  /** Label for published releases in navbar */
  'release.navbar.published': 'Veröffentlicht',
  /** Tooltip for releases navigation in navbar */
  'release.navbar.tooltip': 'Releases',
  /** Accessible label for the link that opens a release's page from the global perspective menu */
  'release.navbar.view-release-aria-label': 'Release {{title}} anzeigen',
  /** The placeholder text when the release doesn't have a title */
  'release.placeholder-untitled-release': 'Unbenanntes Release',
  /** Description for warning that the published schedule time is in the past */
  'release.schedule-dialog.publish-date-in-past-warning':
    'Planen Sie für eine zukünftige Zeit und ein zukünftiges Datum.',
  /** Label for date picker when scheduling a release */
  'release.schedule-dialog.select-publish-date-label': 'Veröffentlichen am',
  /** The toast description that will be shown when the user has a release perspective which is now archived */
  'release.toast.archived-release.description': 'Diese Veröffentlichung wurde losgelöst',
  /** The toast title that will be shown when the user has a release perspective which is now archived */
  'release.toast.archived-release.title': "Das Release '{{title}}' wurde archiviert",
  /** The toast title that will be shown the creating a release fails */
  'release.toast.create-release-error.title': 'Erstellung des Releases fehlgeschlagen',
  /** Error toast for deleting a scheduled draft */
  'release.toast.delete-schedule-draft.error':
    'Fehler beim Löschen des geplanten Entwurfsdokuments <strong>{{title}}</strong>: {{error}}',
  /** Success toast for deleting a scheduled draft */
  'release.toast.delete-schedule-draft.success':
    'Das geplante Entwurfsdokument <strong>{{title}}</strong> wurde gelöscht.',
  /** The toast title shown when saving edits to a release's details fails */
  'release.toast.edit-release-error.title': 'Speichern der Release-Details fehlgeschlagen',
  /** The toast title that will be shown when the user has a release perspective which is now deleted
   * @deprecated – no longer needed
   * */
  'release.toast.not-found-release.title': "Das Release '{{title}}' konnte nicht gefunden werden",
  /** Error toast for pausing a scheduled draft */
  'release.toast.pause-scheduled-draft.error':
    'Fehler beim Anhalten des geplanten Entwurfsdokuments <strong>{{title}}</strong>: {{error}}',
  /** Error toast for running a scheduled publish immediately */
  'release.toast.publish-scheduled-draft.error':
    'Fehler bei der sofortigen Veröffentlichung des geplanten Entwurfsdokuments <strong>{{title}}</strong>: {{error}}',
  /** Success toast for running a scheduled publish immediately */
  'release.toast.publish-scheduled-draft.success':
    'Das geplante Entwurfsdokument <strong>{{title}}</strong> wurde veröffentlicht.',
  /** The toast description that will be shown when the user has a release perspective which is now published */
  'release.toast.published-release.description': 'Diese Veröffentlichung wurde losgelöst',
  /** The toast title that will be shown when the user has a release perspective which is now published */
  'release.toast.published-release.title': "Die Veröffentlichung '{{title}}' wurde veröffentlicht",
  /** The toast title shown when a link selects a release in a studio with content releases off. `{{name}}` is the release id from the link */
  'release.toast.releases-off-perspective.title':
    'Releases sind in diesem Studio deaktiviert, daher wird dieser Link ohne sein Release geöffnet',
  /** Error toast for rescheduling a draft */
  'release.toast.reschedule-scheduled-draft.error':
    'Fehler beim Umplanen des geplanten Entwurfsdokuments <strong>{{title}}</strong>: {{error}}',
  /** Success toast for rescheduling a draft */
  'release.toast.reschedule-scheduled-draft.success':
    'Das geplante Entwurfsdokument <strong>{{title}}</strong> wurde neu geplant.',
  /** Error toast for scheduling a paused draft */
  'release.toast.schedule-publish.error': 'Fehler beim Planen des Entwurfs: {{error}}',
  /** Success toast for scheduling a paused draft */
  'release.toast.schedule-publish.success': 'Entwurf erfolgreich geplant',
  /** The toast title that will be shown when the user has a scheduled draft perspective which is now published */
  'release.toast.scheduled-draft-published.title': 'Der geplante Entwurf wurde veröffentlicht',
  /** Label for when a version of a document has already been added to the release */
  'release.tooltip.already-added': 'Eine Version dieses Dokuments wurde bereits hinzugefügt.',
  /** Label for when a release is scheduled / scheduling and a user can't add a document version to it */
  'release.tooltip.locked':
    'Dieses Release wurde geplant. Planung aufheben, um weitere Dokumente hinzuzufügen.',
  /** Label for the release type 'as soon as possible' */
  'release.type.asap': 'So bald wie möglich',
  /** Label for the release type 'at time', meaning it's a release with a scheduled date */
  'release.type.scheduled': 'Zu einem bestimmten Zeitpunkt',
  /** Label for the release type 'undecided' */
  'release.type.undecided': 'Unentschieden',
  /** Tooltip for the dropdown to show all versions of document */
  'release.version-list.tooltip': 'Alle Dokumentversionen anzeigen',

  /** Button text for contacting support in the releases misconfiguration dialog */
  'releases.upsell.misconfiguration.contact-support': 'Support kontaktieren',
  /** Header for the releases misconfiguration dialog */
  'releases.upsell.misconfiguration.header': 'Konfigurationsproblem bei Content-Releases',
  /** Message shown in the releases misconfiguration dialog */
  'releases.upsell.misconfiguration.message':
    'Content-Releases sind für Ihr Projekt aktiviert, aber es scheint ein Konfigurationsproblem mit Ihren Release-Limits zu geben. Bitte kontaktieren Sie den Support, um Ihre Content-Releases ordnungsgemäß konfigurieren zu lassen.',

  /** Confirm button text for the schedule publish dialog */
  'schedule-publish-dialog.confirm': 'Planen',
  /** Description for the schedule publish dialog */
  'schedule-publish-dialog.description':
    'Wählen Sie, wann dieses Dokument veröffentlicht werden soll.',
  /** Header for the schedule publish dialog */
  'schedule-publish-dialog.header': 'Entwurf zum Veröffentlichen planen',

  /** Title for a scheduled draft release */
  'scheduled-drafts.release.title': 'Geplante Veröffentlichung',

  /** Label for the dataset of the workspace whose schema failed to compile */
  'schema-errors.location.dataset': 'Dataset',
  /** Label for the project ID of the workspace whose schema failed to compile */
  'schema-errors.location.project-id': 'Projekt-ID',
  /** Label for the source within the workspace whose schema failed to compile
   * @deprecated no longer in use
   */
  'schema-errors.location.source': 'Quelle',
  /** Title for the section naming the workspace whose schema failed to compile */
  'schema-errors.location.title': 'Fehlerort',
  /** Label for the workspace whose schema failed to compile */
  'schema-errors.location.workspace': 'Workspace',
  /** Title for the schema errors screen */
  'schema-errors.title': 'Schemafehler',

  /** Accessibility label to open search action when the search would go fullscreen (eg on narrower screens) */
  'search.action-open-aria-label': 'Suche öffnen',
  /** Action label for adding a search filter */
  'search.action.add-filter': 'Filter hinzufügen',
  /** Action label for clearing search filters */
  'search.action.clear-filters': 'Filter löschen',
  /** Label for action to clear recent searches */
  'search.action.clear-recent-searches': 'Letzte Suchvorgänge löschen',
  /** Accessibility label for action to clear all currently applied document type filters */
  'search.action.clear-type-filters-aria-label': 'Ausgewählte Filter löschen',
  /** Label for action to clear all currently applied document type filters */
  'search.action.clear-type-filters-label': 'Löschen',
  /** Accessibility label for when the search is full screen (on narrow screens) and you want to close the search */
  'search.action.close-search-aria-label': 'Suche schließen',
  /** Accessibility label for filtering by document type */
  'search.action.filter-by-document-type-aria-label': 'Nach Dokumententyp filtern',
  /** Accessibility action label for removing an already applied search filter */
  'search.action.remove-filter-aria-label': 'Filter entfernen',
  /**
   * Text displayed when either no document type(s) have been selected, or we need a fallback,
   * eg "Search for all types".
   */
  'search.action.search-all-types': 'Alle Dokumente durchsuchen',
  /**
   * Text displayed when we are able to determine one or more document types that will be used for
   * searching, and can fit within the space assigned by the design.
   */
  'search.action.search-specific-types': 'Suche nach {{types, list}}',
  /**
   * Text displayed when we are able to determine one or more document types that will be used for
   * searching, but cannot list them all within the space assigned by the design, so we need an
   * additional "and X more" suffix. Allows using pluralization suffixes, eg `_one`, `_other` etc.
   */
  'search.action.search-specific-types-truncated': 'Suche nach {{types, list}} +{{count}} mehr',
  /** Dialog title for action to select an asset of unknown type */
  'search.action.select-asset': 'Asset auswählen',
  /** Dialog title for action to select a file asset */
  'search.action.select-asset_file': 'Datei auswählen',
  /** Dialog title for action to select an image asset */
  'search.action.select-asset_image': 'Bild auswählen',
  /** Accessibility label for when the search is full screen (on narrow screens) and you want to hide filters */
  'search.action.toggle-filters-aria-label_hide': 'Filter ausblenden',
  /** Accessibility label for when the search is full screen (on narrow screens) and you want to show filters */
  'search.action.toggle-filters-aria-label_show': 'Filter anzeigen',
  /** Label for when the search is full screen (on narrow screens) and you want to hide filters */
  'search.action.toggle-filters-label_hide': 'Filter ausblenden',
  /** Label for when the search is full screen (on narrow screens) and you want to show filters */
  'search.action.toggle-filters-label_show': 'Filter anzeigen',
  /** Tooltip text for the global search button */
  'search.button.tooltip': 'Suche',
  /**
   * A list of provided types (use `list` formatter preferably).
   */
  'search.document-type-list': '{{types, list}}',
  /**
   * In the context of a list of document types - no filtering selection has been done,
   * thus the default is "all types".
   */
  'search.document-type-list-all-types': 'Alle Typen',
  /**
   * A list of provided types that has been truncated - more types are included but not displayed,
   * thus we need to indicate that there are more. Allows using pluralization suffixes,
   * eg `_one`, `_other` etc.
   */
  'search.document-type-list-truncated': '{{types, list}} +{{count}} mehr',
  /** Accessibility label for list displaying the available document types */
  'search.document-types-aria-label': 'Dokumententypen',
  /** Label for when no document types matching the filter are found */
  'search.document-types-no-matches-found': 'Keine Übereinstimmungen für {{filter}}',
  /** Description for error when a filter cannot be displayed, describes that you should check the schema */
  'search.error.display-filter-description':
    'Dies könnte auf ungültige Optionen in Ihrem Schema hinweisen.',
  /** Title for error when a filter cannot be displayed (mainly a developer-oriented error) */
  'search.error.display-filter-title':
    'Ein Fehler ist aufgetreten, während dieser Filter angezeigt wurde.',
  /** Description for error when no valid asset source is found, describes that you should check the the current studio config */
  'search.error.no-valid-asset-source-check-config-description':
    'Bitte stellen Sie sicher, dass es in Ihrer Studio-Konfigurationsdatei aktiviert ist.',
  /** Description for error when no valid asset source is found, describes that only the default asset is supported */
  'search.error.no-valid-asset-source-only-default-description':
    'Derzeit wird nur die Standard-Asset-Quelle unterstützt.',
  /** Title for error when no valid asset sources found */
  'search.error.no-valid-asset-source-title': 'Keine gültigen Asset-Quellen gefunden.',
  /** Helpful description for when search returned an error that we are not able to describe in detail */
  'search.error.unspecified-error-help-description':
    'Bitte versuchen Sie es erneut oder überprüfen Sie Ihre Verbindung',
  /** Title label for when search returned an error that we are not able to describe in detail */
  'search.error.unspecified-error-title': 'Beim Suchen ist ein Fehler aufgetreten',
  /**
   * Label for "All fields", a label that appears above the list of available fields when filtering.
   * If one or more document type has been chosen as filter, this label is replaced with a group of
   * fields per selected document type
   */
  'search.filter-all-fields-header': 'Alle Felder',
  /** Label for the action of changing from one file to a different file in asset search filter */
  'search.filter-asset-change_file': 'Datei ändern',
  /** Label for the action of changing from one image to a different image in asset search filter */
  'search.filter-asset-change_image': 'Bild ändern',
  /** Label for the action of clearing the currently selected asset in an image/file filter */
  'search.filter-asset-clear': 'Löschen',
  /** Label for the action of selecting a file in asset search filter */
  'search.filter-asset-select_file': 'Datei auswählen',
  /** Label for the action of selecting an image in asset search filter */
  'search.filter-asset-select_image': 'Bild auswählen',
  /** Label for boolean filter - false */
  'search.filter-boolean-false': 'Falsch',
  /** Label for boolean filter - true */
  'search.filter-boolean-true': 'Wahr',
  /** Accessibility label for list that lets you filter fields by title, when adding a new filter in search */
  'search.filter-by-title-aria-label': 'Nach Titel filtern',
  /** Accessibility label for date filter input */
  'search.filter-date-aria-label': 'Datum',
  /** Accessibility label for selecting end date on the date range search filter */
  'search.filter-date-range-end-date-aria-label': 'Enddatum',
  /** Accessibility label for selecting start date on the date range search filter */
  'search.filter-date-range-start-date-aria-label': 'Startdatum',
  /**
   * Label for "Days"/"Months"/"Years" when selecting it as unit in "X days ago" search filter.
   * Capitalized, as it would be listed in a dropdown.
   */
  'search.filter-date-unit_days': 'Tage',
  'search.filter-date-unit_months': 'Monate',
  'search.filter-date-unit_years': 'Jahre',
  /** Accessibility label for selecting the unit (day/month/year) when adding "X days ago" search filter */
  'search.filter-date-unit-aria-label': 'Einheit auswählen',
  /** Accessibility label for the input value (days/months/years) when adding "X days ago" search filter */
  'search.filter-date-value-aria-label': 'Einheitswert',
  /** Label for "field description" shown in tooltip when navigating list of possible fields to filter */
  'search.filter-field-tooltip-description': 'Feldbeschreibung',
  /** Label for "field name" shown in tooltip when navigating list of possible fields to filter */
  'search.filter-field-tooltip-name': 'Feldname',
  /** Label for "Used in document types", a list of the document types a field appears in. Shown in tooltip when navigating list of possible fields to filter */
  'search.filter-field-tooltip-used-in-document-types': 'Verwendet in Dokumenttypen',
  /** Label for when no fields/filters are found for the given term */
  'search.filter-no-matches-found': 'Keine Übereinstimmungen für {{filter}}',
  /** Placeholder value for maximum numeric value filter */
  'search.filter-number-max-value-placeholder': 'Höchstwert',
  /** Placeholder value for minimum numeric value filter */
  'search.filter-number-min-value-placeholder': 'Mindestwert',
  /** Placeholder value for the number filter */
  'search.filter-number-value-placeholder': 'Wert',
  /** Placeholder for the "Filter" input, when narrowing possible fields/filters */
  'search.filter-placeholder': 'Filter',
  /** Label for the action of clearing the currently selected document in a reference filter */
  'search.filter-reference-clear': 'Löschen',
  /**
   * Label for "shared fields", a label that appears above a list of fields that all filtered types
   * have in common, when adding a new filter. For instance, if "book" and "employee" both have a
   * "title" field, this field would be listed under "shared fields".
   * */
  'search.filter-shared-fields-header': 'Gemeinsame Felder',
  /** Placeholder value for the string filter */
  'search.filter-string-value-placeholder': 'Wert',
  /** Label/placeholder prompting user to select one of the predefined, allowed values for a string field */
  'search.filter-string-value-select-predefined-value': 'Auswählen…',
  /** Accessibility label for the "Filters" list, that is shown when using "Add filter" in search (singular) */
  'search.filters-aria-label_one': 'Filter',
  /** Accessibility label for the "Filters" list, that is shown when using "Add filter" in search (plural) */
  'search.filters-aria-label_other': 'Filter',
  /** Label for instructions on how to use the search - displayed when no recent searches are available */
  'search.instructions': 'Verwenden Sie <ControlsIcon/>, um Ihre Suche zu verfeinern',
  /** Helpful description for when no search results are found */
  'search.no-results-help-description':
    'Versuchen Sie ein anderes Stichwort oder passen Sie Ihre Filter an',
  /** Title label for when no search results are found */
  'search.no-results-title': 'Keine Ergebnisse gefunden',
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
    '<Field/> <Operator>hat</Operator> <Value>{{count}} Element</Value>',
  'search.operator.array-count-equal.description_other':
    '<Field/> <Operator>hat</Operator> <Value>{{count}} Elemente</Value>',
  'search.operator.array-count-equal.name': 'Anzahl ist',
  'search.operator.array-count-gt.description_one':
    '<Field/> <Operator>hat ></Operator> <Value>{{count}} Element</Value>',
  'search.operator.array-count-gt.description_other':
    '<Field/> <Operator>hat ></Operator> <Value>{{count}} Elemente</Value>',
  'search.operator.array-count-gt.name': 'Anzahl größer als',
  'search.operator.array-count-gte.description_one':
    '<Field/> <Operator>hat ≥</Operator> <Value>{{count}} Element</Value>',
  'search.operator.array-count-gte.description_other':
    '<Field/> <Operator>hat ≥</Operator> <Value>{{count}} Elemente</Value>',
  'search.operator.array-count-gte.name': 'Anzahl größer als oder gleich',
  'search.operator.array-count-lt.description_one':
    '<Field/> <Operator>hat <</Operator> <Value>{{count}} Element</Value>',
  'search.operator.array-count-lt.description_other':
    '<Field/> <Operator>hat <</Operator> <Value>{{count}} Elemente</Value>',
  'search.operator.array-count-lt.name': 'Anzahl weniger als',
  'search.operator.array-count-lte.description_one':
    '<Field/> <Operator>hat ≤</Operator> <Value>{{count}} Element</Value>',
  'search.operator.array-count-lte.description_other':
    '<Field/> <Operator>hat ≤</Operator> <Value>{{count}} Elemente</Value>',
  'search.operator.array-count-lte.name': 'Anzahl weniger als oder gleich',
  'search.operator.array-count-not-equal.description_one':
    '<Field/> <Operator>hat nicht</Operator> <Value>{{count}} Element</Value>',
  'search.operator.array-count-not-equal.description_other':
    '<Field/> <Operator>hat nicht</Operator> <Value>{{count}} Elemente</Value>',
  'search.operator.array-count-not-equal.name': 'Anzahl ist nicht',
  /**
   * Array should have a count within the range of given filter values.
   * Gets passed `{{from}}` and `{{to}}` values.
   **/
  'search.operator.array-count-range.description':
    '<Field/> <Operator>hat zwischen</Operator> <Value>{{from}} → {{to}} Elemente</Value>',
  'search.operator.array-count-range.name': 'Anzahl liegt zwischen',
  'search.operator.array-list-includes.description':
    '<Field/> <Operator>beinhaltet</Operator> <Value>{{value}}</Value>',
  'search.operator.array-list-includes.name': 'beinhaltet',
  'search.operator.array-list-not-includes.description':
    '<Field/> <Operator>beinhaltet nicht</Operator> <Value>{{value}}</Value>',
  'search.operator.array-list-not-includes.name': 'beinhaltet nicht',
  'search.operator.array-reference-includes.description':
    '<Field/> <Operator>beinhaltet</Operator> <Value>{{value}}</Value>',
  'search.operator.array-reference-includes.name': 'beinhaltet',
  'search.operator.array-reference-not-includes.description':
    '<Field/> <Operator>beinhaltet nicht</Operator> <Value>{{value}}</Value>',
  'search.operator.array-reference-not-includes.name': 'beinhaltet nicht',
  'search.operator.asset-file-equal.description':
    '<Field/> <Operator>ist</Operator> <Value>{{value}}</Value>',
  'search.operator.asset-file-equal.name': 'ist',
  'search.operator.asset-file-not-equal.description':
    '<Field/> <Operator>ist nicht</Operator> <Value>{{value}}</Value>',
  'search.operator.asset-file-not-equal.name': 'ist nicht',
  'search.operator.asset-image-equal.description':
    '<Field/> <Operator>ist</Operator> <Value>{{value}}</Value>',
  'search.operator.asset-image-equal.name': 'ist',
  'search.operator.asset-image-not-equal.description':
    '<Field/> <Operator>ist nicht</Operator> <Value>{{value}}</Value>',
  'search.operator.asset-image-not-equal.name': 'ist nicht',
  /**
   * Boolean value should be the given filter value (true/false).
   * Context passed is `true` and `false`, allowing for more specific translations:
   * - `search.operator.boolean-equal.description_true`
   * - `search.operator.boolean-equal.description_false`
   */
  'search.operator.boolean-equal.description':
    '<Field/> <Operator>ist</Operator> <Value>{{value}}</Value>',
  'search.operator.boolean-equal.name': 'ist',
  'search.operator.date-after.description':
    '<Field/> <Operator>ist nach</Operator> <Value>{{value}}</Value>',
  'search.operator.date-after.name': 'nach',
  'search.operator.date-before.description':
    '<Field/> <Operator>ist vor</Operator> <Value>{{value}}</Value>',
  'search.operator.date-before.name': 'vor',
  'search.operator.date-equal.description':
    '<Field/> <Operator>ist</Operator> <Value>{{value}}</Value>',
  'search.operator.date-equal.name': 'ist',
  'search.operator.date-last.description':
    '<Field/> <Operator>ist in den letzten</Operator> <Value>{{value}}</Value>',
  'search.operator.date-last.name': 'letzte',
  'search.operator.date-not-equal.description':
    '<Field/> <Operator>ist nicht</Operator> <Value>{{value}}</Value>',
  'search.operator.date-not-equal.name': 'ist nicht',
  'search.operator.date-range.description': '<Field/> <Operator>liegt zwischen</Operator> <Value/>',
  'search.operator.date-range.name': 'liegt zwischen',
  'search.operator.date-time-after.description':
    '<Field/> <Operator>ist nach</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-after.name': 'nach',
  'search.operator.date-time-before.description':
    '<Field/> <Operator>ist vor</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-before.name': 'vor',
  'search.operator.date-time-equal.description':
    '<Field/> <Operator>ist</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-equal.name': 'ist',
  'search.operator.date-time-last.description':
    '<Field/> <Operator>ist in den letzten</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-last.name': 'letzte',
  'search.operator.date-time-not-equal.description':
    '<Field/> <Operator>ist nicht</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-not-equal.name': 'ist nicht',
  'search.operator.date-time-range.description':
    '<Field/> <Operator>liegt zwischen</Operator> <Value/>',
  'search.operator.date-time-range.name': 'liegt zwischen',
  'search.operator.defined.description':
    '<Field/> <Operator>ist</Operator> <Value>nicht leer</Value>',
  'search.operator.defined.name': 'nicht leer',
  'search.operator.not-defined.description':
    '<Field/> <Operator>ist</Operator> <Value>leer</Value>',
  'search.operator.not-defined.name': 'leer',
  'search.operator.number-equal.description':
    '<Field/> <Operator>ist</Operator> <Value>{{value}}</Value>',
  'search.operator.number-equal.name': 'ist',
  'search.operator.number-gt.description':
    '<Field/> <Operator>></Operator> <Value>{{value}}</Value>',
  'search.operator.number-gt.name': 'größer als',
  'search.operator.number-gte.description':
    '<Field/> <Operator>≥</Operator> <Value>{{value}}</Value>',
  'search.operator.number-gte.name': 'größer als oder gleich',
  'search.operator.number-lt.description':
    '<Field/> <Operator><</Operator> <Value>{{value}}</Value>',
  'search.operator.number-lt.name': 'weniger als',
  'search.operator.number-lte.description':
    '<Field/> <Operator>≤</Operator> <Value>{{value}}</Value>',
  'search.operator.number-lte.name': 'weniger als oder gleich',
  'search.operator.number-not-equal.description':
    '<Field/> <Operator>ist nicht</Operator> <Value>{{value}}</Value>',
  'search.operator.number-not-equal.name': 'ist nicht',
  'search.operator.number-range.description':
    '<Field/> <Operator>liegt zwischen</Operator> <Value>{{from}} → {{to}}</Value>',
  'search.operator.number-range.name': 'liegt zwischen',
  'search.operator.portable-text-contains.description':
    '<Field/> <Operator>enthält</Operator> <Value>{{value}}</Value>',
  'search.operator.portable-text-contains.name': 'enthält',
  'search.operator.portable-text-equal.description':
    '<Field/> <Operator>ist</Operator> <Value>{{value}}</Value>',
  'search.operator.portable-text-equal.name': 'ist',
  'search.operator.portable-text-not-contains.description':
    '<Field/> <Operator>enthält nicht</Operator> <Value>{{value}}</Value>',
  'search.operator.portable-text-not-contains.name': 'enthält nicht',
  'search.operator.portable-text-not-equal.description':
    '<Field/> <Operator>ist nicht</Operator> <Value>{{value}}</Value>',
  'search.operator.portable-text-not-equal.name': 'ist nicht',
  'search.operator.reference-asset-file.description':
    '<Field/> <Operator>→</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-asset-file.name': 'Datei',
  'search.operator.reference-asset-image.description':
    '<Field/> <Operator>→</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-asset-image.name': 'Bild',
  'search.operator.reference-document.description':
    '<Field/> <Operator>→</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-document.name': 'Dokument',
  'search.operator.reference-equal.description':
    '<Field/> <Operator>ist</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-equal.name': 'ist',
  'search.operator.reference-not-equal.description':
    '<Field/> <Operator>ist nicht</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-not-equal.name': 'ist nicht',
  'search.operator.slug-contains.description':
    '<Field/> <Operator>enthält</Operator> <Value>{{value}}</Value>',
  'search.operator.slug-contains.name': 'enthält',
  'search.operator.slug-equal.description':
    '<Field/> <Operator>ist</Operator> <Value>{{value}}</Value>',
  'search.operator.slug-equal.name': 'ist',
  'search.operator.slug-not-contains.description':
    '<Field/> <Operator>enthält nicht</Operator> <Value>{{value}}</Value>',
  'search.operator.slug-not-contains.name': 'enthält nicht',
  'search.operator.slug-not-equal.description':
    '<Field/> <Operator>ist nicht</Operator> <Value>{{value}}</Value>',
  'search.operator.slug-not-equal.name': 'ist nicht',
  'search.operator.string-contains.description':
    '<Field/> <Operator>enthält</Operator> <Value>{{value}}</Value>',
  'search.operator.string-contains.name': 'enthält',
  'search.operator.string-equal.description':
    '<Field/> <Operator>ist</Operator> <Value>{{value}}</Value>',
  'search.operator.string-equal.name': 'ist',
  'search.operator.string-list-equal.description':
    '<Field/> <Operator>ist</Operator> <Value>{{value}}</Value>',
  'search.operator.string-list-equal.name': 'ist',
  'search.operator.string-list-not-equal.description':
    '<Field/> <Operator>ist nicht</Operator> <Value>{{value}}</Value>',
  'search.operator.string-list-not-equal.name': 'ist nicht',
  'search.operator.string-not-contains.description':
    '<Field/> <Operator>enthält nicht</Operator> <Value>{{value}}</Value>',
  'search.operator.string-not-contains.name': 'enthält nicht',
  'search.operator.string-not-equal.description':
    '<Field/> <Operator>ist nicht</Operator> <Value>{{value}}</Value>',
  'search.operator.string-not-equal.name': 'ist nicht',
  /** Label for the "Best match" search ordering type */
  'search.ordering.best-match-label': 'Beste Übereinstimmung',
  /** Label for the "Created: Oldest first" search ordering type */
  'search.ordering.created-ascending-label': 'Erstellt: Älteste zuerst',
  /** Label for the "Created: Newest first" search ordering type */
  'search.ordering.created-descending-label': 'Erstellt: Neueste zuerst',
  /** Label for the "Updated: Oldest first" search ordering type */
  'search.ordering.updated-ascending-label': 'Aktualisiert: Älteste zuerst',
  /** Label for the "Updated: Newest first" search ordering type */
  'search.ordering.updated-descending-label': 'Aktualisiert: Neueste zuerst',
  /** Placeholder text for the global search input field */
  'search.placeholder': 'Suche',
  /** Accessibility label for the recent searches section, shown when no valid search terms has been given */
  'search.recent-searches-aria-label': 'Letzte Suchanfragen',
  /** Label/heading shown for the recent searches section */
  'search.recent-searches-label': 'Letzte Suchanfragen',
  /** Accessibility label for the search results section, shown when the user has typed valid terms */
  'search.search-results-aria-label': 'Suchergebnisse',

  /** Accessibility label for the navbar status button */
  'status-button.aria-label': 'Konfigurationsstatus',

  'time-zone.action.search-for-timezone-placeholder': 'Suche nach einer Stadt oder Zeitzone',
  'time-zone.action.select-local-time-zone': 'Lokale Zeitzone auswählen',
  'time-zone.dialog-info.content-releases':
    'Die ausgewählte Zeitzone wird ändern, wie Daten in Inhaltsveröffentlichungen dargestellt werden.',
  'time-zone.dialog-info.input':
    'Die ausgewählte Zeitzone wird ändern, wie Daten nur für diese Eingabe in diesem Dokument dargestellt werden.',
  'time-zone.dialog-info.scheduled-publishing':
    'Die ausgewählte Zeitzone wird ändern, wie Daten in Zeitplänen dargestellt werden.',
  'time-zone.local-time': 'Ortszeit',
  'time-zone.time-zone': 'Zeitzone',
  /**
   * Tooltip content for the time zone dialog
   * @deprecated no longer in use
   */
  'time-zone.time-zone-tooltip-content-releases':
    'Anzeige von Veröffentlichungen in {{alternativeName}} GMT{{offset}}',
  'time-zone.time-zone-tooltip-input':
    'Anzeige von <em>{{title}}</em> in {{alternativeName}} GMT{{offset}}',
  /**
   * Tooltip content for the time zone dialog
   * @deprecated no longer in use
   */
  'time-zone.time-zone-tooltip-scheduled-publishing':
    'Anzeige von Zeitplänen in {{alternativeName}} GMT{{offset}}',

  /** Title for the changes tooltip in the history inspector*/
  'timeline.changes.title': 'Änderungen von',
  /** Description for error when the timeline for the given document can't be loaded */
  'timeline.error.load-document-changes-description':
    'Die Transaktionen der Dokumenthistorie wurden nicht beeinträchtigt.',
  /** Title for error when the timeline for the given document can't be loaded */
  'timeline.error.load-document-changes-title':
    'Beim Abrufen der Dokumentänderungen ist ein Fehler aufgetreten.',
  /** Description for error when the timeline for the given document can't be loaded */
  'timeline.error.load-document-changes-version-description':
    'Aktivieren Sie die Events API über die Studio-Konfiguration, um die Dokumenthistorie anzuzeigen.',
  /** Title for error when the timeline for the given version document can't be loaded */
  'timeline.error.load-document-changes-version-title':
    'Die Historie der Dokumentversionen ist nur über die Events API verfügbar.',
  /** Error description for when the document doesn't have history */
  'timeline.error.no-document-history-description':
    'Wenn der Inhalt des Dokuments geändert wird, erscheinen die Dokumentversionen in diesem Menü.',
  /** Error title for when the document doesn't have history */
  'timeline.error.no-document-history-title': 'Keine Dokumenthistorie',
  /** Error prompt when revision cannot be loaded */
  'timeline.error.unable-to-load-revision': 'Revision kann nicht geladen werden',
  /** Label for when the timeline item is the latest in the history */
  'timeline.latest': 'Aktuellste',
  /** Label for latest revision for timeline menu dropdown */
  'timeline.latest-revision': 'Letzte Revision',
  /**
   * Label for latest revision for timeline menu dropdown
   * @deprecated as of `v3.47.0` `timeline.latest-revision` should be used instead. Note: _usage_ of this key is deprecated, but Studios on `< v3.47.0` still require this key to be _defined_
   * */
  'timeline.latest-version': 'Neueste Version',
  /** The aria-label for the list of revisions in the timeline */
  'timeline.list.aria-label': 'Dokumentrevisionen',
  /** Label for loading history */
  'timeline.loading-history': 'Verlauf wird geladen…',
  'timeline.no-previous-events': 'Keine vorherigen Ereignisse',
  /** Label shown in review changes timeline when a document has been created */
  'timeline.operation.created': 'Erstellt',
  /** Label shown in review changes timeline when a document has been created, with a timestamp */
  'timeline.operation.created_timestamp': 'Erstellt: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document was initially created */
  'timeline.operation.created-initial': 'Erstellt',
  /** Label shown in review changes timeline when a document was initially created, with a timestamp */
  'timeline.operation.created-initial_timestamp': 'Erstellt: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document has been deleted */
  'timeline.operation.deleted': 'Gelöscht',
  /** Label shown in review changes timeline when a document has been deleted, with a timestamp */
  'timeline.operation.deleted_timestamp': 'Gelöscht: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a draft document has been created*/
  'timeline.operation.draft-created': 'Entwurf erstellt',
  /** Label shown in review changes timeline when a draft document has been created, with a timestamp */
  'timeline.operation.draft-created_timestamp': 'Entwurf erstellt: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a draft has been discarded */
  'timeline.operation.draft-discarded': 'Entwurf verworfen',
  /** Label shown in review changes timeline when a draft has been discarded, with a timestamp */
  'timeline.operation.draft-discarded_timestamp': 'Entwurf verworfen: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a draft has been edited */
  'timeline.operation.edited-draft': 'Bearbeitet',
  /** Label shown in review changes timeline when a draft has been edited, with a timestamp */
  'timeline.operation.edited-draft_timestamp': 'Bearbeitet: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document has been edited live */
  'timeline.operation.edited-live': 'Live bearbeitet',
  /** Label shown in review changes timeline when a document has been edited live, with a timestamp */
  'timeline.operation.edited-live_timestamp': 'Live bearbeitet: {{timestamp, datetime}}',
  /** Label shown in review changes timeline event when transactions have been deleted by retention policy */
  'timeline.operation.history-cleared': 'Durch Aufbewahrungsrichtlinie gelöscht',
  /** Label shown in review changes timeline when a document was published */
  'timeline.operation.published': 'Veröffentlicht',
  /** Label shown in review changes timeline when a document was published, with a timestamp */
  'timeline.operation.published_timestamp': 'Veröffentlicht: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document was unpublished */
  'timeline.operation.unpublished': 'Unveröffentlicht',
  /** Label shown in review changes timeline when a document was unpublished, with a timestamp */
  'timeline.operation.unpublished_timestamp': 'Unveröffentlicht: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document version has been created */
  'timeline.operation.version-created': 'Version erstellt',
  /** Label shown in review changes timeline when a document version has been created, with a timestamp */
  'timeline.operation.version-created_timestamp': 'Version erstellt: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document version has been discarded */
  'timeline.operation.version-discarded': 'Version verworfen',
  /** Label shown in review changes timeline when a document version has been discarded, with a timestamp */
  'timeline.operation.version-discarded_timestamp': 'Version verworfen: {{timestamp, datetime}}',
  /**
   * Label for determining since which version the changes for timeline menu dropdown are showing.
   * Receives the time label as a parameter (`timestamp`).
   */
  'timeline.since': 'Seit: {{timestamp, datetime}}',
  /** Label for missing change version for timeline menu dropdown are showing */
  'timeline.since-version-missing': 'Seit: unbekannte Version',

  /** Aria label for the action buttons in the PTE toolbar */
  'toolbar.portable-text.action-button-aria-label': '{{action}}',

  /** Accessibility label for the breadcrumb menu */
  'tree-editing-dialog.breadcrumbs.menu': 'Breadcrumb-Menü',
  /** Title placeholder for search input in array of objects */
  'tree-editing-dialog.search-placeholder': 'Suchen',
  /** Menu aria label for the search menu */
  'tree-editing-dialog.search.menu-label': 'Suchmenü',
  /** Title label for when no search results are found on the tree of objects */
  'tree-editing-dialog.search.no-results-title': 'Keine Ergebnisse gefunden',
  /** Label to close the sidebar */
  'tree-editing-dialog.sidebar.action.close': 'Seitenleiste schließen',
  /** Collapse label the menu item in the sidebar  */
  'tree-editing-dialog.sidebar.action.collapse': 'Einklappen',
  /** Label to close the dialog */
  'tree-editing-dialog.sidebar.action.done': 'Fertig',
  /** Exapnd label the menu item in the sidebar  */
  'tree-editing-dialog.sidebar.action.expand': 'Ausklappen',
  /** Label to open the sidebar */
  'tree-editing-dialog.sidebar.action.open': 'Seitenleiste öffnen',

  /** Label for action to claim a project created through unauthenticated provisioning */
  'user-menu.action.claim-project': 'Dieses Projekt beanspruchen',
  /** Label for button showing the free trial days left */
  'user-menu.action.free-trial_one': '{{count}} Tag verbleibend im Test',
  'user-menu.action.free-trial_other': '{{count}} Tage verbleibend im Test',
  /** Label for the button showed after trial ended */
  'user-menu.action.free-trial-finished': 'Upgrade von kostenlos',
  /** Label for action to invite members to the current sanity project */
  'user-menu.action.invite-members': 'Mitglieder einladen',
  /** Accessibility label for action to invite members to the current sanity project */
  'user-menu.action.invite-members-aria-label': 'Mitglieder einladen',
  /** Label for action to manage the current sanity project */
  'user-menu.action.manage-project': 'Projekt verwalten',
  /** Accessibility label for the action to manage the current project */
  'user-menu.action.manage-project-aria-label': 'Projekt verwalten',
  /** Tooltip helper text when portable text annotation is disabled for empty block*/
  'user-menu.action.portable-text.annotation-disabled_empty-block':
    '{{name}} kann nicht auf leeren Block angewendet werden',
  /** Tooltip helper text when portable text annotation is disabled for multiple blocks */
  'user-menu.action.portable-text.annotation-disabled_multiple-blocks':
    '{{name}} kann nicht auf mehrere Blöcke angewendet werden',
  /** Label for action to sign out of the current sanity project */
  'user-menu.action.sign-out': 'Abmelden',
  /** Title for appearance section for the current studio (dark / light / system scheme) */
  'user-menu.appearance-title': 'Erscheinungsbild',
  /** Label for close menu button for user menu */
  'user-menu.close-menu': 'Menü schließen',
  /** Description for using the "dark theme" in the appearance user menu */
  'user-menu.color-scheme.dark-description': 'Dunkles Erscheinungsbild verwenden',
  /** Title for using the "dark theme" in the appearance user menu */
  'user-menu.color-scheme.dark-title': 'Dunkel',
  /** Description for using the "light theme" in the appearance user menu */
  'user-menu.color-scheme.light-description': 'Helles Erscheinungsbild verwenden',
  /** Title for using the "light theme" in the appearance user menu */
  'user-menu.color-scheme.light-title': 'Hell',
  /** Description for using "system apparence" in the appearance user menu */
  'user-menu.color-scheme.system-description': 'Systemerscheinungsbild verwenden',
  /** Title for using system apparence in the appearance user menu */
  'user-menu.color-scheme.system-title': 'System',
  /** Title for locale section for the current studio */
  'user-menu.locale-title': 'Sprache',
  /** Label for tooltip to show which provider the currently logged in user is using */
  'user-menu.login-provider': 'Angemeldet mit {{providerTitle}}',
  /** Label for open menu button for user menu */
  'user-menu.open-menu': 'Menü öffnen',

  /** Placeholder of every search field that filters variant definitions: the Variants overview and the variant creation form's picker */
  'variants.definitions.search.placeholder': 'Variantendefinitionen durchsuchen …',
  /** In a list of variant definitions, the heading above the ones the document has a version in, with how many */
  'variants.definitions.section.of-document': undefined, // 'Variants of this document ({{count}})'
  /** In a list of variant definitions, the heading above the ones the document has no version in yet */
  'variants.definitions.section.other': 'Weitere Varianten',

  /** Label for other users' agent bundle versions */
  'version.agent-bundle.agent-changes': 'Agent-Änderungen',
  /** Label for the current user's agent bundle versions */
  'version.agent-bundle.proposed-changes': 'Vorgeschlagene Änderungen',

  /**
   * Label for action to add a workspace (currently a developer-oriented action, as this will
   * lead to the documentation on workspace configuration)
   */
  'workspaces.action.add-workspace': 'Arbeitsbereich hinzufügen',
  /**
   * Label for action to choose a different workspace, in the case where you are not logged in,
   * have selected a workspace, and are faced with the authentication options for the selected
   * workspace. In other words, label for the action shown when you have reconsidered which
   * workspace to authenticate in.
   */
  'workspaces.action.choose-another-workspace': 'Einen anderen Arbeitsbereich wählen',
  /** Label for title to switch workspace before workspaces are listed */
  'workspaces.action.switch-workspace': 'Arbeitsbereich wechseln',
  /** Label for heading that indicates that you can choose your workspace */
  'workspaces.choose-your-workspace-label': 'Wählen Sie Ihren Arbeitsbereich',
  /** Label for the workspace menu */
  'workspaces.select-workspace-aria-label': 'Arbeitsbereich auswählen',
  /** Button label for opening the workspace switcher */
  'workspaces.select-workspace-label': 'Arbeitsbereich auswählen',
  /** Tooltip for the workspace menu */
  'workspaces.select-workspace-tooltip': 'Arbeitsbereich auswählen',
  /** Title for Workplaces dropdown menu */
  'workspaces.title': 'Arbeitsbereiche',
})
