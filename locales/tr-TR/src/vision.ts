import {removeUndefinedLocaleResources} from 'sanity'

export default removeUndefinedLocaleResources({
  /** Label for action "Copy to clipboard", tied to the "Query URL" field. Also used for accessibility purposes on button */
  'action.copy-url-to-clipboard': 'Panoya kopyala',
  /**
   * Label for deleting a query
   * @deprecated no longer in use
   */
  'action.delete': 'Sil',
  /**
   * Label for editing a query's title
   * @deprecated no longer in use
   */
  'action.edit-title': 'Başlığı Düzenle',
  /**
   * Label for stopping an ongoing listen operation
   * @deprecated no longer in use
   */
  'action.listen-cancel': 'Durdur',
  /**
   * Label for setting up a listener
   * @deprecated no longer in use
   */
  'action.listen-execute': 'Dinle',
  /**
   * Label for query loading table
   * @deprecated no longer in use
   */
  'action.load-queries': 'Sorguları Yükle',
  /**
   * Label for loading a query
   * @deprecated no longer in use
   */
  'action.load-query': 'Sorguyu Yükle',
  /** Label for cancelling an ongoing query */
  'action.query-cancel': 'İptal',
  /** Label for executing the query, eg doing a fetch */
  'action.query-execute': 'Getir',
  /**
   * Label for saving a query
   * @deprecated no longer in use
   */
  'action.save-personal-copy': 'Kişisel kopyayı kaydet',
  /**
   * Label for saving a personal query
   * @deprecated no longer in use
   */
  'action.save-personal-query': 'Kişisel olarak kaydet',
  /**
   * Label for saving a query
   * @deprecated no longer in use
   */
  'action.save-query': 'Sorguyu Kaydet',
  /**
   * Label for saving a shared query
   * @deprecated no longer in use
   */
  'action.save-shared-query': 'Paylaşılan olarak kaydet',
  /**
   * Label for unsharing a query
   * @deprecated no longer in use
   */
  'action.unshare': 'Paylaşımı kaldır',
  /**
   * Label for updating a query
   * @deprecated no longer in use
   */
  'action.update': 'Güncelle',

  /**
   * Label for actions user can take
   * @deprecated no longer in use
   */
  'label.actions': 'Eylemler',
  /**
   * Label for all saved queries
   * @deprecated no longer in use
   */
  'label.all': 'Tümü',
  /**
   * Label for saved queries that have been edited
   * @deprecated no longer in use
   */
  'label.edited': 'Düzenlendi',
  /**
   * Some features has a "New" label indicating that the feature was recently introduced.
   * This defines what the text of that label is. Keep it short and sweet.
   * @deprecated no longer in use
   */
  'label.new': 'Yeni',
  /**
   * Label for query type "personal"
   * @deprecated no longer in use
   */
  'label.personal': 'Kişisel',
  /**
   * Label for savedAt date
   * @deprecated no longer in use
   */
  'label.saved-at': 'Kaydedildiği Zaman',
  /**
   * Saved queries
   * @deprecated no longer in use
   */
  'label.saved-queries': 'Kaydedilen Sorgular',
  /** Search queries */
  'label.search-queries': 'Sorguları Ara',
  /** Share query */
  'label.share': 'Paylaş',
  /**
   * Label for query type "shared"
   * @deprecated no longer in use
   */
  'label.shared': 'Paylaşılan',
  /**
   * Label for saved query type "team"
   * @deprecated no longer in use
   */
  'label.team': 'Takım',
  /** Label for untitled query fallback */
  'label.untitled-query': 'Adsız',

  /** Error message for when the "Params" input are not a valid json */
  'params.error.params-invalid-json': 'Parametreler geçerli bir JSON değil',
  /** Label for "Params" (parameters) editor/input */
  'params.label': 'Parametreler',

  /** Label for 'Column' indicator when there is an error within the query */
  'query.error.column': 'Sütun',
  /** Label for 'Line' indicator when there is an error within the query */
  'query.error.line': 'Satır',
  /** Extra explanation when a 400 is returned for a release perspective on an old API version */
  'query.error.unsupported-release-perspective':
    "Bu API sürümü karmaşık perspective'leri desteklemez. {{apiVersion}} veya üstünü kullanın.",
  /** Extra explanation when a 400 is returned for a variant on an incompatible API version */
  'query.error.unsupported-variant':
    'Bu API sürümü içerik varyantlarını desteklemez. {{apiVersion}} veya üstünü kullanın.',
  /** Label for "Query" editor/input */
  'query.label': 'Sorgu',
  /** Label for the "Query URL" field, shown after executing a query, and allows for copying */
  'query.url': "Sorgu URL'si",

  /** Label for "End to End time" information of the fetched query */
  'result.end-to-end-time-label': 'Uçtan uca',
  /** Label for "Execution time" information of the fetched query */
  'result.execution-time-label': 'Yürütme',
  /** Label for "Result" explorer/view */
  'result.label': 'Sonuç',
  /** Tooltip text shown when the query result is not encodable as CSV */
  'result.save-result-as-csv.not-csv-encodable': 'Sonuç CSV olarak kodlanamaz',
  /**
   * Label for "Save result as" result action
   * @deprecated no longer in use
   */
  'result.save-result-as-format': 'Sonucu şu şekilde kaydet <SaveResultButtons/>',
  /**
   * "Not applicable" message for when there is no Execution time or End to End time information
   * available for the query (eg when the query has not been executed, or errored)
   */
  'result.timing-not-applicable': 'u/u',

  /**
   * Query already saved error label
   * @deprecated no longer in use
   */
  'save-query.already-saved': 'Sorgu zaten kaydedildi',
  /** Save error label */
  'save-query.error': 'Sorgu kaydedilirken hata oluştu',
  /**
   * Save personal copy success label
   * @deprecated no longer in use
   */
  'save-query.personal-copy-success': 'Kişisel kopya kaydedildi',
  /** Warning displayed before sharing a query */
  'save-query.share-warning':
    "Paylaşılan sorgular, dataset'inizde belgeler olarak depolanır ve belge kotanıza dahil edilir.",
  /**
   * Save shared query success label
   * @deprecated no longer in use
   */
  'save-query.shared-success': 'Paylaşılan sorgu kaydedildi',
  /**
   * Save success label
   * @deprecated no longer in use
   */
  'save-query.success': 'Sorgu kaydedildi',
  /**
   * Save unshared query success label
   * @deprecated no longer in use
   */
  'save-query.unshared-success': 'Sorgu kişisele taşındı',

  /** Label for the "API version" dropdown in settings */
  'settings.api-version-label': 'API sürümü',
  /** Tooltip shown when the API version selector is locked because a variant is selected */
  'settings.api-version-locked-for-variant':
    'Bir varyant seçildiğinde API sürümü {{apiVersion}} olmalıdır.',
  /**
   * Label for the "Custom API version" input in settings, shown when "other" is chosen as API version
   * @deprecated no longer in use
   */
  'settings.custom-api-version-label': 'Özel API sürümü',
  /** Label for the "Dataset" dropdown in vision settings */
  'settings.dataset-label': 'Dataset',
  /** Error label for when the API version in 'Custom API version' input is invalid */
  'settings.error.invalid-api-version': 'Geçersiz API sürümü',
  /**
   * Label for the "other" versions within the "API version" dropdown
   * @deprecated no longer in use
   */
  'settings.other-api-version-label': 'Diğer',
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
    '"<code>previewDrafts</code>" perspektifi "<code>drafts</code>" olarak yeniden adlandırıldı ve artık kullanımdan kaldırılmıştır. Bu değişiklik, perspektif desteği olan tüm sürümlerde geçerlidir (>= v2021-03-25).',
  /**
   * Call to action to read the docs related to "Perspectives"
   * @deprecated no longer in use
   */
  'settings.perspectives.action.docs-link': 'Dokümanları oku',
  /** Option for selecting default perspective */
  'settings.perspectives.default': 'Perspektif yok (API varsayılanı)',
  /**
   * Description for popover that explains what "Perspectives" are
   * @deprecated no longer in use
   */
  'settings.perspectives.description':
    'Perspectives, sorgunuzun dataset\'inizdeki içeriğin farklı "görünümlerine" karşı çalışmasına izin verir',
  /**
   * Description for upcoming default perspective change
   * @deprecated no longer in use
   */
  'settings.perspectives.new-default.description':
    'Varsayılan perspektif, yaklaşan bir API sürümünde "<code>raw</code>"\'dan "<code>published</code>"\'e değişecek. Daha fazla detay için lütfen dokümanlara danışın.',
  /**
   * Label for the pinned release perspective
   * @deprecated no longer in use
   */
  'settings.perspectives.pinned-release-label': 'Sabitlenmiş sürüm',
  /** Label for the scheduled drafts perspective */
  'settings.perspectives.scheduled-drafts': 'Zamanlanmış taslaklar',
  /**
   * Title for popover that explains what "Perspectives" are
   * @deprecated no longer in use
   */
  'settings.perspectives.title': 'Perspectives',

  /** Tooltip and accessible label of the `…` buttons that open a menu of more actions */
  'vision.actions.more': 'Diğer işlemler',
  /** Tooltip line of every control that calls Sanity Agent Actions, which bills AI credits */
  'vision.agent-actions.credits': 'İstek başına bir AI kredisi kullanır',
  /** Under an Agent Actions control: the organization's AI credits balance this month */
  'vision.ai-credits.balance': 'Bu ay {{quota}} AI kredisinden {{balance}} tanesi kaldı.',
  /** Under an Agent Actions control: the credits used beyond the plan's monthly quota */
  'vision.ai-credits.deficit':
    'Bu ay {{used}} AI kredisi kullanıldı; bu, dahil olan {{quota}} krediden {{deficit}} fazla.',
  /** Body of the out-of-credits card, with the credits used and the plan's monthly quota */
  'vision.ai-credits.limit.description':
    'Kuruluşunuz bu ay {{quota}} AI kredisinin {{used}} kadarını kullandı. Bu nedenle Sanity Agent Actions, gelecek aya kadar veya harcama limiti yükseltilene kadar duraklatıldı.',
  /** Body of the out-of-credits card when the usage and the quota are unknown */
  'vision.ai-credits.limit.description-unknown':
    'Kuruluşunuz AI kredisi harcama limitine ulaştı. Bu nedenle Sanity Agent Actions, gelecek aya kadar veya limit yükseltilene kadar duraklatıldı.',
  /** Body of the out-of-credits card where a bigger plan comes with more credits */
  'vision.ai-credits.limit.description-upgrade':
    'Kuruluşunuz, planına bu ay dahil olan {{quota}} AI kredisinin {{used}} kadarını kullandı. Bu nedenle Sanity Agent Actions, gelecek aya kadar veya plan yükseltilene kadar duraklatıldı.',
  /** Body of the out-of-credits card where a bigger plan comes with more credits, when the usage and the quota are unknown */
  'vision.ai-credits.limit.description-upgrade-unknown':
    'Kuruluşunuz, planına bu ay dahil olan tüm AI kredilerini kullandı. Bu nedenle Sanity Agent Actions, gelecek aya kadar veya plan yükseltilene kadar duraklatıldı.',
  /** Link in the out-of-credits card to the documentation of AI credits */
  'vision.ai-credits.limit.learn-more': 'AI kredileri nasıl çalışır?',
  /** Button in the out-of-credits card leading to the organization's spending limits in Manage */
  'vision.ai-credits.limit.manage': 'AI kredilerini yönet',
  /** Title of the card shown where the organization is out of AI credits */
  'vision.ai-credits.limit.title': 'AI kredisi kalmadı',
  /** Button in the out-of-credits card opening the upsell dialog for a plan with more AI credits */
  'vision.ai-credits.limit.upgrade': 'Planı yükselt',
  /** Link after the AI credits note, to the organization's AI usage in Manage */
  'vision.ai-credits.usage': 'AI kullanımı',
  /** Under an Agent Actions control: the credits used, on a plan without a quota */
  'vision.ai-credits.used': 'Bu ay {{used}} AI kredisi kullanıldı.',
  /** Button in the request column's action bar naming the API version requests go out with */
  'vision.api-version.button': 'API {{version}}',
  /** The API version button while queries go through the API CDN */
  'vision.api-version.button-cdn': 'API CDN {{version}}',
  /** The API version button while the "Other" API version input holds an unfinished version */
  'vision.api-version.button-invalid': 'Tamamlanmamış API sürümü',
  /** Tooltip of the API version button */
  'vision.api-version.tooltip':
    "Sorgular {{version}} API sürümüyle çalıştırılır. Seçenekler'de değiştirmek için seçin.",
  /** Tooltip of the API version button while queries go through the API CDN */
  'vision.api-version.tooltip-cdn':
    "Sorgular {{version}} API sürümüyle API CDN üzerinden çalıştırılır. Seçenekler'de değiştirmek için seçin.",
  /**
   * Tooltip of the API version button while the API CDN is asked for but the perspective, as the
   * perspective select names it, keeps queries on the API
   */
  'vision.api-version.tooltip-cdn-blocked':
    "Sorgular API CDN üzerinden değil, {{version}} API sürümüyle API üzerinden çalıştırılır: API CDN, {{perspective}} perspective'ini sunmaz. Seçenekler'de değiştirmek için seçin.",
  /** Tooltip of the API version button while the "Other" input holds an unfinished version */
  'vision.api-version.tooltip-invalid':
    "Seçenekler'deki API sürümü tamamlanmamış, bu nedenle tamamlanana kadar hiçbir şey getirilemez.",
  /** Tooltip of the API version button while a selected variant forces the variants API version */
  'vision.api-version.tooltip-locked':
    'Sorgular, seçili varyantın gerektirdiği {{version}} API sürümüyle çalıştırılır.',
  /**
   * Tooltip of the API version button while the API version is too old for the tab's perspective,
   * which is left off the queries; the perspective is named as the perspective select names it
   */
  'vision.api-version.tooltip-perspective-not-sent':
    "Sorgular, {{version}} API sürümüyle {{perspective}} perspective'i olmadan çalıştırılır; bu sürüm onu desteklemiyor. Nedenini Seçenekler'de görmek için seçin.",
  /** When a tab in the Restore tabs drawer was closed; `date` is the date and time */
  'vision.closed-tabs.closed-at': 'Kapatılma: {{date}}',
  /** Menu item deleting a tab from the Restore tabs drawer for good */
  'vision.closed-tabs.delete': 'Kalıcı olarak sil',
  /** Empty state of the Restore tabs drawer */
  'vision.closed-tabs.empty': 'Kapatılmış sekme yok. Kapattığınız sekmeler burada 30 gün saklanır.',
  /** Menu item reopening a tab from the Restore tabs drawer */
  'vision.closed-tabs.restore': 'Sekmeyi geri yükle',
  /** Copy button of a pane header, for a moment after it copied */
  'vision.copied': 'Kopyalandı',
  /** Label of the document after the change in the Delta panel */
  'vision.delta.after': 'Sonra',
  /** Label of the document before the change in the Delta panel */
  'vision.delta.before': 'Önce',
  /** What the Delta panel does */
  'vision.delta.description':
    "Sorguyu, GROQ destekli webhook'ların, dinleyicilerin ve Sanity Functions'ın yaptığı gibi delta modunda çalıştırır: before() ve after() bir belgenin değişiklikten önceki ve sonraki halidir, @ belgenin sonraki halidir, delta::changedAny() ise bunları karşılaştırır. Tarayıcıda groq-js ile çalışır. Boş bir taraf, belge olmadığı anlamına gelir: değişiklik belgeyi oluşturur veya siler.",
  /** Label of the document ID field in the Delta panel */
  'vision.delta.document-id': 'Belge kimliği',
  /** Shown when there is a query but no documents to compare */
  'vision.delta.empty':
    'Bir belgenin geçmişini yükleyin veya belgeleri Önce ve Sonra alanlarına yazın.',
  /** Shown when the query fails in delta mode */
  'vision.delta.failed': 'Sorgu delta modunda çalıştırılamadı: {{message}}',
  /** Shown when the After document is not valid JSON */
  'vision.delta.invalid-after': 'Sonra alanı geçerli bir JSON değil: {{message}}',
  /** Shown when the Before document is not valid JSON */
  'vision.delta.invalid-before': 'Önce alanı geçerli bir JSON değil: {{message}}',
  /** Button loading the document's revisions from the History API */
  'vision.delta.load': 'Geçmişi yükle',
  /** Shown when the history could not be loaded */
  'vision.delta.load-failed': 'Geçmiş yüklenemedi: {{message}}',
  /** A delta filter that is true for the change */
  'vision.delta.matches':
    'Eşleşiyor: bu filtreye sahip bir webhook veya function bu değişiklik için çalışır.',
  /** A delta filter that is false for the change */
  'vision.delta.no-match':
    'Eşleşmiyor: bu filtreye sahip bir webhook veya function bu değişiklik için çalışmaz.',
  /** Shown while the query or its params cannot be sent */
  'vision.delta.no-request': 'Delta modunda çalıştırmak için sorguyu ve parametrelerini düzeltin.',
  /** Heading of the delta result */
  'vision.delta.result': 'Sonuç',
  /** The After choice for a change that deletes the document */
  'vision.delta.revision.none-after': 'Hiçbir şey: değişiklik belgeyi siler',
  /** The Before choice for a change that creates the document */
  'vision.delta.revision.none-before': 'Hiçbir şey: değişiklik belgeyi oluşturur',
  /** A revision in the Before and After lists */
  'vision.delta.revision.option': '{{time}} · {{revision}}',
  /** Accessible label for the button that closes the sidebar drawer */
  'vision.drawer.close': 'Paneli kapat',
  /** Button under the query editor that opens the bar changing the query as described */
  'vision.edit.button': 'Düzenle',
  /** Explanation under the edit query field */
  'vision.edit.description':
    'Sanity Agent Actions, GROQ sorgusunu belge türlerini kullanarak tarif ettiğiniz şekilde değiştirir ve Content Lake her denemeyi kontrol eder; her deneme bir yapay zeka kredisi kullanır. Bu sekmenin sorgusunun yerine yenisini koyup çalıştırır; düzenleyicide geri al komutu önceki sorguyu geri getirir.',
  /** Shown when the query could not be changed, above the reason */
  'vision.edit.failed': 'Sorgu değiştirilemedi',
  /** Accessible label of the description field in the edit query bar */
  'vision.edit.label': 'Sorgu nasıl değişmeli?',
  /** Placeholder of the description field in the edit query bar */
  'vision.edit.placeholder': 'Yazarın adını da getir ve yalnızca yayımlanmış gönderileri göster',
  /** Shown while the first attempt at the changed query is written */
  'vision.edit.progress': 'Sorgu değiştiriliyor…',
  /** Button changing the query */
  'vision.edit.submit': 'Düzenle',
  /** The Copy button in the corner of the query and params editors, for a few seconds after a copy */
  'vision.editor.copied': 'Kopyalandı',
  /** Button in the corner of the query and params editors that reformats their text */
  'vision.editor.format': 'Biçimlendir',
  /** Explanation at the top of the Explain panel */
  'vision.explain.description':
    'Sorgu planı, Content Lake\'in sorguyu nasıl çalıştırdığını gösterir: neyi okuduğunu, okurken neyi filtreleyip sıraladığını ve neyin sonraki adımlara bırakıldığını. "Bunu bana açıkla" seçeneğiyle Sanity Agent Actions sorguyu sade bir dille anlatır, iyi çalışıp çalışmadığını söyler ve nasıl iyileştirileceğine dair öneriler sunar; bu işlem bir AI kredisi kullanır.',
  /** Explanation at the top of the Explain panel when the AI explanation is switched off */
  'vision.explain.description-plan':
    "Sorgu planı, Content Lake'in sorguyu nasıl çalıştırdığını gösterir: neyi okuduğunu, okurken neyi filtreleyip sıraladığını ve neyin sonraki adımlara bırakıldığını.",
  /** Toggle under the explanation showing how the query plan runs the query, step by step */
  'vision.explain.details': 'Ayrıntılı olarak nasıl çalışıyor',
  /** Shown in the Explain panel while the query is empty */
  'vision.explain.empty': 'Açıklanması için bir sorgu yazın.',
  /** Button in the Explain panel asking Agent Actions to explain the query and its plan */
  'vision.explain.explain': 'Bunu bana açıkla',
  /** Shown when the explanation could not be written */
  'vision.explain.failed': 'Sorgu açıklanamadı: {{message}}',
  /** Button under the explanation's suggestions that has Agent Actions make them to the query */
  'vision.explain.improve': 'Sorguyu iyileştir',
  /** Explanation under the Improve query button */
  'vision.explain.improve.description':
    'Sanity Agent Actions bu değişiklikleri belge türlerinden yararlanarak GROQ üzerinde yapar ve Content Lake her denemeyi denetler; her deneme bir AI kredisi kullanır. Bu sekmedeki sorgunun yerine geçer ve çalıştırılır; düzenleyicide geri al seçeneği önceki sorguyu geri getirir.',
  /** Shown when the query could not be improved, above the reason */
  'vision.explain.improve.failed': 'Sorgu iyileştirilemedi',
  /** Shown while the first attempt at the improved query is written */
  'vision.explain.improve.progress': 'Sorgu iyileştiriliyor…',
  /** A count the index computes without reading the documents */
  'vision.explain.insight.aggregate': 'Belgeler okunmadan dizinde sayıldı.',
  /** A subquery the plan runs once for all documents */
  'vision.explain.insight.batched-subquery':
    'Alt sorgu her belge için ayrı ayrı değil, tüm belgeler için tek bir toplu getirme işlemiyle bir kez çalışır.',
  /** Part of the filter runs in memory; the expression follows */
  'vision.explain.insight.filter-in-memory':
    "Filtrenin bir kısmı okuma sonrasında bellekte çalışır: dizinden geçen her belge önce okunur ve bu, büyük dataset'lerde yavaşlar. Birleştirmeler (->) ve filtredeki fonksiyonlar dizini kullanamaz.",
  /** The in-memory filter when the verdict is that the query cannot be faster */
  'vision.explain.insight.filter-in-memory.cannot-improve':
    'Filtrenin bir kısmı, belgeler okunduktan sonra bellekte çalışır. Bu verinin gerektirdiği iş budur ve daha hızlı bir yolu yoktur.',
  /** The index sorts and limits while reading */
  'vision.explain.insight.index-sort-limit': 'Dizin, belgeleri okurken sıralar ve sınırlar.',
  /** The plan slices in memory */
  'vision.explain.insight.slice-in-memory':
    'Dilim, okuma sırasında bir sınır olarak değil, okuma sonrasında bellekte alınır.',
  /** The in-memory slice when the verdict is that the query cannot be faster */
  'vision.explain.insight.slice-in-memory.cannot-improve':
    'Dilim, okuma sonrasında bellekte alınır. Bu verinin gerektirdiği iş budur ve daha hızlı bir yolu yoktur.',
  /** The plan sorts in memory */
  'vision.explain.insight.sort-in-memory':
    'Sıralama, tüm eşleşmeler okunduktan sonra bellekte yapılır. Dizinin sıralayabildiği özniteliklere göre sıralayın.',
  /** The in-memory sort when the verdict is that the query cannot be faster */
  'vision.explain.insight.sort-in-memory.cannot-improve':
    'Sıralama, tüm eşleşmeler okunduktan sonra bellekte yapılır. Bu verinin gerektirdiği iş budur ve daha hızlı bir yolu yoktur.',
  /** Link under the plan insights to the guide on fast queries */
  'vision.explain.insights.guide': 'Yüksek performanslı GROQ',
  /** Heading of the plan insights in the Explain panel */
  'vision.explain.insights.title': 'Öne çıkanlar',
  /** Shown in the Explain panel while there is a query but an option, the API version, is unfinished */
  'vision.explain.invalid-options': "Sorguyu açıklamak için Seçenekler'deki API sürümünü düzeltin.",
  /** Shown in the Explain panel while there is a query but the params are not valid */
  'vision.explain.invalid-params': "Sorguyu açıklamak için Parametreler'deki hataları düzeltin.",
  /** Button in the Explain panel fetching the query plan */
  'vision.explain.plan': 'Sorgu planını göster',
  /** Shown when the query plan could not be fetched */
  'vision.explain.plan-failed': 'Sorgu planı alınamadı: {{message}}',
  /** Heading of the query plan in the Explain panel */
  'vision.explain.plan-title': 'Sorgu planı',
  /** Heading of the explanation's list of changes that would make the query faster */
  'vision.explain.suggestions.title': 'Sorgunuzu iyileştirmenin bazı yolları',
  /** Verdict of an explanation: the query does slow work, but there is no faster way to get its data */
  'vision.explain.verdict.cannot-improve':
    'Bu sorgu biraz iş gerektiriyor, ancak bu veriyi almanın daha hızlı bir yolu pek yok',
  /** Verdict of an explanation: a change to the query would make it faster */
  'vision.explain.verdict.improvable': 'Bu sorgu daha hızlı olabilir',
  /** Verdict of an explanation: the query runs well as it is */
  'vision.explain.verdict.performant': 'Bu iyi ve hızlı bir sorgu',
  /** Toast shown after a code snippet was copied */
  'vision.export-query.copied': 'Kod parçacığı panoya kopyalandı',
  /** Label for the button that copies a code snippet */
  'vision.export-query.copy': 'Kod parçacığını kopyala',
  /** Label for the button that copies every file of a code snippet, each under a comment with its path */
  'vision.export-query.copy-all': 'Tüm dosyaları kopyala',
  /** Accessible label and tooltip of the icon button in a file's header that copies that file */
  'vision.export-query.copy-file': 'Dosyayı kopyala',
  /** Explanation at the top of the export query dialog */
  'vision.export-query.description':
    'Bu kod parçacıklarından biriyle bu sorguyu studio dışında çalıştırın.',
  /** Note under the curl snippet when the query is sent as a request body rather than in the URL */
  'vision.export-query.post-body-note':
    'Sorgu ve parametreler, arama parametreleri olarak {{size}} karakter tutuyor; @sanity/client {{limit}} karakterden itibaren bunları URL yerine JSON gövdesi olarak gönderir, kod parçacığı da aynısını yapar.',
  /** Title of the dialog that exports the query as code snippets */
  'vision.export-query.title': 'Sorguyu dışa aktar',
  /** Note under a snippet that reads an API token, because its perspective includes drafts or releases */
  'vision.export-query.token-env-note':
    '{{perspective}} perspective, taslakları veya release versiyonlarını döndürür; bunları yalnızca kimliği doğrulanmış bir istek okuyabilir. SANITY_API_TOKEN değişkenini yalnızca sunucuda, okuma erişimi olan bir token olarak ayarlayın.',
  /** Toast shown after the generated code was copied */
  'vision.export-types.copied': 'Kod panoya kopyalandı',
  /** Label for the button that copies the generated code */
  'vision.export-types.copy': 'Kodu kopyala',
  /** Shown in the types dialog when there is neither a schema evaluation nor a result */
  'vision.export-types.empty':
    'Tiplerin türetilebileceği bir sonuç olması için önce sorguyu çalıştırıp sonucu alın.',
  /** Why the workspace schema could not be used for the types; shown under the result fallback note */
  'vision.export-types.schema-unavailable':
    'Çalışma alanı şeması bu sorgu için kullanılamadı: {{message}}',
  /** Note shown when the types were derived from the fetched result instead of the schema */
  'vision.export-types.source.result':
    'Sorgu çalışma alanı şemasına göre değerlendirilemediği için alınan sonuçtan çıkarsandı.',
  /** Note shown when the types were derived from the workspace schema */
  'vision.export-types.source.schema':
    'Çalışma alanı şemasından, sanity typegen ile aynı şekilde çıkarsandı.',
  /** Shown when the schema cannot be evaluated and the shown result belongs to an older query */
  'vision.export-types.stale-result':
    'Gösterilen sonuç farklı bir sorgu veya parametreler için alınmış. Tiplerin türetilebileceği bir sonuç olması için önce mevcut sorgunun sonucunu alın.',
  /** Title of the dialog exporting TypeScript types for the result */
  'vision.export-types.title-typescript': 'TypeScript olarak dışa aktar',
  /** Title of the dialog exporting a Zod schema for the result */
  'vision.export-types.title-zod': 'Zod olarak dışa aktar',
  /** Button of a library function the query does not declare, which declares it at the top */
  'vision.functions.add': 'Sorguya ekle',
  /** Shown on a library function the query declares the same way */
  'vision.functions.declared': 'Bu sorguda',
  /** Lint action on a call of a library function the query does not declare */
  'vision.functions.editor.add-from-library': 'Tanımla',
  /** Note in a function's hover documentation: the API version it needs */
  'vision.functions.editor.api-version': 'API sürümü {{version}} veya üzeri gerekir',
  /** Detail of a completion for a custom function the query declares */
  'vision.functions.editor.completion-declared': 'bu sorguda',
  /** Detail of a completion for a library function, which declares it too */
  'vision.functions.editor.completion-library': 'kitaplığınızdan',
  /** Note in the hover documentation of a custom function the query declares */
  'vision.functions.editor.declared-on': 'Özel fonksiyon, {{line}}. satırda tanımlı',
  /** Note in the hover documentation of the functions that only work in delta mode */
  'vision.functions.editor.delta-only':
    "Yalnızca webhook'ların ve Sanity Functions'ın filtrelerini çalıştırdığı delta modunda çalışır",
  /** Button over a selected projection in the query editor, turning it into a custom function */
  'vision.functions.editor.extract': 'Fonksiyona dönüştür',
  /** Note in the hover documentation of a library function the query does not declare */
  'vision.functions.editor.in-library': 'Fonksiyon kitaplığınızda var, bu sorguda tanımlı değil',
  /** Link at the end of a built-in function's hover documentation */
  'vision.functions.editor.reference': 'GROQ fonksiyonları başvuru kılavuzu',
  /** Explanation under the library heading in the Functions panel */
  'vision.functions.library.description':
    "Projedeki tüm dataset'ler için bu tarayıcıda saklanır. Otomatik tamamlama bu fonksiyonları önerir; lint ise sorgunun çağırdığı bir fonksiyonu tanımlamayı önerir.",
  /** Shown in the Functions panel while the library is empty */
  'vision.functions.library.empty':
    'Sorguda tanımlı bir fonksiyonu başka sorgularda kullanmak için kaydedin.',
  /** Heading of the functions library in the Functions panel */
  'vision.functions.library.title': 'Kitaplık',
  /** Shown in the Functions panel while the query declares no custom functions */
  'vision.functions.query.empty':
    'Sorgunun başında özel fonksiyonlar tanımlayın veya imleci author->{name} gibi bir projeksiyonun içine getirip düzenleyicinin üzerindeki dönüştürme düğmesine basın ({{shortcut}}).',
  /** Heading of the functions the query declares in the Functions panel */
  'vision.functions.query.title': 'Bu sorguda',
  /** Removes a function from the library */
  'vision.functions.remove': 'Kitaplıktan kaldır',
  /** Button of a library function the query declares differently, which puts the library's version in */
  'vision.functions.replace': 'Sorguda değiştir',
  /** Accessible name of a declared function in the Functions panel, which selects it in the editor */
  'vision.functions.reveal': '{{name}} fonksiyonunu düzenleyicide göster',
  /** Button of a function the query declares that is not in the library yet */
  'vision.functions.save': 'Kitaplığa kaydet',
  /** Shown on a function the query declares the way the library has it */
  'vision.functions.saved': 'Kaydedildi',
  /** Button of a function the query declares differently from the library's version */
  'vision.functions.update': 'Kitaplığı güncelle',
  /** Button over the query editor that opens the bar writing a query from a description */
  'vision.generate.button': 'Oluştur',
  /** Closes the generate query bar */
  'vision.generate.close': 'Kapat',
  /** Explanation under the generate query field */
  'vision.generate.description':
    'Sanity Agent Actions, açıklamanıza ve belge türlerine göre GROQ sorgusunu yazar ve Content Lake her denemeyi kontrol eder; her deneme bir AI kredisi kullanır. Bu sekmedeki sorgunun yerini alır ve çalışır; düzenleyicide geri al seçeneği önceki sorguyu geri getirir.',
  /** Shown when no query could be generated, above the reason */
  'vision.generate.failed': 'Sorgu oluşturulamadı',
  /** Accessible label of the description field in the generate query bar */
  'vision.generate.label': 'Sorgu neyi getirmeli?',
  /** Opens the last rejected attempt, without running it, to fix it by hand */
  'vision.generate.open-anyway': 'Son denemeyi aç',
  /** Placeholder of the description field in the generate query bar */
  'vision.generate.placeholder': 'En yeni 10 yazar, önce soyadına sonra adına göre sıralı',
  /** Shown while the first attempt at a query is written */
  'vision.generate.progress': 'Sorgu yazılıyor…',
  /** Shown while a rejected attempt is retried */
  'vision.generate.progress-retry': 'Sorgu düzeltiliyor (deneme {{attempt}}/{{max}})…',
  /** Button generating the query */
  'vision.generate.submit': 'Oluştur',
  /** Link at the bottom of a help popover, to the docs page about what it explains */
  'vision.help.read-docs': 'Belgeleri oku',
  /** Heading of the explanation summary an AI improvement of the query followed, in the history */
  'vision.history.ai.explanation': 'Açıklama',
  /** In a history entry, what the AI was asked when it fitted the query to the document list */
  'vision.history.ai.fit-document-list':
    'Documents görünümünün sonucu listeleyebilmesi için sorgunun değiştirilmesi istendi',
  /** Heading of the lint findings Fix with AI was asked to fix, in the history */
  'vision.history.ai.lint-findings': 'Lint bulguları',
  /** Where a lint finding Fix with AI was asked to fix is, in the history */
  'vision.history.ai.lint-location': 'Satır {{line}}, sütun {{column}}',
  /** Heading of the description the user wrote for Generate query or Edit with AI, in the history */
  'vision.history.ai.prompt': 'İstem',
  /** Heading of the explanation's suggestions an AI improvement made, in the history */
  'vision.history.ai.suggestions': 'Öneriler',
  /** Badge on a history entry the API CDN answered */
  'vision.history.cdn': 'API CDN',
  /** Badge on a history entry the API CDN answered from its cache */
  'vision.history.cdn-cache-hit': 'CDN önbellek isabeti',
  /** A history entry whose result differs from the previous result, which is no longer kept */
  'vision.history.changed': 'Değişti',
  /**
   * Toggle on a history entry that shows how its request and result differ from the previous
   * successful fetch
   */
  'vision.history.changes': 'Değişiklikler',
  /** Shown instead of the changes when they could not be loaded or rendered */
  'vision.history.changes-failed': 'Değişiklikler gösterilemedi.',
  /** Button retrying to show the changes of a history entry */
  'vision.history.changes-retry': 'Yeniden dene',
  /** Above the changes of a history entry: the fetch they are compared with */
  'vision.history.compared-with': '{{time}} tarihindeki getirme işlemiyle karşılaştırıldı',
  /**
   * Label of the diff of the GROQ query in the changes of a history entry an AI action wrote: the
   * query the action started from, and the one it wrote
   */
  'vision.history.diff.ai-query': 'AI öncesi ve sonrası sorgu',
  /** Label of the diff of the GROQ params in a history entry's changes */
  'vision.history.diff.params': 'Parametreler',
  /** Label of the diff of the GROQ query in a history entry's changes */
  'vision.history.diff.query': 'Sorgu',
  /** Instead of the query diff, when the two queries only differ in whitespace and line breaks */
  'vision.history.diff.query-formatting-only': 'Yalnızca biçimlendirme değişti',
  /** Label of the diff of the query result in a history entry's changes */
  'vision.history.diff.result': 'Sonuç',
  /**
   * Label of the diff of the request URL in a history entry's changes: the API host, version and
   * dataset, and options such as the perspective
   */
  'vision.history.diff.url': "İstek URL'si",
  /** Empty state of the history panel */
  'vision.history.empty': 'Henüz hiçbir şey getirilmedi',
  /** Status label for a failed fetch in the history */
  'vision.history.failed': 'Başarısız',
  /** Button putting the hidden fields back into the diff out of a history entry's changes */
  'vision.history.hide-hidden': 'Gizle',
  /** Next to a history entry's changes: the fields the diff leaves out */
  'vision.history.hiding': 'Gizlenen alanlar: {{fields}}',
  /** A history entry whose result only differs from the previous one in hidden fields */
  'vision.history.only-hidden-changed': 'Yalnızca gizli alanlar değişti',
  /** History reason: Edit with AI changed the tab's query as the user described, and ran it */
  'vision.history.reason.ai.edit': 'AI ile düzenlendi',
  /** History reason: AI rewrote the query so its result lists documents, and ran it */
  'vision.history.reason.ai.fit-document-list': 'AI ile belge listesi için güncellendi',
  /** History reason: Fix with AI in the Lint panel fixed the query's lint findings, and ran it */
  'vision.history.reason.ai.fix-lint': 'Lint sorunları AI ile düzeltildi',
  /** History reason: Generate query wrote a query from the user's description, and ran it */
  'vision.history.reason.ai.generate': 'AI ile oluşturuldu',
  /** History reason: Improve query made the explanation's suggestions to the query, and ran it */
  'vision.history.reason.ai.improve': 'Açıklamaya göre AI ile iyileştirildi',
  /** History reason: a tab opened with a generated query fetched it */
  'vision.history.reason.generated': 'Oluşturulan sorgu',
  /** History reason: a link to the tool named a query URL, which opened in a tab and ran */
  'vision.history.reason.link': 'Açılan bağlantı',
  /** History reason: a live event matched the query's sync tags */
  'vision.history.reason.live': 'Canlı güncelleme',
  /** History reason: the live connection asked every client to refetch */
  'vision.history.reason.live-restart': 'Canlı bağlantı yeniden başlatıldı',
  /** History reason: a saved query was loaded into a tab that refetches automatically */
  'vision.history.reason.load': 'Sorgu yüklendi',
  /** History reason: the fetch button was pressed */
  'vision.history.reason.manual': 'Getir düğmesi',
  /** History reason: dataset, API version or perspective changed while refetching automatically */
  'vision.history.reason.options': 'Seçenekler değişti',
  /** History reason: a query URL was pasted into the tab, which runs it */
  'vision.history.reason.paste': 'Yapıştırılan URL',
  /** History reason: a tab that refetches automatically was opened again, or the studio reloaded */
  'vision.history.reason.resume': 'Otomatik yeniden getirme sürdürüldü',
  /** History reason: the keyboard shortcut was used */
  'vision.history.reason.shortcut': 'Klavye kısayolu',
  /** A history entry whose result is the same as the previous result, for a changed request */
  'vision.history.same-result': 'Aynı sonuç',
  /** Button showing the hidden fields in a history entry's changes */
  'vision.history.show-hidden': 'Onları göster',
  /** Next to a history entry's changes while the hidden fields are shown */
  'vision.history.showing-hidden': 'Varsayılan olarak gizlenen {{fields}} gösteriliyor',
  /** A history entry whose result, or the previous one, is too large to compare */
  'vision.history.too-large': 'Karşılaştırılamayacak kadar büyük',
  /** A history entry whose result is the same as the previous result */
  'vision.history.unchanged': 'Değişiklik yok',
  /** Shown in the Lint panel while the query has no lint findings */
  'vision.lint.empty':
    "Lint bulgusu yok. GROQ linter'ın sorguda tespit ettiği sorunlar siz yazdıkça burada listelenir; düzenleyicide seçmek için birine tıklayın.",
  /** Button in the Lint panel that fixes the listed problems with Agent Actions */
  'vision.lint.fix': 'Yapay zeka ile düzelt',
  /** Shown when the lint problems could not be fixed, above the reason */
  'vision.lint.fix.failed': 'Sorunlar düzeltilemedi',
  /** Opens the last rejected fix, without running it, to finish by hand */
  'vision.lint.fix.open-anyway': 'Son denemeyi aç',
  /** Shown while the fixed query is written */
  'vision.lint.fix.progress': 'Sorgu düzeltiliyor…',
  /** Button in the Lint panel when every listed problem has a suggestion, which it writes in place without Agent Actions */
  'vision.lint.fix.suggestions': 'Önerileri uygula',
  /** Where a lint finding sits in the query, shown under its message */
  'vision.lint.position': 'Satır {{line}}, sütun {{column}}',
  /** Where a lint finding caused by a param's value is: the param, and the item in it (`type`, `types[1]`) */
  'vision.lint.position-param': 'Parametreler · {{param}}',
  /** Severity badge of a lint finding */
  'vision.lint.severity.error': 'Hata',
  /** Severity badge of a lint finding */
  'vision.lint.severity.hint': 'İpucu',
  /** Severity badge of a lint finding */
  'vision.lint.severity.info': 'Bilgi',
  /** Severity badge of a lint finding */
  'vision.lint.severity.warning': 'Uyarı',
  /** Lint action writing the type, field or operator a schema finding suggests */
  'vision.lint.use-suggestion': '{{suggestion}} kullan',
  /** Button in the request column's action bar that refetches automatically */
  'vision.live.button': 'Canlı getirme',
  /** Tooltip of the Live button while automatic refetching is off */
  'vision.live.button.start': 'Sonuçtaki belgeler her değiştiğinde yeniden getir',
  /** Tooltip of the Stop live button, while the tab refetches automatically */
  'vision.live.button.stop':
    'Sonuçtaki belgeler değiştiğinde getirmeyi durdur. now() gibi hiçbir belge değişikliğinin etkilemediği sonuçlar için Getir düğmesi isteğe bağlı olarak getirmeye devam eder',
  /** Error shown when the live connection breaks */
  'vision.live.error': 'Canlı güncellemelerin bağlantısı kesildi: {{message}}',
  /** The Live fetch button while the tab refetches automatically, stopping it */
  'vision.live.stop': 'Canlıyı durdur',
  /** Button in the Mutate panel adding a mutation to the list */
  'vision.mutate.add': 'Mutasyon ekle',
  /** Adds a mutation creating a document, with the type of the result's first document */
  'vision.mutate.add.create': 'Belge oluştur',
  /** Adds a mutation deleting a document, its ID to fill in */
  'vision.mutate.add.delete': 'Belge sil',
  /** Adds a mutation deleting the documents of the shown result */
  'vision.mutate.add.delete-result': 'Sonuçtaki dokümanları sil',
  /** Adds a mutation patching a document, its ID to fill in */
  'vision.mutate.add.patch': 'Bir dokümana patch uygula',
  /** Adds a mutation patching the documents of the shown result */
  'vision.mutate.add.patch-result': 'Sonuçtaki dokümanlara patch uygula',
  /** Shown once the mutations were applied */
  'vision.mutate.applied':
    "{{transactionId}} işlemiyle {{dataset}} dataset'ine uygulandı. Değiştirilen doküman sayısı: {{count}}.",
  /** Button applying the mutations a dry run showed */
  'vision.mutate.apply': "{{dataset}} dataset'ine uygula",
  /** Heading of the error shown when applying the mutations failed */
  'vision.mutate.apply-failed': "Mutation'lar uygulanmadı",
  /** Next to Apply while the mutations as they are have had no dry run */
  'vision.mutate.apply-needs-preview':
    'Uygula, deneme çalıştırmasında gösterilenleri gönderir: önce bir deneme çalıştırması yapın.',
  /** Option giving array items without a _key one */
  'vision.mutate.auto-keys': '_key bulunmayan dizi öğelerine _key ekle',
  /** Under the option giving array items a _key */
  'vision.mutate.auto-keys.description':
    "Studio'nun bir dizi öğesini düzenleyebilmesi için her öğede _key bulunması gerekir.",
  /** Button showing a document's changes in the dry run */
  'vision.mutate.changes': 'Değişiklikler',
  /** Shown instead of a document's changes when they could not be loaded or rendered */
  'vision.mutate.changes-failed': 'Değişiklikler gösterilemedi.',
  /** Button retrying to show a document's changes */
  'vision.mutate.changes-retry': 'Yeniden dene',
  /** What the Mutate panel does */
  'vision.mutate.description':
    "Mutation'ları Mutations API'nin kabul ettiği biçimde bir liste olarak yazın: ID ile veya GROQ sorgusuyla create, createOrReplace, createIfNotExists, delete ve patch. Deneme çalıştırması, hiçbir şeyi değiştirmeden her dokümana ne olacağını gösterir; Uygula ise bunları hesabınızla tek bir işlemde dataset'e yazar.",
  /** What the API says went wrong with one of the mutations */
  'vision.mutate.failure-item': 'Mutation {{index}}: {{message}}',
  /** Tooltip and accessible label of the button opening the generate mutations field */
  'vision.mutate.generate.button': 'Mutation oluştur',
  /** Explanation under the generate mutations field */
  'vision.mutate.generate.description':
    "Sanity Agent Actions; açıklamanızdan, sonuçtaki dokümanlardan ve bunların türlerinden yola çıkarak mutation'ları yazar ve her denemeyi bir deneme çalıştırmasıyla kontrol eder; her deneme bir AI kredisi kullanır. Oluşturulanlar buradaki mutation'ların yerini alır, geri al ile eskilerine dönebilirsiniz; siz uygulayana kadar hiçbir şey yazılmaz.",
  /** Shown when no mutations could be generated, above the reason */
  'vision.mutate.generate.failed': "Mutation'lar oluşturulamadı",
  /** Accessible label of the description field in the generate mutations bar */
  'vision.mutate.generate.label': "Mutation'lar ne yapmalı?",
  /** Placeholder of the description field in the generate mutations bar */
  'vision.mutate.generate.placeholder': 'Sonuçtaki dokümanların başlığını foobar olarak değiştir',
  /** Shown while the first attempt at the mutations is written */
  'vision.mutate.generate.progress': "Mutation'lar yazılıyor…",
  /** Shown while an attempt the dry run turned down is retried */
  'vision.mutate.generate.progress-retry':
    "Mutation'lar düzeltiliyor (deneme {{attempt}} / {{max}})…",
  /** Under the dry run: the fields the diffs leave out */
  'vision.mutate.hiding':
    "History'de olduğu gibi, değişikliklerde şu alanlar gösterilmez: {{fields}}.",
  /** Shown when the mutations are not valid JSON */
  'vision.mutate.invalid-json': "Mutation'lar geçerli JSON değil: {{message}}",
  /** Shown when a mutation does not name exactly one thing to do */
  'vision.mutate.invalid-mutation':
    'Mutation {{index}}; create, createOrReplace, createIfNotExists, delete veya patch işlemlerinden tam olarak birini içermelidir.',
  /** Label of the mutations editor */
  'vision.mutate.mutations': "Mutation'lar",
  /** The dry run touched no documents */
  'vision.mutate.no-documents': 'Mutasyonlar hiçbir belgeyi etkilemiyor.',
  /** Shown when the JSON is not a list of mutations */
  'vision.mutate.not-a-list':
    'Bir mutasyon listesi, tek bir mutasyon veya mutasyon listesi içeren bir istek gövdesi yazın.',
  /** Under the dry run when it touched more documents than it compares */
  'vision.mutate.not-shown': 'Etkilenen ancak burada karşılaştırılmayan diğer belgeler: {{count}}',
  /** A document the mutations create */
  'vision.mutate.operation.create': 'Oluşturma',
  /** A document the mutations delete */
  'vision.mutate.operation.delete': 'Silme',
  /** A document the mutations touch without changing its content */
  'vision.mutate.operation.none': 'Değişiklik yok',
  /** A document the mutations change */
  'vision.mutate.operation.update': 'Güncelleme',
  /** Button running the mutations as a dry run */
  'vision.mutate.preview': 'Deneme çalıştırması',
  /** Heading of the error shown when the dry run failed */
  'vision.mutate.preview-failed': 'Deneme çalıştırması başarısız oldu',
  /** Heading of the dry run's outcome */
  'vision.mutate.preview-heading': 'Deneme çalıştırması',
  /** Shown over a dry run made for other mutations, another dataset or other options */
  'vision.mutate.stale':
    'Bu deneme çalıştırmasından sonra mutasyonlar, dataset veya seçenekler değişti. Uygulamak için yeniden çalıştırın.',
  /** How many documents the dry run changes and leaves as they are */
  'vision.mutate.summary': 'Değişen: {{changed}} · Değişmeyen: {{unchanged}}',
  /** In the Response panel: whether a cache answered the query */
  'vision.network.cache': 'Önbellek',
  /** The API CDN answered from its cache */
  'vision.network.cache.hit': 'İsabet',
  /** Under the details of a CDN cache hit */
  'vision.network.cache.hit-explained':
    "CDN, size yakın bir konumdan önbelleğe aldığı bir yanıtı döndürdü; sorgu API'ye ulaşmadı.",
  /** The API CDN answered with a response this session had not seen */
  'vision.network.cache.miss': 'Bu oturumun anlayabildiği kadarıyla ıskalama',
  /** The API answered, which caches nothing */
  'vision.network.cache.none': 'Yok, API her isteği güncel içerikle yanıtlar',
  /** In the Response panel: the round trip, from sending the query to the end of the response */
  'vision.network.end-to-end-time': 'Uçtan uca süre',
  /** In the Response panel: the endpoint that answered */
  'vision.network.endpoint': 'Yanıtlayan',
  /** The live API answered */
  'vision.network.endpoint.api': 'API',
  /** The API CDN answered */
  'vision.network.endpoint.cdn': 'API CDN',
  /** In the Response panel: the time the query took on the server */
  'vision.network.execution-time': 'Yürütme süresi',
  /** In the Response panel: the HTTP method the query was sent with */
  'vision.network.method': 'Yöntem',
  /** The query and its params went in the URL */
  'vision.network.method.get': "GET, sorgu ve parametreler URL'de",
  /** The query and its params went in the request body */
  'vision.network.method.post': 'POST, sorgu ve parametreler JSON gövdesinde',
  /** Under the method of a POST request: why the query was not sent in the URL */
  'vision.network.method.post-explained':
    "Sorgu ve parametreler, arama parametresi olarak {{size}} karakter tutuyor; API bir URL'nin uzunluğunu sınırladığından @sanity/client, {{limit}} karakterden itibaren bunları JSON gövdesi olarak gönderir. Seçenekler URL'de kalır.",
  /** In the Response panel: the region the query ran in */
  'vision.network.region': 'Sorgunun çalıştığı yer',
  /** The response did not say where the query ran */
  'vision.network.region.unknown': 'Bildirilmedi',
  /**
   * In the Response panel: the round trip and the time on the server
   * @deprecated no longer in use
   */
  'vision.network.timing': 'Süre',
  /** In the Response panel: the trace of the request, for Sanity support */
  'vision.network.trace': 'İzleme kimliği',
  /** Tooltip next to the endpoint in the Response panel while queries go to the API */
  'vision.network.use-cdn-hint':
    "Sorguları CDN üzerinden göndermek için Seçenekler'de API CDN'ini kullan ayarını açın.",
  /** Names the info button that shows how to send queries through the API CDN */
  'vision.network.use-cdn-hint.label': 'API CDN hakkında',
  /** Label of the browser's marker on the Response panel's globe, placed from its time zone */
  'vision.network.you': 'Siz',
  /** Heading of the API version list's dated versions, below its Today option */
  'vision.options.api-version.dated': 'Tarihli sürümler',
  /** Under vX in the API version list */
  'vision.options.api-version.experimental': 'Deneysel',
  /** Under v1 in the API version list */
  'vision.options.api-version.legacy': 'Eski, önerilmez',
  /** Under the first option of the API version list, which is today's date */
  'vision.options.api-version.today': 'Bugün',
  /** Under the API version content variants need, in the API version list */
  'vision.options.api-version.variants': 'Varyantlar için gerekli',
  /** The first and default option of the dataset, perspective and variant menus, which follows the workspace and navbar */
  'vision.options.auto': 'Otomatik',
  /** What a picker's button shows while Auto is selected; the name is what Auto resolves to */
  'vision.options.auto.button': 'Otomatik ({{name}})',
  /** Label of the Options field that holds the API CDN switch */
  'vision.options.caching-label': 'Önbelleğe alma',
  /** Under the dataset menu's Auto option: the workspace's dataset, which it follows */
  'vision.options.dataset.auto.subtitle': "Çalışma alanı dataset'i: {{dataset}}",
  /** Shown in the dataset menu when the search matches no dataset */
  'vision.options.dataset.no-matches': 'Eşleşen dataset yok',
  /** Heading of the dataset menu's datasets no workspace of this project uses */
  'vision.options.dataset.other-datasets': "Diğer dataset'ler",
  /** Placeholder of the search field at the top of the dataset menu */
  'vision.options.dataset.search-placeholder': 'Dataset ara',
  /** Heading of the dataset menu's datasets the other workspaces of this project use */
  'vision.options.dataset.workspace-datasets': "Çalışma alanı dataset'leri",
  /** Label for the "Include content source map" switch */
  'vision.options.include-source-map': "Content Source Map'i dahil et",
  /** Description for the "Include content source map" switch, in its info tooltip */
  'vision.options.include-source-map.description':
    "Yanıta, Content Source Map sekmesinde gösterilen resultSourceMap'i ekler.",
  /** Under the perspective menu's Auto option; the name is the navbar's perspective */
  'vision.options.perspective.auto.subtitle': "Studio'yu takip eder: {{name}}",
  /** Under the perspective menu's API default option while the API version does not parse */
  'vision.options.perspective.default.subtitle': 'API sürümünün varsayılanı neyse o',
  /**
   * Under the perspective menu's API default option: the perspective the API applies to a query
   * without one, for the selected API version
   */
  'vision.options.perspective.default.subtitle-for-version':
    'API sürümü {{apiVersion}} için varsayılan: {{perspective}}',
  /** Names the help button beside the perspective menu, which explains perspectives */
  'vision.options.perspective.help': "Perspective'ler hakkında",
  /** Heading of the perspective menu's group of perspectives only Vision offers */
  'vision.options.perspective.more': "Diğer perspective'ler",
  /** Shown in the perspective menu when the search matches no perspective */
  'vision.options.perspective.no-matches': 'Eşleşen perspective yok',
  /**
   * Notice in Options while the API version is too old for any perspective, so queries go out
   * without one. The perspective is named as the perspective select names it; the required
   * version is the first one that takes perspectives.
   */
  'vision.options.perspective.not-sent':
    "{{perspective}} perspective'i gönderilmiyor: API sürümü {{apiVersion}} perspective'leri desteklemediğinden sorgular perspective olmadan çalışır. Uygulamak için {{requiredApiVersion}} veya sonraki bir sürümü kullanın.",
  /**
   * Notice in Options while the API version is too old for release perspectives (a pinned
   * release, scheduled drafts), so queries go out without a perspective. The required version is
   * the first one that takes releases in a perspective.
   */
  'vision.options.perspective.not-sent-release':
    "{{perspective}} perspective'i gönderilmiyor: API sürümü {{apiVersion}} release perspective'lerini desteklemediğinden sorgular perspective olmadan çalışır. Uygulamak için {{requiredApiVersion}} veya sonraki bir API sürümünü kullanın.",
  /** Under the perspective menu's raw option */
  'vision.options.perspective.raw.subtitle':
    'Taslaklar ve versiyonlar dahil, saklandığı haliyle tüm dokümanlar',
  /** Placeholder of the search field at the top of the perspective menu */
  'vision.options.perspective.search-placeholder': 'Perspective ara',
  /** Label of the switch that sends queries to the API CDN */
  'vision.options.use-cdn': "API CDN'i kullan",
  /** Note in the API CDN switch's info tooltip while the studio signs in with a cookie */
  'vision.options.use-cdn.anonymous':
    "Bu studio oturumunuzu bir çerezle açıyor, ancak API CDN bu çerezi hiçbir zaman almaz: anonim bir ziyaretçiye nasıl yanıt veriyorsa öyle yanıt verir, yani herkese açık bir dataset'in gösterdiklerini döndürür.",
  /**
   * Why the API CDN is asked for but not used: the perspective is the one the perspective
   * select shows, such as "Global (drafts)"
   */
  'vision.options.use-cdn.blocked':
    "API CDN taslakları veya release'leri sunmaz, bu nedenle {{perspective}} perspective'ini kullanan sorgular API'ye gider. Yayımlanmış veya ham perspective ile CDN kullanılır.",
  /** Heading of the notice shown while the perspective keeps queries off the API CDN */
  'vision.options.use-cdn.blocked.title': "Sorgular CDN'e değil, API'ye gidiyor",
  /** Description of the API CDN switch, in its info tooltip */
  'vision.options.use-cdn.description':
    "@sanity/client içindeki useCdn: true gibi, yayımlanmış ve ham perspective'lerde sorguyu API CDN'e gönderir: taslaklar ve release'ler her zaman API'ye gider. Yanıtları bir dakikaya kadar önbellekte tutulur; bir yanıt önbellekten geldiğinde Yanıt paneli bunu gösterir.",
  /** The short line under the API CDN switch; the rest is in its tooltip */
  'vision.options.use-cdn.summary': 'Yayımlanmış ve ham için önbellekli yanıtlar',
  /** Button in the API CDN notice switching the tab to the published perspective */
  'vision.options.use-cdn.use-published': "Yayımlanmış perspective'ini kullan",
  /** Label of the variant field */
  'vision.options.variant-label': 'Varyant',
  /** Under the variant menu's Auto option; the name is the navbar's variant */
  'vision.options.variant.auto.subtitle': "Studio'yu takip eder: {{name}}",
  /** Under the variant menu's Auto option while the navbar has no variant selected */
  'vision.options.variant.auto.subtitle-none': "Studio'yu takip eder; studio'da seçili varyant yok",
  /** Variant option sending no variant */
  'vision.options.variant.none': 'Yok',
  /** Under the variant menu's None option */
  'vision.options.variant.none.subtitle': 'Varyantsız sorgular',
  /**
   * Accessible name of the chip in the request column's action bar while the tab queries another
   * dataset than the workspace; the chip shows a database icon and the dataset name
   */
  'vision.overrides.dataset.button': 'Dataset {{dataset}}',
  /** Tooltip of the dataset override chip */
  'vision.overrides.dataset.tooltip':
    "{{dataset}} dataset'i, çalışma alanının {{workspaceDataset}} dataset'inden farklı. Seçenekler'de değiştirmek için seçin.",
  /**
   * Accessible name of the chip in the request column's action bar while the tab's perspective
   * differs from the navbar's; the chip shows the perspective menu's icon and the perspective name
   */
  'vision.overrides.perspective.button': 'Perspective {{perspective}}',
  /** Tooltip of the perspective override chip; both names as the perspective select shows them */
  'vision.overrides.perspective.tooltip':
    "{{perspective}} perspective'i, genel {{globalPerspective}} perspective'inden farklı. Seçenekler'de değiştirmek için seçin.",
  /** Chip in the request column's action bar while the tab sends no variant but the navbar has one */
  'vision.overrides.variant.button': 'Varyant yok',
  /** Tooltip of the variant override chip */
  'vision.overrides.variant.tooltip':
    'Sorgular variant göndermiyor; bu, genel variant {{variant}} değerinden farklı. Seçenekler bölümünden değiştirmek için seçin.',
  /** Accessible label for collapsing a bottom panel */
  'vision.panel.collapse': 'Paneli daralt',
  /** Label of the Delta tab in the response panel, which tests the query in delta mode */
  'vision.panel.delta': 'Delta',
  /** Accessible label for expanding a bottom panel */
  'vision.panel.expand': 'Paneli genişlet',
  /** Label of the "Explain" tab in the response panel: the query plan and an explanation */
  'vision.panel.explain': 'Açıklama',
  /** Label of the Functions tab in the request panel */
  'vision.panel.functions': 'Fonksiyonlar',
  /** Label of the "History" tab in the response panel */
  'vision.panel.history': 'Geçmiş',
  /** Label of the "Lint" tab in the request panel, listing the query's lint findings */
  'vision.panel.lint': 'Lint',
  /** Label of the Lint tab when the query has findings. `count` is how many */
  'vision.panel.lint-count': 'Lint ({{count}})',
  /** Label of the Mutate tab in the response panel, which runs and applies mutations */
  'vision.panel.mutate': 'Mutasyon',
  /** Label of the "Options" panel in the request column */
  'vision.panel.options': 'Seçenekler',
  /** Label of the "Response" tab in the response panel */
  'vision.panel.response': 'Yanıt',
  /** Label of the "Content Source Map" tab in the response panel */
  'vision.panel.source-map': 'Content Source Map',
  /** Button adding an item to a list param in the params form */
  'vision.params-form.add-item': 'Öğe ekle',
  /** Placeholder of a params form field that takes any JSON value */
  'vision.params-form.any-placeholder':
    'Herhangi bir JSON değeri; diğer metinler dize olarak gönderilir',
  /** Accessible label of the button setting a param the query treats as optional to null */
  'vision.params-form.clear': '${{name}} parametresini null yap',
  /** Accessible label of the info icon showing a params form field's type and usages */
  'vision.params-form.details': '${{name}} hakkında',
  /** Shown in the params form when the query uses no params */
  'vision.params-form.empty':
    'Sorgu parametre kullanmıyor. Sorgudaki her $name için burada bir alan görünür.',
  /** Shown in the params form while the params JSON cannot be parsed */
  'vision.params-form.invalid-json':
    'Parametreler geçerli JSON değil. Burada düzenlemek için JSON görünümünde düzeltin.',
  /** A boolean param's value is not true or false; it is sent anyway */
  'vision.params-form.invalid.boolean': 'true veya false değil; {{value}} olarak gönderildi',
  /** A document type param's value is not a document type of the workspace; it is sent anyway */
  'vision.params-form.invalid.document-type':
    'Bu çalışma alanında bir belge türü değil; yine de gönderildi',
  /** A whole number param (a slice bound, a count, a field of whole numbers) holds a fraction */
  'vision.params-form.invalid.integer': 'Tam sayı değil; yine de gönderildi',
  /** A list param's value is not a list; it is sent anyway */
  'vision.params-form.invalid.list': 'Liste değil; {{value}} olarak gönderildi',
  /** A number param's value is above the largest value the query or the schema takes */
  'vision.params-form.invalid.max': 'Üst sınır olan {{max}} değerinden büyük; yine de gönderildi',
  /** A number param's value is below the smallest value the query or the schema takes */
  'vision.params-form.invalid.min': 'Alt sınır olan {{min}} değerinden küçük; yine de gönderildi',
  /** A number param's value is not a number; it is sent anyway */
  'vision.params-form.invalid.number': 'Sayı değil; metin olarak gönderildi',
  /** A param's value is not one of the values the schema allows; it is sent anyway */
  'vision.params-form.invalid.option': 'Bilinen değerlerden biri değil; yine de gönderildi',
  /** A text param's value is not text; it is sent anyway */
  'vision.params-form.invalid.string': 'Metin değil; {{value}} olarak gönderildi',
  /** Accessible label of an item input of a list param in the params form */
  'vision.params-form.item-label': '${{name}}, {{index}}. öğe',
  /** Placeholder of an item input of a list param in the params form */
  'vision.params-form.item-placeholder': 'Öğe',
  /**
   * Shown under a list param in the Form view when it has more items than the form renders.
   * Switch to the JSON view to edit the rest.
   */
  'vision.params-form.list-truncated':
    '{{count}} öğeden ilk {{shown}} tanesi gösteriliyor. Kalanını düzenlemek için JSON görünümüne geçin.',
  /** Shown in the params form when the workspace schema could not be read */
  'vision.params-form.no-schema':
    'Türler yalnızca sorgudan geliyor: çalışma alanı şeması okunamadı.',
  /** Shown in the params form while the params JSON is valid but not an object, such as a list; fields would replace it */
  'vision.params-form.not-an-object':
    'Parametreler bir JSON nesnesi olmadığı için {} olarak gönderiliyor. Burada düzenlemek için JSON görünümünde bunları bir nesneye dönüştürün.',
  /** Placeholder of a params form field without a value, and the state of an unset boolean */
  'vision.params-form.not-set': 'Ayarlanmadı',
  /** Placeholder of a params form field whose param is null; typing sends text instead */
  'vision.params-form.null': 'null',
  /** Accessible label of the preview of an object param, which opens a dialog to edit its keys */
  'vision.params-form.object.edit': '{{name}} parametresini düzenle',
  /** In the dialog of an object param whose keys are neither read by the query nor set */
  'vision.params-form.object.empty':
    "Sorgu bu parametrenin hiçbir anahtarını okumuyor. Anahtar eklemek için parametre JSON'unu kullanın.",
  /** Button removing a param the query does not use from the params */
  'vision.params-form.remove': 'Kaldır',
  /** Button removing every param the query does not use from the params */
  'vision.params-form.remove-all': 'Tümünü kaldır',
  /** Accessible label of the button removing an item from a list param */
  'vision.params-form.remove-item': 'Öğeyi kaldır',
  /** Tooltip of the alert icon of a params form field whose param has no value */
  'vision.params-form.required': 'Bu parametreye bir değer verilene kadar sorgu başarısız olur',
  /** Shown in the params form when the query does not parse */
  'vision.params-form.syntax-error':
    'Sorgu ayrıştırılamadığı için parametreleri türleri olmadan listeleniyor.',
  /** In the details tooltip of a params form field: the type of value the query expects */
  'vision.params-form.type-detail': 'tür: {{type}}',
  /** Type hint of a params form field: any JSON value */
  'vision.params-form.type.any': 'herhangi bir JSON değeri',
  /** Type hint of a params form field: true or false */
  'vision.params-form.type.boolean': 'true veya false',
  /** Type hint of a params form field: an ISO 8601 date and time */
  'vision.params-form.type.datetime': 'tarih ve saat (ISO 8601)',
  /** Type hint of a params form field: a document ID */
  'vision.params-form.type.document-id': 'belge kimliği',
  /** Type hint of a params form field: one of the workspace's document types */
  'vision.params-form.type.document-type': 'belge türü',
  /** Type hint of a params form field: a whole number */
  'vision.params-form.type.integer': 'tam sayı',
  /** Type hint of a params form field: a list of values */
  'vision.params-form.type.list': 'liste, her biri {{type}}',
  /** Type hint of a params form field: a number with a largest value */
  'vision.params-form.type.max': '{{type}}, en fazla {{max}}',
  /** Type hint of a params form field: a number with a smallest value */
  'vision.params-form.type.min': '{{type}}, en az {{min}}',
  /** Type hint of a params form field: a number */
  'vision.params-form.type.number': 'sayı',
  /** Type hint of a params form field: an object whose keys the query reads */
  'vision.params-form.type.object': 'nesne',
  /** Type hint of a params form field: one of the values the schema allows */
  'vision.params-form.type.options': '{{type}}, {{count}} değerden biri',
  /** Type hint of a params form field: a number between a smallest and a largest value */
  'vision.params-form.type.range': '{{type}}, en az {{min}}, en fazla {{max}}',
  /** Type hint of a params form field: text */
  'vision.params-form.type.string': 'metin',
  /** Accessible label of the info icon by the unused params heading, about where types come from */
  'vision.params-form.types-details': 'Parametre türleri hakkında',
  /** Heading of the params the query does not use, listed in the params form */
  'vision.params-form.unused': 'Sorguda kullanılmayanlar',
  /** Before the expressions that use a param, in the params form */
  'vision.params-form.used-in': 'Kullanıldığı yer',
  /** Accessible label of the `…` menu next to the params view tabs */
  'vision.params.actions': 'Parametre işlemleri',
  /** Accessible label of the button next to the params view tabs that copies the params */
  'vision.params.copy': 'Parametreleri kopyala',
  /** Accessible name of the params JSON editor */
  'vision.params.editor': 'Sorgu parametreleri, JSON',
  /** Menu item in the params `…` menu exporting TypeScript types for the params */
  'vision.params.export-typescript': 'TypeScript olarak dışa aktar…',
  /** Tooltip of the params export menu items when the query uses no params */
  'vision.params.export-unavailable':
    'Sorgu, türleri dışa aktarılacak hiçbir parametre kullanmıyor',
  /** Menu item in the params `…` menu exporting a Zod schema for the params */
  'vision.params.export-zod': 'Zod olarak dışa aktar…',
  /** Note at the top of the dialog exporting types for the params */
  'vision.params.export.source':
    'Parametre formundaki türlerle aynı şekilde, sorgunun her parametreyi nasıl kullandığından çalışma alanı şemasına göre çıkarılmıştır.',
  /** Shown in the params export dialog when the workspace schema could not be read */
  'vision.params.export.source-no-schema':
    'Sorgunun her parametreyi nasıl kullandığından çıkarılmıştır. Çalışma alanı şeması okunamadığından, alanlarla karşılaştırılan parametreler yalnızca sorgudan anlaşılabildiği ölçüde türlendirilir.',
  /** Caution in the params export dialog when the query does not parse */
  'vision.params.export.syntax-error':
    'Sorgu ayrıştırılamıyor; bu nedenle ayrıştırılabilene kadar parametrelerinin türü unknown olarak belirlenir.',
  /** Title of the dialog exporting TypeScript types for the params */
  'vision.params.export.title-typescript': 'Parametreleri TypeScript olarak dışa aktar',
  /** Title of the dialog exporting a Zod schema for the params */
  'vision.params.export.title-zod': 'Parametreleri Zod olarak dışa aktar',
  /** Accessible label of the button next to the params view menu that reformats the params JSON */
  'vision.params.format': 'Parametreleri biçimlendir',
  /** Accessible label of the params view dropdown, with the view it shows such as JSON */
  'vision.params.view.button': 'Parametreleri düzenleme görünümü: {{view}}',
  /** Menu item editing the params as a form inferred from the query */
  'vision.params.view.form': 'Form',
  /** Menu item editing the params as JSON */
  'vision.params.view.json': 'JSON',
  /** Accessible label of the menu switching how the params are edited */
  'vision.params.view.label': 'Parametreleri şu şekilde düzenle',
  /** Toast shown after a query URL was pasted and loaded into the tab */
  'vision.paste.parsed': "Yapıştırılan URL'den sorgu yüklendi",
  /** Toast shown after a curl command for a query was pasted and loaded into the tab */
  'vision.paste.parsed-curl': 'Yapıştırılan cURL komutundan sorgu yüklendi',
  /** Toast shown when a pasted URL used a content variant the tab does not send */
  'vision.paste.unavailable-variant':
    'Yapıştırılan URL "{{variant}}" varyantını kullanıyor; sorguyu bu varyantla çalıştırmak için gezinme çubuğundan seçin.',
  /** Toast shown when the dataset of a pasted URL is not available here */
  'vision.paste.unknown-dataset':
    'Yapıştırılan URL\'deki "{{dataset}}" dataset\'i burada kullanılamıyor, mevcut olan korunuyor.',
  /** Toast shown when the perspective of a pasted URL cannot be used */
  'vision.paste.unsupported-perspective':
    "Yapıştırılan URL'deki perspective burada desteklenmiyor, mevcut olan korunuyor.",
  /** Toast shown when a pasted URL used a content variant, but this workspace has variants switched off */
  'vision.paste.variants-disabled':
    'Yapıştırılan URL "{{variant}}" varyantını kullanıyor; bu çalışma alanında varyantlar kapalı olduğundan sorgu varyant olmadan çalışır.',
  /** Accessible label for the query actions menu */
  'vision.query.actions': 'Sorgu işlemleri',
  /** Tooltip when automatic refetching is not available for the API version */
  'vision.query.auto-refetch.unsupported':
    'Otomatik yeniden getirme için v2021-03-25 veya daha yeni bir API sürümü gerekir.',
  /** Accessible label of the button in the query editor's corner that copies the query */
  'vision.query.copy': 'Sorguyu kopyala',
  /** Accessible name of the query editor */
  'vision.query.editor': 'GROQ sorgusu',
  /** Menu item opening the export query dialog */
  'vision.query.export': 'Sorguyu dışa aktar…',
  /** Accessible label of the button in the query editor's corner that reformats the query */
  'vision.query.format': 'Sorguyu biçimlendir',
  /** Toast shown when the query could not be reformatted */
  'vision.query.prettify.failed': 'Sorgu biçimlendirilemedi',
  /** The Fetch button while a fetch is running, stopping it; paired with Stop live */
  'vision.query.stop': 'Durdur',
  /** Tooltip and accessible label of the Stop button, which stops the running fetch only */
  'vision.query.stop.description': 'Getirmeyi durdur',
  /**
   * Button next to Fetch in the classic tool that switches to the redesigned one
   * @deprecated no longer in use
   */
  'vision.redesign.try': 'Yeni tasarımı deneyin',
  /**
   * Tooltip of the button next to Fetch in the classic tool that switches to the redesign
   * @deprecated no longer in use
   */
  'vision.redesign.try.description':
    "Beta aşamasındaki yeniden tasarlanmış Vision'a geçin. Kenar çubuğundan istediğiniz zaman geri dönebilirsiniz.",
  /** Empty state of the response panel before anything was fetched */
  'vision.response.empty': 'Henüz hiçbir şey getirilmedi',
  /** Label for the payload size in the response tab */
  'vision.response.payload-size': 'Yük boyutu',
  /** Label for the sync tags in the response tab */
  'vision.response.sync-tags': 'Senkronizasyon etiketleri',
  /** Shown when the response carried no sync tags */
  'vision.response.sync-tags.none': 'Yanıtta senkronizasyon etiketi yok',
  /** Tooltip of a sync tag that stands for the whole of another dataset, read through a cross-dataset reference */
  'vision.response.sync-tags.other-dataset':
    "Bu etiket, datasetler arası bir referans üzerinden okunan “{{dataset}}” dataset'inin tamamını kapsar. Sanity Live veya canlı getirme kullanıldığında, o dataset'teki herhangi bir değişiklik yeniden getirmeyi tetikler.",
  /** Under the sync tags when some of them stand for nothing the lookup could find */
  'vision.response.sync-tags.partly-resolved':
    '{{total}} senkronizasyon etiketinden {{count}} tanesi çözümlenemedi ve geldiği gibi gösteriliyor.',
  /** Under the sync tags when looking up what they stand for failed */
  'vision.response.sync-tags.resolve-failed':
    'Senkronizasyon etiketleri çözümlenemedi: {{message}}',
  /** Under the sync tags while the lookup of what they stand for is running */
  'vision.response.sync-tags.resolving': "Sync tag'ler çözümleniyor…",
  /** Tooltip of the Sync tags label while it shows what the tags stand for */
  'vision.response.sync-tags.show-raw': "Sync tag'leri geldikleri gibi göster",
  /** Tooltip of the Sync tags label while it shows the tags as they came */
  'vision.response.sync-tags.show-resolved': "Sync tag'lerin neyi temsil ettiğini göster",
  /** Tooltip of a sync tag the lookup could not resolve */
  'vision.response.sync-tags.unresolved':
    'Çözümlenemedi: Sorgunun karşılaştırdığı veya okuduğu hiçbir tür, slug, belge veya dataset, aramanın {{budget}} yoklaması içinde bu tag ile yanıt vermedi.',
  /** Tooltip of the sync tag that stands for the whole dataset, the `*` or `ALL` tag */
  'vision.response.sync-tags.wildcard':
    "Bu tag, yani `*` veya `ALL` tag'i, dataset'in tamamını kapsar. Sanity Live veya live fetch kullanıldığında, dataset'teki herhangi bir değişiklik verilerin yeniden getirilmesini tetikler.",
  /** Under the query URL when the request went out as a POST body rather than that URL */
  'vision.response.url.sent-as-post':
    "POST gövdesi olarak gönderildi: sorgu ve parametreler bir URL için fazla uzun olduğundan @sanity/client bunları JSON olarak gönderdi. Bu URL'yi Vision'a yapıştırmak sorguyu yine de yükler.",
  /** Toast shown after the whole result was copied from the result tree or graph */
  'vision.result.copied': 'Sonuç panoya kopyalandı',
  /** Toast shown after a value in the result was copied, with its path such as [0].author.name */
  'vision.result.copied-value': '{{path}} kopyalandı',
  /**
   * Button in the result's action bar copying the result as JSON
   * @deprecated no longer in use
   */
  'vision.result.copy': 'Sonucu kopyala',
  /** Button next to each property in the result tree, copying its value */
  'vision.result.copy-value': 'Değeri kopyala',
  /** Toast confirming the document list copied a document's ID */
  'vision.result.documents.copied-id': '{{id}} kopyalandı',
  /** Button on a row of the document list copying the document's ID */
  'vision.result.documents.copy-id': "ID'yi kopyala",
  /** Empty state of a document list whose result lists no documents */
  'vision.result.documents.empty': 'Sonuçta hiç belge listelenmiyor',
  /** Button in the document list that has Agent Actions change the query for the list to show it */
  'vision.result.documents.fit': 'Sorguyu yapay zeka ile güncelle',
  /** Shown beside the button over a list whose rows lack attributes the list shows, which it names */
  'vision.result.documents.fit.description':
    'Bu satırlarda {{fields}} yok. Agent Actions, sorgunun filtresini ve yorumlarını koruyarak bunları sorguya ekleyebilir; her deneme bir yapay zeka kredisi kullanır.',
  /** Shown under the expected shape when the result is not a document list */
  'vision.result.documents.fit.description-invalid':
    'Agent Actions, sorgunun filtresini ve yorumlarını koruyarak sorguyu belgeleri listeleyecek şekilde değiştirebilir; her deneme bir yapay zeka kredisi kullanır.',
  /** Shown when the query could not be changed for the document list, above the reason */
  'vision.result.documents.fit.failed': 'Sorgu güncellenemedi',
  /** Shown while the first attempt at the query for the document list is written */
  'vision.result.documents.fit.progress': 'Sorgu liste için güncelleniyor…',
  /** Shown when some items of the result have no _id, with how many and how many items there are */
  'vision.result.documents.invalid.missing-id':
    '{{total}} öğeden {{count}} tanesinde _id yok, bu nedenle Belgeler görünümü bunları listeleyemiyor. _id zorunludur. _type, title, subtitle ve media isteğe bağlıdır. Beklenen yapı:',
  /** Shown when the result is not an array, so Documents cannot list it */
  'vision.result.documents.invalid.not-array':
    'Bu sonuç bir dizi değil, bu nedenle Belgeler görünümü onu listeleyemiyor. _id zorunludur. _type, title, subtitle ve media isteğe bağlıdır. Beklenen yapı:',
  /** Button on a row of the document list opening the document in a new browser tab */
  'vision.result.documents.open-new-tab': 'Yeni sekmede aç',
  /** Tooltip and accessible label of the button after an `_id` or `_ref` in the result tree, opening that document */
  'vision.result.edit-document': 'Belgeyi düzenle',
  /** Accessible name of the read-only editor showing the result as JSON */
  'vision.result.editor': 'Sonuç, JSON',
  /** Empty state of the result view */
  'vision.result.empty': 'Sonucu burada görmek için sorguyu çalıştırın',
  /** Menu item saving the result as a CSV file */
  'vision.result.export-csv': 'CSV olarak kaydet…',
  /** Menu item saving the result as a JSON file */
  'vision.result.export-json': 'JSON olarak kaydet…',
  /** Menu item opening the TypeScript export dialog */
  'vision.result.export-typescript': 'TypeScript olarak dışa aktar…',
  /** Menu item opening the Zod export dialog */
  'vision.result.export-zod': 'Zod olarak dışa aktar…',
  /** Button on a graph node hiding the objects and arrays it holds */
  'vision.result.graph.collapse': 'İçindekileri gizle',
  /** Button on a collapsed graph node showing the objects and arrays it holds again */
  'vision.result.graph.expand': 'İçindeki {{count}} nesne ve diziyi göster',
  /** Button fitting the whole graph in view */
  'vision.result.graph.fit': 'Görünüme sığdır',
  /** Accessible label of the graph, saying how to move around in it */
  'vision.result.graph.label':
    'Sonuç grafiği: taşımak için sürükleyin, yakınlaştırmak için kaydırın; grafik odaktayken ok tuşları taşır, + ve - yakınlaştırıp uzaklaştırır, 0 sığdırır',
  /** Ends the note on a graph that leaves part of this result out */
  'vision.result.graph.left-out-hint': 'Ağaç ve JSON görünümleri tamamını gösterir.',
  /** The last row of a graph node with more entries than it lists */
  'vision.result.graph.more': '… {{count}} tane daha',
  /** Note on a graph of a result with more objects and arrays than it draws */
  'vision.result.graph.node-limit': 'Yalnızca ilk {{nodes}} nesne ve dizi çiziliyor.',
  /**
   * Note on a graph whose objects or arrays have more entries than it lists; the nodes are the
   * ones in this result, each with its number of entries
   */
  'vision.result.graph.partial': '{{nodes}} için yalnızca ilk {{rows}} girdi listeleniyor.',
  /** After the objects and arrays the note names, how many more list only their first entries */
  'vision.result.graph.partial.more': 've {{count}} tane daha',
  /** An object or array in the note, with how many entries it has (always more than listed) */
  'vision.result.graph.partial.node': '{{name}} ({{entries}} girdi)',
  /** Title of the graph node of the result itself */
  'vision.result.graph.root': 'sonuç',
  /** Button zooming into the graph */
  'vision.result.graph.zoom-in': 'Yakınlaştır',
  /** Button zooming out of the graph */
  'vision.result.graph.zoom-out': 'Uzaklaştır',
  /** Tooltip and accessible label of the result header's menu of export and save options */
  'vision.result.more-actions': 'Diğer işlemler',
  /** Accessible label of the result view dropdown, with the view it shows such as JSON */
  'vision.result.view.button': 'Sonuç görünümü: {{view}}',
  /** View listing a result shaped `*[]{_id, _type, title?, subtitle?, media?}` as document previews */
  'vision.result.view.documents': 'Belgeler',
  /** View showing the result as a graph of its objects and arrays */
  'vision.result.view.graph': 'Grafik',
  /** View showing the result as indented JSON text, to select and copy from */
  'vision.result.view.json': 'JSON',
  /** Accessible label of the menu that switches how the result shows */
  'vision.result.view.label': 'Sonuç görünümü',
  /** View showing the result as a tree to browse */
  'vision.result.view.tree': 'Ağaç',
  /** Empty state of the Shared tabs and Restore tabs drawers when the search matches nothing */
  'vision.saved.empty-search': 'Aramanızla eşleşen sekme yok',
  /** Toast shown when a shared link names an API version that does not exist */
  'vision.saved.link-invalid-api-version':
    'Bu paylaşılan bağlantı açılamadı: "{{apiVersion}}" geçerli bir API sürümü değil.',
  /** Toast shown when a shared link has a parameter whose value is not valid JSON */
  'vision.saved.link-invalid-params':
    'Bu paylaşılan bağlantı açılamadı: "{{param}}" parametresinin değeri geçerli bir JSON değil.',
  /** Toast shown when a shared link carries no query */
  'vision.saved.link-missing-query': 'Bu paylaşılan bağlantı açılamadı: sorgu içermiyor.',
  /** Toast shown when a shared link is not the URL of a Content Lake query */
  'vision.saved.link-not-a-query-url':
    "Bu paylaşılan bağlantı açılamadı: bir sorgunun URL'si değil.",
  /** Menu item loading a shared tab into the active tab */
  'vision.saved.load-in-current-tab': 'Geçerli sekmeye yükle',
  /** Menu item opening a shared tab in a new tab */
  'vision.saved.open-in-new-tab': 'Yeni sekmede aç',
  /** Toast shown when saved queries were opened as tabs, which happens once in each browser */
  'vision.saved.opened-as-tabs': 'Sekme olarak açılan kayıtlı sorgular: {{count}}',
  /** Menu item renaming a shared tab */
  'vision.saved.rename': 'Yeniden adlandır',
  /** Toast shown when an opened shared tab used a content variant the tab does not send */
  'vision.saved.unavailable-variant':
    'Bu paylaşılan sekme "{{variant}}" varyantını kullanıyordu; sorguyu bu varyantla çalıştırmak için gezinme çubuğundan seçin.',
  /** Toast shown when an opened shared tab names a dataset that is not available here */
  'vision.saved.unknown-dataset':
    'Bu paylaşılan sekmenin "{{dataset}}" dataset\'i burada kullanılamıyor, mevcut olan korunuyor.',
  /** Toast shown when an opened shared tab used a content variant, but this workspace has variants switched off */
  'vision.saved.variants-disabled':
    'Bu paylaşılan sekme "{{variant}}" varyantını kullanıyordu; bu çalışma alanında varyantlar kapalı olduğundan sorgu varyant olmadan çalışır.',
  /** Completion detail of a document type name without a title, in `_type == "…"` */
  'vision.schema.editor.document-type': 'Belge türü',
  /** Under a field's type in its completion info and hover: the schema types that declare it */
  'vision.schema.editor.field-of': 'Alanın ait olduğu türler: {{types}}',
  /** Link at the end of an operator's hover documentation in the query editor */
  'vision.schema.editor.operator-reference': 'GROQ operatörleri başvuru kaynağı',
  /** Under a param's type in its hover, when the params give it no value yet */
  'vision.schema.editor.param-not-set':
    'Parametrelerde henüz değer yok; sorgudaki kullanımına göre beklenen tür',
  /** Under a param's type in its hover: the type is its value in the params */
  'vision.schema.editor.param-value': 'Parametrelerdeki değeri',
  /** Completion detail of the fields every document or reference has (`_id`, `_ref`) */
  'vision.schema.editor.system-field': 'Sistem alanı',
  /** Explains the settings that switch Vision's AI features off */
  'vision.settings.ai.description':
    'Bu özellikler Sanity Agent Actions ile yazar ve kuruluşunuzun yapay zeka kredilerini kullanır. İstemediklerinizi kapatın; seçiminiz bu tarayıcıda kaydedilir.',
  /** Switch in the settings for editing queries with Agent Actions */
  'vision.settings.ai.edit-query': 'Sorguları düzenle',
  /** Description of the switch for editing queries with Agent Actions */
  'vision.settings.ai.edit-query.description':
    'Düzenle, sorguyu tarif ettiğiniz şekilde değiştirir.',
  /** Switch in the settings that turns every AI feature on or off */
  'vision.settings.ai.enabled': 'Yapay zeka özelliklerini kullan',
  /** Switch in the settings for explaining queries with Agent Actions */
  'vision.settings.ai.explain-query': 'Sorguları açıkla',
  /** Description of the switch for explaining queries with Agent Actions */
  'vision.settings.ai.explain-query.description':
    'Açıklama panelindeki "Bunu bana açıkla" özelliği. Sorgu planı kullanılabilir olmaya devam eder.',
  /** Switch in the settings for fixing lint problems with Agent Actions */
  'vision.settings.ai.fix-lint': 'Lint sorunlarını düzelt',
  /** Description of the switch for fixing lint problems with Agent Actions */
  'vision.settings.ai.fix-lint.description':
    'Lint panelindeki "Yapay zeka ile düzelt", linter\'ın bulduğu sorunları giderir.',
  /** Switch in the settings for generating mutations with Agent Actions */
  'vision.settings.ai.generate-mutations': 'Mutation oluştur',
  /** Description of the switch for generating mutations with Agent Actions */
  'vision.settings.ai.generate-mutations.description':
    'Mutasyon panelindeki Oluştur, bir açıklamadan yola çıkarak mutation yazar.',
  /** Switch in the settings for generating queries with Agent Actions */
  'vision.settings.ai.generate-query': 'Sorgu oluşturma',
  /** Description of the switch for generating queries with Agent Actions */
  'vision.settings.ai.generate-query.description':
    'Oluştur, bir açıklamadan yola çıkarak sorguyu yazar.',
  /** Title of the settings that switch Vision's AI features off */
  'vision.settings.ai.title': 'Yapay zeka özellikleri',
  /** Button in the settings dialog that clears the stored state */
  'vision.settings.clear-storage': 'Depolamayı temizle',
  /** Confirmation button for clearing the storage */
  'vision.settings.clear-storage.confirm': 'Evet, depolamayı temizle',
  /** Explanation of what clearing the storage does */
  'vision.settings.clear-storage.description':
    'Bu tarayıcıdaki fonksiyon kitaplığını ve kapatılan sekmeleri siler, açık sekmeleri ve bu varsayılanları sıfırlar. Paylaşılan sekmeler korunur.',
  /** Toast shown after the storage was cleared */
  'vision.settings.clear-storage.success': 'Depolama temizlendi',
  /** Explanation at the top of the settings dialog */
  'vision.settings.description':
    'Yeni sekmeler için varsayılanlar. Açık sekmeler kendi seçeneklerini korur.',
  /** Switch in the settings that reformats a prettified query when the query editor is resized */
  'vision.settings.editor.auto-format-on-resize':
    "Yeniden boyutlandırmada GROQ'u otomatik biçimlendir",
  /** Description of the switch that reformats a prettified query when the query editor is resized */
  'vision.settings.editor.auto-format-on-resize.description':
    'Sorgu düzenleyicisi genişlediğinde veya daraldığında, Prettify ile düzenlenen sorgu yeni genişliğe göre yeniden düzenlenir. Kendi biçimlendirdiğiniz sorgular olduğu gibi bırakılır.',
  /** Title of the settings section about the query editor */
  'vision.settings.editor.title': 'Sorgu düzenleyicisi',
  /** Explains the settings that pick the snippets of the Export query dialog and their order */
  'vision.settings.export-snippets.description':
    'Sorguyu dışa aktarma iletişim kutusunun bu sırayla sekme olarak sunduğu kod parçacıkları. Kullanmadıklarınızı kapatın; seçiminiz bu tarayıcıya kaydedilir.',
  /** Accessible label of the button that moves an export snippet one tab later */
  'vision.settings.export-snippets.move-down': '{{snippet}} parçacığını aşağı taşı',
  /** Accessible label of the button that moves an export snippet one tab earlier */
  'vision.settings.export-snippets.move-up': '{{snippet}} parçacığını yukarı taşı',
  /** Button that shows every export snippet again, in the default order */
  'vision.settings.export-snippets.reset': 'Varsayılanlara sıfırla',
  /** Title of the settings that pick the snippets of the Export query dialog */
  'vision.settings.export-snippets.title': 'Dışa aktarma parçacıkları',
  /** Explains the setting listing the fields left out of History diffs */
  'vision.settings.history-diff.description':
    'Her satıra bir alan yolu yazın. Yol, sonucun herhangi bir derinliğinde eşleşir; bu nedenle _rev, sonuçtaki her belgenin revizyonunu gizler. Her diff görünümünde bu alanları yine de gösterebilirsiniz.',
  /** Button restoring the default fields left out of History diffs */
  'vision.settings.history-diff.reset': 'Varsayılanlara sıfırla',
  /** Label of the setting listing the fields left out of History diffs */
  'vision.settings.history-diff.title': "History diff'lerinde gizlenen alanlar",
  /** Switch in the settings that lets the Sync tags row show what each tag stands for */
  'vision.settings.response.resolve-sync-tags': "Sync tag'leri çözümle",
  /** Description of the switch that lets the Sync tags row show what each tag stands for */
  'vision.settings.response.resolve-sync-tags.description':
    "Response panelindeki her sync tag'in temsil ettiği belgeleri gösterir: tüm belgeler, bir tür, bir id veya bir slug. Tag'leri geldikleri haliyle görmek için \"Senkronizasyon etiketleri\" öğesine tıklayın. Belgeleri bulmak için yanıtın geldiği dataset'e birkaç ek sorgu gönderilir.",
  /** Title of the settings section about the Response panel */
  'vision.settings.response.title': 'Response paneli',
  /** Switch in the settings that turns the Content Source Map features on */
  'vision.settings.source-map.enabled': 'Content Source Map özellikleri',
  /** Description of the switch in the settings that turns the Content Source Map features on */
  'vision.settings.source-map.enabled.description':
    '"Content Source Map\'i dahil et" seçeneğini ve Content Source Map sekmesini gösterir. Kapalıyken sorgular ve sorgu dışa aktarma parçacıkları hiçbir zaman source map istemez.',
  /** Label of the setting picking the `resultSourceMap` value queries send */
  'vision.settings.source-map.format': 'Source map biçimi',
  /** Option of the content source map format setting: `resultSourceMap: true` */
  'vision.settings.source-map.format.default': 'Standart (true)',
  /** Description of the setting picking the `resultSourceMap` value queries send */
  'vision.settings.source-map.format.description':
    'Bir sorgu source map istediğinde gönderilen resultSourceMap değeri: "Content Source Map\'i dahil et" açıkken, "Source map\'i getir" üzerinden ve "Sorguyu dışa aktar" kod parçacıklarında.',
  /** Option of the content source map format setting: `resultSourceMap: 'withKeyArraySelector'` */
  'vision.settings.source-map.format.with-key-array-selector':
    'Dizi öğeleri _key ile (withKeyArraySelector)',
  /** Title of the settings section about Content Source Maps */
  'vision.settings.source-map.title': 'Content Source Map',
  /** Title of the settings dialog */
  'vision.settings.title': 'Ayarlar',
  /** Empty state of the shared tabs panel */
  'vision.shared.empty':
    "Henüz paylaşılan sekme yok. Bir sekmeyi bu dataset'i kullanan herkesle paylaşmak için sorgusunun üzerindeki Diğer işlemler menüsünden Sekmeyi paylaş seçeneğini kullanın.",
  /** Shortcut description: close dialogs and menus */
  'vision.shortcuts.close': 'İletişim kutularını ve menüleri kapat',
  /** Shortcut description: close the query tab that is showing */
  'vision.shortcuts.close-tab': 'Geçerli sekmeyi kapat',
  /** Shortcut that lists the functions matching the name being typed in the query editor */
  'vision.shortcuts.complete': 'Fonksiyon adını tamamla',
  /** Shortcut description: copy the query, or the params while they have focus */
  'vision.shortcuts.copy-query': 'Sorguyu veya odak parametrelerdeyken parametreleri kopyala',
  /** Shortcut that turns the selected projection, or the one around the cursor, into a custom function */
  'vision.shortcuts.extract-function': 'İmlecin bulunduğu projeksiyonu bir fonksiyona çıkar',
  /** Shortcut description: run the query */
  'vision.shortcuts.fetch': 'Sorguyu çalıştır',
  /**
   * Note under the editor shortcuts in the keyboard shortcuts dialog. Tab indents inside the code
   * editors, so the keyboard needs another way out of them
   */
  'vision.shortcuts.leave-editor':
    'Tab tuşu düzenleyicinin içinde girinti ekler. Klavyeyle düzenleyiciden çıkmak için Esc tuşuna, ardından iki saniye içinde Tab veya Shift+Tab tuşuna basın.',
  /** Shortcut description: open a new query tab */
  'vision.shortcuts.new-tab': 'Yeni sekme aç',
  /** Shortcut description: move the cursor to the next lint finding in the query editor */
  'vision.shortcuts.next-finding': 'Sonraki lint bulgusuna git',
  /** Shortcut description: show the query tab after the current one, the first after the last */
  'vision.shortcuts.next-tab': 'Sonraki sekmeye git',
  /** Shortcut description: reformat the query, or the params JSON while it has focus */
  'vision.shortcuts.prettify': "Sorguyu veya odak parametre JSON'undayken JSON'u biçimlendir",
  /** Shortcut description: show the query tab before the current one, the last before the first */
  'vision.shortcuts.previous-tab': 'Önceki sekmeye git',
  /**
   * Note under the tab shortcuts in the keyboard shortcuts dialog. Browsers keep VS Code's keys
   * for their own tabs, except in an app window, which has none; `keys` lists them, eg "⌘+N, ⌘+W"
   */
  'vision.shortcuts.tabs-app-window':
    "VS Code'un kendi sekme kısayolları, yüklenmiş uygulama penceresinde de çalışır: {{keys}}",
  /** Title of the keyboard shortcuts dialog */
  'vision.shortcuts.title': 'Klavye kısayolları',
  /** Sidebar item and drawer title for the tabs closed in the last 30 days, which can be reopened */
  'vision.sidebar.closed-tabs': 'Sekmeleri geri yükle',
  /** Sidebar toggle: show icons only */
  'vision.sidebar.collapse': 'Kenar çubuğunu daralt',
  /** Sidebar toggle: show labels next to the icons */
  'vision.sidebar.expand': 'Kenar çubuğunu genişlet',
  /** Accessible label for the sidebar navigation */
  'vision.sidebar.label': 'Vision kenar çubuğu',
  /** Sidebar item opening the settings dialog */
  'vision.sidebar.settings': 'Ayarlar',
  /** Sidebar item and drawer title for shared tabs, the tabs stored as shared queries */
  'vision.sidebar.shared-queries': 'Paylaşılan sekmeler',
  /** Sidebar item opening the keyboard shortcuts dialog */
  'vision.sidebar.shortcuts': 'Klavye kısayolları',
  /** Accessible name of the read-only editor showing the content source map as JSON */
  'vision.source-map.editor': 'Content source map, JSON',
  /** Empty state of the content source map panel */
  'vision.source-map.empty': 'Bu yanıtta content source map yok.',
  /** Empty state of the content source map panel after "Fetch source map" came back without one */
  'vision.source-map.empty-after-fetch': 'Sorgu, content source map olmadan döndü.',
  /** Button in the content source map panel that runs the query once with a source map */
  'vision.source-map.fetch': "Source map'i getir",
  /** Explains the "Fetch source map" button */
  'vision.source-map.fetch.description':
    'Sorguyu yalnızca bu sekme için source map ile bir kez çalıştırır. Sonuç ve seçenekleriniz olduğu gibi kalır.',
  /** Shown when "Fetch source map" failed; `message` is the error */
  'vision.source-map.fetch.error': 'Source map getirilemedi: {{message}}',
  /** Explains the "Include content source map" option, next to the button that shows it */
  'vision.source-map.include-hint':
    'Her getirme işleminde source map almak için Seçenekler\'de "Content source map\'i dahil et" ayarını açın. Bu durumda Sorguyu dışa aktar kod parçacıkları da source map ister.',
  /** Beside the content source map's view menu, when the map came from "Fetch source map" */
  'vision.source-map.one-off': 'Bir kez getirildi, sonraki getirmeye kadar geçerli',
  /** Button in the content source map panel that opens Options on "Include content source map" */
  'vision.source-map.show-option': 'Seçeneği göster',
  /** Accessible label of the divider between the result and the response details panel */
  'vision.split.bottom-panel':
    'Yanıt ayrıntıları panelini yeniden boyutlandırın: sürükleyin veya ok tuşlarını kullanın; Home ve End sınırlara götürür, Enter sıfırlar',
  /** Accessible label of the divider between the query editor and the params */
  'vision.split.query-params':
    'Sorgu ve parametreleri yeniden boyutlandırın: sürükleyin veya ok tuşlarını kullanın; Home ve End sınırlara götürür, Enter sıfırlar',
  /** Accessible label of the divider between the query editor and the request details panel */
  'vision.split.request-bottom-panel':
    'İstek ayrıntıları panelini yeniden boyutlandırın: sürükleyin veya ok tuşlarını kullanın; Home ve End sınırlara götürür, Enter sıfırlar',
  /** Accessible label of the divider between the request and response panes */
  'vision.split.request-response':
    'İstek ve yanıt bölmelerini yeniden boyutlandırın: sürükleyin veya ok tuşlarını kullanın; Home ve End sınırlara götürür, Enter sıfırlar',
  /** Toast shown when the tab being shared is the same query as one already shared */
  'vision.tabs.already-shared': 'Bu sekme zaten paylaşılmış',
  /** Accessible label for the button closing a query tab */
  'vision.tabs.close-tab': 'Sekmeyi kapat',
  /** Accessible label for the list of query tabs */
  'vision.tabs.label': 'Sorgu sekmeleri',
  /** Accessible label for the button opening a new query tab */
  'vision.tabs.new-tab': 'Yeni sekme',
  /**
   * Menu item sharing a tab with everyone using the dataset, or sharing a shared tab again after
   * it changed, and the title of the dialog confirming a first share
   */
  'vision.tabs.share': 'Sekmeyi paylaş',
  /** Toast shown when sharing a tab failed */
  'vision.tabs.share-failed': 'Sekme paylaşılamadı',
  /** Toast shown when a tab was shared */
  'vision.tabs.share-success': 'Sekme paylaşıldı',
  /** Toast shown when a shared tab was shared again, replacing what was shared */
  'vision.tabs.share-update-success': 'Paylaşılan sekme güncellendi',
  /** Accessible label of the icon marking a tab the user shared */
  'vision.tabs.shared': 'Paylaşılan sekme',
  /** Toast shown when edits to a shared tab could not be saved, so they are undone */
  'vision.tabs.sync-failed': 'Paylaşılan sekmede yaptığınız düzenlemeler kaydedilemedi',
  /** Placeholder of the input renaming a tab */
  'vision.tabs.title-placeholder': 'Sekme başlığı',
  /** Menu item that stops sharing a tab: the tab stays open, only for the user who shared it */
  'vision.tabs.unshare': 'Sekme paylaşımını durdur',
  /** Toast shown when unsharing a tab failed */
  'vision.tabs.unshare-failed': 'Sekme paylaşımı durdurulamadı',
  /** Toast shown when a tab was unshared */
  'vision.tabs.unshare-success': 'Sekme paylaşımı durduruldu',
  /** Title of a tab whose query is still empty */
  'vision.tabs.untitled': 'Adsız sorgu',
  /** Title the browser shows for the WebMCP tool that lints a query */
  'vision.webmcp.check-query': "Vision'da bir GROQ sorgusunu kontrol et",
  /** Title the browser shows for the WebMCP tool that describes the workspace schema */
  'vision.webmcp.describe-schema': "Vision'da şemayı açıkla",
  /** Title the browser shows for the WebMCP tool that returns a query plan */
  'vision.webmcp.explain-query': "Vision'da bir GROQ sorgusunu açıkla",
  /** Title the browser shows for the WebMCP tool that reads the active Vision tab */
  'vision.webmcp.get-state': 'Açık Vision sekmesini oku',
  /** Title the browser shows for the WebMCP tool that opens a query in a new tab */
  'vision.webmcp.open-query': "Vision'da bir GROQ sorgusu aç",
  /** Title the browser shows for the WebMCP tool that runs mutations as a dry run */
  'vision.webmcp.preview-mutations': "Vision'da mutation'ları önizle",
  /** Title the browser shows for the WebMCP tool that runs a query */
  'vision.webmcp.run-query': "Vision'da bir GROQ sorgusu çalıştır",
})
