import {removeUndefinedLocaleResources} from 'sanity'

export default removeUndefinedLocaleResources({
  /** "Configuration issue" header */
  'about-dialog.configuration-issue.header': 'Se detectó un problema de configuración',
  /** Message shown if sanity.cli.ts is missing deployment.appId */
  'about-dialog.configuration-issue.missing-appid':
    'Las actualizaciones automáticas están habilitadas, pero no se configuró <code>deployment.appId</code> en <code>sanity.cli.ts</code>. Este Studio se está actualizando contra el canal <strong>latest</strong>.',
  /** "View documentation" link for auto-updating studios */
  'about-dialog.configuration-issue.missing-appid.view-documentation': 'Ver documentación',
  /** "Disabled" status for auto-updates in About-dialog */
  'about-dialog.version-info.auto-updates.disabled': 'Deshabilitado',
  /** "Enabled" status for auto-updates in About-dialog */
  'about-dialog.version-info.auto-updates.enabled': 'Habilitado',
  /** @deprecated "Auto Updates" status header in About-dialog */
  'about-dialog.version-info.auto-updates.header': 'Actualizaciones automáticas',
  /** "How to enable" next to Disabled state for Auto updates in version info dialog */
  'about-dialog.version-info.auto-updates.how-to-enable': 'Cómo habilitar',
  /** "Manage version" link text */
  'about-dialog.version-info.auto-updates.manage-version': 'Gestionar versión',
  /** Text displayed on the "Copy to clipboard"-button after clicked */
  'about-dialog.version-info.copy-to-clipboard-button.copied-text':
    'Copiado al portapapeles. ¡Feliz pegado!',
  /** "Copy to Clipboard" button text for copying version details from About-dialog */
  'about-dialog.version-info.copy-to-clipboard-button.text': 'Copiar al portapapeles',
  /** "Current version" header in version info dialog  */
  'about-dialog.version-info.current-version.header': 'Versión actual',
  /** Deprecation warning in About-dialog: the running (or pinned) version is deprecated */
  'about-dialog.version-info.deprecated.current':
    'La v{{version}} está obsoleta y ya no debería usarse.',
  /** Deprecation warning in About-dialog: header */
  'about-dialog.version-info.deprecated.header': 'Versión obsoleta',
  /** Deprecation warning in About-dialog: what to do when the studio is auto-updating but pinned to the deprecated version */
  'about-dialog.version-info.deprecated.next-step.pinned':
    'Este Studio está fijado a una versión obsoleta. Elige una versión diferente en Manage.',
  /** Deprecation warning in About-dialog: what to do when the studio is not auto-updating */
  'about-dialog.version-info.deprecated.next-step.upgrade':
    'Actualiza el paquete sanity a una versión más reciente y vuelve a desplegar el Studio.',
  /** Deprecation warning in About-dialog: link to the upgrade guide for studios that are not auto-updating */
  'about-dialog.version-info.deprecated.next-step.upgrade.learn-how': 'Aprende cómo actualizar',
  /** Deprecation warning in About-dialog: the reason given when the version was deprecated */
  'about-dialog.version-info.deprecated.reason': 'Motivo: {{reason}}',
  /** @deprecated "How to upgrade" link text */
  'about-dialog.version-info.how-to-upgrade': 'Cómo actualizar',
  /** "Latest version" header in version info dialog */
  'about-dialog.version-info.latest-version.header': 'Última versión',
  /** Info text when auto updates is enabled and a new version is available */
  'about-dialog.version-info.new-auto-update-version-available': 'Nueva versión disponible',
  /** "New version" header in version info dialog - Note that this is not necessary a *higher* version compared to current:
   *  It's a new version configured for auto updates which in some cases could even be a version below current  */
  'about-dialog.version-info.new-version.text': 'Nueva versión',
  /** "Reload"-button when auto updates is enabled and a new version is available */
  'about-dialog.version-info.reload': 'Recargar',
  /** "Reload to update"-tooltip when auto updates is enabled and a new version is available */
  'about-dialog.version-info.reload-to-update': 'Recargar Studio para actualizar',
  /** "Deprecated" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.deprecated': 'Obsoleta',
  /** "Development" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.development': 'Desarrollo',
  /** "New version available" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.new-version-available': 'Nueva versión disponible',
  /** "Prerelease" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.prerelease': 'Pre-lanzamiento',
  /** "Up to date" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.up-to-date': 'Actualizado',
  /** @deprecated "Up to date" status in About-dialog */
  'about-dialog.version-info.up-to-date': 'Actualizado',
  /** "Upgrade"-button text */
  'about-dialog.version-info.update-button.text': 'Actualizar',
  /** "Upgrade"-button tooltip text */
  'about-dialog.version-info.update-button.tooltip': 'Aprender cómo actualizar Sanity Studio',
  /** "User agent" header in About-dialog */
  'about-dialog.version-info.user-agent.header': 'Agente de usuario',
  /** "View on GitHub" link from version info dialog */
  'about-dialog.version-info.view-on-github': 'Ver en GitHub',

  /** The text used in the tooltip shown in the dialog close button */
  'announcement.dialog.close': 'Cerrar',
  /** Aria label to be used in the dialog close button */
  'announcement.dialog.close-label': 'Cerrar diálogo',
  /**Text to be used in the tooltip in the button in the studio announcement card */
  'announcement.floating-button.dismiss': 'Cerrar',
  /**Aria label to be used in the floating button in the studio announcement card, to dismiss the card */
  'announcement.floating-button.dismiss-label': 'Descartar anuncios',
  /**Aria label to be used in the floating button in the studio announcement card */
  'announcement.floating-button.open-label': 'Abrir anuncios',

  /** Menu item for deleting the asset */
  'asset-source.asset-list.menu.delete': 'Eliminar',
  /** Menu item for showing where a particular asset is used */
  'asset-source.asset-list.menu.show-usage': 'Mostrar uso',
  /** Header in usage dialog for file assets */
  'asset-source.asset-usage-dialog.header_file': 'Documentos que utilizan el archivo',
  /** Header in usage dialog for image assets */
  'asset-source.asset-usage-dialog.header_image': 'Documentos que utilizan la imagen',
  /** Text shown in usage dialog when loading documents using the selected asset */
  'asset-source.asset-usage-dialog.loading': 'Cargando…',
  /** Browse button text */
  'asset-source.browse-button.text': 'Seleccionar',
  /** Text for cancel action in delete-asset dialog */
  'asset-source.delete-dialog.action.cancel': 'Cancelar',
  /** Text for "confirm delete" action in delete-asset dialog */
  'asset-source.delete-dialog.action.delete': 'Eliminar',
  /** Dialog header for delete-asset dialog when deleting a file */
  'asset-source.delete-dialog.header_file': 'Eliminar archivo',
  /** Dialog header for delete-asset dialog when deleting an image */
  'asset-source.delete-dialog.header_image': 'Eliminar imagen',
  /** Text shown in delete dialog when loading documents using the selected asset */
  'asset-source.delete-dialog.loading': 'Cargando…',
  /** Message confirming to delete *named* file */
  'asset-source.delete-dialog.usage-list.confirm-delete-file_named':
    'Está a punto de eliminar el archivo <strong>{{filename}}}</strong> y sus metadatos. ¿Está seguro?',
  /** Message confirming to delete *unnamed* file */
  'asset-source.delete-dialog.usage-list.confirm-delete-file_unnamed':
    'Está a punto de eliminar el archivo y sus metadatos. ¿Está seguro?',
  /** Message confirming to delete *named* image */
  'asset-source.delete-dialog.usage-list.confirm-delete-image_named':
    'Estás a punto de eliminar la imagen <strong>{{filename}}</strong> y sus metadatos. ¿Estás seguro?',
  /** Message confirming to delete *unnamed* image */
  'asset-source.delete-dialog.usage-list.confirm-delete-image_unnamed':
    'Estás a punto de eliminar la imagen y sus metadatos. ¿Estás seguro?',
  /** Alt text showing on image preview in delete asset dialog  */
  'asset-source.delete-dialog.usage-list.image-preview-alt': 'Vista previa de la imagen',
  /** Warning message showing when *named* file can't be deleted because it is in use */
  'asset-source.delete-dialog.usage-list.warning-file-is-in-use_named':
    '{{filename}} no se puede eliminar porque está en uso. Para eliminar este archivo, primero necesita quitar todos los usos del mismo.',
  /** Warning message showing when *unnamed* file can't be deleted because it is in use */
  'asset-source.delete-dialog.usage-list.warning-file-is-in-use_unnamed':
    'Este archivo no se puede eliminar porque está en uso. Para eliminarlo, primero necesita quitar todos los usos del mismo.',
  /** Warning message showing when *named* image can't be deleted because it is in use */
  'asset-source.delete-dialog.usage-list.warning-image-is-in-use_named':
    '{{filename}} no se puede eliminar porque está en uso. Para eliminar esta imagen, primero necesita quitar todos los usos de la misma.',
  /** Warning message showing when *unnamed* image can't be deleted because it is in use */
  'asset-source.delete-dialog.usage-list.warning-image-is-in-use_unnamed':
    'Esta imagen no se puede eliminar porque está en uso. Para eliminarla, primero necesita quitar todos los usos de la misma.',
  /** Text shown when the list of assets only include a specific set of types */
  'asset-source.dialog.accept-message':
    'Mostrando solo tipos de archivo aceptados: <strong>{{acceptTypes}}</strong>',
  /** Select asset dialog cancel-button */
  'asset-source.dialog.button.cancel': 'Cancelar',
  /** Select asset dialog select-button */
  'asset-source.dialog.button.select': 'Seleccionar',
  /** Fallback title of the select asset dialog for files, when the input provides none */
  'asset-source.dialog.default-title_file': 'Seleccionar archivo',
  /** Fallback title of the select asset dialog for images, when the input provides none */
  'asset-source.dialog.default-title_image': 'Seleccionar imagen',
  /** Fallback title of the select asset dialog for videos, when the input provides none */
  'asset-source.dialog.default-title_video': 'Seleccionar vídeo',
  /** Keys shared between both image asset source and file asset source */
  /** Insert asset error */
  'asset-source.dialog.insert-asset-error':
    'Error al insertar el activo. Consulta la consola para más información.',
  /** Toast title shown when the list of assets failed to load */
  'asset-source.dialog.load-error': 'Error al cargar los recursos',
  /** Select asset dialog load more items */
  'asset-source.dialog.load-more': 'Cargar más',
  /** Text shown when selecting a file but there's no files to select from
   * @deprecated no longer in use
   */
  'asset-source.dialog.no-assets_file': 'No hay archivos',
  /** Text shown when selecting an image but there's no images to select from
   * @deprecated no longer in use
   */
  'asset-source.dialog.no-assets_image': 'No hay imágenes',
  'asset-source.file.asset-list.action.delete.disabled-cannot-delete-current-file':
    'No se puede eliminar el archivo seleccionado actualmente',
  'asset-source.file.asset-list.action.delete.text': 'Eliminar',
  'asset-source.file.asset-list.action.delete.title': 'Eliminar archivo',
  'asset-source.file.asset-list.action.select-file.title': 'Selecciona el archivo {{filename}}',
  'asset-source.file.asset-list.action.show-usage.title': 'Mostrar uso',
  'asset-source.file.asset-list.delete-failed': 'El archivo no pudo ser eliminado',
  'asset-source.file.asset-list.delete-successful': 'El archivo fue eliminado',
  'asset-source.file.asset-list.header.date-added': 'Fecha de añadido',
  /** File asset source */
  'asset-source.file.asset-list.header.filename': 'Nombre del archivo',
  'asset-source.file.asset-list.header.size': 'Tamaño',
  'asset-source.file.asset-list.header.type': 'Tipo',
  /** Text displayed on button or menu invoking the file asset source */
  'asset-source.file.title': 'Archivos subidos',
  'asset-source.image.asset-list.delete-failed': 'La imagen no pudo ser eliminada',
  /** Image asset source */
  'asset-source.image.asset-list.delete-successful': 'La imagen fue eliminada',
  /** Text displayed on button or menu invoking the image asset source */
  'asset-source.image.title': 'Imágenes subidas',
  'asset-source.usage-list.documents-using-file_named_many': undefined, // '{{count}} documents are using file <code>{{filename}}</code>'
  /** Built in asset source usage texts */
  'asset-source.usage-list.documents-using-file_named_one':
    'Un documento está utilizando el archivo <code>{{filename}}</code>',
  'asset-source.usage-list.documents-using-file_named_other':
    '{{count}} documentos están utilizando el archivo <code>{{filename}}</code>',
  /** Text shown in usage dialog for a file asset when there are zero, one or more documents using the *named* file **/
  'asset-source.usage-list.documents-using-file_named_zero':
    'Ningún documento está utilizando el archivo <code>{{filename}}</code>',
  'asset-source.usage-list.documents-using-file_unnamed_many': undefined, // '{{count}} documents are using this file'
  'asset-source.usage-list.documents-using-file_unnamed_one':
    'Un documento está utilizando este archivo',
  'asset-source.usage-list.documents-using-file_unnamed_other':
    '{{count}} documentos están utilizando este archivo',
  /** Text shown in usage dialog for a file asset when there are zero, one or more documents using the *unnamed* file **/
  'asset-source.usage-list.documents-using-file_unnamed_zero':
    'Ningún documento está utilizando este archivo',
  'asset-source.usage-list.documents-using-image_named_many': undefined, // '{{count}} documents are using image <code>{{filename}}</code>'
  'asset-source.usage-list.documents-using-image_named_one':
    'Un documento está utilizando la imagen <code>{{filename}}</code>',
  'asset-source.usage-list.documents-using-image_named_other':
    '{{count}} documentos están utilizando la imagen <code>{{filename}}</code>',
  /** Text shown in usage dialog for an image asset when there are zero, one or more documents using the *named* image **/
  'asset-source.usage-list.documents-using-image_named_zero':
    'Ningún documento está utilizando la imagen <code>{{filename}}</code>',
  'asset-source.usage-list.documents-using-image_unnamed_many': undefined, // '{{count}} documents are using this image'
  'asset-source.usage-list.documents-using-image_unnamed_one':
    'Un documento está utilizando esta imagen',
  'asset-source.usage-list.documents-using-image_unnamed_other':
    '{{count}} documentos están utilizando esta imagen',
  /** Text shown in usage dialog for an image asset when there are zero, one or more documents using the *unnamed* image **/
  'asset-source.usage-list.documents-using-image_unnamed_zero':
    'Ningún documento está utilizando esta imagen',

  /** Common (all) Asset Source texts. Note that all translation keys starting with 'asset-source.' is for the built in asset source. */
  'asset-sources.common.uploader.upload-failed.description':
    'Consulta la consola para más información.',
  'asset-sources.common.uploader.upload-failed.title': 'La carga falló',
  /** Warning shown when an uploaded file already exists in the selected asset source */
  'asset-sources.common.warning.file-already-exist.description':
    'Se está usando el archivo existente encontrado en esta fuente.',
  'asset-sources.common.warning.file-already-exist.title': "El archivo '{{filename}}' ya existe",
  /** Menu Items for Dataset Asset Source (will be replaced with workspace name by default) */
  'asset-sources.dataset.file.title': 'Archivos del espacio de trabajo',
  'asset-sources.dataset.image.title': 'Imágenes del espacio de trabajo',
  /** Accessible label for the button that closes a federated (workbench-brokered) asset source dialog */
  'asset-sources.federated.dialog.close-label': 'Cerrar diálogo',
  /** Error message shown when a federated (workbench-brokered) asset source view fails to load */
  'asset-sources.federated.error.unavailable':
    'No se pudo cargar esta fuente de recursos. Cierra el diálogo e inténtalo de nuevo.',
  /** Error messages for the Media Library Asset Source  */
  'asset-sources.media-library.error.library-could-not-be-resolved':
    'Algo salió mal al intentar resolver la Biblioteca de medios para este proyecto.',
  /** Error message shown when no media library has been provisioned for the current organization */
  'asset-sources.media-library.error.no-media-library-provisioned':
    'No se ha aprovisionado ninguna biblioteca de medios para esta organización.',
  /** Menu Items for Media Library Asset Source */
  'asset-sources.media-library.file.title': 'Biblioteca de medios',
  'asset-sources.media-library.image.title': 'Biblioteca de medios',
  /** Done button text */
  'asset-sources.media-library.open-in-source-dialog.button.done': 'Hecho',
  /** Select new asset button text with target title */
  'asset-sources.media-library.open-in-source-dialog.button.select-new-asset':
    'Seleccionar nuevo activo para “{{targetTitle}}”',
  'asset-sources.media-library.open-in-source-dialog.button.select-new-asset-fallback':
    'Seleccionar nuevo activo',
  /** Title for the open in source dialog */
  'asset-sources.media-library.open-in-source-dialog.title': 'Editar activo',
  /** Fallback title of the Media Library select dialog for files, when the input provides none */
  'asset-sources.media-library.select-dialog.title_file':
    'Seleccionando archivo para {{targetTitle}}',
  /** Fallback title of the Media Library select dialog for images, when the input provides none */
  'asset-sources.media-library.select-dialog.title_image':
    'Seleccionando imagen para {{targetTitle}}',
  /** Fallback title of the Media Library select dialog for videos, when the input provides none */
  'asset-sources.media-library.select-dialog.title_video':
    'Seleccionando vídeo para {{targetTitle}}',
  /** Title for the upload dialog (component mode) */
  'asset-sources.media-library.upload-dialog.title': 'Subir a la Biblioteca de medios',

  /** Banner shown on a document when the selected release has been archived */
  'banners.archived-release-banner.text':
    "La release '<strong>{{title}}</strong>' ha sido archivada.",
  /** Label when a release has been deleted by a different user */
  'banners.deleted-bundle-banner.text':
    "El lanzamiento '<strong>{{title}}</strong>' ha sido eliminado.",

  /** Action message for navigating to next month */
  'calendar.action.go-to-next-month': 'Ir al próximo mes',
  /** Action message for navigating to next year */
  'calendar.action.go-to-next-year': 'Ir al próximo año',
  /** Action message for navigating to previous month */
  'calendar.action.go-to-previous-month': 'Ir al mes anterior',
  /** Action message for navigating to previous year */
  'calendar.action.go-to-previous-year': 'Ir al año anterior',
  'calendar.action.go-to-today': 'Hoy',
  'calendar.action.go-to-today-aria-label': 'Ir a hoy',
  'calendar.action.go-to-tomorrow': 'Mañana',
  'calendar.action.go-to-yesterday': 'Ayer',
  /** Label for switch that controls whether or not to include time in given timestamp */
  'calendar.action.include-time-label': 'Incluir hora',
  /** Action message for selecting the time */
  'calendar.action.select-time': 'Seleccionar hora',
  /** Action message for setting to the current time */
  'calendar.action.set-to-current-time': 'Establecer a la hora actual',
  /** Label for selecting an hour preset. Receives a `time` param as a string on hh:mm format and a `date` param as a Date instance denoting the preset date */
  'calendar.action.set-to-time-preset': '{{time}} en {{date, datetime}}',
  /** Aria label for button to open date picker */
  'calendar.button.aria-label': 'Abrir calendario',
  /** Tooltip content for button to open datetime input */
  'calendar.button.tooltip-text': 'Seleccionar fecha',
  /** Error message displayed in calendar when entered date is not the correct format */
  'calendar.error.must-be-in-format':
    'Debe estar en el formato <Emphasis>{{exampleDate}}</Emphasis>',
  /** Month name for April */
  'calendar.month-names.april': 'Abril',
  /** Month name for August */
  'calendar.month-names.august': 'Agosto',
  /** Month name for December */
  'calendar.month-names.december': 'Diciembre',
  /** Month name for February */
  'calendar.month-names.february': 'Febrero',
  /** Month name for January */
  'calendar.month-names.january': 'Enero',
  /** Month name for July */
  'calendar.month-names.july': 'Julio',
  /** Month name for June */
  'calendar.month-names.june': 'Junio',
  /** Month name for March */
  'calendar.month-names.march': 'Marzo',
  /** Month name for May */
  'calendar.month-names.may': 'Mayo',
  /** Month name for November */
  'calendar.month-names.november': 'Noviembre',
  /** Month name for October */
  'calendar.month-names.october': 'Octubre',
  /** Month name for September */
  'calendar.month-names.september': 'Septiembre',
  /** Short weekday name for Friday */
  'calendar.weekday-names.short.friday': 'Vie',
  /** Short weekday name for Monday */
  'calendar.weekday-names.short.monday': 'Lun',
  /** Short weekday name for Saturdayday */
  'calendar.weekday-names.short.saturday': 'Sáb',
  /** Short weekday name for Sunday */
  'calendar.weekday-names.short.sunday': 'Dom',
  /** Short weekday name for Thursday */
  'calendar.weekday-names.short.thursday': 'Jue',
  /** Short weekday name for Tuesday */
  'calendar.weekday-names.short.tuesday': 'Mar',
  /** Short weekday name for Wednesday */
  'calendar.weekday-names.short.wednesday': 'Mié',

  /** Label for the close button label in Review Changes pane */
  'changes.action.close-label': 'Cerrar revisión de cambios',
  /** Cancel label for revert button prompt action */
  'changes.action.revert-all-cancel': 'Cancelar',
  /** Revert all confirm label for revert button action - used on prompt button + review changes pane */
  'changes.action.revert-all-confirm': 'Revertir todo',
  /** Prompt for reverting all changes in document in Review Changes pane. Includes a count of changes. */
  'changes.action.revert-all-description':
    '¿Estás seguro de que quieres revertir los {{count}} cambios?',
  /** Revert for confirming revert (plural) label for field change action */
  'changes.action.revert-changes-confirm-change_many': undefined, // 'Revert changes'
  /** Prompt for confirming revert change (singular) label for field change action */
  'changes.action.revert-changes-confirm-change_one': 'Revertir cambio',
  /** Revert for confirming revert (plural) label for field change action */
  'changes.action.revert-changes-confirm-change_other': 'Revertir cambios',
  /** Prompt for reverting changes for a field change */
  'changes.action.revert-changes-description': '¿Estás seguro de que quieres revertir los cambios?',
  /** Prompt for reverting changes for a field change */
  'changes.action.revert-changes-description_many': undefined, // 'Are you sure you want to revert the changes?'
  /** Prompt for reverting changes for a group change, eg multiple changes */
  'changes.action.revert-changes-description_one':
    '¿Estás seguro de que quieres revertir el cambio?',
  /** Label for when the action of the change was to set something that was previously empty, eg a field was given a value, an array item was added, an asset was selected or similar */
  'changes.added-label': 'Agregado',
  /** Array diff: An item was added in a given position (`{{position}}`) */
  'changes.array.item-added-in-position': 'Añadido en la posición {{position}}',
  'changes.array.item-moved_down_many': undefined, // 'Moved {{count}} positions down'
  'changes.array.item-moved_down_one': 'Movido {{count}} posición hacia abajo',
  'changes.array.item-moved_down_other': 'Movidas {{count}} posiciones hacia abajo',
  'changes.array.item-moved_up_many': undefined, // 'Moved {{count}} positions up'
  /**
   * Array diff: An item was moved within the array.
   * Receives `{{count}}` representing number of positions it moved.
   * Context is the direction of the move, either `up` or `down`.
   */
  'changes.array.item-moved_up_one': 'Movido {{count}} posición hacia arriba',
  'changes.array.item-moved_up_other': 'Movidas {{count}} posiciones hacia arriba',
  /** Array diff: An item was removed from a given position (`{{position}}`) */
  'changes.array.item-removed-from-position': 'Eliminado de la posición {{position}}',
  /** Accessibility label for the "change bar" shown when there are edits on a field-level */
  'changes.change-bar.aria-label': 'Revisar cambios',
  /** Label for when the action of the change was _not_ an add/remove, eg a text field changed value, an image was changed from one asset to another or similar */
  'changes.changed-label': 'Cambiado',
  /** Label and text for tooltip that indicates the authors of the changes */
  'changes.changes-by-author': 'Cambios por',
  /** Additional text shown in development mode when a diff component crashes during rendering */
  'changes.error-boundary.developer-info':
    'Consulta la consola de desarrollador para más información',
  /** Text shown when a diff component crashes during rendering, triggering the error boundary */
  'changes.error-boundary.title': 'Renderizar los cambios en este campo causó un error',
  'changes.error-description': 'No podemos cargar los cambios para este documento.',
  /** Error title when changes could not be loaded */
  'changes.error-title': 'Algo salió mal',
  /** Error message shown when the value of a field is not the expected one */
  'changes.error.incorrect-type-message':
    'Error de valor: El valor es del tipo "<code>{{actualType}}</code>", se esperaba "<code>{{expectedType}}</code>"',
  /** File diff: Fallback title for the meta info section when there is no original filename to use  */
  'changes.file.meta-info-fallback-title': 'Sin título',
  /** The base-variant mark's tooltip, before the chips naming the base variant and the compared version: "Differs from [Default] [Draft]" */
  'changes.from-base-variant.differs-from': 'Difiere de',
  /** The label displayed to indicate a document's value is different to its base variant. */
  'changes.from-base-variant.label': 'Modificado desde la variante base',
  /** In the comparison view, the field mark's tooltip chip naming the version the field is compared with: "Differs from [Reference]" */
  'changes.from-reference.reference': 'Referencia',
  /** Image diff: Text shown in tooltip when hovering hotspot that has changed in diff view */
  'changes.image.crop-changed': 'Recorte cambiado',
  /** Image diff: Text shown if the previous image asset was deleted (shouldn't theoretically happen) */
  'changes.image.deleted': 'Imagen eliminada',
  /** Image diff: Text shown if the image failed to be loaded when previewing it */
  'changes.image.error-loading-image': 'Error al cargar la imagen',
  /** Image diff: Text shown in tooltip when hovering hotspot that has changed in diff view */
  'changes.image.hotspot-changed': 'Punto focal cambiado',
  /** Image diff: Fallback title for the meta info section when there is no original filename to use  */
  'changes.image.meta-info-fallback-title': 'Sin título',
  /** Image diff: Text shown if no asset has been set for the field (but has metadata changes) */
  'changes.image.no-asset-set': 'Imagen no establecida',
  /** Image diff: Text shown when the from/to state has/had no image */
  'changes.image.no-image-placeholder': '(sin imagen)',
  /** Label for the "from" value in the change inspector */
  'changes.inspector.from-label': 'De',
  /** Label for the "meta" (field path, action etc) information in the change inspector */
  'changes.inspector.meta-label': 'Meta',
  /** Label for the "to" value in the change inspector */
  'changes.inspector.to-label': 'A',
  /** Loading author of change in the differences tooltip in the review changes pane */
  'changes.loading-author': 'Cargando…',
  /** Loading changes in Review Changes Pane */
  'changes.loading-changes': 'Cargando cambios…',
  /** Error message shown when the document revision could not be found */
  'changes.missing-since-document-error':
    'No pudimos encontrar la revisión del documento con id: <code>{{revisionId}}</code> que está intentando comparar. <Break/> Esto probablemente se deba a la política de retención de historial de su plan. <Break/> Por favor, seleccione una entrada <strong>Desde</strong> diferente.',
  /** No Changes description in the Review Changes pane */
  'changes.no-changes-description':
    'Edita el documento o selecciona una versión anterior en la línea de tiempo para ver una lista de cambios en este panel.',
  /** No Changes title in the Review Changes pane */
  'changes.no-changes-title': 'No hay cambios',
  'changes.not-selectable': 'No es posible seleccionar este evento',
  /** Portable Text diff: An annotation was added */
  'changes.portable-text.annotation_added': 'Anotación añadida',
  /** Portable Text diff: An annotation was changed */
  'changes.portable-text.annotation_changed': 'Se cambió la anotación',
  /** Portable Text diff: An annotation was removed */
  'changes.portable-text.annotation_removed': 'Se eliminó la anotación',
  /** Portable Text diff: An annotation was left unchanged */
  'changes.portable-text.annotation_unchanged': 'Anotación sin cambios',
  /** Portable Text diff: A block changed from one style to another (eg `normal` to `h1` or similar) */
  'changes.portable-text.block-style-changed':
    'Se cambió el estilo del bloque de "{{fromStyle}}" a "{{toStyle}}"',
  /** Portable Text diff: Change formatting of text (setting/unsetting marks, eg bold/italic etc) */
  'changes.portable-text.changed-formatting': 'Se cambió el formato',
  /** Portable Text diff: An empty inline object is part of a change */
  'changes.portable-text.empty-inline-object': '{{inlineObjectType}} vacío',
  /** Portable Text diff: An empty object is the result of adding/removing an annotation */
  'changes.portable-text.empty-object-annotation': '{{annotationType}} vacío',
  /** Portable Text diff: Added a block containing no text (eg empty block) */
  'changes.portable-text.empty-text_added': 'Texto vacío añadido',
  /** Portable Text diff: Changed a block that contained no text (eg empty block) */
  'changes.portable-text.empty-text_changed': 'Texto vacío cambiado',
  /** Portable Text diff: Removed a block containing no text (eg empty block) */
  'changes.portable-text.empty-text_removed': 'Texto vacío eliminado',
  /** Portable Text diff: An inline object was added */
  'changes.portable-text.inline-object_added': 'Se agregó objeto en línea',
  /** Portable Text diff: An inline object was changed */
  'changes.portable-text.inline-object_changed': 'Se cambió objeto en línea',
  /** Portable Text diff: An inline object was removed */
  'changes.portable-text.inline-object_removed': 'Se eliminó objeto en línea',
  /** Portable Text diff: An inline object was left unchanged */
  'changes.portable-text.inline-object_unchanged': 'Objeto en línea sin cambios',
  /** Portable Text diff: Added a chunk of text */
  'changes.portable-text.text_added': 'Texto añadido',
  /** Portable Text diff: Removed a chunk of text */
  'changes.portable-text.text_removed': 'Texto eliminado',
  /** Portable Text diff: Annotation has an unknown schema type */
  'changes.portable-text.unknown-annotation-schema-type': 'Tipo de esquema desconocido',
  /** Portable Text diff: Inline object has an unknown schema type */
  'changes.portable-text.unknown-inline-object-schema-type': 'Tipo de esquema desconocido',
  /** Label for when the action of the change was a removal, eg a field was cleared, an array item was removed, an asset was deselected or similar */
  'changes.removed-label': 'Eliminado',
  /** Same Revision Selected description in the Review Changes pane */
  'changes.same-revision-selected-description':
    'Ha seleccionado la misma revisión <strong>desde</strong> y <strong>hasta</strong>, por favor seleccione diferentes revisiones para comparar los cambios entre ellas.',
  /** Same Revision Selected title in the Review Changes pane */
  'changes.same-revision-selected-title': 'Se seleccionó la misma revisión',
  /** Title for the Review Changes pane */
  'changes.title': 'Revisar cambios',
  /** Shown above raw JSON diff for document fields that are not defined in the schema */
  'changes.unknown-schema-field.description':
    'Este campo no está definido en el esquema. Los valores se muestran como JSON.',
  /**The title that will be shown in the badge inside the events when the item is a draft */
  'changes.versions.draft': 'Borrador',

  /** --- Common components --- */
  /** Tooltip text for context menu buttons */
  'common.context-menu-button.tooltip': 'Mostrar más',
  /** Default text for dialog cancel button */
  'common.dialog.cancel-button.text': 'Cancelar',
  /** Default text for dialog confirm button */
  'common.dialog.confirm-button.text': 'Confirmar',
  /** Default text in shared error text */
  'common.error': 'Error',
  /** Default text in shared loader text / spinner lockup */
  'common.loading': 'Cargando',
  /** The description of the reconnecting toast, explaining why documents can't be edited */
  'common.reconnecting.toast.description':
    'Los documentos son de solo lectura hasta que se restablezca la conexión.',
  /** The title of the reconnecting toast */
  'common.reconnecting.toast.title': 'Intentando conectar…',

  /** Tooltip when a variant has more than one condition that is not in the configured list. */
  'conditions.mismatch.multiple':
    'Esta variante usa condiciones que ya no están configuradas. Edita la variante para corregirlo.',
  /** Tooltip when a stored condition key is not in the configured list. */
  'conditions.mismatch.unknown-key':
    'La condición "{{key}}" no está en la lista configurada. Edita la variante para corregirlo.',
  /** Tooltip when a stored condition value is not in the configured list for that key. */
  'conditions.mismatch.unknown-value':
    'El valor "{{value}}" no es válido para "{{key}}". Edita la variante para corregirlo.',

  /** --- Configuration issues --- */
  /** Default label text on configuration issues button */
  'configuration-issues.button.label': 'Problemas de configuración',
  /** Tooltip displayed on configuration issues button */
  'configuration-issues.button.tooltip': 'Se encontraron problemas de configuración',

  /** The name of Content Agent, the product. */
  'content-agent': 'Content Agent',

  /** --- Content Variants open beta feedback --- */
  /** The label and tooltip for the icons that open the Content Variants feedback dialog */
  'content-variants.feedback.action': 'Enviar comentarios a Sanity',
  /** The question in the Content Variants feedback dialog that asks how easy the feature is to use */
  'content-variants.feedback.sentiment-label':
    '¿Qué tan fácil o difícil es crear y gestionar versiones y variantes de documentos?',
  /** The title of the Content Variants feedback dialog */
  'content-variants.feedback.title':
    'Comparte con Sanity tus comentarios sobre versiones y variantes',

  /** The fallback title for an ordering menu item if no localized titles are provided. */
  'default-menu-item.fallback-title': 'Ordenar por {{title}}',

  /** Title for the default ordering/SortOrder if no orderings are provided and the caption field is found */
  'default-orderings.caption': 'Ordenar por Subtítulo',
  /** Title for the default ordering/SortOrder if no orderings are provided and the description field is found */
  'default-orderings.description': 'Ordenar por Descripción',
  /** Title for the default ordering/SortOrder if no orderings are provided and the header field is found */
  'default-orderings.header': 'Ordenar por Encabezado',
  /** Title for the default ordering/SortOrder if no orderings are provided and the heading field is found */
  'default-orderings.heading': 'Ordenar por Título',
  /** Title for the default ordering/SortOrder if no orderings are provided and the label field is found */
  'default-orderings.label': 'Ordenar por Etiqueta',
  /** Title for the default ordering/SortOrder if no orderings are provided and the name field is found */
  'default-orderings.name': 'Ordenar por Nombre',
  /** Title for the default ordering/SortOrder if no orderings are provided and the title field is found */
  'default-orderings.title': 'Ordenar por Título',

  /** Toast shown when the command that registers a self-hosted studio is copied */
  'deploy-studio-command.copied': 'Comando copiado',
  /** Button that copies the command that registers a self-hosted studio */
  'deploy-studio-command.copy': 'Copiar comando',
  /** Toast shown when the command that registers a self-hosted studio fails to copy */
  'deploy-studio-command.copy-failed': 'No se pudo copiar el comando',
  /** Description of the toast shown when the command that registers a self-hosted studio fails to copy */
  'deploy-studio-command.copy-failed.description': 'Selecciona el comando y cópialo tú mismo.',

  /** Menu item that opens Studio diagnostics */
  'diagnostics.menu-item': 'Diagnósticos',

  /** Label for action that closes divergence inspector */
  'divergence.action.close.label': 'Cerrar',
  /** Label for action that marks divergence as resolved */
  'divergence.action.markResolved.label': 'Ignorar',
  /** Label for action that moves inspector to the next divergence in the document */
  'divergence.action.next.label': 'Siguiente',
  /** Label for action that moves inspector to the previous divergence in the document */
  'divergence.action.previous.label': 'Anterior',
  /** Label for action that replaces the node's value in the current version with its latest value in the upstream version */
  'divergence.action.takeFromUpstream.label': 'Copiar desde la base',
  /** Verb to describe the node's value changed */
  'divergence.effect.changed': 'cambiado',
  /** Summary of the change that occurred */
  'divergence.effect.summary': '{{title}} {{effect}} en la versión {{versionName}}',
  /** Description of the position of the current divergence being inspected, compared to the total count of divergences */
  'divergence.pagination': undefined, // '{{position}} of {{count}}'
  /** Label for divergences in multiple nodes */
  'divergence.unresolved-divergence_many': undefined, // '{{count}} unresolved changes in {{versionName}} version'
  /** Label for divergence in a single node */
  'divergence.unresolved-divergence_one': 'Cambio sin resolver en la versión {{versionName}}',
  /** Label for divergences in multiple nodes */
  'divergence.unresolved-divergence_other':
    '{{count}} cambios sin resolver en la versión {{versionName}}',

  /** --- Document inventory --- */
  /** The label for the button that opens the document group inventory */
  'document-group-inventory.action.manage-versions': 'Gestionar versiones',
  /**
   * The label used in the feedback dialog asking how easy the document group inventory is to use
   * @deprecated no longer in use
   */
  'document-group-inventory.feedback.sentiment-label':
    '¿Qué tan fácil o difícil es usar la nueva versión del inventario?',
  /** The question in the version inventory's feedback dialog in a studio without Content Variants */
  'document-group-inventory.feedback.versions-sentiment-label':
    '¿Qué tan fácil o difícil es crear y gestionar versiones de documentos?',
  /** The title of the version inventory's feedback dialog in a studio without Content Variants */
  'document-group-inventory.feedback.versions-title':
    'Comparte con Sanity tus comentarios sobre las versiones',
  /** The label for the input that filters the variants in the document group inventory */
  'document-group-inventory.filter-string.label': 'Filtrar {{subject}}',
  /** The title of the document group inventory panel, in its header */
  'document-group-inventory.panel-title': 'Inventario de documentos',
  /** The document inventory title (singular) */
  'document-group-inventory.title': undefined, // '{{count}} {{subject}}'
  /** The document inventory title (plural) */
  'document-group-inventory.title_many': undefined, // '{{count}} {{subject}}'
  /** The document inventory title (plural) */
  'document-group-inventory.title_one': '{{count}} {{subject}}',
  /** The document inventory title (plural) */
  'document-group-inventory.title_other': '{{count}} {{subject}}',
  /** The label text that indicates an item in the document group inventory is currently being viewed */
  'document-group-inventory.viewing-item-label': 'viendo',

  /** --- Document group --- */
  /** The label given to a document group's base variant */
  'document-group.base-variant': 'Todos los usuarios (Predeterminado)',
  /** The button in the inventory's action bar that clears the selection */
  'document-group.clear-selection': 'Borrar',
  /** The text of the actions that open the variant creation form and confirm the creation */
  'document-group.create-variant': 'Crear variante',
  /**
   * Describes the variant creation form's picker for the version the new variant starts from
   * @deprecated no longer in use
   */
  'document-group.create-variant.base-description': 'Desde qué parte comienza',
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
  'document-group.create-variant.base-option-nearest': 'Versión más cercana',
  /** The text of the button that closes the variant creation form without creating anything */
  'document-group.create-variant.cancel-button.text': 'Cancelar',
  /**
   * The text of the button that creates the variant picked in the variant creation form
   * @deprecated no longer in use: the form's confirm button reads `document-group.create-variant`
   */
  'document-group.create-variant.confirm': 'Crear variante',
  /** The header of the variant creation form. `<DocumentTitle/>` is the title of the document the variant is created for */
  'document-group.create-variant.description': 'Nueva variante de <DocumentTitle/>',
  /** Placeholder of the filter input in the variant creation form's pickers */
  'document-group.create-variant.filter-placeholder': 'Buscar…',
  /** The tooltip of the info button after the "Start from" title in the variant creation form: what the new version copies */
  'document-group.create-variant.form.base-info':
    'Elige una versión para copiar y cambia solo lo que deba ser diferente',
  /** The accessible name of the info button after the "Start from" title in the variant creation form */
  'document-group.create-variant.form.base-info-label': 'Acerca de Empezar desde',
  /** The title of the variant creation form's picker for the version the new variant starts from */
  'document-group.create-variant.form.base-label': 'Empezar desde',
  /** The second line of the Drafts row in the variant creation form's "Add to" picker when the picked variant already has a draft, so Drafts cannot be picked */
  'document-group.create-variant.form.drafts-taken': 'Ya tiene un borrador',
  /** The second line of the Published row in the variant creation form's "Add to" picker (a workspace with drafts off) when the picked variant is already published, so Published cannot be picked */
  'document-group.create-variant.form.published-taken': 'Ya está publicado',
  /** The hint of the variant creation form's picker for the draft or release, shown while nothing is picked */
  'document-group.create-variant.form.target-hint': 'Elige adónde va',
  /** The tooltip of the info button after the "Add to" title in the variant creation form: where the new version goes and when it is published */
  'document-group.create-variant.form.target-info':
    'El borrador o la release a la que se une esta versión',
  /** The accessible name of the info button after the "Add to" title in the variant creation form */
  'document-group.create-variant.form.target-info-label': 'Acerca de Añadir a',
  /** The tooltip of the info button after the "Add to" title in a studio with content releases off */
  'document-group.create-variant.form.target-info-no-releases':
    'El borrador al que se une esta versión',
  /** The tooltip of the info button after the "Add to" title in a studio with drafts off, where the new version is published */
  'document-group.create-variant.form.target-info-published':
    'Publicado, o el release al que se une esta versión',
  /** The tooltip of the info button after the "Add to" title in a studio with drafts and content releases off */
  'document-group.create-variant.form.target-info-published-no-releases':
    'Esta versión está publicada',
  /** The title of the variant creation form's picker for the draft or release to create the variant in */
  'document-group.create-variant.form.target-label': 'Añadir a',
  /** The hint of the variant creation form's picker for the variant definition, shown while nothing is picked */
  'document-group.create-variant.form.variant-hint': 'Elige quién lo ve',
  /** The tooltip of the info button after the "Variant" title in the variant creation form: who sees the new version */
  'document-group.create-variant.form.variant-info':
    'La audiencia a la que va dirigida esta versión',
  /** The accessible name of the info button after the "Variant" title in the variant creation form */
  'document-group.create-variant.form.variant-info-label': 'Acerca de Variante',
  /**
   * Describes the variant creation form's picker for the draft or release to create the variant in
   * @deprecated no longer in use
   */
  'document-group.create-variant.target-description': 'Dónde se encuentra',
  /**
   * The label of the variant creation form's picker for the draft or release to create the variant in
   * @deprecated no longer in use
   */
  'document-group.create-variant.target-label': 'Destino',
  /**
   * Describes the variant creation form's picker for the variant definition to create
   * @deprecated no longer in use
   */
  'document-group.create-variant.variant-description': 'Quién ve esta variante',
  /** The label of the variant creation form's picker for the variant definition to create */
  'document-group.create-variant.variant-label': 'Variante',
  /** The text in the "Cancel" button in the confirm delete dialog that cancels the action */
  'document-group.delete.cancel-button.text': 'Cancelar',
  /** Used in `document-group.delete.cdr-summary.title` */
  'document-group.delete.cdr-summary.document-count_many': undefined, // '{{count}} documents'
  /** Used in `document-group.delete.cdr-summary.title` */
  'document-group.delete.cdr-summary.document-count_one': '1 documento',
  /** Used in `document-group.delete.cdr-summary.title` */
  'document-group.delete.cdr-summary.document-count_other': '{{count}} documentos',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'document-group.delete.cdr-summary.subtitle_many': undefined, // 'Datasets: {{datasets}}'
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'document-group.delete.cdr-summary.subtitle_one': 'Dataset: {{datasets}}',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'document-group.delete.cdr-summary.subtitle_other': 'Datasets: {{datasets}}',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'document-group.delete.cdr-summary.subtitle_unavailable_many': undefined, // 'Unavailable datasets'
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'document-group.delete.cdr-summary.subtitle_unavailable_one': 'Dataset no disponible',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'document-group.delete.cdr-summary.subtitle_unavailable_other': 'Datasets no disponibles',
  /** The text that appears in the title `<summary>` that includes the list of CDRs (plural) */
  'document-group.delete.cdr-summary.title_many': undefined, // '{{documentCount}} in {{count}} datasets'
  /** The text that appears in the title `<summary>` that includes the list of CDRs (singular) */
  'document-group.delete.cdr-summary.title_one': '{{documentCount}} en otro dataset',
  /** The text that appears in the title `<summary>` that includes the list of CDRs (plural) */
  'document-group.delete.cdr-summary.title_other': '{{documentCount}} en {{count}} datasets',
  /** Appears when hovering over the copy button to copy */
  'document-group.delete.cdr-table.copy-id-button.tooltip': 'Copiar ID al portapapeles',
  /** The header for the dataset column in the list of cross-dataset references found */
  'document-group.delete.cdr-table.dataset.label': 'Dataset',
  /** The header for the document ID column in the list of cross-dataset references found */
  'document-group.delete.cdr-table.document-id.label': 'ID de documento',
  /** The toast title when the copy button has been clicked but copying failed */
  'document-group.delete.cdr-table.id-copied-toast.title-failed':
    'Error al copiar el ID del documento',
  /** The header for the project ID column in the list of cross-dataset references found */
  'document-group.delete.cdr-table.project-id.label': 'ID de proyecto',
  /** The label given to the delete action */
  'document-group.delete.confirm-button.text': 'Eliminar',
  /** The message shown after deletion fails */
  'document-group.delete.error.message':
    'Se produjo un error al intentar eliminar este documento. Esto generalmente significa que hay otros documentos que hacen referencia a él.',
  /** Shown if there are references to other documents but the user does not have the permission to see the relevant document IDs */
  'document-group.delete.other-reference-count.title_many': undefined, // '{{count}} other references not shown'
  /** Shown if there are references to other documents but the user does not have the permission to see the relevant document IDs */
  'document-group.delete.other-reference-count.title_one': '1 otra referencia no mostrada',
  /** Shown if there are references to other documents but the user does not have the permission to see the relevant document IDs */
  'document-group.delete.other-reference-count.title_other':
    '{{count}} otras referencias no mostradas',
  /** Text in the tooltip of this component if hovering over the info icon */
  'document-group.delete.other-reference-count.tooltip':
    'No podemos mostrar los metadatos de estas referencias debido a que falta un token de acceso para los datasets relacionados.',
  /** Appears when unable to render a document preview in the referring document list */
  'document-group.delete.preview-item.preview-unavailable.subtitle': 'ID: {{documentId}}',
  /** Appears when unable to render a document preview in the referring document list */
  'document-group.delete.preview-item.preview-unavailable.title': 'Vista previa no disponible',
  /** Tells the user the count of how many other referring documents there are before listing them. (plural) */
  'document-group.delete.referring-document-count.text_many': undefined, // '{{count}} documents refer to “<DocumentTitle/>”'
  /** Tells the user the count of how many other referring documents there are before listing them. (singular) */
  'document-group.delete.referring-document-count.text_one':
    '1 documento hace referencia a "<DocumentTitle/>"',
  /** Tells the user the count of how many other referring documents there are before listing them. (plural) */
  'document-group.delete.referring-document-count.text_other':
    '{{count}} documentos hacen referencia a "<DocumentTitle/>"',
  /** Describes the list of documents that refer to the one trying to be deleted (delete) */
  'document-group.delete.referring-documents-descriptor.text':
    'Es posible que no puedas eliminar "<DocumentTitle/>" porque los siguientes documentos hacen referencia a él:',
  /** Header of the delete dialog. `count` controls pluralization; `subject` is a translated noun (see `document-group.subject.*`) (plural) */
  'document-group.delete.title_many': undefined, // 'Delete {{count}} {{subject}}'
  /** Header of the delete dialog. `count` controls pluralization; `subject` is a translated noun (see `document-group.subject.*`) (singular) */
  'document-group.delete.title_one': 'Eliminar {{count}} {{subject}}',
  /** Header of the delete dialog. `count` controls pluralization; `subject` is a translated noun (see `document-group.subject.*`) (plural) */
  'document-group.delete.title_other': 'Eliminar {{count}} {{subject}}',
  /** The label for the action that clears every selected variant in the document group inventory */
  'document-group.deselect-all': 'Deseleccionar todo',
  /** An audience row in the versions flyout, detail: when the audience was last edited, for one that was never published ("edited 2 hr ago") */
  'document-group.flyout.audience.detail.edited': 'editado {{date}}',
  /** An audience row in the versions flyout, detail: the unscheduled release the audience is waiting in, for one that was never published */
  'document-group.flyout.audience.detail.in-release': 'en {{releaseTitle}}',
  /** An audience row in the versions flyout, detail: how many other releases the audience is in (plural) */
  'document-group.flyout.audience.detail.more-releases_many': undefined, // '+{{count}} releases'
  /** An audience row in the versions flyout, detail: how many other releases the audience is in (singular) */
  'document-group.flyout.audience.detail.more-releases_one': '+{{count}} release',
  /** An audience row in the versions flyout, detail: how many other releases the audience is in (plural) */
  'document-group.flyout.audience.detail.more-releases_other': '+{{count}} releases',
  /** An audience row in the versions flyout, detail: the release the audience is waiting in has no publish time */
  'document-group.flyout.audience.detail.no-date-set': 'sin fecha establecida',
  /** An audience row in the versions flyout, detail: the audience also has a draft, which does not go out with the scheduled release */
  'document-group.flyout.audience.detail.unpublished-edits': 'ediciones sin publicar',
  /** An audience row in the versions flyout, lead: the audience was never published and goes live for the first time when a scheduled release publishes. `date` is the release's publish time */
  'document-group.flyout.audience.lead.first-publish-scheduled':
    'Primera publicación programada {{date}}',
  /** An audience row in the versions flyout, lead: nothing is live for this audience yet */
  'document-group.flyout.audience.lead.not-published-yet': 'Aún no publicado',
  /** An audience row in the versions flyout, lead: published, nothing pending. `date` is a relative time ("3 wk ago") */
  'document-group.flyout.audience.lead.published': 'Publicado {{date}}',
  /** An audience row in the versions flyout, lead: a draft that is not published yet */
  'document-group.flyout.audience.lead.unpublished-edits': 'Ediciones sin publicar',
  /** An audience row in the versions flyout, lead: what is published changes when a scheduled release publishes. `date` is the release's publish time */
  'document-group.flyout.audience.lead.update-scheduled': 'Actualización programada {{date}}',
  /** An audience row in the versions flyout, lead: a published audience has an update in a release with no publish time */
  'document-group.flyout.audience.lead.update-waiting':
    'Actualización en espera en {{releaseTitle}}',
  /** An audience row in the versions flyout, lead: a scheduled release with this audience in it has gone out. `date` is a relative time ("2 hr ago") */
  'document-group.flyout.audience.lead.updated': 'Actualizado {{date}}',
  /** Tooltip and accessible name of the avatars on a row of the versions flyout: one person is editing that audience */
  'document-group.flyout.avatars.one': '{{displayName}} está editando',
  /** Tooltip and accessible name of the avatars on a row of the versions flyout: more than one person is editing that audience. `count` is the number of other people (plural) */
  'document-group.flyout.avatars.other_many': undefined, // '{{displayName}} and {{count}} others are editing'
  /** Tooltip and accessible name of the avatars on a row of the versions flyout: more than one person is editing that audience. `count` is the number of other people (singular) */
  'document-group.flyout.avatars.other_one':
    '{{displayName}} y {{count}} persona más están editando',
  /** Tooltip and accessible name of the avatars on a row of the versions flyout: more than one person is editing that audience. `count` is the number of other people (plural) */
  'document-group.flyout.avatars.other_other':
    '{{displayName}} y {{count}} personas más están editando',
  /** The count at the end of the versions flyout's last row, when the flyout lists only its first audiences: how many it does not show */
  'document-group.flyout.footer.hidden-count': undefined, // '+{{count}}'
  /** The accessible name of that count (plural) */
  'document-group.flyout.footer.hidden-count.aria-label_many': undefined, // '{{count}} more'
  /** The accessible name of that count (singular) */
  'document-group.flyout.footer.hidden-count.aria-label_one': '{{count}} más',
  /** The accessible name of that count (plural) */
  'document-group.flyout.footer.hidden-count.aria-label_other': '{{count}} más',
  /** The last row of the versions flyout on a document list row, when the inventory has more than the flyout shows: opens the document group inventory */
  'document-group.flyout.manage-all-versions': 'Gestionar todas las versiones',
  /** Accessible name of the versions flyout on a document list row */
  'document-group.flyout.title': 'Versiones',
  /** Accessible summary of a search result's or reference preview's status marks, while the document group inventory is enabled (several versions) */
  'document-group.marks.label_many': undefined, // '{{count}} versions'
  /** Accessible summary of a search result's or reference preview's status marks, while the document group inventory is enabled (one version) */
  'document-group.marks.label_one': '{{count}} versión',
  /** Accessible summary of a search result's or reference preview's status marks, while the document group inventory is enabled (several versions) */
  'document-group.marks.label_other': '{{count}} versiones',
  /** The action in the header of a scheduled release's set in the inventory: opens a dialog that unschedules the release */
  'document-group.release.unschedule.action': 'Cancelar programación',
  /** The confirm button of that dialog */
  'document-group.release.unschedule.confirm': 'Cancelar programación del release',
  /** The text of that dialog: unscheduling acts on every document in the release */
  'document-group.release.unschedule.description':
    'Todos los documentos de este release dejan de estar programados, no solo este. Puedes volver a programar el release desde Releases.',
  /** The toast when unscheduling a release from the inventory fails. `title` is the release's title */
  'document-group.release.unschedule.error': 'No se pudo cancelar la programación de {{title}}',
  /** The title of the dialog that unschedules a release from the inventory. `title` is the release's title */
  'document-group.release.unschedule.title': '¿Cancelar la programación de {{title}}?',
  /** The tooltip of that action */
  'document-group.release.unschedule.tooltip':
    'Cancela la programación del release para poder modificar sus versiones',
  /** The action in the header of a scheduled draft's set in the inventory: opens a dialog that pauses its schedule, as Studio calls unscheduling a scheduled draft */
  'document-group.scheduled-draft.pause.action': 'Pausar',
  /** The confirm button of that dialog */
  'document-group.scheduled-draft.pause.confirm': 'Pausar programación',
  /** The text of that dialog: only this document is affected, and the publish date is kept */
  'document-group.scheduled-draft.pause.description':
    'Este documento deja de estar programado. Se conserva su fecha de publicación, por lo que puedes volver a programarlo desde Borradores programados.',
  /** The toast when pausing a scheduled draft from the inventory fails */
  'document-group.scheduled-draft.pause.error': 'No se pudo pausar la publicación programada',
  /** The title of the dialog that pauses a scheduled draft from the inventory */
  'document-group.scheduled-draft.pause.title': '¿Pausar la publicación programada?',
  /** The tooltip of that action */
  'document-group.scheduled-draft.pause.tooltip':
    'Pausa la programación para poder modificar este documento',
  /** The action in the header of a paused scheduled draft's set in the inventory: opens the schedule dialog to schedule it again */
  'document-group.scheduled-draft.schedule.action': 'Programar',
  /** The toast when scheduling a paused scheduled draft from the inventory fails */
  'document-group.scheduled-draft.schedule.error': 'No se pudo programar la publicación',
  /** The tooltip of that action */
  'document-group.scheduled-draft.schedule.tooltip':
    'Programa este documento para que se publique de nuevo',
  /** The tooltip of that action while the version has validation errors, which keep it from being scheduled */
  'document-group.scheduled-draft.schedule.validation-errors':
    'Corrige los errores de validación de esta versión antes de programarla',
  /** The number of variants currently selected in the document group inventory */
  /** Accessible name of a group checkbox in the document group inventory, which selects every version in the group */
  'document-group.select-group': 'Seleccionar todo en {{name}}',
  /** Accessible name of a version's checkbox in the document group inventory */
  'document-group.select-version': 'Seleccionar {{name}}',
  /** Why a version in a scheduled draft (a release of one document) cannot be selected for deletion in the document group inventory */
  'document-group.select.blocked.scheduled-draft':
    'Programada para publicarse · pausa la programación para cambiar esta versión',
  /** The tooltip on the lock of a set header whose scheduled draft is scheduled, so none of its versions can be selected */
  'document-group.select.blocked.scheduled-draft-group':
    'Programadas para publicarse · pausa la programación para cambiar estas versiones',
  /** Why a version in a scheduled release cannot be selected for deletion in the document group inventory */
  'document-group.select.blocked.scheduled-release':
    'Programada · cancela la programación del release para cambiar esta versión',
  /** The tooltip on the lock of a set header whose release is scheduled, so none of its versions can be selected */
  'document-group.select.blocked.scheduled-release-group':
    'Programadas · cancela la programación del release para cambiar estas versiones',
  /**
   * The second line of a set header in the document group inventory when none of its versions can be selected because its release is scheduled. Short, so it fits the narrow panel; the checkbox's tooltip has the full reason
   * @deprecated no longer in use
   */
  'document-group.select.blocked.scheduled-release-note':
    'Programado, por lo que no se puede cambiar',
  /** The number of variants currently selected in the document group inventory */
  'document-group.selected-count': undefined, // '{{count}} selected'
  /** Last line of the document versions popover, counting the versions it does not list (plural) */
  'document-group.status.more_many': undefined, // 'and {{count}} more versions'
  /** Last line of the document versions popover, counting the versions it does not list (singular) */
  'document-group.status.more_one': 'y {{count}} versión más',
  /** Last line of the document versions popover, counting the versions it does not list (plural) */
  'document-group.status.more_other': 'y {{count}} versiones más',
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (plural) */
  'document-group.subject.variant_many': undefined, // 'variants'
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (singular) */
  'document-group.subject.variant_one': 'variante',
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (plural) */
  'document-group.subject.variant_other': 'variantes',
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (plural) */
  'document-group.subject.version_many': undefined, // 'versions'
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (singular) */
  'document-group.subject.version_one': 'versión',
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (plural) */
  'document-group.subject.version_other': 'versiones',
  /** A version that was never published: its status line, with `status` the usual edited text, followed by a note */
  'document-group.version.not-published-yet': '{{status}} · aún no publicada',
  /**
   * The second line of the inventory's ghost row: in Drafts, the open audience has no draft yet, and
   * the first edit in the form creates it
   */
  'document-group.version.pending-draft': 'Aún no creado',
  /** The tooltip on the inventory's ghost row, which says how its draft gets created */
  'document-group.version.pending-draft.tooltip': 'Edita el formulario para crear este borrador',
  /** Accessible name of the avatars on a version row in the document group inventory, naming the people who have that version open (plural) */
  'document-group.version.presence_many': undefined, // '{{names}} have this version open'
  /** Accessible name of the avatars on a version row in the document group inventory, naming the people who have that version open (singular) */
  'document-group.version.presence_one': '{{names}} tiene esta versión abierta',
  /** Accessible name of the avatars on a version row in the document group inventory, naming the people who have that version open (plural) */
  'document-group.version.presence_other': '{{names}} tienen esta versión abierta',
  /** The label text that indicates a version in the document group is served for the selected perspective and variant */
  'document-group.version.served': 'Servida',
  /** The label text that indicates a base version in the document group is served because the selected variant has no version */
  'document-group.version.served-instead': 'Servida en su lugar',
  /** The tooltip for the badges that indicate which version in the document group is served for the selected perspective and variant */
  'document-group.version.served.tooltip':
    'Un visitante que coincida con el perspective seleccionado verá esta versión.',

  /** Label to show in the document footer indicating the creation date of the document */
  'document-status.created': 'Creado {{date}}',
  /** Label to show in the document status indicating the date of the status */
  'document-status.date': '{{date}}',
  /** Label to show in the document footer indicating the last edited date of the document */
  'document-status.edited': 'Editado {{date}}',
  /** Label to show in the document footer status line when a document was last published */
  'document-status.last-published': 'Última publicación',
  /** Label to show in the document footer indicating the document is not published*/
  'document-status.not-published': 'No publicado',
  /** Label to show in the document footer indicating the published date of the document */
  'document-status.published': 'Publicado {{date}}',
  /** Label to show in document versions status for a published (non-live-edit) document */
  'document-status.published-at': 'Publicado {{date}}',
  /** Label to show in the document footer indicating the revision from date of the document */
  'document-status.revision-from': 'Revisión desde <em>{{date}}</em>',
  /** Label to show in the document footer indicating that the revision was not found */
  'document-status.revision-not-found': 'Revisión no encontrada',
  /** Accessible label of the outline diamond on a document list row: the document has no version for the selected variant, so its status marks describe the Default version. `variant` is the variant's title */
  'document-status.variant-mark.no-version':
    'Sin versión {{variant}}, se muestra la predeterminada',
  /** Accessible label of the filled diamond on a document list row: the status marks describe the document's version for the selected variant. `variant` is the variant's title */
  'document-status.variant-mark.version': 'Versión {{variant}}',

  /** Toast description shown when saving changes is taking longer than expected */
  'document-store.slow-commit.description': 'Sus cambios aún se están guardando.',
  /** Toast title shown when saving changes is taking longer than expected */
  'document-store.slow-commit.title': 'El guardado está tardando más de lo esperado',

  /**
   * Toast description shown when a document's initial value could not be
   * resolved. Includes the underlying error message.
   */
  'document.initial-value.error.description':
    'El documento se abrió con un valor vacío. {{errorMessage}}',
  /** Toast title shown when a document's initial value could not be resolved */
  'document.initial-value.error.title': 'No se pudo resolver el valor inicial',
  /** Label to indicate that a document type was not found */
  'document.type.not-found': 'Tipo de documento "{{type}}" no encontrado',

  /** Error message shown when an action cannot be performed */
  'errors.unable-to-perform-action': 'No se puede realizar esta acción',

  /** The value of the <code>_key</code> property must be a unique string. */
  'form.error.duplicate-keys-alert.details.additional-description':
    'El valor de la propiedad <code>_key</code> debe ser una cadena única.',
  /** This usually happens when items are created using an API client, and the <code>_key</code> property of each elements has been generated non-uniquely. */
  'form.error.duplicate-keys-alert.details.description':
    'Esto suele ocurrir cuando los elementos se crean utilizando un cliente de API, y la propiedad <code>_key</code> de cada elemento se ha generado de manera no única.',
  /** Developer info */
  'form.error.duplicate-keys-alert.details.title': 'Información para desarrolladores',
  /** Generate unique keys */
  'form.error.duplicate-keys-alert.generate-button.text': 'Generar claves únicas',
  /** Several items in this list share the same identifier (key). Every item must have an unique identifier. */
  'form.error.duplicate-keys-alert.summary':
    'Varios elementos en esta lista comparten el mismo identificador (clave). Cada elemento debe tener un identificador único.',
  /** Non-unique keys */
  'form.error.duplicate-keys-alert.title': 'Claves no únicas',
  /** Error text shown when a field with a given name cannot be found in the schema or is conditionally hidden but explicitly told to render  */
  'form.error.field-not-found':
    'Campo "{{fieldName}}" no encontrado entre los miembros – verifique que esté definido en el esquema y que no haya sido ocultado condicionalmente.',
  /** Add missing keys */
  'form.error.missing-keys-alert.add-button.text': 'Añadir claves faltantes',
  /** The value of the <code>_key</code> property must be a unique string. */
  'form.error.missing-keys-alert.details.additional-description':
    'El valor de la propiedad <code>_key</code> debe ser una cadena única.',
  /** This usually happens when items are created using an API client, and the <code>_key</code> property has not been included. */
  'form.error.missing-keys-alert.details.description':
    'Esto suele ocurrir cuando los elementos se crean utilizando un cliente de API y no se ha incluido la propiedad <code>_key</code>.',
  /** Developer info */
  'form.error.missing-keys-alert.details.title': 'Información para desarrolladores',
  /** Some items in the list are missing their keys. This must be fixed in order to edit the list. */
  'form.error.missing-keys-alert.summary':
    'A algunos elementos de la lista les faltan sus claves. Esto debe corregirse para poder editar la lista.',
  /** Missing keys */
  'form.error.missing-keys-alert.title': 'Claves faltantes',
  /** This usually happens when items are created using an API client, or when a custom input component has added invalid data to the list. */
  'form.error.mixed-array-alert.details.description':
    'Esto suele ocurrir cuando los elementos se crean utilizando un cliente de API, o cuando un componente de entrada personalizado ha agregado datos inválidos a la lista.',
  /** Developer info */
  'form.error.mixed-array-alert.details.title': 'Información para desarrolladores',
  /**  Remove non-object values */
  'form.error.mixed-array-alert.remove-button.text': 'Eliminar valores que no son objetos',
  /** Some items in this list are not objects. This must be fixed in order to edit the list. */
  'form.error.mixed-array-alert.summary':
    'Algunos elementos de esta lista no son objetos. Esto debe corregirse para poder editar la lista.',
  /** Invalid list values */
  'form.error.mixed-array-alert.title': 'Valores de lista inválidos',
  /** Error text shown when form is unable to find an array item at a given indexed path */
  'form.error.no-array-item-at-index':
    'No se encontró un elemento de arreglo en el índice <code>{{index}}</code> en la ruta <code>{{path}}</code>',
  /** Error text shown when form is unable to find an array item at a given keyed path */
  'form.error.no-array-item-at-key':
    'No se encontró un elemento de arreglo con `_key` <code>"{{key}}"</code> en la ruta <code>{{path}}</code>',
  /** The title above the error call stack output related to the crash */
  'form.error.unhandled-runtime-error.call-stack.title': 'Pila de llamadas:',
  /** The title above the error component stack provided by React's underlying ErrorBoundary component */
  'form.error.unhandled-runtime-error.component-stack.title': 'Pila de componentes:',
  /** The error message for the unhandled error that crashed the Input component during render */
  'form.error.unhandled-runtime-error.error-message': 'Error: {{message}}',
  /** The title for the error card rendered inside a field in place of a crashing input */
  'form.error.unhandled-runtime-error.title': 'Error de tiempo de ejecución no manejado',
  /** Tooltip / accessible label for the field actions overflow menu button */
  'form.field.actions-menu.title': 'Acciones de campo',
  /** Form field deprecated label */
  'form.field.deprecated-label': 'obsoleto',
  /** Fallback title shown above field if it has no defined title */
  'form.field.untitled-field-label': 'Sin título',
  /** Accessibility label for the icon that indicates the field has a validation error */
  'form.validation.has-error-aria-label': 'Tiene error',
  /** Accessibility label for the icon that indicates the field has validation information */
  'form.validation.has-info-aria-label': 'Tiene información',
  /** Accessibility label for the icon that indicates the field has a validation warning */
  'form.validation.has-warning-aria-label': 'Tiene advertencia',
  'form.validation.summary.errors-count_many': undefined, // '{{count}} errors'
  /** Text shown when summarizing validation information, when the field has one or more errors */
  'form.validation.summary.errors-count_one': '{{count}} error',
  'form.validation.summary.errors-count_other': '{{count}} errores',
  'form.validation.summary.warnings-count_many': undefined, // '{{count}} warnings'
  /** Text shown when summarizing validation information, when the field has one or more warnings */
  'form.validation.summary.warnings-count_one': '{{count}} advertencia',
  'form.validation.summary.warnings-count_other': '{{count}} advertencias',

  'free-trial.tooltip.days-count_many': undefined, // '{{count}} days left in trial'
  /** Tooltip for free trial navbar button indicating remaining days */
  'free-trial.tooltip.days-count_one': '{{count}} día restante en el periodo de prueba',
  'free-trial.tooltip.days-count_other': '{{count}} días restantes en el periodo de prueba',
  /** Tooltip for free trial navbar button, once trial has ended */
  'free-trial.tooltip.trial-finished': 'Actualiza tu proyecto',

  /**
   * Label for "contact sales" call to action
   * These are titles for fallback links in the event the help & resources endpoint isn't able to be fetched
   */
  'help-resources.action.contact-sales': 'Contactar ventas',
  /**
   * Label for "help and support" call to action
   * These are titles for fallback links in the event the help & resources endpoint isn't able to be fetched
   */
  'help-resources.action.help-and-support': 'Ayuda y soporte',
  /**
   * Label for "join our community" call to action
   * These are titles for fallback links in the event the help & resources endpoint isn't able to be fetched
   */
  'help-resources.action.join-our-community': 'Únete a nuestra comunidad',
  /** Information for what the latest sanity version is */
  'help-resources.latest-sanity-version': 'La última versión es {{latestVersion}}',
  /** Text for link to register a studio */
  'help-resources.register-studio': 'Registrar estudio',
  /** Explains the command in the dialog that "Register studio" opens */
  'help-resources.register-studio-dialog.description':
    'Ejecuta este comando desde la carpeta del proyecto del studio. Registra el studio en tu proyecto, lo añade al Dashboard y despliega su esquema.',
  /** Link to the docs from the dialog that "Register studio" opens */
  'help-resources.register-studio-dialog.learn-more':
    'Más información sobre el registro de studios',
  /** Title of the dialog that "Register studio" opens */
  'help-resources.register-studio-dialog.title': 'Registrar este studio',
  /** Name of the sanity studio */
  'help-resources.studio': 'Sanity Studio',
  /** Menu item for registered studios (i.e. copies app id) */
  'help-resources.studio-app-id': 'ID de la aplicación',
  /** Menu item for reloading Studio to update */
  'help-resources.studio-auto-update-now': 'Recargar para actualizar a v{{newVersion}}',
  /** Information for what studio version the current studio is running */
  'help-resources.studio-version': 'Versión de Sanity Studio {{studioVersion}}',
  /** Subtitle for the studio version menu item when the running or pinned version is deprecated */
  'help-resources.studio-version-deprecated': 'v{{version}} está obsoleta',
  /** Title for help and resources menus */
  'help-resources.title': 'Ayuda y recursos',
  /** Label for studio's which are up to date */
  'help-resources.up-to-date': 'Actualizado',
  /** Version text */
  'help-resources.version': 'v{{version}}',

  /** Accessibility label for the close button of the incoming references inspector */
  'incoming-references.close-button-aria-label': 'Cerrar referencias entrantes',
  /**Incoming references inspector title */
  'incoming-references.title': 'Referencias entrantes',

  /** Text for button to cancel an ongoing upload */
  'input.files.common.cancel-upload': 'Cancelar',
  /** Text for menuitem upload button default asset source */
  'input.files.common.upload-placeholder.file-input-button.default-source.badge': 'Predeterminado',
  /** Text for file input button in upload placeholder */
  'input.files.common.upload-placeholder.file-input-button.text': 'Subir',
  /** Uploading <FileName/> */
  'input.files.common.upload-progress': 'Subiendo <FileName/>',
  /** The referenced document cannot be opened, because the URL failed to be resolved */
  'input.reference.document-cannot-be-opened.failed-to-resolve-url':
    'Este documento no se puede abrir (no se puede resolver la URL al Estudio)',

  /** Label for adding item after a specific array item */
  'inputs.array.action.add-after': 'Añadir elemento después',
  /** Label for adding item before a specific array item */
  'inputs.array.action.add-before': 'Añadir elemento antes',
  /** Label for adding array item action when the schema allows for only one schema type */
  'inputs.array.action.add-item': 'Añadir elemento',
  /**
   * Label for adding one array item action when the schema allows for multiple schema types,
   * eg. will prompt the user to select a type once triggered
   */
  'inputs.array.action.add-item-select-type': 'Añadir elemento...',
  /** Label for copying an array item  */
  'inputs.array.action.copy': 'Copiar',
  /** Array drag handle button tooltip */
  'inputs.array.action.drag.tooltip': 'Arrastrar para reordenar',
  /** Label for duplicating an array item  */
  'inputs.array.action.duplicate': 'Duplicar',
  /** Label for editing the item of a specific type, eg "Edit Person" */
  'inputs.array.action.edit': 'Editar {{itemTypeTitle}}',
  /** Tooltip text explaining why adding items is disabled when array max is reached */
  'inputs.array.action.max-reached': 'Se alcanzó el número máximo de elementos',
  /** Label for removing an array item action  */
  'inputs.array.action.remove': 'Eliminar',
  /** Label for removing action when an array item has an error  */
  'inputs.array.action.remove-invalid-item': 'Eliminar',
  /** Label for expanding a collapsed array to show every item */
  'inputs.array.action.show-all-items_many': undefined, // 'Show all {{count}} items'
  /** Label for expanding a collapsed array to show every item */
  'inputs.array.action.show-all-items_one': 'Mostrar 1 elemento',
  /** Label for expanding a collapsed array to show every item */
  'inputs.array.action.show-all-items_other': 'Mostrar los {{count}} elementos',
  /** Label for collapsing an expanded array back to a limited number of items */
  'inputs.array.action.show-fewer-items': 'Mostrar menos elementos',
  /** Label for viewing the item of a specific type, eg "View Person" */
  'inputs.array.action.view': 'Ver {{itemTypeTitle}}',
  /** Error description for the array item tooltip that explains that the current item can still be moved or deleted but not edited since the schema definition is not found */
  'inputs.array.error.can-delete-but-no-edit-description':
    'Todavía puedes mover o eliminar este elemento, pero no se puede editar ya que la definición del esquema para su tipo no se encuentra en ninguna parte.',
  /** Error description for toast when array could not resolve the initial value */
  'inputs.array.error.cannot-resolve-initial-value-description':
    'No se puede resolver el valor inicial para el tipo: {{schemaTypeTitle}}: {{errorMessage}}.',
  /** Error label for toast when array could not resolve the initial value */
  'inputs.array.error.cannot-resolve-initial-value-title':
    'No se puede resolver el valor inicial para el tipo: {{schemaTypeTitle}}: {{errorMessage}}.',
  /** Error label for toast when trying to upload multiple array items of a type that cannot be converted to array */
  'inputs.array.error.cannot-upload-unable-to-convert_many': undefined, // 'The following items can\'t be uploaded because there\'s no known conversion from content types to array item:'
  /** Error label for toast when trying to upload one array item of a type that cannot be converted to array */
  'inputs.array.error.cannot-upload-unable-to-convert_one':
    'El siguiente elemento no se puede subir porque no hay una conversión conocida del tipo de contenido a elemento de array:',
  /** Error label for toast when trying to upload multiple array items of a type that cannot be converted to array */
  'inputs.array.error.cannot-upload-unable-to-convert_other':
    'Los siguientes elementos no se pueden subir porque no hay una conversión conocida de los tipos de contenido a elemento de array:',
  /** Error description for the array item tooltip that explains that the current type item is not valid for the list  */
  'inputs.array.error.current-schema-not-declare-description':
    'El esquema actual no declara elementos de tipo <code>{{typeName}}</code> como válidos para esta lista. Esto podría significar que el tipo ha sido eliminado como un tipo de elemento válido, o que alguien más lo ha agregado a su propio esquema local que aún no está desplegado.',
  /** Error description to show how the item is being represented in the json format */
  'inputs.array.error.json-representation-description': 'Representación JSON de este elemento:',
  /** Error description for the array item tooltip that explains what the error means with more context */
  'inputs.array.error.type-is-incompatible-prompt':
    'Elemento de tipo <code>{{typeName}}</code> no válido para esta lista',
  /** Error title for when an item type within an array input is incompatible, used in the tooltip */
  'inputs.array.error.type-is-incompatible-title': '¿Por qué está sucediendo esto?',
  /** Error label for unexpected errors in the Array Input */
  'inputs.array.error.unexpected-error': 'Error inesperado: {{error}}',
  /** Label for the array insert menu all items filter  */
  'inputs.array.insert-menu.filter.all-items': 'Todos',
  /** Label for when the array insert menu search shows no items */
  'inputs.array.insert-menu.search.no-results': 'No se encontraron elementos',
  /** Placeholder for the array insert menu search field */
  'inputs.array.insert-menu.search.placeholder': 'Buscar',
  /** Tooltip for the array insert menu grid view toggle */
  'inputs.array.insert-menu.toggle-grid-view.tooltip': 'Alternar vista de cuadrícula',
  /** Tooltip for the array insert menu list view toggle */
  'inputs.array.insert-menu.toggle-list-view.tooltip': 'Alternar vista de lista',
  /** Label for when the array input doesn't have any items */
  'inputs.array.no-items-label': 'No hay elementos',
  /** Label for read only array fields */
  'inputs.array.read-only-label': 'Este campo es de solo lectura',
  /** Label for when the array input is resolving the initial value for the item */
  'inputs.array.resolving-initial-value': 'Resolviendo valor inicial…',
  /** Tooltip content when boolean input is disabled */
  'inputs.boolean.disabled': 'Deshabilitado',
  /** Warning label when selected datetime is in the past */
  'inputs.dateTime.past-date-warning': 'Seleccione una fecha en el futuro.',
  /** Placeholder value for datetime input */
  'inputs.datetime.placeholder': 'p. ej. {{example}}',
  /** Acessibility label for button to open file options menu */
  'inputs.file.actions-menu.file-options.aria-label': 'Abrir el menú de opciones de archivo',
  /** Unknown member kind: `{{kind}}` */
  'inputs.file.error.unknown-member-kind': 'Tipo de miembro desconocido: {{kind}}',
  /** The value of this field is not a valid file. Resetting this field will let you choose a new file. */
  'inputs.file.invalid-file-warning.description':
    'El valor de este campo no es un archivo válido. Restablecer este campo te permitirá elegir un nuevo archivo.',
  /** Reset value */
  'inputs.file.invalid-file-warning.reset-button.text': 'Restablecer valor',
  /** Invalid file value */
  'inputs.file.invalid-file-warning.title': 'Valor de archivo no válido',
  /** The upload could not be completed at this time. */
  'inputs.file.upload-failed.description': 'La carga no se pudo completar en este momento.',
  /** Upload failed */
  'inputs.file.upload-failed.title': 'Fallo en la carga',
  /** Private access policy badge label */
  'inputs.files.common.access-policy.private.label': 'Activo privado',
  /** Private access policy badge tooltip */
  'inputs.files.common.access-policy.private.tooltip': 'Acceso CDN limitado a URLs firmadas',
  /** Clear field */
  'inputs.files.common.actions-menu.clear-field.label': 'Limpiar campo',
  /** Copy URL */
  'inputs.files.common.actions-menu.copy-url.label': 'Copiar URL',
  /** Download */
  'inputs.files.common.actions-menu.download.label': 'Descargar',
  /** The URL is copied to the clipboard */
  'inputs.files.common.actions-menu.notification.url-copied':
    'La URL se ha copiado al portapapeles',
  /** Open in source */
  'inputs.files.common.actions-menu.open-in-source.label': 'Abrir en {{sourceName}}',
  /** Replace */
  'inputs.files.common.actions-menu.replace.label': 'Reemplazar',
  /** Upload */
  'inputs.files.common.actions-menu.upload.label': 'Subir',
  /** Drop to upload */
  'inputs.files.common.drop-message.drop-to-upload': 'Suelta para subir',
  /** Drop to upload `{{count}}` files */
  'inputs.files.common.drop-message.drop-to-upload-multi_many': undefined, // 'Drop to upload {{count}} files'
  /** Drop to upload `{{count}}` file */
  'inputs.files.common.drop-message.drop-to-upload-multi_one':
    'Suelta para subir {{count}} archivo',
  /** Drop to upload `{{count}}` files */
  'inputs.files.common.drop-message.drop-to-upload-multi_other':
    'Suelta para subir {{count}} archivos',
  /** Can't upload any of these files here */
  'inputs.files.common.drop-message.drop-to-upload.no-accepted-file-message_many': undefined, // 'Can\'t upload any of these files here'
  /** Can't upload this file here */
  'inputs.files.common.drop-message.drop-to-upload.no-accepted-file-message_one':
    'No se puede subir este archivo aquí',
  /** Can't upload any of these files here */
  'inputs.files.common.drop-message.drop-to-upload.no-accepted-file-message_other':
    'No se pueden subir ninguno de estos archivos aquí',
  /** `{{count}}` files can't be uploaded here */
  'inputs.files.common.drop-message.drop-to-upload.rejected-file-message_many': undefined, // '{{count}} files can\'t be uploaded here'
  /** `{{count}}` file can't be uploaded here */
  'inputs.files.common.drop-message.drop-to-upload.rejected-file-message_one':
    '{{count}} archivo no se puede subir aquí',
  /** `{{count}}` files can't be uploaded here */
  'inputs.files.common.drop-message.drop-to-upload.rejected-file-message_other':
    '{{count}} archivos no se pueden subir aquí',
  'inputs.files.common.placeholder.cannot-upload-some-files_many': undefined, // 'Cannot upload {{count}} files'
  /** Cannot upload `{{count}}` files */
  'inputs.files.common.placeholder.cannot-upload-some-files_one': 'No se puede subir archivo',
  'inputs.files.common.placeholder.cannot-upload-some-files_other':
    'No se pueden subir {{count}} archivos',
  /** Drag or paste type here */
  'inputs.files.common.placeholder.drag-or-paste-to-upload_file': 'Arrastra o pega el archivo aquí',
  /** Drag or paste image here */
  'inputs.files.common.placeholder.drag-or-paste-to-upload_image': 'Arrastra o pega la imagen aquí',
  /** Drop to upload file */
  'inputs.files.common.placeholder.drop-to-upload_file': 'Suelta para subir archivo',
  /** Drop to upload image */
  'inputs.files.common.placeholder.drop-to-upload_image': 'Suelta para subir imagen',
  /** Read only */
  'inputs.files.common.placeholder.read-only': 'Solo lectura',
  /** Select asset source destination for files to upload */
  'inputs.files.common.placeholder.select-asset-source-upload-destination': 'Subir archivos a:',
  /** Can't upload files here */
  'inputs.files.common.placeholder.upload-not-supported': 'No se pueden subir archivos aquí',
  /** Clear upload */
  'inputs.files.common.stale-upload-warning.clear': 'Borrar subida',
  /** An upload has made no progress for at least `{{staleThresholdMinutes}}` minutes and likely got interrupted. You can safely clear the incomplete upload and try uploading again. */
  'inputs.files.common.stale-upload-warning.description':
    'Una subida no ha progresado durante al menos {{staleThresholdMinutes}} minutos y probablemente se interrumpió. Puedes borrar con seguridad la subida incompleta e intentar subir de nuevo.',
  /** Incomplete upload */
  'inputs.files.common.stale-upload-warning.title': 'Subida incompleta',
  /** Select file */
  'inputs.files.select-dialog.title': 'Seleccionar archivo para "{{targetTitle}}"',
  /** Tooltip text for action to crop image */
  'inputs.image.actions-menu.crop-image-tooltip': 'Recortar imagen',
  /** Accessibility label for button to open image edit dialog */
  'inputs.image.actions-menu.edit-details.aria-label': 'Abrir el diálogo de edición de imagen',
  /** Accessibility label for button to open image options menu */
  'inputs.image.actions-menu.options.aria-label': 'Abrir el menú de opciones de imagen',
  /** Cannot upload this file here */
  'inputs.image.drag-overlay.cannot-upload-here': 'No se puede cargar este archivo aquí',
  /** Drop image to upload */
  'inputs.image.drag-overlay.drop-to-upload-image': 'Suelta la imagen para cargar',
  /** This field is read only */
  'inputs.image.drag-overlay.this-field-is-read-only': 'Este campo es de solo lectura',
  /** Image could not be loaded due to possible access restrictions */
  'inputs.image.error.possible-access-restriction':
    'No se pudo cargar la imagen. Esto puede deberse a restricciones de acceso.',
  /** Unknown member kind: `{{kind}}` */
  'inputs.image.error.unknown-member-kind': 'Tipo de miembro desconocido: {{kind}}',
  /** Edit hotspot and crop */
  'inputs.image.hotspot-dialog.title': 'Editar punto de enfoque y recorte',
  /** The value of this field is not a valid image. Resetting this field will let you choose a new image. */
  'inputs.image.invalid-image-warning.description':
    'El valor de este campo no es una imagen válida. Restablecer este campo te permitirá elegir una nueva imagen.',
  /** Reset value */
  'inputs.image.invalid-image-warning.reset-button.text': 'Restablecer valor',
  /** Invalid image value */
  'inputs.image.invalid-image-warning.title': 'Valor de imagen no válido',
  /** Preview of uploaded image */
  'inputs.image.preview-uploaded-image': 'Vista previa de la imagen cargada',
  /** Select image */
  'inputs.image.select-dialog.title': 'Seleccionar imagen para "{{targetTitle}}"',
  /** The upload could not be completed at this time. */
  'inputs.image.upload-error.description': 'La carga no se pudo completar en este momento.',
  /** Upload failed */
  'inputs.image.upload-error.title': 'La carga falló',
  /** Adjust the rectangle to crop image. Adjust the circle to specify the area that should always be visible. */
  'inputs.imagetool.description':
    'Ajusta el rectángulo para recortar la imagen. Ajusta el círculo para especificar el área que siempre debe estar visible.',
  /** Error: `{{errorMessage}}` */
  'inputs.imagetool.load-error': 'Error: {{errorMessage}}',
  /** Hotspot & Crop */
  'inputs.imagetool.title': 'Hotspot & Crop',
  /** Warnings displayed to developers when using the crop/hotspot tool on vector images, notifying them that crops/hotspot are not respected when serving the image in vector format. For the crop/hotspot to apply, images must be served in a raster format such as JPG or PNG, by appending eg `fm=jpg` to the image url, or calling `format('jpg')` if using `@sanity/image-url` */
  'inputs.imagetool.vector-warning.developer-info':
    "El Asset Pipeline no admite hotspot y recorte para formatos vectoriales. Para habilitar hotspot & recorte, exporte esta imagen a cualquiera de los formatos ráster compatibles. Por ejemplo: <code>fm=jpg</code> en la <ImageUrlDocumentationLink>URL de la imagen</ImageUrlDocumentationLink> o llame a <code>.format('png')</code> con <ImageUrlPackageDocumentationLink>@sanity/image-url</ImageUrlPackageDocumentationLink>.",
  /** See developer info */
  'inputs.imagetool.vector-warning.expand-developer-info': 'Ver información para desarrolladores',
  /** Gotcha: Serving vector images with hotspot and crop from the Sanity Image API */
  'inputs.imagetool.vector-warning.title':
    'Advertencia: Es posible que el hotspot y el recorte no se apliquen a esta imagen donde se presenta.',
  /** Convert to `{{targetType}}` */
  'inputs.invalid-value.convert-button.text': 'Convertir a <code>{{targetType}}</code>',
  /** The current value (<code>`{{actualType}}`</code>) */
  'inputs.invalid-value.current-type': 'El valor actual (<code>{{actualType}}</code>)',
  /** The property value is stored as a value type that does not match the expected type. */
  'inputs.invalid-value.description':
    'El valor de la propiedad está almacenado como un tipo de valor que no coincide con el tipo esperado.',
  /** The value of this property must be of type <code>`{{validType}}`</code> according to the schema. */
  'inputs.invalid-value.details.description':
    'El valor de esta propiedad debe ser del tipo <code>{{validType}}</code> según el esquema.',
  /** Only the following types are valid here according to schema: */
  'inputs.invalid-value.details.multi-type-description':
    'Solo los siguientes tipos son válidos aquí según el esquema:',
  /** Mismatching value types typically occur when the schema has recently been changed. */
  'inputs.invalid-value.details.possible-reason':
    'Los tipos de valor que no coinciden suelen ocurrir cuando el esquema ha sido cambiado recientemente.',
  /** Developer info */
  'inputs.invalid-value.details.title': 'Información para desarrolladores',
  /** -- Invalid Value Input -- */
  /** Reset value */
  'inputs.invalid-value.reset-button.text': 'Restablecer valor',
  /** Invalid property value */
  'inputs.invalid-value.title': 'Valor de propiedad inválido',
  /** Title for the "All fields" field group */
  'inputs.object.field-group-tabs.all-fields-title': 'Todos los campos',
  /** Aria label for the "Field groups" select control on smaller screens */
  'inputs.object.field-group-tabs.aria-label': 'Grupos de campos',
  /** Text shown in field group select for a group with error validation */
  'inputs.object.field-group-tabs.validation-error': 'error',
  /** Text shown in field group select for a group with info validation */
  'inputs.object.field-group-tabs.validation-info': 'información',
  /** Text shown in field group select for a group with warning validation */
  'inputs.object.field-group-tabs.validation-warning': 'advertencia',
  /** Read-only field description */
  'inputs.object.unknown-fields.read-only.description':
    'Este campo es <strong>solo lectura</strong> según el esquema del documento y no puede ser eliminado. Si quieres poder eliminar esto en Studio, asegúrate de quitar el campo <code>readOnly</code> del tipo que lo encierra en el esquema.',
  /** Fallback description shown when the unknown reference preview cannot be loaded */
  'inputs.object.unknown-fields.reference.preview.unavailable':
    'No se puede cargar la vista previa de la referencia "{{documentId}}".',
  /** Remove field */
  'inputs.object.unknown-fields.remove-field-button.text': 'Eliminar campo',
  'inputs.object.unknown-fields.warning.description_many': undefined, // 'Encountered {{count}} fields that are not defined in the schema.'
  /** Encountered `{{count}}` fields that are not defined in the schema. */
  'inputs.object.unknown-fields.warning.description_one':
    'Se encontró un campo que no está definido en el esquema.',
  'inputs.object.unknown-fields.warning.description_other':
    'Se encontraron {{count}} campos que no están definidos en el esquema.',
  'inputs.object.unknown-fields.warning.details.description_many': undefined, // 'These fields are not defined in the document’s schema, which could mean that the field definitions have been removed or that someone else has added them to their own local project and have not deployed their changes yet.'
  /** Detailed description of unknown field warning */
  'inputs.object.unknown-fields.warning.details.description_one':
    'Este campo no está definido en el esquema, lo que podría significar que la definición del campo ha sido eliminada o que alguien más lo ha añadido a su propio proyecto local y aún no ha desplegado sus cambios.',
  'inputs.object.unknown-fields.warning.details.description_other':
    'Estos campos no están definidos en el esquema del documento, lo que podría significar que las definiciones de los campos han sido eliminadas o que alguien más los ha añadido a su propio proyecto local y aún no ha desplegado sus cambios.',
  /** Developer info */
  'inputs.object.unknown-fields.warning.details.title': 'Información para desarrolladores',
  'inputs.object.unknown-fields.warning.title_many': undefined, // 'Unknown fields found'
  /** Unknown field found */
  'inputs.object.unknown-fields.warning.title_one': 'Campo desconocido encontrado',
  'inputs.object.unknown-fields.warning.title_other': 'Campos desconocidos encontrados',
  /** Collapse the editor to save screen space  */
  'inputs.portable-text.action.collapse-editor': 'Contraer editor',
  /** Aria label for action to edit an existing annotation */
  'inputs.portable-text.action.edit-annotation-aria-label': 'Editar anotación',
  /** Expand the editor to give more editing space */
  'inputs.portable-text.action.expand-editor': 'Expandir editor',
  /** Label label for action to insert a block of a given type (`{{typeName}}`) */
  'inputs.portable-text.action.insert-block': 'Insertar {{typeName}}',
  /** Accessibility label for action to insert a block of a given type (`{{typeName}}`) */
  'inputs.portable-text.action.insert-block-aria-label': 'Insertar {{typeName}} (bloque)',
  /** Label for action to insert an inline object of a given type (`{{typeName}}`) */
  'inputs.portable-text.action.insert-inline-object': 'Insertar {{typeName}}',
  /** Accessibility label for action to insert an inline object of a given type (`{{typeName}}`) */
  'inputs.portable-text.action.insert-inline-object-aria-label': 'Insertar {{typeName}} (en línea)',
  /** Aria label for action to remove an annotation */
  'inputs.portable-text.action.remove-annotation-aria-label': 'Eliminar anotación',
  /** Label for activate on focus with context of click and not focused */
  'inputs.portable-text.activate-on-focus-message_click': 'Haz clic para activar',
  /** Label for activate on focus with context of click and focused */
  'inputs.portable-text.activate-on-focus-message_click-focused':
    'Haz clic o presiona espacio para activar',
  /** Label for activate on focus with context of tap and not focused */
  'inputs.portable-text.activate-on-focus-message_tap': 'Toca para activar',
  /** Aria label for the annotation object */
  'inputs.portable-text.annotation-aria-label': 'Objeto de anotación',
  /** Title for dialog that allows editing an annotation */
  'inputs.portable-text.annotation-editor.title': 'Editar {{schemaType}}',
  /** Title of the default "link" annotation */
  'inputs.portable-text.annotation.link': 'Enlace',
  /** Aria label for the block object */
  'inputs.portable-text.block.aria-label': 'Objeto de bloque',
  /** Label for action to edit a block item, in the case where it is editable */
  'inputs.portable-text.block.edit': 'Editar',
  /** Accessibility label for the button that opens the actions menu on blocks */
  'inputs.portable-text.block.open-menu-aria-label': 'Abrir menú',
  /** Label for action to open a reference, in the case of block-level reference types */
  'inputs.portable-text.block.open-reference': 'Abrir referencia',
  /** Label for action to remove a block item */
  'inputs.portable-text.block.remove': 'Eliminar',
  /** Label for action to view a block item, in the case where it is read-only and thus cannot be edited */
  'inputs.portable-text.block.view': 'Ver',
  /** Title of the "code" decorator */
  'inputs.portable-text.decorator.code': 'Código',
  /** Title of the "em" (emphasis) decorator */
  'inputs.portable-text.decorator.emphasis': 'Cursiva',
  /** Title of the "strike-through" decorator */
  'inputs.portable-text.decorator.strike-through': 'Tachado',
  /** Title of the "strong" decorator */
  'inputs.portable-text.decorator.strong': 'Negrita',
  /** Title of the "underline" decorator */
  'inputs.portable-text.decorator.underline': 'Subrayado',
  /** Placeholder text for when the editor is empty */
  'inputs.portable-text.empty-placeholder': 'Vacío',
  /** Aria label for the block object */
  'inputs.portable-text.inline-block.aria-label': 'Objeto en línea',
  /** Label for action to edit an inline object item */
  'inputs.portable-text.inline-object.edit': 'Editar objeto',
  /** Aria label for icon for action to edit an inline object item */
  'inputs.portable-text.inline-object.edit-aria-label': 'Editar objeto',
  /** Label for action to remove an inline object item */
  'inputs.portable-text.inline-object.remove': 'Eliminar objeto',
  /** Aria label for icon for action to remove an inline object item */
  'inputs.portable-text.inline-object.remove-aria-label': 'Eliminar objeto',
  /** Disclaimer text shown on invalid Portable Text value, when an action is available to unblock the user, but it is not guaranteed to be safe */
  'inputs.portable-text.invalid-value.action-disclaimer':
    'NOTA: Generalmente es seguro realizar la acción anterior, pero si tienes dudas, ponte en contacto con los responsables de configurar tu estudio.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` has a child with key `{{childKey}}` of type `{{childType}}` which is not allowed by the schema definition */
  'inputs.portable-text.invalid-value.disallowed-child-type.action': 'Eliminar el objeto',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` has a child with key `{{childKey}}` of type `{{childType}}` which is not allowed by the schema definition */
  'inputs.portable-text.invalid-value.disallowed-child-type.description':
    'El hijo con clave {{childKey}} del bloque con clave <code>{{key}}</code> es del tipo <code>{{childType}}</code>, lo cual no está permitido por el esquema.',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` has a type (`{{typeName}}`) that is not an allowed block type for this field */
  'inputs.portable-text.invalid-value.disallowed-type.action': 'Eliminar el bloque',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` has a type (`{{typeName}}`) that is not an allowed block type for this field */
  'inputs.portable-text.invalid-value.disallowed-type.description':
    'El bloque con clave <code>{{key}}</code> es del tipo <code>{{typeName}}</code>, el cual no está permitido por el esquema.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` contains no children */
  'inputs.portable-text.invalid-value.empty-children.action': 'Insertar tramo de texto vacío',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` contains no children */
  'inputs.portable-text.invalid-value.empty-children.description':
    'Bloque de texto con clave <code>{{key}}</code> no tiene tramos de texto.',
  /** Label for the button to ignore invalid values in the Portable Text editor */
  'inputs.portable-text.invalid-value.ignore-button.text': 'Ignorar',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` has a `_type` property that is set to `block`, but the block type defined in schema has a different name (`{{expectedTypeName}}`) */
  'inputs.portable-text.invalid-value.incorrect-block-type.action':
    'Usar tipo <code>{{expectedTypeName}}</code>',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` has a `_type` property that is set to `block`, but the block type defined in schema has a different name (`{{expectedTypeName}}`) */
  'inputs.portable-text.invalid-value.incorrect-block-type.description':
    'El bloque con clave <code>{{key}}</code> tiene un nombre de tipo inválido. Según el esquema, debería ser <code>{{expectedTypeName}}</code>.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` has a span with key `{{childKey}}` that has a missing or invalid `text` property */
  'inputs.portable-text.invalid-value.invalid-span-text.action': 'Establecer valor de texto vacío',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` has a span with key `{{childKey}}` that has a missing or invalid `text` property */
  'inputs.portable-text.invalid-value.invalid-span-text.description':
    'El tramo con clave {{childKey}} del bloque con clave <code>{{key}}</code> tiene una propiedad <code>text</code> faltante o inválida.',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` is missing a `_type` property, but seems to be a block of type `{{expectedTypeName}}` */
  'inputs.portable-text.invalid-value.missing-block-type.action':
    'Usar tipo <code>{{expectedTypeName}}</code>',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` is missing a `_type` property, but seems to be a block of type `{{expectedTypeName}}` */
  'inputs.portable-text.invalid-value.missing-block-type.description':
    'El bloque con clave <code>{{key}}</code> no tiene un nombre de tipo. Según el esquema, debería ser <code>{{expectedTypeName}}</code>.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` has a child at `{{index}}` which is missing `_key` property */
  'inputs.portable-text.invalid-value.missing-child-key.action': 'Asignar clave aleatoria',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` has a child at `{{index}}` which is missing `_key` property */
  'inputs.portable-text.invalid-value.missing-child-key.description':
    'El hijo en el índice <code>{{index}}</code> del bloque con clave <code>{{key}}</code> no tiene la propiedad <code>_key</code>.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` has a child with key `{{childKey}}` which is missing a `_type` property */
  'inputs.portable-text.invalid-value.missing-child-type.action': 'Eliminar el objeto',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` has a child with key `{{childKey}}` which is missing a `_type` property */
  'inputs.portable-text.invalid-value.missing-child-type.description':
    'El hijo con clave {{childKey}} del bloque con clave <code>{{key}}</code> no tiene la propiedad <code>_type</code>.',
  /** Action presented when the Portable Text field value is invalid, when child at `{{index}}` is missing the required `_key` property */
  'inputs.portable-text.invalid-value.missing-key.action': 'Asignar clave aleatoria',
  /** Text explaining that the Portable Text field value is invalid, when child at `{{index}}` is missing the required `_key` property */
  'inputs.portable-text.invalid-value.missing-key.description':
    'El bloque en el índice <code>{{index}}</code> no tiene la propiedad <code>_key</code> requerida.',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` has a missing or invalid `children` property */
  'inputs.portable-text.invalid-value.missing-or-invalid-children.action': 'Eliminar el bloque',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` has a missing or invalid `children` property */
  'inputs.portable-text.invalid-value.missing-or-invalid-children.description':
    'Bloque de texto con clave <code>{{key}}</code> tiene una propiedad `children` inválida o faltante.',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` has a missing or invalid `markDefs` property */
  'inputs.portable-text.invalid-value.missing-or-invalid-markdefs.action': 'Añadir propiedad',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` has a missing or invalid `markDefs` property */
  'inputs.portable-text.invalid-value.missing-or-invalid-markdefs.description':
    'Bloque de texto con clave <code>{{key}}</code> tiene una propiedad `markDefs` inválida o faltante.',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` is missing a `_type` property  */
  'inputs.portable-text.invalid-value.missing-type.action': 'Eliminar el bloque',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` is missing a `_type` property  */
  'inputs.portable-text.invalid-value.missing-type.description':
    'El bloque con clave <code>{{key}}</code> no tiene un nombre de tipo.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` contains a non-object child at index `{{index}}` */
  'inputs.portable-text.invalid-value.non-object-child.action': 'Eliminar el elemento',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` contains a non-object child at index `{{index}}` */
  'inputs.portable-text.invalid-value.non-object-child.description':
    'El hijo en el índice <code>{{index}}</code> del bloque con clave <code>{{key}}</code> no es un objeto.',
  /** Action presented when the Portable Text field value is invalid, when the Portable Text field is not an array, or the array is empty */
  'inputs.portable-text.invalid-value.not-an-array.action': 'Desestablecer el valor',
  /** Text explaining that the Portable Text field value is invalid, when the Portable Text field is not an array, or the array is empty */
  'inputs.portable-text.invalid-value.not-an-array.description':
    'El valor debe ser un arreglo de bloques de Texto Portable o indefinido.',
  /** Action presented when the Portable Text field value is invalid, when child at `{{index}}` is not an object */
  'inputs.portable-text.invalid-value.not-an-object.action': 'Eliminar elemento',
  /** Text explaining that the Portable Text field value is invalid, when child at `{{index}}` is not an object */
  'inputs.portable-text.invalid-value.not-an-object.description':
    'El elemento en <code>{{index}}</code> no es un objeto.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` contains marks (`{{orphanedMarks}}`) that are not supported by the current schema */
  'inputs.portable-text.invalid-value.orphaned-marks.action': 'Eliminar marcas no permitidas',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` contains marks (`{{orphanedMarks}}`) that are not supported by the current schema */
  'inputs.portable-text.invalid-value.orphaned-marks.description':
    'Bloque de texto con clave <code>{{key}}</code> contiene marcas <code>({{orphanedMarks, list}})</code> que no están permitidas por el esquema.',
  /** Title for the alert indicating that the Portable Text field has an invalid value */
  'inputs.portable-text.invalid-value.title': 'Valor de Texto Portable inválido',
  /** Title of "bulleted" list type */
  'inputs.portable-text.list-type.bullet': 'Lista con viñetas',
  /** Title of numbered list type */
  'inputs.portable-text.list-type.number': 'Lista numerada',
  /** Title of the "h1" block style */
  'inputs.portable-text.style.h1': 'Encabezado 1',
  /** Title of the "h2" block style */
  'inputs.portable-text.style.h2': 'Encabezado 2',
  /** Title of the "h3" block style */
  'inputs.portable-text.style.h3': 'Encabezado 3',
  /** Title of the "h4" block style */
  'inputs.portable-text.style.h4': 'Encabezado 4',
  /** Title of the "h5" block style */
  'inputs.portable-text.style.h5': 'Encabezado 5',
  /** Title of the "h6" block style */
  'inputs.portable-text.style.h6': 'Encabezado 6',
  /** Title shown when multiple blocks of varying styles is selected */
  'inputs.portable-text.style.multiple': 'Múltiples',
  /** Title of fallback when no style is given for a block */
  'inputs.portable-text.style.none': 'Sin estilo',
  /** Title of the "normal" block style */
  'inputs.portable-text.style.normal': 'Normal',
  /** Title of the "quote" block style */
  'inputs.portable-text.style.quote': 'Cita',
  /** Label for the table lane that appends a column */
  'inputs.portable-text.table.add-column': 'Agregar columna al final',
  /** Label for the table lane that appends a row */
  'inputs.portable-text.table.add-row': 'Agregar fila al final',
  /** Aria label for a table column's drag/select handle */
  'inputs.portable-text.table.column-handle': 'Controlador de columna',
  /** Label for the trash chip that deletes the selected column */
  'inputs.portable-text.table.delete-column': 'Eliminar columna',
  /** Label for the trash chip that deletes the selected row */
  'inputs.portable-text.table.delete-row': 'Eliminar fila',
  /** Label for the table menu item that deletes the table */
  'inputs.portable-text.table.delete-table': 'Eliminar tabla',
  /** Label for the table menu's header row toggle */
  'inputs.portable-text.table.header-row': 'Fila de encabezado',
  /** Aria label for the dots that insert a row or column at a boundary */
  'inputs.portable-text.table.insert-here': 'Insertar aquí',
  /** Aria label for the table menu button */
  'inputs.portable-text.table.menu-aria-label': 'Opciones de tabla',
  /** Aria label for a table row's drag/select handle */
  'inputs.portable-text.table.row-handle': 'Controlador de fila',
  /** Label for the table menu item that selects the whole table */
  'inputs.portable-text.table.select-table': 'Seleccionar tabla',
  /** Tooltip on text whose annotation type is not defined in the schema */
  'inputs.portable-text.unknown-value.annotation': 'Anotación no definida en el esquema: {{name}}',
  /** Tooltip on a block whose list type is not defined in the schema */
  'inputs.portable-text.unknown-value.list-item':
    'Tipo de lista no definido en el esquema: {{name}}',
  /** Tooltip on text carrying a mark that is not defined in the schema */
  'inputs.portable-text.unknown-value.mark': 'Marca no definida en el esquema: {{name}}',
  /** Tooltip on a block whose style is not defined in the schema */
  'inputs.portable-text.unknown-value.style': 'Estilo no definido en el esquema: {{name}}',
  /** Label for action to clear the current value of the reference field */
  'inputs.reference.action.clear': 'Limpiar',
  /** Label for action to copy the current item (used within arrays) */
  'inputs.reference.action.copy': 'Copiar',
  /** Label for action to create a new document from the reference input */
  'inputs.reference.action.create-new-document': 'Crear nuevo',
  /** Label for action to create a new document from the reference input, when there are multiple templates or document types to choose from */
  'inputs.reference.action.create-new-document-select': 'Crear nuevo…',
  /** Label for action to duplicate the current item to a new item (used within arrays) */
  'inputs.reference.action.duplicate': 'Duplicar',
  /** Label for action that opens the referenced document in a new tab */
  'inputs.reference.action.open-in-new-tab': 'Abrir en una nueva pestaña',
  /** Label for action to remove the reference from an array */
  'inputs.reference.action.remove': 'Eliminar',
  /** Label for action to replace the current value of the field */
  'inputs.reference.action.replace': 'Reemplazar',
  /** Label for action to cancel a previously initiated replace action  */
  'inputs.reference.action.replace-cancel': 'Cancelar reemplazo',
  /** The cross-dataset reference field currently has a reference, but the feature has been disabled since it was created. This explains what can/cannot be done in its current state. */
  'inputs.reference.cross-dataset.feature-disabled-actions':
    'Todavía puedes borrar la referencia existente de este campo, pero no se puede cambiar a un documento diferente mientras la función esté deshabilitada.',
  /** A cross-dataset reference field exists but the feature has been disabled. A <DocumentationLink> component is available. */
  'inputs.reference.cross-dataset.feature-disabled-description':
    'Esta función ha sido deshabilitada. Lee cómo habilitarla en <DocumentationLink>la documentación</DocumentationLink>.',
  /** Title for a warning telling the user that the current project does not have the "cross dataset references" feature */
  'inputs.reference.cross-dataset.feature-unavailable-title':
    'Función no disponible: Referencia entre conjuntos de datos',
  /** The cross-dataset reference points to a document with an invalid type  */
  'inputs.reference.cross-dataset.invalid-type':
    'El documento referenciado es de un tipo inválido ({{typeName}}) <JsonValue/>',
  /** The referenced document will open in a new tab (due to external studio) */
  'inputs.reference.document-opens-in-new-tab': 'Este documento se abrirá en una nueva pestaña',
  /** Error title for when the document is unavailable (for any possible reason) */
  'inputs.reference.error.document-unavailable-title': 'Documento no disponible',
  /** Error title for when the referenced document failed to be loaded */
  'inputs.reference.error.failed-to-load-document-title':
    'Falló la carga del documento referenciado',
  /** Error title for when the reference search returned a document that is not an allowed type for the field */
  'inputs.reference.error.invalid-search-result-type-title':
    'La búsqueda devolvió un tipo que no es válido para esta referencia: "{{returnedType}}"',
  /** Error description for when the document referenced is not one of the types declared as allowed target types in schema */
  'inputs.reference.error.invalid-type-description':
    'El documento referenciado (<code>{{documentId}}</code>) es del tipo <code>{{actualType}}</code>. Según el esquema, los documentos referenciados solo pueden ser del tipo <AllowedTypes />.',
  /** Error title for when the document referenced is not one of the types declared as allowed target types in schema */
  'inputs.reference.error.invalid-type-title': 'Documento de tipo inválido',
  /** Error description for when the user does not have permissions to read the referenced document */
  'inputs.reference.error.missing-read-permissions-description':
    'No se pudo acceder al documento referenciado debido a permisos insuficientes',
  /** Error title for when the user does not have permissions to read the referenced document */
  'inputs.reference.error.missing-read-permissions-title': 'Permisos insuficientes',
  /** Error description for when the current reference value points to a document that does not exist (on weak references) */
  'inputs.reference.error.nonexistent-document-description':
    'El documento referenciado no existe (ID: <code>{{documentId}}</code>). Puedes eliminar la referencia o reemplazarla con otro documento.',
  /** Error title for when the current reference value points to a document that does not exist (on weak references) */
  'inputs.reference.error.nonexistent-document-title': 'No encontrado',
  /** Label for button that clears the reference when it points to a document that does not exist (on weak references) */
  'inputs.reference.error.nonexistent-document.clear-button-label': 'Limpiar',
  /** Error title for when the search for a reference failed. Note that the message sent by the backend may not be localized. */
  'inputs.reference.error.search-failed-title': 'Falló la búsqueda de referencia',
  /** Label for when the GDR points to an invalid type  */
  'inputs.reference.global.invalid-type':
    'El documento referenciado es de un tipo inválido ({{typeName}})',
  /** Alternative text for the image shown in cross-dataset reference input */
  'inputs.reference.image-preview-alt-text': 'Vista previa de la imagen del documento referenciado',
  /** Description for alert shown when a reference in a live-edit document is marked as being weak, the referenced document exists, AND the reference is supposed to be have been strengthened on publish */
  'inputs.reference.incomplete-reference.finalize-action-description':
    '<strong>{{referencedDocument}}</strong> está publicado y esta referencia ahora debe ser finalizada.',
  /** Title for alert shown when a reference in a live-edit document is marked as being weak, the referenced document exists, AND the reference is supposed to be have been strengthened on publish */
  'inputs.reference.incomplete-reference.finalize-action-title': 'Finalizar referencia',
  /** Description for alert shown when a reference in a live-edit document points to a document that exists and has been published, but the reference is still marked as weak */
  'inputs.reference.incomplete-reference.strengthen-action-description':
    '<strong>{{referencedDocument}}</strong> está publicado y esta referencia ahora debe ser convertida a una referencia fuerte.',
  /** Title for alert shown when a reference in a live-edit document points to a document that exists and has been published, but the reference is still marked as weak */
  'inputs.reference.incomplete-reference.strengthen-action-title': 'Convertir a referencia fuerte',
  /** Label for button that triggers the action that strengthen a reference */
  'inputs.reference.incomplete-reference.strengthen-button-label': 'Convertir a referencia fuerte',
  /** Label for button that triggers a retry attempt for reference metadata  */
  'inputs.reference.metadata-error.retry-button-label': 'Reintentar',
  /** Title for alert shown when reference metadata fails to be loaded */
  'inputs.reference.metadata-error.title': 'No se pueden cargar los metadatos de referencia',
  /** Message shown when no documents were found that matched the given search string */
  'inputs.reference.no-results-for-query':
    'No se encontraron resultados para <strong>“{{searchTerm}}”</strong>',
  /** Text for tooltip showing when a document was edited, using relative time (eg "how long ago was it edited?") */
  'inputs.reference.preview.edited-at-time': 'Editado <RelativeTime/>',
  /** Accessibility label for icon indicating that document does _not_ have any unpublished changes */
  'inputs.reference.preview.has-no-unpublished-changes-aria-label': 'Sin ediciones no publicadas',
  /** Accessibility label for icon indicating that document has unpublished changes */
  'inputs.reference.preview.has-unpublished-changes-aria-label': 'Editado',
  /** Accessibility label for icon indicating that document does _not_ have a published version */
  'inputs.reference.preview.is-not-published-aria-label': 'No publicado',
  /** Accessibility label for icon indicating that document has a published version */
  'inputs.reference.preview.is-published-aria-label': 'Publicado',
  /** Text for tooltip indicating that a document has no unpublished edits */
  'inputs.reference.preview.no-unpublished-edits': 'Sin ediciones no publicadas',
  /** Text for tooltip indicating that a document has not yet been published */
  'inputs.reference.preview.not-published': 'No publicado',
  /** Text for tooltip showing when a document was published, using relative time (eg "how long ago was it published?") */
  'inputs.reference.preview.published-at-time': 'Publicado <RelativeTime/>',
  /** The referenced document no longer exist and might have been deleted (for weak references) */
  'inputs.reference.referenced-document-does-not-exist':
    'El documento referenciado ya no existe y podría haber sido eliminado (ID del documento: <code>{{documentId}}</code>).',
  /** The referenced document could not be displayed to the user because of insufficient permissions */
  'inputs.reference.referenced-document-insufficient-permissions':
    'No se pudo acceder al documento referenciado debido a permisos insuficientes',
  /** Label for when the reference input is resolving the initial value for an item */
  'inputs.reference.resolving-initial-value': 'Resolviendo valor inicial…',
  /** Placeholder shown in a reference input with no current value */
  'inputs.reference.search-placeholder': 'Escriba para buscar',
  /** Explanation of the consequences of leaving the reference as strong instead of weak */
  'inputs.reference.strength-mismatch.is-strong-consquences':
    'No será posible eliminar el documento de referencia sin antes eliminar esta referencia o convertirla en débil.',
  /** Description for alert shown when a reference is supposed to be weak, but the actual value is strong */
  'inputs.reference.strength-mismatch.is-strong-description':
    'Esta referencia es <em>fuerte</em>, pero según el esquema actual debería ser <em>débil</em>.',
  /** Explanation of the consequences of leaving the reference as weak instead of strong */
  'inputs.reference.strength-mismatch.is-weak-consquences':
    'Esto hace posible eliminar el documento referenciado sin antes eliminar esta referencia, dejando este campo haciendo referencia a un documento inexistente.',
  /** Description for alert shown when a reference is supposed to be strong, but the actual value is weak */
  'inputs.reference.strength-mismatch.is-weak-description':
    'Esta referencia es <em>débil</em>, pero según el esquema actual debería ser <em>fuerte</em>.',
  /** Label for button that triggers the action that strengthens a reference on strength mismatch */
  'inputs.reference.strength-mismatch.strengthen-button-label': 'Convertir a referencia fuerte',
  /** Title for alert shown when a reference is supposed to be weak/strong, but the actual value is the opposite of what it is supposed to be */
  'inputs.reference.strength-mismatch.title': 'Incongruencia en la fortaleza de la referencia',
  /** Label for button that triggers the action that weakens a reference on strength mismatch */
  'inputs.reference.strength-mismatch.weaken-button-label': 'Convertir a referencia débil',
  /** Label for action to clear the current value of the select field */
  'inputs.select.action.clear': 'Limpiar',
  /** Action message for generating the slug */
  'inputs.slug.action.generate': 'Generar',
  /** Loading message for when the input is actively generating a slug */
  'inputs.slug.action.generating': 'Generando…',
  /** Error message for when the source to generate a slug from is missing */
  'inputs.slug.error.missing-source':
    'Falta la fuente. Verifica la fuente en el tipo {{schemaType}} en el esquema',
  /** Placeholder for an empty tag input */
  'inputs.tags.placeholder': 'Introduce una etiqueta y presiona ENTER…',
  /** Placeholder for an empty tag input on touch devices */
  'inputs.tags.placeholder_touch': 'Introduce una etiqueta…',
  /** Convert to `{{targetType}}` */
  'inputs.untyped-value.convert-button.text': 'Convertir a <code>{{targetType}}</code>',
  /** Encountered an object value without a <code>_type</code> property. */
  'inputs.untyped-value.description':
    'Se encontró un valor de objeto sin la propiedad <code>_type</code>.',
  /** Either remove the <code>name</code> property of the object declaration, or set <code>_type</code> property on items. */
  'inputs.untyped-value.details.description':
    'Elimine la propiedad <code>name</code> de la declaración del objeto, o establezca la propiedad <code>_type</code> en los elementos.',
  /** Current value (<code>object</code>): */
  'inputs.untyped-value.details.json-dump-prefix': 'Valor actual (<code>object</code>):',
  /** The following types are valid here according to schema: */
  'inputs.untyped-value.details.multi-type-description':
    'Los siguientes tipos son válidos aquí según el esquema:',
  /** Developer info */
  'inputs.untyped-value.details.title': 'Información para desarrolladores',
  /** Property value missing <code>_type</code> */
  'inputs.untyped-value.title': 'Falta el valor de la propiedad <code>_type</code>',
  /** Unset value */
  'inputs.untyped-value.unset-item-button.text': 'Desestablecer valor',
  /** Select video */
  'inputs.video.select-dialog.title': 'Seleccionar video para "{{targetTitle}}"',

  /** The fallback explanation if no context is provided */
  'insufficient-permissions-message.not-authorized-explanation':
    'No tienes permiso para acceder a esta característica.',
  /** The explanation when unable to create any document at all */
  'insufficient-permissions-message.not-authorized-explanation_create-any-document':
    'No tienes permiso para crear un documento.',
  /** The explanation when unable to create a particular document */
  'insufficient-permissions-message.not-authorized-explanation_create-document':
    'No tienes permiso para crear este documento.',
  /** The explanation when unable to create a particular type of document */
  'insufficient-permissions-message.not-authorized-explanation_create-document-type':
    'No tienes permiso para crear este tipo de documento.',
  /** The explanation when unable to create a new reference in a document */
  'insufficient-permissions-message.not-authorized-explanation_create-new-reference':
    'No tienes permiso para crear una nueva referencia.',
  /** The explanation when unable to delete a particular document */
  'insufficient-permissions-message.not-authorized-explanation_delete-document':
    'No tienes permiso para eliminar este documento.',
  /** The explanation when unable to delete a schedule on scheduled publishing */
  'insufficient-permissions-message.not-authorized-explanation_delete-schedules':
    'No tienes permiso para eliminar horarios.',
  /** The explanation when unable to discard changes in a particular document */
  'insufficient-permissions-message.not-authorized-explanation_discard-changes':
    'No tienes permiso para descartar cambios en este documento.',
  /** The explanation when unable to duplicate a particular document */
  'insufficient-permissions-message.not-authorized-explanation_duplicate-document':
    'No tienes permiso para duplicar este documento.',
  /** The explanation when unable to edit a schedule on scheduled publishing */
  'insufficient-permissions-message.not-authorized-explanation_edit-schedules':
    'No tienes permiso para editar horarios.',
  /** The explanation when unable to execute a schedule on scheduled publishing */
  'insufficient-permissions-message.not-authorized-explanation_execute-schedules':
    'No tienes permiso para ejecutar horarios.',
  /** The explanation when unable to publish a particular document */
  'insufficient-permissions-message.not-authorized-explanation_publish-document':
    'No tienes permiso para publicar este documento.',
  /** The explanation when unable to unpublish a particular document */
  'insufficient-permissions-message.not-authorized-explanation_unpublish-document':
    'No tienes permiso para despublicar este documento.',
  /** Appears after the not-authorized message. Lists the current roles. */
  'insufficient-permissions-message.roles': 'Tus roles: <Roles/>',
  /** The title for the insufficient permissions message component */
  'insufficient-permissions-message.title': 'Permisos insuficientes',

  /** Body of the logged-out banner shown above the login form for an unknown reason */
  'login.logged-out.generic': 'Tu sesión ya no es válida. Por favor, inicia sesión de nuevo.',
  /** Body of the logged-out banner shown above the login form when the session expired */
  'login.logged-out.session-expired': 'Tu sesión ha expirado. Por favor, inicia sesión de nuevo.',
  /** Title of the banner shown above the login form after the studio logs the user out */
  'login.logged-out.title': 'Has cerrado sesión',
  /** Shown above the authorization server's reason when it refused the sign-in */
  'login.oauth.authorization-failed': 'No se pudo iniciar sesión',
  /** Reference below the reason the sign-in was refused, with the OAuth error code the authorization server returned (eg `invalid_target`) */
  'login.oauth.error-code': 'Código de error: {{code}}',
  /** Shown in place of the authorization server's reason when it refused to sign in to the workspace's project (`invalid_target`) */
  'login.oauth.invalid-target-hint':
    'Esta cuenta no tiene acceso a este proyecto, o el proyecto no permite iniciar sesión a través de este Studio. Inicia sesión con otra cuenta o contacta con el administrador de tu proyecto.',
  /** Button on the login screen of a Studio that signs in with OAuth */
  'login.oauth.sign-in': 'Iniciar sesión con Sanity',
  /** Shown above the reason when the Studio could not start signing in with OAuth */
  'login.oauth.sign-in-failed': 'No se pudo iniciar el proceso de inicio de sesión',
  /** Heading on the login screen of a Studio that signs in with OAuth */
  'login.oauth.title': 'Inicia sesión para continuar',

  /** Unexpected error: `{{error}}` */
  'member-field-error.unexpected-error': 'Error inesperado: {{error}}',

  /** Message shown in the releases and variants menus when the filter matches nothing. `{{filter}}` is the query. */
  'navbar.filter.no-matches': 'Nada coincide con "{{filter}}"',
  /** Default option label when no variant is selected. */
  'navbar.variant.default': 'Predeterminado',
  /** Placeholder for the variant filter input in the dropdown. */
  'navbar.variant.filter-placeholder': 'Buscar definiciones de variantes…',
  /** New audience option label for the menu item dropdown in the variants selection menu. */
  'navbar.variant.menu.new-audience': 'Nueva audiencia',
  /** View all option label for the menu item dropdown in the variants selection menu. */
  'navbar.variant.menu.view-all': 'Ver todas las definiciones de variantes',
  /** Tooltip for the link that opens an audience's page from the variants selection menu. */
  'navbar.variant.menu.view-variant': 'Ver audiencia',
  /** Accessible label for the link that opens an audience's page from the variants selection menu. */
  'navbar.variant.menu.view-variant-aria-label': 'Ver audiencia {{title}}',

  /** Text shown in warning when browser is using HTTP1 to communicate with the Sanity API */
  'network-check.slow-protocol-warning.description':
    'Su navegador está utilizando un protocolo HTTP obsoleto para comunicarse con Sanity. Esto puede resultar en un rendimiento sustancialmente degradado.',
  /** Text for link that takes the user to the Sanity documentation to learn more about the HTTP1 issue */
  'network-check.slow-protocol-warning.learn-more-button.text': 'Aprender más',
  /** Tooltip for the link that takes the user to the Sanity documentation about the HTTP1 issue */
  'network-check.slow-protocol-warning.learn-more-button.tooltip':
    'Abre la documentación de Sanity en una nueva pestaña',
  /** Text for link that takes the user to the Sanity documentation to learn more about the HTTP1 issue */
  'network-check.slow-protocol-warning.snooze-button.text': 'No mostrar de nuevo en esta sesión',
  /** Title text for the warning dialog when browser is using HTTP1 to communicate with the Sanity API */
  'network-check.slow-protocol-warning.title': 'Tienes tus frenos puestos',

  /** Button label for "Create new document" button */
  'new-document.button': 'Crear',
  /**
   * Tooltip message displayed when hovering/activating the "Create new document" action,
   * when there are templates/types available for creation
   */
  'new-document.create-new-document-label': 'Documento nuevo…',
  /** Placeholder for the "filter" input within the new document menu */
  'new-document.filter-placeholder': 'Filtrar',
  /** Loading indicator text within the new document menu */
  'new-document.loading': 'Cargando…',
  /** Accessibility label for the list displaying options in the new document menu */
  'new-document.new-document-aria-label': 'Documento nuevo',
  /** Message for when there are no document type options in the new document menu */
  'new-document.no-document-types-found': 'No se encontraron tipos de documento',
  /**
   * Tooltip message displayed when hovering/activating the "Create new document" action,
   * when there are no templates/types to create from
   */
  'new-document.no-document-types-label': 'No hay tipos de documento',
  /** Message for when no results are found for a specific search query in the new document menu */
  'new-document.no-results': 'No se encontraron resultados para <strong>{{searchQuery}}</strong>',
  /** Aria label for the button that opens the "Create new document" popover/dialog */
  'new-document.open-dialog-aria-label': 'Crear nuevo documento',
  /** Title for "Create new document" dialog */
  'new-document.title': 'Crear nuevo documento',

  /** @deprecated Label for button that will make the browser reload when users' studio version is out-of-date */
  'package-version.new-package-available.reload-button': 'Recargar',
  /** @deprecated Title of the alert for studio users when packages in their studio are out-of-date */
  'package-version.new-package-available.title': 'Sanity Studio se actualizó',

  /** Accessible name and tooltip for the button that clears the selected global perspective */
  'perspective.action.clear': 'Borrar selección',

  /** Label for action to invite members to the current studio project */
  'presence.action.manage-members': 'Gestionar miembros',
  /** Accessibility label for presence menu button */
  'presence.aria-label': 'Quién está aquí',
  /** Message description for when no one else is currently present */
  'presence.no-one-else-description': 'Invita a personas al proyecto para ver su estado en línea.',
  /** Message title for when no one else is currently present */
  'presence.no-one-else-title': 'No hay nadie más aquí',
  /** Message for when a user is not in a document (displayed in the global presence menu) */
  'presence.not-in-a-document': 'No está en un documento',
  /** Tooltip content text for presence menu button */
  'presence.tooltip-content': 'Quién está aquí',
  /** Tooltip text for document previews when one user is editing the document in a release */
  'presence.tooltip.one':
    '{{displayName}} está editando este documento en el release "{{releaseTitle}}" ahora mismo',
  /** Tooltip text for document previews when one user is editing a published or draft document */
  'presence.tooltip.one-without-release':
    '{{displayName}} está editando este documento ahora mismo',
  /** Tooltip text for document previews when multiple users are editing the document */
  'presence.tooltip.other': undefined, // '{{count}} people are editing this document right now'
  /** Release title used in the document preview presence tooltip when the release has no title */
  'presence.tooltip.untitled-release': 'Sin título',

  /** Fallback title shown when a preview does not provide a title */
  'preview.default.title-fallback': 'Sin título',
  /** Fallback preview value for types that have "no value" (eg null, undefined) */
  'preview.fallback.no-value': '(sin valor)',
  /** Alternative text for image being shown while image is being uploaded, in previews */
  'preview.image.file-is-being-uploaded.alt-text': 'La imagen que se está subiendo',

  /** Compact relative time in the past, in days, eg "3 days ago" (plural) */
  'relative-time.compact.days-ago_many': undefined, // '{{count}} days ago'
  /** Compact relative time in the past, in days, eg "3 days ago" (singular) */
  'relative-time.compact.days-ago_one': 'hace {{count}} día',
  /** Compact relative time in the past, in days, eg "3 days ago" (plural) */
  'relative-time.compact.days-ago_other': 'hace {{count}} días',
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
  'relative-time.just-now': 'justo ahora',

  /** Action message to add document to new release */
  'release.action.add-to-new-release': 'Añadir al lanzamiento',
  /** Action message to add document to release */
  'release.action.add-to-release': 'Añadir a {{title}}',
  /** Tooltip message for document that is already added to release */
  'release.action.already-exists-in-release': 'El documento ya existe en el lanzamiento',
  /** Action message for when document is already in release  */
  'release.action.already-in-release': 'Ya está en el lanzamiento {{title}}',
  /** Action message for when you click to view all versions you can copy the current document to */
  'release.action.copy-to': 'Copiar versión a',
  /** Action message for creating new releases */
  'release.action.create-new': 'Nuevo lanzamiento',
  /** Description for toast when version creation failed */
  'release.action.create-version.failure': 'Error al crear la versión',
  /** Action message for deleting a scheduled publish */
  'release.action.delete-schedule': 'Eliminar programación',
  /** Action message for when document is already in release  */
  'release.action.discard-version': 'Descartar versión',
  /** Description for toast when version discarding failed */
  'release.action.discard-version.failure': 'No se pudo descartar la versión',
  /** Tooltip/label for the action that opens the release edit dialog on the detail page */
  'release.action.edit-details': 'Editar detalles',
  /** Action message for editing the schedule of a scheduled publish */
  'release.action.edit-schedule': 'Editar programación',
  /** Action message for when a new release is created off an existing version, draft or published document */
  'release.action.new-release': 'Nuevo lanzamiento',
  /** Explanation provided when releases can't be created because the workspace release limit has been reached */
  'release.action.new-release.limit-reached': undefined, // 'This workspace is limited to {{count}} release'
  'release.action.new-release.limit-reached_many': undefined, // 'This workspace is limited to {{count}} releases'
  'release.action.new-release.limit-reached_other':
    'Este espacio de trabajo está limitado a {{count}} lanzamientos',
  /** Action message for pausing a scheduled draft so it can be edited */
  'release.action.pause-to-edit': 'Pausar para editar',
  /** Tooltip message for not having permissions for creating new releases */
  'release.action.permission.error': 'No tienes permiso para realizar esta acción',
  /** Action message for running a scheduled draft immediately */
  'release.action.publish-now': 'Publicar ahora',
  /** Error message description for when a version is reverted from being unpublished */
  'release.action.revert-unpublish-version.failure.description':
    'Inténtelo de nuevo o compruebe su conexión. El documento se despublicará igualmente cuando se ejecute el lanzamiento.',
  /** Error message title for when a version is reverted from being unpublished */
  'release.action.revert-unpublish-version.failure.title':
    'No se pudo revertir la configuración de despublicar al lanzar.',
  /** Action message description for when a version is reverted from being unpublished */
  'release.action.revert-unpublish-version.success.description': 'Ahora puede editar esta versión.',
  /** Action message title for when a version is reverted from being unpublished */
  'release.action.revert-unpublish-version.success.title':
    'Se revirtió correctamente la configuración de despublicar al lanzar.',
  /** Action message for scheduling a paused draft */
  'release.action.schedule-publish': 'Programar publicación',
  /** Error message for when a version is set to be unpublished */
  'release.action.unpublish-version.failure':
    'No se pudo configurar la versión para que se despublique en el lanzamiento',
  /** Action message for when a version is set to be unpublished successfully */
  'release.action.unpublish-version.success':
    'Se configuró correctamente <strong>{{title}}</strong> para que se despublique en el lanzamiento',
  /** Action message for when the view release is pressed */
  'release.action.view-release': 'Ver lanzamiento',
  /** Action message for when the view scheduled drafts is pressed */
  'release.action.view-scheduled-drafts': 'Ver borradores programados',
  /** Label for banner when release is scheduled */
  'release.banner.scheduled-for-publishing-on': 'Programado para publicarse el {{date}}',
  /** Label for button to show other variants in the document perspective list */
  'release.chip.button.other-variants_many': undefined, // '+{{count}} variants'
  /** Label for button to show other variants in the document perspective list */
  'release.chip.button.other-variants_one': '+{{count}} variante',
  /** Label for button to show other variants in the document perspective list */
  'release.chip.button.other-variants_other': '+{{count}} variantes',
  /** Label for button to show other versions in the document perspective list */
  'release.chip.button.other-versions_many': undefined, // '+{{count}} versions'
  /** Label for button to show other versions in the document perspective list*/
  'release.chip.button.other-versions_one': '+{{count}} versión',
  /** Label for button to show other versions in the document perspective list */
  'release.chip.button.other-versions_other': '+{{count}} versiones',
  /** Label for Draft chip in document header */
  'release.chip.draft': 'Borrador',
  /** Label for Draft chip in global header */
  'release.chip.global.drafts': 'Borradores',
  /** Label for Published chip in document header */
  'release.chip.published': 'Publicado',
  /** Label for tooltip in chip when document is in an archived release */
  'release.chip.tooltip.archived': 'Esta versión está archivada y no se puede editar.',
  /** Label for tooltip in chip with the created date */
  'release.chip.tooltip.created-date': 'Creado {{date}}',
  /** Label for tooltip in draft chip when it's a live edit document */
  'release.chip.tooltip.draft-disabled.live-edit':
    'Este documento está en modo de edición en vivo, los borradores están deshabilitados',
  /** Label for tooltip in chip with the lasted edited date */
  'release.chip.tooltip.edited-date': 'Editado {{date}}',
  /** Label for tooltip in chip when document is intended for a future release that hasn't been scheduled */
  'release.chip.tooltip.intended-for-date': 'Previsto para {{date}}',
  /** Label for tooltip in chip when there is no recent draft edits */
  'release.chip.tooltip.no-edits': 'Sin ediciones',
  /** Label for tooltip in chip when document isn't published */
  'release.chip.tooltip.not-published': 'No publicado',
  'release.chip.tooltip.other-variants_many': undefined, // '{{count}} variants'
  'release.chip.tooltip.other-variants_one': 'Una variante',
  'release.chip.tooltip.other-variants_other': '{{count}} variantes',
  'release.chip.tooltip.other-versions_many': undefined, // '{{count}} additional versions outside of releases'
  'release.chip.tooltip.other-versions_one': 'Una versión adicional fuera de los lanzamientos',
  'release.chip.tooltip.other-versions_other':
    '{{count}} versiones adicionales fuera de los lanzamientos',
  /** Label for tooltip in chip with the published date */
  'release.chip.tooltip.published-date': 'Publicado {{date}}',
  /** Label for tooltip in chip when document is in a release that has been scheduled */
  'release.chip.tooltip.scheduled-for-date': 'Programado para {{date}}',
  /** Label for tooltip in scheduled chip without a known date */
  'release.chip.tooltip.unknown-date': 'Fecha desconocida',
  /** Label for tooltip on deleted release */
  'release.deleted-tooltip': 'Este lanzamiento ha sido eliminado',
  /** Title for copying version to a new release dialog */
  'release.dialog.copy-to-release.title': 'Copiar versión a nuevo lanzamiento',
  /** Title for action create a release */
  'release.dialog.create.confirm': 'Crear versión',
  /** Title for creating releases dialog */
  'release.dialog.create.title': 'Nuevo lanzamiento',
  /** Body text when deleting scheduled draft and draft is already up to date */
  'release.dialog.delete-schedule-draft.body-already-current':
    '¿Eliminar este borrador programado? Tu borrador ya está actualizado.',
  /** Body text when deleting scheduled draft and changes will be saved to draft */
  'release.dialog.delete-schedule-draft.body-will-save-to-draft':
    '¿Eliminar este borrador programado? Tus cambios se guardarán en el borrador.',
  /** Body text when deleting scheduled draft with checkbox shown for user choice */
  'release.dialog.delete-schedule-draft.body-with-choice': '¿Eliminar este borrador programado?',
  /** Confirm button text for deleting a scheduled draft */
  'release.dialog.delete-schedule-draft.confirm': 'Sí, eliminar programación',
  /** Checkbox label for copying scheduled draft to draft before deletion */
  'release.dialog.delete-schedule-draft.copy-checkbox':
    'Conservar mis cambios programados copiándolos al borrador (recomendado)',
  /** Explanation text shown when scheduled draft has different changes than current draft */
  'release.dialog.delete-schedule-draft.different-changes-explanation':
    'Tu borrador programado tiene cambios diferentes a tu borrador actual.',
  /** Header for the dialog confirming deletion of a scheduled draft */
  'release.dialog.delete-schedule-draft.header': 'Eliminar borrador programado',
  /** Explanation text shown when the current draft could not be read */
  'release.dialog.delete-schedule-draft.unresolved-draft-explanation':
    'No se pudo cargar tu borrador actual. Al copiar tus cambios programados, se sobrescribirá.',
  /** Explanation text shown when the scheduled draft could not be read */
  'release.dialog.delete-schedule-draft.unresolved-scheduled-draft-explanation':
    'No se pudo cargar tu borrador programado. Al copiarlo, podrías sobrescribir tu borrador con contenido incorrecto.',
  /** Body text for change schedule dialog */
  'release.dialog.edit-schedule.body':
    'Selecciona una nueva fecha y hora para la publicación programada.',
  /** Confirm button text for change schedule dialog */
  'release.dialog.edit-schedule.confirm': 'Actualizar programación',
  /** Header for change schedule dialog */
  'release.dialog.edit-schedule.header': 'Cambiar programación',
  /** Label for the save action in the edit release dialog */
  'release.dialog.edit.confirm': 'Guardar',
  /** Field label for the release description in the edit release dialog */
  'release.dialog.edit.description-label': 'Descripción',
  /** Title for the edit release dialog */
  'release.dialog.edit.title': 'Editar lanzamiento',
  /** Field label for the release title in the edit release dialog */
  'release.dialog.edit.title-label': 'Título',
  /** Body text for the dialog confirming running a scheduled draft immediately */
  'release.dialog.publish-scheduled-draft.body':
    '¿Estás seguro de que quieres publicar este borrador programado inmediatamente?',
  /** Confirm button text for running a scheduled draft immediately */
  'release.dialog.publish-scheduled-draft.confirm': 'Sí, ejecutar ahora',
  /** Header for the dialog confirming running a scheduled draft immediately */
  'release.dialog.publish-scheduled-draft.header': 'Publicar borrador ahora',
  /** Label for description in tooltip to explain release types */
  'release.dialog.tooltip.description':
    'Esto es solo para planificar, previsualizar e indicar si hay conflictos entre documentos. Establecer una hora aquí no programará tu lanzamiento. Todavía tendrás que ejecutar o programar el lanzamiento cuando todos los documentos estén listos.',
  /** Label for noting that a release time is not final */
  'release.dialog.tooltip.note': 'Siempre puedes cambiarlo más tarde.',
  /** Title for tooltip to explain release time */
  'release.dialog.tooltip.title': 'Hora aproximada del lanzamiento',
  /** The placeholder text when the release doesn't have a description */
  'release.form.placeholder-describe-release': 'Describa el lanzamiento…',
  /** Tooltip for button to hide release visibility */
  'release.layer.hide': 'Ocultar lanzamiento',
  /** Label for the release menu */
  'release.menu.label': 'Menú de lanzamiento',
  /** Menu item label for scheduled drafts */
  'release.menu.scheduled-drafts': 'Ver borradores programados',
  /** Menu item label for scheduled drafts, in the releases menu of a studio with the variants beta */
  'release.menu.scheduled-drafts-variants': 'Ver borradores programados',
  /** Tooltip for the release menu */
  'release.menu.tooltip': 'Acciones',
  /** Menu item label for viewing content releases */
  'release.menu.view-releases': 'Ver lanzamientos de contenido',
  /** Menu item label for viewing content releases, in the releases menu of a studio with the variants beta */
  'release.menu.view-releases-variants': 'Ver lanzamientos de contenido',
  /** Label above a release's title in the navbar perspective chip's tooltip */
  'release.navbar.chip-label.release': 'Lanzamiento',
  /** Label above "Drafts" or "Published" in the navbar perspective chip's tooltip */
  'release.navbar.chip-label.version': 'Versión',
  /** Label for draft perspective in navbar */
  'release.navbar.drafts': 'Borradores',
  /** Placeholder for the releases perspective filter. */
  'release.navbar.filter-placeholder': 'Buscar una versión o lanzamiento',
  /** Placeholder for the perspective filter in a studio with content releases off, where the menu lists no releases. */
  'release.navbar.filter-placeholder-no-releases': 'Buscar versiones…',
  /** Placeholder for the releases perspective filter in a studio with the variants beta. */
  'release.navbar.filter-placeholder-variants': 'Buscar versiones y lanzamientos…',
  /** Accessible name for the chevron that opens the releases menu */
  'release.navbar.open-releases': 'Abrir lanzamientos',
  /** Label for published releases in navbar */
  'release.navbar.published': 'Publicado',
  /** Tooltip for releases navigation in navbar */
  'release.navbar.tooltip': 'Ver programación',
  /** Accessible label for the link that opens a release's page from the global perspective menu */
  'release.navbar.view-release-aria-label': 'Ver el lanzamiento {{title}}',
  /** The placeholder text when the release doesn't have a title */
  'release.placeholder-untitled-release': 'Lanzamiento sin título',
  /** Description for warning that the published schedule time is in the past */
  'release.schedule-dialog.publish-date-in-past-warning': 'Programa para una fecha y hora futuras.',
  /** Label for date picker when scheduling a release */
  'release.schedule-dialog.select-publish-date-label': 'Publicar el',
  /** The toast description that will be shown when the user has a release perspective which is now archived */
  'release.toast.archived-release.description': 'Esta versión ha sido desanclada',
  /** The toast title that will be shown when the user has a release perspective which is now archived */
  'release.toast.archived-release.title': "El lanzamiento '{{title}}' fue archivado",
  /** The toast title that will be shown the creating a release fails */
  'release.toast.create-release-error.title': 'Error al crear el lanzamiento',
  /** Error toast for deleting a scheduled draft */
  'release.toast.delete-schedule-draft.error':
    'No se pudo eliminar el documento de borrador programado <strong>{{title}}</strong>: {{error}}',
  /** Success toast for deleting a scheduled draft */
  'release.toast.delete-schedule-draft.success':
    'El documento de borrador programado <strong>{{title}}</strong> ha sido eliminado.',
  /** The toast title shown when saving edits to a release's details fails */
  'release.toast.edit-release-error.title': 'No se pudieron guardar los detalles del lanzamiento',
  /** The toast title that will be shown when the user has a release perspective which is now deleted
   * @deprecated – no longer needed
   * */
  'release.toast.not-found-release.title': "No se pudo encontrar el lanzamiento '{{title}}'",
  /** Error toast for pausing a scheduled draft */
  'release.toast.pause-scheduled-draft.error':
    'No se pudo pausar el documento de borrador programado <strong>{{title}}</strong>: {{error}}',
  /** Error toast for running a scheduled publish immediately */
  'release.toast.publish-scheduled-draft.error':
    'No se pudo publicar el documento de borrador programado <strong>{{title}}</strong>: {{error}}',
  /** Success toast for running a scheduled publish immediately */
  'release.toast.publish-scheduled-draft.success':
    'El documento de borrador programado <strong>{{title}}</strong> ha sido publicado.',
  /** The toast description that will be shown when the user has a release perspective which is now published */
  'release.toast.published-release.description': 'Esta versión ha sido desanclada',
  /** The toast title that will be shown when the user has a release perspective which is now published */
  'release.toast.published-release.title': "La versión '{{title}}' fue publicada",
  /** The toast title shown when a link selects a release in a studio with content releases off. `{{name}}` is the release id from the link */
  'release.toast.releases-off-perspective.title':
    'Los lanzamientos están desactivados en este studio, por lo que este enlace se abre sin su lanzamiento',
  /** Error toast for rescheduling a draft */
  'release.toast.reschedule-scheduled-draft.error':
    'No se pudo reprogramar el documento de borrador programado <strong>{{title}}</strong>: {{error}}',
  /** Success toast for rescheduling a draft */
  'release.toast.reschedule-scheduled-draft.success':
    'El documento de borrador programado <strong>{{title}}</strong> ha sido reprogramado.',
  /** Error toast for scheduling a paused draft */
  'release.toast.schedule-publish.error': 'Error al programar el borrador: {{error}}',
  /** Success toast for scheduling a paused draft */
  'release.toast.schedule-publish.success': 'Borrador programado con éxito',
  /** The toast title that will be shown when the user has a scheduled draft perspective which is now published */
  'release.toast.scheduled-draft-published.title': 'El borrador programado fue publicado',
  /** Label for when a version of a document has already been added to the release */
  'release.tooltip.already-added': 'Ya se ha añadido una versión de este documento',
  /** Label for when a release is scheduled / scheduling and a user can't add a document version to it */
  'release.tooltip.locked':
    'Este lanzamiento ha sido programado. Desprogramarlo para añadir más documentos.',
  /** Label for the release type 'as soon as possible' */
  'release.type.asap': 'Lo antes posible',
  /** Label for the release type 'at time', meaning it's a release with a scheduled date */
  'release.type.scheduled': 'A una hora concreta',
  /** Label for the release type 'undecided' */
  'release.type.undecided': 'Sin decidir',
  /** Tooltip for the dropdown to show all versions of document */
  'release.version-list.tooltip': 'Ver todas las versiones del documento',

  /** Button text for contacting support in the releases misconfiguration dialog */
  'releases.upsell.misconfiguration.contact-support': 'Contactar Soporte',
  /** Header for the releases misconfiguration dialog */
  'releases.upsell.misconfiguration.header':
    'Problema de configuración de lanzamientos de contenido',
  /** Message shown in the releases misconfiguration dialog */
  'releases.upsell.misconfiguration.message':
    'Los lanzamientos de contenido están habilitados para tu proyecto, pero parece haber un problema de configuración con los límites de tus lanzamientos. Por favor, contacta al soporte para que tus lanzamientos de contenido estén configurados correctamente.',

  /** Confirm button text for the schedule publish dialog */
  'schedule-publish-dialog.confirm': 'Programar',
  /** Description for the schedule publish dialog */
  'schedule-publish-dialog.description': 'Selecciona cuándo debe ser publicado este documento.',
  /** Header for the schedule publish dialog */
  'schedule-publish-dialog.header': 'Programar borrador para publicación',

  /** Title for a scheduled draft release */
  'scheduled-drafts.release.title': 'Publicación programada',

  /** Label for the dataset of the workspace whose schema failed to compile */
  'schema-errors.location.dataset': 'Dataset',
  /** Label for the project ID of the workspace whose schema failed to compile */
  'schema-errors.location.project-id': 'ID del proyecto',
  /** Label for the source within the workspace whose schema failed to compile
   * @deprecated no longer in use
   */
  'schema-errors.location.source': 'Fuente',
  /** Title for the section naming the workspace whose schema failed to compile */
  'schema-errors.location.title': 'Ubicación del error',
  /** Label for the workspace whose schema failed to compile */
  'schema-errors.location.workspace': 'Espacio de trabajo',
  /** Title for the schema errors screen */
  'schema-errors.title': 'Errores de esquema',

  /** Accessibility label to open search action when the search would go fullscreen (eg on narrower screens) */
  'search.action-open-aria-label': 'Abrir búsqueda',
  /** Action label for adding a search filter */
  'search.action.add-filter': 'Añadir filtro',
  /** Action label for clearing search filters */
  'search.action.clear-filters': 'Limpiar filtros',
  /** Label for action to clear recent searches */
  'search.action.clear-recent-searches': 'Borrar búsquedas recientes',
  /** Accessibility label for action to clear all currently applied document type filters */
  'search.action.clear-type-filters-aria-label': 'Limpiar filtros marcados',
  /** Label for action to clear all currently applied document type filters */
  'search.action.clear-type-filters-label': 'Limpiar',
  /** Accessibility label for when the search is full screen (on narrow screens) and you want to close the search */
  'search.action.close-search-aria-label': 'Cerrar búsqueda',
  /** Accessibility label for filtering by document type */
  'search.action.filter-by-document-type-aria-label': 'Filtrar por tipo de documento',
  /** Accessibility action label for removing an already applied search filter */
  'search.action.remove-filter-aria-label': 'Eliminar filtro',
  /**
   * Text displayed when either no document type(s) have been selected, or we need a fallback,
   * eg "Search for all types".
   */
  'search.action.search-all-types': 'Buscar todos los documentos',
  /**
   * Text displayed when we are able to determine one or more document types that will be used for
   * searching, and can fit within the space assigned by the design.
   */
  'search.action.search-specific-types': 'Buscar {{types, list}}',
  /**
   * Text displayed when we are able to determine one or more document types that will be used for
   * searching, but cannot list them all within the space assigned by the design, so we need an
   * additional "and X more" suffix. Allows using pluralization suffixes, eg `_one`, `_other` etc.
   */
  'search.action.search-specific-types-truncated': 'Buscar {{types, list}} +{{count}} más',
  /** Dialog title for action to select an asset of unknown type */
  'search.action.select-asset': 'Seleccionar archivo',
  /** Dialog title for action to select a file asset */
  'search.action.select-asset_file': 'Seleccionar archivo',
  /** Dialog title for action to select an image asset */
  'search.action.select-asset_image': 'Seleccionar imagen',
  /** Accessibility label for when the search is full screen (on narrow screens) and you want to hide filters */
  'search.action.toggle-filters-aria-label_hide': 'Ocultar filtros',
  /** Accessibility label for when the search is full screen (on narrow screens) and you want to show filters */
  'search.action.toggle-filters-aria-label_show': 'Mostrar filtros',
  /** Label for when the search is full screen (on narrow screens) and you want to hide filters */
  'search.action.toggle-filters-label_hide': 'Ocultar filtros',
  /** Label for when the search is full screen (on narrow screens) and you want to show filters */
  'search.action.toggle-filters-label_show': 'Mostrar filtros',
  /** Tooltip text for the global search button */
  'search.button.tooltip': 'Buscar',
  /**
   * A list of provided types (use `list` formatter preferably).
   */
  'search.document-type-list': '{{types, list}}',
  /**
   * In the context of a list of document types - no filtering selection has been done,
   * thus the default is "all types".
   */
  'search.document-type-list-all-types': 'Todos los tipos',
  /**
   * A list of provided types that has been truncated - more types are included but not displayed,
   * thus we need to indicate that there are more. Allows using pluralization suffixes,
   * eg `_one`, `_other` etc.
   */
  'search.document-type-list-truncated': '{{types, list}} +{{count}} más',
  /** Accessibility label for list displaying the available document types */
  'search.document-types-aria-label': 'Tipos de documento',
  /** Label for when no document types matching the filter are found */
  'search.document-types-no-matches-found': 'No se encontraron coincidencias para {{filter}}',
  /** Description for error when a filter cannot be displayed, describes that you should check the schema */
  'search.error.display-filter-description':
    'Esto puede indicar opciones inválidas definidas en tu esquema.',
  /** Title for error when a filter cannot be displayed (mainly a developer-oriented error) */
  'search.error.display-filter-title': 'Ocurrió un error al mostrar este filtro.',
  /** Description for error when no valid asset source is found, describes that you should check the the current studio config */
  'search.error.no-valid-asset-source-check-config-description':
    'Por favor, asegúrate de que esté habilitado en tu archivo de configuración del estudio.',
  /** Description for error when no valid asset source is found, describes that only the default asset is supported */
  'search.error.no-valid-asset-source-only-default-description':
    'Actualmente, solo se admite la fuente de archivos predeterminada.',
  /** Title for error when no valid asset sources found */
  'search.error.no-valid-asset-source-title': 'No se encontraron fuentes de archivos válidas.',
  /** Helpful description for when search returned an error that we are not able to describe in detail */
  'search.error.unspecified-error-help-description':
    'Por favor, intenta de nuevo o verifica tu conexión',
  /** Title label for when search returned an error that we are not able to describe in detail */
  'search.error.unspecified-error-title': 'Algo salió mal durante la búsqueda',
  /**
   * Label for "All fields", a label that appears above the list of available fields when filtering.
   * If one or more document type has been chosen as filter, this label is replaced with a group of
   * fields per selected document type
   */
  'search.filter-all-fields-header': 'Todos los campos',
  /** Label for the action of changing from one file to a different file in asset search filter */
  'search.filter-asset-change_file': 'Cambiar archivo',
  /** Label for the action of changing from one image to a different image in asset search filter */
  'search.filter-asset-change_image': 'Cambiar imagen',
  /** Label for the action of clearing the currently selected asset in an image/file filter */
  'search.filter-asset-clear': 'Limpiar',
  /** Label for the action of selecting a file in asset search filter */
  'search.filter-asset-select_file': 'Seleccionar archivo',
  /** Label for the action of selecting an image in asset search filter */
  'search.filter-asset-select_image': 'Seleccionar imagen',
  /** Label for boolean filter - false */
  'search.filter-boolean-false': 'Falso',
  /** Label for boolean filter - true */
  'search.filter-boolean-true': 'Verdadero',
  /** Accessibility label for list that lets you filter fields by title, when adding a new filter in search */
  'search.filter-by-title-aria-label': 'Filtrar por título',
  /** Accessibility label for date filter input */
  'search.filter-date-aria-label': 'Fecha',
  /** Accessibility label for selecting end date on the date range search filter */
  'search.filter-date-range-end-date-aria-label': 'Fecha de fin',
  /** Accessibility label for selecting start date on the date range search filter */
  'search.filter-date-range-start-date-aria-label': 'Fecha de inicio',
  /**
   * Label for "Days"/"Months"/"Years" when selecting it as unit in "X days ago" search filter.
   * Capitalized, as it would be listed in a dropdown.
   */
  'search.filter-date-unit_days': 'Días',
  'search.filter-date-unit_months': 'Meses',
  'search.filter-date-unit_years': 'Años',
  /** Accessibility label for selecting the unit (day/month/year) when adding "X days ago" search filter */
  'search.filter-date-unit-aria-label': 'Seleccionar unidad',
  /** Accessibility label for the input value (days/months/years) when adding "X days ago" search filter */
  'search.filter-date-value-aria-label': 'Valor de la unidad',
  /** Label for "field description" shown in tooltip when navigating list of possible fields to filter */
  'search.filter-field-tooltip-description': 'Descripción del campo',
  /** Label for "field name" shown in tooltip when navigating list of possible fields to filter */
  'search.filter-field-tooltip-name': 'Nombre del campo',
  /** Label for "Used in document types", a list of the document types a field appears in. Shown in tooltip when navigating list of possible fields to filter */
  'search.filter-field-tooltip-used-in-document-types': 'Utilizado en tipos de documentos',
  /** Label for when no fields/filters are found for the given term */
  'search.filter-no-matches-found': 'No se encontraron coincidencias para {{filter}}',
  /** Placeholder value for maximum numeric value filter */
  'search.filter-number-max-value-placeholder': 'Valor máximo',
  /** Placeholder value for minimum numeric value filter */
  'search.filter-number-min-value-placeholder': 'Valor mínimo',
  /** Placeholder value for the number filter */
  'search.filter-number-value-placeholder': 'Valor',
  /** Placeholder for the "Filter" input, when narrowing possible fields/filters */
  'search.filter-placeholder': 'Filtrar',
  /** Label for the action of clearing the currently selected document in a reference filter */
  'search.filter-reference-clear': 'Limpiar',
  /**
   * Label for "shared fields", a label that appears above a list of fields that all filtered types
   * have in common, when adding a new filter. For instance, if "book" and "employee" both have a
   * "title" field, this field would be listed under "shared fields".
   * */
  'search.filter-shared-fields-header': 'Campos compartidos',
  /** Placeholder value for the string filter */
  'search.filter-string-value-placeholder': 'Valor',
  /** Label/placeholder prompting user to select one of the predefined, allowed values for a string field */
  'search.filter-string-value-select-predefined-value': 'Seleccionar…',
  /** Accessibility label for the "Filters" list, that is shown when using "Add filter" in search (plural) */
  'search.filters-aria-label_many': undefined, // 'Filters'
  /** Accessibility label for the "Filters" list, that is shown when using "Add filter" in search (singular) */
  'search.filters-aria-label_one': 'Filtro',
  /** Accessibility label for the "Filters" list, that is shown when using "Add filter" in search (plural) */
  'search.filters-aria-label_other': 'Filtros',
  /** Label for instructions on how to use the search - displayed when no recent searches are available */
  'search.instructions': 'Usa <ControlsIcon/> para refinar tu búsqueda',
  /** Helpful description for when no search results are found */
  'search.no-results-help-description': 'Prueba con otra palabra clave o ajusta tus filtros',
  /** Title label for when no search results are found */
  'search.no-results-title': 'No se encontraron resultados',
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
    '<Field/> <Operator>tiene</Operator> <Value>{{count}} elemento</Value>',
  'search.operator.array-count-equal.description_other':
    '<Field/> <Operator>tiene</Operator> <Value>{{count}} elementos</Value>',
  'search.operator.array-count-equal.name': 'la cantidad es',
  'search.operator.array-count-gt.description_many': undefined, // '<Field/> <Operator>has ></Operator> <Value>{{count}} items</Value>'
  'search.operator.array-count-gt.description_one':
    '<Field/> <Operator>tiene ></Operator> <Value>{{count}} elemento</Value>',
  'search.operator.array-count-gt.description_other':
    '<Field/> <Operator>tiene ></Operator> <Value>{{count}} elementos</Value>',
  'search.operator.array-count-gt.name': 'cantidad mayor que',
  'search.operator.array-count-gte.description_many': undefined, // '<Field/> <Operator>has ≥</Operator> <Value>{{count}} items</Value>'
  'search.operator.array-count-gte.description_one':
    '<Field/> <Operator>tiene ≥</Operator> <Value>{{count}} elemento</Value>',
  'search.operator.array-count-gte.description_other':
    '<Field/> <Operator>tiene ≥</Operator> <Value>{{count}} elementos</Value>',
  'search.operator.array-count-gte.name': 'cantidad mayor o igual que',
  'search.operator.array-count-lt.description_many': undefined, // '<Field/> <Operator>has <</Operator> <Value>{{count}} items</Value>'
  'search.operator.array-count-lt.description_one':
    '<Field/> <Operator>tiene <</Operator> <Value>{{count}} elemento</Value>',
  'search.operator.array-count-lt.description_other':
    '<Field/> <Operator>tiene <</Operator> <Value>{{count}} elementos</Value>',
  'search.operator.array-count-lt.name': 'cantidad menor que',
  'search.operator.array-count-lte.description_many': undefined, // '<Field/> <Operator>has ≤</Operator> <Value>{{count}} items</Value>'
  'search.operator.array-count-lte.description_one':
    '<Field/> <Operator>tiene ≤</Operator> <Value>{{count}} elemento</Value>',
  'search.operator.array-count-lte.description_other':
    '<Field/> <Operator>tiene ≤</Operator> <Value>{{count}} elementos</Value>',
  'search.operator.array-count-lte.name': 'cantidad menor o igual que',
  'search.operator.array-count-not-equal.description_many': undefined, // '<Field/> <Operator>does not have</Operator> <Value>{{count}} items</Value>'
  'search.operator.array-count-not-equal.description_one':
    '<Field/> <Operator>no tiene</Operator> <Value>{{count}} elemento</Value>',
  'search.operator.array-count-not-equal.description_other':
    '<Field/> <Operator>no tiene</Operator> <Value>{{count}} elementos</Value>',
  'search.operator.array-count-not-equal.name': 'la cantidad no es',
  /**
   * Array should have a count within the range of given filter values.
   * Gets passed `{{from}}` and `{{to}}` values.
   **/
  'search.operator.array-count-range.description':
    '<Field/> <Operator>tiene entre</Operator> <Value>{{from}} → {{to}} elementos</Value>',
  'search.operator.array-count-range.name': 'la cantidad está entre',
  'search.operator.array-list-includes.description':
    '<Field/> <Operator>incluye</Operator> <Value>{{value}}</Value>',
  'search.operator.array-list-includes.name': 'incluye',
  'search.operator.array-list-not-includes.description':
    '<Field/> <Operator>no incluye</Operator> <Value>{{value}}</Value>',
  'search.operator.array-list-not-includes.name': 'no incluye',
  'search.operator.array-reference-includes.description':
    '<Field/> <Operator>incluye</Operator> <Value>{{value}}</Value>',
  'search.operator.array-reference-includes.name': 'incluye',
  'search.operator.array-reference-not-includes.description':
    '<Field/> <Operator>no incluye</Operator> <Value>{{value}}</Value>',
  'search.operator.array-reference-not-includes.name': 'no incluye',
  'search.operator.asset-file-equal.description':
    '<Field/> <Operator>es</Operator> <Value>{{value}}</Value>',
  'search.operator.asset-file-equal.name': 'es',
  'search.operator.asset-file-not-equal.description':
    '<Field/> <Operator>no es</Operator> <Value>{{value}}</Value>',
  'search.operator.asset-file-not-equal.name': 'no es',
  'search.operator.asset-image-equal.description':
    '<Field/> <Operator>es</Operator> <Value>{{value}}</Value>',
  'search.operator.asset-image-equal.name': 'es',
  'search.operator.asset-image-not-equal.description':
    '<Field/> <Operator>no es</Operator> <Value>{{value}}</Value>',
  'search.operator.asset-image-not-equal.name': 'no es',
  /**
   * Boolean value should be the given filter value (true/false).
   * Context passed is `true` and `false`, allowing for more specific translations:
   * - `search.operator.boolean-equal.description_true`
   * - `search.operator.boolean-equal.description_false`
   */
  'search.operator.boolean-equal.description':
    '<Field/> <Operator>es</Operator> <Value>{{value}}</Value>',
  'search.operator.boolean-equal.name': 'es',
  'search.operator.date-after.description':
    '<Field/> <Operator>es después de</Operator> <Value>{{value}}</Value>',
  'search.operator.date-after.name': 'después',
  'search.operator.date-before.description':
    '<Field/> <Operator>es antes de</Operator> <Value>{{value}}</Value>',
  'search.operator.date-before.name': 'antes',
  'search.operator.date-equal.description':
    '<Field/> <Operator>es</Operator> <Value>{{value}}</Value>',
  'search.operator.date-equal.name': 'es',
  'search.operator.date-last.description':
    '<Field/> <Operator>está en los últimos</Operator> <Value>{{value}}</Value>',
  'search.operator.date-last.name': 'último',
  'search.operator.date-not-equal.description':
    '<Field/> <Operator>no es</Operator> <Value>{{value}}</Value>',
  'search.operator.date-not-equal.name': 'no es',
  'search.operator.date-range.description': '<Field/> <Operator>está entre</Operator> <Value/>',
  'search.operator.date-range.name': 'está entre',
  'search.operator.date-time-after.description':
    '<Field/> <Operator>es después de</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-after.name': 'después',
  'search.operator.date-time-before.description':
    '<Field/> <Operator>es antes de</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-before.name': 'antes',
  'search.operator.date-time-equal.description':
    '<Field/> <Operator>es</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-equal.name': 'es',
  'search.operator.date-time-last.description':
    '<Field/> <Operator>está en los últimos</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-last.name': 'último',
  'search.operator.date-time-not-equal.description':
    '<Field/> <Operator>no es</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-not-equal.name': 'no es',
  'search.operator.date-time-range.description':
    '<Field/> <Operator>está entre</Operator> <Value/>',
  'search.operator.date-time-range.name': 'está entre',
  'search.operator.defined.description': '<Field/> <Operator>es</Operator> <Value>no vacío</Value>',
  'search.operator.defined.name': 'no vacío',
  'search.operator.not-defined.description':
    '<Field/> <Operator>es</Operator> <Value>vacío</Value>',
  'search.operator.not-defined.name': 'vacío',
  'search.operator.number-equal.description':
    '<Field/> <Operator>es</Operator> <Value>{{value}}</Value>',
  'search.operator.number-equal.name': 'es',
  'search.operator.number-gt.description':
    '<Field/> <Operator>></Operator> <Value>{{value}}</Value>',
  'search.operator.number-gt.name': 'mayor que',
  'search.operator.number-gte.description':
    '<Field/> <Operator>≥</Operator> <Value>{{value}}</Value>',
  'search.operator.number-gte.name': 'mayor o igual que',
  'search.operator.number-lt.description':
    '<Field/> <Operator><</Operator> <Value>{{value}}</Value>',
  'search.operator.number-lt.name': 'menor que',
  'search.operator.number-lte.description':
    '<Field/> <Operator>≤</Operator> <Value>{{value}}</Value>',
  'search.operator.number-lte.name': 'menor o igual que',
  'search.operator.number-not-equal.description':
    '<Field/> <Operator>no es</Operator> <Value>{{value}}</Value>',
  'search.operator.number-not-equal.name': 'no es',
  'search.operator.number-range.description':
    '<Field/> <Operator>está entre</Operator> <Value>{{from}} → {{to}}</Value>',
  'search.operator.number-range.name': 'está entre',
  'search.operator.portable-text-contains.description':
    '<Field/> <Operator>contiene</Operator> <Value>{{value}}</Value>',
  'search.operator.portable-text-contains.name': 'contiene',
  'search.operator.portable-text-equal.description':
    '<Field/> <Operator>es</Operator> <Value>{{value}}</Value>',
  'search.operator.portable-text-equal.name': 'es',
  'search.operator.portable-text-not-contains.description':
    '<Field/> <Operator>no contiene</Operator> <Value>{{value}}</Value>',
  'search.operator.portable-text-not-contains.name': 'no contiene',
  'search.operator.portable-text-not-equal.description':
    '<Field/> <Operator>no es</Operator> <Value>{{value}}</Value>',
  'search.operator.portable-text-not-equal.name': 'no es',
  'search.operator.reference-asset-file.description':
    '<Field/> <Operator>→</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-asset-file.name': 'archivo',
  'search.operator.reference-asset-image.description':
    '<Field/> <Operator>→</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-asset-image.name': 'imagen',
  'search.operator.reference-document.description':
    '<Field/> <Operator>→</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-document.name': 'documento',
  'search.operator.reference-equal.description':
    '<Field/> <Operator>es</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-equal.name': 'es',
  'search.operator.reference-not-equal.description':
    '<Field/> <Operator>no es</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-not-equal.name': 'no es',
  'search.operator.slug-contains.description':
    '<Field/> <Operator>contiene</Operator> <Value>{{value}}</Value>',
  'search.operator.slug-contains.name': 'contiene',
  'search.operator.slug-equal.description':
    '<Field/> <Operator>es</Operator> <Value>{{value}}</Value>',
  'search.operator.slug-equal.name': 'es',
  'search.operator.slug-not-contains.description':
    '<Field/> <Operator>no contiene</Operator> <Value>{{value}}</Value>',
  'search.operator.slug-not-contains.name': 'no contiene',
  'search.operator.slug-not-equal.description':
    '<Field/> <Operator>no es</Operator> <Value>{{value}}</Value>',
  'search.operator.slug-not-equal.name': 'no es',
  'search.operator.string-contains.description':
    '<Field/> <Operator>contiene</Operator> <Value>{{value}}</Value>',
  'search.operator.string-contains.name': 'contiene',
  'search.operator.string-equal.description':
    '<Field/> <Operator>es</Operator> <Value>{{value}}</Value>',
  'search.operator.string-equal.name': 'es',
  'search.operator.string-list-equal.description':
    '<Field/> <Operator>es</Operator> <Value>{{value}}</Value>',
  'search.operator.string-list-equal.name': 'es',
  'search.operator.string-list-not-equal.description':
    '<Field/> <Operator>no es</Operator> <Value>{{value}}</Value>',
  'search.operator.string-list-not-equal.name': 'no es',
  'search.operator.string-not-contains.description':
    '<Field/> <Operator>no contiene</Operator> <Value>{{value}}</Value>',
  'search.operator.string-not-contains.name': 'no contiene',
  'search.operator.string-not-equal.description':
    '<Field/> <Operator>no es</Operator> <Value>{{value}}</Value>',
  'search.operator.string-not-equal.name': 'no es',
  /** Label for the "Best match" search ordering type */
  'search.ordering.best-match-label': 'Mejor coincidencia',
  /** Label for the "Created: Oldest first" search ordering type */
  'search.ordering.created-ascending-label': 'Creado: Más antiguo primero',
  /** Label for the "Created: Newest first" search ordering type */
  'search.ordering.created-descending-label': 'Creado: Más reciente primero',
  /** Label for the "Updated: Oldest first" search ordering type */
  'search.ordering.updated-ascending-label': 'Actualizado: Más antiguo primero',
  /** Label for the "Updated: Newest first" search ordering type */
  'search.ordering.updated-descending-label': 'Actualizado: Más reciente primero',
  /** Placeholder text for the global search input field */
  'search.placeholder': 'Buscar',
  /** Accessibility label for the recent searches section, shown when no valid search terms has been given */
  'search.recent-searches-aria-label': 'Búsquedas recientes',
  /** Label/heading shown for the recent searches section */
  'search.recent-searches-label': 'Búsquedas recientes',
  /** Accessibility label for the search results section, shown when the user has typed valid terms */
  'search.search-results-aria-label': 'Resultados de búsqueda',

  /** Accessibility label for the navbar status button */
  'status-button.aria-label': 'Estado de configuración',

  'time-zone.action.search-for-timezone-placeholder': 'Buscar una ciudad o zona horaria',
  'time-zone.action.select-local-time-zone': 'Seleccionar zona horaria local',
  'time-zone.dialog-info.content-releases':
    'La zona horaria seleccionada cambiará cómo se representan las fechas en los lanzamientos de contenido.',
  'time-zone.dialog-info.input':
    'La zona horaria seleccionada cambiará cómo se representan las fechas solo para esta entrada en este documento.',
  'time-zone.dialog-info.scheduled-publishing':
    'La zona horaria seleccionada cambiará cómo se representan las fechas en los horarios.',
  'time-zone.local-time': 'hora local',
  'time-zone.time-zone': 'Zona horaria',
  /**
   * Tooltip content for the time zone dialog
   * @deprecated no longer in use
   */
  'time-zone.time-zone-tooltip-content-releases':
    'Mostrando lanzamientos en {{alternativeName}} GMT{{offset}}',
  'time-zone.time-zone-tooltip-input':
    'Mostrando <em>{{title}}</em> en {{alternativeName}} GMT{{offset}}',
  /**
   * Tooltip content for the time zone dialog
   * @deprecated no longer in use
   */
  'time-zone.time-zone-tooltip-scheduled-publishing':
    'Mostrando horarios en {{alternativeName}} GMT{{offset}}',

  /** Title for the changes tooltip in the history inspector*/
  'timeline.changes.title': 'Cambios por',
  /** Description for error when the timeline for the given document can't be loaded */
  'timeline.error.load-document-changes-description':
    'Las transacciones del historial del documento no se han visto afectadas.',
  /** Title for error when the timeline for the given document can't be loaded */
  'timeline.error.load-document-changes-title':
    'Se produjo un error al recuperar los cambios del documento.',
  /** Description for error when the timeline for the given document can't be loaded */
  'timeline.error.load-document-changes-version-description':
    'Habilite la API de eventos a través de la configuración del Studio para ver el historial del documento.',
  /** Title for error when the timeline for the given version document can't be loaded */
  'timeline.error.load-document-changes-version-title':
    'El historial de versiones de documentos solo está disponible a través de la API de Eventos.',
  /** Error description for when the document doesn't have history */
  'timeline.error.no-document-history-description':
    'Al cambiar el contenido del documento, las versiones del documento aparecerán en este menú.',
  /** Error title for when the document doesn't have history */
  'timeline.error.no-document-history-title': 'No hay historial del documento',
  /** Error prompt when revision cannot be loaded */
  'timeline.error.unable-to-load-revision': 'No se puede cargar la revisión',
  /** Label for when the timeline item is the latest in the history */
  'timeline.latest': 'Más reciente',
  /** Label for latest revision for timeline menu dropdown */
  'timeline.latest-revision': 'Última revisión',
  /**
   * Label for latest revision for timeline menu dropdown
   * @deprecated as of `v3.47.0` `timeline.latest-revision` should be used instead. Note: _usage_ of this key is deprecated, but Studios on `< v3.47.0` still require this key to be _defined_
   * */
  'timeline.latest-version': 'Última versión',
  /** The aria-label for the list of revisions in the timeline */
  'timeline.list.aria-label': 'Revisiones del documento',
  /** Label for loading history */
  'timeline.loading-history': 'Cargando historial…',
  'timeline.no-previous-events': 'No hay eventos anteriores',
  /** Label shown in review changes timeline when a document has been created */
  'timeline.operation.created': 'Creado',
  /** Label shown in review changes timeline when a document has been created, with a timestamp */
  'timeline.operation.created_timestamp': 'Creado: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document was initially created */
  'timeline.operation.created-initial': 'Creado',
  /** Label shown in review changes timeline when a document was initially created, with a timestamp */
  'timeline.operation.created-initial_timestamp': 'Creado: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document has been deleted */
  'timeline.operation.deleted': 'Eliminado',
  /** Label shown in review changes timeline when a document has been deleted, with a timestamp */
  'timeline.operation.deleted_timestamp': 'Eliminado: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a draft document has been created*/
  'timeline.operation.draft-created': 'Borrador creado',
  /** Label shown in review changes timeline when a draft document has been created, with a timestamp */
  'timeline.operation.draft-created_timestamp': 'Borrador creado: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a draft has been discarded */
  'timeline.operation.draft-discarded': 'Borrador descartado',
  /** Label shown in review changes timeline when a draft has been discarded, with a timestamp */
  'timeline.operation.draft-discarded_timestamp': 'Borrador descartado: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a draft has been edited */
  'timeline.operation.edited-draft': 'Editado',
  /** Label shown in review changes timeline when a draft has been edited, with a timestamp */
  'timeline.operation.edited-draft_timestamp': 'Editado: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document has been edited live */
  'timeline.operation.edited-live': 'Editado en vivo',
  /** Label shown in review changes timeline when a document has been edited live, with a timestamp */
  'timeline.operation.edited-live_timestamp': 'Editado en vivo: {{timestamp, datetime}}',
  /** Label shown in review changes timeline event when transactions have been deleted by retention policy */
  'timeline.operation.history-cleared': 'Eliminado por política de retención',
  /** Label shown in review changes timeline when a document was published */
  'timeline.operation.published': 'Publicado',
  /** Label shown in review changes timeline when a document was published, with a timestamp */
  'timeline.operation.published_timestamp': 'Publicado: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document was unpublished */
  'timeline.operation.unpublished': 'Despublicado',
  /** Label shown in review changes timeline when a document was unpublished, with a timestamp */
  'timeline.operation.unpublished_timestamp': 'Despublicado: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document version has been created */
  'timeline.operation.version-created': 'Versión creada',
  /** Label shown in review changes timeline when a document version has been created, with a timestamp */
  'timeline.operation.version-created_timestamp': 'Versión creada: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document version has been discarded */
  'timeline.operation.version-discarded': 'Versión descartada',
  /** Label shown in review changes timeline when a document version has been discarded, with a timestamp */
  'timeline.operation.version-discarded_timestamp': 'Versión descartada: {{timestamp, datetime}}',
  /**
   * Label for determining since which version the changes for timeline menu dropdown are showing.
   * Receives the time label as a parameter (`timestamp`).
   */
  'timeline.since': 'Desde: {{timestamp, datetime}}',
  /** Label for missing change version for timeline menu dropdown are showing */
  'timeline.since-version-missing': 'Desde: versión desconocida',

  /** Aria label for the action buttons in the PTE toolbar */
  'toolbar.portable-text.action-button-aria-label': '{{action}}',

  /** Accessibility label for the breadcrumb menu */
  'tree-editing-dialog.breadcrumbs.menu': 'Menú de migas de pan',
  /** Title placeholder for search input in array of objects */
  'tree-editing-dialog.search-placeholder': 'Buscar',
  /** Menu aria label for the search menu */
  'tree-editing-dialog.search.menu-label': 'Menú de búsqueda',
  /** Title label for when no search results are found on the tree of objects */
  'tree-editing-dialog.search.no-results-title': 'No se encontraron resultados',
  /** Label to close the sidebar */
  'tree-editing-dialog.sidebar.action.close': 'Cerrar barra lateral',
  /** Collapse label the menu item in the sidebar  */
  'tree-editing-dialog.sidebar.action.collapse': 'Colapsar',
  /** Label to close the dialog */
  'tree-editing-dialog.sidebar.action.done': 'Hecho',
  /** Exapnd label the menu item in the sidebar  */
  'tree-editing-dialog.sidebar.action.expand': 'Expandir',
  /** Label to open the sidebar */
  'tree-editing-dialog.sidebar.action.open': 'Abrir barra lateral',

  /** Label for action to claim a project created through unauthenticated provisioning */
  'user-menu.action.claim-project': 'Reclamar este proyecto',
  'user-menu.action.free-trial_many': undefined, // '{{count}} days left in trial'
  /** Label for button showing the free trial days left */
  'user-menu.action.free-trial_one': '{{count}} día restante en el período de prueba',
  'user-menu.action.free-trial_other': '{{count}} días restantes en el período de prueba',
  /** Label for the button showed after trial ended */
  'user-menu.action.free-trial-finished': 'Actualizar desde la versión gratuita',
  /** Label for action to invite members to the current sanity project */
  'user-menu.action.invite-members': 'Invitar miembros',
  /** Accessibility label for action to invite members to the current sanity project */
  'user-menu.action.invite-members-aria-label': 'Invitar miembros',
  /** Label for action to manage the current sanity project */
  'user-menu.action.manage-project': 'Gestionar proyecto',
  /** Accessibility label for the action to manage the current project */
  'user-menu.action.manage-project-aria-label': 'Gestionar proyecto',
  /** Tooltip helper text when portable text annotation is disabled for empty block*/
  'user-menu.action.portable-text.annotation-disabled_empty-block':
    'No se puede aplicar {{name}} a un bloque vacío',
  /** Tooltip helper text when portable text annotation is disabled for multiple blocks */
  'user-menu.action.portable-text.annotation-disabled_multiple-blocks':
    'No se puede aplicar {{name}} a múltiples bloques',
  /** Label for action to sign out of the current sanity project */
  'user-menu.action.sign-out': 'Cerrar sesión',
  /** Title for appearance section for the current studio (dark / light / system scheme) */
  'user-menu.appearance-title': 'Apariencia',
  /** Label for close menu button for user menu */
  'user-menu.close-menu': 'Cerrar menú',
  /** Description for using the "dark theme" in the appearance user menu */
  'user-menu.color-scheme.dark-description': 'Usar apariencia oscura',
  /** Title for using the "dark theme" in the appearance user menu */
  'user-menu.color-scheme.dark-title': 'Oscuro',
  /** Description for using the "light theme" in the appearance user menu */
  'user-menu.color-scheme.light-description': 'Usar apariencia clara',
  /** Title for using the "light theme" in the appearance user menu */
  'user-menu.color-scheme.light-title': 'Claro',
  /** Description for using "system apparence" in the appearance user menu */
  'user-menu.color-scheme.system-description': 'Usar apariencia del sistema',
  /** Title for using system apparence in the appearance user menu */
  'user-menu.color-scheme.system-title': 'Sistema',
  /** Title for locale section for the current studio */
  'user-menu.locale-title': 'Idioma',
  /** Label for tooltip to show which provider the currently logged in user is using */
  'user-menu.login-provider': 'Conectado con {{providerTitle}}',
  /** Label for open menu button for user menu */
  'user-menu.open-menu': 'Abrir menú',

  /** Placeholder of every search field that filters variant definitions: the Variants overview and the variant creation form's picker */
  'variants.definitions.search.placeholder': 'Buscar definiciones de variantes…',
  /** In a list of variant definitions, the heading above the ones the document has a version in, with how many */
  'variants.definitions.section.of-document': undefined, // 'Variants of this document ({{count}})'
  /** In a list of variant definitions, the heading above the ones the document has no version in yet */
  'variants.definitions.section.other': 'Otras variantes',

  /** Label for other users' agent bundle versions */
  'version.agent-bundle.agent-changes': 'Cambios del agente',
  /** Label for the current user's agent bundle versions */
  'version.agent-bundle.proposed-changes': 'Cambios propuestos',

  /**
   * Label for action to add a workspace (currently a developer-oriented action, as this will
   * lead to the documentation on workspace configuration)
   */
  'workspaces.action.add-workspace': 'Añadir espacio de trabajo',
  /**
   * Label for action to choose a different workspace, in the case where you are not logged in,
   * have selected a workspace, and are faced with the authentication options for the selected
   * workspace. In other words, label for the action shown when you have reconsidered which
   * workspace to authenticate in.
   */
  'workspaces.action.choose-another-workspace': 'Elige otro espacio de trabajo',
  /** Label for title to switch workspace before workspaces are listed */
  'workspaces.action.switch-workspace': 'Cambiar espacio de trabajo',
  /** Label for heading that indicates that you can choose your workspace */
  'workspaces.choose-your-workspace-label': 'Elige tu espacio de trabajo',
  /** Label for the workspace menu */
  'workspaces.select-workspace-aria-label': 'Selecciona un espacio de trabajo',
  /** Button label for opening the workspace switcher */
  'workspaces.select-workspace-label': 'Selecciona un espacio de trabajo',
  /** Tooltip for the workspace menu */
  'workspaces.select-workspace-tooltip': 'Seleccionar espacio de trabajo',
  /** Title for Workplaces dropdown menu */
  'workspaces.title': 'Espacios de trabajo',
})
