import {removeUndefinedLocaleResources} from 'sanity'

export default removeUndefinedLocaleResources({
  /** Label for action "Copy to clipboard", tied to the "Query URL" field. Also used for accessibility purposes on button */
  'action.copy-url-to-clipboard': 'Copiar para a área de transferência',
  /**
   * Label for deleting a query
   * @deprecated no longer in use
   */
  'action.delete': 'Excluir',
  /**
   * Label for editing a query's title
   * @deprecated no longer in use
   */
  'action.edit-title': 'Editar título',
  /**
   * Label for stopping an ongoing listen operation
   * @deprecated no longer in use
   */
  'action.listen-cancel': 'Parar',
  /**
   * Label for setting up a listener
   * @deprecated no longer in use
   */
  'action.listen-execute': 'Ouvir',
  /**
   * Label for query loading table
   * @deprecated no longer in use
   */
  'action.load-queries': 'Carregar consultas',
  /**
   * Label for loading a query
   * @deprecated no longer in use
   */
  'action.load-query': 'Carregar consulta',
  /** Label for cancelling an ongoing query */
  'action.query-cancel': 'Cancelar',
  /** Label for executing the query, eg doing a fetch */
  'action.query-execute': 'Buscar',
  /**
   * Label for saving a query
   * @deprecated no longer in use
   */
  'action.save-personal-copy': 'Salvar cópia pessoal',
  /**
   * Label for saving a personal query
   * @deprecated no longer in use
   */
  'action.save-personal-query': 'Salvar como pessoal',
  /**
   * Label for saving a query
   * @deprecated no longer in use
   */
  'action.save-query': 'Salvar consulta',
  /**
   * Label for saving a shared query
   * @deprecated no longer in use
   */
  'action.save-shared-query': 'Salvar como compartilhada',
  /**
   * Label for unsharing a query
   * @deprecated no longer in use
   */
  'action.unshare': 'Deixar de compartilhar',
  /**
   * Label for updating a query
   * @deprecated no longer in use
   */
  'action.update': 'Atualizar',

  /**
   * Label for actions user can take
   * @deprecated no longer in use
   */
  'label.actions': 'Ações',
  /**
   * Label for all saved queries
   * @deprecated no longer in use
   */
  'label.all': 'Todas',
  /**
   * Label for saved queries that have been edited
   * @deprecated no longer in use
   */
  'label.edited': 'Editado',
  /**
   * Some features has a "New" label indicating that the feature was recently introduced.
   * This defines what the text of that label is. Keep it short and sweet.
   * @deprecated no longer in use
   */
  'label.new': 'Novo',
  /**
   * Label for query type "personal"
   * @deprecated no longer in use
   */
  'label.personal': 'Pessoal',
  /**
   * Label for savedAt date
   * @deprecated no longer in use
   */
  'label.saved-at': 'Salvo em',
  /**
   * Saved queries
   * @deprecated no longer in use
   */
  'label.saved-queries': 'Consultas salvas',
  /** Search queries */
  'label.search-queries': 'Pesquisar consultas',
  /** Share query */
  'label.share': 'Compartilhar',
  /**
   * Label for query type "shared"
   * @deprecated no longer in use
   */
  'label.shared': 'Compartilhada',
  /**
   * Label for saved query type "team"
   * @deprecated no longer in use
   */
  'label.team': 'Equipe',
  /** Label for untitled query fallback */
  'label.untitled-query': 'Sem título',

  /** Error message for when the "Params" input are not a valid json */
  'params.error.params-invalid-json': 'Os parâmetros não são um JSON válido',
  /** Label for "Params" (parameters) editor/input */
  'params.label': 'Parâmetros',

  /** Label for 'Column' indicator when there is an error within the query */
  'query.error.column': 'Coluna',
  /** Label for 'Line' indicator when there is an error within the query */
  'query.error.line': 'Linha',
  /** Extra explanation when a 400 is returned for a release perspective on an old API version */
  'query.error.unsupported-release-perspective':
    'Esta versão da API não suporta perspectivas complexas. Use {{apiVersion}} ou posterior.',
  /** Extra explanation when a 400 is returned for a variant on an incompatible API version */
  'query.error.unsupported-variant':
    'Esta versão da API não suporta variantes de conteúdo. Use {{apiVersion}} ou posterior.',
  /** Label for "Query" editor/input */
  'query.label': 'Consulta',
  /** Label for the "Query URL" field, shown after executing a query, and allows for copying */
  'query.url': 'URL da Consulta',

  /** Label for "End to End time" information of the fetched query */
  'result.end-to-end-time-label': 'Tempo de início ao fim',
  /** Label for "Execution time" information of the fetched query */
  'result.execution-time-label': 'Tempo de execução',
  /** Label for "Result" explorer/view */
  'result.label': 'Resultado',
  /** Tooltip text shown when the query result is not encodable as CSV */
  'result.save-result-as-csv.not-csv-encodable': 'O resultado não pode ser codificado como CSV',
  /**
   * Label for "Save result as" result action
   * @deprecated no longer in use
   */
  'result.save-result-as-format': 'Salvar resultado como <SaveResultButtons/>',
  /**
   * "Not applicable" message for when there is no Execution time or End to End time information
   * available for the query (eg when the query has not been executed, or errored)
   */
  'result.timing-not-applicable': 'n/a',

  /**
   * Query already saved error label
   * @deprecated no longer in use
   */
  'save-query.already-saved': 'Consulta já salva',
  /** Save error label */
  'save-query.error': 'Erro ao salvar consulta',
  /**
   * Save personal copy success label
   * @deprecated no longer in use
   */
  'save-query.personal-copy-success': 'Cópia pessoal salva',
  /** Warning displayed before sharing a query */
  'save-query.share-warning':
    'As consultas compartilhadas são armazenadas como documentos no seu dataset e contam para a sua cota de documentos.',
  /**
   * Save shared query success label
   * @deprecated no longer in use
   */
  'save-query.shared-success': 'Consulta compartilhada salva',
  /**
   * Save success label
   * @deprecated no longer in use
   */
  'save-query.success': 'Consulta salva',
  /**
   * Save unshared query success label
   * @deprecated no longer in use
   */
  'save-query.unshared-success': 'Consulta movida para pessoal',

  /** Label for the "API version" dropdown in settings */
  'settings.api-version-label': 'Versão da API',
  /** Tooltip shown when the API version selector is locked because a variant is selected */
  'settings.api-version-locked-for-variant':
    'Quando uma variante é selecionada, a versão da API precisa ser {{apiVersion}}.',
  /**
   * Label for the "Custom API version" input in settings, shown when "other" is chosen as API version
   * @deprecated no longer in use
   */
  'settings.custom-api-version-label': 'Versão da API personalizada',
  /** Label for the "Dataset" dropdown in vision settings */
  'settings.dataset-label': 'Conjunto de dados',
  /** Error label for when the API version in 'Custom API version' input is invalid */
  'settings.error.invalid-api-version': 'Versão da API inválida',
  /**
   * Label for the "other" versions within the "API version" dropdown
   * @deprecated no longer in use
   */
  'settings.other-api-version-label': 'Outra',
  /**
   * Label for the "Perspective" dropdown in vision settings
   * @see {@link https://www.sanity.io/docs/perspectives}
   */
  'settings.perspective-label': 'Perspectiva',
  /**
   * Notification about previewDrafts to drafts rename
   * @deprecated no longer in use
   */
  'settings.perspective.preview-drafts-renamed-to-drafts.description':
    'A perspectiva "<code>previewDrafts</code>" foi renomeada para "<code>drafts</code>" e agora está obsoleta. Esta mudança é efetiva para todas as versões com suporte a perspectivas (>= v2021-03-25).',
  /**
   * Call to action to read the docs related to "Perspectives"
   * @deprecated no longer in use
   */
  'settings.perspectives.action.docs-link': 'Ler documentação',
  /** Option for selecting default perspective */
  'settings.perspectives.default': 'Sem perspectiva (padrão da API)',
  /**
   * Description for popover that explains what "Perspectives" are
   * @deprecated no longer in use
   */
  'settings.perspectives.description':
    'As perspectivas permitem que sua consulta seja executada contra diferentes "visões" do conteúdo no seu conjunto de dados',
  /**
   * Description for upcoming default perspective change
   * @deprecated no longer in use
   */
  'settings.perspectives.new-default.description':
    'A perspectiva padrão mudará de "<code>raw</code>" para "<code>published</code>" em uma versão futura da API. Por favor, consulte a documentação para mais detalhes.',
  /**
   * Label for the pinned release perspective
   * @deprecated no longer in use
   */
  'settings.perspectives.pinned-release-label': 'Release fixado',
  /** Label for the scheduled drafts perspective */
  'settings.perspectives.scheduled-drafts': 'Rascunhos agendados',
  /**
   * Title for popover that explains what "Perspectives" are
   * @deprecated no longer in use
   */
  'settings.perspectives.title': 'Perspectivas',

  /** Tooltip and accessible label of the `…` buttons that open a menu of more actions */
  'vision.actions.more': 'Mais ações',
  /** Tooltip line of every control that calls Sanity Agent Actions, which bills AI credits */
  'vision.agent-actions.credits': 'Usa um crédito de IA por solicitação',
  /** Under an Agent Actions control: the organization's AI credits balance this month */
  'vision.ai-credits.balance': '{{balance}} de {{quota}} créditos de IA restantes este mês.',
  /** Under an Agent Actions control: the credits used beyond the plan's monthly quota */
  'vision.ai-credits.deficit':
    '{{used}} créditos de IA usados este mês, {{deficit}} a mais do que os {{quota}} incluídos.',
  /** Body of the out-of-credits card, with the credits used and the plan's monthly quota */
  'vision.ai-credits.limit.description':
    'Sua organização usou {{used}} dos seus {{quota}} créditos de IA este mês, portanto as Sanity Agent Actions estão pausadas até o próximo mês ou até que o limite de gastos seja aumentado.',
  /** Body of the out-of-credits card when the usage and the quota are unknown */
  'vision.ai-credits.limit.description-unknown':
    'Sua organização atingiu o limite de gastos de créditos de IA, portanto as Sanity Agent Actions estão pausadas até o próximo mês ou até que o limite seja aumentado.',
  /** Body of the out-of-credits card where a bigger plan comes with more credits */
  'vision.ai-credits.limit.description-upgrade':
    'Sua organização usou {{used}} dos {{quota}} créditos de IA incluídos no plano este mês, portanto as Sanity Agent Actions estão pausadas até o próximo mês ou até que o plano seja atualizado.',
  /** Body of the out-of-credits card where a bigger plan comes with more credits, when the usage and the quota are unknown */
  'vision.ai-credits.limit.description-upgrade-unknown':
    'Sua organização usou todos os créditos de IA incluídos no plano este mês, portanto as Sanity Agent Actions estão pausadas até o próximo mês ou até que o plano seja atualizado.',
  /** Link in the out-of-credits card to the documentation of AI credits */
  'vision.ai-credits.limit.learn-more': 'Como funcionam os créditos de IA',
  /** Button in the out-of-credits card leading to the organization's spending limits in Manage */
  'vision.ai-credits.limit.manage': 'Gerenciar créditos de IA',
  /** Title of the card shown where the organization is out of AI credits */
  'vision.ai-credits.limit.title': 'Sem créditos de IA',
  /** Button in the out-of-credits card opening the upsell dialog for a plan with more AI credits */
  'vision.ai-credits.limit.upgrade': 'Fazer upgrade do plano',
  /** Link after the AI credits note, to the organization's AI usage in Manage */
  'vision.ai-credits.usage': 'Uso de IA',
  /** Under an Agent Actions control: the credits used, on a plan without a quota */
  'vision.ai-credits.used': '{{used}} créditos de IA usados este mês.',
  /** Button in the request column's action bar naming the API version requests go out with */
  'vision.api-version.button': 'API {{version}}',
  /** The API version button while queries go through the API CDN */
  'vision.api-version.button-cdn': 'API CDN {{version}}',
  /** The API version button while the "Other" API version input holds an unfinished version */
  'vision.api-version.button-invalid': 'Versão da API incompleta',
  /** Tooltip of the API version button */
  'vision.api-version.tooltip':
    'As consultas são executadas na versão da API {{version}}. Selecione para alterá-la em Opções.',
  /** Tooltip of the API version button while queries go through the API CDN */
  'vision.api-version.tooltip-cdn':
    'As consultas são executadas na API CDN com a versão da API {{version}}. Selecione para alterá-la em Opções.',
  /**
   * Tooltip of the API version button while the API CDN is asked for but the perspective, as the
   * perspective select names it, keeps queries on the API
   */
  'vision.api-version.tooltip-cdn-blocked':
    'As consultas são executadas na API com a versão da API {{version}}, não na API CDN: ela não oferece suporte à perspective {{perspective}}. Selecione para alterá-la em Opções.',
  /** Tooltip of the API version button while the "Other" input holds an unfinished version */
  'vision.api-version.tooltip-invalid':
    'A versão da API em Opções está incompleta, portanto nada pode ser buscado até que seja concluída.',
  /** Tooltip of the API version button while a selected variant forces the variants API version */
  'vision.api-version.tooltip-locked':
    'As consultas são executadas na versão da API {{version}}, exigida pela variante selecionada.',
  /**
   * Tooltip of the API version button while the API version is too old for the tab's perspective,
   * which is left off the queries; the perspective is named as the perspective select names it
   */
  'vision.api-version.tooltip-perspective-not-sent':
    'As consultas são executadas na versão da API {{version}} sem a perspective {{perspective}}, que esta versão não suporta. Selecione para ver o motivo em Opções.',
  /** When a tab in the Restore tabs drawer was closed; `date` is the date and time */
  'vision.closed-tabs.closed-at': 'Fechada em {{date}}',
  /** Menu item deleting a tab from the Restore tabs drawer for good */
  'vision.closed-tabs.delete': 'Excluir permanentemente',
  /** Empty state of the Restore tabs drawer */
  'vision.closed-tabs.empty':
    'Nenhuma aba fechada. As abas que você fecha ficam guardadas aqui por 30 dias.',
  /** Menu item reopening a tab from the Restore tabs drawer */
  'vision.closed-tabs.restore': 'Restaurar aba',
  /** Copy button of a pane header, for a moment after it copied */
  'vision.copied': 'Copiado',
  /** Label of the document after the change in the Delta panel */
  'vision.delta.after': 'Depois',
  /** Label of the document before the change in the Delta panel */
  'vision.delta.before': 'Antes',
  /** What the Delta panel does */
  'vision.delta.description':
    'Executa a consulta no modo delta, como fazem os webhooks, listeners e Sanity Functions baseados em GROQ: before() e after() são um documento antes e depois de uma alteração, @ é o documento depois dela, e delta::changedAny() os compara. Ela é executada no navegador com groq-js. Um lado vazio significa nenhum documento: a alteração o cria ou o exclui.',
  /** Label of the document ID field in the Delta panel */
  'vision.delta.document-id': 'ID do documento',
  /** Shown when there is a query but no documents to compare */
  'vision.delta.empty':
    'Carregue o histórico de um documento ou escreva os documentos em Antes e Depois.',
  /** Shown when the query fails in delta mode */
  'vision.delta.failed': 'Não foi possível executar a consulta no modo delta: {{message}}',
  /** Shown when the After document is not valid JSON */
  'vision.delta.invalid-after': 'Depois não é um JSON válido: {{message}}',
  /** Shown when the Before document is not valid JSON */
  'vision.delta.invalid-before': 'Antes não é um JSON válido: {{message}}',
  /** Button loading the document's revisions from the History API */
  'vision.delta.load': 'Carregar histórico',
  /** Shown when the history could not be loaded */
  'vision.delta.load-failed': 'Não foi possível carregar o histórico: {{message}}',
  /** A delta filter that is true for the change */
  'vision.delta.matches':
    'Corresponde: um webhook ou uma função com este filtro é executado para esta alteração.',
  /** A delta filter that is false for the change */
  'vision.delta.no-match':
    'Não corresponde: um webhook ou uma função com este filtro não é executado para esta alteração.',
  /** Shown while the query or its params cannot be sent */
  'vision.delta.no-request': 'Corrija a consulta e seus parâmetros para executá-la no modo delta.',
  /** Heading of the delta result */
  'vision.delta.result': 'Resultado',
  /** The After choice for a change that deletes the document */
  'vision.delta.revision.none-after': 'Nada: a alteração exclui o documento',
  /** The Before choice for a change that creates the document */
  'vision.delta.revision.none-before': 'Nada: a alteração cria o documento',
  /** A revision in the Before and After lists */
  'vision.delta.revision.option': '{{time}} · {{revision}}',
  /** Accessible label for the button that closes the sidebar drawer */
  'vision.drawer.close': 'Fechar painel',
  /** Button under the query editor that opens the bar changing the query as described */
  'vision.edit.button': 'Editar',
  /** Explanation under the edit query field */
  'vision.edit.description':
    'As Sanity Agent Actions alteram o GROQ conforme sua descrição, com os tipos de documento, e o Content Lake verifica cada tentativa; cada tentativa usa um crédito de IA. Isso substitui a consulta desta aba e a executa; desfazer no editor traz de volta a consulta anterior.',
  /** Shown when the query could not be changed, above the reason */
  'vision.edit.failed': 'Não foi possível alterar a consulta',
  /** Accessible label of the description field in the edit query bar */
  'vision.edit.label': 'Como a consulta deve mudar?',
  /** Placeholder of the description field in the edit query bar */
  'vision.edit.placeholder': 'Buscar também o nome do autor e mostrar apenas posts publicados',
  /** Shown while the first attempt at the changed query is written */
  'vision.edit.progress': 'Alterando a query…',
  /** Button changing the query */
  'vision.edit.submit': 'Editar',
  /** The Copy button in the corner of the query and params editors, for a few seconds after a copy */
  'vision.editor.copied': 'Copiado',
  /** Button in the corner of the query and params editors that reformats their text */
  'vision.editor.format': 'Formatar',
  /** Explanation at the top of the Explain panel */
  'vision.explain.description':
    'O plano da query é como o Content Lake executa a query: o que ele lê, filtra e ordena durante a leitura, e o que fica para etapas posteriores. Explain this to me faz com que o Sanity Agent Actions descreva a query em linguagem simples, diga se ela é executada bem e sugira como melhorá-la, o que usa um crédito de IA.',
  /** Explanation at the top of the Explain panel when the AI explanation is switched off */
  'vision.explain.description-plan':
    'O plano da query é como o Content Lake executa a query: o que ele lê, filtra e ordena durante a leitura, e o que fica para etapas posteriores.',
  /** Toggle under the explanation showing how the query plan runs the query, step by step */
  'vision.explain.details': 'Como é executada, em detalhe',
  /** Shown in the Explain panel while the query is empty */
  'vision.explain.empty': 'Escreva uma query para explicá-la.',
  /** Button in the Explain panel asking Agent Actions to explain the query and its plan */
  'vision.explain.explain': 'Explique isto para mim',
  /** Shown when the explanation could not be written */
  'vision.explain.failed': 'Não foi possível explicar a query: {{message}}',
  /** Button under the explanation's suggestions that has Agent Actions make them to the query */
  'vision.explain.improve': 'Melhorar query',
  /** Explanation under the Improve query button */
  'vision.explain.improve.description':
    'O Sanity Agent Actions faz estas alterações na GROQ, com os tipos de documento, e o Content Lake verifica cada tentativa; cada tentativa usa um crédito de IA. Isso substitui a query desta aba e a executa; desfazer no editor traz de volta a query anterior.',
  /** Shown when the query could not be improved, above the reason */
  'vision.explain.improve.failed': 'Não foi possível melhorar a query',
  /** Shown while the first attempt at the improved query is written */
  'vision.explain.improve.progress': 'Melhorando a query…',
  /** A count the index computes without reading the documents */
  'vision.explain.insight.aggregate': 'Contado no índice, sem ler os documentos.',
  /** A subquery the plan runs once for all documents */
  'vision.explain.insight.batched-subquery':
    'A subquery é executada uma vez para todos os documentos, em uma única busca em lote, e não uma vez por documento.',
  /** Part of the filter runs in memory; the expression follows */
  'vision.explain.insight.filter-in-memory':
    'Parte do filtro é executada em memória, após a leitura: todo documento que o índice deixa passar é lido primeiro, o que fica lento em datasets grandes. Joins (->) e funções em um filtro não podem usar o índice.',
  /** The in-memory filter when the verdict is that the query cannot be faster */
  'vision.explain.insight.filter-in-memory.cannot-improve':
    'Parte do filtro é executada em memória, depois que os documentos são lidos. Esse é o trabalho que estes dados exigem, e não há uma forma mais rápida.',
  /** The index sorts and limits while reading */
  'vision.explain.insight.index-sort-limit':
    'O índice ordena e limita os documentos durante a leitura.',
  /** The plan slices in memory */
  'vision.explain.insight.slice-in-memory':
    'O slice é feito em memória após a leitura, e não como um limite durante a leitura.',
  /** The in-memory slice when the verdict is that the query cannot be faster */
  'vision.explain.insight.slice-in-memory.cannot-improve':
    'O slice é feito em memória, após a leitura. Esse é o trabalho que estes dados exigem, e não há uma forma mais rápida.',
  /** The plan sorts in memory */
  'vision.explain.insight.sort-in-memory':
    'A ordenação acontece em memória, após ler todas as correspondências. Ordene por atributos pelos quais o índice consiga ordenar.',
  /** The in-memory sort when the verdict is that the query cannot be faster */
  'vision.explain.insight.sort-in-memory.cannot-improve':
    'A ordenação acontece em memória, após ler todas as correspondências. Esse é o trabalho que estes dados exigem, e não há uma forma mais rápida.',
  /** Link under the plan insights to the guide on fast queries */
  'vision.explain.insights.guide': 'GROQ de alto desempenho',
  /** Heading of the plan insights in the Explain panel */
  'vision.explain.insights.title': 'O que se destaca',
  /** Shown in the Explain panel while there is a query but an option, the API version, is unfinished */
  'vision.explain.invalid-options': 'Corrija a versão da API em Opções para explicar a query.',
  /** Shown in the Explain panel while there is a query but the params are not valid */
  'vision.explain.invalid-params': 'Corrija os erros em Parâmetros para explicar a query.',
  /** Button in the Explain panel fetching the query plan */
  'vision.explain.plan': 'Mostrar o plano da query',
  /** Shown when the query plan could not be fetched */
  'vision.explain.plan-failed': 'Não foi possível obter o plano da query: {{message}}',
  /** Heading of the query plan in the Explain panel */
  'vision.explain.plan-title': 'Plano da query',
  /** Heading of the explanation's list of changes that would make the query faster */
  'vision.explain.suggestions.title': 'Veja como você pode melhorar sua query',
  /** Verdict of an explanation: the query does slow work, but there is no faster way to get its data */
  'vision.explain.verdict.cannot-improve':
    'Esta query exige algum trabalho, mas na verdade não há uma maneira mais rápida de obter esses dados',
  /** Verdict of an explanation: a change to the query would make it faster */
  'vision.explain.verdict.improvable': 'Esta query pode ser mais rápida',
  /** Verdict of an explanation: the query runs well as it is */
  'vision.explain.verdict.performant': 'Esta é uma query boa e rápida',
  /** Toast shown after a code snippet was copied */
  'vision.export-query.copied': 'Snippet copiado para a área de transferência',
  /** Label for the button that copies a code snippet */
  'vision.export-query.copy': 'Copiar snippet',
  /** Label for the button that copies every file of a code snippet, each under a comment with its path */
  'vision.export-query.copy-all': 'Copiar todos os arquivos',
  /** Accessible label and tooltip of the icon button in a file's header that copies that file */
  'vision.export-query.copy-file': 'Copiar arquivo',
  /** Explanation at the top of the export query dialog */
  'vision.export-query.description': 'Execute esta query fora do studio com um destes snippets.',
  /** Note under the curl snippet when the query is sent as a request body rather than in the URL */
  'vision.export-query.post-body-note':
    'A query e os parâmetros somam {{size}} caracteres como parâmetros de busca; a partir de {{limit}}, o @sanity/client os envia como corpo JSON em vez de na URL, e o snippet faz o mesmo.',
  /** Title of the dialog that exports the query as code snippets */
  'vision.export-query.title': 'Exportar query',
  /** Note under a snippet that reads an API token, because its perspective includes drafts or releases */
  'vision.export-query.token-env-note':
    'A perspective {{perspective}} retorna rascunhos ou versões de release, que somente uma requisição autenticada pode ler. Defina SANITY_API_TOKEN com um token com acesso de leitura, apenas no servidor.',
  /** Toast shown after the generated code was copied */
  'vision.export-types.copied': 'Código copiado para a área de transferência',
  /** Label for the button that copies the generated code */
  'vision.export-types.copy': 'Copiar código',
  /** Shown in the types dialog when there is neither a schema evaluation nor a result */
  'vision.export-types.empty':
    'Execute a query primeiro para haver um resultado do qual derivar os tipos.',
  /** Why the workspace schema could not be used for the types; shown under the result fallback note */
  'vision.export-types.schema-unavailable':
    'Não foi possível usar o schema do workspace para esta query: {{message}}',
  /** Note shown when the types were derived from the fetched result instead of the schema */
  'vision.export-types.source.result':
    'Inferido a partir do resultado obtido, pois a query não pôde ser avaliada com o schema do workspace.',
  /** Note shown when the types were derived from the workspace schema */
  'vision.export-types.source.schema':
    'Inferido a partir do schema do workspace, da mesma forma que o sanity typegen faz.',
  /** Shown when the schema cannot be evaluated and the shown result belongs to an older query */
  'vision.export-types.stale-result':
    'O resultado exibido foi obtido para outra query ou outros parâmetros. Execute a query atual primeiro para haver um resultado do qual derivar os tipos.',
  /** Title of the dialog exporting TypeScript types for the result */
  'vision.export-types.title-typescript': 'Exportar TypeScript',
  /** Title of the dialog exporting a Zod schema for the result */
  'vision.export-types.title-zod': 'Exportar Zod',
  /** Button of a library function the query does not declare, which declares it at the top */
  'vision.functions.add': 'Adicionar à consulta',
  /** Shown on a library function the query declares the same way */
  'vision.functions.declared': 'Nesta consulta',
  /** Lint action on a call of a library function the query does not declare */
  'vision.functions.editor.add-from-library': 'Declarar',
  /** Note in a function's hover documentation: the API version it needs */
  'vision.functions.editor.api-version': 'Requer a versão da API {{version}} ou posterior',
  /** Detail of a completion for a custom function the query declares */
  'vision.functions.editor.completion-declared': 'nesta consulta',
  /** Detail of a completion for a library function, which declares it too */
  'vision.functions.editor.completion-library': 'da sua biblioteca',
  /** Note in the hover documentation of a custom function the query declares */
  'vision.functions.editor.declared-on': 'Função personalizada, declarada na linha {{line}}',
  /** Note in the hover documentation of the functions that only work in delta mode */
  'vision.functions.editor.delta-only':
    'Só funciona no modo delta, onde webhooks e Sanity Functions executam os seus filtros',
  /** Button over a selected projection in the query editor, turning it into a custom function */
  'vision.functions.editor.extract': 'Extrair para função',
  /** Note in the hover documentation of a library function the query does not declare */
  'vision.functions.editor.in-library':
    'Na sua biblioteca de funções, não declarada nesta consulta',
  /** Link at the end of a built-in function's hover documentation */
  'vision.functions.editor.reference': 'Referência das funções GROQ',
  /** Explanation under the library heading in the Functions panel */
  'vision.functions.library.description':
    'Guardada neste navegador para todos os dataset do projeto. Os preenchimentos automáticos sugerem estas funções, e o lint oferece declarar uma que a consulta chame.',
  /** Shown in the Functions panel while the library is empty */
  'vision.functions.library.empty':
    'Guarde uma função declarada na consulta para usá-la em outras consultas.',
  /** Heading of the functions library in the Functions panel */
  'vision.functions.library.title': 'Biblioteca',
  /** Shown in the Functions panel while the query declares no custom functions */
  'vision.functions.query.empty':
    'Declare funções personalizadas no início da consulta, ou coloque o cursor numa projeção, como author->{name}, e pressione o botão de extrair sobre o editor ({{shortcut}}).',
  /** Heading of the functions the query declares in the Functions panel */
  'vision.functions.query.title': 'Nesta consulta',
  /** Removes a function from the library */
  'vision.functions.remove': 'Remover da biblioteca',
  /** Button of a library function the query declares differently, which puts the library's version in */
  'vision.functions.replace': 'Substituir na consulta',
  /** Accessible name of a declared function in the Functions panel, which selects it in the editor */
  'vision.functions.reveal': 'Mostrar {{name}} no editor',
  /** Button of a function the query declares that is not in the library yet */
  'vision.functions.save': 'Guardar na biblioteca',
  /** Shown on a function the query declares the way the library has it */
  'vision.functions.saved': 'Guardada',
  /** Button of a function the query declares differently from the library's version */
  'vision.functions.update': 'Atualizar biblioteca',
  /** Button over the query editor that opens the bar writing a query from a description */
  'vision.generate.button': 'Gerar',
  /** Closes the generate query bar */
  'vision.generate.close': 'Fechar',
  /** Explanation under the generate query field */
  'vision.generate.description':
    'As Sanity Agent Actions escrevem a GROQ a partir da sua descrição e dos tipos de documento, e o Content Lake verifica cada tentativa; cada tentativa usa um crédito de IA. Isto substitui a query deste separador e executa-a; desfazer no editor recupera a query anterior.',
  /** Shown when no query could be generated, above the reason */
  'vision.generate.failed': 'Não foi possível gerar a query',
  /** Accessible label of the description field in the generate query bar */
  'vision.generate.label': 'O que deve a query obter?',
  /** Opens the last rejected attempt, without running it, to fix it by hand */
  'vision.generate.open-anyway': 'Abrir a última tentativa',
  /** Placeholder of the description field in the generate query bar */
  'vision.generate.placeholder':
    'Os 10 autores mais recentes, ordenados por apelido e depois por nome próprio',
  /** Shown while the first attempt at a query is written */
  'vision.generate.progress': 'A escrever a query…',
  /** Shown while a rejected attempt is retried */
  'vision.generate.progress-retry': 'A corrigir a query (tentativa {{attempt}} de {{max}})…',
  /** Button generating the query */
  'vision.generate.submit': 'Gerar',
  /** Link at the bottom of a help popover, to the docs page about what it explains */
  'vision.help.read-docs': 'Ler a documentação',
  /** Heading of the explanation summary an AI improvement of the query followed, in the history */
  'vision.history.ai.explanation': 'Explicação',
  /** In a history entry, what the AI was asked when it fitted the query to the document list */
  'vision.history.ai.fit-document-list':
    'Foi pedido que se alterasse a query para que a vista Documentos possa listar o seu resultado',
  /** Heading of the lint findings Fix with AI was asked to fix, in the history */
  'vision.history.ai.lint-findings': 'Resultados do lint',
  /** Where a lint finding Fix with AI was asked to fix is, in the history */
  'vision.history.ai.lint-location': 'Linha {{line}}, coluna {{column}}',
  /** Heading of the description the user wrote for Generate query or Edit with AI, in the history */
  'vision.history.ai.prompt': 'Prompt',
  /** Heading of the explanation's suggestions an AI improvement made, in the history */
  'vision.history.ai.suggestions': 'Sugestões',
  /** Badge on a history entry the API CDN answered */
  'vision.history.cdn': 'API CDN',
  /** Badge on a history entry the API CDN answered from its cache */
  'vision.history.cdn-cache-hit': 'Acerto na cache da CDN',
  /** A history entry whose result differs from the previous result, which is no longer kept */
  'vision.history.changed': 'Alterado',
  /**
   * Toggle on a history entry that shows how its request and result differ from the previous
   * successful fetch
   */
  'vision.history.changes': 'Alterações',
  /** Shown instead of the changes when they could not be loaded or rendered */
  'vision.history.changes-failed': 'Não foi possível mostrar as alterações.',
  /** Button retrying to show the changes of a history entry */
  'vision.history.changes-retry': 'Tentar novamente',
  /** Above the changes of a history entry: the fetch they are compared with */
  'vision.history.compared-with': 'Comparado com a obtenção às {{time}}',
  /**
   * Label of the diff of the GROQ query in the changes of a history entry an AI action wrote: the
   * query the action started from, and the one it wrote
   */
  'vision.history.diff.ai-query': 'Query antes e depois da IA',
  /** Label of the diff of the GROQ params in a history entry's changes */
  'vision.history.diff.params': 'Parâmetros',
  /** Label of the diff of the GROQ query in a history entry's changes */
  'vision.history.diff.query': 'Consulta',
  /** Instead of the query diff, when the two queries only differ in whitespace and line breaks */
  'vision.history.diff.query-formatting-only': 'Apenas a formatação foi alterada',
  /** Label of the diff of the query result in a history entry's changes */
  'vision.history.diff.result': 'Resultado',
  /**
   * Label of the diff of the request URL in a history entry's changes: the API host, version and
   * dataset, and options such as the perspective
   */
  'vision.history.diff.url': 'URL da solicitação',
  /** Empty state of the history panel */
  'vision.history.empty': 'Nada foi buscado ainda',
  /** Status label for a failed fetch in the history */
  'vision.history.failed': 'Falhou',
  /** Button putting the hidden fields back into the diff out of a history entry's changes */
  'vision.history.hide-hidden': 'Ocultá-los',
  /** Next to a history entry's changes: the fields the diff leaves out */
  'vision.history.hiding': 'Ocultando {{fields}}',
  /** A history entry whose result only differs from the previous one in hidden fields */
  'vision.history.only-hidden-changed': 'Apenas campos ocultos foram alterados',
  /** History reason: Edit with AI changed the tab's query as the user described, and ran it */
  'vision.history.reason.ai.edit': 'Editada com IA',
  /** History reason: AI rewrote the query so its result lists documents, and ran it */
  'vision.history.reason.ai.fit-document-list': 'Atualizada para a lista de documentos com IA',
  /** History reason: Fix with AI in the Lint panel fixed the query's lint findings, and ran it */
  'vision.history.reason.ai.fix-lint': 'Problemas de lint corrigidos com IA',
  /** History reason: Generate query wrote a query from the user's description, and ran it */
  'vision.history.reason.ai.generate': 'Gerada com IA',
  /** History reason: Improve query made the explanation's suggestions to the query, and ran it */
  'vision.history.reason.ai.improve': 'Melhorada com IA a partir da explicação',
  /** History reason: a tab opened with a generated query fetched it */
  'vision.history.reason.generated': 'Consulta gerada',
  /** History reason: a link to the tool named a query URL, which opened in a tab and ran */
  'vision.history.reason.link': 'Link aberto',
  /** History reason: a live event matched the query's sync tags */
  'vision.history.reason.live': 'Atualização em tempo real',
  /** History reason: the live connection asked every client to refetch */
  'vision.history.reason.live-restart': 'Conexão em tempo real reiniciada',
  /** History reason: a saved query was loaded into a tab that refetches automatically */
  'vision.history.reason.load': 'Consulta carregada',
  /** History reason: the fetch button was pressed */
  'vision.history.reason.manual': 'Botão de busca',
  /** History reason: dataset, API version or perspective changed while refetching automatically */
  'vision.history.reason.options': 'Opções alteradas',
  /** History reason: a query URL was pasted into the tab, which runs it */
  'vision.history.reason.paste': 'URL colada',
  /** History reason: a tab that refetches automatically was opened again, or the studio reloaded */
  'vision.history.reason.resume': 'Nova busca automática retomada',
  /** History reason: the keyboard shortcut was used */
  'vision.history.reason.shortcut': 'Atalho de teclado',
  /** A history entry whose result is the same as the previous result, for a changed request */
  'vision.history.same-result': 'Mesmo resultado',
  /** Button showing the hidden fields in a history entry's changes */
  'vision.history.show-hidden': 'Mostrá-los',
  /** Next to a history entry's changes while the hidden fields are shown */
  'vision.history.showing-hidden': 'Mostrando {{fields}}, ocultos por padrão',
  /** A history entry whose result, or the previous one, is too large to compare */
  'vision.history.too-large': 'Grande demais para comparar',
  /** A history entry whose result is the same as the previous result */
  'vision.history.unchanged': 'Sem alterações',
  /** Shown in the Lint panel while the query has no lint findings */
  'vision.lint.empty':
    'Nenhum problema de lint encontrado. Os problemas que o linter GROQ detecta na consulta são listados aqui enquanto você digita; escolha um para selecioná-lo no editor.',
  /** Button in the Lint panel that fixes the listed problems with Agent Actions */
  'vision.lint.fix': 'Corrigir com IA',
  /** Shown when the lint problems could not be fixed, above the reason */
  'vision.lint.fix.failed': 'Não foi possível corrigir os problemas',
  /** Opens the last rejected fix, without running it, to finish by hand */
  'vision.lint.fix.open-anyway': 'Abrir a última tentativa',
  /** Shown while the fixed query is written */
  'vision.lint.fix.progress': 'Corrigindo a consulta…',
  /** Button in the Lint panel when every listed problem has a suggestion, which it writes in place without Agent Actions */
  'vision.lint.fix.suggestions': 'Aplicar sugestões',
  /** Where a lint finding sits in the query, shown under its message */
  'vision.lint.position': 'Linha {{line}}, coluna {{column}}',
  /** Where a lint finding caused by a param's value is: the param, and the item in it (`type`, `types[1]`) */
  'vision.lint.position-param': 'Parâmetros · {{param}}',
  /** Severity badge of a lint finding */
  'vision.lint.severity.error': 'Erro',
  /** Severity badge of a lint finding */
  'vision.lint.severity.hint': 'Dica',
  /** Severity badge of a lint finding */
  'vision.lint.severity.info': 'Informação',
  /** Severity badge of a lint finding */
  'vision.lint.severity.warning': 'Aviso',
  /** Lint action writing the type, field or operator a schema finding suggests */
  'vision.lint.use-suggestion': 'Usar {{suggestion}}',
  /** Button in the request column's action bar that refetches automatically */
  'vision.live.button': 'Busca ao vivo',
  /** Tooltip of the Live button while automatic refetching is off */
  'vision.live.button.start': 'Buscar novamente sempre que os documentos no resultado mudarem',
  /** Tooltip of the Stop live button, while the tab refetches automatically */
  'vision.live.button.stop':
    'Parar de buscar quando os documentos no resultado mudarem. Fetch continua buscando sob demanda, para resultados que nenhuma alteração de documento afeta, como now()',
  /** Error shown when the live connection breaks */
  'vision.live.error': 'Atualizações ao vivo desconectadas: {{message}}',
  /** The Live fetch button while the tab refetches automatically, stopping it */
  'vision.live.stop': 'Parar ao vivo',
  /** Button in the Mutate panel adding a mutation to the list */
  'vision.mutate.add': 'Adicionar mutação',
  /** Adds a mutation creating a document, with the type of the result's first document */
  'vision.mutate.add.create': 'Criar um documento',
  /** Adds a mutation deleting a document, its ID to fill in */
  'vision.mutate.add.delete': 'Excluir um documento',
  /** Adds a mutation deleting the documents of the shown result */
  'vision.mutate.add.delete-result': 'Excluir os documentos do resultado',
  /** Adds a mutation patching a document, its ID to fill in */
  'vision.mutate.add.patch': 'Aplicar patch a um documento',
  /** Adds a mutation patching the documents of the shown result */
  'vision.mutate.add.patch-result': 'Aplicar patch aos documentos do resultado',
  /** Shown once the mutations were applied */
  'vision.mutate.applied': undefined, // 'Applied to {{dataset}} in transaction {{transactionId}}. Documents changed: {{count}}.'
  /** Button applying the mutations a dry run showed */
  'vision.mutate.apply': 'Aplicar a {{dataset}}',
  /** Heading of the error shown when applying the mutations failed */
  'vision.mutate.apply-failed': 'As mutações não foram aplicadas',
  /** Next to Apply while the mutations as they are have had no dry run */
  'vision.mutate.apply-needs-preview':
    'Aplicar envia o que uma simulação mostrou: execute uma primeiro.',
  /** Option giving array items without a _key one */
  'vision.mutate.auto-keys': 'Adicionar uma _key aos itens de array que não têm uma',
  /** Under the option giving array items a _key */
  'vision.mutate.auto-keys.description':
    'O studio precisa de uma em cada item de array para editá-lo.',
  /** Button showing a document's changes in the dry run */
  'vision.mutate.changes': 'Alterações',
  /** Shown instead of a document's changes when they could not be loaded or rendered */
  'vision.mutate.changes-failed': 'Não foi possível mostrar as alterações.',
  /** Button retrying to show a document's changes */
  'vision.mutate.changes-retry': 'Tentar novamente',
  /** What the Mutate panel does */
  'vision.mutate.description':
    'Escreva mutações como a Mutations API as recebe, em uma lista: create, createOrReplace, createIfNotExists, delete e patch, por ID ou por uma consulta GROQ. Uma simulação mostra o que elas fariam a cada documento sem alterar nada; Aplicar então as grava no dataset em uma única transação, com a sua conta.',
  /** What the API says went wrong with one of the mutations */
  'vision.mutate.failure-item': 'Mutação {{index}}: {{message}}',
  /** Tooltip and accessible label of the button opening the generate mutations field */
  'vision.mutate.generate.button': 'Gerar mutações',
  /** Explanation under the generate mutations field */
  'vision.mutate.generate.description':
    'Os Sanity Agent Actions escrevem as mutações a partir da sua descrição, dos documentos do resultado e dos seus tipos, e uma simulação verifica cada tentativa; cada tentativa usa um crédito de IA. Eles substituem as mutações aqui, onde desfazer as traz de volta; nada é gravado até você aplicá-las.',
  /** Shown when no mutations could be generated, above the reason */
  'vision.mutate.generate.failed': 'Não foi possível gerar as mutações',
  /** Accessible label of the description field in the generate mutations bar */
  'vision.mutate.generate.label': 'O que as mutações devem fazer?',
  /** Placeholder of the description field in the generate mutations bar */
  'vision.mutate.generate.placeholder': 'Alterar o título dos documentos do resultado para foobar',
  /** Shown while the first attempt at the mutations is written */
  'vision.mutate.generate.progress': 'Escrevendo as mutações…',
  /** Shown while an attempt the dry run turned down is retried */
  'vision.mutate.generate.progress-retry':
    'Corrigindo as mutações (tentativa {{attempt}} de {{max}})…',
  /** Under the dry run: the fields the diffs leave out */
  'vision.mutate.hiding': 'As alterações omitem {{fields}}, como o History.',
  /** Shown when the mutations are not valid JSON */
  'vision.mutate.invalid-json': 'As mutações não são um JSON válido: {{message}}',
  /** Shown when a mutation does not name exactly one thing to do */
  'vision.mutate.invalid-mutation':
    'A mutação {{index}} precisa de exatamente um entre create, createOrReplace, createIfNotExists, delete ou patch.',
  /** Label of the mutations editor */
  'vision.mutate.mutations': 'Mutações',
  /** The dry run touched no documents */
  'vision.mutate.no-documents': 'As mutações não afetam nenhum documento.',
  /** Shown when the JSON is not a list of mutations */
  'vision.mutate.not-a-list':
    'Escreva uma lista de mutações, uma única mutação ou um corpo de requisição com uma lista de mutações.',
  /** Under the dry run when it touched more documents than it compares */
  'vision.mutate.not-shown': undefined, // 'Documents also touched, not compared here: {{count}}'
  /** A document the mutations create */
  'vision.mutate.operation.create': 'Criar',
  /** A document the mutations delete */
  'vision.mutate.operation.delete': 'Excluir',
  /** A document the mutations touch without changing its content */
  'vision.mutate.operation.none': 'Sem alteração',
  /** A document the mutations change */
  'vision.mutate.operation.update': 'Atualizar',
  /** Button running the mutations as a dry run */
  'vision.mutate.preview': 'Execução de teste',
  /** Heading of the error shown when the dry run failed */
  'vision.mutate.preview-failed': 'A execução de teste falhou',
  /** Heading of the dry run's outcome */
  'vision.mutate.preview-heading': 'Execução de teste',
  /** Shown over a dry run made for other mutations, another dataset or other options */
  'vision.mutate.stale':
    'As mutações, o dataset ou as opções mudaram após esta execução de teste. Execute-a novamente para aplicá-los.',
  /** How many documents the dry run changes and leaves as they are */
  'vision.mutate.summary': 'Alterados: {{changed}} · Inalterados: {{unchanged}}',
  /** In the Response panel: whether a cache answered the query */
  'vision.network.cache': 'Cache',
  /** The API CDN answered from its cache */
  'vision.network.cache.hit': 'Hit',
  /** Under the details of a CDN cache hit */
  'vision.network.cache.hit-explained':
    'A CDN respondeu com uma resposta que tinha em cache, a partir de um local próximo a você; a consulta não chegou à API.',
  /** The API CDN answered with a response this session had not seen */
  'vision.network.cache.miss': 'Miss, até onde esta sessão consegue saber',
  /** The API answered, which caches nothing */
  'vision.network.cache.none': 'Nenhum, a API responde a cada requisição com conteúdo atualizado',
  /** In the Response panel: the round trip, from sending the query to the end of the response */
  'vision.network.end-to-end-time': 'Tempo de ponta a ponta',
  /** In the Response panel: the endpoint that answered */
  'vision.network.endpoint': 'Respondido por',
  /** The live API answered */
  'vision.network.endpoint.api': 'API',
  /** The API CDN answered */
  'vision.network.endpoint.cdn': 'API CDN',
  /** In the Response panel: the time the query took on the server */
  'vision.network.execution-time': 'Tempo de execução',
  /** In the Response panel: the HTTP method the query was sent with */
  'vision.network.method': 'Método',
  /** The query and its params went in the URL */
  'vision.network.method.get': 'GET, com a consulta e os parâmetros na URL',
  /** The query and its params went in the request body */
  'vision.network.method.post': 'POST, com a consulta e os parâmetros como corpo JSON',
  /** Under the method of a POST request: why the query was not sent in the URL */
  'vision.network.method.post-explained':
    'A consulta e os parâmetros somam {{size}} caracteres como parâmetros de busca; a partir de {{limit}}, o @sanity/client os envia como corpo JSON, pois a API limita o tamanho de uma URL. As opções permanecem na URL.',
  /** In the Response panel: the region the query ran in */
  'vision.network.region': 'Consulta executada em',
  /** The response did not say where the query ran */
  'vision.network.region.unknown': 'Não informado',
  /**
   * In the Response panel: the round trip and the time on the server
   * @deprecated no longer in use
   */
  'vision.network.timing': 'Tempo',
  /** In the Response panel: the trace of the request, for Sanity support */
  'vision.network.trace': 'ID de rastreamento',
  /** Tooltip next to the endpoint in the Response panel while queries go to the API */
  'vision.network.use-cdn-hint':
    'Ative Usar a CDN da API em Opções para enviar consultas através da CDN.',
  /** Names the info button that shows how to send queries through the API CDN */
  'vision.network.use-cdn-hint.label': 'Sobre a CDN da API',
  /** Label of the browser's marker on the Response panel's globe, placed from its time zone */
  'vision.network.you': 'Você',
  /** Heading of the API version list's dated versions, below its Today option */
  'vision.options.api-version.dated': 'Versões com data',
  /** Under vX in the API version list */
  'vision.options.api-version.experimental': 'Experimental',
  /** Under v1 in the API version list */
  'vision.options.api-version.legacy': 'Legado, não recomendado',
  /** Under the first option of the API version list, which is today's date */
  'vision.options.api-version.today': 'Hoje',
  /** Under the API version content variants need, in the API version list */
  'vision.options.api-version.variants': 'Necessária para variantes',
  /** The first and default option of the dataset, perspective and variant menus, which follows the workspace and navbar */
  'vision.options.auto': 'Automático',
  /** What a picker's button shows while Auto is selected; the name is what Auto resolves to */
  'vision.options.auto.button': 'Automático ({{name}})',
  /** Label of the Options field that holds the API CDN switch */
  'vision.options.caching-label': 'Cache',
  /** Under the dataset menu's Auto option: the workspace's dataset, which it follows */
  'vision.options.dataset.auto.subtitle': 'Dataset do workspace: {{dataset}}',
  /** Shown in the dataset menu when the search matches no dataset */
  'vision.options.dataset.no-matches': 'Nenhum dataset corresponde',
  /** Heading of the dataset menu's datasets no workspace of this project uses */
  'vision.options.dataset.other-datasets': 'Outros datasets',
  /** Placeholder of the search field at the top of the dataset menu */
  'vision.options.dataset.search-placeholder': 'Pesquisar datasets',
  /** Heading of the dataset menu's datasets the other workspaces of this project use */
  'vision.options.dataset.workspace-datasets': 'Datasets do workspace',
  /** Label for the "Include content source map" switch */
  'vision.options.include-source-map': 'Incluir mapa de origem do conteúdo',
  /** Description for the "Include content source map" switch, in its info tooltip */
  'vision.options.include-source-map.description':
    'Adiciona resultSourceMap à resposta, exibido na aba Content Source Map.',
  /** Under the perspective menu's Auto option; the name is the navbar's perspective */
  'vision.options.perspective.auto.subtitle': 'Segue o studio: {{name}}',
  /** Under the perspective menu's API default option while the API version does not parse */
  'vision.options.perspective.default.subtitle': 'O padrão da versão da API',
  /**
   * Under the perspective menu's API default option: the perspective the API applies to a query
   * without one, for the selected API version
   */
  'vision.options.perspective.default.subtitle-for-version':
    'Padrão: {{perspective}} na versão da API {{apiVersion}}',
  /** Names the help button beside the perspective menu, which explains perspectives */
  'vision.options.perspective.help': 'Sobre perspectives',
  /** Heading of the perspective menu's group of perspectives only Vision offers */
  'vision.options.perspective.more': 'Mais perspectives',
  /** Shown in the perspective menu when the search matches no perspective */
  'vision.options.perspective.no-matches': 'Nenhuma perspective corresponde',
  /**
   * Notice in Options while the API version is too old for any perspective, so queries go out
   * without one. The perspective is named as the perspective select names it; the required
   * version is the first one that takes perspectives.
   */
  'vision.options.perspective.not-sent':
    'A perspective {{perspective}} não é enviada: a versão da API {{apiVersion}} não suporta perspectives, por isso as consultas são executadas sem uma. Use {{requiredApiVersion}} ou posterior para aplicá-la.',
  /**
   * Notice in Options while the API version is too old for release perspectives (a pinned
   * release, scheduled drafts), so queries go out without a perspective. The required version is
   * the first one that takes releases in a perspective.
   */
  'vision.options.perspective.not-sent-release':
    'A perspective {{perspective}} não é enviada: a versão da API {{apiVersion}} não suporta perspectives de release, por isso as consultas são executadas sem uma. Use {{requiredApiVersion}} ou posterior para aplicá-la.',
  /** Under the perspective menu's raw option */
  'vision.options.perspective.raw.subtitle':
    'Todos os documentos como armazenados, incluindo rascunhos e versões',
  /** Placeholder of the search field at the top of the perspective menu */
  'vision.options.perspective.search-placeholder': 'Pesquisar perspectives',
  /** Label of the switch that sends queries to the API CDN */
  'vision.options.use-cdn': 'Usar a CDN da API',
  /** Note in the API CDN switch's info tooltip while the studio signs in with a cookie */
  'vision.options.use-cdn.anonymous':
    'Este studio autentica você com um cookie, que a CDN da API nunca recebe: ela responde como responderia a um visitante anónimo, com o que um dataset público mostra.',
  /**
   * Why the API CDN is asked for but not used: the perspective is the one the perspective
   * select shows, such as "Global (drafts)"
   */
  'vision.options.use-cdn.blocked':
    'A CDN da API não serve rascunhos nem releases, por isso as consultas com a perspective {{perspective}} vão para a API. Com published ou raw, usam a CDN.',
  /** Heading of the notice shown while the perspective keeps queries off the API CDN */
  'vision.options.use-cdn.blocked.title': 'As consultas vão para a API, não para a CDN',
  /** Description of the API CDN switch, in its info tooltip */
  'vision.options.use-cdn.description':
    'Envia a consulta para a CDN da API, como useCdn: true no @sanity/client, com as perspectives published e raw: rascunhos e releases vão sempre para a API. As respostas ficam em cache por até um minuto; o painel Response indica quando uma veio da cache.',
  /** The short line under the API CDN switch; the rest is in its tooltip */
  'vision.options.use-cdn.summary': 'Respostas em cache, para published e raw',
  /** Button in the API CDN notice switching the tab to the published perspective */
  'vision.options.use-cdn.use-published': 'Usar a perspective published',
  /** Label of the variant field */
  'vision.options.variant-label': 'Variante',
  /** Under the variant menu's Auto option; the name is the navbar's variant */
  'vision.options.variant.auto.subtitle': 'Segue o studio: {{name}}',
  /** Under the variant menu's Auto option while the navbar has no variant selected */
  'vision.options.variant.auto.subtitle-none': 'Segue o studio, que não tem nenhuma selecionada',
  /** Variant option sending no variant */
  'vision.options.variant.none': 'Nenhuma',
  /** Under the variant menu's None option */
  'vision.options.variant.none.subtitle': 'Consultas sem variante',
  /**
   * Accessible name of the chip in the request column's action bar while the tab queries another
   * dataset than the workspace; the chip shows a database icon and the dataset name
   */
  'vision.overrides.dataset.button': 'Dataset {{dataset}}',
  /** Tooltip of the dataset override chip */
  'vision.overrides.dataset.tooltip':
    'O dataset {{dataset}} difere do dataset do workspace {{workspaceDataset}}. Selecione para alterar em Options.',
  /**
   * Accessible name of the chip in the request column's action bar while the tab's perspective
   * differs from the navbar's; the chip shows the perspective menu's icon and the perspective name
   */
  'vision.overrides.perspective.button': 'Perspective {{perspective}}',
  /** Tooltip of the perspective override chip; both names as the perspective select shows them */
  'vision.overrides.perspective.tooltip':
    'A perspective {{perspective}} difere da perspective global {{globalPerspective}}. Selecione para alterar em Options.',
  /** Chip in the request column's action bar while the tab sends no variant but the navbar has one */
  'vision.overrides.variant.button': 'Sem variante',
  /** Tooltip of the variant override chip */
  'vision.overrides.variant.tooltip':
    'As consultas não enviam variante, o que difere da variante global {{variant}}. Selecione para alterar em Options.',
  /** Accessible label for collapsing a bottom panel */
  'vision.panel.collapse': 'Recolher painel',
  /** Label of the Delta tab in the response panel, which tests the query in delta mode */
  'vision.panel.delta': 'Delta',
  /** Accessible label for expanding a bottom panel */
  'vision.panel.expand': 'Expandir painel',
  /** Label of the "Explain" tab in the response panel: the query plan and an explanation */
  'vision.panel.explain': 'Explicar',
  /** Label of the Functions tab in the request panel */
  'vision.panel.functions': 'Funções',
  /** Label of the "History" tab in the response panel */
  'vision.panel.history': 'Histórico',
  /** Label of the "Lint" tab in the request panel, listing the query's lint findings */
  'vision.panel.lint': 'Lint',
  /** Label of the Lint tab when the query has findings. `count` is how many */
  'vision.panel.lint-count': undefined, // 'Lint ({{count}})'
  /** Label of the Mutate tab in the response panel, which runs and applies mutations */
  'vision.panel.mutate': 'Mutar',
  /** Label of the "Options" panel in the request column */
  'vision.panel.options': 'Opções',
  /** Label of the "Response" tab in the response panel */
  'vision.panel.response': 'Resposta',
  /** Label of the "Content Source Map" tab in the response panel */
  'vision.panel.source-map': 'Content Source Map',
  /** Button adding an item to a list param in the params form */
  'vision.params-form.add-item': 'Adicionar item',
  /** Placeholder of a params form field that takes any JSON value */
  'vision.params-form.any-placeholder': 'Qualquer valor JSON; outro texto é enviado como string',
  /** Accessible label of the button setting a param the query treats as optional to null */
  'vision.params-form.clear': 'Definir ${{name}} como null',
  /** Accessible label of the info icon showing a params form field's type and usages */
  'vision.params-form.details': 'Sobre ${{name}}',
  /** Shown in the params form when the query uses no params */
  'vision.params-form.empty': 'A query não usa parâmetros. Cada $name nela recebe um campo aqui.',
  /** Shown in the params form while the params JSON cannot be parsed */
  'vision.params-form.invalid-json':
    'Os parâmetros não são um JSON válido. Corrija-os na visualização JSON para editá-los aqui.',
  /** A boolean param's value is not true or false; it is sent anyway */
  'vision.params-form.invalid.boolean': 'Não é true nem false; enviado como {{value}}',
  /** A document type param's value is not a document type of the workspace; it is sent anyway */
  'vision.params-form.invalid.document-type':
    'Não é um tipo de documento neste workspace; enviado mesmo assim',
  /** A whole number param (a slice bound, a count, a field of whole numbers) holds a fraction */
  'vision.params-form.invalid.integer': 'Não é um número inteiro; enviado mesmo assim',
  /** A list param's value is not a list; it is sent anyway */
  'vision.params-form.invalid.list': 'Não é uma lista; enviado como {{value}}',
  /** A number param's value is above the largest value the query or the schema takes */
  'vision.params-form.invalid.max': 'Maior que {{max}}; enviado mesmo assim',
  /** A number param's value is below the smallest value the query or the schema takes */
  'vision.params-form.invalid.min': 'Menor que {{min}}; enviado mesmo assim',
  /** A number param's value is not a number; it is sent anyway */
  'vision.params-form.invalid.number': 'Não é um número; enviado como texto',
  /** A param's value is not one of the values the schema allows; it is sent anyway */
  'vision.params-form.invalid.option': 'Não é um dos valores conhecidos; enviado mesmo assim',
  /** A text param's value is not text; it is sent anyway */
  'vision.params-form.invalid.string': 'Não é texto; enviado como {{value}}',
  /** Accessible label of an item input of a list param in the params form */
  'vision.params-form.item-label': '${{name}}, item {{index}}',
  /** Placeholder of an item input of a list param in the params form */
  'vision.params-form.item-placeholder': 'Item',
  /**
   * Shown under a list param in the Form view when it has more items than the form renders.
   * Switch to the JSON view to edit the rest.
   */
  'vision.params-form.list-truncated': undefined, // 'Showing the first {{shown}} of {{count}} items. Switch to JSON to edit the rest.'
  /** Shown in the params form when the workspace schema could not be read */
  'vision.params-form.no-schema':
    'Os tipos vêm apenas da consulta: não foi possível ler o schema do workspace.',
  /** Shown in the params form while the params JSON is valid but not an object, such as a list; fields would replace it */
  'vision.params-form.not-an-object':
    'Os parâmetros não são um objeto JSON, por isso são enviados como {}. Altere-os para um objeto na visualização JSON para editá-los aqui.',
  /** Placeholder of a params form field without a value, and the state of an unset boolean */
  'vision.params-form.not-set': 'Não definido',
  /** Placeholder of a params form field whose param is null; typing sends text instead */
  'vision.params-form.null': 'null',
  /** Accessible label of the preview of an object param, which opens a dialog to edit its keys */
  'vision.params-form.object.edit': 'Editar {{name}}',
  /** In the dialog of an object param whose keys are neither read by the query nor set */
  'vision.params-form.object.empty':
    'A consulta não lê nenhuma chave deste parâmetro. Use o JSON dos parâmetros para adicionar algumas.',
  /** Button removing a param the query does not use from the params */
  'vision.params-form.remove': 'Remover',
  /** Button removing every param the query does not use from the params */
  'vision.params-form.remove-all': 'Remover tudo',
  /** Accessible label of the button removing an item from a list param */
  'vision.params-form.remove-item': 'Remover item',
  /** Tooltip of the alert icon of a params form field whose param has no value */
  'vision.params-form.required': 'A consulta falha até que este parâmetro tenha um valor',
  /** Shown in the params form when the query does not parse */
  'vision.params-form.syntax-error':
    'A consulta não pôde ser analisada, por isso seus parâmetros são listados sem tipos.',
  /** In the details tooltip of a params form field: the type of value the query expects */
  'vision.params-form.type-detail': 'tipo: {{type}}',
  /** Type hint of a params form field: any JSON value */
  'vision.params-form.type.any': 'qualquer valor JSON',
  /** Type hint of a params form field: true or false */
  'vision.params-form.type.boolean': 'verdadeiro ou falso',
  /** Type hint of a params form field: an ISO 8601 date and time */
  'vision.params-form.type.datetime': 'data e hora (ISO 8601)',
  /** Type hint of a params form field: a document ID */
  'vision.params-form.type.document-id': 'ID do documento',
  /** Type hint of a params form field: one of the workspace's document types */
  'vision.params-form.type.document-type': 'tipo de documento',
  /** Type hint of a params form field: a whole number */
  'vision.params-form.type.integer': 'número inteiro',
  /** Type hint of a params form field: a list of values */
  'vision.params-form.type.list': 'lista, cada {{type}}',
  /** Type hint of a params form field: a number with a largest value */
  'vision.params-form.type.max': '{{type}}, no máximo {{max}}',
  /** Type hint of a params form field: a number with a smallest value */
  'vision.params-form.type.min': '{{type}}, no mínimo {{min}}',
  /** Type hint of a params form field: a number */
  'vision.params-form.type.number': 'número',
  /** Type hint of a params form field: an object whose keys the query reads */
  'vision.params-form.type.object': 'objeto',
  /** Type hint of a params form field: one of the values the schema allows */
  'vision.params-form.type.options': undefined, // '{{type}}, one of {{count}} values'
  /** Type hint of a params form field: a number between a smallest and a largest value */
  'vision.params-form.type.range': '{{type}}, de {{min}} a {{max}}',
  /** Type hint of a params form field: text */
  'vision.params-form.type.string': 'texto',
  /** Accessible label of the info icon by the unused params heading, about where types come from */
  'vision.params-form.types-details': 'Sobre os tipos de parâmetros',
  /** Heading of the params the query does not use, listed in the params form */
  'vision.params-form.unused': 'Não usados pela query',
  /** Before the expressions that use a param, in the params form */
  'vision.params-form.used-in': 'Usado em',
  /** Accessible label of the `…` menu next to the params view tabs */
  'vision.params.actions': 'Ações dos parâmetros',
  /** Accessible label of the button next to the params view tabs that copies the params */
  'vision.params.copy': 'Copiar parâmetros',
  /** Accessible name of the params JSON editor */
  'vision.params.editor': 'Parâmetros da query, JSON',
  /** Menu item in the params `…` menu exporting TypeScript types for the params */
  'vision.params.export-typescript': 'Exportar TypeScript…',
  /** Tooltip of the params export menu items when the query uses no params */
  'vision.params.export-unavailable': 'A query não usa parâmetros para os quais exportar tipos',
  /** Menu item in the params `…` menu exporting a Zod schema for the params */
  'vision.params.export-zod': 'Exportar Zod…',
  /** Note at the top of the dialog exporting types for the params */
  'vision.params.export.source':
    'Inferido a partir de como a query usa cada parâmetro, com base no schema do workspace, da mesma forma que o formulário de parâmetros os tipifica.',
  /** Shown in the params export dialog when the workspace schema could not be read */
  'vision.params.export.source-no-schema':
    'Inferido a partir de como a query usa cada parâmetro. Não foi possível ler o schema do workspace, portanto os parâmetros comparados com campos são tipificados apenas até onde a query indica.',
  /** Caution in the params export dialog when the query does not parse */
  'vision.params.export.syntax-error':
    'A query não pôde ser analisada, portanto seus parâmetros são tipificados como unknown até que seja.',
  /** Title of the dialog exporting TypeScript types for the params */
  'vision.params.export.title-typescript': 'Exportar parâmetros como TypeScript',
  /** Title of the dialog exporting a Zod schema for the params */
  'vision.params.export.title-zod': 'Exportar parâmetros como Zod',
  /** Accessible label of the button next to the params view menu that reformats the params JSON */
  'vision.params.format': 'Formatar parâmetros',
  /** Accessible label of the params view dropdown, with the view it shows such as JSON */
  'vision.params.view.button': 'Editar parâmetros como: {{view}}',
  /** Menu item editing the params as a form inferred from the query */
  'vision.params.view.form': 'Formulário',
  /** Menu item editing the params as JSON */
  'vision.params.view.json': 'JSON',
  /** Accessible label of the menu switching how the params are edited */
  'vision.params.view.label': 'Editar parâmetros como',
  /** Toast shown after a query URL was pasted and loaded into the tab */
  'vision.paste.parsed': 'Query carregada a partir da URL colada',
  /** Toast shown after a curl command for a query was pasted and loaded into the tab */
  'vision.paste.parsed-curl': 'Query carregada a partir do comando cURL colado',
  /** Toast shown when a pasted URL used a content variant the tab does not send */
  'vision.paste.unavailable-variant':
    'A URL colada usou a variante "{{variant}}"; selecione-a na barra de navegação para executar a query com ela.',
  /** Toast shown when the dataset of a pasted URL is not available here */
  'vision.paste.unknown-dataset':
    'O dataset "{{dataset}}" da URL colada não está disponível aqui; mantendo o atual.',
  /** Toast shown when the perspective of a pasted URL cannot be used */
  'vision.paste.unsupported-perspective':
    'A perspective do URL colado não é suportada aqui; a atual será mantida.',
  /** Toast shown when a pasted URL used a content variant, but this workspace has variants switched off */
  'vision.paste.variants-disabled':
    'O URL colado usava a variante "{{variant}}"; este workspace tem as variantes desativadas, por isso a query é executada sem ela.',
  /** Accessible label for the query actions menu */
  'vision.query.actions': 'Ações da query',
  /** Tooltip when automatic refetching is not available for the API version */
  'vision.query.auto-refetch.unsupported':
    'A nova busca automática requer a versão de API v2021-03-25 ou posterior.',
  /** Accessible label of the button in the query editor's corner that copies the query */
  'vision.query.copy': 'Copiar query',
  /** Accessible name of the query editor */
  'vision.query.editor': 'Query GROQ',
  /** Menu item opening the export query dialog */
  'vision.query.export': 'Exportar query…',
  /** Accessible label of the button in the query editor's corner that reformats the query */
  'vision.query.format': 'Formatar query',
  /** Toast shown when the query could not be reformatted */
  'vision.query.prettify.failed': 'Não foi possível formatar a query',
  /** The Fetch button while a fetch is running, stopping it; paired with Stop live */
  'vision.query.stop': 'Parar',
  /** Tooltip and accessible label of the Stop button, which stops the running fetch only */
  'vision.query.stop.description': 'Parar a busca',
  /**
   * Button next to Fetch in the classic tool that switches to the redesigned one
   * @deprecated no longer in use
   */
  'vision.redesign.try': 'Experimentar o novo design',
  /**
   * Tooltip of the button next to Fetch in the classic tool that switches to the redesign
   * @deprecated no longer in use
   */
  'vision.redesign.try.description':
    'Mude para o Vision redesenhado, em beta. Pode voltar atrás a qualquer momento na barra lateral.',
  /** Empty state of the response panel before anything was fetched */
  'vision.response.empty': 'Nada foi buscado ainda',
  /** Label for the payload size in the response tab */
  'vision.response.payload-size': 'Tamanho do payload',
  /** Label for the sync tags in the response tab */
  'vision.response.sync-tags': 'Sync tags',
  /** Shown when the response carried no sync tags */
  'vision.response.sync-tags.none': 'Sem sync tags na resposta',
  /** Tooltip of a sync tag that stands for the whole of another dataset, read through a cross-dataset reference */
  'vision.response.sync-tags.other-dataset':
    'Esta tag abrange todo o dataset “{{dataset}}”, lido através de uma referência entre datasets. Com Sanity Live ou live fetch, qualquer alteração nesse dataset aciona uma nova busca.',
  /** Under the sync tags when some of them stand for nothing the lookup could find */
  'vision.response.sync-tags.partly-resolved': undefined, // '{{count}} of {{total}} sync tags could not be resolved and are shown as they came.'
  /** Under the sync tags when looking up what they stand for failed */
  'vision.response.sync-tags.resolve-failed': 'Não foi possível resolver as sync tags: {{message}}',
  /** Under the sync tags while the lookup of what they stand for is running */
  'vision.response.sync-tags.resolving': 'A resolver sync tags…',
  /** Tooltip of the Sync tags label while it shows what the tags stand for */
  'vision.response.sync-tags.show-raw': 'Mostrar as sync tags originais',
  /** Tooltip of the Sync tags label while it shows the tags as they came */
  'vision.response.sync-tags.show-resolved': 'Mostrar o que as sync tags representam',
  /** Tooltip of a sync tag the lookup could not resolve */
  'vision.response.sync-tags.unresolved':
    'Não resolvida: nenhum tipo, slug, documento ou dataset que a query compara ou lê correspondeu a esta tag dentro das {{budget}} tentativas da pesquisa.',
  /** Tooltip of the sync tag that stands for the whole dataset, the `*` or `ALL` tag */
  'vision.response.sync-tags.wildcard':
    'Esta tag abrange todo o dataset. Com Sanity Live ou live fetch, qualquer alteração no dataset aciona uma nova busca.',
  /** Under the query URL when the request went out as a POST body rather than that URL */
  'vision.response.url.sent-as-post':
    'Enviado como corpo POST: a query e os parâmetros são demasiado longos para um URL, por isso o @sanity/client enviou-os como JSON. Colar este URL no Vision continua a carregar a query.',
  /** Toast shown after the whole result was copied from the result tree or graph */
  'vision.result.copied': 'Resultado copiado para a área de transferência',
  /** Toast shown after a value in the result was copied, with its path such as [0].author.name */
  'vision.result.copied-value': '{{path}} copiado',
  /**
   * Button in the result's action bar copying the result as JSON
   * @deprecated no longer in use
   */
  'vision.result.copy': 'Copiar resultado',
  /** Button next to each property in the result tree, copying its value */
  'vision.result.copy-value': 'Copiar valor',
  /** Toast confirming the document list copied a document's ID */
  'vision.result.documents.copied-id': '{{id}} copiado',
  /** Button on a row of the document list copying the document's ID */
  'vision.result.documents.copy-id': 'Copiar ID',
  /** Empty state of a document list whose result lists no documents */
  'vision.result.documents.empty': 'O resultado não lista nenhum documento',
  /** Button in the document list that has Agent Actions change the query for the list to show it */
  'vision.result.documents.fit': 'Atualizar consulta com IA',
  /** Shown beside the button over a list whose rows lack attributes the list shows, which it names */
  'vision.result.documents.fit.description':
    'Estas linhas não têm {{fields}}. As Agent Actions podem adicioná-los à consulta, mantendo o filtro e os comentários; cada tentativa usa um crédito de IA.',
  /** Shown under the expected shape when the result is not a document list */
  'vision.result.documents.fit.description-invalid':
    'As Agent Actions podem alterar a consulta para listar documentos, mantendo o filtro e os comentários; cada tentativa usa um crédito de IA.',
  /** Shown when the query could not be changed for the document list, above the reason */
  'vision.result.documents.fit.failed': 'Não foi possível atualizar a consulta',
  /** Shown while the first attempt at the query for the document list is written */
  'vision.result.documents.fit.progress': 'Atualizando a consulta da lista…',
  /** Shown when some items of the result have no _id, with how many and how many items there are */
  'vision.result.documents.invalid.missing-id': undefined, // '{{count}} of {{total}} items have no _id, so Documents cannot list them. _id is required. _type, title, subtitle and media are optional. Expected shape:'
  /** Shown when the result is not an array, so Documents cannot list it */
  'vision.result.documents.invalid.not-array':
    'Este resultado não é um array, por isso o Documents não consegue listá-lo. _id é obrigatório. _type, title, subtitle e media são opcionais. Formato esperado:',
  /** Button on a row of the document list opening the document in a new browser tab */
  'vision.result.documents.open-new-tab': 'Abrir em nova aba',
  /** Tooltip and accessible label of the button after an `_id` or `_ref` in the result tree, opening that document */
  'vision.result.edit-document': 'Editar documento',
  /** Accessible name of the read-only editor showing the result as JSON */
  'vision.result.editor': 'Resultado, JSON',
  /** Empty state of the result view */
  'vision.result.empty': 'Execute a consulta para ver o resultado aqui',
  /** Menu item saving the result as a CSV file */
  'vision.result.export-csv': 'Salvar como CSV…',
  /** Menu item saving the result as a JSON file */
  'vision.result.export-json': 'Salvar como JSON…',
  /** Menu item opening the TypeScript export dialog */
  'vision.result.export-typescript': 'Exportar TypeScript…',
  /** Menu item opening the Zod export dialog */
  'vision.result.export-zod': 'Exportar Zod…',
  /** Button on a graph node hiding the objects and arrays it holds */
  'vision.result.graph.collapse': 'Ocultar o que contém',
  /** Button on a collapsed graph node showing the objects and arrays it holds again */
  'vision.result.graph.expand': undefined, // 'Show the {{count}} objects and arrays it holds'
  /** Button fitting the whole graph in view */
  'vision.result.graph.fit': 'Ajustar à vista',
  /** Accessible label of the graph, saying how to move around in it */
  'vision.result.graph.label':
    'Gráfico do resultado: arraste para mover, role para ampliar; com foco, as setas movem, + e - ampliam ou reduzem, 0 ajusta',
  /** Ends the note on a graph that leaves part of this result out */
  'vision.result.graph.left-out-hint': 'As visualizações em árvore e JSON mostram tudo.',
  /** The last row of a graph node with more entries than it lists */
  'vision.result.graph.more': undefined, // '… {{count}} more'
  /** Note on a graph of a result with more objects and arrays than it draws */
  'vision.result.graph.node-limit':
    'Apenas os primeiros {{nodes}} objetos e arrays são desenhados.',
  /**
   * Note on a graph whose objects or arrays have more entries than it lists; the nodes are the
   * ones in this result, each with its number of entries
   */
  'vision.result.graph.partial':
    'Apenas as primeiras {{rows}} entradas são listadas para {{nodes}}.',
  /** After the objects and arrays the note names, how many more list only their first entries */
  'vision.result.graph.partial.more': undefined, // 'and {{count}} more'
  /** An object or array in the note, with how many entries it has (always more than listed) */
  'vision.result.graph.partial.node': '{{name}} ({{entries}} entradas)',
  /** Title of the graph node of the result itself */
  'vision.result.graph.root': 'resultado',
  /** Button zooming into the graph */
  'vision.result.graph.zoom-in': 'Aumentar zoom',
  /** Button zooming out of the graph */
  'vision.result.graph.zoom-out': 'Diminuir zoom',
  /** Tooltip and accessible label of the result header's menu of export and save options */
  'vision.result.more-actions': 'Mais ações',
  /** Accessible label of the result view dropdown, with the view it shows such as JSON */
  'vision.result.view.button': 'Visualização do resultado: {{view}}',
  /** View listing a result shaped `*[]{_id, _type, title?, subtitle?, media?}` as document previews */
  'vision.result.view.documents': 'Documentos',
  /** View showing the result as a graph of its objects and arrays */
  'vision.result.view.graph': 'Gráfico',
  /** View showing the result as indented JSON text, to select and copy from */
  'vision.result.view.json': 'JSON',
  /** Accessible label of the menu that switches how the result shows */
  'vision.result.view.label': 'Visualização do resultado',
  /** View showing the result as a tree to browse */
  'vision.result.view.tree': 'Árvore',
  /** Empty state of the Shared tabs and Restore tabs drawers when the search matches nothing */
  'vision.saved.empty-search': 'Nenhuma aba corresponde à sua pesquisa',
  /** Toast shown when a shared link names an API version that does not exist */
  'vision.saved.link-invalid-api-version':
    'Não foi possível abrir este link compartilhado: "{{apiVersion}}" não é uma versão de API válida.',
  /** Toast shown when a shared link has a parameter whose value is not valid JSON */
  'vision.saved.link-invalid-params':
    'Não foi possível abrir este link compartilhado: o valor do parâmetro "{{param}}" não é um JSON válido.',
  /** Toast shown when a shared link carries no query */
  'vision.saved.link-missing-query':
    'Não foi possível abrir este link compartilhado: ele não tem consulta.',
  /** Toast shown when a shared link is not the URL of a Content Lake query */
  'vision.saved.link-not-a-query-url':
    'Não foi possível abrir este link compartilhado: ele não é a URL de uma consulta.',
  /** Menu item loading a shared tab into the active tab */
  'vision.saved.load-in-current-tab': 'Carregar na aba atual',
  /** Menu item opening a shared tab in a new tab */
  'vision.saved.open-in-new-tab': 'Abrir em nova aba',
  /** Toast shown when saved queries were opened as tabs, which happens once in each browser */
  'vision.saved.opened-as-tabs': undefined, // 'Saved queries opened as tabs: {{count}}'
  /** Menu item renaming a shared tab */
  'vision.saved.rename': 'Renomear',
  /** Toast shown when an opened shared tab used a content variant the tab does not send */
  'vision.saved.unavailable-variant':
    'Esta aba compartilhada usou a variante "{{variant}}"; selecione-a na barra de navegação para executar a consulta com ela.',
  /** Toast shown when an opened shared tab names a dataset that is not available here */
  'vision.saved.unknown-dataset':
    'O dataset "{{dataset}}" desta aba compartilhada não está disponível aqui; mantendo o atual.',
  /** Toast shown when an opened shared tab used a content variant, but this workspace has variants switched off */
  'vision.saved.variants-disabled':
    'Esta aba compartilhada usou a variante "{{variant}}"; este workspace tem as variantes desativadas, então a consulta é executada sem ela.',
  /** Completion detail of a document type name without a title, in `_type == "…"` */
  'vision.schema.editor.document-type': 'Tipo de documento',
  /** Under a field's type in its completion info and hover: the schema types that declare it */
  'vision.schema.editor.field-of': 'Campo de {{types}}',
  /** Link at the end of an operator's hover documentation in the query editor */
  'vision.schema.editor.operator-reference': 'Referência de operadores GROQ',
  /** Under a param's type in its hover, when the params give it no value yet */
  'vision.schema.editor.param-not-set':
    'Ainda não há valor nos parâmetros; esperado com base em como a query o usa',
  /** Under a param's type in its hover: the type is its value in the params */
  'vision.schema.editor.param-value': 'Seu valor nos parâmetros',
  /** Completion detail of the fields every document or reference has (`_id`, `_ref`) */
  'vision.schema.editor.system-field': 'Campo do sistema',
  /** Explains the settings that switch Vision's AI features off */
  'vision.settings.ai.description':
    'Estes recursos escrevem com o Sanity Agent Actions e usam os créditos de IA da sua organização. Desative os que você não quiser; a escolha é salva neste navegador.',
  /** Switch in the settings for editing queries with Agent Actions */
  'vision.settings.ai.edit-query': 'Editar queries',
  /** Description of the switch for editing queries with Agent Actions */
  'vision.settings.ai.edit-query.description': 'Editar altera a query conforme você descrever.',
  /** Switch in the settings that turns every AI feature on or off */
  'vision.settings.ai.enabled': 'Usar recursos de IA',
  /** Switch in the settings for explaining queries with Agent Actions */
  'vision.settings.ai.explain-query': 'Explicar queries',
  /** Description of the switch for explaining queries with Agent Actions */
  'vision.settings.ai.explain-query.description':
    'Explique isto para mim no painel Explain. O plano da query continua disponível.',
  /** Switch in the settings for fixing lint problems with Agent Actions */
  'vision.settings.ai.fix-lint': 'Corrigir problemas de lint',
  /** Description of the switch for fixing lint problems with Agent Actions */
  'vision.settings.ai.fix-lint.description':
    'Corrigir com IA no painel Lint corrige os problemas encontrados pelo linter.',
  /** Switch in the settings for generating mutations with Agent Actions */
  'vision.settings.ai.generate-mutations': 'Gerar mutations',
  /** Description of the switch for generating mutations with Agent Actions */
  'vision.settings.ai.generate-mutations.description':
    'Gerar no painel Mutate escreve mutations a partir de uma descrição.',
  /** Switch in the settings for generating queries with Agent Actions */
  'vision.settings.ai.generate-query': 'Gerar queries',
  /** Description of the switch for generating queries with Agent Actions */
  'vision.settings.ai.generate-query.description':
    'Gerar escreve a query a partir de uma descrição.',
  /** Title of the settings that switch Vision's AI features off */
  'vision.settings.ai.title': 'Recursos de IA',
  /** Button in the settings dialog that clears the stored state */
  'vision.settings.clear-storage': 'Limpar armazenamento',
  /** Confirmation button for clearing the storage */
  'vision.settings.clear-storage.confirm': 'Sim, limpar armazenamento',
  /** Explanation of what clearing the storage does */
  'vision.settings.clear-storage.description':
    'Exclui a biblioteca de funções e as abas fechadas, e redefine as abas abertas e estes padrões neste navegador. As abas compartilhadas são mantidas.',
  /** Toast shown after the storage was cleared */
  'vision.settings.clear-storage.success': 'Armazenamento limpo',
  /** Explanation at the top of the settings dialog */
  'vision.settings.description':
    'Padrões para novas abas. As abas abertas mantêm suas próprias opções.',
  /** Switch in the settings that reformats a prettified query when the query editor is resized */
  'vision.settings.editor.auto-format-on-resize': 'Formatar GROQ automaticamente ao redimensionar',
  /** Description of the switch that reformats a prettified query when the query editor is resized */
  'vision.settings.editor.auto-format-on-resize.description':
    'Quando o editor de queries fica mais largo ou mais estreito, uma query organizada pelo Prettify é organizada novamente para a nova largura. As queries que você formatou manualmente permanecem como estão.',
  /** Title of the settings section about the query editor */
  'vision.settings.editor.title': 'Editor de consultas',
  /** Explains the settings that pick the snippets of the Export query dialog and their order */
  'vision.settings.export-snippets.description':
    'Os snippets que o diálogo Exportar consulta oferece, como abas nesta ordem. Desative os que você não usa; a escolha é salva neste navegador.',
  /** Accessible label of the button that moves an export snippet one tab later */
  'vision.settings.export-snippets.move-down': 'Mover {{snippet}} para baixo',
  /** Accessible label of the button that moves an export snippet one tab earlier */
  'vision.settings.export-snippets.move-up': 'Mover {{snippet}} para cima',
  /** Button that shows every export snippet again, in the default order */
  'vision.settings.export-snippets.reset': 'Restaurar padrões',
  /** Title of the settings that pick the snippets of the Export query dialog */
  'vision.settings.export-snippets.title': 'Exportar snippets',
  /** Explains the setting listing the fields left out of History diffs */
  'vision.settings.history-diff.description':
    'Um caminho de campo por linha. Um caminho corresponde em qualquer profundidade de um resultado, então _rev oculta a revisão de todos os documentos nele. Cada diff ainda pode exibi-los.',
  /** Button restoring the default fields left out of History diffs */
  'vision.settings.history-diff.reset': 'Restaurar os padrões',
  /** Label of the setting listing the fields left out of History diffs */
  'vision.settings.history-diff.title': 'Campos ocultos nos diffs do Histórico',
  /** Switch in the settings that lets the Sync tags row show what each tag stands for */
  'vision.settings.response.resolve-sync-tags': 'Resolver sync tags',
  /** Description of the switch that lets the Sync tags row show what each tag stands for */
  'vision.settings.response.resolve-sync-tags.description':
    'Mostra os documentos que cada sync tag no painel Resposta representa: todos os documentos, um tipo, um id ou um slug. Clique em Sync tags para alternar para as tags originais. Encontrar os documentos envia algumas consultas extras ao dataset de onde veio a resposta.',
  /** Title of the settings section about the Response panel */
  'vision.settings.response.title': 'Painel de resposta',
  /** Switch in the settings that turns the Content Source Map features on */
  'vision.settings.source-map.enabled': 'Recursos do Content Source Map',
  /** Description of the switch in the settings that turns the Content Source Map features on */
  'vision.settings.source-map.enabled.description':
    'Mostra a opção "Incluir content source map" e a aba Content Source Map. Enquanto desativado, as consultas e os snippets de Exportar consulta nunca solicitam um source map.',
  /** Label of the setting picking the `resultSourceMap` value queries send */
  'vision.settings.source-map.format': 'Formato do source map',
  /** Option of the content source map format setting: `resultSourceMap: true` */
  'vision.settings.source-map.format.default': 'Padrão (true)',
  /** Description of the setting picking the `resultSourceMap` value queries send */
  'vision.settings.source-map.format.description':
    'O valor de resultSourceMap enviado sempre que uma consulta solicita um source map: com "Incluir content source map" ativado, ao buscar o source map e nos snippets de Exportar consulta.',
  /** Option of the content source map format setting: `resultSourceMap: 'withKeyArraySelector'` */
  'vision.settings.source-map.format.with-key-array-selector':
    'Itens de array por _key (withKeyArraySelector)',
  /** Title of the settings section about Content Source Maps */
  'vision.settings.source-map.title': 'Content Source Map',
  /** Title of the settings dialog */
  'vision.settings.title': 'Configurações',
  /** Empty state of the shared tabs panel */
  'vision.shared.empty':
    'Ainda não há abas compartilhadas. Para compartilhar uma com todos que usam este dataset, use Compartilhar aba no menu Mais ações acima da consulta.',
  /** Shortcut description: close dialogs and menus */
  'vision.shortcuts.close': 'Fechar diálogos e menus',
  /** Shortcut description: close the query tab that is showing */
  'vision.shortcuts.close-tab': 'Fechar a aba atual',
  /** Shortcut that lists the functions matching the name being typed in the query editor */
  'vision.shortcuts.complete': 'Completar o nome de uma função',
  /** Shortcut description: copy the query, or the params while they have focus */
  'vision.shortcuts.copy-query': 'Copiar a consulta, ou os parâmetros enquanto estiverem em foco',
  /** Shortcut that turns the selected projection, or the one around the cursor, into a custom function */
  'vision.shortcuts.extract-function': 'Extrair a projeção no cursor para uma função',
  /** Shortcut description: run the query */
  'vision.shortcuts.fetch': 'Executar a consulta',
  /**
   * Note under the editor shortcuts in the keyboard shortcuts dialog. Tab indents inside the code
   * editors, so the keyboard needs another way out of them
   */
  'vision.shortcuts.leave-editor':
    'Tab insere recuo dentro de um editor. Para sair de um deles com o teclado, pressione Esc e depois Tab ou Shift+Tab em até dois segundos.',
  /** Shortcut description: open a new query tab */
  'vision.shortcuts.new-tab': 'Abrir uma nova aba',
  /** Shortcut description: move the cursor to the next lint finding in the query editor */
  'vision.shortcuts.next-finding': 'Ir para o próximo problema de lint',
  /** Shortcut description: show the query tab after the current one, the first after the last */
  'vision.shortcuts.next-tab': 'Ir para a próxima aba',
  /** Shortcut description: reformat the query, or the params JSON while it has focus */
  'vision.shortcuts.prettify':
    'Formatar a consulta ou o JSON dos parâmetros enquanto ele estiver em foco',
  /** Shortcut description: show the query tab before the current one, the last before the first */
  'vision.shortcuts.previous-tab': 'Ir para a aba anterior',
  /**
   * Note under the tab shortcuts in the keyboard shortcuts dialog. Browsers keep VS Code's keys
   * for their own tabs, except in an app window, which has none; `keys` lists them, eg "⌘+N, ⌘+W"
   */
  'vision.shortcuts.tabs-app-window':
    'As teclas do VS Code para abas também funcionam em uma janela de app instalado: {{keys}}',
  /** Title of the keyboard shortcuts dialog */
  'vision.shortcuts.title': 'Atalhos de teclado',
  /** Sidebar item and drawer title for the tabs closed in the last 30 days, which can be reopened */
  'vision.sidebar.closed-tabs': 'Restaurar abas',
  /** Sidebar toggle: show icons only */
  'vision.sidebar.collapse': 'Recolher barra lateral',
  /** Sidebar toggle: show labels next to the icons */
  'vision.sidebar.expand': 'Expandir barra lateral',
  /** Accessible label for the sidebar navigation */
  'vision.sidebar.label': 'Barra lateral do Vision',
  /** Sidebar item opening the settings dialog */
  'vision.sidebar.settings': 'Configurações',
  /** Sidebar item and drawer title for shared tabs, the tabs stored as shared queries */
  'vision.sidebar.shared-queries': 'Abas compartilhadas',
  /** Sidebar item opening the keyboard shortcuts dialog */
  'vision.sidebar.shortcuts': 'Atalhos de teclado',
  /** Accessible name of the read-only editor showing the content source map as JSON */
  'vision.source-map.editor': 'Content source map, JSON',
  /** Empty state of the content source map panel */
  'vision.source-map.empty': 'Esta resposta não tem content source map.',
  /** Empty state of the content source map panel after "Fetch source map" came back without one */
  'vision.source-map.empty-after-fetch': 'A consulta retornou sem um content source map.',
  /** Button in the content source map panel that runs the query once with a source map */
  'vision.source-map.fetch': 'Buscar source map',
  /** Explains the "Fetch source map" button */
  'vision.source-map.fetch.description':
    'Executa a consulta uma vez com um source map, apenas para esta aba. O resultado e suas opções permanecem como estão.',
  /** Shown when "Fetch source map" failed; `message` is the error */
  'vision.source-map.fetch.error': 'Não foi possível buscar o source map: {{message}}',
  /** Explains the "Include content source map" option, next to the button that shows it */
  'vision.source-map.include-hint':
    'Para obter um source map a cada busca, ative "Include content source map" em Opções. Os snippets de Exportar consulta também passarão a solicitá-lo.',
  /** Beside the content source map's view menu, when the map came from "Fetch source map" */
  'vision.source-map.one-off': 'Buscado uma vez, até a próxima busca',
  /** Button in the content source map panel that opens Options on "Include content source map" */
  'vision.source-map.show-option': 'Mostrar opção',
  /** Accessible label of the divider between the result and the response details panel */
  'vision.split.bottom-panel':
    'Redimensionar o painel de detalhes da resposta: arraste ou use as teclas de seta; Home e End vão até os limites, Enter redefine',
  /** Accessible label of the divider between the query editor and the params */
  'vision.split.query-params':
    'Redimensionar a consulta e os parâmetros: arraste ou use as teclas de seta; Home e End vão até os limites, Enter redefine',
  /** Accessible label of the divider between the query editor and the request details panel */
  'vision.split.request-bottom-panel':
    'Redimensionar o painel de detalhes da solicitação: arraste ou use as teclas de seta; Home e End vão até os limites, Enter redefine',
  /** Accessible label of the divider between the request and response panes */
  'vision.split.request-response':
    'Redimensionar os painéis de solicitação e resposta: arraste ou use as teclas de seta; Home e End vão até os limites, Enter redefine',
  /** Toast shown when the tab being shared is the same query as one already shared */
  'vision.tabs.already-shared': 'Esta aba já está compartilhada',
  /** Accessible label for the button closing a query tab */
  'vision.tabs.close-tab': 'Fechar aba',
  /** Accessible label for the list of query tabs */
  'vision.tabs.label': 'Abas de consulta',
  /** Accessible label for the button opening a new query tab */
  'vision.tabs.new-tab': 'Nova aba',
  /**
   * Menu item sharing a tab with everyone using the dataset, or sharing a shared tab again after
   * it changed, and the title of the dialog confirming a first share
   */
  'vision.tabs.share': 'Compartilhar aba',
  /** Toast shown when sharing a tab failed */
  'vision.tabs.share-failed': 'Não foi possível compartilhar a aba',
  /** Toast shown when a tab was shared */
  'vision.tabs.share-success': 'Aba compartilhada',
  /** Toast shown when a shared tab was shared again, replacing what was shared */
  'vision.tabs.share-update-success': 'Aba compartilhada atualizada',
  /** Accessible label of the icon marking a tab the user shared */
  'vision.tabs.shared': 'Aba compartilhada',
  /** Toast shown when edits to a shared tab could not be saved, so they are undone */
  'vision.tabs.sync-failed': 'Não foi possível salvar suas edições na aba compartilhada',
  /** Placeholder of the input renaming a tab */
  'vision.tabs.title-placeholder': 'Título da aba',
  /** Menu item that stops sharing a tab: the tab stays open, only for the user who shared it */
  'vision.tabs.unshare': 'Descompartilhar aba',
  /** Toast shown when unsharing a tab failed */
  'vision.tabs.unshare-failed': 'Não foi possível descompartilhar a aba',
  /** Toast shown when a tab was unshared */
  'vision.tabs.unshare-success': 'Aba descompartilhada',
  /** Title of a tab whose query is still empty */
  'vision.tabs.untitled': 'Consulta sem título',
  /** Title the browser shows for the WebMCP tool that lints a query */
  'vision.webmcp.check-query': 'Verificar uma consulta GROQ no Vision',
  /** Title the browser shows for the WebMCP tool that describes the workspace schema */
  'vision.webmcp.describe-schema': 'Descrever o schema no Vision',
  /** Title the browser shows for the WebMCP tool that returns a query plan */
  'vision.webmcp.explain-query': 'Explicar uma consulta GROQ no Vision',
  /** Title the browser shows for the WebMCP tool that reads the active Vision tab */
  'vision.webmcp.get-state': 'Ler a aba aberta do Vision',
  /** Title the browser shows for the WebMCP tool that opens a query in a new tab */
  'vision.webmcp.open-query': 'Abrir uma consulta GROQ no Vision',
  /** Title the browser shows for the WebMCP tool that runs mutations as a dry run */
  'vision.webmcp.preview-mutations': 'Pré-visualizar mutações no Vision',
  /** Title the browser shows for the WebMCP tool that runs a query */
  'vision.webmcp.run-query': 'Executar uma consulta GROQ no Vision',
})
