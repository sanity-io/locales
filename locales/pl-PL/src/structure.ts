import {removeUndefinedLocaleResources} from 'sanity'

export default removeUndefinedLocaleResources({
  /** Label for the "Copy document ID" menu item */
  'action.copy-document-id.label': 'Kopiuj ID dokumentu',
  /** Tooltip for the copy actions dropdown button in the document panel header */
  'action.copy-document-url.label': 'Kopiuj',
  /** Label for the "Copy document URL" menu item */
  'action.copy-link-to-document.label': 'Kopiuj URL dokumentu',
  /** Tooltip when action button is disabled because the operation is not ready   */
  'action.delete.disabled.not-ready': 'Operacja nie jest gotowa',
  /** Tooltip when action button is disabled because the document does not exist */
  'action.delete.disabled.nothing-to-delete':
    'Ten dokument jeszcze nie istnieje lub został już usunięty',
  /** Tooltip when action button is disabled because the document exists in scheduled releases */
  'action.delete.disabled.scheduled-release':
    'Ten dokument nie może zostać usunięty, ponieważ znajduje się w zaplanowanych wydaniach',
  /** Tooltip when action button is disabled because the selected release or variant does not contain this document */
  'action.delete.disabled.target-not-found':
    'Wybrana wersja lub wariant nie zawiera tego dokumentu',
  /** Label for the "Delete" document action button */
  'action.delete.label': 'Usuń',
  /** Label for the "Delete" document action while the document is being deleted */
  'action.delete.running.label': 'Usuwanie…',
  /** Tooltip when action is disabled because the document is linked to Canvas */
  'action.disabled-by-canvas.tooltip':
    'Niektóre akcje dokumentu są wyłączone dla dokumentów powiązanych z Canvas',
  /** Message prompting the user to confirm discarding changes */
  'action.discard-changes.confirm-dialog.confirm-discard-changes':
    'Czy na pewno chcesz odrzucić wszystkie zmiany od ostatniej publikacji?',
  /** Message prompting the user to confirm discarding changes */
  'action.discard-changes.confirm-dialog.confirm-discard-changes-draft':
    'Czy na pewno chcesz odrzucić wszystkie zmiany i usunąć ten szkic dokumentu?',
  /**Header for the confirm discard dialog */
  'action.discard-changes.confirm-dialog.header.text': 'Odrzucić zmiany?',
  /** Tooltip when action is disabled because the document has no unpublished changes */
  'action.discard-changes.disabled.no-change': 'Ten dokument nie ma nieopublikowanych zmian',
  /** Tooltip when action is disabled because the document is not published */
  'action.discard-changes.disabled.not-published': 'Ten dokument nie jest opublikowany',
  /** Tooltip when action button is disabled because the operation is not ready   */
  'action.discard-changes.disabled.not-ready': 'Operacja nie jest gotowa',
  /** Tooltip when action is disabled because the selected release or variant does not contain this document */
  'action.discard-changes.disabled.target-not-found':
    'Wybrana wersja lub wariant nie zawiera tego dokumentu',
  /** Label for the "Discard changes" document action */
  'action.discard-changes.label': 'Odrzuć zmiany',
  /** Tooltip when action is disabled because the operation is not ready   */
  'action.duplicate.disabled.not-ready': 'Operacja nie jest gotowa',
  /** Tooltip when action is disabled because the document doesn't exist */
  'action.duplicate.disabled.nothing-to-duplicate':
    'Ten dokument jeszcze nie istnieje, więc nie ma nic do skopiowania',
  /** Tooltip when action is disabled because the selected release or variant does not contain this document */
  'action.duplicate.disabled.target-not-found':
    'Wybrana wersja lub wariant nie zawiera tego dokumentu',
  /** Label for the "Duplicate" document action */
  'action.duplicate.label': 'Duplikuj',
  /** Label for the "Duplicate" document action while the document is being duplicated */
  'action.duplicate.running.label': 'Duplikowanie…',
  /** Tooltip when publish button is disabled because the document is already published, and published time is unavailable.*/
  'action.publish.already-published.no-time-ago.tooltip': 'Już opublikowany',
  /** Tooltip when publish button is disabled because the document is already published.*/
  'action.publish.already-published.tooltip': 'Opublikowano {{timeSincePublished}} temu',
  /** Tooltip when action is disabled because the version is published as part of its release */
  'action.publish.disabled.not-publishable': 'Ta wersja jest publikowana w ramach swojego wydania',
  /** Tooltip when action is disabled because the studio is not ready.*/
  'action.publish.disabled.not-ready': 'Operacja nie jest gotowa',
  /** Tooltip when action is disabled because the selected release or variant does not contain this document */
  'action.publish.disabled.target-not-found':
    'Wybrana wersja lub wariant nie zawiera tego dokumentu',
  /** Label for action when there are pending changes.*/
  'action.publish.draft.label': 'Publikuj',
  /** Label for the "Publish" document action */
  'action.publish.label': 'Opublikuj',
  /** Label for the "Publish" document action when the document has live edit enabled.*/
  'action.publish.live-edit.label': 'Publikuj',
  /** Fallback tooltip for the "Publish" document action when publish is invoked for a document with live edit enabled.*/
  'action.publish.live-edit.publish-disabled':
    'Nie można opublikować, ponieważ dla tego typu dokumentu włączona jest edycja na żywo',
  /** Tooltip for the "Publish" document action when the document has live edit enabled.*/
  'action.publish.live-edit.tooltip':
    'Dla tego typu treści włączona jest edycja na żywo i publikacja odbywa się automatycznie, gdy dokonujesz zmian',
  /** Tooltip when publish button is disabled because there are no changes.*/
  'action.publish.no-changes.tooltip': 'Brak nieopublikowanych zmian',
  /** Label for the "Publish" document action when there are no changes.*/
  'action.publish.published.label': 'Opublikowany',
  /** Label for the "Publish" document action while publish is being executed.*/
  'action.publish.running.label': 'Publikowanie…',
  /** Label for the "Publish" document action while publish is being executed.*/
  'action.publish.validation-in-progress.label': 'Walidacja dokumentu…',
  /** Toast description when trying to publish with validation errors */
  'action.publish.validation-issues-toast.description':
    'Proszę naprawić błędy walidacji przed publikacją',
  /** Toast title when trying to publish with validation errors */
  'action.publish.validation-issues-toast.title': 'Błędy walidacji',
  /** Tooltip when the "Publish" document action is disabled due to validation issues */
  'action.publish.validation-issues.tooltip':
    'Istnieją błędy walidacji, które należy naprawić przed opublikowaniem tego dokumentu',
  /** Tooltip when publish button is waiting for validation and async tasks to complete.*/
  'action.publish.waiting': 'Oczekiwanie na zakończenie zadań przed publikacją',
  /** Message prompting the user to confirm that they want to restore to an earlier revision*/
  'action.restore.confirm.message': 'Czy na pewno chcesz przywrócić ten dokument?',
  /** Fallback tooltip for when user is looking at the initial revision */
  'action.restore.disabled.cannot-restore-initial': 'Nie możesz przywrócić wersji początkowej',
  /** Label for the "Restore" document action */
  'action.restore.label': 'Przywróć',
  /** Default tooltip for the action */
  'action.restore.tooltip': 'Przywróć do tej wersji',
  /** Tooltip when action is disabled because the version is already marked for unpublishing */
  'action.unpublish.disabled.already-unpublished':
    'Ten dokument jest już ustawiony jako nieopublikowany',
  /** Tooltip when action is disabled because the document is not already published */
  'action.unpublish.disabled.not-published': 'Ten dokument nie jest opublikowany',
  /** Tooltip when action is disabled because the operation is not ready   */
  'action.unpublish.disabled.not-ready': 'Operacja nie jest gotowa',
  /** Tooltip when action is disabled because the selected release or variant does not contain this document */
  'action.unpublish.disabled.target-not-found':
    'Wybrana wersja lub wariant nie zawiera tego dokumentu',
  /** Label for the "Unpublish" document action */
  'action.unpublish.label': 'Cofnij publikację',
  /** Fallback tooltip for the Unpublish document action when publish is invoked for a document with live edit enabled.*/
  'action.unpublish.live-edit.disabled':
    'Ten dokument ma włączoną edycję na żywo i nie może zostać cofnięty z publikacji',

  /** Description for the archived release banner, rendered when viewing the history of a version document from the publihed view */
  'banners.archived-release.description':
    'Ta wersja dokumentu należy do zarchiwizowanego wydania <VersionBadge>{{title}}</VersionBadge>',
  /** Description for the archived scheduled draft banner, rendered when viewing the history of a cardinality one release document */
  'banners.archived-scheduled-draft.description': 'Ten zaplanowany szkic jest zarchiwizowany',
  /** The explanation displayed when a user attempts to create a new draft document, but the draft model is not switched on */
  'banners.choose-new-document-destination.cannot-create-draft-document':
    'Nie można utworzyć dokumentu roboczego.',
  /** The explanation displayed when a user attempts to create a new published document, but the schema type doesn't support live-editing */
  'banners.choose-new-document-destination.cannot-create-published-document':
    'Nie można utworzyć opublikowanego dokumentu.',
  /** The prompt displayed when a user must select a different perspective in order to create a document */
  'banners.choose-new-document-destination.choose-destination':
    'Wybierz miejsce docelowe dla tego dokumentu:',
  /** The explanation displayed when a user attempts to create a new document in a release, but the selected release is inactive */
  'banners.choose-new-document-destination.release-inactive':
    'Wydanie <VersionBadge>{{title}}</VersionBadge> nie jest aktywne.',
  /** The text for the restore button on the deleted document banner */
  'banners.deleted-document-banner.restore-button.text': 'Przywróć najnowszą wersję',
  /** The text content for the deleted document banner */
  'banners.deleted-document-banner.text': 'Ten dokument został usunięty.',
  /** The text content for the deprecated document type banner */
  'banners.deprecated-document-type-banner.text': 'Ten typ dokumentu został wycofany.',
  /** The text for publish action for discarding the version */
  'banners.live-edit-draft-banner.discard.tooltip': 'Odrzuć szkic, aby kontynuować edycję.',
  /** The text for publish action for the draft banner */
  'banners.live-edit-draft-banner.publish.tooltip': 'Opublikuj szkic, aby kontynuować edycję.',
  /** The text content for the live edit document when it's a draft */
  'banners.live-edit-draft-banner.text':
    'Typ <strong>{{schemaType}}</strong> ma włączoną opcję <code>liveEdit</code>, ale istnieje szkic tego dokumentu. Opublikuj lub odrzuć szkic, aby móc kontynuować edycję na żywo.',
  /** The label for the "compare draft" action */
  'banners.obsolete-draft.actions.compare-draft.text': 'Porównaj wersję roboczą',
  /** Tooltip when compare draft is disabled because the published document does not exist */
  'banners.obsolete-draft.actions.compare-draft.tooltip':
    'Opublikowany dokument nie istnieje, więc nie można porównać tej wersji roboczej.',
  /** The label for the "discard draft" action */
  'banners.obsolete-draft.actions.discard-draft.text': 'Odrzuć wersję roboczą',
  /** The label for the "publish draft" action */
  'banners.obsolete-draft.actions.publish-draft.text': 'Opublikuj wersję roboczą',
  /** The warning displayed when editing a document that has an obsolete draft because the draft model is not switched on */
  'banners.obsolete-draft.draft-model-inactive.text':
    'Przestrzeń robocza nie ma włączonych wersji roboczych, ale istnieje wersja robocza tego dokumentu.',
  /** The text content for the paused scheduled draft banner */
  'banners.paused-scheduled-draft.text':
    'Harmonogram wstrzymany podczas edycji. Naciśnij Zaplanuj, aby ponownie go aktywować lub wybrać nową datę.',
  /** The text for the permission check banner if the user only has multiple roles, but they do not allow publishing this document */
  'banners.permission-check-banner.missing-permission_create_few': undefined, // 'Your roles <Roles/> do not have permission to publish this document.'
  /** The text for the permission check banner if the user only has multiple roles, but they do not allow publishing this document */
  'banners.permission-check-banner.missing-permission_create_many': undefined, // 'Your roles <Roles/> do not have permission to publish this document.'
  /** The text for the permission check banner if the user only has one role, and it does not allow publishing this document */
  'banners.permission-check-banner.missing-permission_create_one':
    'Twoja rola <Roles/> nie ma uprawnień do utworzenia tego dokumentu.',
  /** The text for the permission check banner if the user only has multiple roles, but they do not allow publishing this document */
  'banners.permission-check-banner.missing-permission_create_other': undefined, // 'Your roles <Roles/> do not have permission to publish this document.'
  /** The text for the permission check banner if the user only has multiple roles, but they do not allow editing this document */
  'banners.permission-check-banner.missing-permission_update_few': undefined, // 'Your roles <Roles/> do not have permission to edit this document.'
  /** The text for the permission check banner if the user only has multiple roles, but they do not allow editing this document */
  'banners.permission-check-banner.missing-permission_update_many': undefined, // 'Your roles <Roles/> do not have permission to edit this document.'
  /** The text for the permission check banner if the user only has one role, and it does not allow editing this document */
  'banners.permission-check-banner.missing-permission_update_one':
    'Twoja rola <Roles/> nie ma uprawnień do aktualizacji tego dokumentu.',
  /** The text for the permission check banner if the user only has multiple roles, but they do not allow editing this document */
  'banners.permission-check-banner.missing-permission_update_other': undefined, // 'Your roles <Roles/> do not have permission to edit this document.'
  /** The pending text for the request permission button that appears for viewer roles */
  'banners.permission-check-banner.request-permission-button.sent':
    'Wysłano prośbę o uprawnienia redaktora',
  /** The text for the request permission button that appears for viewer roles */
  'banners.permission-check-banner.request-permission-button.text': 'Poproś o możliwość edycji',
  /** Description for the archived release banner, rendered when viewing the history of a version document from the published view */
  'banners.published-release.description':
    'Przeglądasz dokument tylko do odczytu, który został opublikowany jako część <VersionBadge>{{title}}</VersionBadge>. Nie można go edytować',
  /** Action that switches from the published perspective to drafts */
  'banners.published.see-draft.action': 'Wyświetl wersję roboczą',
  /** Banner shown for non-live-edit documents with a published sibling in the published perspective */
  'banners.published.see-draft.text':
    'To jest opublikowany dokument. Przełącz na wersje robocze, aby go edytować.',
  /** The text for the reload button */
  'banners.reference-changed-banner.reason-changed.reload-button.text': 'Przeładuj odniesienie',
  /** The text for the reference change banner if the reason is that the reference has been changed */
  'banners.reference-changed-banner.reason-changed.text':
    'To odniesienie zmieniło się od kiedy je otworzyłeś.',
  /** The text for the close button */
  'banners.reference-changed-banner.reason-removed.close-button.text': 'Zamknij odniesienie',
  /** The text for the reference change banner if the reason is that the reference has been deleted */
  'banners.reference-changed-banner.reason-removed.text':
    'To odniesienie zostało usunięte od kiedy je otworzyłeś.',
  /** The text that appears for the action button to add the current document to the global bundle, this happens when user is viewing an anonymous bundle */
  'banners.release.action.add-to-bundle': 'Dodaj do bundle',
  /** The text that appears for the action button to add the current document to the global release */
  'banners.release.action.add-to-release': 'Dodaj do wydania',
  /** The text that appears for the action button to add the current document to the global release */
  'banners.release.action.open-to-edit': 'Otwórz wydanie do edycji',
  /** Toast description in case an error occurs when adding a document to a release  */
  'banners.release.error.description':
    'Wystąpił błąd podczas dodawania dokumentu do wydania: {{message}}',
  /** Toast title in case an error occurs when adding a document to a release  */
  'banners.release.error.title': 'Błąd dodawania dokumentu do wydania',
  /** The kind of an agent bundle, before its chip in the not-in-release banner */
  'banners.release.lead.bundle': 'pakiet',
  /**
   * The word before a release's chip in the release banners ("the release [Winter sale]"). The chip renders it on one line
   * with the name, so the sentences leave it out.
   */
  'banners.release.lead.release': 'wydanie',
  /** The text for the banner that appears when a document only has versions but is in a draft or published pinned release */
  'banners.release.navigate-to-edit-description': 'Dokument istnieje tylko w',
  /** The text for the banner that appears when a document only has versions but is in a draft or published pinned release */
  'banners.release.navigate-to-edit-description-end_few': undefined, // 'releases'
  /** The text for the banner that appears when a document only has versions but is in a draft or published pinned release */
  'banners.release.navigate-to-edit-description-end_many': undefined, // 'releases'
  /** The text for the banner that appears when a document only has versions but is in a draft or published pinned release */
  'banners.release.navigate-to-edit-description-end_one': 'wydaniu',
  /** The text for the banner that appears when a document only has versions but is in a draft or published pinned release */
  'banners.release.navigate-to-edit-description-end_other': undefined, // 'releases'
  /** The text for the banner that appears when there are multiple versions but no drafts or published, more than one extra releases */
  'banners.release.navigate-to-edit-description-multiple_few': undefined, // 'This document is part of the <VersionBadge/> release and {{count}} more releases'
  /** The text for the banner that appears when there are multiple versions but no drafts or published, more than one extra releases */
  'banners.release.navigate-to-edit-description-multiple_many': undefined, // 'This document is part of the <VersionBadge/> release and {{count}} more releases'
  /** The text for the banner that appears when there are multiple versions but no drafts or published, only one extra releases */
  'banners.release.navigate-to-edit-description-multiple_one':
    'Ten dokument jest częścią wydania <VersionBadge/> i {{count}} innego wydania.',
  /** The text for the banner that appears when there are multiple versions but no drafts or published, more than one extra releases */
  'banners.release.navigate-to-edit-description-multiple_other': undefined, // 'This document is part of the <VersionBadge/> release and {{count}} more releases'
  /** The text for the banner that appears when a document is not part of any release
   * @deprecated – no longer in use
   * */
  'banners.release.navigate-to-edit-description-none':
    'Ten dokument nie jest częścią żadnego wydania',
  /** The text for the banner that appears when a document only has one version but is in a draft or published pinned release */
  'banners.release.navigate-to-edit-description-single':
    'Ten dokument jest częścią wydania <VersionBadge/>',
  /** The text for the banner that appears when a document is not in the current global release */
  'banners.release.not-in-release': 'Nie w wydaniu <VersionBadge>{{title}}</VersionBadge>.',
  /** The not-in-release banner with Variants on, for a scheduled release: it can't take new documents, so there is no "yet" */
  'banners.release.not-in-release-scheduled':
    'Tego dokumentu nie ma w <VersionBadge>{{title}}</VersionBadge>.',
  /** The not-in-release banner with Variants on: the chip carries the kind ("release") before the name */
  'banners.release.not-in-release-yet':
    'Tego dokumentu nie ma jeszcze w <VersionBadge>{{title}}</VersionBadge>.',
  /** Description of toast that will appear in case of latency between the user adding a document to a release and the UI reflecting it */
  'banners.release.waiting.description':
    'Proszę czekać, aż dokument zostanie dodany do wydania. Nie powinno to trwać dłużej niż kilka sekund.',
  /** Title of toast that will appear in case of latency between the user adding a document to a release and the UI reflecting it */
  'banners.release.waiting.title': 'Dodawanie dokumentu do wydania…',
  /** The text for the revision not found banner */
  'banners.revision-not-found.description':
    'Nie udało się znaleźć wybranej wersji dokumentu, proszę wybrać inny wpis z listy historii.',
  /** The text content for the scheduled draft override banner */
  'banners.scheduled-draft-override-banner.text':
    'Istnieje zaplanowany szkic tego dokumentu. Jeśli teraz opublikujesz zmiany, zostaną one nadpisane, gdy harmonogram zostanie uruchomiony.',
  /** The text content for the unpublished document banner when is part of a release */
  'banners.unpublished-release-banner.text':
    'Publikacja tego dokumentu zostanie cofnięta w ramach wydania <VersionBadge>{{title}}</VersionBadge>.',
  /** The text content for the unpublished document banner letting the user know that the current published version is being shown */
  'banners.unpublished-release-banner.text-with-published':
    'Pokazuje aktualną <strong>opublikowaną</strong> wersję:',
  /** The text that appears for the action button to add the current document to the selected variant */
  'banners.variant.action.add-to-variant': 'Utwórz wariant',
  /** The action on the variant-not-found banner: clears the selected variant, back to the Default content */
  'banners.variant.action.back-to-default': 'Wróć do domyślnej treści',
  /**
   * The variant banner's action while the document inventory is open: a link at the end of the
   * banner's sentence that opens the inventory's Create variant form, filled in for the variant
   */
  'banners.variant.action.create-in-document-inventory': 'Utwórz ją w spisie dokumentów.',
  /** The action on the banner of a scheduled (locked) release: opens the release in the Releases tool */
  'banners.variant.action.open-release': 'Otwórz wydanie',
  /** The action on the Published banner when the selected variant has a draft: switches to Drafts, keeping the variant */
  'banners.variant.action.switch-to-drafts': 'Przełącz na wersje robocze',
  /**
   * The text for the banner that appears when the selected variant matches no variant definition
   * @deprecated no longer in use
   */
  'banners.variant.definition-not-found':
    'Nie można znaleźć wybranego wariantu <VariantName>{{name}}</VariantName>.',
  /** The text for the banner that appears when the selected variant matches no variant definition (it was deleted, or the URL names one that never existed) */
  'banners.variant.definition-not-found-unknown': 'Wybrany wariant już nie istnieje.',
  /** Toast description in case an error occurs when adding a document to a variant */
  'banners.variant.error.description':
    'Wystąpił błąd podczas dodawania dokumentu do wariantu: {{message}}',
  /** Toast title in case an error occurs when adding a document to a variant */
  'banners.variant.error.title': 'Błąd podczas dodawania dokumentu do wariantu',
  /**
   * Added after the variant banner's sentence while the Create variant form in the document
   * inventory is open for the variant: the banner drops its own Create action and points to the
   * form instead
   */
  'banners.variant.finish-in-document-inventory': 'Dokończ jej tworzenie w spisie dokumentów.',
  /** The word before a variant's chip in the variant banners ("the variant [Alpha]"), kept on one line with the chip */
  'banners.variant.lead.variant': 'wariant',
  /**
   * The text for the banner that appears when a document is not in the selected variant
   * @deprecated no longer in use. Kept with its original tags: published translations still carry
   * them, so reusing the key with other tags would break those locales.
   */
  'banners.variant.not-in-variant':
    'Nie istnieje dokument wariantu <PerspectiveTitle>{{perspectiveTitle}}</PerspectiveTitle> dla <VariantBadge>{{variantTitle}}</VariantBadge>.',
  /**
   * The text for the banner that appears in Drafts when the document has no draft for the selected variant.
   * `VariantBadge` renders the word "variant" and the variant's chip.
   */
  'banners.variant.not-in-variant-drafts':
    'Ten dokument nie ma jeszcze wersji roboczej dla: <VariantBadge>{{variantTitle}}</VariantBadge>. Utwórz ją, aby rozpocząć edycję.',
  /** The variant banner in a scheduled release, which is locked. `ReleaseBadge` renders the word "release" and the release's chip */
  'banners.variant.not-in-variant-locked-release':
    'Zaplanowane <ReleaseBadge>{{releaseTitle}}</ReleaseBadge> jest zablokowane. Anuluj jego harmonogram, aby dodać wersję dla: <VariantBadge>{{variantTitle}}</VariantBadge>.',
  /** The variant banner in Published, for a document without Drafts (live edit, or drafts off): the variant is created in place */
  'banners.variant.not-in-variant-published':
    'Ten dokument nie ma jeszcze opublikowanej wersji dla: <VariantBadge>{{variantTitle}}</VariantBadge>. Utwórz ją, aby rozpocząć edycję.',
  /** The variant banner in Published when the variant has no draft either: the action creates the draft and switches to Drafts */
  'banners.variant.not-in-variant-published-create-in-drafts':
    'Ten dokument nie ma jeszcze opublikowanej wersji dla: <VariantBadge>{{variantTitle}}</VariantBadge>. Utwórz ją w <DraftsBadge>{{draftsTitle}}</DraftsBadge>, aby rozpocząć edycję.',
  /** The variant banner in Published when the variant has a draft: the action switches to Drafts */
  'banners.variant.not-in-variant-published-switch-to-drafts':
    'Ten dokument nie ma jeszcze opublikowanej wersji dla: <VariantBadge>{{variantTitle}}</VariantBadge>. Jego wersja robocza jest w <DraftsBadge>{{draftsTitle}}</DraftsBadge>.',
  /** The variant banner in an open release (at a time, not yet scheduled) when the document has no version for the variant in it */
  'banners.variant.not-in-variant-release':
    'Ten dokument nie ma jeszcze wersji dla: <VariantBadge>{{variantTitle}}</VariantBadge> w <ReleaseBadge>{{releaseTitle}}</ReleaseBadge>. Utwórz ją, aby rozpocząć edycję.',
  /** The variant banner in an ASAP release */
  'banners.variant.not-in-variant-release-asap':
    'Ten dokument nie ma jeszcze wersji dla: <VariantBadge>{{variantTitle}}</VariantBadge> w wydaniu ASAP <ReleaseBadge>{{releaseTitle}}</ReleaseBadge>. Utwórz ją, aby rozpocząć edycję.',
  /** The variant banner in an undecided release */
  'banners.variant.not-in-variant-release-undecided':
    'Ten dokument nie ma jeszcze wersji dla: <VariantBadge>{{variantTitle}}</VariantBadge> w nieokreślonym wydaniu <ReleaseBadge>{{releaseTitle}}</ReleaseBadge>. Utwórz ją, aby rozpocząć edycję.',
  /**
   * The variant banner's sentence in Drafts without its instruction, followed by the link into the
   * document inventory while the inventory is open
   */
  'banners.variant.statement.no-draft':
    'Ten dokument nie ma jeszcze wersji roboczej dla: <VariantBadge>{{variantTitle}}</VariantBadge>.',
  /** The variant banner's sentence in Published without its instruction, followed by the link into the document inventory */
  'banners.variant.statement.no-published-version':
    'Ten dokument nie ma jeszcze opublikowanej wersji dla: <VariantBadge>{{variantTitle}}</VariantBadge>.',
  /** The variant banner's sentence in an open release without its instruction, followed by the link into the document inventory */
  'banners.variant.statement.no-release-version':
    'Ten dokument nie ma jeszcze wersji dla: <VariantBadge>{{variantTitle}}</VariantBadge> w <ReleaseBadge>{{releaseTitle}}</ReleaseBadge>.',
  /** The variant banner's sentence in an ASAP release without its instruction, followed by the link into the document inventory */
  'banners.variant.statement.no-release-version-asap':
    'Ten dokument nie ma jeszcze wersji dla: <VariantBadge>{{variantTitle}}</VariantBadge> w wydaniu ASAP <ReleaseBadge>{{releaseTitle}}</ReleaseBadge>.',
  /** The variant banner's sentence in an undecided release without its instruction, followed by the link into the document inventory */
  'banners.variant.statement.no-release-version-undecided':
    'Ten dokument nie ma jeszcze wersji dla <VariantBadge>{{variantTitle}}</VariantBadge> w nierozstrzygniętym wydaniu <ReleaseBadge>{{releaseTitle}}</ReleaseBadge>.',
  /** Description of toast that will appear while the document is added to the variant */
  'banners.variant.waiting.description':
    'Proszę czekać, trwa dodawanie dokumentu do wariantu. Nie powinno to potrwać dłużej niż kilka sekund.',
  /** Title of toast that will appear while the document is added to the variant */
  'banners.variant.waiting.title': 'Dodawanie dokumentu do wariantu…',

  /** Browser/tab title when creating a new document of a given type */
  'browser-document-title.new-document': 'Nowy {{schemaType}}',
  /** Browser/tab title when editing a document where the title cannot be resolved from preview configuration */
  'browser-document-title.untitled-document': 'Bez tytułu',

  /** The action menu button aria-label */
  'buttons.action-menu-button.aria-label': 'Otwórz działania dokumentu',
  /** The action menu button tooltip */
  'buttons.action-menu-button.tooltip': 'Akcje dokumentu',
  /** The aria-label for the collapse pane button on the document panel header */
  'buttons.focus-pane-button.aria-label.collapse': 'Wyjdź z trybu skupienia (pokaż nawigację)',
  /** The aria-label for the focus pane button on the document panel header */
  'buttons.focus-pane-button.aria-label.focus': 'Włącz tryb skupienia (ukryj nawigację)',
  /** The tooltip for the collapse pane button on the document panel header */
  'buttons.focus-pane-button.tooltip.collapse': 'Wyjdź z trybu skupienia',
  /** The tooltip for the focus pane button on the document panel header */
  'buttons.focus-pane-button.tooltip.focus': 'Włącz tryb skupienia',
  /** The aria-label for the split pane button on the document panel header */
  'buttons.split-pane-button.aria-label': 'Podziel panel po prawej',
  /** The tool tip for the split pane button on the document panel header */
  'buttons.split-pane-button.tooltip': 'Podziel panel po prawej',
  /** The title for the close button on the split pane on the document panel header */
  'buttons.split-pane-close-button.title': 'Zamknij podzielony panel',
  /** The title for the close group button on the split pane on the document panel header */
  'buttons.split-pane-close-group-button.title': 'Zamknij grupę paneli',

  /** The text for the canvas linked banner action button */
  'canvas.banner.edit-in-canvas-action': 'Edytuj w Canvas',
  /** The text for the canvas linked banner when the document in editable mode*/
  'canvas.banner.editable.linked-text': 'Ten dokument może być edytowany w Canvas.',
  /** The description for the canvas linked banner popover in editable mode*/
  'canvas.banner.editable.popover-description':
    'Canvas pozwala na swobodne pisanie, a następnie aktualizowanie treści w Studio bez ręcznego kopiowania pola po polu.',
  /** The heading for the canvas linked banner popover in editable mode*/
  'canvas.banner.editable.popover-heading': 'Pisanie w formie swobodnej',
  /** The text for the canvas linked banner when the document is a draft */
  'canvas.banner.linked-text.draft': 'Ten szkic dokumentu jest powiązany z Canvas',
  /** The text for the canvas linked banner when the document is a live document */
  'canvas.banner.linked-text.published': 'Ten opublikowany dokument jest powiązany z Canvas',
  /** The text for the canvas linked banner when the document is a version document */
  'canvas.banner.linked-text.version': 'Ta wersja dokumentu jest powiązana z Canvas',
  /** The text for the canvas linked banner popover button */
  'canvas.banner.popover-button-text': 'Dowiedz się więcej',
  /** The description for the canvas linked banner popover */
  'canvas.banner.popover-description':
    'Canvas pozwala tworzyć treści w edytorze o swobodnej formie, który podczas pisania automatycznie przenosi je z powrotem do Studio jako treść ustrukturyzowaną.',
  /** The heading for the canvas linked banner popover */
  'canvas.banner.popover-heading': 'Tworzenie od pomysłu',

  /** The description for the changes banner */
  'changes.banner.description':
    'Pokazuje historię wersji <strong>{{perspective}}</strong> tego dokumentu.',
  /** The tooltip for the changes banner */
  'changes.banner.tooltip':
    'Ten widok pokazuje zmiany, które wystąpiły w określonej wersji tego dokumentu. Wybierz inną wersję, aby zobaczyć jej zmiany',
  /** The label used in the changes inspector for the from selector */
  'changes.from.label': 'Od',
  'changes.tab.history': 'Historia',
  'changes.tab.review-changes': 'Przejrzyj zmiany',
  /** The label used in the changes inspector for the to selector */
  'changes.to.label': 'Do',

  /** The error message shown when the specified document comparison mode is not supported */
  'compare-version.error.invalidModeParam':
    '"{{input}}" nie jest obsługiwanym trybem porównywania dokumentów.',
  /** The error message shown when the next document for comparison could not be extracted from the URL */
  'compare-version.error.invalidNextDocumentParam':
    'Parametr następnego dokumentu jest nieprawidłowy.',
  /** The error message shown when the document comparison URL could not be parsed */
  'compare-version.error.invalidParams.title': 'Nie można porównać dokumentów',
  /** The error message shown when the previous document for comparison could not be extracted from the URL */
  'compare-version.error.invalidPreviousDocumentParam':
    'Parametr poprzedniego dokumentu jest nieprawidłowy.',
  /** The error message shown when releases failed to load */
  'compare-version.error.loadReleases.title': 'Nie udało się załadować wydań',
  /** The error message shown when document versions or variants failed to load */
  'compare-version.error.loadVersions.title': 'Nie udało się wczytać wersji',

  /** The title used when comparing versions of a document, with Content Variants on */
  'compare-versions.comparison-view.title': 'Widok porównania',
  /** The next side of Compare versions before a version is picked to compare with */
  'compare-versions.empty.description': 'Wybierz powyżej wersję do porównania',
  /** The text for the tooltip when the "Compare versions" action for a document is disabled */
  'compare-versions.menu-item.disabled-reason':
    'Nie ma innych wersji tego dokumentu do porównania.',
  /** The text for the "Compare versions" action for a document */
  'compare-versions.menu-item.title': 'Porównaj wersje',
  /** A side of Compare versions whose version no longer exists */
  'compare-versions.missing-version': 'Ta wersja już nie istnieje. Wybierz inną powyżej.',
  /** A side's picker in Compare versions when the URL names a version that does not exist */
  'compare-versions.picker.missing': 'Brakująca wersja',
  /** The next side's picker in Compare versions before a version is picked */
  'compare-versions.picker.placeholder': 'Wybierz wersję',
  /** The label before the right side's picker in Compare versions: the version whose changes are marked */
  'compare-versions.side.compared': 'Porównywana z',
  /** The label before the left side's picker in Compare versions: the version the other side is compared against */
  'compare-versions.side.reference': 'Wersja referencyjna',
  /** The string used to label draft documents */
  'compare-versions.status.draft': 'Szkic',
  /** The string used to label published documents */
  'compare-versions.status.published': 'Opublikowany',
  /** The title used when comparing versions of a document */
  'compare-versions.title': 'Porównanie wersji',

  /** The text in the "Cancel" button in the confirm delete dialog that cancels the action and closes the dialog */
  'confirm-delete-dialog.cancel-button.text': 'Anuluj',
  /** Used in `confirm-delete-dialog.cdr-summary.title` */
  'confirm-delete-dialog.cdr-summary.document-count_few': undefined, // '{{count}} documents'
  /** Used in `confirm-delete-dialog.cdr-summary.title` */
  'confirm-delete-dialog.cdr-summary.document-count_many': undefined, // '{{count}} documents'
  /** Used in `confirm-delete-dialog.cdr-summary.title` */
  'confirm-delete-dialog.cdr-summary.document-count_one': '1 dokument',
  /** Used in `confirm-delete-dialog.cdr-summary.title` */
  'confirm-delete-dialog.cdr-summary.document-count_other': undefined, // '{{count}} documents'
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'confirm-delete-dialog.cdr-summary.subtitle_few': undefined, // 'Datasets: {{datasets}}'
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'confirm-delete-dialog.cdr-summary.subtitle_many': undefined, // 'Datasets: {{datasets}}'
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'confirm-delete-dialog.cdr-summary.subtitle_one': 'Zestaw danych: {{datasets}}',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'confirm-delete-dialog.cdr-summary.subtitle_other': undefined, // 'Datasets: {{datasets}}'
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'confirm-delete-dialog.cdr-summary.subtitle_unavailable_few': undefined, // 'Unavailable datasets'
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'confirm-delete-dialog.cdr-summary.subtitle_unavailable_many': undefined, // 'Unavailable datasets'
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'confirm-delete-dialog.cdr-summary.subtitle_unavailable_one': 'Niedostępny zestaw danych',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'confirm-delete-dialog.cdr-summary.subtitle_unavailable_other': undefined, // 'Unavailable datasets'
  /** The text that appears in the title `<summary>` that includes the list of CDRs (plural) */
  'confirm-delete-dialog.cdr-summary.title_few': undefined, // '{{documentCount}} in {{count}} datasets'
  /** The text that appears in the title `<summary>` that includes the list of CDRs (plural) */
  'confirm-delete-dialog.cdr-summary.title_many': undefined, // '{{documentCount}} in {{count}} datasets'
  /** The text that appears in the title `<summary>` that includes the list of CDRs (singular) */
  'confirm-delete-dialog.cdr-summary.title_one': '{{documentCount}} w innym zbiorze danych',
  /** The text that appears in the title `<summary>` that includes the list of CDRs (plural) */
  'confirm-delete-dialog.cdr-summary.title_other': undefined, // '{{documentCount}} in {{count}} datasets'
  /** Appears when hovering over the copy button to copy */
  'confirm-delete-dialog.cdr-table.copy-id-button.tooltip': 'Skopiuj ID do schowka',
  /** The header for the dataset column in the list of cross-dataset references found */
  'confirm-delete-dialog.cdr-table.dataset.label': 'Zbiór danych',
  /** The header for the document ID column in the list of cross-dataset references found */
  'confirm-delete-dialog.cdr-table.document-id.label': 'ID dokumentu',
  /** The toast title when the copy button has been clicked but copying failed */
  'confirm-delete-dialog.cdr-table.id-copied-toast.title-failed':
    'Nie udało się skopiować identyfikatora dokumentu',
  /** The header for the project ID column in the list of cross-dataset references found */
  'confirm-delete-dialog.cdr-table.project-id.label': 'ID projektu',
  /** The text in the "Delete anyway" button in the confirm delete dialog that confirms the action */
  'confirm-delete-dialog.confirm-anyway-button.text_delete': 'Usuń mimo to',
  /** The text in the "Delete anyway" button when the document has multiple versions */
  'confirm-delete-dialog.confirm-anyway-button.text_delete_few': undefined, // 'Delete all versions anyway'
  /** The text in the "Delete anyway" button when the document has multiple versions */
  'confirm-delete-dialog.confirm-anyway-button.text_delete_many': undefined, // 'Delete all versions anyway'
  /** The text in the "Delete anyway" button when the document only has a single version */
  'confirm-delete-dialog.confirm-anyway-button.text_delete_one': 'Usuń mimo to',
  /** The text in the "Delete anyway" button when the document has multiple versions */
  'confirm-delete-dialog.confirm-anyway-button.text_delete_other': undefined, // 'Delete all versions anyway'
  /** The text in the "Unpublish anyway" button in the confirm delete dialog that confirms the action */
  'confirm-delete-dialog.confirm-anyway-button.text_unpublish': 'Cofnij publikację mimo to',
  /** The text in the "Delete now" button in the confirm delete dialog that confirms the action */
  'confirm-delete-dialog.confirm-button.text_delete': 'Usuń teraz',
  /** The text in the "Delete now" button when the document has multiple versions */
  'confirm-delete-dialog.confirm-button.text_delete_few': undefined, // 'Delete all versions'
  /** The text in the "Delete now" button when the document has multiple versions */
  'confirm-delete-dialog.confirm-button.text_delete_many': undefined, // 'Delete all versions'
  /** The text in the "Delete now" button when the document only has a single version */
  'confirm-delete-dialog.confirm-button.text_delete_one': 'Usuń dokument',
  /** The text in the "Delete now" button when the document has multiple versions */
  'confirm-delete-dialog.confirm-button.text_delete_other': undefined, // 'Delete all versions'
  /** The text in the "Unpublish now" button in the confirm delete dialog that confirms the action */
  'confirm-delete-dialog.confirm-button.text_unpublish': 'Cofnij publikację teraz',
  /** If no referring documents are found, this text appears above the cancel and confirmation buttons */
  'confirm-delete-dialog.confirmation.text_delete':
    'Czy na pewno chcesz usunąć „<DocumentTitle/>”?',
  /** The confirmation text when the document has multiple versions */
  'confirm-delete-dialog.confirmation.text_delete_few': undefined, // 'Are you sure you want to delete all the versions of this document?'
  /** The confirmation text when the document has multiple versions */
  'confirm-delete-dialog.confirmation.text_delete_many': undefined, // 'Are you sure you want to delete all the versions of this document?'
  /** The confirmation text when the document only has a single version */
  'confirm-delete-dialog.confirmation.text_delete_one': 'Czy na pewno chcesz usunąć ten dokument?',
  /** The confirmation text when the document has multiple versions */
  'confirm-delete-dialog.confirmation.text_delete_other': undefined, // 'Are you sure you want to delete all the versions of this document?'
  /** If no referring documents are found, this text appears above the cancel and confirmation buttons */
  'confirm-delete-dialog.confirmation.text_unpublish':
    'Czy na pewno chcesz cofnąć publikację „<DocumentTitle/>”?',
  /** The text body of the error dialog. */
  'confirm-delete-dialog.error.message.text':
    'Wystąpił błąd podczas ładowania dokumentów odwołujących się.',
  /** The text in the retry button of the confirm delete dialog if an error occurred. */
  'confirm-delete-dialog.error.retry-button.text': 'Ponów próbę',
  /** The header of the confirm delete dialog if an error occurred while the confirm delete dialog was open. */
  'confirm-delete-dialog.error.title.text': 'Błąd',
  /** The header of the confirm delete dialog */
  'confirm-delete-dialog.header.text_delete': 'Usunąć dokument?',
  /** The header of the confirm delete dialog */
  'confirm-delete-dialog.header.text_unpublish': 'Cofnąć publikację dokumentu?',
  /** The text that appears while the referring documents are queried */
  'confirm-delete-dialog.loading.text': 'Wyszukiwanie dokumentów odwołujących się…',
  /** Shown if there are references to other documents but the user does not have the permission to see the relevant document IDs */
  'confirm-delete-dialog.other-reference-count.title_few': undefined, // '{{count}} other references not shown'
  /** Shown if there are references to other documents but the user does not have the permission to see the relevant document IDs */
  'confirm-delete-dialog.other-reference-count.title_many': undefined, // '{{count}} other references not shown'
  /** Shown if there are references to other documents but the user does not have the permission to see the relevant document IDs */
  'confirm-delete-dialog.other-reference-count.title_one': '1 inne odniesienie nie pokazane',
  /** Shown if there are references to other documents but the user does not have the permission to see the relevant document IDs */
  'confirm-delete-dialog.other-reference-count.title_other': undefined, // '{{count}} other references not shown'
  /** Text in the tooltip of this component if hovering over the info icon */
  'confirm-delete-dialog.other-reference-count.tooltip':
    'Nie możemy wyświetlić metadanych dla tych odniesień z powodu braku tokenu dostępu do powiązanych zbiorów danych.',
  /** Appears when unable to render a document preview in the referring document list */
  'confirm-delete-dialog.preview-item.preview-unavailable.subtitle': 'ID: {{documentId}}',
  /** Appears when unable to render a document preview in the referring document list */
  'confirm-delete-dialog.preview-item.preview-unavailable.title': 'Podgląd niedostępny',
  /** Warns the user of affects to other documents if the action is confirmed (delete) */
  'confirm-delete-dialog.referential-integrity-disclaimer.text_delete':
    'Jeśli usuniesz ten dokument, dokumenty, które się do niego odwołują, nie będą mogły go już wykorzystywać.',
  /** Warns the user of affects to other documents if the action is confirmed (unpublish) */
  'confirm-delete-dialog.referential-integrity-disclaimer.text_unpublish':
    'Jeśli cofniesz publikację tego dokumentu, dokumenty, które się do niego odwołują, nie będą mogły go już wykorzystywać.',
  /** Tells the user the count of how many other referring documents there are before listing them. (plural) */
  'confirm-delete-dialog.referring-document-count.text_few': undefined, // '{{count}} documents refer to “<DocumentTitle/>”'
  /** Tells the user the count of how many other referring documents there are before listing them. (plural) */
  'confirm-delete-dialog.referring-document-count.text_many': undefined, // '{{count}} documents refer to “<DocumentTitle/>”'
  /** Tells the user the count of how many other referring documents there are before listing them. (singular) */
  'confirm-delete-dialog.referring-document-count.text_one':
    '1 dokument odwołuje się do „<DocumentTitle/>”',
  /** Tells the user the count of how many other referring documents there are before listing them. (plural) */
  'confirm-delete-dialog.referring-document-count.text_other': undefined, // '{{count}} documents refer to “<DocumentTitle/>”'
  /** Describes the list of documents that refer to the one trying to be deleted (delete) */
  'confirm-delete-dialog.referring-documents-descriptor.text_delete':
    'Nie możesz być w stanie usunąć „<DocumentTitle/>”, ponieważ następujące dokumenty odnoszą się do niego:',
  /** Describes the list of documents that refer to the one trying to be deleted (unpublish) */
  'confirm-delete-dialog.referring-documents-descriptor.text_unpublish':
    'Nie możesz być w stanie cofnąć publikacji „<DocumentTitle/>”, ponieważ następujące dokumenty odnoszą się do niego:',

  /** The text for the cancel button in the confirm dialog used in document action shortcuts if none is provided */
  'confirm-dialog.cancel-button.fallback-text': 'Anuluj',
  /** The text for the confirm button in the confirm dialog used in document action shortcuts if none is provided */
  'confirm-dialog.confirm-button.fallback-text': 'Potwierdź',

  /** For the default structure definition, the title for the "Content" pane */
  'default-definition.content-title': 'Treść',

  /** The text shown if there was an error while getting the document's title via a preview value */
  'doc-title.error.text': 'Błąd: {{errorMessage}}',
  /** The text shown if the preview value for a document is non-existent or empty */
  'doc-title.fallback.text': 'Bez tytułu',
  /** The text shown if a document's title via a preview value cannot be determined due to an unknown schema type */
  'doc-title.unknown-schema-type.text': 'Nieznany typ schematu: {{schemaType}}',

  /** Accessibility label for the close button of the "Inspect" inspector */
  'document-inspector.close-button.aria-label': 'Zamknij inspektor',
  /** Tooltip text shown for the close button of the document inspector */
  'document-inspector.close-button.tooltip': 'Zamknij',
  /** Accessibility label and tooltip of the button on the top line of the "Inspect" inspector, which copies the whole document */
  'document-inspector.copy-document-button.label': 'Kopiuj dokument',
  /** Accessibility label and tooltip of the button of a line in the "Inspect" inspector, right after it copied the line's value */
  'document-inspector.copy-value-button.copied': 'Skopiowano',
  /** Accessibility label and tooltip of the button that copies the value of a line in the "Inspect" inspector */
  'document-inspector.copy-value-button.label': 'Kopiuj wartość',
  /** Title of the toast shown when the "Inspect" inspector could not copy a line's value */
  'document-inspector.copy-value-toast.title-failed': 'Nie udało się skopiować wartości',
  /**
   * The title shown in the dialog header, when inspecting a valid document
   * @deprecated no longer in use
   */
  'document-inspector.dialog.title': 'Inspekcja <DocumentTitle/>',
  /**
   * The title shown in the dialog header, when the document being inspected is not created yet/has no value
   * @deprecated no longer in use
   */
  'document-inspector.dialog.title-no-value': 'Brak wartości',
  /** Accessibility label for the close button shown when an inspector panel failed to render */
  'document-inspector.error.close-button.aria-label': 'Zamknij panel',
  /** Text explaining that the inspector panel failed to render */
  'document-inspector.error.description': 'Wystąpił błąd podczas renderowania tego panelu.',
  /** Label for the button that attempts to render the inspector panel again */
  'document-inspector.error.retry-button.text': 'Spróbuj ponownie',
  /** The title shown in the inspector panel header when the panel failed to render */
  'document-inspector.error.title': 'Coś poszło nie tak',
  /** Title of the "Inspect" inspector, shown in its header and in the menu item that opens it */
  'document-inspector.menu-item.title': 'Inspekcja',
  /** the placeholder text for the search input of the "Inspect" inspector */
  'document-inspector.search.placeholder': 'Szukaj',
  /** The "parsed" view mode, meaning the JSON is searchable, collapsible etc */
  'document-inspector.view-mode.parsed': 'Przetworzony',
  /** The "raw" view mode, meaning the JSON is presented syntax-highlighted, but with no other features - optimal for copying */
  'document-inspector.view-mode.raw-json': 'Surowy JSON',

  /** Placeholder of the filter input in the variants and releases menus of the document header */
  'document-panel-navigation.filter-placeholder': 'Znajdź',
  /** Label of the releases menu trigger in the document header when no release is selected */
  'document-panel-navigation.releases.button.text': 'Wydania',
  /** Placeholder of the search field in the releases menu of the document header */
  'document-panel-navigation.releases.filter-placeholder': 'Szukaj wydań…',
  /** A scheduled release in the releases menu of the document header: its title and publish date */
  'document-panel-navigation.releases.item.title-with-date': '{{title}} · {{date}}',
  /** Section header listing the releases the document can be added to, when it is in none yet */
  'document-panel-navigation.releases.section.add-to': 'Dodaj ten dokument do',
  /** Section header listing the releases the document can be added to, below the ones it is already in */
  'document-panel-navigation.releases.section.add-to-more': 'Dodaj do kolejnych wydań',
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
  'document-panel-navigation.releases.section.in-releases_one': 'W {{count}} wydaniu',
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
    'Ten dokument nie należy jeszcze do żadnego wydania. Wybierz poniżej wydanie, aby go dodać.',
  /**
   * Section header listing the releases the document has no version in
   * @deprecated no longer in use
   */
  'document-panel-navigation.releases.section.other': 'Inne wydania',
  /** Section header listing the releases the document has a version in, with how many */
  'document-panel-navigation.releases.section.with-document': undefined, // 'Releases with this document ({{count}})'
  /** Label of the scheduled drafts menu trigger in the document header when none is open */
  'document-panel-navigation.scheduled-drafts.button.text': 'Zaplanowane wersje robocze',
  /** Placeholder of the search field in the scheduled drafts menu of the document header */
  'document-panel-navigation.scheduled-drafts.filter-placeholder':
    'Szukaj zaplanowanych wersji roboczych…',
  /** Section header listing the dates the scheduled drafts of the document go out */
  'document-panel-navigation.scheduled-drafts.section.scheduled-for': 'Zaplanowano na',
  /** Label of the variants menu trigger in the document header when no variant is selected */
  'document-panel-navigation.variants.button.text': 'Warianty',
  /** Placeholder of the search field in the variants menu of the document header */
  'document-panel-navigation.variants.filter-placeholder': 'Szukaj definicji wariantów…',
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
  'document-panel-navigation.variants.section.has-variants_one': 'Ma {{count}} wariant',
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
    'Ten dokument nie ma jeszcze żadnych wariantów. Wybierz jeden poniżej, aby utworzyć wariant',
  /** Section header listing the variants the document has versions in, with how many */
  'document-panel-navigation.variants.section.of-document': undefined, // 'Variants of this document ({{count}})'
  /** Section header listing the variants the document has no version in */
  'document-panel-navigation.variants.section.other': 'Inne warianty',
  /** Tooltip on the version count of a variants menu item. `{{bundles}}` lists the bundle titles */
  'document-panel-navigation.variants.versions-tooltip_few': undefined, // '{{count}} versions: {{bundles}}'
  /** Tooltip on the version count of a variants menu item. `{{bundles}}` lists the bundle titles */
  'document-panel-navigation.variants.versions-tooltip_many': undefined, // '{{count}} versions: {{bundles}}'
  /** Tooltip on the version count of a variants menu item. `{{bundles}}` lists the bundle titles */
  'document-panel-navigation.variants.versions-tooltip_one': '{{count}} wersja: {{bundles}}',
  /** Tooltip on the version count of a variants menu item. `{{bundles}}` lists the bundle titles */
  'document-panel-navigation.variants.versions-tooltip_other': undefined, // '{{count}} versions: {{bundles}}'

  /** The text for when a form is hidden */
  'document-view.form-view.form-hidden': 'Ten formularz jest ukryty',
  /** Fallback title shown when a form title is not provided */
  'document-view.form-view.form-title-fallback': 'Bez tytułu',
  /** The text for when the form view is loading a document */
  'document-view.form-view.loading': 'Ładowanie dokumentu…',
  /** The description of the sync lock toast on the form view */
  'document-view.form-view.sync-lock-toast.description':
    'Proszę czekać, aż dokument zostanie zsynchronizowany. Zwykle dzieje się to zaraz po opublikowaniu dokumentu i nie powinno trwać dłużej niż kilka sekund',
  /** The title of the sync lock toast on the form view */
  'document-view.form-view.sync-lock-toast.title': 'Synchronizacja dokumentu…',
  /** Description of the toast shown when recent edits haven't synced for a while (still retrying) */
  'document-view.form-view.sync-pending.description':
    'Będziemy próbować dalej. W międzyczasie Twoje zmiany są przechowywane w przeglądarce.',
  /** Title of the toast shown when recent edits haven't synced for a while (still retrying) */
  'document-view.form-view.sync-pending.title': 'Twoje zmiany nie są zapisywane',
  /** Description of the toast shown when the connection is back and buffered edits are being submitted */
  'document-view.form-view.sync-recovering.description':
    'Edytowanie zostanie wznowione, gdy tylko Twoje zmiany zostaną zapisane.',
  /** Title of the toast shown when the connection is back and buffered edits are being submitted */
  'document-view.form-view.sync-recovering.title': 'Zapisywanie zmian…',
  /** Description of the toast shown when edits have been unsynced long enough that editing is locked */
  'document-view.form-view.sync-stalled.description':
    'Edytowanie jest wstrzymane do czasu zapisania zmian. Twoje zmiany są przechowywane w przeglądarce, więc nie zamykaj tej karty, dopóki nie zakończymy prób.',
  /** Title of the toast shown when edits have been unsynced long enough that editing is locked */
  'document-view.form-view.sync-stalled.title': 'Twoje zmiany nadal nie są zapisywane',

  /** The description for the document favorite action */
  'document.favorites.add-to-favorites': 'Dodaj do ulubionych',
  /** The description for the document unfavorite action */
  'document.favorites.remove-from-favorites': 'Usuń z ulubionych',
  /** Details about a singleton document */
  'document.singleton.details':
    'To jest dokument typu singleton o identyfikatorze "{{documentGroupId}}"',
  /** The label describing singleton documents */
  'document.singleton.label': 'Singleton',

  /** The description for the events inspector when we can't load the document so we default to compare with published */
  'events.compare-with-published.description':
    'Nie możemy załadować zmian dla tego dokumentu, prawdopodobnie z powodu polityki retencji historii w Twoim planie, pokazuje to, jak wersja <strong>{{version}}</strong> porównuje się z wersją <strong>opublikowaną</strong>.',
  /** The title for the events inspector when we can't load the document so we default to compare with published */
  'events.compare-with-published.title': 'Porównanie z opublikowaną wersją',
  /**The title for the menu items that will be shown when expanding a publish release event to inspect the document */
  'events.inspect.release': 'Zbadaj dokument <VersionBadge>{{releaseTitle}}</VersionBadge>',
  /**The title for the menu items that will be shown when expanding a publish draft event to inspect the draft document*/
  'events.open.draft': 'Otwórz dokument <VersionBadge>szkic</VersionBadge>',
  /**The title for the menu items that will be shown when expanding a publish release event to inspect the release*/
  'events.open.release': 'Otwórz wydanie <VersionBadge>{{releaseTitle}}</VersionBadge>',

  /** The text for the add reference item in the incoming references input */
  'incoming-references-input.add-reference-item': 'Dodaj element',
  /** The aria-label for the incoming references list */
  'incoming-references-input.list-label': 'Przychodzące odniesienia typu {{type}}',
  /** The text for the no items in the incoming references input */
  'incoming-references-input.no-items': 'Brak elementów',
  /** The text for the reference from in the incoming references input */
  'incoming-references-input.reference-from': 'Odniesienie od {{type}}',
  /** The text for the schema type not found in the incoming references input */
  'incoming-references-input.schema-type-not-found': 'Nie znaleziono typu schematu {{type}}',
  /** The text for the type to search in the incoming references input */
  'incoming-references-input.type-to-search': 'Wpisz, aby wyszukać',
  /** The text for the loading state in the incoming references input */
  'incoming-references-input.types-loading': 'Ładowanie dokumentów...',
  /** The text for the loading state in the incoming references input */
  'incoming-references-input.types-loading-cross-dataset':
    'Ładowanie dokumentów między zbiorami danych...',
  /** The text for the no references defined in the incoming references input */
  'incoming-references-input.types-not-defined':
    'Nie zdefiniowano przychodzących odniesień dla tego typu, zobacz dokumentację po więcej informacji.',

  /** The text shown if there are no incoming references in the inspector */
  'incoming-references-pane.no-references': 'Nie znaleziono żadnych odwołań przychodzących.',
  /** The text shown if there are no incoming references for a type */
  'incoming-references-pane.no-references-found': 'Nie znaleziono odniesień tego typu.',
  /** The text shown if there is no schema type found for a document in the incoming references pane */
  'incoming-references-pane.schema-type-not-found': 'Nie znaleziono typu schematu {{type}}',

  /** The loading messaging for when the tooltip is still loading permission info */
  'insufficient-permissions-message-tooltip.loading-text': 'Ładowanie…',

  /** --- Menu items --- */
  /** The menu item group title to use for the Action menu items */
  'menu-item-groups.actions-group': 'Akcje',
  /** The menu item group title to use for the Layout menu items */
  'menu-item-groups.layout-group': 'Układ',
  /** The menu item group title to use for the Sort menu items */
  'menu-item-groups.sorting-group': 'Sortowanie',

  /** The menu item title to use the compact view */
  'menu-items.layout.compact-view': 'Widok kompaktowy',
  /** The menu item title to use the detailed view */
  'menu-items.layout.detailed-view': 'Widok szczegółowy',
  /** The menu item title that restores the structure-configured default layout */
  'menu-items.layout.restore-default': 'Widok domyślny',
  /** Tooltip shown when the restore-default layout item is disabled (default already in use) */
  'menu-items.layout.restore-default.disabled-reason': 'Widok domyślny jest już używany',
  /** The menu item title to Sort by Created */
  'menu-items.sort-by.created': 'Sortuj według daty utworzenia',
  /** The menu item title to Sort by Last Edited */
  'menu-items.sort-by.last-edited': 'Sortuj według ostatniej edycji',
  /** The menu item title that restores the structure-configured default sort order */
  'menu-items.sort-by.restore-default': 'Domyślne sortowanie',
  /** Tooltip shown when the restore-default sort item is disabled (default already in use) */
  'menu-items.sort-by.restore-default.disabled-reason':
    'Domyślna kolejność sortowania jest już używana',

  /** The link text of the no document type screen that appears directly below the subtitle */
  'no-document-types-screen.link-text': 'Dowiedz się, jak dodać typ dokumentu →',
  /** The subtitle of the no document type screen that appears directly below the title */
  'no-document-types-screen.subtitle':
    'Proszę zdefiniować przynajmniej jeden typ dokumentu w swoim schemacie.',
  /** The title of the no document type screen */
  'no-document-types-screen.title': 'Brak typów dokumentów',

  /** Text shown on back button visible on smaller breakpoints */
  'pane-header.back-button.text': 'Wstecz',
  /** tooltip text (via `title` attribute) for the menu button */
  'pane-header.context-menu-button.tooltip': 'Pokaż menu',
  /** Appears in a document list pane header if there are more than one option for create. This is the label for that menu */
  'pane-header.create-menu.label': 'Utwórz',
  /** Tooltip displayed on the create new button in document lists */
  'pane-header.create-new-button.tooltip': 'Utwórz nowy dokument',
  /** The `aria-label` for the disabled button in the pane header if create permissions are granted */
  'pane-header.disabled-created-button.aria-label': 'Niewystarczające uprawnienia',

  /** The text shown in the tooltip of pane item previews of documents if there are unpublished edits */
  'pane-item.draft-status.has-draft.tooltip': 'Edytowano <RelativeTime/>',
  /** The text shown in the tooltip of pane item previews of documents if there are no unpublished edits */
  'pane-item.draft-status.no-draft.tooltip': 'Brak nieopublikowanych zmian',
  /** The subtitle tor pane item previews if there isn't a matching schema type found */
  'pane-item.missing-schema-type.subtitle': 'Dokument: <Code>{{documentId}}</Code>',
  /** The title tor pane item previews if there isn't a matching schema type found */
  'pane-item.missing-schema-type.title':
    'Nie znaleziono schematu dla typu <Code>{{documentType}}</Code>',
  /** The text shown in the tooltip of pane item previews of documents if there are unpublished edits */
  'pane-item.published-status.has-published.tooltip': 'Opublikowano <RelativeTime/>',
  /** The text shown in the tooltip of pane item previews of documents if there are no unpublished edits */
  'pane-item.published-status.no-published.tooltip': 'Brak nieopublikowanych zmian',

  /** The text used in the document header title if there is an error */
  'panes.document-header-title.error.text': 'Błąd: {{error}}',
  /** The text used in the document header title if creating a new item */
  'panes.document-header-title.new.text': 'Nowy {{schemaType}}',
  /** The text used in the document header title if no other title can be determined */
  'panes.document-header-title.untitled.text': 'Bez tytułu',
  /** The help text saying that we have given up on automatic retry */
  'panes.document-list-pane.error.max-retries-attempted': undefined, // 'Not automatically retrying after {{count}} unsuccessful attempts.'
  /** The help text saying that we'll retry fetching the document list */
  'panes.document-list-pane.error.retrying': 'Ponawianie próby…',
  /** The error text on the document list pane */
  'panes.document-list-pane.error.text': 'Błąd: <Code>{{error}}</Code>',
  /** The error text on the document list pane */
  'panes.document-list-pane.error.text.dev': 'Błąd: <Code>{{error}}</Code>',
  /** The error text on the document list pane if the browser appears to be offlline */
  'panes.document-list-pane.error.text.offline': 'Połączenie internetowe wydaje się być offline.',
  /** The error title on the document list pane */
  'panes.document-list-pane.error.title': 'Nie można pobrać elementów listy',
  'panes.document-list-pane.error.will-retry-automatically_few': undefined, // 'Retrying… (#{{count}}).'
  'panes.document-list-pane.error.will-retry-automatically_many': undefined, // 'Retrying… (#{{count}}).'
  /** The help text saying that we'll retry fetching the document list */
  'panes.document-list-pane.error.will-retry-automatically_one': 'Ponawianie próby…',
  'panes.document-list-pane.error.will-retry-automatically_other': undefined, // 'Retrying… (#{{count}}).'
  /** The text of the document list pane if more than a maximum number of documents are returned */
  'panes.document-list-pane.max-items.text': 'Wyświetlanie maksymalnie {{limit}} dokumentów',
  /** The text of the document list pane if no documents are found for a specified type */
  'panes.document-list-pane.no-documents-of-type.text': 'Brak dokumentów tego typu',
  /** The text of the document list pane if no documents are found */
  'panes.document-list-pane.no-documents.text': 'Nie znaleziono wyników',
  /** The text of the document list pane if no documents are found matching specified criteria */
  'panes.document-list-pane.no-matching-documents.text': 'Brak pasujących dokumentów',
  /** The search input for the search input on the document list pane */
  'panes.document-list-pane.reconnecting': 'Próba połączenia…',
  /** The aria-label for the search input on the document list pane */
  'panes.document-list-pane.search-input.aria-label': 'Szukaj na liście',
  /** The search input for the search input on the document list pane */
  'panes.document-list-pane.search-input.placeholder': 'Szukaj na liście',
  /** The aria-label for the sort-order control shown beneath the document list search input */
  'panes.document-list-pane.search-ordering.aria-label': 'Zmień kolejność wyników wyszukiwania',
  /** The label for the sort-order control beneath the search input, summarising the applied ordering (e.g. "Sorted by relevance") */
  'panes.document-list-pane.search-ordering.label': 'Posortowane według: {{order}}',
  /** The label for the relevance (best match) option in the document list search sort-order control */
  'panes.document-list-pane.search-ordering.relevance': 'Trafność',
  /** The sort-order control summary shown when results are ranked by relevance */
  'panes.document-list-pane.search-ordering.summary-relevance': 'Posortowane według trafności',
  /** The tooltip text shown when a sort menu item references fields not present in the current schema */
  'panes.document-list-pane.sort-order.disabled-reason':
    'Ta opcja sortowania używa pól, które nie są częścią tego typu dokumentu',
  /** The summary title when displaying an error for a document operation result */
  'panes.document-operation-results.error.summary.title': 'Szczegóły',
  /** The text when a generic operation failed (fallback, generally not shown)  */
  'panes.document-operation-results.operation-error': 'Wystąpił błąd podczas {{context}}',
  /** The text when a delete operation failed  */
  'panes.document-operation-results.operation-error_delete':
    'Wystąpił błąd podczas próby usunięcia tego dokumentu. Zazwyczaj oznacza to, że istnieją inne dokumenty, które się do niego odnoszą.',
  /** The text when an unpublish operation failed  */
  'panes.document-operation-results.operation-error_unpublish':
    'Wystąpił błąd podczas próby cofnięcia publikacji tego dokumentu. Zazwyczaj oznacza to, że istnieją inne dokumenty, które się do niego odnoszą.',
  /** The text when a generic operation succeeded (fallback, generally not shown)  */
  'panes.document-operation-results.operation-success':
    'Pomyślnie wykonano {{context}} na dokumencie',
  /** The text when copy document ID operation succeeded */
  'panes.document-operation-results.operation-success_copy-id':
    'ID dokumentu skopiowane do schowka',
  /** The text when copy URL operation succeeded  */
  'panes.document-operation-results.operation-success_copy-url':
    'Adres URL dokumentu skopiowany do schowka',
  /**  */
  'panes.document-operation-results.operation-success_createVersion':
    '<Strong>{{title}}</Strong> został dodany do wydania',
  /** The text when a delete operation succeeded  */
  'panes.document-operation-results.operation-success_delete': 'Dokument został pomyślnie usunięty',
  /** The text when a discard changes operation succeeded  */
  'panes.document-operation-results.operation-success_discardChanges':
    'Wszystkie zmiany od ostatniej publikacji zostały teraz odrzucone. Odrzucony szkic można nadal odzyskać z historii',
  /** The text when a duplicate operation succeeded  */
  'panes.document-operation-results.operation-success_duplicate':
    'Dokument został pomyślnie zduplikowany',
  /** The text when a publish operation succeeded  */
  'panes.document-operation-results.operation-success_publish': 'Dokument został opublikowany',
  /** The text when a publish operation succeeded in an anonymous version */
  'panes.document-operation-results.operation-success_publishVersion':
    'Wersja została opublikowana',
  /** The text when a restore operation succeeded  */
  'panes.document-operation-results.operation-success_restore':
    '<Strong>{{title}}</Strong> został przywrócony',
  /** The text when an unpublish operation succeeded  */
  'panes.document-operation-results.operation-success_unpublish':
    'Dokument został cofnięty z publikacji. Z najnowszej opublikowanej wersji utworzono szkic.',
  /** The text when an unpublish operation succeeded for a document in a release */
  'panes.document-operation-results.operation-success_unpublishVersion':
    'Wersja zostanie cofnięta z publikacji, gdy wydanie zostanie opublikowane',
  /** The document title shown when document title is "undefined" in operation message */
  'panes.document-operation-results.operation-undefined-title': 'Bez tytułu',
  /** The loading message for the document not found pane */
  'panes.document-pane.document-not-found.loading': 'Ładowanie dokumentu…',
  /** The text of the document not found pane if the schema is known */
  'panes.document-pane.document-not-found.text':
    'Typ dokumentu nie jest zdefiniowany, i dokument z identyfikatorem <Code>{{id}}</Code> nie mógł zostać znaleziony.',
  /** The title of the document not found pane if the schema is known */
  'panes.document-pane.document-not-found.title': 'Dokument nie został znaleziony',
  /** The text of the document not found pane if the schema is not found */
  'panes.document-pane.document-unknown-type.text':
    'Ten dokument ma typ schematu <Code>{{documentType}}</Code>, który nie jest zdefiniowany jako typ w lokalnym schemacie studia treści.',
  /** The title of the document not found pane if the schema is not found or unknown */
  'panes.document-pane.document-unknown-type.title':
    'Nieznany typ dokumentu: <Code>{{documentType}}</Code>',
  /** The title of the document not found pane if the schema is unknown */
  'panes.document-pane.document-unknown-type.without-schema.text':
    'Ten dokument nie istnieje i nie został dla niego określony żaden typ schematu.',
  /** The loading message shown while the document targeted by the selected variant is resolving */
  'panes.document-pane.variant-target.loading': 'Ładowanie dokumentu…',
  /** Default message shown while resolving the structure definition for an asynchronous node */
  'panes.resolving.default-message': 'Ładowanie…',
  /** Message shown in place of the structure while a document opened from a link is being found in it */
  'panes.resolving.finding-document-message': 'Wyszukiwanie dokumentu w strukturze…',
  /** Message shown while resolving the structure definition for an asynchronous node and it is taking a while (more than 5s) */
  'panes.resolving.slow-resolve-message': 'Wciąż ładowanie…',
  /** The text to display when type is missing */
  'panes.unknown-pane-type.missing-type.text':
    'Element struktury nie zawiera wymaganej właściwości <Code>type</Code>.',
  /** The title of the unknown pane */
  'panes.unknown-pane-type.title': 'Nieznany typ panelu',
  /** The text to display when type is unknown */
  'panes.unknown-pane-type.unknown-type.text':
    'Element struktury typu <Code>{{type}}</Code> nie jest znaną jednostką.',

  /** The text for the "Open preview" action for a document */
  'production-preview.menu-item.title': 'Otwórz podgląd',

  /** The text for the confirm button in the request permission dialog used in the permissions banner */
  'request-permission-dialog.confirm-button.text': 'Wyślij prośbę',
  /** The description text for the request permission dialog used in the permissions banner */
  'request-permission-dialog.description.text':
    'Twoja prośba zostanie wysłana do administratora(ów) projektu. Jeśli chcesz, możesz również dołączyć notatkę',
  /** The header/title for the request permission dialog used in the permissions banner */
  'request-permission-dialog.header.text': 'Poproś o dostęp do edycji',
  /** The text describing the note input for the request permission dialog used in the permissions banner */
  'request-permission-dialog.note-input.description.text': 'Jeśli chcesz, możesz dodać notatkę',
  /** The placeholder for the note input in the request permission dialog used in the permissions banner */
  'request-permission-dialog.note-input.placeholder.text': 'Dodaj notatkę...',
  /** The error/warning text in the request permission dialog when the user's request has been declined */
  'request-permission-dialog.warning.denied.text':
    'Twoja prośba o dostęp do tego projektu została odrzucona.',
  /** The error/warning text in the request permission dialog when the user's request has been denied due to too many outstanding requests */
  'request-permission-dialog.warning.limit-reached.text':
    'Osiągnięto limit wniosków o role we wszystkich projektach. Poczekaj przed wysłaniem kolejnych wniosków lub skontaktuj się z administratorem w celu uzyskania pomocy.',

  /** Label for button when status is saved */
  'status-bar.document-status-pulse.status.saved.text': 'Zapisano',
  /** Label for button when status is syncing */
  'status-bar.document-status-pulse.status.syncing.text': 'Zapisywanie...',
  /** Accessibility label indicating when the document was last published, in relative time, eg "3 weeks ago" */
  'status-bar.publish-status-button.last-published-time.aria-label':
    'Ostatnio opublikowano {{relativeTime}}',
  /** Text for tooltip showing explanation of timestamp/relative time, eg "Last published <RelativeTime/>" */
  'status-bar.publish-status-button.last-published-time.tooltip':
    'Ostatnio opublikowano <RelativeTime/>',
  /** Accessibility label indicating when the document was last updated, in relative time, eg "2 hours ago" */
  'status-bar.publish-status-button.last-updated-time.aria-label':
    'Ostatnio zaktualizowano {{relativeTime}}',
  /** Text for tooltip showing explanation of timestamp/relative time, eg "Last updated <RelativeTime/>" */
  'status-bar.publish-status-button.last-updated-time.tooltip':
    'Ostatnio zaktualizowano <RelativeTime/>',
  /** Aria label for the button */
  'status-bar.review-changes-button.aria-label': 'Przejrzyj zmiany',
  /** Label for button when status is saved */
  'status-bar.review-changes-button.status.saved.text': 'Zapisano!',
  /** Label for button when status is syncing */
  'status-bar.review-changes-button.status.syncing.text': 'Zapisywanie...',
  /** Text for the secondary text for tooltip for the button */
  'status-bar.review-changes-button.tooltip.changes-saved': 'Zmiany zapisane',
  /** Primary text for tooltip for the button */
  'status-bar.review-changes-button.tooltip.text': 'Przejrzyj zmiany',

  /** The text that appears in side the documentation link */
  'structure-error.docs-link.text': 'Zobacz dokumentację',
  /** Labels the error message or error stack of the structure error screen */
  'structure-error.error.label': 'Błąd',
  /** The header that appears at the top of the error screen */
  'structure-error.header.text': 'Napotkano błąd podczas odczytywania struktury',
  /** The text in the reload button to retry rendering the structure */
  'structure-error.reload-button.text': 'Przeładuj',
  /** Labels the structure path of the structure error screen */
  'structure-error.structure-path.label': 'Ścieżka struktury',

  /** The aria label for the menu button in the timeline item */
  'timeline-item.menu-button.aria-label': 'Otwórz menu akcji',
  /** The text for the tooltip in menu button the timeline item */
  'timeline-item.menu-button.tooltip': 'Akcje',
  /** The text for the collapse action in the timeline item menu */
  'timeline-item.menu.action-collapse': 'Zwiń',
  /** The text for the expand action in the timeline item menu */
  'timeline-item.menu.action-expand': 'Rozwiń',
  /** The text for the published event menu tooltip when the release is not found */
  'timeline-item.not-found-release.tooltip': 'Nie znaleziono wydania z id "{{releaseId}}"',

  /** The text for the "Inline changes" action, which is used to toggle the visibility of content diffs inside inputs */
  'toggle-inline-changes.menu-item.title': 'Zmiany w tekście',
})
