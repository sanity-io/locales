import {removeUndefinedLocaleResources} from 'sanity'

export default removeUndefinedLocaleResources({
  /** Label for action "Copy to clipboard", tied to the "Query URL" field. Also used for accessibility purposes on button */
  'action.copy-url-to-clipboard': 'დაკოპირებულია',
  /**
   * Label for deleting a query
   * @deprecated no longer in use
   */
  'action.delete': 'წაშლა',
  /**
   * Label for editing a query's title
   * @deprecated no longer in use
   */
  'action.edit-title': 'სათაურის რედაქტირება',
  /**
   * Label for stopping an ongoing listen operation
   * @deprecated no longer in use
   */
  'action.listen-cancel': 'შეჩერება',
  /**
   * Label for setting up a listener
   * @deprecated no longer in use
   */
  'action.listen-execute': 'მოსმენა',
  /**
   * Label for query loading table
   * @deprecated no longer in use
   */
  'action.load-queries': 'მოთხოვნების ჩატვირთვა',
  /**
   * Label for loading a query
   * @deprecated no longer in use
   */
  'action.load-query': 'მოთხოვნის ჩატვირთვა',
  /** Label for cancelling an ongoing query */
  'action.query-cancel': 'გაუქმება',
  /** Label for executing the query, eg doing a fetch */
  'action.query-execute': 'მოძებნა',
  /**
   * Label for saving a query
   * @deprecated no longer in use
   */
  'action.save-personal-copy': 'პირადი ასლის შენახვა',
  /**
   * Label for saving a personal query
   * @deprecated no longer in use
   */
  'action.save-personal-query': 'პირადად შენახვა',
  /**
   * Label for saving a query
   * @deprecated no longer in use
   */
  'action.save-query': 'მოთხოვნის შენახვა',
  /**
   * Label for saving a shared query
   * @deprecated no longer in use
   */
  'action.save-shared-query': 'საზიაროდ შენახვა',
  /**
   * Label for unsharing a query
   * @deprecated no longer in use
   */
  'action.unshare': 'გაზიარების გაუქმება',
  /**
   * Label for updating a query
   * @deprecated no longer in use
   */
  'action.update': 'განახლება',

  /**
   * Label for actions user can take
   * @deprecated no longer in use
   */
  'label.actions': 'ქმედებები',
  /**
   * Label for all saved queries
   * @deprecated no longer in use
   */
  'label.all': 'ყველა',
  /**
   * Label for saved queries that have been edited
   * @deprecated no longer in use
   */
  'label.edited': 'რედაქტირებული',
  /**
   * Some features has a "New" label indicating that the feature was recently introduced.
   * This defines what the text of that label is. Keep it short and sweet.
   * @deprecated no longer in use
   */
  'label.new': 'ახალი',
  /**
   * Label for query type "personal"
   * @deprecated no longer in use
   */
  'label.personal': 'პირადი',
  /**
   * Label for savedAt date
   * @deprecated no longer in use
   */
  'label.saved-at': 'შენახულია',
  /**
   * Saved queries
   * @deprecated no longer in use
   */
  'label.saved-queries': 'შენახული მოთხოვნები',
  /** Search queries */
  'label.search-queries': 'მოთხოვნების ძიება',
  /** Share query */
  'label.share': 'გაზიარება',
  /**
   * Label for query type "shared"
   * @deprecated no longer in use
   */
  'label.shared': 'გაზიარებული',
  /**
   * Label for saved query type "team"
   * @deprecated no longer in use
   */
  'label.team': 'გუნდი',
  /** Label for untitled query fallback */
  'label.untitled-query': 'უსათაურო',

  /** Error message for when the "Params" input are not a valid json */
  'params.error.params-invalid-json': 'პარამეტრები არ არის მართებული JSON',
  /** Label for "Params" (parameters) editor/input */
  'params.label': 'პარამეტრები',

  /** Label for 'Column' indicator when there is an error within the query */
  'query.error.column': 'სვეტი',
  /** Label for 'Line' indicator when there is an error within the query */
  'query.error.line': 'ხაზი',
  /** Extra explanation when a 400 is returned for a release perspective on an old API version */
  'query.error.unsupported-release-perspective':
    'ეს API ვერსია არ უჭერს მხარს კომპლექსურ perspective-ებს. გამოიყენეთ {{apiVersion}} ან უფრო ახალი.',
  /** Extra explanation when a 400 is returned for a variant on an incompatible API version */
  'query.error.unsupported-variant':
    'ეს API ვერსია არ უჭერს მხარს კონტენტის ვარიანტებს. გამოიყენეთ {{apiVersion}} ან უფრო ახალი.',
  /** Label for "Query" editor/input */
  'query.label': 'მოძებნა',
  /** Label for the "Query URL" field, shown after executing a query, and allows for copying */
  'query.url': 'მოძებნის URL',

  /** Label for "End to End time" information of the fetched query */
  'result.end-to-end-time-label': 'დასრულების დრო',
  /** Label for "Execution time" information of the fetched query */
  'result.execution-time-label': 'შესრულების დრო',
  /** Label for "Result" explorer/view */
  'result.label': 'შედეგი',
  /** Tooltip text shown when the query result is not encodable as CSV */
  'result.save-result-as-csv.not-csv-encodable': 'შედეგი ვერ კოდირდება CSV ფორმატში',
  /**
   * Label for "Save result as" result action
   * @deprecated no longer in use
   */
  'result.save-result-as-format': 'შეინახე შედეგი როგორც <SaveResultButtons/>',
  /**
   * "Not applicable" message for when there is no Execution time or End to End time information
   * available for the query (eg when the query has not been executed, or errored)
   */
  'result.timing-not-applicable': 'არ არის მიმართულება',

  /**
   * Query already saved error label
   * @deprecated no longer in use
   */
  'save-query.already-saved': 'მოთხოვნა უკვე შენახულია',
  /** Save error label */
  'save-query.error': 'მოთხოვნის შენახვის შეცდომა',
  /**
   * Save personal copy success label
   * @deprecated no longer in use
   */
  'save-query.personal-copy-success': 'პირადი ასლი შენახულია',
  /** Warning displayed before sharing a query */
  'save-query.share-warning':
    'გაზიარებული მოთხოვნები ინახება დოკუმენტებად თქვენს dataset-ში და ითვლება თქვენი დოკუმენტების კვოტაში.',
  /**
   * Save shared query success label
   * @deprecated no longer in use
   */
  'save-query.shared-success': 'გაზიარებული მოთხოვნა შენახულია',
  /**
   * Save success label
   * @deprecated no longer in use
   */
  'save-query.success': 'მოთხოვნა შენახულია',
  /**
   * Save unshared query success label
   * @deprecated no longer in use
   */
  'save-query.unshared-success': 'მოთხოვნა გადაიტანა პირადში',

  /** Label for the "API version" dropdown in settings */
  'settings.api-version-label': 'API ვერსია',
  /** Tooltip shown when the API version selector is locked because a variant is selected */
  'settings.api-version-locked-for-variant':
    'როდესაც ვარიანტია არჩეული, API ვერსია უნდა იყოს {{apiVersion}}.',
  /**
   * Label for the "Custom API version" input in settings, shown when "other" is chosen as API version
   * @deprecated no longer in use
   */
  'settings.custom-api-version-label': 'საკუთარი API ვერსია',
  /** Label for the "Dataset" dropdown in vision settings */
  'settings.dataset-label': 'Dataset',
  /** Error label for when the API version in 'Custom API version' input is invalid */
  'settings.error.invalid-api-version': 'არასწორი API ვერსია',
  /**
   * Label for the "other" versions within the "API version" dropdown
   * @deprecated no longer in use
   */
  'settings.other-api-version-label': 'სხვა',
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
    '"<code>previewDrafts</code>" perspective გადაერქვა "<code>drafts</code>"-ად და ახლა მოძველებულია. ეს ცვლილება ძალაშია perspective-ის მხარდაჭერის მქონე ყველა ვერსიაში (>= v2021-03-25).',
  /**
   * Call to action to read the docs related to "Perspectives"
   * @deprecated no longer in use
   */
  'settings.perspectives.action.docs-link': 'დოკუმენტაციის წაკითხვა',
  /** Option for selecting default perspective */
  'settings.perspectives.default': 'perspective-ის გარეშე (API-ის ნაგულისხმევი)',
  /**
   * Description for popover that explains what "Perspectives" are
   * @deprecated no longer in use
   */
  'settings.perspectives.description':
    'Perspectives გაძლევთ შესაძლებლობას გაუშვათ თქვენი მოძებნა სხვადასხვა "ხედვებიდან" თქვენი dataset-ის კონტენტზე',
  /**
   * Description for upcoming default perspective change
   * @deprecated no longer in use
   */
  'settings.perspectives.new-default.description':
    'ნაგულისხმევი perspective შეიცვლება "<code>raw</code>"-დან "<code>published</code>"-ზე API-ის მომავალ ვერსიაში. დეტალებისთვის იხილეთ დოკუმენტაცია.',
  /**
   * Label for the pinned release perspective
   * @deprecated no longer in use
   */
  'settings.perspectives.pinned-release-label': 'მიმაგრებული გამოშვება',
  /** Label for the scheduled drafts perspective */
  'settings.perspectives.scheduled-drafts': 'დაგეგმილი ჩანაწერები',
  /**
   * Title for popover that explains what "Perspectives" are
   * @deprecated no longer in use
   */
  'settings.perspectives.title': 'Perspectives',

  /** Tooltip and accessible label of the `…` buttons that open a menu of more actions */
  'vision.actions.more': 'მეტი მოქმედება',
  /** Tooltip line of every control that calls Sanity Agent Actions, which bills AI credits */
  'vision.agent-actions.credits': 'ყოველ მოთხოვნაზე იყენებს ერთ AI კრედიტს',
  /** Under an Agent Actions control: the organization's AI credits balance this month */
  'vision.ai-credits.balance': 'ამ თვეში დარჩენილია {{balance}} AI კრედიტი {{quota}}-დან.',
  /** Under an Agent Actions control: the credits used beyond the plan's monthly quota */
  'vision.ai-credits.deficit':
    'ამ თვეში გამოყენებულია {{used}} AI კრედიტი, ანუ {{deficit}}-ით მეტი, ვიდრე შედის {{quota}}-ში.',
  /** Body of the out-of-credits card, with the credits used and the plan's monthly quota */
  'vision.ai-credits.limit.description':
    'თქვენმა ორგანიზაციამ ამ თვეში გამოიყენა {{used}} AI კრედიტი {{quota}}-დან, ამიტომ Sanity Agent Actions შეჩერებულია შემდეგ თვემდე ან სანამ დანახარჯის ლიმიტი არ გაიზრდება.',
  /** Body of the out-of-credits card when the usage and the quota are unknown */
  'vision.ai-credits.limit.description-unknown':
    'თქვენმა ორგანიზაციამ მიაღწია AI კრედიტების დანახარჯის ლიმიტს, ამიტომ Sanity Agent Actions შეჩერებულია შემდეგ თვემდე ან სანამ ლიმიტი არ გაიზრდება.',
  /** Body of the out-of-credits card where a bigger plan comes with more credits */
  'vision.ai-credits.limit.description-upgrade':
    'თქვენმა ორგანიზაციამ ამ თვეში გამოიყენა {{used}} AI კრედიტი იმ {{quota}}-დან, რასაც მისი გეგმა მოიცავს, ამიტომ Sanity Agent Actions შეჩერებულია შემდეგ თვემდე ან სანამ გეგმა არ გაუმჯობესდება.',
  /** Body of the out-of-credits card where a bigger plan comes with more credits, when the usage and the quota are unknown */
  'vision.ai-credits.limit.description-upgrade-unknown':
    'თქვენმა ორგანიზაციამ ამ თვეში გამოიყენა გეგმაში შემავალი ყველა AI კრედიტი, ამიტომ Sanity Agent Actions შეჩერებულია შემდეგ თვემდე ან სანამ გეგმა არ გაუმჯობესდება.',
  /** Link in the out-of-credits card to the documentation of AI credits */
  'vision.ai-credits.limit.learn-more': 'როგორ მუშაობს AI კრედიტები',
  /** Button in the out-of-credits card leading to the organization's spending limits in Manage */
  'vision.ai-credits.limit.manage': 'AI კრედიტების მართვა',
  /** Title of the card shown where the organization is out of AI credits */
  'vision.ai-credits.limit.title': 'AI კრედიტები ამოიწურა',
  /** Button in the out-of-credits card opening the upsell dialog for a plan with more AI credits */
  'vision.ai-credits.limit.upgrade': 'გეგმის გაუმჯობესება',
  /** Link after the AI credits note, to the organization's AI usage in Manage */
  'vision.ai-credits.usage': 'AI გამოყენება',
  /** Under an Agent Actions control: the credits used, on a plan without a quota */
  'vision.ai-credits.used': 'ამ თვეში გამოყენებულია {{used}} AI კრედიტი.',
  /** Button in the request column's action bar naming the API version requests go out with */
  'vision.api-version.button': 'API {{version}}',
  /** The API version button while queries go through the API CDN */
  'vision.api-version.button-cdn': 'API CDN {{version}}',
  /** The API version button while the "Other" API version input holds an unfinished version */
  'vision.api-version.button-invalid': 'დაუსრულებელი API ვერსია',
  /** Tooltip of the API version button */
  'vision.api-version.tooltip':
    'მოთხოვნები სრულდება API ვერსიაზე {{version}}. შესაცვლელად აირჩიეთ პარამეტრებში.',
  /** Tooltip of the API version button while queries go through the API CDN */
  'vision.api-version.tooltip-cdn':
    'მოთხოვნები სრულდება API CDN-ზე API ვერსიით {{version}}. შესაცვლელად აირჩიეთ პარამეტრებში.',
  /**
   * Tooltip of the API version button while the API CDN is asked for but the perspective, as the
   * perspective select names it, keeps queries on the API
   */
  'vision.api-version.tooltip-cdn-blocked':
    'მოთხოვნები სრულდება API-ზე API ვერსიით {{version}}, და არა API CDN-ზე: ის არ ემსახურება {{perspective}} perspective-ს. შესაცვლელად აირჩიეთ პარამეტრებში.',
  /** Tooltip of the API version button while the "Other" input holds an unfinished version */
  'vision.api-version.tooltip-invalid':
    'პარამეტრებში მითითებული API ვერსია დაუსრულებელია, ამიტომ მის დასრულებამდე არაფრის მიღება შეუძლებელია.',
  /** Tooltip of the API version button while a selected variant forces the variants API version */
  'vision.api-version.tooltip-locked':
    'მოთხოვნები სრულდება API ვერსიაზე {{version}}, რომელიც საჭიროა არჩეული ვარიანტისთვის.',
  /**
   * Tooltip of the API version button while the API version is too old for the tab's perspective,
   * which is left off the queries; the perspective is named as the perspective select names it
   */
  'vision.api-version.tooltip-perspective-not-sent':
    'მოთხოვნები სრულდება API ვერსიაზე {{version}} {{perspective}} perspective-ის გარეშე, რადგან ეს ვერსია მას არ უჭერს მხარს. მიზეზის სანახავად აირჩიეთ პარამეტრებში.',
  /** When a tab in the Restore tabs drawer was closed; `date` is the date and time */
  'vision.closed-tabs.closed-at': 'დაიხურა {{date}}',
  /** Menu item deleting a tab from the Restore tabs drawer for good */
  'vision.closed-tabs.delete': 'სამუდამოდ წაშლა',
  /** Empty state of the Restore tabs drawer */
  'vision.closed-tabs.empty':
    'დახურული ჩანართები არ არის. თქვენ მიერ დახურული ჩანართები აქ 30 დღის განმავლობაში ინახება.',
  /** Menu item reopening a tab from the Restore tabs drawer */
  'vision.closed-tabs.restore': 'ჩანართის აღდგენა',
  /** Copy button of a pane header, for a moment after it copied */
  'vision.copied': 'დაკოპირდა',
  /** Label of the document after the change in the Delta panel */
  'vision.delta.after': 'შემდეგ',
  /** Label of the document before the change in the Delta panel */
  'vision.delta.before': 'მანამდე',
  /** What the Delta panel does */
  'vision.delta.description':
    'ასრულებს მოთხოვნას delta რეჟიმში, როგორც GROQ-ზე დაფუძნებული webhook-ები, მსმენელები და Sanity Functions: before() და after() არის დოკუმენტი ცვლილებამდე და მის შემდეგ, @ არის დოკუმენტი ცვლილების შემდეგ, ხოლო delta::changedAny() ადარებს მათ. სრულდება ბრაუზერში groq-js-ით. ცარიელი მხარე ნიშნავს დოკუმენტის არარსებობას: ცვლილება მას ქმნის ან შლის.',
  /** Label of the document ID field in the Delta panel */
  'vision.delta.document-id': 'დოკუმენტის ID',
  /** Shown when there is a query but no documents to compare */
  'vision.delta.empty':
    'ჩატვირთეთ დოკუმენტის ისტორია ან ჩაწერეთ დოკუმენტები ველებში „მანამდე“ და „შემდეგ“.',
  /** Shown when the query fails in delta mode */
  'vision.delta.failed': 'მოთხოვნის delta რეჟიმში შესრულება ვერ მოხერხდა: {{message}}',
  /** Shown when the After document is not valid JSON */
  'vision.delta.invalid-after': '„შემდეგ“ არ არის სწორი JSON: {{message}}',
  /** Shown when the Before document is not valid JSON */
  'vision.delta.invalid-before': '„მანამდე“ არ არის სწორი JSON: {{message}}',
  /** Button loading the document's revisions from the History API */
  'vision.delta.load': 'ისტორიის ჩატვირთვა',
  /** Shown when the history could not be loaded */
  'vision.delta.load-failed': 'ისტორიის ჩატვირთვა ვერ მოხერხდა: {{message}}',
  /** A delta filter that is true for the change */
  'vision.delta.matches':
    'ემთხვევა: ამ ფილტრის მქონე webhook ან ფუნქცია ამ ცვლილებისთვის გაეშვება.',
  /** A delta filter that is false for the change */
  'vision.delta.no-match':
    'არ ემთხვევა: ამ ფილტრის მქონე webhook ან ფუნქცია ამ ცვლილებისთვის არ გაეშვება.',
  /** Shown while the query or its params cannot be sent */
  'vision.delta.no-request': 'delta რეჟიმში გასაშვებად გაასწორეთ მოთხოვნა და მისი პარამეტრები.',
  /** Heading of the delta result */
  'vision.delta.result': 'შედეგი',
  /** The After choice for a change that deletes the document */
  'vision.delta.revision.none-after': 'არაფერი: ცვლილება შლის დოკუმენტს',
  /** The Before choice for a change that creates the document */
  'vision.delta.revision.none-before': 'არაფერი: ცვლილება ქმნის დოკუმენტს',
  /** A revision in the Before and After lists */
  'vision.delta.revision.option': '{{time}} · {{revision}}',
  /** Accessible label for the button that closes the sidebar drawer */
  'vision.drawer.close': 'პანელის დახურვა',
  /** Button under the query editor that opens the bar changing the query as described */
  'vision.edit.button': 'რედაქტირება',
  /** Explanation under the edit query field */
  'vision.edit.description':
    'Sanity Agent Actions ცვლის GROQ-ს თქვენი აღწერის მიხედვით, დოკუმენტის ტიპების გათვალისწინებით, ხოლო Content Lake ამოწმებს თითოეულ მცდელობას; ყოველი მცდელობა ხარჯავს ერთ AI კრედიტს. ის ანაცვლებს ამ ჩანართის მოთხოვნას და გაუშვებს მას; რედაქტორში გაუქმება წინა მოთხოვნას დააბრუნებს.',
  /** Shown when the query could not be changed, above the reason */
  'vision.edit.failed': 'მოთხოვნის შეცვლა ვერ მოხერხდა',
  /** Accessible label of the description field in the edit query bar */
  'vision.edit.label': 'როგორ უნდა შეიცვალოს მოთხოვნა?',
  /** Placeholder of the description field in the edit query bar */
  'vision.edit.placeholder': 'ასევე მოიტანე ავტორის სახელი და აჩვენე მხოლოდ გამოქვეყნებული პოსტები',
  /** Shown while the first attempt at the changed query is written */
  'vision.edit.progress': 'მოთხოვნა იცვლება…',
  /** Button changing the query */
  'vision.edit.submit': 'რედაქტირება',
  /** The Copy button in the corner of the query and params editors, for a few seconds after a copy */
  'vision.editor.copied': 'დაკოპირდა',
  /** Button in the corner of the query and params editors that reformats their text */
  'vision.editor.format': 'ფორმატირება',
  /** Explanation at the top of the Explain panel */
  'vision.explain.description':
    'მოთხოვნის გეგმა აჩვენებს, როგორ ასრულებს Content Lake მოთხოვნას: რას კითხულობს, ფილტრავს და ახარისხებს წაკითხვისას და რა რჩება შემდეგი ნაბიჯებისთვის. ღილაკი „ამიხსენი ეს“ აიძულებს Sanity Agent Actions-ს, მარტივი სიტყვებით აღწეროს მოთხოვნა, თქვას, კარგად სრულდება თუ არა, და შესთავაზოს გაუმჯობესების გზები. ეს ხარჯავს ერთ AI კრედიტს.',
  /** Explanation at the top of the Explain panel when the AI explanation is switched off */
  'vision.explain.description-plan':
    'მოთხოვნის გეგმა აჩვენებს, როგორ ასრულებს Content Lake მოთხოვნას: რას კითხულობს, ფილტრავს და ახარისხებს წაკითხვისას და რა რჩება შემდეგი ნაბიჯებისთვის.',
  /** Toggle under the explanation showing how the query plan runs the query, step by step */
  'vision.explain.details': 'როგორ სრულდება, დეტალურად',
  /** Shown in the Explain panel while the query is empty */
  'vision.explain.empty': 'ახსნისთვის დაწერეთ მოთხოვნა.',
  /** Button in the Explain panel asking Agent Actions to explain the query and its plan */
  'vision.explain.explain': 'ამიხსენი ეს',
  /** Shown when the explanation could not be written */
  'vision.explain.failed': 'მოთხოვნის ახსნა ვერ მოხერხდა: {{message}}',
  /** Button under the explanation's suggestions that has Agent Actions make them to the query */
  'vision.explain.improve': 'მოთხოვნის გაუმჯობესება',
  /** Explanation under the Improve query button */
  'vision.explain.improve.description':
    'Sanity Agent Actions ამ ცვლილებებს შეიტანს GROQ-ში დოკუმენტის ტიპების გათვალისწინებით, ხოლო Content Lake ამოწმებს თითოეულ მცდელობას; ყოველი მცდელობა ხარჯავს ერთ AI კრედიტს. ის ანაცვლებს ამ ჩანართის მოთხოვნას და უშვებს მას; რედაქტორში გაუქმება წინა მოთხოვნას დააბრუნებს.',
  /** Shown when the query could not be improved, above the reason */
  'vision.explain.improve.failed': 'მოთხოვნის გაუმჯობესება ვერ მოხერხდა',
  /** Shown while the first attempt at the improved query is written */
  'vision.explain.improve.progress': 'მოთხოვნა უმჯობესდება…',
  /** A count the index computes without reading the documents */
  'vision.explain.insight.aggregate': 'დათვლილია ინდექსში, დოკუმენტების წაკითხვის გარეშე.',
  /** A subquery the plan runs once for all documents */
  'vision.explain.insight.batched-subquery':
    'ქვემოთხოვნა სრულდება ერთხელ ყველა დოკუმენტისთვის, ერთ ჯგუფურ მოწოდებაში და არა თითო დოკუმენტზე ცალ-ცალკე.',
  /** Part of the filter runs in memory; the expression follows */
  'vision.explain.insight.filter-in-memory':
    'ფილტრის ნაწილი სრულდება მეხსიერებაში, წაკითხვის შემდეგ: ჯერ იკითხება ყველა დოკუმენტი, რომელსაც ინდექსი გამოატარებს, რაც დიდ dataset-ებზე ნელია. შეერთებები (->) და ფუნქციები ფილტრში ინდექსს ვერ იყენებს.',
  /** The in-memory filter when the verdict is that the query cannot be faster */
  'vision.explain.insight.filter-in-memory.cannot-improve':
    'ფილტრის ნაწილი სრულდება მეხსიერებაში, დოკუმენტების წაკითხვის შემდეგ. ეს არის სამუშაო, რასაც ეს მონაცემები საჭიროებს, და უფრო სწრაფი გზა არ არსებობს.',
  /** The index sorts and limits while reading */
  'vision.explain.insight.index-sort-limit': 'ინდექსი დოკუმენტებს კითხვისას ახარისხებს და ზღუდავს.',
  /** The plan slices in memory */
  'vision.explain.insight.slice-in-memory':
    'ანათალი (slice) მიიღება მეხსიერებაში წაკითხვის შემდეგ და არა როგორც ლიმიტი წაკითხვისას.',
  /** The in-memory slice when the verdict is that the query cannot be faster */
  'vision.explain.insight.slice-in-memory.cannot-improve':
    'ანათალი (slice) მიიღება მეხსიერებაში, წაკითხვის შემდეგ. ეს არის სამუშაო, რასაც ეს მონაცემები საჭიროებს, და უფრო სწრაფი გზა არ არსებობს.',
  /** The plan sorts in memory */
  'vision.explain.insight.sort-in-memory':
    'დახარისხება ხდება მეხსიერებაში, ყველა შესატყვისის წაკითხვის შემდეგ. დაახარისხეთ ატრიბუტებით, რომლებითაც ინდექსს შეუძლია დახარისხება.',
  /** The in-memory sort when the verdict is that the query cannot be faster */
  'vision.explain.insight.sort-in-memory.cannot-improve':
    'დახარისხება ხდება მეხსიერებაში, ყველა შესატყვისის წაკითხვის შემდეგ. ეს არის სამუშაო, რასაც ეს მონაცემები საჭიროებს, და უფრო სწრაფი გზა არ არსებობს.',
  /** Link under the plan insights to the guide on fast queries */
  'vision.explain.insights.guide': 'მაღალი წარმადობის GROQ',
  /** Heading of the plan insights in the Explain panel */
  'vision.explain.insights.title': 'რა გამოირჩევა',
  /** Shown in the Explain panel while there is a query but an option, the API version, is unfinished */
  'vision.explain.invalid-options':
    'გასანათებლად შეასწორეთ API-ის ვერსია პარამეტრებში (Options), რათა მოთხოვნა ახსნას.',
  /** Shown in the Explain panel while there is a query but the params are not valid */
  'vision.explain.invalid-params': 'მოთხოვნის ასახსნელად გაასწორეთ შეცდომები Params-ში.',
  /** Button in the Explain panel fetching the query plan */
  'vision.explain.plan': 'მოთხოვნის გეგმის ჩვენება',
  /** Shown when the query plan could not be fetched */
  'vision.explain.plan-failed': 'მოთხოვნის გეგმის მიღება ვერ მოხერხდა: {{message}}',
  /** Heading of the query plan in the Explain panel */
  'vision.explain.plan-title': 'მოთხოვნის გეგმა',
  /** Heading of the explanation's list of changes that would make the query faster */
  'vision.explain.suggestions.title': 'აი, როგორ შეგიძლიათ თქვენი მოთხოვნის გაუმჯობესება',
  /** Verdict of an explanation: the query does slow work, but there is no faster way to get its data */
  'vision.explain.verdict.cannot-improve':
    'ეს მოთხოვნა გარკვეულ მუშაობას საჭიროებს, მაგრამ ამ მონაცემების მისაღებად უფრო სწრაფი გზა ნამდვილად არ არსებობს',
  /** Verdict of an explanation: a change to the query would make it faster */
  'vision.explain.verdict.improvable': 'ეს მოთხოვნა შეიძლება უფრო სწრაფი იყოს',
  /** Verdict of an explanation: the query runs well as it is */
  'vision.explain.verdict.performant': 'ეს კარგი და სწრაფი მოთხოვნაა',
  /** Toast shown after a code snippet was copied */
  'vision.export-query.copied': 'ფრაგმენტი დაკოპირდა ბუფერში',
  /** Label for the button that copies a code snippet */
  'vision.export-query.copy': 'ფრაგმენტის კოპირება',
  /** Label for the button that copies every file of a code snippet, each under a comment with its path */
  'vision.export-query.copy-all': 'ყველა ფაილის კოპირება',
  /** Accessible label and tooltip of the icon button in a file's header that copies that file */
  'vision.export-query.copy-file': 'ფაილის კოპირება',
  /** Explanation at the top of the export query dialog */
  'vision.export-query.description':
    'გაუშვით ეს მოთხოვნა studio-ს გარეთ ამ ფრაგმენტებიდან ერთ-ერთით.',
  /** Note under the curl snippet when the query is sent as a request body rather than in the URL */
  'vision.export-query.post-body-note':
    'მოთხოვნა და პარამეტრები საძიებო პარამეტრების სახით შეადგენს {{size}} სიმბოლოს; {{limit}}-დან დაწყებული, @sanity/client მათ URL-ის ნაცვლად JSON body-ის სახით აგზავნის, ამიტომ ფრაგმენტიც ასევე იქცევა.',
  /** Title of the dialog that exports the query as code snippets */
  'vision.export-query.title': 'მოთხოვნის ექსპორტი',
  /** Note under a snippet that reads an API token, because its perspective includes drafts or releases */
  'vision.export-query.token-env-note':
    '{{perspective}} perspective აბრუნებს დრაფტებს ან release-ის ვერსიებს, რომელთა წაკითხვაც მხოლოდ ავტორიზებულ მოთხოვნას შეუძლია. დააყენეთ SANITY_API_TOKEN წაკითხვის უფლების მქონე ტოკენზე, მხოლოდ სერვერზე.',
  /** Toast shown after the generated code was copied */
  'vision.export-types.copied': 'კოდი დაკოპირდა ბუფერში',
  /** Label for the button that copies the generated code */
  'vision.export-types.copy': 'კოდის კოპირება',
  /** Shown in the types dialog when there is neither a schema evaluation nor a result */
  'vision.export-types.empty':
    'ჯერ მიიღეთ მოთხოვნის შედეგი, რათა ტიპების გამოსაყვანად შედეგი არსებობდეს.',
  /** Why the workspace schema could not be used for the types; shown under the result fallback note */
  'vision.export-types.schema-unavailable':
    'workspace-ის სქემის გამოყენება ამ მოთხოვნისთვის ვერ მოხერხდა: {{message}}',
  /** Note shown when the types were derived from the fetched result instead of the schema */
  'vision.export-types.source.result':
    'გამოყვანილია მიღებული შედეგიდან, რადგან მოთხოვნის workspace-ის სქემასთან შეფასება ვერ მოხერხდა.',
  /** Note shown when the types were derived from the workspace schema */
  'vision.export-types.source.schema':
    'გამოყვანილია workspace-ის სქემიდან, ისევე, როგორც ამას sanity typegen აკეთებს.',
  /** Shown when the schema cannot be evaluated and the shown result belongs to an older query */
  'vision.export-types.stale-result':
    'ნაჩვენები შედეგი სხვა მოთხოვნისთვის ან პარამეტრებისთვის იყო მიღებული. ჯერ მიიღეთ მიმდინარე მოთხოვნის შედეგი, რათა ტიპების გამოსაყვანად შედეგი არსებობდეს.',
  /** Title of the dialog exporting TypeScript types for the result */
  'vision.export-types.title-typescript': 'TypeScript-ის ექსპორტი',
  /** Title of the dialog exporting a Zod schema for the result */
  'vision.export-types.title-zod': 'Zod-ის ექსპორტი',
  /** Button of a library function the query does not declare, which declares it at the top */
  'vision.functions.add': 'მოთხოვნაში დამატება',
  /** Shown on a library function the query declares the same way */
  'vision.functions.declared': 'ამ მოთხოვნაში',
  /** Lint action on a call of a library function the query does not declare */
  'vision.functions.editor.add-from-library': 'გამოაცხადე',
  /** Note in a function's hover documentation: the API version it needs */
  'vision.functions.editor.api-version': 'საჭიროა API-ის ვერსია {{version}} ან უფრო ახალი',
  /** Detail of a completion for a custom function the query declares */
  'vision.functions.editor.completion-declared': 'ამ მოთხოვნაში',
  /** Detail of a completion for a library function, which declares it too */
  'vision.functions.editor.completion-library': 'თქვენი ბიბლიოთეკიდან',
  /** Note in the hover documentation of a custom function the query declares */
  'vision.functions.editor.declared-on': 'მორგებული ფუნქცია, გამოცხადებულია {{line}}-ე ხაზზე',
  /** Note in the hover documentation of the functions that only work in delta mode */
  'vision.functions.editor.delta-only':
    'მუშაობს მხოლოდ delta რეჟიმში, სადაც webhook-ები და Sanity Functions თავიანთ ფილტრებს ასრულებენ',
  /** Button over a selected projection in the query editor, turning it into a custom function */
  'vision.functions.editor.extract': 'ფუნქციად გამოყოფა',
  /** Note in the hover documentation of a library function the query does not declare */
  'vision.functions.editor.in-library':
    'თქვენს ფუნქციების ბიბლიოთეკაშია, ამ მოთხოვნაში არ არის გამოცხადებული',
  /** Link at the end of a built-in function's hover documentation */
  'vision.functions.editor.reference': 'GROQ ფუნქციების მინიშნება',
  /** Explanation under the library heading in the Functions panel */
  'vision.functions.library.description':
    'ინახება ამ ბრაუზერში პროექტის ყველა dataset-ისთვის. ავტომატური შევსება ამ ფუნქციებს გთავაზობთ, ხოლო lint გთავაზობთ იმ ფუნქციის გამოცხადებას, რომელსაც მოთხოვნა იძახებს.',
  /** Shown in the Functions panel while the library is empty */
  'vision.functions.library.empty':
    'შეინახეთ ფუნქცია, რომელსაც მოთხოვნა აცხადებს, რომ გამოიყენოთ სხვა მოთხოვნებში.',
  /** Heading of the functions library in the Functions panel */
  'vision.functions.library.title': 'ბიბლიოთეკა',
  /** Shown in the Functions panel while the query declares no custom functions */
  'vision.functions.query.empty':
    'გამოაცხადეთ მორგებული ფუნქციები მოთხოვნის დასაწყისში ან დააყენეთ კურსორი პროექციაში, მაგალითად author->{name}, და დააჭირეთ რედაქტორზე არსებულ გამოყოფის ღილაკს ({{shortcut}}).',
  /** Heading of the functions the query declares in the Functions panel */
  'vision.functions.query.title': 'ამ მოთხოვნაში',
  /** Removes a function from the library */
  'vision.functions.remove': 'ბიბლიოთეკიდან ამოღება',
  /** Button of a library function the query declares differently, which puts the library's version in */
  'vision.functions.replace': 'მოთხოვნაში ჩანაცვლება',
  /** Accessible name of a declared function in the Functions panel, which selects it in the editor */
  'vision.functions.reveal': '{{name}}-ის ჩვენება რედაქტორში',
  /** Button of a function the query declares that is not in the library yet */
  'vision.functions.save': 'ბიბლიოთეკაში შენახვა',
  /** Shown on a function the query declares the way the library has it */
  'vision.functions.saved': 'შენახულია',
  /** Button of a function the query declares differently from the library's version */
  'vision.functions.update': 'ბიბლიოთეკის განახლება',
  /** Button over the query editor that opens the bar writing a query from a description */
  'vision.generate.button': 'გენერირება',
  /** Closes the generate query bar */
  'vision.generate.close': 'დახურვა',
  /** Explanation under the generate query field */
  'vision.generate.description':
    'Sanity Agent Actions წერს GROQ-ს თქვენი აღწერისა და დოკუმენტის ტიპების მიხედვით, ხოლო Content Lake ამოწმებს თითოეულ მცდელობას; ყოველი მცდელობა ხარჯავს ერთ AI კრედიტს. ის ანაცვლებს ამ ჩანართის მოთხოვნას და ასრულებს მას; რედაქტორში გაუქმება წინა მოთხოვნას დააბრუნებს.',
  /** Shown when no query could be generated, above the reason */
  'vision.generate.failed': 'მოთხოვნის გენერირება ვერ მოხერხდა',
  /** Accessible label of the description field in the generate query bar */
  'vision.generate.label': 'რა უნდა მოიძიოს მოთხოვნამ?',
  /** Opens the last rejected attempt, without running it, to fix it by hand */
  'vision.generate.open-anyway': 'ბოლო მცდელობის გახსნა',
  /** Placeholder of the description field in the generate query bar */
  'vision.generate.placeholder':
    '10 ყველაზე ახალი ავტორი, დალაგებული გვარის, შემდეგ კი სახელის მიხედვით',
  /** Shown while the first attempt at a query is written */
  'vision.generate.progress': 'მოთხოვნა იწერება…',
  /** Shown while a rejected attempt is retried */
  'vision.generate.progress-retry': 'მოთხოვნა სწორდება (მცდელობა {{attempt}} / {{max}})…',
  /** Button generating the query */
  'vision.generate.submit': 'გენერირება',
  /** Link at the bottom of a help popover, to the docs page about what it explains */
  'vision.help.read-docs': 'დოკუმენტაციის წაკითხვა',
  /** Heading of the explanation summary an AI improvement of the query followed, in the history */
  'vision.history.ai.explanation': 'ახსნა',
  /** In a history entry, what the AI was asked when it fitted the query to the document list */
  'vision.history.ai.fit-document-list':
    'მოთხოვნილია მოთხოვნის შეცვლა, რათა დოკუმენტების ხედმა მისი შედეგი ჩამოთვალოს',
  /** Heading of the lint findings Fix with AI was asked to fix, in the history */
  'vision.history.ai.lint-findings': 'Lint-ის აღმოჩენები',
  /** Where a lint finding Fix with AI was asked to fix is, in the history */
  'vision.history.ai.lint-location': 'ხაზი {{line}}, სვეტი {{column}}',
  /** Heading of the description the user wrote for Generate query or Edit with AI, in the history */
  'vision.history.ai.prompt': 'პრომპტი',
  /** Heading of the explanation's suggestions an AI improvement made, in the history */
  'vision.history.ai.suggestions': 'შემოთავაზებები',
  /** Badge on a history entry the API CDN answered */
  'vision.history.cdn': 'API CDN',
  /** Badge on a history entry the API CDN answered from its cache */
  'vision.history.cdn-cache-hit': 'CDN ქეშის დამთხვევა',
  /** A history entry whose result differs from the previous result, which is no longer kept */
  'vision.history.changed': 'შეცვლილია',
  /**
   * Toggle on a history entry that shows how its request and result differ from the previous
   * successful fetch
   */
  'vision.history.changes': 'ცვლილებები',
  /** Shown instead of the changes when they could not be loaded or rendered */
  'vision.history.changes-failed': 'ცვლილებების ჩვენება ვერ მოხერხდა.',
  /** Button retrying to show the changes of a history entry */
  'vision.history.changes-retry': 'ხელახლა ცდა',
  /** Above the changes of a history entry: the fetch they are compared with */
  'vision.history.compared-with': 'შედარებულია {{time}}-ზე შესრულებულ მოთხოვნასთან',
  /**
   * Label of the diff of the GROQ query in the changes of a history entry an AI action wrote: the
   * query the action started from, and the one it wrote
   */
  'vision.history.diff.ai-query': 'მოთხოვნა AI-მდე და მის შემდეგ',
  /** Label of the diff of the GROQ params in a history entry's changes */
  'vision.history.diff.params': 'პარამეტრები',
  /** Label of the diff of the GROQ query in a history entry's changes */
  'vision.history.diff.query': 'მოთხოვნა',
  /** Instead of the query diff, when the two queries only differ in whitespace and line breaks */
  'vision.history.diff.query-formatting-only': 'შეიცვალა მხოლოდ ფორმატირება',
  /** Label of the diff of the query result in a history entry's changes */
  'vision.history.diff.result': 'შედეგი',
  /**
   * Label of the diff of the request URL in a history entry's changes: the API host, version and
   * dataset, and options such as the perspective
   */
  'vision.history.diff.url': 'მოთხოვნის URL',
  /** Empty state of the history panel */
  'vision.history.empty': 'ჯერ არაფერი ჩამოტვირთულა',
  /** Status label for a failed fetch in the history */
  'vision.history.failed': 'ვერ შესრულდა',
  /** Button putting the hidden fields back into the diff out of a history entry's changes */
  'vision.history.hide-hidden': 'დამალვა',
  /** Next to a history entry's changes: the fields the diff leaves out */
  'vision.history.hiding': 'დამალულია: {{fields}}',
  /** A history entry whose result only differs from the previous one in hidden fields */
  'vision.history.only-hidden-changed': 'შეიცვალა მხოლოდ დამალული ველები',
  /** History reason: Edit with AI changed the tab's query as the user described, and ran it */
  'vision.history.reason.ai.edit': 'რედაქტირებულია AI-ით',
  /** History reason: AI rewrote the query so its result lists documents, and ran it */
  'vision.history.reason.ai.fit-document-list': 'განახლებულია დოკუმენტების სიისთვის AI-ით',
  /** History reason: Fix with AI in the Lint panel fixed the query's lint findings, and ran it */
  'vision.history.reason.ai.fix-lint': 'Lint-ის პრობლემები გასწორდა AI-ით',
  /** History reason: Generate query wrote a query from the user's description, and ran it */
  'vision.history.reason.ai.generate': 'გენერირებულია AI-ით',
  /** History reason: Improve query made the explanation's suggestions to the query, and ran it */
  'vision.history.reason.ai.improve': 'გაუმჯობესებულია AI-ით ახსნის საფუძველზე',
  /** History reason: a tab opened with a generated query fetched it */
  'vision.history.reason.generated': 'გენერირებული მოთხოვნა',
  /** History reason: a link to the tool named a query URL, which opened in a tab and ran */
  'vision.history.reason.link': 'გახსნილი ბმული',
  /** History reason: a live event matched the query's sync tags */
  'vision.history.reason.live': 'Live განახლება',
  /** History reason: the live connection asked every client to refetch */
  'vision.history.reason.live-restart': 'Live კავშირი გადაიტვირთა',
  /** History reason: a saved query was loaded into a tab that refetches automatically */
  'vision.history.reason.load': 'მოთხოვნა ჩაიტვირთა',
  /** History reason: the fetch button was pressed */
  'vision.history.reason.manual': 'ჩამოტვირთვის ღილაკი',
  /** History reason: dataset, API version or perspective changed while refetching automatically */
  'vision.history.reason.options': 'პარამეტრები შეიცვალა',
  /** History reason: a query URL was pasted into the tab, which runs it */
  'vision.history.reason.paste': 'ჩასმული URL',
  /** History reason: a tab that refetches automatically was opened again, or the studio reloaded */
  'vision.history.reason.resume': 'ავტომატური ხელახალი ჩამოტვირთვა განახლდა',
  /** History reason: the keyboard shortcut was used */
  'vision.history.reason.shortcut': 'კლავიატურის მალსახმობი',
  /** A history entry whose result is the same as the previous result, for a changed request */
  'vision.history.same-result': 'იგივე შედეგი',
  /** Button showing the hidden fields in a history entry's changes */
  'vision.history.show-hidden': 'აჩვენე ისინი',
  /** Next to a history entry's changes while the hidden fields are shown */
  'vision.history.showing-hidden': 'ნაჩვენებია {{fields}}, ნაგულისხმევად დამალული',
  /** A history entry whose result, or the previous one, is too large to compare */
  'vision.history.too-large': 'შესადარებლად ძალიან დიდია',
  /** A history entry whose result is the same as the previous result */
  'vision.history.unchanged': 'ცვლილებების გარეშე',
  /** Shown in the Lint panel while the query has no lint findings */
  'vision.lint.empty':
    'Lint-ის შედეგები არ არის. GROQ-ის linter-ის მიერ მოთხოვნაში აღმოჩენილი პრობლემები აქ გამოჩნდება აკრეფისას; აირჩიეთ ერთ-ერთი, რომ რედაქტორში მონიშნოთ.',
  /** Button in the Lint panel that fixes the listed problems with Agent Actions */
  'vision.lint.fix': 'გამოსწორება AI-ით',
  /** Shown when the lint problems could not be fixed, above the reason */
  'vision.lint.fix.failed': 'პრობლემების გამოსწორება ვერ მოხერხდა',
  /** Opens the last rejected fix, without running it, to finish by hand */
  'vision.lint.fix.open-anyway': 'ბოლო მცდელობის გახსნა',
  /** Shown while the fixed query is written */
  'vision.lint.fix.progress': 'მოთხოვნა სწორდება…',
  /** Button in the Lint panel when every listed problem has a suggestion, which it writes in place without Agent Actions */
  'vision.lint.fix.suggestions': 'შემოთავაზებების გამოყენება',
  /** Where a lint finding sits in the query, shown under its message */
  'vision.lint.position': 'ხაზი {{line}}, სვეტი {{column}}',
  /** Where a lint finding caused by a param's value is: the param, and the item in it (`type`, `types[1]`) */
  'vision.lint.position-param': 'პარამეტრები · {{param}}',
  /** Severity badge of a lint finding */
  'vision.lint.severity.error': 'შეცდომა',
  /** Severity badge of a lint finding */
  'vision.lint.severity.hint': 'მინიშნება',
  /** Severity badge of a lint finding */
  'vision.lint.severity.info': 'ინფორმაცია',
  /** Severity badge of a lint finding */
  'vision.lint.severity.warning': 'გაფრთხილება',
  /** Lint action writing the type, field or operator a schema finding suggests */
  'vision.lint.use-suggestion': 'გამოიყენე {{suggestion}}',
  /** Button in the request column's action bar that refetches automatically */
  'vision.live.button': 'პირდაპირი მიღება',
  /** Tooltip of the Live button while automatic refetching is off */
  'vision.live.button.start': 'ხელახლა მიიღე, როცა შედეგში არსებული დოკუმენტები შეიცვლება',
  /** Tooltip of the Stop live button, while the tab refetches automatically */
  'vision.live.button.stop':
    'შეწყვიტე მიღება, როცა შედეგში არსებული დოკუმენტები იცვლება. Fetch კვლავ მუშაობს მოთხოვნისას, იმ შედეგებისთვის, რომლებზეც დოკუმენტის ცვლილება არ მოქმედებს, მაგალითად now()',
  /** Error shown when the live connection breaks */
  'vision.live.error': 'პირდაპირი განახლებების კავშირი გაწყდა: {{message}}',
  /** The Live fetch button while the tab refetches automatically, stopping it */
  'vision.live.stop': 'პირდაპირის შეწყვეტა',
  /** Button in the Mutate panel adding a mutation to the list */
  'vision.mutate.add': 'მუტაციის დამატება',
  /** Adds a mutation creating a document, with the type of the result's first document */
  'vision.mutate.add.create': 'დოკუმენტის შექმნა',
  /** Adds a mutation deleting a document, its ID to fill in */
  'vision.mutate.add.delete': 'დოკუმენტის წაშლა',
  /** Adds a mutation deleting the documents of the shown result */
  'vision.mutate.add.delete-result': 'შედეგში არსებული დოკუმენტების წაშლა',
  /** Adds a mutation patching a document, its ID to fill in */
  'vision.mutate.add.patch': 'დოკუმენტის პატჩი',
  /** Adds a mutation patching the documents of the shown result */
  'vision.mutate.add.patch-result': 'შედეგში არსებული დოკუმენტების პატჩი',
  /** Shown once the mutations were applied */
  'vision.mutate.applied':
    'გამოყენებულია dataset-ში {{dataset}}, ტრანზაქცია: {{transactionId}}. შეცვლილი დოკუმენტები: {{count}}.',
  /** Button applying the mutations a dry run showed */
  'vision.mutate.apply': 'გამოყენება: {{dataset}}',
  /** Heading of the error shown when applying the mutations failed */
  'vision.mutate.apply-failed': 'მუტაციები არ გამოყენებულა',
  /** Next to Apply while the mutations as they are have had no dry run */
  'vision.mutate.apply-needs-preview':
    'გამოყენება აგზავნის იმას, რაც საცდელმა გაშვებამ აჩვენა: ჯერ გაუშვით ის.',
  /** Option giving array items without a _key one */
  'vision.mutate.auto-keys': 'დაემატოს _key მასივის იმ ელემენტებს, რომლებსაც არ აქვთ',
  /** Under the option giving array items a _key */
  'vision.mutate.auto-keys.description':
    'Studio-ს ის სჭირდება მასივის ყველა ელემენტზე, რომ დაარედაქტიროს.',
  /** Button showing a document's changes in the dry run */
  'vision.mutate.changes': 'ცვლილებები',
  /** Shown instead of a document's changes when they could not be loaded or rendered */
  'vision.mutate.changes-failed': 'ცვლილებების ჩვენება ვერ მოხერხდა.',
  /** Button retrying to show a document's changes */
  'vision.mutate.changes-retry': 'ხელახლა ცდა',
  /** What the Mutate panel does */
  'vision.mutate.description':
    'დაწერეთ მუტაციები ისე, როგორც მათ Mutations API იღებს, სიის სახით: create, createOrReplace, createIfNotExists, delete და patch, ID-ით ან GROQ მოთხოვნით. საცდელი გაშვება აჩვენებს, რას უზამდნენ ისინი თითოეულ დოკუმენტს, არაფრის შეცვლის გარეშე; გამოყენება კი მათ ერთ ტრანზაქციაში ჩაწერს dataset-ში თქვენი ანგარიშით.',
  /** What the API says went wrong with one of the mutations */
  'vision.mutate.failure-item': 'მუტაცია {{index}}: {{message}}',
  /** Tooltip and accessible label of the button opening the generate mutations field */
  'vision.mutate.generate.button': 'მუტაციების გენერირება',
  /** Explanation under the generate mutations field */
  'vision.mutate.generate.description':
    'Sanity Agent Actions წერს მუტაციებს თქვენი აღწერის, შედეგში არსებული დოკუმენტებისა და მათი ტიპების მიხედვით, ხოლო საცდელი გაშვება ამოწმებს თითოეულ მცდელობას; ყოველი მცდელობა ხარჯავს ერთ AI კრედიტს. ისინი ანაცვლებენ აქ არსებულ მუტაციებს, ხოლო გაუქმება მათ დააბრუნებს; არაფერი ჩაიწერება, სანამ არ გამოიყენებთ.',
  /** Shown when no mutations could be generated, above the reason */
  'vision.mutate.generate.failed': 'მუტაციების გენერირება ვერ მოხერხდა',
  /** Accessible label of the description field in the generate mutations bar */
  'vision.mutate.generate.label': 'რა უნდა გააკეთოს მუტაციებმა?',
  /** Placeholder of the description field in the generate mutations bar */
  'vision.mutate.generate.placeholder': 'შედეგში არსებული დოკუმენტების სათაური შეიცვალოს foobar-ით',
  /** Shown while the first attempt at the mutations is written */
  'vision.mutate.generate.progress': 'მუტაციები იწერება…',
  /** Shown while an attempt the dry run turned down is retried */
  'vision.mutate.generate.progress-retry': 'მუტაციები სწორდება (მცდელობა {{attempt}} {{max}}-დან)…',
  /** Under the dry run: the fields the diffs leave out */
  'vision.mutate.hiding': 'ცვლილებებში არ შედის {{fields}}, როგორც ისტორიაში.',
  /** Shown when the mutations are not valid JSON */
  'vision.mutate.invalid-json': 'მუტაციები არასწორი JSON-ია: {{message}}',
  /** Shown when a mutation does not name exactly one thing to do */
  'vision.mutate.invalid-mutation':
    'მუტაცია {{index}}-ს სჭირდება ზუსტად ერთი from: create, createOrReplace, createIfNotExists, delete ან patch.',
  /** Label of the mutations editor */
  'vision.mutate.mutations': 'მუტაციები',
  /** The dry run touched no documents */
  'vision.mutate.no-documents': 'მუტაციები არცერთ დოკუმენტს არ ეხება.',
  /** Shown when the JSON is not a list of mutations */
  'vision.mutate.not-a-list':
    'დაწერეთ მუტაციების სია, ერთი მუტაცია ან მოთხოვნის ტანი მუტაციების სიით.',
  /** Under the dry run when it touched more documents than it compares */
  'vision.mutate.not-shown':
    'დოკუმენტები, რომლებსაც ასევე შეეხო, მაგრამ აქ არ არის შედარებული: {{count}}',
  /** A document the mutations create */
  'vision.mutate.operation.create': 'შექმნა',
  /** A document the mutations delete */
  'vision.mutate.operation.delete': 'წაშლა',
  /** A document the mutations touch without changing its content */
  'vision.mutate.operation.none': 'ცვლილების გარეშე',
  /** A document the mutations change */
  'vision.mutate.operation.update': 'განახლება',
  /** Button running the mutations as a dry run */
  'vision.mutate.preview': 'საცდელი გაშვება',
  /** Heading of the error shown when the dry run failed */
  'vision.mutate.preview-failed': 'საცდელი გაშვება ვერ შესრულდა',
  /** Heading of the dry run's outcome */
  'vision.mutate.preview-heading': 'საცდელი გაშვება',
  /** Shown over a dry run made for other mutations, another dataset or other options */
  'vision.mutate.stale':
    'ამ საცდელი გაშვების შემდეგ მუტაციები, dataset ან პარამეტრები შეიცვალა. გაუშვით ხელახლა, რომ ისინი გამოიყენოს.',
  /** How many documents the dry run changes and leaves as they are */
  'vision.mutate.summary': 'შეცვლილი: {{changed}} · უცვლელი: {{unchanged}}',
  /** In the Response panel: whether a cache answered the query */
  'vision.network.cache': 'ქეში',
  /** The API CDN answered from its cache */
  'vision.network.cache.hit': 'დამთხვევა',
  /** Under the details of a CDN cache hit */
  'vision.network.cache.hit-explained':
    'CDN-მა უპასუხა ქეშირებული პასუხით, თქვენთან ახლოს მდებარე ლოკაციიდან; მოთხოვნა API-მდე არ მისულა.',
  /** The API CDN answered with a response this session had not seen */
  'vision.network.cache.miss': 'ვერ მოიძებნა, რამდენადაც ამ სესიას შეუძლია განსაზღვროს',
  /** The API answered, which caches nothing */
  'vision.network.cache.none': 'არცერთი, API ყველა მოთხოვნას ახალი კონტენტით პასუხობს',
  /** In the Response panel: the round trip, from sending the query to the end of the response */
  'vision.network.end-to-end-time': 'სრული დრო ბოლომდე',
  /** In the Response panel: the endpoint that answered */
  'vision.network.endpoint': 'უპასუხა',
  /** The live API answered */
  'vision.network.endpoint.api': 'API',
  /** The API CDN answered */
  'vision.network.endpoint.cdn': 'API CDN',
  /** In the Response panel: the time the query took on the server */
  'vision.network.execution-time': 'შესრულების დრო',
  /** In the Response panel: the HTTP method the query was sent with */
  'vision.network.method': 'მეთოდი',
  /** The query and its params went in the URL */
  'vision.network.method.get': 'GET, მოთხოვნითა და პარამეტრებით URL-ში',
  /** The query and its params went in the request body */
  'vision.network.method.post': 'POST, მოთხოვნითა და პარამეტრებით JSON ტანში',
  /** Under the method of a POST request: why the query was not sent in the URL */
  'vision.network.method.post-explained':
    'მოთხოვნა და პარამეტრები საძიებო პარამეტრების სახით {{size}} სიმბოლოა; {{limit}}-დან დაწყებული @sanity/client მათ JSON ტანში აგზავნის, რადგან API ზღუდავს URL-ის სიგრძეს. პარამეტრები URL-ში რჩება.',
  /** In the Response panel: the region the query ran in */
  'vision.network.region': 'მოთხოვნა შესრულდა რეგიონში',
  /** The response did not say where the query ran */
  'vision.network.region.unknown': 'არ არის მითითებული',
  /**
   * In the Response panel: the round trip and the time on the server
   * @deprecated no longer in use
   */
  'vision.network.timing': 'დრო',
  /** In the Response panel: the trace of the request, for Sanity support */
  'vision.network.trace': 'კვალის ID',
  /** Tooltip next to the endpoint in the Response panel while queries go to the API */
  'vision.network.use-cdn-hint':
    'მოთხოვნების CDN-ის საშუალებით გასაგზავნად ოპციებში ჩართეთ „Use the API CDN“.',
  /** Names the info button that shows how to send queries through the API CDN */
  'vision.network.use-cdn-hint.label': 'API CDN-ის შესახებ',
  /** Label of the browser's marker on the Response panel's globe, placed from its time zone */
  'vision.network.you': 'თქვენ',
  /** Heading of the API version list's dated versions, below its Today option */
  'vision.options.api-version.dated': 'დათარიღებული ვერსიები',
  /** Under vX in the API version list */
  'vision.options.api-version.experimental': 'ექსპერიმენტული',
  /** Under v1 in the API version list */
  'vision.options.api-version.legacy': 'მოძველებული, არ არის რეკომენდებული',
  /** Under the first option of the API version list, which is today's date */
  'vision.options.api-version.today': 'დღეს',
  /** Under the API version content variants need, in the API version list */
  'vision.options.api-version.variants': 'საჭიროა ვარიანტებისთვის',
  /** The first and default option of the dataset, perspective and variant menus, which follows the workspace and navbar */
  'vision.options.auto': 'ავტო',
  /** What a picker's button shows while Auto is selected; the name is what Auto resolves to */
  'vision.options.auto.button': 'ავტო ({{name}})',
  /** Label of the Options field that holds the API CDN switch */
  'vision.options.caching-label': 'ქეშირება',
  /** Under the dataset menu's Auto option: the workspace's dataset, which it follows */
  'vision.options.dataset.auto.subtitle': 'სამუშაო სივრცის dataset: {{dataset}}',
  /** Shown in the dataset menu when the search matches no dataset */
  'vision.options.dataset.no-matches': 'არცერთი dataset არ ემთხვევა',
  /** Heading of the dataset menu's datasets no workspace of this project uses */
  'vision.options.dataset.other-datasets': 'სხვა dataset-ები',
  /** Placeholder of the search field at the top of the dataset menu */
  'vision.options.dataset.search-placeholder': 'dataset-ების ძებნა',
  /** Heading of the dataset menu's datasets the other workspaces of this project use */
  'vision.options.dataset.workspace-datasets': 'სამუშაო სივრცის dataset-ები',
  /** Label for the "Include content source map" switch */
  'vision.options.include-source-map': 'კონტენტის წყაროს რუკის ჩართვა',
  /** Description for the "Include content source map" switch, in its info tooltip */
  'vision.options.include-source-map.description':
    'პასუხს ამატებს resultSourceMap-ს, რომელიც ნაჩვენებია Content Source Map ჩანართში.',
  /** Under the perspective menu's Auto option; the name is the navbar's perspective */
  'vision.options.perspective.auto.subtitle': 'მიჰყვება studio-ს: {{name}}',
  /** Under the perspective menu's API default option while the API version does not parse */
  'vision.options.perspective.default.subtitle': 'რასაც API ვერსია ნაგულისხმევად იყენებს',
  /**
   * Under the perspective menu's API default option: the perspective the API applies to a query
   * without one, for the selected API version
   */
  'vision.options.perspective.default.subtitle-for-version':
    'ნაგულისხმევია {{perspective}} API ვერსიაზე {{apiVersion}}',
  /** Names the help button beside the perspective menu, which explains perspectives */
  'vision.options.perspective.help': 'perspective-ების შესახებ',
  /** Heading of the perspective menu's group of perspectives only Vision offers */
  'vision.options.perspective.more': 'მეტი perspective',
  /** Shown in the perspective menu when the search matches no perspective */
  'vision.options.perspective.no-matches': 'არცერთი perspective არ ემთხვევა',
  /**
   * Notice in Options while the API version is too old for any perspective, so queries go out
   * without one. The perspective is named as the perspective select names it; the required
   * version is the first one that takes perspectives.
   */
  'vision.options.perspective.not-sent':
    '{{perspective}} perspective არ იგზავნება: API-ის ვერსია {{apiVersion}} არ უჭერს მხარს perspective-ებს, ამიტომ მოთხოვნები მის გარეშე სრულდება. გამოსაყენებლად გამოიყენეთ {{requiredApiVersion}} ან უფრო ახალი.',
  /**
   * Notice in Options while the API version is too old for release perspectives (a pinned
   * release, scheduled drafts), so queries go out without a perspective. The required version is
   * the first one that takes releases in a perspective.
   */
  'vision.options.perspective.not-sent-release':
    '{{perspective}} perspective არ იგზავნება: API-ის ვერსია {{apiVersion}} არ უჭერს მხარს რელიზის perspective-ებს, ამიტომ მოთხოვნები მის გარეშე სრულდება. გამოსაყენებლად გამოიყენეთ {{requiredApiVersion}} ან უფრო ახალი.',
  /** Under the perspective menu's raw option */
  'vision.options.perspective.raw.subtitle':
    'ყველა დოკუმენტი, როგორც არის შენახული, დრაფტებისა და ვერსიების ჩათვლით',
  /** Placeholder of the search field at the top of the perspective menu */
  'vision.options.perspective.search-placeholder': 'perspective-ების ძებნა',
  /** Label of the switch that sends queries to the API CDN */
  'vision.options.use-cdn': 'გამოიყენეთ API CDN',
  /** Note in the API CDN switch's info tooltip while the studio signs in with a cookie */
  'vision.options.use-cdn.anonymous':
    'ეს studio შემოგყავთ cookie-ით, რომელსაც API CDN არასოდეს იღებს: ის პასუხობს ანონიმური ვიზიტორივით, იმით, რასაც საჯარო dataset აჩვენებს.',
  /**
   * Why the API CDN is asked for but not used: the perspective is the one the perspective
   * select shows, such as "Global (drafts)"
   */
  'vision.options.use-cdn.blocked':
    'API CDN არ ემსახურება დრაფტებსა და რელიზებს, ამიტომ {{perspective}} perspective-ის მოთხოვნები API-ზე მიდის. published-ით ან raw-ით ისინი CDN-ს იყენებენ.',
  /** Heading of the notice shown while the perspective keeps queries off the API CDN */
  'vision.options.use-cdn.blocked.title': 'მოთხოვნები მიდის API-ზე და არა CDN-ზე',
  /** Description of the API CDN switch, in its info tooltip */
  'vision.options.use-cdn.description':
    'მოთხოვნას უგზავნის API CDN-ს, როგორც useCdn: true @sanity/client-ში, published და raw perspective-ებით: დრაფტები და რელიზები ყოველთვის API-ზე მიდის. მისი პასუხები keш-დება დაახლოებით ერთ წუთამდე; Response პანელი აჩვენებს, როდის მოვიდა პასუხი keшიდან.',
  /** The short line under the API CDN switch; the rest is in its tooltip */
  'vision.options.use-cdn.summary': 'keшირებული პასუხები published-სა და raw-სთვის',
  /** Button in the API CDN notice switching the tab to the published perspective */
  'vision.options.use-cdn.use-published': 'გამოიყენეთ published perspective',
  /** Label of the variant field */
  'vision.options.variant-label': 'ვარიანტი',
  /** Under the variant menu's Auto option; the name is the navbar's variant */
  'vision.options.variant.auto.subtitle': 'მიჰყვება studio-ს: {{name}}',
  /** Under the variant menu's Auto option while the navbar has no variant selected */
  'vision.options.variant.auto.subtitle-none': 'მიჰყვება studio-ს, რომელშიც არცერთია არჩეული',
  /** Variant option sending no variant */
  'vision.options.variant.none': 'არცერთი',
  /** Under the variant menu's None option */
  'vision.options.variant.none.subtitle': 'მოთხოვნები ვარიანტის გარეშე',
  /**
   * Accessible name of the chip in the request column's action bar while the tab queries another
   * dataset than the workspace; the chip shows a database icon and the dataset name
   */
  'vision.overrides.dataset.button': 'Dataset {{dataset}}',
  /** Tooltip of the dataset override chip */
  'vision.overrides.dataset.tooltip':
    'Dataset {{dataset}} განსხვავდება workspace-ის dataset-ისგან {{workspaceDataset}}. შესაცვლელად აირჩიეთ პარამეტრებში.',
  /**
   * Accessible name of the chip in the request column's action bar while the tab's perspective
   * differs from the navbar's; the chip shows the perspective menu's icon and the perspective name
   */
  'vision.overrides.perspective.button': 'Perspective {{perspective}}',
  /** Tooltip of the perspective override chip; both names as the perspective select shows them */
  'vision.overrides.perspective.tooltip':
    'Perspective {{perspective}} განსხვავდება გლობალური perspective-ისგან {{globalPerspective}}. შესაცვლელად აირჩიეთ პარამეტრებში.',
  /** Chip in the request column's action bar while the tab sends no variant but the navbar has one */
  'vision.overrides.variant.button': 'ვარიანტის გარეშე',
  /** Tooltip of the variant override chip */
  'vision.overrides.variant.tooltip':
    'მოთხოვნები ვარიანტს არ აგზავნის, რაც განსხვავდება გლობალური ვარიანტისგან {{variant}}. შესაცვლელად აირჩიეთ პარამეტრებში.',
  /** Accessible label for collapsing a bottom panel */
  'vision.panel.collapse': 'პანელის ჩაკეცვა',
  /** Label of the Delta tab in the response panel, which tests the query in delta mode */
  'vision.panel.delta': 'Delta',
  /** Accessible label for expanding a bottom panel */
  'vision.panel.expand': 'პანელის გაშლა',
  /** Label of the "Explain" tab in the response panel: the query plan and an explanation */
  'vision.panel.explain': 'ახსნა',
  /** Label of the Functions tab in the request panel */
  'vision.panel.functions': 'ფუნქციები',
  /** Label of the "History" tab in the response panel */
  'vision.panel.history': 'ისტორია',
  /** Label of the "Lint" tab in the request panel, listing the query's lint findings */
  'vision.panel.lint': 'Lint',
  /** Label of the Lint tab when the query has findings. `count` is how many */
  'vision.panel.lint-count': 'Lint ({{count}})',
  /** Label of the Mutate tab in the response panel, which runs and applies mutations */
  'vision.panel.mutate': 'Mutate',
  /** Label of the "Options" panel in the request column */
  'vision.panel.options': 'პარამეტრები',
  /** Label of the "Response" tab in the response panel */
  'vision.panel.response': 'პასუხი',
  /** Label of the "Content Source Map" tab in the response panel */
  'vision.panel.source-map': 'Content Source Map',
  /** Button adding an item to a list param in the params form */
  'vision.params-form.add-item': 'ელემენტის დამატება',
  /** Placeholder of a params form field that takes any JSON value */
  'vision.params-form.any-placeholder':
    'ნებისმიერი JSON მნიშვნელობა; სხვა ტექსტი იგზავნება სტრიქონად',
  /** Accessible label of the button setting a param the query treats as optional to null */
  'vision.params-form.clear': '${{name}}-ის null-ზე დაყენება',
  /** Accessible label of the info icon showing a params form field's type and usages */
  'vision.params-form.details': '${{name}}-ის შესახებ',
  /** Shown in the params form when the query uses no params */
  'vision.params-form.empty': 'მოთხოვნა პარამეტრებს არ იყენებს. თითოეული $name აქ ველს მიიღებს.',
  /** Shown in the params form while the params JSON cannot be parsed */
  'vision.params-form.invalid-json':
    'პარამეტრები არასწორი JSON-ია. აქ სარედაქტიროდ გაასწორეთ ისინი JSON ხედში.',
  /** A boolean param's value is not true or false; it is sent anyway */
  'vision.params-form.invalid.boolean': 'არ არის true ან false; გაიგზავნა როგორც {{value}}',
  /** A document type param's value is not a document type of the workspace; it is sent anyway */
  'vision.params-form.invalid.document-type':
    'ეს სამუშაო სივრცეში დოკუმენტის ტიპი არ არის; მაინც გაიგზავნა',
  /** A whole number param (a slice bound, a count, a field of whole numbers) holds a fraction */
  'vision.params-form.invalid.integer': 'არ არის მთელი რიცხვი; მაინც გაიგზავნა',
  /** A list param's value is not a list; it is sent anyway */
  'vision.params-form.invalid.list': 'არ არის სია; გაიგზავნა როგორც {{value}}',
  /** A number param's value is above the largest value the query or the schema takes */
  'vision.params-form.invalid.max': 'მეტია ვიდრე {{max}}; მაინც გაიგზავნა',
  /** A number param's value is below the smallest value the query or the schema takes */
  'vision.params-form.invalid.min': 'ნაკლებია ვიდრე {{min}}; მაინც გაიგზავნა',
  /** A number param's value is not a number; it is sent anyway */
  'vision.params-form.invalid.number': 'არ არის რიცხვი; გაიგზავნა ტექსტად',
  /** A param's value is not one of the values the schema allows; it is sent anyway */
  'vision.params-form.invalid.option': 'არ არის ცნობილი მნიშვნელობებიდან; მაინც გაიგზავნა',
  /** A text param's value is not text; it is sent anyway */
  'vision.params-form.invalid.string': 'არ არის ტექსტი; გაიგზავნა როგორც {{value}}',
  /** Accessible label of an item input of a list param in the params form */
  'vision.params-form.item-label': '${{name}}, ელემენტი {{index}}',
  /** Placeholder of an item input of a list param in the params form */
  'vision.params-form.item-placeholder': 'ელემენტი',
  /**
   * Shown under a list param in the Form view when it has more items than the form renders.
   * Switch to the JSON view to edit the rest.
   */
  'vision.params-form.list-truncated':
    'ნაჩვენებია პირველი {{shown}} ელემენტი {{count}}-დან. დანარჩენის ჩასასწორებლად გადართეთ JSON-ზე.',
  /** Shown in the params form when the workspace schema could not be read */
  'vision.params-form.no-schema':
    'ტიპები მხოლოდ მოთხოვნიდან მოდის: workspace-ის სქემის წაკითხვა ვერ მოხერხდა.',
  /** Shown in the params form while the params JSON is valid but not an object, such as a list; fields would replace it */
  'vision.params-form.not-an-object':
    'პარამეტრები არ არის JSON ობიექტი, ამიტომ იგზავნება {}. აქ სარედაქტიროდ JSON ხედში შეცვალეთ ისინი ობიექტად.',
  /** Placeholder of a params form field without a value, and the state of an unset boolean */
  'vision.params-form.not-set': 'არ არის დაყენებული',
  /** Placeholder of a params form field whose param is null; typing sends text instead */
  'vision.params-form.null': 'null',
  /** Accessible label of the preview of an object param, which opens a dialog to edit its keys */
  'vision.params-form.object.edit': '{{name}}-ის რედაქტირება',
  /** In the dialog of an object param whose keys are neither read by the query nor set */
  'vision.params-form.object.empty':
    'მოთხოვნა ამ პარამეტრის არცერთ გასაღებს არ კითხულობს. დასამატებლად გამოიყენეთ პარამეტრების JSON.',
  /** Button removing a param the query does not use from the params */
  'vision.params-form.remove': 'წაშლა',
  /** Button removing every param the query does not use from the params */
  'vision.params-form.remove-all': 'ყველას წაშლა',
  /** Accessible label of the button removing an item from a list param */
  'vision.params-form.remove-item': 'ელემენტის წაშლა',
  /** Tooltip of the alert icon of a params form field whose param has no value */
  'vision.params-form.required':
    'მოთხოვნა ვერ შესრულდება, სანამ ამ პარამეტრს მნიშვნელობა არ ექნება',
  /** Shown in the params form when the query does not parse */
  'vision.params-form.syntax-error':
    'მოთხოვნა არ იკითხება, ამიტომ მისი პარამეტრები ტიპების გარეშე ჩანს.',
  /** In the details tooltip of a params form field: the type of value the query expects */
  'vision.params-form.type-detail': 'ტიპი: {{type}}',
  /** Type hint of a params form field: any JSON value */
  'vision.params-form.type.any': 'ნებისმიერი JSON მნიშვნელობა',
  /** Type hint of a params form field: true or false */
  'vision.params-form.type.boolean': 'true ან false',
  /** Type hint of a params form field: an ISO 8601 date and time */
  'vision.params-form.type.datetime': 'თარიღი და დრო (ISO 8601)',
  /** Type hint of a params form field: a document ID */
  'vision.params-form.type.document-id': 'დოკუმენტის ID',
  /** Type hint of a params form field: one of the workspace's document types */
  'vision.params-form.type.document-type': 'დოკუმენტის ტიპი',
  /** Type hint of a params form field: a whole number */
  'vision.params-form.type.integer': 'მთელი რიცხვი',
  /** Type hint of a params form field: a list of values */
  'vision.params-form.type.list': 'სია, თითოეული {{type}}',
  /** Type hint of a params form field: a number with a largest value */
  'vision.params-form.type.max': '{{type}}, მაქსიმუმ {{max}}',
  /** Type hint of a params form field: a number with a smallest value */
  'vision.params-form.type.min': '{{type}}, მინიმუმ {{min}}',
  /** Type hint of a params form field: a number */
  'vision.params-form.type.number': 'რიცხვი',
  /** Type hint of a params form field: an object whose keys the query reads */
  'vision.params-form.type.object': 'ობიექტი',
  /** Type hint of a params form field: one of the values the schema allows */
  'vision.params-form.type.options': '{{type}}, ერთ-ერთი {{count}} მნიშვნელობიდან',
  /** Type hint of a params form field: a number between a smallest and a largest value */
  'vision.params-form.type.range': '{{type}}, {{min}}-დან {{max}}-მდე',
  /** Type hint of a params form field: text */
  'vision.params-form.type.string': 'ტექსტი',
  /** Accessible label of the info icon by the unused params heading, about where types come from */
  'vision.params-form.types-details': 'პარამეტრების ტიპების შესახებ',
  /** Heading of the params the query does not use, listed in the params form */
  'vision.params-form.unused': 'მოთხოვნა არ იყენებს',
  /** Before the expressions that use a param, in the params form */
  'vision.params-form.used-in': 'გამოიყენება აქ:',
  /** Accessible label of the `…` menu next to the params view tabs */
  'vision.params.actions': 'პარამეტრების მოქმედებები',
  /** Accessible label of the button next to the params view tabs that copies the params */
  'vision.params.copy': 'პარამეტრების კოპირება',
  /** Accessible name of the params JSON editor */
  'vision.params.editor': 'მოთხოვნის პარამეტრები, JSON',
  /** Menu item in the params `…` menu exporting TypeScript types for the params */
  'vision.params.export-typescript': 'TypeScript-ის ექსპორტი…',
  /** Tooltip of the params export menu items when the query uses no params */
  'vision.params.export-unavailable':
    'მოთხოვნა არ იყენებს პარამეტრებს, რომლებისთვისაც ტიპების ექსპორტი შეიძლებოდეს',
  /** Menu item in the params `…` menu exporting a Zod schema for the params */
  'vision.params.export-zod': 'Zod-ის ექსპორტი…',
  /** Note at the top of the dialog exporting types for the params */
  'vision.params.export.source':
    'განსაზღვრულია იმის მიხედვით, თუ როგორ იყენებს მოთხოვნა თითოეულ პარამეტრს, სამუშაო სივრცის სქემის საფუძველზე, ისევე, როგორც პარამეტრების ფორმა განსაზღვრავს მათ ტიპებს.',
  /** Shown in the params export dialog when the workspace schema could not be read */
  'vision.params.export.source-no-schema':
    'განსაზღვრულია იმის მიხედვით, თუ როგორ იყენებს მოთხოვნა თითოეულ პარამეტრს. სამუშაო სივრცის სქემის წაკითხვა ვერ მოხერხდა, ამიტომ ველებთან შედარებული პარამეტრები ტიპიზებულია მხოლოდ იმდენად, რამდენსაც მოთხოვნა გვეუბნება.',
  /** Caution in the params export dialog when the query does not parse */
  'vision.params.export.syntax-error':
    'მოთხოვნა არ გარჩევადია, ამიტომ მისი პარამეტრები ტიპით unknown რჩება, სანამ ის გასწორდება.',
  /** Title of the dialog exporting TypeScript types for the params */
  'vision.params.export.title-typescript': 'პარამეტრების ექსპორტი TypeScript-ის სახით',
  /** Title of the dialog exporting a Zod schema for the params */
  'vision.params.export.title-zod': 'პარამეტრების ექსპორტი Zod-ის სახით',
  /** Accessible label of the button next to the params view menu that reformats the params JSON */
  'vision.params.format': 'პარამეტრების ფორმატირება',
  /** Accessible label of the params view dropdown, with the view it shows such as JSON */
  'vision.params.view.button': 'პარამეტრების რედაქტირება როგორც: {{view}}',
  /** Menu item editing the params as a form inferred from the query */
  'vision.params.view.form': 'ფორმა',
  /** Menu item editing the params as JSON */
  'vision.params.view.json': 'JSON',
  /** Accessible label of the menu switching how the params are edited */
  'vision.params.view.label': 'პარამეტრების რედაქტირება როგორც',
  /** Toast shown after a query URL was pasted and loaded into the tab */
  'vision.paste.parsed': 'მოთხოვნა ჩაიტვირთა ჩასმული URL-დან',
  /** Toast shown after a curl command for a query was pasted and loaded into the tab */
  'vision.paste.parsed-curl': 'მოთხოვნა ჩაიტვირთა ჩასმული cURL ბრძანებიდან',
  /** Toast shown when a pasted URL used a content variant the tab does not send */
  'vision.paste.unavailable-variant':
    'ჩასმულ URL-ში გამოყენებული იყო "{{variant}}" ვარიანტი; მოთხოვნის მასთან გასაშვებად აირჩიეთ ის ნავიგაციის პანელში.',
  /** Toast shown when the dataset of a pasted URL is not available here */
  'vision.paste.unknown-dataset':
    'ჩასმულ URL-ში მითითებული dataset "{{dataset}}" აქ ხელმისაწვდომი არ არის, ამიტომ რჩება მიმდინარე.',
  /** Toast shown when the perspective of a pasted URL cannot be used */
  'vision.paste.unsupported-perspective':
    'ჩასმულ URL-ში მითითებული perspective აქ მხარდაჭერილი არ არის, ამიტომ მიმდინარე რჩება.',
  /** Toast shown when a pasted URL used a content variant, but this workspace has variants switched off */
  'vision.paste.variants-disabled':
    'ჩასმულ URL-ში გამოყენებული იყო ვარიანტი „{{variant}}“; ამ სამუშაო სივრცეში ვარიანტები გამორთულია, ამიტომ მოთხოვნა მის გარეშე სრულდება.',
  /** Accessible label for the query actions menu */
  'vision.query.actions': 'მოთხოვნის მოქმედებები',
  /** Tooltip when automatic refetching is not available for the API version */
  'vision.query.auto-refetch.unsupported':
    'ავტომატური ხელახალი მოძიებისთვის საჭიროა API ვერსია v2021-03-25 ან უფრო ახალი.',
  /** Accessible label of the button in the query editor's corner that copies the query */
  'vision.query.copy': 'მოთხოვნის კოპირება',
  /** Accessible name of the query editor */
  'vision.query.editor': 'GROQ მოთხოვნა',
  /** Menu item opening the export query dialog */
  'vision.query.export': 'მოთხოვნის ექსპორტი…',
  /** Accessible label of the button in the query editor's corner that reformats the query */
  'vision.query.format': 'მოთხოვნის ფორმატირება',
  /** Toast shown when the query could not be reformatted */
  'vision.query.prettify.failed': 'მოთხოვნის ფორმატირება ვერ მოხერხდა',
  /** The Fetch button while a fetch is running, stopping it; paired with Stop live */
  'vision.query.stop': 'შეჩერება',
  /** Tooltip and accessible label of the Stop button, which stops the running fetch only */
  'vision.query.stop.description': 'მოძიების შეჩერება',
  /**
   * Button next to Fetch in the classic tool that switches to the redesigned one
   * @deprecated no longer in use
   */
  'vision.redesign.try': 'სცადეთ ახალი დიზაინი',
  /**
   * Tooltip of the button next to Fetch in the classic tool that switches to the redesign
   * @deprecated no longer in use
   */
  'vision.redesign.try.description':
    'გადართვა განახლებულ Vision-ზე (ბეტა). ნებისმიერ დროს შეგიძლიათ უკან დაბრუნება გვერდითი პანელიდან.',
  /** Empty state of the response panel before anything was fetched */
  'vision.response.empty': 'ჯერ არაფერი მოძიებულა',
  /** Label for the payload size in the response tab */
  'vision.response.payload-size': 'მონაცემების ზომა',
  /** Label for the sync tags in the response tab */
  'vision.response.sync-tags': 'სინქრონიზაციის ტეგები',
  /** Shown when the response carried no sync tags */
  'vision.response.sync-tags.none': 'პასუხში სინქრონიზაციის ტეგები არ არის',
  /** Tooltip of a sync tag that stands for the whole of another dataset, read through a cross-dataset reference */
  'vision.response.sync-tags.other-dataset':
    'ეს ტეგი მოიცავს dataset-ს „{{dataset}}“ მთლიანად, რომელიც იკითხება dataset-ებს შორის მითითებით. Sanity Live-ის ან live fetch-ის გამოყენებისას, ამ dataset-ში ნებისმიერი ცვლილება იწვევს ხელახალ მოძიებას.',
  /** Under the sync tags when some of them stand for nothing the lookup could find */
  'vision.response.sync-tags.partly-resolved':
    '{{total}} სინქრონიზაციის ტეგიდან {{count}} ვერ ამოიცნო და ისინი ნაჩვენებია ისე, როგორც მივიღეთ.',
  /** Under the sync tags when looking up what they stand for failed */
  'vision.response.sync-tags.resolve-failed':
    'სინქრონიზაციის ტეგების გარჩევა ვერ მოხერხდა: {{message}}',
  /** Under the sync tags while the lookup of what they stand for is running */
  'vision.response.sync-tags.resolving': 'სინქრონიზაციის ტეგები განიხილება…',
  /** Tooltip of the Sync tags label while it shows what the tags stand for */
  'vision.response.sync-tags.show-raw': 'სინქრონიზაციის ტეგების ჩვენება ორიგინალი სახით',
  /** Tooltip of the Sync tags label while it shows the tags as they came */
  'vision.response.sync-tags.show-resolved': 'ვაჩვენოთ, რას აღნიშნავენ სინქრონიზაციის ტეგები',
  /** Tooltip of a sync tag the lookup could not resolve */
  'vision.response.sync-tags.unresolved':
    'გაურკვეველია: არც ერთი ტიპი, slug, დოკუმენტი ან dataset, რომელსაც მოთხოვნა ადარებს ან კითხულობს, ამ ტეგით არ გამოეხმაურა ძიების {{budget}} ცდის ფარგლებში.',
  /** Tooltip of the sync tag that stands for the whole dataset, the `*` or `ALL` tag */
  'vision.response.sync-tags.wildcard':
    'ეს ტეგი მოიცავს მთლიან dataset-ს. Sanity Live-ის ან live fetch-ის გამოყენებისას, dataset-ში ნებისმიერი ცვლილება იწვევს ხელახალ მოძიებას.',
  /** Under the query URL when the request went out as a POST body rather than that URL */
  'vision.response.url.sent-as-post':
    'გაიგზავნა POST სხეულით: მოთხოვნა და პარამეტრები URL-ისთვის ზედმეტად გრძელია, ამიტომ @sanity/client-მა ისინი JSON-ად გაგზავნა. ამ URL-ის Vision-ში ჩასმა მაინც ჩატვირთავს მოთხოვნას.',
  /** Toast shown after the whole result was copied from the result tree or graph */
  'vision.result.copied': 'შედეგი დაკოპირდა გაცვლის ბუფერში',
  /** Toast shown after a value in the result was copied, with its path such as [0].author.name */
  'vision.result.copied-value': 'დაკოპირდა {{path}}',
  /**
   * Button in the result's action bar copying the result as JSON
   * @deprecated no longer in use
   */
  'vision.result.copy': 'შედეგის კოპირება',
  /** Button next to each property in the result tree, copying its value */
  'vision.result.copy-value': 'მნიშვნელობის კოპირება',
  /** Toast confirming the document list copied a document's ID */
  'vision.result.documents.copied-id': 'დაკოპირდა {{id}}',
  /** Button on a row of the document list copying the document's ID */
  'vision.result.documents.copy-id': 'ID-ის კოპირება',
  /** Empty state of a document list whose result lists no documents */
  'vision.result.documents.empty': 'შედეგში დოკუმენტები არ არის',
  /** Button in the document list that has Agent Actions change the query for the list to show it */
  'vision.result.documents.fit': 'მოთხოვნის განახლება AI-ით',
  /** Shown beside the button over a list whose rows lack attributes the list shows, which it names */
  'vision.result.documents.fit.description':
    'ამ მწკრივებს არ აქვთ {{fields}}. Agent Actions-ს შეუძლია დაამატოს ისინი მოთხოვნაში, ფილტრისა და კომენტარების შენარჩუნებით; ყოველი მცდელობა ხარჯავს ერთ AI კრედიტს.',
  /** Shown under the expected shape when the result is not a document list */
  'vision.result.documents.fit.description-invalid':
    'Agent Actions-ს შეუძლია შეცვალოს მოთხოვნა დოკუმენტების ჩამოსათვლელად, ფილტრისა და კომენტარების შენარჩუნებით; ყოველი მცდელობა ხარჯავს ერთ AI კრედიტს.',
  /** Shown when the query could not be changed for the document list, above the reason */
  'vision.result.documents.fit.failed': 'მოთხოვნის განახლება ვერ მოხერხდა',
  /** Shown while the first attempt at the query for the document list is written */
  'vision.result.documents.fit.progress': 'სიისთვის მოთხოვნა ახლდება…',
  /** Shown when some items of the result have no _id, with how many and how many items there are */
  'vision.result.documents.invalid.missing-id':
    '{{total}} ელემენტიდან {{count}} ელემენტს არ აქვს _id, ამიტომ Documents მათ ჩამონათვალში ვერ აჩვენებს. _id სავალდებულოა. _type, title, subtitle და media არასავალდებულოა. მოსალოდნელი სტრუქტურა:',
  /** Shown when the result is not an array, so Documents cannot list it */
  'vision.result.documents.invalid.not-array':
    'ეს შედეგი არ არის მასივი, ამიტომ Documents ვერ ჩამოთვლის მას. _id სავალდებულოა. _type, title, subtitle და media არასავალდებულოა. მოსალოდნელი სტრუქტურა:',
  /** Button on a row of the document list opening the document in a new browser tab */
  'vision.result.documents.open-new-tab': 'ახალ ჩანართში გახსნა',
  /** Tooltip and accessible label of the button after an `_id` or `_ref` in the result tree, opening that document */
  'vision.result.edit-document': 'დოკუმენტის რედაქტირება',
  /** Accessible name of the read-only editor showing the result as JSON */
  'vision.result.editor': 'შედეგი, JSON',
  /** Empty state of the result view */
  'vision.result.empty': 'შედეგის სანახავად გაუშვით მოთხოვნა',
  /** Menu item saving the result as a CSV file */
  'vision.result.export-csv': 'შენახვა CSV-ად…',
  /** Menu item saving the result as a JSON file */
  'vision.result.export-json': 'შენახვა JSON-ად…',
  /** Menu item opening the TypeScript export dialog */
  'vision.result.export-typescript': 'TypeScript-ის ექსპორტი…',
  /** Menu item opening the Zod export dialog */
  'vision.result.export-zod': 'Zod-ის ექსპორტი…',
  /** Button on a graph node hiding the objects and arrays it holds */
  'vision.result.graph.collapse': 'შიგთავსის დამალვა',
  /** Button on a collapsed graph node showing the objects and arrays it holds again */
  'vision.result.graph.expand': 'მასში შემავალი ობიექტებისა და მასივების ჩვენება ({{count}})',
  /** Button fitting the whole graph in view */
  'vision.result.graph.fit': 'ხედში ჩატევა',
  /** Accessible label of the graph, saying how to move around in it */
  'vision.result.graph.label':
    'შედეგის გრაფი: გადასაადგილებლად გადაათრიეთ, გასადიდებლად გადაახვიეთ; ფოკუსის დროს ისრები ამოძრავებს, + და - ცვლის მასშტაბს, 0 ჩატევს ხედში',
  /** Ends the note on a graph that leaves part of this result out */
  'vision.result.graph.left-out-hint': 'ხის და JSON ხედები ყველაფერს აჩვენებს.',
  /** The last row of a graph node with more entries than it lists */
  'vision.result.graph.more': '… კიდევ {{count}}',
  /** Note on a graph of a result with more objects and arrays than it draws */
  'vision.result.graph.node-limit': 'დახატულია მხოლოდ პირველი {{nodes}} ობიექტი და მასივი.',
  /**
   * Note on a graph whose objects or arrays have more entries than it lists; the nodes are the
   * ones in this result, each with its number of entries
   */
  'vision.result.graph.partial': '{{nodes}}-ისთვის ნაჩვენებია მხოლოდ პირველი {{rows}} ჩანაწერი.',
  /** After the objects and arrays the note names, how many more list only their first entries */
  'vision.result.graph.partial.more': 'და კიდევ {{count}}',
  /** An object or array in the note, with how many entries it has (always more than listed) */
  'vision.result.graph.partial.node': '{{name}} ({{entries}} ჩანაწერი)',
  /** Title of the graph node of the result itself */
  'vision.result.graph.root': 'შედეგი',
  /** Button zooming into the graph */
  'vision.result.graph.zoom-in': 'გაზრდა',
  /** Button zooming out of the graph */
  'vision.result.graph.zoom-out': 'დაპატარავება',
  /** Tooltip and accessible label of the result header's menu of export and save options */
  'vision.result.more-actions': 'მეტი მოქმედება',
  /** Accessible label of the result view dropdown, with the view it shows such as JSON */
  'vision.result.view.button': 'შედეგის ხედი: {{view}}',
  /** View listing a result shaped `*[]{_id, _type, title?, subtitle?, media?}` as document previews */
  'vision.result.view.documents': 'დოკუმენტები',
  /** View showing the result as a graph of its objects and arrays */
  'vision.result.view.graph': 'გრაფიკი',
  /** View showing the result as indented JSON text, to select and copy from */
  'vision.result.view.json': 'JSON',
  /** Accessible label of the menu that switches how the result shows */
  'vision.result.view.label': 'შედეგის ხედი',
  /** View showing the result as a tree to browse */
  'vision.result.view.tree': 'ხე',
  /** Empty state of the Shared tabs and Restore tabs drawers when the search matches nothing */
  'vision.saved.empty-search': 'თქვენი ძიების შესაბამისი ჩანართები არ მოიძებნა',
  /** Toast shown when a shared link names an API version that does not exist */
  'vision.saved.link-invalid-api-version':
    'ამ გაზიარებული ბმულის გახსნა ვერ მოხერხდა: "{{apiVersion}}" არ არის API-ის სწორი ვერსია.',
  /** Toast shown when a shared link has a parameter whose value is not valid JSON */
  'vision.saved.link-invalid-params':
    'ამ გაზიარებული ბმულის გახსნა ვერ მოხერხდა: პარამეტრის "{{param}}" მნიშვნელობა არ არის სწორი JSON.',
  /** Toast shown when a shared link carries no query */
  'vision.saved.link-missing-query':
    'ამ გაზიარებული ბმულის გახსნა ვერ მოხერხდა: მას არ აქვს მოთხოვნა.',
  /** Toast shown when a shared link is not the URL of a Content Lake query */
  'vision.saved.link-not-a-query-url':
    'ამ გაზიარებული ბმულის გახსნა ვერ მოხერხდა: ეს არ არის მოთხოვნის URL.',
  /** Menu item loading a shared tab into the active tab */
  'vision.saved.load-in-current-tab': 'ჩატვირთვა მიმდინარე ჩანართში',
  /** Menu item opening a shared tab in a new tab */
  'vision.saved.open-in-new-tab': 'გახსნა ახალ ჩანართში',
  /** Toast shown when saved queries were opened as tabs, which happens once in each browser */
  'vision.saved.opened-as-tabs': 'შენახული მოთხოვნები გაიხსნა ჩანართებად: {{count}}',
  /** Menu item renaming a shared tab */
  'vision.saved.rename': 'გადარქმევა',
  /** Toast shown when an opened shared tab used a content variant the tab does not send */
  'vision.saved.unavailable-variant':
    'ეს გაზიარებული ჩანართი იყენებდა ვარიანტს "{{variant}}"; მოთხოვნის მასთან გასაშვებად აირჩიეთ ის ნავიგაციის ზოლში.',
  /** Toast shown when an opened shared tab names a dataset that is not available here */
  'vision.saved.unknown-dataset':
    'ამ გაზიარებული ჩანართის dataset "{{dataset}}" აქ მიუწვდომელია, ამიტომ მიმდინარე რჩება.',
  /** Toast shown when an opened shared tab used a content variant, but this workspace has variants switched off */
  'vision.saved.variants-disabled':
    'ეს გაზიარებული ჩანართი იყენებდა ვარიანტს "{{variant}}"; ამ სამუშაო სივრცეში ვარიანტები გამორთულია, ამიტომ მოთხოვნა მის გარეშე სრულდება.',
  /** Completion detail of a document type name without a title, in `_type == "…"` */
  'vision.schema.editor.document-type': 'დოკუმენტის ტიპი',
  /** Under a field's type in its completion info and hover: the schema types that declare it */
  'vision.schema.editor.field-of': '{{types}}-ის ველი',
  /** Link at the end of an operator's hover documentation in the query editor */
  'vision.schema.editor.operator-reference': 'GROQ ოპერატორების ცნობარი',
  /** Under a param's type in its hover, when the params give it no value yet */
  'vision.schema.editor.param-not-set':
    'პარამეტრებში ჯერ მნიშვნელობა არ არის; მოსალოდნელია იმის მიხედვით, როგორ იყენებს მას მოთხოვნა',
  /** Under a param's type in its hover: the type is its value in the params */
  'vision.schema.editor.param-value': 'მისი მნიშვნელობა პარამეტრებში',
  /** Completion detail of the fields every document or reference has (`_id`, `_ref`) */
  'vision.schema.editor.system-field': 'სისტემური ველი',
  /** Explains the settings that switch Vision's AI features off */
  'vision.settings.ai.description':
    'ეს ფუნქციები წერენ Sanity Agent Actions-ის გამოყენებით და იყენებენ თქვენი ორგანიზაციის AI კრედიტებს. გამორთეთ ისინი, რომლებიც არ გჭირდებათ; არჩევანი ინახება ამ ბრაუზერში.',
  /** Switch in the settings for editing queries with Agent Actions */
  'vision.settings.ai.edit-query': 'მოთხოვნების რედაქტირება',
  /** Description of the switch for editing queries with Agent Actions */
  'vision.settings.ai.edit-query.description':
    'რედაქტირება ცვლის მოთხოვნას თქვენი აღწერის მიხედვით.',
  /** Switch in the settings that turns every AI feature on or off */
  'vision.settings.ai.enabled': 'AI ფუნქციების გამოყენება',
  /** Switch in the settings for explaining queries with Agent Actions */
  'vision.settings.ai.explain-query': 'მოთხოვნების ახსნა',
  /** Description of the switch for explaining queries with Agent Actions */
  'vision.settings.ai.explain-query.description':
    '„ამიხსენი ეს“ ახსნის პანელში. მოთხოვნის გეგმა კვლავ ხელმისაწვდომი რჩება.',
  /** Switch in the settings for fixing lint problems with Agent Actions */
  'vision.settings.ai.fix-lint': 'Lint-ის პრობლემების გასწორება',
  /** Description of the switch for fixing lint problems with Agent Actions */
  'vision.settings.ai.fix-lint.description':
    '„AI-ით გასწორება“ Lint პანელში ასწორებს ლინტერის მიერ ნაპოვნ პრობლემებს.',
  /** Switch in the settings for generating mutations with Agent Actions */
  'vision.settings.ai.generate-mutations': 'მუტაციების გენერირება',
  /** Description of the switch for generating mutations with Agent Actions */
  'vision.settings.ai.generate-mutations.description':
    '„გენერირება“ Mutate პანელში წერს მუტაციებს აღწერის მიხედვით.',
  /** Switch in the settings for generating queries with Agent Actions */
  'vision.settings.ai.generate-query': 'მოთხოვნების გენერირება',
  /** Description of the switch for generating queries with Agent Actions */
  'vision.settings.ai.generate-query.description': '„გენერირება“ წერს მოთხოვნას აღწერის მიხედვით.',
  /** Title of the settings that switch Vision's AI features off */
  'vision.settings.ai.title': 'AI ფუნქციები',
  /** Button in the settings dialog that clears the stored state */
  'vision.settings.clear-storage': 'საცავის გასუფთავება',
  /** Confirmation button for clearing the storage */
  'vision.settings.clear-storage.confirm': 'დიახ, გაასუფთავე საცავი',
  /** Explanation of what clearing the storage does */
  'vision.settings.clear-storage.description':
    'შლის ფუნქციების ბიბლიოთეკას და დახურულ ჩანართებს, ხოლო ამ ბრაუზერში აბრუნებს ღია ჩანართებს და ამ ნაგულისხმევ მნიშვნელობებს საწყის მდგომარეობაში. გაზიარებული ჩანართები შენარჩუნდება.',
  /** Toast shown after the storage was cleared */
  'vision.settings.clear-storage.success': 'საცავი გასუფთავდა',
  /** Explanation at the top of the settings dialog */
  'vision.settings.description':
    'ნაგულისხმევი მნიშვნელობები ახალი ჩანართებისთვის. ღია ჩანართები ინარჩუნებენ საკუთარ პარამეტრებს.',
  /** Switch in the settings that reformats a prettified query when the query editor is resized */
  'vision.settings.editor.auto-format-on-resize': 'GROQ-ის ავტოფორმატირება ზომის შეცვლისას',
  /** Description of the switch that reformats a prettified query when the query editor is resized */
  'vision.settings.editor.auto-format-on-resize.description':
    'როცა მოთხოვნის რედაქტორი უფრო განიერი ან ვიწრო ხდება, Prettify-ით გაფორმატებული მოთხოვნა ახალი სიგანისთვის ხელახლა ფორმატდება. თქვენ მიერ ხელით გაფორმატებული მოთხოვნები უცვლელი რჩება.',
  /** Title of the settings section about the query editor */
  'vision.settings.editor.title': 'მოთხოვნის რედაქტორი',
  /** Explains the settings that pick the snippets of the Export query dialog and their order */
  'vision.settings.export-snippets.description':
    'ფრაგმენტები, რომლებსაც მოთხოვნის ექსპორტის დიალოგი გთავაზობთ ჩანართების სახით ამ თანმიმდევრობით. გამორთეთ ისინი, რომლებსაც არ იყენებთ; არჩევანი ინახება ამ ბრაუზერში.',
  /** Accessible label of the button that moves an export snippet one tab later */
  'vision.settings.export-snippets.move-down': '{{snippet}}-ის ქვემოთ გადატანა',
  /** Accessible label of the button that moves an export snippet one tab earlier */
  'vision.settings.export-snippets.move-up': '{{snippet}}-ის ზემოთ გადატანა',
  /** Button that shows every export snippet again, in the default order */
  'vision.settings.export-snippets.reset': 'ნაგულისხმევზე დაბრუნება',
  /** Title of the settings that pick the snippets of the Export query dialog */
  'vision.settings.export-snippets.title': 'ექსპორტის ფრაგმენტები',
  /** Explains the setting listing the fields left out of History diffs */
  'vision.settings.history-diff.description':
    'თითო ველის ბილიკი თითო ხაზზე. ბილიკი ემთხვევა შედეგის ნებისმიერ სიღრმეზე, ამიტომ _rev მალავს მასში არსებული ყველა დოკუმენტის რევიზიას. თითოეულ განსხვავებას მაინც შეუძლია მათი ჩვენება.',
  /** Button restoring the default fields left out of History diffs */
  'vision.settings.history-diff.reset': 'ნაგულისხმევზე დაბრუნება',
  /** Label of the setting listing the fields left out of History diffs */
  'vision.settings.history-diff.title': 'ისტორიის განსხვავებებიდან დამალული ველები',
  /** Switch in the settings that lets the Sync tags row show what each tag stands for */
  'vision.settings.response.resolve-sync-tags': 'სინქრონიზაციის ტეგების გაშიფვრა',
  /** Description of the switch that lets the Sync tags row show what each tag stands for */
  'vision.settings.response.resolve-sync-tags.description':
    'აჩვენეთ დოკუმენტები, რომლებსაც პასუხის პანელში თითოეული სინქრონიზაციის ტეგი წარმოადგენს: ყველა დოკუმენტი, ტიპი, id ან slug. დააწკაპუნეთ „სინქრონიზაციის ტეგებზე“, რომ ტეგები თავდაპირველი სახით ნახოთ. დოკუმენტების პოვნა რამდენიმე დამატებით მოთხოვნას გაგზავნის dataset-ში, საიდანაც პასუხი მოვიდა.',
  /** Title of the settings section about the Response panel */
  'vision.settings.response.title': 'პასუხის პანელი',
  /** Switch in the settings that turns the Content Source Map features on */
  'vision.settings.source-map.enabled': 'Content Source Map-ის ფუნქციები',
  /** Description of the switch in the settings that turns the Content Source Map features on */
  'vision.settings.source-map.enabled.description':
    'აჩვენებს პარამეტრს „Include content source map“ და Content Source Map ჩანართს. გამორთვისას მოთხოვნები და მოთხოვნის ექსპორტის ფრაგმენტები source map-ს არასდროს მოითხოვს.',
  /** Label of the setting picking the `resultSourceMap` value queries send */
  'vision.settings.source-map.format': 'Source map-ის ფორმატი',
  /** Option of the content source map format setting: `resultSourceMap: true` */
  'vision.settings.source-map.format.default': 'სტანდარტული (true)',
  /** Description of the setting picking the `resultSourceMap` value queries send */
  'vision.settings.source-map.format.description':
    'resultSourceMap მნიშვნელობა, რომელიც იგზავნება, როცა მოთხოვნა source map-ს ითხოვს: ჩართული „Include content source map“-ისას, Fetch source map-ისგან და მოთხოვნის ექსპორტის ფრაგმენტებში.',
  /** Option of the content source map format setting: `resultSourceMap: 'withKeyArraySelector'` */
  'vision.settings.source-map.format.with-key-array-selector':
    'მასივის ელემენტები _key-ით (withKeyArraySelector)',
  /** Title of the settings section about Content Source Maps */
  'vision.settings.source-map.title': 'Content Source Map',
  /** Title of the settings dialog */
  'vision.settings.title': 'პარამეტრები',
  /** Empty state of the shared tabs panel */
  'vision.shared.empty':
    'გაზიარებული ჩანართები ჯერ არ არის. ჩანართის ამ dataset-ის ყველა მომხმარებელთან გასაზიარებლად გამოიყენეთ „ჩანართის გაზიარება“ მოთხოვნის ზემოთ არსებულ მენიუში „მეტი მოქმედება“.',
  /** Shortcut description: close dialogs and menus */
  'vision.shortcuts.close': 'დიალოგებისა და მენიუების დახურვა',
  /** Shortcut description: close the query tab that is showing */
  'vision.shortcuts.close-tab': 'მიმდინარე ჩანართის დახურვა',
  /** Shortcut that lists the functions matching the name being typed in the query editor */
  'vision.shortcuts.complete': 'ფუნქციის სახელის შევსება',
  /** Shortcut description: copy the query, or the params while they have focus */
  'vision.shortcuts.copy-query': 'მოთხოვნის ან, ფოკუსში ყოფნისას, პარამეტრების კოპირება',
  /** Shortcut that turns the selected projection, or the one around the cursor, into a custom function */
  'vision.shortcuts.extract-function': 'კურსორთან არსებული პროექციის ფუნქციად გამოყოფა',
  /** Shortcut description: run the query */
  'vision.shortcuts.fetch': 'მოთხოვნის შესრულება',
  /**
   * Note under the editor shortcuts in the keyboard shortcuts dialog. Tab indents inside the code
   * editors, so the keyboard needs another way out of them
   */
  'vision.shortcuts.leave-editor':
    'Tab რედაქტორში აკეთებს შეწევას. კლავიატურით რედაქტორიდან გასასვლელად დააჭირეთ Esc-ს, შემდეგ კი ორი წამის განმავლობაში Tab-ს ან Shift+Tab-ს.',
  /** Shortcut description: open a new query tab */
  'vision.shortcuts.new-tab': 'ახალი ჩანართის გახსნა',
  /** Shortcut description: move the cursor to the next lint finding in the query editor */
  'vision.shortcuts.next-finding': 'შემდეგ lint-შეტყობინებაზე გადასვლა',
  /** Shortcut description: show the query tab after the current one, the first after the last */
  'vision.shortcuts.next-tab': 'შემდეგ ჩანართზე გადასვლა',
  /** Shortcut description: reformat the query, or the params JSON while it has focus */
  'vision.shortcuts.prettify':
    'მოთხოვნის ფორმატირება, ან params JSON-ის ფორმატირება, როცა ის ფოკუსშია',
  /** Shortcut description: show the query tab before the current one, the last before the first */
  'vision.shortcuts.previous-tab': 'წინა ჩანართზე გადასვლა',
  /**
   * Note under the tab shortcuts in the keyboard shortcuts dialog. Browsers keep VS Code's keys
   * for their own tabs, except in an app window, which has none; `keys` lists them, eg "⌘+N, ⌘+W"
   */
  'vision.shortcuts.tabs-app-window':
    'VS Code-ის საკუთარი კლავიშები ჩანართებისთვის დაყენებული აპის ფანჯარაშიც მუშაობს: {{keys}}',
  /** Title of the keyboard shortcuts dialog */
  'vision.shortcuts.title': 'კლავიატურის მალსახმობები',
  /** Sidebar item and drawer title for the tabs closed in the last 30 days, which can be reopened */
  'vision.sidebar.closed-tabs': 'ჩანართების აღდგენა',
  /** Sidebar toggle: show icons only */
  'vision.sidebar.collapse': 'გვერდითი პანელის ჩაკეცვა',
  /** Sidebar toggle: show labels next to the icons */
  'vision.sidebar.expand': 'გვერდითი პანელის გაშლა',
  /** Accessible label for the sidebar navigation */
  'vision.sidebar.label': 'Vision-ის გვერდითი პანელი',
  /** Sidebar item opening the settings dialog */
  'vision.sidebar.settings': 'პარამეტრები',
  /** Sidebar item and drawer title for shared tabs, the tabs stored as shared queries */
  'vision.sidebar.shared-queries': 'გაზიარებული ჩანართები',
  /** Sidebar item opening the keyboard shortcuts dialog */
  'vision.sidebar.shortcuts': 'კლავიატურის მალსახმობები',
  /** Accessible name of the read-only editor showing the content source map as JSON */
  'vision.source-map.editor': 'Content source map, JSON',
  /** Empty state of the content source map panel */
  'vision.source-map.empty': 'ამ პასუხს content source map არ აქვს.',
  /** Empty state of the content source map panel after "Fetch source map" came back without one */
  'vision.source-map.empty-after-fetch': 'მოთხოვნამ content source map-ის გარეშე დააბრუნა პასუხი.',
  /** Button in the content source map panel that runs the query once with a source map */
  'vision.source-map.fetch': 'Source map-ის მიღება',
  /** Explains the "Fetch source map" button */
  'vision.source-map.fetch.description':
    'მოთხოვნას ერთხელ ასრულებს source map-ით, მხოლოდ ამ ჩანართისთვის. შედეგი და თქვენი პარამეტრები უცვლელი დარჩება.',
  /** Shown when "Fetch source map" failed; `message` is the error */
  'vision.source-map.fetch.error': 'Source map-ის მიღება ვერ მოხერხდა: {{message}}',
  /** Explains the "Include content source map" option, next to the button that shows it */
  'vision.source-map.include-hint':
    'Source map-ის თითოეულ მოთხოვნასთან ერთად მისაღებად ჩართეთ პარამეტრებში „Include content source map“. შემდეგ Export query-ის ფრაგმენტებიც მოითხოვენ მას.',
  /** Beside the content source map's view menu, when the map came from "Fetch source map" */
  'vision.source-map.one-off': 'მიღებულია ერთხელ, შემდეგ მოთხოვნამდე',
  /** Button in the content source map panel that opens Options on "Include content source map" */
  'vision.source-map.show-option': 'ვარიანტის ჩვენება',
  /** Accessible label of the divider between the result and the response details panel */
  'vision.split.bottom-panel':
    'პასუხის დეტალების პანელის ზომის შეცვლა: გადაათრიეთ ან გამოიყენეთ ისრების კლავიშები; Home და End გადადის საზღვრებზე, Enter აბრუნებს საწყისზე',
  /** Accessible label of the divider between the query editor and the params */
  'vision.split.query-params':
    'მოთხოვნისა და პარამეტრების ზომის შეცვლა: გადაათრიეთ ან გამოიყენეთ ისრების კლავიშები; Home და End გადადის საზღვრებზე, Enter აბრუნებს საწყისზე',
  /** Accessible label of the divider between the query editor and the request details panel */
  'vision.split.request-bottom-panel':
    'მოთხოვნის დეტალების პანელის ზომის შეცვლა: გადაათრიეთ ან გამოიყენეთ ისრების კლავიშები; Home და End გადადის საზღვრებზე, Enter აბრუნებს საწყისზე',
  /** Accessible label of the divider between the request and response panes */
  'vision.split.request-response':
    'მოთხოვნისა და პასუხის პანელების ზომის შეცვლა: გადაათრიეთ ან გამოიყენეთ ისრების კლავიშები; Home და End გადადის საზღვრებზე, Enter აბრუნებს საწყისზე',
  /** Toast shown when the tab being shared is the same query as one already shared */
  'vision.tabs.already-shared': 'ეს ჩანართი უკვე გაზიარებულია',
  /** Accessible label for the button closing a query tab */
  'vision.tabs.close-tab': 'ჩანართის დახურვა',
  /** Accessible label for the list of query tabs */
  'vision.tabs.label': 'მოთხოვნის ჩანართები',
  /** Accessible label for the button opening a new query tab */
  'vision.tabs.new-tab': 'ახალი ჩანართი',
  /**
   * Menu item sharing a tab with everyone using the dataset, or sharing a shared tab again after
   * it changed, and the title of the dialog confirming a first share
   */
  'vision.tabs.share': 'ჩანართის გაზიარება',
  /** Toast shown when sharing a tab failed */
  'vision.tabs.share-failed': 'ჩანართის გაზიარება ვერ მოხერხდა',
  /** Toast shown when a tab was shared */
  'vision.tabs.share-success': 'ჩანართი გაზიარებულია',
  /** Toast shown when a shared tab was shared again, replacing what was shared */
  'vision.tabs.share-update-success': 'გაზიარებული ჩანართი განახლდა',
  /** Accessible label of the icon marking a tab the user shared */
  'vision.tabs.shared': 'გაზიარებული ჩანართი',
  /** Toast shown when edits to a shared tab could not be saved, so they are undone */
  'vision.tabs.sync-failed': 'გაზიარებულ ჩანართში თქვენი ცვლილებების შენახვა ვერ მოხერხდა',
  /** Placeholder of the input renaming a tab */
  'vision.tabs.title-placeholder': 'ჩანართის სათაური',
  /** Menu item that stops sharing a tab: the tab stays open, only for the user who shared it */
  'vision.tabs.unshare': 'ჩანართის გაზიარების გაუქმება',
  /** Toast shown when unsharing a tab failed */
  'vision.tabs.unshare-failed': 'ჩანართის გაზიარების გაუქმება ვერ მოხერხდა',
  /** Toast shown when a tab was unshared */
  'vision.tabs.unshare-success': 'ჩანართის გაზიარება გაუქმდა',
  /** Title of a tab whose query is still empty */
  'vision.tabs.untitled': 'უსათაურო მოთხოვნა',
  /** Title the browser shows for the WebMCP tool that lints a query */
  'vision.webmcp.check-query': 'GROQ მოთხოვნის შემოწმება Vision-ში',
  /** Title the browser shows for the WebMCP tool that describes the workspace schema */
  'vision.webmcp.describe-schema': 'სქემის აღწერა Vision-ში',
  /** Title the browser shows for the WebMCP tool that returns a query plan */
  'vision.webmcp.explain-query': 'GROQ მოთხოვნის ახსნა Vision-ში',
  /** Title the browser shows for the WebMCP tool that reads the active Vision tab */
  'vision.webmcp.get-state': 'გახსნილი Vision ჩანართის წაკითხვა',
  /** Title the browser shows for the WebMCP tool that opens a query in a new tab */
  'vision.webmcp.open-query': 'GROQ მოთხოვნის გახსნა Vision-ში',
  /** Title the browser shows for the WebMCP tool that runs mutations as a dry run */
  'vision.webmcp.preview-mutations': 'მუტაციების გადახედვა Vision-ში',
  /** Title the browser shows for the WebMCP tool that runs a query */
  'vision.webmcp.run-query': 'GROQ მოთხოვნის გაშვება Vision-ში',
})
