import {removeUndefinedLocaleResources} from 'sanity'

export default removeUndefinedLocaleResources({
  /** "Configuration issue" header */
  'about-dialog.configuration-issue.header': 'Problema de configuração detectado',
  /** Message shown if sanity.cli.ts is missing deployment.appId */
  'about-dialog.configuration-issue.missing-appid':
    'Atualizações automáticas estão habilitadas, mas nenhum <code>deployment.appId</code> configurado em <code>sanity.cli.ts</code>. Este Studio está atualizando contra o canal <strong>latest</strong>.',
  /** "View documentation" link for auto-updating studios */
  'about-dialog.configuration-issue.missing-appid.view-documentation': 'Ver documentação',
  /** "Disabled" status for auto-updates in About-dialog */
  'about-dialog.version-info.auto-updates.disabled': 'Desativado',
  /** "Enabled" status for auto-updates in About-dialog */
  'about-dialog.version-info.auto-updates.enabled': 'Ativado',
  /** @deprecated "Auto Updates" status header in About-dialog */
  'about-dialog.version-info.auto-updates.header': 'Atualizações Automáticas',
  /** "How to enable" next to Disabled state for Auto updates in version info dialog */
  'about-dialog.version-info.auto-updates.how-to-enable': 'Como ativar',
  /** "Manage version" link text */
  'about-dialog.version-info.auto-updates.manage-version': 'Gerenciar versão',
  /** Text displayed on the "Copy to clipboard"-button after clicked */
  'about-dialog.version-info.copy-to-clipboard-button.copied-text':
    'Copiado para a Área de Transferência. Feliz colagem!',
  /** "Copy to Clipboard" button text for copying version details from About-dialog */
  'about-dialog.version-info.copy-to-clipboard-button.text': 'Copiar para a Área de Transferência',
  /** "Current version" header in version info dialog  */
  'about-dialog.version-info.current-version.header': 'Versão atual',
  /** Deprecation warning in About-dialog: the running (or pinned) version is deprecated */
  'about-dialog.version-info.deprecated.current':
    'A v{{version}} foi descontinuada e não deve mais ser usada.',
  /** Deprecation warning in About-dialog: header */
  'about-dialog.version-info.deprecated.header': 'Versão descontinuada',
  /** Deprecation warning in About-dialog: what to do when the studio is auto-updating but pinned to the deprecated version */
  'about-dialog.version-info.deprecated.next-step.pinned':
    'Este Studio está fixado em uma versão descontinuada. Escolha uma versão diferente em Gerenciar versão.',
  /** Deprecation warning in About-dialog: what to do when the studio is not auto-updating */
  'about-dialog.version-info.deprecated.next-step.upgrade':
    'Atualize o pacote sanity para uma versão mais recente e faça o redeploy do Studio.',
  /** Deprecation warning in About-dialog: link to the upgrade guide for studios that are not auto-updating */
  'about-dialog.version-info.deprecated.next-step.upgrade.learn-how': 'Saiba como atualizar',
  /** Deprecation warning in About-dialog: the reason given when the version was deprecated */
  'about-dialog.version-info.deprecated.reason': 'Motivo: {{reason}}',
  /** @deprecated "How to upgrade" link text */
  'about-dialog.version-info.how-to-upgrade': 'Atualizar agora',
  /** "Latest version" header in version info dialog */
  'about-dialog.version-info.latest-version.header': 'Última versão',
  /** Info text when auto updates is enabled and a new version is available */
  'about-dialog.version-info.new-auto-update-version-available': 'Nova versão disponível',
  /** "New version" header in version info dialog - Note that this is not necessary a *higher* version compared to current:
   *  It's a new version configured for auto updates which in some cases could even be a version below current  */
  'about-dialog.version-info.new-version.text': 'Nova versão',
  /** "Reload"-button when auto updates is enabled and a new version is available */
  'about-dialog.version-info.reload': 'Recarregar',
  /** "Reload to update"-tooltip when auto updates is enabled and a new version is available */
  'about-dialog.version-info.reload-to-update': 'Recarregue o Studio para atualizar',
  /** "Deprecated" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.deprecated': 'Descontinuada',
  /** "Development" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.development': 'Desenvolvimento',
  /** "New version available" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.new-version-available': 'Nova versão disponível',
  /** "Prerelease" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.prerelease': 'Pré-lançamento',
  /** "Up to date" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.up-to-date': 'Atualizado',
  /** @deprecated "Up to date" status in About-dialog */
  'about-dialog.version-info.up-to-date': 'Atualizado',
  /** "Upgrade"-button text */
  'about-dialog.version-info.update-button.text': 'Atualizar',
  /** "Upgrade"-button tooltip text */
  'about-dialog.version-info.update-button.tooltip': 'Saiba como atualizar o Sanity Studio',
  /** "User agent" header in About-dialog */
  'about-dialog.version-info.user-agent.header': 'Agente do usuário',
  /** "View on GitHub" link from version info dialog */
  'about-dialog.version-info.view-on-github': 'Ver no GitHub',

  /** The text used in the tooltip shown in the dialog close button */
  'announcement.dialog.close': 'Fechar',
  /** Aria label to be used in the dialog close button */
  'announcement.dialog.close-label': 'Fechar diálogo',
  /**Text to be used in the tooltip in the button in the studio announcement card */
  'announcement.floating-button.dismiss': 'Fechar',
  /**Aria label to be used in the floating button in the studio announcement card, to dismiss the card */
  'announcement.floating-button.dismiss-label': 'Dispensar anúncios',
  /**Aria label to be used in the floating button in the studio announcement card */
  'announcement.floating-button.open-label': 'Abrir anúncios',

  /** Menu item for deleting the asset */
  'asset-source.asset-list.menu.delete': 'Excluir',
  /** Menu item for showing where a particular asset is used */
  'asset-source.asset-list.menu.show-usage': 'Mostrar uso',
  /** Header in usage dialog for file assets */
  'asset-source.asset-usage-dialog.header_file': 'Documentos usando arquivo',
  /** Header in usage dialog for image assets */
  'asset-source.asset-usage-dialog.header_image': 'Documentos usando imagem',
  /** Text shown in usage dialog when loading documents using the selected asset */
  'asset-source.asset-usage-dialog.loading': 'Carregando…',
  /** Browse button text */
  'asset-source.browse-button.text': 'Selecionar',
  /** Text for cancel action in delete-asset dialog */
  'asset-source.delete-dialog.action.cancel': 'Cancelar',
  /** Text for "confirm delete" action in delete-asset dialog */
  'asset-source.delete-dialog.action.delete': 'Excluir',
  /** Dialog header for delete-asset dialog when deleting a file */
  'asset-source.delete-dialog.header_file': 'Excluir arquivo',
  /** Dialog header for delete-asset dialog when deleting an image */
  'asset-source.delete-dialog.header_image': 'Excluir imagem',
  /** Text shown in delete dialog when loading documents using the selected asset */
  'asset-source.delete-dialog.loading': 'Carregando…',
  /** Message confirming to delete *named* file */
  'asset-source.delete-dialog.usage-list.confirm-delete-file_named':
    'Você está prestes a excluir o arquivo <strong>{{filename}}}</strong> e seus metadados. Tem certeza?',
  /** Message confirming to delete *unnamed* file */
  'asset-source.delete-dialog.usage-list.confirm-delete-file_unnamed':
    'Você está prestes a excluir o arquivo e seus metadados. Tem certeza?',
  /** Message confirming to delete *named* image */
  'asset-source.delete-dialog.usage-list.confirm-delete-image_named':
    'Você está prestes a excluir a imagem <strong>{{filename}}</strong> e seus metadados. Tem certeza?',
  /** Message confirming to delete *unnamed* image */
  'asset-source.delete-dialog.usage-list.confirm-delete-image_unnamed':
    'Você está prestes a excluir a imagem e seus metadados. Tem certeza?',
  /** Alt text showing on image preview in delete asset dialog  */
  'asset-source.delete-dialog.usage-list.image-preview-alt': 'Pré-visualização da imagem',
  /** Warning message showing when *named* file can't be deleted because it is in use */
  'asset-source.delete-dialog.usage-list.warning-file-is-in-use_named':
    '{{filename}} não pode ser excluído porque está em uso. Para excluir este arquivo, você precisa remover todos os usos dele.',
  /** Warning message showing when *unnamed* file can't be deleted because it is in use */
  'asset-source.delete-dialog.usage-list.warning-file-is-in-use_unnamed':
    'Este arquivo não pode ser excluído porque está em uso. Para excluí-lo, você precisa remover todos os usos dele.',
  /** Warning message showing when *named* image can't be deleted because it is in use */
  'asset-source.delete-dialog.usage-list.warning-image-is-in-use_named':
    '{{filename}} não pode ser excluída porque está em uso. Para excluir esta imagem, você precisa remover todos os usos dela.',
  /** Warning message showing when *unnamed* image can't be deleted because it is in use */
  'asset-source.delete-dialog.usage-list.warning-image-is-in-use_unnamed':
    'Esta imagem não pode ser excluída porque está em uso. Para excluí-la, você precisa remover todos os usos dela.',
  /** Text shown when the list of assets only include a specific set of types */
  'asset-source.dialog.accept-message':
    'Mostrando apenas ativos dos tipos aceitos: <strong>{{acceptTypes}}</strong>',
  /** Select asset dialog cancel-button */
  'asset-source.dialog.button.cancel': 'Cancelar',
  /** Select asset dialog select-button */
  'asset-source.dialog.button.select': 'Selecionar',
  /** Fallback title of the select asset dialog for files, when the input provides none */
  'asset-source.dialog.default-title_file': 'Selecionar arquivo',
  /** Fallback title of the select asset dialog for images, when the input provides none */
  'asset-source.dialog.default-title_image': 'Selecionar imagem',
  /** Fallback title of the select asset dialog for videos, when the input provides none */
  'asset-source.dialog.default-title_video': 'Selecionar vídeo',
  /** Keys shared between both image asset source and file asset source */
  /** Insert asset error */
  'asset-source.dialog.insert-asset-error':
    'Erro ao inserir ativo. Veja o console para mais informações.',
  /** Toast title shown when the list of assets failed to load */
  'asset-source.dialog.load-error': 'Falha ao carregar assets',
  /** Select asset dialog load more items */
  'asset-source.dialog.load-more': 'Carregar mais',
  /** Text shown when selecting a file but there's no files to select from
   * @deprecated no longer in use
   */
  'asset-source.dialog.no-assets_file': 'Sem arquivos',
  /** Text shown when selecting an image but there's no images to select from
   * @deprecated no longer in use
   */
  'asset-source.dialog.no-assets_image': 'Sem imagens',
  'asset-source.file.asset-list.action.delete.disabled-cannot-delete-current-file':
    'Não é possível excluir o arquivo selecionado atualmente',
  'asset-source.file.asset-list.action.delete.text': 'Excluir',
  'asset-source.file.asset-list.action.delete.title': 'Excluir arquivo',
  'asset-source.file.asset-list.action.select-file.title': 'Selecione o arquivo {{filename}}',
  'asset-source.file.asset-list.action.show-usage.title': 'Mostrar utilização',
  'asset-source.file.asset-list.delete-failed': 'Arquivo não pôde ser excluído',
  'asset-source.file.asset-list.delete-successful': 'Arquivo foi excluído',
  'asset-source.file.asset-list.header.date-added': 'Data de adição',
  /** File asset source */
  'asset-source.file.asset-list.header.filename': 'Nome do arquivo',
  'asset-source.file.asset-list.header.size': 'Tamanho',
  'asset-source.file.asset-list.header.type': 'Tipo',
  /** Text displayed on button or menu invoking the file asset source */
  'asset-source.file.title': 'Arquivos carregados',
  'asset-source.image.asset-list.delete-failed': 'Imagem não pôde ser excluída',
  /** Image asset source */
  'asset-source.image.asset-list.delete-successful': 'Imagem foi excluída',
  /** Text displayed on button or menu invoking the image asset source */
  'asset-source.image.title': 'Imagens carregadas',
  'asset-source.usage-list.documents-using-file_named_many': undefined, // '{{count}} documents are using file <code>{{filename}}</code>'
  /** Built in asset source usage texts */
  'asset-source.usage-list.documents-using-file_named_one':
    'Um documento está usando o arquivo <code>{{filename}}</code>',
  'asset-source.usage-list.documents-using-file_named_other':
    '{{count}} documentos estão usando o arquivo <code>{{filename}}</code>',
  /** Text shown in usage dialog for a file asset when there are zero, one or more documents using the *named* file **/
  'asset-source.usage-list.documents-using-file_named_zero':
    'Nenhum documento está usando o arquivo <code>{{filename}}</code>',
  'asset-source.usage-list.documents-using-file_unnamed_many': undefined, // '{{count}} documents are using this file'
  'asset-source.usage-list.documents-using-file_unnamed_one':
    'Um documento está usando este arquivo',
  'asset-source.usage-list.documents-using-file_unnamed_other':
    '{{count}} documentos estão usando este arquivo',
  /** Text shown in usage dialog for a file asset when there are zero, one or more documents using the *unnamed* file **/
  'asset-source.usage-list.documents-using-file_unnamed_zero':
    'Nenhum documento está usando este arquivo',
  'asset-source.usage-list.documents-using-image_named_many': undefined, // '{{count}} documents are using image <code>{{filename}}</code>'
  'asset-source.usage-list.documents-using-image_named_one':
    'Um documento está usando a imagem <code>{{filename}}</code>',
  'asset-source.usage-list.documents-using-image_named_other':
    '{{count}} documentos estão usando a imagem <code>{{filename}}</code>',
  /** Text shown in usage dialog for an image asset when there are zero, one or more documents using the *named* image **/
  'asset-source.usage-list.documents-using-image_named_zero':
    'Nenhum documento está usando a imagem <code>{{filename}}</code>',
  'asset-source.usage-list.documents-using-image_unnamed_many': undefined, // '{{count}} documents are using this image'
  'asset-source.usage-list.documents-using-image_unnamed_one':
    'Um documento está usando esta imagem',
  'asset-source.usage-list.documents-using-image_unnamed_other':
    '{{count}} documentos estão usando esta imagem',
  /** Text shown in usage dialog for an image asset when there are zero, one or more documents using the *unnamed* image **/
  'asset-source.usage-list.documents-using-image_unnamed_zero':
    'Nenhum documento está usando esta imagem',

  /** Common (all) Asset Source texts. Note that all translation keys starting with 'asset-source.' is for the built in asset source. */
  'asset-sources.common.uploader.upload-failed.description':
    'Veja o console para mais informações.',
  'asset-sources.common.uploader.upload-failed.title': 'Falha no upload',
  /** Warning shown when an uploaded file already exists in the selected asset source */
  'asset-sources.common.warning.file-already-exist.description':
    'Usando o arquivo existente encontrado nesta fonte.',
  'asset-sources.common.warning.file-already-exist.title': "Arquivo: '{{filename}}' já existe",
  /** Menu Items for Dataset Asset Source (will be replaced with workspace name by default) */
  'asset-sources.dataset.file.title': 'Arquivos do Espaço de Trabalho',
  'asset-sources.dataset.image.title': 'Imagens do Espaço de Trabalho',
  /** Accessible label for the button that closes a federated (workbench-brokered) asset source dialog */
  'asset-sources.federated.dialog.close-label': 'Fechar caixa de diálogo',
  /** Error message shown when a federated (workbench-brokered) asset source view fails to load */
  'asset-sources.federated.error.unavailable':
    'Falha ao carregar esta fonte de assets. Feche a caixa de diálogo e tente novamente.',
  /** Error messages for the Media Library Asset Source  */
  'asset-sources.media-library.error.library-could-not-be-resolved':
    'Algo deu errado ao tentar resolver a Media Library para este projeto.',
  /** Error message shown when no media library has been provisioned for the current organization */
  'asset-sources.media-library.error.no-media-library-provisioned':
    'Nenhuma Media Library foi provisionada para esta organização.',
  /** Menu Items for Media Library Asset Source */
  'asset-sources.media-library.file.title': 'Media Library',
  'asset-sources.media-library.image.title': 'Media Library',
  /** Done button text */
  'asset-sources.media-library.open-in-source-dialog.button.done': 'Concluído',
  /** Select new asset button text with target title */
  'asset-sources.media-library.open-in-source-dialog.button.select-new-asset':
    'Selecionar novo ativo para “{{targetTitle}}”',
  'asset-sources.media-library.open-in-source-dialog.button.select-new-asset-fallback':
    'Selecionar novo ativo',
  /** Title for the open in source dialog */
  'asset-sources.media-library.open-in-source-dialog.title': 'Editar ativo',
  /** Fallback title of the Media Library select dialog for files, when the input provides none */
  'asset-sources.media-library.select-dialog.title_file':
    'Selecionando arquivo para {{targetTitle}}',
  /** Fallback title of the Media Library select dialog for images, when the input provides none */
  'asset-sources.media-library.select-dialog.title_image':
    'Selecionando imagem para {{targetTitle}}',
  /** Fallback title of the Media Library select dialog for videos, when the input provides none */
  'asset-sources.media-library.select-dialog.title_video':
    'Selecionando vídeo para {{targetTitle}}',
  /** Title for the upload dialog (component mode) */
  'asset-sources.media-library.upload-dialog.title': 'Carregar para a Media Library',

  /** Banner shown on a document when the selected release has been archived */
  'banners.archived-release-banner.text': "O release '<strong>{{title}}</strong>' foi arquivado.",
  /** Label when a release has been deleted by a different user */
  'banners.deleted-bundle-banner.text': "O release '<strong>{{title}}</strong>' foi excluído.",

  /** Action message for navigating to next month */
  'calendar.action.go-to-next-month': 'Ir para o próximo mês',
  /** Action message for navigating to next year */
  'calendar.action.go-to-next-year': 'Ir para o próximo ano',
  /** Action message for navigating to previous month */
  'calendar.action.go-to-previous-month': 'Ir para o mês anterior',
  /** Action message for navigating to previous year */
  'calendar.action.go-to-previous-year': 'Ir para o ano anterior',
  'calendar.action.go-to-today': 'Hoje',
  'calendar.action.go-to-today-aria-label': 'Ir para hoje',
  'calendar.action.go-to-tomorrow': 'Amanhã',
  'calendar.action.go-to-yesterday': 'Ontem',
  /** Label for switch that controls whether or not to include time in given timestamp */
  'calendar.action.include-time-label': 'Incluir hora',
  /** Action message for selecting the time */
  'calendar.action.select-time': 'Selecionar hora',
  /** Action message for setting to the current time */
  'calendar.action.set-to-current-time': 'Definir para o horário atual',
  /** Label for selecting an hour preset. Receives a `time` param as a string on hh:mm format and a `date` param as a Date instance denoting the preset date */
  'calendar.action.set-to-time-preset': '{{time}} em {{date, datetime}}',
  /** Aria label for button to open date picker */
  'calendar.button.aria-label': 'Abrir calendário',
  /** Tooltip content for button to open datetime input */
  'calendar.button.tooltip-text': 'Selecionar data',
  /** Error message displayed in calendar when entered date is not the correct format */
  'calendar.error.must-be-in-format': 'Deve estar no formato <Emphasis>{{exampleDate}}</Emphasis>',
  /** Month name for April */
  'calendar.month-names.april': 'Abril',
  /** Month name for August */
  'calendar.month-names.august': 'Agosto',
  /** Month name for December */
  'calendar.month-names.december': 'Dezembro',
  /** Month name for February */
  'calendar.month-names.february': 'Fevereiro',
  /** Month name for January */
  'calendar.month-names.january': 'Janeiro',
  /** Month name for July */
  'calendar.month-names.july': 'Julho',
  /** Month name for June */
  'calendar.month-names.june': 'Junho',
  /** Month name for March */
  'calendar.month-names.march': 'Março',
  /** Month name for May */
  'calendar.month-names.may': 'Maio',
  /** Month name for November */
  'calendar.month-names.november': 'Novembro',
  /** Month name for October */
  'calendar.month-names.october': 'Outubro',
  /** Month name for September */
  'calendar.month-names.september': 'Setembro',
  /** Short weekday name for Friday */
  'calendar.weekday-names.short.friday': 'Sex',
  /** Short weekday name for Monday */
  'calendar.weekday-names.short.monday': 'Seg',
  /** Short weekday name for Saturdayday */
  'calendar.weekday-names.short.saturday': 'Sáb',
  /** Short weekday name for Sunday */
  'calendar.weekday-names.short.sunday': 'Dom',
  /** Short weekday name for Thursday */
  'calendar.weekday-names.short.thursday': 'Qui',
  /** Short weekday name for Tuesday */
  'calendar.weekday-names.short.tuesday': 'Ter',
  /** Short weekday name for Wednesday */
  'calendar.weekday-names.short.wednesday': 'Qua',

  /** Label for the close button label in Review Changes pane */
  'changes.action.close-label': 'Fechar revisão de alterações',
  /** Cancel label for revert button prompt action */
  'changes.action.revert-all-cancel': 'Cancelar',
  /** Revert all confirm label for revert button action - used on prompt button + review changes pane */
  'changes.action.revert-all-confirm': 'Reverter tudo',
  /** Prompt for reverting all changes in document in Review Changes pane. Includes a count of changes. */
  'changes.action.revert-all-description':
    'Tem certeza de que deseja reverter todas as {{count}} alterações?',
  /** Revert for confirming revert (plural) label for field change action */
  'changes.action.revert-changes-confirm-change_many': undefined, // 'Revert changes'
  /** Prompt for confirming revert change (singular) label for field change action */
  'changes.action.revert-changes-confirm-change_one': 'Reverter alteração',
  /** Revert for confirming revert (plural) label for field change action */
  'changes.action.revert-changes-confirm-change_other': 'Reverter alterações',
  /** Prompt for reverting changes for a field change */
  'changes.action.revert-changes-description': 'Tem certeza de que deseja reverter as alterações?',
  /** Prompt for reverting changes for a field change */
  'changes.action.revert-changes-description_many': undefined, // 'Are you sure you want to revert the changes?'
  /** Prompt for reverting changes for a group change, eg multiple changes */
  'changes.action.revert-changes-description_one':
    'Tem certeza de que deseja reverter a alteração?',
  /** Label for when the action of the change was to set something that was previously empty, eg a field was given a value, an array item was added, an asset was selected or similar */
  'changes.added-label': 'Adicionado',
  /** Array diff: An item was added in a given position (`{{position}}`) */
  'changes.array.item-added-in-position': 'Adicionado na posição {{position}}',
  'changes.array.item-moved_down_many': undefined, // 'Moved {{count}} positions down'
  'changes.array.item-moved_down_one': 'Movido {{count}} posição para baixo',
  'changes.array.item-moved_down_other': 'Movido {{count}} posições para baixo',
  'changes.array.item-moved_up_many': undefined, // 'Moved {{count}} positions up'
  /**
   * Array diff: An item was moved within the array.
   * Receives `{{count}}` representing number of positions it moved.
   * Context is the direction of the move, either `up` or `down`.
   */
  'changes.array.item-moved_up_one': 'Movido {{count}} posição para cima',
  'changes.array.item-moved_up_other': 'Movido {{count}} posições para cima',
  /** Array diff: An item was removed from a given position (`{{position}}`) */
  'changes.array.item-removed-from-position': 'Removido da posição {{position}}',
  /** Accessibility label for the "change bar" shown when there are edits on a field-level */
  'changes.change-bar.aria-label': 'Revisar alterações',
  /** Label for when the action of the change was _not_ an add/remove, eg a text field changed value, an image was changed from one asset to another or similar */
  'changes.changed-label': 'Alterado',
  /** Label and text for tooltip that indicates the authors of the changes */
  'changes.changes-by-author': 'Alterações por',
  /** Additional text shown in development mode when a diff component crashes during rendering */
  'changes.error-boundary.developer-info':
    'Verifique o console do desenvolvedor para mais informações',
  /** Text shown when a diff component crashes during rendering, triggering the error boundary */
  'changes.error-boundary.title': 'Renderizar as alterações neste campo causou um erro',
  'changes.error-description': 'Não conseguimos carregar as alterações para este documento.',
  /** Error title when changes could not be loaded */
  'changes.error-title': 'Algo deu errado',
  /** Error message shown when the value of a field is not the expected one */
  'changes.error.incorrect-type-message':
    'Erro de valor: O valor é do tipo "<code>{{actualType}}</code>", esperado "<code>{{expectedType}}</code>"',
  /** File diff: Fallback title for the meta info section when there is no original filename to use  */
  'changes.file.meta-info-fallback-title': 'Sem título',
  /** The base-variant mark's tooltip, before the chips naming the base variant and the compared version: "Differs from [Default] [Draft]" */
  'changes.from-base-variant.differs-from': 'Difere de',
  /** The label displayed to indicate a document's value is different to its base variant. */
  'changes.from-base-variant.label': 'Alterado em relação à variante base',
  /** In the comparison view, the field mark's tooltip chip naming the version the field is compared with: "Differs from [Reference]" */
  'changes.from-reference.reference': 'Referência',
  /** Image diff: Text shown in tooltip when hovering hotspot that has changed in diff view */
  'changes.image.crop-changed': 'Corte alterado',
  /** Image diff: Text shown if the previous image asset was deleted (shouldn't theoretically happen) */
  'changes.image.deleted': 'Imagem excluída',
  /** Image diff: Text shown if the image failed to be loaded when previewing it */
  'changes.image.error-loading-image': 'Erro ao carregar imagem',
  /** Image diff: Text shown in tooltip when hovering hotspot that has changed in diff view */
  'changes.image.hotspot-changed': 'Hotspot alterado',
  /** Image diff: Fallback title for the meta info section when there is no original filename to use  */
  'changes.image.meta-info-fallback-title': 'Sem título',
  /** Image diff: Text shown if no asset has been set for the field (but has metadata changes) */
  'changes.image.no-asset-set': 'Imagem não definida',
  /** Image diff: Text shown when the from/to state has/had no image */
  'changes.image.no-image-placeholder': '(sem imagem)',
  /** Label for the "from" value in the change inspector */
  'changes.inspector.from-label': 'De',
  /** Label for the "meta" (field path, action etc) information in the change inspector */
  'changes.inspector.meta-label': 'Meta',
  /** Label for the "to" value in the change inspector */
  'changes.inspector.to-label': 'Para',
  /** Loading author of change in the differences tooltip in the review changes pane */
  'changes.loading-author': 'Carregando…',
  /** Loading changes in Review Changes Pane */
  'changes.loading-changes': 'Carregando alterações…',
  /** Error message shown when the document revision could not be found */
  'changes.missing-since-document-error':
    'Não conseguimos encontrar a revisão do documento com id: <code>{{revisionId}}</code> que você está tentando comparar. <Break/> Isso provavelmente se deve à política de retenção de histórico do seu plano. <Break/> Por favor, selecione uma entrada <strong>De</strong> diferente.',
  /** No Changes description in the Review Changes pane */
  'changes.no-changes-description':
    'Edite o documento ou selecione uma versão mais antiga na linha do tempo para ver uma lista de alterações aparecer neste painel.',
  /** No Changes title in the Review Changes pane */
  'changes.no-changes-title': 'Não há alterações',
  'changes.not-selectable': 'Não é possível selecionar este evento',
  /** Portable Text diff: An annotation was added */
  'changes.portable-text.annotation_added': 'Anotação adicionada',
  /** Portable Text diff: An annotation was changed */
  'changes.portable-text.annotation_changed': 'Anotação alterada',
  /** Portable Text diff: An annotation was removed */
  'changes.portable-text.annotation_removed': 'Anotação removida',
  /** Portable Text diff: An annotation was left unchanged */
  'changes.portable-text.annotation_unchanged': 'Anotação inalterada',
  /** Portable Text diff: A block changed from one style to another (eg `normal` to `h1` or similar) */
  'changes.portable-text.block-style-changed':
    'Estilo de bloco alterado de "{{fromStyle}}" para "{{toStyle}}"',
  /** Portable Text diff: Change formatting of text (setting/unsetting marks, eg bold/italic etc) */
  'changes.portable-text.changed-formatting': 'Formatação alterada',
  /** Portable Text diff: An empty inline object is part of a change */
  'changes.portable-text.empty-inline-object': '{{inlineObjectType}} vazio',
  /** Portable Text diff: An empty object is the result of adding/removing an annotation */
  'changes.portable-text.empty-object-annotation': '{{annotationType}} vazio',
  /** Portable Text diff: Added a block containing no text (eg empty block) */
  'changes.portable-text.empty-text_added': 'Texto vazio adicionado',
  /** Portable Text diff: Changed a block that contained no text (eg empty block) */
  'changes.portable-text.empty-text_changed': 'Texto vazio alterado',
  /** Portable Text diff: Removed a block containing no text (eg empty block) */
  'changes.portable-text.empty-text_removed': 'Texto vazio removido',
  /** Portable Text diff: An inline object was added */
  'changes.portable-text.inline-object_added': 'Objeto inline adicionado',
  /** Portable Text diff: An inline object was changed */
  'changes.portable-text.inline-object_changed': 'Objeto inline alterado',
  /** Portable Text diff: An inline object was removed */
  'changes.portable-text.inline-object_removed': 'Objeto inline removido',
  /** Portable Text diff: An inline object was left unchanged */
  'changes.portable-text.inline-object_unchanged': 'Objeto inline inalterado',
  /** Portable Text diff: Added a chunk of text */
  'changes.portable-text.text_added': 'Texto adicionado',
  /** Portable Text diff: Removed a chunk of text */
  'changes.portable-text.text_removed': 'Texto removido',
  /** Portable Text diff: Annotation has an unknown schema type */
  'changes.portable-text.unknown-annotation-schema-type': 'Tipo de esquema desconhecido',
  /** Portable Text diff: Inline object has an unknown schema type */
  'changes.portable-text.unknown-inline-object-schema-type': 'Tipo de esquema desconhecido',
  /** Label for when the action of the change was a removal, eg a field was cleared, an array item was removed, an asset was deselected or similar */
  'changes.removed-label': 'Removido',
  /** Same Revision Selected description in the Review Changes pane */
  'changes.same-revision-selected-description':
    'Você selecionou a mesma revisão <strong>de</strong> e <strong>para</strong>, por favor selecione revisões diferentes para comparar as mudanças entre elas.',
  /** Same Revision Selected title in the Review Changes pane */
  'changes.same-revision-selected-title': 'Mesma revisão selecionada',
  /** Title for the Review Changes pane */
  'changes.title': 'Revisar alterações',
  /** Shown above raw JSON diff for document fields that are not defined in the schema */
  'changes.unknown-schema-field.description':
    'Este campo não está definido no schema. Os valores são exibidos como JSON.',
  /**The title that will be shown in the badge inside the events when the item is a draft */
  'changes.versions.draft': 'Rascunho',

  /** --- Common components --- */
  /** Tooltip text for context menu buttons */
  'common.context-menu-button.tooltip': 'Mostrar mais',
  /** Default text for dialog cancel button */
  'common.dialog.cancel-button.text': 'Cancelar',
  /** Default text for dialog confirm button */
  'common.dialog.confirm-button.text': 'Confirmar',
  /** Default text in shared error text */
  'common.error': 'Erro',
  /** Default text in shared loader text / spinner lockup */
  'common.loading': 'Carregando',
  /** The description of the reconnecting toast, explaining why documents can't be edited */
  'common.reconnecting.toast.description':
    'Os documentos ficam somente leitura até que a conexão seja restabelecida.',
  /** The title of the reconnecting toast */
  'common.reconnecting.toast.title': 'Tentando conectar…',

  /** Tooltip when a variant has more than one condition that is not in the configured list. */
  'conditions.mismatch.multiple':
    'Esta variante usa condições que não estão mais configuradas. Edite a variante para corrigir.',
  /** Tooltip when a stored condition key is not in the configured list. */
  'conditions.mismatch.unknown-key':
    'A condição "{{key}}" não está na lista configurada. Edite a variante para corrigir.',
  /** Tooltip when a stored condition value is not in the configured list for that key. */
  'conditions.mismatch.unknown-value':
    'O valor "{{value}}" não é válido para "{{key}}". Edite a variante para corrigir.',

  /** --- Configuration issues --- */
  /** Default label text on configuration issues button */
  'configuration-issues.button.label': 'Problemas de configuração',
  /** Tooltip displayed on configuration issues button */
  'configuration-issues.button.tooltip': 'Foram encontrados problemas de configuração',

  /** The name of Content Agent, the product. */
  'content-agent': 'Content Agent',

  /** --- Content Variants open beta feedback --- */
  /** The label and tooltip for the icons that open the Content Variants feedback dialog */
  'content-variants.feedback.action': 'Enviar feedback para a Sanity',
  /** The question in the Content Variants feedback dialog that asks how easy the feature is to use */
  'content-variants.feedback.sentiment-label':
    'Quão fácil ou difícil é criar e gerenciar versões e variantes de documentos?',
  /** The title of the Content Variants feedback dialog */
  'content-variants.feedback.title': 'Compartilhe feedback com a Sanity sobre versões e variantes',

  /** The fallback title for an ordering menu item if no localized titles are provided. */
  'default-menu-item.fallback-title': 'Ordenar por {{title}}',

  /** Title for the default ordering/SortOrder if no orderings are provided and the caption field is found */
  'default-orderings.caption': 'Ordenar por Legenda',
  /** Title for the default ordering/SortOrder if no orderings are provided and the description field is found */
  'default-orderings.description': 'Ordenar por Descrição',
  /** Title for the default ordering/SortOrder if no orderings are provided and the header field is found */
  'default-orderings.header': 'Ordenar por Cabeçalho',
  /** Title for the default ordering/SortOrder if no orderings are provided and the heading field is found */
  'default-orderings.heading': 'Ordenar por Título',
  /** Title for the default ordering/SortOrder if no orderings are provided and the label field is found */
  'default-orderings.label': 'Ordenar por Etiqueta',
  /** Title for the default ordering/SortOrder if no orderings are provided and the name field is found */
  'default-orderings.name': 'Ordenar por Nome',
  /** Title for the default ordering/SortOrder if no orderings are provided and the title field is found */
  'default-orderings.title': 'Ordenar por Título',

  /** Toast shown when the command that registers a self-hosted studio is copied */
  'deploy-studio-command.copied': 'Comando copiado',
  /** Button that copies the command that registers a self-hosted studio */
  'deploy-studio-command.copy': 'Copiar comando',
  /** Toast shown when the command that registers a self-hosted studio fails to copy */
  'deploy-studio-command.copy-failed': 'Não foi possível copiar o comando',
  /** Description of the toast shown when the command that registers a self-hosted studio fails to copy */
  'deploy-studio-command.copy-failed.description': 'Selecione o comando e copie-o manualmente.',

  /** Menu item that opens Studio diagnostics */
  'diagnostics.menu-item': 'Diagnósticos',

  /** Label for action that closes divergence inspector */
  'divergence.action.close.label': 'Fechar',
  /** Label for action that marks divergence as resolved */
  'divergence.action.markResolved.label': 'Ignorar',
  /** Label for action that moves inspector to the next divergence in the document */
  'divergence.action.next.label': 'Próximo',
  /** Label for action that moves inspector to the previous divergence in the document */
  'divergence.action.previous.label': 'Anterior',
  /** Label for action that replaces the node's value in the current version with its latest value in the upstream version */
  'divergence.action.takeFromUpstream.label': 'Copiar da base',
  /** Verb to describe the node's value changed */
  'divergence.effect.changed': 'alterado',
  /** Summary of the change that occurred */
  'divergence.effect.summary': '{{title}} {{effect}} na versão {{versionName}}',
  /** Description of the position of the current divergence being inspected, compared to the total count of divergences */
  'divergence.pagination': undefined, // '{{position}} of {{count}}'
  /** Label for divergences in multiple nodes */
  'divergence.unresolved-divergence_many': undefined, // '{{count}} unresolved changes in {{versionName}} version'
  /** Label for divergence in a single node */
  'divergence.unresolved-divergence_one': 'Alteração não resolvida na versão {{versionName}}',
  /** Label for divergences in multiple nodes */
  'divergence.unresolved-divergence_other':
    '{{count}} alterações não resolvidas na versão {{versionName}}',

  /** --- Document inventory --- */
  /** The label for the button that opens the document group inventory */
  'document-group-inventory.action.manage-versions': 'Gerenciar versões',
  /**
   * The label used in the feedback dialog asking how easy the document group inventory is to use
   * @deprecated no longer in use
   */
  'document-group-inventory.feedback.sentiment-label':
    'Quão fácil ou difícil é usar a nova versão do inventário?',
  /** The question in the version inventory's feedback dialog in a studio without Content Variants */
  'document-group-inventory.feedback.versions-sentiment-label':
    'Quão fácil ou difícil é criar e gerenciar versões de documentos?',
  /** The title of the version inventory's feedback dialog in a studio without Content Variants */
  'document-group-inventory.feedback.versions-title':
    'Compartilhe feedback com a Sanity sobre versões',
  /** The label for the input that filters the variants in the document group inventory */
  'document-group-inventory.filter-string.label': 'Filtrar {{subject}}',
  /** The title of the document group inventory panel, in its header */
  'document-group-inventory.panel-title': 'Inventário de documentos',
  /** The document inventory title (singular) */
  'document-group-inventory.title': undefined, // '{{count}} {{subject}}'
  /** The document inventory title (plural) */
  'document-group-inventory.title_many': undefined, // '{{count}} {{subject}}'
  /** The document inventory title (plural) */
  'document-group-inventory.title_one': '{{count}} {{subject}}',
  /** The document inventory title (plural) */
  'document-group-inventory.title_other': '{{count}} {{subject}}',
  /** The label text that indicates an item in the document group inventory is currently being viewed */
  'document-group-inventory.viewing-item-label': 'visualizando',

  /** --- Document group --- */
  /** The label given to a document group's base variant */
  'document-group.base-variant': 'Todos os utilizadores (Padrão)',
  /** The button in the inventory's action bar that clears the selection */
  'document-group.clear-selection': 'Limpar',
  /** The text of the actions that open the variant creation form and confirm the creation */
  'document-group.create-variant': 'Criar variante',
  /**
   * Describes the variant creation form's picker for the version the new variant starts from
   * @deprecated no longer in use
   */
  'document-group.create-variant.base-description': 'Do que ela parte',
  /**
   * The label of the variant creation form's picker for the version the new variant starts from
   * @deprecated no longer in use
   */
  'document-group.create-variant.base-label': 'Documento',
  /** An option of the variant creation form's picker for the version to start from, while Content Variants is switched on: the version's variant and the draft, release or published bundle it is in */
  'document-group.create-variant.base-option': '{{variantName}} · {{bundleName}}',
  /**
   * The default option of the variant creation form's picker for the version to start from, listed first: the version nearest to the picked variant and target, resolved when the version is created
   * @deprecated no longer in use
   */
  'document-group.create-variant.base-option-nearest': 'Versão mais próxima',
  /** The text of the button that closes the variant creation form without creating anything */
  'document-group.create-variant.cancel-button.text': 'Cancelar',
  /**
   * The text of the button that creates the variant picked in the variant creation form
   * @deprecated no longer in use: the form's confirm button reads `document-group.create-variant`
   */
  'document-group.create-variant.confirm': 'Criar variante',
  /** The header of the variant creation form. `<DocumentTitle/>` is the title of the document the variant is created for */
  'document-group.create-variant.description': 'Nova variante de <DocumentTitle/>',
  /** Placeholder of the filter input in the variant creation form's pickers */
  'document-group.create-variant.filter-placeholder': 'Pesquisar…',
  /** The tooltip of the info button after the "Start from" title in the variant creation form: what the new version copies */
  'document-group.create-variant.form.base-info':
    'Escolha uma versão para copiar e altere apenas o que deve ser diferente',
  /** The accessible name of the info button after the "Start from" title in the variant creation form */
  'document-group.create-variant.form.base-info-label': 'Sobre Começar a partir de',
  /** The title of the variant creation form's picker for the version the new variant starts from */
  'document-group.create-variant.form.base-label': 'Começar a partir de',
  /** The second line of the Drafts row in the variant creation form's "Add to" picker when the picked variant already has a draft, so Drafts cannot be picked */
  'document-group.create-variant.form.drafts-taken': 'Já tem um rascunho',
  /** The second line of the Published row in the variant creation form's "Add to" picker (a workspace with drafts off) when the picked variant is already published, so Published cannot be picked */
  'document-group.create-variant.form.published-taken': 'Já publicado',
  /** The hint of the variant creation form's picker for the draft or release, shown while nothing is picked */
  'document-group.create-variant.form.target-hint': 'Escolha para onde vai',
  /** The tooltip of the info button after the "Add to" title in the variant creation form: where the new version goes and when it is published */
  'document-group.create-variant.form.target-info':
    'O rascunho ou release ao qual esta versão se junta',
  /** The accessible name of the info button after the "Add to" title in the variant creation form */
  'document-group.create-variant.form.target-info-label': 'Sobre Adicionar a',
  /** The tooltip of the info button after the "Add to" title in a studio with content releases off */
  'document-group.create-variant.form.target-info-no-releases':
    'O rascunho ao qual esta versão se junta',
  /** The tooltip of the info button after the "Add to" title in a studio with drafts off, where the new version is published */
  'document-group.create-variant.form.target-info-published':
    'Publicado, ou a release à qual esta versão se junta',
  /** The tooltip of the info button after the "Add to" title in a studio with drafts and content releases off */
  'document-group.create-variant.form.target-info-published-no-releases':
    'Esta versão está publicada',
  /** The title of the variant creation form's picker for the draft or release to create the variant in */
  'document-group.create-variant.form.target-label': 'Adicionar a',
  /** The hint of the variant creation form's picker for the variant definition, shown while nothing is picked */
  'document-group.create-variant.form.variant-hint': 'Escolha quem vê',
  /** The tooltip of the info button after the "Variant" title in the variant creation form: who sees the new version */
  'document-group.create-variant.form.variant-info': 'O público a que esta versão se destina',
  /** The accessible name of the info button after the "Variant" title in the variant creation form */
  'document-group.create-variant.form.variant-info-label': 'Sobre Variante',
  /**
   * Describes the variant creation form's picker for the draft or release to create the variant in
   * @deprecated no longer in use
   */
  'document-group.create-variant.target-description': 'Onde fica',
  /**
   * The label of the variant creation form's picker for the draft or release to create the variant in
   * @deprecated no longer in use
   */
  'document-group.create-variant.target-label': 'Destino',
  /**
   * Describes the variant creation form's picker for the variant definition to create
   * @deprecated no longer in use
   */
  'document-group.create-variant.variant-description': 'Quem vê esta variante',
  /** The label of the variant creation form's picker for the variant definition to create */
  'document-group.create-variant.variant-label': 'Variante',
  /** The text in the "Cancel" button in the confirm delete dialog that cancels the action */
  'document-group.delete.cancel-button.text': 'Cancelar',
  /** Used in `document-group.delete.cdr-summary.title` */
  'document-group.delete.cdr-summary.document-count_many': undefined, // '{{count}} documents'
  /** Used in `document-group.delete.cdr-summary.title` */
  'document-group.delete.cdr-summary.document-count_one': '1 documento',
  /** Used in `document-group.delete.cdr-summary.title` */
  'document-group.delete.cdr-summary.document-count_other': '{{count}} documentos',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'document-group.delete.cdr-summary.subtitle_many': undefined, // 'Datasets: {{datasets}}'
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'document-group.delete.cdr-summary.subtitle_one': 'Dataset: {{datasets}}',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'document-group.delete.cdr-summary.subtitle_other': 'Datasets: {{datasets}}',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'document-group.delete.cdr-summary.subtitle_unavailable_many': undefined, // 'Unavailable datasets'
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'document-group.delete.cdr-summary.subtitle_unavailable_one': 'Dataset indisponível',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'document-group.delete.cdr-summary.subtitle_unavailable_other': 'Datasets indisponíveis',
  /** The text that appears in the title `<summary>` that includes the list of CDRs (plural) */
  'document-group.delete.cdr-summary.title_many': undefined, // '{{documentCount}} in {{count}} datasets'
  /** The text that appears in the title `<summary>` that includes the list of CDRs (singular) */
  'document-group.delete.cdr-summary.title_one': '{{documentCount}} noutro dataset',
  /** The text that appears in the title `<summary>` that includes the list of CDRs (plural) */
  'document-group.delete.cdr-summary.title_other': '{{documentCount}} em {{count}} datasets',
  /** Appears when hovering over the copy button to copy */
  'document-group.delete.cdr-table.copy-id-button.tooltip':
    'Copiar ID para a área de transferência',
  /** The header for the dataset column in the list of cross-dataset references found */
  'document-group.delete.cdr-table.dataset.label': 'Dataset',
  /** The header for the document ID column in the list of cross-dataset references found */
  'document-group.delete.cdr-table.document-id.label': 'ID do Documento',
  /** The toast title when the copy button has been clicked but copying failed */
  'document-group.delete.cdr-table.id-copied-toast.title-failed':
    'Falha ao copiar o ID do documento',
  /** The header for the project ID column in the list of cross-dataset references found */
  'document-group.delete.cdr-table.project-id.label': 'ID do Projeto',
  /** The label given to the delete action */
  'document-group.delete.confirm-button.text': 'Excluir',
  /** The message shown after deletion fails */
  'document-group.delete.error.message':
    'Ocorreu um erro ao tentar excluir este documento. Isso geralmente significa que há outros documentos que fazem referência a ele.',
  /** Shown if there are references to other documents but the user does not have the permission to see the relevant document IDs */
  'document-group.delete.other-reference-count.title_many': undefined, // '{{count}} other references not shown'
  /** Shown if there are references to other documents but the user does not have the permission to see the relevant document IDs */
  'document-group.delete.other-reference-count.title_one': '1 outra referência não exibida',
  /** Shown if there are references to other documents but the user does not have the permission to see the relevant document IDs */
  'document-group.delete.other-reference-count.title_other':
    '{{count}} outras referências não exibidas',
  /** Text in the tooltip of this component if hovering over the info icon */
  'document-group.delete.other-reference-count.tooltip':
    'Não é possível exibir metadados para essas referências devido a um token de acesso ausente para os datasets relacionados.',
  /** Appears when unable to render a document preview in the referring document list */
  'document-group.delete.preview-item.preview-unavailable.subtitle': 'ID: {{documentId}}',
  /** Appears when unable to render a document preview in the referring document list */
  'document-group.delete.preview-item.preview-unavailable.title': 'Pré-visualização indisponível',
  /** Tells the user the count of how many other referring documents there are before listing them. (plural) */
  'document-group.delete.referring-document-count.text_many': undefined, // '{{count}} documents refer to “<DocumentTitle/>”'
  /** Tells the user the count of how many other referring documents there are before listing them. (singular) */
  'document-group.delete.referring-document-count.text_one':
    '1 documento faz referência a "<DocumentTitle/>"',
  /** Tells the user the count of how many other referring documents there are before listing them. (plural) */
  'document-group.delete.referring-document-count.text_other':
    '{{count}} documentos fazem referência a "<DocumentTitle/>"',
  /** Describes the list of documents that refer to the one trying to be deleted (delete) */
  'document-group.delete.referring-documents-descriptor.text':
    'Talvez não seja possível excluir "<DocumentTitle/>" porque os seguintes documentos fazem referência a ele:',
  /** Header of the delete dialog. `count` controls pluralization; `subject` is a translated noun (see `document-group.subject.*`) (plural) */
  'document-group.delete.title_many': undefined, // 'Delete {{count}} {{subject}}'
  /** Header of the delete dialog. `count` controls pluralization; `subject` is a translated noun (see `document-group.subject.*`) (singular) */
  'document-group.delete.title_one': 'Excluir {{count}} {{subject}}',
  /** Header of the delete dialog. `count` controls pluralization; `subject` is a translated noun (see `document-group.subject.*`) (plural) */
  'document-group.delete.title_other': 'Excluir {{count}} {{subject}}',
  /** The label for the action that clears every selected variant in the document group inventory */
  'document-group.deselect-all': 'Desmarcar tudo',
  /** An audience row in the versions flyout, detail: when the audience was last edited, for one that was never published ("edited 2 hr ago") */
  'document-group.flyout.audience.detail.edited': 'editado {{date}}',
  /** An audience row in the versions flyout, detail: the unscheduled release the audience is waiting in, for one that was never published */
  'document-group.flyout.audience.detail.in-release': 'em {{releaseTitle}}',
  /** An audience row in the versions flyout, detail: how many other releases the audience is in (plural) */
  'document-group.flyout.audience.detail.more-releases_many': undefined, // '+{{count}} releases'
  /** An audience row in the versions flyout, detail: how many other releases the audience is in (singular) */
  'document-group.flyout.audience.detail.more-releases_one': '+{{count}} release',
  /** An audience row in the versions flyout, detail: how many other releases the audience is in (plural) */
  'document-group.flyout.audience.detail.more-releases_other': '+{{count}} releases',
  /** An audience row in the versions flyout, detail: the release the audience is waiting in has no publish time */
  'document-group.flyout.audience.detail.no-date-set': 'sem data definida',
  /** An audience row in the versions flyout, detail: the audience also has a draft, which does not go out with the scheduled release */
  'document-group.flyout.audience.detail.unpublished-edits': 'edições não publicadas',
  /** An audience row in the versions flyout, lead: the audience was never published and goes live for the first time when a scheduled release publishes. `date` is the release's publish time */
  'document-group.flyout.audience.lead.first-publish-scheduled':
    'Primeira publicação agendada {{date}}',
  /** An audience row in the versions flyout, lead: nothing is live for this audience yet */
  'document-group.flyout.audience.lead.not-published-yet': 'Ainda não publicado',
  /** An audience row in the versions flyout, lead: published, nothing pending. `date` is a relative time ("3 wk ago") */
  'document-group.flyout.audience.lead.published': 'Publicado {{date}}',
  /** An audience row in the versions flyout, lead: a draft that is not published yet */
  'document-group.flyout.audience.lead.unpublished-edits': 'Edições não publicadas',
  /** An audience row in the versions flyout, lead: what is published changes when a scheduled release publishes. `date` is the release's publish time */
  'document-group.flyout.audience.lead.update-scheduled': 'Atualização agendada {{date}}',
  /** An audience row in the versions flyout, lead: a published audience has an update in a release with no publish time */
  'document-group.flyout.audience.lead.update-waiting':
    'Atualização aguardando em {{releaseTitle}}',
  /** An audience row in the versions flyout, lead: a scheduled release with this audience in it has gone out. `date` is a relative time ("2 hr ago") */
  'document-group.flyout.audience.lead.updated': 'Atualizado {{date}}',
  /** Tooltip and accessible name of the avatars on a row of the versions flyout: one person is editing that audience */
  'document-group.flyout.avatars.one': '{{displayName}} está editando',
  /** Tooltip and accessible name of the avatars on a row of the versions flyout: more than one person is editing that audience. `count` is the number of other people (plural) */
  'document-group.flyout.avatars.other_many': undefined, // '{{displayName}} and {{count}} others are editing'
  /** Tooltip and accessible name of the avatars on a row of the versions flyout: more than one person is editing that audience. `count` is the number of other people (singular) */
  'document-group.flyout.avatars.other_one':
    '{{displayName}} e mais {{count}} pessoa estão editando',
  /** Tooltip and accessible name of the avatars on a row of the versions flyout: more than one person is editing that audience. `count` is the number of other people (plural) */
  'document-group.flyout.avatars.other_other':
    '{{displayName}} e mais {{count}} pessoas estão editando',
  /** The count at the end of the versions flyout's last row, when the flyout lists only its first audiences: how many it does not show */
  'document-group.flyout.footer.hidden-count': undefined, // '+{{count}}'
  /** The accessible name of that count (plural) */
  'document-group.flyout.footer.hidden-count.aria-label_many': undefined, // '{{count}} more'
  /** The accessible name of that count (singular) */
  'document-group.flyout.footer.hidden-count.aria-label_one': 'mais {{count}}',
  /** The accessible name of that count (plural) */
  'document-group.flyout.footer.hidden-count.aria-label_other': 'mais {{count}}',
  /** The last row of the versions flyout on a document list row, when the inventory has more than the flyout shows: opens the document group inventory */
  'document-group.flyout.manage-all-versions': 'Gerenciar todas as versões',
  /** Accessible name of the versions flyout on a document list row */
  'document-group.flyout.title': 'Versões',
  /** Accessible summary of a search result's or reference preview's status marks, while the document group inventory is enabled (several versions) */
  'document-group.marks.label_many': undefined, // '{{count}} versions'
  /** Accessible summary of a search result's or reference preview's status marks, while the document group inventory is enabled (one version) */
  'document-group.marks.label_one': '{{count}} versão',
  /** Accessible summary of a search result's or reference preview's status marks, while the document group inventory is enabled (several versions) */
  'document-group.marks.label_other': '{{count}} versões',
  /** The action in the header of a scheduled release's set in the inventory: opens a dialog that unschedules the release */
  'document-group.release.unschedule.action': 'Cancelar agendamento',
  /** The confirm button of that dialog */
  'document-group.release.unschedule.confirm': 'Cancelar agendamento da release',
  /** The text of that dialog: unscheduling acts on every document in the release */
  'document-group.release.unschedule.description':
    'Todos os documentos desta release deixam de estar agendados, não apenas este. Você pode agendar a release novamente em Releases.',
  /** The toast when unscheduling a release from the inventory fails. `title` is the release's title */
  'document-group.release.unschedule.error': 'Não foi possível cancelar o agendamento de {{title}}',
  /** The title of the dialog that unschedules a release from the inventory. `title` is the release's title */
  'document-group.release.unschedule.title': 'Cancelar o agendamento de {{title}}?',
  /** The tooltip of that action */
  'document-group.release.unschedule.tooltip':
    'Cancele o agendamento da release para que suas versões possam ser alteradas',
  /** The action in the header of a scheduled draft's set in the inventory: opens a dialog that pauses its schedule, as Studio calls unscheduling a scheduled draft */
  'document-group.scheduled-draft.pause.action': 'Pausar',
  /** The confirm button of that dialog */
  'document-group.scheduled-draft.pause.confirm': 'Pausar agendamento',
  /** The text of that dialog: only this document is affected, and the publish date is kept */
  'document-group.scheduled-draft.pause.description':
    'Este documento deixa de estar agendado. A data de publicação é mantida, então você pode agendá-lo novamente em Rascunhos agendados.',
  /** The toast when pausing a scheduled draft from the inventory fails */
  'document-group.scheduled-draft.pause.error': 'Não foi possível pausar a publicação agendada',
  /** The title of the dialog that pauses a scheduled draft from the inventory */
  'document-group.scheduled-draft.pause.title': 'Pausar a publicação agendada?',
  /** The tooltip of that action */
  'document-group.scheduled-draft.pause.tooltip':
    'Pause o agendamento para que este documento possa ser alterado',
  /** The action in the header of a paused scheduled draft's set in the inventory: opens the schedule dialog to schedule it again */
  'document-group.scheduled-draft.schedule.action': 'Agendar',
  /** The toast when scheduling a paused scheduled draft from the inventory fails */
  'document-group.scheduled-draft.schedule.error': 'Não foi possível agendar a publicação',
  /** The tooltip of that action */
  'document-group.scheduled-draft.schedule.tooltip':
    'Agende este documento para ser publicado novamente',
  /** The tooltip of that action while the version has validation errors, which keep it from being scheduled */
  'document-group.scheduled-draft.schedule.validation-errors':
    'Corrija os erros de validação nesta versão antes de agendá-la',
  /** The number of variants currently selected in the document group inventory */
  /** Accessible name of a group checkbox in the document group inventory, which selects every version in the group */
  'document-group.select-group': 'Selecionar tudo em {{name}}',
  /** Accessible name of a version's checkbox in the document group inventory */
  'document-group.select-version': 'Selecionar {{name}}',
  /** Why a version in a scheduled draft (a release of one document) cannot be selected for deletion in the document group inventory */
  'document-group.select.blocked.scheduled-draft':
    'Agendado para publicação · pause o agendamento para alterar esta versão',
  /** The tooltip on the lock of a set header whose scheduled draft is scheduled, so none of its versions can be selected */
  'document-group.select.blocked.scheduled-draft-group':
    'Agendado para publicação · pause o agendamento para alterar estas versões',
  /** Why a version in a scheduled release cannot be selected for deletion in the document group inventory */
  'document-group.select.blocked.scheduled-release':
    'Agendado · cancele o agendamento da release para alterar esta versão',
  /** The tooltip on the lock of a set header whose release is scheduled, so none of its versions can be selected */
  'document-group.select.blocked.scheduled-release-group':
    'Agendado · cancele o agendamento da release para alterar estas versões',
  /**
   * The second line of a set header in the document group inventory when none of its versions can be selected because its release is scheduled. Short, so it fits the narrow panel; the checkbox's tooltip has the full reason
   * @deprecated no longer in use
   */
  'document-group.select.blocked.scheduled-release-note':
    'Agendado, portanto não pode ser alterado',
  /** The number of variants currently selected in the document group inventory */
  'document-group.selected-count': undefined, // '{{count}} selected'
  /** Last line of the document versions popover, counting the versions it does not list (plural) */
  'document-group.status.more_many': undefined, // 'and {{count}} more versions'
  /** Last line of the document versions popover, counting the versions it does not list (singular) */
  'document-group.status.more_one': 'e mais {{count}} versão',
  /** Last line of the document versions popover, counting the versions it does not list (plural) */
  'document-group.status.more_other': 'e mais {{count}} versões',
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (plural) */
  'document-group.subject.variant_many': undefined, // 'variants'
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (singular) */
  'document-group.subject.variant_one': 'variante',
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (plural) */
  'document-group.subject.variant_other': 'variantes',
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (plural) */
  'document-group.subject.version_many': undefined, // 'versions'
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (singular) */
  'document-group.subject.version_one': 'versão',
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (plural) */
  'document-group.subject.version_other': 'versões',
  /** A version that was never published: its status line, with `status` the usual edited text, followed by a note */
  'document-group.version.not-published-yet': '{{status}} · ainda não publicado',
  /**
   * The second line of the inventory's ghost row: in Drafts, the open audience has no draft yet, and
   * the first edit in the form creates it
   */
  'document-group.version.pending-draft': 'Ainda não criado',
  /** The tooltip on the inventory's ghost row, which says how its draft gets created */
  'document-group.version.pending-draft.tooltip': 'Edite o formulário para criar este rascunho',
  /** Accessible name of the avatars on a version row in the document group inventory, naming the people who have that version open (plural) */
  'document-group.version.presence_many': undefined, // '{{names}} have this version open'
  /** Accessible name of the avatars on a version row in the document group inventory, naming the people who have that version open (singular) */
  'document-group.version.presence_one': '{{names}} está com esta versão aberta',
  /** Accessible name of the avatars on a version row in the document group inventory, naming the people who have that version open (plural) */
  'document-group.version.presence_other': '{{names}} estão com esta versão aberta',
  /** The label text that indicates a version in the document group is served for the selected perspective and variant */
  'document-group.version.served': 'Servida',
  /** The label text that indicates a base version in the document group is served because the selected variant has no version */
  'document-group.version.served-instead': 'Servida no lugar',
  /** The tooltip for the badges that indicate which version in the document group is served for the selected perspective and variant */
  'document-group.version.served.tooltip':
    'Um visitante que corresponda à perspective selecionada verá esta versão.',

  /** Label to show in the document footer indicating the creation date of the document */
  'document-status.created': 'Criado {{date}}',
  /** Label to show in the document status indicating the date of the status */
  'document-status.date': '{{date}}',
  /** Label to show in the document footer indicating the last edited date of the document */
  'document-status.edited': 'Editado {{date}}',
  /** Label to show in the document footer status line when a document was last published */
  'document-status.last-published': 'Última publicação',
  /** Label to show in the document footer indicating the document is not published*/
  'document-status.not-published': 'Não publicado',
  /** Label to show in the document footer indicating the published date of the document */
  'document-status.published': 'Publicado {{date}}',
  /** Label to show in document versions status for a published (non-live-edit) document */
  'document-status.published-at': 'Publicado em {{date}}',
  /** Label to show in the document footer indicating the revision from date of the document */
  'document-status.revision-from': 'Revisão de <em>{{date}}</em>',
  /** Label to show in the document footer indicating that the revision was not found */
  'document-status.revision-not-found': 'Revisão não encontrada',
  /** Accessible label of the outline diamond on a document list row: the document has no version for the selected variant, so its status marks describe the Default version. `variant` is the variant's title */
  'document-status.variant-mark.no-version': 'Sem versão {{variant}}, exibindo Padrão',
  /** Accessible label of the filled diamond on a document list row: the status marks describe the document's version for the selected variant. `variant` is the variant's title */
  'document-status.variant-mark.version': 'Versão {{variant}}',

  /** Toast description shown when saving changes is taking longer than expected */
  'document-store.slow-commit.description': 'As suas alterações ainda estão a ser guardadas.',
  /** Toast title shown when saving changes is taking longer than expected */
  'document-store.slow-commit.title': 'Guardar está a demorar mais do que o esperado',

  /**
   * Toast description shown when a document's initial value could not be
   * resolved. Includes the underlying error message.
   */
  'document.initial-value.error.description':
    'O documento foi aberto com um valor vazio. {{errorMessage}}',
  /** Toast title shown when a document's initial value could not be resolved */
  'document.initial-value.error.title': 'Não foi possível resolver o valor inicial',
  /** Label to indicate that a document type was not found */
  'document.type.not-found': 'Tipo de documento "{{type}}" não encontrado',

  /** Error message shown when an action cannot be performed */
  'errors.unable-to-perform-action': 'Não é possível realizar esta ação',

  /** The value of the <code>_key</code> property must be a unique string. */
  'form.error.duplicate-keys-alert.details.additional-description':
    'O valor da propriedade <code>_key</code> deve ser uma string única.',
  /** This usually happens when items are created using an API client, and the <code>_key</code> property of each elements has been generated non-uniquely. */
  'form.error.duplicate-keys-alert.details.description':
    'Isso geralmente acontece quando os itens são criados usando um cliente de API, e a propriedade <code>_key</code> de cada elemento foi gerada de forma não única.',
  /** Developer info */
  'form.error.duplicate-keys-alert.details.title': 'Informações para desenvolvedores',
  /** Generate unique keys */
  'form.error.duplicate-keys-alert.generate-button.text': 'Gerar chaves únicas',
  /** Several items in this list share the same identifier (key). Every item must have an unique identifier. */
  'form.error.duplicate-keys-alert.summary':
    'Vários itens nesta lista compartilham o mesmo identificador (chave). Cada item deve ter um identificador único.',
  /** Non-unique keys */
  'form.error.duplicate-keys-alert.title': 'Chaves não únicas',
  /** Error text shown when a field with a given name cannot be found in the schema or is conditionally hidden but explicitly told to render  */
  'form.error.field-not-found':
    'Campo "{{fieldName}}" não encontrado entre os membros – verifique se está definido no esquema e que não foi ocultado condicionalmente.',
  /** Add missing keys */
  'form.error.missing-keys-alert.add-button.text': 'Adicionar chaves faltantes',
  /** The value of the <code>_key</code> property must be a unique string. */
  'form.error.missing-keys-alert.details.additional-description':
    'O valor da propriedade <code>_key</code> deve ser uma string única.',
  /** This usually happens when items are created using an API client, and the <code>_key</code> property has not been included. */
  'form.error.missing-keys-alert.details.description':
    'Isso geralmente acontece quando os itens são criados usando um cliente de API, e a propriedade <code>_key</code> não foi incluída.',
  /** Developer info */
  'form.error.missing-keys-alert.details.title': 'Informações para desenvolvedores',
  /** Some items in the list are missing their keys. This must be fixed in order to edit the list. */
  'form.error.missing-keys-alert.summary':
    'Alguns itens na lista estão faltando suas chaves. Isso precisa ser corrigido para poder editar a lista.',
  /** Missing keys */
  'form.error.missing-keys-alert.title': 'Chaves faltantes',
  /** This usually happens when items are created using an API client, or when a custom input component has added invalid data to the list. */
  'form.error.mixed-array-alert.details.description':
    'Isso geralmente acontece quando os itens são criados usando um cliente de API, ou quando um componente de entrada personalizado adicionou dados inválidos à lista.',
  /** Developer info */
  'form.error.mixed-array-alert.details.title': 'Informações para desenvolvedores',
  /**  Remove non-object values */
  'form.error.mixed-array-alert.remove-button.text': 'Remover valores que não são objetos',
  /** Some items in this list are not objects. This must be fixed in order to edit the list. */
  'form.error.mixed-array-alert.summary':
    'Alguns itens nesta lista não são objetos. Isso precisa ser corrigido para poder editar a lista.',
  /** Invalid list values */
  'form.error.mixed-array-alert.title': 'Valores de lista inválidos',
  /** Error text shown when form is unable to find an array item at a given indexed path */
  'form.error.no-array-item-at-index':
    'Nenhum item de array no índice <code>{{index}}</code> encontrado no caminho <code>{{path}}</code>',
  /** Error text shown when form is unable to find an array item at a given keyed path */
  'form.error.no-array-item-at-key':
    'Nenhum item de array com `_key` <code>"{{key}}"</code> encontrado no caminho <code>{{path}}</code>',
  /** The title above the error call stack output related to the crash */
  'form.error.unhandled-runtime-error.call-stack.title': 'Pilha de Chamadas:',
  /** The title above the error component stack provided by React's underlying ErrorBoundary component */
  'form.error.unhandled-runtime-error.component-stack.title': 'Pilha de Componentes:',
  /** The error message for the unhandled error that crashed the Input component during render */
  'form.error.unhandled-runtime-error.error-message': 'Erro: {{message}}',
  /** The title for the error card rendered inside a field in place of a crashing input */
  'form.error.unhandled-runtime-error.title': 'Erro de Tempo de Execução Não Tratado',
  /** Tooltip / accessible label for the field actions overflow menu button */
  'form.field.actions-menu.title': 'Ações do campo',
  /** Form field deprecated label */
  'form.field.deprecated-label': 'obsoleto',
  /** Fallback title shown above field if it has no defined title */
  'form.field.untitled-field-label': 'Sem título',
  /** Accessibility label for the icon that indicates the field has a validation error */
  'form.validation.has-error-aria-label': 'Possui erro',
  /** Accessibility label for the icon that indicates the field has validation information */
  'form.validation.has-info-aria-label': 'Possui informação',
  /** Accessibility label for the icon that indicates the field has a validation warning */
  'form.validation.has-warning-aria-label': 'Possui aviso',
  'form.validation.summary.errors-count_many': undefined, // '{{count}} errors'
  /** Text shown when summarizing validation information, when the field has one or more errors */
  'form.validation.summary.errors-count_one': '{{count}} erro',
  'form.validation.summary.errors-count_other': '{{count}} erros',
  'form.validation.summary.warnings-count_many': undefined, // '{{count}} warnings'
  /** Text shown when summarizing validation information, when the field has one or more warnings */
  'form.validation.summary.warnings-count_one': '{{count}} aviso',
  'form.validation.summary.warnings-count_other': '{{count}} avisos',

  'free-trial.tooltip.days-count_many': undefined, // '{{count}} days left in trial'
  /** Tooltip for free trial navbar button indicating remaining days */
  'free-trial.tooltip.days-count_one': '{{count}} dia restante no período de teste',
  'free-trial.tooltip.days-count_other': '{{count}} dias restantes no período de teste',
  /** Tooltip for free trial navbar button, once trial has ended */
  'free-trial.tooltip.trial-finished': 'Atualize seu projeto',

  /**
   * Label for "contact sales" call to action
   * These are titles for fallback links in the event the help & resources endpoint isn't able to be fetched
   */
  'help-resources.action.contact-sales': 'Contactar vendas',
  /**
   * Label for "help and support" call to action
   * These are titles for fallback links in the event the help & resources endpoint isn't able to be fetched
   */
  'help-resources.action.help-and-support': 'Ajuda e suporte',
  /**
   * Label for "join our community" call to action
   * These are titles for fallback links in the event the help & resources endpoint isn't able to be fetched
   */
  'help-resources.action.join-our-community': 'Junte-se à nossa comunidade',
  /** Information for what the latest sanity version is */
  'help-resources.latest-sanity-version': 'A última versão é {{latestVersion}}',
  /** Text for link to register a studio */
  'help-resources.register-studio': 'Registrar estúdio',
  /** Explains the command in the dialog that "Register studio" opens */
  'help-resources.register-studio-dialog.description':
    'Execute este comando na pasta do projeto do studio. Ele registra o studio no seu projeto, o adiciona ao Dashboard e implanta seu schema.',
  /** Link to the docs from the dialog that "Register studio" opens */
  'help-resources.register-studio-dialog.learn-more': 'Saiba mais sobre o registro de studios',
  /** Title of the dialog that "Register studio" opens */
  'help-resources.register-studio-dialog.title': 'Registrar este studio',
  /** Name of the sanity studio */
  'help-resources.studio': 'Sanity Studio',
  /** Menu item for registered studios (i.e. copies app id) */
  'help-resources.studio-app-id': 'ID do aplicativo',
  /** Menu item for reloading Studio to update */
  'help-resources.studio-auto-update-now': 'Recarregar para atualizar para a v{{newVersion}}',
  /** Information for what studio version the current studio is running */
  'help-resources.studio-version': 'Versão do Sanity Studio {{studioVersion}}',
  /** Subtitle for the studio version menu item when the running or pinned version is deprecated */
  'help-resources.studio-version-deprecated': 'A v{{version}} está obsoleta',
  /** Title for help and resources menus */
  'help-resources.title': 'Ajuda e recursos',
  /** Label for studio's which are up to date */
  'help-resources.up-to-date': 'Atualizado',
  /** Version text */
  'help-resources.version': 'v{{version}}',

  /** Accessibility label for the close button of the incoming references inspector */
  'incoming-references.close-button-aria-label': 'Fechar referências de entrada',
  /**Incoming references inspector title */
  'incoming-references.title': 'Referências de entrada',

  /** Text for button to cancel an ongoing upload */
  'input.files.common.cancel-upload': 'Cancelar',
  /** Text for menuitem upload button default asset source */
  'input.files.common.upload-placeholder.file-input-button.default-source.badge': 'Padrão',
  /** Text for file input button in upload placeholder */
  'input.files.common.upload-placeholder.file-input-button.text': 'Carregar',
  /** Uploading <FileName/> */
  'input.files.common.upload-progress': 'Carregando <FileName/>',
  /** The referenced document cannot be opened, because the URL failed to be resolved */
  'input.reference.document-cannot-be-opened.failed-to-resolve-url':
    'Este documento não pode ser aberto (não foi possível resolver a URL para o Studio)',

  /** Label for adding item after a specific array item */
  'inputs.array.action.add-after': 'Adicionar item depois',
  /** Label for adding item before a specific array item */
  'inputs.array.action.add-before': 'Adicionar item antes',
  /** Label for adding array item action when the schema allows for only one schema type */
  'inputs.array.action.add-item': 'Adicionar item',
  /**
   * Label for adding one array item action when the schema allows for multiple schema types,
   * eg. will prompt the user to select a type once triggered
   */
  'inputs.array.action.add-item-select-type': 'Adicionar item...',
  /** Label for copying an array item  */
  'inputs.array.action.copy': 'Copiar',
  /** Array drag handle button tooltip */
  'inputs.array.action.drag.tooltip': 'Arraste para reordenar',
  /** Label for duplicating an array item  */
  'inputs.array.action.duplicate': 'Duplicar',
  /** Label for editing the item of a specific type, eg "Edit Person" */
  'inputs.array.action.edit': 'Editar {{itemTypeTitle}}',
  /** Tooltip text explaining why adding items is disabled when array max is reached */
  'inputs.array.action.max-reached': 'Número máximo de itens atingido',
  /** Label for removing an array item action  */
  'inputs.array.action.remove': 'Remover',
  /** Label for removing action when an array item has an error  */
  'inputs.array.action.remove-invalid-item': 'Remover',
  /** Label for expanding a collapsed array to show every item */
  'inputs.array.action.show-all-items_many': undefined, // 'Show all {{count}} items'
  /** Label for expanding a collapsed array to show every item */
  'inputs.array.action.show-all-items_one': 'Mostrar 1 item',
  /** Label for expanding a collapsed array to show every item */
  'inputs.array.action.show-all-items_other': 'Mostrar todos os {{count}} itens',
  /** Label for collapsing an expanded array back to a limited number of items */
  'inputs.array.action.show-fewer-items': 'Mostrar menos itens',
  /** Label for viewing the item of a specific type, eg "View Person" */
  'inputs.array.action.view': 'Ver {{itemTypeTitle}}',
  /** Error description for the array item tooltip that explains that the current item can still be moved or deleted but not edited since the schema definition is not found */
  'inputs.array.error.can-delete-but-no-edit-description':
    'Você ainda pode mover ou deletar este item, mas ele não pode ser editado já que a definição do esquema para o seu tipo não foi encontrada.',
  /** Error description for toast when array could not resolve the initial value */
  'inputs.array.error.cannot-resolve-initial-value-description':
    'Não foi possível resolver o valor inicial para o tipo: {{schemaTypeTitle}}: {{errorMessage}}.',
  /** Error label for toast when array could not resolve the initial value */
  'inputs.array.error.cannot-resolve-initial-value-title':
    'Não foi possível resolver o valor inicial para o tipo: {{schemaTypeTitle}}: {{errorMessage}}.',
  /** Error label for toast when trying to upload multiple array items of a type that cannot be converted to array */
  'inputs.array.error.cannot-upload-unable-to-convert_many': undefined, // 'The following items can\'t be uploaded because there\'s no known conversion from content types to array item:'
  /** Error label for toast when trying to upload one array item of a type that cannot be converted to array */
  'inputs.array.error.cannot-upload-unable-to-convert_one':
    'O seguinte item não pode ser carregado porque não há conversão conhecida de tipo de conteúdo para item de array:',
  /** Error label for toast when trying to upload multiple array items of a type that cannot be converted to array */
  'inputs.array.error.cannot-upload-unable-to-convert_other':
    'Os seguintes itens não podem ser carregados porque não há conversão conhecida de tipos de conteúdo para item de array:',
  /** Error description for the array item tooltip that explains that the current type item is not valid for the list  */
  'inputs.array.error.current-schema-not-declare-description':
    'O esquema atual não declara itens do tipo <code>{{typeName}}</code> como válidos para esta lista. Isso pode significar que o tipo foi removido como um item válido, ou que alguém adicionou ao seu próprio esquema local que ainda não está implantado.',
  /** Error description to show how the item is being represented in the json format */
  'inputs.array.error.json-representation-description': 'Representação JSON deste item:',
  /** Error description for the array item tooltip that explains what the error means with more context */
  'inputs.array.error.type-is-incompatible-prompt':
    'Item do tipo <code>{{typeName}}</code> não é válido para esta lista',
  /** Error title for when an item type within an array input is incompatible, used in the tooltip */
  'inputs.array.error.type-is-incompatible-title': 'Por que isto está acontecendo?',
  /** Error label for unexpected errors in the Array Input */
  'inputs.array.error.unexpected-error': 'Erro Inesperado: {{error}}',
  /** Label for the array insert menu all items filter  */
  'inputs.array.insert-menu.filter.all-items': 'Todos',
  /** Label for when the array insert menu search shows no items */
  'inputs.array.insert-menu.search.no-results': 'Nenhum item encontrado',
  /** Placeholder for the array insert menu search field */
  'inputs.array.insert-menu.search.placeholder': 'Pesquisar',
  /** Tooltip for the array insert menu grid view toggle */
  'inputs.array.insert-menu.toggle-grid-view.tooltip': 'Alternar para visualização em grade',
  /** Tooltip for the array insert menu list view toggle */
  'inputs.array.insert-menu.toggle-list-view.tooltip': 'Alternar para visualização em lista',
  /** Label for when the array input doesn't have any items */
  'inputs.array.no-items-label': 'Sem itens',
  /** Label for read only array fields */
  'inputs.array.read-only-label': 'Este campo é somente leitura',
  /** Label for when the array input is resolving the initial value for the item */
  'inputs.array.resolving-initial-value': 'Resolvendo valor inicial…',
  /** Tooltip content when boolean input is disabled */
  'inputs.boolean.disabled': 'Desativado',
  /** Warning label when selected datetime is in the past */
  'inputs.dateTime.past-date-warning': 'Selecione uma data no futuro.',
  /** Placeholder value for datetime input */
  'inputs.datetime.placeholder': 'ex.: {{example}}',
  /** Acessibility label for button to open file options menu */
  'inputs.file.actions-menu.file-options.aria-label': 'Abrir menu de opções de arquivo',
  /** Unknown member kind: `{{kind}}` */
  'inputs.file.error.unknown-member-kind': 'Tipo de membro desconhecido: {{kind}}',
  /** The value of this field is not a valid file. Resetting this field will let you choose a new file. */
  'inputs.file.invalid-file-warning.description':
    'O valor deste campo não é um arquivo válido. Redefinir este campo permitirá que você escolha um novo arquivo.',
  /** Reset value */
  'inputs.file.invalid-file-warning.reset-button.text': 'Redefinir valor',
  /** Invalid file value */
  'inputs.file.invalid-file-warning.title': 'Valor de arquivo inválido',
  /** The upload could not be completed at this time. */
  'inputs.file.upload-failed.description': 'O upload não pôde ser concluído neste momento.',
  /** Upload failed */
  'inputs.file.upload-failed.title': 'Falha no upload',
  /** Private access policy badge label */
  'inputs.files.common.access-policy.private.label': 'Ativo privado',
  /** Private access policy badge tooltip */
  'inputs.files.common.access-policy.private.tooltip': 'Acesso CDN limitado a URLs assinadas',
  /** Clear field */
  'inputs.files.common.actions-menu.clear-field.label': 'Limpar campo',
  /** Copy URL */
  'inputs.files.common.actions-menu.copy-url.label': 'Copiar URL',
  /** Download */
  'inputs.files.common.actions-menu.download.label': 'Baixar',
  /** The URL is copied to the clipboard */
  'inputs.files.common.actions-menu.notification.url-copied':
    'A URL foi copiada para a área de transferência',
  /** Open in source */
  'inputs.files.common.actions-menu.open-in-source.label': 'Abrir em {{sourceName}}',
  /** Replace */
  'inputs.files.common.actions-menu.replace.label': 'Substituir',
  /** Upload */
  'inputs.files.common.actions-menu.upload.label': 'Carregar',
  /** Drop to upload */
  'inputs.files.common.drop-message.drop-to-upload': 'Solte para carregar',
  /** Drop to upload `{{count}}` files */
  'inputs.files.common.drop-message.drop-to-upload-multi_many': undefined, // 'Drop to upload {{count}} files'
  /** Drop to upload `{{count}}` file */
  'inputs.files.common.drop-message.drop-to-upload-multi_one':
    'Solte para carregar {{count}} arquivo',
  /** Drop to upload `{{count}}` files */
  'inputs.files.common.drop-message.drop-to-upload-multi_other':
    'Solte para carregar {{count}} arquivos',
  /** Can't upload any of these files here */
  'inputs.files.common.drop-message.drop-to-upload.no-accepted-file-message_many': undefined, // 'Can\'t upload any of these files here'
  /** Can't upload this file here */
  'inputs.files.common.drop-message.drop-to-upload.no-accepted-file-message_one':
    'Não é possível carregar este arquivo aqui',
  /** Can't upload any of these files here */
  'inputs.files.common.drop-message.drop-to-upload.no-accepted-file-message_other':
    'Não é possível carregar nenhum desses arquivos aqui',
  /** `{{count}}` files can't be uploaded here */
  'inputs.files.common.drop-message.drop-to-upload.rejected-file-message_many': undefined, // '{{count}} files can\'t be uploaded here'
  /** `{{count}}` file can't be uploaded here */
  'inputs.files.common.drop-message.drop-to-upload.rejected-file-message_one':
    '{{count}} arquivo não pode ser carregado aqui',
  /** `{{count}}` files can't be uploaded here */
  'inputs.files.common.drop-message.drop-to-upload.rejected-file-message_other':
    '{{count}} arquivos não podem ser carregados aqui',
  'inputs.files.common.placeholder.cannot-upload-some-files_many': undefined, // 'Cannot upload {{count}} files'
  /** Cannot upload `{{count}}` files */
  'inputs.files.common.placeholder.cannot-upload-some-files_one': 'Não é possível carregar arquivo',
  'inputs.files.common.placeholder.cannot-upload-some-files_other':
    'Não é possível carregar {{count}} arquivos',
  /** Drag or paste type here */
  'inputs.files.common.placeholder.drag-or-paste-to-upload_file': 'Arraste ou cole o arquivo aqui',
  /** Drag or paste image here */
  'inputs.files.common.placeholder.drag-or-paste-to-upload_image': 'Arraste ou cole a imagem aqui',
  /** Drop to upload file */
  'inputs.files.common.placeholder.drop-to-upload_file': 'Solte para carregar arquivo',
  /** Drop to upload image */
  'inputs.files.common.placeholder.drop-to-upload_image': 'Solte para carregar imagem',
  /** Read only */
  'inputs.files.common.placeholder.read-only': 'Somente leitura',
  /** Select asset source destination for files to upload */
  'inputs.files.common.placeholder.select-asset-source-upload-destination': 'Enviar arquivos para:',
  /** Can't upload files here */
  'inputs.files.common.placeholder.upload-not-supported': 'Não é possível carregar arquivos aqui',
  /** Clear upload */
  'inputs.files.common.stale-upload-warning.clear': 'Limpar carregamento',
  /** An upload has made no progress for at least `{{staleThresholdMinutes}}` minutes and likely got interrupted. You can safely clear the incomplete upload and try uploading again. */
  'inputs.files.common.stale-upload-warning.description':
    'Um carregamento não teve progresso por pelo menos {{staleThresholdMinutes}} minutos e provavelmente foi interrompido. Você pode limpar o carregamento incompleto com segurança e tentar carregar novamente.',
  /** Incomplete upload */
  'inputs.files.common.stale-upload-warning.title': 'Carregamento incompleto',
  /** Select file */
  'inputs.files.select-dialog.title': 'Selecionar ficheiro para "{{targetTitle}}"',
  /** Tooltip text for action to crop image */
  'inputs.image.actions-menu.crop-image-tooltip': 'Cortar imagem',
  /** Accessibility label for button to open image edit dialog */
  'inputs.image.actions-menu.edit-details.aria-label': 'Abrir diálogo de edição de imagem',
  /** Accessibility label for button to open image options menu */
  'inputs.image.actions-menu.options.aria-label': 'Abrir menu de opções de imagem',
  /** Cannot upload this file here */
  'inputs.image.drag-overlay.cannot-upload-here': 'Não é possível carregar este arquivo aqui',
  /** Drop image to upload */
  'inputs.image.drag-overlay.drop-to-upload-image': 'Solte a imagem para carregar',
  /** This field is read only */
  'inputs.image.drag-overlay.this-field-is-read-only': 'Este campo é somente leitura',
  /** Image could not be loaded due to possible access restrictions */
  'inputs.image.error.possible-access-restriction':
    'Não foi possível carregar a imagem. Isso pode ser devido a restrições de acesso.',
  /** Unknown member kind: `{{kind}}` */
  'inputs.image.error.unknown-member-kind': 'Tipo de membro desconhecido: {{kind}}',
  /** Edit hotspot and crop */
  'inputs.image.hotspot-dialog.title': 'Editar ponto focal e cortar',
  /** The value of this field is not a valid image. Resetting this field will let you choose a new image. */
  'inputs.image.invalid-image-warning.description':
    'O valor deste campo não é uma imagem válida. Redefinir este campo permitirá que você escolha uma nova imagem.',
  /** Reset value */
  'inputs.image.invalid-image-warning.reset-button.text': 'Redefinir valor',
  /** Invalid image value */
  'inputs.image.invalid-image-warning.title': 'Valor de imagem inválido',
  /** Preview of uploaded image */
  'inputs.image.preview-uploaded-image': 'Pré-visualização da imagem carregada',
  /** Select image */
  'inputs.image.select-dialog.title': 'Selecionar imagem para "{{targetTitle}}"',
  /** The upload could not be completed at this time. */
  'inputs.image.upload-error.description': 'Não foi possível completar o upload neste momento.',
  /** Upload failed */
  'inputs.image.upload-error.title': 'Falha no upload',
  /** Adjust the rectangle to crop image. Adjust the circle to specify the area that should always be visible. */
  'inputs.imagetool.description':
    'Ajuste o retângulo para recortar a imagem. Ajuste o círculo para especificar a área que sempre deve estar visível.',
  /** Error: `{{errorMessage}}` */
  'inputs.imagetool.load-error': 'Erro: {{errorMessage}}',
  /** Hotspot & Crop */
  'inputs.imagetool.title': 'Hotspot & Crop',
  /** Warnings displayed to developers when using the crop/hotspot tool on vector images, notifying them that crops/hotspot are not respected when serving the image in vector format. For the crop/hotspot to apply, images must be served in a raster format such as JPG or PNG, by appending eg `fm=jpg` to the image url, or calling `format('jpg')` if using `@sanity/image-url` */
  'inputs.imagetool.vector-warning.developer-info':
    "O Asset Pipeline não suporta hotspot e crop para formatos vetoriais. Para habilitar hotspot & crop, exporte esta imagem para qualquer um dos formatos raster suportados. Por exemplo: <code>fm=jpg</code> para a <ImageUrlDocumentationLink>URL da imagem</ImageUrlDocumentationLink> ou chame <code>.format('png')</code> com <ImageUrlPackageDocumentationLink>@sanity/image-url</ImageUrlPackageDocumentationLink>.",
  /** See developer info */
  'inputs.imagetool.vector-warning.expand-developer-info': 'Ver informações para desenvolvedores',
  /** Gotcha: Serving vector images with hotspot and crop from the Sanity Image API */
  'inputs.imagetool.vector-warning.title':
    'Aviso: Hotspot e crop podem não ser aplicados a esta imagem onde ela é apresentada.',
  /** Convert to `{{targetType}}` */
  'inputs.invalid-value.convert-button.text': 'Converter para <code>{{targetType}}</code>',
  /** The current value (<code>`{{actualType}}`</code>) */
  'inputs.invalid-value.current-type': 'O valor atual (<code>{{actualType}}</code>)',
  /** The property value is stored as a value type that does not match the expected type. */
  'inputs.invalid-value.description':
    'O valor da propriedade está armazenado como um tipo de valor que não corresponde ao tipo esperado.',
  /** The value of this property must be of type <code>`{{validType}}`</code> according to the schema. */
  'inputs.invalid-value.details.description':
    'O valor desta propriedade deve ser do tipo <code>{{validType}}</code> de acordo com o esquema.',
  /** Only the following types are valid here according to schema: */
  'inputs.invalid-value.details.multi-type-description':
    'Apenas os seguintes tipos são válidos aqui de acordo com o esquema:',
  /** Mismatching value types typically occur when the schema has recently been changed. */
  'inputs.invalid-value.details.possible-reason':
    'Tipos de valor incompatíveis geralmente ocorrem quando o esquema foi recentemente alterado.',
  /** Developer info */
  'inputs.invalid-value.details.title': 'Informações para desenvolvedores',
  /** -- Invalid Value Input -- */
  /** Reset value */
  'inputs.invalid-value.reset-button.text': 'Resetar valor',
  /** Invalid property value */
  'inputs.invalid-value.title': 'Valor de propriedade inválido',
  /** Title for the "All fields" field group */
  'inputs.object.field-group-tabs.all-fields-title': 'Todos os campos',
  /** Aria label for the "Field groups" select control on smaller screens */
  'inputs.object.field-group-tabs.aria-label': 'Grupos de campos',
  /** Text shown in field group select for a group with error validation */
  'inputs.object.field-group-tabs.validation-error': 'erro',
  /** Text shown in field group select for a group with info validation */
  'inputs.object.field-group-tabs.validation-info': 'informação',
  /** Text shown in field group select for a group with warning validation */
  'inputs.object.field-group-tabs.validation-warning': 'aviso',
  /** Read-only field description */
  'inputs.object.unknown-fields.read-only.description':
    'Este campo é <strong>somente leitura</strong> de acordo com o esquema do documento e não pode ser desmarcado. Se você deseja poder desmarcar isso no Studio, certifique-se de remover o campo <code>readOnly</code> do tipo que o envolve no esquema.',
  /** Fallback description shown when the unknown reference preview cannot be loaded */
  'inputs.object.unknown-fields.reference.preview.unavailable':
    'Não foi possível carregar a pré-visualização para a referência "{{documentId}}".',
  /** Remove field */
  'inputs.object.unknown-fields.remove-field-button.text': 'Remover campo',
  'inputs.object.unknown-fields.warning.description_many': undefined, // 'Encountered {{count}} fields that are not defined in the schema.'
  /** Encountered `{{count}}` fields that are not defined in the schema. */
  'inputs.object.unknown-fields.warning.description_one':
    'Encontrado um campo que não está definido no esquema.',
  'inputs.object.unknown-fields.warning.description_other':
    'Encontrados {{count}} campos que não estão definidos no esquema.',
  'inputs.object.unknown-fields.warning.details.description_many': undefined, // 'These fields are not defined in the document’s schema, which could mean that the field definitions have been removed or that someone else has added them to their own local project and have not deployed their changes yet.'
  /** Detailed description of unknown field warning */
  'inputs.object.unknown-fields.warning.details.description_one':
    'Este campo não está definido no esquema, o que pode significar que a definição do campo foi removida ou que alguém adicionou ao seu próprio projeto local e ainda não implantou as mudanças.',
  'inputs.object.unknown-fields.warning.details.description_other':
    'Estes campos não estão definidos no esquema do documento, o que pode significar que as definições dos campos foram removidas ou que alguém os adicionou ao seu próprio projeto local e ainda não implantou as mudanças.',
  /** Developer info */
  'inputs.object.unknown-fields.warning.details.title': 'Informação para desenvolvedores',
  'inputs.object.unknown-fields.warning.title_many': undefined, // 'Unknown fields found'
  /** Unknown field found */
  'inputs.object.unknown-fields.warning.title_one': 'Campo desconhecido encontrado',
  'inputs.object.unknown-fields.warning.title_other': 'Campos desconhecidos encontrados',
  /** Collapse the editor to save screen space  */
  'inputs.portable-text.action.collapse-editor': 'Recolher editor',
  /** Aria label for action to edit an existing annotation */
  'inputs.portable-text.action.edit-annotation-aria-label': 'Editar anotação',
  /** Expand the editor to give more editing space */
  'inputs.portable-text.action.expand-editor': 'Expandir editor',
  /** Label label for action to insert a block of a given type (`{{typeName}}`) */
  'inputs.portable-text.action.insert-block': 'Inserir {{typeName}}',
  /** Accessibility label for action to insert a block of a given type (`{{typeName}}`) */
  'inputs.portable-text.action.insert-block-aria-label': 'Inserir {{typeName}} (bloco)',
  /** Label for action to insert an inline object of a given type (`{{typeName}}`) */
  'inputs.portable-text.action.insert-inline-object': 'Inserir {{typeName}}',
  /** Accessibility label for action to insert an inline object of a given type (`{{typeName}}`) */
  'inputs.portable-text.action.insert-inline-object-aria-label': 'Inserir {{typeName}} (em linha)',
  /** Aria label for action to remove an annotation */
  'inputs.portable-text.action.remove-annotation-aria-label': 'Remover anotação',
  /** Label for activate on focus with context of click and not focused */
  'inputs.portable-text.activate-on-focus-message_click': 'Clique para ativar',
  /** Label for activate on focus with context of click and focused */
  'inputs.portable-text.activate-on-focus-message_click-focused':
    'Clique ou pressione espaço para ativar',
  /** Label for activate on focus with context of tap and not focused */
  'inputs.portable-text.activate-on-focus-message_tap': 'Toque para ativar',
  /** Aria label for the annotation object */
  'inputs.portable-text.annotation-aria-label': 'Objeto de anotação',
  /** Title for dialog that allows editing an annotation */
  'inputs.portable-text.annotation-editor.title': 'Editar {{schemaType}}',
  /** Title of the default "link" annotation */
  'inputs.portable-text.annotation.link': 'Link',
  /** Aria label for the block object */
  'inputs.portable-text.block.aria-label': 'Objeto de bloco',
  /** Label for action to edit a block item, in the case where it is editable */
  'inputs.portable-text.block.edit': 'Editar',
  /** Accessibility label for the button that opens the actions menu on blocks */
  'inputs.portable-text.block.open-menu-aria-label': 'Abrir menu',
  /** Label for action to open a reference, in the case of block-level reference types */
  'inputs.portable-text.block.open-reference': 'Abrir referência',
  /** Label for action to remove a block item */
  'inputs.portable-text.block.remove': 'Remover',
  /** Label for action to view a block item, in the case where it is read-only and thus cannot be edited */
  'inputs.portable-text.block.view': 'Visualizar',
  /** Title of the "code" decorator */
  'inputs.portable-text.decorator.code': 'Código',
  /** Title of the "em" (emphasis) decorator */
  'inputs.portable-text.decorator.emphasis': 'Itálico',
  /** Title of the "strike-through" decorator */
  'inputs.portable-text.decorator.strike-through': 'Riscado',
  /** Title of the "strong" decorator */
  'inputs.portable-text.decorator.strong': 'Negrito',
  /** Title of the "underline" decorator */
  'inputs.portable-text.decorator.underline': 'Sublinhado',
  /** Placeholder text for when the editor is empty */
  'inputs.portable-text.empty-placeholder': 'Vazio',
  /** Aria label for the block object */
  'inputs.portable-text.inline-block.aria-label': 'Objeto em linha',
  /** Label for action to edit an inline object item */
  'inputs.portable-text.inline-object.edit': 'Editar objeto',
  /** Aria label for icon for action to edit an inline object item */
  'inputs.portable-text.inline-object.edit-aria-label': 'Editar objeto',
  /** Label for action to remove an inline object item */
  'inputs.portable-text.inline-object.remove': 'Remover objeto',
  /** Aria label for icon for action to remove an inline object item */
  'inputs.portable-text.inline-object.remove-aria-label': 'Remover objeto',
  /** Disclaimer text shown on invalid Portable Text value, when an action is available to unblock the user, but it is not guaranteed to be safe */
  'inputs.portable-text.invalid-value.action-disclaimer':
    'NOTA: Geralmente é seguro realizar a ação acima, mas se você estiver em dúvida, entre em contato com os responsáveis pela configuração do seu estúdio.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` has a child with key `{{childKey}}` of type `{{childType}}` which is not allowed by the schema definition */
  'inputs.portable-text.invalid-value.disallowed-child-type.action': 'Remova o objeto',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` has a child with key `{{childKey}}` of type `{{childType}}` which is not allowed by the schema definition */
  'inputs.portable-text.invalid-value.disallowed-child-type.description':
    'Criança com a chave {{childKey}} do bloco com a chave <code>{{key}}</code> é do tipo <code>{{childType}}</code>, o que não é permitido pelo esquema.',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` has a type (`{{typeName}}`) that is not an allowed block type for this field */
  'inputs.portable-text.invalid-value.disallowed-type.action': 'Remover o bloco',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` has a type (`{{typeName}}`) that is not an allowed block type for this field */
  'inputs.portable-text.invalid-value.disallowed-type.description':
    'O bloco com a chave <code>{{key}}</code> é do tipo <code>{{typeName}}</code>, que não é permitido pelo esquema.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` contains no children */
  'inputs.portable-text.invalid-value.empty-children.action': 'Insira um intervalo de texto vazio',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` contains no children */
  'inputs.portable-text.invalid-value.empty-children.description':
    'Bloco de texto com a chave <code>{{key}}</code> não tem intervalos de texto.',
  /** Label for the button to ignore invalid values in the Portable Text editor */
  'inputs.portable-text.invalid-value.ignore-button.text': 'Ignorar',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` has a `_type` property that is set to `block`, but the block type defined in schema has a different name (`{{expectedTypeName}}`) */
  'inputs.portable-text.invalid-value.incorrect-block-type.action':
    'Usar tipo <code>{{expectedTypeName}}</code>',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` has a `_type` property that is set to `block`, but the block type defined in schema has a different name (`{{expectedTypeName}}`) */
  'inputs.portable-text.invalid-value.incorrect-block-type.description':
    'O bloco com a chave <code>{{key}}</code> tem um nome de tipo inválido. De acordo com o esquema, deveria ser <code>{{expectedTypeName}}</code>.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` has a span with key `{{childKey}}` that has a missing or invalid `text` property */
  'inputs.portable-text.invalid-value.invalid-span-text.action': 'Defina um valor de texto vazio',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` has a span with key `{{childKey}}` that has a missing or invalid `text` property */
  'inputs.portable-text.invalid-value.invalid-span-text.description':
    'Intervalo com a chave {{childKey}} do bloco com a chave <code>{{key}}</code> tem uma propriedade <code>text</code> ausente ou inválida.',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` is missing a `_type` property, but seems to be a block of type `{{expectedTypeName}}` */
  'inputs.portable-text.invalid-value.missing-block-type.action':
    'Usar tipo <code>{{expectedTypeName}}</code>',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` is missing a `_type` property, but seems to be a block of type `{{expectedTypeName}}` */
  'inputs.portable-text.invalid-value.missing-block-type.description':
    'O bloco com a chave <code>{{key}}</code> está faltando um nome de tipo. De acordo com o esquema, deveria ser <code>{{expectedTypeName}}</code>.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` has a child at `{{index}}` which is missing `_key` property */
  'inputs.portable-text.invalid-value.missing-child-key.action': 'Atribua uma chave aleatória',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` has a child at `{{index}}` which is missing `_key` property */
  'inputs.portable-text.invalid-value.missing-child-key.description':
    'Criança no índice <code>{{index}}</code> do bloco com a chave <code>{{key}}</code> está faltando a propriedade <code>_key</code>.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` has a child with key `{{childKey}}` which is missing a `_type` property */
  'inputs.portable-text.invalid-value.missing-child-type.action': 'Remova o objeto',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` has a child with key `{{childKey}}` which is missing a `_type` property */
  'inputs.portable-text.invalid-value.missing-child-type.description':
    'Criança com a chave {{childKey}} do bloco com a chave <code>{{key}}</code> está faltando a propriedade <code>_type</code>.',
  /** Action presented when the Portable Text field value is invalid, when child at `{{index}}` is missing the required `_key` property */
  'inputs.portable-text.invalid-value.missing-key.action': 'Atribuir chave aleatória',
  /** Text explaining that the Portable Text field value is invalid, when child at `{{index}}` is missing the required `_key` property */
  'inputs.portable-text.invalid-value.missing-key.description':
    'O bloco no índice <code>{{index}}</code> está faltando a propriedade obrigatória <code>_key</code>.',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` has a missing or invalid `children` property */
  'inputs.portable-text.invalid-value.missing-or-invalid-children.action': 'Remova o bloco',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` has a missing or invalid `children` property */
  'inputs.portable-text.invalid-value.missing-or-invalid-children.description':
    'Bloco de texto com a chave <code>{{key}}</code> tem uma propriedade `children` inválida ou ausente.',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` has a missing or invalid `markDefs` property */
  'inputs.portable-text.invalid-value.missing-or-invalid-markdefs.action': 'Adicione a propriedade',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` has a missing or invalid `markDefs` property */
  'inputs.portable-text.invalid-value.missing-or-invalid-markdefs.description':
    'Bloco de texto com a chave <code>{{key}}</code> tem uma propriedade `markDefs` inválida ou ausente.',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` is missing a `_type` property  */
  'inputs.portable-text.invalid-value.missing-type.action': 'Remover o bloco',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` is missing a `_type` property  */
  'inputs.portable-text.invalid-value.missing-type.description':
    'O bloco com a chave <code>{{key}}</code> está faltando um nome de tipo.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` contains a non-object child at index `{{index}}` */
  'inputs.portable-text.invalid-value.non-object-child.action': 'Remova o item',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` contains a non-object child at index `{{index}}` */
  'inputs.portable-text.invalid-value.non-object-child.description':
    'Criança no índice <code>{{index}}</code> do bloco com a chave <code>{{key}}</code> não é um objeto.',
  /** Action presented when the Portable Text field value is invalid, when the Portable Text field is not an array, or the array is empty */
  'inputs.portable-text.invalid-value.not-an-array.action': 'Desconfigurar o valor',
  /** Text explaining that the Portable Text field value is invalid, when the Portable Text field is not an array, or the array is empty */
  'inputs.portable-text.invalid-value.not-an-array.description':
    'O valor deve ser um array de blocos de Portable Text, ou indefinido.',
  /** Action presented when the Portable Text field value is invalid, when child at `{{index}}` is not an object */
  'inputs.portable-text.invalid-value.not-an-object.action': 'Remover item',
  /** Text explaining that the Portable Text field value is invalid, when child at `{{index}}` is not an object */
  'inputs.portable-text.invalid-value.not-an-object.description':
    'O item em <code>{{index}}</code> não é um objeto.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` contains marks (`{{orphanedMarks}}`) that are not supported by the current schema */
  'inputs.portable-text.invalid-value.orphaned-marks.action': 'Remova as marcas não permitidas',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` contains marks (`{{orphanedMarks}}`) that are not supported by the current schema */
  'inputs.portable-text.invalid-value.orphaned-marks.description':
    'Bloco de texto com a chave <code>{{key}}</code> contém marcas <code>({{orphanedMarks, list}})</code> que não são permitidas pelo esquema.',
  /** Title for the alert indicating that the Portable Text field has an invalid value */
  'inputs.portable-text.invalid-value.title': 'Valor inválido de Portable Text',
  /** Title of "bulleted" list type */
  'inputs.portable-text.list-type.bullet': 'Lista com marcadores',
  /** Title of numbered list type */
  'inputs.portable-text.list-type.number': 'Lista numerada',
  /** Title of the "h1" block style */
  'inputs.portable-text.style.h1': 'Cabeçalho 1',
  /** Title of the "h2" block style */
  'inputs.portable-text.style.h2': 'Cabeçalho 2',
  /** Title of the "h3" block style */
  'inputs.portable-text.style.h3': 'Cabeçalho 3',
  /** Title of the "h4" block style */
  'inputs.portable-text.style.h4': 'Cabeçalho 4',
  /** Title of the "h5" block style */
  'inputs.portable-text.style.h5': 'Cabeçalho 5',
  /** Title of the "h6" block style */
  'inputs.portable-text.style.h6': 'Cabeçalho 6',
  /** Title shown when multiple blocks of varying styles is selected */
  'inputs.portable-text.style.multiple': 'Múltiplos',
  /** Title of fallback when no style is given for a block */
  'inputs.portable-text.style.none': 'Sem estilo',
  /** Title of the "normal" block style */
  'inputs.portable-text.style.normal': 'Normal',
  /** Title of the "quote" block style */
  'inputs.portable-text.style.quote': 'Citação',
  /** Label for the table lane that appends a column */
  'inputs.portable-text.table.add-column': 'Adicionar coluna no final',
  /** Label for the table lane that appends a row */
  'inputs.portable-text.table.add-row': 'Adicionar linha no final',
  /** Aria label for a table column's drag/select handle */
  'inputs.portable-text.table.column-handle': 'Alça de coluna',
  /** Label for the trash chip that deletes the selected column */
  'inputs.portable-text.table.delete-column': 'Excluir coluna',
  /** Label for the trash chip that deletes the selected row */
  'inputs.portable-text.table.delete-row': 'Excluir linha',
  /** Label for the table menu item that deletes the table */
  'inputs.portable-text.table.delete-table': 'Excluir tabela',
  /** Label for the table menu's header row toggle */
  'inputs.portable-text.table.header-row': 'Linha de cabeçalho',
  /** Aria label for the dots that insert a row or column at a boundary */
  'inputs.portable-text.table.insert-here': 'Inserir aqui',
  /** Aria label for the table menu button */
  'inputs.portable-text.table.menu-aria-label': 'Opções da tabela',
  /** Aria label for a table row's drag/select handle */
  'inputs.portable-text.table.row-handle': 'Alça da linha',
  /** Label for the table menu item that selects the whole table */
  'inputs.portable-text.table.select-table': 'Selecionar tabela',
  /** Tooltip on text whose annotation type is not defined in the schema */
  'inputs.portable-text.unknown-value.annotation': 'Anotação não definida no schema: {{name}}',
  /** Tooltip on a block whose list type is not defined in the schema */
  'inputs.portable-text.unknown-value.list-item': 'Tipo de lista não definido no schema: {{name}}',
  /** Tooltip on text carrying a mark that is not defined in the schema */
  'inputs.portable-text.unknown-value.mark': 'Marca não definida no schema: {{name}}',
  /** Tooltip on a block whose style is not defined in the schema */
  'inputs.portable-text.unknown-value.style': 'Estilo não definido no schema: {{name}}',
  /** Label for action to clear the current value of the reference field */
  'inputs.reference.action.clear': 'Limpar',
  /** Label for action to copy the current item (used within arrays) */
  'inputs.reference.action.copy': 'Copiar',
  /** Label for action to create a new document from the reference input */
  'inputs.reference.action.create-new-document': 'Criar novo',
  /** Label for action to create a new document from the reference input, when there are multiple templates or document types to choose from */
  'inputs.reference.action.create-new-document-select': 'Criar novo…',
  /** Label for action to duplicate the current item to a new item (used within arrays) */
  'inputs.reference.action.duplicate': 'Duplicar',
  /** Label for action that opens the referenced document in a new tab */
  'inputs.reference.action.open-in-new-tab': 'Abrir em nova aba',
  /** Label for action to remove the reference from an array */
  'inputs.reference.action.remove': 'Remover',
  /** Label for action to replace the current value of the field */
  'inputs.reference.action.replace': 'Substituir',
  /** Label for action to cancel a previously initiated replace action  */
  'inputs.reference.action.replace-cancel': 'Cancelar substituição',
  /** The cross-dataset reference field currently has a reference, but the feature has been disabled since it was created. This explains what can/cannot be done in its current state. */
  'inputs.reference.cross-dataset.feature-disabled-actions':
    'Você ainda pode limpar a referência existente deste campo, mas não poderá ser alterada para um documento diferente enquanto o recurso estiver desativado.',
  /** A cross-dataset reference field exists but the feature has been disabled. A <DocumentationLink> component is available. */
  'inputs.reference.cross-dataset.feature-disabled-description':
    'Este recurso foi desativado. Leia como ativá-lo em <DocumentationLink>a documentação</DocumentationLink>.',
  /** Title for a warning telling the user that the current project does not have the "cross dataset references" feature */
  'inputs.reference.cross-dataset.feature-unavailable-title':
    'Recurso indisponível: Referência entre datasets',
  /** The cross-dataset reference points to a document with an invalid type  */
  'inputs.reference.cross-dataset.invalid-type':
    'O documento referenciado é de um tipo inválido ({{typeName}}) <JsonValue/>',
  /** The referenced document will open in a new tab (due to external studio) */
  'inputs.reference.document-opens-in-new-tab': 'Este documento será aberto em uma nova aba',
  /** Error title for when the document is unavailable (for any possible reason) */
  'inputs.reference.error.document-unavailable-title': 'Documento indisponível',
  /** Error title for when the referenced document failed to be loaded */
  'inputs.reference.error.failed-to-load-document-title':
    'Falha ao carregar o documento referenciado',
  /** Error title for when the reference search returned a document that is not an allowed type for the field */
  'inputs.reference.error.invalid-search-result-type-title':
    'A pesquisa retornou um tipo que não é válido para esta referência: "{{returnedType}}"',
  /** Error description for when the document referenced is not one of the types declared as allowed target types in schema */
  'inputs.reference.error.invalid-type-description':
    'O documento referenciado (<code>{{documentId}}</code>) é do tipo <code>{{actualType}}</code>. De acordo com o esquema, os documentos referenciados só podem ser do tipo <AllowedTypes />.',
  /** Error title for when the document referenced is not one of the types declared as allowed target types in schema */
  'inputs.reference.error.invalid-type-title': 'Documento de tipo inválido',
  /** Error description for when the user does not have permissions to read the referenced document */
  'inputs.reference.error.missing-read-permissions-description':
    'O documento referenciado não pôde ser acessado devido a permissões insuficientes',
  /** Error title for when the user does not have permissions to read the referenced document */
  'inputs.reference.error.missing-read-permissions-title': 'Permissões insuficientes',
  /** Error description for when the current reference value points to a document that does not exist (on weak references) */
  'inputs.reference.error.nonexistent-document-description':
    'O documento referenciado não existe (ID: <code>{{documentId}}</code>). Você pode remover a referência ou substituí-la por outro documento.',
  /** Error title for when the current reference value points to a document that does not exist (on weak references) */
  'inputs.reference.error.nonexistent-document-title': 'Não encontrado',
  /** Label for button that clears the reference when it points to a document that does not exist (on weak references) */
  'inputs.reference.error.nonexistent-document.clear-button-label': 'Limpar',
  /** Error title for when the search for a reference failed. Note that the message sent by the backend may not be localized. */
  'inputs.reference.error.search-failed-title': 'Falha na busca de referência',
  /** Label for when the GDR points to an invalid type  */
  'inputs.reference.global.invalid-type':
    'O documento referenciado é de um tipo inválido ({{typeName}})',
  /** Alternative text for the image shown in cross-dataset reference input */
  'inputs.reference.image-preview-alt-text': 'Pré-visualização da imagem do documento referenciado',
  /** Description for alert shown when a reference in a live-edit document is marked as being weak, the referenced document exists, AND the reference is supposed to be have been strengthened on publish */
  'inputs.reference.incomplete-reference.finalize-action-description':
    '<strong>{{referencedDocument}}</strong> está publicado e esta referência deve agora ser finalizada.',
  /** Title for alert shown when a reference in a live-edit document is marked as being weak, the referenced document exists, AND the reference is supposed to be have been strengthened on publish */
  'inputs.reference.incomplete-reference.finalize-action-title': 'Finalizar referência',
  /** Description for alert shown when a reference in a live-edit document points to a document that exists and has been published, but the reference is still marked as weak */
  'inputs.reference.incomplete-reference.strengthen-action-description':
    '<strong>{{referencedDocument}}</strong> está publicado e esta referência deve agora ser convertida para uma referência forte.',
  /** Title for alert shown when a reference in a live-edit document points to a document that exists and has been published, but the reference is still marked as weak */
  'inputs.reference.incomplete-reference.strengthen-action-title':
    'Converter para referência forte',
  /** Label for button that triggers the action that strengthen a reference */
  'inputs.reference.incomplete-reference.strengthen-button-label':
    'Converter para referência forte',
  /** Label for button that triggers a retry attempt for reference metadata  */
  'inputs.reference.metadata-error.retry-button-label': 'Tentar novamente',
  /** Title for alert shown when reference metadata fails to be loaded */
  'inputs.reference.metadata-error.title': 'Não foi possível carregar os metadados da referência',
  /** Message shown when no documents were found that matched the given search string */
  'inputs.reference.no-results-for-query':
    'Nenhum resultado para <strong>“{{searchTerm}}”</strong>',
  /** Text for tooltip showing when a document was edited, using relative time (eg "how long ago was it edited?") */
  'inputs.reference.preview.edited-at-time': 'Editado <RelativeTime/>',
  /** Accessibility label for icon indicating that document does _not_ have any unpublished changes */
  'inputs.reference.preview.has-no-unpublished-changes-aria-label': 'Sem edições não publicadas',
  /** Accessibility label for icon indicating that document has unpublished changes */
  'inputs.reference.preview.has-unpublished-changes-aria-label': 'Editado',
  /** Accessibility label for icon indicating that document does _not_ have a published version */
  'inputs.reference.preview.is-not-published-aria-label': 'Não publicado',
  /** Accessibility label for icon indicating that document has a published version */
  'inputs.reference.preview.is-published-aria-label': 'Publicado',
  /** Text for tooltip indicating that a document has no unpublished edits */
  'inputs.reference.preview.no-unpublished-edits': 'Sem edições não publicadas',
  /** Text for tooltip indicating that a document has not yet been published */
  'inputs.reference.preview.not-published': 'Não publicado',
  /** Text for tooltip showing when a document was published, using relative time (eg "how long ago was it published?") */
  'inputs.reference.preview.published-at-time': 'Publicado <RelativeTime/>',
  /** The referenced document no longer exist and might have been deleted (for weak references) */
  'inputs.reference.referenced-document-does-not-exist':
    'O documento referenciado já não existe e pode ter sido excluído (ID do documento: <code>{{documentId}}</code>).',
  /** The referenced document could not be displayed to the user because of insufficient permissions */
  'inputs.reference.referenced-document-insufficient-permissions':
    'O documento referenciado não pôde ser acessado devido a permissões insuficientes',
  /** Label for when the reference input is resolving the initial value for an item */
  'inputs.reference.resolving-initial-value': 'Resolvendo valor inicial…',
  /** Placeholder shown in a reference input with no current value */
  'inputs.reference.search-placeholder': 'Digite para pesquisar',
  /** Explanation of the consequences of leaving the reference as strong instead of weak */
  'inputs.reference.strength-mismatch.is-strong-consquences':
    'Não será possível excluir o documento de referência sem antes remover esta referência ou convertê-la para fraca.',
  /** Description for alert shown when a reference is supposed to be weak, but the actual value is strong */
  'inputs.reference.strength-mismatch.is-strong-description':
    'Esta referência é <em>forte</em>, mas de acordo com o esquema atual deveria ser <em>fraca</em>.',
  /** Explanation of the consequences of leaving the reference as weak instead of strong */
  'inputs.reference.strength-mismatch.is-weak-consquences':
    'Isso torna possível excluir o documento referenciado sem antes excluir esta referência, deixando este campo referenciando um documento inexistente.',
  /** Description for alert shown when a reference is supposed to be strong, but the actual value is weak */
  'inputs.reference.strength-mismatch.is-weak-description':
    'Esta referência é <em>fraca</em>, mas de acordo com o esquema atual deveria ser <em>forte</em>.',
  /** Label for button that triggers the action that strengthens a reference on strength mismatch */
  'inputs.reference.strength-mismatch.strengthen-button-label': 'Converter para referência forte',
  /** Title for alert shown when a reference is supposed to be weak/strong, but the actual value is the opposite of what it is supposed to be */
  'inputs.reference.strength-mismatch.title': 'Incompatibilidade de força da referência',
  /** Label for button that triggers the action that weakens a reference on strength mismatch */
  'inputs.reference.strength-mismatch.weaken-button-label': 'Converter para referência fraca',
  /** Label for action to clear the current value of the select field */
  'inputs.select.action.clear': 'Limpar',
  /** Action message for generating the slug */
  'inputs.slug.action.generate': 'Gerar',
  /** Loading message for when the input is actively generating a slug */
  'inputs.slug.action.generating': 'Gerando…',
  /** Error message for when the source to generate a slug from is missing */
  'inputs.slug.error.missing-source':
    'Fonte ausente. Verifique a fonte no tipo {{schemaType}} no esquema',
  /** Placeholder for an empty tag input */
  'inputs.tags.placeholder': 'Digite a tag e pressione ENTER…',
  /** Placeholder for an empty tag input on touch devices */
  'inputs.tags.placeholder_touch': 'Digite a tag…',
  /** Convert to `{{targetType}}` */
  'inputs.untyped-value.convert-button.text': 'Converter para <code>{{targetType}}</code>',
  /** Encountered an object value without a <code>_type</code> property. */
  'inputs.untyped-value.description':
    'Encontrado um valor de objeto sem a propriedade <code>_type</code>.',
  /** Either remove the <code>name</code> property of the object declaration, or set <code>_type</code> property on items. */
  'inputs.untyped-value.details.description':
    'Remova a propriedade <code>name</code> da declaração do objeto, ou defina a propriedade <code>_type</code> nos itens.',
  /** Current value (<code>object</code>): */
  'inputs.untyped-value.details.json-dump-prefix': 'Valor atual (<code>object</code>):',
  /** The following types are valid here according to schema: */
  'inputs.untyped-value.details.multi-type-description':
    'Os seguintes tipos são válidos aqui de acordo com o esquema:',
  /** Developer info */
  'inputs.untyped-value.details.title': 'Informações para desenvolvedores',
  /** Property value missing <code>_type</code> */
  'inputs.untyped-value.title': 'Valor da propriedade faltando <code>_type</code>',
  /** Unset value */
  'inputs.untyped-value.unset-item-button.text': 'Desconfigurar valor',
  /** Select video */
  'inputs.video.select-dialog.title': 'Selecionar vídeo para "{{targetTitle}}"',

  /** The fallback explanation if no context is provided */
  'insufficient-permissions-message.not-authorized-explanation':
    'Você não tem permissão para acessar este recurso.',
  /** The explanation when unable to create any document at all */
  'insufficient-permissions-message.not-authorized-explanation_create-any-document':
    'Você não tem permissão para criar um documento.',
  /** The explanation when unable to create a particular document */
  'insufficient-permissions-message.not-authorized-explanation_create-document':
    'Você não tem permissão para criar este documento.',
  /** The explanation when unable to create a particular type of document */
  'insufficient-permissions-message.not-authorized-explanation_create-document-type':
    'Você não tem permissão para criar este tipo de documento.',
  /** The explanation when unable to create a new reference in a document */
  'insufficient-permissions-message.not-authorized-explanation_create-new-reference':
    'Você não tem permissão para criar uma nova referência.',
  /** The explanation when unable to delete a particular document */
  'insufficient-permissions-message.not-authorized-explanation_delete-document':
    'Você não tem permissão para excluir este documento.',
  /** The explanation when unable to delete a schedule on scheduled publishing */
  'insufficient-permissions-message.not-authorized-explanation_delete-schedules':
    'Você não tem permissão para excluir agendamentos.',
  /** The explanation when unable to discard changes in a particular document */
  'insufficient-permissions-message.not-authorized-explanation_discard-changes':
    'Você não tem permissão para descartar as alterações neste documento.',
  /** The explanation when unable to duplicate a particular document */
  'insufficient-permissions-message.not-authorized-explanation_duplicate-document':
    'Você não tem permissão para duplicar este documento.',
  /** The explanation when unable to edit a schedule on scheduled publishing */
  'insufficient-permissions-message.not-authorized-explanation_edit-schedules':
    'Você não tem permissão para editar agendamentos.',
  /** The explanation when unable to execute a schedule on scheduled publishing */
  'insufficient-permissions-message.not-authorized-explanation_execute-schedules':
    'Você não tem permissão para executar agendamentos.',
  /** The explanation when unable to publish a particular document */
  'insufficient-permissions-message.not-authorized-explanation_publish-document':
    'Você não tem permissão para publicar este documento.',
  /** The explanation when unable to unpublish a particular document */
  'insufficient-permissions-message.not-authorized-explanation_unpublish-document':
    'Você não tem permissão para despublicar este documento.',
  /** Appears after the not-authorized message. Lists the current roles. */
  'insufficient-permissions-message.roles': 'Seus papéis: <Roles/>',
  /** The title for the insufficient permissions message component */
  'insufficient-permissions-message.title': 'Permissões insuficientes',

  /** Body of the logged-out banner shown above the login form for an unknown reason */
  'login.logged-out.generic': 'Sua sessão não é mais válida. Por favor, entre novamente.',
  /** Body of the logged-out banner shown above the login form when the session expired */
  'login.logged-out.session-expired': 'Sua sessão expirou. Por favor, entre novamente.',
  /** Title of the banner shown above the login form after the studio logs the user out */
  'login.logged-out.title': 'Você foi desconectado',
  /** Shown above the authorization server's reason when it refused the sign-in */
  'login.oauth.authorization-failed': 'Não foi possível iniciar sessão',
  /** Reference below the reason the sign-in was refused, with the OAuth error code the authorization server returned (eg `invalid_target`) */
  'login.oauth.error-code': 'Código de erro: {{code}}',
  /** Shown in place of the authorization server's reason when it refused to sign in to the workspace's project (`invalid_target`) */
  'login.oauth.invalid-target-hint':
    'Esta conta não tem acesso a este projeto, ou o projeto não permite iniciar sessão através deste Studio. Inicie sessão com outra conta ou contacte o administrador do projeto.',
  /** Button on the login screen of a Studio that signs in with OAuth */
  'login.oauth.sign-in': 'Iniciar sessão com Sanity',
  /** Shown above the reason when the Studio could not start signing in with OAuth */
  'login.oauth.sign-in-failed': 'Não foi possível começar a iniciar sessão',
  /** Heading on the login screen of a Studio that signs in with OAuth */
  'login.oauth.title': 'Inicie sessão para continuar',

  /** Unexpected error: `{{error}}` */
  'member-field-error.unexpected-error': 'Erro inesperado: {{error}}',

  /** Message shown in the releases and variants menus when the filter matches nothing. `{{filter}}` is the query. */
  'navbar.filter.no-matches': 'Nada corresponde a "{{filter}}"',
  /** Default option label when no variant is selected. */
  'navbar.variant.default': 'Padrão',
  /** Placeholder for the variant filter input in the dropdown. */
  'navbar.variant.filter-placeholder': 'Pesquisar definições de variantes…',
  /** New audience option label for the menu item dropdown in the variants selection menu. */
  'navbar.variant.menu.new-audience': 'Novo público',
  /** View all option label for the menu item dropdown in the variants selection menu. */
  'navbar.variant.menu.view-all': 'Ver todas as definições de variantes',
  /** Tooltip for the link that opens an audience's page from the variants selection menu. */
  'navbar.variant.menu.view-variant': 'Ver público',
  /** Accessible label for the link that opens an audience's page from the variants selection menu. */
  'navbar.variant.menu.view-variant-aria-label': 'Ver público {{title}}',

  /** Text shown in warning when browser is using HTTP1 to communicate with the Sanity API */
  'network-check.slow-protocol-warning.description':
    'Seu navegador está usando um protocolo HTTP desatualizado para se comunicar com o Sanity. Isso pode resultar em um desempenho substancialmente degradado.',
  /** Text for link that takes the user to the Sanity documentation to learn more about the HTTP1 issue */
  'network-check.slow-protocol-warning.learn-more-button.text': 'Saiba mais',
  /** Tooltip for the link that takes the user to the Sanity documentation about the HTTP1 issue */
  'network-check.slow-protocol-warning.learn-more-button.tooltip':
    'Abre a documentação da Sanity num novo separador',
  /** Text for link that takes the user to the Sanity documentation to learn more about the HTTP1 issue */
  'network-check.slow-protocol-warning.snooze-button.text': 'Não mostrar novamente nesta sessão',
  /** Title text for the warning dialog when browser is using HTTP1 to communicate with the Sanity API */
  'network-check.slow-protocol-warning.title': 'Você está com os freios acionados',

  /** Button label for "Create new document" button */
  'new-document.button': 'Criar',
  /**
   * Tooltip message displayed when hovering/activating the "Create new document" action,
   * when there are templates/types available for creation
   */
  'new-document.create-new-document-label': 'Novo documento…',
  /** Placeholder for the "filter" input within the new document menu */
  'new-document.filter-placeholder': 'Filtrar',
  /** Loading indicator text within the new document menu */
  'new-document.loading': 'Carregando…',
  /** Accessibility label for the list displaying options in the new document menu */
  'new-document.new-document-aria-label': 'Novo documento',
  /** Message for when there are no document type options in the new document menu */
  'new-document.no-document-types-found': 'Nenhum tipo de documento encontrado',
  /**
   * Tooltip message displayed when hovering/activating the "Create new document" action,
   * when there are no templates/types to create from
   */
  'new-document.no-document-types-label': 'Sem tipos de documento',
  /** Message for when no results are found for a specific search query in the new document menu */
  'new-document.no-results': 'Nenhum resultado para <strong>{{searchQuery}}</strong>',
  /** Aria label for the button that opens the "Create new document" popover/dialog */
  'new-document.open-dialog-aria-label': 'Criar novo documento',
  /** Title for "Create new document" dialog */
  'new-document.title': 'Criar novo documento',

  /** @deprecated Label for button that will make the browser reload when users' studio version is out-of-date */
  'package-version.new-package-available.reload-button': 'Recarregar',
  /** @deprecated Title of the alert for studio users when packages in their studio are out-of-date */
  'package-version.new-package-available.title': 'O Sanity Studio está pronto para ser atualizado!',

  /** Accessible name and tooltip for the button that clears the selected global perspective */
  'perspective.action.clear': 'Limpar seleção',

  /** Label for action to invite members to the current studio project */
  'presence.action.manage-members': 'Gerenciar membros',
  /** Accessibility label for presence menu button */
  'presence.aria-label': 'Quem está aqui',
  /** Message description for when no one else is currently present */
  'presence.no-one-else-description':
    'Convide pessoas para o projeto para ver o status online delas.',
  /** Message title for when no one else is currently present */
  'presence.no-one-else-title': 'Ninguém mais está aqui',
  /** Message for when a user is not in a document (displayed in the global presence menu) */
  'presence.not-in-a-document': 'Não está em um documento',
  /** Tooltip content text for presence menu button */
  'presence.tooltip-content': 'Quem está aqui',
  /** Tooltip text for document previews when one user is editing the document in a release */
  'presence.tooltip.one':
    '{{displayName}} está a editar este documento na release "{{releaseTitle}}" neste momento',
  /** Tooltip text for document previews when one user is editing a published or draft document */
  'presence.tooltip.one-without-release':
    '{{displayName}} está a editar este documento neste momento',
  /** Tooltip text for document previews when multiple users are editing the document */
  'presence.tooltip.other': undefined, // '{{count}} people are editing this document right now'
  /** Release title used in the document preview presence tooltip when the release has no title */
  'presence.tooltip.untitled-release': 'Sem título',

  /** Fallback title shown when a preview does not provide a title */
  'preview.default.title-fallback': 'Sem título',
  /** Fallback preview value for types that have "no value" (eg null, undefined) */
  'preview.fallback.no-value': '(sem valor)',
  /** Alternative text for image being shown while image is being uploaded, in previews */
  'preview.image.file-is-being-uploaded.alt-text': 'A imagem está sendo carregada',

  /** Compact relative time in the past, in days, eg "3 days ago" (plural) */
  'relative-time.compact.days-ago_many': undefined, // '{{count}} days ago'
  /** Compact relative time in the past, in days, eg "3 days ago" (singular) */
  'relative-time.compact.days-ago_one': 'há {{count}} dia',
  /** Compact relative time in the past, in days, eg "3 days ago" (plural) */
  'relative-time.compact.days-ago_other': 'há {{count}} dias',
  /** Compact relative time in the past, in hours, eg "3 hr ago" */
  'relative-time.compact.hours-ago': undefined, // '{{count}} hr ago'
  /** Compact relative time in the past, in minutes, eg "5 min ago" */
  'relative-time.compact.minutes-ago': undefined, // '{{count}} min ago'
  /** Compact relative time in the past, in months, eg "2 mo ago" */
  'relative-time.compact.months-ago': undefined, // '{{count}} mo ago'
  /** Compact relative time in the past, in weeks, eg "2 wk ago" */
  'relative-time.compact.weeks-ago': undefined, // '{{count}} wk ago'
  /** Compact relative time in the past, in years, eg "1 yr ago" */
  'relative-time.compact.years-ago': undefined, // '{{count}} yr ago'
  'relative-time.just-now': 'agora mesmo',

  /** Action message to add document to new release */
  'release.action.add-to-new-release': 'Adicionar ao release',
  /** Action message to add document to release */
  'release.action.add-to-release': 'Adicionar ao {{title}}',
  /** Tooltip message for document that is already added to release */
  'release.action.already-exists-in-release': 'Documento já existe no release',
  /** Action message for when document is already in release  */
  'release.action.already-in-release': 'Já está no release {{title}}',
  /** Action message for when you click to view all versions you can copy the current document to */
  'release.action.copy-to': 'Copiar versão para',
  /** Action message for creating new releases */
  'release.action.create-new': 'Novo release',
  /** Description for toast when version creation failed */
  'release.action.create-version.failure': 'Falha ao criar versão',
  /** Action message for deleting a scheduled publish */
  'release.action.delete-schedule': 'Excluir agendamento',
  /** Action message for when document is already in release  */
  'release.action.discard-version': 'Descartar versão',
  /** Description for toast when version discarding failed */
  'release.action.discard-version.failure': 'Falha ao descartar versão',
  /** Tooltip/label for the action that opens the release edit dialog on the detail page */
  'release.action.edit-details': 'Editar detalhes',
  /** Action message for editing the schedule of a scheduled publish */
  'release.action.edit-schedule': 'Editar agendamento',
  /** Action message for when a new release is created off an existing version, draft or published document */
  'release.action.new-release': 'Novo release',
  /** Explanation provided when releases can't be created because the workspace release limit has been reached */
  'release.action.new-release.limit-reached': undefined, // 'This workspace is limited to {{count}} release'
  'release.action.new-release.limit-reached_many': undefined, // 'This workspace is limited to {{count}} releases'
  'release.action.new-release.limit-reached_other':
    'Este espaço de trabalho está limitado a {{count}} releases',
  /** Action message for pausing a scheduled draft so it can be edited */
  'release.action.pause-to-edit': 'Pausar para editar',
  /** Tooltip message for not having permissions for creating new releases */
  'release.action.permission.error': 'Você não tem permissão para realizar esta ação',
  /** Action message for running a scheduled draft immediately */
  'release.action.publish-now': 'Publicar agora',
  /** Error message description for when a version is reverted from being unpublished */
  'release.action.revert-unpublish-version.failure.description':
    'Por favor, tente novamente ou verifique sua conexão. O documento ainda será despublicado ao lançar.',
  /** Error message title for when a version is reverted from being unpublished */
  'release.action.revert-unpublish-version.failure.title':
    'Falha ao reverter a configuração para despublicar ao lançar.',
  /** Action message description for when a version is reverted from being unpublished */
  'release.action.revert-unpublish-version.success.description':
    'Agora você pode editar esta versão.',
  /** Action message title for when a version is reverted from being unpublished */
  'release.action.revert-unpublish-version.success.title':
    'Revertido com sucesso a configuração para despublicar ao lançar.',
  /** Action message for scheduling a paused draft */
  'release.action.schedule-publish': 'Agendar publicação',
  /** Error message for when a version is set to be unpublished */
  'release.action.unpublish-version.failure':
    'Falha ao definir a versão para não ser publicada no release',
  /** Action message for when a version is set to be unpublished successfully */
  'release.action.unpublish-version.success':
    'Definido com sucesso <strong>{{title}}</strong> para não ser publicado no release',
  /** Action message for when the view release is pressed */
  'release.action.view-release': 'Visualizar release',
  /** Action message for when the view scheduled drafts is pressed */
  'release.action.view-scheduled-drafts': 'Ver rascunhos agendados',
  /** Label for banner when release is scheduled */
  'release.banner.scheduled-for-publishing-on': 'Agendado para publicação em {{date}}',
  /** Label for button to show other variants in the document perspective list */
  'release.chip.button.other-variants_many': undefined, // '+{{count}} variants'
  /** Label for button to show other variants in the document perspective list */
  'release.chip.button.other-variants_one': '+{{count}} variante',
  /** Label for button to show other variants in the document perspective list */
  'release.chip.button.other-variants_other': '+{{count}} variantes',
  /** Label for button to show other versions in the document perspective list */
  'release.chip.button.other-versions_many': undefined, // '+{{count}} versions'
  /** Label for button to show other versions in the document perspective list*/
  'release.chip.button.other-versions_one': '+{{count}} versão',
  /** Label for button to show other versions in the document perspective list */
  'release.chip.button.other-versions_other': '+{{count}} versões',
  /** Label for Draft chip in document header */
  'release.chip.draft': 'Rascunho',
  /** Label for Draft chip in global header */
  'release.chip.global.drafts': 'Rascunhos',
  /** Label for Published chip in document header */
  'release.chip.published': 'Publicado',
  /** Label for tooltip in chip when document is in an archived release */
  'release.chip.tooltip.archived': 'Este release está arquivado e não pode ser editado.',
  /** Label for tooltip in chip with the created date */
  'release.chip.tooltip.created-date': 'Criado {{date}}',
  /** Label for tooltip in draft chip when it's a live edit document */
  'release.chip.tooltip.draft-disabled.live-edit':
    'Este documento está no modo de edição ao vivo, rascunhos estão desativados',
  /** Label for tooltip in chip with the lasted edited date */
  'release.chip.tooltip.edited-date': 'Editado {{date}}',
  /** Label for tooltip in chip when document is intended for a future release that hasn't been scheduled */
  'release.chip.tooltip.intended-for-date': 'Destinado para {{date}}',
  /** Label for tooltip in chip when there is no recent draft edits */
  'release.chip.tooltip.no-edits': 'Sem edições',
  /** Label for tooltip in chip when document isn't published */
  'release.chip.tooltip.not-published': 'Não publicado',
  'release.chip.tooltip.other-variants_many': undefined, // '{{count}} variants'
  'release.chip.tooltip.other-variants_one': 'Uma variante',
  'release.chip.tooltip.other-variants_other': '{{count}} variantes',
  'release.chip.tooltip.other-versions_many': undefined, // '{{count}} additional versions outside of releases'
  'release.chip.tooltip.other-versions_one': 'Uma versão adicional fora dos lançamentos',
  'release.chip.tooltip.other-versions_other': '{{count}} versões adicionais fora dos lançamentos',
  /** Label for tooltip in chip with the published date */
  'release.chip.tooltip.published-date': 'Publicado {{date}}',
  /** Label for tooltip in chip when document is in a release that has been scheduled */
  'release.chip.tooltip.scheduled-for-date': 'Agendado para {{date}}',
  /** Label for tooltip in scheduled chip without a known date */
  'release.chip.tooltip.unknown-date': 'Data desconhecida',
  /** Label for tooltip on deleted release */
  'release.deleted-tooltip': 'Este release foi excluído',
  /** Title for copying version to a new release dialog */
  'release.dialog.copy-to-release.title': 'Copiar versão para novo release',
  /** Title for action create a release */
  'release.dialog.create.confirm': 'Criar release',
  /** Title for creating releases dialog */
  'release.dialog.create.title': 'Novo release',
  /** Body text when deleting scheduled draft and draft is already up to date */
  'release.dialog.delete-schedule-draft.body-already-current':
    'Excluir este rascunho agendado? Seu rascunho já está atualizado.',
  /** Body text when deleting scheduled draft and changes will be saved to draft */
  'release.dialog.delete-schedule-draft.body-will-save-to-draft':
    'Excluir este rascunho agendado? Suas alterações serão salvas no rascunho.',
  /** Body text when deleting scheduled draft with checkbox shown for user choice */
  'release.dialog.delete-schedule-draft.body-with-choice': 'Excluir este rascunho agendado?',
  /** Confirm button text for deleting a scheduled draft */
  'release.dialog.delete-schedule-draft.confirm': 'Sim, excluir agendamento',
  /** Checkbox label for copying scheduled draft to draft before deletion */
  'release.dialog.delete-schedule-draft.copy-checkbox':
    'Manter minhas alterações agendadas copiando-as para o rascunho (recomendado)',
  /** Explanation text shown when scheduled draft has different changes than current draft */
  'release.dialog.delete-schedule-draft.different-changes-explanation':
    'Seu rascunho agendado tem alterações diferentes do seu rascunho atual.',
  /** Header for the dialog confirming deletion of a scheduled draft */
  'release.dialog.delete-schedule-draft.header': 'Excluir rascunho agendado',
  /** Explanation text shown when the current draft could not be read */
  'release.dialog.delete-schedule-draft.unresolved-draft-explanation':
    'Não foi possível carregar o seu rascunho atual. Copiar as suas alterações agendadas irá substituí-lo.',
  /** Explanation text shown when the scheduled draft could not be read */
  'release.dialog.delete-schedule-draft.unresolved-scheduled-draft-explanation':
    'Não foi possível carregar o seu rascunho agendado. Copiá-lo pode substituir o seu rascunho por conteúdo incorreto.',
  /** Body text for change schedule dialog */
  'release.dialog.edit-schedule.body': 'Selecione uma nova data e hora para a publicação agendada.',
  /** Confirm button text for change schedule dialog */
  'release.dialog.edit-schedule.confirm': 'Atualizar agendamento',
  /** Header for change schedule dialog */
  'release.dialog.edit-schedule.header': 'Alterar agendamento',
  /** Label for the save action in the edit release dialog */
  'release.dialog.edit.confirm': 'Salvar',
  /** Field label for the release description in the edit release dialog */
  'release.dialog.edit.description-label': 'Descrição',
  /** Title for the edit release dialog */
  'release.dialog.edit.title': 'Editar release',
  /** Field label for the release title in the edit release dialog */
  'release.dialog.edit.title-label': 'Título',
  /** Body text for the dialog confirming running a scheduled draft immediately */
  'release.dialog.publish-scheduled-draft.body':
    'Tem certeza de que deseja publicar este rascunho agendado imediatamente?',
  /** Confirm button text for running a scheduled draft immediately */
  'release.dialog.publish-scheduled-draft.confirm': 'Sim, executar agora',
  /** Header for the dialog confirming running a scheduled draft immediately */
  'release.dialog.publish-scheduled-draft.header': 'Publicar rascunho agora',
  /** Label for description in tooltip to explain release types */
  'release.dialog.tooltip.description':
    'Isto é apenas para planejamento, pré-visualizações e dicas sobre possíveis conflitos entre documentos. Definir uma hora aqui não agenda o release. Você ainda precisará executar ou agendar o release quando todos os documentos estiverem prontos.',
  /** Label for noting that a release time is not final */
  'release.dialog.tooltip.note': 'Você sempre pode mudar isso mais tarde.',
  /** Title for tooltip to explain release time */
  'release.dialog.tooltip.title': 'Hora aproximada do release',
  /** The placeholder text when the release doesn't have a description */
  'release.form.placeholder-describe-release': 'Descreva o release…',
  /** Tooltip for button to hide release visibility */
  'release.layer.hide': 'Ocultar release',
  /** Label for the release menu */
  'release.menu.label': 'Menu do release',
  /** Menu item label for scheduled drafts */
  'release.menu.scheduled-drafts': 'Ver Rascunhos Agendados',
  /** Menu item label for scheduled drafts, in the releases menu of a studio with the variants beta */
  'release.menu.scheduled-drafts-variants': 'Ver rascunhos agendados',
  /** Tooltip for the release menu */
  'release.menu.tooltip': 'Ações',
  /** Menu item label for viewing content releases */
  'release.menu.view-releases': 'Ver Lançamentos de Conteúdo',
  /** Menu item label for viewing content releases, in the releases menu of a studio with the variants beta */
  'release.menu.view-releases-variants': 'Ver releases de conteúdo',
  /** Label above a release's title in the navbar perspective chip's tooltip */
  'release.navbar.chip-label.release': 'Release',
  /** Label above "Drafts" or "Published" in the navbar perspective chip's tooltip */
  'release.navbar.chip-label.version': 'Versão',
  /** Label for draft perspective in navbar */
  'release.navbar.drafts': 'Rascunhos',
  /** Placeholder for the releases perspective filter. */
  'release.navbar.filter-placeholder': 'Encontrar uma versão ou release',
  /** Placeholder for the perspective filter in a studio with content releases off, where the menu lists no releases. */
  'release.navbar.filter-placeholder-no-releases': 'Pesquisar versões…',
  /** Placeholder for the releases perspective filter in a studio with the variants beta. */
  'release.navbar.filter-placeholder-variants': 'Pesquisar versões e releases…',
  /** Accessible name for the chevron that opens the releases menu */
  'release.navbar.open-releases': 'Abrir releases',
  /** Label for published releases in navbar */
  'release.navbar.published': 'Publicado',
  /** Tooltip for releases navigation in navbar */
  'release.navbar.tooltip': 'Ver agendamento',
  /** Accessible label for the link that opens a release's page from the global perspective menu */
  'release.navbar.view-release-aria-label': 'Ver release {{title}}',
  /** The placeholder text when the release doesn't have a title */
  'release.placeholder-untitled-release': 'Release sem título',
  /** Description for warning that the published schedule time is in the past */
  'release.schedule-dialog.publish-date-in-past-warning': 'Agende para uma data e hora futuras.',
  /** Label for date picker when scheduling a release */
  'release.schedule-dialog.select-publish-date-label': 'Publicar em',
  /** The toast description that will be shown when the user has a release perspective which is now archived */
  'release.toast.archived-release.description': 'Este release foi desafixado',
  /** The toast title that will be shown when the user has a release perspective which is now archived */
  'release.toast.archived-release.title': "O release '{{title}}' foi arquivado",
  /** The toast title that will be shown the creating a release fails */
  'release.toast.create-release-error.title': 'Falha ao criar release',
  /** Error toast for deleting a scheduled draft */
  'release.toast.delete-schedule-draft.error':
    'Falha ao excluir o documento de rascunho agendado <strong>{{title}}</strong>: {{error}}',
  /** Success toast for deleting a scheduled draft */
  'release.toast.delete-schedule-draft.success':
    'O documento de rascunho agendado <strong>{{title}}</strong> foi excluído.',
  /** The toast title shown when saving edits to a release's details fails */
  'release.toast.edit-release-error.title': 'Falha ao salvar os detalhes do release',
  /** The toast title that will be shown when the user has a release perspective which is now deleted
   * @deprecated – no longer needed
   * */
  'release.toast.not-found-release.title': "O release '{{title}}' não pôde ser encontrado",
  /** Error toast for pausing a scheduled draft */
  'release.toast.pause-scheduled-draft.error':
    'Falha ao pausar o documento de rascunho agendado <strong>{{title}}</strong>: {{error}}',
  /** Error toast for running a scheduled publish immediately */
  'release.toast.publish-scheduled-draft.error':
    'Falha ao publicar o documento de rascunho agendado <strong>{{title}}</strong>: {{error}}',
  /** Success toast for running a scheduled publish immediately */
  'release.toast.publish-scheduled-draft.success':
    'O documento de rascunho agendado <strong>{{title}}</strong> foi publicado.',
  /** The toast description that will be shown when the user has a release perspective which is now published */
  'release.toast.published-release.description': 'Este release foi desafixado',
  /** The toast title that will be shown when the user has a release perspective which is now published */
  'release.toast.published-release.title': "O release '{{title}}' foi publicado",
  /** The toast title shown when a link selects a release in a studio with content releases off. `{{name}}` is the release id from the link */
  'release.toast.releases-off-perspective.title':
    'As releases estão desativadas neste studio, por isso este link abre sem a sua release',
  /** Error toast for rescheduling a draft */
  'release.toast.reschedule-scheduled-draft.error':
    'Falha ao reagendar o documento de rascunho agendado <strong>{{title}}</strong>: {{error}}',
  /** Success toast for rescheduling a draft */
  'release.toast.reschedule-scheduled-draft.success':
    'O documento de rascunho agendado <strong>{{title}}</strong> foi reagendado.',
  /** Error toast for scheduling a paused draft */
  'release.toast.schedule-publish.error': 'Falha ao agendar o rascunho: {{error}}',
  /** Success toast for scheduling a paused draft */
  'release.toast.schedule-publish.success': 'Rascunho agendado com sucesso',
  /** The toast title that will be shown when the user has a scheduled draft perspective which is now published */
  'release.toast.scheduled-draft-published.title': 'O rascunho agendado foi publicado',
  /** Label for when a version of a document has already been added to the release */
  'release.tooltip.already-added': 'Uma versão deste documento já foi adicionada',
  /** Label for when a release is scheduled / scheduling and a user can't add a document version to it */
  'release.tooltip.locked':
    'Este release foi agendado. Desagende-o para adicionar mais documentos.',
  /** Label for the release type 'as soon as possible' */
  'release.type.asap': 'O mais rápido possível',
  /** Label for the release type 'at time', meaning it's a release with a scheduled date */
  'release.type.scheduled': 'Em um horário determinado',
  /** Label for the release type 'undecided' */
  'release.type.undecided': 'Indefinido',
  /** Tooltip for the dropdown to show all versions of document */
  'release.version-list.tooltip': 'Ver todas as versões do documento',

  /** Button text for contacting support in the releases misconfiguration dialog */
  'releases.upsell.misconfiguration.contact-support': 'Contatar Suporte',
  /** Header for the releases misconfiguration dialog */
  'releases.upsell.misconfiguration.header': 'Problema de configuração de releases de conteúdo',
  /** Message shown in the releases misconfiguration dialog */
  'releases.upsell.misconfiguration.message':
    'Os releases de conteúdo estão habilitados para o seu projeto, mas parece haver um problema de configuração com os limites dos seus releases. Por favor, contate o suporte para ter seus releases de conteúdo configurados corretamente.',

  /** Confirm button text for the schedule publish dialog */
  'schedule-publish-dialog.confirm': 'Agendar',
  /** Description for the schedule publish dialog */
  'schedule-publish-dialog.description': 'Selecione quando este documento deve ser publicado.',
  /** Header for the schedule publish dialog */
  'schedule-publish-dialog.header': 'Agendar rascunho para publicação',

  /** Title for a scheduled draft release */
  'scheduled-drafts.release.title': 'Publicação agendada',

  /** Label for the dataset of the workspace whose schema failed to compile */
  'schema-errors.location.dataset': 'Dataset',
  /** Label for the project ID of the workspace whose schema failed to compile */
  'schema-errors.location.project-id': 'ID do projeto',
  /** Label for the source within the workspace whose schema failed to compile
   * @deprecated no longer in use
   */
  'schema-errors.location.source': 'Fonte',
  /** Title for the section naming the workspace whose schema failed to compile */
  'schema-errors.location.title': 'Local do erro',
  /** Label for the workspace whose schema failed to compile */
  'schema-errors.location.workspace': 'Workspace',
  /** Title for the schema errors screen */
  'schema-errors.title': 'Erros de schema',

  /** Accessibility label to open search action when the search would go fullscreen (eg on narrower screens) */
  'search.action-open-aria-label': 'Abrir pesquisa',
  /** Action label for adding a search filter */
  'search.action.add-filter': 'Adicionar filtro',
  /** Action label for clearing search filters */
  'search.action.clear-filters': 'Limpar filtros',
  /** Label for action to clear recent searches */
  'search.action.clear-recent-searches': 'Limpar pesquisas recentes',
  /** Accessibility label for action to clear all currently applied document type filters */
  'search.action.clear-type-filters-aria-label': 'Limpar filtros marcados',
  /** Label for action to clear all currently applied document type filters */
  'search.action.clear-type-filters-label': 'Limpar',
  /** Accessibility label for when the search is full screen (on narrow screens) and you want to close the search */
  'search.action.close-search-aria-label': 'Fechar pesquisa',
  /** Accessibility label for filtering by document type */
  'search.action.filter-by-document-type-aria-label': 'Filtrar por tipo de documento',
  /** Accessibility action label for removing an already applied search filter */
  'search.action.remove-filter-aria-label': 'Remover filtro',
  /**
   * Text displayed when either no document type(s) have been selected, or we need a fallback,
   * eg "Search for all types".
   */
  'search.action.search-all-types': 'Pesquisar todos os documentos',
  /**
   * Text displayed when we are able to determine one or more document types that will be used for
   * searching, and can fit within the space assigned by the design.
   */
  'search.action.search-specific-types': 'Pesquisar por {{types, list}}',
  /**
   * Text displayed when we are able to determine one or more document types that will be used for
   * searching, but cannot list them all within the space assigned by the design, so we need an
   * additional "and X more" suffix. Allows using pluralization suffixes, eg `_one`, `_other` etc.
   */
  'search.action.search-specific-types-truncated':
    'Pesquisar por {{types, list}} +{{count}} a mais',
  /** Dialog title for action to select an asset of unknown type */
  'search.action.select-asset': 'Selecionar ativo',
  /** Dialog title for action to select a file asset */
  'search.action.select-asset_file': 'Selecionar arquivo',
  /** Dialog title for action to select an image asset */
  'search.action.select-asset_image': 'Selecionar imagem',
  /** Accessibility label for when the search is full screen (on narrow screens) and you want to hide filters */
  'search.action.toggle-filters-aria-label_hide': 'Ocultar filtros',
  /** Accessibility label for when the search is full screen (on narrow screens) and you want to show filters */
  'search.action.toggle-filters-aria-label_show': 'Mostrar filtros',
  /** Label for when the search is full screen (on narrow screens) and you want to hide filters */
  'search.action.toggle-filters-label_hide': 'Ocultar filtros',
  /** Label for when the search is full screen (on narrow screens) and you want to show filters */
  'search.action.toggle-filters-label_show': 'Mostrar filtros',
  /** Tooltip text for the global search button */
  'search.button.tooltip': 'Pesquisar',
  /**
   * A list of provided types (use `list` formatter preferably).
   */
  'search.document-type-list': '{{types, list}}',
  /**
   * In the context of a list of document types - no filtering selection has been done,
   * thus the default is "all types".
   */
  'search.document-type-list-all-types': 'Todos os tipos',
  /**
   * A list of provided types that has been truncated - more types are included but not displayed,
   * thus we need to indicate that there are more. Allows using pluralization suffixes,
   * eg `_one`, `_other` etc.
   */
  'search.document-type-list-truncated': '{{types, list}} +{{count}} a mais',
  /** Accessibility label for list displaying the available document types */
  'search.document-types-aria-label': 'Tipos de documento',
  /** Label for when no document types matching the filter are found */
  'search.document-types-no-matches-found': 'Nenhum resultado para {{filter}}',
  /** Description for error when a filter cannot be displayed, describes that you should check the schema */
  'search.error.display-filter-description':
    'Isso pode indicar opções inválidas definidas em seu esquema.',
  /** Title for error when a filter cannot be displayed (mainly a developer-oriented error) */
  'search.error.display-filter-title': 'Ocorreu um erro ao exibir este filtro.',
  /** Description for error when no valid asset source is found, describes that you should check the the current studio config */
  'search.error.no-valid-asset-source-check-config-description':
    'Por favor, certifique-se de que está habilitado no arquivo de configuração do seu estúdio.',
  /** Description for error when no valid asset source is found, describes that only the default asset is supported */
  'search.error.no-valid-asset-source-only-default-description':
    'Atualmente, apenas a fonte de ativos padrão é suportada.',
  /** Title for error when no valid asset sources found */
  'search.error.no-valid-asset-source-title': 'Nenhuma fonte de ativos válida encontrada.',
  /** Helpful description for when search returned an error that we are not able to describe in detail */
  'search.error.unspecified-error-help-description':
    'Por favor, tente novamente ou verifique sua conexão',
  /** Title label for when search returned an error that we are not able to describe in detail */
  'search.error.unspecified-error-title': 'Algo deu errado durante a pesquisa',
  /**
   * Label for "All fields", a label that appears above the list of available fields when filtering.
   * If one or more document type has been chosen as filter, this label is replaced with a group of
   * fields per selected document type
   */
  'search.filter-all-fields-header': 'Todos os campos',
  /** Label for the action of changing from one file to a different file in asset search filter */
  'search.filter-asset-change_file': 'Alterar arquivo',
  /** Label for the action of changing from one image to a different image in asset search filter */
  'search.filter-asset-change_image': 'Alterar imagem',
  /** Label for the action of clearing the currently selected asset in an image/file filter */
  'search.filter-asset-clear': 'Limpar',
  /** Label for the action of selecting a file in asset search filter */
  'search.filter-asset-select_file': 'Selecionar arquivo',
  /** Label for the action of selecting an image in asset search filter */
  'search.filter-asset-select_image': 'Selecionar imagem',
  /** Label for boolean filter - false */
  'search.filter-boolean-false': 'Falso',
  /** Label for boolean filter - true */
  'search.filter-boolean-true': 'Verdadeiro',
  /** Accessibility label for list that lets you filter fields by title, when adding a new filter in search */
  'search.filter-by-title-aria-label': 'Filtrar por título',
  /** Accessibility label for date filter input */
  'search.filter-date-aria-label': 'Data',
  /** Accessibility label for selecting end date on the date range search filter */
  'search.filter-date-range-end-date-aria-label': 'Data de término',
  /** Accessibility label for selecting start date on the date range search filter */
  'search.filter-date-range-start-date-aria-label': 'Data de início',
  /**
   * Label for "Days"/"Months"/"Years" when selecting it as unit in "X days ago" search filter.
   * Capitalized, as it would be listed in a dropdown.
   */
  'search.filter-date-unit_days': 'Dias',
  'search.filter-date-unit_months': 'Meses',
  'search.filter-date-unit_years': 'Anos',
  /** Accessibility label for selecting the unit (day/month/year) when adding "X days ago" search filter */
  'search.filter-date-unit-aria-label': 'Selecionar unidade',
  /** Accessibility label for the input value (days/months/years) when adding "X days ago" search filter */
  'search.filter-date-value-aria-label': 'Valor da unidade',
  /** Label for "field description" shown in tooltip when navigating list of possible fields to filter */
  'search.filter-field-tooltip-description': 'Descrição do campo',
  /** Label for "field name" shown in tooltip when navigating list of possible fields to filter */
  'search.filter-field-tooltip-name': 'Nome do campo',
  /** Label for "Used in document types", a list of the document types a field appears in. Shown in tooltip when navigating list of possible fields to filter */
  'search.filter-field-tooltip-used-in-document-types': 'Usado em tipos de documento',
  /** Label for when no fields/filters are found for the given term */
  'search.filter-no-matches-found': 'Nenhum resultado para {{filter}}',
  /** Placeholder value for maximum numeric value filter */
  'search.filter-number-max-value-placeholder': 'Valor máximo',
  /** Placeholder value for minimum numeric value filter */
  'search.filter-number-min-value-placeholder': 'Valor mínimo',
  /** Placeholder value for the number filter */
  'search.filter-number-value-placeholder': 'Valor',
  /** Placeholder for the "Filter" input, when narrowing possible fields/filters */
  'search.filter-placeholder': 'Filtrar',
  /** Label for the action of clearing the currently selected document in a reference filter */
  'search.filter-reference-clear': 'Limpar',
  /**
   * Label for "shared fields", a label that appears above a list of fields that all filtered types
   * have in common, when adding a new filter. For instance, if "book" and "employee" both have a
   * "title" field, this field would be listed under "shared fields".
   * */
  'search.filter-shared-fields-header': 'Campos compartilhados',
  /** Placeholder value for the string filter */
  'search.filter-string-value-placeholder': 'Valor',
  /** Label/placeholder prompting user to select one of the predefined, allowed values for a string field */
  'search.filter-string-value-select-predefined-value': 'Selecionar…',
  /** Accessibility label for the "Filters" list, that is shown when using "Add filter" in search (plural) */
  'search.filters-aria-label_many': undefined, // 'Filters'
  /** Accessibility label for the "Filters" list, that is shown when using "Add filter" in search (singular) */
  'search.filters-aria-label_one': 'Filtro',
  /** Accessibility label for the "Filters" list, that is shown when using "Add filter" in search (plural) */
  'search.filters-aria-label_other': 'Filtros',
  /** Label for instructions on how to use the search - displayed when no recent searches are available */
  'search.instructions': 'Use <ControlsIcon/> para refinar sua pesquisa',
  /** Helpful description for when no search results are found */
  'search.no-results-help-description': 'Tente outra palavra-chave ou ajuste seus filtros',
  /** Title label for when no search results are found */
  'search.no-results-title': 'Nenhum resultado encontrado',
  'search.operator.array-count-equal.description_many': undefined, // '<Field/> <Operator>has</Operator> <Value>{{count}} items</Value>'
  /**
   * Individual search operators.
   *
   * The `name` variant is the form we use when the user is building a query, and selecting from a
   * list of available operators for a field. Keep in mind that since the user knows what the field
   * represents, we do not need to contextualize too much, and that the user may not be a developer
   * eg prefer "quantity is" over "array has length". Additionally, (if applicable in language) use
   * lowercased names.
   *
   * The `description` variant is the form shown once the filter has enough information to apply,
   * and is shown in the list of applied filters. It is passed components that _should_ be used to
   * compose the filter string, and to format them correctly:
   *
   * `<Field/>` - eg "Bird species", "Category", "Date of birth"
   * `<Operator>operator text</Operator>` - eg "has ≤", "includes", "is"
   * `<Value>{{value}}</Value>` - eg "Hawk", "Sparrow", "Eagle"
   *
   * Where applicable, a `count` is passed, allowing you to pluralize where needed, by using
   * suffixes such as `_zero`, `_one`, `_other` etc.
   *
   * Prefer (reasonable) brevity since many filters may be applied. For instance:
   * `<Field/> has ≤ <Value/>` may be better than
   * `<Field/> has less than or equal to <Value/>`
   **/
  'search.operator.array-count-equal.description_one':
    '<Field/> <Operator>tem</Operator> <Value>{{count}} item</Value>',
  'search.operator.array-count-equal.description_other':
    '<Field/> <Operator>tem</Operator> <Value>{{count}} itens</Value>',
  'search.operator.array-count-equal.name': 'quantidade é',
  'search.operator.array-count-gt.description_many': undefined, // '<Field/> <Operator>has ></Operator> <Value>{{count}} items</Value>'
  'search.operator.array-count-gt.description_one':
    '<Field/> <Operator>tem ></Operator> <Value>{{count}} item</Value>',
  'search.operator.array-count-gt.description_other':
    '<Field/> <Operator>tem ></Operator> <Value>{{count}} itens</Value>',
  'search.operator.array-count-gt.name': 'quantidade maior que',
  'search.operator.array-count-gte.description_many': undefined, // '<Field/> <Operator>has ≥</Operator> <Value>{{count}} items</Value>'
  'search.operator.array-count-gte.description_one':
    '<Field/> <Operator>tem ≥</Operator> <Value>{{count}} item</Value>',
  'search.operator.array-count-gte.description_other':
    '<Field/> <Operator>tem ≥</Operator> <Value>{{count}} itens</Value>',
  'search.operator.array-count-gte.name': 'quantidade maior ou igual a',
  'search.operator.array-count-lt.description_many': undefined, // '<Field/> <Operator>has <</Operator> <Value>{{count}} items</Value>'
  'search.operator.array-count-lt.description_one':
    '<Field/> <Operator>tem <</Operator> <Value>{{count}} item</Value>',
  'search.operator.array-count-lt.description_other':
    '<Field/> <Operator>tem <</Operator> <Value>{{count}} itens</Value>',
  'search.operator.array-count-lt.name': 'quantidade menor que',
  'search.operator.array-count-lte.description_many': undefined, // '<Field/> <Operator>has ≤</Operator> <Value>{{count}} items</Value>'
  'search.operator.array-count-lte.description_one':
    '<Field/> <Operator>tem ≤</Operator> <Value>{{count}} item</Value>',
  'search.operator.array-count-lte.description_other':
    '<Field/> <Operator>tem ≤</Operator> <Value>{{count}} itens</Value>',
  'search.operator.array-count-lte.name': 'quantidade menor ou igual a',
  'search.operator.array-count-not-equal.description_many': undefined, // '<Field/> <Operator>does not have</Operator> <Value>{{count}} items</Value>'
  'search.operator.array-count-not-equal.description_one':
    '<Field/> <Operator>não tem</Operator> <Value>{{count}} item</Value>',
  'search.operator.array-count-not-equal.description_other':
    '<Field/> <Operator>não tem</Operator> <Value>{{count}} itens</Value>',
  'search.operator.array-count-not-equal.name': 'quantidade não é',
  /**
   * Array should have a count within the range of given filter values.
   * Gets passed `{{from}}` and `{{to}}` values.
   **/
  'search.operator.array-count-range.description':
    '<Field/> <Operator>tem entre</Operator> <Value>{{from}} → {{to}} itens</Value>',
  'search.operator.array-count-range.name': 'quantidade está entre',
  'search.operator.array-list-includes.description':
    '<Field/> <Operator>inclui</Operator> <Value>{{value}}</Value>',
  'search.operator.array-list-includes.name': 'inclui',
  'search.operator.array-list-not-includes.description':
    '<Field/> <Operator>não inclui</Operator> <Value>{{value}}</Value>',
  'search.operator.array-list-not-includes.name': 'não inclui',
  'search.operator.array-reference-includes.description':
    '<Field/> <Operator>inclui</Operator> <Value>{{value}}</Value>',
  'search.operator.array-reference-includes.name': 'inclui',
  'search.operator.array-reference-not-includes.description':
    '<Field/> <Operator>não inclui</Operator> <Value>{{value}}</Value>',
  'search.operator.array-reference-not-includes.name': 'não inclui',
  'search.operator.asset-file-equal.description':
    '<Field/> <Operator>é</Operator> <Value>{{value}}</Value>',
  'search.operator.asset-file-equal.name': 'é',
  'search.operator.asset-file-not-equal.description':
    '<Field/> <Operator>não é</Operator> <Value>{{value}}</Value>',
  'search.operator.asset-file-not-equal.name': 'não é',
  'search.operator.asset-image-equal.description':
    '<Field/> <Operator>é</Operator> <Value>{{value}}</Value>',
  'search.operator.asset-image-equal.name': 'é',
  'search.operator.asset-image-not-equal.description':
    '<Field/> <Operator>não é</Operator> <Value>{{value}}</Value>',
  'search.operator.asset-image-not-equal.name': 'não é',
  /**
   * Boolean value should be the given filter value (true/false).
   * Context passed is `true` and `false`, allowing for more specific translations:
   * - `search.operator.boolean-equal.description_true`
   * - `search.operator.boolean-equal.description_false`
   */
  'search.operator.boolean-equal.description':
    '<Field/> <Operator>é</Operator> <Value>{{value}}</Value>',
  'search.operator.boolean-equal.name': 'é',
  'search.operator.date-after.description':
    '<Field/> <Operator>é depois</Operator> <Value>{{value}}</Value>',
  'search.operator.date-after.name': 'depois',
  'search.operator.date-before.description':
    '<Field/> <Operator>é antes</Operator> <Value>{{value}}</Value>',
  'search.operator.date-before.name': 'antes',
  'search.operator.date-equal.description':
    '<Field/> <Operator>é</Operator> <Value>{{value}}</Value>',
  'search.operator.date-equal.name': 'é',
  'search.operator.date-last.description':
    '<Field/> <Operator>está nos últimos</Operator> <Value>{{value}}</Value>',
  'search.operator.date-last.name': 'último',
  'search.operator.date-not-equal.description':
    '<Field/> <Operator>não é</Operator> <Value>{{value}}</Value>',
  'search.operator.date-not-equal.name': 'não é',
  'search.operator.date-range.description': '<Field/> <Operator>está entre</Operator> <Value/>',
  'search.operator.date-range.name': 'está entre',
  'search.operator.date-time-after.description':
    '<Field/> <Operator>é depois</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-after.name': 'depois',
  'search.operator.date-time-before.description':
    '<Field/> <Operator>é antes</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-before.name': 'antes',
  'search.operator.date-time-equal.description':
    '<Field/> <Operator>é</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-equal.name': 'é',
  'search.operator.date-time-last.description':
    '<Field/> <Operator>está nos últimos</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-last.name': 'último',
  'search.operator.date-time-not-equal.description':
    '<Field/> <Operator>não é</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-not-equal.name': 'não é',
  'search.operator.date-time-range.description':
    '<Field/> <Operator>está entre</Operator> <Value/>',
  'search.operator.date-time-range.name': 'está entre',
  'search.operator.defined.description': '<Field/> <Operator>é</Operator> <Value>não vazio</Value>',
  'search.operator.defined.name': 'não vazio',
  'search.operator.not-defined.description': '<Field/> <Operator>é</Operator> <Value>vazio</Value>',
  'search.operator.not-defined.name': 'vazio',
  'search.operator.number-equal.description':
    '<Field/> <Operator>é</Operator> <Value>{{value}}</Value>',
  'search.operator.number-equal.name': 'é',
  'search.operator.number-gt.description':
    '<Field/> <Operator>></Operator> <Value>{{value}}</Value>',
  'search.operator.number-gt.name': 'maior que',
  'search.operator.number-gte.description':
    '<Field/> <Operator>≥</Operator> <Value>{{value}}</Value>',
  'search.operator.number-gte.name': 'maior ou igual a',
  'search.operator.number-lt.description':
    '<Field/> <Operator><</Operator> <Value>{{value}}</Value>',
  'search.operator.number-lt.name': 'menor que',
  'search.operator.number-lte.description':
    '<Field/> <Operator>≤</Operator> <Value>{{value}}</Value>',
  'search.operator.number-lte.name': 'menor ou igual a',
  'search.operator.number-not-equal.description':
    '<Field/> <Operator>não é</Operator> <Value>{{value}}</Value>',
  'search.operator.number-not-equal.name': 'não é',
  'search.operator.number-range.description':
    '<Field/> <Operator>está entre</Operator> <Value>{{from}} → {{to}}</Value>',
  'search.operator.number-range.name': 'está entre',
  'search.operator.portable-text-contains.description':
    '<Field/> <Operator>contém</Operator> <Value>{{value}}</Value>',
  'search.operator.portable-text-contains.name': 'contém',
  'search.operator.portable-text-equal.description':
    '<Field/> <Operator>é</Operator> <Value>{{value}}</Value>',
  'search.operator.portable-text-equal.name': 'é',
  'search.operator.portable-text-not-contains.description':
    '<Field/> <Operator>não contém</Operator> <Value>{{value}}</Value>',
  'search.operator.portable-text-not-contains.name': 'não contém',
  'search.operator.portable-text-not-equal.description':
    '<Field/> <Operator>não é</Operator> <Value>{{value}}</Value>',
  'search.operator.portable-text-not-equal.name': 'não é',
  'search.operator.reference-asset-file.description':
    '<Field/> <Operator>→</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-asset-file.name': 'arquivo',
  'search.operator.reference-asset-image.description':
    '<Field/> <Operator>→</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-asset-image.name': 'imagem',
  'search.operator.reference-document.description':
    '<Field/> <Operator>→</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-document.name': 'documento',
  'search.operator.reference-equal.description':
    '<Field/> <Operator>é</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-equal.name': 'é',
  'search.operator.reference-not-equal.description':
    '<Field/> <Operator>não é</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-not-equal.name': 'não é',
  'search.operator.slug-contains.description':
    '<Field/> <Operator>contém</Operator> <Value>{{value}}</Value>',
  'search.operator.slug-contains.name': 'contém',
  'search.operator.slug-equal.description':
    '<Field/> <Operator>é</Operator> <Value>{{value}}</Value>',
  'search.operator.slug-equal.name': 'é',
  'search.operator.slug-not-contains.description':
    '<Field/> <Operator>não contém</Operator> <Value>{{value}}</Value>',
  'search.operator.slug-not-contains.name': 'não contém',
  'search.operator.slug-not-equal.description':
    '<Field/> <Operator>não é</Operator> <Value>{{value}}</Value>',
  'search.operator.slug-not-equal.name': 'não é',
  'search.operator.string-contains.description':
    '<Field/> <Operator>contém</Operator> <Value>{{value}}</Value>',
  'search.operator.string-contains.name': 'contém',
  'search.operator.string-equal.description':
    '<Field/> <Operator>é</Operator> <Value>{{value}}</Value>',
  'search.operator.string-equal.name': 'é',
  'search.operator.string-list-equal.description':
    '<Field/> <Operator>é</Operator> <Value>{{value}}</Value>',
  'search.operator.string-list-equal.name': 'é',
  'search.operator.string-list-not-equal.description':
    '<Field/> <Operator>não é</Operator> <Value>{{value}}</Value>',
  'search.operator.string-list-not-equal.name': 'não é',
  'search.operator.string-not-contains.description':
    '<Field/> <Operator>não contém</Operator> <Value>{{value}}</Value>',
  'search.operator.string-not-contains.name': 'não contém',
  'search.operator.string-not-equal.description':
    '<Field/> <Operator>não é</Operator> <Value>{{value}}</Value>',
  'search.operator.string-not-equal.name': 'não é',
  /** Label for the "Best match" search ordering type */
  'search.ordering.best-match-label': 'Melhor correspondência',
  /** Label for the "Created: Oldest first" search ordering type */
  'search.ordering.created-ascending-label': 'Criado: Mais antigos primeiro',
  /** Label for the "Created: Newest first" search ordering type */
  'search.ordering.created-descending-label': 'Criado: Mais recentes primeiro',
  /** Label for the "Updated: Oldest first" search ordering type */
  'search.ordering.updated-ascending-label': 'Atualizado: Mais antigos primeiro',
  /** Label for the "Updated: Newest first" search ordering type */
  'search.ordering.updated-descending-label': 'Atualizado: Mais recentes primeiro',
  /** Placeholder text for the global search input field */
  'search.placeholder': 'Pesquisar',
  /** Accessibility label for the recent searches section, shown when no valid search terms has been given */
  'search.recent-searches-aria-label': 'Pesquisas recentes',
  /** Label/heading shown for the recent searches section */
  'search.recent-searches-label': 'Pesquisas recentes',
  /** Accessibility label for the search results section, shown when the user has typed valid terms */
  'search.search-results-aria-label': 'Resultados da pesquisa',

  /** Accessibility label for the navbar status button */
  'status-button.aria-label': 'Status da configuração',

  'time-zone.action.search-for-timezone-placeholder': 'Pesquisar por uma cidade ou fuso horário',
  'time-zone.action.select-local-time-zone': 'Selecionar fuso horário local',
  'time-zone.dialog-info.content-releases':
    'O fuso horário selecionado mudará como as datas são representadas nos releases de conteúdo.',
  'time-zone.dialog-info.input':
    'O fuso horário selecionado mudará como as datas são representadas apenas para esta entrada neste documento.',
  'time-zone.dialog-info.scheduled-publishing':
    'O fuso horário selecionado mudará como as datas são representadas nos agendamentos.',
  'time-zone.local-time': 'hora local',
  'time-zone.time-zone': 'Fuso horário',
  /**
   * Tooltip content for the time zone dialog
   * @deprecated no longer in use
   */
  'time-zone.time-zone-tooltip-content-releases':
    'Exibindo releases em {{alternativeName}} GMT{{offset}}',
  'time-zone.time-zone-tooltip-input':
    'Exibindo <em>{{title}}</em> em {{alternativeName}} GMT{{offset}}',
  /**
   * Tooltip content for the time zone dialog
   * @deprecated no longer in use
   */
  'time-zone.time-zone-tooltip-scheduled-publishing':
    'Exibindo agendamentos em {{alternativeName}} GMT{{offset}}',

  /** Title for the changes tooltip in the history inspector*/
  'timeline.changes.title': 'Alterações por',
  /** Description for error when the timeline for the given document can't be loaded */
  'timeline.error.load-document-changes-description':
    'As transações do histórico do documento não foram afetadas.',
  /** Title for error when the timeline for the given document can't be loaded */
  'timeline.error.load-document-changes-title':
    'Ocorreu um erro ao recuperar as alterações do documento.',
  /** Description for error when the timeline for the given document can't be loaded */
  'timeline.error.load-document-changes-version-description':
    'Ative a API de eventos através da configuração do Studio para visualizar o histórico do documento.',
  /** Title for error when the timeline for the given version document can't be loaded */
  'timeline.error.load-document-changes-version-title':
    'O histórico de versões dos documentos só está disponível através da API de Eventos.',
  /** Error description for when the document doesn't have history */
  'timeline.error.no-document-history-description':
    'Ao alterar o conteúdo do documento, as versões do documento aparecerão neste menu.',
  /** Error title for when the document doesn't have history */
  'timeline.error.no-document-history-title': 'Sem histórico do documento',
  /** Error prompt when revision cannot be loaded */
  'timeline.error.unable-to-load-revision': 'Não foi possível carregar a revisão',
  /** Label for when the timeline item is the latest in the history */
  'timeline.latest': 'Mais recente',
  /** Label for latest revision for timeline menu dropdown */
  'timeline.latest-revision': 'Última revisão',
  /**
   * Label for latest revision for timeline menu dropdown
   * @deprecated as of `v3.47.0` `timeline.latest-revision` should be used instead. Note: _usage_ of this key is deprecated, but Studios on `< v3.47.0` still require this key to be _defined_
   * */
  'timeline.latest-version': 'Última versão',
  /** The aria-label for the list of revisions in the timeline */
  'timeline.list.aria-label': 'Revisões do documento',
  /** Label for loading history */
  'timeline.loading-history': 'Carregando histórico…',
  'timeline.no-previous-events': 'Nenhum evento anterior',
  /** Label shown in review changes timeline when a document has been created */
  'timeline.operation.created': 'Criado',
  /** Label shown in review changes timeline when a document has been created, with a timestamp */
  'timeline.operation.created_timestamp': 'Criado: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document was initially created */
  'timeline.operation.created-initial': 'Criado',
  /** Label shown in review changes timeline when a document was initially created, with a timestamp */
  'timeline.operation.created-initial_timestamp': 'Criado: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document has been deleted */
  'timeline.operation.deleted': 'Excluído',
  /** Label shown in review changes timeline when a document has been deleted, with a timestamp */
  'timeline.operation.deleted_timestamp': 'Excluído: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a draft document has been created*/
  'timeline.operation.draft-created': 'Rascunho criado',
  /** Label shown in review changes timeline when a draft document has been created, with a timestamp */
  'timeline.operation.draft-created_timestamp': 'Rascunho criado: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a draft has been discarded */
  'timeline.operation.draft-discarded': 'Rascunho descartado',
  /** Label shown in review changes timeline when a draft has been discarded, with a timestamp */
  'timeline.operation.draft-discarded_timestamp': 'Rascunho descartado: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a draft has been edited */
  'timeline.operation.edited-draft': 'Editado',
  /** Label shown in review changes timeline when a draft has been edited, with a timestamp */
  'timeline.operation.edited-draft_timestamp': 'Editado: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document has been edited live */
  'timeline.operation.edited-live': 'Editado ao vivo',
  /** Label shown in review changes timeline when a document has been edited live, with a timestamp */
  'timeline.operation.edited-live_timestamp': 'Editado ao vivo: {{timestamp, datetime}}',
  /** Label shown in review changes timeline event when transactions have been deleted by retention policy */
  'timeline.operation.history-cleared': 'Excluído pela política de retenção',
  /** Label shown in review changes timeline when a document was published */
  'timeline.operation.published': 'Publicado',
  /** Label shown in review changes timeline when a document was published, with a timestamp */
  'timeline.operation.published_timestamp': 'Publicado: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document was unpublished */
  'timeline.operation.unpublished': 'Despublicado',
  /** Label shown in review changes timeline when a document was unpublished, with a timestamp */
  'timeline.operation.unpublished_timestamp': 'Despublicado: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document version has been created */
  'timeline.operation.version-created': 'Versão criada',
  /** Label shown in review changes timeline when a document version has been created, with a timestamp */
  'timeline.operation.version-created_timestamp': 'Versão criada: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document version has been discarded */
  'timeline.operation.version-discarded': 'Versão descartada',
  /** Label shown in review changes timeline when a document version has been discarded, with a timestamp */
  'timeline.operation.version-discarded_timestamp': 'Versão descartada: {{timestamp, datetime}}',
  /**
   * Label for determining since which version the changes for timeline menu dropdown are showing.
   * Receives the time label as a parameter (`timestamp`).
   */
  'timeline.since': 'Desde: {{timestamp, datetime}}',
  /** Label for missing change version for timeline menu dropdown are showing */
  'timeline.since-version-missing': 'Desde: versão desconhecida',

  /** Aria label for the action buttons in the PTE toolbar */
  'toolbar.portable-text.action-button-aria-label': '{{action}}',

  /** Accessibility label for the breadcrumb menu */
  'tree-editing-dialog.breadcrumbs.menu': 'Menu de navegação',
  /** Title placeholder for search input in array of objects */
  'tree-editing-dialog.search-placeholder': 'Pesquisar',
  /** Menu aria label for the search menu */
  'tree-editing-dialog.search.menu-label': 'Menu de pesquisa',
  /** Title label for when no search results are found on the tree of objects */
  'tree-editing-dialog.search.no-results-title': 'Nenhum resultado encontrado',
  /** Label to close the sidebar */
  'tree-editing-dialog.sidebar.action.close': 'Fechar barra lateral',
  /** Collapse label the menu item in the sidebar  */
  'tree-editing-dialog.sidebar.action.collapse': 'Recolher',
  /** Label to close the dialog */
  'tree-editing-dialog.sidebar.action.done': 'Concluído',
  /** Exapnd label the menu item in the sidebar  */
  'tree-editing-dialog.sidebar.action.expand': 'Expandir',
  /** Label to open the sidebar */
  'tree-editing-dialog.sidebar.action.open': 'Abrir barra lateral',

  /** Label for action to claim a project created through unauthenticated provisioning */
  'user-menu.action.claim-project': 'Reivindicar este projeto',
  'user-menu.action.free-trial_many': undefined, // '{{count}} days left in trial'
  /** Label for button showing the free trial days left */
  'user-menu.action.free-trial_one': '{{count}} dia restante no teste',
  'user-menu.action.free-trial_other': '{{count}} dias restantes no teste',
  /** Label for the button showed after trial ended */
  'user-menu.action.free-trial-finished': 'Atualizar a partir do gratuito',
  /** Label for action to invite members to the current sanity project */
  'user-menu.action.invite-members': 'Convidar membros',
  /** Accessibility label for action to invite members to the current sanity project */
  'user-menu.action.invite-members-aria-label': 'Convidar membros',
  /** Label for action to manage the current sanity project */
  'user-menu.action.manage-project': 'Gerenciar projeto',
  /** Accessibility label for the action to manage the current project */
  'user-menu.action.manage-project-aria-label': 'Gerenciar projeto',
  /** Tooltip helper text when portable text annotation is disabled for empty block*/
  'user-menu.action.portable-text.annotation-disabled_empty-block':
    'Não é possível aplicar {{name}} em bloco vazio',
  /** Tooltip helper text when portable text annotation is disabled for multiple blocks */
  'user-menu.action.portable-text.annotation-disabled_multiple-blocks':
    'Não é possível aplicar {{name}} em múltiplos blocos',
  /** Label for action to sign out of the current sanity project */
  'user-menu.action.sign-out': 'Sair',
  /** Title for appearance section for the current studio (dark / light / system scheme) */
  'user-menu.appearance-title': 'Aparência',
  /** Label for close menu button for user menu */
  'user-menu.close-menu': 'Fechar menu',
  /** Description for using the "dark theme" in the appearance user menu */
  'user-menu.color-scheme.dark-description': 'Usar aparência escura',
  /** Title for using the "dark theme" in the appearance user menu */
  'user-menu.color-scheme.dark-title': 'Escuro',
  /** Description for using the "light theme" in the appearance user menu */
  'user-menu.color-scheme.light-description': 'Usar aparência clara',
  /** Title for using the "light theme" in the appearance user menu */
  'user-menu.color-scheme.light-title': 'Claro',
  /** Description for using "system apparence" in the appearance user menu */
  'user-menu.color-scheme.system-description': 'Usar aparência do sistema',
  /** Title for using system apparence in the appearance user menu */
  'user-menu.color-scheme.system-title': 'Sistema',
  /** Title for locale section for the current studio */
  'user-menu.locale-title': 'Idioma',
  /** Label for tooltip to show which provider the currently logged in user is using */
  'user-menu.login-provider': 'Conectado com {{providerTitle}}',
  /** Label for open menu button for user menu */
  'user-menu.open-menu': 'Abrir menu',

  /** Placeholder of every search field that filters variant definitions: the Variants overview and the variant creation form's picker */
  'variants.definitions.search.placeholder': 'Pesquisar definições de variantes…',
  /** In a list of variant definitions, the heading above the ones the document has a version in, with how many */
  'variants.definitions.section.of-document': undefined, // 'Variants of this document ({{count}})'
  /** In a list of variant definitions, the heading above the ones the document has no version in yet */
  'variants.definitions.section.other': 'Outras variantes',

  /** Label for other users' agent bundle versions */
  'version.agent-bundle.agent-changes': 'Alterações do agente',
  /** Label for the current user's agent bundle versions */
  'version.agent-bundle.proposed-changes': 'Alterações propostas',

  /**
   * Label for action to add a workspace (currently a developer-oriented action, as this will
   * lead to the documentation on workspace configuration)
   */
  'workspaces.action.add-workspace': 'Adicionar espaço de trabalho',
  /**
   * Label for action to choose a different workspace, in the case where you are not logged in,
   * have selected a workspace, and are faced with the authentication options for the selected
   * workspace. In other words, label for the action shown when you have reconsidered which
   * workspace to authenticate in.
   */
  'workspaces.action.choose-another-workspace': 'Escolher outro espaço de trabalho',
  /** Label for title to switch workspace before workspaces are listed */
  'workspaces.action.switch-workspace': 'Trocar de espaço de trabalho',
  /** Label for heading that indicates that you can choose your workspace */
  'workspaces.choose-your-workspace-label': 'Escolha seu espaço de trabalho',
  /** Label for the workspace menu */
  'workspaces.select-workspace-aria-label': 'Selecionar espaço de trabalho',
  /** Button label for opening the workspace switcher */
  'workspaces.select-workspace-label': 'Selecionar espaço de trabalho',
  /** Tooltip for the workspace menu */
  'workspaces.select-workspace-tooltip': 'Selecionar espaço de trabalho',
  /** Title for Workplaces dropdown menu */
  'workspaces.title': 'Espaços de trabalho',
})
