import {removeUndefinedLocaleResources} from 'sanity'

export default removeUndefinedLocaleResources({
  /** Label for the "Copy document ID" menu item */
  'action.copy-document-id.label': "Belge ID'sini kopyala",
  /** Tooltip for the copy actions dropdown button in the document panel header */
  'action.copy-document-url.label': "Belge URL'sini Kopyala",
  /** Label for the "Copy document URL" menu item */
  'action.copy-link-to-document.label': "Belge URL'sini kopyala",
  /** Tooltip when action button is disabled because the operation is not ready   */
  'action.delete.disabled.not-ready': 'İşlem hazır değil',
  /** Tooltip when action button is disabled because the document does not exist */
  'action.delete.disabled.nothing-to-delete': 'Bu belge henüz mevcut değil veya zaten silinmiş',
  /** Tooltip when action button is disabled because the document exists in scheduled releases */
  'action.delete.disabled.scheduled-release':
    'Bu belge, planlanmış yayınlarda bulunduğu için silinemez',
  /** Tooltip when action button is disabled because the selected release or variant does not contain this document */
  'action.delete.disabled.target-not-found': 'Seçilen sürüm veya varyant bu belgeyi içermiyor',
  /** Label for the "Delete" document action button */
  'action.delete.label': 'Sil',
  /** Label for the "Delete" document action while the document is being deleted */
  'action.delete.running.label': 'Siliniyor…',
  /** Tooltip when action is disabled because the document is linked to Canvas */
  'action.disabled-by-canvas.tooltip':
    "Belge Canvas'a bağlandığı için bazı belge işlemleri devre dışı bırakıldı",
  /** Message prompting the user to confirm discarding changes */
  'action.discard-changes.confirm-dialog.confirm-discard-changes':
    'Yayımlanandan bu yana yapılan tüm değişiklikleri atmak istediğinizden emin misiniz?',
  /** Message prompting the user to confirm discarding changes */
  'action.discard-changes.confirm-dialog.confirm-discard-changes-draft':
    'Bu taslak belgeyi silip tüm değişikliklerden vazgeçmek istediğinizden emin misiniz?',
  /**Header for the confirm discard dialog */
  'action.discard-changes.confirm-dialog.header.text': 'Değişikliklerden vazgeçilsin mi?',
  /** Tooltip when action is disabled because the document has no unpublished changes */
  'action.discard-changes.disabled.no-change': 'Bu belgede yayımlanmamış değişiklik yok',
  /** Tooltip when action is disabled because the document is not published */
  'action.discard-changes.disabled.not-published': 'Bu belge yayımlanmamış',
  /** Tooltip when action button is disabled because the operation is not ready   */
  'action.discard-changes.disabled.not-ready': 'İşlem hazır değil',
  /** Tooltip when action is disabled because the selected release or variant does not contain this document */
  'action.discard-changes.disabled.target-not-found':
    'Seçilen sürüm veya varyant bu belgeyi içermiyor',
  /** Label for the "Discard changes" document action */
  'action.discard-changes.label': 'Değişiklikleri at',
  /** Tooltip when action is disabled because the operation is not ready   */
  'action.duplicate.disabled.not-ready': 'İşlem hazır değil',
  /** Tooltip when action is disabled because the document doesn't exist */
  'action.duplicate.disabled.nothing-to-duplicate':
    'Bu belge henüz mevcut olmadığı için çoğaltılacak bir şey yok',
  /** Tooltip when action is disabled because the selected release or variant does not contain this document */
  'action.duplicate.disabled.target-not-found': 'Seçilen sürüm veya varyant bu belgeyi içermiyor',
  /** Label for the "Duplicate" document action */
  'action.duplicate.label': 'Çoğalt',
  /** Label for the "Duplicate" document action while the document is being duplicated */
  'action.duplicate.running.label': 'Çoğaltılıyor…',
  /** Tooltip when publish button is disabled because the document is already published, and published time is unavailable.*/
  'action.publish.already-published.no-time-ago.tooltip': 'Zaten yayımlanmış',
  /** Tooltip when publish button is disabled because the document is already published.*/
  'action.publish.already-published.tooltip': '{{timeSincePublished}} önce yayımlandı',
  /** Tooltip when action is disabled because the version is published as part of its release */
  'action.publish.disabled.not-publishable':
    'Bu sürüm, kendi yayınının bir parçası olarak yayımlanmıştır',
  /** Tooltip when action is disabled because the studio is not ready.*/
  'action.publish.disabled.not-ready': 'İşlem hazır değil',
  /** Tooltip when action is disabled because the selected release or variant does not contain this document */
  'action.publish.disabled.target-not-found': 'Seçilen sürüm veya varyant bu belgeyi içermiyor',
  /** Label for action when there are pending changes.*/
  'action.publish.draft.label': 'Yayımla',
  /** Label for the "Publish" document action */
  'action.publish.label': 'Yayınla',
  /** Label for the "Publish" document action when the document has live edit enabled.*/
  'action.publish.live-edit.label': 'Yayımla',
  /** Fallback tooltip for the "Publish" document action when publish is invoked for a document with live edit enabled.*/
  'action.publish.live-edit.publish-disabled':
    'Bu belge türü için Canlı Düzenleme etkin olduğundan yayımlanamaz',
  /** Tooltip for the "Publish" document action when the document has live edit enabled.*/
  'action.publish.live-edit.tooltip':
    'Bu içerik türü için Canlı Düzenleme etkinleştirilmiş ve değişiklik yaparken otomatik olarak yayımlanır',
  /** Tooltip when publish button is disabled because there are no changes.*/
  'action.publish.no-changes.tooltip': 'Yayımlanmamış değişiklik yok',
  /** Label for the "Publish" document action when there are no changes.*/
  'action.publish.published.label': 'Yayımlandı',
  /** Label for the "Publish" document action while publish is being executed.*/
  'action.publish.running.label': 'Yayımlanıyor…',
  /** Label for the "Publish" document action while publish is being executed.*/
  'action.publish.validation-in-progress.label': 'Belge doğrulanıyor…',
  /** Toast description when trying to publish with validation errors */
  'action.publish.validation-issues-toast.description':
    'Yayınlamadan önce lütfen doğrulama hatalarını düzeltin',
  /** Toast title when trying to publish with validation errors */
  'action.publish.validation-issues-toast.title': 'Doğrulama hataları',
  /** Tooltip when the "Publish" document action is disabled due to validation issues */
  'action.publish.validation-issues.tooltip':
    'Bu belgenin yayımlanabilmesi için düzeltilmesi gereken doğrulama hataları var',
  /** Tooltip when publish button is waiting for validation and async tasks to complete.*/
  'action.publish.waiting': 'Yayımlamadan önce görevlerin bitmesi bekleniyor',
  /** Message prompting the user to confirm that they want to restore to an earlier revision*/
  'action.restore.confirm.message': 'Bu belgeyi geri yüklemek istediğinizden emin misiniz?',
  /** Fallback tooltip for when user is looking at the initial revision */
  'action.restore.disabled.cannot-restore-initial': 'İlk sürüme geri yüklenemez',
  /** Label for the "Restore" document action */
  'action.restore.label': 'Geri Yükle',
  /** Default tooltip for the action */
  'action.restore.tooltip': 'Bu sürüme geri yükle',
  /** Tooltip when action is disabled because the version is already marked for unpublishing */
  'action.unpublish.disabled.already-unpublished':
    'Bu belge zaten yayından kaldırılacak şekilde ayarlanmış',
  /** Tooltip when action is disabled because the document is not already published */
  'action.unpublish.disabled.not-published': 'Bu belge yayınlanmadı',
  /** Tooltip when action is disabled because the operation is not ready   */
  'action.unpublish.disabled.not-ready': 'İşlem hazır değil',
  /** Tooltip when action is disabled because the selected release or variant does not contain this document */
  'action.unpublish.disabled.target-not-found': 'Seçilen sürüm veya varyant bu belgeyi içermiyor',
  /** Label for the "Unpublish" document action */
  'action.unpublish.label': 'Yayından Kaldır',
  /** Fallback tooltip for the Unpublish document action when publish is invoked for a document with live edit enabled.*/
  'action.unpublish.live-edit.disabled':
    'Bu belgede canlı düzenleme etkinleştirildi ve yayından kaldırılamaz',

  /** Description for the archived release banner, rendered when viewing the history of a version document from the publihed view */
  'banners.archived-release.description':
    'Bu belge sürümü, arşivlenmiş <VersionBadge>{{title}}</VersionBadge> yayınına aittir',
  /** Description for the archived scheduled draft banner, rendered when viewing the history of a cardinality one release document */
  'banners.archived-scheduled-draft.description': 'Bu zamanlanmış taslak arşivlendi',
  /** The explanation displayed when a user attempts to create a new draft document, but the draft model is not switched on */
  'banners.choose-new-document-destination.cannot-create-draft-document':
    'Taslak belge oluşturulamıyor.',
  /** The explanation displayed when a user attempts to create a new published document, but the schema type doesn't support live-editing */
  'banners.choose-new-document-destination.cannot-create-published-document':
    'Yayınlanmış belge oluşturulamıyor.',
  /** The prompt displayed when a user must select a different perspective in order to create a document */
  'banners.choose-new-document-destination.choose-destination': 'Bu belgenin hedefini seçin:',
  /** The explanation displayed when a user attempts to create a new document in a release, but the selected release is inactive */
  'banners.choose-new-document-destination.release-inactive':
    '<VersionBadge>{{title}}</VersionBadge> sürümü aktif değil.',
  /** The text for the restore button on the deleted document banner */
  'banners.deleted-document-banner.restore-button.text': 'En son sürümü geri yükle',
  /** The text content for the deleted document banner */
  'banners.deleted-document-banner.text': 'Bu belge silindi.',
  /** The text content for the deprecated document type banner */
  'banners.deprecated-document-type-banner.text': 'Bu belge türü kullanımdan kaldırılmıştır.',
  /** The text for publish action for discarding the version */
  'banners.live-edit-draft-banner.discard.tooltip': 'Taslağı Sil',
  /** The text for publish action for the draft banner */
  'banners.live-edit-draft-banner.publish.tooltip': 'Düzenlemeye devam etmek için yayınla',
  /** The text content for the live edit document when it's a draft */
  'banners.live-edit-draft-banner.text':
    '<strong>{{schemaType}}</strong> tipi için <code>canlı düzenleme</code> etkinleştirilmiş, ancak bu belgenin bir taslak sürümü bulunmaktadır. Canlı düzenlemeye devam etmek için taslağı yayınlayın veya silin.',
  /** The label for the "compare draft" action */
  'banners.obsolete-draft.actions.compare-draft.text': 'Taslağı karşılaştır',
  /** Tooltip when compare draft is disabled because the published document does not exist */
  'banners.obsolete-draft.actions.compare-draft.tooltip':
    'Yayımlanmış belge mevcut olmadığından bu taslak karşılaştırılamaz.',
  /** The label for the "discard draft" action */
  'banners.obsolete-draft.actions.discard-draft.text': 'Taslağı sil',
  /** The label for the "publish draft" action */
  'banners.obsolete-draft.actions.publish-draft.text': 'Taslağı yayınla',
  /** The warning displayed when editing a document that has an obsolete draft because the draft model is not switched on */
  'banners.obsolete-draft.draft-model-inactive.text':
    'Çalışma alanında taslaklar etkinleştirilmemiş, ancak bu belgenin bir taslak sürümü mevcut.',
  /** The text content for the paused scheduled draft banner */
  'banners.paused-scheduled-draft.text':
    "Düzenleme sırasında zamanlama duraklatıldı. Yeniden etkinleştirmek için Zamanla'ya basın veya yeni bir tarih seçin.",
  /** The text for the permission check banner if the user only has one role, and it does not allow publishing this document */
  'banners.permission-check-banner.missing-permission_create_one':
    'Rolünüz <Roles/> bu belgeyi oluşturma iznine sahip değil.',
  /** The text for the permission check banner if the user only has multiple roles, but they do not allow publishing this document */
  'banners.permission-check-banner.missing-permission_create_other':
    'Rolleriniz <Roles/> bu belgeyi oluşturma iznine sahip değil.',
  /** The text for the permission check banner if the user only has one role, and it does not allow editing this document */
  'banners.permission-check-banner.missing-permission_update_one':
    'Rolünüz <Roles/> bu belgeyi güncelleme iznine sahip değil.',
  /** The text for the permission check banner if the user only has multiple roles, but they do not allow editing this document */
  'banners.permission-check-banner.missing-permission_update_other':
    'Rolleriniz <Roles/> bu belgeyi güncelleme iznine sahip değil.',
  /** The pending text for the request permission button that appears for viewer roles */
  'banners.permission-check-banner.request-permission-button.sent': 'Editör isteği gönderildi',
  /** The text for the request permission button that appears for viewer roles */
  'banners.permission-check-banner.request-permission-button.text': 'Düzenleme iste',
  /** Description for the archived release banner, rendered when viewing the history of a version document from the published view */
  'banners.published-release.description':
    '<VersionBadge>{{title}}</VersionBadge> kapsamında yayınlanmış, salt okunur bir belgeyi görüntülüyorsunuz. Düzenlenemez',
  /** Action that switches from the published perspective to drafts */
  'banners.published.see-draft.action': 'Taslağı görüntüle',
  /** Banner shown for non-live-edit documents with a published sibling in the published perspective */
  'banners.published.see-draft.text':
    'Bu yayımlanmış bir belgedir. Düzenlemek için taslaklara geçin.',
  /** The text for the reload button */
  'banners.reference-changed-banner.reason-changed.reload-button.text': 'Referansı Yeniden Yükle',
  /** The text for the reference change banner if the reason is that the reference has been changed */
  'banners.reference-changed-banner.reason-changed.text': 'Bu referansı açtığınızdan beri değişti.',
  /** The text for the close button */
  'banners.reference-changed-banner.reason-removed.close-button.text': 'Referansı Kapat',
  /** The text for the reference change banner if the reason is that the reference has been deleted */
  'banners.reference-changed-banner.reason-removed.text':
    'Bu referans açtığınızdan beri kaldırıldı.',
  /** The text that appears for the action button to add the current document to the global bundle, this happens when user is viewing an anonymous bundle */
  'banners.release.action.add-to-bundle': "Bundle'a ekle",
  /** The text that appears for the action button to add the current document to the global release */
  'banners.release.action.add-to-release': 'Sürüme ekle',
  /** The text that appears for the action button to add the current document to the global release */
  'banners.release.action.open-to-edit': 'Düzenleme için yayını aç',
  /** Toast description in case an error occurs when adding a document to a release  */
  'banners.release.error.description': 'Belgeyi yayına eklerken bir hata oluştu: {{message}}',
  /** Toast title in case an error occurs when adding a document to a release  */
  'banners.release.error.title': 'Belgeyi yayına eklerken hata',
  /** The kind of an agent bundle, before its chip in the not-in-release banner */
  'banners.release.lead.bundle': 'paket',
  /**
   * The word before a release's chip in the release banners ("the release [Winter sale]"). The chip renders it on one line
   * with the name, so the sentences leave it out.
   */
  'banners.release.lead.release': 'release',
  /** The text for the banner that appears when a document only has versions but is in a draft or published pinned release */
  'banners.release.navigate-to-edit-description': 'Belge sadece',
  /** The text for the banner that appears when a document only has versions but is in a draft or published pinned release */
  'banners.release.navigate-to-edit-description-end_one': 'yayında',
  /** The text for the banner that appears when a document only has versions but is in a draft or published pinned release */
  'banners.release.navigate-to-edit-description-end_other': 'yayınlarda',
  /** The text for the banner that appears when there are multiple versions but no drafts or published, only one extra releases */
  'banners.release.navigate-to-edit-description-multiple_one':
    'Bu belge, <VersionBadge/> yayınının ve {{count}} diğer yayının parçasıdır.',
  /** The text for the banner that appears when there are multiple versions but no drafts or published, more than one extra releases */
  'banners.release.navigate-to-edit-description-multiple_other':
    'Bu belge, <VersionBadge/> yayınının ve {{count}} diğer yayının parçasıdır',
  /** The text for the banner that appears when a document is not part of any release
   * @deprecated – no longer in use
   * */
  'banners.release.navigate-to-edit-description-none':
    'Bu belge herhangi bir sürümün parçası değil',
  /** The text for the banner that appears when a document only has one version but is in a draft or published pinned release */
  'banners.release.navigate-to-edit-description-single':
    'Bu belge <VersionBadge/> yayınının bir parçası',
  /** The text for the banner that appears when a document is not in the current global release */
  'banners.release.not-in-release': '<VersionBadge>{{title}}</VersionBadge> sürümünde değil.',
  /** The not-in-release banner with Variants on, for a scheduled release: it can't take new documents, so there is no "yet" */
  'banners.release.not-in-release-scheduled':
    'Bu belge <VersionBadge>{{title}}</VersionBadge> içinde değil.',
  /** The not-in-release banner with Variants on: the chip carries the kind ("release") before the name */
  'banners.release.not-in-release-yet':
    'Bu belge henüz <VersionBadge>{{title}}</VersionBadge> içinde değil.',
  /** Description of toast that will appear in case of latency between the user adding a document to a release and the UI reflecting it */
  'banners.release.waiting.description':
    'Belge yayına eklenirken lütfen bekleyin. İşlem birkaç saniyeden fazla sürmemelidir.',
  /** Title of toast that will appear in case of latency between the user adding a document to a release and the UI reflecting it */
  'banners.release.waiting.title': 'Belge yayına ekleniyor…',
  /** The text for the revision not found banner */
  'banners.revision-not-found.description':
    'Seçilen belge revizyonunu bulamadık, lütfen geçmiş listesinden başka bir giriş seçin.',
  /** The text content for the scheduled draft override banner */
  'banners.scheduled-draft-override-banner.text':
    'Bu belge için zamanlanmış bir taslak var. Değişiklikleri şimdi yayınlarsanız, zamanlama çalıştığında üzerine yazılacaktır.',
  /** The text content for the unpublished document banner when is part of a release */
  'banners.unpublished-release-banner.text':
    'Bu belge <VersionBadge>{{title}}</VersionBadge> sürümünün bir parçası olarak yayından kaldırılacak',
  /** The text content for the unpublished document banner letting the user know that the current published version is being shown */
  'banners.unpublished-release-banner.text-with-published':
    'Mevcut <strong>yayınlanmış</strong> sürüm gösteriliyor:',
  /** The text that appears for the action button to add the current document to the selected variant */
  'banners.variant.action.add-to-variant': 'Varyant oluştur',
  /** The action on the variant-not-found banner: clears the selected variant, back to the Default content */
  'banners.variant.action.back-to-default': 'Varsayılana dön',
  /**
   * The variant banner's action while the document inventory is open: a link at the end of the
   * banner's sentence that opens the inventory's Create variant form, filled in for the variant
   */
  'banners.variant.action.create-in-document-inventory': undefined, // 'Create it in the document inventory.'
  /** The action on the banner of a scheduled (locked) release: opens the release in the Releases tool */
  'banners.variant.action.open-release': "Release'i aç",
  /** The action on the Published banner when the selected variant has a draft: switches to Drafts, keeping the variant */
  'banners.variant.action.switch-to-drafts': 'Taslaklara geç',
  /**
   * The text for the banner that appears when the selected variant matches no variant definition
   * @deprecated no longer in use
   */
  'banners.variant.definition-not-found':
    'Seçilen varyant <VariantName>{{name}}</VariantName> bulunamadı.',
  /** The text for the banner that appears when the selected variant matches no variant definition (it was deleted, or the URL names one that never existed) */
  'banners.variant.definition-not-found-unknown': 'Seçilen varyant artık mevcut değil.',
  /** Toast description in case an error occurs when adding a document to a variant */
  'banners.variant.error.description': 'Belge varyanta eklenirken bir hata oluştu: {{message}}',
  /** Toast title in case an error occurs when adding a document to a variant */
  'banners.variant.error.title': 'Belge varyanta eklenirken hata oluştu',
  /**
   * Added after the variant banner's sentence while the Create variant form in the document
   * inventory is open for the variant: the banner drops its own Create action and points to the
   * form instead
   */
  'banners.variant.finish-in-document-inventory': 'Oluşturmayı belge envanterinde tamamlayın.',
  /** The word before a variant's chip in the variant banners ("the variant [Alpha]"), kept on one line with the chip */
  'banners.variant.lead.variant': 'varyant',
  /**
   * The text for the banner that appears when a document is not in the selected variant
   * @deprecated no longer in use. Kept with its original tags: published translations still carry
   * them, so reusing the key with other tags would break those locales.
   */
  'banners.variant.not-in-variant':
    '<VariantBadge>{{variantTitle}}</VariantBadge> için <PerspectiveTitle>{{perspectiveTitle}}</PerspectiveTitle> varyant belgesi mevcut değil.',
  /**
   * The text for the banner that appears in Drafts when the document has no draft for the selected variant.
   * `VariantBadge` renders the word "variant" and the variant's chip.
   */
  'banners.variant.not-in-variant-drafts':
    'Bu belgenin henüz <VariantBadge>{{variantTitle}}</VariantBadge> için bir taslağı yok. Düzenlemeye başlamak için bir taslak oluşturun.',
  /** The variant banner in a scheduled release, which is locked. `ReleaseBadge` renders the word "release" and the release's chip */
  'banners.variant.not-in-variant-locked-release':
    'Zamanlanmış <ReleaseBadge>{{releaseTitle}}</ReleaseBadge> kilitli. <VariantBadge>{{variantTitle}}</VariantBadge> için sürüm eklemek üzere zamanlamayı kaldırın.',
  /** The variant banner in Published, for a document without Drafts (live edit, or drafts off): the variant is created in place */
  'banners.variant.not-in-variant-published':
    'Bu belgenin henüz <VariantBadge>{{variantTitle}}</VariantBadge> için yayımlanmış bir sürümü yok. Düzenlemeye başlamak için bir sürüm oluşturun.',
  /** The variant banner in Published when the variant has no draft either: the action creates the draft and switches to Drafts */
  'banners.variant.not-in-variant-published-create-in-drafts':
    'Bu belgenin henüz <VariantBadge>{{variantTitle}}</VariantBadge> için yayımlanmış bir sürümü yok. Düzenlemeye başlamak için <DraftsBadge>{{draftsTitle}}</DraftsBadge> içinde bir tane oluşturun.',
  /** The variant banner in Published when the variant has a draft: the action switches to Drafts */
  'banners.variant.not-in-variant-published-switch-to-drafts':
    'Bu belgenin henüz <VariantBadge>{{variantTitle}}</VariantBadge> için yayımlanmış bir sürümü yok. Taslağı <DraftsBadge>{{draftsTitle}}</DraftsBadge> içinde.',
  /** The variant banner in an open release (at a time, not yet scheduled) when the document has no version for the variant in it */
  'banners.variant.not-in-variant-release': undefined, // 'This document has no version for the <VariantBadge>{{variantTitle}}</VariantBadge> in the <ReleaseBadge>{{releaseTitle}}</ReleaseBadge> yet. Create one to start editing.'
  /** The variant banner in an ASAP release */
  'banners.variant.not-in-variant-release-asap': undefined, // 'This document has no version for the <VariantBadge>{{variantTitle}}</VariantBadge> in the ASAP <ReleaseBadge>{{releaseTitle}}</ReleaseBadge> yet. Create one to start editing.'
  /** The variant banner in an undecided release */
  'banners.variant.not-in-variant-release-undecided': undefined, // 'This document has no version for the <VariantBadge>{{variantTitle}}</VariantBadge> in the undecided <ReleaseBadge>{{releaseTitle}}</ReleaseBadge> yet. Create one to start editing.'
  /**
   * The variant banner's sentence in Drafts without its instruction, followed by the link into the
   * document inventory while the inventory is open
   */
  'banners.variant.statement.no-draft':
    'Bu belgenin henüz <VariantBadge>{{variantTitle}}</VariantBadge> için bir taslağı yok.',
  /** The variant banner's sentence in Published without its instruction, followed by the link into the document inventory */
  'banners.variant.statement.no-published-version':
    'Bu belgenin henüz <VariantBadge>{{variantTitle}}</VariantBadge> için yayımlanmış bir sürümü yok.',
  /** The variant banner's sentence in an open release without its instruction, followed by the link into the document inventory */
  'banners.variant.statement.no-release-version':
    'Bu belgenin henüz <ReleaseBadge>{{releaseTitle}}</ReleaseBadge> içinde <VariantBadge>{{variantTitle}}</VariantBadge> için bir sürümü yok.',
  /** The variant banner's sentence in an ASAP release without its instruction, followed by the link into the document inventory */
  'banners.variant.statement.no-release-version-asap':
    'Bu belgenin henüz ASAP <ReleaseBadge>{{releaseTitle}}</ReleaseBadge> içinde <VariantBadge>{{variantTitle}}</VariantBadge> için bir sürümü yok.',
  /** The variant banner's sentence in an undecided release without its instruction, followed by the link into the document inventory */
  'banners.variant.statement.no-release-version-undecided':
    'Bu belgenin henüz belirsiz <ReleaseBadge>{{releaseTitle}}</ReleaseBadge> içinde <VariantBadge>{{variantTitle}}</VariantBadge> için bir sürümü yok.',
  /** Description of toast that will appear while the document is added to the variant */
  'banners.variant.waiting.description':
    'Belge varyanta eklenirken lütfen bekleyin. Bu işlem birkaç saniyeden uzun sürmeyecektir.',
  /** Title of toast that will appear while the document is added to the variant */
  'banners.variant.waiting.title': 'Belge varyanta ekleniyor…',

  /** Browser/tab title when creating a new document of a given type */
  'browser-document-title.new-document': 'Yeni {{schemaType}}',
  /** Browser/tab title when editing a document where the title cannot be resolved from preview configuration */
  'browser-document-title.untitled-document': 'Başlıksız',

  /** The action menu button aria-label */
  'buttons.action-menu-button.aria-label': 'Belge işlemlerini aç',
  /** The action menu button tooltip */
  'buttons.action-menu-button.tooltip': 'Belge işlemleri',
  /** The aria-label for the collapse pane button on the document panel header */
  'buttons.focus-pane-button.aria-label.collapse': 'Odak modundan çık (gezinmeyi göster)',
  /** The aria-label for the focus pane button on the document panel header */
  'buttons.focus-pane-button.aria-label.focus': 'Odak moduna gir (gezinmeyi gizle)',
  /** The tooltip for the collapse pane button on the document panel header */
  'buttons.focus-pane-button.tooltip.collapse': 'Odak modundan çık',
  /** The tooltip for the focus pane button on the document panel header */
  'buttons.focus-pane-button.tooltip.focus': 'Odak moduna gir',
  /** The aria-label for the split pane button on the document panel header */
  'buttons.split-pane-button.aria-label': 'Sağa bölünmüş paneli aç',
  /** The tool tip for the split pane button on the document panel header */
  'buttons.split-pane-button.tooltip': 'Sağa bölünmüş paneli aç',
  /** The title for the close button on the split pane on the document panel header */
  'buttons.split-pane-close-button.title': 'Bölünmüş paneli kapat',
  /** The title for the close group button on the split pane on the document panel header */
  'buttons.split-pane-close-group-button.title': 'Panel grubunu kapat',

  /** The text for the canvas linked banner action button */
  'canvas.banner.edit-in-canvas-action': "Canvas'ta Düzenle",
  /** The text for the canvas linked banner when the document in editable mode*/
  'canvas.banner.editable.linked-text': "Bu belge Canvas'ta düzenlenebilir.",
  /** The description for the canvas linked banner popover in editable mode*/
  'canvas.banner.editable.popover-description':
    "Canvas'ta serbestçe yazabilir, ardından içeriği Studio'da manuel alan bazında kopyalama yapmadan güncelleyebilirsiniz.",
  /** The heading for the canvas linked banner popover in editable mode*/
  'canvas.banner.editable.popover-heading': 'Serbest formda yazma',
  /** The text for the canvas linked banner when the document is a draft */
  'canvas.banner.linked-text.draft': "Bu taslak belge Canvas'a bağlı",
  /** The text for the canvas linked banner when the document is a live document */
  'canvas.banner.linked-text.published': "Bu canlı belge Canvas'a bağlı",
  /** The text for the canvas linked banner when the document is a version document */
  'canvas.banner.linked-text.version': "Bu sürüm belgesi Canvas'a bağlı",
  /** The text for the canvas linked banner popover button */
  'canvas.banner.popover-button-text': 'Daha fazla bilgi',
  /** The description for the canvas linked banner popover */
  'canvas.banner.popover-description':
    "Canvas, yazdıkça otomatik olarak Studio'da yapılandırılmış içeriğe dönüşen serbest biçimli bir editörde içerik oluşturmanızı sağlar.",
  /** The heading for the canvas linked banner popover */
  'canvas.banner.popover-heading': 'Fikir odaklı içerik oluşturma',

  /** The description for the changes banner */
  'changes.banner.description':
    'Bu belgenin <strong>{{perspective}}</strong> sürümü için geçmişi gösteriliyor.',
  /** The tooltip for the changes banner */
  'changes.banner.tooltip':
    'Bu görünüm, bu belgenin belirli bir sürümünde meydana gelen değişiklikleri gösterir. Farklı bir sürümün değişikliklerini görmek için başka bir sürüm seçin',
  /** The label used in the changes inspector for the from selector */
  'changes.from.label': 'Başlangıç',
  'changes.tab.history': 'Geçmiş',
  'changes.tab.review-changes': 'Değişiklikleri İncele',
  /** The label used in the changes inspector for the to selector */
  'changes.to.label': 'Bitiş',

  /** The error message shown when the specified document comparison mode is not supported */
  'compare-version.error.invalidModeParam':
    '"{{input}}" desteklenmeyen bir belge karşılaştırma modu.',
  /** The error message shown when the next document for comparison could not be extracted from the URL */
  'compare-version.error.invalidNextDocumentParam': 'Sonraki belge parametresi geçersiz.',
  /** The error message shown when the document comparison URL could not be parsed */
  'compare-version.error.invalidParams.title': 'Belgeler karşılaştırılamıyor',
  /** The error message shown when the previous document for comparison could not be extracted from the URL */
  'compare-version.error.invalidPreviousDocumentParam': 'Önceki belge parametresi geçersiz.',
  /** The error message shown when releases failed to load */
  'compare-version.error.loadReleases.title': 'Yayınlar yüklenemedi',
  /** The error message shown when document versions or variants failed to load */
  'compare-version.error.loadVersions.title': 'Sürümler yüklenemedi',

  /** The title used when comparing versions of a document, with Content Variants on */
  'compare-versions.comparison-view.title': undefined, // 'Comparison view'
  /** The next side of Compare versions before a version is picked to compare with */
  'compare-versions.empty.description': undefined, // 'Pick a version above to compare with'
  /** The text for the tooltip when the "Compare versions" action for a document is disabled */
  'compare-versions.menu-item.disabled-reason':
    'Bu belgenin karşılaştırılacak başka sürümleri yok.',
  /** The text for the "Compare versions" action for a document */
  'compare-versions.menu-item.title': 'Sürümleri karşılaştır',
  /** A side of Compare versions whose version no longer exists */
  'compare-versions.missing-version': undefined, // 'This version no longer exists. Pick another one above.'
  /** A side's picker in Compare versions when the URL names a version that does not exist */
  'compare-versions.picker.missing': undefined, // 'Missing version'
  /** The next side's picker in Compare versions before a version is picked */
  'compare-versions.picker.placeholder': undefined, // 'Pick a version'
  /** The label before the right side's picker in Compare versions: the version whose changes are marked */
  'compare-versions.side.compared': undefined, // 'Comparing with'
  /** The label before the left side's picker in Compare versions: the version the other side is compared against */
  'compare-versions.side.reference': undefined, // 'Reference'
  /** The string used to label draft documents */
  'compare-versions.status.draft': 'Taslak',
  /** The string used to label published documents */
  'compare-versions.status.published': 'Yayınlandı',
  /** The title used when comparing versions of a document */
  'compare-versions.title': 'Sürümleri karşılaştır',

  /** The text in the "Cancel" button in the confirm delete dialog that cancels the action and closes the dialog */
  'confirm-delete-dialog.cancel-button.text': 'İptal',
  /** Used in `confirm-delete-dialog.cdr-summary.title` */
  'confirm-delete-dialog.cdr-summary.document-count_one': '1 belge',
  /** Used in `confirm-delete-dialog.cdr-summary.title` */
  'confirm-delete-dialog.cdr-summary.document-count_other': '{{count}} belge',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'confirm-delete-dialog.cdr-summary.subtitle_one': 'Dataset: {{datasets}}',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'confirm-delete-dialog.cdr-summary.subtitle_other': 'Datasets: {{datasets}}',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'confirm-delete-dialog.cdr-summary.subtitle_unavailable_one': 'Kullanılamayan dataset',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'confirm-delete-dialog.cdr-summary.subtitle_unavailable_other': 'Kullanılamayan datasets',
  /** The text that appears in the title `<summary>` that includes the list of CDRs (singular) */
  'confirm-delete-dialog.cdr-summary.title_one': "Başka bir dataset'te {{documentCount}}",
  /** The text that appears in the title `<summary>` that includes the list of CDRs (plural) */
  'confirm-delete-dialog.cdr-summary.title_other': "{{documentCount}} belge, {{count}} dataset'te",
  /** Appears when hovering over the copy button to copy */
  'confirm-delete-dialog.cdr-table.copy-id-button.tooltip': 'Kimliği panoya kopyala',
  /** The header for the dataset column in the list of cross-dataset references found */
  'confirm-delete-dialog.cdr-table.dataset.label': 'Dataset',
  /** The header for the document ID column in the list of cross-dataset references found */
  'confirm-delete-dialog.cdr-table.document-id.label': 'Belge Kimliği',
  /** The toast title when the copy button has been clicked but copying failed */
  'confirm-delete-dialog.cdr-table.id-copied-toast.title-failed': 'Belge kimliği kopyalanamadı',
  /** The header for the project ID column in the list of cross-dataset references found */
  'confirm-delete-dialog.cdr-table.project-id.label': 'Proje Kimliği',
  /** The text in the "Delete anyway" button in the confirm delete dialog that confirms the action */
  'confirm-delete-dialog.confirm-anyway-button.text_delete': 'Yine de sil',
  /** The text in the "Delete anyway" button when the document only has a single version */
  'confirm-delete-dialog.confirm-anyway-button.text_delete_one': 'Yine de sil',
  /** The text in the "Delete anyway" button when the document has multiple versions */
  'confirm-delete-dialog.confirm-anyway-button.text_delete_other': 'Tüm sürümleri yine de sil',
  /** The text in the "Unpublish anyway" button in the confirm delete dialog that confirms the action */
  'confirm-delete-dialog.confirm-anyway-button.text_unpublish': 'Yine de yayından kaldır',
  /** The text in the "Delete now" button in the confirm delete dialog that confirms the action */
  'confirm-delete-dialog.confirm-button.text_delete': 'Şimdi sil',
  /** The text in the "Delete now" button when the document only has a single version */
  'confirm-delete-dialog.confirm-button.text_delete_one': 'Belgeyi sil',
  /** The text in the "Delete now" button when the document has multiple versions */
  'confirm-delete-dialog.confirm-button.text_delete_other': 'Tüm sürümleri sil',
  /** The text in the "Unpublish now" button in the confirm delete dialog that confirms the action */
  'confirm-delete-dialog.confirm-button.text_unpublish': 'Şimdi yayından kaldır',
  /** If no referring documents are found, this text appears above the cancel and confirmation buttons */
  'confirm-delete-dialog.confirmation.text_delete':
    '“<DocumentTitle/>” belgesini silmek istediğinizden emin misiniz?',
  /** The confirmation text when the document only has a single version */
  'confirm-delete-dialog.confirmation.text_delete_one':
    'Bu belgeyi silmek istediğinizden emin misiniz?',
  /** The confirmation text when the document has multiple versions */
  'confirm-delete-dialog.confirmation.text_delete_other':
    'Bu belgenin tüm sürümlerini silmek istediğinizden emin misiniz?',
  /** If no referring documents are found, this text appears above the cancel and confirmation buttons */
  'confirm-delete-dialog.confirmation.text_unpublish':
    '“<DocumentTitle/>” belgesini yayından kaldırmak istediğinizden emin misiniz?',
  /** The text body of the error dialog. */
  'confirm-delete-dialog.error.message.text':
    'Referans veren belgeler yüklenirken bir hata oluştu.',
  /** The text in the retry button of the confirm delete dialog if an error occurred. */
  'confirm-delete-dialog.error.retry-button.text': 'Yeniden dene',
  /** The header of the confirm delete dialog if an error occurred while the confirm delete dialog was open. */
  'confirm-delete-dialog.error.title.text': 'Hata',
  /** The header of the confirm delete dialog */
  'confirm-delete-dialog.header.text_delete': 'Belgeyi sil?',
  /** The header of the confirm delete dialog */
  'confirm-delete-dialog.header.text_unpublish': 'Belgeyi yayından kaldır?',
  /** The text that appears while the referring documents are queried */
  'confirm-delete-dialog.loading.text': 'Referans veren belgeler aranıyor…',
  /** Shown if there are references to other documents but the user does not have the permission to see the relevant document IDs */
  'confirm-delete-dialog.other-reference-count.title_one': '1 diğer referans gösterilmiyor',
  /** Shown if there are references to other documents but the user does not have the permission to see the relevant document IDs */
  'confirm-delete-dialog.other-reference-count.title_other':
    '{{count}} diğer referans gösterilmiyor',
  /** Text in the tooltip of this component if hovering over the info icon */
  'confirm-delete-dialog.other-reference-count.tooltip':
    'İlgili veri kümeleri için eksik erişim belirteci nedeniyle bu referansların meta verilerini gösteremiyoruz.',
  /** Appears when unable to render a document preview in the referring document list */
  'confirm-delete-dialog.preview-item.preview-unavailable.subtitle': 'ID: {{documentId}}',
  /** Appears when unable to render a document preview in the referring document list */
  'confirm-delete-dialog.preview-item.preview-unavailable.title': 'Önizleme kullanılamıyor',
  /** Warns the user of affects to other documents if the action is confirmed (delete) */
  'confirm-delete-dialog.referential-integrity-disclaimer.text_delete':
    'Bu belgeyi silerseniz, ona atıfta bulunan belgeler artık ona erişemeyecek.',
  /** Warns the user of affects to other documents if the action is confirmed (unpublish) */
  'confirm-delete-dialog.referential-integrity-disclaimer.text_unpublish':
    'Bu belgeyi yayından kaldırırsanız, ona atıfta bulunan belgeler artık ona erişemeyecek.',
  /** Tells the user the count of how many other referring documents there are before listing them. (singular) */
  'confirm-delete-dialog.referring-document-count.text_one':
    '1 belge “<DocumentTitle/>” başlığına atıfta bulunuyor',
  /** Tells the user the count of how many other referring documents there are before listing them. (plural) */
  'confirm-delete-dialog.referring-document-count.text_other':
    '{{count}} belge “<DocumentTitle/>” başlığına atıfta bulunuyor',
  /** Describes the list of documents that refer to the one trying to be deleted (delete) */
  'confirm-delete-dialog.referring-documents-descriptor.text_delete':
    '“<DocumentTitle/>” başlıklı belgeyi silmekte zorlanabilirsiniz çünkü aşağıdaki belgeler ona atıfta bulunuyor:',
  /** Describes the list of documents that refer to the one trying to be deleted (unpublish) */
  'confirm-delete-dialog.referring-documents-descriptor.text_unpublish':
    '“<DocumentTitle/>” başlıklı belgeyi yayından kaldırmakta zorlanabilirsiniz çünkü aşağıdaki belgeler ona atıfta bulunuyor:',

  /** The text for the cancel button in the confirm dialog used in document action shortcuts if none is provided */
  'confirm-dialog.cancel-button.fallback-text': 'İptal',
  /** The text for the confirm button in the confirm dialog used in document action shortcuts if none is provided */
  'confirm-dialog.confirm-button.fallback-text': 'Onayla',

  /** For the default structure definition, the title for the "Content" pane */
  'default-definition.content-title': 'İçerik',

  /** The text shown if there was an error while getting the document's title via a preview value */
  'doc-title.error.text': 'Hata: {{errorMessage}}',
  /** The text shown if the preview value for a document is non-existent or empty */
  'doc-title.fallback.text': 'Başlıksız',
  /** The text shown if a document's title via a preview value cannot be determined due to an unknown schema type */
  'doc-title.unknown-schema-type.text': 'Bilinmeyen şema tipi: {{schemaType}}',

  /** Accessibility label for the close button of the "Inspect" inspector */
  'document-inspector.close-button.aria-label': undefined, // 'Close inspector'
  /** Tooltip text shown for the close button of the document inspector */
  'document-inspector.close-button.tooltip': 'Kapat',
  /** Accessibility label and tooltip of the button on the top line of the "Inspect" inspector, which copies the whole document */
  'document-inspector.copy-document-button.label': undefined, // 'Copy document'
  /** Accessibility label and tooltip of the button of a line in the "Inspect" inspector, right after it copied the line's value */
  'document-inspector.copy-value-button.copied': undefined, // 'Copied'
  /** Accessibility label and tooltip of the button that copies the value of a line in the "Inspect" inspector */
  'document-inspector.copy-value-button.label': undefined, // 'Copy value'
  /** Title of the toast shown when the "Inspect" inspector could not copy a line's value */
  'document-inspector.copy-value-toast.title-failed': undefined, // 'Failed to copy value'
  /**
   * The title shown in the dialog header, when inspecting a valid document
   * @deprecated no longer in use
   */
  'document-inspector.dialog.title': '<DocumentTitle/> İnceleme',
  /**
   * The title shown in the dialog header, when the document being inspected is not created yet/has no value
   * @deprecated no longer in use
   */
  'document-inspector.dialog.title-no-value': 'Değer yok',
  /** Accessibility label for the close button shown when an inspector panel failed to render */
  'document-inspector.error.close-button.aria-label': 'Paneli kapat',
  /** Text explaining that the inspector panel failed to render */
  'document-inspector.error.description': 'Bu panel oluşturulurken bir hata meydana geldi.',
  /** Label for the button that attempts to render the inspector panel again */
  'document-inspector.error.retry-button.text': 'Yeniden dene',
  /** The title shown in the inspector panel header when the panel failed to render */
  'document-inspector.error.title': 'Bir şeyler ters gitti',
  /** Title of the "Inspect" inspector, shown in its header and in the menu item that opens it */
  'document-inspector.menu-item.title': 'İncele',
  /** the placeholder text for the search input of the "Inspect" inspector */
  'document-inspector.search.placeholder': 'Ara',
  /** The "parsed" view mode, meaning the JSON is searchable, collapsible etc */
  'document-inspector.view-mode.parsed': 'Ayrıştırılmış',
  /** The "raw" view mode, meaning the JSON is presented syntax-highlighted, but with no other features - optimal for copying */
  'document-inspector.view-mode.raw-json': 'Ham JSON',

  /** Placeholder of the filter input in the variants and releases menus of the document header */
  'document-panel-navigation.filter-placeholder': 'Bul',
  /** Label of the releases menu trigger in the document header when no release is selected */
  'document-panel-navigation.releases.button.text': 'Sürümler',
  /** Placeholder of the search field in the releases menu of the document header */
  'document-panel-navigation.releases.filter-placeholder': 'Sürümlerde ara…',
  /** A scheduled release in the releases menu of the document header: its title and publish date */
  'document-panel-navigation.releases.item.title-with-date': '{{title}} · {{date}}',
  /** Section header listing the releases the document can be added to, when it is in none yet */
  'document-panel-navigation.releases.section.add-to': 'Bu dokümanı şuraya ekle',
  /** Section header listing the releases the document can be added to, below the ones it is already in */
  'document-panel-navigation.releases.section.add-to-more': 'Daha fazla sürüme ekle',
  /**
   * Section header listing the releases the document has a version in
   * @deprecated no longer in use
   */
  'document-panel-navigation.releases.section.in-releases_one': '{{count}} sürümde',
  /**
   * Section header listing the releases the document has a version in
   * @deprecated no longer in use
   */
  'document-panel-navigation.releases.section.in-releases_other': '{{count}} sürümde',
  /**
   * Tooltip on the "In 0 releases" section header of the releases menu in the document header
   * @deprecated no longer in use
   */
  'document-panel-navigation.releases.section.no-releases-tooltip':
    'Bu doküman henüz hiçbir sürümde yok. Eklemek için aşağıdan birini seçin.',
  /**
   * Section header listing the releases the document has no version in
   * @deprecated no longer in use
   */
  'document-panel-navigation.releases.section.other': 'Diğer sürümler',
  /** Section header listing the releases the document has a version in, with how many */
  'document-panel-navigation.releases.section.with-document': undefined, // 'Releases with this document ({{count}})'
  /** Label of the scheduled drafts menu trigger in the document header when none is open */
  'document-panel-navigation.scheduled-drafts.button.text': 'Zamanlanmış taslaklar',
  /** Placeholder of the search field in the scheduled drafts menu of the document header */
  'document-panel-navigation.scheduled-drafts.filter-placeholder': 'Zamanlanmış taslaklarda ara…',
  /** Section header listing the dates the scheduled drafts of the document go out */
  'document-panel-navigation.scheduled-drafts.section.scheduled-for': 'Zamanlanan tarih',
  /** Label of the variants menu trigger in the document header when no variant is selected */
  'document-panel-navigation.variants.button.text': 'Varyantlar',
  /** Placeholder of the search field in the variants menu of the document header */
  'document-panel-navigation.variants.filter-placeholder': 'Varyant tanımlarında ara…',
  /**
   * Section header listing the variants the document has versions in
   * @deprecated no longer in use
   */
  'document-panel-navigation.variants.section.has-variants_one': '{{count}} varyantı var',
  /**
   * Section header listing the variants the document has versions in
   * @deprecated no longer in use
   */
  'document-panel-navigation.variants.section.has-variants_other': '{{count}} varyantı var',
  /**
   * Tooltip on the "Has no variants" section header of the variants menu in the document header
   * @deprecated no longer in use
   */
  'document-panel-navigation.variants.section.no-variants-tooltip':
    'Bu dokümanın henüz hiç varyantı yok. Varyant oluşturmak için aşağıdan birini seçin',
  /** Section header listing the variants the document has versions in, with how many */
  'document-panel-navigation.variants.section.of-document': undefined, // 'Variants of this document ({{count}})'
  /** Section header listing the variants the document has no version in */
  'document-panel-navigation.variants.section.other': 'Diğer varyantlar',
  /** Tooltip on the version count of a variants menu item. `{{bundles}}` lists the bundle titles */
  'document-panel-navigation.variants.versions-tooltip_one': '{{count}} sürüm: {{bundles}}',
  /** Tooltip on the version count of a variants menu item. `{{bundles}}` lists the bundle titles */
  'document-panel-navigation.variants.versions-tooltip_other': '{{count}} sürüm: {{bundles}}',

  /** The text for when a form is hidden */
  'document-view.form-view.form-hidden': 'Bu form gizlidir',
  /** Fallback title shown when a form title is not provided */
  'document-view.form-view.form-title-fallback': 'Başlıksız',
  /** The text for when the form view is loading a document */
  'document-view.form-view.loading': 'Belge yükleniyor…',
  /** The description of the sync lock toast on the form view */
  'document-view.form-view.sync-lock-toast.description':
    'Belge senkronize edilirken lütfen bekleyin. Bu genellikle belge yayınlandıktan hemen sonra gerçekleşir ve birkaç saniyeden fazla sürmemesi gerekir',
  /** The title of the sync lock toast on the form view */
  'document-view.form-view.sync-lock-toast.title': 'Belge senkronize ediliyor…',
  /** Description of the toast shown when recent edits haven't synced for a while (still retrying) */
  'document-view.form-view.sync-pending.description':
    'Denemeye devam edeceğiz. Bu süre zarfında değişiklikleriniz tarayıcınızda saklanmaktadır.',
  /** Title of the toast shown when recent edits haven't synced for a while (still retrying) */
  'document-view.form-view.sync-pending.title': 'Değişiklikleriniz kaydedilemiyor',
  /** Description of the toast shown when the connection is back and buffered edits are being submitted */
  'document-view.form-view.sync-recovering.description':
    'Değişiklikleriniz kaydedilir kaydedilmez düzenleme devam edecektir.',
  /** Title of the toast shown when the connection is back and buffered edits are being submitted */
  'document-view.form-view.sync-recovering.title': 'Değişiklikleriniz kaydediliyor…',
  /** Description of the toast shown when edits have been unsynced long enough that editing is locked */
  'document-view.form-view.sync-stalled.description':
    'Kaydedilinceye kadar düzenleme duraklatıldı. Değişiklikleriniz tarayıcınızda saklanıyor; denemeye devam ederken bu sekmeyi açık tutun.',
  /** Title of the toast shown when edits have been unsynced long enough that editing is locked */
  'document-view.form-view.sync-stalled.title': 'Değişiklikleriniz hâlâ kaydedilemiyor',

  /** The description for the document favorite action */
  'document.favorites.add-to-favorites': 'Favorilere ekle',
  /** The description for the document unfavorite action */
  'document.favorites.remove-from-favorites': 'Favorilerden çıkar',
  /** Details about a singleton document */
  'document.singleton.details':
    'Bu, "{{documentGroupId}}" kimliğine sahip tekil (singleton) bir dokümandır',
  /** The label describing singleton documents */
  'document.singleton.label': 'Singleton',

  /** The description for the events inspector when we can't load the document so we default to compare with published */
  'events.compare-with-published.description':
    'Büyük olasılıkla planınızın geçmiş saklama politikası nedeniyle bu belgenin değişiklikleri yüklenemiyor; bu görünüm, <strong>{{version}}</strong> sürümünün <strong>yayınlanmış</strong> sürümle nasıl karşılaştırıldığını gösterir.',
  /** The title for the events inspector when we can't load the document so we default to compare with published */
  'events.compare-with-published.title': 'Yayınlanmış sürümle karşılaştırılıyor',
  /**The title for the menu items that will be shown when expanding a publish release event to inspect the document */
  'events.inspect.release': '<VersionBadge>{{releaseTitle}}</VersionBadge> belgesini incele',
  /**The title for the menu items that will be shown when expanding a publish draft event to inspect the draft document*/
  'events.open.draft': '<VersionBadge>taslak</VersionBadge> belgesini aç',
  /**The title for the menu items that will be shown when expanding a publish release event to inspect the release*/
  'events.open.release': '<VersionBadge>{{releaseTitle}}</VersionBadge> sürümünü aç',

  /** The text for the add reference item in the incoming references input */
  'incoming-references-input.add-reference-item': 'Öğe ekle',
  /** The aria-label for the incoming references list */
  'incoming-references-input.list-label': '{{type}} türünden gelen referanslar',
  /** The text for the no items in the incoming references input */
  'incoming-references-input.no-items': 'Öğe yok',
  /** The text for the reference from in the incoming references input */
  'incoming-references-input.reference-from': '{{type}} türünden referans',
  /** The text for the schema type not found in the incoming references input */
  'incoming-references-input.schema-type-not-found': '{{type}} şema türü bulunamadı',
  /** The text for the type to search in the incoming references input */
  'incoming-references-input.type-to-search': 'Aramak için yazın',
  /** The text for the loading state in the incoming references input */
  'incoming-references-input.types-loading': 'Belgeler yükleniyor...',
  /** The text for the loading state in the incoming references input */
  'incoming-references-input.types-loading-cross-dataset':
    'Çapraz veri seti belgeleri yükleniyor...',
  /** The text for the no references defined in the incoming references input */
  'incoming-references-input.types-not-defined':
    'Bu tür için gelen referanslar tanımlanmamış, daha fazla bilgi için dokümanlara bakın.',

  /** The text shown if there are no incoming references in the inspector */
  'incoming-references-pane.no-references': 'Gelen referans bulunamadı.',
  /** The text shown if there are no incoming references for a type */
  'incoming-references-pane.no-references-found': 'Bu türden referans bulunamadı.',
  /** The text shown if there is no schema type found for a document in the incoming references pane */
  'incoming-references-pane.schema-type-not-found': '{{type}} şema türü bulunamadı',

  /** The loading messaging for when the tooltip is still loading permission info */
  'insufficient-permissions-message-tooltip.loading-text': 'Yükleniyor…',

  /** --- Menu items --- */
  /** The menu item group title to use for the Action menu items */
  'menu-item-groups.actions-group': 'Eylemler',
  /** The menu item group title to use for the Layout menu items */
  'menu-item-groups.layout-group': 'Düzen',
  /** The menu item group title to use for the Sort menu items */
  'menu-item-groups.sorting-group': 'Sıralama',

  /** The menu item title to use the compact view */
  'menu-items.layout.compact-view': 'Kompakt görünüm',
  /** The menu item title to use the detailed view */
  'menu-items.layout.detailed-view': 'Detaylı görünüm',
  /** The menu item title that restores the structure-configured default layout */
  'menu-items.layout.restore-default': 'Varsayılan görünüm',
  /** Tooltip shown when the restore-default layout item is disabled (default already in use) */
  'menu-items.layout.restore-default.disabled-reason': 'Zaten varsayılan görünüm kullanılıyor',
  /** The menu item title to Sort by Created */
  'menu-items.sort-by.created': 'Oluşturulma Tarihine Göre Sırala',
  /** The menu item title to Sort by Last Edited */
  'menu-items.sort-by.last-edited': 'Son Düzenlenme Tarihine Göre Sırala',
  /** The menu item title that restores the structure-configured default sort order */
  'menu-items.sort-by.restore-default': 'Varsayılan sıralama',
  /** Tooltip shown when the restore-default sort item is disabled (default already in use) */
  'menu-items.sort-by.restore-default.disabled-reason':
    'Zaten varsayılan sıralama düzeni kullanılıyor',

  /** The link text of the no document type screen that appears directly below the subtitle */
  'no-document-types-screen.link-text': 'Belge tipi nasıl ekleneceğini öğrenin →',
  /** The subtitle of the no document type screen that appears directly below the title */
  'no-document-types-screen.subtitle': 'Lütfen şemanızda en az bir belge türü tanımlayın.',
  /** The title of the no document type screen */
  'no-document-types-screen.title': 'Belge türü yok',

  /** Text shown on back button visible on smaller breakpoints */
  'pane-header.back-button.text': 'Geri',
  /** tooltip text (via `title` attribute) for the menu button */
  'pane-header.context-menu-button.tooltip': 'Menüyü göster',
  /** Appears in a document list pane header if there are more than one option for create. This is the label for that menu */
  'pane-header.create-menu.label': 'Oluştur',
  /** Tooltip displayed on the create new button in document lists */
  'pane-header.create-new-button.tooltip': 'Yeni belge oluştur',
  /** The `aria-label` for the disabled button in the pane header if create permissions are granted */
  'pane-header.disabled-created-button.aria-label': 'Yetersiz izinler',

  /** The text shown in the tooltip of pane item previews of documents if there are unpublished edits */
  'pane-item.draft-status.has-draft.tooltip': '<RelativeTime/> tarihinde düzenlendi',
  /** The text shown in the tooltip of pane item previews of documents if there are no unpublished edits */
  'pane-item.draft-status.no-draft.tooltip': 'Yayınlanmamış düzenleme yok',
  /** The subtitle tor pane item previews if there isn't a matching schema type found */
  'pane-item.missing-schema-type.subtitle': 'Belge: <Code>{{documentId}}</Code>',
  /** The title tor pane item previews if there isn't a matching schema type found */
  'pane-item.missing-schema-type.title': 'Türü için şema bulunamadı <Code>{{documentType}}</Code>',
  /** The text shown in the tooltip of pane item previews of documents if there are unpublished edits */
  'pane-item.published-status.has-published.tooltip': '<RelativeTime/> tarihinde yayınlandı',
  /** The text shown in the tooltip of pane item previews of documents if there are no unpublished edits */
  'pane-item.published-status.no-published.tooltip': 'Yayınlanmamış düzenleme yok',

  /** The text used in the document header title if there is an error */
  'panes.document-header-title.error.text': 'Hata: {{error}}',
  /** The text used in the document header title if creating a new item */
  'panes.document-header-title.new.text': 'Yeni {{schemaType}}',
  /** The text used in the document header title if no other title can be determined */
  'panes.document-header-title.untitled.text': 'Başlıksız',
  /** The help text saying that we have given up on automatic retry */
  'panes.document-list-pane.error.max-retries-attempted': undefined, // 'Not automatically retrying after {{count}} unsuccessful attempts.'
  /** The help text saying that we'll retry fetching the document list */
  'panes.document-list-pane.error.retrying': 'Yeniden deniyor…',
  /** The error text on the document list pane */
  'panes.document-list-pane.error.text': 'Belgeler alınırken bir hata oluştu.',
  /** The error text on the document list pane */
  'panes.document-list-pane.error.text.dev': 'Hata: <Code>{{error}}</Code>',
  /** The error text on the document list pane if the browser appears to be offlline */
  'panes.document-list-pane.error.text.offline': 'İnternet bağlantısı çevrimdışı gibi görünüyor.',
  /** The error title on the document list pane */
  'panes.document-list-pane.error.title': 'Liste öğeleri getirilemedi',
  /** The help text saying that we'll retry fetching the document list */
  'panes.document-list-pane.error.will-retry-automatically_one': 'Yeniden deniyor…',
  'panes.document-list-pane.error.will-retry-automatically_other': 'Yeniden deniyor… (#{{count}}).',
  /** The text of the document list pane if more than a maximum number of documents are returned */
  'panes.document-list-pane.max-items.text': 'Maksimum {{limit}} belge gösteriliyor',
  /** The text of the document list pane if no documents are found for a specified type */
  'panes.document-list-pane.no-documents-of-type.text': 'Bu türde belge yok',
  /** The text of the document list pane if no documents are found */
  'panes.document-list-pane.no-documents.text': 'Sonuç bulunamadı',
  /** The text of the document list pane if no documents are found matching specified criteria */
  'panes.document-list-pane.no-matching-documents.text': 'Eşleşen belge yok',
  /** The search input for the search input on the document list pane */
  'panes.document-list-pane.reconnecting': 'Bağlanmaya çalışılıyor…',
  /** The aria-label for the search input on the document list pane */
  'panes.document-list-pane.search-input.aria-label': 'Listeyi ara',
  /** The search input for the search input on the document list pane */
  'panes.document-list-pane.search-input.placeholder': 'Listeyi ara',
  /** The aria-label for the sort-order control shown beneath the document list search input */
  'panes.document-list-pane.search-ordering.aria-label': 'Arama sonucu sıralamasını değiştir',
  /** The label for the sort-order control beneath the search input, summarising the applied ordering (e.g. "Sorted by relevance") */
  'panes.document-list-pane.search-ordering.label': '{{order}} ölçütüne göre sıralandı',
  /** The label for the relevance (best match) option in the document list search sort-order control */
  'panes.document-list-pane.search-ordering.relevance': 'Alaka düzeyi',
  /** The sort-order control summary shown when results are ranked by relevance */
  'panes.document-list-pane.search-ordering.summary-relevance': 'Alaka düzeyine göre sıralandı',
  /** The tooltip text shown when a sort menu item references fields not present in the current schema */
  'panes.document-list-pane.sort-order.disabled-reason':
    'Bu sıralama seçeneği, bu belge türünün bir parçası olmayan alanları kullanıyor',
  /** The summary title when displaying an error for a document operation result */
  'panes.document-operation-results.error.summary.title': 'Detaylar',
  /** The text when a generic operation failed (fallback, generally not shown)  */
  'panes.document-operation-results.operation-error': '{{context}} sırasında bir hata oluştu',
  /** The text when a delete operation failed  */
  'panes.document-operation-results.operation-error_delete':
    'Bu belgeyi silmeye çalışırken bir hata oluştu. Bu genellikle diğer belgelerin buna atıfta bulunduğu anlamına gelir.',
  /** The text when an unpublish operation failed  */
  'panes.document-operation-results.operation-error_unpublish':
    'Bu belgeyi yayından kaldırmaya çalışırken bir hata oluştu. Bu genellikle diğer belgelerin buna atıfta bulunduğu anlamına gelir.',
  /** The text when a generic operation succeeded (fallback, generally not shown)  */
  'panes.document-operation-results.operation-success':
    'Belge üzerinde {{context}} başarıyla gerçekleştirildi',
  /** The text when copy document ID operation succeeded */
  'panes.document-operation-results.operation-success_copy-id': "Belge ID'si panoya kopyalandı",
  /** The text when copy URL operation succeeded  */
  'panes.document-operation-results.operation-success_copy-url': "Belge URL'si panoya kopyalandı",
  /**  */
  'panes.document-operation-results.operation-success_createVersion':
    '<Strong>{{title}}</Strong> sürüme eklendi',
  /** The text when a delete operation succeeded  */
  'panes.document-operation-results.operation-success_delete': 'Belge başarıyla silindi',
  /** The text when a discard changes operation succeeded  */
  'panes.document-operation-results.operation-success_discardChanges':
    'Son yayından bu yana yapılan tüm değişiklikler şimdi atıldı. Atılan taslak hala geçmişten kurtarılabilir',
  /** The text when a duplicate operation succeeded  */
  'panes.document-operation-results.operation-success_duplicate': 'Belge başarıyla çoğaltıldı',
  /** The text when a publish operation succeeded  */
  'panes.document-operation-results.operation-success_publish': 'Belge yayınlandı',
  /** The text when a publish operation succeeded in an anonymous version */
  'panes.document-operation-results.operation-success_publishVersion': 'Sürüm yayımlandı',
  /** The text when a restore operation succeeded  */
  'panes.document-operation-results.operation-success_restore':
    '<Strong>{{title}}</Strong> geri yüklendi',
  /** The text when an unpublish operation succeeded  */
  'panes.document-operation-results.operation-success_unpublish':
    'Belge yayından kaldırıldı. En son yayınlanan sürümden bir taslak oluşturuldu.',
  /** The text when an unpublish operation succeeded for a document in a release */
  'panes.document-operation-results.operation-success_unpublishVersion':
    'Sürüm, yayın yapıldığında yayından kaldırılacak',
  /** The document title shown when document title is "undefined" in operation message */
  'panes.document-operation-results.operation-undefined-title': 'Başlıksız',
  /** The loading message for the document not found pane */
  'panes.document-pane.document-not-found.loading': 'Belge yükleniyor…',
  /** The text of the document not found pane if the schema is known */
  'panes.document-pane.document-not-found.text':
    'Belge türü tanımlanmadı ve <Code>{{id}}</Code> tanımlayıcısı olan bir belge bulunamadı.',
  /** The title of the document not found pane if the schema is known */
  'panes.document-pane.document-not-found.title': 'Belge bulunamadı',
  /** The text of the document not found pane if the schema is not found */
  'panes.document-pane.document-unknown-type.text':
    'Bu belgenin <Code>{{documentType}}</Code> şema türü var, bu yerel içerik stüdyo şemasında bir tür olarak tanımlanmamış.',
  /** The title of the document not found pane if the schema is not found or unknown */
  'panes.document-pane.document-unknown-type.title':
    'Bilinmeyen belge türü: <Code>{{documentType}}</Code>',
  /** The title of the document not found pane if the schema is unknown */
  'panes.document-pane.document-unknown-type.without-schema.text':
    'Bu belge mevcut değil ve bunun için belirtilmiş bir şema türü yok.',
  /** The loading message shown while the document targeted by the selected variant is resolving */
  'panes.document-pane.variant-target.loading': 'Belge yükleniyor…',
  /** Default message shown while resolving the structure definition for an asynchronous node */
  'panes.resolving.default-message': 'Yükleniyor…',
  /** Message shown in place of the structure while a document opened from a link is being found in it */
  'panes.resolving.finding-document-message': 'Doküman yapıda bulunuyor…',
  /** Message shown while resolving the structure definition for an asynchronous node and it is taking a while (more than 5s) */
  'panes.resolving.slow-resolve-message': 'Hala yükleniyor…',
  /** The text to display when type is missing */
  'panes.unknown-pane-type.missing-type.text':
    'Yapı öğesi gerekli <Code>type</Code> özelliğinden yoksun.',
  /** The title of the unknown pane */
  'panes.unknown-pane-type.title': 'Bilinmeyen panel türü',
  /** The text to display when type is unknown */
  'panes.unknown-pane-type.unknown-type.text':
    '<Code>{{type}}</Code> türündeki yapı öğesi bilinen bir varlık değil.',

  /** The text for the "Open preview" action for a document */
  'production-preview.menu-item.title': 'Önizlemeyi aç',

  /** The text for the confirm button in the request permission dialog used in the permissions banner */
  'request-permission-dialog.confirm-button.text': 'İsteği gönder',
  /** The description text for the request permission dialog used in the permissions banner */
  'request-permission-dialog.description.text':
    'İsteğiniz proje yöneticisi(ler)ine gönderilecek. İsterseniz, bir not da ekleyebilirsiniz',
  /** The header/title for the request permission dialog used in the permissions banner */
  'request-permission-dialog.header.text': 'Düzenleme erişimi iste',
  /** The text describing the note input for the request permission dialog used in the permissions banner */
  'request-permission-dialog.note-input.description.text': 'İsterseniz, bir not ekleyebilirsiniz',
  /** The placeholder for the note input in the request permission dialog used in the permissions banner */
  'request-permission-dialog.note-input.placeholder.text': 'Not ekle...',
  /** The error/warning text in the request permission dialog when the user's request has been declined */
  'request-permission-dialog.warning.denied.text': 'Bu projeye erişim isteğiniz reddedildi.',
  /** The error/warning text in the request permission dialog when the user's request has been denied due to too many outstanding requests */
  'request-permission-dialog.warning.limit-reached.text':
    'Tüm projelerdeki rol istekleri için belirlenen limiti aştınız. Daha fazla istek göndermeden önce lütfen bekleyin veya yardım için bir yönetici ile iletişime geçin.',

  /** Label for button when status is saved */
  'status-bar.document-status-pulse.status.saved.text': 'Kaydedildi',
  /** Label for button when status is syncing */
  'status-bar.document-status-pulse.status.syncing.text': 'Kaydediliyor...',
  /** Accessibility label indicating when the document was last published, in relative time, eg "3 weeks ago" */
  'status-bar.publish-status-button.last-published-time.aria-label':
    'Son yayınlanma {{relativeTime}}',
  /** Text for tooltip showing explanation of timestamp/relative time, eg "Last published <RelativeTime/>" */
  'status-bar.publish-status-button.last-published-time.tooltip': 'Son yayınlanma <RelativeTime/>',
  /** Accessibility label indicating when the document was last updated, in relative time, eg "2 hours ago" */
  'status-bar.publish-status-button.last-updated-time.aria-label':
    'Son güncelleme {{relativeTime}}',
  /** Text for tooltip showing explanation of timestamp/relative time, eg "Last updated <RelativeTime/>" */
  'status-bar.publish-status-button.last-updated-time.tooltip': 'Son güncelleme <RelativeTime/>',
  /** Aria label for the button */
  'status-bar.review-changes-button.aria-label': 'Değişiklikleri incele',
  /** Label for button when status is saved */
  'status-bar.review-changes-button.status.saved.text': 'Kaydedildi!',
  /** Label for button when status is syncing */
  'status-bar.review-changes-button.status.syncing.text': 'Kaydediliyor...',
  /** Text for the secondary text for tooltip for the button */
  'status-bar.review-changes-button.tooltip.changes-saved': 'Değişiklikler kaydedildi',
  /** Primary text for tooltip for the button */
  'status-bar.review-changes-button.tooltip.text': 'Değişiklikleri incele',

  /** The text that appears in side the documentation link */
  'structure-error.docs-link.text': 'Dokümantasyona göz at',
  /** Labels the error message or error stack of the structure error screen */
  'structure-error.error.label': 'Hata',
  /** The header that appears at the top of the error screen */
  'structure-error.header.text': 'Yapıyı okurken bir hata ile karşılaşıldı',
  /** The text in the reload button to retry rendering the structure */
  'structure-error.reload-button.text': 'Yeniden Yükle',
  /** Labels the structure path of the structure error screen */
  'structure-error.structure-path.label': 'Yapı yolu',

  /** The aria label for the menu button in the timeline item */
  'timeline-item.menu-button.aria-label': 'Eylem menüsünü aç',
  /** The text for the tooltip in menu button the timeline item */
  'timeline-item.menu-button.tooltip': 'Eylemler',
  /** The text for the collapse action in the timeline item menu */
  'timeline-item.menu.action-collapse': 'Daralt',
  /** The text for the expand action in the timeline item menu */
  'timeline-item.menu.action-expand': 'Genişlet',
  /** The text for the published event menu tooltip when the release is not found */
  'timeline-item.not-found-release.tooltip': '"{{releaseId}}" id\'li sürüm bulunamadı',

  /** The text for the "Inline changes" action, which is used to toggle the visibility of content diffs inside inputs */
  'toggle-inline-changes.menu-item.title': 'Satır içi değişiklikler',
})
