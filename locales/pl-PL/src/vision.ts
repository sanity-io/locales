import {removeUndefinedLocaleResources} from 'sanity'

export default removeUndefinedLocaleResources({
  /** Label for action "Copy to clipboard", tied to the "Query URL" field. Also used for accessibility purposes on button */
  'action.copy-url-to-clipboard': 'Kopiuj do schowka',
  /**
   * Label for deleting a query
   * @deprecated no longer in use
   */
  'action.delete': 'Usuń',
  /**
   * Label for editing a query's title
   * @deprecated no longer in use
   */
  'action.edit-title': 'Edytuj tytuł',
  /**
   * Label for stopping an ongoing listen operation
   * @deprecated no longer in use
   */
  'action.listen-cancel': 'Zatrzymaj',
  /**
   * Label for setting up a listener
   * @deprecated no longer in use
   */
  'action.listen-execute': 'Słuchaj',
  /**
   * Label for query loading table
   * @deprecated no longer in use
   */
  'action.load-queries': 'Załaduj zapytania',
  /**
   * Label for loading a query
   * @deprecated no longer in use
   */
  'action.load-query': 'Załaduj zapytanie',
  /** Label for cancelling an ongoing query */
  'action.query-cancel': 'Anuluj',
  /** Label for executing the query, eg doing a fetch */
  'action.query-execute': 'Pobierz',
  /**
   * Label for saving a query
   * @deprecated no longer in use
   */
  'action.save-personal-copy': 'Zapisz osobistą kopię',
  /**
   * Label for saving a personal query
   * @deprecated no longer in use
   */
  'action.save-personal-query': 'Zapisz jako osobiste',
  /**
   * Label for saving a query
   * @deprecated no longer in use
   */
  'action.save-query': 'Zapisz zapytanie',
  /**
   * Label for saving a shared query
   * @deprecated no longer in use
   */
  'action.save-shared-query': 'Zapisz jako udostępnione',
  /**
   * Label for unsharing a query
   * @deprecated no longer in use
   */
  'action.unshare': 'Cofnij udostępnianie',
  /**
   * Label for updating a query
   * @deprecated no longer in use
   */
  'action.update': 'Aktualizuj',

  /**
   * Label for actions user can take
   * @deprecated no longer in use
   */
  'label.actions': 'Akcje',
  /**
   * Label for all saved queries
   * @deprecated no longer in use
   */
  'label.all': 'Wszystkie',
  /**
   * Label for saved queries that have been edited
   * @deprecated no longer in use
   */
  'label.edited': 'Edytowane',
  /**
   * Some features has a "New" label indicating that the feature was recently introduced.
   * This defines what the text of that label is. Keep it short and sweet.
   * @deprecated no longer in use
   */
  'label.new': 'Nowy',
  /**
   * Label for query type "personal"
   * @deprecated no longer in use
   */
  'label.personal': 'Osobiste',
  /**
   * Label for savedAt date
   * @deprecated no longer in use
   */
  'label.saved-at': 'Zapisano o',
  /**
   * Saved queries
   * @deprecated no longer in use
   */
  'label.saved-queries': 'Zapisane zapytania',
  /** Search queries */
  'label.search-queries': 'Szukaj zapytań',
  /** Share query */
  'label.share': 'Udostępnij',
  /**
   * Label for query type "shared"
   * @deprecated no longer in use
   */
  'label.shared': 'Udostępnione',
  /**
   * Label for saved query type "team"
   * @deprecated no longer in use
   */
  'label.team': 'Zespół',
  /** Label for untitled query fallback */
  'label.untitled-query': 'Bez tytułu',

  /** Error message for when the "Params" input are not a valid json */
  'params.error.params-invalid-json': 'Parametry nie są prawidłowym JSON',
  /** Label for "Params" (parameters) editor/input */
  'params.label': 'Parametry',

  /** Label for 'Column' indicator when there is an error within the query */
  'query.error.column': 'Kolumna',
  /** Label for 'Line' indicator when there is an error within the query */
  'query.error.line': 'Linia',
  /** Extra explanation when a 400 is returned for a release perspective on an old API version */
  'query.error.unsupported-release-perspective':
    'Ta wersja API nie obsługuje złożonych perspektyw. Użyj wersji {{apiVersion}} lub nowszej.',
  /** Extra explanation when a 400 is returned for a variant on an incompatible API version */
  'query.error.unsupported-variant':
    'Ta wersja API nie obsługuje wariantów treści. Użyj {{apiVersion}} lub nowszej.',
  /** Label for "Query" editor/input */
  'query.label': 'Zapytanie',
  /** Label for the "Query URL" field, shown after executing a query, and allows for copying */
  'query.url': 'URL zapytania',

  /** Label for "End to End time" information of the fetched query */
  'result.end-to-end-time-label': 'Czas od początku do końca',
  /** Label for "Execution time" information of the fetched query */
  'result.execution-time-label': 'Czas wykonania',
  /** Label for "Result" explorer/view */
  'result.label': 'Wynik',
  /** Tooltip text shown when the query result is not encodable as CSV */
  'result.save-result-as-csv.not-csv-encodable': 'Wynik nie może być zakodowany jako CSV',
  /**
   * Label for "Save result as" result action
   * @deprecated no longer in use
   */
  'result.save-result-as-format': 'Zapisz wynik jako <SaveResultButtons/>',
  /**
   * "Not applicable" message for when there is no Execution time or End to End time information
   * available for the query (eg when the query has not been executed, or errored)
   */
  'result.timing-not-applicable': 'brak danych',

  /**
   * Query already saved error label
   * @deprecated no longer in use
   */
  'save-query.already-saved': 'Zapytanie już zapisane',
  /** Save error label */
  'save-query.error': 'Błąd podczas zapisywania zapytania',
  /**
   * Save personal copy success label
   * @deprecated no longer in use
   */
  'save-query.personal-copy-success': 'Osobista kopia zapisana',
  /** Warning displayed before sharing a query */
  'save-query.share-warning':
    'Udostępnione zapytania są przechowywane jako dokumenty w Twoim dataset i wliczają się do limitu dokumentów.',
  /**
   * Save shared query success label
   * @deprecated no longer in use
   */
  'save-query.shared-success': 'Udostępnione zapytanie zapisane',
  /**
   * Save success label
   * @deprecated no longer in use
   */
  'save-query.success': 'Zapytanie zapisane',
  /**
   * Save unshared query success label
   * @deprecated no longer in use
   */
  'save-query.unshared-success': 'Zapytanie przeniesione do osobistych',

  /** Label for the "API version" dropdown in settings */
  'settings.api-version-label': 'Wersja API',
  /** Tooltip shown when the API version selector is locked because a variant is selected */
  'settings.api-version-locked-for-variant':
    'Gdy wybrany jest wariant, wersja API musi mieć wartość vX.',
  /**
   * Label for the "Custom API version" input in settings, shown when "other" is chosen as API version
   * @deprecated no longer in use
   */
  'settings.custom-api-version-label': 'Niestandardowa wersja API',
  /** Label for the "Dataset" dropdown in vision settings */
  'settings.dataset-label': 'Dataset',
  /** Error label for when the API version in 'Custom API version' input is invalid */
  'settings.error.invalid-api-version': 'Nieprawidłowa wersja API',
  /**
   * Label for the "other" versions within the "API version" dropdown
   * @deprecated no longer in use
   */
  'settings.other-api-version-label': 'Inne',
  /**
   * Label for the "Perspective" dropdown in vision settings
   * @see {@link https://www.sanity.io/docs/perspectives}
   */
  'settings.perspective-label': 'Perspektywa',
  /**
   * Notification about previewDrafts to drafts rename
   * @deprecated no longer in use
   */
  'settings.perspective.preview-drafts-renamed-to-drafts.description':
    'Perspektywa "<code>previewDrafts</code>" została przemianowana na "<code>drafts</code>" i jest teraz przestarzała. Ta zmiana obowiązuje dla wszystkich wersji z obsługą perspektyw (>= v2021-03-25).',
  /**
   * Call to action to read the docs related to "Perspectives"
   * @deprecated no longer in use
   */
  'settings.perspectives.action.docs-link': 'Czytaj dokumentację',
  /** Option for selecting default perspective */
  'settings.perspectives.default': 'Brak perspektywy (domyślne API)',
  /**
   * Description for popover that explains what "Perspectives" are
   * @deprecated no longer in use
   */
  'settings.perspectives.description':
    'Perspektywy pozwalają na uruchomienie zapytania względem różnych "widoków" zawartości w twoim zbiorze danych',
  /**
   * Description for upcoming default perspective change
   * @deprecated no longer in use
   */
  'settings.perspectives.new-default.description':
    'Domyślna perspektywa zmieni się z "<code>raw</code>" na "<code>published</code>" w nadchodzącej wersji API. Proszę zapoznać się z dokumentacją, aby uzyskać więcej szczegółów.',
  /**
   * Label for the pinned release perspective
   * @deprecated no longer in use
   */
  'settings.perspectives.pinned-release-label': 'Przypięte wydanie',
  /** Label for the scheduled drafts perspective */
  'settings.perspectives.scheduled-drafts': 'Zaplanowane wersje robocze',
  /**
   * Title for popover that explains what "Perspectives" are
   * @deprecated no longer in use
   */
  'settings.perspectives.title': 'Perspektywy',

  /** Tooltip and accessible label of the `…` buttons that open a menu of more actions */
  'vision.actions.more': 'Więcej akcji',
  /** Tooltip line of every control that calls Sanity Agent Actions, which bills AI credits */
  'vision.agent-actions.credits': 'Zużywa jeden kredyt AI na zapytanie',
  /** Under an Agent Actions control: the organization's AI credits balance this month */
  'vision.ai-credits.balance': 'Pozostało {{balance}} z {{quota}} kredytów AI w tym miesiącu.',
  /** Under an Agent Actions control: the credits used beyond the plan's monthly quota */
  'vision.ai-credits.deficit':
    'W tym miesiącu zużyto {{used}} kredytów AI, czyli o {{deficit}} więcej niż wliczone {{quota}}.',
  /** Body of the out-of-credits card, with the credits used and the plan's monthly quota */
  'vision.ai-credits.limit.description':
    'Twoja organizacja zużyła w tym miesiącu {{used}} z {{quota}} kredytów AI, dlatego Sanity Agent Actions są wstrzymane do przyszłego miesiąca lub do podniesienia limitu wydatków.',
  /** Body of the out-of-credits card when the usage and the quota are unknown */
  'vision.ai-credits.limit.description-unknown':
    'Twoja organizacja osiągnęła limit wydatków na kredyty AI, dlatego Sanity Agent Actions są wstrzymane do przyszłego miesiąca lub do podniesienia limitu.',
  /** Body of the out-of-credits card where a bigger plan comes with more credits */
  'vision.ai-credits.limit.description-upgrade':
    'Twoja organizacja zużyła w tym miesiącu {{used}} z {{quota}} kredytów AI zawartych w planie, dlatego Sanity Agent Actions są wstrzymane do przyszłego miesiąca lub do zmiany planu na wyższy.',
  /** Body of the out-of-credits card where a bigger plan comes with more credits, when the usage and the quota are unknown */
  'vision.ai-credits.limit.description-upgrade-unknown':
    'Twoja organizacja zużyła w tym miesiącu wszystkie kredyty AI zawarte w planie, dlatego Sanity Agent Actions są wstrzymane do przyszłego miesiąca lub do zmiany planu na wyższy.',
  /** Link in the out-of-credits card to the documentation of AI credits */
  'vision.ai-credits.limit.learn-more': 'Jak działają kredyty AI',
  /** Button in the out-of-credits card leading to the organization's spending limits in Manage */
  'vision.ai-credits.limit.manage': 'Zarządzaj kredytami AI',
  /** Title of the card shown where the organization is out of AI credits */
  'vision.ai-credits.limit.title': 'Brak kredytów AI',
  /** Button in the out-of-credits card opening the upsell dialog for a plan with more AI credits */
  'vision.ai-credits.limit.upgrade': 'Zmień plan na wyższy',
  /** Link after the AI credits note, to the organization's AI usage in Manage */
  'vision.ai-credits.usage': 'Użycie AI',
  /** Under an Agent Actions control: the credits used, on a plan without a quota */
  'vision.ai-credits.used': 'W tym miesiącu zużyto {{used}} kredytów AI.',
  /** Button in the request column's action bar naming the API version requests go out with */
  'vision.api-version.button': 'API {{version}}',
  /** The API version button while queries go through the API CDN */
  'vision.api-version.button-cdn': 'API CDN {{version}}',
  /** The API version button while the "Other" API version input holds an unfinished version */
  'vision.api-version.button-invalid': 'Niedokończona wersja API',
  /** Tooltip of the API version button */
  'vision.api-version.tooltip':
    'Zapytania są wykonywane w wersji API {{version}}. Wybierz, aby zmienić ją w Opcjach.',
  /** Tooltip of the API version button while queries go through the API CDN */
  'vision.api-version.tooltip-cdn':
    'Zapytania są wykonywane przez API CDN w wersji API {{version}}. Wybierz, aby zmienić ją w Opcjach.',
  /**
   * Tooltip of the API version button while the API CDN is asked for but the perspective, as the
   * perspective select names it, keeps queries on the API
   */
  'vision.api-version.tooltip-cdn-blocked':
    'Zapytania są wykonywane przez API w wersji API {{version}}, a nie przez API CDN: nie obsługuje ono perspektywy {{perspective}}. Wybierz, aby zmienić to w Opcjach.',
  /** Tooltip of the API version button while the "Other" input holds an unfinished version */
  'vision.api-version.tooltip-invalid':
    'Wersja API w Opcjach jest niedokończona, więc nic nie można pobrać, dopóki nie zostanie uzupełniona.',
  /** Tooltip of the API version button while a selected variant forces the variants API version */
  'vision.api-version.tooltip-locked':
    'Zapytania są wykonywane w wersji API {{version}}, której wymaga wybrany wariant.',
  /**
   * Tooltip of the API version button while the API version is too old for the tab's perspective,
   * which is left off the queries; the perspective is named as the perspective select names it
   */
  'vision.api-version.tooltip-perspective-not-sent':
    'Zapytania są wykonywane w wersji API {{version}} bez perspektywy {{perspective}}, której ta wersja nie obsługuje. Wybierz, aby zobaczyć dlaczego, w Opcjach.',
  /** When a tab in the Restore tabs drawer was closed; `date` is the date and time */
  'vision.closed-tabs.closed-at': 'Zamknięto {{date}}',
  /** Menu item deleting a tab from the Restore tabs drawer for good */
  'vision.closed-tabs.delete': 'Usuń trwale',
  /** Empty state of the Restore tabs drawer */
  'vision.closed-tabs.empty':
    'Brak zamkniętych kart. Zamknięte karty są przechowywane tutaj przez 30 dni.',
  /** Menu item reopening a tab from the Restore tabs drawer */
  'vision.closed-tabs.restore': 'Przywróć kartę',
  /** Copy button of a pane header, for a moment after it copied */
  'vision.copied': 'Skopiowano',
  /** Label of the document after the change in the Delta panel */
  'vision.delta.after': 'Po',
  /** Label of the document before the change in the Delta panel */
  'vision.delta.before': 'Przed',
  /** What the Delta panel does */
  'vision.delta.description':
    'Uruchamia zapytanie w trybie delta, tak jak robią to webhooki, listenery i Sanity Functions oparte na GROQ: before() i after() to dokument przed zmianą i po niej, @ to dokument po zmianie, a delta::changedAny() porównuje je ze sobą. Działa w przeglądarce z użyciem groq-js. Pusta strona oznacza brak dokumentu: zmiana go tworzy lub usuwa.',
  /** Label of the document ID field in the Delta panel */
  'vision.delta.document-id': 'ID dokumentu',
  /** Shown when there is a query but no documents to compare */
  'vision.delta.empty': 'Wczytaj historię dokumentu albo wpisz dokumenty w polach Przed i Po.',
  /** Shown when the query fails in delta mode */
  'vision.delta.failed': 'Nie udało się uruchomić zapytania w trybie delta: {{message}}',
  /** Shown when the After document is not valid JSON */
  'vision.delta.invalid-after': 'Pole Po nie zawiera prawidłowego JSON-a: {{message}}',
  /** Shown when the Before document is not valid JSON */
  'vision.delta.invalid-before': 'Pole Przed nie zawiera prawidłowego JSON-a: {{message}}',
  /** Button loading the document's revisions from the History API */
  'vision.delta.load': 'Wczytaj historię',
  /** Shown when the history could not be loaded */
  'vision.delta.load-failed': 'Nie udało się wczytać historii: {{message}}',
  /** A delta filter that is true for the change */
  'vision.delta.matches':
    'Pasuje: webhook lub funkcja z tym filtrem zostanie uruchomiona dla tej zmiany.',
  /** A delta filter that is false for the change */
  'vision.delta.no-match':
    'Nie pasuje: webhook lub funkcja z tym filtrem nie zostanie uruchomiona dla tej zmiany.',
  /** Shown while the query or its params cannot be sent */
  'vision.delta.no-request': 'Popraw zapytanie i jego parametry, aby uruchomić je w trybie delta.',
  /** Heading of the delta result */
  'vision.delta.result': 'Wynik',
  /** The After choice for a change that deletes the document */
  'vision.delta.revision.none-after': 'Nic: zmiana usuwa dokument',
  /** The Before choice for a change that creates the document */
  'vision.delta.revision.none-before': 'Nic: zmiana tworzy dokument',
  /** A revision in the Before and After lists */
  'vision.delta.revision.option': '{{time}} · {{revision}}',
  /** Accessible label for the button that closes the sidebar drawer */
  'vision.drawer.close': 'Zamknij panel',
  /** Button under the query editor that opens the bar changing the query as described */
  'vision.edit.button': 'Edytuj',
  /** Explanation under the edit query field */
  'vision.edit.description':
    'Sanity Agent Actions zmieniają GROQ zgodnie z Twoim opisem, uwzględniając typy dokumentów, a Content Lake sprawdza każdą próbę; każda próba zużywa jeden kredyt AI. Zastępuje to zapytanie na tej karcie i uruchamia je; cofnięcie w edytorze przywraca poprzednie zapytanie.',
  /** Shown when the query could not be changed, above the reason */
  'vision.edit.failed': 'Nie udało się zmienić zapytania',
  /** Accessible label of the description field in the edit query bar */
  'vision.edit.label': 'Jak zmienić zapytanie?',
  /** Placeholder of the description field in the edit query bar */
  'vision.edit.placeholder': 'Pobierz też imię autora i pokaż tylko opublikowane wpisy',
  /** Shown while the first attempt at the changed query is written */
  'vision.edit.progress': 'Zmienianie zapytania…',
  /** Button changing the query */
  'vision.edit.submit': 'Edytuj',
  /** The Copy button in the corner of the query and params editors, for a few seconds after a copy */
  'vision.editor.copied': 'Skopiowano',
  /** Button in the corner of the query and params editors that reformats their text */
  'vision.editor.format': 'Formatuj',
  /** Explanation at the top of the Explain panel */
  'vision.explain.description':
    'Plan zapytania pokazuje, jak Content Lake wykonuje zapytanie: co odczytuje, filtruje i sortuje podczas odczytu oraz co zostaje na dalsze kroki. Przycisk „Wyjaśnij mi to” sprawia, że Sanity Agent Actions opisują zapytanie prostymi słowami, oceniają, czy działa dobrze, i podpowiadają, jak je ulepszyć, co zużywa jeden kredyt AI.',
  /** Explanation at the top of the Explain panel when the AI explanation is switched off */
  'vision.explain.description-plan':
    'Plan zapytania pokazuje, jak Content Lake wykonuje zapytanie: co odczytuje, filtruje i sortuje podczas odczytu oraz co zostaje na dalsze kroki.',
  /** Toggle under the explanation showing how the query plan runs the query, step by step */
  'vision.explain.details': 'Jak działa, ze szczegółami',
  /** Shown in the Explain panel while the query is empty */
  'vision.explain.empty': 'Napisz zapytanie, aby je wyjaśnić.',
  /** Button in the Explain panel asking Agent Actions to explain the query and its plan */
  'vision.explain.explain': 'Wyjaśnij mi to',
  /** Shown when the explanation could not be written */
  'vision.explain.failed': 'Nie udało się wyjaśnić zapytania: {{message}}',
  /** Button under the explanation's suggestions that has Agent Actions make them to the query */
  'vision.explain.improve': 'Ulepsz zapytanie',
  /** Explanation under the Improve query button */
  'vision.explain.improve.description':
    'Sanity Agent Actions wprowadzają te zmiany w GROQ, uwzględniając typy dokumentów, a Content Lake sprawdza każdą próbę; każda próba zużywa jeden kredyt AI. Zastępuje to zapytanie na tej karcie i uruchamia je; cofnięcie w edytorze przywraca poprzednie zapytanie.',
  /** Shown when the query could not be improved, above the reason */
  'vision.explain.improve.failed': 'Nie udało się ulepszyć zapytania',
  /** Shown while the first attempt at the improved query is written */
  'vision.explain.improve.progress': 'Ulepszanie zapytania…',
  /** A count the index computes without reading the documents */
  'vision.explain.insight.aggregate': 'Policzone w indeksie, bez odczytywania dokumentów.',
  /** A subquery the plan runs once for all documents */
  'vision.explain.insight.batched-subquery':
    'Podzapytanie jest wykonywane raz dla wszystkich dokumentów, w jednym zbiorczym pobraniu, a nie osobno dla każdego dokumentu.',
  /** Part of the filter runs in memory; the expression follows */
  'vision.explain.insight.filter-in-memory':
    'Część filtra jest wykonywana w pamięci, po odczycie: każdy dokument przepuszczony przez indeks jest najpierw odczytywany, co na dużych datasetach jest wolne. Złączenia (->) i funkcje w filtrze nie mogą korzystać z indeksu.',
  /** The in-memory filter when the verdict is that the query cannot be faster */
  'vision.explain.insight.filter-in-memory.cannot-improve':
    'Część filtra jest wykonywana w pamięci, po odczytaniu dokumentów. Tyle pracy wymagają te dane i nie ma szybszego sposobu.',
  /** The index sorts and limits while reading */
  'vision.explain.insight.index-sort-limit':
    'Indeks sortuje i ogranicza dokumenty podczas ich odczytu.',
  /** The plan slices in memory */
  'vision.explain.insight.slice-in-memory':
    'Wycinek jest pobierany w pamięci po odczycie, a nie jako limit podczas odczytu.',
  /** The in-memory slice when the verdict is that the query cannot be faster */
  'vision.explain.insight.slice-in-memory.cannot-improve':
    'Wycinek jest pobierany w pamięci, po odczycie. Tyle pracy wymagają te dane i nie ma szybszego sposobu.',
  /** The plan sorts in memory */
  'vision.explain.insight.sort-in-memory':
    'Sortowanie odbywa się w pamięci, po odczytaniu wszystkich dopasowań. Sortuj według atrybutów, według których może sortować indeks.',
  /** The in-memory sort when the verdict is that the query cannot be faster */
  'vision.explain.insight.sort-in-memory.cannot-improve':
    'Sortowanie odbywa się w pamięci, po odczytaniu wszystkich dopasowań. Tyle pracy wymagają te dane i nie ma szybszego sposobu.',
  /** Link under the plan insights to the guide on fast queries */
  'vision.explain.insights.guide': 'Wysoka wydajność GROQ',
  /** Heading of the plan insights in the Explain panel */
  'vision.explain.insights.title': 'Co zwraca uwagę',
  /** Shown in the Explain panel while there is a query but an option, the API version, is unfinished */
  'vision.explain.invalid-options': 'Popraw wersję API w Opcjach, aby wyjaśnić zapytanie.',
  /** Shown in the Explain panel while there is a query but the params are not valid */
  'vision.explain.invalid-params': 'Popraw błędy w Parametrach, aby wyjaśnić zapytanie.',
  /** Button in the Explain panel fetching the query plan */
  'vision.explain.plan': 'Pokaż plan zapytania',
  /** Shown when the query plan could not be fetched */
  'vision.explain.plan-failed': 'Nie udało się pobrać planu zapytania: {{message}}',
  /** Heading of the query plan in the Explain panel */
  'vision.explain.plan-title': 'Plan zapytania',
  /** Heading of the explanation's list of changes that would make the query faster */
  'vision.explain.suggestions.title': 'Oto sposoby na ulepszenie zapytania',
  /** Verdict of an explanation: the query does slow work, but there is no faster way to get its data */
  'vision.explain.verdict.cannot-improve':
    'To zapytanie wymaga trochę pracy, ale tak naprawdę nie ma szybszego sposobu na pobranie tych danych',
  /** Verdict of an explanation: a change to the query would make it faster */
  'vision.explain.verdict.improvable': 'To zapytanie może być szybsze',
  /** Verdict of an explanation: the query runs well as it is */
  'vision.explain.verdict.performant': 'To dobre, szybkie zapytanie',
  /** Toast shown after a code snippet was copied */
  'vision.export-query.copied': 'Fragment kodu skopiowany do schowka',
  /** Label for the button that copies a code snippet */
  'vision.export-query.copy': 'Kopiuj fragment kodu',
  /** Label for the button that copies every file of a code snippet, each under a comment with its path */
  'vision.export-query.copy-all': 'Kopiuj wszystkie pliki',
  /** Accessible label and tooltip of the icon button in a file's header that copies that file */
  'vision.export-query.copy-file': 'Kopiuj plik',
  /** Explanation at the top of the export query dialog */
  'vision.export-query.description':
    'Uruchom to zapytanie poza studiem za pomocą jednego z tych fragmentów kodu.',
  /** Note under the curl snippet when the query is sent as a request body rather than in the URL */
  'vision.export-query.post-body-note':
    'Zapytanie i parametry mają łącznie {{size}} znaków jako parametry wyszukiwania; od {{limit}} znaków @sanity/client wysyła je jako treść JSON, a nie w adresie URL, więc fragment kodu robi to samo.',
  /** Title of the dialog that exports the query as code snippets */
  'vision.export-query.title': 'Eksportuj zapytanie',
  /** Note under a snippet that reads an API token, because its perspective includes drafts or releases */
  'vision.export-query.token-env-note':
    'Perspektywa {{perspective}} zwraca wersje robocze lub wersje wydań, które może odczytać tylko uwierzytelnione żądanie. Ustaw SANITY_API_TOKEN na token z dostępem do odczytu, wyłącznie na serwerze.',
  /** Toast shown after the generated code was copied */
  'vision.export-types.copied': 'Kod skopiowany do schowka',
  /** Label for the button that copies the generated code */
  'vision.export-types.copy': 'Kopiuj kod',
  /** Shown in the types dialog when there is neither a schema evaluation nor a result */
  'vision.export-types.empty':
    'Najpierw pobierz zapytanie, aby istniał wynik, z którego można wywnioskować typy.',
  /** Why the workspace schema could not be used for the types; shown under the result fallback note */
  'vision.export-types.schema-unavailable':
    'Nie można użyć schematu przestrzeni roboczej dla tego zapytania: {{message}}',
  /** Note shown when the types were derived from the fetched result instead of the schema */
  'vision.export-types.source.result':
    'Wywnioskowano z pobranego wyniku, ponieważ nie można było przetworzyć zapytania względem schematu przestrzeni roboczej.',
  /** Note shown when the types were derived from the workspace schema */
  'vision.export-types.source.schema':
    'Wywnioskowano ze schematu przestrzeni roboczej, tak samo jak robi to sanity typegen.',
  /** Shown when the schema cannot be evaluated and the shown result belongs to an older query */
  'vision.export-types.stale-result':
    'Wyświetlony wynik został pobrany dla innego zapytania lub parametrów. Najpierw pobierz bieżące zapytanie, aby istniał wynik, z którego można wywnioskować typy.',
  /** Title of the dialog exporting TypeScript types for the result */
  'vision.export-types.title-typescript': 'Eksportuj TypeScript',
  /** Title of the dialog exporting a Zod schema for the result */
  'vision.export-types.title-zod': 'Eksportuj Zod',
  /** Button of a library function the query does not declare, which declares it at the top */
  'vision.functions.add': 'Dodaj do zapytania',
  /** Shown on a library function the query declares the same way */
  'vision.functions.declared': 'W tym zapytaniu',
  /** Lint action on a call of a library function the query does not declare */
  'vision.functions.editor.add-from-library': 'Zadeklaruj',
  /** Note in a function's hover documentation: the API version it needs */
  'vision.functions.editor.api-version': 'Wymaga wersji API {{version}} lub nowszej',
  /** Detail of a completion for a custom function the query declares */
  'vision.functions.editor.completion-declared': 'w tym zapytaniu',
  /** Detail of a completion for a library function, which declares it too */
  'vision.functions.editor.completion-library': 'z Twojej biblioteki',
  /** Note in the hover documentation of a custom function the query declares */
  'vision.functions.editor.declared-on': 'Funkcja niestandardowa, zadeklarowana w wierszu {{line}}',
  /** Note in the hover documentation of the functions that only work in delta mode */
  'vision.functions.editor.delta-only':
    'Działa tylko w trybie delta, w którym webhooki i Sanity Functions uruchamiają swoje filtry',
  /** Button over a selected projection in the query editor, turning it into a custom function */
  'vision.functions.editor.extract': 'Wyodrębnij do funkcji',
  /** Note in the hover documentation of a library function the query does not declare */
  'vision.functions.editor.in-library':
    'W Twojej bibliotece funkcji, niezadeklarowana w tym zapytaniu',
  /** Link at the end of a built-in function's hover documentation */
  'vision.functions.editor.reference': 'Dokumentacja funkcji GROQ',
  /** Explanation under the library heading in the Functions panel */
  'vision.functions.library.description':
    'Przechowywane w tej przeglądarce dla każdego datasetu projektu. Podpowiedzi uwzględniają te funkcje, a lint proponuje zadeklarowanie funkcji wywoływanej w zapytaniu.',
  /** Shown in the Functions panel while the library is empty */
  'vision.functions.library.empty':
    'Zapisz funkcję zadeklarowaną w zapytaniu, aby używać jej w innych zapytaniach.',
  /** Heading of the functions library in the Functions panel */
  'vision.functions.library.title': 'Biblioteka',
  /** Shown in the Functions panel while the query declares no custom functions */
  'vision.functions.query.empty':
    'Zadeklaruj funkcje niestandardowe na początku zapytania albo umieść kursor w projekcji, np. author->{name}, i naciśnij przycisk wyodrębniania nad edytorem ({{shortcut}}).',
  /** Heading of the functions the query declares in the Functions panel */
  'vision.functions.query.title': 'W tym zapytaniu',
  /** Removes a function from the library */
  'vision.functions.remove': 'Usuń z biblioteki',
  /** Button of a library function the query declares differently, which puts the library's version in */
  'vision.functions.replace': 'Zastąp w zapytaniu',
  /** Accessible name of a declared function in the Functions panel, which selects it in the editor */
  'vision.functions.reveal': 'Pokaż {{name}} w edytorze',
  /** Button of a function the query declares that is not in the library yet */
  'vision.functions.save': 'Zapisz w bibliotece',
  /** Shown on a function the query declares the way the library has it */
  'vision.functions.saved': 'Zapisano',
  /** Button of a function the query declares differently from the library's version */
  'vision.functions.update': 'Zaktualizuj bibliotekę',
  /** Button over the query editor that opens the bar writing a query from a description */
  'vision.generate.button': 'Generuj',
  /** Closes the generate query bar */
  'vision.generate.close': 'Zamknij',
  /** Explanation under the generate query field */
  'vision.generate.description':
    'Sanity Agent Actions piszą zapytanie GROQ na podstawie Twojego opisu i typów dokumentów, a Content Lake sprawdza każdą próbę; każda próba zużywa jeden kredyt AI. Zapytanie zastępuje zapytanie z tej karty i jest uruchamiane; cofnięcie w edytorze przywraca poprzednie zapytanie.',
  /** Shown when no query could be generated, above the reason */
  'vision.generate.failed': 'Nie udało się wygenerować zapytania',
  /** Accessible label of the description field in the generate query bar */
  'vision.generate.label': 'Co powinno pobierać zapytanie?',
  /** Opens the last rejected attempt, without running it, to fix it by hand */
  'vision.generate.open-anyway': 'Otwórz ostatnią próbę',
  /** Placeholder of the description field in the generate query bar */
  'vision.generate.placeholder':
    '10 najnowszych autorów, posortowanych według nazwiska, a następnie imienia',
  /** Shown while the first attempt at a query is written */
  'vision.generate.progress': 'Pisanie zapytania…',
  /** Shown while a rejected attempt is retried */
  'vision.generate.progress-retry': 'Poprawianie zapytania (próba {{attempt}} z {{max}})…',
  /** Button generating the query */
  'vision.generate.submit': 'Generuj',
  /** Link at the bottom of a help popover, to the docs page about what it explains */
  'vision.help.read-docs': 'Przeczytaj dokumentację',
  /** Heading of the explanation summary an AI improvement of the query followed, in the history */
  'vision.history.ai.explanation': 'Wyjaśnienie',
  /** In a history entry, what the AI was asked when it fitted the query to the document list */
  'vision.history.ai.fit-document-list':
    'Poproszono o zmianę zapytania, aby widok Dokumenty mógł wyświetlić jego wynik',
  /** Heading of the lint findings Fix with AI was asked to fix, in the history */
  'vision.history.ai.lint-findings': 'Wyniki lintowania',
  /** Where a lint finding Fix with AI was asked to fix is, in the history */
  'vision.history.ai.lint-location': 'Wiersz {{line}}, kolumna {{column}}',
  /** Heading of the description the user wrote for Generate query or Edit with AI, in the history */
  'vision.history.ai.prompt': 'Prompt',
  /** Heading of the explanation's suggestions an AI improvement made, in the history */
  'vision.history.ai.suggestions': 'Sugestie',
  /** Badge on a history entry the API CDN answered */
  'vision.history.cdn': 'API CDN',
  /** Badge on a history entry the API CDN answered from its cache */
  'vision.history.cdn-cache-hit': 'Trafienie w pamięć podręczną CDN',
  /** A history entry whose result differs from the previous result, which is no longer kept */
  'vision.history.changed': 'Zmieniono',
  /**
   * Toggle on a history entry that shows how its request and result differ from the previous
   * successful fetch
   */
  'vision.history.changes': 'Zmiany',
  /** Shown instead of the changes when they could not be loaded or rendered */
  'vision.history.changes-failed': 'Nie udało się wyświetlić zmian.',
  /** Button retrying to show the changes of a history entry */
  'vision.history.changes-retry': 'Spróbuj ponownie',
  /** Above the changes of a history entry: the fetch they are compared with */
  'vision.history.compared-with': 'Porównano z pobraniem z {{time}}',
  /**
   * Label of the diff of the GROQ query in the changes of a history entry an AI action wrote: the
   * query the action started from, and the one it wrote
   */
  'vision.history.diff.ai-query': 'Zapytanie przed i po AI',
  /** Label of the diff of the GROQ params in a history entry's changes */
  'vision.history.diff.params': 'Parametry',
  /** Label of the diff of the GROQ query in a history entry's changes */
  'vision.history.diff.query': 'Zapytanie',
  /** Instead of the query diff, when the two queries only differ in whitespace and line breaks */
  'vision.history.diff.query-formatting-only': 'Zmieniło się tylko formatowanie',
  /** Label of the diff of the query result in a history entry's changes */
  'vision.history.diff.result': 'Wynik',
  /**
   * Label of the diff of the request URL in a history entry's changes: the API host, version and
   * dataset, and options such as the perspective
   */
  'vision.history.diff.url': 'Adres URL żądania',
  /** Empty state of the history panel */
  'vision.history.empty': 'Nic jeszcze nie pobrano',
  /** Status label for a failed fetch in the history */
  'vision.history.failed': 'Niepowodzenie',
  /** Button putting the hidden fields back into the diff out of a history entry's changes */
  'vision.history.hide-hidden': 'Ukryj je',
  /** Next to a history entry's changes: the fields the diff leaves out */
  'vision.history.hiding': 'Ukrywanie: {{fields}}',
  /** A history entry whose result only differs from the previous one in hidden fields */
  'vision.history.only-hidden-changed': 'Zmieniły się tylko ukryte pola',
  /** History reason: Edit with AI changed the tab's query as the user described, and ran it */
  'vision.history.reason.ai.edit': 'Edytowano z AI',
  /** History reason: AI rewrote the query so its result lists documents, and ran it */
  'vision.history.reason.ai.fit-document-list': 'Zaktualizowano pod listę dokumentów z AI',
  /** History reason: Fix with AI in the Lint panel fixed the query's lint findings, and ran it */
  'vision.history.reason.ai.fix-lint': 'Problemy lintera naprawione z AI',
  /** History reason: Generate query wrote a query from the user's description, and ran it */
  'vision.history.reason.ai.generate': 'Wygenerowano z AI',
  /** History reason: Improve query made the explanation's suggestions to the query, and ran it */
  'vision.history.reason.ai.improve': 'Ulepszono z AI na podstawie wyjaśnienia',
  /** History reason: a tab opened with a generated query fetched it */
  'vision.history.reason.generated': 'Wygenerowane zapytanie',
  /** History reason: a link to the tool named a query URL, which opened in a tab and ran */
  'vision.history.reason.link': 'Otwarto link',
  /** History reason: a live event matched the query's sync tags */
  'vision.history.reason.live': 'Aktualizacja na żywo',
  /** History reason: the live connection asked every client to refetch */
  'vision.history.reason.live-restart': 'Połączenie na żywo zostało uruchomione ponownie',
  /** History reason: a saved query was loaded into a tab that refetches automatically */
  'vision.history.reason.load': 'Wczytano zapytanie',
  /** History reason: the fetch button was pressed */
  'vision.history.reason.manual': 'Przycisk pobierania',
  /** History reason: dataset, API version or perspective changed while refetching automatically */
  'vision.history.reason.options': 'Zmieniono opcje',
  /** History reason: a query URL was pasted into the tab, which runs it */
  'vision.history.reason.paste': 'Wklejony adres URL',
  /** History reason: a tab that refetches automatically was opened again, or the studio reloaded */
  'vision.history.reason.resume': 'Wznowiono automatyczne pobieranie',
  /** History reason: the keyboard shortcut was used */
  'vision.history.reason.shortcut': 'Skrót klawiszowy',
  /** A history entry whose result is the same as the previous result, for a changed request */
  'vision.history.same-result': 'Ten sam wynik',
  /** Button showing the hidden fields in a history entry's changes */
  'vision.history.show-hidden': 'Pokaż je',
  /** Next to a history entry's changes while the hidden fields are shown */
  'vision.history.showing-hidden': 'Wyświetlanie: {{fields}}, domyślnie ukryte',
  /** A history entry whose result, or the previous one, is too large to compare */
  'vision.history.too-large': 'Zbyt duże do porównania',
  /** A history entry whose result is the same as the previous result */
  'vision.history.unchanged': 'Brak zmian',
  /** Shown in the Lint panel while the query has no lint findings */
  'vision.lint.empty':
    'Brak uwag lintera. Problemy wykryte przez linter GROQ w zapytaniu są wyświetlane tutaj podczas pisania; wybierz jeden, aby zaznaczyć go w edytorze.',
  /** Button in the Lint panel that fixes the listed problems with Agent Actions */
  'vision.lint.fix': 'Napraw za pomocą AI',
  /** Shown when the lint problems could not be fixed, above the reason */
  'vision.lint.fix.failed': 'Nie udało się naprawić problemów',
  /** Opens the last rejected fix, without running it, to finish by hand */
  'vision.lint.fix.open-anyway': 'Otwórz ostatnią próbę',
  /** Shown while the fixed query is written */
  'vision.lint.fix.progress': 'Naprawianie zapytania…',
  /** Button in the Lint panel when every listed problem has a suggestion, which it writes in place without Agent Actions */
  'vision.lint.fix.suggestions': 'Zastosuj sugestie',
  /** Where a lint finding sits in the query, shown under its message */
  'vision.lint.position': 'Wiersz {{line}}, kolumna {{column}}',
  /** Where a lint finding caused by a param's value is: the param, and the item in it (`type`, `types[1]`) */
  'vision.lint.position-param': 'Parametry · {{param}}',
  /** Severity badge of a lint finding */
  'vision.lint.severity.error': 'Błąd',
  /** Severity badge of a lint finding */
  'vision.lint.severity.hint': 'Wskazówka',
  /** Severity badge of a lint finding */
  'vision.lint.severity.info': 'Informacja',
  /** Severity badge of a lint finding */
  'vision.lint.severity.warning': 'Ostrzeżenie',
  /** Lint action writing the type, field or operator a schema finding suggests */
  'vision.lint.use-suggestion': 'Użyj {{suggestion}}',
  /** Button in the request column's action bar that refetches automatically */
  'vision.live.button': 'Pobieranie na żywo',
  /** Tooltip of the Live button while automatic refetching is off */
  'vision.live.button.start': 'Pobieraj ponownie, gdy dokumenty w wyniku się zmienią',
  /** Tooltip of the Stop live button, while the tab refetches automatically */
  'vision.live.button.stop':
    'Przestań pobierać, gdy dokumenty w wyniku się zmienią. Pobieranie nadal działa na żądanie, dla wyników, na które zmiana dokumentów nie wpływa, jak now()',
  /** Error shown when the live connection breaks */
  'vision.live.error': 'Aktualizacje na żywo zostały rozłączone: {{message}}',
  /** The Live fetch button while the tab refetches automatically, stopping it */
  'vision.live.stop': 'Zatrzymaj na żywo',
  /** Button in the Mutate panel adding a mutation to the list */
  'vision.mutate.add': 'Dodaj mutację',
  /** Adds a mutation creating a document, with the type of the result's first document */
  'vision.mutate.add.create': 'Utwórz dokument',
  /** Adds a mutation deleting a document, its ID to fill in */
  'vision.mutate.add.delete': 'Usuń dokument',
  /** Adds a mutation deleting the documents of the shown result */
  'vision.mutate.add.delete-result': 'Usuń dokumenty z wyniku',
  /** Adds a mutation patching a document, its ID to fill in */
  'vision.mutate.add.patch': 'Zmodyfikuj dokument',
  /** Adds a mutation patching the documents of the shown result */
  'vision.mutate.add.patch-result': 'Zmodyfikuj dokumenty z wyniku',
  /** Shown once the mutations were applied */
  'vision.mutate.applied':
    'Zastosowano w dataset {{dataset}} w transakcji {{transactionId}}. Liczba zmienionych dokumentów: {{count}}.',
  /** Button applying the mutations a dry run showed */
  'vision.mutate.apply': 'Zastosuj w {{dataset}}',
  /** Heading of the error shown when applying the mutations failed */
  'vision.mutate.apply-failed': 'Nie zastosowano mutacji',
  /** Next to Apply while the mutations as they are have had no dry run */
  'vision.mutate.apply-needs-preview':
    'Zastosowanie wysyła to, co pokazał test: najpierw go uruchom.',
  /** Option giving array items without a _key one */
  'vision.mutate.auto-keys': 'Dodaj _key do elementów tablicy, które go nie mają',
  /** Under the option giving array items a _key */
  'vision.mutate.auto-keys.description':
    'Studio potrzebuje go w każdym elemencie tablicy, aby można było go edytować.',
  /** Button showing a document's changes in the dry run */
  'vision.mutate.changes': 'Zmiany',
  /** Shown instead of a document's changes when they could not be loaded or rendered */
  'vision.mutate.changes-failed': 'Nie można wyświetlić zmian.',
  /** Button retrying to show a document's changes */
  'vision.mutate.changes-retry': 'Spróbuj ponownie',
  /** What the Mutate panel does */
  'vision.mutate.description':
    'Zapisuj mutacje w takiej postaci, jakiej oczekuje Mutations API, w formie listy: create, createOrReplace, createIfNotExists, delete i patch, według ID lub zapytania GROQ. Test (dry run) pokazuje, co mutacje zrobiłyby z każdym dokumentem, niczego nie zmieniając; Zastosuj zapisuje je następnie w dataset w jednej transakcji, z użyciem Twojego konta.',
  /** What the API says went wrong with one of the mutations */
  'vision.mutate.failure-item': 'Mutacja {{index}}: {{message}}',
  /** Tooltip and accessible label of the button opening the generate mutations field */
  'vision.mutate.generate.button': 'Generuj mutacje',
  /** Explanation under the generate mutations field */
  'vision.mutate.generate.description':
    'Sanity Agent Actions piszą mutacje na podstawie Twojego opisu, dokumentów w wyniku i ich typów, a test (dry run) sprawdza każdą próbę; każda próba zużywa jeden kredyt AI. Zastępują one mutacje tutaj, a cofnięcie je przywraca; nic nie zostanie zapisane, dopóki ich nie zastosujesz.',
  /** Shown when no mutations could be generated, above the reason */
  'vision.mutate.generate.failed': 'Nie udało się wygenerować mutacji',
  /** Accessible label of the description field in the generate mutations bar */
  'vision.mutate.generate.label': 'Co mają robić mutacje?',
  /** Placeholder of the description field in the generate mutations bar */
  'vision.mutate.generate.placeholder': 'Zmień tytuł dokumentów w wyniku na foobar',
  /** Shown while the first attempt at the mutations is written */
  'vision.mutate.generate.progress': 'Pisanie mutacji…',
  /** Shown while an attempt the dry run turned down is retried */
  'vision.mutate.generate.progress-retry': 'Poprawianie mutacji (próba {{attempt}} z {{max}})…',
  /** Under the dry run: the fields the diffs leave out */
  'vision.mutate.hiding': 'Zmiany pomijają {{fields}}, tak jak Historia.',
  /** Shown when the mutations are not valid JSON */
  'vision.mutate.invalid-json': 'Mutacje nie są prawidłowym JSON-em: {{message}}',
  /** Shown when a mutation does not name exactly one thing to do */
  'vision.mutate.invalid-mutation':
    'Mutacja {{index}} wymaga dokładnie jednej z operacji: create, createOrReplace, createIfNotExists, delete lub patch.',
  /** Label of the mutations editor */
  'vision.mutate.mutations': 'Mutacje',
  /** The dry run touched no documents */
  'vision.mutate.no-documents': 'Mutacje nie dotyczą żadnych dokumentów.',
  /** Shown when the JSON is not a list of mutations */
  'vision.mutate.not-a-list':
    'Wpisz listę mutacji, pojedynczą mutację lub treść żądania z listą mutacji.',
  /** Under the dry run when it touched more documents than it compares */
  'vision.mutate.not-shown':
    'Liczba pozostałych zmienionych dokumentów, których tu nie porównano: {{count}}',
  /** A document the mutations create */
  'vision.mutate.operation.create': 'Utwórz',
  /** A document the mutations delete */
  'vision.mutate.operation.delete': 'Usuń',
  /** A document the mutations touch without changing its content */
  'vision.mutate.operation.none': 'Bez zmian',
  /** A document the mutations change */
  'vision.mutate.operation.update': 'Zaktualizuj',
  /** Button running the mutations as a dry run */
  'vision.mutate.preview': 'Próba bez zapisu',
  /** Heading of the error shown when the dry run failed */
  'vision.mutate.preview-failed': 'Próba bez zapisu nie powiodła się',
  /** Heading of the dry run's outcome */
  'vision.mutate.preview-heading': 'Próba bez zapisu',
  /** Shown over a dry run made for other mutations, another dataset or other options */
  'vision.mutate.stale':
    'Mutacje, dataset lub opcje zmieniły się po tej próbie bez zapisu. Uruchom ją ponownie, aby je zastosować.',
  /** How many documents the dry run changes and leaves as they are */
  'vision.mutate.summary': 'Zmienione: {{changed}} · Bez zmian: {{unchanged}}',
  /** In the Response panel: whether a cache answered the query */
  'vision.network.cache': 'Pamięć podręczna',
  /** The API CDN answered from its cache */
  'vision.network.cache.hit': 'Trafienie',
  /** Under the details of a CDN cache hit */
  'vision.network.cache.hit-explained':
    'CDN odpowiedział zapisaną w pamięci podręcznej odpowiedzią, z lokalizacji blisko Ciebie; zapytanie nie dotarło do API.',
  /** The API CDN answered with a response this session had not seen */
  'vision.network.cache.miss': 'Pudło, o ile ta sesja może stwierdzić',
  /** The API answered, which caches nothing */
  'vision.network.cache.none': 'Brak, API odpowiada na każde żądanie świeżą treścią',
  /** In the Response panel: the round trip, from sending the query to the end of the response */
  'vision.network.end-to-end-time': 'Czas całkowity',
  /** In the Response panel: the endpoint that answered */
  'vision.network.endpoint': 'Odpowiedział',
  /** The live API answered */
  'vision.network.endpoint.api': 'API',
  /** The API CDN answered */
  'vision.network.endpoint.cdn': 'API CDN',
  /** In the Response panel: the time the query took on the server */
  'vision.network.execution-time': 'Czas wykonania',
  /** In the Response panel: the HTTP method the query was sent with */
  'vision.network.method': 'Metoda',
  /** The query and its params went in the URL */
  'vision.network.method.get': 'GET, z zapytaniem i parametrami w adresie URL',
  /** The query and its params went in the request body */
  'vision.network.method.post': 'POST, z zapytaniem i parametrami jako treścią JSON',
  /** Under the method of a POST request: why the query was not sent in the URL */
  'vision.network.method.post-explained':
    'Zapytanie i parametry mają łącznie {{size}} znaków jako parametry wyszukiwania; od {{limit}} znaków @sanity/client wysyła je jako treść JSON, ponieważ API ogranicza długość adresu URL. Opcje pozostają w adresie URL.',
  /** In the Response panel: the region the query ran in */
  'vision.network.region': 'Zapytanie wykonano w',
  /** The response did not say where the query ran */
  'vision.network.region.unknown': 'Nie zgłoszono',
  /**
   * In the Response panel: the round trip and the time on the server
   * @deprecated no longer in use
   */
  'vision.network.timing': 'Czas',
  /** In the Response panel: the trace of the request, for Sanity support */
  'vision.network.trace': 'ID śladu',
  /** Tooltip next to the endpoint in the Response panel while queries go to the API */
  'vision.network.use-cdn-hint':
    'Włącz opcję Use the API CDN w Opcjach, aby wysyłać zapytania przez CDN.',
  /** Names the info button that shows how to send queries through the API CDN */
  'vision.network.use-cdn-hint.label': 'Informacje o API CDN',
  /** Label of the browser's marker on the Response panel's globe, placed from its time zone */
  'vision.network.you': 'Ty',
  /** Heading of the API version list's dated versions, below its Today option */
  'vision.options.api-version.dated': 'Wersje z datą',
  /** Under vX in the API version list */
  'vision.options.api-version.experimental': 'Eksperymentalna',
  /** Under v1 in the API version list */
  'vision.options.api-version.legacy': 'Przestarzała, niezalecana',
  /** Under the first option of the API version list, which is today's date */
  'vision.options.api-version.today': 'Dzisiaj',
  /** Under the API version content variants need, in the API version list */
  'vision.options.api-version.variants': 'Wymagana dla wariantów',
  /** The first and default option of the dataset, perspective and variant menus, which follows the workspace and navbar */
  'vision.options.auto': 'Automatycznie',
  /** What a picker's button shows while Auto is selected; the name is what Auto resolves to */
  'vision.options.auto.button': 'Automatycznie ({{name}})',
  /** Label of the Options field that holds the API CDN switch */
  'vision.options.caching-label': 'Buforowanie',
  /** Under the dataset menu's Auto option: the workspace's dataset, which it follows */
  'vision.options.dataset.auto.subtitle': 'Dataset przestrzeni roboczej: {{dataset}}',
  /** Shown in the dataset menu when the search matches no dataset */
  'vision.options.dataset.no-matches': 'Brak pasujących datasetów',
  /** Heading of the dataset menu's datasets no workspace of this project uses */
  'vision.options.dataset.other-datasets': 'Inne datasety',
  /** Placeholder of the search field at the top of the dataset menu */
  'vision.options.dataset.search-placeholder': 'Szukaj datasetów',
  /** Heading of the dataset menu's datasets the other workspaces of this project use */
  'vision.options.dataset.workspace-datasets': 'Datasety przestrzeni roboczej',
  /** Label for the "Include content source map" switch */
  'vision.options.include-source-map': 'Dołącz mapę źródeł treści',
  /** Description for the "Include content source map" switch, in its info tooltip */
  'vision.options.include-source-map.description':
    'Dodaje resultSourceMap do odpowiedzi, widoczne na karcie Content Source Map.',
  /** Under the perspective menu's Auto option; the name is the navbar's perspective */
  'vision.options.perspective.auto.subtitle': 'Podąża za studiem: {{name}}',
  /** Under the perspective menu's API default option while the API version does not parse */
  'vision.options.perspective.default.subtitle': 'Domyślna wartość dla danej wersji API',
  /**
   * Under the perspective menu's API default option: the perspective the API applies to a query
   * without one, for the selected API version
   */
  'vision.options.perspective.default.subtitle-for-version':
    'Domyślnie {{perspective}} w wersji API {{apiVersion}}',
  /** Names the help button beside the perspective menu, which explains perspectives */
  'vision.options.perspective.help': 'Informacje o perspektywach',
  /** Heading of the perspective menu's group of perspectives only Vision offers */
  'vision.options.perspective.more': 'Więcej perspektyw',
  /** Shown in the perspective menu when the search matches no perspective */
  'vision.options.perspective.no-matches': 'Brak pasujących perspektyw',
  /**
   * Notice in Options while the API version is too old for any perspective, so queries go out
   * without one. The perspective is named as the perspective select names it; the required
   * version is the first one that takes perspectives.
   */
  'vision.options.perspective.not-sent':
    'Perspektywa {{perspective}} nie jest wysyłana: wersja API {{apiVersion}} nie obsługuje perspektyw, więc zapytania są wykonywane bez niej. Użyj wersji {{requiredApiVersion}} lub nowszej, aby ją zastosować.',
  /**
   * Notice in Options while the API version is too old for release perspectives (a pinned
   * release, scheduled drafts), so queries go out without a perspective. The required version is
   * the first one that takes releases in a perspective.
   */
  'vision.options.perspective.not-sent-release':
    'Perspektywa {{perspective}} nie jest wysyłana: wersja API {{apiVersion}} nie obsługuje perspektyw wydań, więc zapytania są wykonywane bez niej. Użyj wersji {{requiredApiVersion}} lub nowszej, aby ją zastosować.',
  /** Under the perspective menu's raw option */
  'vision.options.perspective.raw.subtitle':
    'Każdy dokument w postaci zapisanej, w tym wersje robocze i wersje',
  /** Placeholder of the search field at the top of the perspective menu */
  'vision.options.perspective.search-placeholder': 'Szukaj perspektyw',
  /** Label of the switch that sends queries to the API CDN */
  'vision.options.use-cdn': 'Użyj API CDN',
  /** Note in the API CDN switch's info tooltip while the studio signs in with a cookie */
  'vision.options.use-cdn.anonymous':
    'Ten studio loguje Cię za pomocą pliku cookie, którego API CDN nigdy nie otrzymuje: odpowiada tak, jak odpowiedziałoby anonimowemu odwiedzającemu, czyli tym, co pokazuje publiczny dataset.',
  /**
   * Why the API CDN is asked for but not used: the perspective is the one the perspective
   * select shows, such as "Global (drafts)"
   */
  'vision.options.use-cdn.blocked':
    'API CDN nie obsługuje wersji roboczych ani wydań, więc zapytania z perspektywą {{perspective}} trafiają do API. Z perspektywą published lub raw używają CDN.',
  /** Heading of the notice shown while the perspective keeps queries off the API CDN */
  'vision.options.use-cdn.blocked.title': 'Zapytania trafiają do API, a nie do CDN',
  /** Description of the API CDN switch, in its info tooltip */
  'vision.options.use-cdn.description':
    'Wysyła zapytanie do API CDN, jak useCdn: true w @sanity/client, z perspektywami published i raw: wersje robocze i wydania zawsze trafiają do API. Odpowiedzi są buforowane do minuty; panel Odpowiedź pokazuje, kiedy pochodziła z pamięci podręcznej.',
  /** The short line under the API CDN switch; the rest is in its tooltip */
  'vision.options.use-cdn.summary': 'Odpowiedzi z pamięci podręcznej, dla published i raw',
  /** Button in the API CDN notice switching the tab to the published perspective */
  'vision.options.use-cdn.use-published': 'Użyj perspektywy published',
  /** Label of the variant field */
  'vision.options.variant-label': 'Wariant',
  /** Under the variant menu's Auto option; the name is the navbar's variant */
  'vision.options.variant.auto.subtitle': 'Zgodnie ze studiem: {{name}}',
  /** Under the variant menu's Auto option while the navbar has no variant selected */
  'vision.options.variant.auto.subtitle-none': 'Zgodnie ze studiem, w którym nie wybrano żadnego',
  /** Variant option sending no variant */
  'vision.options.variant.none': 'Brak',
  /** Under the variant menu's None option */
  'vision.options.variant.none.subtitle': 'Zapytania bez wariantu',
  /**
   * Accessible name of the chip in the request column's action bar while the tab queries another
   * dataset than the workspace; the chip shows a database icon and the dataset name
   */
  'vision.overrides.dataset.button': 'Dataset {{dataset}}',
  /** Tooltip of the dataset override chip */
  'vision.overrides.dataset.tooltip':
    'Dataset {{dataset}} różni się od datasetu przestrzeni roboczej {{workspaceDataset}}. Wybierz, aby zmienić go w Opcjach.',
  /**
   * Accessible name of the chip in the request column's action bar while the tab's perspective
   * differs from the navbar's; the chip shows the perspective menu's icon and the perspective name
   */
  'vision.overrides.perspective.button': 'Perspektywa {{perspective}}',
  /** Tooltip of the perspective override chip; both names as the perspective select shows them */
  'vision.overrides.perspective.tooltip':
    'Perspektywa {{perspective}} różni się od globalnej perspektywy {{globalPerspective}}. Wybierz, aby zmienić ją w Opcjach.',
  /** Chip in the request column's action bar while the tab sends no variant but the navbar has one */
  'vision.overrides.variant.button': 'Brak wariantu',
  /** Tooltip of the variant override chip */
  'vision.overrides.variant.tooltip':
    'Zapytania nie wysyłają wariantu, co różni się od wariantu globalnego {{variant}}. Wybierz, aby zmienić to w Opcjach.',
  /** Accessible label for collapsing a bottom panel */
  'vision.panel.collapse': 'Zwiń panel',
  /** Label of the Delta tab in the response panel, which tests the query in delta mode */
  'vision.panel.delta': 'Delta',
  /** Accessible label for expanding a bottom panel */
  'vision.panel.expand': 'Rozwiń panel',
  /** Label of the "Explain" tab in the response panel: the query plan and an explanation */
  'vision.panel.explain': 'Wyjaśnij',
  /** Label of the Functions tab in the request panel */
  'vision.panel.functions': 'Funkcje',
  /** Label of the "History" tab in the response panel */
  'vision.panel.history': 'Historia',
  /** Label of the "Lint" tab in the request panel, listing the query's lint findings */
  'vision.panel.lint': 'Lint',
  /** Label of the Lint tab when the query has findings. `count` is how many */
  'vision.panel.lint-count': 'Lint ({{count}})',
  /** Label of the Mutate tab in the response panel, which runs and applies mutations */
  'vision.panel.mutate': 'Mutate',
  /** Label of the "Options" panel in the request column */
  'vision.panel.options': 'Opcje',
  /** Label of the "Response" tab in the response panel */
  'vision.panel.response': 'Odpowiedź',
  /** Label of the "Content Source Map" tab in the response panel */
  'vision.panel.source-map': 'Content Source Map',
  /** Button adding an item to a list param in the params form */
  'vision.params-form.add-item': 'Dodaj element',
  /** Placeholder of a params form field that takes any JSON value */
  'vision.params-form.any-placeholder':
    'Dowolna wartość JSON; inny tekst jest wysyłany jako ciąg znaków',
  /** Accessible label of the button setting a param the query treats as optional to null */
  'vision.params-form.clear': 'Ustaw ${{name}} na null',
  /** Accessible label of the info icon showing a params form field's type and usages */
  'vision.params-form.details': 'Informacje o ${{name}}',
  /** Shown in the params form when the query uses no params */
  'vision.params-form.empty':
    'Zapytanie nie używa parametrów. Każdy $name w nim otrzyma tutaj pole.',
  /** Shown in the params form while the params JSON cannot be parsed */
  'vision.params-form.invalid-json':
    'Parametry nie są poprawnym JSON-em. Popraw je w widoku JSON, aby edytować je tutaj.',
  /** A boolean param's value is not true or false; it is sent anyway */
  'vision.params-form.invalid.boolean': 'To nie true ani false; wysłano jako {{value}}',
  /** A document type param's value is not a document type of the workspace; it is sent anyway */
  'vision.params-form.invalid.document-type':
    'To nie jest typ dokumentu w tym obszarze roboczym; mimo to wysłano',
  /** A whole number param (a slice bound, a count, a field of whole numbers) holds a fraction */
  'vision.params-form.invalid.integer': 'To nie jest liczba całkowita; mimo to wysłano',
  /** A list param's value is not a list; it is sent anyway */
  'vision.params-form.invalid.list': 'To nie jest lista; wysłano jako {{value}}',
  /** A number param's value is above the largest value the query or the schema takes */
  'vision.params-form.invalid.max': 'Więcej niż {{max}}; mimo to wysłano',
  /** A number param's value is below the smallest value the query or the schema takes */
  'vision.params-form.invalid.min': 'Mniej niż {{min}}; mimo to wysłano',
  /** A number param's value is not a number; it is sent anyway */
  'vision.params-form.invalid.number': 'To nie jest liczba; wysłano jako tekst',
  /** A param's value is not one of the values the schema allows; it is sent anyway */
  'vision.params-form.invalid.option': 'To nie jest jedna ze znanych wartości; mimo to wysłano',
  /** A text param's value is not text; it is sent anyway */
  'vision.params-form.invalid.string': 'To nie jest tekst; wysłano jako {{value}}',
  /** Accessible label of an item input of a list param in the params form */
  'vision.params-form.item-label': '${{name}}, element {{index}}',
  /** Placeholder of an item input of a list param in the params form */
  'vision.params-form.item-placeholder': 'Element',
  /**
   * Shown under a list param in the Form view when it has more items than the form renders.
   * Switch to the JSON view to edit the rest.
   */
  'vision.params-form.list-truncated':
    'Pokazano początkowe elementy: {{shown}} z {{count}}. Przełącz na JSON, aby edytować pozostałe.',
  /** Shown in the params form when the workspace schema could not be read */
  'vision.params-form.no-schema':
    'Typy pochodzą wyłącznie z zapytania: nie udało się odczytać schematu workspace.',
  /** Shown in the params form while the params JSON is valid but not an object, such as a list; fields would replace it */
  'vision.params-form.not-an-object':
    'Parametry nie są obiektem JSON, więc są wysyłane jako {}. Zmień je na obiekt w widoku JSON, aby edytować je tutaj.',
  /** Placeholder of a params form field without a value, and the state of an unset boolean */
  'vision.params-form.not-set': 'Nie ustawiono',
  /** Placeholder of a params form field whose param is null; typing sends text instead */
  'vision.params-form.null': 'null',
  /** Accessible label of the preview of an object param, which opens a dialog to edit its keys */
  'vision.params-form.object.edit': 'Edytuj {{name}}',
  /** In the dialog of an object param whose keys are neither read by the query nor set */
  'vision.params-form.object.empty':
    'Zapytanie nie odczytuje żadnych kluczy tego parametru. Użyj JSON parametrów, aby je dodać.',
  /** Button removing a param the query does not use from the params */
  'vision.params-form.remove': 'Usuń',
  /** Button removing every param the query does not use from the params */
  'vision.params-form.remove-all': 'Usuń wszystkie',
  /** Accessible label of the button removing an item from a list param */
  'vision.params-form.remove-item': 'Usuń element',
  /** Tooltip of the alert icon of a params form field whose param has no value */
  'vision.params-form.required': 'Zapytanie kończy się błędem, dopóki ten parametr nie ma wartości',
  /** Shown in the params form when the query does not parse */
  'vision.params-form.syntax-error':
    'Zapytania nie można sparsować, więc jego parametry są wyświetlane bez typów.',
  /** In the details tooltip of a params form field: the type of value the query expects */
  'vision.params-form.type-detail': 'typ: {{type}}',
  /** Type hint of a params form field: any JSON value */
  'vision.params-form.type.any': 'dowolna wartość JSON',
  /** Type hint of a params form field: true or false */
  'vision.params-form.type.boolean': 'prawda lub fałsz',
  /** Type hint of a params form field: an ISO 8601 date and time */
  'vision.params-form.type.datetime': 'data i godzina (ISO 8601)',
  /** Type hint of a params form field: a document ID */
  'vision.params-form.type.document-id': 'ID dokumentu',
  /** Type hint of a params form field: one of the workspace's document types */
  'vision.params-form.type.document-type': 'typ dokumentu',
  /** Type hint of a params form field: a whole number */
  'vision.params-form.type.integer': 'liczba całkowita',
  /** Type hint of a params form field: a list of values */
  'vision.params-form.type.list': 'lista, każdy element: {{type}}',
  /** Type hint of a params form field: a number with a largest value */
  'vision.params-form.type.max': '{{type}}, co najwyżej {{max}}',
  /** Type hint of a params form field: a number with a smallest value */
  'vision.params-form.type.min': '{{type}}, co najmniej {{min}}',
  /** Type hint of a params form field: a number */
  'vision.params-form.type.number': 'liczba',
  /** Type hint of a params form field: an object whose keys the query reads */
  'vision.params-form.type.object': 'obiekt',
  /** Type hint of a params form field: one of the values the schema allows */
  'vision.params-form.type.options': '{{type}}, jedna z dozwolonych wartości (liczba: {{count}})',
  /** Type hint of a params form field: a number between a smallest and a largest value */
  'vision.params-form.type.range': '{{type}}, od {{min}} do {{max}}',
  /** Type hint of a params form field: text */
  'vision.params-form.type.string': 'tekst',
  /** Accessible label of the info icon by the unused params heading, about where types come from */
  'vision.params-form.types-details': 'Informacje o typach parametrów',
  /** Heading of the params the query does not use, listed in the params form */
  'vision.params-form.unused': 'Nieużywane przez zapytanie',
  /** Before the expressions that use a param, in the params form */
  'vision.params-form.used-in': 'Używany w',
  /** Accessible label of the `…` menu next to the params view tabs */
  'vision.params.actions': 'Akcje parametrów',
  /** Accessible label of the button next to the params view tabs that copies the params */
  'vision.params.copy': 'Kopiuj parametry',
  /** Accessible name of the params JSON editor */
  'vision.params.editor': 'Parametry zapytania, JSON',
  /** Menu item in the params `…` menu exporting TypeScript types for the params */
  'vision.params.export-typescript': 'Eksportuj TypeScript…',
  /** Tooltip of the params export menu items when the query uses no params */
  'vision.params.export-unavailable':
    'Zapytanie nie używa parametrów, dla których można wyeksportować typy',
  /** Menu item in the params `…` menu exporting a Zod schema for the params */
  'vision.params.export-zod': 'Eksportuj Zod…',
  /** Note at the top of the dialog exporting types for the params */
  'vision.params.export.source':
    'Wywnioskowano na podstawie tego, jak zapytanie używa każdego parametru, względem schematu obszaru roboczego, tak samo jak typuje je formularz parametrów.',
  /** Shown in the params export dialog when the workspace schema could not be read */
  'vision.params.export.source-no-schema':
    'Wywnioskowano na podstawie tego, jak zapytanie używa każdego parametru. Nie udało się odczytać schematu obszaru roboczego, więc parametry porównywane z polami są typowane tylko w zakresie, w jakim wynika to z zapytania.',
  /** Caution in the params export dialog when the query does not parse */
  'vision.params.export.syntax-error':
    'Zapytanie nie daje się przetworzyć, więc jego parametry są typowane jako unknown, dopóki nie zostanie poprawione.',
  /** Title of the dialog exporting TypeScript types for the params */
  'vision.params.export.title-typescript': 'Eksportuj parametry jako TypeScript',
  /** Title of the dialog exporting a Zod schema for the params */
  'vision.params.export.title-zod': 'Eksportuj parametry jako Zod',
  /** Accessible label of the button next to the params view menu that reformats the params JSON */
  'vision.params.format': 'Formatuj parametry',
  /** Accessible label of the params view dropdown, with the view it shows such as JSON */
  'vision.params.view.button': 'Edytuj parametry jako: {{view}}',
  /** Menu item editing the params as a form inferred from the query */
  'vision.params.view.form': 'Formularz',
  /** Menu item editing the params as JSON */
  'vision.params.view.json': 'JSON',
  /** Accessible label of the menu switching how the params are edited */
  'vision.params.view.label': 'Edytuj parametry jako',
  /** Toast shown after a query URL was pasted and loaded into the tab */
  'vision.paste.parsed': 'Wczytano zapytanie z wklejonego adresu URL',
  /** Toast shown after a curl command for a query was pasted and loaded into the tab */
  'vision.paste.parsed-curl': 'Wczytano zapytanie z wklejonego polecenia cURL',
  /** Toast shown when a pasted URL used a content variant the tab does not send */
  'vision.paste.unavailable-variant':
    'Wklejony adres URL używał wariantu „{{variant}}”; wybierz go na pasku nawigacji, aby uruchomić zapytanie z jego użyciem.',
  /** Toast shown when the dataset of a pasted URL is not available here */
  'vision.paste.unknown-dataset':
    'Zbiór danych „{{dataset}}” z wklejonego adresu URL nie jest tutaj dostępny, pozostaje bieżący.',
  /** Toast shown when the perspective of a pasted URL cannot be used */
  'vision.paste.unsupported-perspective':
    'Perspektywa w wklejonym adresie URL nie jest tutaj obsługiwana, więc pozostaje bieżąca.',
  /** Toast shown when a pasted URL used a content variant, but this workspace has variants switched off */
  'vision.paste.variants-disabled':
    'Wklejony adres URL używał wariantu „{{variant}}”; w tym obszarze roboczym warianty są wyłączone, więc zapytanie zostanie uruchomione bez niego.',
  /** Accessible label for the query actions menu */
  'vision.query.actions': 'Akcje zapytania',
  /** Tooltip when automatic refetching is not available for the API version */
  'vision.query.auto-refetch.unsupported':
    'Automatyczne ponowne pobieranie wymaga wersji API v2021-03-25 lub nowszej.',
  /** Accessible label of the button in the query editor's corner that copies the query */
  'vision.query.copy': 'Kopiuj zapytanie',
  /** Accessible name of the query editor */
  'vision.query.editor': 'Zapytanie GROQ',
  /** Menu item opening the export query dialog */
  'vision.query.export': 'Eksportuj zapytanie…',
  /** Accessible label of the button in the query editor's corner that reformats the query */
  'vision.query.format': 'Formatuj zapytanie',
  /** Toast shown when the query could not be reformatted */
  'vision.query.prettify.failed': 'Nie udało się sformatować zapytania',
  /** The Fetch button while a fetch is running, stopping it; paired with Stop live */
  'vision.query.stop': 'Zatrzymaj',
  /** Tooltip and accessible label of the Stop button, which stops the running fetch only */
  'vision.query.stop.description': 'Zatrzymaj pobieranie',
  /**
   * Button next to Fetch in the classic tool that switches to the redesigned one
   * @deprecated no longer in use
   */
  'vision.redesign.try': 'Wypróbuj nowy wygląd',
  /**
   * Tooltip of the button next to Fetch in the classic tool that switches to the redesign
   * @deprecated no longer in use
   */
  'vision.redesign.try.description':
    'Przełącz na przeprojektowany Vision w wersji beta. Możesz w każdej chwili wrócić za pomocą jego paska bocznego.',
  /** Empty state of the response panel before anything was fetched */
  'vision.response.empty': 'Nic jeszcze nie pobrano',
  /** Label for the payload size in the response tab */
  'vision.response.payload-size': 'Rozmiar danych',
  /** Label for the sync tags in the response tab */
  'vision.response.sync-tags': 'Tagi synchronizacji',
  /** Shown when the response carried no sync tags */
  'vision.response.sync-tags.none': 'Brak tagów synchronizacji w odpowiedzi',
  /** Tooltip of a sync tag that stands for the whole of another dataset, read through a cross-dataset reference */
  'vision.response.sync-tags.other-dataset':
    'Ten tag obejmuje cały dataset „{{dataset}}”, odczytywany przez referencję między datasetami. W przypadku Sanity Live lub pobierania na żywo każda zmiana w tym datasecie powoduje ponowne pobranie.',
  /** Under the sync tags when some of them stand for nothing the lookup could find */
  'vision.response.sync-tags.partly-resolved':
    'Nierozpoznane sync tags: {{count}} z {{total}}. Są wyświetlane w oryginalnej postaci.',
  /** Under the sync tags when looking up what they stand for failed */
  'vision.response.sync-tags.resolve-failed':
    'Nie udało się rozpoznać tagów synchronizacji: {{message}}',
  /** Under the sync tags while the lookup of what they stand for is running */
  'vision.response.sync-tags.resolving': 'Rozpoznawanie tagów synchronizacji…',
  /** Tooltip of the Sync tags label while it shows what the tags stand for */
  'vision.response.sync-tags.show-raw': 'Pokaż tagi synchronizacji w oryginalnej postaci',
  /** Tooltip of the Sync tags label while it shows the tags as they came */
  'vision.response.sync-tags.show-resolved': 'Pokaż, co oznaczają tagi synchronizacji',
  /** Tooltip of a sync tag the lookup could not resolve */
  'vision.response.sync-tags.unresolved':
    'Nie rozpoznano: żaden typ, slug, dokument ani dataset, który zapytanie porównuje lub odczytuje, nie odpowiedział tym tagiem w ramach {{budget}} prób wyszukiwania.',
  /** Tooltip of the sync tag that stands for the whole dataset, the `*` or `ALL` tag */
  'vision.response.sync-tags.wildcard':
    'Ten tag obejmuje cały dataset. W przypadku Sanity Live lub pobierania na żywo każda zmiana w datasecie powoduje ponowne pobranie.',
  /** Under the query URL when the request went out as a POST body rather than that URL */
  'vision.response.url.sent-as-post':
    'Wysłano jako treść POST: zapytanie i parametry są zbyt długie na adres URL, więc @sanity/client wysłał je jako JSON. Wklejenie tego adresu URL do Vision nadal wczyta zapytanie.',
  /** Toast shown after the whole result was copied from the result tree or graph */
  'vision.result.copied': 'Wynik skopiowano do schowka',
  /** Toast shown after a value in the result was copied, with its path such as [0].author.name */
  'vision.result.copied-value': 'Skopiowano {{path}}',
  /**
   * Button in the result's action bar copying the result as JSON
   * @deprecated no longer in use
   */
  'vision.result.copy': 'Kopiuj wynik',
  /** Button next to each property in the result tree, copying its value */
  'vision.result.copy-value': 'Kopiuj wartość',
  /** Toast confirming the document list copied a document's ID */
  'vision.result.documents.copied-id': 'Skopiowano {{id}}',
  /** Button on a row of the document list copying the document's ID */
  'vision.result.documents.copy-id': 'Kopiuj ID',
  /** Empty state of a document list whose result lists no documents */
  'vision.result.documents.empty': 'Wynik nie zawiera żadnych dokumentów',
  /** Button in the document list that has Agent Actions change the query for the list to show it */
  'vision.result.documents.fit': 'Zaktualizuj zapytanie za pomocą AI',
  /** Shown beside the button over a list whose rows lack attributes the list shows, which it names */
  'vision.result.documents.fit.description':
    'Te wiersze nie mają pól: {{fields}}. Agent Actions może dodać je do zapytania, zachowując jego filtr i komentarze; każda próba zużywa jeden kredyt AI.',
  /** Shown under the expected shape when the result is not a document list */
  'vision.result.documents.fit.description-invalid':
    'Agent Actions może zmienić zapytanie tak, aby wyświetlało dokumenty, zachowując jego filtr i komentarze; każda próba zużywa jeden kredyt AI.',
  /** Shown when the query could not be changed for the document list, above the reason */
  'vision.result.documents.fit.failed': 'Nie udało się zaktualizować zapytania',
  /** Shown while the first attempt at the query for the document list is written */
  'vision.result.documents.fit.progress': 'Aktualizowanie zapytania dla listy…',
  /** Shown when some items of the result have no _id, with how many and how many items there are */
  'vision.result.documents.invalid.missing-id':
    'Elementy bez _id: {{count}} z {{total}}, dlatego widok Documents nie może ich wyświetlić. Pole _id jest wymagane. Pola _type, title, subtitle i media są opcjonalne. Oczekiwana struktura:',
  /** Shown when the result is not an array, so Documents cannot list it */
  'vision.result.documents.invalid.not-array':
    'Ten wynik nie jest tablicą, więc Documents nie może go wyświetlić. Wymagane jest _id. Pola _type, title, subtitle i media są opcjonalne. Oczekiwany kształt:',
  /** Button on a row of the document list opening the document in a new browser tab */
  'vision.result.documents.open-new-tab': 'Otwórz w nowej karcie',
  /** Tooltip and accessible label of the button after an `_id` or `_ref` in the result tree, opening that document */
  'vision.result.edit-document': 'Edytuj dokument',
  /** Accessible name of the read-only editor showing the result as JSON */
  'vision.result.editor': 'Wynik, JSON',
  /** Empty state of the result view */
  'vision.result.empty': 'Uruchom zapytanie, aby zobaczyć tutaj jego wynik',
  /** Menu item saving the result as a CSV file */
  'vision.result.export-csv': 'Zapisz jako CSV…',
  /** Menu item saving the result as a JSON file */
  'vision.result.export-json': 'Zapisz jako JSON…',
  /** Menu item opening the TypeScript export dialog */
  'vision.result.export-typescript': 'Eksportuj TypeScript…',
  /** Menu item opening the Zod export dialog */
  'vision.result.export-zod': 'Eksportuj Zod…',
  /** Button on a graph node hiding the objects and arrays it holds */
  'vision.result.graph.collapse': 'Ukryj zawartość',
  /** Button on a collapsed graph node showing the objects and arrays it holds again */
  'vision.result.graph.expand': 'Pokaż zawarte obiekty i tablice ({{count}})',
  /** Button fitting the whole graph in view */
  'vision.result.graph.fit': 'Dopasuj do widoku',
  /** Accessible label of the graph, saying how to move around in it */
  'vision.result.graph.label':
    'Graf wyniku: przeciągnij, aby się przemieszczać, przewiń, aby powiększyć; gdy jest aktywny, strzałki przesuwają, + i - powiększają, 0 dopasowuje',
  /** Ends the note on a graph that leaves part of this result out */
  'vision.result.graph.left-out-hint': 'Widoki drzewa i JSON pokazują całość.',
  /** The last row of a graph node with more entries than it lists */
  'vision.result.graph.more': '… jeszcze {{count}}',
  /** Note on a graph of a result with more objects and arrays than it draws */
  'vision.result.graph.node-limit': 'Narysowano tylko pierwsze {{nodes}} obiektów i tablic.',
  /**
   * Note on a graph whose objects or arrays have more entries than it lists; the nodes are the
   * ones in this result, each with its number of entries
   */
  'vision.result.graph.partial': 'Wyświetlono tylko pierwsze {{rows}} wpisów dla: {{nodes}}.',
  /** After the objects and arrays the note names, how many more list only their first entries */
  'vision.result.graph.partial.more': 'i jeszcze {{count}}',
  /** An object or array in the note, with how many entries it has (always more than listed) */
  'vision.result.graph.partial.node': '{{name}} (liczba wpisów: {{entries}})',
  /** Title of the graph node of the result itself */
  'vision.result.graph.root': 'wynik',
  /** Button zooming into the graph */
  'vision.result.graph.zoom-in': 'Powiększ',
  /** Button zooming out of the graph */
  'vision.result.graph.zoom-out': 'Pomniejsz',
  /** Tooltip and accessible label of the result header's menu of export and save options */
  'vision.result.more-actions': 'Więcej akcji',
  /** Accessible label of the result view dropdown, with the view it shows such as JSON */
  'vision.result.view.button': 'Widok wyniku: {{view}}',
  /** View listing a result shaped `*[]{_id, _type, title?, subtitle?, media?}` as document previews */
  'vision.result.view.documents': 'Dokumenty',
  /** View showing the result as a graph of its objects and arrays */
  'vision.result.view.graph': 'Graf',
  /** View showing the result as indented JSON text, to select and copy from */
  'vision.result.view.json': 'JSON',
  /** Accessible label of the menu that switches how the result shows */
  'vision.result.view.label': 'Widok wyniku',
  /** View showing the result as a tree to browse */
  'vision.result.view.tree': 'Drzewo',
  /** Empty state of the Shared tabs and Restore tabs drawers when the search matches nothing */
  'vision.saved.empty-search': 'Żadne karty nie pasują do wyszukiwania',
  /** Toast shown when a shared link names an API version that does not exist */
  'vision.saved.link-invalid-api-version':
    'Nie można otworzyć tego udostępnionego linku: "{{apiVersion}}" nie jest prawidłową wersją API.',
  /** Toast shown when a shared link has a parameter whose value is not valid JSON */
  'vision.saved.link-invalid-params':
    'Nie można otworzyć tego udostępnionego linku: wartość parametru "{{param}}" nie jest prawidłowym JSON-em.',
  /** Toast shown when a shared link carries no query */
  'vision.saved.link-missing-query':
    'Nie można otworzyć tego udostępnionego linku: brak w nim zapytania.',
  /** Toast shown when a shared link is not the URL of a Content Lake query */
  'vision.saved.link-not-a-query-url':
    'Nie można otworzyć tego udostępnionego linku: nie jest to adres URL zapytania.',
  /** Menu item loading a shared tab into the active tab */
  'vision.saved.load-in-current-tab': 'Wczytaj do bieżącej karty',
  /** Menu item opening a shared tab in a new tab */
  'vision.saved.open-in-new-tab': 'Otwórz w nowej karcie',
  /** Toast shown when saved queries were opened as tabs, which happens once in each browser */
  'vision.saved.opened-as-tabs': 'Liczba zapisanych zapytań otwartych w kartach: {{count}}',
  /** Menu item renaming a shared tab */
  'vision.saved.rename': 'Zmień nazwę',
  /** Toast shown when an opened shared tab used a content variant the tab does not send */
  'vision.saved.unavailable-variant':
    'Ta udostępniona karta używała wariantu "{{variant}}"; wybierz go na pasku nawigacji, aby uruchomić zapytanie z nim.',
  /** Toast shown when an opened shared tab names a dataset that is not available here */
  'vision.saved.unknown-dataset':
    'Dataset "{{dataset}}" tej udostępnionej karty nie jest tutaj dostępny, pozostaje bieżący.',
  /** Toast shown when an opened shared tab used a content variant, but this workspace has variants switched off */
  'vision.saved.variants-disabled':
    'Ta udostępniona karta używała wariantu "{{variant}}"; w tym workspace warianty są wyłączone, więc zapytanie działa bez niego.',
  /** Completion detail of a document type name without a title, in `_type == "…"` */
  'vision.schema.editor.document-type': 'Typ dokumentu',
  /** Under a field's type in its completion info and hover: the schema types that declare it */
  'vision.schema.editor.field-of': 'Pole typu {{types}}',
  /** Link at the end of an operator's hover documentation in the query editor */
  'vision.schema.editor.operator-reference': 'Dokumentacja operatorów GROQ',
  /** Under a param's type in its hover, when the params give it no value yet */
  'vision.schema.editor.param-not-set':
    'Brak wartości w parametrach; oczekiwana na podstawie użycia w zapytaniu',
  /** Under a param's type in its hover: the type is its value in the params */
  'vision.schema.editor.param-value': 'Jego wartość w parametrach',
  /** Completion detail of the fields every document or reference has (`_id`, `_ref`) */
  'vision.schema.editor.system-field': 'Pole systemowe',
  /** Explains the settings that switch Vision's AI features off */
  'vision.settings.ai.description':
    'Te funkcje piszą za pomocą Sanity Agent Actions i zużywają kredyty AI Twojej organizacji. Wyłącz te, których nie chcesz; wybór jest zapisywany w tej przeglądarce.',
  /** Switch in the settings for editing queries with Agent Actions */
  'vision.settings.ai.edit-query': 'Edytuj zapytania',
  /** Description of the switch for editing queries with Agent Actions */
  'vision.settings.ai.edit-query.description':
    'Opcja Edytuj zmienia zapytanie zgodnie z Twoim opisem.',
  /** Switch in the settings that turns every AI feature on or off */
  'vision.settings.ai.enabled': 'Używaj funkcji AI',
  /** Switch in the settings for explaining queries with Agent Actions */
  'vision.settings.ai.explain-query': 'Wyjaśniaj zapytania',
  /** Description of the switch for explaining queries with Agent Actions */
  'vision.settings.ai.explain-query.description':
    'Opcja Wyjaśnij mi to w panelu Explain. Plan zapytania pozostaje dostępny.',
  /** Switch in the settings for fixing lint problems with Agent Actions */
  'vision.settings.ai.fix-lint': 'Naprawiaj problemy lintera',
  /** Description of the switch for fixing lint problems with Agent Actions */
  'vision.settings.ai.fix-lint.description':
    'Opcja Napraw za pomocą AI w panelu Lint naprawia problemy znalezione przez linter.',
  /** Switch in the settings for generating mutations with Agent Actions */
  'vision.settings.ai.generate-mutations': 'Generuj mutacje',
  /** Description of the switch for generating mutations with Agent Actions */
  'vision.settings.ai.generate-mutations.description':
    'Opcja Generuj w panelu Mutate tworzy mutacje na podstawie opisu.',
  /** Switch in the settings for generating queries with Agent Actions */
  'vision.settings.ai.generate-query': 'Generuj zapytania',
  /** Description of the switch for generating queries with Agent Actions */
  'vision.settings.ai.generate-query.description':
    'Opcja Generuj tworzy zapytanie na podstawie opisu.',
  /** Title of the settings that switch Vision's AI features off */
  'vision.settings.ai.title': 'Funkcje AI',
  /** Button in the settings dialog that clears the stored state */
  'vision.settings.clear-storage': 'Wyczyść pamięć',
  /** Confirmation button for clearing the storage */
  'vision.settings.clear-storage.confirm': 'Tak, wyczyść pamięć',
  /** Explanation of what clearing the storage does */
  'vision.settings.clear-storage.description':
    'Usuwa bibliotekę funkcji i zamknięte karty oraz resetuje otwarte karty i te ustawienia domyślne w tej przeglądarce. Udostępnione karty zostają zachowane.',
  /** Toast shown after the storage was cleared */
  'vision.settings.clear-storage.success': 'Pamięć wyczyszczona',
  /** Explanation at the top of the settings dialog */
  'vision.settings.description':
    'Ustawienia domyślne dla nowych kart. Otwarte karty zachowują własne opcje.',
  /** Switch in the settings that reformats a prettified query when the query editor is resized */
  'vision.settings.editor.auto-format-on-resize':
    'Automatycznie formatuj GROQ przy zmianie rozmiaru',
  /** Description of the switch that reformats a prettified query when the query editor is resized */
  'vision.settings.editor.auto-format-on-resize.description':
    'Gdy edytor zapytań staje się szerszy lub węższy, zapytanie sformatowane przez Prettify jest układane ponownie dla nowej szerokości. Zapytania sformatowane ręcznie pozostają bez zmian.',
  /** Title of the settings section about the query editor */
  'vision.settings.editor.title': 'Edytor zapytań',
  /** Explains the settings that pick the snippets of the Export query dialog and their order */
  'vision.settings.export-snippets.description':
    'Fragmenty kodu oferowane przez okno dialogowe Eksportuj zapytanie, jako jego karty w tej kolejności. Wyłącz te, których nie używasz; wybór jest zapisywany w tej przeglądarce.',
  /** Accessible label of the button that moves an export snippet one tab later */
  'vision.settings.export-snippets.move-down': 'Przesuń {{snippet}} w dół',
  /** Accessible label of the button that moves an export snippet one tab earlier */
  'vision.settings.export-snippets.move-up': 'Przesuń {{snippet}} w górę',
  /** Button that shows every export snippet again, in the default order */
  'vision.settings.export-snippets.reset': 'Przywróć domyślne',
  /** Title of the settings that pick the snippets of the Export query dialog */
  'vision.settings.export-snippets.title': 'Fragmenty eksportu',
  /** Explains the setting listing the fields left out of History diffs */
  'vision.settings.history-diff.description':
    'Jedna ścieżka pola w wierszu. Ścieżka pasuje na dowolnej głębokości wyniku, więc _rev ukrywa rewizję każdego dokumentu w nim. Każdy diff nadal może je pokazać.',
  /** Button restoring the default fields left out of History diffs */
  'vision.settings.history-diff.reset': 'Przywróć domyślne',
  /** Label of the setting listing the fields left out of History diffs */
  'vision.settings.history-diff.title': 'Pola ukryte w diffach Historii',
  /** Switch in the settings that lets the Sync tags row show what each tag stands for */
  'vision.settings.response.resolve-sync-tags': 'Rozpoznawaj tagi synchronizacji',
  /** Description of the switch that lets the Sync tags row show what each tag stands for */
  'vision.settings.response.resolve-sync-tags.description':
    'Pokazuj dokumenty, które reprezentuje każdy tag synchronizacji w panelu Odpowiedź: wszystkie dokumenty, typ, identyfikator lub slug. Kliknij Tagi synchronizacji, aby przełączyć na tagi w oryginalnej postaci. Znalezienie dokumentów wysyła kilka dodatkowych zapytań do dataset, z którego pochodzi odpowiedź.',
  /** Title of the settings section about the Response panel */
  'vision.settings.response.title': 'Panel odpowiedzi',
  /** Switch in the settings that turns the Content Source Map features on */
  'vision.settings.source-map.enabled': 'Funkcje Content Source Map',
  /** Description of the switch in the settings that turns the Content Source Map features on */
  'vision.settings.source-map.enabled.description':
    'Pokazuje opcję „Include content source map” i kartę Content Source Map. Gdy wyłączone, zapytania i fragmenty Eksportuj zapytanie nigdy nie żądają source map.',
  /** Label of the setting picking the `resultSourceMap` value queries send */
  'vision.settings.source-map.format': 'Format source map',
  /** Option of the content source map format setting: `resultSourceMap: true` */
  'vision.settings.source-map.format.default': 'Standardowy (true)',
  /** Description of the setting picking the `resultSourceMap` value queries send */
  'vision.settings.source-map.format.description':
    'Wartość resultSourceMap wysyłana, gdy zapytanie żąda source map: przy włączonej opcji „Include content source map”, z Fetch source map oraz we fragmentach Eksportuj zapytanie.',
  /** Option of the content source map format setting: `resultSourceMap: 'withKeyArraySelector'` */
  'vision.settings.source-map.format.with-key-array-selector':
    'Elementy tablicy według _key (withKeyArraySelector)',
  /** Title of the settings section about Content Source Maps */
  'vision.settings.source-map.title': 'Content Source Map',
  /** Title of the settings dialog */
  'vision.settings.title': 'Ustawienia',
  /** Empty state of the shared tabs panel */
  'vision.shared.empty':
    'Brak udostępnionych kart. Aby udostępnić kartę wszystkim korzystającym z tego dataset, użyj opcji Udostępnij kartę w menu Więcej działań nad jej zapytaniem.',
  /** Shortcut description: close dialogs and menus */
  'vision.shortcuts.close': 'Zamknij okna dialogowe i menu',
  /** Shortcut description: close the query tab that is showing */
  'vision.shortcuts.close-tab': 'Zamknij bieżącą kartę',
  /** Shortcut that lists the functions matching the name being typed in the query editor */
  'vision.shortcuts.complete': 'Uzupełnij nazwę funkcji',
  /** Shortcut description: copy the query, or the params while they have focus */
  'vision.shortcuts.copy-query': 'Kopiuj zapytanie lub parametry, gdy mają fokus',
  /** Shortcut that turns the selected projection, or the one around the cursor, into a custom function */
  'vision.shortcuts.extract-function': 'Wyodrębnij projekcję w miejscu kursora do funkcji',
  /** Shortcut description: run the query */
  'vision.shortcuts.fetch': 'Wykonaj zapytanie',
  /**
   * Note under the editor shortcuts in the keyboard shortcuts dialog. Tab indents inside the code
   * editors, so the keyboard needs another way out of them
   */
  'vision.shortcuts.leave-editor':
    'Tab wstawia wcięcie w edytorze. Aby opuścić edytor za pomocą klawiatury, naciśnij Esc, a następnie w ciągu dwóch sekund Tab lub Shift+Tab.',
  /** Shortcut description: open a new query tab */
  'vision.shortcuts.new-tab': 'Otwórz nową kartę',
  /** Shortcut description: move the cursor to the next lint finding in the query editor */
  'vision.shortcuts.next-finding': 'Przejdź do następnego błędu lintera',
  /** Shortcut description: show the query tab after the current one, the first after the last */
  'vision.shortcuts.next-tab': 'Przejdź do następnej karty',
  /** Shortcut description: reformat the query, or the params JSON while it has focus */
  'vision.shortcuts.prettify': 'Sformatuj zapytanie lub JSON parametrów, gdy ma fokus',
  /** Shortcut description: show the query tab before the current one, the last before the first */
  'vision.shortcuts.previous-tab': 'Przejdź do poprzedniej karty',
  /**
   * Note under the tab shortcuts in the keyboard shortcuts dialog. Browsers keep VS Code's keys
   * for their own tabs, except in an app window, which has none; `keys` lists them, eg "⌘+N, ⌘+W"
   */
  'vision.shortcuts.tabs-app-window':
    'Skróty klawiszowe VS Code dla kart działają także w oknie zainstalowanej aplikacji: {{keys}}',
  /** Title of the keyboard shortcuts dialog */
  'vision.shortcuts.title': 'Skróty klawiszowe',
  /** Sidebar item and drawer title for the tabs closed in the last 30 days, which can be reopened */
  'vision.sidebar.closed-tabs': 'Przywróć karty',
  /** Sidebar toggle: show icons only */
  'vision.sidebar.collapse': 'Zwiń pasek boczny',
  /** Sidebar toggle: show labels next to the icons */
  'vision.sidebar.expand': 'Rozwiń pasek boczny',
  /** Accessible label for the sidebar navigation */
  'vision.sidebar.label': 'Pasek boczny Vision',
  /** Sidebar item opening the settings dialog */
  'vision.sidebar.settings': 'Ustawienia',
  /** Sidebar item and drawer title for shared tabs, the tabs stored as shared queries */
  'vision.sidebar.shared-queries': 'Udostępnione karty',
  /** Sidebar item opening the keyboard shortcuts dialog */
  'vision.sidebar.shortcuts': 'Skróty klawiszowe',
  /** Accessible name of the read-only editor showing the content source map as JSON */
  'vision.source-map.editor': 'Content source map, JSON',
  /** Empty state of the content source map panel */
  'vision.source-map.empty': 'Ta odpowiedź nie zawiera content source map.',
  /** Empty state of the content source map panel after "Fetch source map" came back without one */
  'vision.source-map.empty-after-fetch': 'Zapytanie zwróciło wynik bez content source map.',
  /** Button in the content source map panel that runs the query once with a source map */
  'vision.source-map.fetch': 'Pobierz source map',
  /** Explains the "Fetch source map" button */
  'vision.source-map.fetch.description':
    'Uruchamia zapytanie jednorazowo z source map, tylko dla tej karty. Wynik i Twoje opcje pozostają bez zmian.',
  /** Shown when "Fetch source map" failed; `message` is the error */
  'vision.source-map.fetch.error': 'Nie udało się pobrać source map: {{message}}',
  /** Explains the "Include content source map" option, next to the button that shows it */
  'vision.source-map.include-hint':
    'Aby otrzymywać source map przy każdym pobraniu, włącz „Include content source map” w Opcjach. Fragmenty kodu z funkcji Export query również będą wtedy o nią prosić.',
  /** Beside the content source map's view menu, when the map came from "Fetch source map" */
  'vision.source-map.one-off': 'Pobrano jednorazowo, do następnego pobrania',
  /** Button in the content source map panel that opens Options on "Include content source map" */
  'vision.source-map.show-option': 'Pokaż opcję',
  /** Accessible label of the divider between the result and the response details panel */
  'vision.split.bottom-panel':
    'Zmień rozmiar panelu szczegółów odpowiedzi: przeciągnij lub użyj klawiszy strzałek; Home i End przenoszą do granic, Enter przywraca ustawienia domyślne',
  /** Accessible label of the divider between the query editor and the params */
  'vision.split.query-params':
    'Zmień rozmiar zapytania i parametrów: przeciągnij lub użyj klawiszy strzałek; Home i End przenoszą do granic, Enter przywraca ustawienia domyślne',
  /** Accessible label of the divider between the query editor and the request details panel */
  'vision.split.request-bottom-panel':
    'Zmień rozmiar panelu szczegółów żądania: przeciągnij lub użyj klawiszy strzałek; Home i End przenoszą do granic, Enter przywraca ustawienia domyślne',
  /** Accessible label of the divider between the request and response panes */
  'vision.split.request-response':
    'Zmień rozmiar paneli żądania i odpowiedzi: przeciągnij lub użyj klawiszy strzałek; Home i End przenoszą do granic, Enter przywraca ustawienia domyślne',
  /** Toast shown when the tab being shared is the same query as one already shared */
  'vision.tabs.already-shared': 'Ta karta jest już udostępniona',
  /** Accessible label for the button closing a query tab */
  'vision.tabs.close-tab': 'Zamknij kartę',
  /** Accessible label for the list of query tabs */
  'vision.tabs.label': 'Karty zapytań',
  /** Accessible label for the button opening a new query tab */
  'vision.tabs.new-tab': 'Nowa karta',
  /**
   * Menu item sharing a tab with everyone using the dataset, or sharing a shared tab again after
   * it changed, and the title of the dialog confirming a first share
   */
  'vision.tabs.share': 'Udostępnij kartę',
  /** Toast shown when sharing a tab failed */
  'vision.tabs.share-failed': 'Nie udało się udostępnić karty',
  /** Toast shown when a tab was shared */
  'vision.tabs.share-success': 'Karta udostępniona',
  /** Toast shown when a shared tab was shared again, replacing what was shared */
  'vision.tabs.share-update-success': 'Udostępniona karta zaktualizowana',
  /** Accessible label of the icon marking a tab the user shared */
  'vision.tabs.shared': 'Udostępniona karta',
  /** Toast shown when edits to a shared tab could not be saved, so they are undone */
  'vision.tabs.sync-failed': 'Nie udało się zapisać Twoich zmian w udostępnionej karcie',
  /** Placeholder of the input renaming a tab */
  'vision.tabs.title-placeholder': 'Tytuł karty',
  /** Menu item that stops sharing a tab: the tab stays open, only for the user who shared it */
  'vision.tabs.unshare': 'Przestań udostępniać kartę',
  /** Toast shown when unsharing a tab failed */
  'vision.tabs.unshare-failed': 'Nie udało się przestać udostępniać karty',
  /** Toast shown when a tab was unshared */
  'vision.tabs.unshare-success': 'Karta nie jest już udostępniana',
  /** Title of a tab whose query is still empty */
  'vision.tabs.untitled': 'Zapytanie bez tytułu',
  /** Title the browser shows for the WebMCP tool that lints a query */
  'vision.webmcp.check-query': 'Sprawdź zapytanie GROQ w Vision',
  /** Title the browser shows for the WebMCP tool that describes the workspace schema */
  'vision.webmcp.describe-schema': 'Opisz schemat w Vision',
  /** Title the browser shows for the WebMCP tool that returns a query plan */
  'vision.webmcp.explain-query': 'Wyjaśnij zapytanie GROQ w Vision',
  /** Title the browser shows for the WebMCP tool that reads the active Vision tab */
  'vision.webmcp.get-state': 'Odczytaj otwartą kartę Vision',
  /** Title the browser shows for the WebMCP tool that opens a query in a new tab */
  'vision.webmcp.open-query': 'Otwórz zapytanie GROQ w Vision',
  /** Title the browser shows for the WebMCP tool that runs mutations as a dry run */
  'vision.webmcp.preview-mutations': 'Podgląd mutacji w Vision',
  /** Title the browser shows for the WebMCP tool that runs a query */
  'vision.webmcp.run-query': 'Uruchom zapytanie GROQ w Vision',
})
