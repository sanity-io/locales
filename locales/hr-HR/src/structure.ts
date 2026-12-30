import {removeUndefinedLocaleResources} from 'sanity'

export default removeUndefinedLocaleResources({
  /** Label for the "Copy document ID" menu item */
  'action.copy-document-id.label': 'Kopiraj ID dokumenta',
  /** Tooltip for the copy actions dropdown button in the document panel header */
  'action.copy-document-url.label': 'Kopiraj URL dokumenta',
  /** Label for the "Copy document URL" menu item */
  'action.copy-link-to-document.label': 'Kopiraj URL dokumenta',
  /** Tooltip when action button is disabled because the operation is not ready   */
  'action.delete.disabled.not-ready': 'Operacija nije spremna',
  /** Tooltip when action button is disabled because the document does not exist */
  'action.delete.disabled.nothing-to-delete': 'Ovaj dokument ne postoji',
  /** Tooltip when action button is disabled because the document exists in scheduled releases */
  'action.delete.disabled.scheduled-release':
    'Ovaj dokument se ne može obrisati jer postoji unutar zakazanih objava',
  /** Tooltip when action button is disabled because the selected release or variant does not contain this document */
  'action.delete.disabled.target-not-found':
    'Odabrano izdanje ili varijanta ne sadrži ovaj dokument',
  /** Label for the "Delete" document action button */
  'action.delete.label': 'Izbriši',
  /** Label for the "Delete" document action while the document is being deleted */
  'action.delete.running.label': 'Brisanje…',
  /** Tooltip when action is disabled because the document is linked to Canvas */
  'action.disabled-by-canvas.tooltip':
    'Neke akcije nad dokumentom su onemogućene za dokumente povezane s Canvasom',
  /** Message prompting the user to confirm discarding changes */
  'action.discard-changes.confirm-dialog.confirm-discard-changes':
    'Jeste li sigurni da želite odbaciti sve promjene od posljednjeg objavljivanja?',
  /** Message prompting the user to confirm discarding changes */
  'action.discard-changes.confirm-dialog.confirm-discard-changes-draft':
    'Jeste li sigurni da želite odbaciti sve promjene i izbrisati ovaj nacrt dokumenta?',
  /**Header for the confirm discard dialog */
  'action.discard-changes.confirm-dialog.header.text': 'Odbaciti promjene?',
  /** Tooltip when action is disabled because the document has no unpublished changes */
  'action.discard-changes.disabled.no-change': 'Ovaj dokument nema neobjavljenih promjena',
  /** Tooltip when action is disabled because the document is not published */
  'action.discard-changes.disabled.not-published': 'Ovaj dokument nije objavljen',
  /** Tooltip when action button is disabled because the operation is not ready   */
  'action.discard-changes.disabled.not-ready': 'Operacija nije spremna',
  /** Tooltip when action is disabled because the selected release or variant does not contain this document */
  'action.discard-changes.disabled.target-not-found':
    'Odabrano izdanje ili varijanta ne sadrži ovaj dokument',
  /** Label for the "Discard changes" document action */
  'action.discard-changes.label': 'Odbaci promjene',
  /** Tooltip when action is disabled because the operation is not ready   */
  'action.duplicate.disabled.not-ready': 'Operacija nije spremna',
  /** Tooltip when action is disabled because the document doesn't exist */
  'action.duplicate.disabled.nothing-to-duplicate':
    'Ovaj dokument još ne postoji pa se nema što duplicirati',
  /** Tooltip when action is disabled because the selected release or variant does not contain this document */
  'action.duplicate.disabled.target-not-found':
    'Odabrano izdanje ili varijanta ne sadrži ovaj dokument',
  /** Label for the "Duplicate" document action */
  'action.duplicate.label': 'Dupliciraj',
  /** Label for the "Duplicate" document action while the document is being duplicated */
  'action.duplicate.running.label': 'Dupliciranje…',
  /** Tooltip when publish button is disabled because the document is already published, and published time is unavailable.*/
  'action.publish.already-published.no-time-ago.tooltip': 'Već objavljeno',
  /** Tooltip when publish button is disabled because the document is already published.*/
  'action.publish.already-published.tooltip': 'Objavljeno prije {{timeSincePublished}}',
  /** Tooltip when action is disabled because the version is published as part of its release */
  'action.publish.disabled.not-publishable': 'Ova verzija je objavljena kao dio svog izdanja',
  /** Tooltip when action is disabled because the studio is not ready.*/
  'action.publish.disabled.not-ready': 'Operacija nije spremna',
  /** Tooltip when action is disabled because the selected release or variant does not contain this document */
  'action.publish.disabled.target-not-found':
    'Odabrano izdanje ili varijanta ne sadrži ovaj dokument',
  /** Label for action when there are pending changes.*/
  'action.publish.draft.label': 'Objavi',
  /** Label for the "Publish" document action */
  'action.publish.label': 'Objavi',
  /** Label for the "Publish" document action when the document has live edit enabled.*/
  'action.publish.live-edit.label': 'Objavi',
  /** Fallback tooltip for the "Publish" document action when publish is invoked for a document with live edit enabled.*/
  'action.publish.live-edit.publish-disabled':
    'Ne može se objaviti jer je za ovu vrstu dokumenta omogućen Live Edit',
  /** Tooltip for the "Publish" document action when the document has live edit enabled.*/
  'action.publish.live-edit.tooltip':
    'Za ovu vrstu sadržaja omogućen je Live Edit i objavljivanje se automatski događa dok vršite promjene',
  /** Tooltip when publish button is disabled because there are no changes.*/
  'action.publish.no-changes.tooltip': 'Nema neobjavljenih promjena',
  /** Label for the "Publish" document action when there are no changes.*/
  'action.publish.published.label': 'Objavljeno',
  /** Label for the "Publish" document action while publish is being executed.*/
  'action.publish.running.label': 'Objavljivanje…',
  /** Label for the "Publish" document action while publish is being executed.*/
  'action.publish.validation-in-progress.label': 'Validacija dokumenta u tijeku…',
  /** Toast description when trying to publish with validation errors */
  'action.publish.validation-issues-toast.description':
    'Molimo ispravite greške u validaciji prije objavljivanja',
  /** Toast title when trying to publish with validation errors */
  'action.publish.validation-issues-toast.title': 'Greške u validaciji',
  /** Tooltip when the "Publish" document action is disabled due to validation issues */
  'action.publish.validation-issues.tooltip':
    'Postoje greške u validaciji koje treba ispraviti prije nego što se ovaj dokument može objaviti',
  /** Tooltip when publish button is waiting for validation and async tasks to complete.*/
  'action.publish.waiting': 'Čekanje da se zadaci završe prije objavljivanja',
  /** Message prompting the user to confirm that they want to restore to an earlier revision*/
  'action.restore.confirm.message':
    'Jeste li sigurni da želite vratiti ovaj dokument na raniju verziju?',
  /** Fallback tooltip for when user is looking at the initial revision */
  'action.restore.disabled.cannot-restore-initial': 'Ne možete vratiti na inicijalnu verziju',
  /** Label for the "Restore" document action */
  'action.restore.label': 'Vrati',
  /** Default tooltip for the action */
  'action.restore.tooltip': 'Vrati na ovu verziju',
  /** Tooltip when action is disabled because the version is already marked for unpublishing */
  'action.unpublish.disabled.already-unpublished':
    'Ovaj dokument je već postavljen za poništavanje objave',
  /** Tooltip when action is disabled because the document is not already published */
  'action.unpublish.disabled.not-published': 'Ovaj dokument nije objavljen',
  /** Tooltip when action is disabled because the operation is not ready   */
  'action.unpublish.disabled.not-ready': 'Operacija nije spremna',
  /** Tooltip when action is disabled because the selected release or variant does not contain this document */
  'action.unpublish.disabled.target-not-found':
    'Odabrano izdanje ili varijanta ne sadrži ovaj dokument',
  /** Label for the "Unpublish" document action */
  'action.unpublish.label': 'Poništi objavu',
  /** Fallback tooltip for the Unpublish document action when publish is invoked for a document with live edit enabled.*/
  'action.unpublish.live-edit.disabled':
    'Ovaj dokument ima omogućen Live Edit i ne može biti poništena objava',

  /** Description for the archived release banner, rendered when viewing the history of a version document from the publihed view */
  'banners.archived-release.description':
    'Pregledavate dokument samo za čitanje koji je arhiviran kao dio <VersionBadge> izdanja</VersionBadge>. Ne može se uređivati',
  /** Description for the archived scheduled draft banner, rendered when viewing the history of a cardinality one release document */
  'banners.archived-scheduled-draft.description': 'Ovaj zakazani nacrt je arhiviran',
  /** The explanation displayed when a user attempts to create a new draft document, but the draft model is not switched on */
  'banners.choose-new-document-destination.cannot-create-draft-document':
    'Nije moguće stvoriti dokument nacrta.',
  /** The explanation displayed when a user attempts to create a new published document, but the schema type doesn't support live-editing */
  'banners.choose-new-document-destination.cannot-create-published-document':
    'Nije moguće stvoriti objavljeni dokument.',
  /** The prompt displayed when a user must select a different perspective in order to create a document */
  'banners.choose-new-document-destination.choose-destination':
    'Odaberite odredište za ovaj dokument:',
  /** The explanation displayed when a user attempts to create a new document in a release, but the selected release is inactive */
  'banners.choose-new-document-destination.release-inactive':
    '<VersionBadge>{{title}}</VersionBadge> izdanje nije aktivno.',
  /** The text for the restore button on the deleted document banner */
  'banners.deleted-document-banner.restore-button.text': 'Vrati najnoviju verziju',
  /** The text content for the deleted document banner */
  'banners.deleted-document-banner.text': 'Ovaj dokument je izbrisan.',
  /** The text content for the deprecated document type banner */
  'banners.deprecated-document-type-banner.text': 'Ovaj tip dokumenta je zastario.',
  /** The text for publish action for discarding the version */
  'banners.live-edit-draft-banner.discard.tooltip': 'Odbaci skicu',
  /** The text for publish action for the draft banner */
  'banners.live-edit-draft-banner.publish.tooltip': 'Objavi za nastavak uređivanja',
  /** The text content for the live edit document when it's a draft */
  'banners.live-edit-draft-banner.text':
    'Tip <strong>{{schemaType}}</strong> ima omogućeno <code>liveEdit</code>, ali postoji skica ovog dokumenta. Objavite ili odbacite skicu kako biste nastavili s uređivanjem uživo.',
  /** The label for the "compare draft" action */
  'banners.obsolete-draft.actions.compare-draft.text': 'Usporedi nacrt',
  /** Tooltip when compare draft is disabled because the published document does not exist */
  'banners.obsolete-draft.actions.compare-draft.tooltip':
    'Objavljeni dokument ne postoji, stoga se ova radna verzija ne može usporediti.',
  /** The label for the "discard draft" action */
  'banners.obsolete-draft.actions.discard-draft.text': 'Odbaci nacrt',
  /** The label for the "publish draft" action */
  'banners.obsolete-draft.actions.publish-draft.text': 'Objavi nacrt',
  /** The warning displayed when editing a document that has an obsolete draft because the draft model is not switched on */
  'banners.obsolete-draft.draft-model-inactive.text':
    'Radni prostor nema omogućene nacrte, ali postoji nacrt verzija ovog dokumenta.',
  /** The text content for the paused scheduled draft banner */
  'banners.paused-scheduled-draft.text':
    'Raspored je pauziran tijekom uređivanja. Pritisnite Raspored za reaktivaciju ili odaberite novi datum.',
  /** The text for the permission check banner if the user only has multiple roles, but they do not allow publishing this document */
  'banners.permission-check-banner.missing-permission_create_few': undefined, // 'Your roles <Roles/> do not have permission to publish this document.'
  /** The text for the permission check banner if the user only has one role, and it does not allow publishing this document */
  'banners.permission-check-banner.missing-permission_create_one':
    'Vaša uloga <Roles/> nema dozvolu za kreiranje ovog dokumenta.',
  /** The text for the permission check banner if the user only has multiple roles, but they do not allow publishing this document */
  'banners.permission-check-banner.missing-permission_create_other':
    'Vaše uloge <Roles/> nemaju dozvolu za kreiranje ovog dokumenta.',
  /** The text for the permission check banner if the user only has multiple roles, but they do not allow editing this document */
  'banners.permission-check-banner.missing-permission_update_few': undefined, // 'Your roles <Roles/> do not have permission to edit this document.'
  /** The text for the permission check banner if the user only has one role, and it does not allow editing this document */
  'banners.permission-check-banner.missing-permission_update_one':
    'Vaša uloga <Roles/> nema dozvolu za ažuriranje ovog dokumenta.',
  /** The text for the permission check banner if the user only has multiple roles, but they do not allow editing this document */
  'banners.permission-check-banner.missing-permission_update_other':
    'Vaše uloge <Roles/> nemaju dozvolu za ažuriranje ovog dokumenta.',
  /** The pending text for the request permission button that appears for viewer roles */
  'banners.permission-check-banner.request-permission-button.sent': 'Zahtjev za uređivanje poslan',
  /** The text for the request permission button that appears for viewer roles */
  'banners.permission-check-banner.request-permission-button.text': 'Zatraži pravo na uređivanje',
  /** Description for the archived release banner, rendered when viewing the history of a version document from the published view */
  'banners.published-release.description':
    'Pregledavate dokument samo za čitanje koji je objavljen kao dio <VersionBadge> izdanja</VersionBadge>. Ne može se uređivati',
  /** Action that switches from the published perspective to drafts */
  'banners.published.see-draft.action': 'Prikaži skicu',
  /** Banner shown for non-live-edit documents with a published sibling in the published perspective */
  'banners.published.see-draft.text':
    'Ovo je objavljeni dokument. Prijeđite na skice da biste ga uredili.',
  /** The text for the reload button */
  'banners.reference-changed-banner.reason-changed.reload-button.text': 'Ponovno učitaj referencu',
  /** The text for the reference change banner if the reason is that the reference has been changed */
  'banners.reference-changed-banner.reason-changed.text':
    'Ova referenca se promijenila otkako ste je otvorili.',
  /** The text for the close button */
  'banners.reference-changed-banner.reason-removed.close-button.text': 'Zatvori referencu',
  /** The text for the reference change banner if the reason is that the reference has been deleted */
  'banners.reference-changed-banner.reason-removed.text':
    'Ova referenca je uklonjena otkako ste je otvorili.',
  /** The text that appears for the action button to add the current document to the global bundle, this happens when user is viewing an anonymous bundle */
  'banners.release.action.add-to-bundle': 'Dodaj u paket',
  /** The text that appears for the action button to add the current document to the global release */
  'banners.release.action.add-to-release': 'Dodaj u izdanje',
  /** The text that appears for the action button to add the current document to the global release */
  'banners.release.action.open-to-edit': 'Otvori izdanje za uređivanje',
  /** Toast description in case an error occurs when adding a document to a release  */
  'banners.release.error.description':
    'Došlo je do pogreške prilikom dodavanja dokumenta u izdanje: {{message}}',
  /** Toast title in case an error occurs when adding a document to a release  */
  'banners.release.error.title': 'Pogreška pri dodavanju dokumenta u izdanje',
  /** The kind of an agent bundle, before its chip in the not-in-release banner */
  'banners.release.lead.bundle': 'paket',
  /**
   * The word before a release's chip in the release banners ("the release [Winter sale]"). The chip renders it on one line
   * with the name, so the sentences leave it out.
   */
  'banners.release.lead.release': 'release',
  /** The text for the banner that appears when a document only has versions but is in a draft or published pinned release */
  'banners.release.navigate-to-edit-description': 'Dokument postoji samo u',
  /** The text for the banner that appears when a document only has versions but is in a draft or published pinned release */
  'banners.release.navigate-to-edit-description-end_few': undefined, // 'releases'
  /** The text for the banner that appears when a document only has versions but is in a draft or published pinned release */
  'banners.release.navigate-to-edit-description-end_one': 'izdanju',
  /** The text for the banner that appears when a document only has versions but is in a draft or published pinned release */
  'banners.release.navigate-to-edit-description-end_other': 'izdanjima',
  /** The text for the banner that appears when there are multiple versions but no drafts or published, more than one extra releases */
  'banners.release.navigate-to-edit-description-multiple_few': undefined, // 'This document is part of the <VersionBadge/> release and {{count}} more releases'
  /** The text for the banner that appears when there are multiple versions but no drafts or published, only one extra releases */
  'banners.release.navigate-to-edit-description-multiple_one':
    'Ovaj dokument je dio <VersionBadge/> izdanja i još {{count}} izdanja.',
  /** The text for the banner that appears when there are multiple versions but no drafts or published, more than one extra releases */
  'banners.release.navigate-to-edit-description-multiple_other':
    'Ovaj dokument je dio <VersionBadge/> izdanja i još {{count}} izdanja',
  /** The text for the banner that appears when a document is not part of any release
   * @deprecated – no longer in use
   * */
  'banners.release.navigate-to-edit-description-none': 'Ovaj dokument nije dio nijednog izdanja',
  /** The text for the banner that appears when a document only has one version but is in a draft or published pinned release */
  'banners.release.navigate-to-edit-description-single':
    'Ovaj dokument je dio <VersionBadge/> izdanja',
  /** The text for the banner that appears when a document is not in the current global release */
  'banners.release.not-in-release': 'Nije u <Label>{{title}}</Label> izdanju.',
  /** The not-in-release banner with Variants on, for a scheduled release: it can't take new documents, so there is no "yet" */
  'banners.release.not-in-release-scheduled':
    'Ovaj dokument nije u: <VersionBadge>{{title}}</VersionBadge>.',
  /** The not-in-release banner with Variants on: the chip carries the kind ("release") before the name */
  'banners.release.not-in-release-yet':
    'Ovaj dokument još nije u: <VersionBadge>{{title}}</VersionBadge>.',
  /** Description of toast that will appear in case of latency between the user adding a document to a release and the UI reflecting it */
  'banners.release.waiting.description':
    'Molimo pričekajte dok se dokument ne doda u izdanje. Ne bi trebalo trajati duže od nekoliko sekundi.',
  /** Title of toast that will appear in case of latency between the user adding a document to a release and the UI reflecting it */
  'banners.release.waiting.title': 'Dodavanje dokumenta u izdanje…',
  /** The text for the revision not found banner */
  'banners.revision-not-found.description':
    'Nismo mogli pronaći odabranu reviziju dokumenta, molimo odaberite drugi unos iz povijesne liste.',
  /** The text content for the scheduled draft override banner */
  'banners.scheduled-draft-override-banner.text':
    'Postoji zakazani nacrt za ovaj dokument. Ako sada objavite promjene, one će biti prebrisane kada se raspored izvrši.',
  /** The text content for the unpublished document banner when is part of a release */
  'banners.unpublished-release-banner.text':
    'Ovaj dokument će biti nepublikovan kao dio <VersionBadge>{{title}}</VersionBadge> izdanja',
  /** The text content for the unpublished document banner letting the user know that the current published version is being shown */
  'banners.unpublished-release-banner.text-with-published':
    'Prikazuje se trenutna <strong>objavljena</strong> verzija:',
  /** The text that appears for the action button to add the current document to the selected variant */
  'banners.variant.action.add-to-variant': 'Stvori varijantu',
  /** The action on the variant-not-found banner: clears the selected variant, back to the Default content */
  'banners.variant.action.back-to-default': 'Natrag na zadano',
  /**
   * The variant banner's action while the document inventory is open: a link at the end of the
   * banner's sentence that opens the inventory's Create variant form, filled in for the variant
   */
  'banners.variant.action.create-in-document-inventory': 'Izradite ga u inventaru dokumenata.',
  /** The action on the banner of a scheduled (locked) release: opens the release in the Releases tool */
  'banners.variant.action.open-release': 'Otvori izdanje',
  /** The action on the Published banner when the selected variant has a draft: switches to Drafts, keeping the variant */
  'banners.variant.action.switch-to-drafts': 'Prijeđi na skice',
  /**
   * The text for the banner that appears when the selected variant matches no variant definition
   * @deprecated no longer in use
   */
  'banners.variant.definition-not-found':
    'Odabrana varijanta <VariantName>{{name}}</VariantName> nije pronađena.',
  /** The text for the banner that appears when the selected variant matches no variant definition (it was deleted, or the URL names one that never existed) */
  'banners.variant.definition-not-found-unknown': 'Odabrana varijanta više ne postoji.',
  /** Toast description in case an error occurs when adding a document to a variant */
  'banners.variant.error.description':
    'Došlo je do pogreške pri dodavanju dokumenta u varijantu: {{message}}',
  /** Toast title in case an error occurs when adding a document to a variant */
  'banners.variant.error.title': 'Pogreška pri dodavanju dokumenta u varijantu',
  /**
   * Added after the variant banner's sentence while the Create variant form in the document
   * inventory is open for the variant: the banner drops its own Create action and points to the
   * form instead
   */
  'banners.variant.finish-in-document-inventory': 'Dovršite izradu u inventaru dokumenata.',
  /** The word before a variant's chip in the variant banners ("the variant [Alpha]"), kept on one line with the chip */
  'banners.variant.lead.variant': 'varijanta',
  /**
   * The text for the banner that appears when a document is not in the selected variant
   * @deprecated no longer in use. Kept with its original tags: published translations still carry
   * them, so reusing the key with other tags would break those locales.
   */
  'banners.variant.not-in-variant':
    'Ne postoji <PerspectiveTitle>{{perspectiveTitle}}</PerspectiveTitle> dokument varijante za <VariantBadge>{{variantTitle}}</VariantBadge>.',
  /**
   * The text for the banner that appears in Drafts when the document has no draft for the selected variant.
   * `VariantBadge` renders the word "variant" and the variant's chip.
   */
  'banners.variant.not-in-variant-drafts':
    'Ovaj dokument još nema skicu za: <VariantBadge>{{variantTitle}}</VariantBadge>. Izradite je da biste počeli uređivati.',
  /** The variant banner in a scheduled release, which is locked. `ReleaseBadge` renders the word "release" and the release's chip */
  'banners.variant.not-in-variant-locked-release':
    'Zakazano: <ReleaseBadge>{{releaseTitle}}</ReleaseBadge> je zaključano. Otkažite zakazivanje da biste dodali verziju za: <VariantBadge>{{variantTitle}}</VariantBadge>.',
  /** The variant banner in Published, for a document without Drafts (live edit, or drafts off): the variant is created in place */
  'banners.variant.not-in-variant-published':
    'Ovaj dokument još nema objavljenu verziju za: <VariantBadge>{{variantTitle}}</VariantBadge>. Izradite je da biste počeli uređivati.',
  /** The variant banner in Published when the variant has no draft either: the action creates the draft and switches to Drafts */
  'banners.variant.not-in-variant-published-create-in-drafts':
    'Ovaj dokument još nema objavljenu verziju za: <VariantBadge>{{variantTitle}}</VariantBadge>. Izradite je u: <DraftsBadge>{{draftsTitle}}</DraftsBadge> da biste počeli uređivati.',
  /** The variant banner in Published when the variant has a draft: the action switches to Drafts */
  'banners.variant.not-in-variant-published-switch-to-drafts':
    'Ovaj dokument još nema objavljenu verziju za: <VariantBadge>{{variantTitle}}</VariantBadge>. Njegova skica je u: <DraftsBadge>{{draftsTitle}}</DraftsBadge>.',
  /** The variant banner in an open release (at a time, not yet scheduled) when the document has no version for the variant in it */
  'banners.variant.not-in-variant-release':
    'Ovaj dokument još nema verziju za: <VariantBadge>{{variantTitle}}</VariantBadge> u: <ReleaseBadge>{{releaseTitle}}</ReleaseBadge>. Izradite je da biste počeli uređivati.',
  /** The variant banner in an ASAP release */
  'banners.variant.not-in-variant-release-asap':
    'Ovaj dokument još nema verziju za: <VariantBadge>{{variantTitle}}</VariantBadge> u ASAP izdanju <ReleaseBadge>{{releaseTitle}}</ReleaseBadge>. Izradite je da biste počeli uređivati.',
  /** The variant banner in an undecided release */
  'banners.variant.not-in-variant-release-undecided':
    'Ovaj dokument još nema verziju za: <VariantBadge>{{variantTitle}}</VariantBadge> u neodlučenom izdanju <ReleaseBadge>{{releaseTitle}}</ReleaseBadge>. Izradite je da biste počeli uređivati.',
  /**
   * The variant banner's sentence in Drafts without its instruction, followed by the link into the
   * document inventory while the inventory is open
   */
  'banners.variant.statement.no-draft':
    'Ovaj dokument još nema skicu za: <VariantBadge>{{variantTitle}}</VariantBadge>.',
  /** The variant banner's sentence in Published without its instruction, followed by the link into the document inventory */
  'banners.variant.statement.no-published-version':
    'Ovaj dokument još nema objavljenu verziju za: <VariantBadge>{{variantTitle}}</VariantBadge>.',
  /** The variant banner's sentence in an open release without its instruction, followed by the link into the document inventory */
  'banners.variant.statement.no-release-version':
    'Ovaj dokument još nema verziju za: <VariantBadge>{{variantTitle}}</VariantBadge> u: <ReleaseBadge>{{releaseTitle}}</ReleaseBadge>.',
  /** The variant banner's sentence in an ASAP release without its instruction, followed by the link into the document inventory */
  'banners.variant.statement.no-release-version-asap':
    'Ovaj dokument još nema verziju za: <VariantBadge>{{variantTitle}}</VariantBadge> u ASAP izdanju <ReleaseBadge>{{releaseTitle}}</ReleaseBadge>.',
  /** The variant banner's sentence in an undecided release without its instruction, followed by the link into the document inventory */
  'banners.variant.statement.no-release-version-undecided':
    'Ovaj dokument još nema verziju za <VariantBadge>{{variantTitle}}</VariantBadge> u neodlučenom <ReleaseBadge>{{releaseTitle}}</ReleaseBadge>.',
  /** Description of toast that will appear while the document is added to the variant */
  'banners.variant.waiting.description':
    'Molimo pričekajte dok se dokument dodaje u varijantu. To ne bi trebalo trajati dulje od nekoliko sekundi.',
  /** Title of toast that will appear while the document is added to the variant */
  'banners.variant.waiting.title': 'Dodavanje dokumenta u varijantu…',

  /** Browser/tab title when creating a new document of a given type */
  'browser-document-title.new-document': 'Novi {{schemaType}}',
  /** Browser/tab title when editing a document where the title cannot be resolved from preview configuration */
  'browser-document-title.untitled-document': 'Bez naslova',

  /** The action menu button aria-label */
  'buttons.action-menu-button.aria-label': 'Otvori akcije dokumenta',
  /** The action menu button tooltip */
  'buttons.action-menu-button.tooltip': 'Akcije dokumenta',
  /** The aria-label for the collapse pane button on the document panel header */
  'buttons.focus-pane-button.aria-label.collapse':
    'Izađite iz fokusnog načina (prikažite navigaciju)',
  /** The aria-label for the focus pane button on the document panel header */
  'buttons.focus-pane-button.aria-label.focus': 'Uđite u fokusni način (sakrijte navigaciju)',
  /** The tooltip for the collapse pane button on the document panel header */
  'buttons.focus-pane-button.tooltip.collapse': 'Izađite iz fokusnog načina',
  /** The tooltip for the focus pane button on the document panel header */
  'buttons.focus-pane-button.tooltip.focus': 'Uđite u fokusni način',
  /** The aria-label for the split pane button on the document panel header */
  'buttons.split-pane-button.aria-label': 'Podijeli ploču desno',
  /** The tool tip for the split pane button on the document panel header */
  'buttons.split-pane-button.tooltip': 'Podijeli ploču desno',
  /** The title for the close button on the split pane on the document panel header */
  'buttons.split-pane-close-button.title': 'Zatvori podijeljenu ploču',
  /** The title for the close group button on the split pane on the document panel header */
  'buttons.split-pane-close-group-button.title': 'Zatvori grupu ploča',

  /** The text for the canvas linked banner action button */
  'canvas.banner.edit-in-canvas-action': 'Uredi u Canvasu',
  /** The text for the canvas linked banner when the document in editable mode*/
  'canvas.banner.editable.linked-text': 'Ovaj dokument se može uređivati u Canvasu.',
  /** The description for the canvas linked banner popover in editable mode*/
  'canvas.banner.editable.popover-description':
    'Canvas vam omogućuje slobodno pisanje, a zatim ažuriranje sadržaja u Studiju bez ručnog kopiranja polje po polje.',
  /** The heading for the canvas linked banner popover in editable mode*/
  'canvas.banner.editable.popover-heading': 'Pisanje slobodnim stilom',
  /** The text for the canvas linked banner when the document is a draft */
  'canvas.banner.linked-text.draft': 'Ovaj nacrt dokumenta je povezan s Canvasom',
  /** The text for the canvas linked banner when the document is a live document */
  'canvas.banner.linked-text.published': 'Ovaj objavljeni dokument je povezan s Canvasom',
  /** The text for the canvas linked banner when the document is a version document */
  'canvas.banner.linked-text.version': 'Ova verzija dokumenta je povezana s Canvasom',
  /** The text for the canvas linked banner popover button */
  'canvas.banner.popover-button-text': 'Saznajte više',
  /** The description for the canvas linked banner popover */
  'canvas.banner.popover-description':
    'Canvas vam omogućuje autorstvo u slobodnoj formi uredniku koji se automatski mapira natrag na Studio kao strukturirani sadržaj - dok tipkate.',
  /** The heading for the canvas linked banner popover */
  'canvas.banner.popover-heading': 'Autorstvo s idejom na prvom mjestu',

  /** The description for the changes banner */
  'changes.banner.description':
    'Prikazuje povijest za <strong>{{perspective}}</strong> verziju ovog dokumenta.',
  /** The tooltip for the changes banner */
  'changes.banner.tooltip':
    'Ovaj prikaz pokazuje promjene koje su se dogodile u određenoj verziji ovog dokumenta. Odaberite drugu verziju da biste vidjeli njene promjene',
  /** The label used in the changes inspector for the from selector */
  'changes.from.label': 'Od',
  'changes.tab.history': 'Povijest',
  'changes.tab.review-changes': 'Pregled promjena',
  /** The label used in the changes inspector for the to selector */
  'changes.to.label': 'Do',

  /** The error message shown when the specified document comparison mode is not supported */
  'compare-version.error.invalidModeParam': '"{{input}}" nije podržani način usporedbe dokumenata.',
  /** The error message shown when the next document for comparison could not be extracted from the URL */
  'compare-version.error.invalidNextDocumentParam': 'Parametar sljedećeg dokumenta je nevažeći.',
  /** The error message shown when the document comparison URL could not be parsed */
  'compare-version.error.invalidParams.title': 'Nemoguće usporediti dokumente',
  /** The error message shown when the previous document for comparison could not be extracted from the URL */
  'compare-version.error.invalidPreviousDocumentParam':
    'Parametar prethodnog dokumenta je nevažeći.',
  /** The error message shown when releases failed to load */
  'compare-version.error.loadReleases.title': 'Učitavanje izdanja nije uspjelo',
  /** The error message shown when document versions or variants failed to load */
  'compare-version.error.loadVersions.title': 'Učitavanje verzija nije uspjelo',

  /** The title used when comparing versions of a document, with Content Variants on */
  'compare-versions.comparison-view.title': 'Prikaz usporedbe',
  /** The next side of Compare versions before a version is picked to compare with */
  'compare-versions.empty.description': 'Odaberite verziju iznad za usporedbu',
  /** The text for the tooltip when the "Compare versions" action for a document is disabled */
  'compare-versions.menu-item.disabled-reason': 'Nema drugih verzija ovog dokumenta za usporedbu.',
  /** The text for the "Compare versions" action for a document */
  'compare-versions.menu-item.title': 'Usporedi verzije',
  /** A side of Compare versions whose version no longer exists */
  'compare-versions.missing-version': 'Ova verzija više ne postoji. Odaberite drugu iznad.',
  /** A side's picker in Compare versions when the URL names a version that does not exist */
  'compare-versions.picker.missing': 'Nedostaje verzija',
  /** The next side's picker in Compare versions before a version is picked */
  'compare-versions.picker.placeholder': 'Odaberite verziju',
  /** The label before the right side's picker in Compare versions: the version whose changes are marked */
  'compare-versions.side.compared': 'Usporedba s',
  /** The label before the left side's picker in Compare versions: the version the other side is compared against */
  'compare-versions.side.reference': 'Referenca',
  /** The string used to label draft documents */
  'compare-versions.status.draft': 'Nacrt',
  /** The string used to label published documents */
  'compare-versions.status.published': 'Objavljeno',
  /** The title used when comparing versions of a document */
  'compare-versions.title': 'Usporedi verzije',

  /** The text in the "Cancel" button in the confirm delete dialog that cancels the action and closes the dialog */
  'confirm-delete-dialog.cancel-button.text': 'Odustani',
  /** Used in `confirm-delete-dialog.cdr-summary.title` */
  'confirm-delete-dialog.cdr-summary.document-count_few': undefined, // '{{count}} documents'
  /** Used in `confirm-delete-dialog.cdr-summary.title` */
  'confirm-delete-dialog.cdr-summary.document-count_one': '1 dokument',
  /** Used in `confirm-delete-dialog.cdr-summary.title` */
  'confirm-delete-dialog.cdr-summary.document-count_other': '{{count}} dokumenata',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'confirm-delete-dialog.cdr-summary.subtitle_few': undefined, // 'Datasets: {{datasets}}'
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'confirm-delete-dialog.cdr-summary.subtitle_one': 'Dataset: {{datasets}}',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'confirm-delete-dialog.cdr-summary.subtitle_other': 'Datasets: {{datasets}}',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'confirm-delete-dialog.cdr-summary.subtitle_unavailable_few': undefined, // 'Unavailable datasets'
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'confirm-delete-dialog.cdr-summary.subtitle_unavailable_one': 'Nedostupan dataset',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'confirm-delete-dialog.cdr-summary.subtitle_unavailable_other': 'Nedostupni datasets',
  /** The text that appears in the title `<summary>` that includes the list of CDRs (plural) */
  'confirm-delete-dialog.cdr-summary.title_few': undefined, // '{{documentCount}} in {{count}} datasets'
  /** The text that appears in the title `<summary>` that includes the list of CDRs (singular) */
  'confirm-delete-dialog.cdr-summary.title_one': '{{documentCount}} u drugom datasetu',
  /** The text that appears in the title `<summary>` that includes the list of CDRs (plural) */
  'confirm-delete-dialog.cdr-summary.title_other': '{{documentCount}} u {{count}} datasets',
  /** Appears when hovering over the copy button to copy */
  'confirm-delete-dialog.cdr-table.copy-id-button.tooltip': 'Kopiraj ID u međuspremnik',
  /** The header for the dataset column in the list of cross-dataset references found */
  'confirm-delete-dialog.cdr-table.dataset.label': 'Dataset',
  /** The header for the document ID column in the list of cross-dataset references found */
  'confirm-delete-dialog.cdr-table.document-id.label': 'ID dokumenta',
  /** The toast title when the copy button has been clicked but copying failed */
  'confirm-delete-dialog.cdr-table.id-copied-toast.title-failed':
    'Kopiranje ID-a dokumenta nije uspjelo',
  /** The header for the project ID column in the list of cross-dataset references found */
  'confirm-delete-dialog.cdr-table.project-id.label': 'ID projekta',
  /** The text in the "Delete anyway" button in the confirm delete dialog that confirms the action */
  'confirm-delete-dialog.confirm-anyway-button.text_delete': 'Svejedno izbriši',
  /** The text in the "Delete anyway" button when the document has multiple versions */
  'confirm-delete-dialog.confirm-anyway-button.text_delete_few': undefined, // 'Delete all versions anyway'
  /** The text in the "Delete anyway" button when the document only has a single version */
  'confirm-delete-dialog.confirm-anyway-button.text_delete_one': 'Ipak izbriši',
  /** The text in the "Delete anyway" button when the document has multiple versions */
  'confirm-delete-dialog.confirm-anyway-button.text_delete_other': 'Ipak izbriši sve verzije',
  /** The text in the "Unpublish anyway" button in the confirm delete dialog that confirms the action */
  'confirm-delete-dialog.confirm-anyway-button.text_unpublish': 'Svejedno poništi objavu',
  /** The text in the "Delete now" button in the confirm delete dialog that confirms the action */
  'confirm-delete-dialog.confirm-button.text_delete': 'Izbriši sada',
  /** The text in the "Delete now" button when the document has multiple versions */
  'confirm-delete-dialog.confirm-button.text_delete_few': undefined, // 'Delete all versions'
  /** The text in the "Delete now" button when the document only has a single version */
  'confirm-delete-dialog.confirm-button.text_delete_one': 'Izbriši dokument',
  /** The text in the "Delete now" button when the document has multiple versions */
  'confirm-delete-dialog.confirm-button.text_delete_other': 'Izbriši sve verzije',
  /** The text in the "Unpublish now" button in the confirm delete dialog that confirms the action */
  'confirm-delete-dialog.confirm-button.text_unpublish': 'Poništi objavu sada',
  /** If no referring documents are found, this text appears above the cancel and confirmation buttons */
  'confirm-delete-dialog.confirmation.text_delete':
    'Jeste li sigurni da želite izbrisati “<DocumentTitle/>”?',
  /** The confirmation text when the document has multiple versions */
  'confirm-delete-dialog.confirmation.text_delete_few': undefined, // 'Are you sure you want to delete all the versions of this document?'
  /** The confirmation text when the document only has a single version */
  'confirm-delete-dialog.confirmation.text_delete_one':
    'Jeste li sigurni da želite izbrisati ovaj dokument?',
  /** The confirmation text when the document has multiple versions */
  'confirm-delete-dialog.confirmation.text_delete_other':
    'Jeste li sigurni da želite izbrisati sve verzije ovog dokumenta?',
  /** If no referring documents are found, this text appears above the cancel and confirmation buttons */
  'confirm-delete-dialog.confirmation.text_unpublish':
    'Jeste li sigurni da želite poništiti objavu “<DocumentTitle/>”?',
  /** The text body of the error dialog. */
  'confirm-delete-dialog.error.message.text':
    'Došlo je do pogreške prilikom učitavanja referentnih dokumenata.',
  /** The text in the retry button of the confirm delete dialog if an error occurred. */
  'confirm-delete-dialog.error.retry-button.text': 'Pokušaj ponovno',
  /** The header of the confirm delete dialog if an error occurred while the confirm delete dialog was open. */
  'confirm-delete-dialog.error.title.text': 'Greška',
  /** The header of the confirm delete dialog */
  'confirm-delete-dialog.header.text_delete': 'Izbrisati dokument?',
  /** The header of the confirm delete dialog */
  'confirm-delete-dialog.header.text_unpublish': 'Poništiti objavu dokumenta?',
  /** The text that appears while the referring documents are queried */
  'confirm-delete-dialog.loading.text': 'Traženje referentnih dokumenata…',
  /** Shown if there are references to other documents but the user does not have the permission to see the relevant document IDs */
  'confirm-delete-dialog.other-reference-count.title_few': undefined, // '{{count}} other references not shown'
  /** Shown if there are references to other documents but the user does not have the permission to see the relevant document IDs */
  'confirm-delete-dialog.other-reference-count.title_one': '1 druga referenca nije prikazana',
  /** Shown if there are references to other documents but the user does not have the permission to see the relevant document IDs */
  'confirm-delete-dialog.other-reference-count.title_other':
    '{{count}} druge reference nisu prikazane',
  /** Text in the tooltip of this component if hovering over the info icon */
  'confirm-delete-dialog.other-reference-count.tooltip':
    'Ne možemo prikazati metapodatke za ove reference zbog nedostatka pristupnog tokena za povezane datasetove.',
  /** Appears when unable to render a document preview in the referring document list */
  'confirm-delete-dialog.preview-item.preview-unavailable.subtitle': 'ID: {{documentId}}',
  /** Appears when unable to render a document preview in the referring document list */
  'confirm-delete-dialog.preview-item.preview-unavailable.title': 'Pregled nije dostupan',
  /** Warns the user of affects to other documents if the action is confirmed (delete) */
  'confirm-delete-dialog.referential-integrity-disclaimer.text_delete':
    'Ako izbrišete ovaj dokument, dokumenti koji na njega upućuju više mu neće moći pristupiti.',
  /** Warns the user of affects to other documents if the action is confirmed (unpublish) */
  'confirm-delete-dialog.referential-integrity-disclaimer.text_unpublish':
    'Ako poništite objavu ovog dokumenta, dokumenti koji na njega upućuju više mu neće moći pristupiti.',
  /** Tells the user the count of how many other referring documents there are before listing them. (plural) */
  'confirm-delete-dialog.referring-document-count.text_few': undefined, // '{{count}} documents refer to “<DocumentTitle/>”'
  /** Tells the user the count of how many other referring documents there are before listing them. (singular) */
  'confirm-delete-dialog.referring-document-count.text_one':
    '1 dokument upućuje na “<DocumentTitle/>”',
  /** Tells the user the count of how many other referring documents there are before listing them. (plural) */
  'confirm-delete-dialog.referring-document-count.text_other':
    '{{count}} dokumenta upućuju na “<DocumentTitle/>”',
  /** Describes the list of documents that refer to the one trying to be deleted (delete) */
  'confirm-delete-dialog.referring-documents-descriptor.text_delete':
    'Možda nećete moći izbrisati “<DocumentTitle/>” jer sljedeći dokumenti upućuju na njega:',
  /** Describes the list of documents that refer to the one trying to be deleted (unpublish) */
  'confirm-delete-dialog.referring-documents-descriptor.text_unpublish':
    'Možda nećete moći poništiti objavu “<DocumentTitle/>” jer sljedeći dokumenti upućuju na njega:',

  /** The text for the cancel button in the confirm dialog used in document action shortcuts if none is provided */
  'confirm-dialog.cancel-button.fallback-text': 'Odustani',
  /** The text for the confirm button in the confirm dialog used in document action shortcuts if none is provided */
  'confirm-dialog.confirm-button.fallback-text': 'Potvrdi',

  /** For the default structure definition, the title for the "Content" pane */
  'default-definition.content-title': 'Sadržaj',

  /** The text shown if there was an error while getting the document's title via a preview value */
  'doc-title.error.text': 'Greška: {{errorMessage}}',
  /** The text shown if the preview value for a document is non-existent or empty */
  'doc-title.fallback.text': 'Bez naslova',
  /** The text shown if a document's title via a preview value cannot be determined due to an unknown schema type */
  'doc-title.unknown-schema-type.text': 'Nepoznati tip sheme: {{schemaType}}',

  /** Accessibility label for the close button of the "Inspect" inspector */
  'document-inspector.close-button.aria-label': 'Zatvori inspektor',
  /** Tooltip text shown for the close button of the document inspector */
  'document-inspector.close-button.tooltip': 'Zatvori',
  /** Accessibility label and tooltip of the button on the top line of the "Inspect" inspector, which copies the whole document */
  'document-inspector.copy-document-button.label': 'Kopiraj dokument',
  /** Accessibility label and tooltip of the button of a line in the "Inspect" inspector, right after it copied the line's value */
  'document-inspector.copy-value-button.copied': 'Kopirano',
  /** Accessibility label and tooltip of the button that copies the value of a line in the "Inspect" inspector */
  'document-inspector.copy-value-button.label': 'Kopiraj vrijednost',
  /** Title of the toast shown when the "Inspect" inspector could not copy a line's value */
  'document-inspector.copy-value-toast.title-failed': 'Kopiranje vrijednosti nije uspjelo',
  /**
   * The title shown in the dialog header, when inspecting a valid document
   * @deprecated no longer in use
   */
  'document-inspector.dialog.title': 'Inspekcija <DocumentTitle/>',
  /**
   * The title shown in the dialog header, when the document being inspected is not created yet/has no value
   * @deprecated no longer in use
   */
  'document-inspector.dialog.title-no-value': 'Nema vrijednosti',
  /** Accessibility label for the close button shown when an inspector panel failed to render */
  'document-inspector.error.close-button.aria-label': 'Zatvori panel',
  /** Text explaining that the inspector panel failed to render */
  'document-inspector.error.description': 'Došlo je do pogreške prilikom prikazivanja ovog panela.',
  /** Label for the button that attempts to render the inspector panel again */
  'document-inspector.error.retry-button.text': 'Pokušaj ponovno',
  /** The title shown in the inspector panel header when the panel failed to render */
  'document-inspector.error.title': 'Nešto je pošlo po zlu',
  /** Title of the "Inspect" inspector, shown in its header and in the menu item that opens it */
  'document-inspector.menu-item.title': 'Inspekcija',
  /** the placeholder text for the search input of the "Inspect" inspector */
  'document-inspector.search.placeholder': 'Pretraži',
  /** The "parsed" view mode, meaning the JSON is searchable, collapsible etc */
  'document-inspector.view-mode.parsed': 'Obrađeno',
  /** The "raw" view mode, meaning the JSON is presented syntax-highlighted, but with no other features - optimal for copying */
  'document-inspector.view-mode.raw-json': 'Sirovi JSON',

  /** Placeholder of the filter input in the variants and releases menus of the document header */
  'document-panel-navigation.filter-placeholder': 'Pronađi',
  /** Label of the releases menu trigger in the document header when no release is selected */
  'document-panel-navigation.releases.button.text': 'Izdanja',
  /** Placeholder of the search field in the releases menu of the document header */
  'document-panel-navigation.releases.filter-placeholder': 'Pretraži izdanja…',
  /** A scheduled release in the releases menu of the document header: its title and publish date */
  'document-panel-navigation.releases.item.title-with-date': '{{title}} · {{date}}',
  /** Section header listing the releases the document can be added to, when it is in none yet */
  'document-panel-navigation.releases.section.add-to': 'Dodaj ovaj dokument u',
  /** Section header listing the releases the document can be added to, below the ones it is already in */
  'document-panel-navigation.releases.section.add-to-more': 'Dodaj u više izdanja',
  /**
   * Section header listing the releases the document has a version in
   * @deprecated no longer in use
   */
  'document-panel-navigation.releases.section.in-releases_few': undefined, // 'In {{count}} releases'
  /**
   * Section header listing the releases the document has a version in
   * @deprecated no longer in use
   */
  'document-panel-navigation.releases.section.in-releases_one': 'U {{count}} izdanju',
  /**
   * Section header listing the releases the document has a version in
   * @deprecated no longer in use
   */
  'document-panel-navigation.releases.section.in-releases_other': 'U {{count}} izdanja',
  /**
   * Tooltip on the "In 0 releases" section header of the releases menu in the document header
   * @deprecated no longer in use
   */
  'document-panel-navigation.releases.section.no-releases-tooltip':
    'Ovaj dokument još nije ni u jednom izdanju. Odaberite jedno u nastavku da ga dodate.',
  /**
   * Section header listing the releases the document has no version in
   * @deprecated no longer in use
   */
  'document-panel-navigation.releases.section.other': 'Ostala izdanja',
  /** Section header listing the releases the document has a version in, with how many */
  'document-panel-navigation.releases.section.with-document': undefined, // 'Releases with this document ({{count}})'
  /** Label of the scheduled drafts menu trigger in the document header when none is open */
  'document-panel-navigation.scheduled-drafts.button.text': 'Zakazane skice',
  /** Placeholder of the search field in the scheduled drafts menu of the document header */
  'document-panel-navigation.scheduled-drafts.filter-placeholder': 'Pretraži zakazane skice…',
  /** Section header listing the dates the scheduled drafts of the document go out */
  'document-panel-navigation.scheduled-drafts.section.scheduled-for': 'Zakazano za',
  /** Label of the variants menu trigger in the document header when no variant is selected */
  'document-panel-navigation.variants.button.text': 'Varijante',
  /** Placeholder of the search field in the variants menu of the document header */
  'document-panel-navigation.variants.filter-placeholder': 'Pretraži definicije varijanti…',
  /**
   * Section header listing the variants the document has versions in
   * @deprecated no longer in use
   */
  'document-panel-navigation.variants.section.has-variants_few': undefined, // 'Has {{count}} variants'
  /**
   * Section header listing the variants the document has versions in
   * @deprecated no longer in use
   */
  'document-panel-navigation.variants.section.has-variants_one': 'Ima {{count}} varijantu',
  /**
   * Section header listing the variants the document has versions in
   * @deprecated no longer in use
   */
  'document-panel-navigation.variants.section.has-variants_other': 'Ima {{count}} varijanti',
  /**
   * Tooltip on the "Has no variants" section header of the variants menu in the document header
   * @deprecated no longer in use
   */
  'document-panel-navigation.variants.section.no-variants-tooltip':
    'Ovaj dokument još nema nijednu varijantu. Odaberite jednu u nastavku za stvaranje varijante',
  /** Section header listing the variants the document has versions in, with how many */
  'document-panel-navigation.variants.section.of-document': undefined, // 'Variants of this document ({{count}})'
  /** Section header listing the variants the document has no version in */
  'document-panel-navigation.variants.section.other': 'Ostale varijante',
  /** Tooltip on the version count of a variants menu item. `{{bundles}}` lists the bundle titles */
  'document-panel-navigation.variants.versions-tooltip_few': undefined, // '{{count}} versions: {{bundles}}'
  /** Tooltip on the version count of a variants menu item. `{{bundles}}` lists the bundle titles */
  'document-panel-navigation.variants.versions-tooltip_one': '{{count}} verzija: {{bundles}}',
  /** Tooltip on the version count of a variants menu item. `{{bundles}}` lists the bundle titles */
  'document-panel-navigation.variants.versions-tooltip_other': '{{count}} verzija: {{bundles}}',

  /** The text for when a form is hidden */
  'document-view.form-view.form-hidden': 'Ovaj obrazac je skriven',
  /** Fallback title shown when a form title is not provided */
  'document-view.form-view.form-title-fallback': 'Bez naslova',
  /** The text for when the form view is loading a document */
  'document-view.form-view.loading': 'Učitavanje dokumenta…',
  /** The description of the sync lock toast on the form view */
  'document-view.form-view.sync-lock-toast.description':
    'Molimo vas da pričekate dok se dokument sinkronizira. To se obično događa odmah nakon što je dokument objavljen i ne bi trebalo trajati više od nekoliko sekundi',
  /** The title of the sync lock toast on the form view */
  'document-view.form-view.sync-lock-toast.title': 'Sinkronizacija dokumenta…',
  /** Description of the toast shown when recent edits haven't synced for a while (still retrying) */
  'document-view.form-view.sync-pending.description':
    'Nastavit ćemo pokušavati. Vaše promjene su u međuvremenu pohranjene u vašem pregledniku.',
  /** Title of the toast shown when recent edits haven't synced for a while (still retrying) */
  'document-view.form-view.sync-pending.title': 'Vaše promjene se ne spremaju',
  /** Description of the toast shown when the connection is back and buffered edits are being submitted */
  'document-view.form-view.sync-recovering.description':
    'Uređivanje se nastavlja čim se vaše promjene pohrane.',
  /** Title of the toast shown when the connection is back and buffered edits are being submitted */
  'document-view.form-view.sync-recovering.title': 'Spremanje vaših promjena…',
  /** Description of the toast shown when edits have been unsynced long enough that editing is locked */
  'document-view.form-view.sync-stalled.description':
    'Uređivanje je pauzirano dok se ne pohrane. Vaše promjene su pohranjene u vašem pregledniku, stoga ostavite ovu karticu otvorenom dok nastavljamo pokušavati.',
  /** Title of the toast shown when edits have been unsynced long enough that editing is locked */
  'document-view.form-view.sync-stalled.title': 'Vaše promjene se još uvijek ne spremaju',

  /** The description for the document favorite action */
  'document.favorites.add-to-favorites': 'Dodaj u favorite',
  /** The description for the document unfavorite action */
  'document.favorites.remove-from-favorites': 'Ukloni iz favorita',
  /** Details about a singleton document */
  'document.singleton.details': 'Ovo je singleton dokument s ID-jem "{{documentGroupId}}"',
  /** The label describing singleton documents */
  'document.singleton.label': 'Singleton',

  /** The description for the events inspector when we can't load the document so we default to compare with published */
  'events.compare-with-published.description':
    'Nismo u mogućnosti učitati promjene za ovaj dokument, vjerojatno zbog politike zadržavanja povijesti vašeg plana, ovo vam pokazuje kako se <strong>{{version}}</strong> verzija uspoređuje s <strong>objavljenom</strong> verzijom.',
  /** The title for the events inspector when we can't load the document so we default to compare with published */
  'events.compare-with-published.title': 'Usporedba s objavljenim',
  /**The title for the menu items that will be shown when expanding a publish release event to inspect the document */
  'events.inspect.release': 'Pregledaj <VersionBadge>{{releaseTitle}}</VersionBadge> dokument',
  /**The title for the menu items that will be shown when expanding a publish draft event to inspect the draft document*/
  'events.open.draft': 'Otvori <VersionBadge>nacrt</VersionBadge> dokument',
  /**The title for the menu items that will be shown when expanding a publish release event to inspect the release*/
  'events.open.release': 'Otvori <VersionBadge>{{releaseTitle}}</VersionBadge> izdanje',

  /** The text for the add reference item in the incoming references input */
  'incoming-references-input.add-reference-item': 'Dodaj stavku',
  /** The aria-label for the incoming references list */
  'incoming-references-input.list-label': 'Dolazne reference tipa {{type}}',
  /** The text for the no items in the incoming references input */
  'incoming-references-input.no-items': 'Nema stavki',
  /** The text for the reference from in the incoming references input */
  'incoming-references-input.reference-from': 'Referenca od {{type}}',
  /** The text for the schema type not found in the incoming references input */
  'incoming-references-input.schema-type-not-found': 'Tip sheme {{type}} nije pronađen',
  /** The text for the type to search in the incoming references input */
  'incoming-references-input.type-to-search': 'Upišite za pretragu',
  /** The text for the loading state in the incoming references input */
  'incoming-references-input.types-loading': 'Učitavanje dokumenata...',
  /** The text for the loading state in the incoming references input */
  'incoming-references-input.types-loading-cross-dataset':
    'Učitavanje dokumenata između skupova podataka...',
  /** The text for the no references defined in the incoming references input */
  'incoming-references-input.types-not-defined':
    'Nisu definirane dolazne reference za ovaj tip, pogledajte dokumentaciju za više informacija.',

  /** The text shown if there are no incoming references in the inspector */
  'incoming-references-pane.no-references': 'Nisu pronađene dolazne reference.',
  /** The text shown if there are no incoming references for a type */
  'incoming-references-pane.no-references-found': 'Nisu pronađene reference ovog tipa.',
  /** The text shown if there is no schema type found for a document in the incoming references pane */
  'incoming-references-pane.schema-type-not-found': 'Tip sheme {{type}} nije pronađen',

  /** The loading messaging for when the tooltip is still loading permission info */
  'insufficient-permissions-message-tooltip.loading-text': 'Učitavanje…',

  /** --- Menu items --- */
  /** The menu item group title to use for the Action menu items */
  'menu-item-groups.actions-group': 'Akcije',
  /** The menu item group title to use for the Layout menu items */
  'menu-item-groups.layout-group': 'Raspored',
  /** The menu item group title to use for the Sort menu items */
  'menu-item-groups.sorting-group': 'Sortiranje',

  /** The menu item title to use the compact view */
  'menu-items.layout.compact-view': 'Kompaktan prikaz',
  /** The menu item title to use the detailed view */
  'menu-items.layout.detailed-view': 'Detaljan prikaz',
  /** The menu item title that restores the structure-configured default layout */
  'menu-items.layout.restore-default': 'Zadani prikaz',
  /** Tooltip shown when the restore-default layout item is disabled (default already in use) */
  'menu-items.layout.restore-default.disabled-reason': 'Zadani prikaz je već u upotrebi',
  /** The menu item title to Sort by Created */
  'menu-items.sort-by.created': 'Sortiraj po datumu stvaranja',
  /** The menu item title to Sort by Last Edited */
  'menu-items.sort-by.last-edited': 'Sortiraj po zadnjoj izmjeni',
  /** The menu item title that restores the structure-configured default sort order */
  'menu-items.sort-by.restore-default': 'Zadano sortiranje',
  /** Tooltip shown when the restore-default sort item is disabled (default already in use) */
  'menu-items.sort-by.restore-default.disabled-reason':
    'Zadani redoslijed sortiranja je već u upotrebi',

  /** The link text of the no document type screen that appears directly below the subtitle */
  'no-document-types-screen.link-text': 'Saznajte kako dodati vrstu dokumenta →',
  /** The subtitle of the no document type screen that appears directly below the title */
  'no-document-types-screen.subtitle':
    'Molimo definirajte barem jednu vrstu dokumenta u vašoj shemi.',
  /** The title of the no document type screen */
  'no-document-types-screen.title': 'Nema vrsta dokumenata',

  /** Text shown on back button visible on smaller breakpoints */
  'pane-header.back-button.text': 'Natrag',
  /** tooltip text (via `title` attribute) for the menu button */
  'pane-header.context-menu-button.tooltip': 'Prikaži izbornik',
  /** Appears in a document list pane header if there are more than one option for create. This is the label for that menu */
  'pane-header.create-menu.label': 'Kreiraj',
  /** Tooltip displayed on the create new button in document lists */
  'pane-header.create-new-button.tooltip': 'Kreiraj novi dokument',
  /** The `aria-label` for the disabled button in the pane header if create permissions are granted */
  'pane-header.disabled-created-button.aria-label': 'Nedovoljne dozvole',

  /** The text shown in the tooltip of pane item previews of documents if there are unpublished edits */
  'pane-item.draft-status.has-draft.tooltip': 'Uređeno <RelativeTime/>',
  /** The text shown in the tooltip of pane item previews of documents if there are no unpublished edits */
  'pane-item.draft-status.no-draft.tooltip': 'Nema neobjavljenih izmjena',
  /** The subtitle tor pane item previews if there isn't a matching schema type found */
  'pane-item.missing-schema-type.subtitle': 'Dokument: <Code>{{documentId}}</Code>',
  /** The title tor pane item previews if there isn't a matching schema type found */
  'pane-item.missing-schema-type.title':
    'Nema pronađene sheme za tip <Code>{{documentType}}</Code>',
  /** The text shown in the tooltip of pane item previews of documents if there are unpublished edits */
  'pane-item.published-status.has-published.tooltip': 'Objavljeno <RelativeTime/>',
  /** The text shown in the tooltip of pane item previews of documents if there are no unpublished edits */
  'pane-item.published-status.no-published.tooltip': 'Nema neobjavljenih izmjena',

  /** The text used in the document header title if there is an error */
  'panes.document-header-title.error.text': 'Greška: {{error}}',
  /** The text used in the document header title if creating a new item */
  'panes.document-header-title.new.text': 'Novi {{schemaType}}',
  /** The text used in the document header title if no other title can be determined */
  'panes.document-header-title.untitled.text': 'Bez naslova',
  /** The help text saying that we have given up on automatic retry */
  'panes.document-list-pane.error.max-retries-attempted': undefined, // 'Not automatically retrying after {{count}} unsuccessful attempts.'
  /** The help text saying that we'll retry fetching the document list */
  'panes.document-list-pane.error.retrying': 'Ponovni pokušaj…',
  /** The error text on the document list pane */
  'panes.document-list-pane.error.text': 'Greška: <Code>{{error}}</Code>',
  /** The error text on the document list pane */
  'panes.document-list-pane.error.text.dev': 'Greška: <Code>{{error}}</Code>',
  /** The error text on the document list pane if the browser appears to be offlline */
  'panes.document-list-pane.error.text.offline': 'Čini se da je internetska veza u prekidu.',
  /** The error title on the document list pane */
  'panes.document-list-pane.error.title': 'Nije moguće dohvatiti stavke popisa',
  'panes.document-list-pane.error.will-retry-automatically_few': undefined, // 'Retrying… (#{{count}}).'
  /** The help text saying that we'll retry fetching the document list */
  'panes.document-list-pane.error.will-retry-automatically_one': 'Ponovni pokušaj…',
  'panes.document-list-pane.error.will-retry-automatically_other': 'Ponovni pokušaj… (#{{count}}).',
  /** The text of the document list pane if more than a maximum number of documents are returned */
  'panes.document-list-pane.max-items.text': 'Prikazuje se maksimalno {{limit}} dokumenata',
  /** The text of the document list pane if no documents are found for a specified type */
  'panes.document-list-pane.no-documents-of-type.text': 'Nema dokumenata ove vrste',
  /** The text of the document list pane if no documents are found */
  'panes.document-list-pane.no-documents.text': 'Nema rezultata',
  /** The text of the document list pane if no documents are found matching specified criteria */
  'panes.document-list-pane.no-matching-documents.text': 'Nema odgovarajućih dokumenata',
  /** The search input for the search input on the document list pane */
  'panes.document-list-pane.reconnecting': 'Pokušavam se povezati…',
  /** The aria-label for the search input on the document list pane */
  'panes.document-list-pane.search-input.aria-label': 'Pretraži popis',
  /** The search input for the search input on the document list pane */
  'panes.document-list-pane.search-input.placeholder': 'Pretraži popis',
  /** The aria-label for the sort-order control shown beneath the document list search input */
  'panes.document-list-pane.search-ordering.aria-label':
    'Promijeni redoslijed rezultata pretraživanja',
  /** The label for the sort-order control beneath the search input, summarising the applied ordering (e.g. "Sorted by relevance") */
  'panes.document-list-pane.search-ordering.label': 'Sortirano po {{order}}',
  /** The label for the relevance (best match) option in the document list search sort-order control */
  'panes.document-list-pane.search-ordering.relevance': 'Relevantnost',
  /** The sort-order control summary shown when results are ranked by relevance */
  'panes.document-list-pane.search-ordering.summary-relevance': 'Sortirano po relevantnosti',
  /** The tooltip text shown when a sort menu item references fields not present in the current schema */
  'panes.document-list-pane.sort-order.disabled-reason':
    'Ova opcija sortiranja koristi polja koja nisu dio ovog tipa dokumenta',
  /** The summary title when displaying an error for a document operation result */
  'panes.document-operation-results.error.summary.title': 'Detalji',
  /** The text when a generic operation failed (fallback, generally not shown)  */
  'panes.document-operation-results.operation-error': 'Došlo je do greške tijekom {{context}}',
  /** The text when a delete operation failed  */
  'panes.document-operation-results.operation-error_delete':
    'Došlo je do greške pri pokušaju brisanja ovog dokumenta. To obično znači da postoje drugi dokumenti koji upućuju na njega.',
  /** The text when an unpublish operation failed  */
  'panes.document-operation-results.operation-error_unpublish':
    'Došlo je do greške pri pokušaju povlačenja ovog dokumenta. To obično znači da postoje drugi dokumenti koji upućuju na njega.',
  /** The text when a generic operation succeeded (fallback, generally not shown)  */
  'panes.document-operation-results.operation-success': 'Uspješno izveden {{context}} na dokumentu',
  /** The text when copy document ID operation succeeded */
  'panes.document-operation-results.operation-success_copy-id':
    'ID dokumenta kopiran u međuspremnik',
  /** The text when copy URL operation succeeded  */
  'panes.document-operation-results.operation-success_copy-url':
    'URL dokumenta kopiran u međuspremnik',
  /**  */
  'panes.document-operation-results.operation-success_createVersion':
    '<Strong>{{title}}</Strong> je dodan u izdanje',
  /** The text when a delete operation succeeded  */
  'panes.document-operation-results.operation-success_delete': 'Dokument je uspješno izbrisan',
  /** The text when a discard changes operation succeeded  */
  'panes.document-operation-results.operation-success_discardChanges':
    'Sve promjene od posljednjeg objavljivanja su sada odbačene. Odbačeni nacrt još uvijek se može oporaviti iz povijesti',
  /** The text when a duplicate operation succeeded  */
  'panes.document-operation-results.operation-success_duplicate': 'Dokument je uspješno dupliciran',
  /** The text when a publish operation succeeded  */
  'panes.document-operation-results.operation-success_publish': 'Dokument je objavljen',
  /** The text when a publish operation succeeded in an anonymous version */
  'panes.document-operation-results.operation-success_publishVersion': 'Verzija je objavljena',
  /** The text when a restore operation succeeded  */
  'panes.document-operation-results.operation-success_restore':
    '<Strong>{{title}}</Strong> je obnovljen',
  /** The text when an unpublish operation succeeded  */
  'panes.document-operation-results.operation-success_unpublish':
    'Dokumentu je poništena objava. Nacrt je stvoren iz posljednje objavljene verzije.',
  /** The text when an unpublish operation succeeded for a document in a release */
  'panes.document-operation-results.operation-success_unpublishVersion':
    'Objava ove verzije bit će poništena kada se izdanje objavi',
  /** The document title shown when document title is "undefined" in operation message */
  'panes.document-operation-results.operation-undefined-title': 'Bez naslova',
  /** The loading message for the document not found pane */
  'panes.document-pane.document-not-found.loading': 'Učitavanje dokumenta…',
  /** The text of the document not found pane if the schema is known */
  'panes.document-pane.document-not-found.text':
    'Vrsta dokumenta nije definirana i dokument s identifikatorom <Code>{{id}}</Code> nije mogao biti pronađen.',
  /** The title of the document not found pane if the schema is known */
  'panes.document-pane.document-not-found.title': 'Dokument nije pronađen',
  /** The text of the document not found pane if the schema is not found */
  'panes.document-pane.document-unknown-type.text':
    'Ovaj dokument ima vrstu sheme <Code>{{documentType}}</Code>, koja nije definirana kao tip u lokalnoj shemi sadržaja Studija.',
  /** The title of the document not found pane if the schema is not found or unknown */
  'panes.document-pane.document-unknown-type.title':
    'Nepoznati tip dokumenta: <Code>{{documentType}}</Code>',
  /** The title of the document not found pane if the schema is unknown */
  'panes.document-pane.document-unknown-type.without-schema.text':
    'Ovaj dokument ne postoji i nije definiran tip sheme za njega.',
  /** The loading message shown while the document targeted by the selected variant is resolving */
  'panes.document-pane.variant-target.loading': 'Učitavanje dokumenta…',
  /** Default message shown while resolving the structure definition for an asynchronous node */
  'panes.resolving.default-message': 'Učitavanje…',
  /** Message shown in place of the structure while a document opened from a link is being found in it */
  'panes.resolving.finding-document-message': 'Traženje dokumenta u strukturi…',
  /** Message shown while resolving the structure definition for an asynchronous node and it is taking a while (more than 5s) */
  'panes.resolving.slow-resolve-message': 'Još se učitava…',
  /** The text to display when type is missing */
  'panes.unknown-pane-type.missing-type.text':
    'Elementu strukture nedostaje obavezno svojstvo <Code>type</Code>.',
  /** The title of the unknown pane */
  'panes.unknown-pane-type.title': 'Nepoznati tip panela',
  /** The text to display when type is unknown */
  'panes.unknown-pane-type.unknown-type.text':
    'Element strukture tipa <Code>{{type}}</Code> nije poznat.',

  /** The text for the "Open preview" action for a document */
  'production-preview.menu-item.title': 'Otvori pregled',

  /** The text for the confirm button in the request permission dialog used in the permissions banner */
  'request-permission-dialog.confirm-button.text': 'Pošalji zahtjev',
  /** The description text for the request permission dialog used in the permissions banner */
  'request-permission-dialog.description.text':
    'Vaš zahtjev će biti poslan administratoru(ima) projekta. Ako želite, možete uključiti i bilješku',
  /** The header/title for the request permission dialog used in the permissions banner */
  'request-permission-dialog.header.text': 'Zatraži pristup za uređivanje',
  /** The text describing the note input for the request permission dialog used in the permissions banner */
  'request-permission-dialog.note-input.description.text': 'Ako želite, možete dodati bilješku',
  /** The placeholder for the note input in the request permission dialog used in the permissions banner */
  'request-permission-dialog.note-input.placeholder.text': 'Dodaj bilješku...',
  /** The error/warning text in the request permission dialog when the user's request has been declined */
  'request-permission-dialog.warning.denied.text':
    'Vaš zahtjev za pristup ovom projektu je odbijen.',
  /** The error/warning text in the request permission dialog when the user's request has been denied due to too many outstanding requests */
  'request-permission-dialog.warning.limit-reached.text':
    'Dosegli ste limit za zahtjeve uloga u svim projektima. Pričekajte prije slanja novih zahtjeva ili kontaktirajte administratora za pomoć.',

  /** Label for button when status is saved */
  'status-bar.document-status-pulse.status.saved.text': 'Spremljeno',
  /** Label for button when status is syncing */
  'status-bar.document-status-pulse.status.syncing.text': 'Spremanje...',
  /** Accessibility label indicating when the document was last published, in relative time, eg "3 weeks ago" */
  'status-bar.publish-status-button.last-published-time.aria-label':
    'Zadnje objavljeno {{relativeTime}}',
  /** Text for tooltip showing explanation of timestamp/relative time, eg "Last published <RelativeTime/>" */
  'status-bar.publish-status-button.last-published-time.tooltip':
    'Zadnje objavljeno <RelativeTime/>',
  /** Accessibility label indicating when the document was last updated, in relative time, eg "2 hours ago" */
  'status-bar.publish-status-button.last-updated-time.aria-label':
    'Zadnje ažurirano {{relativeTime}}',
  /** Text for tooltip showing explanation of timestamp/relative time, eg "Last updated <RelativeTime/>" */
  'status-bar.publish-status-button.last-updated-time.tooltip': 'Zadnje ažurirano <RelativeTime/>',
  /** Aria label for the button */
  'status-bar.review-changes-button.aria-label': 'Pregledaj promjene',
  /** Label for button when status is saved */
  'status-bar.review-changes-button.status.saved.text': 'Spremljeno!',
  /** Label for button when status is syncing */
  'status-bar.review-changes-button.status.syncing.text': 'Spremanje...',
  /** Text for the secondary text for tooltip for the button */
  'status-bar.review-changes-button.tooltip.changes-saved': 'Promjene spremljene',
  /** Primary text for tooltip for the button */
  'status-bar.review-changes-button.tooltip.text': 'Pregledaj promjene',

  /** The text that appears in side the documentation link */
  'structure-error.docs-link.text': 'Pogledaj dokumentaciju',
  /** Labels the error message or error stack of the structure error screen */
  'structure-error.error.label': 'Greška',
  /** The header that appears at the top of the error screen */
  'structure-error.header.text': 'Došlo je do greške prilikom čitanja strukture',
  /** The text in the reload button to retry rendering the structure */
  'structure-error.reload-button.text': 'Ponovno učitaj',
  /** Labels the structure path of the structure error screen */
  'structure-error.structure-path.label': 'Putanja strukture',

  /** The aria label for the menu button in the timeline item */
  'timeline-item.menu-button.aria-label': 'Otvori izbornik akcija',
  /** The text for the tooltip in menu button the timeline item */
  'timeline-item.menu-button.tooltip': 'Akcije',
  /** The text for the collapse action in the timeline item menu */
  'timeline-item.menu.action-collapse': 'Skupi',
  /** The text for the expand action in the timeline item menu */
  'timeline-item.menu.action-expand': 'Proširi',
  /** The text for the published event menu tooltip when the release is not found */
  'timeline-item.not-found-release.tooltip': 'Izdanje s id-om "{{releaseId}}" nije pronađeno',

  /** The text for the "Inline changes" action, which is used to toggle the visibility of content diffs inside inputs */
  'toggle-inline-changes.menu-item.title': 'Promjene u tekstu',
})
