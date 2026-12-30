import {removeUndefinedLocaleResources} from 'sanity'

export default removeUndefinedLocaleResources({
  /** Label for action "Copy to clipboard", tied to the "Query URL" field. Also used for accessibility purposes on button */
  'action.copy-url-to-clipboard': 'Скопіювати в буфер обміну',
  /**
   * Label for deleting a query
   * @deprecated no longer in use
   */
  'action.delete': 'Видалити',
  /**
   * Label for editing a query's title
   * @deprecated no longer in use
   */
  'action.edit-title': 'Редагувати назву',
  /**
   * Label for stopping an ongoing listen operation
   * @deprecated no longer in use
   */
  'action.listen-cancel': 'Зупинити',
  /**
   * Label for setting up a listener
   * @deprecated no longer in use
   */
  'action.listen-execute': 'Слухати',
  /**
   * Label for query loading table
   * @deprecated no longer in use
   */
  'action.load-queries': 'Завантажити запити',
  /**
   * Label for loading a query
   * @deprecated no longer in use
   */
  'action.load-query': 'Завантажити запит',
  /** Label for cancelling an ongoing query */
  'action.query-cancel': 'Скасувати',
  /** Label for executing the query, eg doing a fetch */
  'action.query-execute': 'Отримати',
  /**
   * Label for saving a query
   * @deprecated no longer in use
   */
  'action.save-personal-copy': 'Зберегти особисту копію',
  /**
   * Label for saving a personal query
   * @deprecated no longer in use
   */
  'action.save-personal-query': 'Зберегти як особистий',
  /**
   * Label for saving a query
   * @deprecated no longer in use
   */
  'action.save-query': 'Зберегти запит',
  /**
   * Label for saving a shared query
   * @deprecated no longer in use
   */
  'action.save-shared-query': 'Зберегти як спільний',
  /**
   * Label for unsharing a query
   * @deprecated no longer in use
   */
  'action.unshare': 'Скасувати спільний доступ',
  /**
   * Label for updating a query
   * @deprecated no longer in use
   */
  'action.update': 'Оновити',

  /**
   * Label for actions user can take
   * @deprecated no longer in use
   */
  'label.actions': 'Дії',
  /**
   * Label for all saved queries
   * @deprecated no longer in use
   */
  'label.all': 'Усі',
  /**
   * Label for saved queries that have been edited
   * @deprecated no longer in use
   */
  'label.edited': 'Відредаговано',
  /**
   * Some features has a "New" label indicating that the feature was recently introduced.
   * This defines what the text of that label is. Keep it short and sweet.
   * @deprecated no longer in use
   */
  'label.new': 'Нове',
  /**
   * Label for query type "personal"
   * @deprecated no longer in use
   */
  'label.personal': 'Особистий',
  /**
   * Label for savedAt date
   * @deprecated no longer in use
   */
  'label.saved-at': 'Збережено о',
  /**
   * Saved queries
   * @deprecated no longer in use
   */
  'label.saved-queries': 'Збережені запити',
  /** Search queries */
  'label.search-queries': 'Пошук запитів',
  /** Share query */
  'label.share': 'Поділитися',
  /**
   * Label for query type "shared"
   * @deprecated no longer in use
   */
  'label.shared': 'Спільні',
  /**
   * Label for saved query type "team"
   * @deprecated no longer in use
   */
  'label.team': 'Команда',
  /** Label for untitled query fallback */
  'label.untitled-query': 'Без назви',

  /** Error message for when the "Params" input are not a valid json */
  'params.error.params-invalid-json': 'Параметри не є дійсним JSON',
  /** Label for "Params" (parameters) editor/input */
  'params.label': 'Параметри',

  /** Label for 'Column' indicator when there is an error within the query */
  'query.error.column': 'Стовпець',
  /** Label for 'Line' indicator when there is an error within the query */
  'query.error.line': 'Лінія',
  /** Extra explanation when a 400 is returned for a release perspective on an old API version */
  'query.error.unsupported-release-perspective':
    'Ця версія API не підтримує складні перспективи. Використовуйте {{apiVersion}} або новішу версію.',
  /** Extra explanation when a 400 is returned for a variant on an incompatible API version */
  'query.error.unsupported-variant':
    'Ця версія API не підтримує варіанти контенту. Використовуйте {{apiVersion}} або новішу версію.',
  /** Label for "Query" editor/input */
  'query.label': 'Запит',
  /** Label for the "Query URL" field, shown after executing a query, and allows for copying */
  'query.url': 'URL запиту',

  /** Label for "End to End time" information of the fetched query */
  'result.end-to-end-time-label': 'Кінець-до-кінця',
  /** Label for "Execution time" information of the fetched query */
  'result.execution-time-label': 'Виконання',
  /** Label for "Result" explorer/view */
  'result.label': 'Результат',
  /** Tooltip text shown when the query result is not encodable as CSV */
  'result.save-result-as-csv.not-csv-encodable': 'Результат не може бути закодований як CSV',
  /**
   * Label for "Save result as" result action
   * @deprecated no longer in use
   */
  'result.save-result-as-format': 'Зберегти результат як <SaveResultButtons/>',
  /**
   * "Not applicable" message for when there is no Execution time or End to End time information
   * available for the query (eg when the query has not been executed, or errored)
   */
  'result.timing-not-applicable': 'не застосовно',

  /**
   * Query already saved error label
   * @deprecated no longer in use
   */
  'save-query.already-saved': 'Запит вже збережено',
  /** Save error label */
  'save-query.error': 'Помилка збереження запиту',
  /**
   * Save personal copy success label
   * @deprecated no longer in use
   */
  'save-query.personal-copy-success': 'Особисту копію збережено',
  /** Warning displayed before sharing a query */
  'save-query.share-warning':
    'Спільні запити зберігаються як документи у вашому dataset і враховуються в межах вашої квоти на документи.',
  /**
   * Save shared query success label
   * @deprecated no longer in use
   */
  'save-query.shared-success': 'Спільний запит збережено',
  /**
   * Save success label
   * @deprecated no longer in use
   */
  'save-query.success': 'Запит збережено',
  /**
   * Save unshared query success label
   * @deprecated no longer in use
   */
  'save-query.unshared-success': 'Запит переміщено до особистих',

  /** Label for the "API version" dropdown in settings */
  'settings.api-version-label': 'Версія API',
  /** Tooltip shown when the API version selector is locked because a variant is selected */
  'settings.api-version-locked-for-variant':
    'Коли вибрано варіант, версія API має бути {{apiVersion}}.',
  /**
   * Label for the "Custom API version" input in settings, shown when "other" is chosen as API version
   * @deprecated no longer in use
   */
  'settings.custom-api-version-label': 'Спеціальна версія API',
  /** Label for the "Dataset" dropdown in vision settings */
  'settings.dataset-label': 'Dataset',
  /** Error label for when the API version in 'Custom API version' input is invalid */
  'settings.error.invalid-api-version': 'Недійсна версія API',
  /**
   * Label for the "other" versions within the "API version" dropdown
   * @deprecated no longer in use
   */
  'settings.other-api-version-label': 'Інше',
  /**
   * Label for the "Perspective" dropdown in vision settings
   * @see {@link https://www.sanity.io/docs/perspectives}
   */
  'settings.perspective-label': 'Perspective',
  /**
   * Notification about previewDrafts to drafts rename
   * @deprecated no longer in use
   */
  'settings.perspective.preview-drafts-renamed-to-drafts.description':
    'Перспектива "<code>previewDrafts</code>" була перейменована на "<code>drafts</code>" і тепер є застарілою. Ця зміна стосується всіх версій з підтримкою перспективи (>= v2021-03-25).',
  /**
   * Call to action to read the docs related to "Perspectives"
   * @deprecated no longer in use
   */
  'settings.perspectives.action.docs-link': 'Читати документацію',
  /** Option for selecting default perspective */
  'settings.perspectives.default': 'Без перспективи (за замовчуванням API)',
  /**
   * Description for popover that explains what "Perspectives" are
   * @deprecated no longer in use
   */
  'settings.perspectives.description':
    'Perspectives дозволяють вашому запиту працювати з різними "видами" контенту у вашому dataset',
  /**
   * Description for upcoming default perspective change
   * @deprecated no longer in use
   */
  'settings.perspectives.new-default.description':
    'Перспектива за замовчуванням зміниться з "<code>raw</code>" на "<code>published</code>" у майбутній версії API. Будь ласка, зверніться до документації за додатковою інформацією.',
  /**
   * Label for the pinned release perspective
   * @deprecated no longer in use
   */
  'settings.perspectives.pinned-release-label': 'Закріплений реліз',
  /** Label for the scheduled drafts perspective */
  'settings.perspectives.scheduled-drafts': 'Заплановані чернетки',
  /**
   * Title for popover that explains what "Perspectives" are
   * @deprecated no longer in use
   */
  'settings.perspectives.title': 'Perspectives',

  /** Tooltip and accessible label of the `…` buttons that open a menu of more actions */
  'vision.actions.more': 'Більше дій',
  /** Tooltip line of every control that calls Sanity Agent Actions, which bills AI credits */
  'vision.agent-actions.credits': 'Використовує один кредит ШІ на запит',
  /** Under an Agent Actions control: the organization's AI credits balance this month */
  'vision.ai-credits.balance': 'Залишилося {{balance}} з {{quota}} кредитів ШІ цього місяця.',
  /** Under an Agent Actions control: the credits used beyond the plan's monthly quota */
  'vision.ai-credits.deficit':
    'Цього місяця використано {{used}} кредитів ШІ, що на {{deficit}} більше, ніж включено ({{quota}}).',
  /** Body of the out-of-credits card, with the credits used and the plan's monthly quota */
  'vision.ai-credits.limit.description':
    'Ваша організація використала {{used}} із {{quota}} кредитів ШІ цього місяця, тому Sanity Agent Actions призупинено до наступного місяця або до підвищення ліміту витрат.',
  /** Body of the out-of-credits card when the usage and the quota are unknown */
  'vision.ai-credits.limit.description-unknown':
    'Ваша організація досягла ліміту витрат на кредити ШІ, тому Sanity Agent Actions призупинено до наступного місяця або до підвищення ліміту.',
  /** Body of the out-of-credits card where a bigger plan comes with more credits */
  'vision.ai-credits.limit.description-upgrade':
    'Ваша організація використала {{used}} із {{quota}} кредитів ШІ, включених у її план цього місяця, тому Sanity Agent Actions призупинено до наступного місяця або до оновлення плану.',
  /** Body of the out-of-credits card where a bigger plan comes with more credits, when the usage and the quota are unknown */
  'vision.ai-credits.limit.description-upgrade-unknown':
    'Ваша організація використала всі кредити ШІ, включені в її план цього місяця, тому Sanity Agent Actions призупинено до наступного місяця або до оновлення плану.',
  /** Link in the out-of-credits card to the documentation of AI credits */
  'vision.ai-credits.limit.learn-more': 'Як працюють кредити ШІ',
  /** Button in the out-of-credits card leading to the organization's spending limits in Manage */
  'vision.ai-credits.limit.manage': 'Керувати кредитами ШІ',
  /** Title of the card shown where the organization is out of AI credits */
  'vision.ai-credits.limit.title': 'Кредити ШІ закінчилися',
  /** Button in the out-of-credits card opening the upsell dialog for a plan with more AI credits */
  'vision.ai-credits.limit.upgrade': 'Оновити план',
  /** Link after the AI credits note, to the organization's AI usage in Manage */
  'vision.ai-credits.usage': 'Використання ШІ',
  /** Under an Agent Actions control: the credits used, on a plan without a quota */
  'vision.ai-credits.used': 'Цього місяця використано {{used}} кредитів ШІ.',
  /** Button in the request column's action bar naming the API version requests go out with */
  'vision.api-version.button': 'API {{version}}',
  /** The API version button while queries go through the API CDN */
  'vision.api-version.button-cdn': 'API CDN {{version}}',
  /** The API version button while the "Other" API version input holds an unfinished version */
  'vision.api-version.button-invalid': 'Незавершена версія API',
  /** Tooltip of the API version button */
  'vision.api-version.tooltip':
    'Запити виконуються з версією API {{version}}. Виберіть, щоб змінити її в Options.',
  /** Tooltip of the API version button while queries go through the API CDN */
  'vision.api-version.tooltip-cdn':
    'Запити виконуються через API CDN з версією API {{version}}. Виберіть, щоб змінити її в Options.',
  /**
   * Tooltip of the API version button while the API CDN is asked for but the perspective, as the
   * perspective select names it, keeps queries on the API
   */
  'vision.api-version.tooltip-cdn-blocked':
    'Запити виконуються через API з версією API {{version}}, а не через API CDN: він не обслуговує perspective {{perspective}}. Виберіть, щоб змінити в Options.',
  /** Tooltip of the API version button while the "Other" input holds an unfinished version */
  'vision.api-version.tooltip-invalid':
    'Версія API в Options незавершена, тому нічого не можна отримати, доки її не буде завершено.',
  /** Tooltip of the API version button while a selected variant forces the variants API version */
  'vision.api-version.tooltip-locked':
    'Запити виконуються з версією API {{version}}, яка потрібна вибраному варіанту.',
  /**
   * Tooltip of the API version button while the API version is too old for the tab's perspective,
   * which is left off the queries; the perspective is named as the perspective select names it
   */
  'vision.api-version.tooltip-perspective-not-sent':
    'Запити виконуються з версією API {{version}} без perspective {{perspective}}, яку ця версія не підтримує. Виберіть, щоб дізнатися причину в Options.',
  /** When a tab in the Restore tabs drawer was closed; `date` is the date and time */
  'vision.closed-tabs.closed-at': 'Закрито {{date}}',
  /** Menu item deleting a tab from the Restore tabs drawer for good */
  'vision.closed-tabs.delete': 'Видалити назавжди',
  /** Empty state of the Restore tabs drawer */
  'vision.closed-tabs.empty':
    'Немає закритих вкладок. Вкладки, які ви закриваєте, зберігаються тут протягом 30 днів.',
  /** Menu item reopening a tab from the Restore tabs drawer */
  'vision.closed-tabs.restore': 'Відновити вкладку',
  /** Copy button of a pane header, for a moment after it copied */
  'vision.copied': 'Скопійовано',
  /** Label of the document after the change in the Delta panel */
  'vision.delta.after': 'Після',
  /** Label of the document before the change in the Delta panel */
  'vision.delta.before': 'До',
  /** What the Delta panel does */
  'vision.delta.description':
    'Виконує запит у режимі delta, як це роблять webhook, listeners і Sanity Functions на основі GROQ: before() і after() — це документ до і після зміни, @ — документ після неї, а delta::changedAny() порівнює їх. Виконується в браузері за допомогою groq-js. Порожня сторона означає відсутність документа: зміна створює або видаляє його.',
  /** Label of the document ID field in the Delta panel */
  'vision.delta.document-id': 'ID документа',
  /** Shown when there is a query but no documents to compare */
  'vision.delta.empty':
    'Завантажте історію документа або впишіть документи в поля «До» та «Після».',
  /** Shown when the query fails in delta mode */
  'vision.delta.failed': 'Не вдалося виконати запит у режимі delta: {{message}}',
  /** Shown when the After document is not valid JSON */
  'vision.delta.invalid-after': '«Після» не є дійсним JSON: {{message}}',
  /** Shown when the Before document is not valid JSON */
  'vision.delta.invalid-before': '«До» не є дійсним JSON: {{message}}',
  /** Button loading the document's revisions from the History API */
  'vision.delta.load': 'Завантажити історію',
  /** Shown when the history could not be loaded */
  'vision.delta.load-failed': 'Не вдалося завантажити історію: {{message}}',
  /** A delta filter that is true for the change */
  'vision.delta.matches': 'Збігається: webhook або функція з цим фільтром спрацює для цієї зміни.',
  /** A delta filter that is false for the change */
  'vision.delta.no-match':
    'Не збігається: webhook або функція з цим фільтром не спрацює для цієї зміни.',
  /** Shown while the query or its params cannot be sent */
  'vision.delta.no-request': 'Виправте запит і його параметри, щоб виконати його в режимі delta.',
  /** Heading of the delta result */
  'vision.delta.result': 'Результат',
  /** The After choice for a change that deletes the document */
  'vision.delta.revision.none-after': 'Нічого: зміна видаляє документ',
  /** The Before choice for a change that creates the document */
  'vision.delta.revision.none-before': 'Нічого: зміна створює документ',
  /** A revision in the Before and After lists */
  'vision.delta.revision.option': '{{time}} · {{revision}}',
  /** Accessible label for the button that closes the sidebar drawer */
  'vision.drawer.close': 'Закрити панель',
  /** Button under the query editor that opens the bar changing the query as described */
  'vision.edit.button': 'Редагувати',
  /** Explanation under the edit query field */
  'vision.edit.description':
    'Sanity Agent Actions змінюють GROQ відповідно до вашого опису, з урахуванням типів документів, а Content Lake перевіряє кожну спробу; кожна спроба використовує один кредит ШІ. Це замінює запит цієї вкладки та виконує його; скасування в редакторі повертає попередній запит.',
  /** Shown when the query could not be changed, above the reason */
  'vision.edit.failed': 'Не вдалося змінити запит',
  /** Accessible label of the description field in the edit query bar */
  'vision.edit.label': 'Як слід змінити запит?',
  /** Placeholder of the description field in the edit query bar */
  'vision.edit.placeholder': 'Також отримати ім’я автора та показувати лише опубліковані пости',
  /** Shown while the first attempt at the changed query is written */
  'vision.edit.progress': 'Змінюємо запит…',
  /** Button changing the query */
  'vision.edit.submit': 'Редагувати',
  /** The Copy button in the corner of the query and params editors, for a few seconds after a copy */
  'vision.editor.copied': 'Скопійовано',
  /** Button in the corner of the query and params editors that reformats their text */
  'vision.editor.format': 'Форматувати',
  /** Explanation at the top of the Explain panel */
  'vision.explain.description':
    'План запиту — це те, як Content Lake виконує запит: що він читає, фільтрує та сортує під час читання, а що залишається для наступних кроків. «Поясни мені це» просить Sanity Agent Actions описати запит простими словами, сказати, чи він працює добре, і запропонувати, як його покращити; це використовує один кредит ШІ.',
  /** Explanation at the top of the Explain panel when the AI explanation is switched off */
  'vision.explain.description-plan':
    'План запиту — це те, як Content Lake виконує запит: що він читає, фільтрує та сортує під час читання, а що залишається для наступних кроків.',
  /** Toggle under the explanation showing how the query plan runs the query, step by step */
  'vision.explain.details': 'Як він виконується, детально',
  /** Shown in the Explain panel while the query is empty */
  'vision.explain.empty': 'Напишіть запит, щоб його пояснити.',
  /** Button in the Explain panel asking Agent Actions to explain the query and its plan */
  'vision.explain.explain': 'Поясни мені це',
  /** Shown when the explanation could not be written */
  'vision.explain.failed': 'Не вдалося пояснити запит: {{message}}',
  /** Button under the explanation's suggestions that has Agent Actions make them to the query */
  'vision.explain.improve': 'Покращити запит',
  /** Explanation under the Improve query button */
  'vision.explain.improve.description':
    'Sanity Agent Actions вносять ці зміни до GROQ з урахуванням типів документів, а Content Lake перевіряє кожну спробу; кожна спроба використовує один кредит ШІ. Це замінює запит цієї вкладки та виконує його; скасування в редакторі повертає попередній запит.',
  /** Shown when the query could not be improved, above the reason */
  'vision.explain.improve.failed': 'Не вдалося покращити запит',
  /** Shown while the first attempt at the improved query is written */
  'vision.explain.improve.progress': 'Покращуємо запит…',
  /** A count the index computes without reading the documents */
  'vision.explain.insight.aggregate': 'Підраховано в індексі, без читання документів.',
  /** A subquery the plan runs once for all documents */
  'vision.explain.insight.batched-subquery':
    'Підзапит виконується один раз для всіх документів, одним пакетним отриманням, а не по одному разу для кожного документа.',
  /** Part of the filter runs in memory; the expression follows */
  'vision.explain.insight.filter-in-memory':
    'Частина фільтра виконується в пам’яті після читання: спочатку читається кожен документ, який пропускає індекс, що стає повільним на великих датасетах. Об’єднання (->) і функції у фільтрі не можуть використовувати індекс.',
  /** The in-memory filter when the verdict is that the query cannot be faster */
  'vision.explain.insight.filter-in-memory.cannot-improve':
    'Частина фільтра виконується в пам’яті після читання документів. Це робота, якої вимагають ці дані, і швидшого способу немає.',
  /** The index sorts and limits while reading */
  'vision.explain.insight.index-sort-limit':
    'Індекс сортує та обмежує документи під час їх читання.',
  /** The plan slices in memory */
  'vision.explain.insight.slice-in-memory':
    'Зріз береться в пам’яті після читання, а не як обмеження під час читання.',
  /** The in-memory slice when the verdict is that the query cannot be faster */
  'vision.explain.insight.slice-in-memory.cannot-improve':
    'Зріз береться в пам’яті після читання. Це робота, якої вимагають ці дані, і швидшого способу немає.',
  /** The plan sorts in memory */
  'vision.explain.insight.sort-in-memory':
    'Сортування відбувається в пам’яті після читання кожного збігу. Сортуйте за атрибутами, за якими може сортувати індекс.',
  /** The in-memory sort when the verdict is that the query cannot be faster */
  'vision.explain.insight.sort-in-memory.cannot-improve':
    'Сортування відбувається в пам’яті після читання кожного збігу. Це робота, якої вимагають ці дані, і швидшого способу немає.',
  /** Link under the plan insights to the guide on fast queries */
  'vision.explain.insights.guide': 'Високопродуктивний GROQ',
  /** Heading of the plan insights in the Explain panel */
  'vision.explain.insights.title': 'На що варто звернути увагу',
  /** Shown in the Explain panel while there is a query but an option, the API version, is unfinished */
  'vision.explain.invalid-options': 'Виправте версію API в Options, щоб пояснити запит.',
  /** Shown in the Explain panel while there is a query but the params are not valid */
  'vision.explain.invalid-params': 'Виправте помилки в Params, щоб пояснити запит.',
  /** Button in the Explain panel fetching the query plan */
  'vision.explain.plan': 'Показати план запиту',
  /** Shown when the query plan could not be fetched */
  'vision.explain.plan-failed': 'Не вдалося отримати план запиту: {{message}}',
  /** Heading of the query plan in the Explain panel */
  'vision.explain.plan-title': 'План запиту',
  /** Heading of the explanation's list of changes that would make the query faster */
  'vision.explain.suggestions.title': 'Ось як можна покращити ваш запит',
  /** Verdict of an explanation: the query does slow work, but there is no faster way to get its data */
  'vision.explain.verdict.cannot-improve':
    'Цей запит потребує певної роботи, але швидшого способу отримати ці дані насправді немає',
  /** Verdict of an explanation: a change to the query would make it faster */
  'vision.explain.verdict.improvable': 'Цей запит може бути швидшим',
  /** Verdict of an explanation: the query runs well as it is */
  'vision.explain.verdict.performant': 'Це хороший, швидкий запит',
  /** Toast shown after a code snippet was copied */
  'vision.export-query.copied': 'Фрагмент скопійовано в буфер обміну',
  /** Label for the button that copies a code snippet */
  'vision.export-query.copy': 'Копіювати фрагмент',
  /** Label for the button that copies every file of a code snippet, each under a comment with its path */
  'vision.export-query.copy-all': 'Копіювати всі файли',
  /** Accessible label and tooltip of the icon button in a file's header that copies that file */
  'vision.export-query.copy-file': 'Копіювати файл',
  /** Explanation at the top of the export query dialog */
  'vision.export-query.description':
    'Виконайте цей запит поза студією за допомогою одного з цих фрагментів.',
  /** Note under the curl snippet when the query is sent as a request body rather than in the URL */
  'vision.export-query.post-body-note':
    'Запит і параметри як пошукові параметри займають {{size}} символів; починаючи з {{limit}}, @sanity/client надсилає їх як тіло JSON, а не в URL, тож фрагмент робить так само.',
  /** Title of the dialog that exports the query as code snippets */
  'vision.export-query.title': 'Експортувати запит',
  /** Note under a snippet that reads an API token, because its perspective includes drafts or releases */
  'vision.export-query.token-env-note':
    'Перспектива {{perspective}} повертає чернетки або версії релізів, які може прочитати лише автентифікований запит. Задайте SANITY_API_TOKEN як токен із доступом на читання, лише на сервері.',
  /** Toast shown after the generated code was copied */
  'vision.export-types.copied': 'Код скопійовано в буфер обміну',
  /** Label for the button that copies the generated code */
  'vision.export-types.copy': 'Копіювати код',
  /** Shown in the types dialog when there is neither a schema evaluation nor a result */
  'vision.export-types.empty': 'Спершу виконайте запит, щоб був результат для визначення типів.',
  /** Why the workspace schema could not be used for the types; shown under the result fallback note */
  'vision.export-types.schema-unavailable':
    'Не вдалося використати схему робочої області для цього запиту: {{message}}',
  /** Note shown when the types were derived from the fetched result instead of the schema */
  'vision.export-types.source.result':
    'Визначено з отриманого результату, оскільки запит не вдалося обчислити за схемою робочої області.',
  /** Note shown when the types were derived from the workspace schema */
  'vision.export-types.source.schema':
    'Визначено зі схеми робочої області так само, як це робить sanity typegen.',
  /** Shown when the schema cannot be evaluated and the shown result belongs to an older query */
  'vision.export-types.stale-result':
    'Показаний результат отримано для іншого запиту або параметрів. Спершу виконайте поточний запит, щоб був результат для визначення типів.',
  /** Title of the dialog exporting TypeScript types for the result */
  'vision.export-types.title-typescript': 'Експорт TypeScript',
  /** Title of the dialog exporting a Zod schema for the result */
  'vision.export-types.title-zod': 'Експорт Zod',
  /** Button of a library function the query does not declare, which declares it at the top */
  'vision.functions.add': 'Додати до запиту',
  /** Shown on a library function the query declares the same way */
  'vision.functions.declared': 'У цьому запиті',
  /** Lint action on a call of a library function the query does not declare */
  'vision.functions.editor.add-from-library': 'Оголосити',
  /** Note in a function's hover documentation: the API version it needs */
  'vision.functions.editor.api-version': 'Потрібна версія API {{version}} або новіша',
  /** Detail of a completion for a custom function the query declares */
  'vision.functions.editor.completion-declared': 'у цьому запиті',
  /** Detail of a completion for a library function, which declares it too */
  'vision.functions.editor.completion-library': 'з вашої бібліотеки',
  /** Note in the hover documentation of a custom function the query declares */
  'vision.functions.editor.declared-on': 'Власна функція, оголошена в рядку {{line}}',
  /** Note in the hover documentation of the functions that only work in delta mode */
  'vision.functions.editor.delta-only':
    'Працює лише в режимі delta, де webhooks і Sanity Functions виконують свої фільтри',
  /** Button over a selected projection in the query editor, turning it into a custom function */
  'vision.functions.editor.extract': 'Винести у функцію',
  /** Note in the hover documentation of a library function the query does not declare */
  'vision.functions.editor.in-library': 'У вашій бібліотеці функцій, не оголошена в цьому запиті',
  /** Link at the end of a built-in function's hover documentation */
  'vision.functions.editor.reference': 'Довідник функцій GROQ',
  /** Explanation under the library heading in the Functions panel */
  'vision.functions.library.description':
    'Зберігається в цьому браузері для кожного dataset проєкту. Автодоповнення пропонує ці функції, а лінтер пропонує оголосити функцію, яку викликає запит.',
  /** Shown in the Functions panel while the library is empty */
  'vision.functions.library.empty':
    'Збережіть функцію, оголошену в запиті, щоб використовувати її в інших запитах.',
  /** Heading of the functions library in the Functions panel */
  'vision.functions.library.title': 'Бібліотека',
  /** Shown in the Functions panel while the query declares no custom functions */
  'vision.functions.query.empty':
    'Оголосіть власні функції на початку запиту або поставте курсор у проєкцію, наприклад author->{name}, і натисніть кнопку виносу над редактором ({{shortcut}}).',
  /** Heading of the functions the query declares in the Functions panel */
  'vision.functions.query.title': 'У цьому запиті',
  /** Removes a function from the library */
  'vision.functions.remove': 'Видалити з бібліотеки',
  /** Button of a library function the query declares differently, which puts the library's version in */
  'vision.functions.replace': 'Замінити в запиті',
  /** Accessible name of a declared function in the Functions panel, which selects it in the editor */
  'vision.functions.reveal': 'Показати {{name}} у редакторі',
  /** Button of a function the query declares that is not in the library yet */
  'vision.functions.save': 'Зберегти в бібліотеку',
  /** Shown on a function the query declares the way the library has it */
  'vision.functions.saved': 'Збережено',
  /** Button of a function the query declares differently from the library's version */
  'vision.functions.update': 'Оновити бібліотеку',
  /** Button over the query editor that opens the bar writing a query from a description */
  'vision.generate.button': 'Згенерувати',
  /** Closes the generate query bar */
  'vision.generate.close': 'Закрити',
  /** Explanation under the generate query field */
  'vision.generate.description':
    'Sanity Agent Actions пишуть GROQ на основі вашого опису та типів документів, а Content Lake перевіряє кожну спробу; кожна спроба використовує один AI-кредит. Згенерований запит замінює запит цієї вкладки та виконується; скасування в редакторі повертає попередній запит.',
  /** Shown when no query could be generated, above the reason */
  'vision.generate.failed': 'Не вдалося згенерувати запит',
  /** Accessible label of the description field in the generate query bar */
  'vision.generate.label': 'Що має отримувати запит?',
  /** Opens the last rejected attempt, without running it, to fix it by hand */
  'vision.generate.open-anyway': 'Відкрити останню спробу',
  /** Placeholder of the description field in the generate query bar */
  'vision.generate.placeholder':
    '10 найновіших авторів, відсортованих за прізвищем, а потім за ім’ям',
  /** Shown while the first attempt at a query is written */
  'vision.generate.progress': 'Написання запиту…',
  /** Shown while a rejected attempt is retried */
  'vision.generate.progress-retry': 'Виправлення запиту (спроба {{attempt}} з {{max}})…',
  /** Button generating the query */
  'vision.generate.submit': 'Згенерувати',
  /** Link at the bottom of a help popover, to the docs page about what it explains */
  'vision.help.read-docs': 'Читати документацію',
  /** Heading of the explanation summary an AI improvement of the query followed, in the history */
  'vision.history.ai.explanation': 'Пояснення',
  /** In a history entry, what the AI was asked when it fitted the query to the document list */
  'vision.history.ai.fit-document-list':
    'Попросили змінити запит так, щоб його результат можна було показати в поданні «Documents»',
  /** Heading of the lint findings Fix with AI was asked to fix, in the history */
  'vision.history.ai.lint-findings': 'Результати лінтингу',
  /** Where a lint finding Fix with AI was asked to fix is, in the history */
  'vision.history.ai.lint-location': 'Рядок {{line}}, стовпець {{column}}',
  /** Heading of the description the user wrote for Generate query or Edit with AI, in the history */
  'vision.history.ai.prompt': 'Запит до AI',
  /** Heading of the explanation's suggestions an AI improvement made, in the history */
  'vision.history.ai.suggestions': 'Пропозиції',
  /** Badge on a history entry the API CDN answered */
  'vision.history.cdn': 'API CDN',
  /** Badge on a history entry the API CDN answered from its cache */
  'vision.history.cdn-cache-hit': 'Потрапляння в кеш CDN',
  /** A history entry whose result differs from the previous result, which is no longer kept */
  'vision.history.changed': 'Змінено',
  /**
   * Toggle on a history entry that shows how its request and result differ from the previous
   * successful fetch
   */
  'vision.history.changes': 'Зміни',
  /** Shown instead of the changes when they could not be loaded or rendered */
  'vision.history.changes-failed': 'Не вдалося показати зміни.',
  /** Button retrying to show the changes of a history entry */
  'vision.history.changes-retry': 'Повторити',
  /** Above the changes of a history entry: the fetch they are compared with */
  'vision.history.compared-with': 'Порівняно із запитом о {{time}}',
  /**
   * Label of the diff of the GROQ query in the changes of a history entry an AI action wrote: the
   * query the action started from, and the one it wrote
   */
  'vision.history.diff.ai-query': 'Запит до та після AI',
  /** Label of the diff of the GROQ params in a history entry's changes */
  'vision.history.diff.params': 'Параметри',
  /** Label of the diff of the GROQ query in a history entry's changes */
  'vision.history.diff.query': 'Запит',
  /** Instead of the query diff, when the two queries only differ in whitespace and line breaks */
  'vision.history.diff.query-formatting-only': 'Змінилося лише форматування',
  /** Label of the diff of the query result in a history entry's changes */
  'vision.history.diff.result': 'Результат',
  /**
   * Label of the diff of the request URL in a history entry's changes: the API host, version and
   * dataset, and options such as the perspective
   */
  'vision.history.diff.url': 'URL запиту',
  /** Empty state of the history panel */
  'vision.history.empty': 'Ще нічого не отримано',
  /** Status label for a failed fetch in the history */
  'vision.history.failed': 'Помилка',
  /** Button putting the hidden fields back into the diff out of a history entry's changes */
  'vision.history.hide-hidden': 'Приховати їх',
  /** Next to a history entry's changes: the fields the diff leaves out */
  'vision.history.hiding': 'Приховано: {{fields}}',
  /** A history entry whose result only differs from the previous one in hidden fields */
  'vision.history.only-hidden-changed': 'Змінилися лише приховані поля',
  /** History reason: Edit with AI changed the tab's query as the user described, and ran it */
  'vision.history.reason.ai.edit': 'Відредаговано за допомогою AI',
  /** History reason: AI rewrote the query so its result lists documents, and ran it */
  'vision.history.reason.ai.fit-document-list': 'Оновлено для списку документів за допомогою AI',
  /** History reason: Fix with AI in the Lint panel fixed the query's lint findings, and ran it */
  'vision.history.reason.ai.fix-lint': 'Проблеми лінтера виправлено за допомогою AI',
  /** History reason: Generate query wrote a query from the user's description, and ran it */
  'vision.history.reason.ai.generate': 'Згенеровано за допомогою AI',
  /** History reason: Improve query made the explanation's suggestions to the query, and ran it */
  'vision.history.reason.ai.improve': 'Покращено за допомогою AI на основі пояснення',
  /** History reason: a tab opened with a generated query fetched it */
  'vision.history.reason.generated': 'Згенерований запит',
  /** History reason: a link to the tool named a query URL, which opened in a tab and ran */
  'vision.history.reason.link': 'Відкрито посилання',
  /** History reason: a live event matched the query's sync tags */
  'vision.history.reason.live': 'Оновлення в реальному часі',
  /** History reason: the live connection asked every client to refetch */
  'vision.history.reason.live-restart': 'Live-з’єднання перезапущено',
  /** History reason: a saved query was loaded into a tab that refetches automatically */
  'vision.history.reason.load': 'Запит завантажено',
  /** History reason: the fetch button was pressed */
  'vision.history.reason.manual': 'Кнопка отримання',
  /** History reason: dataset, API version or perspective changed while refetching automatically */
  'vision.history.reason.options': 'Параметри змінено',
  /** History reason: a query URL was pasted into the tab, which runs it */
  'vision.history.reason.paste': 'Вставлений URL',
  /** History reason: a tab that refetches automatically was opened again, or the studio reloaded */
  'vision.history.reason.resume': 'Автоматичне повторне отримання відновлено',
  /** History reason: the keyboard shortcut was used */
  'vision.history.reason.shortcut': 'Комбінація клавіш',
  /** A history entry whose result is the same as the previous result, for a changed request */
  'vision.history.same-result': 'Той самий результат',
  /** Button showing the hidden fields in a history entry's changes */
  'vision.history.show-hidden': 'Показати їх',
  /** Next to a history entry's changes while the hidden fields are shown */
  'vision.history.showing-hidden': 'Показано {{fields}}, приховані за замовчуванням',
  /** A history entry whose result, or the previous one, is too large to compare */
  'vision.history.too-large': 'Завеликий для порівняння',
  /** A history entry whose result is the same as the previous result */
  'vision.history.unchanged': 'Без змін',
  /** Shown in the Lint panel while the query has no lint findings */
  'vision.lint.empty':
    'Немає зауважень лінтера. Проблеми, які лінтер GROQ знаходить у запиті, відображаються тут під час введення; виберіть одну, щоб виділити її в редакторі.',
  /** Button in the Lint panel that fixes the listed problems with Agent Actions */
  'vision.lint.fix': 'Виправити за допомогою ШІ',
  /** Shown when the lint problems could not be fixed, above the reason */
  'vision.lint.fix.failed': 'Не вдалося виправити проблеми',
  /** Opens the last rejected fix, without running it, to finish by hand */
  'vision.lint.fix.open-anyway': 'Відкрити останню спробу',
  /** Shown while the fixed query is written */
  'vision.lint.fix.progress': 'Виправлення запиту…',
  /** Button in the Lint panel when every listed problem has a suggestion, which it writes in place without Agent Actions */
  'vision.lint.fix.suggestions': 'Застосувати пропозиції',
  /** Where a lint finding sits in the query, shown under its message */
  'vision.lint.position': 'Рядок {{line}}, стовпець {{column}}',
  /** Where a lint finding caused by a param's value is: the param, and the item in it (`type`, `types[1]`) */
  'vision.lint.position-param': 'Параметри · {{param}}',
  /** Severity badge of a lint finding */
  'vision.lint.severity.error': 'Помилка',
  /** Severity badge of a lint finding */
  'vision.lint.severity.hint': 'Підказка',
  /** Severity badge of a lint finding */
  'vision.lint.severity.info': 'Інформація',
  /** Severity badge of a lint finding */
  'vision.lint.severity.warning': 'Попередження',
  /** Lint action writing the type, field or operator a schema finding suggests */
  'vision.lint.use-suggestion': 'Використати {{suggestion}}',
  /** Button in the request column's action bar that refetches automatically */
  'vision.live.button': 'Живе отримання',
  /** Tooltip of the Live button while automatic refetching is off */
  'vision.live.button.start': 'Отримувати повторно щоразу, коли документи в результаті змінюються',
  /** Tooltip of the Stop live button, while the tab refetches automatically */
  'vision.live.button.stop':
    'Припинити отримання при зміні документів у результаті. Fetch усе одно отримує дані на вимогу, для результатів, на які не впливають зміни документів, як-от now()',
  /** Error shown when the live connection breaks */
  'vision.live.error': 'Живі оновлення відключено: {{message}}',
  /** The Live fetch button while the tab refetches automatically, stopping it */
  'vision.live.stop': 'Зупинити live',
  /** Button in the Mutate panel adding a mutation to the list */
  'vision.mutate.add': 'Додати мутацію',
  /** Adds a mutation creating a document, with the type of the result's first document */
  'vision.mutate.add.create': 'Створити документ',
  /** Adds a mutation deleting a document, its ID to fill in */
  'vision.mutate.add.delete': 'Видалити документ',
  /** Adds a mutation deleting the documents of the shown result */
  'vision.mutate.add.delete-result': 'Видалити документи з результату',
  /** Adds a mutation patching a document, its ID to fill in */
  'vision.mutate.add.patch': 'Внести зміни в документ (patch)',
  /** Adds a mutation patching the documents of the shown result */
  'vision.mutate.add.patch-result': 'Внести зміни в документи з результату (patch)',
  /** Shown once the mutations were applied */
  'vision.mutate.applied': undefined, // 'Applied to {{dataset}} in transaction {{transactionId}}. Documents changed: {{count}}.'
  /** Button applying the mutations a dry run showed */
  'vision.mutate.apply': 'Застосувати до {{dataset}}',
  /** Heading of the error shown when applying the mutations failed */
  'vision.mutate.apply-failed': 'Мутації не було застосовано',
  /** Next to Apply while the mutations as they are have had no dry run */
  'vision.mutate.apply-needs-preview':
    'Apply надсилає те, що показав пробний запуск: спершу виконайте його.',
  /** Option giving array items without a _key one */
  'vision.mutate.auto-keys': 'Додати _key до елементів масиву, які його не мають',
  /** Under the option giving array items a _key */
  'vision.mutate.auto-keys.description':
    'Studio потребує його в кожному елементі масиву, щоб редагувати його.',
  /** Button showing a document's changes in the dry run */
  'vision.mutate.changes': 'Зміни',
  /** Shown instead of a document's changes when they could not be loaded or rendered */
  'vision.mutate.changes-failed': 'Не вдалося показати зміни.',
  /** Button retrying to show a document's changes */
  'vision.mutate.changes-retry': 'Повторити',
  /** What the Mutate panel does */
  'vision.mutate.description':
    'Пишіть мутації у форматі, який приймає Mutations API, у списку: create, createOrReplace, createIfNotExists, delete і patch, за ID або за запитом GROQ. Пробний запуск показує, що вони зроблять з кожним документом, нічого не змінюючи; Apply потім записує їх у dataset однією транзакцією від імені вашого облікового запису.',
  /** What the API says went wrong with one of the mutations */
  'vision.mutate.failure-item': 'Мутація {{index}}: {{message}}',
  /** Tooltip and accessible label of the button opening the generate mutations field */
  'vision.mutate.generate.button': 'Згенерувати мутації',
  /** Explanation under the generate mutations field */
  'vision.mutate.generate.description':
    'Sanity Agent Actions пишуть мутації на основі вашого опису, документів у результаті та їхніх типів, а пробний запуск перевіряє кожну спробу; кожна спроба витрачає один кредит AI. Вони замінюють мутації тут, а скасування (undo) поверне попередні; нічого не записується, доки ви їх не застосуєте.',
  /** Shown when no mutations could be generated, above the reason */
  'vision.mutate.generate.failed': 'Не вдалося згенерувати мутації',
  /** Accessible label of the description field in the generate mutations bar */
  'vision.mutate.generate.label': 'Що мають робити мутації?',
  /** Placeholder of the description field in the generate mutations bar */
  'vision.mutate.generate.placeholder': 'Змінити заголовок документів у результаті на foobar',
  /** Shown while the first attempt at the mutations is written */
  'vision.mutate.generate.progress': 'Написання мутацій…',
  /** Shown while an attempt the dry run turned down is retried */
  'vision.mutate.generate.progress-retry': 'Виправлення мутацій (спроба {{attempt}} з {{max}})…',
  /** Under the dry run: the fields the diffs leave out */
  'vision.mutate.hiding': 'Зміни не містять {{fields}}, як і History.',
  /** Shown when the mutations are not valid JSON */
  'vision.mutate.invalid-json': 'Мутації не є коректним JSON: {{message}}',
  /** Shown when a mutation does not name exactly one thing to do */
  'vision.mutate.invalid-mutation':
    'Мутація {{index}} має містити рівно одну з операцій: create, createOrReplace, createIfNotExists, delete або patch.',
  /** Label of the mutations editor */
  'vision.mutate.mutations': 'Мутації',
  /** The dry run touched no documents */
  'vision.mutate.no-documents': 'Мутації не торкаються жодних документів.',
  /** Shown when the JSON is not a list of mutations */
  'vision.mutate.not-a-list':
    'Напишіть список мутацій, одну мутацію або тіло запиту зі списком мутацій.',
  /** Under the dry run when it touched more documents than it compares */
  'vision.mutate.not-shown': undefined, // 'Documents also touched, not compared here: {{count}}'
  /** A document the mutations create */
  'vision.mutate.operation.create': 'Створити',
  /** A document the mutations delete */
  'vision.mutate.operation.delete': 'Видалити',
  /** A document the mutations touch without changing its content */
  'vision.mutate.operation.none': 'Без змін',
  /** A document the mutations change */
  'vision.mutate.operation.update': 'Оновити',
  /** Button running the mutations as a dry run */
  'vision.mutate.preview': 'Пробний запуск',
  /** Heading of the error shown when the dry run failed */
  'vision.mutate.preview-failed': 'Пробний запуск не вдався',
  /** Heading of the dry run's outcome */
  'vision.mutate.preview-heading': 'Пробний запуск',
  /** Shown over a dry run made for other mutations, another dataset or other options */
  'vision.mutate.stale':
    'Мутації, dataset або параметри змінилися після цього пробного запуску. Запустіть його знову, щоб застосувати зміни.',
  /** How many documents the dry run changes and leaves as they are */
  'vision.mutate.summary': 'Змінено: {{changed}} · Без змін: {{unchanged}}',
  /** In the Response panel: whether a cache answered the query */
  'vision.network.cache': 'Кеш',
  /** The API CDN answered from its cache */
  'vision.network.cache.hit': 'Влучання',
  /** Under the details of a CDN cache hit */
  'vision.network.cache.hit-explained':
    'CDN відповів закешованою відповіддю з розташування поблизу вас; запит не дійшов до API.',
  /** The API CDN answered with a response this session had not seen */
  'vision.network.cache.miss': 'Промах, наскільки це можна визначити в цьому сеансі',
  /** The API answered, which caches nothing */
  'vision.network.cache.none': 'Немає, API відповідає на кожен запит свіжим контентом',
  /** In the Response panel: the round trip, from sending the query to the end of the response */
  'vision.network.end-to-end-time': 'Загальний час',
  /** In the Response panel: the endpoint that answered */
  'vision.network.endpoint': 'Відповів',
  /** The live API answered */
  'vision.network.endpoint.api': 'API',
  /** The API CDN answered */
  'vision.network.endpoint.cdn': 'API CDN',
  /** In the Response panel: the time the query took on the server */
  'vision.network.execution-time': 'Час виконання',
  /** In the Response panel: the HTTP method the query was sent with */
  'vision.network.method': 'Метод',
  /** The query and its params went in the URL */
  'vision.network.method.get': 'GET, із запитом і параметрами в URL',
  /** The query and its params went in the request body */
  'vision.network.method.post': 'POST, із запитом і параметрами в тілі JSON',
  /** Under the method of a POST request: why the query was not sent in the URL */
  'vision.network.method.post-explained':
    'Запит і параметри як параметри пошуку становлять {{size}} символів; починаючи з {{limit}}, @sanity/client надсилає їх як тіло JSON, оскільки API обмежує довжину URL. Опції залишаються в URL.',
  /** In the Response panel: the region the query ran in */
  'vision.network.region': 'Регіон виконання запиту',
  /** The response did not say where the query ran */
  'vision.network.region.unknown': 'Не вказано',
  /**
   * In the Response panel: the round trip and the time on the server
   * @deprecated no longer in use
   */
  'vision.network.timing': 'Час',
  /** In the Response panel: the trace of the request, for Sanity support */
  'vision.network.trace': 'ID трасування',
  /** Tooltip next to the endpoint in the Response panel while queries go to the API */
  'vision.network.use-cdn-hint':
    'Увімкніть «Використовувати API CDN» в Параметрах, щоб надсилати запити через CDN.',
  /** Names the info button that shows how to send queries through the API CDN */
  'vision.network.use-cdn-hint.label': 'Про API CDN',
  /** Label of the browser's marker on the Response panel's globe, placed from its time zone */
  'vision.network.you': 'Ви',
  /** Heading of the API version list's dated versions, below its Today option */
  'vision.options.api-version.dated': 'Версії з датами',
  /** Under vX in the API version list */
  'vision.options.api-version.experimental': 'Експериментальна',
  /** Under v1 in the API version list */
  'vision.options.api-version.legacy': 'Застаріла, не рекомендується',
  /** Under the first option of the API version list, which is today's date */
  'vision.options.api-version.today': 'Сьогодні',
  /** Under the API version content variants need, in the API version list */
  'vision.options.api-version.variants': 'Потрібна для варіантів',
  /** The first and default option of the dataset, perspective and variant menus, which follows the workspace and navbar */
  'vision.options.auto': 'Авто',
  /** What a picker's button shows while Auto is selected; the name is what Auto resolves to */
  'vision.options.auto.button': 'Авто ({{name}})',
  /** Label of the Options field that holds the API CDN switch */
  'vision.options.caching-label': 'Кешування',
  /** Under the dataset menu's Auto option: the workspace's dataset, which it follows */
  'vision.options.dataset.auto.subtitle': 'dataset робочого простору: {{dataset}}',
  /** Shown in the dataset menu when the search matches no dataset */
  'vision.options.dataset.no-matches': 'Немає відповідних dataset',
  /** Heading of the dataset menu's datasets no workspace of this project uses */
  'vision.options.dataset.other-datasets': 'Інші dataset',
  /** Placeholder of the search field at the top of the dataset menu */
  'vision.options.dataset.search-placeholder': 'Пошук dataset',
  /** Heading of the dataset menu's datasets the other workspaces of this project use */
  'vision.options.dataset.workspace-datasets': 'Dataset робочого простору',
  /** Label for the "Include content source map" switch */
  'vision.options.include-source-map': 'Включити карту джерел контенту',
  /** Description for the "Include content source map" switch, in its info tooltip */
  'vision.options.include-source-map.description':
    'Додає resultSourceMap до відповіді, відображається на вкладці Content Source Map.',
  /** Under the perspective menu's Auto option; the name is the navbar's perspective */
  'vision.options.perspective.auto.subtitle': 'Слідує за studio: {{name}}',
  /** Under the perspective menu's API default option while the API version does not parse */
  'vision.options.perspective.default.subtitle':
    'Те, що API використовує за замовчуванням для версії',
  /**
   * Under the perspective menu's API default option: the perspective the API applies to a query
   * without one, for the selected API version
   */
  'vision.options.perspective.default.subtitle-for-version':
    'За замовчуванням {{perspective}} у версії API {{apiVersion}}',
  /** Names the help button beside the perspective menu, which explains perspectives */
  'vision.options.perspective.help': 'Про perspective',
  /** Heading of the perspective menu's group of perspectives only Vision offers */
  'vision.options.perspective.more': 'Більше perspective',
  /** Shown in the perspective menu when the search matches no perspective */
  'vision.options.perspective.no-matches': 'Немає відповідних perspective',
  /**
   * Notice in Options while the API version is too old for any perspective, so queries go out
   * without one. The perspective is named as the perspective select names it; the required
   * version is the first one that takes perspectives.
   */
  'vision.options.perspective.not-sent':
    'Perspective {{perspective}} не надсилається: версія API {{apiVersion}} не підтримує perspective, тому запити виконуються без неї. Щоб застосувати її, використовуйте {{requiredApiVersion}} або новішу.',
  /**
   * Notice in Options while the API version is too old for release perspectives (a pinned
   * release, scheduled drafts), so queries go out without a perspective. The required version is
   * the first one that takes releases in a perspective.
   */
  'vision.options.perspective.not-sent-release':
    'Perspective {{perspective}} не надсилається: версія API {{apiVersion}} не підтримує perspective релізів, тому запити виконуються без неї. Щоб застосувати її, використовуйте {{requiredApiVersion}} або новішу.',
  /** Under the perspective menu's raw option */
  'vision.options.perspective.raw.subtitle':
    'Кожен документ у збереженому вигляді, включно з чернетками та версіями',
  /** Placeholder of the search field at the top of the perspective menu */
  'vision.options.perspective.search-placeholder': 'Шукати perspective',
  /** Label of the switch that sends queries to the API CDN */
  'vision.options.use-cdn': 'Використовувати API CDN',
  /** Note in the API CDN switch's info tooltip while the studio signs in with a cookie */
  'vision.options.use-cdn.anonymous':
    'Ця studio авторизує вас за допомогою cookie, яких API CDN ніколи не отримує: він відповідає так, як відповів би анонімному відвідувачу, тобто показує те, що показує публічний dataset.',
  /**
   * Why the API CDN is asked for but not used: the perspective is the one the perspective
   * select shows, such as "Global (drafts)"
   */
  'vision.options.use-cdn.blocked':
    'API CDN не віддає чернетки чи релізи, тому запити з perspective {{perspective}} надсилаються до API. З published або raw вони використовують CDN.',
  /** Heading of the notice shown while the perspective keeps queries off the API CDN */
  'vision.options.use-cdn.blocked.title': 'Запити йдуть до API, а не до CDN',
  /** Description of the API CDN switch, in its info tooltip */
  'vision.options.use-cdn.description':
    'Надсилає запит до API CDN, як useCdn: true у @sanity/client, з perspective published і raw: чернетки та релізи завжди йдуть до API. Його відповіді кешуються до однієї хвилини; панель Response показує, коли відповідь надійшла з кешу.',
  /** The short line under the API CDN switch; the rest is in its tooltip */
  'vision.options.use-cdn.summary': 'Кешовані відповіді для published і raw',
  /** Button in the API CDN notice switching the tab to the published perspective */
  'vision.options.use-cdn.use-published': 'Використовувати perspective published',
  /** Label of the variant field */
  'vision.options.variant-label': 'Варіант',
  /** Under the variant menu's Auto option; the name is the navbar's variant */
  'vision.options.variant.auto.subtitle': 'Слідує за studio: {{name}}',
  /** Under the variant menu's Auto option while the navbar has no variant selected */
  'vision.options.variant.auto.subtitle-none': 'Слідує за studio, у якій нічого не вибрано',
  /** Variant option sending no variant */
  'vision.options.variant.none': 'Немає',
  /** Under the variant menu's None option */
  'vision.options.variant.none.subtitle': 'Запити без варіанта',
  /**
   * Accessible name of the chip in the request column's action bar while the tab queries another
   * dataset than the workspace; the chip shows a database icon and the dataset name
   */
  'vision.overrides.dataset.button': 'Dataset {{dataset}}',
  /** Tooltip of the dataset override chip */
  'vision.overrides.dataset.tooltip':
    'Dataset {{dataset}} відрізняється від dataset робочого простору {{workspaceDataset}}. Виберіть, щоб змінити в Options.',
  /**
   * Accessible name of the chip in the request column's action bar while the tab's perspective
   * differs from the navbar's; the chip shows the perspective menu's icon and the perspective name
   */
  'vision.overrides.perspective.button': 'Perspective {{perspective}}',
  /** Tooltip of the perspective override chip; both names as the perspective select shows them */
  'vision.overrides.perspective.tooltip':
    'Perspective {{perspective}} відрізняється від глобальної perspective {{globalPerspective}}. Виберіть, щоб змінити в Options.',
  /** Chip in the request column's action bar while the tab sends no variant but the navbar has one */
  'vision.overrides.variant.button': 'Без варіанта',
  /** Tooltip of the variant override chip */
  'vision.overrides.variant.tooltip':
    'Запити надсилаються без варіанта, що відрізняється від глобального варіанта {{variant}}. Виберіть, щоб змінити в Options.',
  /** Accessible label for collapsing a bottom panel */
  'vision.panel.collapse': 'Згорнути панель',
  /** Label of the Delta tab in the response panel, which tests the query in delta mode */
  'vision.panel.delta': 'Delta',
  /** Accessible label for expanding a bottom panel */
  'vision.panel.expand': 'Розгорнути панель',
  /** Label of the "Explain" tab in the response panel: the query plan and an explanation */
  'vision.panel.explain': 'Пояснення',
  /** Label of the Functions tab in the request panel */
  'vision.panel.functions': 'Функції',
  /** Label of the "History" tab in the response panel */
  'vision.panel.history': 'Історія',
  /** Label of the "Lint" tab in the request panel, listing the query's lint findings */
  'vision.panel.lint': 'Lint',
  /** Label of the Lint tab when the query has findings. `count` is how many */
  'vision.panel.lint-count': undefined, // 'Lint ({{count}})'
  /** Label of the Mutate tab in the response panel, which runs and applies mutations */
  'vision.panel.mutate': 'Мутація',
  /** Label of the "Options" panel in the request column */
  'vision.panel.options': 'Параметри',
  /** Label of the "Response" tab in the response panel */
  'vision.panel.response': 'Відповідь',
  /** Label of the "Content Source Map" tab in the response panel */
  'vision.panel.source-map': 'Content Source Map',
  /** Button adding an item to a list param in the params form */
  'vision.params-form.add-item': 'Додати елемент',
  /** Placeholder of a params form field that takes any JSON value */
  'vision.params-form.any-placeholder': 'Будь-яке значення JSON; інший текст надсилається як рядок',
  /** Accessible label of the button setting a param the query treats as optional to null */
  'vision.params-form.clear': 'Встановити ${{name}} у null',
  /** Accessible label of the info icon showing a params form field's type and usages */
  'vision.params-form.details': 'Про ${{name}}',
  /** Shown in the params form when the query uses no params */
  'vision.params-form.empty':
    'Запит не використовує параметрів. Кожен $name у ньому отримає тут поле.',
  /** Shown in the params form while the params JSON cannot be parsed */
  'vision.params-form.invalid-json':
    'Параметри не є коректним JSON. Виправте їх у поданні JSON, щоб редагувати тут.',
  /** A boolean param's value is not true or false; it is sent anyway */
  'vision.params-form.invalid.boolean': 'Не true і не false; надіслано як {{value}}',
  /** A document type param's value is not a document type of the workspace; it is sent anyway */
  'vision.params-form.invalid.document-type':
    'Не є типом документа в цьому робочому просторі; усе одно надіслано',
  /** A whole number param (a slice bound, a count, a field of whole numbers) holds a fraction */
  'vision.params-form.invalid.integer': 'Не є цілим числом; усе одно надіслано',
  /** A list param's value is not a list; it is sent anyway */
  'vision.params-form.invalid.list': 'Не є списком; надіслано як {{value}}',
  /** A number param's value is above the largest value the query or the schema takes */
  'vision.params-form.invalid.max': 'Більше за {{max}}; усе одно надіслано',
  /** A number param's value is below the smallest value the query or the schema takes */
  'vision.params-form.invalid.min': 'Менше за {{min}}; усе одно надіслано',
  /** A number param's value is not a number; it is sent anyway */
  'vision.params-form.invalid.number': 'Не є числом; надіслано як текст',
  /** A param's value is not one of the values the schema allows; it is sent anyway */
  'vision.params-form.invalid.option': 'Не є одним із відомих значень; усе одно надіслано',
  /** A text param's value is not text; it is sent anyway */
  'vision.params-form.invalid.string': 'Не є текстом; надіслано як {{value}}',
  /** Accessible label of an item input of a list param in the params form */
  'vision.params-form.item-label': '${{name}}, елемент {{index}}',
  /** Placeholder of an item input of a list param in the params form */
  'vision.params-form.item-placeholder': 'Елемент',
  /**
   * Shown under a list param in the Form view when it has more items than the form renders.
   * Switch to the JSON view to edit the rest.
   */
  'vision.params-form.list-truncated': undefined, // 'Showing the first {{shown}} of {{count}} items. Switch to JSON to edit the rest.'
  /** Shown in the params form when the workspace schema could not be read */
  'vision.params-form.no-schema':
    'Типи визначаються лише за запитом: не вдалося прочитати схему workspace.',
  /** Shown in the params form while the params JSON is valid but not an object, such as a list; fields would replace it */
  'vision.params-form.not-an-object':
    'Параметри не є JSON-об’єктом, тому надсилаються як {}. Щоб редагувати їх тут, змініть їх на об’єкт у поданні JSON.',
  /** Placeholder of a params form field without a value, and the state of an unset boolean */
  'vision.params-form.not-set': 'Не задано',
  /** Placeholder of a params form field whose param is null; typing sends text instead */
  'vision.params-form.null': 'null',
  /** Accessible label of the preview of an object param, which opens a dialog to edit its keys */
  'vision.params-form.object.edit': 'Редагувати {{name}}',
  /** In the dialog of an object param whose keys are neither read by the query nor set */
  'vision.params-form.object.empty':
    'Запит не читає жодних ключів цього параметра. Скористайтеся JSON параметрів, щоб додати їх.',
  /** Button removing a param the query does not use from the params */
  'vision.params-form.remove': 'Видалити',
  /** Button removing every param the query does not use from the params */
  'vision.params-form.remove-all': 'Видалити все',
  /** Accessible label of the button removing an item from a list param */
  'vision.params-form.remove-item': 'Видалити елемент',
  /** Tooltip of the alert icon of a params form field whose param has no value */
  'vision.params-form.required':
    'Запит завершуватиметься помилкою, доки цей параметр не матиме значення',
  /** Shown in the params form when the query does not parse */
  'vision.params-form.syntax-error':
    'Запит не вдається розібрати, тому його параметри показано без типів.',
  /** In the details tooltip of a params form field: the type of value the query expects */
  'vision.params-form.type-detail': 'тип: {{type}}',
  /** Type hint of a params form field: any JSON value */
  'vision.params-form.type.any': 'будь-яке значення JSON',
  /** Type hint of a params form field: true or false */
  'vision.params-form.type.boolean': 'true або false',
  /** Type hint of a params form field: an ISO 8601 date and time */
  'vision.params-form.type.datetime': 'дата й час (ISO 8601)',
  /** Type hint of a params form field: a document ID */
  'vision.params-form.type.document-id': 'ID документа',
  /** Type hint of a params form field: one of the workspace's document types */
  'vision.params-form.type.document-type': 'тип документа',
  /** Type hint of a params form field: a whole number */
  'vision.params-form.type.integer': 'ціле число',
  /** Type hint of a params form field: a list of values */
  'vision.params-form.type.list': 'список, кожен елемент: {{type}}',
  /** Type hint of a params form field: a number with a largest value */
  'vision.params-form.type.max': '{{type}}, не більше {{max}}',
  /** Type hint of a params form field: a number with a smallest value */
  'vision.params-form.type.min': '{{type}}, не менше {{min}}',
  /** Type hint of a params form field: a number */
  'vision.params-form.type.number': 'число',
  /** Type hint of a params form field: an object whose keys the query reads */
  'vision.params-form.type.object': 'об’єкт',
  /** Type hint of a params form field: one of the values the schema allows */
  'vision.params-form.type.options': undefined, // '{{type}}, one of {{count}} values'
  /** Type hint of a params form field: a number between a smallest and a largest value */
  'vision.params-form.type.range': '{{type}}, від {{min}} до {{max}}',
  /** Type hint of a params form field: text */
  'vision.params-form.type.string': 'текст',
  /** Accessible label of the info icon by the unused params heading, about where types come from */
  'vision.params-form.types-details': 'Про типи параметрів',
  /** Heading of the params the query does not use, listed in the params form */
  'vision.params-form.unused': 'Не використовуються в запиті',
  /** Before the expressions that use a param, in the params form */
  'vision.params-form.used-in': 'Використовується в',
  /** Accessible label of the `…` menu next to the params view tabs */
  'vision.params.actions': 'Дії з параметрами',
  /** Accessible label of the button next to the params view tabs that copies the params */
  'vision.params.copy': 'Копіювати параметри',
  /** Accessible name of the params JSON editor */
  'vision.params.editor': 'Параметри запиту, JSON',
  /** Menu item in the params `…` menu exporting TypeScript types for the params */
  'vision.params.export-typescript': 'Експортувати TypeScript…',
  /** Tooltip of the params export menu items when the query uses no params */
  'vision.params.export-unavailable':
    'Запит не використовує параметрів, для яких можна експортувати типи',
  /** Menu item in the params `…` menu exporting a Zod schema for the params */
  'vision.params.export-zod': 'Експортувати Zod…',
  /** Note at the top of the dialog exporting types for the params */
  'vision.params.export.source':
    'Виведено з того, як запит використовує кожен параметр, відносно схеми workspace, так само, як типи визначає форма параметрів.',
  /** Shown in the params export dialog when the workspace schema could not be read */
  'vision.params.export.source-no-schema':
    'Виведено з того, як запит використовує кожен параметр. Схему workspace не вдалося прочитати, тому типи параметрів, порівняних із полями, визначено лише в межах того, що відомо із запиту.',
  /** Caution in the params export dialog when the query does not parse */
  'vision.params.export.syntax-error':
    'Запит не вдається розібрати, тому його параметри матимуть тип unknown, доки це не буде виправлено.',
  /** Title of the dialog exporting TypeScript types for the params */
  'vision.params.export.title-typescript': 'Експортувати параметри як TypeScript',
  /** Title of the dialog exporting a Zod schema for the params */
  'vision.params.export.title-zod': 'Експортувати параметри як Zod',
  /** Accessible label of the button next to the params view menu that reformats the params JSON */
  'vision.params.format': 'Форматувати параметри',
  /** Accessible label of the params view dropdown, with the view it shows such as JSON */
  'vision.params.view.button': 'Редагувати параметри як: {{view}}',
  /** Menu item editing the params as a form inferred from the query */
  'vision.params.view.form': 'Форма',
  /** Menu item editing the params as JSON */
  'vision.params.view.json': 'JSON',
  /** Accessible label of the menu switching how the params are edited */
  'vision.params.view.label': 'Редагувати параметри як',
  /** Toast shown after a query URL was pasted and loaded into the tab */
  'vision.paste.parsed': 'Запит завантажено зі вставленого URL',
  /** Toast shown after a curl command for a query was pasted and loaded into the tab */
  'vision.paste.parsed-curl': 'Запит завантажено зі вставленої команди cURL',
  /** Toast shown when a pasted URL used a content variant the tab does not send */
  'vision.paste.unavailable-variant':
    'Вставлений URL використовував варіант "{{variant}}"; виберіть його на навігаційній панелі, щоб виконати запит із ним.',
  /** Toast shown when the dataset of a pasted URL is not available here */
  'vision.paste.unknown-dataset':
    'dataset "{{dataset}}" зі вставленого URL тут недоступний, залишається поточний.',
  /** Toast shown when the perspective of a pasted URL cannot be used */
  'vision.paste.unsupported-perspective':
    'Perspective у вставленому URL тут не підтримується, тому залишається поточна.',
  /** Toast shown when a pasted URL used a content variant, but this workspace has variants switched off */
  'vision.paste.variants-disabled':
    'Вставлений URL використовував варіант "{{variant}}"; у цьому робочому просторі варіанти вимкнено, тому запит виконується без нього.',
  /** Accessible label for the query actions menu */
  'vision.query.actions': 'Дії із запитом',
  /** Tooltip when automatic refetching is not available for the API version */
  'vision.query.auto-refetch.unsupported':
    'Автоматичне повторне отримання потребує версії API v2021-03-25 або новішої.',
  /** Accessible label of the button in the query editor's corner that copies the query */
  'vision.query.copy': 'Копіювати запит',
  /** Accessible name of the query editor */
  'vision.query.editor': 'Запит GROQ',
  /** Menu item opening the export query dialog */
  'vision.query.export': 'Експортувати запит…',
  /** Accessible label of the button in the query editor's corner that reformats the query */
  'vision.query.format': 'Форматувати запит',
  /** Toast shown when the query could not be reformatted */
  'vision.query.prettify.failed': 'Не вдалося відформатувати запит',
  /** The Fetch button while a fetch is running, stopping it; paired with Stop live */
  'vision.query.stop': 'Зупинити',
  /** Tooltip and accessible label of the Stop button, which stops the running fetch only */
  'vision.query.stop.description': 'Зупинити отримання',
  /**
   * Button next to Fetch in the classic tool that switches to the redesigned one
   * @deprecated no longer in use
   */
  'vision.redesign.try': 'Спробувати новий дизайн',
  /**
   * Tooltip of the button next to Fetch in the classic tool that switches to the redesign
   * @deprecated no longer in use
   */
  'vision.redesign.try.description':
    'Перейти на оновлений Vision у бета-версії. Повернутися назад можна будь-коли з його бічної панелі.',
  /** Empty state of the response panel before anything was fetched */
  'vision.response.empty': 'Ще нічого не отримано',
  /** Label for the payload size in the response tab */
  'vision.response.payload-size': 'Розмір даних',
  /** Label for the sync tags in the response tab */
  'vision.response.sync-tags': 'Теги синхронізації',
  /** Shown when the response carried no sync tags */
  'vision.response.sync-tags.none': 'У відповіді немає тегів синхронізації',
  /** Tooltip of a sync tag that stands for the whole of another dataset, read through a cross-dataset reference */
  'vision.response.sync-tags.other-dataset':
    'Цей тег охоплює весь dataset «{{dataset}}», прочитаний через перехресне посилання між dataset. З Sanity Live або live fetch будь-яка зміна в цьому dataset спричиняє повторне отримання.',
  /** Under the sync tags when some of them stand for nothing the lookup could find */
  'vision.response.sync-tags.partly-resolved': undefined, // '{{count}} of {{total}} sync tags could not be resolved and are shown as they came.'
  /** Under the sync tags when looking up what they stand for failed */
  'vision.response.sync-tags.resolve-failed':
    'Не вдалося розпізнати теги синхронізації: {{message}}',
  /** Under the sync tags while the lookup of what they stand for is running */
  'vision.response.sync-tags.resolving': 'Розпізнавання тегів синхронізації…',
  /** Tooltip of the Sync tags label while it shows what the tags stand for */
  'vision.response.sync-tags.show-raw': 'Показати теги синхронізації як є',
  /** Tooltip of the Sync tags label while it shows the tags as they came */
  'vision.response.sync-tags.show-resolved': 'Показати, що означають теги синхронізації',
  /** Tooltip of a sync tag the lookup could not resolve */
  'vision.response.sync-tags.unresolved':
    'Не розпізнано: жоден тип, slug, документ чи dataset, які запит порівнює або читає, не відповів цим тегом протягом {{budget}} проб пошуку.',
  /** Tooltip of the sync tag that stands for the whole dataset, the `*` or `ALL` tag */
  'vision.response.sync-tags.wildcard':
    'Цей тег охоплює весь dataset. З Sanity Live або live fetch будь-яка зміна в dataset спричиняє повторне отримання.',
  /** Under the query URL when the request went out as a POST body rather than that URL */
  'vision.response.url.sent-as-post':
    'Надіслано як тіло POST: запит і параметри задовгі для URL, тому @sanity/client надіслав їх як JSON. Вставлення цього URL у Vision усе одно завантажує запит.',
  /** Toast shown after the whole result was copied from the result tree or graph */
  'vision.result.copied': 'Результат скопійовано в буфер обміну',
  /** Toast shown after a value in the result was copied, with its path such as [0].author.name */
  'vision.result.copied-value': 'Скопійовано {{path}}',
  /**
   * Button in the result's action bar copying the result as JSON
   * @deprecated no longer in use
   */
  'vision.result.copy': 'Копіювати результат',
  /** Button next to each property in the result tree, copying its value */
  'vision.result.copy-value': 'Копіювати значення',
  /** Toast confirming the document list copied a document's ID */
  'vision.result.documents.copied-id': 'Скопійовано {{id}}',
  /** Button on a row of the document list copying the document's ID */
  'vision.result.documents.copy-id': 'Копіювати ID',
  /** Empty state of a document list whose result lists no documents */
  'vision.result.documents.empty': 'Результат не містить документів',
  /** Button in the document list that has Agent Actions change the query for the list to show it */
  'vision.result.documents.fit': 'Оновити запит за допомогою ШІ',
  /** Shown beside the button over a list whose rows lack attributes the list shows, which it names */
  'vision.result.documents.fit.description':
    'У цих рядках немає {{fields}}. Agent Actions можуть додати їх до запиту, зберігши його фільтр і коментарі; кожна спроба використовує один кредит ШІ.',
  /** Shown under the expected shape when the result is not a document list */
  'vision.result.documents.fit.description-invalid':
    'Agent Actions можуть змінити запит, щоб він повертав список документів, зберігши його фільтр і коментарі; кожна спроба використовує один кредит ШІ.',
  /** Shown when the query could not be changed for the document list, above the reason */
  'vision.result.documents.fit.failed': 'Не вдалося оновити запит',
  /** Shown while the first attempt at the query for the document list is written */
  'vision.result.documents.fit.progress': 'Оновлення запиту для списку…',
  /** Shown when some items of the result have no _id, with how many and how many items there are */
  'vision.result.documents.invalid.missing-id': undefined, // '{{count}} of {{total}} items have no _id, so Documents cannot list them. _id is required. _type, title, subtitle and media are optional. Expected shape:'
  /** Shown when the result is not an array, so Documents cannot list it */
  'vision.result.documents.invalid.not-array':
    'Цей результат не є масивом, тому Documents не може його показати. Поле _id обов’язкове. _type, title, subtitle і media необов’язкові. Очікувана структура:',
  /** Button on a row of the document list opening the document in a new browser tab */
  'vision.result.documents.open-new-tab': 'Відкрити в новій вкладці',
  /** Tooltip and accessible label of the button after an `_id` or `_ref` in the result tree, opening that document */
  'vision.result.edit-document': 'Редагувати документ',
  /** Accessible name of the read-only editor showing the result as JSON */
  'vision.result.editor': 'Результат, JSON',
  /** Empty state of the result view */
  'vision.result.empty': 'Виконайте запит, щоб побачити його результат тут',
  /** Menu item saving the result as a CSV file */
  'vision.result.export-csv': 'Зберегти як CSV…',
  /** Menu item saving the result as a JSON file */
  'vision.result.export-json': 'Зберегти як JSON…',
  /** Menu item opening the TypeScript export dialog */
  'vision.result.export-typescript': 'Експортувати TypeScript…',
  /** Menu item opening the Zod export dialog */
  'vision.result.export-zod': 'Експортувати Zod…',
  /** Button on a graph node hiding the objects and arrays it holds */
  'vision.result.graph.collapse': 'Приховати вміст',
  /** Button on a collapsed graph node showing the objects and arrays it holds again */
  'vision.result.graph.expand': undefined, // 'Show the {{count}} objects and arrays it holds'
  /** Button fitting the whole graph in view */
  'vision.result.graph.fit': 'Вмістити у вікно',
  /** Accessible label of the graph, saying how to move around in it */
  'vision.result.graph.label':
    'Граф результату: перетягуйте для переміщення, прокручуйте для масштабування; у фокусі стрілки переміщують, + і - масштабують, 0 вміщує у вікно',
  /** Ends the note on a graph that leaves part of this result out */
  'vision.result.graph.left-out-hint': 'Подання дерева та JSON показують усе.',
  /** The last row of a graph node with more entries than it lists */
  'vision.result.graph.more': undefined, // '… {{count}} more'
  /** Note on a graph of a result with more objects and arrays than it draws */
  'vision.result.graph.node-limit': 'Відображено лише перші {{nodes}} об’єктів і масивів.',
  /**
   * Note on a graph whose objects or arrays have more entries than it lists; the nodes are the
   * ones in this result, each with its number of entries
   */
  'vision.result.graph.partial': 'Перелічено лише перші {{rows}} записів для {{nodes}}.',
  /** After the objects and arrays the note names, how many more list only their first entries */
  'vision.result.graph.partial.more': undefined, // 'and {{count}} more'
  /** An object or array in the note, with how many entries it has (always more than listed) */
  'vision.result.graph.partial.node': '{{name}} (записів: {{entries}})',
  /** Title of the graph node of the result itself */
  'vision.result.graph.root': 'результат',
  /** Button zooming into the graph */
  'vision.result.graph.zoom-in': 'Збільшити',
  /** Button zooming out of the graph */
  'vision.result.graph.zoom-out': 'Зменшити',
  /** Tooltip and accessible label of the result header's menu of export and save options */
  'vision.result.more-actions': 'Більше дій',
  /** Accessible label of the result view dropdown, with the view it shows such as JSON */
  'vision.result.view.button': 'Подання результату: {{view}}',
  /** View listing a result shaped `*[]{_id, _type, title?, subtitle?, media?}` as document previews */
  'vision.result.view.documents': 'Документи',
  /** View showing the result as a graph of its objects and arrays */
  'vision.result.view.graph': 'Граф',
  /** View showing the result as indented JSON text, to select and copy from */
  'vision.result.view.json': 'JSON',
  /** Accessible label of the menu that switches how the result shows */
  'vision.result.view.label': 'Подання результату',
  /** View showing the result as a tree to browse */
  'vision.result.view.tree': 'Дерево',
  /** Empty state of the Shared tabs and Restore tabs drawers when the search matches nothing */
  'vision.saved.empty-search': 'Жодна вкладка не відповідає вашому пошуку',
  /** Toast shown when a shared link names an API version that does not exist */
  'vision.saved.link-invalid-api-version':
    'Не вдалося відкрити це спільне посилання: "{{apiVersion}}" не є дійсною версією API.',
  /** Toast shown when a shared link has a parameter whose value is not valid JSON */
  'vision.saved.link-invalid-params':
    'Не вдалося відкрити це спільне посилання: значення параметра "{{param}}" не є дійсним JSON.',
  /** Toast shown when a shared link carries no query */
  'vision.saved.link-missing-query':
    'Не вдалося відкрити це спільне посилання: у ньому немає запиту.',
  /** Toast shown when a shared link is not the URL of a Content Lake query */
  'vision.saved.link-not-a-query-url':
    'Не вдалося відкрити це спільне посилання: це не URL запиту.',
  /** Menu item loading a shared tab into the active tab */
  'vision.saved.load-in-current-tab': 'Завантажити в поточну вкладку',
  /** Menu item opening a shared tab in a new tab */
  'vision.saved.open-in-new-tab': 'Відкрити в новій вкладці',
  /** Toast shown when saved queries were opened as tabs, which happens once in each browser */
  'vision.saved.opened-as-tabs': undefined, // 'Saved queries opened as tabs: {{count}}'
  /** Menu item renaming a shared tab */
  'vision.saved.rename': 'Перейменувати',
  /** Toast shown when an opened shared tab used a content variant the tab does not send */
  'vision.saved.unavailable-variant':
    'Ця спільна вкладка використовувала варіант "{{variant}}"; виберіть його на навігаційній панелі, щоб виконати запит із ним.',
  /** Toast shown when an opened shared tab names a dataset that is not available here */
  'vision.saved.unknown-dataset':
    'dataset "{{dataset}}" цієї спільної вкладки тут недоступний, залишається поточний.',
  /** Toast shown when an opened shared tab used a content variant, but this workspace has variants switched off */
  'vision.saved.variants-disabled':
    'Ця спільна вкладка використовувала варіант "{{variant}}"; у цьому робочому просторі варіанти вимкнено, тому запит виконується без нього.',
  /** Completion detail of a document type name without a title, in `_type == "…"` */
  'vision.schema.editor.document-type': 'Тип документа',
  /** Under a field's type in its completion info and hover: the schema types that declare it */
  'vision.schema.editor.field-of': 'Поле типів {{types}}',
  /** Link at the end of an operator's hover documentation in the query editor */
  'vision.schema.editor.operator-reference': 'Довідник операторів GROQ',
  /** Under a param's type in its hover, when the params give it no value yet */
  'vision.schema.editor.param-not-set':
    'У параметрах значення ще немає; очікується з того, як його використовує запит',
  /** Under a param's type in its hover: the type is its value in the params */
  'vision.schema.editor.param-value': 'Його значення в параметрах',
  /** Completion detail of the fields every document or reference has (`_id`, `_ref`) */
  'vision.schema.editor.system-field': 'Системне поле',
  /** Explains the settings that switch Vision's AI features off */
  'vision.settings.ai.description':
    'Ці функції пишуть за допомогою Sanity Agent Actions і використовують AI-кредити вашої організації. Вимкніть ті, які вам не потрібні; вибір зберігається в цьому браузері.',
  /** Switch in the settings for editing queries with Agent Actions */
  'vision.settings.ai.edit-query': 'Редагувати запити',
  /** Description of the switch for editing queries with Agent Actions */
  'vision.settings.ai.edit-query.description': 'Edit змінює запит відповідно до вашого опису.',
  /** Switch in the settings that turns every AI feature on or off */
  'vision.settings.ai.enabled': 'Використовувати функції AI',
  /** Switch in the settings for explaining queries with Agent Actions */
  'vision.settings.ai.explain-query': 'Пояснювати запити',
  /** Description of the switch for explaining queries with Agent Actions */
  'vision.settings.ai.explain-query.description':
    'Explain this to me на панелі Explain. План запиту залишається доступним.',
  /** Switch in the settings for fixing lint problems with Agent Actions */
  'vision.settings.ai.fix-lint': 'Виправляти проблеми лінтера',
  /** Description of the switch for fixing lint problems with Agent Actions */
  'vision.settings.ai.fix-lint.description':
    'Fix with AI на панелі Lint виправляє проблеми, знайдені лінтером.',
  /** Switch in the settings for generating mutations with Agent Actions */
  'vision.settings.ai.generate-mutations': 'Генерувати мутації',
  /** Description of the switch for generating mutations with Agent Actions */
  'vision.settings.ai.generate-mutations.description':
    'Generate на панелі Mutate пише мутації за описом.',
  /** Switch in the settings for generating queries with Agent Actions */
  'vision.settings.ai.generate-query': 'Генерувати запити',
  /** Description of the switch for generating queries with Agent Actions */
  'vision.settings.ai.generate-query.description': 'Generate пише запит за описом.',
  /** Title of the settings that switch Vision's AI features off */
  'vision.settings.ai.title': 'Функції AI',
  /** Button in the settings dialog that clears the stored state */
  'vision.settings.clear-storage': 'Очистити сховище',
  /** Confirmation button for clearing the storage */
  'vision.settings.clear-storage.confirm': 'Так, очистити сховище',
  /** Explanation of what clearing the storage does */
  'vision.settings.clear-storage.description':
    'Видаляє бібліотеку функцій і закриті вкладки, а також скидає відкриті вкладки та ці типові значення в цьому браузері. Спільні вкладки зберігаються.',
  /** Toast shown after the storage was cleared */
  'vision.settings.clear-storage.success': 'Сховище очищено',
  /** Explanation at the top of the settings dialog */
  'vision.settings.description':
    'Типові значення для нових вкладок. Відкриті вкладки зберігають власні параметри.',
  /** Switch in the settings that reformats a prettified query when the query editor is resized */
  'vision.settings.editor.auto-format-on-resize': 'Автоформатування GROQ при зміні розміру',
  /** Description of the switch that reformats a prettified query when the query editor is resized */
  'vision.settings.editor.auto-format-on-resize.description':
    'Коли редактор запитів стає ширшим або вужчим, запит, розташований за допомогою Prettify, розкладається знову під нову ширину. Запити, які ви відформатували самостійно, залишаються без змін.',
  /** Title of the settings section about the query editor */
  'vision.settings.editor.title': 'Редактор запитів',
  /** Explains the settings that pick the snippets of the Export query dialog and their order */
  'vision.settings.export-snippets.description':
    'Фрагменти, які пропонує діалог «Export query», у вигляді вкладок у цьому порядку. Вимкніть ті, якими ви не користуєтеся; вибір зберігається в цьому браузері.',
  /** Accessible label of the button that moves an export snippet one tab later */
  'vision.settings.export-snippets.move-down': 'Перемістити {{snippet}} вниз',
  /** Accessible label of the button that moves an export snippet one tab earlier */
  'vision.settings.export-snippets.move-up': 'Перемістити {{snippet}} вгору',
  /** Button that shows every export snippet again, in the default order */
  'vision.settings.export-snippets.reset': 'Скинути до типових',
  /** Title of the settings that pick the snippets of the Export query dialog */
  'vision.settings.export-snippets.title': 'Фрагменти експорту',
  /** Explains the setting listing the fields left out of History diffs */
  'vision.settings.history-diff.description':
    'Один шлях до поля на рядок. Шлях збігається на будь-якій глибині результату, тому _rev приховує ревізію кожного документа в ньому. Кожен diff усе одно може їх показати.',
  /** Button restoring the default fields left out of History diffs */
  'vision.settings.history-diff.reset': 'Скинути до типових',
  /** Label of the setting listing the fields left out of History diffs */
  'vision.settings.history-diff.title': 'Поля, приховані з History diff',
  /** Switch in the settings that lets the Sync tags row show what each tag stands for */
  'vision.settings.response.resolve-sync-tags': 'Розпізнавати sync tags',
  /** Description of the switch that lets the Sync tags row show what each tag stands for */
  'vision.settings.response.resolve-sync-tags.description':
    'Показувати документи, яких стосується кожен sync tag у панелі Response: усі документи, тип, id або slug. Натисніть Sync tags, щоб перемкнутися на теги в початковому вигляді. Пошук документів надсилає кілька додаткових запитів до dataset, з якого надійшла відповідь.',
  /** Title of the settings section about the Response panel */
  'vision.settings.response.title': 'Панель Response',
  /** Switch in the settings that turns the Content Source Map features on */
  'vision.settings.source-map.enabled': 'Функції Content Source Map',
  /** Description of the switch in the settings that turns the Content Source Map features on */
  'vision.settings.source-map.enabled.description':
    'Показує опцію «Include content source map» і вкладку Content Source Map. Поки вимкнено, запити та фрагменти Export query ніколи не запитують source map.',
  /** Label of the setting picking the `resultSourceMap` value queries send */
  'vision.settings.source-map.format': 'Формат source map',
  /** Option of the content source map format setting: `resultSourceMap: true` */
  'vision.settings.source-map.format.default': 'Стандартний (true)',
  /** Description of the setting picking the `resultSourceMap` value queries send */
  'vision.settings.source-map.format.description':
    'Значення resultSourceMap, яке надсилається, коли запит просить source map: з увімкненим «Include content source map», з Fetch source map та у фрагментах Export query.',
  /** Option of the content source map format setting: `resultSourceMap: 'withKeyArraySelector'` */
  'vision.settings.source-map.format.with-key-array-selector':
    'Елементи масиву за _key (withKeyArraySelector)',
  /** Title of the settings section about Content Source Maps */
  'vision.settings.source-map.title': 'Content Source Map',
  /** Title of the settings dialog */
  'vision.settings.title': 'Налаштування',
  /** Empty state of the shared tabs panel */
  'vision.shared.empty':
    'Спільних вкладок поки немає. Щоб поділитися вкладкою з усіма, хто використовує цей dataset, скористайтеся пунктом Share tab у меню More actions над її запитом.',
  /** Shortcut description: close dialogs and menus */
  'vision.shortcuts.close': 'Закрити діалоги та меню',
  /** Shortcut description: close the query tab that is showing */
  'vision.shortcuts.close-tab': 'Закрити поточну вкладку',
  /** Shortcut that lists the functions matching the name being typed in the query editor */
  'vision.shortcuts.complete': 'Доповнити назву функції',
  /** Shortcut description: copy the query, or the params while they have focus */
  'vision.shortcuts.copy-query': 'Копіювати запит або параметри, коли вони у фокусі',
  /** Shortcut that turns the selected projection, or the one around the cursor, into a custom function */
  'vision.shortcuts.extract-function': 'Винести проєкцію під курсором у функцію',
  /** Shortcut description: run the query */
  'vision.shortcuts.fetch': 'Виконати запит',
  /**
   * Note under the editor shortcuts in the keyboard shortcuts dialog. Tab indents inside the code
   * editors, so the keyboard needs another way out of them
   */
  'vision.shortcuts.leave-editor':
    'Tab додає відступ у редакторі. Щоб вийти з редактора за допомогою клавіатури, натисніть Esc, а потім протягом двох секунд Tab або Shift+Tab.',
  /** Shortcut description: open a new query tab */
  'vision.shortcuts.new-tab': 'Відкрити нову вкладку',
  /** Shortcut description: move the cursor to the next lint finding in the query editor */
  'vision.shortcuts.next-finding': 'Перейти до наступного зауваження лінтера',
  /** Shortcut description: show the query tab after the current one, the first after the last */
  'vision.shortcuts.next-tab': 'Перейти до наступної вкладки',
  /** Shortcut description: reformat the query, or the params JSON while it has focus */
  'vision.shortcuts.prettify': 'Форматувати запит або JSON параметрів, коли він у фокусі',
  /** Shortcut description: show the query tab before the current one, the last before the first */
  'vision.shortcuts.previous-tab': 'Перейти до попередньої вкладки',
  /**
   * Note under the tab shortcuts in the keyboard shortcuts dialog. Browsers keep VS Code's keys
   * for their own tabs, except in an app window, which has none; `keys` lists them, eg "⌘+N, ⌘+W"
   */
  'vision.shortcuts.tabs-app-window':
    'Власні клавіші VS Code для вкладок також працюють у вікні встановленого застосунку: {{keys}}',
  /** Title of the keyboard shortcuts dialog */
  'vision.shortcuts.title': 'Комбінації клавіш',
  /** Sidebar item and drawer title for the tabs closed in the last 30 days, which can be reopened */
  'vision.sidebar.closed-tabs': 'Відновити вкладки',
  /** Sidebar toggle: show icons only */
  'vision.sidebar.collapse': 'Згорнути бічну панель',
  /** Sidebar toggle: show labels next to the icons */
  'vision.sidebar.expand': 'Розгорнути бічну панель',
  /** Accessible label for the sidebar navigation */
  'vision.sidebar.label': 'Бічна панель Vision',
  /** Sidebar item opening the settings dialog */
  'vision.sidebar.settings': 'Налаштування',
  /** Sidebar item and drawer title for shared tabs, the tabs stored as shared queries */
  'vision.sidebar.shared-queries': 'Спільні вкладки',
  /** Sidebar item opening the keyboard shortcuts dialog */
  'vision.sidebar.shortcuts': 'Комбінації клавіш',
  /** Accessible name of the read-only editor showing the content source map as JSON */
  'vision.source-map.editor': 'Content source map, JSON',
  /** Empty state of the content source map panel */
  'vision.source-map.empty': 'Ця відповідь не містить content source map.',
  /** Empty state of the content source map panel after "Fetch source map" came back without one */
  'vision.source-map.empty-after-fetch': 'Запит повернувся без content source map.',
  /** Button in the content source map panel that runs the query once with a source map */
  'vision.source-map.fetch': 'Отримати source map',
  /** Explains the "Fetch source map" button */
  'vision.source-map.fetch.description':
    'Один раз виконує запит із source map, лише для цієї вкладки. Результат і ваші параметри залишаються без змін.',
  /** Shown when "Fetch source map" failed; `message` is the error */
  'vision.source-map.fetch.error': 'Не вдалося отримати source map: {{message}}',
  /** Explains the "Include content source map" option, next to the button that shows it */
  'vision.source-map.include-hint':
    'Щоб отримувати source map з кожним запитом, увімкніть «Include content source map» у розділі «Параметри». Тоді фрагменти коду експорту запиту також запитуватимуть його.',
  /** Beside the content source map's view menu, when the map came from "Fetch source map" */
  'vision.source-map.one-off': 'Отримано один раз, до наступного запиту',
  /** Button in the content source map panel that opens Options on "Include content source map" */
  'vision.source-map.show-option': 'Показати опцію',
  /** Accessible label of the divider between the result and the response details panel */
  'vision.split.bottom-panel':
    'Змінити розмір панелі деталей відповіді: перетягніть або скористайтеся стрілками; Home і End переходять до меж, Enter скидає',
  /** Accessible label of the divider between the query editor and the params */
  'vision.split.query-params':
    'Змінити розмір запиту та параметрів: перетягніть або скористайтеся стрілками; Home і End переходять до меж, Enter скидає',
  /** Accessible label of the divider between the query editor and the request details panel */
  'vision.split.request-bottom-panel':
    'Змінити розмір панелі деталей запиту: перетягніть або скористайтеся стрілками; Home і End переходять до меж, Enter скидає',
  /** Accessible label of the divider between the request and response panes */
  'vision.split.request-response':
    'Змінити розмір панелей запиту та відповіді: перетягніть або скористайтеся стрілками; Home і End переходять до меж, Enter скидає',
  /** Toast shown when the tab being shared is the same query as one already shared */
  'vision.tabs.already-shared': 'Цією вкладкою вже поділилися',
  /** Accessible label for the button closing a query tab */
  'vision.tabs.close-tab': 'Закрити вкладку',
  /** Accessible label for the list of query tabs */
  'vision.tabs.label': 'Вкладки запитів',
  /** Accessible label for the button opening a new query tab */
  'vision.tabs.new-tab': 'Нова вкладка',
  /**
   * Menu item sharing a tab with everyone using the dataset, or sharing a shared tab again after
   * it changed, and the title of the dialog confirming a first share
   */
  'vision.tabs.share': 'Поділитися вкладкою',
  /** Toast shown when sharing a tab failed */
  'vision.tabs.share-failed': 'Не вдалося поділитися вкладкою',
  /** Toast shown when a tab was shared */
  'vision.tabs.share-success': 'Вкладкою поділилися',
  /** Toast shown when a shared tab was shared again, replacing what was shared */
  'vision.tabs.share-update-success': 'Спільну вкладку оновлено',
  /** Accessible label of the icon marking a tab the user shared */
  'vision.tabs.shared': 'Спільна вкладка',
  /** Toast shown when edits to a shared tab could not be saved, so they are undone */
  'vision.tabs.sync-failed': 'Не вдалося зберегти ваші зміни у спільній вкладці',
  /** Placeholder of the input renaming a tab */
  'vision.tabs.title-placeholder': 'Назва вкладки',
  /** Menu item that stops sharing a tab: the tab stays open, only for the user who shared it */
  'vision.tabs.unshare': 'Скасувати спільний доступ до вкладки',
  /** Toast shown when unsharing a tab failed */
  'vision.tabs.unshare-failed': 'Не вдалося скасувати спільний доступ до вкладки',
  /** Toast shown when a tab was unshared */
  'vision.tabs.unshare-success': 'Спільний доступ до вкладки скасовано',
  /** Title of a tab whose query is still empty */
  'vision.tabs.untitled': 'Запит без назви',
  /** Title the browser shows for the WebMCP tool that lints a query */
  'vision.webmcp.check-query': 'Перевірити запит GROQ у Vision',
  /** Title the browser shows for the WebMCP tool that describes the workspace schema */
  'vision.webmcp.describe-schema': 'Описати схему у Vision',
  /** Title the browser shows for the WebMCP tool that returns a query plan */
  'vision.webmcp.explain-query': 'Пояснити запит GROQ у Vision',
  /** Title the browser shows for the WebMCP tool that reads the active Vision tab */
  'vision.webmcp.get-state': 'Прочитати відкриту вкладку Vision',
  /** Title the browser shows for the WebMCP tool that opens a query in a new tab */
  'vision.webmcp.open-query': 'Відкрити запит GROQ у Vision',
  /** Title the browser shows for the WebMCP tool that runs mutations as a dry run */
  'vision.webmcp.preview-mutations': 'Попередній перегляд мутацій у Vision',
  /** Title the browser shows for the WebMCP tool that runs a query */
  'vision.webmcp.run-query': 'Виконати GROQ-запит у Vision',
})
