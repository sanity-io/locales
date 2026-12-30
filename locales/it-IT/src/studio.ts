import {removeUndefinedLocaleResources} from 'sanity'

export default removeUndefinedLocaleResources({
  /** "Configuration issue" header */
  'about-dialog.configuration-issue.header': 'Rilevato problema di configurazione',
  /** Message shown if sanity.cli.ts is missing deployment.appId */
  'about-dialog.configuration-issue.missing-appid':
    'Gli aggiornamenti automatici sono abilitati, ma non è configurato nessun <code>deployment.appId</code> in <code>sanity.cli.ts</code>. Questo Studio si sta aggiornando contro il canale <strong>latest</strong>.',
  /** "View documentation" link for auto-updating studios */
  'about-dialog.configuration-issue.missing-appid.view-documentation':
    'Visualizza la documentazione',
  /** "Disabled" status for auto-updates in About-dialog */
  'about-dialog.version-info.auto-updates.disabled': 'Disabilitato',
  /** "Enabled" status for auto-updates in About-dialog */
  'about-dialog.version-info.auto-updates.enabled': 'Abilitato',
  /** @deprecated "Auto Updates" status header in About-dialog */
  'about-dialog.version-info.auto-updates.header': 'Aggiornamenti automatici',
  /** "How to enable" next to Disabled state for Auto updates in version info dialog */
  'about-dialog.version-info.auto-updates.how-to-enable': 'Come abilitare',
  /** "Manage version" link text */
  'about-dialog.version-info.auto-updates.manage-version': 'Gestisci versione',
  /** Text displayed on the "Copy to clipboard"-button after clicked */
  'about-dialog.version-info.copy-to-clipboard-button.copied-text':
    'Copiato negli Appunti. Buon incollamento!',
  /** "Copy to Clipboard" button text for copying version details from About-dialog */
  'about-dialog.version-info.copy-to-clipboard-button.text': 'Copia negli Appunti',
  /** "Current version" header in version info dialog  */
  'about-dialog.version-info.current-version.header': 'Versione corrente',
  /** Deprecation warning in About-dialog: the running (or pinned) version is deprecated */
  'about-dialog.version-info.deprecated.current':
    'La v{{version}} è stata deprecata e non dovrebbe più essere utilizzata.',
  /** Deprecation warning in About-dialog: header */
  'about-dialog.version-info.deprecated.header': 'Versione deprecata',
  /** Deprecation warning in About-dialog: what to do when the studio is auto-updating but pinned to the deprecated version */
  'about-dialog.version-info.deprecated.next-step.pinned':
    'Questo Studio è fissato su una versione deprecata. Scegli una versione diversa in Manage.',
  /** Deprecation warning in About-dialog: what to do when the studio is not auto-updating */
  'about-dialog.version-info.deprecated.next-step.upgrade':
    'Aggiorna il pacchetto sanity a una versione più recente ed esegui nuovamente il deploy dello Studio.',
  /** Deprecation warning in About-dialog: link to the upgrade guide for studios that are not auto-updating */
  'about-dialog.version-info.deprecated.next-step.upgrade.learn-how': 'Scopri come aggiornare',
  /** Deprecation warning in About-dialog: the reason given when the version was deprecated */
  'about-dialog.version-info.deprecated.reason': 'Motivo: {{reason}}',
  /** @deprecated "How to upgrade" link text */
  'about-dialog.version-info.how-to-upgrade': 'Aggiorna ora',
  /** "Latest version" header in version info dialog */
  'about-dialog.version-info.latest-version.header': 'Ultima versione',
  /** Info text when auto updates is enabled and a new version is available */
  'about-dialog.version-info.new-auto-update-version-available': 'Nuova versione disponibile',
  /** "New version" header in version info dialog - Note that this is not necessary a *higher* version compared to current:
   *  It's a new version configured for auto updates which in some cases could even be a version below current  */
  'about-dialog.version-info.new-version.text': 'Nuova versione',
  /** "Reload"-button when auto updates is enabled and a new version is available */
  'about-dialog.version-info.reload': 'Ricarica',
  /** "Reload to update"-tooltip when auto updates is enabled and a new version is available */
  'about-dialog.version-info.reload-to-update': 'Ricarica lo Studio per aggiornare',
  /** "Deprecated" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.deprecated': 'Deprecata',
  /** "Development" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.development': 'Sviluppo',
  /** "New version available" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.new-version-available': 'Nuova versione disponibile',
  /** "Prerelease" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.prerelease': 'Prerelease',
  /** "Up to date" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.up-to-date': 'Aggiornato',
  /** @deprecated "Up to date" status in About-dialog */
  'about-dialog.version-info.up-to-date': 'Aggiornato',
  /** "Upgrade"-button text */
  'about-dialog.version-info.update-button.text': 'Aggiorna',
  /** "Upgrade"-button tooltip text */
  'about-dialog.version-info.update-button.tooltip': 'Scopri come aggiornare Sanity Studio',
  /** "User agent" header in About-dialog */
  'about-dialog.version-info.user-agent.header': 'Agente utente',
  /** "View on GitHub" link from version info dialog */
  'about-dialog.version-info.view-on-github': 'Visualizza su GitHub',

  /** The text used in the tooltip shown in the dialog close button */
  'announcement.dialog.close': 'Chiudi',
  /** Aria label to be used in the dialog close button */
  'announcement.dialog.close-label': 'Chiudi dialogo',
  /**Text to be used in the tooltip in the button in the studio announcement card */
  'announcement.floating-button.dismiss': 'Chiudi',
  /**Aria label to be used in the floating button in the studio announcement card, to dismiss the card */
  'announcement.floating-button.dismiss-label': 'Ignora annunci',
  /**Aria label to be used in the floating button in the studio announcement card */
  'announcement.floating-button.open-label': 'Apri annunci',

  /** Menu item for deleting the asset */
  'asset-source.asset-list.menu.delete': 'Elimina',
  /** Menu item for showing where a particular asset is used */
  'asset-source.asset-list.menu.show-usage': 'Mostra utilizzo',
  /** Header in usage dialog for file assets */
  'asset-source.asset-usage-dialog.header_file': 'Documenti che utilizzano il file',
  /** Header in usage dialog for image assets */
  'asset-source.asset-usage-dialog.header_image': 'Documenti che utilizzano l’immagine',
  /** Text shown in usage dialog when loading documents using the selected asset */
  'asset-source.asset-usage-dialog.loading': 'Caricamento in corso…',
  /** Browse button text */
  'asset-source.browse-button.text': 'Seleziona',
  /** Text for cancel action in delete-asset dialog */
  'asset-source.delete-dialog.action.cancel': 'Annulla',
  /** Text for "confirm delete" action in delete-asset dialog */
  'asset-source.delete-dialog.action.delete': 'Elimina',
  /** Dialog header for delete-asset dialog when deleting a file */
  'asset-source.delete-dialog.header_file': 'Elimina file',
  /** Dialog header for delete-asset dialog when deleting an image */
  'asset-source.delete-dialog.header_image': 'Elimina immagine',
  /** Text shown in delete dialog when loading documents using the selected asset */
  'asset-source.delete-dialog.loading': 'Caricamento in corso…',
  /** Message confirming to delete *named* file */
  'asset-source.delete-dialog.usage-list.confirm-delete-file_named':
    'Stai per eliminare il file <strong>{{filename}}}</strong> e i suoi metadati. Sei sicuro?',
  /** Message confirming to delete *unnamed* file */
  'asset-source.delete-dialog.usage-list.confirm-delete-file_unnamed':
    'Stai per eliminare il file e i suoi metadati. Sei sicuro?',
  /** Message confirming to delete *named* image */
  'asset-source.delete-dialog.usage-list.confirm-delete-image_named':
    "Stai per eliminare l'immagine <strong>{{filename}}</strong> e i suoi metadati. Sei sicuro?",
  /** Message confirming to delete *unnamed* image */
  'asset-source.delete-dialog.usage-list.confirm-delete-image_unnamed':
    "Stai per eliminare l'immagine e i suoi metadati. Sei sicuro?",
  /** Alt text showing on image preview in delete asset dialog  */
  'asset-source.delete-dialog.usage-list.image-preview-alt': 'Anteprima dell’immagine',
  /** Warning message showing when *named* file can't be deleted because it is in use */
  'asset-source.delete-dialog.usage-list.warning-file-is-in-use_named':
    '{{filename}} non può essere eliminato perché è in uso. Per poter eliminare questo file, devi prima rimuovere tutti i suoi utilizzi.',
  /** Warning message showing when *unnamed* file can't be deleted because it is in use */
  'asset-source.delete-dialog.usage-list.warning-file-is-in-use_unnamed':
    'Questo file non può essere eliminato perché è in uso. Per poterlo eliminare, devi prima rimuovere tutti i suoi utilizzi.',
  /** Warning message showing when *named* image can't be deleted because it is in use */
  'asset-source.delete-dialog.usage-list.warning-image-is-in-use_named':
    '{{filename}} non può essere eliminata perché è in uso. Per poter eliminare questa immagine, devi prima rimuovere tutti i suoi utilizzi.',
  /** Warning message showing when *unnamed* image can't be deleted because it is in use */
  'asset-source.delete-dialog.usage-list.warning-image-is-in-use_unnamed':
    'Questa immagine non può essere eliminata perché è in uso. Per poterla eliminare, devi prima rimuovere tutti i suoi utilizzi.',
  /** Text shown when the list of assets only include a specific set of types */
  'asset-source.dialog.accept-message':
    'Mostrando solo asset dei tipi accettati: <strong>{{acceptTypes}}</strong>',
  /** Select asset dialog cancel-button */
  'asset-source.dialog.button.cancel': 'Annulla',
  /** Select asset dialog select-button */
  'asset-source.dialog.button.select': 'Seleziona',
  /** Fallback title of the select asset dialog for files, when the input provides none */
  'asset-source.dialog.default-title_file': 'Scegli un file',
  /** Fallback title of the select asset dialog for images, when the input provides none */
  'asset-source.dialog.default-title_image': "Scegli un'immagine",
  /** Fallback title of the select asset dialog for videos, when the input provides none */
  'asset-source.dialog.default-title_video': 'Scegli un video',
  /** Keys shared between both image asset source and file asset source */
  /** Insert asset error */
  'asset-source.dialog.insert-asset-error':
    "Errore nell'inserimento dell'asset. Consulta la console per maggiori informazioni.",
  /** Toast title shown when the list of assets failed to load */
  'asset-source.dialog.load-error': 'Caricamento degli asset non riuscito',
  /** Select asset dialog load more items */
  'asset-source.dialog.load-more': 'Carica altri',
  /** Text shown when selecting a file but there's no files to select from
   * @deprecated no longer in use
   */
  'asset-source.dialog.no-assets_file': 'Nessun file',
  /** Text shown when selecting an image but there's no images to select from
   * @deprecated no longer in use
   */
  'asset-source.dialog.no-assets_image': 'Nessuna immagine',
  'asset-source.file.asset-list.action.delete.disabled-cannot-delete-current-file':
    'Impossibile eliminare il file selezionato attualmente',
  'asset-source.file.asset-list.action.delete.text': 'Elimina',
  'asset-source.file.asset-list.action.delete.title': 'Elimina file',
  'asset-source.file.asset-list.action.select-file.title': 'Seleziona il file {{filename}}',
  'asset-source.file.asset-list.action.show-usage.title': 'Mostra utilizzo',
  'asset-source.file.asset-list.delete-failed': 'Impossibile eliminare il file',
  'asset-source.file.asset-list.delete-successful': 'File eliminato',
  'asset-source.file.asset-list.header.date-added': 'Data di aggiunta',
  /** File asset source */
  'asset-source.file.asset-list.header.filename': 'Nome del file',
  'asset-source.file.asset-list.header.size': 'Dimensione',
  'asset-source.file.asset-list.header.type': 'Tipo',
  /** Text displayed on button or menu invoking the file asset source */
  'asset-source.file.title': 'File caricati',
  'asset-source.image.asset-list.delete-failed': "Impossibile eliminare l'immagine",
  /** Image asset source */
  'asset-source.image.asset-list.delete-successful': 'Immagine eliminata',
  /** Text displayed on button or menu invoking the image asset source */
  'asset-source.image.title': 'Immagini caricate',
  'asset-source.usage-list.documents-using-file_named_many': undefined, // '{{count}} documents are using file <code>{{filename}}</code>'
  /** Built in asset source usage texts */
  'asset-source.usage-list.documents-using-file_named_one':
    'Un documento sta utilizzando il file <code>{{filename}}</code>',
  'asset-source.usage-list.documents-using-file_named_other':
    '{{count}} documenti stanno utilizzando il file <code>{{filename}}</code>',
  /** Text shown in usage dialog for a file asset when there are zero, one or more documents using the *named* file **/
  'asset-source.usage-list.documents-using-file_named_zero':
    'Nessun documento sta utilizzando il file <code>{{filename}}</code>',
  'asset-source.usage-list.documents-using-file_unnamed_many': undefined, // '{{count}} documents are using this file'
  'asset-source.usage-list.documents-using-file_unnamed_one':
    'Un documento sta utilizzando questo file',
  'asset-source.usage-list.documents-using-file_unnamed_other':
    '{{count}} documenti stanno utilizzando questo file',
  /** Text shown in usage dialog for a file asset when there are zero, one or more documents using the *unnamed* file **/
  'asset-source.usage-list.documents-using-file_unnamed_zero':
    'Nessun documento sta utilizzando questo file',
  'asset-source.usage-list.documents-using-image_named_many': undefined, // '{{count}} documents are using image <code>{{filename}}</code>'
  'asset-source.usage-list.documents-using-image_named_one':
    "Un documento sta utilizzando l'immagine <code>{{filename}}</code>",
  'asset-source.usage-list.documents-using-image_named_other':
    "{{count}} documenti stanno utilizzando l'immagine <code>{{filename}}</code>",
  /** Text shown in usage dialog for an image asset when there are zero, one or more documents using the *named* image **/
  'asset-source.usage-list.documents-using-image_named_zero':
    "Nessun documento sta utilizzando l'immagine <code>{{filename}}</code>",
  'asset-source.usage-list.documents-using-image_unnamed_many': undefined, // '{{count}} documents are using this image'
  'asset-source.usage-list.documents-using-image_unnamed_one':
    'Un documento sta utilizzando questa immagine',
  'asset-source.usage-list.documents-using-image_unnamed_other':
    '{{count}} documenti stanno utilizzando questa immagine',
  /** Text shown in usage dialog for an image asset when there are zero, one or more documents using the *unnamed* image **/
  'asset-source.usage-list.documents-using-image_unnamed_zero':
    'Nessun documento sta utilizzando questa immagine',

  /** Common (all) Asset Source texts. Note that all translation keys starting with 'asset-source.' is for the built in asset source. */
  'asset-sources.common.uploader.upload-failed.description':
    'Consulta la console per maggiori informazioni.',
  'asset-sources.common.uploader.upload-failed.title': 'Caricamento fallito',
  /** Warning shown when an uploaded file already exists in the selected asset source */
  'asset-sources.common.warning.file-already-exist.description':
    'Viene usato il file già caricato.',
  'asset-sources.common.warning.file-already-exist.title': "Il file '{{filename}}' esiste già",
  /** Menu Items for Dataset Asset Source (will be replaced with workspace name by default) */
  'asset-sources.dataset.file.title': "File dell'area di lavoro",
  'asset-sources.dataset.image.title': "Immagini dell'area di lavoro",
  /** Accessible label for the button that closes a federated (workbench-brokered) asset source dialog */
  'asset-sources.federated.dialog.close-label': 'Chiudi finestra di dialogo',
  /** Error message shown when a federated (workbench-brokered) asset source view fails to load */
  'asset-sources.federated.error.unavailable':
    'Impossibile caricare questa sorgente di asset. Chiudi la finestra di dialogo e riprova.',
  /** Error messages for the Media Library Asset Source  */
  'asset-sources.media-library.error.library-could-not-be-resolved':
    'Qualcosa è andato storto nel tentativo di risolvere la Media Library per questo progetto.',
  /** Error message shown when no media library has been provisioned for the current organization */
  'asset-sources.media-library.error.no-media-library-provisioned':
    'Nessuna media library è stata provisionata per questa organizzazione.',
  /** Menu Items for Media Library Asset Source */
  'asset-sources.media-library.file.title': 'Media Library',
  'asset-sources.media-library.image.title': 'Media Library',
  /** Done button text */
  'asset-sources.media-library.open-in-source-dialog.button.done': 'Fatto',
  /** Select new asset button text with target title */
  'asset-sources.media-library.open-in-source-dialog.button.select-new-asset':
    'Seleziona nuovo asset per “{{targetTitle}}”',
  'asset-sources.media-library.open-in-source-dialog.button.select-new-asset-fallback':
    'Seleziona nuovo asset',
  /** Title for the open in source dialog */
  'asset-sources.media-library.open-in-source-dialog.title': 'Modifica asset',
  /** Fallback title of the Media Library select dialog for files, when the input provides none */
  'asset-sources.media-library.select-dialog.title_file': 'Scegli un file per {{targetTitle}}',
  /** Fallback title of the Media Library select dialog for images, when the input provides none */
  'asset-sources.media-library.select-dialog.title_image': "Scegli un'immagine per {{targetTitle}}",
  /** Fallback title of the Media Library select dialog for videos, when the input provides none */
  'asset-sources.media-library.select-dialog.title_video': 'Scegli un video per {{targetTitle}}',
  /** Title for the upload dialog (component mode) */
  'asset-sources.media-library.upload-dialog.title': 'Carica nella Media Library',

  /** Banner shown on a document when the selected release has been archived */
  'banners.archived-release-banner.text':
    "La release '<strong>{{title}}</strong>' è stata archiviata.",
  /** Label when a release has been deleted by a different user */
  'banners.deleted-bundle-banner.text':
    "La release '<strong>{{title}}</strong>' è stata eliminata.",

  /** Action message for navigating to next month */
  'calendar.action.go-to-next-month': 'Vai al mese successivo',
  /** Action message for navigating to next year */
  'calendar.action.go-to-next-year': 'Vai all’anno successivo',
  /** Action message for navigating to previous month */
  'calendar.action.go-to-previous-month': 'Vai al mese precedente',
  /** Action message for navigating to previous year */
  'calendar.action.go-to-previous-year': 'Vai all’anno precedente',
  'calendar.action.go-to-today': 'Oggi',
  'calendar.action.go-to-today-aria-label': 'Vai a oggi',
  'calendar.action.go-to-tomorrow': 'Domani',
  'calendar.action.go-to-yesterday': 'Ieri',
  /** Label for switch that controls whether or not to include time in given timestamp */
  'calendar.action.include-time-label': 'Includi ora',
  /** Action message for selecting the time */
  'calendar.action.select-time': "Seleziona l'orario",
  /** Action message for setting to the current time */
  'calendar.action.set-to-current-time': 'Imposta all’ora corrente',
  /** Label for selecting an hour preset. Receives a `time` param as a string on hh:mm format and a `date` param as a Date instance denoting the preset date */
  'calendar.action.set-to-time-preset': '{{time}} il {{date, datetime}}',
  /** Aria label for button to open date picker */
  'calendar.button.aria-label': 'Apri calendario',
  /** Tooltip content for button to open datetime input */
  'calendar.button.tooltip-text': 'Seleziona data',
  /** Error message displayed in calendar when entered date is not the correct format */
  'calendar.error.must-be-in-format':
    'Deve essere nel formato <Emphasis>{{exampleDate}}</Emphasis>',
  /** Month name for April */
  'calendar.month-names.april': 'Aprile',
  /** Month name for August */
  'calendar.month-names.august': 'Agosto',
  /** Month name for December */
  'calendar.month-names.december': 'Dicembre',
  /** Month name for February */
  'calendar.month-names.february': 'Febbraio',
  /** Month name for January */
  'calendar.month-names.january': 'Gennaio',
  /** Month name for July */
  'calendar.month-names.july': 'Luglio',
  /** Month name for June */
  'calendar.month-names.june': 'Giugno',
  /** Month name for March */
  'calendar.month-names.march': 'Marzo',
  /** Month name for May */
  'calendar.month-names.may': 'Maggio',
  /** Month name for November */
  'calendar.month-names.november': 'Novembre',
  /** Month name for October */
  'calendar.month-names.october': 'Ottobre',
  /** Month name for September */
  'calendar.month-names.september': 'Settembre',
  /** Short weekday name for Friday */
  'calendar.weekday-names.short.friday': 'Ven',
  /** Short weekday name for Monday */
  'calendar.weekday-names.short.monday': 'Lun',
  /** Short weekday name for Saturdayday */
  'calendar.weekday-names.short.saturday': 'Sab',
  /** Short weekday name for Sunday */
  'calendar.weekday-names.short.sunday': 'Dom',
  /** Short weekday name for Thursday */
  'calendar.weekday-names.short.thursday': 'Gio',
  /** Short weekday name for Tuesday */
  'calendar.weekday-names.short.tuesday': 'Mar',
  /** Short weekday name for Wednesday */
  'calendar.weekday-names.short.wednesday': 'Mer',

  /** Label for the close button label in Review Changes pane */
  'changes.action.close-label': 'Chiudi rivedi modifiche',
  /** Cancel label for revert button prompt action */
  'changes.action.revert-all-cancel': 'Annulla',
  /** Revert all confirm label for revert button action - used on prompt button + review changes pane */
  'changes.action.revert-all-confirm': 'Annulla tutto',
  /** Prompt for reverting all changes in document in Review Changes pane. Includes a count of changes. */
  'changes.action.revert-all-description':
    'Sei sicuro di voler annullare tutte le {{count}} modifiche?',
  /** Revert for confirming revert (plural) label for field change action */
  'changes.action.revert-changes-confirm-change_many': undefined, // 'Revert changes'
  /** Prompt for confirming revert change (singular) label for field change action */
  'changes.action.revert-changes-confirm-change_one': 'Annulla modifica',
  /** Revert for confirming revert (plural) label for field change action */
  'changes.action.revert-changes-confirm-change_other': 'Annulla modifiche',
  /** Prompt for reverting changes for a field change */
  'changes.action.revert-changes-description': 'Sei sicuro di voler annullare le modifiche?',
  /** Prompt for reverting changes for a field change */
  'changes.action.revert-changes-description_many': undefined, // 'Are you sure you want to revert the changes?'
  /** Prompt for reverting changes for a group change, eg multiple changes */
  'changes.action.revert-changes-description_one': 'Sei sicuro di voler annullare la modifica?',
  /** Label for when the action of the change was to set something that was previously empty, eg a field was given a value, an array item was added, an asset was selected or similar */
  'changes.added-label': 'Aggiunto',
  /** Array diff: An item was added in a given position (`{{position}}`) */
  'changes.array.item-added-in-position': 'Aggiunto in posizione {{position}}',
  'changes.array.item-moved_down_many': undefined, // 'Moved {{count}} positions down'
  'changes.array.item-moved_down_one': 'Spostato di {{count}} posizione in giù',
  'changes.array.item-moved_down_other': 'Spostato di {{count}} posizioni in giù',
  'changes.array.item-moved_up_many': undefined, // 'Moved {{count}} positions up'
  /**
   * Array diff: An item was moved within the array.
   * Receives `{{count}}` representing number of positions it moved.
   * Context is the direction of the move, either `up` or `down`.
   */
  'changes.array.item-moved_up_one': 'Spostato di {{count}} posizione in su',
  'changes.array.item-moved_up_other': 'Spostato di {{count}} posizioni in su',
  /** Array diff: An item was removed from a given position (`{{position}}`) */
  'changes.array.item-removed-from-position': 'Rimosso dalla posizione {{position}}',
  /** Accessibility label for the "change bar" shown when there are edits on a field-level */
  'changes.change-bar.aria-label': 'Rivedi modifiche',
  /** Label for when the action of the change was _not_ an add/remove, eg a text field changed value, an image was changed from one asset to another or similar */
  'changes.changed-label': 'Modificato',
  /** Label and text for tooltip that indicates the authors of the changes */
  'changes.changes-by-author': 'Modifiche di',
  /** Additional text shown in development mode when a diff component crashes during rendering */
  'changes.error-boundary.developer-info':
    'Controlla la console dello sviluppatore per maggiori informazioni',
  /** Text shown when a diff component crashes during rendering, triggering the error boundary */
  'changes.error-boundary.title':
    'La visualizzazione delle modifiche a questo campo ha causato un errore',
  'changes.error-description': 'Non riusciamo a caricare le modifiche per questo documento.',
  /** Error title when changes could not be loaded */
  'changes.error-title': 'Qualcosa è andato storto',
  /** Error message shown when the value of a field is not the expected one */
  'changes.error.incorrect-type-message':
    'Errore di valore: Il valore è di tipo "<code>{{actualType}}</code>", si aspettava "<code>{{expectedType}}</code>"',
  /** File diff: Fallback title for the meta info section when there is no original filename to use  */
  'changes.file.meta-info-fallback-title': 'Senza titolo',
  /** The base-variant mark's tooltip, before the chips naming the base variant and the compared version: "Differs from [Default] [Draft]" */
  'changes.from-base-variant.differs-from': 'Differisce da',
  /** The label displayed to indicate a document's value is different to its base variant. */
  'changes.from-base-variant.label': 'Modificato rispetto alla variante di base',
  /** In the comparison view, the field mark's tooltip chip naming the version the field is compared with: "Differs from [Reference]" */
  'changes.from-reference.reference': 'Riferimento',
  /** Image diff: Text shown in tooltip when hovering hotspot that has changed in diff view */
  'changes.image.crop-changed': 'Ritaglio modificato',
  /** Image diff: Text shown if the previous image asset was deleted (shouldn't theoretically happen) */
  'changes.image.deleted': 'Immagine eliminata',
  /** Image diff: Text shown if the image failed to be loaded when previewing it */
  'changes.image.error-loading-image': 'Errore nel caricamento dell’immagine',
  /** Image diff: Text shown in tooltip when hovering hotspot that has changed in diff view */
  'changes.image.hotspot-changed': 'Hotspot modificato',
  /** Image diff: Fallback title for the meta info section when there is no original filename to use  */
  'changes.image.meta-info-fallback-title': 'Senza titolo',
  /** Image diff: Text shown if no asset has been set for the field (but has metadata changes) */
  'changes.image.no-asset-set': 'Immagine non impostata',
  /** Image diff: Text shown when the from/to state has/had no image */
  'changes.image.no-image-placeholder': '(nessuna immagine)',
  /** Label for the "from" value in the change inspector */
  'changes.inspector.from-label': 'Da',
  /** Label for the "meta" (field path, action etc) information in the change inspector */
  'changes.inspector.meta-label': 'Meta',
  /** Label for the "to" value in the change inspector */
  'changes.inspector.to-label': 'A',
  /** Loading author of change in the differences tooltip in the review changes pane */
  'changes.loading-author': 'Caricamento…',
  /** Loading changes in Review Changes Pane */
  'changes.loading-changes': 'Caricamento modifiche…',
  /** Error message shown when the document revision could not be found */
  'changes.missing-since-document-error':
    'Non siamo riusciti a trovare la revisione del documento con id: <code>{{revisionId}}</code> che stai cercando di confrontare. <Break/> Questo è probabilmente dovuto alla politica di conservazione della cronologia del tuo piano. <Break/> Si prega di selezionare una diversa voce <strong>Da</strong>.',
  /** No Changes description in the Review Changes pane */
  'changes.no-changes-description':
    'Modifica il documento o seleziona una versione precedente nella timeline per vedere apparire un elenco di modifiche in questo pannello.',
  /** No Changes title in the Review Changes pane */
  'changes.no-changes-title': 'Non ci sono modifiche',
  'changes.not-selectable': 'Non è possibile selezionare questo evento',
  /** Portable Text diff: An annotation was added */
  'changes.portable-text.annotation_added': 'Annotazione aggiunta',
  /** Portable Text diff: An annotation was changed */
  'changes.portable-text.annotation_changed': 'Annotazione modificata',
  /** Portable Text diff: An annotation was removed */
  'changes.portable-text.annotation_removed': 'Annotazione rimossa',
  /** Portable Text diff: An annotation was left unchanged */
  'changes.portable-text.annotation_unchanged': 'Annotazione invariata',
  /** Portable Text diff: A block changed from one style to another (eg `normal` to `h1` or similar) */
  'changes.portable-text.block-style-changed':
    'Stile del blocco modificato da "{{fromStyle}}" a "{{toStyle}}"',
  /** Portable Text diff: Change formatting of text (setting/unsetting marks, eg bold/italic etc) */
  'changes.portable-text.changed-formatting': 'Formattazione modificata',
  /** Portable Text diff: An empty inline object is part of a change */
  'changes.portable-text.empty-inline-object': '{{inlineObjectType}} vuoto',
  /** Portable Text diff: An empty object is the result of adding/removing an annotation */
  'changes.portable-text.empty-object-annotation': '{{annotationType}} vuoto',
  /** Portable Text diff: Added a block containing no text (eg empty block) */
  'changes.portable-text.empty-text_added': 'Aggiunto testo vuoto',
  /** Portable Text diff: Changed a block that contained no text (eg empty block) */
  'changes.portable-text.empty-text_changed': 'Modificato testo vuoto',
  /** Portable Text diff: Removed a block containing no text (eg empty block) */
  'changes.portable-text.empty-text_removed': 'Rimosso testo vuoto',
  /** Portable Text diff: An inline object was added */
  'changes.portable-text.inline-object_added': 'Oggetto inline aggiunto',
  /** Portable Text diff: An inline object was changed */
  'changes.portable-text.inline-object_changed': 'Oggetto inline modificato',
  /** Portable Text diff: An inline object was removed */
  'changes.portable-text.inline-object_removed': 'Oggetto inline rimosso',
  /** Portable Text diff: An inline object was left unchanged */
  'changes.portable-text.inline-object_unchanged': 'Oggetto inline invariato',
  /** Portable Text diff: Added a chunk of text */
  'changes.portable-text.text_added': 'Testo aggiunto',
  /** Portable Text diff: Removed a chunk of text */
  'changes.portable-text.text_removed': 'Testo rimosso',
  /** Portable Text diff: Annotation has an unknown schema type */
  'changes.portable-text.unknown-annotation-schema-type': 'Tipo di schema sconosciuto',
  /** Portable Text diff: Inline object has an unknown schema type */
  'changes.portable-text.unknown-inline-object-schema-type': 'Tipo di schema sconosciuto',
  /** Label for when the action of the change was a removal, eg a field was cleared, an array item was removed, an asset was deselected or similar */
  'changes.removed-label': 'Rimosso',
  /** Same Revision Selected description in the Review Changes pane */
  'changes.same-revision-selected-description':
    'Hai selezionato la stessa revisione <strong>da</strong> e <strong>a</strong>, per favore seleziona revisioni diverse per confrontare i cambiamenti tra di loro.',
  /** Same Revision Selected title in the Review Changes pane */
  'changes.same-revision-selected-title': 'Stessa revisione selezionata',
  /** Title for the Review Changes pane */
  'changes.title': 'Rivedi modifiche',
  /** Shown above raw JSON diff for document fields that are not defined in the schema */
  'changes.unknown-schema-field.description':
    'Questo campo non è definito nello schema. I valori vengono mostrati come JSON.',
  /**The title that will be shown in the badge inside the events when the item is a draft */
  'changes.versions.draft': 'Bozza',

  /** --- Common components --- */
  /** Tooltip text for context menu buttons */
  'common.context-menu-button.tooltip': 'Mostra altro',
  /** Default text for dialog cancel button */
  'common.dialog.cancel-button.text': 'Annulla',
  /** Default text for dialog confirm button */
  'common.dialog.confirm-button.text': 'Conferma',
  /** Default text in shared error text */
  'common.error': 'Errore',
  /** Default text in shared loader text / spinner lockup */
  'common.loading': 'Caricamento',
  /** The description of the reconnecting toast, explaining why documents can't be edited */
  'common.reconnecting.toast.description':
    'I documenti sono di sola lettura finché la connessione non viene ripristinata.',
  /** The title of the reconnecting toast */
  'common.reconnecting.toast.title': 'Tentativo di connessione in corso…',

  /** Tooltip when a variant has more than one condition that is not in the configured list. */
  'conditions.mismatch.multiple':
    'Questa variante usa condizioni che non sono più configurate. Modifica la variante per correggerla.',
  /** Tooltip when a stored condition key is not in the configured list. */
  'conditions.mismatch.unknown-key':
    'La condizione "{{key}}" non è presente nell\'elenco configurato. Modifica la variante per correggerla.',
  /** Tooltip when a stored condition value is not in the configured list for that key. */
  'conditions.mismatch.unknown-value':
    'Il valore "{{value}}" non è valido per "{{key}}". Modifica la variante per correggerla.',

  /** --- Configuration issues --- */
  /** Default label text on configuration issues button */
  'configuration-issues.button.label': 'Problemi di configurazione',
  /** Tooltip displayed on configuration issues button */
  'configuration-issues.button.tooltip': 'Trovati problemi di configurazione',

  /** The name of Content Agent, the product. */
  'content-agent': 'Content Agent',

  /** --- Content Variants open beta feedback --- */
  /** The label and tooltip for the icons that open the Content Variants feedback dialog */
  'content-variants.feedback.action': 'Invia feedback a Sanity',
  /** The question in the Content Variants feedback dialog that asks how easy the feature is to use */
  'content-variants.feedback.sentiment-label':
    'Quanto è facile o difficile creare e gestire versioni e varianti dei documenti?',
  /** The title of the Content Variants feedback dialog */
  'content-variants.feedback.title': 'Condividi con Sanity il tuo feedback su versioni e varianti',

  /** The fallback title for an ordering menu item if no localized titles are provided. */
  'default-menu-item.fallback-title': 'Ordina per {{title}}',

  /** Title for the default ordering/SortOrder if no orderings are provided and the caption field is found */
  'default-orderings.caption': 'Ordina per Didascalia',
  /** Title for the default ordering/SortOrder if no orderings are provided and the description field is found */
  'default-orderings.description': 'Ordina per Descrizione',
  /** Title for the default ordering/SortOrder if no orderings are provided and the header field is found */
  'default-orderings.header': 'Ordina per Intestazione',
  /** Title for the default ordering/SortOrder if no orderings are provided and the heading field is found */
  'default-orderings.heading': 'Ordina per Titolo',
  /** Title for the default ordering/SortOrder if no orderings are provided and the label field is found */
  'default-orderings.label': 'Ordina per Etichetta',
  /** Title for the default ordering/SortOrder if no orderings are provided and the name field is found */
  'default-orderings.name': 'Ordina per Nome',
  /** Title for the default ordering/SortOrder if no orderings are provided and the title field is found */
  'default-orderings.title': 'Ordina per Titolo',

  /** Toast shown when the command that registers a self-hosted studio is copied */
  'deploy-studio-command.copied': 'Comando copiato',
  /** Button that copies the command that registers a self-hosted studio */
  'deploy-studio-command.copy': 'Copia comando',
  /** Toast shown when the command that registers a self-hosted studio fails to copy */
  'deploy-studio-command.copy-failed': 'Impossibile copiare il comando',
  /** Description of the toast shown when the command that registers a self-hosted studio fails to copy */
  'deploy-studio-command.copy-failed.description': 'Seleziona il comando e copialo manualmente.',

  /** Menu item that opens Studio diagnostics */
  'diagnostics.menu-item': 'Diagnostica',

  /** Label for action that closes divergence inspector */
  'divergence.action.close.label': 'Chiudi',
  /** Label for action that marks divergence as resolved */
  'divergence.action.markResolved.label': 'Ignora',
  /** Label for action that moves inspector to the next divergence in the document */
  'divergence.action.next.label': 'Successivo',
  /** Label for action that moves inspector to the previous divergence in the document */
  'divergence.action.previous.label': 'Precedente',
  /** Label for action that replaces the node's value in the current version with its latest value in the upstream version */
  'divergence.action.takeFromUpstream.label': 'Copia dalla base',
  /** Verb to describe the node's value changed */
  'divergence.effect.changed': 'modificato',
  /** Summary of the change that occurred */
  'divergence.effect.summary': '{{title}} {{effect}} nella versione {{versionName}}',
  /** Description of the position of the current divergence being inspected, compared to the total count of divergences */
  'divergence.pagination': '{{position}} di {{count}}',
  /** Label for divergences in multiple nodes */
  'divergence.unresolved-divergence_many': undefined, // '{{count}} unresolved changes in {{versionName}} version'
  /** Label for divergence in a single node */
  'divergence.unresolved-divergence_one': 'Modifica non risolta nella versione {{versionName}}',
  /** Label for divergences in multiple nodes */
  'divergence.unresolved-divergence_other':
    '{{count}} modifiche non risolte nella versione {{versionName}}',

  /** --- Document inventory --- */
  /** The label for the button that opens the document group inventory */
  'document-group-inventory.action.manage-versions': 'Gestisci versioni',
  /**
   * The label used in the feedback dialog asking how easy the document group inventory is to use
   * @deprecated no longer in use
   */
  'document-group-inventory.feedback.sentiment-label':
    'Quanto è facile o difficile utilizzare il nuovo inventario delle versioni?',
  /** The question in the version inventory's feedback dialog in a studio without Content Variants */
  'document-group-inventory.feedback.versions-sentiment-label':
    'Quanto è facile o difficile creare e gestire le versioni dei documenti?',
  /** The title of the version inventory's feedback dialog in a studio without Content Variants */
  'document-group-inventory.feedback.versions-title':
    'Condividi con Sanity il tuo feedback sulle versioni',
  /** The label for the input that filters the variants in the document group inventory */
  'document-group-inventory.filter-string.label': 'Filtra {{subject}}',
  /** The title of the document group inventory panel, in its header */
  'document-group-inventory.panel-title': 'Inventario dei documenti',
  /** The document inventory title (singular) */
  'document-group-inventory.title': '{{count}} {{subject}}',
  /** The document inventory title (plural) */
  'document-group-inventory.title_many': undefined, // '{{count}} {{subject}}'
  /** The document inventory title (plural) */
  'document-group-inventory.title_one': '{{count}} {{subject}}',
  /** The document inventory title (plural) */
  'document-group-inventory.title_other': '{{count}} {{subject}}',
  /** The label text that indicates an item in the document group inventory is currently being viewed */
  'document-group-inventory.viewing-item-label': 'in visualizzazione',

  /** --- Document group --- */
  /** The label given to a document group's base variant */
  'document-group.base-variant': 'Tutti gli utenti (Predefinito)',
  /** The button in the inventory's action bar that clears the selection */
  'document-group.clear-selection': 'Cancella',
  /** The text of the actions that open the variant creation form and confirm the creation */
  'document-group.create-variant': 'Crea variante',
  /**
   * Describes the variant creation form's picker for the version the new variant starts from
   * @deprecated no longer in use
   */
  'document-group.create-variant.base-description': 'Da cosa parte',
  /**
   * The label of the variant creation form's picker for the version the new variant starts from
   * @deprecated no longer in use
   */
  'document-group.create-variant.base-label': 'Documento',
  /** An option of the variant creation form's picker for the version to start from, while Content Variants is switched on: the version's variant and the draft, release or published bundle it is in */
  'document-group.create-variant.base-option': '{{variantName}} · {{bundleName}}',
  /**
   * The default option of the variant creation form's picker for the version to start from, listed first: the version nearest to the picked variant and target, resolved when the version is created
   * @deprecated no longer in use
   */
  'document-group.create-variant.base-option-nearest': 'Versione più vicina',
  /** The text of the button that closes the variant creation form without creating anything */
  'document-group.create-variant.cancel-button.text': 'Annulla',
  /**
   * The text of the button that creates the variant picked in the variant creation form
   * @deprecated no longer in use: the form's confirm button reads `document-group.create-variant`
   */
  'document-group.create-variant.confirm': 'Crea variante',
  /** The header of the variant creation form. `<DocumentTitle/>` is the title of the document the variant is created for */
  'document-group.create-variant.description': 'Nuova variante di <DocumentTitle/>',
  /** Placeholder of the filter input in the variant creation form's pickers */
  'document-group.create-variant.filter-placeholder': 'Cerca…',
  /** The tooltip of the info button after the "Start from" title in the variant creation form: what the new version copies */
  'document-group.create-variant.form.base-info':
    'Scegli una versione da copiare, poi modifica solo ciò che deve essere diverso',
  /** The accessible name of the info button after the "Start from" title in the variant creation form */
  'document-group.create-variant.form.base-info-label': 'Informazioni su Parti da',
  /** The title of the variant creation form's picker for the version the new variant starts from */
  'document-group.create-variant.form.base-label': 'Parti da',
  /** The second line of the Drafts row in the variant creation form's "Add to" picker when the picked variant already has a draft, so Drafts cannot be picked */
  'document-group.create-variant.form.drafts-taken': 'Ha già una bozza',
  /** The second line of the Published row in the variant creation form's "Add to" picker (a workspace with drafts off) when the picked variant is already published, so Published cannot be picked */
  'document-group.create-variant.form.published-taken': 'Già pubblicato',
  /** The hint of the variant creation form's picker for the draft or release, shown while nothing is picked */
  'document-group.create-variant.form.target-hint': 'Scegli dove collocarla',
  /** The tooltip of the info button after the "Add to" title in the variant creation form: where the new version goes and when it is published */
  'document-group.create-variant.form.target-info':
    'La bozza o la release a cui si aggiunge questa versione',
  /** The accessible name of the info button after the "Add to" title in the variant creation form */
  'document-group.create-variant.form.target-info-label': 'Informazioni su Aggiungi a',
  /** The tooltip of the info button after the "Add to" title in a studio with content releases off */
  'document-group.create-variant.form.target-info-no-releases':
    'La bozza a cui si aggiunge questa versione',
  /** The tooltip of the info button after the "Add to" title in a studio with drafts off, where the new version is published */
  'document-group.create-variant.form.target-info-published':
    'Pubblicato, oppure la release a cui si aggiunge questa versione',
  /** The tooltip of the info button after the "Add to" title in a studio with drafts and content releases off */
  'document-group.create-variant.form.target-info-published-no-releases':
    'Questa versione è pubblicata',
  /** The title of the variant creation form's picker for the draft or release to create the variant in */
  'document-group.create-variant.form.target-label': 'Aggiungi a',
  /** The hint of the variant creation form's picker for the variant definition, shown while nothing is picked */
  'document-group.create-variant.form.variant-hint': 'Scegli chi la vede',
  /** The tooltip of the info button after the "Variant" title in the variant creation form: who sees the new version */
  'document-group.create-variant.form.variant-info':
    'Il pubblico a cui è destinata questa versione',
  /** The accessible name of the info button after the "Variant" title in the variant creation form */
  'document-group.create-variant.form.variant-info-label': 'Informazioni su Variante',
  /**
   * Describes the variant creation form's picker for the draft or release to create the variant in
   * @deprecated no longer in use
   */
  'document-group.create-variant.target-description': 'Dove si trova',
  /**
   * The label of the variant creation form's picker for the draft or release to create the variant in
   * @deprecated no longer in use
   */
  'document-group.create-variant.target-label': 'Destinazione',
  /**
   * Describes the variant creation form's picker for the variant definition to create
   * @deprecated no longer in use
   */
  'document-group.create-variant.variant-description': 'Chi vede questa variante',
  /** The label of the variant creation form's picker for the variant definition to create */
  'document-group.create-variant.variant-label': 'Variante',
  /** The text in the "Cancel" button in the confirm delete dialog that cancels the action */
  'document-group.delete.cancel-button.text': 'Annulla',
  /** Used in `document-group.delete.cdr-summary.title` */
  'document-group.delete.cdr-summary.document-count_many': undefined, // '{{count}} documents'
  /** Used in `document-group.delete.cdr-summary.title` */
  'document-group.delete.cdr-summary.document-count_one': '1 documento',
  /** Used in `document-group.delete.cdr-summary.title` */
  'document-group.delete.cdr-summary.document-count_other': '{{count}} documenti',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'document-group.delete.cdr-summary.subtitle_many': undefined, // 'Datasets: {{datasets}}'
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'document-group.delete.cdr-summary.subtitle_one': 'Dataset: {{datasets}}',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'document-group.delete.cdr-summary.subtitle_other': 'Dataset: {{datasets}}',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'document-group.delete.cdr-summary.subtitle_unavailable_many': undefined, // 'Unavailable datasets'
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'document-group.delete.cdr-summary.subtitle_unavailable_one': 'Dataset non disponibile',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'document-group.delete.cdr-summary.subtitle_unavailable_other': 'Dataset non disponibili',
  /** The text that appears in the title `<summary>` that includes the list of CDRs (plural) */
  'document-group.delete.cdr-summary.title_many': undefined, // '{{documentCount}} in {{count}} datasets'
  /** The text that appears in the title `<summary>` that includes the list of CDRs (singular) */
  'document-group.delete.cdr-summary.title_one': '{{documentCount}} in un altro dataset',
  /** The text that appears in the title `<summary>` that includes the list of CDRs (plural) */
  'document-group.delete.cdr-summary.title_other': '{{documentCount}} in {{count}} dataset',
  /** Appears when hovering over the copy button to copy */
  'document-group.delete.cdr-table.copy-id-button.tooltip': 'Copia ID negli appunti',
  /** The header for the dataset column in the list of cross-dataset references found */
  'document-group.delete.cdr-table.dataset.label': 'Dataset',
  /** The header for the document ID column in the list of cross-dataset references found */
  'document-group.delete.cdr-table.document-id.label': 'ID documento',
  /** The toast title when the copy button has been clicked but copying failed */
  'document-group.delete.cdr-table.id-copied-toast.title-failed':
    "Copia dell'ID documento non riuscita",
  /** The header for the project ID column in the list of cross-dataset references found */
  'document-group.delete.cdr-table.project-id.label': 'ID progetto',
  /** The label given to the delete action */
  'document-group.delete.confirm-button.text': 'Elimina',
  /** The message shown after deletion fails */
  'document-group.delete.error.message':
    'Si è verificato un errore durante il tentativo di eliminare questo documento. Di solito ciò significa che ci sono altri documenti che vi fanno riferimento.',
  /** Shown if there are references to other documents but the user does not have the permission to see the relevant document IDs */
  'document-group.delete.other-reference-count.title_many': undefined, // '{{count}} other references not shown'
  /** Shown if there are references to other documents but the user does not have the permission to see the relevant document IDs */
  'document-group.delete.other-reference-count.title_one': '1 altro riferimento non mostrato',
  /** Shown if there are references to other documents but the user does not have the permission to see the relevant document IDs */
  'document-group.delete.other-reference-count.title_other':
    '{{count}} altri riferimenti non mostrati',
  /** Text in the tooltip of this component if hovering over the info icon */
  'document-group.delete.other-reference-count.tooltip':
    'Non è possibile visualizzare i metadati per questi riferimenti a causa di un token di accesso mancante per i dataset correlati.',
  /** Appears when unable to render a document preview in the referring document list */
  'document-group.delete.preview-item.preview-unavailable.subtitle': 'ID: {{documentId}}',
  /** Appears when unable to render a document preview in the referring document list */
  'document-group.delete.preview-item.preview-unavailable.title': 'Anteprima non disponibile',
  /** Tells the user the count of how many other referring documents there are before listing them. (plural) */
  'document-group.delete.referring-document-count.text_many': undefined, // '{{count}} documents refer to “<DocumentTitle/>”'
  /** Tells the user the count of how many other referring documents there are before listing them. (singular) */
  'document-group.delete.referring-document-count.text_one':
    '1 documento fa riferimento a "<DocumentTitle/>"',
  /** Tells the user the count of how many other referring documents there are before listing them. (plural) */
  'document-group.delete.referring-document-count.text_other':
    '{{count}} documenti fanno riferimento a "<DocumentTitle/>"',
  /** Describes the list of documents that refer to the one trying to be deleted (delete) */
  'document-group.delete.referring-documents-descriptor.text':
    'Potrebbe non essere possibile eliminare "<DocumentTitle/>" perché i seguenti documenti vi fanno riferimento:',
  /** Header of the delete dialog. `count` controls pluralization; `subject` is a translated noun (see `document-group.subject.*`) (plural) */
  'document-group.delete.title_many': undefined, // 'Delete {{count}} {{subject}}'
  /** Header of the delete dialog. `count` controls pluralization; `subject` is a translated noun (see `document-group.subject.*`) (singular) */
  'document-group.delete.title_one': 'Elimina {{count}} {{subject}}',
  /** Header of the delete dialog. `count` controls pluralization; `subject` is a translated noun (see `document-group.subject.*`) (plural) */
  'document-group.delete.title_other': 'Elimina {{count}} {{subject}}',
  /** The label for the action that clears every selected variant in the document group inventory */
  'document-group.deselect-all': 'Deseleziona tutto',
  /** An audience row in the versions flyout, detail: when the audience was last edited, for one that was never published ("edited 2 hr ago") */
  'document-group.flyout.audience.detail.edited': 'modificato {{date}}',
  /** An audience row in the versions flyout, detail: the unscheduled release the audience is waiting in, for one that was never published */
  'document-group.flyout.audience.detail.in-release': 'in {{releaseTitle}}',
  /** An audience row in the versions flyout, detail: how many other releases the audience is in (plural) */
  'document-group.flyout.audience.detail.more-releases_many': undefined, // '+{{count}} releases'
  /** An audience row in the versions flyout, detail: how many other releases the audience is in (singular) */
  'document-group.flyout.audience.detail.more-releases_one': '+{{count}} release',
  /** An audience row in the versions flyout, detail: how many other releases the audience is in (plural) */
  'document-group.flyout.audience.detail.more-releases_other': '+{{count}} release',
  /** An audience row in the versions flyout, detail: the release the audience is waiting in has no publish time */
  'document-group.flyout.audience.detail.no-date-set': 'nessuna data impostata',
  /** An audience row in the versions flyout, detail: the audience also has a draft, which does not go out with the scheduled release */
  'document-group.flyout.audience.detail.unpublished-edits': 'modifiche non pubblicate',
  /** An audience row in the versions flyout, lead: the audience was never published and goes live for the first time when a scheduled release publishes. `date` is the release's publish time */
  'document-group.flyout.audience.lead.first-publish-scheduled':
    'Prima pubblicazione programmata {{date}}',
  /** An audience row in the versions flyout, lead: nothing is live for this audience yet */
  'document-group.flyout.audience.lead.not-published-yet': 'Non ancora pubblicato',
  /** An audience row in the versions flyout, lead: published, nothing pending. `date` is a relative time ("3 wk ago") */
  'document-group.flyout.audience.lead.published': 'Pubblicato {{date}}',
  /** An audience row in the versions flyout, lead: a draft that is not published yet */
  'document-group.flyout.audience.lead.unpublished-edits': 'Modifiche non pubblicate',
  /** An audience row in the versions flyout, lead: what is published changes when a scheduled release publishes. `date` is the release's publish time */
  'document-group.flyout.audience.lead.update-scheduled': 'Aggiornamento programmato {{date}}',
  /** An audience row in the versions flyout, lead: a published audience has an update in a release with no publish time */
  'document-group.flyout.audience.lead.update-waiting':
    'Aggiornamento in attesa in {{releaseTitle}}',
  /** An audience row in the versions flyout, lead: a scheduled release with this audience in it has gone out. `date` is a relative time ("2 hr ago") */
  'document-group.flyout.audience.lead.updated': 'Aggiornato {{date}}',
  /** Tooltip and accessible name of the avatars on a row of the versions flyout: one person is editing that audience */
  'document-group.flyout.avatars.one': '{{displayName}} sta modificando',
  /** Tooltip and accessible name of the avatars on a row of the versions flyout: more than one person is editing that audience. `count` is the number of other people (plural) */
  'document-group.flyout.avatars.other_many': undefined, // '{{displayName}} and {{count}} others are editing'
  /** Tooltip and accessible name of the avatars on a row of the versions flyout: more than one person is editing that audience. `count` is the number of other people (singular) */
  'document-group.flyout.avatars.other_one':
    '{{displayName}} e {{count}} altra persona stanno modificando',
  /** Tooltip and accessible name of the avatars on a row of the versions flyout: more than one person is editing that audience. `count` is the number of other people (plural) */
  'document-group.flyout.avatars.other_other':
    '{{displayName}} e altre {{count}} persone stanno modificando',
  /** The count at the end of the versions flyout's last row, when the flyout lists only its first audiences: how many it does not show */
  'document-group.flyout.footer.hidden-count': '+{{count}}',
  /** The accessible name of that count (plural) */
  'document-group.flyout.footer.hidden-count.aria-label_many': undefined, // '{{count}} more'
  /** The accessible name of that count (singular) */
  'document-group.flyout.footer.hidden-count.aria-label_one': '{{count}} altro',
  /** The accessible name of that count (plural) */
  'document-group.flyout.footer.hidden-count.aria-label_other': '{{count}} altri',
  /** The last row of the versions flyout on a document list row, when the inventory has more than the flyout shows: opens the document group inventory */
  'document-group.flyout.manage-all-versions': 'Gestisci tutte le versioni',
  /** Accessible name of the versions flyout on a document list row */
  'document-group.flyout.title': 'Versioni',
  /** Accessible summary of a search result's or reference preview's status marks, while the document group inventory is enabled (several versions) */
  'document-group.marks.label_many': undefined, // '{{count}} versions'
  /** Accessible summary of a search result's or reference preview's status marks, while the document group inventory is enabled (one version) */
  'document-group.marks.label_one': '{{count}} versione',
  /** Accessible summary of a search result's or reference preview's status marks, while the document group inventory is enabled (several versions) */
  'document-group.marks.label_other': '{{count}} versioni',
  /** The action in the header of a scheduled release's set in the inventory: opens a dialog that unschedules the release */
  'document-group.release.unschedule.action': 'Annulla pianificazione',
  /** The confirm button of that dialog */
  'document-group.release.unschedule.confirm': 'Annulla pianificazione della release',
  /** The text of that dialog: unscheduling acts on every document in the release */
  'document-group.release.unschedule.description':
    'Tutti i documenti di questa release non saranno più pianificati, non solo questo. Puoi pianificare di nuovo la release da Releases.',
  /** The toast when unscheduling a release from the inventory fails. `title` is the release's title */
  'document-group.release.unschedule.error': 'Impossibile annullare la pianificazione di {{title}}',
  /** The title of the dialog that unschedules a release from the inventory. `title` is the release's title */
  'document-group.release.unschedule.title': 'Annullare la pianificazione di {{title}}?',
  /** The tooltip of that action */
  'document-group.release.unschedule.tooltip':
    'Annulla la pianificazione della release per poter modificare le sue versioni',
  /** The action in the header of a scheduled draft's set in the inventory: opens a dialog that pauses its schedule, as Studio calls unscheduling a scheduled draft */
  'document-group.scheduled-draft.pause.action': 'Sospendi',
  /** The confirm button of that dialog */
  'document-group.scheduled-draft.pause.confirm': 'Sospendi pianificazione',
  /** The text of that dialog: only this document is affected, and the publish date is kept */
  'document-group.scheduled-draft.pause.description':
    'Questo documento non sarà più pianificato. La data di pubblicazione viene mantenuta, quindi puoi pianificarlo di nuovo da Scheduled drafts.',
  /** The toast when pausing a scheduled draft from the inventory fails */
  'document-group.scheduled-draft.pause.error':
    'Impossibile sospendere la pubblicazione pianificata',
  /** The title of the dialog that pauses a scheduled draft from the inventory */
  'document-group.scheduled-draft.pause.title': 'Sospendere la pubblicazione pianificata?',
  /** The tooltip of that action */
  'document-group.scheduled-draft.pause.tooltip':
    'Sospendi la pianificazione per poter modificare questo documento',
  /** The action in the header of a paused scheduled draft's set in the inventory: opens the schedule dialog to schedule it again */
  'document-group.scheduled-draft.schedule.action': 'Pianifica',
  /** The toast when scheduling a paused scheduled draft from the inventory fails */
  'document-group.scheduled-draft.schedule.error': 'Impossibile pianificare la pubblicazione',
  /** The tooltip of that action */
  'document-group.scheduled-draft.schedule.tooltip':
    'Pianifica di nuovo la pubblicazione di questo documento',
  /** The tooltip of that action while the version has validation errors, which keep it from being scheduled */
  'document-group.scheduled-draft.schedule.validation-errors':
    'Correggi gli errori di convalida in questa versione prima di pianificarla',
  /** The number of variants currently selected in the document group inventory */
  /** Accessible name of a group checkbox in the document group inventory, which selects every version in the group */
  'document-group.select-group': 'Seleziona tutto in {{name}}',
  /** Accessible name of a version's checkbox in the document group inventory */
  'document-group.select-version': 'Seleziona {{name}}',
  /** Why a version in a scheduled draft (a release of one document) cannot be selected for deletion in the document group inventory */
  'document-group.select.blocked.scheduled-draft':
    'Pubblicazione pianificata · sospendi la pianificazione per modificare questa versione',
  /** The tooltip on the lock of a set header whose scheduled draft is scheduled, so none of its versions can be selected */
  'document-group.select.blocked.scheduled-draft-group':
    'Pubblicazione pianificata · sospendi la pianificazione per modificare queste versioni',
  /** Why a version in a scheduled release cannot be selected for deletion in the document group inventory */
  'document-group.select.blocked.scheduled-release':
    'Pianificata · annulla la pianificazione della release per modificare questa versione',
  /** The tooltip on the lock of a set header whose release is scheduled, so none of its versions can be selected */
  'document-group.select.blocked.scheduled-release-group':
    'Pianificata · annulla la pianificazione della release per modificare queste versioni',
  /**
   * The second line of a set header in the document group inventory when none of its versions can be selected because its release is scheduled. Short, so it fits the narrow panel; the checkbox's tooltip has the full reason
   * @deprecated no longer in use
   */
  'document-group.select.blocked.scheduled-release-note':
    'Programmata, quindi non può essere modificata',
  /** The number of variants currently selected in the document group inventory */
  'document-group.selected-count': 'Selezionate: {{count}}',
  /** Last line of the document versions popover, counting the versions it does not list (plural) */
  'document-group.status.more_many': undefined, // 'and {{count}} more versions'
  /** Last line of the document versions popover, counting the versions it does not list (singular) */
  'document-group.status.more_one': 'e ancora {{count}} versione',
  /** Last line of the document versions popover, counting the versions it does not list (plural) */
  'document-group.status.more_other': 'e altre {{count}} versioni',
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (plural) */
  'document-group.subject.variant_many': undefined, // 'variants'
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (singular) */
  'document-group.subject.variant_one': 'variante',
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (plural) */
  'document-group.subject.variant_other': 'varianti',
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (plural) */
  'document-group.subject.version_many': undefined, // 'versions'
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (singular) */
  'document-group.subject.version_one': 'versione',
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (plural) */
  'document-group.subject.version_other': 'versioni',
  /** A version that was never published: its status line, with `status` the usual edited text, followed by a note */
  'document-group.version.not-published-yet': '{{status}} · non ancora pubblicata',
  /**
   * The second line of the inventory's ghost row: in Drafts, the open audience has no draft yet, and
   * the first edit in the form creates it
   */
  'document-group.version.pending-draft': 'Non ancora creata',
  /** The tooltip on the inventory's ghost row, which says how its draft gets created */
  'document-group.version.pending-draft.tooltip': 'Modifica il modulo per creare questa bozza',
  /** Accessible name of the avatars on a version row in the document group inventory, naming the people who have that version open (plural) */
  'document-group.version.presence_many': undefined, // '{{names}} have this version open'
  /** Accessible name of the avatars on a version row in the document group inventory, naming the people who have that version open (singular) */
  'document-group.version.presence_one': '{{names}} ha aperto questa versione',
  /** Accessible name of the avatars on a version row in the document group inventory, naming the people who have that version open (plural) */
  'document-group.version.presence_other': '{{names}} hanno aperto questa versione',
  /** The label text that indicates a version in the document group is served for the selected perspective and variant */
  'document-group.version.served': 'Servita',
  /** The label text that indicates a base version in the document group is served because the selected variant has no version */
  'document-group.version.served-instead': 'Servita al suo posto',
  /** The tooltip for the badges that indicate which version in the document group is served for the selected perspective and variant */
  'document-group.version.served.tooltip':
    'Un visitatore corrispondente alla perspective selezionata vedrà questa versione.',

  /** Label to show in the document footer indicating the creation date of the document */
  'document-status.created': 'Creato il {{date}}',
  /** Label to show in the document status indicating the date of the status */
  'document-status.date': '{{date}}',
  /** Label to show in the document footer indicating the last edited date of the document */
  'document-status.edited': 'Modificato il {{date}}',
  /** Label to show in the document footer status line when a document was last published */
  'document-status.last-published': 'Ultima pubblicazione',
  /** Label to show in the document footer indicating the document is not published*/
  'document-status.not-published': 'Non pubblicato',
  /** Label to show in the document footer indicating the published date of the document */
  'document-status.published': 'Pubblicato il {{date}}',
  /** Label to show in document versions status for a published (non-live-edit) document */
  'document-status.published-at': 'Pubblicato il {{date}}',
  /** Label to show in the document footer indicating the revision from date of the document */
  'document-status.revision-from': 'Revisione del <em>{{date}}</em>',
  /** Label to show in the document footer indicating that the revision was not found */
  'document-status.revision-not-found': 'Revisione non trovata',
  /** Accessible label of the outline diamond on a document list row: the document has no version for the selected variant, so its status marks describe the Default version. `variant` is the variant's title */
  'document-status.variant-mark.no-version':
    'Nessuna versione {{variant}}, viene mostrata quella predefinita',
  /** Accessible label of the filled diamond on a document list row: the status marks describe the document's version for the selected variant. `variant` is the variant's title */
  'document-status.variant-mark.version': 'Versione {{variant}}',

  /** Toast description shown when saving changes is taking longer than expected */
  'document-store.slow-commit.description': 'Le modifiche sono ancora in fase di salvataggio.',
  /** Toast title shown when saving changes is taking longer than expected */
  'document-store.slow-commit.title': 'Il salvataggio sta richiedendo più tempo del previsto',

  /**
   * Toast description shown when a document's initial value could not be
   * resolved. Includes the underlying error message.
   */
  'document.initial-value.error.description':
    'Il documento è stato aperto con un valore vuoto. {{errorMessage}}',
  /** Toast title shown when a document's initial value could not be resolved */
  'document.initial-value.error.title': 'Impossibile risolvere il valore iniziale',
  /** Label to indicate that a document type was not found */
  'document.type.not-found': 'Tipo di documento "{{type}}" non trovato',

  /** Error message shown when an action cannot be performed */
  'errors.unable-to-perform-action': 'Impossibile eseguire questa azione',

  /** The value of the <code>_key</code> property must be a unique string. */
  'form.error.duplicate-keys-alert.details.additional-description':
    'Il valore della proprietà <code>_key</code> deve essere una stringa unica.',
  /** This usually happens when items are created using an API client, and the <code>_key</code> property of each elements has been generated non-uniquely. */
  'form.error.duplicate-keys-alert.details.description':
    'Questo di solito accade quando gli elementi vengono creati utilizzando un client API, e la proprietà <code>_key</code> di ciascun elemento è stata generata in modo non univoco.',
  /** Developer info */
  'form.error.duplicate-keys-alert.details.title': 'Informazioni per sviluppatori',
  /** Generate unique keys */
  'form.error.duplicate-keys-alert.generate-button.text': 'Genera chiavi uniche',
  /** Several items in this list share the same identifier (key). Every item must have an unique identifier. */
  'form.error.duplicate-keys-alert.summary':
    'Diversi elementi in questa lista condividono lo stesso identificatore (chiave). Ogni elemento deve avere un identificatore unico.',
  /** Non-unique keys */
  'form.error.duplicate-keys-alert.title': 'Chiavi non uniche',
  /** Error text shown when a field with a given name cannot be found in the schema or is conditionally hidden but explicitly told to render  */
  'form.error.field-not-found':
    'Campo "{{fieldName}}" non trovato tra i membri – verifica che sia definito nello schema e che non sia stato nascosto condizionalmente.',
  /** Add missing keys */
  'form.error.missing-keys-alert.add-button.text': 'Aggiungi chiavi mancanti',
  /** The value of the <code>_key</code> property must be a unique string. */
  'form.error.missing-keys-alert.details.additional-description':
    'Il valore della proprietà <code>_key</code> deve essere una stringa univoca.',
  /** This usually happens when items are created using an API client, and the <code>_key</code> property has not been included. */
  'form.error.missing-keys-alert.details.description':
    'Questo di solito accade quando gli elementi vengono creati utilizzando un client API, e la proprietà <code>_key</code> non è stata inclusa.',
  /** Developer info */
  'form.error.missing-keys-alert.details.title': 'Informazioni per sviluppatori',
  /** Some items in the list are missing their keys. This must be fixed in order to edit the list. */
  'form.error.missing-keys-alert.summary':
    'Alcuni elementi della lista sono privi delle loro chiavi. Questo deve essere corretto per poter modificare la lista.',
  /** Missing keys */
  'form.error.missing-keys-alert.title': 'Chiavi mancanti',
  /** This usually happens when items are created using an API client, or when a custom input component has added invalid data to the list. */
  'form.error.mixed-array-alert.details.description':
    'Questo di solito accade quando gli elementi vengono creati utilizzando un client API, o quando un componente di input personalizzato ha aggiunto dati non validi alla lista.',
  /** Developer info */
  'form.error.mixed-array-alert.details.title': 'Informazioni per sviluppatori',
  /**  Remove non-object values */
  'form.error.mixed-array-alert.remove-button.text': 'Rimuovi valori non oggetto',
  /** Some items in this list are not objects. This must be fixed in order to edit the list. */
  'form.error.mixed-array-alert.summary':
    'Alcuni elementi in questa lista non sono oggetti. Questo deve essere corretto per poter modificare la lista.',
  /** Invalid list values */
  'form.error.mixed-array-alert.title': 'Valori della lista non validi',
  /** Error text shown when form is unable to find an array item at a given indexed path */
  'form.error.no-array-item-at-index':
    "Nessun elemento dell'array all'indice <code>{{index}}</code> trovato nel percorso <code>{{path}}</code>",
  /** Error text shown when form is unable to find an array item at a given keyed path */
  'form.error.no-array-item-at-key':
    'Nessun elemento dell\'array con `_key` <code>"{{key}}"</code> trovato nel percorso <code>{{path}}</code>',
  /** The title above the error call stack output related to the crash */
  'form.error.unhandled-runtime-error.call-stack.title': 'Call Stack:',
  /** The title above the error component stack provided by React's underlying ErrorBoundary component */
  'form.error.unhandled-runtime-error.component-stack.title': 'Component Stack:',
  /** The error message for the unhandled error that crashed the Input component during render */
  'form.error.unhandled-runtime-error.error-message': 'Errore: {{message}}',
  /** The title for the error card rendered inside a field in place of a crashing input */
  'form.error.unhandled-runtime-error.title': 'Errore di Runtime non gestito',
  /** Tooltip / accessible label for the field actions overflow menu button */
  'form.field.actions-menu.title': 'Azioni campo',
  /** Form field deprecated label */
  'form.field.deprecated-label': 'deprecato',
  /** Fallback title shown above field if it has no defined title */
  'form.field.untitled-field-label': 'Senza titolo',
  /** Accessibility label for the icon that indicates the field has a validation error */
  'form.validation.has-error-aria-label': 'Presenta un errore',
  /** Accessibility label for the icon that indicates the field has validation information */
  'form.validation.has-info-aria-label': 'Presenta informazioni',
  /** Accessibility label for the icon that indicates the field has a validation warning */
  'form.validation.has-warning-aria-label': 'Presenta un avviso',
  'form.validation.summary.errors-count_many': undefined, // '{{count}} errors'
  /** Text shown when summarizing validation information, when the field has one or more errors */
  'form.validation.summary.errors-count_one': '{{count}} errore',
  'form.validation.summary.errors-count_other': '{{count}} errori',
  'form.validation.summary.warnings-count_many': undefined, // '{{count}} warnings'
  /** Text shown when summarizing validation information, when the field has one or more warnings */
  'form.validation.summary.warnings-count_one': '{{count}} avviso',
  'form.validation.summary.warnings-count_other': '{{count}} avvisi',

  'free-trial.tooltip.days-count_many': undefined, // '{{count}} days left in trial'
  /** Tooltip for free trial navbar button indicating remaining days */
  'free-trial.tooltip.days-count_one': '{{count}} giorno rimanente nel periodo di prova',
  'free-trial.tooltip.days-count_other': '{{count}} giorni rimanenti nel periodo di prova',
  /** Tooltip for free trial navbar button, once trial has ended */
  'free-trial.tooltip.trial-finished': 'Aggiorna il tuo progetto',

  /**
   * Label for "contact sales" call to action
   * These are titles for fallback links in the event the help & resources endpoint isn't able to be fetched
   */
  'help-resources.action.contact-sales': 'Contatta le vendite',
  /**
   * Label for "help and support" call to action
   * These are titles for fallback links in the event the help & resources endpoint isn't able to be fetched
   */
  'help-resources.action.help-and-support': 'Aiuto e supporto',
  /**
   * Label for "join our community" call to action
   * These are titles for fallback links in the event the help & resources endpoint isn't able to be fetched
   */
  'help-resources.action.join-our-community': 'Unisciti alla nostra comunità',
  /** Information for what the latest sanity version is */
  'help-resources.latest-sanity-version': "L'ultima versione è {{latestVersion}}",
  /** Text for link to register a studio */
  'help-resources.register-studio': 'Registra studio',
  /** Explains the command in the dialog that "Register studio" opens */
  'help-resources.register-studio-dialog.description':
    'Esegui questo comando dalla cartella del progetto dello studio. Registra lo studio nel tuo progetto, lo aggiunge alla Dashboard e ne distribuisce lo schema.',
  /** Link to the docs from the dialog that "Register studio" opens */
  'help-resources.register-studio-dialog.learn-more': 'Scopri come registrare gli studio',
  /** Title of the dialog that "Register studio" opens */
  'help-resources.register-studio-dialog.title': 'Registra questo studio',
  /** Name of the sanity studio */
  'help-resources.studio': 'Sanity Studio',
  /** Menu item for registered studios (i.e. copies app id) */
  'help-resources.studio-app-id': 'ID app',
  /** Menu item for reloading Studio to update */
  'help-resources.studio-auto-update-now': 'Ricarica per aggiornare alla v{{newVersion}}',
  /** Information for what studio version the current studio is running */
  'help-resources.studio-version': 'Versione di Sanity Studio {{studioVersion}}',
  /** Subtitle for the studio version menu item when the running or pinned version is deprecated */
  'help-resources.studio-version-deprecated': 'v{{version}} è obsoleta',
  /** Title for help and resources menus */
  'help-resources.title': 'Aiuto e risorse',
  /** Label for studio's which are up to date */
  'help-resources.up-to-date': 'Aggiornato',
  /** Version text */
  'help-resources.version': 'v{{version}}',

  /** Accessibility label for the close button of the incoming references inspector */
  'incoming-references.close-button-aria-label': 'Chiudi i riferimenti in entrata',
  /**Incoming references inspector title */
  'incoming-references.title': 'Riferimenti in entrata',

  /** Text for button to cancel an ongoing upload */
  'input.files.common.cancel-upload': 'Annulla',
  /** Text for menuitem upload button default asset source */
  'input.files.common.upload-placeholder.file-input-button.default-source.badge': 'Predefinito',
  /** Text for file input button in upload placeholder */
  'input.files.common.upload-placeholder.file-input-button.text': 'Carica',
  /** Uploading <FileName/> */
  'input.files.common.upload-progress': 'Caricamento in corso <FileName/>',
  /** The referenced document cannot be opened, because the URL failed to be resolved */
  'input.reference.document-cannot-be-opened.failed-to-resolve-url':
    "Questo documento non può essere aperto (impossibile risolvere l'URL allo Studio)",

  /** Label for adding item after a specific array item */
  'inputs.array.action.add-after': 'Aggiungi elemento dopo',
  /** Label for adding item before a specific array item */
  'inputs.array.action.add-before': 'Aggiungi elemento prima',
  /** Label for adding array item action when the schema allows for only one schema type */
  'inputs.array.action.add-item': 'Aggiungi elemento',
  /**
   * Label for adding one array item action when the schema allows for multiple schema types,
   * eg. will prompt the user to select a type once triggered
   */
  'inputs.array.action.add-item-select-type': 'Aggiungi elemento...',
  /** Label for copying an array item  */
  'inputs.array.action.copy': 'Copia',
  /** Array drag handle button tooltip */
  'inputs.array.action.drag.tooltip': 'Trascina per riordinare',
  /** Label for duplicating an array item  */
  'inputs.array.action.duplicate': 'Duplica',
  /** Label for editing the item of a specific type, eg "Edit Person" */
  'inputs.array.action.edit': 'Modifica {{itemTypeTitle}}',
  /** Tooltip text explaining why adding items is disabled when array max is reached */
  'inputs.array.action.max-reached': 'Numero massimo di elementi raggiunto',
  /** Label for removing an array item action  */
  'inputs.array.action.remove': 'Rimuovi',
  /** Label for removing action when an array item has an error  */
  'inputs.array.action.remove-invalid-item': 'Rimuovi',
  /** Label for expanding a collapsed array to show every item */
  'inputs.array.action.show-all-items_many': undefined, // 'Show all {{count}} items'
  /** Label for expanding a collapsed array to show every item */
  'inputs.array.action.show-all-items_one': 'Mostra 1 elemento',
  /** Label for expanding a collapsed array to show every item */
  'inputs.array.action.show-all-items_other': 'Mostra tutti i {{count}} elementi',
  /** Label for collapsing an expanded array back to a limited number of items */
  'inputs.array.action.show-fewer-items': 'Mostra meno elementi',
  /** Label for viewing the item of a specific type, eg "View Person" */
  'inputs.array.action.view': 'Visualizza {{itemTypeTitle}}',
  /** Error description for the array item tooltip that explains that the current item can still be moved or deleted but not edited since the schema definition is not found */
  'inputs.array.error.can-delete-but-no-edit-description':
    'Puoi ancora spostare o eliminare questo elemento, ma non può essere modificato poiché la definizione dello schema per il suo tipo non è reperibile.',
  /** Error description for toast when array could not resolve the initial value */
  'inputs.array.error.cannot-resolve-initial-value-description':
    'Impossibile calcolare il valore iniziale per il tipo {{schemaTypeTitle}}: {{errorMessage}}.',
  /** Error label for toast when array could not resolve the initial value */
  'inputs.array.error.cannot-resolve-initial-value-title':
    'Impossibile risolvere il valore iniziale per il tipo: {{schemaTypeTitle}}: {{errorMessage}}.',
  /** Error label for toast when trying to upload multiple array items of a type that cannot be converted to array */
  'inputs.array.error.cannot-upload-unable-to-convert_many': undefined, // 'The following items can\'t be uploaded because there\'s no known conversion from content types to array item:'
  /** Error label for toast when trying to upload one array item of a type that cannot be converted to array */
  'inputs.array.error.cannot-upload-unable-to-convert_one':
    "L'elemento seguente non può essere caricato perché non esiste una conversione nota dal tipo di contenuto a elemento dell'array:",
  /** Error label for toast when trying to upload multiple array items of a type that cannot be converted to array */
  'inputs.array.error.cannot-upload-unable-to-convert_other':
    "Gli elementi seguenti non possono essere caricati perché non esiste una conversione nota dai tipi di contenuto a elemento dell'array:",
  /** Error description for the array item tooltip that explains that the current type item is not valid for the list  */
  'inputs.array.error.current-schema-not-declare-description':
    'Lo schema attuale non dichiara elementi di tipo <code>{{typeName}}</code> come validi per questa lista. Questo potrebbe significare che il tipo è stato rimosso come elemento valido, o che qualcun altro lo ha aggiunto al proprio schema locale che non è ancora stato distribuito.',
  /** Error description to show how the item is being represented in the json format */
  'inputs.array.error.json-representation-description': 'Rappresentazione JSON di questo elemento:',
  /** Error description for the array item tooltip that explains what the error means with more context */
  'inputs.array.error.type-is-incompatible-prompt':
    'Elemento di tipo <code>{{typeName}}</code> non valido per questa lista',
  /** Error title for when an item type within an array input is incompatible, used in the tooltip */
  'inputs.array.error.type-is-incompatible-title': 'Perché sta succedendo?',
  /** Error label for unexpected errors in the Array Input */
  'inputs.array.error.unexpected-error': 'Errore Inaspettato: {{error}}',
  /** Label for the array insert menu all items filter  */
  'inputs.array.insert-menu.filter.all-items': 'Tutti',
  /** Label for when the array insert menu search shows no items */
  'inputs.array.insert-menu.search.no-results': 'Nessun elemento trovato',
  /** Placeholder for the array insert menu search field */
  'inputs.array.insert-menu.search.placeholder': 'Cerca',
  /** Tooltip for the array insert menu grid view toggle */
  'inputs.array.insert-menu.toggle-grid-view.tooltip': 'Attiva/disattiva la vista griglia',
  /** Tooltip for the array insert menu list view toggle */
  'inputs.array.insert-menu.toggle-list-view.tooltip': 'Attiva/disattiva la vista elenco',
  /** Label for when the array input doesn't have any items */
  'inputs.array.no-items-label': 'Nessun elemento',
  /** Label for read only array fields */
  'inputs.array.read-only-label': 'Questo campo è di sola lettura',
  /** Label for when the array input is resolving the initial value for the item */
  'inputs.array.resolving-initial-value': 'Risolvendo il valore iniziale…',
  /** Tooltip content when boolean input is disabled */
  'inputs.boolean.disabled': 'Disabilitato',
  /** Warning label when selected datetime is in the past */
  'inputs.dateTime.past-date-warning': 'Seleziona una data futura.',
  /** Placeholder value for datetime input */
  'inputs.datetime.placeholder': 'es. {{example}}',
  /** Acessibility label for button to open file options menu */
  'inputs.file.actions-menu.file-options.aria-label': 'Apri il menu delle opzioni del file',
  /** Unknown member kind: `{{kind}}` */
  'inputs.file.error.unknown-member-kind': 'Tipo di membro sconosciuto: {{kind}}',
  /** The value of this field is not a valid file. Resetting this field will let you choose a new file. */
  'inputs.file.invalid-file-warning.description':
    'Il valore di questo campo non è un file valido. Reimpostando questo campo potrai scegliere un nuovo file.',
  /** Reset value */
  'inputs.file.invalid-file-warning.reset-button.text': 'Reimposta valore',
  /** Invalid file value */
  'inputs.file.invalid-file-warning.title': 'Valore del file non valido',
  /** The upload could not be completed at this time. */
  'inputs.file.upload-failed.description':
    'Il caricamento non può essere completato in questo momento.',
  /** Upload failed */
  'inputs.file.upload-failed.title': 'Caricamento fallito',
  /** Private access policy badge label */
  'inputs.files.common.access-policy.private.label': 'Asset privato',
  /** Private access policy badge tooltip */
  'inputs.files.common.access-policy.private.tooltip': 'Accesso CDN limitato agli URL firmati',
  /** Clear field */
  'inputs.files.common.actions-menu.clear-field.label': 'Pulisci campo',
  /** Copy URL */
  'inputs.files.common.actions-menu.copy-url.label': 'Copia URL',
  /** Download */
  'inputs.files.common.actions-menu.download.label': 'Scarica',
  /** The URL is copied to the clipboard */
  'inputs.files.common.actions-menu.notification.url-copied': "L'URL è stato copiato negli appunti",
  /** Open in source */
  'inputs.files.common.actions-menu.open-in-source.label': 'Apri in {{sourceName}}',
  /** Replace */
  'inputs.files.common.actions-menu.replace.label': 'Sostituisci',
  /** Upload */
  'inputs.files.common.actions-menu.upload.label': 'Carica',
  /** Drop to upload */
  'inputs.files.common.drop-message.drop-to-upload': 'Rilascia per caricare',
  /** Drop to upload `{{count}}` files */
  'inputs.files.common.drop-message.drop-to-upload-multi_many': undefined, // 'Drop to upload {{count}} files'
  /** Drop to upload `{{count}}` file */
  'inputs.files.common.drop-message.drop-to-upload-multi_one':
    'Trascina per caricare {{count}} file',
  /** Drop to upload `{{count}}` files */
  'inputs.files.common.drop-message.drop-to-upload-multi_other':
    'Trascina per caricare {{count}} files',
  /** Can't upload any of these files here */
  'inputs.files.common.drop-message.drop-to-upload.no-accepted-file-message_many': undefined, // 'Can\'t upload any of these files here'
  /** Can't upload this file here */
  'inputs.files.common.drop-message.drop-to-upload.no-accepted-file-message_one':
    'Non è possibile caricare questo file qui',
  /** Can't upload any of these files here */
  'inputs.files.common.drop-message.drop-to-upload.no-accepted-file-message_other':
    'Non è possibile caricare nessuno di questi files qui',
  /** `{{count}}` files can't be uploaded here */
  'inputs.files.common.drop-message.drop-to-upload.rejected-file-message_many': undefined, // '{{count}} files can\'t be uploaded here'
  /** `{{count}}` file can't be uploaded here */
  'inputs.files.common.drop-message.drop-to-upload.rejected-file-message_one':
    '{{count}} file non può essere caricato qui',
  /** `{{count}}` files can't be uploaded here */
  'inputs.files.common.drop-message.drop-to-upload.rejected-file-message_other':
    '{{count}} files non possono essere caricati qui',
  'inputs.files.common.placeholder.cannot-upload-some-files_many': undefined, // 'Cannot upload {{count}} files'
  /** Cannot upload `{{count}}` files */
  'inputs.files.common.placeholder.cannot-upload-some-files_one': 'Impossibile caricare il file',
  'inputs.files.common.placeholder.cannot-upload-some-files_other':
    'Impossibile caricare {{count}} file',
  /** Drag or paste type here */
  'inputs.files.common.placeholder.drag-or-paste-to-upload_file': 'Trascina o incolla qui il file',
  /** Drag or paste image here */
  'inputs.files.common.placeholder.drag-or-paste-to-upload_image':
    'Trascina o incolla qui l’immagine',
  /** Drop to upload file */
  'inputs.files.common.placeholder.drop-to-upload_file': 'Rilascia per caricare file',
  /** Drop to upload image */
  'inputs.files.common.placeholder.drop-to-upload_image': 'Rilascia per caricare immagine',
  /** Read only */
  'inputs.files.common.placeholder.read-only': 'Sola lettura',
  /** Select asset source destination for files to upload */
  'inputs.files.common.placeholder.select-asset-source-upload-destination': 'Carica i file su:',
  /** Can't upload files here */
  'inputs.files.common.placeholder.upload-not-supported': 'Non è possibile caricare file qui',
  /** Clear upload */
  'inputs.files.common.stale-upload-warning.clear': 'Cancella caricamento',
  /** An upload has made no progress for at least `{{staleThresholdMinutes}}` minutes and likely got interrupted. You can safely clear the incomplete upload and try uploading again. */
  'inputs.files.common.stale-upload-warning.description':
    'Un caricamento non ha fatto progressi per almeno {{staleThresholdMinutes}} minuti ed è probabilmente stato interrotto. Puoi cancellare in sicurezza il caricamento incompleto e provare a caricare di nuovo.',
  /** Incomplete upload */
  'inputs.files.common.stale-upload-warning.title': 'Caricamento incompleto',
  /** Select file */
  'inputs.files.select-dialog.title': 'Seleziona file per "{{targetTitle}}"',
  /** Tooltip text for action to crop image */
  'inputs.image.actions-menu.crop-image-tooltip': 'Ritaglia immagine',
  /** Accessibility label for button to open image edit dialog */
  'inputs.image.actions-menu.edit-details.aria-label': "Apri la finestra di modifica dell'immagine",
  /** Accessibility label for button to open image options menu */
  'inputs.image.actions-menu.options.aria-label': "Apri il menu delle opzioni dell'immagine",
  /** Cannot upload this file here */
  'inputs.image.drag-overlay.cannot-upload-here': 'Non è possibile caricare questo file qui',
  /** Drop image to upload */
  'inputs.image.drag-overlay.drop-to-upload-image': "Rilascia l'immagine per caricarla",
  /** This field is read only */
  'inputs.image.drag-overlay.this-field-is-read-only': 'Questo campo è di sola lettura',
  /** Image could not be loaded due to possible access restrictions */
  'inputs.image.error.possible-access-restriction':
    "Impossibile caricare l'immagine. Questo può essere dovuto a restrizioni di accesso.",
  /** Unknown member kind: `{{kind}}` */
  'inputs.image.error.unknown-member-kind': 'Tipo di membro sconosciuto: {{kind}}',
  /** Edit hotspot and crop */
  'inputs.image.hotspot-dialog.title': 'Modifica hotspot e ritaglia',
  /** The value of this field is not a valid image. Resetting this field will let you choose a new image. */
  'inputs.image.invalid-image-warning.description':
    "Il valore di questo campo non è un'immagine valida. Reimpostando questo campo potrai scegliere una nuova immagine.",
  /** Reset value */
  'inputs.image.invalid-image-warning.reset-button.text': 'Reimposta valore',
  /** Invalid image value */
  'inputs.image.invalid-image-warning.title': "Valore dell'immagine non valido",
  /** Preview of uploaded image */
  'inputs.image.preview-uploaded-image': "Anteprima dell'immagine caricata",
  /** Select image */
  'inputs.image.select-dialog.title': 'Seleziona immagine per "{{targetTitle}}"',
  /** The upload could not be completed at this time. */
  'inputs.image.upload-error.description':
    'Il caricamento non può essere completato in questo momento.',
  /** Upload failed */
  'inputs.image.upload-error.title': 'Caricamento fallito',
  /** Adjust the rectangle to crop image. Adjust the circle to specify the area that should always be visible. */
  'inputs.imagetool.description':
    'Regola il rettangolo per ritagliare l’immagine. Regola il cerchio per specificare l’area che dovrebbe essere sempre visibile.',
  /** Error: `{{errorMessage}}` */
  'inputs.imagetool.load-error': 'Errore: {{errorMessage}}',
  /** Hotspot & Crop */
  'inputs.imagetool.title': 'Hotspot & Crop',
  /** Warnings displayed to developers when using the crop/hotspot tool on vector images, notifying them that crops/hotspot are not respected when serving the image in vector format. For the crop/hotspot to apply, images must be served in a raster format such as JPG or PNG, by appending eg `fm=jpg` to the image url, or calling `format('jpg')` if using `@sanity/image-url` */
  'inputs.imagetool.vector-warning.developer-info':
    "L'Asset Pipeline non supporta hotspot e crop per i formati vettoriali. Per abilitare hotspot e crop, esporta questa immagine in uno dei formati raster supportati. Ad esempio: aggiungi <code>fm=jpg</code> all'<ImageUrlDocumentationLink>URL dell'immagine</ImageUrlDocumentationLink> oppure chiama <code>.format('png')</code> con <ImageUrlPackageDocumentationLink>@sanity/image-url</ImageUrlPackageDocumentationLink>.",
  /** See developer info */
  'inputs.imagetool.vector-warning.expand-developer-info': 'Vedi informazioni per sviluppatori',
  /** Gotcha: Serving vector images with hotspot and crop from the Sanity Image API */
  'inputs.imagetool.vector-warning.title':
    'Attenzione: Hotspot e crop potrebbero non essere applicati a questa immagine dove viene presentata.',
  /** Convert to `{{targetType}}` */
  'inputs.invalid-value.convert-button.text': 'Converti in <code>{{targetType}}</code>',
  /** The current value (<code>`{{actualType}}`</code>) */
  'inputs.invalid-value.current-type': 'Il valore attuale (<code>{{actualType}}</code>)',
  /** The property value is stored as a value type that does not match the expected type. */
  'inputs.invalid-value.description':
    'Il valore della proprietà è memorizzato come un tipo di valore che non corrisponde al tipo atteso.',
  /** The value of this property must be of type <code>`{{validType}}`</code> according to the schema. */
  'inputs.invalid-value.details.description':
    'Il valore di questa proprietà deve essere di tipo <code>{{validType}}</code> secondo lo schema.',
  /** Only the following types are valid here according to schema: */
  'inputs.invalid-value.details.multi-type-description':
    'Secondo lo schema, qui sono validi solo i seguenti tipi:',
  /** Mismatching value types typically occur when the schema has recently been changed. */
  'inputs.invalid-value.details.possible-reason':
    'Tipicamente si verificano tipi di valore non corrispondenti quando lo schema è stato recentemente modificato.',
  /** Developer info */
  'inputs.invalid-value.details.title': 'Informazioni per sviluppatori',
  /** -- Invalid Value Input -- */
  /** Reset value */
  'inputs.invalid-value.reset-button.text': 'Reimposta valore',
  /** Invalid property value */
  'inputs.invalid-value.title': 'Valore della proprietà non valido',
  /** Title for the "All fields" field group */
  'inputs.object.field-group-tabs.all-fields-title': 'Tutti i campi',
  /** Aria label for the "Field groups" select control on smaller screens */
  'inputs.object.field-group-tabs.aria-label': 'Gruppi di campi',
  /** Text shown in field group select for a group with error validation */
  'inputs.object.field-group-tabs.validation-error': 'errore',
  /** Text shown in field group select for a group with info validation */
  'inputs.object.field-group-tabs.validation-info': 'informazione',
  /** Text shown in field group select for a group with warning validation */
  'inputs.object.field-group-tabs.validation-warning': 'avviso',
  /** Read-only field description */
  'inputs.object.unknown-fields.read-only.description':
    'Questo campo è <strong>solo lettura</strong> secondo lo schema del documento e non può essere deselezionato. Se vuoi poter deselezionare questo in Studio, assicurati di rimuovere il campo <code>readOnly</code> dal tipo che lo racchiude nello schema.',
  /** Fallback description shown when the unknown reference preview cannot be loaded */
  'inputs.object.unknown-fields.reference.preview.unavailable':
    'Impossibile caricare l\'anteprima per il riferimento "{{documentId}}".',
  /** Remove field */
  'inputs.object.unknown-fields.remove-field-button.text': 'Rimuovi campo',
  'inputs.object.unknown-fields.warning.description_many': undefined, // 'Encountered {{count}} fields that are not defined in the schema.'
  /** Encountered `{{count}}` fields that are not defined in the schema. */
  'inputs.object.unknown-fields.warning.description_one':
    'Riscontrato un campo che non è definito nello schema.',
  'inputs.object.unknown-fields.warning.description_other':
    'Riscontrati {{count}} campi che non sono definiti nello schema.',
  'inputs.object.unknown-fields.warning.details.description_many': undefined, // 'These fields are not defined in the document’s schema, which could mean that the field definitions have been removed or that someone else has added them to their own local project and have not deployed their changes yet.'
  /** Detailed description of unknown field warning */
  'inputs.object.unknown-fields.warning.details.description_one':
    "Questo campo non è definito nello schema, il che potrebbe significare che la definizione del campo è stata rimossa o che qualcun altro l'ha aggiunto al proprio progetto locale e non ha ancora distribuito le proprie modifiche.",
  'inputs.object.unknown-fields.warning.details.description_other':
    'Questi campi non sono definiti nello schema del documento, il che potrebbe significare che le definizioni dei campi sono state rimosse o che qualcun altro li ha aggiunti al proprio progetto locale e non ha ancora distribuito le proprie modifiche.',
  /** Developer info */
  'inputs.object.unknown-fields.warning.details.title': 'Informazioni per sviluppatori',
  'inputs.object.unknown-fields.warning.title_many': undefined, // 'Unknown fields found'
  /** Unknown field found */
  'inputs.object.unknown-fields.warning.title_one': 'Campo sconosciuto trovato',
  'inputs.object.unknown-fields.warning.title_other': 'Campi sconosciuti trovati',
  /** Collapse the editor to save screen space  */
  'inputs.portable-text.action.collapse-editor': 'Riduci editor',
  /** Aria label for action to edit an existing annotation */
  'inputs.portable-text.action.edit-annotation-aria-label': 'Modifica annotazione',
  /** Expand the editor to give more editing space */
  'inputs.portable-text.action.expand-editor': 'Espandi editor',
  /** Label label for action to insert a block of a given type (`{{typeName}}`) */
  'inputs.portable-text.action.insert-block': 'Inserisci {{typeName}}',
  /** Accessibility label for action to insert a block of a given type (`{{typeName}}`) */
  'inputs.portable-text.action.insert-block-aria-label': 'Inserisci {{typeName}} (blocco)',
  /** Label for action to insert an inline object of a given type (`{{typeName}}`) */
  'inputs.portable-text.action.insert-inline-object': 'Inserisci {{typeName}}',
  /** Accessibility label for action to insert an inline object of a given type (`{{typeName}}`) */
  'inputs.portable-text.action.insert-inline-object-aria-label': 'Inserisci {{typeName}} (inline)',
  /** Aria label for action to remove an annotation */
  'inputs.portable-text.action.remove-annotation-aria-label': 'Rimuovi annotazione',
  /** Label for activate on focus with context of click and not focused */
  'inputs.portable-text.activate-on-focus-message_click': 'Clicca per attivare',
  /** Label for activate on focus with context of click and focused */
  'inputs.portable-text.activate-on-focus-message_click-focused':
    'Clicca o premi spazio per attivare',
  /** Label for activate on focus with context of tap and not focused */
  'inputs.portable-text.activate-on-focus-message_tap': 'Tocca per attivare',
  /** Aria label for the annotation object */
  'inputs.portable-text.annotation-aria-label': 'Oggetto annotazione',
  /** Title for dialog that allows editing an annotation */
  'inputs.portable-text.annotation-editor.title': 'Modifica {{schemaType}}',
  /** Title of the default "link" annotation */
  'inputs.portable-text.annotation.link': 'Collegamento',
  /** Aria label for the block object */
  'inputs.portable-text.block.aria-label': 'Oggetto blocco',
  /** Label for action to edit a block item, in the case where it is editable */
  'inputs.portable-text.block.edit': 'Modifica',
  /** Accessibility label for the button that opens the actions menu on blocks */
  'inputs.portable-text.block.open-menu-aria-label': 'Apri menu',
  /** Label for action to open a reference, in the case of block-level reference types */
  'inputs.portable-text.block.open-reference': 'Apri riferimento',
  /** Label for action to remove a block item */
  'inputs.portable-text.block.remove': 'Rimuovi',
  /** Label for action to view a block item, in the case where it is read-only and thus cannot be edited */
  'inputs.portable-text.block.view': 'Visualizza',
  /** Title of the "code" decorator */
  'inputs.portable-text.decorator.code': 'Codice',
  /** Title of the "em" (emphasis) decorator */
  'inputs.portable-text.decorator.emphasis': 'Corsivo',
  /** Title of the "strike-through" decorator */
  'inputs.portable-text.decorator.strike-through': 'Barrato',
  /** Title of the "strong" decorator */
  'inputs.portable-text.decorator.strong': 'Grassetto',
  /** Title of the "underline" decorator */
  'inputs.portable-text.decorator.underline': 'Sottolineato',
  /** Placeholder text for when the editor is empty */
  'inputs.portable-text.empty-placeholder': 'Vuoto',
  /** Aria label for the block object */
  'inputs.portable-text.inline-block.aria-label': 'Oggetto inline',
  /** Label for action to edit an inline object item */
  'inputs.portable-text.inline-object.edit': 'Modifica oggetto',
  /** Aria label for icon for action to edit an inline object item */
  'inputs.portable-text.inline-object.edit-aria-label': 'Modifica oggetto',
  /** Label for action to remove an inline object item */
  'inputs.portable-text.inline-object.remove': 'Rimuovi oggetto',
  /** Aria label for icon for action to remove an inline object item */
  'inputs.portable-text.inline-object.remove-aria-label': 'Rimuovi oggetto',
  /** Disclaimer text shown on invalid Portable Text value, when an action is available to unblock the user, but it is not guaranteed to be safe */
  'inputs.portable-text.invalid-value.action-disclaimer':
    "NOTA: Di solito è sicuro eseguire l'azione sopra, ma se hai dubbi, contatta i responsabili della configurazione del tuo studio.",
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` has a child with key `{{childKey}}` of type `{{childType}}` which is not allowed by the schema definition */
  'inputs.portable-text.invalid-value.disallowed-child-type.action': 'Rimuovi l’oggetto',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` has a child with key `{{childKey}}` of type `{{childType}}` which is not allowed by the schema definition */
  'inputs.portable-text.invalid-value.disallowed-child-type.description':
    'Figlio con chiave {{childKey}} del blocco con chiave <code>{{key}}</code> è di tipo <code>{{childType}}</code>, che non è permesso dallo schema.',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` has a type (`{{typeName}}`) that is not an allowed block type for this field */
  'inputs.portable-text.invalid-value.disallowed-type.action': 'Rimuovi il blocco',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` has a type (`{{typeName}}`) that is not an allowed block type for this field */
  'inputs.portable-text.invalid-value.disallowed-type.description':
    'Il blocco con chiave <code>{{key}}</code> è di tipo <code>{{typeName}}</code>, che non è consentito dallo schema.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` contains no children */
  'inputs.portable-text.invalid-value.empty-children.action': 'Inserisci intervallo di testo vuoto',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` contains no children */
  'inputs.portable-text.invalid-value.empty-children.description':
    'Blocco di testo con chiave <code>{{key}}</code> non ha intervalli di testo.',
  /** Label for the button to ignore invalid values in the Portable Text editor */
  'inputs.portable-text.invalid-value.ignore-button.text': 'Ignora',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` has a `_type` property that is set to `block`, but the block type defined in schema has a different name (`{{expectedTypeName}}`) */
  'inputs.portable-text.invalid-value.incorrect-block-type.action':
    'Usa il tipo <code>{{expectedTypeName}}</code>',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` has a `_type` property that is set to `block`, but the block type defined in schema has a different name (`{{expectedTypeName}}`) */
  'inputs.portable-text.invalid-value.incorrect-block-type.description':
    'Il blocco con chiave <code>{{key}}</code> ha un nome di tipo non valido. Secondo lo schema, dovrebbe essere <code>{{expectedTypeName}}</code>.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` has a span with key `{{childKey}}` that has a missing or invalid `text` property */
  'inputs.portable-text.invalid-value.invalid-span-text.action': 'Imposta valore di testo vuoto',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` has a span with key `{{childKey}}` that has a missing or invalid `text` property */
  'inputs.portable-text.invalid-value.invalid-span-text.description':
    'Intervallo con chiave {{childKey}} del blocco con chiave <code>{{key}}</code> ha una proprietà <code>text</code> mancante o non valida.',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` is missing a `_type` property, but seems to be a block of type `{{expectedTypeName}}` */
  'inputs.portable-text.invalid-value.missing-block-type.action':
    'Usa il tipo <code>{{expectedTypeName}}</code>',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` is missing a `_type` property, but seems to be a block of type `{{expectedTypeName}}` */
  'inputs.portable-text.invalid-value.missing-block-type.description':
    'Il blocco con chiave <code>{{key}}</code> manca di un nome di tipo. Secondo lo schema, dovrebbe essere <code>{{expectedTypeName}}</code>.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` has a child at `{{index}}` which is missing `_key` property */
  'inputs.portable-text.invalid-value.missing-child-key.action': 'Assegna chiave casuale',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` has a child at `{{index}}` which is missing `_key` property */
  'inputs.portable-text.invalid-value.missing-child-key.description':
    'Figlio all’indice <code>{{index}}</code> del blocco con chiave <code>{{key}}</code> manca della proprietà <code>_key</code>.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` has a child with key `{{childKey}}` which is missing a `_type` property */
  'inputs.portable-text.invalid-value.missing-child-type.action': 'Rimuovi l’oggetto',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` has a child with key `{{childKey}}` which is missing a `_type` property */
  'inputs.portable-text.invalid-value.missing-child-type.description':
    'Figlio con chiave {{childKey}} del blocco con chiave <code>{{key}}</code> manca della proprietà <code>_type</code>.',
  /** Action presented when the Portable Text field value is invalid, when child at `{{index}}` is missing the required `_key` property */
  'inputs.portable-text.invalid-value.missing-key.action': 'Assegna una chiave casuale',
  /** Text explaining that the Portable Text field value is invalid, when child at `{{index}}` is missing the required `_key` property */
  'inputs.portable-text.invalid-value.missing-key.description':
    "Il blocco all'indice <code>{{index}}</code> manca della proprietà richiesta <code>_key</code>.",
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` has a missing or invalid `children` property */
  'inputs.portable-text.invalid-value.missing-or-invalid-children.action': 'Rimuovi il blocco',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` has a missing or invalid `children` property */
  'inputs.portable-text.invalid-value.missing-or-invalid-children.description':
    'Blocco di testo con chiave <code>{{key}}</code> ha una proprietà `children` mancante o non valida.',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` has a missing or invalid `markDefs` property */
  'inputs.portable-text.invalid-value.missing-or-invalid-markdefs.action': 'Aggiungi proprietà',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` has a missing or invalid `markDefs` property */
  'inputs.portable-text.invalid-value.missing-or-invalid-markdefs.description':
    'Blocco di testo con chiave <code>{{key}}</code> ha una proprietà `markDefs` mancante o non valida.',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` is missing a `_type` property  */
  'inputs.portable-text.invalid-value.missing-type.action': 'Rimuovi il blocco',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` is missing a `_type` property  */
  'inputs.portable-text.invalid-value.missing-type.description':
    'Il blocco con chiave <code>{{key}}</code> manca di un nome di tipo.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` contains a non-object child at index `{{index}}` */
  'inputs.portable-text.invalid-value.non-object-child.action': 'Rimuovi l’elemento',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` contains a non-object child at index `{{index}}` */
  'inputs.portable-text.invalid-value.non-object-child.description':
    'Figlio all’indice <code>{{index}}</code> del blocco con chiave <code>{{key}}</code> non è un oggetto.',
  /** Action presented when the Portable Text field value is invalid, when the Portable Text field is not an array, or the array is empty */
  'inputs.portable-text.invalid-value.not-an-array.action': 'Deseleziona il valore',
  /** Text explaining that the Portable Text field value is invalid, when the Portable Text field is not an array, or the array is empty */
  'inputs.portable-text.invalid-value.not-an-array.description':
    'Il valore deve essere un array di blocchi Portable Text, o non definito.',
  /** Action presented when the Portable Text field value is invalid, when child at `{{index}}` is not an object */
  'inputs.portable-text.invalid-value.not-an-object.action': 'Rimuovi elemento',
  /** Text explaining that the Portable Text field value is invalid, when child at `{{index}}` is not an object */
  'inputs.portable-text.invalid-value.not-an-object.description':
    "L'elemento in posizione <code>{{index}}</code> non è un oggetto.",
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` contains marks (`{{orphanedMarks}}`) that are not supported by the current schema */
  'inputs.portable-text.invalid-value.orphaned-marks.action': 'Rimuovi segni non consentiti',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` contains marks (`{{orphanedMarks}}`) that are not supported by the current schema */
  'inputs.portable-text.invalid-value.orphaned-marks.description':
    'Blocco di testo con chiave <code>{{key}}</code> contiene segni <code>({{orphanedMarks, list}})</code> che non sono permessi dallo schema.',
  /** Title for the alert indicating that the Portable Text field has an invalid value */
  'inputs.portable-text.invalid-value.title': 'Valore Portable Text non valido',
  /** Title of "bulleted" list type */
  'inputs.portable-text.list-type.bullet': 'Elenco puntato',
  /** Title of numbered list type */
  'inputs.portable-text.list-type.number': 'Elenco numerato',
  /** Title of the "h1" block style */
  'inputs.portable-text.style.h1': 'Intestazione 1',
  /** Title of the "h2" block style */
  'inputs.portable-text.style.h2': 'Intestazione 2',
  /** Title of the "h3" block style */
  'inputs.portable-text.style.h3': 'Intestazione 3',
  /** Title of the "h4" block style */
  'inputs.portable-text.style.h4': 'Intestazione 4',
  /** Title of the "h5" block style */
  'inputs.portable-text.style.h5': 'Intestazione 5',
  /** Title of the "h6" block style */
  'inputs.portable-text.style.h6': 'Intestazione 6',
  /** Title shown when multiple blocks of varying styles is selected */
  'inputs.portable-text.style.multiple': 'Multipli',
  /** Title of fallback when no style is given for a block */
  'inputs.portable-text.style.none': 'Nessuno stile',
  /** Title of the "normal" block style */
  'inputs.portable-text.style.normal': 'Normale',
  /** Title of the "quote" block style */
  'inputs.portable-text.style.quote': 'Citazione',
  /** Label for the table lane that appends a column */
  'inputs.portable-text.table.add-column': 'Aggiungi colonna alla fine',
  /** Label for the table lane that appends a row */
  'inputs.portable-text.table.add-row': 'Aggiungi riga alla fine',
  /** Aria label for a table column's drag/select handle */
  'inputs.portable-text.table.column-handle': 'Maniglia colonna',
  /** Label for the trash chip that deletes the selected column */
  'inputs.portable-text.table.delete-column': 'Elimina colonna',
  /** Label for the trash chip that deletes the selected row */
  'inputs.portable-text.table.delete-row': 'Elimina riga',
  /** Label for the table menu item that deletes the table */
  'inputs.portable-text.table.delete-table': 'Elimina tabella',
  /** Label for the table menu's header row toggle */
  'inputs.portable-text.table.header-row': 'Riga di intestazione',
  /** Aria label for the dots that insert a row or column at a boundary */
  'inputs.portable-text.table.insert-here': 'Inserisci qui',
  /** Aria label for the table menu button */
  'inputs.portable-text.table.menu-aria-label': 'Opzioni tabella',
  /** Aria label for a table row's drag/select handle */
  'inputs.portable-text.table.row-handle': 'Maniglia riga',
  /** Label for the table menu item that selects the whole table */
  'inputs.portable-text.table.select-table': 'Seleziona tabella',
  /** Tooltip on text whose annotation type is not defined in the schema */
  'inputs.portable-text.unknown-value.annotation':
    'Annotazione non prevista dallo schema: {{name}}',
  /** Tooltip on a block whose list type is not defined in the schema */
  'inputs.portable-text.unknown-value.list-item':
    'Tipo di elenco non previsto dallo schema: {{name}}',
  /** Tooltip on text carrying a mark that is not defined in the schema */
  'inputs.portable-text.unknown-value.mark': 'Formattazione non prevista dallo schema: {{name}}',
  /** Tooltip on a block whose style is not defined in the schema */
  'inputs.portable-text.unknown-value.style': 'Stile non previsto dallo schema: {{name}}',
  /** Label for action to clear the current value of the reference field */
  'inputs.reference.action.clear': 'Cancella',
  /** Label for action to copy the current item (used within arrays) */
  'inputs.reference.action.copy': 'Copia',
  /** Label for action to create a new document from the reference input */
  'inputs.reference.action.create-new-document': 'Crea nuovo',
  /** Label for action to create a new document from the reference input, when there are multiple templates or document types to choose from */
  'inputs.reference.action.create-new-document-select': 'Crea nuovo…',
  /** Label for action to duplicate the current item to a new item (used within arrays) */
  'inputs.reference.action.duplicate': 'Duplica',
  /** Label for action that opens the referenced document in a new tab */
  'inputs.reference.action.open-in-new-tab': 'Apri in una nuova scheda',
  /** Label for action to remove the reference from an array */
  'inputs.reference.action.remove': 'Rimuovi',
  /** Label for action to replace the current value of the field */
  'inputs.reference.action.replace': 'Sostituisci',
  /** Label for action to cancel a previously initiated replace action  */
  'inputs.reference.action.replace-cancel': 'Annulla sostituzione',
  /** The cross-dataset reference field currently has a reference, but the feature has been disabled since it was created. This explains what can/cannot be done in its current state. */
  'inputs.reference.cross-dataset.feature-disabled-actions':
    'Puoi ancora cancellare il riferimento esistente di questo campo, ma non può essere cambiato con un documento diverso finché la funzionalità è disabilitata.',
  /** A cross-dataset reference field exists but the feature has been disabled. A <DocumentationLink> component is available. */
  'inputs.reference.cross-dataset.feature-disabled-description':
    'Questa funzionalità è stata disabilitata. Leggi come abilitarla in <DocumentationLink>la documentazione</DocumentationLink>.',
  /** Title for a warning telling the user that the current project does not have the "cross dataset references" feature */
  'inputs.reference.cross-dataset.feature-unavailable-title':
    'Funzionalità non disponibile: Riferimento incrociato tra dataset',
  /** The cross-dataset reference points to a document with an invalid type  */
  'inputs.reference.cross-dataset.invalid-type':
    'Il documento di riferimento è di un tipo non valido ({{typeName}}) <JsonValue/>',
  /** The referenced document will open in a new tab (due to external studio) */
  'inputs.reference.document-opens-in-new-tab': 'Questo documento si apre in una nuova scheda',
  /** Error title for when the document is unavailable (for any possible reason) */
  'inputs.reference.error.document-unavailable-title': 'Documento non disponibile',
  /** Error title for when the referenced document failed to be loaded */
  'inputs.reference.error.failed-to-load-document-title':
    'Caricamento del documento di riferimento fallito',
  /** Error title for when the reference search returned a document that is not an allowed type for the field */
  'inputs.reference.error.invalid-search-result-type-title':
    'La ricerca ha restituito un tipo non valido per questo riferimento: "{{returnedType}}"',
  /** Error description for when the document referenced is not one of the types declared as allowed target types in schema */
  'inputs.reference.error.invalid-type-description':
    'Il documento di riferimento (<code>{{documentId}}</code>) è di tipo <code>{{actualType}}</code>. Secondo lo schema, i documenti di riferimento possono essere solo di tipo <AllowedTypes />.',
  /** Error title for when the document referenced is not one of the types declared as allowed target types in schema */
  'inputs.reference.error.invalid-type-title': 'Documento di tipo non valido',
  /** Error description for when the user does not have permissions to read the referenced document */
  'inputs.reference.error.missing-read-permissions-description':
    'Il documento di riferimento non può essere accessibile a causa di permessi insufficienti',
  /** Error title for when the user does not have permissions to read the referenced document */
  'inputs.reference.error.missing-read-permissions-title': 'Permessi insufficienti',
  /** Error description for when the current reference value points to a document that does not exist (on weak references) */
  'inputs.reference.error.nonexistent-document-description':
    'Il documento di riferimento non esiste (ID: <code>{{documentId}}</code>). Puoi rimuovere il riferimento o sostituirlo con un altro documento.',
  /** Error title for when the current reference value points to a document that does not exist (on weak references) */
  'inputs.reference.error.nonexistent-document-title': 'Non trovato',
  /** Label for button that clears the reference when it points to a document that does not exist (on weak references) */
  'inputs.reference.error.nonexistent-document.clear-button-label': 'Pulisci',
  /** Error title for when the search for a reference failed. Note that the message sent by the backend may not be localized. */
  'inputs.reference.error.search-failed-title': 'Ricerca della referenza fallita',
  /** Label for when the GDR points to an invalid type  */
  'inputs.reference.global.invalid-type':
    'Il documento di riferimento è di un tipo non valido ({{typeName}})',
  /** Alternative text for the image shown in cross-dataset reference input */
  'inputs.reference.image-preview-alt-text': 'Anteprima immagine del documento di riferimento',
  /** Description for alert shown when a reference in a live-edit document is marked as being weak, the referenced document exists, AND the reference is supposed to be have been strengthened on publish */
  'inputs.reference.incomplete-reference.finalize-action-description':
    '<strong>{{referencedDocument}}</strong> è pubblicato e questo riferimento dovrebbe ora essere finalizzato.',
  /** Title for alert shown when a reference in a live-edit document is marked as being weak, the referenced document exists, AND the reference is supposed to be have been strengthened on publish */
  'inputs.reference.incomplete-reference.finalize-action-title': 'Finalizza riferimento',
  /** Description for alert shown when a reference in a live-edit document points to a document that exists and has been published, but the reference is still marked as weak */
  'inputs.reference.incomplete-reference.strengthen-action-description':
    '<strong>{{referencedDocument}}</strong> è pubblicato e questo riferimento dovrebbe ora essere convertito in un riferimento forte.',
  /** Title for alert shown when a reference in a live-edit document points to a document that exists and has been published, but the reference is still marked as weak */
  'inputs.reference.incomplete-reference.strengthen-action-title': 'Converti in riferimento forte',
  /** Label for button that triggers the action that strengthen a reference */
  'inputs.reference.incomplete-reference.strengthen-button-label': 'Converti in riferimento forte',
  /** Label for button that triggers a retry attempt for reference metadata  */
  'inputs.reference.metadata-error.retry-button-label': 'Riprova',
  /** Title for alert shown when reference metadata fails to be loaded */
  'inputs.reference.metadata-error.title': 'Impossibile caricare i metadati del riferimento',
  /** Message shown when no documents were found that matched the given search string */
  'inputs.reference.no-results-for-query': 'Nessun risultato per <strong>“{{searchTerm}}”</strong>',
  /** Text for tooltip showing when a document was edited, using relative time (eg "how long ago was it edited?") */
  'inputs.reference.preview.edited-at-time': 'Modificato <RelativeTime/>',
  /** Accessibility label for icon indicating that document does _not_ have any unpublished changes */
  'inputs.reference.preview.has-no-unpublished-changes-aria-label':
    'Nessuna modifica non pubblicata',
  /** Accessibility label for icon indicating that document has unpublished changes */
  'inputs.reference.preview.has-unpublished-changes-aria-label': 'Modificato',
  /** Accessibility label for icon indicating that document does _not_ have a published version */
  'inputs.reference.preview.is-not-published-aria-label': 'Non pubblicato',
  /** Accessibility label for icon indicating that document has a published version */
  'inputs.reference.preview.is-published-aria-label': 'Pubblicato',
  /** Text for tooltip indicating that a document has no unpublished edits */
  'inputs.reference.preview.no-unpublished-edits': 'Nessuna modifica non pubblicata',
  /** Text for tooltip indicating that a document has not yet been published */
  'inputs.reference.preview.not-published': 'Non pubblicato',
  /** Text for tooltip showing when a document was published, using relative time (eg "how long ago was it published?") */
  'inputs.reference.preview.published-at-time': 'Pubblicato <RelativeTime/>',
  /** The referenced document no longer exist and might have been deleted (for weak references) */
  'inputs.reference.referenced-document-does-not-exist':
    'Il documento di riferimento non esiste più e potrebbe essere stato cancellato (ID documento: <code>{{documentId}}</code>).',
  /** The referenced document could not be displayed to the user because of insufficient permissions */
  'inputs.reference.referenced-document-insufficient-permissions':
    'Il documento di riferimento non è accessibile a causa di permessi insufficienti',
  /** Label for when the reference input is resolving the initial value for an item */
  'inputs.reference.resolving-initial-value': 'Risolvendo il valore iniziale…',
  /** Placeholder shown in a reference input with no current value */
  'inputs.reference.search-placeholder': 'Digita per cercare',
  /** Explanation of the consequences of leaving the reference as strong instead of weak */
  'inputs.reference.strength-mismatch.is-strong-consquences':
    'Non sarà possibile eliminare il documento di riferimento senza prima rimuovere questo riferimento o convertirlo in debole.',
  /** Description for alert shown when a reference is supposed to be weak, but the actual value is strong */
  'inputs.reference.strength-mismatch.is-strong-description':
    'Questo riferimento è <em>forte</em>, ma secondo lo schema attuale dovrebbe essere <em>debole</em>.',
  /** Explanation of the consequences of leaving the reference as weak instead of strong */
  'inputs.reference.strength-mismatch.is-weak-consquences':
    'Questo rende possibile eliminare il documento di riferimento senza prima eliminare questo riferimento, lasciando questo campo che fa riferimento a un documento inesistente.',
  /** Description for alert shown when a reference is supposed to be strong, but the actual value is weak */
  'inputs.reference.strength-mismatch.is-weak-description':
    'Questo riferimento è <em>debole</em>, ma secondo lo schema attuale dovrebbe essere <em>forte</em>.',
  /** Label for button that triggers the action that strengthens a reference on strength mismatch */
  'inputs.reference.strength-mismatch.strengthen-button-label': 'Converti in riferimento forte',
  /** Title for alert shown when a reference is supposed to be weak/strong, but the actual value is the opposite of what it is supposed to be */
  'inputs.reference.strength-mismatch.title': 'Discrepanza nella forza del riferimento',
  /** Label for button that triggers the action that weakens a reference on strength mismatch */
  'inputs.reference.strength-mismatch.weaken-button-label': 'Converti in riferimento debole',
  /** Label for action to clear the current value of the select field */
  'inputs.select.action.clear': 'Pulisci',
  /** Action message for generating the slug */
  'inputs.slug.action.generate': 'Genera',
  /** Loading message for when the input is actively generating a slug */
  'inputs.slug.action.generating': 'Generazione in corso…',
  /** Error message for when the source to generate a slug from is missing */
  'inputs.slug.error.missing-source':
    'La fonte è mancante. Controlla la fonte sul tipo {{schemaType}} nello schema',
  /** Placeholder for an empty tag input */
  'inputs.tags.placeholder': 'Inserisci tag e premi INVIO…',
  /** Placeholder for an empty tag input on touch devices */
  'inputs.tags.placeholder_touch': 'Inserisci tag…',
  /** Convert to `{{targetType}}` */
  'inputs.untyped-value.convert-button.text': 'Converti in <code>{{targetType}}</code>',
  /** Encountered an object value without a <code>_type</code> property. */
  'inputs.untyped-value.description':
    'Incontrato un valore oggetto senza una proprietà <code>_type</code>.',
  /** Either remove the <code>name</code> property of the object declaration, or set <code>_type</code> property on items. */
  'inputs.untyped-value.details.description':
    "Rimuovere la proprietà <code>name</code> della dichiarazione dell'oggetto, oppure impostare la proprietà <code>_type</code> sugli elementi.",
  /** Current value (<code>object</code>): */
  'inputs.untyped-value.details.json-dump-prefix': 'Valore corrente (<code>object</code>):',
  /** The following types are valid here according to schema: */
  'inputs.untyped-value.details.multi-type-description':
    'I seguenti tipi sono validi qui secondo lo schema:',
  /** Developer info */
  'inputs.untyped-value.details.title': 'Informazioni per sviluppatori',
  /** Property value missing <code>_type</code> */
  'inputs.untyped-value.title': 'Valore della proprietà mancante di <code>_type</code>',
  /** Unset value */
  'inputs.untyped-value.unset-item-button.text': 'Deseleziona valore',
  /** Select video */
  'inputs.video.select-dialog.title': 'Seleziona video per "{{targetTitle}}"',

  /** The fallback explanation if no context is provided */
  'insufficient-permissions-message.not-authorized-explanation':
    'Non hai il permesso di accedere a questa funzionalità.',
  /** The explanation when unable to create any document at all */
  'insufficient-permissions-message.not-authorized-explanation_create-any-document':
    'Non hai il permesso di creare un documento.',
  /** The explanation when unable to create a particular document */
  'insufficient-permissions-message.not-authorized-explanation_create-document':
    'Non hai il permesso di creare questo documento.',
  /** The explanation when unable to create a particular type of document */
  'insufficient-permissions-message.not-authorized-explanation_create-document-type':
    'Non hai il permesso di creare questo tipo di documento.',
  /** The explanation when unable to create a new reference in a document */
  'insufficient-permissions-message.not-authorized-explanation_create-new-reference':
    'Non hai il permesso di creare una nuova referenza.',
  /** The explanation when unable to delete a particular document */
  'insufficient-permissions-message.not-authorized-explanation_delete-document':
    'Non hai il permesso di eliminare questo documento.',
  /** The explanation when unable to delete a schedule on scheduled publishing */
  'insufficient-permissions-message.not-authorized-explanation_delete-schedules':
    'Non hai il permesso di eliminare le pianificazioni.',
  /** The explanation when unable to discard changes in a particular document */
  'insufficient-permissions-message.not-authorized-explanation_discard-changes':
    'Non hai il permesso di scartare le modifiche in questo documento.',
  /** The explanation when unable to duplicate a particular document */
  'insufficient-permissions-message.not-authorized-explanation_duplicate-document':
    'Non hai il permesso di duplicare questo documento.',
  /** The explanation when unable to edit a schedule on scheduled publishing */
  'insufficient-permissions-message.not-authorized-explanation_edit-schedules':
    'Non hai il permesso di modificare le pianificazioni.',
  /** The explanation when unable to execute a schedule on scheduled publishing */
  'insufficient-permissions-message.not-authorized-explanation_execute-schedules':
    'Non hai il permesso di eseguire le pianificazioni.',
  /** The explanation when unable to publish a particular document */
  'insufficient-permissions-message.not-authorized-explanation_publish-document':
    'Non hai il permesso di pubblicare questo documento.',
  /** The explanation when unable to unpublish a particular document */
  'insufficient-permissions-message.not-authorized-explanation_unpublish-document':
    'Non hai il permesso di ritirare la pubblicazione di questo documento.',
  /** Appears after the not-authorized message. Lists the current roles. */
  'insufficient-permissions-message.roles': 'I tuoi ruoli: <Roles/>',
  /** The title for the insufficient permissions message component */
  'insufficient-permissions-message.title': 'Permessi insufficienti',

  /** Body of the logged-out banner shown above the login form for an unknown reason */
  'login.logged-out.generic': "La tua sessione non è più valida. Effettua nuovamente l'accesso.",
  /** Body of the logged-out banner shown above the login form when the session expired */
  'login.logged-out.session-expired': "La tua sessione è scaduta. Effettua nuovamente l'accesso.",
  /** Title of the banner shown above the login form after the studio logs the user out */
  'login.logged-out.title': 'Sei stato disconnesso',
  /** Shown above the authorization server's reason when it refused the sign-in */
  'login.oauth.authorization-failed': 'Impossibile accedere',
  /** Reference below the reason the sign-in was refused, with the OAuth error code the authorization server returned (eg `invalid_target`) */
  'login.oauth.error-code': 'Codice di errore: {{code}}',
  /** Shown in place of the authorization server's reason when it refused to sign in to the workspace's project (`invalid_target`) */
  'login.oauth.invalid-target-hint':
    "Questo account non ha accesso a questo progetto, oppure il progetto non consente l'accesso tramite questo Studio. Accedi con un altro account o contatta l'amministratore del progetto.",
  /** Button on the login screen of a Studio that signs in with OAuth */
  'login.oauth.sign-in': 'Accedi con Sanity',
  /** Shown above the reason when the Studio could not start signing in with OAuth */
  'login.oauth.sign-in-failed': "Impossibile avviare l'accesso",
  /** Heading on the login screen of a Studio that signs in with OAuth */
  'login.oauth.title': 'Accedi per continuare',

  /** Unexpected error: `{{error}}` */
  'member-field-error.unexpected-error': 'Errore imprevisto: {{error}}',

  /** Message shown in the releases and variants menus when the filter matches nothing. `{{filter}}` is the query. */
  'navbar.filter.no-matches': 'Nessun risultato per "{{filter}}"',
  /** Default option label when no variant is selected. */
  'navbar.variant.default': 'Predefinita',
  /** Placeholder for the variant filter input in the dropdown. */
  'navbar.variant.filter-placeholder': 'Cerca definizioni di variante…',
  /** New audience option label for the menu item dropdown in the variants selection menu. */
  'navbar.variant.menu.new-audience': 'Nuovo pubblico',
  /** View all option label for the menu item dropdown in the variants selection menu. */
  'navbar.variant.menu.view-all': 'Visualizza tutte le definizioni di variante',
  /** Tooltip for the link that opens an audience's page from the variants selection menu. */
  'navbar.variant.menu.view-variant': 'Visualizza pubblico',
  /** Accessible label for the link that opens an audience's page from the variants selection menu. */
  'navbar.variant.menu.view-variant-aria-label': 'Visualizza pubblico {{title}}',

  /** Text shown in warning when browser is using HTTP1 to communicate with the Sanity API */
  'network-check.slow-protocol-warning.description':
    'Il tuo browser sta utilizzando un protocollo HTTP obsoleto per comunicare con Sanity. Questo può risultare in prestazioni notevolmente degradate.',
  /** Text for link that takes the user to the Sanity documentation to learn more about the HTTP1 issue */
  'network-check.slow-protocol-warning.learn-more-button.text': 'Scopri di più',
  /** Tooltip for the link that takes the user to the Sanity documentation about the HTTP1 issue */
  'network-check.slow-protocol-warning.learn-more-button.tooltip':
    'Apre la documentazione di Sanity in una nuova scheda',
  /** Text for link that takes the user to the Sanity documentation to learn more about the HTTP1 issue */
  'network-check.slow-protocol-warning.snooze-button.text':
    'Non mostrare di nuovo per questa sessione',
  /** Title text for the warning dialog when browser is using HTTP1 to communicate with the Sanity API */
  'network-check.slow-protocol-warning.title': 'Hai messo i freni',

  /** Button label for "Create new document" button */
  'new-document.button': 'Crea',
  /**
   * Tooltip message displayed when hovering/activating the "Create new document" action,
   * when there are templates/types available for creation
   */
  'new-document.create-new-document-label': 'Nuovo documento…',
  /** Placeholder for the "filter" input within the new document menu */
  'new-document.filter-placeholder': 'Filtra',
  /** Loading indicator text within the new document menu */
  'new-document.loading': 'Caricamento…',
  /** Accessibility label for the list displaying options in the new document menu */
  'new-document.new-document-aria-label': 'Nuovo documento',
  /** Message for when there are no document type options in the new document menu */
  'new-document.no-document-types-found': 'Nessun tipo di documento trovato',
  /**
   * Tooltip message displayed when hovering/activating the "Create new document" action,
   * when there are no templates/types to create from
   */
  'new-document.no-document-types-label': 'Nessun tipo di documento',
  /** Message for when no results are found for a specific search query in the new document menu */
  'new-document.no-results': 'Nessun risultato per <strong>{{searchQuery}}</strong>',
  /** Aria label for the button that opens the "Create new document" popover/dialog */
  'new-document.open-dialog-aria-label': 'Crea nuovo documento',
  /** Title for "Create new document" dialog */
  'new-document.title': 'Crea nuovo documento',

  /** @deprecated Label for button that will make the browser reload when users' studio version is out-of-date */
  'package-version.new-package-available.reload-button': 'Ricarica',
  /** @deprecated Title of the alert for studio users when packages in their studio are out-of-date */
  'package-version.new-package-available.title': "Sanity Studio è pronto per l'aggiornamento!",

  /** Accessible name and tooltip for the button that clears the selected global perspective */
  'perspective.action.clear': 'Cancella selezione',

  /** Label for action to invite members to the current studio project */
  'presence.action.manage-members': 'Gestisci membri',
  /** Accessibility label for presence menu button */
  'presence.aria-label': 'Chi è qui',
  /** Message description for when no one else is currently present */
  'presence.no-one-else-description': 'Invita persone al progetto per vedere il loro stato online.',
  /** Message title for when no one else is currently present */
  'presence.no-one-else-title': 'Non c’è nessun altro qui',
  /** Message for when a user is not in a document (displayed in the global presence menu) */
  'presence.not-in-a-document': 'Non in un documento',
  /** Tooltip content text for presence menu button */
  'presence.tooltip-content': 'Chi è qui',
  /** Tooltip text for document previews when one user is editing the document in a release */
  'presence.tooltip.one':
    '{{displayName}} sta modificando questo documento nel rilascio "{{releaseTitle}}"',
  /** Tooltip text for document previews when one user is editing a published or draft document */
  'presence.tooltip.one-without-release': '{{displayName}} sta modificando questo documento',
  /** Tooltip text for document previews when multiple users are editing the document */
  'presence.tooltip.other': '{{count}} persone stanno modificando questo documento',
  /** Release title used in the document preview presence tooltip when the release has no title */
  'presence.tooltip.untitled-release': 'Senza titolo',

  /** Fallback title shown when a preview does not provide a title */
  'preview.default.title-fallback': 'Senza titolo',
  /** Fallback preview value for types that have "no value" (eg null, undefined) */
  'preview.fallback.no-value': '(nessun valore)',
  /** Alternative text for image being shown while image is being uploaded, in previews */
  'preview.image.file-is-being-uploaded.alt-text': "L'immagine attualmente in caricamento",

  /** Compact relative time in the past, in days, eg "3 days ago" (plural) */
  'relative-time.compact.days-ago_many': undefined, // '{{count}} days ago'
  /** Compact relative time in the past, in days, eg "3 days ago" (singular) */
  'relative-time.compact.days-ago_one': '{{count}} giorno fa',
  /** Compact relative time in the past, in days, eg "3 days ago" (plural) */
  'relative-time.compact.days-ago_other': '{{count}} giorni fa',
  /** Compact relative time in the past, in hours, eg "3 hr ago" */
  'relative-time.compact.hours-ago': '{{count}} h fa',
  /** Compact relative time in the past, in minutes, eg "5 min ago" */
  'relative-time.compact.minutes-ago': '{{count}} min fa',
  /** Compact relative time in the past, in months, eg "2 mo ago" */
  'relative-time.compact.months-ago': '{{count}} mes. fa',
  /** Compact relative time in the past, in weeks, eg "2 wk ago" */
  'relative-time.compact.weeks-ago': '{{count}} sett. fa',
  /** Compact relative time in the past, in years, eg "1 yr ago" */
  'relative-time.compact.years-ago': '{{count}} ann. fa',
  'relative-time.just-now': 'proprio ora',

  /** Action message to add document to new release */
  'release.action.add-to-new-release': 'Aggiungi alla release',
  /** Action message to add document to release */
  'release.action.add-to-release': 'Aggiungi a {{title}}',
  /** Tooltip message for document that is already added to release */
  'release.action.already-exists-in-release': 'Il documento esiste già nella release',
  /** Action message for when document is already in release  */
  'release.action.already-in-release': 'Già nella release {{title}}',
  /** Action message for when you click to view all versions you can copy the current document to */
  'release.action.copy-to': 'Copia la versione in',
  /** Action message for creating new releases */
  'release.action.create-new': 'Nuova release',
  /** Description for toast when version creation failed */
  'release.action.create-version.failure': 'Creazione della versione fallita',
  /** Action message for deleting a scheduled publish */
  'release.action.delete-schedule': 'Elimina pianificazione',
  /** Action message for when document is already in release  */
  'release.action.discard-version': 'Scarta la versione',
  /** Description for toast when version discarding failed */
  'release.action.discard-version.failure': 'Impossibile scartare la versione',
  /** Tooltip/label for the action that opens the release edit dialog on the detail page */
  'release.action.edit-details': 'Modifica dettagli',
  /** Action message for editing the schedule of a scheduled publish */
  'release.action.edit-schedule': 'Modifica pianificazione',
  /** Action message for when a new release is created off an existing version, draft or published document */
  'release.action.new-release': 'Nuova release',
  /** Explanation provided when releases can't be created because the workspace release limit has been reached */
  'release.action.new-release.limit-reached':
    'Questo spazio di lavoro è limitato a {{count}} release',
  'release.action.new-release.limit-reached_many': undefined, // 'This workspace is limited to {{count}} releases'
  'release.action.new-release.limit-reached_other':
    'Questo spazio di lavoro è limitato a {{count}} release',
  /** Action message for pausing a scheduled draft so it can be edited */
  'release.action.pause-to-edit': 'Metti in pausa per modificare',
  /** Tooltip message for not having permissions for creating new releases */
  'release.action.permission.error': 'Non hai il permesso di eseguire questa azione',
  /** Action message for running a scheduled draft immediately */
  'release.action.publish-now': 'Pubblica ora',
  /** Error message description for when a version is reverted from being unpublished */
  'release.action.revert-unpublish-version.failure.description':
    'Si prega di riprovare o controllare la propria connessione. Il documento sarà comunque non pubblicato al momento del rilascio.',
  /** Error message title for when a version is reverted from being unpublished */
  'release.action.revert-unpublish-version.failure.title':
    "Impossibile annullare l'impostazione per non pubblicare al rilascio.",
  /** Action message description for when a version is reverted from being unpublished */
  'release.action.revert-unpublish-version.success.description':
    'Ora puoi modificare questa versione.',
  /** Action message title for when a version is reverted from being unpublished */
  'release.action.revert-unpublish-version.success.title':
    "Annullamento dell'impostazione per non pubblicare al rilascio avvenuto con successo.",
  /** Action message for scheduling a paused draft */
  'release.action.schedule-publish': 'Pianifica pubblicazione',
  /** Error message for when a version is set to be unpublished */
  'release.action.unpublish-version.failure':
    'Impossibile impostare la versione da non pubblicare sul rilascio',
  /** Action message for when a version is set to be unpublished successfully */
  'release.action.unpublish-version.success':
    'Impostato con successo <strong>{{title}}</strong> da non pubblicare sul rilascio',
  /** Action message for when the view release is pressed */
  'release.action.view-release': 'Visualizza release',
  /** Action message for when the view scheduled drafts is pressed */
  'release.action.view-scheduled-drafts': 'Visualizza bozze pianificate',
  /** Label for banner when release is scheduled */
  'release.banner.scheduled-for-publishing-on': 'Pianificata per la pubblicazione il {{date}}',
  /** Label for button to show other variants in the document perspective list */
  'release.chip.button.other-variants_many': undefined, // '+{{count}} variants'
  /** Label for button to show other variants in the document perspective list */
  'release.chip.button.other-variants_one': '+{{count}} variante',
  /** Label for button to show other variants in the document perspective list */
  'release.chip.button.other-variants_other': '+{{count}} varianti',
  /** Label for button to show other versions in the document perspective list */
  'release.chip.button.other-versions_many': undefined, // '+{{count}} versions'
  /** Label for button to show other versions in the document perspective list*/
  'release.chip.button.other-versions_one': '+{{count}} versione',
  /** Label for button to show other versions in the document perspective list */
  'release.chip.button.other-versions_other': '+{{count}} versioni',
  /** Label for Draft chip in document header */
  'release.chip.draft': 'Bozza',
  /** Label for Draft chip in global header */
  'release.chip.global.drafts': 'Bozze',
  /** Label for Published chip in document header */
  'release.chip.published': 'Pubblicato',
  /** Label for tooltip in chip when document is in an archived release */
  'release.chip.tooltip.archived': 'Questa release è archiviata e non può essere modificata.',
  /** Label for tooltip in chip with the created date */
  'release.chip.tooltip.created-date': 'Creato il {{date}}',
  /** Label for tooltip in draft chip when it's a live edit document */
  'release.chip.tooltip.draft-disabled.live-edit':
    'Questo documento è in modalità di modifica live, le bozze sono disabilitate',
  /** Label for tooltip in chip with the lasted edited date */
  'release.chip.tooltip.edited-date': 'Modificato il {{date}}',
  /** Label for tooltip in chip when document is intended for a future release that hasn't been scheduled */
  'release.chip.tooltip.intended-for-date': 'Previsto per il {{date}}',
  /** Label for tooltip in chip when there is no recent draft edits */
  'release.chip.tooltip.no-edits': 'Nessuna modifica',
  /** Label for tooltip in chip when document isn't published */
  'release.chip.tooltip.not-published': 'Non pubblicato',
  'release.chip.tooltip.other-variants_many': undefined, // '{{count}} variants'
  'release.chip.tooltip.other-variants_one': 'Una variante',
  'release.chip.tooltip.other-variants_other': '{{count}} varianti',
  'release.chip.tooltip.other-versions_many': undefined, // '{{count}} additional versions outside of releases'
  'release.chip.tooltip.other-versions_one': 'Una versione aggiuntiva al di fuori delle release',
  'release.chip.tooltip.other-versions_other':
    '{{count}} versioni aggiuntive al di fuori delle release',
  /** Label for tooltip in chip with the published date */
  'release.chip.tooltip.published-date': 'Pubblicato il {{date}}',
  /** Label for tooltip in chip when document is in a release that has been scheduled */
  'release.chip.tooltip.scheduled-for-date': 'Programmato per il {{date}}',
  /** Label for tooltip in scheduled chip without a known date */
  'release.chip.tooltip.unknown-date': 'Data sconosciuta',
  /** Label for tooltip on deleted release */
  'release.deleted-tooltip': 'Questa release è stata eliminata',
  /** Title for copying version to a new release dialog */
  'release.dialog.copy-to-release.title': 'Copia la versione in una nuova release',
  /** Title for action create a release */
  'release.dialog.create.confirm': 'Crea release',
  /** Title for creating releases dialog */
  'release.dialog.create.title': 'Nuova release',
  /** Body text when deleting scheduled draft and draft is already up to date */
  'release.dialog.delete-schedule-draft.body-already-current':
    'Eliminare questa bozza pianificata? La tua bozza è già aggiornata.',
  /** Body text when deleting scheduled draft and changes will be saved to draft */
  'release.dialog.delete-schedule-draft.body-will-save-to-draft':
    'Eliminare questa bozza pianificata? Le tue modifiche verranno salvate nella bozza.',
  /** Body text when deleting scheduled draft with checkbox shown for user choice */
  'release.dialog.delete-schedule-draft.body-with-choice': 'Eliminare questa bozza pianificata?',
  /** Confirm button text for deleting a scheduled draft */
  'release.dialog.delete-schedule-draft.confirm': 'Sì, elimina pianificazione',
  /** Checkbox label for copying scheduled draft to draft before deletion */
  'release.dialog.delete-schedule-draft.copy-checkbox':
    'Conserva le mie modifiche pianificate copiandole nella bozza (consigliato)',
  /** Explanation text shown when scheduled draft has different changes than current draft */
  'release.dialog.delete-schedule-draft.different-changes-explanation':
    'La tua bozza pianificata presenta modifiche diverse rispetto alla tua bozza attuale.',
  /** Header for the dialog confirming deletion of a scheduled draft */
  'release.dialog.delete-schedule-draft.header': 'Elimina bozza pianificata',
  /** Explanation text shown when the current draft could not be read */
  'release.dialog.delete-schedule-draft.unresolved-draft-explanation':
    'Non è stato possibile caricare la tua bozza attuale. Copiare le modifiche programmate la sovrascriverà.',
  /** Explanation text shown when the scheduled draft could not be read */
  'release.dialog.delete-schedule-draft.unresolved-scheduled-draft-explanation':
    'Non è stato possibile caricare la tua bozza programmata. Copiarla potrebbe sovrascrivere la tua bozza con il contenuto sbagliato.',
  /** Body text for change schedule dialog */
  'release.dialog.edit-schedule.body':
    'Seleziona una nuova data e ora per la pubblicazione pianificata.',
  /** Confirm button text for change schedule dialog */
  'release.dialog.edit-schedule.confirm': 'Aggiorna pianificazione',
  /** Header for change schedule dialog */
  'release.dialog.edit-schedule.header': 'Modifica pianificazione',
  /** Label for the save action in the edit release dialog */
  'release.dialog.edit.confirm': 'Salva',
  /** Field label for the release description in the edit release dialog */
  'release.dialog.edit.description-label': 'Descrizione',
  /** Title for the edit release dialog */
  'release.dialog.edit.title': 'Modifica release',
  /** Field label for the release title in the edit release dialog */
  'release.dialog.edit.title-label': 'Titolo',
  /** Body text for the dialog confirming running a scheduled draft immediately */
  'release.dialog.publish-scheduled-draft.body':
    'Sei sicuro di voler pubblicare immediatamente questa bozza pianificata?',
  /** Confirm button text for running a scheduled draft immediately */
  'release.dialog.publish-scheduled-draft.confirm': 'Sì, esegui ora',
  /** Header for the dialog confirming running a scheduled draft immediately */
  'release.dialog.publish-scheduled-draft.header': 'Pubblica bozza ora',
  /** Label for description in tooltip to explain release types */
  'release.dialog.tooltip.description':
    'Serve solo per la pianificazione, le anteprime e i suggerimenti su eventuali conflitti tra documenti. Impostare un orario qui non pianifica la release. Dovrai comunque eseguire o pianificare la release quando tutti i documenti saranno pronti.',
  /** Label for noting that a release time is not final */
  'release.dialog.tooltip.note': 'Puoi sempre cambiarlo in seguito.',
  /** Title for tooltip to explain release time */
  'release.dialog.tooltip.title': 'Tempo approssimativo di rilascio',
  /** The placeholder text when the release doesn't have a description */
  'release.form.placeholder-describe-release': 'Descrivi la release…',
  /** Tooltip for button to hide release visibility */
  'release.layer.hide': 'Nascondi release',
  /** Label for the release menu */
  'release.menu.label': 'Menu della release',
  /** Menu item label for scheduled drafts */
  'release.menu.scheduled-drafts': 'Visualizza bozze pianificate',
  /** Menu item label for scheduled drafts, in the releases menu of a studio with the variants beta */
  'release.menu.scheduled-drafts-variants': 'Visualizza bozze programmate',
  /** Tooltip for the release menu */
  'release.menu.tooltip': 'Azioni',
  /** Menu item label for viewing content releases */
  'release.menu.view-releases': 'Visualizza Release di Contenuti',
  /** Menu item label for viewing content releases, in the releases menu of a studio with the variants beta */
  'release.menu.view-releases-variants': 'Visualizza release di contenuti',
  /** Label above a release's title in the navbar perspective chip's tooltip */
  'release.navbar.chip-label.release': 'Release',
  /** Label above "Drafts" or "Published" in the navbar perspective chip's tooltip */
  'release.navbar.chip-label.version': 'Versione',
  /** Label for draft perspective in navbar */
  'release.navbar.drafts': 'Bozze',
  /** Placeholder for the releases perspective filter. */
  'release.navbar.filter-placeholder': 'Trova una versione o una release',
  /** Placeholder for the perspective filter in a studio with content releases off, where the menu lists no releases. */
  'release.navbar.filter-placeholder-no-releases': 'Cerca versioni…',
  /** Placeholder for the releases perspective filter in a studio with the variants beta. */
  'release.navbar.filter-placeholder-variants': 'Cerca versioni e release…',
  /** Accessible name for the chevron that opens the releases menu */
  'release.navbar.open-releases': 'Apri release',
  /** Label for published releases in navbar */
  'release.navbar.published': 'Pubblicato',
  /** Tooltip for releases navigation in navbar */
  'release.navbar.tooltip': 'Visualizza pianificazione',
  /** Accessible label for the link that opens a release's page from the global perspective menu */
  'release.navbar.view-release-aria-label': 'Visualizza release {{title}}',
  /** The placeholder text when the release doesn't have a title */
  'release.placeholder-untitled-release': 'Release senza titolo',
  /** Description for warning that the published schedule time is in the past */
  'release.schedule-dialog.publish-date-in-past-warning':
    'Pianifica per un momento e una data futuri.',
  /** Label for date picker when scheduling a release */
  'release.schedule-dialog.select-publish-date-label': 'Pubblica il',
  /** The toast description that will be shown when the user has a release perspective which is now archived */
  'release.toast.archived-release.description': 'Questa release non è più fissata',
  /** The toast title that will be shown when the user has a release perspective which is now archived */
  'release.toast.archived-release.title': "La release '{{title}}' è stata archiviata",
  /** The toast title that will be shown the creating a release fails */
  'release.toast.create-release-error.title': 'Creazione della release fallita',
  /** Error toast for deleting a scheduled draft */
  'release.toast.delete-schedule-draft.error':
    'Impossibile eliminare il documento di bozza pianificato <strong>{{title}}</strong>: {{error}}',
  /** Success toast for deleting a scheduled draft */
  'release.toast.delete-schedule-draft.success':
    'Il documento di bozza pianificato <strong>{{title}}</strong> è stato eliminato.',
  /** The toast title shown when saving edits to a release's details fails */
  'release.toast.edit-release-error.title': 'Impossibile salvare i dettagli della release',
  /** The toast title that will be shown when the user has a release perspective which is now deleted
   * @deprecated – no longer needed
   * */
  'release.toast.not-found-release.title': "La release '{{title}}' non è stata trovata",
  /** Error toast for pausing a scheduled draft */
  'release.toast.pause-scheduled-draft.error':
    'Impossibile mettere in pausa il documento di bozza pianificato <strong>{{title}}</strong>: {{error}}',
  /** Error toast for running a scheduled publish immediately */
  'release.toast.publish-scheduled-draft.error':
    'Impossibile pubblicare il documento di bozza pianificato <strong>{{title}}</strong>: {{error}}',
  /** Success toast for running a scheduled publish immediately */
  'release.toast.publish-scheduled-draft.success':
    'Il documento di bozza pianificato <strong>{{title}}</strong> è stato pubblicato.',
  /** The toast description that will be shown when the user has a release perspective which is now published */
  'release.toast.published-release.description': 'Questa release non è più fissata',
  /** The toast title that will be shown when the user has a release perspective which is now published */
  'release.toast.published-release.title': "La release '{{title}}' è stata pubblicata",
  /** The toast title shown when a link selects a release in a studio with content releases off. `{{name}}` is the release id from the link */
  'release.toast.releases-off-perspective.title':
    'Le release sono disattivate in questo studio, quindi questo link si apre senza la sua release',
  /** Error toast for rescheduling a draft */
  'release.toast.reschedule-scheduled-draft.error':
    'Impossibile ripianificare il documento di bozza pianificato <strong>{{title}}</strong>: {{error}}',
  /** Success toast for rescheduling a draft */
  'release.toast.reschedule-scheduled-draft.success':
    'Il documento di bozza pianificato <strong>{{title}}</strong> è stato ripianificato.',
  /** Error toast for scheduling a paused draft */
  'release.toast.schedule-publish.error': 'Impossibile pianificare la bozza: {{error}}',
  /** Success toast for scheduling a paused draft */
  'release.toast.schedule-publish.success': 'Bozza pianificata con successo',
  /** The toast title that will be shown when the user has a scheduled draft perspective which is now published */
  'release.toast.scheduled-draft-published.title': 'La bozza pianificata è stata pubblicata',
  /** Label for when a version of a document has already been added to the release */
  'release.tooltip.already-added': 'Una versione di questo documento è già stata aggiunta',
  /** Label for when a release is scheduled / scheduling and a user can't add a document version to it */
  'release.tooltip.locked':
    'Questa release è stata pianificata. Annulla la pianificazione per aggiungere altri documenti.',
  /** Label for the release type 'as soon as possible' */
  'release.type.asap': 'Il prima possibile',
  /** Label for the release type 'at time', meaning it's a release with a scheduled date */
  'release.type.scheduled': 'A un orario specifico',
  /** Label for the release type 'undecided' */
  'release.type.undecided': 'Non deciso',
  /** Tooltip for the dropdown to show all versions of document */
  'release.version-list.tooltip': 'Vedi tutte le versioni del documento',

  /** Button text for contacting support in the releases misconfiguration dialog */
  'releases.upsell.misconfiguration.contact-support': 'Contatta il Supporto',
  /** Header for the releases misconfiguration dialog */
  'releases.upsell.misconfiguration.header':
    'Problema di configurazione delle release di contenuti',
  /** Message shown in the releases misconfiguration dialog */
  'releases.upsell.misconfiguration.message':
    'Le release di contenuti sono abilitate per il tuo progetto, ma sembra che ci sia un problema di configurazione con i limiti delle release. Contatta il supporto per far configurare correttamente le release di contenuti.',

  /** Confirm button text for the schedule publish dialog */
  'schedule-publish-dialog.confirm': 'Pianifica',
  /** Description for the schedule publish dialog */
  'schedule-publish-dialog.description':
    'Seleziona quando questo documento dovrebbe essere pubblicato.',
  /** Header for the schedule publish dialog */
  'schedule-publish-dialog.header': 'Pianifica la pubblicazione della bozza',

  /** Title for a scheduled draft release */
  'scheduled-drafts.release.title': 'Pubblicazione pianificata',

  /** Label for the dataset of the workspace whose schema failed to compile */
  'schema-errors.location.dataset': 'Dataset',
  /** Label for the project ID of the workspace whose schema failed to compile */
  'schema-errors.location.project-id': 'ID progetto',
  /** Label for the source within the workspace whose schema failed to compile
   * @deprecated no longer in use
   */
  'schema-errors.location.source': 'Origine',
  /** Title for the section naming the workspace whose schema failed to compile */
  'schema-errors.location.title': "Posizione dell'errore",
  /** Label for the workspace whose schema failed to compile */
  'schema-errors.location.workspace': 'Workspace',
  /** Title for the schema errors screen */
  'schema-errors.title': 'Errori dello schema',

  /** Accessibility label to open search action when the search would go fullscreen (eg on narrower screens) */
  'search.action-open-aria-label': 'Apri ricerca',
  /** Action label for adding a search filter */
  'search.action.add-filter': 'Aggiungi filtro',
  /** Action label for clearing search filters */
  'search.action.clear-filters': 'Cancella filtri',
  /** Label for action to clear recent searches */
  'search.action.clear-recent-searches': 'Cancella ricerche recenti',
  /** Accessibility label for action to clear all currently applied document type filters */
  'search.action.clear-type-filters-aria-label': 'Cancella filtri selezionati',
  /** Label for action to clear all currently applied document type filters */
  'search.action.clear-type-filters-label': 'Cancella',
  /** Accessibility label for when the search is full screen (on narrow screens) and you want to close the search */
  'search.action.close-search-aria-label': 'Chiudi ricerca',
  /** Accessibility label for filtering by document type */
  'search.action.filter-by-document-type-aria-label': 'Filtra per tipo di documento',
  /** Accessibility action label for removing an already applied search filter */
  'search.action.remove-filter-aria-label': 'Rimuovi filtro',
  /**
   * Text displayed when either no document type(s) have been selected, or we need a fallback,
   * eg "Search for all types".
   */
  'search.action.search-all-types': 'Cerca tutti i documenti',
  /**
   * Text displayed when we are able to determine one or more document types that will be used for
   * searching, and can fit within the space assigned by the design.
   */
  'search.action.search-specific-types': 'Cerca {{types, list}}',
  /**
   * Text displayed when we are able to determine one or more document types that will be used for
   * searching, but cannot list them all within the space assigned by the design, so we need an
   * additional "and X more" suffix. Allows using pluralization suffixes, eg `_one`, `_other` etc.
   */
  'search.action.search-specific-types-truncated': 'Cerca {{types, list}} +{{count}} altri',
  /** Dialog title for action to select an asset of unknown type */
  'search.action.select-asset': 'Seleziona risorsa',
  /** Dialog title for action to select a file asset */
  'search.action.select-asset_file': 'Seleziona file',
  /** Dialog title for action to select an image asset */
  'search.action.select-asset_image': 'Seleziona immagine',
  /** Accessibility label for when the search is full screen (on narrow screens) and you want to hide filters */
  'search.action.toggle-filters-aria-label_hide': 'Nascondi filtri',
  /** Accessibility label for when the search is full screen (on narrow screens) and you want to show filters */
  'search.action.toggle-filters-aria-label_show': 'Mostra filtri',
  /** Label for when the search is full screen (on narrow screens) and you want to hide filters */
  'search.action.toggle-filters-label_hide': 'Nascondi filtri',
  /** Label for when the search is full screen (on narrow screens) and you want to show filters */
  'search.action.toggle-filters-label_show': 'Mostra filtri',
  /** Tooltip text for the global search button */
  'search.button.tooltip': 'Cerca',
  /**
   * A list of provided types (use `list` formatter preferably).
   */
  'search.document-type-list': '{{types, list}}',
  /**
   * In the context of a list of document types - no filtering selection has been done,
   * thus the default is "all types".
   */
  'search.document-type-list-all-types': 'Tutti i tipi',
  /**
   * A list of provided types that has been truncated - more types are included but not displayed,
   * thus we need to indicate that there are more. Allows using pluralization suffixes,
   * eg `_one`, `_other` etc.
   */
  'search.document-type-list-truncated': '{{types, list}} +{{count}} altri',
  /** Accessibility label for list displaying the available document types */
  'search.document-types-aria-label': 'Tipi di documento',
  /** Label for when no document types matching the filter are found */
  'search.document-types-no-matches-found': 'Nessuna corrispondenza per {{filter}}',
  /** Description for error when a filter cannot be displayed, describes that you should check the schema */
  'search.error.display-filter-description':
    'Questo può indicare opzioni non valide definite nel tuo schema.',
  /** Title for error when a filter cannot be displayed (mainly a developer-oriented error) */
  'search.error.display-filter-title':
    'Si è verificato un errore durante la visualizzazione di questo filtro.',
  /** Description for error when no valid asset source is found, describes that you should check the the current studio config */
  'search.error.no-valid-asset-source-check-config-description':
    'Assicurati che sia abilitato nel file di configurazione del tuo studio.',
  /** Description for error when no valid asset source is found, describes that only the default asset is supported */
  'search.error.no-valid-asset-source-only-default-description':
    'Attualmente, è supportata solo la fonte di risorse predefinita.',
  /** Title for error when no valid asset sources found */
  'search.error.no-valid-asset-source-title': 'Nessuna fonte di asset valida trovata.',
  /** Helpful description for when search returned an error that we are not able to describe in detail */
  'search.error.unspecified-error-help-description':
    'Per favore riprova o controlla la tua connessione',
  /** Title label for when search returned an error that we are not able to describe in detail */
  'search.error.unspecified-error-title': 'Qualcosa è andato storto durante la ricerca',
  /**
   * Label for "All fields", a label that appears above the list of available fields when filtering.
   * If one or more document type has been chosen as filter, this label is replaced with a group of
   * fields per selected document type
   */
  'search.filter-all-fields-header': 'Tutti i campi',
  /** Label for the action of changing from one file to a different file in asset search filter */
  'search.filter-asset-change_file': 'Cambia file',
  /** Label for the action of changing from one image to a different image in asset search filter */
  'search.filter-asset-change_image': 'Cambia immagine',
  /** Label for the action of clearing the currently selected asset in an image/file filter */
  'search.filter-asset-clear': 'Pulisci',
  /** Label for the action of selecting a file in asset search filter */
  'search.filter-asset-select_file': 'Seleziona file',
  /** Label for the action of selecting an image in asset search filter */
  'search.filter-asset-select_image': 'Seleziona immagine',
  /** Label for boolean filter - false */
  'search.filter-boolean-false': 'Falso',
  /** Label for boolean filter - true */
  'search.filter-boolean-true': 'Vero',
  /** Accessibility label for list that lets you filter fields by title, when adding a new filter in search */
  'search.filter-by-title-aria-label': 'Filtra per titolo',
  /** Accessibility label for date filter input */
  'search.filter-date-aria-label': 'Data',
  /** Accessibility label for selecting end date on the date range search filter */
  'search.filter-date-range-end-date-aria-label': 'Data di fine',
  /** Accessibility label for selecting start date on the date range search filter */
  'search.filter-date-range-start-date-aria-label': 'Data di inizio',
  /**
   * Label for "Days"/"Months"/"Years" when selecting it as unit in "X days ago" search filter.
   * Capitalized, as it would be listed in a dropdown.
   */
  'search.filter-date-unit_days': 'Giorni',
  'search.filter-date-unit_months': 'Mesi',
  'search.filter-date-unit_years': 'Anni',
  /** Accessibility label for selecting the unit (day/month/year) when adding "X days ago" search filter */
  'search.filter-date-unit-aria-label': 'Seleziona unità',
  /** Accessibility label for the input value (days/months/years) when adding "X days ago" search filter */
  'search.filter-date-value-aria-label': "Valore dell'unità",
  /** Label for "field description" shown in tooltip when navigating list of possible fields to filter */
  'search.filter-field-tooltip-description': 'Descrizione del campo',
  /** Label for "field name" shown in tooltip when navigating list of possible fields to filter */
  'search.filter-field-tooltip-name': 'Nome del campo',
  /** Label for "Used in document types", a list of the document types a field appears in. Shown in tooltip when navigating list of possible fields to filter */
  'search.filter-field-tooltip-used-in-document-types': 'Utilizzato nei tipi di documento',
  /** Label for when no fields/filters are found for the given term */
  'search.filter-no-matches-found': 'Nessuna corrispondenza per {{filter}}',
  /** Placeholder value for maximum numeric value filter */
  'search.filter-number-max-value-placeholder': 'Valore massimo',
  /** Placeholder value for minimum numeric value filter */
  'search.filter-number-min-value-placeholder': 'Valore minimo',
  /** Placeholder value for the number filter */
  'search.filter-number-value-placeholder': 'Valore',
  /** Placeholder for the "Filter" input, when narrowing possible fields/filters */
  'search.filter-placeholder': 'Filtra',
  /** Label for the action of clearing the currently selected document in a reference filter */
  'search.filter-reference-clear': 'Pulisci',
  /**
   * Label for "shared fields", a label that appears above a list of fields that all filtered types
   * have in common, when adding a new filter. For instance, if "book" and "employee" both have a
   * "title" field, this field would be listed under "shared fields".
   * */
  'search.filter-shared-fields-header': 'Campi condivisi',
  /** Placeholder value for the string filter */
  'search.filter-string-value-placeholder': 'Valore',
  /** Label/placeholder prompting user to select one of the predefined, allowed values for a string field */
  'search.filter-string-value-select-predefined-value': 'Seleziona…',
  /** Accessibility label for the "Filters" list, that is shown when using "Add filter" in search (plural) */
  'search.filters-aria-label_many': undefined, // 'Filters'
  /** Accessibility label for the "Filters" list, that is shown when using "Add filter" in search (singular) */
  'search.filters-aria-label_one': 'Filtro',
  /** Accessibility label for the "Filters" list, that is shown when using "Add filter" in search (plural) */
  'search.filters-aria-label_other': 'Filtri',
  /** Label for instructions on how to use the search - displayed when no recent searches are available */
  'search.instructions': 'Usa <ControlsIcon/> per affinare la tua ricerca',
  /** Helpful description for when no search results are found */
  'search.no-results-help-description': "Prova un'altra parola chiave o aggiusta i tuoi filtri",
  /** Title label for when no search results are found */
  'search.no-results-title': 'Nessun risultato trovato',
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
    '<Field/> <Operator>ha</Operator> <Value>{{count}} elemento</Value>',
  'search.operator.array-count-equal.description_other':
    '<Field/> <Operator>ha</Operator> <Value>{{count}} elementi</Value>',
  'search.operator.array-count-equal.name': 'la quantità è',
  'search.operator.array-count-gt.description_many': undefined, // '<Field/> <Operator>has ></Operator> <Value>{{count}} items</Value>'
  'search.operator.array-count-gt.description_one':
    '<Field/> <Operator>ha ></Operator> <Value>{{count}} elemento</Value>',
  'search.operator.array-count-gt.description_other':
    '<Field/> <Operator>ha ></Operator> <Value>{{count}} elementi</Value>',
  'search.operator.array-count-gt.name': 'quantità maggiore di',
  'search.operator.array-count-gte.description_many': undefined, // '<Field/> <Operator>has ≥</Operator> <Value>{{count}} items</Value>'
  'search.operator.array-count-gte.description_one':
    '<Field/> <Operator>ha ≥</Operator> <Value>{{count}} elemento</Value>',
  'search.operator.array-count-gte.description_other':
    '<Field/> <Operator>ha ≥</Operator> <Value>{{count}} elementi</Value>',
  'search.operator.array-count-gte.name': 'quantità maggiore o uguale a',
  'search.operator.array-count-lt.description_many': undefined, // '<Field/> <Operator>has <</Operator> <Value>{{count}} items</Value>'
  'search.operator.array-count-lt.description_one':
    '<Field/> <Operator>ha <</Operator> <Value>{{count}} elemento</Value>',
  'search.operator.array-count-lt.description_other':
    '<Field/> <Operator>ha <</Operator> <Value>{{count}} elementi</Value>',
  'search.operator.array-count-lt.name': 'quantità minore di',
  'search.operator.array-count-lte.description_many': undefined, // '<Field/> <Operator>has ≤</Operator> <Value>{{count}} items</Value>'
  'search.operator.array-count-lte.description_one':
    '<Field/> <Operator>ha ≤</Operator> <Value>{{count}} elemento</Value>',
  'search.operator.array-count-lte.description_other':
    '<Field/> <Operator>ha ≤</Operator> <Value>{{count}} elementi</Value>',
  'search.operator.array-count-lte.name': 'quantità minore o uguale a',
  'search.operator.array-count-not-equal.description_many': undefined, // '<Field/> <Operator>does not have</Operator> <Value>{{count}} items</Value>'
  'search.operator.array-count-not-equal.description_one':
    '<Field/> <Operator>non ha</Operator> <Value>{{count}} elemento</Value>',
  'search.operator.array-count-not-equal.description_other':
    '<Field/> <Operator>non ha</Operator> <Value>{{count}} elementi</Value>',
  'search.operator.array-count-not-equal.name': 'quantità non è',
  /**
   * Array should have a count within the range of given filter values.
   * Gets passed `{{from}}` and `{{to}}` values.
   **/
  'search.operator.array-count-range.description':
    '<Field/> <Operator>ha tra</Operator> <Value>{{from}} → {{to}} elementi</Value>',
  'search.operator.array-count-range.name': 'quantità è tra',
  'search.operator.array-list-includes.description':
    '<Field/> <Operator>include</Operator> <Value>{{value}}</Value>',
  'search.operator.array-list-includes.name': 'include',
  'search.operator.array-list-not-includes.description':
    '<Field/> <Operator>non include</Operator> <Value>{{value}}</Value>',
  'search.operator.array-list-not-includes.name': 'non include',
  'search.operator.array-reference-includes.description':
    '<Field/> <Operator>include</Operator> <Value>{{value}}</Value>',
  'search.operator.array-reference-includes.name': 'include',
  'search.operator.array-reference-not-includes.description':
    '<Field/> <Operator>non include</Operator> <Value>{{value}}</Value>',
  'search.operator.array-reference-not-includes.name': 'non include',
  'search.operator.asset-file-equal.description':
    '<Field/> <Operator>è</Operator> <Value>{{value}}</Value>',
  'search.operator.asset-file-equal.name': 'è',
  'search.operator.asset-file-not-equal.description':
    '<Field/> <Operator>non è</Operator> <Value>{{value}}</Value>',
  'search.operator.asset-file-not-equal.name': 'non è',
  'search.operator.asset-image-equal.description':
    '<Field/> <Operator>è</Operator> <Value>{{value}}</Value>',
  'search.operator.asset-image-equal.name': 'è',
  'search.operator.asset-image-not-equal.description':
    '<Field/> <Operator>non è</Operator> <Value>{{value}}</Value>',
  'search.operator.asset-image-not-equal.name': 'non è',
  /**
   * Boolean value should be the given filter value (true/false).
   * Context passed is `true` and `false`, allowing for more specific translations:
   * - `search.operator.boolean-equal.description_true`
   * - `search.operator.boolean-equal.description_false`
   */
  'search.operator.boolean-equal.description':
    '<Field/> <Operator>è</Operator> <Value>{{value}}</Value>',
  'search.operator.boolean-equal.name': 'è',
  'search.operator.date-after.description':
    '<Field/> <Operator>è dopo</Operator> <Value>{{value}}</Value>',
  'search.operator.date-after.name': 'dopo',
  'search.operator.date-before.description':
    '<Field/> <Operator>è prima</Operator> <Value>{{value}}</Value>',
  'search.operator.date-before.name': 'prima',
  'search.operator.date-equal.description':
    '<Field/> <Operator>è</Operator> <Value>{{value}}</Value>',
  'search.operator.date-equal.name': 'è',
  'search.operator.date-last.description':
    '<Field/> <Operator>è negli ultimi</Operator> <Value>{{value}}</Value>',
  'search.operator.date-last.name': 'ultimo',
  'search.operator.date-not-equal.description':
    '<Field/> <Operator>non è</Operator> <Value>{{value}}</Value>',
  'search.operator.date-not-equal.name': 'non è',
  'search.operator.date-range.description': '<Field/> <Operator>è tra</Operator> <Value/>',
  'search.operator.date-range.name': 'è tra',
  'search.operator.date-time-after.description':
    '<Field/> <Operator>è dopo</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-after.name': 'dopo',
  'search.operator.date-time-before.description':
    '<Field/> <Operator>è prima</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-before.name': 'prima',
  'search.operator.date-time-equal.description':
    '<Field/> <Operator>è</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-equal.name': 'è',
  'search.operator.date-time-last.description':
    '<Field/> <Operator>è negli ultimi</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-last.name': 'ultimo',
  'search.operator.date-time-not-equal.description':
    '<Field/> <Operator>non è</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-not-equal.name': 'non è',
  'search.operator.date-time-range.description': '<Field/> <Operator>è tra</Operator> <Value/>',
  'search.operator.date-time-range.name': 'è tra',
  'search.operator.defined.description': '<Field/> <Operator>è</Operator> <Value>non vuoto</Value>',
  'search.operator.defined.name': 'non vuoto',
  'search.operator.not-defined.description': '<Field/> <Operator>è</Operator> <Value>vuoto</Value>',
  'search.operator.not-defined.name': 'vuoto',
  'search.operator.number-equal.description':
    '<Field/> <Operator>è</Operator> <Value>{{value}}</Value>',
  'search.operator.number-equal.name': 'è',
  'search.operator.number-gt.description':
    '<Field/> <Operator>></Operator> <Value>{{value}}</Value>',
  'search.operator.number-gt.name': 'maggiore di',
  'search.operator.number-gte.description':
    '<Field/> <Operator>≥</Operator> <Value>{{value}}</Value>',
  'search.operator.number-gte.name': 'maggiore o uguale a',
  'search.operator.number-lt.description':
    '<Field/> <Operator><</Operator> <Value>{{value}}</Value>',
  'search.operator.number-lt.name': 'minore di',
  'search.operator.number-lte.description':
    '<Field/> <Operator>≤</Operator> <Value>{{value}}</Value>',
  'search.operator.number-lte.name': 'minore o uguale a',
  'search.operator.number-not-equal.description':
    '<Field/> <Operator>non è</Operator> <Value>{{value}}</Value>',
  'search.operator.number-not-equal.name': 'non è',
  'search.operator.number-range.description':
    '<Field/> <Operator>è tra</Operator> <Value>{{from}} → {{to}}</Value>',
  'search.operator.number-range.name': 'è tra',
  'search.operator.portable-text-contains.description':
    '<Field/> <Operator>contiene</Operator> <Value>{{value}}</Value>',
  'search.operator.portable-text-contains.name': 'contiene',
  'search.operator.portable-text-equal.description':
    '<Field/> <Operator>è</Operator> <Value>{{value}}</Value>',
  'search.operator.portable-text-equal.name': 'è',
  'search.operator.portable-text-not-contains.description':
    '<Field/> <Operator>non contiene</Operator> <Value>{{value}}</Value>',
  'search.operator.portable-text-not-contains.name': 'non contiene',
  'search.operator.portable-text-not-equal.description':
    '<Field/> <Operator>non è</Operator> <Value>{{value}}</Value>',
  'search.operator.portable-text-not-equal.name': 'non è',
  'search.operator.reference-asset-file.description':
    '<Field/> <Operator>→</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-asset-file.name': 'file',
  'search.operator.reference-asset-image.description':
    '<Field/> <Operator>→</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-asset-image.name': 'immagine',
  'search.operator.reference-document.description':
    '<Field/> <Operator>→</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-document.name': 'documento',
  'search.operator.reference-equal.description':
    '<Field/> <Operator>è</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-equal.name': 'è',
  'search.operator.reference-not-equal.description':
    '<Field/> <Operator>non è</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-not-equal.name': 'non è',
  'search.operator.slug-contains.description':
    '<Field/> <Operator>contiene</Operator> <Value>{{value}}</Value>',
  'search.operator.slug-contains.name': 'contiene',
  'search.operator.slug-equal.description':
    '<Field/> <Operator>è</Operator> <Value>{{value}}</Value>',
  'search.operator.slug-equal.name': 'è',
  'search.operator.slug-not-contains.description':
    '<Field/> <Operator>non contiene</Operator> <Value>{{value}}</Value>',
  'search.operator.slug-not-contains.name': 'non contiene',
  'search.operator.slug-not-equal.description':
    '<Field/> <Operator>non è</Operator> <Value>{{value}}</Value>',
  'search.operator.slug-not-equal.name': 'non è',
  'search.operator.string-contains.description':
    '<Field/> <Operator>contiene</Operator> <Value>{{value}}</Value>',
  'search.operator.string-contains.name': 'contiene',
  'search.operator.string-equal.description':
    '<Field/> <Operator>è</Operator> <Value>{{value}}</Value>',
  'search.operator.string-equal.name': 'è',
  'search.operator.string-list-equal.description':
    '<Field/> <Operator>è</Operator> <Value>{{value}}</Value>',
  'search.operator.string-list-equal.name': 'è',
  'search.operator.string-list-not-equal.description':
    '<Field/> <Operator>non è</Operator> <Value>{{value}}</Value>',
  'search.operator.string-list-not-equal.name': 'non è',
  'search.operator.string-not-contains.description':
    '<Field/> <Operator>non contiene</Operator> <Value>{{value}}</Value>',
  'search.operator.string-not-contains.name': 'non contiene',
  'search.operator.string-not-equal.description':
    '<Field/> <Operator>non è</Operator> <Value>{{value}}</Value>',
  'search.operator.string-not-equal.name': 'non è',
  /** Label for the "Best match" search ordering type */
  'search.ordering.best-match-label': 'Migliore corrispondenza',
  /** Label for the "Created: Oldest first" search ordering type */
  'search.ordering.created-ascending-label': 'Creato: Dal più vecchio',
  /** Label for the "Created: Newest first" search ordering type */
  'search.ordering.created-descending-label': 'Creato: Dal più recente',
  /** Label for the "Updated: Oldest first" search ordering type */
  'search.ordering.updated-ascending-label': 'Aggiornato: Dal più vecchio',
  /** Label for the "Updated: Newest first" search ordering type */
  'search.ordering.updated-descending-label': 'Aggiornato: Dal più recente',
  /** Placeholder text for the global search input field */
  'search.placeholder': 'Cerca',
  /** Accessibility label for the recent searches section, shown when no valid search terms has been given */
  'search.recent-searches-aria-label': 'Ricerche recenti',
  /** Label/heading shown for the recent searches section */
  'search.recent-searches-label': 'Ricerche recenti',
  /** Accessibility label for the search results section, shown when the user has typed valid terms */
  'search.search-results-aria-label': 'Risultati della ricerca',

  /** Accessibility label for the navbar status button */
  'status-button.aria-label': 'Stato della configurazione',

  'time-zone.action.search-for-timezone-placeholder': 'Cerca una città o un fuso orario',
  'time-zone.action.select-local-time-zone': 'Seleziona il fuso orario locale',
  'time-zone.dialog-info.content-releases':
    'Il fuso orario selezionato cambierà il modo in cui le date sono rappresentate nelle release dei contenuti.',
  'time-zone.dialog-info.input':
    'Il fuso orario selezionato cambierà il modo in cui le date sono rappresentate solo per questo input in questo documento.',
  'time-zone.dialog-info.scheduled-publishing':
    'Il fuso orario selezionato cambierà il modo in cui le date sono rappresentate nelle pianificazioni.',
  'time-zone.local-time': 'ora locale',
  'time-zone.time-zone': 'Fuso orario',
  /**
   * Tooltip content for the time zone dialog
   * @deprecated no longer in use
   */
  'time-zone.time-zone-tooltip-content-releases':
    'Visualizzazione delle release in {{alternativeName}} GMT{{offset}}',
  'time-zone.time-zone-tooltip-input':
    'Visualizzazione di <em>{{title}}</em> in {{alternativeName}} GMT{{offset}}',
  /**
   * Tooltip content for the time zone dialog
   * @deprecated no longer in use
   */
  'time-zone.time-zone-tooltip-scheduled-publishing':
    'Visualizzazione delle pianificazioni in {{alternativeName}} GMT{{offset}}',

  /** Title for the changes tooltip in the history inspector*/
  'timeline.changes.title': 'Modifiche di',
  /** Description for error when the timeline for the given document can't be loaded */
  'timeline.error.load-document-changes-description':
    'Le transazioni della cronologia del documento non sono state interessate.',
  /** Title for error when the timeline for the given document can't be loaded */
  'timeline.error.load-document-changes-title':
    'Si è verificato un errore durante il recupero delle modifiche al documento.',
  /** Description for error when the timeline for the given document can't be loaded */
  'timeline.error.load-document-changes-version-description':
    "Abilita l'API degli eventi tramite la configurazione dello Studio per visualizzare la cronologia dei documenti.",
  /** Title for error when the timeline for the given version document can't be loaded */
  'timeline.error.load-document-changes-version-title':
    "La cronologia delle versioni dei documenti è disponibile solo tramite l'API degli Eventi.",
  /** Error description for when the document doesn't have history */
  'timeline.error.no-document-history-description':
    'Cambiando il contenuto del documento, le versioni del documento appariranno in questo menu.',
  /** Error title for when the document doesn't have history */
  'timeline.error.no-document-history-title': 'Nessuna cronologia del documento',
  /** Error prompt when revision cannot be loaded */
  'timeline.error.unable-to-load-revision': 'Impossibile caricare la revisione',
  /** Label for when the timeline item is the latest in the history */
  'timeline.latest': 'Più recente',
  /** Label for latest revision for timeline menu dropdown */
  'timeline.latest-revision': 'Ultima revisione',
  /**
   * Label for latest revision for timeline menu dropdown
   * @deprecated as of `v3.47.0` `timeline.latest-revision` should be used instead. Note: _usage_ of this key is deprecated, but Studios on `< v3.47.0` still require this key to be _defined_
   * */
  'timeline.latest-version': 'Ultima versione',
  /** The aria-label for the list of revisions in the timeline */
  'timeline.list.aria-label': 'Revisioni del documento',
  /** Label for loading history */
  'timeline.loading-history': 'Caricamento cronologia…',
  'timeline.no-previous-events': 'Nessun evento precedente',
  /** Label shown in review changes timeline when a document has been created */
  'timeline.operation.created': 'Creato',
  /** Label shown in review changes timeline when a document has been created, with a timestamp */
  'timeline.operation.created_timestamp': 'Creato: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document was initially created */
  'timeline.operation.created-initial': 'Creato',
  /** Label shown in review changes timeline when a document was initially created, with a timestamp */
  'timeline.operation.created-initial_timestamp': 'Creato: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document has been deleted */
  'timeline.operation.deleted': 'Eliminato',
  /** Label shown in review changes timeline when a document has been deleted, with a timestamp */
  'timeline.operation.deleted_timestamp': 'Eliminato: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a draft document has been created*/
  'timeline.operation.draft-created': 'Bozza creata',
  /** Label shown in review changes timeline when a draft document has been created, with a timestamp */
  'timeline.operation.draft-created_timestamp': 'Bozza creata: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a draft has been discarded */
  'timeline.operation.draft-discarded': 'Bozza scartata',
  /** Label shown in review changes timeline when a draft has been discarded, with a timestamp */
  'timeline.operation.draft-discarded_timestamp': 'Bozza scartata: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a draft has been edited */
  'timeline.operation.edited-draft': 'Modificato',
  /** Label shown in review changes timeline when a draft has been edited, with a timestamp */
  'timeline.operation.edited-draft_timestamp': 'Modificato: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document has been edited live */
  'timeline.operation.edited-live': 'Modificato in tempo reale',
  /** Label shown in review changes timeline when a document has been edited live, with a timestamp */
  'timeline.operation.edited-live_timestamp': 'Modificato in tempo reale: {{timestamp, datetime}}',
  /** Label shown in review changes timeline event when transactions have been deleted by retention policy */
  'timeline.operation.history-cleared': 'Cancellato dalla politica di conservazione',
  /** Label shown in review changes timeline when a document was published */
  'timeline.operation.published': 'Pubblicato',
  /** Label shown in review changes timeline when a document was published, with a timestamp */
  'timeline.operation.published_timestamp': 'Pubblicato: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document was unpublished */
  'timeline.operation.unpublished': 'Non pubblicato',
  /** Label shown in review changes timeline when a document was unpublished, with a timestamp */
  'timeline.operation.unpublished_timestamp': 'Non pubblicato: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document version has been created */
  'timeline.operation.version-created': 'Versione creata',
  /** Label shown in review changes timeline when a document version has been created, with a timestamp */
  'timeline.operation.version-created_timestamp': 'Versione creata: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document version has been discarded */
  'timeline.operation.version-discarded': 'Versione scartata',
  /** Label shown in review changes timeline when a document version has been discarded, with a timestamp */
  'timeline.operation.version-discarded_timestamp': 'Versione scartata: {{timestamp, datetime}}',
  /**
   * Label for determining since which version the changes for timeline menu dropdown are showing.
   * Receives the time label as a parameter (`timestamp`).
   */
  'timeline.since': 'Da: {{timestamp, datetime}}',
  /** Label for missing change version for timeline menu dropdown are showing */
  'timeline.since-version-missing': 'Da: versione sconosciuta',

  /** Aria label for the action buttons in the PTE toolbar */
  'toolbar.portable-text.action-button-aria-label': '{{action}}',

  /** Accessibility label for the breadcrumb menu */
  'tree-editing-dialog.breadcrumbs.menu': 'Menu breadcrumb',
  /** Title placeholder for search input in array of objects */
  'tree-editing-dialog.search-placeholder': 'Cerca',
  /** Menu aria label for the search menu */
  'tree-editing-dialog.search.menu-label': 'Menu di ricerca',
  /** Title label for when no search results are found on the tree of objects */
  'tree-editing-dialog.search.no-results-title': 'Nessun risultato trovato',
  /** Label to close the sidebar */
  'tree-editing-dialog.sidebar.action.close': 'Chiudi barra laterale',
  /** Collapse label the menu item in the sidebar  */
  'tree-editing-dialog.sidebar.action.collapse': 'Comprimi',
  /** Label to close the dialog */
  'tree-editing-dialog.sidebar.action.done': 'Fatto',
  /** Exapnd label the menu item in the sidebar  */
  'tree-editing-dialog.sidebar.action.expand': 'Espandi',
  /** Label to open the sidebar */
  'tree-editing-dialog.sidebar.action.open': 'Apri barra laterale',

  /** Label for action to claim a project created through unauthenticated provisioning */
  'user-menu.action.claim-project': 'Rivendica questo progetto',
  'user-menu.action.free-trial_many': undefined, // '{{count}} days left in trial'
  /** Label for button showing the free trial days left */
  'user-menu.action.free-trial_one': '{{count}} giorno rimanente nel periodo di prova',
  'user-menu.action.free-trial_other': '{{count}} giorni rimanenti nel periodo di prova',
  /** Label for the button showed after trial ended */
  'user-menu.action.free-trial-finished': 'Passa alla versione a pagamento',
  /** Label for action to invite members to the current sanity project */
  'user-menu.action.invite-members': 'Invita membri',
  /** Accessibility label for action to invite members to the current sanity project */
  'user-menu.action.invite-members-aria-label': 'Invita membri',
  /** Label for action to manage the current sanity project */
  'user-menu.action.manage-project': 'Gestisci progetto',
  /** Accessibility label for the action to manage the current project */
  'user-menu.action.manage-project-aria-label': 'Gestisci progetto',
  /** Tooltip helper text when portable text annotation is disabled for empty block*/
  'user-menu.action.portable-text.annotation-disabled_empty-block':
    'Impossibile applicare {{name}} a un blocco vuoto',
  /** Tooltip helper text when portable text annotation is disabled for multiple blocks */
  'user-menu.action.portable-text.annotation-disabled_multiple-blocks':
    'Impossibile applicare {{name}} a blocchi multipli',
  /** Label for action to sign out of the current sanity project */
  'user-menu.action.sign-out': 'Esci',
  /** Title for appearance section for the current studio (dark / light / system scheme) */
  'user-menu.appearance-title': 'Aspetto',
  /** Label for close menu button for user menu */
  'user-menu.close-menu': 'Chiudi menu',
  /** Description for using the "dark theme" in the appearance user menu */
  'user-menu.color-scheme.dark-description': 'Usa aspetto scuro',
  /** Title for using the "dark theme" in the appearance user menu */
  'user-menu.color-scheme.dark-title': 'Scuro',
  /** Description for using the "light theme" in the appearance user menu */
  'user-menu.color-scheme.light-description': 'Usa aspetto chiaro',
  /** Title for using the "light theme" in the appearance user menu */
  'user-menu.color-scheme.light-title': 'Chiaro',
  /** Description for using "system apparence" in the appearance user menu */
  'user-menu.color-scheme.system-description': 'Usa aspetto del sistema',
  /** Title for using system apparence in the appearance user menu */
  'user-menu.color-scheme.system-title': 'Sistema',
  /** Title for locale section for the current studio */
  'user-menu.locale-title': 'Lingua',
  /** Label for tooltip to show which provider the currently logged in user is using */
  'user-menu.login-provider': 'Accesso effettuato con {{providerTitle}}',
  /** Label for open menu button for user menu */
  'user-menu.open-menu': 'Apri menu',

  /** Placeholder of every search field that filters variant definitions: the Variants overview and the variant creation form's picker */
  'variants.definitions.search.placeholder': 'Cerca definizioni di varianti…',
  /** In a list of variant definitions, the heading above the ones the document has a version in, with how many */
  'variants.definitions.section.of-document': 'Varianti di questo documento ({{count}})',
  /** In a list of variant definitions, the heading above the ones the document has no version in yet */
  'variants.definitions.section.other': 'Altre varianti',

  /** Label for other users' agent bundle versions */
  'version.agent-bundle.agent-changes': "Modifiche dell'agente",
  /** Label for the current user's agent bundle versions */
  'version.agent-bundle.proposed-changes': 'Modifiche proposte',

  /**
   * Label for action to add a workspace (currently a developer-oriented action, as this will
   * lead to the documentation on workspace configuration)
   */
  'workspaces.action.add-workspace': 'Aggiungi spazio di lavoro',
  /**
   * Label for action to choose a different workspace, in the case where you are not logged in,
   * have selected a workspace, and are faced with the authentication options for the selected
   * workspace. In other words, label for the action shown when you have reconsidered which
   * workspace to authenticate in.
   */
  'workspaces.action.choose-another-workspace': 'Scegli un altro spazio di lavoro',
  /** Label for title to switch workspace before workspaces are listed */
  'workspaces.action.switch-workspace': 'Cambia workspace',
  /** Label for heading that indicates that you can choose your workspace */
  'workspaces.choose-your-workspace-label': 'Scegli il tuo spazio di lavoro',
  /** Label for the workspace menu */
  'workspaces.select-workspace-aria-label': 'Seleziona spazio di lavoro',
  /** Button label for opening the workspace switcher */
  'workspaces.select-workspace-label': 'Seleziona spazio di lavoro',
  /** Tooltip for the workspace menu */
  'workspaces.select-workspace-tooltip': 'Seleziona workspace',
  /** Title for Workplaces dropdown menu */
  'workspaces.title': 'Spazi di lavoro',
})
