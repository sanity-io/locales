import {removeUndefinedLocaleResources} from 'sanity'

export default removeUndefinedLocaleResources({
  /** Label for the "Copy document ID" menu item */
  'action.copy-document-id.label': 'Copiați ID-ul documentului',
  /** Tooltip for the copy actions dropdown button in the document panel header */
  'action.copy-document-url.label': 'Copiază URL-ul documentului',
  /** Label for the "Copy document URL" menu item */
  'action.copy-link-to-document.label': 'Copiați URL-ul documentului',
  /** Tooltip when action button is disabled because the operation is not ready   */
  'action.delete.disabled.not-ready': 'Operațiunea nu este pregătită',
  /** Tooltip when action button is disabled because the document does not exist */
  'action.delete.disabled.nothing-to-delete': 'Acest document nu există încă sau a fost deja șters',
  /** Tooltip when action button is disabled because the document exists in scheduled releases */
  'action.delete.disabled.scheduled-release':
    'Acest document nu poate fi șters deoarece există în cadrul lansărilor programate',
  /** Tooltip when action button is disabled because the selected release or variant does not contain this document */
  'action.delete.disabled.target-not-found':
    'Versiunea sau varianta selectată nu conține acest document',
  /** Label for the "Delete" document action button */
  'action.delete.label': 'Șterge',
  /** Label for the "Delete" document action while the document is being deleted */
  'action.delete.running.label': 'Se șterge…',
  /** Tooltip when action is disabled because the document is linked to Canvas */
  'action.disabled-by-canvas.tooltip':
    'Anumite acțiuni sunt dezactivate pentru documentele conectate la Canvas.',
  /** Message prompting the user to confirm discarding changes */
  'action.discard-changes.confirm-dialog.confirm-discard-changes':
    'Sunteți sigur că doriți să renunțați la toate modificările de la ultima publicare?',
  /** Message prompting the user to confirm discarding changes */
  'action.discard-changes.confirm-dialog.confirm-discard-changes-draft':
    'Sunteți sigur că doriți să renunțați la toate modificările și să ștergeți acest document draft?',
  /**Header for the confirm discard dialog */
  'action.discard-changes.confirm-dialog.header.text': 'Renunțați la modificări?',
  /** Tooltip when action is disabled because the document has no unpublished changes */
  'action.discard-changes.disabled.no-change': 'Acest document nu are modificări nepublicate',
  /** Tooltip when action is disabled because the document is not published */
  'action.discard-changes.disabled.not-published': 'Acest document nu este publicat',
  /** Tooltip when action button is disabled because the operation is not ready   */
  'action.discard-changes.disabled.not-ready': 'Operațiunea nu este pregătită',
  /** Tooltip when action is disabled because the selected release or variant does not contain this document */
  'action.discard-changes.disabled.target-not-found':
    'Versiunea sau varianta selectată nu conține acest document',
  /** Label for the "Discard changes" document action */
  'action.discard-changes.label': 'Renunță la modificări',
  /** Tooltip when action is disabled because the operation is not ready   */
  'action.duplicate.disabled.not-ready': 'Operațiunea nu este pregătită',
  /** Tooltip when action is disabled because the document doesn't exist */
  'action.duplicate.disabled.nothing-to-duplicate':
    'Acest document nu există încă, deci nu există nimic de duplicat',
  /** Tooltip when action is disabled because the selected release or variant does not contain this document */
  'action.duplicate.disabled.target-not-found':
    'Versiunea sau varianta selectată nu conține acest document',
  /** Label for the "Duplicate" document action */
  'action.duplicate.label': 'Duplică',
  /** Label for the "Duplicate" document action while the document is being duplicated */
  'action.duplicate.running.label': 'Se duplică…',
  /** Tooltip when publish button is disabled because the document is already published, and published time is unavailable.*/
  'action.publish.already-published.no-time-ago.tooltip': 'Deja publicat',
  /** Tooltip when publish button is disabled because the document is already published.*/
  'action.publish.already-published.tooltip': 'Publicat {{timeSincePublished}}',
  /** Tooltip when action is disabled because the version is published as part of its release */
  'action.publish.disabled.not-publishable':
    'Această versiune este publicată ca parte a lansării sale',
  /** Tooltip when action is disabled because the studio is not ready.*/
  'action.publish.disabled.not-ready': 'Operațiunea nu este pregătită',
  /** Tooltip when action is disabled because the selected release or variant does not contain this document */
  'action.publish.disabled.target-not-found':
    'Versiunea sau varianta selectată nu conține acest document',
  /** Label for action when there are pending changes.*/
  'action.publish.draft.label': 'Publică',
  /** Label for the "Publish" document action */
  'action.publish.label': 'Publică',
  /** Label for the "Publish" document action when the document has live edit enabled.*/
  'action.publish.live-edit.label': 'Publică',
  /** Fallback tooltip for the "Publish" document action when publish is invoked for a document with live edit enabled.*/
  'action.publish.live-edit.publish-disabled':
    'Nu se poate publica deoarece Editarea Live este activată pentru acest tip de document',
  /** Tooltip for the "Publish" document action when the document has live edit enabled.*/
  'action.publish.live-edit.tooltip':
    'Editare Live este activată pentru acest tip de conținut, iar publicarea are loc automat pe măsură ce faceți modificări',
  /** Tooltip when publish button is disabled because there are no changes.*/
  'action.publish.no-changes.tooltip': 'Nu există modificări nepublicate',
  /** Label for the "Publish" document action when there are no changes.*/
  'action.publish.published.label': 'Publicat',
  /** Label for the "Publish" document action while publish is being executed.*/
  'action.publish.running.label': 'Se publică…',
  /** Label for the "Publish" document action while publish is being executed.*/
  'action.publish.validation-in-progress.label': 'Se validează documentul…',
  /** Toast description when trying to publish with validation errors */
  'action.publish.validation-issues-toast.description':
    'Vă rugăm să corectați erorile de validare înainte de publicare',
  /** Toast title when trying to publish with validation errors */
  'action.publish.validation-issues-toast.title': 'Erori de validare',
  /** Tooltip when the "Publish" document action is disabled due to validation issues */
  'action.publish.validation-issues.tooltip':
    'Există erori de validare care trebuie rezolvate înainte ca acest document să poată fi publicat',
  /** Tooltip when publish button is waiting for validation and async tasks to complete.*/
  'action.publish.waiting': 'Se așteaptă finalizarea sarcinilor înainte de publicare',
  /** Message prompting the user to confirm that they want to restore to an earlier revision*/
  'action.restore.confirm.message': 'Sunteți sigur că doriți să restaurați acest document?',
  /** Fallback tooltip for when user is looking at the initial revision */
  'action.restore.disabled.cannot-restore-initial': 'Nu puteți restaura la revizia inițială',
  /** Label for the "Restore" document action */
  'action.restore.label': 'Revenire la revizie',
  /** Default tooltip for the action */
  'action.restore.tooltip': 'Restaurați la această revizie',
  /** Tooltip when action is disabled because the version is already marked for unpublishing */
  'action.unpublish.disabled.already-unpublished':
    'Acest document este deja setat pentru a fi anulat din publicare',
  /** Tooltip when action is disabled because the document is not already published */
  'action.unpublish.disabled.not-published': 'Acest document nu este publicat',
  /** Tooltip when action is disabled because the operation is not ready   */
  'action.unpublish.disabled.not-ready': 'Operațiunea nu este pregătită',
  /** Tooltip when action is disabled because the selected release or variant does not contain this document */
  'action.unpublish.disabled.target-not-found':
    'Versiunea sau varianta selectată nu conține acest document',
  /** Label for the "Unpublish" document action */
  'action.unpublish.label': 'Anulare publicare',
  /** Fallback tooltip for the Unpublish document action when publish is invoked for a document with live edit enabled.*/
  'action.unpublish.live-edit.disabled':
    'Acest document are editarea live activată și nu poate fi anulată publicarea',

  /** Description for the archived release banner, rendered when viewing the history of a version document from the publihed view */
  'banners.archived-release.description':
    'Această versiune a documentului aparține lansării arhivate <VersionBadge>{{title}}</VersionBadge>',
  /** Description for the archived scheduled draft banner, rendered when viewing the history of a cardinality one release document */
  'banners.archived-scheduled-draft.description': 'Acest draft programat este arhivat',
  /** The explanation displayed when a user attempts to create a new draft document, but the draft model is not switched on */
  'banners.choose-new-document-destination.cannot-create-draft-document':
    'Nu se poate crea un document draft.',
  /** The explanation displayed when a user attempts to create a new published document, but the schema type doesn't support live-editing */
  'banners.choose-new-document-destination.cannot-create-published-document':
    'Nu se poate crea un document publicat.',
  /** The prompt displayed when a user must select a different perspective in order to create a document */
  'banners.choose-new-document-destination.choose-destination':
    'Alegeți o destinație pentru acest document:',
  /** The explanation displayed when a user attempts to create a new document in a release, but the selected release is inactive */
  'banners.choose-new-document-destination.release-inactive':
    'Lansarea <VersionBadge>{{title}}</VersionBadge> nu este activă.',
  /** The text for the restore button on the deleted document banner */
  'banners.deleted-document-banner.restore-button.text': 'Restaurați cea mai recentă revizie',
  /** The text content for the deleted document banner */
  'banners.deleted-document-banner.text': 'Acest document a fost șters.',
  /** The text content for the deprecated document type banner */
  'banners.deprecated-document-type-banner.text': 'Acest tip de document a fost desființat.',
  /** The text for publish action for discarding the version */
  'banners.live-edit-draft-banner.discard.tooltip': 'Renunțați la schiță',
  /** The text for publish action for the draft banner */
  'banners.live-edit-draft-banner.publish.tooltip': 'Publicați pentru a continua editarea',
  /** The text content for the live edit document when it's a draft */
  'banners.live-edit-draft-banner.text':
    'Tipul <strong>{{schemaType}}</strong> are <code>liveEdit</code> activat, dar există o versiune schiță a acestui document. Publicați sau renunțați la schiță pentru a continua editarea live.',
  /** The label for the "compare draft" action */
  'banners.obsolete-draft.actions.compare-draft.text': 'Compară draft',
  /** Tooltip when compare draft is disabled because the published document does not exist */
  'banners.obsolete-draft.actions.compare-draft.tooltip':
    'Documentul publicat nu există, așa că această schiță nu poate fi comparată.',
  /** The label for the "discard draft" action */
  'banners.obsolete-draft.actions.discard-draft.text': 'Descartă draft',
  /** The label for the "publish draft" action */
  'banners.obsolete-draft.actions.publish-draft.text': 'Publică draft',
  /** The warning displayed when editing a document that has an obsolete draft because the draft model is not switched on */
  'banners.obsolete-draft.draft-model-inactive.text':
    'Spațiul de lucru nu are draft-uri activate, dar există o versiune draft a acestui document.',
  /** The text content for the paused scheduled draft banner */
  'banners.paused-scheduled-draft.text':
    'Programarea este pusă pe pauză în timpul editării. Apăsați Programare pentru a reactiva sau alegeți o nouă dată.',
  /** The text for the permission check banner if the user only has multiple roles, but they do not allow publishing this document */
  'banners.permission-check-banner.missing-permission_create_few': undefined, // 'Your roles <Roles/> do not have permission to publish this document.'
  /** The text for the permission check banner if the user only has one role, and it does not allow publishing this document */
  'banners.permission-check-banner.missing-permission_create_one':
    'Rolul dumneavoastră <Roles/> nu are permisiunea de a publica acest document.',
  /** The text for the permission check banner if the user only has multiple roles, but they do not allow publishing this document */
  'banners.permission-check-banner.missing-permission_create_other': undefined, // 'Your roles <Roles/> do not have permission to publish this document.'
  /** The text for the permission check banner if the user only has multiple roles, but they do not allow editing this document */
  'banners.permission-check-banner.missing-permission_update_few': undefined, // 'Your roles <Roles/> do not have permission to edit this document.'
  /** The text for the permission check banner if the user only has one role, and it does not allow editing this document */
  'banners.permission-check-banner.missing-permission_update_one':
    'Rolul dumneavoastră <Roles/> nu are permisiunea de a edita acest document.',
  /** The text for the permission check banner if the user only has multiple roles, but they do not allow editing this document */
  'banners.permission-check-banner.missing-permission_update_other': undefined, // 'Your roles <Roles/> do not have permission to edit this document.'
  /** The pending text for the request permission button that appears for viewer roles */
  'banners.permission-check-banner.request-permission-button.sent':
    'Cererea de editor a fost trimisă',
  /** The text for the request permission button that appears for viewer roles */
  'banners.permission-check-banner.request-permission-button.text': 'Cereți să editați',
  /** Description for the archived release banner, rendered when viewing the history of a version document from the published view */
  'banners.published-release.description':
    'Vizualizați un document în modul doar-citire care a fost publicat ca parte a <VersionBadge>{{title}}</VersionBadge>. Nu poate fi editat',
  /** Action that switches from the published perspective to drafts */
  'banners.published.see-draft.action': 'Vezi ciorna',
  /** Banner shown for non-live-edit documents with a published sibling in the published perspective */
  'banners.published.see-draft.text':
    'Acesta este un document publicat. Comutați la ciorne pentru a-l edita.',
  /** The text for the reload button */
  'banners.reference-changed-banner.reason-changed.reload-button.text': 'Reîncărcați referința',
  /** The text for the reference change banner if the reason is that the reference has been changed */
  'banners.reference-changed-banner.reason-changed.text':
    'Această referință s-a schimbat de când ați deschis-o.',
  /** The text for the close button */
  'banners.reference-changed-banner.reason-removed.close-button.text': 'Închide referința',
  /** The text for the reference change banner if the reason is that the reference has been deleted */
  'banners.reference-changed-banner.reason-removed.text':
    'Această referință a fost eliminată de când ați deschis-o.',
  /** The text that appears for the action button to add the current document to the global bundle, this happens when user is viewing an anonymous bundle */
  'banners.release.action.add-to-bundle': 'Adaugă la bundle',
  /** The text that appears for the action button to add the current document to the global release */
  'banners.release.action.add-to-release': 'Adaugă la lansare',
  /** The text that appears for the action button to add the current document to the global release */
  'banners.release.action.open-to-edit': 'Deschide lansarea pentru editare',
  /** Toast description in case an error occurs when adding a document to a release  */
  'banners.release.error.description':
    'A apărut o eroare la adăugarea documentului la lansare: {{message}}',
  /** Toast title in case an error occurs when adding a document to a release  */
  'banners.release.error.title': 'Eroare la adăugarea documentului la lansare',
  /** The kind of an agent bundle, before its chip in the not-in-release banner */
  'banners.release.lead.bundle': 'pachet',
  /**
   * The word before a release's chip in the release banners ("the release [Winter sale]"). The chip renders it on one line
   * with the name, so the sentences leave it out.
   */
  'banners.release.lead.release': 'release',
  /** The text for the banner that appears when a document only has versions but is in a draft or published pinned release */
  'banners.release.navigate-to-edit-description': 'Documentul există doar în',
  /** The text for the banner that appears when a document only has versions but is in a draft or published pinned release */
  'banners.release.navigate-to-edit-description-end_few': undefined, // 'releases'
  /** The text for the banner that appears when a document only has versions but is in a draft or published pinned release */
  'banners.release.navigate-to-edit-description-end_one': 'lansare',
  /** The text for the banner that appears when a document only has versions but is in a draft or published pinned release */
  'banners.release.navigate-to-edit-description-end_other': undefined, // 'releases'
  /** The text for the banner that appears when there are multiple versions but no drafts or published, more than one extra releases */
  'banners.release.navigate-to-edit-description-multiple_few': undefined, // 'This document is part of the <VersionBadge/> release and {{count}} more releases'
  /** The text for the banner that appears when there are multiple versions but no drafts or published, only one extra releases */
  'banners.release.navigate-to-edit-description-multiple_one':
    'Acest document face parte din lansarea <VersionBadge/> și încă {{count}} lansare.',
  /** The text for the banner that appears when there are multiple versions but no drafts or published, more than one extra releases */
  'banners.release.navigate-to-edit-description-multiple_other': undefined, // 'This document is part of the <VersionBadge/> release and {{count}} more releases'
  /** The text for the banner that appears when a document is not part of any release
   * @deprecated – no longer in use
   * */
  'banners.release.navigate-to-edit-description-none':
    'Acest document nu face parte din nicio lansare',
  /** The text for the banner that appears when a document only has one version but is in a draft or published pinned release */
  'banners.release.navigate-to-edit-description-single':
    'Acest document face parte din lansarea <VersionBadge/>',
  /** The text for the banner that appears when a document is not in the current global release */
  'banners.release.not-in-release': 'Nu este în lansarea <VersionBadge>{{title}}</VersionBadge>.',
  /** The not-in-release banner with Variants on, for a scheduled release: it can't take new documents, so there is no "yet" */
  'banners.release.not-in-release-scheduled':
    'Acest document nu se află în <VersionBadge>{{title}}</VersionBadge>.',
  /** The not-in-release banner with Variants on: the chip carries the kind ("release") before the name */
  'banners.release.not-in-release-yet':
    'Acest document nu se află încă în <VersionBadge>{{title}}</VersionBadge>.',
  /** Description of toast that will appear in case of latency between the user adding a document to a release and the UI reflecting it */
  'banners.release.waiting.description':
    'Vă rugăm să așteptați în timp ce documentul este adăugat la lansare. Nu ar trebui să dureze mai mult de câteva secunde.',
  /** Title of toast that will appear in case of latency between the user adding a document to a release and the UI reflecting it */
  'banners.release.waiting.title': 'Se adaugă documentul la lansare…',
  /** The text for the revision not found banner */
  'banners.revision-not-found.description':
    'Nu am putut găsi revizia documentului selectată, vă rugăm să selectați o altă intrare din lista istoricului.',
  /** The text content for the scheduled draft override banner */
  'banners.scheduled-draft-override-banner.text':
    'Există un draft programat pentru acest document. Dacă publicați modificări acum, acestea vor fi suprascrise când programarea este executată.',
  /** The text content for the unpublished document banner when is part of a release */
  'banners.unpublished-release-banner.text':
    'Acest document va fi nepublicat ca parte a lansării <VersionBadge>{{title}}</VersionBadge>',
  /** The text content for the unpublished document banner letting the user know that the current published version is being shown */
  'banners.unpublished-release-banner.text-with-published':
    'Se afișează versiunea <strong>publicată</strong> curentă:',
  /** The text that appears for the action button to add the current document to the selected variant */
  'banners.variant.action.add-to-variant': 'Creează variantă',
  /** The action on the variant-not-found banner: clears the selected variant, back to the Default content */
  'banners.variant.action.back-to-default': 'Înapoi la Implicit',
  /**
   * The variant banner's action while the document inventory is open: a link at the end of the
   * banner's sentence that opens the inventory's Create variant form, filled in for the variant
   */
  'banners.variant.action.create-in-document-inventory': 'Creați-o în inventarul de documente.',
  /** The action on the banner of a scheduled (locked) release: opens the release in the Releases tool */
  'banners.variant.action.open-release': 'Deschide release-ul',
  /** The action on the Published banner when the selected variant has a draft: switches to Drafts, keeping the variant */
  'banners.variant.action.switch-to-drafts': 'Comută la Ciorne',
  /**
   * The text for the banner that appears when the selected variant matches no variant definition
   * @deprecated no longer in use
   */
  'banners.variant.definition-not-found':
    'Varianta selectată <VariantName>{{name}}</VariantName> nu a putut fi găsită.',
  /** The text for the banner that appears when the selected variant matches no variant definition (it was deleted, or the URL names one that never existed) */
  'banners.variant.definition-not-found-unknown': 'Varianta selectată nu mai există.',
  /** Toast description in case an error occurs when adding a document to a variant */
  'banners.variant.error.description':
    'A apărut o eroare la adăugarea documentului în variantă: {{message}}',
  /** Toast title in case an error occurs when adding a document to a variant */
  'banners.variant.error.title': 'Eroare la adăugarea documentului în variantă',
  /**
   * Added after the variant banner's sentence while the Create variant form in the document
   * inventory is open for the variant: the banner drops its own Create action and points to the
   * form instead
   */
  'banners.variant.finish-in-document-inventory': 'Finalizați crearea în inventarul de documente.',
  /** The word before a variant's chip in the variant banners ("the variant [Alpha]"), kept on one line with the chip */
  'banners.variant.lead.variant': 'varianta',
  /**
   * The text for the banner that appears when a document is not in the selected variant
   * @deprecated no longer in use. Kept with its original tags: published translations still carry
   * them, so reusing the key with other tags would break those locales.
   */
  'banners.variant.not-in-variant':
    'Nu există niciun document de variantă <PerspectiveTitle>{{perspectiveTitle}}</PerspectiveTitle> pentru <VariantBadge>{{variantTitle}}</VariantBadge>.',
  /**
   * The text for the banner that appears in Drafts when the document has no draft for the selected variant.
   * `VariantBadge` renders the word "variant" and the variant's chip.
   */
  'banners.variant.not-in-variant-drafts':
    'Acest document nu are încă o ciornă pentru <VariantBadge>{{variantTitle}}</VariantBadge>. Creați una pentru a începe editarea.',
  /** The variant banner in a scheduled release, which is locked. `ReleaseBadge` renders the word "release" and the release's chip */
  'banners.variant.not-in-variant-locked-release':
    '<ReleaseBadge>{{releaseTitle}}</ReleaseBadge> programat este blocat. Anulați programarea pentru a adăuga o versiune pentru <VariantBadge>{{variantTitle}}</VariantBadge>.',
  /** The variant banner in Published, for a document without Drafts (live edit, or drafts off): the variant is created in place */
  'banners.variant.not-in-variant-published':
    'Acest document nu are încă o versiune publicată pentru <VariantBadge>{{variantTitle}}</VariantBadge>. Creați una pentru a începe editarea.',
  /** The variant banner in Published when the variant has no draft either: the action creates the draft and switches to Drafts */
  'banners.variant.not-in-variant-published-create-in-drafts':
    'Acest document nu are încă o versiune publicată pentru <VariantBadge>{{variantTitle}}</VariantBadge>. Creați una în <DraftsBadge>{{draftsTitle}}</DraftsBadge> pentru a începe editarea.',
  /** The variant banner in Published when the variant has a draft: the action switches to Drafts */
  'banners.variant.not-in-variant-published-switch-to-drafts':
    'Acest document nu are încă o versiune publicată pentru <VariantBadge>{{variantTitle}}</VariantBadge>. Ciorna sa se află în <DraftsBadge>{{draftsTitle}}</DraftsBadge>.',
  /** The variant banner in an open release (at a time, not yet scheduled) when the document has no version for the variant in it */
  'banners.variant.not-in-variant-release':
    'Acest document nu are încă o versiune pentru <VariantBadge>{{variantTitle}}</VariantBadge> în <ReleaseBadge>{{releaseTitle}}</ReleaseBadge>. Creați una pentru a începe editarea.',
  /** The variant banner in an ASAP release */
  'banners.variant.not-in-variant-release-asap':
    'Acest document nu are încă o versiune pentru <VariantBadge>{{variantTitle}}</VariantBadge> în <ReleaseBadge>{{releaseTitle}}</ReleaseBadge> ASAP. Creați una pentru a începe editarea.',
  /** The variant banner in an undecided release */
  'banners.variant.not-in-variant-release-undecided':
    'Acest document nu are încă o versiune pentru <VariantBadge>{{variantTitle}}</VariantBadge> în <ReleaseBadge>{{releaseTitle}}</ReleaseBadge> nedecis. Creați una pentru a începe editarea.',
  /**
   * The variant banner's sentence in Drafts without its instruction, followed by the link into the
   * document inventory while the inventory is open
   */
  'banners.variant.statement.no-draft':
    'Acest document nu are încă o ciornă pentru <VariantBadge>{{variantTitle}}</VariantBadge>.',
  /** The variant banner's sentence in Published without its instruction, followed by the link into the document inventory */
  'banners.variant.statement.no-published-version':
    'Acest document nu are încă o versiune publicată pentru <VariantBadge>{{variantTitle}}</VariantBadge>.',
  /** The variant banner's sentence in an open release without its instruction, followed by the link into the document inventory */
  'banners.variant.statement.no-release-version':
    'Acest document nu are încă o versiune pentru <VariantBadge>{{variantTitle}}</VariantBadge> în <ReleaseBadge>{{releaseTitle}}</ReleaseBadge>.',
  /** The variant banner's sentence in an ASAP release without its instruction, followed by the link into the document inventory */
  'banners.variant.statement.no-release-version-asap':
    'Acest document nu are încă o versiune pentru <VariantBadge>{{variantTitle}}</VariantBadge> în <ReleaseBadge>{{releaseTitle}}</ReleaseBadge> ASAP.',
  /** The variant banner's sentence in an undecided release without its instruction, followed by the link into the document inventory */
  'banners.variant.statement.no-release-version-undecided':
    'Acest document nu are încă o versiune pentru <VariantBadge>{{variantTitle}}</VariantBadge> în <ReleaseBadge>{{releaseTitle}}</ReleaseBadge>, care este nedecisă.',
  /** Description of toast that will appear while the document is added to the variant */
  'banners.variant.waiting.description':
    'Vă rugăm să așteptați în timp ce documentul este adăugat în variantă. Nu ar trebui să dureze mai mult de câteva secunde.',
  /** Title of toast that will appear while the document is added to the variant */
  'banners.variant.waiting.title': 'Se adaugă documentul în variantă…',

  /** Browser/tab title when creating a new document of a given type */
  'browser-document-title.new-document': 'Document nou {{schemaType}}',
  /** Browser/tab title when editing a document where the title cannot be resolved from preview configuration */
  'browser-document-title.untitled-document': 'Fără titlu',

  /** The action menu button aria-label */
  'buttons.action-menu-button.aria-label': 'Deschide acțiunile documentului',
  /** The action menu button tooltip */
  'buttons.action-menu-button.tooltip': 'Acțiuni document',
  /** The aria-label for the collapse pane button on the document panel header */
  'buttons.focus-pane-button.aria-label.collapse':
    'Ieși din modul de concentrare (afișează navigarea)',
  /** The aria-label for the focus pane button on the document panel header */
  'buttons.focus-pane-button.aria-label.focus': 'Intră în modul de concentrare (ascunde navigarea)',
  /** The tooltip for the collapse pane button on the document panel header */
  'buttons.focus-pane-button.tooltip.collapse': 'Ieși din modul de concentrare',
  /** The tooltip for the focus pane button on the document panel header */
  'buttons.focus-pane-button.tooltip.focus': 'Intră în modul de concentrare',
  /** The aria-label for the split pane button on the document panel header */
  'buttons.split-pane-button.aria-label': 'Împarte panoul dreapta',
  /** The tool tip for the split pane button on the document panel header */
  'buttons.split-pane-button.tooltip': 'Împarte panoul dreapta',
  /** The title for the close button on the split pane on the document panel header */
  'buttons.split-pane-close-button.title': 'Închide panoul împărțit',
  /** The title for the close group button on the split pane on the document panel header */
  'buttons.split-pane-close-group-button.title': 'Închide grupul de panouri',

  /** The text for the canvas linked banner action button */
  'canvas.banner.edit-in-canvas-action': 'Editează în Canvas',
  /** The text for the canvas linked banner when the document in editable mode*/
  'canvas.banner.editable.linked-text': 'Acest document poate fi editat în Canvas.',
  /** The description for the canvas linked banner popover in editable mode*/
  'canvas.banner.editable.popover-description':
    'Canvas vă permite să scrieți liber, apoi să actualizați conținutul în Studio fără copiere manuală câmp cu câmp.',
  /** The heading for the canvas linked banner popover in editable mode*/
  'canvas.banner.editable.popover-heading': 'Scriere liberă',
  /** The text for the canvas linked banner when the document is a draft */
  'canvas.banner.linked-text.draft': 'Acest document draft este legat de Canvas',
  /** The text for the canvas linked banner when the document is a live document */
  'canvas.banner.linked-text.published': 'Acest document live este legat de Canvas',
  /** The text for the canvas linked banner when the document is a version document */
  'canvas.banner.linked-text.version': 'Acest document versiune este legat de Canvas',
  /** The text for the canvas linked banner popover button */
  'canvas.banner.popover-button-text': 'Află mai multe',
  /** The description for the canvas linked banner popover */
  'canvas.banner.popover-description':
    'Canvas îți permite să creezi într-un editor liber care se mapează automat înapoi în Studio ca și conținut structurat - pe măsură ce tastezi.',
  /** The heading for the canvas linked banner popover */
  'canvas.banner.popover-heading': 'Creare orientată pe idei',

  /** The description for the changes banner */
  'changes.banner.description':
    'Se afișează istoricul pentru versiunea <strong>{{perspective}}</strong> a acestui document.',
  /** The tooltip for the changes banner */
  'changes.banner.tooltip':
    'Această vizualizare arată schimbările care au avut loc într-o versiune specifică a acestui document. Selectați o versiune diferită pentru a vedea schimbările acesteia',
  /** The label used in the changes inspector for the from selector */
  'changes.from.label': 'De la',
  'changes.tab.history': 'Istoric',
  'changes.tab.review-changes': 'Revizuiește schimbările',
  /** The label used in the changes inspector for the to selector */
  'changes.to.label': 'La',

  /** The error message shown when the specified document comparison mode is not supported */
  'compare-version.error.invalidModeParam':
    '"{{input}}" nu este un mod de comparare a documentelor suportat.',
  /** The error message shown when the next document for comparison could not be extracted from the URL */
  'compare-version.error.invalidNextDocumentParam': 'Parametrul documentului următor este invalid.',
  /** The error message shown when the document comparison URL could not be parsed */
  'compare-version.error.invalidParams.title': 'Imposibil de comparat documentele',
  /** The error message shown when the previous document for comparison could not be extracted from the URL */
  'compare-version.error.invalidPreviousDocumentParam':
    'Parametrul documentului anterior este invalid.',
  /** The error message shown when releases failed to load */
  'compare-version.error.loadReleases.title': 'Încărcarea lansărilor a eșuat',
  /** The error message shown when document versions or variants failed to load */
  'compare-version.error.loadVersions.title': 'Încărcarea versiunilor a eșuat',

  /** The title used when comparing versions of a document, with Content Variants on */
  'compare-versions.comparison-view.title': 'Vizualizare comparativă',
  /** The next side of Compare versions before a version is picked to compare with */
  'compare-versions.empty.description': 'Alege mai sus o versiune cu care să compari',
  /** The text for the tooltip when the "Compare versions" action for a document is disabled */
  'compare-versions.menu-item.disabled-reason':
    'Nu există alte versiuni ale acestui document pentru a compara.',
  /** The text for the "Compare versions" action for a document */
  'compare-versions.menu-item.title': 'Compară versiunile',
  /** A side of Compare versions whose version no longer exists */
  'compare-versions.missing-version': 'Această versiune nu mai există. Alege alta mai sus.',
  /** A side's picker in Compare versions when the URL names a version that does not exist */
  'compare-versions.picker.missing': 'Versiune lipsă',
  /** The next side's picker in Compare versions before a version is picked */
  'compare-versions.picker.placeholder': 'Alege o versiune',
  /** The label before the right side's picker in Compare versions: the version whose changes are marked */
  'compare-versions.side.compared': 'Comparat cu',
  /** The label before the left side's picker in Compare versions: the version the other side is compared against */
  'compare-versions.side.reference': 'Referință',
  /** The string used to label draft documents */
  'compare-versions.status.draft': 'Ciornă',
  /** The string used to label published documents */
  'compare-versions.status.published': 'Publicat',
  /** The title used when comparing versions of a document */
  'compare-versions.title': 'Compară versiunile',

  /** The text in the "Cancel" button in the confirm delete dialog that cancels the action and closes the dialog */
  'confirm-delete-dialog.cancel-button.text': 'Anulează',
  /** Used in `confirm-delete-dialog.cdr-summary.title` */
  'confirm-delete-dialog.cdr-summary.document-count_few': undefined, // '{{count}} documents'
  /** Used in `confirm-delete-dialog.cdr-summary.title` */
  'confirm-delete-dialog.cdr-summary.document-count_one': '1 document',
  /** Used in `confirm-delete-dialog.cdr-summary.title` */
  'confirm-delete-dialog.cdr-summary.document-count_other': undefined, // '{{count}} documents'
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'confirm-delete-dialog.cdr-summary.subtitle_few': undefined, // 'Datasets: {{datasets}}'
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'confirm-delete-dialog.cdr-summary.subtitle_one': 'Set de date: {{datasets}}',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'confirm-delete-dialog.cdr-summary.subtitle_other': undefined, // 'Datasets: {{datasets}}'
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'confirm-delete-dialog.cdr-summary.subtitle_unavailable_few': undefined, // 'Unavailable datasets'
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'confirm-delete-dialog.cdr-summary.subtitle_unavailable_one': 'Set de date indisponibil',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'confirm-delete-dialog.cdr-summary.subtitle_unavailable_other': undefined, // 'Unavailable datasets'
  /** The text that appears in the title `<summary>` that includes the list of CDRs (plural) */
  'confirm-delete-dialog.cdr-summary.title_few': undefined, // '{{documentCount}} in {{count}} datasets'
  /** The text that appears in the title `<summary>` that includes the list of CDRs (singular) */
  'confirm-delete-dialog.cdr-summary.title_one': '{{documentCount}} într-un alt set de date',
  /** The text that appears in the title `<summary>` that includes the list of CDRs (plural) */
  'confirm-delete-dialog.cdr-summary.title_other': undefined, // '{{documentCount}} in {{count}} datasets'
  /** Appears when hovering over the copy button to copy */
  'confirm-delete-dialog.cdr-table.copy-id-button.tooltip': 'Copiază ID-ul în clipboard',
  /** The header for the dataset column in the list of cross-dataset references found */
  'confirm-delete-dialog.cdr-table.dataset.label': 'Set de date',
  /** The header for the document ID column in the list of cross-dataset references found */
  'confirm-delete-dialog.cdr-table.document-id.label': 'ID document',
  /** The toast title when the copy button has been clicked but copying failed */
  'confirm-delete-dialog.cdr-table.id-copied-toast.title-failed':
    'Copierea ID-ului documentului a eșuat',
  /** The header for the project ID column in the list of cross-dataset references found */
  'confirm-delete-dialog.cdr-table.project-id.label': 'ID Proiect',
  /** The text in the "Delete anyway" button in the confirm delete dialog that confirms the action */
  'confirm-delete-dialog.confirm-anyway-button.text_delete': 'Șterge oricum',
  /** The text in the "Delete anyway" button when the document has multiple versions */
  'confirm-delete-dialog.confirm-anyway-button.text_delete_few': undefined, // 'Delete all versions anyway'
  /** The text in the "Delete anyway" button when the document only has a single version */
  'confirm-delete-dialog.confirm-anyway-button.text_delete_one': 'Șterge oricum',
  /** The text in the "Delete anyway" button when the document has multiple versions */
  'confirm-delete-dialog.confirm-anyway-button.text_delete_other': undefined, // 'Delete all versions anyway'
  /** The text in the "Unpublish anyway" button in the confirm delete dialog that confirms the action */
  'confirm-delete-dialog.confirm-anyway-button.text_unpublish': 'Retrage oricum',
  /** The text in the "Delete now" button in the confirm delete dialog that confirms the action */
  'confirm-delete-dialog.confirm-button.text_delete': 'Șterge acum',
  /** The text in the "Delete now" button when the document has multiple versions */
  'confirm-delete-dialog.confirm-button.text_delete_few': undefined, // 'Delete all versions'
  /** The text in the "Delete now" button when the document only has a single version */
  'confirm-delete-dialog.confirm-button.text_delete_one': 'Șterge documentul',
  /** The text in the "Delete now" button when the document has multiple versions */
  'confirm-delete-dialog.confirm-button.text_delete_other': undefined, // 'Delete all versions'
  /** The text in the "Unpublish now" button in the confirm delete dialog that confirms the action */
  'confirm-delete-dialog.confirm-button.text_unpublish': 'Retrage acum',
  /** If no referring documents are found, this text appears above the cancel and confirmation buttons */
  'confirm-delete-dialog.confirmation.text_delete':
    'Sunteți sigur că doriți să ștergeți „<DocumentTitle/>”?',
  /** The confirmation text when the document has multiple versions */
  'confirm-delete-dialog.confirmation.text_delete_few': undefined, // 'Are you sure you want to delete all the versions of this document?'
  /** The confirmation text when the document only has a single version */
  'confirm-delete-dialog.confirmation.text_delete_one': 'Sigur doriți să ștergeți acest document?',
  /** The confirmation text when the document has multiple versions */
  'confirm-delete-dialog.confirmation.text_delete_other': undefined, // 'Are you sure you want to delete all the versions of this document?'
  /** If no referring documents are found, this text appears above the cancel and confirmation buttons */
  'confirm-delete-dialog.confirmation.text_unpublish':
    'Sunteți sigur că doriți să retrageți „<DocumentTitle/>”?',
  /** The text body of the error dialog. */
  'confirm-delete-dialog.error.message.text':
    'A apărut o eroare în timpul încărcării documentelor referitoare.',
  /** The text in the retry button of the confirm delete dialog if an error occurred. */
  'confirm-delete-dialog.error.retry-button.text': 'Reîncearcă',
  /** The header of the confirm delete dialog if an error occurred while the confirm delete dialog was open. */
  'confirm-delete-dialog.error.title.text': 'Eroare',
  /** The header of the confirm delete dialog */
  'confirm-delete-dialog.header.text_delete': 'Ștergeți documentul?',
  /** The header of the confirm delete dialog */
  'confirm-delete-dialog.header.text_unpublish': 'Retrageți documentul?',
  /** The text that appears while the referring documents are queried */
  'confirm-delete-dialog.loading.text': 'Se caută documente referitoare…',
  /** Shown if there are references to other documents but the user does not have the permission to see the relevant document IDs */
  'confirm-delete-dialog.other-reference-count.title_few': undefined, // '{{count}} other references not shown'
  /** Shown if there are references to other documents but the user does not have the permission to see the relevant document IDs */
  'confirm-delete-dialog.other-reference-count.title_one': '1 altă referință nu este afișată',
  /** Shown if there are references to other documents but the user does not have the permission to see the relevant document IDs */
  'confirm-delete-dialog.other-reference-count.title_other': undefined, // '{{count}} other references not shown'
  /** Text in the tooltip of this component if hovering over the info icon */
  'confirm-delete-dialog.other-reference-count.tooltip':
    'Nu putem afișa metadatele pentru aceste referințe din cauza lipsei unui token de acces pentru seturile de date relevante.',
  /** Appears when unable to render a document preview in the referring document list */
  'confirm-delete-dialog.preview-item.preview-unavailable.subtitle': 'ID: {{documentId}}',
  /** Appears when unable to render a document preview in the referring document list */
  'confirm-delete-dialog.preview-item.preview-unavailable.title': 'Previzualizare indisponibilă',
  /** Warns the user of affects to other documents if the action is confirmed (delete) */
  'confirm-delete-dialog.referential-integrity-disclaimer.text_delete':
    'Dacă ștergeți acest document, documentele care se referă la el nu vor mai putea să îl acceseze.',
  /** Warns the user of affects to other documents if the action is confirmed (unpublish) */
  'confirm-delete-dialog.referential-integrity-disclaimer.text_unpublish':
    'Dacă retrageți acest document, documentele care se referă la el nu vor mai putea să îl acceseze.',
  /** Tells the user the count of how many other referring documents there are before listing them. (plural) */
  'confirm-delete-dialog.referring-document-count.text_few': undefined, // '{{count}} documents refer to “<DocumentTitle/>”'
  /** Tells the user the count of how many other referring documents there are before listing them. (singular) */
  'confirm-delete-dialog.referring-document-count.text_one':
    '1 document se referă la „<DocumentTitle/>”',
  /** Tells the user the count of how many other referring documents there are before listing them. (plural) */
  'confirm-delete-dialog.referring-document-count.text_other': undefined, // '{{count}} documents refer to “<DocumentTitle/>”'
  /** Describes the list of documents that refer to the one trying to be deleted (delete) */
  'confirm-delete-dialog.referring-documents-descriptor.text_delete':
    'Este posibil să nu puteți șterge „<DocumentTitle/>” deoarece următoarele documente se referă la el:',
  /** Describes the list of documents that refer to the one trying to be deleted (unpublish) */
  'confirm-delete-dialog.referring-documents-descriptor.text_unpublish':
    'Este posibil să nu puteți retrage „<DocumentTitle/>” deoarece următoarele documente se referă la el:',

  /** The text for the cancel button in the confirm dialog used in document action shortcuts if none is provided */
  'confirm-dialog.cancel-button.fallback-text': 'Anulează',
  /** The text for the confirm button in the confirm dialog used in document action shortcuts if none is provided */
  'confirm-dialog.confirm-button.fallback-text': 'Confirmă',

  /** For the default structure definition, the title for the "Content" pane */
  'default-definition.content-title': 'Conținut',

  /** The text shown if there was an error while getting the document's title via a preview value */
  'doc-title.error.text': 'Eroare: {{errorMessage}}',
  /** The text shown if the preview value for a document is non-existent or empty */
  'doc-title.fallback.text': 'Fără titlu',
  /** The text shown if a document's title via a preview value cannot be determined due to an unknown schema type */
  'doc-title.unknown-schema-type.text': 'Tip de schemă necunoscut: {{schemaType}}',

  /** Accessibility label for the close button of the "Inspect" inspector */
  'document-inspector.close-button.aria-label': 'Închide inspectorul',
  /** Tooltip text shown for the close button of the document inspector */
  'document-inspector.close-button.tooltip': 'Închide',
  /** Accessibility label and tooltip of the button on the top line of the "Inspect" inspector, which copies the whole document */
  'document-inspector.copy-document-button.label': 'Copiază documentul',
  /** Accessibility label and tooltip of the button of a line in the "Inspect" inspector, right after it copied the line's value */
  'document-inspector.copy-value-button.copied': 'Copiat',
  /** Accessibility label and tooltip of the button that copies the value of a line in the "Inspect" inspector */
  'document-inspector.copy-value-button.label': 'Copiază valoarea',
  /** Title of the toast shown when the "Inspect" inspector could not copy a line's value */
  'document-inspector.copy-value-toast.title-failed': 'Copierea valorii a eșuat',
  /**
   * The title shown in the dialog header, when inspecting a valid document
   * @deprecated no longer in use
   */
  'document-inspector.dialog.title': 'Inspectând <DocumentTitle/>',
  /**
   * The title shown in the dialog header, when the document being inspected is not created yet/has no value
   * @deprecated no longer in use
   */
  'document-inspector.dialog.title-no-value': 'Fără valoare',
  /** Accessibility label for the close button shown when an inspector panel failed to render */
  'document-inspector.error.close-button.aria-label': 'Închide panoul',
  /** Text explaining that the inspector panel failed to render */
  'document-inspector.error.description': 'A apărut o eroare la randarea acestui panou.',
  /** Label for the button that attempts to render the inspector panel again */
  'document-inspector.error.retry-button.text': 'Reîncearcă',
  /** The title shown in the inspector panel header when the panel failed to render */
  'document-inspector.error.title': 'Ceva a mers greșit',
  /** Title of the "Inspect" inspector, shown in its header and in the menu item that opens it */
  'document-inspector.menu-item.title': 'Inspectează',
  /** the placeholder text for the search input of the "Inspect" inspector */
  'document-inspector.search.placeholder': 'Caută',
  /** The "parsed" view mode, meaning the JSON is searchable, collapsible etc */
  'document-inspector.view-mode.parsed': 'Analizat',
  /** The "raw" view mode, meaning the JSON is presented syntax-highlighted, but with no other features - optimal for copying */
  'document-inspector.view-mode.raw-json': 'JSON Brut',

  /** Placeholder of the filter input in the variants and releases menus of the document header */
  'document-panel-navigation.filter-placeholder': 'Caută',
  /** Label of the releases menu trigger in the document header when no release is selected */
  'document-panel-navigation.releases.button.text': 'Release-uri',
  /** Placeholder of the search field in the releases menu of the document header */
  'document-panel-navigation.releases.filter-placeholder': 'Caută release-uri…',
  /** A scheduled release in the releases menu of the document header: its title and publish date */
  'document-panel-navigation.releases.item.title-with-date': '{{title}} · {{date}}',
  /** Section header listing the releases the document can be added to, when it is in none yet */
  'document-panel-navigation.releases.section.add-to': 'Adaugă acest document la',
  /** Section header listing the releases the document can be added to, below the ones it is already in */
  'document-panel-navigation.releases.section.add-to-more': 'Adaugă la mai multe release-uri',
  /**
   * Section header listing the releases the document has a version in
   * @deprecated no longer in use
   */
  'document-panel-navigation.releases.section.in-releases_few': undefined, // 'In {{count}} releases'
  /**
   * Section header listing the releases the document has a version in
   * @deprecated no longer in use
   */
  'document-panel-navigation.releases.section.in-releases_one': 'În {{count}} release',
  /**
   * Section header listing the releases the document has a version in
   * @deprecated no longer in use
   */
  'document-panel-navigation.releases.section.in-releases_other': undefined, // 'In {{count}} releases'
  /**
   * Tooltip on the "In 0 releases" section header of the releases menu in the document header
   * @deprecated no longer in use
   */
  'document-panel-navigation.releases.section.no-releases-tooltip':
    'Acest document nu se află încă în niciun release. Alege unul mai jos pentru a-l adăuga.',
  /**
   * Section header listing the releases the document has no version in
   * @deprecated no longer in use
   */
  'document-panel-navigation.releases.section.other': 'Alte release-uri',
  /** Section header listing the releases the document has a version in, with how many */
  'document-panel-navigation.releases.section.with-document': undefined, // 'Releases with this document ({{count}})'
  /** Label of the scheduled drafts menu trigger in the document header when none is open */
  'document-panel-navigation.scheduled-drafts.button.text': 'Ciorne programate',
  /** Placeholder of the search field in the scheduled drafts menu of the document header */
  'document-panel-navigation.scheduled-drafts.filter-placeholder': 'Caută ciorne programate…',
  /** Section header listing the dates the scheduled drafts of the document go out */
  'document-panel-navigation.scheduled-drafts.section.scheduled-for': 'Programat pentru',
  /** Label of the variants menu trigger in the document header when no variant is selected */
  'document-panel-navigation.variants.button.text': 'Variante',
  /** Placeholder of the search field in the variants menu of the document header */
  'document-panel-navigation.variants.filter-placeholder': 'Caută definiții de variante…',
  /**
   * Section header listing the variants the document has versions in
   * @deprecated no longer in use
   */
  'document-panel-navigation.variants.section.has-variants_few': undefined, // 'Has {{count}} variants'
  /**
   * Section header listing the variants the document has versions in
   * @deprecated no longer in use
   */
  'document-panel-navigation.variants.section.has-variants_one': 'Are {{count}} variantă',
  /**
   * Section header listing the variants the document has versions in
   * @deprecated no longer in use
   */
  'document-panel-navigation.variants.section.has-variants_other': undefined, // 'Has {{count}} variants'
  /**
   * Tooltip on the "Has no variants" section header of the variants menu in the document header
   * @deprecated no longer in use
   */
  'document-panel-navigation.variants.section.no-variants-tooltip':
    'Acest document nu are încă nicio variantă. Alege una de mai jos pentru a crea o variantă',
  /** Section header listing the variants the document has versions in, with how many */
  'document-panel-navigation.variants.section.of-document': undefined, // 'Variants of this document ({{count}})'
  /** Section header listing the variants the document has no version in */
  'document-panel-navigation.variants.section.other': 'Alte variante',
  /** Tooltip on the version count of a variants menu item. `{{bundles}}` lists the bundle titles */
  'document-panel-navigation.variants.versions-tooltip_few': undefined, // '{{count}} versions: {{bundles}}'
  /** Tooltip on the version count of a variants menu item. `{{bundles}}` lists the bundle titles */
  'document-panel-navigation.variants.versions-tooltip_one': '{{count}} versiune: {{bundles}}',
  /** Tooltip on the version count of a variants menu item. `{{bundles}}` lists the bundle titles */
  'document-panel-navigation.variants.versions-tooltip_other': undefined, // '{{count}} versions: {{bundles}}'

  /** The text for when a form is hidden */
  'document-view.form-view.form-hidden': 'Acest formular este ascuns',
  /** Fallback title shown when a form title is not provided */
  'document-view.form-view.form-title-fallback': 'Fără titlu',
  /** The text for when the form view is loading a document */
  'document-view.form-view.loading': 'Se încarcă documentul…',
  /** The description of the sync lock toast on the form view */
  'document-view.form-view.sync-lock-toast.description':
    'Vă rugăm să așteptați în timp ce documentul este sincronizat. Acest lucru se întâmplă de obicei imediat după ce documentul a fost publicat și nu ar trebui să dureze mai mult de câteva secunde',
  /** The title of the sync lock toast on the form view */
  'document-view.form-view.sync-lock-toast.title': 'Sincronizare document…',
  /** Description of the toast shown when recent edits haven't synced for a while (still retrying) */
  'document-view.form-view.sync-pending.description':
    'Vom continua să încercăm. Modificările dvs. sunt păstrate în browser între timp.',
  /** Title of the toast shown when recent edits haven't synced for a while (still retrying) */
  'document-view.form-view.sync-pending.title': 'Modificările dvs. nu se salvează',
  /** Description of the toast shown when the connection is back and buffered edits are being submitted */
  'document-view.form-view.sync-recovering.description':
    'Editarea va relua imediat ce modificările dvs. sunt salvate.',
  /** Title of the toast shown when the connection is back and buffered edits are being submitted */
  'document-view.form-view.sync-recovering.title': 'Se salvează modificările dvs.…',
  /** Description of the toast shown when edits have been unsynced long enough that editing is locked */
  'document-view.form-view.sync-stalled.description':
    'Editarea este întreruptă până când acestea se salvează. Modificările dvs. sunt păstrate în browser, deci păstrați această filă deschisă în timp ce continuăm să încercăm.',
  /** Title of the toast shown when edits have been unsynced long enough that editing is locked */
  'document-view.form-view.sync-stalled.title': 'Modificările dvs. tot nu se salvează',

  /** The description for the document favorite action */
  'document.favorites.add-to-favorites': 'Adaugă la favorite',
  /** The description for the document unfavorite action */
  'document.favorites.remove-from-favorites': 'Șterge din favorite',
  /** Details about a singleton document */
  'document.singleton.details': 'Acesta este un document singleton cu id-ul „{{documentGroupId}}”',
  /** The label describing singleton documents */
  'document.singleton.label': 'Singleton',

  /** The description for the events inspector when we can't load the document so we default to compare with published */
  'events.compare-with-published.description':
    'Nu putem încărca schimbările pentru acest document, probabil din cauza politicii de retenție a istoricului planului dumneavoastră, aceasta vă arată cum versiunea <strong>{{version}}</strong> se compară cu versiunea <strong>publicată</strong>.',
  /** The title for the events inspector when we can't load the document so we default to compare with published */
  'events.compare-with-published.title': 'Comparând cu versiunea publicată',
  /**The title for the menu items that will be shown when expanding a publish release event to inspect the document */
  'events.inspect.release': 'Inspectează documentul <VersionBadge>{{releaseTitle}}</VersionBadge>',
  /**The title for the menu items that will be shown when expanding a publish draft event to inspect the draft document*/
  'events.open.draft': 'Deschide documentul <VersionBadge>draft</VersionBadge>',
  /**The title for the menu items that will be shown when expanding a publish release event to inspect the release*/
  'events.open.release': 'Deschide lansarea <VersionBadge>{{releaseTitle}}</VersionBadge>',

  /** The text for the add reference item in the incoming references input */
  'incoming-references-input.add-reference-item': 'Adaugă element',
  /** The aria-label for the incoming references list */
  'incoming-references-input.list-label': 'Referințe primite de tipul {{type}}',
  /** The text for the no items in the incoming references input */
  'incoming-references-input.no-items': 'Niciun element',
  /** The text for the reference from in the incoming references input */
  'incoming-references-input.reference-from': 'Referință de la {{type}}',
  /** The text for the schema type not found in the incoming references input */
  'incoming-references-input.schema-type-not-found': 'Tipul de schemă {{type}} nu a fost găsit',
  /** The text for the type to search in the incoming references input */
  'incoming-references-input.type-to-search': 'Tastați pentru a căuta',
  /** The text for the loading state in the incoming references input */
  'incoming-references-input.types-loading': 'Se încarcă documentele...',
  /** The text for the loading state in the incoming references input */
  'incoming-references-input.types-loading-cross-dataset':
    'Se încarcă documentele între seturi de date...',
  /** The text for the no references defined in the incoming references input */
  'incoming-references-input.types-not-defined':
    'Nu sunt definite referințe primite pentru acest tip, consultați documentația pentru mai multe informații.',

  /** The text shown if there are no incoming references in the inspector */
  'incoming-references-pane.no-references': 'Nu au fost găsite referințe primite.',
  /** The text shown if there are no incoming references for a type */
  'incoming-references-pane.no-references-found': 'Nu s-au găsit referințe de acest tip.',
  /** The text shown if there is no schema type found for a document in the incoming references pane */
  'incoming-references-pane.schema-type-not-found': 'Tipul de schemă {{type}} nu a fost găsit',

  /** The loading messaging for when the tooltip is still loading permission info */
  'insufficient-permissions-message-tooltip.loading-text': 'Se încarcă…',

  /** --- Menu items --- */
  /** The menu item group title to use for the Action menu items */
  'menu-item-groups.actions-group': 'Acțiuni',
  /** The menu item group title to use for the Layout menu items */
  'menu-item-groups.layout-group': 'Aspect',
  /** The menu item group title to use for the Sort menu items */
  'menu-item-groups.sorting-group': 'Sortare',

  /** The menu item title to use the compact view */
  'menu-items.layout.compact-view': 'Vizualizare compactă',
  /** The menu item title to use the detailed view */
  'menu-items.layout.detailed-view': 'Vizualizare detaliată',
  /** The menu item title that restores the structure-configured default layout */
  'menu-items.layout.restore-default': 'Vizualizare implicită',
  /** Tooltip shown when the restore-default layout item is disabled (default already in use) */
  'menu-items.layout.restore-default.disabled-reason': 'Se utilizează deja vizualizarea implicită',
  /** The menu item title to Sort by Created */
  'menu-items.sort-by.created': 'Sortează după Data Creării',
  /** The menu item title to Sort by Last Edited */
  'menu-items.sort-by.last-edited': 'Sortează după Ultima Editare',
  /** The menu item title that restores the structure-configured default sort order */
  'menu-items.sort-by.restore-default': 'Sortare implicită',
  /** Tooltip shown when the restore-default sort item is disabled (default already in use) */
  'menu-items.sort-by.restore-default.disabled-reason':
    'Se utilizează deja ordinea de sortare implicită',

  /** The link text of the no document type screen that appears directly below the subtitle */
  'no-document-types-screen.link-text': 'Află cum să adaugi un tip de document →',
  /** The subtitle of the no document type screen that appears directly below the title */
  'no-document-types-screen.subtitle':
    'Vă rugăm să definiți cel puțin un tip de document în schema dvs.',
  /** The title of the no document type screen */
  'no-document-types-screen.title': 'Niciun tip de document',

  /** Text shown on back button visible on smaller breakpoints */
  'pane-header.back-button.text': 'Înapoi',
  /** tooltip text (via `title` attribute) for the menu button */
  'pane-header.context-menu-button.tooltip': 'Afișează meniul',
  /** Appears in a document list pane header if there are more than one option for create. This is the label for that menu */
  'pane-header.create-menu.label': 'Creează',
  /** Tooltip displayed on the create new button in document lists */
  'pane-header.create-new-button.tooltip': 'Creează un document nou',
  /** The `aria-label` for the disabled button in the pane header if create permissions are granted */
  'pane-header.disabled-created-button.aria-label': 'Permisiuni insuficiente',

  /** The text shown in the tooltip of pane item previews of documents if there are unpublished edits */
  'pane-item.draft-status.has-draft.tooltip': 'Editat <RelativeTime/>',
  /** The text shown in the tooltip of pane item previews of documents if there are no unpublished edits */
  'pane-item.draft-status.no-draft.tooltip': 'Fără editări nepublicate',
  /** The subtitle tor pane item previews if there isn't a matching schema type found */
  'pane-item.missing-schema-type.subtitle': 'Document: <Code>{{documentId}}</Code>',
  /** The title tor pane item previews if there isn't a matching schema type found */
  'pane-item.missing-schema-type.title':
    'Nu s-a găsit schema pentru tipul <Code>{{documentType}}</Code>',
  /** The text shown in the tooltip of pane item previews of documents if there are unpublished edits */
  'pane-item.published-status.has-published.tooltip': 'Publicat <RelativeTime/>',
  /** The text shown in the tooltip of pane item previews of documents if there are no unpublished edits */
  'pane-item.published-status.no-published.tooltip': 'Fără editări nepublicate',

  /** The text used in the document header title if there is an error */
  'panes.document-header-title.error.text': 'Eroare: {{error}}',
  /** The text used in the document header title if creating a new item */
  'panes.document-header-title.new.text': 'Nou {{schemaType}}',
  /** The text used in the document header title if no other title can be determined */
  'panes.document-header-title.untitled.text': 'Fără titlu',
  /** The help text saying that we have given up on automatic retry */
  'panes.document-list-pane.error.max-retries-attempted': undefined, // 'Not automatically retrying after {{count}} unsuccessful attempts.'
  /** The help text saying that we'll retry fetching the document list */
  'panes.document-list-pane.error.retrying': 'Se reîncearcă…',
  /** The error text on the document list pane */
  'panes.document-list-pane.error.text': 'Eroare: <Code>{{error}}</Code>',
  /** The error text on the document list pane */
  'panes.document-list-pane.error.text.dev': 'Eroare: <Code>{{error}}</Code>',
  /** The error text on the document list pane if the browser appears to be offlline */
  'panes.document-list-pane.error.text.offline': 'Conexiunea la Internet pare să fie offline.',
  /** The error title on the document list pane */
  'panes.document-list-pane.error.title': 'Nu s-au putut prelua elementele listei',
  'panes.document-list-pane.error.will-retry-automatically_few': undefined, // 'Retrying… (#{{count}}).'
  /** The help text saying that we'll retry fetching the document list */
  'panes.document-list-pane.error.will-retry-automatically_one': 'Se reîncearcă…',
  'panes.document-list-pane.error.will-retry-automatically_other': undefined, // 'Retrying… (#{{count}}).'
  /** The text of the document list pane if more than a maximum number of documents are returned */
  'panes.document-list-pane.max-items.text': 'Se afișează un număr maxim de {{limit}} documente',
  /** The text of the document list pane if no documents are found for a specified type */
  'panes.document-list-pane.no-documents-of-type.text': 'Niciun document de acest tip',
  /** The text of the document list pane if no documents are found */
  'panes.document-list-pane.no-documents.text': 'Nu s-au găsit rezultate',
  /** The text of the document list pane if no documents are found matching specified criteria */
  'panes.document-list-pane.no-matching-documents.text': 'Nu există documente corespunzătoare',
  /** The search input for the search input on the document list pane */
  'panes.document-list-pane.reconnecting': 'Se încearcă reconectarea…',
  /** The aria-label for the search input on the document list pane */
  'panes.document-list-pane.search-input.aria-label': 'Caută în listă',
  /** The search input for the search input on the document list pane */
  'panes.document-list-pane.search-input.placeholder': 'Caută în listă',
  /** The aria-label for the sort-order control shown beneath the document list search input */
  'panes.document-list-pane.search-ordering.aria-label': 'Modificați ordinea rezultatelor căutării',
  /** The label for the sort-order control beneath the search input, summarising the applied ordering (e.g. "Sorted by relevance") */
  'panes.document-list-pane.search-ordering.label': 'Sortat după {{order}}',
  /** The label for the relevance (best match) option in the document list search sort-order control */
  'panes.document-list-pane.search-ordering.relevance': 'Relevanță',
  /** The sort-order control summary shown when results are ranked by relevance */
  'panes.document-list-pane.search-ordering.summary-relevance': 'Sortat după relevanță',
  /** The tooltip text shown when a sort menu item references fields not present in the current schema */
  'panes.document-list-pane.sort-order.disabled-reason':
    'Această opțiune de sortare folosește câmpuri care nu fac parte din acest tip de document',
  /** The summary title when displaying an error for a document operation result */
  'panes.document-operation-results.error.summary.title': 'Detalii',
  /** The text when a generic operation failed (fallback, generally not shown)  */
  'panes.document-operation-results.operation-error': 'A apărut o eroare în timpul {{context}}',
  /** The text when a delete operation failed  */
  'panes.document-operation-results.operation-error_delete':
    'A apărut o eroare în timpul încercării de a șterge acest document. De obicei, acest lucru înseamnă că există alte documente care se referă la el.',
  /** The text when an unpublish operation failed  */
  'panes.document-operation-results.operation-error_unpublish':
    'A apărut o eroare în timpul încercării de a retrage publicarea acestui document. De obicei, acest lucru înseamnă că există alte documente care se referă la el.',
  /** The text when a generic operation succeeded (fallback, generally not shown)  */
  'panes.document-operation-results.operation-success':
    'Operațiunea {{op}} a fost efectuată cu succes pe document',
  /** The text when copy document ID operation succeeded */
  'panes.document-operation-results.operation-success_copy-id':
    'ID-ul documentului a fost copiat în clipboard',
  /** The text when copy URL operation succeeded  */
  'panes.document-operation-results.operation-success_copy-url':
    'URL-ul documentului a fost copiat în clipboard',
  /**  */
  'panes.document-operation-results.operation-success_createVersion':
    '<Strong>{{title}}</Strong> a fost adăugat la lansare',
  /** The text when a delete operation succeeded  */
  'panes.document-operation-results.operation-success_delete': 'Documentul a fost șters cu succes',
  /** The text when a discard changes operation succeeded  */
  'panes.document-operation-results.operation-success_discardChanges':
    'Toate schimbările de la ultima publicare au fost acum anulate. Schița descartată poate fi încă recuperată din istoric',
  /** The text when a duplicate operation succeeded  */
  'panes.document-operation-results.operation-success_duplicate':
    'Documentul a fost duplicat cu succes',
  /** The text when a publish operation succeeded  */
  'panes.document-operation-results.operation-success_publish':
    '<Strong>{{title}}</Strong> a fost publicat',
  /** The text when a publish operation succeeded in an anonymous version */
  'panes.document-operation-results.operation-success_publishVersion': 'Versiunea a fost publicată',
  /** The text when a restore operation succeeded  */
  'panes.document-operation-results.operation-success_restore':
    '<Strong>{{title}}</Strong> a fost restaurat',
  /** The text when an unpublish operation succeeded  */
  'panes.document-operation-results.operation-success_unpublish':
    '<Strong>{{title}}</Strong> a fost retras de la publicare. O schiță a fost creată din ultima revizie publicată.',
  /** The text when an unpublish operation succeeded for a document in a release */
  'panes.document-operation-results.operation-success_unpublishVersion':
    'Versiunea va fi anulată din publicare când lansarea va fi publicată',
  /** The document title shown when document title is "undefined" in operation message */
  'panes.document-operation-results.operation-undefined-title': 'Fără titlu',
  /** The loading message for the document not found pane */
  'panes.document-pane.document-not-found.loading': 'Se încarcă documentul…',
  /** The text of the document not found pane if the schema is known */
  'panes.document-pane.document-not-found.text':
    'Tipul documentului nu este definit, și un document cu identificatorul <Code>{{id}}</Code> nu a putut fi găsit.',
  /** The title of the document not found pane if the schema is known */
  'panes.document-pane.document-not-found.title': 'Documentul nu a fost găsit',
  /** The text of the document not found pane if the schema is not found */
  'panes.document-pane.document-unknown-type.text':
    'Acest document are tipul de schemă <Code>{{documentType}}</Code>, care nu este definit ca un tip în schema locală a studioului de conținut.',
  /** The title of the document not found pane if the schema is not found or unknown */
  'panes.document-pane.document-unknown-type.title':
    'Tip de document necunoscut: <Code>{{documentType}}</Code>',
  /** The title of the document not found pane if the schema is unknown */
  'panes.document-pane.document-unknown-type.without-schema.text':
    'Acest document nu există, și niciun tip de schemă nu a fost specificat pentru el.',
  /** The loading message shown while the document targeted by the selected variant is resolving */
  'panes.document-pane.variant-target.loading': 'Se încarcă documentul…',
  /** Default message shown while resolving the structure definition for an asynchronous node */
  'panes.resolving.default-message': 'Se încarcă…',
  /** Message shown in place of the structure while a document opened from a link is being found in it */
  'panes.resolving.finding-document-message': 'Se caută documentul în structură…',
  /** Message shown while resolving the structure definition for an asynchronous node and it is taking a while (more than 5s) */
  'panes.resolving.slow-resolve-message': 'Încă se încarcă…',
  /** The text to display when type is missing */
  'panes.unknown-pane-type.missing-type.text':
    'Elementul de structură nu are proprietatea <Code>type</Code> necesară.',
  /** The title of the unknown pane */
  'panes.unknown-pane-type.title': 'Tip de panou necunoscut',
  /** The text to display when type is unknown */
  'panes.unknown-pane-type.unknown-type.text':
    'Elementul de structură de tip <Code>{{type}}</Code> nu este o entitate cunoscută.',

  /** The text for the "Open preview" action for a document */
  'production-preview.menu-item.title': 'Deschide previzualizarea',

  /** The text for the confirm button in the request permission dialog used in the permissions banner */
  'request-permission-dialog.confirm-button.text': 'Trimite cererea',
  /** The description text for the request permission dialog used in the permissions banner */
  'request-permission-dialog.description.text':
    'Cererea dvs. va fi trimisă administratorului (administratorilor) proiectului. Dacă doriți, puteți include și o notă',
  /** The header/title for the request permission dialog used in the permissions banner */
  'request-permission-dialog.header.text': 'Cereți acces pentru editare',
  /** The text describing the note input for the request permission dialog used in the permissions banner */
  'request-permission-dialog.note-input.description.text': 'Dacă doriți, puteți adăuga o notă',
  /** The placeholder for the note input in the request permission dialog used in the permissions banner */
  'request-permission-dialog.note-input.placeholder.text': 'Adaugă notă...',
  /** The error/warning text in the request permission dialog when the user's request has been declined */
  'request-permission-dialog.warning.denied.text':
    'Cererea dvs. de acces la acest proiect a fost refuzată.',
  /** The error/warning text in the request permission dialog when the user's request has been denied due to too many outstanding requests */
  'request-permission-dialog.warning.limit-reached.text':
    'Ați atins limita pentru cererile de roluri în toate proiectele. Vă rugăm să așteptați înainte de a trimite mai multe cereri sau contactați un administrator pentru asistență.',

  /** Label for button when status is saved */
  'status-bar.document-status-pulse.status.saved.text': 'Salvat',
  /** Label for button when status is syncing */
  'status-bar.document-status-pulse.status.syncing.text': 'Se salvează...',
  /** Accessibility label indicating when the document was last published, in relative time, eg "3 weeks ago" */
  'status-bar.publish-status-button.last-published-time.aria-label':
    'Ultima publicare {{relativeTime}}',
  /** Text for tooltip showing explanation of timestamp/relative time, eg "Last published <RelativeTime/>" */
  'status-bar.publish-status-button.last-published-time.tooltip':
    'Ultima publicare <RelativeTime/>',
  /** Accessibility label indicating when the document was last updated, in relative time, eg "2 hours ago" */
  'status-bar.publish-status-button.last-updated-time.aria-label':
    'Ultima actualizare {{relativeTime}}',
  /** Text for tooltip showing explanation of timestamp/relative time, eg "Last updated <RelativeTime/>" */
  'status-bar.publish-status-button.last-updated-time.tooltip':
    'Ultima actualizare <RelativeTime/>',
  /** Aria label for the button */
  'status-bar.review-changes-button.aria-label': 'Revizuiește modificările',
  /** Label for button when status is saved */
  'status-bar.review-changes-button.status.saved.text': 'Salvat!',
  /** Label for button when status is syncing */
  'status-bar.review-changes-button.status.syncing.text': 'Se salvează...',
  /** Text for the secondary text for tooltip for the button */
  'status-bar.review-changes-button.tooltip.changes-saved': 'Modificări salvate',
  /** Primary text for tooltip for the button */
  'status-bar.review-changes-button.tooltip.text': 'Revizuiește modificările',

  /** The text that appears in side the documentation link */
  'structure-error.docs-link.text': 'Vezi documentația',
  /** Labels the error message or error stack of the structure error screen */
  'structure-error.error.label': 'Eroare',
  /** The header that appears at the top of the error screen */
  'structure-error.header.text': 'A fost întâmpinată o eroare în timpul citirii structurii',
  /** The text in the reload button to retry rendering the structure */
  'structure-error.reload-button.text': 'Reîncarcă',
  /** Labels the structure path of the structure error screen */
  'structure-error.structure-path.label': 'Calea structurii',

  /** The aria label for the menu button in the timeline item */
  'timeline-item.menu-button.aria-label': 'Deschide meniul de acțiuni',
  /** The text for the tooltip in menu button the timeline item */
  'timeline-item.menu-button.tooltip': 'Acțiuni',
  /** The text for the collapse action in the timeline item menu */
  'timeline-item.menu.action-collapse': 'Restrânge',
  /** The text for the expand action in the timeline item menu */
  'timeline-item.menu.action-expand': 'Extinde',
  /** The text for the published event menu tooltip when the release is not found */
  'timeline-item.not-found-release.tooltip': 'Lansarea cu id-ul "{{releaseId}}" nu a fost găsită',

  /** The text for the "Inline changes" action, which is used to toggle the visibility of content diffs inside inputs */
  'toggle-inline-changes.menu-item.title': 'Modificări în linie',
})
