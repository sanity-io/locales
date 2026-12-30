import {removeUndefinedLocaleResources} from 'sanity'

export default removeUndefinedLocaleResources({
  /** Action text for adding a document to release */
  'action.add-document': 'Agregar documento',
  /** Action text for archiving a release */
  'action.archive': 'Archivar lanzamiento',
  /** Tooltip for when the archive release action is disabled due to release being scheduled  */
  'action.archive.tooltip': 'Desplanifica este lanzamiento para archivarlo',
  /** Action text for showing the archived releases */
  'action.archived': 'Archivado',
  /** Menu item label for copying release ID */
  'action.copy-release-id.label': 'Copiar ID del lanzamiento',
  /** Menu item label for copying release URL */
  'action.copy-release-link.label': 'Copiar URL del lanzamiento',
  /** Menu item label for copying release title */
  'action.copy-release-title.label': 'Copiar título del lanzamiento',
  /** Tooltip for copy release actions button */
  'action.copy-release.label': 'Copiar',
  /** Action text for staging a new revert release */
  'action.create-revert-release': 'Crear un nuevo lanzamiento',
  /** Action text for deleting a release */
  'action.delete-release': 'Eliminar lanzamiento',
  /** Menu item label for showing scheduled drafts */
  'action.drafts': 'Borradores programados',
  /** Action text for duplicating a release */
  'action.duplicate-release': 'Duplicar lanzamiento',
  /** Action text for editing a release */
  'action.edit': 'Editar lanzamiento',
  /** Action text for reverting a release immediately without staging changes */
  'action.immediate-revert-release': 'Revertir ahora',
  /** Action text for opening a release */
  'action.open': 'Activo',
  /** Action text for showing the paused scheduled drafts */
  'action.paused': 'En pausa',
  /** Action text for publishing all documents in a release (and the release itself) */
  'action.publish-all-documents': 'Ejecutar lanzamiento',
  /** Menu item label for showing releases (multi-document releases) */
  'action.releases': 'Lanzamientos',
  /** Action text for reverting a release */
  'action.revert': 'Revertir lanzamiento',
  /** Action message for when document is scheduled for unpublishing a document and you want to no longer unpublish it */
  'action.revert-unpublish-actions': 'Revertir despublicación al lanzar',
  /** Text for the review changes button in release tool */
  'action.review': 'Revisar cambios',
  /** Action text for scheduling a release */
  'action.schedule': 'Programar lanzamiento...',
  /** Action text for scheduling unpublish of a draft document */
  'action.schedule-unpublish': 'Programar despublicación',
  /** Tooltip text for when schedule unpublish is disabled because document is not published */
  'action.schedule-unpublish.disabled.not-published':
    'El documento debe estar publicado para programar su despublicación',
  /** Label for unarchiving a release */
  'action.unarchive': 'Desarchivar lanzamiento',
  /** Action text for unpublishing a document in a release in the context menu */
  'action.unpublish': 'Cancelar publicación',
  /** Action message for scheduling an unpublished of a document  */
  'action.unpublish-doc-actions': 'Cancelar publicación al lanzar',
  /** Action text for unscheduling a release */
  'action.unschedule': 'Cancelar programación del lanzamiento',

  /** Text for the summary button in release tool */
  'actions.summary': 'Resumen',

  'activity.event.add-document': 'Se añadió una versión del documento',
  'activity.event.archive': 'Se archivó el lanzamiento <strong>{{releaseTitle}}</strong>',
  'activity.event.create':
    'Se creó el lanzamiento <strong>{{releaseTitle}}</strong> <ScheduleTarget>con destino </ScheduleTarget>',
  'activity.event.discard-document': 'Se descartó una versión del documento',
  'activity.event.edit':
    'Se estableció la hora del lanzamiento en <ScheduleTarget></ScheduleTarget>',
  /**The text to display in the changes when the release type changes to asap */
  'activity.event.edit-time-asap': 'Lo antes posible',
  /**The text to display in the changes when the release type changes to undecided */
  'activity.event.edit-time-undecided': 'Sin decidir',
  'activity.event.publish': 'Se publicó el lanzamiento <strong>{{releaseTitle}}</strong>',
  'activity.event.schedule': 'Marcado como programado',
  /** The text for the activity event when the release is unarchived */
  'activity.event.unarchive': 'Se desarchivó el lanzamiento <strong>{{releaseTitle}}</strong>',
  /** The text for the activity event when the release is unscheduled */
  'activity.event.unschedule': 'Marcado como no programado',
  /** Tooltip/label for the button that closes the activity overlay panel */
  'activity.panel.close': 'Cerrar actividad',
  /** The loading text for when releases are loading */
  'activity.panel.error': 'Se produjo un error al obtener la actividad del lanzamiento',
  /** The loading text for when releases are loading */
  'activity.panel.loading': 'Cargando actividad del lanzamiento',
  /** The title for the activity panel shown in the releases detail screen */
  'activity.panel.title': 'Actividad',

  /** Label for the button to proceed with archiving a release */
  'archive-dialog.confirm-archive-button': 'Sí, archivar lanzamiento',
  /** Description for the dialog confirming the archive of a release with more than one document */
  'archive-dialog.confirm-archive-description_many': undefined, // 'This will archive {{count}} document versions.'
  /** Description for the dialog confirming the archive of a release with one document */
  'archive-dialog.confirm-archive-description_one': 'Esto archivará 1 versión del documento.',
  /** Description for the dialog confirming the archive of a release with more than one document */
  'archive-dialog.confirm-archive-description_other':
    'Esto archivará {{count}} versiones del documento.',
  /** Header for the dialog confirming the archive of a release */
  'archive-dialog.confirm-archive-header': '¿Está seguro de que desea archivar este lanzamiento?',
  /** Title for the dialog confirming the archive of a release */
  'archive-dialog.confirm-archive-title':
    "¿Está seguro de que desea archivar el lanzamiento <strong>'{{title}}'</strong>?",

  /** Description for information card on a published or archived release to description retention effects */
  'archive-info.description':
    'Estará disponible durante {{retentionDays}} días y luego se eliminará automáticamente el {{removalDate}}. <Link>Más información sobre la retención</Link>.',
  /** Title for information card on a archived release */
  'archive-info.title': 'Este lanzamiento está archivado',

  /** Banner text showing count of active scheduled drafts requiring confirmation with multiple drafts */
  'banner.confirm-active-scheduled-drafts_many': undefined, // 'There are {{count}} Scheduled Drafts that require scheduling confirmation'
  /** Banner text showing count of active scheduled drafts requiring confirmation with one draft */
  'banner.confirm-active-scheduled-drafts_one':
    'Hay {{count}} Borrador Programado que requiere confirmación de programación',
  /** Banner text showing count of active scheduled drafts requiring confirmation with multiple drafts */
  'banner.confirm-active-scheduled-drafts_other':
    'Hay {{count}} Borradores Programados que requieren confirmación de programación',
  /** Button text for confirming scheduling of active drafts */
  'banner.confirm-active-scheduled-drafts.button': 'Reanudar programación',
  /** Button text when confirming schedules from paused mode */
  'banner.confirm-active-scheduled-drafts.button-paused': 'Reanudar todas las programaciones',
  /** Banner text shown when drafts mode is disabled but there are still scheduled drafts */
  'banner.drafts-mode-disabled':
    'El modo de borradores ha sido desactivado, pero aún hay borradores programados para publicar.',
  /** Banner text shown when navigating to a release that does not exist */
  'banner.release-not-found': 'No se pudo encontrar esta versión',
  /** Tooltip for the dismiss button in the release not found banner */
  'banner.release-not-found.dismiss': 'Descartar',
  /** Banner text shown when scheduled drafts feature is disabled but there are still scheduled drafts */
  'banner.scheduled-drafts-disabled':
    'Los borradores programados han sido desactivados, pero aún hay borradores programados para publicar.',

  /** Title for changes to published documents */
  'changes-published-docs.title': 'Cambios en documentos publicados',

  /** Dialog confirm button text for confirming all scheduled drafts */
  'confirm-active-scheduled-drafts-dialog.confirm-button': 'Confirmar programaciones',
  /** Dialog description for confirming active scheduled drafts */
  'confirm-active-scheduled-drafts-dialog.description':
    'Programar todos los Borradores Programados en pausa para sus fechas de publicación previstas',
  /** Dialog warning when some scheduled drafts have past dates */
  'confirm-active-scheduled-drafts-dialog.past-dates-warning':
    'Algunos de estos Borradores Programados están programados para fechas pasadas. Confirmar las programaciones publicará inmediatamente esas versiones de los documentos.',
  /** Dialog title for confirming active scheduled drafts */
  'confirm-active-scheduled-drafts-dialog.title': 'Reanudar Borradores Programados',

  /** Suffix for when a release is a copy of another release */
  'copy-suffix': 'Copia',

  /** Confirm button text for overriding existing draft */
  'copy-to-draft-dialog.confirm-button': 'Sí, reemplazar Borrador',
  /** Description for dialog when copying version to draft that already exists */
  'copy-to-draft-dialog.description':
    'Ya existe una versión en borrador de este documento. Copie la versión actual al borrador y reemplace la versión en borrador existente.',
  /** Title for dialog when copying version to draft that already exists */
  'copy-to-draft-dialog.title': 'La versión en borrador ya existe',

  /** Text for when a release / document was created */
  'created': 'Creado <RelativeTime/>',

  /** Activity inspector button text */
  'dashboard.details.activity': 'Actividad',
  /** Label for the "created" metadata in the release detail header zone. */
  'dashboard.details.metadata.created': 'Creado',
  /** Label for the document-count metadata in the release detail header zone. */
  'dashboard.details.metadata.documents': 'Documentos',
  /** Label for the schedule/type metadata in the release detail header zone. */
  'dashboard.details.metadata.schedule': 'Programación',
  /** Label for the validation status metadata in the release detail header zone. */
  'dashboard.details.metadata.status': 'Estado',
  /** Status badge value when the release has no documents to validate. */
  'dashboard.details.metadata.status-empty': 'Sin documentos',
  /** Status badge value when one or more documents have validation errors. */
  'dashboard.details.metadata.status-errors': 'Errores',
  /** Status badge value when every document in the release is valid. */
  'dashboard.details.metadata.status-valid': 'Válido',
  /** Status badge value while document validation is still running. */
  'dashboard.details.metadata.status-validating': 'Validando',
  /** Text for the releases detail screen in the pin release button. */
  'dashboard.details.pin-release': 'Fijar versión al studio',
  /** Text for the releases detail screen when a release was published ASAP */
  'dashboard.details.published-asap': 'Publicado',
  /** Text for the releases detail screen when a release was published from scheduling */
  'dashboard.details.published-on': 'Publicado el {{date}}',
  /** Text for the releases detail screen in the unpin release button. */
  'dashboard.details.unpin-release': 'Desfijar versión del studio',

  /** Label for the button to proceed deleting a release */
  'delete-dialog.confirm-delete-button': 'Sí, eliminar versión',
  /** Description for the dialog confirming the deleting of a release with more than one document */
  'delete-dialog.confirm-delete-description_many': undefined, // 'This will delete {{count}} document versions.'
  /** Description for the dialog confirming the deleting of a release with one document */
  'delete-dialog.confirm-delete-description_one': 'Esto eliminará 1 versión del documento.',
  /** Description for the dialog confirming the deleting of a release with more than one document */
  'delete-dialog.confirm-delete-description_other':
    'Esto eliminará {{count}} versiones de documentos.',
  /** Header for deleting a release dialog */
  'delete-dialog.confirm-delete.header': '¿Estás seguro de que deseas eliminar este release?',

  /** Label when a release has been deleted by a different user */
  'deleted-release': "El release '<strong>{{title}}</strong>' ha sido eliminado",

  /** Text for when there's no changes in a release diff */
  'diff.list-empty': 'La lista de cambios está vacía, ver documento',
  /** Text for when there's no changes in a release diff */
  'diff.no-changes': 'Sin cambios',

  /** Description for discarding a draft of a document dialog */
  'discard-version-dialog.description-draft':
    'Esto eliminará permanentemente todos los cambios realizados en este documento. Esta acción no se puede deshacer.',
  /** Description for discarding a version of a document dialog */
  'discard-version-dialog.description-release':
    "Esto eliminará permanentemente todos los cambios realizados en este documento dentro del release '<strong>{{releaseTitle}}</strong>'. Esta acción no se puede deshacer.",
  /** Title for dialog for discarding a draft of a document */
  'discard-version-dialog.header-draft': '¿Descartar borrador?',
  /** Header for discarding a version from a release of a document dialog */
  'discard-version-dialog.header-release':
    "¿Eliminar el documento del release '<strong>{{releaseTitle}}</strong>'?",
  /** Title for dialog for discarding a draft of a document */
  'discard-version-dialog.title-draft': 'Descartar borrador',
  /** Title for dialog for discarding a version of a document */
  'discard-version-dialog.title-release': 'Eliminar del release',

  /** Preview title for a scheduled draft whose document could not be loaded */
  'document-preview.error': 'No se pudo cargar el documento',
  /** Tooltip for the info icon on a published or archived scheduled draft whose document history has been removed by the history retention policy */
  'document-preview.history-unavailable':
    'El historial de este documento ya no está disponible debido a la política de retención; el documento publicado no se ve afectado',
  /** Tooltip for the info icon on a published or archived scheduled draft whose document history has been removed by the history retention policy, when there is no published document */
  'document-preview.history-unavailable.no-published-document':
    'El historial de este documento ya no está disponible debido a la política de retención',
  /** Preview title for a scheduled draft that has no document */
  'document-preview.no-document': 'No hay ningún documento en esta release',
  /** Preview title for a published or archived scheduled draft whose document history has been removed and that has no published document to show instead */
  'document-preview.no-published-document': 'No hay ningún documento publicado',

  /** Label for when a document in a release has multiple validation warnings */
  'document-validation.error_many': undefined, // '{{count}} validation errors'
  /** Label for when a document in a release has a single validation warning */
  'document-validation.error_one': '{{count}} error de validación',
  /** Label for when a document in a release has multiple validation warnings */
  'document-validation.error_other': '{{count}} errores de validación',
  /** Tooltip for the validation status when a document has no errors (the "ready" state) */
  'document-validation.valid': 'Sin errores de validación',

  /** Label for the button to proceed with duplicating a release */
  'duplicate-dialog.confirm-duplicate-button': 'Sí, duplicar release',
  /** Description for the dialog confirming the duplicate of a release with more than one document */
  'duplicate-dialog.confirm-duplicate-description_many': undefined, // 'This will duplicate the release and the {{count}} document versions.'
  /** Description for the dialog confirming the duplicate of a release with one document */
  'duplicate-dialog.confirm-duplicate-description_one':
    'Esto duplicará el release y la 1 versión del documento.',
  /** Description for the dialog confirming the duplicate of a release with more than one document */
  'duplicate-dialog.confirm-duplicate-description_other':
    'Esto duplicará el release y las {{count}} versiones de documentos.',
  /** Header for the dialog confirming the duplicate of a release */
  'duplicate-dialog.confirm-duplicate-header': '¿Estás seguro de que deseas duplicar este release?',

  /** Title text displayed for technical error details */
  'error-details-title': 'Detalles del error',

  /** Title text when error during release update */
  'failed-edit-title': 'Error al guardar los cambios',

  /** Title text displayed for releases that failed to publish  */
  'failed-publish-title': 'Error al publicar',

  /** Title text displayed for releases that failed to schedule  */
  'failed-schedule-title': 'Error al programar',

  /** Filter tab label for all documents */
  'filter-tab.all': 'Todos',
  /** Filter tab label for documents with validation errors */
  'filter-tab.errors': 'Errores',

  /**The text that will be shown in the footer to indicate the time the release was archived */
  'footer.status.archived': 'Archivado',
  /**The text that will be shown in the footer to indicate the time the release was created */
  'footer.status.created': 'Creado',
  /**The text that will be shown in the footer to indicate the time the release was created */
  'footer.status.edited': 'Editado',
  /**The text that will be shown in the footer to indicate the time the release was published */
  'footer.status.published': 'Publicado',
  /**The text that will be shown in the footer to indicate the time the release was unarchived */
  'footer.status.unarchived': 'Desarchivado',

  /** Label text for the loading state whilst release is being loaded */
  'loading-release': 'Cargando release',

  /** Text for when documents of a release are loading */
  'loading-release-documents': 'Cargando documentos',
  /** Description text for when loading documents on a release failed */
  'loading-release-documents.error.description':
    'No podemos cargar los documentos de este release. Por favor, inténtalo de nuevo más tarde.',
  /** Title text for when loading documents on a release failed */
  'loading-release-documents.error.title': 'Algo salió mal',

  /** Label for title of actions for "when releasing" */
  'menu.group.when-releasing': 'Al publicar el release',
  /** Label for the release menu */
  'menu.label': 'Menú del release',
  /** Tooltip for the release menu */
  'menu.tooltip': 'Acciones',

  /** Text for when no archived releases are found */
  'no-archived-release': 'No hay releases archivados',

  /** Tooltip text when there are no paused scheduled drafts */
  'no-paused-release': 'No hay borradores programados en pausa',

  /** Text for when no releases are found */
  'no-releases': 'No hay releases',

  /** Text for when no scheduled drafts are found */
  'no-scheduled-drafts': 'No hay borradores programados',

  /** Text for the button name for the release tool */
  'overview.action.documentation': 'Documentación',
  /** Label for the back button on a release detail page (returns to the releases list). The
   * leading arrow already conveys "back", so the label names the destination only. */
  'overview.back-to-all-releases': 'Todos los lanzamientos',
  /** Tooltip for the calendar button in the release overview */
  'overview.calendar.tooltip': 'Ver calendario',
  /** Description for the release tool */
  'overview.description':
    'Los releases son colecciones de cambios en documentos que pueden gestionarse, programarse y revertirse de forma conjunta.',
  /** Text for the placeholder in the search release input  */
  'overview.search-releases-placeholder': 'Buscar releases',
  /** Title for the release tool */
  'overview.title': 'Releases',

  /** Tooltip text for releases that have passed their intended publish date */
  'passed-intended-publish-date': 'Este release ha superado su fecha de publicación prevista',

  /** Tooltip text for scheduled drafts that have passed their intended publish date */
  'passed-intended-publish-date-draft':
    'Este borrador ha superado su fecha de publicación prevista',

  /** Description for when a user doesn't have publish or schedule releases */
  'permission-missing-description':
    'Tu rol actualmente limita lo que puedes ver en este release. Es posible que no puedas publicar ni programar este release.',

  /** Text for when a user doesn't have publish or schedule releases */
  'permission-missing-title': 'Acceso limitado',

  /** Tooltip label when the user doesn't have permission to archive release */
  'permissions.error.archive': 'No tienes permiso para archivar este release',
  /** Tooltip label when the user doesn't have permission to delete release */
  'permissions.error.delete': 'No tienes permiso para eliminar este release',
  /** Tooltip label when the user doesn't have permission for discarding a version */
  'permissions.error.discard-version': 'No tienes permiso para descartar esta versión',
  /** Tooltip label when the user doesn't have permission to duplicate release */
  'permissions.error.duplicate': 'No tienes permiso para duplicar esta release',
  /** Tooltip label when the user doesn't have permission to unarchive release */
  'permissions.error.unarchive': 'No tienes permiso para desarchivar esta release',
  /** Tooltip label when the user doesn't have permission for unpublishing a document */
  'permissions.error.unpublish': 'No tienes permiso para cancelar la publicación de este documento',

  /** Tooltip text for publish release action when there are no documents */
  'publish-action.validation.no-documents': 'No hay documentos para publicar',

  /** Description for the dialog confirming the publish of a release with multiple documents */
  'publish-dialog.confirm-publish-description_many': undefined, // 'The \'<strong>{{title}}</strong>\' release and its {{releaseDocumentsLength}} documents will be published.'
  /** Description for the dialog confirming the publish of a release with one document */
  'publish-dialog.confirm-publish-description_one':
    "La release '<strong>{{title}}</strong>' y su documento serán publicados.",
  /** Description for the dialog confirming the publish of a release with multiple documents */
  'publish-dialog.confirm-publish-description_other':
    "La release '<strong>{{title}}</strong>' y sus {{releaseDocumentsLength}} documentos serán publicados.",
  /** Title for the dialog confirming the publish of a release */
  'publish-dialog.confirm-publish.title':
    '¿Estás seguro de que deseas publicar la release y todas las versiones de los documentos?',
  /** Label for the checkbox in the publish confirmation dialog for also updating existing drafts to match the release */
  'publish-dialog.confirm-publish.update-drafts-checkbox': 'Actualizar borradores existentes',
  /** Description for the update existing drafts checkbox when multiple documents have existing drafts */
  'publish-dialog.confirm-publish.update-drafts-description_many': undefined, // 'The existing drafts of {{draftDocumentsLength}} documents will be discarded so that drafts match the published release. Unpublished draft changes will be lost.'
  /** Description for the update existing drafts checkbox when one document has an existing draft */
  'publish-dialog.confirm-publish.update-drafts-description_one':
    'El borrador existente de {{draftDocumentsLength}} documento será descartado para que los borradores coincidan con la release publicada. Los cambios no publicados del borrador se perderán.',
  /** Description for the update existing drafts checkbox when multiple documents have existing drafts */
  'publish-dialog.confirm-publish.update-drafts-description_other':
    'Los borradores existentes de {{draftDocumentsLength}} documentos serán descartados para que los borradores coincidan con la release publicada. Los cambios no publicados de los borradores se perderán.',
  /** Label for when documents in release have validation errors */
  'publish-dialog.validation.error': 'Algunos documentos tienen errores de validación',
  /** Label for when documents are being validated */
  'publish-dialog.validation.loading': 'Validando documentos...',
  /** Label for the button when the user doesn't have permissions to publish a release */
  'publish-dialog.validation.no-permission': 'No tienes permiso para publicar',

  /** Title for information card on a published release */
  'publish-info.title': 'Esta release se ha publicado correctamente.',

  /** Placeholder title for a release with no title */
  'release-placeholder.title': 'Sin título',

  /** Description for the dialog confirming the revert of a release with multiple documents */
  'revert-dialog.confirm-revert-description_many': undefined, // 'This will revert {{releaseDocumentsLength}} document versions.'
  /** Description for the dialog confirming the revert of a release with multiple documents */
  'revert-dialog.confirm-revert-description_one':
    'Esto revertirá {{releaseDocumentsLength}} versión del documento.',
  /** Description for the dialog confirming the revert of a release with multiple documents */
  'revert-dialog.confirm-revert-description_other':
    'Esto revertirá {{releaseDocumentsLength}} versiones de documentos.',
  /** Error card in the revert dialog when the history needed to revert some documents is no longer available */
  'revert-dialog.confirm-revert.history-unavailable-card_many': undefined, // 'The previous state of {{count}} documents is no longer available in the document history, so the release cannot be reverted.'
  /** Error card in the revert dialog when the history needed to revert some documents is no longer available */
  'revert-dialog.confirm-revert.history-unavailable-card_one':
    'El estado anterior de {{count}} documento ya no está disponible en el historial del documento, por lo que no se puede revertir la release.',
  /** Error card in the revert dialog when the history needed to revert some documents is no longer available */
  'revert-dialog.confirm-revert.history-unavailable-card_other':
    'El estado anterior de {{count}} documentos ya no está disponible en el historial de documentos, por lo que no se puede revertir la release.',
  /** Shown in the revert dialog while the previous state of each document is being looked up */
  'revert-dialog.confirm-revert.resolving': 'Comprobando el historial del documento…',
  /** Checkbox label to confirm whether to create a staged release for revert or immediately revert */
  'revert-dialog.confirm-revert.stage-revert-checkbox-label': 'Revertir la release inmediatamente',
  /** Revert dialog summary line for documents that will be restored to a previous revision */
  'revert-dialog.confirm-revert.summary-restore_many': undefined, // '{{count}} documents will be restored to their last published revision from before this release.'
  /** Revert dialog summary line for documents that will be restored to a previous revision */
  'revert-dialog.confirm-revert.summary-restore_one':
    '{{count}} documento se restaurará a su última revisión publicada anterior a esta release.',
  /** Revert dialog summary line for documents that will be restored to a previous revision */
  'revert-dialog.confirm-revert.summary-restore_other':
    '{{count}} documentos se restaurarán a su última revisión publicada anterior a esta release.',
  /** Revert dialog summary line for documents that will be unpublished because they were not published right before the release */
  'revert-dialog.confirm-revert.summary-unpublish_many': undefined, // '{{count}} documents will be unpublished because they were not published before this release.'
  /** Revert dialog summary line for documents that will be unpublished because they were not published right before the release */
  'revert-dialog.confirm-revert.summary-unpublish_one':
    '{{count}} documento se despublicará porque no estaba publicado antes de esta release.',
  /** Revert dialog summary line for documents that will be unpublished because they were not published right before the release */
  'revert-dialog.confirm-revert.summary-unpublish_other':
    '{{count}} documentos se despublicarán porque no estaban publicados antes de esta release.',
  /** Title for the dialog confirming the revert of a release */
  'revert-dialog.confirm-revert.title':
    "¿Estás seguro de que deseas revertir la release '{{title}}'?",
  /** Error card in the revert dialog when the previous state of some documents could not be determined */
  'revert-dialog.confirm-revert.unresolved-card_many': undefined, // 'The previous state of {{count}} documents could not be determined, so the release cannot be reverted.'
  /** Error card in the revert dialog when the previous state of some documents could not be determined */
  'revert-dialog.confirm-revert.unresolved-card_one':
    'No se pudo determinar el estado anterior de {{count}} documento, por lo que no se puede revertir la release.',
  /** Error card in the revert dialog when the previous state of some documents could not be determined */
  'revert-dialog.confirm-revert.unresolved-card_other':
    'No se pudo determinar el estado anterior de {{count}} documentos, por lo que no se puede revertir la release.',
  /** Warning card text for when immediately revert a release with history */
  'revert-dialog.confirm-revert.warning-card':
    'Se realizaron cambios en los documentos de esta release después de que fueron publicados. Revertir sobrescribirá estos cambios.',

  /** Description of a reverted release */
  'revert-release.description': 'Revertir cambios en las versiones de documentos en "{{title}}".',
  /** Title of a reverted release */
  'revert-release.title': 'Revirtiendo "{{title}}"',

  /** Description for the review changes button in release tool */
  'review.description': 'Añade documentos a esta release para revisar los cambios',
  /** Text for when a document is edited */
  'review.edited': 'Editado <RelativeTime/>',

  /** Schedule release button tooltip when there are no documents to schedule */
  'schedule-action.validation.no-documents': 'No hay documentos para programar',

  /** Schedule release button tooltip when the release is already scheduled */
  'schedule-button-tooltip.already-scheduled': 'Esta versión ya está programada',
  /** Schedule release button tooltip when there are validation errors */
  'schedule-button-tooltip.validation.error': 'Algunos documentos tienen errores de validación',
  /** Schedule release button tooltip when validation is loading */
  'schedule-button-tooltip.validation.loading': 'Validando documentos...',
  /** Schedule release button tooltip when user has no permissions to schedule */
  'schedule-button-tooltip.validation.no-permission': 'No tienes permiso para programar',

  /** Title of unschedule release dialog */
  'schedule-button.tooltip': '¿Estás seguro de que deseas desprogramar la versión?',

  /** Description for the confirm button for scheduling a release */
  'schedule-dialog.confirm-button': 'Sí, programar',
  /** Description for the dialog confirming the publish of a release with multiple documents */
  'schedule-dialog.confirm-description_many': undefined, // 'The <strong>{{title}}</strong> release and its {{count}} document versions will be scheduled.'
  /** Description shown in unschedule relaease dialog */
  'schedule-dialog.confirm-description_one':
    "La versión '<strong>{{title}}</strong>' y su documento se publicarán en la fecha seleccionada.",
  /** Description for the dialog confirming the publish of a release with multiple documents */
  'schedule-dialog.confirm-description_other':
    'La versión <strong>{{title}}</strong> y sus {{count}} versiones de documentos serán programadas.',
  /** Title for unschedule release dialog */
  'schedule-dialog.confirm-title': 'Programar la versión',
  /** Description for warning that the published schedule time is in the past */
  'schedule-dialog.publish-date-in-past-warning': 'Programa para una fecha y hora futura.',
  /** Label for date picker when scheduling a release */
  'schedule-dialog.select-publish-date-label': 'Programar en',

  /** Confirm button text for the schedule unpublish dialog */
  'schedule-unpublish-dialog.confirm': 'Programar despublicación',
  /** Description for the schedule unpublish dialog */
  'schedule-unpublish-dialog.description': 'Selecciona cuándo debe despublicarse este documento.',
  /** Header for the schedule unpublish dialog */
  'schedule-unpublish-dialog.header': 'Programar borrador para despublicación',

  /** Placeholder for search of documents in a release */
  'search-documents-placeholder': 'Buscar documentos',

  /** Text for when the release has no errors found */
  'summary.all-documents-errors-found': 'Todos los documentos validados, se encontraron problemas',
  /** Text for when the release has validated all documents */
  'summary.all-documents-validated': 'Todos los documentos validados, sin problemas encontrados',
  /** Text for when the release was created */
  'summary.created': 'Creado <RelativeTime/>',
  /** Text for when the release is composed of multiple documents */
  'summary.document-count_many': undefined, // '{{count}} documents'
  /** Text for when the release is composed of one document */
  'summary.document-count_one': '{{count}} documento',
  /** Text for when the release is composed of multiple documents */
  'summary.document-count_other': '{{count}} documentos',
  /** Text for when the release has some errors found */
  'summary.errors-found':
    'Para publicar o programar la versión, por favor resuelve los problemas encontrados en los documentos',
  /** Text for when the release has no documents */
  'summary.no-documents': 'Sin documentos',
  /** Description for the empty state when a cardinality-one release has no documents */
  'summary.no-documents-cardinality-one.description':
    'Este borrador programado no contiene un documento. Es posible que haya sido eliminado.',
  /** Title for the empty state when a cardinality-one release has no documents */
  'summary.no-documents-cardinality-one.title': 'No hay documento en esta versión',
  /** Text for when the release has not published */
  'summary.not-published': 'No publicado',
  /** Text for when the release was published */
  'summary.published': 'Publicado <RelativeTime/>',
  /** Text for when the release has validated documents */
  'summary.validated-documents': '{{validatedCount}} de {{totalCount}} documentos validados',
  /** Text for validation loading indicator */
  'summary.validating-documents': 'Validando documentos: {{validatedCount}} de {{totalCount}}',

  /** add action type that will be shown in the table*/
  'table-body.action.add': 'Agregar',
  /** Change action type that will be shown in the table*/
  'table-body.action.change': 'Cambiar',
  /** Change action type that will be shown in the table*/
  'table-body.action.unpublish': 'Despublicar',

  /** Header for the document table in the release tool - action */
  'table-header.action': 'Acción',
  /** Header for the document table in the release tool - Archived */
  'table-header.archivedAt': 'Archivado',
  /** Header for the document table in the release tool - contributors */
  'table-header.contributors': 'Colaboradores',
  /** Header for the document table in the release tool - created by */
  'table-header.created-by': 'Creado por',
  /** Header for the document table in the release tool - document preview */
  'table-header.document': 'Documento',
  /** Header for the document table in the release tool - title */
  'table-header.documents': 'Documentos',
  /** Header for the document table in the release tool - edited */
  'table-header.edited': 'Editado',
  /** Header for the document table - last editor (person) column */
  'table-header.edited-by': 'Editado por',
  /** Header for the paused scheduled drafts table - intended for */
  'table-header.intended-for': 'Destinado a',
  /** Header for the document table - last edited (relative time) column */
  'table-header.last-edited': 'Última edición',
  /** Header for the document table in the release tool - Published */
  'table-header.published-at': 'Publicado',
  /** Header for the document table in the release tool - Published */
  'table-header.publishedAt': 'Publicado',
  /** Header for the scheduled drafts document table in the release tool - published at */
  'table-header.scheduled-draft.published-at': 'Publicado el',
  /** Header for the scheduled drafts document table in the release tool - scheduled for */
  'table-header.scheduled-for': 'Programado para',
  /** Header for the document table in the release tool - time */
  'table-header.time': 'Hora',
  /** Header for the  document table in the release tool - release title */
  'table-header.title': 'Versión',
  /** Header for the document table in the release tool - type */
  'table-header.type': 'Tipo',
  /** Header for the document table in the release tool - variant (which variant a document targets) */
  'table-header.variant': 'Variante',
  /** Header for the document table in the release tool - when */
  'table-header.when': 'Cuándo',

  /** Text for the release time label for scheduled releases  which has not been scheduled yet*/
  'time.estimated': 'Estimado',
  /** Text for the release time label for scheduled releases  which has been scheduled*/
  'time.scheduled': 'Programado',

  /** Text for toast when release failed to archive */
  'toast.archive.error': "Error al archivar '<strong>{{title}}</strong>': {{error}}",
  /** Toast error message when bulk scheduling of active drafts fails */
  'toast.confirm-active-scheduled-drafts.error': 'Error al programar los borradores: {{error}}',
  /** Toast message after copying release ID */
  'toast.copy-release-id.success': 'ID de la versión copiado al portapapeles',
  /** Toast message after copying release link */
  'toast.copy-release-link.success': 'Enlace de la versión copiado al portapapeles',
  /** Toast message after copying release title */
  'toast.copy-release-title.success': 'Título de la versión copiado al portapapeles',
  /** Description for toast when creating new version of document in release failed */
  'toast.create-version.error': 'Error al añadir el documento a la versión: {{error}}',
  /** Description for toast when release deletion failed */
  'toast.delete.error': "Error al eliminar '<strong>{{title}}</strong>': {{error}}",
  /** Description for toast when release is successfully deleted */
  'toast.delete.success': "La versión '<strong>{{title}}</strong>' se eliminó correctamente",
  /** Description for toast when release duplication failed */
  'toast.duplicate.error': "Error al duplicar '<strong>{{title}}</strong>': {{error}}",
  /** Description for toast when release is successfully duplicated */
  'toast.duplicate.success': "La versión '<strong>{{title}}</strong>' fue duplicada. <Link/>",
  /** Link text for toast link to the duplicated release */
  'toast.duplicate.success-link': 'Ver versión duplicada',
  /** Text for toast when release has been reverted immediately */
  'toast.immediate-revert.success': "La versión '{{title}}' se revirtió correctamente",
  /** Text for toast when release failed to publish */
  'toast.publish.error': "Error al publicar '<strong>{{title}}</strong>': {{error}}",
  /** Text for toast when the release was published but the existing drafts could not be updated */
  'toast.publish.update-drafts-error':
    'La versión fue publicada, pero los borradores existentes no pudieron actualizarse: {{error}}',
  /** Text for toast when release has reverted release successfully staged */
  'toast.revert-stage.success':
    "La versión de reversión para '{{title}}' se creó correctamente. <Link/>",
  /** Link text for toast link to the generated revert release */
  'toast.revert-stage.success-link': 'Ver versión de reversión',
  /** Text for toast when release failed to revert */
  'toast.revert.error': 'Error al revertir la versión: {{error}}',
  /** Text for toast when release failed to schedule */
  'toast.schedule.error': "Error al programar '<strong>{{title}}</strong>': {{error}}",
  /** Text for toast when release has been scheduled */
  'toast.schedule.success': "La versión '<strong>{{title}}</strong>' fue programada.",
  /** Text for toast when release failed to unarchive */
  'toast.unarchive.error': "Error al desarchivar '<strong>{{title}}</strong>': {{error}}",
  /** Text for toast when release failed to unschedule */
  'toast.unschedule.error': "Error al desprogramar '<strong>{{title}}</strong>': {{error}}",

  /** Text for tooltip when a release has been scheduled */
  'type-picker.tooltip.scheduled':
    'La versión está programada, desprogramarla para cambiar el tipo',

  /** Text action in unpublish dialog to cancel */
  'unpublish-dialog.action.cancel': 'Cancelar',
  /** Text action in unpublish dialog to unpublish */
  'unpublish-dialog.action.unpublish': 'Sí, cancelar publicación al lanzar',
  /** Description for unpublish dialog, explaining that all changes made to this document will be lost */
  'unpublish-dialog.description.lost-changes':
    'Cualquier cambio realizado en esta versión del documento se perderá.',
  /** Description for the unpublish dialog, explaining that it will create a draft if no draft exists at time of release */
  'unpublish-dialog.description.to-draft':
    'Esto despublicará el documento como parte del lanzamiento <Label>{{title}}</Label>, y creará un borrador si no existe ninguno en el momento del lanzamiento.',
  /** Title for the dialog confirming the unpublish of a release */
  'unpublish-dialog.header': '¿Estás seguro de que deseas despublicar este documento al lanzarlo?',

  /** Text for when a document is unpublished */
  'unpublish.already-unpublished': 'Este documento ya está despublicado.',
  /** Tooltip label for when a document is unpublished */
  'unpublish.no-published-version': 'No existe una versión publicada de este documento.',

  /** Description shown in unschedule relaease dialog */
  'unschedule-dialog.confirm-description':
    'El lanzamiento ya no se publicará en la fecha programada.',
  /** Title for unschedule release dialog */
  'unschedule-dialog.confirm-title': '¿Estás seguro de que deseas desprogramar el lanzamiento?',
})
