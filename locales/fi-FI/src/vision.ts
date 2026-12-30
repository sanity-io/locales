import {removeUndefinedLocaleResources} from 'sanity'

export default removeUndefinedLocaleResources({
  /** Label for action "Copy to clipboard", tied to the "Query URL" field. Also used for accessibility purposes on button */
  'action.copy-url-to-clipboard': 'Kopioi leikepöydälle',
  /**
   * Label for deleting a query
   * @deprecated no longer in use
   */
  'action.delete': 'Poista',
  /**
   * Label for editing a query's title
   * @deprecated no longer in use
   */
  'action.edit-title': 'Muokkaa otsikkoa',
  /**
   * Label for stopping an ongoing listen operation
   * @deprecated no longer in use
   */
  'action.listen-cancel': 'Pysäytä',
  /**
   * Label for setting up a listener
   * @deprecated no longer in use
   */
  'action.listen-execute': 'Kuuntele',
  /**
   * Label for query loading table
   * @deprecated no longer in use
   */
  'action.load-queries': 'Lataa kyselyt',
  /**
   * Label for loading a query
   * @deprecated no longer in use
   */
  'action.load-query': 'Lataa kysely',
  /** Label for cancelling an ongoing query */
  'action.query-cancel': 'Peruuta',
  /** Label for executing the query, eg doing a fetch */
  'action.query-execute': 'Hae',
  /**
   * Label for saving a query
   * @deprecated no longer in use
   */
  'action.save-personal-copy': 'Tallenna henkilökohtainen kopio',
  /**
   * Label for saving a personal query
   * @deprecated no longer in use
   */
  'action.save-personal-query': 'Tallenna henkilökohtaisena',
  /**
   * Label for saving a query
   * @deprecated no longer in use
   */
  'action.save-query': 'Tallenna kysely',
  /**
   * Label for saving a shared query
   * @deprecated no longer in use
   */
  'action.save-shared-query': 'Tallenna jaettuna',
  /**
   * Label for unsharing a query
   * @deprecated no longer in use
   */
  'action.unshare': 'Poista jakaminen',
  /**
   * Label for updating a query
   * @deprecated no longer in use
   */
  'action.update': 'Päivitä',

  /**
   * Label for actions user can take
   * @deprecated no longer in use
   */
  'label.actions': 'Toiminnot',
  /**
   * Label for all saved queries
   * @deprecated no longer in use
   */
  'label.all': 'Kaikki',
  /**
   * Label for saved queries that have been edited
   * @deprecated no longer in use
   */
  'label.edited': 'Muokattu',
  /**
   * Some features has a "New" label indicating that the feature was recently introduced.
   * This defines what the text of that label is. Keep it short and sweet.
   * @deprecated no longer in use
   */
  'label.new': 'Uusi',
  /**
   * Label for query type "personal"
   * @deprecated no longer in use
   */
  'label.personal': 'Henkilökohtainen',
  /**
   * Label for savedAt date
   * @deprecated no longer in use
   */
  'label.saved-at': 'Tallennettu',
  /**
   * Saved queries
   * @deprecated no longer in use
   */
  'label.saved-queries': 'Tallennetut kyselyt',
  /** Search queries */
  'label.search-queries': 'Etsi kyselyitä',
  /** Share query */
  'label.share': 'Jaa',
  /**
   * Label for query type "shared"
   * @deprecated no longer in use
   */
  'label.shared': 'Jaettu',
  /**
   * Label for saved query type "team"
   * @deprecated no longer in use
   */
  'label.team': 'Tiimi',
  /** Label for untitled query fallback */
  'label.untitled-query': 'Nimetön',

  /** Error message for when the "Params" input are not a valid json */
  'params.error.params-invalid-json': 'Parametrit eivät ole kelvollista JSONia',
  /** Label for "Params" (parameters) editor/input */
  'params.label': 'Parametrit',

  /** Label for 'Column' indicator when there is an error within the query */
  'query.error.column': 'Sarake',
  /** Label for 'Line' indicator when there is an error within the query */
  'query.error.line': 'Rivi',
  /** Extra explanation when a 400 is returned for a release perspective on an old API version */
  'query.error.unsupported-release-perspective':
    'Tämä API-versio ei tue monimutkaisia perspektiivejä. Käytä versiota {{apiVersion}} tai uudempaa.',
  /** Extra explanation when a 400 is returned for a variant on an incompatible API version */
  'query.error.unsupported-variant':
    'Tämä API-versio ei tue sisältövariantteja. Käytä versiota {{apiVersion}} tai uudempaa.',
  /** Label for "Query" editor/input */
  'query.label': 'Kysely',
  /** Label for the "Query URL" field, shown after executing a query, and allows for copying */
  'query.url': 'Kyselyn URL',

  /** Label for "End to End time" information of the fetched query */
  'result.end-to-end-time-label': 'Päästä päähän',
  /** Label for "Execution time" information of the fetched query */
  'result.execution-time-label': 'Suoritusaika',
  /** Label for "Result" explorer/view */
  'result.label': 'Tulos',
  /** Tooltip text shown when the query result is not encodable as CSV */
  'result.save-result-as-csv.not-csv-encodable': 'Tulosta ei voi koodata CSV-muotoon',
  /**
   * Label for "Save result as" result action
   * @deprecated no longer in use
   */
  'result.save-result-as-format': 'Tallenna tulos muodossa <SaveResultButtons/>',
  /**
   * "Not applicable" message for when there is no Execution time or End to End time information
   * available for the query (eg when the query has not been executed, or errored)
   */
  'result.timing-not-applicable': 'ei sovellu',

  /**
   * Query already saved error label
   * @deprecated no longer in use
   */
  'save-query.already-saved': 'Kysely on jo tallennettu',
  /** Save error label */
  'save-query.error': 'Virhe tallennettaessa kyselyä',
  /**
   * Save personal copy success label
   * @deprecated no longer in use
   */
  'save-query.personal-copy-success': 'Henkilökohtainen kopio tallennettu',
  /** Warning displayed before sharing a query */
  'save-query.share-warning':
    'Jaetut kyselyt tallennetaan asiakirjoina dataset-tietokantaasi ja lasketaan asiakirjakiintiöösi.',
  /**
   * Save shared query success label
   * @deprecated no longer in use
   */
  'save-query.shared-success': 'Jaettu kysely tallennettu',
  /**
   * Save success label
   * @deprecated no longer in use
   */
  'save-query.success': 'Kysely tallennettu',
  /**
   * Save unshared query success label
   * @deprecated no longer in use
   */
  'save-query.unshared-success': 'Kysely siirretty henkilökohtaisiin',

  /** Label for the "API version" dropdown in settings */
  'settings.api-version-label': 'API-versio',
  /** Tooltip shown when the API version selector is locked because a variant is selected */
  'settings.api-version-locked-for-variant':
    'Kun variantti on valittu, API-version on oltava {{apiVersion}}.',
  /**
   * Label for the "Custom API version" input in settings, shown when "other" is chosen as API version
   * @deprecated no longer in use
   */
  'settings.custom-api-version-label': 'Mukautettu API-versio',
  /** Label for the "Dataset" dropdown in vision settings */
  'settings.dataset-label': 'Dataset',
  /** Error label for when the API version in 'Custom API version' input is invalid */
  'settings.error.invalid-api-version': 'Virheellinen API-versio',
  /**
   * Label for the "other" versions within the "API version" dropdown
   * @deprecated no longer in use
   */
  'settings.other-api-version-label': 'Muu',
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
    'Perspektiivi "<code>previewDrafts</code>" on nimetty uudelleen muotoon "<code>drafts</code>" ja on nyt vanhentunut. Tämä muutos on voimassa kaikissa versioissa, joissa on perspektiivituki (>= v2021-03-25).',
  /**
   * Call to action to read the docs related to "Perspectives"
   * @deprecated no longer in use
   */
  'settings.perspectives.action.docs-link': 'Lue dokumentaatiota',
  /** Option for selecting default perspective */
  'settings.perspectives.default': 'Ei perspektiiviä (API:n oletus)',
  /**
   * Description for popover that explains what "Perspectives" are
   * @deprecated no longer in use
   */
  'settings.perspectives.description':
    'Perspectives mahdollistavat kyselysi suorittamisen eri "näkymillä" sisällöstä datasetissäsi',
  /**
   * Description for upcoming default perspective change
   * @deprecated no longer in use
   */
  'settings.perspectives.new-default.description':
    'Oletusperspektiivi muuttuu muodosta "<code>raw</code>" muotoon "<code>published</code>" tulevassa API-versiossa. Katso lisätietoja dokumentaatiosta.',
  /**
   * Label for the pinned release perspective
   * @deprecated no longer in use
   */
  'settings.perspectives.pinned-release-label': 'Kiinnitetty julkaisu',
  /** Label for the scheduled drafts perspective */
  'settings.perspectives.scheduled-drafts': 'Ajastetut luonnokset',
  /**
   * Title for popover that explains what "Perspectives" are
   * @deprecated no longer in use
   */
  'settings.perspectives.title': 'Perspectives',

  /** Tooltip and accessible label of the `…` buttons that open a menu of more actions */
  'vision.actions.more': 'Lisää toimintoja',
  /** Tooltip line of every control that calls Sanity Agent Actions, which bills AI credits */
  'vision.agent-actions.credits': 'Kuluttaa yhden tekoälykrediitin pyyntöä kohden',
  /** Under an Agent Actions control: the organization's AI credits balance this month */
  'vision.ai-credits.balance': '{{balance}} / {{quota}} tekoälykrediittiä jäljellä tässä kuussa.',
  /** Under an Agent Actions control: the credits used beyond the plan's monthly quota */
  'vision.ai-credits.deficit':
    '{{used}} tekoälykrediittiä käytetty tässä kuussa, {{deficit}} enemmän kuin sisältyvät {{quota}}.',
  /** Body of the out-of-credits card, with the credits used and the plan's monthly quota */
  'vision.ai-credits.limit.description':
    'Organisaatiosi on käyttänyt tässä kuussa {{used}} tekoälykrediitistään ({{quota}}), joten Sanity Agent Actions on keskeytetty ensi kuuhun asti tai kunnes sen käyttöraja nostetaan.',
  /** Body of the out-of-credits card when the usage and the quota are unknown */
  'vision.ai-credits.limit.description-unknown':
    'Organisaatiosi on saavuttanut tekoälykrediittien käyttörajan, joten Sanity Agent Actions on keskeytetty ensi kuuhun asti tai kunnes rajaa nostetaan.',
  /** Body of the out-of-credits card where a bigger plan comes with more credits */
  'vision.ai-credits.limit.description-upgrade':
    'Organisaatiosi on käyttänyt tässä kuussa {{used}} tilaukseensa sisältyvästä {{quota}} tekoälykrediitistä, joten Sanity Agent Actions on keskeytetty ensi kuuhun asti tai kunnes tilaus päivitetään.',
  /** Body of the out-of-credits card where a bigger plan comes with more credits, when the usage and the quota are unknown */
  'vision.ai-credits.limit.description-upgrade-unknown':
    'Organisaatiosi on käyttänyt kaikki tilaukseensa sisältyvät tekoälykrediitit tässä kuussa, joten Sanity Agent Actions on keskeytetty ensi kuuhun asti tai kunnes tilaus päivitetään.',
  /** Link in the out-of-credits card to the documentation of AI credits */
  'vision.ai-credits.limit.learn-more': 'Miten tekoälykrediitit toimivat',
  /** Button in the out-of-credits card leading to the organization's spending limits in Manage */
  'vision.ai-credits.limit.manage': 'Hallitse tekoälykrediittejä',
  /** Title of the card shown where the organization is out of AI credits */
  'vision.ai-credits.limit.title': 'Tekoälykrediitit loppu',
  /** Button in the out-of-credits card opening the upsell dialog for a plan with more AI credits */
  'vision.ai-credits.limit.upgrade': 'Päivitä tilaus',
  /** Link after the AI credits note, to the organization's AI usage in Manage */
  'vision.ai-credits.usage': 'Tekoälyn käyttö',
  /** Under an Agent Actions control: the credits used, on a plan without a quota */
  'vision.ai-credits.used': '{{used}} tekoälykrediittiä käytetty tässä kuussa.',
  /** Button in the request column's action bar naming the API version requests go out with */
  'vision.api-version.button': 'API {{version}}',
  /** The API version button while queries go through the API CDN */
  'vision.api-version.button-cdn': 'API CDN {{version}}',
  /** The API version button while the "Other" API version input holds an unfinished version */
  'vision.api-version.button-invalid': 'Keskeneräinen API-versio',
  /** Tooltip of the API version button */
  'vision.api-version.tooltip':
    'Kyselyt suoritetaan API-versiolla {{version}}. Voit muuttaa sitä valitsemalla Asetuksissa.',
  /** Tooltip of the API version button while queries go through the API CDN */
  'vision.api-version.tooltip-cdn':
    'Kyselyt suoritetaan API CDN:ää vasten API-versiolla {{version}}. Voit muuttaa sitä valitsemalla Asetuksissa.',
  /**
   * Tooltip of the API version button while the API CDN is asked for but the perspective, as the
   * perspective select names it, keeps queries on the API
   */
  'vision.api-version.tooltip-cdn-blocked':
    'Kyselyt suoritetaan APIa vasten API-versiolla {{version}}, ei API CDN:ää vasten: se ei tue perspective-arvoa {{perspective}}. Voit muuttaa sitä valitsemalla Asetuksissa.',
  /** Tooltip of the API version button while the "Other" input holds an unfinished version */
  'vision.api-version.tooltip-invalid':
    'Asetusten API-versio on keskeneräinen, joten mitään ei voi hakea ennen kuin se on valmis.',
  /** Tooltip of the API version button while a selected variant forces the variants API version */
  'vision.api-version.tooltip-locked':
    'Kyselyt suoritetaan API-versiolla {{version}}, jota valittu variantti tarvitsee.',
  /**
   * Tooltip of the API version button while the API version is too old for the tab's perspective,
   * which is left off the queries; the perspective is named as the perspective select names it
   */
  'vision.api-version.tooltip-perspective-not-sent':
    'Kyselyt suoritetaan API-versiolla {{version}} ilman perspective-arvoa {{perspective}}, jota tämä versio ei tue. Näet syyn valitsemalla Asetuksissa.',
  /** When a tab in the Restore tabs drawer was closed; `date` is the date and time */
  'vision.closed-tabs.closed-at': 'Suljettu {{date}}',
  /** Menu item deleting a tab from the Restore tabs drawer for good */
  'vision.closed-tabs.delete': 'Poista pysyvästi',
  /** Empty state of the Restore tabs drawer */
  'vision.closed-tabs.empty':
    'Ei suljettuja välilehtiä. Sulkemasi välilehdet säilytetään täällä 30 päivän ajan.',
  /** Menu item reopening a tab from the Restore tabs drawer */
  'vision.closed-tabs.restore': 'Palauta välilehti',
  /** Copy button of a pane header, for a moment after it copied */
  'vision.copied': 'Kopioitu',
  /** Label of the document after the change in the Delta panel */
  'vision.delta.after': 'Jälkeen',
  /** Label of the document before the change in the Delta panel */
  'vision.delta.before': 'Ennen',
  /** What the Delta panel does */
  'vision.delta.description':
    'Suorittaa kyselyn delta-tilassa, kuten GROQ-pohjaiset webhookit, kuuntelijat ja Sanity Functions: before() ja after() ovat dokumentti ennen muutosta ja sen jälkeen, @ on dokumentti muutoksen jälkeen, ja delta::changedAny() vertailee niitä. Se suoritetaan selaimessa groq-js:llä. Tyhjä puoli tarkoittaa, ettei dokumenttia ole: muutos luo tai poistaa sen.',
  /** Label of the document ID field in the Delta panel */
  'vision.delta.document-id': 'Dokumentin ID',
  /** Shown when there is a query but no documents to compare */
  'vision.delta.empty':
    'Lataa dokumentin historia tai kirjoita dokumentit Ennen- ja Jälkeen-kenttiin.',
  /** Shown when the query fails in delta mode */
  'vision.delta.failed': 'Kyselyä ei voitu suorittaa delta-tilassa: {{message}}',
  /** Shown when the After document is not valid JSON */
  'vision.delta.invalid-after': 'Jälkeen ei ole kelvollista JSONia: {{message}}',
  /** Shown when the Before document is not valid JSON */
  'vision.delta.invalid-before': 'Ennen ei ole kelvollista JSONia: {{message}}',
  /** Button loading the document's revisions from the History API */
  'vision.delta.load': 'Lataa historia',
  /** Shown when the history could not be loaded */
  'vision.delta.load-failed': 'Historiaa ei voitu ladata: {{message}}',
  /** A delta filter that is true for the change */
  'vision.delta.matches':
    'Täsmää: tällä suodattimella varustettu webhook tai funktio suoritetaan tälle muutokselle.',
  /** A delta filter that is false for the change */
  'vision.delta.no-match':
    'Ei täsmää: tällä suodattimella varustettua webhookia tai funktiota ei suoriteta tälle muutokselle.',
  /** Shown while the query or its params cannot be sent */
  'vision.delta.no-request': 'Korjaa kysely ja sen parametrit suorittaaksesi sen delta-tilassa.',
  /** Heading of the delta result */
  'vision.delta.result': 'Tulos',
  /** The After choice for a change that deletes the document */
  'vision.delta.revision.none-after': 'Ei mitään: muutos poistaa dokumentin',
  /** The Before choice for a change that creates the document */
  'vision.delta.revision.none-before': 'Ei mitään: muutos luo dokumentin',
  /** A revision in the Before and After lists */
  'vision.delta.revision.option': '{{time}} · {{revision}}',
  /** Accessible label for the button that closes the sidebar drawer */
  'vision.drawer.close': 'Sulje paneeli',
  /** Button under the query editor that opens the bar changing the query as described */
  'vision.edit.button': 'Muokkaa',
  /** Explanation under the edit query field */
  'vision.edit.description':
    'Sanity Agent Actions muuttaa GROQ-kyselyä kuvauksesi mukaan dokumenttityyppien avulla, ja Content Lake tarkistaa jokaisen yrityksen; jokainen yritys kuluttaa yhden tekoälykrediitin. Se korvaa tämän välilehden kyselyn ja suorittaa sen; editorin kumoaminen palauttaa edellisen kyselyn.',
  /** Shown when the query could not be changed, above the reason */
  'vision.edit.failed': 'Kyselyä ei voitu muuttaa',
  /** Accessible label of the description field in the edit query bar */
  'vision.edit.label': 'Miten kyselyä pitäisi muuttaa?',
  /** Placeholder of the description field in the edit query bar */
  'vision.edit.placeholder': 'Hae myös kirjoittajan nimi ja näytä vain julkaistut artikkelit',
  /** Shown while the first attempt at the changed query is written */
  'vision.edit.progress': 'Muutetaan kyselyä…',
  /** Button changing the query */
  'vision.edit.submit': 'Muokkaa',
  /** The Copy button in the corner of the query and params editors, for a few seconds after a copy */
  'vision.editor.copied': 'Kopioitu',
  /** Button in the corner of the query and params editors that reformats their text */
  'vision.editor.format': 'Muotoile',
  /** Explanation at the top of the Explain panel */
  'vision.explain.description':
    'Kyselysuunnitelma kuvaa, miten Content Lake suorittaa kyselyn: mitä se lukee, suodattaa ja järjestää lukemisen aikana ja mitä jää myöhemmille vaiheille. Selitä tämä minulle -toiminnossa Sanity Agent Actions kuvaa kyselyn selkein sanoin, kertoo toimiiko se hyvin ja ehdottaa parannuksia. Tämä kuluttaa yhden tekoälykrediitin.',
  /** Explanation at the top of the Explain panel when the AI explanation is switched off */
  'vision.explain.description-plan':
    'Kyselysuunnitelma kuvaa, miten Content Lake suorittaa kyselyn: mitä se lukee, suodattaa ja järjestää lukemisen aikana ja mitä jää myöhemmille vaiheille.',
  /** Toggle under the explanation showing how the query plan runs the query, step by step */
  'vision.explain.details': 'Miten se suoritetaan, yksityiskohtaisesti',
  /** Shown in the Explain panel while the query is empty */
  'vision.explain.empty': 'Kirjoita kysely, niin voit selittää sen.',
  /** Button in the Explain panel asking Agent Actions to explain the query and its plan */
  'vision.explain.explain': 'Selitä tämä minulle',
  /** Shown when the explanation could not be written */
  'vision.explain.failed': 'Kyselyä ei voitu selittää: {{message}}',
  /** Button under the explanation's suggestions that has Agent Actions make them to the query */
  'vision.explain.improve': 'Paranna kyselyä',
  /** Explanation under the Improve query button */
  'vision.explain.improve.description':
    'Sanity Agent Actions tekee nämä muutokset GROQ-kyselyyn dokumenttityyppien kanssa, ja Content Lake tarkistaa jokaisen yrityksen; jokainen yritys kuluttaa yhden tekoälykrediitin. Se korvaa tämän välilehden kyselyn ja suorittaa sen; editorin kumoaminen palauttaa edellisen kyselyn.',
  /** Shown when the query could not be improved, above the reason */
  'vision.explain.improve.failed': 'Kyselyä ei voitu parantaa',
  /** Shown while the first attempt at the improved query is written */
  'vision.explain.improve.progress': 'Parannetaan kyselyä…',
  /** A count the index computes without reading the documents */
  'vision.explain.insight.aggregate': 'Lasketaan indeksissä lukematta dokumentteja.',
  /** A subquery the plan runs once for all documents */
  'vision.explain.insight.batched-subquery':
    'Alikysely suoritetaan kerran kaikille dokumenteille yhdellä erähaulla, ei kerran dokumenttia kohti.',
  /** Part of the filter runs in memory; the expression follows */
  'vision.explain.insight.filter-in-memory':
    'Osa suodattimesta suoritetaan muistissa lukemisen jälkeen: jokainen indeksin läpäisevä dokumentti luetaan ensin, mikä hidastuu suurissa datasetseissä. Liitokset (->) ja funktiot suodattimessa eivät voi käyttää indeksiä.',
  /** The in-memory filter when the verdict is that the query cannot be faster */
  'vision.explain.insight.filter-in-memory.cannot-improve':
    'Osa suodattimesta suoritetaan muistissa dokumenttien lukemisen jälkeen. Tämä on tämän datan vaatima työ, eikä nopeampaa tapaa ole.',
  /** The index sorts and limits while reading */
  'vision.explain.insight.index-sort-limit':
    'Indeksi järjestää ja rajaa dokumentit lukiessaan niitä.',
  /** The plan slices in memory */
  'vision.explain.insight.slice-in-memory':
    'Siivu otetaan muistissa lukemisen jälkeen, ei rajauksena lukemisen aikana.',
  /** The in-memory slice when the verdict is that the query cannot be faster */
  'vision.explain.insight.slice-in-memory.cannot-improve':
    'Siivu otetaan muistissa lukemisen jälkeen. Tämä on tämän datan vaatima työ, eikä nopeampaa tapaa ole.',
  /** The plan sorts in memory */
  'vision.explain.insight.sort-in-memory':
    'Järjestys tehdään muistissa kaikkien osumien lukemisen jälkeen. Järjestä attribuuteilla, joilla indeksi voi järjestää.',
  /** The in-memory sort when the verdict is that the query cannot be faster */
  'vision.explain.insight.sort-in-memory.cannot-improve':
    'Järjestys tehdään muistissa kaikkien osumien lukemisen jälkeen. Tämä on tämän datan vaatima työ, eikä nopeampaa tapaa ole.',
  /** Link under the plan insights to the guide on fast queries */
  'vision.explain.insights.guide': 'Suorituskykyinen GROQ',
  /** Heading of the plan insights in the Explain panel */
  'vision.explain.insights.title': 'Mikä erottuu joukosta',
  /** Shown in the Explain panel while there is a query but an option, the API version, is unfinished */
  'vision.explain.invalid-options':
    'Korjaa API-versio Options-kohdassa, jotta kysely voidaan selittää.',
  /** Shown in the Explain panel while there is a query but the params are not valid */
  'vision.explain.invalid-params': 'Korjaa Params-kohdan virheet, jotta kysely voidaan selittää.',
  /** Button in the Explain panel fetching the query plan */
  'vision.explain.plan': 'Näytä kyselysuunnitelma',
  /** Shown when the query plan could not be fetched */
  'vision.explain.plan-failed': 'Kyselysuunnitelmaa ei voitu hakea: {{message}}',
  /** Heading of the query plan in the Explain panel */
  'vision.explain.plan-title': 'Kyselysuunnitelma',
  /** Heading of the explanation's list of changes that would make the query faster */
  'vision.explain.suggestions.title': 'Näin voit parantaa kyselyäsi',
  /** Verdict of an explanation: the query does slow work, but there is no faster way to get its data */
  'vision.explain.verdict.cannot-improve':
    'Tämä kysely vaatii jonkin verran työtä, mutta näiden tietojen hakemiseen ei oikeastaan ole nopeampaa tapaa',
  /** Verdict of an explanation: a change to the query would make it faster */
  'vision.explain.verdict.improvable': 'Tämä kysely voisi olla nopeampi',
  /** Verdict of an explanation: the query runs well as it is */
  'vision.explain.verdict.performant': 'Tämä on hyvä ja nopea kysely',
  /** Toast shown after a code snippet was copied */
  'vision.export-query.copied': 'Koodinpätkä kopioitu leikepöydälle',
  /** Label for the button that copies a code snippet */
  'vision.export-query.copy': 'Kopioi koodinpätkä',
  /** Label for the button that copies every file of a code snippet, each under a comment with its path */
  'vision.export-query.copy-all': 'Kopioi kaikki tiedostot',
  /** Accessible label and tooltip of the icon button in a file's header that copies that file */
  'vision.export-query.copy-file': 'Kopioi tiedosto',
  /** Explanation at the top of the export query dialog */
  'vision.export-query.description':
    'Suorita tämä kysely studion ulkopuolella jollakin näistä koodinpätkistä.',
  /** Note under the curl snippet when the query is sent as a request body rather than in the URL */
  'vision.export-query.post-body-note':
    'Kysely ja parametrit ovat hakuparametreina {{size}} merkkiä pitkät; {{limit}} merkistä alkaen @sanity/client lähettää ne JSON-runkona URL-osoitteen sijaan, joten koodinpätkä toimii samoin.',
  /** Title of the dialog that exports the query as code snippets */
  'vision.export-query.title': 'Vie kysely',
  /** Note under a snippet that reads an API token, because its perspective includes drafts or releases */
  'vision.export-query.token-env-note':
    '{{perspective}}-perspective palauttaa luonnoksia tai julkaisuversioita, jotka voi lukea vain todennetulla pyynnöllä. Aseta SANITY_API_TOKEN lukuoikeuden sisältävään tokeniin, vain palvelimella.',
  /** Toast shown after the generated code was copied */
  'vision.export-types.copied': 'Koodi kopioitu leikepöydälle',
  /** Label for the button that copies the generated code */
  'vision.export-types.copy': 'Kopioi koodi',
  /** Shown in the types dialog when there is neither a schema evaluation nor a result */
  'vision.export-types.empty': 'Hae ensin kysely, jotta on tulos, josta tyypit voidaan johtaa.',
  /** Why the workspace schema could not be used for the types; shown under the result fallback note */
  'vision.export-types.schema-unavailable':
    'Työtilan skeemaa ei voitu käyttää tähän kyselyyn: {{message}}',
  /** Note shown when the types were derived from the fetched result instead of the schema */
  'vision.export-types.source.result':
    'Pääteltu haetusta tuloksesta, koska kyselyä ei voitu arvioida työtilan skeemaa vasten.',
  /** Note shown when the types were derived from the workspace schema */
  'vision.export-types.source.schema':
    'Pääteltu työtilan skeemasta samalla tavalla kuin sanity typegen tekee.',
  /** Shown when the schema cannot be evaluated and the shown result belongs to an older query */
  'vision.export-types.stale-result':
    'Näytetty tulos haettiin eri kyselylle tai parametreille. Hae ensin nykyinen kysely, jotta on tulos, josta tyypit voidaan johtaa.',
  /** Title of the dialog exporting TypeScript types for the result */
  'vision.export-types.title-typescript': 'Vie TypeScript',
  /** Title of the dialog exporting a Zod schema for the result */
  'vision.export-types.title-zod': 'Vie Zod',
  /** Button of a library function the query does not declare, which declares it at the top */
  'vision.functions.add': 'Lisää kyselyyn',
  /** Shown on a library function the query declares the same way */
  'vision.functions.declared': 'Tässä kyselyssä',
  /** Lint action on a call of a library function the query does not declare */
  'vision.functions.editor.add-from-library': 'Ilmoita se',
  /** Note in a function's hover documentation: the API version it needs */
  'vision.functions.editor.api-version': 'Vaatii API-version {{version}} tai uudemman',
  /** Detail of a completion for a custom function the query declares */
  'vision.functions.editor.completion-declared': 'tässä kyselyssä',
  /** Detail of a completion for a library function, which declares it too */
  'vision.functions.editor.completion-library': 'kirjastostasi',
  /** Note in the hover documentation of a custom function the query declares */
  'vision.functions.editor.declared-on': 'Mukautettu funktio, ilmoitettu rivillä {{line}}',
  /** Note in the hover documentation of the functions that only work in delta mode */
  'vision.functions.editor.delta-only':
    'Toimii vain delta-tilassa, jossa webhookit ja Sanity Functions suorittavat suodattimensa',
  /** Button over a selected projection in the query editor, turning it into a custom function */
  'vision.functions.editor.extract': 'Pura funktioksi',
  /** Note in the hover documentation of a library function the query does not declare */
  'vision.functions.editor.in-library': 'Funktiokirjastossasi, ei ilmoitettu tässä kyselyssä',
  /** Link at the end of a built-in function's hover documentation */
  'vision.functions.editor.reference': 'GROQ-funktioiden viite',
  /** Explanation under the library heading in the Functions panel */
  'vision.functions.library.description':
    'Tallennettu tähän selaimeen projektin jokaiselle datasetille. Automaattitäydennys ehdottaa näitä funktioita, ja lint tarjoutuu ilmoittamaan funktion, jota kysely kutsuu.',
  /** Shown in the Functions panel while the library is empty */
  'vision.functions.library.empty':
    'Tallenna kyselyn ilmoittama funktio käyttääksesi sitä muissa kyselyissä.',
  /** Heading of the functions library in the Functions panel */
  'vision.functions.library.title': 'Kirjasto',
  /** Shown in the Functions panel while the query declares no custom functions */
  'vision.functions.query.empty':
    'Ilmoita mukautetut funktiot kyselyn alussa tai aseta kohdistin projektioon, kuten author->{name}, ja paina editorin päällä olevaa pura-painiketta ({{shortcut}}).',
  /** Heading of the functions the query declares in the Functions panel */
  'vision.functions.query.title': 'Tässä kyselyssä',
  /** Removes a function from the library */
  'vision.functions.remove': 'Poista kirjastosta',
  /** Button of a library function the query declares differently, which puts the library's version in */
  'vision.functions.replace': 'Korvaa kyselyssä',
  /** Accessible name of a declared function in the Functions panel, which selects it in the editor */
  'vision.functions.reveal': 'Näytä {{name}} editorissa',
  /** Button of a function the query declares that is not in the library yet */
  'vision.functions.save': 'Tallenna kirjastoon',
  /** Shown on a function the query declares the way the library has it */
  'vision.functions.saved': 'Tallennettu',
  /** Button of a function the query declares differently from the library's version */
  'vision.functions.update': 'Päivitä kirjasto',
  /** Button over the query editor that opens the bar writing a query from a description */
  'vision.generate.button': 'Luo',
  /** Closes the generate query bar */
  'vision.generate.close': 'Sulje',
  /** Explanation under the generate query field */
  'vision.generate.description':
    'Sanity Agent Actions kirjoittaa GROQ-kyselyn kuvauksesi ja dokumenttityyppien perusteella, ja Content Lake tarkistaa jokaisen yrityksen; jokainen yritys kuluttaa yhden tekoälykrediitin. Se korvaa tämän välilehden kyselyn ja suorittaa sen; editorin kumoaminen palauttaa edellisen kyselyn.',
  /** Shown when no query could be generated, above the reason */
  'vision.generate.failed': 'Kyselyä ei voitu luoda',
  /** Accessible label of the description field in the generate query bar */
  'vision.generate.label': 'Mitä kyselyn pitäisi hakea?',
  /** Opens the last rejected attempt, without running it, to fix it by hand */
  'vision.generate.open-anyway': 'Avaa viimeisin yritys',
  /** Placeholder of the description field in the generate query bar */
  'vision.generate.placeholder':
    '10 viimeisintä kirjoittajaa, järjestettynä sukunimen ja sitten etunimen mukaan',
  /** Shown while the first attempt at a query is written */
  'vision.generate.progress': 'Kirjoitetaan kyselyä…',
  /** Shown while a rejected attempt is retried */
  'vision.generate.progress-retry': 'Korjataan kyselyä (yritys {{attempt}}/{{max}})…',
  /** Button generating the query */
  'vision.generate.submit': 'Luo',
  /** Link at the bottom of a help popover, to the docs page about what it explains */
  'vision.help.read-docs': 'Lue ohjeet',
  /** Heading of the explanation summary an AI improvement of the query followed, in the history */
  'vision.history.ai.explanation': 'Selitys',
  /** In a history entry, what the AI was asked when it fitted the query to the document list */
  'vision.history.ai.fit-document-list':
    'Pyydettiin muuttamaan kyselyä niin, että Documents-näkymä voi listata sen tuloksen',
  /** Heading of the lint findings Fix with AI was asked to fix, in the history */
  'vision.history.ai.lint-findings': 'Lint-havainnot',
  /** Where a lint finding Fix with AI was asked to fix is, in the history */
  'vision.history.ai.lint-location': 'Rivi {{line}}, sarake {{column}}',
  /** Heading of the description the user wrote for Generate query or Edit with AI, in the history */
  'vision.history.ai.prompt': 'Kehote',
  /** Heading of the explanation's suggestions an AI improvement made, in the history */
  'vision.history.ai.suggestions': 'Ehdotukset',
  /** Badge on a history entry the API CDN answered */
  'vision.history.cdn': 'API CDN',
  /** Badge on a history entry the API CDN answered from its cache */
  'vision.history.cdn-cache-hit': 'CDN-välimuistiosuma',
  /** A history entry whose result differs from the previous result, which is no longer kept */
  'vision.history.changed': 'Muuttunut',
  /**
   * Toggle on a history entry that shows how its request and result differ from the previous
   * successful fetch
   */
  'vision.history.changes': 'Muutokset',
  /** Shown instead of the changes when they could not be loaded or rendered */
  'vision.history.changes-failed': 'Muutoksia ei voitu näyttää.',
  /** Button retrying to show the changes of a history entry */
  'vision.history.changes-retry': 'Yritä uudelleen',
  /** Above the changes of a history entry: the fetch they are compared with */
  'vision.history.compared-with': 'Verrattu hakuun kello {{time}}',
  /**
   * Label of the diff of the GROQ query in the changes of a history entry an AI action wrote: the
   * query the action started from, and the one it wrote
   */
  'vision.history.diff.ai-query': 'Kysely ennen tekoälyä ja sen jälkeen',
  /** Label of the diff of the GROQ params in a history entry's changes */
  'vision.history.diff.params': 'Parametrit',
  /** Label of the diff of the GROQ query in a history entry's changes */
  'vision.history.diff.query': 'Kysely',
  /** Instead of the query diff, when the two queries only differ in whitespace and line breaks */
  'vision.history.diff.query-formatting-only': 'Vain muotoilu muuttui',
  /** Label of the diff of the query result in a history entry's changes */
  'vision.history.diff.result': 'Tulos',
  /**
   * Label of the diff of the request URL in a history entry's changes: the API host, version and
   * dataset, and options such as the perspective
   */
  'vision.history.diff.url': 'Pyynnön URL',
  /** Empty state of the history panel */
  'vision.history.empty': 'Mitään ei ole vielä haettu',
  /** Status label for a failed fetch in the history */
  'vision.history.failed': 'Epäonnistui',
  /** Button putting the hidden fields back into the diff out of a history entry's changes */
  'vision.history.hide-hidden': 'Piilota ne',
  /** Next to a history entry's changes: the fields the diff leaves out */
  'vision.history.hiding': 'Piilotetaan {{fields}}',
  /** A history entry whose result only differs from the previous one in hidden fields */
  'vision.history.only-hidden-changed': 'Vain piilotetut kentät muuttuivat',
  /** History reason: Edit with AI changed the tab's query as the user described, and ran it */
  'vision.history.reason.ai.edit': 'Muokattu tekoälyllä',
  /** History reason: AI rewrote the query so its result lists documents, and ran it */
  'vision.history.reason.ai.fit-document-list': 'Päivitetty dokumenttiluetteloa varten tekoälyllä',
  /** History reason: Fix with AI in the Lint panel fixed the query's lint findings, and ran it */
  'vision.history.reason.ai.fix-lint': 'Lint-ongelmat korjattu tekoälyllä',
  /** History reason: Generate query wrote a query from the user's description, and ran it */
  'vision.history.reason.ai.generate': 'Luotu tekoälyllä',
  /** History reason: Improve query made the explanation's suggestions to the query, and ran it */
  'vision.history.reason.ai.improve': 'Parannettu tekoälyllä selityksen perusteella',
  /** History reason: a tab opened with a generated query fetched it */
  'vision.history.reason.generated': 'Luotu kysely',
  /** History reason: a link to the tool named a query URL, which opened in a tab and ran */
  'vision.history.reason.link': 'Avattu linkki',
  /** History reason: a live event matched the query's sync tags */
  'vision.history.reason.live': 'Live-päivitys',
  /** History reason: the live connection asked every client to refetch */
  'vision.history.reason.live-restart': 'Live-yhteys käynnistettiin uudelleen',
  /** History reason: a saved query was loaded into a tab that refetches automatically */
  'vision.history.reason.load': 'Kysely ladattu',
  /** History reason: the fetch button was pressed */
  'vision.history.reason.manual': 'Hae-painike',
  /** History reason: dataset, API version or perspective changed while refetching automatically */
  'vision.history.reason.options': 'Asetuksia muutettu',
  /** History reason: a query URL was pasted into the tab, which runs it */
  'vision.history.reason.paste': 'Liitetty URL',
  /** History reason: a tab that refetches automatically was opened again, or the studio reloaded */
  'vision.history.reason.resume': 'Automaattinen uudelleenhaku jatkui',
  /** History reason: the keyboard shortcut was used */
  'vision.history.reason.shortcut': 'Pikanäppäin',
  /** A history entry whose result is the same as the previous result, for a changed request */
  'vision.history.same-result': 'Sama tulos',
  /** Button showing the hidden fields in a history entry's changes */
  'vision.history.show-hidden': 'Näytä ne',
  /** Next to a history entry's changes while the hidden fields are shown */
  'vision.history.showing-hidden': 'Näytetään {{fields}}, piilotettu oletuksena',
  /** A history entry whose result, or the previous one, is too large to compare */
  'vision.history.too-large': 'Liian suuri vertailtavaksi',
  /** A history entry whose result is the same as the previous result */
  'vision.history.unchanged': 'Ei muutoksia',
  /** Shown in the Lint panel while the query has no lint findings */
  'vision.lint.empty':
    'Ei lint-havaintoja. GROQ-linter listaa tähän kyselystä löytämänsä ongelmat kirjoittaessasi; valitse yksi, niin se valitaan editorissa.',
  /** Button in the Lint panel that fixes the listed problems with Agent Actions */
  'vision.lint.fix': 'Korjaa tekoälyllä',
  /** Shown when the lint problems could not be fixed, above the reason */
  'vision.lint.fix.failed': 'Ongelmia ei voitu korjata',
  /** Opens the last rejected fix, without running it, to finish by hand */
  'vision.lint.fix.open-anyway': 'Avaa viimeisin yritys',
  /** Shown while the fixed query is written */
  'vision.lint.fix.progress': 'Korjataan kyselyä…',
  /** Button in the Lint panel when every listed problem has a suggestion, which it writes in place without Agent Actions */
  'vision.lint.fix.suggestions': 'Käytä ehdotuksia',
  /** Where a lint finding sits in the query, shown under its message */
  'vision.lint.position': 'Rivi {{line}}, sarake {{column}}',
  /** Where a lint finding caused by a param's value is: the param, and the item in it (`type`, `types[1]`) */
  'vision.lint.position-param': 'Parametrit · {{param}}',
  /** Severity badge of a lint finding */
  'vision.lint.severity.error': 'Virhe',
  /** Severity badge of a lint finding */
  'vision.lint.severity.hint': 'Vihje',
  /** Severity badge of a lint finding */
  'vision.lint.severity.info': 'Tieto',
  /** Severity badge of a lint finding */
  'vision.lint.severity.warning': 'Varoitus',
  /** Lint action writing the type, field or operator a schema finding suggests */
  'vision.lint.use-suggestion': 'Käytä {{suggestion}}',
  /** Button in the request column's action bar that refetches automatically */
  'vision.live.button': 'Live-haku',
  /** Tooltip of the Live button while automatic refetching is off */
  'vision.live.button.start': 'Hae uudelleen aina, kun tuloksen dokumentit muuttuvat',
  /** Tooltip of the Stop live button, while the tab refetches automatically */
  'vision.live.button.stop':
    'Lopeta haku, kun tuloksen dokumentit muuttuvat. Haku toimii edelleen tarvittaessa tuloksille, joihin dokumenttimuutokset eivät vaikuta, kuten now()',
  /** Error shown when the live connection breaks */
  'vision.live.error': 'Live-päivitysten yhteys katkesi: {{message}}',
  /** The Live fetch button while the tab refetches automatically, stopping it */
  'vision.live.stop': 'Lopeta live',
  /** Button in the Mutate panel adding a mutation to the list */
  'vision.mutate.add': 'Lisää mutaatio',
  /** Adds a mutation creating a document, with the type of the result's first document */
  'vision.mutate.add.create': 'Luo dokumentti',
  /** Adds a mutation deleting a document, its ID to fill in */
  'vision.mutate.add.delete': 'Poista dokumentti',
  /** Adds a mutation deleting the documents of the shown result */
  'vision.mutate.add.delete-result': 'Poista tuloksen dokumentit',
  /** Adds a mutation patching a document, its ID to fill in */
  'vision.mutate.add.patch': 'Korjaa dokumentti',
  /** Adds a mutation patching the documents of the shown result */
  'vision.mutate.add.patch-result': 'Korjaa tuloksen dokumentit',
  /** Shown once the mutations were applied */
  'vision.mutate.applied':
    'Toteutettu datasetiin {{dataset}} transaktiossa {{transactionId}}. Muutettuja dokumentteja: {{count}}.',
  /** Button applying the mutations a dry run showed */
  'vision.mutate.apply': 'Käytä kohteeseen {{dataset}}',
  /** Heading of the error shown when applying the mutations failed */
  'vision.mutate.apply-failed': 'Mutaatioita ei otettu käyttöön',
  /** Next to Apply while the mutations as they are have had no dry run */
  'vision.mutate.apply-needs-preview':
    'Käyttöönotto lähettää sen, minkä kuivajo näytti: suorita ensin kuivajo.',
  /** Option giving array items without a _key one */
  'vision.mutate.auto-keys': 'Lisää _key taulukon alkioihin, joilla sitä ei ole',
  /** Under the option giving array items a _key */
  'vision.mutate.auto-keys.description':
    'Studio tarvitsee sen jokaiseen taulukon alkioon muokatakseen sitä.',
  /** Button showing a document's changes in the dry run */
  'vision.mutate.changes': 'Muutokset',
  /** Shown instead of a document's changes when they could not be loaded or rendered */
  'vision.mutate.changes-failed': 'Muutoksia ei voitu näyttää.',
  /** Button retrying to show a document's changes */
  'vision.mutate.changes-retry': 'Yritä uudelleen',
  /** What the Mutate panel does */
  'vision.mutate.description':
    'Kirjoita mutaatiot siinä muodossa kuin Mutations API ne vastaanottaa, luettelona: create, createOrReplace, createIfNotExists, delete ja patch, ID:n tai GROQ-kyselyn perusteella. Kuivajo näyttää, mitä ne tekisivät kullekin dokumentille muuttamatta mitään. Käyttöönotto kirjoittaa ne datasetiin yhdessä transaktiossa tililläsi.',
  /** What the API says went wrong with one of the mutations */
  'vision.mutate.failure-item': 'Mutaatio {{index}}: {{message}}',
  /** Tooltip and accessible label of the button opening the generate mutations field */
  'vision.mutate.generate.button': 'Luo mutaatiot',
  /** Explanation under the generate mutations field */
  'vision.mutate.generate.description':
    'Sanity Agent Actions kirjoittaa mutaatiot kuvauksesi, tuloksen dokumenttien ja niiden tyyppien perusteella, ja kuivajo tarkistaa jokaisen yrityksen. Jokainen yritys kuluttaa yhden tekoälykrediitin. Ne korvaavat tässä olevat mutaatiot, ja kumoaminen palauttaa nämä. Mitään ei kirjoiteta, ennen kuin otat ne käyttöön.',
  /** Shown when no mutations could be generated, above the reason */
  'vision.mutate.generate.failed': 'Mutaatioita ei voitu luoda',
  /** Accessible label of the description field in the generate mutations bar */
  'vision.mutate.generate.label': 'Mitä mutaatioiden pitäisi tehdä?',
  /** Placeholder of the description field in the generate mutations bar */
  'vision.mutate.generate.placeholder': 'Muuta tuloksen dokumenttien otsikoksi foobar',
  /** Shown while the first attempt at the mutations is written */
  'vision.mutate.generate.progress': 'Kirjoitetaan mutaatioita…',
  /** Shown while an attempt the dry run turned down is retried */
  'vision.mutate.generate.progress-retry': 'Korjataan mutaatioita (yritys {{attempt}}/{{max}})…',
  /** Under the dry run: the fields the diffs leave out */
  'vision.mutate.hiding': 'Muutoksista on jätetty pois {{fields}}, kuten historiassa.',
  /** Shown when the mutations are not valid JSON */
  'vision.mutate.invalid-json': 'Mutaatiot eivät ole kelvollista JSONia: {{message}}',
  /** Shown when a mutation does not name exactly one thing to do */
  'vision.mutate.invalid-mutation':
    'Mutaatio {{index}} tarvitsee täsmälleen yhden seuraavista: create, createOrReplace, createIfNotExists, delete tai patch.',
  /** Label of the mutations editor */
  'vision.mutate.mutations': 'Mutaatiot',
  /** The dry run touched no documents */
  'vision.mutate.no-documents': 'Mutaatiot eivät koske yhtään dokumenttia.',
  /** Shown when the JSON is not a list of mutations */
  'vision.mutate.not-a-list':
    'Kirjoita lista mutaatioita, yksittäinen mutaatio tai pyynnön runko, jossa on lista mutaatioita.',
  /** Under the dry run when it touched more documents than it compares */
  'vision.mutate.not-shown': 'Muita muutettuja dokumentteja, joita ei vertailla tässä: {{count}}',
  /** A document the mutations create */
  'vision.mutate.operation.create': 'Luo',
  /** A document the mutations delete */
  'vision.mutate.operation.delete': 'Poista',
  /** A document the mutations touch without changing its content */
  'vision.mutate.operation.none': 'Ei muutosta',
  /** A document the mutations change */
  'vision.mutate.operation.update': 'Päivitä',
  /** Button running the mutations as a dry run */
  'vision.mutate.preview': 'Kuivaajo',
  /** Heading of the error shown when the dry run failed */
  'vision.mutate.preview-failed': 'Kuivaajo epäonnistui',
  /** Heading of the dry run's outcome */
  'vision.mutate.preview-heading': 'Kuivaajo',
  /** Shown over a dry run made for other mutations, another dataset or other options */
  'vision.mutate.stale':
    'Mutaatiot, dataset tai asetukset muuttuivat tämän kuivaajon jälkeen. Suorita se uudelleen, jotta muutokset otetaan huomioon.',
  /** How many documents the dry run changes and leaves as they are */
  'vision.mutate.summary': 'Muuttuneet: {{changed}} · Muuttumattomat: {{unchanged}}',
  /** In the Response panel: whether a cache answered the query */
  'vision.network.cache': 'Välimuisti',
  /** The API CDN answered from its cache */
  'vision.network.cache.hit': 'Osuma',
  /** Under the details of a CDN cache hit */
  'vision.network.cache.hit-explained':
    'CDN vastasi välimuistissa olleella vastauksella sijainnista lähellä sinua; kysely ei saavuttanut API:a.',
  /** The API CDN answered with a response this session had not seen */
  'vision.network.cache.miss': 'Ohi, mikäli tämä istunto voi päätellä',
  /** The API answered, which caches nothing */
  'vision.network.cache.none': 'Ei mitään, API vastaa jokaiseen pyyntöön tuoreella sisällöllä',
  /** In the Response panel: the round trip, from sending the query to the end of the response */
  'vision.network.end-to-end-time': 'Kokonaisaika päästä päähän',
  /** In the Response panel: the endpoint that answered */
  'vision.network.endpoint': 'Vastaaja',
  /** The live API answered */
  'vision.network.endpoint.api': 'API',
  /** The API CDN answered */
  'vision.network.endpoint.cdn': 'API CDN',
  /** In the Response panel: the time the query took on the server */
  'vision.network.execution-time': 'Suoritusaika',
  /** In the Response panel: the HTTP method the query was sent with */
  'vision.network.method': 'Metodi',
  /** The query and its params went in the URL */
  'vision.network.method.get': 'GET, kysely ja parametrit URL-osoitteessa',
  /** The query and its params went in the request body */
  'vision.network.method.post': 'POST, kysely ja parametrit JSON-runkona',
  /** Under the method of a POST request: why the query was not sent in the URL */
  'vision.network.method.post-explained':
    'Kysely ja parametrit ovat hakuparametreina yhteensä {{size}} merkkiä; {{limit}} merkistä alkaen @sanity/client lähettää ne JSON-runkona, koska API rajoittaa URL-osoitteen pituutta. Asetukset pysyvät URL-osoitteessa.',
  /** In the Response panel: the region the query ran in */
  'vision.network.region': 'Kysely suoritettiin alueella',
  /** The response did not say where the query ran */
  'vision.network.region.unknown': 'Ei ilmoitettu',
  /**
   * In the Response panel: the round trip and the time on the server
   * @deprecated no longer in use
   */
  'vision.network.timing': 'Aika',
  /** In the Response panel: the trace of the request, for Sanity support */
  'vision.network.trace': 'Jäljitystunnus',
  /** Tooltip next to the endpoint in the Response panel while queries go to the API */
  'vision.network.use-cdn-hint':
    'Ota Asetuksissa käyttöön Käytä API CDN:ää, jotta kyselyt lähetetään CDN:n kautta.',
  /** Names the info button that shows how to send queries through the API CDN */
  'vision.network.use-cdn-hint.label': 'Tietoa API CDN:stä',
  /** Label of the browser's marker on the Response panel's globe, placed from its time zone */
  'vision.network.you': 'Sinä',
  /** Heading of the API version list's dated versions, below its Today option */
  'vision.options.api-version.dated': 'Päivätyt versiot',
  /** Under vX in the API version list */
  'vision.options.api-version.experimental': 'Kokeellinen',
  /** Under v1 in the API version list */
  'vision.options.api-version.legacy': 'Vanhentunut, ei suositella',
  /** Under the first option of the API version list, which is today's date */
  'vision.options.api-version.today': 'Tänään',
  /** Under the API version content variants need, in the API version list */
  'vision.options.api-version.variants': 'Vaaditaan varianteille',
  /** The first and default option of the dataset, perspective and variant menus, which follows the workspace and navbar */
  'vision.options.auto': 'Automaattinen',
  /** What a picker's button shows while Auto is selected; the name is what Auto resolves to */
  'vision.options.auto.button': 'Automaattinen ({{name}})',
  /** Label of the Options field that holds the API CDN switch */
  'vision.options.caching-label': 'Välimuisti',
  /** Under the dataset menu's Auto option: the workspace's dataset, which it follows */
  'vision.options.dataset.auto.subtitle': 'Työtilan dataset: {{dataset}}',
  /** Shown in the dataset menu when the search matches no dataset */
  'vision.options.dataset.no-matches': 'Ei vastaavia dataset-kohteita',
  /** Heading of the dataset menu's datasets no workspace of this project uses */
  'vision.options.dataset.other-datasets': 'Muut dataset-kohteet',
  /** Placeholder of the search field at the top of the dataset menu */
  'vision.options.dataset.search-placeholder': 'Hae dataset-kohteita',
  /** Heading of the dataset menu's datasets the other workspaces of this project use */
  'vision.options.dataset.workspace-datasets': 'Työtilan dataset-kohteet',
  /** Label for the "Include content source map" switch */
  'vision.options.include-source-map': 'Sisällytä sisällön lähdekartta',
  /** Description for the "Include content source map" switch, in its info tooltip */
  'vision.options.include-source-map.description':
    'Lisää vastaukseen resultSourceMapin, joka näkyy Content Source Map -välilehdellä.',
  /** Under the perspective menu's Auto option; the name is the navbar's perspective */
  'vision.options.perspective.auto.subtitle': 'Seuraa studiota: {{name}}',
  /** Under the perspective menu's API default option while the API version does not parse */
  'vision.options.perspective.default.subtitle': 'API-version oletusarvo',
  /**
   * Under the perspective menu's API default option: the perspective the API applies to a query
   * without one, for the selected API version
   */
  'vision.options.perspective.default.subtitle-for-version':
    'Oletuksena {{perspective}} API-versiossa {{apiVersion}}',
  /** Names the help button beside the perspective menu, which explains perspectives */
  'vision.options.perspective.help': 'Tietoa perspective-näkymistä',
  /** Heading of the perspective menu's group of perspectives only Vision offers */
  'vision.options.perspective.more': 'Lisää perspectivejä',
  /** Shown in the perspective menu when the search matches no perspective */
  'vision.options.perspective.no-matches': 'Ei hakua vastaavia perspectivejä',
  /**
   * Notice in Options while the API version is too old for any perspective, so queries go out
   * without one. The perspective is named as the perspective select names it; the required
   * version is the first one that takes perspectives.
   */
  'vision.options.perspective.not-sent':
    'Perspectiveä {{perspective}} ei lähetetä: API-versio {{apiVersion}} ei tue perspectivejä, joten kyselyt suoritetaan ilman sitä. Ota se käyttöön käyttämällä versiota {{requiredApiVersion}} tai uudempaa.',
  /**
   * Notice in Options while the API version is too old for release perspectives (a pinned
   * release, scheduled drafts), so queries go out without a perspective. The required version is
   * the first one that takes releases in a perspective.
   */
  'vision.options.perspective.not-sent-release':
    'Perspectiveä {{perspective}} ei lähetetä: API-versio {{apiVersion}} ei tue release-perspectivejä, joten kyselyt suoritetaan ilman sitä. Ota se käyttöön käyttämällä versiota {{requiredApiVersion}} tai uudempaa.',
  /** Under the perspective menu's raw option */
  'vision.options.perspective.raw.subtitle':
    'Kaikki dokumentit sellaisinaan, mukaan lukien luonnokset ja versiot',
  /** Placeholder of the search field at the top of the perspective menu */
  'vision.options.perspective.search-placeholder': 'Hae perspectivejä',
  /** Label of the switch that sends queries to the API CDN */
  'vision.options.use-cdn': 'Käytä API CDN:ää',
  /** Note in the API CDN switch's info tooltip while the studio signs in with a cookie */
  'vision.options.use-cdn.anonymous':
    'Studio kirjaa sinut sisään evästeellä, jota API CDN ei koskaan vastaanota: se vastaa kuten anonyymille kävijälle ja näyttää sen, minkä julkinen dataset näyttää.',
  /**
   * Why the API CDN is asked for but not used: the perspective is the one the perspective
   * select shows, such as "Global (drafts)"
   */
  'vision.options.use-cdn.blocked':
    'API CDN ei palvele luonnoksia tai releaseja, joten kyselyt perspectivellä {{perspective}} menevät API:lle. Perspectiveillä published ja raw ne käyttävät CDN:ää.',
  /** Heading of the notice shown while the perspective keeps queries off the API CDN */
  'vision.options.use-cdn.blocked.title': 'Kyselyt menevät API:lle, eivät CDN:lle',
  /** Description of the API CDN switch, in its info tooltip */
  'vision.options.use-cdn.description':
    'Lähettää kyselyn API CDN:lle, kuten useCdn: true @sanity/clientissa, published- ja raw-perspectiveillä: luonnokset ja releaset menevät aina API:lle. Vastaukset välimuistitetaan enintään minuutiksi; Response-paneeli näyttää, milloin vastaus tuli välimuistista.',
  /** The short line under the API CDN switch; the rest is in its tooltip */
  'vision.options.use-cdn.summary': 'Välimuistissa olevat vastaukset, published ja raw',
  /** Button in the API CDN notice switching the tab to the published perspective */
  'vision.options.use-cdn.use-published': 'Käytä published-perspectiveä',
  /** Label of the variant field */
  'vision.options.variant-label': 'Variantti',
  /** Under the variant menu's Auto option; the name is the navbar's variant */
  'vision.options.variant.auto.subtitle': 'Seuraa studiota: {{name}}',
  /** Under the variant menu's Auto option while the navbar has no variant selected */
  'vision.options.variant.auto.subtitle-none': 'Seuraa studiota, jossa ei ole valittua varianttia',
  /** Variant option sending no variant */
  'vision.options.variant.none': 'Ei mitään',
  /** Under the variant menu's None option */
  'vision.options.variant.none.subtitle': 'Kyselyt ilman varianttia',
  /**
   * Accessible name of the chip in the request column's action bar while the tab queries another
   * dataset than the workspace; the chip shows a database icon and the dataset name
   */
  'vision.overrides.dataset.button': 'Dataset {{dataset}}',
  /** Tooltip of the dataset override chip */
  'vision.overrides.dataset.tooltip':
    'Dataset {{dataset}} poikkeaa työtilan datasetistä {{workspaceDataset}}. Muuta valitsemalla Options-asetuksista.',
  /**
   * Accessible name of the chip in the request column's action bar while the tab's perspective
   * differs from the navbar's; the chip shows the perspective menu's icon and the perspective name
   */
  'vision.overrides.perspective.button': 'Perspective {{perspective}}',
  /** Tooltip of the perspective override chip; both names as the perspective select shows them */
  'vision.overrides.perspective.tooltip':
    'Perspective {{perspective}} poikkeaa globaalista perspectivestä {{globalPerspective}}. Muuta valitsemalla Options-asetuksista.',
  /** Chip in the request column's action bar while the tab sends no variant but the navbar has one */
  'vision.overrides.variant.button': 'Ei varianttia',
  /** Tooltip of the variant override chip */
  'vision.overrides.variant.tooltip':
    'Kyselyt eivät lähetä varianttia, mikä poikkeaa globaalista variantista {{variant}}. Muuta valitsemalla Options-asetuksista.',
  /** Accessible label for collapsing a bottom panel */
  'vision.panel.collapse': 'Tiivistä paneeli',
  /** Label of the Delta tab in the response panel, which tests the query in delta mode */
  'vision.panel.delta': 'Delta',
  /** Accessible label for expanding a bottom panel */
  'vision.panel.expand': 'Laajenna paneeli',
  /** Label of the "Explain" tab in the response panel: the query plan and an explanation */
  'vision.panel.explain': 'Selitä',
  /** Label of the Functions tab in the request panel */
  'vision.panel.functions': 'Funktiot',
  /** Label of the "History" tab in the response panel */
  'vision.panel.history': 'Historia',
  /** Label of the "Lint" tab in the request panel, listing the query's lint findings */
  'vision.panel.lint': 'Lint',
  /** Label of the Lint tab when the query has findings. `count` is how many */
  'vision.panel.lint-count': 'Lint ({{count}})',
  /** Label of the Mutate tab in the response panel, which runs and applies mutations */
  'vision.panel.mutate': 'Mutate',
  /** Label of the "Options" panel in the request column */
  'vision.panel.options': 'Asetukset',
  /** Label of the "Response" tab in the response panel */
  'vision.panel.response': 'Vastaus',
  /** Label of the "Content Source Map" tab in the response panel */
  'vision.panel.source-map': 'Content Source Map',
  /** Button adding an item to a list param in the params form */
  'vision.params-form.add-item': 'Lisää kohde',
  /** Placeholder of a params form field that takes any JSON value */
  'vision.params-form.any-placeholder':
    'Mikä tahansa JSON-arvo; muu teksti lähetetään merkkijonona',
  /** Accessible label of the button setting a param the query treats as optional to null */
  'vision.params-form.clear': 'Aseta ${{name}} arvoon null',
  /** Accessible label of the info icon showing a params form field's type and usages */
  'vision.params-form.details': 'Tietoja: ${{name}}',
  /** Shown in the params form when the query uses no params */
  'vision.params-form.empty':
    'Kysely ei käytä parametreja. Jokainen siinä oleva $name saa tähän oman kentän.',
  /** Shown in the params form while the params JSON cannot be parsed */
  'vision.params-form.invalid-json':
    'Parametrit eivät ole kelvollista JSONia. Korjaa ne JSON-näkymässä, jotta voit muokata niitä tässä.',
  /** A boolean param's value is not true or false; it is sent anyway */
  'vision.params-form.invalid.boolean': 'Ei true tai false; lähetetään arvona {{value}}',
  /** A document type param's value is not a document type of the workspace; it is sent anyway */
  'vision.params-form.invalid.document-type':
    'Ei ole dokumenttityyppi tässä työtilassa; lähetetään silti',
  /** A whole number param (a slice bound, a count, a field of whole numbers) holds a fraction */
  'vision.params-form.invalid.integer': 'Ei ole kokonaisluku; lähetetään silti',
  /** A list param's value is not a list; it is sent anyway */
  'vision.params-form.invalid.list': 'Ei ole lista; lähetetään arvona {{value}}',
  /** A number param's value is above the largest value the query or the schema takes */
  'vision.params-form.invalid.max': 'Suurempi kuin {{max}}; lähetetään silti',
  /** A number param's value is below the smallest value the query or the schema takes */
  'vision.params-form.invalid.min': 'Pienempi kuin {{min}}; lähetetään silti',
  /** A number param's value is not a number; it is sent anyway */
  'vision.params-form.invalid.number': 'Ei ole luku; lähetetään tekstinä',
  /** A param's value is not one of the values the schema allows; it is sent anyway */
  'vision.params-form.invalid.option': 'Ei ole yksikään tunnetuista arvoista; lähetetään silti',
  /** A text param's value is not text; it is sent anyway */
  'vision.params-form.invalid.string': 'Ei ole tekstiä; lähetetään arvona {{value}}',
  /** Accessible label of an item input of a list param in the params form */
  'vision.params-form.item-label': '${{name}}, kohde {{index}}',
  /** Placeholder of an item input of a list param in the params form */
  'vision.params-form.item-placeholder': 'Kohde',
  /**
   * Shown under a list param in the Form view when it has more items than the form renders.
   * Switch to the JSON view to edit the rest.
   */
  'vision.params-form.list-truncated':
    'Näytetään kohteet 1–{{shown}}. Kohteita yhteensä: {{count}}. Muokkaa loppuja vaihtamalla JSON-näkymään.',
  /** Shown in the params form when the workspace schema could not be read */
  'vision.params-form.no-schema':
    'Tyypit tulevat pelkästään kyselystä: työtilan skeemaa ei voitu lukea.',
  /** Shown in the params form while the params JSON is valid but not an object, such as a list; fields would replace it */
  'vision.params-form.not-an-object':
    'Parametrit eivät ole JSON-objekti, joten ne lähetetään muodossa {}. Muuta ne objektiksi JSON-näkymässä, jotta voit muokata niitä täällä.',
  /** Placeholder of a params form field without a value, and the state of an unset boolean */
  'vision.params-form.not-set': 'Ei asetettu',
  /** Placeholder of a params form field whose param is null; typing sends text instead */
  'vision.params-form.null': 'null',
  /** Accessible label of the preview of an object param, which opens a dialog to edit its keys */
  'vision.params-form.object.edit': 'Muokkaa: {{name}}',
  /** In the dialog of an object param whose keys are neither read by the query nor set */
  'vision.params-form.object.empty':
    'Kysely ei lue tämän parametrin avaimia. Lisää niitä parametrien JSONissa.',
  /** Button removing a param the query does not use from the params */
  'vision.params-form.remove': 'Poista',
  /** Button removing every param the query does not use from the params */
  'vision.params-form.remove-all': 'Poista kaikki',
  /** Accessible label of the button removing an item from a list param */
  'vision.params-form.remove-item': 'Poista kohde',
  /** Tooltip of the alert icon of a params form field whose param has no value */
  'vision.params-form.required': 'Kysely epäonnistuu, kunnes tällä parametrilla on arvo',
  /** Shown in the params form when the query does not parse */
  'vision.params-form.syntax-error':
    'Kyselyä ei voida jäsentää, joten sen parametrit luetellaan ilman tyyppejä.',
  /** In the details tooltip of a params form field: the type of value the query expects */
  'vision.params-form.type-detail': 'tyyppi: {{type}}',
  /** Type hint of a params form field: any JSON value */
  'vision.params-form.type.any': 'mikä tahansa JSON-arvo',
  /** Type hint of a params form field: true or false */
  'vision.params-form.type.boolean': 'tosi tai epätosi',
  /** Type hint of a params form field: an ISO 8601 date and time */
  'vision.params-form.type.datetime': 'päivämäärä ja kellonaika (ISO 8601)',
  /** Type hint of a params form field: a document ID */
  'vision.params-form.type.document-id': 'dokumentin tunnus',
  /** Type hint of a params form field: one of the workspace's document types */
  'vision.params-form.type.document-type': 'dokumenttityyppi',
  /** Type hint of a params form field: a whole number */
  'vision.params-form.type.integer': 'kokonaisluku',
  /** Type hint of a params form field: a list of values */
  'vision.params-form.type.list': 'luettelo, kukin {{type}}',
  /** Type hint of a params form field: a number with a largest value */
  'vision.params-form.type.max': '{{type}}, enintään {{max}}',
  /** Type hint of a params form field: a number with a smallest value */
  'vision.params-form.type.min': '{{type}}, vähintään {{min}}',
  /** Type hint of a params form field: a number */
  'vision.params-form.type.number': 'luku',
  /** Type hint of a params form field: an object whose keys the query reads */
  'vision.params-form.type.object': 'objekti',
  /** Type hint of a params form field: one of the values the schema allows */
  'vision.params-form.type.options': '{{type}}, sallittujen arvojen määrä: {{count}}',
  /** Type hint of a params form field: a number between a smallest and a largest value */
  'vision.params-form.type.range': '{{type}}, väliltä {{min}}–{{max}}',
  /** Type hint of a params form field: text */
  'vision.params-form.type.string': 'teksti',
  /** Accessible label of the info icon by the unused params heading, about where types come from */
  'vision.params-form.types-details': 'Tietoa parametrien tyypeistä',
  /** Heading of the params the query does not use, listed in the params form */
  'vision.params-form.unused': 'Kyselyn käyttämättömät',
  /** Before the expressions that use a param, in the params form */
  'vision.params-form.used-in': 'Käytössä lausekkeissa',
  /** Accessible label of the `…` menu next to the params view tabs */
  'vision.params.actions': 'Parametrien toiminnot',
  /** Accessible label of the button next to the params view tabs that copies the params */
  'vision.params.copy': 'Kopioi parametrit',
  /** Accessible name of the params JSON editor */
  'vision.params.editor': 'Kyselyn parametrit, JSON',
  /** Menu item in the params `…` menu exporting TypeScript types for the params */
  'vision.params.export-typescript': 'Vie TypeScript…',
  /** Tooltip of the params export menu items when the query uses no params */
  'vision.params.export-unavailable': 'Kysely ei käytä parametreja, joille tyypit voitaisiin viedä',
  /** Menu item in the params `…` menu exporting a Zod schema for the params */
  'vision.params.export-zod': 'Vie Zod…',
  /** Note at the top of the dialog exporting types for the params */
  'vision.params.export.source':
    'Pääteltu siitä, miten kysely käyttää kutakin parametria, työtilan skeemaa vasten, samalla tavalla kuin parametrilomake tyypittää ne.',
  /** Shown in the params export dialog when the workspace schema could not be read */
  'vision.params.export.source-no-schema':
    'Pääteltu siitä, miten kysely käyttää kutakin parametria. Työtilan skeemaa ei voitu lukea, joten kenttiin verrattavat parametrit tyypitetään vain sen verran kuin kysely kertoo.',
  /** Caution in the params export dialog when the query does not parse */
  'vision.params.export.syntax-error':
    'Kyselyä ei voi jäsentää, joten sen parametrit tyypitetään tuntemattomiksi (unknown), kunnes se onnistuu.',
  /** Title of the dialog exporting TypeScript types for the params */
  'vision.params.export.title-typescript': 'Vie parametrit TypeScriptinä',
  /** Title of the dialog exporting a Zod schema for the params */
  'vision.params.export.title-zod': 'Vie parametrit Zodina',
  /** Accessible label of the button next to the params view menu that reformats the params JSON */
  'vision.params.format': 'Muotoile parametrit',
  /** Accessible label of the params view dropdown, with the view it shows such as JSON */
  'vision.params.view.button': 'Muokkaa parametreja muodossa: {{view}}',
  /** Menu item editing the params as a form inferred from the query */
  'vision.params.view.form': 'Lomake',
  /** Menu item editing the params as JSON */
  'vision.params.view.json': 'JSON',
  /** Accessible label of the menu switching how the params are edited */
  'vision.params.view.label': 'Muokkaa parametreja muodossa',
  /** Toast shown after a query URL was pasted and loaded into the tab */
  'vision.paste.parsed': 'Kysely ladattu liitetystä URL-osoitteesta',
  /** Toast shown after a curl command for a query was pasted and loaded into the tab */
  'vision.paste.parsed-curl': 'Kysely ladattu liitetystä cURL-komennosta',
  /** Toast shown when a pasted URL used a content variant the tab does not send */
  'vision.paste.unavailable-variant':
    'Liitetty URL käytti varianttia "{{variant}}", jota välilehti ei lähetä. Valitse se navigointipalkista suorittaaksesi kyselyn sillä.',
  /** Toast shown when the dataset of a pasted URL is not available here */
  'vision.paste.unknown-dataset':
    'Liitetyn URL-osoitteen dataset "{{dataset}}" ei ole käytettävissä täällä, joten nykyinen säilytetään.',
  /** Toast shown when the perspective of a pasted URL cannot be used */
  'vision.paste.unsupported-perspective':
    'Liitetyn URL-osoitteen perspektiiviä ei tueta täällä, joten nykyinen säilytetään.',
  /** Toast shown when a pasted URL used a content variant, but this workspace has variants switched off */
  'vision.paste.variants-disabled':
    'Liitetty URL-osoite käytti varianttia "{{variant}}", mutta tässä työtilassa variantit on poistettu käytöstä, joten kysely suoritetaan ilman sitä.',
  /** Accessible label for the query actions menu */
  'vision.query.actions': 'Kyselyn toiminnot',
  /** Tooltip when automatic refetching is not available for the API version */
  'vision.query.auto-refetch.unsupported':
    'Automaattinen uudelleenhaku vaatii API-version v2021-03-25 tai uudemman.',
  /** Accessible label of the button in the query editor's corner that copies the query */
  'vision.query.copy': 'Kopioi kysely',
  /** Accessible name of the query editor */
  'vision.query.editor': 'GROQ-kysely',
  /** Menu item opening the export query dialog */
  'vision.query.export': 'Vie kysely…',
  /** Accessible label of the button in the query editor's corner that reformats the query */
  'vision.query.format': 'Muotoile kysely',
  /** Toast shown when the query could not be reformatted */
  'vision.query.prettify.failed': 'Kyselyn muotoilu epäonnistui',
  /** The Fetch button while a fetch is running, stopping it; paired with Stop live */
  'vision.query.stop': 'Pysäytä',
  /** Tooltip and accessible label of the Stop button, which stops the running fetch only */
  'vision.query.stop.description': 'Lopeta haku',
  /**
   * Button next to Fetch in the classic tool that switches to the redesigned one
   * @deprecated no longer in use
   */
  'vision.redesign.try': 'Kokeile uudistettua versiota',
  /**
   * Tooltip of the button next to Fetch in the classic tool that switches to the redesign
   * @deprecated no longer in use
   */
  'vision.redesign.try.description':
    'Siirry uudistettuun Visioniin, joka on beta-vaiheessa. Voit palata takaisin milloin tahansa sivupalkista.',
  /** Empty state of the response panel before anything was fetched */
  'vision.response.empty': 'Mitään ei ole vielä haettu',
  /** Label for the payload size in the response tab */
  'vision.response.payload-size': 'Hyötykuorman koko',
  /** Label for the sync tags in the response tab */
  'vision.response.sync-tags': 'Synkronointitunnisteet',
  /** Shown when the response carried no sync tags */
  'vision.response.sync-tags.none': 'Vastauksessa ei ole synkronointitunnisteita',
  /** Tooltip of a sync tag that stands for the whole of another dataset, read through a cross-dataset reference */
  'vision.response.sync-tags.other-dataset':
    'Tämä tunniste kattaa koko datasetin “{{dataset}}”, jota luetaan datasettien välisen viittauksen kautta. Sanity Liven tai live-haun kanssa mikä tahansa muutos kyseisessä datasetissä käynnistää uudelleenhaun.',
  /** Under the sync tags when some of them stand for nothing the lookup could find */
  'vision.response.sync-tags.partly-resolved':
    'Selvittämättä jääneitä synkronointitunnisteita: {{count}}/{{total}}. Ne näytetään sellaisina kuin ne saapuivat.',
  /** Under the sync tags when looking up what they stand for failed */
  'vision.response.sync-tags.resolve-failed':
    'Synkronointitunnisteiden selvittäminen epäonnistui: {{message}}',
  /** Under the sync tags while the lookup of what they stand for is running */
  'vision.response.sync-tags.resolving': 'Selvitetään synkronointitunnisteita…',
  /** Tooltip of the Sync tags label while it shows what the tags stand for */
  'vision.response.sync-tags.show-raw': 'Näytä synkronointitunnisteet sellaisinaan',
  /** Tooltip of the Sync tags label while it shows the tags as they came */
  'vision.response.sync-tags.show-resolved': 'Näytä, mitä synkronointitunnisteet tarkoittavat',
  /** Tooltip of a sync tag the lookup could not resolve */
  'vision.response.sync-tags.unresolved':
    'Ei selvitetty: mikään kyselyn vertaama tai lukema tyyppi, slug, dokumentti tai dataset ei vastannut tätä tunnistetta haun {{budget}} kokeilun aikana.',
  /** Tooltip of the sync tag that stands for the whole dataset, the `*` or `ALL` tag */
  'vision.response.sync-tags.wildcard':
    'Tämä tunniste kattaa koko datasetin. Sanity Liven tai live-haun kanssa mikä tahansa muutos datasetissä käynnistää uudelleenhaun.',
  /** Under the query URL when the request went out as a POST body rather than that URL */
  'vision.response.url.sent-as-post':
    'Lähetetty POST-sisältönä: kysely ja parametrit ovat liian pitkiä URL-osoitteeseen, joten @sanity/client lähetti ne JSON-muodossa. Tämän URL-osoitteen liittäminen Visioniin lataa silti kyselyn.',
  /** Toast shown after the whole result was copied from the result tree or graph */
  'vision.result.copied': 'Tulos kopioitu leikepöydälle',
  /** Toast shown after a value in the result was copied, with its path such as [0].author.name */
  'vision.result.copied-value': 'Kopioitu {{path}}',
  /**
   * Button in the result's action bar copying the result as JSON
   * @deprecated no longer in use
   */
  'vision.result.copy': 'Kopioi tulos',
  /** Button next to each property in the result tree, copying its value */
  'vision.result.copy-value': 'Kopioi arvo',
  /** Toast confirming the document list copied a document's ID */
  'vision.result.documents.copied-id': 'Kopioitu {{id}}',
  /** Button on a row of the document list copying the document's ID */
  'vision.result.documents.copy-id': 'Kopioi ID',
  /** Empty state of a document list whose result lists no documents */
  'vision.result.documents.empty': 'Tuloksessa ei ole dokumentteja',
  /** Button in the document list that has Agent Actions change the query for the list to show it */
  'vision.result.documents.fit': 'Päivitä kysely tekoälyllä',
  /** Shown beside the button over a list whose rows lack attributes the list shows, which it names */
  'vision.result.documents.fit.description':
    'Näillä riveillä ei ole kenttiä {{fields}}. Agent Actions voi lisätä ne kyselyyn säilyttäen sen suodattimen ja kommentit; jokainen yritys kuluttaa yhden tekoälykrediitin.',
  /** Shown under the expected shape when the result is not a document list */
  'vision.result.documents.fit.description-invalid':
    'Agent Actions voi muuttaa kyselyn listaamaan dokumentit säilyttäen sen suodattimen ja kommentit; jokainen yritys kuluttaa yhden tekoälykrediitin.',
  /** Shown when the query could not be changed for the document list, above the reason */
  'vision.result.documents.fit.failed': 'Kyselyä ei voitu päivittää',
  /** Shown while the first attempt at the query for the document list is written */
  'vision.result.documents.fit.progress': 'Päivitetään listan kyselyä…',
  /** Shown when some items of the result have no _id, with how many and how many items there are */
  'vision.result.documents.invalid.missing-id':
    'Kohteita ilman _id-kenttää: {{count}}/{{total}}, joten Dokumentit-näkymä ei voi listata niitä. _id on pakollinen. _type, title, subtitle ja media ovat valinnaisia. Odotettu rakenne:',
  /** Shown when the result is not an array, so Documents cannot list it */
  'vision.result.documents.invalid.not-array':
    'Tulos ei ole taulukko, joten Documents ei voi listata sitä. _id on pakollinen. _type, title, subtitle ja media ovat valinnaisia. Odotettu rakenne:',
  /** Button on a row of the document list opening the document in a new browser tab */
  'vision.result.documents.open-new-tab': 'Avaa uudessa välilehdessä',
  /** Tooltip and accessible label of the button after an `_id` or `_ref` in the result tree, opening that document */
  'vision.result.edit-document': 'Muokkaa dokumenttia',
  /** Accessible name of the read-only editor showing the result as JSON */
  'vision.result.editor': 'Tulos, JSON',
  /** Empty state of the result view */
  'vision.result.empty': 'Suorita kysely nähdäksesi sen tuloksen täällä',
  /** Menu item saving the result as a CSV file */
  'vision.result.export-csv': 'Tallenna CSV-tiedostona…',
  /** Menu item saving the result as a JSON file */
  'vision.result.export-json': 'Tallenna JSON-tiedostona…',
  /** Menu item opening the TypeScript export dialog */
  'vision.result.export-typescript': 'Vie TypeScript…',
  /** Menu item opening the Zod export dialog */
  'vision.result.export-zod': 'Vie Zod…',
  /** Button on a graph node hiding the objects and arrays it holds */
  'vision.result.graph.collapse': 'Piilota sisältö',
  /** Button on a collapsed graph node showing the objects and arrays it holds again */
  'vision.result.graph.expand': 'Näytä sen sisältämät objektit ja taulukot ({{count}})',
  /** Button fitting the whole graph in view */
  'vision.result.graph.fit': 'Sovita näkymään',
  /** Accessible label of the graph, saying how to move around in it */
  'vision.result.graph.label':
    'Tulosgraafi: siirrä vetämällä, zoomaa vierittämällä; kohdistettuna nuolinäppäimet siirtävät, + ja - zoomaavat, 0 sovittaa näkymään',
  /** Ends the note on a graph that leaves part of this result out */
  'vision.result.graph.left-out-hint': 'Puu- ja JSON-näkymät näyttävät kaiken.',
  /** The last row of a graph node with more entries than it lists */
  'vision.result.graph.more': '… {{count}} lisää',
  /** Note on a graph of a result with more objects and arrays than it draws */
  'vision.result.graph.node-limit': 'Vain ensimmäiset {{nodes}} objektia ja taulukkoa piirretään.',
  /**
   * Note on a graph whose objects or arrays have more entries than it lists; the nodes are the
   * ones in this result, each with its number of entries
   */
  'vision.result.graph.partial':
    'Vain ensimmäiset {{rows}} merkintää luetellaan kohteille {{nodes}}.',
  /** After the objects and arrays the note names, how many more list only their first entries */
  'vision.result.graph.partial.more': 'sekä {{count}} muuta',
  /** An object or array in the note, with how many entries it has (always more than listed) */
  'vision.result.graph.partial.node': '{{name}} ({{entries}} merkintää)',
  /** Title of the graph node of the result itself */
  'vision.result.graph.root': 'tulos',
  /** Button zooming into the graph */
  'vision.result.graph.zoom-in': 'Lähennä',
  /** Button zooming out of the graph */
  'vision.result.graph.zoom-out': 'Loitonna',
  /** Tooltip and accessible label of the result header's menu of export and save options */
  'vision.result.more-actions': 'Lisätoiminnot',
  /** Accessible label of the result view dropdown, with the view it shows such as JSON */
  'vision.result.view.button': 'Tulosnäkymä: {{view}}',
  /** View listing a result shaped `*[]{_id, _type, title?, subtitle?, media?}` as document previews */
  'vision.result.view.documents': 'Dokumentit',
  /** View showing the result as a graph of its objects and arrays */
  'vision.result.view.graph': 'Kaavio',
  /** View showing the result as indented JSON text, to select and copy from */
  'vision.result.view.json': 'JSON',
  /** Accessible label of the menu that switches how the result shows */
  'vision.result.view.label': 'Tulosnäkymä',
  /** View showing the result as a tree to browse */
  'vision.result.view.tree': 'Puu',
  /** Empty state of the Shared tabs and Restore tabs drawers when the search matches nothing */
  'vision.saved.empty-search': 'Mikään välilehti ei vastaa hakuasi',
  /** Toast shown when a shared link names an API version that does not exist */
  'vision.saved.link-invalid-api-version':
    'Tätä jaettua linkkiä ei voitu avata: "{{apiVersion}}" ei ole kelvollinen API-versio.',
  /** Toast shown when a shared link has a parameter whose value is not valid JSON */
  'vision.saved.link-invalid-params':
    'Tätä jaettua linkkiä ei voitu avata: parametrin "{{param}}" arvo ei ole kelvollista JSONia.',
  /** Toast shown when a shared link carries no query */
  'vision.saved.link-missing-query': 'Tätä jaettua linkkiä ei voitu avata: siinä ei ole kyselyä.',
  /** Toast shown when a shared link is not the URL of a Content Lake query */
  'vision.saved.link-not-a-query-url':
    'Tätä jaettua linkkiä ei voitu avata: se ei ole kyselyn URL-osoite.',
  /** Menu item loading a shared tab into the active tab */
  'vision.saved.load-in-current-tab': 'Lataa nykyiseen välilehteen',
  /** Menu item opening a shared tab in a new tab */
  'vision.saved.open-in-new-tab': 'Avaa uudessa välilehdessä',
  /** Toast shown when saved queries were opened as tabs, which happens once in each browser */
  'vision.saved.opened-as-tabs': 'Välilehtinä avattuja tallennettuja kyselyitä: {{count}}',
  /** Menu item renaming a shared tab */
  'vision.saved.rename': 'Nimeä uudelleen',
  /** Toast shown when an opened shared tab used a content variant the tab does not send */
  'vision.saved.unavailable-variant':
    'Tämä jaettu välilehti käytti varianttia "{{variant}}". Valitse se navigointipalkista suorittaaksesi kyselyn sillä.',
  /** Toast shown when an opened shared tab names a dataset that is not available here */
  'vision.saved.unknown-dataset':
    'Tämän jaetun välilehden dataset "{{dataset}}" ei ole käytettävissä täällä, joten nykyinen säilytetään.',
  /** Toast shown when an opened shared tab used a content variant, but this workspace has variants switched off */
  'vision.saved.variants-disabled':
    'Tämä jaettu välilehti käytti varianttia "{{variant}}". Tässä työtilassa variantit on poistettu käytöstä, joten kysely suoritetaan ilman sitä.',
  /** Completion detail of a document type name without a title, in `_type == "…"` */
  'vision.schema.editor.document-type': 'Dokumenttityyppi',
  /** Under a field's type in its completion info and hover: the schema types that declare it */
  'vision.schema.editor.field-of': 'Kenttä tyypeissä {{types}}',
  /** Link at the end of an operator's hover documentation in the query editor */
  'vision.schema.editor.operator-reference': 'GROQ-operaattorien viite',
  /** Under a param's type in its hover, when the params give it no value yet */
  'vision.schema.editor.param-not-set':
    'Parametreissa ei ole vielä arvoa; odotettu sen perusteella, miten kysely käyttää sitä',
  /** Under a param's type in its hover: the type is its value in the params */
  'vision.schema.editor.param-value': 'Sen arvo parametreissa',
  /** Completion detail of the fields every document or reference has (`_id`, `_ref`) */
  'vision.schema.editor.system-field': 'Järjestelmäkenttä',
  /** Explains the settings that switch Vision's AI features off */
  'vision.settings.ai.description':
    'Nämä ominaisuudet kirjoittavat Sanity Agent Actionsin avulla ja käyttävät organisaatiosi tekoälykrediittejä. Poista käytöstä ne, joita et halua; valinta tallennetaan tähän selaimeen.',
  /** Switch in the settings for editing queries with Agent Actions */
  'vision.settings.ai.edit-query': 'Muokkaa kyselyitä',
  /** Description of the switch for editing queries with Agent Actions */
  'vision.settings.ai.edit-query.description': 'Muokkaus muuttaa kyselyä kuvauksesi mukaan.',
  /** Switch in the settings that turns every AI feature on or off */
  'vision.settings.ai.enabled': 'Käytä tekoälyominaisuuksia',
  /** Switch in the settings for explaining queries with Agent Actions */
  'vision.settings.ai.explain-query': 'Selitä kyselyt',
  /** Description of the switch for explaining queries with Agent Actions */
  'vision.settings.ai.explain-query.description':
    'Selitä tämä minulle Explain-paneelissa. Kyselysuunnitelma pysyy saatavilla.',
  /** Switch in the settings for fixing lint problems with Agent Actions */
  'vision.settings.ai.fix-lint': 'Korjaa lint-ongelmat',
  /** Description of the switch for fixing lint problems with Agent Actions */
  'vision.settings.ai.fix-lint.description':
    'Korjaa tekoälyllä Lint-paneelissa korjaa ongelmat, jotka linter löysi.',
  /** Switch in the settings for generating mutations with Agent Actions */
  'vision.settings.ai.generate-mutations': 'Luo mutaatioita',
  /** Description of the switch for generating mutations with Agent Actions */
  'vision.settings.ai.generate-mutations.description':
    'Luo-toiminto Mutate-paneelissa kirjoittaa mutaatiot kuvauksen perusteella.',
  /** Switch in the settings for generating queries with Agent Actions */
  'vision.settings.ai.generate-query': 'Luo kyselyitä',
  /** Description of the switch for generating queries with Agent Actions */
  'vision.settings.ai.generate-query.description':
    'Luo-toiminto kirjoittaa kyselyn kuvauksen perusteella.',
  /** Title of the settings that switch Vision's AI features off */
  'vision.settings.ai.title': 'Tekoälyominaisuudet',
  /** Button in the settings dialog that clears the stored state */
  'vision.settings.clear-storage': 'Tyhjennä tallennustila',
  /** Confirmation button for clearing the storage */
  'vision.settings.clear-storage.confirm': 'Kyllä, tyhjennä tallennustila',
  /** Explanation of what clearing the storage does */
  'vision.settings.clear-storage.description':
    'Poistaa funktiokirjaston ja suljetut välilehdet sekä nollaa avoimet välilehdet ja nämä oletusarvot tässä selaimessa. Jaetut välilehdet säilyvät.',
  /** Toast shown after the storage was cleared */
  'vision.settings.clear-storage.success': 'Tallennustila tyhjennetty',
  /** Explanation at the top of the settings dialog */
  'vision.settings.description':
    'Uusien välilehtien oletusarvot. Avoimet välilehdet säilyttävät omat asetuksensa.',
  /** Switch in the settings that reformats a prettified query when the query editor is resized */
  'vision.settings.editor.auto-format-on-resize': 'Muotoile GROQ automaattisesti koon muuttuessa',
  /** Description of the switch that reformats a prettified query when the query editor is resized */
  'vision.settings.editor.auto-format-on-resize.description':
    'Kun kyselyeditori levenee tai kapenee, Prettifyllä muotoiltu kysely asetellaan uudelleen uuden leveyden mukaan. Itse muotoilemiasi kyselyitä ei muuteta.',
  /** Title of the settings section about the query editor */
  'vision.settings.editor.title': 'Kyselyeditori',
  /** Explains the settings that pick the snippets of the Export query dialog and their order */
  'vision.settings.export-snippets.description':
    'Katkelmat, joita Vie kysely -ikkuna tarjoaa välilehtinään tässä järjestyksessä. Poista käytöstä ne, joita et käytä; valinta tallennetaan tähän selaimeen.',
  /** Accessible label of the button that moves an export snippet one tab later */
  'vision.settings.export-snippets.move-down': 'Siirrä {{snippet}} alaspäin',
  /** Accessible label of the button that moves an export snippet one tab earlier */
  'vision.settings.export-snippets.move-up': 'Siirrä {{snippet}} ylöspäin',
  /** Button that shows every export snippet again, in the default order */
  'vision.settings.export-snippets.reset': 'Palauta oletukset',
  /** Title of the settings that pick the snippets of the Export query dialog */
  'vision.settings.export-snippets.title': 'Vientikatkelmat',
  /** Explains the setting listing the fields left out of History diffs */
  'vision.settings.history-diff.description':
    'Yksi kentän polku per rivi. Polku täsmää tuloksen mihin tahansa syvyyteen, joten _rev piilottaa kaikkien siinä olevien dokumenttien revision. Jokaisessa vertailussa ne voi silti näyttää.',
  /** Button restoring the default fields left out of History diffs */
  'vision.settings.history-diff.reset': 'Palauta oletukset',
  /** Label of the setting listing the fields left out of History diffs */
  'vision.settings.history-diff.title': 'Historiavertailuista piilotetut kentät',
  /** Switch in the settings that lets the Sync tags row show what each tag stands for */
  'vision.settings.response.resolve-sync-tags': 'Selvitä sync-tunnisteet',
  /** Description of the switch that lets the Sync tags row show what each tag stands for */
  'vision.settings.response.resolve-sync-tags.description':
    'Näytä dokumentit, joita kukin Response-paneelin sync-tunniste edustaa: kaikki dokumentit, tyyppi, id tai slug. Napsauta Sync tags -kohtaa nähdäksesi tunnisteet sellaisinaan. Dokumenttien etsiminen lähettää muutaman lisäkyselyn datasetille, josta vastaus tuli.',
  /** Title of the settings section about the Response panel */
  'vision.settings.response.title': 'Vastauspaneeli',
  /** Switch in the settings that turns the Content Source Map features on */
  'vision.settings.source-map.enabled': 'Content Source Map -ominaisuudet',
  /** Description of the switch in the settings that turns the Content Source Map features on */
  'vision.settings.source-map.enabled.description':
    'Näyttää "Include content source map" -asetuksen ja Content Source Map -välilehden. Kun ne ovat pois päältä, kyselyt ja Vie kysely -katkelmat eivät koskaan pyydä source mapia.',
  /** Label of the setting picking the `resultSourceMap` value queries send */
  'vision.settings.source-map.format': 'Source map -muoto',
  /** Option of the content source map format setting: `resultSourceMap: true` */
  'vision.settings.source-map.format.default': 'Vakio (true)',
  /** Description of the setting picking the `resultSourceMap` value queries send */
  'vision.settings.source-map.format.description':
    'resultSourceMap-arvo, joka lähetetään aina kun kysely pyytää source mapia: kun "Include content source map" on päällä, Fetch source map -toiminnosta ja Vie kysely -katkelmissa.',
  /** Option of the content source map format setting: `resultSourceMap: 'withKeyArraySelector'` */
  'vision.settings.source-map.format.with-key-array-selector':
    'Taulukon alkiot _key-arvon mukaan (withKeyArraySelector)',
  /** Title of the settings section about Content Source Maps */
  'vision.settings.source-map.title': 'Content Source Map',
  /** Title of the settings dialog */
  'vision.settings.title': 'Asetukset',
  /** Empty state of the shared tabs panel */
  'vision.shared.empty':
    'Ei vielä jaettuja välilehtiä. Jos haluat jakaa välilehden kaikille tätä datasetia käyttäville, käytä Jaa välilehti -toimintoa kyselyn yläpuolella olevassa Lisätoiminnot-valikossa.',
  /** Shortcut description: close dialogs and menus */
  'vision.shortcuts.close': 'Sulje ikkunat ja valikot',
  /** Shortcut description: close the query tab that is showing */
  'vision.shortcuts.close-tab': 'Sulje nykyinen välilehti',
  /** Shortcut that lists the functions matching the name being typed in the query editor */
  'vision.shortcuts.complete': 'Täydennä funktion nimi',
  /** Shortcut description: copy the query, or the params while they have focus */
  'vision.shortcuts.copy-query': 'Kopioi kysely tai parametrit, kun ne ovat kohdistettuina',
  /** Shortcut that turns the selected projection, or the one around the cursor, into a custom function */
  'vision.shortcuts.extract-function': 'Pura kohdistimen kohdalla oleva projektio funktioksi',
  /** Shortcut description: run the query */
  'vision.shortcuts.fetch': 'Hae kysely',
  /**
   * Note under the editor shortcuts in the keyboard shortcuts dialog. Tab indents inside the code
   * editors, so the keyboard needs another way out of them
   */
  'vision.shortcuts.leave-editor':
    'Tab sisentää editorin sisällä. Poistu editorista näppäimistöllä painamalla Esc ja sitten kahden sekunnin kuluessa Tab tai Shift+Tab.',
  /** Shortcut description: open a new query tab */
  'vision.shortcuts.new-tab': 'Avaa uusi välilehti',
  /** Shortcut description: move the cursor to the next lint finding in the query editor */
  'vision.shortcuts.next-finding': 'Siirry seuraavaan lint-havaintoon',
  /** Shortcut description: show the query tab after the current one, the first after the last */
  'vision.shortcuts.next-tab': 'Siirry seuraavaan välilehteen',
  /** Shortcut description: reformat the query, or the params JSON while it has focus */
  'vision.shortcuts.prettify': 'Muotoile kysely tai params-JSON, kun se on kohdistettuna',
  /** Shortcut description: show the query tab before the current one, the last before the first */
  'vision.shortcuts.previous-tab': 'Siirry edelliseen välilehteen',
  /**
   * Note under the tab shortcuts in the keyboard shortcuts dialog. Browsers keep VS Code's keys
   * for their own tabs, except in an app window, which has none; `keys` lists them, eg "⌘+N, ⌘+W"
   */
  'vision.shortcuts.tabs-app-window':
    'VS Coden omat välilehtinäppäimet toimivat myös asennetun sovelluksen ikkunassa: {{keys}}',
  /** Title of the keyboard shortcuts dialog */
  'vision.shortcuts.title': 'Pikanäppäimet',
  /** Sidebar item and drawer title for the tabs closed in the last 30 days, which can be reopened */
  'vision.sidebar.closed-tabs': 'Palauta välilehtiä',
  /** Sidebar toggle: show icons only */
  'vision.sidebar.collapse': 'Tiivistä sivupalkki',
  /** Sidebar toggle: show labels next to the icons */
  'vision.sidebar.expand': 'Laajenna sivupalkki',
  /** Accessible label for the sidebar navigation */
  'vision.sidebar.label': 'Visionin sivupalkki',
  /** Sidebar item opening the settings dialog */
  'vision.sidebar.settings': 'Asetukset',
  /** Sidebar item and drawer title for shared tabs, the tabs stored as shared queries */
  'vision.sidebar.shared-queries': 'Jaetut välilehdet',
  /** Sidebar item opening the keyboard shortcuts dialog */
  'vision.sidebar.shortcuts': 'Pikanäppäimet',
  /** Accessible name of the read-only editor showing the content source map as JSON */
  'vision.source-map.editor': 'Content source map, JSON',
  /** Empty state of the content source map panel */
  'vision.source-map.empty': 'Tällä vastauksella ei ole content source mapia.',
  /** Empty state of the content source map panel after "Fetch source map" came back without one */
  'vision.source-map.empty-after-fetch': 'Kysely palautui ilman content source mapia.',
  /** Button in the content source map panel that runs the query once with a source map */
  'vision.source-map.fetch': 'Hae source map',
  /** Explains the "Fetch source map" button */
  'vision.source-map.fetch.description':
    'Suorittaa kyselyn kerran source mapin kanssa, vain tälle välilehdelle. Tulos ja asetuksesi pysyvät ennallaan.',
  /** Shown when "Fetch source map" failed; `message` is the error */
  'vision.source-map.fetch.error': 'Source mapin haku epäonnistui: {{message}}',
  /** Explains the "Include content source map" option, next to the button that shows it */
  'vision.source-map.include-hint':
    'Jos haluat source mapin jokaisella haulla, ota Asetuksissa käyttöön "Include content source map". Silloin myös Export query -koodinpätkät pyytävät sellaisen.',
  /** Beside the content source map's view menu, when the map came from "Fetch source map" */
  'vision.source-map.one-off': 'Haettu kerran, seuraavaan hakuun asti',
  /** Button in the content source map panel that opens Options on "Include content source map" */
  'vision.source-map.show-option': 'Näytä asetus',
  /** Accessible label of the divider between the result and the response details panel */
  'vision.split.bottom-panel':
    'Muuta vastauksen tietopaneelin kokoa: vedä tai käytä nuolinäppäimiä; Home ja End siirtävät rajoihin, Enter palauttaa oletuksen',
  /** Accessible label of the divider between the query editor and the params */
  'vision.split.query-params':
    'Muuta kyselyn ja parametrien kokoa: vedä tai käytä nuolinäppäimiä; Home ja End siirtävät rajoihin, Enter palauttaa oletuksen',
  /** Accessible label of the divider between the query editor and the request details panel */
  'vision.split.request-bottom-panel':
    'Muuta pyynnön tietopaneelin kokoa: vedä tai käytä nuolinäppäimiä; Home ja End siirtävät rajoihin, Enter palauttaa oletuksen',
  /** Accessible label of the divider between the request and response panes */
  'vision.split.request-response':
    'Muuta pyyntö- ja vastausruutujen kokoa: vedä tai käytä nuolinäppäimiä; Home ja End siirtävät rajoihin, Enter palauttaa oletuksen',
  /** Toast shown when the tab being shared is the same query as one already shared */
  'vision.tabs.already-shared': 'Tämä välilehti on jo jaettu',
  /** Accessible label for the button closing a query tab */
  'vision.tabs.close-tab': 'Sulje välilehti',
  /** Accessible label for the list of query tabs */
  'vision.tabs.label': 'Kyselyvälilehdet',
  /** Accessible label for the button opening a new query tab */
  'vision.tabs.new-tab': 'Uusi välilehti',
  /**
   * Menu item sharing a tab with everyone using the dataset, or sharing a shared tab again after
   * it changed, and the title of the dialog confirming a first share
   */
  'vision.tabs.share': 'Jaa välilehti',
  /** Toast shown when sharing a tab failed */
  'vision.tabs.share-failed': 'Välilehden jakaminen epäonnistui',
  /** Toast shown when a tab was shared */
  'vision.tabs.share-success': 'Välilehti jaettu',
  /** Toast shown when a shared tab was shared again, replacing what was shared */
  'vision.tabs.share-update-success': 'Jaettu välilehti päivitetty',
  /** Accessible label of the icon marking a tab the user shared */
  'vision.tabs.shared': 'Jaettu välilehti',
  /** Toast shown when edits to a shared tab could not be saved, so they are undone */
  'vision.tabs.sync-failed': 'Muutosten tallentaminen jaettuun välilehteen epäonnistui',
  /** Placeholder of the input renaming a tab */
  'vision.tabs.title-placeholder': 'Välilehden otsikko',
  /** Menu item that stops sharing a tab: the tab stays open, only for the user who shared it */
  'vision.tabs.unshare': 'Lopeta välilehden jakaminen',
  /** Toast shown when unsharing a tab failed */
  'vision.tabs.unshare-failed': 'Välilehden jaon lopettaminen epäonnistui',
  /** Toast shown when a tab was unshared */
  'vision.tabs.unshare-success': 'Välilehden jako lopetettu',
  /** Title of a tab whose query is still empty */
  'vision.tabs.untitled': 'Nimetön kysely',
  /** Title the browser shows for the WebMCP tool that lints a query */
  'vision.webmcp.check-query': 'Tarkista GROQ-kysely Visionissa',
  /** Title the browser shows for the WebMCP tool that describes the workspace schema */
  'vision.webmcp.describe-schema': 'Kuvaile skeema Visionissa',
  /** Title the browser shows for the WebMCP tool that returns a query plan */
  'vision.webmcp.explain-query': 'Selitä GROQ-kysely Visionissa',
  /** Title the browser shows for the WebMCP tool that reads the active Vision tab */
  'vision.webmcp.get-state': 'Lue avoin Vision-välilehti',
  /** Title the browser shows for the WebMCP tool that opens a query in a new tab */
  'vision.webmcp.open-query': 'Avaa GROQ-kysely Visionissa',
  /** Title the browser shows for the WebMCP tool that runs mutations as a dry run */
  'vision.webmcp.preview-mutations': 'Esikatsele mutaatioita Visionissa',
  /** Title the browser shows for the WebMCP tool that runs a query */
  'vision.webmcp.run-query': 'Suorita GROQ-kysely Visionissa',
})
