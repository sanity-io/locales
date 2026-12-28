import {removeUndefinedLocaleResources} from 'sanity'

export default removeUndefinedLocaleResources({
  /** Label for action "Copy to clipboard", tied to the "Query URL" field. Also used for accessibility purposes on button */
  'action.copy-url-to-clipboard': 'Copiar al portapapeles',
  /**
   * Label for deleting a query
   * @deprecated no longer in use
   */
  'action.delete': 'Eliminar',
  /**
   * Label for editing a query's title
   * @deprecated no longer in use
   */
  'action.edit-title': 'Editar título',
  /**
   * Label for stopping an ongoing listen operation
   * @deprecated no longer in use
   */
  'action.listen-cancel': 'Detener',
  /**
   * Label for setting up a listener
   * @deprecated no longer in use
   */
  'action.listen-execute': 'Escuchar',
  /**
   * Label for query loading table
   * @deprecated no longer in use
   */
  'action.load-queries': 'Cargar consultas',
  /**
   * Label for loading a query
   * @deprecated no longer in use
   */
  'action.load-query': 'Cargar consulta',
  /** Label for cancelling an ongoing query */
  'action.query-cancel': 'Cancelar',
  /** Label for executing the query, eg doing a fetch */
  'action.query-execute': 'Buscar',
  /**
   * Label for saving a query
   * @deprecated no longer in use
   */
  'action.save-personal-copy': 'Guardar copia personal',
  /**
   * Label for saving a personal query
   * @deprecated no longer in use
   */
  'action.save-personal-query': 'Guardar como personal',
  /**
   * Label for saving a query
   * @deprecated no longer in use
   */
  'action.save-query': 'Guardar consulta',
  /**
   * Label for saving a shared query
   * @deprecated no longer in use
   */
  'action.save-shared-query': 'Guardar como compartida',
  /**
   * Label for unsharing a query
   * @deprecated no longer in use
   */
  'action.unshare': 'Dejar de compartir',
  /**
   * Label for updating a query
   * @deprecated no longer in use
   */
  'action.update': 'Actualizar',

  /**
   * Label for actions user can take
   * @deprecated no longer in use
   */
  'label.actions': 'Acciones',
  /**
   * Label for all saved queries
   * @deprecated no longer in use
   */
  'label.all': 'Todas',
  /**
   * Label for saved queries that have been edited
   * @deprecated no longer in use
   */
  'label.edited': 'Editado',
  /**
   * Some features has a "New" label indicating that the feature was recently introduced.
   * This defines what the text of that label is. Keep it short and sweet.
   * @deprecated no longer in use
   */
  'label.new': 'Nuevo',
  /**
   * Label for query type "personal"
   * @deprecated no longer in use
   */
  'label.personal': 'Personal',
  /**
   * Label for savedAt date
   * @deprecated no longer in use
   */
  'label.saved-at': 'Guardado en',
  /**
   * Saved queries
   * @deprecated no longer in use
   */
  'label.saved-queries': 'Consultas guardadas',
  /** Search queries */
  'label.search-queries': 'Buscar consultas',
  /** Share query */
  'label.share': 'Compartir',
  /**
   * Label for query type "shared"
   * @deprecated no longer in use
   */
  'label.shared': 'Compartida',
  /**
   * Label for saved query type "team"
   * @deprecated no longer in use
   */
  'label.team': 'Equipo',
  /** Label for untitled query fallback */
  'label.untitled-query': 'Sin título',

  /** Error message for when the "Params" input are not a valid json */
  'params.error.params-invalid-json': 'Los parámetros no son un JSON válido',
  /** Label for "Params" (parameters) editor/input */
  'params.label': 'Parámetros',

  /** Label for 'Column' indicator when there is an error within the query */
  'query.error.column': 'Columna',
  /** Label for 'Line' indicator when there is an error within the query */
  'query.error.line': 'Línea',
  /** Extra explanation when a 400 is returned for a release perspective on an old API version */
  'query.error.unsupported-release-perspective':
    'Esta versión de la API no admite perspectivas complejas. Usa {{apiVersion}} o una versión posterior.',
  /** Extra explanation when a 400 is returned for a variant on an incompatible API version */
  'query.error.unsupported-variant':
    'Esta versión de la API no admite variantes de contenido. Usa {{apiVersion}} o una versión posterior.',
  /** Label for "Query" editor/input */
  'query.label': 'Consulta',
  /** Label for the "Query URL" field, shown after executing a query, and allows for copying */
  'query.url': 'URL de la consulta',

  /** Label for "End to End time" information of the fetched query */
  'result.end-to-end-time-label': 'Tiempo de principio a fin',
  /** Label for "Execution time" information of the fetched query */
  'result.execution-time-label': 'Ejecución',
  /** Label for "Result" explorer/view */
  'result.label': 'Resultado',
  /** Tooltip text shown when the query result is not encodable as CSV */
  'result.save-result-as-csv.not-csv-encodable': 'El resultado no se puede codificar como CSV',
  /**
   * Label for "Save result as" result action
   * @deprecated no longer in use
   */
  'result.save-result-as-format': 'Guardar resultado como <SaveResultButtons/>',
  /**
   * "Not applicable" message for when there is no Execution time or End to End time information
   * available for the query (eg when the query has not been executed, or errored)
   */
  'result.timing-not-applicable': 'n/a',

  /**
   * Query already saved error label
   * @deprecated no longer in use
   */
  'save-query.already-saved': 'Consulta ya guardada',
  /** Save error label */
  'save-query.error': 'Error al guardar la consulta',
  /**
   * Save personal copy success label
   * @deprecated no longer in use
   */
  'save-query.personal-copy-success': 'Copia personal guardada',
  /** Warning displayed before sharing a query */
  'save-query.share-warning':
    'Las consultas compartidas se almacenan como documentos en tu dataset y cuentan para tu cuota de documentos.',
  /**
   * Save shared query success label
   * @deprecated no longer in use
   */
  'save-query.shared-success': 'Consulta compartida guardada',
  /**
   * Save success label
   * @deprecated no longer in use
   */
  'save-query.success': 'Consulta guardada',
  /**
   * Save unshared query success label
   * @deprecated no longer in use
   */
  'save-query.unshared-success': 'Consulta movida a personal',

  /** Label for the "API version" dropdown in settings */
  'settings.api-version-label': 'Versión de la API',
  /** Tooltip shown when the API version selector is locked because a variant is selected */
  'settings.api-version-locked-for-variant':
    'Cuando se selecciona una variante, la versión de la API debe ser {{apiVersion}}.',
  /**
   * Label for the "Custom API version" input in settings, shown when "other" is chosen as API version
   * @deprecated no longer in use
   */
  'settings.custom-api-version-label': 'Versión personalizada de la API',
  /** Label for the "Dataset" dropdown in vision settings */
  'settings.dataset-label': 'Dataset',
  /** Error label for when the API version in 'Custom API version' input is invalid */
  'settings.error.invalid-api-version': 'Versión de la API inválida',
  /**
   * Label for the "other" versions within the "API version" dropdown
   * @deprecated no longer in use
   */
  'settings.other-api-version-label': 'Otra',
  /**
   * Label for the "Perspective" dropdown in vision settings
   * @see {@link https://www.sanity.io/docs/perspectives}
   */
  'settings.perspective-label': 'Perspectiva',
  /**
   * Notification about previewDrafts to drafts rename
   * @deprecated no longer in use
   */
  'settings.perspective.preview-drafts-renamed-to-drafts.description':
    'La perspectiva "<code>previewDrafts</code>" ha sido renombrada a "<code>drafts</code>" y ahora está en desuso. Este cambio es efectivo para todas las versiones con soporte de perspectiva (>= v2021-03-25).',
  /**
   * Call to action to read the docs related to "Perspectives"
   * @deprecated no longer in use
   */
  'settings.perspectives.action.docs-link': 'Leer documentación',
  /** Option for selecting default perspective */
  'settings.perspectives.default': 'Sin perspectiva (predeterminado de la API)',
  /**
   * Description for popover that explains what "Perspectives" are
   * @deprecated no longer in use
   */
  'settings.perspectives.description':
    'Las perspectivas permiten que tu consulta se ejecute contra diferentes "vistas" del contenido en tu dataset',
  /**
   * Description for upcoming default perspective change
   * @deprecated no longer in use
   */
  'settings.perspectives.new-default.description':
    'La perspectiva predeterminada cambiará de "<code>raw</code>" a "<code>published</code>" en una próxima versión de la API. Por favor, consulte la documentación para más detalles.',
  /**
   * Label for the pinned release perspective
   * @deprecated no longer in use
   */
  'settings.perspectives.pinned-release-label': 'Lanzamiento fijado',
  /** Label for the scheduled drafts perspective */
  'settings.perspectives.scheduled-drafts': 'Borradores programados',
  /**
   * Title for popover that explains what "Perspectives" are
   * @deprecated no longer in use
   */
  'settings.perspectives.title': 'Perspectivas',

  /** Tooltip and accessible label of the `…` buttons that open a menu of more actions */
  'vision.actions.more': 'Más acciones',
  /** Tooltip line of every control that calls Sanity Agent Actions, which bills AI credits */
  'vision.agent-actions.credits': 'Usa un crédito de IA por solicitud',
  /** Under an Agent Actions control: the organization's AI credits balance this month */
  'vision.ai-credits.balance': 'Quedan {{balance}} de {{quota}} créditos de IA este mes.',
  /** Under an Agent Actions control: the credits used beyond the plan's monthly quota */
  'vision.ai-credits.deficit':
    'Se han usado {{used}} créditos de IA este mes, {{deficit}} más de los {{quota}} incluidos.',
  /** Body of the out-of-credits card, with the credits used and the plan's monthly quota */
  'vision.ai-credits.limit.description':
    'Tu organización ha usado {{used}} de sus {{quota}} créditos de IA este mes, por lo que Sanity Agent Actions están en pausa hasta el próximo mes o hasta que se aumente su límite de gasto.',
  /** Body of the out-of-credits card when the usage and the quota are unknown */
  'vision.ai-credits.limit.description-unknown':
    'Tu organización ha alcanzado su límite de gasto de créditos de IA, por lo que Sanity Agent Actions están en pausa hasta el próximo mes o hasta que se aumente el límite.',
  /** Body of the out-of-credits card where a bigger plan comes with more credits */
  'vision.ai-credits.limit.description-upgrade':
    'Tu organización ha usado {{used}} de los {{quota}} créditos de IA que incluye su plan este mes, por lo que Sanity Agent Actions están en pausa hasta el próximo mes o hasta que se mejore el plan.',
  /** Body of the out-of-credits card where a bigger plan comes with more credits, when the usage and the quota are unknown */
  'vision.ai-credits.limit.description-upgrade-unknown':
    'Tu organización ha usado todos los créditos de IA que incluye su plan este mes, por lo que Sanity Agent Actions están en pausa hasta el próximo mes o hasta que se mejore el plan.',
  /** Link in the out-of-credits card to the documentation of AI credits */
  'vision.ai-credits.limit.learn-more': 'Cómo funcionan los créditos de IA',
  /** Button in the out-of-credits card leading to the organization's spending limits in Manage */
  'vision.ai-credits.limit.manage': 'Gestionar créditos de IA',
  /** Title of the card shown where the organization is out of AI credits */
  'vision.ai-credits.limit.title': 'Sin créditos de IA',
  /** Button in the out-of-credits card opening the upsell dialog for a plan with more AI credits */
  'vision.ai-credits.limit.upgrade': 'Mejorar plan',
  /** Link after the AI credits note, to the organization's AI usage in Manage */
  'vision.ai-credits.usage': 'Uso de IA',
  /** Under an Agent Actions control: the credits used, on a plan without a quota */
  'vision.ai-credits.used': 'Se han usado {{used}} créditos de IA este mes.',
  /** Button in the request column's action bar naming the API version requests go out with */
  'vision.api-version.button': 'API {{version}}',
  /** The API version button while queries go through the API CDN */
  'vision.api-version.button-cdn': 'API CDN {{version}}',
  /** The API version button while the "Other" API version input holds an unfinished version */
  'vision.api-version.button-invalid': 'Versión de API incompleta',
  /** Tooltip of the API version button */
  'vision.api-version.tooltip':
    'Las consultas se ejecutan con la versión de API {{version}}. Selecciona para cambiarla en Opciones.',
  /** Tooltip of the API version button while queries go through the API CDN */
  'vision.api-version.tooltip-cdn':
    'Las consultas se ejecutan en la API CDN con la versión de API {{version}}. Selecciona para cambiarla en Opciones.',
  /**
   * Tooltip of the API version button while the API CDN is asked for but the perspective, as the
   * perspective select names it, keeps queries on the API
   */
  'vision.api-version.tooltip-cdn-blocked':
    'Las consultas se ejecutan en la API con la versión de API {{version}}, no en la API CDN: esta no admite la perspectiva {{perspective}}. Selecciona para cambiarla en Opciones.',
  /** Tooltip of the API version button while the "Other" input holds an unfinished version */
  'vision.api-version.tooltip-invalid':
    'La versión de API en Opciones está incompleta, por lo que no se puede obtener nada hasta que se complete.',
  /** Tooltip of the API version button while a selected variant forces the variants API version */
  'vision.api-version.tooltip-locked':
    'Las consultas se ejecutan con la versión de API {{version}}, que necesita la variante seleccionada.',
  /**
   * Tooltip of the API version button while the API version is too old for the tab's perspective,
   * which is left off the queries; the perspective is named as the perspective select names it
   */
  'vision.api-version.tooltip-perspective-not-sent':
    'Las consultas se ejecutan con la versión de API {{version}} sin la perspectiva {{perspective}}, que esta versión no admite. Selecciona para ver el motivo en Opciones.',
  /** When a tab in the Restore tabs drawer was closed; `date` is the date and time */
  'vision.closed-tabs.closed-at': 'Cerrada {{date}}',
  /** Menu item deleting a tab from the Restore tabs drawer for good */
  'vision.closed-tabs.delete': 'Eliminar permanentemente',
  /** Empty state of the Restore tabs drawer */
  'vision.closed-tabs.empty':
    'No hay pestañas cerradas. Las pestañas que cierres se guardan aquí durante 30 días.',
  /** Menu item reopening a tab from the Restore tabs drawer */
  'vision.closed-tabs.restore': 'Restaurar pestaña',
  /** Copy button of a pane header, for a moment after it copied */
  'vision.copied': 'Copiado',
  /** Label of the document after the change in the Delta panel */
  'vision.delta.after': 'Después',
  /** Label of the document before the change in the Delta panel */
  'vision.delta.before': 'Antes',
  /** What the Delta panel does */
  'vision.delta.description':
    'Ejecuta la consulta en modo delta, como lo hacen los webhooks, listeners y Sanity Functions basados en GROQ: before() y after() son un documento antes y después de un cambio, @ es el documento después del cambio y delta::changedAny() los compara. Se ejecuta en el navegador con groq-js. Un lado vacío significa que no hay documento: el cambio lo crea o lo elimina.',
  /** Label of the document ID field in the Delta panel */
  'vision.delta.document-id': 'ID del documento',
  /** Shown when there is a query but no documents to compare */
  'vision.delta.empty':
    'Carga el historial de un documento o escribe los documentos en Antes y Después.',
  /** Shown when the query fails in delta mode */
  'vision.delta.failed': 'No se pudo ejecutar la consulta en modo delta: {{message}}',
  /** Shown when the After document is not valid JSON */
  'vision.delta.invalid-after': 'Después no es un JSON válido: {{message}}',
  /** Shown when the Before document is not valid JSON */
  'vision.delta.invalid-before': 'Antes no es un JSON válido: {{message}}',
  /** Button loading the document's revisions from the History API */
  'vision.delta.load': 'Cargar historial',
  /** Shown when the history could not be loaded */
  'vision.delta.load-failed': 'No se pudo cargar el historial: {{message}}',
  /** A delta filter that is true for the change */
  'vision.delta.matches':
    'Coincide: un webhook o una función con este filtro se ejecuta para este cambio.',
  /** A delta filter that is false for the change */
  'vision.delta.no-match':
    'No coincide: un webhook o una función con este filtro no se ejecuta para este cambio.',
  /** Shown while the query or its params cannot be sent */
  'vision.delta.no-request': 'Corrige la consulta y sus parámetros para ejecutarla en modo delta.',
  /** Heading of the delta result */
  'vision.delta.result': 'Resultado',
  /** The After choice for a change that deletes the document */
  'vision.delta.revision.none-after': 'Nada: el cambio elimina el documento',
  /** The Before choice for a change that creates the document */
  'vision.delta.revision.none-before': 'Nada: el cambio crea el documento',
  /** A revision in the Before and After lists */
  'vision.delta.revision.option': '{{time}} · {{revision}}',
  /** Accessible label for the button that closes the sidebar drawer */
  'vision.drawer.close': 'Cerrar panel',
  /** Button under the query editor that opens the bar changing the query as described */
  'vision.edit.button': 'Editar',
  /** Explanation under the edit query field */
  'vision.edit.description':
    'Las Sanity Agent Actions cambian la GROQ según tu descripción, con los tipos de documento, y el Content Lake comprueba cada intento; cada intento usa un crédito de IA. Sustituye la consulta de esta pestaña y la ejecuta; deshacer en el editor recupera la consulta anterior.',
  /** Shown when the query could not be changed, above the reason */
  'vision.edit.failed': 'No se pudo cambiar la consulta',
  /** Accessible label of the description field in the edit query bar */
  'vision.edit.label': '¿Cómo debería cambiar la consulta?',
  /** Placeholder of the description field in the edit query bar */
  'vision.edit.placeholder':
    'Obtén también el nombre del autor y muestra solo las publicaciones publicadas',
  /** Shown while the first attempt at the changed query is written */
  'vision.edit.progress': 'Cambiando la consulta…',
  /** Button changing the query */
  'vision.edit.submit': 'Editar',
  /** The Copy button in the corner of the query and params editors, for a few seconds after a copy */
  'vision.editor.copied': 'Copiado',
  /** Button in the corner of the query and params editors that reformats their text */
  'vision.editor.format': 'Formatear',
  /** Explanation at the top of the Explain panel */
  'vision.explain.description':
    'El plan de consulta es cómo el Content Lake ejecuta la consulta: qué lee, qué filtra y ordena mientras lee, y qué se deja para los pasos posteriores. Explícame esto hace que Sanity Agent Actions describa la consulta en palabras sencillas, indique si se ejecuta bien y sugiera cómo mejorarla, lo cual usa un crédito de IA.',
  /** Explanation at the top of the Explain panel when the AI explanation is switched off */
  'vision.explain.description-plan':
    'El plan de consulta es cómo el Content Lake ejecuta la consulta: qué lee, qué filtra y ordena mientras lee, y qué se deja para los pasos posteriores.',
  /** Toggle under the explanation showing how the query plan runs the query, step by step */
  'vision.explain.details': 'Cómo se ejecuta, en detalle',
  /** Shown in the Explain panel while the query is empty */
  'vision.explain.empty': 'Escribe una consulta para explicarla.',
  /** Button in the Explain panel asking Agent Actions to explain the query and its plan */
  'vision.explain.explain': 'Explícame esto',
  /** Shown when the explanation could not be written */
  'vision.explain.failed': 'No se pudo explicar la consulta: {{message}}',
  /** Button under the explanation's suggestions that has Agent Actions make them to the query */
  'vision.explain.improve': 'Mejorar consulta',
  /** Explanation under the Improve query button */
  'vision.explain.improve.description':
    'Sanity Agent Actions realiza estos cambios en la GROQ, con los tipos de documento, y el Content Lake comprueba cada intento; cada intento usa un crédito de IA. Reemplaza la consulta de esta pestaña y la ejecuta; deshacer en el editor recupera la consulta anterior.',
  /** Shown when the query could not be improved, above the reason */
  'vision.explain.improve.failed': 'No se pudo mejorar la consulta',
  /** Shown while the first attempt at the improved query is written */
  'vision.explain.improve.progress': 'Mejorando la consulta…',
  /** A count the index computes without reading the documents */
  'vision.explain.insight.aggregate': 'Contado en el índice, sin leer los documentos.',
  /** A subquery the plan runs once for all documents */
  'vision.explain.insight.batched-subquery':
    'La subconsulta se ejecuta una vez para todos los documentos, en una única obtención por lotes, no una vez por documento.',
  /** Part of the filter runs in memory; the expression follows */
  'vision.explain.insight.filter-in-memory':
    'Parte del filtro se ejecuta en memoria, después de leer: primero se lee cada documento que el índice deja pasar, lo que se vuelve lento en datasets grandes. Las uniones (->) y las funciones en un filtro no pueden usar el índice.',
  /** The in-memory filter when the verdict is that the query cannot be faster */
  'vision.explain.insight.filter-in-memory.cannot-improve':
    'Parte del filtro se ejecuta en memoria, después de leer los documentos. Es el trabajo que requieren estos datos y no hay una forma más rápida.',
  /** The index sorts and limits while reading */
  'vision.explain.insight.index-sort-limit':
    'El índice ordena y limita los documentos mientras los lee.',
  /** The plan slices in memory */
  'vision.explain.insight.slice-in-memory':
    'El segmento se toma en memoria después de leer, no como un límite durante la lectura.',
  /** The in-memory slice when the verdict is that the query cannot be faster */
  'vision.explain.insight.slice-in-memory.cannot-improve':
    'El segmento se toma en memoria, después de leer. Es el trabajo que requieren estos datos y no hay una forma más rápida.',
  /** The plan sorts in memory */
  'vision.explain.insight.sort-in-memory':
    'La ordenación se hace en memoria, después de leer todas las coincidencias. Ordena por atributos por los que el índice pueda ordenar.',
  /** The in-memory sort when the verdict is that the query cannot be faster */
  'vision.explain.insight.sort-in-memory.cannot-improve':
    'La ordenación se hace en memoria, después de leer todas las coincidencias. Es el trabajo que requieren estos datos y no hay una forma más rápida.',
  /** Link under the plan insights to the guide on fast queries */
  'vision.explain.insights.guide': 'GROQ de alto rendimiento',
  /** Heading of the plan insights in the Explain panel */
  'vision.explain.insights.title': 'Lo que destaca',
  /** Shown in the Explain panel while there is a query but an option, the API version, is unfinished */
  'vision.explain.invalid-options':
    'Corrige la versión de la API en Opciones para explicar la consulta.',
  /** Shown in the Explain panel while there is a query but the params are not valid */
  'vision.explain.invalid-params': 'Corrige los errores en Parámetros para explicar la consulta.',
  /** Button in the Explain panel fetching the query plan */
  'vision.explain.plan': 'Mostrar el plan de consulta',
  /** Shown when the query plan could not be fetched */
  'vision.explain.plan-failed': 'No se pudo obtener el plan de consulta: {{message}}',
  /** Heading of the query plan in the Explain panel */
  'vision.explain.plan-title': 'Plan de consulta',
  /** Heading of the explanation's list of changes that would make the query faster */
  'vision.explain.suggestions.title': 'Estas son algunas formas de mejorar tu consulta',
  /** Verdict of an explanation: the query does slow work, but there is no faster way to get its data */
  'vision.explain.verdict.cannot-improve':
    'Esta consulta requiere cierto trabajo, pero en realidad no hay una forma más rápida de obtener estos datos',
  /** Verdict of an explanation: a change to the query would make it faster */
  'vision.explain.verdict.improvable': 'Esta consulta puede ser más rápida',
  /** Verdict of an explanation: the query runs well as it is */
  'vision.explain.verdict.performant': 'Esta es una consulta buena y rápida',
  /** Toast shown after a code snippet was copied */
  'vision.export-query.copied': 'Fragmento copiado al portapapeles',
  /** Label for the button that copies a code snippet */
  'vision.export-query.copy': 'Copiar fragmento',
  /** Label for the button that copies every file of a code snippet, each under a comment with its path */
  'vision.export-query.copy-all': 'Copiar todos los archivos',
  /** Accessible label and tooltip of the icon button in a file's header that copies that file */
  'vision.export-query.copy-file': 'Copiar archivo',
  /** Explanation at the top of the export query dialog */
  'vision.export-query.description':
    'Ejecuta esta consulta fuera del studio con uno de estos fragmentos.',
  /** Note under the curl snippet when the query is sent as a request body rather than in the URL */
  'vision.export-query.post-body-note':
    'La consulta y los parámetros suman {{size}} caracteres como parámetros de búsqueda; a partir de {{limit}}, @sanity/client los envía como cuerpo JSON en lugar de en la URL, así que el fragmento hace lo mismo.',
  /** Title of the dialog that exports the query as code snippets */
  'vision.export-query.title': 'Exportar consulta',
  /** Note under a snippet that reads an API token, because its perspective includes drafts or releases */
  'vision.export-query.token-env-note':
    'La perspective {{perspective}} devuelve borradores o versiones de release, que solo puede leer una solicitud autenticada. Establece SANITY_API_TOKEN con un token con acceso de lectura, únicamente en el servidor.',
  /** Toast shown after the generated code was copied */
  'vision.export-types.copied': 'Código copiado al portapapeles',
  /** Label for the button that copies the generated code */
  'vision.export-types.copy': 'Copiar código',
  /** Shown in the types dialog when there is neither a schema evaluation nor a result */
  'vision.export-types.empty':
    'Primero ejecuta la consulta para que haya un resultado del que derivar los tipos.',
  /** Why the workspace schema could not be used for the types; shown under the result fallback note */
  'vision.export-types.schema-unavailable':
    'No se pudo usar el esquema del workspace para esta consulta: {{message}}',
  /** Note shown when the types were derived from the fetched result instead of the schema */
  'vision.export-types.source.result':
    'Inferido a partir del resultado obtenido, ya que la consulta no se pudo evaluar con el esquema del workspace.',
  /** Note shown when the types were derived from the workspace schema */
  'vision.export-types.source.schema':
    'Inferido a partir del esquema del workspace, de la misma forma que lo hace sanity typegen.',
  /** Shown when the schema cannot be evaluated and the shown result belongs to an older query */
  'vision.export-types.stale-result':
    'El resultado mostrado se obtuvo para una consulta o unos parámetros distintos. Primero ejecuta la consulta actual para que haya un resultado del que derivar los tipos.',
  /** Title of the dialog exporting TypeScript types for the result */
  'vision.export-types.title-typescript': 'Exportar TypeScript',
  /** Title of the dialog exporting a Zod schema for the result */
  'vision.export-types.title-zod': 'Exportar Zod',
  /** Button of a library function the query does not declare, which declares it at the top */
  'vision.functions.add': 'Añadir a la consulta',
  /** Shown on a library function the query declares the same way */
  'vision.functions.declared': 'En esta consulta',
  /** Lint action on a call of a library function the query does not declare */
  'vision.functions.editor.add-from-library': 'Declararla',
  /** Note in a function's hover documentation: the API version it needs */
  'vision.functions.editor.api-version': 'Requiere la versión de API {{version}} o posterior',
  /** Detail of a completion for a custom function the query declares */
  'vision.functions.editor.completion-declared': 'en esta consulta',
  /** Detail of a completion for a library function, which declares it too */
  'vision.functions.editor.completion-library': 'de tu biblioteca',
  /** Note in the hover documentation of a custom function the query declares */
  'vision.functions.editor.declared-on': 'Función personalizada, declarada en la línea {{line}}',
  /** Note in the hover documentation of the functions that only work in delta mode */
  'vision.functions.editor.delta-only':
    'Solo funciona en modo delta, donde los webhooks y las Sanity Functions ejecutan sus filtros',
  /** Button over a selected projection in the query editor, turning it into a custom function */
  'vision.functions.editor.extract': 'Extraer a función',
  /** Note in the hover documentation of a library function the query does not declare */
  'vision.functions.editor.in-library':
    'En tu biblioteca de funciones, no declarada en esta consulta',
  /** Link at the end of a built-in function's hover documentation */
  'vision.functions.editor.reference': 'Referencia de funciones de GROQ',
  /** Explanation under the library heading in the Functions panel */
  'vision.functions.library.description':
    'Se guarda en este navegador para todos los dataset del proyecto. Los autocompletados ofrecen estas funciones, y el lint propone declarar una que la consulta llame.',
  /** Shown in the Functions panel while the library is empty */
  'vision.functions.library.empty':
    'Guarda una función que la consulta declare para usarla en otras consultas.',
  /** Heading of the functions library in the Functions panel */
  'vision.functions.library.title': 'Biblioteca',
  /** Shown in the Functions panel while the query declares no custom functions */
  'vision.functions.query.empty':
    'Declara funciones personalizadas al principio de la consulta, o coloca el cursor en una proyección, como author->{name}, y pulsa el botón de extraer sobre el editor ({{shortcut}}).',
  /** Heading of the functions the query declares in the Functions panel */
  'vision.functions.query.title': 'En esta consulta',
  /** Removes a function from the library */
  'vision.functions.remove': 'Quitar de la biblioteca',
  /** Button of a library function the query declares differently, which puts the library's version in */
  'vision.functions.replace': 'Reemplazar en la consulta',
  /** Accessible name of a declared function in the Functions panel, which selects it in the editor */
  'vision.functions.reveal': 'Mostrar {{name}} en el editor',
  /** Button of a function the query declares that is not in the library yet */
  'vision.functions.save': 'Guardar en la biblioteca',
  /** Shown on a function the query declares the way the library has it */
  'vision.functions.saved': 'Guardada',
  /** Button of a function the query declares differently from the library's version */
  'vision.functions.update': 'Actualizar biblioteca',
  /** Button over the query editor that opens the bar writing a query from a description */
  'vision.generate.button': 'Generar',
  /** Closes the generate query bar */
  'vision.generate.close': 'Cerrar',
  /** Explanation under the generate query field */
  'vision.generate.description':
    'Sanity Agent Actions escriben la consulta GROQ a partir de tu descripción y de los tipos de documento, y el Content Lake comprueba cada intento; cada intento consume un crédito de IA. Reemplaza la consulta de esta pestaña y la ejecuta; deshacer en el editor recupera la consulta anterior.',
  /** Shown when no query could be generated, above the reason */
  'vision.generate.failed': 'No se pudo generar la consulta',
  /** Accessible label of the description field in the generate query bar */
  'vision.generate.label': '¿Qué debería obtener la consulta?',
  /** Opens the last rejected attempt, without running it, to fix it by hand */
  'vision.generate.open-anyway': 'Abrir el último intento',
  /** Placeholder of the description field in the generate query bar */
  'vision.generate.placeholder':
    'Los 10 autores más recientes, ordenados por apellido y luego por nombre',
  /** Shown while the first attempt at a query is written */
  'vision.generate.progress': 'Escribiendo la consulta…',
  /** Shown while a rejected attempt is retried */
  'vision.generate.progress-retry': 'Corrigiendo la consulta (intento {{attempt}} de {{max}})…',
  /** Button generating the query */
  'vision.generate.submit': 'Generar',
  /** Link at the bottom of a help popover, to the docs page about what it explains */
  'vision.help.read-docs': 'Leer la documentación',
  /** Heading of the explanation summary an AI improvement of the query followed, in the history */
  'vision.history.ai.explanation': 'Explicación',
  /** In a history entry, what the AI was asked when it fitted the query to the document list */
  'vision.history.ai.fit-document-list':
    'Se pidió cambiar la consulta para que la vista Documentos pueda mostrar su resultado',
  /** Heading of the lint findings Fix with AI was asked to fix, in the history */
  'vision.history.ai.lint-findings': 'Hallazgos de lint',
  /** Where a lint finding Fix with AI was asked to fix is, in the history */
  'vision.history.ai.lint-location': 'Línea {{line}}, columna {{column}}',
  /** Heading of the description the user wrote for Generate query or Edit with AI, in the history */
  'vision.history.ai.prompt': 'Prompt',
  /** Heading of the explanation's suggestions an AI improvement made, in the history */
  'vision.history.ai.suggestions': 'Sugerencias',
  /** Badge on a history entry the API CDN answered */
  'vision.history.cdn': 'API CDN',
  /** Badge on a history entry the API CDN answered from its cache */
  'vision.history.cdn-cache-hit': 'Acierto de caché de CDN',
  /** A history entry whose result differs from the previous result, which is no longer kept */
  'vision.history.changed': 'Modificado',
  /**
   * Toggle on a history entry that shows how its request and result differ from the previous
   * successful fetch
   */
  'vision.history.changes': 'Cambios',
  /** Shown instead of the changes when they could not be loaded or rendered */
  'vision.history.changes-failed': 'No se pudieron mostrar los cambios.',
  /** Button retrying to show the changes of a history entry */
  'vision.history.changes-retry': 'Reintentar',
  /** Above the changes of a history entry: the fetch they are compared with */
  'vision.history.compared-with': 'Comparado con la consulta de las {{time}}',
  /**
   * Label of the diff of the GROQ query in the changes of a history entry an AI action wrote: the
   * query the action started from, and the one it wrote
   */
  'vision.history.diff.ai-query': 'Consulta antes y después de la IA',
  /** Label of the diff of the GROQ params in a history entry's changes */
  'vision.history.diff.params': 'Parámetros',
  /** Label of the diff of the GROQ query in a history entry's changes */
  'vision.history.diff.query': 'Consulta',
  /** Instead of the query diff, when the two queries only differ in whitespace and line breaks */
  'vision.history.diff.query-formatting-only': 'Solo cambió el formato',
  /** Label of the diff of the query result in a history entry's changes */
  'vision.history.diff.result': 'Resultado',
  /**
   * Label of the diff of the request URL in a history entry's changes: the API host, version and
   * dataset, and options such as the perspective
   */
  'vision.history.diff.url': 'URL de la solicitud',
  /** Empty state of the history panel */
  'vision.history.empty': 'Aún no se ha obtenido nada',
  /** Status label for a failed fetch in the history */
  'vision.history.failed': 'Error',
  /** Button putting the hidden fields back into the diff out of a history entry's changes */
  'vision.history.hide-hidden': 'Ocultarlos',
  /** Next to a history entry's changes: the fields the diff leaves out */
  'vision.history.hiding': 'Ocultando {{fields}}',
  /** A history entry whose result only differs from the previous one in hidden fields */
  'vision.history.only-hidden-changed': 'Solo cambiaron campos ocultos',
  /** History reason: Edit with AI changed the tab's query as the user described, and ran it */
  'vision.history.reason.ai.edit': 'Editada con IA',
  /** History reason: AI rewrote the query so its result lists documents, and ran it */
  'vision.history.reason.ai.fit-document-list': 'Actualizada para la lista de documentos con IA',
  /** History reason: Fix with AI in the Lint panel fixed the query's lint findings, and ran it */
  'vision.history.reason.ai.fix-lint': 'Problemas de lint corregidos con IA',
  /** History reason: Generate query wrote a query from the user's description, and ran it */
  'vision.history.reason.ai.generate': 'Generada con IA',
  /** History reason: Improve query made the explanation's suggestions to the query, and ran it */
  'vision.history.reason.ai.improve': 'Mejorada con IA a partir de la explicación',
  /** History reason: a tab opened with a generated query fetched it */
  'vision.history.reason.generated': 'Consulta generada',
  /** History reason: a link to the tool named a query URL, which opened in a tab and ran */
  'vision.history.reason.link': 'Enlace abierto',
  /** History reason: a live event matched the query's sync tags */
  'vision.history.reason.live': 'Actualización en vivo',
  /** History reason: the live connection asked every client to refetch */
  'vision.history.reason.live-restart': 'Conexión en vivo reiniciada',
  /** History reason: a saved query was loaded into a tab that refetches automatically */
  'vision.history.reason.load': 'Consulta cargada',
  /** History reason: the fetch button was pressed */
  'vision.history.reason.manual': 'Botón de obtención',
  /** History reason: dataset, API version or perspective changed while refetching automatically */
  'vision.history.reason.options': 'Opciones modificadas',
  /** History reason: a query URL was pasted into the tab, which runs it */
  'vision.history.reason.paste': 'URL pegada',
  /** History reason: a tab that refetches automatically was opened again, or the studio reloaded */
  'vision.history.reason.resume': 'Reanudada la obtención automática',
  /** History reason: the keyboard shortcut was used */
  'vision.history.reason.shortcut': 'Atajo de teclado',
  /** A history entry whose result is the same as the previous result, for a changed request */
  'vision.history.same-result': 'Mismo resultado',
  /** Button showing the hidden fields in a history entry's changes */
  'vision.history.show-hidden': 'Mostrarlos',
  /** Next to a history entry's changes while the hidden fields are shown */
  'vision.history.showing-hidden': 'Mostrando {{fields}}, ocultos por defecto',
  /** A history entry whose result, or the previous one, is too large to compare */
  'vision.history.too-large': 'Demasiado grande para comparar',
  /** A history entry whose result is the same as the previous result */
  'vision.history.unchanged': 'Sin cambios',
  /** Shown in the Lint panel while the query has no lint findings */
  'vision.lint.empty':
    'No hay hallazgos de lint. Los problemas que el linter de GROQ detecta en la consulta se enumeran aquí mientras escribes; elige uno para seleccionarlo en el editor.',
  /** Button in the Lint panel that fixes the listed problems with Agent Actions */
  'vision.lint.fix': 'Corregir con IA',
  /** Shown when the lint problems could not be fixed, above the reason */
  'vision.lint.fix.failed': 'No se pudieron corregir los problemas',
  /** Opens the last rejected fix, without running it, to finish by hand */
  'vision.lint.fix.open-anyway': 'Abrir el último intento',
  /** Shown while the fixed query is written */
  'vision.lint.fix.progress': 'Corrigiendo la consulta…',
  /** Button in the Lint panel when every listed problem has a suggestion, which it writes in place without Agent Actions */
  'vision.lint.fix.suggestions': 'Aplicar sugerencias',
  /** Where a lint finding sits in the query, shown under its message */
  'vision.lint.position': 'Línea {{line}}, columna {{column}}',
  /** Where a lint finding caused by a param's value is: the param, and the item in it (`type`, `types[1]`) */
  'vision.lint.position-param': 'Parámetros · {{param}}',
  /** Severity badge of a lint finding */
  'vision.lint.severity.error': 'Error',
  /** Severity badge of a lint finding */
  'vision.lint.severity.hint': 'Pista',
  /** Severity badge of a lint finding */
  'vision.lint.severity.info': 'Información',
  /** Severity badge of a lint finding */
  'vision.lint.severity.warning': 'Advertencia',
  /** Lint action writing the type, field or operator a schema finding suggests */
  'vision.lint.use-suggestion': 'Usar {{suggestion}}',
  /** Button in the request column's action bar that refetches automatically */
  'vision.live.button': 'Obtención en vivo',
  /** Tooltip of the Live button while automatic refetching is off */
  'vision.live.button.start': 'Volver a obtener cada vez que cambien los documentos del resultado',
  /** Tooltip of the Stop live button, while the tab refetches automatically */
  'vision.live.button.stop':
    'Dejar de obtener cuando cambien los documentos del resultado. Fetch sigue obteniendo bajo demanda, para resultados que ningún cambio de documento afecta, como now()',
  /** Error shown when the live connection breaks */
  'vision.live.error': 'Actualizaciones en vivo desconectadas: {{message}}',
  /** The Live fetch button while the tab refetches automatically, stopping it */
  'vision.live.stop': 'Detener en vivo',
  /** Button in the Mutate panel adding a mutation to the list */
  'vision.mutate.add': 'Añadir mutación',
  /** Adds a mutation creating a document, with the type of the result's first document */
  'vision.mutate.add.create': 'Crear un documento',
  /** Adds a mutation deleting a document, its ID to fill in */
  'vision.mutate.add.delete': 'Eliminar un documento',
  /** Adds a mutation deleting the documents of the shown result */
  'vision.mutate.add.delete-result': 'Eliminar los documentos del resultado',
  /** Adds a mutation patching a document, its ID to fill in */
  'vision.mutate.add.patch': 'Aplicar un patch a un documento',
  /** Adds a mutation patching the documents of the shown result */
  'vision.mutate.add.patch-result': 'Aplicar un patch a los documentos del resultado',
  /** Shown once the mutations were applied */
  'vision.mutate.applied': undefined, // 'Applied to {{dataset}} in transaction {{transactionId}}. Documents changed: {{count}}.'
  /** Button applying the mutations a dry run showed */
  'vision.mutate.apply': 'Aplicar a {{dataset}}',
  /** Heading of the error shown when applying the mutations failed */
  'vision.mutate.apply-failed': 'No se aplicaron las mutaciones',
  /** Next to Apply while the mutations as they are have had no dry run */
  'vision.mutate.apply-needs-preview':
    'Aplicar envía lo que mostró una prueba: ejecuta una primero.',
  /** Option giving array items without a _key one */
  'vision.mutate.auto-keys': 'Añadir una _key a los elementos de array que no la tengan',
  /** Under the option giving array items a _key */
  'vision.mutate.auto-keys.description':
    'El studio necesita una en cada elemento de array para editarlo.',
  /** Button showing a document's changes in the dry run */
  'vision.mutate.changes': 'Cambios',
  /** Shown instead of a document's changes when they could not be loaded or rendered */
  'vision.mutate.changes-failed': 'No se pudieron mostrar los cambios.',
  /** Button retrying to show a document's changes */
  'vision.mutate.changes-retry': 'Reintentar',
  /** What the Mutate panel does */
  'vision.mutate.description':
    'Escribe mutaciones tal como las acepta la Mutations API, en una lista: create, createOrReplace, createIfNotExists, delete y patch, por ID o mediante una consulta GROQ. Una prueba (dry run) muestra lo que harían con cada documento sin cambiar nada; Aplicar las escribe después en el dataset en una sola transacción, con tu cuenta.',
  /** What the API says went wrong with one of the mutations */
  'vision.mutate.failure-item': 'Mutación {{index}}: {{message}}',
  /** Tooltip and accessible label of the button opening the generate mutations field */
  'vision.mutate.generate.button': 'Generar mutaciones',
  /** Explanation under the generate mutations field */
  'vision.mutate.generate.description':
    'Las Sanity Agent Actions escriben las mutaciones a partir de tu descripción, los documentos del resultado y sus tipos, y una prueba (dry run) comprueba cada intento; cada intento usa un crédito de IA. Sustituyen a las mutaciones de aquí, y deshacer las recupera; no se escribe nada hasta que las apliques.',
  /** Shown when no mutations could be generated, above the reason */
  'vision.mutate.generate.failed': 'No se pudieron generar las mutaciones',
  /** Accessible label of the description field in the generate mutations bar */
  'vision.mutate.generate.label': '¿Qué deben hacer las mutaciones?',
  /** Placeholder of the description field in the generate mutations bar */
  'vision.mutate.generate.placeholder':
    'Cambiar el título de los documentos del resultado a foobar',
  /** Shown while the first attempt at the mutations is written */
  'vision.mutate.generate.progress': 'Escribiendo las mutaciones…',
  /** Shown while an attempt the dry run turned down is retried */
  'vision.mutate.generate.progress-retry':
    'Corrigiendo las mutaciones (intento {{attempt}} de {{max}})…',
  /** Under the dry run: the fields the diffs leave out */
  'vision.mutate.hiding': 'Los cambios omiten {{fields}}, igual que History.',
  /** Shown when the mutations are not valid JSON */
  'vision.mutate.invalid-json': 'Las mutaciones no son JSON válido: {{message}}',
  /** Shown when a mutation does not name exactly one thing to do */
  'vision.mutate.invalid-mutation':
    'La mutación {{index}} necesita exactamente una de estas opciones: create, createOrReplace, createIfNotExists, delete o patch.',
  /** Label of the mutations editor */
  'vision.mutate.mutations': 'Mutaciones',
  /** The dry run touched no documents */
  'vision.mutate.no-documents': 'Las mutaciones no afectan a ningún documento.',
  /** Shown when the JSON is not a list of mutations */
  'vision.mutate.not-a-list':
    'Escribe una lista de mutaciones, una sola mutación o un cuerpo de solicitud con una lista de mutaciones.',
  /** Under the dry run when it touched more documents than it compares */
  'vision.mutate.not-shown': undefined, // 'Documents also touched, not compared here: {{count}}'
  /** A document the mutations create */
  'vision.mutate.operation.create': 'Crear',
  /** A document the mutations delete */
  'vision.mutate.operation.delete': 'Eliminar',
  /** A document the mutations touch without changing its content */
  'vision.mutate.operation.none': 'Sin cambios',
  /** A document the mutations change */
  'vision.mutate.operation.update': 'Actualizar',
  /** Button running the mutations as a dry run */
  'vision.mutate.preview': 'Simulacro',
  /** Heading of the error shown when the dry run failed */
  'vision.mutate.preview-failed': 'El simulacro falló',
  /** Heading of the dry run's outcome */
  'vision.mutate.preview-heading': 'Simulacro',
  /** Shown over a dry run made for other mutations, another dataset or other options */
  'vision.mutate.stale':
    'Las mutaciones, el dataset o las opciones cambiaron después de este simulacro. Ejecútalo de nuevo para aplicarlos.',
  /** How many documents the dry run changes and leaves as they are */
  'vision.mutate.summary': 'Modificados: {{changed}} · Sin modificar: {{unchanged}}',
  /** In the Response panel: whether a cache answered the query */
  'vision.network.cache': 'Caché',
  /** The API CDN answered from its cache */
  'vision.network.cache.hit': 'Acierto',
  /** Under the details of a CDN cache hit */
  'vision.network.cache.hit-explained':
    'El CDN respondió con una respuesta que tenía en caché, desde una ubicación cercana a ti; la consulta no llegó a la API.',
  /** The API CDN answered with a response this session had not seen */
  'vision.network.cache.miss': 'Fallo, hasta donde esta sesión puede saber',
  /** The API answered, which caches nothing */
  'vision.network.cache.none':
    'Ninguna, la API responde a cada solicitud con contenido actualizado',
  /** In the Response panel: the round trip, from sending the query to the end of the response */
  'vision.network.end-to-end-time': 'Tiempo total',
  /** In the Response panel: the endpoint that answered */
  'vision.network.endpoint': 'Respondido por',
  /** The live API answered */
  'vision.network.endpoint.api': 'API',
  /** The API CDN answered */
  'vision.network.endpoint.cdn': 'API CDN',
  /** In the Response panel: the time the query took on the server */
  'vision.network.execution-time': 'Tiempo de ejecución',
  /** In the Response panel: the HTTP method the query was sent with */
  'vision.network.method': 'Método',
  /** The query and its params went in the URL */
  'vision.network.method.get': 'GET, con la consulta y los parámetros en la URL',
  /** The query and its params went in the request body */
  'vision.network.method.post': 'POST, con la consulta y los parámetros como cuerpo JSON',
  /** Under the method of a POST request: why the query was not sent in the URL */
  'vision.network.method.post-explained':
    'La consulta y los parámetros suman {{size}} caracteres como parámetros de búsqueda; a partir de {{limit}}, @sanity/client los envía como cuerpo JSON, ya que la API limita la longitud de una URL. Las opciones permanecen en la URL.',
  /** In the Response panel: the region the query ran in */
  'vision.network.region': 'Región de ejecución de la consulta',
  /** The response did not say where the query ran */
  'vision.network.region.unknown': 'No indicada',
  /**
   * In the Response panel: the round trip and the time on the server
   * @deprecated no longer in use
   */
  'vision.network.timing': 'Tiempo',
  /** In the Response panel: the trace of the request, for Sanity support */
  'vision.network.trace': 'ID de traza',
  /** Tooltip next to the endpoint in the Response panel while queries go to the API */
  'vision.network.use-cdn-hint':
    'Activa Usar la CDN de la API en Opciones para enviar las consultas a través de la CDN.',
  /** Names the info button that shows how to send queries through the API CDN */
  'vision.network.use-cdn-hint.label': 'Acerca de la CDN de la API',
  /** Label of the browser's marker on the Response panel's globe, placed from its time zone */
  'vision.network.you': 'Tú',
  /** Heading of the API version list's dated versions, below its Today option */
  'vision.options.api-version.dated': 'Versiones con fecha',
  /** Under vX in the API version list */
  'vision.options.api-version.experimental': 'Experimental',
  /** Under v1 in the API version list */
  'vision.options.api-version.legacy': 'Heredada, no recomendada',
  /** Under the first option of the API version list, which is today's date */
  'vision.options.api-version.today': 'Hoy',
  /** Under the API version content variants need, in the API version list */
  'vision.options.api-version.variants': 'Necesaria para variantes',
  /** The first and default option of the dataset, perspective and variant menus, which follows the workspace and navbar */
  'vision.options.auto': 'Automático',
  /** What a picker's button shows while Auto is selected; the name is what Auto resolves to */
  'vision.options.auto.button': 'Automático ({{name}})',
  /** Label of the Options field that holds the API CDN switch */
  'vision.options.caching-label': 'Almacenamiento en caché',
  /** Under the dataset menu's Auto option: the workspace's dataset, which it follows */
  'vision.options.dataset.auto.subtitle': 'Dataset del workspace: {{dataset}}',
  /** Shown in the dataset menu when the search matches no dataset */
  'vision.options.dataset.no-matches': 'Ningún dataset coincide',
  /** Heading of the dataset menu's datasets no workspace of this project uses */
  'vision.options.dataset.other-datasets': 'Otros datasets',
  /** Placeholder of the search field at the top of the dataset menu */
  'vision.options.dataset.search-placeholder': 'Buscar datasets',
  /** Heading of the dataset menu's datasets the other workspaces of this project use */
  'vision.options.dataset.workspace-datasets': 'Datasets del workspace',
  /** Label for the "Include content source map" switch */
  'vision.options.include-source-map': 'Incluir content source map',
  /** Description for the "Include content source map" switch, in its info tooltip */
  'vision.options.include-source-map.description':
    'Añade resultSourceMap a la respuesta, que se muestra en la pestaña Content Source Map.',
  /** Under the perspective menu's Auto option; the name is the navbar's perspective */
  'vision.options.perspective.auto.subtitle': 'Sigue al studio: {{name}}',
  /** Under the perspective menu's API default option while the API version does not parse */
  'vision.options.perspective.default.subtitle': 'El valor predeterminado de la versión de la API',
  /**
   * Under the perspective menu's API default option: the perspective the API applies to a query
   * without one, for the selected API version
   */
  'vision.options.perspective.default.subtitle-for-version':
    'Por defecto es {{perspective}} en la versión de API {{apiVersion}}',
  /** Names the help button beside the perspective menu, which explains perspectives */
  'vision.options.perspective.help': 'Acerca de las perspectives',
  /** Heading of the perspective menu's group of perspectives only Vision offers */
  'vision.options.perspective.more': 'Más perspectivas',
  /** Shown in the perspective menu when the search matches no perspective */
  'vision.options.perspective.no-matches': 'Ninguna perspectiva coincide',
  /**
   * Notice in Options while the API version is too old for any perspective, so queries go out
   * without one. The perspective is named as the perspective select names it; the required
   * version is the first one that takes perspectives.
   */
  'vision.options.perspective.not-sent':
    'La perspectiva {{perspective}} no se envía: la versión de API {{apiVersion}} no admite perspectivas, por lo que las consultas se ejecutan sin ninguna. Usa {{requiredApiVersion}} o posterior para aplicarla.',
  /**
   * Notice in Options while the API version is too old for release perspectives (a pinned
   * release, scheduled drafts), so queries go out without a perspective. The required version is
   * the first one that takes releases in a perspective.
   */
  'vision.options.perspective.not-sent-release':
    'La perspectiva {{perspective}} no se envía: la versión de API {{apiVersion}} no admite perspectivas de release, por lo que las consultas se ejecutan sin ninguna. Usa {{requiredApiVersion}} o posterior para aplicarla.',
  /** Under the perspective menu's raw option */
  'vision.options.perspective.raw.subtitle':
    'Todos los documentos tal como están almacenados, incluidos borradores y versiones',
  /** Placeholder of the search field at the top of the perspective menu */
  'vision.options.perspective.search-placeholder': 'Buscar perspectivas',
  /** Label of the switch that sends queries to the API CDN */
  'vision.options.use-cdn': 'Usar la CDN de la API',
  /** Note in the API CDN switch's info tooltip while the studio signs in with a cookie */
  'vision.options.use-cdn.anonymous':
    'Este studio te autentica con una cookie, que la CDN de la API nunca recibe: responde como lo haría a un visitante anónimo, con lo que muestra un dataset público.',
  /**
   * Why the API CDN is asked for but not used: the perspective is the one the perspective
   * select shows, such as "Global (drafts)"
   */
  'vision.options.use-cdn.blocked':
    'La CDN de la API no sirve borradores ni releases, por lo que las consultas con la perspectiva {{perspective}} van a la API. Con published o raw usan la CDN.',
  /** Heading of the notice shown while the perspective keeps queries off the API CDN */
  'vision.options.use-cdn.blocked.title': 'Las consultas van a la API, no a la CDN',
  /** Description of the API CDN switch, in its info tooltip */
  'vision.options.use-cdn.description':
    'Envía la consulta a la CDN de la API, como useCdn: true en @sanity/client, con las perspectivas published y raw: los borradores y releases siempre van a la API. Sus respuestas se almacenan en caché hasta un minuto; el panel Response indica cuándo una proviene de la caché.',
  /** The short line under the API CDN switch; the rest is in its tooltip */
  'vision.options.use-cdn.summary': 'Respuestas en caché, para published y raw',
  /** Button in the API CDN notice switching the tab to the published perspective */
  'vision.options.use-cdn.use-published': 'Usar la perspectiva published',
  /** Label of the variant field */
  'vision.options.variant-label': 'Variante',
  /** Under the variant menu's Auto option; the name is the navbar's variant */
  'vision.options.variant.auto.subtitle': 'Sigue al studio: {{name}}',
  /** Under the variant menu's Auto option while the navbar has no variant selected */
  'vision.options.variant.auto.subtitle-none': 'Sigue al studio, que no tiene ninguna seleccionada',
  /** Variant option sending no variant */
  'vision.options.variant.none': 'Ninguna',
  /** Under the variant menu's None option */
  'vision.options.variant.none.subtitle': 'Consultas sin variante',
  /**
   * Accessible name of the chip in the request column's action bar while the tab queries another
   * dataset than the workspace; the chip shows a database icon and the dataset name
   */
  'vision.overrides.dataset.button': 'Dataset {{dataset}}',
  /** Tooltip of the dataset override chip */
  'vision.overrides.dataset.tooltip':
    'El dataset {{dataset}} difiere del dataset del workspace {{workspaceDataset}}. Selecciona para cambiarlo en Opciones.',
  /**
   * Accessible name of the chip in the request column's action bar while the tab's perspective
   * differs from the navbar's; the chip shows the perspective menu's icon and the perspective name
   */
  'vision.overrides.perspective.button': 'Perspectiva {{perspective}}',
  /** Tooltip of the perspective override chip; both names as the perspective select shows them */
  'vision.overrides.perspective.tooltip':
    'La perspectiva {{perspective}} difiere de la perspectiva global {{globalPerspective}}. Selecciona para cambiarla en Opciones.',
  /** Chip in the request column's action bar while the tab sends no variant but the navbar has one */
  'vision.overrides.variant.button': 'Sin variante',
  /** Tooltip of the variant override chip */
  'vision.overrides.variant.tooltip':
    'Las consultas no envían variante, lo que difiere de la variante global {{variant}}. Selecciona para cambiarlo en Opciones.',
  /** Accessible label for collapsing a bottom panel */
  'vision.panel.collapse': 'Contraer panel',
  /** Label of the Delta tab in the response panel, which tests the query in delta mode */
  'vision.panel.delta': 'Delta',
  /** Accessible label for expanding a bottom panel */
  'vision.panel.expand': 'Expandir panel',
  /** Label of the "Explain" tab in the response panel: the query plan and an explanation */
  'vision.panel.explain': 'Explicar',
  /** Label of the Functions tab in the request panel */
  'vision.panel.functions': 'Funciones',
  /** Label of the "History" tab in the response panel */
  'vision.panel.history': 'Historial',
  /** Label of the "Lint" tab in the request panel, listing the query's lint findings */
  'vision.panel.lint': 'Lint',
  /** Label of the Lint tab when the query has findings. `count` is how many */
  'vision.panel.lint-count': undefined, // 'Lint ({{count}})'
  /** Label of the Mutate tab in the response panel, which runs and applies mutations */
  'vision.panel.mutate': 'Mutar',
  /** Label of the "Options" panel in the request column */
  'vision.panel.options': 'Opciones',
  /** Label of the "Response" tab in the response panel */
  'vision.panel.response': 'Respuesta',
  /** Label of the "Content Source Map" tab in the response panel */
  'vision.panel.source-map': 'Content Source Map',
  /** Button adding an item to a list param in the params form */
  'vision.params-form.add-item': 'Añadir elemento',
  /** Placeholder of a params form field that takes any JSON value */
  'vision.params-form.any-placeholder': 'Cualquier valor JSON; otro texto se envía como cadena',
  /** Accessible label of the button setting a param the query treats as optional to null */
  'vision.params-form.clear': 'Establecer ${{name}} como null',
  /** Accessible label of the info icon showing a params form field's type and usages */
  'vision.params-form.details': 'Acerca de ${{name}}',
  /** Shown in the params form when the query uses no params */
  'vision.params-form.empty':
    'La consulta no usa parámetros. Cada $nombre que contenga tendrá un campo aquí.',
  /** Shown in the params form while the params JSON cannot be parsed */
  'vision.params-form.invalid-json':
    'Los parámetros no son un JSON válido. Corrígelos en la vista JSON para editarlos aquí.',
  /** A boolean param's value is not true or false; it is sent anyway */
  'vision.params-form.invalid.boolean': 'No es true ni false; se envía como {{value}}',
  /** A document type param's value is not a document type of the workspace; it is sent anyway */
  'vision.params-form.invalid.document-type':
    'No es un tipo de documento de este espacio de trabajo; se envía de todos modos',
  /** A whole number param (a slice bound, a count, a field of whole numbers) holds a fraction */
  'vision.params-form.invalid.integer': 'No es un número entero; se envía de todos modos',
  /** A list param's value is not a list; it is sent anyway */
  'vision.params-form.invalid.list': 'No es una lista; se envía como {{value}}',
  /** A number param's value is above the largest value the query or the schema takes */
  'vision.params-form.invalid.max': 'Mayor que {{max}}; se envía de todos modos',
  /** A number param's value is below the smallest value the query or the schema takes */
  'vision.params-form.invalid.min': 'Menor que {{min}}; se envía de todos modos',
  /** A number param's value is not a number; it is sent anyway */
  'vision.params-form.invalid.number': 'No es un número; se envía como texto',
  /** A param's value is not one of the values the schema allows; it is sent anyway */
  'vision.params-form.invalid.option':
    'No es uno de los valores conocidos; se envía de todos modos',
  /** A text param's value is not text; it is sent anyway */
  'vision.params-form.invalid.string': 'No es texto; se envía como {{value}}',
  /** Accessible label of an item input of a list param in the params form */
  'vision.params-form.item-label': '${{name}}, elemento {{index}}',
  /** Placeholder of an item input of a list param in the params form */
  'vision.params-form.item-placeholder': 'Elemento',
  /**
   * Shown under a list param in the Form view when it has more items than the form renders.
   * Switch to the JSON view to edit the rest.
   */
  'vision.params-form.list-truncated': undefined, // 'Showing the first {{shown}} of {{count}} items. Switch to JSON to edit the rest.'
  /** Shown in the params form when the workspace schema could not be read */
  'vision.params-form.no-schema':
    'Los tipos provienen únicamente de la consulta: no se pudo leer el esquema del espacio de trabajo.',
  /** Shown in the params form while the params JSON is valid but not an object, such as a list; fields would replace it */
  'vision.params-form.not-an-object':
    'Los parámetros no son un objeto JSON, por lo que se envían como {}. Cámbielos a un objeto en la vista JSON para editarlos aquí.',
  /** Placeholder of a params form field without a value, and the state of an unset boolean */
  'vision.params-form.not-set': 'Sin establecer',
  /** Placeholder of a params form field whose param is null; typing sends text instead */
  'vision.params-form.null': 'null',
  /** Accessible label of the preview of an object param, which opens a dialog to edit its keys */
  'vision.params-form.object.edit': 'Editar {{name}}',
  /** In the dialog of an object param whose keys are neither read by the query nor set */
  'vision.params-form.object.empty':
    'La consulta no lee ninguna clave de este parámetro. Use el JSON de parámetros para añadir algunas.',
  /** Button removing a param the query does not use from the params */
  'vision.params-form.remove': 'Quitar',
  /** Button removing every param the query does not use from the params */
  'vision.params-form.remove-all': 'Quitar todo',
  /** Accessible label of the button removing an item from a list param */
  'vision.params-form.remove-item': 'Quitar elemento',
  /** Tooltip of the alert icon of a params form field whose param has no value */
  'vision.params-form.required': 'La consulta falla hasta que este parámetro tenga un valor',
  /** Shown in the params form when the query does not parse */
  'vision.params-form.syntax-error':
    'La consulta no se puede analizar, por lo que sus parámetros se muestran sin tipos.',
  /** In the details tooltip of a params form field: the type of value the query expects */
  'vision.params-form.type-detail': 'tipo: {{type}}',
  /** Type hint of a params form field: any JSON value */
  'vision.params-form.type.any': 'cualquier valor JSON',
  /** Type hint of a params form field: true or false */
  'vision.params-form.type.boolean': 'verdadero o falso',
  /** Type hint of a params form field: an ISO 8601 date and time */
  'vision.params-form.type.datetime': 'fecha y hora (ISO 8601)',
  /** Type hint of a params form field: a document ID */
  'vision.params-form.type.document-id': 'ID de documento',
  /** Type hint of a params form field: one of the workspace's document types */
  'vision.params-form.type.document-type': 'tipo de documento',
  /** Type hint of a params form field: a whole number */
  'vision.params-form.type.integer': 'número entero',
  /** Type hint of a params form field: a list of values */
  'vision.params-form.type.list': 'lista, cada {{type}}',
  /** Type hint of a params form field: a number with a largest value */
  'vision.params-form.type.max': '{{type}}, como máximo {{max}}',
  /** Type hint of a params form field: a number with a smallest value */
  'vision.params-form.type.min': '{{type}}, como mínimo {{min}}',
  /** Type hint of a params form field: a number */
  'vision.params-form.type.number': 'número',
  /** Type hint of a params form field: an object whose keys the query reads */
  'vision.params-form.type.object': 'objeto',
  /** Type hint of a params form field: one of the values the schema allows */
  'vision.params-form.type.options': undefined, // '{{type}}, one of {{count}} values'
  /** Type hint of a params form field: a number between a smallest and a largest value */
  'vision.params-form.type.range': '{{type}}, de {{min}} a {{max}}',
  /** Type hint of a params form field: text */
  'vision.params-form.type.string': 'texto',
  /** Accessible label of the info icon by the unused params heading, about where types come from */
  'vision.params-form.types-details': 'Acerca de los tipos de parámetros',
  /** Heading of the params the query does not use, listed in the params form */
  'vision.params-form.unused': 'No utilizados por la consulta',
  /** Before the expressions that use a param, in the params form */
  'vision.params-form.used-in': 'Usado en',
  /** Accessible label of the `…` menu next to the params view tabs */
  'vision.params.actions': 'Acciones de parámetros',
  /** Accessible label of the button next to the params view tabs that copies the params */
  'vision.params.copy': 'Copiar parámetros',
  /** Accessible name of the params JSON editor */
  'vision.params.editor': 'Parámetros de la consulta, JSON',
  /** Menu item in the params `…` menu exporting TypeScript types for the params */
  'vision.params.export-typescript': 'Exportar TypeScript…',
  /** Tooltip of the params export menu items when the query uses no params */
  'vision.params.export-unavailable': 'La consulta no usa parámetros para los que exportar tipos',
  /** Menu item in the params `…` menu exporting a Zod schema for the params */
  'vision.params.export-zod': 'Exportar Zod…',
  /** Note at the top of the dialog exporting types for the params */
  'vision.params.export.source':
    'Inferido a partir de cómo la consulta usa cada parámetro, según el esquema del workspace, del mismo modo en que el formulario de parámetros los tipifica.',
  /** Shown in the params export dialog when the workspace schema could not be read */
  'vision.params.export.source-no-schema':
    'Inferido a partir de cómo la consulta usa cada parámetro. No se pudo leer el esquema del workspace, por lo que los parámetros comparados con campos se tipifican solo hasta donde lo indica la consulta.',
  /** Caution in the params export dialog when the query does not parse */
  'vision.params.export.syntax-error':
    'La consulta no se puede analizar, por lo que sus parámetros se tipifican como unknown hasta que se pueda.',
  /** Title of the dialog exporting TypeScript types for the params */
  'vision.params.export.title-typescript': 'Exportar parámetros como TypeScript',
  /** Title of the dialog exporting a Zod schema for the params */
  'vision.params.export.title-zod': 'Exportar parámetros como Zod',
  /** Accessible label of the button next to the params view menu that reformats the params JSON */
  'vision.params.format': 'Formatear parámetros',
  /** Accessible label of the params view dropdown, with the view it shows such as JSON */
  'vision.params.view.button': 'Editar parámetros como: {{view}}',
  /** Menu item editing the params as a form inferred from the query */
  'vision.params.view.form': 'Formulario',
  /** Menu item editing the params as JSON */
  'vision.params.view.json': 'JSON',
  /** Accessible label of the menu switching how the params are edited */
  'vision.params.view.label': 'Editar parámetros como',
  /** Toast shown after a query URL was pasted and loaded into the tab */
  'vision.paste.parsed': 'Consulta cargada desde la URL pegada',
  /** Toast shown after a curl command for a query was pasted and loaded into the tab */
  'vision.paste.parsed-curl': 'Consulta cargada desde el comando cURL pegado',
  /** Toast shown when a pasted URL used a content variant the tab does not send */
  'vision.paste.unavailable-variant':
    'La URL pegada usaba la variante "{{variant}}"; selecciónala en la barra de navegación para ejecutar la consulta con ella.',
  /** Toast shown when the dataset of a pasted URL is not available here */
  'vision.paste.unknown-dataset':
    'El dataset "{{dataset}}" de la URL pegada no está disponible aquí; se mantiene el actual.',
  /** Toast shown when the perspective of a pasted URL cannot be used */
  'vision.paste.unsupported-perspective':
    'La perspectiva de la URL pegada no es compatible aquí; se mantiene la actual.',
  /** Toast shown when a pasted URL used a content variant, but this workspace has variants switched off */
  'vision.paste.variants-disabled':
    'La URL pegada usaba la variante "{{variant}}"; este espacio de trabajo tiene las variantes desactivadas, por lo que la consulta se ejecuta sin ella.',
  /** Accessible label for the query actions menu */
  'vision.query.actions': 'Acciones de consulta',
  /** Tooltip when automatic refetching is not available for the API version */
  'vision.query.auto-refetch.unsupported':
    'La recarga automática requiere la versión de API v2021-03-25 o posterior.',
  /** Accessible label of the button in the query editor's corner that copies the query */
  'vision.query.copy': 'Copiar consulta',
  /** Accessible name of the query editor */
  'vision.query.editor': 'Consulta GROQ',
  /** Menu item opening the export query dialog */
  'vision.query.export': 'Exportar consulta…',
  /** Accessible label of the button in the query editor's corner that reformats the query */
  'vision.query.format': 'Formatear consulta',
  /** Toast shown when the query could not be reformatted */
  'vision.query.prettify.failed': 'No se pudo formatear la consulta',
  /** The Fetch button while a fetch is running, stopping it; paired with Stop live */
  'vision.query.stop': 'Detener',
  /** Tooltip and accessible label of the Stop button, which stops the running fetch only */
  'vision.query.stop.description': 'Detener la obtención',
  /**
   * Button next to Fetch in the classic tool that switches to the redesigned one
   * @deprecated no longer in use
   */
  'vision.redesign.try': 'Probar el nuevo diseño',
  /**
   * Tooltip of the button next to Fetch in the classic tool that switches to the redesign
   * @deprecated no longer in use
   */
  'vision.redesign.try.description':
    'Cambia al nuevo Vision rediseñado, en beta. Puedes volver al anterior en cualquier momento desde su barra lateral.',
  /** Empty state of the response panel before anything was fetched */
  'vision.response.empty': 'Aún no se ha obtenido nada',
  /** Label for the payload size in the response tab */
  'vision.response.payload-size': 'Tamaño de la carga útil',
  /** Label for the sync tags in the response tab */
  'vision.response.sync-tags': 'Etiquetas de sincronización',
  /** Shown when the response carried no sync tags */
  'vision.response.sync-tags.none': 'No hay etiquetas de sincronización en la respuesta',
  /** Tooltip of a sync tag that stands for the whole of another dataset, read through a cross-dataset reference */
  'vision.response.sync-tags.other-dataset':
    'Esta etiqueta abarca todo el dataset “{{dataset}}”, leído mediante una referencia entre datasets. Con Sanity Live o live fetch, cualquier cambio en ese dataset provoca una nueva obtención.',
  /** Under the sync tags when some of them stand for nothing the lookup could find */
  'vision.response.sync-tags.partly-resolved': undefined, // '{{count}} of {{total}} sync tags could not be resolved and are shown as they came.'
  /** Under the sync tags when looking up what they stand for failed */
  'vision.response.sync-tags.resolve-failed':
    'No se pudieron resolver las etiquetas de sincronización: {{message}}',
  /** Under the sync tags while the lookup of what they stand for is running */
  'vision.response.sync-tags.resolving': 'Resolviendo etiquetas de sincronización…',
  /** Tooltip of the Sync tags label while it shows what the tags stand for */
  'vision.response.sync-tags.show-raw': 'Mostrar las etiquetas de sincronización tal como llegaron',
  /** Tooltip of the Sync tags label while it shows the tags as they came */
  'vision.response.sync-tags.show-resolved':
    'Mostrar lo que representan las etiquetas de sincronización',
  /** Tooltip of a sync tag the lookup could not resolve */
  'vision.response.sync-tags.unresolved':
    'Sin resolver: ningún tipo, slug, documento o dataset que la consulta compara o lee respondió con esta etiqueta dentro de los {{budget}} intentos de la búsqueda.',
  /** Tooltip of the sync tag that stands for the whole dataset, the `*` or `ALL` tag */
  'vision.response.sync-tags.wildcard':
    'Esta etiqueta abarca todo el dataset. Con Sanity Live o live fetch, cualquier cambio en el dataset provoca una nueva obtención.',
  /** Under the query URL when the request went out as a POST body rather than that URL */
  'vision.response.url.sent-as-post':
    'Enviado como cuerpo POST: la consulta y los parámetros son demasiado largos para una URL, así que @sanity/client los envió como JSON. Pegar esta URL en Vision sigue cargando la consulta.',
  /** Toast shown after the whole result was copied from the result tree or graph */
  'vision.result.copied': 'Resultado copiado al portapapeles',
  /** Toast shown after a value in the result was copied, with its path such as [0].author.name */
  'vision.result.copied-value': 'Se copió {{path}}',
  /**
   * Button in the result's action bar copying the result as JSON
   * @deprecated no longer in use
   */
  'vision.result.copy': 'Copiar resultado',
  /** Button next to each property in the result tree, copying its value */
  'vision.result.copy-value': 'Copiar valor',
  /** Toast confirming the document list copied a document's ID */
  'vision.result.documents.copied-id': 'Se copió {{id}}',
  /** Button on a row of the document list copying the document's ID */
  'vision.result.documents.copy-id': 'Copiar ID',
  /** Empty state of a document list whose result lists no documents */
  'vision.result.documents.empty': 'El resultado no incluye ningún documento',
  /** Button in the document list that has Agent Actions change the query for the list to show it */
  'vision.result.documents.fit': 'Actualizar consulta con IA',
  /** Shown beside the button over a list whose rows lack attributes the list shows, which it names */
  'vision.result.documents.fit.description':
    'Estas filas no tienen {{fields}}. Agent Actions puede añadirlos a la consulta, conservando su filtro y sus comentarios; cada intento consume un crédito de IA.',
  /** Shown under the expected shape when the result is not a document list */
  'vision.result.documents.fit.description-invalid':
    'Agent Actions puede cambiar la consulta para que liste documentos, conservando su filtro y sus comentarios; cada intento consume un crédito de IA.',
  /** Shown when the query could not be changed for the document list, above the reason */
  'vision.result.documents.fit.failed': 'No se pudo actualizar la consulta',
  /** Shown while the first attempt at the query for the document list is written */
  'vision.result.documents.fit.progress': 'Actualizando la consulta de la lista…',
  /** Shown when some items of the result have no _id, with how many and how many items there are */
  'vision.result.documents.invalid.missing-id': undefined, // '{{count}} of {{total}} items have no _id, so Documents cannot list them. _id is required. _type, title, subtitle and media are optional. Expected shape:'
  /** Shown when the result is not an array, so Documents cannot list it */
  'vision.result.documents.invalid.not-array':
    'Este resultado no es un array, por lo que Documents no puede listarlo. _id es obligatorio. _type, title, subtitle y media son opcionales. Estructura esperada:',
  /** Button on a row of the document list opening the document in a new browser tab */
  'vision.result.documents.open-new-tab': 'Abrir en una pestaña nueva',
  /** Tooltip and accessible label of the button after an `_id` or `_ref` in the result tree, opening that document */
  'vision.result.edit-document': 'Editar documento',
  /** Accessible name of the read-only editor showing the result as JSON */
  'vision.result.editor': 'Resultado, JSON',
  /** Empty state of the result view */
  'vision.result.empty': 'Ejecuta la consulta para ver aquí su resultado',
  /** Menu item saving the result as a CSV file */
  'vision.result.export-csv': 'Guardar como CSV…',
  /** Menu item saving the result as a JSON file */
  'vision.result.export-json': 'Guardar como JSON…',
  /** Menu item opening the TypeScript export dialog */
  'vision.result.export-typescript': 'Exportar TypeScript…',
  /** Menu item opening the Zod export dialog */
  'vision.result.export-zod': 'Exportar Zod…',
  /** Button on a graph node hiding the objects and arrays it holds */
  'vision.result.graph.collapse': 'Ocultar su contenido',
  /** Button on a collapsed graph node showing the objects and arrays it holds again */
  'vision.result.graph.expand': undefined, // 'Show the {{count}} objects and arrays it holds'
  /** Button fitting the whole graph in view */
  'vision.result.graph.fit': 'Ajustar a la vista',
  /** Accessible label of the graph, saying how to move around in it */
  'vision.result.graph.label':
    'Gráfico del resultado: arrastra para moverte y usa la rueda para hacer zoom; con el foco en él, las flechas lo mueven, + y - hacen zoom y 0 lo ajusta',
  /** Ends the note on a graph that leaves part of this result out */
  'vision.result.graph.left-out-hint': 'Las vistas de árbol y JSON lo muestran todo.',
  /** The last row of a graph node with more entries than it lists */
  'vision.result.graph.more': undefined, // '… {{count}} more'
  /** Note on a graph of a result with more objects and arrays than it draws */
  'vision.result.graph.node-limit': 'Solo se dibujan los primeros {{nodes}} objetos y arrays.',
  /**
   * Note on a graph whose objects or arrays have more entries than it lists; the nodes are the
   * ones in this result, each with its number of entries
   */
  'vision.result.graph.partial': 'Solo se muestran las primeras {{rows}} entradas de {{nodes}}.',
  /** After the objects and arrays the note names, how many more list only their first entries */
  'vision.result.graph.partial.more': undefined, // 'and {{count}} more'
  /** An object or array in the note, with how many entries it has (always more than listed) */
  'vision.result.graph.partial.node': '{{name}} ({{entries}} entradas)',
  /** Title of the graph node of the result itself */
  'vision.result.graph.root': 'resultado',
  /** Button zooming into the graph */
  'vision.result.graph.zoom-in': 'Acercar',
  /** Button zooming out of the graph */
  'vision.result.graph.zoom-out': 'Alejar',
  /** Tooltip and accessible label of the result header's menu of export and save options */
  'vision.result.more-actions': 'Más acciones',
  /** Accessible label of the result view dropdown, with the view it shows such as JSON */
  'vision.result.view.button': 'Vista del resultado: {{view}}',
  /** View listing a result shaped `*[]{_id, _type, title?, subtitle?, media?}` as document previews */
  'vision.result.view.documents': 'Documentos',
  /** View showing the result as a graph of its objects and arrays */
  'vision.result.view.graph': 'Grafo',
  /** View showing the result as indented JSON text, to select and copy from */
  'vision.result.view.json': 'JSON',
  /** Accessible label of the menu that switches how the result shows */
  'vision.result.view.label': 'Vista del resultado',
  /** View showing the result as a tree to browse */
  'vision.result.view.tree': 'Árbol',
  /** Empty state of the Shared tabs and Restore tabs drawers when the search matches nothing */
  'vision.saved.empty-search': 'Ninguna pestaña coincide con tu búsqueda',
  /** Toast shown when a shared link names an API version that does not exist */
  'vision.saved.link-invalid-api-version':
    'No se pudo abrir este enlace compartido: "{{apiVersion}}" no es una versión de API válida.',
  /** Toast shown when a shared link has a parameter whose value is not valid JSON */
  'vision.saved.link-invalid-params':
    'No se pudo abrir este enlace compartido: el valor del parámetro "{{param}}" no es JSON válido.',
  /** Toast shown when a shared link carries no query */
  'vision.saved.link-missing-query':
    'No se pudo abrir este enlace compartido: no contiene ninguna consulta.',
  /** Toast shown when a shared link is not the URL of a Content Lake query */
  'vision.saved.link-not-a-query-url':
    'No se pudo abrir este enlace compartido: no es la URL de una consulta.',
  /** Menu item loading a shared tab into the active tab */
  'vision.saved.load-in-current-tab': 'Cargar en la pestaña actual',
  /** Menu item opening a shared tab in a new tab */
  'vision.saved.open-in-new-tab': 'Abrir en una pestaña nueva',
  /** Toast shown when saved queries were opened as tabs, which happens once in each browser */
  'vision.saved.opened-as-tabs': undefined, // 'Saved queries opened as tabs: {{count}}'
  /** Menu item renaming a shared tab */
  'vision.saved.rename': 'Renombrar',
  /** Toast shown when an opened shared tab used a content variant the tab does not send */
  'vision.saved.unavailable-variant':
    'Esta pestaña compartida usaba la variante "{{variant}}"; selecciónala en la barra de navegación para ejecutar la consulta con ella.',
  /** Toast shown when an opened shared tab names a dataset that is not available here */
  'vision.saved.unknown-dataset':
    'El dataset "{{dataset}}" de esta pestaña compartida no está disponible aquí; se mantiene el actual.',
  /** Toast shown when an opened shared tab used a content variant, but this workspace has variants switched off */
  'vision.saved.variants-disabled':
    'Esta pestaña compartida usaba la variante "{{variant}}"; este workspace tiene las variantes desactivadas, por lo que la consulta se ejecuta sin ella.',
  /** Completion detail of a document type name without a title, in `_type == "…"` */
  'vision.schema.editor.document-type': 'Tipo de documento',
  /** Under a field's type in its completion info and hover: the schema types that declare it */
  'vision.schema.editor.field-of': 'Campo de {{types}}',
  /** Link at the end of an operator's hover documentation in the query editor */
  'vision.schema.editor.operator-reference': 'Referencia de operadores de GROQ',
  /** Under a param's type in its hover, when the params give it no value yet */
  'vision.schema.editor.param-not-set':
    'Aún no hay valor en los parámetros; se espera según cómo la consulta lo utiliza',
  /** Under a param's type in its hover: the type is its value in the params */
  'vision.schema.editor.param-value': 'Su valor en los parámetros',
  /** Completion detail of the fields every document or reference has (`_id`, `_ref`) */
  'vision.schema.editor.system-field': 'Campo del sistema',
  /** Explains the settings that switch Vision's AI features off */
  'vision.settings.ai.description':
    'Estas funciones escriben con Sanity Agent Actions y usan los créditos de IA de tu organización. Desactiva las que no quieras; la elección se guarda en este navegador.',
  /** Switch in the settings for editing queries with Agent Actions */
  'vision.settings.ai.edit-query': 'Editar consultas',
  /** Description of the switch for editing queries with Agent Actions */
  'vision.settings.ai.edit-query.description':
    'Editar modifica la consulta según lo que describas.',
  /** Switch in the settings that turns every AI feature on or off */
  'vision.settings.ai.enabled': 'Usar funciones de IA',
  /** Switch in the settings for explaining queries with Agent Actions */
  'vision.settings.ai.explain-query': 'Explicar consultas',
  /** Description of the switch for explaining queries with Agent Actions */
  'vision.settings.ai.explain-query.description':
    'Explícamelo en el panel Explain. El plan de la consulta sigue disponible.',
  /** Switch in the settings for fixing lint problems with Agent Actions */
  'vision.settings.ai.fix-lint': 'Corregir problemas de lint',
  /** Description of the switch for fixing lint problems with Agent Actions */
  'vision.settings.ai.fix-lint.description':
    'Corregir con IA en el panel Lint soluciona los problemas que encontró el linter.',
  /** Switch in the settings for generating mutations with Agent Actions */
  'vision.settings.ai.generate-mutations': 'Generar mutaciones',
  /** Description of the switch for generating mutations with Agent Actions */
  'vision.settings.ai.generate-mutations.description':
    'Generar en el panel Mutate escribe mutaciones a partir de una descripción.',
  /** Switch in the settings for generating queries with Agent Actions */
  'vision.settings.ai.generate-query': 'Generar consultas',
  /** Description of the switch for generating queries with Agent Actions */
  'vision.settings.ai.generate-query.description':
    'Generar escribe la consulta a partir de una descripción.',
  /** Title of the settings that switch Vision's AI features off */
  'vision.settings.ai.title': 'Funciones de IA',
  /** Button in the settings dialog that clears the stored state */
  'vision.settings.clear-storage': 'Borrar almacenamiento',
  /** Confirmation button for clearing the storage */
  'vision.settings.clear-storage.confirm': 'Sí, borrar almacenamiento',
  /** Explanation of what clearing the storage does */
  'vision.settings.clear-storage.description':
    'Elimina la biblioteca de funciones y las pestañas cerradas, y restablece las pestañas abiertas y estos valores predeterminados en este navegador. Las pestañas compartidas se conservan.',
  /** Toast shown after the storage was cleared */
  'vision.settings.clear-storage.success': 'Almacenamiento borrado',
  /** Explanation at the top of the settings dialog */
  'vision.settings.description':
    'Valores predeterminados para las pestañas nuevas. Las pestañas abiertas conservan sus propias opciones.',
  /** Switch in the settings that reformats a prettified query when the query editor is resized */
  'vision.settings.editor.auto-format-on-resize': 'Autoformatear GROQ al cambiar el tamaño',
  /** Description of the switch that reformats a prettified query when the query editor is resized */
  'vision.settings.editor.auto-format-on-resize.description':
    'Cuando el editor de consultas se ensancha o se estrecha, una consulta organizada con Prettify se vuelve a organizar para el nuevo ancho. Las consultas que formateaste tú mismo se dejan como están.',
  /** Title of the settings section about the query editor */
  'vision.settings.editor.title': 'Editor de consultas',
  /** Explains the settings that pick the snippets of the Export query dialog and their order */
  'vision.settings.export-snippets.description':
    'Los fragmentos que ofrece el diálogo Exportar consulta, como pestañas en este orden. Desactiva los que no uses; la elección se guarda en este navegador.',
  /** Accessible label of the button that moves an export snippet one tab later */
  'vision.settings.export-snippets.move-down': 'Mover {{snippet}} hacia abajo',
  /** Accessible label of the button that moves an export snippet one tab earlier */
  'vision.settings.export-snippets.move-up': 'Mover {{snippet}} hacia arriba',
  /** Button that shows every export snippet again, in the default order */
  'vision.settings.export-snippets.reset': 'Restablecer valores predeterminados',
  /** Title of the settings that pick the snippets of the Export query dialog */
  'vision.settings.export-snippets.title': 'Exportar fragmentos',
  /** Explains the setting listing the fields left out of History diffs */
  'vision.settings.history-diff.description':
    'Una ruta de campo por línea. Una ruta coincide en cualquier nivel de profundidad de un resultado, así que _rev oculta la revisión de todos los documentos que contiene. Cada diff aún puede mostrarlos.',
  /** Button restoring the default fields left out of History diffs */
  'vision.settings.history-diff.reset': 'Restablecer a los valores predeterminados',
  /** Label of the setting listing the fields left out of History diffs */
  'vision.settings.history-diff.title': 'Campos ocultos en los diffs del historial',
  /** Switch in the settings that lets the Sync tags row show what each tag stands for */
  'vision.settings.response.resolve-sync-tags': 'Resolver sync tags',
  /** Description of the switch that lets the Sync tags row show what each tag stands for */
  'vision.settings.response.resolve-sync-tags.description':
    'Muestra los documentos que representa cada sync tag en el panel de respuesta: todos los documentos, un tipo, un id o un slug. Haz clic en Sync tags para cambiar a las etiquetas originales. Encontrar los documentos envía algunas consultas adicionales al dataset del que proviene la respuesta.',
  /** Title of the settings section about the Response panel */
  'vision.settings.response.title': 'Panel de respuesta',
  /** Switch in the settings that turns the Content Source Map features on */
  'vision.settings.source-map.enabled': 'Funciones de Content Source Map',
  /** Description of the switch in the settings that turns the Content Source Map features on */
  'vision.settings.source-map.enabled.description':
    'Muestra la opción "Incluir content source map" y la pestaña Content Source Map. Mientras esté desactivado, las consultas y los fragmentos de Exportar consulta nunca solicitan un source map.',
  /** Label of the setting picking the `resultSourceMap` value queries send */
  'vision.settings.source-map.format': 'Formato del source map',
  /** Option of the content source map format setting: `resultSourceMap: true` */
  'vision.settings.source-map.format.default': 'Estándar (true)',
  /** Description of the setting picking the `resultSourceMap` value queries send */
  'vision.settings.source-map.format.description':
    'El valor de resultSourceMap que se envía siempre que una consulta solicita un source map: con "Incluir content source map" activado, desde Obtener source map y en los fragmentos de Exportar consulta.',
  /** Option of the content source map format setting: `resultSourceMap: 'withKeyArraySelector'` */
  'vision.settings.source-map.format.with-key-array-selector':
    'Elementos de array por _key (withKeyArraySelector)',
  /** Title of the settings section about Content Source Maps */
  'vision.settings.source-map.title': 'Content Source Map',
  /** Title of the settings dialog */
  'vision.settings.title': 'Ajustes',
  /** Empty state of the shared tabs panel */
  'vision.shared.empty':
    'Aún no hay pestañas compartidas. Para compartir una con todos los que usan este dataset, usa Compartir pestaña en el menú Más acciones sobre su consulta.',
  /** Shortcut description: close dialogs and menus */
  'vision.shortcuts.close': 'Cerrar diálogos y menús',
  /** Shortcut description: close the query tab that is showing */
  'vision.shortcuts.close-tab': 'Cerrar la pestaña actual',
  /** Shortcut that lists the functions matching the name being typed in the query editor */
  'vision.shortcuts.complete': 'Completar el nombre de una función',
  /** Shortcut description: copy the query, or the params while they have focus */
  'vision.shortcuts.copy-query': 'Copiar la consulta, o los parámetros mientras tienen el foco',
  /** Shortcut that turns the selected projection, or the one around the cursor, into a custom function */
  'vision.shortcuts.extract-function': 'Extraer la proyección en el cursor a una función',
  /** Shortcut description: run the query */
  'vision.shortcuts.fetch': 'Ejecutar la consulta',
  /**
   * Note under the editor shortcuts in the keyboard shortcuts dialog. Tab indents inside the code
   * editors, so the keyboard needs another way out of them
   */
  'vision.shortcuts.leave-editor':
    'Tab sangra dentro de un editor. Para salir de uno con el teclado, pulsa Esc y luego Tab o Shift+Tab en un plazo de dos segundos.',
  /** Shortcut description: open a new query tab */
  'vision.shortcuts.new-tab': 'Abrir una pestaña nueva',
  /** Shortcut description: move the cursor to the next lint finding in the query editor */
  'vision.shortcuts.next-finding': 'Ir al siguiente aviso de lint',
  /** Shortcut description: show the query tab after the current one, the first after the last */
  'vision.shortcuts.next-tab': 'Ir a la pestaña siguiente',
  /** Shortcut description: reformat the query, or the params JSON while it has focus */
  'vision.shortcuts.prettify':
    'Formatear la consulta, o el JSON de los parámetros mientras tiene el foco',
  /** Shortcut description: show the query tab before the current one, the last before the first */
  'vision.shortcuts.previous-tab': 'Ir a la pestaña anterior',
  /**
   * Note under the tab shortcuts in the keyboard shortcuts dialog. Browsers keep VS Code's keys
   * for their own tabs, except in an app window, which has none; `keys` lists them, eg "⌘+N, ⌘+W"
   */
  'vision.shortcuts.tabs-app-window':
    'Las teclas propias de VS Code para pestañas también funcionan en una ventana de aplicación instalada: {{keys}}',
  /** Title of the keyboard shortcuts dialog */
  'vision.shortcuts.title': 'Atajos de teclado',
  /** Sidebar item and drawer title for the tabs closed in the last 30 days, which can be reopened */
  'vision.sidebar.closed-tabs': 'Restaurar pestañas',
  /** Sidebar toggle: show icons only */
  'vision.sidebar.collapse': 'Contraer barra lateral',
  /** Sidebar toggle: show labels next to the icons */
  'vision.sidebar.expand': 'Expandir barra lateral',
  /** Accessible label for the sidebar navigation */
  'vision.sidebar.label': 'Barra lateral de Vision',
  /** Sidebar item opening the settings dialog */
  'vision.sidebar.settings': 'Ajustes',
  /** Sidebar item and drawer title for shared tabs, the tabs stored as shared queries */
  'vision.sidebar.shared-queries': 'Pestañas compartidas',
  /** Sidebar item opening the keyboard shortcuts dialog */
  'vision.sidebar.shortcuts': 'Atajos de teclado',
  /** Accessible name of the read-only editor showing the content source map as JSON */
  'vision.source-map.editor': 'Content source map, JSON',
  /** Empty state of the content source map panel */
  'vision.source-map.empty': 'Esta respuesta no tiene content source map.',
  /** Empty state of the content source map panel after "Fetch source map" came back without one */
  'vision.source-map.empty-after-fetch':
    'La consulta devolvió un resultado sin content source map.',
  /** Button in the content source map panel that runs the query once with a source map */
  'vision.source-map.fetch': 'Obtener source map',
  /** Explains the "Fetch source map" button */
  'vision.source-map.fetch.description':
    'Ejecuta la consulta una vez con un source map, solo para esta pestaña. El resultado y tus opciones no cambian.',
  /** Shown when "Fetch source map" failed; `message` is the error */
  'vision.source-map.fetch.error': 'No se pudo obtener el source map: {{message}}',
  /** Explains the "Include content source map" option, next to the button that shows it */
  'vision.source-map.include-hint':
    'Para obtener un source map en cada ejecución, activa "Include content source map" en Opciones. Los fragmentos de Export query también lo solicitarán.',
  /** Beside the content source map's view menu, when the map came from "Fetch source map" */
  'vision.source-map.one-off': 'Obtenido una vez, hasta la próxima ejecución',
  /** Button in the content source map panel that opens Options on "Include content source map" */
  'vision.source-map.show-option': 'Mostrar opción',
  /** Accessible label of the divider between the result and the response details panel */
  'vision.split.bottom-panel':
    'Cambiar el tamaño del panel de detalles de la respuesta: arrastre o use las teclas de flecha; Inicio y Fin van a los límites, Intro restablece',
  /** Accessible label of the divider between the query editor and the params */
  'vision.split.query-params':
    'Cambiar el tamaño de la consulta y los parámetros: arrastre o use las teclas de flecha; Inicio y Fin van a los límites, Intro restablece',
  /** Accessible label of the divider between the query editor and the request details panel */
  'vision.split.request-bottom-panel':
    'Cambiar el tamaño del panel de detalles de la solicitud: arrastre o use las teclas de flecha; Inicio y Fin van a los límites, Intro restablece',
  /** Accessible label of the divider between the request and response panes */
  'vision.split.request-response':
    'Cambiar el tamaño de los paneles de solicitud y respuesta: arrastre o use las teclas de flecha; Inicio y Fin van a los límites, Intro restablece',
  /** Toast shown when the tab being shared is the same query as one already shared */
  'vision.tabs.already-shared': 'Esta pestaña ya está compartida',
  /** Accessible label for the button closing a query tab */
  'vision.tabs.close-tab': 'Cerrar pestaña',
  /** Accessible label for the list of query tabs */
  'vision.tabs.label': 'Pestañas de consulta',
  /** Accessible label for the button opening a new query tab */
  'vision.tabs.new-tab': 'Nueva pestaña',
  /**
   * Menu item sharing a tab with everyone using the dataset, or sharing a shared tab again after
   * it changed, and the title of the dialog confirming a first share
   */
  'vision.tabs.share': 'Compartir pestaña',
  /** Toast shown when sharing a tab failed */
  'vision.tabs.share-failed': 'No se pudo compartir la pestaña',
  /** Toast shown when a tab was shared */
  'vision.tabs.share-success': 'Pestaña compartida',
  /** Toast shown when a shared tab was shared again, replacing what was shared */
  'vision.tabs.share-update-success': 'Pestaña compartida actualizada',
  /** Accessible label of the icon marking a tab the user shared */
  'vision.tabs.shared': 'Pestaña compartida',
  /** Toast shown when edits to a shared tab could not be saved, so they are undone */
  'vision.tabs.sync-failed': 'No se pudieron guardar tus cambios en la pestaña compartida',
  /** Placeholder of the input renaming a tab */
  'vision.tabs.title-placeholder': 'Título de la pestaña',
  /** Menu item that stops sharing a tab: the tab stays open, only for the user who shared it */
  'vision.tabs.unshare': 'Dejar de compartir pestaña',
  /** Toast shown when unsharing a tab failed */
  'vision.tabs.unshare-failed': 'No se pudo dejar de compartir la pestaña',
  /** Toast shown when a tab was unshared */
  'vision.tabs.unshare-success': 'Pestaña dejada de compartir',
  /** Title of a tab whose query is still empty */
  'vision.tabs.untitled': 'Consulta sin título',
  /** Title the browser shows for the WebMCP tool that lints a query */
  'vision.webmcp.check-query': 'Comprobar una consulta GROQ en Vision',
  /** Title the browser shows for the WebMCP tool that describes the workspace schema */
  'vision.webmcp.describe-schema': 'Describir el esquema en Vision',
  /** Title the browser shows for the WebMCP tool that returns a query plan */
  'vision.webmcp.explain-query': 'Explicar una consulta GROQ en Vision',
  /** Title the browser shows for the WebMCP tool that reads the active Vision tab */
  'vision.webmcp.get-state': 'Leer la pestaña abierta de Vision',
  /** Title the browser shows for the WebMCP tool that opens a query in a new tab */
  'vision.webmcp.open-query': 'Abrir una consulta GROQ en Vision',
  /** Title the browser shows for the WebMCP tool that runs mutations as a dry run */
  'vision.webmcp.preview-mutations': 'Previsualizar mutaciones en Vision',
  /** Title the browser shows for the WebMCP tool that runs a query */
  'vision.webmcp.run-query': 'Ejecutar una consulta GROQ en Vision',
})
