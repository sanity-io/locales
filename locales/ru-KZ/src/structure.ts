import {removeUndefinedLocaleResources} from 'sanity'

export default removeUndefinedLocaleResources({
  /** Label for the "Copy document ID" menu item */
  'action.copy-document-id.label': 'Копировать ID документа',
  /** Tooltip for the copy actions dropdown button in the document panel header */
  'action.copy-document-url.label': 'Копировать',
  /** Label for the "Copy document URL" menu item */
  'action.copy-link-to-document.label': 'Копировать URL документа',
  /** Tooltip when action button is disabled because the operation is not ready   */
  'action.delete.disabled.not-ready': 'Операция не готова',
  /** Tooltip when action button is disabled because the document does not exist */
  'action.delete.disabled.nothing-to-delete': 'Этот документ еще не существует или уже удален',
  /** Tooltip when action button is disabled because the document exists in scheduled releases */
  'action.delete.disabled.scheduled-release':
    'Этот документ не может быть удален, так как он находится в запланированных релизах',
  /** Tooltip when action button is disabled because the selected release or variant does not contain this document */
  'action.delete.disabled.target-not-found':
    'Выбранный релиз или вариант не содержит этот документ',
  /** Label for the "Delete" document action button */
  'action.delete.label': 'Удалить',
  /** Label for the "Delete" document action while the document is being deleted */
  'action.delete.running.label': 'Удаление…',
  /** Tooltip when action is disabled because the document is linked to Canvas */
  'action.disabled-by-canvas.tooltip':
    'Некоторые действия с документом отключены для документов, связанных с Canvas',
  /** Message prompting the user to confirm discarding changes */
  'action.discard-changes.confirm-dialog.confirm-discard-changes':
    'Вы уверены, что хотите отменить все изменения с момента последней публикации?',
  /** Message prompting the user to confirm discarding changes */
  'action.discard-changes.confirm-dialog.confirm-discard-changes-draft':
    'Вы уверены, что хотите отменить все изменения и удалить этот черновик документа?',
  /**Header for the confirm discard dialog */
  'action.discard-changes.confirm-dialog.header.text': 'Отменить изменения?',
  /** Tooltip when action is disabled because the document has no unpublished changes */
  'action.discard-changes.disabled.no-change': 'В этом документе нет неопубликованных изменений',
  /** Tooltip when action is disabled because the document is not published */
  'action.discard-changes.disabled.not-published': 'Этот документ не опубликован',
  /** Tooltip when action button is disabled because the operation is not ready   */
  'action.discard-changes.disabled.not-ready': 'Операция не готова',
  /** Tooltip when action is disabled because the selected release or variant does not contain this document */
  'action.discard-changes.disabled.target-not-found':
    'Выбранный релиз или вариант не содержит этот документ',
  /** Label for the "Discard changes" document action */
  'action.discard-changes.label': 'Отменить изменения',
  /** Tooltip when action is disabled because the operation is not ready   */
  'action.duplicate.disabled.not-ready': 'Операция не готова',
  /** Tooltip when action is disabled because the document doesn't exist */
  'action.duplicate.disabled.nothing-to-duplicate':
    'Этот документ еще не существует, поэтому нет ничего для дублирования',
  /** Tooltip when action is disabled because the selected release or variant does not contain this document */
  'action.duplicate.disabled.target-not-found':
    'Выбранный релиз или вариант не содержит этот документ',
  /** Label for the "Duplicate" document action */
  'action.duplicate.label': 'Дублировать',
  /** Label for the "Duplicate" document action while the document is being duplicated */
  'action.duplicate.running.label': 'Дублирование…',
  /** Tooltip when publish button is disabled because the document is already published, and published time is unavailable.*/
  'action.publish.already-published.no-time-ago.tooltip': 'Уже опубликовано',
  /** Tooltip when publish button is disabled because the document is already published.*/
  'action.publish.already-published.tooltip': 'Опубликовано {{timeSincePublished}}',
  /** Tooltip when action is disabled because the version is published as part of its release */
  'action.publish.disabled.not-publishable': 'Эта версия публикуется в составе своего релиза',
  /** Tooltip when action is disabled because the studio is not ready.*/
  'action.publish.disabled.not-ready': 'Операция не готова',
  /** Tooltip when action is disabled because the selected release or variant does not contain this document */
  'action.publish.disabled.target-not-found':
    'Выбранный релиз или вариант не содержит этот документ',
  /** Label for action when there are pending changes.*/
  'action.publish.draft.label': 'Опубликовать',
  /** Label for the "Publish" document action */
  'action.publish.label': 'Опубликовать',
  /** Label for the "Publish" document action when the document has live edit enabled.*/
  'action.publish.live-edit.label': 'Опубликовать',
  /** Fallback tooltip for the "Publish" document action when publish is invoked for a document with live edit enabled.*/
  'action.publish.live-edit.publish-disabled':
    'Невозможно опубликовать, поскольку для этого типа документа включено редактирование в реальном времени',
  /** Tooltip for the "Publish" document action when the document has live edit enabled.*/
  'action.publish.live-edit.tooltip':
    'Для этого типа контента включено редактирование в реальном времени, и публикация происходит автоматически по мере внесения изменений',
  /** Tooltip when publish button is disabled because there are no changes.*/
  'action.publish.no-changes.tooltip': 'Нет неопубликованных изменений',
  /** Label for the "Publish" document action when there are no changes.*/
  'action.publish.published.label': 'Опубликовано',
  /** Label for the "Publish" document action while publish is being executed.*/
  'action.publish.running.label': 'Публикация…',
  /** Label for the "Publish" document action while publish is being executed.*/
  'action.publish.validation-in-progress.label': 'Проверка документа…',
  /** Toast description when trying to publish with validation errors */
  'action.publish.validation-issues-toast.description':
    'Пожалуйста, исправьте ошибки валидации перед публикацией',
  /** Toast title when trying to publish with validation errors */
  'action.publish.validation-issues-toast.title': 'Ошибки валидации',
  /** Tooltip when the "Publish" document action is disabled due to validation issues */
  'action.publish.validation-issues.tooltip':
    'Есть ошибки валидации, которые необходимо исправить перед публикацией этого документа',
  /** Tooltip when publish button is waiting for validation and async tasks to complete.*/
  'action.publish.waiting': 'Ожидание завершения задач перед публикацией',
  /** Message prompting the user to confirm that they want to restore to an earlier revision*/
  'action.restore.confirm.message': 'Вы уверены, что хотите восстановить этот документ?',
  /** Fallback tooltip for when user is looking at the initial revision */
  'action.restore.disabled.cannot-restore-initial': 'Вы не можете восстановить начальную версию',
  /** Label for the "Restore" document action */
  'action.restore.label': 'Восстановить',
  /** Default tooltip for the action */
  'action.restore.tooltip': 'Восстановить до этой версии',
  /** Tooltip when action is disabled because the version is already marked for unpublishing */
  'action.unpublish.disabled.already-unpublished':
    'Этот документ уже настроен на снятие с публикации',
  /** Tooltip when action is disabled because the document is not already published */
  'action.unpublish.disabled.not-published': 'Этот документ не опубликован',
  /** Tooltip when action is disabled because the operation is not ready   */
  'action.unpublish.disabled.not-ready': 'Операция не готова',
  /** Tooltip when action is disabled because the selected release or variant does not contain this document */
  'action.unpublish.disabled.target-not-found':
    'Выбранный релиз или вариант не содержит этот документ',
  /** Label for the "Unpublish" document action */
  'action.unpublish.label': 'Снять с публикации',
  /** Fallback tooltip for the Unpublish document action when publish is invoked for a document with live edit enabled.*/
  'action.unpublish.live-edit.disabled':
    'Для этого документа включено редактирование в реальном времени, поэтому его нельзя снять с публикации',

  /** Description for the archived release banner, rendered when viewing the history of a version document from the publihed view */
  'banners.archived-release.description':
    'Эта версия документа относится к архивированному релизу <VersionBadge>{{title}}</VersionBadge>',
  /** Description for the archived scheduled draft banner, rendered when viewing the history of a cardinality one release document */
  'banners.archived-scheduled-draft.description': 'Этот запланированный черновик архивирован',
  /** The explanation displayed when a user attempts to create a new draft document, but the draft model is not switched on */
  'banners.choose-new-document-destination.cannot-create-draft-document':
    'Невозможно создать черновик документа.',
  /** The explanation displayed when a user attempts to create a new published document, but the schema type doesn't support live-editing */
  'banners.choose-new-document-destination.cannot-create-published-document':
    'Невозможно создать опубликованный документ.',
  /** The prompt displayed when a user must select a different perspective in order to create a document */
  'banners.choose-new-document-destination.choose-destination':
    'Выберите назначение для этого документа:',
  /** The explanation displayed when a user attempts to create a new document in a release, but the selected release is inactive */
  'banners.choose-new-document-destination.release-inactive':
    'Релиз <VersionBadge>{{title}}</VersionBadge> не активен.',
  /** The text for the restore button on the deleted document banner */
  'banners.deleted-document-banner.restore-button.text': 'Восстановить последнюю версию',
  /** The text content for the deleted document banner */
  'banners.deleted-document-banner.text': 'Этот документ был удален.',
  /** The text content for the deprecated document type banner */
  'banners.deprecated-document-type-banner.text': 'Этот тип документа устарел.',
  /** The text for publish action for discarding the version */
  'banners.live-edit-draft-banner.discard.tooltip':
    'Отмените черновик, чтобы продолжить редактирование.',
  /** The text for publish action for the draft banner */
  'banners.live-edit-draft-banner.publish.tooltip':
    'Опубликуйте черновик, чтобы продолжить редактирование.',
  /** The text content for the live edit document when it's a draft */
  'banners.live-edit-draft-banner.text':
    'Тип <strong>{{schemaType}}</strong> имеет включенный <code>liveEdit</code>, но существует черновая версия этого документа. Опубликуйте или отмените черновик, чтобы продолжить его редактирование в реальном времени.',
  /** The label for the "compare draft" action */
  'banners.obsolete-draft.actions.compare-draft.text': 'Сравнить черновик',
  /** Tooltip when compare draft is disabled because the published document does not exist */
  'banners.obsolete-draft.actions.compare-draft.tooltip':
    'Опубликованный документ не существует, поэтому этот черновик нельзя сравнить.',
  /** The label for the "discard draft" action */
  'banners.obsolete-draft.actions.discard-draft.text': 'Отменить черновик',
  /** The label for the "publish draft" action */
  'banners.obsolete-draft.actions.publish-draft.text': 'Опубликовать черновик',
  /** The warning displayed when editing a document that has an obsolete draft because the draft model is not switched on */
  'banners.obsolete-draft.draft-model-inactive.text':
    'В рабочем пространстве не включены черновики, но существует черновая версия этого документа.',
  /** The text content for the paused scheduled draft banner */
  'banners.paused-scheduled-draft.text':
    'Расписание приостановлено на время редактирования. Нажмите «Запланировать», чтобы возобновить его, или выберите новую дату.',
  /** The text for the permission check banner if the user only has multiple roles, but they do not allow publishing this document */
  'banners.permission-check-banner.missing-permission_create_few': undefined, // 'Your roles <Roles/> do not have permission to publish this document.'
  /** The text for the permission check banner if the user only has multiple roles, but they do not allow publishing this document */
  'banners.permission-check-banner.missing-permission_create_many': undefined, // 'Your roles <Roles/> do not have permission to publish this document.'
  /** The text for the permission check banner if the user only has one role, and it does not allow publishing this document */
  'banners.permission-check-banner.missing-permission_create_one':
    'У вашей роли <Roles/> нет разрешения на публикацию этого документа.',
  /** The text for the permission check banner if the user only has multiple roles, but they do not allow publishing this document */
  'banners.permission-check-banner.missing-permission_create_other':
    'У ваших ролей <Roles/> нет разрешения на публикацию этого документа.',
  /** The text for the permission check banner if the user only has multiple roles, but they do not allow editing this document */
  'banners.permission-check-banner.missing-permission_update_few': undefined, // 'Your roles <Roles/> do not have permission to edit this document.'
  /** The text for the permission check banner if the user only has multiple roles, but they do not allow editing this document */
  'banners.permission-check-banner.missing-permission_update_many': undefined, // 'Your roles <Roles/> do not have permission to edit this document.'
  /** The text for the permission check banner if the user only has one role, and it does not allow editing this document */
  'banners.permission-check-banner.missing-permission_update_one':
    'У вашей роли <Roles/> нет разрешения на редактирование этого документа.',
  /** The text for the permission check banner if the user only has multiple roles, but they do not allow editing this document */
  'banners.permission-check-banner.missing-permission_update_other':
    'У ваших ролей <Roles/> нет разрешения на редактирование этого документа.',
  /** The pending text for the request permission button that appears for viewer roles */
  'banners.permission-check-banner.request-permission-button.sent':
    'Запрос на редактирование отправлен',
  /** The text for the request permission button that appears for viewer roles */
  'banners.permission-check-banner.request-permission-button.text':
    'Запросить доступ на редактирование',
  /** Description for the archived release banner, rendered when viewing the history of a version document from the published view */
  'banners.published-release.description':
    'Вы просматриваете документ только для чтения, который был опубликован как часть <VersionBadge>{{title}}</VersionBadge>. Его нельзя редактировать',
  /** Action that switches from the published perspective to drafts */
  'banners.published.see-draft.action': undefined, // 'View draft'
  /** Banner shown for non-live-edit documents with a published sibling in the published perspective */
  'banners.published.see-draft.text': undefined, // 'This is a published document. Switch to drafts to edit it.'
  /** The text for the reload button */
  'banners.reference-changed-banner.reason-changed.reload-button.text': 'Перезагрузить ссылку',
  /** The text for the reference change banner if the reason is that the reference has been changed */
  'banners.reference-changed-banner.reason-changed.text':
    'Эта ссылка изменилась с тех пор, как вы ее открыли.',
  /** The text for the close button */
  'banners.reference-changed-banner.reason-removed.close-button.text': 'Закрыть ссылку',
  /** The text for the reference change banner if the reason is that the reference has been deleted */
  'banners.reference-changed-banner.reason-removed.text':
    'Эта ссылка была удалена с тех пор, как вы ее открыли.',
  /** The text that appears for the action button to add the current document to the global bundle, this happens when user is viewing an anonymous bundle */
  'banners.release.action.add-to-bundle': 'Добавить в пакет',
  /** The text that appears for the action button to add the current document to the global release */
  'banners.release.action.add-to-release': 'Добавить в релиз',
  /** The text that appears for the action button to add the current document to the global release */
  'banners.release.action.open-to-edit': 'Открыть релиз для редактирования',
  /** Toast description in case an error occurs when adding a document to a release  */
  'banners.release.error.description':
    'Произошла ошибка при добавлении документа в релиз: {{message}}',
  /** Toast title in case an error occurs when adding a document to a release  */
  'banners.release.error.title': 'Ошибка добавления документа в релиз',
  /** The kind of an agent bundle, before its chip in the not-in-release banner */
  'banners.release.lead.bundle': undefined, // 'bundle'
  /**
   * The word before a release's chip in the release banners ("the release [Winter sale]"). The chip renders it on one line
   * with the name, so the sentences leave it out.
   */
  'banners.release.lead.release': undefined, // 'release'
  /** The text for the banner that appears when a document only has versions but is in a draft or published pinned release */
  'banners.release.navigate-to-edit-description': 'Документ существует только в',
  /** The text for the banner that appears when a document only has versions but is in a draft or published pinned release */
  'banners.release.navigate-to-edit-description-end_few': undefined, // 'releases'
  /** The text for the banner that appears when a document only has versions but is in a draft or published pinned release */
  'banners.release.navigate-to-edit-description-end_many': undefined, // 'releases'
  /** The text for the banner that appears when a document only has versions but is in a draft or published pinned release */
  'banners.release.navigate-to-edit-description-end_one': 'релизе',
  /** The text for the banner that appears when a document only has versions but is in a draft or published pinned release */
  'banners.release.navigate-to-edit-description-end_other': 'релизах',
  /** The text for the banner that appears when there are multiple versions but no drafts or published, more than one extra releases */
  'banners.release.navigate-to-edit-description-multiple_few': undefined, // 'This document is part of the <VersionBadge/> release and {{count}} more releases'
  /** The text for the banner that appears when there are multiple versions but no drafts or published, more than one extra releases */
  'banners.release.navigate-to-edit-description-multiple_many': undefined, // 'This document is part of the <VersionBadge/> release and {{count}} more releases'
  /** The text for the banner that appears when there are multiple versions but no drafts or published, only one extra releases */
  'banners.release.navigate-to-edit-description-multiple_one':
    'Этот документ входит в релиз <VersionBadge/> и еще в {{count}} релиз.',
  /** The text for the banner that appears when there are multiple versions but no drafts or published, more than one extra releases */
  'banners.release.navigate-to-edit-description-multiple_other':
    'Этот документ входит в релиз <VersionBadge/> и еще в другие релизы ({{count}})',
  /** The text for the banner that appears when a document is not part of any release
   * @deprecated – no longer in use
   * */
  'banners.release.navigate-to-edit-description-none': 'Этот документ не входит ни в один релиз',
  /** The text for the banner that appears when a document only has one version but is in a draft or published pinned release */
  'banners.release.navigate-to-edit-description-single':
    'Этот документ входит в релиз <VersionBadge/>',
  /** The text for the banner that appears when a document is not in the current global release */
  'banners.release.not-in-release': 'Не входит в релиз <VersionBadge>{{title}}</VersionBadge>.',
  /** The not-in-release banner with Variants on, for a scheduled release: it can't take new documents, so there is no "yet" */
  'banners.release.not-in-release-scheduled': undefined, // 'This document isn\'t in the <VersionBadge>{{title}}</VersionBadge>.'
  /** The not-in-release banner with Variants on: the chip carries the kind ("release") before the name */
  'banners.release.not-in-release-yet': undefined, // 'This document isn\'t in the <VersionBadge>{{title}}</VersionBadge> yet.'
  /** Description of toast that will appear in case of latency between the user adding a document to a release and the UI reflecting it */
  'banners.release.waiting.description':
    'Пожалуйста, подождите, пока документ будет добавлен в релиз. Это не должно занять более нескольких секунд.',
  /** Title of toast that will appear in case of latency between the user adding a document to a release and the UI reflecting it */
  'banners.release.waiting.title': 'Добавление документа в релиз…',
  /** The text for the revision not found banner */
  'banners.revision-not-found.description':
    'Мы не смогли найти выбранную версию документа, пожалуйста, выберите другую запись из списка истории.',
  /** The text content for the scheduled draft override banner */
  'banners.scheduled-draft-override-banner.text':
    'Для этого документа существует запланированный черновик. Если вы опубликуете изменения сейчас, они будут перезаписаны, когда будет выполнено расписание.',
  /** The text content for the unpublished document banner when is part of a release */
  'banners.unpublished-release-banner.text':
    'Этот документ будет снят с публикации в рамках релиза <VersionBadge>{{title}}</VersionBadge>.',
  /** The text content for the unpublished document banner letting the user know that the current published version is being shown */
  'banners.unpublished-release-banner.text-with-published':
    'Показана текущая <strong>опубликованная</strong> версия:',
  /** The text that appears for the action button to add the current document to the selected variant */
  'banners.variant.action.add-to-variant': 'Создать вариант',
  /** The action on the variant-not-found banner: clears the selected variant, back to the Default content */
  'banners.variant.action.back-to-default': undefined, // 'Back to Default'
  /**
   * The variant banner's action while the document inventory is open: a link at the end of the
   * banner's sentence that opens the inventory's Create variant form, filled in for the variant
   */
  'banners.variant.action.create-in-document-inventory': undefined, // 'Create it in the document inventory.'
  /** The action on the banner of a scheduled (locked) release: opens the release in the Releases tool */
  'banners.variant.action.open-release': undefined, // 'Open release'
  /** The action on the Published banner when the selected variant has a draft: switches to Drafts, keeping the variant */
  'banners.variant.action.switch-to-drafts': undefined, // 'Switch to Drafts'
  /**
   * The text for the banner that appears when the selected variant matches no variant definition
   * @deprecated no longer in use
   */
  'banners.variant.definition-not-found':
    'Выбранный вариант <VariantName>{{name}}</VariantName> не найден.',
  /** The text for the banner that appears when the selected variant matches no variant definition (it was deleted, or the URL names one that never existed) */
  'banners.variant.definition-not-found-unknown': undefined, // 'The selected variant no longer exists.'
  /** Toast description in case an error occurs when adding a document to a variant */
  'banners.variant.error.description':
    'Произошла ошибка при добавлении документа в вариант: {{message}}',
  /** Toast title in case an error occurs when adding a document to a variant */
  'banners.variant.error.title': 'Ошибка добавления документа в вариант',
  /**
   * Added after the variant banner's sentence while the Create variant form in the document
   * inventory is open for the variant: the banner drops its own Create action and points to the
   * form instead
   */
  'banners.variant.finish-in-document-inventory': undefined, // 'Finish creating it in the document inventory.'
  /** The word before a variant's chip in the variant banners ("the variant [Alpha]"), kept on one line with the chip */
  'banners.variant.lead.variant': undefined, // 'variant'
  /**
   * The text for the banner that appears when a document is not in the selected variant
   * @deprecated no longer in use. Kept with its original tags: published translations still carry
   * them, so reusing the key with other tags would break those locales.
   */
  'banners.variant.not-in-variant':
    'Для <VariantBadge>{{variantTitle}}</VariantBadge> нет документа варианта <PerspectiveTitle>{{perspectiveTitle}}</PerspectiveTitle>.',
  /**
   * The text for the banner that appears in Drafts when the document has no draft for the selected variant.
   * `VariantBadge` renders the word "variant" and the variant's chip.
   */
  'banners.variant.not-in-variant-drafts': undefined, // 'This document has no draft for the <VariantBadge>{{variantTitle}}</VariantBadge> yet. Create one to start editing.'
  /** The variant banner in a scheduled release, which is locked. `ReleaseBadge` renders the word "release" and the release's chip */
  'banners.variant.not-in-variant-locked-release': undefined, // 'The scheduled <ReleaseBadge>{{releaseTitle}}</ReleaseBadge> is locked. Unschedule it to add a version for the <VariantBadge>{{variantTitle}}</VariantBadge>.'
  /** The variant banner in Published, for a document without Drafts (live edit, or drafts off): the variant is created in place */
  'banners.variant.not-in-variant-published': undefined, // 'This document has no published version for the <VariantBadge>{{variantTitle}}</VariantBadge> yet. Create one to start editing.'
  /** The variant banner in Published when the variant has no draft either: the action creates the draft and switches to Drafts */
  'banners.variant.not-in-variant-published-create-in-drafts': undefined, // 'This document has no published version for the <VariantBadge>{{variantTitle}}</VariantBadge> yet. Create one in <DraftsBadge>{{draftsTitle}}</DraftsBadge> to start editing.'
  /** The variant banner in Published when the variant has a draft: the action switches to Drafts */
  'banners.variant.not-in-variant-published-switch-to-drafts': undefined, // 'This document has no published version for the <VariantBadge>{{variantTitle}}</VariantBadge> yet. Its draft is in <DraftsBadge>{{draftsTitle}}</DraftsBadge>.'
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
  'banners.variant.statement.no-draft': undefined, // 'This document has no draft for the <VariantBadge>{{variantTitle}}</VariantBadge> yet.'
  /** The variant banner's sentence in Published without its instruction, followed by the link into the document inventory */
  'banners.variant.statement.no-published-version': undefined, // 'This document has no published version for the <VariantBadge>{{variantTitle}}</VariantBadge> yet.'
  /** The variant banner's sentence in an open release without its instruction, followed by the link into the document inventory */
  'banners.variant.statement.no-release-version': undefined, // 'This document has no version for the <VariantBadge>{{variantTitle}}</VariantBadge> in the <ReleaseBadge>{{releaseTitle}}</ReleaseBadge> yet.'
  /** The variant banner's sentence in an ASAP release without its instruction, followed by the link into the document inventory */
  'banners.variant.statement.no-release-version-asap': undefined, // 'This document has no version for the <VariantBadge>{{variantTitle}}</VariantBadge> in the ASAP <ReleaseBadge>{{releaseTitle}}</ReleaseBadge> yet.'
  /** The variant banner's sentence in an undecided release without its instruction, followed by the link into the document inventory */
  'banners.variant.statement.no-release-version-undecided': undefined, // 'This document has no version for the <VariantBadge>{{variantTitle}}</VariantBadge> in the undecided <ReleaseBadge>{{releaseTitle}}</ReleaseBadge> yet.'
  /** Description of toast that will appear while the document is added to the variant */
  'banners.variant.waiting.description':
    'Пожалуйста, подождите, пока документ будет добавлен в вариант. Это не должно занять более нескольких секунд.',
  /** Title of toast that will appear while the document is added to the variant */
  'banners.variant.waiting.title': 'Добавление документа в вариант…',

  /** Browser/tab title when creating a new document of a given type */
  'browser-document-title.new-document': 'Новый {{schemaType}}',
  /** Browser/tab title when editing a document where the title cannot be resolved from preview configuration */
  'browser-document-title.untitled-document': 'Без названия',

  /** The action menu button aria-label */
  'buttons.action-menu-button.aria-label': 'Открыть действия документа',
  /** The action menu button tooltip */
  'buttons.action-menu-button.tooltip': 'Действия с документом',
  /** The aria-label for the collapse pane button on the document panel header */
  'buttons.focus-pane-button.aria-label.collapse':
    'Выйти из режима фокусировки (показать навигацию)',
  /** The aria-label for the focus pane button on the document panel header */
  'buttons.focus-pane-button.aria-label.focus': 'Войти в режим фокусировки (скрыть навигацию)',
  /** The tooltip for the collapse pane button on the document panel header */
  'buttons.focus-pane-button.tooltip.collapse': 'Выйти из режима фокусировки',
  /** The tooltip for the focus pane button on the document panel header */
  'buttons.focus-pane-button.tooltip.focus': 'Войти в режим фокусировки',
  /** The aria-label for the split pane button on the document panel header */
  'buttons.split-pane-button.aria-label': 'Разделить панель справа',
  /** The tool tip for the split pane button on the document panel header */
  'buttons.split-pane-button.tooltip': 'Разделить панель справа',
  /** The title for the close button on the split pane on the document panel header */
  'buttons.split-pane-close-button.title': 'Закрыть разделенную панель',
  /** The title for the close group button on the split pane on the document panel header */
  'buttons.split-pane-close-group-button.title': 'Закрыть группу панелей',

  /** The text for the canvas linked banner action button */
  'canvas.banner.edit-in-canvas-action': 'Редактировать в Canvas',
  /** The text for the canvas linked banner when the document in editable mode*/
  'canvas.banner.editable.linked-text': 'Этот документ можно редактировать в Canvas.',
  /** The description for the canvas linked banner popover in editable mode*/
  'canvas.banner.editable.popover-description':
    'Canvas позволяет свободно писать, а затем обновлять контент в Studio без ручного копирования из поля в поле.',
  /** The heading for the canvas linked banner popover in editable mode*/
  'canvas.banner.editable.popover-heading': 'Свободное письмо',
  /** The text for the canvas linked banner when the document is a draft */
  'canvas.banner.linked-text.draft': 'Этот черновик документа связан с Canvas',
  /** The text for the canvas linked banner when the document is a live document */
  'canvas.banner.linked-text.published': 'Этот опубликованный документ связан с Canvas',
  /** The text for the canvas linked banner when the document is a version document */
  'canvas.banner.linked-text.version': 'Эта версия документа связана с Canvas',
  /** The text for the canvas linked banner popover button */
  'canvas.banner.popover-button-text': 'Узнать больше',
  /** The description for the canvas linked banner popover */
  'canvas.banner.popover-description':
    'Canvas позволяет писать в редакторе свободной формы, а текст по мере ввода автоматически превращается в структурированный контент в Studio.',
  /** The heading for the canvas linked banner popover */
  'canvas.banner.popover-heading': 'Сначала идея',

  /** The description for the changes banner */
  'changes.banner.description':
    'Показана история версии <strong>{{perspective}}</strong> этого документа.',
  /** The tooltip for the changes banner */
  'changes.banner.tooltip':
    'Этот вид показывает изменения, произошедшие в определенной версии этого документа. Выберите другую версию, чтобы увидеть ее изменения',
  /** The label used in the changes inspector for the from selector */
  'changes.from.label': 'От',
  'changes.tab.history': 'История',
  'changes.tab.review-changes': 'Просмотр изменений',
  /** The label used in the changes inspector for the to selector */
  'changes.to.label': 'До',

  /** The error message shown when the specified document comparison mode is not supported */
  'compare-version.error.invalidModeParam':
    '"{{input}}" не является поддерживаемым режимом сравнения документов.',
  /** The error message shown when the next document for comparison could not be extracted from the URL */
  'compare-version.error.invalidNextDocumentParam': 'Параметр следующего документа недействителен.',
  /** The error message shown when the document comparison URL could not be parsed */
  'compare-version.error.invalidParams.title': 'Невозможно сравнить документы',
  /** The error message shown when the previous document for comparison could not be extracted from the URL */
  'compare-version.error.invalidPreviousDocumentParam':
    'Параметр предыдущего документа недействителен.',
  /** The error message shown when releases failed to load */
  'compare-version.error.loadReleases.title': 'Не удалось загрузить релизы',
  /** The error message shown when document versions or variants failed to load */
  'compare-version.error.loadVersions.title': 'Не удалось загрузить версии',

  /** The title used when comparing versions of a document, with Content Variants on */
  'compare-versions.comparison-view.title': undefined, // 'Comparison view'
  /** The next side of Compare versions before a version is picked to compare with */
  'compare-versions.empty.description': undefined, // 'Pick a version above to compare with'
  /** The text for the tooltip when the "Compare versions" action for a document is disabled */
  'compare-versions.menu-item.disabled-reason': 'Нет других версий этого документа для сравнения.',
  /** The text for the "Compare versions" action for a document */
  'compare-versions.menu-item.title': 'Сравнить версии',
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
  'compare-versions.status.draft': 'Черновик',
  /** The string used to label published documents */
  'compare-versions.status.published': 'Опубликовано',
  /** The title used when comparing versions of a document */
  'compare-versions.title': 'Сравнение версий',

  /** The text in the "Cancel" button in the confirm delete dialog that cancels the action and closes the dialog */
  'confirm-delete-dialog.cancel-button.text': 'Отмена',
  /** Used in `confirm-delete-dialog.cdr-summary.title` */
  'confirm-delete-dialog.cdr-summary.document-count_few': undefined, // '{{count}} documents'
  /** Used in `confirm-delete-dialog.cdr-summary.title` */
  'confirm-delete-dialog.cdr-summary.document-count_many': undefined, // '{{count}} documents'
  /** Used in `confirm-delete-dialog.cdr-summary.title` */
  'confirm-delete-dialog.cdr-summary.document-count_one': '1 документ',
  /** Used in `confirm-delete-dialog.cdr-summary.title` */
  'confirm-delete-dialog.cdr-summary.document-count_other': 'Документов: {{count}}',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'confirm-delete-dialog.cdr-summary.subtitle_few': undefined, // 'Datasets: {{datasets}}'
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'confirm-delete-dialog.cdr-summary.subtitle_many': undefined, // 'Datasets: {{datasets}}'
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'confirm-delete-dialog.cdr-summary.subtitle_one': 'Набор данных: {{datasets}}',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'confirm-delete-dialog.cdr-summary.subtitle_other': 'Наборы данных: {{datasets}}',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'confirm-delete-dialog.cdr-summary.subtitle_unavailable_few': undefined, // 'Unavailable datasets'
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'confirm-delete-dialog.cdr-summary.subtitle_unavailable_many': undefined, // 'Unavailable datasets'
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'confirm-delete-dialog.cdr-summary.subtitle_unavailable_one': 'Недоступный набор данных',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'confirm-delete-dialog.cdr-summary.subtitle_unavailable_other': 'Недоступные наборы данных',
  /** The text that appears in the title `<summary>` that includes the list of CDRs (plural) */
  'confirm-delete-dialog.cdr-summary.title_few': undefined, // '{{documentCount}} in {{count}} datasets'
  /** The text that appears in the title `<summary>` that includes the list of CDRs (plural) */
  'confirm-delete-dialog.cdr-summary.title_many': undefined, // '{{documentCount}} in {{count}} datasets'
  /** The text that appears in the title `<summary>` that includes the list of CDRs (singular) */
  'confirm-delete-dialog.cdr-summary.title_one': '{{documentCount}} в другом наборе данных',
  /** The text that appears in the title `<summary>` that includes the list of CDRs (plural) */
  'confirm-delete-dialog.cdr-summary.title_other':
    '{{documentCount}} в других наборах данных ({{count}})',
  /** Appears when hovering over the copy button to copy */
  'confirm-delete-dialog.cdr-table.copy-id-button.tooltip': 'Скопировать ID в буфер обмена',
  /** The header for the dataset column in the list of cross-dataset references found */
  'confirm-delete-dialog.cdr-table.dataset.label': 'Набор данных',
  /** The header for the document ID column in the list of cross-dataset references found */
  'confirm-delete-dialog.cdr-table.document-id.label': 'ID документа',
  /** The toast title when the copy button has been clicked but copying failed */
  'confirm-delete-dialog.cdr-table.id-copied-toast.title-failed':
    'Не удалось скопировать идентификатор документа',
  /** The header for the project ID column in the list of cross-dataset references found */
  'confirm-delete-dialog.cdr-table.project-id.label': 'ID проекта',
  /** The text in the "Delete anyway" button in the confirm delete dialog that confirms the action */
  'confirm-delete-dialog.confirm-anyway-button.text_delete': 'Все равно удалить все версии',
  /** The text in the "Delete anyway" button when the document has multiple versions */
  'confirm-delete-dialog.confirm-anyway-button.text_delete_few': undefined, // 'Delete all versions anyway'
  /** The text in the "Delete anyway" button when the document has multiple versions */
  'confirm-delete-dialog.confirm-anyway-button.text_delete_many': undefined, // 'Delete all versions anyway'
  /** The text in the "Delete anyway" button when the document only has a single version */
  'confirm-delete-dialog.confirm-anyway-button.text_delete_one': 'Все равно удалить',
  /** The text in the "Delete anyway" button when the document has multiple versions */
  'confirm-delete-dialog.confirm-anyway-button.text_delete_other': 'Все равно удалить все версии',
  /** The text in the "Unpublish anyway" button in the confirm delete dialog that confirms the action */
  'confirm-delete-dialog.confirm-anyway-button.text_unpublish': 'Снять с публикации в любом случае',
  /** The text in the "Delete now" button in the confirm delete dialog that confirms the action */
  'confirm-delete-dialog.confirm-button.text_delete': 'Удалить все версии',
  /** The text in the "Delete now" button when the document has multiple versions */
  'confirm-delete-dialog.confirm-button.text_delete_few': undefined, // 'Delete all versions'
  /** The text in the "Delete now" button when the document has multiple versions */
  'confirm-delete-dialog.confirm-button.text_delete_many': undefined, // 'Delete all versions'
  /** The text in the "Delete now" button when the document only has a single version */
  'confirm-delete-dialog.confirm-button.text_delete_one': 'Удалить документ',
  /** The text in the "Delete now" button when the document has multiple versions */
  'confirm-delete-dialog.confirm-button.text_delete_other': 'Удалить все версии',
  /** The text in the "Unpublish now" button in the confirm delete dialog that confirms the action */
  'confirm-delete-dialog.confirm-button.text_unpublish': 'Снять с публикации сейчас',
  /** If no referring documents are found, this text appears above the cancel and confirmation buttons */
  'confirm-delete-dialog.confirmation.text_delete':
    'Вы уверены, что хотите удалить все версии этого документа?',
  /** The confirmation text when the document has multiple versions */
  'confirm-delete-dialog.confirmation.text_delete_few': undefined, // 'Are you sure you want to delete all the versions of this document?'
  /** The confirmation text when the document has multiple versions */
  'confirm-delete-dialog.confirmation.text_delete_many': undefined, // 'Are you sure you want to delete all the versions of this document?'
  /** The confirmation text when the document only has a single version */
  'confirm-delete-dialog.confirmation.text_delete_one':
    'Вы уверены, что хотите удалить этот документ?',
  /** The confirmation text when the document has multiple versions */
  'confirm-delete-dialog.confirmation.text_delete_other':
    'Вы уверены, что хотите удалить все версии этого документа?',
  /** If no referring documents are found, this text appears above the cancel and confirmation buttons */
  'confirm-delete-dialog.confirmation.text_unpublish':
    'Вы уверены, что хотите снять с публикации «<DocumentTitle/>»?',
  /** The text body of the error dialog. */
  'confirm-delete-dialog.error.message.text':
    'Произошла ошибка при загрузке ссылающихся документов.',
  /** The text in the retry button of the confirm delete dialog if an error occurred. */
  'confirm-delete-dialog.error.retry-button.text': 'Повторить',
  /** The header of the confirm delete dialog if an error occurred while the confirm delete dialog was open. */
  'confirm-delete-dialog.error.title.text': 'Ошибка',
  /** The header of the confirm delete dialog */
  'confirm-delete-dialog.header.text_delete': 'Удалить документ?',
  /** The header of the confirm delete dialog */
  'confirm-delete-dialog.header.text_unpublish': 'Снять документ с публикации?',
  /** The text that appears while the referring documents are queried */
  'confirm-delete-dialog.loading.text': 'Поиск ссылающихся документов…',
  /** Shown if there are references to other documents but the user does not have the permission to see the relevant document IDs */
  'confirm-delete-dialog.other-reference-count.title_few': undefined, // '{{count}} other references not shown'
  /** Shown if there are references to other documents but the user does not have the permission to see the relevant document IDs */
  'confirm-delete-dialog.other-reference-count.title_many': undefined, // '{{count}} other references not shown'
  /** Shown if there are references to other documents but the user does not have the permission to see the relevant document IDs */
  'confirm-delete-dialog.other-reference-count.title_one': '1 другая ссылка не показана',
  /** Shown if there are references to other documents but the user does not have the permission to see the relevant document IDs */
  'confirm-delete-dialog.other-reference-count.title_other': 'Другие ссылки не показаны: {{count}}',
  /** Text in the tooltip of this component if hovering over the info icon */
  'confirm-delete-dialog.other-reference-count.tooltip':
    'Мы не можем отобразить метаданные для этих ссылок из-за отсутствия токена доступа для связанных наборов данных.',
  /** Appears when unable to render a document preview in the referring document list */
  'confirm-delete-dialog.preview-item.preview-unavailable.subtitle': 'ID: {{documentId}}',
  /** Appears when unable to render a document preview in the referring document list */
  'confirm-delete-dialog.preview-item.preview-unavailable.title':
    'Предварительный просмотр недоступен',
  /** Warns the user of affects to other documents if the action is confirmed (delete) */
  'confirm-delete-dialog.referential-integrity-disclaimer.text_delete':
    'Если вы удалите этот документ, документы, которые на него ссылаются, больше не смогут получить к нему доступ.',
  /** Warns the user of affects to other documents if the action is confirmed (unpublish) */
  'confirm-delete-dialog.referential-integrity-disclaimer.text_unpublish':
    'Если вы снимете этот документ с публикации, документы, которые на него ссылаются, больше не смогут получить к нему доступ.',
  /** Tells the user the count of how many other referring documents there are before listing them. (plural) */
  'confirm-delete-dialog.referring-document-count.text_few': undefined, // '{{count}} documents refer to “<DocumentTitle/>”'
  /** Tells the user the count of how many other referring documents there are before listing them. (plural) */
  'confirm-delete-dialog.referring-document-count.text_many': undefined, // '{{count}} documents refer to “<DocumentTitle/>”'
  /** Tells the user the count of how many other referring documents there are before listing them. (singular) */
  'confirm-delete-dialog.referring-document-count.text_one':
    '1 документ ссылается на «<DocumentTitle/>»',
  /** Tells the user the count of how many other referring documents there are before listing them. (plural) */
  'confirm-delete-dialog.referring-document-count.text_other':
    'Документов, ссылающихся на «<DocumentTitle/>»: {{count}}',
  /** Describes the list of documents that refer to the one trying to be deleted (delete) */
  'confirm-delete-dialog.referring-documents-descriptor.text_delete':
    'Возможно, вы не сможете удалить «<DocumentTitle/>», потому что на него ссылаются следующие документы:',
  /** Describes the list of documents that refer to the one trying to be deleted (unpublish) */
  'confirm-delete-dialog.referring-documents-descriptor.text_unpublish':
    'Возможно, вы не сможете снять с публикации «<DocumentTitle/>», потому что на него ссылаются следующие документы:',

  /** The text for the cancel button in the confirm dialog used in document action shortcuts if none is provided */
  'confirm-dialog.cancel-button.fallback-text': 'Отмена',
  /** The text for the confirm button in the confirm dialog used in document action shortcuts if none is provided */
  'confirm-dialog.confirm-button.fallback-text': 'Подтвердить',

  /** For the default structure definition, the title for the "Content" pane */
  'default-definition.content-title': 'Контент',

  /** The text shown if there was an error while getting the document's title via a preview value */
  'doc-title.error.text': 'Ошибка: {{errorMessage}}',
  /** The text shown if the preview value for a document is non-existent or empty */
  'doc-title.fallback.text': 'Без названия',
  /** The text shown if a document's title via a preview value cannot be determined due to an unknown schema type */
  'doc-title.unknown-schema-type.text': 'Неизвестный тип схемы: {{schemaType}}',

  /** Accessibility label for the close button of the "Inspect" inspector */
  'document-inspector.close-button.aria-label': undefined, // 'Close inspector'
  /** Tooltip text shown for the close button of the document inspector */
  'document-inspector.close-button.tooltip': 'Закрыть',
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
  'document-inspector.dialog.title': 'Инспектирование <DocumentTitle/>',
  /**
   * The title shown in the dialog header, when the document being inspected is not created yet/has no value
   * @deprecated no longer in use
   */
  'document-inspector.dialog.title-no-value': 'Нет значения',
  /** Accessibility label for the close button shown when an inspector panel failed to render */
  'document-inspector.error.close-button.aria-label': 'Закрыть панель',
  /** Text explaining that the inspector panel failed to render */
  'document-inspector.error.description': 'При отображении этой панели произошла ошибка.',
  /** Label for the button that attempts to render the inspector panel again */
  'document-inspector.error.retry-button.text': 'Повторить',
  /** The title shown in the inspector panel header when the panel failed to render */
  'document-inspector.error.title': 'Что-то пошло не так',
  /** Title of the "Inspect" inspector, shown in its header and in the menu item that opens it */
  'document-inspector.menu-item.title': 'Инспектировать',
  /** the placeholder text for the search input of the "Inspect" inspector */
  'document-inspector.search.placeholder': 'Поиск',
  /** The "parsed" view mode, meaning the JSON is searchable, collapsible etc */
  'document-inspector.view-mode.parsed': 'Разобранный',
  /** The "raw" view mode, meaning the JSON is presented syntax-highlighted, but with no other features - optimal for copying */
  'document-inspector.view-mode.raw-json': 'Исходный JSON',

  /** Placeholder of the filter input in the variants and releases menus of the document header */
  'document-panel-navigation.filter-placeholder': undefined, // 'Find'
  /** Label of the releases menu trigger in the document header when no release is selected */
  'document-panel-navigation.releases.button.text': undefined, // 'Releases'
  /** Placeholder of the search field in the releases menu of the document header */
  'document-panel-navigation.releases.filter-placeholder': undefined, // 'Search releases…'
  /** A scheduled release in the releases menu of the document header: its title and publish date */
  'document-panel-navigation.releases.item.title-with-date': undefined, // '{{title}} · {{date}}'
  /** Section header listing the releases the document can be added to, when it is in none yet */
  'document-panel-navigation.releases.section.add-to': undefined, // 'Add this document to'
  /** Section header listing the releases the document can be added to, below the ones it is already in */
  'document-panel-navigation.releases.section.add-to-more': undefined, // 'Add to more releases'
  /**
   * Section header listing the releases the document has a version in
   * @deprecated no longer in use
   */
  'document-panel-navigation.releases.section.in-releases_few': undefined, // 'In {{count}} releases'
  /**
   * Section header listing the releases the document has a version in
   * @deprecated no longer in use
   */
  'document-panel-navigation.releases.section.in-releases_many': undefined, // 'In {{count}} releases'
  /**
   * Section header listing the releases the document has a version in
   * @deprecated no longer in use
   */
  'document-panel-navigation.releases.section.in-releases_one': undefined, // 'In {{count}} release'
  /**
   * Section header listing the releases the document has a version in
   * @deprecated no longer in use
   */
  'document-panel-navigation.releases.section.in-releases_other': undefined, // 'In {{count}} releases'
  /**
   * Tooltip on the "In 0 releases" section header of the releases menu in the document header
   * @deprecated no longer in use
   */
  'document-panel-navigation.releases.section.no-releases-tooltip': undefined, // 'This document isn\'t in any release yet. Pick one below to add it.'
  /**
   * Section header listing the releases the document has no version in
   * @deprecated no longer in use
   */
  'document-panel-navigation.releases.section.other': undefined, // 'Other releases'
  /** Section header listing the releases the document has a version in, with how many */
  'document-panel-navigation.releases.section.with-document': undefined, // 'Releases with this document ({{count}})'
  /** Label of the scheduled drafts menu trigger in the document header when none is open */
  'document-panel-navigation.scheduled-drafts.button.text': undefined, // 'Scheduled drafts'
  /** Placeholder of the search field in the scheduled drafts menu of the document header */
  'document-panel-navigation.scheduled-drafts.filter-placeholder': undefined, // 'Search scheduled drafts…'
  /** Section header listing the dates the scheduled drafts of the document go out */
  'document-panel-navigation.scheduled-drafts.section.scheduled-for': undefined, // 'Scheduled for'
  /** Label of the variants menu trigger in the document header when no variant is selected */
  'document-panel-navigation.variants.button.text': undefined, // 'Variants'
  /** Placeholder of the search field in the variants menu of the document header */
  'document-panel-navigation.variants.filter-placeholder': undefined, // 'Search variant definitions…'
  /**
   * Section header listing the variants the document has versions in
   * @deprecated no longer in use
   */
  'document-panel-navigation.variants.section.has-variants_few': undefined, // 'Has {{count}} variants'
  /**
   * Section header listing the variants the document has versions in
   * @deprecated no longer in use
   */
  'document-panel-navigation.variants.section.has-variants_many': undefined, // 'Has {{count}} variants'
  /**
   * Section header listing the variants the document has versions in
   * @deprecated no longer in use
   */
  'document-panel-navigation.variants.section.has-variants_one': undefined, // 'Has {{count}} variant'
  /**
   * Section header listing the variants the document has versions in
   * @deprecated no longer in use
   */
  'document-panel-navigation.variants.section.has-variants_other': undefined, // 'Has {{count}} variants'
  /**
   * Tooltip on the "Has no variants" section header of the variants menu in the document header
   * @deprecated no longer in use
   */
  'document-panel-navigation.variants.section.no-variants-tooltip': undefined, // 'This document doesn\'t have any variants yet. Pick one below to create a variant'
  /** Section header listing the variants the document has versions in, with how many */
  'document-panel-navigation.variants.section.of-document': undefined, // 'Variants of this document ({{count}})'
  /** Section header listing the variants the document has no version in */
  'document-panel-navigation.variants.section.other': undefined, // 'Other variants'
  /** Tooltip on the version count of a variants menu item. `{{bundles}}` lists the bundle titles */
  'document-panel-navigation.variants.versions-tooltip_few': undefined, // '{{count}} versions: {{bundles}}'
  /** Tooltip on the version count of a variants menu item. `{{bundles}}` lists the bundle titles */
  'document-panel-navigation.variants.versions-tooltip_many': undefined, // '{{count}} versions: {{bundles}}'
  /** Tooltip on the version count of a variants menu item. `{{bundles}}` lists the bundle titles */
  'document-panel-navigation.variants.versions-tooltip_one': undefined, // '{{count}} version: {{bundles}}'
  /** Tooltip on the version count of a variants menu item. `{{bundles}}` lists the bundle titles */
  'document-panel-navigation.variants.versions-tooltip_other': undefined, // '{{count}} versions: {{bundles}}'

  /** The text for when a form is hidden */
  'document-view.form-view.form-hidden': 'Эта форма скрыта',
  /** Fallback title shown when a form title is not provided */
  'document-view.form-view.form-title-fallback': 'Без названия',
  /** The text for when the form view is loading a document */
  'document-view.form-view.loading': 'Загрузка документа…',
  /** The description of the sync lock toast on the form view */
  'document-view.form-view.sync-lock-toast.description':
    'Пожалуйста, подождите, пока документ синхронизируется. Это обычно происходит сразу после публикации документа и не должно занять более нескольких секунд',
  /** The title of the sync lock toast on the form view */
  'document-view.form-view.sync-lock-toast.title': 'Синхронизация документа…',
  /** Description of the toast shown when recent edits haven't synced for a while (still retrying) */
  'document-view.form-view.sync-pending.description':
    'Мы продолжаем попытки. Пока что ваши изменения хранятся в браузере.',
  /** Title of the toast shown when recent edits haven't synced for a while (still retrying) */
  'document-view.form-view.sync-pending.title': 'Ваши изменения не сохраняются',
  /** Description of the toast shown when the connection is back and buffered edits are being submitted */
  'document-view.form-view.sync-recovering.description':
    'Редактирование возобновится, как только ваши изменения сохранятся.',
  /** Title of the toast shown when the connection is back and buffered edits are being submitted */
  'document-view.form-view.sync-recovering.title': 'Сохранение изменений…',
  /** Description of the toast shown when edits have been unsynced long enough that editing is locked */
  'document-view.form-view.sync-stalled.description':
    'Редактирование приостановлено до сохранения изменений. Ваши изменения хранятся в браузере, поэтому не закрывайте эту вкладку, пока мы продолжаем попытки.',
  /** Title of the toast shown when edits have been unsynced long enough that editing is locked */
  'document-view.form-view.sync-stalled.title': 'Ваши изменения все еще не сохраняются',

  /** The description for the document favorite action */
  'document.favorites.add-to-favorites': 'Добавить в избранное',
  /** The description for the document unfavorite action */
  'document.favorites.remove-from-favorites': 'Удалить из избранного',
  /** Details about a singleton document */
  'document.singleton.details': undefined, // 'This is a singleton document with id "{{documentGroupId}}"'
  /** The label describing singleton documents */
  'document.singleton.label': undefined, // 'Singleton'

  /** The description for the events inspector when we can't load the document so we default to compare with published */
  'events.compare-with-published.description':
    'Не удалось загрузить изменения этого документа. Вероятно, это связано с политикой хранения истории в вашем тарифе. Здесь показано, чем версия <strong>{{version}}</strong> отличается от <strong>опубликованной</strong> версии.',
  /** The title for the events inspector when we can't load the document so we default to compare with published */
  'events.compare-with-published.title': 'Сравнение с опубликованным',
  /**The title for the menu items that will be shown when expanding a publish release event to inspect the document */
  'events.inspect.release': 'Просмотреть документ <VersionBadge>{{releaseTitle}}</VersionBadge>',
  /**The title for the menu items that will be shown when expanding a publish draft event to inspect the draft document*/
  'events.open.draft': 'Открыть <VersionBadge>черновик</VersionBadge>',
  /**The title for the menu items that will be shown when expanding a publish release event to inspect the release*/
  'events.open.release': 'Открыть релиз <VersionBadge>{{releaseTitle}}</VersionBadge>',

  /** The text for the add reference item in the incoming references input */
  'incoming-references-input.add-reference-item': 'Добавить элемент',
  /** The aria-label for the incoming references list */
  'incoming-references-input.list-label': 'Входящие ссылки типа {{type}}',
  /** The text for the no items in the incoming references input */
  'incoming-references-input.no-items': 'Нет элементов',
  /** The text for the reference from in the incoming references input */
  'incoming-references-input.reference-from': 'Ссылка из {{type}}',
  /** The text for the schema type not found in the incoming references input */
  'incoming-references-input.schema-type-not-found': 'Тип схемы {{type}} не найден',
  /** The text for the type to search in the incoming references input */
  'incoming-references-input.type-to-search': 'Введите для поиска',
  /** The text for the loading state in the incoming references input */
  'incoming-references-input.types-loading': 'Загрузка документов...',
  /** The text for the loading state in the incoming references input */
  'incoming-references-input.types-loading-cross-dataset':
    'Загрузка документов из разных наборов данных...',
  /** The text for the no references defined in the incoming references input */
  'incoming-references-input.types-not-defined':
    'Для этого типа не определены входящие ссылки, смотрите документацию для получения дополнительной информации.',

  /** The text shown if there are no incoming references in the inspector */
  'incoming-references-pane.no-references': 'Входящие ссылки не найдены.',
  /** The text shown if there are no incoming references for a type */
  'incoming-references-pane.no-references-found': 'Ссылок этого типа не найдено.',
  /** The text shown if there is no schema type found for a document in the incoming references pane */
  'incoming-references-pane.schema-type-not-found': 'Тип схемы {{type}} не найден',

  /** The loading messaging for when the tooltip is still loading permission info */
  'insufficient-permissions-message-tooltip.loading-text': 'Загрузка…',

  /** --- Menu items --- */
  /** The menu item group title to use for the Action menu items */
  'menu-item-groups.actions-group': 'Действия',
  /** The menu item group title to use for the Layout menu items */
  'menu-item-groups.layout-group': 'Макет',
  /** The menu item group title to use for the Sort menu items */
  'menu-item-groups.sorting-group': 'Сортировка',

  /** The menu item title to use the compact view */
  'menu-items.layout.compact-view': 'Компактный вид',
  /** The menu item title to use the detailed view */
  'menu-items.layout.detailed-view': 'Подробный вид',
  /** The menu item title that restores the structure-configured default layout */
  'menu-items.layout.restore-default': 'Вид по умолчанию',
  /** Tooltip shown when the restore-default layout item is disabled (default already in use) */
  'menu-items.layout.restore-default.disabled-reason': 'Вид по умолчанию уже используется',
  /** The menu item title to Sort by Created */
  'menu-items.sort-by.created': 'Сортировать по дате создания',
  /** The menu item title to Sort by Last Edited */
  'menu-items.sort-by.last-edited': 'Сортировать по последнему редактированию',
  /** The menu item title that restores the structure-configured default sort order */
  'menu-items.sort-by.restore-default': 'Сортировка по умолчанию',
  /** Tooltip shown when the restore-default sort item is disabled (default already in use) */
  'menu-items.sort-by.restore-default.disabled-reason':
    'Порядок сортировки по умолчанию уже используется',

  /** The link text of the no document type screen that appears directly below the subtitle */
  'no-document-types-screen.link-text': 'Узнайте, как добавить тип документа →',
  /** The subtitle of the no document type screen that appears directly below the title */
  'no-document-types-screen.subtitle':
    'Пожалуйста, определите хотя бы один тип документа в вашей схеме.',
  /** The title of the no document type screen */
  'no-document-types-screen.title': 'Нет типов документов',

  /** Text shown on back button visible on smaller breakpoints */
  'pane-header.back-button.text': 'Назад',
  /** tooltip text (via `title` attribute) for the menu button */
  'pane-header.context-menu-button.tooltip': 'Показать меню',
  /** Appears in a document list pane header if there are more than one option for create. This is the label for that menu */
  'pane-header.create-menu.label': 'Создать',
  /** Tooltip displayed on the create new button in document lists */
  'pane-header.create-new-button.tooltip': 'Создать новый документ',
  /** The `aria-label` for the disabled button in the pane header if create permissions are granted */
  'pane-header.disabled-created-button.aria-label': 'Недостаточно прав',

  /** The text shown in the tooltip of pane item previews of documents if there are unpublished edits */
  'pane-item.draft-status.has-draft.tooltip': 'Отредактировано <RelativeTime/>',
  /** The text shown in the tooltip of pane item previews of documents if there are no unpublished edits */
  'pane-item.draft-status.no-draft.tooltip': 'Нет неопубликованных правок',
  /** The subtitle tor pane item previews if there isn't a matching schema type found */
  'pane-item.missing-schema-type.subtitle': 'Документ: <Code>{{documentId}}</Code>',
  /** The title tor pane item previews if there isn't a matching schema type found */
  'pane-item.missing-schema-type.title': 'Схема для типа <Code>{{documentType}}</Code> не найдена',
  /** The text shown in the tooltip of pane item previews of documents if there are unpublished edits */
  'pane-item.published-status.has-published.tooltip': 'Опубликовано <RelativeTime/>',
  /** The text shown in the tooltip of pane item previews of documents if there are no unpublished edits */
  'pane-item.published-status.no-published.tooltip': 'Нет неопубликованных изменений',

  /** The text used in the document header title if there is an error */
  'panes.document-header-title.error.text': 'Ошибка: {{error}}',
  /** The text used in the document header title if creating a new item */
  'panes.document-header-title.new.text': 'Новый {{schemaType}}',
  /** The text used in the document header title if no other title can be determined */
  'panes.document-header-title.untitled.text': 'Без названия',
  /** The help text saying that we have given up on automatic retry */
  'panes.document-list-pane.error.max-retries-attempted':
    'Автоматические повторные попытки прекращены. Неудачных попыток: {{count}}.',
  /** The help text saying that we'll retry fetching the document list */
  'panes.document-list-pane.error.retrying': 'Повторная попытка…',
  /** The error text on the document list pane */
  'panes.document-list-pane.error.text': 'Ошибка при получении документов.',
  /** The error text on the document list pane */
  'panes.document-list-pane.error.text.dev': 'Ошибка: <Code>{{error}}</Code>',
  /** The error text on the document list pane if the browser appears to be offlline */
  'panes.document-list-pane.error.text.offline': 'Похоже, что интернет-соединение отсутствует.',
  /** The error title on the document list pane */
  'panes.document-list-pane.error.title': 'Не удалось получить список элементов',
  'panes.document-list-pane.error.will-retry-automatically_few': undefined, // 'Retrying… (#{{count}}).'
  'panes.document-list-pane.error.will-retry-automatically_many': undefined, // 'Retrying… (#{{count}}).'
  /** The help text saying that we'll retry fetching the document list */
  'panes.document-list-pane.error.will-retry-automatically_one': 'Повторная попытка…',
  'panes.document-list-pane.error.will-retry-automatically_other':
    'Повторная попытка… (№{{count}}).',
  /** The text of the document list pane if more than a maximum number of documents are returned */
  'panes.document-list-pane.max-items.text': 'Отображается максимум {{limit}} документов',
  /** The text of the document list pane if no documents are found for a specified type */
  'panes.document-list-pane.no-documents-of-type.text': 'Документов этого типа не найдено',
  /** The text of the document list pane if no documents are found */
  'panes.document-list-pane.no-documents.text': 'Результаты не найдены',
  /** The text of the document list pane if no documents are found matching specified criteria */
  'panes.document-list-pane.no-matching-documents.text': 'Соответствующих документов не найдено',
  /** The search input for the search input on the document list pane */
  'panes.document-list-pane.reconnecting': 'Попытка подключения…',
  /** The aria-label for the search input on the document list pane */
  'panes.document-list-pane.search-input.aria-label': 'Поиск по списку',
  /** The search input for the search input on the document list pane */
  'panes.document-list-pane.search-input.placeholder': 'Поиск по списку',
  /** The aria-label for the sort-order control shown beneath the document list search input */
  'panes.document-list-pane.search-ordering.aria-label': 'Изменить порядок результатов поиска',
  /** The label for the sort-order control beneath the search input, summarising the applied ordering (e.g. "Sorted by relevance") */
  'panes.document-list-pane.search-ordering.label': 'Сортировка: {{order}}',
  /** The label for the relevance (best match) option in the document list search sort-order control */
  'panes.document-list-pane.search-ordering.relevance': 'Релевантность',
  /** The sort-order control summary shown when results are ranked by relevance */
  'panes.document-list-pane.search-ordering.summary-relevance': 'Сортировка по релевантности',
  /** The tooltip text shown when a sort menu item references fields not present in the current schema */
  'panes.document-list-pane.sort-order.disabled-reason':
    'Этот параметр сортировки использует поля, которые не входят в данный тип документа',
  /** The summary title when displaying an error for a document operation result */
  'panes.document-operation-results.error.summary.title': 'Подробности',
  /** The text when a generic operation failed (fallback, generally not shown)  */
  'panes.document-operation-results.operation-error': 'Произошла ошибка во время {{context}}',
  /** The text when a delete operation failed  */
  'panes.document-operation-results.operation-error_delete':
    'Произошла ошибка при попытке удалить этот документ. Обычно это означает, что есть другие документы, которые ссылаются на него.',
  /** The text when an unpublish operation failed  */
  'panes.document-operation-results.operation-error_unpublish':
    'Произошла ошибка при попытке снять с публикации этот документ. Обычно это означает, что есть другие документы, которые ссылаются на него.',
  /** The text when a generic operation succeeded (fallback, generally not shown)  */
  'panes.document-operation-results.operation-success': 'Операция {{op}} успешно выполнена',
  /** The text when copy document ID operation succeeded */
  'panes.document-operation-results.operation-success_copy-id':
    'ID документа скопирован в буфер обмена',
  /** The text when copy URL operation succeeded  */
  'panes.document-operation-results.operation-success_copy-url':
    'URL документа скопирован в буфер обмена',
  /**  */
  'panes.document-operation-results.operation-success_createVersion':
    'Документ <Strong>{{title}}</Strong> добавлен в релиз',
  /** The text when a delete operation succeeded  */
  'panes.document-operation-results.operation-success_delete': 'Документ был успешно удален',
  /** The text when a discard changes operation succeeded  */
  'panes.document-operation-results.operation-success_discardChanges':
    'Все изменения отменены. Отмененный черновик все еще можно восстановить из истории',
  /** The text when a duplicate operation succeeded  */
  'panes.document-operation-results.operation-success_duplicate': 'Документ был успешно дублирован',
  /** The text when a publish operation succeeded  */
  'panes.document-operation-results.operation-success_publish':
    'Документ <Strong>{{title}}</Strong> опубликован',
  /** The text when a publish operation succeeded in an anonymous version */
  'panes.document-operation-results.operation-success_publishVersion': 'Версия опубликована',
  /** The text when a restore operation succeeded  */
  'panes.document-operation-results.operation-success_restore':
    'Документ <Strong>{{title}}</Strong> восстановлен',
  /** The text when an unpublish operation succeeded  */
  'panes.document-operation-results.operation-success_unpublish':
    'Документ <Strong>{{title}}</Strong> снят с публикации. Из последней опубликованной ревизии создан черновик.',
  /** The text when an unpublish operation succeeded for a document in a release */
  'panes.document-operation-results.operation-success_unpublishVersion':
    'Версия будет снята с публикации при публикации релиза',
  /** The document title shown when document title is "undefined" in operation message */
  'panes.document-operation-results.operation-undefined-title': 'Без названия',
  /** The loading message for the document not found pane */
  'panes.document-pane.document-not-found.loading': 'Загрузка документа…',
  /** The text of the document not found pane if the schema is known */
  'panes.document-pane.document-not-found.text':
    'Тип документа не определен, и документ с идентификатором <Code>{{id}}</Code> не может быть найден.',
  /** The title of the document not found pane if the schema is known */
  'panes.document-pane.document-not-found.title': 'Документ не найден',
  /** The text of the document not found pane if the schema is not found */
  'panes.document-pane.document-unknown-type.text':
    'У этого документа тип схемы <Code>{{documentType}}</Code>, который не определен в локальной схеме студии.',
  /** The title of the document not found pane if the schema is not found or unknown */
  'panes.document-pane.document-unknown-type.title':
    'Неизвестный тип документа: <Code>{{documentType}}</Code>',
  /** The title of the document not found pane if the schema is unknown */
  'panes.document-pane.document-unknown-type.without-schema.text':
    'Этот документ не существует, и для него не был указан тип схемы.',
  /** The loading message shown while the document targeted by the selected variant is resolving */
  'panes.document-pane.variant-target.loading': 'Загрузка документа…',
  /** Default message shown while resolving the structure definition for an asynchronous node */
  'panes.resolving.default-message': 'Загрузка…',
  /** Message shown in place of the structure while a document opened from a link is being found in it */
  'panes.resolving.finding-document-message': undefined, // 'Finding the document in the structure…'
  /** Message shown while resolving the structure definition for an asynchronous node and it is taking a while (more than 5s) */
  'panes.resolving.slow-resolve-message': 'Все еще загружается…',
  /** The text to display when type is missing */
  'panes.unknown-pane-type.missing-type.text':
    'Элемент структуры не содержит необходимое свойство <Code>type</Code>.',
  /** The title of the unknown pane */
  'panes.unknown-pane-type.title': 'Неизвестный тип панели',
  /** The text to display when type is unknown */
  'panes.unknown-pane-type.unknown-type.text':
    'Элемент структуры типа <Code>{{type}}</Code> не является известной сущностью.',

  /** The text for the "Open preview" action for a document */
  'production-preview.menu-item.title': 'Открыть предпросмотр',

  /** The text for the confirm button in the request permission dialog used in the permissions banner */
  'request-permission-dialog.confirm-button.text': 'Отправить запрос',
  /** The description text for the request permission dialog used in the permissions banner */
  'request-permission-dialog.description.text':
    'Ваш запрос будет отправлен администратору(ам) проекта. Если хотите, вы также можете включить заметку',
  /** The header/title for the request permission dialog used in the permissions banner */
  'request-permission-dialog.header.text': 'Запросить доступ на редактирование',
  /** The text describing the note input for the request permission dialog used in the permissions banner */
  'request-permission-dialog.note-input.description.text':
    'Если хотите, вы можете добавить заметку',
  /** The placeholder for the note input in the request permission dialog used in the permissions banner */
  'request-permission-dialog.note-input.placeholder.text': 'Добавить заметку...',
  /** The error/warning text in the request permission dialog when the user's request has been declined */
  'request-permission-dialog.warning.denied.text':
    'Ваш запрос на доступ к этому проекту был отклонен.',
  /** The error/warning text in the request permission dialog when the user's request has been denied due to too many outstanding requests */
  'request-permission-dialog.warning.limit-reached.text':
    'Вы достигли лимита запросов на роль во всех проектах. Пожалуйста, подождите перед отправкой новых запросов или свяжитесь с администратором за помощью.',

  /** Label for button when status is saved */
  'status-bar.document-status-pulse.status.saved.text': 'Сохранено',
  /** Label for button when status is syncing */
  'status-bar.document-status-pulse.status.syncing.text': 'Сохранение...',
  /** Accessibility label indicating when the document was last published, in relative time, eg "3 weeks ago" */
  'status-bar.publish-status-button.last-published-time.aria-label':
    'Последняя публикация {{relativeTime}}',
  /** Text for tooltip showing explanation of timestamp/relative time, eg "Last published <RelativeTime/>" */
  'status-bar.publish-status-button.last-published-time.tooltip':
    'Последняя публикация <RelativeTime/>',
  /** Accessibility label indicating when the document was last updated, in relative time, eg "2 hours ago" */
  'status-bar.publish-status-button.last-updated-time.aria-label':
    'Последнее обновление {{relativeTime}}',
  /** Text for tooltip showing explanation of timestamp/relative time, eg "Last updated <RelativeTime/>" */
  'status-bar.publish-status-button.last-updated-time.tooltip':
    'Последнее обновление <RelativeTime/>',
  /** Aria label for the button */
  'status-bar.review-changes-button.aria-label': 'Просмотр изменений',
  /** Label for button when status is saved */
  'status-bar.review-changes-button.status.saved.text': 'Сохранено!',
  /** Label for button when status is syncing */
  'status-bar.review-changes-button.status.syncing.text': 'Сохранение...',
  /** Text for the secondary text for tooltip for the button */
  'status-bar.review-changes-button.tooltip.changes-saved': 'Изменения сохранены',
  /** Primary text for tooltip for the button */
  'status-bar.review-changes-button.tooltip.text': 'Просмотр изменений',

  /** The text that appears in side the documentation link */
  'structure-error.docs-link.text': 'Посмотреть документацию',
  /** Labels the error message or error stack of the structure error screen */
  'structure-error.error.label': 'Ошибка',
  /** The header that appears at the top of the error screen */
  'structure-error.header.text': 'Возникла ошибка при чтении структуры',
  /** The text in the reload button to retry rendering the structure */
  'structure-error.reload-button.text': 'Перезагрузить',
  /** Labels the structure path of the structure error screen */
  'structure-error.structure-path.label': 'Путь структуры',

  /** The aria label for the menu button in the timeline item */
  'timeline-item.menu-button.aria-label': 'Открыть меню действий',
  /** The text for the tooltip in menu button the timeline item */
  'timeline-item.menu-button.tooltip': 'Действия',
  /** The text for the collapse action in the timeline item menu */
  'timeline-item.menu.action-collapse': 'Свернуть',
  /** The text for the expand action in the timeline item menu */
  'timeline-item.menu.action-expand': 'Развернуть',
  /** The text for the published event menu tooltip when the release is not found */
  'timeline-item.not-found-release.tooltip': 'Релиз с идентификатором "{{releaseId}}" не найден',

  /** The text for the "Inline changes" action, which is used to toggle the visibility of content diffs inside inputs */
  'toggle-inline-changes.menu-item.title': 'Встроенные изменения',
})
