import {removeUndefinedLocaleResources} from 'sanity'

export default removeUndefinedLocaleResources({
  /** "Configuration issue" header */
  'about-dialog.configuration-issue.header': 'Problème de configuration détecté',
  /** Message shown if sanity.cli.ts is missing deployment.appId */
  'about-dialog.configuration-issue.missing-appid':
    "Les mises à jour automatiques sont activées, mais aucun <code>deployment.appId</code> n'est configuré dans <code>sanity.cli.ts</code>. Ce Studio se met à jour selon le canal <strong>latest</strong>.",
  /** "View documentation" link for auto-updating studios */
  'about-dialog.configuration-issue.missing-appid.view-documentation': 'Voir la documentation',
  /** "Disabled" status for auto-updates in About-dialog */
  'about-dialog.version-info.auto-updates.disabled': 'Désactivé',
  /** "Enabled" status for auto-updates in About-dialog */
  'about-dialog.version-info.auto-updates.enabled': 'Activé',
  /** @deprecated "Auto Updates" status header in About-dialog */
  'about-dialog.version-info.auto-updates.header': 'Mises à jour automatiques',
  /** "How to enable" next to Disabled state for Auto updates in version info dialog */
  'about-dialog.version-info.auto-updates.how-to-enable': 'Activer',
  /** "Manage version" link text */
  'about-dialog.version-info.auto-updates.manage-version': 'Gérer la version',
  /** Text displayed on the "Copy to clipboard"-button after clicked */
  'about-dialog.version-info.copy-to-clipboard-button.copied-text':
    'Copié dans le presse-papiers. Bon collage !',
  /** "Copy to Clipboard" button text for copying version details from About-dialog */
  'about-dialog.version-info.copy-to-clipboard-button.text': 'Copier dans le presse-papiers',
  /** "Current version" header in version info dialog  */
  'about-dialog.version-info.current-version.header': 'Version actuelle',
  /** Deprecation warning in About-dialog: the running (or pinned) version is deprecated */
  'about-dialog.version-info.deprecated.current':
    'La v{{version}} est obsolète et ne doit plus être utilisée.',
  /** Deprecation warning in About-dialog: header */
  'about-dialog.version-info.deprecated.header': 'Version obsolète',
  /** Deprecation warning in About-dialog: what to do when the studio is auto-updating but pinned to the deprecated version */
  'about-dialog.version-info.deprecated.next-step.pinned':
    'Ce Studio est épinglé sur une version obsolète. Choisissez une autre version dans Manage.',
  /** Deprecation warning in About-dialog: what to do when the studio is not auto-updating */
  'about-dialog.version-info.deprecated.next-step.upgrade':
    'Mettez à jour le package sanity vers une version plus récente et redéployez le Studio.',
  /** Deprecation warning in About-dialog: link to the upgrade guide for studios that are not auto-updating */
  'about-dialog.version-info.deprecated.next-step.upgrade.learn-how':
    'Découvrir comment mettre à jour',
  /** Deprecation warning in About-dialog: the reason given when the version was deprecated */
  'about-dialog.version-info.deprecated.reason': 'Raison : {{reason}}',
  /** @deprecated "How to upgrade" link text */
  'about-dialog.version-info.how-to-upgrade': 'Mettre à jour maintenant',
  /** "Latest version" header in version info dialog */
  'about-dialog.version-info.latest-version.header': 'Dernière version',
  /** Info text when auto updates is enabled and a new version is available */
  'about-dialog.version-info.new-auto-update-version-available': 'Nouvelle version disponible',
  /** "New version" header in version info dialog - Note that this is not necessary a *higher* version compared to current:
   *  It's a new version configured for auto updates which in some cases could even be a version below current  */
  'about-dialog.version-info.new-version.text': 'Nouvelle version',
  /** "Reload"-button when auto updates is enabled and a new version is available */
  'about-dialog.version-info.reload': 'Recharger',
  /** "Reload to update"-tooltip when auto updates is enabled and a new version is available */
  'about-dialog.version-info.reload-to-update': 'Recharger le Studio pour mettre à jour',
  /** "Deprecated" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.deprecated': 'Obsolète',
  /** "Development" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.development': 'Développement',
  /** "New version available" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.new-version-available': 'Nouvelle version disponible',
  /** "Prerelease" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.prerelease': 'Préversion',
  /** "Up to date" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.up-to-date': 'À jour',
  /** @deprecated "Up to date" status in About-dialog */
  'about-dialog.version-info.up-to-date': 'À jour',
  /** "Upgrade"-button text */
  'about-dialog.version-info.update-button.text': 'Mettre à jour',
  /** "Upgrade"-button tooltip text */
  'about-dialog.version-info.update-button.tooltip':
    'Apprendre comment mettre à jour Sanity Studio',
  /** "User agent" header in About-dialog */
  'about-dialog.version-info.user-agent.header': 'Agent utilisateur',
  /** "View on GitHub" link from version info dialog */
  'about-dialog.version-info.view-on-github': 'Voir sur GitHub',

  /** The text used in the tooltip shown in the dialog close button */
  'announcement.dialog.close': 'Fermer',
  /** Aria label to be used in the dialog close button */
  'announcement.dialog.close-label': 'Fermer la boîte de dialogue',
  /**Text to be used in the tooltip in the button in the studio announcement card */
  'announcement.floating-button.dismiss': 'Fermer',
  /**Aria label to be used in the floating button in the studio announcement card, to dismiss the card */
  'announcement.floating-button.dismiss-label': 'Ignorer les annonces',
  /**Aria label to be used in the floating button in the studio announcement card */
  'announcement.floating-button.open-label': 'Ouvrir les annonces',

  /** Menu item for deleting the asset */
  'asset-source.asset-list.menu.delete': 'Supprimer',
  /** Menu item for showing where a particular asset is used */
  'asset-source.asset-list.menu.show-usage': "Afficher l'utilisation",
  /** Header in usage dialog for file assets */
  'asset-source.asset-usage-dialog.header_file': 'Documents utilisant le fichier',
  /** Header in usage dialog for image assets */
  'asset-source.asset-usage-dialog.header_image': 'Documents utilisant l’image',
  /** Text shown in usage dialog when loading documents using the selected asset */
  'asset-source.asset-usage-dialog.loading': 'Chargement…',
  /** Browse button text */
  'asset-source.browse-button.text': 'Sélectionner',
  /** Text for cancel action in delete-asset dialog */
  'asset-source.delete-dialog.action.cancel': 'Annuler',
  /** Text for "confirm delete" action in delete-asset dialog */
  'asset-source.delete-dialog.action.delete': 'Supprimer',
  /** Dialog header for delete-asset dialog when deleting a file */
  'asset-source.delete-dialog.header_file': 'Supprimer le fichier',
  /** Dialog header for delete-asset dialog when deleting an image */
  'asset-source.delete-dialog.header_image': 'Supprimer l’image',
  /** Text shown in delete dialog when loading documents using the selected asset */
  'asset-source.delete-dialog.loading': 'Chargement…',
  /** Message confirming to delete *named* file */
  'asset-source.delete-dialog.usage-list.confirm-delete-file_named':
    'Vous êtes sur le point de supprimer le fichier <strong>{{filename}}}</strong> et ses métadonnées. Êtes-vous sûr ?',
  /** Message confirming to delete *unnamed* file */
  'asset-source.delete-dialog.usage-list.confirm-delete-file_unnamed':
    'Vous êtes sur le point de supprimer le fichier et ses métadonnées. Êtes-vous sûr ?',
  /** Message confirming to delete *named* image */
  'asset-source.delete-dialog.usage-list.confirm-delete-image_named':
    'Vous êtes sur le point de supprimer l’image <strong>{{filename}}</strong> et ses métadonnées. Êtes-vous sûr ?',
  /** Message confirming to delete *unnamed* image */
  'asset-source.delete-dialog.usage-list.confirm-delete-image_unnamed':
    'Vous êtes sur le point de supprimer l’image et ses métadonnées. Êtes-vous sûr ?',
  /** Alt text showing on image preview in delete asset dialog  */
  'asset-source.delete-dialog.usage-list.image-preview-alt': 'Aperçu de l’image',
  /** Warning message showing when *named* file can't be deleted because it is in use */
  'asset-source.delete-dialog.usage-list.warning-file-is-in-use_named':
    "{{filename}} ne peut pas être supprimé car il est en cours d'utilisation. Pour supprimer ce fichier, vous devez d'abord retirer toutes ses utilisations.",
  /** Warning message showing when *unnamed* file can't be deleted because it is in use */
  'asset-source.delete-dialog.usage-list.warning-file-is-in-use_unnamed':
    "Ce fichier ne peut pas être supprimé car il est en cours d'utilisation. Pour le supprimer, vous devez d'abord retirer toutes ses utilisations.",
  /** Warning message showing when *named* image can't be deleted because it is in use */
  'asset-source.delete-dialog.usage-list.warning-image-is-in-use_named':
    "{{filename}} ne peut pas être supprimé car il est en cours d'utilisation. Pour supprimer cette image, vous devez d'abord retirer toutes ses utilisations.",
  /** Warning message showing when *unnamed* image can't be deleted because it is in use */
  'asset-source.delete-dialog.usage-list.warning-image-is-in-use_unnamed':
    "Cette image ne peut pas être supprimée car elle est en cours d'utilisation. Pour la supprimer, vous devez d'abord retirer toutes ses utilisations.",
  /** Text shown when the list of assets only include a specific set of types */
  'asset-source.dialog.accept-message':
    'Affichage uniquement des actifs des types acceptés : <strong>{{acceptTypes}}</strong>',
  /** Select asset dialog cancel-button */
  'asset-source.dialog.button.cancel': 'Annuler',
  /** Select asset dialog select-button */
  'asset-source.dialog.button.select': 'Sélectionner',
  /** Fallback title of the select asset dialog for files, when the input provides none */
  'asset-source.dialog.default-title_file': 'Sélectionner un fichier',
  /** Fallback title of the select asset dialog for images, when the input provides none */
  'asset-source.dialog.default-title_image': 'Sélectionner une image',
  /** Fallback title of the select asset dialog for videos, when the input provides none */
  'asset-source.dialog.default-title_video': 'Sélectionner une vidéo',
  /** Keys shared between both image asset source and file asset source */
  /** Insert asset error */
  'asset-source.dialog.insert-asset-error':
    "Erreur lors de l'insertion de l'actif. Voir la console pour plus d'informations.",
  /** Toast title shown when the list of assets failed to load */
  'asset-source.dialog.load-error': 'Échec du chargement des ressources',
  /** Select asset dialog load more items */
  'asset-source.dialog.load-more': 'Charger plus',
  /** Text shown when selecting a file but there's no files to select from
   * @deprecated no longer in use
   */
  'asset-source.dialog.no-assets_file': 'Pas de fichier',
  /** Text shown when selecting an image but there's no images to select from
   * @deprecated no longer in use
   */
  'asset-source.dialog.no-assets_image': "Pas d'image",
  'asset-source.file.asset-list.action.delete.disabled-cannot-delete-current-file':
    'Impossible de supprimer le fichier actuellement sélectionné',
  'asset-source.file.asset-list.action.delete.text': 'Supprimer',
  'asset-source.file.asset-list.action.delete.title': 'Supprimer le fichier',
  'asset-source.file.asset-list.action.select-file.title': 'Sélectionnez le fichier {{filename}}',
  'asset-source.file.asset-list.action.show-usage.title': "Afficher l'utilisation",
  'asset-source.file.asset-list.delete-failed': 'Le fichier n’a pas pu être supprimé',
  'asset-source.file.asset-list.delete-successful': 'Le fichier a été supprimé',
  'asset-source.file.asset-list.header.date-added': 'Date d’ajout',
  /** File asset source */
  'asset-source.file.asset-list.header.filename': 'Nom de fichier',
  'asset-source.file.asset-list.header.size': 'Taille',
  'asset-source.file.asset-list.header.type': 'Type',
  /** Text displayed on button or menu invoking the file asset source */
  'asset-source.file.title': 'Fichiers téléchargés',
  'asset-source.image.asset-list.delete-failed': 'L’image n’a pas pu être supprimée',
  /** Image asset source */
  'asset-source.image.asset-list.delete-successful': 'L’image a été supprimée',
  /** Text displayed on button or menu invoking the image asset source */
  'asset-source.image.title': 'Images téléchargées',
  'asset-source.usage-list.documents-using-file_named_many': undefined, // '{{count}} documents are using file <code>{{filename}}</code>'
  /** Built in asset source usage texts */
  'asset-source.usage-list.documents-using-file_named_one':
    'Un document utilise le fichier <code>{{filename}}</code>',
  'asset-source.usage-list.documents-using-file_named_other':
    '{{count}} documents utilisent le fichier <code>{{filename}}</code>',
  /** Text shown in usage dialog for a file asset when there are zero, one or more documents using the *named* file **/
  'asset-source.usage-list.documents-using-file_named_zero':
    "Aucun document n'utilise le fichier <code>{{filename}}</code>",
  'asset-source.usage-list.documents-using-file_unnamed_many': undefined, // '{{count}} documents are using this file'
  'asset-source.usage-list.documents-using-file_unnamed_one': 'Un document utilise ce fichier',
  'asset-source.usage-list.documents-using-file_unnamed_other':
    '{{count}} documents utilisent ce fichier',
  /** Text shown in usage dialog for a file asset when there are zero, one or more documents using the *unnamed* file **/
  'asset-source.usage-list.documents-using-file_unnamed_zero':
    'Aucun document n’utilise ce fichier',
  'asset-source.usage-list.documents-using-image_named_many': undefined, // '{{count}} documents are using image <code>{{filename}}</code>'
  'asset-source.usage-list.documents-using-image_named_one':
    "Un document utilise l'image <code>{{filename}}</code>",
  'asset-source.usage-list.documents-using-image_named_other':
    "{{count}} documents utilisent l'image <code>{{filename}}</code>",
  /** Text shown in usage dialog for an image asset when there are zero, one or more documents using the *named* image **/
  'asset-source.usage-list.documents-using-image_named_zero':
    "Aucun document n'utilise l'image <code>{{filename}}</code>",
  'asset-source.usage-list.documents-using-image_unnamed_many': undefined, // '{{count}} documents are using this image'
  'asset-source.usage-list.documents-using-image_unnamed_one': 'Un document utilise cette image',
  'asset-source.usage-list.documents-using-image_unnamed_other':
    '{{count}} documents utilisent cette image',
  /** Text shown in usage dialog for an image asset when there are zero, one or more documents using the *unnamed* image **/
  'asset-source.usage-list.documents-using-image_unnamed_zero':
    "Aucun document n'utilise cette image",

  /** Common (all) Asset Source texts. Note that all translation keys starting with 'asset-source.' is for the built in asset source. */
  'asset-sources.common.uploader.upload-failed.description':
    "Voir la console pour plus d'informations.",
  'asset-sources.common.uploader.upload-failed.title': 'Échec du téléchargement',
  /** Warning shown when an uploaded file already exists in the selected asset source */
  'asset-sources.common.warning.file-already-exist.description':
    'Utilisation du fichier existant trouvé dans cette source.',
  'asset-sources.common.warning.file-already-exist.title':
    'Le fichier « {{filename}} » existe déjà',
  /** Menu Items for Dataset Asset Source (will be replaced with workspace name by default) */
  'asset-sources.dataset.file.title': "Fichiers de l'espace de travail",
  'asset-sources.dataset.image.title': "Images de l'espace de travail",
  /** Accessible label for the button that closes a federated (workbench-brokered) asset source dialog */
  'asset-sources.federated.dialog.close-label': 'Fermer la boîte de dialogue',
  /** Error message shown when a federated (workbench-brokered) asset source view fails to load */
  'asset-sources.federated.error.unavailable':
    'Le chargement de cette source de ressources a échoué. Fermez la boîte de dialogue et réessayez.',
  /** Error messages for the Media Library Asset Source  */
  'asset-sources.media-library.error.library-could-not-be-resolved':
    'Un problème est survenu lors de la tentative de résolution de la bibliothèque multimédia pour ce projet.',
  /** Error message shown when no media library has been provisioned for the current organization */
  'asset-sources.media-library.error.no-media-library-provisioned':
    "Aucune bibliothèque de médias n'a été provisionnée pour cette organisation.",
  /** Menu Items for Media Library Asset Source */
  'asset-sources.media-library.file.title': 'Bibliothèque multimédia',
  'asset-sources.media-library.image.title': 'Bibliothèque multimédia',
  /** Done button text */
  'asset-sources.media-library.open-in-source-dialog.button.done': 'Terminé',
  /** Select new asset button text with target title */
  'asset-sources.media-library.open-in-source-dialog.button.select-new-asset':
    'Sélectionner un nouvel asset pour «\xA0{{targetTitle}}\xA0»',
  'asset-sources.media-library.open-in-source-dialog.button.select-new-asset-fallback':
    'Sélectionner un nouvel asset',
  /** Title for the open in source dialog */
  'asset-sources.media-library.open-in-source-dialog.title': "Modifier l'asset",
  /** Fallback title of the Media Library select dialog for files, when the input provides none */
  'asset-sources.media-library.select-dialog.title_file':
    "Sélection d'un fichier pour {{targetTitle}}",
  /** Fallback title of the Media Library select dialog for images, when the input provides none */
  'asset-sources.media-library.select-dialog.title_image':
    "Sélection d'une image pour {{targetTitle}}",
  /** Fallback title of the Media Library select dialog for videos, when the input provides none */
  'asset-sources.media-library.select-dialog.title_video':
    "Sélection d'une vidéo pour {{targetTitle}}",
  /** Title for the upload dialog (component mode) */
  'asset-sources.media-library.upload-dialog.title': 'Téléverser dans la Media Library',

  /** Banner shown on a document when the selected release has been archived */
  'banners.archived-release-banner.text':
    'La release « <strong>{{title}}</strong> » a été archivée.',
  /** Label when a release has been deleted by a different user */
  'banners.deleted-bundle-banner.text':
    "La publication '<strong>{{title}}</strong>' a été supprimée.",

  /** Action message for navigating to next month */
  'calendar.action.go-to-next-month': 'Aller au mois suivant',
  /** Action message for navigating to next year */
  'calendar.action.go-to-next-year': 'Aller à l’année suivante',
  /** Action message for navigating to previous month */
  'calendar.action.go-to-previous-month': 'Aller au mois précédent',
  /** Action message for navigating to previous year */
  'calendar.action.go-to-previous-year': 'Aller à l’année précédente',
  'calendar.action.go-to-today': 'Aujourd’hui',
  'calendar.action.go-to-today-aria-label': 'Aller à aujourd’hui',
  'calendar.action.go-to-tomorrow': 'Demain',
  'calendar.action.go-to-yesterday': 'Hier',
  /** Label for switch that controls whether or not to include time in given timestamp */
  'calendar.action.include-time-label': 'Inclure l’heure',
  /** Action message for selecting the time */
  'calendar.action.select-time': "Sélectionner l'heure",
  /** Action message for setting to the current time */
  'calendar.action.set-to-current-time': 'Régler sur l’heure actuelle',
  /** Label for selecting an hour preset. Receives a `time` param as a string on hh:mm format and a `date` param as a Date instance denoting the preset date */
  'calendar.action.set-to-time-preset': '{{time}} le {{date, datetime}}',
  /** Aria label for button to open date picker */
  'calendar.button.aria-label': 'Ouvrir le calendrier',
  /** Tooltip content for button to open datetime input */
  'calendar.button.tooltip-text': 'Sélectionner une date',
  /** Error message displayed in calendar when entered date is not the correct format */
  'calendar.error.must-be-in-format': 'Doit être au format <Emphasis>{{exampleDate}}</Emphasis>',
  /** Month name for April */
  'calendar.month-names.april': 'Avril',
  /** Month name for August */
  'calendar.month-names.august': 'Août',
  /** Month name for December */
  'calendar.month-names.december': 'Décembre',
  /** Month name for February */
  'calendar.month-names.february': 'Février',
  /** Month name for January */
  'calendar.month-names.january': 'Janvier',
  /** Month name for July */
  'calendar.month-names.july': 'Juillet',
  /** Month name for June */
  'calendar.month-names.june': 'Juin',
  /** Month name for March */
  'calendar.month-names.march': 'Mars',
  /** Month name for May */
  'calendar.month-names.may': 'Mai',
  /** Month name for November */
  'calendar.month-names.november': 'Novembre',
  /** Month name for October */
  'calendar.month-names.october': 'Octobre',
  /** Month name for September */
  'calendar.month-names.september': 'Septembre',
  /** Short weekday name for Friday */
  'calendar.weekday-names.short.friday': 'Ven',
  /** Short weekday name for Monday */
  'calendar.weekday-names.short.monday': 'Lun',
  /** Short weekday name for Saturdayday */
  'calendar.weekday-names.short.saturday': 'Sam',
  /** Short weekday name for Sunday */
  'calendar.weekday-names.short.sunday': 'Dim',
  /** Short weekday name for Thursday */
  'calendar.weekday-names.short.thursday': 'Jeu',
  /** Short weekday name for Tuesday */
  'calendar.weekday-names.short.tuesday': 'Mar',
  /** Short weekday name for Wednesday */
  'calendar.weekday-names.short.wednesday': 'Mer',

  /** Label for the close button label in Review Changes pane */
  'changes.action.close-label': 'Fermer la révision des changements',
  /** Cancel label for revert button prompt action */
  'changes.action.revert-all-cancel': 'Annuler',
  /** Revert all confirm label for revert button action - used on prompt button + review changes pane */
  'changes.action.revert-all-confirm': 'Annuler tout',
  /** Prompt for reverting all changes in document in Review Changes pane. Includes a count of changes. */
  'changes.action.revert-all-description':
    'Êtes-vous sûr de vouloir annuler les {{count}} modifications ?',
  /** Revert for confirming revert (plural) label for field change action */
  'changes.action.revert-changes-confirm-change_many': undefined, // 'Revert changes'
  /** Prompt for confirming revert change (singular) label for field change action */
  'changes.action.revert-changes-confirm-change_one': 'Annuler la modification',
  /** Revert for confirming revert (plural) label for field change action */
  'changes.action.revert-changes-confirm-change_other': 'Annuler les modifications',
  /** Prompt for reverting changes for a field change */
  'changes.action.revert-changes-description':
    'Êtes-vous sûr de vouloir annuler les modifications ?',
  /** Prompt for reverting changes for a field change */
  'changes.action.revert-changes-description_many': undefined, // 'Are you sure you want to revert the changes?'
  /** Prompt for reverting changes for a group change, eg multiple changes */
  'changes.action.revert-changes-description_one':
    'Êtes-vous sûr de vouloir annuler la modification ?',
  /** Label for when the action of the change was to set something that was previously empty, eg a field was given a value, an array item was added, an asset was selected or similar */
  'changes.added-label': 'Ajouté',
  /** Array diff: An item was added in a given position (`{{position}}`) */
  'changes.array.item-added-in-position': 'Ajouté à la position {{position}}',
  'changes.array.item-moved_down_many': undefined, // 'Moved {{count}} positions down'
  'changes.array.item-moved_down_one': 'Déplacé d’une position vers le bas',
  'changes.array.item-moved_down_other': 'Déplacé de {{count}} positions vers le bas',
  'changes.array.item-moved_up_many': undefined, // 'Moved {{count}} positions up'
  /**
   * Array diff: An item was moved within the array.
   * Receives `{{count}}` representing number of positions it moved.
   * Context is the direction of the move, either `up` or `down`.
   */
  'changes.array.item-moved_up_one': 'Déplacé d’une position vers le haut',
  'changes.array.item-moved_up_other': 'Déplacé de {{count}} positions vers le haut',
  /** Array diff: An item was removed from a given position (`{{position}}`) */
  'changes.array.item-removed-from-position': 'Retiré de la position {{position}}',
  /** Accessibility label for the "change bar" shown when there are edits on a field-level */
  'changes.change-bar.aria-label': 'Réviser les changements',
  /** Label for when the action of the change was _not_ an add/remove, eg a text field changed value, an image was changed from one asset to another or similar */
  'changes.changed-label': 'Modifié',
  /** Label and text for tooltip that indicates the authors of the changes */
  'changes.changes-by-author': 'Changements par',
  /** Additional text shown in development mode when a diff component crashes during rendering */
  'changes.error-boundary.developer-info':
    'Consultez la console développeur pour plus d’informations',
  /** Text shown when a diff component crashes during rendering, triggering the error boundary */
  'changes.error-boundary.title': 'Le rendu des modifications de ce champ a provoqué une erreur',
  'changes.error-description': 'Nous ne pouvons pas charger les modifications pour ce document.',
  /** Error title when changes could not be loaded */
  'changes.error-title': "Quelque chose s'est mal passé",
  /** Error message shown when the value of a field is not the expected one */
  'changes.error.incorrect-type-message':
    'Erreur de valeur : La valeur est de type "<code>{{actualType}}</code>", attendu "<code>{{expectedType}}</code>"',
  /** File diff: Fallback title for the meta info section when there is no original filename to use  */
  'changes.file.meta-info-fallback-title': 'Sans titre',
  /** The base-variant mark's tooltip, before the chips naming the base variant and the compared version: "Differs from [Default] [Draft]" */
  'changes.from-base-variant.differs-from': 'Diffère de',
  /** The label displayed to indicate a document's value is different to its base variant. */
  'changes.from-base-variant.label': 'Modifié par rapport à la variante de base',
  /** In the comparison view, the field mark's tooltip chip naming the version the field is compared with: "Differs from [Reference]" */
  'changes.from-reference.reference': 'Référence',
  /** Image diff: Text shown in tooltip when hovering hotspot that has changed in diff view */
  'changes.image.crop-changed': 'Recadrage modifié',
  /** Image diff: Text shown if the previous image asset was deleted (shouldn't theoretically happen) */
  'changes.image.deleted': 'Image supprimée',
  /** Image diff: Text shown if the image failed to be loaded when previewing it */
  'changes.image.error-loading-image': 'Erreur lors du chargement de l’image',
  /** Image diff: Text shown in tooltip when hovering hotspot that has changed in diff view */
  'changes.image.hotspot-changed': 'Point chaud modifié',
  /** Image diff: Fallback title for the meta info section when there is no original filename to use  */
  'changes.image.meta-info-fallback-title': 'Sans titre',
  /** Image diff: Text shown if no asset has been set for the field (but has metadata changes) */
  'changes.image.no-asset-set': 'Image non définie',
  /** Image diff: Text shown when the from/to state has/had no image */
  'changes.image.no-image-placeholder': '(pas d’image)',
  /** Label for the "from" value in the change inspector */
  'changes.inspector.from-label': 'De',
  /** Label for the "meta" (field path, action etc) information in the change inspector */
  'changes.inspector.meta-label': 'Méta',
  /** Label for the "to" value in the change inspector */
  'changes.inspector.to-label': 'À',
  /** Loading author of change in the differences tooltip in the review changes pane */
  'changes.loading-author': 'Chargement…',
  /** Loading changes in Review Changes Pane */
  'changes.loading-changes': 'Chargement des changements…',
  /** Error message shown when the document revision could not be found */
  'changes.missing-since-document-error':
    "Nous n'avons pas pu trouver la révision du document avec l'identifiant : <code>{{revisionId}}</code> que vous essayez de comparer. <Break/> Cela est probablement dû à la politique de conservation de l'historique de votre plan. <Break/> Veuillez sélectionner une entrée <strong>De</strong> différente.",
  /** No Changes description in the Review Changes pane */
  'changes.no-changes-description':
    'Modifiez le document ou sélectionnez une version antérieure dans la chronologie pour voir une liste de changements apparaître dans ce panneau.',
  /** No Changes title in the Review Changes pane */
  'changes.no-changes-title': 'Il n’y a pas de changements',
  'changes.not-selectable': "Il n'est pas possible de sélectionner cet événement",
  /** Portable Text diff: An annotation was added */
  'changes.portable-text.annotation_added': 'Annotation ajoutée',
  /** Portable Text diff: An annotation was changed */
  'changes.portable-text.annotation_changed': 'Annotation modifiée',
  /** Portable Text diff: An annotation was removed */
  'changes.portable-text.annotation_removed': 'Annotation supprimée',
  /** Portable Text diff: An annotation was left unchanged */
  'changes.portable-text.annotation_unchanged': 'Annotation inchangée',
  /** Portable Text diff: A block changed from one style to another (eg `normal` to `h1` or similar) */
  'changes.portable-text.block-style-changed':
    'Style de bloc modifié de "{{fromStyle}}" à "{{toStyle}}"',
  /** Portable Text diff: Change formatting of text (setting/unsetting marks, eg bold/italic etc) */
  'changes.portable-text.changed-formatting': 'Formatage du texte modifié',
  /** Portable Text diff: An empty inline object is part of a change */
  'changes.portable-text.empty-inline-object': '{{inlineObjectType}} vide',
  /** Portable Text diff: An empty object is the result of adding/removing an annotation */
  'changes.portable-text.empty-object-annotation': '{{annotationType}} vide',
  /** Portable Text diff: Added a block containing no text (eg empty block) */
  'changes.portable-text.empty-text_added': 'Texte vide ajouté',
  /** Portable Text diff: Changed a block that contained no text (eg empty block) */
  'changes.portable-text.empty-text_changed': 'Texte vide modifié',
  /** Portable Text diff: Removed a block containing no text (eg empty block) */
  'changes.portable-text.empty-text_removed': 'Texte vide supprimé',
  /** Portable Text diff: An inline object was added */
  'changes.portable-text.inline-object_added': 'Objet en ligne ajouté',
  /** Portable Text diff: An inline object was changed */
  'changes.portable-text.inline-object_changed': 'Objet en ligne modifié',
  /** Portable Text diff: An inline object was removed */
  'changes.portable-text.inline-object_removed': 'Objet en ligne supprimé',
  /** Portable Text diff: An inline object was left unchanged */
  'changes.portable-text.inline-object_unchanged': 'Objet en ligne inchangé',
  /** Portable Text diff: Added a chunk of text */
  'changes.portable-text.text_added': 'Texte ajouté',
  /** Portable Text diff: Removed a chunk of text */
  'changes.portable-text.text_removed': 'Texte supprimé',
  /** Portable Text diff: Annotation has an unknown schema type */
  'changes.portable-text.unknown-annotation-schema-type': 'Type de schéma inconnu',
  /** Portable Text diff: Inline object has an unknown schema type */
  'changes.portable-text.unknown-inline-object-schema-type': 'Type de schéma inconnu',
  /** Label for when the action of the change was a removal, eg a field was cleared, an array item was removed, an asset was deselected or similar */
  'changes.removed-label': 'Supprimé',
  /** Same Revision Selected description in the Review Changes pane */
  'changes.same-revision-selected-description':
    'Vous avez sélectionné la même révision <strong>de</strong> et <strong>à</strong>, veuillez sélectionner des révisions différentes pour comparer les changements entre elles.',
  /** Same Revision Selected title in the Review Changes pane */
  'changes.same-revision-selected-title': 'Même révision sélectionnée',
  /** Title for the Review Changes pane */
  'changes.title': 'Réviser les changements',
  /** Shown above raw JSON diff for document fields that are not defined in the schema */
  'changes.unknown-schema-field.description':
    "Ce champ n'est pas défini dans le schéma. Les valeurs sont affichées en JSON.",
  /**The title that will be shown in the badge inside the events when the item is a draft */
  'changes.versions.draft': 'Brouillon',

  /** --- Common components --- */
  /** Tooltip text for context menu buttons */
  'common.context-menu-button.tooltip': 'Afficher plus',
  /** Default text for dialog cancel button */
  'common.dialog.cancel-button.text': 'Annuler',
  /** Default text for dialog confirm button */
  'common.dialog.confirm-button.text': 'Confirmer',
  /** Default text in shared error text */
  'common.error': 'Erreur',
  /** Default text in shared loader text / spinner lockup */
  'common.loading': 'Chargement',
  /** The description of the reconnecting toast, explaining why documents can't be edited */
  'common.reconnecting.toast.description':
    "Les documents sont en lecture seule jusqu'au rétablissement de la connexion.",
  /** The title of the reconnecting toast */
  'common.reconnecting.toast.title': 'Tentative de connexion…',

  /** Tooltip when a variant has more than one condition that is not in the configured list. */
  'conditions.mismatch.multiple':
    'Cette variante utilise des conditions qui ne sont plus configurées. Modifiez la variante pour corriger le problème.',
  /** Tooltip when a stored condition key is not in the configured list. */
  'conditions.mismatch.unknown-key':
    'La condition "{{key}}" ne figure pas dans la liste configurée. Modifiez la variante pour corriger le problème.',
  /** Tooltip when a stored condition value is not in the configured list for that key. */
  'conditions.mismatch.unknown-value':
    'La valeur "{{value}}" n\'est pas valide pour "{{key}}". Modifiez la variante pour corriger le problème.',

  /** --- Configuration issues --- */
  /** Default label text on configuration issues button */
  'configuration-issues.button.label': 'Problèmes de configuration',
  /** Tooltip displayed on configuration issues button */
  'configuration-issues.button.tooltip': 'Problèmes de configuration trouvés',

  /** The name of Content Agent, the product. */
  'content-agent': 'Content Agent',

  /** --- Content Variants open beta feedback --- */
  /** The label and tooltip for the icons that open the Content Variants feedback dialog */
  'content-variants.feedback.action': 'Envoyer des commentaires à Sanity',
  /** The question in the Content Variants feedback dialog that asks how easy the feature is to use */
  'content-variants.feedback.sentiment-label':
    'Dans quelle mesure est-il facile ou difficile de créer et de gérer des versions et des variantes de documents ?',
  /** The title of the Content Variants feedback dialog */
  'content-variants.feedback.title':
    'Partagez vos commentaires avec Sanity sur les versions et les variantes',

  /** The fallback title for an ordering menu item if no localized titles are provided. */
  'default-menu-item.fallback-title': 'Trier par {{title}}',

  /** Title for the default ordering/SortOrder if no orderings are provided and the caption field is found */
  'default-orderings.caption': 'Trier par légende',
  /** Title for the default ordering/SortOrder if no orderings are provided and the description field is found */
  'default-orderings.description': 'Trier par description',
  /** Title for the default ordering/SortOrder if no orderings are provided and the header field is found */
  'default-orderings.header': 'Trier par en-tête',
  /** Title for the default ordering/SortOrder if no orderings are provided and the heading field is found */
  'default-orderings.heading': 'Trier par rubrique',
  /** Title for the default ordering/SortOrder if no orderings are provided and the label field is found */
  'default-orderings.label': 'Trier par étiquette',
  /** Title for the default ordering/SortOrder if no orderings are provided and the name field is found */
  'default-orderings.name': 'Trier par nom',
  /** Title for the default ordering/SortOrder if no orderings are provided and the title field is found */
  'default-orderings.title': 'Trier par titre',

  /** Toast shown when the command that registers a self-hosted studio is copied */
  'deploy-studio-command.copied': 'Commande copiée',
  /** Button that copies the command that registers a self-hosted studio */
  'deploy-studio-command.copy': 'Copier la commande',
  /** Toast shown when the command that registers a self-hosted studio fails to copy */
  'deploy-studio-command.copy-failed': 'Impossible de copier la commande',
  /** Description of the toast shown when the command that registers a self-hosted studio fails to copy */
  'deploy-studio-command.copy-failed.description':
    'Sélectionnez la commande et copiez-la vous-même.',

  /** Menu item that opens Studio diagnostics */
  'diagnostics.menu-item': 'Diagnostics',

  /** Label for action that closes divergence inspector */
  'divergence.action.close.label': 'Fermer',
  /** Label for action that marks divergence as resolved */
  'divergence.action.markResolved.label': 'Ignorer',
  /** Label for action that moves inspector to the next divergence in the document */
  'divergence.action.next.label': 'Suivant',
  /** Label for action that moves inspector to the previous divergence in the document */
  'divergence.action.previous.label': 'Précédent',
  /** Label for action that replaces the node's value in the current version with its latest value in the upstream version */
  'divergence.action.takeFromUpstream.label': 'Copier depuis la base',
  /** Verb to describe the node's value changed */
  'divergence.effect.changed': 'modifié',
  /** Summary of the change that occurred */
  'divergence.effect.summary': '{{title}} {{effect}} dans la version {{versionName}}',
  /** Description of the position of the current divergence being inspected, compared to the total count of divergences */
  'divergence.pagination': undefined, // '{{position}} of {{count}}'
  /** Label for divergences in multiple nodes */
  'divergence.unresolved-divergence_many': undefined, // '{{count}} unresolved changes in {{versionName}} version'
  /** Label for divergence in a single node */
  'divergence.unresolved-divergence_one':
    'Modification non résolue dans la version {{versionName}}',
  /** Label for divergences in multiple nodes */
  'divergence.unresolved-divergence_other':
    '{{count}} modifications non résolues dans la version {{versionName}}',

  /** --- Document inventory --- */
  /** The label for the button that opens the document group inventory */
  'document-group-inventory.action.manage-versions': 'Gérer les versions',
  /**
   * The label used in the feedback dialog asking how easy the document group inventory is to use
   * @deprecated no longer in use
   */
  'document-group-inventory.feedback.sentiment-label':
    "Dans quelle mesure la nouvelle version de l'inventaire est-elle facile ou difficile à utiliser ?",
  /** The question in the version inventory's feedback dialog in a studio without Content Variants */
  'document-group-inventory.feedback.versions-sentiment-label':
    'Dans quelle mesure est-il facile ou difficile de créer et de gérer des versions de documents ?',
  /** The title of the version inventory's feedback dialog in a studio without Content Variants */
  'document-group-inventory.feedback.versions-title':
    'Partagez vos commentaires avec Sanity sur les versions',
  /** The label for the input that filters the variants in the document group inventory */
  'document-group-inventory.filter-string.label': 'Filtrer {{subject}}',
  /** The title of the document group inventory panel, in its header */
  'document-group-inventory.panel-title': 'Inventaire des documents',
  /** The document inventory title (singular) */
  'document-group-inventory.title': undefined, // '{{count}} {{subject}}'
  /** The document inventory title (plural) */
  'document-group-inventory.title_many': undefined, // '{{count}} {{subject}}'
  /** The document inventory title (plural) */
  'document-group-inventory.title_one': '{{count}} {{subject}}',
  /** The document inventory title (plural) */
  'document-group-inventory.title_other': '{{count}} {{subject}}',
  /** The label text that indicates an item in the document group inventory is currently being viewed */
  'document-group-inventory.viewing-item-label': 'en cours de consultation',

  /** --- Document group --- */
  /** The label given to a document group's base variant */
  'document-group.base-variant': 'Tous les utilisateurs (Par défaut)',
  /** The button in the inventory's action bar that clears the selection */
  'document-group.clear-selection': 'Effacer',
  /** The text of the actions that open the variant creation form and confirm the creation */
  'document-group.create-variant': 'Créer une variante',
  /**
   * Describes the variant creation form's picker for the version the new variant starts from
   * @deprecated no longer in use
   */
  'document-group.create-variant.base-description': 'Son point de départ',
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
  'document-group.create-variant.base-option-nearest': 'Version la plus proche',
  /** The text of the button that closes the variant creation form without creating anything */
  'document-group.create-variant.cancel-button.text': 'Annuler',
  /**
   * The text of the button that creates the variant picked in the variant creation form
   * @deprecated no longer in use: the form's confirm button reads `document-group.create-variant`
   */
  'document-group.create-variant.confirm': 'Créer une variante',
  /** The header of the variant creation form. `<DocumentTitle/>` is the title of the document the variant is created for */
  'document-group.create-variant.description': 'Nouvelle variante de <DocumentTitle/>',
  /** Placeholder of the filter input in the variant creation form's pickers */
  'document-group.create-variant.filter-placeholder': 'Rechercher…',
  /** The tooltip of the info button after the "Start from" title in the variant creation form: what the new version copies */
  'document-group.create-variant.form.base-info':
    'Choisissez une version à copier, puis modifiez uniquement ce qui doit différer',
  /** The accessible name of the info button after the "Start from" title in the variant creation form */
  'document-group.create-variant.form.base-info-label': 'À propos de « Partir de »',
  /** The title of the variant creation form's picker for the version the new variant starts from */
  'document-group.create-variant.form.base-label': 'Partir de',
  /** The second line of the Drafts row in the variant creation form's "Add to" picker when the picked variant already has a draft, so Drafts cannot be picked */
  'document-group.create-variant.form.drafts-taken': 'A déjà un brouillon',
  /** The second line of the Published row in the variant creation form's "Add to" picker (a workspace with drafts off) when the picked variant is already published, so Published cannot be picked */
  'document-group.create-variant.form.published-taken': 'Déjà publié',
  /** The hint of the variant creation form's picker for the draft or release, shown while nothing is picked */
  'document-group.create-variant.form.target-hint': 'Choisissez la destination',
  /** The tooltip of the info button after the "Add to" title in the variant creation form: where the new version goes and when it is published */
  'document-group.create-variant.form.target-info':
    'Le brouillon ou la release que cette version rejoint',
  /** The accessible name of the info button after the "Add to" title in the variant creation form */
  'document-group.create-variant.form.target-info-label': 'À propos de Ajouter à',
  /** The tooltip of the info button after the "Add to" title in a studio with content releases off */
  'document-group.create-variant.form.target-info-no-releases':
    'Le brouillon que cette version rejoint',
  /** The tooltip of the info button after the "Add to" title in a studio with drafts off, where the new version is published */
  'document-group.create-variant.form.target-info-published':
    'Publié, ou la release que cette version rejoint',
  /** The tooltip of the info button after the "Add to" title in a studio with drafts and content releases off */
  'document-group.create-variant.form.target-info-published-no-releases':
    'Cette version est publiée',
  /** The title of the variant creation form's picker for the draft or release to create the variant in */
  'document-group.create-variant.form.target-label': 'Ajouter à',
  /** The hint of the variant creation form's picker for the variant definition, shown while nothing is picked */
  'document-group.create-variant.form.variant-hint': 'Choisissez qui la voit',
  /** The tooltip of the info button after the "Variant" title in the variant creation form: who sees the new version */
  'document-group.create-variant.form.variant-info':
    "L'audience à laquelle cette version est destinée",
  /** The accessible name of the info button after the "Variant" title in the variant creation form */
  'document-group.create-variant.form.variant-info-label': 'À propos de Variante',
  /**
   * Describes the variant creation form's picker for the draft or release to create the variant in
   * @deprecated no longer in use
   */
  'document-group.create-variant.target-description': 'Où elle se trouve',
  /**
   * The label of the variant creation form's picker for the draft or release to create the variant in
   * @deprecated no longer in use
   */
  'document-group.create-variant.target-label': 'Cible',
  /**
   * Describes the variant creation form's picker for the variant definition to create
   * @deprecated no longer in use
   */
  'document-group.create-variant.variant-description': 'Qui voit cette variante',
  /** The label of the variant creation form's picker for the variant definition to create */
  'document-group.create-variant.variant-label': 'Variante',
  /** The text in the "Cancel" button in the confirm delete dialog that cancels the action */
  'document-group.delete.cancel-button.text': 'Annuler',
  /** Used in `document-group.delete.cdr-summary.title` */
  'document-group.delete.cdr-summary.document-count_many': undefined, // '{{count}} documents'
  /** Used in `document-group.delete.cdr-summary.title` */
  'document-group.delete.cdr-summary.document-count_one': '1 document',
  /** Used in `document-group.delete.cdr-summary.title` */
  'document-group.delete.cdr-summary.document-count_other': '{{count}} documents',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'document-group.delete.cdr-summary.subtitle_many': undefined, // 'Datasets: {{datasets}}'
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'document-group.delete.cdr-summary.subtitle_one': 'Dataset : {{datasets}}',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'document-group.delete.cdr-summary.subtitle_other': 'Datasets : {{datasets}}',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'document-group.delete.cdr-summary.subtitle_unavailable_many': undefined, // 'Unavailable datasets'
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'document-group.delete.cdr-summary.subtitle_unavailable_one': 'Dataset indisponible',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'document-group.delete.cdr-summary.subtitle_unavailable_other': 'Datasets indisponibles',
  /** The text that appears in the title `<summary>` that includes the list of CDRs (plural) */
  'document-group.delete.cdr-summary.title_many': undefined, // '{{documentCount}} in {{count}} datasets'
  /** The text that appears in the title `<summary>` that includes the list of CDRs (singular) */
  'document-group.delete.cdr-summary.title_one': '{{documentCount}} dans un autre dataset',
  /** The text that appears in the title `<summary>` that includes the list of CDRs (plural) */
  'document-group.delete.cdr-summary.title_other': '{{documentCount}} dans {{count}} datasets',
  /** Appears when hovering over the copy button to copy */
  'document-group.delete.cdr-table.copy-id-button.tooltip': "Copier l'ID dans le presse-papiers",
  /** The header for the dataset column in the list of cross-dataset references found */
  'document-group.delete.cdr-table.dataset.label': 'Dataset',
  /** The header for the document ID column in the list of cross-dataset references found */
  'document-group.delete.cdr-table.document-id.label': 'ID du document',
  /** The toast title when the copy button has been clicked but copying failed */
  'document-group.delete.cdr-table.id-copied-toast.title-failed':
    "Échec de la copie de l'ID du document",
  /** The header for the project ID column in the list of cross-dataset references found */
  'document-group.delete.cdr-table.project-id.label': 'ID du projet',
  /** The label given to the delete action */
  'document-group.delete.confirm-button.text': 'Supprimer',
  /** The message shown after deletion fails */
  'document-group.delete.error.message':
    "Une erreur s'est produite lors de la tentative de suppression de ce document. Cela signifie généralement que d'autres documents y font référence.",
  /** Shown if there are references to other documents but the user does not have the permission to see the relevant document IDs */
  'document-group.delete.other-reference-count.title_many': undefined, // '{{count}} other references not shown'
  /** Shown if there are references to other documents but the user does not have the permission to see the relevant document IDs */
  'document-group.delete.other-reference-count.title_one': '1 autre référence non affichée',
  /** Shown if there are references to other documents but the user does not have the permission to see the relevant document IDs */
  'document-group.delete.other-reference-count.title_other':
    '{{count}} autres références non affichées',
  /** Text in the tooltip of this component if hovering over the info icon */
  'document-group.delete.other-reference-count.tooltip':
    "Nous ne pouvons pas afficher les métadonnées de ces références en raison d'un jeton d'accès manquant pour les datasets associés.",
  /** Appears when unable to render a document preview in the referring document list */
  'document-group.delete.preview-item.preview-unavailable.subtitle': 'ID : {{documentId}}',
  /** Appears when unable to render a document preview in the referring document list */
  'document-group.delete.preview-item.preview-unavailable.title': 'Aperçu indisponible',
  /** Tells the user the count of how many other referring documents there are before listing them. (plural) */
  'document-group.delete.referring-document-count.text_many': undefined, // '{{count}} documents refer to “<DocumentTitle/>”'
  /** Tells the user the count of how many other referring documents there are before listing them. (singular) */
  'document-group.delete.referring-document-count.text_one':
    '1 document fait référence à « <DocumentTitle/> »',
  /** Tells the user the count of how many other referring documents there are before listing them. (plural) */
  'document-group.delete.referring-document-count.text_other':
    '{{count}} documents font référence à « <DocumentTitle/> »',
  /** Describes the list of documents that refer to the one trying to be deleted (delete) */
  'document-group.delete.referring-documents-descriptor.text':
    'Vous ne pourrez peut-être pas supprimer « <DocumentTitle/> » car les documents suivants y font référence :',
  /** Header of the delete dialog. `count` controls pluralization; `subject` is a translated noun (see `document-group.subject.*`) (plural) */
  'document-group.delete.title_many': undefined, // 'Delete {{count}} {{subject}}'
  /** Header of the delete dialog. `count` controls pluralization; `subject` is a translated noun (see `document-group.subject.*`) (singular) */
  'document-group.delete.title_one': 'Supprimer {{count}} {{subject}}',
  /** Header of the delete dialog. `count` controls pluralization; `subject` is a translated noun (see `document-group.subject.*`) (plural) */
  'document-group.delete.title_other': 'Supprimer {{count}} {{subject}}',
  /** The label for the action that clears every selected variant in the document group inventory */
  'document-group.deselect-all': 'Tout désélectionner',
  /** An audience row in the versions flyout, detail: when the audience was last edited, for one that was never published ("edited 2 hr ago") */
  'document-group.flyout.audience.detail.edited': 'modifié {{date}}',
  /** An audience row in the versions flyout, detail: the unscheduled release the audience is waiting in, for one that was never published */
  'document-group.flyout.audience.detail.in-release': 'dans {{releaseTitle}}',
  /** An audience row in the versions flyout, detail: how many other releases the audience is in (plural) */
  'document-group.flyout.audience.detail.more-releases_many': undefined, // '+{{count}} releases'
  /** An audience row in the versions flyout, detail: how many other releases the audience is in (singular) */
  'document-group.flyout.audience.detail.more-releases_one': '+{{count}} release',
  /** An audience row in the versions flyout, detail: how many other releases the audience is in (plural) */
  'document-group.flyout.audience.detail.more-releases_other': '+{{count}} releases',
  /** An audience row in the versions flyout, detail: the release the audience is waiting in has no publish time */
  'document-group.flyout.audience.detail.no-date-set': 'aucune date définie',
  /** An audience row in the versions flyout, detail: the audience also has a draft, which does not go out with the scheduled release */
  'document-group.flyout.audience.detail.unpublished-edits': 'modifications non publiées',
  /** An audience row in the versions flyout, lead: the audience was never published and goes live for the first time when a scheduled release publishes. `date` is the release's publish time */
  'document-group.flyout.audience.lead.first-publish-scheduled':
    'Première publication prévue {{date}}',
  /** An audience row in the versions flyout, lead: nothing is live for this audience yet */
  'document-group.flyout.audience.lead.not-published-yet': 'Pas encore publié',
  /** An audience row in the versions flyout, lead: published, nothing pending. `date` is a relative time ("3 wk ago") */
  'document-group.flyout.audience.lead.published': 'Publié {{date}}',
  /** An audience row in the versions flyout, lead: a draft that is not published yet */
  'document-group.flyout.audience.lead.unpublished-edits': 'Modifications non publiées',
  /** An audience row in the versions flyout, lead: what is published changes when a scheduled release publishes. `date` is the release's publish time */
  'document-group.flyout.audience.lead.update-scheduled': 'Mise à jour prévue {{date}}',
  /** An audience row in the versions flyout, lead: a published audience has an update in a release with no publish time */
  'document-group.flyout.audience.lead.update-waiting':
    'Mise à jour en attente dans {{releaseTitle}}',
  /** An audience row in the versions flyout, lead: a scheduled release with this audience in it has gone out. `date` is a relative time ("2 hr ago") */
  'document-group.flyout.audience.lead.updated': 'Mis à jour {{date}}',
  /** Tooltip and accessible name of the avatars on a row of the versions flyout: one person is editing that audience */
  'document-group.flyout.avatars.one': '{{displayName}} est en train de modifier',
  /** Tooltip and accessible name of the avatars on a row of the versions flyout: more than one person is editing that audience. `count` is the number of other people (plural) */
  'document-group.flyout.avatars.other_many': undefined, // '{{displayName}} and {{count}} others are editing'
  /** Tooltip and accessible name of the avatars on a row of the versions flyout: more than one person is editing that audience. `count` is the number of other people (singular) */
  'document-group.flyout.avatars.other_one':
    '{{displayName}} et {{count}} autre personne sont en train de modifier',
  /** Tooltip and accessible name of the avatars on a row of the versions flyout: more than one person is editing that audience. `count` is the number of other people (plural) */
  'document-group.flyout.avatars.other_other':
    '{{displayName}} et {{count}} autres personnes sont en train de modifier',
  /** The count at the end of the versions flyout's last row, when the flyout lists only its first audiences: how many it does not show */
  'document-group.flyout.footer.hidden-count': undefined, // '+{{count}}'
  /** The accessible name of that count (plural) */
  'document-group.flyout.footer.hidden-count.aria-label_many': undefined, // '{{count}} more'
  /** The accessible name of that count (singular) */
  'document-group.flyout.footer.hidden-count.aria-label_one': '{{count}} de plus',
  /** The accessible name of that count (plural) */
  'document-group.flyout.footer.hidden-count.aria-label_other': '{{count}} de plus',
  /** The last row of the versions flyout on a document list row, when the inventory has more than the flyout shows: opens the document group inventory */
  'document-group.flyout.manage-all-versions': 'Gérer toutes les versions',
  /** Accessible name of the versions flyout on a document list row */
  'document-group.flyout.title': 'Versions',
  /** Accessible summary of a search result's or reference preview's status marks, while the document group inventory is enabled (several versions) */
  'document-group.marks.label_many': undefined, // '{{count}} versions'
  /** Accessible summary of a search result's or reference preview's status marks, while the document group inventory is enabled (one version) */
  'document-group.marks.label_one': '{{count}} version',
  /** Accessible summary of a search result's or reference preview's status marks, while the document group inventory is enabled (several versions) */
  'document-group.marks.label_other': '{{count}} versions',
  /** The action in the header of a scheduled release's set in the inventory: opens a dialog that unschedules the release */
  'document-group.release.unschedule.action': 'Annuler la planification',
  /** The confirm button of that dialog */
  'document-group.release.unschedule.confirm': 'Annuler la planification de la release',
  /** The text of that dialog: unscheduling acts on every document in the release */
  'document-group.release.unschedule.description':
    'Tous les documents de cette release ne sont plus planifiés, pas seulement celui-ci. Vous pouvez planifier à nouveau la release depuis Releases.',
  /** The toast when unscheduling a release from the inventory fails. `title` is the release's title */
  'document-group.release.unschedule.error': "Impossible d'annuler la planification de {{title}}",
  /** The title of the dialog that unschedules a release from the inventory. `title` is the release's title */
  'document-group.release.unschedule.title': 'Annuler la planification de {{title}} ?',
  /** The tooltip of that action */
  'document-group.release.unschedule.tooltip':
    'Annulez la planification de la release pour pouvoir modifier ses versions',
  /** The action in the header of a scheduled draft's set in the inventory: opens a dialog that pauses its schedule, as Studio calls unscheduling a scheduled draft */
  'document-group.scheduled-draft.pause.action': 'Suspendre',
  /** The confirm button of that dialog */
  'document-group.scheduled-draft.pause.confirm': 'Suspendre la planification',
  /** The text of that dialog: only this document is affected, and the publish date is kept */
  'document-group.scheduled-draft.pause.description':
    "Ce document n'est plus planifié. Sa date de publication est conservée, vous pouvez donc le planifier à nouveau depuis Brouillons planifiés.",
  /** The toast when pausing a scheduled draft from the inventory fails */
  'document-group.scheduled-draft.pause.error': 'Impossible de suspendre la publication planifiée',
  /** The title of the dialog that pauses a scheduled draft from the inventory */
  'document-group.scheduled-draft.pause.title': 'Suspendre la publication planifiée ?',
  /** The tooltip of that action */
  'document-group.scheduled-draft.pause.tooltip':
    'Suspendez la planification pour pouvoir modifier ce document',
  /** The action in the header of a paused scheduled draft's set in the inventory: opens the schedule dialog to schedule it again */
  'document-group.scheduled-draft.schedule.action': 'Planifier',
  /** The toast when scheduling a paused scheduled draft from the inventory fails */
  'document-group.scheduled-draft.schedule.error': 'Impossible de planifier la publication',
  /** The tooltip of that action */
  'document-group.scheduled-draft.schedule.tooltip':
    'Planifier à nouveau la publication de ce document',
  /** The tooltip of that action while the version has validation errors, which keep it from being scheduled */
  'document-group.scheduled-draft.schedule.validation-errors':
    'Corrigez les erreurs de validation de cette version avant de la planifier',
  /** The number of variants currently selected in the document group inventory */
  /** Accessible name of a group checkbox in the document group inventory, which selects every version in the group */
  'document-group.select-group': 'Tout sélectionner dans {{name}}',
  /** Accessible name of a version's checkbox in the document group inventory */
  'document-group.select-version': 'Sélectionner {{name}}',
  /** Why a version in a scheduled draft (a release of one document) cannot be selected for deletion in the document group inventory */
  'document-group.select.blocked.scheduled-draft':
    'Publication planifiée · mettez la planification en pause pour modifier cette version',
  /** The tooltip on the lock of a set header whose scheduled draft is scheduled, so none of its versions can be selected */
  'document-group.select.blocked.scheduled-draft-group':
    'Publication planifiée · mettez la planification en pause pour modifier ces versions',
  /** Why a version in a scheduled release cannot be selected for deletion in the document group inventory */
  'document-group.select.blocked.scheduled-release':
    'Planifiée · annulez la planification de la release pour modifier cette version',
  /** The tooltip on the lock of a set header whose release is scheduled, so none of its versions can be selected */
  'document-group.select.blocked.scheduled-release-group':
    'Planifiée · annulez la planification de la release pour modifier ces versions',
  /**
   * The second line of a set header in the document group inventory when none of its versions can be selected because its release is scheduled. Short, so it fits the narrow panel; the checkbox's tooltip has the full reason
   * @deprecated no longer in use
   */
  'document-group.select.blocked.scheduled-release-note': 'Planifiée, donc non modifiable',
  /** The number of variants currently selected in the document group inventory */
  'document-group.selected-count': undefined, // '{{count}} selected'
  /** Last line of the document versions popover, counting the versions it does not list (plural) */
  'document-group.status.more_many': undefined, // 'and {{count}} more versions'
  /** Last line of the document versions popover, counting the versions it does not list (singular) */
  'document-group.status.more_one': 'et {{count}} autre version',
  /** Last line of the document versions popover, counting the versions it does not list (plural) */
  'document-group.status.more_other': 'et {{count}} autres versions',
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (plural) */
  'document-group.subject.variant_many': undefined, // 'variants'
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (singular) */
  'document-group.subject.variant_one': 'variante',
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (plural) */
  'document-group.subject.variant_other': 'variantes',
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (plural) */
  'document-group.subject.version_many': undefined, // 'versions'
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (singular) */
  'document-group.subject.version_one': 'version',
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (plural) */
  'document-group.subject.version_other': 'versions',
  /** A version that was never published: its status line, with `status` the usual edited text, followed by a note */
  'document-group.version.not-published-yet': '{{status}} · pas encore publiée',
  /**
   * The second line of the inventory's ghost row: in Drafts, the open audience has no draft yet, and
   * the first edit in the form creates it
   */
  'document-group.version.pending-draft': 'Pas encore créé',
  /** The tooltip on the inventory's ghost row, which says how its draft gets created */
  'document-group.version.pending-draft.tooltip': 'Modifiez le formulaire pour créer ce brouillon',
  /** Accessible name of the avatars on a version row in the document group inventory, naming the people who have that version open (plural) */
  'document-group.version.presence_many': undefined, // '{{names}} have this version open'
  /** Accessible name of the avatars on a version row in the document group inventory, naming the people who have that version open (singular) */
  'document-group.version.presence_one': '{{names}} a cette version ouverte',
  /** Accessible name of the avatars on a version row in the document group inventory, naming the people who have that version open (plural) */
  'document-group.version.presence_other': '{{names}} ont cette version ouverte',
  /** The label text that indicates a version in the document group is served for the selected perspective and variant */
  'document-group.version.served': 'Servie',
  /** The label text that indicates a base version in the document group is served because the selected variant has no version */
  'document-group.version.served-instead': 'Servie à la place',
  /** The tooltip for the badges that indicate which version in the document group is served for the selected perspective and variant */
  'document-group.version.served.tooltip':
    'Un visiteur correspondant à la perspective sélectionnée verra cette version.',

  /** Label to show in the document footer indicating the creation date of the document */
  'document-status.created': 'Créé le {{date}}',
  /** Label to show in the document status indicating the date of the status */
  'document-status.date': '{{date}}',
  /** Label to show in the document footer indicating the last edited date of the document */
  'document-status.edited': 'Édité {{date}}',
  /** Label to show in the document footer status line when a document was last published */
  'document-status.last-published': 'Dernière publication',
  /** Label to show in the document footer indicating the document is not published*/
  'document-status.not-published': 'Non publié',
  /** Label to show in the document footer indicating the published date of the document */
  'document-status.published': 'Publié {{date}}',
  /** Label to show in document versions status for a published (non-live-edit) document */
  'document-status.published-at': 'Publié {{date}}',
  /** Label to show in the document footer indicating the revision from date of the document */
  'document-status.revision-from': 'Révision à partir du <em>{{date}}</em>',
  /** Label to show in the document footer indicating that the revision was not found */
  'document-status.revision-not-found': 'Révision non trouvée',
  /** Accessible label of the outline diamond on a document list row: the document has no version for the selected variant, so its status marks describe the Default version. `variant` is the variant's title */
  'document-status.variant-mark.no-version':
    'Aucune version {{variant}}, affichage de la version par défaut',
  /** Accessible label of the filled diamond on a document list row: the status marks describe the document's version for the selected variant. `variant` is the variant's title */
  'document-status.variant-mark.version': 'Version {{variant}}',

  /** Toast description shown when saving changes is taking longer than expected */
  'document-store.slow-commit.description':
    "Vos modifications sont toujours en cours d'enregistrement.",
  /** Toast title shown when saving changes is taking longer than expected */
  'document-store.slow-commit.title': "L'enregistrement prend plus de temps que prévu",

  /**
   * Toast description shown when a document's initial value could not be
   * resolved. Includes the underlying error message.
   */
  'document.initial-value.error.description':
    "Le document s'est ouvert avec une valeur vide. {{errorMessage}}",
  /** Toast title shown when a document's initial value could not be resolved */
  'document.initial-value.error.title': 'Impossible de résoudre la valeur initiale',
  /** Label to indicate that a document type was not found */
  'document.type.not-found': 'Type de document "{{type}}" non trouvé',

  /** Error message shown when an action cannot be performed */
  'errors.unable-to-perform-action': "Impossible d'effectuer cette action",

  /** The value of the <code>_key</code> property must be a unique string. */
  'form.error.duplicate-keys-alert.details.additional-description':
    'La valeur de la propriété <code>_key</code> doit être une chaîne unique.',
  /** This usually happens when items are created using an API client, and the <code>_key</code> property of each elements has been generated non-uniquely. */
  'form.error.duplicate-keys-alert.details.description':
    'Cela arrive généralement lorsque des éléments sont créés en utilisant un client API, et que la propriété <code>_key</code> de chaque élément a été générée de manière non unique.',
  /** Developer info */
  'form.error.duplicate-keys-alert.details.title': 'Informations pour les développeurs',
  /** Generate unique keys */
  'form.error.duplicate-keys-alert.generate-button.text': 'Générer des clés uniques',
  /** Several items in this list share the same identifier (key). Every item must have an unique identifier. */
  'form.error.duplicate-keys-alert.summary':
    'Plusieurs éléments de cette liste partagent le même identifiant (clé). Chaque élément doit avoir un identifiant unique.',
  /** Non-unique keys */
  'form.error.duplicate-keys-alert.title': 'Clés non uniques',
  /** Error text shown when a field with a given name cannot be found in the schema or is conditionally hidden but explicitly told to render  */
  'form.error.field-not-found':
    "Champ \"{{fieldName}}\" introuvable parmi les membres – vérifiez qu'il est défini dans le schéma et qu'il n'a pas été conditionnellement masqué.",
  /** Add missing keys */
  'form.error.missing-keys-alert.add-button.text': 'Ajouter les clés manquantes',
  /** The value of the <code>_key</code> property must be a unique string. */
  'form.error.missing-keys-alert.details.additional-description':
    'La valeur de la propriété <code>_key</code> doit être une chaîne de caractères unique.',
  /** This usually happens when items are created using an API client, and the <code>_key</code> property has not been included. */
  'form.error.missing-keys-alert.details.description':
    "Cela arrive généralement lorsque des éléments sont créés à l'aide d'un client API, et que la propriété <code>_key</code> n'a pas été incluse.",
  /** Developer info */
  'form.error.missing-keys-alert.details.title': 'Infos développeur',
  /** Some items in the list are missing their keys. This must be fixed in order to edit the list. */
  'form.error.missing-keys-alert.summary':
    'Certains éléments de la liste manquent de leurs clés. Cela doit être corrigé afin de pouvoir éditer la liste.',
  /** Missing keys */
  'form.error.missing-keys-alert.title': 'Clés manquantes',
  /** This usually happens when items are created using an API client, or when a custom input component has added invalid data to the list. */
  'form.error.mixed-array-alert.details.description':
    "Cela arrive généralement lorsque des éléments sont créés à l'aide d'un client API, ou lorsqu'un composant d'entrée personnalisé a ajouté des données invalides à la liste.",
  /** Developer info */
  'form.error.mixed-array-alert.details.title': 'Infos développeur',
  /**  Remove non-object values */
  'form.error.mixed-array-alert.remove-button.text': 'Supprimer les valeurs non-objet',
  /** Some items in this list are not objects. This must be fixed in order to edit the list. */
  'form.error.mixed-array-alert.summary':
    'Certains éléments de cette liste ne sont pas des objets. Cela doit être corrigé afin de pouvoir éditer la liste.',
  /** Invalid list values */
  'form.error.mixed-array-alert.title': 'Valeurs de liste invalides',
  /** Error text shown when form is unable to find an array item at a given indexed path */
  'form.error.no-array-item-at-index':
    'Aucun élément de tableau à l’indice <code>{{index}}</code> trouvé au chemin <code>{{path}}</code>',
  /** Error text shown when form is unable to find an array item at a given keyed path */
  'form.error.no-array-item-at-key':
    'Aucun élément de tableau avec `_key` <code>"{{key}}"</code> trouvé au chemin <code>{{path}}</code>',
  /** The title above the error call stack output related to the crash */
  'form.error.unhandled-runtime-error.call-stack.title': "Pile d'appels :",
  /** The title above the error component stack provided by React's underlying ErrorBoundary component */
  'form.error.unhandled-runtime-error.component-stack.title': 'Pile de composants :',
  /** The error message for the unhandled error that crashed the Input component during render */
  'form.error.unhandled-runtime-error.error-message': 'Erreur : {{message}}',
  /** The title for the error card rendered inside a field in place of a crashing input */
  'form.error.unhandled-runtime-error.title': "Erreur d'exécution non gérée",
  /** Tooltip / accessible label for the field actions overflow menu button */
  'form.field.actions-menu.title': 'Actions du champ',
  /** Form field deprecated label */
  'form.field.deprecated-label': 'obsolète',
  /** Fallback title shown above field if it has no defined title */
  'form.field.untitled-field-label': 'Sans titre',
  /** Accessibility label for the icon that indicates the field has a validation error */
  'form.validation.has-error-aria-label': 'Contient une erreur',
  /** Accessibility label for the icon that indicates the field has validation information */
  'form.validation.has-info-aria-label': 'Contient une information',
  /** Accessibility label for the icon that indicates the field has a validation warning */
  'form.validation.has-warning-aria-label': 'Contient un avertissement',
  'form.validation.summary.errors-count_many': undefined, // '{{count}} errors'
  /** Text shown when summarizing validation information, when the field has one or more errors */
  'form.validation.summary.errors-count_one': '{{count}} erreur',
  'form.validation.summary.errors-count_other': '{{count}} erreurs',
  'form.validation.summary.warnings-count_many': undefined, // '{{count}} warnings'
  /** Text shown when summarizing validation information, when the field has one or more warnings */
  'form.validation.summary.warnings-count_one': '{{count}} avertissement',
  'form.validation.summary.warnings-count_other': '{{count}} avertissements',

  'free-trial.tooltip.days-count_many': undefined, // '{{count}} days left in trial'
  /** Tooltip for free trial navbar button indicating remaining days */
  'free-trial.tooltip.days-count_one': "{{count}} jour restant d'essai",
  'free-trial.tooltip.days-count_other': "{{count}} jours restants d'essai",
  /** Tooltip for free trial navbar button, once trial has ended */
  'free-trial.tooltip.trial-finished': 'Mettez à niveau votre projet',

  /**
   * Label for "contact sales" call to action
   * These are titles for fallback links in the event the help & resources endpoint isn't able to be fetched
   */
  'help-resources.action.contact-sales': 'Contacter les ventes',
  /**
   * Label for "help and support" call to action
   * These are titles for fallback links in the event the help & resources endpoint isn't able to be fetched
   */
  'help-resources.action.help-and-support': 'Aide et support',
  /**
   * Label for "join our community" call to action
   * These are titles for fallback links in the event the help & resources endpoint isn't able to be fetched
   */
  'help-resources.action.join-our-community': 'Rejoignez notre communauté',
  /** Information for what the latest sanity version is */
  'help-resources.latest-sanity-version': 'La dernière version est {{latestVersion}}',
  /** Text for link to register a studio */
  'help-resources.register-studio': 'Enregistrer le studio',
  /** Explains the command in the dialog that "Register studio" opens */
  'help-resources.register-studio-dialog.description':
    "Exécutez cette commande depuis le dossier du projet du studio. Elle enregistre le studio auprès de votre projet, l'ajoute au Dashboard et déploie son schéma.",
  /** Link to the docs from the dialog that "Register studio" opens */
  'help-resources.register-studio-dialog.learn-more':
    "En savoir plus sur l'enregistrement des studios",
  /** Title of the dialog that "Register studio" opens */
  'help-resources.register-studio-dialog.title': 'Enregistrer ce studio',
  /** Name of the sanity studio */
  'help-resources.studio': 'Sanity Studio',
  /** Menu item for registered studios (i.e. copies app id) */
  'help-resources.studio-app-id': "ID de l'application",
  /** Menu item for reloading Studio to update */
  'help-resources.studio-auto-update-now': 'Recharger pour mettre à jour vers v{{newVersion}}',
  /** Information for what studio version the current studio is running */
  'help-resources.studio-version': 'Version de Sanity Studio {{studioVersion}}',
  /** Subtitle for the studio version menu item when the running or pinned version is deprecated */
  'help-resources.studio-version-deprecated': 'v{{version}} est obsolète',
  /** Title for help and resources menus */
  'help-resources.title': 'Aide et ressources',
  /** Label for studio's which are up to date */
  'help-resources.up-to-date': 'À jour',
  /** Version text */
  'help-resources.version': 'v{{version}}',

  /** Accessibility label for the close button of the incoming references inspector */
  'incoming-references.close-button-aria-label': 'Fermer les références entrantes',
  /**Incoming references inspector title */
  'incoming-references.title': 'Références entrantes',

  /** Text for button to cancel an ongoing upload */
  'input.files.common.cancel-upload': 'Annuler',
  /** Text for menuitem upload button default asset source */
  'input.files.common.upload-placeholder.file-input-button.default-source.badge': 'Par défaut',
  /** Text for file input button in upload placeholder */
  'input.files.common.upload-placeholder.file-input-button.text': 'Télécharger',
  /** Uploading <FileName/> */
  'input.files.common.upload-progress': 'Téléchargement de <FileName/>',
  /** The referenced document cannot be opened, because the URL failed to be resolved */
  'input.reference.document-cannot-be-opened.failed-to-resolve-url':
    'Ce document ne peut pas être ouvert (impossible de résoudre l’URL vers le Studio)',

  /** Label for adding item after a specific array item */
  'inputs.array.action.add-after': 'Ajouter un élément après',
  /** Label for adding item before a specific array item */
  'inputs.array.action.add-before': 'Ajouter un élément avant',
  /** Label for adding array item action when the schema allows for only one schema type */
  'inputs.array.action.add-item': 'Ajouter un élément',
  /**
   * Label for adding one array item action when the schema allows for multiple schema types,
   * eg. will prompt the user to select a type once triggered
   */
  'inputs.array.action.add-item-select-type': 'Ajouter un élément...',
  /** Label for copying an array item  */
  'inputs.array.action.copy': 'Copier',
  /** Array drag handle button tooltip */
  'inputs.array.action.drag.tooltip': 'Glisser pour réorganiser',
  /** Label for duplicating an array item  */
  'inputs.array.action.duplicate': 'Dupliquer',
  /** Label for editing the item of a specific type, eg "Edit Person" */
  'inputs.array.action.edit': 'Modifier {{itemTypeTitle}}',
  /** Tooltip text explaining why adding items is disabled when array max is reached */
  'inputs.array.action.max-reached': "Nombre maximum d'éléments atteint",
  /** Label for removing an array item action  */
  'inputs.array.action.remove': 'Supprimer',
  /** Label for removing action when an array item has an error  */
  'inputs.array.action.remove-invalid-item': 'Supprimer',
  /** Label for expanding a collapsed array to show every item */
  'inputs.array.action.show-all-items_many': undefined, // 'Show all {{count}} items'
  /** Label for expanding a collapsed array to show every item */
  'inputs.array.action.show-all-items_one': 'Afficher 1 élément',
  /** Label for expanding a collapsed array to show every item */
  'inputs.array.action.show-all-items_other': 'Afficher les {{count}} éléments',
  /** Label for collapsing an expanded array back to a limited number of items */
  'inputs.array.action.show-fewer-items': "Afficher moins d'éléments",
  /** Label for viewing the item of a specific type, eg "View Person" */
  'inputs.array.action.view': 'Voir {{itemTypeTitle}}',
  /** Error description for the array item tooltip that explains that the current item can still be moved or deleted but not edited since the schema definition is not found */
  'inputs.array.error.can-delete-but-no-edit-description':
    'Vous pouvez toujours déplacer ou supprimer cet élément, mais il ne peut pas être modifié puisque la définition du schéma pour son type est introuvable.',
  /** Error description for toast when array could not resolve the initial value */
  'inputs.array.error.cannot-resolve-initial-value-description':
    'Impossible de résoudre la valeur initiale pour le type : {{schemaTypeTitle}} : {{errorMessage}}.',
  /** Error label for toast when array could not resolve the initial value */
  'inputs.array.error.cannot-resolve-initial-value-title':
    'Impossible de résoudre la valeur initiale pour le type : {{schemaTypeTitle}} : {{errorMessage}}.',
  /** Error label for toast when trying to upload multiple array items of a type that cannot be converted to array */
  'inputs.array.error.cannot-upload-unable-to-convert_many': undefined, // 'The following items can\'t be uploaded because there\'s no known conversion from content types to array item:'
  /** Error label for toast when trying to upload one array item of a type that cannot be converted to array */
  'inputs.array.error.cannot-upload-unable-to-convert_one':
    "L'élément suivant ne peut pas être téléchargé car aucune conversion connue du type de contenu en élément de tableau n'est possible :",
  /** Error label for toast when trying to upload multiple array items of a type that cannot be converted to array */
  'inputs.array.error.cannot-upload-unable-to-convert_other':
    "Les éléments suivants ne peuvent pas être téléchargés car aucune conversion connue des types de contenu en élément de tableau n'est possible :",
  /** Error description for the array item tooltip that explains that the current type item is not valid for the list  */
  'inputs.array.error.current-schema-not-declare-description':
    "Le schéma actuel ne déclare pas les éléments de type <code>{{typeName}}</code> comme valides pour cette liste. Cela pourrait signifier que le type a été retiré en tant qu'élément valide, ou que quelqu'un d'autre l'a ajouté à son propre schéma local qui n'est pas encore déployé.",
  /** Error description to show how the item is being represented in the json format */
  'inputs.array.error.json-representation-description': 'Représentation JSON de cet élément :',
  /** Error description for the array item tooltip that explains what the error means with more context */
  'inputs.array.error.type-is-incompatible-prompt':
    'Élément de type <code>{{typeName}}</code> non valide pour cette liste',
  /** Error title for when an item type within an array input is incompatible, used in the tooltip */
  'inputs.array.error.type-is-incompatible-title': 'Pourquoi cela se produit-il ?',
  /** Error label for unexpected errors in the Array Input */
  'inputs.array.error.unexpected-error': 'Erreur inattendue : {{error}}',
  /** Label for the array insert menu all items filter  */
  'inputs.array.insert-menu.filter.all-items': 'Tous',
  /** Label for when the array insert menu search shows no items */
  'inputs.array.insert-menu.search.no-results': 'Aucun élément trouvé',
  /** Placeholder for the array insert menu search field */
  'inputs.array.insert-menu.search.placeholder': 'Rechercher',
  /** Tooltip for the array insert menu grid view toggle */
  'inputs.array.insert-menu.toggle-grid-view.tooltip': 'Basculer en vue grille',
  /** Tooltip for the array insert menu list view toggle */
  'inputs.array.insert-menu.toggle-list-view.tooltip': 'Basculer en vue liste',
  /** Label for when the array input doesn't have any items */
  'inputs.array.no-items-label': 'Aucun élément',
  /** Label for read only array fields */
  'inputs.array.read-only-label': 'Ce champ est en lecture seule',
  /** Label for when the array input is resolving the initial value for the item */
  'inputs.array.resolving-initial-value': 'Résolution de la valeur initiale…',
  /** Tooltip content when boolean input is disabled */
  'inputs.boolean.disabled': 'Désactivé',
  /** Warning label when selected datetime is in the past */
  'inputs.dateTime.past-date-warning': 'Sélectionnez une date dans le futur.',
  /** Placeholder value for datetime input */
  'inputs.datetime.placeholder': 'par ex. {{example}}',
  /** Acessibility label for button to open file options menu */
  'inputs.file.actions-menu.file-options.aria-label': 'Ouvrir le menu des options de fichier',
  /** Unknown member kind: `{{kind}}` */
  'inputs.file.error.unknown-member-kind': 'Type de membre inconnu : {{kind}}',
  /** The value of this field is not a valid file. Resetting this field will let you choose a new file. */
  'inputs.file.invalid-file-warning.description':
    "La valeur de ce champ n'est pas un fichier valide. Réinitialiser ce champ vous permettra de choisir un nouveau fichier.",
  /** Reset value */
  'inputs.file.invalid-file-warning.reset-button.text': 'Réinitialiser la valeur',
  /** Invalid file value */
  'inputs.file.invalid-file-warning.title': 'Valeur de fichier invalide',
  /** The upload could not be completed at this time. */
  'inputs.file.upload-failed.description':
    "Le téléchargement n'a pas pu être complété pour le moment.",
  /** Upload failed */
  'inputs.file.upload-failed.title': 'Échec du téléchargement',
  /** Private access policy badge label */
  'inputs.files.common.access-policy.private.label': 'Asset privé',
  /** Private access policy badge tooltip */
  'inputs.files.common.access-policy.private.tooltip': 'Accès CDN limité aux URL signées',
  /** Clear field */
  'inputs.files.common.actions-menu.clear-field.label': 'Effacer le champ',
  /** Copy URL */
  'inputs.files.common.actions-menu.copy-url.label': "Copier l'URL",
  /** Download */
  'inputs.files.common.actions-menu.download.label': 'Télécharger',
  /** The URL is copied to the clipboard */
  'inputs.files.common.actions-menu.notification.url-copied':
    "L'URL est copiée dans le presse-papiers",
  /** Open in source */
  'inputs.files.common.actions-menu.open-in-source.label': 'Ouvrir dans {{sourceName}}',
  /** Replace */
  'inputs.files.common.actions-menu.replace.label': 'Remplacer',
  /** Upload */
  'inputs.files.common.actions-menu.upload.label': 'Téléverser',
  /** Drop to upload */
  'inputs.files.common.drop-message.drop-to-upload': 'Déposez pour téléverser',
  /** Drop to upload `{{count}}` files */
  'inputs.files.common.drop-message.drop-to-upload-multi_many': undefined, // 'Drop to upload {{count}} files'
  /** Drop to upload `{{count}}` file */
  'inputs.files.common.drop-message.drop-to-upload-multi_one':
    'Déposez pour télécharger {{count}} fichier',
  /** Drop to upload `{{count}}` files */
  'inputs.files.common.drop-message.drop-to-upload-multi_other':
    'Déposez pour télécharger {{count}} fichiers',
  /** Can't upload any of these files here */
  'inputs.files.common.drop-message.drop-to-upload.no-accepted-file-message_many': undefined, // 'Can\'t upload any of these files here'
  /** Can't upload this file here */
  'inputs.files.common.drop-message.drop-to-upload.no-accepted-file-message_one':
    'Impossible de télécharger ce fichier ici',
  /** Can't upload any of these files here */
  'inputs.files.common.drop-message.drop-to-upload.no-accepted-file-message_other':
    'Impossible de télécharger ces fichiers ici',
  /** `{{count}}` files can't be uploaded here */
  'inputs.files.common.drop-message.drop-to-upload.rejected-file-message_many': undefined, // '{{count}} files can\'t be uploaded here'
  /** `{{count}}` file can't be uploaded here */
  'inputs.files.common.drop-message.drop-to-upload.rejected-file-message_one':
    '{{count}} fichier ne peut pas être téléchargé ici',
  /** `{{count}}` files can't be uploaded here */
  'inputs.files.common.drop-message.drop-to-upload.rejected-file-message_other':
    '{{count}} fichiers ne peuvent pas être téléchargés ici',
  'inputs.files.common.placeholder.cannot-upload-some-files_many': undefined, // 'Cannot upload {{count}} files'
  /** Cannot upload `{{count}}` files */
  'inputs.files.common.placeholder.cannot-upload-some-files_one':
    'Impossible de téléverser le fichier',
  'inputs.files.common.placeholder.cannot-upload-some-files_other':
    'Impossible de téléverser {{count}} fichiers',
  /** Drag or paste type here */
  'inputs.files.common.placeholder.drag-or-paste-to-upload_file':
    'Glissez ou collez le fichier ici',
  /** Drag or paste image here */
  'inputs.files.common.placeholder.drag-or-paste-to-upload_image': 'Glissez ou collez l’image ici',
  /** Drop to upload file */
  'inputs.files.common.placeholder.drop-to-upload_file': 'Déposez pour téléverser un fichier',
  /** Drop to upload image */
  'inputs.files.common.placeholder.drop-to-upload_image': 'Déposez pour téléverser une image',
  /** Read only */
  'inputs.files.common.placeholder.read-only': 'Lecture seule',
  /** Select asset source destination for files to upload */
  'inputs.files.common.placeholder.select-asset-source-upload-destination':
    'Télécharger les fichiers vers :',
  /** Can't upload files here */
  'inputs.files.common.placeholder.upload-not-supported':
    'Impossible de téléverser des fichiers ici',
  /** Clear upload */
  'inputs.files.common.stale-upload-warning.clear': 'Effacer le téléchargement',
  /** An upload has made no progress for at least `{{staleThresholdMinutes}}` minutes and likely got interrupted. You can safely clear the incomplete upload and try uploading again. */
  'inputs.files.common.stale-upload-warning.description':
    'Un téléchargement n’a fait aucun progrès depuis au moins {{staleThresholdMinutes}} minutes et a probablement été interrompu. Vous pouvez effacer en toute sécurité le téléchargement incomplet et essayer de télécharger à nouveau.',
  /** Incomplete upload */
  'inputs.files.common.stale-upload-warning.title': 'Téléchargement incomplet',
  /** Select file */
  'inputs.files.select-dialog.title': 'Sélectionner un fichier pour « {{targetTitle}} »',
  /** Tooltip text for action to crop image */
  'inputs.image.actions-menu.crop-image-tooltip': 'Rogner l’image',
  /** Accessibility label for button to open image edit dialog */
  'inputs.image.actions-menu.edit-details.aria-label':
    'Ouvrir la boîte de dialogue d’édition d’image',
  /** Accessibility label for button to open image options menu */
  'inputs.image.actions-menu.options.aria-label': 'Ouvrir le menu des options d’image',
  /** Cannot upload this file here */
  'inputs.image.drag-overlay.cannot-upload-here': 'Impossible de télécharger ce fichier ici',
  /** Drop image to upload */
  'inputs.image.drag-overlay.drop-to-upload-image': 'Déposez l’image pour la télécharger',
  /** This field is read only */
  'inputs.image.drag-overlay.this-field-is-read-only': 'Ce champ est en lecture seule',
  /** Image could not be loaded due to possible access restrictions */
  'inputs.image.error.possible-access-restriction':
    "Impossible de charger l'image. Cela peut être dû à des restrictions d'accès.",
  /** Unknown member kind: `{{kind}}` */
  'inputs.image.error.unknown-member-kind': 'Type de membre inconnu : {{kind}}',
  /** Edit hotspot and crop */
  'inputs.image.hotspot-dialog.title': 'Modifier le point chaud et rogner',
  /** The value of this field is not a valid image. Resetting this field will let you choose a new image. */
  'inputs.image.invalid-image-warning.description':
    'La valeur de ce champ n’est pas une image valide. Réinitialiser ce champ vous permettra de choisir une nouvelle image.',
  /** Reset value */
  'inputs.image.invalid-image-warning.reset-button.text': 'Réinitialiser la valeur',
  /** Invalid image value */
  'inputs.image.invalid-image-warning.title': 'Valeur d’image invalide',
  /** Preview of uploaded image */
  'inputs.image.preview-uploaded-image': 'Aperçu de l’image téléchargée',
  /** Select image */
  'inputs.image.select-dialog.title': 'Sélectionner une image pour « {{targetTitle}} »',
  /** The upload could not be completed at this time. */
  'inputs.image.upload-error.description':
    'Le téléchargement n’a pas pu être complété pour le moment.',
  /** Upload failed */
  'inputs.image.upload-error.title': 'Échec du téléchargement',
  /** Adjust the rectangle to crop image. Adjust the circle to specify the area that should always be visible. */
  'inputs.imagetool.description':
    'Ajustez le rectangle pour recadrer l’image. Ajustez le cercle pour spécifier la zone qui devrait toujours être visible.',
  /** Error: `{{errorMessage}}` */
  'inputs.imagetool.load-error': 'Erreur : {{errorMessage}}',
  /** Hotspot & Crop */
  'inputs.imagetool.title': 'Hotspot & Crop',
  /** Warnings displayed to developers when using the crop/hotspot tool on vector images, notifying them that crops/hotspot are not respected when serving the image in vector format. For the crop/hotspot to apply, images must be served in a raster format such as JPG or PNG, by appending eg `fm=jpg` to the image url, or calling `format('jpg')` if using `@sanity/image-url` */
  'inputs.imagetool.vector-warning.developer-info':
    "Le pipeline d'actifs ne prend pas en charge le point chaud et le recadrage pour les formats vectoriels. Pour activer le point chaud et le recadrage, sortez cette image dans l'un des formats raster pris en charge. Par exemple : <code>fm=jpg</code> à l'<ImageUrlDocumentationLink>URL de l'image</ImageUrlDocumentationLink> ou appelez <code>.format('png')</code> avec <ImageUrlPackageDocumentationLink>@sanity/image-url</ImageUrlPackageDocumentationLink>.",
  /** See developer info */
  'inputs.imagetool.vector-warning.expand-developer-info':
    'Voir les informations pour les développeurs',
  /** Gotcha: Serving vector images with hotspot and crop from the Sanity Image API */
  'inputs.imagetool.vector-warning.title':
    "Avertissement : Le point chaud et le recadrage pourraient ne pas être appliqués à cette image lorsqu'elle est présentée.",
  /** Convert to `{{targetType}}` */
  'inputs.invalid-value.convert-button.text': 'Convertir en <code>{{targetType}}</code>',
  /** The current value (<code>`{{actualType}}`</code>) */
  'inputs.invalid-value.current-type': 'La valeur actuelle (<code>{{actualType}}</code>)',
  /** The property value is stored as a value type that does not match the expected type. */
  'inputs.invalid-value.description':
    'La valeur de la propriété est stockée en tant que type de valeur qui ne correspond pas au type attendu.',
  /** The value of this property must be of type <code>`{{validType}}`</code> according to the schema. */
  'inputs.invalid-value.details.description':
    'La valeur de cette propriété doit être du type <code>{{validType}}</code> selon le schéma.',
  /** Only the following types are valid here according to schema: */
  'inputs.invalid-value.details.multi-type-description':
    'Seuls les types suivants sont valides ici selon le schéma :',
  /** Mismatching value types typically occur when the schema has recently been changed. */
  'inputs.invalid-value.details.possible-reason':
    'Des types de valeurs non correspondants surviennent généralement lorsque le schéma a récemment été modifié.',
  /** Developer info */
  'inputs.invalid-value.details.title': 'Infos développeur',
  /** -- Invalid Value Input -- */
  /** Reset value */
  'inputs.invalid-value.reset-button.text': 'Réinitialiser la valeur',
  /** Invalid property value */
  'inputs.invalid-value.title': 'Valeur de propriété invalide',
  /** Title for the "All fields" field group */
  'inputs.object.field-group-tabs.all-fields-title': 'Tous les champs',
  /** Aria label for the "Field groups" select control on smaller screens */
  'inputs.object.field-group-tabs.aria-label': 'Groupes de champs',
  /** Text shown in field group select for a group with error validation */
  'inputs.object.field-group-tabs.validation-error': 'erreur',
  /** Text shown in field group select for a group with info validation */
  'inputs.object.field-group-tabs.validation-info': 'info',
  /** Text shown in field group select for a group with warning validation */
  'inputs.object.field-group-tabs.validation-warning': 'avertissement',
  /** Read-only field description */
  'inputs.object.unknown-fields.read-only.description':
    'Ce champ est <strong>en lecture seule</strong> selon le schéma du document et ne peut pas être désactivé. Si vous souhaitez pouvoir le désactiver dans le Studio, assurez-vous de retirer le champ <code>readOnly</code> du type englobant dans le schéma.',
  /** Fallback description shown when the unknown reference preview cannot be loaded */
  'inputs.object.unknown-fields.reference.preview.unavailable':
    "Impossible de charger l'aperçu pour la référence « {{documentId}} ».",
  /** Remove field */
  'inputs.object.unknown-fields.remove-field-button.text': 'Supprimer le champ',
  'inputs.object.unknown-fields.warning.description_many': undefined, // 'Encountered {{count}} fields that are not defined in the schema.'
  /** Encountered `{{count}}` fields that are not defined in the schema. */
  'inputs.object.unknown-fields.warning.description_one':
    'Rencontré un champ qui n’est pas défini dans le schéma.',
  'inputs.object.unknown-fields.warning.description_other':
    'Rencontré {{count}} champs qui ne sont pas définis dans le schéma.',
  'inputs.object.unknown-fields.warning.details.description_many': undefined, // 'These fields are not defined in the document’s schema, which could mean that the field definitions have been removed or that someone else has added them to their own local project and have not deployed their changes yet.'
  /** Detailed description of unknown field warning */
  'inputs.object.unknown-fields.warning.details.description_one':
    'Ce champ n’est pas défini dans le schéma, ce qui pourrait signifier que la définition du champ a été supprimée ou que quelqu’un d’autre l’a ajouté à son propre projet local et n’a pas encore déployé ses modifications.',
  'inputs.object.unknown-fields.warning.details.description_other':
    'Ces champs ne sont pas définis dans le schéma du document, ce qui pourrait signifier que les définitions des champs ont été supprimées ou que quelqu’un d’autre les a ajoutés à son propre projet local et n’a pas encore déployé ses modifications.',
  /** Developer info */
  'inputs.object.unknown-fields.warning.details.title': 'Infos développeur',
  'inputs.object.unknown-fields.warning.title_many': undefined, // 'Unknown fields found'
  /** Unknown field found */
  'inputs.object.unknown-fields.warning.title_one': 'Champ inconnu trouvé',
  'inputs.object.unknown-fields.warning.title_other': 'Champs inconnus trouvés',
  /** Collapse the editor to save screen space  */
  'inputs.portable-text.action.collapse-editor': 'Réduire l’éditeur',
  /** Aria label for action to edit an existing annotation */
  'inputs.portable-text.action.edit-annotation-aria-label': "Modifier l'annotation",
  /** Expand the editor to give more editing space */
  'inputs.portable-text.action.expand-editor': 'Agrandir l’éditeur',
  /** Label label for action to insert a block of a given type (`{{typeName}}`) */
  'inputs.portable-text.action.insert-block': 'Insérer {{typeName}}',
  /** Accessibility label for action to insert a block of a given type (`{{typeName}}`) */
  'inputs.portable-text.action.insert-block-aria-label': 'Insérer {{typeName}} (bloc)',
  /** Label for action to insert an inline object of a given type (`{{typeName}}`) */
  'inputs.portable-text.action.insert-inline-object': 'Insérer {{typeName}}',
  /** Accessibility label for action to insert an inline object of a given type (`{{typeName}}`) */
  'inputs.portable-text.action.insert-inline-object-aria-label': 'Insérer {{typeName}} (en ligne)',
  /** Aria label for action to remove an annotation */
  'inputs.portable-text.action.remove-annotation-aria-label': "Supprimer l'annotation",
  /** Label for activate on focus with context of click and not focused */
  'inputs.portable-text.activate-on-focus-message_click': 'Cliquez pour activer',
  /** Label for activate on focus with context of click and focused */
  'inputs.portable-text.activate-on-focus-message_click-focused':
    'Cliquez ou appuyez sur espace pour activer',
  /** Label for activate on focus with context of tap and not focused */
  'inputs.portable-text.activate-on-focus-message_tap': 'Touchez pour activer',
  /** Aria label for the annotation object */
  'inputs.portable-text.annotation-aria-label': "Objet d'annotation",
  /** Title for dialog that allows editing an annotation */
  'inputs.portable-text.annotation-editor.title': 'Modifier {{schemaType}}',
  /** Title of the default "link" annotation */
  'inputs.portable-text.annotation.link': 'Lien',
  /** Aria label for the block object */
  'inputs.portable-text.block.aria-label': 'Objet de bloc',
  /** Label for action to edit a block item, in the case where it is editable */
  'inputs.portable-text.block.edit': 'Modifier',
  /** Accessibility label for the button that opens the actions menu on blocks */
  'inputs.portable-text.block.open-menu-aria-label': 'Ouvrir le menu',
  /** Label for action to open a reference, in the case of block-level reference types */
  'inputs.portable-text.block.open-reference': 'Ouvrir la référence',
  /** Label for action to remove a block item */
  'inputs.portable-text.block.remove': 'Supprimer',
  /** Label for action to view a block item, in the case where it is read-only and thus cannot be edited */
  'inputs.portable-text.block.view': 'Voir',
  /** Title of the "code" decorator */
  'inputs.portable-text.decorator.code': 'Code',
  /** Title of the "em" (emphasis) decorator */
  'inputs.portable-text.decorator.emphasis': 'Italique',
  /** Title of the "strike-through" decorator */
  'inputs.portable-text.decorator.strike-through': 'Barré',
  /** Title of the "strong" decorator */
  'inputs.portable-text.decorator.strong': 'Gras',
  /** Title of the "underline" decorator */
  'inputs.portable-text.decorator.underline': 'Souligné',
  /** Placeholder text for when the editor is empty */
  'inputs.portable-text.empty-placeholder': 'Vide',
  /** Aria label for the block object */
  'inputs.portable-text.inline-block.aria-label': 'Objet en ligne',
  /** Label for action to edit an inline object item */
  'inputs.portable-text.inline-object.edit': 'Modifier l’objet',
  /** Aria label for icon for action to edit an inline object item */
  'inputs.portable-text.inline-object.edit-aria-label': "Modifier l'objet",
  /** Label for action to remove an inline object item */
  'inputs.portable-text.inline-object.remove': 'Supprimer l’objet',
  /** Aria label for icon for action to remove an inline object item */
  'inputs.portable-text.inline-object.remove-aria-label': "Supprimer l'objet",
  /** Disclaimer text shown on invalid Portable Text value, when an action is available to unblock the user, but it is not guaranteed to be safe */
  'inputs.portable-text.invalid-value.action-disclaimer':
    'REMARQUE : Il est généralement sûr d’effectuer l’action ci-dessus, mais en cas de doute, contactez les responsables de la configuration de votre studio.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` has a child with key `{{childKey}}` of type `{{childType}}` which is not allowed by the schema definition */
  'inputs.portable-text.invalid-value.disallowed-child-type.action': "Supprimer l'objet",
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` has a child with key `{{childKey}}` of type `{{childType}}` which is not allowed by the schema definition */
  'inputs.portable-text.invalid-value.disallowed-child-type.description':
    "Enfant avec la clé {{childKey}} du bloc avec la clé <code>{{key}}</code> est de type <code>{{childType}}</code>, ce qui n'est pas autorisé par le schéma.",
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` has a type (`{{typeName}}`) that is not an allowed block type for this field */
  'inputs.portable-text.invalid-value.disallowed-type.action': 'Supprimer le bloc',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` has a type (`{{typeName}}`) that is not an allowed block type for this field */
  'inputs.portable-text.invalid-value.disallowed-type.description':
    'Le bloc avec la clé <code>{{key}}</code> est de type <code>{{typeName}}</code>, ce qui n’est pas autorisé par le schéma.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` contains no children */
  'inputs.portable-text.invalid-value.empty-children.action': 'Insérer un segment de texte vide',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` contains no children */
  'inputs.portable-text.invalid-value.empty-children.description':
    "Bloc de texte avec la clé <code>{{key}}</code> n'a pas de segments de texte.",
  /** Label for the button to ignore invalid values in the Portable Text editor */
  'inputs.portable-text.invalid-value.ignore-button.text': 'Ignorer',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` has a `_type` property that is set to `block`, but the block type defined in schema has a different name (`{{expectedTypeName}}`) */
  'inputs.portable-text.invalid-value.incorrect-block-type.action':
    'Utiliser le type <code>{{expectedTypeName}}</code>',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` has a `_type` property that is set to `block`, but the block type defined in schema has a different name (`{{expectedTypeName}}`) */
  'inputs.portable-text.invalid-value.incorrect-block-type.description':
    'Le bloc avec la clé <code>{{key}}</code> a un nom de type invalide. Selon le schéma, il devrait être <code>{{expectedTypeName}}</code>.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` has a span with key `{{childKey}}` that has a missing or invalid `text` property */
  'inputs.portable-text.invalid-value.invalid-span-text.action': 'Définir une valeur de texte vide',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` has a span with key `{{childKey}}` that has a missing or invalid `text` property */
  'inputs.portable-text.invalid-value.invalid-span-text.description':
    'Portée avec la clé {{childKey}} du bloc avec la clé <code>{{key}}</code> a une propriété <code>text</code> manquante ou invalide.',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` is missing a `_type` property, but seems to be a block of type `{{expectedTypeName}}` */
  'inputs.portable-text.invalid-value.missing-block-type.action':
    'Utiliser le type <code>{{expectedTypeName}}</code>',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` is missing a `_type` property, but seems to be a block of type `{{expectedTypeName}}` */
  'inputs.portable-text.invalid-value.missing-block-type.description':
    'Le bloc avec la clé <code>{{key}}</code> manque d’un nom de type. Selon le schéma, il devrait être <code>{{expectedTypeName}}</code>.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` has a child at `{{index}}` which is missing `_key` property */
  'inputs.portable-text.invalid-value.missing-child-key.action': 'Attribuer une clé aléatoire',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` has a child at `{{index}}` which is missing `_key` property */
  'inputs.portable-text.invalid-value.missing-child-key.description':
    "Enfant à l'indice <code>{{index}}</code> du bloc avec la clé <code>{{key}}</code> manque la propriété <code>_key</code>.",
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` has a child with key `{{childKey}}` which is missing a `_type` property */
  'inputs.portable-text.invalid-value.missing-child-type.action': "Supprimer l'objet",
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` has a child with key `{{childKey}}` which is missing a `_type` property */
  'inputs.portable-text.invalid-value.missing-child-type.description':
    'Enfant avec la clé {{childKey}} du bloc avec la clé <code>{{key}}</code> manque la propriété <code>_type</code>.',
  /** Action presented when the Portable Text field value is invalid, when child at `{{index}}` is missing the required `_key` property */
  'inputs.portable-text.invalid-value.missing-key.action': 'Attribuer une clé aléatoire',
  /** Text explaining that the Portable Text field value is invalid, when child at `{{index}}` is missing the required `_key` property */
  'inputs.portable-text.invalid-value.missing-key.description':
    'Le bloc à l’indice <code>{{index}}</code> manque de la propriété requise <code>_key</code>.',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` has a missing or invalid `children` property */
  'inputs.portable-text.invalid-value.missing-or-invalid-children.action': 'Supprimer le bloc',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` has a missing or invalid `children` property */
  'inputs.portable-text.invalid-value.missing-or-invalid-children.description':
    'Bloc de texte avec la clé <code>{{key}}</code> a une propriété `children` invalide ou manquante.',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` has a missing or invalid `markDefs` property */
  'inputs.portable-text.invalid-value.missing-or-invalid-markdefs.action': 'Ajouter la propriété',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` has a missing or invalid `markDefs` property */
  'inputs.portable-text.invalid-value.missing-or-invalid-markdefs.description':
    'Bloc de texte avec la clé <code>{{key}}</code> a une propriété `markDefs` invalide ou manquante.',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` is missing a `_type` property  */
  'inputs.portable-text.invalid-value.missing-type.action': 'Supprimer le bloc',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` is missing a `_type` property  */
  'inputs.portable-text.invalid-value.missing-type.description':
    'Le bloc avec la clé <code>{{key}}</code> manque d’un nom de type.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` contains a non-object child at index `{{index}}` */
  'inputs.portable-text.invalid-value.non-object-child.action': "Supprimer l'élément",
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` contains a non-object child at index `{{index}}` */
  'inputs.portable-text.invalid-value.non-object-child.description':
    "Enfant à l'indice <code>{{index}}</code> du bloc avec la clé <code>{{key}}</code> n'est pas un objet.",
  /** Action presented when the Portable Text field value is invalid, when the Portable Text field is not an array, or the array is empty */
  'inputs.portable-text.invalid-value.not-an-array.action': 'Désaffecter la valeur',
  /** Text explaining that the Portable Text field value is invalid, when the Portable Text field is not an array, or the array is empty */
  'inputs.portable-text.invalid-value.not-an-array.description':
    'La valeur doit être un tableau de blocs de Portable Text, ou non définie.',
  /** Action presented when the Portable Text field value is invalid, when child at `{{index}}` is not an object */
  'inputs.portable-text.invalid-value.not-an-object.action': 'Supprimer l’élément',
  /** Text explaining that the Portable Text field value is invalid, when child at `{{index}}` is not an object */
  'inputs.portable-text.invalid-value.not-an-object.description':
    'L’élément à <code>{{index}}</code> n’est pas un objet.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` contains marks (`{{orphanedMarks}}`) that are not supported by the current schema */
  'inputs.portable-text.invalid-value.orphaned-marks.action':
    'Supprimer les marques non autorisées',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` contains marks (`{{orphanedMarks}}`) that are not supported by the current schema */
  'inputs.portable-text.invalid-value.orphaned-marks.description':
    'Bloc de texte avec la clé <code>{{key}}</code> contient des marques <code>({{orphanedMarks, list}})</code> qui ne sont pas autorisées par le schéma.',
  /** Title for the alert indicating that the Portable Text field has an invalid value */
  'inputs.portable-text.invalid-value.title': 'Valeur de Portable Text invalide',
  /** Title of "bulleted" list type */
  'inputs.portable-text.list-type.bullet': 'Liste à puces',
  /** Title of numbered list type */
  'inputs.portable-text.list-type.number': 'Liste numérotée',
  /** Title of the "h1" block style */
  'inputs.portable-text.style.h1': 'Titre 1',
  /** Title of the "h2" block style */
  'inputs.portable-text.style.h2': 'Titre 2',
  /** Title of the "h3" block style */
  'inputs.portable-text.style.h3': 'Titre 3',
  /** Title of the "h4" block style */
  'inputs.portable-text.style.h4': 'Titre 4',
  /** Title of the "h5" block style */
  'inputs.portable-text.style.h5': 'Titre 5',
  /** Title of the "h6" block style */
  'inputs.portable-text.style.h6': 'Titre 6',
  /** Title shown when multiple blocks of varying styles is selected */
  'inputs.portable-text.style.multiple': 'Multiples',
  /** Title of fallback when no style is given for a block */
  'inputs.portable-text.style.none': 'Pas de style',
  /** Title of the "normal" block style */
  'inputs.portable-text.style.normal': 'Normal',
  /** Title of the "quote" block style */
  'inputs.portable-text.style.quote': 'Citation',
  /** Label for the table lane that appends a column */
  'inputs.portable-text.table.add-column': 'Ajouter une colonne à la fin',
  /** Label for the table lane that appends a row */
  'inputs.portable-text.table.add-row': 'Ajouter une ligne à la fin',
  /** Aria label for a table column's drag/select handle */
  'inputs.portable-text.table.column-handle': 'Poignée de colonne',
  /** Label for the trash chip that deletes the selected column */
  'inputs.portable-text.table.delete-column': 'Supprimer la colonne',
  /** Label for the trash chip that deletes the selected row */
  'inputs.portable-text.table.delete-row': 'Supprimer la ligne',
  /** Label for the table menu item that deletes the table */
  'inputs.portable-text.table.delete-table': 'Supprimer le tableau',
  /** Label for the table menu's header row toggle */
  'inputs.portable-text.table.header-row': "Ligne d'en-tête",
  /** Aria label for the dots that insert a row or column at a boundary */
  'inputs.portable-text.table.insert-here': 'Insérer ici',
  /** Aria label for the table menu button */
  'inputs.portable-text.table.menu-aria-label': 'Options du tableau',
  /** Aria label for a table row's drag/select handle */
  'inputs.portable-text.table.row-handle': 'Poignée de ligne',
  /** Label for the table menu item that selects the whole table */
  'inputs.portable-text.table.select-table': 'Sélectionner le tableau',
  /** Tooltip on text whose annotation type is not defined in the schema */
  'inputs.portable-text.unknown-value.annotation':
    'Annotation non définie dans le schéma : {{name}}',
  /** Tooltip on a block whose list type is not defined in the schema */
  'inputs.portable-text.unknown-value.list-item':
    'Type de liste non défini dans le schéma : {{name}}',
  /** Tooltip on text carrying a mark that is not defined in the schema */
  'inputs.portable-text.unknown-value.mark': 'Marque non définie dans le schéma : {{name}}',
  /** Tooltip on a block whose style is not defined in the schema */
  'inputs.portable-text.unknown-value.style': 'Style non défini dans le schéma : {{name}}',
  /** Label for action to clear the current value of the reference field */
  'inputs.reference.action.clear': 'Effacer',
  /** Label for action to copy the current item (used within arrays) */
  'inputs.reference.action.copy': 'Copier',
  /** Label for action to create a new document from the reference input */
  'inputs.reference.action.create-new-document': 'Créer nouveau',
  /** Label for action to create a new document from the reference input, when there are multiple templates or document types to choose from */
  'inputs.reference.action.create-new-document-select': 'Créer nouveau…',
  /** Label for action to duplicate the current item to a new item (used within arrays) */
  'inputs.reference.action.duplicate': 'Dupliquer',
  /** Label for action that opens the referenced document in a new tab */
  'inputs.reference.action.open-in-new-tab': 'Ouvrir dans un nouvel onglet',
  /** Label for action to remove the reference from an array */
  'inputs.reference.action.remove': 'Retirer',
  /** Label for action to replace the current value of the field */
  'inputs.reference.action.replace': 'Remplacer',
  /** Label for action to cancel a previously initiated replace action  */
  'inputs.reference.action.replace-cancel': 'Annuler le remplacement',
  /** The cross-dataset reference field currently has a reference, but the feature has been disabled since it was created. This explains what can/cannot be done in its current state. */
  'inputs.reference.cross-dataset.feature-disabled-actions':
    'Vous pouvez toujours effacer la référence existante de ce champ, mais il ne peut pas être changé pour un document différent tant que la fonctionnalité est désactivée.',
  /** A cross-dataset reference field exists but the feature has been disabled. A <DocumentationLink> component is available. */
  'inputs.reference.cross-dataset.feature-disabled-description':
    'Cette fonctionnalité a été désactivée. Lisez comment l’activer dans <DocumentationLink>la documentation</DocumentationLink>.',
  /** Title for a warning telling the user that the current project does not have the "cross dataset references" feature */
  'inputs.reference.cross-dataset.feature-unavailable-title':
    'Fonctionnalité indisponible : Référence entre datasets',
  /** The cross-dataset reference points to a document with an invalid type  */
  'inputs.reference.cross-dataset.invalid-type':
    'Le document référencé est d’un type invalide ({{typeName}}) <JsonValue/>',
  /** The referenced document will open in a new tab (due to external studio) */
  'inputs.reference.document-opens-in-new-tab': 'Ce document s’ouvre dans un nouvel onglet',
  /** Error title for when the document is unavailable (for any possible reason) */
  'inputs.reference.error.document-unavailable-title': 'Document indisponible',
  /** Error title for when the referenced document failed to be loaded */
  'inputs.reference.error.failed-to-load-document-title':
    'Échec du chargement du document référencé',
  /** Error title for when the reference search returned a document that is not an allowed type for the field */
  'inputs.reference.error.invalid-search-result-type-title':
    'La recherche a retourné un type qui n\'est pas valide pour cette référence : "{{returnedType}}"',
  /** Error description for when the document referenced is not one of the types declared as allowed target types in schema */
  'inputs.reference.error.invalid-type-description':
    'Le document référencé (<code>{{documentId}}</code>) est de type <code>{{actualType}}</code>. Selon le schéma, les documents référencés ne peuvent être que de type <AllowedTypes />.',
  /** Error title for when the document referenced is not one of the types declared as allowed target types in schema */
  'inputs.reference.error.invalid-type-title': 'Document de type invalide',
  /** Error description for when the user does not have permissions to read the referenced document */
  'inputs.reference.error.missing-read-permissions-description':
    "Le document référencé n'a pas pu être accédé en raison de permissions insuffisantes",
  /** Error title for when the user does not have permissions to read the referenced document */
  'inputs.reference.error.missing-read-permissions-title': 'Permissions insuffisantes',
  /** Error description for when the current reference value points to a document that does not exist (on weak references) */
  'inputs.reference.error.nonexistent-document-description':
    "Le document référencé n'existe pas (ID : <code>{{documentId}}</code>). Vous pouvez soit supprimer la référence, soit la remplacer par un autre document.",
  /** Error title for when the current reference value points to a document that does not exist (on weak references) */
  'inputs.reference.error.nonexistent-document-title': 'Non trouvé',
  /** Label for button that clears the reference when it points to a document that does not exist (on weak references) */
  'inputs.reference.error.nonexistent-document.clear-button-label': 'Effacer',
  /** Error title for when the search for a reference failed. Note that the message sent by the backend may not be localized. */
  'inputs.reference.error.search-failed-title': 'Échec de la recherche de référence',
  /** Label for when the GDR points to an invalid type  */
  'inputs.reference.global.invalid-type':
    "Le document référencé est d'un type invalide ({{typeName}})",
  /** Alternative text for the image shown in cross-dataset reference input */
  'inputs.reference.image-preview-alt-text': 'Aperçu de l’image du document référencé',
  /** Description for alert shown when a reference in a live-edit document is marked as being weak, the referenced document exists, AND the reference is supposed to be have been strengthened on publish */
  'inputs.reference.incomplete-reference.finalize-action-description':
    '<strong>{{referencedDocument}}</strong> est publié et cette référence devrait maintenant être finalisée.',
  /** Title for alert shown when a reference in a live-edit document is marked as being weak, the referenced document exists, AND the reference is supposed to be have been strengthened on publish */
  'inputs.reference.incomplete-reference.finalize-action-title': 'Finaliser la référence',
  /** Description for alert shown when a reference in a live-edit document points to a document that exists and has been published, but the reference is still marked as weak */
  'inputs.reference.incomplete-reference.strengthen-action-description':
    '<strong>{{referencedDocument}}</strong> est publié et cette référence devrait maintenant être convertie en référence forte.',
  /** Title for alert shown when a reference in a live-edit document points to a document that exists and has been published, but the reference is still marked as weak */
  'inputs.reference.incomplete-reference.strengthen-action-title': 'Convertir en référence forte',
  /** Label for button that triggers the action that strengthen a reference */
  'inputs.reference.incomplete-reference.strengthen-button-label': 'Convertir en référence forte',
  /** Label for button that triggers a retry attempt for reference metadata  */
  'inputs.reference.metadata-error.retry-button-label': 'Réessayer',
  /** Title for alert shown when reference metadata fails to be loaded */
  'inputs.reference.metadata-error.title': 'Impossible de charger les métadonnées de référence',
  /** Message shown when no documents were found that matched the given search string */
  'inputs.reference.no-results-for-query': 'Aucun résultat pour <strong>“{{searchTerm}}”</strong>',
  /** Text for tooltip showing when a document was edited, using relative time (eg "how long ago was it edited?") */
  'inputs.reference.preview.edited-at-time': 'Modifié <RelativeTime/>',
  /** Accessibility label for icon indicating that document does _not_ have any unpublished changes */
  'inputs.reference.preview.has-no-unpublished-changes-aria-label':
    'Aucune modification non publiée',
  /** Accessibility label for icon indicating that document has unpublished changes */
  'inputs.reference.preview.has-unpublished-changes-aria-label': 'Modifié',
  /** Accessibility label for icon indicating that document does _not_ have a published version */
  'inputs.reference.preview.is-not-published-aria-label': 'Non publié',
  /** Accessibility label for icon indicating that document has a published version */
  'inputs.reference.preview.is-published-aria-label': 'Publié',
  /** Text for tooltip indicating that a document has no unpublished edits */
  'inputs.reference.preview.no-unpublished-edits': 'Aucune modification non publiée',
  /** Text for tooltip indicating that a document has not yet been published */
  'inputs.reference.preview.not-published': 'Non publié',
  /** Text for tooltip showing when a document was published, using relative time (eg "how long ago was it published?") */
  'inputs.reference.preview.published-at-time': 'Publié <RelativeTime/>',
  /** The referenced document no longer exist and might have been deleted (for weak references) */
  'inputs.reference.referenced-document-does-not-exist':
    'Le document référencé n’existe plus et a peut-être été supprimé (ID du document : <code>{{documentId}}</code>).',
  /** The referenced document could not be displayed to the user because of insufficient permissions */
  'inputs.reference.referenced-document-insufficient-permissions':
    'Le document référencé n’a pas pu être accédé en raison de permissions insuffisantes',
  /** Label for when the reference input is resolving the initial value for an item */
  'inputs.reference.resolving-initial-value': 'Résolution de la valeur initiale…',
  /** Placeholder shown in a reference input with no current value */
  'inputs.reference.search-placeholder': 'Tapez pour rechercher',
  /** Explanation of the consequences of leaving the reference as strong instead of weak */
  'inputs.reference.strength-mismatch.is-strong-consquences':
    "Il ne sera pas possible de supprimer le document référencé sans d'abord retirer cette référence ou la convertir en faible.",
  /** Description for alert shown when a reference is supposed to be weak, but the actual value is strong */
  'inputs.reference.strength-mismatch.is-strong-description':
    'Cette référence est <em>forte</em>, mais selon le schéma actuel, elle devrait être <em>faible</em>.',
  /** Explanation of the consequences of leaving the reference as weak instead of strong */
  'inputs.reference.strength-mismatch.is-weak-consquences':
    'Cela permet de supprimer le document référencé sans avoir à supprimer cette référence au préalable, laissant ce champ référencer un document inexistant.',
  /** Description for alert shown when a reference is supposed to be strong, but the actual value is weak */
  'inputs.reference.strength-mismatch.is-weak-description':
    'Cette référence est <em>faible</em>, mais selon le schéma actuel, elle devrait être <em>forte</em>.',
  /** Label for button that triggers the action that strengthens a reference on strength mismatch */
  'inputs.reference.strength-mismatch.strengthen-button-label': 'Convertir en référence forte',
  /** Title for alert shown when a reference is supposed to be weak/strong, but the actual value is the opposite of what it is supposed to be */
  'inputs.reference.strength-mismatch.title': 'Incohérence de la force de la référence',
  /** Label for button that triggers the action that weakens a reference on strength mismatch */
  'inputs.reference.strength-mismatch.weaken-button-label': 'Convertir en référence faible',
  /** Label for action to clear the current value of the select field */
  'inputs.select.action.clear': 'Effacer',
  /** Action message for generating the slug */
  'inputs.slug.action.generate': 'Générer',
  /** Loading message for when the input is actively generating a slug */
  'inputs.slug.action.generating': 'Génération en cours…',
  /** Error message for when the source to generate a slug from is missing */
  'inputs.slug.error.missing-source':
    'La source est manquante. Vérifiez la source du type {{schemaType}} dans le schéma',
  /** Placeholder for an empty tag input */
  'inputs.tags.placeholder': 'Entrez un tag et appuyez sur ENTRÉE…',
  /** Placeholder for an empty tag input on touch devices */
  'inputs.tags.placeholder_touch': 'Entrez un tag…',
  /** Convert to `{{targetType}}` */
  'inputs.untyped-value.convert-button.text': 'Convertir en <code>{{targetType}}</code>',
  /** Encountered an object value without a <code>_type</code> property. */
  'inputs.untyped-value.description':
    'Rencontré une valeur d’objet sans propriété <code>_type</code>.',
  /** Either remove the <code>name</code> property of the object declaration, or set <code>_type</code> property on items. */
  'inputs.untyped-value.details.description':
    'Supprimez soit la propriété <code>name</code> de la déclaration de l’objet, soit définissez la propriété <code>_type</code> sur les éléments.',
  /** Current value (<code>object</code>): */
  'inputs.untyped-value.details.json-dump-prefix': 'Valeur actuelle (<code>object</code>) :',
  /** The following types are valid here according to schema: */
  'inputs.untyped-value.details.multi-type-description':
    'Les types suivants sont valides ici selon le schéma :',
  /** Developer info */
  'inputs.untyped-value.details.title': 'Infos développeur',
  /** Property value missing <code>_type</code> */
  'inputs.untyped-value.title': 'Valeur de propriété manquante <code>_type</code>',
  /** Unset value */
  'inputs.untyped-value.unset-item-button.text': 'Désaffecter la valeur',
  /** Select video */
  'inputs.video.select-dialog.title': 'Sélectionner une vidéo pour « {{targetTitle}} »',

  /** The fallback explanation if no context is provided */
  'insufficient-permissions-message.not-authorized-explanation':
    'Vous n’avez pas la permission d’accéder à cette fonctionnalité.',
  /** The explanation when unable to create any document at all */
  'insufficient-permissions-message.not-authorized-explanation_create-any-document':
    'Vous n’avez pas la permission de créer un document.',
  /** The explanation when unable to create a particular document */
  'insufficient-permissions-message.not-authorized-explanation_create-document':
    'Vous n’avez pas la permission de créer ce document.',
  /** The explanation when unable to create a particular type of document */
  'insufficient-permissions-message.not-authorized-explanation_create-document-type':
    'Vous n’avez pas la permission de créer ce type de document.',
  /** The explanation when unable to create a new reference in a document */
  'insufficient-permissions-message.not-authorized-explanation_create-new-reference':
    'Vous n’avez pas la permission de créer une nouvelle référence.',
  /** The explanation when unable to delete a particular document */
  'insufficient-permissions-message.not-authorized-explanation_delete-document':
    'Vous n’avez pas la permission de supprimer ce document.',
  /** The explanation when unable to delete a schedule on scheduled publishing */
  'insufficient-permissions-message.not-authorized-explanation_delete-schedules':
    "Vous n'avez pas la permission de supprimer des plannings.",
  /** The explanation when unable to discard changes in a particular document */
  'insufficient-permissions-message.not-authorized-explanation_discard-changes':
    'Vous n’avez pas la permission d’abandonner les modifications dans ce document.',
  /** The explanation when unable to duplicate a particular document */
  'insufficient-permissions-message.not-authorized-explanation_duplicate-document':
    'Vous n’avez pas la permission de dupliquer ce document.',
  /** The explanation when unable to edit a schedule on scheduled publishing */
  'insufficient-permissions-message.not-authorized-explanation_edit-schedules':
    "Vous n'avez pas la permission de modifier des plannings.",
  /** The explanation when unable to execute a schedule on scheduled publishing */
  'insufficient-permissions-message.not-authorized-explanation_execute-schedules':
    "Vous n'avez pas la permission d'exécuter des plannings.",
  /** The explanation when unable to publish a particular document */
  'insufficient-permissions-message.not-authorized-explanation_publish-document':
    'Vous n’avez pas la permission de publier ce document.',
  /** The explanation when unable to unpublish a particular document */
  'insufficient-permissions-message.not-authorized-explanation_unpublish-document':
    'Vous n’avez pas la permission de dépublier ce document.',
  /** Appears after the not-authorized message. Lists the current roles. */
  'insufficient-permissions-message.roles': 'Vos rôles : <Roles/>',
  /** The title for the insufficient permissions message component */
  'insufficient-permissions-message.title': 'Permissions insuffisantes',

  /** Body of the logged-out banner shown above the login form for an unknown reason */
  'login.logged-out.generic': "Votre session n'est plus valide. Veuillez vous reconnecter.",
  /** Body of the logged-out banner shown above the login form when the session expired */
  'login.logged-out.session-expired': 'Votre session a expiré. Veuillez vous reconnecter.',
  /** Title of the banner shown above the login form after the studio logs the user out */
  'login.logged-out.title': 'Vous avez été déconnecté',
  /** Shown above the authorization server's reason when it refused the sign-in */
  'login.oauth.authorization-failed': 'Connexion impossible',
  /** Reference below the reason the sign-in was refused, with the OAuth error code the authorization server returned (eg `invalid_target`) */
  'login.oauth.error-code': "Code d'erreur : {{code}}",
  /** Shown in place of the authorization server's reason when it refused to sign in to the workspace's project (`invalid_target`) */
  'login.oauth.invalid-target-hint':
    "Ce compte n'a pas accès à ce projet, ou le projet n'autorise pas la connexion via ce Studio. Connectez-vous avec un autre compte ou contactez l'administrateur de votre projet.",
  /** Button on the login screen of a Studio that signs in with OAuth */
  'login.oauth.sign-in': 'Se connecter avec Sanity',
  /** Shown above the reason when the Studio could not start signing in with OAuth */
  'login.oauth.sign-in-failed': 'Impossible de démarrer la connexion',
  /** Heading on the login screen of a Studio that signs in with OAuth */
  'login.oauth.title': 'Connectez-vous pour continuer',

  /** Unexpected error: `{{error}}` */
  'member-field-error.unexpected-error': 'Erreur inattendue : {{error}}',

  /** Message shown in the releases and variants menus when the filter matches nothing. `{{filter}}` is the query. */
  'navbar.filter.no-matches': 'Aucun résultat pour « {{filter}} »',
  /** Default option label when no variant is selected. */
  'navbar.variant.default': 'Par défaut',
  /** Placeholder for the variant filter input in the dropdown. */
  'navbar.variant.filter-placeholder': 'Rechercher des définitions de variantes…',
  /** New audience option label for the menu item dropdown in the variants selection menu. */
  'navbar.variant.menu.new-audience': 'Nouvelle audience',
  /** View all option label for the menu item dropdown in the variants selection menu. */
  'navbar.variant.menu.view-all': 'Voir toutes les définitions de variantes',
  /** Tooltip for the link that opens an audience's page from the variants selection menu. */
  'navbar.variant.menu.view-variant': "Voir l'audience",
  /** Accessible label for the link that opens an audience's page from the variants selection menu. */
  'navbar.variant.menu.view-variant-aria-label': "Voir l'audience {{title}}",

  /** Text shown in warning when browser is using HTTP1 to communicate with the Sanity API */
  'network-check.slow-protocol-warning.description':
    'Votre navigateur utilise un protocole HTTP obsolète pour communiquer avec Sanity. Cela peut considérablement dégrader les performances.',
  /** Text for link that takes the user to the Sanity documentation to learn more about the HTTP1 issue */
  'network-check.slow-protocol-warning.learn-more-button.text': 'En savoir plus',
  /** Tooltip for the link that takes the user to the Sanity documentation about the HTTP1 issue */
  'network-check.slow-protocol-warning.learn-more-button.tooltip':
    'Ouvre la documentation de Sanity dans un nouvel onglet',
  /** Text for link that takes the user to the Sanity documentation to learn more about the HTTP1 issue */
  'network-check.slow-protocol-warning.snooze-button.text': 'Ne plus afficher pour cette session',
  /** Title text for the warning dialog when browser is using HTTP1 to communicate with the Sanity API */
  'network-check.slow-protocol-warning.title': 'Vous roulez avec le frein à main',

  /** Button label for "Create new document" button */
  'new-document.button': 'Créer',
  /**
   * Tooltip message displayed when hovering/activating the "Create new document" action,
   * when there are templates/types available for creation
   */
  'new-document.create-new-document-label': 'Nouveau document…',
  /** Placeholder for the "filter" input within the new document menu */
  'new-document.filter-placeholder': 'Filtrer',
  /** Loading indicator text within the new document menu */
  'new-document.loading': 'Chargement…',
  /** Accessibility label for the list displaying options in the new document menu */
  'new-document.new-document-aria-label': 'Nouveau document',
  /** Message for when there are no document type options in the new document menu */
  'new-document.no-document-types-found': 'Aucun type de document trouvé',
  /**
   * Tooltip message displayed when hovering/activating the "Create new document" action,
   * when there are no templates/types to create from
   */
  'new-document.no-document-types-label': 'Aucun type de document',
  /** Message for when no results are found for a specific search query in the new document menu */
  'new-document.no-results': 'Aucun résultat pour <strong>{{searchQuery}}</strong>',
  /** Aria label for the button that opens the "Create new document" popover/dialog */
  'new-document.open-dialog-aria-label': 'Créer un nouveau document',
  /** Title for "Create new document" dialog */
  'new-document.title': 'Créer un nouveau document',

  /** @deprecated Label for button that will make the browser reload when users' studio version is out-of-date */
  'package-version.new-package-available.reload-button': 'Appuyez pour recharger',
  /** @deprecated Title of the alert for studio users when packages in their studio are out-of-date */
  'package-version.new-package-available.title': 'Sanity Studio est prêt à être mis à jour !',

  /** Accessible name and tooltip for the button that clears the selected global perspective */
  'perspective.action.clear': 'Effacer la sélection',

  /** Label for action to invite members to the current studio project */
  'presence.action.manage-members': 'Gérer les membres',
  /** Accessibility label for presence menu button */
  'presence.aria-label': 'Qui est là',
  /** Message description for when no one else is currently present */
  'presence.no-one-else-description':
    'Invitez des personnes au projet pour voir leur statut en ligne.',
  /** Message title for when no one else is currently present */
  'presence.no-one-else-title': 'Personne d’autre n’est là',
  /** Message for when a user is not in a document (displayed in the global presence menu) */
  'presence.not-in-a-document': 'Pas dans un document',
  /** Tooltip content text for presence menu button */
  'presence.tooltip-content': 'Qui est là',
  /** Tooltip text for document previews when one user is editing the document in a release */
  'presence.tooltip.one':
    '{{displayName}} est en train de modifier ce document dans la release « {{releaseTitle}} »',
  /** Tooltip text for document previews when one user is editing a published or draft document */
  'presence.tooltip.one-without-release': '{{displayName}} modifie ce document en ce moment',
  /** Tooltip text for document previews when multiple users are editing the document */
  'presence.tooltip.other': undefined, // '{{count}} people are editing this document right now'
  /** Release title used in the document preview presence tooltip when the release has no title */
  'presence.tooltip.untitled-release': 'Sans titre',

  /** Fallback title shown when a preview does not provide a title */
  'preview.default.title-fallback': 'Sans titre',
  /** Fallback preview value for types that have "no value" (eg null, undefined) */
  'preview.fallback.no-value': '(pas de valeur)',
  /** Alternative text for image being shown while image is being uploaded, in previews */
  'preview.image.file-is-being-uploaded.alt-text': 'L’image en cours de téléchargement',

  /** Compact relative time in the past, in days, eg "3 days ago" (plural) */
  'relative-time.compact.days-ago_many': undefined, // '{{count}} days ago'
  /** Compact relative time in the past, in days, eg "3 days ago" (singular) */
  'relative-time.compact.days-ago_one': 'il y a {{count}} jour',
  /** Compact relative time in the past, in days, eg "3 days ago" (plural) */
  'relative-time.compact.days-ago_other': 'il y a {{count}} jours',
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
  'relative-time.just-now': 'à l’instant',

  /** Action message to add document to new release */
  'release.action.add-to-new-release': 'Ajouter à la publication',
  /** Action message to add document to release */
  'release.action.add-to-release': 'Ajouter à {{title}}',
  /** Tooltip message for document that is already added to release */
  'release.action.already-exists-in-release': 'Le document existe déjà dans la version',
  /** Action message for when document is already in release  */
  'release.action.already-in-release': 'Déjà dans la publication {{title}}',
  /** Action message for when you click to view all versions you can copy the current document to */
  'release.action.copy-to': 'Copier la version vers',
  /** Action message for creating new releases */
  'release.action.create-new': 'Nouvelle publication',
  /** Description for toast when version creation failed */
  'release.action.create-version.failure': 'Échec de la création de la version',
  /** Action message for deleting a scheduled publish */
  'release.action.delete-schedule': 'Supprimer la planification',
  /** Action message for when document is already in release  */
  'release.action.discard-version': 'Supprimer la version',
  /** Description for toast when version discarding failed */
  'release.action.discard-version.failure': 'Échec de la suppression de la version',
  /** Tooltip/label for the action that opens the release edit dialog on the detail page */
  'release.action.edit-details': 'Modifier les détails',
  /** Action message for editing the schedule of a scheduled publish */
  'release.action.edit-schedule': 'Modifier la planification',
  /** Action message for when a new release is created off an existing version, draft or published document */
  'release.action.new-release': 'Nouvelle Publication',
  /** Explanation provided when releases can't be created because the workspace release limit has been reached */
  'release.action.new-release.limit-reached': undefined, // 'This workspace is limited to {{count}} release'
  'release.action.new-release.limit-reached_many': undefined, // 'This workspace is limited to {{count}} releases'
  'release.action.new-release.limit-reached_other':
    'Cet espace de travail est limité à {{count}} publications',
  /** Action message for pausing a scheduled draft so it can be edited */
  'release.action.pause-to-edit': 'Mettre en pause pour modifier',
  /** Tooltip message for not having permissions for creating new releases */
  'release.action.permission.error': "Vous n'avez pas la permission d'effectuer cette action",
  /** Action message for running a scheduled draft immediately */
  'release.action.publish-now': 'Publier maintenant',
  /** Error message description for when a version is reverted from being unpublished */
  'release.action.revert-unpublish-version.failure.description':
    'Veuillez réessayer ou vérifier votre connexion. Le document va toujours être non publié lors de la sortie.',
  /** Error message title for when a version is reverted from being unpublished */
  'release.action.revert-unpublish-version.failure.title':
    "Échec de l'annulation de la configuration pour ne pas publier lors de la sortie.",
  /** Action message description for when a version is reverted from being unpublished */
  'release.action.revert-unpublish-version.success.description':
    'Vous pouvez maintenant modifier cette version.',
  /** Action message title for when a version is reverted from being unpublished */
  'release.action.revert-unpublish-version.success.title':
    'Annulation réussie de la configuration pour ne pas publier lors de la sortie.',
  /** Action message for scheduling a paused draft */
  'release.action.schedule-publish': 'Planifier la publication',
  /** Error message for when a version is set to be unpublished */
  'release.action.unpublish-version.failure':
    'Échec de la définition de la version à dépublier sur la publication',
  /** Action message for when a version is set to be unpublished successfully */
  'release.action.unpublish-version.success':
    'La version <strong>{{title}}</strong> a été définie avec succès pour être dépubliée sur la publication',
  /** Action message for when the view release is pressed */
  'release.action.view-release': 'Voir la publication',
  /** Action message for when the view scheduled drafts is pressed */
  'release.action.view-scheduled-drafts': 'Voir les brouillons planifiés',
  /** Label for banner when release is scheduled */
  'release.banner.scheduled-for-publishing-on': 'Programmé pour la publication le {{date}}',
  /** Label for button to show other variants in the document perspective list */
  'release.chip.button.other-variants_many': undefined, // '+{{count}} variants'
  /** Label for button to show other variants in the document perspective list */
  'release.chip.button.other-variants_one': '+{{count}} variante',
  /** Label for button to show other variants in the document perspective list */
  'release.chip.button.other-variants_other': '+{{count}} variantes',
  /** Label for button to show other versions in the document perspective list */
  'release.chip.button.other-versions_many': undefined, // '+{{count}} versions'
  /** Label for button to show other versions in the document perspective list*/
  'release.chip.button.other-versions_one': '+{{count}} version',
  /** Label for button to show other versions in the document perspective list */
  'release.chip.button.other-versions_other': '+{{count}} versions',
  /** Label for Draft chip in document header */
  'release.chip.draft': 'Brouillon',
  /** Label for Draft chip in global header */
  'release.chip.global.drafts': 'Brouillons',
  /** Label for Published chip in document header */
  'release.chip.published': 'Publié',
  /** Label for tooltip in chip when document is in an archived release */
  'release.chip.tooltip.archived': 'Cette version est archivée et ne peut pas être modifiée.',
  /** Label for tooltip in chip with the created date */
  'release.chip.tooltip.created-date': 'Créé le {{date}}',
  /** Label for tooltip in draft chip when it's a live edit document */
  'release.chip.tooltip.draft-disabled.live-edit':
    "Ce document est en mode d'édition en direct, les brouillons sont désactivés",
  /** Label for tooltip in chip with the lasted edited date */
  'release.chip.tooltip.edited-date': 'Édité le {{date}}',
  /** Label for tooltip in chip when document is intended for a future release that hasn't been scheduled */
  'release.chip.tooltip.intended-for-date': 'Prévu pour le {{date}}',
  /** Label for tooltip in chip when there is no recent draft edits */
  'release.chip.tooltip.no-edits': 'Pas de modifications',
  /** Label for tooltip in chip when document isn't published */
  'release.chip.tooltip.not-published': 'Non publié',
  'release.chip.tooltip.other-variants_many': undefined, // '{{count}} variants'
  'release.chip.tooltip.other-variants_one': 'Une variante',
  'release.chip.tooltip.other-variants_other': '{{count}} variantes',
  'release.chip.tooltip.other-versions_many': undefined, // '{{count}} additional versions outside of releases'
  'release.chip.tooltip.other-versions_one':
    'Une version supplémentaire en dehors des publications',
  'release.chip.tooltip.other-versions_other':
    '{{count}} versions supplémentaires en dehors des publications',
  /** Label for tooltip in chip with the published date */
  'release.chip.tooltip.published-date': 'Publié le {{date}}',
  /** Label for tooltip in chip when document is in a release that has been scheduled */
  'release.chip.tooltip.scheduled-for-date': 'Programmé pour le {{date}}',
  /** Label for tooltip in scheduled chip without a known date */
  'release.chip.tooltip.unknown-date': 'Date inconnue',
  /** Label for tooltip on deleted release */
  'release.deleted-tooltip': 'Cette version a été supprimée',
  /** Title for copying version to a new release dialog */
  'release.dialog.copy-to-release.title': 'Copier la version vers une nouvelle version',
  /** Title for action create a release */
  'release.dialog.create.confirm': 'Créer une version',
  /** Title for creating releases dialog */
  'release.dialog.create.title': 'Nouvelle version',
  /** Body text when deleting scheduled draft and draft is already up to date */
  'release.dialog.delete-schedule-draft.body-already-current':
    'Supprimer ce brouillon planifié ? Votre brouillon est déjà à jour.',
  /** Body text when deleting scheduled draft and changes will be saved to draft */
  'release.dialog.delete-schedule-draft.body-will-save-to-draft':
    'Supprimer ce brouillon planifié ? Vos modifications seront enregistrées dans le brouillon.',
  /** Body text when deleting scheduled draft with checkbox shown for user choice */
  'release.dialog.delete-schedule-draft.body-with-choice': 'Supprimer ce brouillon planifié ?',
  /** Confirm button text for deleting a scheduled draft */
  'release.dialog.delete-schedule-draft.confirm': 'Oui, supprimer la planification',
  /** Checkbox label for copying scheduled draft to draft before deletion */
  'release.dialog.delete-schedule-draft.copy-checkbox':
    'Conserver mes modifications planifiées en les copiant dans le brouillon (recommandé)',
  /** Explanation text shown when scheduled draft has different changes than current draft */
  'release.dialog.delete-schedule-draft.different-changes-explanation':
    'Votre brouillon planifié comporte des modifications différentes de votre brouillon actuel.',
  /** Header for the dialog confirming deletion of a scheduled draft */
  'release.dialog.delete-schedule-draft.header': 'Supprimer le brouillon planifié',
  /** Explanation text shown when the current draft could not be read */
  'release.dialog.delete-schedule-draft.unresolved-draft-explanation':
    "Votre brouillon actuel n'a pas pu être chargé. Copier vos modifications planifiées l'écrasera.",
  /** Explanation text shown when the scheduled draft could not be read */
  'release.dialog.delete-schedule-draft.unresolved-scheduled-draft-explanation':
    "Votre brouillon planifié n'a pas pu être chargé. Le copier pourrait écraser votre brouillon avec un contenu incorrect.",
  /** Body text for change schedule dialog */
  'release.dialog.edit-schedule.body':
    'Sélectionnez une nouvelle date et heure pour la publication planifiée.',
  /** Confirm button text for change schedule dialog */
  'release.dialog.edit-schedule.confirm': 'Mettre à jour la planification',
  /** Header for change schedule dialog */
  'release.dialog.edit-schedule.header': 'Modifier la planification',
  /** Label for the save action in the edit release dialog */
  'release.dialog.edit.confirm': 'Enregistrer',
  /** Field label for the release description in the edit release dialog */
  'release.dialog.edit.description-label': 'Description',
  /** Title for the edit release dialog */
  'release.dialog.edit.title': 'Modifier la publication',
  /** Field label for the release title in the edit release dialog */
  'release.dialog.edit.title-label': 'Titre',
  /** Body text for the dialog confirming running a scheduled draft immediately */
  'release.dialog.publish-scheduled-draft.body':
    'Êtes-vous sûr de vouloir publier immédiatement ce brouillon planifié ?',
  /** Confirm button text for running a scheduled draft immediately */
  'release.dialog.publish-scheduled-draft.confirm': 'Oui, exécuter maintenant',
  /** Header for the dialog confirming running a scheduled draft immediately */
  'release.dialog.publish-scheduled-draft.header': 'Publier le brouillon maintenant',
  /** Label for description in tooltip to explain release types */
  'release.dialog.tooltip.description':
    "L'heure de sortie prévue est utilisée pour créer de meilleures prévisualisations et des indications sur d'éventuels conflits entre documents.",
  /** Label for noting that a release time is not final */
  'release.dialog.tooltip.note': 'Vous pouvez toujours la modifier plus tard.',
  /** Title for tooltip to explain release time */
  'release.dialog.tooltip.title': 'Heure approximative de sortie',
  /** The placeholder text when the release doesn't have a description */
  'release.form.placeholder-describe-release': 'Décrivez la version…',
  /** Tooltip for button to hide release visibility */
  'release.layer.hide': 'Masquer la version',
  /** Label for the release menu */
  'release.menu.label': 'Menu de publication',
  /** Menu item label for scheduled drafts */
  'release.menu.scheduled-drafts': 'Voir les brouillons planifiés',
  /** Menu item label for scheduled drafts, in the releases menu of a studio with the variants beta */
  'release.menu.scheduled-drafts-variants': 'Voir les brouillons planifiés',
  /** Tooltip for the release menu */
  'release.menu.tooltip': 'Actions',
  /** Menu item label for viewing content releases */
  'release.menu.view-releases': 'Voir les publications de contenu',
  /** Menu item label for viewing content releases, in the releases menu of a studio with the variants beta */
  'release.menu.view-releases-variants': 'Voir les content releases',
  /** Label above a release's title in the navbar perspective chip's tooltip */
  'release.navbar.chip-label.release': 'Release',
  /** Label above "Drafts" or "Published" in the navbar perspective chip's tooltip */
  'release.navbar.chip-label.version': 'Version',
  /** Label for draft perspective in navbar */
  'release.navbar.drafts': 'Brouillons',
  /** Placeholder for the releases perspective filter. */
  'release.navbar.filter-placeholder': 'Rechercher une version ou une release',
  /** Placeholder for the perspective filter in a studio with content releases off, where the menu lists no releases. */
  'release.navbar.filter-placeholder-no-releases': 'Rechercher des versions…',
  /** Placeholder for the releases perspective filter in a studio with the variants beta. */
  'release.navbar.filter-placeholder-variants': 'Rechercher des versions et des releases…',
  /** Accessible name for the chevron that opens the releases menu */
  'release.navbar.open-releases': 'Ouvrir les releases',
  /** Label for published releases in navbar */
  'release.navbar.published': 'Publié',
  /** Tooltip for releases navigation in navbar */
  'release.navbar.tooltip': 'Versions',
  /** Accessible label for the link that opens a release's page from the global perspective menu */
  'release.navbar.view-release-aria-label': 'Voir la release {{title}}',
  /** The placeholder text when the release doesn't have a title */
  'release.placeholder-untitled-release': 'Version sans titre',
  /** Description for warning that the published schedule time is in the past */
  'release.schedule-dialog.publish-date-in-past-warning':
    'Programmez pour une date et une heure futures.',
  /** Label for date picker when scheduling a release */
  'release.schedule-dialog.select-publish-date-label': 'Publier le',
  /** The toast description that will be shown when the user has a release perspective which is now archived */
  'release.toast.archived-release.description': 'Cette version a été détachée',
  /** The toast title that will be shown when the user has a release perspective which is now archived */
  'release.toast.archived-release.title': "La version '{{title}}' a été archivée",
  /** The toast title that will be shown the creating a release fails */
  'release.toast.create-release-error.title': 'Échec de la création de la release',
  /** Error toast for deleting a scheduled draft */
  'release.toast.delete-schedule-draft.error':
    'Échec de la suppression du document de brouillon programmé <strong>{{title}}</strong> : {{error}}',
  /** Success toast for deleting a scheduled draft */
  'release.toast.delete-schedule-draft.success':
    'Le document de brouillon programmé <strong>{{title}}</strong> a été supprimé.',
  /** The toast title shown when saving edits to a release's details fails */
  'release.toast.edit-release-error.title':
    "Échec de l'enregistrement des détails de la publication",
  /** The toast title that will be shown when the user has a release perspective which is now deleted
   * @deprecated – no longer needed
   * */
  'release.toast.not-found-release.title': "La release '{{title}}' n'a pas pu être trouvée",
  /** Error toast for pausing a scheduled draft */
  'release.toast.pause-scheduled-draft.error':
    'Échec de la mise en pause du document de brouillon planifié <strong>{{title}}</strong> : {{error}}',
  /** Error toast for running a scheduled publish immediately */
  'release.toast.publish-scheduled-draft.error':
    'Échec de la publication immédiate du document de brouillon programmé <strong>{{title}}</strong> : {{error}}',
  /** Success toast for running a scheduled publish immediately */
  'release.toast.publish-scheduled-draft.success':
    'Le document de brouillon programmé <strong>{{title}}</strong> a été publié.',
  /** The toast description that will be shown when the user has a release perspective which is now published */
  'release.toast.published-release.description': 'Cette version a été détachée',
  /** The toast title that will be shown when the user has a release perspective which is now published */
  'release.toast.published-release.title': "La version '{{title}}' a été publiée",
  /** The toast title shown when a link selects a release in a studio with content releases off. `{{name}}` is the release id from the link */
  'release.toast.releases-off-perspective.title':
    "Les releases sont désactivées dans ce studio, ce lien s'ouvre donc sans sa release",
  /** Error toast for rescheduling a draft */
  'release.toast.reschedule-scheduled-draft.error':
    'Échec de la reprogrammation du document de brouillon programmé <strong>{{title}}</strong> : {{error}}',
  /** Success toast for rescheduling a draft */
  'release.toast.reschedule-scheduled-draft.success':
    'Le document de brouillon programmé <strong>{{title}}</strong> a été reprogrammé.',
  /** Error toast for scheduling a paused draft */
  'release.toast.schedule-publish.error': 'Échec de la planification du brouillon : {{error}}',
  /** Success toast for scheduling a paused draft */
  'release.toast.schedule-publish.success': 'Brouillon planifié avec succès',
  /** The toast title that will be shown when the user has a scheduled draft perspective which is now published */
  'release.toast.scheduled-draft-published.title': 'Le brouillon programmé a été publié',
  /** Label for when a version of a document has already been added to the release */
  'release.tooltip.already-added': 'Une version de ce document a déjà été ajoutée',
  /** Label for when a release is scheduled / scheduling and a user can't add a document version to it */
  'release.tooltip.locked':
    "Cette release a été planifiée. Annulez la planification pour ajouter d'autres documents.",
  /** Label for the release type 'as soon as possible' */
  'release.type.asap': 'Dès que possible',
  /** Label for the release type 'at time', meaning it's a release with a scheduled date */
  'release.type.scheduled': 'À une heure précise',
  /** Label for the release type 'undecided' */
  'release.type.undecided': 'Indécis',
  /** Tooltip for the dropdown to show all versions of document */
  'release.version-list.tooltip': 'Voir toutes les versions du document',

  /** Button text for contacting support in the releases misconfiguration dialog */
  'releases.upsell.misconfiguration.contact-support': 'Contacter le Support',
  /** Header for the releases misconfiguration dialog */
  'releases.upsell.misconfiguration.header':
    'Problème de configuration des publications de contenu',
  /** Message shown in the releases misconfiguration dialog */
  'releases.upsell.misconfiguration.message':
    'Les publications de contenu sont activées pour votre projet, mais il semble y avoir un problème de configuration avec les limites de vos publications. Veuillez contacter le support pour que vos publications de contenu soient correctement configurées.',

  /** Confirm button text for the schedule publish dialog */
  'schedule-publish-dialog.confirm': 'Programmer',
  /** Description for the schedule publish dialog */
  'schedule-publish-dialog.description': 'Sélectionnez quand ce document doit être publié.',
  /** Header for the schedule publish dialog */
  'schedule-publish-dialog.header': 'Planifier la publication du brouillon',

  /** Title for a scheduled draft release */
  'scheduled-drafts.release.title': 'Publication planifiée',

  /** Label for the dataset of the workspace whose schema failed to compile */
  'schema-errors.location.dataset': 'Dataset',
  /** Label for the project ID of the workspace whose schema failed to compile */
  'schema-errors.location.project-id': 'ID du projet',
  /** Label for the source within the workspace whose schema failed to compile
   * @deprecated no longer in use
   */
  'schema-errors.location.source': 'Source',
  /** Title for the section naming the workspace whose schema failed to compile */
  'schema-errors.location.title': "Emplacement de l'erreur",
  /** Label for the workspace whose schema failed to compile */
  'schema-errors.location.workspace': 'Workspace',
  /** Title for the schema errors screen */
  'schema-errors.title': 'Erreurs de schéma',

  /** Accessibility label to open search action when the search would go fullscreen (eg on narrower screens) */
  'search.action-open-aria-label': 'Ouvrir la recherche',
  /** Action label for adding a search filter */
  'search.action.add-filter': 'Ajouter un filtre',
  /** Action label for clearing search filters */
  'search.action.clear-filters': 'Effacer les filtres',
  /** Label for action to clear recent searches */
  'search.action.clear-recent-searches': 'Effacer les recherches récentes',
  /** Accessibility label for action to clear all currently applied document type filters */
  'search.action.clear-type-filters-aria-label': 'Effacer les filtres cochés',
  /** Label for action to clear all currently applied document type filters */
  'search.action.clear-type-filters-label': 'Effacer',
  /** Accessibility label for when the search is full screen (on narrow screens) and you want to close the search */
  'search.action.close-search-aria-label': 'Fermer la recherche',
  /** Accessibility label for filtering by document type */
  'search.action.filter-by-document-type-aria-label': 'Filtrer par type de document',
  /** Accessibility action label for removing an already applied search filter */
  'search.action.remove-filter-aria-label': 'Supprimer le filtre',
  /**
   * Text displayed when either no document type(s) have been selected, or we need a fallback,
   * eg "Search for all types".
   */
  'search.action.search-all-types': 'Rechercher tous les documents',
  /**
   * Text displayed when we are able to determine one or more document types that will be used for
   * searching, and can fit within the space assigned by the design.
   */
  'search.action.search-specific-types': 'Rechercher {{types, list}}',
  /**
   * Text displayed when we are able to determine one or more document types that will be used for
   * searching, but cannot list them all within the space assigned by the design, so we need an
   * additional "and X more" suffix. Allows using pluralization suffixes, eg `_one`, `_other` etc.
   */
  'search.action.search-specific-types-truncated': 'Rechercher {{types, list}} +{{count}} de plus',
  /** Dialog title for action to select an asset of unknown type */
  'search.action.select-asset': 'Sélectionner un actif',
  /** Dialog title for action to select a file asset */
  'search.action.select-asset_file': 'Sélectionner un fichier',
  /** Dialog title for action to select an image asset */
  'search.action.select-asset_image': 'Sélectionner une image',
  /** Accessibility label for when the search is full screen (on narrow screens) and you want to hide filters */
  'search.action.toggle-filters-aria-label_hide': 'Masquer les filtres',
  /** Accessibility label for when the search is full screen (on narrow screens) and you want to show filters */
  'search.action.toggle-filters-aria-label_show': 'Afficher les filtres',
  /** Label for when the search is full screen (on narrow screens) and you want to hide filters */
  'search.action.toggle-filters-label_hide': 'Masquer les filtres',
  /** Label for when the search is full screen (on narrow screens) and you want to show filters */
  'search.action.toggle-filters-label_show': 'Afficher les filtres',
  /** Tooltip text for the global search button */
  'search.button.tooltip': 'Rechercher',
  /**
   * A list of provided types (use `list` formatter preferably).
   */
  'search.document-type-list': '{{types, list}}',
  /**
   * In the context of a list of document types - no filtering selection has been done,
   * thus the default is "all types".
   */
  'search.document-type-list-all-types': 'Tous les types',
  /**
   * A list of provided types that has been truncated - more types are included but not displayed,
   * thus we need to indicate that there are more. Allows using pluralization suffixes,
   * eg `_one`, `_other` etc.
   */
  'search.document-type-list-truncated': '{{types, list}} +{{count}} de plus',
  /** Accessibility label for list displaying the available document types */
  'search.document-types-aria-label': 'Types de documents',
  /** Label for when no document types matching the filter are found */
  'search.document-types-no-matches-found': 'Aucune correspondance pour {{filter}}',
  /** Description for error when a filter cannot be displayed, describes that you should check the schema */
  'search.error.display-filter-description':
    'Cela peut indiquer des options invalides définies dans votre schéma.',
  /** Title for error when a filter cannot be displayed (mainly a developer-oriented error) */
  'search.error.display-filter-title':
    'Une erreur s’est produite lors de l’affichage de ce filtre.',
  /** Description for error when no valid asset source is found, describes that you should check the the current studio config */
  'search.error.no-valid-asset-source-check-config-description':
    "Veuillez vous assurer qu'elle est activée dans votre fichier de configuration de studio.",
  /** Description for error when no valid asset source is found, describes that only the default asset is supported */
  'search.error.no-valid-asset-source-only-default-description':
    'Actuellement, seule la source d’actif par défaut est prise en charge.',
  /** Title for error when no valid asset sources found */
  'search.error.no-valid-asset-source-title': 'Aucune source d’actif valide trouvée.',
  /** Helpful description for when search returned an error that we are not able to describe in detail */
  'search.error.unspecified-error-help-description':
    'Veuillez réessayer ou vérifier votre connexion',
  /** Title label for when search returned an error that we are not able to describe in detail */
  'search.error.unspecified-error-title': 'Un problème est survenu lors de la recherche',
  /**
   * Label for "All fields", a label that appears above the list of available fields when filtering.
   * If one or more document type has been chosen as filter, this label is replaced with a group of
   * fields per selected document type
   */
  'search.filter-all-fields-header': 'Tous les champs',
  /** Label for the action of changing from one file to a different file in asset search filter */
  'search.filter-asset-change_file': 'Changer de fichier',
  /** Label for the action of changing from one image to a different image in asset search filter */
  'search.filter-asset-change_image': 'Changer d’image',
  /** Label for the action of clearing the currently selected asset in an image/file filter */
  'search.filter-asset-clear': 'Effacer',
  /** Label for the action of selecting a file in asset search filter */
  'search.filter-asset-select_file': 'Sélectionner un fichier',
  /** Label for the action of selecting an image in asset search filter */
  'search.filter-asset-select_image': 'Sélectionner une image',
  /** Label for boolean filter - false */
  'search.filter-boolean-false': 'Faux',
  /** Label for boolean filter - true */
  'search.filter-boolean-true': 'Vrai',
  /** Accessibility label for list that lets you filter fields by title, when adding a new filter in search */
  'search.filter-by-title-aria-label': 'Filtrer par titre',
  /** Accessibility label for date filter input */
  'search.filter-date-aria-label': 'Date',
  /** Accessibility label for selecting end date on the date range search filter */
  'search.filter-date-range-end-date-aria-label': 'Date de fin',
  /** Accessibility label for selecting start date on the date range search filter */
  'search.filter-date-range-start-date-aria-label': 'Date de début',
  /**
   * Label for "Days"/"Months"/"Years" when selecting it as unit in "X days ago" search filter.
   * Capitalized, as it would be listed in a dropdown.
   */
  'search.filter-date-unit_days': 'Jours',
  'search.filter-date-unit_months': 'Mois',
  'search.filter-date-unit_years': 'Années',
  /** Accessibility label for selecting the unit (day/month/year) when adding "X days ago" search filter */
  'search.filter-date-unit-aria-label': 'Sélectionner l’unité',
  /** Accessibility label for the input value (days/months/years) when adding "X days ago" search filter */
  'search.filter-date-value-aria-label': 'Valeur de l’unité',
  /** Label for "field description" shown in tooltip when navigating list of possible fields to filter */
  'search.filter-field-tooltip-description': 'Description du champ',
  /** Label for "field name" shown in tooltip when navigating list of possible fields to filter */
  'search.filter-field-tooltip-name': 'Nom du champ',
  /** Label for "Used in document types", a list of the document types a field appears in. Shown in tooltip when navigating list of possible fields to filter */
  'search.filter-field-tooltip-used-in-document-types': 'Utilisé dans les types de documents',
  /** Label for when no fields/filters are found for the given term */
  'search.filter-no-matches-found': 'Aucune correspondance pour {{filter}}',
  /** Placeholder value for maximum numeric value filter */
  'search.filter-number-max-value-placeholder': 'Valeur max',
  /** Placeholder value for minimum numeric value filter */
  'search.filter-number-min-value-placeholder': 'Valeur min',
  /** Placeholder value for the number filter */
  'search.filter-number-value-placeholder': 'Valeur',
  /** Placeholder for the "Filter" input, when narrowing possible fields/filters */
  'search.filter-placeholder': 'Filtrer',
  /** Label for the action of clearing the currently selected document in a reference filter */
  'search.filter-reference-clear': 'Effacer',
  /**
   * Label for "shared fields", a label that appears above a list of fields that all filtered types
   * have in common, when adding a new filter. For instance, if "book" and "employee" both have a
   * "title" field, this field would be listed under "shared fields".
   * */
  'search.filter-shared-fields-header': 'Champs partagés',
  /** Placeholder value for the string filter */
  'search.filter-string-value-placeholder': 'Valeur',
  /** Label/placeholder prompting user to select one of the predefined, allowed values for a string field */
  'search.filter-string-value-select-predefined-value': 'Sélectionner…',
  /** Accessibility label for the "Filters" list, that is shown when using "Add filter" in search (plural) */
  'search.filters-aria-label_many': undefined, // 'Filters'
  /** Accessibility label for the "Filters" list, that is shown when using "Add filter" in search (singular) */
  'search.filters-aria-label_one': 'Filtre',
  /** Accessibility label for the "Filters" list, that is shown when using "Add filter" in search (plural) */
  'search.filters-aria-label_other': 'Filtres',
  /** Label for instructions on how to use the search - displayed when no recent searches are available */
  'search.instructions': 'Utilisez <ControlsIcon/> pour affiner votre recherche',
  /** Helpful description for when no search results are found */
  'search.no-results-help-description': 'Essayez un autre mot-clé ou ajustez vos filtres',
  /** Title label for when no search results are found */
  'search.no-results-title': 'Aucun résultat trouvé',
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
    '<Field/> <Operator>a</Operator> <Value>{{count}} élément</Value>',
  'search.operator.array-count-equal.description_other':
    '<Field/> <Operator>a</Operator> <Value>{{count}} éléments</Value>',
  'search.operator.array-count-equal.name': 'quantité est',
  'search.operator.array-count-gt.description_many': undefined, // '<Field/> <Operator>has ></Operator> <Value>{{count}} items</Value>'
  'search.operator.array-count-gt.description_one':
    '<Field/> <Operator>a ></Operator> <Value>{{count}} élément</Value>',
  'search.operator.array-count-gt.description_other':
    '<Field/> <Operator>a ></Operator> <Value>{{count}} éléments</Value>',
  'search.operator.array-count-gt.name': 'quantité supérieure à',
  'search.operator.array-count-gte.description_many': undefined, // '<Field/> <Operator>has ≥</Operator> <Value>{{count}} items</Value>'
  'search.operator.array-count-gte.description_one':
    '<Field/> <Operator>a ≥</Operator> <Value>{{count}} élément</Value>',
  'search.operator.array-count-gte.description_other':
    '<Field/> <Operator>a ≥</Operator> <Value>{{count}} éléments</Value>',
  'search.operator.array-count-gte.name': 'quantité supérieure ou égale à',
  'search.operator.array-count-lt.description_many': undefined, // '<Field/> <Operator>has <</Operator> <Value>{{count}} items</Value>'
  'search.operator.array-count-lt.description_one':
    '<Field/> <Operator>a <</Operator> <Value>{{count}} élément</Value>',
  'search.operator.array-count-lt.description_other':
    '<Field/> <Operator>a <</Operator> <Value>{{count}} éléments</Value>',
  'search.operator.array-count-lt.name': 'quantité inférieure à',
  'search.operator.array-count-lte.description_many': undefined, // '<Field/> <Operator>has ≤</Operator> <Value>{{count}} items</Value>'
  'search.operator.array-count-lte.description_one':
    '<Field/> <Operator>a ≤</Operator> <Value>{{count}} élément</Value>',
  'search.operator.array-count-lte.description_other':
    '<Field/> <Operator>a ≤</Operator> <Value>{{count}} éléments</Value>',
  'search.operator.array-count-lte.name': 'quantité inférieure ou égale à',
  'search.operator.array-count-not-equal.description_many': undefined, // '<Field/> <Operator>does not have</Operator> <Value>{{count}} items</Value>'
  'search.operator.array-count-not-equal.description_one':
    '<Field/> <Operator>n’a pas</Operator> <Value>{{count}} élément</Value>',
  'search.operator.array-count-not-equal.description_other':
    '<Field/> <Operator>n’a pas</Operator> <Value>{{count}} éléments</Value>',
  'search.operator.array-count-not-equal.name': 'quantité n’est pas',
  /**
   * Array should have a count within the range of given filter values.
   * Gets passed `{{from}}` and `{{to}}` values.
   **/
  'search.operator.array-count-range.description':
    '<Field/> <Operator>a entre</Operator> <Value>{{from}} → {{to}} éléments</Value>',
  'search.operator.array-count-range.name': 'quantité est entre',
  'search.operator.array-list-includes.description':
    '<Field/> <Operator>inclut</Operator> <Value>{{value}}</Value>',
  'search.operator.array-list-includes.name': 'inclut',
  'search.operator.array-list-not-includes.description':
    '<Field/> <Operator>n’inclut pas</Operator> <Value>{{value}}</Value>',
  'search.operator.array-list-not-includes.name': 'n’inclut pas',
  'search.operator.array-reference-includes.description':
    '<Field/> <Operator>inclut</Operator> <Value>{{value}}</Value>',
  'search.operator.array-reference-includes.name': 'inclut',
  'search.operator.array-reference-not-includes.description':
    '<Field/> <Operator>n’inclut pas</Operator> <Value>{{value}}</Value>',
  'search.operator.array-reference-not-includes.name': 'n’inclut pas',
  'search.operator.asset-file-equal.description':
    '<Field/> <Operator>est</Operator> <Value>{{value}}</Value>',
  'search.operator.asset-file-equal.name': 'est',
  'search.operator.asset-file-not-equal.description':
    '<Field/> <Operator>n’est pas</Operator> <Value>{{value}}</Value>',
  'search.operator.asset-file-not-equal.name': 'n’est pas',
  'search.operator.asset-image-equal.description':
    '<Field/> <Operator>est</Operator> <Value>{{value}}</Value>',
  'search.operator.asset-image-equal.name': 'est',
  'search.operator.asset-image-not-equal.description':
    '<Field/> <Operator>n’est pas</Operator> <Value>{{value}}</Value>',
  'search.operator.asset-image-not-equal.name': 'n’est pas',
  /**
   * Boolean value should be the given filter value (true/false).
   * Context passed is `true` and `false`, allowing for more specific translations:
   * - `search.operator.boolean-equal.description_true`
   * - `search.operator.boolean-equal.description_false`
   */
  'search.operator.boolean-equal.description':
    '<Field/> <Operator>est</Operator> <Value>{{value}}</Value>',
  'search.operator.boolean-equal.name': 'est',
  'search.operator.date-after.description':
    '<Field/> <Operator>est après</Operator> <Value>{{value}}</Value>',
  'search.operator.date-after.name': 'après',
  'search.operator.date-before.description':
    '<Field/> <Operator>est avant</Operator> <Value>{{value}}</Value>',
  'search.operator.date-before.name': 'avant',
  'search.operator.date-equal.description':
    '<Field/> <Operator>est</Operator> <Value>{{value}}</Value>',
  'search.operator.date-equal.name': 'est',
  'search.operator.date-last.description':
    '<Field/> <Operator>est dans le dernier</Operator> <Value>{{value}}</Value>',
  'search.operator.date-last.name': 'dernier',
  'search.operator.date-not-equal.description':
    '<Field/> <Operator>n’est pas</Operator> <Value>{{value}}</Value>',
  'search.operator.date-not-equal.name': 'n’est pas',
  'search.operator.date-range.description': '<Field/> <Operator>est entre</Operator> <Value/>',
  'search.operator.date-range.name': 'est entre',
  'search.operator.date-time-after.description':
    '<Field/> <Operator>est après</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-after.name': 'après',
  'search.operator.date-time-before.description':
    '<Field/> <Operator>est avant</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-before.name': 'avant',
  'search.operator.date-time-equal.description':
    '<Field/> <Operator>est</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-equal.name': 'est',
  'search.operator.date-time-last.description':
    '<Field/> <Operator>est dans le dernier</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-last.name': 'dernier',
  'search.operator.date-time-not-equal.description':
    '<Field/> <Operator>n’est pas</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-not-equal.name': 'n’est pas',
  'search.operator.date-time-range.description': '<Field/> <Operator>est entre</Operator> <Value/>',
  'search.operator.date-time-range.name': 'est entre',
  'search.operator.defined.description':
    '<Field/> <Operator>est</Operator> <Value>non vide</Value>',
  'search.operator.defined.name': 'non vide',
  'search.operator.not-defined.description':
    '<Field/> <Operator>est</Operator> <Value>vide</Value>',
  'search.operator.not-defined.name': 'vide',
  'search.operator.number-equal.description':
    '<Field/> <Operator>est</Operator> <Value>{{value}}</Value>',
  'search.operator.number-equal.name': 'est',
  'search.operator.number-gt.description':
    '<Field/> <Operator>></Operator> <Value>{{value}}</Value>',
  'search.operator.number-gt.name': 'supérieur à',
  'search.operator.number-gte.description':
    '<Field/> <Operator>≥</Operator> <Value>{{value}}</Value>',
  'search.operator.number-gte.name': 'supérieur ou égal à',
  'search.operator.number-lt.description':
    '<Field/> <Operator><</Operator> <Value>{{value}}</Value>',
  'search.operator.number-lt.name': 'inférieur à',
  'search.operator.number-lte.description':
    '<Field/> <Operator>≤</Operator> <Value>{{value}}</Value>',
  'search.operator.number-lte.name': 'inférieur ou égal à',
  'search.operator.number-not-equal.description':
    '<Field/> <Operator>n’est pas</Operator> <Value>{{value}}</Value>',
  'search.operator.number-not-equal.name': 'n’est pas',
  'search.operator.number-range.description':
    '<Field/> <Operator>est entre</Operator> <Value>{{from}} → {{to}}</Value>',
  'search.operator.number-range.name': 'est entre',
  'search.operator.portable-text-contains.description':
    '<Field/> <Operator>contient</Operator> <Value>{{value}}</Value>',
  'search.operator.portable-text-contains.name': 'contient',
  'search.operator.portable-text-equal.description':
    '<Field/> <Operator>est</Operator> <Value>{{value}}</Value>',
  'search.operator.portable-text-equal.name': 'est',
  'search.operator.portable-text-not-contains.description':
    '<Field/> <Operator>ne contient pas</Operator> <Value>{{value}}</Value>',
  'search.operator.portable-text-not-contains.name': 'ne contient pas',
  'search.operator.portable-text-not-equal.description':
    '<Field/> <Operator>n’est pas</Operator> <Value>{{value}}</Value>',
  'search.operator.portable-text-not-equal.name': 'n’est pas',
  'search.operator.reference-asset-file.description':
    '<Field/> <Operator>→</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-asset-file.name': 'fichier',
  'search.operator.reference-asset-image.description':
    '<Field/> <Operator>→</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-asset-image.name': 'image',
  'search.operator.reference-document.description':
    '<Field/> <Operator>→</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-document.name': 'document',
  'search.operator.reference-equal.description':
    '<Field/> <Operator>est</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-equal.name': 'est',
  'search.operator.reference-not-equal.description':
    '<Field/> <Operator>n’est pas</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-not-equal.name': 'n’est pas',
  'search.operator.slug-contains.description':
    '<Field/> <Operator>contient</Operator> <Value>{{value}}</Value>',
  'search.operator.slug-contains.name': 'contient',
  'search.operator.slug-equal.description':
    '<Field/> <Operator>est</Operator> <Value>{{value}}</Value>',
  'search.operator.slug-equal.name': 'est',
  'search.operator.slug-not-contains.description':
    '<Field/> <Operator>ne contient pas</Operator> <Value>{{value}}</Value>',
  'search.operator.slug-not-contains.name': 'ne contient pas',
  'search.operator.slug-not-equal.description':
    '<Field/> <Operator>n’est pas</Operator> <Value>{{value}}</Value>',
  'search.operator.slug-not-equal.name': 'n’est pas',
  'search.operator.string-contains.description':
    '<Field/> <Operator>contient</Operator> <Value>{{value}}</Value>',
  'search.operator.string-contains.name': 'contient',
  'search.operator.string-equal.description':
    '<Field/> <Operator>est</Operator> <Value>{{value}}</Value>',
  'search.operator.string-equal.name': 'est',
  'search.operator.string-list-equal.description':
    '<Field/> <Operator>est</Operator> <Value>{{value}}</Value>',
  'search.operator.string-list-equal.name': 'est',
  'search.operator.string-list-not-equal.description':
    '<Field/> <Operator>n’est pas</Operator> <Value>{{value}}</Value>',
  'search.operator.string-list-not-equal.name': 'n’est pas',
  'search.operator.string-not-contains.description':
    '<Field/> <Operator>ne contient pas</Operator> <Value>{{value}}</Value>',
  'search.operator.string-not-contains.name': 'ne contient pas',
  'search.operator.string-not-equal.description':
    '<Field/> <Operator>n’est pas</Operator> <Value>{{value}}</Value>',
  'search.operator.string-not-equal.name': 'n’est pas',
  /** Label for the "Best match" search ordering type */
  'search.ordering.best-match-label': 'Meilleure correspondance',
  /** Label for the "Created: Oldest first" search ordering type */
  'search.ordering.created-ascending-label': 'Créé : Le plus ancien en premier',
  /** Label for the "Created: Newest first" search ordering type */
  'search.ordering.created-descending-label': 'Créé : Le plus récent en premier',
  /** Label for the "Updated: Oldest first" search ordering type */
  'search.ordering.updated-ascending-label': 'Mis à jour : Le plus ancien en premier',
  /** Label for the "Updated: Newest first" search ordering type */
  'search.ordering.updated-descending-label': 'Mis à jour : Le plus récent en premier',
  /** Placeholder text for the global search input field */
  'search.placeholder': 'Rechercher',
  /** Accessibility label for the recent searches section, shown when no valid search terms has been given */
  'search.recent-searches-aria-label': 'Recherches récentes',
  /** Label/heading shown for the recent searches section */
  'search.recent-searches-label': 'Recherches récentes',
  /** Accessibility label for the search results section, shown when the user has typed valid terms */
  'search.search-results-aria-label': 'Résultats de recherche',

  /** Accessibility label for the navbar status button */
  'status-button.aria-label': 'Statut de la configuration',

  'time-zone.action.search-for-timezone-placeholder': 'Rechercher une ville ou un fuseau horaire',
  'time-zone.action.select-local-time-zone': 'Sélectionner le fuseau horaire local',
  'time-zone.dialog-info.content-releases':
    'Le fuseau horaire sélectionné changera la manière dont les dates sont représentées dans les publications de contenu.',
  'time-zone.dialog-info.input':
    'Le fuseau horaire sélectionné changera la manière dont les dates sont représentées uniquement pour cette entrée dans ce document.',
  'time-zone.dialog-info.scheduled-publishing':
    'Le fuseau horaire sélectionné changera la manière dont les dates sont représentées dans les planifications.',
  'time-zone.local-time': 'heure locale',
  'time-zone.time-zone': 'Fuseau horaire',
  /**
   * Tooltip content for the time zone dialog
   * @deprecated no longer in use
   */
  'time-zone.time-zone-tooltip-content-releases':
    'Affichage des publications dans {{alternativeName}} GMT{{offset}}',
  'time-zone.time-zone-tooltip-input':
    'Affichage de <em>{{title}}</em> dans {{alternativeName}} GMT{{offset}}',
  /**
   * Tooltip content for the time zone dialog
   * @deprecated no longer in use
   */
  'time-zone.time-zone-tooltip-scheduled-publishing':
    'Affichage des planifications dans {{alternativeName}} GMT{{offset}}',

  /** Title for the changes tooltip in the history inspector*/
  'timeline.changes.title': 'Modifications par',
  /** Description for error when the timeline for the given document can't be loaded */
  'timeline.error.load-document-changes-description':
    'Les transactions de l’historique du document n’ont pas été affectées.',
  /** Title for error when the timeline for the given document can't be loaded */
  'timeline.error.load-document-changes-title':
    'Une erreur s’est produite lors de la récupération des modifications du document.',
  /** Description for error when the timeline for the given document can't be loaded */
  'timeline.error.load-document-changes-version-description':
    "Activez l'API d'événements via la configuration du Studio pour voir l'historique du document.",
  /** Title for error when the timeline for the given version document can't be loaded */
  'timeline.error.load-document-changes-version-title':
    "L'historique des versions de documents n'est disponible qu'à travers l'API d'événements.",
  /** Error description for when the document doesn't have history */
  'timeline.error.no-document-history-description':
    'Lors de la modification du contenu du document, les versions du document apparaîtront dans ce menu.',
  /** Error title for when the document doesn't have history */
  'timeline.error.no-document-history-title': 'Pas d’historique du document',
  /** Error prompt when revision cannot be loaded */
  'timeline.error.unable-to-load-revision': 'Impossible de charger la révision',
  /** Label for when the timeline item is the latest in the history */
  'timeline.latest': 'Le plus récent',
  /** Label for latest revision for timeline menu dropdown */
  'timeline.latest-revision': 'Dernière révision',
  /**
   * Label for latest revision for timeline menu dropdown
   * @deprecated as of `v3.47.0` `timeline.latest-revision` should be used instead. Note: _usage_ of this key is deprecated, but Studios on `< v3.47.0` still require this key to be _defined_
   * */
  'timeline.latest-version': 'Dernière version',
  /** The aria-label for the list of revisions in the timeline */
  'timeline.list.aria-label': 'Révisions du document',
  /** Label for loading history */
  'timeline.loading-history': 'Chargement de l’historique…',
  'timeline.no-previous-events': 'Aucun événement précédent',
  /** Label shown in review changes timeline when a document has been created */
  'timeline.operation.created': 'Créé',
  /** Label shown in review changes timeline when a document has been created, with a timestamp */
  'timeline.operation.created_timestamp': 'Créé : {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document was initially created */
  'timeline.operation.created-initial': 'Créé',
  /** Label shown in review changes timeline when a document was initially created, with a timestamp */
  'timeline.operation.created-initial_timestamp': 'Créé : {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document has been deleted */
  'timeline.operation.deleted': 'Supprimé',
  /** Label shown in review changes timeline when a document has been deleted, with a timestamp */
  'timeline.operation.deleted_timestamp': 'Supprimé : {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a draft document has been created*/
  'timeline.operation.draft-created': 'Brouillon créé',
  /** Label shown in review changes timeline when a draft document has been created, with a timestamp */
  'timeline.operation.draft-created_timestamp': 'Brouillon créé : {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a draft has been discarded */
  'timeline.operation.draft-discarded': 'Brouillon rejeté',
  /** Label shown in review changes timeline when a draft has been discarded, with a timestamp */
  'timeline.operation.draft-discarded_timestamp': 'Brouillon rejeté : {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a draft has been edited */
  'timeline.operation.edited-draft': 'Édité',
  /** Label shown in review changes timeline when a draft has been edited, with a timestamp */
  'timeline.operation.edited-draft_timestamp': 'Édité : {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document has been edited live */
  'timeline.operation.edited-live': 'Édité en direct',
  /** Label shown in review changes timeline when a document has been edited live, with a timestamp */
  'timeline.operation.edited-live_timestamp': 'Édité en direct : {{timestamp, datetime}}',
  /** Label shown in review changes timeline event when transactions have been deleted by retention policy */
  'timeline.operation.history-cleared': 'Supprimé par la politique de conservation',
  /** Label shown in review changes timeline when a document was published */
  'timeline.operation.published': 'Publié',
  /** Label shown in review changes timeline when a document was published, with a timestamp */
  'timeline.operation.published_timestamp': 'Publié : {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document was unpublished */
  'timeline.operation.unpublished': 'Dépublié',
  /** Label shown in review changes timeline when a document was unpublished, with a timestamp */
  'timeline.operation.unpublished_timestamp': 'Dépublié : {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document version has been created */
  'timeline.operation.version-created': 'Version créée',
  /** Label shown in review changes timeline when a document version has been created, with a timestamp */
  'timeline.operation.version-created_timestamp': 'Version créée : {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document version has been discarded */
  'timeline.operation.version-discarded': 'Version écartée',
  /** Label shown in review changes timeline when a document version has been discarded, with a timestamp */
  'timeline.operation.version-discarded_timestamp': 'Version écartée : {{timestamp, datetime}}',
  /**
   * Label for determining since which version the changes for timeline menu dropdown are showing.
   * Receives the time label as a parameter (`timestamp`).
   */
  'timeline.since': 'Depuis : {{timestamp, datetime}}',
  /** Label for missing change version for timeline menu dropdown are showing */
  'timeline.since-version-missing': 'Depuis : version inconnue',

  /** Aria label for the action buttons in the PTE toolbar */
  'toolbar.portable-text.action-button-aria-label': '{{action}}',

  /** Accessibility label for the breadcrumb menu */
  'tree-editing-dialog.breadcrumbs.menu': "Menu du fil d'Ariane",
  /** Title placeholder for search input in array of objects */
  'tree-editing-dialog.search-placeholder': 'Recherche',
  /** Menu aria label for the search menu */
  'tree-editing-dialog.search.menu-label': 'Menu de recherche',
  /** Title label for when no search results are found on the tree of objects */
  'tree-editing-dialog.search.no-results-title': 'Aucun résultat trouvé',
  /** Label to close the sidebar */
  'tree-editing-dialog.sidebar.action.close': 'Fermer la barre latérale',
  /** Collapse label the menu item in the sidebar  */
  'tree-editing-dialog.sidebar.action.collapse': 'Réduire',
  /** Label to close the dialog */
  'tree-editing-dialog.sidebar.action.done': 'Terminé',
  /** Exapnd label the menu item in the sidebar  */
  'tree-editing-dialog.sidebar.action.expand': 'Développer',
  /** Label to open the sidebar */
  'tree-editing-dialog.sidebar.action.open': 'Ouvrir la barre latérale',

  /** Label for action to claim a project created through unauthenticated provisioning */
  'user-menu.action.claim-project': 'Revendiquer ce projet',
  'user-menu.action.free-trial_many': undefined, // '{{count}} days left in trial'
  /** Label for button showing the free trial days left */
  'user-menu.action.free-trial_one': "{{count}} jour restant dans l'essai",
  'user-menu.action.free-trial_other': "{{count}} jours restants dans l'essai",
  /** Label for the button showed after trial ended */
  'user-menu.action.free-trial-finished': 'Passer de la version gratuite',
  /** Label for action to invite members to the current sanity project */
  'user-menu.action.invite-members': 'Inviter des membres',
  /** Accessibility label for action to invite members to the current sanity project */
  'user-menu.action.invite-members-aria-label': 'Inviter des membres',
  /** Label for action to manage the current sanity project */
  'user-menu.action.manage-project': 'Gérer le projet',
  /** Accessibility label for the action to manage the current project */
  'user-menu.action.manage-project-aria-label': 'Gérer le projet',
  /** Tooltip helper text when portable text annotation is disabled for empty block*/
  'user-menu.action.portable-text.annotation-disabled_empty-block':
    "Impossible d'appliquer {{name}} à un bloc vide",
  /** Tooltip helper text when portable text annotation is disabled for multiple blocks */
  'user-menu.action.portable-text.annotation-disabled_multiple-blocks':
    "Impossible d'appliquer {{name}} à plusieurs blocs",
  /** Label for action to sign out of the current sanity project */
  'user-menu.action.sign-out': 'Se déconnecter',
  /** Title for appearance section for the current studio (dark / light / system scheme) */
  'user-menu.appearance-title': 'Apparence',
  /** Label for close menu button for user menu */
  'user-menu.close-menu': 'Fermer le menu',
  /** Description for using the "dark theme" in the appearance user menu */
  'user-menu.color-scheme.dark-description': 'Utiliser l’apparence sombre',
  /** Title for using the "dark theme" in the appearance user menu */
  'user-menu.color-scheme.dark-title': 'Sombre',
  /** Description for using the "light theme" in the appearance user menu */
  'user-menu.color-scheme.light-description': 'Utiliser une apparence claire',
  /** Title for using the "light theme" in the appearance user menu */
  'user-menu.color-scheme.light-title': 'Clair',
  /** Description for using "system apparence" in the appearance user menu */
  'user-menu.color-scheme.system-description': 'Utiliser l’apparence du système',
  /** Title for using system apparence in the appearance user menu */
  'user-menu.color-scheme.system-title': 'Système',
  /** Title for locale section for the current studio */
  'user-menu.locale-title': 'Langue',
  /** Label for tooltip to show which provider the currently logged in user is using */
  'user-menu.login-provider': 'Connecté avec {{providerTitle}}',
  /** Label for open menu button for user menu */
  'user-menu.open-menu': 'Ouvrir le menu',

  /** Placeholder of every search field that filters variant definitions: the Variants overview and the variant creation form's picker */
  'variants.definitions.search.placeholder': 'Rechercher des définitions de variantes…',
  /** In a list of variant definitions, the heading above the ones the document has a version in, with how many */
  'variants.definitions.section.of-document': undefined, // 'Variants of this document ({{count}})'
  /** In a list of variant definitions, the heading above the ones the document has no version in yet */
  'variants.definitions.section.other': 'Autres variantes',

  /** Label for other users' agent bundle versions */
  'version.agent-bundle.agent-changes': "Modifications de l'agent",
  /** Label for the current user's agent bundle versions */
  'version.agent-bundle.proposed-changes': 'Modifications proposées',

  /**
   * Label for action to add a workspace (currently a developer-oriented action, as this will
   * lead to the documentation on workspace configuration)
   */
  'workspaces.action.add-workspace': 'Ajouter un espace de travail',
  /**
   * Label for action to choose a different workspace, in the case where you are not logged in,
   * have selected a workspace, and are faced with the authentication options for the selected
   * workspace. In other words, label for the action shown when you have reconsidered which
   * workspace to authenticate in.
   */
  'workspaces.action.choose-another-workspace': 'Choisissez un autre espace de travail',
  /** Label for title to switch workspace before workspaces are listed */
  'workspaces.action.switch-workspace': "Changer d'espace de travail",
  /** Label for heading that indicates that you can choose your workspace */
  'workspaces.choose-your-workspace-label': 'Choisissez votre espace de travail',
  /** Label for the workspace menu */
  'workspaces.select-workspace-aria-label': 'Sélectionnez un espace de travail',
  /** Button label for opening the workspace switcher */
  'workspaces.select-workspace-label': 'Sélectionnez un espace de travail',
  /** Tooltip for the workspace menu */
  'workspaces.select-workspace-tooltip': "Sélectionner l'espace de travail",
  /** Title for Workplaces dropdown menu */
  'workspaces.title': 'Espaces de travail',
})
