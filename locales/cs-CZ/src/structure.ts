import {removeUndefinedLocaleResources} from 'sanity'

export default removeUndefinedLocaleResources({
  /** Label for the "Copy document ID" menu item */
  'action.copy-document-id.label': 'Zkopírovat ID dokumentu',
  /** Tooltip for the copy actions dropdown button in the document panel header */
  'action.copy-document-url.label': 'Kopírovat',
  /** Label for the "Copy document URL" menu item */
  'action.copy-link-to-document.label': 'Zkopírovat URL dokumentu',
  /** Tooltip when action button is disabled because the operation is not ready   */
  'action.delete.disabled.not-ready': 'Operace není připravena',
  /** Tooltip when action button is disabled because the document does not exist */
  'action.delete.disabled.nothing-to-delete': 'Tento dokument ještě neexistuje nebo je již smazán',
  /** Tooltip when action button is disabled because the document exists in scheduled releases */
  'action.delete.disabled.scheduled-release':
    'Tento dokument nelze smazat, protože je součástí naplánovaných vydání',
  /** Tooltip when action button is disabled because the selected release or variant does not contain this document */
  'action.delete.disabled.target-not-found':
    'Vybrané vydání nebo varianta tento dokument neobsahuje',
  /** Label for the "Delete" document action button */
  'action.delete.label': 'Smazat',
  /** Label for the "Delete" document action while the document is being deleted */
  'action.delete.running.label': 'Maže se…',
  /** Tooltip when action is disabled because the document is linked to Canvas */
  'action.disabled-by-canvas.tooltip':
    'Některé akce dokumentu jsou zakázány pro dokumenty propojené s Canvas',
  /** Message prompting the user to confirm discarding changes */
  'action.discard-changes.confirm-dialog.confirm-discard-changes':
    'Jste si jisti, že chcete zahodit všechny změny od posledního zveřejnění?',
  /** Message prompting the user to confirm discarding changes */
  'action.discard-changes.confirm-dialog.confirm-discard-changes-draft':
    'Jste si jisti, že chcete zahodit všechny změny a smazat tento koncept dokumentu?',
  /**Header for the confirm discard dialog */
  'action.discard-changes.confirm-dialog.header.text': 'Zahodit změny?',
  /** Tooltip when action is disabled because the document has no unpublished changes */
  'action.discard-changes.disabled.no-change': 'Tento dokument nemá žádné nezveřejněné změny',
  /** Tooltip when action is disabled because the document is not published */
  'action.discard-changes.disabled.not-published': 'Tento dokument není zveřejněn',
  /** Tooltip when action button is disabled because the operation is not ready   */
  'action.discard-changes.disabled.not-ready': 'Operace není připravena',
  /** Tooltip when action is disabled because the selected release or variant does not contain this document */
  'action.discard-changes.disabled.target-not-found':
    'Vybrané vydání nebo varianta tento dokument neobsahuje',
  /** Label for the "Discard changes" document action */
  'action.discard-changes.label': 'Zahodit změny',
  /** Tooltip when action is disabled because the operation is not ready   */
  'action.duplicate.disabled.not-ready': 'Operace není připravena',
  /** Tooltip when action is disabled because the document doesn't exist */
  'action.duplicate.disabled.nothing-to-duplicate':
    'Tento dokument ještě neexistuje, takže není co duplikovat',
  /** Tooltip when action is disabled because the selected release or variant does not contain this document */
  'action.duplicate.disabled.target-not-found':
    'Vybrané vydání nebo varianta tento dokument neobsahuje',
  /** Label for the "Duplicate" document action */
  'action.duplicate.label': 'Duplikovat',
  /** Label for the "Duplicate" document action while the document is being duplicated */
  'action.duplicate.running.label': 'Duplikuje se…',
  /** Tooltip when publish button is disabled because the document is already published, and published time is unavailable.*/
  'action.publish.already-published.no-time-ago.tooltip': 'Již zveřejněno',
  /** Tooltip when publish button is disabled because the document is already published.*/
  'action.publish.already-published.tooltip': 'Zveřejněno před {{timeSincePublished}}',
  /** Tooltip when action is disabled because the version is published as part of its release */
  'action.publish.disabled.not-publishable': 'Tato verze je publikována jako součást svého vydání',
  /** Tooltip when action is disabled because the studio is not ready.*/
  'action.publish.disabled.not-ready': 'Operace není připravena',
  /** Tooltip when action is disabled because the selected release or variant does not contain this document */
  'action.publish.disabled.target-not-found':
    'Vybrané vydání nebo varianta tento dokument neobsahuje',
  /** Label for action when there are pending changes.*/
  'action.publish.draft.label': 'Zveřejnit',
  /** Label for the "Publish" document action */
  'action.publish.label': 'Publikovat',
  /** Label for the "Publish" document action when the document has live edit enabled.*/
  'action.publish.live-edit.label': 'Zveřejnit',
  /** Fallback tooltip for the "Publish" document action when publish is invoked for a document with live edit enabled.*/
  'action.publish.live-edit.publish-disabled':
    'Nelze zveřejnit, protože pro tento typ dokumentu je povolena funkce Live Edit',
  /** Tooltip for the "Publish" document action when the document has live edit enabled.*/
  'action.publish.live-edit.tooltip':
    'Pro tento typ obsahu je povolena funkce Live Edit a zveřejnění probíhá automaticky, jakmile provádíte změny',
  /** Tooltip when publish button is disabled because there are no changes.*/
  'action.publish.no-changes.tooltip': 'Žádné nezveřejněné změny',
  /** Label for the "Publish" document action when there are no changes.*/
  'action.publish.published.label': 'Zveřejněno',
  /** Label for the "Publish" document action while publish is being executed.*/
  'action.publish.running.label': 'Zveřejňuje se…',
  /** Label for the "Publish" document action while publish is being executed.*/
  'action.publish.validation-in-progress.label': 'Ověřování dokumentu…',
  /** Toast description when trying to publish with validation errors */
  'action.publish.validation-issues-toast.description':
    'Před publikováním prosím opravte chyby ověření',
  /** Toast title when trying to publish with validation errors */
  'action.publish.validation-issues-toast.title': 'Chyby ověření',
  /** Tooltip when the "Publish" document action is disabled due to validation issues */
  'action.publish.validation-issues.tooltip':
    'Existují validační chyby, které je třeba opravit, než bude možné tento dokument zveřejnit',
  /** Tooltip when publish button is waiting for validation and async tasks to complete.*/
  'action.publish.waiting': 'Čeká se na dokončení úloh před zveřejněním',
  /** Message prompting the user to confirm that they want to restore to an earlier revision*/
  'action.restore.confirm.message': 'Jste si jisti, že chcete obnovit tento dokument?',
  /** Fallback tooltip for when user is looking at the initial revision */
  'action.restore.disabled.cannot-restore-initial': 'Nemůžete obnovit počáteční verzi',
  /** Label for the "Restore" document action */
  'action.restore.label': 'Obnovit',
  /** Default tooltip for the action */
  'action.restore.tooltip': 'Obnovit na tuto verzi',
  /** Tooltip when action is disabled because the version is already marked for unpublishing */
  'action.unpublish.disabled.already-unpublished': 'Tento dokument je již nastaven k odpublikování',
  /** Tooltip when action is disabled because the document is not already published */
  'action.unpublish.disabled.not-published': 'Tento dokument není publikován',
  /** Tooltip when action is disabled because the operation is not ready   */
  'action.unpublish.disabled.not-ready': 'Operace není připravena',
  /** Tooltip when action is disabled because the selected release or variant does not contain this document */
  'action.unpublish.disabled.target-not-found':
    'Vybrané vydání nebo varianta tento dokument neobsahuje',
  /** Label for the "Unpublish" document action */
  'action.unpublish.label': 'Zrušit publikaci',
  /** Fallback tooltip for the Unpublish document action when publish is invoked for a document with live edit enabled.*/
  'action.unpublish.live-edit.disabled':
    'Tento dokument má povoleno živé úpravy a nemůže být zrušena jeho publikace',

  /** Description for the archived release banner, rendered when viewing the history of a version document from the publihed view */
  'banners.archived-release.description':
    'Tato verze dokumentu patří do archivovaného vydání <VersionBadge>{{title}}</VersionBadge>',
  /** Description for the archived scheduled draft banner, rendered when viewing the history of a cardinality one release document */
  'banners.archived-scheduled-draft.description': 'Tento naplánovaný koncept je archivován',
  /** The explanation displayed when a user attempts to create a new draft document, but the draft model is not switched on */
  'banners.choose-new-document-destination.cannot-create-draft-document':
    'Nelze vytvořit koncept dokumentu.',
  /** The explanation displayed when a user attempts to create a new published document, but the schema type doesn't support live-editing */
  'banners.choose-new-document-destination.cannot-create-published-document':
    'Nelze vytvořit publikovaný dokument.',
  /** The prompt displayed when a user must select a different perspective in order to create a document */
  'banners.choose-new-document-destination.choose-destination': 'Vyberte cíl pro tento dokument:',
  /** The explanation displayed when a user attempts to create a new document in a release, but the selected release is inactive */
  'banners.choose-new-document-destination.release-inactive':
    'Vydání <VersionBadge>{{title}}</VersionBadge> není aktivní.',
  /** The text for the restore button on the deleted document banner */
  'banners.deleted-document-banner.restore-button.text': 'Obnovit nejnovější verzi',
  /** The text content for the deleted document banner */
  'banners.deleted-document-banner.text': 'Tento dokument byl smazán.',
  /** The text content for the deprecated document type banner */
  'banners.deprecated-document-type-banner.text': 'Tento typ dokumentu je zastaralý.',
  /** The text for publish action for discarding the version */
  'banners.live-edit-draft-banner.discard.tooltip':
    'Zahoďte koncept, abyste mohli pokračovat v úpravách.',
  /** The text for publish action for the draft banner */
  'banners.live-edit-draft-banner.publish.tooltip':
    'Publikujte koncept, abyste mohli pokračovat v úpravách.',
  /** The text content for the live edit document when it's a draft */
  'banners.live-edit-draft-banner.text':
    'Typ <strong>{{schemaType}}</strong> má povoleno <code>liveEdit</code>, ale existuje koncept tohoto dokumentu. Pro pokračování v živých úpravách jej publikujte nebo zahoďte.',
  /** The label for the "compare draft" action */
  'banners.obsolete-draft.actions.compare-draft.text': 'Porovnat koncept',
  /** Tooltip when compare draft is disabled because the published document does not exist */
  'banners.obsolete-draft.actions.compare-draft.tooltip':
    'Publikovaný dokument neexistuje, takže tento koncept nelze porovnat.',
  /** The label for the "discard draft" action */
  'banners.obsolete-draft.actions.discard-draft.text': 'Zahodit koncept',
  /** The label for the "publish draft" action */
  'banners.obsolete-draft.actions.publish-draft.text': 'Publikovat koncept',
  /** The warning displayed when editing a document that has an obsolete draft because the draft model is not switched on */
  'banners.obsolete-draft.draft-model-inactive.text':
    'Pracovní prostor nemá povolené koncepty, ale existuje konceptová verze tohoto dokumentu.',
  /** The text content for the paused scheduled draft banner */
  'banners.paused-scheduled-draft.text':
    'Plánování pozastaveno během úprav. Stiskněte Plánování pro reaktivaci nebo vyberte nové datum.',
  /** The text for the permission check banner if the user only has multiple roles, but they do not allow publishing this document */
  'banners.permission-check-banner.missing-permission_create_few': undefined, // 'Your roles <Roles/> do not have permission to publish this document.'
  /** The text for the permission check banner if the user only has multiple roles, but they do not allow publishing this document */
  'banners.permission-check-banner.missing-permission_create_many': undefined, // 'Your roles <Roles/> do not have permission to publish this document.'
  /** The text for the permission check banner if the user only has one role, and it does not allow publishing this document */
  'banners.permission-check-banner.missing-permission_create_one':
    'Vaše role <Roles/> nemá oprávnění vytvořit tento dokument.',
  /** The text for the permission check banner if the user only has multiple roles, but they do not allow publishing this document */
  'banners.permission-check-banner.missing-permission_create_other':
    'Vaše role <Roles/> nemají oprávnění vytvořit tento dokument.',
  /** The text for the permission check banner if the user only has multiple roles, but they do not allow editing this document */
  'banners.permission-check-banner.missing-permission_update_few': undefined, // 'Your roles <Roles/> do not have permission to edit this document.'
  /** The text for the permission check banner if the user only has multiple roles, but they do not allow editing this document */
  'banners.permission-check-banner.missing-permission_update_many': undefined, // 'Your roles <Roles/> do not have permission to edit this document.'
  /** The text for the permission check banner if the user only has one role, and it does not allow editing this document */
  'banners.permission-check-banner.missing-permission_update_one':
    'Vaše role <Roles/> nemá oprávnění aktualizovat tento dokument.',
  /** The text for the permission check banner if the user only has multiple roles, but they do not allow editing this document */
  'banners.permission-check-banner.missing-permission_update_other':
    'Vaše role <Roles/> nemají oprávnění aktualizovat tento dokument.',
  /** The pending text for the request permission button that appears for viewer roles */
  'banners.permission-check-banner.request-permission-button.sent': 'Žádost o úpravy odeslána',
  /** The text for the request permission button that appears for viewer roles */
  'banners.permission-check-banner.request-permission-button.text': 'Požádat o úpravy',
  /** Description for the archived release banner, rendered when viewing the history of a version document from the published view */
  'banners.published-release.description':
    'Prohlížíte dokument pouze pro čtení, který byl publikován jako součást <VersionBadge>{{title}}</VersionBadge>. Nelze ho upravit',
  /** Action that switches from the published perspective to drafts */
  'banners.published.see-draft.action': 'Zobrazit koncept',
  /** Banner shown for non-live-edit documents with a published sibling in the published perspective */
  'banners.published.see-draft.text':
    'Toto je publikovaný dokument. Chcete-li jej upravit, přepněte na koncepty.',
  /** The text for the reload button */
  'banners.reference-changed-banner.reason-changed.reload-button.text': 'Znovu načíst referenci',
  /** The text for the reference change banner if the reason is that the reference has been changed */
  'banners.reference-changed-banner.reason-changed.text':
    'Tato reference byla změněna od doby, co jste ji otevřeli.',
  /** The text for the close button */
  'banners.reference-changed-banner.reason-removed.close-button.text': 'Zavřít referenci',
  /** The text for the reference change banner if the reason is that the reference has been deleted */
  'banners.reference-changed-banner.reason-removed.text':
    'Tato reference byla odstraněna od doby, co jste ji otevřeli.',
  /** The text that appears for the action button to add the current document to the global bundle, this happens when user is viewing an anonymous bundle */
  'banners.release.action.add-to-bundle': 'Přidat do bundle',
  /** The text that appears for the action button to add the current document to the global release */
  'banners.release.action.add-to-release': 'Přidat do vydání',
  /** The text that appears for the action button to add the current document to the global release */
  'banners.release.action.open-to-edit': 'Otevřít release k úpravě',
  /** Toast description in case an error occurs when adding a document to a release  */
  'banners.release.error.description':
    'Při přidávání dokumentu do release došlo k chybě: {{message}}',
  /** Toast title in case an error occurs when adding a document to a release  */
  'banners.release.error.title': 'Chyba při přidávání dokumentu do release',
  /** The kind of an agent bundle, before its chip in the not-in-release banner */
  'banners.release.lead.bundle': 'balíčku',
  /**
   * The word before a release's chip in the release banners ("the release [Winter sale]"). The chip renders it on one line
   * with the name, so the sentences leave it out.
   */
  'banners.release.lead.release': 'vydání',
  /** The text for the banner that appears when a document only has versions but is in a draft or published pinned release */
  'banners.release.navigate-to-edit-description': 'Dokument existuje pouze ve',
  /** The text for the banner that appears when a document only has versions but is in a draft or published pinned release */
  'banners.release.navigate-to-edit-description-end_few': undefined, // 'releases'
  /** The text for the banner that appears when a document only has versions but is in a draft or published pinned release */
  'banners.release.navigate-to-edit-description-end_many': undefined, // 'releases'
  /** The text for the banner that appears when a document only has versions but is in a draft or published pinned release */
  'banners.release.navigate-to-edit-description-end_one': 'release',
  /** The text for the banner that appears when a document only has versions but is in a draft or published pinned release */
  'banners.release.navigate-to-edit-description-end_other': 'release',
  /** The text for the banner that appears when there are multiple versions but no drafts or published, more than one extra releases */
  'banners.release.navigate-to-edit-description-multiple_few': undefined, // 'This document is part of the <VersionBadge/> release and {{count}} more releases'
  /** The text for the banner that appears when there are multiple versions but no drafts or published, more than one extra releases */
  'banners.release.navigate-to-edit-description-multiple_many': undefined, // 'This document is part of the <VersionBadge/> release and {{count}} more releases'
  /** The text for the banner that appears when there are multiple versions but no drafts or published, only one extra releases */
  'banners.release.navigate-to-edit-description-multiple_one':
    'Tento dokument je součástí <VersionBadge/> release a {{count}} dalšího release.',
  /** The text for the banner that appears when there are multiple versions but no drafts or published, more than one extra releases */
  'banners.release.navigate-to-edit-description-multiple_other':
    'Tento dokument je součástí <VersionBadge/> release a {{count}} dalších release',
  /** The text for the banner that appears when a document is not part of any release
   * @deprecated – no longer in use
   * */
  'banners.release.navigate-to-edit-description-none':
    'Tento dokument není součástí žádného vydání',
  /** The text for the banner that appears when a document only has one version but is in a draft or published pinned release */
  'banners.release.navigate-to-edit-description-single':
    'Tento dokument je součástí <VersionBadge/> release',
  /** The text for the banner that appears when a document is not in the current global release */
  'banners.release.not-in-release': 'Není ve vydání <VersionBadge>{{title}}</VersionBadge>.',
  /** The not-in-release banner with Variants on, for a scheduled release: it can't take new documents, so there is no "yet" */
  'banners.release.not-in-release-scheduled':
    'Tento dokument není v <VersionBadge>{{title}}</VersionBadge>.',
  /** The not-in-release banner with Variants on: the chip carries the kind ("release") before the name */
  'banners.release.not-in-release-yet':
    'Tento dokument zatím není v <VersionBadge>{{title}}</VersionBadge>.',
  /** Description of toast that will appear in case of latency between the user adding a document to a release and the UI reflecting it */
  'banners.release.waiting.description':
    'Vyčkejte prosím, než bude dokument přidán do release. Nemělo by to trvat déle než několik sekund.',
  /** Title of toast that will appear in case of latency between the user adding a document to a release and the UI reflecting it */
  'banners.release.waiting.title': 'Přidávání dokumentu do release…',
  /** The text for the revision not found banner */
  'banners.revision-not-found.description':
    'Nemohli jsme najít vybranou revizi dokumentu, prosím vyberte jiný záznam ze seznamu historie.',
  /** The text content for the scheduled draft override banner */
  'banners.scheduled-draft-override-banner.text':
    'Pro tento dokument existuje naplánovaný koncept. Pokud nyní publikujete změny, budou přepsány, když se naplánování spustí.',
  /** The text content for the unpublished document banner when is part of a release */
  'banners.unpublished-release-banner.text':
    'Publikace tohoto dokumentu bude zrušena v rámci vydání <VersionBadge>{{title}}</VersionBadge>.',
  /** The text content for the unpublished document banner letting the user know that the current published version is being shown */
  'banners.unpublished-release-banner.text-with-published':
    'Zobrazuje se aktuální <strong>publikovaná</strong> verze:',
  /** The text that appears for the action button to add the current document to the selected variant */
  'banners.variant.action.add-to-variant': 'Vytvořit variantu',
  /** The action on the variant-not-found banner: clears the selected variant, back to the Default content */
  'banners.variant.action.back-to-default': 'Zpět na výchozí',
  /**
   * The variant banner's action while the document inventory is open: a link at the end of the
   * banner's sentence that opens the inventory's Create variant form, filled in for the variant
   */
  'banners.variant.action.create-in-document-inventory': 'Vytvořte ji v přehledu dokumentů.',
  /** The action on the banner of a scheduled (locked) release: opens the release in the Releases tool */
  'banners.variant.action.open-release': 'Otevřít vydání',
  /** The action on the Published banner when the selected variant has a draft: switches to Drafts, keeping the variant */
  'banners.variant.action.switch-to-drafts': 'Přepnout na koncepty',
  /**
   * The text for the banner that appears when the selected variant matches no variant definition
   * @deprecated no longer in use
   */
  'banners.variant.definition-not-found':
    'Vybraná varianta <VariantName>{{name}}</VariantName> nebyla nalezena.',
  /** The text for the banner that appears when the selected variant matches no variant definition (it was deleted, or the URL names one that never existed) */
  'banners.variant.definition-not-found-unknown': 'Vybraná varianta již neexistuje.',
  /** Toast description in case an error occurs when adding a document to a variant */
  'banners.variant.error.description':
    'Při přidávání dokumentu do varianty došlo k chybě: {{message}}',
  /** Toast title in case an error occurs when adding a document to a variant */
  'banners.variant.error.title': 'Chyba při přidávání dokumentu do varianty',
  /**
   * Added after the variant banner's sentence while the Create variant form in the document
   * inventory is open for the variant: the banner drops its own Create action and points to the
   * form instead
   */
  'banners.variant.finish-in-document-inventory': 'Dokončete její vytvoření v přehledu dokumentů.',
  /** The word before a variant's chip in the variant banners ("the variant [Alpha]"), kept on one line with the chip */
  'banners.variant.lead.variant': 'variantu',
  /**
   * The text for the banner that appears when a document is not in the selected variant
   * @deprecated no longer in use. Kept with its original tags: published translations still carry
   * them, so reusing the key with other tags would break those locales.
   */
  'banners.variant.not-in-variant':
    'Pro <VariantBadge>{{variantTitle}}</VariantBadge> neexistuje žádný dokument varianty <PerspectiveTitle>{{perspectiveTitle}}</PerspectiveTitle>.',
  /**
   * The text for the banner that appears in Drafts when the document has no draft for the selected variant.
   * `VariantBadge` renders the word "variant" and the variant's chip.
   */
  'banners.variant.not-in-variant-drafts':
    'Tento dokument zatím nemá koncept pro <VariantBadge>{{variantTitle}}</VariantBadge>. Chcete-li začít upravovat, vytvořte jej.',
  /** The variant banner in a scheduled release, which is locked. `ReleaseBadge` renders the word "release" and the release's chip */
  'banners.variant.not-in-variant-locked-release':
    'Naplánované <ReleaseBadge>{{releaseTitle}}</ReleaseBadge> je uzamčeno. Zrušte jeho naplánování, abyste mohli přidat verzi pro <VariantBadge>{{variantTitle}}</VariantBadge>.',
  /** The variant banner in Published, for a document without Drafts (live edit, or drafts off): the variant is created in place */
  'banners.variant.not-in-variant-published':
    'Tento dokument zatím nemá publikovanou verzi pro <VariantBadge>{{variantTitle}}</VariantBadge>. Chcete-li začít upravovat, vytvořte ji.',
  /** The variant banner in Published when the variant has no draft either: the action creates the draft and switches to Drafts */
  'banners.variant.not-in-variant-published-create-in-drafts':
    'Tento dokument zatím nemá publikovanou verzi pro <VariantBadge>{{variantTitle}}</VariantBadge>. Chcete-li začít upravovat, vytvořte ji v <DraftsBadge>{{draftsTitle}}</DraftsBadge>.',
  /** The variant banner in Published when the variant has a draft: the action switches to Drafts */
  'banners.variant.not-in-variant-published-switch-to-drafts':
    'Tento dokument zatím nemá publikovanou verzi pro <VariantBadge>{{variantTitle}}</VariantBadge>. Jeho koncept je v <DraftsBadge>{{draftsTitle}}</DraftsBadge>.',
  /** The variant banner in an open release (at a time, not yet scheduled) when the document has no version for the variant in it */
  'banners.variant.not-in-variant-release':
    'Tento dokument zatím nemá verzi pro <VariantBadge>{{variantTitle}}</VariantBadge> v <ReleaseBadge>{{releaseTitle}}</ReleaseBadge>. Chcete-li začít upravovat, vytvořte ji.',
  /** The variant banner in an ASAP release */
  'banners.variant.not-in-variant-release-asap':
    'Tento dokument zatím nemá verzi pro <VariantBadge>{{variantTitle}}</VariantBadge> v ASAP <ReleaseBadge>{{releaseTitle}}</ReleaseBadge>. Chcete-li začít upravovat, vytvořte ji.',
  /** The variant banner in an undecided release */
  'banners.variant.not-in-variant-release-undecided':
    'Tento dokument zatím nemá verzi pro <VariantBadge>{{variantTitle}}</VariantBadge> v nerozhodnutém <ReleaseBadge>{{releaseTitle}}</ReleaseBadge>. Chcete-li začít upravovat, vytvořte ji.',
  /**
   * The variant banner's sentence in Drafts without its instruction, followed by the link into the
   * document inventory while the inventory is open
   */
  'banners.variant.statement.no-draft':
    'Tento dokument zatím nemá koncept pro <VariantBadge>{{variantTitle}}</VariantBadge>.',
  /** The variant banner's sentence in Published without its instruction, followed by the link into the document inventory */
  'banners.variant.statement.no-published-version':
    'Tento dokument zatím nemá publikovanou verzi pro <VariantBadge>{{variantTitle}}</VariantBadge>.',
  /** The variant banner's sentence in an open release without its instruction, followed by the link into the document inventory */
  'banners.variant.statement.no-release-version':
    'Tento dokument zatím nemá verzi pro <VariantBadge>{{variantTitle}}</VariantBadge> v <ReleaseBadge>{{releaseTitle}}</ReleaseBadge>.',
  /** The variant banner's sentence in an ASAP release without its instruction, followed by the link into the document inventory */
  'banners.variant.statement.no-release-version-asap':
    'Tento dokument zatím nemá verzi pro <VariantBadge>{{variantTitle}}</VariantBadge> v ASAP <ReleaseBadge>{{releaseTitle}}</ReleaseBadge>.',
  /** The variant banner's sentence in an undecided release without its instruction, followed by the link into the document inventory */
  'banners.variant.statement.no-release-version-undecided':
    'Tento dokument zatím nemá verzi pro <VariantBadge>{{variantTitle}}</VariantBadge> v nerozhodnutém <ReleaseBadge>{{releaseTitle}}</ReleaseBadge>.',
  /** Description of toast that will appear while the document is added to the variant */
  'banners.variant.waiting.description':
    'Chvíli strpení, dokument se přidává do varianty. Nemělo by to trvat déle než několik sekund.',
  /** Title of toast that will appear while the document is added to the variant */
  'banners.variant.waiting.title': 'Přidávání dokumentu do varianty…',

  /** Browser/tab title when creating a new document of a given type */
  'browser-document-title.new-document': 'Nový {{schemaType}}',
  /** Browser/tab title when editing a document where the title cannot be resolved from preview configuration */
  'browser-document-title.untitled-document': 'Bez názvu',

  /** The action menu button aria-label */
  'buttons.action-menu-button.aria-label': 'Otevřít akce dokumentu',
  /** The action menu button tooltip */
  'buttons.action-menu-button.tooltip': 'Akce dokumentu',
  /** The aria-label for the collapse pane button on the document panel header */
  'buttons.focus-pane-button.aria-label.collapse': 'Ukončit režim zaměření (zobrazit navigaci)',
  /** The aria-label for the focus pane button on the document panel header */
  'buttons.focus-pane-button.aria-label.focus': 'Vstoupit do režimu zaměření (skrýt navigaci)',
  /** The tooltip for the collapse pane button on the document panel header */
  'buttons.focus-pane-button.tooltip.collapse': 'Ukončit režim zaměření',
  /** The tooltip for the focus pane button on the document panel header */
  'buttons.focus-pane-button.tooltip.focus': 'Vstoupit do režimu zaměření',
  /** The aria-label for the split pane button on the document panel header */
  'buttons.split-pane-button.aria-label': 'Rozdělit panel vpravo',
  /** The tool tip for the split pane button on the document panel header */
  'buttons.split-pane-button.tooltip': 'Rozdělit panel vpravo',
  /** The title for the close button on the split pane on the document panel header */
  'buttons.split-pane-close-button.title': 'Zavřít rozdělený panel',
  /** The title for the close group button on the split pane on the document panel header */
  'buttons.split-pane-close-group-button.title': 'Zavřít skupinu panelů',

  /** The text for the canvas linked banner action button */
  'canvas.banner.edit-in-canvas-action': 'Upravit v Canvas',
  /** The text for the canvas linked banner when the document in editable mode*/
  'canvas.banner.editable.linked-text': 'Tento dokument lze upravovat v Canvas.',
  /** The description for the canvas linked banner popover in editable mode*/
  'canvas.banner.editable.popover-description':
    'Canvas vám umožňuje psát volně a poté aktualizovat obsah ve Studiu bez ručního kopírování polí po polích.',
  /** The heading for the canvas linked banner popover in editable mode*/
  'canvas.banner.editable.popover-heading': 'Svobodné psaní',
  /** The text for the canvas linked banner when the document is a draft */
  'canvas.banner.linked-text.draft': 'Tento koncept dokumentu je propojen s Canvas',
  /** The text for the canvas linked banner when the document is a live document */
  'canvas.banner.linked-text.published': 'Tento živý dokument je propojen s Canvas',
  /** The text for the canvas linked banner when the document is a version document */
  'canvas.banner.linked-text.version': 'Tato verze dokumentu je propojena s Canvas',
  /** The text for the canvas linked banner popover button */
  'canvas.banner.popover-button-text': 'Zjistit více',
  /** The description for the canvas linked banner popover */
  'canvas.banner.popover-description':
    'Canvas vám umožňuje tvořit v editoru s volnou formou, který se automaticky mapuje zpět do Studia jako strukturovaný obsah - jak píšete.',
  /** The heading for the canvas linked banner popover */
  'canvas.banner.popover-heading': 'Autorství s myšlenkou na prvním místě',

  /** The description for the changes banner */
  'changes.banner.description':
    'Zobrazuje historii pro verzi <strong>{{perspective}}</strong> tohoto dokumentu.',
  /** The tooltip for the changes banner */
  'changes.banner.tooltip':
    'Tento pohled ukazuje změny, které nastaly ve specifické verzi tohoto dokumentu. Vyberte jinou verzi, abyste viděli její změny',
  /** The label used in the changes inspector for the from selector */
  'changes.from.label': 'Od',
  'changes.tab.history': 'Historie',
  'changes.tab.review-changes': 'Zkontrolovat změny',
  /** The label used in the changes inspector for the to selector */
  'changes.to.label': 'Do',

  /** The error message shown when the specified document comparison mode is not supported */
  'compare-version.error.invalidModeParam':
    '"{{input}}" není podporovaný režim porovnání dokumentů.',
  /** The error message shown when the next document for comparison could not be extracted from the URL */
  'compare-version.error.invalidNextDocumentParam': 'Parametr pro další dokument je neplatný.',
  /** The error message shown when the document comparison URL could not be parsed */
  'compare-version.error.invalidParams.title': 'Nelze porovnat dokumenty',
  /** The error message shown when the previous document for comparison could not be extracted from the URL */
  'compare-version.error.invalidPreviousDocumentParam':
    'Parametr pro předchozí dokument je neplatný.',
  /** The error message shown when releases failed to load */
  'compare-version.error.loadReleases.title': 'Nepodařilo se načíst vydání',
  /** The error message shown when document versions or variants failed to load */
  'compare-version.error.loadVersions.title': 'Načtení verzí se nezdařilo',

  /** The title used when comparing versions of a document, with Content Variants on */
  'compare-versions.comparison-view.title': 'Zobrazení porovnání',
  /** The next side of Compare versions before a version is picked to compare with */
  'compare-versions.empty.description': 'Výše vyberte verzi, se kterou chcete porovnávat',
  /** The text for the tooltip when the "Compare versions" action for a document is disabled */
  'compare-versions.menu-item.disabled-reason':
    'Neexistují žádné další verze tohoto dokumentu ke srovnání.',
  /** The text for the "Compare versions" action for a document */
  'compare-versions.menu-item.title': 'Porovnat verze',
  /** A side of Compare versions whose version no longer exists */
  'compare-versions.missing-version': 'Tato verze již neexistuje. Výše vyberte jinou.',
  /** A side's picker in Compare versions when the URL names a version that does not exist */
  'compare-versions.picker.missing': 'Chybějící verze',
  /** The next side's picker in Compare versions before a version is picked */
  'compare-versions.picker.placeholder': 'Vyberte verzi',
  /** The label before the right side's picker in Compare versions: the version whose changes are marked */
  'compare-versions.side.compared': 'Porovnává se s',
  /** The label before the left side's picker in Compare versions: the version the other side is compared against */
  'compare-versions.side.reference': 'Reference',
  /** The string used to label draft documents */
  'compare-versions.status.draft': 'Koncept',
  /** The string used to label published documents */
  'compare-versions.status.published': 'Publikováno',
  /** The title used when comparing versions of a document */
  'compare-versions.title': 'Porovnání verzí',

  /** The text in the "Cancel" button in the confirm delete dialog that cancels the action and closes the dialog */
  'confirm-delete-dialog.cancel-button.text': 'Zrušit',
  /** Used in `confirm-delete-dialog.cdr-summary.title` */
  'confirm-delete-dialog.cdr-summary.document-count_few': undefined, // '{{count}} documents'
  /** Used in `confirm-delete-dialog.cdr-summary.title` */
  'confirm-delete-dialog.cdr-summary.document-count_many': undefined, // '{{count}} documents'
  /** Used in `confirm-delete-dialog.cdr-summary.title` */
  'confirm-delete-dialog.cdr-summary.document-count_one': '1 dokument',
  /** Used in `confirm-delete-dialog.cdr-summary.title` */
  'confirm-delete-dialog.cdr-summary.document-count_other': '{{count}} dokumentů',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'confirm-delete-dialog.cdr-summary.subtitle_few': undefined, // 'Datasets: {{datasets}}'
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'confirm-delete-dialog.cdr-summary.subtitle_many': undefined, // 'Datasets: {{datasets}}'
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'confirm-delete-dialog.cdr-summary.subtitle_one': 'Dataset: {{datasets}}',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'confirm-delete-dialog.cdr-summary.subtitle_other': 'Datasety: {{datasets}}',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'confirm-delete-dialog.cdr-summary.subtitle_unavailable_few': undefined, // 'Unavailable datasets'
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'confirm-delete-dialog.cdr-summary.subtitle_unavailable_many': undefined, // 'Unavailable datasets'
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'confirm-delete-dialog.cdr-summary.subtitle_unavailable_one': 'Nedostupný dataset',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'confirm-delete-dialog.cdr-summary.subtitle_unavailable_other': 'Nedostupné datasety',
  /** The text that appears in the title `<summary>` that includes the list of CDRs (plural) */
  'confirm-delete-dialog.cdr-summary.title_few': undefined, // '{{documentCount}} in {{count}} datasets'
  /** The text that appears in the title `<summary>` that includes the list of CDRs (plural) */
  'confirm-delete-dialog.cdr-summary.title_many': undefined, // '{{documentCount}} in {{count}} datasets'
  /** The text that appears in the title `<summary>` that includes the list of CDRs (singular) */
  'confirm-delete-dialog.cdr-summary.title_one': '{{documentCount}} v jiném datasetu',
  /** The text that appears in the title `<summary>` that includes the list of CDRs (plural) */
  'confirm-delete-dialog.cdr-summary.title_other': '{{documentCount}} v {{count}} datasety',
  /** Appears when hovering over the copy button to copy */
  'confirm-delete-dialog.cdr-table.copy-id-button.tooltip': 'Zkopírovat ID do schránky',
  /** The header for the dataset column in the list of cross-dataset references found */
  'confirm-delete-dialog.cdr-table.dataset.label': 'Dataset',
  /** The header for the document ID column in the list of cross-dataset references found */
  'confirm-delete-dialog.cdr-table.document-id.label': 'ID dokumentu',
  /** The toast title when the copy button has been clicked but copying failed */
  'confirm-delete-dialog.cdr-table.id-copied-toast.title-failed': 'Kopírování ID dokumentu selhalo',
  /** The header for the project ID column in the list of cross-dataset references found */
  'confirm-delete-dialog.cdr-table.project-id.label': 'ID projektu',
  /** The text in the "Delete anyway" button in the confirm delete dialog that confirms the action */
  'confirm-delete-dialog.confirm-anyway-button.text_delete': 'Smazat přesto',
  /** The text in the "Delete anyway" button when the document has multiple versions */
  'confirm-delete-dialog.confirm-anyway-button.text_delete_few': undefined, // 'Delete all versions anyway'
  /** The text in the "Delete anyway" button when the document has multiple versions */
  'confirm-delete-dialog.confirm-anyway-button.text_delete_many': undefined, // 'Delete all versions anyway'
  /** The text in the "Delete anyway" button when the document only has a single version */
  'confirm-delete-dialog.confirm-anyway-button.text_delete_one': 'Přesto smazat',
  /** The text in the "Delete anyway" button when the document has multiple versions */
  'confirm-delete-dialog.confirm-anyway-button.text_delete_other': 'Přesto smazat všechny verze',
  /** The text in the "Unpublish anyway" button in the confirm delete dialog that confirms the action */
  'confirm-delete-dialog.confirm-anyway-button.text_unpublish': 'Zrušit publikaci přesto',
  /** The text in the "Delete now" button in the confirm delete dialog that confirms the action */
  'confirm-delete-dialog.confirm-button.text_delete': 'Smazat nyní',
  /** The text in the "Delete now" button when the document has multiple versions */
  'confirm-delete-dialog.confirm-button.text_delete_few': undefined, // 'Delete all versions'
  /** The text in the "Delete now" button when the document has multiple versions */
  'confirm-delete-dialog.confirm-button.text_delete_many': undefined, // 'Delete all versions'
  /** The text in the "Delete now" button when the document only has a single version */
  'confirm-delete-dialog.confirm-button.text_delete_one': 'Smazat dokument',
  /** The text in the "Delete now" button when the document has multiple versions */
  'confirm-delete-dialog.confirm-button.text_delete_other': 'Smazat všechny verze',
  /** The text in the "Unpublish now" button in the confirm delete dialog that confirms the action */
  'confirm-delete-dialog.confirm-button.text_unpublish': 'Zrušit publikaci nyní',
  /** If no referring documents are found, this text appears above the cancel and confirmation buttons */
  'confirm-delete-dialog.confirmation.text_delete':
    'Jste si jisti, že chcete smazat „<DocumentTitle/>“?',
  /** The confirmation text when the document has multiple versions */
  'confirm-delete-dialog.confirmation.text_delete_few': undefined, // 'Are you sure you want to delete all the versions of this document?'
  /** The confirmation text when the document has multiple versions */
  'confirm-delete-dialog.confirmation.text_delete_many': undefined, // 'Are you sure you want to delete all the versions of this document?'
  /** The confirmation text when the document only has a single version */
  'confirm-delete-dialog.confirmation.text_delete_one': 'Opravdu chcete smazat tento dokument?',
  /** The confirmation text when the document has multiple versions */
  'confirm-delete-dialog.confirmation.text_delete_other':
    'Opravdu chcete smazat všechny verze tohoto dokumentu?',
  /** If no referring documents are found, this text appears above the cancel and confirmation buttons */
  'confirm-delete-dialog.confirmation.text_unpublish':
    'Jste si jisti, že chcete zrušit publikaci „<DocumentTitle/>“?',
  /** The text body of the error dialog. */
  'confirm-delete-dialog.error.message.text': 'Při načítání odkazujících dokumentů došlo k chybě.',
  /** The text in the retry button of the confirm delete dialog if an error occurred. */
  'confirm-delete-dialog.error.retry-button.text': 'Zkusit znovu',
  /** The header of the confirm delete dialog if an error occurred while the confirm delete dialog was open. */
  'confirm-delete-dialog.error.title.text': 'Chyba',
  /** The header of the confirm delete dialog */
  'confirm-delete-dialog.header.text_delete': 'Smazat dokument?',
  /** The header of the confirm delete dialog */
  'confirm-delete-dialog.header.text_unpublish': 'Zrušit publikaci dokumentu?',
  /** The text that appears while the referring documents are queried */
  'confirm-delete-dialog.loading.text': 'Hledání odkazujících dokumentů…',
  /** Shown if there are references to other documents but the user does not have the permission to see the relevant document IDs */
  'confirm-delete-dialog.other-reference-count.title_few': undefined, // '{{count}} other references not shown'
  /** Shown if there are references to other documents but the user does not have the permission to see the relevant document IDs */
  'confirm-delete-dialog.other-reference-count.title_many': undefined, // '{{count}} other references not shown'
  /** Shown if there are references to other documents but the user does not have the permission to see the relevant document IDs */
  'confirm-delete-dialog.other-reference-count.title_one': '1 další odkaz není zobrazen',
  /** Shown if there are references to other documents but the user does not have the permission to see the relevant document IDs */
  'confirm-delete-dialog.other-reference-count.title_other':
    '{{count}} dalších referencí není zobrazeno',
  /** Text in the tooltip of this component if hovering over the info icon */
  'confirm-delete-dialog.other-reference-count.tooltip':
    'Nemůžeme zobrazit metadata pro tyto reference kvůli chybějícímu přístupovému tokenu pro související datasety.',
  /** Appears when unable to render a document preview in the referring document list */
  'confirm-delete-dialog.preview-item.preview-unavailable.subtitle': 'ID: {{documentId}}',
  /** Appears when unable to render a document preview in the referring document list */
  'confirm-delete-dialog.preview-item.preview-unavailable.title': 'Náhled není k dispozici',
  /** Warns the user of affects to other documents if the action is confirmed (delete) */
  'confirm-delete-dialog.referential-integrity-disclaimer.text_delete':
    'Pokud smažete tento dokument, dokumenty, které na něj odkazují, již nebudou moci získat přístup.',
  /** Warns the user of affects to other documents if the action is confirmed (unpublish) */
  'confirm-delete-dialog.referential-integrity-disclaimer.text_unpublish':
    'Pokud zrušíte publikaci tohoto dokumentu, dokumenty, které na něj odkazují, již nebudou moci získat přístup.',
  /** Tells the user the count of how many other referring documents there are before listing them. (plural) */
  'confirm-delete-dialog.referring-document-count.text_few': undefined, // '{{count}} documents refer to “<DocumentTitle/>”'
  /** Tells the user the count of how many other referring documents there are before listing them. (plural) */
  'confirm-delete-dialog.referring-document-count.text_many': undefined, // '{{count}} documents refer to “<DocumentTitle/>”'
  /** Tells the user the count of how many other referring documents there are before listing them. (singular) */
  'confirm-delete-dialog.referring-document-count.text_one':
    '1 dokument odkazuje na „<DocumentTitle/>“',
  /** Tells the user the count of how many other referring documents there are before listing them. (plural) */
  'confirm-delete-dialog.referring-document-count.text_other':
    '{{count}} dokumentů odkazuje na „<DocumentTitle/>“',
  /** Describes the list of documents that refer to the one trying to be deleted (delete) */
  'confirm-delete-dialog.referring-documents-descriptor.text_delete':
    'Možná nebudete moci smazat „<DocumentTitle/>“, protože na něj odkazují následující dokumenty:',
  /** Describes the list of documents that refer to the one trying to be deleted (unpublish) */
  'confirm-delete-dialog.referring-documents-descriptor.text_unpublish':
    'Možná nebudete moci zrušit publikaci „<DocumentTitle/>“, protože na něj odkazují následující dokumenty:',

  /** The text for the cancel button in the confirm dialog used in document action shortcuts if none is provided */
  'confirm-dialog.cancel-button.fallback-text': 'Zrušit',
  /** The text for the confirm button in the confirm dialog used in document action shortcuts if none is provided */
  'confirm-dialog.confirm-button.fallback-text': 'Potvrdit',

  /** For the default structure definition, the title for the "Content" pane */
  'default-definition.content-title': 'Obsah',

  /** The text shown if there was an error while getting the document's title via a preview value */
  'doc-title.error.text': 'Chyba: {{errorMessage}}',
  /** The text shown if the preview value for a document is non-existent or empty */
  'doc-title.fallback.text': 'Bez názvu',
  /** The text shown if a document's title via a preview value cannot be determined due to an unknown schema type */
  'doc-title.unknown-schema-type.text': 'Neznámý typ schématu: {{schemaType}}',

  /** Accessibility label for the close button of the "Inspect" inspector */
  'document-inspector.close-button.aria-label': 'Zavřít inspektor',
  /** Tooltip text shown for the close button of the document inspector */
  'document-inspector.close-button.tooltip': 'Zavřít',
  /** Accessibility label and tooltip of the button on the top line of the "Inspect" inspector, which copies the whole document */
  'document-inspector.copy-document-button.label': 'Kopírovat dokument',
  /** Accessibility label and tooltip of the button of a line in the "Inspect" inspector, right after it copied the line's value */
  'document-inspector.copy-value-button.copied': 'Zkopírováno',
  /** Accessibility label and tooltip of the button that copies the value of a line in the "Inspect" inspector */
  'document-inspector.copy-value-button.label': 'Kopírovat hodnotu',
  /** Title of the toast shown when the "Inspect" inspector could not copy a line's value */
  'document-inspector.copy-value-toast.title-failed': 'Hodnotu se nepodařilo zkopírovat',
  /**
   * The title shown in the dialog header, when inspecting a valid document
   * @deprecated no longer in use
   */
  'document-inspector.dialog.title': 'Inspekce <DocumentTitle/>',
  /**
   * The title shown in the dialog header, when the document being inspected is not created yet/has no value
   * @deprecated no longer in use
   */
  'document-inspector.dialog.title-no-value': 'Bez hodnoty',
  /** Accessibility label for the close button shown when an inspector panel failed to render */
  'document-inspector.error.close-button.aria-label': 'Zavřít panel',
  /** Text explaining that the inspector panel failed to render */
  'document-inspector.error.description': 'Při vykreslování tohoto panelu došlo k chybě.',
  /** Label for the button that attempts to render the inspector panel again */
  'document-inspector.error.retry-button.text': 'Zkusit znovu',
  /** The title shown in the inspector panel header when the panel failed to render */
  'document-inspector.error.title': 'Něco se pokazilo',
  /** Title of the "Inspect" inspector, shown in its header and in the menu item that opens it */
  'document-inspector.menu-item.title': 'Inspekce',
  /** the placeholder text for the search input of the "Inspect" inspector */
  'document-inspector.search.placeholder': 'Hledat',
  /** The "parsed" view mode, meaning the JSON is searchable, collapsible etc */
  'document-inspector.view-mode.parsed': 'Zpracované',
  /** The "raw" view mode, meaning the JSON is presented syntax-highlighted, but with no other features - optimal for copying */
  'document-inspector.view-mode.raw-json': 'Surový JSON',

  /** Placeholder of the filter input in the variants and releases menus of the document header */
  'document-panel-navigation.filter-placeholder': 'Najít',
  /** Label of the releases menu trigger in the document header when no release is selected */
  'document-panel-navigation.releases.button.text': 'Releases',
  /** Placeholder of the search field in the releases menu of the document header */
  'document-panel-navigation.releases.filter-placeholder': 'Hledat releases…',
  /** A scheduled release in the releases menu of the document header: its title and publish date */
  'document-panel-navigation.releases.item.title-with-date': '{{title}} · {{date}}',
  /** Section header listing the releases the document can be added to, when it is in none yet */
  'document-panel-navigation.releases.section.add-to': 'Přidat tento dokument do',
  /** Section header listing the releases the document can be added to, below the ones it is already in */
  'document-panel-navigation.releases.section.add-to-more': 'Přidat do dalších releases',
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
  'document-panel-navigation.releases.section.in-releases_one': 'V {{count}} release',
  /**
   * Section header listing the releases the document has a version in
   * @deprecated no longer in use
   */
  'document-panel-navigation.releases.section.in-releases_other': 'Ve {{count}} releases',
  /**
   * Tooltip on the "In 0 releases" section header of the releases menu in the document header
   * @deprecated no longer in use
   */
  'document-panel-navigation.releases.section.no-releases-tooltip':
    'Tento dokument zatím není v žádném release. Vyberte některý níže a přidejte ho.',
  /**
   * Section header listing the releases the document has no version in
   * @deprecated no longer in use
   */
  'document-panel-navigation.releases.section.other': 'Další releases',
  /** Section header listing the releases the document has a version in, with how many */
  'document-panel-navigation.releases.section.with-document': undefined, // 'Releases with this document ({{count}})'
  /** Label of the scheduled drafts menu trigger in the document header when none is open */
  'document-panel-navigation.scheduled-drafts.button.text': 'Naplánované koncepty',
  /** Placeholder of the search field in the scheduled drafts menu of the document header */
  'document-panel-navigation.scheduled-drafts.filter-placeholder': 'Hledat naplánované koncepty…',
  /** Section header listing the dates the scheduled drafts of the document go out */
  'document-panel-navigation.scheduled-drafts.section.scheduled-for': 'Naplánováno na',
  /** Label of the variants menu trigger in the document header when no variant is selected */
  'document-panel-navigation.variants.button.text': 'Varianty',
  /** Placeholder of the search field in the variants menu of the document header */
  'document-panel-navigation.variants.filter-placeholder': 'Hledat definice variant…',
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
  'document-panel-navigation.variants.section.has-variants_one': 'Má {{count}} variantu',
  /**
   * Section header listing the variants the document has versions in
   * @deprecated no longer in use
   */
  'document-panel-navigation.variants.section.has-variants_other': 'Má {{count}} variant',
  /**
   * Tooltip on the "Has no variants" section header of the variants menu in the document header
   * @deprecated no longer in use
   */
  'document-panel-navigation.variants.section.no-variants-tooltip':
    'Tento dokument zatím nemá žádné varianty. Vyberte níže jednu a vytvořte variantu',
  /** Section header listing the variants the document has versions in, with how many */
  'document-panel-navigation.variants.section.of-document': undefined, // 'Variants of this document ({{count}})'
  /** Section header listing the variants the document has no version in */
  'document-panel-navigation.variants.section.other': 'Další varianty',
  /** Tooltip on the version count of a variants menu item. `{{bundles}}` lists the bundle titles */
  'document-panel-navigation.variants.versions-tooltip_few': undefined, // '{{count}} versions: {{bundles}}'
  /** Tooltip on the version count of a variants menu item. `{{bundles}}` lists the bundle titles */
  'document-panel-navigation.variants.versions-tooltip_many': undefined, // '{{count}} versions: {{bundles}}'
  /** Tooltip on the version count of a variants menu item. `{{bundles}}` lists the bundle titles */
  'document-panel-navigation.variants.versions-tooltip_one': '{{count}} verze: {{bundles}}',
  /** Tooltip on the version count of a variants menu item. `{{bundles}}` lists the bundle titles */
  'document-panel-navigation.variants.versions-tooltip_other': '{{count}} verzí: {{bundles}}',

  /** The text for when a form is hidden */
  'document-view.form-view.form-hidden': 'Tento formulář je skrytý',
  /** Fallback title shown when a form title is not provided */
  'document-view.form-view.form-title-fallback': 'Nepojmenované',
  /** The text for when the form view is loading a document */
  'document-view.form-view.loading': 'Načítání dokumentu…',
  /** The description of the sync lock toast on the form view */
  'document-view.form-view.sync-lock-toast.description':
    'Vyčkejte, prosím, dokud se dokument synchronizuje. To se obvykle děje ihned po publikaci dokumentu a nemělo by to trvat déle než několik sekund',
  /** The title of the sync lock toast on the form view */
  'document-view.form-view.sync-lock-toast.title': 'Synchronizace dokumentu…',
  /** Description of the toast shown when recent edits haven't synced for a while (still retrying) */
  'document-view.form-view.sync-pending.description':
    'Budeme to zkoušet dál. Vaše změny jsou mezitím uloženy ve vašem prohlížeči.',
  /** Title of the toast shown when recent edits haven't synced for a while (still retrying) */
  'document-view.form-view.sync-pending.title': 'Vaše změny se neukládají',
  /** Description of the toast shown when the connection is back and buffered edits are being submitted */
  'document-view.form-view.sync-recovering.description':
    'Úpravy budou pokračovat, jakmile budou vaše změny uloženy.',
  /** Title of the toast shown when the connection is back and buffered edits are being submitted */
  'document-view.form-view.sync-recovering.title': 'Ukládání vašich změn…',
  /** Description of the toast shown when edits have been unsynced long enough that editing is locked */
  'document-view.form-view.sync-stalled.description':
    'Úpravy jsou pozastaveny, dokud se změny neuloží. Vaše změny jsou uloženy ve vašem prohlížeči, proto nechte tuto záložku otevřenou, zatímco se budeme dál pokoušet o uložení.',
  /** Title of the toast shown when edits have been unsynced long enough that editing is locked */
  'document-view.form-view.sync-stalled.title': 'Vaše změny se stále neukládají',

  /** The description for the document favorite action */
  'document.favorites.add-to-favorites': 'Přidat do oblíbených',
  /** The description for the document unfavorite action */
  'document.favorites.remove-from-favorites': 'Odebrat z oblíbených',
  /** Details about a singleton document */
  'document.singleton.details': 'Toto je singleton dokument s ID "{{documentGroupId}}"',
  /** The label describing singleton documents */
  'document.singleton.label': 'Singleton',

  /** The description for the events inspector when we can't load the document so we default to compare with published */
  'events.compare-with-published.description':
    'Nemůžeme načíst změny pro tento dokument, pravděpodobně kvůli zásadám uchovávání historie vašeho plánu. Zde vidíte, jak se verze <strong>{{version}}</strong> porovnává s <strong>publikovanou</strong> verzí.',
  /** The title for the events inspector when we can't load the document so we default to compare with published */
  'events.compare-with-published.title': 'Porovnání s publikovanou verzí',
  /**The title for the menu items that will be shown when expanding a publish release event to inspect the document */
  'events.inspect.release': 'Prozkoumat dokument <VersionBadge>{{releaseTitle}}</VersionBadge>',
  /**The title for the menu items that will be shown when expanding a publish draft event to inspect the draft document*/
  'events.open.draft': 'Otevřít dokument <VersionBadge>koncept</VersionBadge>',
  /**The title for the menu items that will be shown when expanding a publish release event to inspect the release*/
  'events.open.release': 'Otevřít vydání <VersionBadge>{{releaseTitle}}</VersionBadge>',

  /** The text for the add reference item in the incoming references input */
  'incoming-references-input.add-reference-item': 'Přidat položku',
  /** The aria-label for the incoming references list */
  'incoming-references-input.list-label': 'Příchozí odkazy typu {{type}}',
  /** The text for the no items in the incoming references input */
  'incoming-references-input.no-items': 'Žádné položky',
  /** The text for the reference from in the incoming references input */
  'incoming-references-input.reference-from': 'Odkaz od {{type}}',
  /** The text for the schema type not found in the incoming references input */
  'incoming-references-input.schema-type-not-found': 'Typ schématu {{type}} nebyl nalezen',
  /** The text for the type to search in the incoming references input */
  'incoming-references-input.type-to-search': 'Zadejte pro vyhledávání',
  /** The text for the loading state in the incoming references input */
  'incoming-references-input.types-loading': 'Načítání dokumentů...',
  /** The text for the loading state in the incoming references input */
  'incoming-references-input.types-loading-cross-dataset': 'Načítání dokumentů napříč datasetem...',
  /** The text for the no references defined in the incoming references input */
  'incoming-references-input.types-not-defined':
    'Pro tento typ nejsou definovány žádné příchozí odkazy, více informací naleznete v dokumentaci.',

  /** The text shown if there are no incoming references in the inspector */
  'incoming-references-pane.no-references': 'Žádné příchozí reference nebyly nalezeny.',
  /** The text shown if there are no incoming references for a type */
  'incoming-references-pane.no-references-found': 'Nebyly nalezeny žádné odkazy tohoto typu.',
  /** The text shown if there is no schema type found for a document in the incoming references pane */
  'incoming-references-pane.schema-type-not-found': 'Typ schématu {{type}} nebyl nalezen',

  /** The loading messaging for when the tooltip is still loading permission info */
  'insufficient-permissions-message-tooltip.loading-text': 'Načítání…',

  /** --- Menu items --- */
  /** The menu item group title to use for the Action menu items */
  'menu-item-groups.actions-group': 'Akce',
  /** The menu item group title to use for the Layout menu items */
  'menu-item-groups.layout-group': 'Rozložení',
  /** The menu item group title to use for the Sort menu items */
  'menu-item-groups.sorting-group': 'Řazení',

  /** The menu item title to use the compact view */
  'menu-items.layout.compact-view': 'Kompaktní zobrazení',
  /** The menu item title to use the detailed view */
  'menu-items.layout.detailed-view': 'Detailní zobrazení',
  /** The menu item title that restores the structure-configured default layout */
  'menu-items.layout.restore-default': 'Výchozí zobrazení',
  /** Tooltip shown when the restore-default layout item is disabled (default already in use) */
  'menu-items.layout.restore-default.disabled-reason': 'Výchozí zobrazení je již používáno',
  /** The menu item title to Sort by Created */
  'menu-items.sort-by.created': 'Seřadit podle data vytvoření',
  /** The menu item title to Sort by Last Edited */
  'menu-items.sort-by.last-edited': 'Seřadit podle poslední úpravy',
  /** The menu item title that restores the structure-configured default sort order */
  'menu-items.sort-by.restore-default': 'Výchozí řazení',
  /** Tooltip shown when the restore-default sort item is disabled (default already in use) */
  'menu-items.sort-by.restore-default.disabled-reason': 'Výchozí pořadí řazení je již používáno',

  /** The link text of the no document type screen that appears directly below the subtitle */
  'no-document-types-screen.link-text': 'Zjistěte, jak přidat typ dokumentu →',
  /** The subtitle of the no document type screen that appears directly below the title */
  'no-document-types-screen.subtitle':
    'Prosím, definujte alespoň jeden typ dokumentu ve vašem schématu.',
  /** The title of the no document type screen */
  'no-document-types-screen.title': 'Žádné typy dokumentů',

  /** Text shown on back button visible on smaller breakpoints */
  'pane-header.back-button.text': 'Zpět',
  /** tooltip text (via `title` attribute) for the menu button */
  'pane-header.context-menu-button.tooltip': 'Zobrazit menu',
  /** Appears in a document list pane header if there are more than one option for create. This is the label for that menu */
  'pane-header.create-menu.label': 'Vytvořit',
  /** Tooltip displayed on the create new button in document lists */
  'pane-header.create-new-button.tooltip': 'Vytvořit nový dokument',
  /** The `aria-label` for the disabled button in the pane header if create permissions are granted */
  'pane-header.disabled-created-button.aria-label': 'Nedostatečná oprávnění',

  /** The text shown in the tooltip of pane item previews of documents if there are unpublished edits */
  'pane-item.draft-status.has-draft.tooltip': 'Editováno <RelativeTime/>',
  /** The text shown in the tooltip of pane item previews of documents if there are no unpublished edits */
  'pane-item.draft-status.no-draft.tooltip': 'Žádné nezveřejněné úpravy',
  /** The subtitle tor pane item previews if there isn't a matching schema type found */
  'pane-item.missing-schema-type.subtitle': 'Dokument: <Code>{{documentId}}</Code>',
  /** The title tor pane item previews if there isn't a matching schema type found */
  'pane-item.missing-schema-type.title':
    'Pro typ <Code>{{documentType}}</Code> nebylo nalezeno schéma',
  /** The text shown in the tooltip of pane item previews of documents if there are unpublished edits */
  'pane-item.published-status.has-published.tooltip': 'Publikováno <RelativeTime/>',
  /** The text shown in the tooltip of pane item previews of documents if there are no unpublished edits */
  'pane-item.published-status.no-published.tooltip': 'Žádné nezveřejněné úpravy',

  /** The text used in the document header title if there is an error */
  'panes.document-header-title.error.text': 'Chyba: {{error}}',
  /** The text used in the document header title if creating a new item */
  'panes.document-header-title.new.text': 'Nový {{schemaType}}',
  /** The text used in the document header title if no other title can be determined */
  'panes.document-header-title.untitled.text': 'Bez názvu',
  /** The help text saying that we have given up on automatic retry */
  'panes.document-list-pane.error.max-retries-attempted': undefined, // 'Not automatically retrying after {{count}} unsuccessful attempts.'
  /** The help text saying that we'll retry fetching the document list */
  'panes.document-list-pane.error.retrying': 'Opakujeme pokus…',
  /** The error text on the document list pane */
  'panes.document-list-pane.error.text': 'Chyba: <Code>{{error}}</Code>',
  /** The error text on the document list pane */
  'panes.document-list-pane.error.text.dev': 'Chyba: <Code>{{error}}</Code>',
  /** The error text on the document list pane if the browser appears to be offlline */
  'panes.document-list-pane.error.text.offline': 'Zdá se, že internetové připojení je offline.',
  /** The error title on the document list pane */
  'panes.document-list-pane.error.title': 'Nepodařilo se načíst položky seznamu',
  'panes.document-list-pane.error.will-retry-automatically_few': undefined, // 'Retrying… (#{{count}}).'
  'panes.document-list-pane.error.will-retry-automatically_many': undefined, // 'Retrying… (#{{count}}).'
  /** The help text saying that we'll retry fetching the document list */
  'panes.document-list-pane.error.will-retry-automatically_one': 'Opakujeme pokus…',
  'panes.document-list-pane.error.will-retry-automatically_other': 'Opakujeme pokus… (#{{count}}).',
  /** The text of the document list pane if more than a maximum number of documents are returned */
  'panes.document-list-pane.max-items.text': 'Zobrazuje se maximálně {{limit}} dokumentů',
  /** The text of the document list pane if no documents are found for a specified type */
  'panes.document-list-pane.no-documents-of-type.text': 'Žádné dokumenty tohoto typu',
  /** The text of the document list pane if no documents are found */
  'panes.document-list-pane.no-documents.text': 'Nebyly nalezeny žádné výsledky',
  /** The text of the document list pane if no documents are found matching specified criteria */
  'panes.document-list-pane.no-matching-documents.text':
    'Nebyly nalezeny žádné odpovídající dokumenty',
  /** The search input for the search input on the document list pane */
  'panes.document-list-pane.reconnecting': 'Pokus o opětovné připojení…',
  /** The aria-label for the search input on the document list pane */
  'panes.document-list-pane.search-input.aria-label': 'Prohledat seznam',
  /** The search input for the search input on the document list pane */
  'panes.document-list-pane.search-input.placeholder': 'Prohledat seznam',
  /** The aria-label for the sort-order control shown beneath the document list search input */
  'panes.document-list-pane.search-ordering.aria-label': 'Změnit pořadí výsledků vyhledávání',
  /** The label for the sort-order control beneath the search input, summarising the applied ordering (e.g. "Sorted by relevance") */
  'panes.document-list-pane.search-ordering.label': 'Seřazeno podle {{order}}',
  /** The label for the relevance (best match) option in the document list search sort-order control */
  'panes.document-list-pane.search-ordering.relevance': 'Relevance',
  /** The sort-order control summary shown when results are ranked by relevance */
  'panes.document-list-pane.search-ordering.summary-relevance': 'Seřazeno podle relevance',
  /** The tooltip text shown when a sort menu item references fields not present in the current schema */
  'panes.document-list-pane.sort-order.disabled-reason':
    'Tato možnost řazení používá pole, která nejsou součástí tohoto typu dokumentu',
  /** The summary title when displaying an error for a document operation result */
  'panes.document-operation-results.error.summary.title': 'Podrobnosti',
  /** The text when a generic operation failed (fallback, generally not shown)  */
  'panes.document-operation-results.operation-error': 'Během {{context}} došlo k chybě',
  /** The text when a delete operation failed  */
  'panes.document-operation-results.operation-error_delete':
    'Při pokusu o smazání tohoto dokumentu došlo k chybě. To obvykle znamená, že na něj odkazují jiné dokumenty.',
  /** The text when an unpublish operation failed  */
  'panes.document-operation-results.operation-error_unpublish':
    'Při pokusu o zrušení publikace tohoto dokumentu došlo k chybě. To obvykle znamená, že na něj odkazují jiné dokumenty.',
  /** The text when a generic operation succeeded (fallback, generally not shown)  */
  'panes.document-operation-results.operation-success':
    'Úspěšně provedeno {{context}} na dokumentu',
  /** The text when copy document ID operation succeeded */
  'panes.document-operation-results.operation-success_copy-id':
    'ID dokumentu bylo zkopírováno do schránky',
  /** The text when copy URL operation succeeded  */
  'panes.document-operation-results.operation-success_copy-url':
    'URL dokumentu byla zkopírována do schránky',
  /**  */
  'panes.document-operation-results.operation-success_createVersion':
    '<Strong>{{title}}</Strong> byl přidán do vydání',
  /** The text when a delete operation succeeded  */
  'panes.document-operation-results.operation-success_delete': 'Dokument byl úspěšně smazán',
  /** The text when a discard changes operation succeeded  */
  'panes.document-operation-results.operation-success_discardChanges':
    'Všechny změny od poslední publikace byly nyní zrušeny. Zahozený koncept lze stále obnovit z historie',
  /** The text when a duplicate operation succeeded  */
  'panes.document-operation-results.operation-success_duplicate': 'Dokument byl úspěšně duplikován',
  /** The text when a publish operation succeeded  */
  'panes.document-operation-results.operation-success_publish': 'Dokument byl publikován',
  /** The text when a publish operation succeeded in an anonymous version */
  'panes.document-operation-results.operation-success_publishVersion': 'Verze byla publikována',
  /** The text when a restore operation succeeded  */
  'panes.document-operation-results.operation-success_restore':
    '<Strong>{{title}}</Strong> byl obnoven',
  /** The text when an unpublish operation succeeded  */
  'panes.document-operation-results.operation-success_unpublish':
    'Publikace dokumentu byla zrušena. Z poslední publikované verze byl vytvořen koncept.',
  /** The text when an unpublish operation succeeded for a document in a release */
  'panes.document-operation-results.operation-success_unpublishVersion':
    'Verze bude odpublikována při publikování release',
  /** The document title shown when document title is "undefined" in operation message */
  'panes.document-operation-results.operation-undefined-title': 'Bez názvu',
  /** The loading message for the document not found pane */
  'panes.document-pane.document-not-found.loading': 'Načítání dokumentu…',
  /** The text of the document not found pane if the schema is known */
  'panes.document-pane.document-not-found.text':
    'Typ dokumentu není definován a dokument s identifikátorem <Code>{{id}}</Code> nebyl nalezen.',
  /** The title of the document not found pane if the schema is known */
  'panes.document-pane.document-not-found.title': 'Dokument nebyl nalezen',
  /** The text of the document not found pane if the schema is not found */
  'panes.document-pane.document-unknown-type.text':
    'Tento dokument má schéma typu <Code>{{documentType}}</Code>, které není definováno jako typ v lokálním schématu obsahu studia.',
  /** The title of the document not found pane if the schema is not found or unknown */
  'panes.document-pane.document-unknown-type.title':
    'Neznámý typ dokumentu: <Code>{{documentType}}</Code>',
  /** The title of the document not found pane if the schema is unknown */
  'panes.document-pane.document-unknown-type.without-schema.text':
    'Tento dokument neexistuje a nebyl pro něj určen žádný typ schématu.',
  /** The loading message shown while the document targeted by the selected variant is resolving */
  'panes.document-pane.variant-target.loading': 'Načítání dokumentu…',
  /** Default message shown while resolving the structure definition for an asynchronous node */
  'panes.resolving.default-message': 'Načítání…',
  /** Message shown in place of the structure while a document opened from a link is being found in it */
  'panes.resolving.finding-document-message': 'Hledání dokumentu ve struktuře…',
  /** Message shown while resolving the structure definition for an asynchronous node and it is taking a while (more than 5s) */
  'panes.resolving.slow-resolve-message': 'Stále se načítá…',
  /** The text to display when type is missing */
  'panes.unknown-pane-type.missing-type.text':
    'Strukturní položka postrádá požadovanou vlastnost <Code>type</Code>.',
  /** The title of the unknown pane */
  'panes.unknown-pane-type.title': 'Neznámý typ panelu',
  /** The text to display when type is unknown */
  'panes.unknown-pane-type.unknown-type.text':
    'Strukturní položka typu <Code>{{type}}</Code> není známou entitou.',

  /** The text for the "Open preview" action for a document */
  'production-preview.menu-item.title': 'Otevřít náhled',

  /** The text for the confirm button in the request permission dialog used in the permissions banner */
  'request-permission-dialog.confirm-button.text': 'Odeslat žádost',
  /** The description text for the request permission dialog used in the permissions banner */
  'request-permission-dialog.description.text':
    'Vaše žádost bude odeslána administrátorům projektu. Pokud chcete, můžete přiložit i poznámku',
  /** The header/title for the request permission dialog used in the permissions banner */
  'request-permission-dialog.header.text': 'Požádat o přístup k úpravám',
  /** The text describing the note input for the request permission dialog used in the permissions banner */
  'request-permission-dialog.note-input.description.text': 'Pokud chcete, můžete přidat poznámku',
  /** The placeholder for the note input in the request permission dialog used in the permissions banner */
  'request-permission-dialog.note-input.placeholder.text': 'Přidat poznámku...',
  /** The error/warning text in the request permission dialog when the user's request has been declined */
  'request-permission-dialog.warning.denied.text':
    'Vaše žádost o přístup k tomuto projektu byla zamítnuta.',
  /** The error/warning text in the request permission dialog when the user's request has been denied due to too many outstanding requests */
  'request-permission-dialog.warning.limit-reached.text':
    'Dosáhli jste limitu pro žádosti o role ve všech projektech. Před odesláním dalších žádostí počkejte, nebo kontaktujte administrátora pro pomoc.',

  /** Label for button when status is saved */
  'status-bar.document-status-pulse.status.saved.text': 'Uloženo',
  /** Label for button when status is syncing */
  'status-bar.document-status-pulse.status.syncing.text': 'Ukládání...',
  /** Accessibility label indicating when the document was last published, in relative time, eg "3 weeks ago" */
  'status-bar.publish-status-button.last-published-time.aria-label':
    'Naposledy publikováno {{relativeTime}}',
  /** Text for tooltip showing explanation of timestamp/relative time, eg "Last published <RelativeTime/>" */
  'status-bar.publish-status-button.last-published-time.tooltip':
    'Naposledy publikováno <RelativeTime/>',
  /** Accessibility label indicating when the document was last updated, in relative time, eg "2 hours ago" */
  'status-bar.publish-status-button.last-updated-time.aria-label':
    'Naposledy aktualizováno {{relativeTime}}',
  /** Text for tooltip showing explanation of timestamp/relative time, eg "Last updated <RelativeTime/>" */
  'status-bar.publish-status-button.last-updated-time.tooltip':
    'Naposledy aktualizováno <RelativeTime/>',
  /** Aria label for the button */
  'status-bar.review-changes-button.aria-label': 'Zkontrolovat změny',
  /** Label for button when status is saved */
  'status-bar.review-changes-button.status.saved.text': 'Uloženo!',
  /** Label for button when status is syncing */
  'status-bar.review-changes-button.status.syncing.text': 'Ukládání...',
  /** Text for the secondary text for tooltip for the button */
  'status-bar.review-changes-button.tooltip.changes-saved': 'Změny uloženy',
  /** Primary text for tooltip for the button */
  'status-bar.review-changes-button.tooltip.text': 'Zkontrolovat změny',

  /** The text that appears in side the documentation link */
  'structure-error.docs-link.text': 'Zobrazit dokumentaci',
  /** Labels the error message or error stack of the structure error screen */
  'structure-error.error.label': 'Chyba',
  /** The header that appears at the top of the error screen */
  'structure-error.header.text': 'Při čtení struktury došlo k chybě',
  /** The text in the reload button to retry rendering the structure */
  'structure-error.reload-button.text': 'Znovu načíst',
  /** Labels the structure path of the structure error screen */
  'structure-error.structure-path.label': 'Cesta struktury',

  /** The aria label for the menu button in the timeline item */
  'timeline-item.menu-button.aria-label': 'Otevřít akční menu',
  /** The text for the tooltip in menu button the timeline item */
  'timeline-item.menu-button.tooltip': 'Akce',
  /** The text for the collapse action in the timeline item menu */
  'timeline-item.menu.action-collapse': 'Sbalit',
  /** The text for the expand action in the timeline item menu */
  'timeline-item.menu.action-expand': 'Rozbalit',
  /** The text for the published event menu tooltip when the release is not found */
  'timeline-item.not-found-release.tooltip': 'Vydání s ID "{{releaseId}}" nebylo nalezeno',

  /** The text for the "Inline changes" action, which is used to toggle the visibility of content diffs inside inputs */
  'toggle-inline-changes.menu-item.title': 'Změny v řádku',
})
