import {removeUndefinedLocaleResources} from 'sanity'

export default removeUndefinedLocaleResources({
  /** Label for the "Copy document ID" menu item */
  'action.copy-document-id.label': "Copia l'ID del document",
  /** Tooltip for the copy actions dropdown button in the document panel header */
  'action.copy-document-url.label': "Copia l'URL del document",
  /** Label for the "Copy document URL" menu item */
  'action.copy-link-to-document.label': "Copia l'URL del document",
  /** Tooltip when action button is disabled because the operation is not ready   */
  'action.delete.disabled.not-ready': 'Operació no preparada',
  /** Tooltip when action button is disabled because the document does not exist */
  'action.delete.disabled.nothing-to-delete':
    'Aquest document encara no existeix o ja ha estat eliminat',
  /** Tooltip when action button is disabled because the document exists in scheduled releases */
  'action.delete.disabled.scheduled-release':
    'Aquest document no es pot eliminar ja que existeix dins de les publicacions programades',
  /** Tooltip when action button is disabled because the selected release or variant does not contain this document */
  'action.delete.disabled.target-not-found':
    'La versió o variant seleccionada no conté aquest document',
  /** Label for the "Delete" document action button */
  'action.delete.label': 'Elimina',
  /** Label for the "Delete" document action while the document is being deleted */
  'action.delete.running.label': 'Eliminant…',
  /** Tooltip when action is disabled because the document is linked to Canvas */
  'action.disabled-by-canvas.tooltip':
    'Algunes accions del document estan desactivades per a documents vinculats a Canvas',
  /** Message prompting the user to confirm discarding changes */
  'action.discard-changes.confirm-dialog.confirm-discard-changes':
    "Estàs segur que vols descartar tots els canvis des de l'última publicació?",
  /** Message prompting the user to confirm discarding changes */
  'action.discard-changes.confirm-dialog.confirm-discard-changes-draft':
    "Esteu segurs que voleu descartar tots els canvis i eliminar aquest document d'esborrany?",
  /**Header for the confirm discard dialog */
  'action.discard-changes.confirm-dialog.header.text': 'Descartar els canvis?',
  /** Tooltip when action is disabled because the document has no unpublished changes */
  'action.discard-changes.disabled.no-change': 'Aquest document no té canvis sense publicar',
  /** Tooltip when action is disabled because the document is not published */
  'action.discard-changes.disabled.not-published': 'Aquest document no està publicat',
  /** Tooltip when action button is disabled because the operation is not ready   */
  'action.discard-changes.disabled.not-ready': 'Operació no preparada',
  /** Tooltip when action is disabled because the selected release or variant does not contain this document */
  'action.discard-changes.disabled.target-not-found':
    'La versió o variant seleccionada no conté aquest document',
  /** Label for the "Discard changes" document action */
  'action.discard-changes.label': 'Descarta els canvis',
  /** Tooltip when action is disabled because the operation is not ready   */
  'action.duplicate.disabled.not-ready': 'Operació no preparada',
  /** Tooltip when action is disabled because the document doesn't exist */
  'action.duplicate.disabled.nothing-to-duplicate':
    'Aquest document encara no existeix, així que no hi ha res per duplicar',
  /** Tooltip when action is disabled because the selected release or variant does not contain this document */
  'action.duplicate.disabled.target-not-found':
    'La versió o variant seleccionada no conté aquest document',
  /** Label for the "Duplicate" document action */
  'action.duplicate.label': 'Duplica',
  /** Label for the "Duplicate" document action while the document is being duplicated */
  'action.duplicate.running.label': 'Duplicant…',
  /** Tooltip when publish button is disabled because the document is already published, and published time is unavailable.*/
  'action.publish.already-published.no-time-ago.tooltip': 'Ja publicat',
  /** Tooltip when publish button is disabled because the document is already published.*/
  'action.publish.already-published.tooltip': 'Publicat {{timeSincePublished}}',
  /** Tooltip when action is disabled because the version is published as part of its release */
  'action.publish.disabled.not-publishable':
    'Aquesta versió es publica com a part de la seva versió de llançament',
  /** Tooltip when action is disabled because the studio is not ready.*/
  'action.publish.disabled.not-ready': 'Operació no preparada',
  /** Tooltip when action is disabled because the selected release or variant does not contain this document */
  'action.publish.disabled.target-not-found':
    'La versió o variant seleccionada no conté aquest document',
  /** Label for action when there are pending changes.*/
  'action.publish.draft.label': 'Publica',
  /** Label for the "Publish" document action */
  'action.publish.label': 'Publica',
  /** Label for the "Publish" document action when the document has live edit enabled.*/
  'action.publish.live-edit.label': 'Publica',
  /** Fallback tooltip for the "Publish" document action when publish is invoked for a document with live edit enabled.*/
  'action.publish.live-edit.publish-disabled':
    "No es pot publicar ja que l'Edició en Directe està activada per a aquest tipus de document",
  /** Tooltip for the "Publish" document action when the document has live edit enabled.*/
  'action.publish.live-edit.tooltip':
    "L'Edició en Directe està activada per a aquest tipus de contingut i la publicació es realitza automàticament a mesura que fas canvis",
  /** Tooltip when publish button is disabled because there are no changes.*/
  'action.publish.no-changes.tooltip': 'No hi ha canvis sense publicar',
  /** Label for the "Publish" document action when there are no changes.*/
  'action.publish.published.label': 'Publicat',
  /** Label for the "Publish" document action while publish is being executed.*/
  'action.publish.running.label': 'Publicant…',
  /** Label for the "Publish" document action while publish is being executed.*/
  'action.publish.validation-in-progress.label': 'Validant el document…',
  /** Toast description when trying to publish with validation errors */
  'action.publish.validation-issues-toast.description':
    'Si us plau, corregeix els errors de validació abans de publicar',
  /** Toast title when trying to publish with validation errors */
  'action.publish.validation-issues-toast.title': 'Errors de validació',
  /** Tooltip when the "Publish" document action is disabled due to validation issues */
  'action.publish.validation-issues.tooltip':
    'Hi ha errors de validació que cal corregir abans que aquest document pugui ser publicat',
  /** Tooltip when publish button is waiting for validation and async tasks to complete.*/
  'action.publish.waiting': 'Esperant a que les tasques acabin abans de publicar',
  /** Message prompting the user to confirm that they want to restore to an earlier revision*/
  'action.restore.confirm.message': 'Estàs segur que vols restaurar aquest document?',
  /** Fallback tooltip for when user is looking at the initial revision */
  'action.restore.disabled.cannot-restore-initial': 'No pots restaurar a la revisió inicial',
  /** Label for the "Restore" document action */
  'action.restore.label': 'Revertir a la revisió',
  /** Default tooltip for the action */
  'action.restore.tooltip': 'Restaurar a aquesta revisió',
  /** Tooltip when action is disabled because the version is already marked for unpublishing */
  'action.unpublish.disabled.already-unpublished':
    'Aquest document ja està configurat per ser despublicat',
  /** Tooltip when action is disabled because the document is not already published */
  'action.unpublish.disabled.not-published': 'Aquest document no està publicat',
  /** Tooltip when action is disabled because the operation is not ready   */
  'action.unpublish.disabled.not-ready': 'Operació no preparada',
  /** Tooltip when action is disabled because the selected release or variant does not contain this document */
  'action.unpublish.disabled.target-not-found':
    'La versió o variant seleccionada no conté aquest document',
  /** Label for the "Unpublish" document action */
  'action.unpublish.label': 'Despublicar',
  /** Fallback tooltip for the Unpublish document action when publish is invoked for a document with live edit enabled.*/
  'action.unpublish.live-edit.disabled':
    "Aquest document té l'edició en viu activada i no pot ser despublicat",

  /** Description for the archived release banner, rendered when viewing the history of a version document from the publihed view */
  'banners.archived-release.description':
    'Aquesta versió del document pertany a la versió arxivada <VersionBadge>{{title}}</VersionBadge>',
  /** Description for the archived scheduled draft banner, rendered when viewing the history of a cardinality one release document */
  'banners.archived-scheduled-draft.description': 'Aquest esborrany programat està arxivat',
  /** The explanation displayed when a user attempts to create a new draft document, but the draft model is not switched on */
  'banners.choose-new-document-destination.cannot-create-draft-document':
    "No es pot crear un document d'esborrany.",
  /** The explanation displayed when a user attempts to create a new published document, but the schema type doesn't support live-editing */
  'banners.choose-new-document-destination.cannot-create-published-document':
    'No es pot crear un document publicat.',
  /** The prompt displayed when a user must select a different perspective in order to create a document */
  'banners.choose-new-document-destination.choose-destination':
    'Trieu una destinació per a aquest document:',
  /** The explanation displayed when a user attempts to create a new document in a release, but the selected release is inactive */
  'banners.choose-new-document-destination.release-inactive':
    'El llançament <VersionBadge>{{title}}</VersionBadge> no està actiu.',
  /** The text for the restore button on the deleted document banner */
  'banners.deleted-document-banner.restore-button.text': 'Restaurar la revisió més recent',
  /** The text content for the deleted document banner */
  'banners.deleted-document-banner.text': 'Aquest document ha estat eliminat.',
  /** The text content for the deprecated document type banner */
  'banners.deprecated-document-type-banner.text': 'Aquest tipus de document ha estat obsolet.',
  /** The text for publish action for discarding the version */
  'banners.live-edit-draft-banner.discard.tooltip': 'Descartar esborrany',
  /** The text for publish action for the draft banner */
  'banners.live-edit-draft-banner.publish.tooltip': 'Publicar per continuar editant',
  /** The text content for the live edit document when it's a draft */
  'banners.live-edit-draft-banner.text':
    "El tipus <strong>{{schemaType}}</strong> té <code>liveEdit</code> activat, però existeix una versió esborrany d'aquest document. Publica o descarta l'esborrany per continuar editant-lo en viu.",
  /** The label for the "compare draft" action */
  'banners.obsolete-draft.actions.compare-draft.text': "Compara l'esborrany",
  /** Tooltip when compare draft is disabled because the published document does not exist */
  'banners.obsolete-draft.actions.compare-draft.tooltip':
    'El document publicat no existeix, de manera que aquest esborrany no es pot comparar.',
  /** The label for the "discard draft" action */
  'banners.obsolete-draft.actions.discard-draft.text': "Descarta l'esborrany",
  /** The label for the "publish draft" action */
  'banners.obsolete-draft.actions.publish-draft.text': "Publica l'esborrany",
  /** The warning displayed when editing a document that has an obsolete draft because the draft model is not switched on */
  'banners.obsolete-draft.draft-model-inactive.text':
    "L'espai de treball no té esborranys habilitats, però existeix una versió d'esborrany d'aquest document.",
  /** The text content for the paused scheduled draft banner */
  'banners.paused-scheduled-draft.text':
    "Programació pausada mentre s'edita. Prem Programar per reactivar o triar una nova data.",
  /** The text for the permission check banner if the user only has multiple roles, but they do not allow publishing this document */
  'banners.permission-check-banner.missing-permission_create_many': undefined, // 'Your roles <Roles/> do not have permission to publish this document.'
  /** The text for the permission check banner if the user only has one role, and it does not allow publishing this document */
  'banners.permission-check-banner.missing-permission_create_one':
    'El teu rol <Roles/> no té permís per publicar aquest document.',
  /** The text for the permission check banner if the user only has multiple roles, but they do not allow publishing this document */
  'banners.permission-check-banner.missing-permission_create_other':
    'Els teus rols <Roles/> no tenen permís per publicar aquest document.',
  /** The text for the permission check banner if the user only has multiple roles, but they do not allow editing this document */
  'banners.permission-check-banner.missing-permission_update_many': undefined, // 'Your roles <Roles/> do not have permission to edit this document.'
  /** The text for the permission check banner if the user only has one role, and it does not allow editing this document */
  'banners.permission-check-banner.missing-permission_update_one':
    'El teu rol <Roles/> no té permís per editar aquest document.',
  /** The text for the permission check banner if the user only has multiple roles, but they do not allow editing this document */
  'banners.permission-check-banner.missing-permission_update_other':
    'Els teus rols <Roles/> no tenen permís per editar aquest document.',
  /** The pending text for the request permission button that appears for viewer roles */
  'banners.permission-check-banner.request-permission-button.sent': "Sol·licitud d'editor enviada",
  /** The text for the request permission button that appears for viewer roles */
  'banners.permission-check-banner.request-permission-button.text': 'Demanar per editar',
  /** Description for the archived release banner, rendered when viewing the history of a version document from the published view */
  'banners.published-release.description':
    'Estàs veient un document de només lectura que va ser publicat com a part de <VersionBadge>{{title}}</VersionBadge>. No es pot editar',
  /** Action that switches from the published perspective to drafts */
  'banners.published.see-draft.action': "Mostra l'esborrany",
  /** Banner shown for non-live-edit documents with a published sibling in the published perspective */
  'banners.published.see-draft.text':
    'Aquest és un document publicat. Canvia als esborranys per editar-lo.',
  /** The text for the reload button */
  'banners.reference-changed-banner.reason-changed.reload-button.text': 'Recarrega la referència',
  /** The text for the reference change banner if the reason is that the reference has been changed */
  'banners.reference-changed-banner.reason-changed.text':
    "Aquesta referència ha canviat des que l'has oberta.",
  /** The text for the close button */
  'banners.reference-changed-banner.reason-removed.close-button.text': 'Tanca la referència',
  /** The text for the reference change banner if the reason is that the reference has been deleted */
  'banners.reference-changed-banner.reason-removed.text':
    "Aquesta referència s'ha eliminat des que l'has oberta.",
  /** The text that appears for the action button to add the current document to the global bundle, this happens when user is viewing an anonymous bundle */
  'banners.release.action.add-to-bundle': 'Afegeix al bundle',
  /** The text that appears for the action button to add the current document to the global release */
  'banners.release.action.add-to-release': 'Afegeix a la publicació',
  /** The text that appears for the action button to add the current document to the global release */
  'banners.release.action.open-to-edit': 'Obre la publicació per editar',
  /** Toast description in case an error occurs when adding a document to a release  */
  'banners.release.error.description':
    "S'ha produït un error en afegir el document a la publicació: {{message}}",
  /** Toast title in case an error occurs when adding a document to a release  */
  'banners.release.error.title': 'Error en afegir el document a la publicació',
  /** The kind of an agent bundle, before its chip in the not-in-release banner */
  'banners.release.lead.bundle': 'paquet',
  /**
   * The word before a release's chip in the release banners ("the release [Winter sale]"). The chip renders it on one line
   * with the name, so the sentences leave it out.
   */
  'banners.release.lead.release': 'llançament',
  /** The text for the banner that appears when a document only has versions but is in a draft or published pinned release */
  'banners.release.navigate-to-edit-description': 'El document només existeix a la',
  /** The text for the banner that appears when a document only has versions but is in a draft or published pinned release */
  'banners.release.navigate-to-edit-description-end_many': undefined, // 'releases'
  /** The text for the banner that appears when a document only has versions but is in a draft or published pinned release */
  'banners.release.navigate-to-edit-description-end_one': 'publicació',
  /** The text for the banner that appears when a document only has versions but is in a draft or published pinned release */
  'banners.release.navigate-to-edit-description-end_other': 'publicacions',
  /** The text for the banner that appears when there are multiple versions but no drafts or published, more than one extra releases */
  'banners.release.navigate-to-edit-description-multiple_many': undefined, // 'This document is part of the <VersionBadge/> release and {{count}} more releases'
  /** The text for the banner that appears when there are multiple versions but no drafts or published, only one extra releases */
  'banners.release.navigate-to-edit-description-multiple_one':
    'Aquest document forma part de la publicació <VersionBadge/> i {{count}} publicació més.',
  /** The text for the banner that appears when there are multiple versions but no drafts or published, more than one extra releases */
  'banners.release.navigate-to-edit-description-multiple_other':
    'Aquest document forma part de la publicació <VersionBadge/> i {{count}} publicacions més',
  /** The text for the banner that appears when a document is not part of any release
   * @deprecated – no longer in use
   * */
  'banners.release.navigate-to-edit-description-none':
    'Aquest document no forma part de cap llançament',
  /** The text for the banner that appears when a document only has one version but is in a draft or published pinned release */
  'banners.release.navigate-to-edit-description-single':
    'Aquest document forma part de la publicació <VersionBadge/>',
  /** The text for the banner that appears when a document is not in the current global release */
  'banners.release.not-in-release':
    'No està a la publicació <VersionBadge>{{title}}</VersionBadge>.',
  /** The not-in-release banner with Variants on, for a scheduled release: it can't take new documents, so there is no "yet" */
  'banners.release.not-in-release-scheduled':
    'Aquest document no és a <VersionBadge>{{title}}</VersionBadge>.',
  /** The not-in-release banner with Variants on: the chip carries the kind ("release") before the name */
  'banners.release.not-in-release-yet':
    'Aquest document encara no és a <VersionBadge>{{title}}</VersionBadge>.',
  /** Description of toast that will appear in case of latency between the user adding a document to a release and the UI reflecting it */
  'banners.release.waiting.description':
    "Espera mentre el document s'afegeix a la publicació. No hauria de trigar més de uns segons.",
  /** Title of toast that will appear in case of latency between the user adding a document to a release and the UI reflecting it */
  'banners.release.waiting.title': 'Afegint document a la publicació…',
  /** The text for the revision not found banner */
  'banners.revision-not-found.description':
    "No hem pogut trobar la revisió del document seleccionada, si us plau seleccioneu una altra entrada de la llista d'historial.",
  /** The text content for the scheduled draft override banner */
  'banners.scheduled-draft-override-banner.text':
    "Existeix un esborrany programat per a aquest document. Si publiqueu canvis ara, seran sobreescrits quan s'executi la programació.",
  /** The text content for the unpublished document banner when is part of a release */
  'banners.unpublished-release-banner.text':
    'Aquest document serà despublicat com a part de la publicació <VersionBadge>{{title}}</VersionBadge>',
  /** The text content for the unpublished document banner letting the user know that the current published version is being shown */
  'banners.unpublished-release-banner.text-with-published':
    'Mostrant la versió <strong>publicada</strong> actual:',
  /** The text that appears for the action button to add the current document to the selected variant */
  'banners.variant.action.add-to-variant': 'Crea una variant',
  /** The action on the variant-not-found banner: clears the selected variant, back to the Default content */
  'banners.variant.action.back-to-default': 'Torna a Per defecte',
  /**
   * The variant banner's action while the document inventory is open: a link at the end of the
   * banner's sentence that opens the inventory's Create variant form, filled in for the variant
   */
  'banners.variant.action.create-in-document-inventory': "Crea'n un a l'inventari de documents.",
  /** The action on the banner of a scheduled (locked) release: opens the release in the Releases tool */
  'banners.variant.action.open-release': 'Obre el llançament',
  /** The action on the Published banner when the selected variant has a draft: switches to Drafts, keeping the variant */
  'banners.variant.action.switch-to-drafts': 'Canvia a Esborranys',
  /**
   * The text for the banner that appears when the selected variant matches no variant definition
   * @deprecated no longer in use
   */
  'banners.variant.definition-not-found':
    "No s'ha pogut trobar la variant seleccionada <VariantName>{{name}}</VariantName>.",
  /** The text for the banner that appears when the selected variant matches no variant definition (it was deleted, or the URL names one that never existed) */
  'banners.variant.definition-not-found-unknown': 'La variant seleccionada ja no existeix.',
  /** Toast description in case an error occurs when adding a document to a variant */
  'banners.variant.error.description':
    "S'ha produït un error en afegir el document a la variant: {{message}}",
  /** Toast title in case an error occurs when adding a document to a variant */
  'banners.variant.error.title': 'Error en afegir el document a la variant',
  /**
   * Added after the variant banner's sentence while the Create variant form in the document
   * inventory is open for the variant: the banner drops its own Create action and points to the
   * form instead
   */
  'banners.variant.finish-in-document-inventory':
    "Finalitza'n la creació a l'inventari de documents.",
  /** The word before a variant's chip in the variant banners ("the variant [Alpha]"), kept on one line with the chip */
  'banners.variant.lead.variant': 'variant',
  /**
   * The text for the banner that appears when a document is not in the selected variant
   * @deprecated no longer in use. Kept with its original tags: published translations still carry
   * them, so reusing the key with other tags would break those locales.
   */
  'banners.variant.not-in-variant':
    'No existeix cap document de variant <PerspectiveTitle>{{perspectiveTitle}}</PerspectiveTitle> per a <VariantBadge>{{variantTitle}}</VariantBadge>.',
  /**
   * The text for the banner that appears in Drafts when the document has no draft for the selected variant.
   * `VariantBadge` renders the word "variant" and the variant's chip.
   */
  'banners.variant.not-in-variant-drafts':
    "Aquest document encara no té cap esborrany per a <VariantBadge>{{variantTitle}}</VariantBadge>. Crea'n un per començar a editar.",
  /** The variant banner in a scheduled release, which is locked. `ReleaseBadge` renders the word "release" and the release's chip */
  'banners.variant.not-in-variant-locked-release':
    "<ReleaseBadge>{{releaseTitle}}</ReleaseBadge> programat està bloquejat. Desprograma'l per afegir-hi una versió per a <VariantBadge>{{variantTitle}}</VariantBadge>.",
  /** The variant banner in Published, for a document without Drafts (live edit, or drafts off): the variant is created in place */
  'banners.variant.not-in-variant-published':
    "Aquest document encara no té cap versió publicada per a <VariantBadge>{{variantTitle}}</VariantBadge>. Crea'n una per començar a editar.",
  /** The variant banner in Published when the variant has no draft either: the action creates the draft and switches to Drafts */
  'banners.variant.not-in-variant-published-create-in-drafts':
    "Aquest document encara no té cap versió publicada per a <VariantBadge>{{variantTitle}}</VariantBadge>. Crea'n una a <DraftsBadge>{{draftsTitle}}</DraftsBadge> per començar a editar.",
  /** The variant banner in Published when the variant has a draft: the action switches to Drafts */
  'banners.variant.not-in-variant-published-switch-to-drafts':
    'Aquest document encara no té cap versió publicada per a <VariantBadge>{{variantTitle}}</VariantBadge>. El seu esborrany és a <DraftsBadge>{{draftsTitle}}</DraftsBadge>.',
  /** The variant banner in an open release (at a time, not yet scheduled) when the document has no version for the variant in it */
  'banners.variant.not-in-variant-release':
    "Aquest document encara no té cap versió per a <VariantBadge>{{variantTitle}}</VariantBadge> a <ReleaseBadge>{{releaseTitle}}</ReleaseBadge>. Crea'n una per començar a editar.",
  /** The variant banner in an ASAP release */
  'banners.variant.not-in-variant-release-asap':
    "Aquest document encara no té cap versió per a <VariantBadge>{{variantTitle}}</VariantBadge> al llançament ASAP <ReleaseBadge>{{releaseTitle}}</ReleaseBadge>. Crea'n una per començar a editar.",
  /** The variant banner in an undecided release */
  'banners.variant.not-in-variant-release-undecided':
    "Aquest document encara no té cap versió per a <VariantBadge>{{variantTitle}}</VariantBadge> al llançament sense decidir <ReleaseBadge>{{releaseTitle}}</ReleaseBadge>. Crea'n una per començar a editar.",
  /**
   * The variant banner's sentence in Drafts without its instruction, followed by the link into the
   * document inventory while the inventory is open
   */
  'banners.variant.statement.no-draft':
    'Aquest document encara no té cap esborrany per a <VariantBadge>{{variantTitle}}</VariantBadge>.',
  /** The variant banner's sentence in Published without its instruction, followed by the link into the document inventory */
  'banners.variant.statement.no-published-version':
    'Aquest document encara no té cap versió publicada per a <VariantBadge>{{variantTitle}}</VariantBadge>.',
  /** The variant banner's sentence in an open release without its instruction, followed by the link into the document inventory */
  'banners.variant.statement.no-release-version':
    'Aquest document encara no té cap versió per a <VariantBadge>{{variantTitle}}</VariantBadge> a <ReleaseBadge>{{releaseTitle}}</ReleaseBadge>.',
  /** The variant banner's sentence in an ASAP release without its instruction, followed by the link into the document inventory */
  'banners.variant.statement.no-release-version-asap':
    'Aquest document encara no té cap versió per a <VariantBadge>{{variantTitle}}</VariantBadge> al llançament ASAP <ReleaseBadge>{{releaseTitle}}</ReleaseBadge>.',
  /** The variant banner's sentence in an undecided release without its instruction, followed by the link into the document inventory */
  'banners.variant.statement.no-release-version-undecided':
    'Aquest document encara no té cap versió per a <VariantBadge>{{variantTitle}}</VariantBadge> a la <ReleaseBadge>{{releaseTitle}}</ReleaseBadge> sense decidir.',
  /** Description of toast that will appear while the document is added to the variant */
  'banners.variant.waiting.description':
    "Espereu mentre s'afegeix el document a la variant. No hauria de trigar més d'uns quants segons.",
  /** Title of toast that will appear while the document is added to the variant */
  'banners.variant.waiting.title': 'Afegint el document a la variant…',

  /** Browser/tab title when creating a new document of a given type */
  'browser-document-title.new-document': 'Nou {{schemaType}}',
  /** Browser/tab title when editing a document where the title cannot be resolved from preview configuration */
  'browser-document-title.untitled-document': 'Sense títol',

  /** The action menu button aria-label */
  'buttons.action-menu-button.aria-label': 'Obre les accions del document',
  /** The action menu button tooltip */
  'buttons.action-menu-button.tooltip': 'Accions del document',
  /** The aria-label for the collapse pane button on the document panel header */
  'buttons.focus-pane-button.aria-label.collapse':
    'Surt del mode de concentració (mostra la navegació)',
  /** The aria-label for the focus pane button on the document panel header */
  'buttons.focus-pane-button.aria-label.focus':
    'Entra al mode de concentració (amaga la navegació)',
  /** The tooltip for the collapse pane button on the document panel header */
  'buttons.focus-pane-button.tooltip.collapse': 'Surt del mode de concentració',
  /** The tooltip for the focus pane button on the document panel header */
  'buttons.focus-pane-button.tooltip.focus': 'Entra al mode de concentració',
  /** The aria-label for the split pane button on the document panel header */
  'buttons.split-pane-button.aria-label': 'Divideix el panell a la dreta',
  /** The tool tip for the split pane button on the document panel header */
  'buttons.split-pane-button.tooltip': 'Divideix el panell a la dreta',
  /** The title for the close button on the split pane on the document panel header */
  'buttons.split-pane-close-button.title': 'Tanca el panell dividit',
  /** The title for the close group button on the split pane on the document panel header */
  'buttons.split-pane-close-group-button.title': 'Tanca el grup de panells',

  /** The text for the canvas linked banner action button */
  'canvas.banner.edit-in-canvas-action': 'Edita a Canvas',
  /** The text for the canvas linked banner when the document in editable mode*/
  'canvas.banner.editable.linked-text': 'Aquest document es pot editar a Canvas.',
  /** The description for the canvas linked banner popover in editable mode*/
  'canvas.banner.editable.popover-description':
    'Canvas et permet escriure lliurement, després actualitzar el contingut a Studio sense haver de copiar manualment camp per camp.',
  /** The heading for the canvas linked banner popover in editable mode*/
  'canvas.banner.editable.popover-heading': 'Escriptura de forma lliure',
  /** The text for the canvas linked banner when the document is a draft */
  'canvas.banner.linked-text.draft': 'Aquest document esborrany està vinculat a Canvas',
  /** The text for the canvas linked banner when the document is a live document */
  'canvas.banner.linked-text.published': 'Aquest document en viu està vinculat a Canvas',
  /** The text for the canvas linked banner when the document is a version document */
  'canvas.banner.linked-text.version': 'Aquest document de versió està vinculat a Canvas',
  /** The text for the canvas linked banner popover button */
  'canvas.banner.popover-button-text': 'Aprèn més',
  /** The description for the canvas linked banner popover */
  'canvas.banner.popover-description':
    'Canvas et permet crear contingut en un editor de forma lliure que es mapeja automàticament al Studio com a contingut estructurat - mentre escrius.',
  /** The heading for the canvas linked banner popover */
  'canvas.banner.popover-heading': 'Creació prioritzant la idea',

  /** The description for the changes banner */
  'changes.banner.description':
    "Mostrant l'historial per a la versió <strong>{{perspective}}</strong> d'aquest document.",
  /** The tooltip for the changes banner */
  'changes.banner.tooltip':
    "Aquesta vista mostra els canvis que han ocorregut en una versió específica d'aquest document. Seleccioneu una versió diferent per veure els seus canvis",
  /** The label used in the changes inspector for the from selector */
  'changes.from.label': 'Des de',
  'changes.tab.history': 'Història',
  'changes.tab.review-changes': 'Revisa els canvis',
  /** The label used in the changes inspector for the to selector */
  'changes.to.label': 'A',

  /** The error message shown when the specified document comparison mode is not supported */
  'compare-version.error.invalidModeParam':
    '"{{input}}" no és un mode de comparació de documents suportat.',
  /** The error message shown when the next document for comparison could not be extracted from the URL */
  'compare-version.error.invalidNextDocumentParam': 'El paràmetre del següent document és invàlid.',
  /** The error message shown when the document comparison URL could not be parsed */
  'compare-version.error.invalidParams.title': 'Incapaç de comparar documents',
  /** The error message shown when the previous document for comparison could not be extracted from the URL */
  'compare-version.error.invalidPreviousDocumentParam':
    'El paràmetre del document anterior és invàlid.',
  /** The error message shown when releases failed to load */
  'compare-version.error.loadReleases.title': 'Error en carregar les publicacions',
  /** The error message shown when document versions or variants failed to load */
  'compare-version.error.loadVersions.title': "No s'han pogut carregar les versions",

  /** The title used when comparing versions of a document, with Content Variants on */
  'compare-versions.comparison-view.title': 'Vista de comparació',
  /** The next side of Compare versions before a version is picked to compare with */
  'compare-versions.empty.description': 'Trieu una versió a dalt per comparar-hi',
  /** The text for the tooltip when the "Compare versions" action for a document is disabled */
  'compare-versions.menu-item.disabled-reason':
    "No hi ha altres versions d'aquest document per comparar.",
  /** The text for the "Compare versions" action for a document */
  'compare-versions.menu-item.title': 'Compara versions',
  /** A side of Compare versions whose version no longer exists */
  'compare-versions.missing-version': 'Aquesta versió ja no existeix. Trieu-ne una altra a dalt.',
  /** A side's picker in Compare versions when the URL names a version that does not exist */
  'compare-versions.picker.missing': 'Versió inexistent',
  /** The next side's picker in Compare versions before a version is picked */
  'compare-versions.picker.placeholder': 'Trieu una versió',
  /** The label before the right side's picker in Compare versions: the version whose changes are marked */
  'compare-versions.side.compared': 'Comparant amb',
  /** The label before the left side's picker in Compare versions: the version the other side is compared against */
  'compare-versions.side.reference': 'Referència',
  /** The string used to label draft documents */
  'compare-versions.status.draft': 'Esborrany',
  /** The string used to label published documents */
  'compare-versions.status.published': 'Publicat',
  /** The title used when comparing versions of a document */
  'compare-versions.title': 'Compara versions',

  /** The text in the "Cancel" button in the confirm delete dialog that cancels the action and closes the dialog */
  'confirm-delete-dialog.cancel-button.text': 'Cancel·la',
  /** Used in `confirm-delete-dialog.cdr-summary.title` */
  'confirm-delete-dialog.cdr-summary.document-count_many': undefined, // '{{count}} documents'
  /** Used in `confirm-delete-dialog.cdr-summary.title` */
  'confirm-delete-dialog.cdr-summary.document-count_one': '1 document',
  /** Used in `confirm-delete-dialog.cdr-summary.title` */
  'confirm-delete-dialog.cdr-summary.document-count_other': '{{count}} documents',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'confirm-delete-dialog.cdr-summary.subtitle_many': undefined, // 'Datasets: {{datasets}}'
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'confirm-delete-dialog.cdr-summary.subtitle_one': 'Conjunt de dades: {{datasets}}',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'confirm-delete-dialog.cdr-summary.subtitle_other': 'Datasets: {{datasets}}',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'confirm-delete-dialog.cdr-summary.subtitle_unavailable_many': undefined, // 'Unavailable datasets'
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'confirm-delete-dialog.cdr-summary.subtitle_unavailable_one': 'Dataset no disponible',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'confirm-delete-dialog.cdr-summary.subtitle_unavailable_other': 'Datasets no disponibles',
  /** The text that appears in the title `<summary>` that includes the list of CDRs (plural) */
  'confirm-delete-dialog.cdr-summary.title_many': undefined, // '{{documentCount}} in {{count}} datasets'
  /** The text that appears in the title `<summary>` that includes the list of CDRs (singular) */
  'confirm-delete-dialog.cdr-summary.title_one': '{{documentCount}} en un altre dataset',
  /** The text that appears in the title `<summary>` that includes the list of CDRs (plural) */
  'confirm-delete-dialog.cdr-summary.title_other': '{{documentCount}} en {{count}} datasets',
  /** Appears when hovering over the copy button to copy */
  'confirm-delete-dialog.cdr-table.copy-id-button.tooltip': "Copia l'ID al porta-retalls",
  /** The header for the dataset column in the list of cross-dataset references found */
  'confirm-delete-dialog.cdr-table.dataset.label': 'Dataset',
  /** The header for the document ID column in the list of cross-dataset references found */
  'confirm-delete-dialog.cdr-table.document-id.label': 'ID del document',
  /** The toast title when the copy button has been clicked but copying failed */
  'confirm-delete-dialog.cdr-table.id-copied-toast.title-failed':
    "No s'ha pogut copiar l'ID del document",
  /** The header for the project ID column in the list of cross-dataset references found */
  'confirm-delete-dialog.cdr-table.project-id.label': 'ID del projecte',
  /** The text in the "Delete anyway" button in the confirm delete dialog that confirms the action */
  'confirm-delete-dialog.confirm-anyway-button.text_delete': 'Esborra de totes maneres',
  /** The text in the "Delete anyway" button when the document has multiple versions */
  'confirm-delete-dialog.confirm-anyway-button.text_delete_many': undefined, // 'Delete all versions anyway'
  /** The text in the "Delete anyway" button when the document only has a single version */
  'confirm-delete-dialog.confirm-anyway-button.text_delete_one': 'Elimina de totes maneres',
  /** The text in the "Delete anyway" button when the document has multiple versions */
  'confirm-delete-dialog.confirm-anyway-button.text_delete_other':
    'Elimina totes les versions de totes maneres',
  /** The text in the "Unpublish anyway" button in the confirm delete dialog that confirms the action */
  'confirm-delete-dialog.confirm-anyway-button.text_unpublish': 'Despublica de totes maneres',
  /** The text in the "Delete now" button in the confirm delete dialog that confirms the action */
  'confirm-delete-dialog.confirm-button.text_delete': 'Esborra ara',
  /** The text in the "Delete now" button when the document has multiple versions */
  'confirm-delete-dialog.confirm-button.text_delete_many': undefined, // 'Delete all versions'
  /** The text in the "Delete now" button when the document only has a single version */
  'confirm-delete-dialog.confirm-button.text_delete_one': 'Elimina el document',
  /** The text in the "Delete now" button when the document has multiple versions */
  'confirm-delete-dialog.confirm-button.text_delete_other': 'Elimina totes les versions',
  /** The text in the "Unpublish now" button in the confirm delete dialog that confirms the action */
  'confirm-delete-dialog.confirm-button.text_unpublish': 'Despublica ara',
  /** If no referring documents are found, this text appears above the cancel and confirmation buttons */
  'confirm-delete-dialog.confirmation.text_delete':
    'Estàs segur que vols esborrar “<DocumentTitle/>”?',
  /** The confirmation text when the document has multiple versions */
  'confirm-delete-dialog.confirmation.text_delete_many': undefined, // 'Are you sure you want to delete all the versions of this document?'
  /** The confirmation text when the document only has a single version */
  'confirm-delete-dialog.confirmation.text_delete_one':
    'Estàs segur que vols eliminar aquest document?',
  /** The confirmation text when the document has multiple versions */
  'confirm-delete-dialog.confirmation.text_delete_other':
    "Estàs segur que vols eliminar totes les versions d'aquest document?",
  /** If no referring documents are found, this text appears above the cancel and confirmation buttons */
  'confirm-delete-dialog.confirmation.text_unpublish':
    'Estàs segur que vols despublicar “<DocumentTitle/>”?',
  /** The text body of the error dialog. */
  'confirm-delete-dialog.error.message.text':
    "S'ha produït un error en carregar els documents de referència.",
  /** The text in the retry button of the confirm delete dialog if an error occurred. */
  'confirm-delete-dialog.error.retry-button.text': 'Reintenta',
  /** The header of the confirm delete dialog if an error occurred while the confirm delete dialog was open. */
  'confirm-delete-dialog.error.title.text': 'Error',
  /** The header of the confirm delete dialog */
  'confirm-delete-dialog.header.text_delete': 'Vols esborrar el document?',
  /** The header of the confirm delete dialog */
  'confirm-delete-dialog.header.text_unpublish': 'Vols despublicar el document?',
  /** The text that appears while the referring documents are queried */
  'confirm-delete-dialog.loading.text': 'Buscant documents de referència…',
  /** Shown if there are references to other documents but the user does not have the permission to see the relevant document IDs */
  'confirm-delete-dialog.other-reference-count.title_many': undefined, // '{{count}} other references not shown'
  /** Shown if there are references to other documents but the user does not have the permission to see the relevant document IDs */
  'confirm-delete-dialog.other-reference-count.title_one': '1 altra referència no mostrada',
  /** Shown if there are references to other documents but the user does not have the permission to see the relevant document IDs */
  'confirm-delete-dialog.other-reference-count.title_other':
    '{{count}} altres referències no mostrades',
  /** Text in the tooltip of this component if hovering over the info icon */
  'confirm-delete-dialog.other-reference-count.tooltip':
    "No podem mostrar les metadades d'aquestes referències a causa d'un token d'accés absent per als datasets relacionats.",
  /** Appears when unable to render a document preview in the referring document list */
  'confirm-delete-dialog.preview-item.preview-unavailable.subtitle': 'ID: {{documentId}}',
  /** Appears when unable to render a document preview in the referring document list */
  'confirm-delete-dialog.preview-item.preview-unavailable.title': 'Vista prèvia no disponible',
  /** Warns the user of affects to other documents if the action is confirmed (delete) */
  'confirm-delete-dialog.referential-integrity-disclaimer.text_delete':
    'Si esborres aquest document, els documents que hi fan referència ja no podran accedir-hi.',
  /** Warns the user of affects to other documents if the action is confirmed (unpublish) */
  'confirm-delete-dialog.referential-integrity-disclaimer.text_unpublish':
    'Si deixes de publicar aquest document, els documents que hi fan referència ja no podran accedir-hi.',
  /** Tells the user the count of how many other referring documents there are before listing them. (plural) */
  'confirm-delete-dialog.referring-document-count.text_many': undefined, // '{{count}} documents refer to “<DocumentTitle/>”'
  /** Tells the user the count of how many other referring documents there are before listing them. (singular) */
  'confirm-delete-dialog.referring-document-count.text_one':
    '1 document fa referència a “<DocumentTitle/>”',
  /** Tells the user the count of how many other referring documents there are before listing them. (plural) */
  'confirm-delete-dialog.referring-document-count.text_other':
    '{{count}} documents fan referència a “<DocumentTitle/>”',
  /** Describes the list of documents that refer to the one trying to be deleted (delete) */
  'confirm-delete-dialog.referring-documents-descriptor.text_delete':
    'Potser no podràs esborrar “<DocumentTitle/>” perquè els següents documents hi fan referència:',
  /** Describes the list of documents that refer to the one trying to be deleted (unpublish) */
  'confirm-delete-dialog.referring-documents-descriptor.text_unpublish':
    'Potser no podràs deixar de publicar “<DocumentTitle/>” perquè els següents documents hi fan referència:',

  /** The text for the cancel button in the confirm dialog used in document action shortcuts if none is provided */
  'confirm-dialog.cancel-button.fallback-text': 'Cancel·la',
  /** The text for the confirm button in the confirm dialog used in document action shortcuts if none is provided */
  'confirm-dialog.confirm-button.fallback-text': 'Confirma',

  /** For the default structure definition, the title for the "Content" pane */
  'default-definition.content-title': 'Contingut',

  /** The text shown if there was an error while getting the document's title via a preview value */
  'doc-title.error.text': 'Error: {{errorMessage}}',
  /** The text shown if the preview value for a document is non-existent or empty */
  'doc-title.fallback.text': 'Sense títol',
  /** The text shown if a document's title via a preview value cannot be determined due to an unknown schema type */
  'doc-title.unknown-schema-type.text': "Tipus d'esquema desconegut: {{schemaType}}",

  /** Accessibility label for the close button of the "Inspect" inspector */
  'document-inspector.close-button.aria-label': "Tanca l'inspector",
  /** Tooltip text shown for the close button of the document inspector */
  'document-inspector.close-button.tooltip': 'Tanca',
  /** Accessibility label and tooltip of the button on the top line of the "Inspect" inspector, which copies the whole document */
  'document-inspector.copy-document-button.label': 'Copia el document',
  /** Accessibility label and tooltip of the button of a line in the "Inspect" inspector, right after it copied the line's value */
  'document-inspector.copy-value-button.copied': 'Copiat',
  /** Accessibility label and tooltip of the button that copies the value of a line in the "Inspect" inspector */
  'document-inspector.copy-value-button.label': 'Copia el valor',
  /** Title of the toast shown when the "Inspect" inspector could not copy a line's value */
  'document-inspector.copy-value-toast.title-failed': "No s'ha pogut copiar el valor",
  /**
   * The title shown in the dialog header, when inspecting a valid document
   * @deprecated no longer in use
   */
  'document-inspector.dialog.title': 'Inspeccionant <DocumentTitle/>',
  /**
   * The title shown in the dialog header, when the document being inspected is not created yet/has no value
   * @deprecated no longer in use
   */
  'document-inspector.dialog.title-no-value': 'Sense valor',
  /** Accessibility label for the close button shown when an inspector panel failed to render */
  'document-inspector.error.close-button.aria-label': 'Tanca el panell',
  /** Text explaining that the inspector panel failed to render */
  'document-inspector.error.description': "S'ha produït un error en renderitzar aquest panell.",
  /** Label for the button that attempts to render the inspector panel again */
  'document-inspector.error.retry-button.text': 'Torna-ho a provar',
  /** The title shown in the inspector panel header when the panel failed to render */
  'document-inspector.error.title': "S'ha produït un error",
  /** Title of the "Inspect" inspector, shown in its header and in the menu item that opens it */
  'document-inspector.menu-item.title': 'Inspecciona',
  /** the placeholder text for the search input of the "Inspect" inspector */
  'document-inspector.search.placeholder': 'Cerca',
  /** The "parsed" view mode, meaning the JSON is searchable, collapsible etc */
  'document-inspector.view-mode.parsed': 'Analitzat',
  /** The "raw" view mode, meaning the JSON is presented syntax-highlighted, but with no other features - optimal for copying */
  'document-inspector.view-mode.raw-json': 'JSON en brut',

  /** Placeholder of the filter input in the variants and releases menus of the document header */
  'document-panel-navigation.filter-placeholder': 'Cerca',
  /** Label of the releases menu trigger in the document header when no release is selected */
  'document-panel-navigation.releases.button.text': 'Releases',
  /** Placeholder of the search field in the releases menu of the document header */
  'document-panel-navigation.releases.filter-placeholder': 'Cerca releases…',
  /** A scheduled release in the releases menu of the document header: its title and publish date */
  'document-panel-navigation.releases.item.title-with-date': '{{title}} · {{date}}',
  /** Section header listing the releases the document can be added to, when it is in none yet */
  'document-panel-navigation.releases.section.add-to': 'Afegeix aquest document a',
  /** Section header listing the releases the document can be added to, below the ones it is already in */
  'document-panel-navigation.releases.section.add-to-more': 'Afegeix a més releases',
  /**
   * Section header listing the releases the document has a version in
   * @deprecated no longer in use
   */
  'document-panel-navigation.releases.section.in-releases_many': undefined, // 'In {{count}} releases'
  /**
   * Section header listing the releases the document has a version in
   * @deprecated no longer in use
   */
  'document-panel-navigation.releases.section.in-releases_one': 'A {{count}} release',
  /**
   * Section header listing the releases the document has a version in
   * @deprecated no longer in use
   */
  'document-panel-navigation.releases.section.in-releases_other': 'A {{count}} releases',
  /**
   * Tooltip on the "In 0 releases" section header of the releases menu in the document header
   * @deprecated no longer in use
   */
  'document-panel-navigation.releases.section.no-releases-tooltip':
    'Aquest document encara no és en cap release. Trieu-ne una a sota per afegir-lo.',
  /**
   * Section header listing the releases the document has no version in
   * @deprecated no longer in use
   */
  'document-panel-navigation.releases.section.other': 'Altres releases',
  /** Section header listing the releases the document has a version in, with how many */
  'document-panel-navigation.releases.section.with-document': undefined, // 'Releases with this document ({{count}})'
  /** Label of the scheduled drafts menu trigger in the document header when none is open */
  'document-panel-navigation.scheduled-drafts.button.text': 'Esborranys programats',
  /** Placeholder of the search field in the scheduled drafts menu of the document header */
  'document-panel-navigation.scheduled-drafts.filter-placeholder': 'Cerca esborranys programats…',
  /** Section header listing the dates the scheduled drafts of the document go out */
  'document-panel-navigation.scheduled-drafts.section.scheduled-for': 'Programat per a',
  /** Label of the variants menu trigger in the document header when no variant is selected */
  'document-panel-navigation.variants.button.text': 'Variants',
  /** Placeholder of the search field in the variants menu of the document header */
  'document-panel-navigation.variants.filter-placeholder': 'Cerca definicions de variants…',
  /**
   * Section header listing the variants the document has versions in
   * @deprecated no longer in use
   */
  'document-panel-navigation.variants.section.has-variants_many': undefined, // 'Has {{count}} variants'
  /**
   * Section header listing the variants the document has versions in
   * @deprecated no longer in use
   */
  'document-panel-navigation.variants.section.has-variants_one': 'Té {{count}} variant',
  /**
   * Section header listing the variants the document has versions in
   * @deprecated no longer in use
   */
  'document-panel-navigation.variants.section.has-variants_other': 'Té {{count}} variants',
  /**
   * Tooltip on the "Has no variants" section header of the variants menu in the document header
   * @deprecated no longer in use
   */
  'document-panel-navigation.variants.section.no-variants-tooltip':
    'Aquest document encara no té cap variant. Trieu-ne una a continuació per crear-ne una',
  /** Section header listing the variants the document has versions in, with how many */
  'document-panel-navigation.variants.section.of-document': undefined, // 'Variants of this document ({{count}})'
  /** Section header listing the variants the document has no version in */
  'document-panel-navigation.variants.section.other': 'Altres variants',
  /** Tooltip on the version count of a variants menu item. `{{bundles}}` lists the bundle titles */
  'document-panel-navigation.variants.versions-tooltip_many': undefined, // '{{count}} versions: {{bundles}}'
  /** Tooltip on the version count of a variants menu item. `{{bundles}}` lists the bundle titles */
  'document-panel-navigation.variants.versions-tooltip_one': '{{count}} versió: {{bundles}}',
  /** Tooltip on the version count of a variants menu item. `{{bundles}}` lists the bundle titles */
  'document-panel-navigation.variants.versions-tooltip_other': '{{count}} versions: {{bundles}}',

  /** The text for when a form is hidden */
  'document-view.form-view.form-hidden': 'Aquest formulari està ocult',
  /** Fallback title shown when a form title is not provided */
  'document-view.form-view.form-title-fallback': 'Sense títol',
  /** The text for when the form view is loading a document */
  'document-view.form-view.loading': 'Carregant document…',
  /** The description of the sync lock toast on the form view */
  'document-view.form-view.sync-lock-toast.description':
    'Espera mentre el document es sincronitza. Això sol passar just després que el document ha estat publicat, i no hauria de trigar més de uns segons',
  /** The title of the sync lock toast on the form view */
  'document-view.form-view.sync-lock-toast.title': 'Sincronitzant document…',
  /** Description of the toast shown when recent edits haven't synced for a while (still retrying) */
  'document-view.form-view.sync-pending.description':
    'Ho continuarem intentant. Mentrestant, els vostres canvis es conserven al navegador.',
  /** Title of the toast shown when recent edits haven't synced for a while (still retrying) */
  'document-view.form-view.sync-pending.title': "Els vostres canvis no s'estan desant",
  /** Description of the toast shown when the connection is back and buffered edits are being submitted */
  'document-view.form-view.sync-recovering.description':
    "L'edició es reprendrà tan aviat com es desin els vostres canvis.",
  /** Title of the toast shown when the connection is back and buffered edits are being submitted */
  'document-view.form-view.sync-recovering.title': 'Desant els vostres canvis…',
  /** Description of the toast shown when edits have been unsynced long enough that editing is locked */
  'document-view.form-view.sync-stalled.description':
    "L'edició està en pausa fins que es desin. Els vostres canvis es conserven al navegador, així que manteniu aquesta pestanya oberta mentre ho continuem intentant.",
  /** Title of the toast shown when edits have been unsynced long enough that editing is locked */
  'document-view.form-view.sync-stalled.title': "Els vostres canvis encara no s'estan desant",

  /** The description for the document favorite action */
  'document.favorites.add-to-favorites': 'Afegir a preferits',
  /** The description for the document unfavorite action */
  'document.favorites.remove-from-favorites': 'Treure de preferits',
  /** Details about a singleton document */
  'document.singleton.details': 'Aquest és un document singleton amb l\'id "{{documentGroupId}}"',
  /** The label describing singleton documents */
  'document.singleton.label': 'Singleton',

  /** The description for the events inspector when we can't load the document so we default to compare with published */
  'events.compare-with-published.description':
    "No podem carregar els canvis d'aquest document, probablement a causa de la política de retenció d'historial del vostre pla, això us mostra com la versió <strong>{{version}}</strong> es compara amb la versió <strong>publicada</strong>.",
  /** The title for the events inspector when we can't load the document so we default to compare with published */
  'events.compare-with-published.title': 'Comparant amb la publicada',
  /**The title for the menu items that will be shown when expanding a publish release event to inspect the document */
  'events.inspect.release': 'Inspeccionar <VersionBadge>{{releaseTitle}}</VersionBadge> document',
  /**The title for the menu items that will be shown when expanding a publish draft event to inspect the draft document*/
  'events.open.draft': 'Obrir <VersionBadge>esborrany</VersionBadge> document',
  /**The title for the menu items that will be shown when expanding a publish release event to inspect the release*/
  'events.open.release': 'Obrir <VersionBadge>{{releaseTitle}}</VersionBadge> alliberament',

  /** The text for the add reference item in the incoming references input */
  'incoming-references-input.add-reference-item': 'Afegeix element',
  /** The aria-label for the incoming references list */
  'incoming-references-input.list-label': 'Referències entrants de tipus {{type}}',
  /** The text for the no items in the incoming references input */
  'incoming-references-input.no-items': 'Cap element',
  /** The text for the reference from in the incoming references input */
  'incoming-references-input.reference-from': 'Referència de {{type}}',
  /** The text for the schema type not found in the incoming references input */
  'incoming-references-input.schema-type-not-found': "Tipus d'esquema {{type}} no trobat",
  /** The text for the type to search in the incoming references input */
  'incoming-references-input.type-to-search': 'Escriu per cercar',
  /** The text for the loading state in the incoming references input */
  'incoming-references-input.types-loading': 'Carregant documents...',
  /** The text for the loading state in the incoming references input */
  'incoming-references-input.types-loading-cross-dataset':
    'Carregant documents entre conjunts de dades...',
  /** The text for the no references defined in the incoming references input */
  'incoming-references-input.types-not-defined':
    "No s'han definit referències entrants per a aquest tipus, consulta la documentació per a més informació.",

  /** The text shown if there are no incoming references in the inspector */
  'incoming-references-pane.no-references': "No s'han trobat referències entrants.",
  /** The text shown if there are no incoming references for a type */
  'incoming-references-pane.no-references-found': "No s'han trobat referències d'aquest tipus.",
  /** The text shown if there is no schema type found for a document in the incoming references pane */
  'incoming-references-pane.schema-type-not-found': "Tipus d'esquema {{type}} no trobat",

  /** The loading messaging for when the tooltip is still loading permission info */
  'insufficient-permissions-message-tooltip.loading-text': 'Carregant…',

  /** --- Menu items --- */
  /** The menu item group title to use for the Action menu items */
  'menu-item-groups.actions-group': 'Accions',
  /** The menu item group title to use for the Layout menu items */
  'menu-item-groups.layout-group': 'Disposició',
  /** The menu item group title to use for the Sort menu items */
  'menu-item-groups.sorting-group': 'Ordenar',

  /** The menu item title to use the compact view */
  'menu-items.layout.compact-view': 'Vista compacta',
  /** The menu item title to use the detailed view */
  'menu-items.layout.detailed-view': 'Vista detallada',
  /** The menu item title that restores the structure-configured default layout */
  'menu-items.layout.restore-default': 'Vista predeterminada',
  /** Tooltip shown when the restore-default layout item is disabled (default already in use) */
  'menu-items.layout.restore-default.disabled-reason':
    "Ja s'està utilitzant la vista predeterminada",
  /** The menu item title to Sort by Created */
  'menu-items.sort-by.created': 'Ordenar per Creat',
  /** The menu item title to Sort by Last Edited */
  'menu-items.sort-by.last-edited': 'Ordenar per Última edició',
  /** The menu item title that restores the structure-configured default sort order */
  'menu-items.sort-by.restore-default': 'Ordenació predeterminada',
  /** Tooltip shown when the restore-default sort item is disabled (default already in use) */
  'menu-items.sort-by.restore-default.disabled-reason':
    "Ja s'està utilitzant l'ordre de classificació predeterminat",

  /** The link text of the no document type screen that appears directly below the subtitle */
  'no-document-types-screen.link-text': 'Aprèn com afegir un tipus de document →',
  /** The subtitle of the no document type screen that appears directly below the title */
  'no-document-types-screen.subtitle':
    'Si us plau, defineix almenys un tipus de document en el teu esquema.',
  /** The title of the no document type screen */
  'no-document-types-screen.title': 'No hi ha tipus de documents',

  /** Text shown on back button visible on smaller breakpoints */
  'pane-header.back-button.text': 'Enrere',
  /** tooltip text (via `title` attribute) for the menu button */
  'pane-header.context-menu-button.tooltip': 'Mostrar menú',
  /** Appears in a document list pane header if there are more than one option for create. This is the label for that menu */
  'pane-header.create-menu.label': 'Crear',
  /** Tooltip displayed on the create new button in document lists */
  'pane-header.create-new-button.tooltip': 'Crear nou document',
  /** The `aria-label` for the disabled button in the pane header if create permissions are granted */
  'pane-header.disabled-created-button.aria-label': 'Permisos insuficients',

  /** The text shown in the tooltip of pane item previews of documents if there are unpublished edits */
  'pane-item.draft-status.has-draft.tooltip': 'Editat <RelativeTime/>',
  /** The text shown in the tooltip of pane item previews of documents if there are no unpublished edits */
  'pane-item.draft-status.no-draft.tooltip': 'Sense edicions no publicades',
  /** The subtitle tor pane item previews if there isn't a matching schema type found */
  'pane-item.missing-schema-type.subtitle': 'Document: <Code>{{documentId}}</Code>',
  /** The title tor pane item previews if there isn't a matching schema type found */
  'pane-item.missing-schema-type.title':
    "No s'ha trobat l'esquema per al tipus <Code>{{documentType}}</Code>",
  /** The text shown in the tooltip of pane item previews of documents if there are unpublished edits */
  'pane-item.published-status.has-published.tooltip': 'Publicat <RelativeTime/>',
  /** The text shown in the tooltip of pane item previews of documents if there are no unpublished edits */
  'pane-item.published-status.no-published.tooltip': 'No hi ha edicions sense publicar',

  /** The text used in the document header title if there is an error */
  'panes.document-header-title.error.text': 'Error: {{error}}',
  /** The text used in the document header title if creating a new item */
  'panes.document-header-title.new.text': 'Nou {{schemaType}}',
  /** The text used in the document header title if no other title can be determined */
  'panes.document-header-title.untitled.text': 'Sense títol',
  /** The help text saying that we have given up on automatic retry */
  'panes.document-list-pane.error.max-retries-attempted': undefined, // 'Not automatically retrying after {{count}} unsuccessful attempts.'
  /** The help text saying that we'll retry fetching the document list */
  'panes.document-list-pane.error.retrying': 'Tornant a intentar…',
  /** The error text on the document list pane */
  'panes.document-list-pane.error.text': 'Error: <Code>{{error}}</Code>',
  /** The error text on the document list pane */
  'panes.document-list-pane.error.text.dev': 'Error: <Code>{{error}}</Code>',
  /** The error text on the document list pane if the browser appears to be offlline */
  'panes.document-list-pane.error.text.offline':
    'La connexió a Internet sembla estar fora de línia.',
  /** The error title on the document list pane */
  'panes.document-list-pane.error.title': "No s'han pogut obtenir els elements de la llista",
  'panes.document-list-pane.error.will-retry-automatically_many': undefined, // 'Retrying… (#{{count}}).'
  /** The help text saying that we'll retry fetching the document list */
  'panes.document-list-pane.error.will-retry-automatically_one': 'Tornant a intentar…',
  'panes.document-list-pane.error.will-retry-automatically_other':
    'Tornant a intentar… (#{{count}}).',
  /** The text of the document list pane if more than a maximum number of documents are returned */
  'panes.document-list-pane.max-items.text': 'Mostrant un màxim de {{limit}} documents',
  /** The text of the document list pane if no documents are found for a specified type */
  'panes.document-list-pane.no-documents-of-type.text': "No hi ha documents d'aquest tipus",
  /** The text of the document list pane if no documents are found */
  'panes.document-list-pane.no-documents.text': "No s'han trobat resultats",
  /** The text of the document list pane if no documents are found matching specified criteria */
  'panes.document-list-pane.no-matching-documents.text': 'No hi ha documents coincidents',
  /** The search input for the search input on the document list pane */
  'panes.document-list-pane.reconnecting': 'Intentant connectar…',
  /** The aria-label for the search input on the document list pane */
  'panes.document-list-pane.search-input.aria-label': 'Cerca a la llista',
  /** The search input for the search input on the document list pane */
  'panes.document-list-pane.search-input.placeholder': 'Cerca a la llista',
  /** The aria-label for the sort-order control shown beneath the document list search input */
  'panes.document-list-pane.search-ordering.aria-label': "Canvia l'ordre dels resultats de cerca",
  /** The label for the sort-order control beneath the search input, summarising the applied ordering (e.g. "Sorted by relevance") */
  'panes.document-list-pane.search-ordering.label': 'Ordenat per {{order}}',
  /** The label for the relevance (best match) option in the document list search sort-order control */
  'panes.document-list-pane.search-ordering.relevance': 'Rellevància',
  /** The sort-order control summary shown when results are ranked by relevance */
  'panes.document-list-pane.search-ordering.summary-relevance': 'Ordenat per rellevància',
  /** The tooltip text shown when a sort menu item references fields not present in the current schema */
  'panes.document-list-pane.sort-order.disabled-reason':
    "Aquesta opció d'ordenació utilitza camps que no formen part d'aquest tipus de document",
  /** The summary title when displaying an error for a document operation result */
  'panes.document-operation-results.error.summary.title': 'Detalls',
  /** The text when a generic operation failed (fallback, generally not shown)  */
  'panes.document-operation-results.operation-error': "S'ha produït un error durant {{context}}",
  /** The text when a delete operation failed  */
  'panes.document-operation-results.operation-error_delete':
    "S'ha produït un error en intentar eliminar aquest document. Això normalment significa que hi ha altres documents que el referencien.",
  /** The text when an unpublish operation failed  */
  'panes.document-operation-results.operation-error_unpublish':
    "S'ha produït un error en intentar despublicar aquest document. Això normalment significa que hi ha altres documents que el referencien.",
  /** The text when a generic operation succeeded (fallback, generally not shown)  */
  'panes.document-operation-results.operation-success':
    "S'ha realitzat amb èxit {{op}} en el document",
  /** The text when copy document ID operation succeeded */
  'panes.document-operation-results.operation-success_copy-id':
    'ID del document copiat al porta-retalls',
  /** The text when copy URL operation succeeded  */
  'panes.document-operation-results.operation-success_copy-url':
    "L'URL del document s'ha copiat al porta-retalls",
  /**  */
  'panes.document-operation-results.operation-success_createVersion':
    "<Strong>{{title}}</Strong> s'ha afegit a la publicació",
  /** The text when a delete operation succeeded  */
  'panes.document-operation-results.operation-success_delete': "El document s'ha eliminat amb èxit",
  /** The text when a discard changes operation succeeded  */
  'panes.document-operation-results.operation-success_discardChanges':
    "Tots els canvis des de la darrera publicació s'han descartat. L'esborrany descartat encara es pot recuperar de l'historial",
  /** The text when a duplicate operation succeeded  */
  'panes.document-operation-results.operation-success_duplicate':
    "El document s'ha duplicat amb èxit",
  /** The text when a publish operation succeeded  */
  'panes.document-operation-results.operation-success_publish':
    "<Strong>{{title}}</Strong> s'ha publicat",
  /** The text when a publish operation succeeded in an anonymous version */
  'panes.document-operation-results.operation-success_publishVersion': "La versió s'ha publicat",
  /** The text when a restore operation succeeded  */
  'panes.document-operation-results.operation-success_restore':
    '<Strong>{{title}}</Strong> ha estat restaurat',
  /** The text when an unpublish operation succeeded  */
  'panes.document-operation-results.operation-success_unpublish':
    "<Strong>{{title}}</Strong> ha estat despublicat. S'ha creat un esborrany a partir de l'última revisió publicada.",
  /** The text when an unpublish operation succeeded for a document in a release */
  'panes.document-operation-results.operation-success_unpublishVersion':
    'La versió es despublicarà quan es publiqui la versió',
  /** The document title shown when document title is "undefined" in operation message */
  'panes.document-operation-results.operation-undefined-title': 'Sense títol',
  /** The loading message for the document not found pane */
  'panes.document-pane.document-not-found.loading': 'Carregant document…',
  /** The text of the document not found pane if the schema is known */
  'panes.document-pane.document-not-found.text':
    "El tipus de document no està definit, i no s'ha pogut trobar un document amb l'identificador <Code>{{id}}</Code>.",
  /** The title of the document not found pane if the schema is known */
  'panes.document-pane.document-not-found.title': "El document no s'ha trobat",
  /** The text of the document not found pane if the schema is not found */
  'panes.document-pane.document-unknown-type.text':
    "Aquest document té el tipus d'esquema <Code>{{documentType}}</Code>, que no està definit com a tipus en l'esquema local del content studio.",
  /** The title of the document not found pane if the schema is not found or unknown */
  'panes.document-pane.document-unknown-type.title':
    'Tipus de document desconegut: <Code>{{documentType}}</Code>',
  /** The title of the document not found pane if the schema is unknown */
  'panes.document-pane.document-unknown-type.without-schema.text':
    "Aquest document no existeix, i no s'ha especificat cap tipus d'esquema per a ell.",
  /** The loading message shown while the document targeted by the selected variant is resolving */
  'panes.document-pane.variant-target.loading': "S'està carregant el document…",
  /** Default message shown while resolving the structure definition for an asynchronous node */
  'panes.resolving.default-message': 'Carregant…',
  /** Message shown in place of the structure while a document opened from a link is being found in it */
  'panes.resolving.finding-document-message': "S'està cercant el document a l'estructura…",
  /** Message shown while resolving the structure definition for an asynchronous node and it is taking a while (more than 5s) */
  'panes.resolving.slow-resolve-message': 'Encara carregant…',
  /** The text to display when type is missing */
  'panes.unknown-pane-type.missing-type.text':
    "A l'element d'estructura li falta la propietat <Code>type</Code> requerida.",
  /** The title of the unknown pane */
  'panes.unknown-pane-type.title': 'Tipus de panell desconegut',
  /** The text to display when type is unknown */
  'panes.unknown-pane-type.unknown-type.text':
    "L'element d'estructura de tipus <Code>{{type}}</Code> no és una entitat coneguda.",

  /** The text for the "Open preview" action for a document */
  'production-preview.menu-item.title': 'Obrir vista prèvia',

  /** The text for the confirm button in the request permission dialog used in the permissions banner */
  'request-permission-dialog.confirm-button.text': 'Enviar sol·licitud',
  /** The description text for the request permission dialog used in the permissions banner */
  'request-permission-dialog.description.text':
    'La teva sol·licitud serà enviada als administradors del projecte. Si vols, també pots incloure una nota',
  /** The header/title for the request permission dialog used in the permissions banner */
  'request-permission-dialog.header.text': "Demanar accés d'edició",
  /** The text describing the note input for the request permission dialog used in the permissions banner */
  'request-permission-dialog.note-input.description.text': 'Si vols, pots afegir una nota',
  /** The placeholder for the note input in the request permission dialog used in the permissions banner */
  'request-permission-dialog.note-input.placeholder.text': 'Afegir nota...',
  /** The error/warning text in the request permission dialog when the user's request has been declined */
  'request-permission-dialog.warning.denied.text':
    'La teva sol·licitud per accedir a aquest projecte ha estat rebutjada.',
  /** The error/warning text in the request permission dialog when the user's request has been denied due to too many outstanding requests */
  'request-permission-dialog.warning.limit-reached.text':
    'Has arribat al límit de sol·licituds de rol en tots els projectes. Si us plau, espera abans de presentar més sol·licituds o contacta amb un administrador per obtenir ajuda.',

  /** Label for button when status is saved */
  'status-bar.document-status-pulse.status.saved.text': 'Desat',
  /** Label for button when status is syncing */
  'status-bar.document-status-pulse.status.syncing.text': 'Desant...',
  /** Accessibility label indicating when the document was last published, in relative time, eg "3 weeks ago" */
  'status-bar.publish-status-button.last-published-time.aria-label':
    'Última publicació {{relativeTime}}',
  /** Text for tooltip showing explanation of timestamp/relative time, eg "Last published <RelativeTime/>" */
  'status-bar.publish-status-button.last-published-time.tooltip':
    'Darrera publicació <RelativeTime/>',
  /** Accessibility label indicating when the document was last updated, in relative time, eg "2 hours ago" */
  'status-bar.publish-status-button.last-updated-time.aria-label':
    'Darrera actualització {{relativeTime}}',
  /** Text for tooltip showing explanation of timestamp/relative time, eg "Last updated <RelativeTime/>" */
  'status-bar.publish-status-button.last-updated-time.tooltip':
    'Darrera actualització <RelativeTime/>',
  /** Aria label for the button */
  'status-bar.review-changes-button.aria-label': 'Revisar canvis',
  /** Label for button when status is saved */
  'status-bar.review-changes-button.status.saved.text': 'Desat!',
  /** Label for button when status is syncing */
  'status-bar.review-changes-button.status.syncing.text': 'Desant...',
  /** Text for the secondary text for tooltip for the button */
  'status-bar.review-changes-button.tooltip.changes-saved': 'Canvis desats',
  /** Primary text for tooltip for the button */
  'status-bar.review-changes-button.tooltip.text': 'Revisar canvis',

  /** The text that appears in side the documentation link */
  'structure-error.docs-link.text': 'Veure documentació',
  /** Labels the error message or error stack of the structure error screen */
  'structure-error.error.label': 'Error',
  /** The header that appears at the top of the error screen */
  'structure-error.header.text': "S'ha trobat un error en llegir l'estructura",
  /** The text in the reload button to retry rendering the structure */
  'structure-error.reload-button.text': 'Recarregar',
  /** Labels the structure path of the structure error screen */
  'structure-error.structure-path.label': "Camí de l'estructura",

  /** The aria label for the menu button in the timeline item */
  'timeline-item.menu-button.aria-label': "Obrir menú d'accions",
  /** The text for the tooltip in menu button the timeline item */
  'timeline-item.menu-button.tooltip': 'Accions',
  /** The text for the collapse action in the timeline item menu */
  'timeline-item.menu.action-collapse': 'Col·lapsar',
  /** The text for the expand action in the timeline item menu */
  'timeline-item.menu.action-expand': 'Expandir',
  /** The text for the published event menu tooltip when the release is not found */
  'timeline-item.not-found-release.tooltip': 'No s\'ha trobat la publicació amb id "{{releaseId}}"',

  /** The text for the "Inline changes" action, which is used to toggle the visibility of content diffs inside inputs */
  'toggle-inline-changes.menu-item.title': 'Canvis en línia',
})
