import {removeUndefinedLocaleResources} from 'sanity'

export default removeUndefinedLocaleResources({
  /** Label for the "Copy document ID" menu item */
  'action.copy-document-id.label': 'Copiar ID do documento',
  /** Tooltip for the copy actions dropdown button in the document panel header */
  'action.copy-document-url.label': 'Copiar URL do Documento',
  /** Label for the "Copy document URL" menu item */
  'action.copy-link-to-document.label': 'Copiar URL do documento',
  /** Tooltip when action button is disabled because the operation is not ready   */
  'action.delete.disabled.not-ready': 'Operação não está pronta',
  /** Tooltip when action button is disabled because the document does not exist */
  'action.delete.disabled.nothing-to-delete': 'Este documento ainda não existe ou já foi excluído',
  /** Tooltip when action button is disabled because the document exists in scheduled releases */
  'action.delete.disabled.scheduled-release':
    'Este documento não pode ser excluído pois está dentro de lançamentos agendados',
  /** Tooltip when action button is disabled because the selected release or variant does not contain this document */
  'action.delete.disabled.target-not-found':
    'O release ou variante selecionado não contém este documento',
  /** Label for the "Delete" document action button */
  'action.delete.label': 'Excluir',
  /** Label for the "Delete" document action while the document is being deleted */
  'action.delete.running.label': 'Excluindo…',
  /** Tooltip when action is disabled because the document is linked to Canvas */
  'action.disabled-by-canvas.tooltip':
    'Algumas ações do documento estão desabilitadas para documentos vinculados ao Canvas',
  /** Message prompting the user to confirm discarding changes */
  'action.discard-changes.confirm-dialog.confirm-discard-changes':
    'Você tem certeza de que deseja descartar todas as alterações desde a última publicação?',
  /** Message prompting the user to confirm discarding changes */
  'action.discard-changes.confirm-dialog.confirm-discard-changes-draft':
    'Você tem certeza de que deseja descartar todas as alterações e excluir este documento rascunho?',
  /**Header for the confirm discard dialog */
  'action.discard-changes.confirm-dialog.header.text': 'Descartar alterações?',
  /** Tooltip when action is disabled because the document has no unpublished changes */
  'action.discard-changes.disabled.no-change': 'Este documento não tem alterações não publicadas',
  /** Tooltip when action is disabled because the document is not published */
  'action.discard-changes.disabled.not-published': 'Este documento não está publicado',
  /** Tooltip when action button is disabled because the operation is not ready   */
  'action.discard-changes.disabled.not-ready': 'Operação não está pronta',
  /** Tooltip when action is disabled because the selected release or variant does not contain this document */
  'action.discard-changes.disabled.target-not-found':
    'O release ou variante selecionado não contém este documento',
  /** Label for the "Discard changes" document action */
  'action.discard-changes.label': 'Descartar alterações',
  /** Tooltip when action is disabled because the operation is not ready   */
  'action.duplicate.disabled.not-ready': 'Operação não está pronta',
  /** Tooltip when action is disabled because the document doesn't exist */
  'action.duplicate.disabled.nothing-to-duplicate':
    'Este documento ainda não existe, então não há nada para duplicar',
  /** Tooltip when action is disabled because the selected release or variant does not contain this document */
  'action.duplicate.disabled.target-not-found':
    'O release ou variante selecionado não contém este documento',
  /** Label for the "Duplicate" document action */
  'action.duplicate.label': 'Duplicar',
  /** Label for the "Duplicate" document action while the document is being duplicated */
  'action.duplicate.running.label': 'Duplicando…',
  /** Tooltip when publish button is disabled because the document is already published, and published time is unavailable.*/
  'action.publish.already-published.no-time-ago.tooltip': 'Já publicado',
  /** Tooltip when publish button is disabled because the document is already published.*/
  'action.publish.already-published.tooltip': 'Publicado há {{timeSincePublished}}',
  /** Tooltip when action is disabled because the version is published as part of its release */
  'action.publish.disabled.not-publishable': 'Esta versão é publicada como parte do seu release',
  /** Tooltip when action is disabled because the studio is not ready.*/
  'action.publish.disabled.not-ready': 'Operação não está pronta',
  /** Tooltip when action is disabled because the selected release or variant does not contain this document */
  'action.publish.disabled.target-not-found':
    'O release ou variante selecionado não contém este documento',
  /** Label for action when there are pending changes.*/
  'action.publish.draft.label': 'Publicar',
  /** Label for the "Publish" document action */
  'action.publish.label': 'Publicar',
  /** Label for the "Publish" document action when the document has live edit enabled.*/
  'action.publish.live-edit.label': 'Publicar',
  /** Fallback tooltip for the "Publish" document action when publish is invoked for a document with live edit enabled.*/
  'action.publish.live-edit.publish-disabled':
    'Não é possível publicar pois a Edição ao Vivo está ativada para este tipo de documento',
  /** Tooltip for the "Publish" document action when the document has live edit enabled.*/
  'action.publish.live-edit.tooltip':
    'A Edição ao Vivo está ativada para este tipo de conteúdo e a publicação acontece automaticamente à medida que você faz alterações',
  /** Tooltip when publish button is disabled because there are no changes.*/
  'action.publish.no-changes.tooltip': 'Sem alterações não publicadas',
  /** Label for the "Publish" document action when there are no changes.*/
  'action.publish.published.label': 'Publicado',
  /** Label for the "Publish" document action while publish is being executed.*/
  'action.publish.running.label': 'Publicando…',
  /** Label for the "Publish" document action while publish is being executed.*/
  'action.publish.validation-in-progress.label': 'Validando documento…',
  /** Toast description when trying to publish with validation errors */
  'action.publish.validation-issues-toast.description':
    'Por favor, corrija os erros de validação antes de publicar',
  /** Toast title when trying to publish with validation errors */
  'action.publish.validation-issues-toast.title': 'Erros de validação',
  /** Tooltip when the "Publish" document action is disabled due to validation issues */
  'action.publish.validation-issues.tooltip':
    'Existem erros de validação que precisam ser corrigidos antes que este documento possa ser publicado',
  /** Tooltip when publish button is waiting for validation and async tasks to complete.*/
  'action.publish.waiting': 'Aguardando a conclusão das tarefas antes de publicar',
  /** Message prompting the user to confirm that they want to restore to an earlier revision*/
  'action.restore.confirm.message': 'Você tem certeza de que deseja restaurar este documento?',
  /** Fallback tooltip for when user is looking at the initial revision */
  'action.restore.disabled.cannot-restore-initial': 'Você não pode restaurar para a versão inicial',
  /** Label for the "Restore" document action */
  'action.restore.label': 'Restaurar',
  /** Default tooltip for the action */
  'action.restore.tooltip': 'Restaurar para esta versão',
  /** Tooltip when action is disabled because the version is already marked for unpublishing */
  'action.unpublish.disabled.already-unpublished':
    'Este documento já está definido para ser despublicado',
  /** Tooltip when action is disabled because the document is not already published */
  'action.unpublish.disabled.not-published': 'Este documento não está publicado',
  /** Tooltip when action is disabled because the operation is not ready   */
  'action.unpublish.disabled.not-ready': 'Operação não está pronta',
  /** Tooltip when action is disabled because the selected release or variant does not contain this document */
  'action.unpublish.disabled.target-not-found':
    'O release ou variante selecionado não contém este documento',
  /** Label for the "Unpublish" document action */
  'action.unpublish.label': 'Despublicar',
  /** Fallback tooltip for the Unpublish document action when publish is invoked for a document with live edit enabled.*/
  'action.unpublish.live-edit.disabled':
    'Este documento está com a edição ao vivo ativada e não pode ser despublicado',

  /** Description for the archived release banner, rendered when viewing the history of a version document from the publihed view */
  'banners.archived-release.description':
    'Você está visualizando um documento somente leitura que foi arquivado como parte de <VersionBadge>{{title}}</VersionBadge>. Ele não pode ser editado',
  /** Description for the archived scheduled draft banner, rendered when viewing the history of a cardinality one release document */
  'banners.archived-scheduled-draft.description': 'Este rascunho agendado está arquivado',
  /** The explanation displayed when a user attempts to create a new draft document, but the draft model is not switched on */
  'banners.choose-new-document-destination.cannot-create-draft-document':
    'Não é possível criar um documento rascunho.',
  /** The explanation displayed when a user attempts to create a new published document, but the schema type doesn't support live-editing */
  'banners.choose-new-document-destination.cannot-create-published-document':
    'Não é possível criar um documento publicado.',
  /** The prompt displayed when a user must select a different perspective in order to create a document */
  'banners.choose-new-document-destination.choose-destination':
    'Escolha um destino para este documento:',
  /** The explanation displayed when a user attempts to create a new document in a release, but the selected release is inactive */
  'banners.choose-new-document-destination.release-inactive':
    'A versão <VersionBadge>{{title}}</VersionBadge> não está ativa.',
  /** The text for the restore button on the deleted document banner */
  'banners.deleted-document-banner.restore-button.text': 'Restaurar versão mais recente',
  /** The text content for the deleted document banner */
  'banners.deleted-document-banner.text': 'Este documento foi excluído.',
  /** The text content for the deprecated document type banner */
  'banners.deprecated-document-type-banner.text': 'Este tipo de documento foi descontinuado.',
  /** The text for publish action for discarding the version */
  'banners.live-edit-draft-banner.discard.tooltip': 'Descarte o rascunho para continuar editando.',
  /** The text for publish action for the draft banner */
  'banners.live-edit-draft-banner.publish.tooltip': 'Publicar para continuar editando',
  /** The text content for the live edit document when it's a draft */
  'banners.live-edit-draft-banner.text':
    'O tipo <strong>{{schemaType}}</strong> tem <code>liveEdit</code> habilitado, mas uma versão de rascunho deste documento existe. Publique ou descarte o rascunho para continuar editando ao vivo.',
  /** The label for the "compare draft" action */
  'banners.obsolete-draft.actions.compare-draft.text': 'Comparar rascunho',
  /** Tooltip when compare draft is disabled because the published document does not exist */
  'banners.obsolete-draft.actions.compare-draft.tooltip':
    'O documento publicado não existe, portanto este rascunho não pode ser comparado.',
  /** The label for the "discard draft" action */
  'banners.obsolete-draft.actions.discard-draft.text': 'Descartar rascunho',
  /** The label for the "publish draft" action */
  'banners.obsolete-draft.actions.publish-draft.text': 'Publicar rascunho',
  /** The warning displayed when editing a document that has an obsolete draft because the draft model is not switched on */
  'banners.obsolete-draft.draft-model-inactive.text':
    'O espaço de trabalho não tem rascunhos habilitados, mas uma versão rascunho deste documento existe.',
  /** The text content for the paused scheduled draft banner */
  'banners.paused-scheduled-draft.text':
    'Agendamento pausado durante a edição. Pressione Agendar para reativar ou escolha uma nova data.',
  /** The text for the permission check banner if the user only has multiple roles, but they do not allow publishing this document */
  'banners.permission-check-banner.missing-permission_create_many': undefined, // 'Your roles <Roles/> do not have permission to publish this document.'
  /** The text for the permission check banner if the user only has one role, and it does not allow publishing this document */
  'banners.permission-check-banner.missing-permission_create_one':
    'Seu papel <Roles/> não tem permissão para publicar este documento.',
  /** The text for the permission check banner if the user only has multiple roles, but they do not allow publishing this document */
  'banners.permission-check-banner.missing-permission_create_other':
    'Seus papéis <Roles/> não têm permissão para publicar este documento.',
  /** The text for the permission check banner if the user only has multiple roles, but they do not allow editing this document */
  'banners.permission-check-banner.missing-permission_update_many': undefined, // 'Your roles <Roles/> do not have permission to edit this document.'
  /** The text for the permission check banner if the user only has one role, and it does not allow editing this document */
  'banners.permission-check-banner.missing-permission_update_one':
    'Seu papel <Roles/> não tem permissão para atualizar este documento.',
  /** The text for the permission check banner if the user only has multiple roles, but they do not allow editing this document */
  'banners.permission-check-banner.missing-permission_update_other':
    'Seus papéis <Roles/> não têm permissão para atualizar este documento.',
  /** The pending text for the request permission button that appears for viewer roles */
  'banners.permission-check-banner.request-permission-button.sent': 'Pedido de editor enviado',
  /** The text for the request permission button that appears for viewer roles */
  'banners.permission-check-banner.request-permission-button.text': 'Pedir para editar',
  /** Description for the archived release banner, rendered when viewing the history of a version document from the published view */
  'banners.published-release.description':
    'Você está visualizando um documento somente leitura que foi publicado como parte de <VersionBadge>{{title}}</VersionBadge>. Ele não pode ser editado',
  /** Action that switches from the published perspective to drafts */
  'banners.published.see-draft.action': 'Ver rascunho',
  /** Banner shown for non-live-edit documents with a published sibling in the published perspective */
  'banners.published.see-draft.text':
    'Este é um documento publicado. Mude para rascunhos para editá-lo.',
  /** The text for the reload button */
  'banners.reference-changed-banner.reason-changed.reload-button.text': 'Recarregar referência',
  /** The text for the reference change banner if the reason is that the reference has been changed */
  'banners.reference-changed-banner.reason-changed.text':
    'Esta referência foi alterada desde que você a abriu.',
  /** The text for the close button */
  'banners.reference-changed-banner.reason-removed.close-button.text': 'Fechar referência',
  /** The text for the reference change banner if the reason is that the reference has been deleted */
  'banners.reference-changed-banner.reason-removed.text':
    'Esta referência foi removida desde que você a abriu.',
  /** The text that appears for the action button to add the current document to the global bundle, this happens when user is viewing an anonymous bundle */
  'banners.release.action.add-to-bundle': 'Adicionar ao bundle',
  /** The text that appears for the action button to add the current document to the global release */
  'banners.release.action.add-to-release': 'Adicionar ao lançamento',
  /** The text that appears for the action button to add the current document to the global release */
  'banners.release.action.open-to-edit': 'Abrir lançamento para editar',
  /** Toast description in case an error occurs when adding a document to a release  */
  'banners.release.error.description':
    'Ocorreu um erro ao adicionar o documento ao lançamento: {{message}}',
  /** Toast title in case an error occurs when adding a document to a release  */
  'banners.release.error.title': 'Erro ao adicionar documento ao lançamento',
  /** The kind of an agent bundle, before its chip in the not-in-release banner */
  'banners.release.lead.bundle': 'pacote',
  /**
   * The word before a release's chip in the release banners ("the release [Winter sale]"). The chip renders it on one line
   * with the name, so the sentences leave it out.
   */
  'banners.release.lead.release': 'release',
  /** The text for the banner that appears when a document only has versions but is in a draft or published pinned release */
  'banners.release.navigate-to-edit-description': 'O documento só existe no',
  /** The text for the banner that appears when a document only has versions but is in a draft or published pinned release */
  'banners.release.navigate-to-edit-description-end_many': undefined, // 'releases'
  /** The text for the banner that appears when a document only has versions but is in a draft or published pinned release */
  'banners.release.navigate-to-edit-description-end_one': 'lançamento',
  /** The text for the banner that appears when a document only has versions but is in a draft or published pinned release */
  'banners.release.navigate-to-edit-description-end_other': 'lançamentos',
  /** The text for the banner that appears when there are multiple versions but no drafts or published, more than one extra releases */
  'banners.release.navigate-to-edit-description-multiple_many': undefined, // 'This document is part of the <VersionBadge/> release and {{count}} more releases'
  /** The text for the banner that appears when there are multiple versions but no drafts or published, only one extra releases */
  'banners.release.navigate-to-edit-description-multiple_one':
    'Este documento faz parte do lançamento <VersionBadge/> e mais {{count}} lançamento.',
  /** The text for the banner that appears when there are multiple versions but no drafts or published, more than one extra releases */
  'banners.release.navigate-to-edit-description-multiple_other':
    'Este documento faz parte do lançamento <VersionBadge/> e mais {{count}} lançamentos',
  /** The text for the banner that appears when a document is not part of any release
   * @deprecated – no longer in use
   * */
  'banners.release.navigate-to-edit-description-none':
    'Este documento não faz parte de nenhum lançamento',
  /** The text for the banner that appears when a document only has one version but is in a draft or published pinned release */
  'banners.release.navigate-to-edit-description-single':
    'Este documento faz parte do lançamento <VersionBadge/>',
  /** The text for the banner that appears when a document is not in the current global release */
  'banners.release.not-in-release':
    'Não está no lançamento <VersionBadge>{{title}}</VersionBadge>.',
  /** The not-in-release banner with Variants on, for a scheduled release: it can't take new documents, so there is no "yet" */
  'banners.release.not-in-release-scheduled':
    'Este documento não está no <VersionBadge>{{title}}</VersionBadge>.',
  /** The not-in-release banner with Variants on: the chip carries the kind ("release") before the name */
  'banners.release.not-in-release-yet':
    'Este documento ainda não está no <VersionBadge>{{title}}</VersionBadge>.',
  /** Description of toast that will appear in case of latency between the user adding a document to a release and the UI reflecting it */
  'banners.release.waiting.description':
    'Por favor, aguarde enquanto o documento é adicionado ao lançamento. Não deve demorar mais do que alguns segundos.',
  /** Title of toast that will appear in case of latency between the user adding a document to a release and the UI reflecting it */
  'banners.release.waiting.title': 'Adicionando documento ao lançamento…',
  /** The text for the revision not found banner */
  'banners.revision-not-found.description':
    'Não conseguimos encontrar a revisão do documento selecionada, por favor selecione outra entrada da lista de histórico.',
  /** The text content for the scheduled draft override banner */
  'banners.scheduled-draft-override-banner.text':
    'Existe um rascunho agendado para este documento. Se você publicar alterações agora, elas serão sobrescritas quando o agendamento for executado.',
  /** The text content for the unpublished document banner when is part of a release */
  'banners.unpublished-release-banner.text':
    'Este documento será despublicado como parte do lançamento <VersionBadge>{{title}}</VersionBadge>',
  /** The text content for the unpublished document banner letting the user know that the current published version is being shown */
  'banners.unpublished-release-banner.text-with-published':
    'Mostrando a versão <strong>publicada</strong> atual:',
  /** The text that appears for the action button to add the current document to the selected variant */
  'banners.variant.action.add-to-variant': 'Criar variante',
  /** The action on the variant-not-found banner: clears the selected variant, back to the Default content */
  'banners.variant.action.back-to-default': 'Voltar ao padrão',
  /**
   * The variant banner's action while the document inventory is open: a link at the end of the
   * banner's sentence that opens the inventory's Create variant form, filled in for the variant
   */
  'banners.variant.action.create-in-document-inventory': 'Crie-a no inventário de documentos.',
  /** The action on the banner of a scheduled (locked) release: opens the release in the Releases tool */
  'banners.variant.action.open-release': 'Abrir release',
  /** The action on the Published banner when the selected variant has a draft: switches to Drafts, keeping the variant */
  'banners.variant.action.switch-to-drafts': 'Mudar para Rascunhos',
  /**
   * The text for the banner that appears when the selected variant matches no variant definition
   * @deprecated no longer in use
   */
  'banners.variant.definition-not-found':
    'A variante selecionada <VariantName>{{name}}</VariantName> não foi encontrada.',
  /** The text for the banner that appears when the selected variant matches no variant definition (it was deleted, or the URL names one that never existed) */
  'banners.variant.definition-not-found-unknown': 'A variante selecionada não existe mais.',
  /** Toast description in case an error occurs when adding a document to a variant */
  'banners.variant.error.description':
    'Ocorreu um erro ao adicionar o documento à variante: {{message}}',
  /** Toast title in case an error occurs when adding a document to a variant */
  'banners.variant.error.title': 'Erro ao adicionar documento à variante',
  /**
   * Added after the variant banner's sentence while the Create variant form in the document
   * inventory is open for the variant: the banner drops its own Create action and points to the
   * form instead
   */
  'banners.variant.finish-in-document-inventory': 'Conclua a criação no inventário de documentos.',
  /** The word before a variant's chip in the variant banners ("the variant [Alpha]"), kept on one line with the chip */
  'banners.variant.lead.variant': 'variante',
  /**
   * The text for the banner that appears when a document is not in the selected variant
   * @deprecated no longer in use. Kept with its original tags: published translations still carry
   * them, so reusing the key with other tags would break those locales.
   */
  'banners.variant.not-in-variant':
    'Nenhum documento de variante <PerspectiveTitle>{{perspectiveTitle}}</PerspectiveTitle> existe para <VariantBadge>{{variantTitle}}</VariantBadge>.',
  /**
   * The text for the banner that appears in Drafts when the document has no draft for the selected variant.
   * `VariantBadge` renders the word "variant" and the variant's chip.
   */
  'banners.variant.not-in-variant-drafts':
    'Este documento ainda não tem um rascunho para a <VariantBadge>{{variantTitle}}</VariantBadge>. Crie um para começar a editar.',
  /** The variant banner in a scheduled release, which is locked. `ReleaseBadge` renders the word "release" and the release's chip */
  'banners.variant.not-in-variant-locked-release':
    'O <ReleaseBadge>{{releaseTitle}}</ReleaseBadge> agendado está bloqueado. Cancele o agendamento para adicionar uma versão para a <VariantBadge>{{variantTitle}}</VariantBadge>.',
  /** The variant banner in Published, for a document without Drafts (live edit, or drafts off): the variant is created in place */
  'banners.variant.not-in-variant-published':
    'Este documento ainda não tem uma versão publicada para a <VariantBadge>{{variantTitle}}</VariantBadge>. Crie uma para começar a editar.',
  /** The variant banner in Published when the variant has no draft either: the action creates the draft and switches to Drafts */
  'banners.variant.not-in-variant-published-create-in-drafts':
    'Este documento ainda não tem uma versão publicada para a <VariantBadge>{{variantTitle}}</VariantBadge>. Crie uma em <DraftsBadge>{{draftsTitle}}</DraftsBadge> para começar a editar.',
  /** The variant banner in Published when the variant has a draft: the action switches to Drafts */
  'banners.variant.not-in-variant-published-switch-to-drafts':
    'Este documento ainda não tem uma versão publicada para a <VariantBadge>{{variantTitle}}</VariantBadge>. O rascunho dele está em <DraftsBadge>{{draftsTitle}}</DraftsBadge>.',
  /** The variant banner in an open release (at a time, not yet scheduled) when the document has no version for the variant in it */
  'banners.variant.not-in-variant-release':
    'Este documento ainda não tem uma versão para a <VariantBadge>{{variantTitle}}</VariantBadge> no <ReleaseBadge>{{releaseTitle}}</ReleaseBadge>. Crie uma para começar a editar.',
  /** The variant banner in an ASAP release */
  'banners.variant.not-in-variant-release-asap':
    'Este documento ainda não tem uma versão para a <VariantBadge>{{variantTitle}}</VariantBadge> no <ReleaseBadge>{{releaseTitle}}</ReleaseBadge> ASAP. Crie uma para começar a editar.',
  /** The variant banner in an undecided release */
  'banners.variant.not-in-variant-release-undecided':
    'Este documento ainda não tem uma versão para a <VariantBadge>{{variantTitle}}</VariantBadge> no <ReleaseBadge>{{releaseTitle}}</ReleaseBadge> indefinido. Crie uma para começar a editar.',
  /**
   * The variant banner's sentence in Drafts without its instruction, followed by the link into the
   * document inventory while the inventory is open
   */
  'banners.variant.statement.no-draft':
    'Este documento ainda não tem um rascunho para a <VariantBadge>{{variantTitle}}</VariantBadge>.',
  /** The variant banner's sentence in Published without its instruction, followed by the link into the document inventory */
  'banners.variant.statement.no-published-version':
    'Este documento ainda não tem uma versão publicada para a <VariantBadge>{{variantTitle}}</VariantBadge>.',
  /** The variant banner's sentence in an open release without its instruction, followed by the link into the document inventory */
  'banners.variant.statement.no-release-version':
    'Este documento ainda não tem uma versão para a <VariantBadge>{{variantTitle}}</VariantBadge> no <ReleaseBadge>{{releaseTitle}}</ReleaseBadge>.',
  /** The variant banner's sentence in an ASAP release without its instruction, followed by the link into the document inventory */
  'banners.variant.statement.no-release-version-asap':
    'Este documento ainda não tem uma versão para a <VariantBadge>{{variantTitle}}</VariantBadge> no <ReleaseBadge>{{releaseTitle}}</ReleaseBadge> ASAP.',
  /** The variant banner's sentence in an undecided release without its instruction, followed by the link into the document inventory */
  'banners.variant.statement.no-release-version-undecided':
    'Este documento ainda não tem uma versão para <VariantBadge>{{variantTitle}}</VariantBadge> no <ReleaseBadge>{{releaseTitle}}</ReleaseBadge> indefinido.',
  /** Description of toast that will appear while the document is added to the variant */
  'banners.variant.waiting.description':
    'Aguarde enquanto o documento é adicionado à variante. Isso não deve demorar mais do que alguns segundos.',
  /** Title of toast that will appear while the document is added to the variant */
  'banners.variant.waiting.title': 'Adicionando documento à variante…',

  /** Browser/tab title when creating a new document of a given type */
  'browser-document-title.new-document': 'Novo {{schemaType}}',
  /** Browser/tab title when editing a document where the title cannot be resolved from preview configuration */
  'browser-document-title.untitled-document': 'Sem título',

  /** The action menu button aria-label */
  'buttons.action-menu-button.aria-label': 'Abrir ações do documento',
  /** The action menu button tooltip */
  'buttons.action-menu-button.tooltip': 'Ações do documento',
  /** The aria-label for the collapse pane button on the document panel header */
  'buttons.focus-pane-button.aria-label.collapse': 'Sair do modo de foco (mostrar navegação)',
  /** The aria-label for the focus pane button on the document panel header */
  'buttons.focus-pane-button.aria-label.focus': 'Entrar no modo de foco (ocultar navegação)',
  /** The tooltip for the collapse pane button on the document panel header */
  'buttons.focus-pane-button.tooltip.collapse': 'Sair do modo de foco',
  /** The tooltip for the focus pane button on the document panel header */
  'buttons.focus-pane-button.tooltip.focus': 'Entrar no modo de foco',
  /** The aria-label for the split pane button on the document panel header */
  'buttons.split-pane-button.aria-label': 'Dividir painel à direita',
  /** The tool tip for the split pane button on the document panel header */
  'buttons.split-pane-button.tooltip': 'Dividir painel à direita',
  /** The title for the close button on the split pane on the document panel header */
  'buttons.split-pane-close-button.title': 'Fechar painel dividido',
  /** The title for the close group button on the split pane on the document panel header */
  'buttons.split-pane-close-group-button.title': 'Fechar grupo de painéis',

  /** The text for the canvas linked banner action button */
  'canvas.banner.edit-in-canvas-action': 'Editar no Canvas',
  /** The text for the canvas linked banner when the document in editable mode*/
  'canvas.banner.editable.linked-text': 'Este documento pode ser editado no Canvas.',
  /** The description for the canvas linked banner popover in editable mode*/
  'canvas.banner.editable.popover-description':
    'O Canvas permite que você escreva livremente e depois atualize o conteúdo no Studio sem a necessidade de copiar manualmente campo por campo.',
  /** The heading for the canvas linked banner popover in editable mode*/
  'canvas.banner.editable.popover-heading': 'Escrita livre',
  /** The text for the canvas linked banner when the document is a draft */
  'canvas.banner.linked-text.draft': 'Este rascunho do documento está vinculado ao Canvas',
  /** The text for the canvas linked banner when the document is a live document */
  'canvas.banner.linked-text.published': 'Este documento ao vivo está vinculado ao Canvas',
  /** The text for the canvas linked banner when the document is a version document */
  'canvas.banner.linked-text.version': 'Este documento de versão está vinculado ao Canvas',
  /** The text for the canvas linked banner popover button */
  'canvas.banner.popover-button-text': 'Saiba mais',
  /** The description for the canvas linked banner popover */
  'canvas.banner.popover-description':
    'O Canvas permite que você crie em um editor de forma livre que mapeia automaticamente de volta para o Studio como conteúdo estruturado - enquanto você digita.',
  /** The heading for the canvas linked banner popover */
  'canvas.banner.popover-heading': 'Autoria com foco na ideia',

  /** The description for the changes banner */
  'changes.banner.description':
    'Mostrando o histórico para a versão <strong>{{perspective}}</strong> deste documento.',
  /** The tooltip for the changes banner */
  'changes.banner.tooltip':
    'Esta visualização mostra as alterações que ocorreram em uma versão específica deste documento. Selecione uma versão diferente para ver suas alterações',
  /** The label used in the changes inspector for the from selector */
  'changes.from.label': 'De',
  'changes.tab.history': 'Histórico',
  'changes.tab.review-changes': 'Revisar alterações',
  /** The label used in the changes inspector for the to selector */
  'changes.to.label': 'Para',

  /** The error message shown when the specified document comparison mode is not supported */
  'compare-version.error.invalidModeParam':
    '"{{input}}" não é um modo de comparação de documentos suportado.',
  /** The error message shown when the next document for comparison could not be extracted from the URL */
  'compare-version.error.invalidNextDocumentParam': 'O parâmetro do próximo documento é inválido.',
  /** The error message shown when the document comparison URL could not be parsed */
  'compare-version.error.invalidParams.title': 'Incapaz de comparar documentos',
  /** The error message shown when the previous document for comparison could not be extracted from the URL */
  'compare-version.error.invalidPreviousDocumentParam':
    'O parâmetro do documento anterior é inválido.',
  /** The error message shown when releases failed to load */
  'compare-version.error.loadReleases.title': 'Falha ao carregar lançamentos',
  /** The error message shown when document versions or variants failed to load */
  'compare-version.error.loadVersions.title': 'Falha ao carregar versões',

  /** The title used when comparing versions of a document, with Content Variants on */
  'compare-versions.comparison-view.title': 'Visualização de comparação',
  /** The next side of Compare versions before a version is picked to compare with */
  'compare-versions.empty.description': 'Escolha uma versão acima para comparar',
  /** The text for the tooltip when the "Compare versions" action for a document is disabled */
  'compare-versions.menu-item.disabled-reason':
    'Não há outras versões deste documento para comparar.',
  /** The text for the "Compare versions" action for a document */
  'compare-versions.menu-item.title': 'Comparar versões',
  /** A side of Compare versions whose version no longer exists */
  'compare-versions.missing-version': 'Esta versão não existe mais. Escolha outra acima.',
  /** A side's picker in Compare versions when the URL names a version that does not exist */
  'compare-versions.picker.missing': 'Versão ausente',
  /** The next side's picker in Compare versions before a version is picked */
  'compare-versions.picker.placeholder': 'Escolha uma versão',
  /** The label before the right side's picker in Compare versions: the version whose changes are marked */
  'compare-versions.side.compared': 'Comparando com',
  /** The label before the left side's picker in Compare versions: the version the other side is compared against */
  'compare-versions.side.reference': 'Referência',
  /** The string used to label draft documents */
  'compare-versions.status.draft': 'Rascunho',
  /** The string used to label published documents */
  'compare-versions.status.published': 'Publicado',
  /** The title used when comparing versions of a document */
  'compare-versions.title': 'Comparar versões',

  /** The text in the "Cancel" button in the confirm delete dialog that cancels the action and closes the dialog */
  'confirm-delete-dialog.cancel-button.text': 'Cancelar',
  /** Used in `confirm-delete-dialog.cdr-summary.title` */
  'confirm-delete-dialog.cdr-summary.document-count_many': undefined, // '{{count}} documents'
  /** Used in `confirm-delete-dialog.cdr-summary.title` */
  'confirm-delete-dialog.cdr-summary.document-count_one': '1 documento',
  /** Used in `confirm-delete-dialog.cdr-summary.title` */
  'confirm-delete-dialog.cdr-summary.document-count_other': '{{count}} documentos',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'confirm-delete-dialog.cdr-summary.subtitle_many': undefined, // 'Datasets: {{datasets}}'
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'confirm-delete-dialog.cdr-summary.subtitle_one': 'Dataset: {{datasets}}',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'confirm-delete-dialog.cdr-summary.subtitle_other': 'Datasets: {{datasets}}',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'confirm-delete-dialog.cdr-summary.subtitle_unavailable_many': undefined, // 'Unavailable datasets'
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'confirm-delete-dialog.cdr-summary.subtitle_unavailable_one': 'Dataset indisponível',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'confirm-delete-dialog.cdr-summary.subtitle_unavailable_other': 'Datasets indisponíveis',
  /** The text that appears in the title `<summary>` that includes the list of CDRs (plural) */
  'confirm-delete-dialog.cdr-summary.title_many': undefined, // '{{documentCount}} in {{count}} datasets'
  /** The text that appears in the title `<summary>` that includes the list of CDRs (singular) */
  'confirm-delete-dialog.cdr-summary.title_one': '{{documentCount}} em outro dataset',
  /** The text that appears in the title `<summary>` that includes the list of CDRs (plural) */
  'confirm-delete-dialog.cdr-summary.title_other': '{{documentCount}} em {{count}} datasets',
  /** Appears when hovering over the copy button to copy */
  'confirm-delete-dialog.cdr-table.copy-id-button.tooltip':
    'Copiar ID para a área de transferência',
  /** The header for the dataset column in the list of cross-dataset references found */
  'confirm-delete-dialog.cdr-table.dataset.label': 'Dataset',
  /** The header for the document ID column in the list of cross-dataset references found */
  'confirm-delete-dialog.cdr-table.document-id.label': 'ID do Documento',
  /** The toast title when the copy button has been clicked but copying failed */
  'confirm-delete-dialog.cdr-table.id-copied-toast.title-failed':
    'Falha ao copiar o ID do documento',
  /** The header for the project ID column in the list of cross-dataset references found */
  'confirm-delete-dialog.cdr-table.project-id.label': 'ID do Projeto',
  /** The text in the "Delete anyway" button in the confirm delete dialog that confirms the action */
  'confirm-delete-dialog.confirm-anyway-button.text_delete': 'Excluir mesmo assim',
  /** The text in the "Delete anyway" button when the document has multiple versions */
  'confirm-delete-dialog.confirm-anyway-button.text_delete_many': undefined, // 'Delete all versions anyway'
  /** The text in the "Delete anyway" button when the document only has a single version */
  'confirm-delete-dialog.confirm-anyway-button.text_delete_one': 'Excluir mesmo assim',
  /** The text in the "Delete anyway" button when the document has multiple versions */
  'confirm-delete-dialog.confirm-anyway-button.text_delete_other':
    'Excluir todas as versões mesmo assim',
  /** The text in the "Unpublish anyway" button in the confirm delete dialog that confirms the action */
  'confirm-delete-dialog.confirm-anyway-button.text_unpublish': 'Despublicar mesmo assim',
  /** The text in the "Delete now" button in the confirm delete dialog that confirms the action */
  'confirm-delete-dialog.confirm-button.text_delete': 'Excluir agora',
  /** The text in the "Delete now" button when the document has multiple versions */
  'confirm-delete-dialog.confirm-button.text_delete_many': undefined, // 'Delete all versions'
  /** The text in the "Delete now" button when the document only has a single version */
  'confirm-delete-dialog.confirm-button.text_delete_one': 'Excluir documento',
  /** The text in the "Delete now" button when the document has multiple versions */
  'confirm-delete-dialog.confirm-button.text_delete_other': 'Excluir todas as versões',
  /** The text in the "Unpublish now" button in the confirm delete dialog that confirms the action */
  'confirm-delete-dialog.confirm-button.text_unpublish': 'Despublicar agora',
  /** If no referring documents are found, this text appears above the cancel and confirmation buttons */
  'confirm-delete-dialog.confirmation.text_delete':
    'Tem certeza de que deseja excluir “<DocumentTitle/>”?',
  /** The confirmation text when the document has multiple versions */
  'confirm-delete-dialog.confirmation.text_delete_many': undefined, // 'Are you sure you want to delete all the versions of this document?'
  /** The confirmation text when the document only has a single version */
  'confirm-delete-dialog.confirmation.text_delete_one':
    'Tem certeza de que deseja excluir este documento?',
  /** The confirmation text when the document has multiple versions */
  'confirm-delete-dialog.confirmation.text_delete_other':
    'Tem certeza de que deseja excluir todas as versões deste documento?',
  /** If no referring documents are found, this text appears above the cancel and confirmation buttons */
  'confirm-delete-dialog.confirmation.text_unpublish':
    'Tem certeza de que deseja despublicar “<DocumentTitle/>”?',
  /** The text body of the error dialog. */
  'confirm-delete-dialog.error.message.text':
    'Ocorreu um erro ao carregar os documentos referenciados.',
  /** The text in the retry button of the confirm delete dialog if an error occurred. */
  'confirm-delete-dialog.error.retry-button.text': 'Tentar novamente',
  /** The header of the confirm delete dialog if an error occurred while the confirm delete dialog was open. */
  'confirm-delete-dialog.error.title.text': 'Erro',
  /** The header of the confirm delete dialog */
  'confirm-delete-dialog.header.text_delete': 'Excluir documento?',
  /** The header of the confirm delete dialog */
  'confirm-delete-dialog.header.text_unpublish': 'Despublicar documento?',
  /** The text that appears while the referring documents are queried */
  'confirm-delete-dialog.loading.text': 'Procurando documentos referenciados…',
  /** Shown if there are references to other documents but the user does not have the permission to see the relevant document IDs */
  'confirm-delete-dialog.other-reference-count.title_many': undefined, // '{{count}} other references not shown'
  /** Shown if there are references to other documents but the user does not have the permission to see the relevant document IDs */
  'confirm-delete-dialog.other-reference-count.title_one': '1 outra referência não exibida',
  /** Shown if there are references to other documents but the user does not have the permission to see the relevant document IDs */
  'confirm-delete-dialog.other-reference-count.title_other':
    '{{count}} outras referências não exibidas',
  /** Text in the tooltip of this component if hovering over the info icon */
  'confirm-delete-dialog.other-reference-count.tooltip':
    'Não podemos exibir metadados para essas referências devido a um token de acesso ausente para os datasets relacionados.',
  /** Appears when unable to render a document preview in the referring document list */
  'confirm-delete-dialog.preview-item.preview-unavailable.subtitle': 'ID: {{documentId}}',
  /** Appears when unable to render a document preview in the referring document list */
  'confirm-delete-dialog.preview-item.preview-unavailable.title': 'Pré-visualização indisponível',
  /** Warns the user of affects to other documents if the action is confirmed (delete) */
  'confirm-delete-dialog.referential-integrity-disclaimer.text_delete':
    'Se você excluir este documento, os documentos que se referem a ele não poderão mais acessá-lo.',
  /** Warns the user of affects to other documents if the action is confirmed (unpublish) */
  'confirm-delete-dialog.referential-integrity-disclaimer.text_unpublish':
    'Se você despublicar este documento, os documentos que se referem a ele não poderão mais acessá-lo.',
  /** Tells the user the count of how many other referring documents there are before listing them. (plural) */
  'confirm-delete-dialog.referring-document-count.text_many': undefined, // '{{count}} documents refer to “<DocumentTitle/>”'
  /** Tells the user the count of how many other referring documents there are before listing them. (singular) */
  'confirm-delete-dialog.referring-document-count.text_one':
    '1 documento refere-se a “<DocumentTitle/>”',
  /** Tells the user the count of how many other referring documents there are before listing them. (plural) */
  'confirm-delete-dialog.referring-document-count.text_other':
    '{{count}} documentos referem-se a “<DocumentTitle/>”',
  /** Describes the list of documents that refer to the one trying to be deleted (delete) */
  'confirm-delete-dialog.referring-documents-descriptor.text_delete':
    'Você pode não conseguir excluir “<DocumentTitle/>” porque os seguintes documentos referem-se a ele:',
  /** Describes the list of documents that refer to the one trying to be deleted (unpublish) */
  'confirm-delete-dialog.referring-documents-descriptor.text_unpublish':
    'Você pode não conseguir despublicar “<DocumentTitle/>” porque os seguintes documentos referem-se a ele:',

  /** The text for the cancel button in the confirm dialog used in document action shortcuts if none is provided */
  'confirm-dialog.cancel-button.fallback-text': 'Cancelar',
  /** The text for the confirm button in the confirm dialog used in document action shortcuts if none is provided */
  'confirm-dialog.confirm-button.fallback-text': 'Confirmar',

  /** For the default structure definition, the title for the "Content" pane */
  'default-definition.content-title': 'Conteúdo',

  /** The text shown if there was an error while getting the document's title via a preview value */
  'doc-title.error.text': 'Erro: {{errorMessage}}',
  /** The text shown if the preview value for a document is non-existent or empty */
  'doc-title.fallback.text': 'Sem título',
  /** The text shown if a document's title via a preview value cannot be determined due to an unknown schema type */
  'doc-title.unknown-schema-type.text': 'Tipo de esquema desconhecido: {{schemaType}}',

  /** Accessibility label for the close button of the "Inspect" inspector */
  'document-inspector.close-button.aria-label': 'Fechar inspetor',
  /** Tooltip text shown for the close button of the document inspector */
  'document-inspector.close-button.tooltip': 'Fechar',
  /** Accessibility label and tooltip of the button on the top line of the "Inspect" inspector, which copies the whole document */
  'document-inspector.copy-document-button.label': 'Copiar documento',
  /** Accessibility label and tooltip of the button of a line in the "Inspect" inspector, right after it copied the line's value */
  'document-inspector.copy-value-button.copied': 'Copiado',
  /** Accessibility label and tooltip of the button that copies the value of a line in the "Inspect" inspector */
  'document-inspector.copy-value-button.label': 'Copiar valor',
  /** Title of the toast shown when the "Inspect" inspector could not copy a line's value */
  'document-inspector.copy-value-toast.title-failed': 'Falha ao copiar o valor',
  /**
   * The title shown in the dialog header, when inspecting a valid document
   * @deprecated no longer in use
   */
  'document-inspector.dialog.title': 'Inspecionando <DocumentTitle/>',
  /**
   * The title shown in the dialog header, when the document being inspected is not created yet/has no value
   * @deprecated no longer in use
   */
  'document-inspector.dialog.title-no-value': 'Sem valor',
  /** Accessibility label for the close button shown when an inspector panel failed to render */
  'document-inspector.error.close-button.aria-label': 'Fechar painel',
  /** Text explaining that the inspector panel failed to render */
  'document-inspector.error.description': 'Ocorreu um erro ao renderizar este painel.',
  /** Label for the button that attempts to render the inspector panel again */
  'document-inspector.error.retry-button.text': 'Tentar novamente',
  /** The title shown in the inspector panel header when the panel failed to render */
  'document-inspector.error.title': 'Algo deu errado',
  /** Title of the "Inspect" inspector, shown in its header and in the menu item that opens it */
  'document-inspector.menu-item.title': 'Inspecionar',
  /** the placeholder text for the search input of the "Inspect" inspector */
  'document-inspector.search.placeholder': 'Pesquisar',
  /** The "parsed" view mode, meaning the JSON is searchable, collapsible etc */
  'document-inspector.view-mode.parsed': 'Analisado',
  /** The "raw" view mode, meaning the JSON is presented syntax-highlighted, but with no other features - optimal for copying */
  'document-inspector.view-mode.raw-json': 'JSON Bruto',

  /** Placeholder of the filter input in the variants and releases menus of the document header */
  'document-panel-navigation.filter-placeholder': 'Buscar',
  /** Label of the releases menu trigger in the document header when no release is selected */
  'document-panel-navigation.releases.button.text': 'Releases',
  /** Placeholder of the search field in the releases menu of the document header */
  'document-panel-navigation.releases.filter-placeholder': 'Pesquisar releases…',
  /** A scheduled release in the releases menu of the document header: its title and publish date */
  'document-panel-navigation.releases.item.title-with-date': '{{title}} · {{date}}',
  /** Section header listing the releases the document can be added to, when it is in none yet */
  'document-panel-navigation.releases.section.add-to': 'Adicionar este documento a',
  /** Section header listing the releases the document can be added to, below the ones it is already in */
  'document-panel-navigation.releases.section.add-to-more': 'Adicionar a mais releases',
  /**
   * Section header listing the releases the document has a version in
   * @deprecated no longer in use
   */
  'document-panel-navigation.releases.section.in-releases_many': undefined, // 'In {{count}} releases'
  /**
   * Section header listing the releases the document has a version in
   * @deprecated no longer in use
   */
  'document-panel-navigation.releases.section.in-releases_one': 'Em {{count}} release',
  /**
   * Section header listing the releases the document has a version in
   * @deprecated no longer in use
   */
  'document-panel-navigation.releases.section.in-releases_other': 'Em {{count}} releases',
  /**
   * Tooltip on the "In 0 releases" section header of the releases menu in the document header
   * @deprecated no longer in use
   */
  'document-panel-navigation.releases.section.no-releases-tooltip':
    'Este documento ainda não está em nenhum release. Escolha um abaixo para adicioná-lo.',
  /**
   * Section header listing the releases the document has no version in
   * @deprecated no longer in use
   */
  'document-panel-navigation.releases.section.other': 'Outros releases',
  /** Section header listing the releases the document has a version in, with how many */
  'document-panel-navigation.releases.section.with-document': undefined, // 'Releases with this document ({{count}})'
  /** Label of the scheduled drafts menu trigger in the document header when none is open */
  'document-panel-navigation.scheduled-drafts.button.text': 'Rascunhos agendados',
  /** Placeholder of the search field in the scheduled drafts menu of the document header */
  'document-panel-navigation.scheduled-drafts.filter-placeholder': 'Pesquisar rascunhos agendados…',
  /** Section header listing the dates the scheduled drafts of the document go out */
  'document-panel-navigation.scheduled-drafts.section.scheduled-for': 'Agendado para',
  /** Label of the variants menu trigger in the document header when no variant is selected */
  'document-panel-navigation.variants.button.text': 'Variantes',
  /** Placeholder of the search field in the variants menu of the document header */
  'document-panel-navigation.variants.filter-placeholder': 'Pesquisar definições de variantes…',
  /**
   * Section header listing the variants the document has versions in
   * @deprecated no longer in use
   */
  'document-panel-navigation.variants.section.has-variants_many': undefined, // 'Has {{count}} variants'
  /**
   * Section header listing the variants the document has versions in
   * @deprecated no longer in use
   */
  'document-panel-navigation.variants.section.has-variants_one': 'Tem {{count}} variante',
  /**
   * Section header listing the variants the document has versions in
   * @deprecated no longer in use
   */
  'document-panel-navigation.variants.section.has-variants_other': 'Tem {{count}} variantes',
  /**
   * Tooltip on the "Has no variants" section header of the variants menu in the document header
   * @deprecated no longer in use
   */
  'document-panel-navigation.variants.section.no-variants-tooltip':
    'Este documento ainda não tem nenhuma variante. Escolha uma abaixo para criar uma variante',
  /** Section header listing the variants the document has versions in, with how many */
  'document-panel-navigation.variants.section.of-document': undefined, // 'Variants of this document ({{count}})'
  /** Section header listing the variants the document has no version in */
  'document-panel-navigation.variants.section.other': 'Outras variantes',
  /** Tooltip on the version count of a variants menu item. `{{bundles}}` lists the bundle titles */
  'document-panel-navigation.variants.versions-tooltip_many': undefined, // '{{count}} versions: {{bundles}}'
  /** Tooltip on the version count of a variants menu item. `{{bundles}}` lists the bundle titles */
  'document-panel-navigation.variants.versions-tooltip_one': '{{count}} versão: {{bundles}}',
  /** Tooltip on the version count of a variants menu item. `{{bundles}}` lists the bundle titles */
  'document-panel-navigation.variants.versions-tooltip_other': '{{count}} versões: {{bundles}}',

  /** The text for when a form is hidden */
  'document-view.form-view.form-hidden': 'Este formulário está oculto',
  /** Fallback title shown when a form title is not provided */
  'document-view.form-view.form-title-fallback': 'Sem título',
  /** The text for when the form view is loading a document */
  'document-view.form-view.loading': 'Carregando documento…',
  /** The description of the sync lock toast on the form view */
  'document-view.form-view.sync-lock-toast.description':
    'Aguarde enquanto o documento está sendo sincronizado. Isso geralmente acontece logo após o documento ter sido publicado, e não deve levar mais do que alguns segundos',
  /** The title of the sync lock toast on the form view */
  'document-view.form-view.sync-lock-toast.title': 'Sincronizando documento…',
  /** Description of the toast shown when recent edits haven't synced for a while (still retrying) */
  'document-view.form-view.sync-pending.description':
    'Continuaremos tentando. Suas alterações estão salvas no seu navegador enquanto isso.',
  /** Title of the toast shown when recent edits haven't synced for a while (still retrying) */
  'document-view.form-view.sync-pending.title': 'Suas alterações não estão sendo salvas',
  /** Description of the toast shown when the connection is back and buffered edits are being submitted */
  'document-view.form-view.sync-recovering.description':
    'A edição será retomada assim que suas alterações forem salvas.',
  /** Title of the toast shown when the connection is back and buffered edits are being submitted */
  'document-view.form-view.sync-recovering.title': 'Salvando suas alterações…',
  /** Description of the toast shown when edits have been unsynced long enough that editing is locked */
  'document-view.form-view.sync-stalled.description':
    'A edição está pausada até que as alterações sejam salvas. Suas alterações estão guardadas no seu navegador, então mantenha esta aba aberta enquanto continuamos tentando.',
  /** Title of the toast shown when edits have been unsynced long enough that editing is locked */
  'document-view.form-view.sync-stalled.title': 'Suas alterações ainda não estão sendo salvas',

  /** The description for the document favorite action */
  'document.favorites.add-to-favorites': 'Adicionar aos favoritos',
  /** The description for the document unfavorite action */
  'document.favorites.remove-from-favorites': 'Remover dos favoritos',
  /** Details about a singleton document */
  'document.singleton.details': 'Este é um documento singleton com o id "{{documentGroupId}}"',
  /** The label describing singleton documents */
  'document.singleton.label': 'Singleton',

  /** The description for the events inspector when we can't load the document so we default to compare with published */
  'events.compare-with-published.description':
    'Não conseguimos carregar as alterações para este documento, provavelmente devido à política de retenção de histórico do seu plano, isso mostra como a versão <strong>{{version}}</strong> se compara à versão <strong>publicada</strong>.',
  /** The title for the events inspector when we can't load the document so we default to compare with published */
  'events.compare-with-published.title': 'Comparando com a publicada',
  /**The title for the menu items that will be shown when expanding a publish release event to inspect the document */
  'events.inspect.release': 'Inspecionar documento <VersionBadge>{{releaseTitle}}</VersionBadge>',
  /**The title for the menu items that will be shown when expanding a publish draft event to inspect the draft document*/
  'events.open.draft': 'Abrir documento <VersionBadge>rascunho</VersionBadge>',
  /**The title for the menu items that will be shown when expanding a publish release event to inspect the release*/
  'events.open.release': 'Abrir lançamento <VersionBadge>{{releaseTitle}}</VersionBadge>',

  /** The text for the add reference item in the incoming references input */
  'incoming-references-input.add-reference-item': 'Adicionar item',
  /** The aria-label for the incoming references list */
  'incoming-references-input.list-label': 'Referências recebidas do tipo {{type}}',
  /** The text for the no items in the incoming references input */
  'incoming-references-input.no-items': 'Nenhum item',
  /** The text for the reference from in the incoming references input */
  'incoming-references-input.reference-from': 'Referência de {{type}}',
  /** The text for the schema type not found in the incoming references input */
  'incoming-references-input.schema-type-not-found': 'Tipo de esquema {{type}} não encontrado',
  /** The text for the type to search in the incoming references input */
  'incoming-references-input.type-to-search': 'Digite para buscar',
  /** The text for the loading state in the incoming references input */
  'incoming-references-input.types-loading': 'Carregando documentos...',
  /** The text for the loading state in the incoming references input */
  'incoming-references-input.types-loading-cross-dataset':
    'Carregando documentos entre datasets...',
  /** The text for the no references defined in the incoming references input */
  'incoming-references-input.types-not-defined':
    'Nenhuma referência recebida definida para este tipo, consulte a documentação para mais informações.',

  /** The text shown if there are no incoming references in the inspector */
  'incoming-references-pane.no-references': 'Nenhuma referência de entrada encontrada.',
  /** The text shown if there are no incoming references for a type */
  'incoming-references-pane.no-references-found': 'Nenhuma referência deste tipo encontrada.',
  /** The text shown if there is no schema type found for a document in the incoming references pane */
  'incoming-references-pane.schema-type-not-found': 'Tipo de esquema {{type}} não encontrado',

  /** The loading messaging for when the tooltip is still loading permission info */
  'insufficient-permissions-message-tooltip.loading-text': 'Carregando…',

  /** --- Menu items --- */
  /** The menu item group title to use for the Action menu items */
  'menu-item-groups.actions-group': 'Ações',
  /** The menu item group title to use for the Layout menu items */
  'menu-item-groups.layout-group': 'Layout',
  /** The menu item group title to use for the Sort menu items */
  'menu-item-groups.sorting-group': 'Ordenar',

  /** The menu item title to use the compact view */
  'menu-items.layout.compact-view': 'Visualização compacta',
  /** The menu item title to use the detailed view */
  'menu-items.layout.detailed-view': 'Visualização detalhada',
  /** The menu item title that restores the structure-configured default layout */
  'menu-items.layout.restore-default': 'Visualização padrão',
  /** Tooltip shown when the restore-default layout item is disabled (default already in use) */
  'menu-items.layout.restore-default.disabled-reason': 'Já está usando a visualização padrão',
  /** The menu item title to Sort by Created */
  'menu-items.sort-by.created': 'Ordenar por Data de Criação',
  /** The menu item title to Sort by Last Edited */
  'menu-items.sort-by.last-edited': 'Ordenar por Última Edição',
  /** The menu item title that restores the structure-configured default sort order */
  'menu-items.sort-by.restore-default': 'Ordenação padrão',
  /** Tooltip shown when the restore-default sort item is disabled (default already in use) */
  'menu-items.sort-by.restore-default.disabled-reason': 'Já está usando a ordenação padrão',

  /** The link text of the no document type screen that appears directly below the subtitle */
  'no-document-types-screen.link-text': 'Aprenda como adicionar um tipo de documento →',
  /** The subtitle of the no document type screen that appears directly below the title */
  'no-document-types-screen.subtitle':
    'Por favor, defina pelo menos um tipo de documento em seu esquema.',
  /** The title of the no document type screen */
  'no-document-types-screen.title': 'Nenhum tipo de documento',

  /** Text shown on back button visible on smaller breakpoints */
  'pane-header.back-button.text': 'Voltar',
  /** tooltip text (via `title` attribute) for the menu button */
  'pane-header.context-menu-button.tooltip': 'Mostrar menu',
  /** Appears in a document list pane header if there are more than one option for create. This is the label for that menu */
  'pane-header.create-menu.label': 'Criar',
  /** Tooltip displayed on the create new button in document lists */
  'pane-header.create-new-button.tooltip': 'Criar novo documento',
  /** The `aria-label` for the disabled button in the pane header if create permissions are granted */
  'pane-header.disabled-created-button.aria-label': 'Permissões insuficientes',

  /** The text shown in the tooltip of pane item previews of documents if there are unpublished edits */
  'pane-item.draft-status.has-draft.tooltip': 'Editado <RelativeTime/>',
  /** The text shown in the tooltip of pane item previews of documents if there are no unpublished edits */
  'pane-item.draft-status.no-draft.tooltip': 'Sem edições não publicadas',
  /** The subtitle tor pane item previews if there isn't a matching schema type found */
  'pane-item.missing-schema-type.subtitle': 'Documento: <Code>{{documentId}}</Code>',
  /** The title tor pane item previews if there isn't a matching schema type found */
  'pane-item.missing-schema-type.title':
    'Nenhum esquema encontrado para o tipo <Code>{{documentType}}</Code>',
  /** The text shown in the tooltip of pane item previews of documents if there are unpublished edits */
  'pane-item.published-status.has-published.tooltip': 'Publicado <RelativeTime/>',
  /** The text shown in the tooltip of pane item previews of documents if there are no unpublished edits */
  'pane-item.published-status.no-published.tooltip': 'Sem publicações',

  /** The text used in the document header title if there is an error */
  'panes.document-header-title.error.text': 'Erro: {{error}}',
  /** The text used in the document header title if creating a new item */
  'panes.document-header-title.new.text': 'Novo {{schemaType}}',
  /** The text used in the document header title if no other title can be determined */
  'panes.document-header-title.untitled.text': 'Sem título',
  /** The help text saying that we have given up on automatic retry */
  'panes.document-list-pane.error.max-retries-attempted': undefined, // 'Not automatically retrying after {{count}} unsuccessful attempts.'
  /** The help text saying that we'll retry fetching the document list */
  'panes.document-list-pane.error.retrying': 'Tentando novamente…',
  /** The error text on the document list pane */
  'panes.document-list-pane.error.text': 'Erro: <Code>{{error}}</Code>',
  /** The error text on the document list pane */
  'panes.document-list-pane.error.text.dev': 'Erro: <Code>{{error}}</Code>',
  /** The error text on the document list pane if the browser appears to be offlline */
  'panes.document-list-pane.error.text.offline': 'A conexão com a Internet parece estar offline.',
  /** The error title on the document list pane */
  'panes.document-list-pane.error.title': 'Não foi possível buscar os itens da lista',
  'panes.document-list-pane.error.will-retry-automatically_many': undefined, // 'Retrying… (#{{count}}).'
  /** The help text saying that we'll retry fetching the document list */
  'panes.document-list-pane.error.will-retry-automatically_one': 'Tentando novamente…',
  'panes.document-list-pane.error.will-retry-automatically_other':
    'Tentando novamente… (#{{count}}).',
  /** The text of the document list pane if more than a maximum number of documents are returned */
  'panes.document-list-pane.max-items.text': 'Exibindo no máximo {{limit}} documentos',
  /** The text of the document list pane if no documents are found for a specified type */
  'panes.document-list-pane.no-documents-of-type.text': 'Nenhum documento deste tipo',
  /** The text of the document list pane if no documents are found */
  'panes.document-list-pane.no-documents.text': 'Nenhum resultado encontrado',
  /** The text of the document list pane if no documents are found matching specified criteria */
  'panes.document-list-pane.no-matching-documents.text': 'Nenhum documento correspondente',
  /** The search input for the search input on the document list pane */
  'panes.document-list-pane.reconnecting': 'Tentando conectar…',
  /** The aria-label for the search input on the document list pane */
  'panes.document-list-pane.search-input.aria-label': 'Pesquisar lista',
  /** The search input for the search input on the document list pane */
  'panes.document-list-pane.search-input.placeholder': 'Pesquisar lista',
  /** The aria-label for the sort-order control shown beneath the document list search input */
  'panes.document-list-pane.search-ordering.aria-label':
    'Alterar ordenação dos resultados de pesquisa',
  /** The label for the sort-order control beneath the search input, summarising the applied ordering (e.g. "Sorted by relevance") */
  'panes.document-list-pane.search-ordering.label': 'Ordenado por {{order}}',
  /** The label for the relevance (best match) option in the document list search sort-order control */
  'panes.document-list-pane.search-ordering.relevance': 'Relevância',
  /** The sort-order control summary shown when results are ranked by relevance */
  'panes.document-list-pane.search-ordering.summary-relevance': 'Ordenado por relevância',
  /** The tooltip text shown when a sort menu item references fields not present in the current schema */
  'panes.document-list-pane.sort-order.disabled-reason':
    'Esta opção de ordenação usa campos que não fazem parte deste tipo de documento',
  /** The summary title when displaying an error for a document operation result */
  'panes.document-operation-results.error.summary.title': 'Detalhes',
  /** The text when a generic operation failed (fallback, generally not shown)  */
  'panes.document-operation-results.operation-error': 'Ocorreu um erro durante {{context}}',
  /** The text when a delete operation failed  */
  'panes.document-operation-results.operation-error_delete':
    'Ocorreu um erro ao tentar excluir este documento. Isso geralmente significa que há outros documentos que se referem a ele.',
  /** The text when an unpublish operation failed  */
  'panes.document-operation-results.operation-error_unpublish':
    'Ocorreu um erro ao tentar retirar a publicação deste documento. Isso geralmente significa que há outros documentos que se referem a ele.',
  /** The text when a generic operation succeeded (fallback, generally not shown)  */
  'panes.document-operation-results.operation-success':
    'Realizado com sucesso {{context}} no documento',
  /** The text when copy document ID operation succeeded */
  'panes.document-operation-results.operation-success_copy-id':
    'ID do documento copiado para a área de transferência',
  /** The text when copy URL operation succeeded  */
  'panes.document-operation-results.operation-success_copy-url':
    'URL do Documento copiada para a área de transferência',
  /**  */
  'panes.document-operation-results.operation-success_createVersion':
    '<Strong>{{title}}</Strong> foi adicionado ao lançamento',
  /** The text when a delete operation succeeded  */
  'panes.document-operation-results.operation-success_delete':
    'O documento foi excluído com sucesso',
  /** The text when a discard changes operation succeeded  */
  'panes.document-operation-results.operation-success_discardChanges':
    'Todas as alterações desde a última publicação foram descartadas. O rascunho descartado ainda pode ser recuperado do histórico',
  /** The text when a duplicate operation succeeded  */
  'panes.document-operation-results.operation-success_duplicate':
    'O documento foi duplicado com sucesso',
  /** The text when a publish operation succeeded  */
  'panes.document-operation-results.operation-success_publish': 'O documento foi publicado',
  /** The text when a publish operation succeeded in an anonymous version */
  'panes.document-operation-results.operation-success_publishVersion': 'A versão foi publicada',
  /** The text when a restore operation succeeded  */
  'panes.document-operation-results.operation-success_restore':
    '<Strong>{{title}}</Strong> foi restaurado',
  /** The text when an unpublish operation succeeded  */
  'panes.document-operation-results.operation-success_unpublish':
    'A publicação do documento foi retirada. Um rascunho foi criado a partir da última versão publicada.',
  /** The text when an unpublish operation succeeded for a document in a release */
  'panes.document-operation-results.operation-success_unpublishVersion':
    'A versão será despublicada quando a release for publicada',
  /** The document title shown when document title is "undefined" in operation message */
  'panes.document-operation-results.operation-undefined-title': 'Sem título',
  /** The loading message for the document not found pane */
  'panes.document-pane.document-not-found.loading': 'Carregando documento…',
  /** The text of the document not found pane if the schema is known */
  'panes.document-pane.document-not-found.text':
    'O tipo de documento não está definido, e um documento com o identificador <Code>{{id}}</Code> não pôde ser encontrado.',
  /** The title of the document not found pane if the schema is known */
  'panes.document-pane.document-not-found.title': 'O documento não foi encontrado',
  /** The text of the document not found pane if the schema is not found */
  'panes.document-pane.document-unknown-type.text':
    'Este documento tem o tipo de esquema <Code>{{documentType}}</Code>, que não está definido como um tipo no esquema do estúdio de conteúdo local.',
  /** The title of the document not found pane if the schema is not found or unknown */
  'panes.document-pane.document-unknown-type.title':
    'Tipo de documento desconhecido: <Code>{{documentType}}</Code>',
  /** The title of the document not found pane if the schema is unknown */
  'panes.document-pane.document-unknown-type.without-schema.text':
    'Este documento não existe, e nenhum tipo de esquema foi especificado para ele.',
  /** The loading message shown while the document targeted by the selected variant is resolving */
  'panes.document-pane.variant-target.loading': 'Carregando documento…',
  /** Default message shown while resolving the structure definition for an asynchronous node */
  'panes.resolving.default-message': 'Carregando…',
  /** Message shown in place of the structure while a document opened from a link is being found in it */
  'panes.resolving.finding-document-message': 'Localizando o documento na estrutura…',
  /** Message shown while resolving the structure definition for an asynchronous node and it is taking a while (more than 5s) */
  'panes.resolving.slow-resolve-message': 'Ainda carregando…',
  /** The text to display when type is missing */
  'panes.unknown-pane-type.missing-type.text':
    'O item de estrutura está faltando a propriedade <Code>type</Code> necessária.',
  /** The title of the unknown pane */
  'panes.unknown-pane-type.title': 'Tipo de painel desconhecido',
  /** The text to display when type is unknown */
  'panes.unknown-pane-type.unknown-type.text':
    'Item de estrutura do tipo <Code>{{type}}</Code> não é uma entidade conhecida.',

  /** The text for the "Open preview" action for a document */
  'production-preview.menu-item.title': 'Abrir pré-visualização',

  /** The text for the confirm button in the request permission dialog used in the permissions banner */
  'request-permission-dialog.confirm-button.text': 'Enviar pedido',
  /** The description text for the request permission dialog used in the permissions banner */
  'request-permission-dialog.description.text':
    'Seu pedido será enviado para o(s) administrador(es) do projeto. Se desejar, você também pode incluir uma nota',
  /** The header/title for the request permission dialog used in the permissions banner */
  'request-permission-dialog.header.text': 'Solicitar acesso para edição',
  /** The text describing the note input for the request permission dialog used in the permissions banner */
  'request-permission-dialog.note-input.description.text':
    'Se desejar, você pode adicionar uma nota',
  /** The placeholder for the note input in the request permission dialog used in the permissions banner */
  'request-permission-dialog.note-input.placeholder.text': 'Adicionar nota...',
  /** The error/warning text in the request permission dialog when the user's request has been declined */
  'request-permission-dialog.warning.denied.text':
    'Seu pedido de acesso a este projeto foi recusado.',
  /** The error/warning text in the request permission dialog when the user's request has been denied due to too many outstanding requests */
  'request-permission-dialog.warning.limit-reached.text':
    'Você atingiu o limite de pedidos de função em todos os projetos. Por favor, aguarde antes de enviar mais pedidos ou entre em contato com um administrador para obter ajuda.',

  /** Label for button when status is saved */
  'status-bar.document-status-pulse.status.saved.text': 'Salvo',
  /** Label for button when status is syncing */
  'status-bar.document-status-pulse.status.syncing.text': 'Salvando...',
  /** Accessibility label indicating when the document was last published, in relative time, eg "3 weeks ago" */
  'status-bar.publish-status-button.last-published-time.aria-label':
    'Última publicação {{relativeTime}}',
  /** Text for tooltip showing explanation of timestamp/relative time, eg "Last published <RelativeTime/>" */
  'status-bar.publish-status-button.last-published-time.tooltip':
    'Última publicação <RelativeTime/>',
  /** Accessibility label indicating when the document was last updated, in relative time, eg "2 hours ago" */
  'status-bar.publish-status-button.last-updated-time.aria-label':
    'Última atualização {{relativeTime}}',
  /** Text for tooltip showing explanation of timestamp/relative time, eg "Last updated <RelativeTime/>" */
  'status-bar.publish-status-button.last-updated-time.tooltip':
    'Última atualização <RelativeTime/>',
  /** Aria label for the button */
  'status-bar.review-changes-button.aria-label': 'Revisar alterações',
  /** Label for button when status is saved */
  'status-bar.review-changes-button.status.saved.text': 'Salvo!',
  /** Label for button when status is syncing */
  'status-bar.review-changes-button.status.syncing.text': 'Salvando...',
  /** Text for the secondary text for tooltip for the button */
  'status-bar.review-changes-button.tooltip.changes-saved': 'Alterações salvas',
  /** Primary text for tooltip for the button */
  'status-bar.review-changes-button.tooltip.text': 'Revisar alterações',

  /** The text that appears in side the documentation link */
  'structure-error.docs-link.text': 'Ver documentação',
  /** Labels the error message or error stack of the structure error screen */
  'structure-error.error.label': 'Erro',
  /** The header that appears at the top of the error screen */
  'structure-error.header.text': 'Encontrado um erro ao ler a estrutura',
  /** The text in the reload button to retry rendering the structure */
  'structure-error.reload-button.text': 'Recarregar',
  /** Labels the structure path of the structure error screen */
  'structure-error.structure-path.label': 'Caminho da estrutura',

  /** The aria label for the menu button in the timeline item */
  'timeline-item.menu-button.aria-label': 'Abrir menu de ação',
  /** The text for the tooltip in menu button the timeline item */
  'timeline-item.menu-button.tooltip': 'Ações',
  /** The text for the collapse action in the timeline item menu */
  'timeline-item.menu.action-collapse': 'Colapsar',
  /** The text for the expand action in the timeline item menu */
  'timeline-item.menu.action-expand': 'Expandir',
  /** The text for the published event menu tooltip when the release is not found */
  'timeline-item.not-found-release.tooltip': 'Lançamento com id "{{releaseId}}" não encontrado',

  /** The text for the "Inline changes" action, which is used to toggle the visibility of content diffs inside inputs */
  'toggle-inline-changes.menu-item.title': 'Alterações em linha',
})
