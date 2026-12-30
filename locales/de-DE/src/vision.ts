import {removeUndefinedLocaleResources} from 'sanity'

export default removeUndefinedLocaleResources({
  /** Label for action "Copy to clipboard", tied to the "Query URL" field. Also used for accessibility purposes on button */
  'action.copy-url-to-clipboard': 'In die Zwischenablage kopieren',
  /**
   * Label for deleting a query
   * @deprecated no longer in use
   */
  'action.delete': 'Löschen',
  /**
   * Label for editing a query's title
   * @deprecated no longer in use
   */
  'action.edit-title': 'Titel bearbeiten',
  /**
   * Label for stopping an ongoing listen operation
   * @deprecated no longer in use
   */
  'action.listen-cancel': 'Stopp',
  /**
   * Label for setting up a listener
   * @deprecated no longer in use
   */
  'action.listen-execute': 'Zuhören',
  /**
   * Label for query loading table
   * @deprecated no longer in use
   */
  'action.load-queries': 'Abfragen laden',
  /**
   * Label for loading a query
   * @deprecated no longer in use
   */
  'action.load-query': 'Abfrage laden',
  /** Label for cancelling an ongoing query */
  'action.query-cancel': 'Abbrechen',
  /** Label for executing the query, eg doing a fetch */
  'action.query-execute': 'Abfragen',
  /**
   * Label for saving a query
   * @deprecated no longer in use
   */
  'action.save-personal-copy': 'Persönliche Kopie speichern',
  /**
   * Label for saving a personal query
   * @deprecated no longer in use
   */
  'action.save-personal-query': 'Als persönlich speichern',
  /**
   * Label for saving a query
   * @deprecated no longer in use
   */
  'action.save-query': 'Abfrage speichern',
  /**
   * Label for saving a shared query
   * @deprecated no longer in use
   */
  'action.save-shared-query': 'Als geteilt speichern',
  /**
   * Label for unsharing a query
   * @deprecated no longer in use
   */
  'action.unshare': 'Freigabe aufheben',
  /**
   * Label for updating a query
   * @deprecated no longer in use
   */
  'action.update': 'Aktualisieren',

  /**
   * Label for actions user can take
   * @deprecated no longer in use
   */
  'label.actions': 'Aktionen',
  /**
   * Label for all saved queries
   * @deprecated no longer in use
   */
  'label.all': 'Alle',
  /**
   * Label for saved queries that have been edited
   * @deprecated no longer in use
   */
  'label.edited': 'Bearbeitet',
  /**
   * Some features has a "New" label indicating that the feature was recently introduced.
   * This defines what the text of that label is. Keep it short and sweet.
   * @deprecated no longer in use
   */
  'label.new': 'Neu',
  /**
   * Label for query type "personal"
   * @deprecated no longer in use
   */
  'label.personal': 'Persönlich',
  /**
   * Label for savedAt date
   * @deprecated no longer in use
   */
  'label.saved-at': 'Gespeichert am',
  /**
   * Saved queries
   * @deprecated no longer in use
   */
  'label.saved-queries': 'Gespeicherte Abfragen',
  /** Search queries */
  'label.search-queries': 'Abfragen suchen',
  /** Share query */
  'label.share': 'Teilen',
  /**
   * Label for query type "shared"
   * @deprecated no longer in use
   */
  'label.shared': 'Geteilt',
  /**
   * Label for saved query type "team"
   * @deprecated no longer in use
   */
  'label.team': 'Team',
  /** Label for untitled query fallback */
  'label.untitled-query': 'Ohne Titel',

  /** Error message for when the "Params" input are not a valid json */
  'params.error.params-invalid-json': 'Parameter sind kein gültiges JSON',
  /** Label for "Params" (parameters) editor/input */
  'params.label': 'Parameter',

  /** Label for 'Column' indicator when there is an error within the query */
  'query.error.column': 'Spalte',
  /** Label for 'Line' indicator when there is an error within the query */
  'query.error.line': 'Zeile',
  /** Extra explanation when a 400 is returned for a release perspective on an old API version */
  'query.error.unsupported-release-perspective':
    'Diese API-Version unterstützt keine komplexen Perspektiven. Verwenden Sie {{apiVersion}} oder höher.',
  /** Extra explanation when a 400 is returned for a variant on an incompatible API version */
  'query.error.unsupported-variant':
    'Diese API-Version unterstützt keine Inhaltsvarianten. Verwenden Sie {{apiVersion}} oder höher.',
  /** Label for "Query" editor/input */
  'query.label': 'Abfrage',
  /** Label for the "Query URL" field, shown after executing a query, and allows for copying */
  'query.url': 'Abfrage-URL',

  /** Label for "End to End time" information of the fetched query */
  'result.end-to-end-time-label': 'Ende-zu-Ende-Zeit',
  /** Label for "Execution time" information of the fetched query */
  'result.execution-time-label': 'Ausführungszeit',
  /** Label for "Result" explorer/view */
  'result.label': 'Ergebnis',
  /** Tooltip text shown when the query result is not encodable as CSV */
  'result.save-result-as-csv.not-csv-encodable': 'Das Ergebnis kann nicht als CSV codiert werden',
  /**
   * Label for "Save result as" result action
   * @deprecated no longer in use
   */
  'result.save-result-as-format': 'Ergebnis speichern als <SaveResultButtons/>',
  /**
   * "Not applicable" message for when there is no Execution time or End to End time information
   * available for the query (eg when the query has not been executed, or errored)
   */
  'result.timing-not-applicable': 'nicht zutreffend',

  /**
   * Query already saved error label
   * @deprecated no longer in use
   */
  'save-query.already-saved': 'Abfrage bereits gespeichert',
  /** Save error label */
  'save-query.error': 'Fehler beim Speichern der Abfrage',
  /**
   * Save personal copy success label
   * @deprecated no longer in use
   */
  'save-query.personal-copy-success': 'Persönliche Kopie gespeichert',
  /** Warning displayed before sharing a query */
  'save-query.share-warning':
    'Geteilte Abfragen werden als Dokumente in Ihrem dataset gespeichert und werden auf Ihr Dokumentenkontingent angerechnet.',
  /**
   * Save shared query success label
   * @deprecated no longer in use
   */
  'save-query.shared-success': 'Geteilte Abfrage gespeichert',
  /**
   * Save success label
   * @deprecated no longer in use
   */
  'save-query.success': 'Abfrage gespeichert',
  /**
   * Save unshared query success label
   * @deprecated no longer in use
   */
  'save-query.unshared-success': 'Abfrage in persönlich verschoben',

  /** Label for the "API version" dropdown in settings */
  'settings.api-version-label': 'API-Version',
  /** Tooltip shown when the API version selector is locked because a variant is selected */
  'settings.api-version-locked-for-variant':
    'Wenn eine Variante ausgewählt ist, muss die API-Version vX sein.',
  /**
   * Label for the "Custom API version" input in settings, shown when "other" is chosen as API version
   * @deprecated no longer in use
   */
  'settings.custom-api-version-label': 'Benutzerdefinierte API-Version',
  /** Label for the "Dataset" dropdown in vision settings */
  'settings.dataset-label': 'Dataset',
  /** Error label for when the API version in 'Custom API version' input is invalid */
  'settings.error.invalid-api-version': 'Ungültige API-Version',
  /**
   * Label for the "other" versions within the "API version" dropdown
   * @deprecated no longer in use
   */
  'settings.other-api-version-label': 'Andere',
  /**
   * Label for the "Perspective" dropdown in vision settings
   * @see {@link https://www.sanity.io/docs/perspectives}
   */
  'settings.perspective-label': 'Perspektive',
  /**
   * Notification about previewDrafts to drafts rename
   * @deprecated no longer in use
   */
  'settings.perspective.preview-drafts-renamed-to-drafts.description':
    'Die "<code>previewDrafts</code>" Perspektive wurde in "<code>drafts</code>" umbenannt und ist nun veraltet. Diese Änderung ist wirksam für alle Versionen mit Perspektivenunterstützung (>= v2021-03-25).',
  /**
   * Call to action to read the docs related to "Perspectives"
   * @deprecated no longer in use
   */
  'settings.perspectives.action.docs-link': 'Dokumentation lesen',
  /** Option for selecting default perspective */
  'settings.perspectives.default': 'Keine Perspektive (API-Standard)',
  /**
   * Description for popover that explains what "Perspectives" are
   * @deprecated no longer in use
   */
  'settings.perspectives.description':
    'Perspektiven ermöglichen es Ihrer Abfrage, gegen verschiedene "Ansichten" des Inhalts in Ihrem Dataset zu laufen',
  /**
   * Description for upcoming default perspective change
   * @deprecated no longer in use
   */
  'settings.perspectives.new-default.description':
    'Die Standardperspektive wird in einer kommenden API-Version von "<code>raw</code>" zu "<code>published</code>" wechseln. Bitte konsultieren Sie die Dokumentation für weitere Details.',
  /**
   * Label for the pinned release perspective
   * @deprecated no longer in use
   */
  'settings.perspectives.pinned-release-label': 'Angepinntes Release',
  /** Label for the scheduled drafts perspective */
  'settings.perspectives.scheduled-drafts': 'Geplante Entwürfe',
  /**
   * Title for popover that explains what "Perspectives" are
   * @deprecated no longer in use
   */
  'settings.perspectives.title': 'Perspektiven',

  /** Tooltip and accessible label of the `…` buttons that open a menu of more actions */
  'vision.actions.more': 'Weitere Aktionen',
  /** Tooltip line of every control that calls Sanity Agent Actions, which bills AI credits */
  'vision.agent-actions.credits': 'Verbraucht pro Anfrage einen KI-Credit',
  /** Under an Agent Actions control: the organization's AI credits balance this month */
  'vision.ai-credits.balance': 'Noch {{balance}} von {{quota}} KI-Credits in diesem Monat.',
  /** Under an Agent Actions control: the credits used beyond the plan's monthly quota */
  'vision.ai-credits.deficit':
    '{{used}} KI-Credits in diesem Monat verbraucht, {{deficit}} mehr als die enthaltenen {{quota}}.',
  /** Body of the out-of-credits card, with the credits used and the plan's monthly quota */
  'vision.ai-credits.limit.description':
    'Ihre Organisation hat in diesem Monat {{used}} ihrer {{quota}} KI-Credits verbraucht. Daher sind Sanity Agent Actions bis zum nächsten Monat oder bis zur Erhöhung des Ausgabenlimits pausiert.',
  /** Body of the out-of-credits card when the usage and the quota are unknown */
  'vision.ai-credits.limit.description-unknown':
    'Ihre Organisation hat ihr Ausgabenlimit für KI-Credits erreicht. Daher sind Sanity Agent Actions bis zum nächsten Monat oder bis zur Erhöhung des Limits pausiert.',
  /** Body of the out-of-credits card where a bigger plan comes with more credits */
  'vision.ai-credits.limit.description-upgrade':
    'Ihre Organisation hat in diesem Monat {{used}} der {{quota}} in ihrem Tarif enthaltenen KI-Credits verbraucht. Daher sind Sanity Agent Actions bis zum nächsten Monat oder bis zum Upgrade des Tarifs pausiert.',
  /** Body of the out-of-credits card where a bigger plan comes with more credits, when the usage and the quota are unknown */
  'vision.ai-credits.limit.description-upgrade-unknown':
    'Ihre Organisation hat in diesem Monat alle in ihrem Tarif enthaltenen KI-Credits verbraucht. Daher sind Sanity Agent Actions bis zum nächsten Monat oder bis zum Upgrade des Tarifs pausiert.',
  /** Link in the out-of-credits card to the documentation of AI credits */
  'vision.ai-credits.limit.learn-more': 'So funktionieren KI-Credits',
  /** Button in the out-of-credits card leading to the organization's spending limits in Manage */
  'vision.ai-credits.limit.manage': 'KI-Credits verwalten',
  /** Title of the card shown where the organization is out of AI credits */
  'vision.ai-credits.limit.title': 'Keine KI-Credits mehr',
  /** Button in the out-of-credits card opening the upsell dialog for a plan with more AI credits */
  'vision.ai-credits.limit.upgrade': 'Tarif upgraden',
  /** Link after the AI credits note, to the organization's AI usage in Manage */
  'vision.ai-credits.usage': 'KI-Nutzung',
  /** Under an Agent Actions control: the credits used, on a plan without a quota */
  'vision.ai-credits.used': '{{used}} KI-Credits in diesem Monat verbraucht.',
  /** Button in the request column's action bar naming the API version requests go out with */
  'vision.api-version.button': 'API {{version}}',
  /** The API version button while queries go through the API CDN */
  'vision.api-version.button-cdn': 'API CDN {{version}}',
  /** The API version button while the "Other" API version input holds an unfinished version */
  'vision.api-version.button-invalid': 'Unvollständige API-Version',
  /** Tooltip of the API version button */
  'vision.api-version.tooltip':
    'Abfragen werden mit API-Version {{version}} ausgeführt. Auswählen, um sie in den Optionen zu ändern.',
  /** Tooltip of the API version button while queries go through the API CDN */
  'vision.api-version.tooltip-cdn':
    'Abfragen werden über das API CDN mit API-Version {{version}} ausgeführt. Auswählen, um sie in den Optionen zu ändern.',
  /**
   * Tooltip of the API version button while the API CDN is asked for but the perspective, as the
   * perspective select names it, keeps queries on the API
   */
  'vision.api-version.tooltip-cdn-blocked':
    'Abfragen werden mit API-Version {{version}} über die API ausgeführt, nicht über das API CDN: Es unterstützt die Perspektive {{perspective}} nicht. Auswählen, um sie in den Optionen zu ändern.',
  /** Tooltip of the API version button while the "Other" input holds an unfinished version */
  'vision.api-version.tooltip-invalid':
    'Die API-Version in den Optionen ist unvollständig, daher kann nichts abgerufen werden, bis sie vollständig ist.',
  /** Tooltip of the API version button while a selected variant forces the variants API version */
  'vision.api-version.tooltip-locked':
    'Abfragen werden mit API-Version {{version}} ausgeführt, die von der ausgewählten Variante benötigt wird.',
  /**
   * Tooltip of the API version button while the API version is too old for the tab's perspective,
   * which is left off the queries; the perspective is named as the perspective select names it
   */
  'vision.api-version.tooltip-perspective-not-sent':
    'Abfragen werden mit API-Version {{version}} ohne die Perspektive {{perspective}} ausgeführt, da diese Version sie nicht unterstützt. Auswählen, um den Grund in den Optionen zu sehen.',
  /** When a tab in the Restore tabs drawer was closed; `date` is the date and time */
  'vision.closed-tabs.closed-at': 'Geschlossen {{date}}',
  /** Menu item deleting a tab from the Restore tabs drawer for good */
  'vision.closed-tabs.delete': 'Endgültig löschen',
  /** Empty state of the Restore tabs drawer */
  'vision.closed-tabs.empty':
    'Keine geschlossenen Tabs. Von Ihnen geschlossene Tabs werden hier 30 Tage lang aufbewahrt.',
  /** Menu item reopening a tab from the Restore tabs drawer */
  'vision.closed-tabs.restore': 'Tab wiederherstellen',
  /** Copy button of a pane header, for a moment after it copied */
  'vision.copied': 'Kopiert',
  /** Label of the document after the change in the Delta panel */
  'vision.delta.after': 'Nachher',
  /** Label of the document before the change in the Delta panel */
  'vision.delta.before': 'Vorher',
  /** What the Delta panel does */
  'vision.delta.description':
    'Führt die Abfrage im Delta-Modus aus, so wie GROQ-basierte Webhooks, Listener und Sanity Functions es tun: before() und after() sind ein Dokument vor und nach einer Änderung, @ ist das Dokument danach, und delta::changedAny() vergleicht beide. Die Ausführung erfolgt im Browser mit groq-js. Eine leere Seite bedeutet kein Dokument: Die Änderung erstellt oder löscht es.',
  /** Label of the document ID field in the Delta panel */
  'vision.delta.document-id': 'Dokument-ID',
  /** Shown when there is a query but no documents to compare */
  'vision.delta.empty':
    'Laden Sie den Verlauf eines Dokuments oder schreiben Sie die Dokumente in Vorher und Nachher.',
  /** Shown when the query fails in delta mode */
  'vision.delta.failed': 'Die Abfrage konnte nicht im Delta-Modus ausgeführt werden: {{message}}',
  /** Shown when the After document is not valid JSON */
  'vision.delta.invalid-after': 'Nachher ist kein gültiges JSON: {{message}}',
  /** Shown when the Before document is not valid JSON */
  'vision.delta.invalid-before': 'Vorher ist kein gültiges JSON: {{message}}',
  /** Button loading the document's revisions from the History API */
  'vision.delta.load': 'Verlauf laden',
  /** Shown when the history could not be loaded */
  'vision.delta.load-failed': 'Der Verlauf konnte nicht geladen werden: {{message}}',
  /** A delta filter that is true for the change */
  'vision.delta.matches':
    'Trifft zu: Ein Webhook oder eine Funktion mit diesem Filter wird für diese Änderung ausgeführt.',
  /** A delta filter that is false for the change */
  'vision.delta.no-match':
    'Trifft nicht zu: Ein Webhook oder eine Funktion mit diesem Filter wird für diese Änderung nicht ausgeführt.',
  /** Shown while the query or its params cannot be sent */
  'vision.delta.no-request':
    'Korrigieren Sie die Abfrage und ihre Parameter, um sie im Delta-Modus auszuführen.',
  /** Heading of the delta result */
  'vision.delta.result': 'Ergebnis',
  /** The After choice for a change that deletes the document */
  'vision.delta.revision.none-after': 'Nichts: Die Änderung löscht das Dokument',
  /** The Before choice for a change that creates the document */
  'vision.delta.revision.none-before': 'Nichts: Die Änderung erstellt das Dokument',
  /** A revision in the Before and After lists */
  'vision.delta.revision.option': '{{time}} · {{revision}}',
  /** Accessible label for the button that closes the sidebar drawer */
  'vision.drawer.close': 'Bereich schließen',
  /** Button under the query editor that opens the bar changing the query as described */
  'vision.edit.button': 'Bearbeiten',
  /** Explanation under the edit query field */
  'vision.edit.description':
    'Sanity Agent Actions ändern die GROQ-Abfrage nach Ihrer Beschreibung, mit den Dokumenttypen, und der Content Lake prüft jeden Versuch; jeder Versuch verbraucht einen KI-Credit. Die Abfrage dieses Tabs wird ersetzt und ausgeführt; mit „Rückgängig“ im Editor erhalten Sie die vorherige Abfrage zurück.',
  /** Shown when the query could not be changed, above the reason */
  'vision.edit.failed': 'Die Abfrage konnte nicht geändert werden',
  /** Accessible label of the description field in the edit query bar */
  'vision.edit.label': 'Wie soll die Abfrage geändert werden?',
  /** Placeholder of the description field in the edit query bar */
  'vision.edit.placeholder':
    'Auch den Namen des Autors abrufen und nur veröffentlichte Beiträge anzeigen',
  /** Shown while the first attempt at the changed query is written */
  'vision.edit.progress': 'Abfrage wird geändert…',
  /** Button changing the query */
  'vision.edit.submit': 'Bearbeiten',
  /** The Copy button in the corner of the query and params editors, for a few seconds after a copy */
  'vision.editor.copied': 'Kopiert',
  /** Button in the corner of the query and params editors that reformats their text */
  'vision.editor.format': 'Formatieren',
  /** Explanation at the top of the Explain panel */
  'vision.explain.description':
    'Der Abfrageplan beschreibt, wie der Content Lake die Abfrage ausführt: was er liest, beim Lesen filtert und sortiert und was für spätere Schritte übrig bleibt. Mit „Erkläre mir das“ beschreibt Sanity Agent Actions die Abfrage in einfachen Worten, sagt, ob sie gut läuft, und schlägt Verbesserungen vor. Das verbraucht einen KI-Credit.',
  /** Explanation at the top of the Explain panel when the AI explanation is switched off */
  'vision.explain.description-plan':
    'Der Abfrageplan beschreibt, wie der Content Lake die Abfrage ausführt: was er liest, beim Lesen filtert und sortiert und was für spätere Schritte übrig bleibt.',
  /** Toggle under the explanation showing how the query plan runs the query, step by step */
  'vision.explain.details': 'Ablauf im Detail',
  /** Shown in the Explain panel while the query is empty */
  'vision.explain.empty': 'Schreibe eine Abfrage, um sie zu erklären.',
  /** Button in the Explain panel asking Agent Actions to explain the query and its plan */
  'vision.explain.explain': 'Erkläre mir das',
  /** Shown when the explanation could not be written */
  'vision.explain.failed': 'Die Abfrage konnte nicht erklärt werden: {{message}}',
  /** Button under the explanation's suggestions that has Agent Actions make them to the query */
  'vision.explain.improve': 'Abfrage verbessern',
  /** Explanation under the Improve query button */
  'vision.explain.improve.description':
    'Sanity Agent Actions nehmen diese Änderungen an der GROQ-Abfrage vor, unter Berücksichtigung der Dokumenttypen, und der Content Lake prüft jeden Versuch; jeder Versuch verbraucht einen KI-Credit. Die Abfrage dieses Tabs wird ersetzt und ausgeführt; mit „Rückgängig“ im Editor erhältst du die vorherige Abfrage zurück.',
  /** Shown when the query could not be improved, above the reason */
  'vision.explain.improve.failed': 'Die Abfrage konnte nicht verbessert werden',
  /** Shown while the first attempt at the improved query is written */
  'vision.explain.improve.progress': 'Abfrage wird verbessert…',
  /** A count the index computes without reading the documents */
  'vision.explain.insight.aggregate': 'Im Index gezählt, ohne die Dokumente zu lesen.',
  /** A subquery the plan runs once for all documents */
  'vision.explain.insight.batched-subquery':
    'Die Unterabfrage wird einmal für alle Dokumente in einem gebündelten Abruf ausgeführt, nicht einmal pro Dokument.',
  /** Part of the filter runs in memory; the expression follows */
  'vision.explain.insight.filter-in-memory':
    'Ein Teil des Filters läuft nach dem Lesen im Arbeitsspeicher: Jedes Dokument, das der Index durchlässt, wird zuerst gelesen, was bei großen Datasets langsam wird. Joins (->) und Funktionen in einem Filter können den Index nicht nutzen.',
  /** The in-memory filter when the verdict is that the query cannot be faster */
  'vision.explain.insight.filter-in-memory.cannot-improve':
    'Ein Teil des Filters läuft im Arbeitsspeicher, nachdem die Dokumente gelesen wurden. Das ist der Aufwand, den diese Daten erfordern, und es gibt keinen schnelleren Weg.',
  /** The index sorts and limits while reading */
  'vision.explain.insight.index-sort-limit':
    'Der Index sortiert und begrenzt die Dokumente beim Lesen.',
  /** The plan slices in memory */
  'vision.explain.insight.slice-in-memory':
    'Der Ausschnitt (Slice) wird nach dem Lesen im Arbeitsspeicher gebildet, nicht als Limit beim Lesen.',
  /** The in-memory slice when the verdict is that the query cannot be faster */
  'vision.explain.insight.slice-in-memory.cannot-improve':
    'Der Ausschnitt (Slice) wird nach dem Lesen im Arbeitsspeicher gebildet. Das ist der Aufwand, den diese Daten erfordern, und es gibt keinen schnelleren Weg.',
  /** The plan sorts in memory */
  'vision.explain.insight.sort-in-memory':
    'Das Sortieren erfolgt im Arbeitsspeicher, nachdem jeder Treffer gelesen wurde. Sortiere nach Attributen, nach denen der Index sortieren kann.',
  /** The in-memory sort when the verdict is that the query cannot be faster */
  'vision.explain.insight.sort-in-memory.cannot-improve':
    'Das Sortieren erfolgt im Arbeitsspeicher, nachdem jeder Treffer gelesen wurde. Das ist der Aufwand, den diese Daten erfordern, und es gibt keinen schnelleren Weg.',
  /** Link under the plan insights to the guide on fast queries */
  'vision.explain.insights.guide': 'Hochperformantes GROQ',
  /** Heading of the plan insights in the Explain panel */
  'vision.explain.insights.title': 'Was auffällt',
  /** Shown in the Explain panel while there is a query but an option, the API version, is unfinished */
  'vision.explain.invalid-options':
    'Korrigiere die API-Version unter „Options“, um die Abfrage zu erklären.',
  /** Shown in the Explain panel while there is a query but the params are not valid */
  'vision.explain.invalid-params': 'Behebe die Fehler unter „Params“, um die Abfrage zu erklären.',
  /** Button in the Explain panel fetching the query plan */
  'vision.explain.plan': 'Abfrageplan anzeigen',
  /** Shown when the query plan could not be fetched */
  'vision.explain.plan-failed': 'Der Abfrageplan konnte nicht abgerufen werden: {{message}}',
  /** Heading of the query plan in the Explain panel */
  'vision.explain.plan-title': 'Abfrageplan',
  /** Heading of the explanation's list of changes that would make the query faster */
  'vision.explain.suggestions.title': 'So kannst du deine Abfrage verbessern',
  /** Verdict of an explanation: the query does slow work, but there is no faster way to get its data */
  'vision.explain.verdict.cannot-improve':
    'Diese Abfrage ist aufwendig, aber es gibt eigentlich keinen schnelleren Weg, diese Daten abzurufen',
  /** Verdict of an explanation: a change to the query would make it faster */
  'vision.explain.verdict.improvable': 'Diese Abfrage kann schneller sein',
  /** Verdict of an explanation: the query runs well as it is */
  'vision.explain.verdict.performant': 'Das ist eine gute, schnelle Abfrage',
  /** Toast shown after a code snippet was copied */
  'vision.export-query.copied': 'Snippet in die Zwischenablage kopiert',
  /** Label for the button that copies a code snippet */
  'vision.export-query.copy': 'Snippet kopieren',
  /** Label for the button that copies every file of a code snippet, each under a comment with its path */
  'vision.export-query.copy-all': 'Alle Dateien kopieren',
  /** Accessible label and tooltip of the icon button in a file's header that copies that file */
  'vision.export-query.copy-file': 'Datei kopieren',
  /** Explanation at the top of the export query dialog */
  'vision.export-query.description':
    'Führe diese Abfrage mit einem dieser Snippets außerhalb des Studios aus.',
  /** Note under the curl snippet when the query is sent as a request body rather than in the URL */
  'vision.export-query.post-body-note':
    'Die Abfrage und die Parameter umfassen als Suchparameter {{size}} Zeichen; ab {{limit}} sendet @sanity/client sie als JSON-Body statt in der URL, daher macht das Snippet dasselbe.',
  /** Title of the dialog that exports the query as code snippets */
  'vision.export-query.title': 'Abfrage exportieren',
  /** Note under a snippet that reads an API token, because its perspective includes drafts or releases */
  'vision.export-query.token-env-note':
    'Die {{perspective}}-perspective liefert Entwürfe oder Release-Versionen, die nur eine authentifizierte Anfrage lesen kann. Setze SANITY_API_TOKEN auf ein Token mit Lesezugriff, ausschließlich auf dem Server.',
  /** Toast shown after the generated code was copied */
  'vision.export-types.copied': 'Code in die Zwischenablage kopiert',
  /** Label for the button that copies the generated code */
  'vision.export-types.copy': 'Code kopieren',
  /** Shown in the types dialog when there is neither a schema evaluation nor a result */
  'vision.export-types.empty':
    'Führe zuerst die Abfrage aus, damit ein Ergebnis vorliegt, aus dem Typen abgeleitet werden können.',
  /** Why the workspace schema could not be used for the types; shown under the result fallback note */
  'vision.export-types.schema-unavailable':
    'Das Workspace-Schema konnte für diese Abfrage nicht verwendet werden: {{message}}',
  /** Note shown when the types were derived from the fetched result instead of the schema */
  'vision.export-types.source.result':
    'Aus dem abgerufenen Ergebnis abgeleitet, da die Abfrage nicht gegen das Workspace-Schema ausgewertet werden konnte.',
  /** Note shown when the types were derived from the workspace schema */
  'vision.export-types.source.schema':
    'Aus dem Workspace-Schema abgeleitet, genau wie es sanity typegen tut.',
  /** Shown when the schema cannot be evaluated and the shown result belongs to an older query */
  'vision.export-types.stale-result':
    'Das angezeigte Ergebnis wurde für eine andere Abfrage oder andere Parameter abgerufen. Führe zuerst die aktuelle Abfrage aus, damit ein Ergebnis vorliegt, aus dem Typen abgeleitet werden können.',
  /** Title of the dialog exporting TypeScript types for the result */
  'vision.export-types.title-typescript': 'TypeScript exportieren',
  /** Title of the dialog exporting a Zod schema for the result */
  'vision.export-types.title-zod': 'Zod exportieren',
  /** Button of a library function the query does not declare, which declares it at the top */
  'vision.functions.add': 'Zur Abfrage hinzufügen',
  /** Shown on a library function the query declares the same way */
  'vision.functions.declared': 'In dieser Abfrage',
  /** Lint action on a call of a library function the query does not declare */
  'vision.functions.editor.add-from-library': 'Deklarieren',
  /** Note in a function's hover documentation: the API version it needs */
  'vision.functions.editor.api-version': 'Benötigt API-Version {{version}} oder neuer',
  /** Detail of a completion for a custom function the query declares */
  'vision.functions.editor.completion-declared': 'in dieser Abfrage',
  /** Detail of a completion for a library function, which declares it too */
  'vision.functions.editor.completion-library': 'aus Ihrer Bibliothek',
  /** Note in the hover documentation of a custom function the query declares */
  'vision.functions.editor.declared-on':
    'Benutzerdefinierte Funktion, deklariert in Zeile {{line}}',
  /** Note in the hover documentation of the functions that only work in delta mode */
  'vision.functions.editor.delta-only':
    'Funktioniert nur im Delta-Modus, in dem Webhooks und Sanity Functions ihre Filter ausführen',
  /** Button over a selected projection in the query editor, turning it into a custom function */
  'vision.functions.editor.extract': 'In Funktion extrahieren',
  /** Note in the hover documentation of a library function the query does not declare */
  'vision.functions.editor.in-library':
    'In Ihrer Funktionsbibliothek, in dieser Abfrage nicht deklariert',
  /** Link at the end of a built-in function's hover documentation */
  'vision.functions.editor.reference': 'GROQ-Funktionsreferenz',
  /** Explanation under the library heading in the Functions panel */
  'vision.functions.library.description':
    'Wird in diesem Browser für jedes dataset des Projekts gespeichert. Die Autovervollständigung schlägt diese Funktionen vor, und das Linting bietet an, eine von einer Abfrage aufgerufene Funktion zu deklarieren.',
  /** Shown in the Functions panel while the library is empty */
  'vision.functions.library.empty':
    'Speichern Sie eine in der Abfrage deklarierte Funktion, um sie in anderen Abfragen zu verwenden.',
  /** Heading of the functions library in the Functions panel */
  'vision.functions.library.title': 'Bibliothek',
  /** Shown in the Functions panel while the query declares no custom functions */
  'vision.functions.query.empty':
    'Deklarieren Sie benutzerdefinierte Funktionen am Anfang der Abfrage, oder setzen Sie den Cursor in eine Projektion wie author->{name} und klicken Sie auf die Schaltfläche „Extrahieren“ über dem Editor ({{shortcut}}).',
  /** Heading of the functions the query declares in the Functions panel */
  'vision.functions.query.title': 'In dieser Abfrage',
  /** Removes a function from the library */
  'vision.functions.remove': 'Aus der Bibliothek entfernen',
  /** Button of a library function the query declares differently, which puts the library's version in */
  'vision.functions.replace': 'In Abfrage ersetzen',
  /** Accessible name of a declared function in the Functions panel, which selects it in the editor */
  'vision.functions.reveal': '{{name}} im Editor anzeigen',
  /** Button of a function the query declares that is not in the library yet */
  'vision.functions.save': 'In Bibliothek speichern',
  /** Shown on a function the query declares the way the library has it */
  'vision.functions.saved': 'Gespeichert',
  /** Button of a function the query declares differently from the library's version */
  'vision.functions.update': 'Bibliothek aktualisieren',
  /** Button over the query editor that opens the bar writing a query from a description */
  'vision.generate.button': 'Generieren',
  /** Closes the generate query bar */
  'vision.generate.close': 'Schließen',
  /** Explanation under the generate query field */
  'vision.generate.description':
    'Sanity Agent Actions schreiben die GROQ-Abfrage anhand deiner Beschreibung und der Dokumenttypen, und der Content Lake prüft jeden Versuch; jeder Versuch verbraucht einen KI-Credit. Die Abfrage dieses Tabs wird ersetzt und ausgeführt; mit „Rückgängig“ im Editor kommt die vorherige Abfrage zurück.',
  /** Shown when no query could be generated, above the reason */
  'vision.generate.failed': 'Die Abfrage konnte nicht generiert werden',
  /** Accessible label of the description field in the generate query bar */
  'vision.generate.label': 'Was soll die Abfrage abrufen?',
  /** Opens the last rejected attempt, without running it, to fix it by hand */
  'vision.generate.open-anyway': 'Letzten Versuch öffnen',
  /** Placeholder of the description field in the generate query bar */
  'vision.generate.placeholder':
    'Die 10 neuesten Autoren, sortiert nach Nachname und dann nach Vorname',
  /** Shown while the first attempt at a query is written */
  'vision.generate.progress': 'Abfrage wird geschrieben…',
  /** Shown while a rejected attempt is retried */
  'vision.generate.progress-retry': 'Abfrage wird korrigiert (Versuch {{attempt}} von {{max}})…',
  /** Button generating the query */
  'vision.generate.submit': 'Generieren',
  /** Link at the bottom of a help popover, to the docs page about what it explains */
  'vision.help.read-docs': 'Dokumentation lesen',
  /** Heading of the explanation summary an AI improvement of the query followed, in the history */
  'vision.history.ai.explanation': 'Erklärung',
  /** In a history entry, what the AI was asked when it fitted the query to the document list */
  'vision.history.ai.fit-document-list':
    'Aufgefordert, die Abfrage so zu ändern, dass die Dokumentenansicht ihr Ergebnis auflisten kann',
  /** Heading of the lint findings Fix with AI was asked to fix, in the history */
  'vision.history.ai.lint-findings': 'Lint-Befunde',
  /** Where a lint finding Fix with AI was asked to fix is, in the history */
  'vision.history.ai.lint-location': 'Zeile {{line}}, Spalte {{column}}',
  /** Heading of the description the user wrote for Generate query or Edit with AI, in the history */
  'vision.history.ai.prompt': 'Prompt',
  /** Heading of the explanation's suggestions an AI improvement made, in the history */
  'vision.history.ai.suggestions': 'Vorschläge',
  /** Badge on a history entry the API CDN answered */
  'vision.history.cdn': 'API CDN',
  /** Badge on a history entry the API CDN answered from its cache */
  'vision.history.cdn-cache-hit': 'CDN-Cache-Treffer',
  /** A history entry whose result differs from the previous result, which is no longer kept */
  'vision.history.changed': 'Geändert',
  /**
   * Toggle on a history entry that shows how its request and result differ from the previous
   * successful fetch
   */
  'vision.history.changes': 'Änderungen',
  /** Shown instead of the changes when they could not be loaded or rendered */
  'vision.history.changes-failed': 'Die Änderungen konnten nicht angezeigt werden.',
  /** Button retrying to show the changes of a history entry */
  'vision.history.changes-retry': 'Erneut versuchen',
  /** Above the changes of a history entry: the fetch they are compared with */
  'vision.history.compared-with': 'Verglichen mit dem Abruf um {{time}}',
  /**
   * Label of the diff of the GROQ query in the changes of a history entry an AI action wrote: the
   * query the action started from, and the one it wrote
   */
  'vision.history.diff.ai-query': 'Abfrage vor und nach der KI',
  /** Label of the diff of the GROQ params in a history entry's changes */
  'vision.history.diff.params': 'Parameter',
  /** Label of the diff of the GROQ query in a history entry's changes */
  'vision.history.diff.query': 'Abfrage',
  /** Instead of the query diff, when the two queries only differ in whitespace and line breaks */
  'vision.history.diff.query-formatting-only': 'Nur die Formatierung hat sich geändert',
  /** Label of the diff of the query result in a history entry's changes */
  'vision.history.diff.result': 'Ergebnis',
  /**
   * Label of the diff of the request URL in a history entry's changes: the API host, version and
   * dataset, and options such as the perspective
   */
  'vision.history.diff.url': 'Anfrage-URL',
  /** Empty state of the history panel */
  'vision.history.empty': 'Noch nichts abgerufen',
  /** Status label for a failed fetch in the history */
  'vision.history.failed': 'Fehlgeschlagen',
  /** Button putting the hidden fields back into the diff out of a history entry's changes */
  'vision.history.hide-hidden': 'Ausblenden',
  /** Next to a history entry's changes: the fields the diff leaves out */
  'vision.history.hiding': '{{fields}} werden ausgeblendet',
  /** A history entry whose result only differs from the previous one in hidden fields */
  'vision.history.only-hidden-changed': 'Nur ausgeblendete Felder haben sich geändert',
  /** History reason: Edit with AI changed the tab's query as the user described, and ran it */
  'vision.history.reason.ai.edit': 'Mit KI bearbeitet',
  /** History reason: AI rewrote the query so its result lists documents, and ran it */
  'vision.history.reason.ai.fit-document-list': 'Mit KI für die Dokumentliste angepasst',
  /** History reason: Fix with AI in the Lint panel fixed the query's lint findings, and ran it */
  'vision.history.reason.ai.fix-lint': 'Lint-Probleme mit KI behoben',
  /** History reason: Generate query wrote a query from the user's description, and ran it */
  'vision.history.reason.ai.generate': 'Mit KI generiert',
  /** History reason: Improve query made the explanation's suggestions to the query, and ran it */
  'vision.history.reason.ai.improve': 'Mit KI anhand der Erklärung verbessert',
  /** History reason: a tab opened with a generated query fetched it */
  'vision.history.reason.generated': 'Generierte Abfrage',
  /** History reason: a link to the tool named a query URL, which opened in a tab and ran */
  'vision.history.reason.link': 'Link geöffnet',
  /** History reason: a live event matched the query's sync tags */
  'vision.history.reason.live': 'Live-Aktualisierung',
  /** History reason: the live connection asked every client to refetch */
  'vision.history.reason.live-restart': 'Live-Verbindung neu gestartet',
  /** History reason: a saved query was loaded into a tab that refetches automatically */
  'vision.history.reason.load': 'Abfrage geladen',
  /** History reason: the fetch button was pressed */
  'vision.history.reason.manual': 'Abrufen-Schaltfläche',
  /** History reason: dataset, API version or perspective changed while refetching automatically */
  'vision.history.reason.options': 'Optionen geändert',
  /** History reason: a query URL was pasted into the tab, which runs it */
  'vision.history.reason.paste': 'Eingefügte URL',
  /** History reason: a tab that refetches automatically was opened again, or the studio reloaded */
  'vision.history.reason.resume': 'Automatisches Abrufen fortgesetzt',
  /** History reason: the keyboard shortcut was used */
  'vision.history.reason.shortcut': 'Tastenkürzel',
  /** A history entry whose result is the same as the previous result, for a changed request */
  'vision.history.same-result': 'Gleiches Ergebnis',
  /** Button showing the hidden fields in a history entry's changes */
  'vision.history.show-hidden': 'Anzeigen',
  /** Next to a history entry's changes while the hidden fields are shown */
  'vision.history.showing-hidden': 'Angezeigt: {{fields}}, standardmäßig ausgeblendet',
  /** A history entry whose result, or the previous one, is too large to compare */
  'vision.history.too-large': 'Zu groß zum Vergleichen',
  /** A history entry whose result is the same as the previous result */
  'vision.history.unchanged': 'Keine Änderungen',
  /** Shown in the Lint panel while the query has no lint findings */
  'vision.lint.empty':
    'Keine Lint-Befunde. Probleme, die der GROQ-Linter in der Abfrage findet, werden beim Tippen hier aufgelistet; wähle eines aus, um es im Editor zu markieren.',
  /** Button in the Lint panel that fixes the listed problems with Agent Actions */
  'vision.lint.fix': 'Mit KI beheben',
  /** Shown when the lint problems could not be fixed, above the reason */
  'vision.lint.fix.failed': 'Die Probleme konnten nicht behoben werden',
  /** Opens the last rejected fix, without running it, to finish by hand */
  'vision.lint.fix.open-anyway': 'Letzten Versuch öffnen',
  /** Shown while the fixed query is written */
  'vision.lint.fix.progress': 'Abfrage wird korrigiert…',
  /** Button in the Lint panel when every listed problem has a suggestion, which it writes in place without Agent Actions */
  'vision.lint.fix.suggestions': 'Vorschläge anwenden',
  /** Where a lint finding sits in the query, shown under its message */
  'vision.lint.position': 'Zeile {{line}}, Spalte {{column}}',
  /** Where a lint finding caused by a param's value is: the param, and the item in it (`type`, `types[1]`) */
  'vision.lint.position-param': 'Params · {{param}}',
  /** Severity badge of a lint finding */
  'vision.lint.severity.error': 'Fehler',
  /** Severity badge of a lint finding */
  'vision.lint.severity.hint': 'Hinweis',
  /** Severity badge of a lint finding */
  'vision.lint.severity.info': 'Info',
  /** Severity badge of a lint finding */
  'vision.lint.severity.warning': 'Warnung',
  /** Lint action writing the type, field or operator a schema finding suggests */
  'vision.lint.use-suggestion': '{{suggestion}} verwenden',
  /** Button in the request column's action bar that refetches automatically */
  'vision.live.button': 'Live-Abruf',
  /** Tooltip of the Live button while automatic refetching is off */
  'vision.live.button.start': 'Erneut abrufen, sobald sich die Dokumente im Ergebnis ändern',
  /** Tooltip of the Stop live button, while the tab refetches automatically */
  'vision.live.button.stop':
    'Nicht mehr abrufen, wenn sich die Dokumente im Ergebnis ändern. Fetch ruft weiterhin auf Anforderung ab, für Ergebnisse, die keine Dokumentänderung betrifft, wie now()',
  /** Error shown when the live connection breaks */
  'vision.live.error': 'Live-Updates getrennt: {{message}}',
  /** The Live fetch button while the tab refetches automatically, stopping it */
  'vision.live.stop': 'Live beenden',
  /** Button in the Mutate panel adding a mutation to the list */
  'vision.mutate.add': 'Mutation hinzufügen',
  /** Adds a mutation creating a document, with the type of the result's first document */
  'vision.mutate.add.create': 'Dokument erstellen',
  /** Adds a mutation deleting a document, its ID to fill in */
  'vision.mutate.add.delete': 'Dokument löschen',
  /** Adds a mutation deleting the documents of the shown result */
  'vision.mutate.add.delete-result': 'Die Dokumente im Ergebnis löschen',
  /** Adds a mutation patching a document, its ID to fill in */
  'vision.mutate.add.patch': 'Ein Dokument patchen',
  /** Adds a mutation patching the documents of the shown result */
  'vision.mutate.add.patch-result': 'Die Dokumente im Ergebnis patchen',
  /** Shown once the mutations were applied */
  'vision.mutate.applied':
    'Auf {{dataset}} in Transaktion {{transactionId}} angewendet. Geänderte Dokumente: {{count}}.',
  /** Button applying the mutations a dry run showed */
  'vision.mutate.apply': 'Auf {{dataset}} anwenden',
  /** Heading of the error shown when applying the mutations failed */
  'vision.mutate.apply-failed': 'Die Mutationen wurden nicht angewendet',
  /** Next to Apply while the mutations as they are have had no dry run */
  'vision.mutate.apply-needs-preview':
    'Anwenden sendet, was ein Testlauf gezeigt hat: Führen Sie zuerst einen aus.',
  /** Option giving array items without a _key one */
  'vision.mutate.auto-keys': 'Array-Elementen ohne _key einen _key hinzufügen',
  /** Under the option giving array items a _key */
  'vision.mutate.auto-keys.description':
    'Das Studio benötigt einen für jedes Array-Element, um es zu bearbeiten.',
  /** Button showing a document's changes in the dry run */
  'vision.mutate.changes': 'Änderungen',
  /** Shown instead of a document's changes when they could not be loaded or rendered */
  'vision.mutate.changes-failed': 'Die Änderungen konnten nicht angezeigt werden.',
  /** Button retrying to show a document's changes */
  'vision.mutate.changes-retry': 'Erneut versuchen',
  /** What the Mutate panel does */
  'vision.mutate.description':
    'Schreiben Sie Mutationen so, wie die Mutations API sie entgegennimmt, in einer Liste: create, createOrReplace, createIfNotExists, delete und patch, per ID oder per GROQ-Abfrage. Ein Testlauf zeigt, was sie mit jedem Dokument tun würden, ohne etwas zu ändern; Anwenden schreibt sie dann in einer Transaktion mit Ihrem Konto in das dataset.',
  /** What the API says went wrong with one of the mutations */
  'vision.mutate.failure-item': 'Mutation {{index}}: {{message}}',
  /** Tooltip and accessible label of the button opening the generate mutations field */
  'vision.mutate.generate.button': 'Mutationen generieren',
  /** Explanation under the generate mutations field */
  'vision.mutate.generate.description':
    'Sanity Agent Actions schreiben die Mutationen anhand Ihrer Beschreibung, der Dokumente im Ergebnis und ihrer Typen, und ein Testlauf prüft jeden Versuch; jeder Versuch verbraucht einen KI-Credit. Sie ersetzen die Mutationen hier, wobei Rückgängig diese wiederherstellt; es wird nichts geschrieben, bis Sie sie anwenden.',
  /** Shown when no mutations could be generated, above the reason */
  'vision.mutate.generate.failed': 'Die Mutationen konnten nicht generiert werden',
  /** Accessible label of the description field in the generate mutations bar */
  'vision.mutate.generate.label': 'Was sollen die Mutationen tun?',
  /** Placeholder of the description field in the generate mutations bar */
  'vision.mutate.generate.placeholder': 'Den Titel der Dokumente im Ergebnis in foobar ändern',
  /** Shown while the first attempt at the mutations is written */
  'vision.mutate.generate.progress': 'Mutationen werden geschrieben…',
  /** Shown while an attempt the dry run turned down is retried */
  'vision.mutate.generate.progress-retry':
    'Mutationen werden korrigiert (Versuch {{attempt}} von {{max}})…',
  /** Under the dry run: the fields the diffs leave out */
  'vision.mutate.hiding': 'Die Änderungen lassen {{fields}} aus, wie es der Verlauf tut.',
  /** Shown when the mutations are not valid JSON */
  'vision.mutate.invalid-json': 'Die Mutationen sind kein gültiges JSON: {{message}}',
  /** Shown when a mutation does not name exactly one thing to do */
  'vision.mutate.invalid-mutation':
    'Mutation {{index}} benötigt genau eines von create, createOrReplace, createIfNotExists, delete oder patch.',
  /** Label of the mutations editor */
  'vision.mutate.mutations': 'Mutationen',
  /** The dry run touched no documents */
  'vision.mutate.no-documents': 'Die Mutationen betreffen keine Dokumente.',
  /** Shown when the JSON is not a list of mutations */
  'vision.mutate.not-a-list':
    'Schreiben Sie eine Liste von Mutationen, eine einzelne Mutation oder einen Request-Body mit einer Liste von Mutationen.',
  /** Under the dry run when it touched more documents than it compares */
  'vision.mutate.not-shown': 'Ebenfalls betroffene Dokumente, hier nicht verglichen: {{count}}',
  /** A document the mutations create */
  'vision.mutate.operation.create': 'Erstellen',
  /** A document the mutations delete */
  'vision.mutate.operation.delete': 'Löschen',
  /** A document the mutations touch without changing its content */
  'vision.mutate.operation.none': 'Keine Änderung',
  /** A document the mutations change */
  'vision.mutate.operation.update': 'Aktualisieren',
  /** Button running the mutations as a dry run */
  'vision.mutate.preview': 'Testlauf',
  /** Heading of the error shown when the dry run failed */
  'vision.mutate.preview-failed': 'Der Testlauf ist fehlgeschlagen',
  /** Heading of the dry run's outcome */
  'vision.mutate.preview-heading': 'Testlauf',
  /** Shown over a dry run made for other mutations, another dataset or other options */
  'vision.mutate.stale':
    'Die Mutationen, das dataset oder die Optionen wurden nach diesem Testlauf geändert. Führen Sie ihn erneut aus, um sie anzuwenden.',
  /** How many documents the dry run changes and leaves as they are */
  'vision.mutate.summary': 'Geändert: {{changed}} · Unverändert: {{unchanged}}',
  /** In the Response panel: whether a cache answered the query */
  'vision.network.cache': 'Cache',
  /** The API CDN answered from its cache */
  'vision.network.cache.hit': 'Treffer',
  /** Under the details of a CDN cache hit */
  'vision.network.cache.hit-explained':
    'Das CDN hat mit einer zwischengespeicherten Antwort von einem Standort in Ihrer Nähe geantwortet; die Abfrage hat die API nicht erreicht.',
  /** The API CDN answered with a response this session had not seen */
  'vision.network.cache.miss': 'Kein Treffer, soweit diese Sitzung das erkennen kann',
  /** The API answered, which caches nothing */
  'vision.network.cache.none': 'Keiner, die API beantwortet jede Anfrage mit aktuellem Inhalt',
  /** In the Response panel: the round trip, from sending the query to the end of the response */
  'vision.network.end-to-end-time': 'Gesamtzeit (Ende zu Ende)',
  /** In the Response panel: the endpoint that answered */
  'vision.network.endpoint': 'Beantwortet von',
  /** The live API answered */
  'vision.network.endpoint.api': 'API',
  /** The API CDN answered */
  'vision.network.endpoint.cdn': 'API-CDN',
  /** In the Response panel: the time the query took on the server */
  'vision.network.execution-time': 'Ausführungszeit',
  /** In the Response panel: the HTTP method the query was sent with */
  'vision.network.method': 'Methode',
  /** The query and its params went in the URL */
  'vision.network.method.get': 'GET, mit der Abfrage und den Parametern in der URL',
  /** The query and its params went in the request body */
  'vision.network.method.post': 'POST, mit der Abfrage und den Parametern als JSON-Body',
  /** Under the method of a POST request: why the query was not sent in the URL */
  'vision.network.method.post-explained':
    'Die Abfrage und die Parameter umfassen als Suchparameter {{size}} Zeichen; ab {{limit}} sendet @sanity/client sie als JSON-Body, da die API die Länge einer URL begrenzt. Die Optionen bleiben in der URL.',
  /** In the Response panel: the region the query ran in */
  'vision.network.region': 'Abfrage ausgeführt in',
  /** The response did not say where the query ran */
  'vision.network.region.unknown': 'Nicht gemeldet',
  /**
   * In the Response panel: the round trip and the time on the server
   * @deprecated no longer in use
   */
  'vision.network.timing': 'Zeit',
  /** In the Response panel: the trace of the request, for Sanity support */
  'vision.network.trace': 'Trace-ID',
  /** Tooltip next to the endpoint in the Response panel while queries go to the API */
  'vision.network.use-cdn-hint':
    'Aktivieren Sie in den Optionen „API-CDN verwenden“, um Abfragen über das CDN zu senden.',
  /** Names the info button that shows how to send queries through the API CDN */
  'vision.network.use-cdn-hint.label': 'Über das API-CDN',
  /** Label of the browser's marker on the Response panel's globe, placed from its time zone */
  'vision.network.you': 'Sie',
  /** Heading of the API version list's dated versions, below its Today option */
  'vision.options.api-version.dated': 'Datierte Versionen',
  /** Under vX in the API version list */
  'vision.options.api-version.experimental': 'Experimentell',
  /** Under v1 in the API version list */
  'vision.options.api-version.legacy': 'Veraltet, nicht empfohlen',
  /** Under the first option of the API version list, which is today's date */
  'vision.options.api-version.today': 'Heute',
  /** Under the API version content variants need, in the API version list */
  'vision.options.api-version.variants': 'Für Varianten erforderlich',
  /** The first and default option of the dataset, perspective and variant menus, which follows the workspace and navbar */
  'vision.options.auto': 'Auto',
  /** What a picker's button shows while Auto is selected; the name is what Auto resolves to */
  'vision.options.auto.button': 'Auto ({{name}})',
  /** Label of the Options field that holds the API CDN switch */
  'vision.options.caching-label': 'Caching',
  /** Under the dataset menu's Auto option: the workspace's dataset, which it follows */
  'vision.options.dataset.auto.subtitle': 'Workspace-dataset: {{dataset}}',
  /** Shown in the dataset menu when the search matches no dataset */
  'vision.options.dataset.no-matches': 'Keine datasets gefunden',
  /** Heading of the dataset menu's datasets no workspace of this project uses */
  'vision.options.dataset.other-datasets': 'Andere datasets',
  /** Placeholder of the search field at the top of the dataset menu */
  'vision.options.dataset.search-placeholder': 'datasets durchsuchen',
  /** Heading of the dataset menu's datasets the other workspaces of this project use */
  'vision.options.dataset.workspace-datasets': 'Workspace-datasets',
  /** Label for the "Include content source map" switch */
  'vision.options.include-source-map': 'Content-Source-Map einbeziehen',
  /** Description for the "Include content source map" switch, in its info tooltip */
  'vision.options.include-source-map.description':
    'Fügt der Antwort resultSourceMap hinzu, angezeigt im Tab „Content Source Map“.',
  /** Under the perspective menu's Auto option; the name is the navbar's perspective */
  'vision.options.perspective.auto.subtitle': 'Folgt dem Studio: {{name}}',
  /** Under the perspective menu's API default option while the API version does not parse */
  'vision.options.perspective.default.subtitle': 'Der Standard der API-Version',
  /**
   * Under the perspective menu's API default option: the perspective the API applies to a query
   * without one, for the selected API version
   */
  'vision.options.perspective.default.subtitle-for-version':
    'Standardmäßig {{perspective}} in API-Version {{apiVersion}}',
  /** Names the help button beside the perspective menu, which explains perspectives */
  'vision.options.perspective.help': 'Über perspectives',
  /** Heading of the perspective menu's group of perspectives only Vision offers */
  'vision.options.perspective.more': 'Weitere Perspektiven',
  /** Shown in the perspective menu when the search matches no perspective */
  'vision.options.perspective.no-matches': 'Keine passenden Perspektiven',
  /**
   * Notice in Options while the API version is too old for any perspective, so queries go out
   * without one. The perspective is named as the perspective select names it; the required
   * version is the first one that takes perspectives.
   */
  'vision.options.perspective.not-sent':
    'Die Perspektive {{perspective}} wird nicht gesendet: API-Version {{apiVersion}} unterstützt keine Perspektiven, daher werden Abfragen ohne Perspektive ausgeführt. Verwenden Sie {{requiredApiVersion}} oder neuer, um sie anzuwenden.',
  /**
   * Notice in Options while the API version is too old for release perspectives (a pinned
   * release, scheduled drafts), so queries go out without a perspective. The required version is
   * the first one that takes releases in a perspective.
   */
  'vision.options.perspective.not-sent-release':
    'Die Perspektive {{perspective}} wird nicht gesendet: API-Version {{apiVersion}} unterstützt keine Release-Perspektiven, daher werden Abfragen ohne Perspektive ausgeführt. Verwenden Sie {{requiredApiVersion}} oder neuer, um sie anzuwenden.',
  /** Under the perspective menu's raw option */
  'vision.options.perspective.raw.subtitle':
    'Jedes Dokument wie gespeichert, einschließlich Entwürfen und Versionen',
  /** Placeholder of the search field at the top of the perspective menu */
  'vision.options.perspective.search-placeholder': 'Perspektiven durchsuchen',
  /** Label of the switch that sends queries to the API CDN */
  'vision.options.use-cdn': 'API-CDN verwenden',
  /** Note in the API CDN switch's info tooltip while the studio signs in with a cookie */
  'vision.options.use-cdn.anonymous':
    'Dieses Studio meldet Sie mit einem Cookie an, das das API-CDN nie erhält: Es antwortet wie bei einem anonymen Besucher, also mit dem, was ein öffentliches Dataset zeigt.',
  /**
   * Why the API CDN is asked for but not used: the perspective is the one the perspective
   * select shows, such as "Global (drafts)"
   */
  'vision.options.use-cdn.blocked':
    'Das API-CDN liefert keine Entwürfe oder Releases aus, daher gehen Abfragen mit der Perspektive {{perspective}} an die API. Mit „published“ oder „raw“ nutzen sie das CDN.',
  /** Heading of the notice shown while the perspective keeps queries off the API CDN */
  'vision.options.use-cdn.blocked.title': 'Abfragen gehen an die API, nicht an das CDN',
  /** Description of the API CDN switch, in its info tooltip */
  'vision.options.use-cdn.description':
    'Sendet die Abfrage an das API-CDN, wie useCdn: true in @sanity/client, mit den Perspektiven „published“ und „raw“: Entwürfe und Releases gehen immer an die API. Die Antworten werden bis zu eine Minute zwischengespeichert; das Antwort-Panel zeigt an, wenn eine aus dem Cache kam.',
  /** The short line under the API CDN switch; the rest is in its tooltip */
  'vision.options.use-cdn.summary': 'Zwischengespeicherte Antworten, für „published“ und „raw“',
  /** Button in the API CDN notice switching the tab to the published perspective */
  'vision.options.use-cdn.use-published': 'Perspektive „published“ verwenden',
  /** Label of the variant field */
  'vision.options.variant-label': 'Variante',
  /** Under the variant menu's Auto option; the name is the navbar's variant */
  'vision.options.variant.auto.subtitle': 'Folgt dem Studio: {{name}}',
  /** Under the variant menu's Auto option while the navbar has no variant selected */
  'vision.options.variant.auto.subtitle-none': 'Folgt dem Studio, in dem keine ausgewählt ist',
  /** Variant option sending no variant */
  'vision.options.variant.none': 'Keine',
  /** Under the variant menu's None option */
  'vision.options.variant.none.subtitle': 'Abfragen ohne Variante',
  /**
   * Accessible name of the chip in the request column's action bar while the tab queries another
   * dataset than the workspace; the chip shows a database icon and the dataset name
   */
  'vision.overrides.dataset.button': 'Dataset {{dataset}}',
  /** Tooltip of the dataset override chip */
  'vision.overrides.dataset.tooltip':
    'Das Dataset {{dataset}} weicht vom Workspace-Dataset {{workspaceDataset}} ab. Auswählen, um es in den Optionen zu ändern.',
  /**
   * Accessible name of the chip in the request column's action bar while the tab's perspective
   * differs from the navbar's; the chip shows the perspective menu's icon and the perspective name
   */
  'vision.overrides.perspective.button': 'Perspektive {{perspective}}',
  /** Tooltip of the perspective override chip; both names as the perspective select shows them */
  'vision.overrides.perspective.tooltip':
    'Die Perspektive {{perspective}} weicht von der globalen Perspektive {{globalPerspective}} ab. Auswählen, um sie in den Optionen zu ändern.',
  /** Chip in the request column's action bar while the tab sends no variant but the navbar has one */
  'vision.overrides.variant.button': 'Keine Variante',
  /** Tooltip of the variant override chip */
  'vision.overrides.variant.tooltip':
    'Abfragen senden keine Variante, was von der globalen Variante {{variant}} abweicht. Auswählen, um es in den Optionen zu ändern.',
  /** Accessible label for collapsing a bottom panel */
  'vision.panel.collapse': 'Panel einklappen',
  /** Label of the Delta tab in the response panel, which tests the query in delta mode */
  'vision.panel.delta': 'Delta',
  /** Accessible label for expanding a bottom panel */
  'vision.panel.expand': 'Bereich erweitern',
  /** Label of the "Explain" tab in the response panel: the query plan and an explanation */
  'vision.panel.explain': 'Erklären',
  /** Label of the Functions tab in the request panel */
  'vision.panel.functions': 'Funktionen',
  /** Label of the "History" tab in the response panel */
  'vision.panel.history': 'Verlauf',
  /** Label of the "Lint" tab in the request panel, listing the query's lint findings */
  'vision.panel.lint': 'Lint',
  /** Label of the Lint tab when the query has findings. `count` is how many */
  'vision.panel.lint-count': 'Lint ({{count}})',
  /** Label of the Mutate tab in the response panel, which runs and applies mutations */
  'vision.panel.mutate': 'Mutieren',
  /** Label of the "Options" panel in the request column */
  'vision.panel.options': 'Optionen',
  /** Label of the "Response" tab in the response panel */
  'vision.panel.response': 'Antwort',
  /** Label of the "Content Source Map" tab in the response panel */
  'vision.panel.source-map': 'Content Source Map',
  /** Button adding an item to a list param in the params form */
  'vision.params-form.add-item': 'Element hinzufügen',
  /** Placeholder of a params form field that takes any JSON value */
  'vision.params-form.any-placeholder':
    'Beliebiger JSON-Wert; anderer Text wird als String gesendet',
  /** Accessible label of the button setting a param the query treats as optional to null */
  'vision.params-form.clear': '${{name}} auf null setzen',
  /** Accessible label of the info icon showing a params form field's type and usages */
  'vision.params-form.details': 'Über ${{name}}',
  /** Shown in the params form when the query uses no params */
  'vision.params-form.empty':
    'Die Abfrage verwendet keine Parameter. Jeder $name darin erhält hier ein Feld.',
  /** Shown in the params form while the params JSON cannot be parsed */
  'vision.params-form.invalid-json':
    'Die Parameter sind kein gültiges JSON. Korrigiere sie in der JSON-Ansicht, um sie hier zu bearbeiten.',
  /** A boolean param's value is not true or false; it is sent anyway */
  'vision.params-form.invalid.boolean': 'Weder true noch false; gesendet als {{value}}',
  /** A document type param's value is not a document type of the workspace; it is sent anyway */
  'vision.params-form.invalid.document-type':
    'Kein Dokumenttyp in diesem Workspace; wird trotzdem gesendet',
  /** A whole number param (a slice bound, a count, a field of whole numbers) holds a fraction */
  'vision.params-form.invalid.integer': 'Keine ganze Zahl; wird trotzdem gesendet',
  /** A list param's value is not a list; it is sent anyway */
  'vision.params-form.invalid.list': 'Keine Liste; gesendet als {{value}}',
  /** A number param's value is above the largest value the query or the schema takes */
  'vision.params-form.invalid.max': 'Mehr als {{max}}; wird trotzdem gesendet',
  /** A number param's value is below the smallest value the query or the schema takes */
  'vision.params-form.invalid.min': 'Weniger als {{min}}; wird trotzdem gesendet',
  /** A number param's value is not a number; it is sent anyway */
  'vision.params-form.invalid.number': 'Keine Zahl; als Text gesendet',
  /** A param's value is not one of the values the schema allows; it is sent anyway */
  'vision.params-form.invalid.option': 'Keiner der bekannten Werte; wird trotzdem gesendet',
  /** A text param's value is not text; it is sent anyway */
  'vision.params-form.invalid.string': 'Kein Text; gesendet als {{value}}',
  /** Accessible label of an item input of a list param in the params form */
  'vision.params-form.item-label': '${{name}}, Element {{index}}',
  /** Placeholder of an item input of a list param in the params form */
  'vision.params-form.item-placeholder': 'Element',
  /**
   * Shown under a list param in the Form view when it has more items than the form renders.
   * Switch to the JSON view to edit the rest.
   */
  'vision.params-form.list-truncated':
    'Angezeigte Einträge: die ersten {{shown}} von {{count}}. Wechseln Sie zu JSON, um die übrigen zu bearbeiten.',
  /** Shown in the params form when the workspace schema could not be read */
  'vision.params-form.no-schema':
    'Die Typen stammen allein aus der Abfrage: Das Workspace-Schema konnte nicht gelesen werden.',
  /** Shown in the params form while the params JSON is valid but not an object, such as a list; fields would replace it */
  'vision.params-form.not-an-object':
    'Die Parameter sind kein JSON-Objekt und werden daher als {} gesendet. Ändere sie in der JSON-Ansicht in ein Objekt, um sie hier zu bearbeiten.',
  /** Placeholder of a params form field without a value, and the state of an unset boolean */
  'vision.params-form.not-set': 'Nicht gesetzt',
  /** Placeholder of a params form field whose param is null; typing sends text instead */
  'vision.params-form.null': 'null',
  /** Accessible label of the preview of an object param, which opens a dialog to edit its keys */
  'vision.params-form.object.edit': '{{name}} bearbeiten',
  /** In the dialog of an object param whose keys are neither read by the query nor set */
  'vision.params-form.object.empty':
    'Die Abfrage liest keine Schlüssel dieses Parameters. Verwende das Parameter-JSON, um welche hinzuzufügen.',
  /** Button removing a param the query does not use from the params */
  'vision.params-form.remove': 'Entfernen',
  /** Button removing every param the query does not use from the params */
  'vision.params-form.remove-all': 'Alle entfernen',
  /** Accessible label of the button removing an item from a list param */
  'vision.params-form.remove-item': 'Element entfernen',
  /** Tooltip of the alert icon of a params form field whose param has no value */
  'vision.params-form.required': 'Die Abfrage schlägt fehl, bis dieser Parameter einen Wert hat',
  /** Shown in the params form when the query does not parse */
  'vision.params-form.syntax-error':
    'Die Abfrage kann nicht geparst werden, daher werden ihre Parameter ohne Typen aufgelistet.',
  /** In the details tooltip of a params form field: the type of value the query expects */
  'vision.params-form.type-detail': 'Typ: {{type}}',
  /** Type hint of a params form field: any JSON value */
  'vision.params-form.type.any': 'beliebiger JSON-Wert',
  /** Type hint of a params form field: true or false */
  'vision.params-form.type.boolean': 'true oder false',
  /** Type hint of a params form field: an ISO 8601 date and time */
  'vision.params-form.type.datetime': 'Datum und Uhrzeit (ISO 8601)',
  /** Type hint of a params form field: a document ID */
  'vision.params-form.type.document-id': 'Dokument-ID',
  /** Type hint of a params form field: one of the workspace's document types */
  'vision.params-form.type.document-type': 'Dokumenttyp',
  /** Type hint of a params form field: a whole number */
  'vision.params-form.type.integer': 'ganze Zahl',
  /** Type hint of a params form field: a list of values */
  'vision.params-form.type.list': 'Liste, jeweils {{type}}',
  /** Type hint of a params form field: a number with a largest value */
  'vision.params-form.type.max': '{{type}}, höchstens {{max}}',
  /** Type hint of a params form field: a number with a smallest value */
  'vision.params-form.type.min': '{{type}}, mindestens {{min}}',
  /** Type hint of a params form field: a number */
  'vision.params-form.type.number': 'Zahl',
  /** Type hint of a params form field: an object whose keys the query reads */
  'vision.params-form.type.object': 'Objekt',
  /** Type hint of a params form field: one of the values the schema allows */
  'vision.params-form.type.options': '{{type}}, Anzahl möglicher Werte: {{count}}',
  /** Type hint of a params form field: a number between a smallest and a largest value */
  'vision.params-form.type.range': '{{type}}, von {{min}} bis {{max}}',
  /** Type hint of a params form field: text */
  'vision.params-form.type.string': 'Text',
  /** Accessible label of the info icon by the unused params heading, about where types come from */
  'vision.params-form.types-details': 'Über die Parametertypen',
  /** Heading of the params the query does not use, listed in the params form */
  'vision.params-form.unused': 'Von der Abfrage nicht verwendet',
  /** Before the expressions that use a param, in the params form */
  'vision.params-form.used-in': 'Verwendet in',
  /** Accessible label of the `…` menu next to the params view tabs */
  'vision.params.actions': 'Parameter-Aktionen',
  /** Accessible label of the button next to the params view tabs that copies the params */
  'vision.params.copy': 'Parameter kopieren',
  /** Accessible name of the params JSON editor */
  'vision.params.editor': 'Abfrageparameter, JSON',
  /** Menu item in the params `…` menu exporting TypeScript types for the params */
  'vision.params.export-typescript': 'TypeScript exportieren…',
  /** Tooltip of the params export menu items when the query uses no params */
  'vision.params.export-unavailable':
    'Die Abfrage verwendet keine Parameter, für die Typen exportiert werden könnten',
  /** Menu item in the params `…` menu exporting a Zod schema for the params */
  'vision.params.export-zod': 'Zod exportieren…',
  /** Note at the top of the dialog exporting types for the params */
  'vision.params.export.source':
    'Abgeleitet aus der Verwendung der einzelnen Parameter in der Abfrage, gegen das Workspace-Schema, genauso wie das Parameterformular sie typisiert.',
  /** Shown in the params export dialog when the workspace schema could not be read */
  'vision.params.export.source-no-schema':
    'Abgeleitet aus der Verwendung der einzelnen Parameter in der Abfrage. Das Workspace-Schema konnte nicht gelesen werden, daher werden mit Feldern verglichene Parameter nur so weit typisiert, wie die Abfrage es vorgibt.',
  /** Caution in the params export dialog when the query does not parse */
  'vision.params.export.syntax-error':
    'Die Abfrage lässt sich nicht parsen, daher werden ihre Parameter als unknown typisiert, bis sie sich parsen lässt.',
  /** Title of the dialog exporting TypeScript types for the params */
  'vision.params.export.title-typescript': 'Parameter als TypeScript exportieren',
  /** Title of the dialog exporting a Zod schema for the params */
  'vision.params.export.title-zod': 'Parameter als Zod exportieren',
  /** Accessible label of the button next to the params view menu that reformats the params JSON */
  'vision.params.format': 'Parameter formatieren',
  /** Accessible label of the params view dropdown, with the view it shows such as JSON */
  'vision.params.view.button': 'Parameter bearbeiten als: {{view}}',
  /** Menu item editing the params as a form inferred from the query */
  'vision.params.view.form': 'Formular',
  /** Menu item editing the params as JSON */
  'vision.params.view.json': 'JSON',
  /** Accessible label of the menu switching how the params are edited */
  'vision.params.view.label': 'Parameter bearbeiten als',
  /** Toast shown after a query URL was pasted and loaded into the tab */
  'vision.paste.parsed': 'Abfrage aus eingefügter URL geladen',
  /** Toast shown after a curl command for a query was pasted and loaded into the tab */
  'vision.paste.parsed-curl': 'Abfrage aus eingefügtem cURL-Befehl geladen',
  /** Toast shown when a pasted URL used a content variant the tab does not send */
  'vision.paste.unavailable-variant':
    'Die eingefügte URL verwendete die Variante „{{variant}}“. Wählen Sie sie in der Navigationsleiste aus, um die Abfrage damit auszuführen.',
  /** Toast shown when the dataset of a pasted URL is not available here */
  'vision.paste.unknown-dataset':
    'Das dataset „{{dataset}}“ aus der eingefügten URL ist hier nicht verfügbar. Das aktuelle wird beibehalten.',
  /** Toast shown when the perspective of a pasted URL cannot be used */
  'vision.paste.unsupported-perspective':
    'Die perspective in der eingefügten URL wird hier nicht unterstützt. Die aktuelle bleibt erhalten.',
  /** Toast shown when a pasted URL used a content variant, but this workspace has variants switched off */
  'vision.paste.variants-disabled':
    'Die eingefügte URL verwendete die Variante „{{variant}}“; in diesem Workspace sind Varianten deaktiviert, daher wird die Abfrage ohne sie ausgeführt.',
  /** Accessible label for the query actions menu */
  'vision.query.actions': 'Abfrageaktionen',
  /** Tooltip when automatic refetching is not available for the API version */
  'vision.query.auto-refetch.unsupported':
    'Automatisches erneutes Abrufen erfordert API-Version v2021-03-25 oder höher.',
  /** Accessible label of the button in the query editor's corner that copies the query */
  'vision.query.copy': 'Abfrage kopieren',
  /** Accessible name of the query editor */
  'vision.query.editor': 'GROQ-Abfrage',
  /** Menu item opening the export query dialog */
  'vision.query.export': 'Abfrage exportieren …',
  /** Accessible label of the button in the query editor's corner that reformats the query */
  'vision.query.format': 'Abfrage formatieren',
  /** Toast shown when the query could not be reformatted */
  'vision.query.prettify.failed': 'Die Abfrage konnte nicht formatiert werden',
  /** The Fetch button while a fetch is running, stopping it; paired with Stop live */
  'vision.query.stop': 'Stopp',
  /** Tooltip and accessible label of the Stop button, which stops the running fetch only */
  'vision.query.stop.description': 'Abruf stoppen',
  /**
   * Button next to Fetch in the classic tool that switches to the redesigned one
   * @deprecated no longer in use
   */
  'vision.redesign.try': 'Neues Design ausprobieren',
  /**
   * Tooltip of the button next to Fetch in the classic tool that switches to the redesign
   * @deprecated no longer in use
   */
  'vision.redesign.try.description':
    'Zum neu gestalteten Vision (Beta) wechseln. Du kannst jederzeit über die Seitenleiste zurückwechseln.',
  /** Empty state of the response panel before anything was fetched */
  'vision.response.empty': 'Noch nichts abgerufen',
  /** Label for the payload size in the response tab */
  'vision.response.payload-size': 'Payload-Größe',
  /** Label for the sync tags in the response tab */
  'vision.response.sync-tags': 'Sync-Tags',
  /** Shown when the response carried no sync tags */
  'vision.response.sync-tags.none': 'Keine Sync-Tags in der Antwort',
  /** Tooltip of a sync tag that stands for the whole of another dataset, read through a cross-dataset reference */
  'vision.response.sync-tags.other-dataset':
    'Dieser Tag deckt das gesamte dataset „{{dataset}}“ ab, das über eine datasetübergreifende Referenz gelesen wird. Mit Sanity Live oder Live-Abruf löst jede Änderung in diesem dataset einen erneuten Abruf aus.',
  /** Under the sync tags when some of them stand for nothing the lookup could find */
  'vision.response.sync-tags.partly-resolved':
    '{{count}} von {{total}} Sync-Tags konnten nicht aufgelöst werden und werden unverändert angezeigt.',
  /** Under the sync tags when looking up what they stand for failed */
  'vision.response.sync-tags.resolve-failed':
    'Die Sync-Tags konnten nicht aufgelöst werden: {{message}}',
  /** Under the sync tags while the lookup of what they stand for is running */
  'vision.response.sync-tags.resolving': 'Sync-Tags werden aufgelöst …',
  /** Tooltip of the Sync tags label while it shows what the tags stand for */
  'vision.response.sync-tags.show-raw': 'Sync-Tags im Originalzustand anzeigen',
  /** Tooltip of the Sync tags label while it shows the tags as they came */
  'vision.response.sync-tags.show-resolved': 'Anzeigen, wofür die Sync-Tags stehen',
  /** Tooltip of a sync tag the lookup could not resolve */
  'vision.response.sync-tags.unresolved':
    'Nicht aufgelöst: Kein Typ, Slug, Dokument oder dataset, das die Abfrage vergleicht oder liest, lieferte innerhalb der {{budget}} Probes der Suche diesen Tag.',
  /** Tooltip of the sync tag that stands for the whole dataset, the `*` or `ALL` tag */
  'vision.response.sync-tags.wildcard':
    'Dieser Tag deckt das gesamte dataset ab. Mit Sanity Live oder Live-Abruf löst jede Änderung im dataset einen erneuten Abruf aus.',
  /** Under the query URL when the request went out as a POST body rather than that URL */
  'vision.response.url.sent-as-post':
    'Als POST-Body gesendet: Abfrage und Parameter sind für eine URL zu lang, daher hat @sanity/client sie als JSON gesendet. Wenn du diese URL in Vision einfügst, wird die Abfrage trotzdem geladen.',
  /** Toast shown after the whole result was copied from the result tree or graph */
  'vision.result.copied': 'Ergebnis in die Zwischenablage kopiert',
  /** Toast shown after a value in the result was copied, with its path such as [0].author.name */
  'vision.result.copied-value': '{{path}} kopiert',
  /**
   * Button in the result's action bar copying the result as JSON
   * @deprecated no longer in use
   */
  'vision.result.copy': 'Ergebnis kopieren',
  /** Button next to each property in the result tree, copying its value */
  'vision.result.copy-value': 'Wert kopieren',
  /** Toast confirming the document list copied a document's ID */
  'vision.result.documents.copied-id': '{{id}} kopiert',
  /** Button on a row of the document list copying the document's ID */
  'vision.result.documents.copy-id': 'ID kopieren',
  /** Empty state of a document list whose result lists no documents */
  'vision.result.documents.empty': 'Das Ergebnis enthält keine Dokumente',
  /** Button in the document list that has Agent Actions change the query for the list to show it */
  'vision.result.documents.fit': 'Abfrage mit KI aktualisieren',
  /** Shown beside the button over a list whose rows lack attributes the list shows, which it names */
  'vision.result.documents.fit.description':
    'Diesen Zeilen fehlen {{fields}}. Agent Actions kann sie zur Abfrage hinzufügen und dabei Filter und Kommentare beibehalten; jeder Versuch verbraucht einen KI-Credit.',
  /** Shown under the expected shape when the result is not a document list */
  'vision.result.documents.fit.description-invalid':
    'Agent Actions kann die Abfrage so ändern, dass sie Dokumente auflistet, und dabei Filter und Kommentare beibehalten; jeder Versuch verbraucht einen KI-Credit.',
  /** Shown when the query could not be changed for the document list, above the reason */
  'vision.result.documents.fit.failed': 'Die Abfrage konnte nicht aktualisiert werden',
  /** Shown while the first attempt at the query for the document list is written */
  'vision.result.documents.fit.progress': 'Abfrage für die Liste wird aktualisiert…',
  /** Shown when some items of the result have no _id, with how many and how many items there are */
  'vision.result.documents.invalid.missing-id':
    'Bei {{count}} von {{total}} Einträgen fehlt _id, daher können sie unter „Dokumente“ nicht aufgelistet werden. _id ist erforderlich. _type, title, subtitle und media sind optional. Erwartete Struktur:',
  /** Shown when the result is not an array, so Documents cannot list it */
  'vision.result.documents.invalid.not-array':
    'Dieses Ergebnis ist kein Array, daher kann Documents es nicht auflisten. _id ist erforderlich. _type, title, subtitle und media sind optional. Erwartete Struktur:',
  /** Button on a row of the document list opening the document in a new browser tab */
  'vision.result.documents.open-new-tab': 'In neuem Tab öffnen',
  /** Tooltip and accessible label of the button after an `_id` or `_ref` in the result tree, opening that document */
  'vision.result.edit-document': 'Dokument bearbeiten',
  /** Accessible name of the read-only editor showing the result as JSON */
  'vision.result.editor': 'Ergebnis, JSON',
  /** Empty state of the result view */
  'vision.result.empty': 'Führe die Abfrage aus, um das Ergebnis hier zu sehen',
  /** Menu item saving the result as a CSV file */
  'vision.result.export-csv': 'Als CSV speichern…',
  /** Menu item saving the result as a JSON file */
  'vision.result.export-json': 'Als JSON speichern…',
  /** Menu item opening the TypeScript export dialog */
  'vision.result.export-typescript': 'TypeScript exportieren…',
  /** Menu item opening the Zod export dialog */
  'vision.result.export-zod': 'Zod exportieren…',
  /** Button on a graph node hiding the objects and arrays it holds */
  'vision.result.graph.collapse': 'Inhalt ausblenden',
  /** Button on a collapsed graph node showing the objects and arrays it holds again */
  'vision.result.graph.expand': 'Enthaltene Objekte und Arrays anzeigen ({{count}})',
  /** Button fitting the whole graph in view */
  'vision.result.graph.fit': 'An Ansicht anpassen',
  /** Accessible label of the graph, saying how to move around in it */
  'vision.result.graph.label':
    'Ergebnisgraph: zum Bewegen ziehen, zum Zoomen scrollen; bei Fokus bewegen die Pfeiltasten, + und - zoomen, 0 passt an',
  /** Ends the note on a graph that leaves part of this result out */
  'vision.result.graph.left-out-hint': 'Die Baum- und JSON-Ansichten zeigen alles.',
  /** The last row of a graph node with more entries than it lists */
  'vision.result.graph.more': '… {{count}} weitere',
  /** Note on a graph of a result with more objects and arrays than it draws */
  'vision.result.graph.node-limit':
    'Es werden nur die ersten {{nodes}} Objekte und Arrays dargestellt.',
  /**
   * Note on a graph whose objects or arrays have more entries than it lists; the nodes are the
   * ones in this result, each with its number of entries
   */
  'vision.result.graph.partial':
    'Für {{nodes}} werden nur die ersten {{rows}} Einträge aufgelistet.',
  /** After the objects and arrays the note names, how many more list only their first entries */
  'vision.result.graph.partial.more': 'und {{count}} weitere',
  /** An object or array in the note, with how many entries it has (always more than listed) */
  'vision.result.graph.partial.node': '{{name}} ({{entries}} Einträge)',
  /** Title of the graph node of the result itself */
  'vision.result.graph.root': 'Ergebnis',
  /** Button zooming into the graph */
  'vision.result.graph.zoom-in': 'Vergrößern',
  /** Button zooming out of the graph */
  'vision.result.graph.zoom-out': 'Verkleinern',
  /** Tooltip and accessible label of the result header's menu of export and save options */
  'vision.result.more-actions': 'Weitere Aktionen',
  /** Accessible label of the result view dropdown, with the view it shows such as JSON */
  'vision.result.view.button': 'Ergebnisansicht: {{view}}',
  /** View listing a result shaped `*[]{_id, _type, title?, subtitle?, media?}` as document previews */
  'vision.result.view.documents': 'Dokumente',
  /** View showing the result as a graph of its objects and arrays */
  'vision.result.view.graph': 'Graph',
  /** View showing the result as indented JSON text, to select and copy from */
  'vision.result.view.json': 'JSON',
  /** Accessible label of the menu that switches how the result shows */
  'vision.result.view.label': 'Ergebnisansicht',
  /** View showing the result as a tree to browse */
  'vision.result.view.tree': 'Baum',
  /** Empty state of the Shared tabs and Restore tabs drawers when the search matches nothing */
  'vision.saved.empty-search': 'Keine Tabs entsprechen deiner Suche',
  /** Toast shown when a shared link names an API version that does not exist */
  'vision.saved.link-invalid-api-version':
    'Dieser geteilte Link konnte nicht geöffnet werden: „{{apiVersion}}“ ist keine gültige API-Version.',
  /** Toast shown when a shared link has a parameter whose value is not valid JSON */
  'vision.saved.link-invalid-params':
    'Dieser geteilte Link konnte nicht geöffnet werden: Der Wert des Parameters „{{param}}“ ist kein gültiges JSON.',
  /** Toast shown when a shared link carries no query */
  'vision.saved.link-missing-query':
    'Dieser geteilte Link konnte nicht geöffnet werden: Er enthält keine Abfrage.',
  /** Toast shown when a shared link is not the URL of a Content Lake query */
  'vision.saved.link-not-a-query-url':
    'Dieser geteilte Link konnte nicht geöffnet werden: Er ist keine URL einer Abfrage.',
  /** Menu item loading a shared tab into the active tab */
  'vision.saved.load-in-current-tab': 'In aktuellen Tab laden',
  /** Menu item opening a shared tab in a new tab */
  'vision.saved.open-in-new-tab': 'In neuem Tab öffnen',
  /** Toast shown when saved queries were opened as tabs, which happens once in each browser */
  'vision.saved.opened-as-tabs': 'Als Tabs geöffnete gespeicherte Abfragen: {{count}}',
  /** Menu item renaming a shared tab */
  'vision.saved.rename': 'Umbenennen',
  /** Toast shown when an opened shared tab used a content variant the tab does not send */
  'vision.saved.unavailable-variant':
    'Dieser geteilte Tab verwendete die Variante „{{variant}}“; wähle sie in der Navigationsleiste aus, um die Abfrage damit auszuführen.',
  /** Toast shown when an opened shared tab names a dataset that is not available here */
  'vision.saved.unknown-dataset':
    'Das dataset „{{dataset}}“ dieses geteilten Tabs ist hier nicht verfügbar; das aktuelle wird beibehalten.',
  /** Toast shown when an opened shared tab used a content variant, but this workspace has variants switched off */
  'vision.saved.variants-disabled':
    'Dieser geteilte Tab verwendete die Variante „{{variant}}“; in diesem Workspace sind Varianten deaktiviert, daher wird die Abfrage ohne sie ausgeführt.',
  /** Completion detail of a document type name without a title, in `_type == "…"` */
  'vision.schema.editor.document-type': 'Dokumenttyp',
  /** Under a field's type in its completion info and hover: the schema types that declare it */
  'vision.schema.editor.field-of': 'Feld von {{types}}',
  /** Link at the end of an operator's hover documentation in the query editor */
  'vision.schema.editor.operator-reference': 'GROQ-Operatoren-Referenz',
  /** Under a param's type in its hover, when the params give it no value yet */
  'vision.schema.editor.param-not-set':
    'Noch kein Wert in den Parametern; erwartet aufgrund der Verwendung in der Query',
  /** Under a param's type in its hover: the type is its value in the params */
  'vision.schema.editor.param-value': 'Sein Wert in den Parametern',
  /** Completion detail of the fields every document or reference has (`_id`, `_ref`) */
  'vision.schema.editor.system-field': 'Systemfeld',
  /** Explains the settings that switch Vision's AI features off */
  'vision.settings.ai.description':
    'Diese Funktionen schreiben mit Sanity Agent Actions und verbrauchen die KI-Credits Ihrer Organisation. Schalten Sie die Funktionen aus, die Sie nicht möchten; die Auswahl wird in diesem Browser gespeichert.',
  /** Switch in the settings for editing queries with Agent Actions */
  'vision.settings.ai.edit-query': 'Queries bearbeiten',
  /** Description of the switch for editing queries with Agent Actions */
  'vision.settings.ai.edit-query.description':
    'Bearbeiten ändert die Query nach Ihrer Beschreibung.',
  /** Switch in the settings that turns every AI feature on or off */
  'vision.settings.ai.enabled': 'KI-Funktionen verwenden',
  /** Switch in the settings for explaining queries with Agent Actions */
  'vision.settings.ai.explain-query': 'Queries erklären',
  /** Description of the switch for explaining queries with Agent Actions */
  'vision.settings.ai.explain-query.description':
    '„Explain this to me“ im Bereich „Explain“. Der Query-Plan bleibt verfügbar.',
  /** Switch in the settings for fixing lint problems with Agent Actions */
  'vision.settings.ai.fix-lint': 'Lint-Probleme beheben',
  /** Description of the switch for fixing lint problems with Agent Actions */
  'vision.settings.ai.fix-lint.description':
    '„Fix with AI“ im Lint-Bereich behebt die vom Linter gefundenen Probleme.',
  /** Switch in the settings for generating mutations with Agent Actions */
  'vision.settings.ai.generate-mutations': 'Mutationen generieren',
  /** Description of the switch for generating mutations with Agent Actions */
  'vision.settings.ai.generate-mutations.description':
    '„Generate“ im Mutate-Bereich schreibt Mutationen aus einer Beschreibung.',
  /** Switch in the settings for generating queries with Agent Actions */
  'vision.settings.ai.generate-query': 'Queries generieren',
  /** Description of the switch for generating queries with Agent Actions */
  'vision.settings.ai.generate-query.description':
    '„Generate“ schreibt die Query aus einer Beschreibung.',
  /** Title of the settings that switch Vision's AI features off */
  'vision.settings.ai.title': 'KI-Funktionen',
  /** Button in the settings dialog that clears the stored state */
  'vision.settings.clear-storage': 'Speicher leeren',
  /** Confirmation button for clearing the storage */
  'vision.settings.clear-storage.confirm': 'Ja, Speicher leeren',
  /** Explanation of what clearing the storage does */
  'vision.settings.clear-storage.description':
    'Löscht die Funktionsbibliothek und die geschlossenen Tabs und setzt die geöffneten Tabs sowie diese Standardwerte in diesem Browser zurück. Geteilte Tabs bleiben erhalten.',
  /** Toast shown after the storage was cleared */
  'vision.settings.clear-storage.success': 'Speicher geleert',
  /** Explanation at the top of the settings dialog */
  'vision.settings.description':
    'Standardwerte für neue Tabs. Geöffnete Tabs behalten ihre eigenen Optionen.',
  /** Switch in the settings that reformats a prettified query when the query editor is resized */
  'vision.settings.editor.auto-format-on-resize': 'GROQ bei Größenänderung automatisch formatieren',
  /** Description of the switch that reformats a prettified query when the query editor is resized */
  'vision.settings.editor.auto-format-on-resize.description':
    'Wird der Query-Editor breiter oder schmaler, wird eine mit Prettify formatierte Query für die neue Breite neu umbrochen. Von Ihnen selbst formatierte Queries bleiben unverändert.',
  /** Title of the settings section about the query editor */
  'vision.settings.editor.title': 'Abfrage-Editor',
  /** Explains the settings that pick the snippets of the Export query dialog and their order */
  'vision.settings.export-snippets.description':
    'Die Snippets, die der Dialog „Abfrage exportieren“ als Tabs in dieser Reihenfolge anbietet. Deaktivieren Sie die, die Sie nicht verwenden; die Auswahl wird in diesem Browser gespeichert.',
  /** Accessible label of the button that moves an export snippet one tab later */
  'vision.settings.export-snippets.move-down': '{{snippet}} nach unten verschieben',
  /** Accessible label of the button that moves an export snippet one tab earlier */
  'vision.settings.export-snippets.move-up': '{{snippet}} nach oben verschieben',
  /** Button that shows every export snippet again, in the default order */
  'vision.settings.export-snippets.reset': 'Auf Standard zurücksetzen',
  /** Title of the settings that pick the snippets of the Export query dialog */
  'vision.settings.export-snippets.title': 'Export-Snippets',
  /** Explains the setting listing the fields left out of History diffs */
  'vision.settings.history-diff.description':
    'Ein Feldpfad pro Zeile. Ein Pfad passt auf jeder Tiefe eines Ergebnisses, sodass _rev die Revision jedes darin enthaltenen Dokuments ausblendet. Jeder Diff kann sie weiterhin anzeigen.',
  /** Button restoring the default fields left out of History diffs */
  'vision.settings.history-diff.reset': 'Auf Standard zurücksetzen',
  /** Label of the setting listing the fields left out of History diffs */
  'vision.settings.history-diff.title': 'In History-Diffs ausgeblendete Felder',
  /** Switch in the settings that lets the Sync tags row show what each tag stands for */
  'vision.settings.response.resolve-sync-tags': 'Sync-Tags auflösen',
  /** Description of the switch that lets the Sync tags row show what each tag stands for */
  'vision.settings.response.resolve-sync-tags.description':
    'Zeigt die Dokumente an, für die jedes Sync-Tag im Response-Panel steht: jedes Dokument, einen Typ, eine ID oder einen Slug. Klicken Sie auf Sync-Tags, um zu den Tags im Originalzustand zu wechseln. Das Finden der Dokumente sendet einige zusätzliche Abfragen an das dataset, aus dem die Antwort stammt.',
  /** Title of the settings section about the Response panel */
  'vision.settings.response.title': 'Response-Panel',
  /** Switch in the settings that turns the Content Source Map features on */
  'vision.settings.source-map.enabled': 'Content-Source-Map-Funktionen',
  /** Description of the switch in the settings that turns the Content Source Map features on */
  'vision.settings.source-map.enabled.description':
    'Zeigt die Option „Content Source Map einbeziehen“ und den Tab „Content Source Map“ an. Solange sie deaktiviert ist, fordern Abfragen und Export-Snippets nie eine Source Map an.',
  /** Label of the setting picking the `resultSourceMap` value queries send */
  'vision.settings.source-map.format': 'Source-Map-Format',
  /** Option of the content source map format setting: `resultSourceMap: true` */
  'vision.settings.source-map.format.default': 'Standard (true)',
  /** Description of the setting picking the `resultSourceMap` value queries send */
  'vision.settings.source-map.format.description':
    'Der resultSourceMap-Wert, der gesendet wird, wenn eine Abfrage eine Source Map anfordert: bei aktivierter Option „Content Source Map einbeziehen“, beim Abrufen der Source Map und in den Export-Snippets.',
  /** Option of the content source map format setting: `resultSourceMap: 'withKeyArraySelector'` */
  'vision.settings.source-map.format.with-key-array-selector':
    'Array-Elemente nach _key (withKeyArraySelector)',
  /** Title of the settings section about Content Source Maps */
  'vision.settings.source-map.title': 'Content Source Map',
  /** Title of the settings dialog */
  'vision.settings.title': 'Einstellungen',
  /** Empty state of the shared tabs panel */
  'vision.shared.empty':
    'Noch keine geteilten Tabs. Um einen mit allen zu teilen, die dieses dataset verwenden, nutzen Sie „Tab teilen“ im Menü „Weitere Aktionen“ über der Abfrage.',
  /** Shortcut description: close dialogs and menus */
  'vision.shortcuts.close': 'Dialoge und Menüs schließen',
  /** Shortcut description: close the query tab that is showing */
  'vision.shortcuts.close-tab': 'Aktuellen Tab schließen',
  /** Shortcut that lists the functions matching the name being typed in the query editor */
  'vision.shortcuts.complete': 'Funktionsnamen vervollständigen',
  /** Shortcut description: copy the query, or the params while they have focus */
  'vision.shortcuts.copy-query':
    'Die Abfrage kopieren, oder die Parameter, solange sie den Fokus haben',
  /** Shortcut that turns the selected projection, or the one around the cursor, into a custom function */
  'vision.shortcuts.extract-function':
    'Projektion an der Cursorposition in eine Funktion extrahieren',
  /** Shortcut description: run the query */
  'vision.shortcuts.fetch': 'Query ausführen',
  /**
   * Note under the editor shortcuts in the keyboard shortcuts dialog. Tab indents inside the code
   * editors, so the keyboard needs another way out of them
   */
  'vision.shortcuts.leave-editor':
    'Tab rückt in einem Editor ein. Um einen Editor per Tastatur zu verlassen, drücke Esc und dann innerhalb von zwei Sekunden Tab oder Shift+Tab.',
  /** Shortcut description: open a new query tab */
  'vision.shortcuts.new-tab': 'Neuen Tab öffnen',
  /** Shortcut description: move the cursor to the next lint finding in the query editor */
  'vision.shortcuts.next-finding': 'Zum nächsten Lint-Befund springen',
  /** Shortcut description: show the query tab after the current one, the first after the last */
  'vision.shortcuts.next-tab': 'Zum nächsten Tab wechseln',
  /** Shortcut description: reformat the query, or the params JSON while it has focus */
  'vision.shortcuts.prettify': 'Query formatieren oder das Params-JSON, solange es den Fokus hat',
  /** Shortcut description: show the query tab before the current one, the last before the first */
  'vision.shortcuts.previous-tab': 'Zum vorherigen Tab wechseln',
  /**
   * Note under the tab shortcuts in the keyboard shortcuts dialog. Browsers keep VS Code's keys
   * for their own tabs, except in an app window, which has none; `keys` lists them, eg "⌘+N, ⌘+W"
   */
  'vision.shortcuts.tabs-app-window':
    'Die eigenen Tastenkürzel von VS Code für Tabs funktionieren auch in einem installierten App-Fenster: {{keys}}',
  /** Title of the keyboard shortcuts dialog */
  'vision.shortcuts.title': 'Tastenkürzel',
  /** Sidebar item and drawer title for the tabs closed in the last 30 days, which can be reopened */
  'vision.sidebar.closed-tabs': 'Tabs wiederherstellen',
  /** Sidebar toggle: show icons only */
  'vision.sidebar.collapse': 'Seitenleiste einklappen',
  /** Sidebar toggle: show labels next to the icons */
  'vision.sidebar.expand': 'Seitenleiste ausklappen',
  /** Accessible label for the sidebar navigation */
  'vision.sidebar.label': 'Vision-Seitenleiste',
  /** Sidebar item opening the settings dialog */
  'vision.sidebar.settings': 'Einstellungen',
  /** Sidebar item and drawer title for shared tabs, the tabs stored as shared queries */
  'vision.sidebar.shared-queries': 'Geteilte Tabs',
  /** Sidebar item opening the keyboard shortcuts dialog */
  'vision.sidebar.shortcuts': 'Tastenkürzel',
  /** Accessible name of the read-only editor showing the content source map as JSON */
  'vision.source-map.editor': 'Content Source Map, JSON',
  /** Empty state of the content source map panel */
  'vision.source-map.empty': 'Diese Antwort enthält keine Content Source Map.',
  /** Empty state of the content source map panel after "Fetch source map" came back without one */
  'vision.source-map.empty-after-fetch': 'Die Query lieferte keine Content Source Map zurück.',
  /** Button in the content source map panel that runs the query once with a source map */
  'vision.source-map.fetch': 'Source Map abrufen',
  /** Explains the "Fetch source map" button */
  'vision.source-map.fetch.description':
    'Führt die Query einmal mit einer Source Map aus, nur für diesen Tab. Ergebnis und Optionen bleiben unverändert.',
  /** Shown when "Fetch source map" failed; `message` is the error */
  'vision.source-map.fetch.error': 'Die Source Map konnte nicht abgerufen werden: {{message}}',
  /** Explains the "Include content source map" option, next to the button that shows it */
  'vision.source-map.include-hint':
    'Um bei jedem Abruf eine Source Map zu erhalten, aktiviere in den Optionen „Include content source map“. Die Snippets für „Export query“ fordern dann ebenfalls eine an.',
  /** Beside the content source map's view menu, when the map came from "Fetch source map" */
  'vision.source-map.one-off': 'Einmalig abgerufen, bis zum nächsten Abruf',
  /** Button in the content source map panel that opens Options on "Include content source map" */
  'vision.source-map.show-option': 'Option anzeigen',
  /** Accessible label of the divider between the result and the response details panel */
  'vision.split.bottom-panel':
    'Größe des Antwortdetails-Bereichs ändern: Ziehen oder Pfeiltasten verwenden; Pos1 und Ende springen zu den Grenzen, Eingabe setzt zurück',
  /** Accessible label of the divider between the query editor and the params */
  'vision.split.query-params':
    'Größe von Abfrage und Parametern ändern: Ziehen oder Pfeiltasten verwenden; Pos1 und Ende springen zu den Grenzen, Eingabe setzt zurück',
  /** Accessible label of the divider between the query editor and the request details panel */
  'vision.split.request-bottom-panel':
    'Größe des Anfragedetails-Bereichs ändern: Ziehen oder Pfeiltasten verwenden; Pos1 und Ende springen zu den Grenzen, Eingabe setzt zurück',
  /** Accessible label of the divider between the request and response panes */
  'vision.split.request-response':
    'Größe der Anfrage- und Antwortbereiche ändern: Ziehen oder Pfeiltasten verwenden; Pos1 und Ende springen zu den Grenzen, Eingabe setzt zurück',
  /** Toast shown when the tab being shared is the same query as one already shared */
  'vision.tabs.already-shared': 'Dieser Tab ist bereits geteilt',
  /** Accessible label for the button closing a query tab */
  'vision.tabs.close-tab': 'Tab schließen',
  /** Accessible label for the list of query tabs */
  'vision.tabs.label': 'Abfrage-Tabs',
  /** Accessible label for the button opening a new query tab */
  'vision.tabs.new-tab': 'Neuer Tab',
  /**
   * Menu item sharing a tab with everyone using the dataset, or sharing a shared tab again after
   * it changed, and the title of the dialog confirming a first share
   */
  'vision.tabs.share': 'Tab teilen',
  /** Toast shown when sharing a tab failed */
  'vision.tabs.share-failed': 'Der Tab konnte nicht geteilt werden',
  /** Toast shown when a tab was shared */
  'vision.tabs.share-success': 'Tab geteilt',
  /** Toast shown when a shared tab was shared again, replacing what was shared */
  'vision.tabs.share-update-success': 'Geteilter Tab aktualisiert',
  /** Accessible label of the icon marking a tab the user shared */
  'vision.tabs.shared': 'Geteilter Tab',
  /** Toast shown when edits to a shared tab could not be saved, so they are undone */
  'vision.tabs.sync-failed': 'Deine Änderungen am geteilten Tab konnten nicht gespeichert werden',
  /** Placeholder of the input renaming a tab */
  'vision.tabs.title-placeholder': 'Tab-Titel',
  /** Menu item that stops sharing a tab: the tab stays open, only for the user who shared it */
  'vision.tabs.unshare': 'Teilen des Tabs beenden',
  /** Toast shown when unsharing a tab failed */
  'vision.tabs.unshare-failed': 'Das Teilen des Tabs konnte nicht beendet werden',
  /** Toast shown when a tab was unshared */
  'vision.tabs.unshare-success': 'Teilen des Tabs beendet',
  /** Title of a tab whose query is still empty */
  'vision.tabs.untitled': 'Unbenannte Abfrage',
  /** Title the browser shows for the WebMCP tool that lints a query */
  'vision.webmcp.check-query': 'GROQ-Abfrage in Vision prüfen',
  /** Title the browser shows for the WebMCP tool that describes the workspace schema */
  'vision.webmcp.describe-schema': 'Schema in Vision beschreiben',
  /** Title the browser shows for the WebMCP tool that returns a query plan */
  'vision.webmcp.explain-query': 'GROQ-Abfrage in Vision erklären',
  /** Title the browser shows for the WebMCP tool that reads the active Vision tab */
  'vision.webmcp.get-state': 'Geöffneten Vision-Tab lesen',
  /** Title the browser shows for the WebMCP tool that opens a query in a new tab */
  'vision.webmcp.open-query': 'GROQ-Abfrage in Vision öffnen',
  /** Title the browser shows for the WebMCP tool that runs mutations as a dry run */
  'vision.webmcp.preview-mutations': 'Mutationen in Vision in der Vorschau anzeigen',
  /** Title the browser shows for the WebMCP tool that runs a query */
  'vision.webmcp.run-query': 'GROQ-Abfrage in Vision ausführen',
})
