import {removeUndefinedLocaleResources} from 'sanity'

export default removeUndefinedLocaleResources({
  /** Label for action "Copy to clipboard", tied to the "Query URL" field. Also used for accessibility purposes on button */
  'action.copy-url-to-clipboard': 'Copier dans le presse-papiers',
  /**
   * Label for deleting a query
   * @deprecated no longer in use
   */
  'action.delete': 'Supprimer',
  /**
   * Label for editing a query's title
   * @deprecated no longer in use
   */
  'action.edit-title': 'Modifier le titre',
  /**
   * Label for stopping an ongoing listen operation
   * @deprecated no longer in use
   */
  'action.listen-cancel': 'Arrêter',
  /**
   * Label for setting up a listener
   * @deprecated no longer in use
   */
  'action.listen-execute': 'Écouter',
  /**
   * Label for query loading table
   * @deprecated no longer in use
   */
  'action.load-queries': 'Charger les requêtes',
  /**
   * Label for loading a query
   * @deprecated no longer in use
   */
  'action.load-query': 'Charger la requête',
  /** Label for cancelling an ongoing query */
  'action.query-cancel': 'Annuler',
  /** Label for executing the query, eg doing a fetch */
  'action.query-execute': 'Récupérer',
  /**
   * Label for saving a query
   * @deprecated no longer in use
   */
  'action.save-personal-copy': 'Enregistrer une copie personnelle',
  /**
   * Label for saving a personal query
   * @deprecated no longer in use
   */
  'action.save-personal-query': 'Enregistrer comme personnel',
  /**
   * Label for saving a query
   * @deprecated no longer in use
   */
  'action.save-query': 'Enregistrer la requête',
  /**
   * Label for saving a shared query
   * @deprecated no longer in use
   */
  'action.save-shared-query': 'Enregistrer comme partagé',
  /**
   * Label for unsharing a query
   * @deprecated no longer in use
   */
  'action.unshare': 'Ne plus partager',
  /**
   * Label for updating a query
   * @deprecated no longer in use
   */
  'action.update': 'Mettre à jour',

  /**
   * Label for actions user can take
   * @deprecated no longer in use
   */
  'label.actions': 'Actions',
  /**
   * Label for all saved queries
   * @deprecated no longer in use
   */
  'label.all': 'Tout',
  /**
   * Label for saved queries that have been edited
   * @deprecated no longer in use
   */
  'label.edited': 'Modifié',
  /**
   * Some features has a "New" label indicating that the feature was recently introduced.
   * This defines what the text of that label is. Keep it short and sweet.
   * @deprecated no longer in use
   */
  'label.new': 'Nouveau',
  /**
   * Label for query type "personal"
   * @deprecated no longer in use
   */
  'label.personal': 'Personnel',
  /**
   * Label for savedAt date
   * @deprecated no longer in use
   */
  'label.saved-at': 'Enregistré le',
  /**
   * Saved queries
   * @deprecated no longer in use
   */
  'label.saved-queries': 'Requêtes enregistrées',
  /** Search queries */
  'label.search-queries': 'Rechercher des requêtes',
  /** Share query */
  'label.share': 'Partager',
  /**
   * Label for query type "shared"
   * @deprecated no longer in use
   */
  'label.shared': 'Partagé',
  /**
   * Label for saved query type "team"
   * @deprecated no longer in use
   */
  'label.team': 'Équipe',
  /** Label for untitled query fallback */
  'label.untitled-query': 'Sans titre',

  /** Error message for when the "Params" input are not a valid json */
  'params.error.params-invalid-json': 'Les paramètres ne sont pas un JSON valide',
  /** Label for "Params" (parameters) editor/input */
  'params.label': 'Paramètres',

  /** Label for 'Column' indicator when there is an error within the query */
  'query.error.column': 'Colonne',
  /** Label for 'Line' indicator when there is an error within the query */
  'query.error.line': 'Ligne',
  /** Extra explanation when a 400 is returned for a release perspective on an old API version */
  'query.error.unsupported-release-perspective':
    "Cette version de l'API ne prend pas en charge les perspectives complexes. Utilisez {{apiVersion}} ou une version ultérieure.",
  /** Extra explanation when a 400 is returned for a variant on an incompatible API version */
  'query.error.unsupported-variant':
    "Cette version de l'API ne prend pas en charge les variantes de contenu. Utilisez {{apiVersion}} ou une version ultérieure.",
  /** Label for "Query" editor/input */
  'query.label': 'Requête',
  /** Label for the "Query URL" field, shown after executing a query, and allows for copying */
  'query.url': 'URL de la requête',

  /** Label for "End to End time" information of the fetched query */
  'result.end-to-end-time-label': 'Temps de bout en bout',
  /** Label for "Execution time" information of the fetched query */
  'result.execution-time-label': 'Exécution',
  /** Label for "Result" explorer/view */
  'result.label': 'Résultat',
  /** Tooltip text shown when the query result is not encodable as CSV */
  'result.save-result-as-csv.not-csv-encodable': 'Le résultat ne peut pas être encodé en CSV',
  /**
   * Label for "Save result as" result action
   * @deprecated no longer in use
   */
  'result.save-result-as-format': 'Enregistrer le résultat sous <SaveResultButtons/>',
  /**
   * "Not applicable" message for when there is no Execution time or End to End time information
   * available for the query (eg when the query has not been executed, or errored)
   */
  'result.timing-not-applicable': 'n/a',

  /**
   * Query already saved error label
   * @deprecated no longer in use
   */
  'save-query.already-saved': 'Requête déjà enregistrée',
  /** Save error label */
  'save-query.error': "Erreur lors de l'enregistrement de la requête",
  /**
   * Save personal copy success label
   * @deprecated no longer in use
   */
  'save-query.personal-copy-success': 'Copie personnelle enregistrée',
  /** Warning displayed before sharing a query */
  'save-query.share-warning':
    'Les requêtes partagées sont stockées en tant que documents dans votre dataset et sont comptabilisées dans votre quota de documents.',
  /**
   * Save shared query success label
   * @deprecated no longer in use
   */
  'save-query.shared-success': 'Requête partagée enregistrée',
  /**
   * Save success label
   * @deprecated no longer in use
   */
  'save-query.success': 'Requête enregistrée',
  /**
   * Save unshared query success label
   * @deprecated no longer in use
   */
  'save-query.unshared-success': 'Requête déplacée vers les personnelles',

  /** Label for the "API version" dropdown in settings */
  'settings.api-version-label': 'Version de l’API',
  /** Tooltip shown when the API version selector is locked because a variant is selected */
  'settings.api-version-locked-for-variant':
    "Lorsqu'une variante est sélectionnée, la version de l'API doit être vX.",
  /**
   * Label for the "Custom API version" input in settings, shown when "other" is chosen as API version
   * @deprecated no longer in use
   */
  'settings.custom-api-version-label': 'Version personnalisée de l’API',
  /** Label for the "Dataset" dropdown in vision settings */
  'settings.dataset-label': 'Jeu de données',
  /** Error label for when the API version in 'Custom API version' input is invalid */
  'settings.error.invalid-api-version': 'Version de l’API invalide',
  /**
   * Label for the "other" versions within the "API version" dropdown
   * @deprecated no longer in use
   */
  'settings.other-api-version-label': 'Autre',
  /**
   * Label for the "Perspective" dropdown in vision settings
   * @see {@link https://www.sanity.io/docs/perspectives}
   */
  'settings.perspective-label': 'Perspective',
  /**
   * Notification about previewDrafts to drafts rename
   * @deprecated no longer in use
   */
  'settings.perspective.preview-drafts-renamed-to-drafts.description':
    'La perspective "<code>previewDrafts</code>" a été renommée en "<code>drafts</code>" et est maintenant obsolète. Ce changement est effectif pour toutes les versions prenant en charge la perspective (>= v2021-03-25).',
  /**
   * Call to action to read the docs related to "Perspectives"
   * @deprecated no longer in use
   */
  'settings.perspectives.action.docs-link': 'Lire la documentation',
  /** Option for selecting default perspective */
  'settings.perspectives.default': "Aucune perspective (défaut de l'API)",
  /**
   * Description for popover that explains what "Perspectives" are
   * @deprecated no longer in use
   */
  'settings.perspectives.description':
    'Les perspectives vous permettent d\'exécuter vos requêtes à partir d\'une autre "vue" des documents de votre ensemble de données.',
  /**
   * Description for upcoming default perspective change
   * @deprecated no longer in use
   */
  'settings.perspectives.new-default.description':
    'La perspective par défaut passera de "<code>raw</code>" à "<code>published</code>" dans une version future de l\'API. Veuillez consulter la documentation pour plus de détails.',
  /**
   * Label for the pinned release perspective
   * @deprecated no longer in use
   */
  'settings.perspectives.pinned-release-label': 'Version épinglée',
  /** Label for the scheduled drafts perspective */
  'settings.perspectives.scheduled-drafts': 'Brouillons planifiés',
  /**
   * Title for popover that explains what "Perspectives" are
   * @deprecated no longer in use
   */
  'settings.perspectives.title': 'Perspectives',

  /** Tooltip and accessible label of the `…` buttons that open a menu of more actions */
  'vision.actions.more': "Plus d'actions",
  /** Tooltip line of every control that calls Sanity Agent Actions, which bills AI credits */
  'vision.agent-actions.credits': 'Utilise un crédit IA par requête',
  /** Under an Agent Actions control: the organization's AI credits balance this month */
  'vision.ai-credits.balance': '{{balance}} crédits IA sur {{quota}} restants ce mois-ci.',
  /** Under an Agent Actions control: the credits used beyond the plan's monthly quota */
  'vision.ai-credits.deficit':
    '{{used}} crédits IA utilisés ce mois-ci, soit {{deficit}} de plus que les {{quota}} inclus.',
  /** Body of the out-of-credits card, with the credits used and the plan's monthly quota */
  'vision.ai-credits.limit.description':
    "Votre organisation a utilisé {{used}} de ses {{quota}} crédits IA ce mois-ci. Les Sanity Agent Actions sont donc suspendues jusqu'au mois prochain ou jusqu'au relèvement de sa limite de dépenses.",
  /** Body of the out-of-credits card when the usage and the quota are unknown */
  'vision.ai-credits.limit.description-unknown':
    "Votre organisation a atteint sa limite de dépenses en crédits IA. Les Sanity Agent Actions sont donc suspendues jusqu'au mois prochain ou jusqu'au relèvement de la limite.",
  /** Body of the out-of-credits card where a bigger plan comes with more credits */
  'vision.ai-credits.limit.description-upgrade':
    "Votre organisation a utilisé {{used}} des {{quota}} crédits IA inclus dans son offre ce mois-ci. Les Sanity Agent Actions sont donc suspendues jusqu'au mois prochain ou jusqu'à la mise à niveau de l'offre.",
  /** Body of the out-of-credits card where a bigger plan comes with more credits, when the usage and the quota are unknown */
  'vision.ai-credits.limit.description-upgrade-unknown':
    "Votre organisation a utilisé tous les crédits IA inclus dans son offre ce mois-ci. Les Sanity Agent Actions sont donc suspendues jusqu'au mois prochain ou jusqu'à la mise à niveau de l'offre.",
  /** Link in the out-of-credits card to the documentation of AI credits */
  'vision.ai-credits.limit.learn-more': 'Comment fonctionnent les crédits IA',
  /** Button in the out-of-credits card leading to the organization's spending limits in Manage */
  'vision.ai-credits.limit.manage': 'Gérer les crédits IA',
  /** Title of the card shown where the organization is out of AI credits */
  'vision.ai-credits.limit.title': 'Crédits IA épuisés',
  /** Button in the out-of-credits card opening the upsell dialog for a plan with more AI credits */
  'vision.ai-credits.limit.upgrade': "Mettre à niveau l'offre",
  /** Link after the AI credits note, to the organization's AI usage in Manage */
  'vision.ai-credits.usage': "Utilisation de l'IA",
  /** Under an Agent Actions control: the credits used, on a plan without a quota */
  'vision.ai-credits.used': '{{used}} crédits IA utilisés ce mois-ci.',
  /** Button in the request column's action bar naming the API version requests go out with */
  'vision.api-version.button': 'API {{version}}',
  /** The API version button while queries go through the API CDN */
  'vision.api-version.button-cdn': 'API CDN {{version}}',
  /** The API version button while the "Other" API version input holds an unfinished version */
  'vision.api-version.button-invalid': "Version d'API incomplète",
  /** Tooltip of the API version button */
  'vision.api-version.tooltip':
    "Les requêtes s'exécutent avec la version d'API {{version}}. Sélectionnez pour la modifier dans les Options.",
  /** Tooltip of the API version button while queries go through the API CDN */
  'vision.api-version.tooltip-cdn':
    "Les requêtes s'exécutent sur l'API CDN avec la version d'API {{version}}. Sélectionnez pour la modifier dans les Options.",
  /**
   * Tooltip of the API version button while the API CDN is asked for but the perspective, as the
   * perspective select names it, keeps queries on the API
   */
  'vision.api-version.tooltip-cdn-blocked':
    "Les requêtes s'exécutent sur l'API avec la version d'API {{version}}, et non sur l'API CDN : celle-ci ne prend pas en charge la perspective {{perspective}}. Sélectionnez pour la modifier dans les Options.",
  /** Tooltip of the API version button while the "Other" input holds an unfinished version */
  'vision.api-version.tooltip-invalid':
    "La version d'API dans les Options est incomplète : rien ne peut être récupéré tant qu'elle n'est pas complète.",
  /** Tooltip of the API version button while a selected variant forces the variants API version */
  'vision.api-version.tooltip-locked':
    "Les requêtes s'exécutent avec la version d'API {{version}}, requise par la variante sélectionnée.",
  /**
   * Tooltip of the API version button while the API version is too old for the tab's perspective,
   * which is left off the queries; the perspective is named as the perspective select names it
   */
  'vision.api-version.tooltip-perspective-not-sent':
    "Les requêtes s'exécutent avec la version d'API {{version}} sans la perspective {{perspective}}, que cette version ne prend pas en charge. Sélectionnez pour voir pourquoi dans les Options.",
  /** When a tab in the Restore tabs drawer was closed; `date` is the date and time */
  'vision.closed-tabs.closed-at': 'Fermé le {{date}}',
  /** Menu item deleting a tab from the Restore tabs drawer for good */
  'vision.closed-tabs.delete': 'Supprimer définitivement',
  /** Empty state of the Restore tabs drawer */
  'vision.closed-tabs.empty':
    'Aucun onglet fermé. Les onglets que vous fermez sont conservés ici pendant 30 jours.',
  /** Menu item reopening a tab from the Restore tabs drawer */
  'vision.closed-tabs.restore': 'Restaurer l’onglet',
  /** Copy button of a pane header, for a moment after it copied */
  'vision.copied': 'Copié',
  /** Label of the document after the change in the Delta panel */
  'vision.delta.after': 'Après',
  /** Label of the document before the change in the Delta panel */
  'vision.delta.before': 'Avant',
  /** What the Delta panel does */
  'vision.delta.description':
    'Exécute la requête en mode delta, comme les webhooks, listeners et Sanity Functions basés sur GROQ : before() et after() représentent un document avant et après une modification, @ est le document après celle-ci, et delta::changedAny() les compare. Elle s’exécute dans le navigateur avec groq-js. Un côté vide signifie aucun document : la modification le crée ou le supprime.',
  /** Label of the document ID field in the Delta panel */
  'vision.delta.document-id': 'ID du document',
  /** Shown when there is a query but no documents to compare */
  'vision.delta.empty':
    'Chargez l’historique d’un document, ou saisissez les documents dans Avant et Après.',
  /** Shown when the query fails in delta mode */
  'vision.delta.failed': 'La requête n’a pas pu être exécutée en mode delta : {{message}}',
  /** Shown when the After document is not valid JSON */
  'vision.delta.invalid-after': 'Après n’est pas un JSON valide : {{message}}',
  /** Shown when the Before document is not valid JSON */
  'vision.delta.invalid-before': 'Avant n’est pas un JSON valide : {{message}}',
  /** Button loading the document's revisions from the History API */
  'vision.delta.load': 'Charger l’historique',
  /** Shown when the history could not be loaded */
  'vision.delta.load-failed': 'L’historique n’a pas pu être chargé : {{message}}',
  /** A delta filter that is true for the change */
  'vision.delta.matches':
    'Correspond : un webhook ou une fonction avec ce filtre s’exécute pour cette modification.',
  /** A delta filter that is false for the change */
  'vision.delta.no-match':
    'Ne correspond pas : un webhook ou une fonction avec ce filtre ne s’exécute pas pour cette modification.',
  /** Shown while the query or its params cannot be sent */
  'vision.delta.no-request': 'Corrigez la requête et ses paramètres pour l’exécuter en mode delta.',
  /** Heading of the delta result */
  'vision.delta.result': 'Résultat',
  /** The After choice for a change that deletes the document */
  'vision.delta.revision.none-after': 'Rien : la modification supprime le document',
  /** The Before choice for a change that creates the document */
  'vision.delta.revision.none-before': 'Rien : la modification crée le document',
  /** A revision in the Before and After lists */
  'vision.delta.revision.option': '{{time}} · {{revision}}',
  /** Accessible label for the button that closes the sidebar drawer */
  'vision.drawer.close': 'Fermer le panneau',
  /** Button under the query editor that opens the bar changing the query as described */
  'vision.edit.button': 'Modifier',
  /** Explanation under the edit query field */
  'vision.edit.description':
    'Les Sanity Agent Actions modifient le GROQ selon votre description, avec les types de documents, et le Content Lake vérifie chaque tentative ; chaque tentative utilise un crédit d’IA. Cela remplace la requête de cet onglet et l’exécute ; l’annulation dans l’éditeur rétablit la requête précédente.',
  /** Shown when the query could not be changed, above the reason */
  'vision.edit.failed': 'La requête n’a pas pu être modifiée',
  /** Accessible label of the description field in the edit query bar */
  'vision.edit.label': 'Comment la requête doit-elle changer ?',
  /** Placeholder of the description field in the edit query bar */
  'vision.edit.placeholder':
    'Récupérer aussi le nom de l’auteur, et n’afficher que les articles publiés',
  /** Shown while the first attempt at the changed query is written */
  'vision.edit.progress': 'Modification de la requête…',
  /** Button changing the query */
  'vision.edit.submit': 'Modifier',
  /** The Copy button in the corner of the query and params editors, for a few seconds after a copy */
  'vision.editor.copied': 'Copié',
  /** Button in the corner of the query and params editors that reformats their text */
  'vision.editor.format': 'Formater',
  /** Explanation at the top of the Explain panel */
  'vision.explain.description':
    'Le plan de requête décrit comment le Content Lake exécute la requête : ce qu’il lit, filtre et trie pendant la lecture, et ce qui est laissé aux étapes suivantes. « Explique-moi ça » demande à Sanity Agent Actions de décrire la requête en langage simple, d’indiquer si elle s’exécute correctement et de suggérer des améliorations, ce qui consomme un crédit d’IA.',
  /** Explanation at the top of the Explain panel when the AI explanation is switched off */
  'vision.explain.description-plan':
    'Le plan de requête décrit comment le Content Lake exécute la requête : ce qu’il lit, filtre et trie pendant la lecture, et ce qui est laissé aux étapes suivantes.',
  /** Toggle under the explanation showing how the query plan runs the query, step by step */
  'vision.explain.details': 'Comment elle s’exécute, en détail',
  /** Shown in the Explain panel while the query is empty */
  'vision.explain.empty': 'Écrivez une requête pour l’expliquer.',
  /** Button in the Explain panel asking Agent Actions to explain the query and its plan */
  'vision.explain.explain': 'Explique-moi ça',
  /** Shown when the explanation could not be written */
  'vision.explain.failed': 'La requête n’a pas pu être expliquée : {{message}}',
  /** Button under the explanation's suggestions that has Agent Actions make them to the query */
  'vision.explain.improve': 'Améliorer la requête',
  /** Explanation under the Improve query button */
  'vision.explain.improve.description':
    'Sanity Agent Actions apporte ces modifications au GROQ, avec les types de documents, et le Content Lake vérifie chaque tentative ; chaque tentative consomme un crédit d’IA. Cela remplace la requête de cet onglet et l’exécute ; l’annulation dans l’éditeur rétablit la requête précédente.',
  /** Shown when the query could not be improved, above the reason */
  'vision.explain.improve.failed': 'La requête n’a pas pu être améliorée',
  /** Shown while the first attempt at the improved query is written */
  'vision.explain.improve.progress': 'Amélioration de la requête…',
  /** A count the index computes without reading the documents */
  'vision.explain.insight.aggregate': 'Compté dans l’index, sans lire les documents.',
  /** A subquery the plan runs once for all documents */
  'vision.explain.insight.batched-subquery':
    'La sous-requête s’exécute une seule fois pour tous les documents, en une seule récupération groupée, et non une fois par document.',
  /** Part of the filter runs in memory; the expression follows */
  'vision.explain.insight.filter-in-memory':
    'Une partie du filtre s’exécute en mémoire, après la lecture : chaque document que l’index laisse passer est d’abord lu, ce qui devient lent sur de grands datasets. Les jointures (->) et les fonctions dans un filtre ne peuvent pas utiliser l’index.',
  /** The in-memory filter when the verdict is that the query cannot be faster */
  'vision.explain.insight.filter-in-memory.cannot-improve':
    'Une partie du filtre s’exécute en mémoire, après la lecture des documents. C’est le travail que demandent ces données, et il n’existe pas de moyen plus rapide.',
  /** The index sorts and limits while reading */
  'vision.explain.insight.index-sort-limit':
    'L’index trie et limite les documents pendant leur lecture.',
  /** The plan slices in memory */
  'vision.explain.insight.slice-in-memory':
    'La tranche est extraite en mémoire après la lecture, et non comme une limite pendant la lecture.',
  /** The in-memory slice when the verdict is that the query cannot be faster */
  'vision.explain.insight.slice-in-memory.cannot-improve':
    'La tranche est extraite en mémoire, après la lecture. C’est le travail que demandent ces données, et il n’existe pas de moyen plus rapide.',
  /** The plan sorts in memory */
  'vision.explain.insight.sort-in-memory':
    'Le tri s’effectue en mémoire, après la lecture de chaque résultat. Triez selon des attributs que l’index peut trier.',
  /** The in-memory sort when the verdict is that the query cannot be faster */
  'vision.explain.insight.sort-in-memory.cannot-improve':
    'Le tri s’effectue en mémoire, après la lecture de chaque résultat. C’est le travail que demandent ces données, et il n’existe pas de moyen plus rapide.',
  /** Link under the plan insights to the guide on fast queries */
  'vision.explain.insights.guide': 'GROQ haute performance',
  /** Heading of the plan insights in the Explain panel */
  'vision.explain.insights.title': 'Ce qui se démarque',
  /** Shown in the Explain panel while there is a query but an option, the API version, is unfinished */
  'vision.explain.invalid-options':
    'Corrigez la version de l’API dans Options pour expliquer la requête.',
  /** Shown in the Explain panel while there is a query but the params are not valid */
  'vision.explain.invalid-params':
    'Corrigez les erreurs dans Paramètres pour expliquer la requête.',
  /** Button in the Explain panel fetching the query plan */
  'vision.explain.plan': 'Afficher le plan de requête',
  /** Shown when the query plan could not be fetched */
  'vision.explain.plan-failed': 'Le plan de requête n’a pas pu être récupéré : {{message}}',
  /** Heading of the query plan in the Explain panel */
  'vision.explain.plan-title': 'Plan de requête',
  /** Heading of the explanation's list of changes that would make the query faster */
  'vision.explain.suggestions.title': 'Voici des façons d’améliorer votre requête',
  /** Verdict of an explanation: the query does slow work, but there is no faster way to get its data */
  'vision.explain.verdict.cannot-improve':
    'Cette requête demande un certain travail, mais il n’existe pas vraiment de moyen plus rapide d’obtenir ces données',
  /** Verdict of an explanation: a change to the query would make it faster */
  'vision.explain.verdict.improvable': 'Cette requête peut être plus rapide',
  /** Verdict of an explanation: the query runs well as it is */
  'vision.explain.verdict.performant': 'C’est une bonne requête, rapide',
  /** Toast shown after a code snippet was copied */
  'vision.export-query.copied': 'Extrait copié dans le presse-papiers',
  /** Label for the button that copies a code snippet */
  'vision.export-query.copy': 'Copier l’extrait',
  /** Label for the button that copies every file of a code snippet, each under a comment with its path */
  'vision.export-query.copy-all': 'Copier tous les fichiers',
  /** Accessible label and tooltip of the icon button in a file's header that copies that file */
  'vision.export-query.copy-file': 'Copier le fichier',
  /** Explanation at the top of the export query dialog */
  'vision.export-query.description':
    'Exécutez cette requête en dehors du studio avec l’un de ces extraits.',
  /** Note under the curl snippet when the query is sent as a request body rather than in the URL */
  'vision.export-query.post-body-note':
    'La requête et les paramètres représentent {{size}} caractères sous forme de paramètres de recherche ; à partir de {{limit}}, @sanity/client les envoie dans un corps JSON plutôt que dans l’URL, et l’extrait fait donc de même.',
  /** Title of the dialog that exports the query as code snippets */
  'vision.export-query.title': 'Exporter la requête',
  /** Note under a snippet that reads an API token, because its perspective includes drafts or releases */
  'vision.export-query.token-env-note':
    'La perspective {{perspective}} renvoie des brouillons ou des versions de release, que seule une requête authentifiée peut lire. Définissez SANITY_API_TOKEN avec un token disposant d’un accès en lecture, uniquement côté serveur.',
  /** Toast shown after the generated code was copied */
  'vision.export-types.copied': 'Code copié dans le presse-papiers',
  /** Label for the button that copies the generated code */
  'vision.export-types.copy': 'Copier le code',
  /** Shown in the types dialog when there is neither a schema evaluation nor a result */
  'vision.export-types.empty':
    'Exécutez d’abord la requête afin d’avoir un résultat dont dériver les types.',
  /** Why the workspace schema could not be used for the types; shown under the result fallback note */
  'vision.export-types.schema-unavailable':
    'Le schéma du workspace n’a pas pu être utilisé pour cette requête : {{message}}',
  /** Note shown when the types were derived from the fetched result instead of the schema */
  'vision.export-types.source.result':
    'Déduit du résultat récupéré, car la requête n’a pas pu être évaluée par rapport au schéma du workspace.',
  /** Note shown when the types were derived from the workspace schema */
  'vision.export-types.source.schema':
    'Déduit du schéma du workspace, de la même manière que sanity typegen.',
  /** Shown when the schema cannot be evaluated and the shown result belongs to an older query */
  'vision.export-types.stale-result':
    'Le résultat affiché a été récupéré pour une autre requête ou d’autres paramètres. Exécutez d’abord la requête actuelle afin d’avoir un résultat dont dériver les types.',
  /** Title of the dialog exporting TypeScript types for the result */
  'vision.export-types.title-typescript': 'Exporter en TypeScript',
  /** Title of the dialog exporting a Zod schema for the result */
  'vision.export-types.title-zod': 'Exporter en Zod',
  /** Button of a library function the query does not declare, which declares it at the top */
  'vision.functions.add': 'Ajouter à la requête',
  /** Shown on a library function the query declares the same way */
  'vision.functions.declared': 'Dans cette requête',
  /** Lint action on a call of a library function the query does not declare */
  'vision.functions.editor.add-from-library': 'La déclarer',
  /** Note in a function's hover documentation: the API version it needs */
  'vision.functions.editor.api-version': "Nécessite la version d'API {{version}} ou ultérieure",
  /** Detail of a completion for a custom function the query declares */
  'vision.functions.editor.completion-declared': 'dans cette requête',
  /** Detail of a completion for a library function, which declares it too */
  'vision.functions.editor.completion-library': 'depuis votre bibliothèque',
  /** Note in the hover documentation of a custom function the query declares */
  'vision.functions.editor.declared-on': 'Fonction personnalisée, déclarée à la ligne {{line}}',
  /** Note in the hover documentation of the functions that only work in delta mode */
  'vision.functions.editor.delta-only':
    'Fonctionne uniquement en mode delta, où les webhooks et les Sanity Functions exécutent leurs filtres',
  /** Button over a selected projection in the query editor, turning it into a custom function */
  'vision.functions.editor.extract': 'Extraire dans une fonction',
  /** Note in the hover documentation of a library function the query does not declare */
  'vision.functions.editor.in-library':
    'Dans votre bibliothèque de fonctions, non déclarée dans cette requête',
  /** Link at the end of a built-in function's hover documentation */
  'vision.functions.editor.reference': 'Référence des fonctions GROQ',
  /** Explanation under the library heading in the Functions panel */
  'vision.functions.library.description':
    "Conservées dans ce navigateur pour chaque dataset du projet. L'autocomplétion propose ces fonctions, et le lint propose de déclarer celle qu'une requête appelle.",
  /** Shown in the Functions panel while the library is empty */
  'vision.functions.library.empty':
    "Enregistrez une fonction déclarée par la requête pour l'utiliser dans d'autres requêtes.",
  /** Heading of the functions library in the Functions panel */
  'vision.functions.library.title': 'Bibliothèque',
  /** Shown in the Functions panel while the query declares no custom functions */
  'vision.functions.query.empty':
    "Déclarez des fonctions personnalisées en haut de la requête, ou placez le curseur dans une projection, comme author->{name}, et cliquez sur le bouton d'extraction au-dessus de l'éditeur ({{shortcut}}).",
  /** Heading of the functions the query declares in the Functions panel */
  'vision.functions.query.title': 'Dans cette requête',
  /** Removes a function from the library */
  'vision.functions.remove': 'Retirer de la bibliothèque',
  /** Button of a library function the query declares differently, which puts the library's version in */
  'vision.functions.replace': 'Remplacer dans la requête',
  /** Accessible name of a declared function in the Functions panel, which selects it in the editor */
  'vision.functions.reveal': "Afficher {{name}} dans l'éditeur",
  /** Button of a function the query declares that is not in the library yet */
  'vision.functions.save': 'Enregistrer dans la bibliothèque',
  /** Shown on a function the query declares the way the library has it */
  'vision.functions.saved': 'Enregistrée',
  /** Button of a function the query declares differently from the library's version */
  'vision.functions.update': 'Mettre à jour la bibliothèque',
  /** Button over the query editor that opens the bar writing a query from a description */
  'vision.generate.button': 'Générer',
  /** Closes the generate query bar */
  'vision.generate.close': 'Fermer',
  /** Explanation under the generate query field */
  'vision.generate.description':
    'Les Sanity Agent Actions écrivent la requête GROQ à partir de votre description et des types de documents, et le Content Lake vérifie chaque tentative ; chaque tentative consomme un crédit d’IA. Elle remplace la requête de cet onglet et l’exécute ; l’annulation dans l’éditeur rétablit la requête précédente.',
  /** Shown when no query could be generated, above the reason */
  'vision.generate.failed': 'La requête n’a pas pu être générée',
  /** Accessible label of the description field in the generate query bar */
  'vision.generate.label': 'Que doit récupérer la requête ?',
  /** Opens the last rejected attempt, without running it, to fix it by hand */
  'vision.generate.open-anyway': 'Ouvrir la dernière tentative',
  /** Placeholder of the description field in the generate query bar */
  'vision.generate.placeholder':
    'Les 10 auteurs les plus récents, triés par nom de famille puis par prénom',
  /** Shown while the first attempt at a query is written */
  'vision.generate.progress': 'Rédaction de la requête…',
  /** Shown while a rejected attempt is retried */
  'vision.generate.progress-retry': 'Correction de la requête (tentative {{attempt}} sur {{max}})…',
  /** Button generating the query */
  'vision.generate.submit': 'Générer',
  /** Link at the bottom of a help popover, to the docs page about what it explains */
  'vision.help.read-docs': 'Lire la documentation',
  /** Heading of the explanation summary an AI improvement of the query followed, in the history */
  'vision.history.ai.explanation': 'Explication',
  /** In a history entry, what the AI was asked when it fitted the query to the document list */
  'vision.history.ai.fit-document-list':
    'Demande de modifier la requête afin que la vue Documents puisse afficher son résultat',
  /** Heading of the lint findings Fix with AI was asked to fix, in the history */
  'vision.history.ai.lint-findings': 'Résultats du lint',
  /** Where a lint finding Fix with AI was asked to fix is, in the history */
  'vision.history.ai.lint-location': 'Ligne {{line}}, colonne {{column}}',
  /** Heading of the description the user wrote for Generate query or Edit with AI, in the history */
  'vision.history.ai.prompt': 'Prompt',
  /** Heading of the explanation's suggestions an AI improvement made, in the history */
  'vision.history.ai.suggestions': 'Suggestions',
  /** Badge on a history entry the API CDN answered */
  'vision.history.cdn': 'API CDN',
  /** Badge on a history entry the API CDN answered from its cache */
  'vision.history.cdn-cache-hit': 'Succès du cache CDN',
  /** A history entry whose result differs from the previous result, which is no longer kept */
  'vision.history.changed': 'Modifié',
  /**
   * Toggle on a history entry that shows how its request and result differ from the previous
   * successful fetch
   */
  'vision.history.changes': 'Modifications',
  /** Shown instead of the changes when they could not be loaded or rendered */
  'vision.history.changes-failed': 'Les modifications n’ont pas pu être affichées.',
  /** Button retrying to show the changes of a history entry */
  'vision.history.changes-retry': 'Réessayer',
  /** Above the changes of a history entry: the fetch they are compared with */
  'vision.history.compared-with': 'Comparé à la requête de {{time}}',
  /**
   * Label of the diff of the GROQ query in the changes of a history entry an AI action wrote: the
   * query the action started from, and the one it wrote
   */
  'vision.history.diff.ai-query': 'Requête avant et après l’IA',
  /** Label of the diff of the GROQ params in a history entry's changes */
  'vision.history.diff.params': 'Paramètres',
  /** Label of the diff of the GROQ query in a history entry's changes */
  'vision.history.diff.query': 'Requête',
  /** Instead of the query diff, when the two queries only differ in whitespace and line breaks */
  'vision.history.diff.query-formatting-only': 'Seul le formatage a changé',
  /** Label of the diff of the query result in a history entry's changes */
  'vision.history.diff.result': 'Résultat',
  /**
   * Label of the diff of the request URL in a history entry's changes: the API host, version and
   * dataset, and options such as the perspective
   */
  'vision.history.diff.url': 'URL de la requête',
  /** Empty state of the history panel */
  'vision.history.empty': "Rien n'a encore été récupéré",
  /** Status label for a failed fetch in the history */
  'vision.history.failed': 'Échec',
  /** Button putting the hidden fields back into the diff out of a history entry's changes */
  'vision.history.hide-hidden': 'Les masquer',
  /** Next to a history entry's changes: the fields the diff leaves out */
  'vision.history.hiding': 'Masquage de {{fields}}',
  /** A history entry whose result only differs from the previous one in hidden fields */
  'vision.history.only-hidden-changed': 'Seuls des champs masqués ont changé',
  /** History reason: Edit with AI changed the tab's query as the user described, and ran it */
  'vision.history.reason.ai.edit': "Modifiée avec l'IA",
  /** History reason: AI rewrote the query so its result lists documents, and ran it */
  'vision.history.reason.ai.fit-document-list': "Mise à jour pour la liste de documents avec l'IA",
  /** History reason: Fix with AI in the Lint panel fixed the query's lint findings, and ran it */
  'vision.history.reason.ai.fix-lint': "Problèmes de lint corrigés avec l'IA",
  /** History reason: Generate query wrote a query from the user's description, and ran it */
  'vision.history.reason.ai.generate': "Générée avec l'IA",
  /** History reason: Improve query made the explanation's suggestions to the query, and ran it */
  'vision.history.reason.ai.improve': "Améliorée avec l'IA à partir de l'explication",
  /** History reason: a tab opened with a generated query fetched it */
  'vision.history.reason.generated': 'Requête générée',
  /** History reason: a link to the tool named a query URL, which opened in a tab and ran */
  'vision.history.reason.link': 'Lien ouvert',
  /** History reason: a live event matched the query's sync tags */
  'vision.history.reason.live': 'Mise à jour en direct',
  /** History reason: the live connection asked every client to refetch */
  'vision.history.reason.live-restart': 'Connexion en direct redémarrée',
  /** History reason: a saved query was loaded into a tab that refetches automatically */
  'vision.history.reason.load': 'Requête chargée',
  /** History reason: the fetch button was pressed */
  'vision.history.reason.manual': 'Bouton de récupération',
  /** History reason: dataset, API version or perspective changed while refetching automatically */
  'vision.history.reason.options': 'Options modifiées',
  /** History reason: a query URL was pasted into the tab, which runs it */
  'vision.history.reason.paste': 'URL collée',
  /** History reason: a tab that refetches automatically was opened again, or the studio reloaded */
  'vision.history.reason.resume': 'Récupération automatique reprise',
  /** History reason: the keyboard shortcut was used */
  'vision.history.reason.shortcut': 'Raccourci clavier',
  /** A history entry whose result is the same as the previous result, for a changed request */
  'vision.history.same-result': 'Même résultat',
  /** Button showing the hidden fields in a history entry's changes */
  'vision.history.show-hidden': 'Les afficher',
  /** Next to a history entry's changes while the hidden fields are shown */
  'vision.history.showing-hidden': 'Affichage de {{fields}}, masqués par défaut',
  /** A history entry whose result, or the previous one, is too large to compare */
  'vision.history.too-large': 'Trop volumineux pour être comparé',
  /** A history entry whose result is the same as the previous result */
  'vision.history.unchanged': 'Aucune modification',
  /** Shown in the Lint panel while the query has no lint findings */
  'vision.lint.empty':
    "Aucun problème de lint. Les problèmes que le linter GROQ détecte dans la requête sont listés ici au fil de la saisie ; choisissez-en un pour le sélectionner dans l'éditeur.",
  /** Button in the Lint panel that fixes the listed problems with Agent Actions */
  'vision.lint.fix': "Corriger avec l'IA",
  /** Shown when the lint problems could not be fixed, above the reason */
  'vision.lint.fix.failed': "Les problèmes n'ont pas pu être corrigés",
  /** Opens the last rejected fix, without running it, to finish by hand */
  'vision.lint.fix.open-anyway': 'Ouvrir la dernière tentative',
  /** Shown while the fixed query is written */
  'vision.lint.fix.progress': 'Correction de la requête…',
  /** Button in the Lint panel when every listed problem has a suggestion, which it writes in place without Agent Actions */
  'vision.lint.fix.suggestions': 'Appliquer les suggestions',
  /** Where a lint finding sits in the query, shown under its message */
  'vision.lint.position': 'Ligne {{line}}, colonne {{column}}',
  /** Where a lint finding caused by a param's value is: the param, and the item in it (`type`, `types[1]`) */
  'vision.lint.position-param': 'Paramètres · {{param}}',
  /** Severity badge of a lint finding */
  'vision.lint.severity.error': 'Erreur',
  /** Severity badge of a lint finding */
  'vision.lint.severity.hint': 'Conseil',
  /** Severity badge of a lint finding */
  'vision.lint.severity.info': 'Info',
  /** Severity badge of a lint finding */
  'vision.lint.severity.warning': 'Avertissement',
  /** Lint action writing the type, field or operator a schema finding suggests */
  'vision.lint.use-suggestion': 'Utiliser {{suggestion}}',
  /** Button in the request column's action bar that refetches automatically */
  'vision.live.button': 'Récupération en direct',
  /** Tooltip of the Live button while automatic refetching is off */
  'vision.live.button.start':
    'Récupérer à nouveau chaque fois que les documents du résultat changent',
  /** Tooltip of the Stop live button, while the tab refetches automatically */
  'vision.live.button.stop':
    "Arrêter la récupération quand les documents du résultat changent. Récupérer récupère toujours à la demande, pour les résultats qu'aucune modification de document n'affecte, comme now()",
  /** Error shown when the live connection breaks */
  'vision.live.error': 'Mises à jour en direct déconnectées : {{message}}',
  /** The Live fetch button while the tab refetches automatically, stopping it */
  'vision.live.stop': 'Arrêter le direct',
  /** Button in the Mutate panel adding a mutation to the list */
  'vision.mutate.add': 'Ajouter une mutation',
  /** Adds a mutation creating a document, with the type of the result's first document */
  'vision.mutate.add.create': 'Créer un document',
  /** Adds a mutation deleting a document, its ID to fill in */
  'vision.mutate.add.delete': 'Supprimer un document',
  /** Adds a mutation deleting the documents of the shown result */
  'vision.mutate.add.delete-result': 'Supprimer les documents du résultat',
  /** Adds a mutation patching a document, its ID to fill in */
  'vision.mutate.add.patch': 'Modifier un document (patch)',
  /** Adds a mutation patching the documents of the shown result */
  'vision.mutate.add.patch-result': 'Modifier les documents du résultat (patch)',
  /** Shown once the mutations were applied */
  'vision.mutate.applied': undefined, // 'Applied to {{dataset}} in transaction {{transactionId}}. Documents changed: {{count}}.'
  /** Button applying the mutations a dry run showed */
  'vision.mutate.apply': 'Appliquer à {{dataset}}',
  /** Heading of the error shown when applying the mutations failed */
  'vision.mutate.apply-failed': "Les mutations n'ont pas été appliquées",
  /** Next to Apply while the mutations as they are have had no dry run */
  'vision.mutate.apply-needs-preview':
    "Appliquer envoie ce qu'une simulation a montré : lancez-en une d'abord.",
  /** Option giving array items without a _key one */
  'vision.mutate.auto-keys': "Ajouter un _key aux éléments de tableau qui n'en ont pas",
  /** Under the option giving array items a _key */
  'vision.mutate.auto-keys.description':
    'Le studio en a besoin sur chaque élément de tableau pour le modifier.',
  /** Button showing a document's changes in the dry run */
  'vision.mutate.changes': 'Modifications',
  /** Shown instead of a document's changes when they could not be loaded or rendered */
  'vision.mutate.changes-failed': "Les modifications n'ont pas pu être affichées.",
  /** Button retrying to show a document's changes */
  'vision.mutate.changes-retry': 'Réessayer',
  /** What the Mutate panel does */
  'vision.mutate.description':
    "Écrivez les mutations telles que la Mutations API les accepte, dans une liste : create, createOrReplace, createIfNotExists, delete et patch, par ID ou par requête GROQ. Une simulation montre ce qu'elles feraient à chaque document sans rien modifier ; Appliquer les écrit ensuite dans le dataset en une seule transaction, avec votre compte.",
  /** What the API says went wrong with one of the mutations */
  'vision.mutate.failure-item': 'Mutation {{index}} : {{message}}',
  /** Tooltip and accessible label of the button opening the generate mutations field */
  'vision.mutate.generate.button': 'Générer des mutations',
  /** Explanation under the generate mutations field */
  'vision.mutate.generate.description':
    "Les Sanity Agent Actions écrivent les mutations à partir de votre description, des documents du résultat et de leurs types, et une simulation vérifie chaque tentative ; chaque tentative utilise un crédit IA. Elles remplacent les mutations ici, et l'annulation les rétablit ; rien n'est écrit tant que vous ne les appliquez pas.",
  /** Shown when no mutations could be generated, above the reason */
  'vision.mutate.generate.failed': "Les mutations n'ont pas pu être générées",
  /** Accessible label of the description field in the generate mutations bar */
  'vision.mutate.generate.label': 'Que doivent faire les mutations ?',
  /** Placeholder of the description field in the generate mutations bar */
  'vision.mutate.generate.placeholder': 'Remplacer le titre des documents du résultat par foobar',
  /** Shown while the first attempt at the mutations is written */
  'vision.mutate.generate.progress': 'Écriture des mutations…',
  /** Shown while an attempt the dry run turned down is retried */
  'vision.mutate.generate.progress-retry':
    'Correction des mutations (tentative {{attempt}} sur {{max}})…',
  /** Under the dry run: the fields the diffs leave out */
  'vision.mutate.hiding': "Les modifications omettent {{fields}}, comme l'Historique.",
  /** Shown when the mutations are not valid JSON */
  'vision.mutate.invalid-json': 'Les mutations ne sont pas du JSON valide : {{message}}',
  /** Shown when a mutation does not name exactly one thing to do */
  'vision.mutate.invalid-mutation':
    "La mutation {{index}} doit contenir exactement l'un des éléments suivants : create, createOrReplace, createIfNotExists, delete ou patch.",
  /** Label of the mutations editor */
  'vision.mutate.mutations': 'Mutations',
  /** The dry run touched no documents */
  'vision.mutate.no-documents': 'Les mutations ne touchent aucun document.',
  /** Shown when the JSON is not a list of mutations */
  'vision.mutate.not-a-list':
    'Écrivez une liste de mutations, une seule mutation, ou un corps de requête contenant une liste de mutations.',
  /** Under the dry run when it touched more documents than it compares */
  'vision.mutate.not-shown': undefined, // 'Documents also touched, not compared here: {{count}}'
  /** A document the mutations create */
  'vision.mutate.operation.create': 'Créer',
  /** A document the mutations delete */
  'vision.mutate.operation.delete': 'Supprimer',
  /** A document the mutations touch without changing its content */
  'vision.mutate.operation.none': 'Aucun changement',
  /** A document the mutations change */
  'vision.mutate.operation.update': 'Mettre à jour',
  /** Button running the mutations as a dry run */
  'vision.mutate.preview': 'Simulation',
  /** Heading of the error shown when the dry run failed */
  'vision.mutate.preview-failed': 'La simulation a échoué',
  /** Heading of the dry run's outcome */
  'vision.mutate.preview-heading': 'Simulation',
  /** Shown over a dry run made for other mutations, another dataset or other options */
  'vision.mutate.stale':
    'Les mutations, le dataset ou les options ont changé après cette simulation. Relancez-la pour les appliquer.',
  /** How many documents the dry run changes and leaves as they are */
  'vision.mutate.summary': 'Modifiés : {{changed}} · Inchangés : {{unchanged}}',
  /** In the Response panel: whether a cache answered the query */
  'vision.network.cache': 'Cache',
  /** The API CDN answered from its cache */
  'vision.network.cache.hit': 'Succès (hit)',
  /** Under the details of a CDN cache hit */
  'vision.network.cache.hit-explained':
    "Le CDN a répondu avec une réponse qu'il avait mise en cache, depuis un emplacement proche de vous ; la requête n'a pas atteint l'API.",
  /** The API CDN answered with a response this session had not seen */
  'vision.network.cache.miss':
    'Absent du cache (miss), pour autant que cette session puisse en juger',
  /** The API answered, which caches nothing */
  'vision.network.cache.none': "Aucun, l'API répond à chaque requête avec du contenu à jour",
  /** In the Response panel: the round trip, from sending the query to the end of the response */
  'vision.network.end-to-end-time': 'Temps de bout en bout',
  /** In the Response panel: the endpoint that answered */
  'vision.network.endpoint': 'Réponse fournie par',
  /** The live API answered */
  'vision.network.endpoint.api': 'API',
  /** The API CDN answered */
  'vision.network.endpoint.cdn': 'API CDN',
  /** In the Response panel: the time the query took on the server */
  'vision.network.execution-time': "Temps d'exécution",
  /** In the Response panel: the HTTP method the query was sent with */
  'vision.network.method': 'Méthode',
  /** The query and its params went in the URL */
  'vision.network.method.get': "GET, avec la requête et les paramètres dans l'URL",
  /** The query and its params went in the request body */
  'vision.network.method.post': 'POST, avec la requête et les paramètres dans un corps JSON',
  /** Under the method of a POST request: why the query was not sent in the URL */
  'vision.network.method.post-explained':
    "La requête et les paramètres représentent {{size}} caractères en tant que paramètres de recherche ; à partir de {{limit}}, @sanity/client les envoie dans un corps JSON, car l'API limite la longueur d'une URL. Les options restent dans l'URL.",
  /** In the Response panel: the region the query ran in */
  'vision.network.region': 'Requête exécutée dans',
  /** The response did not say where the query ran */
  'vision.network.region.unknown': 'Non communiqué',
  /**
   * In the Response panel: the round trip and the time on the server
   * @deprecated no longer in use
   */
  'vision.network.timing': 'Durée',
  /** In the Response panel: the trace of the request, for Sanity support */
  'vision.network.trace': 'ID de trace',
  /** Tooltip next to the endpoint in the Response panel while queries go to the API */
  'vision.network.use-cdn-hint':
    "Activez Utiliser le CDN de l'API dans les Options pour envoyer les requêtes via le CDN.",
  /** Names the info button that shows how to send queries through the API CDN */
  'vision.network.use-cdn-hint.label': "À propos du CDN de l'API",
  /** Label of the browser's marker on the Response panel's globe, placed from its time zone */
  'vision.network.you': 'Vous',
  /** Heading of the API version list's dated versions, below its Today option */
  'vision.options.api-version.dated': 'Versions datées',
  /** Under vX in the API version list */
  'vision.options.api-version.experimental': 'Expérimentale',
  /** Under v1 in the API version list */
  'vision.options.api-version.legacy': 'Obsolète, déconseillée',
  /** Under the first option of the API version list, which is today's date */
  'vision.options.api-version.today': "Aujourd'hui",
  /** Under the API version content variants need, in the API version list */
  'vision.options.api-version.variants': 'Requise pour les variantes',
  /** The first and default option of the dataset, perspective and variant menus, which follows the workspace and navbar */
  'vision.options.auto': 'Auto',
  /** What a picker's button shows while Auto is selected; the name is what Auto resolves to */
  'vision.options.auto.button': 'Auto ({{name}})',
  /** Label of the Options field that holds the API CDN switch */
  'vision.options.caching-label': 'Mise en cache',
  /** Under the dataset menu's Auto option: the workspace's dataset, which it follows */
  'vision.options.dataset.auto.subtitle': 'Dataset du workspace : {{dataset}}',
  /** Shown in the dataset menu when the search matches no dataset */
  'vision.options.dataset.no-matches': 'Aucun dataset ne correspond',
  /** Heading of the dataset menu's datasets no workspace of this project uses */
  'vision.options.dataset.other-datasets': 'Autres datasets',
  /** Placeholder of the search field at the top of the dataset menu */
  'vision.options.dataset.search-placeholder': 'Rechercher des datasets',
  /** Heading of the dataset menu's datasets the other workspaces of this project use */
  'vision.options.dataset.workspace-datasets': 'Datasets du workspace',
  /** Label for the "Include content source map" switch */
  'vision.options.include-source-map': 'Inclure la content source map',
  /** Description for the "Include content source map" switch, in its info tooltip */
  'vision.options.include-source-map.description':
    "Ajoute resultSourceMap à la réponse, affiché dans l'onglet Content Source Map.",
  /** Under the perspective menu's Auto option; the name is the navbar's perspective */
  'vision.options.perspective.auto.subtitle': 'Suit le studio : {{name}}',
  /** Under the perspective menu's API default option while the API version does not parse */
  'vision.options.perspective.default.subtitle':
    "Selon la valeur par défaut de la version de l'API",
  /**
   * Under the perspective menu's API default option: the perspective the API applies to a query
   * without one, for the selected API version
   */
  'vision.options.perspective.default.subtitle-for-version':
    "Par défaut : {{perspective}} avec la version d'API {{apiVersion}}",
  /** Names the help button beside the perspective menu, which explains perspectives */
  'vision.options.perspective.help': 'À propos des perspectives',
  /** Heading of the perspective menu's group of perspectives only Vision offers */
  'vision.options.perspective.more': 'Plus de perspectives',
  /** Shown in the perspective menu when the search matches no perspective */
  'vision.options.perspective.no-matches': 'Aucune perspective ne correspond',
  /**
   * Notice in Options while the API version is too old for any perspective, so queries go out
   * without one. The perspective is named as the perspective select names it; the required
   * version is the first one that takes perspectives.
   */
  'vision.options.perspective.not-sent':
    "La perspective {{perspective}} n'est pas envoyée : la version d'API {{apiVersion}} ne prend pas en charge les perspectives, donc les requêtes s'exécutent sans perspective. Utilisez {{requiredApiVersion}} ou une version ultérieure pour l'appliquer.",
  /**
   * Notice in Options while the API version is too old for release perspectives (a pinned
   * release, scheduled drafts), so queries go out without a perspective. The required version is
   * the first one that takes releases in a perspective.
   */
  'vision.options.perspective.not-sent-release':
    "La perspective {{perspective}} n'est pas envoyée : la version d'API {{apiVersion}} ne prend pas en charge les perspectives de release, donc les requêtes s'exécutent sans perspective. Utilisez {{requiredApiVersion}} ou une version ultérieure pour l'appliquer.",
  /** Under the perspective menu's raw option */
  'vision.options.perspective.raw.subtitle':
    'Chaque document tel que stocké, brouillons et versions inclus',
  /** Placeholder of the search field at the top of the perspective menu */
  'vision.options.perspective.search-placeholder': 'Rechercher des perspectives',
  /** Label of the switch that sends queries to the API CDN */
  'vision.options.use-cdn': "Utiliser le CDN de l'API",
  /** Note in the API CDN switch's info tooltip while the studio signs in with a cookie */
  'vision.options.use-cdn.anonymous':
    "Ce studio vous connecte avec un cookie, que le CDN de l'API ne reçoit jamais : il répond comme à un visiteur anonyme, avec ce qu'affiche un dataset public.",
  /**
   * Why the API CDN is asked for but not used: the perspective is the one the perspective
   * select shows, such as "Global (drafts)"
   */
  'vision.options.use-cdn.blocked':
    "Le CDN de l'API ne sert ni les brouillons ni les releases, donc les requêtes avec la perspective {{perspective}} vont à l'API. Avec published ou raw, elles utilisent le CDN.",
  /** Heading of the notice shown while the perspective keeps queries off the API CDN */
  'vision.options.use-cdn.blocked.title': "Les requêtes vont à l'API, pas au CDN",
  /** Description of the API CDN switch, in its info tooltip */
  'vision.options.use-cdn.description':
    "Envoie la requête au CDN de l'API, comme useCdn: true dans @sanity/client, avec les perspectives published et raw : les brouillons et les releases vont toujours à l'API. Ses réponses sont mises en cache jusqu'à une minute ; le panneau Réponse indique quand l'une provient du cache.",
  /** The short line under the API CDN switch; the rest is in its tooltip */
  'vision.options.use-cdn.summary': 'Réponses mises en cache, pour published et raw',
  /** Button in the API CDN notice switching the tab to the published perspective */
  'vision.options.use-cdn.use-published': 'Utiliser la perspective published',
  /** Label of the variant field */
  'vision.options.variant-label': 'Variante',
  /** Under the variant menu's Auto option; the name is the navbar's variant */
  'vision.options.variant.auto.subtitle': 'Suit le studio : {{name}}',
  /** Under the variant menu's Auto option while the navbar has no variant selected */
  'vision.options.variant.auto.subtitle-none': "Suit le studio, qui n'en a sélectionné aucune",
  /** Variant option sending no variant */
  'vision.options.variant.none': 'Aucune',
  /** Under the variant menu's None option */
  'vision.options.variant.none.subtitle': 'Requêtes sans variante',
  /**
   * Accessible name of the chip in the request column's action bar while the tab queries another
   * dataset than the workspace; the chip shows a database icon and the dataset name
   */
  'vision.overrides.dataset.button': 'Dataset {{dataset}}',
  /** Tooltip of the dataset override chip */
  'vision.overrides.dataset.tooltip':
    'Le dataset {{dataset}} diffère du dataset du workspace {{workspaceDataset}}. Sélectionnez pour le modifier dans Options.',
  /**
   * Accessible name of the chip in the request column's action bar while the tab's perspective
   * differs from the navbar's; the chip shows the perspective menu's icon and the perspective name
   */
  'vision.overrides.perspective.button': 'Perspective {{perspective}}',
  /** Tooltip of the perspective override chip; both names as the perspective select shows them */
  'vision.overrides.perspective.tooltip':
    'La perspective {{perspective}} diffère de la perspective globale {{globalPerspective}}. Sélectionnez pour la modifier dans Options.',
  /** Chip in the request column's action bar while the tab sends no variant but the navbar has one */
  'vision.overrides.variant.button': 'Aucune variante',
  /** Tooltip of the variant override chip */
  'vision.overrides.variant.tooltip':
    "Les requêtes n'envoient aucune variante, ce qui diffère de la variante globale {{variant}}. Sélectionnez pour la modifier dans Options.",
  /** Accessible label for collapsing a bottom panel */
  'vision.panel.collapse': 'Réduire le panneau',
  /** Label of the Delta tab in the response panel, which tests the query in delta mode */
  'vision.panel.delta': 'Delta',
  /** Accessible label for expanding a bottom panel */
  'vision.panel.expand': 'Développer le panneau',
  /** Label of the "Explain" tab in the response panel: the query plan and an explanation */
  'vision.panel.explain': 'Expliquer',
  /** Label of the Functions tab in the request panel */
  'vision.panel.functions': 'Fonctions',
  /** Label of the "History" tab in the response panel */
  'vision.panel.history': 'Historique',
  /** Label of the "Lint" tab in the request panel, listing the query's lint findings */
  'vision.panel.lint': 'Lint',
  /** Label of the Lint tab when the query has findings. `count` is how many */
  'vision.panel.lint-count': undefined, // 'Lint ({{count}})'
  /** Label of the Mutate tab in the response panel, which runs and applies mutations */
  'vision.panel.mutate': 'Muter',
  /** Label of the "Options" panel in the request column */
  'vision.panel.options': 'Options',
  /** Label of the "Response" tab in the response panel */
  'vision.panel.response': 'Réponse',
  /** Label of the "Content Source Map" tab in the response panel */
  'vision.panel.source-map': 'Content Source Map',
  /** Button adding an item to a list param in the params form */
  'vision.params-form.add-item': 'Ajouter un élément',
  /** Placeholder of a params form field that takes any JSON value */
  'vision.params-form.any-placeholder':
    'Toute valeur JSON ; tout autre texte est envoyé comme chaîne',
  /** Accessible label of the button setting a param the query treats as optional to null */
  'vision.params-form.clear': 'Définir ${{name}} sur null',
  /** Accessible label of the info icon showing a params form field's type and usages */
  'vision.params-form.details': 'À propos de ${{name}}',
  /** Shown in the params form when the query uses no params */
  'vision.params-form.empty':
    "La requête n'utilise aucun paramètre. Chaque $nom qu'elle contient obtient un champ ici.",
  /** Shown in the params form while the params JSON cannot be parsed */
  'vision.params-form.invalid-json':
    'Les paramètres ne sont pas un JSON valide. Corrigez-les dans la vue JSON pour les modifier ici.',
  /** A boolean param's value is not true or false; it is sent anyway */
  'vision.params-form.invalid.boolean': 'Ni true ni false ; envoyé comme {{value}}',
  /** A document type param's value is not a document type of the workspace; it is sent anyway */
  'vision.params-form.invalid.document-type':
    'Pas un type de document de cet espace de travail ; envoyé quand même',
  /** A whole number param (a slice bound, a count, a field of whole numbers) holds a fraction */
  'vision.params-form.invalid.integer': 'Pas un nombre entier ; envoyé quand même',
  /** A list param's value is not a list; it is sent anyway */
  'vision.params-form.invalid.list': 'Pas une liste ; envoyé comme {{value}}',
  /** A number param's value is above the largest value the query or the schema takes */
  'vision.params-form.invalid.max': 'Supérieur à {{max}} ; envoyé quand même',
  /** A number param's value is below the smallest value the query or the schema takes */
  'vision.params-form.invalid.min': 'Inférieur à {{min}} ; envoyé quand même',
  /** A number param's value is not a number; it is sent anyway */
  'vision.params-form.invalid.number': 'Pas un nombre ; envoyé comme texte',
  /** A param's value is not one of the values the schema allows; it is sent anyway */
  'vision.params-form.invalid.option': 'Ne fait pas partie des valeurs connues ; envoyé quand même',
  /** A text param's value is not text; it is sent anyway */
  'vision.params-form.invalid.string': 'Pas du texte ; envoyé comme {{value}}',
  /** Accessible label of an item input of a list param in the params form */
  'vision.params-form.item-label': '${{name}}, élément {{index}}',
  /** Placeholder of an item input of a list param in the params form */
  'vision.params-form.item-placeholder': 'Élément',
  /**
   * Shown under a list param in the Form view when it has more items than the form renders.
   * Switch to the JSON view to edit the rest.
   */
  'vision.params-form.list-truncated': undefined, // 'Showing the first {{shown}} of {{count}} items. Switch to JSON to edit the rest.'
  /** Shown in the params form when the workspace schema could not be read */
  'vision.params-form.no-schema':
    "Les types proviennent uniquement de la requête : le schéma du workspace n'a pas pu être lu.",
  /** Shown in the params form while the params JSON is valid but not an object, such as a list; fields would replace it */
  'vision.params-form.not-an-object':
    'Les paramètres ne sont pas un objet JSON, ils sont donc envoyés sous la forme {}. Remplacez-les par un objet dans la vue JSON pour les modifier ici.',
  /** Placeholder of a params form field without a value, and the state of an unset boolean */
  'vision.params-form.not-set': 'Non défini',
  /** Placeholder of a params form field whose param is null; typing sends text instead */
  'vision.params-form.null': 'null',
  /** Accessible label of the preview of an object param, which opens a dialog to edit its keys */
  'vision.params-form.object.edit': 'Modifier {{name}}',
  /** In the dialog of an object param whose keys are neither read by the query nor set */
  'vision.params-form.object.empty':
    'La requête ne lit aucune clé de ce paramètre. Utilisez le JSON des paramètres pour en ajouter.',
  /** Button removing a param the query does not use from the params */
  'vision.params-form.remove': 'Supprimer',
  /** Button removing every param the query does not use from the params */
  'vision.params-form.remove-all': 'Tout supprimer',
  /** Accessible label of the button removing an item from a list param */
  'vision.params-form.remove-item': "Supprimer l'élément",
  /** Tooltip of the alert icon of a params form field whose param has no value */
  'vision.params-form.required': "La requête échoue tant que ce paramètre n'a pas de valeur",
  /** Shown in the params form when the query does not parse */
  'vision.params-form.syntax-error':
    'La requête ne peut pas être analysée, ses paramètres sont donc listés sans types.',
  /** In the details tooltip of a params form field: the type of value the query expects */
  'vision.params-form.type-detail': 'type : {{type}}',
  /** Type hint of a params form field: any JSON value */
  'vision.params-form.type.any': "n'importe quelle valeur JSON",
  /** Type hint of a params form field: true or false */
  'vision.params-form.type.boolean': 'vrai ou faux',
  /** Type hint of a params form field: an ISO 8601 date and time */
  'vision.params-form.type.datetime': 'date et heure (ISO 8601)',
  /** Type hint of a params form field: a document ID */
  'vision.params-form.type.document-id': 'ID de document',
  /** Type hint of a params form field: one of the workspace's document types */
  'vision.params-form.type.document-type': 'type de document',
  /** Type hint of a params form field: a whole number */
  'vision.params-form.type.integer': 'nombre entier',
  /** Type hint of a params form field: a list of values */
  'vision.params-form.type.list': 'liste, chaque élément : {{type}}',
  /** Type hint of a params form field: a number with a largest value */
  'vision.params-form.type.max': '{{type}}, au plus {{max}}',
  /** Type hint of a params form field: a number with a smallest value */
  'vision.params-form.type.min': '{{type}}, au moins {{min}}',
  /** Type hint of a params form field: a number */
  'vision.params-form.type.number': 'nombre',
  /** Type hint of a params form field: an object whose keys the query reads */
  'vision.params-form.type.object': 'objet',
  /** Type hint of a params form field: one of the values the schema allows */
  'vision.params-form.type.options': undefined, // '{{type}}, one of {{count}} values'
  /** Type hint of a params form field: a number between a smallest and a largest value */
  'vision.params-form.type.range': '{{type}}, de {{min}} à {{max}}',
  /** Type hint of a params form field: text */
  'vision.params-form.type.string': 'texte',
  /** Accessible label of the info icon by the unused params heading, about where types come from */
  'vision.params-form.types-details': 'À propos des types de paramètres',
  /** Heading of the params the query does not use, listed in the params form */
  'vision.params-form.unused': 'Non utilisés par la requête',
  /** Before the expressions that use a param, in the params form */
  'vision.params-form.used-in': 'Utilisé dans',
  /** Accessible label of the `…` menu next to the params view tabs */
  'vision.params.actions': 'Actions des paramètres',
  /** Accessible label of the button next to the params view tabs that copies the params */
  'vision.params.copy': 'Copier les paramètres',
  /** Accessible name of the params JSON editor */
  'vision.params.editor': 'Paramètres de la requête, JSON',
  /** Menu item in the params `…` menu exporting TypeScript types for the params */
  'vision.params.export-typescript': 'Exporter en TypeScript…',
  /** Tooltip of the params export menu items when the query uses no params */
  'vision.params.export-unavailable':
    "La requête n'utilise aucun paramètre dont exporter les types",
  /** Menu item in the params `…` menu exporting a Zod schema for the params */
  'vision.params.export-zod': 'Exporter en Zod…',
  /** Note at the top of the dialog exporting types for the params */
  'vision.params.export.source':
    'Déduit de la façon dont la requête utilise chaque paramètre, par rapport au schéma du workspace, comme le fait le formulaire de paramètres pour les typer.',
  /** Shown in the params export dialog when the workspace schema could not be read */
  'vision.params.export.source-no-schema':
    "Déduit de la façon dont la requête utilise chaque paramètre. Le schéma du workspace n'a pas pu être lu ; les paramètres comparés à des champs ne sont donc typés que dans la mesure où la requête l'indique.",
  /** Caution in the params export dialog when the query does not parse */
  'vision.params.export.syntax-error':
    "La requête n'est pas analysable ; ses paramètres sont donc typés comme unknown jusqu'à ce qu'elle le soit.",
  /** Title of the dialog exporting TypeScript types for the params */
  'vision.params.export.title-typescript': 'Exporter les paramètres en TypeScript',
  /** Title of the dialog exporting a Zod schema for the params */
  'vision.params.export.title-zod': 'Exporter les paramètres en Zod',
  /** Accessible label of the button next to the params view menu that reformats the params JSON */
  'vision.params.format': 'Formater les paramètres',
  /** Accessible label of the params view dropdown, with the view it shows such as JSON */
  'vision.params.view.button': 'Modifier les paramètres en : {{view}}',
  /** Menu item editing the params as a form inferred from the query */
  'vision.params.view.form': 'Formulaire',
  /** Menu item editing the params as JSON */
  'vision.params.view.json': 'JSON',
  /** Accessible label of the menu switching how the params are edited */
  'vision.params.view.label': 'Modifier les paramètres en',
  /** Toast shown after a query URL was pasted and loaded into the tab */
  'vision.paste.parsed': "Requête chargée depuis l'URL collée",
  /** Toast shown after a curl command for a query was pasted and loaded into the tab */
  'vision.paste.parsed-curl': 'Requête chargée depuis la commande cURL collée',
  /** Toast shown when a pasted URL used a content variant the tab does not send */
  'vision.paste.unavailable-variant':
    "L'URL collée utilisait la variante « {{variant}} » ; sélectionnez-la dans la barre de navigation pour exécuter la requête avec celle-ci.",
  /** Toast shown when the dataset of a pasted URL is not available here */
  'vision.paste.unknown-dataset':
    "Le dataset « {{dataset}} » de l'URL collée n'est pas disponible ici ; le dataset actuel est conservé.",
  /** Toast shown when the perspective of a pasted URL cannot be used */
  'vision.paste.unsupported-perspective':
    'La perspective de l’URL collée n’est pas prise en charge ici ; la perspective actuelle est conservée.',
  /** Toast shown when a pasted URL used a content variant, but this workspace has variants switched off */
  'vision.paste.variants-disabled':
    'L’URL collée utilisait la variante « {{variant}} » ; les variantes sont désactivées dans cet espace de travail, la requête s’exécute donc sans elle.',
  /** Accessible label for the query actions menu */
  'vision.query.actions': 'Actions de la requête',
  /** Tooltip when automatic refetching is not available for the API version */
  'vision.query.auto-refetch.unsupported':
    'La récupération automatique nécessite la version d’API v2021-03-25 ou ultérieure.',
  /** Accessible label of the button in the query editor's corner that copies the query */
  'vision.query.copy': 'Copier la requête',
  /** Accessible name of the query editor */
  'vision.query.editor': 'Requête GROQ',
  /** Menu item opening the export query dialog */
  'vision.query.export': 'Exporter la requête…',
  /** Accessible label of the button in the query editor's corner that reformats the query */
  'vision.query.format': 'Formater la requête',
  /** Toast shown when the query could not be reformatted */
  'vision.query.prettify.failed': 'Impossible de formater la requête',
  /** The Fetch button while a fetch is running, stopping it; paired with Stop live */
  'vision.query.stop': 'Arrêter',
  /** Tooltip and accessible label of the Stop button, which stops the running fetch only */
  'vision.query.stop.description': 'Arrêter la récupération',
  /**
   * Button next to Fetch in the classic tool that switches to the redesigned one
   * @deprecated no longer in use
   */
  'vision.redesign.try': 'Essayer la nouvelle version',
  /**
   * Tooltip of the button next to Fetch in the classic tool that switches to the redesign
   * @deprecated no longer in use
   */
  'vision.redesign.try.description':
    'Passez à la nouvelle version de Vision, en bêta. Vous pouvez revenir en arrière à tout moment depuis sa barre latérale.',
  /** Empty state of the response panel before anything was fetched */
  'vision.response.empty': 'Rien n’a encore été récupéré',
  /** Label for the payload size in the response tab */
  'vision.response.payload-size': 'Taille de la charge utile',
  /** Label for the sync tags in the response tab */
  'vision.response.sync-tags': 'Sync tags',
  /** Shown when the response carried no sync tags */
  'vision.response.sync-tags.none': 'Aucun sync tag dans la réponse',
  /** Tooltip of a sync tag that stands for the whole of another dataset, read through a cross-dataset reference */
  'vision.response.sync-tags.other-dataset':
    'Ce tag couvre l’intégralité du dataset « {{dataset}} », lu via une référence inter-datasets. Avec Sanity Live ou la récupération en direct, toute modification dans ce dataset déclenche une nouvelle récupération.',
  /** Under the sync tags when some of them stand for nothing the lookup could find */
  'vision.response.sync-tags.partly-resolved': undefined, // '{{count}} of {{total}} sync tags could not be resolved and are shown as they came.'
  /** Under the sync tags when looking up what they stand for failed */
  'vision.response.sync-tags.resolve-failed': 'Impossible de résoudre les sync tags : {{message}}',
  /** Under the sync tags while the lookup of what they stand for is running */
  'vision.response.sync-tags.resolving': 'Résolution des sync tags…',
  /** Tooltip of the Sync tags label while it shows what the tags stand for */
  'vision.response.sync-tags.show-raw': 'Afficher les sync tags tels que reçus',
  /** Tooltip of the Sync tags label while it shows the tags as they came */
  'vision.response.sync-tags.show-resolved': 'Afficher ce que représentent les sync tags',
  /** Tooltip of a sync tag the lookup could not resolve */
  'vision.response.sync-tags.unresolved':
    'Non résolu : aucun type, slug, document ou dataset comparé ou lu par la requête n’a répondu avec ce tag dans les {{budget}} sondages de la recherche.',
  /** Tooltip of the sync tag that stands for the whole dataset, the `*` or `ALL` tag */
  'vision.response.sync-tags.wildcard':
    'Ce tag couvre l’intégralité du dataset. Avec Sanity Live ou la récupération en direct, toute modification du dataset déclenche une nouvelle récupération.',
  /** Under the query URL when the request went out as a POST body rather than that URL */
  'vision.response.url.sent-as-post':
    'Envoyé dans un corps POST : la requête et les paramètres sont trop longs pour une URL, donc @sanity/client les a envoyés en JSON. Coller cette URL dans Vision charge quand même la requête.',
  /** Toast shown after the whole result was copied from the result tree or graph */
  'vision.result.copied': 'Résultat copié dans le presse-papiers',
  /** Toast shown after a value in the result was copied, with its path such as [0].author.name */
  'vision.result.copied-value': '{{path}} copié',
  /**
   * Button in the result's action bar copying the result as JSON
   * @deprecated no longer in use
   */
  'vision.result.copy': 'Copier le résultat',
  /** Button next to each property in the result tree, copying its value */
  'vision.result.copy-value': 'Copier la valeur',
  /** Toast confirming the document list copied a document's ID */
  'vision.result.documents.copied-id': '{{id}} copié',
  /** Button on a row of the document list copying the document's ID */
  'vision.result.documents.copy-id': "Copier l'ID",
  /** Empty state of a document list whose result lists no documents */
  'vision.result.documents.empty': 'Le résultat ne contient aucun document',
  /** Button in the document list that has Agent Actions change the query for the list to show it */
  'vision.result.documents.fit': "Mettre à jour la requête avec l'IA",
  /** Shown beside the button over a list whose rows lack attributes the list shows, which it names */
  'vision.result.documents.fit.description':
    "Ces lignes n'ont pas de {{fields}}. Agent Actions peut les ajouter à la requête en conservant son filtre et ses commentaires ; chaque tentative utilise un crédit d'IA.",
  /** Shown under the expected shape when the result is not a document list */
  'vision.result.documents.fit.description-invalid':
    "Agent Actions peut modifier la requête pour lister des documents en conservant son filtre et ses commentaires ; chaque tentative utilise un crédit d'IA.",
  /** Shown when the query could not be changed for the document list, above the reason */
  'vision.result.documents.fit.failed': "La requête n'a pas pu être mise à jour",
  /** Shown while the first attempt at the query for the document list is written */
  'vision.result.documents.fit.progress': 'Mise à jour de la requête pour la liste…',
  /** Shown when some items of the result have no _id, with how many and how many items there are */
  'vision.result.documents.invalid.missing-id': undefined, // '{{count}} of {{total}} items have no _id, so Documents cannot list them. _id is required. _type, title, subtitle and media are optional. Expected shape:'
  /** Shown when the result is not an array, so Documents cannot list it */
  'vision.result.documents.invalid.not-array':
    "Ce résultat n'est pas un tableau, donc Documents ne peut pas le lister. _id est obligatoire. _type, title, subtitle et media sont facultatifs. Structure attendue :",
  /** Button on a row of the document list opening the document in a new browser tab */
  'vision.result.documents.open-new-tab': 'Ouvrir dans un nouvel onglet',
  /** Tooltip and accessible label of the button after an `_id` or `_ref` in the result tree, opening that document */
  'vision.result.edit-document': 'Modifier le document',
  /** Accessible name of the read-only editor showing the result as JSON */
  'vision.result.editor': 'Résultat, JSON',
  /** Empty state of the result view */
  'vision.result.empty': 'Exécutez la requête pour voir son résultat ici',
  /** Menu item saving the result as a CSV file */
  'vision.result.export-csv': 'Enregistrer en CSV…',
  /** Menu item saving the result as a JSON file */
  'vision.result.export-json': 'Enregistrer en JSON…',
  /** Menu item opening the TypeScript export dialog */
  'vision.result.export-typescript': 'Exporter en TypeScript…',
  /** Menu item opening the Zod export dialog */
  'vision.result.export-zod': 'Exporter en Zod…',
  /** Button on a graph node hiding the objects and arrays it holds */
  'vision.result.graph.collapse': 'Masquer son contenu',
  /** Button on a collapsed graph node showing the objects and arrays it holds again */
  'vision.result.graph.expand': undefined, // 'Show the {{count}} objects and arrays it holds'
  /** Button fitting the whole graph in view */
  'vision.result.graph.fit': 'Ajuster à la vue',
  /** Accessible label of the graph, saying how to move around in it */
  'vision.result.graph.label':
    "Graphe du résultat : faites glisser pour déplacer, faites défiler pour zoomer ; lorsqu'il a le focus, les flèches déplacent, + et - zooment, 0 ajuste",
  /** Ends the note on a graph that leaves part of this result out */
  'vision.result.graph.left-out-hint': 'Les vues en arbre et JSON affichent tout.',
  /** The last row of a graph node with more entries than it lists */
  'vision.result.graph.more': undefined, // '… {{count}} more'
  /** Note on a graph of a result with more objects and arrays than it draws */
  'vision.result.graph.node-limit':
    'Seuls les {{nodes}} premiers objets et tableaux sont dessinés.',
  /**
   * Note on a graph whose objects or arrays have more entries than it lists; the nodes are the
   * ones in this result, each with its number of entries
   */
  'vision.result.graph.partial':
    'Seules les {{rows}} premières entrées sont listées pour {{nodes}}.',
  /** After the objects and arrays the note names, how many more list only their first entries */
  'vision.result.graph.partial.more': undefined, // 'and {{count}} more'
  /** An object or array in the note, with how many entries it has (always more than listed) */
  'vision.result.graph.partial.node': '{{name}} ({{entries}} entrées)',
  /** Title of the graph node of the result itself */
  'vision.result.graph.root': 'résultat',
  /** Button zooming into the graph */
  'vision.result.graph.zoom-in': 'Zoom avant',
  /** Button zooming out of the graph */
  'vision.result.graph.zoom-out': 'Zoom arrière',
  /** Tooltip and accessible label of the result header's menu of export and save options */
  'vision.result.more-actions': "Plus d'actions",
  /** Accessible label of the result view dropdown, with the view it shows such as JSON */
  'vision.result.view.button': 'Vue du résultat : {{view}}',
  /** View listing a result shaped `*[]{_id, _type, title?, subtitle?, media?}` as document previews */
  'vision.result.view.documents': 'Documents',
  /** View showing the result as a graph of its objects and arrays */
  'vision.result.view.graph': 'Graphe',
  /** View showing the result as indented JSON text, to select and copy from */
  'vision.result.view.json': 'JSON',
  /** Accessible label of the menu that switches how the result shows */
  'vision.result.view.label': 'Vue du résultat',
  /** View showing the result as a tree to browse */
  'vision.result.view.tree': 'Arborescence',
  /** Empty state of the Shared tabs and Restore tabs drawers when the search matches nothing */
  'vision.saved.empty-search': 'Aucun onglet ne correspond à votre recherche',
  /** Toast shown when a shared link names an API version that does not exist */
  'vision.saved.link-invalid-api-version':
    "Ce lien partagé n'a pas pu être ouvert : « {{apiVersion}} » n'est pas une version d'API valide.",
  /** Toast shown when a shared link has a parameter whose value is not valid JSON */
  'vision.saved.link-invalid-params':
    "Ce lien partagé n'a pas pu être ouvert : la valeur du paramètre « {{param}} » n'est pas un JSON valide.",
  /** Toast shown when a shared link carries no query */
  'vision.saved.link-missing-query':
    "Ce lien partagé n'a pas pu être ouvert : il ne contient aucune requête.",
  /** Toast shown when a shared link is not the URL of a Content Lake query */
  'vision.saved.link-not-a-query-url':
    "Ce lien partagé n'a pas pu être ouvert : ce n'est pas l'URL d'une requête.",
  /** Menu item loading a shared tab into the active tab */
  'vision.saved.load-in-current-tab': "Charger dans l'onglet actuel",
  /** Menu item opening a shared tab in a new tab */
  'vision.saved.open-in-new-tab': 'Ouvrir dans un nouvel onglet',
  /** Toast shown when saved queries were opened as tabs, which happens once in each browser */
  'vision.saved.opened-as-tabs': undefined, // 'Saved queries opened as tabs: {{count}}'
  /** Menu item renaming a shared tab */
  'vision.saved.rename': 'Renommer',
  /** Toast shown when an opened shared tab used a content variant the tab does not send */
  'vision.saved.unavailable-variant':
    'Cet onglet partagé utilisait la variante « {{variant}} » ; sélectionnez-la dans la barre de navigation pour exécuter la requête avec elle.',
  /** Toast shown when an opened shared tab names a dataset that is not available here */
  'vision.saved.unknown-dataset':
    "Le dataset « {{dataset}} » de cet onglet partagé n'est pas disponible ici ; le dataset actuel est conservé.",
  /** Toast shown when an opened shared tab used a content variant, but this workspace has variants switched off */
  'vision.saved.variants-disabled':
    "Cet onglet partagé utilisait la variante « {{variant}} » ; les variantes sont désactivées dans ce workspace, la requête s'exécute donc sans elle.",
  /** Completion detail of a document type name without a title, in `_type == "…"` */
  'vision.schema.editor.document-type': 'Type de document',
  /** Under a field's type in its completion info and hover: the schema types that declare it */
  'vision.schema.editor.field-of': 'Champ de {{types}}',
  /** Link at the end of an operator's hover documentation in the query editor */
  'vision.schema.editor.operator-reference': 'Référence des opérateurs GROQ',
  /** Under a param's type in its hover, when the params give it no value yet */
  'vision.schema.editor.param-not-set':
    "Aucune valeur dans les paramètres pour l'instant ; attendue d'après l'utilisation de la requête",
  /** Under a param's type in its hover: the type is its value in the params */
  'vision.schema.editor.param-value': 'Sa valeur dans les paramètres',
  /** Completion detail of the fields every document or reference has (`_id`, `_ref`) */
  'vision.schema.editor.system-field': 'Champ système',
  /** Explains the settings that switch Vision's AI features off */
  'vision.settings.ai.description':
    "Ces fonctionnalités rédigent avec Sanity Agent Actions et utilisent les crédits d'IA de votre organisation. Désactivez celles dont vous ne voulez pas ; le choix est enregistré dans ce navigateur.",
  /** Switch in the settings for editing queries with Agent Actions */
  'vision.settings.ai.edit-query': 'Modifier les requêtes',
  /** Description of the switch for editing queries with Agent Actions */
  'vision.settings.ai.edit-query.description':
    'Modifier change la requête selon votre description.',
  /** Switch in the settings that turns every AI feature on or off */
  'vision.settings.ai.enabled': "Utiliser les fonctionnalités d'IA",
  /** Switch in the settings for explaining queries with Agent Actions */
  'vision.settings.ai.explain-query': 'Expliquer les requêtes',
  /** Description of the switch for explaining queries with Agent Actions */
  'vision.settings.ai.explain-query.description':
    'Explique-moi ça dans le panneau Expliquer. Le plan de requête reste disponible.',
  /** Switch in the settings for fixing lint problems with Agent Actions */
  'vision.settings.ai.fix-lint': 'Corriger les problèmes de lint',
  /** Description of the switch for fixing lint problems with Agent Actions */
  'vision.settings.ai.fix-lint.description':
    "Corriger avec l'IA dans le panneau Lint corrige les problèmes trouvés par le linter.",
  /** Switch in the settings for generating mutations with Agent Actions */
  'vision.settings.ai.generate-mutations': 'Générer des mutations',
  /** Description of the switch for generating mutations with Agent Actions */
  'vision.settings.ai.generate-mutations.description':
    "Générer dans le panneau Muter rédige des mutations à partir d'une description.",
  /** Switch in the settings for generating queries with Agent Actions */
  'vision.settings.ai.generate-query': 'Générer des requêtes',
  /** Description of the switch for generating queries with Agent Actions */
  'vision.settings.ai.generate-query.description':
    "Générer rédige la requête à partir d'une description.",
  /** Title of the settings that switch Vision's AI features off */
  'vision.settings.ai.title': "Fonctionnalités d'IA",
  /** Button in the settings dialog that clears the stored state */
  'vision.settings.clear-storage': 'Vider le stockage',
  /** Confirmation button for clearing the storage */
  'vision.settings.clear-storage.confirm': 'Oui, vider le stockage',
  /** Explanation of what clearing the storage does */
  'vision.settings.clear-storage.description':
    'Supprime la bibliothèque de fonctions et les onglets fermés, et réinitialise les onglets ouverts et ces valeurs par défaut dans ce navigateur. Les onglets partagés sont conservés.',
  /** Toast shown after the storage was cleared */
  'vision.settings.clear-storage.success': 'Stockage vidé',
  /** Explanation at the top of the settings dialog */
  'vision.settings.description':
    'Valeurs par défaut des nouveaux onglets. Les onglets ouverts conservent leurs propres options.',
  /** Switch in the settings that reformats a prettified query when the query editor is resized */
  'vision.settings.editor.auto-format-on-resize':
    'Formater automatiquement GROQ au redimensionnement',
  /** Description of the switch that reformats a prettified query when the query editor is resized */
  'vision.settings.editor.auto-format-on-resize.description':
    "Lorsque l'éditeur de requêtes s'élargit ou se rétrécit, une requête mise en forme par Prettify est reformatée selon la nouvelle largeur. Les requêtes que vous avez formatées vous-même restent inchangées.",
  /** Title of the settings section about the query editor */
  'vision.settings.editor.title': 'Éditeur de requêtes',
  /** Explains the settings that pick the snippets of the Export query dialog and their order */
  'vision.settings.export-snippets.description':
    "Les extraits proposés par la boîte de dialogue Exporter la requête, sous forme d'onglets dans cet ordre. Désactivez ceux que vous n'utilisez pas ; le choix est enregistré dans ce navigateur.",
  /** Accessible label of the button that moves an export snippet one tab later */
  'vision.settings.export-snippets.move-down': 'Déplacer {{snippet}} vers le bas',
  /** Accessible label of the button that moves an export snippet one tab earlier */
  'vision.settings.export-snippets.move-up': 'Déplacer {{snippet}} vers le haut',
  /** Button that shows every export snippet again, in the default order */
  'vision.settings.export-snippets.reset': 'Rétablir les valeurs par défaut',
  /** Title of the settings that pick the snippets of the Export query dialog */
  'vision.settings.export-snippets.title': "Extraits d'export",
  /** Explains the setting listing the fields left out of History diffs */
  'vision.settings.history-diff.description':
    "Un chemin de champ par ligne. Un chemin correspond à n'importe quelle profondeur d'un résultat : _rev masque donc la révision de chaque document qu'il contient. Chaque diff peut toujours les afficher.",
  /** Button restoring the default fields left out of History diffs */
  'vision.settings.history-diff.reset': 'Rétablir les valeurs par défaut',
  /** Label of the setting listing the fields left out of History diffs */
  'vision.settings.history-diff.title': "Champs masqués dans les diffs de l'historique",
  /** Switch in the settings that lets the Sync tags row show what each tag stands for */
  'vision.settings.response.resolve-sync-tags': 'Résoudre les sync tags',
  /** Description of the switch that lets the Sync tags row show what each tag stands for */
  'vision.settings.response.resolve-sync-tags.description':
    "Affiche les documents que représente chaque sync tag dans le panneau de réponse : tous les documents, un type, un identifiant ou un slug. Cliquez sur Sync tags pour revenir aux tags d'origine. La recherche des documents envoie quelques requêtes supplémentaires au dataset d'où provient la réponse.",
  /** Title of the settings section about the Response panel */
  'vision.settings.response.title': 'Panneau de réponse',
  /** Switch in the settings that turns the Content Source Map features on */
  'vision.settings.source-map.enabled': 'Fonctionnalités de Content Source Map',
  /** Description of the switch in the settings that turns the Content Source Map features on */
  'vision.settings.source-map.enabled.description':
    "Affiche l'option « Inclure la content source map » et l'onglet Content Source Map. Lorsque cette option est désactivée, les requêtes et les extraits d'export de requête ne demandent jamais de source map.",
  /** Label of the setting picking the `resultSourceMap` value queries send */
  'vision.settings.source-map.format': 'Format de la source map',
  /** Option of the content source map format setting: `resultSourceMap: true` */
  'vision.settings.source-map.format.default': 'Standard (true)',
  /** Description of the setting picking the `resultSourceMap` value queries send */
  'vision.settings.source-map.format.description':
    "La valeur resultSourceMap envoyée chaque fois qu'une requête demande une source map : avec « Inclure la content source map » activé, depuis Récupérer la source map et dans les extraits d'export de requête.",
  /** Option of the content source map format setting: `resultSourceMap: 'withKeyArraySelector'` */
  'vision.settings.source-map.format.with-key-array-selector':
    'Éléments de tableau par _key (withKeyArraySelector)',
  /** Title of the settings section about Content Source Maps */
  'vision.settings.source-map.title': 'Content Source Map',
  /** Title of the settings dialog */
  'vision.settings.title': 'Paramètres',
  /** Empty state of the shared tabs panel */
  'vision.shared.empty':
    "Aucun onglet partagé pour l'instant. Pour en partager un avec tous les utilisateurs de ce dataset, utilisez Partager l'onglet dans le menu Plus d'actions au-dessus de sa requête.",
  /** Shortcut description: close dialogs and menus */
  'vision.shortcuts.close': 'Fermer les boîtes de dialogue et les menus',
  /** Shortcut description: close the query tab that is showing */
  'vision.shortcuts.close-tab': "Fermer l'onglet actuel",
  /** Shortcut that lists the functions matching the name being typed in the query editor */
  'vision.shortcuts.complete': 'Compléter un nom de fonction',
  /** Shortcut description: copy the query, or the params while they have focus */
  'vision.shortcuts.copy-query': "Copier la requête, ou les paramètres lorsqu'ils ont le focus",
  /** Shortcut that turns the selected projection, or the one around the cursor, into a custom function */
  'vision.shortcuts.extract-function':
    'Extraire la projection au niveau du curseur dans une fonction',
  /** Shortcut description: run the query */
  'vision.shortcuts.fetch': 'Exécuter la requête',
  /**
   * Note under the editor shortcuts in the keyboard shortcuts dialog. Tab indents inside the code
   * editors, so the keyboard needs another way out of them
   */
  'vision.shortcuts.leave-editor':
    'La touche Tab indente dans un éditeur. Pour en sortir au clavier, appuyez sur Échap, puis sur Tab ou Maj+Tab dans les deux secondes.',
  /** Shortcut description: open a new query tab */
  'vision.shortcuts.new-tab': 'Ouvrir un nouvel onglet',
  /** Shortcut description: move the cursor to the next lint finding in the query editor */
  'vision.shortcuts.next-finding': 'Aller au résultat de lint suivant',
  /** Shortcut description: show the query tab after the current one, the first after the last */
  'vision.shortcuts.next-tab': 'Aller à l’onglet suivant',
  /** Shortcut description: reformat the query, or the params JSON while it has focus */
  'vision.shortcuts.prettify':
    'Formater la requête, ou le JSON des paramètres lorsqu’il a le focus',
  /** Shortcut description: show the query tab before the current one, the last before the first */
  'vision.shortcuts.previous-tab': 'Aller à l’onglet précédent',
  /**
   * Note under the tab shortcuts in the keyboard shortcuts dialog. Browsers keep VS Code's keys
   * for their own tabs, except in an app window, which has none; `keys` lists them, eg "⌘+N, ⌘+W"
   */
  'vision.shortcuts.tabs-app-window':
    'Les raccourcis de VS Code pour les onglets fonctionnent aussi dans une fenêtre d’application installée : {{keys}}',
  /** Title of the keyboard shortcuts dialog */
  'vision.shortcuts.title': 'Raccourcis clavier',
  /** Sidebar item and drawer title for the tabs closed in the last 30 days, which can be reopened */
  'vision.sidebar.closed-tabs': 'Restaurer les onglets',
  /** Sidebar toggle: show icons only */
  'vision.sidebar.collapse': 'Réduire la barre latérale',
  /** Sidebar toggle: show labels next to the icons */
  'vision.sidebar.expand': 'Développer la barre latérale',
  /** Accessible label for the sidebar navigation */
  'vision.sidebar.label': 'Barre latérale de Vision',
  /** Sidebar item opening the settings dialog */
  'vision.sidebar.settings': 'Paramètres',
  /** Sidebar item and drawer title for shared tabs, the tabs stored as shared queries */
  'vision.sidebar.shared-queries': 'Onglets partagés',
  /** Sidebar item opening the keyboard shortcuts dialog */
  'vision.sidebar.shortcuts': 'Raccourcis clavier',
  /** Accessible name of the read-only editor showing the content source map as JSON */
  'vision.source-map.editor': 'Content source map, JSON',
  /** Empty state of the content source map panel */
  'vision.source-map.empty': 'Cette réponse n’a pas de content source map.',
  /** Empty state of the content source map panel after "Fetch source map" came back without one */
  'vision.source-map.empty-after-fetch': 'La requête n’a renvoyé aucune content source map.',
  /** Button in the content source map panel that runs the query once with a source map */
  'vision.source-map.fetch': 'Récupérer la source map',
  /** Explains the "Fetch source map" button */
  'vision.source-map.fetch.description':
    'Exécute la requête une fois avec une source map, uniquement pour cet onglet. Le résultat et vos options restent inchangés.',
  /** Shown when "Fetch source map" failed; `message` is the error */
  'vision.source-map.fetch.error': 'Impossible de récupérer la source map : {{message}}',
  /** Explains the "Include content source map" option, next to the button that shows it */
  'vision.source-map.include-hint':
    'Pour obtenir une source map à chaque exécution, activez « Inclure la content source map » dans Options. Les extraits de requête exportés en demanderont alors une aussi.',
  /** Beside the content source map's view menu, when the map came from "Fetch source map" */
  'vision.source-map.one-off': 'Récupérée une seule fois, jusqu’à la prochaine exécution',
  /** Button in the content source map panel that opens Options on "Include content source map" */
  'vision.source-map.show-option': "Afficher l'option",
  /** Accessible label of the divider between the result and the response details panel */
  'vision.split.bottom-panel':
    'Redimensionner le panneau des détails de la réponse : faites glisser ou utilisez les touches fléchées ; Début et Fin vont aux limites, Entrée réinitialise',
  /** Accessible label of the divider between the query editor and the params */
  'vision.split.query-params':
    'Redimensionner la requête et les paramètres : faites glisser ou utilisez les touches fléchées ; Début et Fin vont aux limites, Entrée réinitialise',
  /** Accessible label of the divider between the query editor and the request details panel */
  'vision.split.request-bottom-panel':
    'Redimensionner le panneau des détails de la requête : faites glisser ou utilisez les touches fléchées ; Début et Fin vont aux limites, Entrée réinitialise',
  /** Accessible label of the divider between the request and response panes */
  'vision.split.request-response':
    'Redimensionner les volets de la requête et de la réponse : faites glisser ou utilisez les touches fléchées ; Début et Fin vont aux limites, Entrée réinitialise',
  /** Toast shown when the tab being shared is the same query as one already shared */
  'vision.tabs.already-shared': 'Cet onglet est déjà partagé',
  /** Accessible label for the button closing a query tab */
  'vision.tabs.close-tab': "Fermer l'onglet",
  /** Accessible label for the list of query tabs */
  'vision.tabs.label': 'Onglets de requête',
  /** Accessible label for the button opening a new query tab */
  'vision.tabs.new-tab': 'Nouvel onglet',
  /**
   * Menu item sharing a tab with everyone using the dataset, or sharing a shared tab again after
   * it changed, and the title of the dialog confirming a first share
   */
  'vision.tabs.share': "Partager l'onglet",
  /** Toast shown when sharing a tab failed */
  'vision.tabs.share-failed': "Impossible de partager l'onglet",
  /** Toast shown when a tab was shared */
  'vision.tabs.share-success': 'Onglet partagé',
  /** Toast shown when a shared tab was shared again, replacing what was shared */
  'vision.tabs.share-update-success': 'Onglet partagé mis à jour',
  /** Accessible label of the icon marking a tab the user shared */
  'vision.tabs.shared': 'Onglet partagé',
  /** Toast shown when edits to a shared tab could not be saved, so they are undone */
  'vision.tabs.sync-failed': "Impossible d'enregistrer vos modifications de l'onglet partagé",
  /** Placeholder of the input renaming a tab */
  'vision.tabs.title-placeholder': "Titre de l'onglet",
  /** Menu item that stops sharing a tab: the tab stays open, only for the user who shared it */
  'vision.tabs.unshare': "Arrêter de partager l'onglet",
  /** Toast shown when unsharing a tab failed */
  'vision.tabs.unshare-failed': "Impossible d'arrêter le partage de l'onglet",
  /** Toast shown when a tab was unshared */
  'vision.tabs.unshare-success': "Partage de l'onglet arrêté",
  /** Title of a tab whose query is still empty */
  'vision.tabs.untitled': 'Requête sans titre',
  /** Title the browser shows for the WebMCP tool that lints a query */
  'vision.webmcp.check-query': 'Vérifier une requête GROQ dans Vision',
  /** Title the browser shows for the WebMCP tool that describes the workspace schema */
  'vision.webmcp.describe-schema': 'Décrire le schéma dans Vision',
  /** Title the browser shows for the WebMCP tool that returns a query plan */
  'vision.webmcp.explain-query': 'Expliquer une requête GROQ dans Vision',
  /** Title the browser shows for the WebMCP tool that reads the active Vision tab */
  'vision.webmcp.get-state': "Lire l'onglet Vision ouvert",
  /** Title the browser shows for the WebMCP tool that opens a query in a new tab */
  'vision.webmcp.open-query': 'Ouvrir une requête GROQ dans Vision',
  /** Title the browser shows for the WebMCP tool that runs mutations as a dry run */
  'vision.webmcp.preview-mutations': 'Prévisualiser les mutations dans Vision',
  /** Title the browser shows for the WebMCP tool that runs a query */
  'vision.webmcp.run-query': 'Exécuter une requête GROQ dans Vision',
})
