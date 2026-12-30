import {removeUndefinedLocaleResources} from 'sanity'

export default removeUndefinedLocaleResources({
  /** Label for action "Copy to clipboard", tied to the "Query URL" field. Also used for accessibility purposes on button */
  'action.copy-url-to-clipboard': 'Скопировать в буфер обмена',
  /**
   * Label for deleting a query
   * @deprecated no longer in use
   */
  'action.delete': 'Удалить',
  /**
   * Label for editing a query's title
   * @deprecated no longer in use
   */
  'action.edit-title': 'Редактировать название',
  /**
   * Label for stopping an ongoing listen operation
   * @deprecated no longer in use
   */
  'action.listen-cancel': 'Остановить',
  /**
   * Label for setting up a listener
   * @deprecated no longer in use
   */
  'action.listen-execute': 'Слушать',
  /**
   * Label for query loading table
   * @deprecated no longer in use
   */
  'action.load-queries': 'Загрузить запросы',
  /**
   * Label for loading a query
   * @deprecated no longer in use
   */
  'action.load-query': 'Загрузить запрос',
  /** Label for cancelling an ongoing query */
  'action.query-cancel': 'Отмена',
  /** Label for executing the query, eg doing a fetch */
  'action.query-execute': 'Получить',
  /**
   * Label for saving a query
   * @deprecated no longer in use
   */
  'action.save-personal-copy': 'Сохранить личную копию',
  /**
   * Label for saving a personal query
   * @deprecated no longer in use
   */
  'action.save-personal-query': 'Сохранить как личный',
  /**
   * Label for saving a query
   * @deprecated no longer in use
   */
  'action.save-query': 'Сохранить запрос',
  /**
   * Label for saving a shared query
   * @deprecated no longer in use
   */
  'action.save-shared-query': 'Сохранить как общий',
  /**
   * Label for unsharing a query
   * @deprecated no longer in use
   */
  'action.unshare': 'Закрыть общий доступ',
  /**
   * Label for updating a query
   * @deprecated no longer in use
   */
  'action.update': 'Обновить',

  /**
   * Label for actions user can take
   * @deprecated no longer in use
   */
  'label.actions': 'Действия',
  /**
   * Label for all saved queries
   * @deprecated no longer in use
   */
  'label.all': 'Все',
  /**
   * Label for saved queries that have been edited
   * @deprecated no longer in use
   */
  'label.edited': 'Отредактировано',
  /**
   * Some features has a "New" label indicating that the feature was recently introduced.
   * This defines what the text of that label is. Keep it short and sweet.
   * @deprecated no longer in use
   */
  'label.new': 'Новый',
  /**
   * Label for query type "personal"
   * @deprecated no longer in use
   */
  'label.personal': 'Личный',
  /**
   * Label for savedAt date
   * @deprecated no longer in use
   */
  'label.saved-at': 'Сохранено в',
  /**
   * Saved queries
   * @deprecated no longer in use
   */
  'label.saved-queries': 'Сохраненные запросы',
  /** Search queries */
  'label.search-queries': 'Поиск запросов',
  /** Share query */
  'label.share': 'Поделиться',
  /**
   * Label for query type "shared"
   * @deprecated no longer in use
   */
  'label.shared': 'Общий',
  /**
   * Label for saved query type "team"
   * @deprecated no longer in use
   */
  'label.team': 'Команда',
  /** Label for untitled query fallback */
  'label.untitled-query': 'Без названия',

  /** Error message for when the "Params" input are not a valid json */
  'params.error.params-invalid-json': 'Параметры не являются допустимым JSON',
  /** Label for "Params" (parameters) editor/input */
  'params.label': 'Параметры',

  /** Label for 'Column' indicator when there is an error within the query */
  'query.error.column': 'Столбец',
  /** Label for 'Line' indicator when there is an error within the query */
  'query.error.line': 'Строка',
  /** Extra explanation when a 400 is returned for a release perspective on an old API version */
  'query.error.unsupported-release-perspective':
    'Эта версия API не поддерживает сложные перспективы. Используйте {{apiVersion}} или более позднюю версию.',
  /** Extra explanation when a 400 is returned for a variant on an incompatible API version */
  'query.error.unsupported-variant':
    'Эта версия API не поддерживает варианты контента. Используйте {{apiVersion}} или более позднюю версию.',
  /** Label for "Query" editor/input */
  'query.label': 'Запрос',
  /** Label for the "Query URL" field, shown after executing a query, and allows for copying */
  'query.url': 'URL запроса',

  /** Label for "End to End time" information of the fetched query */
  'result.end-to-end-time-label': 'Время от начала до конца',
  /** Label for "Execution time" information of the fetched query */
  'result.execution-time-label': 'Выполнение',
  /** Label for "Result" explorer/view */
  'result.label': 'Результат',
  /** Tooltip text shown when the query result is not encodable as CSV */
  'result.save-result-as-csv.not-csv-encodable':
    'Результат не может быть закодирован в формате CSV',
  /**
   * Label for "Save result as" result action
   * @deprecated no longer in use
   */
  'result.save-result-as-format': 'Сохранить результат как <SaveResultButtons/>',
  /**
   * "Not applicable" message for when there is no Execution time or End to End time information
   * available for the query (eg when the query has not been executed, or errored)
   */
  'result.timing-not-applicable': 'н/д',

  /**
   * Query already saved error label
   * @deprecated no longer in use
   */
  'save-query.already-saved': 'Запрос уже сохранен',
  /** Save error label */
  'save-query.error': 'Ошибка при сохранении запроса',
  /**
   * Save personal copy success label
   * @deprecated no longer in use
   */
  'save-query.personal-copy-success': 'Личная копия сохранена',
  /** Warning displayed before sharing a query */
  'save-query.share-warning':
    'Общие запросы хранятся как документы в вашем наборе данных и учитываются в квоте документов.',
  /**
   * Save shared query success label
   * @deprecated no longer in use
   */
  'save-query.shared-success': 'Общий запрос сохранен',
  /**
   * Save success label
   * @deprecated no longer in use
   */
  'save-query.success': 'Запрос сохранен',
  /**
   * Save unshared query success label
   * @deprecated no longer in use
   */
  'save-query.unshared-success': 'Запрос перемещен в личные',

  /** Label for the "API version" dropdown in settings */
  'settings.api-version-label': 'Версия API',
  /** Tooltip shown when the API version selector is locked because a variant is selected */
  'settings.api-version-locked-for-variant':
    'Когда выбран вариант, версия API должна быть {{apiVersion}}.',
  /**
   * Label for the "Custom API version" input in settings, shown when "other" is chosen as API version
   * @deprecated no longer in use
   */
  'settings.custom-api-version-label': 'Пользовательская версия API',
  /** Label for the "Dataset" dropdown in vision settings */
  'settings.dataset-label': 'Набор данных',
  /** Error label for when the API version in 'Custom API version' input is invalid */
  'settings.error.invalid-api-version': 'Недопустимая версия API',
  /**
   * Label for the "other" versions within the "API version" dropdown
   * @deprecated no longer in use
   */
  'settings.other-api-version-label': 'Другое',
  /**
   * Label for the "Perspective" dropdown in vision settings
   * @see {@link https://www.sanity.io/docs/perspectives}
   */
  'settings.perspective-label': 'Перспектива',
  /**
   * Notification about previewDrafts to drafts rename
   * @deprecated no longer in use
   */
  'settings.perspective.preview-drafts-renamed-to-drafts.description':
    'Перспектива "<code>previewDrafts</code>" была переименована в "<code>drafts</code>" и теперь устарела. Это изменение вступает в силу для всех версий с поддержкой перспектив (>= v2021-03-25).',
  /**
   * Call to action to read the docs related to "Perspectives"
   * @deprecated no longer in use
   */
  'settings.perspectives.action.docs-link': 'Читать документацию',
  /** Option for selecting default perspective */
  'settings.perspectives.default': 'Нет перспективы (по умолчанию API)',
  /**
   * Description for popover that explains what "Perspectives" are
   * @deprecated no longer in use
   */
  'settings.perspectives.description':
    'Перспективы позволяют выполнять запрос к разным "представлениям" содержимого вашего набора данных',
  /**
   * Description for upcoming default perspective change
   * @deprecated no longer in use
   */
  'settings.perspectives.new-default.description':
    'Перспектива по умолчанию изменится с "<code>raw</code>" на "<code>published</code>" в предстоящей версии API. Пожалуйста, смотрите документацию для получения дополнительной информации.',
  /**
   * Label for the pinned release perspective
   * @deprecated no longer in use
   */
  'settings.perspectives.pinned-release-label': 'Закрепленный релиз',
  /** Label for the scheduled drafts perspective */
  'settings.perspectives.scheduled-drafts': 'Запланированные черновики',
  /**
   * Title for popover that explains what "Perspectives" are
   * @deprecated no longer in use
   */
  'settings.perspectives.title': 'Перспективы',

  /** Tooltip and accessible label of the `…` buttons that open a menu of more actions */
  'vision.actions.more': 'Другие действия',
  /** Tooltip line of every control that calls Sanity Agent Actions, which bills AI credits */
  'vision.agent-actions.credits': 'Каждый запрос расходует один ИИ-кредит',
  /** Under an Agent Actions control: the organization's AI credits balance this month */
  'vision.ai-credits.balance': 'Остаток ИИ-кредитов в этом месяце: {{balance}} из {{quota}}.',
  /** Under an Agent Actions control: the credits used beyond the plan's monthly quota */
  'vision.ai-credits.deficit':
    'Использовано ИИ-кредитов в этом месяце: {{used}}. Это на {{deficit}} больше включённого объёма ({{quota}}).',
  /** Body of the out-of-credits card, with the credits used and the plan's monthly quota */
  'vision.ai-credits.limit.description':
    'В этом месяце ваша организация использовала ИИ-кредиты: {{used}} из {{quota}}, поэтому Sanity Agent Actions приостановлены до следующего месяца или до повышения лимита расходов.',
  /** Body of the out-of-credits card when the usage and the quota are unknown */
  'vision.ai-credits.limit.description-unknown':
    'Ваша организация достигла лимита расходов на ИИ-кредиты, поэтому Sanity Agent Actions приостановлены до следующего месяца или до повышения лимита.',
  /** Body of the out-of-credits card where a bigger plan comes with more credits */
  'vision.ai-credits.limit.description-upgrade':
    'В этом месяце ваша организация использовала ИИ-кредиты, включённые в тарифный план: {{used}} из {{quota}}, поэтому Sanity Agent Actions приостановлены до следующего месяца или до перехода на более высокий тарифный план.',
  /** Body of the out-of-credits card where a bigger plan comes with more credits, when the usage and the quota are unknown */
  'vision.ai-credits.limit.description-upgrade-unknown':
    'Ваша организация использовала все ИИ-кредиты, включённые в тарифный план на этот месяц, поэтому Sanity Agent Actions приостановлены до следующего месяца или до перехода на более высокий тарифный план.',
  /** Link in the out-of-credits card to the documentation of AI credits */
  'vision.ai-credits.limit.learn-more': 'Как работают ИИ-кредиты',
  /** Button in the out-of-credits card leading to the organization's spending limits in Manage */
  'vision.ai-credits.limit.manage': 'Управление ИИ-кредитами',
  /** Title of the card shown where the organization is out of AI credits */
  'vision.ai-credits.limit.title': 'ИИ-кредиты закончились',
  /** Button in the out-of-credits card opening the upsell dialog for a plan with more AI credits */
  'vision.ai-credits.limit.upgrade': 'Повысить тариф',
  /** Link after the AI credits note, to the organization's AI usage in Manage */
  'vision.ai-credits.usage': 'Использование ИИ',
  /** Under an Agent Actions control: the credits used, on a plan without a quota */
  'vision.ai-credits.used': 'Использовано ИИ-кредитов в этом месяце: {{used}}.',
  /** Button in the request column's action bar naming the API version requests go out with */
  'vision.api-version.button': 'API {{version}}',
  /** The API version button while queries go through the API CDN */
  'vision.api-version.button-cdn': 'API CDN {{version}}',
  /** The API version button while the "Other" API version input holds an unfinished version */
  'vision.api-version.button-invalid': 'Версия API не завершена',
  /** Tooltip of the API version button */
  'vision.api-version.tooltip':
    'Запросы выполняются с версией API {{version}}. Нажмите, чтобы изменить её в параметрах.',
  /** Tooltip of the API version button while queries go through the API CDN */
  'vision.api-version.tooltip-cdn':
    'Запросы выполняются через API CDN с версией API {{version}}. Нажмите, чтобы изменить это в параметрах.',
  /**
   * Tooltip of the API version button while the API CDN is asked for but the perspective, as the
   * perspective select names it, keeps queries on the API
   */
  'vision.api-version.tooltip-cdn-blocked':
    'Запросы выполняются через API с версией API {{version}}, а не через API CDN: он не поддерживает perspective {{perspective}}. Нажмите, чтобы изменить это в параметрах.',
  /** Tooltip of the API version button while the "Other" input holds an unfinished version */
  'vision.api-version.tooltip-invalid':
    'Версия API в параметрах указана не полностью, поэтому получить данные нельзя, пока вы её не допишете.',
  /** Tooltip of the API version button while a selected variant forces the variants API version */
  'vision.api-version.tooltip-locked':
    'Запросы выполняются с версией API {{version}}, необходимой для выбранного варианта.',
  /**
   * Tooltip of the API version button while the API version is too old for the tab's perspective,
   * which is left off the queries; the perspective is named as the perspective select names it
   */
  'vision.api-version.tooltip-perspective-not-sent':
    'Запросы выполняются с версией API {{version}} без perspective {{perspective}}, которую эта версия не поддерживает. Нажмите, чтобы узнать причину в параметрах.',
  /** When a tab in the Restore tabs drawer was closed; `date` is the date and time */
  'vision.closed-tabs.closed-at': 'Закрыта {{date}}',
  /** Menu item deleting a tab from the Restore tabs drawer for good */
  'vision.closed-tabs.delete': 'Удалить навсегда',
  /** Empty state of the Restore tabs drawer */
  'vision.closed-tabs.empty': 'Нет закрытых вкладок. Закрытые вами вкладки хранятся здесь 30 дней.',
  /** Menu item reopening a tab from the Restore tabs drawer */
  'vision.closed-tabs.restore': 'Восстановить вкладку',
  /** Copy button of a pane header, for a moment after it copied */
  'vision.copied': 'Скопировано',
  /** Label of the document after the change in the Delta panel */
  'vision.delta.after': 'После',
  /** Label of the document before the change in the Delta panel */
  'vision.delta.before': 'До',
  /** What the Delta panel does */
  'vision.delta.description':
    'Выполняет запрос в режиме delta, как это делают webhook на базе GROQ, слушатели и Sanity Functions: before() и after() — это документ до и после изменения, @ — документ после него, а delta::changedAny() сравнивает их. Запрос выполняется в браузере с помощью groq-js. Пустая сторона означает отсутствие документа: изменение создаёт или удаляет его.',
  /** Label of the document ID field in the Delta panel */
  'vision.delta.document-id': 'ID документа',
  /** Shown when there is a query but no documents to compare */
  'vision.delta.empty': 'Загрузите историю документа или впишите документы в поля «До» и «После».',
  /** Shown when the query fails in delta mode */
  'vision.delta.failed': 'Не удалось выполнить запрос в режиме delta: {{message}}',
  /** Shown when the After document is not valid JSON */
  'vision.delta.invalid-after': 'Содержимое поля «После» не является допустимым JSON: {{message}}',
  /** Shown when the Before document is not valid JSON */
  'vision.delta.invalid-before': 'Содержимое поля «До» не является допустимым JSON: {{message}}',
  /** Button loading the document's revisions from the History API */
  'vision.delta.load': 'Загрузить историю',
  /** Shown when the history could not be loaded */
  'vision.delta.load-failed': 'Не удалось загрузить историю: {{message}}',
  /** A delta filter that is true for the change */
  'vision.delta.matches':
    'Совпадает: webhook или функция с этим фильтром запускается при этом изменении.',
  /** A delta filter that is false for the change */
  'vision.delta.no-match':
    'Не совпадает: webhook или функция с этим фильтром не запускается при этом изменении.',
  /** Shown while the query or its params cannot be sent */
  'vision.delta.no-request':
    'Исправьте запрос и его параметры, чтобы выполнить его в режиме delta.',
  /** Heading of the delta result */
  'vision.delta.result': 'Результат',
  /** The After choice for a change that deletes the document */
  'vision.delta.revision.none-after': 'Ничего: изменение удаляет документ',
  /** The Before choice for a change that creates the document */
  'vision.delta.revision.none-before': 'Ничего: изменение создаёт документ',
  /** A revision in the Before and After lists */
  'vision.delta.revision.option': '{{time}} · {{revision}}',
  /** Accessible label for the button that closes the sidebar drawer */
  'vision.drawer.close': 'Закрыть панель',
  /** Button under the query editor that opens the bar changing the query as described */
  'vision.edit.button': 'Изменить',
  /** Explanation under the edit query field */
  'vision.edit.description':
    'Sanity Agent Actions изменяют GROQ по вашему описанию с учётом типов документов, а Content Lake проверяет каждую попытку; на каждую попытку расходуется один кредит ИИ. Новый запрос заменяет запрос этой вкладки и выполняется; отмена действия в редакторе возвращает предыдущий запрос.',
  /** Shown when the query could not be changed, above the reason */
  'vision.edit.failed': 'Не удалось изменить запрос',
  /** Accessible label of the description field in the edit query bar */
  'vision.edit.label': 'Как нужно изменить запрос?',
  /** Placeholder of the description field in the edit query bar */
  'vision.edit.placeholder': 'Также получить имя автора и показывать только опубликованные записи',
  /** Shown while the first attempt at the changed query is written */
  'vision.edit.progress': 'Изменение запроса…',
  /** Button changing the query */
  'vision.edit.submit': 'Изменить',
  /** The Copy button in the corner of the query and params editors, for a few seconds after a copy */
  'vision.editor.copied': 'Скопировано',
  /** Button in the corner of the query and params editors that reformats their text */
  'vision.editor.format': 'Форматировать',
  /** Explanation at the top of the Explain panel */
  'vision.explain.description':
    'План запроса показывает, как Content Lake выполняет запрос: что читается, фильтруется и сортируется во время чтения, а что остаётся на следующие этапы. При нажатии «Объясни мне это» Sanity Agent Actions опишет запрос простыми словами, скажет, хорошо ли он выполняется, и предложит, как его улучшить. На это расходуется один AI-кредит.',
  /** Explanation at the top of the Explain panel when the AI explanation is switched off */
  'vision.explain.description-plan':
    'План запроса показывает, как Content Lake выполняет запрос: что читается, фильтруется и сортируется во время чтения, а что остаётся на следующие этапы.',
  /** Toggle under the explanation showing how the query plan runs the query, step by step */
  'vision.explain.details': 'Подробно о выполнении',
  /** Shown in the Explain panel while the query is empty */
  'vision.explain.empty': 'Напишите запрос, чтобы получить объяснение.',
  /** Button in the Explain panel asking Agent Actions to explain the query and its plan */
  'vision.explain.explain': 'Объясни мне это',
  /** Shown when the explanation could not be written */
  'vision.explain.failed': 'Не удалось объяснить запрос: {{message}}',
  /** Button under the explanation's suggestions that has Agent Actions make them to the query */
  'vision.explain.improve': 'Улучшить запрос',
  /** Explanation under the Improve query button */
  'vision.explain.improve.description':
    'Sanity Agent Actions вносит эти изменения в GROQ с учётом типов документов, а Content Lake проверяет каждую попытку; на каждую попытку расходуется один AI-кредит. Запрос на этой вкладке будет заменён и выполнен; отмена действия в редакторе вернёт предыдущий запрос.',
  /** Shown when the query could not be improved, above the reason */
  'vision.explain.improve.failed': 'Не удалось улучшить запрос',
  /** Shown while the first attempt at the improved query is written */
  'vision.explain.improve.progress': 'Улучшение запроса…',
  /** A count the index computes without reading the documents */
  'vision.explain.insight.aggregate': 'Подсчитано по индексу, без чтения документов.',
  /** A subquery the plan runs once for all documents */
  'vision.explain.insight.batched-subquery':
    'Подзапрос выполняется один раз для всех документов, одной пакетной выборкой, а не отдельно для каждого документа.',
  /** Part of the filter runs in memory; the expression follows */
  'vision.explain.insight.filter-in-memory':
    'Часть фильтра выполняется в памяти после чтения: сначала читаются все документы, которые пропускает индекс, и на больших dataset это работает медленно. Объединения (->) и функции в фильтре не могут использовать индекс.',
  /** The in-memory filter when the verdict is that the query cannot be faster */
  'vision.explain.insight.filter-in-memory.cannot-improve':
    'Часть фильтра выполняется в памяти после чтения документов. Такого объёма работы требуют эти данные, и более быстрого способа нет.',
  /** The index sorts and limits while reading */
  'vision.explain.insight.index-sort-limit':
    'Индекс сортирует и ограничивает документы во время их чтения.',
  /** The plan slices in memory */
  'vision.explain.insight.slice-in-memory':
    'Срез берётся в памяти после чтения, а не применяется как ограничение во время чтения.',
  /** The in-memory slice when the verdict is that the query cannot be faster */
  'vision.explain.insight.slice-in-memory.cannot-improve':
    'Срез берётся в памяти после чтения. Такого объёма работы требуют эти данные, и более быстрого способа нет.',
  /** The plan sorts in memory */
  'vision.explain.insight.sort-in-memory':
    'Сортировка выполняется в памяти после чтения всех совпадений. Сортируйте по атрибутам, по которым может сортировать индекс.',
  /** The in-memory sort when the verdict is that the query cannot be faster */
  'vision.explain.insight.sort-in-memory.cannot-improve':
    'Сортировка выполняется в памяти после чтения всех совпадений. Такого объёма работы требуют эти данные, и более быстрого способа нет.',
  /** Link under the plan insights to the guide on fast queries */
  'vision.explain.insights.guide': 'Высокопроизводительный GROQ',
  /** Heading of the plan insights in the Explain panel */
  'vision.explain.insights.title': 'На что обратить внимание',
  /** Shown in the Explain panel while there is a query but an option, the API version, is unfinished */
  'vision.explain.invalid-options':
    'Исправьте версию API в разделе «Параметры», чтобы получить объяснение запроса.',
  /** Shown in the Explain panel while there is a query but the params are not valid */
  'vision.explain.invalid-params': 'Исправьте ошибки в Params, чтобы получить объяснение запроса.',
  /** Button in the Explain panel fetching the query plan */
  'vision.explain.plan': 'Показать план запроса',
  /** Shown when the query plan could not be fetched */
  'vision.explain.plan-failed': 'Не удалось получить план запроса: {{message}}',
  /** Heading of the query plan in the Explain panel */
  'vision.explain.plan-title': 'План запроса',
  /** Heading of the explanation's list of changes that would make the query faster */
  'vision.explain.suggestions.title': 'Как можно улучшить ваш запрос',
  /** Verdict of an explanation: the query does slow work, but there is no faster way to get its data */
  'vision.explain.verdict.cannot-improve':
    'Этот запрос требует определённой работы, но более быстрого способа получить эти данные по сути нет',
  /** Verdict of an explanation: a change to the query would make it faster */
  'vision.explain.verdict.improvable': 'Этот запрос можно ускорить',
  /** Verdict of an explanation: the query runs well as it is */
  'vision.explain.verdict.performant': 'Это хороший, быстрый запрос',
  /** Toast shown after a code snippet was copied */
  'vision.export-query.copied': 'Фрагмент кода скопирован в буфер обмена',
  /** Label for the button that copies a code snippet */
  'vision.export-query.copy': 'Копировать фрагмент',
  /** Label for the button that copies every file of a code snippet, each under a comment with its path */
  'vision.export-query.copy-all': 'Копировать все файлы',
  /** Accessible label and tooltip of the icon button in a file's header that copies that file */
  'vision.export-query.copy-file': 'Копировать файл',
  /** Explanation at the top of the export query dialog */
  'vision.export-query.description':
    'Выполните этот запрос вне студии с помощью одного из этих фрагментов кода.',
  /** Note under the curl snippet when the query is sent as a request body rather than in the URL */
  'vision.export-query.post-body-note':
    'Запрос и params в виде параметров URL занимают {{size}} симв.; начиная с {{limit}} @sanity/client отправляет их в теле запроса в формате JSON, а не в URL, поэтому фрагмент делает так же.',
  /** Title of the dialog that exports the query as code snippets */
  'vision.export-query.title': 'Экспорт запроса',
  /** Note under a snippet that reads an API token, because its perspective includes drafts or releases */
  'vision.export-query.token-env-note':
    'Perspective {{perspective}} возвращает черновики или версии релизов, которые можно прочитать только с помощью аутентифицированного запроса. Задайте в SANITY_API_TOKEN токен с правом на чтение — только на сервере.',
  /** Toast shown after the generated code was copied */
  'vision.export-types.copied': 'Код скопирован в буфер обмена',
  /** Label for the button that copies the generated code */
  'vision.export-types.copy': 'Копировать код',
  /** Shown in the types dialog when there is neither a schema evaluation nor a result */
  'vision.export-types.empty':
    'Сначала выполните запрос, чтобы получить результат, из которого можно вывести типы.',
  /** Why the workspace schema could not be used for the types; shown under the result fallback note */
  'vision.export-types.schema-unavailable':
    'Не удалось использовать схему рабочего пространства для этого запроса: {{message}}',
  /** Note shown when the types were derived from the fetched result instead of the schema */
  'vision.export-types.source.result':
    'Типы выведены из полученного результата, так как запрос не удалось вычислить по схеме рабочего пространства.',
  /** Note shown when the types were derived from the workspace schema */
  'vision.export-types.source.schema':
    'Типы выведены из схемы рабочего пространства так же, как это делает sanity typegen.',
  /** Shown when the schema cannot be evaluated and the shown result belongs to an older query */
  'vision.export-types.stale-result':
    'Показанный результат получен для другого запроса или других params. Сначала выполните текущий запрос, чтобы получить результат, из которого можно вывести типы.',
  /** Title of the dialog exporting TypeScript types for the result */
  'vision.export-types.title-typescript': 'Экспорт TypeScript',
  /** Title of the dialog exporting a Zod schema for the result */
  'vision.export-types.title-zod': 'Экспорт Zod',
  /** Button of a library function the query does not declare, which declares it at the top */
  'vision.functions.add': 'Добавить в запрос',
  /** Shown on a library function the query declares the same way */
  'vision.functions.declared': 'В этом запросе',
  /** Lint action on a call of a library function the query does not declare */
  'vision.functions.editor.add-from-library': 'Объявить',
  /** Note in a function's hover documentation: the API version it needs */
  'vision.functions.editor.api-version': 'Требуется версия API {{version}} или новее',
  /** Detail of a completion for a custom function the query declares */
  'vision.functions.editor.completion-declared': 'в этом запросе',
  /** Detail of a completion for a library function, which declares it too */
  'vision.functions.editor.completion-library': 'из вашей библиотеки',
  /** Note in the hover documentation of a custom function the query declares */
  'vision.functions.editor.declared-on': 'Пользовательская функция, объявлена в строке {{line}}',
  /** Note in the hover documentation of the functions that only work in delta mode */
  'vision.functions.editor.delta-only':
    'Работает только в режиме delta, в котором webhook и Sanity Functions выполняют свои фильтры',
  /** Button over a selected projection in the query editor, turning it into a custom function */
  'vision.functions.editor.extract': 'Вынести в функцию',
  /** Note in the hover documentation of a library function the query does not declare */
  'vision.functions.editor.in-library':
    'Есть в вашей библиотеке функций, но не объявлена в этом запросе',
  /** Link at the end of a built-in function's hover documentation */
  'vision.functions.editor.reference': 'Справочник по функциям GROQ',
  /** Explanation under the library heading in the Functions panel */
  'vision.functions.library.description':
    'Хранится в этом браузере для всех dataset проекта. Автодополнение предлагает эти функции, а линтер предлагает объявить ту, что вызывается в запросе.',
  /** Shown in the Functions panel while the library is empty */
  'vision.functions.library.empty':
    'Сохраните объявленную в запросе функцию, чтобы использовать ее в других запросах.',
  /** Heading of the functions library in the Functions panel */
  'vision.functions.library.title': 'Библиотека',
  /** Shown in the Functions panel while the query declares no custom functions */
  'vision.functions.query.empty':
    'Объявите пользовательские функции в начале запроса или поместите курсор в проекцию, например author->{name}, и нажмите кнопку вынесения в функцию над редактором ({{shortcut}}).',
  /** Heading of the functions the query declares in the Functions panel */
  'vision.functions.query.title': 'В этом запросе',
  /** Removes a function from the library */
  'vision.functions.remove': 'Удалить из библиотеки',
  /** Button of a library function the query declares differently, which puts the library's version in */
  'vision.functions.replace': 'Заменить в запросе',
  /** Accessible name of a declared function in the Functions panel, which selects it in the editor */
  'vision.functions.reveal': 'Показать {{name}} в редакторе',
  /** Button of a function the query declares that is not in the library yet */
  'vision.functions.save': 'Сохранить в библиотеку',
  /** Shown on a function the query declares the way the library has it */
  'vision.functions.saved': 'Сохранено',
  /** Button of a function the query declares differently from the library's version */
  'vision.functions.update': 'Обновить в библиотеке',
  /** Button over the query editor that opens the bar writing a query from a description */
  'vision.generate.button': 'Сгенерировать',
  /** Closes the generate query bar */
  'vision.generate.close': 'Закрыть',
  /** Explanation under the generate query field */
  'vision.generate.description':
    'Sanity Agent Actions составляют GROQ-запрос по вашему описанию и типам документов, а Content Lake проверяет каждую попытку; на каждую попытку расходуется один кредит ИИ. Результат заменяет запрос на этой вкладке и выполняется; отмена действия в редакторе вернёт предыдущий запрос.',
  /** Shown when no query could be generated, above the reason */
  'vision.generate.failed': 'Не удалось сгенерировать запрос',
  /** Accessible label of the description field in the generate query bar */
  'vision.generate.label': 'Что должен получать запрос?',
  /** Opens the last rejected attempt, without running it, to fix it by hand */
  'vision.generate.open-anyway': 'Открыть последнюю попытку',
  /** Placeholder of the description field in the generate query bar */
  'vision.generate.placeholder':
    '10 самых последних авторов, отсортированных по фамилии, а затем по имени',
  /** Shown while the first attempt at a query is written */
  'vision.generate.progress': 'Составление запроса…',
  /** Shown while a rejected attempt is retried */
  'vision.generate.progress-retry': 'Исправление запроса (попытка {{attempt}} из {{max}})…',
  /** Button generating the query */
  'vision.generate.submit': 'Сгенерировать',
  /** Link at the bottom of a help popover, to the docs page about what it explains */
  'vision.help.read-docs': 'Читать документацию',
  /** Heading of the explanation summary an AI improvement of the query followed, in the history */
  'vision.history.ai.explanation': 'Объяснение',
  /** In a history entry, what the AI was asked when it fitted the query to the document list */
  'vision.history.ai.fit-document-list':
    'Запрошено изменить запрос так, чтобы представление «Документы» могло показать его результат в виде списка',
  /** Heading of the lint findings Fix with AI was asked to fix, in the history */
  'vision.history.ai.lint-findings': 'Замечания линтера',
  /** Where a lint finding Fix with AI was asked to fix is, in the history */
  'vision.history.ai.lint-location': 'Строка {{line}}, столбец {{column}}',
  /** Heading of the description the user wrote for Generate query or Edit with AI, in the history */
  'vision.history.ai.prompt': 'Промпт',
  /** Heading of the explanation's suggestions an AI improvement made, in the history */
  'vision.history.ai.suggestions': 'Предложения',
  /** Badge on a history entry the API CDN answered */
  'vision.history.cdn': 'API CDN',
  /** Badge on a history entry the API CDN answered from its cache */
  'vision.history.cdn-cache-hit': 'Из кэша CDN',
  /** A history entry whose result differs from the previous result, which is no longer kept */
  'vision.history.changed': 'Изменено',
  /**
   * Toggle on a history entry that shows how its request and result differ from the previous
   * successful fetch
   */
  'vision.history.changes': 'Изменения',
  /** Shown instead of the changes when they could not be loaded or rendered */
  'vision.history.changes-failed': 'Не удалось показать изменения.',
  /** Button retrying to show the changes of a history entry */
  'vision.history.changes-retry': 'Повторить',
  /** Above the changes of a history entry: the fetch they are compared with */
  'vision.history.compared-with': 'Сравнение с запросом данных в {{time}}',
  /**
   * Label of the diff of the GROQ query in the changes of a history entry an AI action wrote: the
   * query the action started from, and the one it wrote
   */
  'vision.history.diff.ai-query': 'Запрос до и после ИИ',
  /** Label of the diff of the GROQ params in a history entry's changes */
  'vision.history.diff.params': 'Параметры',
  /** Label of the diff of the GROQ query in a history entry's changes */
  'vision.history.diff.query': 'Запрос',
  /** Instead of the query diff, when the two queries only differ in whitespace and line breaks */
  'vision.history.diff.query-formatting-only': 'Изменилось только форматирование',
  /** Label of the diff of the query result in a history entry's changes */
  'vision.history.diff.result': 'Результат',
  /**
   * Label of the diff of the request URL in a history entry's changes: the API host, version and
   * dataset, and options such as the perspective
   */
  'vision.history.diff.url': 'URL запроса',
  /** Empty state of the history panel */
  'vision.history.empty': 'Данные ещё не запрашивались',
  /** Status label for a failed fetch in the history */
  'vision.history.failed': 'Ошибка',
  /** Button putting the hidden fields back into the diff out of a history entry's changes */
  'vision.history.hide-hidden': 'Скрыть их',
  /** Next to a history entry's changes: the fields the diff leaves out */
  'vision.history.hiding': 'Скрытые поля: {{fields}}',
  /** A history entry whose result only differs from the previous one in hidden fields */
  'vision.history.only-hidden-changed': 'Изменились только скрытые поля',
  /** History reason: Edit with AI changed the tab's query as the user described, and ran it */
  'vision.history.reason.ai.edit': 'Изменено с помощью ИИ',
  /** History reason: AI rewrote the query so its result lists documents, and ran it */
  'vision.history.reason.ai.fit-document-list': 'Обновлено для списка документов с помощью ИИ',
  /** History reason: Fix with AI in the Lint panel fixed the query's lint findings, and ran it */
  'vision.history.reason.ai.fix-lint': 'Замечания линтера исправлены с помощью ИИ',
  /** History reason: Generate query wrote a query from the user's description, and ran it */
  'vision.history.reason.ai.generate': 'Сгенерировано с помощью ИИ',
  /** History reason: Improve query made the explanation's suggestions to the query, and ran it */
  'vision.history.reason.ai.improve': 'Улучшено с помощью ИИ на основе объяснения',
  /** History reason: a tab opened with a generated query fetched it */
  'vision.history.reason.generated': 'Сгенерированный запрос',
  /** History reason: a link to the tool named a query URL, which opened in a tab and ran */
  'vision.history.reason.link': 'Открыта ссылка',
  /** History reason: a live event matched the query's sync tags */
  'vision.history.reason.live': 'Обновление в реальном времени',
  /** History reason: the live connection asked every client to refetch */
  'vision.history.reason.live-restart': 'Live-соединение перезапущено',
  /** History reason: a saved query was loaded into a tab that refetches automatically */
  'vision.history.reason.load': 'Запрос загружен',
  /** History reason: the fetch button was pressed */
  'vision.history.reason.manual': 'Кнопка получения данных',
  /** History reason: dataset, API version or perspective changed while refetching automatically */
  'vision.history.reason.options': 'Параметры изменены',
  /** History reason: a query URL was pasted into the tab, which runs it */
  'vision.history.reason.paste': 'Вставленный URL',
  /** History reason: a tab that refetches automatically was opened again, or the studio reloaded */
  'vision.history.reason.resume': 'Автоматическое обновление возобновлено',
  /** History reason: the keyboard shortcut was used */
  'vision.history.reason.shortcut': 'Сочетание клавиш',
  /** A history entry whose result is the same as the previous result, for a changed request */
  'vision.history.same-result': 'Тот же результат',
  /** Button showing the hidden fields in a history entry's changes */
  'vision.history.show-hidden': 'Показать их',
  /** Next to a history entry's changes while the hidden fields are shown */
  'vision.history.showing-hidden': 'Показаны {{fields}}, скрытые по умолчанию',
  /** A history entry whose result, or the previous one, is too large to compare */
  'vision.history.too-large': 'Слишком большой объём для сравнения',
  /** A history entry whose result is the same as the previous result */
  'vision.history.unchanged': 'Без изменений',
  /** Shown in the Lint panel while the query has no lint findings */
  'vision.lint.empty':
    'Замечаний линтера нет. Здесь по мере ввода отображаются проблемы, которые линтер GROQ находит в запросе; выберите одну, чтобы выделить её в редакторе.',
  /** Button in the Lint panel that fixes the listed problems with Agent Actions */
  'vision.lint.fix': 'Исправить с помощью ИИ',
  /** Shown when the lint problems could not be fixed, above the reason */
  'vision.lint.fix.failed': 'Не удалось исправить проблемы',
  /** Opens the last rejected fix, without running it, to finish by hand */
  'vision.lint.fix.open-anyway': 'Открыть последнюю попытку',
  /** Shown while the fixed query is written */
  'vision.lint.fix.progress': 'Исправление запроса…',
  /** Button in the Lint panel when every listed problem has a suggestion, which it writes in place without Agent Actions */
  'vision.lint.fix.suggestions': 'Применить предложения',
  /** Where a lint finding sits in the query, shown under its message */
  'vision.lint.position': 'Строка {{line}}, столбец {{column}}',
  /** Where a lint finding caused by a param's value is: the param, and the item in it (`type`, `types[1]`) */
  'vision.lint.position-param': 'Параметры · {{param}}',
  /** Severity badge of a lint finding */
  'vision.lint.severity.error': 'Ошибка',
  /** Severity badge of a lint finding */
  'vision.lint.severity.hint': 'Подсказка',
  /** Severity badge of a lint finding */
  'vision.lint.severity.info': 'Информация',
  /** Severity badge of a lint finding */
  'vision.lint.severity.warning': 'Предупреждение',
  /** Lint action writing the type, field or operator a schema finding suggests */
  'vision.lint.use-suggestion': 'Использовать {{suggestion}}',
  /** Button in the request column's action bar that refetches automatically */
  'vision.live.button': 'Автообновление',
  /** Tooltip of the Live button while automatic refetching is off */
  'vision.live.button.start': 'Повторять запрос при каждом изменении документов в результате',
  /** Tooltip of the Stop live button, while the tab refetches automatically */
  'vision.live.button.stop':
    'Не повторять запрос при изменении документов в результате. Кнопка запроса по-прежнему получает данные по требованию — для результатов, на которые не влияют изменения документов, например now()',
  /** Error shown when the live connection breaks */
  'vision.live.error': 'Обновления в реальном времени отключены: {{message}}',
  /** The Live fetch button while the tab refetches automatically, stopping it */
  'vision.live.stop': 'Остановить автообновление',
  /** Button in the Mutate panel adding a mutation to the list */
  'vision.mutate.add': 'Добавить мутацию',
  /** Adds a mutation creating a document, with the type of the result's first document */
  'vision.mutate.add.create': 'Создать документ',
  /** Adds a mutation deleting a document, its ID to fill in */
  'vision.mutate.add.delete': 'Удалить документ',
  /** Adds a mutation deleting the documents of the shown result */
  'vision.mutate.add.delete-result': 'Удалить документы из результата',
  /** Adds a mutation patching a document, its ID to fill in */
  'vision.mutate.add.patch': 'Изменить документ (patch)',
  /** Adds a mutation patching the documents of the shown result */
  'vision.mutate.add.patch-result': 'Изменить документы из результата (patch)',
  /** Shown once the mutations were applied */
  'vision.mutate.applied':
    'Применено к {{dataset}} в транзакции {{transactionId}}. Изменено документов: {{count}}.',
  /** Button applying the mutations a dry run showed */
  'vision.mutate.apply': 'Применить к {{dataset}}',
  /** Heading of the error shown when applying the mutations failed */
  'vision.mutate.apply-failed': 'Мутации не были применены',
  /** Next to Apply while the mutations as they are have had no dry run */
  'vision.mutate.apply-needs-preview':
    '«Применить» отправляет то, что показал пробный запуск: сначала выполните его.',
  /** Option giving array items without a _key one */
  'vision.mutate.auto-keys': 'Добавлять _key элементам массивов, у которых его нет',
  /** Under the option giving array items a _key */
  'vision.mutate.auto-keys.description':
    'Studio требует его у каждого элемента массива, чтобы элемент можно было редактировать.',
  /** Button showing a document's changes in the dry run */
  'vision.mutate.changes': 'Изменения',
  /** Shown instead of a document's changes when they could not be loaded or rendered */
  'vision.mutate.changes-failed': 'Не удалось показать изменения.',
  /** Button retrying to show a document's changes */
  'vision.mutate.changes-retry': 'Повторить',
  /** What the Mutate panel does */
  'vision.mutate.description':
    'Напишите мутации списком в том виде, в каком их принимает Mutations API: create, createOrReplace, createIfNotExists, delete и patch — по ID или по запросу GROQ. Пробный запуск покажет, что они сделают с каждым документом, ничего не меняя; затем «Применить» запишет их в dataset одной транзакцией от имени вашей учетной записи.',
  /** What the API says went wrong with one of the mutations */
  'vision.mutate.failure-item': 'Мутация {{index}}: {{message}}',
  /** Tooltip and accessible label of the button opening the generate mutations field */
  'vision.mutate.generate.button': 'Сгенерировать мутации',
  /** Explanation under the generate mutations field */
  'vision.mutate.generate.description':
    'Sanity Agent Actions составляет мутации на основе вашего описания, документов из результата и их типов, а пробный запуск проверяет каждую попытку; на каждую попытку расходуется один кредит ИИ. Они заменят мутации в этом редакторе (прежние можно вернуть отменой действия); ничего не записывается, пока вы их не примените.',
  /** Shown when no mutations could be generated, above the reason */
  'vision.mutate.generate.failed': 'Не удалось сгенерировать мутации',
  /** Accessible label of the description field in the generate mutations bar */
  'vision.mutate.generate.label': 'Что должны делать мутации?',
  /** Placeholder of the description field in the generate mutations bar */
  'vision.mutate.generate.placeholder': 'Измени заголовок документов из результата на foobar',
  /** Shown while the first attempt at the mutations is written */
  'vision.mutate.generate.progress': 'Составляем мутации…',
  /** Shown while an attempt the dry run turned down is retried */
  'vision.mutate.generate.progress-retry': 'Исправляем мутации (попытка {{attempt}} из {{max}})…',
  /** Under the dry run: the fields the diffs leave out */
  'vision.mutate.hiding': 'В изменениях не отображаются {{fields}}, как и в Истории.',
  /** Shown when the mutations are not valid JSON */
  'vision.mutate.invalid-json': 'Мутации не являются корректным JSON: {{message}}',
  /** Shown when a mutation does not name exactly one thing to do */
  'vision.mutate.invalid-mutation':
    'В мутации {{index}} должно быть ровно одно из следующего: create, createOrReplace, createIfNotExists, delete или patch.',
  /** Label of the mutations editor */
  'vision.mutate.mutations': 'Мутации',
  /** The dry run touched no documents */
  'vision.mutate.no-documents': 'Мутации не затрагивают ни одного документа.',
  /** Shown when the JSON is not a list of mutations */
  'vision.mutate.not-a-list':
    'Введите список мутаций, одну мутацию или тело запроса со списком мутаций.',
  /** Under the dry run when it touched more documents than it compares */
  'vision.mutate.not-shown': 'Также затронуты документы, не сравниваемые здесь: {{count}}',
  /** A document the mutations create */
  'vision.mutate.operation.create': 'Создание',
  /** A document the mutations delete */
  'vision.mutate.operation.delete': 'Удаление',
  /** A document the mutations touch without changing its content */
  'vision.mutate.operation.none': 'Без изменений',
  /** A document the mutations change */
  'vision.mutate.operation.update': 'Обновление',
  /** Button running the mutations as a dry run */
  'vision.mutate.preview': 'Пробный запуск',
  /** Heading of the error shown when the dry run failed */
  'vision.mutate.preview-failed': 'Пробный запуск не удался',
  /** Heading of the dry run's outcome */
  'vision.mutate.preview-heading': 'Пробный запуск',
  /** Shown over a dry run made for other mutations, another dataset or other options */
  'vision.mutate.stale':
    'После этого пробного запуска изменились мутации, dataset или параметры. Выполните его снова, чтобы применить их.',
  /** How many documents the dry run changes and leaves as they are */
  'vision.mutate.summary': 'Изменено: {{changed}} · Без изменений: {{unchanged}}',
  /** In the Response panel: whether a cache answered the query */
  'vision.network.cache': 'Кэш',
  /** The API CDN answered from its cache */
  'vision.network.cache.hit': 'Попадание',
  /** Under the details of a CDN cache hit */
  'vision.network.cache.hit-explained':
    'CDN вернула сохранённый в кэше ответ из ближайшего к вам узла; запрос не дошёл до API.',
  /** The API CDN answered with a response this session had not seen */
  'vision.network.cache.miss': 'Промах, насколько можно судить по этому сеансу',
  /** The API answered, which caches nothing */
  'vision.network.cache.none': 'Отсутствует: API отвечает на каждый запрос актуальными данными',
  /** In the Response panel: the round trip, from sending the query to the end of the response */
  'vision.network.end-to-end-time': 'Полное время выполнения',
  /** In the Response panel: the endpoint that answered */
  'vision.network.endpoint': 'Ответ получен от',
  /** The live API answered */
  'vision.network.endpoint.api': 'API',
  /** The API CDN answered */
  'vision.network.endpoint.cdn': 'API CDN',
  /** In the Response panel: the time the query took on the server */
  'vision.network.execution-time': 'Время выполнения на сервере',
  /** In the Response panel: the HTTP method the query was sent with */
  'vision.network.method': 'Метод',
  /** The query and its params went in the URL */
  'vision.network.method.get': 'GET, запрос и параметры передаются в URL',
  /** The query and its params went in the request body */
  'vision.network.method.post': 'POST, запрос и параметры передаются в теле в формате JSON',
  /** Under the method of a POST request: why the query was not sent in the URL */
  'vision.network.method.post-explained':
    'Длина запроса и параметров в виде параметров URL (в символах): {{size}}. Начиная с {{limit}}, @sanity/client отправляет их в теле JSON, поскольку API ограничивает длину URL. Опции остаются в URL.',
  /** In the Response panel: the region the query ran in */
  'vision.network.region': 'Регион выполнения запроса',
  /** The response did not say where the query ran */
  'vision.network.region.unknown': 'Не указан',
  /**
   * In the Response panel: the round trip and the time on the server
   * @deprecated no longer in use
   */
  'vision.network.timing': 'Время',
  /** In the Response panel: the trace of the request, for Sanity support */
  'vision.network.trace': 'ID трассировки',
  /** Tooltip next to the endpoint in the Response panel while queries go to the API */
  'vision.network.use-cdn-hint':
    'Включите «Использовать CDN API» в разделе «Опции», чтобы отправлять запросы через CDN.',
  /** Names the info button that shows how to send queries through the API CDN */
  'vision.network.use-cdn-hint.label': 'О CDN API',
  /** Label of the browser's marker on the Response panel's globe, placed from its time zone */
  'vision.network.you': 'Вы',
  /** Heading of the API version list's dated versions, below its Today option */
  'vision.options.api-version.dated': 'Версии по датам',
  /** Under vX in the API version list */
  'vision.options.api-version.experimental': 'Экспериментальная',
  /** Under v1 in the API version list */
  'vision.options.api-version.legacy': 'Устаревшая, не рекомендуется',
  /** Under the first option of the API version list, which is today's date */
  'vision.options.api-version.today': 'Сегодня',
  /** Under the API version content variants need, in the API version list */
  'vision.options.api-version.variants': 'Требуется для вариантов',
  /** The first and default option of the dataset, perspective and variant menus, which follows the workspace and navbar */
  'vision.options.auto': 'Авто',
  /** What a picker's button shows while Auto is selected; the name is what Auto resolves to */
  'vision.options.auto.button': 'Авто ({{name}})',
  /** Label of the Options field that holds the API CDN switch */
  'vision.options.caching-label': 'Кэширование',
  /** Under the dataset menu's Auto option: the workspace's dataset, which it follows */
  'vision.options.dataset.auto.subtitle': 'Dataset рабочего пространства: {{dataset}}',
  /** Shown in the dataset menu when the search matches no dataset */
  'vision.options.dataset.no-matches': 'Подходящих dataset не найдено',
  /** Heading of the dataset menu's datasets no workspace of this project uses */
  'vision.options.dataset.other-datasets': 'Другие dataset',
  /** Placeholder of the search field at the top of the dataset menu */
  'vision.options.dataset.search-placeholder': 'Поиск dataset',
  /** Heading of the dataset menu's datasets the other workspaces of this project use */
  'vision.options.dataset.workspace-datasets': 'Dataset рабочих пространств',
  /** Label for the "Include content source map" switch */
  'vision.options.include-source-map': 'Включить карту источников контента',
  /** Description for the "Include content source map" switch, in its info tooltip */
  'vision.options.include-source-map.description':
    'Добавляет в ответ resultSourceMap, который отображается на вкладке «Карта источников контента».',
  /** Under the perspective menu's Auto option; the name is the navbar's perspective */
  'vision.options.perspective.auto.subtitle': 'Как в студии: {{name}}',
  /** Under the perspective menu's API default option while the API version does not parse */
  'vision.options.perspective.default.subtitle': 'Значение по умолчанию для версии API',
  /**
   * Under the perspective menu's API default option: the perspective the API applies to a query
   * without one, for the selected API version
   */
  'vision.options.perspective.default.subtitle-for-version':
    'По умолчанию {{perspective}} в API версии {{apiVersion}}',
  /** Names the help button beside the perspective menu, which explains perspectives */
  'vision.options.perspective.help': 'О perspective',
  /** Heading of the perspective menu's group of perspectives only Vision offers */
  'vision.options.perspective.more': 'Другие perspective',
  /** Shown in the perspective menu when the search matches no perspective */
  'vision.options.perspective.no-matches': 'Подходящих perspective нет',
  /**
   * Notice in Options while the API version is too old for any perspective, so queries go out
   * without one. The perspective is named as the perspective select names it; the required
   * version is the first one that takes perspectives.
   */
  'vision.options.perspective.not-sent':
    'Perspective {{perspective}} не отправляется: API версии {{apiVersion}} не поддерживает perspective, поэтому запросы выполняются без неё. Чтобы применить её, используйте версию {{requiredApiVersion}} или новее.',
  /**
   * Notice in Options while the API version is too old for release perspectives (a pinned
   * release, scheduled drafts), so queries go out without a perspective. The required version is
   * the first one that takes releases in a perspective.
   */
  'vision.options.perspective.not-sent-release':
    'Perspective {{perspective}} не отправляется: API версии {{apiVersion}} не поддерживает perspective релизов, поэтому запросы выполняются без неё. Чтобы применить её, используйте версию {{requiredApiVersion}} или новее.',
  /** Under the perspective menu's raw option */
  'vision.options.perspective.raw.subtitle':
    'Все документы в том виде, в каком они хранятся, включая черновики и версии',
  /** Placeholder of the search field at the top of the perspective menu */
  'vision.options.perspective.search-placeholder': 'Поиск perspective',
  /** Label of the switch that sends queries to the API CDN */
  'vision.options.use-cdn': 'Использовать API CDN',
  /** Note in the API CDN switch's info tooltip while the studio signs in with a cookie */
  'vision.options.use-cdn.anonymous':
    'Эта студия выполняет вход с помощью cookie, который API CDN никогда не получает: он отвечает так же, как анонимному посетителю, — тем, что доступно в публичном dataset.',
  /**
   * Why the API CDN is asked for but not used: the perspective is the one the perspective
   * select shows, such as "Global (drafts)"
   */
  'vision.options.use-cdn.blocked':
    'API CDN не отдаёт черновики и релизы, поэтому запросы с perspective {{perspective}} направляются в API. С published или raw они используют CDN.',
  /** Heading of the notice shown while the perspective keeps queries off the API CDN */
  'vision.options.use-cdn.blocked.title': 'Запросы направляются в API, а не в CDN',
  /** Description of the API CDN switch, in its info tooltip */
  'vision.options.use-cdn.description':
    'Отправляет запрос в API CDN, как useCdn: true в @sanity/client, с perspective published и raw: черновики и релизы всегда запрашиваются через API. Ответы CDN кэшируются на срок до минуты; панель ответа показывает, когда ответ получен из кэша.',
  /** The short line under the API CDN switch; the rest is in its tooltip */
  'vision.options.use-cdn.summary': 'Кэшированные ответы для published и raw',
  /** Button in the API CDN notice switching the tab to the published perspective */
  'vision.options.use-cdn.use-published': 'Использовать perspective published',
  /** Label of the variant field */
  'vision.options.variant-label': 'Вариант',
  /** Under the variant menu's Auto option; the name is the navbar's variant */
  'vision.options.variant.auto.subtitle': 'Как в студии: {{name}}',
  /** Under the variant menu's Auto option while the navbar has no variant selected */
  'vision.options.variant.auto.subtitle-none': 'Как в студии, где вариант не выбран',
  /** Variant option sending no variant */
  'vision.options.variant.none': 'Нет',
  /** Under the variant menu's None option */
  'vision.options.variant.none.subtitle': 'Запросы без варианта',
  /**
   * Accessible name of the chip in the request column's action bar while the tab queries another
   * dataset than the workspace; the chip shows a database icon and the dataset name
   */
  'vision.overrides.dataset.button': 'Dataset {{dataset}}',
  /** Tooltip of the dataset override chip */
  'vision.overrides.dataset.tooltip':
    'Dataset {{dataset}} отличается от dataset рабочего пространства {{workspaceDataset}}. Нажмите, чтобы изменить его в параметрах.',
  /**
   * Accessible name of the chip in the request column's action bar while the tab's perspective
   * differs from the navbar's; the chip shows the perspective menu's icon and the perspective name
   */
  'vision.overrides.perspective.button': 'Perspective {{perspective}}',
  /** Tooltip of the perspective override chip; both names as the perspective select shows them */
  'vision.overrides.perspective.tooltip':
    'Perspective {{perspective}} отличается от глобальной perspective {{globalPerspective}}. Нажмите, чтобы изменить её в параметрах.',
  /** Chip in the request column's action bar while the tab sends no variant but the navbar has one */
  'vision.overrides.variant.button': 'Без варианта',
  /** Tooltip of the variant override chip */
  'vision.overrides.variant.tooltip':
    'Запросы не передают вариант, что отличается от глобального варианта {{variant}}. Нажмите, чтобы изменить это в параметрах.',
  /** Accessible label for collapsing a bottom panel */
  'vision.panel.collapse': 'Свернуть панель',
  /** Label of the Delta tab in the response panel, which tests the query in delta mode */
  'vision.panel.delta': 'Дельта',
  /** Accessible label for expanding a bottom panel */
  'vision.panel.expand': 'Развернуть панель',
  /** Label of the "Explain" tab in the response panel: the query plan and an explanation */
  'vision.panel.explain': 'Объяснение',
  /** Label of the Functions tab in the request panel */
  'vision.panel.functions': 'Функции',
  /** Label of the "History" tab in the response panel */
  'vision.panel.history': 'История',
  /** Label of the "Lint" tab in the request panel, listing the query's lint findings */
  'vision.panel.lint': 'Линтинг',
  /** Label of the Lint tab when the query has findings. `count` is how many */
  'vision.panel.lint-count': 'Линтинг ({{count}})',
  /** Label of the Mutate tab in the response panel, which runs and applies mutations */
  'vision.panel.mutate': 'Мутации',
  /** Label of the "Options" panel in the request column */
  'vision.panel.options': 'Параметры',
  /** Label of the "Response" tab in the response panel */
  'vision.panel.response': 'Ответ',
  /** Label of the "Content Source Map" tab in the response panel */
  'vision.panel.source-map': 'Content Source Map',
  /** Button adding an item to a list param in the params form */
  'vision.params-form.add-item': 'Добавить элемент',
  /** Placeholder of a params form field that takes any JSON value */
  'vision.params-form.any-placeholder': 'Любое значение JSON; другой текст передаётся как строка',
  /** Accessible label of the button setting a param the query treats as optional to null */
  'vision.params-form.clear': 'Установить для ${{name}} значение null',
  /** Accessible label of the info icon showing a params form field's type and usages */
  'vision.params-form.details': 'О параметре ${{name}}',
  /** Shown in the params form when the query uses no params */
  'vision.params-form.empty':
    'В запросе нет параметров. Для каждого $name в запросе здесь появится поле.',
  /** Shown in the params form while the params JSON cannot be parsed */
  'vision.params-form.invalid-json':
    'Параметры не являются корректным JSON. Исправьте их в представлении JSON, чтобы редактировать здесь.',
  /** A boolean param's value is not true or false; it is sent anyway */
  'vision.params-form.invalid.boolean': 'Не true и не false; передаётся как {{value}}',
  /** A document type param's value is not a document type of the workspace; it is sent anyway */
  'vision.params-form.invalid.document-type':
    'Такого типа документа нет в этом рабочем пространстве; значение всё равно передаётся',
  /** A whole number param (a slice bound, a count, a field of whole numbers) holds a fraction */
  'vision.params-form.invalid.integer': 'Не целое число; значение всё равно передаётся',
  /** A list param's value is not a list; it is sent anyway */
  'vision.params-form.invalid.list': 'Не список; передаётся как {{value}}',
  /** A number param's value is above the largest value the query or the schema takes */
  'vision.params-form.invalid.max': 'Больше {{max}}; значение всё равно передаётся',
  /** A number param's value is below the smallest value the query or the schema takes */
  'vision.params-form.invalid.min': 'Меньше {{min}}; значение всё равно передаётся',
  /** A number param's value is not a number; it is sent anyway */
  'vision.params-form.invalid.number': 'Не число; отправлено как текст',
  /** A param's value is not one of the values the schema allows; it is sent anyway */
  'vision.params-form.invalid.option':
    'Не является одним из известных значений; всё равно отправлено',
  /** A text param's value is not text; it is sent anyway */
  'vision.params-form.invalid.string': 'Не текст; отправлено как {{value}}',
  /** Accessible label of an item input of a list param in the params form */
  'vision.params-form.item-label': '${{name}}, элемент {{index}}',
  /** Placeholder of an item input of a list param in the params form */
  'vision.params-form.item-placeholder': 'Элемент',
  /**
   * Shown under a list param in the Form view when it has more items than the form renders.
   * Switch to the JSON view to edit the rest.
   */
  'vision.params-form.list-truncated':
    'Показаны первые элементы: {{shown}} из {{count}}. Чтобы изменить остальные, переключитесь на JSON.',
  /** Shown in the params form when the workspace schema could not be read */
  'vision.params-form.no-schema':
    'Типы определены только по запросу: не удалось прочитать схему рабочего пространства.',
  /** Shown in the params form while the params JSON is valid but not an object, such as a list; fields would replace it */
  'vision.params-form.not-an-object':
    'Параметры не являются объектом JSON, поэтому отправляются как {}. Чтобы редактировать их здесь, замените их на объект в представлении JSON.',
  /** Placeholder of a params form field without a value, and the state of an unset boolean */
  'vision.params-form.not-set': 'Не задано',
  /** Placeholder of a params form field whose param is null; typing sends text instead */
  'vision.params-form.null': 'null',
  /** Accessible label of the preview of an object param, which opens a dialog to edit its keys */
  'vision.params-form.object.edit': 'Изменить {{name}}',
  /** In the dialog of an object param whose keys are neither read by the query nor set */
  'vision.params-form.object.empty':
    'Запрос не читает ни одного ключа этого параметра. Добавьте ключи через JSON параметров.',
  /** Button removing a param the query does not use from the params */
  'vision.params-form.remove': 'Удалить',
  /** Button removing every param the query does not use from the params */
  'vision.params-form.remove-all': 'Удалить все',
  /** Accessible label of the button removing an item from a list param */
  'vision.params-form.remove-item': 'Удалить элемент',
  /** Tooltip of the alert icon of a params form field whose param has no value */
  'vision.params-form.required': 'Запрос не выполнится, пока у этого параметра нет значения',
  /** Shown in the params form when the query does not parse */
  'vision.params-form.syntax-error':
    'Не удалось разобрать запрос, поэтому его параметры перечислены без типов.',
  /** In the details tooltip of a params form field: the type of value the query expects */
  'vision.params-form.type-detail': 'тип: {{type}}',
  /** Type hint of a params form field: any JSON value */
  'vision.params-form.type.any': 'любое значение JSON',
  /** Type hint of a params form field: true or false */
  'vision.params-form.type.boolean': 'true или false',
  /** Type hint of a params form field: an ISO 8601 date and time */
  'vision.params-form.type.datetime': 'дата и время (ISO 8601)',
  /** Type hint of a params form field: a document ID */
  'vision.params-form.type.document-id': 'ID документа',
  /** Type hint of a params form field: one of the workspace's document types */
  'vision.params-form.type.document-type': 'тип документа',
  /** Type hint of a params form field: a whole number */
  'vision.params-form.type.integer': 'целое число',
  /** Type hint of a params form field: a list of values */
  'vision.params-form.type.list': 'список, каждый элемент: {{type}}',
  /** Type hint of a params form field: a number with a largest value */
  'vision.params-form.type.max': '{{type}}, не более {{max}}',
  /** Type hint of a params form field: a number with a smallest value */
  'vision.params-form.type.min': '{{type}}, не менее {{min}}',
  /** Type hint of a params form field: a number */
  'vision.params-form.type.number': 'число',
  /** Type hint of a params form field: an object whose keys the query reads */
  'vision.params-form.type.object': 'объект',
  /** Type hint of a params form field: one of the values the schema allows */
  'vision.params-form.type.options': '{{type}}, одно из значений ({{count}})',
  /** Type hint of a params form field: a number between a smallest and a largest value */
  'vision.params-form.type.range': '{{type}}, от {{min}} до {{max}}',
  /** Type hint of a params form field: text */
  'vision.params-form.type.string': 'текст',
  /** Accessible label of the info icon by the unused params heading, about where types come from */
  'vision.params-form.types-details': 'О типах параметров',
  /** Heading of the params the query does not use, listed in the params form */
  'vision.params-form.unused': 'Не используются в запросе',
  /** Before the expressions that use a param, in the params form */
  'vision.params-form.used-in': 'Используется в',
  /** Accessible label of the `…` menu next to the params view tabs */
  'vision.params.actions': 'Действия с параметрами',
  /** Accessible label of the button next to the params view tabs that copies the params */
  'vision.params.copy': 'Копировать параметры',
  /** Accessible name of the params JSON editor */
  'vision.params.editor': 'Параметры запроса, JSON',
  /** Menu item in the params `…` menu exporting TypeScript types for the params */
  'vision.params.export-typescript': 'Экспортировать TypeScript…',
  /** Tooltip of the params export menu items when the query uses no params */
  'vision.params.export-unavailable':
    'В запросе нет параметров, для которых можно экспортировать типы',
  /** Menu item in the params `…` menu exporting a Zod schema for the params */
  'vision.params.export-zod': 'Экспортировать Zod…',
  /** Note at the top of the dialog exporting types for the params */
  'vision.params.export.source':
    'Типы выведены из того, как запрос использует каждый параметр, с учётом схемы рабочего пространства — так же, как их определяет форма параметров.',
  /** Shown in the params export dialog when the workspace schema could not be read */
  'vision.params.export.source-no-schema':
    'Типы выведены из того, как запрос использует каждый параметр. Не удалось прочитать схему рабочего пространства, поэтому параметры, сравниваемые с полями, типизированы лишь настолько, насколько это можно определить по запросу.',
  /** Caution in the params export dialog when the query does not parse */
  'vision.params.export.syntax-error':
    'Не удаётся разобрать запрос, поэтому, пока это не исправлено, его параметры имеют тип unknown.',
  /** Title of the dialog exporting TypeScript types for the params */
  'vision.params.export.title-typescript': 'Экспорт параметров в TypeScript',
  /** Title of the dialog exporting a Zod schema for the params */
  'vision.params.export.title-zod': 'Экспорт параметров в Zod',
  /** Accessible label of the button next to the params view menu that reformats the params JSON */
  'vision.params.format': 'Форматировать параметры',
  /** Accessible label of the params view dropdown, with the view it shows such as JSON */
  'vision.params.view.button': 'Редактировать параметры как: {{view}}',
  /** Menu item editing the params as a form inferred from the query */
  'vision.params.view.form': 'Форма',
  /** Menu item editing the params as JSON */
  'vision.params.view.json': 'JSON',
  /** Accessible label of the menu switching how the params are edited */
  'vision.params.view.label': 'Редактировать параметры как',
  /** Toast shown after a query URL was pasted and loaded into the tab */
  'vision.paste.parsed': 'Запрос загружен из вставленного URL',
  /** Toast shown after a curl command for a query was pasted and loaded into the tab */
  'vision.paste.parsed-curl': 'Запрос загружен из вставленной команды cURL',
  /** Toast shown when a pasted URL used a content variant the tab does not send */
  'vision.paste.unavailable-variant':
    'Во вставленном URL использовался вариант «{{variant}}»; выберите его на панели навигации, чтобы выполнить запрос с ним.',
  /** Toast shown when the dataset of a pasted URL is not available here */
  'vision.paste.unknown-dataset':
    'Dataset «{{dataset}}» из вставленного URL здесь недоступен, поэтому оставлен текущий.',
  /** Toast shown when the perspective of a pasted URL cannot be used */
  'vision.paste.unsupported-perspective':
    'Perspective из вставленного URL здесь не поддерживается, поэтому оставлена текущая.',
  /** Toast shown when a pasted URL used a content variant, but this workspace has variants switched off */
  'vision.paste.variants-disabled':
    'Во вставленном URL использовался вариант «{{variant}}»; в этом рабочем пространстве варианты отключены, поэтому запрос выполняется без него.',
  /** Accessible label for the query actions menu */
  'vision.query.actions': 'Действия с запросом',
  /** Tooltip when automatic refetching is not available for the API version */
  'vision.query.auto-refetch.unsupported':
    'Для автоматического повторного получения данных нужна версия API v2021-03-25 или новее.',
  /** Accessible label of the button in the query editor's corner that copies the query */
  'vision.query.copy': 'Копировать запрос',
  /** Accessible name of the query editor */
  'vision.query.editor': 'Запрос GROQ',
  /** Menu item opening the export query dialog */
  'vision.query.export': 'Экспортировать запрос…',
  /** Accessible label of the button in the query editor's corner that reformats the query */
  'vision.query.format': 'Форматировать запрос',
  /** Toast shown when the query could not be reformatted */
  'vision.query.prettify.failed': 'Не удалось отформатировать запрос',
  /** The Fetch button while a fetch is running, stopping it; paired with Stop live */
  'vision.query.stop': 'Остановить',
  /** Tooltip and accessible label of the Stop button, which stops the running fetch only */
  'vision.query.stop.description': 'Остановить получение данных',
  /**
   * Button next to Fetch in the classic tool that switches to the redesigned one
   * @deprecated no longer in use
   */
  'vision.redesign.try': 'Попробовать новый дизайн',
  /**
   * Tooltip of the button next to Fetch in the classic tool that switches to the redesign
   * @deprecated no longer in use
   */
  'vision.redesign.try.description':
    'Перейти на обновлённый Vision (бета-версия). Вернуться можно в любой момент через его боковую панель.',
  /** Empty state of the response panel before anything was fetched */
  'vision.response.empty': 'Данные ещё не получены',
  /** Label for the payload size in the response tab */
  'vision.response.payload-size': 'Размер полезной нагрузки',
  /** Label for the sync tags in the response tab */
  'vision.response.sync-tags': 'Теги синхронизации',
  /** Shown when the response carried no sync tags */
  'vision.response.sync-tags.none': 'В ответе нет тегов синхронизации',
  /** Tooltip of a sync tag that stands for the whole of another dataset, read through a cross-dataset reference */
  'vision.response.sync-tags.other-dataset':
    'Этот тег охватывает весь dataset «{{dataset}}», данные из которого читаются по ссылке между dataset. При использовании Sanity Live или получения данных в реальном времени любое изменение в этом dataset вызывает повторное получение данных.',
  /** Under the sync tags when some of them stand for nothing the lookup could find */
  'vision.response.sync-tags.partly-resolved':
    'Не удалось определить теги синхронизации ({{count}} из {{total}}), поэтому они показаны в исходном виде.',
  /** Under the sync tags when looking up what they stand for failed */
  'vision.response.sync-tags.resolve-failed':
    'Не удалось определить теги синхронизации: {{message}}',
  /** Under the sync tags while the lookup of what they stand for is running */
  'vision.response.sync-tags.resolving': 'Расшифровка тегов синхронизации…',
  /** Tooltip of the Sync tags label while it shows what the tags stand for */
  'vision.response.sync-tags.show-raw': 'Показать теги синхронизации в исходном виде',
  /** Tooltip of the Sync tags label while it shows the tags as they came */
  'vision.response.sync-tags.show-resolved': 'Показать, что означают теги синхронизации',
  /** Tooltip of a sync tag the lookup could not resolve */
  'vision.response.sync-tags.unresolved':
    'Не расшифрован: ни один тип, slug, документ или dataset, с которым запрос выполняет сравнение или который он читает, не вернул этот тег в пределах лимита проверок при поиске ({{budget}}).',
  /** Tooltip of the sync tag that stands for the whole dataset, the `*` or `ALL` tag */
  'vision.response.sync-tags.wildcard':
    'Этот тег охватывает весь dataset. При использовании Sanity Live или live fetch любое изменение в dataset вызывает повторную загрузку данных.',
  /** Under the query URL when the request went out as a POST body rather than that URL */
  'vision.response.url.sent-as-post':
    'Отправлено в теле POST: запрос и параметры слишком длинные для URL, поэтому @sanity/client отправил их в формате JSON. Если вставить этот URL в Vision, запрос всё равно загрузится.',
  /** Toast shown after the whole result was copied from the result tree or graph */
  'vision.result.copied': 'Результат скопирован в буфер обмена',
  /** Toast shown after a value in the result was copied, with its path such as [0].author.name */
  'vision.result.copied-value': 'Скопировано: {{path}}',
  /**
   * Button in the result's action bar copying the result as JSON
   * @deprecated no longer in use
   */
  'vision.result.copy': 'Копировать результат',
  /** Button next to each property in the result tree, copying its value */
  'vision.result.copy-value': 'Копировать значение',
  /** Toast confirming the document list copied a document's ID */
  'vision.result.documents.copied-id': 'Скопировано: {{id}}',
  /** Button on a row of the document list copying the document's ID */
  'vision.result.documents.copy-id': 'Копировать ID',
  /** Empty state of a document list whose result lists no documents */
  'vision.result.documents.empty': 'В результате нет документов',
  /** Button in the document list that has Agent Actions change the query for the list to show it */
  'vision.result.documents.fit': 'Обновить запрос с помощью ИИ',
  /** Shown beside the button over a list whose rows lack attributes the list shows, which it names */
  'vision.result.documents.fit.description':
    'В этих строках нет следующих полей: {{fields}}. Agent Actions может добавить их в запрос, сохранив фильтр и комментарии; каждая попытка расходует один ИИ-кредит.',
  /** Shown under the expected shape when the result is not a document list */
  'vision.result.documents.fit.description-invalid':
    'Agent Actions может изменить запрос так, чтобы он выводил список документов, сохранив фильтр и комментарии; каждая попытка расходует один ИИ-кредит.',
  /** Shown when the query could not be changed for the document list, above the reason */
  'vision.result.documents.fit.failed': 'Не удалось обновить запрос',
  /** Shown while the first attempt at the query for the document list is written */
  'vision.result.documents.fit.progress': 'Обновление запроса для списка…',
  /** Shown when some items of the result have no _id, with how many and how many items there are */
  'vision.result.documents.invalid.missing-id':
    'Элементы без _id: {{count}} из {{total}}, поэтому Documents не может вывести их списком. Поле _id обязательно. Поля _type, title, subtitle и media необязательны. Ожидаемая структура:',
  /** Shown when the result is not an array, so Documents cannot list it */
  'vision.result.documents.invalid.not-array':
    'Этот результат не является массивом, поэтому Documents не может вывести его списком. Поле _id обязательно. Поля _type, title, subtitle и media необязательны. Ожидаемая структура:',
  /** Button on a row of the document list opening the document in a new browser tab */
  'vision.result.documents.open-new-tab': 'Открыть в новой вкладке',
  /** Tooltip and accessible label of the button after an `_id` or `_ref` in the result tree, opening that document */
  'vision.result.edit-document': 'Редактировать документ',
  /** Accessible name of the read-only editor showing the result as JSON */
  'vision.result.editor': 'Результат, JSON',
  /** Empty state of the result view */
  'vision.result.empty': 'Выполните запрос, чтобы увидеть здесь результат',
  /** Menu item saving the result as a CSV file */
  'vision.result.export-csv': 'Сохранить как CSV…',
  /** Menu item saving the result as a JSON file */
  'vision.result.export-json': 'Сохранить как JSON…',
  /** Menu item opening the TypeScript export dialog */
  'vision.result.export-typescript': 'Экспорт в TypeScript…',
  /** Menu item opening the Zod export dialog */
  'vision.result.export-zod': 'Экспорт в Zod…',
  /** Button on a graph node hiding the objects and arrays it holds */
  'vision.result.graph.collapse': 'Скрыть вложенное',
  /** Button on a collapsed graph node showing the objects and arrays it holds again */
  'vision.result.graph.expand': 'Показать вложенные объекты и массивы: {{count}}',
  /** Button fitting the whole graph in view */
  'vision.result.graph.fit': 'Вписать в окно',
  /** Accessible label of the graph, saying how to move around in it */
  'vision.result.graph.label':
    'Граф результата: перетаскивайте для перемещения, прокручивайте для масштабирования; когда граф в фокусе, клавиши со стрелками перемещают, + и - меняют масштаб, 0 вписывает в окно',
  /** Ends the note on a graph that leaves part of this result out */
  'vision.result.graph.left-out-hint':
    'Полностью результат показан в представлениях «Дерево» и JSON.',
  /** The last row of a graph node with more entries than it lists */
  'vision.result.graph.more': '… ещё {{count}}',
  /** Note on a graph of a result with more objects and arrays than it draws */
  'vision.result.graph.node-limit': 'Отображаются только первые объекты и массивы: {{nodes}}.',
  /**
   * Note on a graph whose objects or arrays have more entries than it lists; the nodes are the
   * ones in this result, each with its number of entries
   */
  'vision.result.graph.partial':
    'Количество первых записей, перечисленных для {{nodes}}, ограничено: {{rows}}.',
  /** After the objects and arrays the note names, how many more list only their first entries */
  'vision.result.graph.partial.more': 'и ещё {{count}}',
  /** An object or array in the note, with how many entries it has (always more than listed) */
  'vision.result.graph.partial.node': '{{name}} (записей: {{entries}})',
  /** Title of the graph node of the result itself */
  'vision.result.graph.root': 'результат',
  /** Button zooming into the graph */
  'vision.result.graph.zoom-in': 'Увеличить',
  /** Button zooming out of the graph */
  'vision.result.graph.zoom-out': 'Уменьшить',
  /** Tooltip and accessible label of the result header's menu of export and save options */
  'vision.result.more-actions': 'Другие действия',
  /** Accessible label of the result view dropdown, with the view it shows such as JSON */
  'vision.result.view.button': 'Вид результата: {{view}}',
  /** View listing a result shaped `*[]{_id, _type, title?, subtitle?, media?}` as document previews */
  'vision.result.view.documents': 'Документы',
  /** View showing the result as a graph of its objects and arrays */
  'vision.result.view.graph': 'Граф',
  /** View showing the result as indented JSON text, to select and copy from */
  'vision.result.view.json': 'JSON',
  /** Accessible label of the menu that switches how the result shows */
  'vision.result.view.label': 'Вид результата',
  /** View showing the result as a tree to browse */
  'vision.result.view.tree': 'Дерево',
  /** Empty state of the Shared tabs and Restore tabs drawers when the search matches nothing */
  'vision.saved.empty-search': 'Нет вкладок, соответствующих запросу',
  /** Toast shown when a shared link names an API version that does not exist */
  'vision.saved.link-invalid-api-version':
    'Не удалось открыть эту общую ссылку: «{{apiVersion}}» не является допустимой версией API.',
  /** Toast shown when a shared link has a parameter whose value is not valid JSON */
  'vision.saved.link-invalid-params':
    'Не удалось открыть эту общую ссылку: значение параметра «{{param}}» не является допустимым JSON.',
  /** Toast shown when a shared link carries no query */
  'vision.saved.link-missing-query': 'Не удалось открыть эту общую ссылку: в ней нет запроса.',
  /** Toast shown when a shared link is not the URL of a Content Lake query */
  'vision.saved.link-not-a-query-url':
    'Не удалось открыть эту общую ссылку: это не URL-адрес запроса.',
  /** Menu item loading a shared tab into the active tab */
  'vision.saved.load-in-current-tab': 'Загрузить в текущую вкладку',
  /** Menu item opening a shared tab in a new tab */
  'vision.saved.open-in-new-tab': 'Открыть в новой вкладке',
  /** Toast shown when saved queries were opened as tabs, which happens once in each browser */
  'vision.saved.opened-as-tabs': 'Сохранённые запросы, открытые во вкладках: {{count}}',
  /** Menu item renaming a shared tab */
  'vision.saved.rename': 'Переименовать',
  /** Toast shown when an opened shared tab used a content variant the tab does not send */
  'vision.saved.unavailable-variant':
    'В этой общей вкладке использовался вариант «{{variant}}»; выберите его на панели навигации, чтобы выполнить запрос с ним.',
  /** Toast shown when an opened shared tab names a dataset that is not available here */
  'vision.saved.unknown-dataset':
    'Dataset «{{dataset}}» из этой общей вкладки здесь недоступен, остаётся текущий.',
  /** Toast shown when an opened shared tab used a content variant, but this workspace has variants switched off */
  'vision.saved.variants-disabled':
    'В этой общей вкладке использовался вариант «{{variant}}»; в этом рабочем пространстве варианты отключены, поэтому запрос выполняется без него.',
  /** Completion detail of a document type name without a title, in `_type == "…"` */
  'vision.schema.editor.document-type': 'Тип документа',
  /** Under a field's type in its completion info and hover: the schema types that declare it */
  'vision.schema.editor.field-of': 'Поле типов: {{types}}',
  /** Link at the end of an operator's hover documentation in the query editor */
  'vision.schema.editor.operator-reference': 'Справочник по операторам GROQ',
  /** Under a param's type in its hover, when the params give it no value yet */
  'vision.schema.editor.param-not-set':
    'В параметрах пока нет значения; тип ожидается исходя из того, как параметр используется в запросе',
  /** Under a param's type in its hover: the type is its value in the params */
  'vision.schema.editor.param-value': 'Значение этого параметра в параметрах запроса',
  /** Completion detail of the fields every document or reference has (`_id`, `_ref`) */
  'vision.schema.editor.system-field': 'Системное поле',
  /** Explains the settings that switch Vision's AI features off */
  'vision.settings.ai.description':
    'Эти функции создают текст с помощью Sanity Agent Actions и расходуют AI-кредиты вашей организации. Отключите ненужные; выбор сохраняется в этом браузере.',
  /** Switch in the settings for editing queries with Agent Actions */
  'vision.settings.ai.edit-query': 'Редактирование запросов',
  /** Description of the switch for editing queries with Agent Actions */
  'vision.settings.ai.edit-query.description':
    '«Редактировать» изменяет запрос в соответствии с вашим описанием.',
  /** Switch in the settings that turns every AI feature on or off */
  'vision.settings.ai.enabled': 'Использовать AI-функции',
  /** Switch in the settings for explaining queries with Agent Actions */
  'vision.settings.ai.explain-query': 'Объяснение запросов',
  /** Description of the switch for explaining queries with Agent Actions */
  'vision.settings.ai.explain-query.description':
    '«Объясните мне это» на панели «Объяснение». План запроса остаётся доступным.',
  /** Switch in the settings for fixing lint problems with Agent Actions */
  'vision.settings.ai.fix-lint': 'Исправление проблем линтера',
  /** Description of the switch for fixing lint problems with Agent Actions */
  'vision.settings.ai.fix-lint.description':
    '«Исправить с помощью AI» на панели Lint устраняет проблемы, найденные линтером.',
  /** Switch in the settings for generating mutations with Agent Actions */
  'vision.settings.ai.generate-mutations': 'Генерация мутаций',
  /** Description of the switch for generating mutations with Agent Actions */
  'vision.settings.ai.generate-mutations.description':
    'Кнопка Generate на панели Mutate создаёт мутации по описанию.',
  /** Switch in the settings for generating queries with Agent Actions */
  'vision.settings.ai.generate-query': 'Генерация запросов',
  /** Description of the switch for generating queries with Agent Actions */
  'vision.settings.ai.generate-query.description': 'Кнопка Generate создаёт запрос по описанию.',
  /** Title of the settings that switch Vision's AI features off */
  'vision.settings.ai.title': 'Функции ИИ',
  /** Button in the settings dialog that clears the stored state */
  'vision.settings.clear-storage': 'Очистить хранилище',
  /** Confirmation button for clearing the storage */
  'vision.settings.clear-storage.confirm': 'Да, очистить хранилище',
  /** Explanation of what clearing the storage does */
  'vision.settings.clear-storage.description':
    'Удаляет библиотеку функций и закрытые вкладки, а также сбрасывает открытые вкладки и эти настройки по умолчанию в этом браузере. Общие вкладки сохраняются.',
  /** Toast shown after the storage was cleared */
  'vision.settings.clear-storage.success': 'Хранилище очищено',
  /** Explanation at the top of the settings dialog */
  'vision.settings.description':
    'Настройки по умолчанию для новых вкладок. Открытые вкладки сохраняют свои параметры.',
  /** Switch in the settings that reformats a prettified query when the query editor is resized */
  'vision.settings.editor.auto-format-on-resize': 'Автоформатирование GROQ при изменении размера',
  /** Description of the switch that reformats a prettified query when the query editor is resized */
  'vision.settings.editor.auto-format-on-resize.description':
    'Когда редактор запросов становится шире или уже, запрос, отформатированный с помощью Prettify, заново форматируется под новую ширину. Запросы, отформатированные вами вручную, остаются без изменений.',
  /** Title of the settings section about the query editor */
  'vision.settings.editor.title': 'Редактор запросов',
  /** Explains the settings that pick the snippets of the Export query dialog and their order */
  'vision.settings.export-snippets.description':
    'Фрагменты кода, которые предлагает диалог экспорта запроса в виде вкладок в указанном порядке. Отключите те, которыми не пользуетесь; выбор сохраняется в этом браузере.',
  /** Accessible label of the button that moves an export snippet one tab later */
  'vision.settings.export-snippets.move-down': 'Переместить {{snippet}} вниз',
  /** Accessible label of the button that moves an export snippet one tab earlier */
  'vision.settings.export-snippets.move-up': 'Переместить {{snippet}} вверх',
  /** Button that shows every export snippet again, in the default order */
  'vision.settings.export-snippets.reset': 'Восстановить значения по умолчанию',
  /** Title of the settings that pick the snippets of the Export query dialog */
  'vision.settings.export-snippets.title': 'Фрагменты кода для экспорта',
  /** Explains the setting listing the fields left out of History diffs */
  'vision.settings.history-diff.description':
    'По одному пути поля в строке. Путь совпадает на любом уровне вложенности результата, поэтому _rev скрывает ревизию каждого документа в нём. В каждом сравнении изменений эти поля всё равно можно показать.',
  /** Button restoring the default fields left out of History diffs */
  'vision.settings.history-diff.reset': 'Восстановить значения по умолчанию',
  /** Label of the setting listing the fields left out of History diffs */
  'vision.settings.history-diff.title': 'Поля, скрытые в сравнениях изменений на вкладке History',
  /** Switch in the settings that lets the Sync tags row show what each tag stands for */
  'vision.settings.response.resolve-sync-tags': 'Расшифровывать теги синхронизации',
  /** Description of the switch that lets the Sync tags row show what each tag stands for */
  'vision.settings.response.resolve-sync-tags.description':
    'Показывать, какие документы обозначает каждый тег синхронизации на панели ответа: все документы, тип, id или slug. Нажмите на теги синхронизации, чтобы переключиться на теги в исходном виде. Для поиска документов отправляется несколько дополнительных запросов в dataset, из которого получен ответ.',
  /** Title of the settings section about the Response panel */
  'vision.settings.response.title': 'Панель ответа',
  /** Switch in the settings that turns the Content Source Map features on */
  'vision.settings.source-map.enabled': 'Функции Content Source Map',
  /** Description of the switch in the settings that turns the Content Source Map features on */
  'vision.settings.source-map.enabled.description':
    'Показывает параметр «Include content source map» и вкладку Content Source Map. Пока функция отключена, запросы и фрагменты кода для экспорта запроса никогда не запрашивают карту источников.',
  /** Label of the setting picking the `resultSourceMap` value queries send */
  'vision.settings.source-map.format': 'Формат source map',
  /** Option of the content source map format setting: `resultSourceMap: true` */
  'vision.settings.source-map.format.default': 'Стандартный (true)',
  /** Description of the setting picking the `resultSourceMap` value queries send */
  'vision.settings.source-map.format.description':
    'Значение resultSourceMap, отправляемое всякий раз, когда запрос требует source map: при включенной опции «Include content source map», из Fetch source map и в фрагментах кода Export query.',
  /** Option of the content source map format setting: `resultSourceMap: 'withKeyArraySelector'` */
  'vision.settings.source-map.format.with-key-array-selector':
    'Элементы массива по _key (withKeyArraySelector)',
  /** Title of the settings section about Content Source Maps */
  'vision.settings.source-map.title': 'Content Source Map',
  /** Title of the settings dialog */
  'vision.settings.title': 'Настройки',
  /** Empty state of the shared tabs panel */
  'vision.shared.empty':
    'Общих вкладок пока нет. Чтобы поделиться вкладкой со всеми, кто использует этот dataset, выберите «Share tab» в меню «More actions» над ее запросом.',
  /** Shortcut description: close dialogs and menus */
  'vision.shortcuts.close': 'Закрыть диалоговые окна и меню',
  /** Shortcut description: close the query tab that is showing */
  'vision.shortcuts.close-tab': 'Закрыть текущую вкладку',
  /** Shortcut that lists the functions matching the name being typed in the query editor */
  'vision.shortcuts.complete': 'Дополнить имя функции',
  /** Shortcut description: copy the query, or the params while they have focus */
  'vision.shortcuts.copy-query': 'Скопировать запрос или параметры, когда они в фокусе',
  /** Shortcut that turns the selected projection, or the one around the cursor, into a custom function */
  'vision.shortcuts.extract-function': 'Вынести проекцию под курсором в функцию',
  /** Shortcut description: run the query */
  'vision.shortcuts.fetch': 'Выполнить запрос',
  /**
   * Note under the editor shortcuts in the keyboard shortcuts dialog. Tab indents inside the code
   * editors, so the keyboard needs another way out of them
   */
  'vision.shortcuts.leave-editor':
    'Внутри редактора клавиша Tab делает отступ. Чтобы выйти из редактора с клавиатуры, нажмите Esc, а затем в течение двух секунд — Tab или Shift+Tab.',
  /** Shortcut description: open a new query tab */
  'vision.shortcuts.new-tab': 'Открыть новую вкладку',
  /** Shortcut description: move the cursor to the next lint finding in the query editor */
  'vision.shortcuts.next-finding': 'Перейти к следующему замечанию линтера',
  /** Shortcut description: show the query tab after the current one, the first after the last */
  'vision.shortcuts.next-tab': 'Перейти к следующей вкладке',
  /** Shortcut description: reformat the query, or the params JSON while it has focus */
  'vision.shortcuts.prettify': 'Отформатировать запрос или JSON параметров, когда он в фокусе',
  /** Shortcut description: show the query tab before the current one, the last before the first */
  'vision.shortcuts.previous-tab': 'Перейти к предыдущей вкладке',
  /**
   * Note under the tab shortcuts in the keyboard shortcuts dialog. Browsers keep VS Code's keys
   * for their own tabs, except in an app window, which has none; `keys` lists them, eg "⌘+N, ⌘+W"
   */
  'vision.shortcuts.tabs-app-window':
    'Собственные сочетания клавиш VS Code для вкладок также работают в окне установленного приложения: {{keys}}',
  /** Title of the keyboard shortcuts dialog */
  'vision.shortcuts.title': 'Сочетания клавиш',
  /** Sidebar item and drawer title for the tabs closed in the last 30 days, which can be reopened */
  'vision.sidebar.closed-tabs': 'Восстановить вкладки',
  /** Sidebar toggle: show icons only */
  'vision.sidebar.collapse': 'Свернуть боковую панель',
  /** Sidebar toggle: show labels next to the icons */
  'vision.sidebar.expand': 'Развернуть боковую панель',
  /** Accessible label for the sidebar navigation */
  'vision.sidebar.label': 'Боковая панель Vision',
  /** Sidebar item opening the settings dialog */
  'vision.sidebar.settings': 'Настройки',
  /** Sidebar item and drawer title for shared tabs, the tabs stored as shared queries */
  'vision.sidebar.shared-queries': 'Общие вкладки',
  /** Sidebar item opening the keyboard shortcuts dialog */
  'vision.sidebar.shortcuts': 'Сочетания клавиш',
  /** Accessible name of the read-only editor showing the content source map as JSON */
  'vision.source-map.editor': 'Content source map, JSON',
  /** Empty state of the content source map panel */
  'vision.source-map.empty': 'В этом ответе нет content source map.',
  /** Empty state of the content source map panel after "Fetch source map" came back without one */
  'vision.source-map.empty-after-fetch': 'Запрос вернулся без content source map.',
  /** Button in the content source map panel that runs the query once with a source map */
  'vision.source-map.fetch': 'Получить source map',
  /** Explains the "Fetch source map" button */
  'vision.source-map.fetch.description':
    'Выполняет запрос один раз с source map только для этой вкладки. Результат и ваши параметры остаются без изменений.',
  /** Shown when "Fetch source map" failed; `message` is the error */
  'vision.source-map.fetch.error': 'Не удалось получить source map: {{message}}',
  /** Explains the "Include content source map" option, next to the button that shows it */
  'vision.source-map.include-hint':
    'Чтобы получать source map при каждом запросе, включите «Include content source map» в параметрах. Тогда фрагменты кода в «Экспорте запроса» тоже будут его запрашивать.',
  /** Beside the content source map's view menu, when the map came from "Fetch source map" */
  'vision.source-map.one-off': 'Получено однократно, до следующего запроса',
  /** Button in the content source map panel that opens Options on "Include content source map" */
  'vision.source-map.show-option': 'Показать параметр',
  /** Accessible label of the divider between the result and the response details panel */
  'vision.split.bottom-panel':
    'Изменение размера панели сведений об ответе: перетаскивайте или используйте клавиши со стрелками; Home и End — переход к границам, Enter — сброс',
  /** Accessible label of the divider between the query editor and the params */
  'vision.split.query-params':
    'Изменение размера запроса и параметров: перетаскивайте или используйте клавиши со стрелками; Home и End — переход к границам, Enter — сброс',
  /** Accessible label of the divider between the query editor and the request details panel */
  'vision.split.request-bottom-panel':
    'Изменение размера панели сведений о запросе: перетаскивайте или используйте клавиши со стрелками; Home и End — переход к границам, Enter — сброс',
  /** Accessible label of the divider between the request and response panes */
  'vision.split.request-response':
    'Изменение размера панелей запроса и ответа: перетаскивайте или используйте клавиши со стрелками; Home и End — переход к границам, Enter — сброс',
  /** Toast shown when the tab being shared is the same query as one already shared */
  'vision.tabs.already-shared': 'Эта вкладка уже является общей',
  /** Accessible label for the button closing a query tab */
  'vision.tabs.close-tab': 'Закрыть вкладку',
  /** Accessible label for the list of query tabs */
  'vision.tabs.label': 'Вкладки запросов',
  /** Accessible label for the button opening a new query tab */
  'vision.tabs.new-tab': 'Новая вкладка',
  /**
   * Menu item sharing a tab with everyone using the dataset, or sharing a shared tab again after
   * it changed, and the title of the dialog confirming a first share
   */
  'vision.tabs.share': 'Поделиться вкладкой',
  /** Toast shown when sharing a tab failed */
  'vision.tabs.share-failed': 'Не удалось поделиться вкладкой',
  /** Toast shown when a tab was shared */
  'vision.tabs.share-success': 'Вкладка стала общей',
  /** Toast shown when a shared tab was shared again, replacing what was shared */
  'vision.tabs.share-update-success': 'Общая вкладка обновлена',
  /** Accessible label of the icon marking a tab the user shared */
  'vision.tabs.shared': 'Общая вкладка',
  /** Toast shown when edits to a shared tab could not be saved, so they are undone */
  'vision.tabs.sync-failed': 'Не удалось сохранить ваши изменения в общей вкладке',
  /** Placeholder of the input renaming a tab */
  'vision.tabs.title-placeholder': 'Название вкладки',
  /** Menu item that stops sharing a tab: the tab stays open, only for the user who shared it */
  'vision.tabs.unshare': 'Закрыть общий доступ к вкладке',
  /** Toast shown when unsharing a tab failed */
  'vision.tabs.unshare-failed': 'Не удалось закрыть общий доступ к вкладке',
  /** Toast shown when a tab was unshared */
  'vision.tabs.unshare-success': 'Общий доступ к вкладке закрыт',
  /** Title of a tab whose query is still empty */
  'vision.tabs.untitled': 'Запрос без названия',
  /** Title the browser shows for the WebMCP tool that lints a query */
  'vision.webmcp.check-query': 'Проверить GROQ-запрос в Vision',
  /** Title the browser shows for the WebMCP tool that describes the workspace schema */
  'vision.webmcp.describe-schema': 'Описать схему в Vision',
  /** Title the browser shows for the WebMCP tool that returns a query plan */
  'vision.webmcp.explain-query': 'Объяснить GROQ-запрос в Vision',
  /** Title the browser shows for the WebMCP tool that reads the active Vision tab */
  'vision.webmcp.get-state': 'Прочитать открытую вкладку Vision',
  /** Title the browser shows for the WebMCP tool that opens a query in a new tab */
  'vision.webmcp.open-query': 'Открыть GROQ-запрос в Vision',
  /** Title the browser shows for the WebMCP tool that runs mutations as a dry run */
  'vision.webmcp.preview-mutations': 'Предварительно просмотреть мутации в Vision',
  /** Title the browser shows for the WebMCP tool that runs a query */
  'vision.webmcp.run-query': 'Выполнить GROQ-запрос в Vision',
})
