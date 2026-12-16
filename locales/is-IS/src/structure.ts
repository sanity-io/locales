import {removeUndefinedLocaleResources} from 'sanity'

export default removeUndefinedLocaleResources({
  /** Label for the "Copy document ID" menu item */
  'action.copy-document-id.label': 'Afrita skjalaauðkenni',
  /** Tooltip for the copy actions dropdown button in the document panel header */
  'action.copy-document-url.label': 'Afrita skjalavefslóð',
  /** Label for the "Copy document URL" menu item */
  'action.copy-link-to-document.label': 'Afrita skjala-URL',
  /** Tooltip when action button is disabled because the operation is not ready   */
  'action.delete.disabled.not-ready': 'Aðgerð ekki tilbúin',
  /** Tooltip when action button is disabled because the document does not exist */
  'action.delete.disabled.nothing-to-delete': 'Þetta skjal er ekki til eða nú þegar eytt',
  /** Tooltip when action button is disabled because the document exists in scheduled releases */
  'action.delete.disabled.scheduled-release':
    'Ekki er hægt að eyða þessu skjali þar sem það er í áætluðum útgáfum',
  /** Tooltip when action button is disabled because the selected release or variant does not contain this document */
  'action.delete.disabled.target-not-found':
    'Valin útgáfa eða afbrigði inniheldur ekki þetta skjal',
  /** Label for the "Delete" document action button */
  'action.delete.label': 'Eyða',
  /** Label for the "Delete" document action while the document is being deleted */
  'action.delete.running.label': 'Eyði…',
  /** Tooltip when action is disabled because the document is linked to Canvas */
  'action.disabled-by-canvas.tooltip':
    'Sumar aðgerðir skjalsins eru óvirkar fyrir skjöl tengd við Canvas',
  /** Message prompting the user to confirm discarding changes */
  'action.discard-changes.confirm-dialog.confirm-discard-changes':
    'Ertu viss um að þú viljir henda öllum breytingum síðan síðast var birt?',
  /** Message prompting the user to confirm discarding changes */
  'action.discard-changes.confirm-dialog.confirm-discard-changes-draft':
    'Ertu viss um að þú viljir henda öllum breytingum og eyða þessu drögskjali?',
  /**Header for the confirm discard dialog */
  'action.discard-changes.confirm-dialog.header.text': 'Henda breytingum?',
  /** Tooltip when action is disabled because the document has no unpublished changes */
  'action.discard-changes.disabled.no-change': 'Þetta skjal hefur engar óbirtar breytingar',
  /** Tooltip when action is disabled because the document is not published */
  'action.discard-changes.disabled.not-published': 'Þetta skjal er ekki birt',
  /** Tooltip when action button is disabled because the operation is not ready   */
  'action.discard-changes.disabled.not-ready': 'Aðgerð ekki tilbúin',
  /** Tooltip when action is disabled because the selected release or variant does not contain this document */
  'action.discard-changes.disabled.target-not-found':
    'Valin útgáfa eða afbrigði inniheldur ekki þetta skjal',
  /** Label for the "Discard changes" document action */
  'action.discard-changes.label': 'Henda breytingum',
  /** Tooltip when action is disabled because the operation is not ready   */
  'action.duplicate.disabled.not-ready': 'Aðgerð ekki tilbúin',
  /** Tooltip when action is disabled because the document doesn't exist */
  'action.duplicate.disabled.nothing-to-duplicate':
    'Þetta skjal er ekki til svo það er ekkert að afrita',
  /** Tooltip when action is disabled because the selected release or variant does not contain this document */
  'action.duplicate.disabled.target-not-found':
    'Valin útgáfa eða afbrigði inniheldur ekki þetta skjal',
  /** Label for the "Duplicate" document action */
  'action.duplicate.label': 'Afrita',
  /** Label for the "Duplicate" document action while the document is being duplicated */
  'action.duplicate.running.label': 'Afritun…',
  /** Tooltip when publish button is disabled because the document is already published, and published time is unavailable.*/
  'action.publish.already-published.no-time-ago.tooltip': 'Nú þegar birt',
  /** Tooltip when publish button is disabled because the document is already published.*/
  'action.publish.already-published.tooltip': 'Birt fyrir {{timeSincePublished}} síðan',
  /** Tooltip when action is disabled because the version is published as part of its release */
  'action.publish.disabled.not-publishable': 'Þessi útgáfa er birt sem hluti af útgáfunni sinni',
  /** Tooltip when action is disabled because the studio is not ready.*/
  'action.publish.disabled.not-ready': 'Aðgerð ekki tilbúin',
  /** Tooltip when action is disabled because the selected release or variant does not contain this document */
  'action.publish.disabled.target-not-found':
    'Valin útgáfa eða afbrigði inniheldur ekki þetta skjal',
  /** Label for action when there are pending changes.*/
  'action.publish.draft.label': 'Birta',
  /** Label for the "Publish" document action */
  'action.publish.label': 'Birta',
  /** Label for the "Publish" document action when the document has live edit enabled.*/
  'action.publish.live-edit.label': 'Birta',
  /** Fallback tooltip for the "Publish" document action when publish is invoked for a document with live edit enabled.*/
  'action.publish.live-edit.publish-disabled':
    'Get ekki birt þar sem Live Edit er virkt fyrir þessa skjalategund',
  /** Tooltip for the "Publish" document action when the document has live edit enabled.*/
  'action.publish.live-edit.tooltip':
    'Live Edit er virkt fyrir þessa efni tegund og birting gerist sjálfkrafa þegar þú gerir breytingar',
  /** Tooltip when publish button is disabled because there are no changes.*/
  'action.publish.no-changes.tooltip': 'Engar óbirtar breytingar',
  /** Label for the "Publish" document action when there are no changes.*/
  'action.publish.published.label': 'Birt',
  /** Label for the "Publish" document action while publish is being executed.*/
  'action.publish.running.label': 'Birti…',
  /** Label for the "Publish" document action while publish is being executed.*/
  'action.publish.validation-in-progress.label': 'Staðfesting skjals í gangi…',
  /** Toast description when trying to publish with validation errors */
  'action.publish.validation-issues-toast.description':
    'Vinsamlegast lagfærðu staðfestingarvillurnar áður en þú birtir',
  /** Toast title when trying to publish with validation errors */
  'action.publish.validation-issues-toast.title': 'Staðfestingarvillur',
  /** Tooltip when the "Publish" document action is disabled due to validation issues */
  'action.publish.validation-issues.tooltip':
    'Það eru staðfestingarvillur sem þarf að laga áður en hægt er að birta þetta skjal',
  /** Tooltip when publish button is waiting for validation and async tasks to complete.*/
  'action.publish.waiting': 'Bíð eftir að verkefni klárist áður en er birt',
  /** Message prompting the user to confirm that they want to restore to an earlier revision*/
  'action.restore.confirm.message': 'Ertu viss um að þú viljir endurheimta þetta skjal?',
  /** Fallback tooltip for when user is looking at the initial revision */
  'action.restore.disabled.cannot-restore-initial': 'Þú getur ekki endurheimt upphaflegu útgáfuna',
  /** Label for the "Restore" document action */
  'action.restore.label': 'Endurheimta',
  /** Default tooltip for the action */
  'action.restore.tooltip': 'Endurheimta þessa útgáfu',
  /** Tooltip when action is disabled because the version is already marked for unpublishing */
  'action.unpublish.disabled.already-unpublished': 'Þetta skjal er þegar stillt á að verða óbirt',
  /** Tooltip when action is disabled because the document is not already published */
  'action.unpublish.disabled.not-published': 'Þetta skjal er ekki birt',
  /** Tooltip when action is disabled because the operation is not ready   */
  'action.unpublish.disabled.not-ready': 'Aðgerð ekki tilbúin',
  /** Tooltip when action is disabled because the selected release or variant does not contain this document */
  'action.unpublish.disabled.target-not-found':
    'Valin útgáfa eða afbrigði inniheldur ekki þetta skjal',
  /** Label for the "Unpublish" document action */
  'action.unpublish.label': 'Afturkalla birtingu',
  /** Fallback tooltip for the Unpublish document action when publish is invoked for a document with live edit enabled.*/
  'action.unpublish.live-edit.disabled':
    'Þetta skjal hefur beina ritun virkjaða og getur ekki verið afturkallað',

  /** Description for the archived release banner, rendered when viewing the history of a version document from the publihed view */
  'banners.archived-release.description':
    'Þú ert að skoða skjal sem er aðeins til lesturs og var vistað sem hluti af <VersionBadge>{{title}}</VersionBadge>. Það er ekki hægt að breyta því',
  /** Description for the archived scheduled draft banner, rendered when viewing the history of a cardinality one release document */
  'banners.archived-scheduled-draft.description': 'Þessi áætluðu drög eru safnvistuð',
  /** The explanation displayed when a user attempts to create a new draft document, but the draft model is not switched on */
  'banners.choose-new-document-destination.cannot-create-draft-document':
    'Ekki er hægt að búa til drög að skjali.',
  /** The explanation displayed when a user attempts to create a new published document, but the schema type doesn't support live-editing */
  'banners.choose-new-document-destination.cannot-create-published-document':
    'Ekki er hægt að búa til birt skjal.',
  /** The prompt displayed when a user must select a different perspective in order to create a document */
  'banners.choose-new-document-destination.choose-destination':
    'Veldu áfangastað fyrir þetta skjal:',
  /** The explanation displayed when a user attempts to create a new document in a release, but the selected release is inactive */
  'banners.choose-new-document-destination.release-inactive':
    '<VersionBadge>{{title}}</VersionBadge> útgáfan er ekki virk.',
  /** The text for the restore button on the deleted document banner */
  'banners.deleted-document-banner.restore-button.text': 'Endurheimta nýjustu útgáfuna',
  /** The text content for the deleted document banner */
  'banners.deleted-document-banner.text': 'Þessu skjali hefur verið eytt.',
  /** The text content for the deprecated document type banner */
  'banners.deprecated-document-type-banner.text': 'Þessi skjaltýpa er úrelt.',
  /** The text for publish action for discarding the version */
  'banners.live-edit-draft-banner.discard.tooltip': 'Henda drögunum',
  /** The text for publish action for the draft banner */
  'banners.live-edit-draft-banner.publish.tooltip': 'Birta til að halda áfram að breyta',
  /** The text content for the live edit document when it's a draft */
  'banners.live-edit-draft-banner.text':
    'Tegundin <strong>{{schemaType}}</strong> hefur <code>liveEdit</code> virkt, en drög að þessu skjali eru til. Birta eða henda drögunum til að halda áfram að breyta því í rauntíma.',
  /** The label for the "compare draft" action */
  'banners.obsolete-draft.actions.compare-draft.text': 'Bera saman drög',
  /** Tooltip when compare draft is disabled because the published document does not exist */
  'banners.obsolete-draft.actions.compare-draft.tooltip':
    'Útgefna skjalið er ekki til, svo ekki er hægt að bera þessa drög saman.',
  /** The label for the "discard draft" action */
  'banners.obsolete-draft.actions.discard-draft.text': 'Hafna drögum',
  /** The label for the "publish draft" action */
  'banners.obsolete-draft.actions.publish-draft.text': 'Birta drög',
  /** The warning displayed when editing a document that has an obsolete draft because the draft model is not switched on */
  'banners.obsolete-draft.draft-model-inactive.text':
    'Vinnusvæðið er ekki með virk drög, en drög að þessu skjali eru til.',
  /** The text content for the paused scheduled draft banner */
  'banners.paused-scheduled-draft.text':
    'Áætlun stöðvuð á meðan ritun stendur yfir. Ýttu á Áætla til að virkja aftur eða veldu nýja dagsetningu.',
  /** The text for the permission check banner if the user only has one role, and it does not allow publishing this document */
  'banners.permission-check-banner.missing-permission_create_one':
    'Hlutverk þitt <Roles/> hefur ekki heimildir til að búa til þetta skjal.',
  /** The text for the permission check banner if the user only has multiple roles, but they do not allow publishing this document */
  'banners.permission-check-banner.missing-permission_create_other':
    'Hlutverk þín <Roles/> hafa ekki heimildir til að búa til þetta skjal.',
  /** The text for the permission check banner if the user only has one role, and it does not allow editing this document */
  'banners.permission-check-banner.missing-permission_update_one':
    'Hlutverk þitt <Roles/> hefur ekki heimildir til að uppfæra þetta skjal.',
  /** The text for the permission check banner if the user only has multiple roles, but they do not allow editing this document */
  'banners.permission-check-banner.missing-permission_update_other':
    'Hlutverk þín <Roles/> hafa ekki heimildir til að uppfæra þetta skjal.',
  /** The pending text for the request permission button that appears for viewer roles */
  'banners.permission-check-banner.request-permission-button.sent': 'Beiðni um ritstjóra send',
  /** The text for the request permission button that appears for viewer roles */
  'banners.permission-check-banner.request-permission-button.text': 'Biðja um að fá að breyta',
  /** Description for the archived release banner, rendered when viewing the history of a version document from the published view */
  'banners.published-release.description':
    'Þú ert að skoða skjal sem er aðeins til lesturs og var birt sem hluti af <VersionBadge>{{title}}</VersionBadge>. Það er ekki hægt að breyta því',
  /** Action that switches from the published perspective to drafts */
  'banners.published.see-draft.action': undefined, // 'View draft'
  /** Banner shown for non-live-edit documents with a published sibling in the published perspective */
  'banners.published.see-draft.text': undefined, // 'This is a published document. Switch to drafts to edit it.'
  /** The text for the reload button */
  'banners.reference-changed-banner.reason-changed.reload-button.text': 'Endurhlaða tilvísun',
  /** The text for the reference change banner if the reason is that the reference has been changed */
  'banners.reference-changed-banner.reason-changed.text':
    'Þessi tilvísun hefur breyst síðan þú opnaðir hana.',
  /** The text for the close button */
  'banners.reference-changed-banner.reason-removed.close-button.text': 'Loka tilvísun',
  /** The text for the reference change banner if the reason is that the reference has been deleted */
  'banners.reference-changed-banner.reason-removed.text':
    'Þessi tilvísun hefur verið fjarlægð síðan þú opnaðir hana.',
  /** The text that appears for the action button to add the current document to the global bundle, this happens when user is viewing an anonymous bundle */
  'banners.release.action.add-to-bundle': 'Bæta við bundle',
  /** The text that appears for the action button to add the current document to the global release */
  'banners.release.action.add-to-release': 'Bæta við útgáfu',
  /** The text that appears for the action button to add the current document to the global release */
  'banners.release.action.open-to-edit': 'Opna útgáfu til að breyta',
  /** Toast description in case an error occurs when adding a document to a release  */
  'banners.release.error.description': 'Villa kom upp við að bæta skjali við útgáfuna: {{message}}',
  /** Toast title in case an error occurs when adding a document to a release  */
  'banners.release.error.title': 'Villa við að bæta skjali við útgáfu',
  /** The kind of an agent bundle, before its chip in the not-in-release banner */
  'banners.release.lead.bundle': undefined, // 'bundle'
  /**
   * The word before a release's chip in the release banners ("the release [Winter sale]"). The chip renders it on one line
   * with the name, so the sentences leave it out.
   */
  'banners.release.lead.release': undefined, // 'release'
  /** The text for the banner that appears when a document only has versions but is in a draft or published pinned release */
  'banners.release.navigate-to-edit-description': 'Skjalið er aðeins til í',
  /** The text for the banner that appears when a document only has versions but is in a draft or published pinned release */
  'banners.release.navigate-to-edit-description-end_one': 'útgáfunni',
  /** The text for the banner that appears when a document only has versions but is in a draft or published pinned release */
  'banners.release.navigate-to-edit-description-end_other': 'útgáfum',
  /** The text for the banner that appears when there are multiple versions but no drafts or published, only one extra releases */
  'banners.release.navigate-to-edit-description-multiple_one':
    'Þetta skjal er hluti af <VersionBadge/> útgáfunni og {{count}} annarri útgáfu.',
  /** The text for the banner that appears when there are multiple versions but no drafts or published, more than one extra releases */
  'banners.release.navigate-to-edit-description-multiple_other':
    'Þetta skjal er hluti af <VersionBadge/> útgáfunni og {{count}} öðrum útgáfum',
  /** The text for the banner that appears when a document is not part of any release
   * @deprecated – no longer in use
   * */
  'banners.release.navigate-to-edit-description-none': 'Þetta skjal er ekki hluti af neinni útgáfu',
  /** The text for the banner that appears when a document only has one version but is in a draft or published pinned release */
  'banners.release.navigate-to-edit-description-single':
    'Þetta skjal er hluti af <VersionBadge/> útgáfunni',
  /** The text for the banner that appears when a document is not in the current global release */
  'banners.release.not-in-release': 'Ekki í <VersionBadge>{{title}}</VersionBadge> útgáfunni.',
  /** The not-in-release banner with Variants on, for a scheduled release: it can't take new documents, so there is no "yet" */
  'banners.release.not-in-release-scheduled': undefined, // 'This document isn\'t in the <VersionBadge>{{title}}</VersionBadge>.'
  /** The not-in-release banner with Variants on: the chip carries the kind ("release") before the name */
  'banners.release.not-in-release-yet': undefined, // 'This document isn\'t in the <VersionBadge>{{title}}</VersionBadge> yet.'
  /** Description of toast that will appear in case of latency between the user adding a document to a release and the UI reflecting it */
  'banners.release.waiting.description':
    'Vinsamlegast bíddu á meðan skjalið er bætt við útgáfuna. Það ætti ekki að taka lengur en nokkrar sekúndur.',
  /** Title of toast that will appear in case of latency between the user adding a document to a release and the UI reflecting it */
  'banners.release.waiting.title': 'Bæti skjali við útgáfu…',
  /** The text for the revision not found banner */
  'banners.revision-not-found.description':
    'Við gátum ekki fundið valda endurskoðun skjalsins, vinsamlegast veldu aðra færslu úr sögulistanum.',
  /** The text content for the scheduled draft override banner */
  'banners.scheduled-draft-override-banner.text':
    'Áætluð drög fyrir þetta skjal eru til. Ef þú birtir breytingar núna verða þær yfirskrifaðar þegar áætlunin keyrir.',
  /** The text content for the unpublished document banner when is part of a release */
  'banners.unpublished-release-banner.text':
    'Þetta skjal verður óbirt sem hluti af <VersionBadge>{{title}}</VersionBadge> útgáfunni',
  /** The text content for the unpublished document banner letting the user know that the current published version is being shown */
  'banners.unpublished-release-banner.text-with-published':
    'Sýni núverandi <strong>birta</strong> útgáfu:',
  /** The text that appears for the action button to add the current document to the selected variant */
  'banners.variant.action.add-to-variant': 'Búa til afbrigði',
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
    'Valið afbrigði <VariantName>{{name}}</VariantName> fannst ekki.',
  /** The text for the banner that appears when the selected variant matches no variant definition (it was deleted, or the URL names one that never existed) */
  'banners.variant.definition-not-found-unknown': undefined, // 'The selected variant no longer exists.'
  /** Toast description in case an error occurs when adding a document to a variant */
  'banners.variant.error.description':
    'Villa kom upp þegar skjalið var bætt við afbrigðið: {{message}}',
  /** Toast title in case an error occurs when adding a document to a variant */
  'banners.variant.error.title': 'Villa við að bæta skjali við afbrigði',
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
    'Ekkert <PerspectiveTitle>{{perspectiveTitle}}</PerspectiveTitle> afbrigðisskjal er til fyrir <VariantBadge>{{variantTitle}}</VariantBadge>.',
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
    'Vinsamlegast bíddu á meðan skjalinu er bætt við afbrigðið. Þetta ætti ekki að taka meira en nokkrar sekúndur.',
  /** Title of toast that will appear while the document is added to the variant */
  'banners.variant.waiting.title': 'Bæti skjali við afbrigði…',

  /** Browser/tab title when creating a new document of a given type */
  'browser-document-title.new-document': 'Nýtt {{schemaType}}',
  /** Browser/tab title when editing a document where the title cannot be resolved from preview configuration */
  'browser-document-title.untitled-document': 'Ótitlað',

  /** The action menu button aria-label */
  'buttons.action-menu-button.aria-label': 'Opna skjalaðgerðir',
  /** The action menu button tooltip */
  'buttons.action-menu-button.tooltip': 'Aðgerðir skjals',
  /** The aria-label for the collapse pane button on the document panel header */
  'buttons.focus-pane-button.aria-label.collapse': 'Hætta í einbeitingarham (sýna leiðsögn)',
  /** The aria-label for the focus pane button on the document panel header */
  'buttons.focus-pane-button.aria-label.focus': 'Fara í einbeitingarham (fela leiðsögn)',
  /** The tooltip for the collapse pane button on the document panel header */
  'buttons.focus-pane-button.tooltip.collapse': 'Hætta í einbeitingarham',
  /** The tooltip for the focus pane button on the document panel header */
  'buttons.focus-pane-button.tooltip.focus': 'Fara í einbeitingarham',
  /** The aria-label for the split pane button on the document panel header */
  'buttons.split-pane-button.aria-label': 'Kljúfa glugga til hægri',
  /** The tool tip for the split pane button on the document panel header */
  'buttons.split-pane-button.tooltip': 'Kljúfa glugga til hægri',
  /** The title for the close button on the split pane on the document panel header */
  'buttons.split-pane-close-button.title': 'Loka kljúfðum glugga',
  /** The title for the close group button on the split pane on the document panel header */
  'buttons.split-pane-close-group-button.title': 'Loka gluggahópi',

  /** The text for the canvas linked banner action button */
  'canvas.banner.edit-in-canvas-action': 'Breyta í Canvas',
  /** The text for the canvas linked banner when the document in editable mode*/
  'canvas.banner.editable.linked-text': 'Þetta skjal er hægt að breyta í Canvas.',
  /** The description for the canvas linked banner popover in editable mode*/
  'canvas.banner.editable.popover-description':
    'Canvas leyfir þér að skrifa frjálslega og síðan uppfæra efni í Studio án þess að þurfa að afrita handvirkt milli reita.',
  /** The heading for the canvas linked banner popover in editable mode*/
  'canvas.banner.editable.popover-heading': 'Frjálsleg ritun',
  /** The text for the canvas linked banner when the document is a draft */
  'canvas.banner.linked-text.draft': 'Þessi drög skjalsins eru tengd við Canvas',
  /** The text for the canvas linked banner when the document is a live document */
  'canvas.banner.linked-text.published': 'Þetta lifandi skjal er tengt við Canvas',
  /** The text for the canvas linked banner when the document is a version document */
  'canvas.banner.linked-text.version': 'Þessi útgáfa skjalsins er tengd við Canvas',
  /** The text for the canvas linked banner popover button */
  'canvas.banner.popover-button-text': 'Lærðu meira',
  /** The description for the canvas linked banner popover */
  'canvas.banner.popover-description':
    'Canvas leyfir þér að skrifa í frjálsform ritli sem sjálfkrafa kortleggur aftur til Studio sem skipulagt efni - á meðan þú skrifar.',
  /** The heading for the canvas linked banner popover */
  'canvas.banner.popover-heading': 'Hugmyndamiðuð ritun',

  /** The description for the changes banner */
  'changes.banner.description':
    'Sýnir söguna fyrir <strong>{{perspective}}</strong> útgáfu þessa skjals.',
  /** The tooltip for the changes banner */
  'changes.banner.tooltip':
    'Þessi skoðun sýnir breytingarnar sem áttu sér stað í ákveðinni útgáfu þessa skjals. Veldu aðra útgáfu til að sjá breytingar hennar',
  /** The label used in the changes inspector for the from selector */
  'changes.from.label': 'Frá',
  'changes.tab.history': 'Saga',
  'changes.tab.review-changes': 'Endurskoða breytingar',
  /** The label used in the changes inspector for the to selector */
  'changes.to.label': 'Til',

  /** The error message shown when the specified document comparison mode is not supported */
  'compare-version.error.invalidModeParam':
    '"{{input}}" er ekki studdur háttur til að bera saman skjöl.',
  /** The error message shown when the next document for comparison could not be extracted from the URL */
  'compare-version.error.invalidNextDocumentParam': 'Næsta skjals parameter er ógilt.',
  /** The error message shown when the document comparison URL could not be parsed */
  'compare-version.error.invalidParams.title': 'Ekki hægt að bera saman skjöl',
  /** The error message shown when the previous document for comparison could not be extracted from the URL */
  'compare-version.error.invalidPreviousDocumentParam': 'Fyrri skjals parameter er ógilt.',
  /** The error message shown when releases failed to load */
  'compare-version.error.loadReleases.title': 'Mistókst að hlaða útgáfum',
  /** The error message shown when document versions or variants failed to load */
  'compare-version.error.loadVersions.title': 'Ekki tókst að hlaða útgáfum',

  /** The title used when comparing versions of a document, with Content Variants on */
  'compare-versions.comparison-view.title': undefined, // 'Comparison view'
  /** The next side of Compare versions before a version is picked to compare with */
  'compare-versions.empty.description': undefined, // 'Pick a version above to compare with'
  /** The text for the tooltip when the "Compare versions" action for a document is disabled */
  'compare-versions.menu-item.disabled-reason':
    'Það eru engar aðrar útgáfur af þessu skjali til að bera saman.',
  /** The text for the "Compare versions" action for a document */
  'compare-versions.menu-item.title': 'Bera saman útgáfur',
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
  'compare-versions.status.draft': 'Drög',
  /** The string used to label published documents */
  'compare-versions.status.published': 'Birt',
  /** The title used when comparing versions of a document */
  'compare-versions.title': 'Bera saman útgáfur',

  /** The text in the "Cancel" button in the confirm delete dialog that cancels the action and closes the dialog */
  'confirm-delete-dialog.cancel-button.text': 'Hætta við',
  /** Used in `confirm-delete-dialog.cdr-summary.title` */
  'confirm-delete-dialog.cdr-summary.document-count_one': '1 skjal',
  /** Used in `confirm-delete-dialog.cdr-summary.title` */
  'confirm-delete-dialog.cdr-summary.document-count_other': '{{count}} skjöl',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'confirm-delete-dialog.cdr-summary.subtitle_one': 'Gagnasafn: {{datasets}}',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'confirm-delete-dialog.cdr-summary.subtitle_other': 'Gagnasöfn: {{datasets}}',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'confirm-delete-dialog.cdr-summary.subtitle_unavailable_one': 'Ófáanlegt gagnasafn',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'confirm-delete-dialog.cdr-summary.subtitle_unavailable_other': 'Ófáanleg gagnasöfn',
  /** The text that appears in the title `<summary>` that includes the list of CDRs (singular) */
  'confirm-delete-dialog.cdr-summary.title_one': '{{documentCount}} í öðru gagnasafni',
  /** The text that appears in the title `<summary>` that includes the list of CDRs (plural) */
  'confirm-delete-dialog.cdr-summary.title_other': '{{documentCount}} í {{count}} gagnasöfnum',
  /** Appears when hovering over the copy button to copy */
  'confirm-delete-dialog.cdr-table.copy-id-button.tooltip': 'Afrita auðkenni á klippiborð',
  /** The header for the dataset column in the list of cross-dataset references found */
  'confirm-delete-dialog.cdr-table.dataset.label': 'Gagnasanf',
  /** The header for the document ID column in the list of cross-dataset references found */
  'confirm-delete-dialog.cdr-table.document-id.label': 'Auðkenni skjals',
  /** The toast title when the copy button has been clicked but copying failed */
  'confirm-delete-dialog.cdr-table.id-copied-toast.title-failed':
    'Mistókst að afrita skjalaauðkenni',
  /** The header for the project ID column in the list of cross-dataset references found */
  'confirm-delete-dialog.cdr-table.project-id.label': 'Auðkenni verkefnis',
  /** The text in the "Delete anyway" button in the confirm delete dialog that confirms the action */
  'confirm-delete-dialog.confirm-anyway-button.text_delete': 'Eyða samt',
  /** The text in the "Delete anyway" button when the document only has a single version */
  'confirm-delete-dialog.confirm-anyway-button.text_delete_one': 'Eyða samt',
  /** The text in the "Delete anyway" button when the document has multiple versions */
  'confirm-delete-dialog.confirm-anyway-button.text_delete_other': 'Eyða öllum útgáfum samt',
  /** The text in the "Unpublish anyway" button in the confirm delete dialog that confirms the action */
  'confirm-delete-dialog.confirm-anyway-button.text_unpublish': 'Afbirta samt',
  /** The text in the "Delete now" button in the confirm delete dialog that confirms the action */
  'confirm-delete-dialog.confirm-button.text_delete': 'Eyða núna',
  /** The text in the "Delete now" button when the document only has a single version */
  'confirm-delete-dialog.confirm-button.text_delete_one': 'Eyða skjali',
  /** The text in the "Delete now" button when the document has multiple versions */
  'confirm-delete-dialog.confirm-button.text_delete_other': 'Eyða öllum útgáfum',
  /** The text in the "Unpublish now" button in the confirm delete dialog that confirms the action */
  'confirm-delete-dialog.confirm-button.text_unpublish': 'Afbirta núna',
  /** If no referring documents are found, this text appears above the cancel and confirmation buttons */
  'confirm-delete-dialog.confirmation.text_delete':
    'Ertu viss um að þú viljir eyða „<DocumentTitle/>“?',
  /** The confirmation text when the document only has a single version */
  'confirm-delete-dialog.confirmation.text_delete_one':
    'Ertu viss um að þú viljir eyða þessu skjali?',
  /** The confirmation text when the document has multiple versions */
  'confirm-delete-dialog.confirmation.text_delete_other':
    'Ertu viss um að þú viljir eyða öllum útgáfum af þessu skjali?',
  /** If no referring documents are found, this text appears above the cancel and confirmation buttons */
  'confirm-delete-dialog.confirmation.text_unpublish':
    'Ertu viss um að þú viljir afbirta „<DocumentTitle/>“?',
  /** The text body of the error dialog. */
  'confirm-delete-dialog.error.message.text': 'Villa kom upp við hleðslu vísandi skjala.',
  /** The text in the retry button of the confirm delete dialog if an error occurred. */
  'confirm-delete-dialog.error.retry-button.text': 'Reyna aftur',
  /** The header of the confirm delete dialog if an error occurred while the confirm delete dialog was open. */
  'confirm-delete-dialog.error.title.text': 'Villa',
  /** The header of the confirm delete dialog */
  'confirm-delete-dialog.header.text_delete': 'Eyða skjali?',
  /** The header of the confirm delete dialog */
  'confirm-delete-dialog.header.text_unpublish': 'Afbirta skjal?',
  /** The text that appears while the referring documents are queried */
  'confirm-delete-dialog.loading.text': 'Leita að vísandi skjölum…',
  /** Shown if there are references to other documents but the user does not have the permission to see the relevant document IDs */
  'confirm-delete-dialog.other-reference-count.title_one': '1 önnur tilvísun ekki sýnd',
  /** Shown if there are references to other documents but the user does not have the permission to see the relevant document IDs */
  'confirm-delete-dialog.other-reference-count.title_other':
    '{{count}} aðrar tilvísanir ekki sýndar',
  /** Text in the tooltip of this component if hovering over the info icon */
  'confirm-delete-dialog.other-reference-count.tooltip':
    'Við getum ekki birt upplýsingar um þessar tilvísanir vegna vöntunar aðgangstokens fyrir tengd gagnasett.',
  /** Appears when unable to render a document preview in the referring document list */
  'confirm-delete-dialog.preview-item.preview-unavailable.subtitle': 'ID: {{documentId}}',
  /** Appears when unable to render a document preview in the referring document list */
  'confirm-delete-dialog.preview-item.preview-unavailable.title': 'Forskoðun ekki í boði',
  /** Warns the user of affects to other documents if the action is confirmed (delete) */
  'confirm-delete-dialog.referential-integrity-disclaimer.text_delete':
    'Ef þú eyðir þessu skjali munu skjöl sem vísa í það ekki lengur geta nálgast það.',
  /** Warns the user of affects to other documents if the action is confirmed (unpublish) */
  'confirm-delete-dialog.referential-integrity-disclaimer.text_unpublish':
    'Ef þú afturkallar birtingu þessa skjals munu skjöl sem vísa í það ekki lengur geta nálgast það.',
  /** Tells the user the count of how many other referring documents there are before listing them. (singular) */
  'confirm-delete-dialog.referring-document-count.text_one': '1 skjal vísar í “<DocumentTitle/>”',
  /** Tells the user the count of how many other referring documents there are before listing them. (plural) */
  'confirm-delete-dialog.referring-document-count.text_other':
    '{{count}} skjöl vísa í “<DocumentTitle/>”',
  /** Describes the list of documents that refer to the one trying to be deleted (delete) */
  'confirm-delete-dialog.referring-documents-descriptor.text_delete':
    'Þú getur ekki eytt “<DocumentTitle/>” þar sem eftirfarandi skjöl vísa í það:',
  /** Describes the list of documents that refer to the one trying to be deleted (unpublish) */
  'confirm-delete-dialog.referring-documents-descriptor.text_unpublish':
    'Þú getur ekki afturkallað birtingu “<DocumentTitle/>” þar sem eftirfarandi skjöl vísa í það:',

  /** The text for the cancel button in the confirm dialog used in document action shortcuts if none is provided */
  'confirm-dialog.cancel-button.fallback-text': 'Hætta við',
  /** The text for the confirm button in the confirm dialog used in document action shortcuts if none is provided */
  'confirm-dialog.confirm-button.fallback-text': 'Staðfesta',

  /** For the default structure definition, the title for the "Content" pane */
  'default-definition.content-title': 'Efni',

  /** The text shown if there was an error while getting the document's title via a preview value */
  'doc-title.error.text': 'Villa: {{errorMessage}}',
  /** The text shown if the preview value for a document is non-existent or empty */
  'doc-title.fallback.text': 'Ótitlað',
  /** The text shown if a document's title via a preview value cannot be determined due to an unknown schema type */
  'doc-title.unknown-schema-type.text': 'Óþekkt skema tegund: {{schemaType}}',

  /** Accessibility label for the close button of the "Inspect" inspector */
  'document-inspector.close-button.aria-label': undefined, // 'Close inspector'
  /** Tooltip text shown for the close button of the document inspector */
  'document-inspector.close-button.tooltip': 'Loka',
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
  'document-inspector.dialog.title': 'Skoða <DocumentTitle/>',
  /**
   * The title shown in the dialog header, when the document being inspected is not created yet/has no value
   * @deprecated no longer in use
   */
  'document-inspector.dialog.title-no-value': 'Engin gildi',
  /** Accessibility label for the close button shown when an inspector panel failed to render */
  'document-inspector.error.close-button.aria-label': 'Loka spjaldi',
  /** Text explaining that the inspector panel failed to render */
  'document-inspector.error.description': 'Villa kom upp við að birta þetta spjald.',
  /** Label for the button that attempts to render the inspector panel again */
  'document-inspector.error.retry-button.text': 'Reyna aftur',
  /** The title shown in the inspector panel header when the panel failed to render */
  'document-inspector.error.title': 'Eitthvað fór úrskeiðis',
  /** Title of the "Inspect" inspector, shown in its header and in the menu item that opens it */
  'document-inspector.menu-item.title': 'Skoða',
  /** the placeholder text for the search input of the "Inspect" inspector */
  'document-inspector.search.placeholder': 'Leita',
  /** The "parsed" view mode, meaning the JSON is searchable, collapsible etc */
  'document-inspector.view-mode.parsed': 'Greindur',
  /** The "raw" view mode, meaning the JSON is presented syntax-highlighted, but with no other features - optimal for copying */
  'document-inspector.view-mode.raw-json': 'Hrátt JSON',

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
  'document-view.form-view.form-hidden': 'Þetta eyðublað er falið',
  /** Fallback title shown when a form title is not provided */
  'document-view.form-view.form-title-fallback': 'Titilllaus',
  /** The text for when the form view is loading a document */
  'document-view.form-view.loading': 'Hleð skjali…',
  /** The description of the sync lock toast on the form view */
  'document-view.form-view.sync-lock-toast.description':
    'Vinsamlegast bíddu á meðan skjalið er samstillt. Þetta gerist venjulega strax eftir að skjalið hefur verið birt, og ætti ekki að taka meira en nokkrar sekúndur',
  /** The title of the sync lock toast on the form view */
  'document-view.form-view.sync-lock-toast.title': 'Samstilli skjal…',
  /** Description of the toast shown when recent edits haven't synced for a while (still retrying) */
  'document-view.form-view.sync-pending.description':
    'Við höldum áfram að reyna. Breytingar þínar eru geymdar í vafranum á meðan.',
  /** Title of the toast shown when recent edits haven't synced for a while (still retrying) */
  'document-view.form-view.sync-pending.title': 'Breytingar þínar eru ekki að vistast',
  /** Description of the toast shown when the connection is back and buffered edits are being submitted */
  'document-view.form-view.sync-recovering.description':
    'Ritun heldur áfram um leið og breytingar þínar eru vistaðar.',
  /** Title of the toast shown when the connection is back and buffered edits are being submitted */
  'document-view.form-view.sync-recovering.title': 'Vista breytingar þínar…',
  /** Description of the toast shown when edits have been unsynced long enough that editing is locked */
  'document-view.form-view.sync-stalled.description':
    'Ritun er í bið þar til þær vistast. Breytingar þínar eru geymdar í vafranum, svo haltu þessum flipa opnum á meðan við höldum áfram að reyna.',
  /** Title of the toast shown when edits have been unsynced long enough that editing is locked */
  'document-view.form-view.sync-stalled.title': 'Breytingar þínar eru enn ekki að vistast',

  /** The description for the document favorite action */
  'document.favorites.add-to-favorites': 'Bæta við uppáhöldum',
  /** The description for the document unfavorite action */
  'document.favorites.remove-from-favorites': 'Fjarlægja úr uppáhöldum',
  /** Details about a singleton document */
  'document.singleton.details': undefined, // 'This is a singleton document with id "{{documentGroupId}}"'
  /** The label describing singleton documents */
  'document.singleton.label': undefined, // 'Singleton'

  /** The description for the events inspector when we can't load the document so we default to compare with published */
  'events.compare-with-published.description':
    'Við getum ekki hlaðið breytingarnar fyrir þetta skjal, líklega vegna sögubevarunarstefnu áætlunar þinnar, þetta sýnir þér hvernig <strong>{{version}}</strong> útgáfan ber saman við <strong>birtingu</strong> útgáfuna.',
  /** The title for the events inspector when we can't load the document so we default to compare with published */
  'events.compare-with-published.title': 'Ber saman við birta útgáfu',
  /**The title for the menu items that will be shown when expanding a publish release event to inspect the document */
  'events.inspect.release': 'Skoða <VersionBadge>{{releaseTitle}}</VersionBadge> skjal',
  /**The title for the menu items that will be shown when expanding a publish draft event to inspect the draft document*/
  'events.open.draft': 'Opna <VersionBadge>drög</VersionBadge> skjal',
  /**The title for the menu items that will be shown when expanding a publish release event to inspect the release*/
  'events.open.release': 'Opna <VersionBadge>{{releaseTitle}}</VersionBadge> útgáfu',

  /** The text for the add reference item in the incoming references input */
  'incoming-references-input.add-reference-item': 'Bæta við atriði',
  /** The aria-label for the incoming references list */
  'incoming-references-input.list-label': 'Innkomandi vísanir af gerð {{type}}',
  /** The text for the no items in the incoming references input */
  'incoming-references-input.no-items': 'Engin atriði',
  /** The text for the reference from in the incoming references input */
  'incoming-references-input.reference-from': 'Vísun frá {{type}}',
  /** The text for the schema type not found in the incoming references input */
  'incoming-references-input.schema-type-not-found': 'Skema gerð {{type}} fannst ekki',
  /** The text for the type to search in the incoming references input */
  'incoming-references-input.type-to-search': 'Sláðu inn til að leita',
  /** The text for the loading state in the incoming references input */
  'incoming-references-input.types-loading': 'Hleð skjölum...',
  /** The text for the loading state in the incoming references input */
  'incoming-references-input.types-loading-cross-dataset': 'Hleð skjölum yfir gagnasett...',
  /** The text for the no references defined in the incoming references input */
  'incoming-references-input.types-not-defined':
    'Engar innkomandi vísanir skilgreindar fyrir þessa gerð, sjá skjöl fyrir frekari upplýsingar.',

  /** The text shown if there are no incoming references in the inspector */
  'incoming-references-pane.no-references': 'Engar innkomnar tilvísanir fundust.',
  /** The text shown if there are no incoming references for a type */
  'incoming-references-pane.no-references-found': 'Engar vísanir af þessari gerð fundust.',
  /** The text shown if there is no schema type found for a document in the incoming references pane */
  'incoming-references-pane.schema-type-not-found': 'Skema gerð {{type}} fannst ekki',

  /** The loading messaging for when the tooltip is still loading permission info */
  'insufficient-permissions-message-tooltip.loading-text': 'Hleður…',

  /** --- Menu items --- */
  /** The menu item group title to use for the Action menu items */
  'menu-item-groups.actions-group': 'Aðgerðir',
  /** The menu item group title to use for the Layout menu items */
  'menu-item-groups.layout-group': 'Skipulag',
  /** The menu item group title to use for the Sort menu items */
  'menu-item-groups.sorting-group': 'Röðun',

  /** The menu item title to use the compact view */
  'menu-items.layout.compact-view': 'Þjappað útlit',
  /** The menu item title to use the detailed view */
  'menu-items.layout.detailed-view': 'Ítarlegt útlit',
  /** The menu item title that restores the structure-configured default layout */
  'menu-items.layout.restore-default': 'Sjálfgefin sýn',
  /** Tooltip shown when the restore-default layout item is disabled (default already in use) */
  'menu-items.layout.restore-default.disabled-reason': 'Notar þegar sjálfgefna sýn',
  /** The menu item title to Sort by Created */
  'menu-items.sort-by.created': 'Raða eftir stofnun',
  /** The menu item title to Sort by Last Edited */
  'menu-items.sort-by.last-edited': 'Raða eftir síðast breytt',
  /** The menu item title that restores the structure-configured default sort order */
  'menu-items.sort-by.restore-default': 'Sjálfgefin röðun',
  /** Tooltip shown when the restore-default sort item is disabled (default already in use) */
  'menu-items.sort-by.restore-default.disabled-reason': 'Notar þegar sjálfgefna röðun',

  /** The link text of the no document type screen that appears directly below the subtitle */
  'no-document-types-screen.link-text': 'Lærðu hvernig á að bæta við skjalategund →',
  /** The subtitle of the no document type screen that appears directly below the title */
  'no-document-types-screen.subtitle':
    'Vinsamlegast skilgreindu að minnsta kosti eina skjalgerð í skemanu þínu.',
  /** The title of the no document type screen */
  'no-document-types-screen.title': 'Engar skjalgerðir',

  /** Text shown on back button visible on smaller breakpoints */
  'pane-header.back-button.text': 'Til baka',
  /** tooltip text (via `title` attribute) for the menu button */
  'pane-header.context-menu-button.tooltip': 'Sýna valmynd',
  /** Appears in a document list pane header if there are more than one option for create. This is the label for that menu */
  'pane-header.create-menu.label': 'Búa til',
  /** Tooltip displayed on the create new button in document lists */
  'pane-header.create-new-button.tooltip': 'Búa til nýtt skjal',
  /** The `aria-label` for the disabled button in the pane header if create permissions are granted */
  'pane-header.disabled-created-button.aria-label': 'Ófullnægjandi heimildir',

  /** The text shown in the tooltip of pane item previews of documents if there are unpublished edits */
  'pane-item.draft-status.has-draft.tooltip': 'Breytt <RelativeTime/>',
  /** The text shown in the tooltip of pane item previews of documents if there are no unpublished edits */
  'pane-item.draft-status.no-draft.tooltip': 'Engar óbirtar breytingar',
  /** The subtitle tor pane item previews if there isn't a matching schema type found */
  'pane-item.missing-schema-type.subtitle': 'Skjal: <Code>{{documentId}}</Code>',
  /** The title tor pane item previews if there isn't a matching schema type found */
  'pane-item.missing-schema-type.title':
    'Engin skema fundin fyrir tegund <Code>{{documentType}}</Code>',
  /** The text shown in the tooltip of pane item previews of documents if there are unpublished edits */
  'pane-item.published-status.has-published.tooltip': 'Birt <RelativeTime/>',
  /** The text shown in the tooltip of pane item previews of documents if there are no unpublished edits */
  'pane-item.published-status.no-published.tooltip': 'Engar óbirtar breytingar',

  /** The text used in the document header title if there is an error */
  'panes.document-header-title.error.text': 'Villa: {{error}}',
  /** The text used in the document header title if creating a new item */
  'panes.document-header-title.new.text': 'Nýtt {{schemaType}}',
  /** The text used in the document header title if no other title can be determined */
  'panes.document-header-title.untitled.text': 'Ótitlað',
  /** The help text saying that we'll retry fetching the document list */
  'panes.document-list-pane.error.retrying': 'Reyni aftur…',
  /** The error text on the document list pane */
  'panes.document-list-pane.error.text': 'Villa: <Code>{{error}}</Code>',
  /** The error text on the document list pane */
  'panes.document-list-pane.error.text.dev': 'Villa: <Code>{{error}}</Code>',
  /** The error text on the document list pane if the browser appears to be offlline */
  'panes.document-list-pane.error.text.offline': 'Internet tengingin virðist vera ótengd.',
  /** The error title on the document list pane */
  'panes.document-list-pane.error.title': 'Gat ekki sótt lista yfir atriði',
  /** The help text saying that we'll retry fetching the document list */
  'panes.document-list-pane.error.will-retry-automatically_one': 'Reyni aftur…',
  'panes.document-list-pane.error.will-retry-automatically_other': 'Reyni aftur… (#{{count}}).',
  /** The text of the document list pane if more than a maximum number of documents are returned */
  'panes.document-list-pane.max-items.text': 'Birtir hámark af {{limit}} skjölum',
  /** The text of the document list pane if no documents are found for a specified type */
  'panes.document-list-pane.no-documents-of-type.text': 'Engin skjöl af þessari tegund',
  /** The text of the document list pane if no documents are found */
  'panes.document-list-pane.no-documents.text': 'Engar niðurstöður fundust',
  /** The text of the document list pane if no documents are found matching specified criteria */
  'panes.document-list-pane.no-matching-documents.text': 'Engin passandi skjöl',
  /** The search input for the search input on the document list pane */
  'panes.document-list-pane.reconnecting': 'Reyni að tengjast…',
  /** The aria-label for the search input on the document list pane */
  'panes.document-list-pane.search-input.aria-label': 'Leita í lista',
  /** The search input for the search input on the document list pane */
  'panes.document-list-pane.search-input.placeholder': 'Leita í lista',
  /** The aria-label for the sort-order control shown beneath the document list search input */
  'panes.document-list-pane.search-ordering.aria-label': 'Breyta röðun leitarniðurstaðna',
  /** The label for the sort-order control beneath the search input, summarising the applied ordering (e.g. "Sorted by relevance") */
  'panes.document-list-pane.search-ordering.label': 'Raðað eftir {{order}}',
  /** The label for the relevance (best match) option in the document list search sort-order control */
  'panes.document-list-pane.search-ordering.relevance': 'Mikilvægi',
  /** The sort-order control summary shown when results are ranked by relevance */
  'panes.document-list-pane.search-ordering.summary-relevance': 'Raðað eftir mikilvægi',
  /** The tooltip text shown when a sort menu item references fields not present in the current schema */
  'panes.document-list-pane.sort-order.disabled-reason':
    'Þessi röðunarvalkostur notar reiti sem eru ekki hluti af þessari skjalagerð',
  /** The summary title when displaying an error for a document operation result */
  'panes.document-operation-results.error.summary.title': 'Upplýsingar',
  /** The text when a generic operation failed (fallback, generally not shown)  */
  'panes.document-operation-results.operation-error': 'Villa kom upp við {{context}}',
  /** The text when a delete operation failed  */
  'panes.document-operation-results.operation-error_delete':
    'Villa kom upp við tilraun til að eyða þessu skjali. Þetta þýðir yfirleitt að önnur skjöl vísa til þess.',
  /** The text when an unpublish operation failed  */
  'panes.document-operation-results.operation-error_unpublish':
    'Villa kom upp við tilraun til að afturkalla birtingu þessa skjals. Þetta þýðir yfirleitt að önnur skjöl vísa til þess.',
  /** The text when a generic operation succeeded (fallback, generally not shown)  */
  'panes.document-operation-results.operation-success': 'Aðgerð {{context}} á skjali tókst',
  /** The text when copy document ID operation succeeded */
  'panes.document-operation-results.operation-success_copy-id':
    'Skjalaauðkenni afritað á klippiborð',
  /** The text when copy URL operation succeeded  */
  'panes.document-operation-results.operation-success_copy-url':
    'Skjalavefslóð afrituð á klippiborð',
  /**  */
  'panes.document-operation-results.operation-success_createVersion':
    '<Strong>{{title}}</Strong> var bætt við útgáfuna',
  /** The text when a delete operation succeeded  */
  'panes.document-operation-results.operation-success_delete': 'Skjalinu var eytt',
  /** The text when a discard changes operation succeeded  */
  'panes.document-operation-results.operation-success_discardChanges':
    'Öllum breytingum síðan síðast var birt hefur nú verið hent. Hægt er að endurheimta hentum drögum úr sögunni',
  /** The text when a duplicate operation succeeded  */
  'panes.document-operation-results.operation-success_duplicate':
    'Skjalið var afritað með góðum árangri',
  /** The text when a publish operation succeeded  */
  'panes.document-operation-results.operation-success_publish': 'Skjalið var birt',
  /** The text when a publish operation succeeded in an anonymous version */
  'panes.document-operation-results.operation-success_publishVersion': 'Útgáfan var birt',
  /** The text when a restore operation succeeded  */
  'panes.document-operation-results.operation-success_restore':
    '<Strong>{{title}}</Strong> var endurheimt',
  /** The text when an unpublish operation succeeded  */
  'panes.document-operation-results.operation-success_unpublish':
    'Birtingu skjalsins var afturkallað. Drög hafa verið búin til úr síðustu birtu útgáfu.',
  /** The text when an unpublish operation succeeded for a document in a release */
  'panes.document-operation-results.operation-success_unpublishVersion':
    'Útgáfan verður óbirt þegar útgáfan (release) er birt',
  /** The document title shown when document title is "undefined" in operation message */
  'panes.document-operation-results.operation-undefined-title': 'Ótitlað',
  /** The loading message for the document not found pane */
  'panes.document-pane.document-not-found.loading': 'Hleð skjali…',
  /** The text of the document not found pane if the schema is known */
  'panes.document-pane.document-not-found.text':
    'Skjalategundin er ekki skilgreind, og ekki tókst að finna skjal með auðkennið <Code>{{id}}</Code>.',
  /** The title of the document not found pane if the schema is known */
  'panes.document-pane.document-not-found.title': 'Skjalið fannst ekki',
  /** The text of the document not found pane if the schema is not found */
  'panes.document-pane.document-unknown-type.text':
    'Þetta skjal hefur skematýpuna <Code>{{documentType}}</Code>, sem er ekki skilgreind sem týpa í staðbundnu efni stúdíó skemanu.',
  /** The title of the document not found pane if the schema is not found or unknown */
  'panes.document-pane.document-unknown-type.title':
    'Óþekkt skjalategund: <Code>{{documentType}}</Code>',
  /** The title of the document not found pane if the schema is unknown */
  'panes.document-pane.document-unknown-type.without-schema.text':
    'Þetta skjal er ekki til, og engin skematýpa var tilgreind fyrir það.',
  /** The loading message shown while the document targeted by the selected variant is resolving */
  'panes.document-pane.variant-target.loading': 'Hleður skjali…',
  /** Default message shown while resolving the structure definition for an asynchronous node */
  'panes.resolving.default-message': 'Hleður…',
  /** Message shown in place of the structure while a document opened from a link is being found in it */
  'panes.resolving.finding-document-message': undefined, // 'Finding the document in the structure…'
  /** Message shown while resolving the structure definition for an asynchronous node and it is taking a while (more than 5s) */
  'panes.resolving.slow-resolve-message': 'Enn að hlaða…',
  /** The text to display when type is missing */
  'panes.unknown-pane-type.missing-type.text':
    'Byggingaratriði vantar nauðsynlega <Code>type</Code> eign.',
  /** The title of the unknown pane */
  'panes.unknown-pane-type.title': 'Óþekkt gluggategund',
  /** The text to display when type is unknown */
  'panes.unknown-pane-type.unknown-type.text':
    'Byggingaratriði af gerðinni <Code>{{type}}</Code> er ekki þekkt eining.',

  /** The text for the "Open preview" action for a document */
  'production-preview.menu-item.title': 'Opna forskoðun',

  /** The text for the confirm button in the request permission dialog used in the permissions banner */
  'request-permission-dialog.confirm-button.text': 'Senda beiðni',
  /** The description text for the request permission dialog used in the permissions banner */
  'request-permission-dialog.description.text':
    'Beiðni þín verður send til verkefnisstjóra(nna). Ef þú vilt geturðu einnig haft með athugasemd',
  /** The header/title for the request permission dialog used in the permissions banner */
  'request-permission-dialog.header.text': 'Biðja um breytingarheimild',
  /** The text describing the note input for the request permission dialog used in the permissions banner */
  'request-permission-dialog.note-input.description.text': 'Ef þú vilt geturðu bætt við athugasemd',
  /** The placeholder for the note input in the request permission dialog used in the permissions banner */
  'request-permission-dialog.note-input.placeholder.text': 'Bæta við athugasemd...',
  /** The error/warning text in the request permission dialog when the user's request has been declined */
  'request-permission-dialog.warning.denied.text':
    'Beiðni þinni um aðgang að þessu verkefni hefur verið hafnað.',
  /** The error/warning text in the request permission dialog when the user's request has been denied due to too many outstanding requests */
  'request-permission-dialog.warning.limit-reached.text':
    'Þú hefur náð hámarki beiðna um hlutverk yfir öll verkefni. Vinsamlegast bíddu áður en þú sendir fleiri beiðnir eða hafðu samband við stjórnanda til að fá aðstoð.',

  /** Label for button when status is saved */
  'status-bar.document-status-pulse.status.saved.text': 'Vistað',
  /** Label for button when status is syncing */
  'status-bar.document-status-pulse.status.syncing.text': 'Er að vista...',
  /** Accessibility label indicating when the document was last published, in relative time, eg "3 weeks ago" */
  'status-bar.publish-status-button.last-published-time.aria-label': 'Síðast birt {{relativeTime}}',
  /** Text for tooltip showing explanation of timestamp/relative time, eg "Last published <RelativeTime/>" */
  'status-bar.publish-status-button.last-published-time.tooltip': 'Síðast birt <RelativeTime/>',
  /** Accessibility label indicating when the document was last updated, in relative time, eg "2 hours ago" */
  'status-bar.publish-status-button.last-updated-time.aria-label':
    'Síðast uppfært {{relativeTime}}',
  /** Text for tooltip showing explanation of timestamp/relative time, eg "Last updated <RelativeTime/>" */
  'status-bar.publish-status-button.last-updated-time.tooltip': 'Síðast uppfært <RelativeTime/>',
  /** Aria label for the button */
  'status-bar.review-changes-button.aria-label': 'Fara yfir breytingar',
  /** Label for button when status is saved */
  'status-bar.review-changes-button.status.saved.text': 'Vistað!',
  /** Label for button when status is syncing */
  'status-bar.review-changes-button.status.syncing.text': 'Vistar...',
  /** Text for the secondary text for tooltip for the button */
  'status-bar.review-changes-button.tooltip.changes-saved': 'Breytingar vistaðar',
  /** Primary text for tooltip for the button */
  'status-bar.review-changes-button.tooltip.text': 'Fara yfir breytingar',

  /** The text that appears in side the documentation link */
  'structure-error.docs-link.text': 'Skoða skjölun',
  /** Labels the error message or error stack of the structure error screen */
  'structure-error.error.label': 'Villa',
  /** The header that appears at the top of the error screen */
  'structure-error.header.text': 'Villa kom upp við að lesa uppbyggingu',
  /** The text in the reload button to retry rendering the structure */
  'structure-error.reload-button.text': 'Endurhlaða',
  /** Labels the structure path of the structure error screen */
  'structure-error.structure-path.label': 'Slóð uppbyggingar',

  /** The aria label for the menu button in the timeline item */
  'timeline-item.menu-button.aria-label': 'Opna aðgerðavalmynd',
  /** The text for the tooltip in menu button the timeline item */
  'timeline-item.menu-button.tooltip': 'Aðgerðir',
  /** The text for the collapse action in the timeline item menu */
  'timeline-item.menu.action-collapse': 'Fella saman',
  /** The text for the expand action in the timeline item menu */
  'timeline-item.menu.action-expand': 'Útvíkka',
  /** The text for the published event menu tooltip when the release is not found */
  'timeline-item.not-found-release.tooltip': 'Útgáfa með id "{{releaseId}}" fannst ekki',

  /** The text for the "Inline changes" action, which is used to toggle the visibility of content diffs inside inputs */
  'toggle-inline-changes.menu-item.title': 'Innri breytingar',
})
