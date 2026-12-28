import {removeUndefinedLocaleResources} from 'sanity'

export default removeUndefinedLocaleResources({
  /** Label for the "Copy document ID" menu item */
  'action.copy-document-id.label': 'Kopier dokument-ID',
  /** Tooltip for the copy actions dropdown button in the document panel header */
  'action.copy-document-url.label': 'Kopiér',
  /** Label for the "Copy document URL" menu item */
  'action.copy-link-to-document.label': 'Kopier dokumentets URL',
  /** Tooltip when action button is disabled because the operation is not ready   */
  'action.delete.disabled.not-ready': 'Operationen er ikke klar',
  /** Tooltip when action button is disabled because the document does not exist */
  'action.delete.disabled.nothing-to-delete':
    'Dette dokument eksisterer endnu ikke eller er allerede slettet',
  /** Tooltip when action button is disabled because the document exists in scheduled releases */
  'action.delete.disabled.scheduled-release':
    'Dette dokument kan ikke slettes, da det findes inden for planlagte udgivelser',
  /** Tooltip when action button is disabled because the selected release or variant does not contain this document */
  'action.delete.disabled.target-not-found':
    'Den valgte udgivelse eller variant indeholder ikke dette dokument',
  /** Label for the "Delete" document action button */
  'action.delete.label': 'Slet',
  /** Label for the "Delete" document action while the document is being deleted */
  'action.delete.running.label': 'Sletter…',
  /** Tooltip when action is disabled because the document is linked to Canvas */
  'action.disabled-by-canvas.tooltip':
    'Nogle dokumenthandlinger er deaktiveret for dokumenter, der er linket til Canvas',
  /** Message prompting the user to confirm discarding changes */
  'action.discard-changes.confirm-dialog.confirm-discard-changes':
    'Er du sikker på, at du vil forkaste alle ændringer siden sidst publiceret?',
  /** Message prompting the user to confirm discarding changes */
  'action.discard-changes.confirm-dialog.confirm-discard-changes-draft':
    'Er du sikker på, at du vil kassere alle ændringer og slette dette udkastsdokument?',
  /**Header for the confirm discard dialog */
  'action.discard-changes.confirm-dialog.header.text': 'Kassér ændringer?',
  /** Tooltip when action is disabled because the document has no unpublished changes */
  'action.discard-changes.disabled.no-change': 'Dette dokument har ingen upublicerede ændringer',
  /** Tooltip when action is disabled because the document is not published */
  'action.discard-changes.disabled.not-published': 'Dette dokument er ikke publiceret',
  /** Tooltip when action button is disabled because the operation is not ready   */
  'action.discard-changes.disabled.not-ready': 'Operationen er ikke klar',
  /** Tooltip when action is disabled because the selected release or variant does not contain this document */
  'action.discard-changes.disabled.target-not-found':
    'Den valgte udgivelse eller variant indeholder ikke dette dokument',
  /** Label for the "Discard changes" document action */
  'action.discard-changes.label': 'Forkast ændringer',
  /** Tooltip when action is disabled because the operation is not ready   */
  'action.duplicate.disabled.not-ready': 'Operationen er ikke klar',
  /** Tooltip when action is disabled because the document doesn't exist */
  'action.duplicate.disabled.nothing-to-duplicate':
    'Dette dokument eksisterer endnu ikke, så der er intet at duplikere',
  /** Tooltip when action is disabled because the selected release or variant does not contain this document */
  'action.duplicate.disabled.target-not-found':
    'Den valgte udgivelse eller variant indeholder ikke dette dokument',
  /** Label for the "Duplicate" document action */
  'action.duplicate.label': 'Duplikér',
  /** Label for the "Duplicate" document action while the document is being duplicated */
  'action.duplicate.running.label': 'Duplikerer…',
  /** Tooltip when publish button is disabled because the document is already published, and published time is unavailable.*/
  'action.publish.already-published.no-time-ago.tooltip': 'Allerede publiceret',
  /** Tooltip when publish button is disabled because the document is already published.*/
  'action.publish.already-published.tooltip': 'Publiceret for {{timeSincePublished}} siden',
  /** Tooltip when action is disabled because the version is published as part of its release */
  'action.publish.disabled.not-publishable': 'Denne version udgives som en del af dens udgivelse',
  /** Tooltip when action is disabled because the studio is not ready.*/
  'action.publish.disabled.not-ready': 'Operationen er ikke klar',
  /** Tooltip when action is disabled because the selected release or variant does not contain this document */
  'action.publish.disabled.target-not-found':
    'Den valgte udgivelse eller variant indeholder ikke dette dokument',
  /** Label for action when there are pending changes.*/
  'action.publish.draft.label': 'Publicér',
  /** Label for the "Publish" document action */
  'action.publish.label': 'Udgiv',
  /** Label for the "Publish" document action when the document has live edit enabled.*/
  'action.publish.live-edit.label': 'Publicér',
  /** Fallback tooltip for the "Publish" document action when publish is invoked for a document with live edit enabled.*/
  'action.publish.live-edit.publish-disabled':
    'Kan ikke publicere, da Live Edit er aktiveret for denne dokumenttype',
  /** Tooltip for the "Publish" document action when the document has live edit enabled.*/
  'action.publish.live-edit.tooltip':
    'Live Edit er aktiveret for denne indholdstype, og publicering sker automatisk, når du foretager ændringer',
  /** Tooltip when publish button is disabled because there are no changes.*/
  'action.publish.no-changes.tooltip': 'Ingen upublicerede ændringer',
  /** Label for the "Publish" document action when there are no changes.*/
  'action.publish.published.label': 'Publiceret',
  /** Label for the "Publish" document action while publish is being executed.*/
  'action.publish.running.label': 'Publicerer…',
  /** Label for the "Publish" document action while publish is being executed.*/
  'action.publish.validation-in-progress.label': 'Validerer dokument…',
  /** Toast description when trying to publish with validation errors */
  'action.publish.validation-issues-toast.description':
    'Ret venligst valideringsfejlene før udgivelse',
  /** Toast title when trying to publish with validation errors */
  'action.publish.validation-issues-toast.title': 'Valideringsfejl',
  /** Tooltip when the "Publish" document action is disabled due to validation issues */
  'action.publish.validation-issues.tooltip':
    'Der er valideringsfejl, der skal rettes, før dette dokument kan publiceres',
  /** Tooltip when publish button is waiting for validation and async tasks to complete.*/
  'action.publish.waiting': 'Venter på, at opgaverne er færdige før publicering',
  /** Message prompting the user to confirm that they want to restore to an earlier revision*/
  'action.restore.confirm.message': 'Er du sikker på, at du vil gendanne dette dokument?',
  /** Fallback tooltip for when user is looking at the initial revision */
  'action.restore.disabled.cannot-restore-initial':
    'Du kan ikke gendanne til den oprindelige version',
  /** Label for the "Restore" document action */
  'action.restore.label': 'Gendan',
  /** Default tooltip for the action */
  'action.restore.tooltip': 'Gendan til denne version',
  /** Tooltip when action is disabled because the version is already marked for unpublishing */
  'action.unpublish.disabled.already-unpublished':
    'Dette dokument er allerede indstillet til at blive afpubliceret',
  /** Tooltip when action is disabled because the document is not already published */
  'action.unpublish.disabled.not-published': 'Dette dokument er ikke offentliggjort',
  /** Tooltip when action is disabled because the operation is not ready   */
  'action.unpublish.disabled.not-ready': 'Operationen er ikke klar',
  /** Tooltip when action is disabled because the selected release or variant does not contain this document */
  'action.unpublish.disabled.target-not-found':
    'Den valgte udgivelse eller variant indeholder ikke dette dokument',
  /** Label for the "Unpublish" document action */
  'action.unpublish.label': 'Afpublisér',
  /** Fallback tooltip for the Unpublish document action when publish is invoked for a document with live edit enabled.*/
  'action.unpublish.live-edit.disabled':
    'Dette dokument har live redigering aktiveret og kan ikke afpubliseres',

  /** Description for the archived release banner, rendered when viewing the history of a version document from the publihed view */
  'banners.archived-release.description':
    'Denne dokumentversion tilhører den arkiverede udgivelse <VersionBadge>{{title}}</VersionBadge>',
  /** Description for the archived scheduled draft banner, rendered when viewing the history of a cardinality one release document */
  'banners.archived-scheduled-draft.description': 'Denne planlagte kladde er arkiveret',
  /** The explanation displayed when a user attempts to create a new draft document, but the draft model is not switched on */
  'banners.choose-new-document-destination.cannot-create-draft-document':
    'Kan ikke oprette et kladdedokument.',
  /** The explanation displayed when a user attempts to create a new published document, but the schema type doesn't support live-editing */
  'banners.choose-new-document-destination.cannot-create-published-document':
    'Kan ikke oprette et offentliggjort dokument.',
  /** The prompt displayed when a user must select a different perspective in order to create a document */
  'banners.choose-new-document-destination.choose-destination':
    'Vælg en destination for dette dokument:',
  /** The explanation displayed when a user attempts to create a new document in a release, but the selected release is inactive */
  'banners.choose-new-document-destination.release-inactive':
    'Udgivelsen <VersionBadge>{{title}}</VersionBadge> er ikke aktiv.',
  /** The text for the restore button on the deleted document banner */
  'banners.deleted-document-banner.restore-button.text': 'Gendan seneste version',
  /** The text content for the deleted document banner */
  'banners.deleted-document-banner.text': 'Dette dokument er blevet slettet.',
  /** The text content for the deprecated document type banner */
  'banners.deprecated-document-type-banner.text': 'Denne dokumenttype er blevet udfaset.',
  /** The text for publish action for discarding the version */
  'banners.live-edit-draft-banner.discard.tooltip': 'Kassér kladden for at fortsætte redigeringen.',
  /** The text for publish action for the draft banner */
  'banners.live-edit-draft-banner.publish.tooltip':
    'Publicér kladden for at fortsætte redigeringen.',
  /** The text content for the live edit document when it's a draft */
  'banners.live-edit-draft-banner.text':
    'Typen <strong>{{schemaType}}</strong> har <code>liveEdit</code> aktiveret, men der findes en kladdeversion af dette dokument. Udgiv eller kassér kladden for at fortsætte med at redigere den live.',
  /** The label for the "compare draft" action */
  'banners.obsolete-draft.actions.compare-draft.text': 'Sammenlign kladde',
  /** Tooltip when compare draft is disabled because the published document does not exist */
  'banners.obsolete-draft.actions.compare-draft.tooltip':
    'Det publicerede dokument findes ikke, så denne kladde kan ikke sammenlignes.',
  /** The label for the "discard draft" action */
  'banners.obsolete-draft.actions.discard-draft.text': 'Kassér kladde',
  /** The label for the "publish draft" action */
  'banners.obsolete-draft.actions.publish-draft.text': 'Offentliggør kladde',
  /** The warning displayed when editing a document that has an obsolete draft because the draft model is not switched on */
  'banners.obsolete-draft.draft-model-inactive.text':
    'Arbejdsområdet har ikke kladder aktiveret, men der findes en kladdeversion af dette dokument.',
  /** The text content for the paused scheduled draft banner */
  'banners.paused-scheduled-draft.text':
    'Planlægning sat på pause under redigering. Tryk på Planlæg for at genaktivere eller vælg en ny dato.',
  /** The text for the permission check banner if the user only has one role, and it does not allow publishing this document */
  'banners.permission-check-banner.missing-permission_create_one':
    'Din rolle <Roles/> har ikke tilladelse til at oprette dette dokument.',
  /** The text for the permission check banner if the user only has multiple roles, but they do not allow publishing this document */
  'banners.permission-check-banner.missing-permission_create_other':
    'Dine roller <Roles/> har ikke tilladelse til at oprette dette dokument.',
  /** The text for the permission check banner if the user only has one role, and it does not allow editing this document */
  'banners.permission-check-banner.missing-permission_update_one':
    'Din rolle <Roles/> har ikke tilladelse til at opdatere dette dokument.',
  /** The text for the permission check banner if the user only has multiple roles, but they do not allow editing this document */
  'banners.permission-check-banner.missing-permission_update_other':
    'Dine roller <Roles/> har ikke tilladelse til at opdatere dette dokument.',
  /** The pending text for the request permission button that appears for viewer roles */
  'banners.permission-check-banner.request-permission-button.sent': 'Redaktøranmodning sendt',
  /** The text for the request permission button that appears for viewer roles */
  'banners.permission-check-banner.request-permission-button.text': 'Spørg om at redigere',
  /** Description for the archived release banner, rendered when viewing the history of a version document from the published view */
  'banners.published-release.description':
    'Du ser et skrivebeskyttet dokument, der blev offentliggjort som en del af <VersionBadge>{{title}}</VersionBadge>. Det kan ikke redigeres',
  /** Action that switches from the published perspective to drafts */
  'banners.published.see-draft.action': 'Se kladde',
  /** Banner shown for non-live-edit documents with a published sibling in the published perspective */
  'banners.published.see-draft.text':
    'Dette er et udgivet dokument. Skift til kladder for at redigere det.',
  /** The text for the reload button */
  'banners.reference-changed-banner.reason-changed.reload-button.text': 'Genindlæs reference',
  /** The text for the reference change banner if the reason is that the reference has been changed */
  'banners.reference-changed-banner.reason-changed.text':
    'Denne reference er ændret, siden du åbnede den.',
  /** The text for the close button */
  'banners.reference-changed-banner.reason-removed.close-button.text': 'Luk reference',
  /** The text for the reference change banner if the reason is that the reference has been deleted */
  'banners.reference-changed-banner.reason-removed.text':
    'Denne reference er blevet fjernet, siden du åbnede den.',
  /** The text that appears for the action button to add the current document to the global bundle, this happens when user is viewing an anonymous bundle */
  'banners.release.action.add-to-bundle': 'Tilføj til bundle',
  /** The text that appears for the action button to add the current document to the global release */
  'banners.release.action.add-to-release': 'Tilføj til udgivelse',
  /** The text that appears for the action button to add the current document to the global release */
  'banners.release.action.open-to-edit': 'Åbn udgivelse for at redigere',
  /** Toast description in case an error occurs when adding a document to a release  */
  'banners.release.error.description':
    'Der opstod en fejl ved tilføjelse af dokument til udgivelsen: {{message}}',
  /** Toast title in case an error occurs when adding a document to a release  */
  'banners.release.error.title': 'Fejl ved tilføjelse af dokument til udgivelse',
  /** The kind of an agent bundle, before its chip in the not-in-release banner */
  'banners.release.lead.bundle': 'bundle',
  /**
   * The word before a release's chip in the release banners ("the release [Winter sale]"). The chip renders it on one line
   * with the name, so the sentences leave it out.
   */
  'banners.release.lead.release': 'udgivelse',
  /** The text for the banner that appears when a document only has versions but is in a draft or published pinned release */
  'banners.release.navigate-to-edit-description': 'Dokumentet findes kun i',
  /** The text for the banner that appears when a document only has versions but is in a draft or published pinned release */
  'banners.release.navigate-to-edit-description-end_one': 'udgivelsen',
  /** The text for the banner that appears when a document only has versions but is in a draft or published pinned release */
  'banners.release.navigate-to-edit-description-end_other': 'udgivelserne',
  /** The text for the banner that appears when there are multiple versions but no drafts or published, only one extra releases */
  'banners.release.navigate-to-edit-description-multiple_one':
    'Dette dokument er en del af udgivelsen <VersionBadge/> og {{count}} yderligere udgivelse.',
  /** The text for the banner that appears when there are multiple versions but no drafts or published, more than one extra releases */
  'banners.release.navigate-to-edit-description-multiple_other':
    'Dette dokument er en del af udgivelsen <VersionBadge/> og {{count}} yderligere udgivelser',
  /** The text for the banner that appears when a document is not part of any release
   * @deprecated – no longer in use
   * */
  'banners.release.navigate-to-edit-description-none':
    'Dette dokument er ikke en del af nogen udgivelse',
  /** The text for the banner that appears when a document only has one version but is in a draft or published pinned release */
  'banners.release.navigate-to-edit-description-single':
    'Dette dokument er en del af udgivelsen <VersionBadge/>',
  /** The text for the banner that appears when a document is not in the current global release */
  'banners.release.not-in-release': 'Ikke i udgivelsen <VersionBadge>{{title}}</VersionBadge>.',
  /** The not-in-release banner with Variants on, for a scheduled release: it can't take new documents, so there is no "yet" */
  'banners.release.not-in-release-scheduled':
    'Dette dokument er ikke i <VersionBadge>{{title}}</VersionBadge>.',
  /** The not-in-release banner with Variants on: the chip carries the kind ("release") before the name */
  'banners.release.not-in-release-yet':
    'Dette dokument er endnu ikke i <VersionBadge>{{title}}</VersionBadge>.',
  /** Description of toast that will appear in case of latency between the user adding a document to a release and the UI reflecting it */
  'banners.release.waiting.description':
    'Vent venligst mens dokumentet tilføjes til udgivelsen. Det burde ikke tage mere end et par sekunder.',
  /** Title of toast that will appear in case of latency between the user adding a document to a release and the UI reflecting it */
  'banners.release.waiting.title': 'Tilføjer dokument til udgivelse…',
  /** The text for the revision not found banner */
  'banners.revision-not-found.description':
    'Vi kunne ikke finde den valgte dokumentrevision, vælg venligst en anden post fra historiklisten.',
  /** The text content for the scheduled draft override banner */
  'banners.scheduled-draft-override-banner.text':
    'Der findes en planlagt kladde for dette dokument. Hvis du offentliggør ændringer nu, vil de blive overskrevet, når planen udføres.',
  /** The text content for the unpublished document banner when is part of a release */
  'banners.unpublished-release-banner.text':
    'Dette dokument vil blive afpubliceret som en del af udgivelsen <VersionBadge>{{title}}</VersionBadge>.',
  /** The text content for the unpublished document banner letting the user know that the current published version is being shown */
  'banners.unpublished-release-banner.text-with-published':
    'Viser den nuværende <strong>offentliggjorte</strong> version:',
  /** The text that appears for the action button to add the current document to the selected variant */
  'banners.variant.action.add-to-variant': 'Opret variant',
  /** The action on the variant-not-found banner: clears the selected variant, back to the Default content */
  'banners.variant.action.back-to-default': 'Tilbage til standard',
  /**
   * The variant banner's action while the document inventory is open: a link at the end of the
   * banner's sentence that opens the inventory's Create variant form, filled in for the variant
   */
  'banners.variant.action.create-in-document-inventory': 'Opret den i dokumentoversigten.',
  /** The action on the banner of a scheduled (locked) release: opens the release in the Releases tool */
  'banners.variant.action.open-release': 'Åbn udgivelse',
  /** The action on the Published banner when the selected variant has a draft: switches to Drafts, keeping the variant */
  'banners.variant.action.switch-to-drafts': 'Skift til kladder',
  /**
   * The text for the banner that appears when the selected variant matches no variant definition
   * @deprecated no longer in use
   */
  'banners.variant.definition-not-found':
    'Den valgte variant <VariantName>{{name}}</VariantName> kunne ikke findes.',
  /** The text for the banner that appears when the selected variant matches no variant definition (it was deleted, or the URL names one that never existed) */
  'banners.variant.definition-not-found-unknown': 'Den valgte variant findes ikke længere.',
  /** Toast description in case an error occurs when adding a document to a variant */
  'banners.variant.error.description':
    'Der opstod en fejl ved tilføjelse af dokument til varianten: {{message}}',
  /** Toast title in case an error occurs when adding a document to a variant */
  'banners.variant.error.title': 'Fejl ved tilføjelse af dokument til variant',
  /**
   * Added after the variant banner's sentence while the Create variant form in the document
   * inventory is open for the variant: the banner drops its own Create action and points to the
   * form instead
   */
  'banners.variant.finish-in-document-inventory': 'Færdiggør oprettelsen i dokumentoversigten.',
  /** The word before a variant's chip in the variant banners ("the variant [Alpha]"), kept on one line with the chip */
  'banners.variant.lead.variant': 'variant',
  /**
   * The text for the banner that appears when a document is not in the selected variant
   * @deprecated no longer in use. Kept with its original tags: published translations still carry
   * them, so reusing the key with other tags would break those locales.
   */
  'banners.variant.not-in-variant':
    'Der findes intet <PerspectiveTitle>{{perspectiveTitle}}</PerspectiveTitle> variantdokument for <VariantBadge>{{variantTitle}}</VariantBadge>.',
  /**
   * The text for the banner that appears in Drafts when the document has no draft for the selected variant.
   * `VariantBadge` renders the word "variant" and the variant's chip.
   */
  'banners.variant.not-in-variant-drafts':
    'Dette dokument har endnu ingen kladde til <VariantBadge>{{variantTitle}}</VariantBadge>. Opret en for at begynde at redigere.',
  /** The variant banner in a scheduled release, which is locked. `ReleaseBadge` renders the word "release" and the release's chip */
  'banners.variant.not-in-variant-locked-release':
    'Den planlagte <ReleaseBadge>{{releaseTitle}}</ReleaseBadge> er låst. Fjern planlægningen for at tilføje en version til <VariantBadge>{{variantTitle}}</VariantBadge>.',
  /** The variant banner in Published, for a document without Drafts (live edit, or drafts off): the variant is created in place */
  'banners.variant.not-in-variant-published':
    'Dette dokument har endnu ingen udgivet version til <VariantBadge>{{variantTitle}}</VariantBadge>. Opret en for at begynde at redigere.',
  /** The variant banner in Published when the variant has no draft either: the action creates the draft and switches to Drafts */
  'banners.variant.not-in-variant-published-create-in-drafts':
    'Dette dokument har endnu ingen udgivet version til <VariantBadge>{{variantTitle}}</VariantBadge>. Opret en i <DraftsBadge>{{draftsTitle}}</DraftsBadge> for at begynde at redigere.',
  /** The variant banner in Published when the variant has a draft: the action switches to Drafts */
  'banners.variant.not-in-variant-published-switch-to-drafts':
    'Dette dokument har endnu ingen udgivet version til <VariantBadge>{{variantTitle}}</VariantBadge>. Dets kladde findes i <DraftsBadge>{{draftsTitle}}</DraftsBadge>.',
  /** The variant banner in an open release (at a time, not yet scheduled) when the document has no version for the variant in it */
  'banners.variant.not-in-variant-release':
    'Dette dokument har endnu ingen version til <VariantBadge>{{variantTitle}}</VariantBadge> i <ReleaseBadge>{{releaseTitle}}</ReleaseBadge>. Opret en for at begynde at redigere.',
  /** The variant banner in an ASAP release */
  'banners.variant.not-in-variant-release-asap':
    'Dette dokument har endnu ingen version til <VariantBadge>{{variantTitle}}</VariantBadge> i den ASAP-udgivelse <ReleaseBadge>{{releaseTitle}}</ReleaseBadge>. Opret en for at begynde at redigere.',
  /** The variant banner in an undecided release */
  'banners.variant.not-in-variant-release-undecided':
    'Dette dokument har endnu ingen version til <VariantBadge>{{variantTitle}}</VariantBadge> i den ubestemte udgivelse <ReleaseBadge>{{releaseTitle}}</ReleaseBadge>. Opret en for at begynde at redigere.',
  /**
   * The variant banner's sentence in Drafts without its instruction, followed by the link into the
   * document inventory while the inventory is open
   */
  'banners.variant.statement.no-draft':
    'Dette dokument har endnu ingen kladde til <VariantBadge>{{variantTitle}}</VariantBadge>.',
  /** The variant banner's sentence in Published without its instruction, followed by the link into the document inventory */
  'banners.variant.statement.no-published-version':
    'Dette dokument har endnu ingen udgivet version til <VariantBadge>{{variantTitle}}</VariantBadge>.',
  /** The variant banner's sentence in an open release without its instruction, followed by the link into the document inventory */
  'banners.variant.statement.no-release-version':
    'Dette dokument har endnu ingen version til <VariantBadge>{{variantTitle}}</VariantBadge> i <ReleaseBadge>{{releaseTitle}}</ReleaseBadge>.',
  /** The variant banner's sentence in an ASAP release without its instruction, followed by the link into the document inventory */
  'banners.variant.statement.no-release-version-asap':
    'Dette dokument har endnu ingen version til <VariantBadge>{{variantTitle}}</VariantBadge> i den ASAP-udgivelse <ReleaseBadge>{{releaseTitle}}</ReleaseBadge>.',
  /** The variant banner's sentence in an undecided release without its instruction, followed by the link into the document inventory */
  'banners.variant.statement.no-release-version-undecided':
    'Dette dokument har endnu ingen version for <VariantBadge>{{variantTitle}}</VariantBadge> i den ubestemte <ReleaseBadge>{{releaseTitle}}</ReleaseBadge>.',
  /** Description of toast that will appear while the document is added to the variant */
  'banners.variant.waiting.description':
    'Vent venligst, mens dokumentet tilføjes til varianten. Det bør ikke tage mere end et par sekunder.',
  /** Title of toast that will appear while the document is added to the variant */
  'banners.variant.waiting.title': 'Tilføjer dokument til variant…',

  /** Browser/tab title when creating a new document of a given type */
  'browser-document-title.new-document': 'Nyt {{schemaType}}',
  /** Browser/tab title when editing a document where the title cannot be resolved from preview configuration */
  'browser-document-title.untitled-document': 'Uden titel',

  /** The action menu button aria-label */
  'buttons.action-menu-button.aria-label': 'Åbn dokumenthandlinger',
  /** The action menu button tooltip */
  'buttons.action-menu-button.tooltip': 'Dokumenthandlinger',
  /** The aria-label for the collapse pane button on the document panel header */
  'buttons.focus-pane-button.aria-label.collapse': 'Forlad fokusmodus (vis navigation)',
  /** The aria-label for the focus pane button on the document panel header */
  'buttons.focus-pane-button.aria-label.focus': 'Gå ind i fokusmodus (skjul navigation)',
  /** The tooltip for the collapse pane button on the document panel header */
  'buttons.focus-pane-button.tooltip.collapse': 'Forlad fokusmodus',
  /** The tooltip for the focus pane button on the document panel header */
  'buttons.focus-pane-button.tooltip.focus': 'Gå ind i fokusmodus',
  /** The aria-label for the split pane button on the document panel header */
  'buttons.split-pane-button.aria-label': 'Opdel rude til højre',
  /** The tool tip for the split pane button on the document panel header */
  'buttons.split-pane-button.tooltip': 'Opdel rude til højre',
  /** The title for the close button on the split pane on the document panel header */
  'buttons.split-pane-close-button.title': 'Luk splitrude',
  /** The title for the close group button on the split pane on the document panel header */
  'buttons.split-pane-close-group-button.title': 'Luk rudesamling',

  /** The text for the canvas linked banner action button */
  'canvas.banner.edit-in-canvas-action': 'Rediger i Canvas',
  /** The text for the canvas linked banner when the document in editable mode*/
  'canvas.banner.editable.linked-text': 'Dette dokument kan redigeres i Canvas.',
  /** The description for the canvas linked banner popover in editable mode*/
  'canvas.banner.editable.popover-description':
    'Canvas lader dig skrive frit og derefter opdatere indhold i Studio uden manuel kopiering felt for felt.',
  /** The heading for the canvas linked banner popover in editable mode*/
  'canvas.banner.editable.popover-heading': 'Frit formuleret skrivning',
  /** The text for the canvas linked banner when the document is a draft */
  'canvas.banner.linked-text.draft': 'Dette udkastdokument er linket til Canvas',
  /** The text for the canvas linked banner when the document is a live document */
  'canvas.banner.linked-text.published': 'Dette live-dokument er linket til Canvas',
  /** The text for the canvas linked banner when the document is a version document */
  'canvas.banner.linked-text.version': 'Dette versionsdokument er linket til Canvas',
  /** The text for the canvas linked banner popover button */
  'canvas.banner.popover-button-text': 'Lær mere',
  /** The description for the canvas linked banner popover */
  'canvas.banner.popover-description':
    'Med Canvas kan du skrive i et frit formet redigeringsværktøj, der automatisk afspejles i Studio som struktureret indhold – mens du skriver.',
  /** The heading for the canvas linked banner popover */
  'canvas.banner.popover-heading': 'Skrivning med idéen først',

  /** The description for the changes banner */
  'changes.banner.description':
    'Viser historikken for <strong>{{perspective}}</strong>-versionen af dette dokument.',
  /** The tooltip for the changes banner */
  'changes.banner.tooltip':
    'Denne visning viser de ændringer, der er sket i en specifik version af dette dokument. Vælg en anden version for at se dens ændringer',
  /** The label used in the changes inspector for the from selector */
  'changes.from.label': 'Fra',
  'changes.tab.history': 'Historik',
  'changes.tab.review-changes': 'Gennemgå ændringer',
  /** The label used in the changes inspector for the to selector */
  'changes.to.label': 'Til',

  /** The error message shown when the specified document comparison mode is not supported */
  'compare-version.error.invalidModeParam':
    '"{{input}}" er ikke en understøttet sammenligningsmodus for dokumenter.',
  /** The error message shown when the next document for comparison could not be extracted from the URL */
  'compare-version.error.invalidNextDocumentParam': 'Den næste dokumentparameter er ugyldig.',
  /** The error message shown when the document comparison URL could not be parsed */
  'compare-version.error.invalidParams.title': 'Kan ikke sammenligne dokumenter',
  /** The error message shown when the previous document for comparison could not be extracted from the URL */
  'compare-version.error.invalidPreviousDocumentParam': 'Den forrige dokumentparameter er ugyldig.',
  /** The error message shown when releases failed to load */
  'compare-version.error.loadReleases.title': 'Kunne ikke indlæse udgivelser',
  /** The error message shown when document versions or variants failed to load */
  'compare-version.error.loadVersions.title': 'Kunne ikke indlæse versioner',

  /** The title used when comparing versions of a document, with Content Variants on */
  'compare-versions.comparison-view.title': 'Sammenligningsvisning',
  /** The next side of Compare versions before a version is picked to compare with */
  'compare-versions.empty.description': 'Vælg en version ovenfor at sammenligne med',
  /** The text for the tooltip when the "Compare versions" action for a document is disabled */
  'compare-versions.menu-item.disabled-reason':
    'Der er ingen andre versioner af dette dokument at sammenligne med.',
  /** The text for the "Compare versions" action for a document */
  'compare-versions.menu-item.title': 'Sammenlign versioner',
  /** A side of Compare versions whose version no longer exists */
  'compare-versions.missing-version': 'Denne version findes ikke længere. Vælg en anden ovenfor.',
  /** A side's picker in Compare versions when the URL names a version that does not exist */
  'compare-versions.picker.missing': 'Manglende version',
  /** The next side's picker in Compare versions before a version is picked */
  'compare-versions.picker.placeholder': 'Vælg en version',
  /** The label before the right side's picker in Compare versions: the version whose changes are marked */
  'compare-versions.side.compared': 'Sammenligner med',
  /** The label before the left side's picker in Compare versions: the version the other side is compared against */
  'compare-versions.side.reference': 'Reference',
  /** The string used to label draft documents */
  'compare-versions.status.draft': 'Kladde',
  /** The string used to label published documents */
  'compare-versions.status.published': 'Udgivet',
  /** The title used when comparing versions of a document */
  'compare-versions.title': 'Sammenlign versioner',

  /** The text in the "Cancel" button in the confirm delete dialog that cancels the action and closes the dialog */
  'confirm-delete-dialog.cancel-button.text': 'Annuller',
  /** Used in `confirm-delete-dialog.cdr-summary.title` */
  'confirm-delete-dialog.cdr-summary.document-count_one': '1 dokument',
  /** Used in `confirm-delete-dialog.cdr-summary.title` */
  'confirm-delete-dialog.cdr-summary.document-count_other': '{{count}} dokumenter',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'confirm-delete-dialog.cdr-summary.subtitle_one': 'Datasæt: {{datasets}}',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'confirm-delete-dialog.cdr-summary.subtitle_other': 'Datasæt: {{datasets}}',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'confirm-delete-dialog.cdr-summary.subtitle_unavailable_one': 'Utilgængeligt datasæt',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'confirm-delete-dialog.cdr-summary.subtitle_unavailable_other': 'Utilgængelige datasæt',
  /** The text that appears in the title `<summary>` that includes the list of CDRs (singular) */
  'confirm-delete-dialog.cdr-summary.title_one': '{{documentCount}} i et andet datasæt',
  /** The text that appears in the title `<summary>` that includes the list of CDRs (plural) */
  'confirm-delete-dialog.cdr-summary.title_other': '{{documentCount}} i {{count}} datasæt',
  /** Appears when hovering over the copy button to copy */
  'confirm-delete-dialog.cdr-table.copy-id-button.tooltip': 'Kopier ID til udklipsholder',
  /** The header for the dataset column in the list of cross-dataset references found */
  'confirm-delete-dialog.cdr-table.dataset.label': 'Datasæt',
  /** The header for the document ID column in the list of cross-dataset references found */
  'confirm-delete-dialog.cdr-table.document-id.label': 'Dokument-ID',
  /** The toast title when the copy button has been clicked but copying failed */
  'confirm-delete-dialog.cdr-table.id-copied-toast.title-failed': 'Kunne ikke kopiere dokument-ID',
  /** The header for the project ID column in the list of cross-dataset references found */
  'confirm-delete-dialog.cdr-table.project-id.label': 'Projekt-ID',
  /** The text in the "Delete anyway" button in the confirm delete dialog that confirms the action */
  'confirm-delete-dialog.confirm-anyway-button.text_delete': 'Slet alligevel',
  /** The text in the "Delete anyway" button when the document only has a single version */
  'confirm-delete-dialog.confirm-anyway-button.text_delete_one': 'Slet alligevel',
  /** The text in the "Delete anyway" button when the document has multiple versions */
  'confirm-delete-dialog.confirm-anyway-button.text_delete_other': 'Slet alle versioner alligevel',
  /** The text in the "Unpublish anyway" button in the confirm delete dialog that confirms the action */
  'confirm-delete-dialog.confirm-anyway-button.text_unpublish': 'Afpublicer alligevel',
  /** The text in the "Delete now" button in the confirm delete dialog that confirms the action */
  'confirm-delete-dialog.confirm-button.text_delete': 'Slet nu',
  /** The text in the "Delete now" button when the document only has a single version */
  'confirm-delete-dialog.confirm-button.text_delete_one': 'Slet dokument',
  /** The text in the "Delete now" button when the document has multiple versions */
  'confirm-delete-dialog.confirm-button.text_delete_other': 'Slet alle versioner',
  /** The text in the "Unpublish now" button in the confirm delete dialog that confirms the action */
  'confirm-delete-dialog.confirm-button.text_unpublish': 'Afpublicer nu',
  /** If no referring documents are found, this text appears above the cancel and confirmation buttons */
  'confirm-delete-dialog.confirmation.text_delete':
    'Er du sikker på, at du vil slette “<DocumentTitle/>”?',
  /** The confirmation text when the document only has a single version */
  'confirm-delete-dialog.confirmation.text_delete_one':
    'Er du sikker på, at du vil slette dette dokument?',
  /** The confirmation text when the document has multiple versions */
  'confirm-delete-dialog.confirmation.text_delete_other':
    'Er du sikker på, at du vil slette alle versioner af dette dokument?',
  /** If no referring documents are found, this text appears above the cancel and confirmation buttons */
  'confirm-delete-dialog.confirmation.text_unpublish':
    'Er du sikker på, at du vil afpublicere “<DocumentTitle/>”?',
  /** The text body of the error dialog. */
  'confirm-delete-dialog.error.message.text':
    'Der opstod en fejl under indlæsning af refererende dokumenter.',
  /** The text in the retry button of the confirm delete dialog if an error occurred. */
  'confirm-delete-dialog.error.retry-button.text': 'Prøv igen',
  /** The header of the confirm delete dialog if an error occurred while the confirm delete dialog was open. */
  'confirm-delete-dialog.error.title.text': 'Fejl',
  /** The header of the confirm delete dialog */
  'confirm-delete-dialog.header.text_delete': 'Slet dokument?',
  /** The header of the confirm delete dialog */
  'confirm-delete-dialog.header.text_unpublish': 'Afpublicer dokument?',
  /** The text that appears while the referring documents are queried */
  'confirm-delete-dialog.loading.text': 'Leder efter henvisende dokumenter…',
  /** Shown if there are references to other documents but the user does not have the permission to see the relevant document IDs */
  'confirm-delete-dialog.other-reference-count.title_one': '1 anden reference ikke vist',
  /** Shown if there are references to other documents but the user does not have the permission to see the relevant document IDs */
  'confirm-delete-dialog.other-reference-count.title_other': '{{count}} andre referencer ikke vist',
  /** Text in the tooltip of this component if hovering over the info icon */
  'confirm-delete-dialog.other-reference-count.tooltip':
    'Vi kan ikke vise metadata for disse referencer på grund af en manglende adgangstoken for de relaterede datasæt.',
  /** Appears when unable to render a document preview in the referring document list */
  'confirm-delete-dialog.preview-item.preview-unavailable.subtitle': 'ID: {{documentId}}',
  /** Appears when unable to render a document preview in the referring document list */
  'confirm-delete-dialog.preview-item.preview-unavailable.title':
    'Forhåndsvisning ikke tilgængelig',
  /** Warns the user of affects to other documents if the action is confirmed (delete) */
  'confirm-delete-dialog.referential-integrity-disclaimer.text_delete':
    'Hvis du sletter dette dokument, vil dokumenter, der henviser til det, ikke længere kunne få adgang til det.',
  /** Warns the user of affects to other documents if the action is confirmed (unpublish) */
  'confirm-delete-dialog.referential-integrity-disclaimer.text_unpublish':
    'Hvis du afpublicerer dette dokument, vil dokumenter, der henviser til det, ikke længere kunne få adgang til det.',
  /** Tells the user the count of how many other referring documents there are before listing them. (singular) */
  'confirm-delete-dialog.referring-document-count.text_one':
    '1 dokument henviser til “<DocumentTitle/>”',
  /** Tells the user the count of how many other referring documents there are before listing them. (plural) */
  'confirm-delete-dialog.referring-document-count.text_other':
    '{{count}} dokumenter henviser til “<DocumentTitle/>”',
  /** Describes the list of documents that refer to the one trying to be deleted (delete) */
  'confirm-delete-dialog.referring-documents-descriptor.text_delete':
    'Du kan muligvis ikke slette “<DocumentTitle/>” fordi følgende dokumenter henviser til det:',
  /** Describes the list of documents that refer to the one trying to be deleted (unpublish) */
  'confirm-delete-dialog.referring-documents-descriptor.text_unpublish':
    'Du kan muligvis ikke afpublicere “<DocumentTitle/>” fordi følgende dokumenter henviser til det:',

  /** The text for the cancel button in the confirm dialog used in document action shortcuts if none is provided */
  'confirm-dialog.cancel-button.fallback-text': 'Annuller',
  /** The text for the confirm button in the confirm dialog used in document action shortcuts if none is provided */
  'confirm-dialog.confirm-button.fallback-text': 'Bekræft',

  /** For the default structure definition, the title for the "Content" pane */
  'default-definition.content-title': 'Indhold',

  /** The text shown if there was an error while getting the document's title via a preview value */
  'doc-title.error.text': 'Fejl: {{errorMessage}}',
  /** The text shown if the preview value for a document is non-existent or empty */
  'doc-title.fallback.text': 'Uden titel',
  /** The text shown if a document's title via a preview value cannot be determined due to an unknown schema type */
  'doc-title.unknown-schema-type.text': 'Ukendt skematype: {{schemaType}}',

  /** Accessibility label for the close button of the "Inspect" inspector */
  'document-inspector.close-button.aria-label': 'Luk inspektør',
  /** Tooltip text shown for the close button of the document inspector */
  'document-inspector.close-button.tooltip': 'Luk',
  /** Accessibility label and tooltip of the button on the top line of the "Inspect" inspector, which copies the whole document */
  'document-inspector.copy-document-button.label': 'Kopiér dokument',
  /** Accessibility label and tooltip of the button of a line in the "Inspect" inspector, right after it copied the line's value */
  'document-inspector.copy-value-button.copied': 'Kopieret',
  /** Accessibility label and tooltip of the button that copies the value of a line in the "Inspect" inspector */
  'document-inspector.copy-value-button.label': 'Kopiér værdi',
  /** Title of the toast shown when the "Inspect" inspector could not copy a line's value */
  'document-inspector.copy-value-toast.title-failed': 'Kunne ikke kopiere værdi',
  /**
   * The title shown in the dialog header, when inspecting a valid document
   * @deprecated no longer in use
   */
  'document-inspector.dialog.title': 'Inspekterer <DocumentTitle/>',
  /**
   * The title shown in the dialog header, when the document being inspected is not created yet/has no value
   * @deprecated no longer in use
   */
  'document-inspector.dialog.title-no-value': 'Ingen værdi',
  /** Accessibility label for the close button shown when an inspector panel failed to render */
  'document-inspector.error.close-button.aria-label': 'Luk panel',
  /** Text explaining that the inspector panel failed to render */
  'document-inspector.error.description': 'Der opstod en fejl under visning af dette panel.',
  /** Label for the button that attempts to render the inspector panel again */
  'document-inspector.error.retry-button.text': 'Prøv igen',
  /** The title shown in the inspector panel header when the panel failed to render */
  'document-inspector.error.title': 'Noget gik galt',
  /** Title of the "Inspect" inspector, shown in its header and in the menu item that opens it */
  'document-inspector.menu-item.title': 'Inspekter',
  /** the placeholder text for the search input of the "Inspect" inspector */
  'document-inspector.search.placeholder': 'Søg',
  /** The "parsed" view mode, meaning the JSON is searchable, collapsible etc */
  'document-inspector.view-mode.parsed': 'Analyseret',
  /** The "raw" view mode, meaning the JSON is presented syntax-highlighted, but with no other features - optimal for copying */
  'document-inspector.view-mode.raw-json': 'Rå JSON',

  /** Placeholder of the filter input in the variants and releases menus of the document header */
  'document-panel-navigation.filter-placeholder': 'Find',
  /** Label of the releases menu trigger in the document header when no release is selected */
  'document-panel-navigation.releases.button.text': 'Releases',
  /** Placeholder of the search field in the releases menu of the document header */
  'document-panel-navigation.releases.filter-placeholder': 'Søg i releases…',
  /** A scheduled release in the releases menu of the document header: its title and publish date */
  'document-panel-navigation.releases.item.title-with-date': '{{title}} · {{date}}',
  /** Section header listing the releases the document can be added to, when it is in none yet */
  'document-panel-navigation.releases.section.add-to': 'Føj dette dokument til',
  /** Section header listing the releases the document can be added to, below the ones it is already in */
  'document-panel-navigation.releases.section.add-to-more': 'Føj til flere releases',
  /**
   * Section header listing the releases the document has a version in
   * @deprecated no longer in use
   */
  'document-panel-navigation.releases.section.in-releases_one': 'I {{count}} release',
  /**
   * Section header listing the releases the document has a version in
   * @deprecated no longer in use
   */
  'document-panel-navigation.releases.section.in-releases_other': 'I {{count}} releases',
  /**
   * Tooltip on the "In 0 releases" section header of the releases menu in the document header
   * @deprecated no longer in use
   */
  'document-panel-navigation.releases.section.no-releases-tooltip':
    'Dette dokument er endnu ikke i nogen release. Vælg en nedenfor for at tilføje det.',
  /**
   * Section header listing the releases the document has no version in
   * @deprecated no longer in use
   */
  'document-panel-navigation.releases.section.other': 'Andre releases',
  /** Section header listing the releases the document has a version in, with how many */
  'document-panel-navigation.releases.section.with-document': undefined, // 'Releases with this document ({{count}})'
  /** Label of the scheduled drafts menu trigger in the document header when none is open */
  'document-panel-navigation.scheduled-drafts.button.text': 'Planlagte kladder',
  /** Placeholder of the search field in the scheduled drafts menu of the document header */
  'document-panel-navigation.scheduled-drafts.filter-placeholder': 'Søg i planlagte kladder…',
  /** Section header listing the dates the scheduled drafts of the document go out */
  'document-panel-navigation.scheduled-drafts.section.scheduled-for': 'Planlagt til',
  /** Label of the variants menu trigger in the document header when no variant is selected */
  'document-panel-navigation.variants.button.text': 'Varianter',
  /** Placeholder of the search field in the variants menu of the document header */
  'document-panel-navigation.variants.filter-placeholder': 'Søg i variantdefinitioner…',
  /**
   * Section header listing the variants the document has versions in
   * @deprecated no longer in use
   */
  'document-panel-navigation.variants.section.has-variants_one': 'Har {{count}} variant',
  /**
   * Section header listing the variants the document has versions in
   * @deprecated no longer in use
   */
  'document-panel-navigation.variants.section.has-variants_other': 'Har {{count}} varianter',
  /**
   * Tooltip on the "Has no variants" section header of the variants menu in the document header
   * @deprecated no longer in use
   */
  'document-panel-navigation.variants.section.no-variants-tooltip':
    'Dette dokument har endnu ingen varianter. Vælg en nedenfor for at oprette en variant',
  /** Section header listing the variants the document has versions in, with how many */
  'document-panel-navigation.variants.section.of-document': undefined, // 'Variants of this document ({{count}})'
  /** Section header listing the variants the document has no version in */
  'document-panel-navigation.variants.section.other': 'Andre varianter',
  /** Tooltip on the version count of a variants menu item. `{{bundles}}` lists the bundle titles */
  'document-panel-navigation.variants.versions-tooltip_one': '{{count}} version: {{bundles}}',
  /** Tooltip on the version count of a variants menu item. `{{bundles}}` lists the bundle titles */
  'document-panel-navigation.variants.versions-tooltip_other': '{{count}} versioner: {{bundles}}',

  /** The text for when a form is hidden */
  'document-view.form-view.form-hidden': 'Denne formular er skjult',
  /** Fallback title shown when a form title is not provided */
  'document-view.form-view.form-title-fallback': 'Uden titel',
  /** The text for when the form view is loading a document */
  'document-view.form-view.loading': 'Indlæser dokument…',
  /** The description of the sync lock toast on the form view */
  'document-view.form-view.sync-lock-toast.description':
    'Vent venligst mens dokumentet synkroniseres. Dette sker normalt lige efter at dokumentet er blevet offentliggjort, og det burde ikke tage mere end et par sekunder',
  /** The title of the sync lock toast on the form view */
  'document-view.form-view.sync-lock-toast.title': 'Synkroniserer dokument…',
  /** Description of the toast shown when recent edits haven't synced for a while (still retrying) */
  'document-view.form-view.sync-pending.description':
    'Vi bliver ved med at prøve. Dine ændringer gemmes i din browser i mellemtiden.',
  /** Title of the toast shown when recent edits haven't synced for a while (still retrying) */
  'document-view.form-view.sync-pending.title': 'Dine ændringer gemmes ikke',
  /** Description of the toast shown when the connection is back and buffered edits are being submitted */
  'document-view.form-view.sync-recovering.description':
    'Redigering genoptages, så snart dine ændringer er gemt.',
  /** Title of the toast shown when the connection is back and buffered edits are being submitted */
  'document-view.form-view.sync-recovering.title': 'Gemmer dine ændringer…',
  /** Description of the toast shown when edits have been unsynced long enough that editing is locked */
  'document-view.form-view.sync-stalled.description':
    'Redigering er sat på pause, indtil de gemmes. Dine ændringer gemmes i din browser, så hold denne fane åben, mens vi fortsætter med at prøve.',
  /** Title of the toast shown when edits have been unsynced long enough that editing is locked */
  'document-view.form-view.sync-stalled.title': 'Dine ændringer gemmes stadig ikke',

  /** The description for the document favorite action */
  'document.favorites.add-to-favorites': 'Tilføj til favoritter',
  /** The description for the document unfavorite action */
  'document.favorites.remove-from-favorites': 'Fjern fra favoritter',
  /** Details about a singleton document */
  'document.singleton.details': 'Dette er et singleton-dokument med id "{{documentGroupId}}"',
  /** The label describing singleton documents */
  'document.singleton.label': 'Singleton',

  /** The description for the events inspector when we can't load the document so we default to compare with published */
  'events.compare-with-published.description':
    'Vi kan ikke indlæse ændringerne for dette dokument, sandsynligvis på grund af din plans politik for historikbevaring. Her ser du, hvordan versionen <strong>{{version}}</strong> sammenlignes med den <strong>udgivne</strong> version.',
  /** The title for the events inspector when we can't load the document so we default to compare with published */
  'events.compare-with-published.title': 'Sammenligning med udgivet',
  /**The title for the menu items that will be shown when expanding a publish release event to inspect the document */
  'events.inspect.release': 'Inspekter <VersionBadge>{{releaseTitle}}</VersionBadge> dokument',
  /**The title for the menu items that will be shown when expanding a publish draft event to inspect the draft document*/
  'events.open.draft': 'Åbn <VersionBadge>kladde</VersionBadge>-dokument',
  /**The title for the menu items that will be shown when expanding a publish release event to inspect the release*/
  'events.open.release': 'Åbn udgivelsen <VersionBadge>{{releaseTitle}}</VersionBadge>',

  /** The text for the add reference item in the incoming references input */
  'incoming-references-input.add-reference-item': 'Tilføj element',
  /** The aria-label for the incoming references list */
  'incoming-references-input.list-label': 'Indgående referencer af typen {{type}}',
  /** The text for the no items in the incoming references input */
  'incoming-references-input.no-items': 'Ingen elementer',
  /** The text for the reference from in the incoming references input */
  'incoming-references-input.reference-from': 'Reference fra {{type}}',
  /** The text for the schema type not found in the incoming references input */
  'incoming-references-input.schema-type-not-found': 'Skematypen {{type}} blev ikke fundet',
  /** The text for the type to search in the incoming references input */
  'incoming-references-input.type-to-search': 'Skriv for at søge',
  /** The text for the loading state in the incoming references input */
  'incoming-references-input.types-loading': 'Indlæser dokumenter...',
  /** The text for the loading state in the incoming references input */
  'incoming-references-input.types-loading-cross-dataset':
    'Indlæser dokumenter på tværs af datasets...',
  /** The text for the no references defined in the incoming references input */
  'incoming-references-input.types-not-defined':
    'Ingen indgående referencer defineret for denne type, se dokumentationen for mere information.',

  /** The text shown if there are no incoming references in the inspector */
  'incoming-references-pane.no-references': 'Ingen indgående referencer fundet.',
  /** The text shown if there are no incoming references for a type */
  'incoming-references-pane.no-references-found': 'Ingen referencer af denne type fundet.',
  /** The text shown if there is no schema type found for a document in the incoming references pane */
  'incoming-references-pane.schema-type-not-found': 'Skematypen {{type}} blev ikke fundet',

  /** The loading messaging for when the tooltip is still loading permission info */
  'insufficient-permissions-message-tooltip.loading-text': 'Indlæser…',

  /** --- Menu items --- */
  /** The menu item group title to use for the Action menu items */
  'menu-item-groups.actions-group': 'Handlinger',
  /** The menu item group title to use for the Layout menu items */
  'menu-item-groups.layout-group': 'Layout',
  /** The menu item group title to use for the Sort menu items */
  'menu-item-groups.sorting-group': 'Sortering',

  /** The menu item title to use the compact view */
  'menu-items.layout.compact-view': 'Kompakt visning',
  /** The menu item title to use the detailed view */
  'menu-items.layout.detailed-view': 'Detaljeret visning',
  /** The menu item title that restores the structure-configured default layout */
  'menu-items.layout.restore-default': 'Standardvisning',
  /** Tooltip shown when the restore-default layout item is disabled (default already in use) */
  'menu-items.layout.restore-default.disabled-reason': 'Bruger allerede standardvisningen',
  /** The menu item title to Sort by Created */
  'menu-items.sort-by.created': 'Sorter efter Oprettet',
  /** The menu item title to Sort by Last Edited */
  'menu-items.sort-by.last-edited': 'Sorter efter Sidst redigeret',
  /** The menu item title that restores the structure-configured default sort order */
  'menu-items.sort-by.restore-default': 'Standardsortering',
  /** Tooltip shown when the restore-default sort item is disabled (default already in use) */
  'menu-items.sort-by.restore-default.disabled-reason':
    'Bruger allerede standardsorteringsrækkefølgen',

  /** The link text of the no document type screen that appears directly below the subtitle */
  'no-document-types-screen.link-text': 'Lær hvordan du tilføjer en dokumenttype →',
  /** The subtitle of the no document type screen that appears directly below the title */
  'no-document-types-screen.subtitle': 'Definer venligst mindst én dokumenttype i dit skema.',
  /** The title of the no document type screen */
  'no-document-types-screen.title': 'Ingen dokumenttyper',

  /** Text shown on back button visible on smaller breakpoints */
  'pane-header.back-button.text': 'Tilbage',
  /** tooltip text (via `title` attribute) for the menu button */
  'pane-header.context-menu-button.tooltip': 'Vis menu',
  /** Appears in a document list pane header if there are more than one option for create. This is the label for that menu */
  'pane-header.create-menu.label': 'Opret',
  /** Tooltip displayed on the create new button in document lists */
  'pane-header.create-new-button.tooltip': 'Opret nyt dokument',
  /** The `aria-label` for the disabled button in the pane header if create permissions are granted */
  'pane-header.disabled-created-button.aria-label': 'Utilstrækkelige tilladelser',

  /** The text shown in the tooltip of pane item previews of documents if there are unpublished edits */
  'pane-item.draft-status.has-draft.tooltip': 'Redigeret <RelativeTime/>',
  /** The text shown in the tooltip of pane item previews of documents if there are no unpublished edits */
  'pane-item.draft-status.no-draft.tooltip': 'Ingen upublicerede redigeringer',
  /** The subtitle tor pane item previews if there isn't a matching schema type found */
  'pane-item.missing-schema-type.subtitle': 'Dokument: <Code>{{documentId}}</Code>',
  /** The title tor pane item previews if there isn't a matching schema type found */
  'pane-item.missing-schema-type.title':
    'Intet skema fundet for typen <Code>{{documentType}}</Code>',
  /** The text shown in the tooltip of pane item previews of documents if there are unpublished edits */
  'pane-item.published-status.has-published.tooltip': 'Offentliggjort <RelativeTime/>',
  /** The text shown in the tooltip of pane item previews of documents if there are no unpublished edits */
  'pane-item.published-status.no-published.tooltip': 'Ingen upublicerede redigeringer',

  /** The text used in the document header title if there is an error */
  'panes.document-header-title.error.text': 'Fejl: {{error}}',
  /** The text used in the document header title if creating a new item */
  'panes.document-header-title.new.text': 'Ny {{schemaType}}',
  /** The text used in the document header title if no other title can be determined */
  'panes.document-header-title.untitled.text': 'Uden titel',
  /** The help text saying that we have given up on automatic retry */
  'panes.document-list-pane.error.max-retries-attempted': undefined, // 'Not automatically retrying after {{count}} unsuccessful attempts.'
  /** The help text saying that we'll retry fetching the document list */
  'panes.document-list-pane.error.retrying': 'Prøver igen…',
  /** The error text on the document list pane */
  'panes.document-list-pane.error.text': 'Fejl: <Code>{{error}}</Code>',
  /** The error text on the document list pane */
  'panes.document-list-pane.error.text.dev': 'Fejl: <Code>{{error}}</Code>',
  /** The error text on the document list pane if the browser appears to be offlline */
  'panes.document-list-pane.error.text.offline': 'Internetforbindelsen ser ud til at være offline.',
  /** The error title on the document list pane */
  'panes.document-list-pane.error.title': 'Kunne ikke hente liste elementer',
  /** The help text saying that we'll retry fetching the document list */
  'panes.document-list-pane.error.will-retry-automatically_one': 'Prøver igen…',
  'panes.document-list-pane.error.will-retry-automatically_other': 'Prøver igen… (#{{count}}).',
  /** The text of the document list pane if more than a maximum number of documents are returned */
  'panes.document-list-pane.max-items.text': 'Viser maksimalt {{limit}} dokumenter',
  /** The text of the document list pane if no documents are found for a specified type */
  'panes.document-list-pane.no-documents-of-type.text': 'Ingen dokumenter af denne type',
  /** The text of the document list pane if no documents are found */
  'panes.document-list-pane.no-documents.text': 'Ingen resultater fundet',
  /** The text of the document list pane if no documents are found matching specified criteria */
  'panes.document-list-pane.no-matching-documents.text': 'Ingen matchende dokumenter',
  /** The search input for the search input on the document list pane */
  'panes.document-list-pane.reconnecting': 'Forsøger at forbinde…',
  /** The aria-label for the search input on the document list pane */
  'panes.document-list-pane.search-input.aria-label': 'Søg i liste',
  /** The search input for the search input on the document list pane */
  'panes.document-list-pane.search-input.placeholder': 'Søg i liste',
  /** The aria-label for the sort-order control shown beneath the document list search input */
  'panes.document-list-pane.search-ordering.aria-label': 'Skift rækkefølge for søgeresultater',
  /** The label for the sort-order control beneath the search input, summarising the applied ordering (e.g. "Sorted by relevance") */
  'panes.document-list-pane.search-ordering.label': 'Sorteret efter {{order}}',
  /** The label for the relevance (best match) option in the document list search sort-order control */
  'panes.document-list-pane.search-ordering.relevance': 'Relevans',
  /** The sort-order control summary shown when results are ranked by relevance */
  'panes.document-list-pane.search-ordering.summary-relevance': 'Sorteret efter relevans',
  /** The tooltip text shown when a sort menu item references fields not present in the current schema */
  'panes.document-list-pane.sort-order.disabled-reason':
    'Denne sorteringsmulighed bruger felter, der ikke er en del af denne dokumenttype',
  /** The summary title when displaying an error for a document operation result */
  'panes.document-operation-results.error.summary.title': 'Detaljer',
  /** The text when a generic operation failed (fallback, generally not shown)  */
  'panes.document-operation-results.operation-error': 'Der opstod en fejl under {{context}}',
  /** The text when a delete operation failed  */
  'panes.document-operation-results.operation-error_delete':
    'Der opstod en fejl under forsøget på at slette dette dokument. Dette betyder normalt, at der er andre dokumenter, der refererer til det.',
  /** The text when an unpublish operation failed  */
  'panes.document-operation-results.operation-error_unpublish':
    'Der opstod en fejl under forsøget på at afpublisere dette dokument. Dette betyder normalt, at der er andre dokumenter, der refererer til det.',
  /** The text when a generic operation succeeded (fallback, generally not shown)  */
  'panes.document-operation-results.operation-success':
    'Handlingen {{context}} på dokumentet blev udført med succes',
  /** The text when copy document ID operation succeeded */
  'panes.document-operation-results.operation-success_copy-id':
    'Dokument-ID kopieret til udklipsholder',
  /** The text when copy URL operation succeeded  */
  'panes.document-operation-results.operation-success_copy-url':
    'Dokumentets URL kopieret til udklipsholder',
  /**  */
  'panes.document-operation-results.operation-success_createVersion':
    '<Strong>{{title}}</Strong> blev tilføjet til udgivelsen',
  /** The text when a delete operation succeeded  */
  'panes.document-operation-results.operation-success_delete': 'Dokumentet blev slettet med succes',
  /** The text when a discard changes operation succeeded  */
  'panes.document-operation-results.operation-success_discardChanges':
    'Alle ændringer siden sidste offentliggørelse er nu forkastet. Det forkastede udkast kan stadig gendannes fra historikken',
  /** The text when a duplicate operation succeeded  */
  'panes.document-operation-results.operation-success_duplicate':
    'Dokumentet blev kopieret med succes',
  /** The text when a publish operation succeeded  */
  'panes.document-operation-results.operation-success_publish':
    '<Strong>{{title}}</Strong> blev offentliggjort',
  /** The text when a publish operation succeeded in an anonymous version */
  'panes.document-operation-results.operation-success_publishVersion': 'Versionen blev publiceret',
  /** The text when a restore operation succeeded  */
  'panes.document-operation-results.operation-success_restore':
    '<Strong>{{title}}</Strong> blev gendannet',
  /** The text when an unpublish operation succeeded  */
  'panes.document-operation-results.operation-success_unpublish':
    '<Strong>{{title}}</Strong> blev afpubliceret. Et udkast er blevet oprettet fra den seneste publicerede version.',
  /** The text when an unpublish operation succeeded for a document in a release */
  'panes.document-operation-results.operation-success_unpublishVersion':
    'Versionen vil blive afpubliceret, når udgivelsen bliver publiceret',
  /** The document title shown when document title is "undefined" in operation message */
  'panes.document-operation-results.operation-undefined-title': 'Uden titel',
  /** The loading message for the document not found pane */
  'panes.document-pane.document-not-found.loading': 'Indlæser dokument…',
  /** The text of the document not found pane if the schema is known */
  'panes.document-pane.document-not-found.text':
    'Dokumenttypen er ikke defineret, og et dokument med identifikatoren <Code>{{id}}</Code> kunne ikke findes.',
  /** The title of the document not found pane if the schema is known */
  'panes.document-pane.document-not-found.title': 'Dokumentet blev ikke fundet',
  /** The text of the document not found pane if the schema is not found */
  'panes.document-pane.document-unknown-type.text':
    'Dette dokument har skematypen <Code>{{documentType}}</Code>, som ikke er defineret som en type i det lokale content studio-skema.',
  /** The title of the document not found pane if the schema is not found or unknown */
  'panes.document-pane.document-unknown-type.title':
    'Ukendt dokumenttype: <Code>{{documentType}}</Code>',
  /** The title of the document not found pane if the schema is unknown */
  'panes.document-pane.document-unknown-type.without-schema.text':
    'Dette dokument eksisterer ikke, og der blev ikke angivet nogen skematype for det.',
  /** The loading message shown while the document targeted by the selected variant is resolving */
  'panes.document-pane.variant-target.loading': 'Indlæser dokument…',
  /** Default message shown while resolving the structure definition for an asynchronous node */
  'panes.resolving.default-message': 'Indlæser…',
  /** Message shown in place of the structure while a document opened from a link is being found in it */
  'panes.resolving.finding-document-message': 'Finder dokumentet i strukturen…',
  /** Message shown while resolving the structure definition for an asynchronous node and it is taking a while (more than 5s) */
  'panes.resolving.slow-resolve-message': 'Indlæser stadig…',
  /** The text to display when type is missing */
  'panes.unknown-pane-type.missing-type.text':
    'Strukturelement mangler den påkrævede <Code>type</Code> egenskab.',
  /** The title of the unknown pane */
  'panes.unknown-pane-type.title': 'Ukendt paneltype',
  /** The text to display when type is unknown */
  'panes.unknown-pane-type.unknown-type.text':
    'Strukturelement af typen <Code>{{type}}</Code> er ikke en kendt enhed.',

  /** The text for the "Open preview" action for a document */
  'production-preview.menu-item.title': 'Åbn forhåndsvisning',

  /** The text for the confirm button in the request permission dialog used in the permissions banner */
  'request-permission-dialog.confirm-button.text': 'Send anmodning',
  /** The description text for the request permission dialog used in the permissions banner */
  'request-permission-dialog.description.text':
    'Din anmodning vil blive sendt til projektadministratoren(-erne). Hvis du vil, kan du også inkludere en note',
  /** The header/title for the request permission dialog used in the permissions banner */
  'request-permission-dialog.header.text': 'Bed om redigeringsadgang',
  /** The text describing the note input for the request permission dialog used in the permissions banner */
  'request-permission-dialog.note-input.description.text': 'Hvis du vil, kan du tilføje en note',
  /** The placeholder for the note input in the request permission dialog used in the permissions banner */
  'request-permission-dialog.note-input.placeholder.text': 'Tilføj note...',
  /** The error/warning text in the request permission dialog when the user's request has been declined */
  'request-permission-dialog.warning.denied.text':
    'Din anmodning om adgang til dette projekt er blevet afvist.',
  /** The error/warning text in the request permission dialog when the user's request has been denied due to too many outstanding requests */
  'request-permission-dialog.warning.limit-reached.text':
    'Du har nået grænsen for rolleanmodninger på tværs af alle projekter. Vent venligst før du sender flere anmodninger eller kontakt en administrator for hjælp.',

  /** Label for button when status is saved */
  'status-bar.document-status-pulse.status.saved.text': 'Gemt',
  /** Label for button when status is syncing */
  'status-bar.document-status-pulse.status.syncing.text': 'Gemmer...',
  /** Accessibility label indicating when the document was last published, in relative time, eg "3 weeks ago" */
  'status-bar.publish-status-button.last-published-time.aria-label':
    'Sidst publiceret {{relativeTime}}',
  /** Text for tooltip showing explanation of timestamp/relative time, eg "Last published <RelativeTime/>" */
  'status-bar.publish-status-button.last-published-time.tooltip':
    'Sidst publiceret <RelativeTime/>',
  /** Accessibility label indicating when the document was last updated, in relative time, eg "2 hours ago" */
  'status-bar.publish-status-button.last-updated-time.aria-label':
    'Sidst opdateret {{relativeTime}}',
  /** Text for tooltip showing explanation of timestamp/relative time, eg "Last updated <RelativeTime/>" */
  'status-bar.publish-status-button.last-updated-time.tooltip': 'Sidst opdateret <RelativeTime/>',
  /** Aria label for the button */
  'status-bar.review-changes-button.aria-label': 'Gennemgå ændringer',
  /** Label for button when status is saved */
  'status-bar.review-changes-button.status.saved.text': 'Gemt!',
  /** Label for button when status is syncing */
  'status-bar.review-changes-button.status.syncing.text': 'Gemmer...',
  /** Text for the secondary text for tooltip for the button */
  'status-bar.review-changes-button.tooltip.changes-saved': 'Ændringer gemt',
  /** Primary text for tooltip for the button */
  'status-bar.review-changes-button.tooltip.text': 'Gennemgå ændringer',

  /** The text that appears in side the documentation link */
  'structure-error.docs-link.text': 'Se dokumentation',
  /** Labels the error message or error stack of the structure error screen */
  'structure-error.error.label': 'Fejl',
  /** The header that appears at the top of the error screen */
  'structure-error.header.text': 'Stødte på en fejl under læsning af strukturen',
  /** The text in the reload button to retry rendering the structure */
  'structure-error.reload-button.text': 'Genindlæs',
  /** Labels the structure path of the structure error screen */
  'structure-error.structure-path.label': 'Struktur sti',

  /** The aria label for the menu button in the timeline item */
  'timeline-item.menu-button.aria-label': 'Åbn handlingsmenu',
  /** The text for the tooltip in menu button the timeline item */
  'timeline-item.menu-button.tooltip': 'Handlinger',
  /** The text for the collapse action in the timeline item menu */
  'timeline-item.menu.action-collapse': 'Kollaps',
  /** The text for the expand action in the timeline item menu */
  'timeline-item.menu.action-expand': 'Udvid',
  /** The text for the published event menu tooltip when the release is not found */
  'timeline-item.not-found-release.tooltip': 'Udgivelse med id "{{releaseId}}" ikke fundet',

  /** The text for the "Inline changes" action, which is used to toggle the visibility of content diffs inside inputs */
  'toggle-inline-changes.menu-item.title': 'Indlejrede ændringer',
})
