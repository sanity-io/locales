import {removeUndefinedLocaleResources} from 'sanity'

export default removeUndefinedLocaleResources({
  /** "Configuration issue" header */
  'about-dialog.configuration-issue.header': 'Yapılandırma sorunu tespit edildi',
  /** Message shown if sanity.cli.ts is missing deployment.appId */
  'about-dialog.configuration-issue.missing-appid':
    'Otomatik güncellemeler etkin, ancak <code>sanity.cli.ts</code> içinde <code>deployment.appId</code> yapılandırılmamış. Bu Stüdyo <strong>en son</strong> kanalına göre güncelleniyor.',
  /** "View documentation" link for auto-updating studios */
  'about-dialog.configuration-issue.missing-appid.view-documentation': 'Dokümantasyonu görüntüle',
  /** "Disabled" status for auto-updates in About-dialog */
  'about-dialog.version-info.auto-updates.disabled': 'Devre Dışı',
  /** "Enabled" status for auto-updates in About-dialog */
  'about-dialog.version-info.auto-updates.enabled': 'Etkin',
  /** @deprecated "Auto Updates" status header in About-dialog */
  'about-dialog.version-info.auto-updates.header': 'Otomatik Güncellemeler',
  /** "How to enable" next to Disabled state for Auto updates in version info dialog */
  'about-dialog.version-info.auto-updates.how-to-enable': 'Etkinleştir',
  /** "Manage version" link text */
  'about-dialog.version-info.auto-updates.manage-version': 'Sürümü yönet',
  /** Text displayed on the "Copy to clipboard"-button after clicked */
  'about-dialog.version-info.copy-to-clipboard-button.copied-text':
    'Panoya Kopyalandı. Mutlu yapıştırmalar!',
  /** "Copy to Clipboard" button text for copying version details from About-dialog */
  'about-dialog.version-info.copy-to-clipboard-button.text': 'Panoya Kopyala',
  /** "Current version" header in version info dialog  */
  'about-dialog.version-info.current-version.header': 'Mevcut sürüm',
  /** Deprecation warning in About-dialog: the running (or pinned) version is deprecated */
  'about-dialog.version-info.deprecated.current':
    'v{{version}} kullanımdan kaldırıldı ve artık kullanılmamalıdır.',
  /** Deprecation warning in About-dialog: header */
  'about-dialog.version-info.deprecated.header': 'Kullanımdan kaldırılmış sürüm',
  /** Deprecation warning in About-dialog: what to do when the studio is auto-updating but pinned to the deprecated version */
  'about-dialog.version-info.deprecated.next-step.pinned':
    'Bu Studio, kullanımdan kaldırılmış bir sürüme sabitlenmiş. Manage bölümünden farklı bir sürüm seçin.',
  /** Deprecation warning in About-dialog: what to do when the studio is not auto-updating */
  'about-dialog.version-info.deprecated.next-step.upgrade':
    "sanity paketini daha yeni bir sürüme güncelleyin ve Studio'yu yeniden dağıtın.",
  /** Deprecation warning in About-dialog: link to the upgrade guide for studios that are not auto-updating */
  'about-dialog.version-info.deprecated.next-step.upgrade.learn-how':
    'Nasıl güncelleneceğini öğrenin',
  /** Deprecation warning in About-dialog: the reason given when the version was deprecated */
  'about-dialog.version-info.deprecated.reason': 'Neden: {{reason}}',
  /** @deprecated "How to upgrade" link text */
  'about-dialog.version-info.how-to-upgrade': 'Şimdi güncelle',
  /** "Latest version" header in version info dialog */
  'about-dialog.version-info.latest-version.header': 'En son sürüm',
  /** Info text when auto updates is enabled and a new version is available */
  'about-dialog.version-info.new-auto-update-version-available': 'Yeni sürüm mevcut',
  /** "New version" header in version info dialog - Note that this is not necessary a *higher* version compared to current:
   *  It's a new version configured for auto updates which in some cases could even be a version below current  */
  'about-dialog.version-info.new-version.text': 'Yeni sürüm',
  /** "Reload"-button when auto updates is enabled and a new version is available */
  'about-dialog.version-info.reload': 'Yeniden Yükle',
  /** "Reload to update"-tooltip when auto updates is enabled and a new version is available */
  'about-dialog.version-info.reload-to-update': 'Güncellemek için Stüdyoyu yeniden yükle',
  /** "Deprecated" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.deprecated': 'Kullanımdan kaldırıldı',
  /** "Development" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.development': 'Geliştirme',
  /** "New version available" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.new-version-available': 'Yeni sürüm mevcut',
  /** "Prerelease" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.prerelease': 'Ön sürüm',
  /** "Up to date" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.up-to-date': 'Güncel',
  /** @deprecated "Up to date" status in About-dialog */
  'about-dialog.version-info.up-to-date': 'Güncel',
  /** "Upgrade"-button text */
  'about-dialog.version-info.update-button.text': 'Güncelle',
  /** "Upgrade"-button tooltip text */
  'about-dialog.version-info.update-button.tooltip':
    "Sanity Studio'yu nasıl güncelleyeceğinizi öğrenin",
  /** "User agent" header in About-dialog */
  'about-dialog.version-info.user-agent.header': 'Kullanıcı aracısı',
  /** "View on GitHub" link from version info dialog */
  'about-dialog.version-info.view-on-github': "GitHub'da görüntüle",

  /** The text used in the tooltip shown in the dialog close button */
  'announcement.dialog.close': 'Kapat',
  /** Aria label to be used in the dialog close button */
  'announcement.dialog.close-label': 'Diyaloğu kapat',
  /**Text to be used in the tooltip in the button in the studio announcement card */
  'announcement.floating-button.dismiss': 'Kapat',
  /**Aria label to be used in the floating button in the studio announcement card, to dismiss the card */
  'announcement.floating-button.dismiss-label': 'Duyuruları kapat',
  /**Aria label to be used in the floating button in the studio announcement card */
  'announcement.floating-button.open-label': 'Duyuruları aç',

  /** Menu item for deleting the asset */
  'asset-source.asset-list.menu.delete': 'Sil',
  /** Menu item for showing where a particular asset is used */
  'asset-source.asset-list.menu.show-usage': 'Kullanımı Göster',
  /** Header in usage dialog for file assets */
  'asset-source.asset-usage-dialog.header_file': 'Dosyayı kullanan belgeler',
  /** Header in usage dialog for image assets */
  'asset-source.asset-usage-dialog.header_image': 'Resmi kullanan belgeler',
  /** Text shown in usage dialog when loading documents using the selected asset */
  'asset-source.asset-usage-dialog.loading': 'Yükleniyor…',
  /** Browse button text */
  'asset-source.browse-button.text': 'Seç',
  /** Text for cancel action in delete-asset dialog */
  'asset-source.delete-dialog.action.cancel': 'İptal',
  /** Text for "confirm delete" action in delete-asset dialog */
  'asset-source.delete-dialog.action.delete': 'Sil',
  /** Dialog header for delete-asset dialog when deleting a file */
  'asset-source.delete-dialog.header_file': 'Dosyayı sil',
  /** Dialog header for delete-asset dialog when deleting an image */
  'asset-source.delete-dialog.header_image': 'Resmi sil',
  /** Text shown in delete dialog when loading documents using the selected asset */
  'asset-source.delete-dialog.loading': 'Yükleniyor…',
  /** Message confirming to delete *named* file */
  'asset-source.delete-dialog.usage-list.confirm-delete-file_named':
    '<strong>{{filename}}</strong> dosyasını ve metaverilerini silmek üzeresiniz. Emin misiniz?',
  /** Message confirming to delete *unnamed* file */
  'asset-source.delete-dialog.usage-list.confirm-delete-file_unnamed':
    'Dosyayı ve metaverilerini silmek üzeresiniz. Emin misiniz?',
  /** Message confirming to delete *named* image */
  'asset-source.delete-dialog.usage-list.confirm-delete-image_named':
    '<strong>{{filename}}</strong> resmini ve metaverilerini silmek üzeresiniz. Emin misiniz?',
  /** Message confirming to delete *unnamed* image */
  'asset-source.delete-dialog.usage-list.confirm-delete-image_unnamed':
    'Resmi ve metaverilerini silmek üzeresiniz. Emin misiniz?',
  /** Alt text showing on image preview in delete asset dialog  */
  'asset-source.delete-dialog.usage-list.image-preview-alt': 'Resim önizlemesi',
  /** Warning message showing when *named* file can't be deleted because it is in use */
  'asset-source.delete-dialog.usage-list.warning-file-is-in-use_named':
    '{{filename}} silinemez çünkü kullanılmakta. Bu dosyayı silmek için önce tüm kullanımlarını kaldırmanız gerekmektedir.',
  /** Warning message showing when *unnamed* file can't be deleted because it is in use */
  'asset-source.delete-dialog.usage-list.warning-file-is-in-use_unnamed':
    'Bu dosya kullanıldığı için silinemez. Silmek için önce tüm kullanımlarını kaldırmanız gerekmektedir.',
  /** Warning message showing when *named* image can't be deleted because it is in use */
  'asset-source.delete-dialog.usage-list.warning-image-is-in-use_named':
    '{{filename}} silinemez çünkü kullanılmakta. Bu resmi silmek için önce tüm kullanımlarını kaldırmanız gerekmektedir.',
  /** Warning message showing when *unnamed* image can't be deleted because it is in use */
  'asset-source.delete-dialog.usage-list.warning-image-is-in-use_unnamed':
    'Bu resim kullanıldığı için silinemez. Silmek için önce tüm kullanımlarını kaldırmanız gerekmektedir.',
  /** Text shown when the list of assets only include a specific set of types */
  'asset-source.dialog.accept-message':
    'Sadece kabul edilen türlerdeki varlıklar gösteriliyor: <strong>{{acceptTypes}}</strong>',
  /** Select asset dialog cancel-button */
  'asset-source.dialog.button.cancel': 'İptal',
  /** Select asset dialog select-button */
  'asset-source.dialog.button.select': 'Seç',
  /** Fallback title of the select asset dialog for files, when the input provides none */
  'asset-source.dialog.default-title_file': 'Dosya seç',
  /** Fallback title of the select asset dialog for images, when the input provides none */
  'asset-source.dialog.default-title_image': 'Görsel seç',
  /** Fallback title of the select asset dialog for videos, when the input provides none */
  'asset-source.dialog.default-title_video': 'Video seç',
  /** Keys shared between both image asset source and file asset source */
  /** Insert asset error */
  'asset-source.dialog.insert-asset-error':
    'Varlık eklenirken hata oluştu. Daha fazla bilgi için konsolu görüntüleyin.',
  /** Toast title shown when the list of assets failed to load */
  'asset-source.dialog.load-error': 'Varlıklar yüklenemedi',
  /** Select asset dialog load more items */
  'asset-source.dialog.load-more': 'Daha fazla yükle',
  /** Text shown when selecting a file but there's no files to select from
   * @deprecated no longer in use
   */
  'asset-source.dialog.no-assets_file': 'Dosya yok',
  /** Text shown when selecting an image but there's no images to select from
   * @deprecated no longer in use
   */
  'asset-source.dialog.no-assets_image': 'Resim yok',
  'asset-source.file.asset-list.action.delete.disabled-cannot-delete-current-file':
    'Şu anda seçili olan dosya silinemez',
  'asset-source.file.asset-list.action.delete.text': 'Sil',
  'asset-source.file.asset-list.action.delete.title': 'Dosyayı sil',
  'asset-source.file.asset-list.action.select-file.title': '{{filename}} dosyasını seç',
  'asset-source.file.asset-list.action.show-usage.title': 'Kullanımı göster',
  'asset-source.file.asset-list.delete-failed': 'Dosya silinemedi',
  'asset-source.file.asset-list.delete-successful': 'Dosya silindi',
  'asset-source.file.asset-list.header.date-added': 'Eklenme tarihi',
  /** File asset source */
  'asset-source.file.asset-list.header.filename': 'Dosya adı',
  'asset-source.file.asset-list.header.size': 'Boyut',
  'asset-source.file.asset-list.header.type': 'Tür',
  /** Text displayed on button or menu invoking the file asset source */
  'asset-source.file.title': 'Yüklenen dosyalar',
  'asset-source.image.asset-list.delete-failed': 'Resim silinemedi',
  /** Image asset source */
  'asset-source.image.asset-list.delete-successful': 'Resim silindi',
  /** Text displayed on button or menu invoking the image asset source */
  'asset-source.image.title': 'Yüklenen resimler',
  /** Built in asset source usage texts */
  'asset-source.usage-list.documents-using-file_named_one':
    'Bir belge <code>{{filename}}</code> dosyasını kullanıyor',
  'asset-source.usage-list.documents-using-file_named_other':
    '{{count}} belge <code>{{filename}}</code> dosyasını kullanıyor',
  /** Text shown in usage dialog for a file asset when there are zero, one or more documents using the *named* file **/
  'asset-source.usage-list.documents-using-file_named_zero':
    'Hiçbir belge <code>{{filename}}</code> dosyasını kullanmıyor',
  'asset-source.usage-list.documents-using-file_unnamed_one': 'Bir belge bu dosyayı kullanıyor',
  'asset-source.usage-list.documents-using-file_unnamed_other':
    '{{count}} belge bu dosyayı kullanıyor',
  /** Text shown in usage dialog for a file asset when there are zero, one or more documents using the *unnamed* file **/
  'asset-source.usage-list.documents-using-file_unnamed_zero':
    'Hiçbir belge bu dosyayı kullanmıyor',
  'asset-source.usage-list.documents-using-image_named_one':
    'Bir belge <code>{{filename}}</code> resmini kullanıyor',
  'asset-source.usage-list.documents-using-image_named_other':
    '{{count}} belge <code>{{filename}}</code> resmini kullanıyor',
  /** Text shown in usage dialog for an image asset when there are zero, one or more documents using the *named* image **/
  'asset-source.usage-list.documents-using-image_named_zero':
    'Hiçbir belge <code>{{filename}}</code> resmini kullanmıyor',
  'asset-source.usage-list.documents-using-image_unnamed_one': 'Bir belge bu resmi kullanıyor',
  'asset-source.usage-list.documents-using-image_unnamed_other':
    '{{count}} belge bu resmi kullanıyor',
  /** Text shown in usage dialog for an image asset when there are zero, one or more documents using the *unnamed* image **/
  'asset-source.usage-list.documents-using-image_unnamed_zero': 'Hiçbir belge bu resmi kullanmıyor',

  /** Common (all) Asset Source texts. Note that all translation keys starting with 'asset-source.' is for the built in asset source. */
  'asset-sources.common.uploader.upload-failed.description':
    'Daha fazla bilgi için konsolu görüntüleyin.',
  'asset-sources.common.uploader.upload-failed.title': 'Yükleme başarısız',
  /** Warning shown when an uploaded file already exists in the selected asset source */
  'asset-sources.common.warning.file-already-exist.description':
    'Bu kaynakta bulunan mevcut dosya kullanılıyor.',
  'asset-sources.common.warning.file-already-exist.title': "Dosya: '{{filename}}' zaten mevcut",
  /** Menu Items for Dataset Asset Source (will be replaced with workspace name by default) */
  'asset-sources.dataset.file.title': 'Çalışma alanı dosyaları',
  'asset-sources.dataset.image.title': 'Çalışma alanı resimleri',
  /** Accessible label for the button that closes a federated (workbench-brokered) asset source dialog */
  'asset-sources.federated.dialog.close-label': 'İletişim kutusunu kapat',
  /** Error message shown when a federated (workbench-brokered) asset source view fails to load */
  'asset-sources.federated.error.unavailable':
    'Bu varlık kaynağı yüklenemedi. İletişim kutusunu kapatıp tekrar deneyin.',
  /** Error messages for the Media Library Asset Source  */
  'asset-sources.media-library.error.library-could-not-be-resolved':
    'Bu projede Medya Kütüphanesi çözümlenirken bir hata oluştu.',
  /** Error message shown when no media library has been provisioned for the current organization */
  'asset-sources.media-library.error.no-media-library-provisioned':
    'Bu organizasyon için hiçbir medya kütüphanesi sağlanmamış.',
  /** Menu Items for Media Library Asset Source */
  'asset-sources.media-library.file.title': 'Medya Kütüphanesi',
  'asset-sources.media-library.image.title': 'Medya Kütüphanesi',
  /** Done button text */
  'asset-sources.media-library.open-in-source-dialog.button.done': 'Tamam',
  /** Select new asset button text with target title */
  'asset-sources.media-library.open-in-source-dialog.button.select-new-asset':
    '“{{targetTitle}}” için yeni varlık seç',
  'asset-sources.media-library.open-in-source-dialog.button.select-new-asset-fallback':
    'Yeni varlık seç',
  /** Title for the open in source dialog */
  'asset-sources.media-library.open-in-source-dialog.title': 'Varlığı Düzenle',
  /** Fallback title of the Media Library select dialog for files, when the input provides none */
  'asset-sources.media-library.select-dialog.title_file': '{{targetTitle}} için dosya seçiliyor',
  /** Fallback title of the Media Library select dialog for images, when the input provides none */
  'asset-sources.media-library.select-dialog.title_image': '{{targetTitle}} için görsel seçiliyor',
  /** Fallback title of the Media Library select dialog for videos, when the input provides none */
  'asset-sources.media-library.select-dialog.title_video': '{{targetTitle}} için video seçiliyor',
  /** Title for the upload dialog (component mode) */
  'asset-sources.media-library.upload-dialog.title': "Media Library'ye Yükle",

  /** Banner shown on a document when the selected release has been archived */
  'banners.archived-release-banner.text': "'<strong>{{title}}</strong>' release'i arşivlendi.",
  /** Label when a release has been deleted by a different user */
  'banners.deleted-bundle-banner.text': "'<strong>{{title}}</strong>' yayını silindi.",

  /** Action message for navigating to next month */
  'calendar.action.go-to-next-month': 'Bir sonraki aya git',
  /** Action message for navigating to next year */
  'calendar.action.go-to-next-year': 'Bir sonraki yıla git',
  /** Action message for navigating to previous month */
  'calendar.action.go-to-previous-month': 'Bir önceki aya git',
  /** Action message for navigating to previous year */
  'calendar.action.go-to-previous-year': 'Bir önceki yıla git',
  'calendar.action.go-to-today': 'Bugün',
  'calendar.action.go-to-today-aria-label': 'Bugüne git',
  'calendar.action.go-to-tomorrow': 'Yarın',
  'calendar.action.go-to-yesterday': 'Dün',
  /** Label for switch that controls whether or not to include time in given timestamp */
  'calendar.action.include-time-label': 'Zamanı dahil et',
  /** Action message for selecting the time */
  'calendar.action.select-time': 'Zaman seç',
  /** Action message for setting to the current time */
  'calendar.action.set-to-current-time': 'Şu anki zamana ayarla',
  /** Label for selecting an hour preset. Receives a `time` param as a string on hh:mm format and a `date` param as a Date instance denoting the preset date */
  'calendar.action.set-to-time-preset': '{{time}} tarihinde {{date, datetime}}',
  /** Aria label for button to open date picker */
  'calendar.button.aria-label': 'Takvimi aç',
  /** Tooltip content for button to open datetime input */
  'calendar.button.tooltip-text': 'Tarih seç',
  /** Error message displayed in calendar when entered date is not the correct format */
  'calendar.error.must-be-in-format': '<Emphasis>{{exampleDate}}</Emphasis> formatında olmalıdır',
  /** Month name for April */
  'calendar.month-names.april': 'Nisan',
  /** Month name for August */
  'calendar.month-names.august': 'Ağustos',
  /** Month name for December */
  'calendar.month-names.december': 'Aralık',
  /** Month name for February */
  'calendar.month-names.february': 'Şubat',
  /** Month name for January */
  'calendar.month-names.january': 'Ocak',
  /** Month name for July */
  'calendar.month-names.july': 'Temmuz',
  /** Month name for June */
  'calendar.month-names.june': 'Haziran',
  /** Month name for March */
  'calendar.month-names.march': 'Mart',
  /** Month name for May */
  'calendar.month-names.may': 'Mayıs',
  /** Month name for November */
  'calendar.month-names.november': 'Kasım',
  /** Month name for October */
  'calendar.month-names.october': 'Ekim',
  /** Month name for September */
  'calendar.month-names.september': 'Eylül',
  /** Short weekday name for Friday */
  'calendar.weekday-names.short.friday': 'Cum',
  /** Short weekday name for Monday */
  'calendar.weekday-names.short.monday': 'Pzt',
  /** Short weekday name for Saturdayday */
  'calendar.weekday-names.short.saturday': 'Cmt',
  /** Short weekday name for Sunday */
  'calendar.weekday-names.short.sunday': 'Paz',
  /** Short weekday name for Thursday */
  'calendar.weekday-names.short.thursday': 'Per',
  /** Short weekday name for Tuesday */
  'calendar.weekday-names.short.tuesday': 'Sal',
  /** Short weekday name for Wednesday */
  'calendar.weekday-names.short.wednesday': 'Çar',

  /** Label for the close button label in Review Changes pane */
  'changes.action.close-label': 'Değişiklikleri incelemeyi kapat',
  /** Cancel label for revert button prompt action */
  'changes.action.revert-all-cancel': 'İptal',
  /** Revert all confirm label for revert button action - used on prompt button + review changes pane */
  'changes.action.revert-all-confirm': 'Tümünü geri al',
  /** Prompt for reverting all changes in document in Review Changes pane. Includes a count of changes. */
  'changes.action.revert-all-description': undefined, // 'Are you sure you want to revert all {{count}} changes?'
  /** Prompt for confirming revert change (singular) label for field change action */
  'changes.action.revert-changes-confirm-change_one': 'Değişikliği geri al',
  /** Revert for confirming revert (plural) label for field change action */
  'changes.action.revert-changes-confirm-change_other': 'Değişiklikleri geri al',
  /** Prompt for reverting changes for a field change */
  'changes.action.revert-changes-description':
    'Değişiklikleri geri almak istediğinizden emin misiniz?',
  /** Prompt for reverting changes for a group change, eg multiple changes */
  'changes.action.revert-changes-description_one':
    'Değişikliği geri almak istediğinizden emin misiniz?',
  /** Label for when the action of the change was to set something that was previously empty, eg a field was given a value, an array item was added, an asset was selected or similar */
  'changes.added-label': 'Eklendi',
  /** Array diff: An item was added in a given position (`{{position}}`) */
  'changes.array.item-added-in-position': '{{position}} pozisyonunda eklendi',
  'changes.array.item-moved_down_one': '{{count}} pozisyon aşağı taşındı',
  'changes.array.item-moved_down_other': '{{count}} pozisyon aşağı taşındı',
  /**
   * Array diff: An item was moved within the array.
   * Receives `{{count}}` representing number of positions it moved.
   * Context is the direction of the move, either `up` or `down`.
   */
  'changes.array.item-moved_up_one': '{{count}} pozisyon yukarı taşındı',
  'changes.array.item-moved_up_other': '{{count}} pozisyon yukarı taşındı',
  /** Array diff: An item was removed from a given position (`{{position}}`) */
  'changes.array.item-removed-from-position': '{{position}} pozisyonundan kaldırıldı',
  /** Accessibility label for the "change bar" shown when there are edits on a field-level */
  'changes.change-bar.aria-label': 'Değişiklikleri incele',
  /** Label for when the action of the change was _not_ an add/remove, eg a text field changed value, an image was changed from one asset to another or similar */
  'changes.changed-label': 'Değişti',
  /** Label and text for tooltip that indicates the authors of the changes */
  'changes.changes-by-author': 'Değişiklik yapan',
  /** Additional text shown in development mode when a diff component crashes during rendering */
  'changes.error-boundary.developer-info':
    'Daha fazla bilgi için geliştirici konsolunu kontrol edin',
  /** Text shown when a diff component crashes during rendering, triggering the error boundary */
  'changes.error-boundary.title': 'Bu alanın değişikliklerini işlerken bir hata oluştu',
  'changes.error-description': 'Bu belgedeki değişiklikler yüklenemiyor.',
  /** Error title when changes could not be loaded */
  'changes.error-title': 'Bir şeyler ters gitti',
  /** Error message shown when the value of a field is not the expected one */
  'changes.error.incorrect-type-message':
    'Değer hatası: Değer "<code>{{actualType}}</code>" tipindedir, beklenen "<code>{{expectedType}}</code>"',
  /** File diff: Fallback title for the meta info section when there is no original filename to use  */
  'changes.file.meta-info-fallback-title': 'Başlıksız',
  /** The base-variant mark's tooltip, before the chips naming the base variant and the compared version: "Differs from [Default] [Draft]" */
  'changes.from-base-variant.differs-from': undefined, // 'Differs from'
  /** The label displayed to indicate a document's value is different to its base variant. */
  'changes.from-base-variant.label': 'Temel varyanttan değiştirildi',
  /** In the comparison view, the field mark's tooltip chip naming the version the field is compared with: "Differs from [Reference]" */
  'changes.from-reference.reference': undefined, // 'Reference'
  /** Image diff: Text shown in tooltip when hovering hotspot that has changed in diff view */
  'changes.image.crop-changed': 'Kırpma değişti',
  /** Image diff: Text shown if the previous image asset was deleted (shouldn't theoretically happen) */
  'changes.image.deleted': 'Resim silindi',
  /** Image diff: Text shown if the image failed to be loaded when previewing it */
  'changes.image.error-loading-image': 'Resim yüklenirken hata oluştu',
  /** Image diff: Text shown in tooltip when hovering hotspot that has changed in diff view */
  'changes.image.hotspot-changed': 'Odak noktası değişti',
  /** Image diff: Fallback title for the meta info section when there is no original filename to use  */
  'changes.image.meta-info-fallback-title': 'Başlıksız',
  /** Image diff: Text shown if no asset has been set for the field (but has metadata changes) */
  'changes.image.no-asset-set': 'Resim ayarlanmadı',
  /** Image diff: Text shown when the from/to state has/had no image */
  'changes.image.no-image-placeholder': '(resim yok)',
  /** Label for the "from" value in the change inspector */
  'changes.inspector.from-label': 'Nereden',
  /** Label for the "meta" (field path, action etc) information in the change inspector */
  'changes.inspector.meta-label': 'Meta',
  /** Label for the "to" value in the change inspector */
  'changes.inspector.to-label': 'Nereye',
  /** Loading author of change in the differences tooltip in the review changes pane */
  'changes.loading-author': 'Yükleniyor…',
  /** Loading changes in Review Changes Pane */
  'changes.loading-changes': 'Değişiklikler yükleniyor…',
  /** Error message shown when the document revision could not be found */
  'changes.missing-since-document-error':
    'Karşılaştırmaya çalıştığınız <code>{{revisionId}}</code> kimlikli belge revizyonunu bulamadık. <Break/> Bu muhtemelen planınızın geçmiş saklama politikasından kaynaklanmaktadır. <Break/> Lütfen farklı bir <strong>Başlangıç</strong> girişi seçin.',
  /** No Changes description in the Review Changes pane */
  'changes.no-changes-description':
    'Bu panelde bir değişiklik listesinin görünmesi için belgeyi düzenleyin veya zaman çizelgesinde daha eski bir sürümü seçin.',
  /** No Changes title in the Review Changes pane */
  'changes.no-changes-title': 'Değişiklik yok',
  'changes.not-selectable': 'Bu olayı seçmek mümkün değil',
  /** Portable Text diff: An annotation was added */
  'changes.portable-text.annotation_added': 'Eklenen not',
  /** Portable Text diff: An annotation was changed */
  'changes.portable-text.annotation_changed': 'Değiştirilen not',
  /** Portable Text diff: An annotation was removed */
  'changes.portable-text.annotation_removed': 'Kaldırılan not',
  /** Portable Text diff: An annotation was left unchanged */
  'changes.portable-text.annotation_unchanged': 'Değişmeyen not',
  /** Portable Text diff: A block changed from one style to another (eg `normal` to `h1` or similar) */
  'changes.portable-text.block-style-changed':
    '"{{fromStyle}}" stilinden "{{toStyle}}" stiline blok stili değişti',
  /** Portable Text diff: Change formatting of text (setting/unsetting marks, eg bold/italic etc) */
  'changes.portable-text.changed-formatting': 'Biçimlendirme değiştirildi',
  /** Portable Text diff: An empty inline object is part of a change */
  'changes.portable-text.empty-inline-object': 'Boş {{inlineObjectType}}',
  /** Portable Text diff: An empty object is the result of adding/removing an annotation */
  'changes.portable-text.empty-object-annotation': 'Boş {{annotationType}}',
  /** Portable Text diff: Added a block containing no text (eg empty block) */
  'changes.portable-text.empty-text_added': 'Boş metin eklendi',
  /** Portable Text diff: Changed a block that contained no text (eg empty block) */
  'changes.portable-text.empty-text_changed': 'Boş metin değiştirildi',
  /** Portable Text diff: Removed a block containing no text (eg empty block) */
  'changes.portable-text.empty-text_removed': 'Boş metin kaldırıldı',
  /** Portable Text diff: An inline object was added */
  'changes.portable-text.inline-object_added': 'Satır içi nesne eklendi',
  /** Portable Text diff: An inline object was changed */
  'changes.portable-text.inline-object_changed': 'Satır içi nesne değiştirildi',
  /** Portable Text diff: An inline object was removed */
  'changes.portable-text.inline-object_removed': 'Satır içi nesne kaldırıldı',
  /** Portable Text diff: An inline object was left unchanged */
  'changes.portable-text.inline-object_unchanged': 'Değişmeyen satır içi nesne',
  /** Portable Text diff: Added a chunk of text */
  'changes.portable-text.text_added': 'Metin eklendi',
  /** Portable Text diff: Removed a chunk of text */
  'changes.portable-text.text_removed': 'Metin kaldırıldı',
  /** Portable Text diff: Annotation has an unknown schema type */
  'changes.portable-text.unknown-annotation-schema-type': 'Bilinmeyen şema tipi',
  /** Portable Text diff: Inline object has an unknown schema type */
  'changes.portable-text.unknown-inline-object-schema-type': 'Bilinmeyen şema tipi',
  /** Label for when the action of the change was a removal, eg a field was cleared, an array item was removed, an asset was deselected or similar */
  'changes.removed-label': 'Kaldırıldı',
  /** Same Revision Selected description in the Review Changes pane */
  'changes.same-revision-selected-description':
    'Aynı <strong>başlangıç</strong> ve <strong>bitiş</strong> revizyonunu seçtiniz, lütfen aralarındaki değişiklikleri karşılaştırmak için farklı revizyonlar seçin.',
  /** Same Revision Selected title in the Review Changes pane */
  'changes.same-revision-selected-title': 'Aynı revizyon seçildi',
  /** Title for the Review Changes pane */
  'changes.title': 'Değişiklikleri İncele',
  /** Shown above raw JSON diff for document fields that are not defined in the schema */
  'changes.unknown-schema-field.description':
    'Bu alan şemada tanımlanmamış. Değerler JSON olarak gösterilmektedir.',
  /**The title that will be shown in the badge inside the events when the item is a draft */
  'changes.versions.draft': 'Taslak',

  /** --- Common components --- */
  /** Tooltip text for context menu buttons */
  'common.context-menu-button.tooltip': 'Daha fazla göster',
  /** Default text for dialog cancel button */
  'common.dialog.cancel-button.text': 'İptal',
  /** Default text for dialog confirm button */
  'common.dialog.confirm-button.text': 'Onayla',
  /** Default text in shared error text */
  'common.error': 'Hata',
  /** Default text in shared loader text / spinner lockup */
  'common.loading': 'Yükleniyor',
  /** The description of the reconnecting toast, explaining why documents can't be edited */
  'common.reconnecting.toast.description':
    'Bağlantı yeniden kurulana kadar belgeler salt okunurdur.',
  /** The title of the reconnecting toast */
  'common.reconnecting.toast.title': 'Bağlanmaya çalışılıyor…',

  /** Tooltip when a variant has more than one condition that is not in the configured list. */
  'conditions.mismatch.multiple':
    'Bu varyant artık yapılandırılmamış koşullar kullanıyor. Düzeltmek için varyantı düzenleyin.',
  /** Tooltip when a stored condition key is not in the configured list. */
  'conditions.mismatch.unknown-key':
    '"{{key}}" koşulu yapılandırılmış listede yok. Düzeltmek için varyantı düzenleyin.',
  /** Tooltip when a stored condition value is not in the configured list for that key. */
  'conditions.mismatch.unknown-value':
    '"{{value}}" değeri "{{key}}" için geçerli değil. Düzeltmek için varyantı düzenleyin.',

  /** --- Configuration issues --- */
  /** Default label text on configuration issues button */
  'configuration-issues.button.label': 'Yapılandırma sorunları',
  /** Tooltip displayed on configuration issues button */
  'configuration-issues.button.tooltip': 'Yapılandırma sorunları bulundu',

  /** The name of Content Agent, the product. */
  'content-agent': 'Content Agent',

  /** --- Content Variants open beta feedback --- */
  /** The label and tooltip for the icons that open the Content Variants feedback dialog */
  'content-variants.feedback.action': undefined, // 'Send feedback to Sanity'
  /** The question in the Content Variants feedback dialog that asks how easy the feature is to use */
  'content-variants.feedback.sentiment-label': undefined, // 'How easy or difficult is it to create and manage document versions and variants?'
  /** The title of the Content Variants feedback dialog */
  'content-variants.feedback.title': undefined, // 'Share feedback with Sanity on versions and variants'

  /** The fallback title for an ordering menu item if no localized titles are provided. */
  'default-menu-item.fallback-title': 'Sırala {{title}}',

  /** Title for the default ordering/SortOrder if no orderings are provided and the caption field is found */
  'default-orderings.caption': 'Başlığa Göre Sırala',
  /** Title for the default ordering/SortOrder if no orderings are provided and the description field is found */
  'default-orderings.description': 'Açıklamaya Göre Sırala',
  /** Title for the default ordering/SortOrder if no orderings are provided and the header field is found */
  'default-orderings.header': 'Üst Bilgiye Göre Sırala',
  /** Title for the default ordering/SortOrder if no orderings are provided and the heading field is found */
  'default-orderings.heading': 'Başlığa Göre Sırala',
  /** Title for the default ordering/SortOrder if no orderings are provided and the label field is found */
  'default-orderings.label': 'Etikete Göre Sırala',
  /** Title for the default ordering/SortOrder if no orderings are provided and the name field is found */
  'default-orderings.name': 'İsme Göre Sırala',
  /** Title for the default ordering/SortOrder if no orderings are provided and the title field is found */
  'default-orderings.title': 'Başlığa Göre Sırala',

  /** Toast shown when the command that registers a self-hosted studio is copied */
  'deploy-studio-command.copied': undefined, // 'Command copied'
  /** Button that copies the command that registers a self-hosted studio */
  'deploy-studio-command.copy': undefined, // 'Copy command'
  /** Toast shown when the command that registers a self-hosted studio fails to copy */
  'deploy-studio-command.copy-failed': undefined, // 'Couldn\'t copy the command'
  /** Description of the toast shown when the command that registers a self-hosted studio fails to copy */
  'deploy-studio-command.copy-failed.description': undefined, // 'Select the command and copy it yourself.'

  /** Menu item that opens Studio diagnostics */
  'diagnostics.menu-item': 'Tanılama',

  /** Label for action that closes divergence inspector */
  'divergence.action.close.label': 'Kapat',
  /** Label for action that marks divergence as resolved */
  'divergence.action.markResolved.label': 'Yoksay',
  /** Label for action that moves inspector to the next divergence in the document */
  'divergence.action.next.label': 'Sonraki',
  /** Label for action that moves inspector to the previous divergence in the document */
  'divergence.action.previous.label': 'Önceki',
  /** Label for action that replaces the node's value in the current version with its latest value in the upstream version */
  'divergence.action.takeFromUpstream.label': 'Tabandan kopyala',
  /** Verb to describe the node's value changed */
  'divergence.effect.changed': 'değiştirildi',
  /** Summary of the change that occurred */
  'divergence.effect.summary': '{{title}} {{versionName}} sürümünde {{effect}}',
  /** Description of the position of the current divergence being inspected, compared to the total count of divergences */
  'divergence.pagination': undefined, // '{{position}} of {{count}}'
  /** Label for divergence in a single node */
  'divergence.unresolved-divergence_one': '{{versionName}} sürümünde çözümlenmemiş bir değişiklik',
  /** Label for divergences in multiple nodes */
  'divergence.unresolved-divergence_other':
    '{{versionName}} sürümünde {{count}} çözümlenmemiş değişiklik',

  /** --- Document inventory --- */
  /** The label for the button that opens the document group inventory */
  'document-group-inventory.action.manage-versions': 'Sürümleri yönet',
  /**
   * The label used in the feedback dialog asking how easy the document group inventory is to use
   * @deprecated no longer in use
   */
  'document-group-inventory.feedback.sentiment-label':
    'Yeni sürüm envanterini kullanmak ne kadar kolay veya zor?',
  /** The question in the version inventory's feedback dialog in a studio without Content Variants */
  'document-group-inventory.feedback.versions-sentiment-label': undefined, // 'How easy or difficult is it to create and manage document versions?'
  /** The title of the version inventory's feedback dialog in a studio without Content Variants */
  'document-group-inventory.feedback.versions-title': undefined, // 'Share feedback with Sanity on versions'
  /** The label for the input that filters the variants in the document group inventory */
  'document-group-inventory.filter-string.label': '{{subject}} filtrele',
  /** The title of the document group inventory panel, in its header */
  'document-group-inventory.panel-title': undefined, // 'Document inventory'
  /** The document inventory title (singular) */
  'document-group-inventory.title': undefined, // '{{count}} {{subject}}'
  /** The document inventory title (plural) */
  'document-group-inventory.title_one': '{{count}} {{subject}}',
  /** The document inventory title (plural) */
  'document-group-inventory.title_other': '{{count}} {{subject}}',
  /** The label text that indicates an item in the document group inventory is currently being viewed */
  'document-group-inventory.viewing-item-label': 'görüntüleniyor',

  /** --- Document group --- */
  /** The label given to a document group's base variant */
  'document-group.base-variant': 'Tüm kullanıcılar (Varsayılan)',
  /** The button in the inventory's action bar that clears the selection */
  'document-group.clear-selection': undefined, // 'Clear'
  /** The text of the actions that open the variant creation form and confirm the creation */
  'document-group.create-variant': 'Varyant oluştur',
  /**
   * Describes the variant creation form's picker for the version the new variant starts from
   * @deprecated no longer in use
   */
  'document-group.create-variant.base-description': 'Başlangıç noktası',
  /**
   * The label of the variant creation form's picker for the version the new variant starts from
   * @deprecated no longer in use
   */
  'document-group.create-variant.base-label': 'Doküman',
  /** An option of the variant creation form's picker for the version to start from, while Content Variants is switched on: the version's variant and the draft, release or published bundle it is in */
  'document-group.create-variant.base-option': '{{variantName}} · {{bundleName}}',
  /**
   * The default option of the variant creation form's picker for the version to start from, listed first: the version nearest to the picked variant and target, resolved when the version is created
   * @deprecated no longer in use
   */
  'document-group.create-variant.base-option-nearest': 'En yakın sürüm',
  /** The text of the button that closes the variant creation form without creating anything */
  'document-group.create-variant.cancel-button.text': 'İptal',
  /**
   * The text of the button that creates the variant picked in the variant creation form
   * @deprecated no longer in use: the form's confirm button reads `document-group.create-variant`
   */
  'document-group.create-variant.confirm': 'Varyant oluştur',
  /** The header of the variant creation form. `<DocumentTitle/>` is the title of the document the variant is created for */
  'document-group.create-variant.description': '<DocumentTitle/> için yeni bir varyant',
  /** Placeholder of the filter input in the variant creation form's pickers */
  'document-group.create-variant.filter-placeholder': 'Ara…',
  /** The tooltip of the info button after the "Start from" title in the variant creation form: what the new version copies */
  'document-group.create-variant.form.base-info': undefined, // 'Pick a version to copy, then change only what should differ'
  /** The accessible name of the info button after the "Start from" title in the variant creation form */
  'document-group.create-variant.form.base-info-label': undefined, // 'About Start from'
  /** The title of the variant creation form's picker for the version the new variant starts from */
  'document-group.create-variant.form.base-label': undefined, // 'Start from'
  /** The second line of the Drafts row in the variant creation form's "Add to" picker when the picked variant already has a draft, so Drafts cannot be picked */
  'document-group.create-variant.form.drafts-taken': undefined, // 'Already has a draft'
  /** The second line of the Published row in the variant creation form's "Add to" picker (a workspace with drafts off) when the picked variant is already published, so Published cannot be picked */
  'document-group.create-variant.form.published-taken': undefined, // 'Already published'
  /** The hint of the variant creation form's picker for the draft or release, shown while nothing is picked */
  'document-group.create-variant.form.target-hint': undefined, // 'Choose where it goes'
  /** The tooltip of the info button after the "Add to" title in the variant creation form: where the new version goes and when it is published */
  'document-group.create-variant.form.target-info': undefined, // 'The draft or release this version joins'
  /** The accessible name of the info button after the "Add to" title in the variant creation form */
  'document-group.create-variant.form.target-info-label': undefined, // 'About Add to'
  /** The tooltip of the info button after the "Add to" title in a studio with content releases off */
  'document-group.create-variant.form.target-info-no-releases': undefined, // 'The draft this version joins'
  /** The tooltip of the info button after the "Add to" title in a studio with drafts off, where the new version is published */
  'document-group.create-variant.form.target-info-published': undefined, // 'Published, or the release this version joins'
  /** The tooltip of the info button after the "Add to" title in a studio with drafts and content releases off */
  'document-group.create-variant.form.target-info-published-no-releases': undefined, // 'This version is published'
  /** The title of the variant creation form's picker for the draft or release to create the variant in */
  'document-group.create-variant.form.target-label': undefined, // 'Add to'
  /** The hint of the variant creation form's picker for the variant definition, shown while nothing is picked */
  'document-group.create-variant.form.variant-hint': undefined, // 'Choose who sees it'
  /** The tooltip of the info button after the "Variant" title in the variant creation form: who sees the new version */
  'document-group.create-variant.form.variant-info': undefined, // 'The audience this version is for'
  /** The accessible name of the info button after the "Variant" title in the variant creation form */
  'document-group.create-variant.form.variant-info-label': undefined, // 'About Variant'
  /**
   * Describes the variant creation form's picker for the draft or release to create the variant in
   * @deprecated no longer in use
   */
  'document-group.create-variant.target-description': 'Nerede bulunacağı',
  /**
   * The label of the variant creation form's picker for the draft or release to create the variant in
   * @deprecated no longer in use
   */
  'document-group.create-variant.target-label': 'Hedef',
  /**
   * Describes the variant creation form's picker for the variant definition to create
   * @deprecated no longer in use
   */
  'document-group.create-variant.variant-description': 'Bu varyantı kimlerin gördüğü',
  /** The label of the variant creation form's picker for the variant definition to create */
  'document-group.create-variant.variant-label': 'Varyant',
  /** The text in the "Cancel" button in the confirm delete dialog that cancels the action */
  'document-group.delete.cancel-button.text': 'İptal',
  /** Used in `document-group.delete.cdr-summary.title` */
  'document-group.delete.cdr-summary.document-count_one': '1 belge',
  /** Used in `document-group.delete.cdr-summary.title` */
  'document-group.delete.cdr-summary.document-count_other': '{{count}} belge',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'document-group.delete.cdr-summary.subtitle_one': 'Dataset: {{datasets}}',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'document-group.delete.cdr-summary.subtitle_other': 'Datasetler: {{datasets}}',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'document-group.delete.cdr-summary.subtitle_unavailable_one': 'Kullanılamayan dataset',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'document-group.delete.cdr-summary.subtitle_unavailable_other': 'Kullanılamayan datasetler',
  /** The text that appears in the title `<summary>` that includes the list of CDRs (singular) */
  'document-group.delete.cdr-summary.title_one': '{{documentCount}} başka bir datasette',
  /** The text that appears in the title `<summary>` that includes the list of CDRs (plural) */
  'document-group.delete.cdr-summary.title_other': '{{documentCount}}, {{count}} datasette',
  /** Appears when hovering over the copy button to copy */
  'document-group.delete.cdr-table.copy-id-button.tooltip': "ID'yi panoya kopyala",
  /** The header for the dataset column in the list of cross-dataset references found */
  'document-group.delete.cdr-table.dataset.label': 'Dataset',
  /** The header for the document ID column in the list of cross-dataset references found */
  'document-group.delete.cdr-table.document-id.label': 'Belge Kimliği',
  /** The toast title when the copy button has been clicked but copying failed */
  'document-group.delete.cdr-table.id-copied-toast.title-failed': 'Belge kimliği kopyalanamadı',
  /** The header for the project ID column in the list of cross-dataset references found */
  'document-group.delete.cdr-table.project-id.label': 'Proje Kimliği',
  /** The label given to the delete action */
  'document-group.delete.confirm-button.text': 'Sil',
  /** The message shown after deletion fails */
  'document-group.delete.error.message':
    'Bu belgeyi silmeye çalışırken bir hata oluştu. Bu genellikle belgeye başvuran başka belgeler olduğu anlamına gelir.',
  /** Shown if there are references to other documents but the user does not have the permission to see the relevant document IDs */
  'document-group.delete.other-reference-count.title_one': '1 diğer referans gösterilmiyor',
  /** Shown if there are references to other documents but the user does not have the permission to see the relevant document IDs */
  'document-group.delete.other-reference-count.title_other':
    '{{count}} diğer referans gösterilmiyor',
  /** Text in the tooltip of this component if hovering over the info icon */
  'document-group.delete.other-reference-count.tooltip':
    "İlgili dataset'ler için erişim jetonu eksik olduğundan bu referanslara ait meta verileri görüntüleyemiyoruz.",
  /** Appears when unable to render a document preview in the referring document list */
  'document-group.delete.preview-item.preview-unavailable.subtitle': 'Kimlik: {{documentId}}',
  /** Appears when unable to render a document preview in the referring document list */
  'document-group.delete.preview-item.preview-unavailable.title': 'Önizleme kullanılamıyor',
  /** Tells the user the count of how many other referring documents there are before listing them. (singular) */
  'document-group.delete.referring-document-count.text_one':
    '1 belge "<DocumentTitle/>" öğesine başvuruyor',
  /** Tells the user the count of how many other referring documents there are before listing them. (plural) */
  'document-group.delete.referring-document-count.text_other':
    '{{count}} belge "<DocumentTitle/>" öğesine başvuruyor',
  /** Describes the list of documents that refer to the one trying to be deleted (delete) */
  'document-group.delete.referring-documents-descriptor.text':
    'Aşağıdaki belgeler "<DocumentTitle/>" öğesine başvurduğundan onu silemeyebilirsiniz:',
  /** Header of the delete dialog. `count` controls pluralization; `subject` is a translated noun (see `document-group.subject.*`) (singular) */
  'document-group.delete.title_one': '{{count}} {{subject}} sil',
  /** Header of the delete dialog. `count` controls pluralization; `subject` is a translated noun (see `document-group.subject.*`) (plural) */
  'document-group.delete.title_other': '{{count}} {{subject}} sil',
  /** The label for the action that clears every selected variant in the document group inventory */
  'document-group.deselect-all': 'Tüm seçimleri kaldır',
  /** An audience row in the versions flyout, detail: when the audience was last edited, for one that was never published ("edited 2 hr ago") */
  'document-group.flyout.audience.detail.edited': 'düzenlendi: {{date}}',
  /** An audience row in the versions flyout, detail: the unscheduled release the audience is waiting in, for one that was never published */
  'document-group.flyout.audience.detail.in-release': '{{releaseTitle}} içinde',
  /** An audience row in the versions flyout, detail: how many other releases the audience is in (singular) */
  'document-group.flyout.audience.detail.more-releases_one': '+{{count}} release',
  /** An audience row in the versions flyout, detail: how many other releases the audience is in (plural) */
  'document-group.flyout.audience.detail.more-releases_other': '+{{count}} release',
  /** An audience row in the versions flyout, detail: the release the audience is waiting in has no publish time */
  'document-group.flyout.audience.detail.no-date-set': 'tarih belirlenmedi',
  /** An audience row in the versions flyout, detail: the audience also has a draft, which does not go out with the scheduled release */
  'document-group.flyout.audience.detail.unpublished-edits': 'yayımlanmamış düzenlemeler',
  /** An audience row in the versions flyout, lead: the audience was never published and goes live for the first time when a scheduled release publishes. `date` is the release's publish time */
  'document-group.flyout.audience.lead.first-publish-scheduled':
    'İlk yayımlama zamanlandı: {{date}}',
  /** An audience row in the versions flyout, lead: nothing is live for this audience yet */
  'document-group.flyout.audience.lead.not-published-yet': 'Henüz yayımlanmadı',
  /** An audience row in the versions flyout, lead: published, nothing pending. `date` is a relative time ("3 wk ago") */
  'document-group.flyout.audience.lead.published': 'Yayımlandı: {{date}}',
  /** An audience row in the versions flyout, lead: a draft that is not published yet */
  'document-group.flyout.audience.lead.unpublished-edits': 'Yayımlanmamış düzenlemeler',
  /** An audience row in the versions flyout, lead: what is published changes when a scheduled release publishes. `date` is the release's publish time */
  'document-group.flyout.audience.lead.update-scheduled': 'Güncelleme zamanlandı: {{date}}',
  /** An audience row in the versions flyout, lead: a published audience has an update in a release with no publish time */
  'document-group.flyout.audience.lead.update-waiting':
    'Güncelleme {{releaseTitle}} içinde bekliyor',
  /** An audience row in the versions flyout, lead: a scheduled release with this audience in it has gone out. `date` is a relative time ("2 hr ago") */
  'document-group.flyout.audience.lead.updated': '{{date}} güncellendi',
  /** Tooltip and accessible name of the avatars on a row of the versions flyout: one person is editing that audience */
  'document-group.flyout.avatars.one': '{{displayName}} düzenliyor',
  /** Tooltip and accessible name of the avatars on a row of the versions flyout: more than one person is editing that audience. `count` is the number of other people (singular) */
  'document-group.flyout.avatars.other_one': '{{displayName}} ve {{count}} kişi daha düzenliyor',
  /** Tooltip and accessible name of the avatars on a row of the versions flyout: more than one person is editing that audience. `count` is the number of other people (plural) */
  'document-group.flyout.avatars.other_other': '{{displayName}} ve {{count}} kişi daha düzenliyor',
  /** The count at the end of the versions flyout's last row, when the flyout lists only its first audiences: how many it does not show */
  'document-group.flyout.footer.hidden-count': undefined, // '+{{count}}'
  /** The accessible name of that count (singular) */
  'document-group.flyout.footer.hidden-count.aria-label_one': '{{count}} tane daha',
  /** The accessible name of that count (plural) */
  'document-group.flyout.footer.hidden-count.aria-label_other': '{{count}} tane daha',
  /** The last row of the versions flyout on a document list row, when the inventory has more than the flyout shows: opens the document group inventory */
  'document-group.flyout.manage-all-versions': 'Tüm sürümleri yönet',
  /** Accessible name of the versions flyout on a document list row */
  'document-group.flyout.title': 'Sürümler',
  /** Accessible summary of a search result's or reference preview's status marks, while the document group inventory is enabled (one version) */
  'document-group.marks.label_one': '{{count}} sürüm',
  /** Accessible summary of a search result's or reference preview's status marks, while the document group inventory is enabled (several versions) */
  'document-group.marks.label_other': '{{count}} sürüm',
  /** The action in the header of a scheduled release's set in the inventory: opens a dialog that unschedules the release */
  'document-group.release.unschedule.action': undefined, // 'Unschedule'
  /** The confirm button of that dialog */
  'document-group.release.unschedule.confirm': undefined, // 'Unschedule release'
  /** The text of that dialog: unscheduling acts on every document in the release */
  'document-group.release.unschedule.description': undefined, // 'Every document in this release stops being scheduled, not only this one. You can schedule the release again from Releases.'
  /** The toast when unscheduling a release from the inventory fails. `title` is the release's title */
  'document-group.release.unschedule.error': undefined, // 'Could not unschedule {{title}}'
  /** The title of the dialog that unschedules a release from the inventory. `title` is the release's title */
  'document-group.release.unschedule.title': undefined, // 'Unschedule {{title}}?'
  /** The tooltip of that action */
  'document-group.release.unschedule.tooltip': undefined, // 'Unschedule the release so its versions can be changed'
  /** The action in the header of a scheduled draft's set in the inventory: opens a dialog that pauses its schedule, as Studio calls unscheduling a scheduled draft */
  'document-group.scheduled-draft.pause.action': undefined, // 'Pause'
  /** The confirm button of that dialog */
  'document-group.scheduled-draft.pause.confirm': undefined, // 'Pause schedule'
  /** The text of that dialog: only this document is affected, and the publish date is kept */
  'document-group.scheduled-draft.pause.description': undefined, // 'This document stops being scheduled. Its publish date is kept, so you can schedule it again from Scheduled drafts.'
  /** The toast when pausing a scheduled draft from the inventory fails */
  'document-group.scheduled-draft.pause.error': undefined, // 'Could not pause the scheduled publish'
  /** The title of the dialog that pauses a scheduled draft from the inventory */
  'document-group.scheduled-draft.pause.title': undefined, // 'Pause the scheduled publish?'
  /** The tooltip of that action */
  'document-group.scheduled-draft.pause.tooltip': undefined, // 'Pause the schedule so this document can be changed'
  /** The action in the header of a paused scheduled draft's set in the inventory: opens the schedule dialog to schedule it again */
  'document-group.scheduled-draft.schedule.action': undefined, // 'Schedule'
  /** The toast when scheduling a paused scheduled draft from the inventory fails */
  'document-group.scheduled-draft.schedule.error': undefined, // 'Could not schedule the publish'
  /** The tooltip of that action */
  'document-group.scheduled-draft.schedule.tooltip': undefined, // 'Schedule this document to publish again'
  /** The tooltip of that action while the version has validation errors, which keep it from being scheduled */
  'document-group.scheduled-draft.schedule.validation-errors': undefined, // 'Fix the validation errors in this version before you schedule it'
  /** The number of variants currently selected in the document group inventory */
  /** Accessible name of a group checkbox in the document group inventory, which selects every version in the group */
  'document-group.select-group': undefined, // 'Select all in {{name}}'
  /** Accessible name of a version's checkbox in the document group inventory */
  'document-group.select-version': undefined, // 'Select {{name}}'
  /** Why a version in a scheduled draft (a release of one document) cannot be selected for deletion in the document group inventory */
  'document-group.select.blocked.scheduled-draft': undefined, // 'Scheduled to publish · pause the schedule to change this version'
  /** The tooltip on the lock of a set header whose scheduled draft is scheduled, so none of its versions can be selected */
  'document-group.select.blocked.scheduled-draft-group': undefined, // 'Scheduled to publish · pause the schedule to change these versions'
  /** Why a version in a scheduled release cannot be selected for deletion in the document group inventory */
  'document-group.select.blocked.scheduled-release': undefined, // 'Scheduled · unschedule the release to change this version'
  /** The tooltip on the lock of a set header whose release is scheduled, so none of its versions can be selected */
  'document-group.select.blocked.scheduled-release-group': undefined, // 'Scheduled · unschedule the release to change these versions'
  /**
   * The second line of a set header in the document group inventory when none of its versions can be selected because its release is scheduled. Short, so it fits the narrow panel; the checkbox's tooltip has the full reason
   * @deprecated no longer in use
   */
  'document-group.select.blocked.scheduled-release-note': undefined, // 'Scheduled, so it can\'t be changed'
  /** The number of variants currently selected in the document group inventory */
  'document-group.selected-count': undefined, // '{{count}} selected'
  /** Last line of the document versions popover, counting the versions it does not list (singular) */
  'document-group.status.more_one': 've {{count}} sürüm daha',
  /** Last line of the document versions popover, counting the versions it does not list (plural) */
  'document-group.status.more_other': 've {{count}} sürüm daha',
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (singular) */
  'document-group.subject.variant_one': 'varyant',
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (plural) */
  'document-group.subject.variant_other': 'varyant',
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (singular) */
  'document-group.subject.version_one': 'sürüm',
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (plural) */
  'document-group.subject.version_other': 'sürüm',
  /** A version that was never published: its status line, with `status` the usual edited text, followed by a note */
  'document-group.version.not-published-yet': undefined, // '{{status}} · not published yet'
  /**
   * The second line of the inventory's ghost row: in Drafts, the open audience has no draft yet, and
   * the first edit in the form creates it
   */
  'document-group.version.pending-draft': undefined, // 'Not created yet'
  /** The tooltip on the inventory's ghost row, which says how its draft gets created */
  'document-group.version.pending-draft.tooltip': undefined, // 'Edit the form to create this draft'
  /** Accessible name of the avatars on a version row in the document group inventory, naming the people who have that version open (singular) */
  'document-group.version.presence_one': undefined, // '{{names}} has this version open'
  /** Accessible name of the avatars on a version row in the document group inventory, naming the people who have that version open (plural) */
  'document-group.version.presence_other': undefined, // '{{names}} have this version open'
  /** The label text that indicates a version in the document group is served for the selected perspective and variant */
  'document-group.version.served': 'Sunuluyor',
  /** The label text that indicates a base version in the document group is served because the selected variant has no version */
  'document-group.version.served-instead': 'Bunun yerine sunuluyor',
  /** The tooltip for the badges that indicate which version in the document group is served for the selected perspective and variant */
  'document-group.version.served.tooltip':
    'Seçilen perspective ile eşleşen bir ziyaretçi bu sürümü görecek.',

  /** Label to show in the document footer indicating the creation date of the document */
  'document-status.created': '{{date}} tarihinde oluşturuldu',
  /** Label to show in the document status indicating the date of the status */
  'document-status.date': '{{date}}',
  /** Label to show in the document footer indicating the last edited date of the document */
  'document-status.edited': '{{date}} tarihinde düzenlendi',
  /** Label to show in the document footer status line when a document was last published */
  'document-status.last-published': 'Son yayınlanma',
  /** Label to show in the document footer indicating the document is not published*/
  'document-status.not-published': 'Yayınlanmadı',
  /** Label to show in the document footer indicating the published date of the document */
  'document-status.published': '{{date}} tarihinde yayınlandı',
  /** Label to show in document versions status for a published (non-live-edit) document */
  'document-status.published-at': '{{date}} tarihinde yayınlandı',
  /** Label to show in the document footer indicating the revision from date of the document */
  'document-status.revision-from': 'Revizyon tarihi <em>{{date}}</em>',
  /** Label to show in the document footer indicating that the revision was not found */
  'document-status.revision-not-found': 'Revizyon bulunamadı',
  /** Accessible label of the outline diamond on a document list row: the document has no version for the selected variant, so its status marks describe the Default version. `variant` is the variant's title */
  'document-status.variant-mark.no-version': '{{variant}} sürümü yok, Varsayılan gösteriliyor',
  /** Accessible label of the filled diamond on a document list row: the status marks describe the document's version for the selected variant. `variant` is the variant's title */
  'document-status.variant-mark.version': '{{variant}} sürümü',

  /** Toast description shown when saving changes is taking longer than expected */
  'document-store.slow-commit.description': 'Değişiklikleriniz hâlâ kaydediliyor.',
  /** Toast title shown when saving changes is taking longer than expected */
  'document-store.slow-commit.title': 'Kaydetme beklenenden uzun sürüyor',

  /**
   * Toast description shown when a document's initial value could not be
   * resolved. Includes the underlying error message.
   */
  'document.initial-value.error.description': 'Belge boş bir değerle açıldı. {{errorMessage}}',
  /** Toast title shown when a document's initial value could not be resolved */
  'document.initial-value.error.title': 'Başlangıç değeri çözümlenemedi',
  /** Label to indicate that a document type was not found */
  'document.type.not-found': 'Belge türü "{{type}}" bulunamadı',

  /** Error message shown when an action cannot be performed */
  'errors.unable-to-perform-action': 'Bu işlem gerçekleştirilemiyor',

  /** The value of the <code>_key</code> property must be a unique string. */
  'form.error.duplicate-keys-alert.details.additional-description':
    '<code>_key</code> özelliğinin değeri benzersiz bir dize olmalıdır.',
  /** This usually happens when items are created using an API client, and the <code>_key</code> property of each elements has been generated non-uniquely. */
  'form.error.duplicate-keys-alert.details.description':
    'Bu genellikle öğeler bir API istemcisi kullanılarak oluşturulduğunda ve her bir elemanın <code>_key</code> özelliği benzersiz olmayan bir şekilde üretildiğinde meydana gelir.',
  /** Developer info */
  'form.error.duplicate-keys-alert.details.title': 'Geliştirici bilgisi',
  /** Generate unique keys */
  'form.error.duplicate-keys-alert.generate-button.text': 'Benzersiz anahtarlar oluştur',
  /** Several items in this list share the same identifier (key). Every item must have an unique identifier. */
  'form.error.duplicate-keys-alert.summary':
    'Bu listedeki birkaç öğe aynı tanımlayıcıyı (anahtar) paylaşıyor. Her öğenin benzersiz bir tanımlayıcısı olmalıdır.',
  /** Non-unique keys */
  'form.error.duplicate-keys-alert.title': 'Benzersiz olmayan anahtarlar',
  /** Error text shown when a field with a given name cannot be found in the schema or is conditionally hidden but explicitly told to render  */
  'form.error.field-not-found':
    '"{{fieldName}}" alanı üyeler arasında bulunamadı – şemanızda tanımlandığından ve koşullu olarak gizlenmediğinden emin olun.',
  /** Add missing keys */
  'form.error.missing-keys-alert.add-button.text': 'Eksik anahtarları ekle',
  /** The value of the <code>_key</code> property must be a unique string. */
  'form.error.missing-keys-alert.details.additional-description':
    '<code>_key</code> özelliğinin değeri benzersiz bir dize olmalıdır.',
  /** This usually happens when items are created using an API client, and the <code>_key</code> property has not been included. */
  'form.error.missing-keys-alert.details.description':
    'Bu genellikle öğeler bir API istemcisi kullanılarak oluşturulduğunda ve <code>_key</code> özelliği dahil edilmemiş olduğunda olur.',
  /** Developer info */
  'form.error.missing-keys-alert.details.title': 'Geliştirici bilgisi',
  /** Some items in the list are missing their keys. This must be fixed in order to edit the list. */
  'form.error.missing-keys-alert.summary':
    'Listedeki bazı öğelerin anahtarları eksik. Listeyi düzenleyebilmek için bu sorunun düzeltilmesi gerekiyor.',
  /** Missing keys */
  'form.error.missing-keys-alert.title': 'Eksik anahtarlar',
  /** This usually happens when items are created using an API client, or when a custom input component has added invalid data to the list. */
  'form.error.mixed-array-alert.details.description':
    'Bu genellikle öğeler bir API istemcisi kullanılarak oluşturulduğunda veya özel bir giriş bileşeni listeye geçersiz veri eklediğinde olur.',
  /** Developer info */
  'form.error.mixed-array-alert.details.title': 'Geliştirici bilgisi',
  /**  Remove non-object values */
  'form.error.mixed-array-alert.remove-button.text': 'Nesne olmayan değerleri kaldır',
  /** Some items in this list are not objects. This must be fixed in order to edit the list. */
  'form.error.mixed-array-alert.summary':
    'Bu listedeki bazı öğeler nesne değil. Listeyi düzenleyebilmek için bu sorunun düzeltilmesi gerekiyor.',
  /** Invalid list values */
  'form.error.mixed-array-alert.title': 'Geçersiz liste değerleri',
  /** Error text shown when form is unable to find an array item at a given indexed path */
  'form.error.no-array-item-at-index':
    'Belirtilen yolda <code>{{index}}</code> indeksinde bir dizi öğesi bulunamadı <code>{{path}}</code>',
  /** Error text shown when form is unable to find an array item at a given keyed path */
  'form.error.no-array-item-at-key':
    'Belirtilen yolda `_key` <code>"{{key}}"</code> ile bir dizi öğesi bulunamadı <code>{{path}}</code>',
  /** The title above the error call stack output related to the crash */
  'form.error.unhandled-runtime-error.call-stack.title': 'Çağrı Yığını:',
  /** The title above the error component stack provided by React's underlying ErrorBoundary component */
  'form.error.unhandled-runtime-error.component-stack.title': 'Bileşen Yığını:',
  /** The error message for the unhandled error that crashed the Input component during render */
  'form.error.unhandled-runtime-error.error-message': 'Hata: {{message}}',
  /** The title for the error card rendered inside a field in place of a crashing input */
  'form.error.unhandled-runtime-error.title': 'Ele Alınamayan Çalışma Zamanı Hatası',
  /** Tooltip / accessible label for the field actions overflow menu button */
  'form.field.actions-menu.title': 'Alan işlemleri',
  /** Form field deprecated label */
  'form.field.deprecated-label': 'kullanım dışı',
  /** Fallback title shown above field if it has no defined title */
  'form.field.untitled-field-label': 'Başlıksız',
  /** Accessibility label for the icon that indicates the field has a validation error */
  'form.validation.has-error-aria-label': 'Hata var',
  /** Accessibility label for the icon that indicates the field has validation information */
  'form.validation.has-info-aria-label': 'Bilgi var',
  /** Accessibility label for the icon that indicates the field has a validation warning */
  'form.validation.has-warning-aria-label': 'Uyarı var',
  /** Text shown when summarizing validation information, when the field has one or more errors */
  'form.validation.summary.errors-count_one': '{{count}} hata',
  'form.validation.summary.errors-count_other': '{{count}} hata',
  /** Text shown when summarizing validation information, when the field has one or more warnings */
  'form.validation.summary.warnings-count_one': '{{count}} uyarı',
  'form.validation.summary.warnings-count_other': '{{count}} uyarı',

  /** Tooltip for free trial navbar button indicating remaining days */
  'free-trial.tooltip.days-count_one': 'deneme süresinde {{count}} gün kaldı',
  'free-trial.tooltip.days-count_other': 'deneme süresinde {{count}} gün kaldı',
  /** Tooltip for free trial navbar button, once trial has ended */
  'free-trial.tooltip.trial-finished': 'Projeyi yükselt',

  /**
   * Label for "contact sales" call to action
   * These are titles for fallback links in the event the help & resources endpoint isn't able to be fetched
   */
  'help-resources.action.contact-sales': 'Satış ile iletişime geçin',
  /**
   * Label for "help and support" call to action
   * These are titles for fallback links in the event the help & resources endpoint isn't able to be fetched
   */
  'help-resources.action.help-and-support': 'Yardım ve destek',
  /**
   * Label for "join our community" call to action
   * These are titles for fallback links in the event the help & resources endpoint isn't able to be fetched
   */
  'help-resources.action.join-our-community': 'Topluluğumuza katılın',
  /** Information for what the latest sanity version is */
  'help-resources.latest-sanity-version': 'En son sürüm {{latestVersion}}',
  /** Text for link to register a studio */
  'help-resources.register-studio': 'Stüdyo kaydı',
  /** Explains the command in the dialog that "Register studio" opens */
  'help-resources.register-studio-dialog.description': undefined, // 'Run this command from the studio\'s project folder. It registers the studio with your project, adds it to Dashboard, and deploys its schema.'
  /** Link to the docs from the dialog that "Register studio" opens */
  'help-resources.register-studio-dialog.learn-more': undefined, // 'Learn about registering studios'
  /** Title of the dialog that "Register studio" opens */
  'help-resources.register-studio-dialog.title': undefined, // 'Register this studio'
  /** Name of the sanity studio */
  'help-resources.studio': 'Sanity Studio',
  /** Menu item for registered studios (i.e. copies app id) */
  'help-resources.studio-app-id': 'Uygulama kimliği',
  /** Menu item for reloading Studio to update */
  'help-resources.studio-auto-update-now':
    'v{{newVersion}} sürümüne güncellemek için yeniden yükle',
  /** Information for what studio version the current studio is running */
  'help-resources.studio-version': 'Sanity Studio sürümü {{studioVersion}}',
  /** Subtitle for the studio version menu item when the running or pinned version is deprecated */
  'help-resources.studio-version-deprecated': 'v{{version}} kullanımdan kaldırıldı',
  /** Title for help and resources menus */
  'help-resources.title': 'Yardım ve kaynaklar',
  /** Label for studio's which are up to date */
  'help-resources.up-to-date': 'Güncel',
  /** Version text */
  'help-resources.version': 'v{{version}}',

  /** Accessibility label for the close button of the incoming references inspector */
  'incoming-references.close-button-aria-label': 'Gelen referansları kapat',
  /**Incoming references inspector title */
  'incoming-references.title': 'Gelen referanslar',

  /** Text for button to cancel an ongoing upload */
  'input.files.common.cancel-upload': 'İptal Et',
  /** Text for menuitem upload button default asset source */
  'input.files.common.upload-placeholder.file-input-button.default-source.badge': 'Varsayılan',
  /** Text for file input button in upload placeholder */
  'input.files.common.upload-placeholder.file-input-button.text': 'Yükle',
  /** Uploading <FileName/> */
  'input.files.common.upload-progress': '<FileName/> yükleniyor',
  /** The referenced document cannot be opened, because the URL failed to be resolved */
  'input.reference.document-cannot-be-opened.failed-to-resolve-url':
    "Bu belge açılamıyor (URL Studio'ya çözümlenemedi)",

  /** Label for adding item after a specific array item */
  'inputs.array.action.add-after': 'Sonrasına öğe ekle',
  /** Label for adding item before a specific array item */
  'inputs.array.action.add-before': 'Öncesine öğe ekle',
  /** Label for adding array item action when the schema allows for only one schema type */
  'inputs.array.action.add-item': 'Öğe ekle',
  /**
   * Label for adding one array item action when the schema allows for multiple schema types,
   * eg. will prompt the user to select a type once triggered
   */
  'inputs.array.action.add-item-select-type': 'Öğe ekle...',
  /** Label for copying an array item  */
  'inputs.array.action.copy': 'Kopyala',
  /** Array drag handle button tooltip */
  'inputs.array.action.drag.tooltip': 'Sıralamak için sürükleyin',
  /** Label for duplicating an array item  */
  'inputs.array.action.duplicate': 'Çoğalt',
  /** Label for editing the item of a specific type, eg "Edit Person" */
  'inputs.array.action.edit': '{{itemTypeTitle}} Düzenle',
  /** Tooltip text explaining why adding items is disabled when array max is reached */
  'inputs.array.action.max-reached': 'Maksimum öğe sayısına ulaşıldı',
  /** Label for removing an array item action  */
  'inputs.array.action.remove': 'Kaldır',
  /** Label for removing action when an array item has an error  */
  'inputs.array.action.remove-invalid-item': 'Kaldır',
  /** Label for expanding a collapsed array to show every item */
  'inputs.array.action.show-all-items_one': '1 öğeyi göster',
  /** Label for expanding a collapsed array to show every item */
  'inputs.array.action.show-all-items_other': '{{count}} öğenin tümünü göster',
  /** Label for collapsing an expanded array back to a limited number of items */
  'inputs.array.action.show-fewer-items': 'Daha az öğe göster',
  /** Label for viewing the item of a specific type, eg "View Person" */
  'inputs.array.action.view': '{{itemTypeTitle}} Görüntüle',
  /** Error description for the array item tooltip that explains that the current item can still be moved or deleted but not edited since the schema definition is not found */
  'inputs.array.error.can-delete-but-no-edit-description':
    'Bu öğeyi hala taşıyabilir veya silebilirsiniz, ancak türünün şema tanımı bulunamadığı için düzenlenemez.',
  /** Error description for toast when array could not resolve the initial value */
  'inputs.array.error.cannot-resolve-initial-value-description':
    'Tür için başlangıç değeri çözümlenemedi: {{schemaTypeTitle}}: {{errorMessage}}.',
  /** Error label for toast when array could not resolve the initial value */
  'inputs.array.error.cannot-resolve-initial-value-title': 'Başlangıç değeri belirlenemedi',
  /** Error label for toast when trying to upload one array item of a type that cannot be converted to array */
  'inputs.array.error.cannot-upload-unable-to-convert_one':
    'Aşağıdaki öğe yüklenemiyor çünkü içerik türünden dizi öğesine bilinen bir dönüşüm yok:',
  /** Error label for toast when trying to upload multiple array items of a type that cannot be converted to array */
  'inputs.array.error.cannot-upload-unable-to-convert_other':
    'Aşağıdaki öğeler yüklenemiyor çünkü içerik türlerinden dizi öğesine bilinen bir dönüşüm yok:',
  /** Error description for the array item tooltip that explains that the current type item is not valid for the list  */
  'inputs.array.error.current-schema-not-declare-description':
    'Mevcut şema, bu liste için <code>{{typeName}}</code> türündeki öğeleri geçerli olarak ilan etmiyor. Bu, türün geçerli bir öğe türü olarak kaldırıldığı veya başka birinin henüz dağıtılmamış olan kendi yerel şemalarına eklediği anlamına gelebilir.',
  /** Error description to show how the item is being represented in the json format */
  'inputs.array.error.json-representation-description': 'Bu öğenin JSON temsili:',
  /** Error description for the array item tooltip that explains what the error means with more context */
  'inputs.array.error.type-is-incompatible-prompt':
    'Bu liste için <code>{{typeName}}</code> türündeki öğe geçerli değil',
  /** Error title for when an item type within an array input is incompatible, used in the tooltip */
  'inputs.array.error.type-is-incompatible-title': 'Bu neden oluyor?',
  /** Error label for unexpected errors in the Array Input */
  'inputs.array.error.unexpected-error': 'Beklenmeyen Hata: {{error}}',
  /** Label for the array insert menu all items filter  */
  'inputs.array.insert-menu.filter.all-items': 'Tümü',
  /** Label for when the array insert menu search shows no items */
  'inputs.array.insert-menu.search.no-results': 'Öğe bulunamadı',
  /** Placeholder for the array insert menu search field */
  'inputs.array.insert-menu.search.placeholder': 'Ara',
  /** Tooltip for the array insert menu grid view toggle */
  'inputs.array.insert-menu.toggle-grid-view.tooltip': 'Izgara görünümünü değiştir',
  /** Tooltip for the array insert menu list view toggle */
  'inputs.array.insert-menu.toggle-list-view.tooltip': 'Liste görünümünü değiştir',
  /** Label for when the array input doesn't have any items */
  'inputs.array.no-items-label': 'Öğe yok',
  /** Label for read only array fields */
  'inputs.array.read-only-label': 'Bu alan salt okunurdur',
  /** Label for when the array input is resolving the initial value for the item */
  'inputs.array.resolving-initial-value': 'Başlangıç değeri çözümleniyor…',
  /** Tooltip content when boolean input is disabled */
  'inputs.boolean.disabled': 'Devre Dışı',
  /** Warning label when selected datetime is in the past */
  'inputs.dateTime.past-date-warning': 'Gelecekte bir tarih seçin.',
  /** Placeholder value for datetime input */
  'inputs.datetime.placeholder': 'örn. {{example}}',
  /** Acessibility label for button to open file options menu */
  'inputs.file.actions-menu.file-options.aria-label': 'Dosya seçenekleri menüsünü aç',
  /** Unknown member kind: `{{kind}}` */
  'inputs.file.error.unknown-member-kind': 'Bilinmeyen üye türü: {{kind}}',
  /** The value of this field is not a valid file. Resetting this field will let you choose a new file. */
  'inputs.file.invalid-file-warning.description':
    'Bu alanın değeri geçerli bir dosya değil. Bu alanı sıfırlamak yeni bir dosya seçmenize olanak tanır.',
  /** Reset value */
  'inputs.file.invalid-file-warning.reset-button.text': 'Değeri sıfırla',
  /** Invalid file value */
  'inputs.file.invalid-file-warning.title': 'Geçersiz dosya değeri',
  /** The upload could not be completed at this time. */
  'inputs.file.upload-failed.description': 'Yükleme şu anda tamamlanamadı.',
  /** Upload failed */
  'inputs.file.upload-failed.title': 'Yükleme başarısız',
  /** Private access policy badge label */
  'inputs.files.common.access-policy.private.label': 'Özel varlık',
  /** Private access policy badge tooltip */
  'inputs.files.common.access-policy.private.tooltip':
    "CDN erişimi yalnızca imzalı URL'ler ile sınırlıdır",
  /** Clear field */
  'inputs.files.common.actions-menu.clear-field.label': 'Alanı temizle',
  /** Copy URL */
  'inputs.files.common.actions-menu.copy-url.label': "URL'yi kopyala",
  /** Download */
  'inputs.files.common.actions-menu.download.label': 'İndir',
  /** The URL is copied to the clipboard */
  'inputs.files.common.actions-menu.notification.url-copied': 'URL panoya kopyalandı',
  /** Open in source */
  'inputs.files.common.actions-menu.open-in-source.label': '{{sourceName}} içinde aç',
  /** Replace */
  'inputs.files.common.actions-menu.replace.label': 'Değiştir',
  /** Upload */
  'inputs.files.common.actions-menu.upload.label': 'Yükle',
  /** Drop to upload */
  'inputs.files.common.drop-message.drop-to-upload': 'Yüklemek için bırak',
  /** Drop to upload `{{count}}` file */
  'inputs.files.common.drop-message.drop-to-upload-multi_one':
    '{{count}} dosyayı yüklemek için bırak',
  /** Drop to upload `{{count}}` files */
  'inputs.files.common.drop-message.drop-to-upload-multi_other':
    '{{count}} dosyayı yüklemek için bırak',
  /** Can't upload this file here */
  'inputs.files.common.drop-message.drop-to-upload.no-accepted-file-message_one':
    'Bu dosya buraya yüklenemez',
  /** Can't upload any of these files here */
  'inputs.files.common.drop-message.drop-to-upload.no-accepted-file-message_other':
    'Bu dosyaların hiçbiri buraya yüklenemez',
  /** `{{count}}` file can't be uploaded here */
  'inputs.files.common.drop-message.drop-to-upload.rejected-file-message_one':
    '{{count}} dosya buraya yüklenemez',
  /** `{{count}}` files can't be uploaded here */
  'inputs.files.common.drop-message.drop-to-upload.rejected-file-message_other':
    '{{count}} dosya buraya yüklenemez',
  /** Cannot upload `{{count}}` files */
  'inputs.files.common.placeholder.cannot-upload-some-files_one': 'Dosya yüklenemiyor',
  'inputs.files.common.placeholder.cannot-upload-some-files_other': '{{count}} dosya yüklenemiyor',
  /** Drag or paste type here */
  'inputs.files.common.placeholder.drag-or-paste-to-upload_file':
    'Dosyayı buraya sürükleyin veya yapıştırın',
  /** Drag or paste image here */
  'inputs.files.common.placeholder.drag-or-paste-to-upload_image':
    'Resmi buraya sürükleyin veya yapıştırın',
  /** Drop to upload file */
  'inputs.files.common.placeholder.drop-to-upload_file': 'Yüklemek için dosyayı bırakın',
  /** Drop to upload image */
  'inputs.files.common.placeholder.drop-to-upload_image': 'Yüklemek için resmi bırakın',
  /** Read only */
  'inputs.files.common.placeholder.read-only': 'Salt okunur',
  /** Select asset source destination for files to upload */
  'inputs.files.common.placeholder.select-asset-source-upload-destination':
    'Dosyaları şuraya yükleyin:',
  /** Can't upload files here */
  'inputs.files.common.placeholder.upload-not-supported': 'Dosyalar buraya yüklenemez',
  /** Clear upload */
  'inputs.files.common.stale-upload-warning.clear': 'Yüklemeyi temizle',
  /** An upload has made no progress for at least `{{staleThresholdMinutes}}` minutes and likely got interrupted. You can safely clear the incomplete upload and try uploading again. */
  'inputs.files.common.stale-upload-warning.description':
    'Bir yükleme en az {{staleThresholdMinutes}} dakika boyunca ilerleme kaydetmedi ve muhtemelen kesildi. Eksik yüklemeyi güvenle temizleyebilir ve tekrar yüklemeyi deneyebilirsiniz.',
  /** Incomplete upload */
  'inputs.files.common.stale-upload-warning.title': 'Eksik yükleme',
  /** Select file */
  'inputs.files.select-dialog.title': '"{{targetTitle}}" için dosya seçin',
  /** Tooltip text for action to crop image */
  'inputs.image.actions-menu.crop-image-tooltip': 'Resmi kırp',
  /** Accessibility label for button to open image edit dialog */
  'inputs.image.actions-menu.edit-details.aria-label': 'Resim düzenleme diyalogunu aç',
  /** Accessibility label for button to open image options menu */
  'inputs.image.actions-menu.options.aria-label': 'Resim seçenekleri menüsünü aç',
  /** Cannot upload this file here */
  'inputs.image.drag-overlay.cannot-upload-here': 'Bu dosya buraya yüklenemez',
  /** Drop image to upload */
  'inputs.image.drag-overlay.drop-to-upload-image': 'Yüklemek için resmi bırakın',
  /** This field is read only */
  'inputs.image.drag-overlay.this-field-is-read-only': 'Bu alan salt okunurdur',
  /** Image could not be loaded due to possible access restrictions */
  'inputs.image.error.possible-access-restriction':
    'Resim yüklenemedi. Bu, erişim kısıtlamalarından kaynaklanıyor olabilir.',
  /** Unknown member kind: `{{kind}}` */
  'inputs.image.error.unknown-member-kind': 'Bilinmeyen üye türü: {{kind}}',
  /** Edit hotspot and crop */
  'inputs.image.hotspot-dialog.title': 'Odak noktasını ve kırpma alanını düzenle',
  /** The value of this field is not a valid image. Resetting this field will let you choose a new image. */
  'inputs.image.invalid-image-warning.description':
    'Bu alanın değeri geçerli bir resim değil. Bu alanı sıfırlamak yeni bir resim seçmenize olanak tanır.',
  /** Reset value */
  'inputs.image.invalid-image-warning.reset-button.text': 'Değeri sıfırla',
  /** Invalid image value */
  'inputs.image.invalid-image-warning.title': 'Geçersiz resim değeri',
  /** Preview of uploaded image */
  'inputs.image.preview-uploaded-image': 'Yüklenen resmin önizlemesi',
  /** Select image */
  'inputs.image.select-dialog.title': '"{{targetTitle}}" için görsel seçin',
  /** The upload could not be completed at this time. */
  'inputs.image.upload-error.description': 'Yükleme şu anda tamamlanamadı.',
  /** Upload failed */
  'inputs.image.upload-error.title': 'Yükleme başarısız',
  /** Adjust the rectangle to crop image. Adjust the circle to specify the area that should always be visible. */
  'inputs.imagetool.description':
    'Dikdörtgeni resmi kırpmak için ayarlayın. Daima görünür olması gereken alanı belirtmek için daireyi ayarlayın.',
  /** Error: `{{errorMessage}}` */
  'inputs.imagetool.load-error': 'Hata: {{errorMessage}}',
  /** Hotspot & Crop */
  'inputs.imagetool.title': 'Hotspot & Crop',
  /** Warnings displayed to developers when using the crop/hotspot tool on vector images, notifying them that crops/hotspot are not respected when serving the image in vector format. For the crop/hotspot to apply, images must be served in a raster format such as JPG or PNG, by appending eg `fm=jpg` to the image url, or calling `format('jpg')` if using `@sanity/image-url` */
  'inputs.imagetool.vector-warning.developer-info':
    "Asset Pipeline, vektör formatları için hotspot ve crop desteklememektedir. Hotspot & crop'ı etkinleştirmek için, bu resmi desteklenen raster formatlarından birine çıktı olarak verin. Örneğin: <ImageUrlDocumentationLink>resim URL'sine</ImageUrlDocumentationLink> <code>fm=jpg</code> ekleyin veya <ImageUrlPackageDocumentationLink>@sanity/image-url</ImageUrlPackageDocumentationLink> ile <code>.format('png')</code> çağrısı yapın.",
  /** See developer info */
  'inputs.imagetool.vector-warning.expand-developer-info': 'Geliştirici bilgisini görüntüleyin',
  /** Gotcha: Serving vector images with hotspot and crop from the Sanity Image API */
  'inputs.imagetool.vector-warning.title':
    'Uyarı: Hotspot ve crop, bu resim sunulduğu yerde uygulanmayabilir.',
  /** Convert to `{{targetType}}` */
  'inputs.invalid-value.convert-button.text': '<code>{{targetType}}</code> dönüştür',
  /** The current value (<code>`{{actualType}}`</code>) */
  'inputs.invalid-value.current-type': 'Mevcut değer (<code>{{actualType}}</code>)',
  /** The property value is stored as a value type that does not match the expected type. */
  'inputs.invalid-value.description':
    'Özellik değeri, beklenen değer türüyle eşleşmeyen bir değer türü olarak saklanır.',
  /** The value of this property must be of type <code>`{{validType}}`</code> according to the schema. */
  'inputs.invalid-value.details.description':
    'Bu özelliğin değeri, şemaya göre <code>{{validType}}</code> türünde olmalıdır.',
  /** Only the following types are valid here according to schema: */
  'inputs.invalid-value.details.multi-type-description':
    'Şemaya göre burada yalnızca aşağıdaki türler geçerlidir:',
  /** Mismatching value types typically occur when the schema has recently been changed. */
  'inputs.invalid-value.details.possible-reason':
    'Uyuşmayan değer türleri genellikle şema yakın zamanda değiştirildiğinde ortaya çıkar.',
  /** Developer info */
  'inputs.invalid-value.details.title': 'Geliştirici bilgisi',
  /** -- Invalid Value Input -- */
  /** Reset value */
  'inputs.invalid-value.reset-button.text': 'Değeri sıfırla',
  /** Invalid property value */
  'inputs.invalid-value.title': 'Geçersiz özellik değeri',
  /** Title for the "All fields" field group */
  'inputs.object.field-group-tabs.all-fields-title': 'Tüm alanlar',
  /** Aria label for the "Field groups" select control on smaller screens */
  'inputs.object.field-group-tabs.aria-label': 'Alan grupları',
  /** Text shown in field group select for a group with error validation */
  'inputs.object.field-group-tabs.validation-error': 'hata',
  /** Text shown in field group select for a group with info validation */
  'inputs.object.field-group-tabs.validation-info': 'bilgi',
  /** Text shown in field group select for a group with warning validation */
  'inputs.object.field-group-tabs.validation-warning': 'uyarı',
  /** Read-only field description */
  'inputs.object.unknown-fields.read-only.description':
    'Bu alan, belgenin şemasına göre <strong>sadece okunabilir</strong> ve kaldırılamaz. Stüdyoda bunu kaldırabilmek istiyorsanız, şemadaki kapsayıcı türden <code>readOnly</code> alanını kaldırdığınızdan emin olun.',
  /** Fallback description shown when the unknown reference preview cannot be loaded */
  'inputs.object.unknown-fields.reference.preview.unavailable':
    '"{{documentId}}" referansı için önizleme yüklenemiyor.',
  /** Remove field */
  'inputs.object.unknown-fields.remove-field-button.text': 'Alanı kaldır',
  /** Encountered `{{count}}` fields that are not defined in the schema. */
  'inputs.object.unknown-fields.warning.description_one':
    'Şemada tanımlanmamış bir alanla karşılaşıldı.',
  'inputs.object.unknown-fields.warning.description_other':
    'Şemada tanımlanmamış {{count}} alanla karşılaşıldı.',
  /** Detailed description of unknown field warning */
  'inputs.object.unknown-fields.warning.details.description_one':
    'Bu alan şemada tanımlanmamış, bu da alan tanımının kaldırılmış olabileceği veya bir başkasının kendi yerel projelerine ekleyip henüz değişiklikleri yayınlamamış olabileceği anlamına gelebilir.',
  'inputs.object.unknown-fields.warning.details.description_other':
    'Bu alanlar belgenin şemasında tanımlanmamış, bu da alan tanımlarının kaldırılmış olabileceği veya bir başkasının kendi yerel projelerine ekleyip henüz değişiklikleri yayınlamamış olabileceği anlamına gelebilir.',
  /** Developer info */
  'inputs.object.unknown-fields.warning.details.title': 'Geliştirici bilgisi',
  /** Unknown field found */
  'inputs.object.unknown-fields.warning.title_one': 'Bilinmeyen alan bulundu',
  'inputs.object.unknown-fields.warning.title_other': 'Bilinmeyen alanlar bulundu',
  /** Collapse the editor to save screen space  */
  'inputs.portable-text.action.collapse-editor': 'Editörü daraltarak ekran alanından tasarruf edin',
  /** Aria label for action to edit an existing annotation */
  'inputs.portable-text.action.edit-annotation-aria-label': 'Notu düzenle',
  /** Expand the editor to give more editing space */
  'inputs.portable-text.action.expand-editor': 'Editörü Genişlet',
  /** Label label for action to insert a block of a given type (`{{typeName}}`) */
  'inputs.portable-text.action.insert-block': '{{typeName}} Ekle',
  /** Accessibility label for action to insert a block of a given type (`{{typeName}}`) */
  'inputs.portable-text.action.insert-block-aria-label': '{{typeName}} (blok) Ekle',
  /** Label for action to insert an inline object of a given type (`{{typeName}}`) */
  'inputs.portable-text.action.insert-inline-object': '{{typeName}} Ekle',
  /** Accessibility label for action to insert an inline object of a given type (`{{typeName}}`) */
  'inputs.portable-text.action.insert-inline-object-aria-label': '{{typeName}} (satır içi) Ekle',
  /** Aria label for action to remove an annotation */
  'inputs.portable-text.action.remove-annotation-aria-label': 'Notu kaldır',
  /** Label for activate on focus with context of click and not focused */
  'inputs.portable-text.activate-on-focus-message_click': 'Etkinleştirmek için tıklayın',
  /** Label for activate on focus with context of click and focused */
  'inputs.portable-text.activate-on-focus-message_click-focused':
    'Etkinleştirmek için tıklayın veya boşluk tuşuna basın',
  /** Label for activate on focus with context of tap and not focused */
  'inputs.portable-text.activate-on-focus-message_tap': 'Etkinleştirmek için dokunun',
  /** Aria label for the annotation object */
  'inputs.portable-text.annotation-aria-label': 'Not nesnesi',
  /** Title for dialog that allows editing an annotation */
  'inputs.portable-text.annotation-editor.title': '{{schemaType}} Düzenle',
  /** Title of the default "link" annotation */
  'inputs.portable-text.annotation.link': 'Bağlantı',
  /** Aria label for the block object */
  'inputs.portable-text.block.aria-label': 'Blok nesnesi',
  /** Label for action to edit a block item, in the case where it is editable */
  'inputs.portable-text.block.edit': 'Düzenle',
  /** Accessibility label for the button that opens the actions menu on blocks */
  'inputs.portable-text.block.open-menu-aria-label': 'Menüyü Aç',
  /** Label for action to open a reference, in the case of block-level reference types */
  'inputs.portable-text.block.open-reference': 'Referansı Aç',
  /** Label for action to remove a block item */
  'inputs.portable-text.block.remove': 'Kaldır',
  /** Label for action to view a block item, in the case where it is read-only and thus cannot be edited */
  'inputs.portable-text.block.view': 'Görüntüle',
  /** Title of the "code" decorator */
  'inputs.portable-text.decorator.code': 'Kod',
  /** Title of the "em" (emphasis) decorator */
  'inputs.portable-text.decorator.emphasis': 'İtalik',
  /** Title of the "strike-through" decorator */
  'inputs.portable-text.decorator.strike-through': 'Üstü Çizili',
  /** Title of the "strong" decorator */
  'inputs.portable-text.decorator.strong': 'Kalın',
  /** Title of the "underline" decorator */
  'inputs.portable-text.decorator.underline': 'Altı Çizili',
  /** Placeholder text for when the editor is empty */
  'inputs.portable-text.empty-placeholder': 'Boş',
  /** Aria label for the block object */
  'inputs.portable-text.inline-block.aria-label': 'Satır içi nesne',
  /** Label for action to edit an inline object item */
  'inputs.portable-text.inline-object.edit': 'Nesneyi Düzenle',
  /** Aria label for icon for action to edit an inline object item */
  'inputs.portable-text.inline-object.edit-aria-label': 'Nesneyi düzenle',
  /** Label for action to remove an inline object item */
  'inputs.portable-text.inline-object.remove': 'Nesneyi Kaldır',
  /** Aria label for icon for action to remove an inline object item */
  'inputs.portable-text.inline-object.remove-aria-label': 'Nesneyi kaldır',
  /** Disclaimer text shown on invalid Portable Text value, when an action is available to unblock the user, but it is not guaranteed to be safe */
  'inputs.portable-text.invalid-value.action-disclaimer':
    'NOT: Yukarıdaki işlemi gerçekleştirmek genellikle güvenlidir, ancak şüpheniz varsa stüdyonuzu yapılandıran kişilerle iletişime geçin.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` has a child with key `{{childKey}}` of type `{{childType}}` which is not allowed by the schema definition */
  'inputs.portable-text.invalid-value.disallowed-child-type.action': 'Nesneyi kaldır',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` has a child with key `{{childKey}}` of type `{{childType}}` which is not allowed by the schema definition */
  'inputs.portable-text.invalid-value.disallowed-child-type.description':
    '<code>{{key}}</code> anahtarlı bloğun <code>{{childType}}</code> tipindeki <code>{{childKey}}</code> anahtarlı çocuğu, şema tanımına göre izin verilmeyen bir türde.',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` has a type (`{{typeName}}`) that is not an allowed block type for this field */
  'inputs.portable-text.invalid-value.disallowed-type.action': 'Bloğu kaldır',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` has a type (`{{typeName}}`) that is not an allowed block type for this field */
  'inputs.portable-text.invalid-value.disallowed-type.description':
    '<code>{{key}}</code> anahtarlı blok <code>{{typeName}}</code> tipinde, bu da şema tarafından bu alan için izin verilen bir blok türü değil.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` contains no children */
  'inputs.portable-text.invalid-value.empty-children.action': 'Boş metin aralığı ekle',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` contains no children */
  'inputs.portable-text.invalid-value.empty-children.description':
    '<code>{{key}}</code> anahtarlı metin bloğunun hiç metin aralığı yok.',
  /** Label for the button to ignore invalid values in the Portable Text editor */
  'inputs.portable-text.invalid-value.ignore-button.text': 'Yoksay',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` has a `_type` property that is set to `block`, but the block type defined in schema has a different name (`{{expectedTypeName}}`) */
  'inputs.portable-text.invalid-value.incorrect-block-type.action':
    '<code>{{expectedTypeName}}</code> tipini kullan',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` has a `_type` property that is set to `block`, but the block type defined in schema has a different name (`{{expectedTypeName}}`) */
  'inputs.portable-text.invalid-value.incorrect-block-type.description':
    '<code>{{key}}</code> anahtarlı blok geçersiz bir tip adına sahip. Şemaya göre, <code>{{expectedTypeName}}</code> olmalıdır.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` has a span with key `{{childKey}}` that has a missing or invalid `text` property */
  'inputs.portable-text.invalid-value.invalid-span-text.action': 'Boş metin değeri ayarla',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` has a span with key `{{childKey}}` that has a missing or invalid `text` property */
  'inputs.portable-text.invalid-value.invalid-span-text.description':
    '<code>{{key}}</code> anahtarlı bloğun <code>{{childKey}}</code> anahtarlı aralığının eksik veya geçersiz bir <code>text</code> özelliği var.',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` is missing a `_type` property, but seems to be a block of type `{{expectedTypeName}}` */
  'inputs.portable-text.invalid-value.missing-block-type.action':
    '<code>{{expectedTypeName}}</code> tipini kullan',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` is missing a `_type` property, but seems to be a block of type `{{expectedTypeName}}` */
  'inputs.portable-text.invalid-value.missing-block-type.description':
    '<code>{{key}}</code> anahtarlı blok bir tip adı eksik. Şemaya göre, <code>{{expectedTypeName}}</code> olmalıdır.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` has a child at `{{index}}` which is missing `_key` property */
  'inputs.portable-text.invalid-value.missing-child-key.action': 'Rastgele anahtar ata',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` has a child at `{{index}}` which is missing `_key` property */
  'inputs.portable-text.invalid-value.missing-child-key.description':
    '<code>{{key}}</code> anahtarlı bloğun <code>{{index}}</code> indeksindeki çocuğun <code>_key</code> özelliği eksik.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` has a child with key `{{childKey}}` which is missing a `_type` property */
  'inputs.portable-text.invalid-value.missing-child-type.action': 'Nesneyi kaldır',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` has a child with key `{{childKey}}` which is missing a `_type` property */
  'inputs.portable-text.invalid-value.missing-child-type.description':
    '<code>{{key}}</code> anahtarlı bloğun <code>{{childKey}}</code> anahtarlı çocuğu <code>_type</code> özelliği eksik.',
  /** Action presented when the Portable Text field value is invalid, when child at `{{index}}` is missing the required `_key` property */
  'inputs.portable-text.invalid-value.missing-key.action': 'Rastgele anahtar ata',
  /** Text explaining that the Portable Text field value is invalid, when child at `{{index}}` is missing the required `_key` property */
  'inputs.portable-text.invalid-value.missing-key.description':
    '<code>{{index}}</code> indeksindeki blok gerekli <code>_key</code> özelliği eksik.',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` has a missing or invalid `children` property */
  'inputs.portable-text.invalid-value.missing-or-invalid-children.action': 'Bloğu kaldır',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` has a missing or invalid `children` property */
  'inputs.portable-text.invalid-value.missing-or-invalid-children.description':
    '<code>{{key}}</code> anahtarlı metin bloğunun geçersiz veya eksik bir `children` özelliği var.',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` has a missing or invalid `markDefs` property */
  'inputs.portable-text.invalid-value.missing-or-invalid-markdefs.action': 'Özellik ekle',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` has a missing or invalid `markDefs` property */
  'inputs.portable-text.invalid-value.missing-or-invalid-markdefs.description':
    '<code>{{key}}</code> anahtarlı metin bloğunun geçersiz veya eksik bir `markDefs` özelliği var.',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` is missing a `_type` property  */
  'inputs.portable-text.invalid-value.missing-type.action': 'Bloğu kaldır',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` is missing a `_type` property  */
  'inputs.portable-text.invalid-value.missing-type.description':
    '<code>{{key}}</code> anahtarlı blok bir tip adı eksik.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` contains a non-object child at index `{{index}}` */
  'inputs.portable-text.invalid-value.non-object-child.action': 'Öğeyi kaldır',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` contains a non-object child at index `{{index}}` */
  'inputs.portable-text.invalid-value.non-object-child.description':
    'Key <code>{{key}}</code> değerine sahip bloğun <code>{{index}}</code> indeksindeki çocuk bir nesne değil.',
  /** Action presented when the Portable Text field value is invalid, when the Portable Text field is not an array, or the array is empty */
  'inputs.portable-text.invalid-value.not-an-array.action': 'Değeri kaldır',
  /** Text explaining that the Portable Text field value is invalid, when the Portable Text field is not an array, or the array is empty */
  'inputs.portable-text.invalid-value.not-an-array.description':
    'Değer, Portable Text bloklarının bir dizisi veya tanımsız olmalıdır.',
  /** Action presented when the Portable Text field value is invalid, when child at `{{index}}` is not an object */
  'inputs.portable-text.invalid-value.not-an-object.action': 'Öğeyi kaldır',
  /** Text explaining that the Portable Text field value is invalid, when child at `{{index}}` is not an object */
  'inputs.portable-text.invalid-value.not-an-object.description':
    '<code>{{index}}</code> indeksindeki öğe bir nesne değil,.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` contains marks (`{{orphanedMarks}}`) that are not supported by the current schema */
  'inputs.portable-text.invalid-value.orphaned-marks.action': 'İzin verilmeyen işaretleri kaldır',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` contains marks (`{{orphanedMarks}}`) that are not supported by the current schema */
  'inputs.portable-text.invalid-value.orphaned-marks.description':
    'Key <code>{{key}}</code> değerine sahip metin bloğu, şemaya göre izin verilmeyen <code>({{orphanedMarks, list}})</code> işaretlerini içeriyor.',
  /** Title for the alert indicating that the Portable Text field has an invalid value */
  'inputs.portable-text.invalid-value.title': 'Geçersiz Portable Text değeri',
  /** Title of "bulleted" list type */
  'inputs.portable-text.list-type.bullet': 'Madde işaretli liste',
  /** Title of numbered list type */
  'inputs.portable-text.list-type.number': 'Numaralı liste',
  /** Title of the "h1" block style */
  'inputs.portable-text.style.h1': 'Başlık 1',
  /** Title of the "h2" block style */
  'inputs.portable-text.style.h2': 'Başlık 2',
  /** Title of the "h3" block style */
  'inputs.portable-text.style.h3': 'Başlık 3',
  /** Title of the "h4" block style */
  'inputs.portable-text.style.h4': 'Başlık 4',
  /** Title of the "h5" block style */
  'inputs.portable-text.style.h5': 'Başlık 5',
  /** Title of the "h6" block style */
  'inputs.portable-text.style.h6': 'Başlık 6',
  /** Title shown when multiple blocks of varying styles is selected */
  'inputs.portable-text.style.multiple': 'Çoklu',
  /** Title of fallback when no style is given for a block */
  'inputs.portable-text.style.none': 'Stil yok',
  /** Title of the "normal" block style */
  'inputs.portable-text.style.normal': 'Normal',
  /** Title of the "quote" block style */
  'inputs.portable-text.style.quote': 'Alıntı',
  /** Label for the table lane that appends a column */
  'inputs.portable-text.table.add-column': 'Sona sütun ekle',
  /** Label for the table lane that appends a row */
  'inputs.portable-text.table.add-row': 'Sona satır ekle',
  /** Aria label for a table column's drag/select handle */
  'inputs.portable-text.table.column-handle': 'Sütun tutamacı',
  /** Label for the trash chip that deletes the selected column */
  'inputs.portable-text.table.delete-column': 'Sütunu sil',
  /** Label for the trash chip that deletes the selected row */
  'inputs.portable-text.table.delete-row': 'Satırı sil',
  /** Label for the table menu item that deletes the table */
  'inputs.portable-text.table.delete-table': 'Tabloyu sil',
  /** Label for the table menu's header row toggle */
  'inputs.portable-text.table.header-row': 'Başlık satırı',
  /** Aria label for the dots that insert a row or column at a boundary */
  'inputs.portable-text.table.insert-here': 'Buraya ekle',
  /** Aria label for the table menu button */
  'inputs.portable-text.table.menu-aria-label': 'Tablo seçenekleri',
  /** Aria label for a table row's drag/select handle */
  'inputs.portable-text.table.row-handle': 'Satır tutamacı',
  /** Label for the table menu item that selects the whole table */
  'inputs.portable-text.table.select-table': 'Tabloyu seç',
  /** Tooltip on text whose annotation type is not defined in the schema */
  'inputs.portable-text.unknown-value.annotation': 'Şemada tanımlanmamış ek açıklama: {{name}}',
  /** Tooltip on a block whose list type is not defined in the schema */
  'inputs.portable-text.unknown-value.list-item': 'Şemada tanımlanmamış liste türü: {{name}}',
  /** Tooltip on text carrying a mark that is not defined in the schema */
  'inputs.portable-text.unknown-value.mark': 'Şemada tanımlanmamış işaret: {{name}}',
  /** Tooltip on a block whose style is not defined in the schema */
  'inputs.portable-text.unknown-value.style': 'Şemada tanımlanmamış stil: {{name}}',
  /** Label for action to clear the current value of the reference field */
  'inputs.reference.action.clear': 'Temizle',
  /** Label for action to copy the current item (used within arrays) */
  'inputs.reference.action.copy': 'Kopyala',
  /** Label for action to create a new document from the reference input */
  'inputs.reference.action.create-new-document': 'Yeni oluştur',
  /** Label for action to create a new document from the reference input, when there are multiple templates or document types to choose from */
  'inputs.reference.action.create-new-document-select': 'Yeni oluştur…',
  /** Label for action to duplicate the current item to a new item (used within arrays) */
  'inputs.reference.action.duplicate': 'Çoğalt',
  /** Label for action that opens the referenced document in a new tab */
  'inputs.reference.action.open-in-new-tab': 'Yeni sekmede aç',
  /** Label for action to remove the reference from an array */
  'inputs.reference.action.remove': 'Kaldır',
  /** Label for action to replace the current value of the field */
  'inputs.reference.action.replace': 'Değiştir',
  /** Label for action to cancel a previously initiated replace action  */
  'inputs.reference.action.replace-cancel': 'Değiştirmeyi iptal et',
  /** The cross-dataset reference field currently has a reference, but the feature has been disabled since it was created. This explains what can/cannot be done in its current state. */
  'inputs.reference.cross-dataset.feature-disabled-actions':
    'Bu alanın mevcut referansını temizleyebilirsiniz, ancak özellik devre dışı bırakıldığı sürece farklı bir belgeye değiştirilemez.',
  /** A cross-dataset reference field exists but the feature has been disabled. A <DocumentationLink> component is available. */
  'inputs.reference.cross-dataset.feature-disabled-description':
    'Bu özellik devre dışı bırakıldı. Nasıl etkinleştirileceğini <DocumentationLink>dokümantasyonda</DocumentationLink> okuyun.',
  /** Title for a warning telling the user that the current project does not have the "cross dataset references" feature */
  'inputs.reference.cross-dataset.feature-unavailable-title':
    'Kullanılamayan özellik: Çapraz veri seti referansı',
  /** The cross-dataset reference points to a document with an invalid type  */
  'inputs.reference.cross-dataset.invalid-type':
    'Referans gösterilen belge geçersiz türde ({{typeName}}) <JsonValue/>',
  /** The referenced document will open in a new tab (due to external studio) */
  'inputs.reference.document-opens-in-new-tab': 'Bu belge yeni bir sekmede açılır',
  /** Error title for when the document is unavailable (for any possible reason) */
  'inputs.reference.error.document-unavailable-title': 'Belge kullanılamıyor',
  /** Error title for when the referenced document failed to be loaded */
  'inputs.reference.error.failed-to-load-document-title': 'Referans gösterilen belge yüklenemedi',
  /** Error title for when the reference search returned a document that is not an allowed type for the field */
  'inputs.reference.error.invalid-search-result-type-title':
    'Arama, bu referans için geçerli olmayan bir tür döndürdü: "{{returnedType}}"',
  /** Error description for when the document referenced is not one of the types declared as allowed target types in schema */
  'inputs.reference.error.invalid-type-description':
    'Referans gösterilen belge (<code>{{documentId}}</code>) <code>{{actualType}}</code> türünde. Şemaya göre, referans gösterilen belgeler sadece <AllowedTypes /> türünde olabilir.',
  /** Error title for when the document referenced is not one of the types declared as allowed target types in schema */
  'inputs.reference.error.invalid-type-title': 'Geçersiz türde belge',
  /** Error description for when the user does not have permissions to read the referenced document */
  'inputs.reference.error.missing-read-permissions-description':
    'Referans gösterilen belgeye yetersiz izinler nedeniyle erişilemedi',
  /** Error title for when the user does not have permissions to read the referenced document */
  'inputs.reference.error.missing-read-permissions-title': 'Yetersiz izinler',
  /** Error description for when the current reference value points to a document that does not exist (on weak references) */
  'inputs.reference.error.nonexistent-document-description':
    'Referans gösterilen belge mevcut değil (ID: <code>{{documentId}}</code>). Referansı kaldırabilir veya başka bir belge ile değiştirebilirsiniz.',
  /** Error title for when the current reference value points to a document that does not exist (on weak references) */
  'inputs.reference.error.nonexistent-document-title': 'Bulunamadı',
  /** Label for button that clears the reference when it points to a document that does not exist (on weak references) */
  'inputs.reference.error.nonexistent-document.clear-button-label': 'Temizle',
  /** Error title for when the search for a reference failed. Note that the message sent by the backend may not be localized. */
  'inputs.reference.error.search-failed-title': 'Referans araması başarısız oldu',
  /** Label for when the GDR points to an invalid type  */
  'inputs.reference.global.invalid-type':
    'Referans gösterilen belge geçersiz bir türde ({{typeName}})',
  /** Alternative text for the image shown in cross-dataset reference input */
  'inputs.reference.image-preview-alt-text': 'Referans gösterilen belgenin resim önizlemesi',
  /** Description for alert shown when a reference in a live-edit document is marked as being weak, the referenced document exists, AND the reference is supposed to be have been strengthened on publish */
  'inputs.reference.incomplete-reference.finalize-action-description':
    '<strong>{{referencedDocument}}</strong> yayınlandı ve bu referansın şimdi tamamlanması gerekiyor.',
  /** Title for alert shown when a reference in a live-edit document is marked as being weak, the referenced document exists, AND the reference is supposed to be have been strengthened on publish */
  'inputs.reference.incomplete-reference.finalize-action-title': 'Referansı tamamla',
  /** Description for alert shown when a reference in a live-edit document points to a document that exists and has been published, but the reference is still marked as weak */
  'inputs.reference.incomplete-reference.strengthen-action-description':
    '<strong>{{referencedDocument}}</strong> yayınlandı ve bu referansın şimdi güçlü bir referansa dönüştürülmesi gerekiyor.',
  /** Title for alert shown when a reference in a live-edit document points to a document that exists and has been published, but the reference is still marked as weak */
  'inputs.reference.incomplete-reference.strengthen-action-title': 'Güçlü referansa dönüştür',
  /** Label for button that triggers the action that strengthen a reference */
  'inputs.reference.incomplete-reference.strengthen-button-label': 'Güçlü referansa dönüştür',
  /** Label for button that triggers a retry attempt for reference metadata  */
  'inputs.reference.metadata-error.retry-button-label': 'Yeniden Dene',
  /** Title for alert shown when reference metadata fails to be loaded */
  'inputs.reference.metadata-error.title': 'Referans metaverisi yüklenemedi',
  /** Message shown when no documents were found that matched the given search string */
  'inputs.reference.no-results-for-query':
    '<strong>“{{searchTerm}}”</strong> için sonuç bulunamadı',
  /** Text for tooltip showing when a document was edited, using relative time (eg "how long ago was it edited?") */
  'inputs.reference.preview.edited-at-time': '<RelativeTime/> tarihinde düzenlendi',
  /** Accessibility label for icon indicating that document does _not_ have any unpublished changes */
  'inputs.reference.preview.has-no-unpublished-changes-aria-label':
    'Yayınlanmamış düzenlemeler yok',
  /** Accessibility label for icon indicating that document has unpublished changes */
  'inputs.reference.preview.has-unpublished-changes-aria-label': 'Düzenlendi',
  /** Accessibility label for icon indicating that document does _not_ have a published version */
  'inputs.reference.preview.is-not-published-aria-label': 'Yayınlanmadı',
  /** Accessibility label for icon indicating that document has a published version */
  'inputs.reference.preview.is-published-aria-label': 'Yayınlandı',
  /** Text for tooltip indicating that a document has no unpublished edits */
  'inputs.reference.preview.no-unpublished-edits': 'Yayınlanmamış düzenlemeler yok',
  /** Text for tooltip indicating that a document has not yet been published */
  'inputs.reference.preview.not-published': 'Yayınlanmadı',
  /** Text for tooltip showing when a document was published, using relative time (eg "how long ago was it published?") */
  'inputs.reference.preview.published-at-time': '<RelativeTime/> tarihinde yayınlandı',
  /** The referenced document no longer exist and might have been deleted (for weak references) */
  'inputs.reference.referenced-document-does-not-exist':
    'Referans gösterilen belge artık mevcut değil ve silinmiş olabilir (belge ID: <code>{{documentId}}</code>).',
  /** The referenced document could not be displayed to the user because of insufficient permissions */
  'inputs.reference.referenced-document-insufficient-permissions':
    'Yetersiz izinler nedeniyle referans gösterilen belgeye erişilemedi',
  /** Label for when the reference input is resolving the initial value for an item */
  'inputs.reference.resolving-initial-value': 'İlk değer çözümleniyor…',
  /** Placeholder shown in a reference input with no current value */
  'inputs.reference.search-placeholder': 'Aramak için yazın',
  /** Explanation of the consequences of leaving the reference as strong instead of weak */
  'inputs.reference.strength-mismatch.is-strong-consquences':
    'Bu referansı kaldırmadan veya zayıf olarak dönüştürmeden referans belgesini silmek mümkün olmayacak.',
  /** Description for alert shown when a reference is supposed to be weak, but the actual value is strong */
  'inputs.reference.strength-mismatch.is-strong-description':
    'Bu referans <em>güçlü</em>, ancak mevcut şemaya göre <em>zayıf</em> olmalı.',
  /** Explanation of the consequences of leaving the reference as weak instead of strong */
  'inputs.reference.strength-mismatch.is-weak-consquences':
    'Bu, bu alanın var olmayan bir belgeye referans vermesine neden olacak şekilde, referans gösterilen belgenin bu referansı silmeden silinmesini mümkün kılar.',
  /** Description for alert shown when a reference is supposed to be strong, but the actual value is weak */
  'inputs.reference.strength-mismatch.is-weak-description':
    'Bu referans <em>zayıf</em>, ancak mevcut şemaya göre <em>güçlü</em> olmalı.',
  /** Label for button that triggers the action that strengthens a reference on strength mismatch */
  'inputs.reference.strength-mismatch.strengthen-button-label': 'Güçlü referansa dönüştür',
  /** Title for alert shown when a reference is supposed to be weak/strong, but the actual value is the opposite of what it is supposed to be */
  'inputs.reference.strength-mismatch.title': 'Referans gücü uyuşmazlığı',
  /** Label for button that triggers the action that weakens a reference on strength mismatch */
  'inputs.reference.strength-mismatch.weaken-button-label': 'Zayıf referansa dönüştür',
  /** Label for action to clear the current value of the select field */
  'inputs.select.action.clear': 'Temizle',
  /** Action message for generating the slug */
  'inputs.slug.action.generate': 'Oluştur',
  /** Loading message for when the input is actively generating a slug */
  'inputs.slug.action.generating': 'Oluşturuluyor…',
  /** Error message for when the source to generate a slug from is missing */
  'inputs.slug.error.missing-source':
    'Kaynak eksik. Şema üzerinde {{schemaType}} tipindeki kaynağı kontrol edin',
  /** Placeholder for an empty tag input */
  'inputs.tags.placeholder': "Etiket girin ve ENTER'a basın…",
  /** Placeholder for an empty tag input on touch devices */
  'inputs.tags.placeholder_touch': 'Etiket girin…',
  /** Convert to `{{targetType}}` */
  'inputs.untyped-value.convert-button.text': '<code>{{targetType}}</code> olarak dönüştür',
  /** Encountered an object value without a <code>_type</code> property. */
  'inputs.untyped-value.description':
    '<code>_type</code> özelliği olmayan bir nesne değeriyle karşılaşıldı.',
  /** Either remove the <code>name</code> property of the object declaration, or set <code>_type</code> property on items. */
  'inputs.untyped-value.details.description':
    'Nesne bildirimindeki <code>name</code> özelliğini kaldırın veya öğelerde <code>_type</code> özelliği ayarlayın.',
  /** Current value (<code>object</code>): */
  'inputs.untyped-value.details.json-dump-prefix': 'Mevcut değer (<code>object</code>):',
  /** The following types are valid here according to schema: */
  'inputs.untyped-value.details.multi-type-description': 'Şemaya göre burada geçerli olan tipler:',
  /** Developer info */
  'inputs.untyped-value.details.title': 'Geliştirici bilgisi',
  /** Property value missing <code>_type</code> */
  'inputs.untyped-value.title': '<code>_type</code> özelliği eksik olan özellik değeri',
  /** Unset value */
  'inputs.untyped-value.unset-item-button.text': 'Değeri kaldır',
  /** Select video */
  'inputs.video.select-dialog.title': '"{{targetTitle}}" için video seçin',

  /** The fallback explanation if no context is provided */
  'insufficient-permissions-message.not-authorized-explanation': 'Bu özelliğe erişim izniniz yok.',
  /** The explanation when unable to create any document at all */
  'insufficient-permissions-message.not-authorized-explanation_create-any-document':
    'Bir belge oluşturma izniniz yok.',
  /** The explanation when unable to create a particular document */
  'insufficient-permissions-message.not-authorized-explanation_create-document':
    'Bu belgeyi oluşturma izniniz yok.',
  /** The explanation when unable to create a particular type of document */
  'insufficient-permissions-message.not-authorized-explanation_create-document-type':
    'Bu türde bir belge oluşturma izniniz yok.',
  /** The explanation when unable to create a new reference in a document */
  'insufficient-permissions-message.not-authorized-explanation_create-new-reference':
    'Yeni bir referans oluşturma izniniz yok.',
  /** The explanation when unable to delete a particular document */
  'insufficient-permissions-message.not-authorized-explanation_delete-document':
    'Bu belgeyi silme izniniz yok.',
  /** The explanation when unable to delete a schedule on scheduled publishing */
  'insufficient-permissions-message.not-authorized-explanation_delete-schedules':
    'Zamanlamaları silme izniniz yok.',
  /** The explanation when unable to discard changes in a particular document */
  'insufficient-permissions-message.not-authorized-explanation_discard-changes':
    'Bu belgedeki değişiklikleri atma izniniz yok.',
  /** The explanation when unable to duplicate a particular document */
  'insufficient-permissions-message.not-authorized-explanation_duplicate-document':
    'Bu belgeyi çoğaltma izniniz yok.',
  /** The explanation when unable to edit a schedule on scheduled publishing */
  'insufficient-permissions-message.not-authorized-explanation_edit-schedules':
    'Zamanlamaları düzenleme izniniz yok.',
  /** The explanation when unable to execute a schedule on scheduled publishing */
  'insufficient-permissions-message.not-authorized-explanation_execute-schedules':
    'Zamanlamaları yürütme izniniz yok.',
  /** The explanation when unable to publish a particular document */
  'insufficient-permissions-message.not-authorized-explanation_publish-document':
    'Bu belgeyi yayınlama izniniz yok.',
  /** The explanation when unable to unpublish a particular document */
  'insufficient-permissions-message.not-authorized-explanation_unpublish-document':
    'Bu belgeyi yayından kaldırma izniniz yok.',
  /** Appears after the not-authorized message. Lists the current roles. */
  'insufficient-permissions-message.roles': 'Rolleriniz: <Roles/>',
  /** The title for the insufficient permissions message component */
  'insufficient-permissions-message.title': 'Yetersiz izinler',

  /** Body of the logged-out banner shown above the login form for an unknown reason */
  'login.logged-out.generic': 'Oturumunuz artık geçerli değil. Lütfen tekrar giriş yapın.',
  /** Body of the logged-out banner shown above the login form when the session expired */
  'login.logged-out.session-expired': 'Oturumunuzun süresi doldu. Lütfen tekrar giriş yapın.',
  /** Title of the banner shown above the login form after the studio logs the user out */
  'login.logged-out.title': 'Oturumunuz kapatıldı',
  /** Shown above the authorization server's reason when it refused the sign-in */
  'login.oauth.authorization-failed': 'Oturum açılamadı',
  /** Reference below the reason the sign-in was refused, with the OAuth error code the authorization server returned (eg `invalid_target`) */
  'login.oauth.error-code': 'Hata kodu: {{code}}',
  /** Shown in place of the authorization server's reason when it refused to sign in to the workspace's project (`invalid_target`) */
  'login.oauth.invalid-target-hint':
    'Bu hesabın bu projeye erişimi yok veya proje bu Studio üzerinden oturum açmaya izin vermiyor. Başka bir hesapla oturum açın ya da proje yöneticinizle iletişime geçin.',
  /** Button on the login screen of a Studio that signs in with OAuth */
  'login.oauth.sign-in': 'Sanity ile oturum aç',
  /** Shown above the reason when the Studio could not start signing in with OAuth */
  'login.oauth.sign-in-failed': 'Oturum açma başlatılamadı',
  /** Heading on the login screen of a Studio that signs in with OAuth */
  'login.oauth.title': 'Devam etmek için oturum açın',

  /** Unexpected error: `{{error}}` */
  'member-field-error.unexpected-error': 'Beklenmeyen hata: {{error}}',

  /** Message shown in the releases and variants menus when the filter matches nothing. `{{filter}}` is the query. */
  'navbar.filter.no-matches': '"{{filter}}" ile eşleşen bir sonuç yok',
  /** Default option label when no variant is selected. */
  'navbar.variant.default': 'Varsayılan',
  /** Placeholder for the variant filter input in the dropdown. */
  'navbar.variant.filter-placeholder': 'Hedef kitle bul',
  /** New audience option label for the menu item dropdown in the variants selection menu. */
  'navbar.variant.menu.new-audience': 'Yeni hedef kitle',
  /** View all option label for the menu item dropdown in the variants selection menu. */
  'navbar.variant.menu.view-all': 'Tümünü görüntüle',
  /** Tooltip for the link that opens an audience's page from the variants selection menu. */
  'navbar.variant.menu.view-variant': 'Hedef kitleyi görüntüle',
  /** Accessible label for the link that opens an audience's page from the variants selection menu. */
  'navbar.variant.menu.view-variant-aria-label': '{{title}} hedef kitlesini görüntüle',

  /** Text shown in warning when browser is using HTTP1 to communicate with the Sanity API */
  'network-check.slow-protocol-warning.description':
    'Tarayıcınız Sanity ile iletişim kurmak için modası geçmiş bir HTTP protokolü kullanıyor. Bu, önemli ölçüde düşük performansa neden olabilir.',
  /** Text for link that takes the user to the Sanity documentation to learn more about the HTTP1 issue */
  'network-check.slow-protocol-warning.learn-more-button.text': 'Daha fazla bilgi edinin',
  /** Tooltip for the link that takes the user to the Sanity documentation about the HTTP1 issue */
  'network-check.slow-protocol-warning.learn-more-button.tooltip':
    'Sanity belgelerini yeni sekmede açar',
  /** Text for link that takes the user to the Sanity documentation to learn more about the HTTP1 issue */
  'network-check.slow-protocol-warning.snooze-button.text': 'Bu oturum için tekrar gösterme',
  /** Title text for the warning dialog when browser is using HTTP1 to communicate with the Sanity API */
  'network-check.slow-protocol-warning.title': 'Frenlerinizi çekmişsiniz',

  /** Button label for "Create new document" button */
  'new-document.button': 'Oluştur',
  /**
   * Tooltip message displayed when hovering/activating the "Create new document" action,
   * when there are templates/types available for creation
   */
  'new-document.create-new-document-label': 'Yeni belge…',
  /** Placeholder for the "filter" input within the new document menu */
  'new-document.filter-placeholder': 'Filtre',
  /** Loading indicator text within the new document menu */
  'new-document.loading': 'Yükleniyor…',
  /** Accessibility label for the list displaying options in the new document menu */
  'new-document.new-document-aria-label': 'Yeni belge',
  /** Message for when there are no document type options in the new document menu */
  'new-document.no-document-types-found': 'Belge türü bulunamadı',
  /**
   * Tooltip message displayed when hovering/activating the "Create new document" action,
   * when there are no templates/types to create from
   */
  'new-document.no-document-types-label': 'Belge türü yok',
  /** Message for when no results are found for a specific search query in the new document menu */
  'new-document.no-results': '<strong>{{searchQuery}}</strong> için sonuç bulunamadı',
  /** Aria label for the button that opens the "Create new document" popover/dialog */
  'new-document.open-dialog-aria-label': 'Yeni belge oluştur',
  /** Title for "Create new document" dialog */
  'new-document.title': 'Yeni belge oluştur',

  /** @deprecated Label for button that will make the browser reload when users' studio version is out-of-date */
  'package-version.new-package-available.reload-button': 'Yeniden Yükle',
  /** @deprecated Title of the alert for studio users when packages in their studio are out-of-date */
  'package-version.new-package-available.title': 'Sanity Studio güncellendi',

  /** Accessible name and tooltip for the button that clears the selected global perspective */
  'perspective.action.clear': 'Seçimi temizle',

  /** Label for action to invite members to the current studio project */
  'presence.action.manage-members': 'Üyeleri yönet',
  /** Accessibility label for presence menu button */
  'presence.aria-label': 'Burada kim var',
  /** Message description for when no one else is currently present */
  'presence.no-one-else-description':
    'Projeye insanları davet edin ve çevrimiçi durumlarını görün.',
  /** Message title for when no one else is currently present */
  'presence.no-one-else-title': 'Başka kimse burada değil',
  /** Message for when a user is not in a document (displayed in the global presence menu) */
  'presence.not-in-a-document': 'Bir belgede değil',
  /** Tooltip content text for presence menu button */
  'presence.tooltip-content': 'Burada kim var',
  /** Tooltip text for document previews when one user is editing the document in a release */
  'presence.tooltip.one':
    '{{displayName}} şu anda bu belgeyi "{{releaseTitle}}" release\'inde düzenliyor',
  /** Tooltip text for document previews when one user is editing a published or draft document */
  'presence.tooltip.one-without-release': '{{displayName}} şu anda bu belgeyi düzenliyor',
  /** Tooltip text for document previews when multiple users are editing the document */
  'presence.tooltip.other': undefined, // '{{count}} people are editing this document right now'
  /** Release title used in the document preview presence tooltip when the release has no title */
  'presence.tooltip.untitled-release': 'Başlıksız',

  /** Fallback title shown when a preview does not provide a title */
  'preview.default.title-fallback': 'Başlıksız',
  /** Fallback preview value for types that have "no value" (eg null, undefined) */
  'preview.fallback.no-value': '(değer yok)',
  /** Alternative text for image being shown while image is being uploaded, in previews */
  'preview.image.file-is-being-uploaded.alt-text': 'Yüklenmekte olan resim',

  /** Compact relative time in the past, in days, eg "3 days ago" (singular) */
  'relative-time.compact.days-ago_one': '{{count}} gün önce',
  /** Compact relative time in the past, in days, eg "3 days ago" (plural) */
  'relative-time.compact.days-ago_other': '{{count}} gün önce',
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
  'relative-time.just-now': 'az önce',

  /** Action message to add document to new release */
  'release.action.add-to-new-release': 'Yayına ekle',
  /** Action message to add document to release */
  'release.action.add-to-release': 'Şuraya ekle: {{title}}',
  /** Tooltip message for document that is already added to release */
  'release.action.already-exists-in-release': 'Belge zaten sürümde mevcut',
  /** Action message for when document is already in release  */
  'release.action.already-in-release': 'Zaten şu sürümde: {{title}}',
  /** Action message for when you click to view all versions you can copy the current document to */
  'release.action.copy-to': 'Sürümü şuraya kopyala',
  /** Action message for creating new releases */
  'release.action.create-new': 'Yeni yayın',
  /** Description for toast when version creation failed */
  'release.action.create-version.failure': 'Sürüm oluşturma başarısız oldu',
  /** Action message for deleting a scheduled publish */
  'release.action.delete-schedule': 'Zamanlamayı Sil',
  /** Action message for when document is already in release  */
  'release.action.discard-version': 'Sürümü at',
  /** Description for toast when version discarding failed */
  'release.action.discard-version.failure': 'Sürüm atılamadı',
  /** Tooltip/label for the action that opens the release edit dialog on the detail page */
  'release.action.edit-details': 'Ayrıntıları düzenle',
  /** Action message for editing the schedule of a scheduled publish */
  'release.action.edit-schedule': 'Zamanlamayı Düzenle',
  /** Action message for when a new release is created off an existing version, draft or published document */
  'release.action.new-release': 'Yeni Yayın',
  /** Explanation provided when releases can't be created because the workspace release limit has been reached */
  'release.action.new-release.limit-reached': undefined, // 'This workspace is limited to {{count}} release'
  'release.action.new-release.limit-reached_other':
    'Bu çalışma alanı en fazla {{count}} sürümle sınırlıdır',
  /** Action message for pausing a scheduled draft so it can be edited */
  'release.action.pause-to-edit': 'Düzenlemek için duraklat',
  /** Tooltip message for not having permissions for creating new releases */
  'release.action.permission.error': 'Bu işlemi yapma izniniz yok',
  /** Action message for running a scheduled draft immediately */
  'release.action.publish-now': 'Şimdi Yayınla',
  /** Error message description for when a version is reverted from being unpublished */
  'release.action.revert-unpublish-version.failure.description':
    'Lütfen tekrar deneyin veya bağlantınızı kontrol edin. Belge, sürüm yayınlandığında yine de yayından kaldırılacak.',
  /** Error message title for when a version is reverted from being unpublished */
  'release.action.revert-unpublish-version.failure.title':
    'Sürümde yayından kaldırma ayarı geri alınamadı.',
  /** Action message description for when a version is reverted from being unpublished */
  'release.action.revert-unpublish-version.success.description':
    'Şimdi bu sürümü düzenleyebilirsiniz.',
  /** Action message title for when a version is reverted from being unpublished */
  'release.action.revert-unpublish-version.success.title':
    'Sürümde yayından kaldırma ayarı başarıyla geri alındı.',
  /** Action message for scheduling a paused draft */
  'release.action.schedule-publish': 'Yayını zamanla',
  /** Error message for when a version is set to be unpublished */
  'release.action.unpublish-version.failure':
    'Sürüm, yayınlandığında yayından kaldırılacak şekilde ayarlanamadı',
  /** Action message for when a version is set to be unpublished successfully */
  'release.action.unpublish-version.success':
    '<strong>{{title}}</strong>, sürüm yayınlandığında yayından kaldırılmak üzere başarıyla ayarlandı',
  /** Action message for when the view release is pressed */
  'release.action.view-release': 'Yayını görüntüle',
  /** Action message for when the view scheduled drafts is pressed */
  'release.action.view-scheduled-drafts': 'Zamanlanmış Taslakları Görüntüle',
  /** Label for banner when release is scheduled */
  'release.banner.scheduled-for-publishing-on': '{{date}} tarihinde yayımlanmak üzere zamanlandı',
  /** Label for button to show other variants in the document perspective list */
  'release.chip.button.other-variants_one': '+{{count}} varyant',
  /** Label for button to show other variants in the document perspective list */
  'release.chip.button.other-variants_other': '+{{count}} varyant',
  /** Label for button to show other versions in the document perspective list*/
  'release.chip.button.other-versions_one': '+{{count}} sürüm',
  /** Label for button to show other versions in the document perspective list */
  'release.chip.button.other-versions_other': '+{{count}} sürüm',
  /** Label for Draft chip in document header */
  'release.chip.draft': 'Taslak',
  /** Label for Draft chip in global header */
  'release.chip.global.drafts': 'Taslaklar',
  /** Label for Published chip in document header */
  'release.chip.published': 'Yayınlandı',
  /** Label for tooltip in chip when document is in an archived release */
  'release.chip.tooltip.archived': 'Bu sürüm arşivlenmiş ve düzenlenemez.',
  /** Label for tooltip in chip with the created date */
  'release.chip.tooltip.created-date': '{{date}} tarihinde oluşturuldu',
  /** Label for tooltip in draft chip when it's a live edit document */
  'release.chip.tooltip.draft-disabled.live-edit':
    'Bu belge canlı düzenleme modunda, taslaklar devre dışı bırakıldı',
  /** Label for tooltip in chip with the lasted edited date */
  'release.chip.tooltip.edited-date': '{{date}} tarihinde düzenlendi',
  /** Label for tooltip in chip when document is intended for a future release that hasn't been scheduled */
  'release.chip.tooltip.intended-for-date': '{{date}} için planlandı',
  /** Label for tooltip in chip when there is no recent draft edits */
  'release.chip.tooltip.no-edits': 'Düzenleme yok',
  /** Label for tooltip in chip when document isn't published */
  'release.chip.tooltip.not-published': 'Yayınlanmadı',
  'release.chip.tooltip.other-variants_one': 'Bir varyant',
  'release.chip.tooltip.other-variants_other': '{{count}} varyant',
  'release.chip.tooltip.other-versions_one': 'Yayınlardan bağımsız bir ek sürüm',
  'release.chip.tooltip.other-versions_other': 'Yayınlardan bağımsız {{count}} ek sürüm',
  /** Label for tooltip in chip with the published date */
  'release.chip.tooltip.published-date': '{{date}} tarihinde yayınlandı',
  /** Label for tooltip in chip when document is in a release that has been scheduled */
  'release.chip.tooltip.scheduled-for-date': '{{date}} için zamanlandı',
  /** Label for tooltip in scheduled chip without a known date */
  'release.chip.tooltip.unknown-date': 'Bilinmeyen tarih',
  /** Label for tooltip on deleted release */
  'release.deleted-tooltip': 'Bu sürüm silindi',
  /** Title for copying version to a new release dialog */
  'release.dialog.copy-to-release.title': 'Sürümü yeni bir sürüme kopyala',
  /** Title for action create a release */
  'release.dialog.create.confirm': 'Sürüm oluştur',
  /** Title for creating releases dialog */
  'release.dialog.create.title': 'Yeni sürüm',
  /** Body text when deleting scheduled draft and draft is already up to date */
  'release.dialog.delete-schedule-draft.body-already-current':
    'Bu zamanlanmış taslağı silmek istiyor musunuz? Taslağınız zaten güncel.',
  /** Body text when deleting scheduled draft and changes will be saved to draft */
  'release.dialog.delete-schedule-draft.body-will-save-to-draft':
    'Bu zamanlanmış taslağı silmek istiyor musunuz? Değişiklikleriniz taslağa kaydedilecek.',
  /** Body text when deleting scheduled draft with checkbox shown for user choice */
  'release.dialog.delete-schedule-draft.body-with-choice':
    'Bu zamanlanmış taslağı silmek istiyor musunuz?',
  /** Confirm button text for deleting a scheduled draft */
  'release.dialog.delete-schedule-draft.confirm': 'Evet, zamanlamayı sil',
  /** Checkbox label for copying scheduled draft to draft before deletion */
  'release.dialog.delete-schedule-draft.copy-checkbox':
    'Zamanlanmış değişikliklerimi kopyalayarak taslağımda sakla (önerilir)',
  /** Explanation text shown when scheduled draft has different changes than current draft */
  'release.dialog.delete-schedule-draft.different-changes-explanation':
    'Zamanlanmış taslağınızın mevcut taslağınızdan farklı değişiklikleri var.',
  /** Header for the dialog confirming deletion of a scheduled draft */
  'release.dialog.delete-schedule-draft.header': 'Zamanlanmış Taslağı Sil',
  /** Explanation text shown when the current draft could not be read */
  'release.dialog.delete-schedule-draft.unresolved-draft-explanation':
    'Mevcut taslağınız yüklenemedi. Zamanlanmış değişikliklerinizi kopyalamak taslağın üzerine yazacaktır.',
  /** Explanation text shown when the scheduled draft could not be read */
  'release.dialog.delete-schedule-draft.unresolved-scheduled-draft-explanation':
    'Zamanlanmış taslağınız yüklenemedi. Kopyalamak, taslağınızın üzerine yanlış içeriğin yazılmasına neden olabilir.',
  /** Body text for change schedule dialog */
  'release.dialog.edit-schedule.body': 'Zamanlanmış yayın için yeni bir tarih ve saat seçin.',
  /** Confirm button text for change schedule dialog */
  'release.dialog.edit-schedule.confirm': 'Zamanlamayı Güncelle',
  /** Header for change schedule dialog */
  'release.dialog.edit-schedule.header': 'Zamanlamayı Değiştir',
  /** Label for the save action in the edit release dialog */
  'release.dialog.edit.confirm': 'Kaydet',
  /** Field label for the release description in the edit release dialog */
  'release.dialog.edit.description-label': 'Açıklama',
  /** Title for the edit release dialog */
  'release.dialog.edit.title': "Release'i düzenle",
  /** Field label for the release title in the edit release dialog */
  'release.dialog.edit.title-label': 'Başlık',
  /** Body text for the dialog confirming running a scheduled draft immediately */
  'release.dialog.publish-scheduled-draft.body':
    'Bu zamanlanmış taslağı hemen yayınlamak istediğinizden emin misiniz?',
  /** Confirm button text for running a scheduled draft immediately */
  'release.dialog.publish-scheduled-draft.confirm': 'Evet, şimdi çalıştır',
  /** Header for the dialog confirming running a scheduled draft immediately */
  'release.dialog.publish-scheduled-draft.header': 'Taslağı Şimdi Yayınla',
  /** Label for description in tooltip to explain release types */
  'release.dialog.tooltip.description':
    'Bu yalnızca planlama, önizleme ve belgelerin çakışıp çakışmadığına dair ipuçları içindir. Burada bir zaman belirlemek sürümünüzü zamanlamaz. Tüm belgeler hazır olduğunda sürümü yine de çalıştırmanız veya zamanlamanız gerekir.',
  /** Label for noting that a release time is not final */
  'release.dialog.tooltip.note': 'Daha sonra her zaman değiştirebilirsiniz.',
  /** Title for tooltip to explain release time */
  'release.dialog.tooltip.title': 'Tahmini sürüm zamanı',
  /** The placeholder text when the release doesn't have a description */
  'release.form.placeholder-describe-release': 'Sürümü tanımlayın…',
  /** Tooltip for button to hide release visibility */
  'release.layer.hide': 'Sürümü gizle',
  /** Label for the release menu */
  'release.menu.label': 'Yayın Menüsü',
  /** Menu item label for scheduled drafts */
  'release.menu.scheduled-drafts': 'Zamanlanmış Taslakları Görüntüle',
  /** Menu item label for scheduled drafts, in the releases menu of a studio with the variants beta */
  'release.menu.scheduled-drafts-variants': undefined, // 'View scheduled drafts'
  /** Tooltip for the release menu */
  'release.menu.tooltip': 'Eylemler',
  /** Menu item label for viewing content releases */
  'release.menu.view-releases': 'İçerik Yayınlarını Görüntüle',
  /** Menu item label for viewing content releases, in the releases menu of a studio with the variants beta */
  'release.menu.view-releases-variants': undefined, // 'View content releases'
  /** Label above a release's title in the navbar perspective chip's tooltip */
  'release.navbar.chip-label.release': undefined, // 'Release'
  /** Label above "Drafts" or "Published" in the navbar perspective chip's tooltip */
  'release.navbar.chip-label.version': undefined, // 'Version'
  /** Label for draft perspective in navbar */
  'release.navbar.drafts': 'Taslaklar',
  /** Placeholder for the releases perspective filter. */
  'release.navbar.filter-placeholder': 'Bir sürüm veya release bulun',
  /** Placeholder for the perspective filter in a studio with content releases off, where the menu lists no releases. */
  'release.navbar.filter-placeholder-no-releases': undefined, // 'Search versions…'
  /** Placeholder for the releases perspective filter in a studio with the variants beta. */
  'release.navbar.filter-placeholder-variants': undefined, // 'Search versions and releases…'
  /** Accessible name for the chevron that opens the releases menu */
  'release.navbar.open-releases': "Release'leri aç",
  /** Label for published releases in navbar */
  'release.navbar.published': 'Yayınlandı',
  /** Tooltip for releases navigation in navbar */
  'release.navbar.tooltip': 'Zamanlamayı görüntüle',
  /** Accessible label for the link that opens a release's page from the global perspective menu */
  'release.navbar.view-release-aria-label': "{{title}} release'ini görüntüle",
  /** The placeholder text when the release doesn't have a title */
  'release.placeholder-untitled-release': 'Başlıksız sürüm',
  /** Description for warning that the published schedule time is in the past */
  'release.schedule-dialog.publish-date-in-past-warning':
    'Gelecek bir tarih ve saat için zamanlama yapın.',
  /** Label for date picker when scheduling a release */
  'release.schedule-dialog.select-publish-date-label': 'Yayınlanma Tarihi',
  /** The toast description that will be shown when the user has a release perspective which is now archived */
  'release.toast.archived-release.description': 'Bu sürümün sabitlemesi kaldırıldı',
  /** The toast title that will be shown when the user has a release perspective which is now archived */
  'release.toast.archived-release.title': "'{{title}}' sürümü arşivlendi",
  /** The toast title that will be shown the creating a release fails */
  'release.toast.create-release-error.title': 'Sürüm oluşturma başarısız oldu',
  /** Error toast for deleting a scheduled draft */
  'release.toast.delete-schedule-draft.error':
    'Zamanlanmış taslak belgesi <strong>{{title}}</strong> silinemedi: {{error}}',
  /** Success toast for deleting a scheduled draft */
  'release.toast.delete-schedule-draft.success':
    'Zamanlanmış taslak belgesi <strong>{{title}}</strong> silindi.',
  /** The toast title shown when saving edits to a release's details fails */
  'release.toast.edit-release-error.title': 'Release ayrıntıları kaydedilemedi',
  /** The toast title that will be shown when the user has a release perspective which is now deleted
   * @deprecated – no longer needed
   * */
  'release.toast.not-found-release.title': "'{{title}}' yayını bulunamadı",
  /** Error toast for pausing a scheduled draft */
  'release.toast.pause-scheduled-draft.error':
    'Zamanlanmış taslak belge <strong>{{title}}</strong> duraklatılamadı: {{error}}',
  /** Error toast for running a scheduled publish immediately */
  'release.toast.publish-scheduled-draft.error':
    'Zamanlanmış taslak belgesi <strong>{{title}}</strong> yayınlanamadı: {{error}}',
  /** Success toast for running a scheduled publish immediately */
  'release.toast.publish-scheduled-draft.success':
    'Zamanlanmış taslak belgesi <strong>{{title}}</strong> yayınlandı.',
  /** The toast description that will be shown when the user has a release perspective which is now published */
  'release.toast.published-release.description': 'Bu sürümün sabitlemesi kaldırıldı',
  /** The toast title that will be shown when the user has a release perspective which is now published */
  'release.toast.published-release.title': "'{{title}}' sürümü yayınlandı",
  /** The toast title shown when a link selects a release in a studio with content releases off. `{{name}}` is the release id from the link */
  'release.toast.releases-off-perspective.title':
    "Bu studio'da release'ler kapalı, bu nedenle bu bağlantı release olmadan açılıyor",
  /** Error toast for rescheduling a draft */
  'release.toast.reschedule-scheduled-draft.error':
    'Zamanlanmış taslak belgesi <strong>{{title}}</strong> için yeni bir zamanlama yapılamadı: {{error}}',
  /** Success toast for rescheduling a draft */
  'release.toast.reschedule-scheduled-draft.success':
    'Zamanlanmış taslak belgesi <strong>{{title}}</strong> için yeni bir zamanlama yapıldı.',
  /** Error toast for scheduling a paused draft */
  'release.toast.schedule-publish.error': 'Taslak zamanlanamadı: {{error}}',
  /** Success toast for scheduling a paused draft */
  'release.toast.schedule-publish.success': 'Taslak başarıyla zamanlandı',
  /** The toast title that will be shown when the user has a scheduled draft perspective which is now published */
  'release.toast.scheduled-draft-published.title': 'Zamanlanmış taslak yayınlandı',
  /** Label for when a version of a document has already been added to the release */
  'release.tooltip.already-added': 'Bu belgenin bir sürümü zaten eklenmiş',
  /** Label for when a release is scheduled / scheduling and a user can't add a document version to it */
  'release.tooltip.locked':
    'Bu yayın zamanlanmış. Daha fazla belge eklemek için zamanlamayı iptal edin.',
  /** Label for the release type 'as soon as possible' */
  'release.type.asap': 'En kısa sürede',
  /** Label for the release type 'at time', meaning it's a release with a scheduled date */
  'release.type.scheduled': 'Belirli bir zamanda',
  /** Label for the release type 'undecided' */
  'release.type.undecided': 'Belirsiz',
  /** Tooltip for the dropdown to show all versions of document */
  'release.version-list.tooltip': 'Tüm belge sürümlerini gör',

  /** Button text for contacting support in the releases misconfiguration dialog */
  'releases.upsell.misconfiguration.contact-support': 'Destek ile İletişime Geç',
  /** Header for the releases misconfiguration dialog */
  'releases.upsell.misconfiguration.header': 'İçerik yayınları yapılandırma sorunu',
  /** Message shown in the releases misconfiguration dialog */
  'releases.upsell.misconfiguration.message':
    'Projeniz için içerik yayınları etkinleştirilmiş, ancak yayın limitlerinizle ilgili bir yapılandırma sorunu görünüyor. İçerik yayınlarınızın doğru şekilde yapılandırılması için lütfen destek ile iletişime geçin.',

  /** Confirm button text for the schedule publish dialog */
  'schedule-publish-dialog.confirm': 'Zamanla',
  /** Description for the schedule publish dialog */
  'schedule-publish-dialog.description': 'Bu belgenin ne zaman yayınlanması gerektiğini seçin.',
  /** Header for the schedule publish dialog */
  'schedule-publish-dialog.header': 'Taslak yayını için zamanlama',

  /** Title for a scheduled draft release */
  'scheduled-drafts.release.title': 'Zamanlanmış yayın',

  /** Label for the dataset of the workspace whose schema failed to compile */
  'schema-errors.location.dataset': 'Dataset',
  /** Label for the project ID of the workspace whose schema failed to compile */
  'schema-errors.location.project-id': 'Proje kimliği',
  /** Label for the source within the workspace whose schema failed to compile
   * @deprecated no longer in use
   */
  'schema-errors.location.source': 'Kaynak',
  /** Title for the section naming the workspace whose schema failed to compile */
  'schema-errors.location.title': 'Hata konumu',
  /** Label for the workspace whose schema failed to compile */
  'schema-errors.location.workspace': 'Çalışma alanı',
  /** Title for the schema errors screen */
  'schema-errors.title': 'Şema hataları',

  /** Accessibility label to open search action when the search would go fullscreen (eg on narrower screens) */
  'search.action-open-aria-label': 'Aramayı aç',
  /** Action label for adding a search filter */
  'search.action.add-filter': 'Filtre ekle',
  /** Action label for clearing search filters */
  'search.action.clear-filters': 'Filtreleri temizle',
  /** Label for action to clear recent searches */
  'search.action.clear-recent-searches': 'Son aramaları temizle',
  /** Accessibility label for action to clear all currently applied document type filters */
  'search.action.clear-type-filters-aria-label': 'İşaretli filtreleri temizle',
  /** Label for action to clear all currently applied document type filters */
  'search.action.clear-type-filters-label': 'Temizle',
  /** Accessibility label for when the search is full screen (on narrow screens) and you want to close the search */
  'search.action.close-search-aria-label': 'Aramayı kapat',
  /** Accessibility label for filtering by document type */
  'search.action.filter-by-document-type-aria-label': 'Belge türüne göre filtrele',
  /** Accessibility action label for removing an already applied search filter */
  'search.action.remove-filter-aria-label': 'Filtreyi kaldır',
  /**
   * Text displayed when either no document type(s) have been selected, or we need a fallback,
   * eg "Search for all types".
   */
  'search.action.search-all-types': 'Tüm belgeleri ara',
  /**
   * Text displayed when we are able to determine one or more document types that will be used for
   * searching, and can fit within the space assigned by the design.
   */
  'search.action.search-specific-types': '{{types, list}} için arama yap',
  /**
   * Text displayed when we are able to determine one or more document types that will be used for
   * searching, but cannot list them all within the space assigned by the design, so we need an
   * additional "and X more" suffix. Allows using pluralization suffixes, eg `_one`, `_other` etc.
   */
  'search.action.search-specific-types-truncated': undefined, // 'Search for {{types, list}} +{{count}} more'
  /** Dialog title for action to select an asset of unknown type */
  'search.action.select-asset': 'Varlık seç',
  /** Dialog title for action to select a file asset */
  'search.action.select-asset_file': 'Dosya seç',
  /** Dialog title for action to select an image asset */
  'search.action.select-asset_image': 'Resim seç',
  /** Accessibility label for when the search is full screen (on narrow screens) and you want to hide filters */
  'search.action.toggle-filters-aria-label_hide': 'Filtreleri gizle',
  /** Accessibility label for when the search is full screen (on narrow screens) and you want to show filters */
  'search.action.toggle-filters-aria-label_show': 'Filtreleri göster',
  /** Label for when the search is full screen (on narrow screens) and you want to hide filters */
  'search.action.toggle-filters-label_hide': 'Filtreleri gizle',
  /** Label for when the search is full screen (on narrow screens) and you want to show filters */
  'search.action.toggle-filters-label_show': 'Filtreleri göster',
  /** Tooltip text for the global search button */
  'search.button.tooltip': 'Ara',
  /**
   * A list of provided types (use `list` formatter preferably).
   */
  'search.document-type-list': '{{types, list}}',
  /**
   * In the context of a list of document types - no filtering selection has been done,
   * thus the default is "all types".
   */
  'search.document-type-list-all-types': 'Tüm türler',
  /**
   * A list of provided types that has been truncated - more types are included but not displayed,
   * thus we need to indicate that there are more. Allows using pluralization suffixes,
   * eg `_one`, `_other` etc.
   */
  'search.document-type-list-truncated': undefined, // '{{types, list}} +{{count}} more'
  /** Accessibility label for list displaying the available document types */
  'search.document-types-aria-label': 'Belge türleri',
  /** Label for when no document types matching the filter are found */
  'search.document-types-no-matches-found': '{{filter}} için eşleşme bulunamadı',
  /** Description for error when a filter cannot be displayed, describes that you should check the schema */
  'search.error.display-filter-description':
    'Bu, şemanızda tanımlanan geçersiz seçenekleri gösterebilir.',
  /** Title for error when a filter cannot be displayed (mainly a developer-oriented error) */
  'search.error.display-filter-title': 'Bu filtre gösterilirken bir hata oluştu.',
  /** Description for error when no valid asset source is found, describes that you should check the the current studio config */
  'search.error.no-valid-asset-source-check-config-description':
    'Lütfen stüdyo yapılandırma dosyanızda etkinleştirildiğinden emin olun.',
  /** Description for error when no valid asset source is found, describes that only the default asset is supported */
  'search.error.no-valid-asset-source-only-default-description':
    'Şu anda yalnızca varsayılan varlık kaynağı desteklenmektedir.',
  /** Title for error when no valid asset sources found */
  'search.error.no-valid-asset-source-title': 'Geçerli varlık kaynakları bulunamadı.',
  /** Helpful description for when search returned an error that we are not able to describe in detail */
  'search.error.unspecified-error-help-description':
    'Lütfen tekrar deneyin veya bağlantınızı kontrol edin',
  /** Title label for when search returned an error that we are not able to describe in detail */
  'search.error.unspecified-error-title': 'Arama yapılırken bir şeyler ters gitti',
  /**
   * Label for "All fields", a label that appears above the list of available fields when filtering.
   * If one or more document type has been chosen as filter, this label is replaced with a group of
   * fields per selected document type
   */
  'search.filter-all-fields-header': 'Tüm alanlar',
  /** Label for the action of changing from one file to a different file in asset search filter */
  'search.filter-asset-change_file': 'Dosyayı değiştir',
  /** Label for the action of changing from one image to a different image in asset search filter */
  'search.filter-asset-change_image': 'Resmi değiştir',
  /** Label for the action of clearing the currently selected asset in an image/file filter */
  'search.filter-asset-clear': 'Temizle',
  /** Label for the action of selecting a file in asset search filter */
  'search.filter-asset-select_file': 'Dosya seç',
  /** Label for the action of selecting an image in asset search filter */
  'search.filter-asset-select_image': 'Resim seç',
  /** Label for boolean filter - false */
  'search.filter-boolean-false': 'Yanlış',
  /** Label for boolean filter - true */
  'search.filter-boolean-true': 'Doğru',
  /** Accessibility label for list that lets you filter fields by title, when adding a new filter in search */
  'search.filter-by-title-aria-label': 'Başlığa göre filtrele',
  /** Accessibility label for date filter input */
  'search.filter-date-aria-label': 'Tarih',
  /** Accessibility label for selecting end date on the date range search filter */
  'search.filter-date-range-end-date-aria-label': 'Bitiş tarihi',
  /** Accessibility label for selecting start date on the date range search filter */
  'search.filter-date-range-start-date-aria-label': 'Başlangıç tarihi',
  /**
   * Label for "Days"/"Months"/"Years" when selecting it as unit in "X days ago" search filter.
   * Capitalized, as it would be listed in a dropdown.
   */
  'search.filter-date-unit_days': 'Günler',
  'search.filter-date-unit_months': 'Aylar',
  'search.filter-date-unit_years': 'Yıllar',
  /** Accessibility label for selecting the unit (day/month/year) when adding "X days ago" search filter */
  'search.filter-date-unit-aria-label': 'Birim seç',
  /** Accessibility label for the input value (days/months/years) when adding "X days ago" search filter */
  'search.filter-date-value-aria-label': 'Birim değeri',
  /** Label for "field description" shown in tooltip when navigating list of possible fields to filter */
  'search.filter-field-tooltip-description': 'Alan açıklaması',
  /** Label for "field name" shown in tooltip when navigating list of possible fields to filter */
  'search.filter-field-tooltip-name': 'Alan adı',
  /** Label for "Used in document types", a list of the document types a field appears in. Shown in tooltip when navigating list of possible fields to filter */
  'search.filter-field-tooltip-used-in-document-types': 'Kullanıldığı döküman türleri',
  /** Label for when no fields/filters are found for the given term */
  'search.filter-no-matches-found': '{{filter}} için eşleşme bulunamadı',
  /** Placeholder value for maximum numeric value filter */
  'search.filter-number-max-value-placeholder': 'Maksimum değer',
  /** Placeholder value for minimum numeric value filter */
  'search.filter-number-min-value-placeholder': 'Minimum değer',
  /** Placeholder value for the number filter */
  'search.filter-number-value-placeholder': 'Değer',
  /** Placeholder for the "Filter" input, when narrowing possible fields/filters */
  'search.filter-placeholder': 'Filtre',
  /** Label for the action of clearing the currently selected document in a reference filter */
  'search.filter-reference-clear': 'Temizle',
  /**
   * Label for "shared fields", a label that appears above a list of fields that all filtered types
   * have in common, when adding a new filter. For instance, if "book" and "employee" both have a
   * "title" field, this field would be listed under "shared fields".
   * */
  'search.filter-shared-fields-header': 'Ortak alanlar',
  /** Placeholder value for the string filter */
  'search.filter-string-value-placeholder': 'Değer',
  /** Label/placeholder prompting user to select one of the predefined, allowed values for a string field */
  'search.filter-string-value-select-predefined-value': 'Seç...',
  /** Accessibility label for the "Filters" list, that is shown when using "Add filter" in search (singular) */
  'search.filters-aria-label_one': 'Filtre',
  /** Accessibility label for the "Filters" list, that is shown when using "Add filter" in search (plural) */
  'search.filters-aria-label_other': 'Filtreler',
  /** Label for instructions on how to use the search - displayed when no recent searches are available */
  'search.instructions': '<ControlsIcon/> kullanarak aramanızı rafine edin',
  /** Helpful description for when no search results are found */
  'search.no-results-help-description':
    'Başka bir anahtar kelime deneyin veya filtrelerinizi ayarlayın',
  /** Title label for when no search results are found */
  'search.no-results-title': 'Sonuç bulunamadı',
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
    '<Field/> <Operator>has</Operator> <Value>{{count}} öğe</Value>',
  'search.operator.array-count-equal.description_other':
    '<Field/> <Operator>has</Operator> <Value>{{count}} öğe</Value>',
  'search.operator.array-count-equal.name': 'miktar',
  'search.operator.array-count-gt.description_one':
    '<Field/> <Operator>has ></Operator> <Value>{{count}} öğe</Value>',
  'search.operator.array-count-gt.description_other':
    '<Field/> <Operator>has ></Operator> <Value>{{count}} öğe</Value>',
  'search.operator.array-count-gt.name': 'miktarı şundan büyük',
  'search.operator.array-count-gte.description_one':
    '<Field/> <Operator>has ≥</Operator> <Value>{{count}} öğe</Value>',
  'search.operator.array-count-gte.description_other':
    '<Field/> <Operator>has ≥</Operator> <Value>{{count}} öğe</Value>',
  'search.operator.array-count-gte.name': 'miktarı şuna eşit veya daha büyük',
  'search.operator.array-count-lt.description_one':
    '<Field/> <Operator>has <</Operator> <Value>{{count}} öğe</Value>',
  'search.operator.array-count-lt.description_other':
    '<Field/> <Operator>has <</Operator> <Value>{{count}} öğe</Value>',
  'search.operator.array-count-lt.name': 'miktarı şundan az',
  'search.operator.array-count-lte.description_one':
    '<Field/> <Operator>has ≤</Operator> <Value>{{count}} öğe</Value>',
  'search.operator.array-count-lte.description_other':
    '<Field/> <Operator>has ≤</Operator> <Value>{{count}} öğe</Value>',
  'search.operator.array-count-lte.name': 'miktarı şuna eşit veya daha az',
  'search.operator.array-count-not-equal.description_one':
    '<Field/> <Operator>does not have</Operator> <Value>{{count}} öğe</Value>',
  'search.operator.array-count-not-equal.description_other':
    '<Field/> <Operator>does not have</Operator> <Value>{{count}} öğe</Value>',
  'search.operator.array-count-not-equal.name': 'miktarı şu değil',
  /**
   * Array should have a count within the range of given filter values.
   * Gets passed `{{from}}` and `{{to}}` values.
   **/
  'search.operator.array-count-range.description':
    '<Field/> <Operator>has between</Operator> <Value>{{from}} → {{to}} öğe</Value>',
  'search.operator.array-count-range.name': 'miktarı şu aralıkta',
  'search.operator.array-list-includes.description':
    '<Field/> <Operator>includes</Operator> <Value>{{value}}</Value>',
  'search.operator.array-list-includes.name': 'içerir',
  'search.operator.array-list-not-includes.description':
    '<Field/> <Operator>does not include</Operator> <Value>{{value}}</Value>',
  'search.operator.array-list-not-includes.name': 'içermez',
  'search.operator.array-reference-includes.description':
    '<Field/> <Operator> içerir </Operator> <Value>{{value}}</Value>',
  'search.operator.array-reference-includes.name': 'içerir',
  'search.operator.array-reference-not-includes.description':
    '<Field/> <Operator> içermez </Operator> <Value>{{value}}</Value>',
  'search.operator.array-reference-not-includes.name': 'içermez',
  'search.operator.asset-file-equal.description':
    '<Field/> <Operator> şudur </Operator> <Value>{{value}}</Value>',
  'search.operator.asset-file-equal.name': 'şudur',
  'search.operator.asset-file-not-equal.description':
    '<Field/> <Operator> şu değildir </Operator> <Value>{{value}}</Value>',
  'search.operator.asset-file-not-equal.name': 'şu değildir',
  'search.operator.asset-image-equal.description':
    '<Field/> <Operator> şudur </Operator> <Value>{{value}}</Value>',
  'search.operator.asset-image-equal.name': 'şudur',
  'search.operator.asset-image-not-equal.description':
    '<Field/> <Operator> şu değildir </Operator> <Value>{{value}}</Value>',
  'search.operator.asset-image-not-equal.name': 'şu değildir',
  /**
   * Boolean value should be the given filter value (true/false).
   * Context passed is `true` and `false`, allowing for more specific translations:
   * - `search.operator.boolean-equal.description_true`
   * - `search.operator.boolean-equal.description_false`
   */
  'search.operator.boolean-equal.description':
    '<Field/> <Operator> şudur </Operator> <Value>{{value}}</Value>',
  'search.operator.boolean-equal.name': 'şudur',
  'search.operator.date-after.description':
    '<Field/> <Operator> sonrasıdır </Operator> <Value>{{value}}</Value>',
  'search.operator.date-after.name': 'sonrası',
  'search.operator.date-before.description':
    '<Field/> <Operator> öncesidir </Operator> <Value>{{value}}</Value>',
  'search.operator.date-before.name': 'öncesi',
  'search.operator.date-equal.description':
    '<Field/> <Operator> şudur </Operator> <Value>{{value}}</Value>',
  'search.operator.date-equal.name': 'şudur',
  'search.operator.date-last.description':
    '<Field/> <Operator> son içindedir </Operator> <Value>{{value}}</Value>',
  'search.operator.date-last.name': 'son',
  'search.operator.date-not-equal.description':
    '<Field/> <Operator> şu değildir </Operator> <Value>{{value}}</Value>',
  'search.operator.date-not-equal.name': 'şu değildir',
  'search.operator.date-range.description': '<Field/> <Operator> arasındadır </Operator> <Value/>',
  'search.operator.date-range.name': 'arasında',
  'search.operator.date-time-after.description':
    '<Field/> <Operator>sonra</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-after.name': 'sonra',
  'search.operator.date-time-before.description':
    '<Field/> <Operator>önce</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-before.name': 'önce',
  'search.operator.date-time-equal.description':
    '<Field/> <Operator>şu</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-equal.name': 'şu',
  'search.operator.date-time-last.description':
    '<Field/> <Operator>son</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-last.name': 'son',
  'search.operator.date-time-not-equal.description':
    '<Field/> <Operator>değil</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-not-equal.name': 'değil',
  'search.operator.date-time-range.description': '<Field/> <Operator>arasında</Operator> <Value/>',
  'search.operator.date-time-range.name': 'arasında',
  'search.operator.defined.description': '<Field/> <Operator>şu</Operator> <Value>dolu</Value>',
  'search.operator.defined.name': 'dolu',
  'search.operator.not-defined.description': '<Field/> <Operator>şu</Operator> <Value>boş</Value>',
  'search.operator.not-defined.name': 'boş',
  'search.operator.number-equal.description':
    '<Field/> <Operator>şu</Operator> <Value>{{value}}</Value>',
  'search.operator.number-equal.name': 'şu',
  'search.operator.number-gt.description':
    '<Field/> <Operator>></Operator> <Value>{{value}}</Value>',
  'search.operator.number-gt.name': 'büyük',
  'search.operator.number-gte.description':
    '<Field/> <Operator>≥</Operator> <Value>{{value}}</Value>',
  'search.operator.number-gte.name': 'büyük veya eşit',
  'search.operator.number-lt.description':
    '<Field/> <Operator><</Operator> <Value>{{value}}</Value>',
  'search.operator.number-lt.name': 'küçük',
  'search.operator.number-lte.description':
    '<Field/> <Operator>≤</Operator> <Value>{{value}}</Value>',
  'search.operator.number-lte.name': 'eşit veya daha küçük',
  'search.operator.number-not-equal.description':
    '<Field/> <Operator>değildir</Operator> <Value>{{value}}</Value>',
  'search.operator.number-not-equal.name': 'değildir',
  'search.operator.number-range.description':
    '<Field/> <Operator>arasında</Operator> <Value>{{from}} → {{to}}</Value>',
  'search.operator.number-range.name': 'arasında',
  'search.operator.portable-text-contains.description':
    '<Field/> <Operator>içerir</Operator> <Value>{{value}}</Value>',
  'search.operator.portable-text-contains.name': 'içerir',
  'search.operator.portable-text-equal.description':
    '<Field/> <Operator>şudur</Operator> <Value>{{value}}</Value>',
  'search.operator.portable-text-equal.name': 'şudur',
  'search.operator.portable-text-not-contains.description':
    '<Field/> <Operator>içermez</Operator> <Value>{{value}}</Value>',
  'search.operator.portable-text-not-contains.name': 'içermez',
  'search.operator.portable-text-not-equal.description':
    '<Field/> <Operator>değildir</Operator> <Value>{{value}}</Value>',
  'search.operator.portable-text-not-equal.name': 'değildir',
  'search.operator.reference-asset-file.description':
    '<Field/> <Operator>→</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-asset-file.name': 'dosya',
  'search.operator.reference-asset-image.description':
    '<Field/> <Operator>→</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-asset-image.name': 'resim',
  'search.operator.reference-document.description':
    '<Field/> <Operator>→</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-document.name': 'belge',
  'search.operator.reference-equal.description':
    '<Field/> <Operator>şudur</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-equal.name': 'şudur',
  'search.operator.reference-not-equal.description':
    '<Field/> <Operator>değildir</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-not-equal.name': 'değildir',
  'search.operator.slug-contains.description':
    '<Field/> <Operator>içerir</Operator> <Value>{{value}}</Value>',
  'search.operator.slug-contains.name': 'içerir',
  'search.operator.slug-equal.description':
    '<Field/> <Operator>şudur</Operator> <Value>{{value}}</Value>',
  'search.operator.slug-equal.name': 'şudur',
  'search.operator.slug-not-contains.description':
    '<Field/> <Operator>içermez</Operator> <Value>{{value}}</Value>',
  'search.operator.slug-not-contains.name': 'içermez',
  'search.operator.slug-not-equal.description':
    '<Field/> <Operator>şu değildir</Operator> <Value>{{value}}</Value>',
  'search.operator.slug-not-equal.name': 'şu değildir',
  'search.operator.string-contains.description':
    '<Field/> <Operator>içerir</Operator> <Value>{{value}}</Value>',
  'search.operator.string-contains.name': 'içerir',
  'search.operator.string-equal.description':
    '<Field/> <Operator>şudur</Operator> <Value>{{value}}</Value>',
  'search.operator.string-equal.name': 'şudur',
  'search.operator.string-list-equal.description':
    '<Field/> <Operator>şudur</Operator> <Value>{{value}}</Value>',
  'search.operator.string-list-equal.name': 'şudur',
  'search.operator.string-list-not-equal.description':
    '<Field/> <Operator>şu değildir</Operator> <Value>{{value}}</Value>',
  'search.operator.string-list-not-equal.name': 'şu değildir',
  'search.operator.string-not-contains.description':
    '<Field/> <Operator>içermez</Operator> <Value>{{value}}</Value>',
  'search.operator.string-not-contains.name': 'içermez',
  'search.operator.string-not-equal.description':
    '<Field/> <Operator>şu değildir</Operator> <Value>{{value}}</Value>',
  'search.operator.string-not-equal.name': 'şu değildir',
  /** Label for the "Best match" search ordering type */
  'search.ordering.best-match-label': 'En iyi eşleşme',
  /** Label for the "Created: Oldest first" search ordering type */
  'search.ordering.created-ascending-label': 'Oluşturulma: En eskiden başlayarak',
  /** Label for the "Created: Newest first" search ordering type */
  'search.ordering.created-descending-label': 'Oluşturulma: En yeniden başlayarak',
  /** Label for the "Updated: Oldest first" search ordering type */
  'search.ordering.updated-ascending-label': 'Güncellenme: En eskiden başlayarak',
  /** Label for the "Updated: Newest first" search ordering type */
  'search.ordering.updated-descending-label': 'Güncellenme: En yeniden başlayarak',
  /** Placeholder text for the global search input field */
  'search.placeholder': 'Ara',
  /** Accessibility label for the recent searches section, shown when no valid search terms has been given */
  'search.recent-searches-aria-label': 'Son aramalar',
  /** Label/heading shown for the recent searches section */
  'search.recent-searches-label': 'Son aramalar',
  /** Accessibility label for the search results section, shown when the user has typed valid terms */
  'search.search-results-aria-label': 'Arama sonuçları',

  /** Accessibility label for the navbar status button */
  'status-button.aria-label': 'Konfigürasyon durumu',

  'time-zone.action.search-for-timezone-placeholder': 'Bir şehir veya zaman dilimi arayın',
  'time-zone.action.select-local-time-zone': 'Yerel zaman dilimini seçin',
  'time-zone.dialog-info.content-releases':
    'Seçilen zaman dilimi içerik sürümlerinde tarihlerin nasıl gösterileceğini değiştirecektir.',
  'time-zone.dialog-info.input':
    'Seçilen zaman dilimi sadece bu belgedeki bu giriş için tarihlerin nasıl gösterileceğini değiştirecektir.',
  'time-zone.dialog-info.scheduled-publishing':
    'Seçilen zaman dilimi, zamanlamalarda tarihlerin nasıl gösterileceğini değiştirecektir.',
  'time-zone.local-time': 'yerel zaman',
  'time-zone.time-zone': 'Zaman dilimi',
  /**
   * Tooltip content for the time zone dialog
   * @deprecated no longer in use
   */
  'time-zone.time-zone-tooltip-content-releases':
    '{{alternativeName}} GMT{{offset}} göre sürümleri gösteriyor',
  'time-zone.time-zone-tooltip-input':
    '<em>{{title}}</em> {{alternativeName}} GMT{{offset}} göre gösteriliyor',
  /**
   * Tooltip content for the time zone dialog
   * @deprecated no longer in use
   */
  'time-zone.time-zone-tooltip-scheduled-publishing':
    'Zamanlamalar {{alternativeName}} GMT{{offset}} göre gösteriliyor',

  /** Title for the changes tooltip in the history inspector*/
  'timeline.changes.title': 'Değişiklik yapan',
  /** Description for error when the timeline for the given document can't be loaded */
  'timeline.error.load-document-changes-description': 'Belge geçmişi işlemleri etkilenmedi.',
  /** Title for error when the timeline for the given document can't be loaded */
  'timeline.error.load-document-changes-title': 'Belge değişikliklerini alırken bir hata oluştu.',
  /** Description for error when the timeline for the given document can't be loaded */
  'timeline.error.load-document-changes-version-description':
    "Belge geçmişini görmek için Studio yapılandırmasından events API'sini etkinleştirin.",
  /** Title for error when the timeline for the given version document can't be loaded */
  'timeline.error.load-document-changes-version-title':
    'Sürüm belgelerinin geçmişi yalnızca Events API üzerinden kullanılabilir.',
  /** Error description for when the document doesn't have history */
  'timeline.error.no-document-history-description':
    'Belgenin içeriğini değiştirirken, belge sürümleri bu menüde görünecektir.',
  /** Error title for when the document doesn't have history */
  'timeline.error.no-document-history-title': 'Belge geçmişi yok',
  /** Error prompt when revision cannot be loaded */
  'timeline.error.unable-to-load-revision': 'Revizyon yüklenemiyor',
  /** Label for when the timeline item is the latest in the history */
  'timeline.latest': 'En son',
  /** Label for latest revision for timeline menu dropdown */
  'timeline.latest-revision': 'En son revizyon',
  /**
   * Label for latest revision for timeline menu dropdown
   * @deprecated as of `v3.47.0` `timeline.latest-revision` should be used instead. Note: _usage_ of this key is deprecated, but Studios on `< v3.47.0` still require this key to be _defined_
   * */
  'timeline.latest-version': 'En son sürüm',
  /** The aria-label for the list of revisions in the timeline */
  'timeline.list.aria-label': 'Belge revizyonları',
  /** Label for loading history */
  'timeline.loading-history': 'Geçmiş yükleniyor…',
  'timeline.no-previous-events': 'Önceki olay yok',
  /** Label shown in review changes timeline when a document has been created */
  'timeline.operation.created': 'Oluşturuldu',
  /** Label shown in review changes timeline when a document has been created, with a timestamp */
  'timeline.operation.created_timestamp': 'Oluşturuldu: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document was initially created */
  'timeline.operation.created-initial': 'Oluşturuldu',
  /** Label shown in review changes timeline when a document was initially created, with a timestamp */
  'timeline.operation.created-initial_timestamp': 'Oluşturuldu: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document has been deleted */
  'timeline.operation.deleted': 'Silindi',
  /** Label shown in review changes timeline when a document has been deleted, with a timestamp */
  'timeline.operation.deleted_timestamp': 'Silindi: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a draft document has been created*/
  'timeline.operation.draft-created': 'Taslak oluşturuldu',
  /** Label shown in review changes timeline when a draft document has been created, with a timestamp */
  'timeline.operation.draft-created_timestamp': 'Taslak oluşturuldu: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a draft has been discarded */
  'timeline.operation.draft-discarded': 'Taslak atıldı',
  /** Label shown in review changes timeline when a draft has been discarded, with a timestamp */
  'timeline.operation.draft-discarded_timestamp': 'Taslak atıldı: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a draft has been edited */
  'timeline.operation.edited-draft': 'Düzenlendi',
  /** Label shown in review changes timeline when a draft has been edited, with a timestamp */
  'timeline.operation.edited-draft_timestamp': 'Düzenlendi: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document has been edited live */
  'timeline.operation.edited-live': 'Canlı düzenlendi',
  /** Label shown in review changes timeline when a document has been edited live, with a timestamp */
  'timeline.operation.edited-live_timestamp': 'Canlı düzenlendi: {{timestamp, datetime}}',
  /** Label shown in review changes timeline event when transactions have been deleted by retention policy */
  'timeline.operation.history-cleared': 'Saklama politikası tarafından silindi',
  /** Label shown in review changes timeline when a document was published */
  'timeline.operation.published': 'Yayınlandı',
  /** Label shown in review changes timeline when a document was published, with a timestamp */
  'timeline.operation.published_timestamp': 'Yayınlandı: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document was unpublished */
  'timeline.operation.unpublished': 'Yayından kaldırıldı',
  /** Label shown in review changes timeline when a document was unpublished, with a timestamp */
  'timeline.operation.unpublished_timestamp': 'Yayından kaldırıldı: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document version has been created */
  'timeline.operation.version-created': 'Sürüm oluşturuldu',
  /** Label shown in review changes timeline when a document version has been created, with a timestamp */
  'timeline.operation.version-created_timestamp': 'Sürüm oluşturuldu: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document version has been discarded */
  'timeline.operation.version-discarded': 'Sürüm atıldı',
  /** Label shown in review changes timeline when a document version has been discarded, with a timestamp */
  'timeline.operation.version-discarded_timestamp': 'Sürüm atıldı: {{timestamp, datetime}}',
  /**
   * Label for determining since which version the changes for timeline menu dropdown are showing.
   * Receives the time label as a parameter (`timestamp`).
   */
  'timeline.since': 'Şu tarihten beri: {{timestamp, datetime}}',
  /** Label for missing change version for timeline menu dropdown are showing */
  'timeline.since-version-missing': 'Şu tarihten beri: bilinmeyen sürüm',

  /** Aria label for the action buttons in the PTE toolbar */
  'toolbar.portable-text.action-button-aria-label': '{{action}}',

  /** Accessibility label for the breadcrumb menu */
  'tree-editing-dialog.breadcrumbs.menu': 'İçerik menüsü',
  /** Title placeholder for search input in array of objects */
  'tree-editing-dialog.search-placeholder': 'Ara',
  /** Menu aria label for the search menu */
  'tree-editing-dialog.search.menu-label': 'Arama menüsü',
  /** Title label for when no search results are found on the tree of objects */
  'tree-editing-dialog.search.no-results-title': 'Sonuç bulunamadı',
  /** Label to close the sidebar */
  'tree-editing-dialog.sidebar.action.close': 'Kenar çubuğunu kapat',
  /** Collapse label the menu item in the sidebar  */
  'tree-editing-dialog.sidebar.action.collapse': 'Daralt',
  /** Label to close the dialog */
  'tree-editing-dialog.sidebar.action.done': 'Tamam',
  /** Exapnd label the menu item in the sidebar  */
  'tree-editing-dialog.sidebar.action.expand': 'Genişlet',
  /** Label to open the sidebar */
  'tree-editing-dialog.sidebar.action.open': 'Kenar çubuğunu aç',

  /** Label for action to claim a project created through unauthenticated provisioning */
  'user-menu.action.claim-project': 'Bu projeyi talep et',
  /** Label for button showing the free trial days left */
  'user-menu.action.free-trial_one': 'Deneme sürenizin sonuna {{count}} gün kaldı',
  'user-menu.action.free-trial_other': 'Deneme sürenizin sonuna {{count}} gün kaldı',
  /** Label for the button showed after trial ended */
  'user-menu.action.free-trial-finished': 'Ücretsiz sürümden yükselt',
  /** Label for action to invite members to the current sanity project */
  'user-menu.action.invite-members': 'Üyeleri davet et',
  /** Accessibility label for action to invite members to the current sanity project */
  'user-menu.action.invite-members-aria-label': 'Üyeleri davet et',
  /** Label for action to manage the current sanity project */
  'user-menu.action.manage-project': 'Projeyi yönet',
  /** Accessibility label for the action to manage the current project */
  'user-menu.action.manage-project-aria-label': 'Projeyi yönet',
  /** Tooltip helper text when portable text annotation is disabled for empty block*/
  'user-menu.action.portable-text.annotation-disabled_empty-block':
    'Boş bloğa {{name}} uygulanamaz',
  /** Tooltip helper text when portable text annotation is disabled for multiple blocks */
  'user-menu.action.portable-text.annotation-disabled_multiple-blocks':
    'Birden fazla bloğa {{name}} uygulanamaz',
  /** Label for action to sign out of the current sanity project */
  'user-menu.action.sign-out': 'Oturumu kapat',
  /** Title for appearance section for the current studio (dark / light / system scheme) */
  'user-menu.appearance-title': 'Görünüm',
  /** Label for close menu button for user menu */
  'user-menu.close-menu': 'Menüyü kapat',
  /** Description for using the "dark theme" in the appearance user menu */
  'user-menu.color-scheme.dark-description': 'Karanlık görünümü kullan',
  /** Title for using the "dark theme" in the appearance user menu */
  'user-menu.color-scheme.dark-title': 'Karanlık',
  /** Description for using the "light theme" in the appearance user menu */
  'user-menu.color-scheme.light-description': 'Aydınlık görünümü kullan',
  /** Title for using the "light theme" in the appearance user menu */
  'user-menu.color-scheme.light-title': 'Aydınlık',
  /** Description for using "system apparence" in the appearance user menu */
  'user-menu.color-scheme.system-description': 'Sistem görünümünü kullan',
  /** Title for using system apparence in the appearance user menu */
  'user-menu.color-scheme.system-title': 'Sistem',
  /** Title for locale section for the current studio */
  'user-menu.locale-title': 'Dil',
  /** Label for tooltip to show which provider the currently logged in user is using */
  'user-menu.login-provider': '{{providerTitle}} ile giriş yapıldı',
  /** Label for open menu button for user menu */
  'user-menu.open-menu': 'Menüyü aç',

  /** Placeholder of every search field that filters variant definitions: the Variants overview and the variant creation form's picker */
  'variants.definitions.search.placeholder': undefined, // 'Search variant definitions…'
  /** In a list of variant definitions, the heading above the ones the document has a version in, with how many */
  'variants.definitions.section.of-document': undefined, // 'Variants of this document ({{count}})'
  /** In a list of variant definitions, the heading above the ones the document has no version in yet */
  'variants.definitions.section.other': undefined, // 'Other variants'

  /** Label for other users' agent bundle versions */
  'version.agent-bundle.agent-changes': 'Agent değişiklikleri',
  /** Label for the current user's agent bundle versions */
  'version.agent-bundle.proposed-changes': 'Önerilen değişiklikler',

  /**
   * Label for action to add a workspace (currently a developer-oriented action, as this will
   * lead to the documentation on workspace configuration)
   */
  'workspaces.action.add-workspace': 'Çalışma alanı ekle',
  /**
   * Label for action to choose a different workspace, in the case where you are not logged in,
   * have selected a workspace, and are faced with the authentication options for the selected
   * workspace. In other words, label for the action shown when you have reconsidered which
   * workspace to authenticate in.
   */
  'workspaces.action.choose-another-workspace': 'Başka bir çalışma alanı seç',
  /** Label for title to switch workspace before workspaces are listed */
  'workspaces.action.switch-workspace': 'Çalışma alanını değiştir',
  /** Label for heading that indicates that you can choose your workspace */
  'workspaces.choose-your-workspace-label': 'Çalışma alanınızı seçin',
  /** Label for the workspace menu */
  'workspaces.select-workspace-aria-label': 'Çalışma alanı seç',
  /** Button label for opening the workspace switcher */
  'workspaces.select-workspace-label': 'Çalışma alanı seç',
  /** Tooltip for the workspace menu */
  'workspaces.select-workspace-tooltip': 'Çalışma alanını seç',
  /** Title for Workplaces dropdown menu */
  'workspaces.title': 'İş Alanları',
})
