import {removeUndefinedLocaleResources} from 'sanity'

export default removeUndefinedLocaleResources({
  /** Label for action "Copy to clipboard", tied to the "Query URL" field. Also used for accessibility purposes on button */
  'action.copy-url-to-clipboard': 'Капіяваць у буфер абмену',
  /**
   * Label for deleting a query
   * @deprecated no longer in use
   */
  'action.delete': 'Выдаліць',
  /**
   * Label for editing a query's title
   * @deprecated no longer in use
   */
  'action.edit-title': 'Рэдагаваць назву',
  /**
   * Label for stopping an ongoing listen operation
   * @deprecated no longer in use
   */
  'action.listen-cancel': 'Спыніць',
  /**
   * Label for setting up a listener
   * @deprecated no longer in use
   */
  'action.listen-execute': 'Слухаць',
  /**
   * Label for query loading table
   * @deprecated no longer in use
   */
  'action.load-queries': 'Загрузіць запыты',
  /**
   * Label for loading a query
   * @deprecated no longer in use
   */
  'action.load-query': 'Загрузіць запыт',
  /** Label for cancelling an ongoing query */
  'action.query-cancel': 'Адмяніць',
  /** Label for executing the query, eg doing a fetch */
  'action.query-execute': 'Выканаць запыт',
  /**
   * Label for saving a query
   * @deprecated no longer in use
   */
  'action.save-personal-copy': 'Захаваць асабісты экзэмпляр',
  /**
   * Label for saving a personal query
   * @deprecated no longer in use
   */
  'action.save-personal-query': 'Захаваць як асабісты',
  /**
   * Label for saving a query
   * @deprecated no longer in use
   */
  'action.save-query': 'Захаваць запыт',
  /**
   * Label for saving a shared query
   * @deprecated no longer in use
   */
  'action.save-shared-query': 'Захаваць як агульны',
  /**
   * Label for unsharing a query
   * @deprecated no longer in use
   */
  'action.unshare': 'Адмяніць агульны доступ',
  /**
   * Label for updating a query
   * @deprecated no longer in use
   */
  'action.update': 'Абнавіць',

  /**
   * Label for actions user can take
   * @deprecated no longer in use
   */
  'label.actions': 'Дзеянні',
  /**
   * Label for all saved queries
   * @deprecated no longer in use
   */
  'label.all': 'Усе',
  /**
   * Label for saved queries that have been edited
   * @deprecated no longer in use
   */
  'label.edited': 'Адрэдагавана',
  /**
   * Some features has a "New" label indicating that the feature was recently introduced.
   * This defines what the text of that label is. Keep it short and sweet.
   * @deprecated no longer in use
   */
  'label.new': 'Новае',
  /**
   * Label for query type "personal"
   * @deprecated no longer in use
   */
  'label.personal': 'Асабісты',
  /**
   * Label for savedAt date
   * @deprecated no longer in use
   */
  'label.saved-at': 'Захавана ў',
  /**
   * Saved queries
   * @deprecated no longer in use
   */
  'label.saved-queries': 'Захаваныя запыты',
  /** Search queries */
  'label.search-queries': 'Шукаць запыты',
  /** Share query */
  'label.share': 'Падзяліцца',
  /**
   * Label for query type "shared"
   * @deprecated no longer in use
   */
  'label.shared': 'Агульны',
  /**
   * Label for saved query type "team"
   * @deprecated no longer in use
   */
  'label.team': 'Каманда',
  /** Label for untitled query fallback */
  'label.untitled-query': 'Без назвы',

  /** Error message for when the "Params" input are not a valid json */
  'params.error.params-invalid-json': "Параметры не з'яўляюцца сапраўдным JSON",
  /** Label for "Params" (parameters) editor/input */
  'params.label': 'Параметры',

  /** Label for 'Column' indicator when there is an error within the query */
  'query.error.column': 'Слупок',
  /** Label for 'Line' indicator when there is an error within the query */
  'query.error.line': 'Радок',
  /** Extra explanation when a 400 is returned for a release perspective on an old API version */
  'query.error.unsupported-release-perspective':
    'Гэтая версія API не падтрымлівае складаныя перспектывы. Выкарыстоўвайце {{apiVersion}} або пазнейшую версію.',
  /** Extra explanation when a 400 is returned for a variant on an incompatible API version */
  'query.error.unsupported-variant':
    'Гэтая версія API не падтрымлівае варыянты кантэнту. Выкарыстоўвайце {{apiVersion}} або пазнейшую версію.',
  /** Label for "Query" editor/input */
  'query.label': 'Запыт',
  /** Label for the "Query URL" field, shown after executing a query, and allows for copying */
  'query.url': 'URL запыту',

  /** Label for "End to End time" information of the fetched query */
  'result.end-to-end-time-label': 'Час ад пачатку да канца',
  /** Label for "Execution time" information of the fetched query */
  'result.execution-time-label': 'Час выканання',
  /** Label for "Result" explorer/view */
  'result.label': 'Вынік',
  /** Tooltip text shown when the query result is not encodable as CSV */
  'result.save-result-as-csv.not-csv-encodable': 'Рэзультат немагчыма закадаваць у фармаце CSV',
  /**
   * Label for "Save result as" result action
   * @deprecated no longer in use
   */
  'result.save-result-as-format': 'Захаваць вынік як <SaveResultButtons/>',
  /**
   * "Not applicable" message for when there is no Execution time or End to End time information
   * available for the query (eg when the query has not been executed, or errored)
   */
  'result.timing-not-applicable': 'не прымяняецца',

  /**
   * Query already saved error label
   * @deprecated no longer in use
   */
  'save-query.already-saved': 'Запыт ужо захаваны',
  /** Save error label */
  'save-query.error': 'Памылка пры захаванні запыту',
  /**
   * Save personal copy success label
   * @deprecated no longer in use
   */
  'save-query.personal-copy-success': 'Асабісты экзэмпляр захаваны',
  /** Warning displayed before sharing a query */
  'save-query.share-warning':
    'Агульныя запыты захоўваюцца як дакументы ў вашым dataset і ўлічваюцца ў вашай квоце дакументаў.',
  /**
   * Save shared query success label
   * @deprecated no longer in use
   */
  'save-query.shared-success': 'Агульны запыт захаваны',
  /**
   * Save success label
   * @deprecated no longer in use
   */
  'save-query.success': 'Запыт захаваны',
  /**
   * Save unshared query success label
   * @deprecated no longer in use
   */
  'save-query.unshared-success': 'Запыт перанесены ў асабістыя',

  /** Label for the "API version" dropdown in settings */
  'settings.api-version-label': 'Версія API',
  /** Tooltip shown when the API version selector is locked because a variant is selected */
  'settings.api-version-locked-for-variant': 'Калі абраны варыянт, версія API павінна быць vX.',
  /**
   * Label for the "Custom API version" input in settings, shown when "other" is chosen as API version
   * @deprecated no longer in use
   */
  'settings.custom-api-version-label': 'Карыстацкая версія API',
  /** Label for the "Dataset" dropdown in vision settings */
  'settings.dataset-label': 'Dataset',
  /** Error label for when the API version in 'Custom API version' input is invalid */
  'settings.error.invalid-api-version': 'Несапраўдная версія API',
  /**
   * Label for the "other" versions within the "API version" dropdown
   * @deprecated no longer in use
   */
  'settings.other-api-version-label': 'Іншае',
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
    'Перспектыва "<code>previewDrafts</code>" была перайменавана ў "<code>drafts</code>" і цяпер застарэлая. Гэтая змена дзейнічае для ўсіх версій з падтрымкай перспектывы (>= v2021-03-25).',
  /**
   * Call to action to read the docs related to "Perspectives"
   * @deprecated no longer in use
   */
  'settings.perspectives.action.docs-link': 'Чытаць дакументацыю',
  /** Option for selecting default perspective */
  'settings.perspectives.default': 'Няма перспектывы (API па змаўчанні)',
  /**
   * Description for popover that explains what "Perspectives" are
   * @deprecated no longer in use
   */
  'settings.perspectives.description':
    'Perspectives дазваляюць вашаму запыту працаваць з рознымі "відамі" кантэнту ў вашым dataset',
  /**
   * Description for upcoming default perspective change
   * @deprecated no longer in use
   */
  'settings.perspectives.new-default.description':
    'Перспектыва па змаўчанні зменіцца з "<code>raw</code>" на "<code>published</code>" у будучай версіі API. Калі ласка, звярніцеся да дакументацыі для атрымання больш падрабязнай інфармацыі.',
  /**
   * Label for the pinned release perspective
   * @deprecated no longer in use
   */
  'settings.perspectives.pinned-release-label': 'Прымацаваны рэліз',
  /** Label for the scheduled drafts perspective */
  'settings.perspectives.scheduled-drafts': 'Запланаваныя чарнавікі',
  /**
   * Title for popover that explains what "Perspectives" are
   * @deprecated no longer in use
   */
  'settings.perspectives.title': 'Perspectives',

  /** Tooltip and accessible label of the `…` buttons that open a menu of more actions */
  'vision.actions.more': 'Іншыя дзеянні',
  /** Tooltip line of every control that calls Sanity Agent Actions, which bills AI credits */
  'vision.agent-actions.credits': 'Выкарыстоўвае адзін AI-крэдыт за запыт',
  /** Under an Agent Actions control: the organization's AI credits balance this month */
  'vision.ai-credits.balance': 'Засталося AI-крэдытаў у гэтым месяцы: {{balance}} з {{quota}}.',
  /** Under an Agent Actions control: the credits used beyond the plan's monthly quota */
  'vision.ai-credits.deficit':
    'Выкарыстана AI-крэдытаў у гэтым месяцы: {{used}}, гэта на {{deficit}} больш за ўключаныя {{quota}}.',
  /** Body of the out-of-credits card, with the credits used and the plan's monthly quota */
  'vision.ai-credits.limit.description':
    'Ваша арганізацыя выкарыстала {{used}} са сваіх {{quota}} AI-крэдытаў у гэтым месяцы, таму Sanity Agent Actions прыпынены да наступнага месяца або пакуль не будзе павялічаны ліміт выдаткаў.',
  /** Body of the out-of-credits card when the usage and the quota are unknown */
  'vision.ai-credits.limit.description-unknown':
    'Ваша арганізацыя дасягнула ліміту выдаткаў на AI-крэдыты, таму Sanity Agent Actions прыпынены да наступнага месяца або пакуль не будзе павялічаны ліміт.',
  /** Body of the out-of-credits card where a bigger plan comes with more credits */
  'vision.ai-credits.limit.description-upgrade':
    'Ваша арганізацыя выкарыстала {{used}} з {{quota}} AI-крэдытаў, уключаных у яе тарыфны план на гэты месяц, таму Sanity Agent Actions прыпынены да наступнага месяца або пакуль не будзе палепшаны тарыфны план.',
  /** Body of the out-of-credits card where a bigger plan comes with more credits, when the usage and the quota are unknown */
  'vision.ai-credits.limit.description-upgrade-unknown':
    'Ваша арганізацыя выкарыстала ўсе AI-крэдыты, уключаныя ў яе тарыфны план на гэты месяц, таму Sanity Agent Actions прыпынены да наступнага месяца або пакуль не будзе палепшаны тарыфны план.',
  /** Link in the out-of-credits card to the documentation of AI credits */
  'vision.ai-credits.limit.learn-more': 'Як працуюць AI-крэдыты',
  /** Button in the out-of-credits card leading to the organization's spending limits in Manage */
  'vision.ai-credits.limit.manage': 'Кіраваць AI-крэдытамі',
  /** Title of the card shown where the organization is out of AI credits */
  'vision.ai-credits.limit.title': 'AI-крэдыты скончыліся',
  /** Button in the out-of-credits card opening the upsell dialog for a plan with more AI credits */
  'vision.ai-credits.limit.upgrade': 'Палепшыць тарыфны план',
  /** Link after the AI credits note, to the organization's AI usage in Manage */
  'vision.ai-credits.usage': 'Выкарыстанне AI',
  /** Under an Agent Actions control: the credits used, on a plan without a quota */
  'vision.ai-credits.used': 'Выкарыстана AI-крэдытаў у гэтым месяцы: {{used}}.',
  /** Button in the request column's action bar naming the API version requests go out with */
  'vision.api-version.button': 'API {{version}}',
  /** The API version button while queries go through the API CDN */
  'vision.api-version.button-cdn': 'API CDN {{version}}',
  /** The API version button while the "Other" API version input holds an unfinished version */
  'vision.api-version.button-invalid': 'Незавершаная версія API',
  /** Tooltip of the API version button */
  'vision.api-version.tooltip':
    'Запыты выконваюцца з версіяй API {{version}}. Выберыце, каб змяніць яе ў параметрах.',
  /** Tooltip of the API version button while queries go through the API CDN */
  'vision.api-version.tooltip-cdn':
    'Запыты выконваюцца праз API CDN з версіяй API {{version}}. Выберыце, каб змяніць яе ў параметрах.',
  /**
   * Tooltip of the API version button while the API CDN is asked for but the perspective, as the
   * perspective select names it, keeps queries on the API
   */
  'vision.api-version.tooltip-cdn-blocked':
    'Запыты выконваюцца праз API з версіяй API {{version}}, а не праз API CDN: ён не падтрымлівае perspective {{perspective}}. Выберыце, каб змяніць гэта ў параметрах.',
  /** Tooltip of the API version button while the "Other" input holds an unfinished version */
  'vision.api-version.tooltip-invalid':
    'Версія API ў параметрах не завершана, таму нічога нельга атрымаць, пакуль яна не будзе дапісана.',
  /** Tooltip of the API version button while a selected variant forces the variants API version */
  'vision.api-version.tooltip-locked':
    'Запыты выконваюцца з версіяй API {{version}}, якая патрэбна для выбранага варыянта.',
  /**
   * Tooltip of the API version button while the API version is too old for the tab's perspective,
   * which is left off the queries; the perspective is named as the perspective select names it
   */
  'vision.api-version.tooltip-perspective-not-sent':
    'Запыты выконваюцца з версіяй API {{version}} без perspective {{perspective}}, якую гэтая версія не падтрымлівае. Выберыце, каб даведацца прычыну ў параметрах.',
  /** When a tab in the Restore tabs drawer was closed; `date` is the date and time */
  'vision.closed-tabs.closed-at': 'Закрыта {{date}}',
  /** Menu item deleting a tab from the Restore tabs drawer for good */
  'vision.closed-tabs.delete': 'Выдаліць назаўсёды',
  /** Empty state of the Restore tabs drawer */
  'vision.closed-tabs.empty':
    'Няма закрытых укладак. Закрытыя вамі ўкладкі захоўваюцца тут 30 дзён.',
  /** Menu item reopening a tab from the Restore tabs drawer */
  'vision.closed-tabs.restore': 'Аднавіць укладку',
  /** Copy button of a pane header, for a moment after it copied */
  'vision.copied': 'Скапіравана',
  /** Label of the document after the change in the Delta panel */
  'vision.delta.after': 'Пасля',
  /** Label of the document before the change in the Delta panel */
  'vision.delta.before': 'Да',
  /** What the Delta panel does */
  'vision.delta.description':
    'Выконвае запыт у рэжыме delta, як гэта робяць webhooks на базе GROQ, слухачы і Sanity Functions: before() і after() — гэта дакумент да і пасля змены, @ — дакумент пасля яе, а delta::changedAny() параўноўвае іх. Запыт выконваецца ў браўзеры з дапамогай groq-js. Пусты бок азначае, што дакумента няма: змена стварае або выдаляе яго.',
  /** Label of the document ID field in the Delta panel */
  'vision.delta.document-id': 'ID дакумента',
  /** Shown when there is a query but no documents to compare */
  'vision.delta.empty': 'Загрузіце гісторыю дакумента або ўпішыце дакументы ў палі «Да» і «Пасля».',
  /** Shown when the query fails in delta mode */
  'vision.delta.failed': 'Не ўдалося выканаць запыт у рэжыме delta: {{message}}',
  /** Shown when the After document is not valid JSON */
  'vision.delta.invalid-after': "«Пасля» не з'яўляецца сапраўдным JSON: {{message}}",
  /** Shown when the Before document is not valid JSON */
  'vision.delta.invalid-before': "«Да» не з'яўляецца сапраўдным JSON: {{message}}",
  /** Button loading the document's revisions from the History API */
  'vision.delta.load': 'Загрузіць гісторыю',
  /** Shown when the history could not be loaded */
  'vision.delta.load-failed': 'Не ўдалося загрузіць гісторыю: {{message}}',
  /** A delta filter that is true for the change */
  'vision.delta.matches':
    'Адпавядае: webhook або функцыя з гэтым фільтрам запускаецца для гэтай змены.',
  /** A delta filter that is false for the change */
  'vision.delta.no-match':
    'Не адпавядае: webhook або функцыя з гэтым фільтрам не запускаецца для гэтай змены.',
  /** Shown while the query or its params cannot be sent */
  'vision.delta.no-request': 'Выпраўце запыт і яго параметры, каб выканаць яго ў рэжыме delta.',
  /** Heading of the delta result */
  'vision.delta.result': 'Вынік',
  /** The After choice for a change that deletes the document */
  'vision.delta.revision.none-after': 'Нічога: змена выдаляе дакумент',
  /** The Before choice for a change that creates the document */
  'vision.delta.revision.none-before': 'Нічога: змена стварае дакумент',
  /** A revision in the Before and After lists */
  'vision.delta.revision.option': '{{time}} · {{revision}}',
  /** Accessible label for the button that closes the sidebar drawer */
  'vision.drawer.close': 'Закрыць панэль',
  /** Button under the query editor that opens the bar changing the query as described */
  'vision.edit.button': 'Рэдагаваць',
  /** Explanation under the edit query field */
  'vision.edit.description':
    'Sanity Agent Actions змяняюць GROQ паводле вашага апісання з улікам тыпаў дакументаў, а Content Lake правярае кожную спробу; кожная спроба выкарыстоўвае адзін крэдыт ШІ. Новы запыт замяняе запыт у гэтай укладцы і выконваецца; адмена ў рэдактары вяртае папярэдні запыт.',
  /** Shown when the query could not be changed, above the reason */
  'vision.edit.failed': 'Не ўдалося змяніць запыт',
  /** Accessible label of the description field in the edit query bar */
  'vision.edit.label': 'Як трэба змяніць запыт?',
  /** Placeholder of the description field in the edit query bar */
  'vision.edit.placeholder': 'Таксама атрымаць імя аўтара і паказваць толькі апублікаваныя допісы',
  /** Shown while the first attempt at the changed query is written */
  'vision.edit.progress': 'Змяняем запыт…',
  /** Button changing the query */
  'vision.edit.submit': 'Змяніць',
  /** The Copy button in the corner of the query and params editors, for a few seconds after a copy */
  'vision.editor.copied': 'Скапіявана',
  /** Button in the corner of the query and params editors that reformats their text */
  'vision.editor.format': 'Фарматаваць',
  /** Explanation at the top of the Explain panel */
  'vision.explain.description':
    'План запыту паказвае, як Content Lake выконвае запыт: што ён чытае, фільтруе і сартуе падчас чытання і што пакідае на наступныя этапы. Калі націснуць «Растлумачце мне гэта», Sanity Agent Actions апіша запыт простымі словамі, скажа, ці добра ён працуе, і прапануе, як яго палепшыць; на гэта расходуецца адзін крэдыт ШІ.',
  /** Explanation at the top of the Explain panel when the AI explanation is switched off */
  'vision.explain.description-plan':
    'План запыту паказвае, як Content Lake выконвае запыт: што ён чытае, фільтруе і сартуе падчас чытання і што пакідае на наступныя этапы.',
  /** Toggle under the explanation showing how the query plan runs the query, step by step */
  'vision.explain.details': 'Падрабязна пра выкананне',
  /** Shown in the Explain panel while the query is empty */
  'vision.explain.empty': 'Напішыце запыт, каб атрымаць тлумачэнне.',
  /** Button in the Explain panel asking Agent Actions to explain the query and its plan */
  'vision.explain.explain': 'Растлумачце мне гэта',
  /** Shown when the explanation could not be written */
  'vision.explain.failed': 'Не ўдалося растлумачыць запыт: {{message}}',
  /** Button under the explanation's suggestions that has Agent Actions make them to the query */
  'vision.explain.improve': 'Палепшыць запыт',
  /** Explanation under the Improve query button */
  'vision.explain.improve.description':
    'Sanity Agent Actions уносіць гэтыя змены ў GROQ з улікам тыпаў дакументаў, а Content Lake правярае кожную спробу; кожная спроба расходуе адзін крэдыт ШІ. Запыт на гэтай укладцы замяняецца і выконваецца; адмена ў рэдактары вяртае папярэдні запыт.',
  /** Shown when the query could not be improved, above the reason */
  'vision.explain.improve.failed': 'Не ўдалося палепшыць запыт',
  /** Shown while the first attempt at the improved query is written */
  'vision.explain.improve.progress': 'Паляпшаем запыт…',
  /** A count the index computes without reading the documents */
  'vision.explain.insight.aggregate': 'Падлічана ў індэксе без чытання дакументаў.',
  /** A subquery the plan runs once for all documents */
  'vision.explain.insight.batched-subquery':
    'Падзапыт выконваецца адзін раз для ўсіх дакументаў адной пакетнай выбаркай, а не па разе на кожны дакумент.',
  /** Part of the filter runs in memory; the expression follows */
  'vision.explain.insight.filter-in-memory':
    'Частка фільтра выконваецца ў памяці пасля чытання: спачатку чытаецца кожны дакумент, які прапускае індэкс, а гэта запавольвае работу на вялікіх dataset. Злучэнні (->) і функцыі ў фільтры не могуць выкарыстоўваць індэкс.',
  /** The in-memory filter when the verdict is that the query cannot be faster */
  'vision.explain.insight.filter-in-memory.cannot-improve':
    'Частка фільтра выконваецца ў памяці пасля чытання дакументаў. Такой працы патрабуюць гэтыя даныя, і хутчэйшага спосабу няма.',
  /** The index sorts and limits while reading */
  'vision.explain.insight.index-sort-limit':
    'Індэкс сартуе і абмяжоўвае дакументы падчас іх чытання.',
  /** The plan slices in memory */
  'vision.explain.insight.slice-in-memory':
    'Зрэз бярэцца ў памяці пасля чытання, а не прымяняецца як абмежаванне падчас чытання.',
  /** The in-memory slice when the verdict is that the query cannot be faster */
  'vision.explain.insight.slice-in-memory.cannot-improve':
    'Зрэз бярэцца ў памяці пасля чытання. Такой працы патрабуюць гэтыя даныя, і хутчэйшага спосабу няма.',
  /** The plan sorts in memory */
  'vision.explain.insight.sort-in-memory':
    'Сартаванне адбываецца ў памяці пасля чытання ўсіх супадзенняў. Сартуйце па атрыбутах, па якіх індэкс можа сартаваць.',
  /** The in-memory sort when the verdict is that the query cannot be faster */
  'vision.explain.insight.sort-in-memory.cannot-improve':
    'Сартаванне адбываецца ў памяці пасля чытання ўсіх супадзенняў. Такой працы патрабуюць гэтыя даныя, і хутчэйшага спосабу няма.',
  /** Link under the plan insights to the guide on fast queries */
  'vision.explain.insights.guide': 'Высокапрадукцыйны GROQ',
  /** Heading of the plan insights in the Explain panel */
  'vision.explain.insights.title': 'На што звярнуць увагу',
  /** Shown in the Explain panel while there is a query but an option, the API version, is unfinished */
  'vision.explain.invalid-options': 'Выпраўце версію API у наладах, каб растлумачыць запыт.',
  /** Shown in the Explain panel while there is a query but the params are not valid */
  'vision.explain.invalid-params': 'Выпраўце памылкі ў параметрах, каб растлумачыць запыт.',
  /** Button in the Explain panel fetching the query plan */
  'vision.explain.plan': 'Паказаць план запыту',
  /** Shown when the query plan could not be fetched */
  'vision.explain.plan-failed': 'Не ўдалося атрымаць план запыту: {{message}}',
  /** Heading of the query plan in the Explain panel */
  'vision.explain.plan-title': 'План запыту',
  /** Heading of the explanation's list of changes that would make the query faster */
  'vision.explain.suggestions.title': 'Вось як можна палепшыць ваш запыт',
  /** Verdict of an explanation: the query does slow work, but there is no faster way to get its data */
  'vision.explain.verdict.cannot-improve':
    'Гэты запыт патрабуе пэўнай працы, але хутчэйшага спосабу атрымаць гэтыя даныя насамрэч няма',
  /** Verdict of an explanation: a change to the query would make it faster */
  'vision.explain.verdict.improvable': 'Гэты запыт можа быць хутчэйшым',
  /** Verdict of an explanation: the query runs well as it is */
  'vision.explain.verdict.performant': 'Гэта добры і хуткі запыт',
  /** Toast shown after a code snippet was copied */
  'vision.export-query.copied': 'Фрагмент кода скапіраваны ў буфер абмену',
  /** Label for the button that copies a code snippet */
  'vision.export-query.copy': 'Капіраваць фрагмент',
  /** Label for the button that copies every file of a code snippet, each under a comment with its path */
  'vision.export-query.copy-all': 'Капіраваць усе файлы',
  /** Accessible label and tooltip of the icon button in a file's header that copies that file */
  'vision.export-query.copy-file': 'Капіраваць файл',
  /** Explanation at the top of the export query dialog */
  'vision.export-query.description':
    'Выканайце гэты запыт па-за studio з дапамогай аднаго з гэтых фрагментаў кода.',
  /** Note under the curl snippet when the query is sent as a request body rather than in the URL */
  'vision.export-query.post-body-note':
    'Запыт і параметры ў выглядзе параметраў пошуку займаюць {{size}} сімвалаў; пачынаючы з {{limit}}, @sanity/client адпраўляе іх у целе запыту ў фармаце JSON, а не ў URL, таму фрагмент кода робіць тое самае.',
  /** Title of the dialog that exports the query as code snippets */
  'vision.export-query.title': 'Экспарт запыту',
  /** Note under a snippet that reads an API token, because its perspective includes drafts or releases */
  'vision.export-query.token-env-note':
    'Perspective {{perspective}} вяртае чарнавікі або версіі рэлізаў, якія можна прачытаць толькі з дапамогай аўтэнтыфікаванага запыту. Задайце ў SANITY_API_TOKEN токен з доступам на чытанне, толькі на серверы.',
  /** Toast shown after the generated code was copied */
  'vision.export-types.copied': 'Код скапіраваны ў буфер абмену',
  /** Label for the button that copies the generated code */
  'vision.export-types.copy': 'Капіраваць код',
  /** Shown in the types dialog when there is neither a schema evaluation nor a result */
  'vision.export-types.empty':
    'Спачатку выканайце запыт, каб быў вынік, з якога можна вывесці тыпы.',
  /** Why the workspace schema could not be used for the types; shown under the result fallback note */
  'vision.export-types.schema-unavailable':
    'Не ўдалося выкарыстаць схему працоўнай прасторы для гэтага запыту: {{message}}',
  /** Note shown when the types were derived from the fetched result instead of the schema */
  'vision.export-types.source.result':
    'Выведзена з атрыманага выніку, бо запыт не ўдалося вылічыць паводле схемы працоўнай прасторы.',
  /** Note shown when the types were derived from the workspace schema */
  'vision.export-types.source.schema':
    'Выведзена са схемы працоўнай прасторы такім жа чынам, як гэта робіць sanity typegen.',
  /** Shown when the schema cannot be evaluated and the shown result belongs to an older query */
  'vision.export-types.stale-result':
    'Паказаны вынік атрыманы для іншага запыту або параметраў. Спачатку выканайце бягучы запыт, каб быў вынік, з якога можна вывесці тыпы.',
  /** Title of the dialog exporting TypeScript types for the result */
  'vision.export-types.title-typescript': 'Экспарт TypeScript',
  /** Title of the dialog exporting a Zod schema for the result */
  'vision.export-types.title-zod': 'Экспарт Zod',
  /** Button of a library function the query does not declare, which declares it at the top */
  'vision.functions.add': 'Дадаць у запыт',
  /** Shown on a library function the query declares the same way */
  'vision.functions.declared': 'У гэтым запыце',
  /** Lint action on a call of a library function the query does not declare */
  'vision.functions.editor.add-from-library': "Аб'явіць яе",
  /** Note in a function's hover documentation: the API version it needs */
  'vision.functions.editor.api-version': 'Патрабуецца версія API {{version}} або навейшая',
  /** Detail of a completion for a custom function the query declares */
  'vision.functions.editor.completion-declared': 'у гэтым запыце',
  /** Detail of a completion for a library function, which declares it too */
  'vision.functions.editor.completion-library': 'з вашай бібліятэкі',
  /** Note in the hover documentation of a custom function the query declares */
  'vision.functions.editor.declared-on': "Карыстальніцкая функцыя, аб'яўлена ў радку {{line}}",
  /** Note in the hover documentation of the functions that only work in delta mode */
  'vision.functions.editor.delta-only':
    'Працуе толькі ў рэжыме delta, у якім webhook і Sanity Functions выконваюць свае фільтры',
  /** Button over a selected projection in the query editor, turning it into a custom function */
  'vision.functions.editor.extract': 'Вынесці ў функцыю',
  /** Note in the hover documentation of a library function the query does not declare */
  'vision.functions.editor.in-library':
    "Ёсць у вашай бібліятэцы функцый, але не аб'яўлена ў гэтым запыце",
  /** Link at the end of a built-in function's hover documentation */
  'vision.functions.editor.reference': 'Даведнік па функцыях GROQ',
  /** Explanation under the library heading in the Functions panel */
  'vision.functions.library.description':
    "Захоўваецца ў гэтым браўзеры для ўсіх dataset праекта. Аўтадапаўненне прапануе гэтыя функцыі, а лінтар прапануе аб'явіць тую, якую выклікае запыт.",
  /** Shown in the Functions panel while the library is empty */
  'vision.functions.library.empty':
    "Захавайце функцыю, аб'яўленую ў запыце, каб выкарыстоўваць яе ў іншых запытах.",
  /** Heading of the functions library in the Functions panel */
  'vision.functions.library.title': 'Бібліятэка',
  /** Shown in the Functions panel while the query declares no custom functions */
  'vision.functions.query.empty':
    "Аб'явіце карыстальніцкія функцыі ў пачатку запыту або пастаўце курсор у праекцыю, напрыклад author->{name}, і націсніце кнопку вынясення над рэдактарам ({{shortcut}}).",
  /** Heading of the functions the query declares in the Functions panel */
  'vision.functions.query.title': 'У гэтым запыце',
  /** Removes a function from the library */
  'vision.functions.remove': 'Выдаліць з бібліятэкі',
  /** Button of a library function the query declares differently, which puts the library's version in */
  'vision.functions.replace': 'Замяніць у запыце',
  /** Accessible name of a declared function in the Functions panel, which selects it in the editor */
  'vision.functions.reveal': 'Паказаць {{name}} у рэдактары',
  /** Button of a function the query declares that is not in the library yet */
  'vision.functions.save': 'Захаваць у бібліятэку',
  /** Shown on a function the query declares the way the library has it */
  'vision.functions.saved': 'Захавана',
  /** Button of a function the query declares differently from the library's version */
  'vision.functions.update': 'Абнавіць бібліятэку',
  /** Button over the query editor that opens the bar writing a query from a description */
  'vision.generate.button': 'Згенераваць',
  /** Closes the generate query bar */
  'vision.generate.close': 'Закрыць',
  /** Explanation under the generate query field */
  'vision.generate.description':
    'Sanity Agent Actions пішуць GROQ паводле вашага апісання і тыпаў дакументаў, а Content Lake правярае кожную спробу; кожная спроба выкарыстоўвае адзін крэдыт ШІ. Атрыманы запыт замяняе запыт на гэтай укладцы і выконваецца; адмена ў рэдактары вяртае папярэдні запыт.',
  /** Shown when no query could be generated, above the reason */
  'vision.generate.failed': 'Не ўдалося згенерыраваць запыт',
  /** Accessible label of the description field in the generate query bar */
  'vision.generate.label': 'Што павінен атрымаць запыт?',
  /** Opens the last rejected attempt, without running it, to fix it by hand */
  'vision.generate.open-anyway': 'Адкрыць апошнюю спробу',
  /** Placeholder of the description field in the generate query bar */
  'vision.generate.placeholder': '10 апошніх аўтараў, адсартаваных па прозвішчы, а потым па імені',
  /** Shown while the first attempt at a query is written */
  'vision.generate.progress': 'Пішацца запыт…',
  /** Shown while a rejected attempt is retried */
  'vision.generate.progress-retry': 'Выпраўляецца запыт (спроба {{attempt}} з {{max}})…',
  /** Button generating the query */
  'vision.generate.submit': 'Згенерыраваць',
  /** Link at the bottom of a help popover, to the docs page about what it explains */
  'vision.help.read-docs': 'Чытаць дакументацыю',
  /** Heading of the explanation summary an AI improvement of the query followed, in the history */
  'vision.history.ai.explanation': 'Тлумачэнне',
  /** In a history entry, what the AI was asked when it fitted the query to the document list */
  'vision.history.ai.fit-document-list':
    'Запыт на змяненне запыту, каб прагляд «Дакументы» мог паказаць яго вынік спісам',
  /** Heading of the lint findings Fix with AI was asked to fix, in the history */
  'vision.history.ai.lint-findings': 'Заўвагі лінтара',
  /** Where a lint finding Fix with AI was asked to fix is, in the history */
  'vision.history.ai.lint-location': 'Радок {{line}}, слупок {{column}}',
  /** Heading of the description the user wrote for Generate query or Edit with AI, in the history */
  'vision.history.ai.prompt': 'Промпт',
  /** Heading of the explanation's suggestions an AI improvement made, in the history */
  'vision.history.ai.suggestions': 'Прапановы',
  /** Badge on a history entry the API CDN answered */
  'vision.history.cdn': 'API CDN',
  /** Badge on a history entry the API CDN answered from its cache */
  'vision.history.cdn-cache-hit': 'Адказ з кэшу CDN',
  /** A history entry whose result differs from the previous result, which is no longer kept */
  'vision.history.changed': 'Зменена',
  /**
   * Toggle on a history entry that shows how its request and result differ from the previous
   * successful fetch
   */
  'vision.history.changes': 'Змены',
  /** Shown instead of the changes when they could not be loaded or rendered */
  'vision.history.changes-failed': 'Не ўдалося паказаць змены.',
  /** Button retrying to show the changes of a history entry */
  'vision.history.changes-retry': 'Паўтарыць',
  /** Above the changes of a history entry: the fetch they are compared with */
  'vision.history.compared-with': 'У параўнанні з атрыманнем даных у {{time}}',
  /**
   * Label of the diff of the GROQ query in the changes of a history entry an AI action wrote: the
   * query the action started from, and the one it wrote
   */
  'vision.history.diff.ai-query': 'Запыт да і пасля ШІ',
  /** Label of the diff of the GROQ params in a history entry's changes */
  'vision.history.diff.params': 'Параметры',
  /** Label of the diff of the GROQ query in a history entry's changes */
  'vision.history.diff.query': 'Запыт',
  /** Instead of the query diff, when the two queries only differ in whitespace and line breaks */
  'vision.history.diff.query-formatting-only': 'Змянілася толькі фарматаванне',
  /** Label of the diff of the query result in a history entry's changes */
  'vision.history.diff.result': 'Вынік',
  /**
   * Label of the diff of the request URL in a history entry's changes: the API host, version and
   * dataset, and options such as the perspective
   */
  'vision.history.diff.url': 'URL запыту',
  /** Empty state of the history panel */
  'vision.history.empty': 'Пакуль нічога не атрымана',
  /** Status label for a failed fetch in the history */
  'vision.history.failed': 'Памылка',
  /** Button putting the hidden fields back into the diff out of a history entry's changes */
  'vision.history.hide-hidden': 'Схаваць іх',
  /** Next to a history entry's changes: the fields the diff leaves out */
  'vision.history.hiding': 'Схаваныя палі: {{fields}}',
  /** A history entry whose result only differs from the previous one in hidden fields */
  'vision.history.only-hidden-changed': 'Змяніліся толькі схаваныя палі',
  /** History reason: Edit with AI changed the tab's query as the user described, and ran it */
  'vision.history.reason.ai.edit': 'Адрэдагавана з дапамогай ШІ',
  /** History reason: AI rewrote the query so its result lists documents, and ran it */
  'vision.history.reason.ai.fit-document-list': 'Абноўлена для спіса дакументаў з дапамогай ШІ',
  /** History reason: Fix with AI in the Lint panel fixed the query's lint findings, and ran it */
  'vision.history.reason.ai.fix-lint': 'Праблемы lint выпраўлены з дапамогай ШІ',
  /** History reason: Generate query wrote a query from the user's description, and ran it */
  'vision.history.reason.ai.generate': 'Згенеравана з дапамогай ШІ',
  /** History reason: Improve query made the explanation's suggestions to the query, and ran it */
  'vision.history.reason.ai.improve': 'Палепшана з дапамогай ШІ на аснове тлумачэння',
  /** History reason: a tab opened with a generated query fetched it */
  'vision.history.reason.generated': 'Згенераваны запыт',
  /** History reason: a link to the tool named a query URL, which opened in a tab and ran */
  'vision.history.reason.link': 'Адкрытая спасылка',
  /** History reason: a live event matched the query's sync tags */
  'vision.history.reason.live': 'Абнаўленне ў рэальным часе',
  /** History reason: the live connection asked every client to refetch */
  'vision.history.reason.live-restart': 'Жывое злучэнне перазапушчана',
  /** History reason: a saved query was loaded into a tab that refetches automatically */
  'vision.history.reason.load': 'Запыт загружаны',
  /** History reason: the fetch button was pressed */
  'vision.history.reason.manual': 'Кнопка атрымання',
  /** History reason: dataset, API version or perspective changed while refetching automatically */
  'vision.history.reason.options': 'Параметры змененыя',
  /** History reason: a query URL was pasted into the tab, which runs it */
  'vision.history.reason.paste': 'Устаўлены URL',
  /** History reason: a tab that refetches automatically was opened again, or the studio reloaded */
  'vision.history.reason.resume': 'Аўтаматычнае паўторнае атрыманне адноўлена',
  /** History reason: the keyboard shortcut was used */
  'vision.history.reason.shortcut': 'Спалучэнне клавіш',
  /** A history entry whose result is the same as the previous result, for a changed request */
  'vision.history.same-result': 'Той жа вынік',
  /** Button showing the hidden fields in a history entry's changes */
  'vision.history.show-hidden': 'Паказаць іх',
  /** Next to a history entry's changes while the hidden fields are shown */
  'vision.history.showing-hidden': 'Паказваюцца {{fields}}, прадвызначана схаваныя',
  /** A history entry whose result, or the previous one, is too large to compare */
  'vision.history.too-large': 'Занадта вялікі для параўнання',
  /** A history entry whose result is the same as the previous result */
  'vision.history.unchanged': 'Без змен',
  /** Shown in the Lint panel while the query has no lint findings */
  'vision.lint.empty':
    'Заўваг лінтара няма. Праблемы, якія лінтар GROQ заўважае ў запыце, пералічваюцца тут падчас уводу; абярыце праблему, каб вылучыць яе ў рэдактары.',
  /** Button in the Lint panel that fixes the listed problems with Agent Actions */
  'vision.lint.fix': 'Выправіць з дапамогай ШІ',
  /** Shown when the lint problems could not be fixed, above the reason */
  'vision.lint.fix.failed': 'Не ўдалося выправіць праблемы',
  /** Opens the last rejected fix, without running it, to finish by hand */
  'vision.lint.fix.open-anyway': 'Адкрыць апошнюю спробу',
  /** Shown while the fixed query is written */
  'vision.lint.fix.progress': 'Выпраўленне запыту…',
  /** Button in the Lint panel when every listed problem has a suggestion, which it writes in place without Agent Actions */
  'vision.lint.fix.suggestions': 'Ужыць прапановы',
  /** Where a lint finding sits in the query, shown under its message */
  'vision.lint.position': 'Радок {{line}}, слупок {{column}}',
  /** Where a lint finding caused by a param's value is: the param, and the item in it (`type`, `types[1]`) */
  'vision.lint.position-param': 'Параметры · {{param}}',
  /** Severity badge of a lint finding */
  'vision.lint.severity.error': 'Памылка',
  /** Severity badge of a lint finding */
  'vision.lint.severity.hint': 'Падказка',
  /** Severity badge of a lint finding */
  'vision.lint.severity.info': 'Інфармацыя',
  /** Severity badge of a lint finding */
  'vision.lint.severity.warning': 'Папярэджанне',
  /** Lint action writing the type, field or operator a schema finding suggests */
  'vision.lint.use-suggestion': 'Выкарыстаць {{suggestion}}',
  /** Button in the request column's action bar that refetches automatically */
  'vision.live.button': 'Атрыманне ўжывую',
  /** Tooltip of the Live button while automatic refetching is off */
  'vision.live.button.start': 'Атрымліваць зноў кожны раз, калі змяняюцца дакументы ў выніку',
  /** Tooltip of the Stop live button, while the tab refetches automatically */
  'vision.live.button.stop':
    'Спыніць атрыманне пры змене дакументаў у выніку. Кнопка атрымання па-ранейшаму атрымлівае даныя па запыце для вынікаў, на якія не ўплываюць змены дакументаў, напрыклад now()',
  /** Error shown when the live connection breaks */
  'vision.live.error': 'Абнаўленні ўжывую адключаны: {{message}}',
  /** The Live fetch button while the tab refetches automatically, stopping it */
  'vision.live.stop': 'Спыніць абнаўленне ўжывую',
  /** Button in the Mutate panel adding a mutation to the list */
  'vision.mutate.add': 'Дадаць мутацыю',
  /** Adds a mutation creating a document, with the type of the result's first document */
  'vision.mutate.add.create': 'Стварыць дакумент',
  /** Adds a mutation deleting a document, its ID to fill in */
  'vision.mutate.add.delete': 'Выдаліць дакумент',
  /** Adds a mutation deleting the documents of the shown result */
  'vision.mutate.add.delete-result': 'Выдаліць дакументы з выніку',
  /** Adds a mutation patching a document, its ID to fill in */
  'vision.mutate.add.patch': 'Змяніць дакумент',
  /** Adds a mutation patching the documents of the shown result */
  'vision.mutate.add.patch-result': 'Змяніць дакументы з выніку',
  /** Shown once the mutations were applied */
  'vision.mutate.applied':
    'Ужыта да {{dataset}} у транзакцыі {{transactionId}}. Зменена дакументаў: {{count}}.',
  /** Button applying the mutations a dry run showed */
  'vision.mutate.apply': 'Ужыць да {{dataset}}',
  /** Heading of the error shown when applying the mutations failed */
  'vision.mutate.apply-failed': 'Мутацыі не былі ўжытыя',
  /** Next to Apply while the mutations as they are have had no dry run */
  'vision.mutate.apply-needs-preview':
    '«Ужыць» адпраўляе тое, што паказаў пробны запуск: спачатку выканайце яго.',
  /** Option giving array items without a _key one */
  'vision.mutate.auto-keys': 'Дадаць _key элементам масіваў, якія яго не маюць',
  /** Under the option giving array items a _key */
  'vision.mutate.auto-keys.description':
    'Studio патрабуе яго ў кожнага элемента масіву, каб рэдагаваць гэты элемент.',
  /** Button showing a document's changes in the dry run */
  'vision.mutate.changes': 'Змены',
  /** Shown instead of a document's changes when they could not be loaded or rendered */
  'vision.mutate.changes-failed': 'Не ўдалося паказаць змены.',
  /** Button retrying to show a document's changes */
  'vision.mutate.changes-retry': 'Паўтарыць',
  /** What the Mutate panel does */
  'vision.mutate.description':
    'Запішыце мутацыі спісам у тым выглядзе, у якім іх прымае Mutations API: create, createOrReplace, createIfNotExists, delete і patch, па ID або па запыце GROQ. Пробны запуск паказвае, што яны зрабілі б з кожным дакументам, нічога не змяняючы; затым «Ужыць» запісвае іх у dataset адной транзакцыяй ад імя вашага ўліковага запісу.',
  /** What the API says went wrong with one of the mutations */
  'vision.mutate.failure-item': 'Мутацыя {{index}}: {{message}}',
  /** Tooltip and accessible label of the button opening the generate mutations field */
  'vision.mutate.generate.button': 'Згенерыраваць мутацыі',
  /** Explanation under the generate mutations field */
  'vision.mutate.generate.description':
    'Sanity Agent Actions пішуць мутацыі на падставе вашага апісання, дакументаў з выніку і іх тыпаў, а пробны запуск правярае кожную спробу; кожная спроба выкарыстоўвае адзін крэдыт ШІ. Яны замяняюць тутэйшыя мутацыі, якія можна вярнуць адменай дзеяння; нічога не запісваецца, пакуль вы іх не ўжывяце.',
  /** Shown when no mutations could be generated, above the reason */
  'vision.mutate.generate.failed': 'Не ўдалося згенерыраваць мутацыі',
  /** Accessible label of the description field in the generate mutations bar */
  'vision.mutate.generate.label': 'Што павінны рабіць мутацыі?',
  /** Placeholder of the description field in the generate mutations bar */
  'vision.mutate.generate.placeholder': 'Змяніць загаловак дакументаў з выніку на foobar',
  /** Shown while the first attempt at the mutations is written */
  'vision.mutate.generate.progress': 'Пішуцца мутацыі…',
  /** Shown while an attempt the dry run turned down is retried */
  'vision.mutate.generate.progress-retry': 'Выпраўляюцца мутацыі (спроба {{attempt}} з {{max}})…',
  /** Under the dry run: the fields the diffs leave out */
  'vision.mutate.hiding': 'У зменах не паказаны {{fields}}, як і ў History.',
  /** Shown when the mutations are not valid JSON */
  'vision.mutate.invalid-json': "Мутацыі не з'яўляюцца карэктным JSON: {{message}}",
  /** Shown when a mutation does not name exactly one thing to do */
  'vision.mutate.invalid-mutation':
    'Мутацыя {{index}} павінна мець роўна адно з: create, createOrReplace, createIfNotExists, delete або patch.',
  /** Label of the mutations editor */
  'vision.mutate.mutations': 'Мутацыі',
  /** The dry run touched no documents */
  'vision.mutate.no-documents': 'Мутацыі не закранаюць ніводнага дакумента.',
  /** Shown when the JSON is not a list of mutations */
  'vision.mutate.not-a-list':
    'Напішыце спіс мутацый, адну мутацыю або цела запыту са спісам мутацый.',
  /** Under the dry run when it touched more documents than it compares */
  'vision.mutate.not-shown': 'Іншыя закранутыя дакументы, якія тут не параўноўваюцца: {{count}}',
  /** A document the mutations create */
  'vision.mutate.operation.create': 'Стварэнне',
  /** A document the mutations delete */
  'vision.mutate.operation.delete': 'Выдаленне',
  /** A document the mutations touch without changing its content */
  'vision.mutate.operation.none': 'Без змен',
  /** A document the mutations change */
  'vision.mutate.operation.update': 'Абнаўленне',
  /** Button running the mutations as a dry run */
  'vision.mutate.preview': 'Пробны запуск',
  /** Heading of the error shown when the dry run failed */
  'vision.mutate.preview-failed': 'Пробны запуск не ўдаўся',
  /** Heading of the dry run's outcome */
  'vision.mutate.preview-heading': 'Пробны запуск',
  /** Shown over a dry run made for other mutations, another dataset or other options */
  'vision.mutate.stale':
    'Мутацыі, dataset або параметры змяніліся пасля гэтага пробнага запуску. Запусціце яго яшчэ раз, каб ужыць іх.',
  /** How many documents the dry run changes and leaves as they are */
  'vision.mutate.summary': 'Зменена: {{changed}} · Без змен: {{unchanged}}',
  /** In the Response panel: whether a cache answered the query */
  'vision.network.cache': 'Кэш',
  /** The API CDN answered from its cache */
  'vision.network.cache.hit': 'Трапленне',
  /** Under the details of a CDN cache hit */
  'vision.network.cache.hit-explained':
    'CDN адказала закэшаваным адказам з месца паблізу ад вас; запыт не дайшоў да API.',
  /** The API CDN answered with a response this session had not seen */
  'vision.network.cache.miss': 'Промах, наколькі можна меркаваць у гэтым сеансе',
  /** The API answered, which caches nothing */
  'vision.network.cache.none': 'Няма, API адказвае на кожны запыт свежым змесцівам',
  /** In the Response panel: the round trip, from sending the query to the end of the response */
  'vision.network.end-to-end-time': 'Агульны час',
  /** In the Response panel: the endpoint that answered */
  'vision.network.endpoint': 'Адказ ад',
  /** The live API answered */
  'vision.network.endpoint.api': 'API',
  /** The API CDN answered */
  'vision.network.endpoint.cdn': 'API CDN',
  /** In the Response panel: the time the query took on the server */
  'vision.network.execution-time': 'Час выканання',
  /** In the Response panel: the HTTP method the query was sent with */
  'vision.network.method': 'Метад',
  /** The query and its params went in the URL */
  'vision.network.method.get': 'GET, запыт і параметры ў URL',
  /** The query and its params went in the request body */
  'vision.network.method.post': 'POST, запыт і параметры ў целе JSON',
  /** Under the method of a POST request: why the query was not sent in the URL */
  'vision.network.method.post-explained':
    'Запыт і params займаюць {{size}} сімвалаў у выглядзе параметраў пошуку; пачынаючы з {{limit}}, @sanity/client адпраўляе іх як JSON-цела, бо API абмяжоўвае даўжыню URL. Опцыі застаюцца ў URL.',
  /** In the Response panel: the region the query ran in */
  'vision.network.region': 'Запыт выкананы ў',
  /** The response did not say where the query ran */
  'vision.network.region.unknown': 'Не паведамляецца',
  /**
   * In the Response panel: the round trip and the time on the server
   * @deprecated no longer in use
   */
  'vision.network.timing': 'Час',
  /** In the Response panel: the trace of the request, for Sanity support */
  'vision.network.trace': 'ID трасіроўкі',
  /** Tooltip next to the endpoint in the Response panel while queries go to the API */
  'vision.network.use-cdn-hint':
    'Уключыце «Выкарыстоўваць API CDN» у опцыях, каб адпраўляць запыты праз CDN.',
  /** Names the info button that shows how to send queries through the API CDN */
  'vision.network.use-cdn-hint.label': 'Пра API CDN',
  /** Label of the browser's marker on the Response panel's globe, placed from its time zone */
  'vision.network.you': 'Вы',
  /** Heading of the API version list's dated versions, below its Today option */
  'vision.options.api-version.dated': 'Версіі з датамі',
  /** Under vX in the API version list */
  'vision.options.api-version.experimental': 'Эксперыментальная',
  /** Under v1 in the API version list */
  'vision.options.api-version.legacy': 'Састарэлая, не рэкамендуецца',
  /** Under the first option of the API version list, which is today's date */
  'vision.options.api-version.today': 'Сёння',
  /** Under the API version content variants need, in the API version list */
  'vision.options.api-version.variants': 'Патрабуецца для варыянтаў',
  /** The first and default option of the dataset, perspective and variant menus, which follows the workspace and navbar */
  'vision.options.auto': 'Аўта',
  /** What a picker's button shows while Auto is selected; the name is what Auto resolves to */
  'vision.options.auto.button': 'Аўта ({{name}})',
  /** Label of the Options field that holds the API CDN switch */
  'vision.options.caching-label': 'Кэшаванне',
  /** Under the dataset menu's Auto option: the workspace's dataset, which it follows */
  'vision.options.dataset.auto.subtitle': 'Dataset працоўнай прасторы: {{dataset}}',
  /** Shown in the dataset menu when the search matches no dataset */
  'vision.options.dataset.no-matches': 'Няма адпаведных dataset',
  /** Heading of the dataset menu's datasets no workspace of this project uses */
  'vision.options.dataset.other-datasets': 'Іншыя dataset',
  /** Placeholder of the search field at the top of the dataset menu */
  'vision.options.dataset.search-placeholder': 'Пошук dataset',
  /** Heading of the dataset menu's datasets the other workspaces of this project use */
  'vision.options.dataset.workspace-datasets': 'Dataset працоўных прастор',
  /** Label for the "Include content source map" switch */
  'vision.options.include-source-map': 'Уключаць content source map',
  /** Description for the "Include content source map" switch, in its info tooltip */
  'vision.options.include-source-map.description':
    'Дадае ў адказ resultSourceMap, які паказваецца на ўкладцы Content Source Map.',
  /** Under the perspective menu's Auto option; the name is the navbar's perspective */
  'vision.options.perspective.auto.subtitle': 'Паводле studio: {{name}}',
  /** Under the perspective menu's API default option while the API version does not parse */
  'vision.options.perspective.default.subtitle': 'Тое, што версія API выкарыстоўвае па змаўчанні',
  /**
   * Under the perspective menu's API default option: the perspective the API applies to a query
   * without one, for the selected API version
   */
  'vision.options.perspective.default.subtitle-for-version':
    'Па змаўчанні {{perspective}} у версіі API {{apiVersion}}',
  /** Names the help button beside the perspective menu, which explains perspectives */
  'vision.options.perspective.help': 'Пра perspectives',
  /** Heading of the perspective menu's group of perspectives only Vision offers */
  'vision.options.perspective.more': 'Іншыя perspectives',
  /** Shown in the perspective menu when the search matches no perspective */
  'vision.options.perspective.no-matches': 'Няма адпаведных perspectives',
  /**
   * Notice in Options while the API version is too old for any perspective, so queries go out
   * without one. The perspective is named as the perspective select names it; the required
   * version is the first one that takes perspectives.
   */
  'vision.options.perspective.not-sent':
    'Perspective {{perspective}} не адпраўляецца: версія API {{apiVersion}} не падтрымлівае perspectives, таму запыты выконваюцца без яе. Каб ужыць яе, выкарыстоўвайце {{requiredApiVersion}} або навейшую.',
  /**
   * Notice in Options while the API version is too old for release perspectives (a pinned
   * release, scheduled drafts), so queries go out without a perspective. The required version is
   * the first one that takes releases in a perspective.
   */
  'vision.options.perspective.not-sent-release':
    'Perspective {{perspective}} не адпраўляецца: версія API {{apiVersion}} не падтрымлівае perspectives рэлізаў, таму запыты выконваюцца без яе. Каб ужыць яе, выкарыстоўвайце {{requiredApiVersion}} або навейшую.',
  /** Under the perspective menu's raw option */
  'vision.options.perspective.raw.subtitle':
    'Усе дакументы ў захаваным выглядзе, уключна з чарнавікамі і версіямі',
  /** Placeholder of the search field at the top of the perspective menu */
  'vision.options.perspective.search-placeholder': 'Пошук perspectives',
  /** Label of the switch that sends queries to the API CDN */
  'vision.options.use-cdn': 'Выкарыстоўваць API CDN',
  /** Note in the API CDN switch's info tooltip while the studio signs in with a cookie */
  'vision.options.use-cdn.anonymous':
    'Гэтая studio выконвае ваш уваход праз cookie, якую API CDN ніколі не атрымлівае: ён адказвае як ананімнаму наведвальніку і паказвае тое, што даступна ў публічным dataset.',
  /**
   * Why the API CDN is asked for but not used: the perspective is the one the perspective
   * select shows, such as "Global (drafts)"
   */
  'vision.options.use-cdn.blocked':
    'API CDN не аддае чарнавікі і рэлізы, таму запыты з perspective {{perspective}} ідуць у API. З published або raw яны ідуць праз CDN.',
  /** Heading of the notice shown while the perspective keeps queries off the API CDN */
  'vision.options.use-cdn.blocked.title': 'Запыты ідуць у API, а не ў CDN',
  /** Description of the API CDN switch, in its info tooltip */
  'vision.options.use-cdn.description':
    'Адпраўляе запыт у API CDN, як useCdn: true у @sanity/client, з perspectives published і raw: чарнавікі і рэлізы заўсёды ідуць у API. Яго адказы кэшуюцца да адной хвіліны; панэль адказу паказвае, калі адказ атрыманы з кэшу.',
  /** The short line under the API CDN switch; the rest is in its tooltip */
  'vision.options.use-cdn.summary': 'Кэшаваныя адказы для published і raw',
  /** Button in the API CDN notice switching the tab to the published perspective */
  'vision.options.use-cdn.use-published': 'Выкарыстаць perspective published',
  /** Label of the variant field */
  'vision.options.variant-label': 'Варыянт',
  /** Under the variant menu's Auto option; the name is the navbar's variant */
  'vision.options.variant.auto.subtitle': 'Паводле studio: {{name}}',
  /** Under the variant menu's Auto option while the navbar has no variant selected */
  'vision.options.variant.auto.subtitle-none': 'Паводле studio, дзе варыянт не выбраны',
  /** Variant option sending no variant */
  'vision.options.variant.none': 'Няма',
  /** Under the variant menu's None option */
  'vision.options.variant.none.subtitle': 'Запыты без варыянта',
  /**
   * Accessible name of the chip in the request column's action bar while the tab queries another
   * dataset than the workspace; the chip shows a database icon and the dataset name
   */
  'vision.overrides.dataset.button': 'Dataset {{dataset}}',
  /** Tooltip of the dataset override chip */
  'vision.overrides.dataset.tooltip':
    'Dataset {{dataset}} адрозніваецца ад dataset працоўнай прасторы {{workspaceDataset}}. Выберыце, каб змяніць яго ў параметрах.',
  /**
   * Accessible name of the chip in the request column's action bar while the tab's perspective
   * differs from the navbar's; the chip shows the perspective menu's icon and the perspective name
   */
  'vision.overrides.perspective.button': 'Perspective {{perspective}}',
  /** Tooltip of the perspective override chip; both names as the perspective select shows them */
  'vision.overrides.perspective.tooltip':
    'Perspective {{perspective}} адрозніваецца ад глабальнай perspective {{globalPerspective}}. Выберыце, каб змяніць яе ў параметрах.',
  /** Chip in the request column's action bar while the tab sends no variant but the navbar has one */
  'vision.overrides.variant.button': 'Без варыянта',
  /** Tooltip of the variant override chip */
  'vision.overrides.variant.tooltip':
    'Запыты не перадаюць варыянт, і гэта адрозніваецца ад глабальнага варыянта {{variant}}. Выберыце, каб змяніць гэта ў параметрах.',
  /** Accessible label for collapsing a bottom panel */
  'vision.panel.collapse': 'Згарнуць панэль',
  /** Label of the Delta tab in the response panel, which tests the query in delta mode */
  'vision.panel.delta': 'Дэльта',
  /** Accessible label for expanding a bottom panel */
  'vision.panel.expand': 'Разгарнуць панэль',
  /** Label of the "Explain" tab in the response panel: the query plan and an explanation */
  'vision.panel.explain': 'Тлумачэнне',
  /** Label of the Functions tab in the request panel */
  'vision.panel.functions': 'Функцыі',
  /** Label of the "History" tab in the response panel */
  'vision.panel.history': 'Гісторыя',
  /** Label of the "Lint" tab in the request panel, listing the query's lint findings */
  'vision.panel.lint': 'Лінт',
  /** Label of the Lint tab when the query has findings. `count` is how many */
  'vision.panel.lint-count': 'Лінт ({{count}})',
  /** Label of the Mutate tab in the response panel, which runs and applies mutations */
  'vision.panel.mutate': 'Мутацыі',
  /** Label of the "Options" panel in the request column */
  'vision.panel.options': 'Параметры',
  /** Label of the "Response" tab in the response panel */
  'vision.panel.response': 'Адказ',
  /** Label of the "Content Source Map" tab in the response panel */
  'vision.panel.source-map': 'Content Source Map',
  /** Button adding an item to a list param in the params form */
  'vision.params-form.add-item': 'Дадаць элемент',
  /** Placeholder of a params form field that takes any JSON value */
  'vision.params-form.any-placeholder': 'Любое значэнне JSON; іншы тэкст перадаецца як радок',
  /** Accessible label of the button setting a param the query treats as optional to null */
  'vision.params-form.clear': 'Задаць для ${{name}} значэнне null',
  /** Accessible label of the info icon showing a params form field's type and usages */
  'vision.params-form.details': 'Пра ${{name}}',
  /** Shown in the params form when the query uses no params */
  'vision.params-form.empty': 'У запыце няма параметраў. Кожны $name у ім атрымае тут сваё поле.',
  /** Shown in the params form while the params JSON cannot be parsed */
  'vision.params-form.invalid-json':
    "Параметры не з'яўляюцца карэктным JSON. Выпраўце іх у прадстаўленні JSON, каб рэдагаваць тут.",
  /** A boolean param's value is not true or false; it is sent anyway */
  'vision.params-form.invalid.boolean': 'Не true і не false; перададзена як {{value}}',
  /** A document type param's value is not a document type of the workspace; it is sent anyway */
  'vision.params-form.invalid.document-type':
    'Такога тыпу дакумента няма ў гэтай працоўнай прасторы; усё роўна перададзена',
  /** A whole number param (a slice bound, a count, a field of whole numbers) holds a fraction */
  'vision.params-form.invalid.integer': 'Не цэлы лік; усё роўна перададзена',
  /** A list param's value is not a list; it is sent anyway */
  'vision.params-form.invalid.list': 'Не спіс; перададзена як {{value}}',
  /** A number param's value is above the largest value the query or the schema takes */
  'vision.params-form.invalid.max': 'Больш за {{max}}; усё роўна перададзена',
  /** A number param's value is below the smallest value the query or the schema takes */
  'vision.params-form.invalid.min': 'Менш за {{min}}; усё роўна перададзена',
  /** A number param's value is not a number; it is sent anyway */
  'vision.params-form.invalid.number': 'Не лік; адпраўлена як тэкст',
  /** A param's value is not one of the values the schema allows; it is sent anyway */
  'vision.params-form.invalid.option': 'Не адпавядае вядомым значэнням; усё роўна адпраўлена',
  /** A text param's value is not text; it is sent anyway */
  'vision.params-form.invalid.string': 'Не тэкст; адпраўлена як {{value}}',
  /** Accessible label of an item input of a list param in the params form */
  'vision.params-form.item-label': '${{name}}, элемент {{index}}',
  /** Placeholder of an item input of a list param in the params form */
  'vision.params-form.item-placeholder': 'Элемент',
  /**
   * Shown under a list param in the Form view when it has more items than the form renders.
   * Switch to the JSON view to edit the rest.
   */
  'vision.params-form.list-truncated':
    'Паказаны першыя {{shown}} з {{count}} элементаў. Пераключыцеся на JSON, каб рэдагаваць астатнія.',
  /** Shown in the params form when the workspace schema could not be read */
  'vision.params-form.no-schema':
    'Тыпы вызначаны толькі з запыту: не ўдалося прачытаць схему працоўнай прасторы.',
  /** Shown in the params form while the params JSON is valid but not an object, such as a list; fields would replace it */
  'vision.params-form.not-an-object':
    "Параметры не з'яўляюцца аб'ектам JSON, таму адпраўляюцца як {}. Змяніце іх на аб'ект у праглядзе JSON, каб рэдагаваць іх тут.",
  /** Placeholder of a params form field without a value, and the state of an unset boolean */
  'vision.params-form.not-set': 'Не зададзена',
  /** Placeholder of a params form field whose param is null; typing sends text instead */
  'vision.params-form.null': 'null',
  /** Accessible label of the preview of an object param, which opens a dialog to edit its keys */
  'vision.params-form.object.edit': 'Рэдагаваць {{name}}',
  /** In the dialog of an object param whose keys are neither read by the query nor set */
  'vision.params-form.object.empty':
    'Запыт не чытае ніводнага ключа гэтага параметра. Дадайце ключы праз JSON параметраў.',
  /** Button removing a param the query does not use from the params */
  'vision.params-form.remove': 'Выдаліць',
  /** Button removing every param the query does not use from the params */
  'vision.params-form.remove-all': 'Выдаліць усе',
  /** Accessible label of the button removing an item from a list param */
  'vision.params-form.remove-item': 'Выдаліць элемент',
  /** Tooltip of the alert icon of a params form field whose param has no value */
  'vision.params-form.required': 'Запыт не выканаецца, пакуль гэты параметр не мае значэння',
  /** Shown in the params form when the query does not parse */
  'vision.params-form.syntax-error':
    'Не ўдаецца разабраць запыт, таму яго параметры пералічаны без тыпаў.',
  /** In the details tooltip of a params form field: the type of value the query expects */
  'vision.params-form.type-detail': 'тып: {{type}}',
  /** Type hint of a params form field: any JSON value */
  'vision.params-form.type.any': 'любое значэнне JSON',
  /** Type hint of a params form field: true or false */
  'vision.params-form.type.boolean': 'true або false',
  /** Type hint of a params form field: an ISO 8601 date and time */
  'vision.params-form.type.datetime': 'дата і час (ISO 8601)',
  /** Type hint of a params form field: a document ID */
  'vision.params-form.type.document-id': 'ID дакумента',
  /** Type hint of a params form field: one of the workspace's document types */
  'vision.params-form.type.document-type': 'тып дакумента',
  /** Type hint of a params form field: a whole number */
  'vision.params-form.type.integer': 'цэлы лік',
  /** Type hint of a params form field: a list of values */
  'vision.params-form.type.list': 'спіс, кожны элемент: {{type}}',
  /** Type hint of a params form field: a number with a largest value */
  'vision.params-form.type.max': '{{type}}, не больш за {{max}}',
  /** Type hint of a params form field: a number with a smallest value */
  'vision.params-form.type.min': '{{type}}, не менш за {{min}}',
  /** Type hint of a params form field: a number */
  'vision.params-form.type.number': 'лік',
  /** Type hint of a params form field: an object whose keys the query reads */
  'vision.params-form.type.object': 'аб’ект',
  /** Type hint of a params form field: one of the values the schema allows */
  'vision.params-form.type.options': '{{type}}, адно з магчымых значэнняў (усяго: {{count}})',
  /** Type hint of a params form field: a number between a smallest and a largest value */
  'vision.params-form.type.range': '{{type}}, ад {{min}} да {{max}}',
  /** Type hint of a params form field: text */
  'vision.params-form.type.string': 'тэкст',
  /** Accessible label of the info icon by the unused params heading, about where types come from */
  'vision.params-form.types-details': 'Пра тыпы параметраў',
  /** Heading of the params the query does not use, listed in the params form */
  'vision.params-form.unused': 'Не выкарыстоўваюцца ў запыце',
  /** Before the expressions that use a param, in the params form */
  'vision.params-form.used-in': 'Выкарыстоўваецца ў',
  /** Accessible label of the `…` menu next to the params view tabs */
  'vision.params.actions': 'Дзеянні з параметрамі',
  /** Accessible label of the button next to the params view tabs that copies the params */
  'vision.params.copy': 'Скапіяваць параметры',
  /** Accessible name of the params JSON editor */
  'vision.params.editor': 'Параметры запыту, JSON',
  /** Menu item in the params `…` menu exporting TypeScript types for the params */
  'vision.params.export-typescript': 'Экспартаваць TypeScript…',
  /** Tooltip of the params export menu items when the query uses no params */
  'vision.params.export-unavailable': 'У запыце няма параметраў, для якіх можна экспартаваць тыпы',
  /** Menu item in the params `…` menu exporting a Zod schema for the params */
  'vision.params.export-zod': 'Экспартаваць Zod…',
  /** Note at the top of the dialog exporting types for the params */
  'vision.params.export.source':
    'Выведзены з таго, як запыт выкарыстоўвае кожны параметр, з улікам схемы працоўнай прасторы – гэтак жа, як іх тыпізуе форма параметраў.',
  /** Shown in the params export dialog when the workspace schema could not be read */
  'vision.params.export.source-no-schema':
    'Выведзены з таго, як запыт выкарыстоўвае кожны параметр. Не ўдалося прачытаць схему працоўнай прасторы, таму параметры, якія параўноўваюцца з палямі, тыпізаваны толькі настолькі, наколькі гэта вынікае з запыту.',
  /** Caution in the params export dialog when the query does not parse */
  'vision.params.export.syntax-error':
    'Не ўдаецца разабраць запыт, таму, пакуль гэта не выпраўлена, яго параметры маюць тып unknown.',
  /** Title of the dialog exporting TypeScript types for the params */
  'vision.params.export.title-typescript': 'Экспарт параметраў у TypeScript',
  /** Title of the dialog exporting a Zod schema for the params */
  'vision.params.export.title-zod': 'Экспарт параметраў у Zod',
  /** Accessible label of the button next to the params view menu that reformats the params JSON */
  'vision.params.format': 'Фарматаваць параметры',
  /** Accessible label of the params view dropdown, with the view it shows such as JSON */
  'vision.params.view.button': 'Рэдагаваць параметры як: {{view}}',
  /** Menu item editing the params as a form inferred from the query */
  'vision.params.view.form': 'Форма',
  /** Menu item editing the params as JSON */
  'vision.params.view.json': 'JSON',
  /** Accessible label of the menu switching how the params are edited */
  'vision.params.view.label': 'Рэдагаваць параметры як',
  /** Toast shown after a query URL was pasted and loaded into the tab */
  'vision.paste.parsed': 'Запыт загружаны з устаўленага URL',
  /** Toast shown after a curl command for a query was pasted and loaded into the tab */
  'vision.paste.parsed-curl': 'Запыт загружаны з устаўленай каманды cURL',
  /** Toast shown when a pasted URL used a content variant the tab does not send */
  'vision.paste.unavailable-variant':
    'Ва ўстаўленым URL выкарыстоўваўся варыянт «{{variant}}»; выберыце яго на панэлі навігацыі, каб выканаць запыт з ім.',
  /** Toast shown when the dataset of a pasted URL is not available here */
  'vision.paste.unknown-dataset':
    'Dataset «{{dataset}}» з устаўленага URL тут недаступны, застаецца бягучы.',
  /** Toast shown when the perspective of a pasted URL cannot be used */
  'vision.paste.unsupported-perspective':
    'Perspective з устаўленага URL тут не падтрымліваецца, застаецца бягучая.',
  /** Toast shown when a pasted URL used a content variant, but this workspace has variants switched off */
  'vision.paste.variants-disabled':
    'Ва ўстаўленым URL выкарыстоўваўся варыянт «{{variant}}»; у гэтай працоўнай прасторы варыянты адключаны, таму запыт выконваецца без яго.',
  /** Accessible label for the query actions menu */
  'vision.query.actions': 'Дзеянні з запытам',
  /** Tooltip when automatic refetching is not available for the API version */
  'vision.query.auto-refetch.unsupported':
    'Для аўтаматычнага паўторнага атрымання даных патрэбна версія API v2021-03-25 або навейшая.',
  /** Accessible label of the button in the query editor's corner that copies the query */
  'vision.query.copy': 'Скапіяваць запыт',
  /** Accessible name of the query editor */
  'vision.query.editor': 'Запыт GROQ',
  /** Menu item opening the export query dialog */
  'vision.query.export': 'Экспартаваць запыт…',
  /** Accessible label of the button in the query editor's corner that reformats the query */
  'vision.query.format': 'Фарматаваць запыт',
  /** Toast shown when the query could not be reformatted */
  'vision.query.prettify.failed': 'Не ўдалося адфарматаваць запыт',
  /** The Fetch button while a fetch is running, stopping it; paired with Stop live */
  'vision.query.stop': 'Спыніць',
  /** Tooltip and accessible label of the Stop button, which stops the running fetch only */
  'vision.query.stop.description': 'Спыніць атрыманне даных',
  /**
   * Button next to Fetch in the classic tool that switches to the redesigned one
   * @deprecated no longer in use
   */
  'vision.redesign.try': 'Паспрабаваць новы дызайн',
  /**
   * Tooltip of the button next to Fetch in the classic tool that switches to the redesign
   * @deprecated no longer in use
   */
  'vision.redesign.try.description':
    'Пераключыцца на абноўлены Vision (бэта-версія). Вярнуцца можна ў любы момант праз яго бакавую панэль.',
  /** Empty state of the response panel before anything was fetched */
  'vision.response.empty': 'Пакуль нічога не атрымана',
  /** Label for the payload size in the response tab */
  'vision.response.payload-size': 'Памер даных',
  /** Label for the sync tags in the response tab */
  'vision.response.sync-tags': 'Тэгі сінхранізацыі',
  /** Shown when the response carried no sync tags */
  'vision.response.sync-tags.none': 'У адказе няма тэгаў сінхранізацыі',
  /** Tooltip of a sync tag that stands for the whole of another dataset, read through a cross-dataset reference */
  'vision.response.sync-tags.other-dataset':
    'Гэты тэг ахоплівае ўвесь dataset «{{dataset}}», даныя з якога чытаюцца праз спасылку паміж dataset. Пры выкарыстанні Sanity Live або атрымання даных у рэжыме live любая змена ў гэтым dataset выклікае паўторнае атрыманне даных.',
  /** Under the sync tags when some of them stand for nothing the lookup could find */
  'vision.response.sync-tags.partly-resolved':
    'Не ўдалося распазнаць тэгі сінхранізацыі: {{count}} з {{total}}. Яны паказаны ў тым выглядзе, у якім атрыманы.',
  /** Under the sync tags when looking up what they stand for failed */
  'vision.response.sync-tags.resolve-failed':
    'Не ўдалося распазнаць тэгі сінхранізацыі: {{message}}',
  /** Under the sync tags while the lookup of what they stand for is running */
  'vision.response.sync-tags.resolving': 'Вызначэнне тэгаў сінхранізацыі…',
  /** Tooltip of the Sync tags label while it shows what the tags stand for */
  'vision.response.sync-tags.show-raw': 'Паказаць тэгі сінхранізацыі ў зыходным выглядзе',
  /** Tooltip of the Sync tags label while it shows the tags as they came */
  'vision.response.sync-tags.show-resolved': 'Паказаць, што абазначаюць тэгі сінхранізацыі',
  /** Tooltip of a sync tag the lookup could not resolve */
  'vision.response.sync-tags.unresolved':
    'Не вызначана: ніводзін тып, slug, дакумент або dataset, які запыт параўноўвае ці чытае, не адпавядаў гэтаму тэгу ў межах ліміту праверак пры пошуку ({{budget}}).',
  /** Tooltip of the sync tag that stands for the whole dataset, the `*` or `ALL` tag */
  'vision.response.sync-tags.wildcard':
    'Гэты тэг ахоплівае ўвесь dataset. Пры выкарыстанні Sanity Live або live fetch любая змена ў dataset выклікае паўторную загрузку.',
  /** Under the query URL when the request went out as a POST body rather than that URL */
  'vision.response.url.sent-as-post':
    'Адпраўлена ў целе POST-запыту: запыт і параметры занадта доўгія для URL, таму @sanity/client адправіў іх як JSON. Калі ўставіць гэты URL у Vision, запыт усё роўна загрузіцца.',
  /** Toast shown after the whole result was copied from the result tree or graph */
  'vision.result.copied': 'Вынік скапіяваны ў буфер абмену',
  /** Toast shown after a value in the result was copied, with its path such as [0].author.name */
  'vision.result.copied-value': 'Скапіявана: {{path}}',
  /**
   * Button in the result's action bar copying the result as JSON
   * @deprecated no longer in use
   */
  'vision.result.copy': 'Капіяваць вынік',
  /** Button next to each property in the result tree, copying its value */
  'vision.result.copy-value': 'Капіяваць значэнне',
  /** Toast confirming the document list copied a document's ID */
  'vision.result.documents.copied-id': 'Скапіявана: {{id}}',
  /** Button on a row of the document list copying the document's ID */
  'vision.result.documents.copy-id': 'Капіяваць ID',
  /** Empty state of a document list whose result lists no documents */
  'vision.result.documents.empty': 'У выніку няма дакументаў',
  /** Button in the document list that has Agent Actions change the query for the list to show it */
  'vision.result.documents.fit': 'Абнавіць запыт з дапамогай ШІ',
  /** Shown beside the button over a list whose rows lack attributes the list shows, which it names */
  'vision.result.documents.fit.description':
    'У гэтых радках няма {{fields}}. Agent Actions можа дадаць іх у запыт, захаваўшы яго фільтр і каментарыі; кожная спроба выкарыстоўвае адзін крэдыт ШІ.',
  /** Shown under the expected shape when the result is not a document list */
  'vision.result.documents.fit.description-invalid':
    'Agent Actions можа змяніць запыт так, каб ён выводзіў спіс дакументаў, захаваўшы яго фільтр і каментарыі; кожная спроба выкарыстоўвае адзін крэдыт ШІ.',
  /** Shown when the query could not be changed for the document list, above the reason */
  'vision.result.documents.fit.failed': 'Не ўдалося абнавіць запыт',
  /** Shown while the first attempt at the query for the document list is written */
  'vision.result.documents.fit.progress': 'Абнаўленне запыту для спіса…',
  /** Shown when some items of the result have no _id, with how many and how many items there are */
  'vision.result.documents.invalid.missing-id':
    'Элементы без _id: {{count}} з {{total}}, таму ў раздзеле «Дакументы» нельга паказаць іх спісам. Поле _id абавязковае. _type, title, subtitle і media неабавязковыя. Чаканая структура:',
  /** Shown when the result is not an array, so Documents cannot list it */
  'vision.result.documents.invalid.not-array':
    "Гэты вынік не з'яўляецца масівам, таму ў раздзеле «Дакументы» нельга паказаць яго спісам. Поле _id абавязковае. _type, title, subtitle і media неабавязковыя. Чаканая структура:",
  /** Button on a row of the document list opening the document in a new browser tab */
  'vision.result.documents.open-new-tab': 'Адкрыць у новай укладцы',
  /** Tooltip and accessible label of the button after an `_id` or `_ref` in the result tree, opening that document */
  'vision.result.edit-document': 'Рэдагаваць дакумент',
  /** Accessible name of the read-only editor showing the result as JSON */
  'vision.result.editor': 'Вынік, JSON',
  /** Empty state of the result view */
  'vision.result.empty': 'Выканайце запыт, каб убачыць тут яго вынік',
  /** Menu item saving the result as a CSV file */
  'vision.result.export-csv': 'Захаваць як CSV…',
  /** Menu item saving the result as a JSON file */
  'vision.result.export-json': 'Захаваць як JSON…',
  /** Menu item opening the TypeScript export dialog */
  'vision.result.export-typescript': 'Экспартаваць TypeScript…',
  /** Menu item opening the Zod export dialog */
  'vision.result.export-zod': 'Экспартаваць Zod…',
  /** Button on a graph node hiding the objects and arrays it holds */
  'vision.result.graph.collapse': 'Схаваць змесціва',
  /** Button on a collapsed graph node showing the objects and arrays it holds again */
  'vision.result.graph.expand': "Паказаць укладзеныя аб'екты і масівы ({{count}})",
  /** Button fitting the whole graph in view */
  'vision.result.graph.fit': 'Упісаць у акно',
  /** Accessible label of the graph, saying how to move around in it */
  'vision.result.graph.label':
    'Граф выніку: перацягвайце, каб перамяшчацца, пракручвайце, каб маштабаваць; калі граф у фокусе, клавішы са стрэлкамі перамяшчаюць, + і - маштабуюць, 0 упісвае ў акно',
  /** Ends the note on a graph that leaves part of this result out */
  'vision.result.graph.left-out-hint': 'У прадстаўленнях «Дрэва» і JSON паказана ўсё.',
  /** The last row of a graph node with more entries than it lists */
  'vision.result.graph.more': '… яшчэ {{count}}',
  /** Note on a graph of a result with more objects and arrays than it draws */
  'vision.result.graph.node-limit':
    "Колькасць намаляваных аб'ектаў і масіваў абмежавана: паказаны толькі першыя {{nodes}}.",
  /**
   * Note on a graph whose objects or arrays have more entries than it lists; the nodes are the
   * ones in this result, each with its number of entries
   */
  'vision.result.graph.partial':
    'Паказаны толькі першыя запісы (не больш за {{rows}}) для: {{nodes}}.',
  /** After the objects and arrays the note names, how many more list only their first entries */
  'vision.result.graph.partial.more': 'і яшчэ {{count}}',
  /** An object or array in the note, with how many entries it has (always more than listed) */
  'vision.result.graph.partial.node': '{{name}} (запісаў: {{entries}})',
  /** Title of the graph node of the result itself */
  'vision.result.graph.root': 'вынік',
  /** Button zooming into the graph */
  'vision.result.graph.zoom-in': 'Павялічыць',
  /** Button zooming out of the graph */
  'vision.result.graph.zoom-out': 'Паменшыць',
  /** Tooltip and accessible label of the result header's menu of export and save options */
  'vision.result.more-actions': 'Іншыя дзеянні',
  /** Accessible label of the result view dropdown, with the view it shows such as JSON */
  'vision.result.view.button': 'Прадстаўленне выніку: {{view}}',
  /** View listing a result shaped `*[]{_id, _type, title?, subtitle?, media?}` as document previews */
  'vision.result.view.documents': 'Дакументы',
  /** View showing the result as a graph of its objects and arrays */
  'vision.result.view.graph': 'Граф',
  /** View showing the result as indented JSON text, to select and copy from */
  'vision.result.view.json': 'JSON',
  /** Accessible label of the menu that switches how the result shows */
  'vision.result.view.label': 'Прадстаўленне выніку',
  /** View showing the result as a tree to browse */
  'vision.result.view.tree': 'Дрэва',
  /** Empty state of the Shared tabs and Restore tabs drawers when the search matches nothing */
  'vision.saved.empty-search': 'Няма ўкладак, якія адпавядаюць вашаму пошуку',
  /** Toast shown when a shared link names an API version that does not exist */
  'vision.saved.link-invalid-api-version':
    "Не ўдалося адкрыць гэту абагуленую спасылку: «{{apiVersion}}» не з'яўляецца сапраўднай версіяй API.",
  /** Toast shown when a shared link has a parameter whose value is not valid JSON */
  'vision.saved.link-invalid-params':
    "Не ўдалося адкрыць гэту абагуленую спасылку: значэнне параметра «{{param}}» не з'яўляецца сапраўдным JSON.",
  /** Toast shown when a shared link carries no query */
  'vision.saved.link-missing-query':
    'Не ўдалося адкрыць гэту абагуленую спасылку: у ёй няма запыту.',
  /** Toast shown when a shared link is not the URL of a Content Lake query */
  'vision.saved.link-not-a-query-url':
    'Не ўдалося адкрыць гэту абагуленую спасылку: гэта не URL запыту.',
  /** Menu item loading a shared tab into the active tab */
  'vision.saved.load-in-current-tab': 'Загрузіць у бягучую ўкладку',
  /** Menu item opening a shared tab in a new tab */
  'vision.saved.open-in-new-tab': 'Адкрыць у новай укладцы',
  /** Toast shown when saved queries were opened as tabs, which happens once in each browser */
  'vision.saved.opened-as-tabs': 'Захаваныя запыты, адкрытыя ва ўкладках: {{count}}',
  /** Menu item renaming a shared tab */
  'vision.saved.rename': 'Перайменаваць',
  /** Toast shown when an opened shared tab used a content variant the tab does not send */
  'vision.saved.unavailable-variant':
    'Гэта абагуленая ўкладка выкарыстоўвала варыянт «{{variant}}»; выберыце яго на панэлі навігацыі, каб выканаць запыт з ім.',
  /** Toast shown when an opened shared tab names a dataset that is not available here */
  'vision.saved.unknown-dataset':
    'Dataset «{{dataset}}» гэтай абагуленай укладкі тут недаступны, застаецца бягучы.',
  /** Toast shown when an opened shared tab used a content variant, but this workspace has variants switched off */
  'vision.saved.variants-disabled':
    'Гэта абагуленая ўкладка выкарыстоўвала варыянт «{{variant}}»; у гэтай працоўнай прасторы варыянты выключаны, таму запыт выконваецца без яго.',
  /** Completion detail of a document type name without a title, in `_type == "…"` */
  'vision.schema.editor.document-type': 'Тып дакумента',
  /** Under a field's type in its completion info and hover: the schema types that declare it */
  'vision.schema.editor.field-of': 'Поле тыпаў: {{types}}',
  /** Link at the end of an operator's hover documentation in the query editor */
  'vision.schema.editor.operator-reference': 'Даведнік аператараў GROQ',
  /** Under a param's type in its hover, when the params give it no value yet */
  'vision.schema.editor.param-not-set':
    'У параметрах пакуль няма значэння; тып чакаецца зыходзячы з таго, як запыт яго выкарыстоўвае',
  /** Under a param's type in its hover: the type is its value in the params */
  'vision.schema.editor.param-value': 'Яго значэнне ў параметрах',
  /** Completion detail of the fields every document or reference has (`_id`, `_ref`) */
  'vision.schema.editor.system-field': 'Сістэмнае поле',
  /** Explains the settings that switch Vision's AI features off */
  'vision.settings.ai.description':
    'Гэтыя функцыі пішуць з дапамогай Sanity Agent Actions і выкарыстоўваюць AI-крэдыты вашай арганізацыі. Выключыце тыя, што вам не патрэбныя; выбар захоўваецца ў гэтым браўзеры.',
  /** Switch in the settings for editing queries with Agent Actions */
  'vision.settings.ai.edit-query': 'Рэдагаванне запытаў',
  /** Description of the switch for editing queries with Agent Actions */
  'vision.settings.ai.edit-query.description': '«Рэдагаваць» змяняе запыт паводле вашага апісання.',
  /** Switch in the settings that turns every AI feature on or off */
  'vision.settings.ai.enabled': 'Выкарыстоўваць функцыі AI',
  /** Switch in the settings for explaining queries with Agent Actions */
  'vision.settings.ai.explain-query': 'Тлумачэнне запытаў',
  /** Description of the switch for explaining queries with Agent Actions */
  'vision.settings.ai.explain-query.description':
    '«Растлумачце мне гэта» на панэлі «Explain». План запыту застаецца даступным.',
  /** Switch in the settings for fixing lint problems with Agent Actions */
  'vision.settings.ai.fix-lint': 'Выпраўленне праблем lint',
  /** Description of the switch for fixing lint problems with Agent Actions */
  'vision.settings.ai.fix-lint.description':
    '«Выправіць з AI» на панэлі «Lint» выпраўляе праблемы, знойдзеныя лінтарам.',
  /** Switch in the settings for generating mutations with Agent Actions */
  'vision.settings.ai.generate-mutations': 'Генераванне мутацый',
  /** Description of the switch for generating mutations with Agent Actions */
  'vision.settings.ai.generate-mutations.description':
    '«Згенераваць» на панэлі «Mutate» стварае мутацыі паводле апісання.',
  /** Switch in the settings for generating queries with Agent Actions */
  'vision.settings.ai.generate-query': 'Генерацыя запытаў',
  /** Description of the switch for generating queries with Agent Actions */
  'vision.settings.ai.generate-query.description': '«Згенераваць» піша запыт паводле апісання.',
  /** Title of the settings that switch Vision's AI features off */
  'vision.settings.ai.title': 'Функцыі ШІ',
  /** Button in the settings dialog that clears the stored state */
  'vision.settings.clear-storage': 'Ачысціць сховішча',
  /** Confirmation button for clearing the storage */
  'vision.settings.clear-storage.confirm': 'Так, ачысціць сховішча',
  /** Explanation of what clearing the storage does */
  'vision.settings.clear-storage.description':
    'Выдаляе бібліятэку функцый і закрытыя ўкладкі, а таксама скідае адкрытыя ўкладкі і гэтыя прадвызначаныя налады ў гэтым браўзеры. Абагуленыя ўкладкі захоўваюцца.',
  /** Toast shown after the storage was cleared */
  'vision.settings.clear-storage.success': 'Сховішча ачышчана',
  /** Explanation at the top of the settings dialog */
  'vision.settings.description':
    'Прадвызначаныя налады для новых укладак. Адкрытыя ўкладкі захоўваюць уласныя параметры.',
  /** Switch in the settings that reformats a prettified query when the query editor is resized */
  'vision.settings.editor.auto-format-on-resize': 'Аўтаматычна фарматаваць GROQ пры змене памеру',
  /** Description of the switch that reformats a prettified query when the query editor is resized */
  'vision.settings.editor.auto-format-on-resize.description':
    'Калі рэдактар запытаў становіцца шырэйшым або вузейшым, запыт, аформлены з дапамогай Prettify, афармляецца нанова пад новую шырыню. Запыты, якія вы адфарматавалі самі, застаюцца без змен.',
  /** Title of the settings section about the query editor */
  'vision.settings.editor.title': 'Рэдактар запытаў',
  /** Explains the settings that pick the snippets of the Export query dialog and their order */
  'vision.settings.export-snippets.description':
    'Фрагменты кода, якія прапануе дыялогавае акно экспарту запыту, у выглядзе ўкладак у гэтым парадку. Выключыце тыя, якімі не карыстаецеся; выбар захоўваецца ў гэтым браўзеры.',
  /** Accessible label of the button that moves an export snippet one tab later */
  'vision.settings.export-snippets.move-down': 'Перамясціць {{snippet}} ніжэй',
  /** Accessible label of the button that moves an export snippet one tab earlier */
  'vision.settings.export-snippets.move-up': 'Перамясціць {{snippet}} вышэй',
  /** Button that shows every export snippet again, in the default order */
  'vision.settings.export-snippets.reset': 'Скінуць да прадвызначаных',
  /** Title of the settings that pick the snippets of the Export query dialog */
  'vision.settings.export-snippets.title': 'Фрагменты кода для экспарту',
  /** Explains the setting listing the fields left out of History diffs */
  'vision.settings.history-diff.description':
    'Па адным шляху поля ў радку. Шлях супадае на любой глыбіні выніку, таму _rev хавае рэвізію кожнага дакумента ў ім. У кожным параўнанні іх усё роўна можна паказаць.',
  /** Button restoring the default fields left out of History diffs */
  'vision.settings.history-diff.reset': 'Скінуць да прадвызначаных',
  /** Label of the setting listing the fields left out of History diffs */
  'vision.settings.history-diff.title': 'Палі, схаваныя ў параўнаннях гісторыі',
  /** Switch in the settings that lets the Sync tags row show what each tag stands for */
  'vision.settings.response.resolve-sync-tags': 'Расшыфроўваць тэгі сінхранізацыі',
  /** Description of the switch that lets the Sync tags row show what each tag stands for */
  'vision.settings.response.resolve-sync-tags.description':
    'Паказваць, што абазначае кожны тэг сінхранізацыі на панэлі адказу: усе дакументы, тып, ідэнтыфікатар або slug. Націсніце «Тэгі сінхранізацыі», каб пераключыцца на тэгі ў тым выглядзе, у якім яны прыйшлі. Для пошуку дакументаў адпраўляецца некалькі дадатковых запытаў у dataset, з якога прыйшоў адказ.',
  /** Title of the settings section about the Response panel */
  'vision.settings.response.title': 'Панэль адказу',
  /** Switch in the settings that turns the Content Source Map features on */
  'vision.settings.source-map.enabled': 'Функцыі Content Source Map',
  /** Description of the switch in the settings that turns the Content Source Map features on */
  'vision.settings.source-map.enabled.description':
    'Паказвае параметр «Уключыць content source map» і ўкладку Content Source Map. Калі выключана, запыты і фрагменты кода для экспарту запыту ніколі не запытваюць source map.',
  /** Label of the setting picking the `resultSourceMap` value queries send */
  'vision.settings.source-map.format': 'Фармат source map',
  /** Option of the content source map format setting: `resultSourceMap: true` */
  'vision.settings.source-map.format.default': 'Стандартны (true)',
  /** Description of the setting picking the `resultSourceMap` value queries send */
  'vision.settings.source-map.format.description':
    'Значэнне resultSourceMap, якое адпраўляецца кожны раз, калі запыт просіць source map: пры ўключаным параметры "Include content source map", з Fetch source map і ў фрагментах кода Export query.',
  /** Option of the content source map format setting: `resultSourceMap: 'withKeyArraySelector'` */
  'vision.settings.source-map.format.with-key-array-selector':
    'Элементы масіву па _key (withKeyArraySelector)',
  /** Title of the settings section about Content Source Maps */
  'vision.settings.source-map.title': 'Content Source Map',
  /** Title of the settings dialog */
  'vision.settings.title': 'Налады',
  /** Empty state of the shared tabs panel */
  'vision.shared.empty':
    'Пакуль няма абагуленых укладак. Каб падзяліцца ўкладкай з усімі, хто карыстаецца гэтым dataset, выберыце «Share tab» у меню «More actions» над яе запытам.',
  /** Shortcut description: close dialogs and menus */
  'vision.shortcuts.close': 'Закрыць дыялогавыя вокны і меню',
  /** Shortcut description: close the query tab that is showing */
  'vision.shortcuts.close-tab': 'Закрыць бягучую ўкладку',
  /** Shortcut that lists the functions matching the name being typed in the query editor */
  'vision.shortcuts.complete': 'Дапоўніць назву функцыі',
  /** Shortcut description: copy the query, or the params while they have focus */
  'vision.shortcuts.copy-query': 'Скапіяваць запыт або параметры, калі фокус на іх',
  /** Shortcut that turns the selected projection, or the one around the cursor, into a custom function */
  'vision.shortcuts.extract-function': 'Вынесці праекцыю каля курсора ў функцыю',
  /** Shortcut description: run the query */
  'vision.shortcuts.fetch': 'Выканаць запыт',
  /**
   * Note under the editor shortcuts in the keyboard shortcuts dialog. Tab indents inside the code
   * editors, so the keyboard needs another way out of them
   */
  'vision.shortcuts.leave-editor':
    'Клавіша Tab у рэдактары робіць водступ. Каб выйсці з рэдактара з дапамогай клавіятуры, націсніце Esc, а потым на працягу дзвюх секунд Tab або Shift+Tab.',
  /** Shortcut description: open a new query tab */
  'vision.shortcuts.new-tab': 'Адкрыць новую ўкладку',
  /** Shortcut description: move the cursor to the next lint finding in the query editor */
  'vision.shortcuts.next-finding': 'Перайсці да наступнай заўвагі лінтара',
  /** Shortcut description: show the query tab after the current one, the first after the last */
  'vision.shortcuts.next-tab': 'Перайсці да наступнай укладкі',
  /** Shortcut description: reformat the query, or the params JSON while it has focus */
  'vision.shortcuts.prettify': 'Фарматаваць запыт або JSON параметраў, калі фокус на ім',
  /** Shortcut description: show the query tab before the current one, the last before the first */
  'vision.shortcuts.previous-tab': 'Перайсці да папярэдняй укладкі',
  /**
   * Note under the tab shortcuts in the keyboard shortcuts dialog. Browsers keep VS Code's keys
   * for their own tabs, except in an app window, which has none; `keys` lists them, eg "⌘+N, ⌘+W"
   */
  'vision.shortcuts.tabs-app-window':
    'Уласныя спалучэнні клавіш VS Code для ўкладак таксама працуюць у акне ўсталяванай праграмы: {{keys}}',
  /** Title of the keyboard shortcuts dialog */
  'vision.shortcuts.title': 'Спалучэнні клавіш',
  /** Sidebar item and drawer title for the tabs closed in the last 30 days, which can be reopened */
  'vision.sidebar.closed-tabs': 'Аднавіць укладкі',
  /** Sidebar toggle: show icons only */
  'vision.sidebar.collapse': 'Згарнуць бакавую панэль',
  /** Sidebar toggle: show labels next to the icons */
  'vision.sidebar.expand': 'Разгарнуць бакавую панэль',
  /** Accessible label for the sidebar navigation */
  'vision.sidebar.label': 'Бакавая панэль Vision',
  /** Sidebar item opening the settings dialog */
  'vision.sidebar.settings': 'Налады',
  /** Sidebar item and drawer title for shared tabs, the tabs stored as shared queries */
  'vision.sidebar.shared-queries': 'Абагуленыя ўкладкі',
  /** Sidebar item opening the keyboard shortcuts dialog */
  'vision.sidebar.shortcuts': 'Спалучэнні клавіш',
  /** Accessible name of the read-only editor showing the content source map as JSON */
  'vision.source-map.editor': 'Content source map, JSON',
  /** Empty state of the content source map panel */
  'vision.source-map.empty': 'У гэтым адказе няма content source map.',
  /** Empty state of the content source map panel after "Fetch source map" came back without one */
  'vision.source-map.empty-after-fetch': 'Запыт вярнуўся без content source map.',
  /** Button in the content source map panel that runs the query once with a source map */
  'vision.source-map.fetch': 'Атрымаць source map',
  /** Explains the "Fetch source map" button */
  'vision.source-map.fetch.description':
    'Выконвае запыт адзін раз з source map, толькі для гэтай укладкі. Вынік і вашы параметры застаюцца без змен.',
  /** Shown when "Fetch source map" failed; `message` is the error */
  'vision.source-map.fetch.error': 'Не ўдалося атрымаць source map: {{message}}',
  /** Explains the "Include content source map" option, next to the button that shows it */
  'vision.source-map.include-hint':
    'Каб атрымліваць source map пры кожным запыце, уключыце «Include content source map» у параметрах. Тады фрагменты запыту ў меню «Экспарт» таксама будуць яго запытваць.',
  /** Beside the content source map's view menu, when the map came from "Fetch source map" */
  'vision.source-map.one-off': 'Атрымана адзін раз, да наступнага запыту',
  /** Button in the content source map panel that opens Options on "Include content source map" */
  'vision.source-map.show-option': 'Паказаць параметр',
  /** Accessible label of the divider between the result and the response details panel */
  'vision.split.bottom-panel':
    'Змяніць памер панэлі падрабязнасцей адказу: перацягніце або выкарыстоўвайце клавішы са стрэлкамі; Home і End пераходзяць да межаў, Enter скідае',
  /** Accessible label of the divider between the query editor and the params */
  'vision.split.query-params':
    'Змяніць памер запыту і параметраў: перацягніце або выкарыстоўвайце клавішы са стрэлкамі; Home і End пераходзяць да межаў, Enter скідае',
  /** Accessible label of the divider between the query editor and the request details panel */
  'vision.split.request-bottom-panel':
    'Змяніць памер панэлі падрабязнасцей запыту: перацягніце або выкарыстоўвайце клавішы са стрэлкамі; Home і End пераходзяць да межаў, Enter скідае',
  /** Accessible label of the divider between the request and response panes */
  'vision.split.request-response':
    'Змяніць памер панэлей запыту і адказу: перацягніце або выкарыстоўвайце клавішы са стрэлкамі; Home і End пераходзяць да межаў, Enter скідае',
  /** Toast shown when the tab being shared is the same query as one already shared */
  'vision.tabs.already-shared': 'Гэта ўкладка ўжо абагулена',
  /** Accessible label for the button closing a query tab */
  'vision.tabs.close-tab': 'Закрыць укладку',
  /** Accessible label for the list of query tabs */
  'vision.tabs.label': 'Укладкі запытаў',
  /** Accessible label for the button opening a new query tab */
  'vision.tabs.new-tab': 'Новая ўкладка',
  /**
   * Menu item sharing a tab with everyone using the dataset, or sharing a shared tab again after
   * it changed, and the title of the dialog confirming a first share
   */
  'vision.tabs.share': 'Абагуліць укладку',
  /** Toast shown when sharing a tab failed */
  'vision.tabs.share-failed': 'Не ўдалося абагуліць укладку',
  /** Toast shown when a tab was shared */
  'vision.tabs.share-success': 'Укладка абагулена',
  /** Toast shown when a shared tab was shared again, replacing what was shared */
  'vision.tabs.share-update-success': 'Абагуленая ўкладка абноўлена',
  /** Accessible label of the icon marking a tab the user shared */
  'vision.tabs.shared': 'Абагуленая ўкладка',
  /** Toast shown when edits to a shared tab could not be saved, so they are undone */
  'vision.tabs.sync-failed': 'Не ўдалося захаваць вашы змены ў абагуленай укладцы',
  /** Placeholder of the input renaming a tab */
  'vision.tabs.title-placeholder': 'Назва ўкладкі',
  /** Menu item that stops sharing a tab: the tab stays open, only for the user who shared it */
  'vision.tabs.unshare': 'Спыніць абагульванне ўкладкі',
  /** Toast shown when unsharing a tab failed */
  'vision.tabs.unshare-failed': 'Не ўдалося спыніць абагульванне ўкладкі',
  /** Toast shown when a tab was unshared */
  'vision.tabs.unshare-success': 'Абагульванне ўкладкі спынена',
  /** Title of a tab whose query is still empty */
  'vision.tabs.untitled': 'Запыт без назвы',
  /** Title the browser shows for the WebMCP tool that lints a query */
  'vision.webmcp.check-query': 'Праверыць GROQ-запыт у Vision',
  /** Title the browser shows for the WebMCP tool that describes the workspace schema */
  'vision.webmcp.describe-schema': 'Апісаць схему ў Vision',
  /** Title the browser shows for the WebMCP tool that returns a query plan */
  'vision.webmcp.explain-query': 'Растлумачыць GROQ-запыт у Vision',
  /** Title the browser shows for the WebMCP tool that reads the active Vision tab */
  'vision.webmcp.get-state': 'Прачытаць адкрытую ўкладку Vision',
  /** Title the browser shows for the WebMCP tool that opens a query in a new tab */
  'vision.webmcp.open-query': 'Адкрыць GROQ-запыт у Vision',
  /** Title the browser shows for the WebMCP tool that runs mutations as a dry run */
  'vision.webmcp.preview-mutations': 'Папярэдне праглядзець мутацыі ў Vision',
  /** Title the browser shows for the WebMCP tool that runs a query */
  'vision.webmcp.run-query': 'Выканаць GROQ-запыт у Vision',
})
