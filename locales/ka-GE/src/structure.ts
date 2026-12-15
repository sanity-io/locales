import {removeUndefinedLocaleResources} from 'sanity'

export default removeUndefinedLocaleResources({
  /** Label for the "Copy document ID" menu item */
  'action.copy-document-id.label': 'დოკუმენტის ID-ის კოპირება',
  /** Tooltip for the copy actions dropdown button in the document panel header */
  'action.copy-document-url.label': 'კოპირება',
  /** Label for the "Copy document URL" menu item */
  'action.copy-link-to-document.label': 'დოკუმენტის URL-ის კოპირება',
  /** Tooltip when action button is disabled because the operation is not ready   */
  'action.delete.disabled.not-ready': 'ოპერაცია არ არის მზად',
  /** Tooltip when action button is disabled because the document does not exist */
  'action.delete.disabled.nothing-to-delete': 'ეს დოკუმენტი ჯერ არ არსებობს ან უკვე წაშლილია',
  /** Tooltip when action button is disabled because the document exists in scheduled releases */
  'action.delete.disabled.scheduled-release':
    'ეს დოკუმენტი ვერ წაიშლება, რადგან იგი შედის დაგეგმილ გამოშვებებში',
  /** Tooltip when action button is disabled because the selected release or variant does not contain this document */
  'action.delete.disabled.target-not-found':
    'არჩეული გამოშვება ან ვარიანტი არ შეიცავს ამ დოკუმენტს',
  /** Label for the "Delete" document action button */
  'action.delete.label': 'წაშლა',
  /** Label for the "Delete" document action while the document is being deleted */
  'action.delete.running.label': 'წაშლა…',
  /** Tooltip when action is disabled because the document is linked to Canvas */
  'action.disabled-by-canvas.tooltip':
    'ზოგიერთი დოკუმენტის ქმედება გათიშულია Canvas-თან დაკავშირების გამო',
  /** Message prompting the user to confirm discarding changes */
  'action.discard-changes.confirm-dialog.confirm-discard-changes':
    'დარწმუნებული ხართ, რომ გსურთ ყველა ცვლილებათა გაუქმება ბოლო გამოცემიდან?',
  /** Message prompting the user to confirm discarding changes */
  'action.discard-changes.confirm-dialog.confirm-discard-changes-draft':
    'დარწმუნებული ხართ, რომ გსურთ ყველა ცვლილების გაუქმება და ამ დრაფტის დოკუმენტის წაშლა?',
  /**Header for the confirm discard dialog */
  'action.discard-changes.confirm-dialog.header.text': 'ცვლილებების გაუქმება?',
  /** Tooltip when action is disabled because the document has no unpublished changes */
  'action.discard-changes.disabled.no-change': 'ეს დოკუმენტი არ აქვს გამოუშვებელი ცვლილებები',
  /** Tooltip when action is disabled because the document is not published */
  'action.discard-changes.disabled.not-published': 'ეს დოკუმენტი არ არის გამოცემული',
  /** Tooltip when action button is disabled because the operation is not ready   */
  'action.discard-changes.disabled.not-ready': 'ოპერაცია არ არის მზად',
  /** Tooltip when action is disabled because the selected release or variant does not contain this document */
  'action.discard-changes.disabled.target-not-found':
    'არჩეული გამოშვება ან ვარიანტი არ შეიცავს ამ დოკუმენტს',
  /** Label for the "Discard changes" document action */
  'action.discard-changes.label': 'ცვლილებების უარყოფა',
  /** Tooltip when action is disabled because the operation is not ready   */
  'action.duplicate.disabled.not-ready': 'ოპერაცია არ არის მზად',
  /** Tooltip when action is disabled because the document doesn't exist */
  'action.duplicate.disabled.nothing-to-duplicate':
    'ეს დოკუმენტი ჯერ არ არსებობს, ამიტომ არაფერია დუბლირება',
  /** Tooltip when action is disabled because the selected release or variant does not contain this document */
  'action.duplicate.disabled.target-not-found':
    'არჩეული გამოშვება ან ვარიანტი არ შეიცავს ამ დოკუმენტს',
  /** Label for the "Duplicate" document action */
  'action.duplicate.label': 'დუბლირება',
  /** Label for the "Duplicate" document action while the document is being duplicated */
  'action.duplicate.running.label': 'დუბლირება…',
  /** Tooltip when publish button is disabled because the document is already published, and published time is unavailable.*/
  'action.publish.already-published.no-time-ago.tooltip': 'უკვე გამოცემულია',
  /** Tooltip when publish button is disabled because the document is already published.*/
  'action.publish.already-published.tooltip': 'გამოცემულია {{timeSincePublished}} წინ',
  /** Tooltip when action is disabled because the version is published as part of its release */
  'action.publish.disabled.not-publishable': 'ეს ვერსია გამოქვეყნებულია მისი გამოშვების ფარგლებში',
  /** Tooltip when action is disabled because the studio is not ready.*/
  'action.publish.disabled.not-ready': 'ოპერაცია არ არის მზად',
  /** Tooltip when action is disabled because the selected release or variant does not contain this document */
  'action.publish.disabled.target-not-found':
    'არჩეული გამოშვება ან ვარიანტი არ შეიცავს ამ დოკუმენტს',
  /** Label for action when there are pending changes.*/
  'action.publish.draft.label': 'გამოცემა',
  /** Label for the "Publish" document action */
  'action.publish.label': 'გამოქვეყნება',
  /** Label for the "Publish" document action when the document has live edit enabled.*/
  'action.publish.live-edit.label': 'გამოცემა',
  /** Fallback tooltip for the "Publish" document action when publish is invoked for a document with live edit enabled.*/
  'action.publish.live-edit.publish-disabled':
    'ვერ ხდება გამოცემა, რადგან ეს დოკუმენტის ტიპისთვის ჩართულია Live Edit',
  /** Tooltip for the "Publish" document action when the document has live edit enabled.*/
  'action.publish.live-edit.tooltip':
    'ეს ტიპის კონტენტისთვის ჩართულია Live Edit და გამოცემა ავტომატურად ხდება, როგორც ცვლილებებს აკეთებთ',
  /** Tooltip when publish button is disabled because there are no changes.*/
  'action.publish.no-changes.tooltip': 'არ არის გამოუშვებელი ცვლილებები',
  /** Label for the "Publish" document action when there are no changes.*/
  'action.publish.published.label': 'გამოცემულია',
  /** Label for the "Publish" document action while publish is being executed.*/
  'action.publish.running.label': 'გამოცემა…',
  /** Label for the "Publish" document action while publish is being executed.*/
  'action.publish.validation-in-progress.label': 'დოკუმენტის ვალიდაცია...',
  /** Toast description when trying to publish with validation errors */
  'action.publish.validation-issues-toast.description':
    'გთხოვთ, გაასწორეთ ვალიდაციის შეცდომები გამოქვეყნებამდე',
  /** Toast title when trying to publish with validation errors */
  'action.publish.validation-issues-toast.title': 'ვალიდაციის შეცდომები',
  /** Tooltip when the "Publish" document action is disabled due to validation issues */
  'action.publish.validation-issues.tooltip':
    'არის ვალიდაციის შეცდომები, რომლებიც უნდა გასწორდეს, სანამ ეს დოკუმენტი გამოიცემა',
  /** Tooltip when publish button is waiting for validation and async tasks to complete.*/
  'action.publish.waiting': 'ველოდებით დავალებების დასრულებას გამოცემამდე',
  /** Message prompting the user to confirm that they want to restore to an earlier revision*/
  'action.restore.confirm.message': 'დარწმუნებული ხართ, რომ გსურთ ამ დოკუმენტის აღდგენა?',
  /** Fallback tooltip for when user is looking at the initial revision */
  'action.restore.disabled.cannot-restore-initial': 'თქვენ ვერ აღადგენთ საწყის ვერსიას',
  /** Label for the "Restore" document action */
  'action.restore.label': 'აღდგენა',
  /** Default tooltip for the action */
  'action.restore.tooltip': 'აღადგინეთ ამ ვერსიამდე',
  /** Tooltip when action is disabled because the version is already marked for unpublishing */
  'action.unpublish.disabled.already-unpublished':
    'ეს დოკუმენტი უკვე მონიშნულია გამოქვეყნების გაუქმებისთვის',
  /** Tooltip when action is disabled because the document is not already published */
  'action.unpublish.disabled.not-published': 'ეს დოკუმენტი არ არის გამოქვეყნებული',
  /** Tooltip when action is disabled because the operation is not ready   */
  'action.unpublish.disabled.not-ready': 'ოპერაცია ჯერ არ არის მზად',
  /** Tooltip when action is disabled because the selected release or variant does not contain this document */
  'action.unpublish.disabled.target-not-found':
    'არჩეული გამოშვება ან ვარიანტი არ შეიცავს ამ დოკუმენტს',
  /** Label for the "Unpublish" document action */
  'action.unpublish.label': 'გამოქვეყნების შეწყვეტა',
  /** Fallback tooltip for the Unpublish document action when publish is invoked for a document with live edit enabled.*/
  'action.unpublish.live-edit.disabled':
    'ეს დოკუმენტი აქვს ცოცხალი რედაქტირება ჩართული და ვერ შეწყდება გამოქვეყნება',

  /** Description for the archived release banner, rendered when viewing the history of a version document from the publihed view */
  'banners.archived-release.description':
    'ეს დოკუმენტის ვერსია ეკუთვნის დაარქივებულ <VersionBadge>{{title}}</VersionBadge> რელიზს',
  /** Description for the archived scheduled draft banner, rendered when viewing the history of a cardinality one release document */
  'banners.archived-scheduled-draft.description': 'ეს დაგეგმილი მონახაზი დაარქივებულია',
  /** The explanation displayed when a user attempts to create a new draft document, but the draft model is not switched on */
  'banners.choose-new-document-destination.cannot-create-draft-document':
    'ვერ შეიქმნება დრაფტის დოკუმენტი.',
  /** The explanation displayed when a user attempts to create a new published document, but the schema type doesn't support live-editing */
  'banners.choose-new-document-destination.cannot-create-published-document':
    'ვერ შეიქმნება გამოქვეყნებული დოკუმენტი.',
  /** The prompt displayed when a user must select a different perspective in order to create a document */
  'banners.choose-new-document-destination.choose-destination': 'აირჩიეთ ადგილი ამ დოკუმენტისთვის:',
  /** The explanation displayed when a user attempts to create a new document in a release, but the selected release is inactive */
  'banners.choose-new-document-destination.release-inactive':
    '<VersionBadge>{{title}}</VersionBadge> რელიზი არაა აქტიური.',
  /** The text for the restore button on the deleted document banner */
  'banners.deleted-document-banner.restore-button.text': 'აღადგინეთ უახლესი ვერსია',
  /** The text content for the deleted document banner */
  'banners.deleted-document-banner.text': 'ეს დოკუმენტი წაშლილია.',
  /** The text content for the deprecated document type banner */
  'banners.deprecated-document-type-banner.text': 'ეს დოკუმენტის ტიპი გაუქმებულია.',
  /** The text for publish action for discarding the version */
  'banners.live-edit-draft-banner.discard.tooltip':
    'რედაქტირების გასაგრძელებლად გააუქმეთ მონახაზი.',
  /** The text for publish action for the draft banner */
  'banners.live-edit-draft-banner.publish.tooltip':
    'რედაქტირების გასაგრძელებლად გამოაქვეყნეთ მონახაზი.',
  /** The text content for the live edit document when it's a draft */
  'banners.live-edit-draft-banner.text':
    'ტიპს <strong>{{schemaType}}</strong> ჩართული აქვს <code>liveEdit</code>, თუმცა ამ დოკუმენტის მონახაზის ვერსია არსებობს. პირდაპირი რედაქტირების გასაგრძელებლად გამოაქვეყნეთ ან გააუქმეთ მონახაზი.',
  /** The label for the "compare draft" action */
  'banners.obsolete-draft.actions.compare-draft.text': 'დრაფტის შედარება',
  /** Tooltip when compare draft is disabled because the published document does not exist */
  'banners.obsolete-draft.actions.compare-draft.tooltip':
    'გამოქვეყნებული დოკუმენტი არ არსებობს, ამიტომ ამ დრაფტის შედარება შეუძლებელია.',
  /** The label for the "discard draft" action */
  'banners.obsolete-draft.actions.discard-draft.text': 'დრაფტის გაუქმება',
  /** The label for the "publish draft" action */
  'banners.obsolete-draft.actions.publish-draft.text': 'დრაფტის გამოქვეყნება',
  /** The warning displayed when editing a document that has an obsolete draft because the draft model is not switched on */
  'banners.obsolete-draft.draft-model-inactive.text':
    'სამუშაო სივრცეში არ არის ჩართული დრაფტები, თუმცა ამ დოკუმენტის დრაფტის ვერსია არსებობს.',
  /** The text content for the paused scheduled draft banner */
  'banners.paused-scheduled-draft.text':
    'დაგეგმილი გამოშვება შეჩერებულია რედაქტირებისას. დააჭირეთ განრიგს რეაქტივაციისთვის ან აირჩიეთ ახალი თარიღი.',
  /** The text for the permission check banner if the user only has one role, and it does not allow publishing this document */
  'banners.permission-check-banner.missing-permission_create_one':
    'თქვენი როლი <Roles/> არ აქვს უფლება შექმნას ეს დოკუმენტი.',
  /** The text for the permission check banner if the user only has multiple roles, but they do not allow publishing this document */
  'banners.permission-check-banner.missing-permission_create_other':
    'თქვენი როლები <Roles/> არ აქვთ უფლება შექმნას ეს დოკუმენტი.',
  /** The text for the permission check banner if the user only has one role, and it does not allow editing this document */
  'banners.permission-check-banner.missing-permission_update_one':
    'თქვენი როლი <Roles/> არ აქვს უფლება განახლებას ამ დოკუმენტში.',
  /** The text for the permission check banner if the user only has multiple roles, but they do not allow editing this document */
  'banners.permission-check-banner.missing-permission_update_other':
    'თქვენი როლები <Roles/> არ აქვთ უფლება განახლებას ამ დოკუმენტში.',
  /** The pending text for the request permission button that appears for viewer roles */
  'banners.permission-check-banner.request-permission-button.sent':
    'რედაქტორის მოთხოვნა გაგზავნილია',
  /** The text for the request permission button that appears for viewer roles */
  'banners.permission-check-banner.request-permission-button.text': 'მოითხოვეთ რედაქტირების უფლება',
  /** Description for the archived release banner, rendered when viewing the history of a version document from the published view */
  'banners.published-release.description':
    'თქვენ ნახულობთ მხოლოდ წაკითხვის დოკუმენტს, რომელიც გამოქვეყნდა <VersionBadge>{{title}}</VersionBadge> რელიზის ნაწილად. იგი ვერ შეიცვლება',
  /** Action that switches from the published perspective to drafts */
  'banners.published.see-draft.action': undefined, // 'View draft'
  /** Banner shown for non-live-edit documents with a published sibling in the published perspective */
  'banners.published.see-draft.text': undefined, // 'This is a published document. Switch to drafts to edit it.'
  /** The text for the reload button */
  'banners.reference-changed-banner.reason-changed.reload-button.text': 'რეფერენციის ჩატვირთვა',
  /** The text for the reference change banner if the reason is that the reference has been changed */
  'banners.reference-changed-banner.reason-changed.text':
    'ეს რეფერენცია შეიცვალა თქვენი გახსნის შემდეგ.',
  /** The text for the close button */
  'banners.reference-changed-banner.reason-removed.close-button.text': 'რეფერენციის დახურვა',
  /** The text for the reference change banner if the reason is that the reference has been deleted */
  'banners.reference-changed-banner.reason-removed.text':
    'ეს რეფერენცია წაშლილია თქვენი გახსნის შემდეგ.',
  /** The text that appears for the action button to add the current document to the global bundle, this happens when user is viewing an anonymous bundle */
  'banners.release.action.add-to-bundle': 'Bundle-ში დამატება',
  /** The text that appears for the action button to add the current document to the global release */
  'banners.release.action.add-to-release': 'დაამატეთ რელიზს',
  /** The text that appears for the action button to add the current document to the global release */
  'banners.release.action.open-to-edit': 'გახსენით რელიზი რედაქტირებისთვის',
  /** Toast description in case an error occurs when adding a document to a release  */
  'banners.release.error.description':
    'დოკუმენტის რელიზზე დამატებისას წარმოიშვა შეცდომა: {{message}}',
  /** Toast title in case an error occurs when adding a document to a release  */
  'banners.release.error.title': 'შეცდომა დოკუმენტის რელიზზე დამატებისას',
  /** The kind of an agent bundle, before its chip in the not-in-release banner */
  'banners.release.lead.bundle': undefined, // 'bundle'
  /**
   * The word before a release's chip in the release banners ("the release [Winter sale]"). The chip renders it on one line
   * with the name, so the sentences leave it out.
   */
  'banners.release.lead.release': undefined, // 'release'
  /** The text for the banner that appears when a document only has versions but is in a draft or published pinned release */
  'banners.release.navigate-to-edit-description': 'დოკუმენტი არსებობს მხოლოდ',
  /** The text for the banner that appears when a document only has versions but is in a draft or published pinned release */
  'banners.release.navigate-to-edit-description-end_one': 'რელიზში',
  /** The text for the banner that appears when a document only has versions but is in a draft or published pinned release */
  'banners.release.navigate-to-edit-description-end_other': 'რელიზებში',
  /** The text for the banner that appears when there are multiple versions but no drafts or published, only one extra releases */
  'banners.release.navigate-to-edit-description-multiple_one':
    'ეს დოკუმენტი ნაწილია <VersionBadge/> რელიზისა და კიდევ {{count}} რელიზის.',
  /** The text for the banner that appears when there are multiple versions but no drafts or published, more than one extra releases */
  'banners.release.navigate-to-edit-description-multiple_other':
    'ეს დოკუმენტი ნაწილია <VersionBadge/> რელიზისა და კიდევ {{count}} რელიზის',
  /** The text for the banner that appears when a document is not part of any release
   * @deprecated – no longer in use
   * */
  'banners.release.navigate-to-edit-description-none': 'ეს დოკუმენტი არ შედის რაიმე გამოშვებაში',
  /** The text for the banner that appears when a document only has one version but is in a draft or published pinned release */
  'banners.release.navigate-to-edit-description-single':
    'ეს დოკუმენტი ნაწილია <VersionBadge/> რელიზისა',
  /** The text for the banner that appears when a document is not in the current global release */
  'banners.release.not-in-release': 'არ არის <VersionBadge>{{title}}</VersionBadge> რელიზში.',
  /** The not-in-release banner with Variants on, for a scheduled release: it can't take new documents, so there is no "yet" */
  'banners.release.not-in-release-scheduled': undefined, // 'This document isn\'t in the <VersionBadge>{{title}}</VersionBadge>.'
  /** The not-in-release banner with Variants on: the chip carries the kind ("release") before the name */
  'banners.release.not-in-release-yet': undefined, // 'This document isn\'t in the <VersionBadge>{{title}}</VersionBadge> yet.'
  /** Description of toast that will appear in case of latency between the user adding a document to a release and the UI reflecting it */
  'banners.release.waiting.description':
    'გთხოვთ, დაელოდოთ, სანამ დოკუმენტი რელიზს დაემატება. ამას რამდენიმე წამზე მეტი არ უნდა დასჭირდეს.',
  /** Title of toast that will appear in case of latency between the user adding a document to a release and the UI reflecting it */
  'banners.release.waiting.title': 'დოკუმენტის რელიზზე დამატება…',
  /** The text for the revision not found banner */
  'banners.revision-not-found.description':
    'არჩეული დოკუმენტის რევიზია ვერ ვიპოვეთ, გთხოვთ, აირჩიეთ სხვა ჩანაწერი ისტორიის სიიდან.',
  /** The text content for the scheduled draft override banner */
  'banners.scheduled-draft-override-banner.text':
    'ამ დოკუმენტისთვის არსებობს დაგეგმილი მონახაზი. თუ ცვლილებებს ახლა გამოაქვეყნებთ, ისინი გადაიწერება დაგეგმვის შესრულებისას.',
  /** The text content for the unpublished document banner when is part of a release */
  'banners.unpublished-release-banner.text':
    'ამ დოკუმენტის გამოქვეყნება გაუქმდება <VersionBadge>{{title}}</VersionBadge> რელიზის ფარგლებში.',
  /** The text content for the unpublished document banner letting the user know that the current published version is being shown */
  'banners.unpublished-release-banner.text-with-published':
    'ნაჩვენებია მიმდინარე <strong>გამოქვეყნებული</strong> ვერსია:',
  /** The text that appears for the action button to add the current document to the selected variant */
  'banners.variant.action.add-to-variant': 'ვარიანტის შექმნა',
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
    'არჩეული ვარიანტი <VariantName>{{name}}</VariantName> ვერ მოიძებნა.',
  /** The text for the banner that appears when the selected variant matches no variant definition (it was deleted, or the URL names one that never existed) */
  'banners.variant.definition-not-found-unknown': undefined, // 'The selected variant no longer exists.'
  /** Toast description in case an error occurs when adding a document to a variant */
  'banners.variant.error.description':
    'შეცდომა მოხდა დოკუმენტის ვარიანტში დამატებისას: {{message}}',
  /** Toast title in case an error occurs when adding a document to a variant */
  'banners.variant.error.title': 'შეცდომა დოკუმენტის ვარიანტში დამატებისას',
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
    'არ არსებობს <PerspectiveTitle>{{perspectiveTitle}}</PerspectiveTitle> ვარიანტის დოკუმენტი <VariantBadge>{{variantTitle}}</VariantBadge>-სთვის.',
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
    'გთხოვთ, მოიცადოთ, სანამ დოკუმენტი ვარიანტში დაემატება. ეს რამდენიმე წამზე მეტს არ უნდა გაგრძელდეს.',
  /** Title of toast that will appear while the document is added to the variant */
  'banners.variant.waiting.title': 'დოკუმენტი ვარიანტში ემატება…',

  /** Browser/tab title when creating a new document of a given type */
  'browser-document-title.new-document': 'ახალი {{schemaType}}',
  /** Browser/tab title when editing a document where the title cannot be resolved from preview configuration */
  'browser-document-title.untitled-document': 'უსათაურო',

  /** The action menu button aria-label */
  'buttons.action-menu-button.aria-label': 'დოკუმენტის ქმედებების გახსნა',
  /** The action menu button tooltip */
  'buttons.action-menu-button.tooltip': 'დოკუმენტის ქმედებები',
  /** The aria-label for the collapse pane button on the document panel header */
  'buttons.focus-pane-button.aria-label.collapse':
    'ფოკუსირების რეჟიმიდან გასვლა (ნავიგაციის ჩვენება)',
  /** The aria-label for the focus pane button on the document panel header */
  'buttons.focus-pane-button.aria-label.focus': 'ფოკუსირების რეჟიმში შესვლა (ნავიგაციის დამალვა)',
  /** The tooltip for the collapse pane button on the document panel header */
  'buttons.focus-pane-button.tooltip.collapse': 'ფოკუსირების რეჟიმიდან გასვლა',
  /** The tooltip for the focus pane button on the document panel header */
  'buttons.focus-pane-button.tooltip.focus': 'ფოკუსირების რეჟიმში შესვლა',
  /** The aria-label for the split pane button on the document panel header */
  'buttons.split-pane-button.aria-label': 'გაყოფა ფანჯარა მარჯვნივ',
  /** The tool tip for the split pane button on the document panel header */
  'buttons.split-pane-button.tooltip': 'გაყოფა ფანჯარა მარჯვნივ',
  /** The title for the close button on the split pane on the document panel header */
  'buttons.split-pane-close-button.title': 'დახურვა გაყოფილი ფანჯრის',
  /** The title for the close group button on the split pane on the document panel header */
  'buttons.split-pane-close-group-button.title': 'დახურვა ფანჯრის ჯგუფის',

  /** The text for the canvas linked banner action button */
  'canvas.banner.edit-in-canvas-action': 'რედაქტირება Canvas-ში',
  /** The text for the canvas linked banner when the document in editable mode*/
  'canvas.banner.editable.linked-text': 'ამ დოკუმენტის რედაქტირება შესაძლებელია Canvas-ში.',
  /** The description for the canvas linked banner popover in editable mode*/
  'canvas.banner.editable.popover-description':
    'Canvas საშუალებას გაძლევთ თავისუფლად წეროთ, შემდეგ კი განაახლოთ კონტენტი Studio-ში ველიდან ველზე ხელით კოპირების გარეშე.',
  /** The heading for the canvas linked banner popover in editable mode*/
  'canvas.banner.editable.popover-heading': 'თავისუფალი წერა',
  /** The text for the canvas linked banner when the document is a draft */
  'canvas.banner.linked-text.draft': 'ეს დრაფტის დოკუმენტი Canvas-თან არის დაკავშირებული',
  /** The text for the canvas linked banner when the document is a live document */
  'canvas.banner.linked-text.published': 'ეს ცოცხალი დოკუმენტი Canvas-თან არის დაკავშირებული',
  /** The text for the canvas linked banner when the document is a version document */
  'canvas.banner.linked-text.version': 'ეს ვერსიის დოკუმენტი Canvas-თან არის დაკავშირებული',
  /** The text for the canvas linked banner popover button */
  'canvas.banner.popover-button-text': 'გაიგეთ მეტი',
  /** The description for the canvas linked banner popover */
  'canvas.banner.popover-description':
    'Canvas საშუალებას გაძლევთ წეროთ თავისუფალი ფორმის რედაქტორში, რომელიც წერისას ავტომატურად გადადის Studio-ში სტრუქტურირებულ კონტენტად.',
  /** The heading for the canvas linked banner popover */
  'canvas.banner.popover-heading': 'იდეაზე ორიენტირებული წერა',

  /** The description for the changes banner */
  'changes.banner.description':
    'ნაჩვენებია ამ დოკუმენტის <strong>{{perspective}}</strong> ვერსიის ისტორია.',
  /** The tooltip for the changes banner */
  'changes.banner.tooltip':
    'ეს ხედი აჩვენებს ცვლილებებს, რომლებიც მოხდა ამ დოკუმენტის კონკრეტულ ვერსიაში. აირჩიეთ სხვა ვერსია, რათა ნახოთ მისი ცვლილებები',
  /** The label used in the changes inspector for the from selector */
  'changes.from.label': 'დან',
  'changes.tab.history': 'ისტორია',
  'changes.tab.review-changes': 'ცვლილებების გადახედვა',
  /** The label used in the changes inspector for the to selector */
  'changes.to.label': 'მდე',

  /** The error message shown when the specified document comparison mode is not supported */
  'compare-version.error.invalidModeParam':
    '"{{input}}" არ არის დოკუმენტთა შედარების მხარდაჭერილი რეჟიმი.',
  /** The error message shown when the next document for comparison could not be extracted from the URL */
  'compare-version.error.invalidNextDocumentParam': 'შემდეგი დოკუმენტის პარამეტრი არასწორია.',
  /** The error message shown when the document comparison URL could not be parsed */
  'compare-version.error.invalidParams.title': 'დოკუმენტთა შედარება შეუძლებელია',
  /** The error message shown when the previous document for comparison could not be extracted from the URL */
  'compare-version.error.invalidPreviousDocumentParam': 'წინა დოკუმენტის პარამეტრი არასწორია.',
  /** The error message shown when releases failed to load */
  'compare-version.error.loadReleases.title': 'გამოშვებების ჩატვირთვა ჩავარდა',
  /** The error message shown when document versions or variants failed to load */
  'compare-version.error.loadVersions.title': 'ვერსიების ჩატვირთვა ვერ მოხერხდა',

  /** The title used when comparing versions of a document, with Content Variants on */
  'compare-versions.comparison-view.title': undefined, // 'Comparison view'
  /** The next side of Compare versions before a version is picked to compare with */
  'compare-versions.empty.description': undefined, // 'Pick a version above to compare with'
  /** The text for the tooltip when the "Compare versions" action for a document is disabled */
  'compare-versions.menu-item.disabled-reason': 'ამ დოკუმენტის სხვა ვერსიები არ არის შესადარებლად.',
  /** The text for the "Compare versions" action for a document */
  'compare-versions.menu-item.title': 'ვერსიების შედარება',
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
  'compare-versions.status.draft': 'დრაფტი',
  /** The string used to label published documents */
  'compare-versions.status.published': 'გამოქვეყნებული',
  /** The title used when comparing versions of a document */
  'compare-versions.title': 'ვერსიების შედარება',

  /** The text in the "Cancel" button in the confirm delete dialog that cancels the action and closes the dialog */
  'confirm-delete-dialog.cancel-button.text': 'გაუქმება',
  /** Used in `confirm-delete-dialog.cdr-summary.title` */
  'confirm-delete-dialog.cdr-summary.document-count_one': '1 დოკუმენტი',
  /** Used in `confirm-delete-dialog.cdr-summary.title` */
  'confirm-delete-dialog.cdr-summary.document-count_other': '{{count}} დოკუმენტი',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'confirm-delete-dialog.cdr-summary.subtitle_one': 'დატასეტი: {{datasets}}',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'confirm-delete-dialog.cdr-summary.subtitle_other': 'დატასეტები: {{datasets}}',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'confirm-delete-dialog.cdr-summary.subtitle_unavailable_one': 'მიუწვდომელი დატასეტი',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'confirm-delete-dialog.cdr-summary.subtitle_unavailable_other': 'მიუწვდომელი დატასეტები',
  /** The text that appears in the title `<summary>` that includes the list of CDRs (singular) */
  'confirm-delete-dialog.cdr-summary.title_one': '{{documentCount}} სხვა დატასეტში',
  /** The text that appears in the title `<summary>` that includes the list of CDRs (plural) */
  'confirm-delete-dialog.cdr-summary.title_other': '{{documentCount}} {{count}} დატასეტში',
  /** Appears when hovering over the copy button to copy */
  'confirm-delete-dialog.cdr-table.copy-id-button.tooltip': 'ID-ის კოპირება ბუფერში',
  /** The header for the dataset column in the list of cross-dataset references found */
  'confirm-delete-dialog.cdr-table.dataset.label': 'დატასეტი',
  /** The header for the document ID column in the list of cross-dataset references found */
  'confirm-delete-dialog.cdr-table.document-id.label': 'დოკუმენტის ID',
  /** The toast title when the copy button has been clicked but copying failed */
  'confirm-delete-dialog.cdr-table.id-copied-toast.title-failed':
    'დოკუმენტის ID-ის კოპირება ჩაიშალა',
  /** The header for the project ID column in the list of cross-dataset references found */
  'confirm-delete-dialog.cdr-table.project-id.label': 'პროექტის ID',
  /** The text in the "Delete anyway" button in the confirm delete dialog that confirms the action */
  'confirm-delete-dialog.confirm-anyway-button.text_delete': 'წაშლა მაინც',
  /** The text in the "Delete anyway" button when the document only has a single version */
  'confirm-delete-dialog.confirm-anyway-button.text_delete_one': 'მაინც წაშლა',
  /** The text in the "Delete anyway" button when the document has multiple versions */
  'confirm-delete-dialog.confirm-anyway-button.text_delete_other': 'ყველა ვერსიის მაინც წაშლა',
  /** The text in the "Unpublish anyway" button in the confirm delete dialog that confirms the action */
  'confirm-delete-dialog.confirm-anyway-button.text_unpublish': 'გაუქმება მაინც',
  /** The text in the "Delete now" button in the confirm delete dialog that confirms the action */
  'confirm-delete-dialog.confirm-button.text_delete': 'წაშლა ახლავე',
  /** The text in the "Delete now" button when the document only has a single version */
  'confirm-delete-dialog.confirm-button.text_delete_one': 'დოკუმენტის წაშლა',
  /** The text in the "Delete now" button when the document has multiple versions */
  'confirm-delete-dialog.confirm-button.text_delete_other': 'ყველა ვერსიის წაშლა',
  /** The text in the "Unpublish now" button in the confirm delete dialog that confirms the action */
  'confirm-delete-dialog.confirm-button.text_unpublish': 'გაუქმება ახლავე',
  /** If no referring documents are found, this text appears above the cancel and confirmation buttons */
  'confirm-delete-dialog.confirmation.text_delete':
    'დარწმუნებული ხართ, რომ გსურთ „<DocumentTitle/>“-ის წაშლა?',
  /** The confirmation text when the document only has a single version */
  'confirm-delete-dialog.confirmation.text_delete_one':
    'დარწმუნებული ხართ, რომ გსურთ ამ დოკუმენტის წაშლა?',
  /** The confirmation text when the document has multiple versions */
  'confirm-delete-dialog.confirmation.text_delete_other':
    'დარწმუნებული ხართ, რომ გსურთ ამ დოკუმენტის ყველა ვერსიის წაშლა?',
  /** If no referring documents are found, this text appears above the cancel and confirmation buttons */
  'confirm-delete-dialog.confirmation.text_unpublish':
    'დარწმუნებული ხართ, რომ გსურთ „<DocumentTitle/>“-ის გაუქმება?',
  /** The text body of the error dialog. */
  'confirm-delete-dialog.error.message.text':
    'მიმართულების დოკუმენტების ჩატვირთვისას მოხდა შეცდომა.',
  /** The text in the retry button of the confirm delete dialog if an error occurred. */
  'confirm-delete-dialog.error.retry-button.text': 'სცადეთ თავიდან',
  /** The header of the confirm delete dialog if an error occurred while the confirm delete dialog was open. */
  'confirm-delete-dialog.error.title.text': 'შეცდომა',
  /** The header of the confirm delete dialog */
  'confirm-delete-dialog.header.text_delete': 'დოკუმენტის წაშლა?',
  /** The header of the confirm delete dialog */
  'confirm-delete-dialog.header.text_unpublish': 'დოკუმენტის გამოქვეყნების შეწყვეტა?',
  /** The text that appears while the referring documents are queried */
  'confirm-delete-dialog.loading.text': 'მიმართულების დოკუმენტების ძიება…',
  /** Shown if there are references to other documents but the user does not have the permission to see the relevant document IDs */
  'confirm-delete-dialog.other-reference-count.title_one': '1 სხვა მიმართულება არ ჩანს',
  /** Shown if there are references to other documents but the user does not have the permission to see the relevant document IDs */
  'confirm-delete-dialog.other-reference-count.title_other': '{{count}} სხვა მიმართულება არ ჩანს',
  /** Text in the tooltip of this component if hovering over the info icon */
  'confirm-delete-dialog.other-reference-count.tooltip':
    'ჩვენ ვერ ვაჩვენებთ ამ მიმართულებების მეტადატებს, რადგან შესაბამისი დატასეტებისთვის აკლია წვდომის ტოკენი.',
  /** Appears when unable to render a document preview in the referring document list */
  'confirm-delete-dialog.preview-item.preview-unavailable.subtitle': 'ID: {{documentId}}',
  /** Appears when unable to render a document preview in the referring document list */
  'confirm-delete-dialog.preview-item.preview-unavailable.title':
    'წინასწარმედეგება არ არის მისაწვდომი',
  /** Warns the user of affects to other documents if the action is confirmed (delete) */
  'confirm-delete-dialog.referential-integrity-disclaimer.text_delete':
    'თუ წაშლით ამ დოკუმენტს, მასზე მიმართულების დოკუმენტებს ვეღარ შეეძლებათ მისი წვდომა.',
  /** Warns the user of affects to other documents if the action is confirmed (unpublish) */
  'confirm-delete-dialog.referential-integrity-disclaimer.text_unpublish':
    'თუ შეწყვეტთ ამ დოკუმენტის გამოქვეყნებას, მასზე მიმართულების დოკუმენტებს ვეღარ შეეძლებათ მისი წვდომა.',
  /** Tells the user the count of how many other referring documents there are before listing them. (singular) */
  'confirm-delete-dialog.referring-document-count.text_one':
    '1 დოკუმენტი მიმართულებს “<DocumentTitle/>”',
  /** Tells the user the count of how many other referring documents there are before listing them. (plural) */
  'confirm-delete-dialog.referring-document-count.text_other':
    '{{count}} დოკუმენტი მიმართულებს “<DocumentTitle/>”',
  /** Describes the list of documents that refer to the one trying to be deleted (delete) */
  'confirm-delete-dialog.referring-documents-descriptor.text_delete':
    'შესაძლოა ვერ შეძლოთ “<DocumentTitle/>” წაშლა, რადგან შემდეგი დოკუმენტები მიმართულებენ მას:',
  /** Describes the list of documents that refer to the one trying to be deleted (unpublish) */
  'confirm-delete-dialog.referring-documents-descriptor.text_unpublish':
    'შესაძლოა ვერ შეძლოთ “<DocumentTitle/>” გამოქვეყნების შეწყვეტა, რადგან შემდეგი დოკუმენტები მიმართულებენ მას:',

  /** The text for the cancel button in the confirm dialog used in document action shortcuts if none is provided */
  'confirm-dialog.cancel-button.fallback-text': 'გაუქმება',
  /** The text for the confirm button in the confirm dialog used in document action shortcuts if none is provided */
  'confirm-dialog.confirm-button.fallback-text': 'დადასტურება',

  /** For the default structure definition, the title for the "Content" pane */
  'default-definition.content-title': 'კონტენტი',

  /** The text shown if there was an error while getting the document's title via a preview value */
  'doc-title.error.text': 'შეცდომა: {{errorMessage}}',
  /** The text shown if the preview value for a document is non-existent or empty */
  'doc-title.fallback.text': 'დაუსახელებელი',
  /** The text shown if a document's title via a preview value cannot be determined due to an unknown schema type */
  'doc-title.unknown-schema-type.text': 'უცნობი სქემის ტიპი: {{schemaType}}',

  /** Accessibility label for the close button of the "Inspect" inspector */
  'document-inspector.close-button.aria-label': undefined, // 'Close inspector'
  /** Tooltip text shown for the close button of the document inspector */
  'document-inspector.close-button.tooltip': 'დახურვა',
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
  'document-inspector.dialog.title': 'შემოწმება <DocumentTitle/>',
  /**
   * The title shown in the dialog header, when the document being inspected is not created yet/has no value
   * @deprecated no longer in use
   */
  'document-inspector.dialog.title-no-value': 'არაფერის მქონე',
  /** Accessibility label for the close button shown when an inspector panel failed to render */
  'document-inspector.error.close-button.aria-label': 'პანელის დახურვა',
  /** Text explaining that the inspector panel failed to render */
  'document-inspector.error.description': 'ამ პანელის რენდერინგისას შეცდომა მოხდა.',
  /** Label for the button that attempts to render the inspector panel again */
  'document-inspector.error.retry-button.text': 'თავიდან ცდა',
  /** The title shown in the inspector panel header when the panel failed to render */
  'document-inspector.error.title': 'რაღაც შეფერხება მოხდა',
  /** Title of the "Inspect" inspector, shown in its header and in the menu item that opens it */
  'document-inspector.menu-item.title': 'შემოწმება',
  /** the placeholder text for the search input of the "Inspect" inspector */
  'document-inspector.search.placeholder': 'ძებნა',
  /** The "parsed" view mode, meaning the JSON is searchable, collapsible etc */
  'document-inspector.view-mode.parsed': 'განმარტებული',
  /** The "raw" view mode, meaning the JSON is presented syntax-highlighted, but with no other features - optimal for copying */
  'document-inspector.view-mode.raw-json': 'მუშარი JSON',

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
  /** Section header listing the variants the document has no version in */
  'document-panel-navigation.variants.section.other': undefined, // 'Other variants'
  /** Tooltip on the version count of a variants menu item. `{{bundles}}` lists the bundle titles */
  'document-panel-navigation.variants.versions-tooltip_one': undefined, // '{{count}} version: {{bundles}}'
  /** Tooltip on the version count of a variants menu item. `{{bundles}}` lists the bundle titles */
  'document-panel-navigation.variants.versions-tooltip_other': undefined, // '{{count}} versions: {{bundles}}'

  /** The text for when a form is hidden */
  'document-view.form-view.form-hidden': 'ეს ფორმა დამალულია',
  /** Fallback title shown when a form title is not provided */
  'document-view.form-view.form-title-fallback': 'უსათაურო',
  /** The text for when the form view is loading a document */
  'document-view.form-view.loading': 'დოკუმენტის ჩატვირთვა…',
  /** The description of the sync lock toast on the form view */
  'document-view.form-view.sync-lock-toast.description':
    'გთხოვთ, დაელოდოთ, სანამ დოკუმენტი სინქრონიზდება. ეს ხშირად ხდება მაშინ, როცა დოკუმენტი გამოქვეყნდება, და არ უნდა მიიღოს მეტი, ვიდრე რამდენიმე წამი',
  /** The title of the sync lock toast on the form view */
  'document-view.form-view.sync-lock-toast.title': 'დოკუმენტის სინქრონიზაცია…',
  /** Description of the toast shown when recent edits haven't synced for a while (still retrying) */
  'document-view.form-view.sync-pending.description':
    'ჩვენ გავაგრძელებთ მცდელობას. თქვენი ცვლილებები ამასობაში ბრაუზერში ინახება.',
  /** Title of the toast shown when recent edits haven't synced for a while (still retrying) */
  'document-view.form-view.sync-pending.title': 'თქვენი ცვლილებები არ ინახება',
  /** Description of the toast shown when the connection is back and buffered edits are being submitted */
  'document-view.form-view.sync-recovering.description':
    'რედაქტირება განახლდება მაშინვე, როგორც კი თქვენი ცვლილებები შეინახება.',
  /** Title of the toast shown when the connection is back and buffered edits are being submitted */
  'document-view.form-view.sync-recovering.title': 'თქვენი ცვლილებები ინახება…',
  /** Description of the toast shown when edits have been unsynced long enough that editing is locked */
  'document-view.form-view.sync-stalled.description':
    'რედაქტირება შეჩერებულია შენახვამდე. თქვენი ცვლილებები ბრაუზერში ინახება, ამიტომ გააღეთ ეს ჩანართი, სანამ ჩვენ ვაგრძელებთ მცდელობას.',
  /** Title of the toast shown when edits have been unsynced long enough that editing is locked */
  'document-view.form-view.sync-stalled.title': 'თქვენი ცვლილებები კვლავ არ ინახება',

  /** The description for the document favorite action */
  'document.favorites.add-to-favorites': 'დაამატეთ რჩეულებში',
  /** The description for the document unfavorite action */
  'document.favorites.remove-from-favorites': 'წაშალეთ რჩეულებიდან',
  /** Details about a singleton document */
  'document.singleton.details': undefined, // 'This is a singleton document with id "{{documentGroupId}}"'
  /** The label describing singleton documents */
  'document.singleton.label': undefined, // 'Singleton'

  /** The description for the events inspector when we can't load the document so we default to compare with published */
  'events.compare-with-published.description':
    'ამ დოკუმენტის ცვლილებების ჩატვირთვა ვერ ხერხდება, სავარაუდოდ თქვენი გეგმის ისტორიის შენახვის პოლიტიკის გამო. ქვემოთ ნაჩვენებია, როგორ განსხვავდება <strong>{{version}}</strong> ვერსია <strong>გამოქვეყნებული</strong> ვერსიისგან.',
  /** The title for the events inspector when we can't load the document so we default to compare with published */
  'events.compare-with-published.title': 'გამოქვეყნებულთან შედარება',
  /**The title for the menu items that will be shown when expanding a publish release event to inspect the document */
  'events.inspect.release': 'შეამოწმეთ <VersionBadge>{{releaseTitle}}</VersionBadge> დოკუმენტი',
  /**The title for the menu items that will be shown when expanding a publish draft event to inspect the draft document*/
  'events.open.draft': 'გახსენით <VersionBadge>მონახაზის</VersionBadge> დოკუმენტი',
  /**The title for the menu items that will be shown when expanding a publish release event to inspect the release*/
  'events.open.release': 'გახსენით <VersionBadge>{{releaseTitle}}</VersionBadge> რელიზი',

  /** The text for the add reference item in the incoming references input */
  'incoming-references-input.add-reference-item': 'დაამატეთ ერთეული',
  /** The aria-label for the incoming references list */
  'incoming-references-input.list-label': 'შემომავალი რეფერენსები ტიპის {{type}}',
  /** The text for the no items in the incoming references input */
  'incoming-references-input.no-items': 'ერთეულები არ არის',
  /** The text for the reference from in the incoming references input */
  'incoming-references-input.reference-from': 'რეფერენსი ტიპიდან {{type}}',
  /** The text for the schema type not found in the incoming references input */
  'incoming-references-input.schema-type-not-found': 'სქემის ტიპი {{type}} ვერ მოიძებნა',
  /** The text for the type to search in the incoming references input */
  'incoming-references-input.type-to-search': 'ჩაწერეთ რათა მოძებნოთ',
  /** The text for the loading state in the incoming references input */
  'incoming-references-input.types-loading': 'დოკუმენტების ჩატვირთვა...',
  /** The text for the loading state in the incoming references input */
  'incoming-references-input.types-loading-cross-dataset':
    'კროს-დატასეტის დოკუმენტების ჩატვირთვა...',
  /** The text for the no references defined in the incoming references input */
  'incoming-references-input.types-not-defined':
    'ამ ტიპისთვის შემომავალი რეფერენსები არ არის განსაზღვრული, დეტალებისთვის იხილეთ დოკუმენტაცია.',

  /** The text shown if there are no incoming references in the inspector */
  'incoming-references-pane.no-references': 'შემომავალი მითითებები ვერ მოიძებნა.',
  /** The text shown if there are no incoming references for a type */
  'incoming-references-pane.no-references-found': 'ამ ტიპის რეფერენსები ვერ მოიძებნა.',
  /** The text shown if there is no schema type found for a document in the incoming references pane */
  'incoming-references-pane.schema-type-not-found': 'სქემის ტიპი {{type}} ვერ მოიძებნა',

  /** The loading messaging for when the tooltip is still loading permission info */
  'insufficient-permissions-message-tooltip.loading-text': 'ჩატვირთვა…',

  /** --- Menu items --- */
  /** The menu item group title to use for the Action menu items */
  'menu-item-groups.actions-group': 'ქმედებები',
  /** The menu item group title to use for the Layout menu items */
  'menu-item-groups.layout-group': 'განლაგება',
  /** The menu item group title to use for the Sort menu items */
  'menu-item-groups.sorting-group': 'დალაგება',

  /** The menu item title to use the compact view */
  'menu-items.layout.compact-view': 'კომპაქტური ხედვა',
  /** The menu item title to use the detailed view */
  'menu-items.layout.detailed-view': 'დეტალური ხედვა',
  /** The menu item title that restores the structure-configured default layout */
  'menu-items.layout.restore-default': 'ნაგულისხმევი ხედი',
  /** Tooltip shown when the restore-default layout item is disabled (default already in use) */
  'menu-items.layout.restore-default.disabled-reason': 'უკვე გამოიყენება ნაგულისხმევი ხედი',
  /** The menu item title to Sort by Created */
  'menu-items.sort-by.created': 'დალაგება შექმნის თარიღით',
  /** The menu item title to Sort by Last Edited */
  'menu-items.sort-by.last-edited': 'დალაგება ბოლოს რედაქტირებულით',
  /** The menu item title that restores the structure-configured default sort order */
  'menu-items.sort-by.restore-default': 'ნაგულისხმევი დალაგება',
  /** Tooltip shown when the restore-default sort item is disabled (default already in use) */
  'menu-items.sort-by.restore-default.disabled-reason':
    'უკვე გამოიყენება ნაგულისხმევი დალაგების თანმიმდევრობა',

  /** The link text of the no document type screen that appears directly below the subtitle */
  'no-document-types-screen.link-text': 'გაიგეთ, როგორ დაამატოთ დოკუმენტის ტიპი →',
  /** The subtitle of the no document type screen that appears directly below the title */
  'no-document-types-screen.subtitle': 'გთხოვთ, განსაზღვრეთ სქემაში მინიმუმ ერთი დოკუმენტის ტიპი.',
  /** The title of the no document type screen */
  'no-document-types-screen.title': 'დოკუმენტის ტიპები არ არის',

  /** Text shown on back button visible on smaller breakpoints */
  'pane-header.back-button.text': 'უკან',
  /** tooltip text (via `title` attribute) for the menu button */
  'pane-header.context-menu-button.tooltip': 'მენიუს ჩვენება',
  /** Appears in a document list pane header if there are more than one option for create. This is the label for that menu */
  'pane-header.create-menu.label': 'შექმნა',
  /** Tooltip displayed on the create new button in document lists */
  'pane-header.create-new-button.tooltip': 'ახალი დოკუმენტის შექმნა',
  /** The `aria-label` for the disabled button in the pane header if create permissions are granted */
  'pane-header.disabled-created-button.aria-label': 'არასაკმაო უფლებები',

  /** The text shown in the tooltip of pane item previews of documents if there are unpublished edits */
  'pane-item.draft-status.has-draft.tooltip': 'რედაქტირებულია <RelativeTime/>',
  /** The text shown in the tooltip of pane item previews of documents if there are no unpublished edits */
  'pane-item.draft-status.no-draft.tooltip': 'გამოუშვებელი რედაქტირებები არ არის',
  /** The subtitle tor pane item previews if there isn't a matching schema type found */
  'pane-item.missing-schema-type.subtitle': 'დოკუმენტი: <Code>{{documentId}}</Code>',
  /** The title tor pane item previews if there isn't a matching schema type found */
  'pane-item.missing-schema-type.title':
    'სქემა ვერ მოიძებნა ტიპისთვის <Code>{{documentType}}</Code>',
  /** The text shown in the tooltip of pane item previews of documents if there are unpublished edits */
  'pane-item.published-status.has-published.tooltip': 'გამოქვეყნებულია <RelativeTime/>',
  /** The text shown in the tooltip of pane item previews of documents if there are no unpublished edits */
  'pane-item.published-status.no-published.tooltip': 'გამოუქვეყნებელი რედაქციები არ არის',

  /** The text used in the document header title if there is an error */
  'panes.document-header-title.error.text': 'შეცდომა: {{error}}',
  /** The text used in the document header title if creating a new item */
  'panes.document-header-title.new.text': 'ახალი {{schemaType}}',
  /** The text used in the document header title if no other title can be determined */
  'panes.document-header-title.untitled.text': 'უსათაურო',
  /** The help text saying that we'll retry fetching the document list */
  'panes.document-list-pane.error.retrying': 'ხელახლა ცდა…',
  /** The error text on the document list pane */
  'panes.document-list-pane.error.text': 'შეცდომა: <Code>{{error}}</Code>',
  /** The error text on the document list pane */
  'panes.document-list-pane.error.text.dev': 'შეცდომა: <Code>{{error}}</Code>',
  /** The error text on the document list pane if the browser appears to be offlline */
  'panes.document-list-pane.error.text.offline': 'ინტერნეტის კავშირი ჩანს გათიშული.',
  /** The error title on the document list pane */
  'panes.document-list-pane.error.title': 'სიის ელემენტების მიღება ვერ მოხერხდა',
  /** The help text saying that we'll retry fetching the document list */
  'panes.document-list-pane.error.will-retry-automatically_one': 'ხელახლა ცდა…',
  'panes.document-list-pane.error.will-retry-automatically_other': 'ხელახლა ცდა… (#{{count}}).',
  /** The text of the document list pane if more than a maximum number of documents are returned */
  'panes.document-list-pane.max-items.text': 'ნაჩვენებია მაქსიმუმ {{limit}} დოკუმენტი',
  /** The text of the document list pane if no documents are found for a specified type */
  'panes.document-list-pane.no-documents-of-type.text': 'ამ ტიპის დოკუმენტები არ არის',
  /** The text of the document list pane if no documents are found */
  'panes.document-list-pane.no-documents.text': 'შედეგები ვერ მოიძებნა',
  /** The text of the document list pane if no documents are found matching specified criteria */
  'panes.document-list-pane.no-matching-documents.text': 'დოკუმენტები არ მოიძებნა',
  /** The search input for the search input on the document list pane */
  'panes.document-list-pane.reconnecting': 'კავშირის მცდელობა…',
  /** The aria-label for the search input on the document list pane */
  'panes.document-list-pane.search-input.aria-label': 'სიის ძიება',
  /** The search input for the search input on the document list pane */
  'panes.document-list-pane.search-input.placeholder': 'სიის ძიება',
  /** The aria-label for the sort-order control shown beneath the document list search input */
  'panes.document-list-pane.search-ordering.aria-label': 'საძიებო შედეგების თანმიმდევრობის შეცვლა',
  /** The label for the sort-order control beneath the search input, summarising the applied ordering (e.g. "Sorted by relevance") */
  'panes.document-list-pane.search-ordering.label': 'დალაგებულია {{order}}-ის მიხედვით',
  /** The label for the relevance (best match) option in the document list search sort-order control */
  'panes.document-list-pane.search-ordering.relevance': 'რელევანტურობა',
  /** The sort-order control summary shown when results are ranked by relevance */
  'panes.document-list-pane.search-ordering.summary-relevance':
    'დალაგებულია რელევანტურობის მიხედვით',
  /** The tooltip text shown when a sort menu item references fields not present in the current schema */
  'panes.document-list-pane.sort-order.disabled-reason':
    'დახარისხების ეს პარამეტრი იყენებს ველებს, რომლებიც არ არის ამ დოკუმენტის ტიპის ნაწილი',
  /** The summary title when displaying an error for a document operation result */
  'panes.document-operation-results.error.summary.title': 'დეტალები',
  /** The text when a generic operation failed (fallback, generally not shown)  */
  'panes.document-operation-results.operation-error': 'შეცდომა მოხდა {{context}}-ის დროს',
  /** The text when a delete operation failed  */
  'panes.document-operation-results.operation-error_delete':
    'შეცდომა მოხდა დოკუმენტის წაშლისას. ეს ჩვეულებრივ ნიშნავს, რომ სხვა დოკუმენტები მიუთითებენ მას.',
  /** The text when an unpublish operation failed  */
  'panes.document-operation-results.operation-error_unpublish':
    'შეცდომა მოხდა დოკუმენტის გამოქვეყნებისას. ეს ჩვეულებრივ ნიშნავს, რომ სხვა დოკუმენტები მიუთითებენ მას.',
  /** The text when a generic operation succeeded (fallback, generally not shown)  */
  'panes.document-operation-results.operation-success':
    'წარმატებით შესრულდა {{context}} დოკუმენტზე',
  /** The text when copy document ID operation succeeded */
  'panes.document-operation-results.operation-success_copy-id': 'დოკუმენტის ID დაკოპირდა ბუფერში',
  /** The text when copy URL operation succeeded  */
  'panes.document-operation-results.operation-success_copy-url': 'დოკუმენტის URL დაკოპირდა ბუფერში',
  /**  */
  'panes.document-operation-results.operation-success_createVersion':
    '<Strong>{{title}}</Strong> დაემატა რელიზს',
  /** The text when a delete operation succeeded  */
  'panes.document-operation-results.operation-success_delete': 'დოკუმენტი წარმატებით წაიშალა',
  /** The text when a discard changes operation succeeded  */
  'panes.document-operation-results.operation-success_discardChanges':
    'ყველა ცვლილება ბოლო გამოქვეყნებიდან ახლა გაუქმდა. გაუქმებული ჩანაწერი კვლავ აღდგენილი შეიძლება ისტორიიდან',
  /** The text when a duplicate operation succeeded  */
  'panes.document-operation-results.operation-success_duplicate': 'დოკუმენტი წარმატებით დუბლირდა',
  /** The text when a publish operation succeeded  */
  'panes.document-operation-results.operation-success_publish':
    '<Strong>{{title}}</Strong> გამოქვეყნდა',
  /** The text when a publish operation succeeded in an anonymous version */
  'panes.document-operation-results.operation-success_publishVersion': 'ვერსია გამოქვეყნდა',
  /** The text when a restore operation succeeded  */
  'panes.document-operation-results.operation-success_restore': '<Strong>{{title}}</Strong> აღდგა',
  /** The text when an unpublish operation succeeded  */
  'panes.document-operation-results.operation-success_unpublish':
    '<Strong>{{title}}</Strong> გაუქმებულია. ბოლო გამოქვეყნებულ ვერსიიდან შეიქმნა დრაფტი.',
  /** The text when an unpublish operation succeeded for a document in a release */
  'panes.document-operation-results.operation-success_unpublishVersion':
    'ვერსიის გამოქვეყნება გაუქმდება გამოშვების გამოქვეყნებისას',
  /** The document title shown when document title is "undefined" in operation message */
  'panes.document-operation-results.operation-undefined-title': 'უსათაურო',
  /** The loading message for the document not found pane */
  'panes.document-pane.document-not-found.loading': 'დოკუმენტის ჩატვირთვა…',
  /** The text of the document not found pane if the schema is known */
  'panes.document-pane.document-not-found.text':
    'დოკუმენტის ტიპი არ არის განსაზღვრული, და დოკუმენტი <Code>{{id}}</Code> იდენტიფიკატორით ვერ მოიძებნა.',
  /** The title of the document not found pane if the schema is known */
  'panes.document-pane.document-not-found.title': 'დოკუმენტი ვერ მოიძებნა',
  /** The text of the document not found pane if the schema is not found */
  'panes.document-pane.document-unknown-type.text':
    'ამ დოკუმენტს აქვს სქემის ტიპი <Code>{{documentType}}</Code>, რომელიც არ არის განსაზღვრული ტიპი ლოკალურ კონტენტის სტუდიის სქემაში.',
  /** The title of the document not found pane if the schema is not found or unknown */
  'panes.document-pane.document-unknown-type.title':
    'უცნობი დოკუმენტის ტიპი: <Code>{{documentType}}</Code>',
  /** The title of the document not found pane if the schema is unknown */
  'panes.document-pane.document-unknown-type.without-schema.text':
    'ეს დოკუმენტი არ არსებობს, და მასთვის არ იყო განსაზღვრული სქემის ტიპი.',
  /** The loading message shown while the document targeted by the selected variant is resolving */
  'panes.document-pane.variant-target.loading': 'დოკუმენტი იტვირთება…',
  /** Default message shown while resolving the structure definition for an asynchronous node */
  'panes.resolving.default-message': 'ჩატვირთვა…',
  /** Message shown in place of the structure while a document opened from a link is being found in it */
  'panes.resolving.finding-document-message': undefined, // 'Finding the document in the structure…'
  /** Message shown while resolving the structure definition for an asynchronous node and it is taking a while (more than 5s) */
  'panes.resolving.slow-resolve-message': 'ჯერ კიდევ იტვირთება…',
  /** The text to display when type is missing */
  'panes.unknown-pane-type.missing-type.text':
    'სტრუქტურის ელემენტს აკლია საჭირო <Code>type</Code> თვისება.',
  /** The title of the unknown pane */
  'panes.unknown-pane-type.title': 'უცნობი ფანჯრის ტიპი',
  /** The text to display when type is unknown */
  'panes.unknown-pane-type.unknown-type.text':
    'სტრუქტურის ელემენტის ტიპი <Code>{{type}}</Code> არ არის ცნობილი ენტიტეტი.',

  /** The text for the "Open preview" action for a document */
  'production-preview.menu-item.title': 'გახსნა პრევიუში',

  /** The text for the confirm button in the request permission dialog used in the permissions banner */
  'request-permission-dialog.confirm-button.text': 'მოთხოვნის გაგზავნა',
  /** The description text for the request permission dialog used in the permissions banner */
  'request-permission-dialog.description.text':
    'თქვენი მოთხოვნა გაიგზავნება პროექტის ადმინისტრატორ(ებ)ს. თუ გსურთ, შეგიძლიათ ასევე დაურთოთ შენიშვნა',
  /** The header/title for the request permission dialog used in the permissions banner */
  'request-permission-dialog.header.text': 'მოითხოვეთ რედაქტირების უფლება',
  /** The text describing the note input for the request permission dialog used in the permissions banner */
  'request-permission-dialog.note-input.description.text': 'თუ გსურთ, შეგიძლიათ დაურთოთ შენიშვნა',
  /** The placeholder for the note input in the request permission dialog used in the permissions banner */
  'request-permission-dialog.note-input.placeholder.text': 'დაამატეთ შენიშვნა...',
  /** The error/warning text in the request permission dialog when the user's request has been declined */
  'request-permission-dialog.warning.denied.text':
    'თქვენი მოთხოვნა ამ პროექტში წვდომისთვის უარყოფილია.',
  /** The error/warning text in the request permission dialog when the user's request has been denied due to too many outstanding requests */
  'request-permission-dialog.warning.limit-reached.text':
    'თქვენ მიაღწიეთ როლების მოთხოვნების ლიმიტს ყველა პროექტში. გთხოვთ, დაელოდოთ მეტი მოთხოვნის გაგზავნამდე ან დაუკავშირდეთ ადმინისტრატორს დახმარებისთვის.',

  /** Label for button when status is saved */
  'status-bar.document-status-pulse.status.saved.text': 'შენახულია',
  /** Label for button when status is syncing */
  'status-bar.document-status-pulse.status.syncing.text': 'ინახება...',
  /** Accessibility label indicating when the document was last published, in relative time, eg "3 weeks ago" */
  'status-bar.publish-status-button.last-published-time.aria-label':
    'ბოლოს გამოქვეყნდა {{relativeTime}}',
  /** Text for tooltip showing explanation of timestamp/relative time, eg "Last published <RelativeTime/>" */
  'status-bar.publish-status-button.last-published-time.tooltip':
    'ბოლოს გამოქვეყნდა <RelativeTime/>',
  /** Accessibility label indicating when the document was last updated, in relative time, eg "2 hours ago" */
  'status-bar.publish-status-button.last-updated-time.aria-label':
    'ბოლოს განახლდა {{relativeTime}}',
  /** Text for tooltip showing explanation of timestamp/relative time, eg "Last updated <RelativeTime/>" */
  'status-bar.publish-status-button.last-updated-time.tooltip': 'ბოლოს განახლდა <RelativeTime/>',
  /** Aria label for the button */
  'status-bar.review-changes-button.aria-label': 'ცვლილებების გადახედვა',
  /** Label for button when status is saved */
  'status-bar.review-changes-button.status.saved.text': 'შენახულია!',
  /** Label for button when status is syncing */
  'status-bar.review-changes-button.status.syncing.text': 'ინახება...',
  /** Text for the secondary text for tooltip for the button */
  'status-bar.review-changes-button.tooltip.changes-saved': 'ცვლილებები შენახულია',
  /** Primary text for tooltip for the button */
  'status-bar.review-changes-button.tooltip.text': 'გადახედეთ ცვლილებებს',

  /** The text that appears in side the documentation link */
  'structure-error.docs-link.text': 'იხილეთ დოკუმენტაცია',
  /** Labels the error message or error stack of the structure error screen */
  'structure-error.error.label': 'შეცდომა',
  /** The header that appears at the top of the error screen */
  'structure-error.header.text': 'შეცდომა სტრუქტურის კითხვისას',
  /** The text in the reload button to retry rendering the structure */
  'structure-error.reload-button.text': 'გადატვირთვა',
  /** Labels the structure path of the structure error screen */
  'structure-error.structure-path.label': 'სტრუქტურის გზა',

  /** The aria label for the menu button in the timeline item */
  'timeline-item.menu-button.aria-label': 'მენიუს ღილაკის გახსნა',
  /** The text for the tooltip in menu button the timeline item */
  'timeline-item.menu-button.tooltip': 'ქმედებები',
  /** The text for the collapse action in the timeline item menu */
  'timeline-item.menu.action-collapse': 'შეკუმშვა',
  /** The text for the expand action in the timeline item menu */
  'timeline-item.menu.action-expand': 'გაშლა',
  /** The text for the published event menu tooltip when the release is not found */
  'timeline-item.not-found-release.tooltip': 'გამოშვება id-ით "{{releaseId}}" ვერ მოიძებნა',

  /** The text for the "Inline changes" action, which is used to toggle the visibility of content diffs inside inputs */
  'toggle-inline-changes.menu-item.title': 'შიდა ცვლილებები',
})
